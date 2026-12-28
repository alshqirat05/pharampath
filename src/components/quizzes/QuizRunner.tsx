'use client';

import type { JSX } from 'react';
import { useState, useCallback, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { CheckCircle2, ArrowLeft, ArrowRight } from 'lucide-react';
import type { QuizOption, QuizQuestion, QuizStage } from '@/data/quizStages';
import { useLanguage } from '@/context/LanguageProvider';
import {
  QUESTIONS_PER_PAGE,
  createShuffledOptionIdsMap,
} from '@/components/quizzes/quizUtils';
import QuizQuestionCard from '@/components/quizzes/QuizQuestionCard';
import QuizResultsCard from '@/components/quizzes/QuizResultsCard';

interface QuizRunnerProps {
  stage: QuizStage;
  initialShuffledOptionIds: Record<number, string[]>;
  onBackToStages: () => void;
}

export default function QuizRunner({
  stage,
  initialShuffledOptionIds,
  onBackToStages,
}: QuizRunnerProps): JSX.Element {
  const { t } = useTranslation('common');
  const { t: tQuiz } = useTranslation('quiz');
  const { isRTL, language } = useLanguage();
  const BackArrowIcon = isRTL ? ArrowRight : ArrowLeft;
  const NextArrowIcon = isRTL ? ArrowLeft : ArrowRight;

  const [shuffledOptionIds, setShuffledOptionIds] = useState<Record<number, string[]>>(
    initialShuffledOptionIds
  );
  const [currentGroupIndex, setCurrentGroupIndex] = useState<number>(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, string>>({});
  const [checkedGroups, setCheckedGroups] = useState<Record<number, boolean>>({});
  const [showResults, setShowResults] = useState<boolean>(false);

  const questions: QuizQuestion[] = useMemo(() => {
    const localized = tQuiz('questions', { returnObjects: true });
    if (Array.isArray(localized) && localized.length === stage.questions.length) {
      return localized as QuizQuestion[];
    }
    return stage.questions;
  }, [tQuiz, stage.questions]);

  const totalQuestions = questions.length;
  const totalGroups = Math.ceil(totalQuestions / QUESTIONS_PER_PAGE);

  const currentQuestions = useMemo(() => {
    const start = currentGroupIndex * QUESTIONS_PER_PAGE;
    return questions.slice(start, start + QUESTIONS_PER_PAGE);
  }, [questions, currentGroupIndex]);

  const isCurrentGroupChecked = Boolean(checkedGroups[currentGroupIndex]);
  const answeredInCurrentGroup = currentQuestions.filter(
    (q) => selectedAnswers[q.id] !== undefined
  ).length;
  const allCurrentAnswered = answeredInCurrentGroup === currentQuestions.length;

  const handleSelectOption = useCallback(
    (questionId: number, optionId: string) => {
      if (isCurrentGroupChecked) return;
      setSelectedAnswers((prev) => ({ ...prev, [questionId]: optionId }));
    },
    [isCurrentGroupChecked]
  );

  const handleCheckAnswers = useCallback(() => {
    if (!allCurrentAnswered) return;
    setCheckedGroups((prev) => ({ ...prev, [currentGroupIndex]: true }));
  }, [allCurrentAnswered, currentGroupIndex]);

  const handleNextGroup = useCallback(() => {
    if (currentGroupIndex + 1 < totalGroups) {
      setCurrentGroupIndex((prev) => prev + 1);
    } else {
      setShowResults(true);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentGroupIndex, totalGroups]);

  const handleRetry = useCallback(() => {
    setShuffledOptionIds(createShuffledOptionIdsMap(questions));
    setCurrentGroupIndex(0);
    setSelectedAnswers({});
    setCheckedGroups({});
    setShowResults(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [questions]);

  const totalScore = useMemo(() => {
    return questions.reduce((acc, q) => {
      return selectedAnswers[q.id] === q.correctOptionId ? acc + 1 : acc;
    }, 0);
  }, [questions, selectedAnswers]);

  const percentage =
    totalQuestions > 0 ? Math.round((totalScore / totalQuestions) * 100) : 0;

  if (showResults) {
    return (
      <QuizResultsCard
        totalScore={totalScore}
        totalQuestions={totalQuestions}
        percentage={percentage}
        onRetry={handleRetry}
        onBackToStages={onBackToStages}
      />
    );
  }

  const progressPercent = Math.round(((currentGroupIndex + 1) / totalGroups) * 100);
  const startNum = currentGroupIndex * QUESTIONS_PER_PAGE + 1;
  const endNum = Math.min(startNum + QUESTIONS_PER_PAGE - 1, totalQuestions);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-6">
      <div className="rounded-2xl bg-white dark:bg-[#0b1e1b] border border-[#99dcd2] dark:border-[#1e403a] p-5 shadow-2xs space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={onBackToStages}
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#006455] dark:text-[#99dcd2] hover:text-[#00a78e] transition-colors cursor-pointer"
          >
            <BackArrowIcon className="w-4 h-4" />
            <span>{t('quizzesPage.backToStages')}</span>
          </button>

          <span className="text-xs font-bold text-[#004339] dark:text-[#99dcd2] bg-[#ccede8] dark:bg-[#061a16] border border-[#99dcd2] dark:border-[#1e403a] px-3 py-1 rounded-full">
            {t('quizzesPage.groupProgress', {
              current: currentGroupIndex + 1,
              total: totalGroups,
            })}
          </span>
        </div>

        <div>
          <h1 className="font-display font-bold text-lg sm:text-xl text-[#00211c] dark:text-white">
            {t('quizzesPage.stageLabel')} {stage.stageNumber}: {t(stage.titleKey)}
          </h1>
          <p className="text-xs text-[#004339]/75 dark:text-[#99dcd2]/75 mt-1">
            {t('quizzesPage.questionProgress', {
              start: startNum,
              end: endNum,
              total: totalQuestions,
            })}
          </p>
        </div>

        <div className="w-full h-2.5 rounded-full bg-[#ccede8]/60 dark:bg-[#061a16] overflow-hidden">
          <div
            className="h-full rounded-full bg-[#00a78e] transition-all duration-300"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      <div dir={isRTL ? 'rtl' : 'ltr'} lang={language} className="space-y-5">
        {currentQuestions.map((q, qIdx) => {
          const orderedIds = shuffledOptionIds[q.id];
          const orderedOptions: QuizOption[] = orderedIds
            ? orderedIds
                .map((id) => q.options.find((o) => o.id === id))
                .filter((o): o is QuizOption => o !== undefined)
            : q.options;

          return (
            <QuizQuestionCard
              key={q.id}
              question={q}
              globalIndex={startNum + qIdx}
              totalQuestions={totalQuestions}
              options={orderedOptions}
              selectedOptionId={selectedAnswers[q.id]}
              isChecked={isCurrentGroupChecked}
              isRTL={isRTL}
              onSelectOption={handleSelectOption}
            />
          );
        })}
      </div>

      <div className="rounded-2xl bg-white dark:bg-[#0b1e1b] border border-[#99dcd2] dark:border-[#1e403a] p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4 shadow-2xs">
        <span className="text-xs sm:text-sm text-[#004339]/80 dark:text-[#99dcd2]/85">
          {!isCurrentGroupChecked && !allCurrentAnswered
            ? `${t('quizzesPage.answeredCount', {
                count: answeredInCurrentGroup,
                total: currentQuestions.length,
              })} — ${t('quizzesPage.answerAllHint')}`
            : t('quizzesPage.answeredCount', {
                count: answeredInCurrentGroup,
                total: currentQuestions.length,
              })}
        </span>

        {!isCurrentGroupChecked ? (
          <button
            type="button"
            disabled={!allCurrentAnswered}
            onClick={handleCheckAnswers}
            className="inline-flex items-center gap-2 rounded-2xl bg-[#00a78e] hover:bg-[#008672] disabled:bg-[#99dcd2]/60 dark:disabled:bg-[#1e403a] disabled:text-[#004339]/50 dark:disabled:text-[#99dcd2]/40 disabled:cursor-not-allowed text-white px-6 py-3 text-sm font-bold shadow-xs transition-colors cursor-pointer"
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>{t('quizzesPage.checkAnswers')}</span>
          </button>
        ) : (
          <button
            type="button"
            onClick={handleNextGroup}
            className="inline-flex items-center gap-2 rounded-2xl bg-[#00a78e] hover:bg-[#008672] text-white px-6 py-3 text-sm font-bold shadow-xs transition-colors cursor-pointer"
          >
            <span>
              {currentGroupIndex + 1 < totalGroups
                ? t('quizzesPage.nextGroup')
                : t('quizzesPage.finishQuiz')}
            </span>
            <NextArrowIcon className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );
}
