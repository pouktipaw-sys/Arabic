import { A1 } from './a1';
import { A2 } from './a2';
import { B1 } from './b1';
import { B2 } from './b2';
import { C1 } from './c1';
import { C2 } from './c2';
import type { LevelId, Lesson, VarietyId } from './types';

export * from './types';
export { VARIETIES, LEVELS, varietyById, levelById } from './varieties';
export { ALPHABET, DIACRITICS, TRANSCRIPTION_GUIDE } from './alphabet';

export const LESSONS: Lesson[] = [...A1, ...A2, ...B1, ...B2, ...C1, ...C2];

export const lessonById = (id: string) => LESSONS.find((l) => l.id === id);
export const lessonsByLevel = (level: LevelId) => LESSONS.filter((l) => l.level === level);

/** Leçon suivante dans le parcours (ou undefined en fin de parcours). */
export function nextLesson(id: string): Lesson | undefined {
  const i = LESSONS.findIndex((l) => l.id === id);
  return i >= 0 ? LESSONS[i + 1] : undefined;
}

/** Exercices rédigés applicables à une variété. */
export function exercisesFor(lesson: Lesson, v: VarietyId) {
  return (lesson.exercises ?? []).filter((x) => !x.only || x.only.includes(v));
}
