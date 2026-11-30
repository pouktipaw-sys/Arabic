import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Ar, PlayButton, useVariety } from '../components/common';
import { lessonById } from '../content';
import { intervalLabel, isDue, type Grade } from '../lib/srs';
import { actions, getState, parseCardKey, useStore } from '../lib/store';

export default function Review() {
  const v = useVariety();
  const cards = useStore((s) => s.cards);
  const [session, setSession] = useState(0);
  // La file est figée au début de la session pour éviter les sauts pendant la révision.
  const queue = useMemo(
    () =>
      Object.entries(getState().cards)
        .filter(([k, c]) => parseCardKey(k).v === v && isDue(c))
        .sort((a, b) => a[1].due - b[1].due)
        .map(([k]) => k)
        .slice(0, 40),
    [v, session],
  );
  const [pos, setPos] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [reverse, setReverse] = useState(false);

  const total = Object.keys(cards).filter((k) => parseCardKey(k).v === v).length;
  const key = queue[pos];

  if (!total)
    return (
      <div className="card narrow">
        <h1>🃏 Révisions</h1>
        <p>Votre paquet est vide : ouvrez une leçon pour y ajouter automatiquement son vocabulaire.</p>
        <Link to="/parcours" className="btn primary">
          Aller au parcours
        </Link>
      </div>
    );

  if (!key)
    return (
      <div className="card narrow">
        <h1>🃏 Révisions</h1>
        <p>✅ Tout est à jour ! {total} cartes dans votre paquet. Revenez plus tard.</p>
        <button
          className="btn"
          onClick={() => {
            setPos(0);
            setSession((s) => s + 1);
          }}
        >
          Actualiser
        </button>
      </div>
    );

  const { lessonId, index } = parseCardKey(key);
  const lesson = lessonById(lessonId);
  const entry = lesson?.vocab[index];
  const form = entry?.f[v];
  const card = cards[key];

  const grade = (g: Grade) => {
    actions.gradeCard(key, g);
    setFlipped(false);
    setPos((p) => p + 1);
  };

  return (
    <div className="review">
      <h1>🃏 Révisions</h1>
      <p className="muted">
        Carte {pos + 1} / {queue.length} ·{' '}
        <label className="check inline">
          <input type="checkbox" checked={reverse} onChange={(e) => setReverse(e.target.checked)} /> Sens français → arabe
        </label>
      </p>
      {entry && form ? (
        <div className="flashcard" onClick={() => setFlipped(true)}>
          {!reverse || flipped ? <Ar form={form} big showTr={flipped} /> : <div className="flash-fr">{entry.fr}</div>}
          {flipped && <div className="flash-fr">{entry.fr}</div>}
          {!flipped && <div className="muted small">Touchez pour retourner</div>}
          <div onClick={(e) => e.stopPropagation()}>
            <PlayButton form={form} variety={v} />
          </div>
          <div className="small muted">{lesson?.title}</div>
        </div>
      ) : (
        <p>Carte introuvable (contenu modifié).</p>
      )}
      {flipped || !form ? (
        <div className="grades">
          {(
            [
              [0, 'À revoir', 'ko'],
              [1, 'Difficile', 'mid'],
              [2, 'Bien', 'ok'],
              [3, 'Facile', 'easy'],
            ] as [Grade, string, string][]
          ).map(([g, label, cls]) => (
            <button key={g} className={`btn grade ${cls}`} onClick={() => grade(g)}>
              {label}
              {card && <span className="small">{intervalLabel(card, g)}</span>}
            </button>
          ))}
        </div>
      ) : (
        <button className="btn primary" onClick={() => setFlipped(true)}>
          Afficher la réponse
        </button>
      )}
    </div>
  );
}
