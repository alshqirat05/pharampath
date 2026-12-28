import type { QuizOption, QuizQuestion } from '@/data/quizStages';

export const QUESTIONS_PER_PAGE = 5;
export const ARABIC_OPTION_LETTERS: readonly string[] = ['أ', 'ب', 'ج', 'د'];

export function shuffleOptions(options: readonly QuizOption[]): QuizOption[] {
  const copy = [...options];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    const temp = copy[i];
    copy[i] = copy[j];
    copy[j] = temp;
  }
  return copy;
}

export function createShuffledOptionsMap(
  questions: readonly QuizQuestion[]
): Record<number, QuizOption[]> {
  const map: Record<number, QuizOption[]> = {};
  for (const q of questions) {
    map[q.id] = shuffleOptions(q.options);
  }
  return map;
}
