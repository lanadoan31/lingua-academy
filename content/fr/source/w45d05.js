// Week 45 · Day 5 — Speaking: formal interaction in a debate — taking the floor (Permettez-moi de…, Si vous me le permettez…), interrupting (Je me permets de vous interrompre), disagreeing with courtesy (Je ne partage pas tout à fait votre point de vue), adding (Puis-je ajouter que… ?), returning to a point (Je souhaiterais revenir sur…). The second café philo at Karim's café (Friday 3 September, 18 h): « Peut-on être heureux sans les autres ? » — Rousseau's Rêveries, Montaigne and La Boétie, Sartre's « L'enfer, c'est les autres » (Huis clos, 1944). AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-permettez-moi', fr: 'permettez-moi de', pos: 'expression', ipa: 'pɛʁ.mɛ.te mwa də', en: 'allow me to (formal)', vi: 'cho phép tôi (trang trọng)',
    ex: { fr: 'Permettez-moi de citer Montaigne.', en: 'Allow me to quote Montaigne.', vi: 'Cho phép tôi trích dẫn Montaigne.' }, note: L('Imperative of permettre (like mettre, week 40).', 'Mệnh lệnh của permettre (như mettre, tuần 40).') },
  { id: 'v-partager-avis', fr: 'partager un point de vue', pos: 'expression', ipa: 'paʁ.ta.ʒe œ̃ pwɛ̃ də vy', en: 'to share a point of view, to agree', vi: 'đồng quan điểm',
    ex: { fr: 'Je ne partage pas tout à fait votre point de vue.', en: 'I don’t entirely share your point of view.', vi: 'Tôi không hoàn toàn đồng quan điểm với ông/bà.' }, note: L('A courteous way to disagree.', 'Một cách lịch sự để không đồng ý.') },
  { id: 'v-solitude', fr: 'solitude', pos: 'noun', gender: 'f', article: 'la', plural: 'solitudes', ipa: 'sɔ.li.tyd', en: 'solitude, loneliness', vi: 'sự cô đơn, sự đơn độc',
    ex: { fr: 'Un peu de solitude fait du bien.', en: 'A little solitude does you good.', vi: 'Một chút đơn độc thì tốt cho mình.' }, note: L('The adjective: solitaire.', 'Tính từ: solitaire.') },
  { id: 'v-amitie', fr: 'amitié', pos: 'noun', gender: 'f', article: 'l’', plural: 'amitiés', ipa: 'a.mi.tje', en: 'friendship', vi: 'tình bạn',
    ex: { fr: 'Montaigne a écrit un essai sur l’amitié.', en: 'Montaigne wrote an essay on friendship.', vi: 'Montaigne đã viết một bài tiểu luận về tình bạn.' }, note: null },
  { id: 'v-revenir-sur', fr: 'revenir sur', pos: 'verb', ipa: 'ʁə.və.niʁ syʁ', en: 'to come back to (a point)', vi: 'quay lại (một ý)',
    ex: { fr: 'Je souhaiterais revenir sur ce que vous avez dit.', en: 'I would like to come back to what you said.', vi: 'Tôi muốn quay lại điều ông/bà vừa nói.' }, note: null },
];

const day = {
  ...meta(45, 5, 'b2', L('« Permettez-moi de… » — formal speech in a debate', '« Cho phép tôi… » — lời nói trang trọng trong tranh luận')),
  prerequisites: ['fr-b2-w45-d04'],
  outcomes: [
    { id: 'o-formal-debate', ...L('Take the floor, interrupt, disagree, add and come back to a point in a formal register.', 'Phát biểu, ngắt lời, phản đối, bổ sung và quay lại một ý bằng văn phong trang trọng.') },
    { id: 'o-switch-register', ...L('Switch between the tu of friends and the vous of a public debate.', 'Chuyển đổi giữa « tu » của bạn bè và « vous » của một cuộc tranh luận công khai.') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w45d05-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 5, 60: 7 }, outcomes: ['o-formal-debate'],
      title: L('New words: speaking up politely', 'Từ mới: phát biểu lịch sự'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w45d05-v-match', 'vocabulary', 'debate', L('Match each expression with its meaning.', 'Nối mỗi cách nói với nghĩa của nó.'),
          [['permettez-moi de', L('allow me to', 'cho phép tôi')], ['interrompre', L('to interrupt', 'ngắt lời')], ['partager un point de vue', L('to share a view', 'đồng quan điểm')], ['la solitude', L('solitude', 'sự đơn độc')],
           ['l’amitié', L('friendship', 'tình bạn')], ['revenir sur', L('to come back to', 'quay lại')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w45d05-v-e1', 'vocabulary', 'debate', L('The formal equivalent of « Pardon de te couper » (week 41) is…', 'Cách nói trang trọng của « Pardon de te couper » (tuần 41) là…'), ['Je me permets de vous interrompre.', 'Tais-toi !', 'Revenons à nos moutons.'], 0, L('se permettre de + vous + interrompre.', 'se permettre de + vous + interrompre.')),
      ],
    },
    {
      id: 'w45d05-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 9, 60: 12 }, outcomes: ['o-formal-debate', 'o-switch-register'],
      title: L('Grammar for interaction: the debate, in a suit and tie', 'Ngữ pháp giao tiếp: tranh luận, trong bộ vest'),
      grammarTopic: { id: 'g-debat-formel', level: 'b2', title: L('Formal debate: Permettez-moi de…, Je me permets de vous interrompre, Je ne partage pas tout à fait votre point de vue, Puis-je ajouter que… ?, Je souhaiterais revenir sur…', 'Tranh luận trang trọng: Permettez-moi de…, Je me permets de vous interrompre, Je ne partage pas tout à fait votre point de vue, Puis-je ajouter que… ?, Je souhaiterais revenir sur…') },
      steps: [
        info('w45d05-g-i1', L('Week 41 with friends, week 45 in public', 'Tuần 41 với bạn bè, tuần 45 trước công chúng'), [
          { t: 'table', head: [L('To…', 'Để…'), L('Among friends (week 41)', 'Giữa bạn bè (tuần 41)'), L('In public, formal', 'Trước công chúng, trang trọng')], rows: [
            [L('take the floor', 'xin phát biểu'), 'Je peux dire un truc ?', 'Permettez-moi de… / Si vous me le permettez,…'],
            [L('interrupt', 'ngắt lời'), 'Pardon de te couper…', 'Je me permets de vous interrompre…'],
            [L('disagree', 'phản đối'), 'Pas forcément !', 'Je ne partage pas tout à fait votre point de vue.'],
            [L('add', 'bổ sung'), 'Et puis…', 'Puis-je ajouter que… ?'],
            [L('come back to a point', 'quay lại một ý'), 'Revenons à nos moutons !', 'Je souhaiterais revenir sur…']] },
          { t: 'p', text: L('Formal French uses the conditionnel (je souhaiterais), inversion (Puis-je… ?), vous, and complete sentences with ne. The ideas are the same; the clothes change. In a café philo the French often mix the two: vous for a stranger, tu for a friend — in the same debate.', 'Tiếng Pháp trang trọng dùng conditionnel (je souhaiterais), đảo ngữ (Puis-je… ?), vous, và câu hoàn chỉnh có ne. Ý tưởng vẫn vậy; chỉ đổi trang phục. Ở cà phê triết học, người Pháp thường trộn cả hai: vous với người lạ, tu với bạn bè — trong cùng một cuộc tranh luận.') },
          { t: 'mistakes', rows: [
            ['Je me permets de te interrompre.', 'Je me permets de t’interrompre. / …de vous interrompre.', L('Elision: te → t’ before a vowel.', 'Lược âm: te → t’ trước nguyên âm.')],
            ['Puis-je d’ajouter… ?', 'Puis-je ajouter… ?', L('pouvoir + infinitive, no de.', 'pouvoir + nguyên mẫu, không có de.')]] },
        ]),
        mcq('w45d05-g-e1', 'grammar', 'register', L('To a stranger at a public debate: « … de vous interrompre. »', 'Với một người lạ trong cuộc tranh luận công khai: « … de vous interrompre. »'), ['Je me permets', 'Je te permets', 'Permets-moi'], 0, L('je me permets de + vous: formal.', 'je me permets de + vous: trang trọng.')),
        mcq('w45d05-g-e2', 'grammar', 'register', L('A courteous disagreement:', 'Một sự phản đối lịch sự:'), ['N’importe quoi !', 'T’as tort.', 'Je ne partage pas tout à fait votre point de vue.'], 2, L('Polite, partial, formal.', 'Lịch sự, một phần, trang trọng.')),
        text('w45d05-g-e3', 'grammar', 'register', L('Complete with the inversion of pouvoir: « ___-je ajouter un exemple ? »', 'Hoàn thành bằng đảo ngữ của pouvoir: « ___-je ajouter un exemple ? »'), ['Puis'], L('Puis-je… ? (not « peux-je »).', 'Puis-je… ? (không nói « peux-je »).'), { frame: '___-je ajouter un exemple ?' }),
        order('w45d05-g-e4', 'grammar', 'register', L('Put in order: “I would like to come back to what you said.”', 'Sắp xếp: “Tôi muốn quay lại điều ông/bà đã nói.”'),
          ['Je souhaiterais', 'revenir sur', 'ce que', 'vous avez dit.'], L('je souhaiterais + revenir sur + ce que…', 'je souhaiterais + revenir sur + ce que…'), ['ce que', 'vous avez dit.', 'Je souhaiterais', 'revenir sur']),
        match('w45d05-g-e5', 'grammar', 'register', L('Match each familiar phrase with its formal equivalent.', 'Nối mỗi cách nói thân mật với cách nói trang trọng tương ứng.'),
          [['Pardon de te couper', L('Je me permets de vous interrompre', 'Je me permets de vous interrompre')], ['Pas forcément !', L('Je ne partage pas tout à fait votre point de vue', 'Je ne partage pas tout à fait votre point de vue')], ['Revenons à nos moutons', L('Je souhaiterais revenir sur la question', 'Je souhaiterais revenir sur la question')]],
          L('Same move, different register.', 'Cùng một nước đi, khác văn phong.')),
        mcq('w45d05-g-e6', 'grammar', 'conditionnel', L('« Je … revenir sur votre exemple. » (vouloir, polite)', '« Je … revenir sur votre exemple. » (vouloir, lịch sự)'), ['voudrais', 'veux', 'voudrai'], 0, L('The polite conditionnel: je voudrais.', 'Conditionnel lịch sự: je voudrais.')),
      ],
    },
    {
      id: 'w45d05-pron', type: 'pronunciation', skill: 'pronunciation', minutes: { 45: 6, 60: 8 }, outcomes: ['o-switch-register'],
      title: L('Pronunciation: inversion and liaison', 'Phát âm: đảo ngữ và nối âm'),
      steps: [
        info('w45d05-p-i1', L('The sounds of formality', 'Âm thanh của sự trang trọng'), [
          { t: 'p', text: L('Formal speech keeps every syllable and makes more optional liaisons: « Je souhaiterais‿ajouter… », « Nous avons‿été… », « C’est‿important ». In « Puis-je ajouter ? » [pɥi.ʒa.ʒu.te], the e of je drops and [ʒ] links to the vowel: that is enchaînement, not liaison. After an inverted pronoun there is no liaison: « Pourriez-vous | expliquer ? ».', 'Lời nói trang trọng giữ đủ mọi âm tiết và nối âm tùy chọn nhiều hơn: « Je souhaiterais‿ajouter… », « Nous avons‿été… », « C’est‿important ». Trong « Puis-je ajouter ? » [pɥi.ʒa.ʒu.te], âm e của je rơi và [ʒ] nối với nguyên âm sau: đó là nối âm liền (enchaînement), không phải liaison. Sau đại từ đảo ngữ thì không nối âm: « Pourriez-vous | expliquer ? ».') },
        ]),
        mcq('w45d05-p-e1', 'pronunciation', 'sounds', L('In careful formal speech, which optional liaison can you make in « Je souhaiterais ajouter un exemple »?', 'Khi nói trang trọng, cẩn thận, bạn có thể nối âm tùy chọn nào trong « Je souhaiterais ajouter un exemple »?'), ['souhaiterais‿ajouter [swɛ.tʁɛ.za.ʒu.te]', 'No liaison is possible here.'], 0, L('verb + vowel: an optional liaison, more frequent in formal speech.', 'động từ + nguyên âm: nối âm tùy chọn, thường gặp hơn khi nói trang trọng.'), { audio: 'Je souhaiterais ajouter un exemple.', optionsVi: ['souhaiterais‿ajouter [swɛ.tʁɛ.za.ʒu.te]', 'Không thể nối âm ở đây.'] }),
        mcq('w45d05-p-e2', 'pronunciation', 'register', L('Listen. Formal or familiar?', 'Nghe. Trang trọng hay thân mật?'), ['formal', 'familiar'], 0, L('Je ne partage pas tout à fait votre point de vue — vous, ne, a full sentence.', 'Je ne partage pas tout à fait votre point de vue — vous, ne, câu đầy đủ.'), { audio: 'Je ne partage pas tout à fait votre point de vue.', optionsVi: ['trang trọng', 'thân mật'] }),
        dictation('w45d05-p-dict1', 'Permettez-moi de citer Montaigne.', L('permettez [pɛʁ.mɛ.te].', 'permettez [pɛʁ.mɛ.te].')),
      ],
    },
    {
      id: 'w45d05-listen', type: 'listening', skill: 'listening', minutes: { 45: 10, 60: 13 }, outcomes: ['o-formal-debate', 'o-switch-register'],
      title: L('Listening: the second café philo', 'Nghe: buổi cà phê triết học thứ hai'),
      steps: [
        { id: 'w45d05-l-d1', kind: 'dialogue', heading: L('« Peut-on être heureux sans les autres ? »', '« Có thể hạnh phúc mà không cần người khác không? »'), context: L('Friday 3 September, 18 h, at Karim’s café. Yuki hosts; the rule of Karim’s boss still applies (everyone has a drink). Karim listens before his 19 h shift. There are some strangers this time, so people use vous with them.', 'Thứ sáu, ngày 3 tháng chín, 18 giờ, ở quán cà phê của Karim. Yuki điều phối; quy định của ông chủ Karim vẫn áp dụng (ai cũng gọi đồ uống). Karim nghe trước ca 19 giờ. Lần này có vài người lạ, nên mọi người xưng vous với họ.'), lines: [
          { sp: 'Yuki', fr: 'Bonsoir à tous. Notre question : peut-on être heureux sans les autres ? Qui souhaite commencer ?', en: 'Good evening everyone. Our question: can one be happy without other people? Who would like to start?', vi: 'Chào buổi tối mọi người. Câu hỏi của chúng ta: có thể hạnh phúc mà không cần người khác không? Ai muốn bắt đầu?' },
          { sp: 'Un monsieur', fr: 'Permettez-moi de commencer par Rousseau. Ses Rêveries du promeneur solitaire, écrites à la fin de sa vie, commencent par cette phrase : « Me voici donc seul sur la terre. » Et dans ce livre, il semble avoir trouvé une forme de paix dans la solitude.', en: 'Allow me to begin with Rousseau. His Reveries of the Solitary Walker, written at the end of his life, begin with this sentence: “So here I am, alone on earth.” And in that book he seems to have found a kind of peace in solitude.', vi: 'Cho phép tôi bắt đầu với Rousseau. Cuốn Những mộng tưởng của người dạo bước cô độc, viết vào cuối đời ông, mở đầu bằng câu: « Thế là tôi đây, một mình trên trái đất. » Và trong cuốn sách ấy, ông dường như đã tìm thấy một kiểu bình yên trong cô đơn.' },
          { sp: 'Mei', fr: 'Je me permets de vous interrompre : une forme de paix, oui, mais du bonheur ? Je ne partage pas tout à fait votre point de vue.', en: 'Excuse me for interrupting: a kind of peace, yes, but happiness? I don’t entirely share your point of view.', vi: 'Tôi xin phép ngắt lời ông: một kiểu bình yên, vâng, nhưng hạnh phúc ư? Tôi không hoàn toàn đồng quan điểm với ông.' },
          { sp: 'Linh', fr: 'Puis-je ajouter Montaigne ? Il parle de son ami La Boétie et explique leur amitié par cette phrase : « Parce que c’était lui, parce que c’était moi. » Pour moi, cette phrase répond à la question.', en: 'May I add Montaigne? He speaks of his friend La Boétie and explains their friendship with this sentence: “Because it was he, because it was I.” For me, this sentence answers the question.', vi: 'Tôi có thể thêm Montaigne không? Ông nói về người bạn La Boétie và giải thích tình bạn của họ bằng câu này: « Vì đó là anh ấy, vì đó là tôi. » Với tôi, câu này đã trả lời câu hỏi.' },
          { sp: 'Hugo', fr: 'Et Sartre ? « L’enfer, c’est les autres » !', en: 'And Sartre? “Hell is other people”!', vi: 'Còn Sartre thì sao? « Địa ngục là người khác »!' },
          { sp: 'Bastien', fr: 'Si tu me le permets, Hugo, je souhaiterais revenir sur cette phrase. Elle vient de la pièce Huis clos, en 1944. Sartre l’a expliqué lui-même plus tard : on la comprend souvent mal. Les autres ne sont pas toujours un enfer ; ce sont nos relations avec eux qui peuvent le devenir quand elles sont mauvaises.', en: 'If you’ll allow me, Hugo, I’d like to come back to that sentence. It comes from the play Huis clos, in 1944. Sartre explained it himself later: it is often misunderstood. Other people are not always hell; it is our relationships with them that can become hell when they are bad.', vi: 'Nếu cậu cho phép, Hugo, mình muốn quay lại câu đó. Nó đến từ vở kịch Huis clos (Kín cửa), năm 1944. Sau này chính Sartre đã giải thích: người ta thường hiểu sai câu ấy. Người khác không phải lúc nào cũng là địa ngục; chính mối quan hệ của ta với họ mới có thể thành địa ngục khi chúng tồi tệ.' },
          { sp: 'Karim', fr: 'Moi, je n’ai pas lu Sartre. Mais sans les clients, ce café serait bien triste !', en: 'I haven’t read Sartre. But without the customers, this café would be very sad!', vi: 'Mình chưa đọc Sartre. Nhưng không có khách, quán cà phê này sẽ buồn lắm!' },
          { sp: 'Yuki', fr: 'Pour conclure, si vous me le permettez : on peut aimer la solitude, mais il semble que le bonheur ait souvent besoin des autres. La prochaine fois, je vous laisse choisir le sujet !', en: 'To conclude, if you will allow me: one can love solitude, but it seems happiness often needs other people. Next time, I’ll let you choose the topic!', vi: 'Để kết luận, nếu mọi người cho phép: ta có thể yêu sự cô đơn, nhưng có vẻ hạnh phúc thường cần đến người khác. Lần sau, tôi để mọi người chọn chủ đề!' }],
          glossary: [['Les Rêveries du promeneur solitaire', L('Rousseau’s last book (written 1776–1778, published 1782)', 'cuốn sách cuối cùng của Rousseau (viết 1776–1778, xuất bản 1782)')], ['La Boétie', L('Étienne de La Boétie, Montaigne’s friend, who died young in 1563', 'Étienne de La Boétie, bạn của Montaigne, mất sớm năm 1563')], ['l’enfer', L('hell', 'địa ngục')], ['une pièce (de théâtre)', L('a play', 'một vở kịch')], ['Huis clos', L('« No Exit », Sartre’s play (1944)', '« Kín cửa », vở kịch của Sartre (1944)')]] },
        mcq('w45d05-l-q1', 'listening', 'culture', L('Which author does the stranger quote first?', 'Người lạ trích dẫn tác giả nào đầu tiên?'), ['Sartre', 'Montaigne', 'Rousseau'], 2, L('Rousseau: « Me voici donc seul sur la terre. »', 'Rousseau: « Me voici donc seul sur la terre. »')),
        mcq('w45d05-l-q2', 'listening', 'register', L('How does Mei disagree with the stranger?', 'Mei phản đối người lạ thế nào?'), ['Rudely', 'Formally: she apologises for interrupting and says she doesn’t entirely share his view', 'She says nothing'], 1, L('Je me permets de vous interrompre… Je ne partage pas tout à fait votre point de vue.', 'Tôi xin phép ngắt lời ông… Tôi không hoàn toàn đồng quan điểm với ông.'), { optionsVi: ['Thô lỗ', 'Trang trọng: cô xin phép ngắt lời và nói không hoàn toàn đồng quan điểm', 'Cô không nói gì'] }),
        mcq('w45d05-l-q3', 'listening', 'culture', L('« Parce que c’était lui, parce que c’était moi » — who said it, about whom?', '« Parce que c’était lui, parce que c’était moi » — ai nói, về ai?'), ['Sartre, about Beauvoir', 'Montaigne, about his friend La Boétie', 'Rousseau, about himself'], 1, L('Montaigne, Essais, on his friendship with La Boétie.', 'Montaigne, Essais, về tình bạn với La Boétie.'), { optionsVi: ['Sartre, về Beauvoir', 'Montaigne, về bạn mình là La Boétie', 'Rousseau, về chính ông'] }),
        mcq('w45d05-l-q4', 'listening', 'culture', L('According to Bastien, what did Sartre mean by « L’enfer, c’est les autres »?', 'Theo Bastien, Sartre muốn nói gì qua câu « L’enfer, c’est les autres »?'), ['Other people are always hell', 'Our relationships with others can become hell when they are bad', 'Hell does not exist'], 1, L('A famous sentence often misunderstood — Sartre explained it himself.', 'Một câu nổi tiếng thường bị hiểu sai — chính Sartre đã giải thích.'), { optionsVi: ['Người khác luôn là địa ngục', 'Mối quan hệ với người khác có thể thành địa ngục khi chúng tồi tệ', 'Địa ngục không tồn tại'] }),
        mcq('w45d05-l-q5', 'listening', 'register', L('Bastien says « Si tu me le permets, Hugo » but the stranger is addressed with vous. Why?', 'Bastien nói « Si tu me le permets, Hugo » nhưng người lạ được xưng vous. Vì sao?'), ['Hugo is a friend; the stranger is not', 'It is a mistake', 'Hugo is older'], 0, L('tu for a friend, vous for a stranger — in the same debate.', 'tu với bạn, vous với người lạ — trong cùng một cuộc tranh luận.'), { optionsVi: ['Hugo là bạn; người lạ thì không', 'Đó là một lỗi', 'Hugo lớn tuổi hơn'] }),
        mcq('w45d05-l-q6', 'listening', 'subjonctif', L('Yuki’s conclusion: « il semble que le bonheur ait souvent besoin des autres ». How sure is she?', 'Kết luận của Yuki: « il semble que le bonheur ait souvent besoin des autres ». Cô chắc chắn đến đâu?'), ['Completely sure', 'She offers it as an impression, with nuance (il semble que + subjunctive, souvent)', 'Not at all'], 1, L('Week 42: il semble que + subjunctive; souvent adds nuance.', 'Tuần 42: il semble que + subjonctif; souvent thêm sắc thái.'), { optionsVi: ['Hoàn toàn chắc chắn', 'Cô nêu như một ấn tượng, có sắc thái (il semble que + subjonctif, souvent)', 'Hoàn toàn không'] }),
        dictation('w45d05-l-dict1', 'Je ne partage pas tout à fait votre point de vue.', L('A courteous, partial disagreement.', 'Một sự phản đối một phần, lịch sự.')),
      ],
    },
    {
      id: 'w45d05-speak', type: 'speaking', skill: 'speaking', minutes: { 45: 10, 60: 13 }, outcomes: ['o-formal-debate', 'o-switch-register'],
      title: L('Speaking: your turn at the café philo', 'Nói: đến lượt bạn ở cà phê triết học'),
      steps: [
        { id: 'w45d05-s1', kind: 'speak', skill: 'speaking',
          prompt: L('Take the floor formally and give your answer to the question with one example.', 'Xin phát biểu một cách trang trọng và trả lời câu hỏi với một ví dụ.'),
          question: 'Qui souhaite prendre la parole ?', reference: 'Permettez-moi de donner mon avis : on peut être bien seul quelques heures, mais le bonheur, pour moi, se partage. Mon meilleur souvenir à Lyon, c’est un pique-nique avec mes amis.' },
        { id: 'w45d05-s2', kind: 'speak', skill: 'speaking',
          prompt: L('A stranger says something you partly disagree with. Interrupt politely and disagree formally.', 'Một người lạ nói điều bạn không đồng ý một phần. Ngắt lời lịch sự và phản đối trang trọng.'),
          question: 'Les autres nous empêchent toujours d’être libres.', reference: 'Je me permets de vous interrompre : je ne partage pas tout à fait votre point de vue. Les autres nous aident aussi à devenir nous-mêmes.' },
        { id: 'w45d05-s3', kind: 'speak', skill: 'speaking',
          prompt: L('Come back to an earlier point formally, then add a quotation with « Puis-je ajouter… ? ».', 'Quay lại một ý trước đó một cách trang trọng, rồi thêm một trích dẫn với « Puis-je ajouter… ? ».'),
          question: 'On parlait de l’amitié tout à l’heure…', reference: 'Oui, je souhaiterais revenir sur l’amitié. Puis-je ajouter la phrase de Montaigne : « Parce que c’était lui, parce que c’était moi » ?' },
        { id: 'w45d05-s4', kind: 'speak', skill: 'speaking', optional45: true,
          prompt: L('Switch register: answer your friend (tu) informally, then the stranger (vous) formally, about the same idea.', 'Chuyển văn phong: trả lời bạn (tu) thân mật, rồi người lạ (vous) trang trọng, về cùng một ý.'),
          question: 'Ton ami : « Alors, t’es pour ou contre la solitude ? » — Le monsieur : « Et vous, qu’en pensez-vous ? »', reference: 'À mon ami : « Un peu de solitude, oui, mais pas trop ! » Au monsieur : « Il me semble qu’un peu de solitude est utile, mais qu’on ne peut pas être heureux tout seul. »' },
      ],
    },
    {
      id: 'w45d05-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 5, 60: 7 }, outcomes: ['o-formal-debate'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        mcq('w45d05-c1', 'grammar', 'register', L('Which question is formal?', 'Câu hỏi nào trang trọng?'), ['Je peux ajouter un truc ?', 'Puis-je ajouter un exemple ?', 'J’ajoute, d’accord ?'], 1, L('Inversion + exemple instead of truc.', 'Đảo ngữ + exemple thay cho truc.')),
        mcq('w45d05-c2', 'vocabulary', 'culture', L('Which play contains « L’enfer, c’est les autres »?', 'Vở kịch nào có câu « L’enfer, c’est les autres »?'), ['Le Misanthrope (1666)', 'Huis clos (1944)', 'Cyrano de Bergerac (1897)'], 1, L('Sartre, Huis clos, 1944.', 'Sartre, Huis clos, 1944.')),
        mcq('w45d05-c3', 'grammar', 'register', L('« Je me permets de … interrompre » to a friend becomes…', '« Je me permets de … interrompre » với một người bạn thành…'), ['te', 't’', 'vous'], 1, L('Elision before a vowel: t’interrompre.', 'Lược âm trước nguyên âm: t’interrompre.')),
        mcq('w45d05-c4', 'grammar', 'register', L('Review (Thursday): the formal request is…', 'Ôn (thứ năm): lời đề nghị trang trọng là…'), ['Je veux revenir sur ça.', 'Je souhaiterais revenir sur ce point.', 'On revient là-dessus ?'], 1, L('conditionnel + ce point.', 'conditionnel + ce point.')),
      ],
    },
  ],
};

day.provenance.created = '2026-12-02';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-12-02', by: 'Claude (AI acting as French teacher) + automated QA', notes: "Formal speech in a debate (Permettez-moi de…, Je me permets de vous interrompre, Je ne partage pas tout à fait votre point de vue, Puis-je ajouter… ?, Je souhaiterais revenir sur…). Story: the second café philo at Karim's café (Friday 3 September, 18 h), « Peut-on être heureux sans les autres ? », tu with friends and vous with strangers. Culture: Rousseau's Rêveries du promeneur solitaire (opening sentence), Montaigne and La Boétie, Sartre's Huis clos (1944) and his own explanation of « L'enfer, c'est les autres ». Review: a false liaison rule (no liaison after an inverted pronoun; Puis-je ajouter is enchaînement) → rule and item rewritten on souhaiterais‿ajouter; Rousseau's quote now placed at the start of the Rêveries; Sartre's explanation without backshift; a duplicate word (interrompre, week 25) removed; « ok » → d'accord." };

module.exports = day;
