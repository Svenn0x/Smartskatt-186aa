import { motion } from 'framer-motion';
import { HelpCircle, ArrowRight, CheckCircle2 } from 'lucide-react';

export default function QuizPromo() {
    return (
        <section className="py-20 lg:py-28 bg-emerald-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="relative bg-gradient-to-br from-emerald-500 to-emerald-700 rounded-3xl p-8 sm:p-12 lg:p-16 overflow-hidden">
                    {/* Decoration */}
                    <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2" />
                    <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2" />

                    <div className="relative grid lg:grid-cols-2 gap-10 items-center">
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                        >
                            <div className="inline-flex items-center gap-2 bg-white/20 rounded-full px-4 py-1.5 mb-6">
                                <HelpCircle className="w-4 h-4 text-white" />
                                <span className="text-sm font-medium text-white">Interaktiv quiz</span>
                            </div>
                            <h2 className="text-3xl sm:text-4xl font-black text-white mb-4">
                                Finn dine fradrag på 2 minutter
                            </h2>
                            <p className="text-emerald-100 text-lg leading-relaxed mb-8">
                                Svar på noen enkle spørsmål om din livssituasjon, og vi gir deg en personlig oversikt over fradrag du kan ha krav på.
                            </p>
                            <a
                                href="/quiz"
                                className="inline-flex items-center gap-2 bg-white text-emerald-700 font-bold px-8 py-4 rounded-2xl transition-all hover:shadow-xl hover:bg-emerald-50 no-underline"
                            >
                                Start quiz
                                <ArrowRight className="w-5 h-5" />
                            </a>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="space-y-4"
                        >
                            {[
                                'Tilpasset dine personlige forhold',
                                'Dekker de vanligste fradragene',
                                'Tar kun 2 minutter å fullføre',
                                'Helt gratis og uforpliktende',
                                'Oppdatert for skatteåret 2026',
                            ].map((item, i) => (
                                <div key={i} className="flex items-center gap-3 bg-white/10 rounded-xl px-5 py-3">
                                    <CheckCircle2 className="w-5 h-5 text-emerald-200 shrink-0" />
                                    <span className="text-white font-medium">{item}</span>
                                </div>
                            ))}
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    );
}
