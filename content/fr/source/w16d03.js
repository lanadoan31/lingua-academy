// Week 16 · Day 3 — Reading: a lost cat and a fait divers; following a story through its tenses. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-article', fr: 'article', pos: 'noun', gender: 'm', article: 'l’', plural: 'articles', ipa: 'aʁ.tikl', en: '(newspaper) article', vi: 'bài báo',
    ex: { fr: 'J’ai lu un article sur Lyon dans le journal.', en: 'I read an article about Lyon in the newspaper.', vi: 'Tôi đã đọc một bài báo về Lyon trên tờ báo.' }, note: null },
  { id: 'v-ouvrir', fr: 'ouvrir', pos: 'verb', ipa: 'u.vʁiʁ', en: 'to open', vi: 'mở',
    ex: { fr: 'Kenji a ouvert le placard.', en: 'Kenji opened the cupboard.', vi: 'Kenji đã mở tủ.' }, note: L('Irregular past participle: ouvert — add it to your week 13 list.', 'Quá khứ phân từ bất quy tắc: ouvert — hãy thêm vào danh sách tuần 13 của bạn.') },
  { id: 'v-chercher', fr: 'chercher', pos: 'verb', ipa: 'ʃɛʁ.ʃe', en: 'to look for', vi: 'tìm',
    ex: { fr: 'Nous avons cherché le chat dans toutes les chambres.', en: 'We looked for the cat in all the bedrooms.', vi: 'Chúng tôi đã tìm con mèo khắp các phòng.' }, note: L('No preposition: chercher le chat. You know aller chercher (week 14).', 'Không có giới từ: chercher le chat. Bạn đã biết aller chercher (tuần 14).') },
  { id: 'v-retrouver', fr: 'retrouver', pos: 'verb', ipa: 'ʁə.tʁu.ve', en: 'to find (again), to get back', vi: 'tìm lại được',
    ex: { fr: 'La dame a retrouvé son chien à 9 h 30.', en: 'The lady got her dog back at 9:30.', vi: 'Người phụ nữ tìm lại được con chó lúc 9 giờ 30.' }, note: L('re- + trouver (week 13): to find something you lost.', 're- + trouver (tuần 13): tìm lại thứ đã mất.') },
  { id: 'v-crier', fr: 'crier', pos: 'verb', ipa: 'kʁi.je', en: 'to shout, to cry out', vi: 'kêu to, hét lên',
    ex: { fr: 'J’ai crié son nom dans l’appartement.', en: 'I shouted its name in the flat.', vi: 'Tôi gọi to tên nó trong căn hộ.' }, note: null },
  { id: 'v-placard', fr: 'placard', pos: 'noun', gender: 'm', article: 'le', plural: 'placards', ipa: 'pla.kaʁ', en: 'cupboard', vi: 'tủ (âm tường)',
    ex: { fr: 'Le chat dormait dans le placard de la cuisine !', en: 'The cat was sleeping in the kitchen cupboard!', vi: 'Con mèo đang ngủ trong tủ bếp!' }, note: null },
  { id: 'v-partout', fr: 'partout', pos: 'adverb', ipa: 'paʁ.tu', en: 'everywhere', vi: 'khắp nơi',
    ex: { fr: 'Nous avons cherché partout.', en: 'We looked everywhere.', vi: 'Chúng tôi đã tìm khắp nơi.' }, note: null },
  { id: 'v-devoirs', fr: 'devoirs', pos: 'noun', gender: 'm', article: 'les', plural: 'devoirs', ipa: 'də.vwaʁ', en: 'homework', vi: 'bài tập về nhà',
    ex: { fr: 'Je faisais mes devoirs de français.', en: 'I was doing my French homework.', vi: 'Tôi đang làm bài tập tiếng Pháp.' }, note: L('Usually plural: faire ses devoirs.', 'Thường ở số nhiều: faire ses devoirs.') },
  { id: 'v-voyageur', fr: 'voyageur / voyageuse', pos: 'noun', gender: 'm', article: 'le', plural: 'voyageurs', ipa: 'vwa.ja.ʒœʁ', en: 'passenger, traveller', vi: 'hành khách, người đi tàu xe',
    ex: { fr: 'Les voyageurs de la ligne D ont vu un petit chien.', en: 'The passengers on line D saw a little dog.', vi: 'Hành khách tuyến D nhìn thấy một con chó nhỏ.' }, note: L('From voyager (week 4).', 'Từ voyager (tuần 4).') },
  { id: 'v-seul', fr: 'seul / seule', pos: 'adjective', ipa: 'sœl', en: 'alone; only', vi: 'một mình; duy nhất',
    ex: { fr: 'Le chien était seul dans le métro.', en: 'The dog was alone on the metro.', vi: 'Con chó ở một mình trên tàu điện ngầm.' }, note: null },
];

const day = {
  ...meta(16, 3, 'a2', L('A cat, a dog, a story: reading the past', 'Một con mèo, một con chó, một câu chuyện: đọc về quá khứ')),
  prerequisites: ['fr-a2-w16-d02'],
  outcomes: [
    { id: 'o-read-story', ...L('Follow a short written story by spotting background (imparfait) and events (passé composé).', 'Theo dõi một câu chuyện ngắn bằng cách nhận ra bối cảnh (imparfait) và sự việc (passé composé).') },
    { id: 'o-read-faitdivers', ...L('Read a short news-in-brief item (fait divers): who, where, when, what happened.', 'Đọc một mẩu tin vắn (fait divers): ai, ở đâu, khi nào, chuyện gì đã xảy ra.') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w16d03-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 6, 60: 8 }, outcomes: ['o-read-story'],
      title: L('New words: searching and finding', 'Từ mới: tìm kiếm và tìm thấy'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w16d03-v-match', 'vocabulary', 'narration', L('Match each word with its meaning.', 'Nối mỗi từ với nghĩa của nó.'),
          [['ouvrir', L('to open', 'mở')], ['chercher', L('to look for', 'tìm')], ['retrouver', L('to find again', 'tìm lại được')],
           ['crier', L('to shout', 'kêu to, hét lên')], ['partout', L('everywhere', 'khắp nơi')], ['seul', L('alone', 'một mình')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w16d03-v-e1', 'vocabulary', 'narration', L('chercher ou retrouver ? « Après une heure, j’ai … mes clés ! »', 'chercher hay retrouver? « Après une heure, j’ai … mes clés ! »'), ['cherché', 'retrouvé'], 1, L('The happy ending: retrouver = to find again.', 'Kết thúc có hậu: retrouver = tìm lại được.')),
        mcq('w16d03-v-e2', 'vocabulary', 'narration', L('The past participle of ouvrir is…', 'Quá khứ phân từ của ouvrir là…'), ['ouvrez', 'ouvert', 'ouvrir'], 1, L('ouvrir → ouvert: j’ai ouvert la porte.', 'ouvrir → ouvert: j’ai ouvert la porte.')),
      ],
    },
    {
      id: 'w16d03-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 8, 60: 10 }, outcomes: ['o-read-faitdivers'],
      title: L('Grammar: the shape of a fait divers', 'Ngữ pháp: khung của một mẩu tin vắn'),
      grammarTopic: { id: 'g-faitdivers', level: 'a2', title: L('Reading a story: the tenses show the structure', 'Đọc một câu chuyện: các thì cho thấy bố cục') },
      steps: [
        info('w16d03-g-i1', L('Who, where, when — and then?', 'Ai, ở đâu, khi nào — rồi sao?'), [
          { t: 'p', text: L('A fait divers is a small true story in a newspaper: a lost dog, a forgotten wallet. It almost always has the same shape, and the tenses draw it for you.', 'Fait divers là một mẩu chuyện có thật, nho nhỏ trên báo: một con chó đi lạc, một chiếc ví bỏ quên. Nó hầu như luôn có cùng một khung, và các thì vẽ khung đó cho bạn.') },
          { t: 'table', head: [L('Part', 'Phần'), L('Tense', 'Thì'), L('Example', 'Ví dụ')], rows: [
            [L('The scene: when, where, who', 'Khung cảnh: khi nào, ở đâu, ai'), 'imparfait', 'Mardi matin, il y avait du monde dans le métro.'],
            [L('The events, in order', 'Các sự việc, theo thứ tự'), 'passé composé', 'Un chien est monté à Saxe-Gambetta. Il est descendu trois stations après.'],
            [L('The ending', 'Kết thúc'), L('passé composé (often with heureusement)', 'passé composé (thường đi với heureusement)'), 'Heureusement, la dame a retrouvé son chien.']] },
          { t: 'tip', text: L('When you read, underline the passé composé verbs: they are the skeleton of the story. The imparfait around them is the scenery.', 'Khi đọc, hãy gạch chân các động từ ở passé composé: chúng là bộ xương của câu chuyện. Imparfait xung quanh là phông nền.') },
        ]),
        mcq('w16d03-g-e1', 'grammar', 'pc-imparfait', L('In a fait divers, « il était 8 h et le bus était plein » is…', 'Trong một mẩu tin vắn, « il était 8 h et le bus était plein » là…'), ['the scene', 'an event', 'the ending'], 0, L('Time and description: the scene, in the imparfait.', 'Thời gian và miêu tả: khung cảnh, ở imparfait.'), { optionsVi: ['khung cảnh', 'một sự việc', 'kết thúc'] }),
        text('w16d03-g-e2', 'grammar', 'pc-imparfait', L('Complete with ouvrir in the passé composé: Kenji ___ le placard de la cuisine.', 'Hoàn thành với ouvrir ở passé composé: Kenji ___ le placard de la cuisine.'), ['a ouvert'], L('One event in the story: a ouvert.', 'Một sự việc trong câu chuyện: a ouvert.'), { frame: 'Kenji ___ le placard de la cuisine.' }),
        mcq('w16d03-g-e3', 'grammar', 'pc-imparfait', L('The scene (description): Le chien … calme et il … la porte.', 'Khung cảnh (miêu tả): Le chien … calme et il … la porte.'), ['a été / a regardé', 'était / regardait', 'était / a regardé'], 1, L('Both describe the scene: imparfait twice.', 'Cả hai đều miêu tả khung cảnh: imparfait hai lần.')),
        text('w16d03-g-e4', 'grammar', 'pc-imparfait', L('Complete with chercher in the passé composé: Nous ___ partout.', 'Hoàn thành với chercher ở passé composé: Nous ___ partout.'), ['avons cherché'], L('An event: nous avons cherché.', 'Một sự việc: nous avons cherché.'), { frame: 'Nous ___ partout.' }),
      ],
    },
    {
      id: 'w16d03-read', type: 'reading', skill: 'reading', minutes: { 45: 18, 60: 24 }, outcomes: ['o-read-story', 'o-read-faitdivers'],
      title: L('Reading: two little stories', 'Đọc: hai câu chuyện nhỏ'),
      steps: [
        { id: 'w16d03-r-text1', kind: 'reading', heading: L('Mon chat a disparu (Mei’s workshop text)', 'Mon chat a disparu (bài viết của Mei ở xưởng viết)'), words: 112, origin: 'original',
          intro: L('At the library writing workshop in January, Mei wrote about her cat. Here is her text.', 'Ở xưởng viết của thư viện hồi tháng một, Mei đã viết về con mèo của mình. Đây là bài của cô ấy.'),
          paras: [
            'Il était dix heures du soir. Je faisais mes devoirs de français dans ma chambre. Tous les soirs, mon chat dort sous mon lit — mais ce soir-là, il n’était pas là !',
            'J’ai cherché dans ma chambre, dans le salon, dans la salle de bains : {{rien|a-rien}}. J’ai crié son nom partout. Sofia et Paul ont cherché avec moi. Moka, le chat de Paul, dormait sur une chaise, très calme.',
            'Enfin, Kenji a ouvert le placard de la cuisine. Et là, dans une {{boîte|a-boite}}… mon chat ! Il dormait, très content. La porte du placard était ouverte l’après-midi, et il adore les boîtes.',
            'Maintenant, le soir, je ferme toujours le placard !'],
          annotations: {
            'a-rien': { fr: 'rien', en: 'nothing', vi: 'không có gì', note: null },
            'a-boite': { fr: 'une boîte', en: 'a box', vi: 'một cái hộp', note: null } } },
        mcq('w16d03-r-q1', 'reading', 'pc-imparfait', L('What was Mei doing when she noticed the cat was missing?', 'Mei đang làm gì khi phát hiện con mèo biến mất?'), ['Sleeping', 'Her French homework', 'Cooking'], 1, L('Je faisais mes devoirs de français.', 'Je faisais mes devoirs de français.'), { optionsVi: ['Đang ngủ', 'Bài tập tiếng Pháp', 'Đang nấu ăn'] }),
        mcq('w16d03-r-q2', 'reading', 'narration', L('Where does Mei’s cat sleep every evening?', 'Mỗi tối con mèo của Mei ngủ ở đâu?'), ['Under her bed', 'In the kitchen cupboard', 'On a chair'], 0, L('Tous les soirs, mon chat dort sous mon lit.', 'Tous les soirs, mon chat dort sous mon lit.'), { optionsVi: ['Dưới giường của cô ấy', 'Trong tủ bếp', 'Trên ghế'] }),
        mcq('w16d03-r-q3', 'reading', 'narration', L('Who found the cat?', 'Ai đã tìm thấy con mèo?'), ['Paul', 'Sofia', 'Kenji'], 2, L('Kenji a ouvert le placard de la cuisine.', 'Kenji a ouvert le placard de la cuisine.'), { optionsVi: ['Paul', 'Sofia', 'Kenji'] }),
        mcq('w16d03-r-q4', 'reading', 'pc-imparfait', L('« Il dormait, très content » — why the imparfait?', '« Il dormait, très content » — vì sao dùng imparfait?'), ['It describes the scene Mei discovered', 'It is a sudden event', 'It is a habit'], 0, L('What she saw when the cupboard opened: background description.', 'Cảnh cô ấy nhìn thấy khi tủ mở ra: miêu tả bối cảnh.'), { optionsVi: ['Nó miêu tả cảnh Mei nhìn thấy', 'Đó là một sự việc đột ngột', 'Đó là một thói quen'] }),
        { id: 'w16d03-r-text2', kind: 'reading', heading: L('Un chien seul sur la ligne D', 'Un chien seul sur la ligne D'), words: 95, origin: 'original',
          intro: L('A news-in-brief item from a (fictional) free Lyon paper.', 'Một mẩu tin vắn từ một tờ báo miễn phí (hư cấu) ở Lyon.'),
          paras: [
            'Mardi matin, {{vers|a-vers}} 8 h, il y avait beaucoup de monde dans le métro. À la {{station|a-station}} Saxe-Gambetta, les voyageurs de la ligne D ont vu un passager bizarre : un petit chien noir, tout seul.',
            'Le chien était très calme. Il regardait la porte et il attendait, comme les autres voyageurs. Trois stations après, il est descendu.',
            'Un employé du métro a attendu avec lui. À 9 h 30, une dame est arrivée : c’était son chien, Filou. « Il adore le métro, mais d’habitude, il voyage avec moi ! » Heureusement, Filou a retrouvé sa maison le matin même.'],
          annotations: {
            'a-vers': { fr: 'vers 8 h', en: 'at around 8 o’clock', vi: 'khoảng 8 giờ', note: null },
            'a-station': { fr: 'la station', en: 'the (metro) station', vi: 'ga tàu điện ngầm', note: L('A metro stop; a railway station is la gare.', 'Ga tàu điện ngầm; ga tàu hỏa là la gare.') } } },
        mcq('w16d03-r-q5', 'reading', 'narration', L('What was strange on line D on Tuesday morning?', 'Sáng thứ ba, có gì lạ trên tuyến D?'), ['A dog was travelling alone', 'The metro was empty', 'A passenger was singing'], 0, L('un passager bizarre : un petit chien noir, tout seul.', 'un passager bizarre : un petit chien noir, tout seul.'), { optionsVi: ['Một con chó đi tàu một mình', 'Tàu điện ngầm vắng khách', 'Một hành khách đang hát'] }),
        mcq('w16d03-r-q6', 'reading', 'pc-imparfait', L('Which sentence describes the dog (background)?', 'Câu nào miêu tả con chó (bối cảnh)?'), ['Il est descendu.', 'Il était très calme.', 'Une dame est arrivée.'], 1, L('était: description in the imparfait.', 'était: miêu tả ở imparfait.')),
        mcq('w16d03-r-q7', 'reading', 'narration', L('How did the story end?', 'Câu chuyện kết thúc thế nào?'), ['The dog stayed at the station', 'The police took the dog', 'The owner came and got her dog back'], 2, L('une dame est arrivée… Filou a retrouvé sa maison.', 'une dame est arrivée… Filou a retrouvé sa maison.'), { optionsVi: ['Con chó ở lại ga', 'Cảnh sát đưa con chó đi', 'Chủ đến và tìm lại được con chó'] }),
        mcq('w16d03-r-q8', 'reading', 'sequencing', L('Put the skeleton in order: which event came first?', 'Xếp bộ xương câu chuyện: sự việc nào xảy ra trước?'), ['Le chien est descendu.', 'Les voyageurs ont vu le chien.', 'La dame est arrivée.'], 1, L('First they saw it, then it got off, then the lady arrived.', 'Đầu tiên họ nhìn thấy nó, rồi nó xuống tàu, rồi người phụ nữ đến.')),
      ],
    },
    {
      id: 'w16d03-produce', type: 'production', skill: 'writing', minutes: { 45: 7, 60: 10 }, outcomes: ['o-read-faitdivers'],
      title: L('Writing: your own fait divers', 'Viết: mẩu tin vắn của bạn'),
      steps: [
        { id: 'w16d03-w1', kind: 'write', skill: 'writing',
          prompt: L('Write a three-sentence fait divers about a lost object (a bag, keys, a phone): the scene in the imparfait, one or two events in the passé composé, and a happy ending.', 'Viết một mẩu tin vắn ba câu về một đồ vật bị bỏ quên (túi, chìa khóa, điện thoại): khung cảnh ở imparfait, một hai sự việc ở passé composé, và một kết thúc có hậu.'),
          model: 'Jeudi soir, il pleuvait et le tram était plein. Une femme a laissé son sac sous une chaise. Heureusement, un étudiant a trouvé le sac, il a attendu, et la femme a retrouvé son sac le soir même !',
          hints: [{ re: '(?<![a-zà-ÿœ])(?!(mais|jamais|français|anglais|vrais|frais)(?![a-zà-ÿœ]))[a-zéèêâîôç]+(ais|ait|ions|iez|aient)(?![a-zà-ÿœ])', label: L('The scene in the imparfait.', 'Đã có khung cảnh ở imparfait.'), miss: L('Start with the scene: il pleuvait, le tram était plein…', 'Bắt đầu bằng khung cảnh: il pleuvait, le tram était plein…') },
            { re: "(?<![a-zà-ÿœ])(ai|as|a|avons|avez|ont|suis|es|est|sommes|êtes|sont) [a-zà-ÿœ]+(é|u|i|t)(e|es|s)?(?![a-zà-ÿœ])", label: L('An event in the passé composé.', 'Đã có sự việc ở passé composé.'), miss: L('Add an event: elle a laissé…, il a trouvé…', 'Thêm một sự việc: elle a laissé…, il a trouvé…') },
            { re: '(?<![a-zà-ÿœ])(heureusement|malheureusement)(?![a-zà-ÿœ])', label: L('heureusement or malheureusement.', 'Đã có heureusement hoặc malheureusement.'), miss: L('End with heureusement… (or malheureusement…).', 'Kết thúc bằng heureusement… (hoặc malheureusement…).') }],
          checklist: [L('Scene (imparfait) → events (passé composé) → ending.', 'Khung cảnh (imparfait) → sự việc (passé composé) → kết thúc.'), L('laisser = to leave something; retrouver = to get it back.', 'laisser = để quên; retrouver = tìm lại được.')] },
      ],
    },
    {
      id: 'w16d03-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 6, 60: 8 }, outcomes: ['o-read-story'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        text('w16d03-c1', 'grammar', 'pc-imparfait', L('Complete with dormir in the imparfait: Le chat ___ dans une boîte.', 'Hoàn thành với dormir ở imparfait: Le chat ___ dans une boîte.'), ['dormait'], L('The scene Kenji discovered: imparfait.', 'Cảnh Kenji nhìn thấy: imparfait.'), { frame: 'Le chat ___ dans une boîte.' }),
        mcq('w16d03-c2', 'vocabulary', 'narration', L('« J’ai cherché mes clés … dans la maison, mais rien ! »', '« J’ai cherché mes clés … dans la maison, mais rien ! »'), ['partout', 'parfois', 'pendant'], 0, L('partout = everywhere.', 'partout = khắp nơi.')),
        mcq('w16d03-c3', 'grammar', 'passe-compose-etre', L('Review from week 14: Le chien … descendu trois stations après.', 'Ôn tuần 14: Le chien … descendu trois stations après.'), ['a', 'est', 'es'], 1, L('descendre takes être: il est descendu.', 'descendre đi với être: il est descendu.')),
      ],
    },
  ],
};

day.provenance.created = '2026-11-30';

day.provenance.created = '2026-11-30';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-11-30', by: 'Claude (AI acting as French teacher) + automated QA', notes: "Checked both texts against the taught grammar (no object pronouns, no reflexives outside glosses), the Lyon line D facts (driverless, Saxe-Gambetta is on line D), continuity with Mei's writing-workshop text from week 13 and Moka from week 11. Invented participle distractors (ouvri, ouvru) replaced with real forms." };

require('./_culture')(day);
module.exports = day;
