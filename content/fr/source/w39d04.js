// Week 39 · Day 4 — Grammar and writing: building a connected text — en ce qui concerne, quant à, non seulement… mais aussi, ainsi, and la reprise (pronouns, ce + noun, celui) to avoid repetition. Linh helps Bastien rewrite « Le gratin dauphinois » by video. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-gratin', fr: 'gratin', pos: 'noun', gender: 'm', article: 'le', plural: 'gratins', ipa: 'ɡʁa.tɛ̃', en: 'gratin (a dish baked in the oven with a golden top)', vi: 'món gratin (món nướng lò, mặt vàng giòn)',
    ex: { fr: 'Le gratin dauphinois vient de la région de Grenoble.', en: 'Gratin dauphinois comes from the Grenoble area.', vi: 'Món gratin dauphinois đến từ vùng Grenoble.' }, note: null },
  { id: 'v-creme', fr: 'crème', pos: 'noun', gender: 'f', article: 'la', plural: 'crèmes', ipa: 'kʁɛm', en: 'cream', vi: 'kem sữa',
    ex: { fr: 'On cuit les pommes de terre dans le lait et la crème.', en: 'You cook the potatoes in milk and cream.', vi: 'Người ta nấu khoai tây trong sữa và kem sữa.' }, note: L('la crème fraîche: the thick cream of French cooking.', 'la crème fraîche: kem sữa đặc của ẩm thực Pháp.') },
  { id: 'v-ail', fr: 'ail', pos: 'noun', gender: 'm', article: 'l’', plural: 'ails', ipa: 'aj', en: 'garlic', vi: 'tỏi',
    ex: { fr: 'Un peu d’ail, pas plus !', en: 'A little garlic, no more!', vi: 'Một chút tỏi thôi, không hơn!' }, note: L('One sound: [aj]. une gousse d’ail = a clove of garlic.', 'Một âm: [aj]. une gousse d’ail = một tép tỏi.') },
  { id: 'v-recette', fr: 'recette', pos: 'noun', gender: 'f', article: 'la', plural: 'recettes', ipa: 'ʁə.sɛt', en: 'recipe', vi: 'công thức nấu ăn',
    ex: { fr: 'Ma grand-mère a noté la recette en français.', en: 'My grandmother wrote down the recipe in French.', vi: 'Bà tôi đã ghi lại công thức bằng tiếng Pháp.' }, note: null },
  { id: 'v-paysan', fr: 'paysan / paysanne', pos: 'noun', gender: 'm', article: 'le', plural: 'paysans', ipa: 'pe.i.zɑ̃ / pe.i.zan', en: 'peasant, small farmer', vi: 'người nông dân',
    ex: { fr: 'Le gratin est d’abord un plat de paysans.', en: 'Gratin is first of all a peasants’ dish.', vi: 'Gratin trước hết là món ăn của nông dân.' }, note: L('Usually not an insult in French: la cuisine paysanne = simple country cooking, often a compliment.', 'Thường không phải lời chê trong tiếng Pháp: la cuisine paysanne = món ăn quê đơn giản, thường là lời khen.') },
  { id: 'v-en-ce-qui-concerne', fr: 'en ce qui concerne', pos: 'expression', ipa: 'ɑ̃ s(ə).ki kɔ̃.sɛʁn', en: 'as regards, as for', vi: 'về (vấn đề), liên quan đến',
    ex: { fr: 'En ce qui concerne la recette, elle est simple.', en: 'As regards the recipe, it is simple.', vi: 'Về công thức, nó đơn giản.' }, note: L('+ noun. Opens a new topic in a paragraph.', '+ danh từ. Mở ra một chủ đề mới trong đoạn văn.') },
  { id: 'v-quant-a', fr: 'quant à', pos: 'expression', ipa: 'kɑ̃.ta', en: 'as for', vi: 'còn về, còn',
    ex: { fr: 'Quant au fromage, il n’y en a pas !', en: 'As for cheese, there isn’t any!', vi: 'Còn phô mai thì không có!' }, note: L('à contracts: quant au, quant aux. Quant à moi = as for me. Liaison: [kɑ̃.ta].', 'à rút gọn: quant au, quant aux. Quant à moi = còn tôi. Nối âm: [kɑ̃.ta].') },
  { id: 'v-non-seulement', fr: 'non seulement… mais aussi', pos: 'expression', ipa: 'nɔ̃ sœl.mɑ̃ mɛ o.si', en: 'not only… but also', vi: 'không chỉ… mà còn',
    ex: { fr: 'Ce plat est non seulement simple, mais aussi délicieux.', en: 'This dish is not only simple but also delicious.', vi: 'Món này không chỉ đơn giản mà còn ngon tuyệt.' }, note: null },
  { id: 'v-ainsi', fr: 'ainsi', pos: 'adverb', ipa: 'ɛ̃.si', en: 'thus, so, in this way', vi: 'như vậy, do đó',
    ex: { fr: 'Ainsi, un plat de paysans est devenu un classique.', en: 'So a peasants’ dish became a classic.', vi: 'Như vậy, một món ăn nông dân đã trở thành món kinh điển.' }, note: L('At the start of a sentence, it draws a result or a conclusion from what comes before.', 'Ở đầu câu, nó rút ra một kết quả hay kết luận từ điều nói trước.') },
];

const day = {
  ...meta(39, 4, 'b1', L('« Le gratin… le gratin… le gratin » — writing without repeating', '« Gratin… gratin… gratin » — viết mà không lặp lại')),
  prerequisites: ['fr-b1-w39-d03'],
  outcomes: [
    { id: 'o-connect-text', ...L('Build a connected text: open topics with en ce qui concerne and quant à, add with non seulement… mais aussi, conclude with ainsi.', 'Xây dựng văn bản mạch lạc: mở chủ đề với en ce qui concerne và quant à, thêm ý với non seulement… mais aussi, kết luận với ainsi.') },
    { id: 'o-reprise', ...L('Avoid repeating a noun: a pronoun, ce + another noun, or celui.', 'Tránh lặp một danh từ: dùng đại từ, ce + danh từ khác, hoặc celui.') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w39d04-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 6, 60: 8 }, outcomes: ['o-connect-text'],
      title: L('New words: a recipe and its connectors', 'Từ mới: một công thức và các từ nối'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w39d04-v-match', 'vocabulary', 'cohesion', L('Match each word with its meaning.', 'Nối mỗi từ với nghĩa của nó.'),
          [['la crème', L('cream', 'kem sữa')], ['l’ail', L('garlic', 'tỏi')], ['la recette', L('recipe', 'công thức')], ['le paysan', L('peasant, small farmer', 'nông dân')],
           ['quant à', L('as for', 'còn về')], ['ainsi', L('thus, so', 'như vậy')], ['en ce qui concerne', L('as regards', 'về')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w39d04-v-e1', 'vocabulary', 'culture', L('Pommes de terre, lait, crème, … : voilà le gratin dauphinois.', 'Khoai tây, sữa, kem sữa, … : đó là món gratin dauphinois.'), ['ail', 'recette', 'paysan'], 0, L('l’ail = garlic, the fourth ingredient.', 'l’ail = tỏi, nguyên liệu thứ tư.'), { optionsVi: ['tỏi', 'công thức', 'nông dân'] }),
      ],
    },
    {
      id: 'w39d04-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 14, 60: 18 }, outcomes: ['o-connect-text', 'o-reprise'],
      title: L('Grammar: a text that holds together', 'Ngữ pháp: một văn bản gắn kết'),
      grammarTopic: { id: 'g-connected-text', level: 'b1', title: L('A connected text: en ce qui concerne, quant à, non seulement… mais aussi, ainsi; la reprise (pronoun, ce + noun, celui)', 'Văn bản mạch lạc: en ce qui concerne, quant à, non seulement… mais aussi, ainsi; phép thế (đại từ, ce + danh từ, celui)') },
      steps: [
        info('w39d04-g-i1', L('Four connectors, three ways not to repeat', 'Bốn từ nối, ba cách để không lặp lại'), [
          { t: 'table', head: [L('Job', 'Việc'), L('Tool', 'Công cụ'), L('Example', 'Ví dụ')], rows: [
            [L('Open a topic', 'Mở một chủ đề'), L('en ce qui concerne + noun', 'en ce qui concerne + danh từ'), 'En ce qui concerne la recette, elle est simple.'],
            [L('Turn to another topic or person', 'Chuyển sang chủ đề hay người khác'), L('quant à (au, aux) + noun / pronoun', 'quant à (au, aux) + danh từ / đại từ'), 'Quant au fromage, il n’y en a pas. Quant à moi, …'],
            [L('Add, with force', 'Thêm ý, nhấn mạnh'), 'non seulement… mais (aussi)…', 'Ce plat est non seulement simple, mais aussi très ancien.'],
            [L('Draw a conclusion', 'Rút ra kết luận'), 'ainsi, …', 'Ainsi, un plat de paysans est devenu un classique.']] },
          { t: 'table', head: [L('La reprise: to avoid…', 'Phép thế: để tránh…'), L('use…', 'dùng…'), L('Example', 'Ví dụ')], rows: [
            ['le gratin… le gratin', L('a pronoun', 'một đại từ'), 'Le gratin vient de Grenoble. Il est très ancien.'],
            ['le gratin… le gratin', L('ce / cette + another noun', 'ce / cette + danh từ khác'), 'Ce plat est simple. Cette recette est facile.'],
            ['le gratin de… le gratin de…', L('celui de / que (day 1)', 'celui de / que (ngày 1)'), 'Le meilleur gratin ? Celui de ma grand-mère.']] },
          { t: 'p', text: L('Culture: in 1674 the poet Nicolas Boileau wrote two lines that French pupils often learn: « Ce que l’on conçoit bien s’énonce clairement, / Et les mots pour le dire arrivent aisément. » — What you understand well, you say clearly, and the words come easily. A connected text starts in the head: one clear plan, then the connectors.', 'Văn hóa: năm 1674, nhà thơ Nicolas Boileau viết hai câu mà học sinh Pháp thường được học: « Ce que l’on conçoit bien s’énonce clairement, / Et les mots pour le dire arrivent aisément. » — Điều gì hiểu rõ thì nói ra mạch lạc, và lời lẽ để diễn đạt sẽ đến dễ dàng. Một văn bản mạch lạc bắt đầu từ trong đầu: một dàn ý rõ ràng, rồi mới đến từ nối.') },
          { t: 'mistakes', rows: [
            ['Quant à le fromage, …', 'Quant au fromage, …', L('à + le = au, as always.', 'à + le = au, như mọi khi.')],
            ['En ce qui concerne, la recette est simple.', 'En ce qui concerne la recette, elle est simple.', L('en ce qui concerne + noun, then the sentence.', 'en ce qui concerne + danh từ, rồi mới đến câu.')],
            ['Non seulement il est simple, mais il est simple aussi.', 'Non seulement il est simple, mais il est aussi délicieux.', L('The second part must add something new.', 'Vế thứ hai phải thêm điều mới.')]] },
        ]),
        mcq('w39d04-g-e1', 'grammar', 'cohesion', L('… fromage, il n’y en a pas dans la recette traditionnelle.', '… phô mai, công thức truyền thống không có.'), ['Quant au', 'Quant à le', 'Quant'], 0, L('quant à + le → quant au.', 'quant à + le → quant au.')),
        text('w39d04-g-e2', 'grammar', 'cohesion', L('Complete: « Non seulement ce plat est simple, ___ il est aussi très ancien. » (one word)', 'Hoàn thành: « Non seulement ce plat est simple, ___ il est aussi très ancien. » (một từ)'), ['mais'], L('non seulement… mais aussi.', 'non seulement… mais aussi.'), { frame: 'Non seulement ce plat est simple, ___ il est aussi très ancien.' }),
        mcq('w39d04-g-e3', 'grammar', 'cohesion', L('Le gratin dauphinois vient de Grenoble. … plat est très ancien.', 'Món gratin dauphinois đến từ Grenoble. Món … có từ rất lâu đời.'), ['Ce', 'Celui', 'Cette'], 0, L('ce + another noun (plat, m.): a reprise without repeating « gratin ».', 'ce + danh từ khác (plat, giống đực): phép thế không lặp lại « gratin ».')),
        mcq('w39d04-g-e4', 'grammar', 'cohesion', L('Which sentence draws a conclusion?', 'Câu nào rút ra kết luận?'), ['En ce qui concerne la recette, elle est simple.', 'Ainsi, ce plat de paysans est devenu un classique.', 'Quant à moi, j’adore l’ail.'], 1, L('ainsi = thus: a result of what came before.', 'ainsi = như vậy: kết quả của điều nói trước.')),
        order('w39d04-g-e5', 'grammar', 'cohesion', L('Put in order: “As regards the recipe, it is simple.”', 'Sắp xếp: “Về công thức, nó đơn giản.”'),
          ['En', 'ce', 'qui', 'concerne', 'la', 'recette,', 'elle', 'est', 'simple'], L('en ce qui concerne + noun, then a pronoun takes it up: elle.', 'en ce qui concerne + danh từ, rồi đại từ thế lại: elle.'), ['simple', 'recette,', 'qui', 'En', 'est', 'concerne', 'elle', 'la', 'ce']),
        mcq('w39d04-g-e6', 'grammar', 'cohesion', L('« Mes amis aiment Versailles. …, je préfère Giverny. »', '« Bạn tôi thích Versailles. …, tôi thích Giverny hơn. »'), ['Quant à moi', 'En ce qui concerne', 'Non seulement'], 0, L('quant à moi = as for me: turning to another person.', 'quant à moi = còn tôi: chuyển sang người khác.')),
        mcq('w39d04-g-e7', 'grammar', 'demonstratives', L('Le meilleur gratin ? … de ma grand-mère !', 'Món gratin ngon nhất? … của bà tôi!'), ['Celle', 'Celui', 'Ceux'], 1, L('le gratin (m. sing.) → celui de.', 'le gratin (giống đực số ít) → celui de.')),
        mcq('w39d04-g-e8', 'grammar', 'cohesion', L('Which sentence is correct?', 'Câu nào đúng?'), ['En ce qui concerne, le prix est bas.', 'En ce qui concerne le prix, il est bas.', 'En ce qui concerne de prix, il est bas.'], 1, L('en ce qui concerne + noun, then the sentence.', 'en ce qui concerne + danh từ, rồi mới đến câu.')),
      ],
    },
    {
      id: 'w39d04-read', type: 'reading', skill: 'reading', minutes: { 45: 7, 60: 10 }, outcomes: ['o-connect-text', 'o-reprise'],
      title: L('Reading: from a draft to a connected text', 'Đọc: từ bản nháp đến văn bản mạch lạc'),
      steps: [
        { id: 'w39d04-r-d1', kind: 'dialogue', heading: L('« Ton texte, c’est un gratin de gratins ! »', '« Bài của cậu là một nồi gratin của gratin! »'), context: L('Thursday 22 July, 13 h in Lyon, 18 h in Hanoi: Linh and Bastien’s weekly video exchange.', 'Thứ năm, ngày 22 tháng bảy, 13 giờ ở Lyon, 18 giờ ở Hà Nội: buổi trao đổi video hằng tuần của Linh và Bastien.'), lines: [
          { sp: 'Linh', fr: 'Dimanche, nos grands-mères ont parlé pendant une heure ! La tienne a expliqué le gratin dauphinois, et la mienne a noté la recette… en français !', en: 'On Sunday our grandmothers talked for an hour! Yours explained gratin dauphinois, and mine wrote down the recipe… in French!', vi: 'Chủ nhật, hai bà của chúng ta nói chuyện cả tiếng đồng hồ! Bà của cậu giải thích món gratin dauphinois, còn bà của mình ghi lại công thức… bằng tiếng Pháp!' },
          { sp: 'Bastien', fr: 'Je sais, c’est elle qui m’a donné l’idée de mon exposé. Mais écoute mon brouillon… « Le gratin vient de Grenoble. Le gratin est très ancien. Le gratin n’a pas de fromage. » Il y a un problème, non ?', en: 'I know, she’s the one who gave me the idea for my talk. But listen to my draft… “Gratin comes from Grenoble. Gratin is very old. Gratin has no cheese.” There’s a problem, isn’t there?', vi: 'Mình biết, chính bà đã cho mình ý tưởng thuyết trình. Nhưng nghe bản nháp của mình nhé… « Gratin đến từ Grenoble. Gratin có từ rất lâu đời. Gratin không có phô mai. » Có vấn đề, đúng không?' },
          { sp: 'Linh', fr: 'Ton texte, c’est un gratin de gratins ! Change le deuxième « gratin » : « Ce plat est très ancien. » Et pour le troisième : « Quant au fromage, il n’y en a pas. »', en: 'Your text is a gratin of gratins! Change the second “gratin”: “This dish is very old.” And for the third: “As for cheese, there isn’t any.”', vi: 'Bài của cậu là một nồi gratin của gratin! Đổi chữ « gratin » thứ hai: « Món này có từ rất lâu đời. » Còn chữ thứ ba: « Còn phô mai thì không có. »' },
          { sp: 'Bastien', fr: 'Pas de fromage, j’insiste : c’est la recette traditionnelle. Ma grand-mère est très sérieuse là-dessus !', en: 'No cheese, I insist: that’s the traditional recipe. My grandmother is very serious about it!', vi: 'Không phô mai, mình nhấn mạnh: đó là công thức truyền thống. Bà mình rất nghiêm túc về chuyện này!' },
          { sp: 'Linh', fr: 'Ma grand-mère dit que le gratin, c’est le phở de Grenoble : un plat simple, mais chaque famille a le sien !', en: 'My grandmother says gratin is the phở of Grenoble: a simple dish, but every family has its own!', vi: 'Bà mình bảo gratin là phở của Grenoble: một món đơn giản, nhưng nhà nào cũng có cách nấu riêng!' }],
          glossary: [['la tienne / la mienne', L('yours / mine (here: your grandmother / my grandmother)', 'của cậu / của mình (ở đây: bà của cậu / bà của mình)')], ['un brouillon', L('a draft', 'bản nháp')], ['là-dessus', L('about that', 'về chuyện đó')], ['chaque famille a le sien', L('every family has its own', 'nhà nào cũng có món riêng')]] },
        { id: 'w39d04-r-text1', kind: 'reading', heading: L('Bastien’s new version — « Le gratin dauphinois, un joyau qui se mange »', 'Phiên bản mới của Bastien — « Gratin dauphinois, một viên ngọc ăn được »'), words: 120, origin: 'original',
          intro: L('That evening Bastien sends Linh his rewritten text. She replies with one word: « Parfait ! »', 'Tối đó Bastien gửi Linh bài đã viết lại. Cô trả lời bằng một chữ: « Hoàn hảo! »'),
          paras: [
            'Je vais vous présenter un joyau qui se mange : le gratin dauphinois. Ce plat vient du Dauphiné, l’ancienne province de Grenoble. En 1349, cette région devient française, et à partir de ce moment, le fils aîné du roi {{porte le titre|a-titre}} de « Dauphin ».',
            'En ce qui concerne la recette, elle est simple : des pommes de terre, du lait, de la crème et un peu d’ail. Non seulement ce gratin est simple, mais il est aussi très ancien : on le connaît déjà au XVIIIe siècle. Quant au fromage, attention : dans la recette traditionnelle, il n’y en a pas !',
            'Ainsi, un plat de paysans est devenu un classique des tables françaises. Quant à moi, je préfère celui de ma grand-mère.'],
          annotations: {
            'a-titre': { fr: 'porter le titre de', en: 'to bear the title of', vi: 'mang tước hiệu', note: null } } },
        mcq('w39d04-r-q1', 'reading', 'culture', L('Why was the king’s eldest son called « le Dauphin »?', 'Vì sao con trai cả của vua được gọi là « le Dauphin »?'), ['Because of the Dauphiné, the Grenoble region, French from 1349', 'Because he liked dolphins', 'Because of a dish'], 0, L('En 1349, cette région devient française, et… le fils aîné du roi porte le titre de « Dauphin ».', 'Năm 1349, vùng này thuộc về Pháp, và… con trai cả của vua mang tước hiệu « Dauphin ».'), { optionsVi: ['Vì vùng Dauphiné, quanh Grenoble, thuộc Pháp từ năm 1349', 'Vì ông thích cá heo', 'Vì một món ăn'] }),
        mcq('w39d04-r-q2', 'reading', 'cohesion', L('In paragraph 2, « elle » (elle est simple) replaces…', 'Ở đoạn 2, « elle » (elle est simple) thay cho…'), ['la crème', 'la recette', 'la région'], 1, L('En ce qui concerne la recette, elle est simple.', 'En ce qui concerne la recette, elle est simple.')),
        mcq('w39d04-r-q3', 'reading', 'culture', L('What is NOT in the traditional gratin dauphinois?', 'Món gratin dauphinois truyền thống KHÔNG có gì?'), ['Garlic', 'Cream', 'Cheese'], 2, L('Quant au fromage… il n’y en a pas !', 'Còn phô mai… thì không có!'), { optionsVi: ['Tỏi', 'Kem sữa', 'Phô mai'] }),
        mcq('w39d04-r-q4', 'reading', 'cohesion', L('In the last sentence, « celui de ma grand-mère » means…', 'Ở câu cuối, « celui de ma grand-mère » có nghĩa là…'), ['my grandmother’s gratin', 'my grandmother’s recipe book', 'my grandmother’s region'], 0, L('celui (m.) = le gratin.', 'celui (giống đực) = le gratin.'), { optionsVi: ['món gratin của bà tôi', 'sổ công thức của bà tôi', 'vùng quê của bà tôi'] }),
        mcq('w39d04-r-q5', 'reading', 'cohesion', L('Which word opens Bastien’s conclusion?', 'Từ nào mở đầu phần kết luận của Bastien?'), ['Quant à', 'En ce qui concerne', 'Ainsi'], 2, L('Ainsi, un plat de paysans est devenu un classique.', 'Ainsi, một món ăn nông dân đã trở thành món kinh điển.')),
      ],
    },
    {
      id: 'w39d04-produce', type: 'production', skill: 'writing', minutes: { 45: 12, 60: 16 }, outcomes: ['o-connect-text', 'o-reprise'],
      title: L('Writing: your jewel in three paragraphs', 'Viết: viên ngọc của bạn trong ba đoạn'),
      steps: [
        info('w39d04-w-plan', L('Plan before you write', 'Lập dàn ý trước khi viết'), [
          { t: 'table', head: [L('Paragraph', 'Đoạn'), L('Tool', 'Công cụ'), L('Example', 'Ví dụ')], rows: [
            [L('1. What and where', '1. Cái gì, ở đâu'), L('Je vais vous présenter… · ce + noun', 'Je vais vous présenter… · ce + danh từ'), 'Je vais vous présenter le comté. Ce fromage vient du Jura.'],
            [L('2. Two points', '2. Hai điểm'), 'en ce qui concerne… · non seulement… mais aussi', 'En ce qui concerne son goût, il change avec les saisons.'],
            [L('3. Conclusion', '3. Kết luận'), 'ainsi… · quant à moi…', 'Ainsi, … Quant à moi, …']] },
        ]),
        { id: 'w39d04-w1', kind: 'write', skill: 'writing',
          prompt: L('Write a connected text (90–120 words) about a « joyau » of France or of your country — a place, a dish or a tradition — in three paragraphs. Use en ce qui concerne or quant à, non seulement… mais aussi, ainsi, and at least two reprises (a pronoun, ce + noun, celui).', 'Viết một văn bản mạch lạc (90–120 từ) về một « viên ngọc » của Pháp hoặc của nước bạn — một nơi, một món ăn hay một truyền thống — trong ba đoạn. Dùng en ce qui concerne hoặc quant à, non seulement… mais aussi, ainsi, và ít nhất hai phép thế (đại từ, ce + danh từ, celui).'),
          model: 'Je vais vous présenter un joyau de mon pays : la baie d’Halong, au Viêt Nam. Ce lieu est célèbre dans le monde entier.\n\nEn ce qui concerne le paysage, il est unique : près de deux mille îles sortent de la mer. Non seulement la baie est belle, mais elle est aussi très calme le matin. Quant aux touristes, ils peuvent y passer la nuit, au milieu des îles.\n\nAinsi, c’est un des grands joyaux du Viêt Nam. Quant à moi, je la préfère en hiver, quand il y a moins de monde.',
          hints: [{ re: "(?<![a-zà-ÿœ])(en ce qui concerne|quant (à|au|aux))(?![a-zà-ÿœ])", label: L('A topic opener.', 'Một từ mở chủ đề.'), miss: L('Open a topic with en ce qui concerne or quant à.', 'Mở một chủ đề với en ce qui concerne hoặc quant à.') },
            { re: "(?<![a-zà-ÿœ])non seulement(?![a-zà-ÿœ])", label: L('non seulement… mais aussi', 'non seulement… mais aussi'), miss: L('Add a point with non seulement… mais aussi.', 'Thêm một ý với non seulement… mais aussi.') },
            { re: "(?<![a-zà-ÿœ])ainsi(?![a-zà-ÿœ])", label: L('A conclusion with ainsi.', 'Kết luận với ainsi.'), miss: L('Conclude with Ainsi, …', 'Kết luận với Ainsi, …') }],
          checklist: [L('Three paragraphs: what and where, two points, conclusion.', 'Ba đoạn: cái gì và ở đâu, hai điểm, kết luận.'), L('The main noun appears only once or twice.', 'Danh từ chính chỉ xuất hiện một hoặc hai lần.'), L('90–120 words.', '90–120 từ.')] },
      ],
    },
    {
      id: 'w39d04-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 6, 60: 8 }, outcomes: ['o-connect-text'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        mcq('w39d04-c1', 'grammar', 'cohesion', L('… aux enfants, ils peuvent entrer gratuitement le dimanche.', '… trẻ em, các em có thể vào cửa miễn phí ngày chủ nhật.'), ['Ainsi', 'Quant', 'Non seulement'], 1, L('quant aux enfants = as for the children.', 'quant aux enfants = còn trẻ em.')),
        mcq('w39d04-c2', 'grammar', 'cohesion', L('Non seulement le Mont est beau, … il est aussi très ancien.', 'Mont không chỉ đẹp, … còn có từ rất lâu đời.'), ['mais', 'donc', 'car'], 0, L('non seulement… mais aussi.', 'non seulement… mais aussi.')),
        text('w39d04-c3', 'vocabulary', 'culture', L('Complete: le gratin ___ (from the Dauphiné)', 'Hoàn thành: le gratin ___ (của vùng Dauphiné)'), ['dauphinois'], L('le Dauphiné → dauphinois.', 'le Dauphiné → dauphinois.'), { frame: 'le gratin ___' }),
        dictation('w39d04-c-dict1', 'Quant au fromage, il n’y en a pas.', L('quant‿au [kɑ̃.to]; il n’y en a pas [il.njɑ̃.na.pa].', 'quant‿au [kɑ̃.to]; il n’y en a pas [il.njɑ̃.na.pa].')),
      ],
    },
  ],
};

day.provenance.created = '2026-12-01';

day.provenance.created = '2026-12-01';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-12-01', by: 'Claude (AI acting as French teacher) + automated QA', notes: "Connected writing: en ce qui concerne, quant à, non seulement… mais aussi, ainsi, and la reprise (pronoun, ce + noun, celui), through Linh and Bastien's Thursday video (13 h Lyon / 18 h Hanoi) and his rewritten « Le gratin dauphinois ». Culture: the Dauphiné (French in 1349; the title Dauphin), the gratin without cheese, Boileau (1674). Review: the writing model, which asked for three paragraphs but was one, split into three; « des milliers d'îles » → près de deux mille; a non-sequitur ainsi fixed; visiteurs and an untaught légende / créé sentence removed; région → province; « every French pupil knows » and « not an insult » softened; the Vietnamese « cổ » for a dish → lâu đời." };

module.exports = day;
