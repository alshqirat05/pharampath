'use client';

import type { JSX } from 'react';
import Image from 'next/image';
import { Clock, CalendarDays, ShieldAlert, CheckCircle2 } from 'lucide-react';
import type { TrainingGuideData } from '@/types/trainingGuide';

interface TrainingGuideRoutineAndTipsProps {
  guide: TrainingGuideData;
}

export default function TrainingGuideRoutineAndTips({
  guide,
}: TrainingGuideRoutineAndTipsProps): JSX.Element {
  const { trainingRoutine, tipsAndProgress } = guide.sections;

  return (
    <div className="space-y-6">
      {/* 05 | Your Training Routine */}
      <section
        id={trainingRoutine.id}
        className="scroll-mt-20 rounded-2xl bg-white dark:bg-[#0b1e1b] border border-[#99dcd2] dark:border-[#1e403a] p-6 shadow-2xs space-y-6"
      >
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
          <div className="md:col-span-8 space-y-3">
            <div className="flex items-center gap-2.5">
              <span className="font-mono text-xs font-bold text-white bg-[#00a78e] px-2.5 py-1 rounded-lg">
                {trainingRoutine.number}
              </span>
              <h2 className="font-display font-bold text-xl text-[#00211c] dark:text-white">
                {trainingRoutine.title}
              </h2>
            </div>
            <p className="text-sm text-[#004339]/90 dark:text-[#e8f7f4] leading-relaxed">
              {trainingRoutine.intro}
            </p>
          </div>

          <div className="md:col-span-4">
            <div className="relative h-44 rounded-xl overflow-hidden border border-[#99dcd2]/70 dark:border-[#1e403a]">
              <Image
                src="/images/training-guide/training-schedule.jpg"
                alt="Pharmacy training schedule"
                fill
                sizes="(max-width: 768px) 100vw, 300px"
                className="object-cover"
              />
            </div>
          </div>
        </div>

        {/* Four-Hour Shift as Steps with Duration */}
        <div className="space-y-3">
          <h3 className="font-display font-bold text-base text-[#00211c] dark:text-white flex items-center gap-2">
            <Clock className="w-4 h-4 text-[#00a78e]" />
            <span>{trainingRoutine.fourHourShift.title}</span>
          </h3>

          <div className="space-y-2.5">
            {trainingRoutine.fourHourShift.steps.map((step, idx) => (
              <div
                key={idx}
                className="rounded-xl bg-[#f6fbfa] dark:bg-[#061a16] border border-[#99dcd2]/70 dark:border-[#1e403a] p-4 flex flex-col sm:flex-row sm:items-center gap-3"
              >
                <div className="flex items-center gap-2 shrink-0">
                  <span className="w-7 h-7 rounded-lg bg-[#00a78e] text-white font-mono text-xs font-bold flex items-center justify-center">
                    {idx + 1}
                  </span>
                  <span className="font-mono text-xs font-bold text-[#006455] dark:text-[#33b9a5] bg-[#ccede8] dark:bg-[#0b1e1b] border border-[#99dcd2] dark:border-[#1e403a] px-2.5 py-1 rounded-full">
                    {step.duration}
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-[#00211c] dark:text-[#e8f7f4] leading-relaxed">
                  {step.text}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Eight-Week Timeline */}
        <div className="space-y-3 pt-2 border-t border-[#99dcd2]/50 dark:border-[#1e403a]">
          <h3 className="font-display font-bold text-base text-[#00211c] dark:text-white flex items-center gap-2">
            <CalendarDays className="w-4 h-4 text-[#00a78e]" />
            <span>{trainingRoutine.eightWeekTimeline.title}</span>
          </h3>

          <div className="relative ps-6 border-s-2 border-[#00a78e]/50 space-y-4">
            {trainingRoutine.eightWeekTimeline.items.map((item, idx) => (
              <div key={idx} className="relative">
                <span className="absolute -start-[31px] top-1.5 w-3.5 h-3.5 rounded-full bg-[#00a78e] ring-4 ring-white dark:ring-[#0b1e1b]" />
                <div className="rounded-xl bg-[#f6fbfa] dark:bg-[#061a16] border border-[#99dcd2]/70 dark:border-[#1e403a] p-4 space-y-1">
                  <span className="inline-block font-mono text-xs font-bold text-[#006455] dark:text-[#33b9a5] bg-[#ccede8] dark:bg-[#0b1e1b] px-2.5 py-0.5 rounded-full">
                    {item.weeks}
                  </span>
                  <p className="text-xs sm:text-sm text-[#00211c] dark:text-[#e8f7f4] leading-relaxed">
                    {item.text}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 06 | Tips, Tools & Progress */}
      <section
        id={tipsAndProgress.id}
        className="scroll-mt-20 rounded-2xl bg-white dark:bg-[#0b1e1b] border border-[#99dcd2] dark:border-[#1e403a] p-6 shadow-2xs space-y-5"
      >
        <div className="flex items-center gap-2.5">
          <span className="font-mono text-xs font-bold text-white bg-[#00a78e] px-2.5 py-1 rounded-lg">
            {tipsAndProgress.number}
          </span>
          <h2 className="font-display font-bold text-xl text-[#00211c] dark:text-white">
            {tipsAndProgress.title}
          </h2>
        </div>

        <div className="space-y-3">
          {tipsAndProgress.paragraphs.map((p, idx) => (
            <p
              key={idx}
              className="text-sm text-[#004339]/90 dark:text-[#e8f7f4] leading-relaxed"
            >
              {p}
            </p>
          ))}
        </div>

        <div className="rounded-xl bg-[#ccede8]/40 dark:bg-[#061a16] border border-[#00a78e]/50 p-4">
          <p className="text-xs sm:text-sm text-[#00211c] dark:text-[#e8f7f4] leading-relaxed">
            <strong className="font-bold text-[#006455] dark:text-[#33b9a5]">
              {tipsAndProgress.learningSequence.label}
            </strong>{' '}
            {tipsAndProgress.learningSequence.text}
          </p>
        </div>

        <div className="rounded-xl bg-[#f6fbfa] dark:bg-[#061a16] border border-[#99dcd2]/70 dark:border-[#1e403a] p-4 space-y-2">
          <h3 className="font-display font-bold text-base text-[#00211c] dark:text-white">
            {tipsAndProgress.notebookAndSelfCheck.title}
          </h3>
          {tipsAndProgress.notebookAndSelfCheck.paragraphs.map((p, idx) => (
            <p
              key={idx}
              className="text-xs sm:text-sm text-[#004339]/90 dark:text-[#e8f7f4] leading-relaxed"
            >
              {p}
            </p>
          ))}
        </div>

        {/* Highlighted Safety Rules Box */}
        <div
          role="alert"
          className="rounded-xl bg-rose-50 dark:bg-rose-950/35 border-2 border-rose-400 dark:border-rose-700 p-5 space-y-2.5"
        >
          <div className="flex items-center gap-2 font-display font-bold text-base text-rose-900 dark:text-rose-200">
            <ShieldAlert className="w-5 h-5 text-rose-600 dark:text-rose-400 shrink-0" />
            <span>{tipsAndProgress.safetyRules.title}</span>
          </div>
          <p className="text-xs sm:text-sm text-rose-950 dark:text-rose-100 leading-relaxed">
            {tipsAndProgress.safetyRules.text}
          </p>
          <div className="pt-2 border-t border-rose-200 dark:border-rose-800/60 flex items-center gap-2 text-xs sm:text-sm font-bold text-rose-800 dark:text-rose-200">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>{tipsAndProgress.safetyRules.motto}</span>
          </div>
        </div>
      </section>
    </div>
  );
}
