import { motion } from 'framer-motion';
import { ExternalLink, Star } from 'lucide-react';

interface Partner {
    name: string;
    category: string;
    description: string;
    url: string;
}

const partners: Partner[] = [
    {
        name: 'Fiken',
        category: 'Regnskap',
        description: 'Norges mest populære regnskapsprogram for små bedrifter. Enkel fakturering, bilagsføring og rapportering.',
        url: 'https://fiken.no',
    },
    {
        name: 'Visma eAccounting',
        category: 'Regnskap',
        description: 'Komplett regnskapsløsning for bedrifter i alle størrelser. Integrert med bank og lønn.',
        url: 'https://visma.no',
    },
    {
        name: 'Koinly',
        category: 'Kryptoskatt',
        description: 'Automatisk beregning av skatt på kryptovaluta. Importerer data fra alle store børser.',
        url: 'https://koinly.io',
    },
    {
        name: 'Firi',
        category: 'Kryptoskatt',
        description: 'Norsk kryptobørs med innebygd skatterapportering. Enkel rapportering til Skatteetaten.',
        url: 'https://firi.com',
    },
    {
        name: 'Nordea',
        category: 'Lån og refinansiering',
        description: 'Konkurransedyktige betingelser på boliglån og refinansiering. Forhåndsgodkjenning på nett.',
        url: 'https://nordea.no',
    },
    {
        name: 'DNB',
        category: 'Lån og refinansiering',
        description: 'Norges største bank med gode vilkår på boliglån. Rask digital søknadsprosess.',
        url: 'https://dnb.no',
    },
];

const categories = ['Regnskap', 'Kryptoskatt', 'Lån og refinansiering'];

export default function Partners() {
    return (
        <section className="py-20 lg:py-28 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl sm:text-4xl font-black text-slate-900">Anbefalte tjenester</h2>
                    <p className="mt-4 text-lg text-slate-500 max-w-2xl mx-auto">
                        Verktøy og tjenester som gjør hverdagen enklere for deg som privatperson eller bedrift
                    </p>
                </motion.div>

                {categories.map((category) => (
                    <div key={category} className="mb-12 last:mb-0">
                        <h3 className="text-lg font-bold text-slate-900 mb-6 flex items-center gap-2">
                            <Star className="w-5 h-5 text-emerald-500" />
                            {category}
                        </h3>
                        <div className="grid md:grid-cols-2 gap-6">
                            {partners
                                .filter((p) => p.category === category)
                                .map((partner, i) => (
                                    <motion.div
                                        key={partner.name}
                                        initial={{ opacity: 0, y: 15 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: i * 0.1 }}
                                        className="bg-white rounded-3xl border border-slate-100 p-6 hover:shadow-md transition-all group"
                                    >
                                        <div className="flex items-start justify-between mb-3">
                                            <div>
                                                <h4 className="text-lg font-bold text-slate-900">{partner.name}</h4>
                                                <span className="text-xs font-medium text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
                                                    {partner.category}
                                                </span>
                                            </div>
                                            <ExternalLink className="w-4 h-4 text-slate-300 group-hover:text-emerald-500 transition-colors" />
                                        </div>
                                        <p className="text-sm text-slate-500 leading-relaxed">{partner.description}</p>
                                    </motion.div>
                                ))}
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}
