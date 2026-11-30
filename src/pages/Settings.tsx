import { useRef, useState } from 'react';
import { useVoices, VarietyPicker } from '../components/common';
import { VARIETIES } from '../content';
import { recognitionSupported, recorderSupported } from '../lib/speech';
import { actions, getState, useStore } from '../lib/store';
import { arabicVoices, pickVoice, speakArabic, ttsSupported } from '../lib/tts';

const SAMPLE: Record<string, string> = {
  msa: 'مَرْحَبًا، كَيْفَ حَالُكَ؟',
  dz: 'صحّة، واش راك؟',
  ma: 'سلام، لاباس عليك؟',
  tn: 'عسلامة، شنية أحوالك؟',
  lb: 'مرحبا، كيفك؟',
  sa: 'هلا، كيف حالك؟',
  eg: 'أهلا، إزيك؟',
};

export default function Settings() {
  const settings = useStore((s) => s.settings);
  useVoices();
  const voices = arabicVoices();
  const fileRef = useRef<HTMLInputElement>(null);
  const [msg, setMsg] = useState<string | null>(null);

  return (
    <div className="settings">
      <h1>⚙️ Réglages</h1>

      <section className="card">
        <h2>Variété étudiée</h2>
        <VarietyPicker />
      </section>

      <section className="card">
        <h2>Affichage</h2>
        <label className="check">
          <input type="checkbox" checked={settings.showTr} onChange={(e) => actions.updateSettings({ showTr: e.target.checked })} />
          Afficher la transcription latine
        </label>
        <label className="check">
          <input type="checkbox" checked={settings.showVowels} onChange={(e) => actions.updateSettings({ showVowels: e.target.checked })} />
          Afficher les voyelles (ḥarakât) en arabe littéraire
        </label>
        <label>
          Objectif quotidien (XP){' '}
          <select value={settings.dailyGoal} onChange={(e) => actions.updateSettings({ dailyGoal: Number(e.target.value) })}>
            {[10, 20, 30, 50, 80].map((g) => (
              <option key={g}>{g}</option>
            ))}
          </select>
        </label>
      </section>

      <section className="card">
        <h2>Audio</h2>
        {!ttsSupported() && <p className="banner warn">Synthèse vocale non disponible dans ce navigateur.</p>}
        <label>
          Vitesse de la voix arabe : ×{settings.rate}
          <input type="range" min={0.5} max={1.2} step={0.05} value={settings.rate} onChange={(e) => actions.updateSettings({ rate: Number(e.target.value) })} />
        </label>
        <p className="small muted">
          {voices.length} voix arabe(s) détectée(s). Le meilleur choix est fait automatiquement (voix du pays si elle existe) ;
          vous pouvez l’imposer ci-dessous. Astuce : Microsoft Edge fournit des voix neuronales pour ar-DZ, ar-MA, ar-TN, ar-LB,
          ar-SA et ar-EG.
        </p>
        <table className="table">
          <tbody>
            {VARIETIES.map((v) => {
              const auto = pickVoice(v.id);
              return (
                <tr key={v.id}>
                  <td>
                    {v.flag} {v.name}
                  </td>
                  <td>
                    <select value={settings.voices[v.id] ?? ''} onChange={(e) => actions.setVoice(v.id, e.target.value || undefined)}>
                      <option value="">Auto ({auto.voice ? `${auto.voice.name}${auto.exact ? '' : ' — approchant'}` : 'aucune'})</option>
                      {voices.map((vo) => (
                        <option key={vo.voiceURI} value={vo.voiceURI}>
                          {vo.name} ({vo.lang})
                        </option>
                      ))}
                    </select>
                  </td>
                  <td>
                    <button className="icon-btn" onClick={() => speakArabic(SAMPLE[v.id], v.id, settings.rate, settings.voices[v.id])}>
                      🔊
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
        <p className="small muted">
          Micro : {recorderSupported() ? 'enregistrement disponible' : 'indisponible'} · Vérification de prononciation :{' '}
          {recognitionSupported() ? 'disponible' : 'indisponible (essayez Chrome ou Edge)'}
        </p>
      </section>

      <section className="card">
        <h2>Progression</h2>
        <p className="small muted">Votre progression est enregistrée sur cet appareil. Exportez-la pour la sauvegarder ou la transférer.</p>
        <div className="row">
          <button
            className="btn"
            onClick={() => {
              const blob = new Blob([JSON.stringify(getState(), null, 2)], { type: 'application/json' });
              const a = document.createElement('a');
              a.href = URL.createObjectURL(blob);
              a.download = `arabi-progression-${new Date().toISOString().slice(0, 10)}.json`;
              a.click();
              URL.revokeObjectURL(a.href);
            }}
          >
            ⬇ Exporter
          </button>
          <button className="btn" onClick={() => fileRef.current?.click()}>
            ⬆ Importer
          </button>
          <input
            ref={fileRef}
            type="file"
            accept="application/json"
            hidden
            onChange={async (e) => {
              const f = e.target.files?.[0];
              if (!f) return;
              try {
                actions.importJson(await f.text());
                setMsg('Progression importée.');
              } catch (err) {
                setMsg(`Import impossible : ${(err as Error).message}`);
              }
            }}
          />
          <button
            className="btn danger"
            onClick={() => {
              if (confirm('Effacer toute votre progression ? Cette action est irréversible.')) actions.reset();
            }}
          >
            Réinitialiser
          </button>
        </div>
        {msg && <p>{msg}</p>}
      </section>
    </div>
  );
}
