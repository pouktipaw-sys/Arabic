import { useMemo, useState } from 'react';
import { CompareRows } from '../components/common';
import { LESSONS, LEVELS } from '../content';
import { normalizeArabic } from '../lib/arabic';

export default function Compare() {
  const [q, setQ] = useState('');
  const [level, setLevel] = useState<string>('A1');
  const all = useMemo(
    () =>
      LESSONS.flatMap((l) =>
        [...l.vocab, ...l.dialogue.map((d) => d.e)].map((e) => ({ e, lesson: l })),
      ),
    [],
  );
  const results = useMemo(() => {
    const needle = q.trim().toLowerCase();
    if (!needle) return all.filter((x) => x.lesson.level === level).slice(0, 60);
    const nAr = normalizeArabic(needle);
    return all
      .filter(
        ({ e }) =>
          e.fr.toLowerCase().includes(needle) ||
          Object.values(e.f).some((f) => f && (f.tr.toLowerCase().includes(needle) || (nAr && normalizeArabic(f.ar).includes(nAr)))),
      )
      .slice(0, 60);
  }, [q, level, all]);

  return (
    <div className="compare">
      <h1>🌍 Comparer les dialectes</h1>
      <p className="muted">
        Cherchez un mot ou une phrase (en français, en arabe ou en transcription) et voyez-le dans les sept variétés.
      </p>
      <input className="search" placeholder="ex. merci, كيف, chukran…" value={q} onChange={(e) => setQ(e.target.value)} />
      {!q && (
        <div className="chips">
          {LEVELS.map((l) => (
            <button key={l.id} className={`chip ${level === l.id ? 'active' : ''}`} onClick={() => setLevel(l.id)}>
              {l.id}
            </button>
          ))}
        </div>
      )}
      <div className="compare-list">
        {results.map(({ e, lesson }, i) => (
          <details key={i} className="card">
            <summary>
              <strong>{e.fr}</strong> <span className="muted small">— {lesson.level} · {lesson.title}</span>
            </summary>
            <CompareRows entry={e} />
          </details>
        ))}
        {!results.length && <p>Aucun résultat.</p>}
      </div>
    </div>
  );
}
