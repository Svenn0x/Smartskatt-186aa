import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    ArrowRight,
    ArrowLeft,
    CheckCircle2,
    Calculator,
    Sparkles,
    Home,
    Car,
    Briefcase,
    Users,

    PiggyBank,
    Heart,
    RotateCcw,
} from 'lucide-react';

interface QuizQuestion {
    id: string;
    question: string;
    description: string;
    icon: React.ReactNode;
    options: { label: string; value: string }[];
}

interface DeductionResult {
    title: string;
    description: string;
    estimatedSaving: string;
    link: string;
}

const questions: QuizQuestion[] = [
    {
        id: 'employment',
        question: 'Hva er din arbeidssituasjon?',
        description: 'Dette hjelper oss å finne fradrag som er relevante for din situasjon.',
        icon: <Briefcase className="w-6 h-6" />,
        options: [
            { label: 'Ansatt (lonnsmottaker)', value: 'employed' },
            { label: 'Selvstendig naeringsdrivende', value: 'self-employed' },
            { label: 'Student', value: 'student' },
            { label: 'Pensjonist', value: 'retired' },
        ],
    },
    {
        id: 'commute',
        question: 'Pendler du mer enn 37 km en vei til jobb?',
        description: 'Du kan ha rett pa reisefradrag hvis du har lang arbeidsreise.',
        icon: <Car className="w-6 h-6" />,
        options: [
            { label: 'Ja, mer enn 37 km en vei', value: 'yes' },
            { label: 'Nei, kortere avstand', value: 'no' },
        ],
    },
    {
        id: 'home_loan',
        question: 'Har du boliglan (boliglan)?',
        description: 'Renteutgifter pa boliglan gir skattefradrag.',
        icon: <Home className="w-6 h-6" />,
        options: [
            { label: 'Ja, jeg har boliglan', value: 'yes' },
            { label: 'Nei, jeg har ikke boliglan', value: 'no' },
        ],
    },
    {
        id: 'home_office',
        question: 'Jobber du fra hjemmekontor?',
        description: 'Hjemmekontor kan gi deg rett pa fradrag for kostnader knyttet til arbeidsrommet.',
        icon: <Home className="w-6 h-6" />,
        options: [
            { label: 'Ja, jeg jobber regelmessig hjemmefra', value: 'yes' },
            { label: 'Nei, jeg jobber ikke hjemmefra', value: 'no' },
        ],
    },
    {
        id: 'union',
        question: 'Er du medlem av en fagforening?',
        description: 'Fagforeningskontingent gir skattefradrag.',
        icon: <Users className="w-6 h-6" />,
        options: [
            { label: 'Ja, jeg er fagforeningsmedlem', value: 'yes' },
            { label: 'Nei, jeg er ikke medlem', value: 'no' },
        ],
    },
    {
        id: 'children',
        question: 'Har du barn under 12 ar?',
        description: 'Du kan ha rett pa foreldrefradrag for dokumenterte utgifter til pass og stell av barn.',
        icon: <Users className="w-6 h-6" />,
        options: [
            { label: 'Ja, jeg har barn under 12', value: 'yes' },
            { label: 'Nei', value: 'no' },
        ],
    },
    {
        id: 'bsu',
        question: 'Er du under 34 ar og sparer i BSU?',
        description: 'Boligsparing for ungdom (BSU) gir et direkte skattefradrag pa 10% av sparebelopet.',
        icon: <PiggyBank className="w-6 h-6" />,
        options: [
            { label: 'Ja, jeg sparer i BSU', value: 'yes' },
            { label: 'Nei', value: 'no' },
        ],
    },
    {
        id: 'charity',
        question: 'Gir du gaver til frivillige organisasjoner?',
        description: 'Gaver til godkjente organisasjoner over 500 kr gir skattefradrag.',
        icon: <Heart className="w-6 h-6" />,
        options: [
            { label: 'Ja, jeg gir til veldedighet', value: 'yes' },
            { label: 'Nei', value: 'no' },
        ],
    },
];

function getResults(answers: Record<string, string>): DeductionResult[] {
    const results: DeductionResult[] = [];

    // Minstefradrag - everyone who is employed or self-employed
    if (answers.employment === 'employed' || answers.employment === 'self-employed') {
        results.push({
            title: 'Minstefradrag',
            description:
                'Som lonnsmottaker far du automatisk minstefradrag. Dette dekker utgifter til arbeid og trekkes fra inntekten din for skatt beregnes.',
            estimatedSaving: 'Opptil 104 450 kr i fradrag',
            link: '/privat/fradrag',
        });
    }

    // Personfradrag - everyone gets this
    results.push({
        title: 'Personfradrag',
        description:
            'Alle skattytere i Norge far personfradrag. Dette trekkes automatisk fra alminnelig inntekt.',
        estimatedSaving: 'ca. 73 150 kr i fradrag',
        link: '/privat/fradrag',
    });

    // Commute deduction
    if (answers.commute === 'yes') {
        results.push({
            title: 'Reisefradrag (arbeidsreise)',
            description:
                'Med mer enn 37 km reisevei en vei kan du kreve reisefradrag. Fradraget beregnes ut fra antall arbeidsdager og avstand.',
            estimatedSaving: '5 000 - 30 000 kr i fradrag',
            link: '/privat/fradrag',
        });
    }

    // Home loan
    if (answers.home_loan === 'yes') {
        results.push({
            title: 'Rentefradrag pa boliglan',
            description:
                'Du far fradrag for alle renteutgifter pa boliglan. Dette er et av de storste fradragene for de fleste nordmenn.',
            estimatedSaving: '10 000 - 80 000 kr i skattebesparelse',
            link: '/privat/fradrag',
        });
    }

    // Home office
    if (answers.home_office === 'yes') {
        results.push({
            title: 'Hjemmekontorfradrag',
            description:
                'Bruker du et eget rom i boligen som hjemmekontor, kan du kreve fradrag. Du kan velge mellom standardfradrag eller faktiske kostnader.',
            estimatedSaving: 'ca. 1 850 kr (standardsats) eller etter faktiske kostnader',
            link: '/privat/fradrag',
        });
    }

    // Union membership
    if (answers.union === 'yes') {
        results.push({
            title: 'Fagforeningsfradrag',
            description:
                'Kontingent til fagforening gir skattefradrag. Maksimalt fradrag er 7 700 kr per ar.',
            estimatedSaving: 'Opptil 7 700 kr i fradrag (ca. 1 694 kr spart skatt)',
            link: '/privat/fradrag',
        });
    }

    // Children deduction
    if (answers.children === 'yes') {
        results.push({
            title: 'Foreldrefradrag',
            description:
                'Du kan fa fradrag for dokumenterte utgifter til pass og stell av barn under 12 ar, som barnehage, SFO og dagmamma.',
            estimatedSaving: 'Opptil 25 000 kr for ett barn, 15 000 kr ekstra per barn',
            link: '/privat/fradrag',
        });
    }

    // BSU
    if (answers.bsu === 'yes') {
        results.push({
            title: 'BSU (Boligsparing for ungdom)',
            description:
                'Du far 10% skattefradrag av belopet du sparer i BSU, opptil 27 500 kr i aret. Det gir maksimalt 2 750 kr rett i skattefradrag.',
            estimatedSaving: 'Opptil 2 750 kr direkte skattefradrag',
            link: '/privat/fradrag',
        });
    }

    // Charity
    if (answers.charity === 'yes') {
        results.push({
            title: 'Gavefradrag',
            description:
                'Gaver til godkjente frivillige organisasjoner gir fradrag pa opptil 25 000 kr per ar. Gaven ma vaere minst 500 kr.',
            estimatedSaving: 'Opptil 25 000 kr i fradrag (ca. 5 500 kr spart skatt)',
            link: '/privat/fradrag',
        });
    }

    // Student-specific
    if (answers.employment === 'student') {
        results.push({
            title: 'Frikort og skattefritt belopet',
            description:
                'Som student kan du tjene opptil 70 000 kr uten a betale skatt med frikort. Sjekk at du har bestilt frikort via Skatteetaten.',
            estimatedSaving: '70 000 kr skattefritt',
            link: '/privat/fradrag',
        });
    }

    // Pensjonist-specific
    if (answers.employment === 'retired') {
        results.push({
            title: 'Skattefradrag for pensjonister',
            description:
                'Pensjonister far et eget skattefradrag som reduserer skatten pa pensjonsinntekt. Fradraget gis automatisk.',
            estimatedSaving: 'Opptil 33 400 kr i skattefradrag',
            link: '/privat/fradrag',
        });
    }

    return results;
}

export default function TaxQuiz() {
    const [currentStep, setCurrentStep] = useState(0);
    const [answers, setAnswers] = useState<Record<string, string>>({});
    const [showResults, setShowResults] = useState(false);
    const [direction, setDirection] = useState(1);

    const totalSteps = questions.length;
    const progress = showResults ? 100 : Math.round((currentStep / totalSteps) * 100);

    const handleAnswer = (questionId: string, value: string) => {
        const newAnswers = { ...answers, [questionId]: value };
        setAnswers(newAnswers);

        // Auto-advance after a short delay
        setTimeout(() => {
            if (currentStep < totalSteps - 1) {
                setDirection(1);
                setCurrentStep(currentStep + 1);
            } else {
                setShowResults(true);
            }
        }, 300);
    };

    const goBack = () => {
        if (showResults) {
            setShowResults(false);
            setDirection(-1);
        } else if (currentStep > 0) {
            setDirection(-1);
            setCurrentStep(currentStep - 1);
        }
    };

    const restart = () => {
        setDirection(-1);
        setShowResults(false);
        setCurrentStep(0);
        setAnswers({});
    };

    const results = getResults(answers);

    const slideVariants = {
        enter: (dir: number) => ({
            x: dir > 0 ? 80 : -80,
            opacity: 0,
        }),
        center: {
            x: 0,
            opacity: 1,
        },
        exit: (dir: number) => ({
            x: dir > 0 ? -80 : 80,
            opacity: 0,
        }),
    };

    return (
        <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mx-auto">
                {/* Header */}
                <div className="text-center mb-10">
                    <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="inline-flex items-center gap-2 bg-emerald-50 border border-emerald-200 rounded-full px-4 py-1.5 mb-4"
                    >
                        <Sparkles className="w-4 h-4 text-emerald-600" />
                        <span className="text-sm font-medium text-emerald-700">Skattefradrag-quiz</span>
                    </motion.div>
                    <motion.h1
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight"
                    >
                        Finn dine skattefradrag
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="mt-3 text-slate-500 text-lg"
                    >
                        Svar pa {totalSteps} enkle sporsmal og finn ut hva du kan spare.
                    </motion.p>
                </div>

                {/* Progress bar */}
                <div className="mb-8">
                    <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-slate-500">
                            {showResults
                                ? 'Fullfort!'
                                : `Sporsmal ${currentStep + 1} av ${totalSteps}`}
                        </span>
                        <span className="text-sm font-semibold text-emerald-600">{progress}%</span>
                    </div>
                    <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                        <motion.div
                            className="h-full bg-emerald-500 rounded-full"
                            initial={{ width: 0 }}
                            animate={{ width: `${progress}%` }}
                            transition={{ duration: 0.4, ease: 'easeOut' }}
                        />
                    </div>
                </div>

                {/* Quiz content */}
                <div className="relative overflow-hidden" style={{ minHeight: '380px' }}>
                    <AnimatePresence mode="wait" custom={direction}>
                        {!showResults ? (
                            <motion.div
                                key={`question-${currentStep}`}
                                custom={direction}
                                variants={slideVariants}
                                initial="enter"
                                animate="center"
                                exit="exit"
                                transition={{ duration: 0.3, ease: 'easeInOut' }}
                            >
                                <div className="bg-white rounded-3xl shadow-sm border border-slate-100 p-6 sm:p-8">
                                    {/* Question icon & number */}
                                    <div className="flex items-center gap-3 mb-6">
                                        <div className="flex items-center justify-center w-12 h-12 bg-emerald-50 text-emerald-600 rounded-2xl">
                                            {questions[currentStep].icon}
                                        </div>
                                        <div className="flex items-center justify-center w-8 h-8 bg-slate-100 text-slate-500 text-sm font-bold rounded-full">
                                            {currentStep + 1}
                                        </div>
                                    </div>

                                    {/* Question text */}
                                    <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mb-2">
                                        {questions[currentStep].question}
                                    </h2>
                                    <p className="text-slate-500 mb-8">
                                        {questions[currentStep].description}
                                    </p>

                                    {/* Options */}
                                    <div className="space-y-3">
                                        {questions[currentStep].options.map((option) => {
                                            const isSelected =
                                                answers[questions[currentStep].id] === option.value;
                                            return (
                                                <button
                                                    key={option.value}
                                                    onClick={() =>
                                                        handleAnswer(
                                                            questions[currentStep].id,
                                                            option.value
                                                        )
                                                    }
                                                    className={`w-full text-left px-5 py-4 rounded-2xl border-2 transition-all duration-200 font-medium ${
                                                        isSelected
                                                            ? 'border-emerald-500 bg-emerald-50 text-emerald-800'
                                                            : 'border-slate-100 bg-white text-slate-700 hover:border-emerald-200 hover:bg-emerald-50/50'
                                                    }`}
                                                >
                                                    <div className="flex items-center justify-between">
                                                        <span>{option.label}</span>
                                                        {isSelected && (
                                                            <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                                                        )}
                                                    </div>
                                                </button>
                                            );
                                        })}
                                    </div>
                                </div>

                                {/* Navigation */}
                                <div className="flex items-center justify-between mt-6">
                                    <button
                                        onClick={goBack}
                                        disabled={currentStep === 0}
                                        className={`flex items-center gap-2 px-5 py-2.5 rounded-xl font-medium transition-colors ${
                                            currentStep === 0
                                                ? 'text-slate-300 cursor-not-allowed'
                                                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                                        }`}
                                    >
                                        <ArrowLeft className="w-4 h-4" />
                                        Tilbake
                                    </button>
                                    <span className="text-sm text-slate-400">
                                        Velg et svar for a ga videre
                                    </span>
                                </div>
                            </motion.div>
                        ) : (
                            <motion.div
                                key="results"
                                custom={direction}
                                variants={slideVariants}
                                initial="enter"
                                animate="center"
                                exit="exit"
                                transition={{ duration: 0.3, ease: 'easeInOut' }}
                            >
                                {/* Results header */}
                                <div className="bg-gradient-to-br from-emerald-500 to-emerald-700 rounded-3xl p-6 sm:p-8 mb-6 text-white relative overflow-hidden">
                                    <div className="absolute top-0 right-0 w-40 h-40 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2" />
                                    <div className="relative">
                                        <div className="flex items-center gap-3 mb-4">
                                            <div className="flex items-center justify-center w-12 h-12 bg-white/20 rounded-2xl">
                                                <Sparkles className="w-6 h-6 text-white" />
                                            </div>
                                            <div>
                                                <h2 className="text-2xl font-black">Dine resultater</h2>
                                                <p className="text-emerald-100 text-sm">
                                                    Basert pa svarene dine
                                                </p>
                                            </div>
                                        </div>
                                        <p className="text-emerald-100 leading-relaxed">
                                            Vi fant{' '}
                                            <span className="font-bold text-white">
                                                {results.length} mulige fradrag
                                            </span>{' '}
                                            som kan vaere relevante for deg. Se gjennom listen og sjekk hvilke du kan kreve pa selvangivelsen.
                                        </p>
                                    </div>
                                </div>

                                {/* Results list */}
                                <div className="space-y-4">
                                    {results.map((result, index) => (
                                        <motion.div
                                            key={result.title}
                                            initial={{ opacity: 0, y: 20 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            transition={{ delay: index * 0.1 }}
                                            className="bg-white rounded-3xl shadow-sm border border-slate-100 p-6"
                                        >
                                            <div className="flex items-start justify-between gap-4 mb-3">
                                                <h3 className="text-lg font-bold text-slate-900">
                                                    {result.title}
                                                </h3>
                                                <span className="shrink-0 inline-flex items-center gap-1 bg-emerald-50 text-emerald-700 text-sm font-semibold px-3 py-1 rounded-full">
                                                    <PiggyBank className="w-3.5 h-3.5" />
                                                    Fradrag
                                                </span>
                                            </div>
                                            <p className="text-slate-500 text-sm leading-relaxed mb-4">
                                                {result.description}
                                            </p>
                                            <div className="flex items-center justify-between flex-wrap gap-3">
                                                <div className="bg-slate-50 rounded-xl px-4 py-2">
                                                    <span className="text-xs text-slate-400 block">
                                                        Estimert besparelse
                                                    </span>
                                                    <span className="text-sm font-bold text-slate-900">
                                                        {result.estimatedSaving}
                                                    </span>
                                                </div>
                                                <a
                                                    href={result.link}
                                                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-600 hover:text-emerald-700 transition-colors no-underline"
                                                >
                                                    Les mer
                                                    <ArrowRight className="w-4 h-4" />
                                                </a>
                                            </div>
                                        </motion.div>
                                    ))}
                                </div>

                                {/* CTA Section */}
                                <div className="mt-8 bg-white rounded-3xl shadow-sm border border-slate-100 p-6 sm:p-8 text-center">
                                    <Calculator className="w-10 h-10 text-emerald-500 mx-auto mb-4" />
                                    <h3 className="text-xl font-bold text-slate-900 mb-2">
                                        Beregn skatten din
                                    </h3>
                                    <p className="text-slate-500 mb-6 max-w-md mx-auto">
                                        Bruk skattekalkulatoren var for a se noyaktig hvor mye du kan spare med fradragene dine.
                                    </p>
                                    <a
                                        href="/kalkulatorer"
                                        className="inline-flex items-center gap-2 bg-emerald-500 text-white font-bold px-8 py-4 rounded-2xl transition-all hover:bg-emerald-600 hover:shadow-lg hover:shadow-emerald-500/20 no-underline"
                                    >
                                        <Calculator className="w-5 h-5" />
                                        Apne skattekalkulatoren
                                    </a>
                                </div>

                                {/* Action buttons */}
                                <div className="flex items-center justify-between mt-6">
                                    <button
                                        onClick={goBack}
                                        className="flex items-center gap-2 px-5 py-2.5 rounded-xl font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors"
                                    >
                                        <ArrowLeft className="w-4 h-4" />
                                        Tilbake til siste sporsmal
                                    </button>
                                    <button
                                        onClick={restart}
                                        className="flex items-center gap-2 px-5 py-2.5 rounded-xl font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors"
                                    >
                                        <RotateCcw className="w-4 h-4" />
                                        Start pa nytt
                                    </button>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>
        </div>
    );
}
