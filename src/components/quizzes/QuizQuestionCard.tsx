'use client';

import type { JSX } from 'react';
import { useTranslation } from 'react-i18next';
import { CheckCircle2, XCircle, BookOpen } from 'lucide-react';
import type { QuizOption, QuizQuestion } from '@/data/quizStages';
import {
  ARABIC_OPTION_LETTERS,
  ENGLISH_OPTION_LETTERS,
} from '@/components/quizzes/quizUtils';

interface QuizQuestionCardProps {
  question: QuizQuestion;
  globalIndex: number;
  totalQuestions: number;
  options: readonly QuizOption[];
  selectedOptionId: string | undefined;
  isChecked: boolean;
  isRTL: boolean;
  onSelectOption: (questionId: number, optionId: string) => void;
}

export default function QuizQuestionCard({
  question,
  globalIndex,
  totalQuestions,
  options,
  selectedOptionId,
  isChecked,
  isRTL,
  onSelectOption,
}: QuizQuestionCardProps): JSX.Element {
  const { t } = useTranslation('common');
  const isCorrect = selectedOptionId === question.correctOptionId;
  const letters = isRTL ? ARABIC_OPTION_LETTERS : ENGLISH_OPTION_LETTERS;

  return (
    <article className="rounded-2xl bg-white dark:bg-[#0b1e1b] border border-[#99dcd2] dark:border-[#1e403a] p-5 sm:p-6 shadow-2xs space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="inline-block text-xs font-semibold text-[#006455] dark:text-[#99dcd2] bg-[#ccede8]/60 dark:bg-[#061a16] border border-[#99dcd2]/70 dark:border-[#1e403a] px-3 py-1 rounded-full">
          {question.category}
        </span>
        <span className="font-mono text-xs font-bold text-[#008672] dark:text-[#33b9a5]">
          {globalIndex} / {totalQuestions}
        </span>
      </div>

      <h2 className="font-display font-bold text-base sm:text-lg text-[#00211c] dark:text-white leading-relaxed">
        {question.question}
      </h2>

      <div className="space-y-2.5">
        {options.map((opt, optIdx) => {
          const letter = letters[optIdx] ?? String(optIdx + 1);
          const isSelected = selectedOptionId === opt.id;
          const isCorrectOption = opt.id === question.correctOptionId;

          let containerClasses =
            'border-[#99dcd2]/80 dark:border-[#1e403a] bg-[#f6fbfa]/60 dark:bg-[#061a16]/60 hover:border-[#00a78e] dark:hover:border-[#00a78e] text-[#00211c] dark:text-[#e8f7f4]';
          let badgeClasses =
            'bg-white dark:bg-[#0b1e1b] border-[#99dcd2] dark:border-[#1e403a] text-[#006455] dark:text-[#99dcd2]';

          if (!isChecked && isSelected) {
            containerClasses =
              'border-[#00a78e] bg-[#ccede8]/45 dark:bg-[#004339]/40 text-[#00211c] dark:text-white ring-1 ring-[#00a78e]';
            badgeClasses = 'bg-[#00a78e] border-[#00a78e] text-white';
          } else if (isChecked) {
            if (isCorrectOption) {
              containerClasses =
                'border-emerald-600 dark:border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-950 dark:text-emerald-100';
              badgeClasses = 'bg-emerald-600 border-emerald-600 text-white';
            } else if (isSelected && !isCorrectOption) {
              containerClasses =
                'border-rose-600 dark:border-rose-500 bg-rose-50 dark:bg-rose-950/40 text-rose-950 dark:text-rose-100';
              badgeClasses = 'bg-rose-600 border-rose-600 text-white';
            } else {
              containerClasses =
                'border-[#99dcd2]/50 dark:border-[#1e403a]/60 bg-[#f6fbfa]/30 dark:bg-[#061a16]/30 text-[#004339]/65 dark:text-[#99dcd2]/60';
            }
          }

          return (
            <button
              key={opt.id}
              type="button"
              disabled={isChecked}
              onClick={() => onSelectOption(question.id, opt.id)}
              aria-pressed={isSelected}
              className={`w-full text-start rounded-xl border p-3.5 sm:p-4 transition-all flex items-center justify-between gap-3 ${containerClasses} ${
                isChecked ? 'cursor-default' : 'cursor-pointer'
              }`}
            >
              <div className="flex items-start gap-3">
                <span
                  className={`w-7 h-7 rounded-lg border text-xs font-bold flex items-center justify-center shrink-0 mt-0.5 ${badgeClasses}`}
                >
                  {letter}
                </span>
                <span className="text-sm sm:text-base leading-relaxed">
                  {opt.text}
                </span>
              </div>

              {isChecked && isCorrectOption && (
                <CheckCircle2
                  className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0"
                  aria-label={t('quizzesPage.correctBadge')}
                />
              )}
              {isChecked && isSelected && !isCorrectOption && (
                <XCircle
                  className="w-5 h-5 text-rose-600 dark:text-rose-400 shrink-0"
                  aria-label={t('quizzesPage.incorrectBadge')}
                />
              )}
            </button>
          );
        })}
      </div>

      {isChecked && (
        <div
          className={`rounded-xl border p-4 flex items-start gap-3 ${
            isCorrect
              ? 'bg-emerald-50/70 dark:bg-emerald-950/25 border-emerald-200 dark:border-emerald-800/60'
              : 'bg-rose-50/70 dark:bg-rose-950/25 border-rose-200 dark:border-rose-800/60'
          }`}
        >
          <BookOpen
            className={`w-4 h-4 shrink-0 mt-1 ${
              isCorrect
                ? 'text-emerald-700 dark:text-emerald-400'
                : 'text-rose-700 dark:text-rose-400'
            }`}
          />
          <div className="space-y-1 text-xs sm:text-sm">
            <div className="flex items-center gap-2 font-bold">
              {isCorrect ? (
                <span className="text-emerald-800 dark:text-emerald-300">
                  {t('quizzesPage.correctBadge')}
                </span>
              ) : (
                <span className="text-rose-800 dark:text-rose-300">
                  {t('quizzesPage.incorrectBadge')}
                </span>
              )}
            </div>
            <p className="text-[#00211c]/90 dark:text-[#e8f7f4] leading-relaxed">
              {question.explanation}
            </p>
          </div>
        </div>
      )}
    </article>
  );
}
