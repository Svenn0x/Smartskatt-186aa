'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MessageCircle, ChevronDown, Send } from 'lucide-react';

const subjects = [
  'Generell henvendelse',
  'Feil i kalkulator',
  'Forslag til innhold',
  'Samarbeid og partnerskap',
  'Annet',
];

const faqs = [
  {
    question: 'Er SmartSkatt gratis å bruke?',
    answer:
      'Ja, SmartSkatt er helt gratis for alle brukere. Vi finansieres gjennom annonser og partnersamarbeid, men all informasjon og alle kalkulatorer er tilgjengelige uten kostnad.',
  },
  {
    question: 'Kan jeg stole på informasjonen på SmartSkatt?',
    answer:
      'Vi gjør vårt beste for å holde all informasjon oppdatert og korrekt, men SmartSkatt er ikke en erstatning for profesjonell rådgivning. Vi anbefaler alltid å dobbeltsjekke med Skatteetaten eller en autorisert rådgiver for din konkrete situasjon.',
  },
  {
    question: 'Hvor ofte oppdateres innholdet?',
    answer:
      'Vi oppdaterer innholdet fortløpende gjennom året, med spesielt fokus på endringer i forbindelse med statsbudsjettet og nye skatteregler som trer i kraft ved årsskiftet.',
  },
  {
    question: 'Kan jeg bidra med innhold til SmartSkatt?',
    answer:
      'Vi tar gjerne imot tips og forslag til artikler og kalkulatorer. Send oss en melding via kontaktskjemaet, så tar vi en vurdering.',
  },
];

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
};

export default function ContactPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      {/* Header */}
      <motion.div
        {...fadeUp}
        transition={{ duration: 0.5 }}
        className="mb-12 text-center"
      >
        <h1 className="text-4xl font-black tracking-tight text-slate-900 sm:text-5xl">
          Kontakt oss
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-600">
          Har du spørsmål, forslag eller tilbakemeldinger? Vi hører gjerne fra
          deg.
        </p>
      </motion.div>

      {/* Contact form + sidebar */}
      <div className="mb-20 grid grid-cols-1 gap-10 lg:grid-cols-3">
        {/* Form */}
        <motion.div
          {...fadeUp}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="lg:col-span-2"
        >
          <form
            onSubmit={(e) => e.preventDefault()}
            className="rounded-3xl bg-white p-8 shadow-sm"
          >
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              {/* Name */}
              <div>
                <label
                  htmlFor="name"
                  className="mb-1.5 block text-sm font-medium text-slate-700"
                >
                  Navn
                </label>
                <input
                  type="text"
                  id="name"
                  placeholder="Ditt navn"
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm text-slate-900 placeholder-slate-400 outline-none transition-colors focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
                />
              </div>

              {/* Email */}
              <div>
                <label
                  htmlFor="email"
                  className="mb-1.5 block text-sm font-medium text-slate-700"
                >
                  E-post
                </label>
                <input
                  type="email"
                  id="email"
                  placeholder="din@epost.no"
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm text-slate-900 placeholder-slate-400 outline-none transition-colors focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
                />
              </div>
            </div>

            {/* Subject */}
            <div className="mt-6">
              <label
                htmlFor="subject"
                className="mb-1.5 block text-sm font-medium text-slate-700"
              >
                Emne
              </label>
              <select
                id="subject"
                defaultValue=""
                className="w-full appearance-none rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition-colors focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
              >
                <option value="" disabled>
                  Velg emne
                </option>
                {subjects.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>

            {/* Message */}
            <div className="mt-6">
              <label
                htmlFor="message"
                className="mb-1.5 block text-sm font-medium text-slate-700"
              >
                Melding
              </label>
              <textarea
                id="message"
                rows={5}
                placeholder="Skriv din melding her..."
                className="w-full resize-none rounded-xl border border-slate-200 px-4 py-3 text-sm text-slate-900 placeholder-slate-400 outline-none transition-colors focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
              />
            </div>

            {/* Submit */}
            <button
              type="submit"
              className="mt-6 inline-flex items-center gap-2 rounded-3xl bg-emerald-500 px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-emerald-600"
            >
              Send melding
              <Send className="h-4 w-4" />
            </button>
          </form>
        </motion.div>

        {/* Sidebar */}
        <motion.div
          {...fadeUp}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="space-y-6"
        >
          {/* Email */}
          <div className="rounded-3xl bg-white p-6 shadow-sm">
            <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-100">
              <Mail className="h-5 w-5 text-emerald-600" />
            </div>
            <h3 className="text-sm font-semibold text-slate-900">E-post</h3>
            <a
              href="mailto:hei@smartskatt.no"
              className="mt-1 text-sm text-emerald-600 hover:text-emerald-700"
            >
              hei@smartskatt.no
            </a>
          </div>

          {/* Phone */}
          <div className="rounded-3xl bg-white p-6 shadow-sm">
            <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-100">
              <Phone className="h-5 w-5 text-emerald-600" />
            </div>
            <h3 className="text-sm font-semibold text-slate-900">Telefon</h3>
            <p className="mt-1 text-sm text-slate-600">
              Kun e-post for øyeblikket
            </p>
          </div>

          {/* Social */}
          <div className="rounded-3xl bg-white p-6 shadow-sm">
            <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-100">
              <MessageCircle className="h-5 w-5 text-emerald-600" />
            </div>
            <h3 className="text-sm font-semibold text-slate-900">
              Sosiale medier
            </h3>
            <div className="mt-2 flex flex-col gap-1">
              <a
                href="#"
                className="text-sm text-emerald-600 hover:text-emerald-700"
              >
                Facebook
              </a>
              <a
                href="#"
                className="text-sm text-emerald-600 hover:text-emerald-700"
              >
                Twitter / X
              </a>
              <a
                href="#"
                className="text-sm text-emerald-600 hover:text-emerald-700"
              >
                LinkedIn
              </a>
            </div>
          </div>
        </motion.div>
      </div>

      {/* FAQ */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
      >
        <h2 className="mb-8 text-center text-2xl font-bold text-slate-900">
          Ofte stilte spørsmål
        </h2>
        <div className="mx-auto max-w-3xl space-y-3">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="rounded-3xl bg-white shadow-sm transition-shadow duration-300 hover:shadow-md"
            >
              <button
                type="button"
                onClick={() => setOpenFaq(openFaq === index ? null : index)}
                className="flex w-full items-center justify-between px-6 py-5 text-left"
              >
                <span className="pr-4 text-sm font-semibold text-slate-900">
                  {faq.question}
                </span>
                <ChevronDown
                  className={`h-5 w-5 flex-shrink-0 text-slate-400 transition-transform duration-200 ${
                    openFaq === index ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {openFaq === index && (
                <div className="border-t border-slate-100 px-6 pb-5 pt-3">
                  <p className="text-sm leading-relaxed text-slate-600">
                    {faq.answer}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
