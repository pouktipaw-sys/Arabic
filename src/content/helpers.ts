import type { DialogueLine, Entry, Form, VarietyId } from './types';

export const VARIETY_IDS: VarietyId[] = ['msa', 'dz', 'ma', 'tn', 'lb', 'sa', 'eg'];

type Compact = Partial<Record<VarietyId | 'all' | 'dial', string>>;

function parse(s: string): Form {
  const i = s.lastIndexOf('|');
  if (i < 0) throw new Error(`Forme invalide (attendu "arabe|transcription") : ${s}`);
  return { ar: s.slice(0, i).trim(), tr: s.slice(i + 1).trim() };
}

/**
 * Construit une entrée parallèle à partir d'une notation compacte :
 *   e('Bonjour', { all: 'صباح الخير|SbaH l-khir', msa: 'صَبَاحُ الخَيْرِ|SabâH al-khayr' })
 * `all` s'applique à toutes les variétés, `dial` à tous les dialectes (hors msa),
 * puis les clés spécifiques écrasent.
 */
export function e(fr: string, c: Compact): Entry {
  const f: Entry['f'] = {};
  for (const v of VARIETY_IDS) {
    const src = c[v] ?? (v !== 'msa' ? c.dial : undefined) ?? c.all;
    if (src) f[v] = parse(src);
  }
  return { fr, f };
}

export const A = (x: Entry): DialogueLine => ({ who: 'A', e: x });
export const B = (x: Entry): DialogueLine => ({ who: 'B', e: x });
