import { useEffect, useState } from 'react';
import { HashRouter, NavLink, Route, Routes, useLocation } from 'react-router-dom';
import { useVariety } from './components/common';
import { varietyById, VARIETIES } from './content';
import About from './pages/About';
import Alphabet from './pages/Alphabet';
import AudioCourse from './pages/AudioCourse';
import Compare from './pages/Compare';
import Course from './pages/Course';
import Home from './pages/Home';
import LessonPage from './pages/LessonPage';
import { LessonQuiz, LevelExam, Placement } from './pages/Quizzes';
import Review from './pages/Review';
import Settings from './pages/Settings';
import { actions, useStore } from './lib/store';
import { stopSpeaking } from './lib/tts';

function Header() {
  const v = useVariety();
  const chosen = useStore((s) => s.variety);
  const [open, setOpen] = useState(false);
  const loc = useLocation();
  useEffect(() => {
    setOpen(false);
    stopSpeaking();
  }, [loc.pathname]);

  return (
    <header className="app-header">
      <NavLink to="/" className="brand">
        <span className="brand-ar" lang="ar">
          عربي
        </span>
        <span className="brand-fr">Arabi</span>
      </NavLink>
      <button className="burger icon-btn" aria-label="Menu" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
        ☰
      </button>
      <nav className={`main-nav ${open ? 'open' : ''}`}>
        <NavLink to="/parcours">Parcours</NavLink>
        <NavLink to="/alphabet">Alphabet</NavLink>
        <NavLink to="/revision">Révisions</NavLink>
        <NavLink to="/comparer">Dialectes</NavLink>
        <NavLink to="/reglages">Réglages</NavLink>
      </nav>
      {chosen && (
        <select
          className="variety-switch"
          value={v}
          onChange={(e) => actions.setVariety(e.target.value as typeof v)}
          aria-label="Variété étudiée"
          title={varietyById(v).name}
        >
          {VARIETIES.map((x) => (
            <option key={x.id} value={x.id}>
              {x.flag} {x.name}
            </option>
          ))}
        </select>
      )}
    </header>
  );
}

export default function App() {
  return (
    <HashRouter>
      <Header />
      <main className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/parcours" element={<Course />} />
          <Route path="/lecon/:id" element={<LessonPage />} />
          <Route path="/lecon/:id/audio" element={<AudioCourse />} />
          <Route path="/lecon/:id/quiz" element={<LessonQuiz />} />
          <Route path="/examen/:level" element={<LevelExam />} />
          <Route path="/test-niveau" element={<Placement />} />
          <Route path="/alphabet" element={<Alphabet />} />
          <Route path="/revision" element={<Review />} />
          <Route path="/comparer" element={<Compare />} />
          <Route path="/reglages" element={<Settings />} />
          <Route path="/a-propos" element={<About />} />
          <Route path="*" element={<p>Page introuvable.</p>} />
        </Routes>
      </main>
      <footer className="app-footer">
        Arabi — arabe littéraire & dialectes, A1 → C2 · <NavLink to="/a-propos">Méthode</NavLink>
      </footer>
    </HashRouter>
  );
}
