import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { Link } from 'react-router-dom';
import { varietyById, VARIETIES } from '../content';
import type { Entry, Form, VarietyId } from '../content';
import { stripDiacritics, similarity } from '../lib/arabic';
import { listen, recognitionSupported, recorderSupported, startRecording, type Recording } from '../lib/speech';
import { actions, useStore } from '../lib/store';
import { getVoices, onVoicesChanged, pickVoice, speakArabic, stopSpeaking, ttsSupported } from '../lib/tts';

export function useVariety(): VarietyId {
  return useStore((s) => s.variety) ?? 'msa';
}

export function useVoices() {
  return useSyncExternalStore(onVoicesChanged, getVoices);
}

/** Texte arabe + transcription selon les réglages. */
export function Ar({ form, big, showTr }: { form: Form; big?: boolean; showTr?: boolean }) {
  const settings = useStore((s) => s.settings);
  const ar = settings.showVowels ? form.ar : stripDiacritics(form.ar);
  const tr = showTr ?? settings.showTr;
  return (
    <span className="ar-block">
      <span className={big ? 'ar ar-big' : 'ar'} dir="rtl" lang="ar">
        {ar}
      </span>
      {tr && <span className="tr">{form.tr}</span>}
    </span>
  );
}

export function PlayButton({
  form,
  variety,
  slow,
  label,
  className = '',
}: {
  form: Form;
  variety: VarietyId;
  slow?: boolean;
  label?: string;
  className?: string;
}) {
  const settings = useStore((s) => s.settings);
  const [playing, setPlaying] = useState(false);
  if (!ttsSupported()) return null;
  const rate = slow ? Math.max(0.45, settings.rate - 0.35) : settings.rate;
  return (
    <button
      type="button"
      className={`icon-btn ${playing ? 'active' : ''} ${className}`}
      title={slow ? 'Écouter lentement' : 'Écouter'}
      aria-label={slow ? 'Écouter lentement' : 'Écouter'}
      onClick={async (ev) => {
        ev.stopPropagation();
        stopSpeaking();
        setPlaying(true);
        await speakArabic(form.ar, variety, rate, settings.voices[variety]);
        setPlaying(false);
      }}
    >
      {slow ? '🐢' : '🔊'}
      {label && <span className="btn-label">{label}</span>}
    </button>
  );
}

/** Enregistrement micro + vérification par reconnaissance vocale si disponible. */
export function Pronounce({ form, variety }: { form: Form; variety: VarietyId }) {
  const [rec, setRec] = useState<Recording | null>(null);
  const [url, setUrl] = useState<string | null>(null);
  const [result, setResult] = useState<{ score: number; heard: string } | null>(null);
  const [err, setErr] = useState<string | null>(null);
  const [listening, setListening] = useState(false);

  useEffect(() => () => {
    if (url) URL.revokeObjectURL(url);
  }, [url]);

  if (!recorderSupported() && !recognitionSupported()) return null;

  return (
    <div className="pronounce">
      {recorderSupported() && (
        <button
          type="button"
          className={`btn small ${rec ? 'danger' : ''}`}
          onClick={async () => {
            setErr(null);
            try {
              if (rec) {
                const u = await rec.stop();
                setRec(null);
                setUrl(u);
              } else {
                setRec(await startRecording());
              }
            } catch {
              setErr('Micro indisponible ou refusé.');
            }
          }}
        >
          {rec ? '⏹ Arrêter' : '🎙 M’enregistrer'}
        </button>
      )}
      {url && <audio src={url} controls className="mini-audio" />}
      {recognitionSupported() && (
        <button
          type="button"
          className="btn small"
          disabled={listening}
          onClick={async () => {
            setErr(null);
            setResult(null);
            setListening(true);
            try {
              const alts = await listen(variety);
              if (!alts.length) setErr('Rien entendu, réessayez.');
              else {
                const best = alts
                  .map((h) => ({ heard: h, score: similarity(h, form.ar) }))
                  .sort((a, b) => b.score - a.score)[0];
                setResult(best);
              }
            } catch (e) {
              setErr((e as Error).message);
            } finally {
              setListening(false);
            }
          }}
        >
          {listening ? '👂 Parlez…' : '✅ Vérifier ma prononciation'}
        </button>
      )}
      {result && (
        <span className={`pron-result ${result.score >= 0.8 ? 'ok' : result.score >= 0.5 ? 'mid' : 'ko'}`}>
          {Math.round(result.score * 100)} % — entendu : <span dir="rtl" lang="ar">{result.heard}</span>
        </span>
      )}
      {err && <span className="pron-result ko">{err}</span>}
    </div>
  );
}

export function EntryCard({ entry, variety, onCompare }: { entry: Entry; variety: VarietyId; onCompare?: () => void }) {
  const form = entry.f[variety];
  const [open, setOpen] = useState(false);
  if (!form) return null;
  return (
    <div className="entry-card">
      <div className="entry-main" onClick={() => setOpen((o) => !o)}>
        <div className="entry-fr">{entry.fr}</div>
        <Ar form={form} big />
      </div>
      <div className="entry-actions">
        <PlayButton form={form} variety={variety} />
        <PlayButton form={form} variety={variety} slow />
        {onCompare && (
          <button type="button" className="icon-btn" title="Comparer les dialectes" onClick={onCompare}>
            🌍
          </button>
        )}
        <button type="button" className="icon-btn" title="S’entraîner à prononcer" onClick={() => setOpen((o) => !o)}>
          🎙
        </button>
      </div>
      {open && <Pronounce form={form} variety={variety} />}
    </div>
  );
}

/** Tableau de comparaison d'une entrée dans les 7 variétés. */
export function CompareTable({ entry, onClose }: { entry: Entry; onClose?: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    ref.current?.focus();
  }, []);
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div
        className="modal"
        role="dialog"
        aria-modal="true"
        tabIndex={-1}
        ref={ref}
        onClick={(e) => e.stopPropagation()}
        onKeyDown={(e) => e.key === 'Escape' && onClose?.()}
      >
        <div className="modal-head">
          <h3>{entry.fr}</h3>
          <button className="icon-btn" onClick={onClose} aria-label="Fermer">
            ✕
          </button>
        </div>
        <CompareRows entry={entry} />
      </div>
    </div>
  );
}

export function CompareRows({ entry }: { entry: Entry }) {
  return (
    <div className="compare-rows">
      {VARIETIES.map((v) => {
        const f = entry.f[v.id];
        if (!f) return null;
        return (
          <div className="compare-row" key={v.id}>
            <span className="compare-flag" title={v.name}>
              {v.flag} <span className="compare-name">{v.name}</span>
            </span>
            <Ar form={f} />
            <PlayButton form={f} variety={v.id} />
          </div>
        );
      })}
    </div>
  );
}

export function VoiceBanner({ variety }: { variety: VarietyId }) {
  useVoices();
  const voiceUri = useStore((s) => s.settings.voices[variety]);
  if (!ttsSupported())
    return (
      <div className="banner warn">
        Votre navigateur ne gère pas la synthèse vocale : l’audio est indisponible. Essayez Chrome, Edge ou Safari.
      </div>
    );
  const { voice, exact } = pickVoice(variety, voiceUri);
  if (!voice)
    return (
      <div className="banner warn">
        Aucune voix arabe n’est installée sur cet appareil. Installez une voix arabe dans les réglages du système
        (Windows : Paramètres › Heure et langue › Voix ; macOS : Accessibilité › Contenu énoncé ; Android : Synthèse
        vocale Google) ou utilisez Microsoft Edge, qui propose des voix naturelles pour l’Algérie, le Maroc, la Tunisie,
        le Liban, l’Arabie saoudite et l’Égypte. <Link to="/reglages">Réglages audio</Link>
      </div>
    );
  if (!exact && variety !== 'msa')
    return (
      <div className="banner info">
        Pas de voix spécifique « {varietyById(variety).name} » sur cet appareil : lecture avec « {voice.name} ». La
        prononciation peut s’éloigner du dialecte — fiez-vous aussi à la transcription. Edge propose des voix
        dialectales naturelles. <Link to="/reglages">Choisir une voix</Link>
      </div>
    );
  return null;
}

export function ProgressBar({ value, label }: { value: number; label?: string }) {
  return (
    <div className="progress" role="progressbar" aria-valuenow={Math.round(value)} aria-valuemin={0} aria-valuemax={100}>
      <div className="progress-fill" style={{ width: `${Math.min(100, Math.max(0, value))}%` }} />
      {label && <span className="progress-label">{label}</span>}
    </div>
  );
}

export function VarietyPicker({ onPick }: { onPick?: (v: VarietyId) => void }) {
  const current = useStore((s) => s.variety);
  return (
    <div className="variety-grid">
      {VARIETIES.map((v) => (
        <button
          key={v.id}
          className={`variety-card ${current === v.id ? 'selected' : ''}`}
          onClick={() => {
            actions.setVariety(v.id);
            onPick?.(v.id);
          }}
        >
          <span className="variety-flag">{v.flag}</span>
          <span className="variety-name">{v.name}</span>
          <span className="variety-native" dir="rtl" lang="ar">
            {v.native}
          </span>
          <span className="variety-region">{v.region}</span>
        </button>
      ))}
    </div>
  );
}

/** Rendu d'un texte d'explication : lignes « - » en liste. */
export function RichText({ text }: { text: string }) {
  const blocks: JSX.Element[] = [];
  let list: string[] = [];
  const flush = () => {
    if (list.length) {
      blocks.push(
        <ul key={blocks.length}>
          {list.map((l, i) => (
            <li key={i}>{withArabic(l)}</li>
          ))}
        </ul>,
      );
      list = [];
    }
  };
  for (const line of text.split('\n')) {
    if (line.startsWith('- ')) list.push(line.slice(2));
    else {
      flush();
      if (line.trim()) blocks.push(<p key={blocks.length}>{withArabic(line)}</p>);
    }
  }
  flush();
  return <div className="rich">{blocks}</div>;
}

/** Entoure les segments arabes d'un span RTL plus grand. */
function withArabic(s: string) {
  const parts = s.split(/([؀-ۿ][؀-ۿً-ٟ\s،؟]*[؀-ۿً-ٟ])/);
  return parts.map((p, i) =>
    /[؀-ۿ]/.test(p) ? (
      <span key={i} className="ar-inline" dir="rtl" lang="ar">
        {p}
      </span>
    ) : (
      p
    ),
  );
}
