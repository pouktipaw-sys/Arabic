// Génération automatique de quiz à partir du contenu des leçons.
import { exercisesFor, LESSONS, lessonsByLevel } from '../content';
import type { Entry, Form, Lesson, LevelId, VarietyId } from '../content';
import { tokenize } from './arabic';

export type Question =
  | {
      kind: 'mcq';
      mode: 'fr2ar' | 'ar2fr' | 'listen' | 'grammar';
      prompt: string;
      form?: Form;
      choices: string[];
      /** Formes arabes associées aux choix (mode fr2ar), pour l'audio. */
      choiceForms?: Form[];
      answer: number;
      explain?: string;
      level?: LevelId;
    }
  | {
      kind: 'order';
      prompt: string;
      form: Form;
      tokens: string[];
      answer: string[];
      level?: LevelId;
    };

export type Rng = () => number;

/** Générateur pseudo-aléatoire déterministe (pour les tests). */
export function seeded(seed: number): Rng {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function shuffle<T>(arr: T[], rng: Rng = Math.random): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

const pool = (lesson: Lesson): Entry[] => [...lesson.vocab, ...lesson.dialogue.map((d) => d.e)];

function distractors(target: Entry, candidates: Entry[], v: VarietyId, n: number, rng: Rng): Entry[] {
  const seen = new Set([target.fr, target.f[v]?.ar]);
  const out: Entry[] = [];
  for (const c of shuffle(candidates, rng)) {
    if (out.length >= n) break;
    if (!c.f[v] || seen.has(c.fr) || seen.has(c.f[v]!.ar)) continue;
    seen.add(c.fr);
    seen.add(c.f[v]!.ar);
    out.push(c);
  }
  return out;
}

function mcqFromEntry(
  entry: Entry,
  candidates: Entry[],
  v: VarietyId,
  mode: 'fr2ar' | 'ar2fr' | 'listen',
  rng: Rng,
  level?: LevelId,
): Question | null {
  const form = entry.f[v];
  if (!form) return null;
  const others = distractors(entry, candidates, v, 3, rng);
  if (others.length < 2) return null;
  const all = shuffle([entry, ...others], rng);
  const answer = all.indexOf(entry);
  if (mode === 'fr2ar') {
    return {
      kind: 'mcq',
      mode,
      prompt: entry.fr,
      choices: all.map((x) => x.f[v]!.ar),
      choiceForms: all.map((x) => x.f[v]!),
      answer,
      level,
    };
  }
  return {
    kind: 'mcq',
    mode,
    prompt: mode === 'listen' ? 'Écoutez et choisissez la traduction' : form.ar,
    form,
    choices: all.map((x) => x.fr),
    answer,
    level,
  };
}

function orderFromEntry(entry: Entry, v: VarietyId, rng: Rng, level?: LevelId): Question | null {
  const form = entry.f[v];
  if (!form) return null;
  const tokens = tokenize(form.ar);
  if (tokens.length < 3 || tokens.length > 9) return null;
  let shuffled = shuffle(tokens, rng);
  if (shuffled.join(' ') === tokens.join(' ')) shuffled = [...tokens].reverse();
  return { kind: 'order', prompt: entry.fr, form, tokens: shuffled, answer: tokens, level };
}

/** Quiz d'une leçon : vocabulaire (3 modes), remise en ordre, exercices de grammaire. */
export function lessonQuiz(lesson: Lesson, v: VarietyId, rng: Rng = Math.random): Question[] {
  const candidates = [...pool(lesson), ...lessonsByLevel(lesson.level).flatMap(pool)];
  const modes = ['fr2ar', 'ar2fr', 'listen'] as const;
  const qs: Question[] = [];
  shuffle(lesson.vocab, rng)
    .slice(0, 8)
    .forEach((entry, i) => {
      const q = mcqFromEntry(entry, candidates, v, modes[i % 3], rng, lesson.level);
      if (q) qs.push(q);
    });
  shuffle(lesson.dialogue, rng)
    .map((d) => orderFromEntry(d.e, v, rng, lesson.level))
    .filter((q): q is Question => !!q)
    .slice(0, 2)
    .forEach((q) => qs.push(q));
  for (const ex of exercisesFor(lesson, v)) {
    const order = shuffle(ex.choices.map((_, i) => i), rng);
    qs.push({
      kind: 'mcq',
      mode: 'grammar',
      prompt: ex.q,
      choices: order.map((i) => ex.choices[i]),
      answer: order.indexOf(ex.answer),
      explain: ex.explain,
      level: lesson.level,
    });
  }
  return shuffle(qs, rng);
}

/** Examen de fin de niveau : échantillon de toutes les leçons du niveau. */
export function levelExam(level: LevelId, v: VarietyId, size = 20, rng: Rng = Math.random): Question[] {
  const all = lessonsByLevel(level).flatMap((l) => lessonQuiz(l, v, rng));
  return shuffle(all, rng).slice(0, size);
}

/** Test de positionnement : quelques questions par niveau, du plus simple au plus dur. */
export function placementTest(v: VarietyId, perLevel = 4, rng: Rng = Math.random): Question[] {
  const levels: LevelId[] = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
  const modes = ['ar2fr', 'listen', 'fr2ar'] as const;
  return levels.flatMap((lv) => {
    const lessons = LESSONS.filter((l) => l.level === lv);
    const entries = lessons.flatMap((l) => l.vocab);
    return shuffle(entries, rng)
      .slice(0, perLevel)
      .map((e, i) => mcqFromEntry(e, entries, v, modes[i % 3], rng, lv))
      .filter((q): q is Question => !!q);
  });
}

/** Niveau estimé : dernier niveau où au moins 75 % des réponses sont justes, sans trou. */
export function estimateLevel(results: { level?: LevelId; ok: boolean }[]): LevelId | null {
  const levels: LevelId[] = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
  let reached: LevelId | null = null;
  for (const lv of levels) {
    const r = results.filter((x) => x.level === lv);
    if (!r.length) break;
    const rate = r.filter((x) => x.ok).length / r.length;
    if (rate >= 0.75) reached = lv;
    else break;
  }
  return reached;
}

export function checkAnswer(q: Question, given: number | string[]): boolean {
  if (q.kind === 'mcq') return given === q.answer;
  return Array.isArray(given) && given.join(' ') === q.answer.join(' ');
}
