// Week 37 · Day 1 — New grammar and vocabulary: the gérondif (en + -ant) to narrate a journey. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-escale', fr: 'escale', pos: 'noun', gender: 'f', article: 'l’', plural: 'escales', ipa: 'ɛs.kal', en: 'stopover', vi: 'điểm dừng, quá cảnh',
    ex: { fr: 'Lyon–Hanoï, avec une escale à Paris.', en: 'Lyon–Hanoi, with a stopover in Paris.', vi: 'Lyon–Hà Nội, quá cảnh ở Paris.' }, note: L('faire escale à Paris = to stop over in Paris.', 'faire escale à Paris = dừng/quá cảnh ở Paris.') },
  { id: 'v-embarquement', fr: 'embarquement', pos: 'noun', gender: 'm', article: 'l’', plural: 'embarquements', ipa: 'ɑ̃.baʁ.kə.mɑ̃', en: 'boarding', vi: 'việc lên máy bay',
    ex: { fr: 'L’embarquement commence à 13 h, porte 42.', en: 'Boarding starts at 1 p.m., gate 42.', vi: 'Bắt đầu lên máy bay lúc 13 giờ, cửa 42.' }, note: L('la carte d’embarquement = the boarding pass.', 'la carte d’embarquement = thẻ lên máy bay.') },
  { id: 'v-douane', fr: 'douane', pos: 'noun', gender: 'f', article: 'la', plural: 'douanes', ipa: 'dwan', en: 'customs', vi: 'hải quan',
    ex: { fr: 'En passant la douane, on montre son passeport.', en: 'When going through customs, you show your passport.', vi: 'Khi qua hải quan, ta xuất trình hộ chiếu.' }, note: null },
  { id: 'v-hublot', fr: 'hublot', pos: 'noun', gender: 'm', article: 'le', plural: 'hublots', ipa: 'y.blo', en: 'window (of a plane or ship)', vi: 'cửa sổ (máy bay, tàu thủy)',
    ex: { fr: 'Linh a une place près du hublot.', en: 'Linh has a window seat.', vi: 'Linh ngồi chỗ cạnh cửa sổ.' }, note: L('No liaison, no elision: le hublot [lə.y.blo] — the h is “aspirated”.', 'Không nối âm, không lược âm: le hublot [lə.y.blo] — h “bật hơi” (h không đọc).') },
  { id: 'v-epuise', fr: 'épuisé / épuisée', pos: 'adjective', ipa: 'e.pɥi.ze', en: 'exhausted', vi: 'kiệt sức',
    ex: { fr: 'Après dix-sept heures de voyage, elle est épuisée… et heureuse.', en: 'After seventeen hours of travel, she is exhausted… and happy.', vi: 'Sau mười bảy tiếng di chuyển, cô kiệt sức… và hạnh phúc.' }, note: L('Stronger than fatigué.', 'Mạnh hơn fatigué.') },
  { id: 'v-aviateur', fr: 'aviateur / aviatrice', pos: 'noun', gender: 'm', article: 'l’', plural: 'aviateurs / aviatrices', ipa: 'a.vja.tœʁ / a.vja.tʁis', en: 'aviator, pilot (historic)', vi: 'phi công (thời xưa)',
    ex: { fr: 'Saint-Exupéry était écrivain et aviateur.', en: 'Saint-Exupéry was a writer and an aviator.', vi: 'Saint-Exupéry là nhà văn và phi công.' }, note: L('Today one says pilote; aviateur sounds like the early days of flying.', 'Ngày nay người ta nói pilote; aviateur gợi thời kỳ đầu của ngành bay.') },
  { id: 'v-s-installer', fr: 's’installer', pos: 'verb', ipa: 'sɛ̃s.ta.le', en: 'to settle (in), to take one’s seat', vi: 'ổn định chỗ ngồi; đến sống, định cư',
    ex: { fr: 'En s’installant dans l’avion, elle a ouvert son livre.', en: 'While settling into the plane, she opened her book.', vi: 'Vừa ngồi vào chỗ trên máy bay, cô mở cuốn sách ra.' }, note: L('Also: s’installer à Lyon = to settle in Lyon.', 'Cũng có nghĩa: s’installer à Lyon = đến sống ở Lyon.') },
];

const day = {
  ...meta(37, 1, 'b1', L('« En partant » — telling a journey with the gérondif', '« Trên đường đi » — kể một chuyến đi với gérondif')),
  prerequisites: ['fr-b1-w36-d06'],
  outcomes: [
    { id: 'o-gerondif-form', ...L('Form the gérondif: en + nous-stem + -ant (en partant, en attendant; en étant, en ayant).', 'Tạo gérondif: en + gốc của nous + -ant (en partant, en attendant; en étant, en ayant).') },
    { id: 'o-gerondif-use', ...L('Use it for two actions at the same time, or for the way something is done — with the same subject.', 'Dùng nó cho hai hành động cùng lúc, hoặc cho cách làm một việc — với cùng chủ ngữ.') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w37d01-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 6, 60: 8 }, outcomes: ['o-gerondif-use'],
      title: L('New words: the long journey', 'Từ mới: chuyến đi dài'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w37d01-v-match', 'vocabulary', 'travel', L('Match each word with its meaning.', 'Nối mỗi từ với nghĩa của nó.'),
          [['l’escale', L('stopover', 'quá cảnh')], ['l’embarquement', L('boarding', 'lên máy bay')], ['la douane', L('customs', 'hải quan')],
           ['le hublot', L('plane window', 'cửa sổ máy bay')], ['épuisé', L('exhausted', 'kiệt sức')], ['l’aviateur', L('aviator', 'phi công')], ['s’installer', L('to settle in', 'ổn định chỗ')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w37d01-v-e1', 'vocabulary', 'travel', L('Lyon–Hanoï n’est pas un vol direct : il y a une… à Paris.', 'Lyon–Hà Nội không phải chuyến bay thẳng: có một… ở Paris.'), ['douane', 'escale', 'hublot'], 1, L('une escale.', 'một điểm quá cảnh.'), { optionsVi: ['hải quan', 'điểm quá cảnh', 'cửa sổ'] }),
      ],
    },
    {
      id: 'w37d01-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 15, 60: 19 }, outcomes: ['o-gerondif-form', 'o-gerondif-use'],
      title: L('Grammar: the gérondif — en + -ant', 'Ngữ pháp: gérondif — en + -ant'),
      grammarTopic: { id: 'g-gerondif', level: 'b1', title: L('The gérondif (en + -ant): formation, simultaneity and manner, same subject', 'Gérondif (en + -ant): cách tạo, hành động đồng thời và cách thức, cùng chủ ngữ') },
      steps: [
        info('w37d01-g-i1', L('One subject, two actions', 'Một chủ ngữ, hai hành động'), [
          { t: 'objective', text: L('A storyteller’s tool: the gérondif lets one person do two things in one sentence. J’ai lu en attendant l’avion — I read while waiting for the plane.', 'Một công cụ của người kể chuyện: gérondif cho phép một người làm hai việc trong một câu. J’ai lu en attendant l’avion — tôi đọc sách trong lúc chờ máy bay.') },
          { t: 'table', head: [L('Verb', 'Động từ'), L('nous form', 'Dạng nous'), L('Gérondif', 'Gérondif')], rows: [
            ['attendre', 'nous attendons', 'en attendant'],
            ['partir', 'nous partons', 'en partant'],
            ['finir', 'nous finissons', 'en finissant'],
            ['faire', 'nous faisons', 'en faisant'],
            ['manger / commencer', 'nous mangeons / commençons', 'en mangeant / en commençant'],
            [L('être, avoir, savoir (irregular)', 'être, avoir, savoir (bất quy tắc)'), '—', 'en étant, en ayant, en sachant']] },
          { t: 'p', text: L('Two uses. 1) At the same time: Elle écoute de la musique en marchant. 2) How, by what means: En prenant le Rhônexpress, on va de la Part-Dieu à l’aéroport en une demi-heure environ. The golden rule: the person who does the -ant action is the subject of the sentence. Reflexive verbs keep their pronoun: en s’installant, en me levant.', 'Hai cách dùng. 1) Cùng lúc: Elle écoute de la musique en marchant. 2) Bằng cách nào, phương tiện gì: En prenant le Rhônexpress, on va de la Part-Dieu à l’aéroport trong khoảng nửa tiếng. Quy tắc vàng: người làm hành động -ant chính là chủ ngữ của câu. Động từ phản thân giữ đại từ: en s’installant, en me levant.') },
          { t: 'p', text: L('Culture inside the grammar: Lyon’s airport is called Lyon-Saint-Exupéry — since 2000, a hundred years after the writer and aviator was born in Lyon. He wrote Le Petit Prince (1943), one of the most translated books in the world. En lisant Le Petit Prince, on apprend aussi le français !', 'Văn hóa trong ngữ pháp: sân bay của Lyon mang tên Lyon-Saint-Exupéry — từ năm 2000, đúng một trăm năm sau khi nhà văn kiêm phi công này sinh ra ở Lyon. Ông viết Hoàng tử bé (Le Petit Prince, 1943), một trong những cuốn sách được dịch nhiều nhất thế giới. En lisant Le Petit Prince, on apprend aussi le français !') },
          { t: 'mistakes', rows: [
            ['En arrivant à Hanoï, le soleil était déjà chaud.', 'En arrivant à Hanoï, j’ai trouvé le soleil déjà chaud.', L('The sun didn’t arrive — Linh did. Same subject!', 'Mặt trời đâu có đến — Linh mới đến. Cùng chủ ngữ!')],
            ['en mangant', 'en mangeant', L('Keep the e of nous mangeons.', 'Giữ chữ e của nous mangeons.')],
            ['en attendre', 'en attendant', L('en + -ant, never en + infinitive.', 'en + -ant, không bao giờ en + nguyên thể.')]] },
        ]),
        mcq('w37d01-g-e1', 'grammar', 'gerondif', L('J’ai lu … l’avion.', 'Tôi đã đọc sách… máy bay.'), ['en attendant', 'en attendre', 'en attendu'], 0, L('en + attendant (nous attendons).', 'en + attendant (nous attendons).')),
        text('w37d01-g-e2', 'grammar', 'gerondif', L('Gérondif of prendre: « ___ le Rhônexpress, on arrive vite à l’aéroport. »', 'Gérondif của prendre: « ___ le Rhônexpress, on arrive vite à l’aéroport. »'), ['En prenant', 'en prenant'], L('nous prenons → en prenant.', 'nous prenons → en prenant.'), { frame: '___ le Rhônexpress, on arrive vite à l’aéroport.' }),
        mcq('w37d01-g-e3', 'grammar', 'gerondif', L('Gérondif of manger:', 'Gérondif của manger:'), ['en mangeant', 'en mangé', 'en manger'], 0, L('nous mangeons → en mangeant.', 'nous mangeons → en mangeant.')),
        text('w37d01-g-e4', 'grammar', 'gerondif', L('Gérondif of faire: « Il a appris le vietnamien ___ des appels vidéo. »', 'Gérondif của faire: « Il a appris le vietnamien ___ des appels vidéo. »'), ['en faisant'], L('nous faisons → en faisant.', 'nous faisons → en faisant.'), { frame: 'Il a appris le vietnamien ___ des appels vidéo.' }),
        mcq('w37d01-g-e5', 'grammar', 'gerondif', L('Which sentence is correct?', 'Câu nào đúng?'), ['En arrivant à l’aéroport, l’avion était déjà là.', 'En arrivant à l’aéroport, la pluie a commencé.', 'En arrivant à l’aéroport, Linh a vu son avion.'], 2, L('Linh arrives AND sees: same subject.', 'Linh đến VÀ thấy: cùng chủ ngữ.')),
        order('w37d01-g-e6', 'grammar', 'gerondif', L('Put in order: “She listens to music while walking.”', 'Sắp xếp: “Cô ấy nghe nhạc trong khi đi bộ.”'),
          ['Elle', 'écoute', 'de', 'la', 'musique', 'en', 'marchant'], L('en + marchant at the end: at the same time. En marchant, elle écoute de la musique is also correct.', 'en + marchant ở cuối: cùng lúc. En marchant, elle écoute de la musique cũng đúng.'), ['marchant', 'la', 'Elle', 'en', 'musique', 'écoute', 'de'], { alts: [['En', 'marchant', 'elle', 'écoute', 'de', 'la', 'musique']] }),
        mcq('w37d01-g-e7', 'grammar', 'gerondif', L('« En partant tôt, tu ne rates pas l’avion. » The gérondif here says…', '« En partant tôt, tu ne rates pas l’avion. » Gérondif ở đây nói…'), ['how / on what condition', 'a reason everyone knows', 'what happened before'], 0, L('By leaving early → the way to succeed.', 'Bằng cách đi sớm → cách để thành công.'), { optionsVi: ['cách thức / điều kiện', 'lý do ai cũng biết', 'điều đã xảy ra trước đó'] }),
        text('w37d01-g-e8', 'grammar', 'gerondif', L('Reflexive: « ___ dans l’avion, elle a ouvert son livre. » (s’installer)', 'Phản thân: « ___ dans l’avion, elle a ouvert son livre. » (s’installer)'), ['En s’installant', 'en s’installant'], L('The pronoun stays: en s’installant.', 'Đại từ giữ nguyên: en s’installant.'), { frame: '___ dans l’avion, elle a ouvert son livre.' }),
      ],
    },
    {
      id: 'w37d01-listen', type: 'listening', skill: 'listening', minutes: { 45: 12, 60: 16 }, outcomes: ['o-gerondif-use'],
      title: L('Listening: Monday 5 July, from Lyon to the sky', 'Nghe: thứ hai 5 tháng bảy, từ Lyon lên trời'),
      steps: [
        { id: 'w37d01-l-d1', kind: 'dialogue', heading: L('Dans le Rhônexpress', 'Trên tàu Rhônexpress'), context: L('Monday 5 July, 7 h 15. Minh goes with Linh from Part-Dieu to the airport and carries her suitcase. Then the messages of the day.', 'Thứ hai, ngày 5 tháng bảy, 7 giờ 15. Minh đưa Linh từ Part-Dieu ra sân bay và xách vali giúp cô. Rồi là những tin nhắn trong ngày.'), lines: [
          { sp: 'Minh', fr: 'Ta valise pèse combien ? Elle pèse une tonne !', en: 'How much does your suitcase weigh? It weighs a ton!', vi: 'Vali của cậu nặng bao nhiêu thế? Nặng cả tấn ấy!' },
          { sp: 'Linh', fr: 'Vingt-trois kilos. Deux kilos de chocolat, du fromage pour mon père… et l’album, bien sûr. Je l’ai regardé hier soir en faisant ma valise.', en: 'Twenty-three kilos. Two kilos of chocolate, cheese for my father… and the album, of course. I looked at it last night while packing.', vi: 'Hai mươi ba ký. Hai ký sô-cô-la, phô mai cho bố mình… và cuốn album, tất nhiên. Tối qua mình vừa xếp vali vừa xem nó.' },
          { sp: 'Minh', fr: 'En arrivant à Hanoï, tu embrasses ta grand-mère pour nous. Et tu nous racontes le secret du phở !', en: 'When you arrive in Hanoi, give your grandmother a hug from us. And tell us the phở secret!', vi: 'Đến Hà Nội, cậu ôm bà giúp bọn mình nhé. Và kể cho bọn mình nghe bí mật của bát phở!' },
          { sp: 'Linh', fr: 'Promis. Tiens, regarde : l’aéroport s’appelle Saint-Exupéry… Je pars avec un écrivain lyonnais !', en: 'Promise. Look: the airport is called Saint-Exupéry… I’m leaving with a Lyon writer!', vi: 'Mình hứa mà. Này, nhìn kìa: sân bay tên là Saint-Exupéry… Mình ra đi cùng một nhà văn người Lyon!' },
          { sp: 'Camille (message, 9 h 10)', fr: 'Bonjour Linh ! En cliquant sur le lien, j’ai installé le nouveau logiciel : tout marche ! Bon voyage !', en: 'Hi Linh! By clicking on the link, I installed the new software: everything works! Have a good trip!', vi: 'Chào Linh! Bấm vào đường dẫn là mình cài xong phần mềm mới: mọi thứ chạy ngon lành! Đi vui vẻ nhé!' },
          { sp: 'Linh (message, Paris, 12 h 30)', fr: 'Escale à Paris ! En attendant l’embarquement, j’ai acheté Le Petit Prince en français. Je vais le lire en volant vers Hanoï.', en: 'Stopover in Paris! While waiting for boarding, I bought Le Petit Prince in French. I’ll read it while flying to Hanoi.', vi: 'Quá cảnh ở Paris! Trong lúc chờ lên máy bay, mình đã mua cuốn Hoàng tử bé bằng tiếng Pháp. Mình sẽ đọc nó trong lúc bay về Hà Nội.' }],
          glossary: [['installé', L('installed (installer, week 36)', 'đã được cài (installer, tuần 36)')], ['le Rhônexpress', L('the tram-train between Part-Dieu and Lyon airport', 'tàu điện nối ga Part-Dieu với sân bay Lyon')], ['en volant', L('while flying (voler, to fly)', 'trong lúc bay (voler, bay)')]] },
        mcq('w37d01-l-q1', 'listening', 'gerondif', L('When did Linh look at the album?', 'Linh xem cuốn album lúc nào?'), ['On the plane', 'Last night, while packing', 'In the Rhônexpress'], 1, L('hier soir en faisant ma valise — two actions at the same time.', 'tối qua, vừa xếp vali vừa xem — hai hành động cùng lúc.'), { optionsVi: ['Trên máy bay', 'Tối qua, khi xếp vali', 'Trên tàu Rhônexpress'] }),
        mcq('w37d01-l-q2', 'listening', 'travel', L('What does Minh ask Linh to do in Hanoi?', 'Minh nhờ Linh làm gì ở Hà Nội?'), ['Buy him a souvenir', 'Call him every day', 'Hug her grandmother for them and tell them the phở secret'], 2, L('tu embrasses ta grand-mère pour nous… le secret du phở.', 'ôm bà giúp bọn mình… bí mật của bát phở.'), { optionsVi: ['Mua quà lưu niệm cho cậu ấy', 'Gọi cho cậu ấy mỗi ngày', 'Ôm bà giúp mọi người và kể bí mật của bát phở'] }),
        mcq('w37d01-l-q3', 'listening', 'gerondif', L('How did Camille install the new software?', 'Camille đã cài phần mềm mới bằng cách nào?'), ['By calling Thomas', 'By clicking on the link', 'By waiting for Linh'], 1, L('En cliquant sur le lien, j’ai installé… — the gérondif of means, same subject (je).', 'En cliquant sur le lien, j’ai installé… — gérondif chỉ cách thức, cùng chủ ngữ (je).'), { optionsVi: ['Bằng cách gọi Thomas', 'Bằng cách bấm vào đường dẫn', 'Bằng cách chờ Linh'] }),
        mcq('w37d01-l-q4', 'listening', 'travel', L('Where is Linh’s stopover?', 'Linh quá cảnh ở đâu?'), ['In Paris', 'In Lyon', 'In Grenoble'], 0, L('Escale à Paris.', 'Quá cảnh ở Paris.'), { optionsVi: ['Ở Paris', 'Ở Lyon', 'Ở Grenoble'] }),
        mcq('w37d01-l-q5', 'listening', 'travel', L('Why is Lyon airport called Saint-Exupéry?', 'Vì sao sân bay Lyon mang tên Saint-Exupéry?'), ['For a saint of Lyon', 'For a famous street', 'For the writer and aviator born in Lyon'], 2, L('Antoine de Saint-Exupéry, born in Lyon in 1900, author of Le Petit Prince.', 'Antoine de Saint-Exupéry, sinh ở Lyon năm 1900, tác giả Hoàng tử bé.'), { optionsVi: ['Theo tên một vị thánh của Lyon', 'Theo tên một con phố nổi tiếng', 'Theo tên nhà văn kiêm phi công sinh ở Lyon'] }),
        dictation('w37d01-l-dict1', 'En attendant l’embarquement, j’ai acheté un livre.', L('en attendant [ɑ̃.n‿a.tɑ̃.dɑ̃]: liaison en‿attendant, then three nasal [ɑ̃].', 'en attendant [ɑ̃.n‿a.tɑ̃.dɑ̃]: nối âm en‿attendant, rồi ba âm mũi [ɑ̃].')),
      ],
    },
    {
      id: 'w37d01-produce', type: 'production', skill: 'writing', minutes: { 45: 7, 60: 9 }, outcomes: ['o-gerondif-use'],
      title: L('Writing and speaking: your journey', 'Viết và nói: chuyến đi của bạn'),
      steps: [
        { id: 'w37d01-w1', kind: 'write', skill: 'writing',
          prompt: L('Tell a journey you remember in three or four sentences, with at least two gérondifs (at the same time, or how).', 'Kể một chuyến đi mà bạn nhớ trong ba hoặc bốn câu, có ít nhất hai gérondif (cùng lúc, hoặc cách thức).'),
          model: 'L’année dernière, je suis allée à Paris en train. J’ai lu pendant tout le trajet en écoutant de la musique. En arrivant à la gare de Lyon, j’ai pris le métro, et en sortant, j’ai vu la tour Eiffel au bout de la rue. Quelle surprise !',
          hints: [{ re: "(?<![a-zà-ÿœ])en\\s+(s[’']|me\\s+|m[’']|se\\s+)?[a-zà-ÿœ]+ant(?![a-zà-ÿœ])", label: L('A gérondif: en + -ant.', 'Một gérondif: en + -ant.'), miss: L('Add en + -ant: en arrivant, en attendant…', 'Thêm en + -ant: en arrivant, en attendant…') }],
          checklist: [L('The -ant action belongs to the subject.', 'Hành động -ant thuộc về chủ ngữ.'), L('Passé composé for the events.', 'Passé composé cho các sự việc.')] },
        { id: 'w37d01-s1', kind: 'speak', skill: 'speaking', optional45: true,
          prompt: L('A friend asks how you learn French. Answer with two or three gérondifs of means.', 'Một người bạn hỏi bạn học tiếng Pháp thế nào. Trả lời với hai hoặc ba gérondif chỉ cách thức.'),
          question: 'Comment tu apprends le français ?', reference: 'J’apprends en écoutant la radio le matin, en lisant des livres faciles et en parlant avec des amis. Et je révise mes fiches en prenant le tram !' },
      ],
    },
    {
      id: 'w37d01-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 5, 60: 8 }, outcomes: ['o-gerondif-form'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        mcq('w37d01-c1', 'grammar', 'gerondif', L('Gérondif of être:', 'Gérondif của être:'), ['en étant', 'en être', 'en été'], 0, L('Irregular: en étant (and en ayant).', 'Bất quy tắc: en étant (và en ayant).')),
        text('w37d01-c2', 'vocabulary', 'travel', L('Complete: Linh a une place près du ___. (plane window)', 'Hoàn thành: Linh a une place près du ___. (cửa sổ máy bay)'), ['hublot'], L('le hublot.', 'le hublot.'), { frame: 'Linh a une place près du ___.' }),
        mcq('w37d01-c3', 'grammar', 'passive', L('Review from week 36 (passive): « Le mot de passe … lundi par Thomas. »', 'Ôn tuần 36 (bị động): « Le mot de passe … lundi par Thomas. » (Mật khẩu… vào thứ hai bởi Thomas.)'), ['a changé', 'a été changé', 'a été changée'], 1, L('par Thomas → passive; le mot de passe (masculine) → a été changé. (Without par Thomas, « Le mot de passe a changé » would also be correct French.)', 'par Thomas → bị động; le mot de passe (giống đực) → a été changé. (Nếu không có par Thomas, « Le mot de passe a changé » cũng là câu đúng.)')),
      ],
    },
  ],
};

day.provenance.created = '2026-12-01';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-12-01', by: 'Claude (AI acting as French teacher) + automated QA', notes: "Gérondif introduced (formation, simultaneity and means, same-subject rule) through Linh's journey Lyon→Paris→Hanoi on 5 July. Culture: Lyon-Saint-Exupéry (named 2000, writer born in Lyon 1900), Le Petit Prince (1943), the Rhônexpress. Review: two invented distractors removed (en mangant, en sommant — mangant stays only in the mistakes table); Camille's message broke the lesson's own same-subject rule (« En cliquant…, tout a marché ») — rewritten with je, and its question; en sachant added to the irregulars; surtout and installer issues fixed; a redundant « En partant, je pars » and an unnatural joke rewritten; answers rebalanced from 67%." };

module.exports = day;
