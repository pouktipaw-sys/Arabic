import { A, B, e } from './helpers';
import type { Lesson } from './types';

export const C1: Lesson[] = [
  {
    id: 'c1-identites',
    level: 'C1',
    title: 'Identités, langues et migrations',
    axis: 'Axe « Identités et échanges » (cycle terminal, LLCER)',
    objectives: ['Discuter du plurilinguisme et de la diglossie', 'Comprendre l’alternance codique (arabe/français/anglais)', 'Maîtriser le style soutenu'],
    vocab: [
      e('l’identité', { msa: 'الهُوِيَّة|al-huwiyya', dial: 'الهوية|l-huwiyya', lb: 'الهويّة|el-huwiyyeh', sa: 'الهوية|al-huwiyya', eg: 'الهوية|el-hawiyya' }),
      e('l’émigration', { msa: 'الهِجْرَة|al-hijra', dz: 'الحرقة / الهجرة|el-7arga / el-hijra', ma: 'الهجرة / الحريك|l-hijra / l-7rîg', tn: 'الحرقة|el-7arqa', lb: 'الهجرة|el-hijra', sa: 'الهجرة / الغربة|al-hijra / al-ghurba', eg: 'الهجرة / السفر برّه|el-hegra / es-safar barra' }),
      e('l’exil, le fait d’être loin des siens', { msa: 'الغُرْبَة|al-ghurba', dial: 'الغربة|l-ghorba', lb: 'الغربة|el-ghurbeh', sa: 'الغربة|al-ghurba', eg: 'الغربة|el-ghorba' }),
      e('la diaspora / les gens de l’étranger', { msa: 'الجَالِيَة|al-jâliya', dz: 'الإيميغري / ولاد البرّاني|les immigrés', ma: 'مغاربة العالم / الزماگرية|mghâriba l-3âlam / z-zmâgriyya', tn: 'التوانسة بالخارج|et-twênsa bel-khârej', lb: 'المغتربين|el-mughtaribîn', sa: 'المغتربين|al-mughtaribîn', eg: 'المصريين في الخارج|el-maSreyyîn fil-khâreg' }),
      e('la langue maternelle', { msa: 'اللُّغَةُ الأُمّ|al-lugha al-umm', dial: 'لغة الأم|lughet l-umm', lb: 'اللغة الأم|el-lugha el-umm', sa: 'اللغة الأم|al-lugha al-umm', eg: 'اللغة الأم|el-logha el-omm' }),
      e('la nostalgie', { msa: 'الحَنِين|al-Hanîn', dz: 'الوحش|el-wa7ch', ma: 'الوحش|l-wa7ch', tn: 'الوحش|el-wa7ch', lb: 'الحنين|el-7anîn', sa: 'الحنين / الشوق|al-7anîn / ach-chôg', eg: 'الحنين|el-7anîn' }),
      e('Tu m’as manqué', { msa: 'اِشْتَقْتُ إِلَيْكَ|ichtaqtu ilayk', dz: 'توحشتك|twa77achtek', ma: 'توحشتك|twa77echtek', tn: 'توحشتك|twa77achtek', lb: 'اشتقتلّك|chta\'tellak', sa: 'وحشتني|wa77achtani', eg: 'وحشتني|wa7achteni' }),
      e('s’intégrer', { msa: 'اِنْدَمَجَ|indamaja', dz: 'يندمج|yendamej', ma: 'يندامج|yendâmej', tn: 'يندمج|yendmej', lb: 'يندمج|yindimij', sa: 'يندمج|yindimij', eg: 'يندمج|yendameg' }),
    ],
    dialogue: [
      A(e('Toi qui es né en France, tu te sens d’où ?', { msa: 'أَنْتَ الَّذِي وُلِدْتَ فِي فَرَنْسَا، إِلَى أَيْنَ تَشْعُرُ بِالانْتِمَاءِ؟|anta lladhî wulidta fî faransâ, ilâ ayna tach3uru bi-l-intimâ\'?', dz: 'نتا لي زدت في فرانسا، منين تحس روحك؟|nta lli zedt f França, mnîn t7ess rû7ek?', ma: 'نتا لي تزاديتي ففرانسا، منين كتحس راسك؟|nta lli tzâdîti f França, mnîn kat7ess râsek?', tn: 'انت اللي تولدت في فرنسا، منين تحس روحك؟|enti elli twaldt fi França, mnîn t7ess rû7ek?', lb: 'إنت اللي خلقت بفرنسا، من وين بتحسّ حالك؟|enta lli khle\'t b-França, min wên bt7ess 7âlak?', sa: 'أنت اللي انولدت في فرنسا، من وين تحس نفسك؟|ent illi inwaladt fi faransa, min wên t7iss nafsak?', eg: 'إنت اللي اتولدت في فرنسا، حاسس إنك منين؟|enta elli itwaladt fi faransa, 7âsses ennak menên?' })),
      B(e('Des deux côtés ! Ici on me voit comme un étranger, et là-bas comme un émigré.', { msa: 'مِنَ الضِّفَّتَيْنِ! هُنَا يَرَوْنَنِي أَجْنَبِيًّا، وَهُنَاكَ مُهَاجِرًا.|mina D-Diffatayn! hunâ yarawnanî ajnabiyyan, wa hunâka muhâjiran.', dz: 'من الجيهتين! هنا يشوفوني براني، ولهيه يقولولي «إيميغري».|men ej-jîhtîn! hna ychûfûni barrâni, w lhîh yqûlûli « immigré ».', ma: 'من الجوج! هنا كيشوفوني براني، ولهيه كيقولو عليا «زماگري».|mn j-jûj! hna kaychûfûni berrâni, w lhîh kayqûlu 3liya « zmâgri ».', tn: 'من الزوز! هوني يشوفوني براني، وغادي يقولو «جماعة الخارج».|mn ez-zûz! hûni ychûfûni barrâni, w ghâdi yqûlu « jmê3t el-khârej ».', lb: 'من التنين! هون بيعتبروني أجنبي، وهونيك مغترب.|men et-tnên! hôn bi3tbrûni ajnabi, w hônîk mughtarib.', sa: 'من الجهتين! هنا يشوفوني أجنبي، وهناك مغترب.|min al-jihatên! hina ychûfûni ajnabi, w hinâk mughtarib.', eg: 'من الناحيتين! هنا شايفيني أجنبي، وهناك مغترب.|men en-na7yetên! hena chayfînni agnabi, w henâk mughtarib.' })),
    ],
    grammar: {
      msa: [
        {
          title: 'La diglossie (al-izdiwâjiyya al-lughawiyya)',
          body: "Tout arabophone vit entre deux registres : la fuṣḥā (écrit, formel) et sa langue maternelle dialectale (oral, quotidien). Entre les deux existe un continuum : l'« arabe médian » (fuṣḥā mâ bayna) des intellectuels, des talk-shows, des discours. Un locuteur de niveau C1 sait naviguer dans ce continuum selon l'interlocuteur et la situation.",
        },
        {
          title: 'Les diptotes (al-mamnû3 min aS-Sarf)',
          body: "Certains noms ne prennent pas le tanwîn et ont un génitif en -a (à l'indéfini) :\n- noms propres féminins ou étrangers : فَاطِمَةُ، بَارِيسُ، إِبْرَاهِيمُ\n- adjectifs de couleur af3al : أَحْمَرُ\n- pluriels de schème مَفَاعِل / مَفَاعِيل : مَدَارِسُ، مَفَاتِيحُ\n- féminins en ـَاء : صَحْرَاءُ\nEx. : ذَهَبْتُ إِلَى مَدَارِسَ كَثِيرَةٍ (je suis allé dans de nombreuses écoles).",
        },
      ],
      dz: [{ title: "L'alternance codique en Algérie", body: "Le français s'insère naturellement, souvent conjugué à l'arabe : « nprofitiw » (on profite), « tconnectit » (tu t'es connecté), « ça va, rani labas ». Ce n'est pas une faute : c'est le parler réel. « 7arga » (brûler les frontières) désigne l'émigration clandestine ; « 7arrâga » les migrants." }],
      ma: [{ title: "L'alternance codique au Maroc", body: "Français et espagnol (au Nord) se mêlent : « bghît nréservi » (je veux réserver), « tqâd l-problème » (le problème s'est réglé). Les Marocains de l'étranger sont appelés « zmâgriyya » (de « immigré »), terme affectueux ou moqueur selon le ton." }],
      tn: [{ title: "L'alternance codique en Tunisie", body: "Très fréquente : « nkallmek ba3d » / « on se parle plus tard », verbes français conjugués : « nréservi », « tannulit ». « 7arqa » = émigration irrégulière." }],
      lb: [{ title: "L'alternance codique au Liban", body: "Trilingue : « Hi, kifak, ça va? » est la salutation emblématique de Beyrouth. Mélange français/anglais même dans une phrase : « baddi rou7 3al-gym, merci ktîr »." }],
      sa: [{ title: "L'alternance codique dans le Golfe", body: "L'anglais domine : « ana busy », « ba7jiz meeting » (je vais réserver une réunion). Les mots étrangers prennent la morphologie arabe : « yifannich » (il licencie, de finish)." }],
      eg: [{ title: "L'alternance codique en Égypte", body: "Anglais et français dans les classes aisées : « merci », « ok », « bonjour ». Mots arabisés : « yesayyev » (sauvegarder, save), « ye\'ansel » (annuler, cancel)." }],
    },
    texts: {
      msa: {
        title: 'فِي الغُرْبَةِ — En exil',
        ar: 'لَيْسَتِ الغُرْبَةُ مُجَرَّدَ ابْتِعَادٍ عَنِ الوَطَنِ، بَلْ هِيَ حَالَةٌ وُجْدَانِيَّةٌ مُعَقَّدَةٌ يَعِيشُهَا المُهَاجِرُ بَيْنَ عَالَمَيْنِ. فَهُوَ يَحْمِلُ ذَاكِرَةَ بَلَدِهِ فِي لُغَتِهِ وَطَعَامِهِ وَأَغَانِيهِ، فِي حِينِ يَسْعَى إِلَى الانْدِمَاجِ فِي مُجْتَمَعٍ جَدِيدٍ. وَقَدْ جَعَلَ أُدَبَاءُ المَهْجَرِ، كَجُبْرَانَ خَلِيلِ جُبْرَانَ وَإِيلِيَّا أَبِي مَاضِي، مِنْ هَذَا التَّمَزُّقِ مَصْدَرًا لِإِبْدَاعٍ أَدَبِيٍّ غَيَّرَ وَجْهَ الشِّعْرِ العَرَبِيِّ الحَدِيثِ.',
        fr: "L'exil n'est pas un simple éloignement de la patrie, c'est un état affectif complexe que l'émigré vit entre deux mondes. Il porte la mémoire de son pays dans sa langue, sa cuisine et ses chansons, tout en cherchant à s'intégrer dans une société nouvelle. Les écrivains de l'émigration (al-mahjar), comme Gibran Khalil Gibran et Elia Abu Madi, ont fait de ce déchirement la source d'une création littéraire qui a changé le visage de la poésie arabe moderne.",
      },
    },
    culture: "Le « mahjar » désigne les écrivains libanais et syriens émigrés aux Amériques au début du XXe siècle (Gibran, Mikhail Naimy). La chanson raï algérienne (Khaled, Cheb Hasni) et le chaâbi ont beaucoup chanté la « ghorba ». Aujourd'hui, les diasporas maghrébines en France forgent leur propre parler mixte.",
    exercises: [
      { only: ['msa'], q: 'Quel mot est diptote (mamnû3 min aS-Sarf) ?', choices: ['كِتَاب', 'مَدَارِس', 'طَالِب', 'بَيْت'], answer: 1 },
      { only: ['msa'], q: 'Le génitif indéfini de « صَحْرَاء » est :', choices: ['صَحْرَاءٍ', 'صَحْرَاءَ', 'صَحْرَاءِ', 'صَحْرَاءً'], answer: 1 },
      { q: 'Que désigne la diglossie ?', choices: ['La coexistence d’un registre écrit standard et d’un dialecte parlé', 'Le fait de parler deux langues étrangères', 'Un trouble de la prononciation', 'Un style poétique'], answer: 0 },
      { only: ['dz', 'tn'], q: '« 7arga / 7arqa » désigne :', choices: ['Un incendie de forêt', 'L’émigration clandestine', 'Un plat épicé', 'Une fête'], answer: 1 },
    ],
  },

  {
    id: 'c1-arts',
    level: 'C1',
    title: 'Arts, création et pouvoir',
    axis: 'Axes « Art et pouvoir » / « La création et le rapport aux arts »',
    objectives: ['Analyser une œuvre (film, chanson, tableau)', 'Employer le lexique critique', 'Utiliser le maf3ûl muTlaq et le ḥâl'],
    vocab: [
      e('le cinéma', { msa: 'السِّينَمَا|as-sînamâ', dial: 'السينما|s-sinima', lb: 'السينما|es-sinema', sa: 'السينما|as-sinema', eg: 'السيما|es-sima' }),
      e('le réalisateur', { msa: 'المُخْرِج|al-mukhrij', dial: 'المخرج|l-mukhrij', lb: 'المخرج|el-mukhrij', sa: 'المخرج|al-mukhrij', eg: 'المخرج|el-mokhreg' }),
      e('la censure', { msa: 'الرَّقَابَة|ar-raqâba', dial: 'الرقابة / السونسور|r-rqâba', lb: 'الرقابة|er-ra\'âbeh', sa: 'الرقابة|ar-ragâba', eg: 'الرقابة|er-ra\'âba' }),
      e('l’œuvre', { msa: 'العَمَلُ الفَنِّيُّ|al-3amal al-fannî', dial: 'العمل الفني|l-3amal l-fanni', lb: 'العمل الفني|el-3amal el-fanni', sa: 'العمل الفني|al-3amal al-fanni', eg: 'العمل الفني|el-3amal el-fanni' }),
      e('la chanson', { msa: 'الأُغْنِيَة|al-ughniya', dz: 'الغنية|el-ghenya', ma: 'الغنية / الأغنية|l-ghenya', tn: 'الغنية|el-ghneya', lb: 'الغنية|el-ghenniyyeh', sa: 'الأغنية / الشيلة|al-ughniya / ach-chêla', eg: 'الأغنية|el-oghneya' }),
      e('émouvant', { msa: 'مُؤَثِّر|mu\'aththir', dz: 'يأثّر|y\'aththar', ma: 'مأثر|m\'atter', tn: 'يأثّر|y\'athther', lb: 'مأثّر|m\'assir', sa: 'مؤثر|mu\'aththir', eg: 'مؤثّر|mo\'asser' }),
      e('critiquer', { msa: 'اِنْتَقَدَ|intaqada', dial: 'انتقد|ntaqad', lb: 'انتقد|nta\'ad', sa: 'انتقد|intagad', eg: 'انتقد|enta\'ad' }),
      e('le patrimoine', { msa: 'التُّرَاث|at-turâth', dial: 'التراث|t-turâth', lb: 'التراث|et-turâs', sa: 'التراث|at-turâth', eg: 'التراث|et-torâs' }),
    ],
    dialogue: [
      A(e('Qu’as-tu pensé du film ?', { msa: 'مَا رَأْيُكَ فِي الفِيلْمِ؟|mâ ra\'yuka fî l-film?', dz: 'واش عجبك الفيلم؟|wâch 3jbek el-film?', ma: 'شنو بان ليك فالفيلم؟|chnû bân lîk f l-film?', tn: 'شنوة رايك في الفيلم؟|chnuwwa râyek fil-film?', lb: 'شو رأيك بالفيلم؟|chû ra\'yak bel-film?', sa: 'وش رأيك بالفيلم؟|wesh ra\'yak bil-film?', eg: 'إيه رأيك في الفيلم؟|eh ra\'yak fil-film?' })),
      B(e('Il m’a profondément ému. Le réalisateur critique le pouvoir avec une grande finesse.', { msa: 'أَثَّرَ فِيَّ تَأْثِيرًا عَمِيقًا. يَنْتَقِدُ المُخْرِجُ السُّلْطَةَ بِذَكَاءٍ بَالِغٍ.|aththara fiyya ta\'thîran 3amîqan. yantaqidu l-mukhriju s-sulTata bi-dhakâ\'in bâligh.', dz: 'أثّر فيا بزاف. المخرج ينتقد السلطة بذكاء كبير.|aththar fiyya bezzâf. el-mukhrij yentaqed es-sulTa b dhkâ kbîr.', ma: 'أثر فيا بزاف. المخرج كينتاقد السلطة بذكاء كبير.|atter fiyya bezzâf. l-mukhrij kayntâqed s-sulTa b dkâ kbîr.', tn: 'أثّر فيا برشا. المخرج ينتقد السلطة بذكاء كبير.|athther fiyya barcha. el-mukhrij yentaqed es-solTa b dhkê kbîr.', lb: 'أثّر فيّي كتير. المخرج بينتقد السلطة بذكاء كبير.|assar fiyyi ktîr. el-mukhrij byinta\'id es-sulTa b zaka kbîr.', sa: 'أثّر فيني مرّة. المخرج ينتقد السلطة بذكاء كبير.|aththar fîni marra. al-mukhrij yintagid as-sulTa b dhaka kibîr.', eg: 'أثّر فيّا جدًا. المخرج بينتقد السلطة بذكاء شديد.|assar fiyya giddan. el-mokhreg biyenta\'ed es-solTa b zaka chedîd.' })),
    ],
    grammar: {
      msa: [
        {
          title: 'Le complément absolu (al-maf3ûl al-muTlaq)',
          body: "On répète le verbe sous forme de masdar à l'accusatif pour insister ou qualifier l'action :\n- أَثَّرَ فِيَّ تَأْثِيرًا عَمِيقًا : il m'a ému profondément (litt. d'une émotion profonde)\n- فَرِحْتُ فَرَحًا شَدِيدًا : je me suis beaucoup réjoui\n- ضَرَبَهُ ضَرْبَتَيْنِ : il l'a frappé deux fois",
        },
        {
          title: "Le complément d'état (al-Hâl)",
          body: "Un adjectif ou participe indéfini à l'accusatif décrit l'état du sujet ou de l'objet pendant l'action :\n- جَاءَ الطِّفْلُ ضَاحِكًا : l'enfant est venu en riant\n- خَرَجَتْ مِنَ القَاعَةِ مُتَأَثِّرَةً : elle est sortie de la salle émue\nIl peut aussi être une phrase introduite par وَ (wâw al-Hâl) : دَخَلَ وَهُوَ يَبْتَسِمُ (il est entré en souriant).",
        },
      ],
      dz: [{ title: "Intensifier en darja", body: "bezzâf (beaucoup), bel-7aqq (vraiment), « ghâya » (excellent), « 3la jâl » (grâce à). Le raï et le chaâbi algérois sont des références culturelles constantes." }],
      ma: [{ title: "Intensifier en darija", body: "bezzâf, « b ç-çe7 » (vraiment), « nâDi » (génial, argot jeune), « wâ3er » (impressionnant, top). Le cinéma marocain (Nabil Ayouch) aborde souvent des sujets tabous." }],
      tn: [{ title: "Intensifier en tunisien", body: "barcha, « yeser » (très, beaucoup — typiquement tunisien), « ma7lêh » (comme c'est beau !)." }],
      lb: [{ title: "Intensifier en libanais", body: "ktîr, « ktîr ktîr », « tawwel bêlak » (patience), « ya3ni wow »… Le Liban est le centre de l'édition et de la musique (Fairouz, les Rahbani)." }],
      sa: [{ title: "Intensifier en saoudien", body: "marra (très), « mu Tabî3i » (pas normal = incroyable), « wâyid » (beaucoup, Golfe). Le cinéma saoudien a rouvert en 2018." }],
      eg: [{ title: "Intensifier en égyptien", body: "awi, « gâmed » (top, solide), « 3azama » (génial), « fazî3 » (formidable). Le Caire est la « Hollywood du monde arabe »." }],
    },
    texts: {
      msa: {
        title: 'الفَنُّ وَالسُّلْطَةُ — L’art et le pouvoir',
        ar: 'طَالَمَا كَانَتِ العَلَاقَةُ بَيْنَ الفَنَّانِ وَالسُّلْطَةِ عَلَاقَةً مُلْتَبِسَةً فِي العَالَمِ العَرَبِيِّ؛ فَمِنْ جِهَةٍ، احْتَضَنَ الحُكَّامُ الشُّعَرَاءَ وَالمُغَنِّينَ لِيُمَجِّدُوا عُهُودَهُمْ، وَمِنْ جِهَةٍ أُخْرَى، دَفَعَ كَثِيرٌ مِنَ المُبْدِعِينَ ثَمَنًا بَاهِظًا لِجُرْأَتِهِمْ. وَلَعَلَّ الرَّمْزِيَّةَ وَالسُّخْرِيَةَ كَانَتَا السِّلَاحَيْنِ الأَمْضَيَيْنِ فِي يَدِ الفَنَّانِ الَّذِي أَرَادَ أَنْ يَقُولَ مَا لَا يُقَالُ.',
        fr: "La relation entre l'artiste et le pouvoir a toujours été ambiguë dans le monde arabe : d'un côté, les gouvernants ont protégé poètes et chanteurs pour qu'ils glorifient leur règne ; de l'autre, de nombreux créateurs ont payé cher leur audace. Le symbolisme et l'ironie ont peut-être été les armes les plus tranchantes aux mains de l'artiste voulant dire l'indicible.",
      },
    },
    culture: "Oum Kalthoum (Égypte), Fairouz (Liban), Warda (Algérie), Nass El Ghiwane (Maroc), Saliha (Tunisie), Mohammed Abdu (Arabie saoudite) : chaque pays a ses voix légendaires. Les concerts d'Oum Kalthoum, diffusés à la radio le premier jeudi du mois, paralysaient le monde arabe.",
    exercises: [
      { only: ['msa'], q: 'Dans « جَاءَ الطِّفْلُ ضَاحِكًا », « ضَاحِكًا » est :', choices: ['un maf3ûl bihi', 'un Hâl', 'un tamyîz', 'un khabar'], answer: 1 },
      { only: ['msa'], q: 'Dans « فَرِحْتُ فَرَحًا شَدِيدًا », « فَرَحًا » est :', choices: ['un maf3ûl muTlaq', 'un Hâl', 'un sujet', 'un maf3ûl li-ajlih'], answer: 0 },
      { only: ['tn'], q: '« yeser » en tunisien signifie :', choices: ['facile', 'très / beaucoup', 'gauche', 'pas du tout'], answer: 1 },
    ],
  },

  {
    id: 'c1-expressions',
    level: 'C1',
    title: 'Expressions idiomatiques et proverbes',
    axis: 'Compétence socioculturelle — CECRL C1',
    objectives: ['Comprendre et employer des idiomes', 'Reconnaître les proverbes de chaque pays', 'Saisir le sens figuré'],
    vocab: [
      e('Il est très avare (idiome)', { msa: 'يَدُهُ مَغْلُولَةٌ|yaduhu maghlûla', dz: 'يدّو مقفولة|yeddu mqfûla', ma: 'قاصح / يدّو مشدودة|qâSe7 / yeddu mchdûda', tn: 'شحيح / يدّو ملمومة|cha7î7', lb: 'إيدو ماسكة|îdo mêskeh', sa: 'يدّه ناشفة|yaddah nâchfa', eg: 'إيده ماسكة|îdu mâska' }),
      e('Prends ton temps / patience', { msa: 'عَلَى مَهْلِكَ|3alâ mahlik', dz: 'بالعقل / شوية شوية|bel-3qel / chwiya chwiya', ma: 'بشوية عليك|b chwiya 3lîk', tn: 'بالشوية|bech-chwayya', lb: 'عَ مهلك|3a mahlak', sa: 'على هونك|3ala hônak', eg: 'على مهلك|3ala mahlak' }),
      e('Ce n’est pas mes affaires', { msa: 'لَا شَأْنَ لِي|lâ cha\'na lî', dz: 'ماشي شغلي|mâchi chghli', ma: 'ماشي سوقي|mâchi sûqi', tn: 'موش شغلي|mûch chughli', lb: 'مش شغلتي|mech chaghelti', sa: 'مو شغلي|mû chughli', eg: 'مش شغلي|mich choghli' }),
      e('Quel dommage !', { msa: 'يَا لَلْأَسَفِ!|yâ la-l-asaf!', dz: 'يا حسرة!|yâ 7asra!', ma: 'حشومة / مسكين!|7chûma / meskîn!', tn: 'يا خسارة!|yâ khsâra!', lb: 'حرام!|7arâm!', sa: 'يا خسارة!|yâ khasâra!', eg: 'خسارة!|khasâra!' }),
      e('Proverbe : celui qui patiente obtient', { msa: 'مَنْ صَبَرَ ظَفِرَ|man Sabara Zafira', dz: 'اللي صبر نال|elli Sbar nâl', ma: 'اللي صبر نال|lli Sber nâl', tn: 'اللي صبر نال|elli Sbar nêl', lb: 'الصبر مفتاح الفرج|eS-Sabr meftê7 el-faraj', sa: 'الصبر مفتاح الفرج|aS-Sabr miftâ7 al-faraj', eg: 'الصبر مفتاح الفرج|eS-Sabr meftâ7 el-farag' }),
      e('Proverbe : le singe est une gazelle aux yeux de sa mère', { msa: 'القِرْدُ فِي عَيْنِ أُمِّهِ غَزَالٌ|al-qirdu fî 3ayni ummihi ghazâl', dz: 'القرد في عين يمّاه غزال|el-qerd f 3în yemmâh ghzâl', ma: 'القرد فعين مو غزال|l-qerd f 3în mmu ghzâl', tn: 'القرد في عين أمّو غزال|el-qerd fi 3în ommu ghzêl', lb: 'القرد بعين إمّو غزال|el-\'ird b-3ên emmo ghazâl', sa: 'القرد بعين أمه غزال|al-gird b-3ên ummah ghazâl', eg: 'القرد في عين أمه غزال|el-\'erd fi 3ên ommu ghazâl' }),
      e('Proverbe : l’union fait la force', { msa: 'يَدٌ وَاحِدَةٌ لَا تُصَفِّقُ|yadun wâHidatun lâ tuSaffiq', dz: 'يد وحدة ما تصفقش|yedd wa7da ma tSaffaqch', ma: 'يد وحدة ما كتصفقش|yedd w7da ma katSeffeqch', tn: 'يد وحدة ما تصفقش|yedd we7da ma tSaffaqech', lb: 'إيد وحدة ما بتزقّف|îd wa7deh ma btza\'\'if', sa: 'يد وحدة ما تصفق|yad wa7da ma tSaffig', eg: 'إيد لوحدها ما تسقفش|îd lewa7daha ma tsa\'\'afch' }),
      e('Proverbe : tel père, tel fils', { msa: 'مَنْ شَابَهَ أَبَاهُ فَمَا ظَلَمَ|man châbaha abâhu fa-mâ Zalam', dz: 'وليد الفار حفّار|wlîd el-fâr 7affâr', ma: 'ولد الفار حفار|weld l-fâr 7affâr', tn: 'ولد الفار حفّار|weld el-fâr 7affêr', lb: 'هالشبل من هالأسد|hach-chibl min hal-asad', sa: 'هذا الشبل من ذاك الأسد|hâdha ch-chibl min dhâk al-asad', eg: 'ابن الوز عوّام|ibn el-wezz 3awwâm' }),
    ],
    dialogue: [
      A(e('Je n’ai toujours pas trouvé de travail…', { msa: 'مَا زِلْتُ لَمْ أَجِدْ عَمَلًا…|mâ ziltu lam ajid 3amalan…', dz: 'مازال ما لقيتش خدمة…|mâzâl ma lqîtch khedma…', ma: 'باقي ما لقيتش خدمة…|bâqi ma lqîtch khedma…', tn: 'مازلت ما لقيتش خدمة…|mâzelt ma lqîtech khedma…', lb: 'لسّا ما لقيت شغل…|lessa ma l\'ît chughl…', sa: 'للحين ما لقيت شغل…|lil-7în ma lagêt chughl…', eg: 'لسّه ما لقيتش شغل…|lessa ma l\'îtch choghl…' })),
      B(e('Patience ! Celui qui patiente obtient.', { msa: 'صَبْرًا! مَنْ صَبَرَ ظَفِرَ.|Sabran! man Sabara Zafira.', dz: 'بالعقل! اللي صبر نال.|bel-3qel! elli Sbar nâl.', ma: 'صبر! اللي صبر نال.|Sber! lli Sber nâl.', tn: 'اصبر! اللي صبر نال.|oSbor! elli Sbar nêl.', lb: 'طوّل بالك! الصبر مفتاح الفرج.|Tawwel bêlak! eS-Sabr meftê7 el-faraj.', sa: 'اصبر! الصبر مفتاح الفرج.|iSbir! aS-Sabr miftâ7 al-faraj.', eg: 'اصبر! الصبر مفتاح الفرج.|eSbor! eS-Sabr meftâ7 el-farag.' })),
    ],
    grammar: {
      msa: [
        {
          title: 'Proverbes et sentences (al-amthâl wa l-Hikam)',
          body: "Les proverbes en arabe classique suivent souvent une structure rythmée (saj3) et elliptique :\n- مَنْ + passé + passé : مَنْ جَدَّ وَجَدَ (qui s'efforce trouve), مَنْ زَرَعَ حَصَدَ (qui sème récolte)\n- لِكُلِّ + nom + nom : لِكُلِّ جَوَادٍ كَبْوَةٌ (tout cheval trébuche un jour)\n- Le passé y a valeur de vérité générale.",
        },
        {
          title: "L'exception (al-istithnâ')",
          body: "- إِلَّا illâ : nom à l'accusatif dans une phrase affirmative complète : حَضَرَ الطُّلَّابُ إِلَّا زَيْدًا\n- Dans une phrase négative, construction restrictive : مَا حَضَرَ إِلَّا زَيْدٌ (seul Zayd est venu)\n- غَيْر / سِوَى + génitif : حَضَرُوا غَيْرَ زَيْدٍ",
        },
      ],
      dz: [{ title: 'Les « 7kam » algériens', body: "Les proverbes (« 7kam », « amthâl ») sont omniprésents chez les anciens. Beaucoup jouent sur la rime : « elli fât mât » (ce qui est passé est mort)." }],
      ma: [{ title: 'Les proverbes marocains', body: "« lli fât mât », « kul ch7al f l-qâlab y7ell » (chaque chose en son temps)… Les proverbes appuient un argument et clôturent une discussion." }],
      tn: [{ title: 'Les proverbes tunisiens', body: "« elli fêt mêt », « ken 7abbêk el-qmar ma tkhammem 3al-njûm » (si la lune t'aime, ne te soucie pas des étoiles)." }],
      lb: [{ title: 'Les proverbes libanais', body: "« elli bya3ref bya3ref, w elli ma bya3ref bi\'ûl kaff 3adas » (celui qui sait sait, celui qui ne sait pas dit « une poignée de lentilles ») = parler de ce qu'on ne connaît pas." }],
      sa: [{ title: 'Les proverbes saoudiens', body: "Proverbes bédouins et poésie nabaTi : « illi mâ ya3rif aS-Saqr yichwîh » (qui ne connaît pas le faucon le fait griller) = ne pas savoir apprécier la valeur." }],
      eg: [{ title: 'Les proverbes égyptiens', body: "« ibn el-wezz 3awwâm » (le fils de l'oie est nageur), « elli ekhtechu mâtu » (ceux qui avaient honte sont morts) = il faut oser." }],
    },
    culture: "Les proverbes circulent d'un pays à l'autre avec des variantes. Connaître le proverbe local est un excellent moyen de gagner la sympathie : les arabophones apprécient énormément qu'un étranger maîtrise leurs expressions.",
    exercises: [
      { only: ['msa'], q: '« مَنْ جَدَّ وَجَدَ » signifie :', choices: ['Qui cherche son grand-père le trouve', 'Qui s’efforce réussit', 'Qui est nouveau trouve', 'Le grand-père a trouvé'], answer: 1 },
      { only: ['msa'], q: '« مَا حَضَرَ إِلَّا زَيْدٌ » signifie :', choices: ['Zayd n’est pas venu', 'Seul Zayd est venu', 'Tous sauf Zayd sont venus', 'Zayd viendra'], answer: 1 },
      { only: ['eg'], q: '« ibn el-wezz 3awwâm » correspond à :', choices: ['L’union fait la force', 'Tel père, tel fils', 'Patience', 'Quel dommage'], answer: 1 },
      { only: ['lb'], q: '« Tawwel bêlak » signifie :', choices: ['Allonge ta tête', 'Patience', 'Dépêche-toi', 'Bon appétit'], answer: 1 },
    ],
  },
];
