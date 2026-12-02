// Week 27 · Day 2 — Listening and pronunciation: hearing futur vs conditionnel; the radio dream game. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-desert-adj', fr: 'désert / déserte', pos: 'adjective', ipa: 'de.zɛʁ', en: 'deserted, empty', vi: 'hoang vắng, không người',
    ex: { fr: 'Une île déserte : la mer, le silence, et vous.', en: 'A desert island: the sea, the silence, and you.', vi: 'Một hòn đảo hoang: biển, sự im lặng, và bạn.' }, note: L('Feminine déserte [de.zɛʁt] — the t wakes up.', 'Giống cái déserte [de.zɛʁt] — âm t thức dậy.') },
  { id: 'v-tresor', fr: 'trésor', pos: 'noun', gender: 'm', article: 'le', plural: 'trésors', ipa: 'tʁe.zɔʁ', en: 'treasure', vi: 'kho báu',
    ex: { fr: 'Un trésor dort peut-être sous cette île.', en: 'A treasure is perhaps sleeping under this island.', vi: 'Có lẽ một kho báu đang ngủ dưới hòn đảo này.' }, note: null },
  { id: 'v-feu', fr: 'feu', pos: 'noun', gender: 'm', article: 'le', plural: 'feux', ipa: 'fø', en: 'fire', vi: 'lửa',
    ex: { fr: 'Sans feu, pas de cuisine !', en: 'No fire, no cooking!', vi: 'Không có lửa thì không nấu nướng gì được!' }, note: L('Plural in -x: les feux.', 'Số nhiều với -x: les feux.') },
  { id: 'v-couteau', fr: 'couteau', pos: 'noun', gender: 'm', article: 'le', plural: 'couteaux', ipa: 'ku.to', en: 'knife', vi: 'con dao',
    ex: { fr: 'Un bon couteau, c’est pratique pour tout.', en: 'A good knife is handy for everything.', vi: 'Một con dao tốt thì tiện cho mọi việc.' }, note: L('Plural in -x, like gâteau: les couteaux.', 'Số nhiều với -x, như gâteau: les couteaux.') },
  { id: 'v-aventure', fr: 'aventure', pos: 'noun', gender: 'f', article: 'l’', plural: 'aventures', ipa: 'a.vɑ̃.tyʁ', en: 'adventure', vi: 'cuộc phiêu lưu',
    ex: { fr: 'Une île déserte ? Quelle aventure !', en: 'A desert island? What an adventure!', vi: 'Một hòn đảo hoang ư? Thật là một cuộc phiêu lưu!' }, note: null },
  { id: 'v-liberte', fr: 'liberté', pos: 'noun', gender: 'f', article: 'la', plural: 'libertés', ipa: 'li.bɛʁ.te', en: 'freedom', vi: 'sự tự do',
    ex: { fr: 'Pour moi, la liberté, c’est une semaine sans téléphone.', en: 'For me, freedom is a week without a phone.', vi: 'Với tôi, tự do là một tuần không điện thoại.' }, note: null },
];

const day = {
  ...meta(27, 2, 'b1', L('Dream or plan? Your ear decides', 'Mơ hay dự định? Đôi tai bạn quyết định')),
  prerequisites: ['fr-b1-w27-d01'],
  outcomes: [
    { id: 'o-hear-cond', ...L('Hear the difference between futur and conditionnel: il sera / il serait, ils feront / ils feraient.', 'Nghe ra sự khác nhau giữa futur và conditionnel: il sera / il serait, ils feront / ils feraient.') },
    { id: 'o-follow-dreams', ...L('Follow people describing imaginary situations (an island, a million euros) in the conditionnel.', 'Theo dõi người khác mô tả tình huống tưởng tượng (hòn đảo, một triệu euro) bằng conditionnel.') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w27d02-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 5, 60: 7 }, outcomes: ['o-follow-dreams'],
      title: L('New words: the island kit', 'Từ mới: bộ đồ ra đảo'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w27d02-v-match', 'vocabulary', 'conditionnel', L('Match each word with its meaning.', 'Nối mỗi từ với nghĩa của nó.'),
          [['désert / déserte', L('deserted', 'hoang vắng')], ['le trésor', L('the treasure', 'kho báu')], ['le feu', L('the fire', 'lửa')],
           ['le couteau', L('the knife', 'con dao')], ['l’aventure', L('the adventure', 'cuộc phiêu lưu')], ['la liberté', L('freedom', 'sự tự do')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w27d02-v-e1', 'vocabulary', 'conditionnel', L('Pour la cuisine sur l’île, il faut d’abord…', 'Để nấu ăn trên đảo, trước tiên cần…'), ['un trésor', 'du feu', 'une aventure'], 1, L('Sans feu, pas de cuisine.', 'Không có lửa thì không nấu nướng.')),
      ],
    },
    {
      id: 'w27d02-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 8, 60: 10 }, outcomes: ['o-hear-cond'],
      title: L('Grammar: one letter between plan and dream', 'Ngữ pháp: một chữ cái giữa dự định và giấc mơ'),
      grammarTopic: { id: 'g-futur-ou-conditionnel', level: 'b1', title: L('Hearing futur vs conditionnel', 'Nghe futur và conditionnel') },
      steps: [
        info('w27d02-g-i1', L('ra or rait?', 'ra hay rait?'), [
          { t: 'table', head: [L('Futur (plan)', 'Futur (dự định)'), L('Conditionnel (dream)', 'Conditionnel (giấc mơ)'), L('What you hear', 'Bạn nghe thấy gì')], rows: [
            ['il sera [sə.ʁa]', 'il serait [sə.ʁɛ]', L('final [a] vs final [ɛ]', '[a] cuối và [ɛ] cuối')],
            ['elle aura [o.ʁa]', 'elle aurait [o.ʁɛ]', L('the same [a] / [ɛ] contrast', 'cùng cặp [a] / [ɛ]')],
            ['ils feront [fə.ʁɔ̃]', 'ils feraient [fə.ʁɛ]', L('nasal [ɔ̃] vs open [ɛ]', '[ɔ̃] mũi và [ɛ] mở')],
            ['nous pourrons [pu.ʁɔ̃]', 'nous pourrions [pu.ʁjɔ̃]', L('an extra [j] slips in', 'thêm một âm [j] lướt vào')]] },
          { t: 'tip', text: L('Honest warning: with je, the two tenses sound almost the same (je parlerai / je parlerais), and many French speakers pronounce them identically. Context decides: un jour, peut-être, avec un million, dans ma vie idéale → you are probably in a dream.', 'Cảnh báo thật lòng: với je, hai thì nghe gần như giống nhau (je parlerai / je parlerais), và nhiều người Pháp phát âm y hệt. Ngữ cảnh sẽ quyết định: un jour, peut-être, avec un million, dans ma vie idéale → có lẽ bạn đang ở trong một giấc mơ.') },
        ]),
        mcq('w27d02-g-e1', 'grammar', 'conditionnel', L('Quelle phrase est un rêve ?', 'Câu nào là một giấc mơ?'), ['Nous irons à Grenoble cet été.', 'Nous irions sur une île déserte.'], 1, L('irions = conditionnel, the dream ending.', 'irions = conditionnel, đuôi của giấc mơ.')),
        text('w27d02-g-e2', 'grammar', 'conditionnel', L('Complete with être: Une vie sans musique ___ triste. (conditionnel)', 'Hoàn thành với être: Une vie sans musique ___ triste. (conditionnel)'), ['serait'], L('elle sera → serait: the dream ending.', 'elle sera → serait: đuôi giấc mơ.'), { frame: 'Une vie sans musique ___ triste.' }),
        mcq('w27d02-g-e3', 'grammar', 'conditionnel', L('« Nous pourrions » est…', '« Nous pourrions » là…'), ['au futur', 'au conditionnel', 'à l’imparfait'], 1, L('pourrions, with the little [j]: conditionnel.', 'pourrions, với âm [j] nhỏ: conditionnel.')),
        mcq('w27d02-g-e4', 'grammar', 'conditionnel', L('« L’année prochaine, il visitera Hanoï. » — projet ou rêve ?', '« L’année prochaine, il visitera Hanoï. » — dự định hay giấc mơ?'), ['Un projet (futur)', 'Un rêve (conditionnel)'], 0, L('visitera, final [a]: a real plan with a date.', 'visitera, [a] cuối: một dự định thật có thời điểm.'), { optionsVi: ['Dự định (futur)', 'Giấc mơ (conditionnel)'] }),
      ],
    },
    {
      id: 'w27d02-listen', type: 'listening', skill: 'listening', minutes: { 45: 15, 60: 20 }, outcomes: ['o-hear-cond', 'o-follow-dreams'],
      title: L('Listening: three questions to dream', 'Nghe: ba câu hỏi để mơ'),
      steps: [
        mcq('w27d02-l-a1', 'listening', 'conditionnel', L('Listen. Plan or dream?', 'Nghe. Dự định hay giấc mơ?'), ['Plan — il aura', 'Dream — il aurait'], 0, L('[o.ʁa]: aura, the futur.', '[o.ʁa]: aura, thì futur.'), { audio: 'Un jour, il aura une grande maison.', optionsVi: ['Dự định — il aura', 'Giấc mơ — il aurait'] }),
        mcq('w27d02-l-a2', 'listening', 'conditionnel', L('Listen. Plan or dream?', 'Nghe. Dự định hay giấc mơ?'), ['Plan — elle achètera', 'Dream — elle achèterait'], 1, L('[tə.ʁɛ]: achèterait, the conditionnel.', '[tə.ʁɛ]: achèterait, conditionnel.'), { audio: 'Avec un million, elle achèterait une maison pour ses parents.', optionsVi: ['Dự định — elle achètera', 'Giấc mơ — elle achèterait'] }),
        mcq('w27d02-l-a3', 'listening', 'conditionnel', L('Listen. Which do you hear?', 'Nghe. Bạn nghe thấy dạng nào?'), ['ils feront', 'ils feraient'], 1, L('[fə.ʁɛ]: feraient — the dream.', '[fə.ʁɛ]: feraient — giấc mơ.'), { audio: 'Ils feraient le voyage ensemble.' }),
        { id: 'w27d02-l-d1', kind: 'dialogue', heading: L('« Trois questions pour rêver »', '« Ba câu hỏi để mơ »'), context: L('Tuesday 27 April, in the evening. The radio plays its dream game — and two voices sound familiar.', 'Thứ ba, ngày 27 tháng tư, buổi tối. Đài phát thanh chơi trò chơi giấc mơ — và có hai giọng nói nghe rất quen.'), lines: [
          { sp: 'L’animatrice', fr: 'Bonsoir ! Ce soir, trois questions pour rêver. Première question : vous partez sur une île déserte — qu’est-ce que vous emporteriez ? Léa, de Lyon, bonsoir !', en: 'Good evening! Tonight, three questions to dream. First question: you are leaving for a desert island — what would you take? Léa, from Lyon, good evening!', vi: 'Xin chào! Tối nay, ba câu hỏi để mơ. Câu hỏi đầu tiên: bạn ra một hòn đảo hoang — bạn sẽ mang theo gì? Léa, từ Lyon, xin chào!' },
          { sp: 'Léa', fr: 'Bonsoir ! Moi, j’emporterais mon chien Max, bien sûr. Et un grand couteau, parce que c’est pratique pour tout !', en: 'Good evening! I would take my dog Max, of course. And a big knife, because it’s handy for everything!', vi: 'Xin chào! Tôi sẽ mang theo chú chó Max của tôi, tất nhiên rồi. Và một con dao lớn, vì nó tiện cho mọi việc!' },
          { sp: 'L’animatrice', fr: 'Deuxième question : avec un million d’euros, qu’est-ce que vous feriez ?', en: 'Second question: with a million euros, what would you do?', vi: 'Câu hỏi thứ hai: với một triệu euro, bạn sẽ làm gì?' },
          { sp: 'Léa', fr: 'J’ouvrirais une grande maison pour les vieux chiens. Ils dormiraient près du feu, comme des rois !', en: 'I would open a big house for old dogs. They would sleep by the fire, like kings!', vi: 'Tôi sẽ mở một ngôi nhà lớn cho những chú chó già. Chúng sẽ ngủ bên bếp lửa, như những ông vua!' },
          { sp: 'L’animatrice', fr: 'Quel beau rêve ! Un autre auditeur… Karim, de Lyon. Même question, Karim : le million !', en: 'What a lovely dream! Another listener… Karim, from Lyon. Same question, Karim: the million!', vi: 'Giấc mơ đẹp quá! Một thính giả khác… Karim, từ Lyon. Cùng câu hỏi nhé, Karim: một triệu euro!' },
          { sp: 'Karim', fr: 'Moi, j’achèterais le café où je travaille. Je garderais tout : les tables, les clients… mais pas le patron — parce que le patron, ce serait moi !', en: 'I would buy the café where I work. I would keep everything: the tables, the customers… but not the boss — because the boss would be me!', vi: 'Tôi sẽ mua quán cà phê nơi tôi làm việc. Tôi sẽ giữ lại tất cả: bàn ghế, khách hàng… nhưng không giữ ông chủ — vì ông chủ sẽ chính là tôi!' },
          { sp: 'L’animatrice', fr: 'Et la troisième question : vous resteriez longtemps, sur cette île déserte ?', en: 'And the third question: would you stay long on that desert island?', vi: 'Và câu hỏi thứ ba: bạn có ở lâu trên hòn đảo hoang đó không?' },
          { sp: 'Karim', fr: 'Une île avec la mer, le soleil et le silence ? Pour moi, ce serait presque Marseille ! Mais une semaine seulement — après, mes clients me manqueraient.', en: 'An island with the sea, the sun and the silence? For me it would almost be Marseille! But only one week — after that, I would miss my customers.', vi: 'Một hòn đảo có biển, nắng và sự im lặng ư? Với tôi, gần như là Marseille rồi! Nhưng chỉ một tuần thôi — sau đó, tôi sẽ nhớ các khách hàng của mình.' },
          { sp: 'L’animatrice', fr: 'La liberté, un trésor, une aventure… Quels rêves, chers auditeurs ! À demain !', en: 'Freedom, a treasure, an adventure… What dreams, dear listeners! See you tomorrow!', vi: 'Tự do, kho báu, phiêu lưu… Những giấc mơ tuyệt vời, các thính giả thân mến! Hẹn gặp lại ngày mai!' }],
          glossary: [['l’animatrice', L('the radio host — the feminine of l’animateur (weeks 23 and 25)', 'nữ người dẫn chương trình — giống cái của l’animateur (tuần 23 và 25)')], ['le patron', L('the boss — your new word on Thursday', 'ông chủ — từ mới của bạn vào thứ năm')], ['emporter', L('to take along (week 19)', 'mang theo (tuần 19)')]] },
        mcq('w27d02-l-q1', 'listening', 'conditionnel', L('What would Léa take to the island?', 'Léa sẽ mang gì ra đảo?'), ['A phone and a book', 'Her dog Max and a big knife', 'A fire and a treasure'], 1, L('J’emporterais mon chien Max… et un grand couteau.', 'J’emporterais mon chien Max… et un grand couteau.'), { optionsVi: ['Điện thoại và một cuốn sách', 'Chú chó Max và một con dao lớn', 'Lửa và một kho báu'] }),
        mcq('w27d02-l-q2', 'listening', 'conditionnel', L('With a million euros, Léa would…', 'Với một triệu euro, Léa sẽ…'), ['open a house for old dogs', 'buy a café', 'travel around the world'], 0, L('J’ouvrirais une grande maison pour les vieux chiens.', 'J’ouvrirais une grande maison pour les vieux chiens.'), { optionsVi: ['mở một ngôi nhà cho chó già', 'mua một quán cà phê', 'đi du lịch vòng quanh thế giới'] }),
        mcq('w27d02-l-q3', 'listening', 'conditionnel', L('And Karim would…', 'Còn Karim sẽ…'), ['open a restaurant in Marseille', 'leave Lyon', 'buy the café where he works'], 2, L('J’achèterais le café où je travaille.', 'J’achèterais le café où je travaille.'), { optionsVi: ['mở một nhà hàng ở Marseille', 'rời Lyon', 'mua quán cà phê nơi anh ấy làm việc'] }),
        mcq('w27d02-l-q4', 'listening', 'conditionnel', L('« Mes clients me manqueraient » means…', '« Mes clients me manqueraient » nghĩa là…'), ['He would miss his customers', 'His customers would forget him', 'His customers would be angry'], 0, L('manquer works backwards (week 21): mes clients me manqueraient = I would miss them.', 'manquer hoạt động ngược (tuần 21): mes clients me manqueraient = tôi sẽ nhớ họ.'), { optionsVi: ['Anh ấy sẽ nhớ khách hàng', 'Khách hàng sẽ quên anh ấy', 'Khách hàng sẽ giận'] }),
        dictation('w27d02-l-dict1', 'Avec un million d’euros, j’achèterais le café où je travaille.', L('Karim’s dream, ready for your notebook.', 'Giấc mơ của Karim, sẵn sàng vào sổ tay của bạn.')),
      ],
    },
    {
      id: 'w27d02-pron', type: 'pronunciation', skill: 'pronunciation', minutes: { 45: 7, 60: 9 }, outcomes: ['o-hear-cond'],
      title: L('Pronunciation: the endings ladder', 'Phát âm: chiếc thang của các đuôi'),
      steps: [
        info('w27d02-p-i1', L('Train your ear on il and ils', 'Luyện tai với il và ils'), [
          { t: 'p', text: L('Practise aloud, exaggerating the endings: il sera / il serait · elle aura / elle aurait · ils feront / ils feraient · nous pourrons / nous pourrions. Final [a] or [ɔ̃] = plan; final [ɛ] = dream; the extra [j] of pourrions = dream too.', 'Luyện đọc to, phóng đại các đuôi: il sera / il serait · elle aura / elle aurait · ils feront / ils feraient · nous pourrons / nous pourrions. [a] hoặc [ɔ̃] cuối = dự định; [ɛ] cuối = giấc mơ; âm [j] thêm của pourrions = cũng là giấc mơ.') },
        ]),
        mcq('w27d02-p-e1', 'pronunciation', 'conditionnel', L('Listen. Which do you hear?', 'Nghe. Bạn nghe thấy dạng nào?'), ['Elle sera contente.', 'Elle serait contente.'], 0, L('[sə.ʁa]: sera, the futur.', '[sə.ʁa]: sera, futur.'), { audio: 'Elle sera contente.' }),
        mcq('w27d02-p-e2', 'pronunciation', 'conditionnel', L('Listen. Which do you hear?', 'Nghe. Bạn nghe thấy dạng nào?'), ['Il fera beau sur cette île.', 'Il ferait beau sur cette île.'], 1, L('[fə.ʁɛ]: ferait.', '[fə.ʁɛ]: ferait.'), { audio: 'Il ferait beau sur cette île.' }),
        mcq('w27d02-p-e3', 'pronunciation', 'conditionnel', L('Listen. Which do you hear?', 'Nghe. Bạn nghe thấy dạng nào?'), ['Ils auront le temps.', 'Ils auraient le temps.'], 0, L('[o.ʁɔ̃]: auront, nasal — the futur.', '[o.ʁɔ̃]: auront, âm mũi — futur.'), { audio: 'Ils auront le temps.' }),
        mcq('w27d02-p-e4', 'pronunciation', 'conditionnel', L('Listen. Which do you hear?', 'Nghe. Bạn nghe thấy dạng nào?'), ['Nous pourrons partir ensemble.', 'Nous pourrions partir ensemble.'], 1, L('[pu.ʁjɔ̃]: the little [j] of pourrions.', '[pu.ʁjɔ̃]: âm [j] nhỏ của pourrions.'), { audio: 'Nous pourrions partir ensemble.' }),
      ],
    },
    {
      id: 'w27d02-produce', type: 'production', skill: 'speaking', minutes: { 45: 5, 60: 7 }, outcomes: ['o-follow-dreams'],
      title: L('Speaking and writing: your turn at the radio', 'Nói và viết: đến lượt bạn lên đài'),
      steps: [
        { id: 'w27d02-s1', kind: 'speak', skill: 'speaking',
          prompt: L('Answer the radio game aloud: the island (two things), the million, and how long you would stay.', 'Trả lời to trò chơi của đài: hòn đảo (hai thứ), một triệu euro, và bạn sẽ ở lại bao lâu.'),
          question: 'Sur une île déserte, qu’est-ce que vous emporteriez ?', reference: 'J’emporterais un couteau et une photo de ma famille. Avec un million d’euros, j’ouvrirais une petite école de français. Et je resterais un mois sur l’île — pour la liberté et pour le silence !' },
        { id: 'w27d02-w1', kind: 'write', skill: 'writing', optional45: true,
          prompt: L('Write your three radio answers (3 sentences, all in the conditionnel).', 'Viết ba câu trả lời cho đài (3 câu, tất cả ở conditionnel).'),
          model: 'Sur mon île déserte, j’emporterais un couteau et mes livres préférés. Avec un million d’euros, j’achèterais une maison près de la mer pour toute ma famille. Et je rentrerais après un mois, parce que mes amis me manqueraient !',
          hints: [{ re: "(?<![a-zà-ÿœ])(emporterais|prendrais)(?![a-zà-ÿœ])", label: L('What you would take.', 'Đã có thứ bạn sẽ mang theo.'), miss: L('Start: j’emporterais…', 'Bắt đầu: j’emporterais…') },
            { re: "(?<![a-zà-ÿœ])[a-zà-ÿœ]+r(ais|ait|ions|aient)(?![a-zà-ÿœ])", label: L('Conditionnel endings.', 'Đã có đuôi conditionnel.'), miss: L('Dream endings: -rais, -rait…', 'Đuôi giấc mơ: -rais, -rait…') }],
          checklist: [L('Three sentences, three answers.', 'Ba câu, ba câu trả lời.'), L('All verbs in the conditionnel.', 'Mọi động từ ở conditionnel.')] },
      ],
    },
    {
      id: 'w27d02-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 5, 60: 7 }, outcomes: ['o-follow-dreams'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        mcq('w27d02-c1', 'vocabulary', 'conditionnel', L('Sur l’île : pas de patron, pas de bus, pas de téléphone. C’est la…', 'Trên đảo: không ông chủ, không xe buýt, không điện thoại. Đó là…'), ['liberté', 'chance', 'vérité'], 0, L('la liberté — the island’s real treasure.', 'la liberté — kho báu thật sự của hòn đảo.')),
        text('w27d02-c2', 'grammar', 'conditionnel', L('Complete with aller: Sans travail, nous ___ à la mer tous les jours. (conditionnel)', 'Hoàn thành với aller: Sans travail, nous ___ à la mer tous les jours. (conditionnel)'), ['irions'], L('nous irons → nous irions.', 'nous irons → nous irions.'), { frame: 'Sans travail, nous ___ à la mer tous les jours.' }),
        mcq('w27d02-c3', 'grammar', 'narration', L('Review from week 26: Samedi dernier, nous … nos histoires à la médiathèque. (déposer)', 'Ôn tuần 26: Samedi dernier, nous … nos histoires à la médiathèque. (déposer)'), ['avions déposé', 'avons déposé', 'déposerions'], 1, L('A simple past event → passé composé.', 'Một sự việc quá khứ đơn lẻ → passé composé.')),
      ],
    },
  ],
};

day.provenance.created = '2026-12-01';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-12-01', by: 'Claude (AI acting as French teacher) + automated QA', notes: "magnifique (untaught) replaced in the host's line; couper and autour kept out of Léa's knife line. Graded ear items use only il/ils/elle and nous forms, where futur [a]/[ɔ̃] vs conditionnel [ɛ]/[jɔ̃] is a real, TTS-reliable contrast; the je merger (parlerai/parlerais) is stated honestly as context-dependent. Karim's island answer reuses his missing-the-sea canon; manqueraient keeps week 21's reversed logic." };

require('./_culture')(day);
module.exports = day;
