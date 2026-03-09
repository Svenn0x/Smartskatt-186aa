import type { QuizQuestion } from '../types';

export const quizQuestions: QuizQuestion[] = [
  {
    id: 1,
    question: 'Hva er din hovedsituasjon?',
    options: [
      {
        label: 'Jeg er ansatt (lønnsmottaker)',
        value: 'employed',
        deductions: ['Minstefradrag', 'Personfradrag'],
      },
      {
        label: 'Jeg driver eget foretak (ENK)',
        value: 'self-employed',
        deductions: ['Driftskostnader', 'Næringsfradrag'],
      },
      {
        label: 'Jeg er pensjonist',
        value: 'pensioner',
        deductions: ['Pensjonistfradrag', 'Skattefradrag for pensjon'],
      },
    ],
  },
  {
    id: 2,
    question: 'Eier du egen bolig?',
    options: [
      {
        label: 'Ja, jeg eier bolig med lån',
        value: 'homeowner-loan',
        deductions: ['Rentefradrag på boliglån'],
      },
      {
        label: 'Ja, men uten lån',
        value: 'homeowner-noloan',
        deductions: [],
      },
      {
        label: 'Nei, jeg leier',
        value: 'renter',
        deductions: [],
      },
    ],
  },
  {
    id: 3,
    question: 'Har du barn under 12 år?',
    options: [
      {
        label: 'Ja, ett barn',
        value: 'one-child',
        deductions: ['Foreldrefradrag (25 000 kr)'],
      },
      {
        label: 'Ja, to eller flere barn',
        value: 'multiple-children',
        deductions: ['Foreldrefradrag (25 000 kr + 15 000 kr per ekstra barn)'],
      },
      {
        label: 'Nei',
        value: 'no-children',
        deductions: [],
      },
    ],
  },
  {
    id: 4,
    question: 'Pendler du til jobb?',
    options: [
      {
        label: 'Ja, mer enn 37 km hver vei',
        value: 'long-commute',
        deductions: ['Reisefradrag (over bunnfradrag 14 000 kr)'],
      },
      {
        label: 'Ja, men kort avstand',
        value: 'short-commute',
        deductions: [],
      },
      {
        label: 'Nei, jeg jobber hjemmefra',
        value: 'wfh',
        deductions: ['Hjemmekontorfradrag (2 050 kr)'],
      },
    ],
  },
  {
    id: 5,
    question: 'Er du medlem av en fagforening?',
    options: [
      {
        label: 'Ja',
        value: 'union-yes',
        deductions: ['Fagforeningsfradrag (inntil 8 100 kr)'],
      },
      {
        label: 'Nei',
        value: 'union-no',
        deductions: [],
      },
    ],
  },
  {
    id: 6,
    question: 'Sparer du i BSU (under 34 år)?',
    options: [
      {
        label: 'Ja',
        value: 'bsu-yes',
        deductions: ['BSU-fradrag (20% av innskudd, maks 5 500 kr)'],
      },
      {
        label: 'Nei / Ikke aktuelt',
        value: 'bsu-no',
        deductions: [],
      },
    ],
  },
  {
    id: 7,
    question: 'Gir du gaver til frivillige organisasjoner?',
    options: [
      {
        label: 'Ja, over 500 kr i året',
        value: 'charity-yes',
        deductions: ['Gavefradrag (inntil 25 000 kr)'],
      },
      {
        label: 'Nei',
        value: 'charity-no',
        deductions: [],
      },
    ],
  },
  {
    id: 8,
    question: 'Sparer du i IPS (individuell pensjonssparing)?',
    options: [
      {
        label: 'Ja',
        value: 'ips-yes',
        deductions: ['IPS-fradrag (inntil 15 000 kr)'],
      },
      {
        label: 'Nei',
        value: 'ips-no',
        deductions: [],
      },
    ],
  },
];
