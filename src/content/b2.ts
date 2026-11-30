import { A, B, e } from './helpers';
import type { Lesson } from './types';

export const B2: Lesson[] = [
  {
    id: 'b2-medias',
    level: 'B2',
    title: 'Médias et mondes virtuels',
    axis: 'Axe « Citoyenneté et mondes virtuels » (cycle terminal)',
    objectives: ['Comprendre un titre de presse', 'Parler de l’information et des fake news', 'Utiliser la voix passive'],
    vocab: [
      e('l’information / les nouvelles', { msa: 'الأَخْبَار|al-akhbâr', dz: 'الأخبار|el-akhbâr', ma: 'الأخبار|l-akhbâr', tn: 'الأخبار|el-akhbâr', lb: 'الأخبار|el-akhbâr', sa: 'الأخبار|al-akhbâr', eg: 'الأخبار|el-akhbâr' }),
      e('une fausse information', { msa: 'خَبَرٌ كَاذِبٌ / إِشَاعَة|khabar kâdhib / ichâ3a', dz: 'خبر كذوب / فايك نيوز|khbar kdhûb / fake news', ma: 'خبر زايف|khbar zâyef', tn: 'خبر فالصو|khbar fâlSo', lb: 'خبر كذب / إشاعة|khabar kezb / ichê3a', sa: 'خبر كذب / إشاعة|khabar kidhb / ichâ3a', eg: 'إشاعة / خبر مفبرك|ichâ3a / khabar mfabrak' }),
      e('le journaliste', { msa: 'الصَّحَفِيّ|aS-SaHafî', dz: 'الصحفي / الجورناليست|eS-S7afi', ma: 'الصحافي|S-S7âfi', tn: 'الصحفي|eS-S7afi', lb: 'الصحافي|eS-Sa7âfi', sa: 'الصحفي|aS-Sa7afi', eg: 'الصحفي|eS-Sa7afi' }),
      e('la liberté d’expression', { msa: 'حُرِّيَّةُ التَّعْبِيرِ|Hurriyyat at-ta3bîr', dial: 'حرية التعبير|7urriyyet et-ta3bîr' }),
      e('a été publié', { msa: 'نُشِرَ|nuchira', dz: 'تنشر|tnchar', ma: 'تنشر|tnchar', tn: 'تنشر|tnchar', lb: 'انتشر / انْنَشر|inchar', sa: 'انْنشر|innachar', eg: 'اتنشر|itnachar' }),
      e('vérifier la source', { msa: 'التَّحَقُّقُ مِنَ المَصْدَرِ|at-taHaqquq mina l-maSdar', dz: 'تتأكد من المصدر|tit\'akked men el-maSdar', ma: 'تأكد من المصدر|t\'akked mn l-maSdar', tn: 'تثبّت في المصدر|tthabbet fil-maSdar', lb: 'تتأكد من المصدر|tit\'akkad men el-maSdar', sa: 'تتأكد من المصدر|tit\'akkad min al-maSdar', eg: 'تتأكد من المصدر|tet\'akked men el-maSdar' }),
      e('l’influenceur', { msa: 'المُؤَثِّر|al-mu\'aththir', dial: 'الإنفلونسر|l-influencer', sa: 'المؤثر / المشهور|al-mu\'aththir / al-mach-hûr', eg: 'الإنفلونسر|el-influencer' }),
      e('la vie privée', { msa: 'الحَيَاةُ الخَاصَّةُ / الخُصُوصِيَّة|al-Hayât al-khâSSa / al-khuSûSiyya', dial: 'الحياة الخاصة|l-7ayât l-khâSSa', lb: 'الخصوصية|el-khuSûSiyyeh', eg: 'الخصوصية|el-khoSoSeyya' }),
    ],
    dialogue: [
      A(e('Tu as vu la vidéo qui a été partagée hier ?', { msa: 'هَلْ رَأَيْتَ الفِيدْيُو الَّذِي نُشِرَ أَمْسِ؟|hal ra\'ayta l-vidyû lladhî nuchira amsi?', dz: 'شفت الفيديو لي تبارطاجا البارح؟|cheft el-vidéo lli tpartajat el-bâre7?', ma: 'شفتي الفيديو لي تبارطاجا البارح؟|chefti l-vidéo lli tpartajat l-bâre7?', tn: 'شفت الفيديو اللي تبارطاجا البارح؟|cheft el-vidéo elli tpartajat el-bêre7?', lb: 'شفت الفيديو اللي انتشر مبارح؟|cheft el-vidyo yalli intachar mbêre7?', sa: 'شفت المقطع اللي انتشر أمس؟|cheft al-maqTa3 illi intachar ams?', eg: 'شفت الفيديو اللي اتنشر امبارح؟|cheft el-vidyo elli itnachar embâre7?' })),
      B(e('Oui, mais c’est une fausse info ! Il faut toujours vérifier la source.', { msa: 'نَعَمْ، لَكِنَّهُ خَبَرٌ كَاذِبٌ! يَجِبُ دَائِمًا التَّحَقُّقُ مِنَ المَصْدَرِ.|na3am, lâkinnahu khabarun kâdhib! yajibu dâ\'iman at-taHaqququ mina l-maSdar.', dz: 'إيه، بصح راهو خبر كذوب! لازم ديما تتأكد من المصدر.|îh, beSSa7 râhu khbar kdhûb! lâzem dîma tit\'akked men el-maSdar.', ma: 'واه، ولكن خبر زايف! خاصك ديما تأكد من المصدر.|wâh, walâkin khbar zâyef! khaSSek dîma t\'akked mn l-maSdar.', tn: 'إيه، أما خبر فالصو! لازم ديما تثبّت في المصدر.|îh, amma khbar fâlSo! lâzem dîma tthabbet fil-maSdar.', lb: 'إيه، بس كذب! لازم دايمًا تتأكد من المصدر.|êh, bass kezb! lêzem dêyman tit\'akkad men el-maSdar.', sa: 'إيه، بس كذب! لازم دايم تتأكد من المصدر.|êh, bass kidhb! lâzim dâyim tit\'akkad min al-maSdar.', eg: 'أيوه، بس دي إشاعة! لازم دايمًا تتأكد من المصدر.|aywa, bass di ichâ3a! lâzem dayman tet\'akked men el-maSdar.' })),
    ],
    grammar: {
      msa: [
        {
          title: 'La voix passive (al-majhûl)',
          body: "Au passé : voyelles u – i : كَتَبَ kataba → كُتِبَ kutiba (a été écrit), نَشَرَ nachara → نُشِرَ nuchira (a été publié).\nAu présent : voyelles u – a : يَكْتُبُ yaktubu → يُكْتَبُ yuktabu (est écrit).\nL'agent n'est généralement pas exprimé. Dans la presse on utilise aussi la tournure تَمَّ + masdar : تَمَّ نَشْرُ الخَبَرِ tamma nachru l-khabar (la nouvelle a été publiée).",
        },
        {
          title: 'Les pronoms relatifs',
          body: "- الَّذِي alladhî (m. sing.), الَّتِي allatî (f. sing.)\n- اللَّذَانِ / اللَّتَانِ (duel), الَّذِينَ alladhîna (m. pl.), اللَّوَاتِي / اللَّاتِي (f. pl.)\nOn ne les emploie qu'après un antécédent défini : الفِيدْيُو الَّذِي نُشِرَ. Après un indéfini, pas de relatif : فِيدْيُو نُشِرَ أَمْسِ (une vidéo publiée hier).",
        },
      ],
      dz: [{ title: 'Passif et relatif en darja', body: "Passif avec le préfixe t(e)- / tt- : tkteb (a été écrit), tnchar (a été publié). Relatif invariable : « lli » : el-vidéo lli cheft." }],
      ma: [{ title: 'Passif et relatif en darija', body: "Passif en t- / tt- : tktbat (elle a été écrite), ttkla (a été mangé). Relatif invariable : « lli »." }],
      tn: [{ title: 'Passif et relatif en tunisien', body: "Passif en t- / n- : tkteb, tnchar. Relatif invariable : « elli »." }],
      lb: [{ title: 'Passif et relatif en libanais', body: "Passif avec n- ou t- (forme VII / V) : nkatab (a été écrit), nchar / intachar. Relatif invariable : « yalli » / « lli »." }],
      sa: [{ title: 'Passif et relatif en saoudien', body: "Passif avec n- (forme VII) : inkatab, innachar. Relatif : « illi »." }],
      eg: [{ title: 'Passif et relatif en égyptien', body: "Passif avec it- : itkatab (a été écrit), itnachar (a été publié). Relatif invariable : « elli »." }],
    },
    texts: {
      msa: {
        title: 'الأَخْبَارُ الكَاذِبَةُ — Les fausses informations',
        ar: 'تَنْتَشِرُ الأَخْبَارُ الكَاذِبَةُ عَلَى شَبَكَاتِ التَّوَاصُلِ الاجْتِمَاعِيِّ بِسُرْعَةٍ تَفُوقُ سُرْعَةَ الأَخْبَارِ الصَّحِيحَةِ، وَفْقًا لِعَدَدٍ مِنَ الدِّرَاسَاتِ. وَيُعْزَى ذَلِكَ إِلَى أَنَّهَا غَالِبًا مَا تُثِيرُ مَشَاعِرَ قَوِيَّةً كَالخَوْفِ أَوِ الغَضَبِ. لِذَلِكَ، تَمَّ إِطْلَاقُ مُبَادَرَاتٍ فِي عِدَّةِ دُوَلٍ عَرَبِيَّةٍ لِتَعْلِيمِ الشَّبَابِ التَّرْبِيَةَ الإِعْلَامِيَّةَ، أَيْ كَيْفِيَّةَ التَّحَقُّقِ مِنَ المَصَادِرِ وَالتَّمْيِيزِ بَيْنَ الرَّأْيِ وَالخَبَرِ.',
        fr: "Les fausses informations se propagent sur les réseaux sociaux plus vite que les vraies, selon plusieurs études. Cela s'explique par le fait qu'elles suscitent souvent des émotions fortes comme la peur ou la colère. C'est pourquoi des initiatives ont été lancées dans plusieurs pays arabes pour enseigner aux jeunes l'éducation aux médias, c'est-à-dire comment vérifier les sources et distinguer l'opinion de l'information.",
      },
    },
    culture: "La chaîne Al Jazeera (Qatar, 1996) a révolutionné le paysage médiatique arabe. Aujourd'hui, les « influenceurs » du Golfe, d'Égypte et du Maghreb s'expriment surtout en dialecte, alors que la presse écrite et les journaux télévisés restent en arabe standard.",
    exercises: [
      { only: ['msa'], q: 'Le passif de « كَتَبَ » au passé :', choices: ['كَاتَبَ', 'كُتِبَ', 'اِنْكَتَبَ', 'يُكْتَبُ'], answer: 1 },
      { only: ['msa'], q: 'Relatif pour un antécédent masculin pluriel humain :', choices: ['الَّذِي', 'الَّتِي', 'الَّذِينَ', 'اللَّوَاتِي'], answer: 2 },
      { only: ['msa'], q: '« Une vidéo publiée hier » :', choices: ['فِيدْيُو الَّذِي نُشِرَ أَمْسِ', 'فِيدْيُو نُشِرَ أَمْسِ', 'الفِيدْيُو نُشِرَ أَمْسِ', 'فِيدْيُو الَّتِي نُشِرَتْ'], answer: 1, explain: 'Pas de relatif après un antécédent indéfini.' },
      { only: ['eg'], q: '« A été publié » en égyptien :', choices: ['nuchira', 'itnachar', 'tnchar', 'innachar'], answer: 1 },
    ],
  },

  {
    id: 'b2-generations',
    level: 'B2',
    title: 'Générations, fêtes et traditions',
    axis: 'Axe « Vivre entre générations » / « Le passé dans le présent »',
    objectives: ['Décrire une fête traditionnelle', 'Comparer hier et aujourd’hui', 'Utiliser l’imparfait (kâna + présent)'],
    vocab: [
      e('la fête (religieuse)', { msa: 'العِيد|al-3îd', dz: 'العيد|el-3îd', ma: 'العيد|l-3îd', tn: 'العيد|el-3îd', lb: 'العيد|el-3îd', sa: 'العيد|al-3îd', eg: 'العيد|el-3îd' }),
      e('le mariage (fête)', { msa: 'حَفْلُ الزِّفَافِ|Haflu z-zifâf', dz: 'العرس|el-3ors', ma: 'العرس|l-3ers', tn: 'العرس|el-3ors', lb: 'العرس|el-3ers', sa: 'الزواج / العرس|az-zawâj', eg: 'الفرح|el-fara7' }),
      e('les traditions', { msa: 'التَّقَالِيد|at-taqâlîd', dz: 'التقاليد / العادات|et-tqâlîd / el-3âdât', ma: 'العادات|l-3âdât', tn: 'العادات|el-3âdêt', lb: 'العادات والتقاليد|el-3âdât wet-ta\'âlîd', sa: 'العادات والتقاليد|al-3âdât wat-tagâlîd', eg: 'العادات والتقاليد|el-3adât wet-ta\'alîd' }),
      e('autrefois', { msa: 'فِي المَاضِي / قَدِيمًا|fî l-mâDî / qadîman', dz: 'بكري|bekri', ma: 'زمان|zmân', tn: 'بكري|bekri', lb: 'زمان|zamên', sa: 'زمان / أوّل|zamân / awwal', eg: 'زمان|zamân' }),
      e('les jeunes', { msa: 'الشَّبَاب|ach-chabâb', dial: 'الشباب|ch-chbâb', lb: 'الشباب|ech-chabâb', sa: 'الشباب|ach-chabâb', eg: 'الشباب|ech-chabâb' }),
      e('les anciens', { msa: 'كِبَارُ السِّنِّ|kibâr as-sinn', dz: 'الشيوخ / لكبار|ech-chyûkh / el-kbâr', ma: 'الكبار / الشيباني|l-kbâr / ch-chibâni', tn: 'الكبار|el-kbâr', lb: 'الختيارية|el-khityâriyyeh', sa: 'الشيّاب|ach-chiyyâb', eg: 'الكبار|el-kobâr' }),
      e('le respect', { msa: 'الاحْتِرَام|al-iHtirâm', dial: 'الاحترام / الحشمة|l-i7tirâm / l-7achma', lb: 'الاحترام|el-i7tirâm', sa: 'الاحترام|al-i7tirâm', eg: 'الاحترام|el-e7terâm' }),
      e('Bonne fête !', { msa: 'عِيدٌ مُبَارَكٌ!|3îdun mubârak!', dz: 'صحّة عيدكم!|Sa77a 3îdkum!', ma: 'عيد مبارك سعيد!|3îd mbârek s3îd!', tn: 'عيدك مبروك!|3îdek mabrûk!', lb: 'كل عام وإنتو بخير!|kell 3âm w ento b-khêr!', sa: 'عيدكم مبارك!|3îdkum mubârak!', eg: 'كل سنة وإنت طيب!|kull sana w enta Tayyeb!' }),
    ],
    dialogue: [
      A(e('Comment fêtait-on l’Aïd autrefois ?', { msa: 'كَيْفَ كَانَ النَّاسُ يَحْتَفِلُونَ بِالعِيدِ فِي المَاضِي؟|kayfa kâna n-nâsu yaHtafilûna bi-l-3îdi fî l-mâDî?', dz: 'كيفاش كانو يعيدو بكري؟|kifâch kânu y3ayydu bekri?', ma: 'كيفاش كانو كيعيدو زمان؟|kifâch kânu kay3ayydu zmân?', tn: 'كيفاش كانو يعيدو بكري؟|kifêch kênu y3ayydu bekri?', lb: 'كيف كانو يعيّدو زمان؟|kîf kêno y3ayydo zamên?', sa: 'كيف كانوا يعيّدون زمان؟|kêf kânaw y3ayydûn zamân?', eg: 'كانوا بيحتفلوا بالعيد إزاي زمان؟|kânu biye7tefelu bel-3îd izzây zamân?' })),
      B(e('Toute la famille se réunissait chez les grands-parents, et les enfants recevaient de l’argent.', { msa: 'كَانَتِ العَائِلَةُ كُلُّهَا تَجْتَمِعُ عِنْدَ الأَجْدَادِ، وَكَانَ الأَطْفَالُ يَحْصُلُونَ عَلَى العِيدِيَّةِ.|kânati l-3â\'ilatu kulluhâ tajtami3u 3inda l-ajdâd, wa kâna l-aTfâlu yaHSulûna 3alâ l-3îdiyya.', dz: 'كانت العايلة كامل تتلم عند جدّي، والذراري كانو يدّو الدراهم.|kânet el-3âyla kâmel tetlemm 3and jeddi, w edh-dhrâri kânu yeddu ed-drâham.', ma: 'كانت العائلة كاملة كتجمع عند جدّي، والدراري كانو كياخدو فلوس العيد.|kânet l-3â\'ila kâmla katjme3 3nd jeddi, w d-drâri kânu kayâkhdu flûs l-3îd.', tn: 'كانت العايلة الكل تتلم عند جدّي، والصغار ياخذو المهبة.|kênet el-3âyla el-kull tetlemm 3and jeddi, w eS-Sghâr yêkhdhu el-mahba.', lb: 'كانت كل العيلة تجتمع عند جدّو وتيتا، والولاد ياخدو عيدية.|kênet kell el-3ayleh tejtimi3 3and jeddo w têta, wel-wlêd yêkhdo 3îdiyyeh.', sa: 'كانت العايلة كلها تجتمع عند الجد، والعيال ياخذون العيدية.|kânat al-3âyla kullaha tijtimi3 3ind al-jadd, wal-3iyâl yâkhdhûn al-3îdiyya.', eg: 'العيلة كلها كانت بتتلم عند جدّي، والعيال كانوا بياخدوا العيدية.|el-3êla kollaha kânet bitetlamm 3and geddi, wel-3eyâl kânu biyakhdu el-3îdeyya.' })),
      A(e('Et aujourd’hui, ça a changé ?', { msa: 'وَهَلْ تَغَيَّرَ ذَلِكَ اليَوْمَ؟|wa hal taghayyara dhâlika l-yawm?', dz: 'واليوم، تبدّل؟|w el-yûm, tbeddel?', ma: 'واليوم، تبدّل شي حاجة؟|w l-yûm, tbeddel chi 7âja?', tn: 'واليوم، تبدّل؟|w el-yûm, tbeddel?', lb: 'وهلّق، تغيّر شي؟|w halla\', tghayyar chi?', sa: 'والحين، تغيّر شي؟|w al-7în, tghayyar chi?', eg: 'والنهارده، اتغيّر حاجة؟|w en-nahârda, itghayyar 7âga?' })),
      B(e('Un peu : maintenant on envoie souvent les vœux par message !', { msa: 'قَلِيلًا: الآنَ نُرْسِلُ التَّهَانِيَ غَالِبًا عَبْرَ الرَّسَائِلِ!|qalîlan: al-âna nursilu t-tahâniya ghâliban 3abra r-rasâ\'il!', dz: 'شوية: درك نبعثو المبروك غير في الميساجات!|chwiya: dork neb3thu el-mabrûk ghîr f el-messages!', ma: 'شوية: دابا كنصيفطو المباركة غير فالميساجات!|chwiya: dâba kanSayfTu l-mbârka ghîr f l-messages!', tn: 'شوية: توّا نبعثو التهاني في الميساجات!|chwayya: tawwa nab3thu et-tahêni fil-messages!', lb: 'شوي: هلّق منبعت المعايدة بالمسج!|chway: halla\' mnib3at el-m3âyadeh bel-message!', sa: 'شوي: الحين نرسل التهاني بالواتساب!|chwayy: al-7în nirsil at-tahâni bil-WhatsApp!', eg: 'شوية: دلوقتي بنبعت التهاني في الرسايل!|chwayya: delwa\'ti binib3at et-tahâni fir-rasâyel!' })),
    ],
    grammar: {
      msa: [
        {
          title: "L'imparfait : kâna + présent",
          body: "Pour une action habituelle ou en cours dans le passé : كَانَ + muDâri3 :\n- كَانَ يَدْرُسُ kâna yadrusu : il étudiait\n- كُنْتُ أَلْعَبُ kuntu al3abu : je jouais\nكَانَ s'accorde avec le sujet ; s'il précède un sujet pluriel exprimé, il reste au singulier (accord de la phrase verbale) : كَانَ الأَطْفَالُ يَلْعَبُونَ.",
        },
        {
          title: '« Kâna » et ses sœurs',
          body: "كَانَ et ses sœurs mettent l'attribut à l'accusatif : كَانَ الجَوُّ جَمِيلًا (il faisait beau).\nSœurs : أَصْبَحَ aSbaHa (devenir), صَارَ Sâra (devenir), مَا زَالَ mâ zâla (être encore), لَيْسَ laysa (ne pas être), ظَلَّ Zalla (rester), بَاتَ (finir par)…",
        },
      ],
      dz: [{ title: "L'imparfait en darja", body: "kân + présent : kunt nel3ab (je jouais), kânu yeddu (ils prenaient). « mâ zâl » = encore : mâ zâl yeskun hna (il habite encore ici)." }],
      ma: [{ title: "L'imparfait en darija", body: "kân + ka- + présent : kunt kanel3ab (je jouais). « bâqi » = encore : bâqi kayskun hna." }],
      tn: [{ title: "L'imparfait en tunisien", body: "kân + présent : kunt nel3eb (je jouais). « mâzêl » = encore." }],
      lb: [{ title: "L'imparfait en libanais", body: "kân + présent avec b- ou 3am : kent el3ab / kent 3am el3ab (je jouais). « ba3d » / « lessa » = encore." }],
      sa: [{ title: "L'imparfait en saoudien", body: "kân + présent : kunt al3ab (je jouais). « lâ zâl » / « tawwah » = encore / tout juste." }],
      eg: [{ title: "L'imparfait en égyptien", body: "kân + b- + présent : kont bal3ab (je jouais). « lessa » = encore." }],
    },
    texts: {
      msa: {
        title: 'عِيدُ الأَضْحَى — L’Aïd al-Adha',
        ar: 'يُعَدُّ عِيدُ الأَضْحَى مِنْ أَهَمِّ المُنَاسَبَاتِ فِي العَالَمِ الإِسْلَامِيِّ. فِي صَبَاحِ العِيدِ، يَلْبَسُ النَّاسُ ثِيَابًا جَدِيدَةً وَيَتَوَجَّهُونَ إِلَى الصَّلَاةِ، ثُمَّ يَتَبَادَلُونَ الزِّيَارَاتِ وَالتَّهَانِيَ. وَكَانَتِ الأُسَرُ قَدِيمًا تَقْضِي أَيَّامًا كَامِلَةً مَعًا، أَمَّا اليَوْمَ فَقَدْ قَلَّصَتِ الحَيَاةُ الحَدِيثَةُ هَذِهِ اللِّقَاءَاتِ، وَإِنْ ظَلَّ العِيدُ رَمْزًا لِلتَّضَامُنِ وَصِلَةِ الرَّحِمِ.',
        fr: "L'Aïd al-Adha est considéré comme l'une des occasions les plus importantes du monde musulman. Le matin de l'Aïd, les gens mettent des vêtements neufs et se rendent à la prière, puis échangent visites et vœux. Autrefois, les familles passaient des jours entiers ensemble ; aujourd'hui, la vie moderne a réduit ces rencontres, même si l'Aïd reste un symbole de solidarité et de liens familiaux.",
      },
    },
    culture: "Les formules de vœux varient : « 3îd mubârak » partout, « kull 3âm wa antum bi-khayr » (que chaque année vous trouve en bonne santé) au Machrek, « Sa77a 3îdkum » en Algérie. Les fêtes chrétiennes (Noël, Pâques) sont aussi des jours fériés au Liban et en Égypte, où l'on se souhaite les mêmes formules.",
    exercises: [
      { only: ['msa'], q: '« Je jouais » se dit :', choices: ['لَعِبْتُ', 'كُنْتُ أَلْعَبُ', 'سَأَلْعَبُ', 'أَلْعَبُ'], answer: 1 },
      { only: ['msa'], q: 'Dans « كَانَ الجَوُّ جَمِيلًا », « جَمِيلًا » est :', choices: ['au nominatif', 'à l’accusatif (khabar de kâna)', 'au génitif', 'un verbe'], answer: 1 },
      { only: ['lb', 'eg'], q: 'Formule de vœux courante au Machrek :', choices: ['Sa77a 3îdkum', 'kull sana w enta Tayyeb', 'y3aychek', 'bslâma'], answer: 1 },
    ],
  },

  {
    id: 'b2-environnement',
    level: 'B2',
    title: 'Environnement et innovations',
    axis: 'Axe « Innovations scientifiques et responsabilité » (cycle terminal)',
    objectives: ['Parler du climat et de l’eau', 'Exprimer la cause et la conséquence', 'Utiliser le masdar'],
    vocab: [
      e('l’environnement', { msa: 'البِيئَة|al-bî\'a', dial: 'البيئة / لونفيرونمون|l-bî\'a', lb: 'البيئة|el-bî\'a', sa: 'البيئة|al-bî\'a', eg: 'البيئة|el-bî\'a' }),
      e('le réchauffement climatique', { msa: 'الاحْتِبَاسُ الحَرَارِيُّ|al-iHtibâs al-Harârî', dial: 'الاحتباس الحراري|l-i7tibâs l-7arâri', eg: 'الاحتباس الحراري|el-e7tebâs el-7arâri' }),
      e('la sécheresse', { msa: 'الجَفَاف|al-jafâf', dz: 'الجفاف / الشتا ما صبّتش|ej-jfâf', ma: 'الجفاف|j-jafâf', tn: 'الجفاف|ej-jfêf', lb: 'الجفاف|ej-jafâf', sa: 'الجفاف|al-jafâf', eg: 'الجفاف|eg-gafâf' }),
      e('l’énergie solaire', { msa: 'الطَّاقَةُ الشَّمْسِيَّةُ|aT-Tâqa ach-chamsiyya', dial: 'الطاقة الشمسية|T-Tâqa ch-chamsiyya', eg: 'الطاقة الشمسية|eT-Tâ\'a ech-chamseyya' }),
      e('la pollution', { msa: 'التَّلَوُّث|at-talawwuth', dz: 'التلوث / البولوسيون|et-talawwuth', ma: 'التلوث|t-telewwut', tn: 'التلوث|et-tlawwuth', lb: 'التلوث|et-talawwos', sa: 'التلوث|at-talawwuth', eg: 'التلوث|et-talawwos' }),
      e('économiser l’eau', { msa: 'تَرْشِيدُ اسْتِهْلَاكِ المَاءِ|tarchîd istihlâk al-mâ\'', dz: 'نقتصدو الما|neqteSdu el-mâ', ma: 'نقتاصدو فالما|nqteSdu f l-mâ', tn: 'نقتصدو في الما|neqteSdu fil-mê', lb: 'نوفّر المي|nwaffer el-mayy', sa: 'نوفّر الموية|nwaffir al-mûya', eg: 'نوفّر المية|nwaffar el-mayya' }),
      e('à cause de', { msa: 'بِسَبَبِ|bi-sababi', dz: 'بسبة|b sebba', ma: 'بسباب|b sbâb', tn: 'بسبب|b sabab', lb: 'بسبب|b sabab', sa: 'بسبب|b sabab', eg: 'بسبب|b sabab' }),
      e('c’est pourquoi', { msa: 'لِذَلِكَ|li-dhâlika', dz: 'على هاذ الشي|3la hâdh ech-chi', ma: 'داكشي علاش|dâkchi 3lâch', tn: 'على خاطر هكا|3la khâTer haka', lb: 'منشان هيك|minchên hêk', sa: 'عشان كذا|3achân kidha', eg: 'عشان كده|3achân kida' }),
    ],
    dialogue: [
      A(e('Il n’a presque pas plu cette année.', { msa: 'لَمْ تَمْطُرْ تَقْرِيبًا هَذِهِ السَّنَةَ.|lam tamTur taqrîban hâdhihi s-sana.', dz: 'ما صبّتش الشتا تقريبًا هاد العام.|ma Sabbetch ech-chta taqrîban hâd el-3âm.', ma: 'ما طاحتش الشتا تقريبًا هاد العام.|ma Tâ7etch ch-chta taqrîban hâd l-3âm.', tn: 'ما صبّتش المطر تقريب العام هذا.|ma Sabbetech el-maTar taqrîb el-3âm hêdha.', lb: 'ما شتّت تقريبًا هالسنة.|ma chattet ta\'rîban has-seneh.', sa: 'ما مطرت تقريبًا هالسنة.|ma maTarat tagrîban has-sana.', eg: 'الدنيا ما مطرتش تقريبًا السنة دي.|ed-donya ma maTaretch ta\'rîban es-sana di.' })),
      B(e('Oui, à cause du réchauffement climatique. C’est pourquoi il faut économiser l’eau.', { msa: 'نَعَمْ، بِسَبَبِ الاحْتِبَاسِ الحَرَارِيِّ. لِذَلِكَ يَجِبُ تَرْشِيدُ اسْتِهْلَاكِ المَاءِ.|na3am, bi-sababi l-iHtibâsi l-Harârî. li-dhâlika yajibu tarchîdu stihlâki l-mâ\'.', dz: 'إيه، بسبة الاحتباس الحراري. على هاذ الشي لازم نقتصدو الما.|îh, b sebbet el-i7tibâs el-7arâri. 3la hâdh ech-chi lâzem neqteSdu el-mâ.', ma: 'واه، بسباب الاحتباس الحراري. داكشي علاش خاصنا نقتاصدو فالما.|wâh, b sbâb l-i7tibâs l-7arâri. dâkchi 3lâch khaSSna nqteSdu f l-mâ.', tn: 'إيه، بسبب الاحتباس الحراري. على خاطر هكا لازمنا نقتصدو في الما.|îh, b sabab el-i7tibâs el-7arâri. 3la khâTer haka lâzemna neqteSdu fil-mê.', lb: 'إيه، بسبب الاحتباس الحراري. منشان هيك لازم نوفّر المي.|êh, b sabab el-i7tibâs el-7arâri. minchên hêk lêzem nwaffer el-mayy.', sa: 'إيه، بسبب الاحتباس الحراري. عشان كذا لازم نوفّر الموية.|êh, b sabab al-i7tibâs al-7arâri. 3achân kidha lâzim nwaffir al-mûya.', eg: 'أيوه، بسبب الاحتباس الحراري. عشان كده لازم نوفّر المية.|aywa, b sabab el-e7tebâs el-7arâri. 3achân kida lâzem nwaffar el-mayya.' })),
    ],
    grammar: {
      msa: [
        {
          title: 'Le masdar (nom verbal)',
          body: "Le masdar exprime l'action elle-même (« le fait de… »). Forme I : schèmes variés à apprendre (دَرْس dars, كِتَابَة kitâba, ذَهَاب dhahâb). Formes dérivées : schèmes réguliers :\n- II تَفْعِيل : تَرْشِيد tarchîd (rationalisation)\n- III مُفَاعَلَة / فِعَال : مُشَارَكَة muchâraka\n- IV إِفْعَال : إِنْتَاج intâj (production)\n- V تَفَعُّل : تَلَوُّث talawwuth (pollution)\n- VIII افْتِعَال : احْتِبَاس iHtibâs\n- X اسْتِفْعَال : اسْتِهْلَاك istihlâk (consommation)\nLe masdar remplace souvent « an + verbe » dans le style journalistique.",
        },
        {
          title: 'Cause et conséquence',
          body: "- Cause : بِسَبَبِ + nom, لِأَنَّ + phrase nominale, نَظَرًا لِـ (étant donné), بِفَضْلِ (grâce à)\n- Conséquence : لِذَلِكَ (c'est pourquoi), مِمَّا أَدَّى إِلَى (ce qui a conduit à), وَبِالتَّالِي (par conséquent)",
        },
      ],
      dz: [{ title: 'Cause et conséquence en darja', body: "Cause : khâTer, 3lâ khâTer, b sebba. Conséquence : donc, 3la hâdh ech-chi, ya3ni. Les mots techniques (réchauffement, énergie) sont souvent dits en français." }],
      ma: [{ title: 'Cause et conséquence en darija', body: "Cause : 7it, 7îta, b sbâb. Conséquence : dâkchi 3lâch (c'est pour ça que), ya3ni." }],
      tn: [{ title: 'Cause et conséquence en tunisien', body: "Cause : khâTer, b sabab. Conséquence : 3la khâTer haka, ya3ni, donc." }],
      lb: [{ title: 'Cause et conséquence en libanais', body: "Cause : la\'ennu, b sabab. Conséquence : minchên hêk, ya3ni, la-hêk." }],
      sa: [{ title: 'Cause et conséquence en saoudien', body: "Cause : li\'ann, 3achân, b sabab. Conséquence : 3achân kidha, fa." }],
      eg: [{ title: 'Cause et conséquence en égyptien', body: "Cause : 3achân, la\'enn, b sabab. Conséquence : 3achân kida, 3alachân kida." }],
    },
    texts: {
      msa: {
        title: 'الطَّاقَةُ الشَّمْسِيَّةُ فِي المَغْرِبِ — L’énergie solaire au Maroc',
        ar: 'يُعَدُّ مُجَمَّعُ «نُور» لِلطَّاقَةِ الشَّمْسِيَّةِ قُرْبَ مَدِينَةِ وَرْزَازَاتَ مِنْ أَكْبَرِ المَشَارِيعِ مِنْ نَوْعِهِ فِي العَالَمِ. وَيَهْدِفُ هَذَا المَشْرُوعُ إِلَى تَقْلِيصِ اعْتِمَادِ البِلَادِ عَلَى الطَّاقَةِ المُسْتَوْرَدَةِ وَالحَدِّ مِنَ انْبِعَاثَاتِ الغَازَاتِ الدَّفِيئَةِ. وَتَسْعَى دُوَلٌ عَرَبِيَّةٌ أُخْرَى، كَالإِمَارَاتِ وَالسُّعُودِيَّةِ وَمِصْرَ، إِلَى الاسْتِثْمَارِ فِي الطَّاقَاتِ المُتَجَدِّدَةِ، مُسْتَفِيدَةً مِنْ وَفْرَةِ أَشِعَّةِ الشَّمْسِ.',
        fr: "Le complexe solaire « Noor », près de la ville de Ouarzazate, est considéré comme l'un des plus grands projets de ce type au monde. Ce projet vise à réduire la dépendance du pays à l'énergie importée et à limiter les émissions de gaz à effet de serre. D'autres pays arabes, comme les Émirats, l'Arabie saoudite et l'Égypte, cherchent à investir dans les énergies renouvelables, en tirant parti de l'abondance d'ensoleillement.",
      },
    },
    culture: "L'eau est une question vitale dans une région largement aride. Les systèmes traditionnels d'irrigation — foggaras en Algérie, khettaras au Maroc, aflaj à Oman — témoignent d'un savoir-faire millénaire. Le dessalement de l'eau de mer fournit aujourd'hui l'essentiel de l'eau potable dans le Golfe.",
    exercises: [
      { only: ['msa'], q: 'Le masdar de la forme X « اِسْتَهْلَكَ » est :', choices: ['تَهْلِيك', 'اِسْتِهْلَاك', 'مُسْتَهْلِك', 'إِهْلَاك'], answer: 1 },
      { only: ['msa'], q: '« Ce qui a conduit à » se dit :', choices: ['بِسَبَبِ', 'مِمَّا أَدَّى إِلَى', 'نَظَرًا لِـ', 'لِأَنَّ'], answer: 1 },
      { only: ['ma'], q: '« C’est pourquoi » en darija :', choices: ['dâkchi 3lâch', 'minchên hêk', '3achân kida', '3la khâTer haka'], answer: 0 },
    ],
  },

  {
    id: 'b2-debat',
    level: 'B2',
    title: 'Argumenter et débattre',
    axis: 'Axe « Espace privé et espace public » (cycle terminal)',
    objectives: ['Structurer une argumentation', 'Nuancer et concéder', 'Exprimer la condition irréelle'],
    vocab: [
      e('d’une part… d’autre part', { msa: 'مِنْ جِهَةٍ… وَمِنْ جِهَةٍ أُخْرَى|min jihatin… wa min jihatin ukhrâ', dial: 'من جهة… ومن جهة أخرى|men jiha… w men jiha khra', lb: 'من جهة… ومن جهة تانية|min jiheh… w min jiheh tênyeh', eg: 'من ناحية… ومن ناحية تانية|men nâ7ya… w men nâ7ya tânya' }),
      e('certes… mais', { msa: 'صَحِيحٌ أَنَّ… إِلَّا أَنَّ|SaHîHun anna… illâ anna', dz: 'صح… بصح|Sa77… beSSa7', ma: 'صحيح… ولكن|Sa7î7… walâkin', tn: 'صحيح… أما|Sa7î7… amma', lb: 'صحيح… بس|Sa7î7… bass', sa: 'صحيح… بس|Sa7î7… bass', eg: 'صحيح… بس|Sa7î7… bass' }),
      e('en revanche', { msa: 'فِي المُقَابِلِ|fî l-muqâbil', dial: 'بالمقابل|b l-muqâbil', lb: 'بالمقابل|bel-mu\'âbil', sa: 'بالمقابل|bil-mugâbil', eg: 'في المقابل|fil-mo\'âbel' }),
      e('en conclusion', { msa: 'خُلَاصَةُ القَوْلِ|khulâSat al-qawl', dz: 'في الأخير|f el-lekhkher', ma: 'فالأخير|f l-lekhkher', tn: 'في الآخر|fil-âkher', lb: 'بالآخر|bel-âkher', sa: 'بالأخير|bil-akhîr', eg: 'في الآخر|fil-âkher' }),
      e('si j’avais su…', { msa: 'لَوْ كُنْتُ أَعْلَمُ…|law kuntu a3lamu…', dz: 'كون كنت نعرف…|kûn kunt na3ref…', ma: 'كون كنت عارف…|kûn kunt 3âref…', tn: 'لو كان عرفت…|law kân 3reft…', lb: 'لو كنت بعرف…|law kent ba3ref…', sa: 'لو دريت…|law dirît…', eg: 'لو كنت أعرف…|law kont a3raf…' }),
      e('il est indispensable de…', { msa: 'مِنَ الضَّرُورِيِّ أَنْ…|mina D-Darûriyyi an…', dz: 'لازم…|lâzem…', ma: 'ضروري…|Darûri…', tn: 'لازم…|lâzem…', lb: 'ضروري…|Darûri…', sa: 'ضروري…|Darûri…', eg: 'ضروري…|Darûri…' }),
      e('l’argument', { msa: 'الحُجَّة|al-Hujja', dial: 'الحجة / الدليل|l-7ojja / d-dlîl', lb: 'الحجة|el-7ejjeh', sa: 'الحجة|al-7ujja', eg: 'الحجة|el-7ogga' }),
      e('convaincre', { msa: 'أَقْنَعَ / يُقْنِعُ|aqna3a / yuqni3u', dz: 'قنّع|qanna3', ma: 'قنع|qne3', tn: 'قنّع|qanna3', lb: 'قنع|\'ana3', sa: 'قنع|gina3', eg: 'أقنع|a\'na3' }),
    ],
    dialogue: [
      A(e('Faut-il interdire les téléphones à l’école ?', { msa: 'هَلْ يَجِبُ مَنْعُ الهَوَاتِفِ فِي المَدَارِسِ؟|hal yajibu man3u l-hawâtifi fî l-madâris?', dz: 'لازم نمنعو التيليفونات في المدرسة؟|lâzem nmen3u et-téléphonât f el-madrasa?', ma: 'واش خاص نمنعو التيليفونات فالمدرسة؟|wâch khaSS nmen3u t-téléphonât f l-mdrasa?', tn: 'لازم نمنعو التليفونات في المكتب؟|lâzem nemn3u et-téléphonêt fil-mektab?', lb: 'لازم نمنع التلفونات بالمدرسة؟|lêzem nimna3 et-telefonât bel-madraseh?', sa: 'لازم نمنع الجوالات في المدارس؟|lâzim nimna3 al-jawwâlât fil-madâris?', eg: 'لازم نمنع الموبايلات في المدارس؟|lâzem nimna3 el-mobaylât fil-madâres?' })),
      B(e('Certes, ils distraient les élèves, mais ils peuvent aussi être un outil d’apprentissage.', { msa: 'صَحِيحٌ أَنَّهَا تُلْهِي التَّلَامِيذَ، إِلَّا أَنَّهَا قَدْ تَكُونُ أَيْضًا أَدَاةً لِلتَّعَلُّمِ.|SaHîHun annahâ tulhî t-talâmîdh, illâ annahâ qad takûnu ayDan adâtan li-t-ta3allum.', dz: 'صح، يلهيو التلاميذ، بصح ينجمو يكونو وسيلة باش يتعلمو.|Sa77, ylahhîw et-tlâmîdh, beSSa7 ynejmu ykûnu wasîla bâch yt3allmu.', ma: 'صحيح كيلهيو التلاميذ، ولكن يمكن يكونو وسيلة باش يتعلمو.|Sa7î7 kaylahhîw t-tlâmîd, walâkin ymken ykûnu wasîla bâch yt3allmu.', tn: 'صحيح يلهيو التلامذة، أما ينجمو يكونو وسيلة للقراية.|Sa7î7 ylahhîw et-tlêmdha, amma ynajmu ykûnu wasîla lel-qrâya.', lb: 'صحيح بيلهو التلاميذ، بس فيهن يكونو وسيلة للتعلّم.|Sa7î7 biylahho et-talêmîz, bass fîhon ykûno wasîleh lat-ta3allom.', sa: 'صحيح تلهي الطلاب، بس ممكن تكون وسيلة للتعلّم.|Sa7î7 tilhi aT-Tullâb, bass mumkin tkûn wasîla lit-ta3allum.', eg: 'صحيح بتلهّي الطلبة، بس ممكن تبقى وسيلة للتعليم.|Sa7î7 bitlahhi eT-Talaba, bass mumken tib\'a wasîla lit-ta3lîm.' })),
      A(e('En conclusion, tout dépend de l’usage.', { msa: 'خُلَاصَةُ القَوْلِ، كُلُّ شَيْءٍ يَتَوَقَّفُ عَلَى طَرِيقَةِ الاسْتِعْمَالِ.|khulâSatu l-qawl, kullu chay\'in yatawaqqafu 3alâ Tarîqati l-isti3mâl.', dz: 'في الأخير، كلش على حساب كيفاش نستعملوهم.|f el-lekhkher, kullech 3la 7sâb kifâch nesta3mlûhum.', ma: 'فالأخير، كلشي على حساب كيفاش كنستعملوهم.|f l-lekhkher, kulchi 3la 7sâb kifâch kanst3mlûhom.', tn: 'في الآخر، كل شي على حساب كيفاش نستعملوهم.|fil-âkher, kull chay 3la 7sêb kifêch nesta3mlûhom.', lb: 'بالآخر، كل شي بيتوقّف عَ طريقة الاستعمال.|bel-âkher, kell chi byitwa\'\'af 3a Ta\'ît el-isti3mêl.', sa: 'بالأخير، كل شي على حسب الاستخدام.|bil-akhîr, kull chi 3ala 7asab al-istikhdâm.', eg: 'في الآخر، كل حاجة على حسب الاستخدام.|fil-âkher, koll 7âga 3ala 7asab el-estekhdâm.' })),
    ],
    grammar: {
      msa: [
        {
          title: "L'irréel avec لَوْ law",
          body: "لَوْ + passé, principale introduite par لَـ la- :\n- لَوْ دَرَسْتَ لَنَجَحْتَ law darasta la-najaHta : si tu avais étudié, tu aurais réussi\n- لَوْلَا + nom : « n'eût été… » : لَوْلَا المَطَرُ لَخَرَجْنَا (n'eût été la pluie, nous serions sortis)",
        },
        {
          title: 'Connecteurs argumentatifs',
          body: "- Concession : صَحِيحٌ أَنَّ… إِلَّا أَنَّ… (certes… néanmoins) ; رَغْمَ أَنَّ / عَلَى الرَّغْمِ مِنْ (bien que, malgré)\n- Addition : فَضْلًا عَنْ (outre), بِالإِضَافَةِ إِلَى\n- Opposition : بَيْنَمَا (tandis que), فِي حِينِ أَنَّ, أَمَّا… فَـ… (quant à…)\n- Conclusion : خُلَاصَةُ القَوْلِ, وَفِي الخِتَامِ",
        },
      ],
      dz: [{ title: "L'irréel en darja", body: "kûn + passé / kân… kûn… : kûn qrît, kûn nja7t (si j'avais étudié, j'aurais réussi)." }],
      ma: [{ title: "L'irréel en darija", body: "kûn + passé : kûn qrîti, kûn njeHti. Concession : wakha (même si) : wakha ghâli, ghâdi nchrîh (même si c'est cher, je l'achèterai)." }],
      tn: [{ title: "L'irréel en tunisien", body: "law kân + passé : law kân qrît, rânî nja7t. Concession : ma3 elli (bien que)." }],
      lb: [{ title: "L'irréel en libanais", body: "law + passé, principale avec kân : law darast, kent nja7t. Concession : ma3 ennu (bien que)." }],
      sa: [{ title: "L'irréel en saoudien", body: "law + passé : law darast, kân naja7t. Concession : ma3 innu." }],
      eg: [{ title: "L'irréel en égyptien", body: "law + kont + passé / présent : law kont zâkert, kont nege7t. Concession : ma3 enn." }],
    },
    texts: {
      msa: {
        title: 'الفَضَاءُ العَامُّ — L’espace public',
        ar: 'صَحِيحٌ أَنَّ المُدُنَ العَرَبِيَّةَ شَهِدَتْ تَوَسُّعًا عُمْرَانِيًّا كَبِيرًا، إِلَّا أَنَّ المَسَاحَاتِ الخَضْرَاءَ وَالفَضَاءَاتِ العَامَّةَ لَمْ تَتَطَوَّرْ بِالوَتِيرَةِ نَفْسِهَا. وَيَرَى عُلَمَاءُ الاجْتِمَاعِ أَنَّ هَذِهِ الفَضَاءَاتِ ضَرُورِيَّةٌ لِلحَيَاةِ المَدَنِيَّةِ، إِذْ تَسْمَحُ لِلْمُوَاطِنِينَ بِاللِّقَاءِ وَالحِوَارِ. وَلَوْ أُعْطِيَتِ الأَوْلَوِيَّةُ لِلْمُشَاةِ بَدَلًا مِنَ السَّيَّارَاتِ، لَأَصْبَحَتْ مُدُنُنَا أَكْثَرَ إِنْسَانِيَّةً.',
        fr: "Certes, les villes arabes ont connu une importante expansion urbaine, mais les espaces verts et les espaces publics ne se sont pas développés au même rythme. Les sociologues estiment que ces espaces sont indispensables à la vie civique, car ils permettent aux citoyens de se rencontrer et de dialoguer. Si la priorité avait été donnée aux piétons plutôt qu'aux voitures, nos villes seraient devenues plus humaines.",
      },
    },
    culture: "Le débat télévisé est un genre populaire dans le monde arabe (ex. émissions de type « al-ittijâh al-mu3âkis », « la direction opposée »). Dans un échange formel en arabe standard, on commence souvent par remercier l'interlocuteur et on cite volontiers proverbes et versets pour appuyer un argument.",
    exercises: [
      { only: ['msa'], q: '« Si tu avais étudié, tu aurais réussi » :', choices: ['إِذَا دَرَسْتَ نَجَحْتَ', 'لَوْ دَرَسْتَ لَنَجَحْتَ', 'إِنْ تَدْرُسْ تَنْجَحْ', 'لَنْ تَدْرُسَ'], answer: 1 },
      { only: ['msa'], q: 'Quel connecteur exprime la concession ?', choices: ['لِذَلِكَ', 'عَلَى الرَّغْمِ مِنْ', 'بِسَبَبِ', 'ثُمَّ'], answer: 1 },
      { only: ['ma'], q: '« wakha » en darija peut signifier :', choices: ['d’accord / même si', 'parce que', 'jamais', 'demain'], answer: 0 },
    ],
  },
];
