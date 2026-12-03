// Week 8 · Day 3 — Quantities: un kilo de, beaucoup de; reading a recipe and a flyer. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-kilo', fr: 'kilo', pos: 'noun', gender: 'm', article: 'le', plural: 'kilos', ipa: 'ki.lo', en: 'kilo', vi: 'cân, ki-lô-gam',
    ex: { fr: 'Un kilo de pommes, s’il vous plaît.', en: 'A kilo of apples, please.', vi: 'Làm ơn cho một cân táo.' }, note: L('Short for kilogramme.', 'Viết tắt của kilogramme.') },
  { id: 'v-gramme', fr: 'gramme', pos: 'noun', gender: 'm', article: 'le', plural: 'grammes', ipa: 'ɡʁam', en: 'gram', vi: 'gam',
    ex: { fr: '200 grammes de fromage.', en: '200 grams of cheese.', vi: '200 gam phô mai.' }, note: L('Written g: 200 g.', 'Viết tắt là g: 200 g.') },
  { id: 'v-litre', fr: 'litre', pos: 'noun', gender: 'm', article: 'le', plural: 'litres', ipa: 'litʁ', en: 'litre', vi: 'lít',
    ex: { fr: 'Un litre de lait.', en: 'A litre of milk.', vi: 'Một lít sữa.' }, note: L('un demi-litre = half a litre.', 'un demi-litre = nửa lít.') },
  { id: 'v-paquet', fr: 'paquet', pos: 'noun', gender: 'm', article: 'le', plural: 'paquets', ipa: 'pa.kɛ', en: 'packet, pack', vi: 'gói',
    ex: { fr: 'Un paquet de riz.', en: 'A packet of rice.', vi: 'Một gói gạo.' }, note: null },
  { id: 'v-morceau', fr: 'morceau', pos: 'noun', gender: 'm', article: 'le', plural: 'morceaux', ipa: 'mɔʁ.so', en: 'piece', vi: 'miếng, mẩu',
    ex: { fr: 'Un morceau de pain et un morceau de fromage.', en: 'A piece of bread and a piece of cheese.', vi: 'Một mẩu bánh mì và một miếng phô mai.' }, note: L('Plural: morceaux.', 'Số nhiều: morceaux.') },
  { id: 'v-unpeude', fr: 'un peu de', pos: 'expression', ipa: 'ɛ̃ pø də', en: 'a little (of), a bit of', vi: 'một ít, một chút',
    ex: { fr: 'Un peu de sucre ?', en: 'A little sugar?', vi: 'Thêm một chút đường nhé?' }, note: L('You know un peu (a little).', 'Bạn đã biết un peu (một chút).') },
  { id: 'v-assez', fr: 'assez', pos: 'adverb', ipa: 'a.se', en: 'enough; quite', vi: 'đủ; khá',
    ex: { fr: 'Il y a assez de pain pour ce soir.', en: 'There’s enough bread for tonight.', vi: 'Có đủ bánh mì cho tối nay.' }, note: L('assez de + noun = enough.', 'assez de + danh từ = đủ.') },
  { id: 'v-trop', fr: 'trop', pos: 'adverb', ipa: 'tʁo', en: 'too; too much, too many', vi: 'quá; quá nhiều',
    ex: { fr: 'Il y a trop de sel !', en: 'There’s too much salt!', vi: 'Nhiều muối quá!' }, note: L('trop de + noun = too much / too many.', 'trop de + danh từ = quá nhiều.') },
];

const day = {
  ...meta(8, 3, 'a1', L('How much? Reading a recipe', 'Bao nhiêu? Đọc một công thức nấu ăn')),
  prerequisites: ['fr-a1-w08-d02'],
  outcomes: [
    { id: 'o-quantity-de', ...L('Use a quantity + de: un kilo de pommes, beaucoup de pain.', 'Dùng lượng từ + de: un kilo de pommes, beaucoup de pain.') },
    { id: 'o-read-recipe', ...L('Understand a simple recipe and a shop flyer.', 'Hiểu một công thức nấu ăn đơn giản và một tờ quảng cáo cửa hàng.') },
    { id: 'o-calc-price', ...L('Work out prices and quantities from a text.', 'Tính giá và số lượng từ một bài đọc.') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w08d03-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 6, 60: 8 }, outcomes: ['o-quantity-de'],
      title: L('New words: quantities', 'Từ mới: lượng từ'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w08d03-v-match', 'vocabulary', 'quantities', L('Match each word with its meaning.', 'Nối mỗi từ với nghĩa của nó.'),
          [['un kilo', L('a kilo', 'một cân')], ['un litre', L('a litre', 'một lít')], ['un paquet', L('a packet', 'một gói')],
           ['un morceau', L('a piece', 'một miếng')], ['assez', L('enough', 'đủ')], ['trop', L('too much', 'quá nhiều')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w08d03-v-e1', 'vocabulary', 'quantities', L('What do you buy by the litre?', 'Bạn mua thứ gì theo lít?'), ['du lait', 'du pain', 'des pommes'], 0, L('un litre de lait.', 'un litre de lait.')),
      ],
    },
    {
      id: 'w08d03-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 10, 60: 13 }, outcomes: ['o-quantity-de'],
      title: L('Grammar: quantity + de', 'Ngữ pháp: lượng từ + de'),
      grammarTopic: { id: 'g-quantities', level: 'a1', title: L('Quantities: un kilo de, beaucoup de, un peu de, assez de, trop de', 'Lượng từ: un kilo de, beaucoup de, un peu de, assez de, trop de') },
      steps: [
        info('w08d03-g-i1', L('After a quantity: just de', 'Sau lượng từ: chỉ dùng de'), [
          { t: 'objective', text: L('By the end of this lesson you can ask for exact amounts and understand them in a recipe.', 'Cuối bài, bạn có thể yêu cầu số lượng chính xác và hiểu chúng trong công thức nấu ăn.') },
          { t: 'p', text: L('After a word of quantity, use de (d’ before a vowel) with no article — du, de la and des disappear.', 'Sau một từ chỉ lượng, dùng de (d’ trước nguyên âm) mà không có mạo từ — du, de la và des biến mất.') },
          { t: 'table', head: [L('Without a quantity', 'Không có lượng từ'), L('With a quantity', 'Có lượng từ')], rows: [
            ['du fromage', '200 grammes de fromage'], ['des pommes', 'un kilo de pommes'], ['de l’eau', 'une bouteille d’eau'],
            ['du pain', 'un morceau de pain'], ['du sucre', 'un peu de sucre'], ['des amis', 'beaucoup d’amis']] },
          { t: 'tip', text: L('beaucoup de, un peu de, assez de, trop de work the same way: beaucoup de légumes, trop de sel.', 'beaucoup de, un peu de, assez de, trop de cũng vậy: beaucoup de légumes, trop de sel.') },
        ]),
        info('w08d03-g-i2', L('Common mistakes', 'Lỗi thường gặp'), [
          { t: 'mistakes', rows: [
            ['un kilo des pommes', 'un kilo de pommes', L('No article after a quantity.', 'Không có mạo từ sau lượng từ.')],
            ['beaucoup des amis', 'beaucoup d’amis', L('beaucoup de → d’ before a vowel.', 'beaucoup de → d’ trước nguyên âm.')],
            ['un peu du sucre', 'un peu de sucre', L('un peu de, not un peu du.', 'un peu de, không phải un peu du.')],
            ['une bouteille de l’eau', 'une bouteille d’eau', L('d’eau, no l’.', 'd’eau, không có l’.')]] },
          { t: 'compare', text: L('Vietnamese also puts the measure word before the noun (một cân táo, một gói gạo); French adds de between them: un kilo de pommes.', 'Tiếng Việt cũng đặt lượng từ trước danh từ (một cân táo, một gói gạo); tiếng Pháp thêm de ở giữa: un kilo de pommes.') },
        ]),
        mcq('w08d03-g-e1', 'grammar', 'quantities', L('Un kilo … tomates, s’il vous plaît.', 'Un kilo … tomates, s’il vous plaît.'), ['des', 'de', 'du'], 1, L('After a quantity: de.', 'Sau lượng từ: de.')),
        mcq('w08d03-g-e2', 'grammar', 'quantities', L('Une bouteille … eau.', 'Une bouteille … eau.'), ['de l’', 'de', 'd’'], 2, L('d’ before a vowel: une bouteille d’eau.', 'd’ trước nguyên âm: une bouteille d’eau.')),
        text('w08d03-g-e3', 'grammar', 'quantities', L('Complete: un paquet ___ riz', 'Hoàn thành: un paquet ___ riz'), ['de'], L('un paquet de riz.', 'un paquet de riz.'), { frame: 'un paquet ___ riz' }),
        text('w08d03-g-e4', 'grammar', 'quantities', L('Complete: Il a beaucoup ___ amis.', 'Hoàn thành: Il a beaucoup ___ amis.'), ['d’'], L('beaucoup d’amis.', 'beaucoup d’amis.'), { frame: 'Il a beaucoup ___ amis.' }),
        mcq('w08d03-g-e5', 'grammar', 'quantities', L('Choose the correct phrase.', 'Chọn cụm từ đúng.'), ['un peu du lait', 'un peu de lait'], 1, L('un peu de lait.', 'un peu de lait.')),
        text('w08d03-g-e6', 'grammar', 'quantities', L('Translate: “a piece of cheese”', 'Dịch: “một miếng phô mai”'), ['un morceau de fromage'], L('un morceau de fromage.', 'un morceau de fromage.')),
        text('w08d03-g-e7', 'grammar', 'quantities', L('Translate: “There’s too much sugar!”', 'Dịch: “Nhiều đường quá!”'), ['Il y a trop de sucre !', 'Il y a trop de sucre', 'C’est trop sucré !'], L('trop de sucre.', 'trop de sucre.')),
        order('w08d03-g-e8', 'grammar', 'quantities', L('Put the words in order: “200 grams of cheese, please.”', 'Sắp xếp các từ: “Làm ơn cho 200 gam phô mai.”'),
          ['Deux', 'cents', 'grammes', 'de', 'fromage', 's’il', 'vous', 'plaît'], L('Deux cents grammes de fromage, s’il vous plaît.', 'Deux cents grammes de fromage, s’il vous plaît.'), ['fromage', 'plaît', 'de', 'Deux', 'vous', 'grammes', 's’il', 'cents'], { alts: [['S’il', 'vous', 'plaît', 'deux', 'cents', 'grammes', 'de', 'fromage']] }),
      ],
    },
    {
      id: 'w08d03-read', type: 'reading', skill: 'reading', minutes: { 45: 17, 60: 22 }, outcomes: ['o-read-recipe', 'o-calc-price'],
      title: L('Reading: a recipe and a flyer', 'Đọc: một công thức và một tờ quảng cáo'),
      steps: [
        info('w08d03-r-i1', L('Reading strategy: lists and numbers', 'Chiến lược đọc: danh sách và con số'), [
          { t: 'p', text: L('Recipes and flyers are mostly lists: a quantity, de, a product. Find the number first, then the unit (g, kilo, litre), then the product.', 'Công thức và tờ quảng cáo phần lớn là danh sách: một lượng, de, một sản phẩm. Tìm con số trước, rồi đơn vị (g, kilo, litre), rồi sản phẩm.') },
          { t: 'tip', text: L('French recipes often give instructions with the infinitive: Mélanger, Ajouter, Cuire. Read them as “mix”, “add”, “cook”.', 'Công thức nấu ăn tiếng Pháp thường dùng động từ nguyên mẫu để hướng dẫn: Mélanger, Ajouter, Cuire. Hãy hiểu là “trộn”, “thêm”, “nấu”.') },
        ]),
        { id: 'w08d03-r-t1', kind: 'reading', heading: L('Les crêpes de Léa (pour 4 personnes)', 'Les crêpes de Léa (pour 4 personnes)'), words: 55, origin: 'original',
          paras: [
            'Ingrédients : 250 grammes de {{farine|a-farine}}, 4 {{œufs|a-oeufs}}, un demi-litre de lait, 50 grammes de {{beurre|a-beurre}}, un peu de sucre et une {{pincée de sel|a-sel}}.',
            '1. {{Mélanger|a-melanger}} la farine, le sucre et le sel. 2. {{Ajouter|a-ajouter}} les œufs, puis le lait. 3. Cuire les crêpes dans une {{poêle|a-poele}} chaude.',
            'Bon appétit ! En France, on mange des crêpes pour la {{Chandeleur|a-chandeleur}}, le 2 février.'],
          annotations: {
            'a-farine': { fr: 'la farine', en: 'flour', vi: 'bột mì', note: null },
            'a-oeufs': { fr: 'un œuf, des œufs', en: 'an egg, eggs', vi: 'một quả trứng, những quả trứng', note: L('un œuf [œf], but des œufs [ø]: the f is silent in the plural.', 'un œuf [œf], nhưng des œufs [ø]: chữ f không đọc ở số nhiều.') },
            'a-beurre': { fr: 'le beurre', en: 'butter', vi: 'bơ', note: null },
            'a-sel': { fr: 'une pincée de sel', en: 'a pinch of salt', vi: 'một nhúm muối', note: null },
            'a-melanger': { fr: 'mélanger', en: 'to mix', vi: 'trộn', note: null },
            'a-ajouter': { fr: 'ajouter', en: 'to add', vi: 'thêm vào', note: L('puis = then.', 'puis = rồi, sau đó.') },
            'a-poele': { fr: 'une poêle (chaude)', en: 'a (hot) frying pan', vi: 'chảo (nóng)', note: L('Cuire = to cook (an irregular verb).', 'Cuire = nấu, chiên (động từ bất quy tắc).') },
            'a-chandeleur': { fr: 'la Chandeleur', en: 'Candlemas, the French “crêpe day”', vi: 'lễ Nến, “ngày bánh crêpe” ở Pháp', note: null } } },
        mcq('w08d03-r-q1', 'reading', 'quantities', L('How much flour do you need?', 'Cần bao nhiêu bột mì?'), ['50 g', '250 g', '500 g'], 1, L('250 grammes de farine.', '250 grammes de farine.')),
        mcq('w08d03-r-q2', 'reading', 'quantities', L('How much milk?', 'Bao nhiêu sữa?'), ['Half a litre', 'One litre', 'A little'], 0, L('un demi-litre de lait.', 'un demi-litre de lait.'), { optionsVi: ['Nửa lít', 'Một lít', 'Một chút'] }),
        mcq('w08d03-r-q3', 'reading', 'dates', L('When do French people traditionally eat crêpes?', 'Theo truyền thống, người Pháp ăn bánh crêpe vào khi nào?'), ['On 14 July', 'On 25 December', 'On 2 February, for la Chandeleur'], 2, L('pour la Chandeleur, le 2 février.', 'pour la Chandeleur, le 2 février.'), { optionsVi: ['Ngày 14 tháng 7', 'Ngày 25 tháng 12', 'Ngày 2 tháng 2, lễ Chandeleur'] }),
        { id: 'w08d03-r-t2', kind: 'reading', heading: L('Supermarché : les promotions de la semaine', 'Supermarché : les promotions de la semaine'), words: 25, origin: 'original',
          paras: [
            'Pommes : 1,99 € le kilo.',
            'Riz : 2,50 € le paquet d’un kilo.',
            'Eau minérale : 3 € les six bouteilles.',
            'Fromage (comté) : 4,50 € les 200 grammes.',
            'Café : deux paquets achetés, le troisième {{offert|a-offert}} !'],
          annotations: {
            'a-offert': { fr: 'offert / offerte', en: 'free (given as a gift)', vi: 'tặng kèm, miễn phí', note: L('deux paquets achetés = two packets bought.', 'deux paquets achetés = mua hai gói.') } } },
        mcq('w08d03-r-q4', 'reading', 'numbers', L('How much do 2 kilos of apples cost?', '2 cân táo giá bao nhiêu?'), ['1,99 €', '3,98 €', '2,50 €'], 1, L('1,99 € le kilo × 2 = 3,98 €.', '1,99 € một cân × 2 = 3,98 €.')),
        mcq('w08d03-r-q5', 'reading', 'quantities', L('How much water do you get for 3 €?', 'Với 3 €, bạn được bao nhiêu nước?'), ['One bottle', 'Six bottles', 'Three bottles'], 1, L('3 € les six bouteilles.', '3 € les six bouteilles.'), { optionsVi: ['Một chai', 'Sáu chai', 'Ba chai'] }),
        mcq('w08d03-r-q6', 'reading', 'quantities', L('What is the coffee offer?', 'Ưu đãi cà phê là gì?'), ['Buy two packets, get the third free', 'Half price', 'One free packet for everyone'], 0,
          L('deux paquets achetés, le troisième offert.', 'deux paquets achetés, le troisième offert.'), { optionsVi: ['Mua hai gói, tặng gói thứ ba', 'Giảm nửa giá', 'Mỗi người được một gói miễn phí'] }),
      ],
    },
    {
      id: 'w08d03-produce', type: 'production', skill: 'writing', minutes: { 45: 6, 60: 8 }, outcomes: ['o-quantity-de'],
      title: L('Writing and speaking: your shopping list', 'Viết và nói: danh sách đi chợ của bạn'),
      steps: [
        { id: 'w08d03-w1', kind: 'write', skill: 'writing',
          prompt: L('You are making Léa’s crêpes for 8 people. Write the shopping list with quantities (at least four items).', 'Bạn làm bánh crêpe của Léa cho 8 người. Viết danh sách đi chợ có số lượng (ít nhất bốn món).'),
          model: '500 grammes de farine, 8 œufs, un litre de lait, 100 grammes de beurre, un paquet de sucre.',
          hints: [
            { re: "\\b(grammes?|kilos?|litres?|paquets?|morceaux?|bouteilles?|g) d(e|['’])", label: L('A quantity + de.', 'Đã có lượng từ + de.'), miss: L('Write a quantity + de: 500 grammes de farine…', 'Viết lượng từ + de: 500 grammes de farine…') }],
          checklist: [L('No du / de la / des after a quantity.', 'Không dùng du / de la / des sau lượng từ.'), L('d’ before a vowel: une bouteille d’eau.', 'd’ trước nguyên âm: une bouteille d’eau.'), L('Double everything for 8 people!', 'Nhân đôi mọi thứ cho 8 người!')] },
        { id: 'w08d03-s1', kind: 'speak', skill: 'speaking', optional45: true,
          prompt: L('At the cheese counter, ask for 300 grams of cheese.', 'Ở quầy phô mai, hỏi mua 300 gam phô mai.'),
          question: 'Bonjour ! Et pour vous ?', reference: 'Bonjour ! Trois cents grammes de comté, s’il vous plaît.' },
      ],
    },
    {
      id: 'w08d03-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 5, 60: 8 }, outcomes: ['o-quantity-de'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        match('w08d03-c1', 'grammar', 'quantities', L('Match each quantity with a product.', 'Nối mỗi lượng từ với một sản phẩm.'),
          [['un litre', L('de lait', 'de lait')], ['un paquet', L('de riz', 'de riz')], ['une bouteille', L('d’eau', 'd’eau')], ['un morceau', L('de pain', 'de pain')]],
          L('Quantity + de / d’ + noun.', 'Lượng từ + de / d’ + danh từ.')),
        mcq('w08d03-c2', 'grammar', 'quantities', L('Il y a assez … pain ?', 'Il y a assez … pain ?'), ['du', 'de', 'le'], 1, L('assez de.', 'assez de.')),
        mcq('w08d03-c3', 'vocabulary', 'numbers', L('Review from day 2: 3,20 € is…', 'Ôn ngày 2: 3,20 € là…'), ['trois euros vingt', 'trente-deux euros', 'trois euros deux'], 0, L('trois euros vingt.', 'trois euros vingt.')),
      ],
    },
  ],
};

day.provenance.created = '2026-11-30';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-11-30', by: 'Claude (AI acting as French teacher) + automated QA', notes: "Eggs and butter appeared in the recipe before being taught; annotated. Reading word counts corrected (64 → 55, 40 → 25). Checked: quantity + de with no article; la Chandeleur on 2 February." };

require('./_culture')(day);
module.exports = day;
