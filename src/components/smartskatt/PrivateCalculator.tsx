'use client';

import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Calculator, TrendingDown, Receipt } from 'lucide-react';

function formatNOK(value: number): string {
    return Math.round(value).toLocaleString('nb-NO');
}

function calculateTrinnskatt(salary: number): number {
    const brackets = [
        { lower: 0, upper: 208050, rate: 0.0 },
        { lower: 208050, upper: 292850, rate: 0.017 },
        { lower: 292850, upper: 670000, rate: 0.04 },
        { lower: 670000, upper: 937900, rate: 0.134 },
        { lower: 937900, upper: 1350000, rate: 0.166 },
        { lower: 1350000, upper: Infinity, rate: 0.176 },
    ];

    let tax = 0;
    for (const bracket of brackets) {
        if (salary > bracket.lower) {
            const taxableInBracket = Math.min(salary, bracket.upper) - bracket.lower;
            tax += taxableInBracket * bracket.rate;
        }
    }
    return tax;
}

function calculateTrinnskattBreakdown(salary: number): { label: string; amount: number }[] {
    const brackets = [
        { lower: 0, upper: 208050, rate: 0.0, label: '0 - 208 050: 0 %' },
        { lower: 208050, upper: 292850, rate: 0.017, label: '208 050 - 292 850: 1,7 %' },
        { lower: 292850, upper: 670000, rate: 0.04, label: '292 850 - 670 000: 4,0 %' },
        { lower: 670000, upper: 937900, rate: 0.134, label: '670 000 - 937 900: 13,4 %' },
        { lower: 937900, upper: 1350000, rate: 0.166, label: '937 900 - 1 350 000: 16,6 %' },
        { lower: 1350000, upper: Infinity, rate: 0.176, label: 'Over 1 350 000: 17,6 %' },
    ];

    const breakdown: { label: string; amount: number }[] = [];
    for (const bracket of brackets) {
        if (salary > bracket.lower && bracket.rate > 0) {
            const taxableInBracket = Math.min(salary, bracket.upper) - bracket.lower;
            breakdown.push({
                label: bracket.label,
                amount: taxableInBracket * bracket.rate,
            });
        }
    }
    return breakdown;
}

export default function PrivateCalculator() {
    const [salary, setSalary] = useState<number>(600000);
    const [inputValue, setInputValue] = useState<string>('600 000');

    const results = useMemo(() => {
        if (salary <= 0) {
            return {
                minstefradrag: 0,
                personfradrag: 114540,
                taxableIncome: 0,
                generalTax: 0,
                trinnskatt: 0,
                trinnskattBreakdown: [],
                trygdeavgift: 0,
                totalTax: 0,
                effectiveRate: 0,
                netIncome: 0,
            };
        }

        const rawMinstefradrag = salary * 0.46;
        const minstefradrag = Math.max(31800, Math.min(117600, rawMinstefradrag));
        const personfradrag = 114540;

        const taxableIncome = Math.max(0, salary - minstefradrag - personfradrag);
        const generalTax = taxableIncome * 0.22;

        const trinnskatt = calculateTrinnskatt(salary);
        const trinnskattBreakdown = calculateTrinnskattBreakdown(salary);

        const trygdeavgift = salary * 0.078;

        const totalTax = generalTax + trinnskatt + trygdeavgift;
        const effectiveRate = salary > 0 ? (totalTax / salary) * 100 : 0;
        const netIncome = salary - totalTax;

        return {
            minstefradrag,
            personfradrag,
            taxableIncome,
            generalTax,
            trinnskatt,
            trinnskattBreakdown,
            trygdeavgift,
            totalTax,
            effectiveRate,
            netIncome,
        };
    }, [salary]);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const raw = e.target.value.replace(/\s/g, '').replace(/[^0-9]/g, '');
        const num = parseInt(raw, 10);
        if (raw === '') {
            setInputValue('');
            setSalary(0);
        } else if (!isNaN(num)) {
            const clamped = Math.min(num, 3000000);
            setInputValue(formatNOK(clamped));
            setSalary(clamped);
        }
    };

    const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const num = parseInt(e.target.value, 10);
        setSalary(num);
        setInputValue(formatNOK(num));
    };

    return (
        <div className="space-y-6">
            {/* Intro */}
            <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-100">
                    <Calculator className="h-5 w-5 text-emerald-600" />
                </div>
                <div>
                    <h3 className="text-lg font-semibold text-slate-900">
                        Privat skattkalkulator 2026
                    </h3>
                    <p className="mt-1 text-sm text-slate-500">
                        Beregn skatten din basert på brutto årslønn. Kalkulatoren inkluderer
                        minstefradrag, personfradrag, trinnskatt og trygdeavgift.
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
                <label className="block text-sm font-medium text-slate-700" htmlFor="salary-input">
                    Brutto årslønn (kr)
                </label>
                <div className="mt-2 flex items-center gap-3">
                    <input
                        id="salary-input"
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
                    max={3000000}
                    step={10000}
                    value={salary}
                    onChange={handleSliderChange}
                    className="mt-4 w-full cursor-pointer accent-emerald-500"
                />
                <div className="mt-1 flex justify-between text-xs text-slate-400">
                    <span>0 kr</span>
                    <span>3 000 000 kr</span>
                </div>
            </motion.div>

            {/* Results */}
            {salary > 0 && (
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
                                Total skatt
                            </div>
                            <p className="mt-2 text-2xl font-bold text-slate-900">
                                {formatNOK(results.totalTax)} kr
                            </p>
                        </div>
                        <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
                            <div className="flex items-center gap-2 text-sm font-medium text-slate-500">
                                <TrendingDown className="h-4 w-4" />
                                Effektiv skattesats
                            </div>
                            <p className="mt-2 text-2xl font-bold text-emerald-600">
                                {results.effectiveRate.toFixed(1)} %
                            </p>
                        </div>
                        <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
                            <div className="text-sm font-medium text-slate-500">Netto inntekt</div>
                            <p className="mt-2 text-2xl font-bold text-slate-900">
                                {formatNOK(results.netIncome)} kr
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
                            {/* Deductions section */}
                            <div className="px-6 py-3">
                                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                                    Fradrag
                                </p>
                            </div>
                            <Row
                                label="Brutto årslønn"
                                value={formatNOK(salary)}
                                bold
                            />
                            <Row
                                label="Minstefradrag (46 %)"
                                value={`- ${formatNOK(results.minstefradrag)}`}
                                sub
                            />
                            <Row
                                label="Personfradrag"
                                value={`- ${formatNOK(results.personfradrag)}`}
                                sub
                            />
                            <Row
                                label="Alminnelig inntekt"
                                value={formatNOK(results.taxableIncome)}
                                bold
                                highlight
                            />

                            {/* Tax section */}
                            <div className="px-6 py-3">
                                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                                    Skatter
                                </p>
                            </div>
                            <Row
                                label="Skatt på alminnelig inntekt (22 %)"
                                value={formatNOK(results.generalTax)}
                            />
                            <Row
                                label="Trinnskatt"
                                value={formatNOK(results.trinnskatt)}
                            />
                            {results.trinnskattBreakdown.map((b, i) => (
                                <Row
                                    key={i}
                                    label={b.label}
                                    value={formatNOK(b.amount)}
                                    sub
                                    small
                                />
                            ))}
                            <Row
                                label="Trygdeavgift (7,8 %)"
                                value={formatNOK(results.trygdeavgift)}
                            />

                            {/* Total */}
                            <div className="flex items-center justify-between bg-emerald-50 px-6 py-4">
                                <span className="text-sm font-bold text-emerald-900">
                                    Total skatt
                                </span>
                                <span className="text-sm font-bold text-emerald-900">
                                    {formatNOK(results.totalTax)} kr
                                </span>
                            </div>
                        </div>
                    </div>
                </motion.div>
            )}
        </div>
    );
}

function Row({
    label,
    value,
    bold,
    sub,
    small,
    highlight,
}: {
    label: string;
    value: string;
    bold?: boolean;
    sub?: boolean;
    small?: boolean;
    highlight?: boolean;
}) {
    return (
        <div
            className={`flex items-center justify-between px-6 py-3 ${
                highlight ? 'bg-slate-50' : ''
            }`}
        >
            <span
                className={`${small ? 'text-xs' : 'text-sm'} ${
                    bold ? 'font-semibold text-slate-900' : 'text-slate-600'
                } ${sub ? 'pl-4' : ''}`}
            >
                {label}
            </span>
            <span
                className={`${small ? 'text-xs' : 'text-sm'} font-medium ${
                    bold ? 'text-slate-900' : 'text-slate-700'
                }`}
            >
                {value} {!bold || highlight ? 'kr' : ''}
            </span>
        </div>
    );
}
