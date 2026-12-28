'use client';

import type { JSX } from 'react';
import { useTranslation } from 'react-i18next';
import { Award, RotateCcw, ArrowLeft, ArrowRight } from 'lucide-react';
import { useLanguage } from '@/context/LanguageProvider';

interface QuizResultsCardProps {
  totalScore: number;
  totalQuestions: number;
  percentage: number;
  onRetry: () => void;
  onBackToStages: () => void;
}

export default function QuizResultsCard({
  totalScore,
  totalQuestions,
  percentage,
  onRetry,
  onBackToStages,
}: QuizResultsCardProps): JSX.Element {
  const { t } = useTranslation('common');
  const { isRTL } = useLanguage();
  const BackArrowIcon = isRTL ? ArrowRight : ArrowLeft;

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
      <div className="rounded-3xl bg-white dark:bg-[#0b1e1b] border border-[#99dcd2] dark:border-[#1e403a] p-6 sm:p-10 shadow-sm text-center space-y-6">
        <div className="w-16 h-16 rounded-2xl bg-[#ccede8] dark:bg-[#061a16] border border-[#99dcd2] dark:border-[#1e403a] text-[#00a78e] flex items-center justify-center mx-auto">
          <Award className="w-8 h-8" />
        </div>

        <div className="space-y-2">
          <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#00211c] dark:text-white">
            {t('quizzesPage.resultsTitle')}
          </h2>
          <p className="text-sm text-[#004339]/80 dark:text-[#99dcd2]/80">
            {t('quizzesPage.resultsSubtitle')}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-md mx-auto">
          <div className="rounded-2xl bg-[#f6fbfa] dark:bg-[#061a16] border border-[#99dcd2] dark:border-[#1e403a] p-5">
            <span className="block text-xs font-semibold text-[#004339]/75 dark:text-[#99dcd2]/75 mb-1">
              {t('quizzesPage.scoreLabel')}
            </span>
            <span className="font-mono text-3xl font-bold text-[#00211c] dark:text-white">
              {totalScore} / {totalQuestions}
            </span>
          </div>

          <div className="rounded-2xl bg-[#f6fbfa] dark:bg-[#061a16] border border-[#99dcd2] dark:border-[#1e403a] p-5">
            <span className="block text-xs font-semibold text-[#004339]/75 dark:text-[#99dcd2]/75 mb-1">
              {t('quizzesPage.percentageLabel')}
            </span>
            <span className="font-mono text-3xl font-bold text-[#00a78e]">
              {percentage}%
            </span>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <button
            type="button"
            onClick={onRetry}
            className="inline-flex items-center gap-2 rounded-2xl bg-[#00a78e] hover:bg-[#008672] text-white px-6 py-3 text-sm font-bold shadow-xs transition-colors cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            <span>{t('quizzesPage.retryQuiz')}</span>
          </button>

          <button
            type="button"
            onClick={onBackToStages}
            className="inline-flex items-center gap-2 rounded-2xl bg-[#ccede8]/50 dark:bg-[#061a16] hover:bg-[#ccede8] dark:hover:bg-[#132b26] border border-[#99dcd2] dark:border-[#1e403a] text-[#004339] dark:text-[#ccede8] px-6 py-3 text-sm font-bold transition-colors cursor-pointer"
          >
            <BackArrowIcon className="w-4 h-4" />
            <span>{t('quizzesPage.backToStages')}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
