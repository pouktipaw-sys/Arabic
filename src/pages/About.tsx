import { LESSONS, LEVELS, TRANSCRIPTION_GUIDE, VARIETIES } from '../content';

export default function About() {
  const vocabCount = LESSONS.reduce((n, l) => n + l.vocab.length + l.dialogue.length, 0);
  return (
    <div className="about">
      <h1>📚 Méthode et programme</h1>

      <section className="card">
        <h2>Contenu</h2>
        <p>
          {LESSONS.length} leçons réparties sur {LEVELS.length} niveaux, {vocabCount} expressions et répliques traduites dans{' '}
          {VARIETIES.length} variétés, soit plus de {vocabCount * VARIETIES.length} formes arabes avec transcription, chacune
          prononçable, comparable et révisable.
        </p>
      </section>

      <section className="card">
        <h2>Arabe littéraire et programmes officiels</h2>
        <p>
          La progression de l’arabe standard moderne suit le <strong>Cadre européen commun de référence pour les langues
          (CECRL)</strong>, sur lequel s’appuient les programmes de langues vivantes de l’Éducation nationale (cycles 3 et 4,
          lycée, spécialité LLCER). Les thèmes des niveaux B1 à C1 reprennent les axes culturels du lycée : <em>Vivre entre
          générations, Les univers professionnels, Le village, le quartier, la ville, Représentation de soi et rapport à
          autrui, Identités et échanges, Espace privé et espace public, Art et pouvoir, Citoyenneté et mondes virtuels,
          Innovations scientifiques et responsabilité…</em>
        </p>
        <p>
          La grammaire suit l’ordre classique des manuels : phrase nominale → conjugaison → iḍâfa → modes (subjonctif,
          apocopé) → kâna / inna → formes dérivées → passif, relatives, masdar → iʿrâb complet → balâgha et ʿarûḍ.
        </p>
        <p className="small muted">
          Cette application est un support d’apprentissage autonome : elle s’inspire des référentiels officiels mais n’est pas
          un document officiel et ne remplace pas un enseignant ni la consultation des textes publiés au Bulletin officiel.
        </p>
        <table className="table">
          <thead>
            <tr>
              <th>Niveau</th>
              <th>Repère</th>
            </tr>
          </thead>
          <tbody>
            {LEVELS.map((l) => (
              <tr key={l.id}>
                <td>
                  <strong>{l.id}</strong> {l.name}
                </td>
                <td>{l.official}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section className="card">
        <h2>Les dialectes</h2>
        <p>
          Les dialectes n’ont pas de norme écrite officielle : l’orthographe arabe proposée suit l’usage courant (réseaux
          sociaux, sous-titres), et chaque dialecte est décrit dans le parler d’une ville de référence. Les variations
          régionales sont importantes : n’hésitez pas à demander à des natifs comment ils disent les choses chez eux.
        </p>
        <ul>
          {VARIETIES.filter((v) => v.id !== 'msa').map((v) => (
            <li key={v.id}>
              {v.flag} <strong>{v.name}</strong> — {v.region}
            </li>
          ))}
        </ul>
      </section>

      <section className="card">
        <h2>L’audio</h2>
        <p>
          Les cours audio sont générés à la volée à partir de chaque leçon par la synthèse vocale de votre appareil : écoute
          lente, temps de répétition, confirmation, écoute du dialogue, puis rappel actif (vous dites la phrase avant
          d’entendre la réponse). La qualité dépend des voix installées : les voix neuronales de Microsoft Edge (Algérie,
          Maroc, Tunisie, Liban, Arabie saoudite, Égypte) donnent les meilleurs résultats pour les dialectes. Quand aucune
          voix du pays n’existe, une voix arabe générique est utilisée et l’application vous le signale.
        </p>
        <p>
          Le bouton 🎙 permet de s’enregistrer pour se réécouter, et — sous Chrome / Edge — de faire vérifier sa prononciation
          par la reconnaissance vocale dans le dialecte choisi.
        </p>
      </section>

      <section className="card">
        <h2>Transcription</h2>
        <table className="table">
          <tbody>
            {TRANSCRIPTION_GUIDE.map(([k, d]) => (
              <tr key={k}>
                <td>
                  <code>{k}</code>
                </td>
                <td>{d}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  );
}
