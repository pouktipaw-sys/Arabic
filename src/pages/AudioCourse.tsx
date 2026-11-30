import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Ar, useVariety, VoiceBanner } from '../components/common';
import { lessonById, varietyById } from '../content';
import type { Form, Lesson, VarietyId } from '../content';
import { actions, useStore } from '../lib/store';
import { speakArabic, speakFrench, stopSpeaking, wait } from '../lib/tts';

/**
 * Cours audio guidé, construit automatiquement à partir de la leçon :
 * écoute → répétition (pause) → confirmation, à la manière des méthodes audio.
 */
type Step =
  | { kind: 'say-fr'; text: string; section: string }
  | { kind: 'say-ar'; form: Form; fr: string; slow?: boolean; section: string }
  | { kind: 'repeat'; form: Form; fr: string; section: string };

export function buildScript(lesson: Lesson, v: VarietyId): Step[] {
  const steps: Step[] = [];
  const vName = varietyById(v).name;
  steps.push({ kind: 'say-fr', text: `Leçon : ${lesson.title}. Variété : ${vName}.`, section: 'Introduction' });

  steps.push({ kind: 'say-fr', text: 'Vocabulaire. Écoutez, puis répétez pendant le silence.', section: 'Vocabulaire' });
  for (const e of lesson.vocab) {
    const f = e.f[v];
    if (!f) continue;
    steps.push({ kind: 'say-fr', text: e.fr, section: 'Vocabulaire' });
    steps.push({ kind: 'say-ar', form: f, fr: e.fr, slow: true, section: 'Vocabulaire' });
    steps.push({ kind: 'repeat', form: f, fr: e.fr, section: 'Vocabulaire' });
    steps.push({ kind: 'say-ar', form: f, fr: e.fr, section: 'Vocabulaire' });
  }

  steps.push({ kind: 'say-fr', text: 'Dialogue. Écoutez d’abord la conversation en entier.', section: 'Dialogue — écoute' });
  for (const d of lesson.dialogue) {
    const f = d.e.f[v];
    if (f) steps.push({ kind: 'say-ar', form: f, fr: d.e.fr, section: 'Dialogue — écoute' });
  }

  steps.push({ kind: 'say-fr', text: 'Maintenant, répétez chaque réplique.', section: 'Dialogue — répétition' });
  for (const d of lesson.dialogue) {
    const f = d.e.f[v];
    if (!f) continue;
    steps.push({ kind: 'say-fr', text: d.e.fr, section: 'Dialogue — répétition' });
    steps.push({ kind: 'say-ar', form: f, fr: d.e.fr, slow: true, section: 'Dialogue — répétition' });
    steps.push({ kind: 'repeat', form: f, fr: d.e.fr, section: 'Dialogue — répétition' });
  }

  steps.push({ kind: 'say-fr', text: 'Rappel. Dites la phrase en arabe avant d’entendre la réponse.', section: 'Rappel actif' });
  for (const e of lesson.vocab.slice(0, 8)) {
    const f = e.f[v];
    if (!f) continue;
    steps.push({ kind: 'say-fr', text: e.fr, section: 'Rappel actif' });
    steps.push({ kind: 'repeat', form: f, fr: e.fr, section: 'Rappel actif' });
    steps.push({ kind: 'say-ar', form: f, fr: e.fr, section: 'Rappel actif' });
  }
  steps.push({ kind: 'say-fr', text: 'Fin du cours audio. Bravo ! Passez maintenant au quiz.', section: 'Fin' });
  return steps;
}

export default function AudioCourse() {
  const { id } = useParams();
  const lesson = lessonById(id ?? '');
  const v = useVariety();
  const settings = useStore((s) => s.settings);
  const steps = useMemo(() => (lesson ? buildScript(lesson, v) : []), [lesson, v]);
  const [idx, setIdx] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [countdown, setCountdown] = useState<number | null>(null);
  const abortRef = useRef<AbortController | null>(null);
  const idxRef = useRef(0);
  idxRef.current = idx;

  useEffect(() => () => {
    abortRef.current?.abort();
    stopSpeaking();
  }, []);

  if (!lesson) return <p>Leçon introuvable.</p>;

  const run = async (from: number) => {
    abortRef.current?.abort();
    const ctrl = new AbortController();
    abortRef.current = ctrl;
    const { signal } = ctrl;
    setPlaying(true);
    const voice = settings.voices[v];
    for (let k = from; k < steps.length; k++) {
      if (signal.aborted) return;
      setIdx(k);
      const s = steps[k];
      if (s.kind === 'say-fr') {
        if (settings.frenchNarration) await speakFrench(s.text, 1.05, signal);
        else await wait(900, signal);
        await wait(350, signal);
      } else if (s.kind === 'say-ar') {
        const rate = s.slow ? Math.max(0.45, settings.rate - 0.3) : settings.rate;
        await speakArabic(s.form.ar, v, rate, voice, signal);
        await wait(600, signal);
      } else {
        // Pause proportionnelle à la longueur de la phrase.
        const secs = Math.round(settings.pauseSec + s.form.ar.length / 18);
        for (let t = secs; t > 0; t--) {
          if (signal.aborted) return;
          setCountdown(t);
          await wait(1000, signal);
        }
        setCountdown(null);
      }
    }
    if (!signal.aborted) {
      setPlaying(false);
      actions.gainXp(15);
    }
  };

  const pause = () => {
    abortRef.current?.abort();
    stopSpeaking();
    setPlaying(false);
    setCountdown(null);
  };

  const jump = (delta: number) => {
    // saute à l'élément (groupe de pas) précédent / suivant
    let k = idxRef.current + delta;
    k = Math.max(0, Math.min(steps.length - 1, k));
    while (k > 0 && k < steps.length - 1 && steps[k].kind !== 'say-fr') k += delta > 0 ? 1 : -1;
    pause();
    setIdx(k);
    if (playing) run(k);
  };

  const cur = steps[idx];
  const sections = Array.from(new Set(steps.map((s) => s.section)));

  return (
    <div className="audio-course">
      <Link to={`/lecon/${lesson.id}`} className="back">
        ← {lesson.title}
      </Link>
      <h1>🎧 Cours audio</h1>
      <p className="muted">
        {varietyById(v).flag} {varietyById(v).name} · {lesson.level} · ≈ {Math.round(steps.length * 4.5 / 60)} min
      </p>
      <VoiceBanner variety={v} />

      <div className="player">
        <div className="player-section">{cur.section}</div>
        <div className="player-stage">
          {cur.kind === 'say-fr' && <div className="player-fr">{cur.text}</div>}
          {cur.kind === 'say-ar' && (
            <>
              <div className="player-fr small">{cur.fr}</div>
              <Ar form={cur.form} big />
              {cur.slow && <span className="tag">lentement</span>}
            </>
          )}
          {cur.kind === 'repeat' && (
            <>
              <div className="player-fr small">{cur.fr}</div>
              <div className="repeat-now">🗣 À vous ! {countdown !== null && <span className="count">{countdown}</span>}</div>
              {cur.section !== 'Rappel actif' && <Ar form={cur.form} big />}
            </>
          )}
        </div>

        <div className="player-progress">
          <input
            type="range"
            min={0}
            max={steps.length - 1}
            value={idx}
            onChange={(e) => {
              pause();
              setIdx(Number(e.target.value));
            }}
            aria-label="Position dans le cours"
          />
          <span>
            {idx + 1}/{steps.length}
          </span>
        </div>

        <div className="player-controls">
          <button className="icon-btn big" onClick={() => jump(-1)} aria-label="Précédent">
            ⏮
          </button>
          {playing ? (
            <button className="icon-btn huge" onClick={pause} aria-label="Pause">
              ⏸
            </button>
          ) : (
            <button className="icon-btn huge" onClick={() => run(idx >= steps.length - 1 ? 0 : idx)} aria-label="Lecture">
              ▶
            </button>
          )}
          <button className="icon-btn big" onClick={() => jump(1)} aria-label="Suivant">
            ⏭
          </button>
        </div>

        <div className="player-settings">
          <label>
            Vitesse arabe
            <select value={settings.rate} onChange={(e) => actions.updateSettings({ rate: Number(e.target.value) })}>
              {[0.6, 0.7, 0.8, 0.85, 0.9, 1, 1.1].map((r) => (
                <option key={r} value={r}>
                  ×{r}
                </option>
              ))}
            </select>
          </label>
          <label>
            Temps de répétition
            <select value={settings.pauseSec} onChange={(e) => actions.updateSettings({ pauseSec: Number(e.target.value) })}>
              {[1, 2, 3, 4, 5, 7].map((r) => (
                <option key={r} value={r}>
                  {r} s
                </option>
              ))}
            </select>
          </label>
          <label className="check">
            <input
              type="checkbox"
              checked={settings.frenchNarration}
              onChange={(e) => actions.updateSettings({ frenchNarration: e.target.checked })}
            />
            Narration en français
          </label>
        </div>
      </div>

      <div className="chapters">
        {sections.map((s) => {
          const start = steps.findIndex((x) => x.section === s);
          return (
            <button
              key={s}
              className={`chip ${cur.section === s ? 'active' : ''}`}
              onClick={() => {
                pause();
                setIdx(start);
              }}
            >
              {s}
            </button>
          );
        })}
      </div>

      <div className="row">
        <Link className="btn primary" to={`/lecon/${lesson.id}/quiz`}>
          Passer au quiz →
        </Link>
      </div>
    </div>
  );
}
