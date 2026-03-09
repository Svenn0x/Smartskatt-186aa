'use client';

import { Calculator } from 'lucide-react';

const privatLinks = [
    { label: 'Skattemelding', href: '/privat/skattemelding' },
    { label: 'Skattefradrag', href: '/privat/skattefradrag' },
    { label: 'Pendlerfradrag', href: '/privat/pendlerfradrag' },
    { label: 'BSU og boligsparing', href: '/privat/bsu' },
    { label: 'Skatt på utleie', href: '/privat/utleie' },
    { label: 'Aksjer og fond', href: '/privat/aksjer-og-fond' },
];

const bedriftLinks = [
    { label: 'Enkeltpersonforetak', href: '/bedrift/enkeltpersonforetak' },
    { label: 'Aksjeselskap', href: '/bedrift/aksjeselskap' },
    { label: 'MVA og merverdiavgift', href: '/bedrift/mva' },
    { label: 'Arbeidsgiveravgift', href: '/bedrift/arbeidsgiveravgift' },
    { label: 'Regnskap og fradrag', href: '/bedrift/regnskap' },
    { label: 'Utbytte og lønn', href: '/bedrift/utbytte' },
];

const verktoyLinks = [
    { label: 'Skatteberegner', href: '/kalkulatorer/skatteberegner' },
    { label: 'Lønnkalkulator', href: '/kalkulatorer/lonnkalkulator' },
    { label: 'MVA-kalkulator', href: '/kalkulatorer/mva-kalkulator' },
    { label: 'Fradragsveileder', href: '/kalkulatorer/fradragsveileder' },
    { label: 'Utbyttekalkulator', href: '/kalkulatorer/utbyttekalkulator' },
];

const bottomLinks = [
    { label: 'Personvern', href: '/personvern' },
    { label: 'Vilkår', href: '/vilkar' },
    { label: 'Informasjonskapsler', href: '/informasjonskapsler' },
];

export default function Footer() {
    return (
        <footer className="bg-slate-900 text-slate-300">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                {/* Main footer content */}
                <div className="grid grid-cols-1 gap-10 py-12 sm:py-16 md:grid-cols-2 lg:grid-cols-4 lg:gap-8">
                    {/* Brand column */}
                    <div className="md:col-span-2 lg:col-span-1">
                        <a href="/" className="inline-flex items-center gap-2">
                            <Calculator className="h-7 w-7 text-emerald-500" />
                            <span className="text-xl font-black tracking-tight text-white">
                                SmartSkatt
                            </span>
                        </a>
                        <p className="mt-4 max-w-xs text-sm leading-relaxed text-slate-400">
                            Din komplette guide til skatt i Norge. Vi hjelper privatpersoner og
                            bedrifter med å forstå skatteregler, finne fradrag og beregne skatt
                            enkelt og oversiktlig.
                        </p>
                    </div>

                    {/* For privatpersoner */}
                    <div>
                        <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
                            For privatpersoner
                        </h3>
                        <ul className="mt-4 flex flex-col gap-2.5">
                            {privatLinks.map((link) => (
                                <li key={link.href}>
                                    <a
                                        href={link.href}
                                        className="text-sm text-slate-400 transition-colors hover:text-emerald-400"
                                    >
                                        {link.label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* For bedrifter */}
                    <div>
                        <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
                            For bedrifter
                        </h3>
                        <ul className="mt-4 flex flex-col gap-2.5">
                            {bedriftLinks.map((link) => (
                                <li key={link.href}>
                                    <a
                                        href={link.href}
                                        className="text-sm text-slate-400 transition-colors hover:text-emerald-400"
                                    >
                                        {link.label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Verktoy */}
                    <div>
                        <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
                            Verktøy
                        </h3>
                        <ul className="mt-4 flex flex-col gap-2.5">
                            {verktoyLinks.map((link) => (
                                <li key={link.href}>
                                    <a
                                        href={link.href}
                                        className="text-sm text-slate-400 transition-colors hover:text-emerald-400"
                                    >
                                        {link.label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                {/* Disclaimer */}
                <div className="border-t border-slate-800 py-6">
                    <div className="rounded-3xl bg-slate-800/50 px-5 py-4 shadow-sm">
                        <p className="text-xs leading-relaxed text-slate-400">
                            <strong className="font-semibold text-slate-300">Ansvarsfraskrivelse:</strong>{' '}
                            SmartSkatt gir generell informasjon og er ikke en erstatning for
                            profesjonell rådgivning. Informasjonen på dette nettstedet skal ikke
                            anses som juridisk, finansiell eller skattemessig rådgivning. Kontakt en
                            autorisert regnskapsfører eller skatterådgiver for din spesifikke
                            situasjon.
                        </p>
                    </div>
                </div>

                {/* Bottom bar */}
                <div className="flex flex-col items-center justify-between gap-4 border-t border-slate-800 py-6 sm:flex-row">
                    <p className="text-sm text-slate-500">
                        &copy; {new Date().getFullYear()} SmartSkatt. Alle rettigheter reservert.
                    </p>
                    <div className="flex items-center gap-6">
                        {bottomLinks.map((link) => (
                            <a
                                key={link.href}
                                href={link.href}
                                className="text-sm text-slate-500 transition-colors hover:text-slate-300"
                            >
                                {link.label}
                            </a>
                        ))}
                    </div>
                </div>
            </div>
        </footer>
    );
}
