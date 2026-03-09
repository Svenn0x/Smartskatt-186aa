'use client';

import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Building2, TrendingUp, Receipt, MinusCircle } from 'lucide-react';

function formatNOK(value: number): string {
    return Math.round(value).toLocaleString('nb-NO');
}

function parseInput(raw: string): number {
    const cleaned = raw.replace(/\s/g, '').replace(/[^0-9]/g, '');
    if (cleaned === '') return 0;
    return parseInt(cleaned, 10) || 0;
}

export default function BusinessCalculator() {
    const [revenueStr, setRevenueStr] = useState<string>('2 000 000');
    const [costsStr, setCostsStr] = useState<string>('1 400 000');

    const revenue = parseInput(revenueStr);
    const costs = parseInput(costsStr);

    const results = useMemo(() => {
        const profit = revenue - costs;
        const corporateTax = profit > 0 ? profit * 0.22 : 0;
        const netProfit = profit - corporateTax;
        const taxRate = profit > 0 ? (corporateTax / revenue) * 100 : 0;

        return { profit, corporateTax, netProfit, taxRate };
    }, [revenue, costs]);

    const handleRevenueChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const raw = e.target.value.replace(/\s/g, '').replace(/[^0-9]/g, '');
        if (raw === '') {
            setRevenueStr('');
        } else {
            const num = parseInt(raw, 10);
            if (!isNaN(num)) {
                setRevenueStr(formatNOK(Math.min(num, 999999999)));
            }
        }
    };

    const handleCostsChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const raw = e.target.value.replace(/\s/g, '').replace(/[^0-9]/g, '');
        if (raw === '') {
            setCostsStr('');
        } else {
            const num = parseInt(raw, 10);
            if (!isNaN(num)) {
                setCostsStr(formatNOK(Math.min(num, 999999999)));
            }
        }
    };

    return (
        <div className="space-y-6">
            {/* Intro */}
            <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-100">
                    <Building2 className="h-5 w-5 text-emerald-600" />
                </div>
                <div>
                    <h3 className="text-lg font-semibold text-slate-900">
                        Bedriftsskatt (AS) 2026
                    </h3>
                    <p className="mt-1 text-sm text-slate-500">
                        Beregn selskapsskatten for et aksjeselskap. Skattesatsen for alminnelig
                        inntekt er 22 % av overskuddet.
                    </p>
                </div>
            </div>

            {/* Input card */}
            <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm"
            >
                <div className="space-y-4">
                    <div>
                        <label
                            className="block text-sm font-medium text-slate-700"
                            htmlFor="revenue-input"
                        >
                            <span className="flex items-center gap-2">
                                <TrendingUp className="h-4 w-4 text-emerald-500" />
                                Omsetning (kr)
                            </span>
                        </label>
                        <input
                            id="revenue-input"
                            type="text"
                            inputMode="numeric"
                            value={revenueStr}
                            onChange={handleRevenueChange}
                            className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-lg font-semibold text-slate-900 outline-none transition-colors focus:border-emerald-400 focus:bg-white focus:ring-2 focus:ring-emerald-100"
                            placeholder="0"
                        />
                    </div>

                    <div>
                        <label
                            className="block text-sm font-medium text-slate-700"
                            htmlFor="costs-input"
                        >
                            <span className="flex items-center gap-2">
                                <MinusCircle className="h-4 w-4 text-red-400" />
                                Kostnader (kr)
                            </span>
                        </label>
                        <input
                            id="costs-input"
                            type="text"
                            inputMode="numeric"
                            value={costsStr}
                            onChange={handleCostsChange}
                            className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-lg font-semibold text-slate-900 outline-none transition-colors focus:border-emerald-400 focus:bg-white focus:ring-2 focus:ring-emerald-100"
                            placeholder="0"
                        />
                    </div>
                </div>
            </motion.div>

            {/* Results */}
            <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: 0.05 }}
                className="space-y-4"
            >
                {/* Summary cards */}
                <div className="grid gap-4 sm:grid-cols-2">
                    <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
                        <div className="flex items-center gap-2 text-sm font-medium text-slate-500">
                            <Receipt className="h-4 w-4" />
                            Selskapsskatt (22 %)
                        </div>
                        <p className="mt-2 text-2xl font-bold text-slate-900">
                            {formatNOK(results.corporateTax)} kr
                        </p>
                    </div>
                    <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
                        <div className="text-sm font-medium text-slate-500">Resultat etter skatt</div>
                        <p
                            className={`mt-2 text-2xl font-bold ${
                                results.netProfit >= 0 ? 'text-emerald-600' : 'text-red-500'
                            }`}
                        >
                            {formatNOK(results.netProfit)} kr
                        </p>
                    </div>
                </div>

                {/* Breakdown table */}
                <div className="rounded-3xl border border-slate-200 bg-white shadow-sm">
                    <div className="border-b border-slate-100 px-6 py-4">
                        <h4 className="text-sm font-semibold text-slate-900">
                            Beregning - detaljer
                        </h4>
                    </div>
                    <div className="divide-y divide-slate-100">
                        <Row label="Omsetning" value={formatNOK(revenue)} bold />
                        <Row label="Kostnader" value={`- ${formatNOK(costs)}`} sub />
                        <Row
                            label="Overskudd"
                            value={formatNOK(results.profit)}
                            bold
                            highlight
                            negative={results.profit < 0}
                        />
                        <Row
                            label="Selskapsskatt (22 %)"
                            value={formatNOK(results.corporateTax)}
                        />
                        <div className="flex items-center justify-between bg-emerald-50 px-6 py-4">
                            <span className="text-sm font-bold text-emerald-900">
                                Resultat etter skatt
                            </span>
                            <span className="text-sm font-bold text-emerald-900">
                                {formatNOK(results.netProfit)} kr
                            </span>
                        </div>
                    </div>
                </div>

                {results.profit < 0 && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="rounded-2xl border border-amber-200 bg-amber-50 px-5 py-4"
                    >
                        <p className="text-sm text-amber-800">
                            Selskapet har et underskudd. Det beregnes ikke skatt ved negativt
                            resultat. Underskuddet kan fremføres til fradrag i senere års overskudd.
                        </p>
                    </motion.div>
                )}
            </motion.div>
        </div>
    );
}

function Row({
    label,
    value,
    bold,
    sub,
    highlight,
    negative,
}: {
    label: string;
    value: string;
    bold?: boolean;
    sub?: boolean;
    highlight?: boolean;
    negative?: boolean;
}) {
    return (
        <div
            className={`flex items-center justify-between px-6 py-3 ${
                highlight ? 'bg-slate-50' : ''
            }`}
        >
            <span
                className={`text-sm ${bold ? 'font-semibold text-slate-900' : 'text-slate-600'} ${
                    sub ? 'pl-4' : ''
                }`}
            >
                {label}
            </span>
            <span
                className={`text-sm font-medium ${
                    negative ? 'text-red-500' : bold ? 'text-slate-900' : 'text-slate-700'
                }`}
            >
                {value} kr
            </span>
        </div>
    );
}
