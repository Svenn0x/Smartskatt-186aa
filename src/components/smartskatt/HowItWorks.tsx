import { motion } from 'framer-motion';
import { ClipboardList, Lightbulb, PiggyBank } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

interface Step {
    number: number;
    icon: LucideIcon;
    title: string;
    description: string;
}

const steps: Step[] = [
    {
        number: 1,
        icon: ClipboardList,
        title: 'Velg din situasjon',
        description: 'Privat eller bedrift – vi tilpasser innholdet til dine behov.',
    },
    {
        number: 2,
        icon: Lightbulb,
        title: 'Utforsk fradrag og tips',
        description: 'Finn det du har krav på med våre oppdaterte guider og verktøy.',
    },
    {
        number: 3,
        icon: PiggyBank,
        title: 'Spar penger',
        description: 'Bruk verktøyene våre til å optimalisere skattemeldingen din.',
    },
];

const containerVariants = {
    hidden: {},
    visible: {
        transition: {
            staggerChildren: 0.2,
        },
    },
};

const cardVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.6, ease: 'easeOut' as const },
    },
};

export default function HowItWorks() {
    return (
        <section className="py-20 sm:py-28 px-6 bg-white">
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
                        Slik fungerer det
                    </h2>
                    <p className="mt-4 text-slate-500 text-lg max-w-xl mx-auto">
                        Tre enkle steg til en smartere skattemelding.
                    </p>
                </motion.div>

                {/* Step cards */}
                <motion.div
                    className="grid grid-cols-1 sm:grid-cols-3 gap-8"
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: '-80px' }}
                >
                    {steps.map((step) => {
                        const Icon = step.icon;
                        return (
                            <motion.div
                                key={step.number}
                                className="relative flex flex-col items-center text-center p-8 bg-slate-50 rounded-3xl border border-slate-100"
                                variants={cardVariants}
                            >
                                {/* Step number */}
                                <span className="absolute -top-4 left-1/2 -translate-x-1/2 flex items-center justify-center w-8 h-8 rounded-full bg-emerald-500 text-white text-sm font-bold">
                                    {step.number}
                                </span>

                                {/* Icon */}
                                <div className="flex items-center justify-center w-14 h-14 rounded-2xl bg-emerald-100 text-emerald-600 mt-2 mb-5">
                                    <Icon className="h-7 w-7" />
                                </div>

                                {/* Title */}
                                <h3 className="font-black text-lg text-slate-900">
                                    {step.title}
                                </h3>

                                {/* Description */}
                                <p className="mt-2 text-sm text-slate-500 leading-relaxed">
                                    {step.description}
                                </p>
                            </motion.div>
                        );
                    })}
                </motion.div>
            </div>
        </section>
    );
}
