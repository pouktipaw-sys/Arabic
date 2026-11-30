import type { Level, Variety, VarietyId } from './types';

export const VARIETIES: Variety[] = [
  {
    id: 'msa',
    name: 'Arabe littéraire (MSA)',
    native: 'العربية الفصحى',
    flag: '📖',
    region: 'Monde arabe — presse, école, littérature, administration',
    tts: ['ar-SA', 'ar-XA', 'ar-EG', 'ar'],
    description:
      "L'arabe standard moderne (fuṣḥā) : langue écrite commune aux 22 pays arabes, des médias, de l'enseignement et de la littérature. Progression alignée sur le CECRL et les programmes officiels de langues vivantes (Éducation nationale).",
    features: [
      'Voyelles brèves notées par les signes diacritiques (ḥarakāt) dans les manuels',
      'Déclinaison casuelle (iʿrāb) : nominatif -u, accusatif -a, génitif -i',
      'Duel et pluriels « brisés »',
      'Système verbal à racines trilitères et formes dérivées (I à X)',
    ],
  },
  {
    id: 'dz',
    name: 'Darja algérienne',
    native: 'الدارجة الجزائرية',
    flag: '🇩🇿',
    region: 'Algérie — référence : Alger',
    tts: ['ar-DZ', 'ar-MA', 'ar-TN', 'ar'],
    description:
      "Le parler algérien, base arabe avec substrat amazigh et nombreux emprunts au français, à l'espagnol et au turc. Variations régionales fortes (Alger, Oran, Constantine…) : ce cours prend Alger comme référence.",
    features: [
      'Préfixe n- pour « je » au présent (nakteb = j’écris) et n-…-u pour « nous »',
      'Négation encadrante ma … ch (ma fhamtch = je n’ai pas compris)',
      'Interrogatifs : wach (quoi), win (où), kifach (comment), waqtach (quand)',
      'Copule « rani / rak / rah » (je suis / tu es / il est)',
    ],
  },
  {
    id: 'ma',
    name: 'Darija marocaine',
    native: 'الدارجة المغربية',
    flag: '🇲🇦',
    region: 'Maroc — référence : Casablanca / Rabat',
    tts: ['ar-MA', 'ar-DZ', 'ar-TN', 'ar'],
    description:
      "La darija marocaine, très riche en mots amazighs, français et espagnols, avec une forte chute des voyelles brèves. Référence : parler urbain de l'axe Casablanca–Rabat.",
    features: [
      'Chute des voyelles brèves (ktbt = j’ai écrit)',
      'Préfixe n- pour « je » au présent, ka-/ta- pour l’habitude (kanakul = je mange)',
      'Futur avec ghadi / gha (ghadi nmchi = je vais aller)',
      'Négation ma … ch ; « chnu » = quoi, « fin » = où, « kifach » = comment',
    ],
  },
  {
    id: 'tn',
    name: 'Derja tunisienne',
    native: 'الدارجة التونسية',
    flag: '🇹🇳',
    region: 'Tunisie — référence : Tunis',
    tts: ['ar-TN', 'ar-DZ', 'ar-MA', 'ar'],
    description:
      "Le parler tunisien (tounsi), proche de l'algérien de l'Est, avec des emprunts italiens, turcs et français. Référence : parler de Tunis.",
    features: [
      'Pronom « enti » pour tu (masculin et féminin à Tunis)',
      'Futur avec bech (bech nemchi = je vais aller)',
      'Interrogatifs : chnuwa (quoi), win (où), kifech (comment), waqtech (quand)',
      'Négation ma … ch ; « barcha » = beaucoup',
    ],
  },
  {
    id: 'lb',
    name: 'Libanais (levantin)',
    native: 'اللهجة اللبنانية',
    flag: '🇱🇧',
    region: 'Liban — référence : Beyrouth',
    tts: ['ar-LB', 'ar-SY', 'ar-JO', 'ar'],
    description:
      "Le parler libanais, branche du levantin (Liban, Syrie, Jordanie, Palestine). Très présent dans la chanson et les séries, avec beaucoup de français et d'anglais dans l'usage urbain.",
    features: [
      'Préfixe b- pour le présent (bektob = j’écris)',
      'Futur avec ra7 (ra7 rû7 = je vais aller)',
      'Interrogatifs : chou (quoi), wein (où), kif (comment), emta (quand)',
      'Le qāf se prononce souvent comme une attaque glottale : ʾalb (cœur)',
    ],
  },
  {
    id: 'sa',
    name: 'Saoudien / Golfe',
    native: 'اللهجة السعودية والخليجية',
    flag: '🇸🇦',
    region: 'Arabie saoudite (Najd/Riyad) avec notes Golfe',
    tts: ['ar-SA', 'ar-AE', 'ar-KW', 'ar-QA', 'ar'],
    description:
      "Les parlers de la péninsule arabique, proches du littéraire par le lexique. Référence : saoudien de Riyad (najdi urbain), avec mentions des usages du Golfe (Koweït, Émirats, Qatar).",
    features: [
      'Le qāf souvent prononcé « g » (galb = cœur), le kāf parfois « ch » au féminin',
      'Interrogatifs : wesh (quoi), wein (où), kēf (comment), mita (quand)',
      'Futur avec bâ- / bi- (barû7 = je vais aller) ou ra7',
      'Présent sans préfixe ou avec ga‘ed / ga‘da (progressif)',
    ],
  },
  {
    id: 'eg',
    name: 'Égyptien',
    native: 'اللهجة المصرية',
    flag: '🇪🇬',
    region: 'Égypte — référence : Le Caire',
    tts: ['ar-EG', 'ar-SA', 'ar'],
    description:
      "L'égyptien cairote, le dialecte le plus compris du monde arabe grâce au cinéma et aux séries. Le jīm se prononce « g » et le qāf comme une attaque glottale.",
    features: [
      'ج se prononce « g » (gamīl = beau)',
      'Préfixe b- pour le présent (baktib = j’écris), 7a- ou ha- pour le futur',
      'Interrogatifs placés en fin : ismak eh? (ton nom c’est quoi ?)',
      'Négation ma … ch (ma ba7ebbech = je n’aime pas)',
    ],
  },
];

export const varietyById = (id: VarietyId): Variety => VARIETIES.find((v) => v.id === id)!;

export const LEVELS: Level[] = [
  {
    id: 'A1',
    name: 'Découverte',
    cefr: 'Utilisateur élémentaire — introductif',
    official:
      'CECRL A1 · Fin de cycle 3 / début cycle 4 (programmes de langues vivantes, Éducation nationale)',
    goals: [
      'Se présenter et présenter quelqu’un',
      'Poser des questions simples et y répondre',
      'Compter, donner son âge, parler de sa famille',
      'Lire et écrire l’alphabet arabe',
    ],
    msaGrammar: [
      'Alphabet, voyelles brèves, sukūn, shadda, tanwīn',
      "Article al- et lettres solaires / lunaires",
      'Pronoms personnels isolés',
      'Phrase nominale (mubtada’ + khabar)',
      'Masculin / féminin (tā’ marbūṭa)',
      'Démonstratifs hādhā / hādhihi',
      'Pronoms suffixes de possession',
    ],
  },
  {
    id: 'A2',
    name: 'Survie',
    cefr: 'Utilisateur élémentaire — intermédiaire',
    official: 'CECRL A2 · Niveau attendu en fin de cycle 4 (LV2) — programmes de collège',
    goals: [
      'Décrire son quotidien et son environnement',
      'Faire des achats, demander un prix, négocier',
      'Raconter un événement passé simple',
      'Se débrouiller en voyage',
    ],
    msaGrammar: [
      'Conjugaison du passé (māḍī) et du présent (muḍāri‘)',
      'Annexion (iḍāfa)',
      'Nombres 1–100 et accord du nom compté',
      'Duel et pluriel sain',
      'Négation : lā, mā, laysa',
      'Prépositions et pronoms suffixes',
    ],
  },
  {
    id: 'B1',
    name: 'Seuil',
    cefr: 'Utilisateur indépendant — seuil',
    official:
      'CECRL B1 · Seconde / Première (axes du programme de lycée : univers professionnels, le village le quartier la ville…)',
    goals: [
      'Parler de son travail, de ses études et de ses projets',
      'Exprimer une opinion et la justifier',
      'Comprendre l’essentiel d’un texte ou d’une conversation courante',
    ],
    msaGrammar: [
      'Futur (sa-, sawfa) et négation lan / lam',
      'Subjonctif (manṣūb) et apocopé (majzūm)',
      'Kāna et ses sœurs, inna et ses sœurs',
      'Pluriels brisés courants',
      'Formes verbales dérivées II à X (reconnaissance)',
      'Phrase verbale vs phrase nominale',
    ],
  },
  {
    id: 'B2',
    name: 'Avancé',
    cefr: 'Utilisateur indépendant — avancé',
    official:
      'CECRL B2 · Terminale (axes : citoyenneté et mondes virtuels, innovations scientifiques et responsabilité…) ',
    goals: [
      'Argumenter, débattre, nuancer',
      'Comprendre la presse et les médias',
      'S’exprimer avec aisance sur des sujets de société',
    ],
    msaGrammar: [
      'Voix passive (majhūl)',
      'Relatives (alladhī, allatī…) ',
      'Masdar et participes actif / passif',
      'Système conditionnel : in, idhā, law',
      'Ḥāl (complément d’état) et tamyīz',
      'Connecteurs logiques du discours argumentatif',
    ],
  },
  {
    id: 'C1',
    name: 'Autonome',
    cefr: 'Utilisateur expérimenté — autonome',
    official: 'CECRL C1 · Spécialité LLCER arabe (cycle terminal) / début du supérieur',
    goals: [
      'Comprendre des textes longs et exigeants, y compris implicites',
      'S’exprimer spontanément et couramment',
      'Maîtriser les expressions idiomatiques et le changement de registre',
    ],
    msaGrammar: [
      'Iʿrāb complet et analyse grammaticale',
      'Diptotes (mamnū‘ min al-ṣarf)',
      'Maf‘ūl muṭlaq, maf‘ūl li-ajlih, istithnā’',
      'Style journalistique et administratif',
      'Introduction à la rhétorique (balāgha)',
    ],
  },
  {
    id: 'C2',
    name: 'Maîtrise / Natif',
    cefr: 'Utilisateur expérimenté — maîtrise',
    official: 'CECRL C2 · Niveau licence / master, quasi-natif',
    goals: [
      'Comprendre sans effort tout ce qui est lu ou entendu',
      'Saisir l’humour, l’ironie, l’argot et les références culturelles',
      'Lire la poésie et la prose classiques',
    ],
    msaGrammar: [
      'Balāgha : tashbīh, isti‘āra, kinâya, saj‘',
      'Métrique classique (‘arūḍ) : notions',
      'Langue coranique et classique : particularités',
      'Stylistique et traduction',
    ],
  },
];

export const levelById = (id: string): Level | undefined => LEVELS.find((l) => l.id === id);
