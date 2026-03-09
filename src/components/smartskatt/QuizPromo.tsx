import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';

export default function QuizPromo() {
    return (
        <section className="py-20 sm:py-28 px-6 bg-white">
            <div className="max-w-4xl mx-auto">
                <motion.div
                    className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-emerald-600 to-emerald-800 shadow-lg px-8 py-14 sm:px-14 sm:py-16 text-center"
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-80px' }}
                    transition={{ duration: 0.6, ease: 'easeOut' as const }}
                >
                    {/* Decorative background elements */}
                    <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/20 rounded-full -translate-y-1/2 translate-x-1/3 blur-3xl" />
                    <div className="absolute bottom-0 left-0 w-48 h-48 bg-emerald-400/15 rounded-full translate-y-1/2 -translate-x-1/4 blur-2xl" />

                    {/* Content */}
                    <div className="relative z-10">
                        {/* Icon */}
                        <div className="flex items-center justify-center w-14 h-14 rounded-2xl bg-white/15 text-white mx-auto mb-6">
                            <Sparkles className="h-7 w-7" />
                        </div>

                        {/* Heading */}
                        <h2 className="font-black tracking-tight text-white text-3xl sm:text-4xl">
                            Finn dine fradrag på 2 minutter
                        </h2>

                        {/* Description */}
                        <p className="mt-4 text-emerald-100 text-lg max-w-xl mx-auto leading-relaxed">
                            Ta vår interaktive quiz og få en personlig oversikt over fradrag du
                            kanskje ikke visste at du har krav på. Raskt, enkelt og helt gratis.
                        </p>

                        {/* CTA button */}
                        <motion.a
                            href="/quiz"
                            className="inline-flex items-center gap-2 mt-8 px-8 py-4 bg-white text-emerald-700 font-bold rounded-2xl shadow-sm hover:shadow-md no-underline text-base"
                            whileHover={{ scale: 1.04 }}
                            whileTap={{ scale: 0.97 }}
                            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                        >
                            Start quiz
                            <Sparkles className="h-4 w-4" />
                        </motion.a>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
