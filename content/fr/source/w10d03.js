// Week 10 · Day 3 — préférer, coûter, prices; reading: the sales and an online shop. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-preferer', fr: 'préférer', pos: 'verb', ipa: 'pʁe.fe.ʁe', en: 'to prefer', vi: 'thích hơn',
    ex: { fr: 'Je préfère le bleu.', en: 'I prefer blue.', vi: 'Tôi thích màu xanh dương hơn.' }, note: L('é → è when the ending is silent: je préfère, ils préfèrent.', 'é → è khi đuôi câm: je préfère, ils préfèrent.'),
    conj: L('je préfère, tu préfères, il/elle/on préfère, nous préférons, vous préférez, ils/elles préfèrent', 'je préfère, tu préfères, il/elle/on préfère, nous préférons, vous préférez, ils/elles préfèrent') },
  { id: 'v-cher', fr: 'cher / chère', pos: 'adjective', ipa: 'ʃɛʁ', en: 'expensive; dear', vi: 'đắt; thân mến',
    ex: { fr: 'Cette veste est chère.', en: 'This jacket is expensive.', vi: 'Cái áo khoác này đắt.' }, note: L('cher and chère sound the same. In a letter: Chère Linh = Dear Linh.', 'cher và chère đọc giống nhau. Trong thư: Chère Linh = Linh thân mến.') },
  { id: 'v-bonmarche', fr: 'bon marché', pos: 'expression', ipa: 'bɔ̃ maʁ.ʃe', en: 'cheap, inexpensive', vi: 'rẻ',
    ex: { fr: 'Ces tee-shirts sont bon marché.', en: 'These T-shirts are cheap.', vi: 'Những cái áo phông này rẻ.' }, note: L('Never changes. In everyday speech people often say pas cher: C’est pas cher !', 'Không bao giờ thay đổi. Trong văn nói, người ta hay nói pas cher: C’est pas cher !') },
  { id: 'v-etiquette', fr: 'étiquette', pos: 'noun', gender: 'f', article: 'l’', plural: 'étiquettes', ipa: 'e.ti.kɛt', en: 'label, price tag', vi: 'nhãn, nhãn giá',
    ex: { fr: 'Le prix est sur l’étiquette.', en: 'The price is on the label.', vi: 'Giá ghi trên nhãn.' }, note: L('Review from week 3: le prix (plural: les prix).', 'Ôn tuần 3: le prix (số nhiều: les prix).') },
  { id: 'v-couter', fr: 'coûter', pos: 'verb', ipa: 'ku.te', en: 'to cost', vi: 'có giá, tốn',
    ex: { fr: 'Combien coûte ce pull ?', en: 'How much does this jumper cost?', vi: 'Cái áo len này giá bao nhiêu?' }, note: L('Mostly il / elle coûte and ils / elles coûtent.', 'Chủ yếu dùng il / elle coûte và ils / elles coûtent.') },
  { id: 'v-soldes', fr: 'soldes', pos: 'noun', gender: 'm', article: 'les', plural: 'soldes', ipa: 'sɔld', en: 'the sales', vi: 'mùa giảm giá',
    ex: { fr: 'Les soldes commencent en janvier.', en: 'The sales start in January.', vi: 'Mùa giảm giá bắt đầu vào tháng một.' }, note: L('Masculine plural: les soldes, en soldes (on sale).', 'Giống đực số nhiều: les soldes, en soldes (đang giảm giá).') },
  { id: 'v-reduction', fr: 'réduction', pos: 'noun', gender: 'f', article: 'la', plural: 'réductions', ipa: 'ʁe.dyk.sjɔ̃', en: 'discount, reduction', vi: 'sự giảm giá',
    ex: { fr: 'Il y a une réduction de 30 %.', en: 'There is a 30% discount.', vi: 'Được giảm giá 30 %.' }, note: L('-tion nouns are feminine. 30 % = trente pour cent.', 'Danh từ đuôi -tion là giống cái. 30 % = trente pour cent.') },
  { id: 'v-enligne', fr: 'en ligne', pos: 'expression', ipa: 'ɑ̃ liɲ', en: 'online', vi: 'trên mạng, trực tuyến',
    ex: { fr: 'J’achète souvent mes vêtements en ligne.', en: 'I often buy my clothes online.', vi: 'Tôi thường mua quần áo trên mạng.' }, note: L('une boutique en ligne = an online shop.', 'une boutique en ligne = cửa hàng trực tuyến.') },
];

const day = {
  ...meta(10, 3, 'a1', L('I prefer the blue one: prices, sales and preferences', 'Tôi thích cái màu xanh hơn: giá cả, giảm giá và sở thích')),
  prerequisites: ['fr-a1-w10-d02'],
  outcomes: [
    { id: 'o-preferer', ...L('Say what you prefer with préférer.', 'Nói bạn thích gì hơn với préférer.') },
    { id: 'o-prices', ...L('Ask and say what things cost (coûter, cher, bon marché).', 'Hỏi và nói giá cả (coûter, cher, bon marché).') },
    { id: 'o-read-shop', ...L('Understand a short text about the sales and an online price list.', 'Hiểu một đoạn văn ngắn về mùa giảm giá và một bảng giá trên mạng.') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w10d03-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 6, 60: 8 }, outcomes: ['o-prices'],
      title: L('New words: prices and preferences', 'Từ mới: giá cả và sở thích'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w10d03-v-match', 'vocabulary', 'shopping', L('Match each word with its meaning.', 'Nối mỗi từ với nghĩa của nó.'),
          [['préférer', L('to prefer', 'thích hơn')], ['cher', L('expensive', 'đắt')], ['bon marché', L('cheap', 'rẻ')], ['l’étiquette', L('the price tag', 'nhãn giá')], ['les soldes', L('the sales', 'mùa giảm giá')], ['en ligne', L('online', 'trên mạng')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w10d03-v-e1', 'vocabulary', 'shopping', L('The opposite of “cher” is…', 'Từ trái nghĩa với “cher” là…'), ['bon marché', 'chère', 'grand'], 0, L('cher ≠ bon marché (pas cher).', 'cher ≠ bon marché (pas cher).')),
      ],
    },
    {
      id: 'w10d03-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 10, 60: 13 }, outcomes: ['o-preferer', 'o-prices'],
      title: L('Grammar: préférer and coûter', 'Ngữ pháp: préférer và coûter'),
      grammarTopic: { id: 'g-preferer-couter', level: 'a1', title: L('préférer (é → è); coûter and asking prices', 'préférer (é → è); coûter và hỏi giá') },
      steps: [
        info('w10d03-g-i1', L('préférer', 'préférer'), [
          { t: 'objective', text: L('By the end of this lesson you can say what you prefer and ask what things cost.', 'Cuối bài, bạn có thể nói bạn thích gì hơn và hỏi giá đồ vật.') },
          { t: 'table', head: [L('Pronoun', 'Đại từ'), L('préférer', 'préférer'), L('Sound', 'Cách đọc')], rows: [
            ['je', 'préfère', '[pʁe.fɛʁ]'], ['tu', 'préfères', '[pʁe.fɛʁ]'], ['il / elle / on', 'préfère', '[pʁe.fɛʁ]'],
            ['nous', 'préférons', '[pʁe.fe.ʁɔ̃]'], ['vous', 'préférez', '[pʁe.fe.ʁe]'], ['ils / elles', 'préfèrent', '[pʁe.fɛʁ]']] },
          { t: 'p', text: L('Like acheter (week 8): the second é becomes è when the ending is silent (je, tu, il, ils). With nous and vous, it stays é.', 'Giống acheter (tuần 8): chữ é thứ hai thành è khi đuôi câm (je, tu, il, ils). Với nous và vous, giữ nguyên é.') },
          { t: 'examples', rows: [
            ['Tu préfères le bleu ou le vert ?', L('Do you prefer blue or green?', 'Bạn thích màu xanh dương hay xanh lá hơn?')],
            ['Je préfère cette robe.', L('I prefer this dress.', 'Tôi thích chiếc váy này hơn.')],
            ['Nous préférons acheter en ligne.', L('We prefer to buy online.', 'Chúng tôi thích mua trên mạng hơn.')]] },
          { t: 'tip', text: L('Like aimer (week 4): préférer + le / la / les (in general) or + infinitive.', 'Giống aimer (tuần 4): préférer + le / la / les (nói chung) hoặc + động từ nguyên mẫu.') },
        ]),
        info('w10d03-g-i2', L('Asking prices', 'Hỏi giá'), [
          { t: 'examples', rows: [
            ['C’est combien ? (week 3)', L('How much is it? (everyday)', 'Bao nhiêu tiền? (thông dụng)')],
            ['Combien coûte ce pull ?', L('How much does this jumper cost?', 'Cái áo len này giá bao nhiêu?')],
            ['Combien coûtent ces chaussures ?', L('How much do these shoes cost?', 'Đôi giày này giá bao nhiêu?')],
            ['Il coûte trente euros. Elles coûtent soixante euros.', L('It costs thirty euros. They cost sixty euros.', 'Nó giá ba mươi euro. Chúng giá sáu mươi euro.')]] },
          { t: 'mistakes', rows: [
            ['je préfére', 'je préfère', L('Silent ending → è.', 'Đuôi câm → è.')],
            ['nous préfèrons', 'nous préférons', L('nous: é stays.', 'nous: giữ nguyên é.')],
            ['Combien coûte ces chaussures ?', 'Combien coûtent ces chaussures ?', L('Plural subject → coûtent.', 'Chủ ngữ số nhiều → coûtent.')]] },
        ]),
        mcq('w10d03-g-e1', 'grammar', 'preferences', L('Je … le thé.', 'Je … le thé.'), ['préfère', 'préférez', 'préférons'], 0, L('je préfère — è.', 'je préfère — è.')),
        text('w10d03-g-e2', 'grammar', 'preferences', L('Complete with préférer: Nous ___ le train.', 'Hoàn thành với préférer: Nous ___ le train.'), ['préférons'], L('nous préférons — é stays.', 'nous préférons — giữ nguyên é.'), { frame: 'Nous ___ le train.' }),
        text('w10d03-g-e3', 'grammar', 'preferences', L('Complete with préférer: Ils ___ le café.', 'Hoàn thành với préférer: Ils ___ le café.'), ['préfèrent'], L('ils préfèrent — è.', 'ils préfèrent — è.'), { frame: 'Ils ___ le café.' }),
        mcq('w10d03-g-e4', 'grammar', 'shopping', L('Combien … ces chaussures ?', 'Combien … ces chaussures ?'), ['coûte', 'coûtent', 'coûtez'], 1, L('ces chaussures (plural): coûtent.', 'ces chaussures (số nhiều): coûtent.')),
        text('w10d03-g-e5', 'grammar', 'shopping', L('Translate: “How much does this jacket cost?”', 'Dịch: “Cái áo khoác này giá bao nhiêu?”'), ['Combien coûte cette veste ?', 'Cette veste coûte combien ?', 'Cette veste, c’est combien ?', 'C’est combien, cette veste ?'], L('Combien coûte cette veste ?', 'Combien coûte cette veste ?')),
        order('w10d03-g-e6', 'grammar', 'preferences', L('Put the words in order: “Do you prefer the red or the black?” (tu)', 'Sắp xếp các từ: “Bạn thích màu đỏ hay màu đen hơn?” (tu)'),
          ['Tu', 'préfères', 'le', 'rouge', 'ou', 'le', 'noir'], L('Tu préfères le rouge ou le noir ?', 'Tu préfères le rouge ou le noir ?'), ['noir', 'le', 'ou', 'Tu', 'rouge', 'préfères', 'le'], { alts: [['Tu', 'préfères', 'le', 'noir', 'ou', 'le', 'rouge']] }),
      ],
    },
    {
      id: 'w10d03-read', type: 'reading', skill: 'reading', minutes: { 45: 17, 60: 22 }, outcomes: ['o-read-shop', 'o-prices'],
      title: L('Reading: the sales', 'Đọc: mùa giảm giá'),
      steps: [
        info('w10d03-r-i1', L('Reading strategy: numbers and symbols', 'Chiến lược đọc: con số và ký hiệu'), [
          { t: 'p', text: L('Shop texts are full of numbers. French writes prices with a comma and the € after: 24,50 €. A discount is written -30 % (moins trente pour cent), with a space before %.', 'Văn bản cửa hàng có rất nhiều con số. Tiếng Pháp viết giá bằng dấu phẩy và € đứng sau: 24,50 €. Giảm giá viết là -30 % (moins trente pour cent), có khoảng trắng trước %.') },
        ]),
        { id: 'w10d03-r-t1', kind: 'reading', heading: L('Le blog de Chloé : les soldes', 'Le blog de Chloé : les soldes'), words: 70, origin: 'original',
          paras: [
            'En France, il y a des soldes deux fois par an : en hiver, en janvier, et en été, en juin ou en juillet. Les dates sont {{fixées par l’État|a-fixees}}.',
            'Pendant quatre semaines, les prix {{baissent|a-baisser}} : -20 %, -30 %, parfois -50 % !',
            'Dans mon magasin, le premier jour, il y a {{beaucoup de monde|a-monde}}. Moi, je préfère la deuxième semaine : c’est {{plus calme|a-pluscalme}}.',
            'Mon conseil : regardez bien les prix et {{n’achetez pas trop|a-nachetez}} !'],
          annotations: {
            'a-fixees': { fr: 'fixé par l’État', en: 'set by the State (the government)', vi: 'do Nhà nước ấn định', note: null },
            'a-baisser': { fr: 'baisser', en: 'to go down, to fall', vi: 'giảm xuống', note: null },
            'a-monde': { fr: 'beaucoup de monde', en: 'a lot of people, crowded', vi: 'rất đông người', note: L('Here monde = people, not “world”.', 'Ở đây monde = người, không phải “thế giới”.') },
            'a-pluscalme': { fr: 'plus calme', en: 'quieter, calmer', vi: 'yên tĩnh hơn', note: L('plus + adjective = more …: comparisons come in week 18.', 'plus + tính từ = … hơn: so sánh sẽ học ở tuần 18.') },
            'a-nachetez': { fr: 'n’achetez pas trop', en: 'don’t buy too much (an instruction: week 11)', vi: 'đừng mua quá nhiều (câu mệnh lệnh: tuần 11)', note: null } } },
        mcq('w10d03-r-q1', 'reading', 'shopping', L('How many sale periods are there in France each year?', 'Ở Pháp mỗi năm có mấy đợt giảm giá?'), ['One', 'Two', 'Four'], 1, L('deux fois par an.', 'deux fois par an.'), { optionsVi: ['Một', 'Hai', 'Bốn'] }),
        mcq('w10d03-r-q2', 'reading', 'dates', L('When are the winter sales?', 'Đợt giảm giá mùa đông vào lúc nào?'), ['In December', 'In January', 'In March'], 1, L('en hiver, en janvier.', 'en hiver, en janvier.'), { optionsVi: ['Tháng mười hai', 'Tháng một', 'Tháng ba'] }),
        mcq('w10d03-r-q3', 'reading', 'shopping', L('How long do the sales last?', 'Mùa giảm giá kéo dài bao lâu?'), ['Four weeks', 'Two weeks', 'One month and a half'], 0, L('Pendant quatre semaines.', 'Pendant quatre semaines.'), { optionsVi: ['Bốn tuần', 'Hai tuần', 'Một tháng rưỡi'] }),
        mcq('w10d03-r-q4', 'reading', 'preferences', L('Which week does Chloé prefer, and why?', 'Chloé thích tuần nào hơn, và tại sao?'), ['The first: lots of people', 'The second: it’s quieter', 'The last: the prices are lower'], 1,
          L('je préfère la deuxième semaine : c’est plus calme.', 'je préfère la deuxième semaine : c’est plus calme.'), { optionsVi: ['Tuần đầu: rất đông người', 'Tuần thứ hai: yên tĩnh hơn', 'Tuần cuối: giá thấp hơn'] }),
        { id: 'w10d03-r-t2', kind: 'reading', heading: L('Boutique en ligne : les soldes d’hiver', 'Boutique en ligne : les soldes d’hiver'), words: 21, origin: 'original',
          paras: [
            'Pull en {{laine|a-laine}}, gris ou bleu : 40 € → 28 € (-30 %)',
            'Chemise blanche en {{coton|a-coton}} : 35 € → 24,50 € (-30 %)',
            'Chaussures de sport noires : 80 € → 40 € (-50 %)',
            'Robe rouge : 60 € → 48 € (-20 %)',
            '{{Livraison gratuite|a-livraison}} {{à partir de|a-apartir}} 50 €.'],
          annotations: {
            'a-laine': { fr: 'la laine', en: 'wool', vi: 'len', note: L('en laine = made of wool.', 'en laine = làm bằng len.') },
            'a-coton': { fr: 'le coton', en: 'cotton', vi: 'vải bông, cotton', note: null },
            'a-livraison': { fr: 'la livraison gratuite', en: 'free delivery', vi: 'giao hàng miễn phí', note: L('gratuit / gratuite = free (no money).', 'gratuit / gratuite = miễn phí.') },
            'a-apartir': { fr: 'à partir de', en: 'from (a minimum)', vi: 'từ … trở lên', note: null } } },
        mcq('w10d03-r-q5', 'reading', 'numbers', L('How much is the wool jumper in the sales?', 'Áo len trong đợt giảm giá giá bao nhiêu?'), ['40 €', '28 €', '24,50 €'], 1, L('40 € → 28 €.', '40 € → 28 €.')),
        mcq('w10d03-r-q6', 'reading', 'shopping', L('Which item has the biggest discount?', 'Món nào được giảm giá nhiều nhất?'), ['The shirt', 'The dress', 'The sports shoes'], 2, L('Chaussures de sport : -50 %.', 'Chaussures de sport : -50 %.'), { optionsVi: ['Áo sơ mi', 'Chiếc váy', 'Giày thể thao'] }),
        mcq('w10d03-r-q7', 'reading', 'shopping', L('You buy the shirt only (24,50 €). Is delivery free?', 'Bạn chỉ mua áo sơ mi (24,50 €). Có được giao hàng miễn phí không?'), ['Yes', 'No: it’s free from 50 €'], 1,
          L('Livraison gratuite à partir de 50 €.', 'Livraison gratuite à partir de 50 €.'), { optionsVi: ['Có', 'Không: miễn phí từ 50 € trở lên'] }),
      ],
    },
    {
      id: 'w10d03-produce', type: 'production', skill: 'writing', minutes: { 45: 7, 60: 9 }, outcomes: ['o-preferer', 'o-prices'],
      title: L('Writing and speaking: your preferences', 'Viết và nói: sở thích của bạn'),
      steps: [
        { id: 'w10d03-w1', kind: 'write', skill: 'writing',
          prompt: L('Write 3 sentences about your shopping preferences: colours, clothes, shops or online, the sales.', 'Viết 3 câu về sở thích mua sắm của bạn: màu sắc, quần áo, cửa hàng hay trên mạng, mùa giảm giá.'),
          model: 'Je préfère le bleu et le noir. J’aime les pulls, mais je préfère les tee-shirts en été. Je n’aime pas les soldes : il y a beaucoup de monde !',
          hints: [{ re: '\\b(préf[èe]re|préfères|préférons|préférez|préfèrent)\\b', label: L('préférer.', 'Đã có préférer.'), miss: L('Use préférer: je préfère…', 'Dùng préférer: je préfère…') }],
          checklist: [L('je préfère with è.', 'je préfère có è.'), L('préférer + le / la / les for things in general.', 'préférer + le / la / les cho sự vật nói chung.')] },
        { id: 'w10d03-s1', kind: 'speak', skill: 'speaking', optional45: true,
          prompt: L('A friend shows you two jumpers, a red one and a grey one. Say which one you prefer and ask how much it costs.', 'Một người bạn cho bạn xem hai cái áo len, một cái đỏ và một cái xám. Nói bạn thích cái nào hơn và hỏi giá.'),
          question: 'Tu préfères le pull rouge ou le pull gris ?', reference: 'Je préfère le pull gris. Il coûte combien ?' },
      ],
    },
    {
      id: 'w10d03-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 5, 60: 8 }, outcomes: ['o-preferer'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        match('w10d03-c1', 'grammar', 'preferences', L('Match each pronoun with its form of préférer.', 'Nối mỗi đại từ với dạng của préférer.'),
          [['je', L('préfère', 'préfère')], ['nous', L('préférons', 'préférons')], ['vous', L('préférez', 'préférez')], ['ils', L('préfèrent', 'préfèrent')]],
          L('è with silent endings; é with nous and vous.', 'è khi đuôi câm; é với nous và vous.')),
        text('w10d03-c2', 'grammar', 'colours', L('Review from day 2: une robe ___ (white)', 'Ôn ngày 2: une robe ___ (trắng)'), ['blanche'], L('blanc → blanche.', 'blanc → blanche.'), { frame: 'une robe ___' }),
        mcq('w10d03-c3', 'vocabulary', 'shopping', L('“Les soldes” are…', '“Les soldes” là…'), ['the sales', 'the shoes', 'the prices'], 0, L('les soldes = the sales.', 'les soldes = mùa giảm giá.'), { optionsVi: ['mùa giảm giá', 'giày', 'giá cả'] }),
      ],
    },
  ],
};

day.provenance.created = '2026-11-30';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-11-30', by: 'Claude (AI acting as French teacher) + automated QA', notes: "The conjugation line for préférer was a plain string (the app would have shown “undefined”); made bilingual, and the build now rejects this. A non-word distractor (préfére) replaced. “plus calme” annotated (comparatives come in week 18). Word counts corrected. Two vocabulary entries (prix, cadeau) repeated Week 3 words; replaced by étiquette and en ligne. Checked: préférer é → è; coûte / coûtent; French sales twice a year, dates set by the State, four weeks; price and percentage typography." };

require('./_culture')(day);
module.exports = day;
