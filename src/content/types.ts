// Modèle de données du contenu pédagogique.

export type VarietyId = 'msa' | 'dz' | 'ma' | 'tn' | 'lb' | 'sa' | 'eg';
export type LevelId = 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2';

/** Une forme dans une variété : écriture arabe + transcription latine. */
export interface Form {
  ar: string;
  tr: string;
}

/** Une entrée parallèle : une même idée exprimée dans chaque variété. */
export interface Entry {
  fr: string;
  f: Partial<Record<VarietyId, Form>>;
}

export interface DialogueLine {
  who: 'A' | 'B';
  e: Entry;
}

export interface GrammarPoint {
  title: string;
  /** Explication en français. Les lignes commençant par "- " deviennent des puces. */
  body: string;
  examples?: Entry[];
}

export interface Exercise {
  /** Si défini, l'exercice ne s'applique qu'à ces variétés. */
  only?: VarietyId[];
  q: string;
  choices: string[];
  answer: number;
  explain?: string;
}

export interface ReadingText {
  title: string;
  ar: string;
  tr?: string;
  fr: string;
}

export interface Lesson {
  id: string;
  level: LevelId;
  title: string;
  /** Axe / thème du programme officiel auquel la leçon se rattache. */
  axis?: string;
  objectives: string[];
  vocab: Entry[];
  dialogue: DialogueLine[];
  /** Points de grammaire par variété (msa = arabe littéraire). */
  grammar: Partial<Record<VarietyId, GrammarPoint[]>>;
  /** Textes de lecture (compréhension écrite), par variété. */
  texts?: Partial<Record<VarietyId, ReadingText>>;
  culture?: string;
  exercises?: Exercise[];
}

export interface Variety {
  id: VarietyId;
  name: string;
  native: string;
  flag: string;
  region: string;
  /** Codes BCP-47 pour la synthèse vocale, par ordre de préférence. */
  tts: string[];
  description: string;
  features: string[];
}

export interface Level {
  id: LevelId;
  name: string;
  cefr: string;
  official: string;
  goals: string[];
  msaGrammar: string[];
}
