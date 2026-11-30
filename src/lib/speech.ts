// Reconnaissance vocale (si disponible) et enregistrement micro.
import { varietyById } from '../content';
import type { VarietyId } from '../content';

/* eslint-disable @typescript-eslint/no-explicit-any */
const Recognition: any =
  typeof window !== 'undefined' ? (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition : undefined;

export const recognitionSupported = () => !!Recognition;

/** Écoute l'utilisateur et renvoie les transcriptions candidates. */
export function listen(variety: VarietyId, timeoutMs = 7000): Promise<string[]> {
  return new Promise((resolve, reject) => {
    if (!Recognition) return reject(new Error('Reconnaissance vocale non disponible dans ce navigateur.'));
    const r = new Recognition();
    r.lang = varietyById(variety).tts[0];
    r.interimResults = false;
    r.maxAlternatives = 5;
    let settled = false;
    const t = setTimeout(() => r.stop(), timeoutMs);
    r.onresult = (ev: any) => {
      const res = ev.results[0];
      const alts: string[] = [];
      for (let i = 0; i < res.length; i++) alts.push(res[i].transcript);
      settled = true;
      clearTimeout(t);
      resolve(alts);
    };
    r.onerror = (ev: any) => {
      if (settled) return;
      settled = true;
      clearTimeout(t);
      reject(new Error(ev.error === 'not-allowed' ? 'Accès au micro refusé.' : `Erreur : ${ev.error}`));
    };
    r.onend = () => {
      clearTimeout(t);
      if (!settled) resolve([]);
    };
    r.start();
  });
}

export const recorderSupported = () =>
  typeof navigator !== 'undefined' && !!navigator.mediaDevices?.getUserMedia && typeof MediaRecorder !== 'undefined';

export interface Recording {
  stop: () => Promise<string>;
}

/** Démarre un enregistrement ; stop() renvoie une URL blob lisible. */
export async function startRecording(): Promise<Recording> {
  const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
  const rec = new MediaRecorder(stream);
  const chunks: Blob[] = [];
  rec.ondataavailable = (e) => chunks.push(e.data);
  rec.start();
  return {
    stop: () =>
      new Promise((resolve) => {
        rec.onstop = () => {
          stream.getTracks().forEach((t) => t.stop());
          resolve(URL.createObjectURL(new Blob(chunks, { type: rec.mimeType })));
        };
        rec.stop();
      }),
  };
}
