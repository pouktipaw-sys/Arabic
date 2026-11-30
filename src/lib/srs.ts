// Répétition espacée (variante simplifiée de SM-2).

export interface Card {
  ease: number;
  interval: number; // jours
  reps: number;
  due: number; // timestamp ms
  lapses: number;
}

export type Grade = 0 | 1 | 2 | 3; // à revoir, difficile, bien, facile

const DAY = 86_400_000;

export const newCard = (now = Date.now()): Card => ({ ease: 2.5, interval: 0, reps: 0, due: now, lapses: 0 });

export function review(card: Card, grade: Grade, now = Date.now()): Card {
  const c = { ...card };
  if (grade === 0) {
    c.reps = 0;
    c.lapses += 1;
    c.interval = 0;
    c.ease = Math.max(1.3, c.ease - 0.2);
    c.due = now + 10 * 60_000; // revoir dans 10 min
    return c;
  }
  const q = [0, 3, 4, 5][grade];
  c.ease = Math.max(1.3, c.ease + (0.1 - (5 - q) * (0.08 + (5 - q) * 0.02)));
  c.reps += 1;
  if (c.reps === 1) c.interval = grade === 3 ? 3 : 1;
  else if (c.reps === 2) c.interval = grade === 1 ? 3 : 6;
  else c.interval = Math.round(c.interval * c.ease * (grade === 1 ? 0.6 : grade === 3 ? 1.3 : 1));
  c.due = now + c.interval * DAY;
  return c;
}

export const isDue = (c: Card, now = Date.now()) => c.due <= now;

export function intervalLabel(card: Card, grade: Grade): string {
  const next = review(card, grade, 0);
  if (next.due < DAY) return '10 min';
  const d = Math.round(next.due / DAY);
  if (d < 30) return `${d} j`;
  if (d < 365) return `${Math.round(d / 30)} mois`;
  return `${(d / 365).toFixed(1)} an`;
}
