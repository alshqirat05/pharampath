'use client';

import type { JSX } from 'react';
import Image from 'next/image';
import { AlertTriangle, Info, CheckCircle2 } from 'lucide-react';
import type { TrainingGuideData } from '@/types/trainingGuide';

interface TrainingGuideSectionsProps {
  guide: TrainingGuideData;
}

export default function TrainingGuideSections({
  guide,
}: TrainingGuideSectionsProps): JSX.Element {
  const { whenToStart, startEarlier, knowledgeCheckpoint, howToTrain } = guide.sections;

  return (
    <div className="space-y-6">
      {/* 01 | When Should I Start? */}
      <section
        id={whenToStart.id}
        className="scroll-mt-20 rounded-2xl bg-white dark:bg-[#0b1e1b] border border-[#99dcd2] dark:border-[#1e403a] p-6 shadow-2xs space-y-4"
      >
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
          <div className="md:col-span-8 space-y-3">
            <div className="flex items-center gap-2.5">
              <span className="font-mono text-xs font-bold text-white bg-[#00a78e] px-2.5 py-1 rounded-lg">
                {whenToStart.number}
              </span>
              <h2 className="font-display font-bold text-xl text-[#00211c] dark:text-white">
                {whenToStart.title}
              </h2>
            </div>

            {whenToStart.paragraphs.map((p, idx) => (
              <p
                key={idx}
                className="text-sm text-[#004339]/90 dark:text-[#e8f7f4] leading-relaxed"
              >
                {p}
              </p>
            ))}
          </div>

          <div className="md:col-span-4">
            <div className="relative h-44 rounded-xl overflow-hidden border border-[#99dcd2]/70 dark:border-[#1e403a]">
              <Image
                src="/images/training-guide/pharmacology-books.jpg"
                alt="Pharmacology textbooks"
                fill
                sizes="(max-width: 768px) 100vw, 300px"
                className="object-cover"
              />
            </div>
          </div>
        </div>

        <div className="rounded-xl bg-[#ccede8]/30 dark:bg-[#061a16] border border-[#99dcd2]/70 dark:border-[#1e403a] p-4 flex items-start gap-3">
          <Info className="w-4 h-4 text-[#008672] dark:text-[#33b9a5] shrink-0 mt-0.5" />
          <p className="text-xs sm:text-sm text-[#00211c] dark:text-[#e8f7f4] leading-relaxed">
            <strong className="font-bold">{whenToStart.note.label}</strong>{' '}
            {whenToStart.note.text}
          </p>
        </div>
      </section>

      {/* 02 | Can I Start Earlier? */}
      <section
        id={startEarlier.id}
        className="scroll-mt-20 rounded-2xl bg-white dark:bg-[#0b1e1b] border border-[#99dcd2] dark:border-[#1e403a] p-6 shadow-2xs space-y-3"
      >
        <div className="flex items-center gap-2.5">
          <span className="font-mono text-xs font-bold text-white bg-[#00a78e] px-2.5 py-1 rounded-lg">
            {startEarlier.number}
          </span>
          <h2 className="font-display font-bold text-xl text-[#00211c] dark:text-white">
            {startEarlier.title}
          </h2>
        </div>

        {startEarlier.paragraphs.map((p, idx) => (
          <p
            key={idx}
            className="text-sm text-[#004339]/90 dark:text-[#e8f7f4] leading-relaxed"
          >
            {p}
          </p>
        ))}
      </section>

      {/* 03 | Your Knowledge Checkpoint */}
      <section
        id={knowledgeCheckpoint.id}
        className="scroll-mt-20 rounded-2xl bg-white dark:bg-[#0b1e1b] border border-[#99dcd2] dark:border-[#1e403a] p-6 shadow-2xs space-y-5"
      >
        <div className="space-y-2">
          <div className="flex items-center gap-2.5">
            <span className="font-mono text-xs font-bold text-white bg-[#00a78e] px-2.5 py-1 rounded-lg">
              {knowledgeCheckpoint.number}
            </span>
            <h2 className="font-display font-bold text-xl text-[#00211c] dark:text-white">
              {knowledgeCheckpoint.title}
            </h2>
          </div>
          <p className="text-sm text-[#004339]/85 dark:text-[#99dcd2]">
            {knowledgeCheckpoint.intro}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {knowledgeCheckpoint.items.map((item, idx) => (
            <div
              key={idx}
              className="rounded-xl bg-[#f6fbfa] dark:bg-[#061a16] border border-[#99dcd2]/70 dark:border-[#1e403a] p-4 flex items-start gap-2.5"
            >
              <CheckCircle2 className="w-4 h-4 text-[#00a78e] shrink-0 mt-0.5" />
              <p className="text-xs sm:text-sm text-[#00211c] dark:text-[#e8f7f4] leading-relaxed">
                <strong className="font-bold">{item.label}</strong> {item.text}
              </p>
            </div>
          ))}
        </div>

        <div className="rounded-xl bg-[#ccede8]/25 dark:bg-[#061a16] border border-[#99dcd2]/80 dark:border-[#1e403a] p-5 space-y-2.5">
          <h3 className="font-display font-bold text-base text-[#00211c] dark:text-white">
            {knowledgeCheckpoint.interactionRoutine.title}
          </h3>
          <p className="text-xs sm:text-sm text-[#004339]/90 dark:text-[#e8f7f4] leading-relaxed">
            {knowledgeCheckpoint.interactionRoutine.intro}
          </p>
          <p className="text-xs sm:text-sm text-[#00211c] dark:text-[#e8f7f4] leading-relaxed">
            <strong className="font-bold">
              {knowledgeCheckpoint.interactionRoutine.examples.label}
            </strong>{' '}
            {knowledgeCheckpoint.interactionRoutine.examples.text}
          </p>
          <p className="text-xs text-[#004339]/80 dark:text-[#99dcd2]/85 leading-relaxed">
            {knowledgeCheckpoint.interactionRoutine.closingNote}
          </p>
        </div>
      </section>

      {/* 04 | How to Train Correctly */}
      <section
        id={howToTrain.id}
        className="scroll-mt-20 rounded-2xl bg-white dark:bg-[#0b1e1b] border border-[#99dcd2] dark:border-[#1e403a] p-6 shadow-2xs space-y-4"
      >
        <div className="flex items-center gap-2.5">
          <span className="font-mono text-xs font-bold text-white bg-[#00a78e] px-2.5 py-1 rounded-lg">
            {howToTrain.number}
          </span>
          <h2 className="font-display font-bold text-xl text-[#00211c] dark:text-white">
            {howToTrain.title}
          </h2>
        </div>

        <div className="space-y-3">
          {howToTrain.paragraphs.map((p, idx) => (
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
              {howToTrain.learningCycle.label}
            </strong>{' '}
            {howToTrain.learningCycle.text}
          </p>
        </div>

        {/* Highlighted Golden Rule Box */}
        <div
          role="alert"
          className="rounded-xl bg-amber-50 dark:bg-amber-950/35 border-2 border-amber-400 dark:border-amber-600 p-4 flex items-start gap-3"
        >
          <AlertTriangle className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
          <p className="text-xs sm:text-sm text-amber-950 dark:text-amber-100 leading-relaxed">
            <strong className="font-bold">{howToTrain.goldenRule.label}</strong>{' '}
            {howToTrain.goldenRule.text}
          </p>
        </div>
      </section>
    </div>
  );
}
