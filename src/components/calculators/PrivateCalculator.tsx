import { useState } from 'react';
import { motion } from 'framer-motion';
import { Calculator, TrendingDown, Info, User } from 'lucide-react';
import { TAX_RATES_2026, formatCurrency, formatNumber } from '../../constants/tax-rates';

function calculateTrinnskatt(salary: number): { total: number; breakdown: { from: number; to: number; rate: number; tax: number }[] } {
    const breakdown: { from: number; to: number; rate: number; tax: number }[] = [];
    let total = 0;

    for (const bracket of TAX_RATES_2026.trinnskatt) {
        if (salary <= bracket.from) break;
        const taxableInBracket = Math.min(salary, bracket.to) - bracket.from;
        const tax = taxableInBracket * bracket.rate;
        if (tax > 0) {
            breakdown.push({
                from: bracket.from,
                to: Math.min(salary, bracket.to),
                rate: bracket.rate,
                tax,
            });
        }
        total += tax;
    }

    return { total, breakdown };
}

export default function PrivateCalculator() {
    const [salary, setSalary] = useState(550000);

    const minstefradragRaw = salary * TAX_RATES_2026.minstefradragSats;
    const minstefradrag = Math.max(
        TAX_RATES_2026.minstefradragMin,
        Math.min(minstefradragRaw, TAX_RATES_2026.minstefradragMax)
    );
    const personfradrag = TAX_RATES_2026.personfradrag;

    const taxableOrdinaryIncome = Math.max(0, salary - minstefradrag - personfradrag);
    const alminneligSkatt = taxableOrdinaryIncome * TAX_RATES_2026.alminneligSkattSats;

    const trinnskatt = calculateTrinnskatt(salary);
    const trygdeavgift = salary * TAX_RATES_2026.trygdeavgiftLoenn;

    const totalTax = alminneligSkatt + trinnskatt.total + trygdeavgift;
    const netIncome = salary - totalTax;
    const effectiveRate = salary > 0 ? totalTax / salary : 0;

    const handleSalaryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value.replace(/\s/g, '');
        const num = parseInt(value, 10);
        setSalary(isNaN(num) ? 0 : Math.max(0, num));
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
                        <User className="w-4 h-4 text-emerald-500" />
                        <span className="text-sm font-medium text-emerald-700">Privatperson</span>
                    </div>
                    <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight">
                        Skattekalulator for lønnsmottakere
                    </h1>
                    <p className="mt-4 text-lg text-slate-500 max-w-2xl mx-auto leading-relaxed">
                        Beregn skatten din for 2026. Skriv inn brutto årslønn og se hvor mye du betaler i skatt,
                        trygdeavgift og trinnskatt.
                    </p>
                </motion.div>

                {/* Input */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.1 }}
                    className="bg-slate-50 rounded-3xl p-6 sm:p-8 shadow-sm mb-8"
                >
                    <label className="block text-sm font-semibold text-slate-700 mb-2">
                        Brutto årslønn (kr)
                    </label>
                    <div className="relative">
                        <Calculator className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                        <input
                            type="number"
                            value={salary || ''}
                            onChange={handleSalaryChange}
                            placeholder="550 000"
                            min={0}
                            step={10000}
                            className="w-full pl-12 pr-16 py-4 rounded-2xl bg-white border border-slate-200 text-slate-900 text-lg font-medium focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                        />
                        <span className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 font-medium">
                            kr
                        </span>
                    </div>
                    <p className="mt-2 text-sm text-slate-400">
                        Skriv inn din brutto årslønn før skatt
                    </p>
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
                                <p className="text-emerald-100 text-sm font-medium mb-1">Brutto lønn</p>
                                <p className="text-white text-2xl font-black">{formatCurrency(salary)}</p>
                            </div>
                            <div>
                                <p className="text-emerald-100 text-sm font-medium mb-1">Total skatt</p>
                                <p className="text-white text-2xl font-black">{formatCurrency(Math.round(totalTax))}</p>
                            </div>
                            <div>
                                <p className="text-emerald-100 text-sm font-medium mb-1">Netto inntekt</p>
                                <p className="text-white text-2xl font-black">{formatCurrency(Math.round(netIncome))}</p>
                            </div>
                        </div>
                    </div>

                    {/* Effective rate */}
                    <div className="flex items-center justify-center gap-2 py-4 bg-emerald-50 border-b border-slate-200">
                        <TrendingDown className="w-5 h-5 text-emerald-600" />
                        <span className="text-sm font-semibold text-slate-700">
                            Effektiv skattesats: {(effectiveRate * 100).toFixed(1)} %
                        </span>
                    </div>

                    {/* Breakdown table */}
                    <div className="p-6 sm:p-8">
                        <h3 className="text-lg font-bold text-slate-900 mb-4">Skatteberegning</h3>
                        <div className="space-y-0 divide-y divide-slate-100">
                            {/* Fradrag section */}
                            <div className="py-3 flex justify-between items-center">
                                <span className="text-slate-600">Brutto lønn</span>
                                <span className="font-semibold text-slate-900">{formatCurrency(salary)}</span>
                            </div>
                            <div className="py-3 flex justify-between items-center">
                                <span className="text-slate-600">- Minstefradrag ({(TAX_RATES_2026.minstefradragSats * 100).toFixed(0)} %)</span>
                                <span className="font-semibold text-red-500">-{formatCurrency(Math.round(minstefradrag))}</span>
                            </div>
                            <div className="py-3 flex justify-between items-center">
                                <span className="text-slate-600">- Personfradrag</span>
                                <span className="font-semibold text-red-500">-{formatCurrency(personfradrag)}</span>
                            </div>
                            <div className="py-3 flex justify-between items-center bg-slate-50 -mx-6 px-6 sm:-mx-8 sm:px-8">
                                <span className="font-semibold text-slate-900">= Alminnelig inntekt (grunnlag)</span>
                                <span className="font-bold text-slate-900">{formatCurrency(Math.round(taxableOrdinaryIncome))}</span>
                            </div>

                            {/* Skatter */}
                            <div className="pt-6 pb-3 flex justify-between items-center">
                                <span className="text-slate-600">
                                    Alminnelig skatt ({(TAX_RATES_2026.alminneligSkattSats * 100).toFixed(0)} % av {formatCurrency(Math.round(taxableOrdinaryIncome))})
                                </span>
                                <span className="font-semibold text-slate-900">{formatCurrency(Math.round(alminneligSkatt))}</span>
                            </div>

                            {/* Trinnskatt */}
                            {trinnskatt.breakdown.map((step, i) => (
                                <div key={i} className="py-3 flex justify-between items-center">
                                    <span className="text-slate-600">
                                        Trinnskatt trinn {i + 2}: {(step.rate * 100).toFixed(1)} % ({formatNumber(step.from)} - {formatNumber(step.to)})
                                    </span>
                                    <span className="font-semibold text-slate-900">{formatCurrency(Math.round(step.tax))}</span>
                                </div>
                            ))}

                            <div className="py-3 flex justify-between items-center">
                                <span className="text-slate-600">
                                    Trygdeavgift ({(TAX_RATES_2026.trygdeavgiftLoenn * 100).toFixed(1)} % av brutto lønn)
                                </span>
                                <span className="font-semibold text-slate-900">{formatCurrency(Math.round(trygdeavgift))}</span>
                            </div>

                            {/* Total */}
                            <div className="py-4 flex justify-between items-center bg-emerald-50 -mx-6 px-6 sm:-mx-8 sm:px-8 rounded-2xl mt-4">
                                <span className="font-bold text-slate-900 text-lg">Total skatt</span>
                                <span className="font-black text-emerald-700 text-lg">{formatCurrency(Math.round(totalTax))}</span>
                            </div>
                            <div className="py-4 flex justify-between items-center">
                                <span className="font-bold text-slate-900 text-lg">Netto inntekt etter skatt</span>
                                <span className="font-black text-emerald-600 text-lg">{formatCurrency(Math.round(netIncome))}</span>
                            </div>
                            <div className="py-3 flex justify-between items-center">
                                <span className="text-slate-600">Netto per maned (ca.)</span>
                                <span className="font-semibold text-slate-900">{formatCurrency(Math.round(netIncome / 12))}</span>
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
                        Denne kalkulatoren gir et forenklet estimat basert pa skattesatsene for 2026.
                        Den tar ikke hensyn til andre fradrag, tilleggsinntekter, eller spesielle forhold.
                        For en fullstendig skatteberegning, se Skatteetatens offisielle kalkulator.
                    </p>
                </motion.div>
            </div>
        </section>
    );
}
