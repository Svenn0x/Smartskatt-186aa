export interface BlogPost {
    slug: string;
    title: string;
    excerpt: string;
    category: string;
    readTime: string;
    author: string;
    date: string;
    featured?: boolean;
}

export const blogPosts: BlogPost[] = [
    {
        slug: 'skattemelding-2026',
        title: 'Skattemeldingen 2026: Alt du trenger å vite',
        excerpt: 'En komplett guide til skattemeldingen for 2026. Tips for å sjekke, korrigere og levere.',
        category: 'Skattemelding',
        readTime: '5 min',
        author: 'SmartSkatt-redaksjonen',
        date: '2026-02-15',
        featured: true,
    },
    {
        slug: 'krypto-skatt',
        title: 'Skatt på kryptovaluta i Norge 2026',
        excerpt: 'Slik rapporterer du kryptogevinster til Skatteetaten. Verktøy, satser og vanlige feil.',
        category: 'Krypto',
        readTime: '6 min',
        author: 'SmartSkatt-redaksjonen',
        date: '2026-01-20',
        featured: true,
    },
    {
        slug: 'hjemmekontor-fradrag',
        title: 'Hjemmekontor-fradrag: Slik krever du det',
        excerpt: 'Jobber du hjemmefra? Her er fradragene du kan ha krav på.',
        category: 'Fradrag',
        readTime: '4 min',
        author: 'SmartSkatt-redaksjonen',
        date: '2026-01-10',
    },
    {
        slug: 'bsu-guide',
        title: 'BSU-guide: Spar skatt mens du sparer til bolig',
        excerpt: 'Alt om Boligsparing for ungdom (BSU) og hvordan du får mest mulig skattefordel.',
        category: 'Sparing',
        readTime: '3 min',
        author: 'SmartSkatt-redaksjonen',
        date: '2025-12-15',
    },
    {
        slug: 'nytt-selskap-skatt',
        title: 'Starter du selskap? Slik håndterer du skatten',
        excerpt: 'ENK eller AS? Hva du bør tenke på om skatt når du starter for deg selv.',
        category: 'Bedrift',
        readTime: '5 min',
        author: 'SmartSkatt-redaksjonen',
        date: '2025-11-28',
    },
];
