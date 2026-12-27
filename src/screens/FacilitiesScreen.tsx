'use client';

import { useState, type JSX } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useTranslation } from 'react-i18next';
import { AnimatePresence, motion } from 'motion/react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ClipboardList,
  Clock,
  Sparkles,
} from 'lucide-react';
import { useLanguage } from '@/context/LanguageProvider';

interface FacilityItem {
  id: string;
  sectorId: string;
  number: string;
  shortTitle: string;
  title: string;
  image: string;
  role: string;
  activities: string[];
  skills: string[];
  trainingDay: string;
  whyTitle: string;
  whyText: string;
}

export default function FacilitiesScreen(): JSX.Element {
  const { t } = useTranslation('common');
  const { isRTL } = useLanguage();
  const ArrowIcon = isRTL ? ArrowLeft : ArrowRight;

  const rawItems = t('facilitiesPage.items', { returnObjects: true });
  const items: FacilityItem[] = Array.isArray(rawItems) ? (rawItems as FacilityItem[]) : [];

  const [selectedId, setSelectedId] = useState<string>('community');
  const activeFacility = items.find((item) => item.id === selectedId) ?? items[0];

  return (
    <div className="min-h-screen bg-[#f6fbfa] dark:bg-[#051411] pb-16 transition-colors">
      <section className="bg-white dark:bg-[#061a16] border-b border-[#99dcd2]/60 dark:border-[#1e403a] py-7 sm:py-9">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-2.5">
          <span className="inline-block text-xs font-semibold text-[#006455] dark:text-[#99dcd2] bg-[#ccede8]/70 dark:bg-[#0b1e1b] border border-[#99dcd2]/80 dark:border-[#1e403a] px-3 py-1 rounded-full">
            {t('facilitiesPage.badge')}
          </span>
          <h1 className="font-display font-bold text-2xl sm:text-3xl text-[#00211c] dark:text-white">
            {t('facilitiesPage.title')}
          </h1>
          <p className="text-sm text-[#004339]/80 dark:text-[#99dcd2]/85 max-w-2xl">
            {t('facilitiesPage.intro')}
          </p>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mt-6 space-y-6">
        {/* Clean 5-Facility Selector */}
        <div
          role="tablist"
          aria-label={t('facilitiesPage.title')}
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5"
        >
          {items.map((item) => {
            const isSelected = activeFacility?.id === item.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedId(item.id)}
                className={`group text-start rounded-2xl p-3.5 border transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-[#00a78e] border-[#00a78e] text-white shadow-sm'
                    : 'bg-white dark:bg-[#0b1e1b] border-[#99dcd2]/70 dark:border-[#1e403a] text-[#00211c] dark:text-[#e8f7f4] hover:border-[#00a78e]'
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span
                    className={`font-mono text-[11px] font-bold ${
                      isSelected ? 'text-white/90' : 'text-[#008672] dark:text-[#33b9a5]'
                    }`}
                  >
                    {item.number}
                  </span>
                  <span
                    className={`w-2 h-2 rounded-full transition-opacity ${
                      isSelected ? 'bg-white opacity-100' : 'bg-[#00a78e] opacity-0 group-hover:opacity-50'
                    }`}
                  />
                </div>
                <p className="font-display font-semibold text-xs sm:text-sm leading-snug line-clamp-2">
                  {item.shortTitle}
                </p>
              </button>
            );
          })}
        </div>

        {/* Focused Showcase Card */}
        {activeFacility && (
          <AnimatePresence mode="wait">
            <motion.article
              key={activeFacility.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2, ease: 'easeOut' }}
              className="rounded-3xl bg-white dark:bg-[#0b1e1b] border border-[#99dcd2]/80 dark:border-[#1e403a] shadow-xs overflow-hidden"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12">
                {/* Left: Illustration + Role + CTA */}
                <div className="lg:col-span-5 bg-[#f2fbf9] dark:bg-[#071b18] p-5 sm:p-6 flex flex-col justify-between gap-5 border-b lg:border-b-0 lg:border-e border-[#99dcd2]/50 dark:border-[#1e403a]">
                  <div className="space-y-4">
                    <div className="relative w-full aspect-2/1 rounded-2xl overflow-hidden border border-[#99dcd2]/60 dark:border-[#1e403a] bg-white dark:bg-[#061a16]">
                      <Image
                        src={activeFacility.image}
                        alt={activeFacility.title}
                        fill
                        sizes="(max-width: 1024px) 100vw, 40vw"
                        className="object-cover"
                        priority
                      />
                    </div>

                    <div className="space-y-1.5">
                      <span className="text-xs font-bold uppercase tracking-wide text-[#008672] dark:text-[#33b9a5]">
                        {t('facilitiesPage.roleTitle')}
                      </span>
                      <p className="text-sm text-[#004339]/90 dark:text-[#e8f7f4]/90 leading-relaxed">
                        {activeFacility.role}
                      </p>
                    </div>
                  </div>

                  <Link
                    href={`/opportunities?sector=${activeFacility.sectorId}`}
                    className="inline-flex items-center justify-center gap-2 w-full py-2.5 px-4 rounded-xl bg-[#00a78e] hover:bg-[#008f79] text-white text-sm font-semibold transition-colors shadow-2xs"
                  >
                    <span>{t('facilitiesPage.exploreBtn')}</span>
                    <ArrowIcon className="w-4 h-4" />
                  </Link>
                </div>

                {/* Right: Concise Activities, Skills, Day & Fit */}
                <div className="lg:col-span-7 p-6 sm:p-8 space-y-6">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs font-bold px-2.5 py-1 rounded-lg bg-[#ccede8]/70 dark:bg-[#061a16] text-[#006455] dark:text-[#33b9a5]">
                      {activeFacility.number}
                    </span>
                    <h2 className="font-display font-bold text-xl sm:text-2xl text-[#00211c] dark:text-white">
                      {activeFacility.title}
                    </h2>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="space-y-2.5">
                      <h3 className="inline-flex items-center gap-1.5 text-sm font-bold text-[#00211c] dark:text-white">
                        <ClipboardList className="w-4 h-4 text-[#00a78e]" />
                        <span>{t('facilitiesPage.activitiesTitle')}</span>
                      </h3>
                      <ul className="space-y-2">
                        {activeFacility.activities.map((activity, idx) => (
                          <li
                            key={idx}
                            className="flex items-start gap-2 text-xs sm:text-sm text-[#004339]/85 dark:text-[#e8f7f4]/85 leading-snug"
                          >
                            <span className="w-1.5 h-1.5 rounded-full bg-[#00a78e] shrink-0 mt-1.5" />
                            <span>{activity}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="space-y-2.5">
                      <h3 className="inline-flex items-center gap-1.5 text-sm font-bold text-[#00211c] dark:text-white">
                        <CheckCircle2 className="w-4 h-4 text-[#00a78e]" />
                        <span>{t('facilitiesPage.skillsTitle')}</span>
                      </h3>
                      <div className="flex flex-wrap gap-2">
                        {activeFacility.skills.map((skill, idx) => (
                          <span
                            key={idx}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium bg-[#f2fbf9] dark:bg-[#061a16] text-[#004339] dark:text-[#ccede8] border border-[#99dcd2]/70 dark:border-[#1e403a]"
                          >
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#00a78e] shrink-0" />
                            <span>{skill}</span>
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-[#99dcd2]/40 dark:border-[#1e403a]">
                    <div className="rounded-2xl bg-[#f6fbfa] dark:bg-[#061a16] p-4 space-y-1">
                      <h3 className="inline-flex items-center gap-1.5 text-xs font-bold text-[#008672] dark:text-[#33b9a5]">
                        <Clock className="w-3.5 h-3.5" />
                        <span>{t('facilitiesPage.dayTitle')}</span>
                      </h3>
                      <p className="text-xs sm:text-sm text-[#004339]/85 dark:text-[#99dcd2]/90 leading-relaxed">
                        {activeFacility.trainingDay}
                      </p>
                    </div>

                    <div className="rounded-2xl bg-[#f6fbfa] dark:bg-[#061a16] p-4 space-y-1">
                      <h3 className="inline-flex items-center gap-1.5 text-xs font-bold text-[#008672] dark:text-[#33b9a5]">
                        <Sparkles className="w-3.5 h-3.5" />
                        <span>{activeFacility.whyTitle}</span>
                      </h3>
                      <p className="text-xs sm:text-sm text-[#004339]/85 dark:text-[#99dcd2]/90 leading-relaxed">
                        {activeFacility.whyText}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.article>
          </AnimatePresence>
        )}

        {/* Slim Important Note */}
        <div className="rounded-2xl bg-white dark:bg-[#0b1e1b] border border-[#99dcd2]/70 dark:border-[#1e403a] px-4 py-3.5 flex items-center gap-3">
          <AlertCircle className="w-4 h-4 text-[#00a78e] shrink-0" />
          <p className="text-xs sm:text-sm text-[#004339]/85 dark:text-[#99dcd2]/85">
            <strong className="font-semibold text-[#00211c] dark:text-white">
              {t('facilitiesPage.noteTitle')}:{' '}
            </strong>
            {t('facilitiesPage.noteText')}
          </p>
        </div>
      </div>
    </div>
  );
}
