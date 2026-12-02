// Week 29 · Day 3 — Reading: the pronoun y (places); Linh’s summer page and a travel guide. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-capitale', fr: 'capitale', pos: 'noun', gender: 'f', article: 'la', plural: 'capitales', ipa:'ka.pi.tal', en: 'capital (city)', vi: 'thủ đô',
    ex: { fr: 'Hanoï est la capitale du Vietnam.', en: 'Hanoi is the capital of Vietnam.', vi: 'Hà Nội là thủ đô của Việt Nam.' }, note: null },
  { id: 'v-la-bas', fr: 'là-bas', pos: 'adverb', ipa: 'la.bɑ', en: 'over there', vi: 'ở đằng kia, ở bên đó',
    ex: { fr: 'Ma famille habite là-bas, à Hanoï.', en: 'My family lives over there, in Hanoi.', vi: 'Gia đình tôi sống ở bên đó, Hà Nội.' }, note: L('y and là-bas are cousins: J’y vais = je vais là-bas.', 'y và là-bas là họ hàng: J’y vais = je vais là-bas.') },
  { id: 'v-valable', fr: 'valable', pos: 'adjective', ipa: 'va.labl', en: 'valid', vi: 'còn hiệu lực',
    ex: { fr: 'Votre passeport est valable jusqu’à quand ?', en: 'Until when is your passport valid?', vi: 'Hộ chiếu của bạn còn hiệu lực đến khi nào?' }, note: L('Same form for masculine and feminine.', 'Giống đực và giống cái viết như nhau.') },
  { id: 'v-visa', fr: 'visa', pos: 'noun', gender: 'm', article: 'le', plural: 'visas', ipa: 'vi.za', en: 'visa', vi: 'thị thực, visa',
    ex: { fr: 'Pour certains pays, il faut un visa.', en: 'For some countries you need a visa.', vi: 'Với một số nước, cần có thị thực.' }, note: null },
  { id: 'v-frontiere', fr: 'frontière', pos: 'noun', gender: 'f', article: 'la', plural: 'frontières', ipa: 'fʁɔ̃.tjɛʁ', en: 'border', vi: 'biên giới',
    ex: { fr: 'On montre son passeport à la frontière.', en: 'You show your passport at the border.', vi: 'Người ta trình hộ chiếu ở biên giới.' }, note: null },
  { id: 'v-est-ouest', fr: 'est / ouest', pos: 'noun', gender: 'm', article: 'l’', plural: 'est', ipa: 'ɛst / wɛst', en: 'east / west', vi: 'phía đông / phía tây',
    ex: { fr: 'Le soleil se lève à l’est.', en: 'The sun rises in the east.', vi: 'Mặt trời mọc ở phía đông.' }, note: L('l’est sounds [ɛst] — unlike est (is), which sounds [ɛ].', 'l’est đọc là [ɛst] — khác với est (là), đọc là [ɛ].') },
];

const day = {
  ...meta(29, 3, 'b1', L('The pronoun y: already there in your head', 'Đại từ y: đã ở đó trong đầu bạn')),
  prerequisites: ['fr-b1-w29-d02'],
  outcomes: [
    { id: 'o-y-places', ...L('Replace à / chez / dans + place with y: Tu vas à Hanoï ? — J’y vais en juillet !', 'Thay à / chez / dans + nơi chốn bằng y: Tu vas à Hanoï ? — J’y vais en juillet !') },
    { id: 'o-read-travel', ...L('Read travel texts and follow where y points.', 'Đọc văn bản du lịch và lần theo y đang chỉ về đâu.') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w29d03-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 6, 60: 8 }, outcomes: ['o-read-travel'],
      title: L('New words: the traveller’s compass', 'Từ mới: chiếc la bàn của người du hành'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w29d03-v-match', 'vocabulary', 'travel', L('Match each word with its meaning.', 'Nối mỗi từ với nghĩa của nó.'),
          [['la capitale', L('the capital', 'thủ đô')], ['là-bas', L('over there', 'ở bên đó')], ['valable', L('valid', 'còn hiệu lực')],
           ['le visa', L('the visa', 'thị thực')], ['la frontière', L('the border', 'biên giới')], ['l’est', L('the east', 'phía đông')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w29d03-v-e1', 'vocabulary', 'travel', L('Hanoï est la … du Vietnam.', 'Hà Nội là … của Việt Nam.'), ['capitale', 'saison', 'douzaine'], 0, L('la capitale.', 'thủ đô.')),
      ],
    },
    {
      id: 'w29d03-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 8, 60: 10 }, outcomes: ['o-y-places'],
      title: L('Grammar: y, the place pronoun', 'Ngữ pháp: y, đại từ nơi chốn'),
      grammarTopic: { id: 'g-pronoun-y', level: 'b1', title: L('The pronoun y: places with à, chez, dans', 'Đại từ y: nơi chốn với à, chez, dans') },
      steps: [
        info('w29d03-g-i1', L('en’s twin, for places', 'Người anh em của en, cho nơi chốn'), [
          { t: 'objective', text: L('Yesterday: en for de + things. Today its twin: y replaces à / chez / dans + a PLACE, and sits in the same seat, before the verb. You have known its most famous sentence for months: il y a !', 'Hôm qua: en cho de + sự vật. Hôm nay là người anh em: y thay à / chez / dans + NƠI CHỐN, và ngồi cùng chỗ, trước động từ. Bạn đã biết câu nổi tiếng nhất của nó từ nhiều tháng: il y a!') },
          { t: 'table', head: [L('Question', 'Câu hỏi'), L('Answer with y', 'Trả lời với y')], rows: [
            ['Tu vas à Hanoï cet été ?', 'Oui, j’y vais le 5 juillet !'],
            ['Vous habitez dans la Croix-Rousse ?', 'Nous y habitons depuis septembre.'],
            ['Tu étais chez Léa samedi ?', 'Oui, j’y étais — quel pique-nique !'],
            ['On va au marché ?', 'On y va !']] },
          { t: 'p', text: L('y = là-bas, in one letter. Same positions as en and the week-21 pronouns: before the verb (j’y vais), before the helper (j’y suis allé), after ne (je n’y vais pas).', 'y = là-bas, trong một chữ cái. Vị trí giống en và các đại từ tuần 21: trước động từ (j’y vais), trước trợ động từ (j’y suis allé), sau ne (je n’y vais pas).') },
          { t: 'mistakes', rows: [
            ['Tu vas au marché ? — Oui, je vais.', 'Oui, j’y vais.', L('aller needs its place: y is obligatory.', 'aller cần nơi chốn của nó: y là bắt buộc.')],
            ['J’y ne vais pas.', 'Je n’y vais pas.', L('ne comes first: je n’y vais pas.', 'ne đứng trước: je n’y vais pas.')],
            ['Hanoï ? Je y pense souvent.', 'J’y pense souvent.', L('je + y → j’y.', 'je + y → j’y.')]] },
        ]),
        mcq('w29d03-g-e1', 'grammar', 'travel', L('Tu vas à la médiathèque ? — Oui, j’… vais samedi.', 'Tu vas à la médiathèque ? — Oui, j’… vais samedi.'), ['en', 'y', 'la'], 1, L('à + place → y.', 'à + nơi chốn → y.')),
        text('w29d03-g-e2', 'grammar', 'travel', L('Complete: Hanoï ? Ma famille ___ habite depuis toujours.', 'Hoàn thành: Hanoï ? Ma famille ___ habite depuis toujours.'), ['y'], L('habiter à Hanoï → y habiter.', 'habiter à Hanoï → y habiter.'), { frame: 'Hanoï ? Ma famille ___ habite depuis toujours.' }),
        mcq('w29d03-g-e3', 'grammar', 'travel', L('« J’y suis allée en février. » — y remplace…', '« J’y suis allée en février. » — y thay cho…'), ['à Paris', 'des photos', 'du temps'], 0, L('y = a place with à.', 'y = một nơi chốn với à.')),
        mcq('w29d03-g-e4', 'grammar', 'travel', L('La négation correcte :', 'Câu phủ định đúng:'), ['Je n’y vais pas.', 'J’y ne vais pas.', 'Je ne vais pas y.'], 0, L('ne + y + verb + pas.', 'ne + y + động từ + pas.')),
      ],
    },
    {
      id: 'w29d03-read', type: 'reading', skill: 'reading', minutes: { 45: 18, 60: 24 }, outcomes: ['o-y-places', 'o-read-travel'],
      title: L('Reading: the summer page and the checklist', 'Đọc: trang mùa hè và danh sách chuẩn bị'),
      steps: [
        { id: 'w29d03-r-text1', kind: 'reading', heading: L('« Mon été là-bas » — le texte de Linh pour le blog de la classe', '« Mùa hè của tôi ở bên đó » — bài của Linh cho blog của lớp'), words: 120, origin: 'original',
          intro: L('Mme Dubois asked for a blog text full of y. Linh wrote about the place she thinks of every day.', 'Cô Dubois yêu cầu một bài blog đầy y. Linh viết về nơi cô ấy nghĩ đến mỗi ngày.'),
          paras: [
            'Hanoï, ma ville. J’y suis née, j’y ai grandi, et le 5 juillet, j’y retourne enfin — après neuf mois !',
            'Ma grand-mère prépare déjà « le grand phở du retour ». Ma mère, elle, prépare des questions : il y en a cent, au minimum.',
            'Qu’est-ce que je ferai là-bas ? J’y retrouverai ma cousine Thu en août. Nous irons au lac de l’Ouest — enfant, j’y allais le dimanche avec mon père. Et le vieux quartier ! On y mange la meilleure soupe de la capitale, dans une toute petite rue.',
            'Trois semaines au Vietnam, puis le retour à Lyon. Mais je le sais maintenant : on peut avoir deux maisons. Hanoï, Lyon — j’y suis chez moi, dans les deux.'],
          annotations: {
            'a-grandi': { fr: 'grandir', en: 'to grow up (j’y ai grandi = I grew up there)', vi: 'lớn lên (j’y ai grandi = tôi lớn lên ở đó)', note: null },
            'a-lac-ouest': { fr: 'le lac de l’Ouest', en: 'West Lake, the big lake of Hanoi', vi: 'Hồ Tây, hồ lớn của Hà Nội', note: null },
            'a-au-minimum': { fr: 'au minimum', en: 'at least', vi: 'ít nhất', note: L('The twin of au maximum (week 26).', 'Anh em sinh đôi của au maximum (tuần 26).') } } },
        mcq('w29d03-r-q1', 'reading', 'travel', L('« J’y suis née, j’y ai grandi » — y is…', '« J’y suis née, j’y ai grandi » — y là…'), ['Hanoi', 'Lyon', 'the blog'], 0, L('Hanoï, ma ville — the opening gives y its meaning.', 'Hanoï, ma ville — câu mở đầu trao nghĩa cho y.'), { optionsVi: ['Hà Nội', 'Lyon', 'blog'] }),
        mcq('w29d03-r-q2', 'reading', 'quantities', L('« Ma mère prépare des questions : il y en a cent. » — en replaces…', '« Ma mère prépare des questions : il y en a cent. » — en thay cho…'), ['des questions', 'des réponses', 'des mois'], 0, L('A hundred QUESTIONS — the week-21 canon: her parents reply with ten questions… now a hundred!', 'Một trăm CÂU HỎI — tuần 21: bố mẹ cô trả lời bằng mười câu hỏi… giờ là một trăm!'), { optionsVi: ['những câu hỏi', 'những câu trả lời', 'những tháng'] }),
        mcq('w29d03-r-q3', 'reading', 'travel', L('« Enfant, j’y allais le dimanche » — where?', '« Enfant, j’y allais le dimanche » — ở đâu?'), ['The old quarter', 'West Lake', 'Lyon'], 1, L('Nous irons au lac de l’Ouest — enfant, j’y allais…', 'Nous irons au lac de l’Ouest — enfant, j’y allais…'), { optionsVi: ['Khu phố cổ', 'Hồ Tây', 'Lyon'] }),
        mcq('w29d03-r-q4', 'reading', 'travel', L('What does the last line say?', 'Câu cuối nói gì?'), ['She will stay in Hanoi', 'She feels at home in both cities', 'Lyon is better'], 1, L('Hanoï, Lyon — j’y suis chez moi, dans les deux.', 'Hanoï, Lyon — j’y suis chez moi, dans les deux.'), { optionsVi: ['Cô ấy sẽ ở lại Hà Nội', 'Cô ấy thấy như ở nhà tại cả hai thành phố', 'Lyon tốt hơn'] }),
        { id: 'w29d03-r-text2', kind: 'reading', heading: L('« Partir à l’étranger : la petite liste » — Bonjour Matin', '« Đi nước ngoài: danh sách nhỏ » — Bonjour Matin'), words: 102, origin: 'original',
          intro: L('A practical checklist from the magazine — spot every y and en.', 'Danh sách thực dụng từ tạp chí — tìm mọi y và en.'),
          paras: [
            'Vous partez à l’étranger cet été ? Trois questions avant le départ.',
            '1. Le passeport. Regardez la date ! S’il finit dans moins de six mois, certains pays diront non. Vérifiez-la ce soir.',
            '2. Le visa. Pour certains pays, il en faut un ; pour d’autres, non. La règle change selon votre passeport et la durée : demandez tôt, pas la veille du départ.',
            '3. Les billets. Vous rêvez du sud, de l’est, de l’ouest ? Les prix changent chaque semaine. Comparez — et quand le bon prix arrive, prenez-le.',
            'Dernière chose : la valise parfaite n’existe pas. Mais une liste, si. Faites-la — et bon voyage !'],
          annotations: {
            'a-duree': { fr: 'la durée', en: 'the length (of stay) — from durer (week 19)', vi: 'thời gian lưu trú — từ durer (tuần 19)', note: null } } },
        mcq('w29d03-r-q5', 'reading', 'travel', L('When can a passport be a problem?', 'Khi nào hộ chiếu có thể thành vấn đề?'), ['If it ends in less than six months', 'If it is new', 'If it has no photo'], 0, L('S’il finit dans moins de six mois, certains pays diront non.', 'S’il finit dans moins de six mois, certains pays diront non.'), { optionsVi: ['Nếu còn hạn dưới sáu tháng', 'Nếu nó còn mới', 'Nếu không có ảnh'] }),
        mcq('w29d03-r-q6', 'reading', 'quantities', L('« Pour certains pays, il en faut un » — en replaces…', '« Pour certains pays, il en faut un » — en thay cho…'), ['un passeport', 'un visa', 'un billet'], 1, L('The visa paragraph: il faut un visa → il en faut un.', 'Đoạn về thị thực: il faut un visa → il en faut un.'), { optionsVi: ['một hộ chiếu', 'một thị thực', 'một vé'] }),
        mcq('w29d03-r-q7', 'reading', 'travel', L('What is the ticket advice?', 'Lời khuyên về vé là gì?'), ['Buy on the last day', 'Compare, and take the good price when it comes', 'Only travel west'], 1, L('Comparez — et quand le bon prix arrive, prenez-le.', 'Comparez — et quand le bon prix arrive, prenez-le.'), { optionsVi: ['Mua vào ngày cuối', 'So sánh, và chốt khi được giá', 'Chỉ đi về phía tây'] }),
        mcq('w29d03-r-q8', 'reading', 'travel', L('« La valise parfaite n’existe pas. Mais une liste, si. » means…', '« La valise parfaite n’existe pas. Mais une liste, si. » nghĩa là…'), ['Lists are useless', 'A perfect list exists — make one', 'Suitcases are perfect'], 1, L('si contradicts the negative (week 7): a perfect LIST does exist.', 'si phản bác phủ định (tuần 7): một DANH SÁCH hoàn hảo thì có tồn tại.'), { optionsVi: ['Danh sách vô ích', 'Danh sách hoàn hảo có tồn tại — hãy làm một cái', 'Va li luôn hoàn hảo'] }),
      ],
    },
    {
      id: 'w29d03-produce', type: 'production', skill: 'writing', minutes: { 45: 7, 60: 10 }, outcomes: ['o-y-places'],
      title: L('Writing: your place, with y', 'Viết: nơi chốn của bạn, với y'),
      steps: [
        { id: 'w29d03-w1', kind: 'write', skill: 'writing',
          prompt: L('Write 4–5 sentences about a place you love, using y at least three times: when you went there, what you do there, why you would return there.', 'Viết 4–5 câu về một nơi bạn yêu, dùng y ít nhất ba lần: bạn đã đến đó khi nào, bạn làm gì ở đó, vì sao bạn sẽ quay lại đó.'),
          model: 'Mon endroit préféré, c’est la petite plage près de chez ma grand-mère. J’y allais tous les étés, enfant. On y mange du poisson le soir, et on y regarde la mer pendant des heures. Je n’y suis pas retourné depuis deux ans — mais cet été, j’y retourne enfin !',
          hints: [{ re: "(?<![a-zà-ÿœ])(j[’\\x27]y|on y|nous y|n[’\\x27]y)(?![a-zà-ÿœ])", label: L('y before the verb.', 'Đã có y trước động từ.'), miss: L('Point with y: j’y vais, on y mange…', 'Chỉ bằng y: j’y vais, on y mange…') },
            { re: "(?<![a-zà-ÿœ])y (suis|étais|allais|vais|retourne|mange|regarde|habite)|y [a-zà-ÿœ]+ (allé|allée|retourné|retournée)", label: L('y in more than one tense.', 'Đã có y ở nhiều thì.'), miss: L('Mix the tenses: j’y allais…, j’y retourne…', 'Trộn các thì: j’y allais…, j’y retourne…') }],
          checklist: [L('y at least three times.', 'y ít nhất ba lần.'), L('Past, present or future — y works everywhere.', 'Quá khứ, hiện tại hay tương lai — y dùng được ở mọi thì.')] },
      ],
    },
    {
      id: 'w29d03-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 6, 60: 8 }, outcomes: ['o-y-places'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        mcq('w29d03-c1', 'grammar', 'travel', L('On va au marché ? — …', 'On va au marché ? — …'), ['On y va !', 'On en va !', 'On le va !'], 0, L('aller + place → y: on y va.', 'aller + nơi chốn → y: on y va.')),
        text('w29d03-c2', 'grammar', 'travel', L('Complete: Au café ? Nous ___ étions jeudi soir, pour l’échange.', 'Hoàn thành: Au café ? Nous ___ étions tối thứ năm, cho buổi trao đổi.'), ['y'], L('au café = a place → y.', 'au café = nơi chốn → y.'), { frame: 'Au café ? Nous ___ étions jeudi soir, pour l’échange.' }),
        mcq('w29d03-c3', 'grammar', 'quantities', L('Review from day 1: Des visas ? Pour le Vietnam, demandez tôt s’il … faut un !', 'Ôn ngày 1: Des visas ? Pour le Vietnam, demandez tôt s’il … faut un!'), ['y', 'en', 'les'], 1, L('il faut un visa → il en faut un.', 'il faut un visa → il en faut un.')),
      ],
    },
  ],
};

day.provenance.created = '2026-12-01';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-12-01', by: 'Claude (AI acting as French teacher) + automated QA', notes: "à l'étranger and sud proposed as new but already taught (weeks 14 and 22) — caught by vocabcheck, replaced with valable and frontière. A review item that falsely placed the group chez Léa in March (plan B was never used — the weather was fine) rewritten to the Thursday café. The travel checklist keeps visa facts generic (la règle change selon votre passeport) to avoid country-specific claims. Linh's blog pays off the week-21 ten-questions joke (il y en a cent)." };

require('./_culture')(day);
module.exports = day;
