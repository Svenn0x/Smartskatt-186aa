'use client';

import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import { partners } from '../../constants/partners';

const categories = ['Regnskap', 'Kryptoskatt', 'Lån og refinansiering'] as const;

export default function PartnerSection() {
  const grouped = categories.map((category) => ({
    category,
    items: partners.filter((p) => p.category === category),
  }));

  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="mb-12 text-center">
        <h1 className="text-4xl font-black tracking-tight text-slate-900 sm:text-5xl">
          Anbefalte tjenester og partnere
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-600">
          Vi har samlet de beste verktøyene og tjenestene for deg som vil ha
          kontroll på skatten og økonomien din. Alle partnere er nøye utvalgt av
          SmartSkatt-redaksjonen.
        </p>
      </div>

      <div className="space-y-16">
        {grouped.map((group, groupIndex) => (
          <div key={group.category}>
            <h2 className="mb-6 text-2xl font-bold text-slate-900">
              {group.category}
            </h2>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {group.items.map((partner, index) => (
                <motion.div
                  key={partner.name}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.4,
                    delay: groupIndex * 0.1 + index * 0.08,
                  }}
                  className="flex flex-col items-start rounded-3xl bg-white p-6 shadow-sm transition-shadow duration-300 hover:shadow-md"
                >
                  <img
                    src={partner.logo}
                    alt={`${partner.name} logo`}
                    referrerPolicy="no-referrer"
                    className="mb-4 h-16 w-16 rounded-2xl object-cover"
                  />
                  <h3 className="text-lg font-bold text-slate-900">
                    {partner.name}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">
                    {partner.description}
                  </p>
                  <a
                    href={partner.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-2 rounded-3xl bg-emerald-500 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-emerald-600"
                  >
                    Besøk
                    <ExternalLink className="h-4 w-4" />
                  </a>
                </motion.div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
