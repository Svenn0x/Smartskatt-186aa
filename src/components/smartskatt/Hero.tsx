import { motion } from 'framer-motion';
import { Search, User, Building2, ArrowRight, TrendingUp, ShieldCheck, Calculator } from 'lucide-react';
import { useState } from 'react';

export default function Hero() {
    const [searchQuery, setSearchQuery] = useState('');

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        if (searchQuery.trim()) {
            window.location.href = `/blogg?q=${encodeURIComponent(searchQuery)}`;
        }
    };

    return (
        <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-emerald-900 pt-24 pb-20 lg:pt-32 lg:pb-28">
            {/* Background decoration */}
            <div className="absolute inset-0 overflow-hidden">
                <div className="absolute -top-40 -right-40 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl" />
                <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-emerald-500/5 rounded-full blur-3xl" />
            </div>

            <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center max-w-4xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                    >
                        <div className="inline-flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/20 rounded-full px-4 py-1.5 mb-6">
                            <TrendingUp className="w-4 h-4 text-emerald-400" />
                            <span className="text-sm font-medium text-emerald-300">Oppdatert for skatteåret 2026</span>
                        </div>
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                        className="text-4xl sm:text-5xl lg:text-7xl font-black text-white tracking-tight leading-tight"
                    >
                        Forstå skatten din.{' '}
                        <span className="text-emerald-400">Spar penger.</span>
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        className="mt-6 text-lg sm:text-xl text-slate-300 max-w-2xl mx-auto leading-relaxed"
                    >
                        Norges mest brukervennlige portal for skatteinformasjon. Kalkulatorer, guider og tips som hjelper deg å spare penger – helt lovlig.
                    </motion.p>

                    {/* Search */}
                    <motion.form
                        onSubmit={handleSearch}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.3 }}
                        className="mt-8 max-w-xl mx-auto"
                    >
                        <div className="relative">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                            <input
                                type="text"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                placeholder="Søk etter skatteinformasjon..."
                                className="w-full pl-12 pr-4 py-4 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/20 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent text-base"
                            />
                        </div>
                    </motion.form>

                    {/* CTA Buttons */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.4 }}
                        className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
                    >
                        <a
                            href="/privat"
                            className="group flex items-center gap-3 bg-white text-slate-900 font-semibold px-8 py-4 rounded-2xl transition-all hover:shadow-xl hover:shadow-emerald-500/10 w-full sm:w-auto no-underline"
                        >
                            <User className="w-5 h-5 text-emerald-500" />
                            <span>Privatperson</span>
                            <ArrowRight className="w-4 h-4 text-slate-400 group-hover:translate-x-1 transition-transform" />
                        </a>
                        <a
                            href="/bedrift"
                            className="group flex items-center gap-3 bg-emerald-500 text-white font-semibold px-8 py-4 rounded-2xl transition-all hover:bg-emerald-600 hover:shadow-xl hover:shadow-emerald-500/20 w-full sm:w-auto no-underline"
                        >
                            <Building2 className="w-5 h-5" />
                            <span>Bedrift</span>
                            <ArrowRight className="w-4 h-4 text-emerald-200 group-hover:translate-x-1 transition-transform" />
                        </a>
                    </motion.div>
                </div>

                {/* Stats */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.6 }}
                    className="mt-16 grid grid-cols-2 lg:grid-cols-4 gap-4 max-w-3xl mx-auto"
                >
                    {[
                        { icon: Calculator, label: 'Kalkulatorer', value: '3+' },
                        { icon: ShieldCheck, label: 'Oppdaterte guider', value: '10+' },
                        { icon: TrendingUp, label: 'Skatteåret', value: '2026' },
                        { icon: User, label: 'For alle', value: '100%' },
                    ].map((stat, i) => (
                        <div key={i} className="text-center p-4 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10">
                            <stat.icon className="w-5 h-5 text-emerald-400 mx-auto mb-2" />
                            <div className="text-2xl font-black text-white">{stat.value}</div>
                            <div className="text-xs text-slate-400 mt-1">{stat.label}</div>
                        </div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
