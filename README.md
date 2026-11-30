# Arabi — Cours d'arabe littéraire et dialectal (A1 → C2)

Application web (PWA installable) pour apprendre :

| Variété | Référence |
|---|---|
| 📖 Arabe littéraire (MSA / fuṣḥā) | Progression CECRL, alignée sur les programmes de langues vivantes de l'Éducation nationale (cycles 3‑4, lycée, LLCER) |
| 🇩🇿 Darja algérienne | Alger |
| 🇲🇦 Darija marocaine | Casablanca / Rabat |
| 🇹🇳 Derja tunisienne | Tunis |
| 🇱🇧 Libanais (levantin) | Beyrouth |
| 🇸🇦 Saoudien / Golfe | Riyad, notes Golfe |
| 🇪🇬 Égyptien | Le Caire |

## Fonctionnalités

- **Parcours de 25 leçons sur 6 niveaux** (A1, A2, B1, B2, C1, C2/natif), chacune avec :
  vocabulaire, dialogue, grammaire propre à la variété (+ rappel du point en arabe littéraire),
  texte de lecture (B1+), note culturelle et exercices.
- **Contenu parallèle** : chaque expression existe dans les 7 variétés → bouton 🌍 pour comparer.
- **Cours audio guidé** généré pour chaque leçon : écoute lente → silence de répétition →
  confirmation, écoute du dialogue, répétition réplique par réplique, puis rappel actif.
  Narration en français, voix arabe du pays choisie automatiquement.
- **Prononciation** : enregistrement micro pour se réécouter, et vérification par reconnaissance
  vocale dans le dialecte (Chrome / Edge).
- **Quiz auto-générés** (FR→AR, AR→FR, compréhension orale, remise en ordre, grammaire),
  **examen de fin de niveau** et **test de positionnement**.
- **Révisions espacées** (SM‑2) du vocabulaire de chaque leçon consultée.
- **Alphabet** : 28 lettres, formes liées, lettres solaires/lunaires, voyelles, mini-jeu.
- Progression locale (XP, série de jours, objectif quotidien), export/import JSON, mode sombre, hors-ligne.

## L'audio

Les voix sont produites par la synthèse vocale de l'appareil (Web Speech API). La qualité dépend
des voix installées : **Microsoft Edge** fournit des voix neuronales pour ar‑DZ, ar‑MA, ar‑TN,
ar‑LB, ar‑SA et ar‑EG. Si aucune voix du pays n'existe, l'app utilise une voix arabe générique et
l'indique ; l'utilisateur peut imposer une voix par variété dans **Réglages**.

## Démarrer

```bash
npm install
npm run dev        # serveur de développement
npm test           # tests (contenu, quiz, SRS, normalisation de l'arabe)
npm run build      # build statique dans dist/ (déployable tel quel, routage par hash)
```

## Architecture

```
src/
  content/            # données pédagogiques (aucune dépendance UI)
    types.ts          # modèle : Lesson, Entry (forme par variété), GrammarPoint, Exercise…
    helpers.ts        # e('fr', { msa: 'عربي|tr', dial: …, ma: … }) : notation compacte
    varieties.ts      # 7 variétés + 6 niveaux (CECRL, repères officiels, grammaire MSA)
    alphabet.ts       # lettres, signes, guide de transcription
    a1.ts … c2.ts     # leçons par niveau
    content.test.ts   # garantit que chaque entrée existe dans les 7 variétés
  lib/
    tts.ts            # choix de voix par dialecte, lecture, pauses annulables
    speech.ts         # reconnaissance vocale + enregistrement micro
    quiz.ts           # générateurs de quiz / examen / test de niveau
    srs.ts            # répétition espacée
    arabic.ts         # normalisation (voyelles, alifs…), similarité
    store.ts          # état persistant (localStorage) + hook useStore
  components/         # Ar, PlayButton, Pronounce, EntryCard, CompareTable, QuizRunner…
  pages/              # Accueil, Parcours, Leçon, Cours audio, Quiz, Alphabet, Révisions…
```

### Ajouter une leçon

Créez un objet `Lesson` dans le fichier du niveau (`src/content/b1.ts`…). Chaque entrée s'écrit :

```ts
e('Merci', { msa: 'شُكْرًا|chukran', dz: 'صحّيت|SaHHît', ma: 'شكرا|choukran',
             tn: 'يعيشك|y3aychek', lb: 'مرسي|merci', sa: 'مشكور|machkûr', eg: 'شكرا|chukran' })
```

`dial` s'applique à tous les dialectes, `all` à toutes les variétés. `npm test` vérifie que rien ne manque.

### Transcription

`7` ح · `3` ع · `kh` خ · `gh` غ · `ch` ش · `q` ق · `'` ء · `th`/`dh` ث/ذ ·
`S D T Z` emphatiques · `â î û` voyelles longues · `ê ô` voyelles longues dialectales.

## Avertissement

Les dialectes n'ont pas de norme écrite et varient fortement d'une ville à l'autre ; les formes
proposées suivent l'usage courant de la ville de référence et gagnent à être confirmées auprès de
locuteurs natifs. L'application s'inspire des référentiels officiels (CECRL, programmes de
l'Éducation nationale) sans être un document officiel.
