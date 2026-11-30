import { useEffect, useMemo, useState } from 'react';
import type { VarietyId } from '../content';
import { checkAnswer, type Question } from '../lib/quiz';
import { useStore } from '../lib/store';
import { speakArabic, stopSpeaking } from '../lib/tts';
import { Ar, PlayButton, ProgressBar } from './common';

export interface QuizResult {
  score: number; // %
  results: { q: Question; ok: boolean }[];
}

export function QuizRunner({
  questions,
  variety,
  onFinish,
  title,
}: {
  questions: Question[];
  variety: VarietyId;
  onFinish: (r: QuizResult) => void;
  title?: string;
}) {
  const [i, setI] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [order, setOrder] = useState<number[]>([]);
  const [checked, setChecked] = useState(false);
  const [results, setResults] = useState<{ q: Question; ok: boolean }[]>([]);
  const settings = useStore((s) => s.settings);
  const q = questions[i];

  // Lecture automatique pour les questions d'écoute.
  useEffect(() => {
    if (q?.kind === 'mcq' && q.mode === 'listen' && q.form) {
      speakArabic(q.form.ar, variety, settings.rate, settings.voices[variety]);
    }
    return () => stopSpeaking();
  }, [i]); // eslint-disable-line react-hooks/exhaustive-deps

  const ok = useMemo(() => {
    if (!q || !checked) return false;
    return q.kind === 'mcq' ? checkAnswer(q, picked ?? -1) : checkAnswer(q, order.map((k) => q.tokens[k]));
  }, [checked, q, picked, order]);

  if (!q) return null;

  const validate = () => {
    setChecked(true);
    const good = q.kind === 'mcq' ? checkAnswer(q, picked ?? -1) : checkAnswer(q, order.map((k) => q.tokens[k]));
    setResults((r) => [...r, { q, ok: good }]);
    if (q.form && good) speakArabic(q.form.ar, variety, settings.rate, settings.voices[variety]);
  };

  const next = () => {
    if (i + 1 >= questions.length) {
      const all = results;
      const score = Math.round((all.filter((r) => r.ok).length / all.length) * 100);
      onFinish({ score, results: all });
      return;
    }
    setI(i + 1);
    setPicked(null);
    setOrder([]);
    setChecked(false);
  };

  const canValidate = q.kind === 'mcq' ? picked !== null : order.length === q.tokens.length;

  return (
    <div className="quiz">
      {title && <h2>{title}</h2>}
      <ProgressBar value={(i / questions.length) * 100} label={`${i + 1} / ${questions.length}`} />

      <div className="quiz-card">
        {q.kind === 'mcq' && (
          <>
            <div className="quiz-kind">
              {q.mode === 'fr2ar' && 'Traduisez en arabe'}
              {q.mode === 'ar2fr' && 'Que signifie…'}
              {q.mode === 'listen' && 'Compréhension orale'}
              {q.mode === 'grammar' && 'Grammaire & culture'}
            </div>
            {q.mode === 'ar2fr' && q.form ? (
              <div className="quiz-prompt">
                <Ar form={q.form} big showTr={false} />
                <PlayButton form={q.form} variety={variety} />
              </div>
            ) : q.mode === 'listen' && q.form ? (
              <div className="quiz-prompt">
                <PlayButton form={q.form} variety={variety} label="Réécouter" className="big-play" />
                <PlayButton form={q.form} variety={variety} slow />
                {checked && <Ar form={q.form} />}
              </div>
            ) : (
              <div className="quiz-prompt text">{q.prompt}</div>
            )}
            <div className="choices">
              {q.choices.map((c, k) => {
                const state = checked ? (k === q.answer ? 'right' : k === picked ? 'wrong' : '') : picked === k ? 'picked' : '';
                return (
                  <button
                    key={k}
                    className={`choice ${state} ${q.mode === 'fr2ar' ? 'ar-choice' : ''}`}
                    disabled={checked}
                    onClick={() => {
                      setPicked(k);
                      if (q.choiceForms) speakArabic(q.choiceForms[k].ar, variety, settings.rate, settings.voices[variety]);
                    }}
                  >
                    {q.mode === 'fr2ar' ? (
                      <span dir="rtl" lang="ar">
                        {c}
                      </span>
                    ) : (
                      c
                    )}
                    {checked && q.mode === 'fr2ar' && q.choiceForms && settings.showTr && (
                      <span className="tr">{q.choiceForms[k].tr}</span>
                    )}
                  </button>
                );
              })}
            </div>
          </>
        )}

        {q.kind === 'order' && (
          <>
            <div className="quiz-kind">Remettez les mots dans l’ordre</div>
            <div className="quiz-prompt text">{q.prompt}</div>
            <div className="order-answer" dir="rtl">
              {order.map((k, pos) => (
                <button key={pos} className="token" disabled={checked} onClick={() => setOrder(order.filter((_, p) => p !== pos))}>
                  {q.tokens[k]}
                </button>
              ))}
              {!order.length && <span className="placeholder">Touchez les mots ci-dessous</span>}
            </div>
            <div className="order-bank" dir="rtl">
              {q.tokens.map((t, k) => (
                <button key={k} className="token" disabled={checked || order.includes(k)} onClick={() => setOrder([...order, k])}>
                  {t}
                </button>
              ))}
            </div>
            {checked && (
              <div className="order-solution">
                <Ar form={q.form} />
                <PlayButton form={q.form} variety={variety} />
              </div>
            )}
          </>
        )}

        {checked && (
          <div className={`feedback ${ok ? 'ok' : 'ko'}`}>
            {ok ? '✔ Bravo !' : '✘ Pas tout à fait.'}
            {q.kind === 'mcq' && q.explain && <div className="explain">{q.explain}</div>}
          </div>
        )}

        <div className="quiz-actions">
          {!checked ? (
            <button className="btn primary" disabled={!canValidate} onClick={validate}>
              Valider
            </button>
          ) : (
            <button className="btn primary" onClick={next} autoFocus>
              {i + 1 >= questions.length ? 'Voir le résultat' : 'Continuer'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export function QuizSummary({ result, onRetry, children }: { result: QuizResult; onRetry: () => void; children?: React.ReactNode }) {
  const missed = result.results.filter((r) => !r.ok);
  return (
    <div className="quiz-summary">
      <div className={`score-badge ${result.score >= 80 ? 'ok' : result.score >= 50 ? 'mid' : 'ko'}`}>{result.score} %</div>
      <p>
        {result.score >= 80
          ? 'Excellent ! Leçon validée.'
          : result.score >= 50
            ? 'Pas mal ! Revoyez les points ci-dessous puis réessayez.'
            : 'Courage : relisez la leçon et écoutez le cours audio avant de recommencer.'}
      </p>
      {missed.length > 0 && (
        <div className="missed">
          <h4>À revoir</h4>
          <ul>
            {missed.map((m, k) => (
              <li key={k}>
                {m.q.kind === 'mcq' ? (
                  <>
                    <strong>{m.q.mode === 'ar2fr' && m.q.form ? m.q.form.ar : m.q.prompt}</strong> →{' '}
                    {m.q.mode === 'fr2ar' ? (
                      <span dir="rtl" lang="ar">
                        {m.q.choices[m.q.answer]}
                      </span>
                    ) : (
                      m.q.choices[m.q.answer]
                    )}
                  </>
                ) : (
                  <>
                    <strong>{m.q.prompt}</strong> →{' '}
                    <span dir="rtl" lang="ar">
                      {m.q.answer.join(' ')}
                    </span>
                  </>
                )}
              </li>
            ))}
          </ul>
        </div>
      )}
      <div className="row">
        <button className="btn" onClick={onRetry}>
          Recommencer
        </button>
        {children}
      </div>
    </div>
  );
}
