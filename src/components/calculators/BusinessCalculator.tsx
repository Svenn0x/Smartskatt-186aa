import { useState } from 'react';
import { motion } from 'framer-motion';
import { Building2, Calculator, TrendingDown, Info, Receipt, Minus } from 'lucide-react';
import { TAX_RATES_2026, formatCurrency } from '../../constants/tax-rates';

export default function BusinessCalculator() {
    const [revenue, setRevenue] = useState(2000000);
    const [costs, setCosts] = useState(1200000);

    const profit = Math.max(0, revenue - costs);
    const corporateTax = profit > 0 ? profit * TAX_RATES_2026.selskapsskattSats : 0;
    const netResult = profit - corporateTax;
    const effectiveRate = revenue > 0 ? corporateTax / revenue : 0;
    const profitMargin = revenue > 0 ? profit / revenue : 0;

    const handleRevenueChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value.replace(/\s/g, '');
        const num = parseInt(value, 10);
        setRevenue(isNaN(num) ? 0 : Math.max(0, num));
    };

    const handleCostsChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value.replace(/\s/g, '');
        const num = parseInt(value, 10);
        setCosts(isNaN(num) ? 0 : Math.max(0, num));
    };

    return (
        <section className="py-16 lg:py-24 bg-white">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="text-center mb-12"
                >
                    <div className="inline-flex items-center gap-2 bg-emerald-50 rounded-full px-4 py-1.5 mb-4">
                        <Building2 className="w-4 h-4 text-emerald-500" />
                        <span className="text-sm font-medium text-emerald-700">Bedrift</span>
                    </div>
                    <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight">
                        Skattekalkulator for bedrifter
                    </h1>
                    <p className="mt-4 text-lg text-slate-500 max-w-2xl mx-auto leading-relaxed">
                        Beregn selskapsskatten for 2026. Skriv inn omsetning og kostnader for a se
                        overskudd og skattebelastning.
                    </p>
                </motion.div>

                {/* Inputs */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.1 }}
                    className="bg-slate-50 rounded-3xl p-6 sm:p-8 shadow-sm mb-8 space-y-6"
                >
                    <div>
                        <label className="block text-sm font-semibold text-slate-700 mb-2">
                            Omsetning (kr)
                        </label>
                        <div className="relative">
                            <Receipt className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                            <input
                                type="number"
                                value={revenue || ''}
                                onChange={handleRevenueChange}
                                placeholder="2 000 000"
                                min={0}
                                step={50000}
                                className="w-full pl-12 pr-16 py-4 rounded-2xl bg-white border border-slate-200 text-slate-900 text-lg font-medium focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                            />
                            <span className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 font-medium">
                                kr
                            </span>
                        </div>
                        <p className="mt-2 text-sm text-slate-400">
                            Total omsetning for regnskapsaret
                        </p>
                    </div>

                    <div>
                        <label className="block text-sm font-semibold text-slate-700 mb-2">
                            Kostnader (kr)
                        </label>
                        <div className="relative">
                            <Minus className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                            <input
                                type="number"
                                value={costs || ''}
                                onChange={handleCostsChange}
                                placeholder="1 200 000"
                                min={0}
                                step={50000}
                                className="w-full pl-12 pr-16 py-4 rounded-2xl bg-white border border-slate-200 text-slate-900 text-lg font-medium focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                            />
                            <span className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 font-medium">
                                kr
                            </span>
                        </div>
                        <p className="mt-2 text-sm text-slate-400">
                            Totale fradragsberettigede kostnader
                        </p>
                    </div>
                </motion.div>

                {/* Results */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden"
                >
                    {/* Summary header */}
                    <div className="bg-gradient-to-r from-emerald-500 to-emerald-600 p-6 sm:p-8">
                        <div className="grid sm:grid-cols-3 gap-6 text-center">
                            <div>
                                <p className="text-emerald-100 text-sm font-medium mb-1">Overskudd</p>
                                <p className="text-white text-2xl font-black">{formatCurrency(profit)}</p>
                            </div>
                            <div>
                                <p className="text-emerald-100 text-sm font-medium mb-1">Selskapsskatt</p>
                                <p className="text-white text-2xl font-black">{formatCurrency(Math.round(corporateTax))}</p>
                            </div>
                            <div>
                                <p className="text-emerald-100 text-sm font-medium mb-1">Netto resultat</p>
                                <p className="text-white text-2xl font-black">{formatCurrency(Math.round(netResult))}</p>
                            </div>
                        </div>
                    </div>

                    {/* Effective rate */}
                    <div className="flex items-center justify-center gap-4 py-4 bg-emerald-50 border-b border-slate-200">
                        <div className="flex items-center gap-2">
                            <TrendingDown className="w-5 h-5 text-emerald-600" />
                            <span className="text-sm font-semibold text-slate-700">
                                Effektiv skattesats: {(effectiveRate * 100).toFixed(1)} %
                            </span>
                        </div>
                        <span className="text-slate-300">|</span>
                        <div className="flex items-center gap-2">
                            <Calculator className="w-5 h-5 text-emerald-600" />
                            <span className="text-sm font-semibold text-slate-700">
                                Overskuddsmargin: {(profitMargin * 100).toFixed(1)} %
                            </span>
                        </div>
                    </div>

                    {/* Breakdown table */}
                    <div className="p-6 sm:p-8">
                        <h3 className="text-lg font-bold text-slate-900 mb-4">Skatteberegning</h3>
                        <div className="space-y-0 divide-y divide-slate-100">
                            <div className="py-3 flex justify-between items-center">
                                <span className="text-slate-600">Omsetning</span>
                                <span className="font-semibold text-slate-900">{formatCurrency(revenue)}</span>
                            </div>
                            <div className="py-3 flex justify-between items-center">
                                <span className="text-slate-600">- Kostnader</span>
                                <span className="font-semibold text-red-500">-{formatCurrency(costs)}</span>
                            </div>
                            <div className="py-3 flex justify-between items-center bg-slate-50 -mx-6 px-6 sm:-mx-8 sm:px-8">
                                <span className="font-semibold text-slate-900">= Overskudd for skatt</span>
                                <span className="font-bold text-slate-900">{formatCurrency(profit)}</span>
                            </div>

                            <div className="pt-6 pb-3 flex justify-between items-center">
                                <span className="text-slate-600">
                                    Selskapsskatt ({(TAX_RATES_2026.selskapsskattSats * 100).toFixed(0)} % av overskudd)
                                </span>
                                <span className="font-semibold text-slate-900">{formatCurrency(Math.round(corporateTax))}</span>
                            </div>

                            {/* Total */}
                            <div className="py-4 flex justify-between items-center bg-emerald-50 -mx-6 px-6 sm:-mx-8 sm:px-8 rounded-2xl mt-4">
                                <span className="font-bold text-slate-900 text-lg">Total skatt</span>
                                <span className="font-black text-emerald-700 text-lg">{formatCurrency(Math.round(corporateTax))}</span>
                            </div>
                            <div className="py-4 flex justify-between items-center">
                                <span className="font-bold text-slate-900 text-lg">Netto resultat etter skatt</span>
                                <span className="font-black text-emerald-600 text-lg">{formatCurrency(Math.round(netResult))}</span>
                            </div>
                        </div>
                    </div>
                </motion.div>

                {/* Disclaimer */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.3 }}
                    className="mt-8 flex items-start gap-3 bg-slate-50 rounded-3xl p-6 shadow-sm"
                >
                    <Info className="w-5 h-5 text-slate-400 shrink-0 mt-0.5" />
                    <p className="text-sm text-slate-500 leading-relaxed">
                        Denne kalkulatoren gir et forenklet estimat av selskapsskatt for 2026. Den tar ikke
                        hensyn til avskrivninger, fremforbart underskudd, konsernbidrag, eller andre
                        skattemessige disposisjoner. For en fullstendig beregning bor du konsultere en
                        autorisert regnskapsforer.
                    </p>
                </motion.div>
            </div>
        </section>
    );
}
