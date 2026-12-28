import otcQuizData from '@/data/otcQuizData.json';

export interface QuizOption {
  id: string;
  text: string;
}

export interface QuizQuestion {
  id: number;
  category: string;
  question: string;
  options: QuizOption[];
  correctOptionId: string;
  explanation: string;
}

export type QuizStageStatus = 'available' | 'unavailable' | 'coming_soon';

export interface QuizStage {
  id: number;
  stageNumber: number;
  title: {
    ar: string;
    en: string;
  };
  status: QuizStageStatus;
  questions: QuizQuestion[];
}

const otcQuestions: QuizQuestion[] = otcQuizData;

export const QUIZ_STAGES: QuizStage[] = [
  {
    id: 1,
    stageNumber: 1,
    title: {
      ar: 'Prescription Reading & Compounding',
      en: 'Prescription Reading & Compounding',
    },
    status: 'unavailable',
    questions: [],
  },
  {
    id: 2,
    stageNumber: 2,
    title: {
      ar: 'OTC Medications & Minor Ailments',
      en: 'OTC Medications & Minor Ailments',
    },
    status: 'available',
    questions: otcQuestions,
  },
  {
    id: 3,
    stageNumber: 3,
    title: {
      ar: 'المرحلة الثالثة',
      en: 'Stage 3',
    },
    status: 'coming_soon',
    questions: [],
  },
  {
    id: 4,
    stageNumber: 4,
    title: {
      ar: 'المرحلة الرابعة',
      en: 'Stage 4',
    },
    status: 'coming_soon',
    questions: [],
  },
  {
    id: 5,
    stageNumber: 5,
    title: {
      ar: 'المرحلة الخامسة',
      en: 'Stage 5',
    },
    status: 'coming_soon',
    questions: [],
  },
];
