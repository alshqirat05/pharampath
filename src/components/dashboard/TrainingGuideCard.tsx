'use client';

import type { JSX } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useTranslation } from 'react-i18next';
import { BookOpen, ArrowLeft, ArrowRight } from 'lucide-react';
import { useLanguage } from '@/context/LanguageProvider';

export default function TrainingGuideCard(): JSX.Element {
  const { t } = useTranslation('common');
  const { isRTL } = useLanguage();
  const ArrowIcon = isRTL ? ArrowLeft : ArrowRight;

  return (
    <div className="rounded-2xl bg-white dark:bg-[#0b1e1b] border border-[#99dcd2] dark:border-[#1e403a] p-4 sm:p-5 shadow-2xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
      <div className="flex items-center gap-4">
        <div className="relative w-16 h-16 rounded-xl overflow-hidden border border-[#99dcd2]/70 dark:border-[#1e403a] shrink-0 hidden sm:block">
          <Image
            src="/images/training-guide/guide-cover.jpg"
            alt={t('dashboard.trainingGuide.cardTitle')}
            fill
            sizes="64px"
            className="object-cover"
          />
        </div>
        <div className="w-11 h-11 rounded-xl bg-[#ccede8] dark:bg-[#061a16] text-[#006455] dark:text-[#99dcd2] flex items-center justify-center shrink-0 sm:hidden">
          <BookOpen className="w-5 h-5" />
        </div>
        <div className="space-y-1">
          <h2 className="font-display font-bold text-base sm:text-lg text-[#00211c] dark:text-white">
            {t('dashboard.trainingGuide.cardTitle')}
          </h2>
          <p className="text-xs sm:text-sm text-[#004339]/80 dark:text-[#99dcd2]/85">
            {t('dashboard.trainingGuide.cardDesc')}
          </p>
        </div>
      </div>

      <Link
        href="/dashboard/training-guide"
        className="inline-flex items-center gap-2 rounded-xl bg-[#00a78e] hover:bg-[#008672] text-white px-5 py-2.5 text-xs sm:text-sm font-bold shadow-xs transition-colors shrink-0"
      >
        <BookOpen className="w-4 h-4" />
        <span>{t('dashboard.trainingGuide.openBtn')}</span>
        <ArrowIcon className="w-4 h-4" />
      </Link>
    </div>
  );
}
