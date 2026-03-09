import ReactMarkdown from 'react-markdown';

interface Props {
    content: string;
    title?: string;
    description?: string;
    breadcrumbs?: { label: string; href: string }[];
}

export default function MarkdownArticle({ content, title, description, breadcrumbs }: Props) {
    return (
        <article className="py-12 lg:py-20">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Breadcrumbs */}
                {breadcrumbs && (
                    <nav className="flex items-center gap-2 text-sm text-slate-400 mb-8">
                        <a href="/" className="hover:text-emerald-600 transition-colors no-underline">Hjem</a>
                        {breadcrumbs.map((crumb, i) => (
                            <span key={i} className="flex items-center gap-2">
                                <span>/</span>
                                {i === breadcrumbs.length - 1 ? (
                                    <span className="text-slate-600 font-medium">{crumb.label}</span>
                                ) : (
                                    <a href={crumb.href} className="hover:text-emerald-600 transition-colors no-underline">
                                        {crumb.label}
                                    </a>
                                )}
                            </span>
                        ))}
                    </nav>
                )}

                {/* Header */}
                {title && (
                    <header className="mb-10">
                        <h1 className="text-4xl sm:text-5xl font-black text-slate-900 tracking-tight leading-tight">
                            {title}
                        </h1>
                        {description && (
                            <p className="mt-4 text-xl text-slate-500 leading-relaxed">{description}</p>
                        )}
                        <div className="mt-6 flex items-center gap-4 text-sm text-slate-400">
                            <span>SmartSkatt.no</span>
                            <span>•</span>
                            <span>Oppdatert 2026</span>
                        </div>
                        <hr className="mt-8 border-slate-200" />
                    </header>
                )}

                {/* Content */}
                <div className="markdown-content">
                    <ReactMarkdown>{content}</ReactMarkdown>
                </div>

                {/* CTA */}
                <div className="mt-16 bg-emerald-50 rounded-3xl p-8 text-center">
                    <h3 className="text-xl font-bold text-slate-900 mb-2">Vil du beregne skatten din?</h3>
                    <p className="text-slate-500 mb-6">Bruk våre gratis kalkulatorer for å se hva du faktisk betaler i skatt.</p>
                    <a
                        href="/kalkulatorer"
                        className="inline-flex items-center gap-2 bg-emerald-500 text-white font-semibold px-6 py-3 rounded-xl transition-all hover:bg-emerald-600 no-underline"
                    >
                        Prøv kalkulatoren
                    </a>
                </div>
            </div>
        </article>
    );
}
