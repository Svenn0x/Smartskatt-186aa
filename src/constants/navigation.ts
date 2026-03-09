export interface NavItem {
    label: string;
    href: string;
    children?: NavItem[];
}

export const navigation: NavItem[] = [
    {
        label: 'Privatperson',
        href: '/privat',
        children: [
            { label: 'Oversikt', href: '/privat' },
            { label: 'Skattekort-guide', href: '/privat/skattekort' },
            { label: 'Fradrag', href: '/privat/fradrag' },
        ],
    },
    {
        label: 'Bedrift og selskap',
        href: '/bedrift',
        children: [
            { label: 'Oversikt', href: '/bedrift' },
            { label: 'Skatt i AS', href: '/bedrift/aksjeselskap' },
            { label: 'Skatt i ENK', href: '/bedrift/enkeltpersonforetak' },
        ],
    },
    {
        label: 'Verktøy og kalkulatorer',
        href: '/kalkulatorer',
        children: [
            { label: 'Privat skattekalkulator', href: '/kalkulatorer' },
            { label: 'Bedriftskalkulator', href: '/kalkulatorer/bedrift' },
            { label: 'Formueskalkulator', href: '/kalkulatorer/formue' },
            { label: 'Skatte-quiz', href: '/quiz' },
        ],
    },
    { label: 'Blogg', href: '/blogg' },
    { label: 'Om SmartSkatt', href: '/om' },
    { label: 'Kontakt', href: '/kontakt' },
];
