import Navigation from './Navigation';
import SiteFooter from './SiteFooter';
import type { ReactNode } from 'react';

interface Props {
    children: ReactNode;
}

export default function PageShell({ children }: Props) {
    return (
        <>
            <Navigation />
            <main className="pt-16 lg:pt-18">
                {children}
            </main>
            <SiteFooter />
        </>
    );
}
