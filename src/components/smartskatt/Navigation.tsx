'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calculator, Menu, X } from 'lucide-react';

const navLinks = [
    { label: 'Privatperson', href: '/privat' },
    { label: 'Bedrift og selskap', href: '/bedrift' },
    { label: 'Verktøy og kalkulatorer', href: '/kalkulatorer' },
    { label: 'Blogg', href: '/blogg' },
    { label: 'Om SmartSkatt', href: '/om' },
    { label: 'Kontakt', href: '/kontakt' },
];

export default function Navigation() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [activePath, setActivePath] = useState('');

    useEffect(() => {
        setActivePath(window.location.pathname);

        const handleScroll = () => {
            setIsScrolled(window.scrollY > 10);
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        if (isMobileMenuOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
        return () => {
            document.body.style.overflow = '';
        };
    }, [isMobileMenuOpen]);

    return (
        <nav
            className={`sticky top-0 z-50 w-full bg-white transition-shadow duration-300 ${
                isScrolled ? 'shadow-sm' : ''
            }`}
        >
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="flex h-16 items-center justify-between lg:h-20">
                    {/* Logo */}
                    <a href="/" className="flex items-center gap-2">
                        <Calculator className="h-7 w-7 text-emerald-500" />
                        <span className="text-xl font-black tracking-tight text-slate-900">
                            SmartSkatt
                        </span>
                    </a>

                    {/* Desktop navigation */}
                    <div className="hidden items-center gap-1 lg:flex">
                        {navLinks.map((link) => {
                            const isActive = activePath === link.href || activePath.startsWith(link.href + '/');
                            return (
                                <a
                                    key={link.href}
                                    href={link.href}
                                    className={`relative px-3 py-2 text-sm font-medium transition-colors ${
                                        isActive
                                            ? 'text-emerald-600'
                                            : 'text-slate-600 hover:text-slate-900'
                                    }`}
                                >
                                    {link.label}
                                    {isActive && (
                                        <span className="absolute bottom-0 left-3 right-3 h-0.5 rounded-full bg-emerald-500" />
                                    )}
                                </a>
                            );
                        })}
                    </div>

                    {/* Desktop CTA */}
                    <div className="hidden lg:block">
                        <a
                            href="/kalkulatorer"
                            className="inline-flex items-center rounded-3xl bg-emerald-500 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-emerald-600"
                        >
                            Beregn skatten din
                        </a>
                    </div>

                    {/* Mobile menu button */}
                    <button
                        type="button"
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        className="inline-flex items-center justify-center rounded-lg p-2 text-slate-600 hover:bg-slate-100 hover:text-slate-900 lg:hidden"
                        aria-label={isMobileMenuOpen ? 'Lukk meny' : 'Åpne meny'}
                        aria-expanded={isMobileMenuOpen}
                    >
                        {isMobileMenuOpen ? (
                            <X className="h-6 w-6" />
                        ) : (
                            <Menu className="h-6 w-6" />
                        )}
                    </button>
                </div>
            </div>

            {/* Mobile menu */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <>
                        {/* Backdrop */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.2 }}
                            className="fixed inset-0 top-16 z-40 bg-black/20 lg:hidden"
                            onClick={() => setIsMobileMenuOpen(false)}
                        />

                        {/* Slide-in panel */}
                        <motion.div
                            initial={{ x: '100%' }}
                            animate={{ x: 0 }}
                            exit={{ x: '100%' }}
                            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                            className="fixed right-0 top-16 z-50 h-[calc(100dvh-4rem)] w-80 max-w-full bg-white shadow-lg lg:hidden"
                        >
                            <div className="flex h-full flex-col overflow-y-auto px-6 py-6">
                                <div className="flex flex-col gap-1">
                                    {navLinks.map((link) => {
                                        const isActive =
                                            activePath === link.href ||
                                            activePath.startsWith(link.href + '/');
                                        return (
                                            <a
                                                key={link.href}
                                                href={link.href}
                                                className={`rounded-xl px-4 py-3 text-base font-medium transition-colors ${
                                                    isActive
                                                        ? 'bg-emerald-50 text-emerald-700'
                                                        : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                                                }`}
                                            >
                                                {link.label}
                                            </a>
                                        );
                                    })}
                                </div>

                                <div className="mt-6 border-t border-slate-100 pt-6">
                                    <a
                                        href="/kalkulatorer"
                                        className="flex w-full items-center justify-center rounded-3xl bg-emerald-500 px-5 py-3 text-base font-semibold text-white shadow-sm transition-colors hover:bg-emerald-600"
                                    >
                                        Beregn skatten din
                                    </a>
                                </div>
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </nav>
    );
}
