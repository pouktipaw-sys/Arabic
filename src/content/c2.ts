import { A, B, e } from './helpers';
import type { Lesson } from './types';

export const C2: Lesson[] = [
  {
    id: 'c2-argot',
    level: 'C2',
    title: 'Argot, humour et parler des jeunes',
    axis: 'Compétence sociolinguistique — niveau natif',
    objectives: ['Comprendre l’argot urbain actuel', 'Saisir l’humour et l’ironie', 'Adapter son registre (familier / neutre / soutenu)'],
    vocab: [
      e('Super ! / Génial !', { msa: 'رَائِعٌ!|râ\'i3!', dz: 'هايل! / ميات ميات!|hâyel! / myât myât!', ma: 'واعر! / نادي!|wâ3er! / nâDi!', tn: 'محلاه! / يعطيك الصحة!|ma7lêh!', lb: 'بتجنن!|btjannen!', sa: 'كفو! / خطير!|kafu! / khaTîr!', eg: 'جامد! / عظمة!|gâmed! / 3azama!' }),
      e('mon pote', { msa: 'صَدِيقِي|Sadîqî', dz: 'خويا / صاحبي|khûya / Sâ7bi', ma: 'صاحبي / خويا|Sâ7bi / khûya', tn: 'صاحبي / خويا|Sa7bi / khûya', lb: 'خيي / صاحبي|khayyi / Sâ7bi', sa: 'يا رجّال / يا خوي|yâ rajjâl / yâ khûy', eg: 'يا صاحبي / يا معلّم|yâ Sa7bi / yâ m3allem' }),
      e('Laisse tomber !', { msa: 'دَعْكَ مِنْ هَذَا!|da3ka min hâdhâ!', dz: 'خلّيها برك!|khallîha berk!', ma: 'خليها داكشي!|khallîha dâkchi!', tn: 'سيّب عليك!|sayyeb 3lîk!', lb: 'ولا يهمّك / خلص!|wala yhimmak / khalaS!', sa: 'خلاص انسى!|khalâS insa!', eg: 'سيبك منه!|sîbak mennu!' }),
      e('Je suis mort de rire', { msa: 'ضَحِكْتُ كَثِيرًا|Da7iktu kathîran', dz: 'مت بالضحك|mutt b eD-D7ak', ma: 'تقتلت بالضحك|tqettelt b D-D7ek', tn: 'متت بالضحك|mett b-eD-Do7k', lb: 'متت من الضحك|mett men eD-Da7k', sa: 'متّ ضحك|mitt Da7k', eg: 'موّتني من الضحك|mawwetni men eD-Da7k' }),
      e('Ça se fait pas ! / C’est la honte', { msa: 'هَذَا عَيْبٌ!|hâdhâ 3ayb!', dz: 'حشمة! / عيب!|7achma! / 3îb!', ma: 'حشومة!|7chûma!', tn: 'عيب!|3îb!', lb: 'عيب!|3ayb!', sa: 'عيب عليك!|3êb 3alêk!', eg: 'عيب كده!|3êb kida!' }),
      e('Il frime', { msa: 'يَتَبَاهَى|yatabâhâ', dz: 'يفوطي / يبالعي|yfûTi', ma: 'كيبوز|kaybûz', tn: 'يفوبي|yfoubi', lb: 'عم يعمل حالو|3am ya3mel 7âlo', sa: 'يتفلسف / يهايط|yhâyiT', eg: 'بيتمنظر|biyetmanZar' }),
      e('C’est n’importe quoi', { msa: 'هَذَا كَلَامٌ فَارِغٌ|hâdhâ kalâmun fârigh', dz: 'هدرة فارغة|hadra fârgha', ma: 'تخربيق|tkherbîq', tn: 'كلام فارغ|klêm fâregh', lb: 'حكي فاضي|7aki fâDi', sa: 'كلام فاضي|kalâm fâDi', eg: 'كلام فاضي / هبل|kalâm fâDi / habal' }),
      e('Je suis à sec (fauché)', { msa: 'لَيْسَ مَعِي مَالٌ|laysa ma3î mâl', dz: 'راني زوالي / ما عنديش ولا دورو|râni zawwâli', ma: 'مزلوط|mezlûT', tn: 'مفلّس|mfalles', lb: 'مفلّس|mfalles', sa: 'مطفّر|mTaffir', eg: 'مفلّس / على الحديدة|mfalles / 3al-7adîda' }),
    ],
    dialogue: [
      A(e('Tu viens ce soir ? Il y a un concert.', { msa: 'هَلْ سَتَأْتِي اللَّيْلَةَ؟ هُنَاكَ حَفْلَةٌ مُوسِيقِيَّةٌ.|hal sa-ta\'tî l-layla? hunâka Haflatun mûsîqiyya.', dz: 'تجي الليلة؟ كاين كونسير.|tji el-lîla? kâyen concert.', ma: 'غادي تجي الليلة؟ كاين واحد الكونسير.|ghâdi tji l-lîla? kâyen wâ7ed l-concert.', tn: 'تجي الليلة؟ فمّا كونسار.|tji el-lîla? famma concert.', lb: 'جايي الليلة؟ في حفلة.|jêyi el-lêleh? fî 7afleh.', sa: 'بتجي الليلة؟ فيه حفلة.|bitji al-lêla? fîh 7afla.', eg: 'جاي النهارده بالليل؟ فيه حفلة.|gay en-nahârda bel-lêl? fîh 7afla.' })),
      B(e('Laisse tomber, mon pote, je suis complètement fauché !', { msa: 'دَعْكَ مِنْ هَذَا يَا صَدِيقِي، لَيْسَ مَعِي أَيُّ مَالٍ!|da3ka min hâdhâ yâ Sadîqî, laysa ma3î ayyu mâl!', dz: 'خلّيها برك خويا، راني زوالي!|khallîha berk khûya, râni zawwâli!', ma: 'خليها داكشي أصاحبي، راني مزلوط!|khallîha dâkchi a Sâ7bi, râni mezlûT!', tn: 'سيّب عليك يا صاحبي، راني مفلّس!|sayyeb 3lîk ya Sa7bi, rânî mfalles!', lb: 'خلص خيي، أنا مفلّس!|khalaS khayyi, ana mfalles!', sa: 'خلاص يا رجّال، أنا مطفّر!|khalâS yâ rajjâl, ana mTaffir!', eg: 'سيبك يا صاحبي، أنا على الحديدة!|sîbak yâ Sa7bi, ana 3al-7adîda!' })),
    ],
    grammar: {
      msa: [
        {
          title: 'Registres de langue',
          body: "Un même sens se dit différemment selon le registre :\n- soutenu (fuṣḥā) : لَيْسَ مَعِي مَالٌ\n- médian (fuṣḥā parlée) : مَا عِنْدِي فُلُوس\n- dialectal familier : selon le pays (mezlûT, mfalles, 3al-7adîda…)\nAu niveau C2, l'enjeu n'est plus la grammaire mais le choix pertinent du registre : employer de la fuṣḥā soutenue entre amis est perçu comme comique ou distant.",
        },
      ],
      dz: [{ title: "L'argot algérois", body: "Beaucoup de verlan et de mots français arabisés : « zawwâli » (pauvre, de zwâl), « 7ittiste » (chômeur qui « tient le mur », de 7îT = mur), « m3allem » (le boss, le top)." }],
      ma: [{ title: "L'argot marocain", body: "« nâDi » (top), « wâ3er » (impressionnant), « mezlûT » (fauché), « tkherbîq » (n'importe quoi), « mchâ fîha » (il est fichu)." }],
      tn: [{ title: "L'argot tunisien", body: "« yesser » (très), « fadit » (j'en ai marre), « mfalles » (fauché), « 3abbi » (remplis = vas-y à fond)." }],
      lb: [{ title: "L'argot libanais", body: "« yalla bye », « ya ayné » (mes yeux = mon chéri), « 3an jadd? » (sérieux ?), « ma fî chi » (y a rien), « tfaDDalo »." }],
      sa: [{ title: "L'argot saoudien", body: "« kafu » (bravo, à la hauteur), « hiyâT » (frime), « Taggat » (ça a cliqué / j'ai compris), « wallah » partout." }],
      eg: [{ title: "L'argot égyptien", body: "« gâmed » (solide, top), « ya 3amm » (mec), « ezzayyak ya ba\'a » (alors, quoi de neuf), « fakk » (détends-toi), « mesh fâreqa » (ça m'est égal)." }],
    },
    culture: "L'humour arabe est très présent : « nukat » (blagues) sur les voisins (Égyptiens sur les Saïdis, Marocains sur les gens de Fès, Algériens sur les « Kabyles » ou les « Oranais »…), autodérision politique, jeux de mots. Le stand-up arabe explose aujourd'hui sur YouTube, majoritairement en dialecte.",
    exercises: [
      { only: ['ma'], q: '« wâ3er » en darija jeune signifie :', choices: ['difficile', 'impressionnant / top', 'fatigué', 'cher'], answer: 1 },
      { only: ['eg'], q: '« ana 3al-7adîda » signifie :', choices: ['Je suis en fer', 'Je suis fauché', 'Je suis à la gare', 'Je suis fort'], answer: 1 },
      { only: ['sa'], q: '« kafu! » exprime :', choices: ['la colère', 'l’admiration (bravo !)', 'la tristesse', 'la fatigue'], answer: 1 },
      { only: ['msa'], q: 'Parler en fuṣḥā soutenue entre amis proches est généralement perçu comme :', choices: ['parfaitement naturel', 'comique ou distant', 'obligatoire', 'impoli'], answer: 1 },
    ],
  },

  {
    id: 'c2-pragmatique',
    level: 'C2',
    title: 'Pragmatique : formules et savoir-vivre',
    axis: 'Compétence pragmatique — niveau natif',
    objectives: ['Employer les formules de circonstance', 'Présenter des condoléances, féliciter', 'Comprendre les sous-entendus et la politesse indirecte'],
    vocab: [
      e('Félicitations ! (naissance, réussite)', { msa: 'مَبْرُوكٌ! / أَلْفُ مَبْرُوكٍ!|mabrûk! / alf mabrûk!', dz: 'مبروك!|mabrûk!', ma: 'مبروك!|mabrûk!', tn: 'مبروك!|mabrûk!', lb: 'مبروك! / ألف مبروك!|mabrûk! / alf mabrûk!', sa: 'مبروك! / ألف مبروك!|mabrûk!', eg: 'مبروك! / ألف مبروك!|mabrûk!' }),
      e('Réponse : que Dieu te bénisse aussi', { msa: 'اللهُ يُبَارِكُ فِيكَ|allâhu yubâriku fîk', dz: 'الله يبارك فيك|allâh ybârek fîk', ma: 'الله يبارك فيك|llâh ybârek fîk', tn: 'الله يبارك فيك|allâh ybârek fîk', lb: 'الله يبارك فيك|allâh ybârik fîk', sa: 'الله يبارك فيك|allâh ybârik fîk', eg: 'الله يبارك فيك|allâh ybârek fîk' }),
      e('Condoléances (que Dieu ait son âme)', { msa: 'إِنَّا لِلَّهِ وَإِنَّا إِلَيْهِ رَاجِعُونَ / رَحِمَهُ اللهُ|innâ lillâhi wa innâ ilayhi râji3ûn / raHimahu llâh', dz: 'الله يرحمو / عظّم الله أجركم|allâh yer7mu / 3aZZam allâh ajrkum', ma: 'الله يرحمو / البركة فراسكم|llâh yr7mu / l-baraka f râskom', tn: 'الله يرحمو / البقاء لله|allâh yer7mu / el-baqâ lillâh', lb: 'الله يرحمو / الله يصبّركن|allâh yer7amo / allâh yeSabberkon', sa: 'عظّم الله أجركم / الله يرحمه|3aZZam allâh ajrakum', eg: 'البقاء لله / ربنا يرحمه|el-ba\'â lillâh / rabbena yer7amu' }),
      e('Bon appétit / merci pour le repas', { msa: 'بِالهَنَاءِ وَالشِّفَاءِ / سُفْرَةٌ دَائِمَةٌ|bi-l-hanâ\' wa ch-chifâ\' / sufra dâ\'ima', dz: 'صحّة / بالصحة|Sa77a / b eS-Sa77a', ma: 'بصحة / الله يخلف|bSa77a / llâh ykhlef', tn: 'بالشفا / يعيشك|bech-chfê', lb: 'صحتين / سفرة دايمة|Sa7tên / sufra dêymeh', sa: 'بالعافية / الله يديمها نعمة|bil-3âfya / allâh ydîmha ni3ma', eg: 'بالهنا والشفا / سفرة دايمة|bel-hana wech-chefa / sofra dayma' }),
      e('Que Dieu te protège du mauvais œil (compliment)', { msa: 'مَا شَاءَ اللهُ / تَبَارَكَ اللهُ|mâ châ\'a llâh / tabâraka llâh', dz: 'ما شاء الله / تبارك الله|mâchâllâh / tbârkallâh', ma: 'تبارك الله عليك|tbârkallâh 3lîk', tn: 'ما شاء الله / بسم الله عليك|mâchâllâh / bismillâh 3lîk', lb: 'ما شاء الله / الله يحميك|mâchâllâh / allâh y7mîk', sa: 'ما شاء الله تبارك الله|mâchâllâh tabârakallâh', eg: 'ما شاء الله / اسم الله عليك|mâchâllâh / ism allâh 3alêk' }),
      e('Non, non, je t’en prie (refus poli, insistance)', { msa: 'وَاللهِ لَا…|wallâhi lâ…', dz: 'والله ما…|wallâh ma…', ma: 'والله ما…|wallâh ma…', tn: 'والله ما…|wallâh ma…', lb: 'والله ما بصير|wallâh ma bSîr', sa: 'والله ما يصير|wallâh ma yiSîr', eg: 'والله ما يحصل|wallâhi ma ye7Sal' }),
      e('À ta santé (après un bain, un rasage, un vêtement neuf)', { msa: 'نَعِيمًا|na3îman', dz: 'بالصحة|b eS-Sa77a', ma: 'بصحتك|bSa77tek', tn: 'بالصحة|b eS-Sa77a', lb: 'نعيمًا|na3îman', sa: 'نعيمًا|na3îman', eg: 'نعيمًا|na3îman' }),
      e('Que Dieu te récompense (merci appuyé)', { msa: 'جَزَاكَ اللهُ خَيْرًا|jazâka llâhu khayran', dz: 'الله يجازيك / يعطيك الصحة|allâh yjâzîk', ma: 'الله يجازيك بخير|llâh yjâzîk bikhîr', tn: 'الله يجازيك|allâh yjêzîk', lb: 'الله يخلّيك / يسلمو|allâh ykhallîk / yislamo', sa: 'الله يعطيك العافية / جزاك الله خير|allâh ya3Tîk al-3âfya', eg: 'تسلم إيدك / ربنا يخليك|tislam îdak / rabbena ykhallîk' }),
    ],
    dialogue: [
      A(e('Le repas était délicieux, que Dieu garde votre table toujours garnie !', { msa: 'كَانَ الطَّعَامُ لَذِيذًا، سُفْرَةٌ دَائِمَةٌ!|kâna T-Ta3âmu ladhîdhan, sufratun dâ\'ima!', dz: 'الماكلة كانت بنينة، الله يخلف عليكم!|el-mâkla kânet bnîna, allâh ykhlef 3likum!', ma: 'الماكلة كانت بنينة، الله يخلف!|l-mâkla kânet bnîna, llâh ykhlef!', tn: 'الماكلة كانت بنينة، يعطيكم الصحة!|el-mêkla kênet bnîna, ya3Tîkom eS-Sa77a!', lb: 'الأكل كان كتير طيّب، سفرة دايمة!|el-akel kên ktîr Tayyeb, sufra dêymeh!', sa: 'الأكل لذيذ مرّة، الله يديمها نعمة!|al-akl ladhîdh marra, allâh ydîmha ni3ma!', eg: 'الأكل كان تحفة، تسلم إيدك!|el-akl kân to7fa, tislam îdek!' })),
      B(e('Bon appétit ! Encore un peu ?', { msa: 'بِالهَنَاءِ وَالشِّفَاءِ! أَتُرِيدُ المَزِيدَ؟|bi-l-hanâ\'i wa ch-chifâ\'! a-turîdu l-mazîd?', dz: 'بالصحة! زيد شوية؟|b eS-Sa77a! zîd chwiya?', ma: 'بصحتك! زيد شوية؟|bSa77tek! zîd chwiya?', tn: 'بالشفا! زيد شوية؟|bech-chfê! zîd chwayya?', lb: 'صحتين! بتاخد كمان شوي؟|Sa7tên! btêkhod kamân chway?', sa: 'بالعافية! تبي زيادة؟|bil-3âfya! tabi ziyâda?', eg: 'بالهنا والشفا! تاخد كمان؟|bel-hana wech-chefa! tâkhod kamân?' })),
      A(e('Non, je te jure, je n’en peux plus !', { msa: 'لَا وَاللهِ، شَبِعْتُ!|lâ wallâhi, chabi3tu!', dz: 'لا والله، شبعت!|lâ wallâh, chba3t!', ma: 'لا والله، شبعت!|lla wallâh, chba3t!', tn: 'لا والله، شبعت!|lê wallâh, chba3t!', lb: 'لا والله، شبعت!|la\' wallâh, chbe3t!', sa: 'لا والله، شبعت!|la wallâh, chibi3t!', eg: 'لأ والله، شبعت!|la\' wallâhi, chebe3t!' })),
    ],
    grammar: {
      msa: [
        {
          title: 'Les formules de circonstance (adab)',
          body: "Chaque situation sociale appelle une formule et une réponse figée :\n- مَبْرُوك → اللهُ يُبَارِكُ فِيكَ\n- نَعِيمًا → أَنْعَمَ اللهُ عَلَيْكَ\n- الحَمْدُ لِلَّهِ عَلَى السَّلَامَةِ (bon retour, heureux que tu sois sain et sauf) → اللهُ يُسَلِّمُكَ\n- Après un éternuement : الحَمْدُ لِلَّهِ → يَرْحَمُكَ اللهُ → يَهْدِيكُمُ اللهُ\nCes formules sont culturelles, utilisées par les arabophones de toutes confessions.",
        },
        {
          title: "L'insistance et le refus poli",
          body: "L'hospitalité impose d'insister plusieurs fois ; l'invité refuse d'abord par politesse. Un premier « non » n'est donc pas forcément définitif. Inversement, pour un refus réel, on répète fermement avec وَاللهِ et on remercie : وَاللهِ شَبِعْتُ، الحَمْدُ لِلَّهِ.",
        },
      ],
      dz: [{ title: 'Politesse algérienne', body: "« Sa77a » sert à tout : merci, bravo, bon appétit, à tes souhaits. « y3aychek » = merci (que Dieu te fasse vivre). « allâh ykhlef » remercie l'hôte." }],
      ma: [{ title: 'Politesse marocaine', body: "« llâh ykhlef » (que Dieu te le rende) après un repas, « tbârkallâh 3lîk » pour complimenter sans porter le mauvais œil, « 3afâk » / « llâh ykhallîk » pour demander." }],
      tn: [{ title: 'Politesse tunisienne', body: "« y3aychek » (merci), « bech-chfê » (bon appétit), « bismillâh 3lîk » pour protéger quelqu'un qu'on complimente." }],
      lb: [{ title: 'Politesse libanaise', body: "« yislamo » (merci, litt. « que [tes mains] soient préservées »), « ta\'burni » (enterre-moi = je t'adore, exprime l'affection extrême), « tikram 3aynak » (avec plaisir)." }],
      sa: [{ title: 'Politesse saoudienne', body: "« ya3Tîk al-3âfya » (que Dieu te donne la santé, salutation du travailleur), « abchir » (je m'en occupe, compte sur moi), « Tal 3umrak » (que ta vie soit longue, à un supérieur)." }],
      eg: [{ title: 'Politesse égyptienne', body: "« tislam îdak » (bénies soient tes mains), « ya fandem » (monsieur/madame), « 3ala rasi » (sur ma tête = avec plaisir)." }],
    },
    culture: "Le « mauvais œil » (al-3ayn) est une croyance très répandue : on évite de complimenter un enfant, une maison ou une réussite sans ajouter « mâ châ\'a llâh » ou « tabâraka llâh ». La main de Fatma (khamsa) et l'œil bleu sont des porte-bonheur fréquents au Maghreb et au Levant.",
    exercises: [
      { only: ['msa'], q: 'On vous dit « مَبْرُوك ». Vous répondez :', choices: ['وَعَلَيْكُمُ السَّلَامُ', 'اللهُ يُبَارِكُ فِيكَ', 'نَعِيمًا', 'يَرْحَمُكَ اللهُ'], answer: 1 },
      { q: 'Pourquoi ajoute-t-on « mâ châ\'a llâh » à un compliment ?', choices: ['Pour se moquer', 'Pour protéger du mauvais œil', 'Pour finir la conversation', 'Par obligation légale'], answer: 1 },
      { only: ['lb'], q: '« yislamo » signifie :', choices: ['Au revoir', 'Merci', 'Bon appétit', 'Pardon'], answer: 1 },
      { only: ['sa'], q: '« abchir » signifie :', choices: ['Bonne nouvelle / compte sur moi', 'Je refuse', 'J’ai faim', 'Au secours'], answer: 0 },
    ],
  },

  {
    id: 'c2-litterature',
    level: 'C2',
    title: 'Littérature, poésie et rhétorique',
    axis: 'LLCER — patrimoine littéraire et balâgha',
    objectives: ['Lire des vers classiques célèbres', 'Identifier les figures de style (tashbîh, isti3âra, kinâya)', 'Connaître la poésie populaire de chaque pays'],
    vocab: [
      e('la poésie', { msa: 'الشِّعْر|ach-chi3r', dz: 'الشعر / الملحون|ech-chi3r / el-mal7ûn', ma: 'الشعر / الملحون / الزجل|ch-chi3r / l-mel7ûn / z-zajal', tn: 'الشعر الشعبي|ech-chi3r ech-cha3bi', lb: 'الزجل / الشعر|ez-zajal', sa: 'الشعر النبطي|ach-chi3r an-nabaTi', eg: 'شعر العامية|chi3r el-3ammeyya' }),
      e('le poète', { msa: 'الشَّاعِر|ach-châ3ir', dial: 'الشاعر|ch-châ3er', lb: 'الشاعر / الزجّال|ech-chê3er / ez-zajjâl', sa: 'الشاعر|ach-châ3ir', eg: 'الشاعر|ech-châ3er' }),
      e('le vers', { msa: 'البَيْت|al-bayt', dial: 'البيت|l-bît', lb: 'البيت|el-bêt', sa: 'البيت|al-bêt', eg: 'البيت|el-bêt' }),
      e('la comparaison', { msa: 'التَّشْبِيه|at-tachbîh', dial: 'التشبيه|t-tachbîh' }),
      e('la métaphore', { msa: 'الاسْتِعَارَة|al-isti3âra', dial: 'الاستعارة|l-isti3âra' }),
      e('la métonymie / l’allusion', { msa: 'الكِنَايَة|al-kinâya', dial: 'الكناية|l-kinâya' }),
      e('la prose rimée', { msa: 'السَّجْع|as-saj3', dial: 'السجع|s-saj3' }),
      e('le mètre poétique', { msa: 'البَحْر (العَرُوض)|al-baHr (al-3arûD)', dial: 'البحر / الوزن|l-ba7r / l-wazn' }),
    ],
    dialogue: [
      A(e('Quel est le plus grand poète arabe selon toi ?', { msa: 'مَنْ أَعْظَمُ شَاعِرٍ عَرَبِيٍّ فِي رَأْيِكَ؟|man a3Zamu châ3irin 3arabiyyin fî ra\'yik?', dz: 'شكون أكبر شاعر عربي على حساب رايك؟|chkûn akbar châ3er 3arbi 3la 7sâb râyek?', ma: 'شكون أكبر شاعر عربي فرأيك؟|chkûn akbar châ3er 3arabi f ra\'yek?', tn: 'شكون أكبر شاعر عربي في رايك؟|chkûn akber châ3er 3arbi fi râyek?', lb: 'مين أعظم شاعر عربي برأيك؟|mîn a3Zam chê3er 3arabi b-ra\'yak?', sa: 'مين أعظم شاعر عربي برأيك؟|mîn a3Zam châ3ir 3arabi b-ra\'yak?', eg: 'مين أعظم شاعر عربي في رأيك؟|mîn a3Zam châ3er 3arabi fi ra\'yak?' })),
      B(e('Al-Mutanabbî, sans hésiter ! Ses vers sont devenus des proverbes.', { msa: 'المُتَنَبِّي بِلَا تَرَدُّدٍ! صَارَتْ أَبْيَاتُهُ أَمْثَالًا.|al-mutanabbî bi-lâ taraddud! Sârat abyâtuhu amthâlan.', dz: 'المتنبي بلا ما نخمم! الأبيات تاعو ولّاو أمثال.|el-mutanabbi bla ma nkhammem! el-abyât ta3u wellâw amthâl.', ma: 'المتنبي بلا ما نفكر! الأبيات ديالو ولّاو أمثال.|l-mutanabbi bla ma nfekker! l-abyât dyalu wellâw amthâl.', tn: 'المتنبي بلا تردد! أبياتو ولّاو أمثال.|el-mutanabbi bla taraddud! abyêtu wallêw amthêl.', lb: 'المتنبي بلا تردّد! صارت أبياتو أمثال.|el-mutanabbi bala taraddod! Sârit abyêto amthâl.', sa: 'المتنبي بدون تردد! أبياته صارت أمثال.|al-mutanabbi bidûn taraddud! abyâtah Sârat amthâl.', eg: 'المتنبي من غير تفكير! أبياته بقت أمثال.|el-mutanabbi men gher tafkîr! abyâtu ba\'et amsâl.' })),
    ],
    grammar: {
      msa: [
        {
          title: 'La rhétorique (al-balâgha)',
          body: "Trois sciences : al-ma3ânî (agencement), al-bayân (images), al-badî3 (ornements).\n- tachbîh (comparaison) : هُوَ كَالأَسَدِ (il est comme un lion) — avec outil de comparaison\n- isti3âra (métaphore) : رَأَيْتُ أَسَدًا يَخْطُبُ (j'ai vu un lion faire un discours) — le comparé disparaît\n- kinâya (allusion) : فُلَانٌ كَثِيرُ الرَّمَادِ (Untel a beaucoup de cendres = il est très généreux, il reçoit souvent)\n- jinâs (paronomase), Tibâq (antithèse), saj3 (prose rimée)",
        },
        {
          title: 'La métrique (al-3arûD)',
          body: "Codifiée par al-Khalîl ibn AHmad (VIIIe s.), elle compte 16 mètres (buHûr) fondés sur l'alternance de syllabes longues et brèves : al-Tawîl, al-Basîṭ, al-Kâmil, al-Wâfir… Chaque vers (bayt) a deux hémistiches (Sadr et 3ajuz) et une rime unique (qâfiya) pour tout le poème (qaSîda).",
        },
      ],
      dz: [{ title: 'Le melhoun et le chaâbi', body: "Le « mal7ûn » est une poésie en arabe dialectal, chantée dans le chaâbi algérois (El Hadj M'hamed El Anka) et le hawzi. Les qaSâyed de Sidi Lakhdar Benkhlouf ou de Ben Msayeb sont encore chantées." }],
      ma: [{ title: 'Le malhoun et le zajal', body: "Le « mel7ûn » marocain, poésie chantée née chez les artisans de Fès, Meknès et Marrakech, est inscrit au patrimoine immatériel de l'UNESCO (2023). Le zajal moderne est vivace." }],
      tn: [{ title: 'La poésie populaire tunisienne', body: "La poésie bédouine du Sud (« chi3r cha3bi », « mel7ûn ») et le mezoued. Abou el Kacem Chebbi (en fuṣḥā) est le poète national : ses vers sont dans l'hymne tunisien." }],
      lb: [{ title: 'Le zajal libanais', body: "Joute poétique improvisée en dialecte, souvent entre deux poètes (« zajjâlîn ») accompagnés d'un chœur, inscrite à l'UNESCO (2014). Les frères Rahbani ont élevé le dialecte au rang de langue poétique." }],
      sa: [{ title: 'La poésie nabaṭî', body: "Poésie bédouine en dialecte de la péninsule, très populaire (émission « châ3ir al-milyûn »). Elle suit des mètres hérités du classique, adaptés à la langue parlée." }],
      eg: [{ title: "La poésie en dialecte égyptien", body: "Bayram el-Tounsi, Salah Jahin (« rubâ3iyyât »), Ahmed Fouad Negm, Abdel Rahman el-Abnoudi ont fait du dialecte une langue poétique majeure, souvent engagée." }],
    },
    texts: {
      msa: {
        title: 'بَيْتَانِ لِلْمُتَنَبِّي — Deux vers d’al-Mutanabbî (Xe s.)',
        ar: 'الخَيْلُ وَاللَّيْلُ وَالبَيْدَاءُ تَعْرِفُنِي ... وَالسَّيْفُ وَالرُّمْحُ وَالقِرْطَاسُ وَالقَلَمُ\nمَا كُلُّ مَا يَتَمَنَّى المَرْءُ يُدْرِكُهُ ... تَجْرِي الرِّيَاحُ بِمَا لَا تَشْتَهِي السُّفُنُ',
        tr: 'al-khaylu wa l-laylu wa l-baydâ\'u ta3rifunî … wa s-sayfu wa r-rumHu wa l-qirTâsu wa l-qalamu\nmâ kullu mâ yatamannâ l-mar\'u yudrikuhu … tajrî r-riyâHu bimâ lâ tachtahî s-sufunu',
        fr: "Les chevaux, la nuit et le désert me connaissent, ainsi que le sabre, la lance, le papier et la plume.\nL'homme n'obtient pas tout ce qu'il désire : les vents soufflent à l'encontre de ce que souhaitent les navires.",
      },
    },
    culture: "La poésie est le « dîwân des Arabes » (leur registre et leur mémoire). Les Mu3allaqât préislamiques, al-Mutanabbî, Abû Nuwâs, puis les modernes — Ahmed Chawqi, Nizar Qabbani, Mahmoud Darwich, Badr Chakir al-Sayyab — sont connus et récités bien au-delà des cercles lettrés. Le second vers ci-dessus est devenu un proverbe courant dans tout le monde arabe.",
    exercises: [
      { only: ['msa'], q: '« رَأَيْتُ أَسَدًا يَخْطُبُ » (en parlant d’un homme courageux) est :', choices: ['un tachbîh', 'une isti3âra', 'un saj3', 'un jinâs'], answer: 1 },
      { only: ['msa'], q: '« كَثِيرُ الرَّمَادِ » (beaucoup de cendres) est une kinâya pour :', choices: ['la paresse', 'la générosité', 'la pauvreté', 'la saleté'], answer: 1 },
      { only: ['msa'], q: 'Qui a codifié la métrique arabe (al-3arûD) ?', choices: ['Sîbawayh', 'al-Khalîl ibn AHmad', 'al-Mutanabbî', 'Ibn Khaldûn'], answer: 1 },
      { q: '« تَجْرِي الرِّيَاحُ بِمَا لَا تَشْتَهِي السُّفُنُ » signifie :', choices: ['Les navires sont rapides', 'On n’obtient pas toujours ce qu’on désire', 'Le vent est fort en mer', 'Il faut voyager'], answer: 1 },
      { only: ['lb'], q: 'Le zajal libanais est :', choices: ['un plat', 'une joute poétique en dialecte', 'une danse', 'un instrument'], answer: 1 },
    ],
  },
];
