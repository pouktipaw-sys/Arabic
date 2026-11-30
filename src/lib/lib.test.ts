import { describe, expect, it } from 'vitest';
import { LESSONS } from '../content';
import { VARIETY_IDS } from '../content/helpers';
import { normalizeArabic, similarity } from './arabic';
import { checkAnswer, estimateLevel, lessonQuiz, levelExam, placementTest, seeded } from './quiz';
import { newCard, review } from './srs';

describe('quiz', () => {
  it('génère un quiz valide pour chaque leçon et chaque variété', () => {
    for (const l of LESSONS) {
      for (const v of VARIETY_IDS) {
        const qs = lessonQuiz(l, v, seeded(42));
        expect(qs.length, `${l.id}/${v}`).toBeGreaterThanOrEqual(5);
        for (const q of qs) {
          if (q.kind === 'mcq') {
            expect(q.answer).toBeGreaterThanOrEqual(0);
            expect(q.answer).toBeLessThan(q.choices.length);
            expect(new Set(q.choices).size, `${l.id}/${v} ${q.prompt}`).toBe(q.choices.length);
          } else {
            expect([...q.tokens].sort()).toEqual([...q.answer].sort());
            expect(checkAnswer(q, q.answer)).toBe(true);
          }
        }
      }
    }
  });

  it('produit un examen par niveau et un test de positionnement', () => {
    expect(levelExam('A1', 'ma', 20, seeded(1)).length).toBe(20);
    const p = placementTest('eg', 4, seeded(2));
    expect(p.length).toBeGreaterThanOrEqual(18);
  });

  it('estime le niveau de façon monotone', () => {
    const r = [
      { level: 'A1' as const, ok: true },
      { level: 'A1' as const, ok: true },
      { level: 'A2' as const, ok: true },
      { level: 'A2' as const, ok: false },
      { level: 'B1' as const, ok: true },
    ];
    expect(estimateLevel(r)).toBe('A1');
    expect(estimateLevel([{ level: 'A1', ok: false }])).toBeNull();
  });
});

describe('arabe', () => {
  it('normalise voyelles, alifs et tâ’ marbûTa', () => {
    expect(normalizeArabic('مَدْرَسَةٌ')).toBe(normalizeArabic('مدرسه'));
    expect(normalizeArabic('إِسْمِي')).toBe('اسمي');
    expect(similarity('صَبَاحُ الخَيْرِ', 'صباح الخير')).toBe(1);
  });
});

describe('srs', () => {
  it('allonge les intervalles quand on réussit', () => {
    let c = newCard(0);
    c = review(c, 2, 0);
    expect(c.interval).toBe(1);
    c = review(c, 2, 0);
    expect(c.interval).toBe(6);
    c = review(c, 2, 0);
    expect(c.interval).toBeGreaterThan(6);
    const failed = review(c, 0, 0);
    expect(failed.reps).toBe(0);
    expect(failed.lapses).toBe(1);
  });
});
