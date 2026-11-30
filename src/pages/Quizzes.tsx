import { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useVariety, VoiceBanner } from '../components/common';
import { QuizRunner, QuizSummary, type QuizResult } from '../components/QuizRunner';
import { levelById, lessonById, LEVELS, nextLesson, varietyById } from '../content';
import type { LevelId } from '../content';
import { estimateLevel, lessonQuiz, levelExam, placementTest } from '../lib/quiz';
import { actions } from '../lib/store';

export function LessonQuiz() {
  const { id } = useParams();
  const lesson = lessonById(id ?? '');
  const v = useVariety();
  const [round, setRound] = useState(0);
  const [result, setResult] = useState<QuizResult | null>(null);
  const questions = useMemo(() => (lesson ? lessonQuiz(lesson, v) : []), [lesson, v, round]); // eslint-disable-line react-hooks/exhaustive-deps

  if (!lesson) return <p>Leçon introuvable.</p>;
  const next = nextLesson(lesson.id);

  return (
    <div>
      <Link to={`/lecon/${lesson.id}`} className="back">
        ← {lesson.title}
      </Link>
      <VoiceBanner variety={v} />
      {result ? (
        <QuizSummary
          result={result}
          onRetry={() => {
            setResult(null);
            setRound((r) => r + 1);
          }}
        >
          {result.score >= 80 && next && (
            <Link to={`/lecon/${next.id}`} className="btn primary">
              Leçon suivante →
            </Link>
          )}
          <Link to="/revision" className="btn">
            Réviser les cartes
          </Link>
        </QuizSummary>
      ) : (
        <QuizRunner
          key={round}
          title={`Quiz — ${lesson.title}`}
          questions={questions}
          variety={v}
          onFinish={(r) => {
            actions.completeLesson(v, lesson.id, r.score);
            setResult(r);
          }}
        />
      )}
    </div>
  );
}

export function LevelExam() {
  const { level } = useParams();
  const lv = levelById(level ?? '');
  const v = useVariety();
  const [round, setRound] = useState(0);
  const [result, setResult] = useState<QuizResult | null>(null);
  const questions = useMemo(() => (lv ? levelExam(lv.id, v) : []), [lv, v, round]); // eslint-disable-line react-hooks/exhaustive-deps
  if (!lv) return <p>Niveau introuvable.</p>;
  const idx = LEVELS.findIndex((l) => l.id === lv.id);
  const nextLv = LEVELS[idx + 1];

  return (
    <div>
      <Link to={`/parcours#${lv.id}`} className="back">
        ← Parcours
      </Link>
      {result ? (
        <QuizSummary
          result={result}
          onRetry={() => {
            setResult(null);
            setRound((r) => r + 1);
          }}
        >
          {result.score >= 70 && (
            <div className="certificate">
              🏅 Niveau <strong>{lv.id}</strong> validé en {varietyById(v).name} !
              {nextLv && (
                <Link to={`/parcours#${nextLv.id}`} className="btn primary">
                  Passer au niveau {nextLv.id}
                </Link>
              )}
            </div>
          )}
        </QuizSummary>
      ) : (
        <QuizRunner
          key={round}
          title={`Examen ${lv.id} — ${lv.name}`}
          questions={questions}
          variety={v}
          onFinish={(r) => {
            actions.completeExam(v, lv.id, r.score);
            setResult(r);
          }}
        />
      )}
    </div>
  );
}

export function Placement() {
  const v = useVariety();
  const [started, setStarted] = useState(false);
  const [round, setRound] = useState(0);
  const [level, setLevel] = useState<LevelId | null | undefined>(undefined);
  const questions = useMemo(() => placementTest(v), [v, round]); // eslint-disable-line react-hooks/exhaustive-deps

  if (!started)
    return (
      <div className="card narrow">
        <h1>🎯 Test de niveau</h1>
        <p>
          {questions.length} questions de difficulté croissante, de A1 à C2, en <strong>{varietyById(v).name}</strong>. Ne
          devinez pas au hasard : un résultat honnête vous place au bon endroit du parcours.
        </p>
        <button className="btn primary" onClick={() => setStarted(true)}>
          Commencer
        </button>
      </div>
    );

  if (level !== undefined)
    return (
      <div className="card narrow">
        <h1>Résultat</h1>
        {level ? (
          <>
            <p>
              Votre niveau estimé en {varietyById(v).name} : <span className="level-badge big">{level}</span>
            </p>
            <p className="muted">{levelById(level)?.cefr}</p>
            <Link to={`/parcours#${nextAfter(level)}`} className="btn primary">
              Aller au niveau {nextAfter(level)}
            </Link>
          </>
        ) : (
          <>
            <p>Vous débutez : parfait, tout commence ici !</p>
            <Link to="/alphabet" className="btn">
              L’alphabet
            </Link>{' '}
            <Link to="/parcours#A1" className="btn primary">
              Niveau A1
            </Link>
          </>
        )}
        <button
          className="btn"
          onClick={() => {
            setLevel(undefined);
            setRound((r) => r + 1);
          }}
        >
          Refaire le test
        </button>
      </div>
    );

  return (
    <div>
      <VoiceBanner variety={v} />
      <QuizRunner
        key={round}
        title="Test de niveau"
        questions={questions}
        variety={v}
        onFinish={(r) => {
          const lv = estimateLevel(r.results.map((x) => ({ level: x.q.level, ok: x.ok })));
          if (lv) actions.setPlacement(v, lv);
          setLevel(lv);
        }}
      />
    </div>
  );
}

function nextAfter(l: LevelId): LevelId {
  const i = LEVELS.findIndex((x) => x.id === l);
  return LEVELS[Math.min(i + 1, LEVELS.length - 1)].id;
}
