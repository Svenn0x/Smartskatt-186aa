'use client';

import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Landmark, Building, Crown, Receipt } from 'lucide-react';

function formatNOK(value: number): string {
    return Math.round(value).toLocaleString('nb-NO');
}

export default function WealthCalculator() {
    const [wealth, setWealth] = useState<number>(5000000);
    const [inputValue, setInputValue] = useState<string>('5 000 000');

    const results = useMemo(() => {
        const municipalThreshold = 1700000;
        const stateHighThreshold = 20000000;

        // Municipal wealth tax: 0.7% above 1,700,000
        const municipalBase = Math.max(0, wealth - municipalThreshold);
        const municipalTax = municipalBase * 0.007;

        // State wealth tax low: 0.3% between 1,700,000 and 20,000,000
        const stateLowBase = Math.max(
            0,
            Math.min(wealth, stateHighThreshold) - municipalThreshold
        );
        const stateLowTax = stateLowBase * 0.003;

        // State wealth tax high: 0.4% above 20,000,000
        const stateHighBase = Math.max(0, wealth - stateHighThreshold);
        const stateHighTax = stateHighBase * 0.004;

        const stateTax = stateLowTax + stateHighTax;
        const totalTax = municipalTax + stateTax;
        const effectiveRate = wealth > 0 ? (totalTax / wealth) * 100 : 0;

        return {
            municipalBase,
            municipalTax,
            stateLowBase,
            stateLowTax,
            stateHighBase,
            stateHighTax,
            stateTax,
            totalTax,
            effectiveRate,
        };
    }, [wealth]);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const raw = e.target.value.replace(/\s/g, '').replace(/[^0-9]/g, '');
        if (raw === '') {
            setInputValue('');
            setWealth(0);
        } else {
            const num = parseInt(raw, 10);
            if (!isNaN(num)) {
                const clamped = Math.min(num, 100000000);
                setInputValue(formatNOK(clamped));
                setWealth(clamped);
            }
        }
    };

    const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const num = parseInt(e.target.value, 10);
        setWealth(num);
        setInputValue(formatNOK(num));
    };

    return (
        <div className="space-y-6">
            {/* Intro */}
            <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-100">
                    <Landmark className="h-5 w-5 text-emerald-600" />
                </div>
                <div>
                    <h3 className="text-lg font-semibold text-slate-900">
                        Formueskatt 2026
                    </h3>
                    <p className="mt-1 text-sm text-slate-500">
                        Beregn formuesskatt basert på netto skattemessig formue. Formuesskatt
                        betales til kommune og stat, med bunnfradrag på 1 700 000 kr.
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
                <label className="block text-sm font-medium text-slate-700" htmlFor="wealth-input">
                    Netto formue (kr)
                </label>
                <div className="mt-2 flex items-center gap-3">
                    <input
                        id="wealth-input"
                        type="text"
                        inputMode="numeric"
                        value={inputValue}
                        onChange={handleInputChange}
                        className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-lg font-semibold text-slate-900 outline-none transition-colors focus:border-emerald-400 focus:bg-white focus:ring-2 focus:ring-emerald-100"
                        placeholder="0"
                    />
                    <span className="shrink-0 text-sm font-medium text-slate-400">kr</span>
                </div>

                <input
                    type="range"
                    min={0}
                    max={50000000}
                    step={100000}
                    value={Math.min(wealth, 50000000)}
                    onChange={handleSliderChange}
                    className="mt-4 w-full cursor-pointer accent-emerald-500"
                />
                <div className="mt-1 flex justify-between text-xs text-slate-400">
                    <span>0 kr</span>
                    <span>50 000 000 kr</span>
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
                <div className="grid gap-4 sm:grid-cols-3">
                    <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
                        <div className="flex items-center gap-2 text-sm font-medium text-slate-500">
                            <Receipt className="h-4 w-4" />
                            Total formueskatt
                        </div>
                        <p className="mt-2 text-2xl font-bold text-slate-900">
                            {formatNOK(results.totalTax)} kr
                        </p>
                    </div>
                    <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
                        <div className="flex items-center gap-2 text-sm font-medium text-slate-500">
                            <Building className="h-4 w-4" />
                            Kommunal
                        </div>
                        <p className="mt-2 text-2xl font-bold text-slate-900">
                            {formatNOK(results.municipalTax)} kr
                        </p>
                    </div>
                    <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
                        <div className="flex items-center gap-2 text-sm font-medium text-slate-500">
                            <Crown className="h-4 w-4" />
                            Statlig
                        </div>
                        <p className="mt-2 text-2xl font-bold text-slate-900">
                            {formatNOK(results.stateTax)} kr
                        </p>
                    </div>
                </div>

                {/* Breakdown table */}
                <div className="rounded-3xl border border-slate-200 bg-white shadow-sm">
                    <div className="border-b border-slate-100 px-6 py-4">
                        <h4 className="text-sm font-semibold text-slate-900">
                            Skatteberegning - detaljer
                        </h4>
                    </div>
                    <div className="divide-y divide-slate-100">
                        <Row label="Netto formue" value={formatNOK(wealth)} bold />
                        <Row
                            label="Bunnfradrag"
                            value={`- ${formatNOK(1700000)}`}
                            sub
                        />
                        <Row
                            label="Skattepliktig formue"
                            value={formatNOK(Math.max(0, wealth - 1700000))}
                            bold
                            highlight
                        />

                        {/* Municipal */}
                        <div className="px-6 py-3">
                            <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                                Kommunal formueskatt
                            </p>
                        </div>
                        <Row
                            label="0,7 % av formue over 1 700 000"
                            value={formatNOK(results.municipalTax)}
                        />

                        {/* State */}
                        <div className="px-6 py-3">
                            <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                                Statlig formueskatt
                            </p>
                        </div>
                        <Row
                            label="0,3 % av formue mellom 1 700 000 og 20 000 000"
                            value={formatNOK(results.stateLowTax)}
                            sub
                        />
                        <Row
                            label="0,4 % av formue over 20 000 000"
                            value={formatNOK(results.stateHighTax)}
                            sub
                        />

                        {/* Effective rate */}
                        {wealth > 1700000 && (
                            <Row
                                label="Effektiv formueskattesats"
                                value={`${results.effectiveRate.toFixed(2)} %`}
                                noKr
                            />
                        )}

                        {/* Total */}
                        <div className="flex items-center justify-between bg-emerald-50 px-6 py-4">
                            <span className="text-sm font-bold text-emerald-900">
                                Total formueskatt
                            </span>
                            <span className="text-sm font-bold text-emerald-900">
                                {formatNOK(results.totalTax)} kr
                            </span>
                        </div>
                    </div>
                </div>

                {wealth <= 1700000 && wealth > 0 && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="rounded-2xl border border-emerald-200 bg-emerald-50 px-5 py-4"
                    >
                        <p className="text-sm text-emerald-800">
                            Formuen din er under bunnfradraget på 1 700 000 kr. Du betaler ingen
                            formueskatt.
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
    noKr,
}: {
    label: string;
    value: string;
    bold?: boolean;
    sub?: boolean;
    highlight?: boolean;
    noKr?: boolean;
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
                className={`text-sm font-medium ${bold ? 'text-slate-900' : 'text-slate-700'}`}
            >
                {value}
                {!noKr ? ' kr' : ''}
            </span>
        </div>
    );
}
