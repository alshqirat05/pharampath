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
  titleKey: string;
  status: QuizStageStatus;
  questions: QuizQuestion[];
}

const otcQuestions: QuizQuestion[] = otcQuizData;

export const QUIZ_STAGES: QuizStage[] = [
  {
    id: 1,
    stageNumber: 1,
    titleKey: 'quizzesPage.stages.1',
    status: 'unavailable',
    questions: [],
  },
  {
    id: 2,
    stageNumber: 2,
    titleKey: 'quizzesPage.stages.2',
    status: 'available',
    questions: otcQuestions,
  },
  {
    id: 3,
    stageNumber: 3,
    titleKey: 'quizzesPage.stages.3',
    status: 'coming_soon',
    questions: [],
  },
  {
    id: 4,
    stageNumber: 4,
    titleKey: 'quizzesPage.stages.4',
    status: 'coming_soon',
    questions: [],
  },
  {
    id: 5,
    stageNumber: 5,
    titleKey: 'quizzesPage.stages.5',
    status: 'coming_soon',
    questions: [],
  },
];
