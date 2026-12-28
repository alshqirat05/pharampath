'use client';

import type { JSX } from 'react';
import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useTranslation } from 'react-i18next';
import { ArrowLeft, ArrowRight, BookOpen, ListOrdered } from 'lucide-react';
import { apiFetch } from '@/lib/apiClient';
import { useLanguage } from '@/context/LanguageProvider';
import type { TrainingGuideData } from '@/types/trainingGuide';
import TrainingGuideSections from '@/components/dashboard/TrainingGuideSections';
import TrainingGuideRoutineAndTips from '@/components/dashboard/TrainingGuideRoutineAndTips';

interface BilingualTrainingGuide {
  en: TrainingGuideData;
  ar: TrainingGuideData;
}

interface TrainingGuideApiResponse {
  success?: boolean;
  guide?: BilingualTrainingGuide;
  error?: string;
}

export default function TrainingGuideScreen(): JSX.Element {
  const router = useRouter();
  const { t } = useTranslation('common');
  const { isRTL, language } = useLanguage();
  const BackArrowIcon = isRTL ? ArrowRight : ArrowLeft;

  const [guides, setGuides] = useState<BilingualTrainingGuide | null>(null);

  useEffect(() => {
    let active = true;

    async function loadGuide(): Promise<void> {
      try {
        const res = (await apiFetch('/api/training-guide')) as TrainingGuideApiResponse;
        if (!active) return;

        if (!res?.success || !res.guide) {
          if (typeof res?.error === 'string' && res.error.startsWith('Forbidden')) {
            router.replace('/pharmacy-dashboard');
          } else {
            router.replace('/auth/login');
          }
          return;
        }

        setGuides(res.guide);
      } catch {
        if (active) {
          router.replace('/auth/login');
        }
      }
    }

    loadGuide();

    return () => {
      active = false;
    };
  }, [router]);

  if (!guides) {
    return (
      <div className="min-h-screen bg-[#f4faf8] dark:bg-[#051411] flex items-center justify-center px-4 transition-colors">
        <p className="text-sm font-semibold text-[#004339] dark:text-[#99dcd2]">
          {t('dashboard.trainingGuide.loading')}
        </p>
      </div>
    );
  }

  const guide = language === 'ar' ? guides.ar : guides.en;

  const tocItems = [
    guide.sections.whenToStart,
    guide.sections.startEarlier,
    guide.sections.knowledgeCheckpoint,
    guide.sections.howToTrain,
    guide.sections.trainingRoutine,
    guide.sections.tipsAndProgress,
  ];

  return (
    <div className="min-h-screen bg-[#f4faf8] dark:bg-[#051411] py-6 sm:py-10 transition-colors">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        {/* Top Navigation Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-2 rounded-xl bg-white dark:bg-[#0b1e1b] border border-[#99dcd2] dark:border-[#1e403a] hover:border-[#00a78e] px-4 py-2 text-xs sm:text-sm font-bold text-[#004339] dark:text-[#99dcd2] transition-colors shadow-2xs"
          >
            <BackArrowIcon className="w-4 h-4" />
            <span>{t('dashboard.trainingGuide.backToDashboard')}</span>
          </Link>

          <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#004339] dark:text-[#99dcd2] bg-[#ccede8] dark:bg-[#0b1e1b] border border-[#99dcd2] dark:border-[#1e403a] px-3.5 py-1.5 rounded-full">
            <BookOpen className="w-3.5 h-3.5 text-[#00a78e]" />
            <span>{t('dashboard.trainingGuide.badge')}</span>
          </span>
        </div>

        {/* Guide Content (Switches RTL/LTR with active language) */}
        <div dir={isRTL ? 'rtl' : 'ltr'} lang={language} className="space-y-6 text-start">
          {/* Header Banner Card */}
          <header className="rounded-3xl bg-white dark:bg-[#0b1e1b] border border-[#99dcd2] dark:border-[#1e403a] p-6 sm:p-8 shadow-sm grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            <div className="md:col-span-8 space-y-4">
              <div className="flex flex-wrap items-center gap-2">
                {guide.header.pillars.map((pillar) => (
                  <span
                    key={pillar}
                    className="font-mono text-[11px] font-bold tracking-wide text-[#006455] dark:text-[#33b9a5] bg-[#ccede8]/70 dark:bg-[#061a16] border border-[#99dcd2] dark:border-[#1e403a] px-2.5 py-1 rounded-full"
                  >
                    {pillar}
                  </span>
                ))}
              </div>

              <h1 className="font-display font-bold text-2xl sm:text-3xl text-[#00211c] dark:text-white">
                {guide.header.title}
              </h1>

              <div className="rounded-xl bg-[#ccede8]/35 dark:bg-[#061a16] border border-[#99dcd2] dark:border-[#1e403a] p-4">
                <p className="text-sm font-semibold text-[#00211c] dark:text-[#e8f7f4]">
                  {guide.header.goal}
                </p>
              </div>
            </div>

            <div className="md:col-span-4">
              <div className="relative h-48 rounded-2xl overflow-hidden border border-[#99dcd2]/70 dark:border-[#1e403a]">
                <Image
                  src="/images/training-guide/guide-cover.jpg"
                  alt={guide.header.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 320px"
                  className="object-cover"
                  priority
                />
              </div>
            </div>
          </header>

          {/* Table of Contents */}
          <nav
            aria-label={t('dashboard.trainingGuide.tocTitle')}
            className="rounded-2xl bg-white dark:bg-[#0b1e1b] border border-[#99dcd2] dark:border-[#1e403a] p-5 shadow-2xs space-y-3"
          >
            <h2 className="font-display font-bold text-sm sm:text-base text-[#00211c] dark:text-white flex items-center gap-2">
              <ListOrdered className="w-4 h-4 text-[#00a78e]" />
              <span>{t('dashboard.trainingGuide.tocTitle')}</span>
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
              {tocItems.map((sec) => (
                <a
                  key={sec.id}
                  href={`#${sec.id}`}
                  className="rounded-xl bg-[#f6fbfa] dark:bg-[#061a16] border border-[#99dcd2]/70 dark:border-[#1e403a] hover:border-[#00a78e] px-3.5 py-2.5 flex items-center gap-2.5 text-xs sm:text-sm font-semibold text-[#004339] dark:text-[#e8f7f4] transition-colors"
                >
                  <span className="font-mono text-xs font-bold text-[#00a78e]">
                    {sec.number}
                  </span>
                  <span className="truncate">{sec.title}</span>
                </a>
              ))}
            </div>
          </nav>

          {/* Sections 01 - 04 */}
          <TrainingGuideSections guide={guide} />

          {/* Sections 05 - 06 */}
          <TrainingGuideRoutineAndTips guide={guide} />
        </div>
      </div>
    </div>
  );
}
