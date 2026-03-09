import { motion } from 'framer-motion';
import { FileText, Calculator, Building2, User, Clock, ArrowRight } from 'lucide-react';

interface FeaturedCard {
    icon: typeof FileText;
    category: string;
    title: string;
    description: string;
    href: string;
    color: string;
}

const featured: FeaturedCard[] = [
    {
        icon: User,
        category: 'Privatperson',
        title: 'Komplett guide til fradrag',
        description: 'Oversikt over alle fradrag du kan ha krav på som privatperson i 2026.',
        href: '/privat/fradrag',
        color: 'bg-blue-50 text-blue-600',
    },
    {
        icon: Building2,
        category: 'Bedrift',
        title: 'Skatt i aksjeselskap (AS)',
        description: 'Alt du trenger å vite om selskapsskatt, utbytte og aksjonærmodellen.',
        href: '/bedrift/aksjeselskap',
        color: 'bg-purple-50 text-purple-600',
    },
    {
        icon: Calculator,
        category: 'Verktøy',
        title: 'Skattekalkulator 2026',
        description: 'Beregn skatten din med oppdaterte satser og trinnskatt for 2026.',
        href: '/kalkulatorer',
        color: 'bg-emerald-50 text-emerald-600',
    },
    {
        icon: FileText,
        category: 'Guide',
        title: 'Skattekort-guiden',
        description: 'Slik bestiller og endrer du skattekortet ditt for å unngå restskatt.',
        href: '/privat/skattekort',
        color: 'bg-amber-50 text-amber-600',
    },
];

export default function FeaturedContent() {
    return (
        <section className="py-20 lg:py-28 bg-slate-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl sm:text-4xl font-black text-slate-900">Populært innhold</h2>
                    <p className="mt-4 text-lg text-slate-500 max-w-2xl mx-auto">
                        De mest leste guidene og verktøyene våre for skatteåret 2026
                    </p>
                </motion.div>

                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {featured.map((item, i) => (
                        <motion.a
                            key={i}
                            href={item.href}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                            className="group bg-white rounded-3xl p-6 shadow-sm border border-slate-100 hover:shadow-md transition-all no-underline"
                        >
                            <div className={`inline-flex items-center justify-center w-12 h-12 rounded-xl ${item.color} mb-4`}>
                                <item.icon className="w-6 h-6" />
                            </div>
                            <span className="text-xs font-medium text-slate-400 uppercase tracking-wide">{item.category}</span>
                            <h3 className="text-lg font-bold text-slate-900 mt-1 mb-2 group-hover:text-emerald-600 transition-colors">
                                {item.title}
                            </h3>
                            <p className="text-sm text-slate-500 leading-relaxed mb-4">{item.description}</p>
                            <span className="inline-flex items-center gap-1 text-sm font-medium text-emerald-600 group-hover:gap-2 transition-all">
                                Les mer <ArrowRight className="w-3.5 h-3.5" />
                            </span>
                        </motion.a>
                    ))}
                </div>
            </div>
        </section>
    );
}
