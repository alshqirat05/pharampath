'use client';

import type { JSX } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useTranslation } from 'react-i18next';
import { motion } from 'motion/react';
import { ShieldCheck, Building2, ArrowLeft, ArrowRight } from 'lucide-react';
import { SECTORS } from '@/data/sectorsConfig';
import scientistIllustration from '@/imgs/undraw_scientist_5td0.svg';
import { useLanguage } from '@/context/LanguageProvider';
import { useReducedMotionSafe } from '@/motion/useReducedMotionSafe';

export default function AboutSection(): JSX.Element {
  const { t } = useTranslation('common');
  const { pick, isRTL } = useLanguage();
  const reduced = useReducedMotionSafe();
  const ArrowIcon = isRTL ? ArrowLeft : ArrowRight;

  const rawObjectives = t('aboutPage.objectives', { returnObjects: true });
  const objectives: string[] = Array.isArray(rawObjectives)
    ? rawObjectives.filter((item): item is string => typeof item === 'string')
    : [];

  return (
    <section
      id="about"
      className="scroll-mt-20 py-16 sm:py-20 lg:py-24 bg-[#f6fbfa] dark:bg-[#051411] border-t border-[#99dcd2]/70 dark:border-[#1e403a] transition-colors"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Top: Title, Mission & Vision + Scientist Illustration */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <motion.div
            initial={reduced ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: reduced ? 0 : 0.35, ease: 'easeOut' }}
            className="lg:col-span-7 space-y-4"
          >
            <span className="inline-block text-xs font-bold text-[#004339] dark:text-[#99dcd2] bg-[#ccede8] dark:bg-[#0b1e1b] border border-[#99dcd2] dark:border-[#1e403a] px-3.5 py-1 rounded-full">
              {t('aboutPage.badge')}
            </span>
            <h2 className="font-display font-bold text-2xl sm:text-3xl lg:text-4xl text-[#00211c] dark:text-white leading-snug">
              {t('aboutPage.title')}
            </h2>
            <div className="rounded-2xl bg-white dark:bg-[#0b1e1b] border border-[#99dcd2] dark:border-[#1e403a] p-5 sm:p-6 shadow-2xs space-y-2">
              <h3 className="font-display text-base sm:text-lg font-bold text-[#00211c] dark:text-white">
                {t('aboutPage.aimTitle')}
              </h3>
              <p className="text-sm sm:text-base text-[#004339]/85 dark:text-[#99dcd2]/90 leading-relaxed">
                {t('aboutPage.aimText')}
              </p>
            </div>
          </motion.div>

          <div className="lg:col-span-5">
            <div className="relative rounded-3xl bg-white dark:bg-[#0b1e1b] border border-[#99dcd2] dark:border-[#1e403a] p-6 sm:p-8 flex items-center justify-center shadow-2xs overflow-hidden">
              <div className="absolute inset-0 bg-linear-to-br from-[#ccede8]/30 via-transparent to-[#ccede8]/15 dark:from-[#004339]/20 dark:to-transparent pointer-events-none" />
              <motion.div
                animate={reduced ? undefined : { y: [-4, 4, -4] }}
                transition={
                  reduced
                    ? undefined
                    : { duration: 4.5, repeat: Infinity, ease: 'easeInOut' }
                }
                className="relative z-10 w-52 h-52 sm:w-64 sm:h-64 flex items-center justify-center"
              >
                <Image
                  src={scientistIllustration}
                  alt="PharmaPath Scientist Illustration"
                  className="w-full h-full object-contain"
                />
              </motion.div>
            </div>
          </div>
        </div>

        {/* Middle: 4 Numbered Pillars */}
        <div className="space-y-4">
          <h3 className="font-display text-lg sm:text-xl font-bold text-[#00211c] dark:text-white">
            {t('aboutPage.objectivesTitle')}
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {objectives.map((objective, idx) => (
              <motion.div
                key={idx}
                initial={reduced ? false : { opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: reduced ? 0 : 0.3,
                  delay: reduced ? 0 : idx * 0.05,
                  ease: 'easeOut',
                }}
                className="rounded-2xl bg-white dark:bg-[#0b1e1b] border border-[#99dcd2] dark:border-[#1e403a] p-5 shadow-2xs flex flex-col gap-3"
              >
                <span className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-[#ccede8] dark:bg-[#061a16] border border-[#99dcd2]/80 dark:border-[#1e403a] font-mono text-xs font-bold text-[#006455] dark:text-[#33b9a5]">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <p className="text-xs sm:text-sm text-[#004339] dark:text-[#e8f7f4] leading-relaxed">
                  {objective}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Bottom: 4 Pharmaceutical Sectors */}
        <div className="space-y-4">
          <div>
            <h3 className="font-display text-lg sm:text-xl font-bold text-[#00211c] dark:text-white mb-1">
              {t('aboutPage.sectorsHeading')}
            </h3>
            <p className="text-xs sm:text-sm text-[#004339]/80 dark:text-[#99dcd2]/80">
              {t('aboutPage.sectorsSubheading')}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {SECTORS.map((sector) => {
              const isHospital = sector.id === 'hospital';
              return (
                <Link
                  key={sector.id}
                  href={`/opportunities?sector=${sector.id}`}
                  className="group h-full rounded-2xl bg-white dark:bg-[#0b1e1b] border border-[#99dcd2] dark:border-[#1e403a] hover:border-[#00a78e] dark:hover:border-[#00a78e] p-5 shadow-2xs hover:shadow-md transition-all flex flex-col justify-between gap-4"
                >
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <span
                        className={`w-9 h-9 rounded-xl flex items-center justify-center ${
                          isHospital
                            ? 'bg-[#fde8eb] dark:bg-[#3d0009]/40 text-[#a70019] dark:text-[#ff6b81]'
                            : 'bg-[#ccede8] dark:bg-[#061a16] text-[#006455] dark:text-[#99dcd2]'
                        }`}
                      >
                        <Building2 className="w-4 h-4" />
                      </span>
                      <span className="font-mono text-xs font-bold text-[#008672] dark:text-[#33b9a5]">
                        {sector.index}
                      </span>
                    </div>
                    <h4 className="font-display font-bold text-sm sm:text-base text-[#00211c] dark:text-white mb-1.5">
                      {pick(sector.label)}
                    </h4>
                    <p className="text-xs text-[#004339]/80 dark:text-[#99dcd2]/80 leading-relaxed">
                      {pick(sector.oneLiner)}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#006455] dark:text-[#99dcd2] group-hover:text-[#00a78e] transition-colors">
                    <span>{t('hero.searchBtn')}</span>
                    <ArrowIcon className="w-3.5 h-3.5" />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>

        {/* Quiet Data & Privacy Note */}
        <div className="rounded-2xl bg-[#ccede8]/25 dark:bg-[#0b1e1b]/70 border border-[#99dcd2]/60 dark:border-[#1e403a] px-5 py-4 flex items-start gap-3">
          <ShieldCheck className="w-4 h-4 text-[#008672] dark:text-[#33b9a5] shrink-0 mt-0.5" />
          <div className="text-xs text-[#004339]/75 dark:text-[#99dcd2]/75 leading-relaxed">
            <span className="font-semibold text-[#00211c] dark:text-white">
              {t('aboutPage.privacyNoteTitle')}:{' '}
            </span>
            <span>{t('aboutPage.privacyNoteText')}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
