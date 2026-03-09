'use client';

import { motion } from 'framer-motion';
import { Shield, RefreshCw, BookOpen, Users } from 'lucide-react';

const values = [
  {
    icon: Shield,
    title: 'Uavhengig',
    description:
      'Vi er ikke eid av noen bank, regnskapsbyrå eller skatterådgiver. Vår informasjon er objektiv og upartisk.',
  },
  {
    icon: RefreshCw,
    title: 'Oppdatert',
    description:
      'Skatteregler endres hvert år. Vi følger med på alle endringer og oppdaterer innholdet fortløpende.',
  },
  {
    icon: BookOpen,
    title: 'Forståelig',
    description:
      'Vi oversetter komplisert skattespråk til klart og tydelig norsk som alle kan forstå.',
  },
];

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
};

export default function AboutPage() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      {/* Hero */}
      <motion.div
        {...fadeUp}
        transition={{ duration: 0.5 }}
        className="mb-16 text-center"
      >
        <h1 className="text-4xl font-black tracking-tight text-slate-900 sm:text-5xl">
          Om SmartSkatt
        </h1>
        <p className="mx-auto mt-6 max-w-3xl text-lg leading-relaxed text-slate-600">
          SmartSkatt er en uavhengig norsk portal som hjelper privatpersoner og
          bedrifter med å navigere skattesystemet. Vi ble grunnlagt med en
          enkel misjon: å gjøre skatteinformasjon tilgjengelig på klart og
          tydelig norsk.
        </p>
      </motion.div>

      {/* Mission */}
      <motion.div
        {...fadeUp}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="mb-16 rounded-3xl bg-emerald-50 p-8 sm:p-12"
      >
        <h2 className="text-2xl font-bold text-slate-900">Vår misjon</h2>
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-slate-700">
          Skatt er noe som berører alle i Norge, men mange opplever
          skattesystemet som komplisert og uoversiktlig. Vi tror at god
          informasjon bør være tilgjengelig for alle &ndash; ikke bare de som har
          råd til rådgivere. Derfor bygget vi SmartSkatt: et gratis,
          uavhengig oppslagsverk med kalkulatorer, guider og oppdatert
          informasjon om norsk skatt.
        </p>
      </motion.div>

      {/* Values */}
      <div className="mb-16">
        <h2 className="mb-8 text-center text-2xl font-bold text-slate-900">
          Våre verdier
        </h2>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {values.map((value, index) => (
            <motion.div
              key={value.title}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.2 + index * 0.1 }}
              className="rounded-3xl bg-white p-8 shadow-sm transition-shadow duration-300 hover:shadow-md"
            >
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-100">
                <value.icon className="h-6 w-6 text-emerald-600" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">
                {value.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {value.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Team */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
        className="mb-16 rounded-3xl bg-white p-8 shadow-sm sm:p-12"
      >
        <div className="flex items-center gap-4 mb-4">
          <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-100">
            <Users className="h-6 w-6 text-emerald-600" />
          </div>
          <h2 className="text-2xl font-bold text-slate-900">
            SmartSkatt-redaksjonen
          </h2>
        </div>
        <p className="max-w-3xl text-base leading-relaxed text-slate-700">
          Bak SmartSkatt står et team av skatteentusiaster, økonomer og
          utviklere som brenner for å gjøre skatt forståelig for alle. Vi
          kombinerer fagkunnskap med teknologi for å gi deg de beste
          verktøyene og den mest oppdaterte informasjonen om norsk skatt.
        </p>
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-slate-700">
          Redaksjonen jobber kontinuerlig med å oppdatere innhold, utvikle nye
          kalkulatorer og svare på spørsmål fra brukerne våre.
        </p>
      </motion.div>

      {/* Disclaimer */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.5 }}
        className="rounded-3xl border border-slate-200 bg-slate-50 p-8"
      >
        <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-500">
          Ansvarsfraskrivelse
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-slate-600">
          SmartSkatt gir generell informasjon om skatt i Norge og er ikke en
          erstatning for profesjonell rådgivning. Innholdet på denne nettsiden
          er ment som veiledning og kan ikke brukes som grunnlag for juridiske
          eller økonomiske beslutninger. Vi anbefaler at du kontakter en
          autorisert regnskapsfører eller skatterådgiver for konkrete
          spørsmål knyttet til din situasjon.
        </p>
      </motion.div>
    </section>
  );
}
