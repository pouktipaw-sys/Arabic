import { useMemo, useState } from 'react';
import { ALPHABET, DIACRITICS, TRANSCRIPTION_GUIDE } from '../content';
import type { Letter } from '../content/alphabet';
import { shuffle } from '../lib/quiz';
import { actions, useStore } from '../lib/store';
import { speakArabic } from '../lib/tts';
import { VoiceBanner } from '../components/common';

export default function Alphabet() {
  const [sel, setSel] = useState<Letter | null>(null);
  const [mode, setMode] = useState<'learn' | 'quiz'>('learn');
  const settings = useStore((s) => s.settings);
  const say = (t: string) => speakArabic(t, 'msa', settings.rate, settings.voices.msa);

  return (
    <div className="alphabet">
      <h1>L’alphabet arabe</h1>
      <p className="muted">
        28 lettres, écrites de droite à gauche. La plupart se lient à la suivante et changent de forme selon leur position
        (isolée, initiale, médiane, finale). Six lettres (ا د ذ ر ز و) ne se lient jamais à gauche. Touchez une lettre
        pour l’écouter.
      </p>
      <VoiceBanner variety="msa" />
      <div className="tabs">
        <button className={`tab ${mode === 'learn' ? 'active' : ''}`} onClick={() => setMode('learn')}>
          Apprendre
        </button>
        <button className={`tab ${mode === 'quiz' ? 'active' : ''}`} onClick={() => setMode('quiz')}>
          S’entraîner
        </button>
      </div>

      {mode === 'learn' ? (
        <>
          <div className="letters" dir="rtl">
            {ALPHABET.map((l) => (
              <button
                key={l.ar}
                className={`letter ${sel?.ar === l.ar ? 'active' : ''} ${l.sun ? 'sun' : 'moon'}`}
                onClick={() => {
                  setSel(l);
                  say(l.nameAr);
                }}
              >
                <span className="letter-ar" lang="ar">
                  {l.ar}
                </span>
                <span className="letter-name" dir="ltr">
                  {l.name}
                </span>
              </button>
            ))}
          </div>
          <p className="legend small">
            <span className="dot sun" /> lettre solaire (assimile l’article al-) · <span className="dot moon" /> lettre lunaire
          </p>

          {sel && (
            <div className="card letter-detail">
              <div className="letter-forms" dir="rtl">
                {(['Isolée', 'Initiale', 'Médiane', 'Finale'] as const).map((label, i) => (
                  <div key={label} className="form-cell">
                    <span className="form-ar" lang="ar">
                      {sel.forms[i]}
                    </span>
                    <span className="small muted" dir="ltr">
                      {label}
                    </span>
                  </div>
                ))}
              </div>
              <p>
                <strong>
                  {sel.name} <span lang="ar">{sel.nameAr}</span>
                </strong>{' '}
                — transcription <code>{sel.tr}</code>
              </p>
              <p>Son : {sel.sound}</p>
              {sel.nonJoining && <p className="small muted">Ne se lie pas à la lettre suivante.</p>}
              {sel.dialectNote && <p className="small">🌍 Dialectes : {sel.dialectNote}</p>}
              <div className="example">
                <button className="icon-btn" onClick={() => say(sel.example.ar)}>
                  🔊
                </button>
                <span className="ar ar-big" lang="ar" dir="rtl">
                  {sel.example.ar}
                </span>
                <span className="tr">{sel.example.tr}</span> — {sel.example.fr}
              </div>
            </div>
          )}

          <h2>Voyelles et signes</h2>
          <div className="diacritics">
            {DIACRITICS.map((d) => (
              <button key={d.name} className="card diacritic" onClick={() => say(d.mark)}>
                <span className="ar ar-big" lang="ar">
                  {d.mark}
                </span>
                <strong>{d.name}</strong> <code>{d.tr}</code>
                <span className="small">{d.desc}</span>
              </button>
            ))}
          </div>

          <h2>Transcription utilisée dans l’application</h2>
          <table className="table">
            <tbody>
              {TRANSCRIPTION_GUIDE.map(([k, d]) => (
                <tr key={k}>
                  <td>
                    <code>{k}</code>
                  </td>
                  <td>{d}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </>
      ) : (
        <LetterQuiz say={say} />
      )}
    </div>
  );
}

function LetterQuiz({ say }: { say: (t: string) => Promise<void> }) {
  const [round, setRound] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [score, setScore] = useState({ ok: 0, total: 0 });
  const q = useMemo(() => {
    const target = ALPHABET[Math.floor(Math.random() * ALPHABET.length)];
    const pos = Math.floor(Math.random() * 4);
    const others = shuffle(ALPHABET.filter((l) => l !== target)).slice(0, 3);
    const type = Math.random() < 0.5 ? 'form' : 'listen';
    return { target, pos, choices: shuffle([target, ...others]), type };
  }, [round]);

  return (
    <div className="card narrow">
      <p className="muted">
        Score : {score.ok}/{score.total}
      </p>
      {q.type === 'form' ? (
        <>
          <p>Quelle lettre est-ce ?</p>
          <div className="ar ar-huge" lang="ar">
            {q.target.forms[q.pos]}
          </div>
        </>
      ) : (
        <>
          <p>Écoutez le mot et trouvez sa première lettre :</p>
          <button className="btn" onClick={() => say(q.target.example.ar)}>
            🔊 Écouter
          </button>
        </>
      )}
      <div className="choices">
        {q.choices.map((c) => (
          <button
            key={c.ar}
            className={`choice ${picked ? (c === q.target ? 'right' : c.ar === picked ? 'wrong' : '') : ''}`}
            disabled={!!picked}
            onClick={() => {
              setPicked(c.ar);
              const ok = c === q.target;
              setScore((s) => ({ ok: s.ok + (ok ? 1 : 0), total: s.total + 1 }));
              if (ok) actions.gainXp(1);
              say(q.target.nameAr);
            }}
          >
            {q.type === 'form' ? c.name : <span lang="ar">{c.ar}</span>}
          </button>
        ))}
      </div>
      {picked && (
        <div className="feedback">
          <span lang="ar" className="ar">
            {q.target.example.ar}
          </span>{' '}
          {q.target.example.tr} — {q.target.example.fr}
          <div>
            <button
              className="btn primary"
              onClick={() => {
                setPicked(null);
                setRound((r) => r + 1);
              }}
            >
              Suivant
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
