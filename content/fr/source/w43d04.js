// Week 43 · Day 4 — Grammar and writing: regrets and reproaches with the conditionnel passé — j'aurais dû, j'aurais pu, j'aurais aimé, j'aurais mieux fait de, il aurait fallu; tu aurais pu… (a reproach); answering a regret. Culture: Diderot's « esprit de l'escalier », Christian Dior's New Look (1947), Yves Saint Laurent's « smoking » for women (1966); Chloé's fashion blog. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-reproche', fr: 'reproche', pos: 'noun', gender: 'm', article: 'le', plural: 'reproches', ipa: 'ʁə.pʁɔʃ', en: 'reproach, criticism', vi: 'lời trách móc',
    ex: { fr: '« Tu aurais pu me prévenir ! » — c’est un reproche.', en: '“You could have warned me!” — that is a reproach.', vi: '« Lẽ ra cậu phải báo mình chứ! » — đó là một lời trách.' }, note: L('The verb: reprocher quelque chose à quelqu’un.', 'Động từ: reprocher quelque chose à quelqu’un.') },
  { id: 'v-mieux-faire-de', fr: 'j’aurais mieux fait de', pos: 'expression', ipa: 'ʒɔ.ʁɛ mjø fɛ də', en: 'I would have done better to, I should have', vi: 'lẽ ra mình nên… thì hơn',
    ex: { fr: 'J’aurais mieux fait de rester à la maison !', en: 'I would have done better to stay at home!', vi: 'Lẽ ra mình ở nhà thì hơn!' }, note: L('Followed by de + infinitive.', 'Theo sau là de + nguyên mẫu.') },
  { id: 'v-esprit-escalier', fr: 'esprit de l’escalier', pos: 'noun', gender: 'm', article: 'l’', plural: 'esprits de l’escalier', ipa: 'ɛs.pʁi də lɛs.ka.lje', en: 'the perfect reply you think of too late', vi: 'câu đáp hay nghĩ ra khi đã muộn',
    ex: { fr: 'J’ai l’esprit de l’escalier : je trouve la bonne réponse le soir, dans mon lit.', en: 'I always think of the right answer too late: in the evening, in bed.', vi: 'Mình toàn nghĩ ra câu đáp hay khi đã muộn: buổi tối, trên giường.' }, note: L('l’esprit = wit, mind. From Diderot: the reply comes to you on the stairs, once you have left.', 'l’esprit = sự dí dỏm, trí óc. Từ Diderot: câu đáp đến khi bạn đã ra cầu thang, lúc đã ra về.') },
  { id: 'v-elegant', fr: 'élégant / élégante', pos: 'adjective', ipa: 'e.le.ɡɑ̃', en: 'elegant, stylish', vi: 'thanh lịch',
    ex: { fr: 'Une robe simple peut être très élégante.', en: 'A simple dress can be very elegant.', vi: 'Một chiếc váy đơn giản có thể rất thanh lịch.' }, note: L('The noun: l’élégance (f).', 'Danh từ: l’élégance (giống cái).') },
  { id: 'v-smoking', fr: 'smoking', pos: 'noun', gender: 'm', article: 'le', plural: 'smokings', ipa: 'smɔ.kiŋ', en: 'dinner jacket, tuxedo', vi: 'bộ vest dạ tiệc',
    ex: { fr: 'En 1966, Yves Saint Laurent invente un smoking pour les femmes.', en: 'In 1966, Yves Saint Laurent creates a tuxedo for women.', vi: 'Năm 1966, Yves Saint Laurent tạo ra bộ vest dạ tiệc cho phụ nữ.' }, note: L('A false friend: in French, le smoking is a garment, not the habit.', 'Từ dễ nhầm: trong tiếng Pháp, le smoking là trang phục, không phải việc hút thuốc.') },
  { id: 'v-se-demoder', fr: 'se démoder', pos: 'verb', ipa: 'sə de.mɔ.de', en: 'to go out of fashion', vi: 'lỗi mốt',
    ex: { fr: 'La mode se démode, le style jamais.', en: 'Fashion goes out of fashion; style never does.', vi: 'Mốt thì lỗi thời, phong cách thì không bao giờ.' }, note: L('This sentence is often credited to Coco Chanel (week 35).', 'Câu này thường được gán cho Coco Chanel (tuần 35).') },
];

const day = {
  ...meta(43, 4, 'b2', L('« J’aurais dû… » — regrets, reproaches and fashion', '« J’aurais dû… » — hối tiếc, trách móc và thời trang')),
  prerequisites: ['fr-b2-w43-d03'],
  outcomes: [
    { id: 'o-regrets', ...L('Express regrets and reproaches with the conditionnel passé: j’aurais dû, j’aurais pu, j’aurais aimé, j’aurais mieux fait de, il aurait fallu; tu aurais pu…', 'Diễn đạt hối tiếc và trách móc bằng conditionnel quá khứ: j’aurais dû, j’aurais pu, j’aurais aimé, j’aurais mieux fait de, il aurait fallu; tu aurais pu…') },
    { id: 'o-regret-text', ...L('Write a three-paragraph text about a choice you regret, or do not regret.', 'Viết một bài ba đoạn về một lựa chọn bạn hối tiếc, hoặc không hối tiếc.') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w43d04-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 6, 60: 8 }, outcomes: ['o-regrets'],
      title: L('New words: regrets and style', 'Từ mới: hối tiếc và phong cách'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w43d04-v-match', 'vocabulary', 'culture', L('Match each word with its meaning.', 'Nối mỗi từ với nghĩa của nó.'),
          [['le reproche', L('reproach', 'lời trách')], ['l’esprit de l’escalier', L('a reply found too late', 'câu đáp nghĩ ra quá muộn')], ['élégant', L('elegant', 'thanh lịch')],
           ['le smoking', L('tuxedo', 'bộ vest dạ tiệc')], ['se démoder', L('to go out of fashion', 'lỗi mốt')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w43d04-v-e1', 'vocabulary', 'culture', L('« Il porte un smoking » means…', '« Il porte un smoking » nghĩa là…'), ['he is smoking', 'he is wearing a dinner jacket', 'he is carrying a cigarette'], 1, L('A false friend: le smoking = a tuxedo.', 'Từ dễ nhầm: le smoking = bộ vest dạ tiệc.'), { optionsVi: ['anh ấy đang hút thuốc', 'anh ấy mặc bộ vest dạ tiệc', 'anh ấy cầm một điếu thuốc'] }),
      ],
    },
    {
      id: 'w43d04-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 13, 60: 17 }, outcomes: ['o-regrets'],
      title: L('Grammar: should have, could have', 'Ngữ pháp: lẽ ra nên, lẽ ra có thể'),
      grammarTopic: { id: 'g-regrets-reproches', level: 'b2', title: L('Regrets and reproaches: j’aurais dû / pu / aimé + infinitive, j’aurais mieux fait de, il aurait fallu; tu aurais pu…', 'Hối tiếc và trách móc: j’aurais dû / pu / aimé + nguyên mẫu, j’aurais mieux fait de, il aurait fallu; tu aurais pu…') },
      steps: [
        info('w43d04-g-i1', L('Five ways to look back', 'Năm cách nhìn lại'), [
          { t: 'table', head: [L('Phrase', 'Cách nói'), L('Meaning', 'Nghĩa'), L('Example', 'Ví dụ')], rows: [
            ['j’aurais dû + infinitive', L('I should have (and I didn’t)', 'lẽ ra mình phải (mà đã không)'), 'J’aurais dû lui répondre.'],
            ['j’aurais pu + infinitive', L('I could have (it was possible)', 'lẽ ra mình đã có thể'), 'J’aurais pu rester une semaine de plus.'],
            ['j’aurais aimé / voulu + infinitive', L('I would have liked to', 'mình đã muốn'), 'J’aurais aimé voir le Mont.'],
            ['j’aurais mieux fait de + infinitive', L('I would have done better to', 'lẽ ra mình nên… thì hơn'), 'J’aurais mieux fait de me taire.'],
            [L('il aurait fallu + infinitive / que + subjunctive', 'il aurait fallu + nguyên mẫu / que + subjonctif'), L('it would have been necessary', 'lẽ ra cần phải'), 'Il aurait fallu partir plus tôt.']] },
          { t: 'p', text: L('Turn it towards someone else and it becomes a reproach: « Tu aurais pu me prévenir ! » (You could have warned me!) — « Vous auriez dû appeler. » Careful: the infinitive after dû / pu is present: « j’aurais dû venir », not « j’aurais dû venu ».', 'Hướng về người khác thì nó thành lời trách: « Tu aurais pu me prévenir ! » (Lẽ ra cậu phải báo mình chứ!) — « Vous auriez dû appeler. » Cẩn thận: động từ sau dû / pu ở nguyên mẫu: « j’aurais dû venir », không phải « j’aurais dû venu ».') },
          { t: 'p', text: L('Culture inside the grammar: the French have a name for the perfect reply that comes too late — l’esprit de l’escalier. Denis Diderot described it in his Paradoxe sur le comédien: in a conversation in society, someone floors you with a remark, you have no answer, and the answer comes to you… at the bottom of the stairs, as you leave. Then all you can say is: « J’aurais dû lui répondre… ».', 'Văn hóa trong ngữ pháp: người Pháp có tên cho câu đáp hoàn hảo đến quá muộn — l’esprit de l’escalier (trí khôn ở cầu thang). Denis Diderot mô tả nó trong Paradoxe sur le comédien: trong một cuộc trò chuyện ở chốn xã giao, ai đó nói một câu khiến bạn cứng họng, và câu đáp đến với bạn… ở chân cầu thang, khi ra về. Lúc đó bạn chỉ còn nói: « J’aurais dû lui répondre… ».') },
          { t: 'mistakes', rows: [
            ['J’ai dû lui répondre. (= regret)', 'J’aurais dû lui répondre.', L('j’ai dû = I had to (and did). The regret is j’aurais dû.', 'j’ai dû = mình đã phải (và đã làm). Hối tiếc là j’aurais dû.')],
            ['Tu aurais pu me prévenu.', 'Tu aurais pu me prévenir.', L('After pu / dû: the infinitive.', 'Sau pu / dû: nguyên mẫu.')],
            ['J’aurais mieux fait rester.', 'J’aurais mieux fait de rester.', L('mieux faire DE + infinitive.', 'mieux faire DE + nguyên mẫu.')]] },
        ]),
        mcq('w43d04-g-e1', 'grammar', 'regrets', L('A regret: « Je … partir plus tôt : j’ai raté le train. » (devoir)', 'Một lời hối tiếc: « Je … partir plus tôt : j’ai raté le train. » (devoir) (Lẽ ra mình phải đi sớm hơn: mình đã lỡ tàu.)'), ['ai dû', 'aurais dû', 'devrais'], 1, L('Should have (and didn’t) → j’aurais dû.', 'Lẽ ra phải (mà đã không) → j’aurais dû.')),
        mcq('w43d04-g-e2', 'grammar', 'regrets', L('A reproach to a friend: « Tu … me prévenir avant de venir ! » (pouvoir)', 'Trách một người bạn: « Tu … me prévenir avant de venir ! » (pouvoir) (Lẽ ra cậu phải báo mình trước khi đến chứ!)'), ['aurais pu', 'pourras', 'as pu'], 0, L('tu aurais pu = you could have — a reproach.', 'tu aurais pu = lẽ ra cậu đã có thể — một lời trách.')),
        text('w43d04-g-e3', 'grammar', 'regrets', L('Complete with one word: « J’aurais mieux fait ___ me taire. »', 'Hoàn thành bằng một từ: « J’aurais mieux fait ___ me taire. » (Lẽ ra mình im lặng thì hơn.)'), ['de'], L('mieux faire de + infinitive.', 'mieux faire de + nguyên mẫu.'), { frame: 'J’aurais mieux fait ___ me taire.' }),
        mcq('w43d04-g-e4', 'grammar', 'regrets', L('« J’ai dû partir à midi » means…', '« J’ai dû partir à midi » nghĩa là…'), ['I had to leave at noon (and I did)', 'I should have left at noon', 'I will have to leave at noon'], 0, L('passé composé of devoir = an obligation that happened. Compare j’aurais dû.', 'passé composé của devoir = một nghĩa vụ đã xảy ra. So sánh j’aurais dû.'), { optionsVi: ['Mình đã phải đi lúc trưa (và đã đi)', 'Lẽ ra mình phải đi lúc trưa', 'Mình sẽ phải đi lúc trưa'] }),
        mcq('w43d04-g-e5', 'grammar', 'regrets', L('« Il aurait fallu … plus tôt. »', '« Il aurait fallu … plus tôt. » (Lẽ ra cần phải đặt chỗ sớm hơn.)'), ['réserver', 'réservé', 'réserve'], 0, L('il aurait fallu + infinitive.', 'il aurait fallu + nguyên mẫu.')),
        order('w43d04-g-e6', 'grammar', 'regrets', L('Put in order: “I would have liked to see the Hamlet.”', 'Sắp xếp: “Mình đã muốn được xem Hameau.”'),
          ['J’aurais', 'aimé', 'voir', 'le Hameau.'], L('j’aurais aimé + infinitive.', 'j’aurais aimé + nguyên mẫu.'), ['voir', 'le Hameau.', 'aimé', 'J’aurais']),
        match('w43d04-g-e7', 'grammar', 'regrets', L('Match each sentence with its function.', 'Nối mỗi câu với chức năng của nó.'),
          [['J’aurais dû venir.', L('a regret', 'hối tiếc')], ['Tu aurais pu appeler !', L('a reproach', 'trách móc')], ['Selon la radio, le train aurait eu du retard.', L('unconfirmed news', 'tin chưa xác nhận')], ['Si j’avais su, je serais venu.', L('an imagined past', 'quá khứ tưởng tượng')]],
          L('One form — the conditionnel passé — four jobs.', 'Một dạng — conditionnel quá khứ — bốn chức năng.')),
        text('w43d04-g-e8', 'grammar', 'regrets', L('Complete with devoir: « Vous ___ appeler avant de venir, madame. » (a polite reproach)', 'Hoàn thành với devoir: « Vous ___ appeler avant de venir, madame. » (một lời trách lịch sự) (Lẽ ra bà nên gọi điện trước khi đến.)'), ['auriez dû'], L('vous auriez dû + infinitive.', 'vous auriez dû + nguyên mẫu.'), { frame: 'Vous ___ appeler avant de venir, madame.' }),
        mcq('w43d04-g-e9', 'grammar', 'regrets', L('Which sentence is correct?', 'Câu nào đúng?'), ['Tu aurais pu me prévenu.', 'Tu aurais pu me prévenir.', 'Tu aurais pu de me prévenir.'], 1, L('pu + infinitive, no de.', 'pu + nguyên mẫu, không có de.')),
      ],
    },
    {
      id: 'w43d04-read', type: 'reading', skill: 'reading', minutes: { 45: 8, 60: 10 }, outcomes: ['o-regrets'],
      title: L('Reading: a reply found too late, and Chloé’s blog', 'Đọc: câu đáp nghĩ ra quá muộn, và blog của Chloé'),
      steps: [
        { id: 'w43d04-r-d1', kind: 'dialogue', heading: L('« J’aurais dû lui répondre ! »', '« Lẽ ra mình phải đáp lại! »'), context: L('Thursday 19 August, 12 h 30, lunch break near Mme Petit’s office. Linh and Camille Roche, who covers for her colleagues until 31 August. They use tu.', 'Thứ năm, ngày 19 tháng tám, 12 giờ 30, giờ nghỉ trưa gần văn phòng của chị Petit. Linh và Camille Roche, người làm thay đồng nghiệp đến ngày 31 tháng tám. Hai người xưng « tu ».'), lines: [
          { sp: 'Camille', fr: 'Ce matin, un client m’a dit au téléphone : « Vous êtes nouvelle ? Ça s’entend. » Je n’ai rien répondu.', en: 'This morning a customer said to me on the phone: “Are you new? It shows.” I didn’t answer anything.', vi: 'Sáng nay một khách hàng nói với mình qua điện thoại: « Cô mới vào à? Nghe là biết. » Mình chẳng đáp lại gì.' },
          { sp: 'Linh', fr: 'Et maintenant, tu as la réponse parfaite ?', en: 'And now you have the perfect answer?', vi: 'Thế giờ cậu nghĩ ra câu đáp hoàn hảo rồi à?' },
          { sp: 'Camille', fr: 'Évidemment ! J’aurais dû lui dire : « Oui, et c’est pour ça que je vérifie tout deux fois. » C’est l’esprit de l’escalier.', en: 'Of course! I should have told him: “Yes, and that’s why I check everything twice.” It’s l’esprit de l’escalier.', vi: 'Tất nhiên! Lẽ ra mình phải nói: « Vâng, và vì thế tôi kiểm tra mọi thứ hai lần. » Đúng là « trí khôn ở cầu thang ».' },
          { sp: 'Linh', fr: 'Tu aurais pu en parler à Mme Petit. Elle aurait su quoi dire.', en: 'You could have talked to Mme Petit about it. She would have known what to say.', vi: 'Lẽ ra cậu có thể kể với chị Petit. Chị ấy sẽ biết nói gì.' },
          { sp: 'Camille', fr: 'Tu as raison. Mais j’aurais mieux fait de rire : c’était un client fatigué, pas un ennemi !', en: 'You’re right. But I would have done better to laugh: he was a tired customer, not an enemy!', vi: 'Cậu nói đúng. Nhưng lẽ ra mình cười cho qua thì hơn: đó là một khách hàng mệt mỏi, đâu phải kẻ thù!' }],
          glossary: [['Ça s’entend.', L('You can hear it. It shows.', 'Nghe là biết.')], ['vérifier', L('to check', 'kiểm tra')], ['un ennemi', L('an enemy', 'kẻ thù')]] },
        mcq('w43d04-r-q1', 'reading', 'regrets', L('What does Camille regret?', 'Camille hối tiếc điều gì?'), ['Taking the job', 'Not answering the customer at the time', 'Being rude to the customer'], 1, L('Je n’ai rien répondu… J’aurais dû lui dire… — the reply came too late.', 'Mình chẳng đáp gì… Lẽ ra mình phải nói… — câu đáp đến quá muộn.'), { optionsVi: ['Nhận công việc này', 'Không đáp lại khách hàng lúc đó', 'Đã bất lịch sự với khách'] }),
        { id: 'w43d04-r-text1', kind: 'reading', heading: L('Le blog de Chloé — « Mes regrets de mode »', 'Blog của Chloé — « Những hối tiếc về thời trang của tôi »'), words: 143, origin: 'original',
          intro: L('Chloé works in a clothes shop in Lyon and writes a blog about fashion. Thursday 19 August.', 'Chloé làm ở một cửa hàng quần áo ở Lyon và viết blog về thời trang. Thứ năm, ngày 19 tháng tám.'),
          paras: [
            'Quand on travaille dans une boutique, on voit passer beaucoup de modes. J’ai des regrets, je l’avoue. J’aurais dû garder la veste de ma grand-mère : je l’ai donnée à vingt ans, et c’était une veste de 1950, très élégante, avec la taille marquée. Le style du New Look, en somme.',
            'Le New Look, c’est Christian Dior, en février 1947 : après les années de guerre, des jupes longues et {{amples|a-amples}}, une {{taille très fine|a-taille}}. Une journaliste américaine aurait trouvé le nom ce jour-là. Si j’étais née en 1930, j’aurais aimé voir ce défilé !',
            'Et puis, en 1966, Yves Saint Laurent a inventé le smoking pour les femmes. Sans lui, nous n’aurions peut-être pas porté le pantalon aussi tôt dans les soirées chic.',
            'Mon conseil ? Ne donnez pas les vêtements de vos grands-mères. La mode se démode ; le style, jamais.'],
          annotations: {
            'a-amples': { fr: 'ample', en: 'full, wide (a skirt)', vi: 'rộng, phồng', note: null },
            'a-taille': { fr: 'la taille (fine, marquée)', en: 'the waist (small, emphasised) — la taille also means « size » (week 10)', vi: 'vòng eo (nhỏ, được làm nổi) — la taille còn nghĩa là « cỡ » (tuần 10)', note: null } } },
        mcq('w43d04-r-q2', 'reading', 'regrets', L('What does Chloé regret?', 'Chloé hối tiếc điều gì?'), ['Giving away her grandmother’s elegant 1950 jacket', 'Working in a shop', 'Buying a smoking'], 0, L('J’aurais dû garder la veste de ma grand-mère.', 'Lẽ ra mình phải giữ chiếc áo khoác của bà.'), { optionsVi: ['Đã cho đi chiếc áo khoác thanh lịch năm 1950 của bà', 'Làm việc trong cửa hàng', 'Mua một bộ vest dạ tiệc'] }),
        mcq('w43d04-r-q3', 'reading', 'culture', L('What was Dior’s New Look (1947)?', 'New Look của Dior (1947) là gì?'), ['Short, straight dresses', 'Long, full skirts and a very small waist, after the war years', 'A tuxedo for women'], 1, L('des jupes longues et {{amples|a-amples}}, une {{taille très fine|a-taille}}.', 'váy dài và rộng, vòng eo rất nhỏ.'), { optionsVi: ['Váy ngắn và thẳng', 'Váy dài, rộng và eo rất nhỏ, sau những năm chiến tranh', 'Bộ vest dạ tiệc cho phụ nữ'] }),
        mcq('w43d04-r-q4', 'reading', 'conditionnel', L('« Une journaliste américaine aurait trouvé le nom ce jour-là. » Chloé…', '« Une journaliste américaine aurait trouvé le nom ce jour-là. » Chloé…'), ['is sure of it', 'reports it without vouching for it', 'imagines it'], 1, L('The conditionnel of caution.', 'Conditionnel thận trọng.'), { optionsVi: ['chắc chắn về điều đó', 'thuật lại mà không đảm bảo', 'tưởng tượng ra'] }),
        mcq('w43d04-r-q5', 'reading', 'culture', L('What did Yves Saint Laurent create in 1966?', 'Năm 1966, Yves Saint Laurent đã tạo ra gì?'), ['The New Look', 'The little black dress', 'A tuxedo for women'], 2, L('le smoking pour les femmes.', 'bộ vest dạ tiệc cho phụ nữ.'), { optionsVi: ['New Look', 'Chiếc váy đen nhỏ', 'Bộ vest dạ tiệc cho phụ nữ'] }),
      ],
    },
    {
      id: 'w43d04-produce', type: 'production', skill: 'writing', minutes: { 45: 12, 60: 16 }, outcomes: ['o-regret-text', 'o-regrets'],
      title: L('Writing: « Si c’était à refaire… »', 'Viết: « Nếu được làm lại… »'),
      steps: [
        info('w43d04-w-plan', L('Plan before you write', 'Lập dàn ý trước khi viết'), [
          { t: 'table', head: [L('Paragraph', 'Đoạn'), L('Content', 'Nội dung'), L('Tools', 'Công cụ')], rows: [
            [L('1. The choice', '1. Lựa chọn'), L('what you did, when, why', 'bạn đã làm gì, khi nào, vì sao'), L('passé composé, imparfait', 'passé composé, imparfait')],
            [L('2. The other road', '2. Con đường kia'), L('what would have happened otherwise', 'điều lẽ ra đã xảy ra nếu khác đi'), L('si + plus-que-parfait → conditionnel passé; sans + noun', 'si + plus-que-parfait → conditionnel quá khứ; sans + danh từ')],
            [L('3. Your verdict', '3. Kết luận của bạn'), L('regret or no regret, and a lesson', 'hối tiếc hay không, và một bài học'), L('j’aurais dû / pu / mieux fait de; je ne regrette pas', 'j’aurais dû / pu / mieux fait de; je ne regrette pas')]] },
        ]),
        { id: 'w43d04-w1', kind: 'write', skill: 'writing',
          prompt: L('Write a blog post « Si c’était à refaire… » about a real choice in your life (150–190 words, three paragraphs, following the plan). Use at least one si + plus-que-parfait → conditionnel passé, one regret or non-regret with j’aurais dû / pu / aimé / mieux fait de, and one hypothesis without si (sans, avec, à ma place).', 'Viết một bài blog « Nếu được làm lại… » về một lựa chọn thật trong đời bạn (150–190 từ, ba đoạn, theo dàn ý). Dùng ít nhất một câu si + plus-que-parfait → conditionnel quá khứ, một lời hối tiếc hoặc không hối tiếc với j’aurais dû / pu / aimé / mieux fait de, và một giả định không có si (sans, avec, à ma place).'),
          model: 'Il y a deux ans, j’ai quitté mon pays pour apprendre le français à Lyon. Mes parents étaient inquiets, et moi aussi : je ne connaissais personne, et je parlais très mal. Mais je voulais essayer. Ma grand-mère, elle, m’a seulement dit : « Vas-y, ma fille. »\n\nSi j’étais restée chez moi, j’aurais trouvé un travail plus vite, et j’aurais gardé mon argent. Sans ce départ, pourtant, je n’aurais jamais rencontré mes amis du café, je n’aurais jamais mangé une vraie tarte Tatin, et je n’aurais jamais vu le coucher de soleil sur la Saône.\n\nEst-ce que je regrette ? Un peu, parfois. J’aurais dû commencer le français plus tôt, au lycée : j’aurais eu moins peur les premiers mois. J’aurais aussi mieux fait de demander de l’aide au lieu de pleurer seule dans ma chambre. Mais si c’était à refaire, je referais le même choix. Comme dit la chanson d’Édith Piaf : « Non, je ne regrette rien. »',
          hints: [{ re: "(?<![a-zà-ÿœ])si (j[’']|tu |il |elle |on |nous |vous |ils |elles |je )?(n[’'])?(avais|avait|avions|aviez|avaient|étais|était|étions|étiez|étaient) [a-zà-ÿœ]+", label: L('si + plus-que-parfait.', 'si + plus-que-parfait.'), miss: L('Imagine the other road: si + plus-que-parfait → conditionnel passé.', 'Hình dung con đường kia: si + plus-que-parfait → conditionnel quá khứ.') },
            { re: "(?<![a-zà-ÿœ])(aurais|aurait|aurions|auriez|auraient) (dû|pu|aimé|voulu|mieux fait)", label: L('A regret.', 'Một lời hối tiếc.'), miss: L('Add j’aurais dû / pu / aimé / mieux fait de…', 'Thêm j’aurais dû / pu / aimé / mieux fait de…') },
            { re: "(?<![a-zà-ÿœ])(sans|avec|à ma place|à ta place|à votre place) ", label: L('A hypothesis without si.', 'Một giả định không có si.'), miss: L('Add sans / avec + noun, or à ma place.', 'Thêm sans / avec + danh từ, hoặc à ma place.') }],
          checklist: [L('Never a conditionnel right after si.', 'Không bao giờ dùng conditionnel ngay sau si.'), L('j’aurais dû + infinitive (not a participle).', 'j’aurais dû + nguyên mẫu (không phải phân từ).'), L('Three paragraphs; 150–190 words.', 'Ba đoạn; 150–190 từ.')] },
      ],
    },
    {
      id: 'w43d04-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 6, 60: 9 }, outcomes: ['o-regrets'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        mcq('w43d04-c1', 'grammar', 'regrets', L('« J’… voir le Hameau, mais il était fermé. » (aimer, a regret)', '« J’… voir le Hameau, mais il était fermé. » (aimer, hối tiếc) (Mình đã muốn xem Hameau, nhưng nó đóng cửa.)'), ['aimerai', 'aurais aimé', 'ai aimé'], 1, L('j’aurais aimé + infinitive = I would have liked to.', 'j’aurais aimé + nguyên mẫu = mình đã muốn.')),
        mcq('w43d04-c2', 'vocabulary', 'culture', L('« L’esprit de l’escalier » is…', '« L’esprit de l’escalier » là…'), ['a ghost in old houses', 'the perfect reply you think of too late', 'a polite greeting'], 1, L('Described by Diderot in his Paradoxe sur le comédien.', 'Được Diderot mô tả trong Paradoxe sur le comédien.'), { optionsVi: ['một bóng ma trong nhà cổ', 'câu đáp hoàn hảo nghĩ ra quá muộn', 'một lời chào lịch sự'] }),
        mcq('w43d04-c3', 'grammar', 'regrets', L('« Tu aurais pu appeler ! » expresses…', '« Tu aurais pu appeler ! » thể hiện…'), ['a reproach', 'a future plan', 'a fact'], 0, L('tu aurais pu = you could have: a reproach.', 'tu aurais pu = lẽ ra cậu đã có thể: một lời trách.'), { optionsVi: ['một lời trách', 'một kế hoạch tương lai', 'một sự thật'] }),
        text('w43d04-c4', 'vocabulary', 'culture', L('In which year did Dior present the New Look? (digits)', 'Dior giới thiệu New Look năm nào? (chữ số)'), ['1947'], L('February 1947, in Paris.', 'Tháng hai năm 1947, ở Paris.')),
        mcq('w43d04-c5', 'grammar', 'regrets', L('Review (Monday): « Si j’avais écouté Linh, je … mon train. » (ne pas rater)', 'Ôn (thứ hai): « Si j’avais écouté Linh, je … mon train. » (ne pas rater) (Nếu nghe lời Linh, mình đã không lỡ tàu.)'), ['n’aurais pas raté', 'ne rate pas', 'n’avais pas raté'], 0, L('si + plus-que-parfait → conditionnel passé.', 'si + plus-que-parfait → conditionnel quá khứ.')),
      ],
    },
  ],
};

day.provenance.created = '2026-12-02';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-12-02', by: 'Claude (AI acting as French teacher) + automated QA', notes: "Regrets and reproaches (j'aurais dû / pu / aimé, j'aurais mieux fait de, il aurait fallu; tu aurais pu). Story: Camille Roche's « esprit de l'escalier » at lunch with Linh. Culture: Diderot's Paradoxe sur le comédien, Dior's New Look (February 1947), YSL's smoking for women (1966), Chanel's « La mode se démode… » (attributed), Piaf. Review: a reproach item used an untaught backshift (« dire que tu venais ») → me prévenir avant de venir; Diderot's scene described accurately (no dinner; the bottom of the stairs); the model was under 150 words — lengthened; taille removed as new vocabulary (taught in week 10, glossed instead); créer, tenue, dépenser (untaught) replaced; plan-table cells made bilingual; esprit de l'escalier given a plural." };

module.exports = day;
