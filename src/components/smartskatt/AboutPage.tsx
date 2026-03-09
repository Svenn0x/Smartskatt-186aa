import { motion } from 'framer-motion';
import { Shield, Target, Users, BookOpen, Award, Heart } from 'lucide-react';

export default function AboutPage() {
    return (
        <div className="py-12 lg:py-20">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mb-16"
                >
                    <h1 className="text-4xl sm:text-5xl font-black text-slate-900 tracking-tight">Om SmartSkatt</h1>
                    <p className="mt-6 text-xl text-slate-500 leading-relaxed">
                        Vi gjør det norske skattesystemet forståelig for alle. Vår misjon er å hjelpe privatpersoner og bedrifter med å ta smarte, lovlige valg som sparer penger.
                    </p>
                </motion.div>

                {/* Mission */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="bg-emerald-50 rounded-3xl p-8 sm:p-12 mb-12"
                >
                    <div className="flex items-center gap-3 mb-4">
                        <Target className="w-6 h-6 text-emerald-600" />
                        <h2 className="text-2xl font-bold text-slate-900">Vår misjon</h2>
                    </div>
                    <p className="text-lg text-slate-600 leading-relaxed">
                        SmartSkatt.no ble startet med én enkel idé: skatteinformasjon bør være tilgjengelig, forståelig og gratis for alle. Vi tror at god kunnskap om skatt er nøkkelen til bedre økonomi – og at du ikke trenger å være regnskapsfører for å forstå systemet.
                    </p>
                </motion.div>

                {/* Values */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-12"
                >
                    <h2 className="text-2xl font-bold text-slate-900 mb-8">Våre verdier</h2>
                    <div className="grid sm:grid-cols-2 gap-6">
                        {[
                            {
                                icon: BookOpen,
                                title: 'Tilgjengelig kunnskap',
                                description: 'Vi forklarer komplekse skatteregler med et enkelt og menneskelig språk. Ingen juss-stammespråk her.',
                            },
                            {
                                icon: Shield,
                                title: 'Pålitelig informasjon',
                                description: 'Alt innhold er basert på offisielle regler fra Skatteetaten og oppdateres løpende.',
                            },
                            {
                                icon: Users,
                                title: 'For alle',
                                description: 'Enten du er student, ansatt, pensjonist eller bedriftseier – vi har innhold som er relevant for deg.',
                            },
                            {
                                icon: Heart,
                                title: 'Gratis og uavhengig',
                                description: 'SmartSkatt er en uavhengig portal. Vi tar ikke betalt for innhold eller kalkulatorer.',
                            },
                        ].map((value, i) => (
                            <div key={i} className="bg-white rounded-3xl border border-slate-100 p-6 shadow-sm">
                                <value.icon className="w-8 h-8 text-emerald-500 mb-4" />
                                <h3 className="text-lg font-bold text-slate-900 mb-2">{value.title}</h3>
                                <p className="text-sm text-slate-500 leading-relaxed">{value.description}</p>
                            </div>
                        ))}
                    </div>
                </motion.div>

                {/* What we offer */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-12"
                >
                    <h2 className="text-2xl font-bold text-slate-900 mb-6">Hva vi tilbyr</h2>
                    <div className="space-y-4">
                        {[
                            'Oppdaterte skattekalkulatorer for privatpersoner og bedrifter',
                            'Dyptgående artikler om alle aspekter av norsk skatt',
                            'Interaktiv quiz for å finne fradrag du kan ha krav på',
                            'Guider for skattekort, skattemelding og fradragsposter',
                            'Oversikt over anbefalte verktøy og tjenester',
                        ].map((item, i) => (
                            <div key={i} className="flex items-center gap-3 p-4 bg-slate-50 rounded-xl">
                                <Award className="w-5 h-5 text-emerald-500 shrink-0" />
                                <span className="text-slate-700">{item}</span>
                            </div>
                        ))}
                    </div>
                </motion.div>

                {/* Disclaimer */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="bg-amber-50 border border-amber-200 rounded-3xl p-8"
                >
                    <h3 className="text-lg font-bold text-slate-900 mb-2">Viktig informasjon</h3>
                    <p className="text-sm text-slate-600 leading-relaxed">
                        SmartSkatt.no er en informasjonsportal og gir ikke individuell skatterådgivning. Informasjonen på nettsiden er basert på gjeldende regelverk, men vi anbefaler alltid at du kontakter Skatteetaten eller en autorisert regnskapsfører for spørsmål som gjelder din spesifikke situasjon. Vi tar forbehold om eventuelle feil i beregninger og informasjon.
                    </p>
                </motion.div>
            </div>
        </div>
    );
}
