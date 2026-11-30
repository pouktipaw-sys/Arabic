// Synthèse vocale (Web Speech API) avec choix de voix par variété d'arabe.
import { varietyById } from '../content';
import type { VarietyId } from '../content';

export interface VoiceChoice {
  voice: SpeechSynthesisVoice | null;
  /** true si la voix correspond exactement au dialecte demandé (ex. ar-MA). */
  exact: boolean;
}

const synth: SpeechSynthesis | undefined =
  typeof window !== 'undefined' && 'speechSynthesis' in window ? window.speechSynthesis : undefined;

let voicesCache: SpeechSynthesisVoice[] = [];
const listeners = new Set<() => void>();

function refresh() {
  if (!synth) return;
  voicesCache = synth.getVoices();
  listeners.forEach((l) => l());
}
if (synth) {
  refresh();
  synth.addEventListener?.('voiceschanged', refresh);
}

export const ttsSupported = () => !!synth;
export const getVoices = () => voicesCache;
export function onVoicesChanged(fn: () => void) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

const norm = (l: string) => l.replace('_', '-').toLowerCase();

/** Classement : voix « naturelles » (Edge, Google) d'abord. */
function quality(v: SpeechSynthesisVoice) {
  const n = v.name.toLowerCase();
  if (n.includes('natural') || n.includes('neural') || n.includes('online')) return 3;
  if (n.includes('google')) return 2;
  if (n.includes('premium') || n.includes('enhanced')) return 2;
  return 1;
}

export const arabicVoices = () =>
  voicesCache.filter((v) => norm(v.lang).startsWith('ar')).sort((a, b) => quality(b) - quality(a));

export function pickVoice(variety: VarietyId, overrideURI?: string): VoiceChoice {
  if (overrideURI) {
    const v = voicesCache.find((x) => x.voiceURI === overrideURI);
    if (v) return { voice: v, exact: true };
  }
  const langs = varietyById(variety).tts;
  for (let i = 0; i < langs.length; i++) {
    const target = norm(langs[i]);
    const cands = voicesCache
      .filter((v) => norm(v.lang) === target || (target === 'ar' && norm(v.lang).startsWith('ar')))
      .sort((a, b) => quality(b) - quality(a));
    if (cands.length) return { voice: cands[0], exact: i === 0 };
  }
  const any = arabicVoices()[0];
  return { voice: any ?? null, exact: false };
}

export function pickFrenchVoice(): SpeechSynthesisVoice | null {
  const fr = voicesCache.filter((v) => norm(v.lang).startsWith('fr')).sort((a, b) => quality(b) - quality(a));
  return fr.find((v) => norm(v.lang) === 'fr-fr') ?? fr[0] ?? null;
}

export interface SpeakOptions {
  rate?: number;
  voice?: SpeechSynthesisVoice | null;
  lang?: string;
  signal?: AbortSignal;
}

/** Prononce un texte ; la promesse se résout à la fin (ou à l'annulation). */
export function speak(text: string, opts: SpeakOptions = {}): Promise<void> {
  return new Promise((resolve) => {
    if (!synth || !text.trim()) return resolve();
    if (opts.signal?.aborted) return resolve();
    const u = new SpeechSynthesisUtterance(text);
    if (opts.voice) {
      u.voice = opts.voice;
      u.lang = opts.voice.lang;
    } else if (opts.lang) {
      u.lang = opts.lang;
    }
    u.rate = opts.rate ?? 1;
    let done = false;
    const finish = () => {
      if (done) return;
      done = true;
      clearInterval(keepAlive);
      resolve();
    };
    u.onend = finish;
    u.onerror = finish;
    opts.signal?.addEventListener('abort', () => {
      synth.cancel();
      finish();
    });
    // Contournement Chrome : la synthèse s'arrête parfois après ~15 s.
    const keepAlive = setInterval(() => {
      if (!synth.speaking) return;
      synth.pause();
      synth.resume();
    }, 10000);
    synth.speak(u);
  });
}

export function stopSpeaking() {
  synth?.cancel();
}

/** Retire la ponctuation et les « … » qui gênent la synthèse. */
export function cleanForSpeech(ar: string) {
  return ar.replace(/[…«»"]/g, ' ').replace(/\s*\/\s*/g, '، ').trim();
}

export function speakArabic(ar: string, variety: VarietyId, rate = 0.9, override?: string, signal?: AbortSignal) {
  const { voice } = pickVoice(variety, override);
  return speak(cleanForSpeech(ar), { voice, lang: varietyById(variety).tts[0], rate, signal });
}

export function speakFrench(fr: string, rate = 1, signal?: AbortSignal) {
  return speak(fr.replace(/[…]/g, ''), { voice: pickFrenchVoice(), lang: 'fr-FR', rate, signal });
}

export const wait = (ms: number, signal?: AbortSignal) =>
  new Promise<void>((resolve) => {
    if (signal?.aborted) return resolve();
    const t = setTimeout(resolve, ms);
    signal?.addEventListener('abort', () => {
      clearTimeout(t);
      resolve();
    });
  });
