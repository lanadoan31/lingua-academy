// Week 13 · Day 3 — Irregular past participles (fait, pris, eu, été, vu, lu, écrit, bu…); reading a blog, reviews and a news item. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-voir', fr: 'voir', pos: 'verb', ipa: 'vwaʁ', en: 'to see', vi: 'nhìn thấy, xem',
    conj: L('je vois, tu vois, il/elle/on voit, nous voyons, vous voyez, ils/elles voient — past participle: vu', 'je vois, tu vois, il/elle/on voit, nous voyons, vous voyez, ils/elles voient — phân từ quá khứ: vu'),
    ex: { fr: 'J’ai vu un bon film.', en: 'I saw a good film.', vi: 'Tôi đã xem một bộ phim hay.' }, note: L('voir un film = to see a film (often at the cinema, but also at home); regarder un film = to watch a film (at home or anywhere).', 'voir un film = xem phim (thường ở rạp, nhưng cũng dùng khi xem ở nhà); regarder un film = xem phim (ở nhà hay bất cứ đâu).') },
  { id: 'v-lire', fr: 'lire', pos: 'verb', ipa: 'liʁ', en: 'to read', vi: 'đọc',
    conj: L('je lis, tu lis, il/elle/on lit, nous lisons, vous lisez, ils/elles lisent — past participle: lu', 'je lis, tu lis, il/elle/on lit, nous lisons, vous lisez, ils/elles lisent — phân từ quá khứ: lu'),
    ex: { fr: 'Qu’est-ce que tu as lu cette semaine ?', en: 'What have you read this week?', vi: 'Tuần này bạn đã đọc gì?' }, note: null },
  { id: 'v-ecrire', fr: 'écrire', pos: 'verb', ipa: 'e.kʁiʁ', en: 'to write', vi: 'viết',
    conj: L('j’écris, tu écris, il/elle/on écrit, nous écrivons, vous écrivez, ils/elles écrivent — past participle: écrit', 'j’écris, tu écris, il/elle/on écrit, nous écrivons, vous écrivez, ils/elles écrivent — phân từ quá khứ: écrit'),
    ex: { fr: 'J’ai écrit à John.', en: 'I wrote to John.', vi: 'Tôi đã viết thư cho John.' }, note: L('écrire à quelqu’un = to write to someone.', 'écrire à quelqu’un = viết cho ai đó.') },
  { id: 'v-roman', fr: 'roman', pos: 'noun', gender: 'm', article: 'le', plural: 'romans', ipa: 'ʁɔ.mɑ̃', en: 'novel', vi: 'tiểu thuyết',
    ex: { fr: 'un roman policier', en: 'a crime novel', vi: 'một cuốn tiểu thuyết trinh thám' }, note: L('False friend: a roman is any novel. A romance novel is un roman d’amour; a love story is une histoire d’amour.', 'Từ dễ nhầm: roman là tiểu thuyết nói chung. Tiểu thuyết tình cảm là un roman d’amour; câu chuyện tình yêu là une histoire d’amour.') },
  { id: 'v-serie', fr: 'série', pos: 'noun', gender: 'f', article: 'la', plural: 'séries', ipa: 'se.ʁi', en: 'TV series, series', vi: 'phim truyền hình nhiều tập',
    ex: { fr: 'J’adore cette série coréenne.', en: 'I love this Korean series.', vi: 'Tôi rất thích bộ phim truyền hình Hàn Quốc này.' }, note: null },
  { id: 'v-histoire', fr: 'histoire', pos: 'noun', gender: 'f', article: 'l’', plural: 'histoires', ipa: 'is.twaʁ', en: 'story; history', vi: 'câu chuyện; lịch sử',
    ex: { fr: 'C’est l’histoire d’une famille à Lyon.', en: 'It’s the story of a family in Lyon.', vi: 'Đó là câu chuyện về một gia đình ở Lyon.' }, note: L('Mute h: l’histoire.', 'h câm: l’histoire.') },
  { id: 'v-avis', fr: 'avis', pos: 'noun', gender: 'm', article: 'l’', plural: 'avis', ipa: 'a.vi', en: 'opinion; review (online)', vi: 'ý kiến; bài đánh giá (trên mạng)',
    ex: { fr: 'Je lis les avis avant de réserver.', en: 'I read the reviews before booking.', vi: 'Tôi đọc các bài đánh giá trước khi đặt chỗ.' }, note: L('À mon avis = in my opinion. Same form in the plural.', 'À mon avis = theo ý tôi. Số nhiều giữ nguyên.') },
  { id: 'v-delicieux', fr: 'délicieux / délicieuse', pos: 'adjective', ipa: 'de.li.sjø, de.li.sjøz', en: 'delicious', vi: 'ngon tuyệt',
    ex: { fr: 'La soupe est délicieuse.', en: 'The soup is delicious.', vi: 'Món súp ngon tuyệt.' }, note: L('-eux → -euse, like heureux (week 5).', '-eux → -euse, giống heureux (tuần 5).') },
];

const day = {
  ...meta(13, 3, 'a2', L('What did they read and see? Irregular participles', 'Họ đã đọc và xem gì? Phân từ bất quy tắc')),
  prerequisites: ['fr-a2-w13-d02'],
  outcomes: [
    { id: 'o-pc-irregular', ...L('Use the most common irregular past participles: fait, pris, eu, été, vu, lu, écrit, bu, pu, voulu.', 'Dùng các phân từ quá khứ bất quy tắc thông dụng nhất: fait, pris, eu, été, vu, lu, écrit, bu, pu, voulu.') },
    { id: 'o-read-past', ...L('Understand short texts that tell what happened: a blog, reviews, a news item.', 'Hiểu những văn bản ngắn kể lại sự việc: blog, bài đánh giá, mẩu tin.') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w13d03-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 6, 60: 8 }, outcomes: ['o-read-past'],
      title: L('New words: books, films and reviews', 'Từ mới: sách, phim và bài đánh giá'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w13d03-v-match', 'vocabulary', 'media', L('Match each word with its meaning.', 'Nối mỗi từ với nghĩa của nó.'),
          [['voir', L('to see', 'nhìn thấy, xem')], ['lire', L('to read', 'đọc')], ['écrire', L('to write', 'viết')],
           ['le roman', L('the novel', 'tiểu thuyết')], ['la série', L('the TV series', 'phim truyền hình')], ['l’avis', L('the review, opinion', 'bài đánh giá, ý kiến')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w13d03-v-e1', 'vocabulary', 'media', L('“A romance novel” in French is…', '“Tiểu thuyết tình cảm” trong tiếng Pháp là…'), ['une romance', 'un roman', 'un roman d’amour'], 2, L('un roman = any novel; a romance novel = un roman d’amour (a love story = une histoire d’amour).', 'un roman = tiểu thuyết nói chung; tiểu thuyết tình cảm = un roman d’amour (câu chuyện tình yêu = une histoire d’amour).')),
      ],
    },
    {
      id: 'w13d03-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 8, 60: 10 }, outcomes: ['o-pc-irregular'],
      title: L('Grammar: irregular past participles', 'Ngữ pháp: phân từ quá khứ bất quy tắc'),
      grammarTopic: { id: 'g-participles-irregular', level: 'a2', title: L('Irregular past participles with avoir', 'Phân từ quá khứ bất quy tắc với avoir') },
      steps: [
        info('w13d03-g-i1', L('Participles to learn by heart', 'Những phân từ cần học thuộc'), [
          { t: 'objective', text: L('By the end of this lesson you can understand and use the past of the everyday irregular verbs.', 'Cuối bài, bạn có thể hiểu và dùng thì quá khứ của các động từ bất quy tắc thường ngày.') },
          { t: 'table', head: [L('Infinitive', 'Nguyên mẫu'), L('Participle', 'Phân từ'), L('Example', 'Ví dụ')], rows: [
            ['faire', 'fait', 'Qu’est-ce que tu as fait ?'], ['prendre', 'pris', 'J’ai pris le métro.'],
            ['avoir', 'eu', 'J’ai eu de la chance.'], ['être', 'été', 'Le film a été un succès.'],
            ['voir', 'vu', 'Nous avons vu un film.'], ['lire', 'lu', 'Elle a lu un roman.'],
            ['écrire', 'écrit', 'Ils ont écrit à Léa.'], ['boire', 'bu', 'J’ai bu un thé.'],
            ['pouvoir', 'pu', 'Je n’ai pas pu venir.'], ['vouloir', 'voulu', 'Il a voulu payer.'],
            ['pleuvoir', 'plu', 'Il a plu toute la journée.']] },
          { t: 'tip', text: L('Group them by sound: [y] vu, lu, bu, eu, pu, voulu, plu; [i] pris, écrit (and dit: day 5); [ɛ] fait. Careful: eu is said [y], like the letter u.', 'Nhóm theo âm: [y] vu, lu, bu, eu, pu, voulu, plu; [i] pris, écrit (và dit: ngày 5); [ɛ] fait. Cẩn thận: eu đọc là [y], giống chữ u.') },
          { t: 'tip', text: L('Verbs in -re like attendre take -u: attendu (week 13 day 2). Verbs built on prendre follow it: comprendre → compris, apprendre → appris.', 'Động từ đuôi -re như attendre có phân từ -u: attendu (tuần 13 ngày 2). Động từ gốc prendre theo nó: comprendre → compris, apprendre → appris.') },
          { t: 'mistakes', rows: [
            ['J’ai prendu le métro.', 'J’ai pris le métro.', L('prendre → pris.', 'prendre → pris.')],
            ['J’ai faisé mes devoirs.', 'J’ai fait mes devoirs.', L('faire → fait.', 'faire → fait.')],
            ['J’ai voir un film.', 'J’ai vu un film.', L('After avoir: the participle vu.', 'Sau avoir: phân từ vu.')]] },
        ]),
        mcq('w13d03-g-e1', 'grammar', 'participles', L('Hier, j’ai … le bus pour aller au travail.', 'Hier, j’ai … le bus pour aller au travail.'), ['pris', 'prend', 'prendre'], 0, L('prendre → pris.', 'prendre → pris.')),
        text('w13d03-g-e2', 'grammar', 'participles', L('Complete with faire: Qu’est-ce que vous avez ___ ce week-end ?', 'Hoàn thành với faire: Qu’est-ce que vous avez ___ ce week-end ?'), ['fait'], L('faire → fait.', 'faire → fait.'), { frame: 'Qu’est-ce que vous avez ___ ce week-end ?' }),
        mcq('w13d03-g-e3', 'grammar', 'participles', L('Nous avons … un film italien.', 'Nous avons … un film italien.'), ['voir', 'vu', 'vus'], 1, L('voir → vu.', 'voir → vu.')),
        text('w13d03-g-e4', 'grammar', 'participles', L('Complete with lire: Elle a ___ trois romans en décembre.', 'Hoàn thành với lire: Elle a ___ trois romans en décembre.'), ['lu'], L('lire → lu.', 'lire → lu.'), { frame: 'Elle a ___ trois romans en décembre.' }),
        mcq('w13d03-g-e5', 'grammar', 'participles', L('Je n’ai pas … venir : j’ai travaillé.', 'Je n’ai pas … venir : j’ai travaillé.'), ['voulu', 'eu', 'pu'], 2, L('pouvoir → pu: I couldn’t come.', 'pouvoir → pu: tôi đã không thể đến.')),
        text('w13d03-g-e6', 'grammar', 'participles', L('Translate: “It rained all day.”', 'Dịch: “Trời đã mưa cả ngày.”'), ['Il a plu toute la journée.', 'Il a plu toute la journée'], L('pleuvoir → plu: Il a plu toute la journée.', 'pleuvoir → plu: Il a plu toute la journée.')),
      ],
    },
    {
      id: 'w13d03-read', type: 'reading', skill: 'reading', minutes: { 45: 18, 60: 24 }, outcomes: ['o-read-past', 'o-pc-irregular'],
      title: L('Reading: a blog, two reviews and a news item', 'Đọc: một blog, hai bài đánh giá và một mẩu tin'),
      steps: [
        info('w13d03-r-i1', L('Reading strategy: follow the verbs', 'Chiến lược đọc: theo dõi các động từ'), [
          { t: 'p', text: L('In a story, avoir + participle tells you what happened, in order. Underline each passé composé in your head: ai vu, a plu, ai lu… Then the time words (samedi, le soir, ensuite) show you when.', 'Trong một câu chuyện, avoir + phân từ cho bạn biết điều gì đã xảy ra, theo thứ tự. Hãy “gạch chân” trong đầu từng passé composé: ai vu, a plu, ai lu… Sau đó các từ chỉ thời gian (samedi, le soir, ensuite) cho biết khi nào.') },
        ]),
        { id: 'w13d03-r-t1', kind: 'reading', heading: L('Le blog de Chloé : mes lectures de décembre', 'Le blog de Chloé : mes lectures de décembre'), words: 107, origin: 'original',
          paras: [
            'En décembre, au magasin, j’ai beaucoup travaillé : c’est la période de Noël ! Mais j’ai {{quand même|a-qm}} lu trois romans.',
            'Mon préféré ? Un roman policier, l’histoire d’un {{vol|a-vol}} au musée des Beaux-Arts de Lyon. J’ai lu ce roman en un week-end : il a plu, je n’ai pas pu sortir, alors j’ai bu des litres de thé et j’ai lu !',
            'J’ai aussi vu un film italien au cinéma avec mon amie Linh. Nous avons beaucoup aimé l’histoire, mais Linh n’a pas compris la fin… moi non plus !',
            'Et vous, qu’est-ce que vous avez lu en décembre ?'],
          annotations: {
            'a-qm': { fr: 'quand même', en: 'all the same, still', vi: 'dù vậy, vẫn', note: L('la période de Noël = the Christmas season.', 'la période de Noël = mùa Giáng sinh.') },
            'a-vol': { fr: 'un vol', en: 'a theft (also: a flight)', vi: 'một vụ trộm (cũng có nghĩa: chuyến bay)', note: L('un roman policier = a crime novel. compris = understood (comprendre).', 'un roman policier = tiểu thuyết trinh thám. compris = đã hiểu (comprendre).') } } },
        mcq('w13d03-r-q1', 'reading', 'media', L('How many novels did Chloé read in December?', 'Tháng mười hai Chloé đã đọc bao nhiêu cuốn tiểu thuyết?'), ['One', 'Two', 'Three'], 2, L('j’ai quand même lu trois romans.', 'j’ai quand même lu trois romans.'), { optionsVi: ['Một', 'Hai', 'Ba'] }),
        mcq('w13d03-r-q2', 'reading', 'participles', L('Why did she read her favourite novel in one weekend?', 'Tại sao cô ấy đọc cuốn tiểu thuyết yêu thích trong một cuối tuần?'), ['It rained and she couldn’t go out', 'She was ill', 'She didn’t work in December'], 0, L('il a plu, je n’ai pas pu sortir.', 'il a plu, je n’ai pas pu sortir.'), { optionsVi: ['Trời mưa và cô ấy không thể ra ngoài', 'Cô ấy bị ốm', 'Cô ấy không làm việc vào tháng mười hai'] }),
        mcq('w13d03-r-q3', 'reading', 'media', L('Who didn’t understand the end of the film?', 'Ai đã không hiểu đoạn kết của bộ phim?'), ['Only Linh', 'Linh and Chloé', 'Only Chloé'], 1, L('Linh n’a pas compris la fin… moi non plus !', 'Linh n’a pas compris la fin… moi non plus !'), { optionsVi: ['Chỉ Linh', 'Linh và Chloé', 'Chỉ Chloé'] }),
        { id: 'w13d03-r-t2', kind: 'reading', heading: L('Avis : restaurant Chez Lucien', 'Avis : restaurant Chez Lucien'), words: 55, origin: 'original',
          paras: [
            '★★★★★ Julie, Lyon. Nous avons dîné chez Lucien vendredi soir. Nous avons pris le menu à 16,50 € : la soupe à l’oignon a été délicieuse ! Le serveur, Paul, a été très gentil.',
            '★★☆☆☆ Marc, Paris. Samedi midi, nous avons {{attendu|a-attendu}} quarante minutes. Mon poisson ? Froid. Le dessert ? Bon, mais petit. Je n’ai pas voulu prendre de café.'],
          annotations: {
            'a-attendu': { fr: 'attendre → attendu', en: 'to wait → waited', vi: 'đợi → đã đợi', note: L('froid = cold (here: the food).', 'froid = nguội, lạnh (ở đây: đồ ăn).') } } },
        mcq('w13d03-r-q4', 'reading', 'documents', L('What did Julie like?', 'Julie đã thích điều gì?'), ['The onion soup and the waiter', 'The fish', 'The price of the coffee'], 0, L('la soupe à l’oignon a été délicieuse ! Le serveur… très gentil.', 'la soupe à l’oignon a été délicieuse ! Le serveur… très gentil.'), { optionsVi: ['Món súp hành và người phục vụ', 'Món cá', 'Giá cà phê'] }),
        mcq('w13d03-r-q5', 'reading', 'documents', L('What was Marc’s problem?', 'Marc gặp vấn đề gì?'), ['The menu was expensive', 'They waited a long time and the fish was cold', 'The waiter was rude'], 1, L('nous avons attendu quarante minutes. Mon poisson ? Froid.', 'nous avons attendu quarante minutes. Mon poisson ? Froid.'), { optionsVi: ['Thực đơn đắt', 'Họ đợi lâu và món cá bị nguội', 'Người phục vụ bất lịch sự'] }),
        { id: 'w13d03-r-t3', kind: 'reading', heading: L('Un passager pas comme les autres', 'Un passager pas comme les autres'), words: 54, origin: 'original',
          paras: [
            'Lyon, mardi. Hier matin, un chat noir a pris le tram à la gare Part-Dieu ! Il a voyagé pendant trois stations, {{sous un siège|a-siege}}.',
            'Les passagers ont fait des photos. Une jeune femme a appelé le numéro sur son {{collier|a-collier}}, et {{la propriétaire|a-proprio}} a eu une grande surprise : son chat a fait du tourisme !'],
          annotations: {
            'a-siege': { fr: 'sous un siège', en: 'under a seat', vi: 'dưới một chiếc ghế', note: null },
            'a-collier': { fr: 'un collier', en: 'a collar (for an animal); a necklace', vi: 'vòng cổ', note: null },
            'a-proprio': { fr: 'la propriétaire', en: 'the owner (a woman)', vi: 'chủ (nữ)', note: L('faire du tourisme = to go sightseeing.', 'faire du tourisme = đi tham quan.') } } },
        mcq('w13d03-r-q6', 'reading', 'participles', L('What did the cat do?', 'Con mèo đã làm gì?'), ['It took the tram for three stops', 'It took the metro to the station', 'It slept in a shop'], 0, L('un chat noir a pris le tram… pendant trois stations.', 'un chat noir a pris le tram… pendant trois stations.'), { optionsVi: ['Nó đi tàu điện ba trạm', 'Nó đi tàu điện ngầm đến nhà ga', 'Nó ngủ trong một cửa hàng'] }),
        mcq('w13d03-r-q7', 'reading', 'participles', L('How did they find the owner?', 'Người ta đã tìm thấy chủ của nó bằng cách nào?'), ['With the photos', 'A woman phoned the number on its collar', 'The cat went home alone'], 1, L('Une jeune femme a appelé le numéro sur son collier.', 'Une jeune femme a appelé le numéro sur son collier.'), { optionsVi: ['Nhờ những bức ảnh', 'Một phụ nữ đã gọi số điện thoại trên vòng cổ của nó', 'Con mèo tự về nhà'] }),
      ],
    },
    {
      id: 'w13d03-write', type: 'production', skill: 'writing', minutes: { 45: 7, 60: 10 }, outcomes: ['o-pc-irregular', 'o-read-past'],
      title: L('Writing: an online review', 'Viết: một bài đánh giá trên mạng'),
      steps: [
        { id: 'w13d03-w1', kind: 'write', skill: 'writing',
          prompt: L('Write a short online review (40–60 words) of a restaurant, a café or a film you went to recently: when, what you ate or saw, what you liked and didn’t like. Use at least two irregular participles (pris, bu, vu, eu, été…).', 'Viết một bài đánh giá ngắn trên mạng (40–60 từ) về một nhà hàng, quán cà phê hay bộ phim bạn đã đến xem gần đây: khi nào, bạn đã ăn hoặc xem gì, bạn thích gì và không thích gì. Dùng ít nhất hai phân từ bất quy tắc (pris, bu, vu, eu, été…).'),
          model: '★★★★☆ Samedi midi, nous avons déjeuné au Café des Langues. J’ai pris une salade et mon ami a pris le plat du jour. Nous avons bu un très bon thé. Le service a été rapide et le prix est correct. Mais il y a eu beaucoup de bruit !',
          hints: [{ re: '(?<![a-zà-ÿœ])(fait|pris|eu|été|vu|lu|écrit|bu|pu|voulu|plu)(?![a-zà-ÿœ])', label: L('An irregular participle.', 'Đã có phân từ bất quy tắc.'), miss: L('Use an irregular participle: j’ai pris, nous avons bu…', 'Dùng một phân từ bất quy tắc: j’ai pris, nous avons bu…') },
            { re: "(?<![a-zà-ÿœ])(ai|as|a|avons|avez|ont) [a-zéèêâîôç]+é(?![a-zà-ÿœ])", label: L('A regular -er participle.', 'Đã có phân từ -er có quy tắc.'), miss: L('Add an -er verb in the past: nous avons déjeuné…', 'Thêm một động từ -er ở quá khứ: nous avons déjeuné…') },
            { re: "(?<![a-zà-ÿœ])(mais|n['’](ai|a|avons|ont) pas)(?![a-zà-ÿœ])", label: L('Something you didn’t like.', 'Đã có điều bạn không thích.'), miss: L('Say something you didn’t like: Mais…', 'Nói điều bạn không thích: Mais…') }],
          checklist: [L('Irregular participles: pris, bu, vu, eu, été — check each one in the table.', 'Phân từ bất quy tắc: pris, bu, vu, eu, été — kiểm tra từng từ trong bảng.'), L('A rating and a clear opinion.', 'Có điểm đánh giá và ý kiến rõ ràng.'), L('40 to 60 words.', 'Từ 40 đến 60 từ.')] },
      ],
    },
    {
      id: 'w13d03-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 6, 60: 8 }, outcomes: ['o-pc-irregular'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        match('w13d03-c1', 'grammar', 'participles', L('Match each infinitive with its past participle.', 'Nối mỗi động từ nguyên mẫu với phân từ quá khứ của nó.'),
          [['faire', L('fait', 'fait')], ['prendre', L('pris', 'pris')], ['avoir', L('eu', 'eu')], ['être', L('été', 'été')], ['boire', L('bu', 'bu')], ['écrire', L('écrit', 'écrit')]],
          L('Learn them in groups: [y] eu, bu; [i] pris, écrit; [ɛ] fait.', 'Học theo nhóm: [y] eu, bu; [i] pris, écrit; [ɛ] fait.')),
        text('w13d03-c2', 'grammar', 'participles', L('Complete with boire: Nous avons ___ un café.', 'Hoàn thành với boire: Nous avons ___ un café.'), ['bu'], L('boire → bu.', 'boire → bu.'), { frame: 'Nous avons ___ un café.' }),
        mcq('w13d03-c3', 'grammar', 'participles', L('J’ai … de la chance : j’ai trouvé la fève !', 'J’ai … de la chance : j’ai trouvé la fève !'), ['été', 'eu', 'fait'], 1, L('avoir de la chance (to be lucky) → j’ai eu de la chance.', 'avoir de la chance (gặp may) → j’ai eu de la chance.')),
      ],
    },
  ],
};

day.provenance.created = '2026-11-30';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-11-30', by: 'Claude (AI acting as French teacher) + automated QA', notes: "A distractor was not a real word (prendu); replaced by prend. A checklist listed wrong forms outside a mistakes table; rewritten. An object pronoun (Je l’ai lu, week 21) replaced. Five words in the texts annotated (quand même, vol, sous un siège, collier, propriétaire, attendu). Word counts corrected. Checked: every participle in the table, eu said [y], roman as a false friend." };

require('./_culture')(day);
module.exports = day;
