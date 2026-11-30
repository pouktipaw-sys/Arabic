import { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useVariety } from '../components/common';
import { LEVELS, lessonsByLevel, varietyById } from '../content';
import { EMPTY, useStore } from '../lib/store';

export default function Course() {
  const v = useVariety();
  const done = useStore((s) => s.lessons[v] ?? EMPTY);
  const exams = useStore((s) => s.exams[v] ?? EMPTY);
  const { hash } = useLocation();

  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'smooth' });
  }, [hash]);

  return (
    <div className="course">
      <h1>Parcours — {varietyById(v).flag} {varietyById(v).name}</h1>
      <p className="muted">
        Chaque leçon contient vocabulaire, dialogue, grammaire, culture, un cours audio et un quiz. Une leçon est validée à
        80 %. L’examen de fin de niveau se réussit à 70 %.
      </p>
      {LEVELS.map((lv) => {
        const lessons = lessonsByLevel(lv.id);
        return (
          <section key={lv.id} id={lv.id} className="course-level">
            <div className="course-level-head">
              <span className="level-badge big">{lv.id}</span>
              <div>
                <h2>
                  {lv.name} <span className="muted small">— {lv.cefr}</span>
                </h2>
                <p className="muted small">{lv.official}</p>
              </div>
            </div>
            <details className="level-details">
              <summary>Objectifs et grammaire du niveau</summary>
              <div className="grid-2">
                <div>
                  <h4>Savoir-faire</h4>
                  <ul>
                    {lv.goals.map((g) => (
                      <li key={g}>{g}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4>Grammaire de l’arabe littéraire</h4>
                  <ul>
                    {lv.msaGrammar.map((g) => (
                      <li key={g}>{g}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </details>
            <div className="lesson-list">
              {lessons.map((l, i) => {
                const score = done[l.id];
                return (
                  <Link key={l.id} to={`/lecon/${l.id}`} className={`lesson-item ${score !== undefined && score >= 80 ? 'done' : ''}`}>
                    <span className="lesson-num">{score !== undefined && score >= 80 ? '✓' : i + 1}</span>
                    <span className="lesson-text">
                      <strong>{l.title}</strong>
                      {l.axis && <span className="muted small">{l.axis}</span>}
                    </span>
                    {score !== undefined && <span className="lesson-score">{score} %</span>}
                  </Link>
                );
              })}
              <Link to={`/examen/${lv.id}`} className="lesson-item exam">
                <span className="lesson-num">{exams[lv.id] !== undefined && exams[lv.id] >= 70 ? '🏅' : '📝'}</span>
                <span className="lesson-text">
                  <strong>Examen de fin de niveau {lv.id}</strong>
                  <span className="muted small">20 questions tirées de toutes les leçons</span>
                </span>
                {exams[lv.id] !== undefined && <span className="lesson-score">{exams[lv.id]} %</span>}
              </Link>
            </div>
          </section>
        );
      })}
    </div>
  );
}
