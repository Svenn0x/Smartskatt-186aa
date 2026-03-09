export const TAX_RATES_2026 = {
    // Personfradrag
    personfradrag: 114540,

    // Minstefradrag for lønn
    minstefradragSats: 0.46,
    minstefradragMin: 31800,
    minstefradragMax: 117600,

    // Trinnskatt 2026
    trinnskatt: [
        { from: 0, to: 208050, rate: 0 },
        { from: 208050, to: 292850, rate: 0.017 },
        { from: 292850, to: 670000, rate: 0.04 },
        { from: 670000, to: 937900, rate: 0.136 },
        { from: 937900, to: 1350000, rate: 0.166 },
        { from: 1350000, to: Infinity, rate: 0.176 },
    ],

    // Trygdeavgift
    trygdeavgiftLoenn: 0.078,

    // Fellesskatt + kommuneskatt
    alminneligSkattSats: 0.22,

    // Selskapsskatt
    selskapsskattSats: 0.22,

    // Formuesskatt
    formuesskatt: {
        bunnfradrag: 1700000,
        bunnfradragEktepar: 3400000,
        satsKommune: 0.007,
        satsStatLav: 0.0,
        satsStatHoey: 0.003,
        grenseStatHoey: 20000000,
    },
};

export const formatCurrency = (value: number): string => {
    return new Intl.NumberFormat('nb-NO', {
        style: 'currency',
        currency: 'NOK',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0,
    }).format(value);
};

export const formatNumber = (value: number): string => {
    return new Intl.NumberFormat('nb-NO', {
        minimumFractionDigits: 0,
        maximumFractionDigits: 0,
    }).format(value);
};

export const formatPercent = (value: number): string => {
    return new Intl.NumberFormat('nb-NO', {
        style: 'percent',
        minimumFractionDigits: 1,
        maximumFractionDigits: 1,
    }).format(value);
};
