// Week 48 · Day 5 — B2 milestone week, integration day 5 (speaking): the B2 interaction toolbox — taking the floor (Permettez-moi de…), nuancing (il est vrai que… ; cependant…), conceding (je te / vous l'accorde), reformulating an objection (Si je vous ai bien compris…), registers (tu among friends, vous with strangers). Story: Friday 24 September, 18 h, the third café philo at Karim's café; the group chose the topic « Le progrès rend-il heureux ? ». Culture: Rousseau's Discours sur les sciences et les arts (1750, prize of the Académie de Dijon), the Jacquard loom and the canuts, the Lumière brothers' first films. Pronunciation: liaison — obligatory, forbidden (h aspiré, after et). AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-corrompre', fr: 'corrompre', pos: 'verb', ipa: 'kɔ.ʁɔ̃pʁ', en: 'to corrupt', vi: 'làm hư hỏng, làm suy đồi',
    ex: { fr: 'Selon Rousseau, les arts ont corrompu les mœurs.', en: 'According to Rousseau, the arts corrupted morals.', vi: 'Theo Rousseau, nghệ thuật đã làm suy đồi phong tục.' }, note: L('Like rompre: il corrompt; past participle corrompu.', 'Chia như rompre: il corrompt; phân từ quá khứ corrompu.') },
  { id: 'v-moeurs', fr: 'mœurs', pos: 'noun', gender: 'f', article: 'les', plural: 'mœurs', ipa: 'mœʁ(s)', en: 'customs, morals', vi: 'phong tục, đạo đức',
    ex: { fr: 'Les mœurs changent avec le temps.', en: 'Customs change with time.', vi: 'Phong tục thay đổi theo thời gian.' }, note: L('Always plural. The final s may be pronounced or not: [mœʁ] or [mœʁs].', 'Luôn ở số nhiều. Chữ s cuối có thể đọc hoặc không: [mœʁ] hoặc [mœʁs].') },
  { id: 'v-remplacer', fr: 'remplacer', pos: 'verb', ipa: 'ʁɑ̃.pla.se', en: 'to replace', vi: 'thay thế',
    ex: { fr: 'Les machines ont remplacé beaucoup d’ouvriers.', en: 'Machines replaced many workers.', vi: 'Máy móc đã thay thế nhiều công nhân.' }, note: L('nous remplaçons (ç before o).', 'nous remplaçons (ç trước o).') },
  { id: 'v-epanouir', fr: 's’épanouir', pos: 'verb', ipa: 'se.pa.nwiʁ', en: 'to flourish, to be fulfilled', vi: 'phát triển trọn vẹn, nở rộ',
    ex: { fr: 'On s’épanouit dans un travail qu’on aime.', en: 'You flourish in a job you love.', vi: 'Người ta phát triển trọn vẹn trong một công việc mình yêu thích.' }, note: L('Like finir: nous nous épanouissons. The noun: l’épanouissement.', 'Chia như finir: nous nous épanouissons. Danh từ: l’épanouissement.') },
];

const day = {
  ...meta(48, 5, 'b2', L('« Le progrès rend-il heureux ? » — the B2 debate', '« Tiến bộ có làm con người hạnh phúc? » — tranh luận B2')),
  prerequisites: ['fr-b2-w48-d04'],
  outcomes: [
    { id: 'o-debat-b2', ...L('Take part in a debate with B2 tools: take the floor, nuance, concede, reformulate, conclude.', 'Tham gia tranh luận bằng công cụ B2: xin phát biểu, nói có sắc thái, nhượng bộ, diễn đạt lại, kết luận.') },
    { id: 'o-liaison', ...L('Make obligatory liaisons and avoid forbidden ones.', 'Nối âm bắt buộc và tránh nối âm bị cấm.') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w48d05-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 5, 60: 7 }, outcomes: ['o-debat-b2'],
      title: L('New words: progress and happiness', 'Từ mới: tiến bộ và hạnh phúc'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w48d05-v-match', 'vocabulary', 'debate', L('Match each word with its meaning.', 'Nối mỗi từ với nghĩa của nó.'),
          [['le progrès', L('progress', 'sự tiến bộ')], ['corrompre', L('to corrupt', 'làm suy đồi')], ['les mœurs', L('customs, morals', 'phong tục')], ['remplacer', L('to replace', 'thay thế')], ['s’épanouir', L('to flourish', 'phát triển trọn vẹn')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
      ],
    },
    {
      id: 'w48d05-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 9, 60: 12 }, outcomes: ['o-debat-b2'],
      title: L('The B2 interaction toolbox', 'Hộp công cụ giao tiếp B2'),
      grammarTopic: { id: 'g-debat-b2', level: 'b2', title: L('B2 debate in one table: take the floor (45), nuance (41), concede (41, 47), reformulate an objection (47), conclude; tu / vous', 'Tranh luận B2 trong một bảng: xin phát biểu (45), sắc thái (41), nhượng bộ (41, 47), diễn đạt lại lời phản đối (47), kết luận; tu / vous') },
      steps: [
        info('w48d05-g-i1', L('Six moves in a debate', 'Sáu nước đi trong tranh luận'), [
          { t: 'table', head: [L('Move', 'Nước đi'), L('Among friends (tu)', 'Giữa bạn bè (tu)'), L('With strangers (vous)', 'Với người lạ (vous)')], rows: [
            [L('take the floor', 'xin phát biểu'), 'Je peux dire un truc ?', 'Permettez-moi de…'],
            [L('nuance', 'nói có sắc thái'), 'C’est vrai, mais…', 'Il est vrai que… ; cependant…'],
            [L('concede', 'nhượng bộ'), 'Je te l’accorde.', 'Je vous l’accorde.'],
            [L('reformulate', 'diễn đạt lại'), 'Tu veux dire que… ?', 'Si je vous ai bien compris, vous pensez que…'],
            [L('disagree', 'phản đối'), 'Pas forcément !', 'Je ne partage pas tout à fait votre point de vue.'],
            [L('conclude', 'kết luận'), 'Bref…', 'En définitive, …']] },
          { t: 'p', text: L('In a café philo you switch between the two columns all evening — tu for friends, vous for strangers — and that switching is itself a B2 skill.', 'Ở cà phê triết học, bạn chuyển qua lại giữa hai cột suốt buổi tối — tu với bạn bè, vous với người lạ — và chính việc chuyển đổi đó cũng là một kỹ năng B2.') },
        ]),
        mcq('w48d05-g-e1', 'grammar', 'register', L('To a stranger who has just spoken: « …, vous pensez que le progrès nous isole ? » (isoler = to isolate)', 'Với một người lạ vừa phát biểu: « …, vous pensez que le progrès nous isole ? » (isoler = cô lập)'), ['Tu veux dire', 'Si je vous ai bien compris', 'Bref'], 1, L('Formal reformulation (week 47).', 'Diễn đạt lại trang trọng (tuần 47).')),
        mcq('w48d05-g-e2', 'grammar', 'nuance', L('« … que les machines aident ; cependant, elles ont aussi détruit des métiers. »', '« … que les machines aident ; cependant, elles ont aussi détruit des métiers. »'), ['Afin', 'Je doute', 'Il est vrai'], 2, L('il est vrai que + indicative… cependant (week 41).', 'il est vrai que + trần thuật… cependant (tuần 41).')),
        mcq('w48d05-g-e3', 'grammar', 'debate', L('To a friend: you grant a point.', 'Với một người bạn: bạn công nhận một điểm.'), ['Je vous l’accorde.', 'Je te l’accorde.', 'Je te le donne.'], 1, L('tu → te.', 'tu → te.')),
        order('w48d05-g-e4', 'grammar', 'debate', L('Put in order: “Allow me to come back to Rousseau.”', 'Sắp xếp: “Cho phép tôi quay lại với Rousseau.”'),
          ['Permettez-moi', 'de revenir', 'sur', 'Rousseau.'], L('permettez-moi de + infinitive (week 45).', 'permettez-moi de + nguyên mẫu (tuần 45).'), ['sur', 'Rousseau.', 'Permettez-moi', 'de revenir']),
        mcq('w48d05-g-e5', 'grammar', 'subjonctif', L('« Je ne pense pas que le progrès … toujours heureux. » (rendre)', '« Je ne pense pas que le progrès … toujours heureux. » (rendre)'), ['rendra', 'rend', 'rende'], 2, L('Negative opinion → subjunctive.', 'Ý kiến phủ định → subjonctif.')),
      ],
    },
    {
      id: 'w48d05-pron', type: 'pronunciation', skill: 'pronunciation', minutes: { 45: 6, 60: 8 }, outcomes: ['o-liaison'],
      title: L('Pronunciation: liaisons you must make, liaisons you must not', 'Phát âm: nối âm bắt buộc, nối âm bị cấm'),
      steps: [
        info('w48d05-p-i1', L('Three rules to keep', 'Ba quy tắc cần nhớ'), [
          { t: 'table', head: [L('Rule', 'Quy tắc'), L('Example', 'Ví dụ')], rows: [
            [L('obligatory: determiner + noun, pronoun + verb', 'bắt buộc: từ hạn định + danh từ, đại từ + động từ'), 'les‿arts [le.zaʁ] · ils‿ont [il.zɔ̃]'],
            [L('forbidden: before an h aspiré', 'bị cấm: trước h bật hơi'), 'les | héros [le.e.ʁo] · les | Halles'],
            [L('forbidden: after et', 'bị cấm: sau et'), 'Rousseau et | eux [e.ø]']] },
          { t: 'p', text: L('An h aspiré is never pronounced, but it blocks liaison and elision: le héros, les | héros. Dictionaries mark it with an asterisk or an apostrophe.', 'Chữ h bật hơi không bao giờ được đọc, nhưng nó chặn nối âm và lược âm: le héros, les | héros. Từ điển đánh dấu nó bằng dấu sao hoặc dấu nháy.') },
        ]),
        mcq('w48d05-p-e1', 'pronunciation', 'liaison', L('« les arts » — liaison?', '« les arts » — có nối âm không?'), ['no', 'yes: [le.zaʁ]'], 1, L('Determiner + noun: obligatory.', 'Từ hạn định + danh từ: bắt buộc.'), { optionsVi: ['không', 'có: [le.zaʁ]'] }),
        mcq('w48d05-p-e2', 'pronunciation', 'liaison', L('« les Halles » (Paris, week 46) — liaison?', '« les Halles » (Paris, tuần 46) — có nối âm không?'), ['yes: [le.zal]', 'no: h aspiré'], 1, L('Halles has an h aspiré: [le.al].', 'Halles có h bật hơi: [le.al].'), { optionsVi: ['có: [le.zal]', 'không: h bật hơi'] }),
        mcq('w48d05-p-e3', 'pronunciation', 'liaison', L('« Rousseau et eux » — liaison after et?', '« Rousseau et eux » — có nối âm sau et không?'), ['only in formal speech', 'always', 'never'], 2, L('The t of et is never linked.', 'Chữ t của et không bao giờ được nối.'), { optionsVi: ['chỉ khi nói trang trọng', 'luôn luôn', 'không bao giờ'] }),
        dictation('w48d05-p-dict1', 'Les arts ont-ils rendu les hommes heureux ?', L('les‿arts, ont-ils [ɔ̃.til], les‿hommes (h muet).', 'les‿arts, ont-ils [ɔ̃.til], les‿hommes (h câm).')),
      ],
    },
    {
      id: 'w48d05-listen', type: 'listening', skill: 'listening', minutes: { 45: 10, 60: 13 }, outcomes: ['o-debat-b2'],
      title: L('Listening: the third café philo', 'Nghe: buổi cà phê triết học thứ ba'),
      steps: [
        { id: 'w48d05-l-d1', kind: 'dialogue', heading: L('« Le progrès rend-il heureux ? »', '« Tiến bộ có làm con người hạnh phúc? »'), context: L('Friday 24 September, 18 h, at Karim’s café. The group chose the topic; Bastien hosts. Linh, Mei, Minh and Hugo are there, with some strangers (vous). Karim listens before his 19 h shift.', 'Thứ sáu, ngày 24 tháng chín, 18 giờ, ở quán cà phê của Karim. Cả nhóm đã chọn chủ đề; Bastien điều phối. Linh, Mei, Minh và Hugo có mặt, cùng vài người lạ (xưng vous). Karim nghe trước ca 19 giờ.'), lines: [
          { sp: 'Bastien', fr: 'Bonsoir à tous. Une question que l’Académie de Dijon avait mise au concours, et à laquelle Rousseau a répondu en 1750 : le progrès des sciences et des arts a-t-il rendu les hommes meilleurs ? Sa réponse était non, et elle lui a valu le prix. Et vous ?', en: 'Good evening, everyone. A question the Academy of Dijon set for a competition, which Rousseau answered in 1750: did the progress of the sciences and the arts make people better? His answer was no, and it won him the prize. And you?', vi: 'Chào buổi tối mọi người. Một câu hỏi mà Viện Hàn lâm Dijon đã đưa ra thi, và Rousseau đã trả lời năm 1750: sự tiến bộ của khoa học và nghệ thuật có làm con người tốt hơn không? Câu trả lời của ông là không, và nó đã giúp ông đoạt giải. Còn các bạn?' },
          { sp: 'Une dame', fr: 'Permettez-moi de répondre par l’histoire de notre quartier. Le métier Jacquard était un progrès formidable ; or, les canuts ont été payés de moins en moins, et ils se sont révoltés.', en: 'Allow me to answer with the history of our neighbourhood. The Jacquard loom was a tremendous advance; yet the canuts were paid less and less, and they rose up.', vi: 'Cho phép tôi trả lời bằng lịch sử khu phố của chúng ta. Khung cửi Jacquard là một tiến bộ tuyệt vời; thế nhưng thợ dệt bị trả lương ngày càng ít, và họ đã nổi dậy.' },
          { sp: 'Mei', fr: 'Je vous l’accorde, madame. Cependant, il ne faut pas confondre le progrès et la façon dont on le partage. Les frères Lumière ont inventé le cinématographe ici, à Lyon : ce progrès-là a rendu des millions de gens heureux !', en: 'I grant you that, madam. However, we mustn’t confuse progress with the way it is shared. The Lumière brothers invented the Cinématographe here, in Lyon: that kind of progress has made millions of people happy!', vi: 'Cháu công nhận điều đó, thưa bà. Tuy nhiên, không nên nhầm lẫn tiến bộ với cách người ta chia sẻ nó. Anh em nhà Lumière đã phát minh ra máy chiếu phim Cinématographe ngay tại Lyon: tiến bộ ấy đã làm hàng triệu người hạnh phúc!' },
          { sp: 'Hugo', fr: 'Ça dépend du film, Mei !', en: 'Depends on the film, Mei!', vi: 'Còn tùy phim đấy, Mei!' },
          { sp: 'Minh', fr: 'Si je vous ai bien compris, madame, vous pensez que le progrès rend heureux seulement s’il est juste ?', en: 'If I have understood you correctly, madam, you think progress makes people happy only if it is fair?', vi: 'Nếu cháu hiểu đúng thì bà nghĩ rằng tiến bộ chỉ làm người ta hạnh phúc nếu nó công bằng?' },
          { sp: 'Une dame', fr: 'Exactement, jeune homme. Vous le dites mieux que moi !', en: 'Exactly, young man. You put it better than I did!', vi: 'Chính xác, chàng trai. Cậu nói hay hơn tôi đấy!' },
          { sp: 'Linh', fr: 'Pour conclure, si tu me le permets, Bastien : je ne pense pas que le progrès rende heureux tout seul. Il faut que nous décidions ensemble de son usage — comme pour la fontaine du marché.', en: 'To conclude, if you’ll allow me, Bastien: I don’t think progress makes people happy on its own. We have to decide together how to use it — like for the market fountain.', vi: 'Để kết luận, nếu cậu cho phép, Bastien: mình không nghĩ tiến bộ tự nó làm người ta hạnh phúc. Chúng ta phải cùng nhau quyết định cách dùng nó — giống như chuyện đài nước ở chợ.' },
          { sp: 'Karim', fr: 'Et la machine à café, c’est un progrès ou pas ? Moi, elle me rend très heureux !', en: 'And the coffee machine — progress or not? It makes me very happy!', vi: 'Còn máy pha cà phê thì sao, có phải tiến bộ không? Mình thì nó làm mình rất hạnh phúc!' }],
          glossary: [['l’Académie de Dijon', L('a learned society in Dijon; its essay prize, won in 1750, made Rousseau famous', 'một hội học thuật ở Dijon; giải thưởng luận văn mà ông giành được năm 1750 đã làm Rousseau nổi tiếng')], ['confondre', L('to confuse, to mix up', 'nhầm lẫn')], ['l’usage', L('the use (of something)', 'cách sử dụng')]] },
        mcq('w48d05-l-q1', 'listening', 'culture', L('What did Rousseau answer to the Academy of Dijon’s question (1750)?', 'Rousseau đã trả lời câu hỏi của Viện Hàn lâm Dijon (1750) thế nào?'), ['He did not answer', 'Yes, absolutely', 'No: progress in the sciences and arts had not made people better'], 2, L('« Sa réponse était non. » (the Discours sur les sciences et les arts)', '« Sa réponse était non. » (câu trả lời của ông là không — Discours sur les sciences et les arts)'), { optionsVi: ['Ông không trả lời', 'Có, hoàn toàn', 'Không: tiến bộ của khoa học và nghệ thuật không làm con người tốt hơn'] }),
        mcq('w48d05-l-q2', 'listening', 'argument', L('The lady: « Le métier Jacquard était un progrès formidable ; or… » — or introduces…', 'Bà: « Le métier Jacquard était un progrès formidable ; or… » — or đưa vào…'), ['a decisive fact that turns the argument', 'a second example of the same idea', 'a conclusion'], 0, L('Week 41: or = the decisive fact.', 'Tuần 41: or = sự kiện quyết định.'), { optionsVi: ['một sự kiện quyết định làm xoay chiều lập luận', 'một ví dụ thứ hai cho cùng ý', 'một kết luận'] }),
        mcq('w48d05-l-q3', 'listening', 'debate', L('How does Mei disagree with the lady?', 'Mei phản đối bà ấy thế nào?'), ['She concedes (je vous l’accorde), then nuances with cependant', 'She interrupts rudely', 'She agrees completely'], 0, L('Concede, then counter.', 'Nhượng bộ, rồi phản bác.'), { optionsVi: ['Cô nhượng bộ (je vous l’accorde), rồi thêm sắc thái với cependant', 'Cô ngắt lời thô lỗ', 'Cô hoàn toàn đồng ý'] }),
        mcq('w48d05-l-q4', 'listening', 'debate', L('What does Minh do?', 'Minh làm gì?'), ['He reformulates the lady’s idea to check he understood', 'He changes the subject', 'He tells a joke'], 0, L('« Si je vous ai bien compris… » (week 47).', '« Si je vous ai bien compris… » (tuần 47).'), { optionsVi: ['Cậu diễn đạt lại ý của bà để kiểm tra mình hiểu đúng', 'Cậu đổi chủ đề', 'Cậu kể chuyện cười'] }),
        mcq('w48d05-l-q5', 'listening', 'register', L('Linh says « si tu me le permets, Bastien » but Minh says « madame » and vous. Why?', 'Linh nói « si tu me le permets, Bastien » nhưng Minh nói « madame » và vous. Vì sao?'), ['Bastien is a friend; the lady is a stranger', 'Linh is impolite', 'Minh is older'], 0, L('tu for friends, vous for strangers — in the same debate.', 'tu với bạn bè, vous với người lạ — trong cùng một cuộc tranh luận.'), { optionsVi: ['Bastien là bạn; bà ấy là người lạ', 'Linh bất lịch sự', 'Minh lớn tuổi hơn'] }),
        dictation('w48d05-l-dict1', 'Je ne pense pas que le progrès rende heureux tout seul.', L('rende: subjunctive of rendre after a negative opinion.', 'rende: subjonctif của rendre sau ý kiến phủ định.')),
      ],
    },
    {
      id: 'w48d05-speak', type: 'speaking', skill: 'speaking', minutes: { 45: 10, 60: 13 }, outcomes: ['o-debat-b2'],
      title: L('Speaking: your voice in the debate', 'Nói: tiếng nói của bạn trong cuộc tranh luận'),
      steps: [
        { id: 'w48d05-s1', kind: 'speak', skill: 'speaking',
          prompt: L('Take the floor formally and give your answer to « Le progrès rend-il heureux ? » with one example and one nuance.', 'Xin phát biểu trang trọng và trả lời câu hỏi « Tiến bộ có làm con người hạnh phúc? » với một ví dụ và một sắc thái.'),
          question: 'Qui souhaite prendre la parole ?', reference: 'Permettez-moi de donner mon avis. Il est vrai que le téléphone nous rapproche de nos familles ; cependant, il nous empêche parfois de parler à la personne qui est en face de nous.' },
        { id: 'w48d05-s2', kind: 'speak', skill: 'speaking',
          prompt: L('A stranger says: « Avant, on était plus heureux. » Reformulate his idea, concede a point, then disagree politely.', 'Một người lạ nói: « Trước đây người ta hạnh phúc hơn. » Diễn đạt lại ý của ông, nhượng bộ một điểm, rồi phản đối lịch sự.'),
          question: 'Avant, on était plus heureux.', reference: 'Si je vous ai bien compris, vous pensez que la vie était plus simple autrefois. Je vous l’accorde sur un point : on avait plus de temps. Cependant, je ne partage pas tout à fait votre point de vue : on vivait aussi moins longtemps.' },
        { id: 'w48d05-s3', kind: 'speak', skill: 'speaking', optional45: true,
          prompt: L('Conclude the debate in two sentences with en définitive and a subjunctive.', 'Kết luận cuộc tranh luận trong hai câu với en définitive và một subjonctif.'),
          question: 'Pour conclure ?', reference: 'En définitive, le progrès peut rendre heureux. Encore faut-il qu’il soit partagé.' },
      ],
    },
    {
      id: 'w48d05-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 5, 60: 7 }, outcomes: ['o-debat-b2', 'o-liaison'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        mcq('w48d05-c1', 'grammar', 'register', L('The formal equivalent of « Pas forcément ! » is…', 'Cách nói trang trọng của « Pas forcément ! » là…'), ['Je ne partage pas tout à fait votre point de vue.', 'N’importe quoi !', 'Bref.'], 0, L('Week 45.', 'Tuần 45.')),
        mcq('w48d05-c2', 'pronunciation', 'liaison', L('Which needs a liaison?', 'Cụm nào cần nối âm?'), ['les amis', 'les héros', 'et alors'], 0, L('Determiner + noun with h muet or vowel: les‿amis.', 'Từ hạn định + danh từ bắt đầu bằng nguyên âm: les‿amis.')),
        mcq('w48d05-c3', 'vocabulary', 'culture', L('Rousseau’s essay of 1750 was written for…', 'Bài luận năm 1750 của Rousseau được viết cho…'), ['a competition of the Academy of Dijon', 'the Lumière brothers', 'a café philo'], 0, L('The Discours sur les sciences et les arts.', 'Discours sur les sciences et les arts.'), { optionsVi: ['một cuộc thi của Viện Hàn lâm Dijon', 'anh em nhà Lumière', 'một buổi cà phê triết học'] }),
        mcq('w48d05-c4', 'grammar', 'subjonctif', L('« Encore faut-il qu’il … partagé. »', '« Encore faut-il qu’il … partagé. »'), ['soit', 'est', 'sera'], 0, L('il faut que + subjunctive.', 'il faut que + subjonctif.')),
      ],
    },
  ],
};

day.provenance.created = '2026-12-02';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-12-02', by: 'Claude (AI acting as French teacher) + automated QA', notes: "Integration day 5 (speaking): the B2 interaction toolbox; the third café philo (Friday 24 September) « Le progrès rend-il heureux ? »; liaison rules (obligatory, h aspiré, after et). Culture: Rousseau's Discours sur les sciences et les arts (prize of the Académie de Dijon, 1750), the Jacquard loom and the canuts, the Lumière brothers' Cinématographe. Review: **the Dijon question was set in 1749; Rousseau answered and won in 1750** → wording fixed; « inventé le cinéma » overstated → le cinématographe; « C'est mieux dit que moi » (ungrammatical) → Vous le dites mieux que moi; a nuance item with two possible answers (il semble que + aident); Vietnamese cháu/bà between young speakers and an older lady; duplicate word progrès removed." };

module.exports = day;
