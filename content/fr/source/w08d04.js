// Week 8 · Day 4 — Choosing the article for food; acheter; writing about meals. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-repas', fr: 'repas', pos: 'noun', gender: 'm', article: 'le', plural: 'repas', ipa: 'ʁə.pa', en: 'meal', vi: 'bữa ăn',
    ex: { fr: 'Le dîner est le repas du soir.', en: 'Dinner is the evening meal.', vi: 'Bữa tối là bữa ăn buổi tối.' }, note: L('Same form in the plural.', 'Số nhiều giữ nguyên.') },
  { id: 'v-petitdejeuner', fr: 'petit-déjeuner', pos: 'noun', gender: 'm', article: 'le', plural: 'petits-déjeuners', ipa: 'pə.ti.de.ʒœ.ne', en: 'breakfast', vi: 'bữa sáng',
    ex: { fr: 'Au petit-déjeuner, je bois du thé.', en: 'At breakfast, I drink tea.', vi: 'Vào bữa sáng, tôi uống trà.' }, note: L('Also written petit déjeuner (no hyphen).', 'Cũng viết là petit déjeuner (không có gạch nối).') },
  { id: 'v-acheter', fr: 'acheter', pos: 'verb', ipa: 'aʃ.te', en: 'to buy', vi: 'mua',
    ex: { fr: 'J’achète du pain à la boulangerie.', en: 'I buy bread at the bakery.', vi: 'Tôi mua bánh mì ở tiệm bánh.' },
    conj: L('j’achète, tu achètes, il/elle/on achète, nous achetons, vous achetez, ils/elles achètent', 'j’achète, tu achètes, il/elle/on achète, nous achetons, vous achetez, ils/elles achètent'),
    note: L('è when the ending is silent (j’achète); e with nous and vous (achetons, achetez).', 'Có è khi đuôi không đọc (j’achète); e với nous và vous (achetons, achetez).') },
  { id: 'v-oeuf', fr: 'œuf', pos: 'noun', gender: 'm', article: 'l’', plural: 'œufs', ipa: 'œf', en: 'egg', vi: 'quả trứng',
    ex: { fr: 'Je mange deux œufs le matin.', en: 'I eat two eggs in the morning.', vi: 'Buổi sáng tôi ăn hai quả trứng.' }, note: L('un œuf [œf], des œufs [ø]: the f is silent in the plural.', 'un œuf [œf], des œufs [ø]: chữ f không đọc ở số nhiều.') },
  { id: 'v-beurre', fr: 'beurre', pos: 'noun', gender: 'm', article: 'le', plural: 'beurres', ipa: 'bœʁ', en: 'butter', vi: 'bơ',
    ex: { fr: 'Du pain avec du beurre.', en: 'Bread with butter.', vi: 'Bánh mì phết bơ.' }, note: null },
  { id: 'v-confiture', fr: 'confiture', pos: 'noun', gender: 'f', article: 'la', plural: 'confitures', ipa: 'kɔ̃.fi.tyʁ', en: 'jam', vi: 'mứt',
    ex: { fr: 'Un pot de confiture d’abricots.', en: 'A jar of apricot jam.', vi: 'Một hũ mứt mơ.' }, note: null },
  { id: 'v-jus', fr: 'jus', pos: 'noun', gender: 'm', article: 'le', plural: 'jus', ipa: 'ʒy', en: 'juice', vi: 'nước ép',
    ex: { fr: 'Un jus d’orange, s’il vous plaît.', en: 'An orange juice, please.', vi: 'Làm ơn cho một ly nước cam.' }, note: L('The s is silent. un jus d’orange = an orange juice.', 'Chữ s không đọc. un jus d’orange = một ly nước cam.') },
  { id: 'v-soupe', fr: 'soupe', pos: 'noun', gender: 'f', article: 'la', plural: 'soupes', ipa: 'sup', en: 'soup', vi: 'súp, canh',
    ex: { fr: 'Le phở est une soupe vietnamienne.', en: 'Pho is a Vietnamese soup.', vi: 'Phở là một món nước của Việt Nam.' }, note: null },
];

const day = {
  ...meta(8, 4, 'a1', L('Meals: le, un, du or de?', 'Bữa ăn: le, un, du hay de?')),
  prerequisites: ['fr-a1-w08-d03'],
  outcomes: [
    { id: 'o-choose-article', ...L('Choose between le, un, du and de for food in any sentence.', 'Chọn giữa le, un, du và de cho đồ ăn trong mọi câu.') },
    { id: 'o-acheter', ...L('Conjugate acheter (j’achète, nous achetons).', 'Chia động từ acheter (j’achète, nous achetons).') },
    { id: 'o-meals-text', ...L('Write a short text about the meals in your country or family.', 'Viết một đoạn ngắn về các bữa ăn ở đất nước hoặc gia đình bạn.') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w08d04-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 6, 60: 8 }, outcomes: ['o-meals-text'],
      title: L('New words: breakfast and meals', 'Từ mới: bữa sáng và các bữa ăn'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w08d04-v-match', 'vocabulary', 'food', L('Match each word with its meaning.', 'Nối mỗi từ với nghĩa của nó.'),
          [['le repas', L('the meal', 'bữa ăn')], ['le petit-déjeuner', L('breakfast', 'bữa sáng')], ['l’œuf', L('the egg', 'quả trứng')],
           ['le beurre', L('butter', 'bơ')], ['la confiture', L('jam', 'mứt')], ['le jus', L('juice', 'nước ép')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w08d04-v-e1', 'vocabulary', 'food', L('Which is the first meal of the day?', 'Bữa nào là bữa đầu tiên trong ngày?'), ['le dîner', 'le déjeuner', 'le petit-déjeuner'], 2, L('le petit-déjeuner — breakfast.', 'le petit-déjeuner — bữa sáng.')),
      ],
    },
    {
      id: 'w08d04-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 12, 60: 15 }, outcomes: ['o-choose-article', 'o-acheter'],
      title: L('Grammar: which article for food?', 'Ngữ pháp: dùng mạo từ nào cho đồ ăn?'),
      grammarTopic: { id: 'g-articles-food', level: 'a1', title: L('Choosing articles: le / un / du / de; acheter', 'Chọn mạo từ: le / un / du / de; acheter') },
      steps: [
        info('w08d04-g-i1', L('Five questions to choose the article', 'Năm câu hỏi để chọn mạo từ'), [
          { t: 'objective', text: L('By the end of this lesson you can choose the right article for food and describe your meals.', 'Cuối bài, bạn có thể chọn đúng mạo từ cho đồ ăn và miêu tả các bữa ăn của mình.') },
          { t: 'table', head: [L('Situation', 'Tình huống'), L('Article', 'Mạo từ'), L('Example', 'Ví dụ')], rows: [
            [L('Liking, hating, in general', 'Thích, ghét, nói chung'), 'le / la / les', 'J’adore le fromage. Le café est bon.'],
            [L('One or more you can count', 'Một hoặc nhiều thứ đếm được'), 'un / une / des', 'un œuf, une pomme, des œufs'],
            [L('An amount you don’t count', 'Một lượng không đếm'), 'du / de la / de l’', 'du beurre, de la confiture, de l’eau'],
            [L('After a negative verb', 'Sau động từ phủ định'), 'de / d’', 'Je ne mange pas de beurre.'],
            [L('After a quantity', 'Sau lượng từ'), 'de / d’', 'un pot de confiture, beaucoup d’œufs']] },
          { t: 'tip', text: L('Ask yourself: Am I talking about it in general? Can I count it? Is the verb negative? Is there a quantity?', 'Hãy tự hỏi: Mình nói về nó một cách chung chung? Có đếm được không? Động từ có phủ định không? Có lượng từ không?') },
        ]),
        info('w08d04-g-i2', L('acheter: è or e?', 'acheter: è hay e?'), [
          { t: 'conj', verb: 'acheter', rows: [
            ['j’achète', 'ʒa.ʃɛt', L('I buy', 'tôi mua')], ['tu achètes', 'ty a.ʃɛt', L('you buy', 'bạn mua')], ['il / elle / on achète', 'i.l‿a.ʃɛt', L('he / she buys', 'anh ấy / cô ấy mua')],
            ['nous achetons', 'nu.z‿aʃ.tɔ̃', L('we buy', 'chúng tôi mua')], ['vous achetez', 'vu.z‿aʃ.te', L('you buy', 'các bạn mua')], ['ils / elles achètent', 'il.z‿a.ʃɛt', L('they buy', 'họ mua')]] },
          { t: 'p', text: L('The endings are regular (-e, -es, -e, -ons, -ez, -ent). Only the accent changes: è [ɛ] when the ending is silent, plain e (often silent) with nous and vous.', 'Đuôi động từ có quy tắc (-e, -es, -e, -ons, -ez, -ent). Chỉ dấu thay đổi: è [ɛ] khi đuôi không đọc, e không dấu (thường không đọc) với nous và vous.') },
          { t: 'mistakes', rows: [
            ['J’aime du fromage.', 'J’aime le fromage.', L('Liking in general: le.', 'Thích nói chung: le.')],
            ['Je mange le pain le matin.', 'Je mange du pain le matin.', L('An amount: du.', 'Một lượng: du.')],
            ['Nous achètons du lait.', 'Nous achetons du lait.', L('No accent with nous.', 'Không có dấu với nous.')],
            ['J’achete des œufs.', 'J’achète des œufs.', L('è with je.', 'è với je.')]] },
        ]),
        mcq('w08d04-g-e1', 'grammar', 'partitive', L('J’adore … chocolat !', 'J’adore … chocolat !'), ['du', 'le', 'un'], 1, L('Liking in general: le chocolat.', 'Thích nói chung: le chocolat.')),
        mcq('w08d04-g-e2', 'grammar', 'partitive', L('Le matin, je mange … pain avec … beurre.', 'Le matin, je mange … pain avec … beurre.'), ['le / le', 'un / un', 'du / du'], 2, L('Amounts: du pain, du beurre.', 'Một lượng: du pain, du beurre.')),
        mcq('w08d04-g-e3', 'grammar', 'partitive', L('Je voudrais … œuf, s’il vous plaît.', 'Je voudrais … œuf, s’il vous plaît.'), ['un', 'de l’', 'l’'], 0, L('One egg, countable: un œuf.', 'Một quả trứng, đếm được: un œuf.')),
        mcq('w08d04-g-e4', 'grammar', 'partitive', L('Je ne mange pas … confiture.', 'Je ne mange pas … confiture.'), ['la', 'de la', 'de'], 2, L('After a negative: de.', 'Sau phủ định: de.')),
        mcq('w08d04-g-e5', 'grammar', 'quantities', L('Un pot … confiture.', 'Un pot … confiture.'), ['de', 'de la', 'la'], 0, L('After a quantity: de.', 'Sau lượng từ: de.')),
        text('w08d04-g-e6', 'grammar', 'er-verbs', L('Complete with acheter: J’___ du lait.', 'Hoàn thành với acheter: J’___ du lait.'), ['achète'], L('j’achète — with è.', 'j’achète — có è.'), { frame: 'J’___ du lait.' }),
        text('w08d04-g-e7', 'grammar', 'er-verbs', L('Complete with acheter: Nous ___ des pommes.', 'Hoàn thành với acheter: Nous ___ des pommes.'), ['achetons'], L('nous achetons — no accent.', 'nous achetons — không có dấu.'), { frame: 'Nous ___ des pommes.' }),
        text('w08d04-g-e8', 'grammar', 'partitive', L('Translate: “I like tea, but I drink coffee.”', 'Dịch: “Tôi thích trà, nhưng tôi uống cà phê.”'), ['J’aime le thé, mais je bois du café.', 'J’aime le thé mais je bois du café.', 'J’aime bien le thé, mais je bois du café.'], L('le thé (liking in general), du café (an amount).', 'le thé (thích nói chung), du café (một lượng).')),
        order('w08d04-g-e9', 'grammar', 'partitive', L('Put the words in order: “They buy eggs at the market.”', 'Sắp xếp các từ: “Họ mua trứng ở chợ.”'),
          ['Ils', 'achètent', 'des', 'œufs', 'au', 'marché'], L('Ils achètent des œufs au marché.', 'Ils achètent des œufs au marché.'), ['marché', 'œufs', 'Ils', 'au', 'des', 'achètent'], { alts: [['Au', 'marché', 'ils', 'achètent', 'des', 'œufs']] }),
      ],
    },
    {
      id: 'w08d04-read', type: 'reading', skill: 'reading', minutes: { 45: 6, 60: 8 }, outcomes: ['o-meals-text'],
      title: L('Reading: a model text', 'Đọc: một bài mẫu'),
      steps: [
        { id: 'w08d04-r-text', kind: 'reading', heading: L('Le petit-déjeuner, ici et là-bas, par Linh', 'Le petit-déjeuner, ici et là-bas, par Linh'), words: 76, origin: 'original',
          paras: [
            'En France, le petit-déjeuner est simple : du pain avec du beurre et de la confiture, ou des céréales, et un café ou un jus d’orange.',
            'Les Français ne mangent pas de soupe le matin ! Au Vietnam, on mange souvent un {{bol|a-bol}} de phở ou du {{riz gluant|a-xoi}}.',
            'Moi, à Lyon, j’achète une baguette à la boulangerie Garnier et je bois du thé vert. Mais le dimanche, je cuisine une soupe vietnamienne. J’adore le phở !'],
          annotations: {
            'a-bol': { fr: 'un bol', en: 'a bowl', vi: 'một cái bát, tô', note: null },
            'a-xoi': { fr: 'le riz gluant', en: 'sticky rice', vi: 'xôi', note: null } } },
        mcq('w08d04-r-q1', 'reading', 'food', L('What is a typical French breakfast, according to Linh?', 'Theo Linh, bữa sáng điển hình của Pháp là gì?'), ['Soup and rice', 'Bread, butter and jam with coffee or juice', 'Eggs and meat'], 1,
          L('du pain avec du beurre et de la confiture… un café ou un jus d’orange.', 'du pain avec du beurre et de la confiture… un café ou un jus d’orange.'), { optionsVi: ['Súp và cơm', 'Bánh mì, bơ và mứt với cà phê hoặc nước ép', 'Trứng và thịt'] }),
        mcq('w08d04-r-q2', 'reading', 'negation', L('What don’t French people eat in the morning?', 'Người Pháp không ăn gì vào buổi sáng?'), ['Bread', 'Cereal', 'Soup'], 2, L('Les Français ne mangent pas de soupe le matin !', 'Les Français ne mangent pas de soupe le matin !'), { optionsVi: ['Bánh mì', 'Ngũ cốc', 'Súp'] }),
        mcq('w08d04-r-q3', 'reading', 'partitive', L('Why does Linh write “le phở” in “J’adore le phở”?', 'Tại sao Linh viết “le phở” trong “J’adore le phở”?'), ['Liking in general takes le', 'phở is plural', 'It’s an amount'], 0, L('adorer + le: liking in general.', 'adorer + le: thích nói chung.'), { optionsVi: ['Thích nói chung dùng le', 'phở ở số nhiều', 'Đó là một lượng'] }),
      ],
    },
    {
      id: 'w08d04-write', type: 'production', skill: 'writing', minutes: { 45: 15, 60: 20 }, outcomes: ['o-meals-text', 'o-choose-article'],
      title: L('Writing: the meals in my family', 'Viết: các bữa ăn trong gia đình tôi'),
      steps: [
        info('w08d04-w-plan', L('Plan your text', 'Lên ý cho bài viết'), [
          { t: 'table', head: [L('Meal', 'Bữa'), L('Useful French', 'Tiếng Pháp hữu ích')], rows: [
            [L('Breakfast', 'Bữa sáng'), 'Au petit-déjeuner, je mange du / de la… Je bois du…'], [L('Lunch', 'Bữa trưa'), 'À midi, je mange…'],
            [L('Dinner', 'Bữa tối'), 'Le soir, nous mangeons… vers … heures.'], [L('Likes / dislikes', 'Thích / không thích'), 'J’adore le… Je n’aime pas la… Je ne mange pas de…']] },
          { t: 'tip', text: L('For each food, ask the five questions: in general? countable? an amount? negative? a quantity?', 'Với mỗi món, hãy tự hỏi năm câu: nói chung? đếm được? một lượng? phủ định? có lượng từ?') },
        ]),
        { id: 'w08d04-w1', kind: 'write', skill: 'writing',
          prompt: L('Write about the meals in your family or your country (about 60 words): what you eat and drink at each meal, and what you like or don’t eat.', 'Viết về các bữa ăn trong gia đình hoặc đất nước bạn (khoảng 60 từ): bạn ăn, uống gì vào mỗi bữa, và bạn thích gì hoặc không ăn gì.'),
          model: 'Dans ma famille, au petit-déjeuner, nous mangeons du riz ou une soupe, et nous buvons du thé. À midi, je mange à l’université : du poisson avec des légumes. Le soir, nous dînons vers sept heures. J’adore le poisson, mais je ne mange pas de fromage.',
          hints: [
            { re: "(?<![a-zà-ÿœ])(du |de la |de l['’] ?)[a-zà-ÿœ]", label: L('du / de la / de l’ for an amount.', 'Đã có du / de la / de l’ cho một lượng.'), miss: L('Use du, de la or de l’: du riz, de la soupe…', 'Dùng du, de la hoặc de l’: du riz, de la soupe…') },
            { re: "\\b(j[’']aime|j[’']adore|je déteste|nous aimons) (le|la|les|l[’'])", label: L('A like with le / la / les.', 'Đã có sở thích với le / la / les.'), miss: L('Say what you like with le / la / les: J’adore le poisson.', 'Nói bạn thích gì với le / la / les: J’adore le poisson.') },
            { re: "\\bpas d(e|['’])", label: L('pas de after a negative.', 'Đã có pas de sau phủ định.'), miss: L('Add something you don’t eat: je ne mange pas de…', 'Thêm thứ bạn không ăn: je ne mange pas de…') }],
          checklist: [L('le / la / les for likes; du / de la / de l’ for amounts; un / une for one item.', 'le / la / les cho sở thích; du / de la / de l’ cho một lượng; un / une cho một món.'),
            L('de after a negative verb and after a quantity.', 'de sau động từ phủ định và sau lượng từ.'), L('Verb endings: nous mangeons, nous buvons.', 'Đuôi động từ: nous mangeons, nous buvons.')] },
      ],
    },
    {
      id: 'w08d04-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 6, 60: 9 }, outcomes: ['o-choose-article'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        match('w08d04-c1', 'grammar', 'partitive', L('Match each sentence start with the right article.', 'Nối mỗi đầu câu với mạo từ đúng.'),
          [['J’aime…', L('le café', 'le café')], ['Je bois…', L('du café', 'du café')], ['Je ne bois pas…', L('de café', 'de café')], ['Une tasse…', L('de café', 'de café')]],
          L('le (in general), du (amount), de (negative, quantity).', 'le (nói chung), du (một lượng), de (phủ định, lượng từ).')),
        text('w08d04-c2', 'grammar', 'er-verbs', L('Complete with acheter: Ils ___ du pain.', 'Hoàn thành với acheter: Ils ___ du pain.'), ['achètent'], L('ils achètent — è.', 'ils achètent — è.'), { frame: 'Ils ___ du pain.' }),
        mcq('w08d04-c3', 'grammar', 'quantities', L('Review from day 3: beaucoup … légumes', 'Ôn ngày 3: beaucoup … légumes'), ['des', 'de', 'les'], 1, L('beaucoup de.', 'beaucoup de.')),
      ],
    },
  ],
};

day.provenance.created = '2026-11-30';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-11-30', by: 'Claude (AI acting as French teacher) + automated QA', notes: "No language corrections. Checked the five-question decision chart (le / un / du / de after negation / de after a quantity) and acheter (è when the ending is silent)." };

require('./_culture')(day);
module.exports = day;
