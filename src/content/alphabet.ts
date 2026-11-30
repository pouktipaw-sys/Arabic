export interface Letter {
  ar: string;
  name: string;
  nameAr: string;
  tr: string;
  sound: string;
  /** isolée, initiale, médiane, finale */
  forms: [string, string, string, string];
  /** Lettre qui ne se lie pas à la suivante. */
  nonJoining?: boolean;
  sun?: boolean;
  example: { ar: string; tr: string; fr: string };
  dialectNote?: string;
}

const T = 'ـ'; // tatwīl (kashida) pour montrer les formes liées
const f = (l: string, nonJoining = false): [string, string, string, string] =>
  nonJoining ? [l, l, T + l, T + l] : [l, l + T, T + l + T, T + l];

export const ALPHABET: Letter[] = [
  { ar: 'ا', name: 'alif', nameAr: 'أَلِف', tr: 'â / \'', sound: 'Support de la hamza ou « a » long', forms: f('ا', true), nonJoining: true, example: { ar: 'أَب', tr: 'ab', fr: 'père' } },
  { ar: 'ب', name: 'bâ\'', nameAr: 'بَاء', tr: 'b', sound: '« b » français', forms: f('ب'), example: { ar: 'بَيْت', tr: 'bayt', fr: 'maison' } },
  { ar: 'ت', name: 'tâ\'', nameAr: 'تَاء', tr: 't', sound: '« t » français', forms: f('ت'), sun: true, example: { ar: 'تَمْر', tr: 'tamr', fr: 'dattes' } },
  { ar: 'ث', name: 'thâ\'', nameAr: 'ثَاء', tr: 'th', sound: '« th » anglais de think', forms: f('ث'), sun: true, example: { ar: 'ثَلَاثَة', tr: 'thalâtha', fr: 'trois' }, dialectNote: 'Souvent prononcé « t » au Maghreb et en Égypte, « s » dans les mots savants au Levant/Égypte.' },
  { ar: 'ج', name: 'jîm', nameAr: 'جِيم', tr: 'j', sound: '« dj » ; « j » de jour au Levant et au Maghreb', forms: f('ج'), example: { ar: 'جَمِيل', tr: 'jamîl', fr: 'beau' }, dialectNote: 'Égypte : « g » dur (gamîl). Golfe : parfois « y ».' },
  { ar: 'ح', name: '7â\'', nameAr: 'حَاء', tr: '7', sound: '« h » expiré du fond de la gorge, sans raclement', forms: f('ح'), example: { ar: 'حُبّ', tr: '7ubb', fr: 'amour' } },
  { ar: 'خ', name: 'khâ\'', nameAr: 'خَاء', tr: 'kh', sound: '« j » espagnol / « ch » allemand de Bach', forms: f('خ'), example: { ar: 'خُبْز', tr: 'khubz', fr: 'pain' } },
  { ar: 'د', name: 'dâl', nameAr: 'دَال', tr: 'd', sound: '« d » français', forms: f('د', true), nonJoining: true, sun: true, example: { ar: 'دَار', tr: 'dâr', fr: 'maison' } },
  { ar: 'ذ', name: 'dhâl', nameAr: 'ذَال', tr: 'dh', sound: '« th » anglais de this', forms: f('ذ', true), nonJoining: true, sun: true, example: { ar: 'ذَهَب', tr: 'dhahab', fr: 'or' }, dialectNote: 'Souvent « d » en dialecte (dhahab → dhab/dahab).' },
  { ar: 'ر', name: 'râ\'', nameAr: 'رَاء', tr: 'r', sound: '« r » roulé', forms: f('ر', true), nonJoining: true, sun: true, example: { ar: 'رَجُل', tr: 'rajul', fr: 'homme' } },
  { ar: 'ز', name: 'zây', nameAr: 'زَاي', tr: 'z', sound: '« z » français', forms: f('ز', true), nonJoining: true, sun: true, example: { ar: 'زَيْت', tr: 'zayt', fr: 'huile' } },
  { ar: 'س', name: 'sîn', nameAr: 'سِين', tr: 's', sound: '« s » français', forms: f('س'), sun: true, example: { ar: 'سَمَك', tr: 'samak', fr: 'poisson' } },
  { ar: 'ش', name: 'chîn', nameAr: 'شِين', tr: 'ch', sound: '« ch » français', forms: f('ش'), sun: true, example: { ar: 'شَمْس', tr: 'chams', fr: 'soleil' } },
  { ar: 'ص', name: 'Sâd', nameAr: 'صَاد', tr: 'S', sound: '« s » emphatique, langue plaquée, voyelles assombries', forms: f('ص'), sun: true, example: { ar: 'صَدِيق', tr: 'Sadîq', fr: 'ami' } },
  { ar: 'ض', name: 'Dâd', nameAr: 'ضَاد', tr: 'D', sound: '« d » emphatique — la lettre emblème de l’arabe (« lughat al-Dâd »)', forms: f('ض'), sun: true, example: { ar: 'ضَيْف', tr: 'Dayf', fr: 'invité' } },
  { ar: 'ط', name: 'Tâ\'', nameAr: 'طَاء', tr: 'T', sound: '« t » emphatique', forms: f('ط'), sun: true, example: { ar: 'طَالِب', tr: 'Tâlib', fr: 'étudiant' } },
  { ar: 'ظ', name: 'Zâ\'', nameAr: 'ظَاء', tr: 'Z', sound: '« th » de this emphatique (souvent « z » emphatique en dialecte)', forms: f('ظ'), sun: true, example: { ar: 'ظُهْر', tr: 'Zuhr', fr: 'midi' } },
  { ar: 'ع', name: '3ayn', nameAr: 'عَيْن', tr: '3', sound: 'Constriction du pharynx, voisée — sans équivalent en français', forms: f('ع'), example: { ar: 'عَيْن', tr: '3ayn', fr: 'œil / source' } },
  { ar: 'غ', name: 'ghayn', nameAr: 'غَيْن', tr: 'gh', sound: '« r » grasseyé parisien', forms: f('غ'), example: { ar: 'غَدًا', tr: 'ghadan', fr: 'demain' } },
  { ar: 'ف', name: 'fâ\'', nameAr: 'فَاء', tr: 'f', sound: '« f » français', forms: f('ف'), example: { ar: 'فِيل', tr: 'fîl', fr: 'éléphant' } },
  { ar: 'ق', name: 'qâf', nameAr: 'قَاف', tr: 'q', sound: '« k » très profond (luette)', forms: f('ق'), example: { ar: 'قَلْب', tr: 'qalb', fr: 'cœur' }, dialectNote: 'Liban/Égypte : attaque glottale (\'alb). Golfe/Bédouin : « g » (galb). Maghreb : souvent « q », parfois « g ».' },
  { ar: 'ك', name: 'kâf', nameAr: 'كَاف', tr: 'k', sound: '« k » français', forms: f('ك'), example: { ar: 'كِتَاب', tr: 'kitâb', fr: 'livre' } },
  { ar: 'ل', name: 'lâm', nameAr: 'لَام', tr: 'l', sound: '« l » français', forms: f('ل'), sun: true, example: { ar: 'لَيْل', tr: 'layl', fr: 'nuit' } },
  { ar: 'م', name: 'mîm', nameAr: 'مِيم', tr: 'm', sound: '« m » français', forms: f('م'), example: { ar: 'مَاء', tr: 'mâ\'', fr: 'eau' } },
  { ar: 'ن', name: 'nûn', nameAr: 'نُون', tr: 'n', sound: '« n » français', forms: f('ن'), sun: true, example: { ar: 'نُور', tr: 'nûr', fr: 'lumière' } },
  { ar: 'ه', name: 'hâ\'', nameAr: 'هَاء', tr: 'h', sound: '« h » expiré anglais (hello)', forms: ['ه', 'هـ', 'ـهـ', 'ـه'], example: { ar: 'هِلَال', tr: 'hilâl', fr: 'croissant de lune' } },
  { ar: 'و', name: 'wâw', nameAr: 'وَاو', tr: 'w / û', sound: '« w » ou « ou » long', forms: f('و', true), nonJoining: true, example: { ar: 'وَرْدَة', tr: 'warda', fr: 'rose' } },
  { ar: 'ي', name: 'yâ\'', nameAr: 'يَاء', tr: 'y / î', sound: '« y » ou « i » long', forms: f('ي'), example: { ar: 'يَد', tr: 'yad', fr: 'main' } },
];

export const DIACRITICS = [
  { mark: 'بَ', name: 'fat7a', tr: 'a', desc: 'Petit trait au-dessus : voyelle brève « a ».' },
  { mark: 'بِ', name: 'kasra', tr: 'i', desc: 'Petit trait en dessous : voyelle brève « i ».' },
  { mark: 'بُ', name: 'Damma', tr: 'u', desc: 'Petit wâw au-dessus : voyelle brève « ou ».' },
  { mark: 'بْ', name: 'sukûn', tr: '∅', desc: 'Petit cercle : absence de voyelle.' },
  { mark: 'بّ', name: 'chadda', tr: 'bb', desc: 'Consonne redoublée (géminée).' },
  { mark: 'بٌ', name: 'tanwîn', tr: 'un / an / in', desc: 'Nunation : marque de l’indéfini en arabe littéraire (kitâbun = un livre).' },
  { mark: 'ة', name: 'tâ\' marbûTa', tr: 'a / at', desc: 'Marque usuelle du féminin, prononcée « a » en pause, « at » en liaison.' },
  { mark: 'ى', name: 'alif maqSûra', tr: 'â', desc: 'Alif final écrit comme un yâ\' sans points (ma3nâ = sens).' },
  { mark: 'ء', name: 'hamza', tr: '\'', desc: 'Coup de glotte, porté par alif, wâw, yâ\' ou seul.' },
];

export const TRANSCRIPTION_GUIDE: Array<[string, string]> = [
  ['7', 'ح — h expiré de la gorge'],
  ['3', 'ع — constriction pharyngale'],
  ['kh', 'خ — jota espagnole'],
  ['gh', 'غ — r grasseyé'],
  ['ch', 'ش — ch français'],
  ['q', 'ق — k profond'],
  ['\'', 'ء — coup de glotte'],
  ['th / dh', 'ث / ذ — th anglais'],
  ['S D T Z', 'ص ض ط ظ — consonnes emphatiques'],
  ['â î û', 'voyelles longues (u se prononce « ou »)'],
  ['ê ô', 'voyelles longues e / o des dialectes'],
];
