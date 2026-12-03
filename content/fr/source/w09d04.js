// Week 9 · Day 4 — Il y a or c’est? Describing a neighbourhood; writing “Mon quartier”. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-quartier', fr: 'quartier', pos: 'noun', gender: 'm', article: 'le', plural: 'quartiers', ipa: 'kaʁ.tje', en: 'neighbourhood, district', vi: 'khu phố, khu vực',
    ex: { fr: 'J’aime mon quartier.', en: 'I like my neighbourhood.', vi: 'Tôi thích khu phố của tôi.' }, note: null },
  { id: 'v-magasin', fr: 'magasin', pos: 'noun', gender: 'm', article: 'le', plural: 'magasins', ipa: 'ma.ɡa.zɛ̃', en: 'shop, store', vi: 'cửa hàng',
    ex: { fr: 'Il y a beaucoup de magasins dans le centre.', en: 'There are lots of shops in the centre.', vi: 'Ở trung tâm có nhiều cửa hàng.' }, note: null },
  { id: 'v-boulangerie', fr: 'boulangerie', pos: 'noun', gender: 'f', article: 'la', plural: 'boulangeries', ipa: 'bu.lɑ̃ʒ.ʁi', en: 'bakery', vi: 'tiệm bánh mì',
    ex: { fr: 'La boulangerie est au coin de la rue.', en: 'The bakery is on the corner of the street.', vi: 'Tiệm bánh mì ở góc phố.' }, note: L('le boulanger / la boulangère = the baker.', 'le boulanger / la boulangère = người làm bánh mì.') },
  { id: 'v-marche', fr: 'marché', pos: 'noun', gender: 'm', article: 'le', plural: 'marchés', ipa: 'maʁ.ʃe', en: 'market', vi: 'chợ',
    ex: { fr: 'Le marché est le samedi matin.', en: 'The market is on Saturday mornings.', vi: 'Chợ họp vào sáng thứ bảy.' }, note: null },
  { id: 'v-centreville', fr: 'centre-ville', pos: 'noun', gender: 'm', article: 'le', plural: 'centres-villes', ipa: 'sɑ̃.tʁə.vil', en: 'town centre, city centre', vi: 'trung tâm thành phố',
    ex: { fr: 'Je travaille dans le centre-ville.', en: 'I work in the city centre.', vi: 'Tôi làm việc ở trung tâm thành phố.' }, note: null },
  { id: 'v-immeuble', fr: 'immeuble', pos: 'noun', gender: 'm', article: 'l’', plural: 'immeubles', ipa: 'i.mœbl', en: 'building, block of flats', vi: 'tòa nhà, chung cư',
    ex: { fr: 'Mon immeuble est vieux.', en: 'My building is old.', vi: 'Tòa nhà của tôi cũ.' }, note: L('Masculine, even though it ends in -e.', 'Giống đực, dù kết thúc bằng -e.') },
  { id: 'v-bruyant', fr: 'bruyant', pos: 'adjective', ipa: 'bʁɥi.jɑ̃', en: 'noisy', vi: 'ồn ào',
    ex: { fr: 'La rue est bruyante le soir.', en: 'The street is noisy in the evening.', vi: 'Con phố ồn ào vào buổi tối.' }, note: L('Feminine: bruyante [bʁɥi.jɑ̃t].', 'Giống cái: bruyante [bʁɥi.jɑ̃t].') },
  { id: 'v-tranquille', fr: 'tranquille', pos: 'adjective', ipa: 'tʁɑ̃.kil', en: 'quiet, peaceful', vi: 'yên tĩnh',
    ex: { fr: 'C’est un quartier tranquille.', en: 'It’s a quiet neighbourhood.', vi: 'Đó là một khu phố yên tĩnh.' }, note: L('Same form for masculine and feminine. -ille here is said [il].', 'Giống đực và giống cái giống nhau. -ille ở đây đọc là [il].') },
];

const day = {
  ...meta(9, 4, 'a1', L('Il y a or c’est? Describing your neighbourhood', 'Il y a hay c’est? Miêu tả khu phố của bạn')),
  prerequisites: ['fr-a1-w09-d03'],
  outcomes: [
    { id: 'o-ilya-cest', ...L('Choose between il y a (what is there) and c’est (what it is, what it’s like).', 'Chọn giữa il y a (có gì) và c’est (đó là gì, như thế nào).') },
    { id: 'o-write-quartier', ...L('Write a short description of your neighbourhood (about 60 words).', 'Viết một đoạn ngắn miêu tả khu phố của bạn (khoảng 60 từ).') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w09d04-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 6, 60: 8 }, outcomes: ['o-write-quartier'],
      title: L('New words: the neighbourhood', 'Từ mới: khu phố'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w09d04-v-match', 'vocabulary', 'town', L('Match each word with its meaning.', 'Nối mỗi từ với nghĩa của nó.'),
          [['le quartier', L('the neighbourhood', 'khu phố')], ['le magasin', L('the shop', 'cửa hàng')], ['la boulangerie', L('the bakery', 'tiệm bánh mì')],
           ['le marché', L('the market', 'chợ')], ['bruyant', L('noisy', 'ồn ào')], ['tranquille', L('quiet', 'yên tĩnh')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w09d04-v-e1', 'vocabulary', 'town', L('“Un immeuble” is…', '“Un immeuble” là…'), ['a building, a block of flats', 'a piece of furniture', 'a shop'], 0, L('un immeuble = a building. (Furniture = un meuble.)', 'un immeuble = một tòa nhà. (Đồ nội thất = un meuble.)'), { optionsVi: ['một tòa nhà, chung cư', 'một món đồ nội thất', 'một cửa hàng'] }),
      ],
    },
    {
      id: 'w09d04-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 12, 60: 15 }, outcomes: ['o-ilya-cest'],
      title: L('Grammar: il y a or c’est?', 'Ngữ pháp: il y a hay c’est?'),
      grammarTopic: { id: 'g-ilya-cest', level: 'a1', title: L('Il y a / il n’y a pas de vs c’est', 'Il y a / il n’y a pas de và c’est') },
      steps: [
        info('w09d04-g-i1', L('Two different jobs', 'Hai chức năng khác nhau'), [
          { t: 'objective', text: L('By the end of this lesson you can say what there is in a place and what it is like.', 'Cuối bài, bạn có thể nói ở một nơi có gì và nơi đó như thế nào.') },
          { t: 'table', head: [L('Use', 'Dùng'), L('Structure', 'Cấu trúc'), L('Example', 'Ví dụ')], rows: [
            [L('Say what exists, what is there', 'Nói có cái gì, ở đâu có gì'), L('il y a + un / une / des + noun', 'il y a + un / une / des + danh từ'), 'Il y a une boulangerie dans ma rue.'],
            [L('Say what is not there', 'Nói không có cái gì'), L('il n’y a pas de / d’ + noun', 'il n’y a pas de / d’ + danh từ'), 'Il n’y a pas de cinéma.'],
            [L('Identify something', 'Xác định cái gì'), L('c’est + un / une / le / la + noun', 'c’est + un / une / le / la + danh từ'), 'C’est la gare de la Part-Dieu.'],
            [L('Describe, give an opinion', 'Miêu tả, nêu ý kiến'), L('c’est + adjective', 'c’est + tính từ'), 'C’est tranquille. C’est agréable.']] },
          { t: 'p', text: L('A neighbourhood description often uses both: first il y a (what is there), then c’est (what it is like).', 'Một đoạn miêu tả khu phố thường dùng cả hai: trước tiên il y a (có gì), sau đó c’est (như thế nào).') },
          { t: 'examples', rows: [
            ['Il y a un parc. C’est très agréable.', L('There is a park. It’s very pleasant.', 'Có một công viên. Rất dễ chịu.')],
            ['C’est un quartier bruyant : il y a beaucoup de bars.', L('It’s a noisy neighbourhood: there are lots of bars.', 'Đó là một khu phố ồn ào: có nhiều quán bar.')],
            ['Est-ce qu’il y a une pharmacie près d’ici ?', L('Is there a pharmacy near here?', 'Gần đây có hiệu thuốc không?')]] },
          { t: 'mistakes', rows: [
            ['C’est une boulangerie dans ma rue.', 'Il y a une boulangerie dans ma rue.', L('Saying what is there → il y a.', 'Nói có cái gì → il y a.')],
            ['Il y a tranquille.', 'C’est tranquille.', L('Adjective → c’est.', 'Tính từ → c’est.')],
            ['Il n’y a pas un cinéma.', 'Il n’y a pas de cinéma.', L('After a negative: pas de (week 7).', 'Sau phủ định: pas de (tuần 7).')]] },
          { t: 'tip', text: L('In speech you will often hear “y a pas de…” or “y a…”: the il and the ne disappear. Write il n’y a pas de.', 'Khi nói, bạn sẽ thường nghe “y a pas de…” hoặc “y a…”: il và ne biến mất. Khi viết, hãy viết il n’y a pas de.') },
        ]),
        mcq('w09d04-g-e1', 'grammar', 'il-y-a', L('… une boulangerie dans ma rue.', '… une boulangerie dans ma rue.'), ['Il y a', 'C’est', 'Ce sont'], 0, L('Saying what is there: il y a.', 'Nói có cái gì: il y a.')),
        mcq('w09d04-g-e2', 'grammar', 'il-y-a', L('Mon quartier ? … très tranquille.', 'Mon quartier ? … très tranquille.'), ['Il y a', 'C’est', 'Ce sont'], 1, L('Describing with an adjective: c’est.', 'Miêu tả bằng tính từ: c’est.')),
        mcq('w09d04-g-e3', 'grammar', 'il-y-a', L('Qu’est-ce que c’est ? — … la gare de la Part-Dieu.', 'Qu’est-ce que c’est ? — … la gare de la Part-Dieu.'), ['Il y a', 'Elle est', 'C’est'], 2, L('Identifying: c’est + la + noun.', 'Xác định: c’est + la + danh từ.')),
        text('w09d04-g-e4', 'grammar', 'negation', L('Make it negative: Il y a une piscine.', 'Chuyển sang phủ định: Il y a une piscine.'), ['Il n’y a pas de piscine.'], L('il n’y a pas de + noun.', 'il n’y a pas de + danh từ.')),
        text('w09d04-g-e5', 'grammar', 'il-y-a', L('Complete: Dans ma rue, il y a ___ magasins.', 'Hoàn thành: Dans ma rue, il y a ___ magasins.'), ['des', 'beaucoup de', 'trois', 'deux'], L('il y a des magasins (plural, not counted).', 'il y a des magasins (số nhiều, không đếm cụ thể).'), { frame: 'Dans ma rue, il y a ___ magasins.' }),
        text('w09d04-g-e6', 'grammar', 'il-y-a', L('Translate: “Is there a bank near here?” (près d’ici)', 'Dịch: “Gần đây có ngân hàng không?” (près d’ici)'), ['Est-ce qu’il y a une banque près d’ici ?', 'Il y a une banque près d’ici ?', 'Y a-t-il une banque près d’ici ?'], L('Est-ce qu’il y a une banque près d’ici ?', 'Est-ce qu’il y a une banque près d’ici ?')),
        order('w09d04-g-e7', 'grammar', 'negation', L('Put the words in order: “There is no cinema in my neighbourhood.”', 'Sắp xếp các từ: “Khu phố của tôi không có rạp chiếu phim.”'),
          ['Il', 'n’y', 'a', 'pas', 'de', 'cinéma', 'dans', 'mon', 'quartier'], L('Il n’y a pas de cinéma dans mon quartier.', 'Il n’y a pas de cinéma dans mon quartier.'), ['cinéma', 'a', 'mon', 'Il', 'pas', 'quartier', 'n’y', 'de', 'dans'], { alts: [['Dans', 'mon', 'quartier', 'il', 'n’y', 'a', 'pas', 'de', 'cinéma']] }),
      ],
    },
    {
      id: 'w09d04-read', type: 'reading', skill: 'reading', minutes: { 45: 6, 60: 8 }, outcomes: ['o-write-quartier', 'o-ilya-cest'],
      title: L('Reading: a model text', 'Đọc: một bài mẫu'),
      steps: [
        { id: 'w09d04-r-text', kind: 'reading', heading: L('Mon quartier, par Sofia', 'Mon quartier, par Sofia'), words: 86, origin: 'original',
          paras: [
            'J’habite à la Croix-Rousse, un quartier sur une colline, {{au nord du|a-nord}} centre-ville. C’est un quartier tranquille, mais il y a beaucoup de magasins, de cafés et de petits restaurants.',
            'Il y a aussi un grand marché sur le boulevard : j’adore le samedi matin ! Entre les immeubles, il y a des {{traboules|a-traboules}}. Il n’y a pas de grand supermarché, mais ce n’est pas un problème.',
            'Mon immeuble est vieux, mais l’appartement est grand et {{lumineux|a-lumineux}}. C’est mon quartier {{préféré|a-prefere}} !'],
          annotations: {
            'a-nord': { fr: 'au nord de', en: 'north of', vi: 'ở phía bắc của', note: L('le nord, le sud, l’est, l’ouest = north, south, east, west.', 'le nord, le sud, l’est, l’ouest = bắc, nam, đông, tây.') },
            'a-traboules': { fr: 'une traboule', en: 'a covered passageway through buildings (a Lyon speciality)', vi: 'lối đi có mái xuyên qua các tòa nhà (đặc trưng của Lyon)', note: L('Silk workers used them to carry fabric under cover.', 'Thợ dệt lụa xưa dùng chúng để chuyển vải mà không bị ướt.') },
            'a-lumineux': { fr: 'lumineux / lumineuse', en: 'bright, full of light', vi: 'sáng sủa, nhiều ánh sáng', note: null },
            'a-prefere': { fr: 'préféré / préférée', en: 'favourite', vi: 'yêu thích nhất', note: null } } },
        mcq('w09d04-r-q1', 'reading', 'town', L('Where is the Croix-Rousse?', 'Croix-Rousse ở đâu?'), ['On a hill, north of the city centre', 'By the station', 'In the south of Lyon'], 0,
          L('un quartier sur une colline, au nord du centre-ville.', 'un quartier sur une colline, au nord du centre-ville.'), { optionsVi: ['Trên một ngọn đồi, phía bắc trung tâm thành phố', 'Gần nhà ga', 'Ở phía nam Lyon'] }),
        mcq('w09d04-r-q2', 'reading', 'negation', L('What is there NOT in Sofia’s neighbourhood?', 'Khu phố của Sofia KHÔNG có gì?'), ['A market', 'A big supermarket', 'Cafés'], 1, L('Il n’y a pas de grand supermarché.', 'Il n’y a pas de grand supermarché.'), { optionsVi: ['Chợ', 'Siêu thị lớn', 'Quán cà phê'] }),
        mcq('w09d04-r-q3', 'reading', 'town', L('Which sentence describes (c’est + adjective / description)?', 'Câu nào là câu miêu tả (c’est + tính từ / miêu tả)?'), ['Il y a aussi un grand marché.', 'C’est un quartier tranquille.', 'Il n’y a pas de grand supermarché.'], 1,
          L('c’est + un quartier + adjective: a description.', 'c’est + un quartier + tính từ: câu miêu tả.')),
      ],
    },
    {
      id: 'w09d04-write', type: 'production', skill: 'writing', minutes: { 45: 15, 60: 20 }, outcomes: ['o-write-quartier', 'o-ilya-cest'],
      title: L('Writing: my neighbourhood', 'Viết: khu phố của tôi'),
      steps: [
        info('w09d04-w-plan', L('Plan your text', 'Lên ý cho bài viết'), [
          { t: 'table', head: [L('Part', 'Phần'), L('Useful French', 'Tiếng Pháp hữu ích')], rows: [
            [L('Where', 'Ở đâu'), 'J’habite à… / dans le quartier de… C’est près de / loin du centre-ville.'],
            [L('What there is', 'Có gì'), 'Il y a un / une / des… À côté de mon immeuble, il y a…'],
            [L('What there isn’t', 'Không có gì'), 'Il n’y a pas de…'],
            [L('What it is like', 'Như thế nào'), 'C’est tranquille / bruyant / agréable. C’est un quartier…'],
            [L('Your opinion', 'Ý kiến của bạn'), 'J’aime / Je n’aime pas mon quartier parce que…']] },
          { t: 'tip', text: L('Reuse day 3: en face de, à côté de, près de… and remember de + le = du.', 'Dùng lại ngày 3: en face de, à côté de, près de… và nhớ de + le = du.') },
        ]),
        { id: 'w09d04-w1', kind: 'write', skill: 'writing',
          prompt: L('Describe your neighbourhood (about 60 words): where it is, what there is and isn’t, what it is like, and what you think of it.', 'Miêu tả khu phố của bạn (khoảng 60 từ): nó ở đâu, có gì và không có gì, nó như thế nào, và bạn nghĩ gì về nó.'),
          model: 'J’habite dans un petit quartier près du centre-ville. C’est un quartier tranquille. Il y a une boulangerie en face de mon immeuble et un marché le dimanche. Il y a aussi un parc à côté de la poste. Il n’y a pas de cinéma, mais ce n’est pas loin en bus. J’aime mon quartier parce que c’est calme.',
          hints: [
            { re: '\\bil y a\\b', label: L('il y a.', 'Đã có il y a.'), miss: L('Say what there is: il y a un / une / des…', 'Nói có gì: il y a un / une / des…') },
            { re: "\\bn['’]y a pas d(e|['’])", label: L('il n’y a pas de.', 'Đã có il n’y a pas de.'), miss: L('Say what there isn’t: il n’y a pas de…', 'Nói không có gì: il n’y a pas de…') },
            { re: "\\bc['’]est\\b", label: L('c’est.', 'Đã có c’est.'), miss: L('Describe with c’est: c’est tranquille, c’est un quartier…', 'Miêu tả bằng c’est: c’est tranquille, c’est un quartier…') },
            { re: '(à côté|en face|près|loin|au coin|devant|derrière|entre)', label: L('A preposition of place.', 'Đã có giới từ chỉ vị trí.'), miss: L('Say where things are: à côté de, en face de, près de…', 'Nói vị trí các nơi: à côté de, en face de, près de…') }],
          checklist: [L('il y a + un / une / des; il n’y a pas de.', 'il y a + un / une / des; il n’y a pas de.'), L('c’est + adjective or c’est un / une + noun.', 'c’est + tính từ hoặc c’est un / une + danh từ.'),
            L('de + le = du: près du centre.', 'de + le = du: près du centre.'), L('Adjective agreement: une rue bruyante.', 'Hòa hợp tính từ: une rue bruyante.')] },
      ],
    },
    {
      id: 'w09d04-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 6, 60: 9 }, outcomes: ['o-ilya-cest'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        match('w09d04-c1', 'grammar', 'il-y-a', L('Match each sentence start with its ending.', 'Nối mỗi đầu câu với phần cuối.'),
          [['Il y a', L('un marché.', 'un marché.')], ['Il n’y a pas', L('de cinéma.', 'de cinéma.')], ['C’est', L('tranquille.', 'tranquille.')], ['Ce sont', L('des magasins.', 'des magasins.')]],
          L('il y a + noun; pas de + noun; c’est + adjective; ce sont + plural noun.', 'il y a + danh từ; pas de + danh từ; c’est + tính từ; ce sont + danh từ số nhiều.')),
        text('w09d04-c2', 'grammar', 'prepositions', L('Review from day 3: Le parc est ___ la gare. (next to)', 'Ôn ngày 3: Le parc est ___ la gare. (bên cạnh)'), ['à côté de'], L('à côté de la gare.', 'à côté de la gare.'), { frame: 'Le parc est ___ la gare.' }),
        mcq('w09d04-c3', 'vocabulary', 'town', L('A noisy street = une rue…', 'Một con phố ồn ào = une rue…'), ['bruyante', 'bruyant', 'tranquille'], 0, L('rue is feminine: bruyante.', 'rue là giống cái: bruyante.')),
      ],
    },
  ],
};

day.provenance.created = '2026-11-30';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-11-30', by: 'Claude (AI acting as French teacher) + automated QA', notes: "Grammar table labels in the French column made bilingual (noun / adjective). The “c’est + adjective” example “C’est loin” (an adverb) replaced with “C’est agréable”. Checked: il y a + un/une/des, il n’y a pas de, c’est for identification and description; bruyant/bruyante IPA; immeuble masculine; Croix-Rousse on a hill north of the centre, traboules, the boulevard market; pas de grand supermarché (de before an adjective)." };

require('./_culture')(day);
module.exports = day;
