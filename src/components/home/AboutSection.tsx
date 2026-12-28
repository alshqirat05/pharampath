'use client';

import type { JSX } from 'react';
import Link from 'next/link';
import { useTranslation } from 'react-i18next';
import { motion } from 'motion/react';
import { ShieldCheck, Building2, ArrowLeft, ArrowRight, Sparkles } from 'lucide-react';
import { SECTORS } from '@/data/sectorsConfig';
import { useLanguage } from '@/context/LanguageProvider';
import { useReducedMotionSafe } from '@/motion/useReducedMotionSafe';

export default function AboutSection(): JSX.Element {
  const { t } = useTranslation('common');
  const { pick, isRTL } = useLanguage();
  const reduced = useReducedMotionSafe();
  const ArrowIcon = isRTL ? ArrowLeft : ArrowRight;

  return (
    <section
      id="about"
      className="scroll-mt-20 py-14 sm:py-20 bg-[#ccede8]/25 dark:bg-[#061a16] border-t border-[#99dcd2]/70 dark:border-[#1e403a] transition-colors"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: reduced ? 0 : 0.35, ease: 'easeOut' }}
          className="rounded-3xl bg-white dark:bg-[#0b1e1b] border border-[#99dcd2] dark:border-[#1e403a] p-6 sm:p-10 shadow-sm space-y-8"
        >
          {/* Header & Mission */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-5 space-y-3">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#004339] dark:text-[#99dcd2] bg-[#ccede8] dark:bg-[#061a16] border border-[#99dcd2] dark:border-[#1e403a] px-3.5 py-1 rounded-full">
                <Sparkles className="w-3.5 h-3.5 text-[#00a78e]" />
                <span>{t('aboutPage.badge')}</span>
              </span>
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#00211c] dark:text-white leading-snug">
                {t('aboutPage.title')}
              </h2>
            </div>

            <div className="lg:col-span-7 lg:pt-1 space-y-2">
              <h3 className="font-display text-sm font-bold text-[#008672] dark:text-[#33b9a5] uppercase tracking-wide">
                {t('aboutPage.aimTitle')}
              </h3>
              <p className="text-sm sm:text-base text-[#004339]/85 dark:text-[#99dcd2]/90 leading-relaxed">
                {t('aboutPage.aimText')}
              </p>
            </div>
          </div>

          {/* 4 Sectors Strip */}
          <div className="pt-2 border-t border-[#99dcd2]/50 dark:border-[#1e403a] space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-display text-sm sm:text-base font-bold text-[#00211c] dark:text-white">
                {t('aboutPage.sectorsHeading')}
              </h3>
              <Link
                href="/opportunities"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#00a78e] hover:text-[#008672] transition-colors"
              >
                <span>{t('hero.searchBtn')}</span>
                <ArrowIcon className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {SECTORS.map((sector) => {
                const isHospital = sector.id === 'hospital';
                return (
                  <Link
                    key={sector.id}
                    href={`/opportunities?sector=${sector.id}`}
                    className="group rounded-2xl bg-[#f6fbfa] dark:bg-[#061a16] border border-[#99dcd2]/80 dark:border-[#1e403a] hover:border-[#00a78e] dark:hover:border-[#00a78e] p-4 transition-all flex items-center justify-between gap-3"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span
                        className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                          isHospital
                            ? 'bg-[#fde8eb] dark:bg-[#3d0009]/40 text-[#a70019] dark:text-[#ff6b81]'
                            : 'bg-[#ccede8] dark:bg-[#0b1e1b] text-[#006455] dark:text-[#99dcd2]'
                        }`}
                      >
                        <Building2 className="w-4 h-4" />
                      </span>
                      <div className="min-w-0">
                        <span className="block font-mono text-[10px] font-bold text-[#008672] dark:text-[#33b9a5]">
                          {sector.index}
                        </span>
                        <span className="block font-display font-bold text-sm text-[#00211c] dark:text-white truncate">
                          {pick(sector.label)}
                        </span>
                      </div>
                    </div>
                    <ArrowIcon className="w-4 h-4 text-[#006455]/60 dark:text-[#99dcd2]/60 group-hover:text-[#00a78e] shrink-0 transition-colors" />
                  </Link>
                );
              })}
            </div>
          </div>

          {/* Quiet Privacy Footer */}
          <div className="flex items-center gap-2.5 text-xs text-[#004339]/70 dark:text-[#99dcd2]/70 pt-2 border-t border-[#99dcd2]/40 dark:border-[#1e403a]/70">
            <ShieldCheck className="w-4 h-4 text-[#008672] dark:text-[#33b9a5] shrink-0" />
            <span>{t('aboutPage.privacyNoteText')}</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
