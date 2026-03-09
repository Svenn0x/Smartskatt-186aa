import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ChevronDown, Calculator, Shield } from 'lucide-react';
import { navigation } from '../../constants/navigation';
import type { NavItem } from '../../constants/navigation';

export default function Navigation() {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const currentPath = typeof window !== 'undefined' ? window.location.pathname : '/';

    return (
        <nav
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
                scrolled ? 'bg-white/95 backdrop-blur-md shadow-sm' : 'bg-white'
            }`}
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16 lg:h-18">
                    {/* Logo */}
                    <a href="/" className="flex items-center gap-2 no-underline">
                        <div className="w-8 h-8 bg-emerald-500 rounded-lg flex items-center justify-center">
                            <Shield className="w-5 h-5 text-white" />
                        </div>
                        <span className="text-xl font-black text-slate-900">
                            Smart<span className="text-emerald-500">Skatt</span>
                        </span>
                    </a>

                    {/* Desktop Nav */}
                    <div className="hidden lg:flex items-center gap-1">
                        {navigation.map((item) => (
                            <div
                                key={item.href}
                                className="relative"
                                onMouseEnter={() => item.children && setActiveDropdown(item.label)}
                                onMouseLeave={() => setActiveDropdown(null)}
                            >
                                <a
                                    href={item.href}
                                    className={`flex items-center gap-1 px-3 py-2 text-sm font-medium rounded-lg transition-colors no-underline ${
                                        currentPath.startsWith(item.href) && item.href !== '/'
                                            ? 'text-emerald-600 bg-emerald-50'
                                            : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                                    }`}
                                >
                                    {item.label}
                                    {item.children && <ChevronDown className="w-3.5 h-3.5" />}
                                </a>

                                {/* Dropdown */}
                                <AnimatePresence>
                                    {item.children && activeDropdown === item.label && (
                                        <motion.div
                                            initial={{ opacity: 0, y: 8 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            exit={{ opacity: 0, y: 8 }}
                                            transition={{ duration: 0.15 }}
                                            className="absolute top-full left-0 mt-1 w-56 bg-white rounded-2xl shadow-lg border border-slate-100 py-2 overflow-hidden"
                                        >
                                            {item.children.map((child) => (
                                                <a
                                                    key={child.href}
                                                    href={child.href}
                                                    className={`block px-4 py-2.5 text-sm no-underline transition-colors ${
                                                        currentPath === child.href
                                                            ? 'text-emerald-600 bg-emerald-50 font-medium'
                                                            : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                                                    }`}
                                                >
                                                    {child.label}
                                                </a>
                                            ))}
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        ))}
                    </div>

                    {/* CTA + Mobile Toggle */}
                    <div className="flex items-center gap-3">
                        <a
                            href="/kalkulatorer"
                            className="hidden sm:inline-flex items-center gap-2 bg-emerald-500 text-white font-semibold px-4 py-2 rounded-xl text-sm transition-all hover:bg-emerald-600 no-underline"
                        >
                            <Calculator className="w-4 h-4" />
                            Kalkulatorer
                        </a>
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="lg:hidden p-2 text-slate-600 hover:text-slate-900 rounded-lg hover:bg-slate-100 transition-colors"
                            aria-label="Meny"
                        >
                            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Nav */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="lg:hidden border-t border-slate-100 bg-white overflow-hidden"
                    >
                        <div className="px-4 py-4 space-y-1">
                            {navigation.map((item) => (
                                <MobileNavItem key={item.href} item={item} currentPath={currentPath} />
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
}

function MobileNavItem({ item, currentPath }: { item: NavItem; currentPath: string }) {
    const [expanded, setExpanded] = useState(false);

    return (
        <div>
            <div className="flex items-center">
                <a
                    href={item.href}
                    className={`flex-1 px-3 py-2.5 text-sm font-medium rounded-lg no-underline ${
                        currentPath.startsWith(item.href) && item.href !== '/'
                            ? 'text-emerald-600 bg-emerald-50'
                            : 'text-slate-700 hover:bg-slate-50'
                    }`}
                >
                    {item.label}
                </a>
                {item.children && (
                    <button
                        onClick={() => setExpanded(!expanded)}
                        className="p-2 text-slate-400 hover:text-slate-600 rounded-lg"
                    >
                        <ChevronDown className={`w-4 h-4 transition-transform ${expanded ? 'rotate-180' : ''}`} />
                    </button>
                )}
            </div>
            <AnimatePresence>
                {expanded && item.children && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="ml-4 overflow-hidden"
                    >
                        {item.children.map((child) => (
                            <a
                                key={child.href}
                                href={child.href}
                                className={`block px-3 py-2 text-sm rounded-lg no-underline ${
                                    currentPath === child.href
                                        ? 'text-emerald-600 font-medium'
                                        : 'text-slate-500 hover:text-slate-700'
                                }`}
                            >
                                {child.label}
                            </a>
                        ))}
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
