import { useState } from 'react';
import { motion } from 'framer-motion';
import { Landmark, TrendingDown, Info, Users, User } from 'lucide-react';
import { TAX_RATES_2026, formatCurrency } from '../../constants/tax-rates';

export default function WealthCalculator() {
    const [wealth, setWealth] = useState(5000000);
    const [isMarried, setIsMarried] = useState(false);

    const { formuesskatt } = TAX_RATES_2026;

    const bunnfradrag = isMarried ? formuesskatt.bunnfradragEktepar : formuesskatt.bunnfradrag;
    const taxableWealth = Math.max(0, wealth - bunnfradrag);

    // Kommune formuesskatt: 0.7% av skattepliktig formue
    const kommuneSkatt = taxableWealth * formuesskatt.satsKommune;

    // Statlig formuesskatt:
    // 0% opp til grenseStatHoey (20 000 000 over bunnfradrag-grensen i praksis)
    // 0.3% over grenseStatHoey
    const taxableForStatHigh = Math.max(0, wealth - formuesskatt.grenseStatHoey);
    const statSkattLav = 0;
    const statSkattHoey = taxableForStatHigh * formuesskatt.satsStatHoey;
    const statSkatt = statSkattLav + statSkattHoey;

    const totalTax = kommuneSkatt + statSkatt;
    const effectiveRate = wealth > 0 ? totalTax / wealth : 0;

    const handleWealthChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value.replace(/\s/g, '');
        const num = parseInt(value, 10);
        setWealth(isNaN(num) ? 0 : Math.max(0, num));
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
                        <Landmark className="w-4 h-4 text-emerald-500" />
                        <span className="text-sm font-medium text-emerald-700">Formue</span>
                    </div>
                    <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight">
                        Formueskattekalkulator
                    </h1>
                    <p className="mt-4 text-lg text-slate-500 max-w-2xl mx-auto leading-relaxed">
                        Beregn formueskatten din for 2026. Oppgi netto formue og se hvor mye du betaler
                        i kommunal og statlig formueskatt.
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
                            Netto formue (kr)
                        </label>
                        <div className="relative">
                            <Landmark className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                            <input
                                type="number"
                                value={wealth || ''}
                                onChange={handleWealthChange}
                                placeholder="5 000 000"
                                min={0}
                                step={100000}
                                className="w-full pl-12 pr-16 py-4 rounded-2xl bg-white border border-slate-200 text-slate-900 text-lg font-medium focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                            />
                            <span className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 font-medium">
                                kr
                            </span>
                        </div>
                        <p className="mt-2 text-sm text-slate-400">
                            Samlet skattemessig netto formue (eiendeler minus gjeld)
                        </p>
                    </div>

                    {/* Married checkbox */}
                    <div className="flex items-center gap-3">
                        <button
                            onClick={() => setIsMarried(!isMarried)}
                            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                                isMarried ? 'bg-emerald-500' : 'bg-slate-300'
                            }`}
                            role="switch"
                            aria-checked={isMarried}
                        >
                            <span
                                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                                    isMarried ? 'translate-x-6' : 'translate-x-1'
                                }`}
                            />
                        </button>
                        <div className="flex items-center gap-2">
                            {isMarried ? (
                                <Users className="w-4 h-4 text-emerald-500" />
                            ) : (
                                <User className="w-4 h-4 text-slate-400" />
                            )}
                            <span className="text-sm font-medium text-slate-700">
                                {isMarried ? 'Gift / registrert partner (dobbelt bunnfradrag)' : 'Enslig (enkelt bunnfradrag)'}
                            </span>
                        </div>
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
                                <p className="text-emerald-100 text-sm font-medium mb-1">Netto formue</p>
                                <p className="text-white text-2xl font-black">{formatCurrency(wealth)}</p>
                            </div>
                            <div>
                                <p className="text-emerald-100 text-sm font-medium mb-1">Total formueskatt</p>
                                <p className="text-white text-2xl font-black">{formatCurrency(Math.round(totalTax))}</p>
                            </div>
                            <div>
                                <p className="text-emerald-100 text-sm font-medium mb-1">Skattepliktig formue</p>
                                <p className="text-white text-2xl font-black">{formatCurrency(taxableWealth)}</p>
                            </div>
                        </div>
                    </div>

                    {/* Effective rate */}
                    <div className="flex items-center justify-center gap-2 py-4 bg-emerald-50 border-b border-slate-200">
                        <TrendingDown className="w-5 h-5 text-emerald-600" />
                        <span className="text-sm font-semibold text-slate-700">
                            Effektiv formueskattesats: {(effectiveRate * 100).toFixed(2)} %
                        </span>
                    </div>

                    {/* Breakdown table */}
                    <div className="p-6 sm:p-8">
                        <h3 className="text-lg font-bold text-slate-900 mb-4">Skatteberegning</h3>
                        <div className="space-y-0 divide-y divide-slate-100">
                            <div className="py-3 flex justify-between items-center">
                                <span className="text-slate-600">Netto formue</span>
                                <span className="font-semibold text-slate-900">{formatCurrency(wealth)}</span>
                            </div>
                            <div className="py-3 flex justify-between items-center">
                                <span className="text-slate-600">
                                    - Bunnfradrag ({isMarried ? 'ektepar' : 'enslig'})
                                </span>
                                <span className="font-semibold text-red-500">-{formatCurrency(bunnfradrag)}</span>
                            </div>
                            <div className="py-3 flex justify-between items-center bg-slate-50 -mx-6 px-6 sm:-mx-8 sm:px-8">
                                <span className="font-semibold text-slate-900">= Skattepliktig formue</span>
                                <span className="font-bold text-slate-900">{formatCurrency(taxableWealth)}</span>
                            </div>

                            {/* Kommunal formueskatt */}
                            <div className="pt-6 pb-3 flex justify-between items-center">
                                <span className="text-slate-600">
                                    Kommunal formueskatt ({(formuesskatt.satsKommune * 100).toFixed(1)} % av {formatCurrency(taxableWealth)})
                                </span>
                                <span className="font-semibold text-slate-900">{formatCurrency(Math.round(kommuneSkatt))}</span>
                            </div>

                            {/* Statlig formueskatt */}
                            <div className="py-3 flex justify-between items-center">
                                <span className="text-slate-600">
                                    Statlig formueskatt, lav sats ({(formuesskatt.satsStatLav * 100).toFixed(1)} %)
                                </span>
                                <span className="font-semibold text-slate-900">{formatCurrency(0)}</span>
                            </div>
                            <div className="py-3 flex justify-between items-center">
                                <span className="text-slate-600">
                                    Statlig formueskatt, hoy sats ({(formuesskatt.satsStatHoey * 100).toFixed(1)} % over {formatCurrency(formuesskatt.grenseStatHoey)})
                                </span>
                                <span className="font-semibold text-slate-900">{formatCurrency(Math.round(statSkattHoey))}</span>
                            </div>

                            {/* Total */}
                            <div className="py-4 flex justify-between items-center bg-emerald-50 -mx-6 px-6 sm:-mx-8 sm:px-8 rounded-2xl mt-4">
                                <span className="font-bold text-slate-900 text-lg">Total formueskatt</span>
                                <span className="font-black text-emerald-700 text-lg">{formatCurrency(Math.round(totalTax))}</span>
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
                        Denne kalkulatoren gir et forenklet estimat av formueskatten for 2026. Skattemessige
                        verdier pa eiendeler (f.eks. primaerbolig, aksjer) kan avvike fra markedsverdi.
                        Kalkulatoren tar ikke hensyn til verdsettelsesrabatter eller saerskilte regler.
                        Kontakt en skatteradgiver for en fullstendig vurdering.
                    </p>
                </motion.div>
            </div>
        </section>
    );
}
