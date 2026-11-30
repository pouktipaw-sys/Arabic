// État persistant de l'apprenant (localStorage) exposé via un hook React.
import { useSyncExternalStore } from 'react';
import type { VarietyId } from '../content';
import { newCard, review, type Card, type Grade } from './srs';

export interface Settings {
  rate: number; // vitesse de la voix arabe
  pauseSec: number; // pause de répétition dans le cours audio
  showTr: boolean;
  showVowels: boolean;
  frenchNarration: boolean;
  voices: Partial<Record<VarietyId, string>>; // voiceURI choisie par variété
  dailyGoal: number; // XP / jour
}

export interface State {
  version: 1;
  variety: VarietyId | null;
  /** meilleur score (%) par variété et par leçon */
  lessons: Partial<Record<VarietyId, Record<string, number>>>;
  /** examens de niveau réussis */
  exams: Partial<Record<VarietyId, Record<string, number>>>;
  cards: Record<string, Card>;
  xp: number;
  xpByDay: Record<string, number>;
  streak: { last: string | null; count: number };
  placement: Partial<Record<VarietyId, string>>;
  settings: Settings;
}

const KEY = 'arabi:v1';

export const defaultSettings: Settings = {
  rate: 0.85,
  pauseSec: 3,
  showTr: true,
  showVowels: true,
  frenchNarration: true,
  voices: {},
  dailyGoal: 30,
};

const initial = (): State => ({
  version: 1,
  variety: null,
  lessons: {},
  exams: {},
  cards: {},
  xp: 0,
  xpByDay: {},
  streak: { last: null, count: 0 },
  placement: {},
  settings: { ...defaultSettings },
});

function load(): State {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return initial();
    const parsed = JSON.parse(raw) as State;
    return { ...initial(), ...parsed, settings: { ...defaultSettings, ...parsed.settings } };
  } catch {
    return initial();
  }
}

let state: State = typeof localStorage !== 'undefined' ? load() : initial();
const subs = new Set<() => void>();

function save() {
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    /* stockage indisponible : l'état reste en mémoire */
  }
}

function set(next: State) {
  state = next;
  save();
  subs.forEach((s) => s());
}

export const getState = () => state;
/** Objet vide stable (évite les rendus en boucle avec useSyncExternalStore). */
export const EMPTY: Readonly<Record<string, number>> = Object.freeze({});
export function useStore<T>(sel: (s: State) => T): T {
  return useSyncExternalStore(
    (cb) => {
      subs.add(cb);
      return () => subs.delete(cb);
    },
    () => sel(state),
  );
}

export const today = (d = new Date()) => d.toISOString().slice(0, 10);

function addXp(s: State, amount: number): State {
  const day = today();
  const yesterday = today(new Date(Date.now() - 86_400_000));
  let streak = s.streak;
  if (streak.last !== day) {
    streak = { last: day, count: streak.last === yesterday ? streak.count + 1 : 1 };
  }
  return { ...s, xp: s.xp + amount, xpByDay: { ...s.xpByDay, [day]: (s.xpByDay[day] ?? 0) + amount }, streak };
}

export const actions = {
  setVariety(v: VarietyId) {
    set({ ...state, variety: v });
  },
  updateSettings(p: Partial<Settings>) {
    set({ ...state, settings: { ...state.settings, ...p } });
  },
  setVoice(v: VarietyId, uri: string | undefined) {
    set({ ...state, settings: { ...state.settings, voices: { ...state.settings.voices, [v]: uri } } });
  },
  completeLesson(v: VarietyId, lessonId: string, score: number) {
    const prev = state.lessons[v] ?? {};
    const best = Math.max(prev[lessonId] ?? 0, score);
    let s: State = { ...state, lessons: { ...state.lessons, [v]: { ...prev, [lessonId]: best } } };
    s = addXp(s, 10 + Math.round(score / 10));
    set(s);
  },
  completeExam(v: VarietyId, level: string, score: number) {
    const prev = state.exams[v] ?? {};
    let s: State = { ...state, exams: { ...state.exams, [v]: { ...prev, [level]: Math.max(prev[level] ?? 0, score) } } };
    s = addXp(s, 30);
    set(s);
  },
  setPlacement(v: VarietyId, level: string) {
    set({ ...state, placement: { ...state.placement, [v]: level } });
  },
  /** Ajoute les cartes d'une leçon au paquet de révision (si absentes). */
  enrollCards(keys: string[]) {
    const cards = { ...state.cards };
    let changed = false;
    for (const k of keys) {
      if (!cards[k]) {
        cards[k] = newCard();
        changed = true;
      }
    }
    if (changed) set({ ...state, cards });
  },
  gradeCard(key: string, grade: Grade) {
    const card = state.cards[key] ?? newCard();
    set(addXp({ ...state, cards: { ...state.cards, [key]: review(card, grade) } }, 1));
  },
  gainXp(n: number) {
    set(addXp(state, n));
  },
  reset() {
    set(initial());
  },
  importJson(json: string) {
    const parsed = JSON.parse(json) as State;
    if (parsed.version !== 1) throw new Error('Fichier de progression incompatible');
    set({ ...initial(), ...parsed, settings: { ...defaultSettings, ...parsed.settings } });
  },
};

export const cardKey = (v: VarietyId, lessonId: string, index: number) => `${v}|${lessonId}|${index}`;
export function parseCardKey(k: string) {
  const [v, lessonId, i] = k.split('|');
  return { v: v as VarietyId, lessonId, index: Number(i) };
}
