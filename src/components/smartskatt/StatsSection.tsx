import { motion, useInView } from 'framer-motion';
import { useRef, useEffect, useState } from 'react';

interface Stat {
    value: string;
    label: string;
    description: string;
}

const stats: Stat[] = [
    {
        value: '22%',
        label: 'Selskapsskatt',
        description: 'Flat skattesats for norske aksjeselskaper.',
    },
    {
        value: '114 540 kr',
        label: 'Personfradrag 2026',
        description: 'Standardfradrag alle skatteytere får automatisk.',
    },
    {
        value: '8 100 kr',
        label: 'Fagforeningsfradrag',
        description: 'Maks fradrag for fagforeningskontingent.',
    },
];

function AnimatedValue({ value, inView }: { value: string; inView: boolean }) {
    const [displayed, setDisplayed] = useState(value);
    const [hasAnimated, setHasAnimated] = useState(false);

    useEffect(() => {
        if (!inView || hasAnimated) return;

        // Parse the numeric portion from the value
        const numericMatch = value.match(/[\d\s]+/);
        if (!numericMatch) {
            setDisplayed(value);
            setHasAnimated(true);
            return;
        }

        const numericStr = numericMatch[0].replace(/\s/g, '');
        const target = parseInt(numericStr, 10);

        if (isNaN(target)) {
            setDisplayed(value);
            setHasAnimated(true);
            return;
        }

        const prefix = value.slice(0, numericMatch.index);
        const suffix = value.slice((numericMatch.index ?? 0) + numericMatch[0].length);

        const duration = 1200;
        const steps = 40;
        const stepTime = duration / steps;
        let currentStep = 0;

        const timer = setInterval(() => {
            currentStep++;
            const progress = currentStep / steps;
            // Ease-out curve
            const eased = 1 - Math.pow(1 - progress, 3);
            const current = Math.round(target * eased);

            // Format with spaces as Norwegian number formatting
            const formatted = current.toLocaleString('nb-NO').replace(/,/g, ' ');
            setDisplayed(`${prefix}${formatted}${suffix}`);

            if (currentStep >= steps) {
                clearInterval(timer);
                setDisplayed(value);
                setHasAnimated(true);
            }
        }, stepTime);

        return () => clearInterval(timer);
    }, [inView, value, hasAnimated]);

    return <>{displayed}</>;
}

const containerVariants = {
    hidden: {},
    visible: {
        transition: {
            staggerChildren: 0.15,
        },
    },
};

const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.5, ease: 'easeOut' as const },
    },
};

export default function StatsSection() {
    const ref = useRef<HTMLDivElement>(null);
    const isInView = useInView(ref, { once: true, margin: '-80px' });

    return (
        <section className="py-20 sm:py-28 px-6 bg-slate-50">
            <div className="max-w-4xl mx-auto">
                {/* Section heading */}
                <motion.div
                    className="text-center mb-14"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-50px' }}
                    transition={{ duration: 0.5 }}
                >
                    <h2 className="font-black tracking-tight text-slate-900 text-3xl sm:text-4xl">
                        Nøkkeltall du bør kjenne til
                    </h2>
                    <p className="mt-4 text-slate-500 text-lg max-w-xl mx-auto">
                        Viktige skattetall for 2026 som påvirker din økonomi.
                    </p>
                </motion.div>

                {/* Stats cards */}
                <motion.div
                    ref={ref}
                    className="grid grid-cols-1 sm:grid-cols-3 gap-8"
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: '-80px' }}
                >
                    {stats.map((stat) => (
                        <motion.div
                            key={stat.label}
                            className="flex flex-col items-center text-center p-8 bg-white rounded-3xl border border-slate-100 shadow-sm"
                            variants={cardVariants}
                        >
                            {/* Value */}
                            <span className="text-3xl sm:text-4xl font-black text-emerald-600 tracking-tight">
                                <AnimatedValue value={stat.value} inView={isInView} />
                            </span>

                            {/* Label */}
                            <h3 className="mt-3 font-bold text-base text-slate-900">
                                {stat.label}
                            </h3>

                            {/* Description */}
                            <p className="mt-2 text-sm text-slate-500 leading-relaxed">
                                {stat.description}
                            </p>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
