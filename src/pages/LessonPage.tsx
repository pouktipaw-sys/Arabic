import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Ar, CompareTable, EntryCard, PlayButton, Pronounce, RichText, useVariety, VoiceBanner } from '../components/common';
import { lessonById, nextLesson, varietyById } from '../content';
import type { Entry } from '../content';
import { actions, cardKey, useStore } from '../lib/store';

type Tab = 'vocab' | 'dialogue' | 'grammar' | 'text' | 'culture';

export default function LessonPage() {
  const { id } = useParams();
  const lesson = lessonById(id ?? '');
  const v = useVariety();
  const [tab, setTab] = useState<Tab>('vocab');
  const [compare, setCompare] = useState<Entry | null>(null);
  const score = useStore((s) => (lesson ? s.lessons[v]?.[lesson.id] : undefined));

  useEffect(() => {
    setTab('vocab');
    window.scrollTo(0, 0);
  }, [id]);

  // Ajoute le vocabulaire au paquet de révision dès la consultation.
  useEffect(() => {
    if (lesson) actions.enrollCards(lesson.vocab.map((_, i) => cardKey(v, lesson.id, i)));
  }, [lesson, v]);

  if (!lesson) return <p>Leçon introuvable. <Link to="/parcours">Retour au parcours</Link></p>;

  const grammar = lesson.grammar[v] ?? [];
  const msaGrammar = v !== 'msa' ? lesson.grammar.msa ?? [] : [];
  const text = lesson.texts?.[v] ?? lesson.texts?.msa;
  const next = nextLesson(lesson.id);
  const variety = varietyById(v);

  const tabs: [Tab, string][] = [
    ['vocab', `Vocabulaire (${lesson.vocab.length})`],
    ['dialogue', 'Dialogue'],
    ['grammar', 'Grammaire'],
    ...(text ? ([['text', 'Lecture']] as [Tab, string][]) : []),
    ['culture', 'Culture'],
  ];

  return (
    <div className="lesson">
      <Link to={`/parcours#${lesson.level}`} className="back">
        ← Parcours {lesson.level}
      </Link>
      <header className="lesson-head">
        <span className="level-badge">{lesson.level}</span>
        <div>
          <h1>{lesson.title}</h1>
          <p className="muted small">
            {variety.flag} {variety.name}
            {lesson.axis && <> · {lesson.axis}</>}
            {score !== undefined && <> · meilleur score : {score} %</>}
          </p>
        </div>
      </header>

      <div className="objectives">
        <strong>Objectifs :</strong> {lesson.objectives.join(' · ')}
      </div>

      <div className="lesson-cta">
        <Link to={`/lecon/${lesson.id}/audio`} className="btn primary">
          🎧 Cours audio
        </Link>
        <Link to={`/lecon/${lesson.id}/quiz`} className="btn primary">
          ✍️ Quiz
        </Link>
      </div>

      <VoiceBanner variety={v} />

      <nav className="tabs" role="tablist">
        {tabs.map(([t, label]) => (
          <button key={t} role="tab" aria-selected={tab === t} className={`tab ${tab === t ? 'active' : ''}`} onClick={() => setTab(t)}>
            {label}
          </button>
        ))}
      </nav>

      {tab === 'vocab' && (
        <div className="entries">
          {lesson.vocab.map((e, i) => (
            <EntryCard key={i} entry={e} variety={v} onCompare={() => setCompare(e)} />
          ))}
        </div>
      )}

      {tab === 'dialogue' && (
        <div className="dialogue">
          {lesson.dialogue.map((d, i) => {
            const f = d.e.f[v];
            if (!f) return null;
            return (
              <div key={i} className={`bubble ${d.who === 'A' ? 'left' : 'right'}`}>
                <div className="bubble-who">{d.who === 'A' ? '👤 A' : '👤 B'}</div>
                <Ar form={f} big />
                <div className="bubble-fr">{d.e.fr}</div>
                <div className="bubble-actions">
                  <PlayButton form={f} variety={v} />
                  <PlayButton form={f} variety={v} slow />
                  <button className="icon-btn" title="Comparer les dialectes" onClick={() => setCompare(d.e)}>
                    🌍
                  </button>
                </div>
                <details>
                  <summary className="small muted">S’entraîner</summary>
                  <Pronounce form={f} variety={v} />
                </details>
              </div>
            );
          })}
        </div>
      )}

      {tab === 'grammar' && (
        <div className="grammar">
          {grammar.map((g, i) => (
            <article key={i} className="card">
              <h3>{g.title}</h3>
              <RichText text={g.body} />
            </article>
          ))}
          {msaGrammar.length > 0 && (
            <details className="card">
              <summary>
                <strong>📖 Le même point en arabe littéraire</strong>
              </summary>
              {msaGrammar.map((g, i) => (
                <div key={i}>
                  <h4>{g.title}</h4>
                  <RichText text={g.body} />
                </div>
              ))}
            </details>
          )}
        </div>
      )}

      {tab === 'text' && text && (
        <article className="card reading">
          <h3>{text.title}</h3>
          {lesson.texts?.[v] === undefined && v !== 'msa' && (
            <p className="muted small">Texte en arabe littéraire : à ce niveau, la lecture se fait en fuṣḥā.</p>
          )}
          <PlayButton form={{ ar: text.ar, tr: text.tr ?? '' }} variety="msa" label="Écouter le texte" />
          <PlayButton form={{ ar: text.ar, tr: text.tr ?? '' }} variety="msa" slow />
          <div className="reading-ar" dir="rtl" lang="ar">
            {text.ar.split('\n').map((l, i) => (
              <p key={i}>{l}</p>
            ))}
          </div>
          {text.tr && (
            <details>
              <summary>Transcription</summary>
              <p className="tr">{text.tr}</p>
            </details>
          )}
          <details>
            <summary>Traduction</summary>
            <p>{text.fr}</p>
          </details>
        </article>
      )}

      {tab === 'culture' && (
        <article className="card">
          <h3>🕌 Culture</h3>
          <p>{lesson.culture ?? '—'}</p>
          <h4>À propos de cette variété</h4>
          <p>{variety.description}</p>
          <ul>
            {variety.features.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
        </article>
      )}

      <div className="lesson-foot">
        <Link to={`/lecon/${lesson.id}/quiz`} className="btn primary">
          Faire le quiz
        </Link>
        {next && (
          <Link to={`/lecon/${next.id}`} className="btn">
            Leçon suivante : {next.title} →
          </Link>
        )}
      </div>

      {compare && <CompareTable entry={compare} onClose={() => setCompare(null)} />}
    </div>
  );
}
