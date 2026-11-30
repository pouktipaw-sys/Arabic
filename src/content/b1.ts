import { A, B, e } from './helpers';
import type { Lesson } from './types';

export const B1: Lesson[] = [
  {
    id: 'b1-travail',
    level: 'B1',
    title: 'Études et monde du travail',
    axis: 'Axe « Les univers professionnels, le monde du travail » (Seconde)',
    objectives: ['Parler de son parcours et de son métier', 'Exprimer une ambition', 'Comprendre une offre d’emploi simple'],
    vocab: [
      e('le travail / l’emploi', { msa: 'العَمَل / الوَظِيفَة|al-3amal / al-waZîfa', dz: 'الخدمة|el-khedma', ma: 'الخدمة|l-khedma', tn: 'الخدمة|el-khedma', lb: 'الشغل|ech-chughl', sa: 'الشغل / الدوام|ach-chughl / ad-dawâm', eg: 'الشغل|ech-choghl' }),
      e('l’université', { msa: 'الجَامِعَة|al-jâmi3a', dz: 'الجامعة / الفاك|ej-jâm3a / la fac', ma: 'الجامعة / الفاك|j-jâmi3a / la fac', tn: 'الجامعة / الفاك|ej-jêm3a / la fac', lb: 'الجامعة|ej-jêm3a', sa: 'الجامعة|al-jâm3a', eg: 'الجامعة|eg-gam3a' }),
      e('le diplôme', { msa: 'الشَّهَادَة|ach-chahâda', dz: 'الديبلوم / الشهادة|ed-diplôme', ma: 'الديبلوم|d-diplôme', tn: 'الشهادة|ech-chhêda', lb: 'الشهادة|ech-chahâdeh', sa: 'الشهادة|ach-chahâda', eg: 'الشهادة|ech-chahâda' }),
      e('le salaire', { msa: 'الرَّاتِب|ar-râtib', dz: 'الشهرية|ech-chahriyya', ma: 'الخلصة|l-khalSa', tn: 'الشهرية|ech-chahriyya', lb: 'المعاش|el-ma3âch', sa: 'الراتب|ar-râtib', eg: 'المرتّب|el-morattab' }),
      e('le chômage', { msa: 'البَطَالَة|al-baTâla', dz: 'البطالة / الشوماج|el-baTâla / le chômage', ma: 'البطالة|l-baTâla', tn: 'البطالة|el-baTâla', lb: 'البطالة|el-baTâleh', sa: 'البطالة|al-baTâla', eg: 'البطالة|el-baTâla' }),
      e('l’entreprise', { msa: 'الشَّرِكَة|ach-charika', dz: 'الشركة / لونطروبريز|ech-chirka', ma: 'الشركة|ch-charika', tn: 'الشركة|ech-chirka', lb: 'الشركة|ech-chirkeh', sa: 'الشركة|ach-charika', eg: 'الشركة|ech-cherka' }),
      e('l’entretien d’embauche', { msa: 'مُقَابَلَةُ العَمَلِ|muqâbalat al-3amal', dz: 'لونطروتيان|l\'entretien', ma: 'لونطروتيان|l\'entretien', tn: 'المقابلة|el-muqâbla', lb: 'المقابلة|el-mu\'âbaleh', sa: 'المقابلة الشخصية|al-mugâbala ach-chakhSiyya', eg: 'الإنترفيو|el-interview' }),
      e('Je rêve de devenir…', { msa: 'أَحْلُمُ بِأَنْ أُصْبِحَ…|aHlumu bi-an uSbiHa…', dz: 'نحلم نولّي…|na7lem nwelli…', ma: 'كنحلم نولّي…|kan7lem nwelli…', tn: 'نحلم نولّي…|na7lem nwelli…', lb: 'بحلم صير…|b7lam Sîr…', sa: 'أحلم أصير…|a7lam aSîr…', eg: 'نفسي أبقى…|nefsi ab\'a…' }),
      e('l’expérience', { msa: 'الخِبْرَة|al-khibra', dz: 'الخبرة / لكسبيريونس|el-khebra', ma: 'التجربة|t-tajriba', tn: 'الخبرة|el-khibra', lb: 'الخبرة|el-khebreh', sa: 'الخبرة|al-khibra', eg: 'الخبرة|el-khebra' }),
    ],
    dialogue: [
      A(e('Qu’est-ce que tu as étudié ?', { msa: 'مَاذَا دَرَسْتَ؟|mâdhâ darasta?', dz: 'واش قريت؟|wâch qrît?', ma: 'آش قريتي؟|âch qrîti?', tn: 'شنوة قريت؟|chnuwwa qrît?', lb: 'شو درست؟|chû darast?', sa: 'وش درست؟|wesh darast?', eg: 'درست إيه؟|darast eh?' })),
      B(e('J’ai étudié l’informatique, et maintenant je travaille dans une grande entreprise.', { msa: 'دَرَسْتُ الإِعْلَامِيَّاتِ، وَالآنَ أَعْمَلُ فِي شَرِكَةٍ كَبِيرَةٍ.|darastu l-i3lâmiyyât, wa l-âna a3malu fî charikatin kabîra.', dz: 'قريت لونفورماتيك، ودرك نخدم في شركة كبيرة.|qrît l\'informatique, w dork nekhdem f chirka kbîra.', ma: 'قريت لونفورماتيك، ودابا كنخدم فشي شركة كبيرة.|qrît l\'informatique, w dâba kankhdem f chi charika kbîra.', tn: 'قريت إعلامية، وتوّا نخدم في شركة كبيرة.|qrît i3lêmiyya, w tawwa nekhdem fi chirka kbîra.', lb: 'درست كومبيوتر ساينس، وهلّق بشتغل بشركة كبيرة.|dârast computer science, w halla\' bechteghel b-chirkeh kbîreh.', sa: 'درست حاسب آلي، والحين أشتغل في شركة كبيرة.|darast 7âsib âli, w al-7în achtaghil fi charika kibîra.', eg: 'درست حاسبات، ودلوقتي بشتغل في شركة كبيرة.|darast 7asbât, w delwa\'ti bachtaghal fi cherka kbîra.' })),
      A(e('Tu es content de ton salaire ?', { msa: 'هَلْ أَنْتَ رَاضٍ عَنْ رَاتِبِكَ؟|hal anta râDin 3an râtibik?', dz: 'راك فرحان بالشهرية؟|râk fer7ân b ech-chahriyya?', ma: 'واش فرحان بالخلصة ديالك؟|wâch fer7ân b l-khalSa dyalek?', tn: 'فرحان بالشهرية متاعك؟|fer7ên bech-chahriyya mta3ek?', lb: 'مبسوط بمعاشك؟|mabSûT b-ma3âchak?', sa: 'مبسوط من راتبك؟|mabSûT min râtbak?', eg: 'مبسوط من مرتّبك؟|mabSûT men morattabak?' })),
      B(e('Ça va, mais je rêve de créer ma propre entreprise.', { msa: 'لَا بَأْسَ، لَكِنَّنِي أَحْلُمُ بِتَأْسِيسِ شَرِكَتِي الخَاصَّةِ.|lâ ba\'s, lâkinnanî aHlumu bi-ta\'sîsi charikatî l-khâSSa.', dz: 'لاباس، بصح نحلم نحل شركة تاعي.|lâbâs, beSSa7 na7lem n7ell chirka ta3i.', ma: 'لاباس، ولكن كنحلم نحل شركة ديالي.|lâbâs, walâkin kan7lem n7ell charika dyali.', tn: 'لاباس، أما نحلم نحل شركة متاعي.|lêbês, ama na7lem n7ell chirka mta3i.', lb: 'منيح، بس بحلم إفتح شركتي.|mnî7, bass b7lam ifta7 chirikti.', sa: 'زين، بس أحلم أفتح شركتي.|zên, bass a7lam afta7 charikti.', eg: 'كويس، بس نفسي أفتح شركتي.|kwayyes, bass nefsi afta7 cherketi.' })),
    ],
    grammar: {
      msa: [
        {
          title: 'Le futur : sa- / sawfa et la négation lan',
          body: "- سَـ sa- + présent : futur proche : سَأَعْمَلُ sa-a3malu (je travaillerai)\n- سَوْفَ sawfa + présent : futur plus lointain ou solennel\n- Négation du futur : لَنْ lan + subjonctif (manSûb) : لَنْ أَعْمَلَ lan a3mala (je ne travaillerai pas)",
        },
        {
          title: "Le subjonctif après أَنْ an",
          body: "Après أَنْ (que), كَيْ / لِـ (pour que) et لَنْ, le verbe passe au subjonctif : la voyelle finale -u devient -a, et les terminaisons -ûna / -îna perdent leur nûn.\n- أُرِيدُ أَنْ أَدْرُسَ urîdu an adrusa : je veux étudier\n- يُرِيدُونَ أَنْ يَعْمَلُوا yurîdûna an ya3malû : ils veulent travailler",
        },
      ],
      dz: [{ title: 'Le futur en darja', body: "On utilise le présent + un adverbe (ghudwa, men ba3d), ou « 7ab » / « râyi7 » : rânî rây7 nekhdem (je vais travailler). À l'Ouest : « ghâdi »." }],
      ma: [{ title: 'Le futur en darija', body: "ghâdi / gha + présent sans ka- : ghâdi nekhdem, gha nekhdem (je vais travailler). Négation : ma ghâdich nekhdem." }],
      tn: [{ title: 'Le futur en tunisien', body: "bech + présent : bech nekhdem (je vais travailler). Négation : ma-nîch bech nekhdem." }],
      lb: [{ title: 'Le futur en libanais', body: "ra7 + présent sans b- : ra7 echteghel (je vais travailler). Négation : ma ra7 echteghel." }],
      sa: [{ title: 'Le futur en saoudien', body: "b- / bâ- + présent : bachtaghil (je vais travailler), ou ra7 achtaghil. Négation : ma ra7… / ma ba-." }],
      eg: [{ title: 'Le futur en égyptien', body: "ha- / 7a- + présent : hachtaghal (je vais travailler). Négation : mich hachtaghal." }],
    },
    texts: {
      msa: {
        title: 'إِعْلَانُ وَظِيفَةٍ — Offre d’emploi',
        ar: 'تَبْحَثُ شَرِكَةٌ دَوْلِيَّةٌ فِي الدَّارِ البَيْضَاءِ عَنْ مُهَنْدِسٍ فِي الإِعْلَامِيَّاتِ. يَجِبُ أَنْ يَكُونَ المُتَرَشِّحُ حَاصِلًا عَلَى شَهَادَةٍ جَامِعِيَّةٍ وَأَنْ تَكُونَ لَدَيْهِ خِبْرَةٌ لَا تَقِلُّ عَنْ ثَلَاثِ سَنَوَاتٍ. إِتْقَانُ اللُّغَتَيْنِ العَرَبِيَّةِ وَالفَرَنْسِيَّةِ ضَرُورِيٌّ، وَمَعْرِفَةُ الإِنْجِلِيزِيَّةِ مَطْلُوبَةٌ. يُرْسَلُ مَلَفُّ التَّرَشُّحِ قَبْلَ نِهَايَةِ الشَّهْرِ.',
        fr: "Une entreprise internationale à Casablanca recherche un ingénieur en informatique. Le candidat doit être titulaire d'un diplôme universitaire et avoir une expérience d'au moins trois ans. La maîtrise de l'arabe et du français est indispensable, et la connaissance de l'anglais est souhaitée. Le dossier de candidature est à envoyer avant la fin du mois.",
      },
    },
    culture: "Dans les pays du Maghreb, le monde professionnel est souvent bilingue arabe-français ; au Liban trilingue (arabe, français, anglais) ; dans le Golfe, l'anglais domine le secteur privé, mais l'Arabie saoudite encourage la « saoudisation » des emplois (programme Nitaqat).",
    exercises: [
      { only: ['msa'], q: '« Je ne travaillerai pas » se dit :', choices: ['لَا أَعْمَلُ', 'لَمْ أَعْمَلْ', 'لَنْ أَعْمَلَ', 'مَا عَمِلْتُ'], answer: 2 },
      { only: ['msa'], q: 'Dans « أُرِيدُ أَنْ أَدْرُسَ », pourquoi « أَدْرُسَ » finit par -a ?', choices: ['C’est le passé', 'Subjonctif après أَنْ', 'C’est un nom', 'Accusatif d’un nom'], answer: 1 },
      { only: ['tn'], q: '« Je vais travailler » en tunisien :', choices: ['ghâdi nekhdem', 'bech nekhdem', 'ra7 echteghel', 'hachtaghal'], answer: 1 },
      { only: ['ma'], q: '« Je vais travailler » en darija marocaine :', choices: ['ghâdi nekhdem', 'bech nekhdem', 'ra7 echteghel', 'hachtaghal'], answer: 0 },
    ],
  },

  {
    id: 'b1-opinion',
    level: 'B1',
    title: 'Donner son avis',
    axis: 'Représentation de soi et rapport à autrui (Seconde)',
    objectives: ['Exprimer son opinion', 'Marquer l’accord et le désaccord', 'Justifier avec « parce que »'],
    vocab: [
      e('À mon avis…', { msa: 'فِي رَأْيِي…|fî ra\'yî…', dz: 'على حساب رايي…|3la 7sâb râyi…', ma: 'فرأيي… / بالنسبة ليا…|f ra\'yi… / b n-nisba liya…', tn: 'في رايي…|fi râyi…', lb: 'برأيي…|b-ra\'yi…', sa: 'برأيي…|b-ra\'yi…', eg: 'في رأيي…|fi ra\'yi…' }),
      e('Je pense que…', { msa: 'أَظُنُّ أَنَّ…|aZunnu anna…', dz: 'نظن بلي…|nDenn belli…', ma: 'كنظن بلي…|kanDenn belli…', tn: 'نظن اللي…|nDonn elli…', lb: 'بفكّر إنّو…|bfakker ennu…', sa: 'أظن إن…|aZunn inn…', eg: 'أعتقد إن…|a3ta\'ed enn…' }),
      e('Je suis d’accord', { msa: 'أَنَا مُوَافِقٌ|anâ muwâfiq', dz: 'راني موافق|râni mwâfeq', ma: 'متافق معاك|mtâfeq m3âk', tn: 'موافق|mwêfeq', lb: 'معك حق|ma3ak 7a\'', sa: 'معك حق|ma3ak 7agg', eg: 'عندك حق|3andak 7a\'' }),
      e('Je ne suis pas d’accord', { msa: 'لَسْتُ مُوَافِقًا|lastu muwâfiqan', dz: 'مارانيش موافق|ma rânich mwâfeq', ma: 'ما متافقش معاك|ma mtâfeqch m3âk', tn: 'موش موافق|mûch mwêfeq', lb: 'ما بوافقك|ma bwâf\'ak', sa: 'ما أوافقك|ma awâfgak', eg: 'مش موافق|mich mwâfe\'' }),
      e('parce que', { msa: 'لِأَنَّ|li-anna', dz: 'خاطر / علاخاطر|khâTer / 3lâkhâTer', ma: 'حيت|7it', tn: 'خاطر|khâTer', lb: 'لأنّو|la\'ennu', sa: 'لأن|li\'ann', eg: 'عشان|3achân' }),
      e('mais', { msa: 'لَكِنْ|lâkin', dz: 'بصح|beSSa7', ma: 'ولكن / مي|walâkin / mais', tn: 'أما|amma', lb: 'بس|bass', sa: 'بس|bass', eg: 'بس|bass' }),
      e('peut-être', { msa: 'رُبَّمَا|rubbamâ', dz: 'بلاك|blâk', ma: 'يمكن|ymken', tn: 'يمكن|ymkin', lb: 'يمكن|yimkin', sa: 'يمكن|yimkin', eg: 'يمكن|yemken' }),
      e('C’est vrai / c’est faux', { msa: 'هَذَا صَحِيحٌ / هَذَا خَطَأٌ|hâdhâ SaHîH / hâdhâ khaTa\'', dz: 'صح / غالط|Sa77 / ghâleT', ma: 'صحيح / غالط|Sa7î7 / ghâleT', tn: 'صحيح / غالط|Sa7î7 / ghâleT', lb: 'صحيح / غلط|Sa7î7 / ghalaT', sa: 'صح / غلط|Sa7 / ghalaT', eg: 'صح / غلط|Sa77 / ghalaT' }),
      e('Ça dépend', { msa: 'ذَلِكَ يَتَوَقَّفُ عَلَى…|dhâlika yatawaqqafu 3alâ…', dz: 'على حساب|3la 7sâb', ma: 'على حساب|3la 7sâb', tn: 'على حساب|3la 7sêb', lb: 'بتوقّف|btit-wa\'\'af', sa: 'على حسب|3ala 7asab', eg: 'على حسب|3ala 7asab' }),
    ],
    dialogue: [
      A(e('Que penses-tu des réseaux sociaux ?', { msa: 'مَا رَأْيُكَ فِي وَسَائِلِ التَّوَاصُلِ الاجْتِمَاعِيِّ؟|mâ ra\'yuka fî wasâ\'ili t-tawâSuli l-ijtimâ3î?', dz: 'واش رايك في الريزو سوسيو؟|wâch râyek f les réseaux sociaux?', ma: 'شنو رأيك فالريزو سوسيو؟|chnû ra\'yek f les réseaux?', tn: 'شنوة رايك في الريزو؟|chnuwwa râyek fil-réseaux?', lb: 'شو رأيك بالسوشيال ميديا؟|chû ra\'yak bes-social media?', sa: 'وش رأيك في السوشال ميديا؟|wesh ra\'yak fis-social media?', eg: 'رأيك إيه في السوشيال ميديا؟|ra\'yak eh fis-social media?' })),
      B(e('À mon avis, c’est utile, mais on y perd beaucoup de temps.', { msa: 'فِي رَأْيِي، هِيَ مُفِيدَةٌ، لَكِنَّنَا نُضَيِّعُ فِيهَا وَقْتًا كَثِيرًا.|fî ra\'yî, hiya mufîda, lâkinnanâ nuDayyi3u fîhâ waqtan kathîran.', dz: 'على حساب رايي، مليحة، بصح نضيعو فيها بزاف الوقت.|3la 7sâb râyi, mlî7a, beSSa7 nDayy3u fîha bezzâf el-waqt.', ma: 'فرأيي، مزيانة، ولكن كنضيعو فيها بزاف ديال الوقت.|f ra\'yi, mzyâna, walâkin kanDayy3u fîha bezzâf d l-wqt.', tn: 'في رايي، مفيدة، أما نضيعو فيها برشا وقت.|fi râyi, mufîda, amma nDayy3u fîha barcha waqt.', lb: 'برأيي، مفيدة، بس منضيّع فيها كتير وقت.|b-ra\'yi, mfîdeh, bass mnDayye3 fîha ktîr wa\'t.', sa: 'برأيي، مفيدة، بس نضيّع فيها وقت كثير.|b-ra\'yi, mufîda, bass nDayyi3 fîha wagt kithîr.', eg: 'في رأيي، مفيدة، بس بنضيّع فيها وقت كتير.|fi ra\'yi, mufîda, bass binDayya3 fîha wa\'t ktîr.' })),
      A(e('Je suis d’accord avec toi, parce que je passe trois heures par jour sur mon téléphone !', { msa: 'أَنَا مُوَافِقٌ مَعَكَ، لِأَنَّنِي أَقْضِي ثَلَاثَ سَاعَاتٍ يَوْمِيًّا عَلَى هَاتِفِي!|anâ muwâfiqun ma3ak, li-annanî aqDî thalâtha sâ3âtin yawmiyyan 3alâ hâtifî!', dz: 'راني موافق معاك، خاطر نقعد ثلث سوايع في النهار على التيليفون!|râni mwâfeq m3âk, khâTer nug3ad tlet swâya3 f en-nhâr 3la t-téléphone!', ma: 'متافق معاك، حيت كنقضي تلت سوايع فالنهار فالتيليفون!|mtâfeq m3âk, 7it kanqaDDi tlt swâya3 f n-nhâr f t-téléphone!', tn: 'موافق معاك، خاطر نقعد ثلاثة سوايع في النهار على التليفون!|mwêfeq m3âk, khâTer nug3ed tlêtha swêya3 fin-nhâr 3at-téléphone!', lb: 'معك حق، لأنّو بقضّي تلات ساعات باليوم عالتلفون!|ma3ak 7a\', la\'ennu b\'aDDi tlêt sê3ât bel-yôm 3at-telefôn!', sa: 'معك حق، لأني أقضي ثلاث ساعات باليوم على الجوال!|ma3ak 7agg, li\'anni agDi thalâth sâ3ât bil-yôm 3al-jawwâl!', eg: 'عندك حق، عشان أنا بقضّي تلات ساعات في اليوم على الموبايل!|3andak 7a\', 3achân ana ba\'aDDi talat sa3ât fil-yôm 3al-mobâyl!' })),
    ],
    grammar: {
      msa: [
        {
          title: "« Inna » et ses sœurs",
          body: "Ces particules introduisent une phrase nominale et mettent le sujet à l'accusatif :\n- إِنَّ inna (certes), أَنَّ anna (que), لِأَنَّ li-anna (parce que), لَكِنَّ lâkinna (mais), لَعَلَّ la3alla (peut-être), كَأَنَّ ka-anna (comme si), لَيْتَ layta (si seulement)\n- أَظُنُّ أَنَّ الكِتَابَ مُفِيدٌ aZunnu anna l-kitâba mufîd : je pense que le livre est utile",
        },
        {
          title: "« Laysa » : ne pas être",
          body: "لَيْسَ laysa nie la phrase nominale ; il se conjugue comme un passé mais a un sens présent, et met l'attribut à l'accusatif : لَسْتُ مُوَافِقًا lastu muwâfiqan (je ne suis pas d'accord).",
        },
      ],
      dz: [{ title: 'Nier un nom ou un adjectif', body: "On utilise « machi » : machi Sa7 (ce n'est pas vrai), ou la copule niée : ma rânich mwâfeq (je ne suis pas d'accord)." }],
      ma: [{ title: 'Nier un nom ou un adjectif', body: "« machi » : machi Sa7î7 (pas vrai). Avec un pronom : ma-nâch (je ne suis pas), ma-nti-ch (tu n'es pas)." }],
      tn: [{ title: 'Nier un nom ou un adjectif', body: "« mûch » : mûch Sa7î7. Avec pronom : ma-nîch (je ne suis pas), ma-kch (tu n'es pas), ma-hûch (il n'est pas)." }],
      lb: [{ title: 'Nier un nom ou un adjectif', body: "« mech » : mech Sa7î7 (pas vrai). On entend aussi « manni » (je ne suis pas)." }],
      sa: [{ title: 'Nier un nom ou un adjectif', body: "« mû » / « mub » : mub Sa7î7 (pas vrai), ana mub mwâfig." }],
      eg: [{ title: 'Nier un nom ou un adjectif', body: "« mich » : mich Sa77 (pas vrai), ana mich mwâfe\' (je ne suis pas d'accord)." }],
    },
    texts: {
      msa: {
        title: 'الشَّبَابُ وَالهَاتِفُ — Les jeunes et le téléphone',
        ar: 'أَصْبَحَ الهَاتِفُ الذَّكِيُّ جُزْءًا لَا يَتَجَزَّأُ مِنْ حَيَاةِ الشَّبَابِ. يَرَى بَعْضُهُمْ أَنَّهُ وَسِيلَةٌ رَائِعَةٌ لِلتَّعَلُّمِ وَالتَّوَاصُلِ، بَيْنَمَا يَعْتَقِدُ آخَرُونَ أَنَّهُ يُبْعِدُهُمْ عَنْ أُسَرِهِمْ وَدِرَاسَتِهِمْ. وَفِي رَأْيِ كَثِيرٍ مِنَ الخُبَرَاءِ، المُشْكِلَةُ لَيْسَتْ فِي الهَاتِفِ نَفْسِهِ، بَلْ فِي طَرِيقَةِ اسْتِعْمَالِهِ.',
        fr: "Le smartphone est devenu une partie intégrante de la vie des jeunes. Certains estiment que c'est un merveilleux moyen d'apprendre et de communiquer, tandis que d'autres pensent qu'il les éloigne de leur famille et de leurs études. De l'avis de nombreux experts, le problème n'est pas le téléphone lui-même, mais la façon de l'utiliser.",
      },
    },
    culture: "Dans la conversation, il est courant d'adoucir un désaccord par des formules : « ma3a ikhtirâmî » (avec tout mon respect), « bi-dûn zi3l » (sans vouloir te fâcher). L'opposition frontale est souvent évitée, surtout avec une personne plus âgée.",
    exercises: [
      { only: ['msa'], q: 'Après « أَنَّ », le sujet est :', choices: ['au nominatif', 'à l’accusatif', 'au génitif', 'invariable'], answer: 1 },
      { only: ['msa'], q: '« لَسْتُ مُوَافِقًا » : pourquoi « مُوَافِقًا » ?', choices: ['Attribut de laysa à l’accusatif', 'Erreur', 'Duel', 'Génitif'], answer: 0 },
      { only: ['eg'], q: '« Parce que » en égyptien :', choices: ['khâTer', '7it', '3achân', 'la\'ennu'], answer: 2 },
      { only: ['ma'], q: '« Parce que » en darija marocaine :', choices: ['khâTer', '7it', '3achân', 'la\'ennu'], answer: 1 },
    ],
  },

  {
    id: 'b1-projets',
    level: 'B1',
    title: 'Projets et conditions',
    axis: 'Saisir le monde — projets et avenir (Seconde)',
    objectives: ['Parler de ses projets', 'Formuler une hypothèse simple (si…)', 'Exprimer le souhait'],
    vocab: [
      e('l’année prochaine', { msa: 'السَّنَةَ القَادِمَةَ|as-sanata l-qâdima', dz: 'العام الجاي|el-3âm ej-jây', ma: 'العام الجاي|l-3âm j-jây', tn: 'العام الجاي|el-3âm ej-jêy', lb: 'السنة الجايه|es-seneh ej-jêyeh', sa: 'السنة الجاية|as-sana al-jâya', eg: 'السنة الجاية|es-sana eg-gayya' }),
      e('si (hypothèse réelle)', { msa: 'إِذَا|idhâ', dz: 'إلا|ila', ma: 'إلا|ila', tn: 'كان|kân', lb: 'إذا|iza', sa: 'إذا|idha', eg: 'لو|law' }),
      e('si Dieu le veut', { all: 'إن شاء الله|in châ\' allâh', msa: 'إِنْ شَاءَ اللهُ|in châ\'a llâh' }),
      e('voyager', { msa: 'سَافَرَ / يُسَافِرُ|sâfara / yusâfiru', dz: 'سافر|sâfer', ma: 'سافر|sâfer', tn: 'سافر|sêfer', lb: 'سافر|sêfar', sa: 'سافر|sâfar', eg: 'سافر|sâfer' }),
      e('économiser de l’argent', { msa: 'ادَّخَرَ المَالَ|iddakhara l-mâl', dz: 'لمّ الدراهم|lemm ed-drâham', ma: 'جمع الفلوس|jme3 l-flûs', tn: 'لمّ الفلوس|lemm el-flûs', lb: 'جمّع مصاري|jamma3 maSâri', sa: 'جمّع فلوس|jamma3 flûs', eg: 'حوّش فلوس|7awwech felûs' }),
      e('le rêve', { msa: 'الحُلْم|al-Hulm', dz: 'الحلمة|el-7elma', ma: 'الحلم|l-7ulm', tn: 'الحلم|el-7lom', lb: 'الحلم|el-7elm', sa: 'الحلم|al-7ilm', eg: 'الحلم|el-7elm' }),
      e('J’espère que…', { msa: 'أَتَمَنَّى أَنْ…|atamannâ an…', dz: 'نتمنى…|nitmenna…', ma: 'كنتمنى…|kantmenna…', tn: 'نتمنى…|netmanna…', lb: 'بتمنى…|bitmanna…', sa: 'أتمنى…|atmanna…', eg: 'أتمنى…|atmanna…' }),
      e('se marier', { msa: 'تَزَوَّجَ|tazawwaja', dz: 'تزوّج|tzawwej', ma: 'تزوّج|tzewwej', tn: 'عرّس|3arres', lb: 'تجوّز|tjawwaz', sa: 'تزوّج / عرّس|tazawwaj', eg: 'اتجوّز|itgawwez' }),
    ],
    dialogue: [
      A(e('Qu’est-ce que tu vas faire l’année prochaine ?', { msa: 'مَاذَا سَتَفْعَلُ السَّنَةَ القَادِمَةَ؟|mâdhâ sa-taf3alu s-sanata l-qâdima?', dz: 'واش راك رايح دير العام الجاي؟|wâch râk râye7 dîr el-3âm ej-jây?', ma: 'آش غادي دير العام الجاي؟|âch ghâdi dîr l-3âm j-jây?', tn: 'شنوة باش تعمل العام الجاي؟|chnuwwa bech ta3mel el-3âm ej-jêy?', lb: 'شو رح تعمل السنة الجايه؟|chû ra7 ta3mel es-seneh ej-jêyeh?', sa: 'وش بتسوي السنة الجاية؟|wesh bitsawwi as-sana al-jâya?', eg: 'هتعمل إيه السنة الجاية؟|hate3mel eh es-sana eg-gayya?' })),
      B(e('Si j’économise assez d’argent, je voyagerai au Liban, si Dieu le veut.', { msa: 'إِذَا ادَّخَرْتُ مَالًا كَافِيًا، سَأُسَافِرُ إِلَى لُبْنَانَ إِنْ شَاءَ اللهُ.|idhâ ddakhartu mâlan kâfiyan, sa-usâfiru ilâ lubnân in châ\'a llâh.', dz: 'إلا لمّيت الدراهم، نسافر للبنان إن شاء الله.|ila lemmît ed-drâham, nsâfer l lubnân in châ\' allâh.', ma: 'إلا جمعت الفلوس، غادي نسافر للبنان إن شاء الله.|ila jme3t l-flûs, ghâdi nsâfer l lubnân in châ\' allâh.', tn: 'كان نلمّ الفلوس، باش نسافر للبنان إن شاء الله.|kân nlemm el-flûs, bech nsêfer l-lubnên in châ\' allâh.', lb: 'إذا جمّعت مصاري، رح سافر عَ لبنان إن شاء الله.|iza jamma3t maSâri, ra7 sêfer 3a lebnên in châ\' allâh.', sa: 'إذا جمّعت فلوس، بسافر لبنان إن شاء الله.|idha jamma3t flûs, basâfir lubnân in châ\' allâh.', eg: 'لو حوّشت فلوس، هسافر لبنان إن شاء الله.|law 7awwecht felûs, hasâfer lebnân in châ\' allâh.' })),
      A(e('J’espère que tu réaliseras ton rêve !', { msa: 'أَتَمَنَّى أَنْ تُحَقِّقَ حُلْمَكَ!|atamannâ an tuHaqqiqa Hulmak!', dz: 'نتمنى تحقق الحلمة تاعك!|nitmenna t7aqqaq el-7elma ta3ek!', ma: 'كنتمنى تحقق الحلم ديالك!|kantmenna t7eqqeq l-7ulm dyalek!', tn: 'نتمنى تحقق حلمك!|netmanna t7aqqeq 7lomek!', lb: 'بتمنى تحقق حلمك!|bitmanna t7a\'\'e\' 7elmak!', sa: 'أتمنى تحقق حلمك!|atmanna t7aggig 7ilmak!', eg: 'أتمنى تحقق حلمك!|atmanna t7a\'\'a\' 7elmak!' })),
    ],
    grammar: {
      msa: [
        {
          title: 'Hypothèse réelle avec إِذَا idhâ',
          body: "إِذَا idhâ (si, quand) est suivi du passé, même pour un sens futur. La principale est souvent au futur ou introduite par فَـ fa- :\n- إِذَا دَرَسْتَ نَجَحْتَ idhâ darasta najaHta : si tu étudies, tu réussiras\n- إِذَا جَاءَ فَسَأُخْبِرُكَ idhâ jâ\'a fa-sa-ukhbiruk : s'il vient, je te préviendrai",
        },
        {
          title: 'Formes dérivées (reconnaissance)',
          body: "À partir d'une racine (ex. ك ت ب, notion d'écrire), on dérive des formes au sens prévisible :\n- II فَعَّلَ : intensif / causatif (دَرَّسَ darrasa : enseigner)\n- III فَاعَلَ : interaction (سَافَرَ sâfara : voyager)\n- V تَفَعَّلَ : réfléchi de II (تَعَلَّمَ ta3allama : apprendre)\n- VI تَفَاعَلَ : réciproque (تَوَاصَلَ tawâSala : communiquer)\n- VIII افْتَعَلَ (اِجْتَمَعَ ijtama3a : se réunir)\n- X اسْتَفْعَلَ : demande (اِسْتَعْمَلَ ista3mala : utiliser)",
        },
      ],
      dz: [{ title: 'La condition en darja', body: "« ila » / « kûn » + passé : ila jît, nchûfek (si tu viens, je te verrai). « kûn » sert aussi à l'irréel : kûn kân 3andi drâham… (si j'avais de l'argent…)." }],
      ma: [{ title: 'La condition en darija', body: "« ila » + passé pour le réel : ila jîti, ghâdi nchûfek. « kûn » pour l'irréel : kûn kân 3ndi l-flûs, kûn chrît dâr." }],
      tn: [{ title: 'La condition en tunisien', body: "« kân » + présent ou passé : kân tjî, nchûfek (si tu viens, je te vois). « law kân » pour l'irréel." }],
      lb: [{ title: 'La condition en libanais', body: "« iza » + passé : iza ejît, mnchûfak. « law » pour l'irréel : law ma3i maSâri, kent cheret bêt." }],
      sa: [{ title: 'La condition en saoudien', body: "« idha » / « lâ » + passé : idha jît, bachûfak. « law » pour l'irréel." }],
      eg: [{ title: 'La condition en égyptien', body: "« law » + passé pour tous les cas : law gêt, hachûfak (si tu viens, je te verrai). « iza » existe mais est plus soutenu." }],
    },
    culture: "« In châ\' allâh » (si Dieu le veut) accompagne systématiquement toute projection dans l'avenir. Selon le ton, il peut signifier un vrai « oui », un « peut-être » ou… un « non » poli. Le contexte et l'intonation font tout !",
    exercises: [
      { only: ['msa'], q: 'Après « إِذَا », le verbe est généralement :', choices: ['au passé', 'au futur avec sa-', 'au subjonctif', 'à l’impératif'], answer: 0 },
      { only: ['msa'], q: '« تَعَلَّمَ » (apprendre) est de quelle forme ?', choices: ['II', 'III', 'V', 'X'], answer: 2 },
      { only: ['msa'], q: '« اِسْتَعْمَلَ » (utiliser) est de quelle forme ?', choices: ['VIII', 'X', 'VII', 'IV'], answer: 1 },
      { only: ['tn'], q: '« Si » en tunisien se dit souvent :', choices: ['ila', 'kân', 'law', 'iza'], answer: 1 },
    ],
  },

  {
    id: 'b1-ville',
    level: 'B1',
    title: 'Le village, le quartier, la ville',
    axis: 'Axe « Le village, le quartier, la ville » (Seconde)',
    objectives: ['Décrire son logement et son quartier', 'Comparer ville et campagne', 'Utiliser le comparatif et le superlatif'],
    vocab: [
      e('le quartier', { msa: 'الحَيّ|al-Hayy', dz: 'الحومة|el-7ûma', ma: 'الحومة / الدرب|l-7ûma / d-derb', tn: 'الحومة|el-7ûma', lb: 'الحيّ / الحارة|el-7ayy / el-7âra', sa: 'الحي / الحارة|al-7ayy / al-7âra', eg: 'الحتّة / الحارة|el-7etta / el-7âra' }),
      e('l’appartement', { msa: 'الشَّقَّة|ach-chaqqa', dz: 'لابارتمو|l\'appartement', ma: 'الشقة / لابارتمو|ch-cheqqa', tn: 'الشقة|ech-chaqqa', lb: 'الشقة / البيت|ech-chi\'\'a', sa: 'الشقة|ach-chagga', eg: 'الشقة|ech-cha\'\'a' }),
      e('les voisins', { msa: 'الجِيرَان|al-jîrân', dz: 'الجيران|ej-jîrân', ma: 'الجيران|j-jîrân', tn: 'الجيران|ej-jîrên', lb: 'الجيران|ej-jîrân', sa: 'الجيران|al-jîrân', eg: 'الجيران|eg-gîrân' }),
      e('la campagne', { msa: 'الرِّيف|ar-rîf', dz: 'البلاد / الريف|el-blâd', ma: 'العروبية|l-3roubiyya', tn: 'الريف|er-rîf', lb: 'الضيعة|eD-Day3a', sa: 'الديرة / القرية|ad-dîra', eg: 'الريف / البلد|er-rîf / el-balad' }),
      e('bruyant', { msa: 'صَاخِب|Sâkhib', dz: 'فيه الحس|fîh el-7ess', ma: 'فيه الصداع|fîh S-Sdâ3', tn: 'فيه الحس|fîh el-7ess', lb: 'في ضجّة|fî Dajjeh', sa: 'فيه إزعاج|fîh iz3âj', eg: 'دوشة|dawcha' }),
      e('calme', { msa: 'هَادِئ|hâdi\'', dz: 'هادي|hâdi', ma: 'هادي|hâdi', tn: 'هادي|hêdi', lb: 'هادي|hêdi', sa: 'هادي|hâdi', eg: 'هادي|hâdi' }),
      e('plus grand que', { msa: 'أَكْبَرُ مِنْ|akbaru min', dz: 'كبر من|kber men', ma: 'كبر من|kber mn', tn: 'أكبر من|akber min', lb: 'أكبر من|akbar min', sa: 'أكبر من|akbar min', eg: 'أكبر من|akbar men' }),
      e('le meilleur', { msa: 'الأَفْضَل|al-afDal', dz: 'خير واحد|khîr wâ7ed', ma: 'حسن واحد|7sen wâ7ed', tn: 'أحسن واحد|a7sen wê7ed', lb: 'أحسن شي|a7san chi', sa: 'أحسن واحد|a7san wâ7ed', eg: 'أحسن حاجة|a7san 7âga' }),
      e('le loyer', { msa: 'الإِيجَار|al-îjâr', dz: 'الكرا|el-kra', ma: 'الكرا|l-kra', tn: 'الكراء|el-krê', lb: 'الإيجار|el-îjâr', sa: 'الإيجار|al-îjâr', eg: 'الإيجار|el-igâr' }),
    ],
    dialogue: [
      A(e('Tu préfères la ville ou la campagne ?', { msa: 'هَلْ تُفَضِّلُ المَدِينَةَ أَمِ الرِّيفَ؟|hal tufaDDilu l-madînata ami r-rîf?', dz: 'تفضّل المدينة ولا البلاد؟|tfaDDal el-mdîna wella el-blâd?', ma: 'كتفضل المدينة ولا العروبية؟|katfeDDel l-mdîna wella l-3roubiyya?', tn: 'تحب المدينة ولا الريف؟|t7ebb el-mdîna wella er-rîf?', lb: 'بتفضّل المدينة ولا الضيعة؟|btfaDDel el-madîneh walla eD-Day3a?', sa: 'تفضل المدينة ولا القرية؟|tfaDDil al-madîna walla al-garya?', eg: 'بتفضّل المدينة ولا الريف؟|bitfaDDal el-madîna walla er-rîf?' })),
      B(e('La campagne est plus calme, mais la ville est plus pratique.', { msa: 'الرِّيفُ أَهْدَأُ، لَكِنَّ المَدِينَةَ أَكْثَرُ عَمَلِيَّةً.|ar-rîfu ahda\', lâkinna l-madînata akthar 3amaliyya.', dz: 'البلاد هادية كثر، بصح المدينة فيها كلش.|el-blâd hâdya kter, beSSa7 el-mdîna fîha kullech.', ma: 'العروبية هادية كتر، ولكن المدينة فيها كلشي.|l-3roubiyya hâdya ktar, walâkin l-mdîna fîha kulchi.', tn: 'الريف أهدى، أما المدينة فيها كل شي.|er-rîf ahda, amma el-mdîna fîha kull chay.', lb: 'الضيعة أهدى، بس المدينة أسهل للعيشة.|eD-Day3a ahda, bass el-madîneh as-hal lel-3îcheh.', sa: 'القرية أهدى، بس المدينة أريح.|al-garya ahda, bass al-madîna arya7.', eg: 'الريف أهدى، بس المدينة أسهل.|er-rîf ahda, bass el-madîna as-hal.' })),
      A(e('Et ton quartier, il est comment ?', { msa: 'وَكَيْفَ حَيُّكَ؟|wa kayfa Hayyuk?', dz: 'والحومة تاعك كيفاش راهي؟|w el-7ûma ta3ek kifâch râhi?', ma: 'والحومة ديالك كيداير؟|w l-7ûma dyalek kidâyra?', tn: 'وحومتك كيفاش؟|w 7ûmtek kifêch?', lb: 'وحيّك كيف؟|w 7ayyak kîf?', sa: 'وحارتك كيف؟|w 7ârtak kêf?', eg: 'وحتّتك عاملة إزاي؟|w 7ettetak 3amla izzây?' })),
      B(e('Bruyant, mais les voisins sont très gentils.', { msa: 'صَاخِبٌ، لَكِنَّ الجِيرَانَ لُطَفَاءُ جِدًّا.|Sâkhib, lâkinna l-jîrâna luTafâ\'u jiddan.', dz: 'فيها الحس، بصح الجيران ملاح بزاف.|fîha el-7ess, beSSa7 ej-jîrân mlâ7 bezzâf.', ma: 'فيها الصداع، ولكن الجيران ظراف بزاف.|fîha S-Sdâ3, walâkin j-jîrân Drâf bezzâf.', tn: 'فيها الحس، أما الجيران باهين برشا.|fîha el-7ess, amma ej-jîrên bêhîn barcha.', lb: 'في ضجّة، بس الجيران كتير مناح.|fî Dajjeh, bass ej-jîrân ktîr mnê7.', sa: 'فيها إزعاج، بس الجيران طيبين مرّة.|fîha iz3âj, bass al-jîrân Tayyibîn marra.', eg: 'دوشة، بس الجيران طيبين أوي.|dawcha, bass eg-gîrân Tayyebîn awi.' })),
    ],
    grammar: {
      msa: [
        {
          title: "Comparatif et superlatif : le schème أَفْعَل",
          body: "- Comparatif : أَفْعَل + مِنْ : أَكْبَرُ مِنْ akbaru min (plus grand que), أَهْدَأُ مِنْ ahda\'u min (plus calme que)\n- Superlatif : أَفْعَل + nom indéfini au génitif : أَكْبَرُ مَدِينَةٍ akbaru madînatin (la plus grande ville), ou الـ + أَفْعَل : المَدِينَةُ الكُبْرَى\n- Pour les adjectifs qui ne se prêtent pas au schème : أَكْثَرُ + nom à l'accusatif : أَكْثَرُ عَمَلِيَّةً (plus pratique)",
        },
        {
          title: 'Les pluriels brisés',
          body: "Beaucoup de noms forment leur pluriel en modifiant leur structure interne :\n- بَيْت bayt → بُيُوت buyût · جَار jâr → جِيرَان jîrân\n- مَدِينَة madîna → مُدُن mudun · شَارِع châri3 → شَوَارِع chawâri3\nIl faut les apprendre avec le singulier.",
        },
      ],
      dz: [{ title: 'Comparatif en darja', body: "Schème fʿel + men pour les adjectifs courants : kber men (plus grand), Sgher men (plus petit), khîr men (mieux que). Sinon : … kter men (plus … que)." }],
      ma: [{ title: 'Comparatif en darija', body: "kber mn, Sgher mn, 7sen mn (mieux que). Sinon adjectif + ktar mn : zwîn ktar mn (plus beau que)." }],
      tn: [{ title: 'Comparatif en tunisien', body: "akber min, aSgher min, a7sen min. Sinon : … akther min." }],
      lb: [{ title: 'Comparatif en libanais', body: "akbar min, azghar min, a7san min. « aktar » pour les autres : mrîta7 aktar (plus confortable)." }],
      sa: [{ title: 'Comparatif en saoudien', body: "akbar min, aSghar min, a7san min, arya7 (plus confortable / plus pratique)." }],
      eg: [{ title: 'Comparatif en égyptien', body: "akbar men, aSghar men, a7san men. Sinon : … aktar." }],
    },
    texts: {
      msa: {
        title: 'بَيْنَ القَرْيَةِ وَالمَدِينَةِ — Entre village et ville',
        ar: 'يَهْجُرُ كَثِيرٌ مِنَ الشَّبَابِ القُرَى نَحْوَ المُدُنِ الكُبْرَى بَحْثًا عَنِ العَمَلِ وَالدِّرَاسَةِ. فِي المَدِينَةِ، الحَيَاةُ أَسْرَعُ وَالفُرَصُ أَكْثَرُ، لَكِنَّ السَّكَنَ أَغْلَى وَالعَلَاقَاتُ بَيْنَ الجِيرَانِ أَضْعَفُ. أَمَّا فِي القَرْيَةِ، فَيَعْرِفُ النَّاسُ بَعْضُهُمْ بَعْضًا، وَيَتَعَاوَنُونَ فِي الأَفْرَاحِ وَالأَحْزَانِ.',
        fr: "Beaucoup de jeunes quittent les villages pour les grandes villes à la recherche d'un emploi et d'études. En ville, la vie est plus rapide et les opportunités plus nombreuses, mais le logement est plus cher et les relations entre voisins plus faibles. Au village, en revanche, les gens se connaissent tous et s'entraident dans les joies comme dans les peines.",
      },
    },
    culture: "La « 7ûma » (quartier) au Maghreb ou la « 7âra » au Machrek est un espace de forte solidarité : on y connaît tout le monde. Un hadith souvent cité insiste sur les droits du voisin (« al-jâr »). En Égypte, la série et le cinéma ont fait de la « 7âra » cairote un lieu mythique (cf. les romans de Naguib Mahfouz).",
    exercises: [
      { only: ['msa'], q: '« La plus grande ville » se dit :', choices: ['مَدِينَةٌ كَبِيرَةٌ', 'أَكْبَرُ مَدِينَةٍ', 'أَكْبَرُ مِنْ مَدِينَةٍ', 'مَدِينَةُ الأَكْبَرِ'], answer: 1 },
      { only: ['msa'], q: 'Le pluriel de « مَدِينَة » est :', choices: ['مَدِينَات', 'مُدُن', 'مَدَائِن seulement', 'مَدِينُونَ'], answer: 1 },
      { only: ['lb'], q: '« Le village » au Liban se dit :', choices: ['el-blâd', 'eD-Day3a', 'l-3roubiyya', 'ad-dîra'], answer: 1 },
    ],
  },
];
