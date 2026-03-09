'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calculator, Building2, Landmark } from 'lucide-react';
import PrivateCalculator from './PrivateCalculator';
import BusinessCalculator from './BusinessCalculator';
import WealthCalculator from './WealthCalculator';

type TabKey = 'privat' | 'bedrift' | 'formue';

interface Tab {
    key: TabKey;
    label: string;
    icon: typeof Calculator;
}

const tabs: Tab[] = [
    { key: 'privat', label: 'Privat skattkalkulator', icon: Calculator },
    { key: 'bedrift', label: 'Bedrift (AS)', icon: Building2 },
    { key: 'formue', label: 'Formuesskatt', icon: Landmark },
];

const tabContent: Record<TabKey, React.FC> = {
    privat: PrivateCalculator,
    bedrift: BusinessCalculator,
    formue: WealthCalculator,
};

const tabVariants = {
    enter: { opacity: 0, y: 16 },
    center: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -16 },
};

export default function CalculatorPage() {
    const [activeTab, setActiveTab] = useState<TabKey>('privat');

    const ActiveComponent = tabContent[activeTab];

    return (
        <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:px-8">
            {/* Header */}
            <div className="mb-8 text-center">
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-100">
                    <Calculator className="h-7 w-7 text-emerald-600" />
                </div>
                <h1 className="text-3xl font-bold tracking-tight text-slate-900">
                    Skattekalkulatorer
                </h1>
                <p className="mt-2 text-base text-slate-500">
                    Beregn skatten din raskt og enkelt. Velg kalkulatoren som passer for deg.
                </p>
            </div>

            {/* Tab bar */}
            <div className="mb-8 flex gap-1 rounded-3xl border border-slate-200 bg-slate-50 p-1.5 shadow-sm">
                {tabs.map((tab) => {
                    const Icon = tab.icon;
                    const isActive = activeTab === tab.key;
                    return (
                        <button
                            key={tab.key}
                            type="button"
                            onClick={() => setActiveTab(tab.key)}
                            className={`relative flex flex-1 items-center justify-center gap-2 rounded-[20px] px-3 py-3 text-sm font-medium transition-colors ${
                                isActive
                                    ? 'text-emerald-700'
                                    : 'text-slate-500 hover:text-slate-700'
                            }`}
                        >
                            {isActive && (
                                <motion.div
                                    layoutId="active-tab-bg"
                                    className="absolute inset-0 rounded-[20px] bg-white shadow-sm"
                                    transition={{
                                        type: 'spring',
                                        damping: 25,
                                        stiffness: 200,
                                    }}
                                />
                            )}
                            <span className="relative flex items-center gap-2">
                                <Icon className="h-4 w-4" />
                                <span className="hidden sm:inline">{tab.label}</span>
                            </span>
                        </button>
                    );
                })}
            </div>

            {/* Tab content with animation */}
            <AnimatePresence mode="wait">
                <motion.div
                    key={activeTab}
                    variants={tabVariants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={{ duration: 0.25, ease: 'easeInOut' }}
                >
                    <ActiveComponent />
                </motion.div>
            </AnimatePresence>

            {/* Disclaimer */}
            <div className="mt-10 rounded-2xl border border-slate-100 bg-slate-50 px-5 py-4">
                <p className="text-center text-xs text-slate-400">
                    Kalkulatorene gir et estimat basert p&aring; satser for 2026. De erstatter
                    ikke profesjonell skatter&aring;dgivning. Kontakt en autorisert regnskapsf&oslash;rer
                    for n&oslash;yaktig skatteberegning.
                </p>
            </div>
        </div>
    );
}
