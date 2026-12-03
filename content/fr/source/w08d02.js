// Week 8 · Day 2 — At the market and the bakery; nasal or not; prices with cents. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-legume', fr: 'légume', pos: 'noun', gender: 'm', article: 'le', plural: 'légumes', ipa: 'le.ɡym', en: 'vegetable', vi: 'rau củ',
    ex: { fr: 'Paul mange beaucoup de légumes.', en: 'Paul eats lots of vegetables.', vi: 'Paul ăn rất nhiều rau củ.' }, note: L('Masculine, although it ends in -e.', 'Giống đực, dù kết thúc bằng -e.') },
  { id: 'v-fruit', fr: 'fruit', pos: 'noun', gender: 'm', article: 'le', plural: 'fruits', ipa: 'fʁɥi', en: 'fruit', vi: 'trái cây, hoa quả',
    ex: { fr: 'Le matin, je mange un fruit.', en: 'In the morning, I eat a piece of fruit.', vi: 'Buổi sáng, tôi ăn một quả trái cây.' }, note: L('Countable in French: un fruit, des fruits.', 'Trong tiếng Pháp là danh từ đếm được: un fruit, des fruits.') },
  { id: 'v-pomme', fr: 'pomme', pos: 'noun', gender: 'f', article: 'la', plural: 'pommes', ipa: 'pɔm', en: 'apple', vi: 'quả táo',
    ex: { fr: 'Un kilo de pommes, s’il vous plaît.', en: 'A kilo of apples, please.', vi: 'Làm ơn cho một cân táo.' }, note: L('Not nasal: pomme [pɔm].', 'Không phải âm mũi: pomme [pɔm].') },
  { id: 'v-tomate', fr: 'tomate', pos: 'noun', gender: 'f', article: 'la', plural: 'tomates', ipa: 'tɔ.mat', en: 'tomato', vi: 'cà chua',
    ex: { fr: 'Les tomates sont très bonnes en été.', en: 'Tomatoes are very good in summer.', vi: 'Cà chua rất ngon vào mùa hè.' }, note: null },
  { id: 'v-carotte', fr: 'carotte', pos: 'noun', gender: 'f', article: 'la', plural: 'carottes', ipa: 'ka.ʁɔt', en: 'carrot', vi: 'cà rốt',
    ex: { fr: 'Je voudrais des carottes.', en: 'I would like some carrots.', vi: 'Tôi muốn mua ít cà rốt.' }, note: null },
  { id: 'v-pommedeterre', fr: 'pomme de terre', pos: 'noun', gender: 'f', article: 'la', plural: 'pommes de terre', ipa: 'pɔm də tɛʁ', en: 'potato', vi: 'khoai tây',
    ex: { fr: 'Des pommes de terre avec du poisson.', en: 'Potatoes with fish.', vi: 'Khoai tây ăn với cá.' }, note: L('Literally “apple of the earth”. Only pomme takes the plural -s.', 'Nghĩa đen là “táo của đất”. Chỉ pomme thêm -s số nhiều.') },
  { id: 'v-banane', fr: 'banane', pos: 'noun', gender: 'f', article: 'la', plural: 'bananes', ipa: 'ba.nan', en: 'banana', vi: 'quả chuối',
    ex: { fr: 'Les bananes viennent de Martinique.', en: 'The bananas come from Martinique.', vi: 'Chuối này đến từ Martinique.' }, note: L('No nasal vowels: [ba.nan].', 'Không có nguyên âm mũi: [ba.nan].') },
  { id: 'v-oignon', fr: 'oignon', pos: 'noun', gender: 'm', article: 'l’', plural: 'oignons', ipa: 'ɔ.ɲɔ̃', en: 'onion', vi: 'hành tây',
    ex: { fr: 'Un oignon et deux tomates, s’il vous plaît.', en: 'One onion and two tomatoes, please.', vi: 'Làm ơn cho một củ hành tây và hai quả cà chua.' }, note: L('The i is silent: [ɔ.ɲɔ̃]. The 1990 spelling ognon is also correct.', 'Chữ i không đọc: [ɔ.ɲɔ̃]. Cách viết ognon (cải cách 1990) cũng đúng.') },
];

const day = {
  ...meta(8, 2, 'a1', L('At the market: listening and nasal sounds', 'Ở chợ: nghe và âm mũi')),
  prerequisites: ['fr-a1-w08-d01'],
  outcomes: [
    { id: 'o-market', ...L('Buy fruit, vegetables and bread with polite phrases.', 'Mua trái cây, rau củ và bánh mì với các câu lịch sự.') },
    { id: 'o-nasal-rule', ...L('Know when a vowel + n / m is nasal (pain) and when it isn’t (pomme).', 'Biết khi nào nguyên âm + n / m là âm mũi (pain) và khi nào không (pomme).') },
    { id: 'o-prices-cents', ...L('Understand prices with cents: trois euros vingt.', 'Hiểu giá có xu: trois euros vingt.') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w08d02-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 6, 60: 8 }, outcomes: ['o-market'],
      title: L('New words: fruit and vegetables', 'Từ mới: trái cây và rau củ'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w08d02-v-match', 'vocabulary', 'food', L('Match each word with its meaning.', 'Nối mỗi từ với nghĩa của nó.'),
          [['la pomme', L('apple', 'táo')], ['la tomate', L('tomato', 'cà chua')], ['la carotte', L('carrot', 'cà rốt')],
           ['la pomme de terre', L('potato', 'khoai tây')], ['la banane', L('banana', 'chuối')], ['l’oignon', L('onion', 'hành tây')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w08d02-v-e1', 'vocabulary', 'food', L('Which one is a fruit?', 'Cái nào là trái cây?'), ['la carotte', 'l’oignon', 'la banane'], 2, L('la banane — banana.', 'la banane — chuối.')),
      ],
    },
    {
      id: 'w08d02-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 12, 60: 15 }, outcomes: ['o-market', 'o-nasal-rule', 'o-prices-cents'],
      title: L('Shopping phrases and the nasal rule', 'Câu mua sắm và quy tắc âm mũi'),
      grammarTopic: { id: 'g-market', level: 'a1', title: L('Buying food: des + countable nouns; prices with cents; nasal or not', 'Mua thực phẩm: des + danh từ đếm được; giá có xu; âm mũi hay không') },
      steps: [
        info('w08d02-g-i1', L('At the market', 'Ở chợ'), [
          { t: 'objective', text: L('By the end of this lesson you can understand a market seller and buy what you need.', 'Cuối bài, bạn có thể hiểu người bán hàng ở chợ và mua thứ mình cần.') },
          { t: 'patterns', rows: [
            ['Bonjour ! Je voudrais des tomates, s’il vous plaît.', L('countable, plural: des', 'đếm được, số nhiều: des'), L('I’d like some tomatoes, please.', 'Cho tôi ít cà chua.')],
            ['Vous avez du pain ?', L('uncountable: du', 'không đếm được: du'), L('Do you have bread?', 'Anh/chị có bánh mì không?')],
            ['Et avec ça ? — C’est tout, merci.', L('the seller / you', 'người bán / bạn'), L('Anything else? — That’s all, thanks.', 'Còn gì nữa không? — Thế thôi, cảm ơn.')],
            ['Ça fait combien ? — Trois euros vingt.', L('the total', 'tổng tiền'), L('How much is that? — 3.20 €.', 'Hết bao nhiêu? — 3,20 €.')]] },
          { t: 'tip', text: L('Prices: euros first, then the cents without the word centimes: 3,20 € = trois euros vingt. French writes a comma, not a point.', 'Giá tiền: nói euro trước, rồi đến xu mà không cần nói centimes: 3,20 € = trois euros vingt. Tiếng Pháp dùng dấu phẩy, không dùng dấu chấm.') },
        ]),
        info('w08d02-g-i2', L('Nasal or not?', 'Âm mũi hay không?'), [
          { t: 'p', text: L('A vowel + n or m is nasal when the n / m ends the word or comes before another consonant: pain, viande, bon. It is NOT nasal when a vowel follows, or when the n / m is doubled: banane, pomme, bonne.', 'Nguyên âm + n hoặc m là âm mũi khi n / m đứng cuối từ hoặc trước một phụ âm khác: pain, viande, bon. KHÔNG phải âm mũi khi có nguyên âm theo sau, hoặc khi n / m được gấp đôi: banane, pomme, bonne.') },
          { t: 'table', head: [L('Nasal', 'Âm mũi'), L('Not nasal', 'Không phải âm mũi')], rows: [
            ['bon [bɔ̃]', 'bonne [bɔn]'], ['un [ɛ̃]', 'une [yn]'], ['pain [pɛ̃]', 'pomme [pɔm]'], ['viande [vjɑ̃d]', 'banane [ba.nan]']] },
          { t: 'tip', text: L('You already met this pattern with brun / brune (week 5) and vietnamien / vietnamienne (week 2).', 'Bạn đã gặp quy luật này với brun / brune (tuần 5) và vietnamien / vietnamienne (tuần 2).') },
        ]),
        mcq('w08d02-g-e1', 'grammar', 'partitive', L('Je voudrais … pommes, s’il vous plaît.', 'Je voudrais … pommes, s’il vous plaît.'), ['du', 'des', 'de la'], 1, L('Countable, plural: des pommes.', 'Đếm được, số nhiều: des pommes.')),
        mcq('w08d02-g-e2', 'grammar', 'partitive', L('Vous avez … pain ?', 'Vous avez … pain ?'), ['du', 'des', 'de la'], 0, L('pain (m), uncountable here: du pain.', 'pain (đ), ở đây không đếm được: du pain.')),
        mcq('w08d02-g-e3', 'pronunciation', 'food', L('Which word has a nasal vowel?', 'Từ nào có nguyên âm mũi?'), ['pomme', 'banane', 'pain'], 2, L('pain [pɛ̃]: n at the end of the word.', 'pain [pɛ̃]: n ở cuối từ.')),
        mcq('w08d02-g-e4', 'pronunciation', 'food', L('Which word has NO nasal vowel?', 'Từ nào KHÔNG có nguyên âm mũi?'), ['bonne', 'bon', 'viande'], 0, L('bonne [bɔn]: double n + e → not nasal.', 'bonne [bɔn]: hai chữ n + e → không phải âm mũi.')),
        text('w08d02-g-e5', 'vocabulary', 'numbers', L('Write the price 4,50 € in words: quatre euros ___', 'Viết giá 4,50 € bằng chữ: quatre euros ___'), ['cinquante'], L('quatre euros cinquante.', 'quatre euros cinquante.'), { frame: 'quatre euros ___' }),
        text('w08d02-g-e6', 'grammar', 'restaurant', L('The seller asks “Et avec ça ?” Answer: “That’s all, thank you.”', 'Người bán hỏi “Et avec ça ?” Trả lời: “Thế thôi, cảm ơn.”'), ['C’est tout, merci.', 'C’est tout, merci', 'Ce sera tout, merci.'], L('C’est tout, merci.', 'C’est tout, merci.')),
        order('w08d02-g-e7', 'grammar', 'partitive', L('Put the words in order: “Do you have tomatoes?”', 'Sắp xếp các từ: “Anh/chị có cà chua không?”'),
          ['Vous', 'avez', 'des', 'tomates', '?'], L('Vous avez des tomates ?', 'Vous avez des tomates ?'), ['tomates', '?', 'avez', 'Vous', 'des']),
      ],
    },
    {
      id: 'w08d02-listen', type: 'listening', skill: 'listening', minutes: { 45: 17, 60: 22 }, outcomes: ['o-market', 'o-prices-cents', 'o-nasal-rule'],
      title: L('Listening: shopping for food', 'Nghe: đi mua thực phẩm'),
      steps: [
        mcq('w08d02-l-q1', 'listening', 'food', L('Listen. Which word do you hear?', 'Nghe. Bạn nghe thấy từ nào?'), ['bon', 'bonne'], 1, L('[bɔn]: bonne, not nasal.', '[bɔn]: bonne, không phải âm mũi.'), { audio: 'C’est une bonne idée.' }),
        mcq('w08d02-l-q2', 'listening', 'numbers', L('Listen. How much is it?', 'Nghe. Giá bao nhiêu?'), ['2,80 €', '2,18 €', '12,80 €'], 0, L('deux euros quatre-vingts = 2,80 €.', 'deux euros quatre-vingts = 2,80 €.'), { audio: 'Ça fait deux euros quatre-vingts.' }),
        mcq('w08d02-l-q3', 'listening', 'food', L('Listen. What does the customer want?', 'Nghe. Khách hàng muốn mua gì?'), ['bread', 'apples', 'potatoes'], 2, L('des pommes de terre — potatoes, not apples.', 'des pommes de terre — khoai tây, không phải táo.'), { audio: 'Je voudrais des pommes de terre, s’il vous plaît.', optionsVi: ['bánh mì', 'táo', 'khoai tây'] }),
        { id: 'w08d02-l-d1', kind: 'dialogue', heading: L('At the Croix-Rousse market', 'Ở chợ Croix-Rousse'), context: L('On Saturday morning, Sofia buys vegetables at a market stall.', 'Sáng thứ Bảy, Sofia mua rau ở một sạp chợ.'), lines: [
          { sp: 'Marchand', fr: 'Bonjour, madame ! Qu’est-ce que je vous mets ?', en: 'Hello, madam! What can I get you?', vi: 'Chào chị! Chị lấy gì ạ?' },
          { sp: 'Sofia', fr: 'Bonjour ! Je voudrais des tomates et des carottes, s’il vous plaît.', en: 'Hello! I’d like some tomatoes and carrots, please.', vi: 'Chào anh! Cho tôi ít cà chua và cà rốt.' },
          { sp: 'Marchand', fr: 'Voilà. Et avec ça ?', en: 'Here you are. Anything else?', vi: 'Đây ạ. Chị lấy thêm gì nữa không?' },
          { sp: 'Sofia', fr: 'Vous avez des oignons ?', en: 'Do you have onions?', vi: 'Anh có hành tây không?' },
          { sp: 'Marchand', fr: 'Non, désolé, pas d’oignons aujourd’hui. Mais j’ai des pommes de terre.', en: 'No, sorry, no onions today. But I have potatoes.', vi: 'Không, xin lỗi chị, hôm nay không có hành tây. Nhưng tôi có khoai tây.' },
          { sp: 'Sofia', fr: 'Non merci, c’est tout. Ça fait combien ?', en: 'No thanks, that’s all. How much is that?', vi: 'Thôi cảm ơn, thế thôi. Hết bao nhiêu ạ?' },
          { sp: 'Marchand', fr: 'Six euros quarante, s’il vous plaît.', en: 'Six euros forty, please.', vi: 'Sáu euro bốn mươi ạ.' }],
          glossary: [['Qu’est-ce que je vous mets ?', L('What can I get you? (literally: what do I put for you?)', 'Chị lấy gì ạ? (nghĩa đen: tôi bỏ cho chị cái gì?)')], ['un marchand / une marchande', L('a stallholder, seller', 'người bán hàng (ở chợ)')]] },
        mcq('w08d02-l-q4', 'listening', 'food', L('What does Sofia buy?', 'Sofia mua gì?'), ['Tomatoes and carrots', 'Onions and potatoes', 'Apples and bananas'], 0, L('des tomates et des carottes.', 'des tomates et des carottes.'), { optionsVi: ['Cà chua và cà rốt', 'Hành tây và khoai tây', 'Táo và chuối'] }),
        mcq('w08d02-l-q5', 'listening', 'negation', L('Why doesn’t she buy onions?', 'Tại sao cô ấy không mua hành tây?'), ['They’re too expensive', 'There are none today', 'She doesn’t like them'], 1, L('pas d’oignons aujourd’hui.', 'pas d’oignons aujourd’hui.'), { optionsVi: ['Quá đắt', 'Hôm nay không có', 'Cô ấy không thích'] }),
        mcq('w08d02-l-q6', 'listening', 'numbers', L('How much does she pay?', 'Cô ấy trả bao nhiêu?'), ['6,14 €', '16,40 €', '6,40 €'], 2, L('Six euros quarante = 6,40 €.', 'Six euros quarante = 6,40 €.')),
        { id: 'w08d02-l-d2', kind: 'dialogue', heading: L('At the bakery', 'Ở tiệm bánh'), context: L('Linh goes to the Garnier bakery before work.', 'Linh ghé tiệm bánh Garnier trước giờ làm.'), lines: [
          { sp: 'Boulangère', fr: 'Bonjour, mademoiselle !', en: 'Good morning!', vi: 'Chào cháu!' },
          { sp: 'Linh', fr: 'Bonjour, madame. Une baguette et deux croissants, s’il vous plaît.', en: 'Good morning. A baguette and two croissants, please.', vi: 'Cháu chào bác. Cho cháu một ổ bánh mì dài và hai bánh sừng bò ạ.' },
          { sp: 'Boulangère', fr: 'Voilà. Trois euros vingt.', en: 'Here you are. Three euros twenty.', vi: 'Đây cháu. Ba euro hai mươi.' },
          { sp: 'Linh', fr: 'Voilà cinq euros.', en: 'Here’s five euros.', vi: 'Cháu gửi bác năm euro.' },
          { sp: 'Boulangère', fr: 'Et un euro quatre-vingts. Merci, bonne journée !', en: 'And one euro eighty (change). Thank you, have a nice day!', vi: 'Đây một euro tám mươi tiền thừa. Cảm ơn cháu, chúc ngày tốt lành!' }],
          glossary: [['une baguette', L('a baguette (long French loaf)', 'bánh mì dài kiểu Pháp')], ['mademoiselle', L('miss (to a young woman; less used today)', 'cô (gọi phụ nữ trẻ; ngày nay ít dùng)')]] },
        mcq('w08d02-l-q7', 'listening', 'numbers', L('How much change does Linh get?', 'Linh được thối lại bao nhiêu?'), ['1,80 €', '3,20 €', '2,80 €'], 0, L('5 € − 3,20 € = 1,80 € (un euro quatre-vingts).', '5 € − 3,20 € = 1,80 € (un euro quatre-vingts).')),
        dictation('w08d02-l-dict1', 'Je voudrais des tomates, s’il vous plaît.', L('des tomates: countable, plural.', 'des tomates: đếm được, số nhiều.')),
        dictation('w08d02-l-dict2', 'Une baguette et deux croissants.', L('deux croissants with a plural -s.', 'deux croissants có -s số nhiều.')),
      ],
    },
    {
      id: 'w08d02-produce', type: 'production', skill: 'speaking', minutes: { 45: 5, 60: 7 }, outcomes: ['o-market'],
      title: L('Speaking and writing: at the market', 'Nói và viết: ở chợ'),
      steps: [
        { id: 'w08d02-s1', kind: 'speak', skill: 'speaking',
          prompt: L('You are at a market stall. Greet the seller and ask for two kinds of fruit or vegetables.', 'Bạn đang ở một sạp chợ. Chào người bán và hỏi mua hai loại trái cây hoặc rau củ.'),
          question: 'Bonjour ! Qu’est-ce que je vous mets ?', reference: 'Bonjour, monsieur ! Je voudrais des pommes et des carottes, s’il vous plaît.' },
        { id: 'w08d02-w1', kind: 'write', skill: 'writing', optional45: true,
          prompt: L('Write a short shopping list in French with articles (4–5 items).', 'Viết một danh sách đi chợ ngắn bằng tiếng Pháp có mạo từ (4–5 món).'),
          model: 'du pain, du fromage, des tomates, des pommes, de l’eau',
          hints: [{ re: "(?<![a-zà-ÿœ])(du |de la |de l['’] ?|des )[a-zà-ÿœ]", label: L('Partitive articles.', 'Đã có mạo từ bộ phận.'), miss: L('Write du, de la, de l’ or des before each item.', 'Viết du, de la, de l’ hoặc des trước mỗi món.') }],
          checklist: [L('des before plural countable items (des pommes).', 'des trước danh từ đếm được số nhiều (des pommes).'), L('du / de la / de l’ before uncountable items.', 'du / de la / de l’ trước danh từ không đếm được.')] },
      ],
    },
    {
      id: 'w08d02-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 5, 60: 8 }, outcomes: ['o-nasal-rule', 'o-prices-cents'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        mcq('w08d02-c1', 'pronunciation', 'food', L('Is the vowel nasal in banane?', 'Nguyên âm trong banane có phải âm mũi không?'), ['yes', 'no'], 1, L('banane [ba.nan]: a vowel follows the n → not nasal.', 'banane [ba.nan]: có nguyên âm sau n → không phải âm mũi.'), { optionsVi: ['có', 'không'] }),
        text('w08d02-c2', 'vocabulary', 'numbers', L('Write the price 2,90 € in words: deux euros ___', 'Viết giá 2,90 € bằng chữ: deux euros ___'), ['quatre-vingt-dix'], L('deux euros quatre-vingt-dix.', 'deux euros quatre-vingt-dix.'), { frame: 'deux euros ___' }),
        mcq('w08d02-c3', 'grammar', 'partitive', L('Review from day 1: Paul ne mange pas … viande.', 'Ôn ngày 1: Paul ne mange pas … viande.'), ['de la', 'de', 'la'], 1, L('After a negative: de.', 'Sau phủ định: de.')),
      ],
    },
  ],
};

day.provenance.created = '2026-11-30';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-11-30', by: 'Claude (AI acting as French teacher) + automated QA', notes: "A tip compared with italien / italienne (not taught); now vietnamien / vietnamienne. Checked the nasal rule (vowel + n/m nasal at the end or before a consonant, not before a vowel or doubled), prices with cents, the Croix-Rousse market and Martinique bananas." };

require('./_culture')(day);
module.exports = day;
