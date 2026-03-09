'use client';

import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, ArrowRight, RotateCcw, Sparkles } from 'lucide-react';
import { quizQuestions } from '../../constants/quizData';

interface AnswerRecord {
  questionId: number;
  selectedValue: string;
  deductions: string[];
}

const slideVariants = {
  enter: { x: 80, opacity: 0 },
  center: { x: 0, opacity: 1 },
  exit: { x: -80, opacity: 0 },
};

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.08, duration: 0.35, ease: 'easeOut' as const },
  }),
};

export default function TaxQuiz() {
  const [currentStep, setCurrentStep] = useState<number>(0);
  const [answers, setAnswers] = useState<AnswerRecord[]>([]);
  const [isFinished, setIsFinished] = useState<boolean>(false);
  const [direction, setDirection] = useState<number>(1);

  const totalSteps = quizQuestions.length;
  const progress = isFinished ? 100 : (currentStep / totalSteps) * 100;

  const handleSelect = useCallback(
    (optionValue: string, deductions: string[]) => {
      const question = quizQuestions[currentStep];
      const newAnswer: AnswerRecord = {
        questionId: question.id,
        selectedValue: optionValue,
        deductions,
      };

      setAnswers((prev) => {
        const filtered = prev.filter((a) => a.questionId !== question.id);
        return [...filtered, newAnswer];
      });

      setDirection(1);

      if (currentStep < totalSteps - 1) {
        setTimeout(() => {
          setCurrentStep((prev) => prev + 1);
        }, 300);
      } else {
        setTimeout(() => {
          setIsFinished(true);
        }, 300);
      }
    },
    [currentStep, totalSteps],
  );

  const allDeductions: string[] = Array.from(
    new Set(answers.flatMap((a) => a.deductions)),
  );

  const handleRestart = () => {
    setDirection(-1);
    setIsFinished(false);
    setCurrentStep(0);
    setAnswers([]);
  };

  return (
    <div className="mx-auto w-full max-w-2xl px-4 py-8 sm:py-12">
      {/* Progress bar */}
      <div className="mb-8">
        <div className="mb-2 flex items-center justify-between text-sm font-medium text-slate-500">
          <span>
            {isFinished
              ? 'Fullfort!'
              : `Sporsmal ${currentStep + 1} av ${totalSteps}`}
          </span>
          <span>{Math.round(progress)}%</span>
        </div>
        <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
          <motion.div
            className="h-full rounded-full bg-emerald-500"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.4, ease: 'easeInOut' }}
          />
        </div>
      </div>

      <AnimatePresence mode="wait" custom={direction}>
        {!isFinished ? (
          <motion.div
            key={`question-${currentStep}`}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.35, ease: 'easeInOut' }}
          >
            {/* Question heading */}
            <div className="mb-6 text-center">
              <div className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                <Sparkles className="h-3.5 w-3.5" />
                Fradragsquiz
              </div>
              <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">
                {quizQuestions[currentStep].question}
              </h2>
            </div>

            {/* Options */}
            <div className="flex flex-col gap-3">
              {quizQuestions[currentStep].options.map((option, i) => {
                const isSelected = answers.some(
                  (a) =>
                    a.questionId === quizQuestions[currentStep].id &&
                    a.selectedValue === option.value,
                );

                return (
                  <motion.button
                    key={option.value}
                    custom={i}
                    variants={cardVariants}
                    initial="hidden"
                    animate="visible"
                    type="button"
                    onClick={() => handleSelect(option.value, option.deductions)}
                    className={`group relative w-full cursor-pointer rounded-3xl border-2 bg-white px-6 py-5 text-left shadow-sm transition-all duration-200 hover:scale-[1.02] hover:shadow-md ${
                      isSelected
                        ? 'border-emerald-500 bg-emerald-50/50 ring-1 ring-emerald-500/20'
                        : 'border-slate-100 hover:border-emerald-200'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-4">
                      <span
                        className={`text-base font-medium sm:text-lg ${
                          isSelected ? 'text-emerald-800' : 'text-slate-700'
                        }`}
                      >
                        {option.label}
                      </span>
                      <ArrowRight
                        className={`h-5 w-5 flex-shrink-0 transition-all duration-200 ${
                          isSelected
                            ? 'text-emerald-500'
                            : 'text-slate-300 group-hover:translate-x-0.5 group-hover:text-emerald-400'
                        }`}
                      />
                    </div>
                    {option.deductions.length > 0 && (
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {option.deductions.map((d) => (
                          <span
                            key={d}
                            className="inline-block rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-medium text-emerald-600"
                          >
                            {d}
                          </span>
                        ))}
                      </div>
                    )}
                  </motion.button>
                );
              })}
            </div>
          </motion.div>
        ) : (
          /* Results page */
          <motion.div
            key="results"
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.35, ease: 'easeInOut' }}
          >
            <div className="text-center">
              <div className="mb-4 inline-flex items-center justify-center rounded-full bg-emerald-100 p-4">
                <Sparkles className="h-8 w-8 text-emerald-600" />
              </div>
              <h2 className="mb-2 text-2xl font-bold text-slate-900 sm:text-3xl">
                Dine anbefalte fradrag
              </h2>
              <p className="mb-8 text-slate-500">
                {allDeductions.length > 0
                  ? `Basert pa dine svar kvalifiserer du for ${allDeductions.length} fradrag.`
                  : 'Vi fant ingen spesifikke fradrag basert pa dine svar.'}
              </p>
            </div>

            {allDeductions.length > 0 ? (
              <div className="mb-8 flex flex-col gap-3">
                {allDeductions.map((deduction, i) => (
                  <motion.div
                    key={deduction}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.08, duration: 0.35 }}
                    className="flex items-start gap-3 rounded-3xl border border-emerald-100 bg-emerald-50/60 px-5 py-4 shadow-sm"
                  >
                    <CheckCircle2 className="mt-0.5 h-5 w-5 flex-shrink-0 text-emerald-500" />
                    <span className="text-base font-medium text-emerald-900">
                      {deduction}
                    </span>
                  </motion.div>
                ))}
              </div>
            ) : (
              <div className="mb-8 rounded-3xl border border-slate-100 bg-slate-50 px-6 py-8 text-center shadow-sm">
                <p className="text-slate-600">
                  Selv om quizen ikke fant spesifikke fradrag, finnes det mange
                  muligheter. Utforsk alle fradrag for a se om noe passer din
                  situasjon.
                </p>
              </div>
            )}

            {/* Action buttons */}
            <div className="flex flex-col gap-3 sm:flex-row">
              <button
                type="button"
                onClick={handleRestart}
                className="inline-flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-3xl border-2 border-slate-200 bg-white px-6 py-3.5 text-base font-semibold text-slate-700 shadow-sm transition-all duration-200 hover:border-slate-300 hover:bg-slate-50"
              >
                <RotateCcw className="h-4.5 w-4.5" />
                Ta quizen pa nytt
              </button>
              <a
                href="/privat/fradrag-komplett-oversikt"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-3xl bg-emerald-500 px-6 py-3.5 text-base font-semibold text-white shadow-sm transition-all duration-200 hover:bg-emerald-600"
              >
                Utforsk alle fradrag
                <ArrowRight className="h-4.5 w-4.5" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
