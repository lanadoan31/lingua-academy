// Week 22 · Day 3 — Reading: the horoscope and the city of tomorrow. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-etoile', fr: 'étoile', pos: 'noun', gender: 'f', article: 'l’', plural: 'étoiles', ipa: 'e.twal', en: 'star', vi: 'ngôi sao',
    ex: { fr: 'Ce soir, on verra les étoiles.', en: 'Tonight we will see the stars.', vi: 'Tối nay sẽ thấy sao.' }, note: null },
  { id: 'v-signe', fr: 'signe', pos: 'noun', gender: 'm', article: 'le', plural: 'signes', ipa: 'siɲ', en: 'sign (also of the zodiac)', vi: 'dấu hiệu; cung (hoàng đạo)',
    ex: { fr: 'Quel est ton signe ? — Poissons !', en: 'What’s your sign? — Pisces!', vi: 'Cung của cậu là gì? — Song Ngư!' }, note: null },
  { id: 'v-amour', fr: 'amour', pos: 'noun', gender: 'm', article: 'l’', plural: 'amours', ipa: 'a.muʁ', en: 'love', vi: 'tình yêu',
    ex: { fr: 'Côté amour, la semaine sera belle !', en: 'On the love side, the week will be lovely!', vi: 'Về đường tình duyên, tuần này sẽ đẹp!' }, note: L('From aimer (week 4). Côté amour… = as for love… (horoscope style).', 'Từ aimer (tuần 4). Côté amour… = về chuyện tình cảm… (văn phong tử vi).') },
  { id: 'v-argent', fr: 'argent', pos: 'noun', gender: 'm', article: 'l’', plural: 'argents', ipa: 'aʁ.ʒɑ̃', en: 'money; silver', vi: 'tiền; bạc',
    ex: { fr: 'L’argent ne fait pas le bonheur… mais il aide !', en: 'Money doesn’t buy happiness… but it helps!', vi: 'Tiền không mua được hạnh phúc… nhưng nó giúp ích!' }, note: L('la monnaie (week 19) is change: coins, or the money you get back.', 'la monnaie (tuần 19) là tiền lẻ: tiền xu, hoặc tiền được trả lại.') },
  { id: 'v-rencontre', fr: 'rencontre', pos: 'noun', gender: 'f', article: 'la', plural: 'rencontres', ipa: 'ʁɑ̃.kɔ̃tʁ', en: 'encounter, meeting', vi: 'cuộc gặp gỡ',
    ex: { fr: 'Vous ferez une belle rencontre jeudi.', en: 'You will have a lovely encounter on Thursday.', vi: 'Thứ năm bạn sẽ có một cuộc gặp gỡ thú vị.' }, note: L('From rencontrer (week 13). faire une rencontre = to meet someone new.', 'Từ rencontrer (tuần 13). faire une rencontre = gặp một người mới.') },
  { id: 'v-arbre', fr: 'arbre', pos: 'noun', gender: 'm', article: 'l’', plural: 'arbres', ipa: 'aʁbʁ', en: 'tree', vi: 'cái cây',
    ex: { fr: 'La ville plantera mille arbres.', en: 'The city will plant a thousand trees.', vi: 'Thành phố sẽ trồng một nghìn cây xanh.' }, note: L('You climbed them in week 15: grimper aux arbres !', 'Bạn đã trèo lên chúng ở tuần 15: grimper aux arbres !') },
  { id: 'v-planter', fr: 'planter', pos: 'verb', ipa: 'plɑ̃.te', en: 'to plant', vi: 'trồng',
    ex: { fr: 'On plantera des arbres dans chaque rue.', en: 'Trees will be planted in every street.', vi: 'Người ta sẽ trồng cây trên mỗi con phố.' }, note: null },
  { id: 'v-electrique', fr: 'électrique', pos: 'adjective', ipa: 'e.lɛk.tʁik', en: 'electric', vi: 'chạy điện',
    ex: { fr: 'Les bus de la ville seront électriques.', en: 'The city’s buses will be electric.', vi: 'Xe buýt của thành phố sẽ chạy điện.' }, note: null },
];

const day = {
  ...meta(22, 3, 'a2', L('The stars and the city: reading the future', 'Những vì sao và thành phố: đọc về tương lai')),
  prerequisites: ['fr-a2-w22-d02'],
  outcomes: [
    { id: 'o-read-horoscope', ...L('Read a horoscope: predictions with the futur simple, in love, work and health.', 'Đọc tử vi: các dự đoán với futur simple, về tình yêu, công việc và sức khỏe.') },
    { id: 'o-read-city', ...L('Read a short article about city plans for the future.', 'Đọc một bài báo ngắn về kế hoạch tương lai của thành phố.') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w22d03-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 6, 60: 8 }, outcomes: ['o-read-horoscope'],
      title: L('New words: stars and streets', 'Từ mới: những vì sao và những con phố'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w22d03-v-match', 'vocabulary', 'future', L('Match each word with its meaning.', 'Nối mỗi từ với nghĩa của nó.'),
          [['l’étoile', L('the star', 'ngôi sao')], ['l’amour', L('love', 'tình yêu')], ['l’argent', L('money', 'tiền')],
           ['la rencontre', L('the encounter', 'cuộc gặp gỡ')], ['l’arbre', L('the tree', 'cái cây')], ['électrique', L('electric', 'chạy điện')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w22d03-v-e1', 'vocabulary', 'future', L('argent ou monnaie ? « Je n’ai pas assez d’… pour ce voyage. »', 'argent hay monnaie? « Je n’ai pas assez d’… pour ce voyage. »'), ['argent', 'monnaie'], 0, L('Money in general: l’argent.', 'Tiền nói chung: l’argent.')),
      ],
    },
    {
      id: 'w22d03-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 8, 60: 10 }, outcomes: ['o-read-horoscope'],
      title: L('Grammar: the language of predictions', 'Ngữ pháp: ngôn ngữ của lời tiên đoán'),
      grammarTopic: { id: 'g-predictions', level: 'a2', title: L('Predictions: the futur simple in horoscopes and news', 'Dự đoán: futur simple trong tử vi và tin tức') },
      steps: [
        info('w22d03-g-i1', L('Who speaks in the future tense?', 'Ai nói bằng thì tương lai?'), [
          { t: 'p', text: L('Two kinds of texts live in the futur simple: predictions (the horoscope, the forecast) and official plans (the city, the school): Vous ferez une belle rencontre. La ville plantera mille arbres. Spot the endings (plantera, ferez, seront) to know you are reading about the future.', 'Hai loại văn bản sống bằng futur simple: lời tiên đoán (tử vi, dự báo) và kế hoạch chính thức (thành phố, nhà trường): Vous ferez une belle rencontre. La ville plantera mille arbres. Nhận ra các đuôi tương lai (plantera, ferez, seront) là biết bạn đang đọc về tương lai.') },
          { t: 'tip', text: L('Horoscopes speak to vous and love three topics: l’amour, le travail, la santé — and a mysterious belle rencontre.', 'Tử vi nói với vous và mê ba chủ đề: l’amour, le travail, la santé — và một cuộc gặp gỡ bí ẩn belle rencontre.') },
        ]),
        mcq('w22d03-g-e1', 'grammar', 'future', L('Horoscope : « Vous … une semaine formidable ! » (avoir, futur simple)', 'Tử vi: « Vous … une semaine formidable ! » (avoir, futur simple)'), ['avez', 'aurez', 'auriez'], 1, L('avoir → vous aurez.', 'avoir → vous aurez.')),
        text('w22d03-g-e2', 'grammar', 'future', L('Complete with faire in the futur simple: Jeudi, vous ___ une belle rencontre.', 'Hoàn thành với faire ở futur simple: Jeudi, vous ___ une belle rencontre.'), ['ferez'], L('faire → ferez.', 'faire → ferez.'), { frame: 'Jeudi, vous ___ une belle rencontre.' }),
        mcq('w22d03-g-e3', 'grammar', 'future', L('La ville … mille arbres en 2030. (planter, futur simple)', 'La ville … mille arbres en 2030. (planter, futur simple)'), ['plante', 'plantera', 'planteront'], 1, L('la ville (singular) → plantera.', 'la ville (số ít) → plantera.')),
        text('w22d03-g-e4', 'grammar', 'future', L('Complete with être in the futur simple: Les nouveaux bus ___ électriques.', 'Hoàn thành với être ở futur simple: Les nouveaux bus ___ électriques.'), ['seront'], L('être → ils seront.', 'être → ils seront.'), { frame: 'Les nouveaux bus ___ électriques.' }),
      ],
    },
    {
      id: 'w22d03-read', type: 'reading', skill: 'reading', minutes: { 45: 18, 60: 24 }, outcomes: ['o-read-horoscope', 'o-read-city'],
      title: L('Reading: your week, your city', 'Đọc: tuần của bạn, thành phố của bạn'),
      steps: [
        { id: 'w22d03-r-text1', kind: 'reading', heading: L('Votre horoscope de la semaine', 'Votre horoscope de la semaine'), words: 90, origin: 'original',
          intro: L('From the last page of a (fictional) free magazine — to read with a smile.', 'Từ trang cuối của một tạp chí miễn phí (hư cấu) — đọc cho vui.'),
          paras: [
            '{{Poissons|a-poissons}} (19 février – 20 mars) — Côté amour, la semaine sera belle : vous ferez une rencontre importante près d’un café. Travail : vous finirez enfin ce grand projet. Santé : dormez plus !',
            '{{Bélier|a-belier}} (21 mars – 19 avril) — Vous aurez de l’{{énergie|a-energie}} pour trois ! Mais attention à l’argent : vous ne devrez pas tout acheter cette semaine. Un ami vous téléphonera pour demander quelque chose — vous direz oui.',
            '{{Taureau|a-taureau}} (20 avril – 20 mai) — Les étoiles seront avec vous. Vous {{recevrez|a-recevrez}} une bonne nouvelle par téléphone, et le week-end sera parfait pour un pique-nique. Verrez-vous un vieil ami ? Sûrement !'],
          annotations: {
            'a-poissons': { fr: 'Poissons', en: 'Pisces', vi: 'cung Song Ngư', note: null },
            'a-belier': { fr: 'Bélier', en: 'Aries', vi: 'cung Bạch Dương', note: null },
            'a-taureau': { fr: 'Taureau', en: 'Taurus', vi: 'cung Kim Ngưu', note: null },
            'a-recevrez': { fr: 'recevoir (vous recevrez)', en: 'to receive (you will receive)', vi: 'nhận (bạn sẽ nhận)', note: null },
            'a-energie': { fr: 'l’énergie', en: 'energy', vi: 'năng lượng', note: null } } },
        mcq('w22d03-r-q1', 'reading', 'future', L('For Pisces, what will happen near a café?', 'Với Song Ngư, điều gì sẽ xảy ra gần một quán cà phê?'), ['A storm', 'An important encounter', 'A money problem'], 1, L('vous ferez une rencontre importante près d’un café.', 'vous ferez une rencontre importante près d’un café.'), { optionsVi: ['Một cơn dông', 'Một cuộc gặp gỡ quan trọng', 'Một vấn đề tiền bạc'] }),
        mcq('w22d03-r-q2', 'reading', 'future', L('What must Aries be careful about?', 'Bạch Dương phải cẩn thận điều gì?'), ['Money', 'Health', 'Work'], 0, L('attention à l’argent.', 'attention à l’argent.'), { optionsVi: ['Tiền bạc', 'Sức khỏe', 'Công việc'] }),
        mcq('w22d03-r-q3', 'reading', 'future', L('« Vous recevrez une bonne nouvelle » — how?', '« Vous recevrez une bonne nouvelle » — bằng cách nào?'), ['By letter', 'In a dream', 'By telephone'], 2, L('par téléphone.', 'par téléphone.'), { optionsVi: ['Qua thư', 'Trong giấc mơ', 'Qua điện thoại'] }),
        mcq('w22d03-r-q4', 'reading', 'future', L('Which ending shows these are predictions?', 'Đuôi nào cho thấy đây là lời tiên đoán?'), ['-ais, -ait', '-rez, -ra', '-é, -ée'], 1, L('The futur simple endings.', 'Các đuôi của futur simple.'), { optionsVi: ['-ais, -ait', '-rez, -ra', '-é, -ée'] }),
        { id: 'w22d03-r-text2', kind: 'reading', heading: L('Notre ville en 2030', 'Notre ville en 2030'), words: 96, origin: 'original',
          intro: L('From the (fictional) city magazine of a French town.', 'Từ tạp chí (hư cấu) của một thành phố Pháp.'),
          paras: [
            'À quoi ressemblera notre ville dans quelques années ? Voici trois grands projets.',
            'Les transports : en 2030, tous les bus seront électriques, et une nouvelle ligne de tram ira du centre-ville jusqu’à l’hôpital. Le trajet durera douze minutes.',
            'La nature : la ville plantera mille arbres et ouvrira deux nouveaux parcs. Il y aura des jardins sur les toits de trois écoles !',
            'Le vélo : vous pourrez traverser la ville du nord au sud sur des pistes réservées. Et les vélos électriques coûteront moins cher pour les étudiants.',
            'La ville de demain sera plus verte — et plus tranquille.'],
          annotations: {
            'a-ressemblera': { fr: 'ressembler à', en: 'to look like', vi: 'trông giống', note: null },
            'a-piste': { fr: 'une piste réservée', en: 'a dedicated (bike) lane', vi: 'làn đường riêng (cho xe đạp)', note: null },
            'a-toits': { fr: 'le toit', en: 'the roof', vi: 'mái nhà', note: null } } },
        mcq('w22d03-r-q5', 'reading', 'future', L('How long will the new tram journey take?', 'Chặng tram mới sẽ mất bao lâu?'), ['Twelve minutes', 'Twenty minutes', 'Five minutes'], 0, L('Le trajet durera douze minutes.', 'Le trajet durera douze minutes.'), { optionsVi: ['Mười hai phút', 'Hai mươi phút', 'Năm phút'] }),
        mcq('w22d03-r-q6', 'reading', 'future', L('Where will there be gardens?', 'Vườn cây sẽ ở đâu?'), ['In the hospital', 'At the station', 'On the roofs of three schools'], 2, L('des jardins sur les toits de trois écoles.', 'des jardins sur les toits de trois écoles.'), { optionsVi: ['Trong bệnh viện', 'Ở nhà ga', 'Trên mái của ba trường học'] }),
        mcq('w22d03-r-q7', 'reading', 'future', L('What will cost less for students?', 'Cái gì sẽ rẻ hơn cho sinh viên?'), ['The tram', 'The buses', 'Electric bikes'], 2, L('les vélos électriques coûteront moins cher pour les étudiants.', 'les vélos électriques coûteront moins cher pour les étudiants.'), { optionsVi: ['Tram', 'Xe buýt', 'Xe đạp điện'] }),
        mcq('w22d03-r-q8', 'reading', 'future', L('« La ville de demain sera plus verte » means the city will be…', '« La ville de demain sera plus verte » nghĩa là thành phố sẽ…'), ['greener', 'bigger', 'richer'], 0, L('vert(e) = green (week 10): more trees, more parks.', 'vert(e) = xanh lá (tuần 10): nhiều cây, nhiều công viên hơn.'), { optionsVi: ['xanh hơn', 'lớn hơn', 'giàu hơn'] }),
      ],
    },
    {
      id: 'w22d03-produce', type: 'production', skill: 'writing', minutes: { 45: 7, 60: 10 }, outcomes: ['o-read-horoscope'],
      title: L('Writing: a horoscope for a friend', 'Viết: lá số tử vi cho một người bạn'),
      steps: [
        { id: 'w22d03-w1', kind: 'write', skill: 'writing',
          prompt: L('Write a funny horoscope for a friend (4 sentences, vous form): love, work or studies, one warning (attention à…), and one belle rencontre.', 'Viết một lá số tử vi vui cho một người bạn (4 câu, dùng vous): tình yêu, công việc hoặc học hành, một lời cảnh báo (attention à…), và một belle rencontre.'),
          model: 'Cette semaine, les étoiles seront avec vous ! Côté travail, vous finirez tout avant vendredi — incroyable. Attention à l’argent : vous ne devrez pas acheter un troisième café par jour. Et samedi, vous ferez une belle rencontre… près d’une boulangerie.',
          hints: [{ re: '(?<![a-zà-ÿœ])vous [a-zéèêâîôç]+r(ez|a)(?![a-zà-ÿœ])', label: L('A vous future.', 'Đã có tương lai với vous.'), miss: L('Predict with vous: vous ferez, vous aurez…', 'Tiên đoán với vous: vous ferez, vous aurez…') },
            { re: '(?<![a-zà-ÿœ])[Aa]ttention à(?![a-zà-ÿœ])', label: L('A warning.', 'Đã có lời cảnh báo.'), miss: L('Warn: attention à…', 'Cảnh báo: attention à…') },
            { re: '(?<![a-zà-ÿœ])rencontre(?![a-zà-ÿœ])', label: L('A rencontre.', 'Đã có cuộc gặp gỡ.'), miss: L('Promise a belle rencontre !', 'Hứa hẹn một belle rencontre !') }],
          checklist: [L('Futur simple throughout; horoscopes use vous.', 'Futur simple xuyên suốt; tử vi dùng vous.'), L('Irregular stems (serez, aurez, ferez…): check your list.', 'Gốc bất quy tắc (serez, aurez, ferez…): hãy kiểm tra danh sách của bạn.')] },
      ],
    },
    {
      id: 'w22d03-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 6, 60: 8 }, outcomes: ['o-read-city'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        mcq('w22d03-c1', 'grammar', 'future', L('En 2030, vous … traverser la ville à vélo. (pouvoir, futur simple)', 'En 2030, vous … traverser la ville à vélo. (pouvoir, futur simple)'), ['pouvez', 'pourrez', 'pourront'], 1, L('pouvoir → vous pourrez.', 'pouvoir → vous pourrez.')),
        text('w22d03-c2', 'grammar', 'future', L('Complete with coûter in the futur simple: Les vélos ___ moins cher.', 'Hoàn thành với coûter ở futur simple: Les vélos ___ moins cher.'), ['coûteront'], L('coûter + -ont: ils coûteront.', 'coûter + -ont: ils coûteront.'), { frame: 'Les vélos ___ moins cher.' }),
        mcq('w22d03-c3', 'grammar', 'comparisons', L('Review from week 18: La ville de demain sera … verte que la ville d’aujourd’hui. (+)', 'Ôn tuần 18: La ville de demain sera … verte que la ville d’aujourd’hui. (+)'), ['aussi', 'moins', 'plus'], 2, L('plus verte que.', 'plus verte que.')),
      ],
    },
  ],
};

day.provenance.created = '2026-11-30';

day.provenance.created = '2026-11-30';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-11-30', by: 'Claude (AI acting as French teacher) + automated QA', notes: "recevrez and énergie annotated in the horoscope; un grand service (service untaught) rephrased; stem fragments in explanations replaced with full forms; a bare '___ .' frame removed; answer positions rebalanced from 62%. Zodiac date ranges checked (Poissons 19/2–20/3, Bélier 21/3–19/4, Taureau 20/4–20/5)." };

require('./_culture')(day);
module.exports = day;
