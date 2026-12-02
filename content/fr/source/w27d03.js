// Week 27 · Day 3 — Reading: the advice column (le courrier des lecteurs); reading the tone of advice. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-deranger', fr: 'déranger', pos: 'verb', ipa: 'de.ʁɑ̃.ʒe', en: 'to disturb, to bother', vi: 'làm phiền',
    ex: { fr: 'Excusez-moi de vous déranger…', en: 'Sorry to disturb you…', vi: 'Xin lỗi vì đã làm phiền anh/chị…' }, note: L('The classic polite opener, before a question to a stranger.', 'Câu mở đầu lịch sự kinh điển, trước khi hỏi một người lạ.') },
  { id: 'v-gene', fr: 'gêné / gênée', pos: 'adjective', ipa: 'ʒɛ.ne', en: 'embarrassed, awkward', vi: 'ngại, ngượng',
    ex: { fr: 'Elle est gênée quand elle parle français.', en: 'She is embarrassed when she speaks French.', vi: 'Cô ấy ngại khi nói tiếng Pháp.' }, note: L('From gêner = to bother; ê sounds [ɛ].', 'Từ gêner = làm phiền; ê đọc là [ɛ].') },
  { id: 'v-confiance', fr: 'confiance', pos: 'noun', gender: 'f', article: 'la', plural: 'confiances', ipa: 'kɔ̃.fjɑ̃s', en: 'confidence, trust', vi: 'sự tự tin, lòng tin',
    ex: { fr: 'La confiance vient avec le temps.', en: 'Confidence comes with time.', vi: 'Sự tự tin đến cùng thời gian.' }, note: L('avoir confiance = to trust, to feel confident.', 'avoir confiance = tin tưởng, cảm thấy tự tin.') },
  { id: 'v-erreur', fr: 'erreur', pos: 'noun', gender: 'f', article: 'l’', plural: 'erreurs', ipa: 'ɛ.ʁœʁ', en: 'mistake, error', vi: 'lỗi, sai lầm',
    ex: { fr: 'Faire des erreurs, c’est apprendre.', en: 'Making mistakes is learning.', vi: 'Mắc lỗi chính là học.' }, note: L('faire une erreur — or se tromper (week 17).', 'faire une erreur — hoặc se tromper (tuần 17).') },
  { id: 'v-honte', fr: 'honte', pos: 'noun', gender: 'f', article: 'la', plural: 'hontes', ipa: 'ɔ̃t', en: 'shame, embarrassment', vi: 'sự xấu hổ',
    ex: { fr: 'J’avais honte de mes erreurs — c’est fini !', en: 'I was ashamed of my mistakes — not any more!', vi: 'Tôi từng xấu hổ vì lỗi sai của mình — giờ thì hết rồi!' }, note: L('avoir honte de… The h blocks elision: LA honte (like le héros).', 'avoir honte de… Âm h chặn sự nuốt âm: LA honte (như le héros).') },
  { id: 'v-inconnu', fr: 'inconnu / inconnue', pos: 'noun', gender: 'm', article: 'l’', plural: 'inconnus', ipa: 'ɛ̃.kɔ.ny', en: 'stranger', vi: 'người lạ',
    ex: { fr: 'Parler à un inconnu, quelle aventure !', en: 'Talking to a stranger — what an adventure!', vi: 'Nói chuyện với một người lạ — thật là một cuộc phiêu lưu!' }, note: L('Also an adjective: un mot inconnu = an unknown word.', 'Cũng là tính từ: un mot inconnu = một từ chưa biết.') },
];

const day = {
  ...meta(27, 3, 'b1', L('The advice column: would, could, should', 'Mục hỏi đáp: những lời khuyên nhẹ như lông vũ')),
  prerequisites: ['fr-b1-w27-d02'],
  outcomes: [
    { id: 'o-read-advice', ...L('Read letters asking for advice and replies full of softened conditionals (vous devriez, vous pourriez, à votre place).', 'Đọc thư xin lời khuyên và thư trả lời đầy conditionnel dịu dàng (vous devriez, vous pourriez, à votre place).') },
    { id: 'o-tone-scale', ...L('Tell an order from advice and from a suggestion by its tone.', 'Phân biệt mệnh lệnh, lời khuyên và gợi ý qua giọng điệu.') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w27d03-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 6, 60: 8 }, outcomes: ['o-read-advice'],
      title: L('New words: small fears, big steps', 'Từ mới: nỗi sợ nhỏ, bước tiến lớn'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w27d03-v-match', 'vocabulary', 'polite-phrases', L('Match each word with its meaning.', 'Nối mỗi từ với nghĩa của nó.'),
          [['déranger', L('to disturb', 'làm phiền')], ['gêné', L('embarrassed', 'ngại ngượng')], ['la confiance', L('confidence', 'sự tự tin')],
           ['l’erreur', L('the mistake', 'lỗi sai')], ['la honte', L('shame', 'sự xấu hổ')], ['l’inconnu', L('the stranger', 'người lạ')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w27d03-v-e1', 'vocabulary', 'polite-phrases', L('Avant une question à un inconnu : « Excusez-moi de vous… »', 'Trước khi hỏi một người lạ: « Excusez-moi de vous… »'), ['déranger', 'répondre', 'regarder'], 0, L('Excusez-moi de vous déranger — doors open.', 'Excusez-moi de vous déranger — mọi cánh cửa mở ra.')),
      ],
    },
    {
      id: 'w27d03-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 8, 60: 10 }, outcomes: ['o-tone-scale'],
      title: L('Grammar: the tone ladder', 'Ngữ pháp: chiếc thang giọng điệu'),
      grammarTopic: { id: 'g-tone-ladder', level: 'b1', title: L('Order, advice or suggestion: reading the tone', 'Mệnh lệnh, lời khuyên hay gợi ý: đọc giọng điệu') },
      steps: [
        info('w27d03-g-i1', L('From strong to soft', 'Từ mạnh đến dịu'), [
          { t: 'table', head: [L('Tone', 'Giọng điệu'), L('Form', 'Hình thức'), L('Example', 'Ví dụ')], rows: [
            [L('order', 'mệnh lệnh'), L('imperative (week 11)', 'mệnh lệnh thức (tuần 11)'), 'Parlez à vos voisins !'],
            [L('strong advice', 'lời khuyên mạnh'), 'vous devez / il faut (week 20)', 'Vous devez parler à vos voisins.'],
            [L('gentle advice', 'lời khuyên dịu'), 'vous devriez', 'Vous devriez parler à vos voisins.'],
            [L('suggestion', 'gợi ý'), 'vous pourriez', 'Vous pourriez parler du temps.'],
            [L('a friend’s advice', 'lời khuyên của bạn bè'), 'à votre place, je + conditionnel', 'À votre place, je préparerais une question.']] },
          { t: 'p', text: L('Same idea, five temperatures. In an advice column, the conditionnel is everywhere: it advises without giving orders. When you read, the ending tells you the tone: devez = you must; devriez = you should, if you want.', 'Cùng một ý, năm nhiệt độ. Trong mục hỏi đáp, conditionnel có mặt khắp nơi: nó khuyên mà không ra lệnh. Khi đọc, cái đuôi cho bạn biết giọng điệu: devez = bạn phải; devriez = bạn nên, nếu bạn muốn.') },
        ]),
        mcq('w27d03-g-e1', 'grammar', 'obligation', L('« Vous devriez sortir un peu. » — c’est…', '« Vous devriez sortir un peu. » — đây là…'), ['an order', 'gentle advice', 'a dream'], 1, L('devriez = softened devoir.', 'devriez = devoir được làm dịu.'), { optionsVi: ['một mệnh lệnh', 'một lời khuyên dịu dàng', 'một giấc mơ'] }),
        mcq('w27d03-g-e2', 'grammar', 'obligation', L('La version la plus douce de « Fermez la fenêtre ! » :', 'Phiên bản dịu nhất của « Fermez la fenêtre ! »:'), ['Vous devez fermer la fenêtre.', 'Il faut fermer la fenêtre.', 'Vous pourriez fermer la fenêtre ?'], 2, L('pourriez + question = the softest.', 'pourriez + câu hỏi = dịu nhất.')),
        text('w27d03-g-e3', 'grammar', 'obligation', L('Complete with préparer: À votre place, je ___ ma question avant de sortir. (conditionnel)', 'Hoàn thành với préparer: À votre place, je ___ ma question avant de sortir. (conditionnel)'), ['préparerais'], L('à votre place + je + conditionnel: a friend’s advice.', 'à votre place + je + conditionnel: lời khuyên của một người bạn.'), { frame: 'À votre place, je ___ ma question avant de sortir.' }),
        mcq('w27d03-g-e4', 'grammar', 'obligation', L('Which sentence is the STRONGEST?', 'Câu nào MẠNH nhất?'), ['Vous pourriez parler plus fort ?', 'Vous devriez parler plus fort.', 'Parlez plus fort !'], 2, L('The bare imperative sits at the top of the ladder.', 'Mệnh lệnh thức trần đứng đầu thang.'), { optionsVi: ['Vous pourriez parler plus fort ?', 'Vous devriez parler plus fort.', 'Parlez plus fort !'] }),
      ],
    },
    {
      id: 'w27d03-read', type: 'reading', skill: 'reading', minutes: { 45: 18, 60: 24 }, outcomes: ['o-read-advice', 'o-tone-scale'],
      title: L('Reading: the readers’ letters', 'Đọc: thư bạn đọc'),
      steps: [
        { id: 'w27d03-r-text1', kind: 'reading', heading: L('« Gênée devant mes voisins » — le courrier des lecteurs de Bonjour Matin', '« Ngại trước hàng xóm » — mục thư bạn đọc của Bonjour Matin'), words: 141, origin: 'original',
          intro: L('The magazine Bonjour Matin answers its readers every week. First letter: a reader who hides behind her own door.', 'Tạp chí Bonjour Matin trả lời bạn đọc mỗi tuần. Lá thư đầu tiên: một bạn đọc trốn sau cánh cửa nhà mình.'),
          paras: [
            'Bonjour ! J’habite en France depuis huit mois et je comprends bien le français maintenant. Mais avec mes voisins, je suis trop gênée pour parler. J’ai honte de mes erreurs, alors je dis seulement « bonjour » et je regarde mes chaussures. Pourtant, mes voisins sont gentils. Qu’est-ce que je devrais faire ? — Paula, 31 ans, Lyon',
            'Chère Paula,',
            'Tout le monde fait des erreurs — même les Français ! Vous devriez commencer petit : une petite question chaque jour. Vous pourriez parler du temps : en France, la pluie et le soleil ouvrent toutes les conversations. À votre place, je {{préparerais|a-preparerais}} ma question avant de sortir — et je n’oublierais pas le sourire.',
            'Un jour, un voisin vous posera une question — et là, vous serez prête. La confiance viendrait vite, une petite question après l’autre. Et rappelez-vous : une erreur ne dérange personne. Le silence, si.'],
          annotations: {
            'a-preparerais': { fr: 'je préparerais', en: 'I would prepare (the columnist’s advice, in the conditionnel)', vi: 'tôi sẽ chuẩn bị (lời khuyên của người phụ trách mục, ở conditionnel)', note: null },
            'a-prete': { fr: 'prêt / prête', en: 'ready', vi: 'sẵn sàng', note: null } } },
        mcq('w27d03-r-q1', 'reading', 'polite-phrases', L('What is Paula’s problem?', 'Vấn đề của Paula là gì?'), ['Her neighbours are unfriendly', 'She is too embarrassed to speak to her neighbours', 'She does not understand French'], 1, L('trop gênée pour parler… j’ai honte de mes erreurs.', 'trop gênée pour parler… j’ai honte de mes erreurs.'), { optionsVi: ['Hàng xóm không thân thiện', 'Cô ấy quá ngại để nói chuyện với hàng xóm', 'Cô ấy không hiểu tiếng Pháp'] }),
        mcq('w27d03-r-q2', 'reading', 'polite-phrases', L('What topic does the magazine suggest for a first conversation?', 'Tạp chí gợi ý chủ đề gì cho cuộc trò chuyện đầu tiên?'), ['Work', 'The weather', 'Food'], 1, L('la pluie et le soleil ouvrent toutes les conversations.', 'la pluie et le soleil ouvrent toutes les conversations.'), { optionsVi: ['Công việc', 'Thời tiết', 'Đồ ăn'] }),
        mcq('w27d03-r-q3', 'reading', 'obligation', L('« À votre place, je préparerais ma question » — the tone is…', '« À votre place, je préparerais ma question » — giọng điệu là…'), ['an order', 'a friend’s gentle advice', 'a complaint'], 1, L('à votre place + conditionnel: advice from beside you, not above you.', 'à votre place + conditionnel: lời khuyên từ bên cạnh, không phải từ trên cao.'), { optionsVi: ['một mệnh lệnh', 'lời khuyên dịu dàng của một người bạn', 'một lời than phiền'] }),
        mcq('w27d03-r-q4', 'reading', 'polite-phrases', L('« Une erreur ne dérange personne. Le silence, si. » means…', '« Une erreur ne dérange personne. Le silence, si. » nghĩa là…'), ['Mistakes bother everyone', 'Silence is golden', 'Mistakes are fine — staying silent is the real problem'], 2, L('si contradicts the negative (week 7): silence DOES bother.', 'si phản bác câu phủ định (tuần 7): sự im lặng THÌ CÓ làm phiền.'), { optionsVi: ['Lỗi sai làm phiền mọi người', 'Im lặng là vàng', 'Lỗi sai không sao — im lặng mới là vấn đề thật'] }),
        { id: 'w27d03-r-text2', kind: 'reading', heading: L('« Mon amie est toujours en retard »', '« Bạn tôi lúc nào cũng trễ »'), words: 125, origin: 'original',
          intro: L('Second letter: a very punctual reader, a very late friend. Watch the conditionals in the reply.', 'Lá thư thứ hai: một bạn đọc rất đúng giờ, một người bạn rất hay trễ. Hãy để ý các conditionnel trong câu trả lời.'),
          paras: [
            'Bonjour ! Mon amie est merveilleuse, mais elle arrive toujours trente minutes en retard. La semaine dernière, je l’ai attendue une heure devant le cinéma — nous avons raté le début du film. Je ne voudrais pas la perdre, mais je commence à être fatiguée. — Nora, 24 ans, Villeurbanne',
            'Chère Nora,',
            'D’abord, vous devriez parler franchement avec elle : elle ne sait peut-être pas que cela vous dérange. Ensuite, un petit secret : vous pourriez donner rendez-vous quinze minutes plus tôt — un mensonge utile que beaucoup d’amis utilisent ! À votre place, je choisirais aussi des lieux agréables pour attendre : un café plutôt qu’une rue froide.',
            'Et pour le cinéma ? Les billets, c’est elle qui devrait les acheter — la prochaine fois, elle arriverait peut-être la première !'],
          annotations: {
            'a-utile': { fr: 'utile', en: 'useful', vi: 'hữu ích', note: null },
            'a-sait': { fr: 'elle ne sait pas', en: 'she doesn’t know', vi: 'cô ấy không biết', note: L('From savoir — you will study this verb properly later; read it as “to know”.', 'Từ savoir — bạn sẽ học kỹ động từ này sau; tạm hiểu là “biết”.') } } },
        mcq('w27d03-r-q5', 'reading', 'polite-phrases', L('What happened last week?', 'Tuần trước đã xảy ra chuyện gì?'), ['They missed the start of a film', 'Her friend forgot her birthday', 'They argued at a café'], 0, L('nous avons raté le début du film (rater, week 13).', 'nous avons raté le début du film (rater, tuần 13).'), { optionsVi: ['Họ lỡ đoạn đầu bộ phim', 'Bạn cô ấy quên sinh nhật', 'Họ cãi nhau ở quán cà phê'] }),
        mcq('w27d03-r-q6', 'reading', 'obligation', L('What is the magazine’s “useful lie”?', '“Lời nói dối hữu ích” của tạp chí là gì?'), ['Saying the film starts later', 'Giving a meeting time fifteen minutes early', 'Pretending to be late too'], 1, L('donner rendez-vous quinze minutes plus tôt.', 'donner rendez-vous quinze minutes plus tôt.'), { optionsVi: ['Nói phim bắt đầu muộn hơn', 'Hẹn sớm hơn mười lăm phút', 'Giả vờ cũng đến trễ'] }),
        mcq('w27d03-r-q7', 'reading', 'obligation', L('Count the advice tools in the reply to Nora: devriez, pourriez, à votre place…', 'Đếm các công cụ khuyên trong thư trả lời Nora: devriez, pourriez, à votre place…'), ['One tool, repeated', 'Three different tools', 'No advice at all'], 1, L('vous devriez…, vous pourriez…, à votre place je choisirais — the full ladder.', 'vous devriez…, vous pourriez…, à votre place je choisirais — cả chiếc thang.'), { optionsVi: ['Một công cụ, lặp lại', 'Ba công cụ khác nhau', 'Không có lời khuyên nào'] }),
        mcq('w27d03-r-q8', 'reading', 'polite-phrases', L('« Je ne voudrais pas la perdre » — Nora uses the conditionnel because…', '« Je ne voudrais pas la perdre » — Nora dùng conditionnel vì…'), ['she is giving an order', 'it softens a delicate feeling', 'it is about the future'], 1, L('je ne voudrais pas = softer than je ne veux pas.', 'je ne voudrais pas = dịu hơn je ne veux pas.'), { optionsVi: ['cô ấy đang ra lệnh', 'nó làm dịu một cảm xúc tế nhị', 'nó nói về tương lai'] }),
      ],
    },
    {
      id: 'w27d03-produce', type: 'production', skill: 'writing', minutes: { 45: 7, 60: 10 }, outcomes: ['o-read-advice'],
      title: L('Writing: your letter to the column', 'Viết: lá thư của bạn gửi mục hỏi đáp'),
      steps: [
        { id: 'w27d03-w1', kind: 'write', skill: 'writing',
          prompt: L('Write YOUR letter to the courrier des lecteurs (40–60 words): a real small problem, how you feel (gêné, honte, peur…), and the question « Qu’est-ce que je devrais faire ? »', 'Viết lá thư CỦA BẠN gửi mục thư bạn đọc (40–60 từ): một vấn đề nhỏ có thật, cảm xúc của bạn (gêné, honte, peur…), và câu hỏi « Qu’est-ce que je devrais faire ? »'),
          model: 'Bonjour ! J’apprends le français depuis six mois. En classe, tout va bien, mais au téléphone, j’ai peur : je ne comprends pas tout, et je suis gêné. Alors je n’ose pas téléphoner — même pour réserver une table ! Qu’est-ce que je devrais faire ? — Un lecteur de Lyon',
          hints: [{ re: "(?<![a-zà-ÿœ])devrais(?![a-zà-ÿœ])", label: L('The question « je devrais ».', 'Đã có câu hỏi « je devrais ».'), miss: L('End with: Qu’est-ce que je devrais faire ?', 'Kết thúc bằng: Qu’est-ce que je devrais faire ?') },
            { re: "(?<![a-zà-ÿœ])(gêné|gênée|honte|peur|confiance)(?![a-zà-ÿœ])", label: L('A feeling.', 'Đã có cảm xúc.'), miss: L('Say how you feel: je suis gêné(e), j’ai honte…', 'Nói cảm xúc của bạn: je suis gêné(e), j’ai honte…') }],
          checklist: [L('A small, real problem.', 'Một vấn đề nhỏ, có thật.'), L('40 to 60 words.', 'Từ 40 đến 60 từ.')] },
      ],
    },
    {
      id: 'w27d03-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 6, 60: 8 }, outcomes: ['o-tone-scale'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        mcq('w27d03-c1', 'grammar', 'obligation', L('Un ami (pas un patron !) te dit :', 'Một người bạn (không phải ông chủ!) nói với bạn:'), ['Tu dois finir ce soir.', 'Finis ce soir !', 'À ta place, je finirais ce soir.'], 2, L('The friend’s tool: à ta place + conditionnel.', 'Công cụ của bạn bè: à ta place + conditionnel.')),
        text('w27d03-c2', 'grammar', 'obligation', L('Complete with devoir: Vous ___ parler franchement avec elle. (conditionnel)', 'Hoàn thành với devoir: Vous ___ parler franchement avec elle. (conditionnel)'), ['devriez'], L('vous devrez → vous devriez.', 'vous devrez → vous devriez.'), { frame: 'Vous ___ parler franchement avec elle.' }),
        mcq('w27d03-c3', 'vocabulary', 'polite-phrases', L('Après une erreur en public, on peut avoir…', 'Sau một lỗi sai trước mọi người, ta có thể cảm thấy…'), ['honte', 'confiance', 'liberté'], 0, L('avoir honte — but remember: une erreur ne dérange personne !', 'avoir honte — nhưng hãy nhớ: une erreur ne dérange personne!')),
      ],
    },
  ],
};

day.provenance.created = '2026-12-01';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-12-01', by: 'Claude (AI acting as French teacher) + automated QA', notes: "« un petit pas par jour » used pas as an untaught noun — rephrased with une petite question après l'autre. elle ne sait pas (savoir still untaught) annotated honestly instead of replaced, as the idiom is unavoidable in this letter. merveilleuse annotation removed once the word moved to day 1. Qu'est-ce que je devrais faire ? used instead of inversion with je (only vous-inversion is taught)." };

require('./_culture')(day);
module.exports = day;
