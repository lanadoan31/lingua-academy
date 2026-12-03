// Week 8 · Day 1 — Partitive articles du, de la, de l’, des; food; boire. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-pain', fr: 'pain', pos: 'noun', gender: 'm', article: 'le', plural: 'pains', ipa: 'pɛ̃', en: 'bread', vi: 'bánh mì',
    ex: { fr: 'Le matin, je mange du pain.', en: 'In the morning, I eat bread.', vi: 'Buổi sáng, tôi ăn bánh mì.' }, note: null },
  { id: 'v-eau', fr: 'eau', pos: 'noun', gender: 'f', article: 'l’', plural: 'eaux', ipa: 'o', en: 'water', vi: 'nước',
    ex: { fr: 'Je voudrais de l’eau, s’il vous plaît.', en: 'I would like some water, please.', vi: 'Làm ơn cho tôi xin ít nước.' }, note: L('Feminine, despite the -eau ending: l’eau, de l’eau.', 'Giống cái, dù kết thúc bằng -eau: l’eau, de l’eau.') },
  { id: 'v-lait', fr: 'lait', pos: 'noun', gender: 'm', article: 'le', plural: 'laits', ipa: 'lɛ', en: 'milk', vi: 'sữa',
    ex: { fr: 'Tu prends du lait dans ton café ?', en: 'Do you take milk in your coffee?', vi: 'Bạn có cho sữa vào cà phê không?' }, note: L('The t is silent.', 'Chữ t không đọc.') },
  { id: 'v-fromage', fr: 'fromage', pos: 'noun', gender: 'm', article: 'le', plural: 'fromages', ipa: 'fʁɔ.maʒ', en: 'cheese', vi: 'phô mai',
    ex: { fr: 'En France, il y a beaucoup de fromages.', en: 'In France, there are lots of cheeses.', vi: 'Ở Pháp có rất nhiều loại phô mai.' }, note: L('-age: masculine.', '-age: giống đực.') },
  { id: 'v-viande', fr: 'viande', pos: 'noun', gender: 'f', article: 'la', plural: 'viandes', ipa: 'vjɑ̃d', en: 'meat', vi: 'thịt',
    ex: { fr: 'Paul ne mange pas de viande.', en: 'Paul doesn’t eat meat.', vi: 'Paul không ăn thịt.' }, note: null },
  { id: 'v-poisson', fr: 'poisson', pos: 'noun', gender: 'm', article: 'le', plural: 'poissons', ipa: 'pwa.sɔ̃', en: 'fish', vi: 'cá',
    ex: { fr: 'Le vendredi, nous mangeons du poisson.', en: 'On Fridays, we eat fish.', vi: 'Thứ Sáu nào chúng tôi cũng ăn cá.' },
    note: L('Careful: poisson [pwa.sɔ̃] = fish; poison [pwa.zɔ̃] = poison!', 'Cẩn thận: poisson [pwa.sɔ̃] = cá; poison [pwa.zɔ̃] = thuốc độc!') },
  { id: 'v-riz', fr: 'riz', pos: 'noun', gender: 'm', article: 'le', plural: 'riz', ipa: 'ʁi', en: 'rice', vi: 'gạo, cơm',
    ex: { fr: 'Chez moi, on mange du riz tous les jours.', en: 'At home, we eat rice every day.', vi: 'Ở nhà tôi, ngày nào cũng ăn cơm.' }, note: L('The z is silent.', 'Chữ z không đọc.') },
  { id: 'v-the', fr: 'thé', pos: 'noun', gender: 'm', article: 'le', plural: 'thés', ipa: 'te', en: 'tea', vi: 'trà, chè',
    ex: { fr: 'Je bois du thé vert.', en: 'I drink green tea.', vi: 'Tôi uống trà xanh.' }, note: null },
  { id: 'v-sucre', fr: 'sucre', pos: 'noun', gender: 'm', article: 'le', plural: 'sucres', ipa: 'sykʁ', en: 'sugar', vi: 'đường',
    ex: { fr: 'Du sucre ? — Non merci.', en: 'Sugar? — No, thank you.', vi: 'Thêm đường không? — Không, cảm ơn.' }, note: null },
  { id: 'v-boire', fr: 'boire', pos: 'verb', ipa: 'bwaʁ', en: 'to drink', vi: 'uống',
    ex: { fr: 'Nous buvons du café le matin.', en: 'We drink coffee in the morning.', vi: 'Chúng tôi uống cà phê vào buổi sáng.' },
    conj: L('je bois, tu bois, il/elle/on boit, nous buvons, vous buvez, ils/elles boivent', 'je bois, tu bois, il/elle/on boit, nous buvons, vous buvez, ils/elles boivent'),
    note: L('Irregular: learn the forms by heart.', 'Bất quy tắc: hãy học thuộc các dạng.') },
];

const day = {
  ...meta(8, 1, 'a1', L('Food and drink: du, de la, de l’, des', 'Đồ ăn và thức uống: du, de la, de l’, des')),
  prerequisites: ['fr-a1-w07-d06'],
  outcomes: [
    { id: 'o-partitive', ...L('Use du, de la, de l’ and des for an amount of food or drink.', 'Dùng du, de la, de l’ và des cho một lượng đồ ăn, thức uống.') },
    { id: 'o-partitive-neg', ...L('Use pas de after a negative verb: je ne mange pas de viande.', 'Dùng pas de sau động từ phủ định: je ne mange pas de viande.') },
    { id: 'o-boire', ...L('Conjugate boire and talk about what you eat and drink.', 'Chia động từ boire và nói về những gì bạn ăn, uống.') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w08d01-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 6, 60: 8 }, outcomes: ['o-boire'],
      title: L('New words: food and drink', 'Từ mới: đồ ăn và thức uống'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w08d01-v-match', 'vocabulary', 'food', L('Match each word with its meaning.', 'Nối mỗi từ với nghĩa của nó.'),
          [['le pain', L('bread', 'bánh mì')], ['l’eau', L('water', 'nước')], ['le fromage', L('cheese', 'phô mai')],
           ['la viande', L('meat', 'thịt')], ['le poisson', L('fish', 'cá')], ['le riz', L('rice', 'cơm, gạo')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w08d01-v-e1', 'vocabulary', 'food', L('Which one is a drink?', 'Cái nào là đồ uống?'), ['le pain', 'le lait', 'la viande'], 1, L('le lait — milk.', 'le lait — sữa.')),
      ],
    },
    {
      id: 'w08d01-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 15, 60: 19 }, outcomes: ['o-partitive', 'o-partitive-neg', 'o-boire'],
      title: L('Grammar: partitive articles', 'Ngữ pháp: mạo từ bộ phận'),
      grammarTopic: { id: 'g-partitive', level: 'a1', title: L('Partitive articles du, de la, de l’, des; pas de', 'Mạo từ bộ phận du, de la, de l’, des; pas de') },
      steps: [
        info('w08d01-g-i1', L('Some bread, some water', 'Một ít bánh mì, một ít nước'), [
          { t: 'objective', text: L('By the end of this lesson you can say what you eat and drink, and what you don’t.', 'Cuối bài, bạn có thể nói mình ăn, uống gì và không ăn, uống gì.') },
          { t: 'p', text: L('For an unspecified amount of something you can’t count — bread, water, cheese — French uses a partitive article. English often uses “some” or nothing; Vietnamese uses nothing or “ít”.', 'Với một lượng không xác định của thứ không đếm được — bánh mì, nước, phô mai — tiếng Pháp dùng mạo từ bộ phận. Tiếng Anh thường dùng “some” hoặc không dùng gì; tiếng Việt không dùng gì hoặc dùng “ít”.') },
          { t: 'table', head: [L('Noun', 'Danh từ'), L('Article', 'Mạo từ'), L('Example', 'Ví dụ')], rows: [
            [L('masculine', 'giống đực'), 'du', 'du pain, du fromage'], [L('feminine', 'giống cái'), 'de la', 'de la viande, de la musique'],
            [L('before a vowel or silent h', 'trước nguyên âm hoặc h câm'), 'de l’', 'de l’eau, de l’huile'], [L('plural', 'số nhiều'), 'des', 'des pâtes, des légumes']] },
          { t: 'tip', text: L('du = de + le, joined into one word. Never write “de le”.', 'du = de + le, gộp thành một từ. Không bao giờ viết “de le”.') },
        ]),
        info('w08d01-g-i2', L('le, un or du?', 'le, un hay du?'), [
          { t: 'examples', rows: [
            ['J’aime le fromage.', L('likes and dislikes, in general: le / la / les', 'thích, ghét nói chung: le / la / les')],
            ['Je mange du fromage.', L('an amount of it: du / de la / de l’', 'một lượng nào đó: du / de la / de l’')],
            ['Je mange un fromage entier !', L('one whole countable item: un / une', 'một vật nguyên vẹn, đếm được: un / une')],
            ['Je ne mange pas de fromage.', L('after a negative verb: de / d’', 'sau động từ phủ định: de / d’')]] },
          { t: 'p', text: L('After a negative verb, du, de la, de l’ and des all become de (d’ before a vowel), like un / une in week 7 — and, as in week 7, not after être: Ce n’est pas du thé, c’est du café.', 'Sau động từ phủ định, du, de la, de l’ và des đều thành de (d’ trước nguyên âm), giống un / une ở tuần 7 — và cũng như ở tuần 7, không đổi sau être: Ce n’est pas du thé, c’est du café.') },
          { t: 'conj', verb: 'boire', rows: [
            ['je bois', 'ʒə bwa', L('I drink', 'tôi uống')], ['tu bois', 'ty bwa', L('you drink', 'bạn uống')], ['il / elle / on boit', 'il bwa', L('he / she drinks', 'anh ấy / cô ấy uống')],
            ['nous buvons', 'nu by.vɔ̃', L('we drink', 'chúng tôi uống')], ['vous buvez', 'vu by.ve', L('you drink', 'các bạn uống')], ['ils / elles boivent', 'il bwav', L('they drink', 'họ uống')]] },
          { t: 'mistakes', rows: [
            ['Je mange de le pain.', 'Je mange du pain.', L('de + le = du.', 'de + le = du.')],
            ['Je bois de la eau.', 'Je bois de l’eau.', L('Before a vowel: de l’.', 'Trước nguyên âm: de l’.')],
            ['J’aime du café.', 'J’aime le café.', L('Likes in general: le.', 'Thích nói chung: le.')],
            ['Je ne bois pas du lait.', 'Je ne bois pas de lait.', L('After a negative: de.', 'Sau phủ định: de.')]] },
        ]),
        mcq('w08d01-g-e1', 'grammar', 'partitive', L('Je mange … pain.', 'Je mange … pain.'), ['de la', 'du', 'des'], 1, L('pain is masculine: du pain.', 'pain là giống đực: du pain.')),
        mcq('w08d01-g-e2', 'grammar', 'partitive', L('Elle mange … viande.', 'Elle mange … viande.'), ['de la', 'du', 'de l’'], 0, L('viande is feminine: de la viande.', 'viande là giống cái: de la viande.')),
        mcq('w08d01-g-e3', 'grammar', 'partitive', L('Nous buvons … eau.', 'Nous buvons … eau.'), ['de la', 'du', 'de l’'], 2, L('Before a vowel: de l’eau.', 'Trước nguyên âm: de l’eau.')),
        text('w08d01-g-e4', 'grammar', 'partitive', L('Complete: Il y a ___ fromage dans la cuisine.', 'Hoàn thành: Il y a ___ fromage dans la cuisine.'), ['du'], L('fromage (m): du fromage.', 'fromage (đ): du fromage.'), { frame: 'Il y a ___ fromage dans la cuisine.' }),
        text('w08d01-g-e5', 'grammar', 'partitive', L('Make it negative: Je bois du lait. → Je ne bois pas ___ lait.', 'Chuyển sang phủ định: Je bois du lait. → Je ne bois pas ___ lait.'), ['de'], L('After a negative: de.', 'Sau phủ định: de.'), { frame: 'Je ne bois pas ___ lait.' }),
        mcq('w08d01-g-e6', 'grammar', 'partitive', L('J’adore … poisson !', 'J’adore … poisson !'), ['le', 'du', 'de'], 0, L('Likes in general: le poisson.', 'Thích nói chung: le poisson.')),
        text('w08d01-g-e7', 'grammar', 'food', L('Complete with boire: Nous ___ du thé.', 'Hoàn thành với boire: Nous ___ du thé.'), ['buvons'], L('nous buvons — irregular.', 'nous buvons — bất quy tắc.'), { frame: 'Nous ___ du thé.' }),
        text('w08d01-g-e8', 'grammar', 'food', L('Complete with boire: Ils ___ de l’eau.', 'Hoàn thành với boire: Ils ___ de l’eau.'), ['boivent'], L('ils boivent [bwav].', 'ils boivent [bwav].'), { frame: 'Ils ___ de l’eau.' }),
        text('w08d01-g-e9', 'grammar', 'partitive', L('Translate: “I don’t eat meat.”', 'Dịch: “Tôi không ăn thịt.”'), ['Je ne mange pas de viande.'], L('pas de viande.', 'pas de viande.')),
        order('w08d01-g-e10', 'grammar', 'partitive', L('Put the words in order: “I would like some water, please.”', 'Sắp xếp các từ: “Làm ơn cho tôi xin ít nước.”'),
          ['Je', 'voudrais', 'de', 'l’eau', 's’il', 'vous', 'plaît'], L('Je voudrais de l’eau, s’il vous plaît.', 'Je voudrais de l’eau, s’il vous plaît.'), ['plaît', 'de', 'Je', 's’il', 'l’eau', 'voudrais', 'vous'], { alts: [['S’il', 'vous', 'plaît', 'je', 'voudrais', 'de', 'l’eau']] }),
      ],
    },
    {
      id: 'w08d01-pron', type: 'pronunciation', skill: 'pronunciation', minutes: { 45: 9, 60: 12 }, outcomes: ['o-partitive'],
      title: L('Pronunciation: du, des, de', 'Phát âm: du, des, de'),
      steps: [
        info('w08d01-p-i1', L('Three small words', 'Ba từ nhỏ'), [
          { t: 'p', text: L('du [dy] has the French u (lips rounded, tongue forward); des [de] has a closed e; de [də] has a short, neutral vowel. Listening to this small word tells you singular, plural or negative.', 'du [dy] có âm u kiểu Pháp (môi tròn, lưỡi đưa ra trước); des [de] có âm e khép; de [də] có nguyên âm ngắn, trung tính. Nghe từ nhỏ này giúp bạn biết số ít, số nhiều hay phủ định.') },
          { t: 'say', items: [['du pain', 'dy pɛ̃'], ['des pâtes', 'de pat'], ['pas de pain', 'pa də pɛ̃'], ['de l’eau', 'də lo']] },
          { t: 'tip', text: L('Vietnamese speakers: du is not “đu” — round your lips as for “u” but say “i” behind them: [y].', 'Người Việt: du không phải “đu” — tròn môi như khi nói “u” nhưng phát âm “i” phía sau: [y].') },
        ]),
        { id: 'w08d01-p-rep', kind: 'repeat', heading: L('Listen and repeat', 'Nghe và nhắc lại'), items: [
          { fr: 'du pain, du fromage, du poisson', ipa: 'dy pɛ̃ dy fʁɔ.maʒ dy pwa.sɔ̃' }, { fr: 'de la viande, de l’eau', ipa: 'də la vjɑ̃d də lo' },
          { fr: 'Je bois du thé.', ipa: 'ʒə bwa dy te' }, { fr: 'Nous buvons de l’eau.', ipa: 'nu by.vɔ̃ də lo' }] },
        mcq('w08d01-p-e1', 'listening', 'partitive', L('Listen. Which do you hear?', 'Nghe. Bạn nghe thấy gì?'), ['du pain', 'des pains', 'de pain'], 0, L('[dy pɛ̃]: du pain.', '[dy pɛ̃]: du pain.'), { audio: 'Je mange du pain.' }),
        mcq('w08d01-p-e2', 'listening', 'partitive', L('Listen. Does the person eat meat?', 'Nghe. Người đó có ăn thịt không?'), ['yes', 'no'], 1, L('pas de viande: no.', 'pas de viande: không.'), { audio: 'Je ne mange pas de viande.', optionsVi: ['có', 'không'] }),
        mcq('w08d01-p-e3', 'listening', 'food', L('Listen. Fish or poison?', 'Nghe. Cá hay thuốc độc?'), ['fish (poisson)', 'poison (poison)'], 0, L('[pwa.sɔ̃] with [s]: poisson, fish. Phew!', '[pwa.sɔ̃] với âm [s]: poisson, cá. May quá!'), { audio: 'C’est du poisson.', optionsVi: ['cá (poisson)', 'thuốc độc (poison)'] }),
        mcq('w08d01-p-e4', 'listening', 'food', L('Listen. Which form of boire?', 'Nghe. Dạng nào của boire?'), ['buvez', 'buvons', 'boivent'], 1, L('[by.vɔ̃]: nous buvons.', '[by.vɔ̃]: nous buvons.'), { audio: 'Nous buvons du café.' }),
      ],
    },
    {
      id: 'w08d01-listen', type: 'listening', skill: 'listening', minutes: { 45: 5, 60: 7 }, outcomes: ['o-partitive', 'o-partitive-neg'],
      title: L('Listening: a vegetarian flatmate', 'Nghe: người ở ghép ăn chay'),
      steps: [
        { id: 'w08d01-l-d1', kind: 'dialogue', heading: L('What’s for dinner?', 'Tối nay ăn gì?'), context: L('Kenji is cooking for the flat-share and asks Paul.', 'Kenji nấu ăn cho cả căn hộ và hỏi Paul.'), lines: [
          { sp: 'Kenji', fr: 'Ce soir, je cuisine du poisson avec du riz. Tu manges du poisson, Paul ?', en: 'Tonight I’m cooking fish with rice. Do you eat fish, Paul?', vi: 'Tối nay mình nấu cá với cơm. Paul có ăn cá không?' },
          { sp: 'Paul', fr: 'Non, désolé, je suis végétarien : je ne mange pas de viande et pas de poisson.', en: 'No, sorry, I’m vegetarian: I don’t eat meat or fish.', vi: 'Không, xin lỗi, mình ăn chay: mình không ăn thịt cũng không ăn cá.' },
          { sp: 'Kenji', fr: 'Pas de problème ! Il y a des légumes et du fromage.', en: 'No problem! There are vegetables and cheese.', vi: 'Không sao! Có rau và phô mai.' },
          { sp: 'Paul', fr: 'Parfait. Et je bois de l’eau, pas de vin. Je travaille demain !', en: 'Perfect. And I’ll drink water, no wine. I’m working tomorrow!', vi: 'Tuyệt. Mình sẽ uống nước, không uống rượu vang. Mai mình đi làm!' }],
          glossary: [['végétarien / végétarienne', L('vegetarian', 'người ăn chay')], ['des légumes', L('vegetables', 'rau củ')], ['le vin', L('wine', 'rượu vang')]] },
        mcq('w08d01-l-q1', 'listening', 'food', L('What is Kenji cooking?', 'Kenji nấu món gì?'), ['Meat and pasta', 'Fish with rice', 'Soup'], 1, L('du poisson avec du riz.', 'du poisson avec du riz.'), { optionsVi: ['Thịt và mì Ý', 'Cá với cơm', 'Súp'] }),
        mcq('w08d01-l-q2', 'listening', 'partitive', L('What doesn’t Paul eat?', 'Paul không ăn gì?'), ['Cheese', 'Vegetables', 'Meat and fish'], 2, L('je ne mange pas de viande et pas de poisson.', 'je ne mange pas de viande et pas de poisson.'), { optionsVi: ['Phô mai', 'Rau củ', 'Thịt và cá'] }),
        dictation('w08d01-l-dict1', 'Je ne mange pas de viande.', L('pas de: no du / de la after the negative.', 'pas de: không dùng du / de la sau phủ định.')),
      ],
    },
    {
      id: 'w08d01-produce', type: 'production', skill: 'writing', minutes: { 45: 5, 60: 7 }, outcomes: ['o-partitive', 'o-boire'],
      title: L('Writing and speaking: what you eat and drink', 'Viết và nói: bạn ăn uống gì'),
      steps: [
        { id: 'w08d01-w1', kind: 'write', skill: 'writing',
          prompt: L('Write 3 sentences: what you eat for breakfast, what you drink, and one thing you don’t eat or drink.', 'Viết 3 câu: bạn ăn gì vào bữa sáng, bạn uống gì, và một thứ bạn không ăn hoặc không uống.'),
          model: 'Le matin, je mange du pain et du fromage. Je bois du thé vert. Je ne bois pas de lait.',
          hints: [
            { re: "(?<![a-zà-ÿœ])(du |de la |de l['’] ?|des )[a-zà-ÿœ]", label: L('A partitive article.', 'Đã có mạo từ bộ phận.'), miss: L('Use du, de la, de l’ or des: je mange du pain…', 'Dùng du, de la, de l’ hoặc des: je mange du pain…') },
            { re: '\\b(bois|boit|buvons|buvez|boivent)\\b', label: L('A form of boire.', 'Đã có một dạng của boire.'), miss: L('Say what you drink: je bois…', 'Nói bạn uống gì: je bois…') },
            { re: "\\bpas d(e|['’])", label: L('pas de after a negative.', 'Đã có pas de sau phủ định.'), miss: L('Add something you don’t eat or drink: je ne bois pas de…', 'Thêm thứ bạn không ăn, uống: je ne bois pas de…') }],
          checklist: [L('du (m), de la (f), de l’ (vowel), des (plural).', 'du (đ), de la (c), de l’ (nguyên âm), des (số nhiều).'), L('After a negative verb: de / d’.', 'Sau động từ phủ định: de / d’.'), L('Likes in general take le / la: j’aime le thé.', 'Thích nói chung dùng le / la: j’aime le thé.')] },
        { id: 'w08d01-s1', kind: 'speak', skill: 'speaking', optional45: true,
          prompt: L('A friend asks what you drink in the morning. Answer.', 'Một người bạn hỏi buổi sáng bạn uống gì. Trả lời.'),
          question: 'Qu’est-ce que tu bois le matin ?', reference: 'Le matin, je bois du café avec du lait. Et toi ?' },
      ],
    },
    {
      id: 'w08d01-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 5, 60: 7 }, outcomes: ['o-partitive'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        match('w08d01-c1', 'grammar', 'partitive', L('Match each noun with its partitive article.', 'Nối mỗi danh từ với mạo từ bộ phận của nó.'),
          [['pain', L('du pain', 'du pain')], ['viande', L('de la viande', 'de la viande')], ['eau', L('de l’eau', 'de l’eau')], ['légumes', L('des légumes', 'des légumes')]],
          L('du (m), de la (f), de l’ (vowel), des (plural).', 'du (đ), de la (c), de l’ (nguyên âm), des (số nhiều).')),
        text('w08d01-c2', 'grammar', 'food', L('Complete with boire: Tu ___ du café ?', 'Hoàn thành với boire: Tu ___ du café ?'), ['bois'], L('tu bois.', 'tu bois.'), { frame: 'Tu ___ du café ?' }),
        mcq('w08d01-c3', 'grammar', 'negation', L('Review from week 7: Il n’y a pas … sucre.', 'Ôn tuần 7: Il n’y a pas … sucre.'), ['du', 'de', 'le'], 1, L('After a negative: de.', 'Sau phủ định: de.')),
      ],
    },
  ],
};

day.provenance.created = '2026-11-30';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-11-30', by: 'Claude (AI acting as French teacher) + automated QA', notes: "A word-order exercise had a comma token (it produced “l’eau , s’il”); removed. An exercise used frigo (not taught); now cuisine. Answers rebalanced (58% → 50%). Checked: du = de + le; de l’ before a vowel; le for general likes; de after a negative; boire forms and IPA." };

require('./_culture')(day);
module.exports = day;
