import { describe, expect, it } from 'vitest';
import { VARIETY_IDS } from './helpers';
import { LESSONS, LEVELS } from './index';

describe('contenu pédagogique', () => {
  it('a des identifiants de leçon uniques', () => {
    const ids = LESSONS.map((l) => l.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('couvre chaque niveau A1 → C2', () => {
    for (const lv of LEVELS) {
      expect(LESSONS.some((l) => l.level === lv.id), lv.id).toBe(true);
    }
  });

  for (const lesson of LESSONS) {
    describe(lesson.id, () => {
      it('fournit vocabulaire et dialogue dans les 7 variétés', () => {
        expect(lesson.vocab.length).toBeGreaterThanOrEqual(5);
        for (const entry of [...lesson.vocab, ...lesson.dialogue.map((d) => d.e)]) {
          for (const v of VARIETY_IDS) {
            const f = entry.f[v];
            expect(f, `${lesson.id} / ${entry.fr} / ${v}`).toBeDefined();
            expect(f!.ar.length, `${entry.fr} / ${v} arabe vide`).toBeGreaterThan(0);
            expect(f!.tr.length, `${entry.fr} / ${v} transcription vide`).toBeGreaterThan(0);
            // l'écriture arabe doit contenir au moins un caractère arabe
            expect(/[؀-ۿ]/.test(f!.ar), `${entry.fr} / ${v} : « ${f!.ar} »`).toBe(true);
          }
        }
      });

      it('a une grammaire pour chaque variété', () => {
        for (const v of VARIETY_IDS) {
          expect(lesson.grammar[v]?.length, `${lesson.id} grammaire ${v}`).toBeGreaterThan(0);
        }
      });

      it('a des exercices valides', () => {
        for (const ex of lesson.exercises ?? []) {
          expect(ex.answer).toBeGreaterThanOrEqual(0);
          expect(ex.answer).toBeLessThan(ex.choices.length);
          expect(new Set(ex.choices).size, ex.q).toBe(ex.choices.length);
        }
      });
    });
  }
});
