import { motion } from 'framer-motion';
import { ClipboardList, Calculator, Lightbulb, ArrowRight } from 'lucide-react';

const steps = [
    {
        icon: ClipboardList,
        title: '1. Finn din situasjon',
        description: 'Velg om du er privatperson eller bedrift, og finn relevant informasjon for din skattemessige situasjon.',
    },
    {
        icon: Calculator,
        title: '2. Bruk kalkulatorene',
        description: 'Beregn skatten din med våre oppdaterte kalkulatorer. Se trinnskatt, fradrag og netto utbetaling.',
    },
    {
        icon: Lightbulb,
        title: '3. Optimaliser lovlig',
        description: 'Få personlige tips og anbefalinger for å redusere skatten din – helt innenfor regelverket.',
    },
];

export default function HowItWorks() {
    return (
        <section className="py-20 lg:py-28 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl sm:text-4xl font-black text-slate-900">Slik fungerer det</h2>
                    <p className="mt-4 text-lg text-slate-500 max-w-2xl mx-auto">
                        Tre enkle steg for å få bedre kontroll på skatten din
                    </p>
                </motion.div>

                <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
                    {steps.map((step, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.15 }}
                            className="text-center"
                        >
                            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-emerald-50 mb-6">
                                <step.icon className="w-7 h-7 text-emerald-500" />
                            </div>
                            <h3 className="text-xl font-bold text-slate-900 mb-3">{step.title}</h3>
                            <p className="text-slate-500 leading-relaxed">{step.description}</p>
                        </motion.div>
                    ))}
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mt-12"
                >
                    <a
                        href="/kalkulatorer"
                        className="inline-flex items-center gap-2 bg-emerald-500 text-white font-semibold px-8 py-4 rounded-2xl transition-all hover:bg-emerald-600 hover:shadow-lg no-underline"
                    >
                        Prøv kalkulatoren nå
                        <ArrowRight className="w-4 h-4" />
                    </a>
                </motion.div>
            </div>
        </section>
    );
}
