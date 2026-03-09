// Skattesatser for 2026

export const TAX_YEAR = 2026;

// Personfradrag
export const PERSONAL_DEDUCTION = 114540;

// Minstefradrag lønn
export const MIN_DEDUCTION_RATE = 0.46;
export const MIN_DEDUCTION_MIN = 31800;
export const MIN_DEDUCTION_MAX = 117600;

// Trinnskatt 2026
export const BRACKET_TAX = [
  { from: 0, to: 208050, rate: 0 },
  { from: 208050, to: 292850, rate: 0.017 },
  { from: 292850, to: 670000, rate: 0.04 },
  { from: 670000, to: 937900, rate: 0.134 },
  { from: 937900, to: 1350000, rate: 0.166 },
  { from: 1350000, to: Infinity, rate: 0.176 },
];

// Trygdeavgift lønn
export const SOCIAL_SECURITY_RATE = 0.078;

// Fellesskatt + kommuneskatt (alminnelig inntekt)
export const GENERAL_TAX_RATE = 0.22;

// Selskapsskatt (AS)
export const CORPORATE_TAX_RATE = 0.22;

// Formuesskatt 2026
export const WEALTH_TAX_THRESHOLD_MUNICIPAL = 1700000;
export const WEALTH_TAX_THRESHOLD_STATE_LOW = 1700000;
export const WEALTH_TAX_THRESHOLD_STATE_HIGH = 20000000;
export const WEALTH_TAX_RATE_MUNICIPAL = 0.007;
export const WEALTH_TAX_RATE_STATE_LOW = 0.003;
export const WEALTH_TAX_RATE_STATE_HIGH = 0.004;

// Fradragsoversikt
export const COMMON_DEDUCTIONS_PRIVATE = [
  {
    name: 'Reisefradrag',
    description: 'Fradrag for reise mellom hjem og arbeid over 14 000 kr.',
    maxAmount: 'Varierer',
  },
  {
    name: 'Renteutgifter',
    description: 'Fradrag for renter på lån (boliglån, studielån, etc.).',
    maxAmount: '100% av renteutgifter',
  },
  {
    name: 'Fagforeningskontingent',
    description: 'Fradrag for innbetalt kontingent til fagforening.',
    maxAmount: '8 100 kr',
  },
  {
    name: 'BSU (Boligsparing for ungdom)',
    description: 'Skattefradrag for sparing. Gjelder de under 34 år.',
    maxAmount: '27 500 kr i sparing = 5 500 kr fradrag',
  },
  {
    name: 'Gaver til frivillige organisasjoner',
    description: 'Fradrag for gaver til godkjente organisasjoner.',
    maxAmount: '25 000 kr',
  },
  {
    name: 'Foreldrefradrag',
    description: 'Fradrag for utgifter til pass av barn under 12 år.',
    maxAmount: '25 000 kr for ett barn',
  },
  {
    name: 'Hjemmekontor',
    description: 'Fast fradrag for bruk av hjemmekontor.',
    maxAmount: '2 050 kr',
  },
  {
    name: 'Individuell pensjonssparing (IPS)',
    description: 'Fradrag for innskudd i individuell pensjonsordning.',
    maxAmount: '15 000 kr',
  },
];

export const COMMON_DEDUCTIONS_BUSINESS = [
  {
    name: 'Driftskostnader',
    description: 'Alle kostnader som er nødvendige for å drive virksomheten.',
    maxAmount: 'Faktiske kostnader',
  },
  {
    name: 'Avskrivninger',
    description: 'Fradrag for verdifall på driftsmidler over tid.',
    maxAmount: 'Etter saldogruppe',
  },
  {
    name: 'Bilkostnader',
    description: 'Fradrag for bruk av bil i næring (kilometerbasert eller faktisk).',
    maxAmount: 'Varierer',
  },
  {
    name: 'Hjemmekontor (næring)',
    description: 'Fradrag for andel av boligkostnader brukt til næring.',
    maxAmount: 'Forholdsmessig andel',
  },
  {
    name: 'Tap på fordringer',
    description: 'Fradrag for kundefordringer som ikke kan inndrives.',
    maxAmount: 'Faktisk tap',
  },
  {
    name: 'Representasjon',
    description: 'Fradrag for enkel bevertning av forretningsforbindelser.',
    maxAmount: 'Begrenset til satser',
  },
];
