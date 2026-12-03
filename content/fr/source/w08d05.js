// Week 8 · Day 5 — Speaking: at the restaurant and the café; prendre. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-prendre', fr: 'prendre', pos: 'verb', ipa: 'pʁɑ̃dʁ', en: 'to take; to have (food, drink)', vi: 'lấy; dùng (đồ ăn, thức uống)',
    ex: { fr: 'Je prends un café, s’il vous plaît.', en: 'I’ll have a coffee, please.', vi: 'Cho tôi một ly cà phê.' },
    conj: L('je prends, tu prends, il/elle/on prend, nous prenons, vous prenez, ils/elles prennent', 'je prends, tu prends, il/elle/on prend, nous prenons, vous prenez, ils/elles prennent'),
    note: L('Irregular. ils prennent has two n’s: [pʁɛn].', 'Bất quy tắc. ils prennent có hai chữ n: [pʁɛn].') },
  { id: 'v-entree', fr: 'entrée', pos: 'noun', gender: 'f', article: 'l’', plural: 'entrées', ipa: 'ɑ̃.tʁe', en: 'starter (first course); entrance', vi: 'món khai vị; lối vào',
    ex: { fr: 'En entrée, je prends la salade.', en: 'As a starter, I’ll have the salad.', vi: 'Món khai vị, tôi chọn món salad.' }, note: L('In France, the entrée is the starter, not the main course (as in the US).', 'Ở Pháp, entrée là món khai vị, không phải món chính (như ở Mỹ).') },
  { id: 'v-plat', fr: 'plat', pos: 'noun', gender: 'm', article: 'le', plural: 'plats', ipa: 'pla', en: 'main course; dish', vi: 'món chính; món ăn',
    ex: { fr: 'Le plat du jour, c’est le poisson.', en: 'The dish of the day is fish.', vi: 'Món của ngày hôm nay là cá.' }, note: L('le plat du jour = today’s special.', 'le plat du jour = món đặc biệt hôm nay.') },
  { id: 'v-dessert', fr: 'dessert', pos: 'noun', gender: 'm', article: 'le', plural: 'desserts', ipa: 'de.sɛʁ', en: 'dessert', vi: 'món tráng miệng',
    ex: { fr: 'Comme dessert, une tarte aux pommes.', en: 'For dessert, an apple tart.', vi: 'Món tráng miệng, một bánh tart táo.' }, note: L('Two s’s: dessert [de.sɛʁ]. Don’t confuse it with désert (one s, an accent, [de.zɛʁ]), which means desert.', 'Hai chữ s: dessert [de.sɛʁ]. Đừng nhầm với désert (một chữ s, có dấu, đọc [de.zɛʁ]), nghĩa là sa mạc.') },
  { id: 'v-addition', fr: 'addition', pos: 'noun', gender: 'f', article: 'l’', plural: 'additions', ipa: 'a.di.sjɔ̃', en: 'bill (in a restaurant)', vi: 'hóa đơn (ở nhà hàng)',
    ex: { fr: 'L’addition, s’il vous plaît !', en: 'The bill, please!', vi: 'Làm ơn cho xin hóa đơn!' }, note: null },
  { id: 'v-comme', fr: 'comme', pos: 'adverb', ipa: 'kɔm', en: 'as, for (a type); like', vi: 'làm món…, về… (loại gì); giống như',
    ex: { fr: 'Qu’est-ce que vous avez comme desserts ?', en: 'What do you have for dessert?', vi: 'Quán có những món tráng miệng gì?' }, note: L('You know comme toi (like you).', 'Bạn đã biết comme toi (giống bạn).') },
  { id: 'v-bonappetit', fr: 'Bon appétit !', pos: 'expression', ipa: 'bɔ.n‿a.pe.ti', en: 'Enjoy your meal!', vi: 'Chúc ngon miệng!',
    ex: { fr: 'Voilà vos plats. Bon appétit !', en: 'Here are your dishes. Enjoy your meal!', vi: 'Món của quý khách đây. Chúc ngon miệng!' }, note: null },
  { id: 'v-surplace', fr: 'Sur place ou à emporter ?', pos: 'expression', ipa: 'syʁ plas u a ɑ̃.pɔʁ.te', en: 'To eat in or to take away?', vi: 'Ăn tại chỗ hay mang đi?',
    ex: { fr: '— Sur place ou à emporter ? — À emporter, s’il vous plaît.', en: '— Eat in or take away? — Take away, please.', vi: '— Ăn tại chỗ hay mang đi? — Mang đi ạ.' }, note: null },
];

const day = {
  ...meta(8, 5, 'a1', L('At the restaurant: ordering a meal', 'Ở nhà hàng: gọi món')),
  prerequisites: ['fr-a1-w08-d04'],
  outcomes: [
    { id: 'o-prendre', ...L('Conjugate prendre and use it to order.', 'Chia động từ prendre và dùng nó để gọi món.') },
    { id: 'o-order', ...L('Order a starter, a main course, a dessert and a drink politely.', 'Gọi món khai vị, món chính, tráng miệng và đồ uống một cách lịch sự.') },
    { id: 'o-restaurant-ask', ...L('Ask what there is, ask for the bill and answer a waiter’s questions.', 'Hỏi quán có gì, xin hóa đơn và trả lời câu hỏi của người phục vụ.') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w08d05-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 6, 60: 8 }, outcomes: ['o-order'],
      title: L('New words: at the restaurant', 'Từ mới: ở nhà hàng'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w08d05-v-match', 'vocabulary', 'restaurant', L('Match each word with its meaning.', 'Nối mỗi từ với nghĩa của nó.'),
          [['l’entrée', L('the starter', 'món khai vị')], ['le plat', L('the main course', 'món chính')], ['le dessert', L('the dessert', 'món tráng miệng')],
           ['l’addition', L('the bill', 'hóa đơn')], ['Bon appétit !', L('Enjoy your meal!', 'Chúc ngon miệng!')], ['à emporter', L('to take away', 'mang đi')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w08d05-v-e1', 'vocabulary', 'restaurant', L('In a French restaurant, the entrée is…', 'Ở nhà hàng Pháp, entrée là…'), ['the main course', 'the starter', 'the dessert'], 1, L('l’entrée = the first course, the starter.', 'l’entrée = món đầu tiên, món khai vị.'), { optionsVi: ['món chính', 'món khai vị', 'món tráng miệng'] }),
      ],
    },
    {
      id: 'w08d05-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 9, 60: 12 }, outcomes: ['o-prendre', 'o-order', 'o-restaurant-ask'],
      title: L('Grammar: prendre and ordering', 'Ngữ pháp: prendre và gọi món'),
      grammarTopic: { id: 'g-ordering', level: 'a1', title: L('prendre; ordering in a restaurant', 'prendre; gọi món ở nhà hàng') },
      steps: [
        info('w08d05-g-i1', L('prendre: to take, to have', 'prendre: lấy, dùng'), [
          { t: 'objective', text: L('By the end of this lesson you can order a whole meal and pay.', 'Cuối bài, bạn có thể gọi cả một bữa ăn và thanh toán.') },
          { t: 'conj', verb: 'prendre', rows: [
            ['je prends', 'ʒə pʁɑ̃', L('I take / have', 'tôi lấy / dùng')], ['tu prends', 'ty pʁɑ̃', L('you take', 'bạn lấy')], ['il / elle / on prend', 'il pʁɑ̃', L('he / she takes', 'anh ấy / cô ấy lấy')],
            ['nous prenons', 'nu pʁə.nɔ̃', L('we take', 'chúng tôi lấy')], ['vous prenez', 'vu pʁə.ne', L('you take', 'quý khách lấy')], ['ils / elles prennent', 'il pʁɛn', L('they take', 'họ lấy')]] },
          { t: 'tip', text: L('For food and drink, prendre means “to have”: Je prends un thé = I’ll have a tea. The d of prend(s) is silent.', 'Với đồ ăn, thức uống, prendre nghĩa là “dùng”: Je prends un thé = Tôi dùng một tách trà. Chữ d của prend(s) không đọc.') },
        ]),
        info('w08d05-g-i2', L('Ordering politely', 'Gọi món lịch sự'), [
          { t: 'patterns', rows: [
            ['Vous avez choisi ? — Oui, je voudrais… / Je prends…', L('the waiter / you', 'người phục vụ / bạn'), L('Have you chosen? — Yes, I’d like… / I’ll have…', 'Quý khách chọn món chưa? — Rồi, cho tôi… / Tôi lấy…')],
            ['En entrée, la salade. En plat, le poisson.', L('course by course', 'từng món'), L('As a starter, the salad. As a main, the fish.', 'Khai vị, salad. Món chính, cá.')],
            ['Qu’est-ce que vous avez comme desserts ?', L('asking what there is', 'hỏi quán có gì'), L('What do you have for dessert?', 'Quán có món tráng miệng gì?')],
            ['L’addition, s’il vous plaît. Par carte, c’est possible ?', L('paying', 'thanh toán'), L('The bill, please. Is it possible by card?', 'Cho xin hóa đơn. Trả bằng thẻ được không?')]] },
          { t: 'compare', text: L('Call the waiter Monsieur or Madame, never “garçon” (old-fashioned and rude today). In France, service is included in the prices; a tip is optional.', 'Gọi người phục vụ là Monsieur hoặc Madame, không bao giờ gọi “garçon” (cũ và bất lịch sự ngày nay). Ở Pháp, phí phục vụ đã tính trong giá; tiền boa là tùy ý.') },
          { t: 'mistakes', rows: [
            ['Je prendre un café.', 'Je prends un café.', L('Conjugate the verb: je prends.', 'Chia động từ: je prends.')],
            ['Ils prenent le menu.', 'Ils prennent le menu.', L('Two n’s: prennent.', 'Hai chữ n: prennent.')],
            ['Garçon ! L’addition !', 'Monsieur, l’addition, s’il vous plaît.', L('Polite address and s’il vous plaît.', 'Xưng hô lịch sự và s’il vous plaît.')]] },
        ]),
        text('w08d05-g-e1', 'grammar', 'restaurant', L('Complete with prendre: Je ___ le poisson.', 'Hoàn thành với prendre: Je ___ le poisson.'), ['prends'], L('je prends — silent d and s.', 'je prends — d và s không đọc.'), { frame: 'Je ___ le poisson.' }),
        text('w08d05-g-e2', 'grammar', 'restaurant', L('Complete with prendre: Nous ___ deux cafés.', 'Hoàn thành với prendre: Nous ___ deux cafés.'), ['prenons'], L('nous prenons — one n.', 'nous prenons — một chữ n.'), { frame: 'Nous ___ deux cafés.' }),
        text('w08d05-g-e3', 'grammar', 'restaurant', L('Complete with prendre: Ils ___ le menu.', 'Hoàn thành với prendre: Ils ___ le menu.'), ['prennent'], L('ils prennent — two n’s.', 'ils prennent — hai chữ n.'), { frame: 'Ils ___ le menu.' }),
        mcq('w08d05-g-e4', 'grammar', 'restaurant', L('The waiter asks: “Vous prenez un dessert ?” You want to know what there is. You say:', 'Người phục vụ hỏi: “Vous prenez un dessert ?” Bạn muốn biết có món gì. Bạn nói:'), ['L’addition, s’il vous plaît.', 'Qu’est-ce que vous avez comme desserts ?', 'Bon appétit !'], 1, L('Qu’est-ce que vous avez comme… ?', 'Qu’est-ce que vous avez comme… ?')),
        mcq('w08d05-g-e5', 'grammar', 'restaurant', L('How do you call the waiter politely?', 'Gọi người phục vụ lịch sự thế nào?'), ['Monsieur, s’il vous plaît !', 'Garçon !', 'Hé, toi !'], 0, L('Monsieur / Madame, s’il vous plaît.', 'Monsieur / Madame, s’il vous plaît.')),
        text('w08d05-g-e6', 'grammar', 'restaurant', L('Translate: “The bill, please.”', 'Dịch: “Làm ơn cho xin hóa đơn.”'), ['L’addition, s’il vous plaît.', 'L’addition s’il vous plaît.'], L('L’addition, s’il vous plaît.', 'L’addition, s’il vous plaît.')),
        order('w08d05-g-e7', 'grammar', 'restaurant', L('Put the words in order: “As a starter, I’ll have the soup.”', 'Sắp xếp các từ: “Món khai vị, tôi chọn súp.”'),
          ['En', 'entrée', 'je', 'prends', 'la', 'soupe'], L('En entrée, je prends la soupe.', 'En entrée, je prends la soupe.'), ['soupe', 'prends', 'En', 'la', 'je', 'entrée'], { alts: [['Je', 'prends', 'la', 'soupe', 'en', 'entrée']] }),
      ],
    },
    {
      id: 'w08d05-listen', type: 'listening', skill: 'listening', minutes: { 45: 9, 60: 12 }, outcomes: ['o-order', 'o-restaurant-ask'],
      title: L('Listening: dinner at Chez Lucien', 'Nghe: bữa tối ở nhà hàng Chez Lucien'),
      steps: [
        { id: 'w08d05-l-d1', kind: 'dialogue', heading: L('Three friends at a restaurant', 'Ba người bạn ở nhà hàng'), context: L('Linh, Minh and Bastien have dinner at Chez Lucien, where Paul is a waiter.', 'Linh, Minh và Bastien ăn tối ở nhà hàng Chez Lucien, nơi Paul làm phục vụ.'), lines: [
          { sp: 'Paul', fr: 'Bonsoir ! Vous avez choisi ?', en: 'Good evening! Have you chosen?', vi: 'Chào buổi tối! Quý khách đã chọn món chưa ạ?' },
          { sp: 'Linh', fr: 'Oui. Pour moi, en entrée, la soupe à l’oignon, et en plat, le poisson.', en: 'Yes. For me, as a starter, the onion soup, and as a main, the fish.', vi: 'Rồi ạ. Cho tôi món khai vị là súp hành, món chính là cá.' },
          { sp: 'Bastien', fr: 'Moi, je prends le plat du jour. C’est quoi ?', en: 'I’ll have the dish of the day. What is it?', vi: 'Tôi lấy món của ngày. Món gì vậy?' },
          { sp: 'Paul', fr: 'Un bœuf bourguignon. Et comme boisson ?', en: 'A beef bourguignon. And to drink?', vi: 'Bò hầm vang đỏ ạ. Còn đồ uống?' },
          { sp: 'Minh', fr: 'Une carafe d’eau, s’il vous plaît. Et pour moi, le menu végétarien.', en: 'A jug of water, please. And for me, the vegetarian set menu.', vi: 'Cho một bình nước lọc. Còn tôi thì lấy thực đơn chay.' },
          { sp: 'Paul', fr: 'Très bien. Bon appétit !', en: 'Very good. Enjoy your meal!', vi: 'Vâng ạ. Chúc quý khách ngon miệng!' },
          { sp: 'Linh', fr: '(plus tard) L’addition, s’il vous plaît. Par carte, c’est possible ?', en: '(later) The bill, please. Is it possible by card?', vi: '(lát sau) Cho xin hóa đơn. Trả bằng thẻ được không ạ?' },
          { sp: 'Paul', fr: 'Bien sûr !', en: 'Of course!', vi: 'Tất nhiên ạ!' }],
          glossary: [['la soupe à l’oignon', L('French onion soup', 'súp hành kiểu Pháp')], ['le bœuf bourguignon', L('beef stewed in red wine (a dish from Burgundy)', 'bò hầm rượu vang đỏ (món vùng Bourgogne)')], ['une carafe d’eau', L('a jug of tap water (free in French restaurants)', 'một bình nước máy (miễn phí ở nhà hàng Pháp)')], ['le menu', L('the set menu (a fixed-price meal)', 'thực đơn trọn gói (bữa ăn giá cố định)')]] },
        mcq('w08d05-l-q1', 'listening', 'restaurant', L('What does Linh have as a starter?', 'Linh gọi món khai vị gì?'), ['The fish', 'Onion soup', 'The dish of the day'], 1, L('en entrée, la soupe à l’oignon.', 'en entrée, la soupe à l’oignon.'), { optionsVi: ['Cá', 'Súp hành', 'Món của ngày'] }),
        mcq('w08d05-l-q2', 'listening', 'restaurant', L('What is the dish of the day?', 'Món của ngày là gì?'), ['Beef bourguignon', 'Fish', 'Crêpes'], 0, L('Un bœuf bourguignon.', 'Un bœuf bourguignon.'), { optionsVi: ['Bò hầm vang đỏ', 'Cá', 'Bánh crêpe'] }),
        mcq('w08d05-l-q3', 'listening', 'restaurant', L('How does Linh want to pay?', 'Linh muốn thanh toán thế nào?'), ['By card', 'In cash', 'Bastien pays'], 0, L('Par carte, c’est possible ?', 'Par carte, c’est possible ?'), { optionsVi: ['Bằng thẻ', 'Bằng tiền mặt', 'Bastien trả'] }),
        { id: 'w08d05-l-rep', kind: 'repeat', heading: L('Listen and repeat', 'Nghe và nhắc lại'), items: [
          { fr: 'Je prends le plat du jour.', ipa: 'ʒə pʁɑ̃ lə pla dy ʒuʁ' }, { fr: 'Qu’est-ce que vous avez comme desserts ?', ipa: 'kɛs.kə vu.z‿a.ve kɔm de.sɛʁ' },
          { fr: 'L’addition, s’il vous plaît.', ipa: 'la.di.sjɔ̃ sil vu plɛ' }, { fr: 'Bon appétit !', ipa: 'bɔ.n‿a.pe.ti' }] },
        dictation('w08d05-l-dict1', 'Je prends le poisson.', L('je prends: silent d and s.', 'je prends: d và s không đọc.')),
      ],
    },
    {
      id: 'w08d05-speak', type: 'production', skill: 'speaking', minutes: { 45: 14, 60: 18 }, outcomes: ['o-order', 'o-restaurant-ask'],
      title: L('Speaking: role-plays', 'Nói: đóng vai'),
      steps: [
        { id: 'w08d05-s1', kind: 'speak', skill: 'speaking', prompt: L('The waiter asks if you have chosen. Order a starter and a main course.', 'Người phục vụ hỏi bạn đã chọn món chưa. Gọi một món khai vị và một món chính.'),
          question: 'Bonsoir ! Vous avez choisi ?', reference: 'Oui. En entrée, je prends la salade, et en plat, le poisson, s’il vous plaît.' },
        { id: 'w08d05-s2', kind: 'speak', skill: 'speaking', prompt: L('The waiter offers dessert. Ask what desserts they have, then choose one.', 'Người phục vụ mời món tráng miệng. Hỏi quán có những món tráng miệng gì, rồi chọn một món.'),
          question: 'Vous prenez un dessert ?', reference: 'Oui ! Qu’est-ce que vous avez comme desserts ? … Une tarte aux pommes, s’il vous plaît.' },
        { id: 'w08d05-s3', kind: 'speak', skill: 'speaking', prompt: L('At a bakery counter, order a coffee and a croissant to take away.', 'Ở quầy tiệm bánh, gọi một ly cà phê và một bánh sừng bò mang đi.'),
          question: 'Bonjour ! Sur place ou à emporter ?', reference: 'À emporter, s’il vous plaît. Un café et un croissant.' },
        { id: 'w08d05-s4', kind: 'speak', skill: 'speaking', optional45: true, prompt: L('Ask for the bill and whether you can pay by card.', 'Xin hóa đơn và hỏi có thể trả bằng thẻ không.'),
          question: 'Autre chose ?', reference: 'Non merci. L’addition, s’il vous plaît. Par carte, c’est possible ?' },
      ],
    },
    {
      id: 'w08d05-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 7, 60: 10 }, outcomes: ['o-prendre'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        match('w08d05-c1', 'grammar', 'restaurant', L('Match each pronoun with its form of prendre.', 'Nối mỗi đại từ với dạng của prendre.'),
          [['je', L('prends', 'prends')], ['il', L('prend', 'prend')], ['nous', L('prenons', 'prenons')], ['vous', L('prenez', 'prenez')], ['ils', L('prennent', 'prennent')]],
          L('prends, prend, prenons, prenez, prennent.', 'prends, prend, prenons, prenez, prennent.')),
        mcq('w08d05-c2', 'grammar', 'restaurant', L('“Sur place ou à emporter ?” You want to eat there. You answer:', '“Sur place ou à emporter ?” Bạn muốn ăn tại chỗ. Bạn trả lời:'), ['À emporter.', 'L’addition.', 'Sur place.'], 2, L('Sur place = to eat in.', 'Sur place = ăn tại chỗ.')),
        mcq('w08d05-c3', 'grammar', 'partitive', L('Review from day 4: Je voudrais … eau, s’il vous plaît.', 'Ôn ngày 4: Je voudrais … eau, s’il vous plaît.'), ['de l’', 'du', 'la'], 0, L('An amount, before a vowel: de l’eau.', 'Một lượng, trước nguyên âm: de l’eau.')),
      ],
    },
  ],
};

day.provenance.created = '2026-11-30';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-11-30', by: 'Claude (AI acting as French teacher) + automated QA', notes: "The spelling note on dessert wrongly said “one s” and its Vietnamese version was garbled; rewritten (two s’s; désert = desert). Answers rebalanced (75% → 38%). Checked: entrée = starter in France; service included, tip optional; carafe d’eau free." };

require('./_culture')(day);
module.exports = day;
