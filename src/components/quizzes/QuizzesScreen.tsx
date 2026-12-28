'use client';

import type { JSX } from 'react';
import { useState, useCallback } from 'react';
import { useTranslation } from 'react-i18next';
import { Lock, PlayCircle, CheckCircle2, ArrowLeft, ArrowRight } from 'lucide-react';
import { QUIZ_STAGES } from '@/data/quizStages';
import type { QuizOption, QuizStage } from '@/data/quizStages';
import { useLanguage } from '@/context/LanguageProvider';
import { createShuffledOptionsMap } from '@/components/quizzes/quizUtils';
import QuizRunner from '@/components/quizzes/QuizRunner';

export default function QuizzesScreen(): JSX.Element {
  const { t } = useTranslation('common');
  const { pick, isRTL } = useLanguage();
  const ArrowIcon = isRTL ? ArrowLeft : ArrowRight;

  const [activeStage, setActiveStage] = useState<QuizStage | null>(null);
  const [shuffledOptions, setShuffledOptions] = useState<Record<number, QuizOption[]>>({});

  const handleOpenStage = useCallback((stage: QuizStage) => {
    if (stage.status !== 'available' || stage.questions.length === 0) return;
    setShuffledOptions(createShuffledOptionsMap(stage.questions));
    setActiveStage(stage);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleBackToStages = useCallback(() => {
    setActiveStage(null);
    setShuffledOptions({});
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  if (activeStage) {
    return (
      <div className="min-h-screen bg-[#f6fbfa] dark:bg-[#051411] pb-20 transition-colors">
        <QuizRunner
          stage={activeStage}
          initialShuffledOptions={shuffledOptions}
          onBackToStages={handleBackToStages}
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f6fbfa] dark:bg-[#051411] pb-20 transition-colors">
      <section className="bg-white dark:bg-[#061a16] border-b border-[#99dcd2]/70 dark:border-[#1e403a] py-8 sm:py-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="inline-block text-xs font-semibold text-[#004339] dark:text-[#99dcd2] bg-[#ccede8] dark:bg-[#0b1e1b] border border-[#99dcd2] dark:border-[#1e403a] px-3 py-1 rounded-full mb-2.5">
            {t('quizzesPage.badge')}
          </span>
          <h1 className="font-display font-bold text-2xl sm:text-3xl text-[#00211c] dark:text-white max-w-3xl">
            {t('quizzesPage.title')}
          </h1>
          <p className="text-sm text-[#004339]/80 dark:text-[#99dcd2]/85 mt-2 max-w-2xl">
            {t('quizzesPage.subtitle')}
          </p>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {QUIZ_STAGES.map((stage) => {
            const isAvailable = stage.status === 'available';
            const statusText =
              stage.status === 'available'
                ? `${t('quizzesPage.statusAvailable')}: ${stage.questions.length} ${t('quizzesPage.questionsCount')}`
                : stage.status === 'unavailable'
                  ? t('quizzesPage.statusUnavailable')
                  : t('quizzesPage.statusComingSoon');

            if (!isAvailable) {
              return (
                <div
                  key={stage.id}
                  aria-disabled="true"
                  className="rounded-2xl bg-white/60 dark:bg-[#0b1e1b]/55 border border-[#99dcd2]/60 dark:border-[#1e403a]/70 p-6 opacity-65 flex flex-col justify-between gap-5 select-none cursor-not-allowed"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs font-bold text-[#004339]/70 dark:text-[#99dcd2]/70 bg-[#ccede8]/50 dark:bg-[#061a16] border border-[#99dcd2]/60 dark:border-[#1e403a] px-3 py-1 rounded-full">
                        {t('quizzesPage.stageLabel')} {stage.stageNumber}
                      </span>
                      <span className="w-8 h-8 rounded-xl bg-[#ccede8]/50 dark:bg-[#061a16] text-[#004339]/70 dark:text-[#99dcd2]/70 flex items-center justify-center">
                        <Lock className="w-4 h-4" />
                      </span>
                    </div>

                    <h2 className="font-display font-bold text-base sm:text-lg text-[#00211c]/80 dark:text-white/80 leading-snug">
                      {pick(stage.title)}
                    </h2>
                  </div>

                  <div className="pt-2 border-t border-[#99dcd2]/40 dark:border-[#1e403a]/60 flex items-center gap-2 text-xs font-semibold text-[#004339]/75 dark:text-[#99dcd2]/75">
                    <Lock className="w-3.5 h-3.5 shrink-0" />
                    <span>{statusText}</span>
                  </div>
                </div>
              );
            }

            return (
              <button
                key={stage.id}
                type="button"
                onClick={() => handleOpenStage(stage)}
                className="group text-start rounded-2xl bg-white dark:bg-[#0b1e1b] border-2 border-[#00a78e] p-6 shadow-xs hover:shadow-md transition-all flex flex-col justify-between gap-5 cursor-pointer"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-bold text-[#004339] dark:text-[#99dcd2] bg-[#ccede8] dark:bg-[#061a16] border border-[#99dcd2] dark:border-[#1e403a] px-3 py-1 rounded-full">
                      {t('quizzesPage.stageLabel')} {stage.stageNumber}
                    </span>
                    <span className="w-8 h-8 rounded-xl bg-[#00a78e] text-white flex items-center justify-center shadow-2xs">
                      <PlayCircle className="w-4 h-4" />
                    </span>
                  </div>

                  <h2 className="font-display font-bold text-base sm:text-lg text-[#00211c] dark:text-white leading-snug">
                    {pick(stage.title)}
                  </h2>

                  <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#008672] dark:text-[#33b9a5]">
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <span>{statusText}</span>
                  </div>
                </div>

                <div className="pt-3 border-t border-[#99dcd2]/60 dark:border-[#1e403a] flex items-center justify-between text-xs sm:text-sm font-bold text-[#006455] dark:text-[#99dcd2] group-hover:text-[#00a78e] transition-colors">
                  <span>{t('quizzesPage.startQuiz')}</span>
                  <ArrowIcon className="w-4 h-4" />
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
