// Week 21 · Day 3 — Reading: lui and leur; staying close from far away. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-envoyer', fr: 'envoyer', pos: 'verb', ipa: 'ɑ̃.vwa.je', en: 'to send', vi: 'gửi',
    ex: { fr: 'J’envoie des photos à mes parents.', en: 'I send photos to my parents.', vi: 'Tôi gửi ảnh cho bố mẹ.' }, note: L('envoyer quelque chose à quelqu’un.', 'envoyer cái gì à cho ai.') },
  { id: 'v-offrir', fr: 'offrir', pos: 'verb', ipa: 'ɔ.fʁiʁ', en: 'to give (as a present)', vi: 'tặng',
    ex: { fr: 'On offre un cadeau à Bastien samedi.', en: 'We’re giving Bastien a present on Saturday.', vi: 'Thứ bảy chúng tôi tặng quà cho Bastien.' }, note: L('Past participle offert, like ouvert (week 16).', 'Quá khứ phân từ offert, như ouvert (tuần 16).') },
  { id: 'v-colis', fr: 'colis', pos: 'noun', gender: 'm', article: 'le', plural: 'colis', ipa: 'kɔ.li', en: 'parcel, package', vi: 'bưu kiện, gói hàng',
    ex: { fr: 'Ma mère m’envoie un colis de Hanoï !', en: 'My mother is sending me a parcel from Hanoi!', vi: 'Mẹ tôi gửi cho tôi một bưu kiện từ Hà Nội!' }, note: L('Same spelling in the plural: des colis.', 'Số nhiều viết y hệt: des colis.') },
  { id: 'v-nouvelle', fr: 'nouvelle', pos: 'noun', gender: 'f', article: 'la', plural: 'nouvelles', ipa: 'nu.vɛl', en: 'piece of news', vi: 'tin, tin tức',
    ex: { fr: 'Donne-moi de tes nouvelles !', en: 'Let me hear from you! (Give me your news!)', vi: 'Nhớ báo tin cho mình nhé!' }, note: L('les nouvelles = the news from someone.', 'les nouvelles = tin tức về ai đó.') },
  { id: 'v-souhaiter', fr: 'souhaiter', pos: 'verb', ipa: 'swɛ.te', en: 'to wish (someone something)', vi: 'chúc',
    ex: { fr: 'On lui souhaite un bon anniversaire !', en: 'We wish him a happy birthday!', vi: 'Chúng tôi chúc cậu ấy sinh nhật vui vẻ!' }, note: L('souhaiter quelque chose à quelqu’un.', 'souhaiter điều gì à cho ai.') },
  { id: 'v-proche', fr: 'proche (de)', pos: 'adjective', ipa: 'pʁɔʃ', en: 'close (to)', vi: 'gần gũi, thân thiết; gần',
    ex: { fr: 'Je suis très proche de ma grand-mère.', en: 'I am very close to my grandmother.', vi: 'Tôi rất thân với bà.' }, note: L('Close in the heart or on the map.', 'Gần trong lòng hoặc trên bản đồ.') },
  { id: 'v-appel', fr: 'appel', pos: 'noun', gender: 'm', article: 'l’', plural: 'appels', ipa: 'a.pɛl', en: 'call', vi: 'cuộc gọi',
    ex: { fr: 'Un appel vidéo le dimanche, c’est notre tradition.', en: 'A video call on Sundays is our tradition.', vi: 'Gọi video vào chủ nhật là truyền thống của nhà tôi.' }, note: L('From appeler (week 11).', 'Từ appeler (tuần 11).') },
  { id: 'v-manquer', fr: 'manquer (à)', pos: 'verb', ipa: 'mɑ̃.ke', en: 'to be missed (by someone)', vi: 'làm ai đó nhớ',
    ex: { fr: 'Ma famille me manque.', en: 'I miss my family.', vi: 'Tôi nhớ gia đình.' }, note: L('Careful, it works backwards: Ma famille me manque = I miss my family (literally “my family is missing to me”).', 'Cẩn thận, nghĩa “ngược chiều”: Ma famille me manque = tôi nhớ gia đình (nghĩa đen “gia đình thiếu vắng đối với tôi”).') },
];

const day = {
  ...meta(21, 3, 'a2', L('I phone him on Sundays: lui and leur', 'Chủ nhật tôi gọi cho cậu ấy: lui và leur')),
  prerequisites: ['fr-a2-w21-d02'],
  outcomes: [
    { id: 'o-coi', ...L('Use lui and leur for people after verbs with à: je lui téléphone, je leur envoie des photos.', 'Dùng lui và leur cho người sau các động từ đi với à: je lui téléphone, je leur envoie des photos.') },
    { id: 'o-read-contact', ...L('Read texts about staying in touch with people far away.', 'Đọc các bài viết về việc giữ liên lạc với người ở xa.') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w21d03-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 6, 60: 8 }, outcomes: ['o-read-contact'],
      title: L('New words: across the distance', 'Từ mới: vượt khoảng cách'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w21d03-v-match', 'vocabulary', 'object-pronouns', L('Match each word with its meaning.', 'Nối mỗi từ với nghĩa của nó.'),
          [['envoyer', L('to send', 'gửi')], ['offrir', L('to give (a present)', 'tặng')], ['le colis', L('the parcel', 'bưu kiện')],
           ['la nouvelle', L('the piece of news', 'tin tức')], ['souhaiter', L('to wish', 'chúc')], ['l’appel', L('the call', 'cuộc gọi')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w21d03-v-e1', 'vocabulary', 'object-pronouns', L('« Ma famille me manque » means…', '« Ma famille me manque » nghĩa là…'), ['My family misses me', 'I miss my family', 'My family is small'], 1, L('manquer works backwards!', 'manquer có nghĩa “ngược chiều”!'), { optionsVi: ['Gia đình nhớ tôi', 'Tôi nhớ gia đình', 'Gia đình tôi ít người'] }),
      ],
    },
    {
      id: 'w21d03-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 8, 60: 10 }, outcomes: ['o-coi'],
      title: L('Grammar: lui, leur — to him, to her, to them', 'Ngữ pháp: lui, leur — cho anh ấy, cho cô ấy, cho họ'),
      grammarTopic: { id: 'g-coi-pronouns', level: 'a2', title: L('Indirect object pronouns lui and leur', 'Đại từ tân ngữ gián tiếp lui và leur') },
      steps: [
        info('w21d03-g-i1', L('The à family', 'Gia đình à'), [
          { t: 'p', text: L('Some verbs reach people through à: téléphoner à, parler à, écrire à, répondre à, donner à, envoyer à, offrir à, dire à, souhaiter à. For these, the person becomes lui (to him OR to her) or leur (to them): Je téléphone à Nam → Je lui téléphone. J’écris à mes parents → Je leur écris.', 'Một số động từ “chạm tới” người khác qua à: téléphoner à, parler à, écrire à, répondre à, donner à, envoyer à, offrir à, dire à, souhaiter à. Với chúng, người đó trở thành lui (cho anh ấy HOẶC cô ấy) hay leur (cho họ): Je téléphone à Nam → Je lui téléphone. J’écris à mes parents → Je leur écris.') },
          { t: 'p', text: L('Same position as le / la / les (day 1): before the verb, after ne: Je ne lui réponds pas. Je vais leur envoyer un colis. Careful: lui is both “to him” and “to her”!', 'Vị trí như le / la / les (ngày 1): trước động từ, sau ne: Je ne lui réponds pas. Je vais leur envoyer un colis. Cẩn thận: lui vừa là “cho anh ấy” vừa là “cho cô ấy”!') },
          { t: 'tip', text: L('Choose the pronoun by the verb: regarder quelqu’un → je le regarde (no à); téléphoner à quelqu’un → je lui téléphone. When in doubt, ask the verb: à or not à?', 'Chọn đại từ theo động từ: regarder quelqu’un → je le regarde (không có à); téléphoner à quelqu’un → je lui téléphone. Khi phân vân, hãy hỏi động từ: có à hay không?') },
        ]),
        mcq('w21d03-g-e1', 'grammar', 'object-pronouns', L('Je téléphone à Nam le dimanche. → Je … téléphone le dimanche.', 'Je téléphone à Nam le dimanche. → Je … téléphone le dimanche.'), ['lui', 'le', 'leur'], 0, L('téléphoner à + one person → lui.', 'téléphoner à + một người → lui.')),
        text('w21d03-g-e2', 'grammar', 'object-pronouns', L('Replace: J’écris à mes parents. → Je ___ écris.', 'Thay thế: J’écris à mes parents. → Je ___ écris.'), ['leur'], L('à mes parents (plural) → leur.', 'à mes parents (số nhiều) → leur.'), { frame: 'Je ___ écris.' }),
        mcq('w21d03-g-e3', 'grammar', 'object-pronouns', L('Ma grand-mère ? Je … envoie une carte pour sa fête.', 'Bà tôi á? Je … envoie une carte pour sa fête.'), ['la', 'leur', 'lui'], 2, L('envoyer à + her → lui (yes, lui for a woman too!).', 'envoyer à + bà → lui (đúng vậy, lui dùng cho cả phụ nữ!).')),
        mcq('w21d03-g-e4', 'grammar', 'object-pronouns', L('le or lui? « Minh ? Je … vois demain et je … donne la carte. »', 'le hay lui? « Minh ? Je … vois demain et je … donne la carte. »'), ['lui / le', 'le / lui', 'le / le'], 1, L('voir quelqu’un → le; donner à quelqu’un → lui: le / lui.', 'voir quelqu’un → le; donner à quelqu’un → lui: le / lui.')),
        text('w21d03-g-e5', 'grammar', 'object-pronouns', L('Make it negative: Je lui réponds. → Je ___ réponds pas.', 'Chuyển sang phủ định: Je lui réponds. → Je ___ réponds pas.'), ['ne lui'], L('ne + lui + verb + pas.', 'ne + lui + động từ + pas.'), { frame: 'Je ___ réponds pas.' }),
      ],
    },
    {
      id: 'w21d03-read', type: 'reading', skill: 'reading', minutes: { 45: 18, 60: 24 }, outcomes: ['o-read-contact', 'o-coi'],
      title: L('Reading: eight thousand kilometres', 'Đọc: tám nghìn cây số'),
      steps: [
        { id: 'w21d03-r-text1', kind: 'reading', heading: L('Loin des yeux, près du cœur (Linh, class blog)', 'Loin des yeux, près du cœur (Linh, blog của lớp)'), words: 120, origin: 'original',
          intro: L('Mme Dubois asked the class to write about the people they love far away.', 'Cô Dubois đề nghị cả lớp viết về những người thân yêu ở xa.'),
          paras: [
            'Ma famille habite à huit mille kilomètres, mais nous sommes très proches.',
            'Mon frère Nam ? Je lui téléphone tous les dimanches — un appel vidéo, c’est notre tradition. Il me montre ses matchs de football, et je lui montre Lyon par la fenêtre.',
            'Mes parents ? Je leur envoie des photos de ma semaine, et ils me répondent toujours avec dix questions !',
            'Ma grand-mère n’aime pas le téléphone. Alors je lui écris de vraies cartes postales, une par mois. Elle les garde toutes dans une boîte.',
            'En avril, je vais leur envoyer un grand colis : du fromage pour ma mère, un livre de cuisine française pour ma grand-mère. Ils me manquent, bien sûr — mais le dimanche, Hanoï est tout près.'],
          annotations: {
            'a-coeur': { fr: 'le cœur', en: 'the heart', vi: 'trái tim', note: null } } },
        mcq('w21d03-r-q1', 'reading', 'object-pronouns', L('« Je lui téléphone tous les dimanches » — to whom?', '« Je lui téléphone tous les dimanches » — gọi cho ai?'), ['Nam', 'Her parents', 'Her grandmother'], 0, L('Mon frère Nam ? Je lui téléphone.', 'Mon frère Nam ? Je lui téléphone.'), { optionsVi: ['Nam', 'Bố mẹ cô ấy', 'Bà cô ấy'] }),
        mcq('w21d03-r-q2', 'reading', 'object-pronouns', L('« Je leur envoie des photos » — to whom?', '« Je leur envoie des photos » — gửi cho ai?'), ['To her parents', 'To Nam', 'To her grandmother'], 0, L('leur = to them: her parents.', 'leur = cho họ: bố mẹ cô ấy.'), { optionsVi: ['Cho bố mẹ', 'Cho Nam', 'Cho bà'] }),
        mcq('w21d03-r-q3', 'reading', 'object-pronouns', L('Why does Linh write real postcards to her grandmother?', 'Vì sao Linh viết bưu thiếp thật cho bà?'), ['Her grandmother doesn’t like the phone', 'Stamps are cheap', 'She has no internet'], 0, L('Ma grand-mère n’aime pas le téléphone.', 'Ma grand-mère n’aime pas le téléphone.'), { optionsVi: ['Bà không thích điện thoại', 'Tem rẻ', 'Cô ấy không có internet'] }),
        mcq('w21d03-r-q4', 'reading', 'object-pronouns', L('« Elle les garde toutes » — what does she keep?', '« Elle les garde toutes » — bà giữ gì?'), ['The photos', 'The parcels', 'The postcards'], 2, L('les cartes postales → les.', 'les cartes postales → les.'), { optionsVi: ['Những tấm ảnh', 'Những bưu kiện', 'Những tấm bưu thiếp'] }),
        mcq('w21d03-r-q5', 'reading', 'object-pronouns', L('« Ils me manquent » means…', '« Ils me manquent » nghĩa là…'), ['They miss her', 'She misses them', 'They are missing'], 1, L('manquer works backwards: she misses them.', 'manquer nghĩa “ngược chiều”: cô ấy nhớ họ.'), { optionsVi: ['Họ nhớ cô ấy', 'Cô ấy nhớ họ', 'Họ mất tích'] }),
        { id: 'w21d03-r-text2', kind: 'reading', heading: L('Trois lecteurs répondent : « À qui écrivez-vous ? »', 'Ba độc giả trả lời: « À qui écrivez-vous ? »'), words: 88, origin: 'original',
          intro: L('A magazine asked its readers how they stay in touch.', 'Một tạp chí hỏi độc giả cách họ giữ liên lạc.'),
          paras: [
            'Tuan, 29 ans, Nantes : « Mes parents sont à Đà Nẵng. Je leur téléphone le samedi, et ma mère me raconte le quartier. Je ne leur écris pas — ils préfèrent ma voix ! »',
            'Chloé, Lyon : « Mon père habite à Paris. Je lui envoie un message par jour, souvent une photo de mes chats. Il leur répond ! Enfin… il me répond, avec des questions sur les chats. »',
            'Mme Petit : « Ma fille étudie au Canada. Je lui offre un billet d’avion chaque année — le meilleur cadeau, c’est elle à la maison. »'],
          annotations: {
            'a-voix': { fr: 'la voix', en: 'the voice', vi: 'giọng nói', note: null },
            'a-lecteur': { fr: 'un lecteur / une lectrice', en: 'a reader', vi: 'độc giả', note: L('From lire (week 13).', 'Từ lire (tuần 13).') } } },
        mcq('w21d03-r-q6', 'reading', 'object-pronouns', L('Why doesn’t Tuan write to his parents?', 'Vì sao Tuan không viết cho bố mẹ?'), ['They have no address', 'He has no time', 'They prefer his voice'], 2, L('ils préfèrent ma voix !', 'ils préfèrent ma voix !'), { optionsVi: ['Họ không có địa chỉ', 'Anh ấy không có thời gian', 'Họ thích nghe giọng anh ấy hơn'] }),
        mcq('w21d03-r-q7', 'reading', 'object-pronouns', L('Chloé jokes « il leur répond » — to whom, in the joke?', 'Chloé đùa « il leur répond » — trả lời ai, trong câu đùa?'), ['Her father', 'The cats', 'The readers'], 1, L('leur = to the cats — then she corrects: il me répond.', 'leur = cho các con mèo — rồi cô ấy chữa lại: il me répond.'), { optionsVi: ['Bố cô ấy', 'Các con mèo', 'Độc giả'] }),
        mcq('w21d03-r-q8', 'reading', 'object-pronouns', L('What does Mme Petit give her daughter every year?', 'Mỗi năm bà Petit tặng con gái gì?'), ['A plane ticket', 'A parcel', 'A book'], 0, L('Je lui offre un billet d’avion chaque année.', 'Je lui offre un billet d’avion chaque année.'), { optionsVi: ['Một vé máy bay', 'Một bưu kiện', 'Một quyển sách'] }),
      ],
    },
    {
      id: 'w21d03-produce', type: 'production', skill: 'writing', minutes: { 45: 7, 60: 10 }, outcomes: ['o-coi'],
      title: L('Writing: your people far away', 'Viết: những người thân ở xa của bạn'),
      steps: [
        { id: 'w21d03-w1', kind: 'write', skill: 'writing',
          prompt: L('Like Linh, write 4 sentences about two people you love far away: what you send, tell or give them — with lui and leur, and one les or le.', 'Như Linh, viết 4 câu về hai người thân ở xa: bạn gửi, kể hay tặng họ gì — dùng lui và leur, và một câu với les hoặc le.'),
          model: 'Ma mère habite loin, mais je lui téléphone tous les soirs et je lui raconte ma journée. Mes amis d’école ? Je leur envoie des photos, et je les vois chaque été. Ils me manquent — surtout en hiver.',
          hints: [{ re: '(?<![a-zà-ÿœ])lui [a-zéèêâîôç]+', label: L('lui + verb.', 'Đã có lui + động từ.'), miss: L('Use lui: je lui téléphone…', 'Dùng lui: je lui téléphone…') },
            { re: '(?<![a-zà-ÿœ])leur [a-zéèêâîôç]+', label: L('leur + verb.', 'Đã có leur + động từ.'), miss: L('Use leur: je leur envoie…', 'Dùng leur: je leur envoie…') },
            { re: "(?<![a-zà-ÿœ])(le|la|les|l['’])\\s?[a-zéèêâîôç]+", label: L('A direct pronoun too.', 'Đã có cả đại từ trực tiếp.'), miss: L('Add le / la / les: je les vois…', 'Thêm le / la / les: je les vois…') }],
          checklist: [L('à-verbs take lui / leur; the others take le / la / les.', 'Động từ đi với à dùng lui / leur; còn lại dùng le / la / les.'), L('lui = to him or to her!', 'lui = cho anh ấy hoặc cô ấy!')] },
      ],
    },
    {
      id: 'w21d03-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 6, 60: 8 }, outcomes: ['o-coi'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        mcq('w21d03-c1', 'grammar', 'object-pronouns', L('Mes cousins ? Je … réponds toujours vite.', 'Các anh chị em họ của tôi á? Je … réponds toujours vite.'), ['les', 'leur', 'lui'], 1, L('répondre à + them → leur.', 'répondre à + họ → leur.')),
        text('w21d03-c2', 'grammar', 'object-pronouns', L('Complete: Samedi, on ___ souhaite un bon anniversaire ! (to Bastien)', 'Hoàn thành: Samedi, on ___ souhaite un bon anniversaire ! (cho Bastien)'), ['lui'], L('souhaiter à + him → lui.', 'souhaiter à + cậu ấy → lui.'), { frame: 'Samedi, on ___ souhaite un bon anniversaire !' }),
        mcq('w21d03-c3', 'grammar', 'object-pronouns', L('Review from day 1: Ce cadeau, on … cache chez Karim.', 'Ôn ngày 1: Ce cadeau, on … cache chez Karim.'), ['le', 'lui', 'leur'], 0, L('cacher quelque chose (no à) → le.', 'cacher cái gì (không có à) → le.')),
      ],
    },
  ],
};

day.provenance.created = '2026-11-30';

day.provenance.created = '2026-11-30';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-11-30', by: 'Claude (AI acting as French teacher) + automated QA', notes: "lui explicitly taught as both to him and to her; the le/la vs lui/leur choice always framed as a question to the verb (à or no à). manquer's reversed logic flagged with its own card and two exercises. Mme Petit gains a daughter studying in Canada (new fact, no contradiction). Answers rebalanced twice." };

require('./_culture')(day);
module.exports = day;
