import { motion } from 'framer-motion';
import { Search, User, Building2 } from 'lucide-react';

const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    visible: (i: number) => ({
        opacity: 1,
        y: 0,
        transition: { delay: i * 0.15, duration: 0.6, ease: 'easeOut' as const },
    }),
};

export default function Hero() {
    return (
        <section className="bg-gradient-to-b from-emerald-50 to-white py-20 sm:py-28 px-6">
            <div className="max-w-4xl mx-auto text-center">
                {/* Heading */}
                <motion.h1
                    className="font-black tracking-tight text-slate-900 text-4xl sm:text-5xl lg:text-6xl"
                    variants={fadeUp}
                    initial="hidden"
                    animate="visible"
                    custom={0}
                >
                    Spar penger på skatten – helt lovlig
                </motion.h1>

                {/* Subheading */}
                <motion.p
                    className="mt-6 text-lg sm:text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed"
                    variants={fadeUp}
                    initial="hidden"
                    animate="visible"
                    custom={1}
                >
                    SmartSkatt hjelper deg å navigere det norske skattesystemet.
                    Finn fradrag, forstå reglene, og spar penger – enten du er privatperson eller driver bedrift.
                </motion.p>

                {/* Search bar */}
                <motion.div
                    className="mt-10 max-w-xl mx-auto"
                    variants={fadeUp}
                    initial="hidden"
                    animate="visible"
                    custom={2}
                >
                    <div className="relative">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                        <input
                            type="text"
                            placeholder="Søk etter fradrag, tips, eller emner..."
                            className="w-full pl-12 pr-4 py-4 rounded-2xl border border-slate-200 bg-white text-slate-700 shadow-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 text-base"
                            readOnly
                        />
                    </div>
                </motion.div>

                {/* CTA cards */}
                <motion.div
                    className="mt-12 grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-2xl mx-auto"
                    variants={fadeUp}
                    initial="hidden"
                    animate="visible"
                    custom={3}
                >
                    {/* Privatperson card */}
                    <motion.a
                        href="/privat"
                        className="group flex flex-col items-center gap-4 p-8 bg-white rounded-3xl shadow-sm border border-slate-100 cursor-pointer no-underline"
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.98 }}
                        transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                    >
                        <div className="flex items-center justify-center w-14 h-14 rounded-2xl bg-emerald-50 text-emerald-600 group-hover:bg-emerald-100 transition-colors">
                            <User className="h-7 w-7" />
                        </div>
                        <div>
                            <h3 className="font-black text-xl text-slate-900">Privatperson</h3>
                            <p className="mt-1 text-sm text-slate-500">Fradrag, tips og verktøy for deg</p>
                        </div>
                    </motion.a>

                    {/* Bedrift card */}
                    <motion.a
                        href="/bedrift"
                        className="group flex flex-col items-center gap-4 p-8 bg-white rounded-3xl shadow-sm border border-slate-100 cursor-pointer no-underline"
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.98 }}
                        transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                    >
                        <div className="flex items-center justify-center w-14 h-14 rounded-2xl bg-emerald-50 text-emerald-600 group-hover:bg-emerald-100 transition-colors">
                            <Building2 className="h-7 w-7" />
                        </div>
                        <div>
                            <h3 className="font-black text-xl text-slate-900">Bedrift</h3>
                            <p className="mt-1 text-sm text-slate-500">Skatteinfo og fradrag for din bedrift</p>
                        </div>
                    </motion.a>
                </motion.div>
            </div>
        </section>
    );
}
