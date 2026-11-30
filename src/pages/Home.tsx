import { Link, useNavigate } from 'react-router-dom';
import { ProgressBar, useVariety, VarietyPicker } from '../components/common';
import { LESSONS, LEVELS, lessonsByLevel, varietyById } from '../content';
import { isDue } from '../lib/srs';
import { EMPTY, parseCardKey, today, useStore } from '../lib/store';

export default function Home() {
  const chosen = useStore((s) => s.variety);
  const nav = useNavigate();

  if (!chosen) {
    return (
      <div className="welcome">
        <h1>
          Apprenez l’arabe, <span className="accent">de A1 au niveau natif</span>
        </h1>
        <p className="lead">
          Arabe littéraire (programme aligné CECRL / Éducation nationale) et cinq grands dialectes + l’égyptien. Leçons,
          cours audio guidés, prononciation, quiz et révisions espacées.
        </p>
        <h2>Quelle variété voulez-vous apprendre ?</h2>
        <p className="muted">Vous pourrez en changer à tout moment : votre progression est gardée pour chacune.</p>
        <VarietyPicker onPick={() => nav('/')} />
        <p className="muted small">
          Débutant complet ? Commencez par <Link to="/alphabet">l’alphabet</Link>. Déjà des bases ?{' '}
          <Link to="/test-niveau">Faites le test de niveau</Link>.
        </p>
      </div>
    );
  }
  return <Dashboard />;
}

function Dashboard() {
  const v = useVariety();
  const variety = varietyById(v);
  const done = useStore((s) => s.lessons[v] ?? EMPTY);
  const exams = useStore((s) => s.exams[v] ?? EMPTY);
  const cards = useStore((s) => s.cards);
  const xp = useStore((s) => s.xp);
  const xpToday = useStore((s) => s.xpByDay[today()] ?? 0);
  const goal = useStore((s) => s.settings.dailyGoal);
  const streak = useStore((s) => s.streak);
  const placement = useStore((s) => s.placement[v]);

  const due = Object.entries(cards).filter(([k, c]) => parseCardKey(k).v === v && isDue(c)).length;
  const next = LESSONS.find((l) => (done[l.id] ?? 0) < 80);
  const total = LESSONS.length;
  const validated = LESSONS.filter((l) => (done[l.id] ?? 0) >= 80).length;
  const streakAlive = streak.last === today() || streak.last === today(new Date(Date.now() - 86_400_000));

  return (
    <div className="dashboard">
      <section className="hero-card">
        <div>
          <div className="hero-variety">
            {variety.flag} {variety.name}{' '}
            <span dir="rtl" lang="ar" className="ar-inline">
              {variety.native}
            </span>
          </div>
          <p className="muted">{variety.region}</p>
          {next ? (
            <Link to={`/lecon/${next.id}`} className="btn primary big">
              {validated ? 'Continuer' : 'Commencer'} : {next.level} — {next.title}
            </Link>
          ) : (
            <p>🎉 Parcours terminé ! Continuez à réviser pour garder votre niveau.</p>
          )}
        </div>
        <div className="stats">
          <div className="stat">
            <span className="stat-num">{streakAlive ? streak.count : 0}🔥</span>
            <span className="stat-label">jours d’affilée</span>
          </div>
          <div className="stat">
            <span className="stat-num">{xp}</span>
            <span className="stat-label">XP total</span>
          </div>
          <div className="stat">
            <span className="stat-num">
              {validated}/{total}
            </span>
            <span className="stat-label">leçons validées</span>
          </div>
        </div>
      </section>

      <section className="grid-3">
        <div className="card">
          <h3>Objectif du jour</h3>
          <ProgressBar value={(xpToday / goal) * 100} label={`${xpToday} / ${goal} XP`} />
        </div>
        <Link to="/revision" className="card link-card">
          <h3>🃏 Révisions</h3>
          <p>{due ? `${due} carte${due > 1 ? 's' : ''} à revoir aujourd’hui` : 'Rien à revoir pour le moment'}</p>
        </Link>
        <Link to="/test-niveau" className="card link-card">
          <h3>🎯 Test de niveau</h3>
          <p>{placement ? `Dernier résultat : ${placement}` : 'Évaluez votre niveau en 5 minutes'}</p>
        </Link>
      </section>

      <section>
        <h2>Votre parcours</h2>
        <div className="levels">
          {LEVELS.map((lv) => {
            const ls = lessonsByLevel(lv.id);
            const ok = ls.filter((l) => (done[l.id] ?? 0) >= 80).length;
            return (
              <Link key={lv.id} to={`/parcours#${lv.id}`} className="level-card">
                <div className="level-head">
                  <span className="level-badge">{lv.id}</span>
                  <span>{lv.name}</span>
                  {exams[lv.id] !== undefined && exams[lv.id] >= 70 && <span title="Examen réussi">🏅</span>}
                </div>
                <ProgressBar value={(ok / ls.length) * 100} label={`${ok}/${ls.length}`} />
              </Link>
            );
          })}
        </div>
      </section>

      <section className="grid-3">
        <Link to="/alphabet" className="card link-card">
          <h3>ا ب ت Alphabet</h3>
          <p>Lettres, formes liées, voyelles, prononciation.</p>
        </Link>
        <Link to="/comparer" className="card link-card">
          <h3>🌍 Comparer les dialectes</h3>
          <p>Une expression, sept façons de la dire.</p>
        </Link>
        <Link to="/a-propos" className="card link-card">
          <h3>📚 Méthode & programme</h3>
          <p>CECRL, programmes officiels, transcription.</p>
        </Link>
      </section>
    </div>
  );
}
