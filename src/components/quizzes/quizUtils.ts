import type { QuizQuestion } from '@/data/quizStages';

export const QUESTIONS_PER_PAGE = 5;
export const ARABIC_OPTION_LETTERS: readonly string[] = ['أ', 'ب', 'ج', 'د'];
export const ENGLISH_OPTION_LETTERS: readonly string[] = ['A', 'B', 'C', 'D'];

export function shuffleIds(ids: readonly string[]): string[] {
  const copy = [...ids];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    const temp = copy[i];
    copy[i] = copy[j];
    copy[j] = temp;
  }
  return copy;
}

export function createShuffledOptionIdsMap(
  questions: readonly QuizQuestion[]
): Record<number, string[]> {
  const map: Record<number, string[]> = {};
  for (const q of questions) {
    map[q.id] = shuffleIds(q.options.map((opt) => opt.id));
  }
  return map;
}
