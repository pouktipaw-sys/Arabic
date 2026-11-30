// Utilitaires de normalisation de l'arabe (comparaison tolérante).

const DIACRITICS = /[ً-ٰٟۖ-ۭـ]/g;

export function stripDiacritics(s: string) {
  return s.replace(DIACRITICS, '');
}

/** Normalisation forte : sans voyelles, alifs unifiés, ta marbuta → ha, ya final, ponctuation retirée. */
export function normalizeArabic(s: string) {
  return stripDiacritics(s)
    .replace(/[إأآٱ]/g, 'ا')
    .replace(/ى/g, 'ي')
    .replace(/ة/g, 'ه')
    .replace(/ؤ/g, 'و')
    .replace(/ئ/g, 'ي')
    .replace(/[؟?!.,،؛:…«»"()\-/]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function levenshtein(a: string, b: string) {
  const m = a.length;
  const n = b.length;
  if (!m) return n;
  if (!n) return m;
  let prev = Array.from({ length: n + 1 }, (_, i) => i);
  for (let i = 1; i <= m; i++) {
    const cur = [i];
    for (let j = 1; j <= n; j++) {
      cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    }
    prev = cur;
  }
  return prev[n];
}

/** Similarité 0..1 entre deux énoncés arabes. */
export function similarity(a: string, b: string) {
  const x = normalizeArabic(a).replace(/ /g, '');
  const y = normalizeArabic(b).replace(/ /g, '');
  if (!x && !y) return 1;
  return 1 - levenshtein(x, y) / Math.max(x.length, y.length);
}

/** Similarité pour une transcription latine (tolérante aux accents et majuscules). */
export function latinSimilarity(a: string, b: string) {
  const n = (s: string) =>
    s
      .toLowerCase()
      .normalize('NFD')
      .replace(/[̀-ͯ]/g, '')
      .replace(/[^a-z0-9']/g, '');
  const x = n(a);
  const y = n(b);
  if (!x && !y) return 1;
  return 1 - levenshtein(x, y) / Math.max(x.length, y.length);
}

/** Découpe une phrase en mots pour l'exercice de remise en ordre. */
export function tokenize(ar: string) {
  return ar
    .replace(/[؟?!.،,…]/g, '')
    .split(/\s+/)
    .filter(Boolean);
}
