// Week 18 · Day 3 — Reading: Hanoi vs Lyon; two housing ads; comparisons in texts. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-loyer', fr: 'loyer', pos: 'noun', gender: 'm', article: 'le', plural: 'loyers', ipa: 'lwa.je', en: 'rent', vi: 'tiền thuê nhà',
    ex: { fr: 'Le loyer est de 450 € par mois.', en: 'The rent is 450 € a month.', vi: 'Tiền thuê nhà là 450 € một tháng.' }, note: L('par mois = per month.', 'par mois = mỗi tháng.') },
  { id: 'v-avantage', fr: 'avantage', pos: 'noun', gender: 'm', article: 'l’', plural: 'avantages', ipa: 'a.vɑ̃.taʒ', en: 'advantage', vi: 'điểm mạnh, lợi thế',
    ex: { fr: 'Chaque ville a ses avantages.', en: 'Each city has its advantages.', vi: 'Mỗi thành phố có điểm mạnh riêng.' }, note: L('chaque = each.', 'chaque = mỗi.') },
  { id: 'v-humide', fr: 'humide', pos: 'adjective', ipa: 'y.mid', en: 'humid, damp', vi: 'ẩm, ẩm ướt',
    ex: { fr: 'L’été à Hanoï est très chaud et humide.', en: 'Summer in Hanoi is very hot and humid.', vi: 'Mùa hè ở Hà Nội rất nóng và ẩm.' }, note: null },
  { id: 'v-circulation', fr: 'circulation', pos: 'noun', gender: 'f', article: 'la', plural: 'circulations', ipa: 'siʁ.ky.la.sjɔ̃', en: 'traffic', vi: 'giao thông, xe cộ',
    ex: { fr: 'La circulation est difficile le matin.', en: 'The traffic is bad in the morning.', vi: 'Buổi sáng xe cộ đông đúc, đi lại khó khăn.' }, note: null },
  { id: 'v-meuble', fr: 'meublé / meublée', pos: 'adjective', ipa: 'mœ.ble', en: 'furnished', vi: 'có sẵn đồ đạc',
    ex: { fr: 'Un studio meublé, c’est plus pratique pour un étudiant.', en: 'A furnished studio is more practical for a student.', vi: 'Một studio có sẵn đồ đạc thì tiện hơn cho sinh viên.' }, note: L('From un meuble, a piece of furniture.', 'Từ un meuble, một món đồ nội thất.') },
  { id: 'v-climat', fr: 'climat', pos: 'noun', gender: 'm', article: 'le', plural: 'climats', ipa: 'kli.ma', en: 'climate', vi: 'khí hậu',
    ex: { fr: 'Le climat de Hanoï est différent du climat de Lyon.', en: 'Hanoi’s climate is different from Lyon’s.', vi: 'Khí hậu Hà Nội khác khí hậu Lyon.' }, note: L('différent de = different from.', 'différent de = khác với.') },
  { id: 'v-vivant', fr: 'vivant / vivante', pos: 'adjective', ipa: 'vi.vɑ̃', en: 'lively', vi: 'nhộn nhịp, sôi động',
    ex: { fr: 'La Croix-Rousse est un quartier très vivant.', en: 'The Croix-Rousse is a very lively neighbourhood.', vi: 'Croix-Rousse là một khu phố rất nhộn nhịp.' }, note: L('From vivre, to live.', 'Từ vivre, sống.') },
  { id: 'v-monde', fr: 'monde', pos: 'noun', gender: 'm', article: 'le', plural: 'mondes', ipa: 'mɔ̃d', en: 'world; people, crowd', vi: 'thế giới; người, đám đông',
    ex: { fr: 'Le soir, il y a du monde dans les rues.', en: 'In the evening there are lots of people in the streets.', vi: 'Buổi tối, ngoài đường có đông người.' }, note: L('du monde / beaucoup de monde = a crowd; tout le monde = everyone (week 17).', 'du monde / beaucoup de monde = đông người; tout le monde = mọi người (tuần 17).') },
];

const day = {
  ...meta(18, 3, 'a2', L('Two cities, two flats: reading comparisons', 'Hai thành phố, hai căn hộ: đọc các bài so sánh')),
  prerequisites: ['fr-a2-w18-d02'],
  outcomes: [
    { id: 'o-read-compare', ...L('Follow a written comparison: cities, climates, homes.', 'Hiểu một bài so sánh bằng văn viết: thành phố, khí hậu, nhà ở.') },
    { id: 'o-read-ads', ...L('Read housing small ads and compare them (rent, size, location).', 'Đọc tin rao vặt nhà ở và so sánh (giá thuê, diện tích, vị trí).') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w18d03-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 6, 60: 8 }, outcomes: ['o-read-compare'],
      title: L('New words: city life', 'Từ mới: cuộc sống thành phố'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w18d03-v-match', 'vocabulary', 'comparisons', L('Match each word with its meaning.', 'Nối mỗi từ với nghĩa của nó.'),
          [['le loyer', L('the rent', 'tiền thuê nhà')], ['l’avantage', L('the advantage', 'điểm mạnh')], ['humide', L('humid', 'ẩm')],
           ['la circulation', L('the traffic', 'giao thông, xe cộ')], ['meublé', L('furnished', 'có sẵn đồ đạc')], ['vivant', L('lively', 'nhộn nhịp')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w18d03-v-e1', 'vocabulary', 'comparisons', L('Le contraire de bruyant :', 'Từ trái nghĩa với bruyant:'), ['humide', 'tranquille', 'meublé'], 1, L('bruyant ↔ tranquille / calme.', 'bruyant ↔ tranquille / calme.')),
      ],
    },
    {
      id: 'w18d03-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 8, 60: 10 }, outcomes: ['o-read-compare'],
      title: L('Grammar: comparing with nouns — plus de, moins de', 'Ngữ pháp: so sánh với danh từ — plus de, moins de'),
      grammarTopic: { id: 'g-compare-nouns', level: 'a2', title: L('plus de / moins de / autant de + noun', 'plus de / moins de / autant de + danh từ') },
      steps: [
        info('w18d03-g-i1', L('More noise, fewer cars', 'Nhiều tiếng ồn hơn, ít ô tô hơn'), [
          { t: 'p', text: L('To compare quantities (nouns, not adjectives), use de: Il y a plus de motos à Hanoï. Il y a moins de circulation le dimanche. For “as much / as many”, use autant de: autant de cafés qu’à Lyon.', 'Để so sánh số lượng (danh từ, không phải tính từ), dùng de: Il y a plus de motos à Hanoï. Il y a moins de circulation le dimanche. Để nói “nhiều bằng”, dùng autant de: autant de cafés qu’à Lyon.') },
          { t: 'table', head: [L('With adjectives (day 1)', 'Với tính từ (ngày 1)'), L('With nouns', 'Với danh từ')], rows: [
            ['plus grand que', 'plus de bruit que'], ['moins cher que', 'moins de circulation que'], ['aussi calme que', 'autant de cafés que']] },
          { t: 'tip', text: L('Say the quantity plus de with [plys]: il y a plus de bruit [plys]. That is how French ears hear the difference from ne… plus de [ply] (no more): J’ai plus de temps [plys] = more time; Je n’ai plus de temps [ply] = no more time!', 'Hãy đọc plus de chỉ số lượng là [plys]: il y a plus de bruit [plys]. Nhờ vậy người Pháp phân biệt được với ne… plus de [ply] (không còn): J’ai plus de temps [plys] = nhiều thời gian hơn; Je n’ai plus de temps [ply] = không còn thời gian!') },
        ]),
        mcq('w18d03-g-e1', 'grammar', 'comparisons', L('À Hanoï, il y a plus … motos qu’à Lyon.', 'À Hanoï, il y a plus … motos qu’à Lyon.'), ['de', 'que', 'des'], 0, L('plus de + noun.', 'plus de + danh từ.')),
        text('w18d03-g-e2', 'grammar', 'comparisons', L('Complete: Le dimanche, il y a ___ de circulation. (−)', 'Hoàn thành: Le dimanche, il y a ___ de circulation. (−)'), ['moins'], L('moins de circulation.', 'moins de circulation.'), { frame: 'Le dimanche, il y a ___ de circulation.' }),
        mcq('w18d03-g-e3', 'grammar', 'comparisons', L('Il y a … de cafés à la Croix-Rousse qu’au centre-ville. (=)', 'Il y a … de cafés à la Croix-Rousse qu’au centre-ville. (=)'), ['aussi', 'autant', 'plus'], 1, L('With nouns, “as many” is autant de.', 'Với danh từ, “nhiều bằng” là autant de.')),
        mcq('w18d03-g-e4', 'grammar', 'comparisons', L('Adjective or noun? « La rue est plus … » needs…', 'Tính từ hay danh từ? « La rue est plus … » cần…'), ['an adjective (bruyante)', 'de + a noun (de bruit)'], 0, L('After est plus: an adjective.', 'Sau est plus: một tính từ.'), { optionsVi: ['một tính từ (bruyante)', 'de + danh từ (de bruit)'] }),
      ],
    },
    {
      id: 'w18d03-read', type: 'reading', skill: 'reading', minutes: { 45: 18, 60: 24 }, outcomes: ['o-read-compare', 'o-read-ads'],
      title: L('Reading: a blog and two small ads', 'Đọc: một bài blog và hai tin rao vặt'),
      steps: [
        { id: 'w18d03-r-text1', kind: 'reading', heading: L('Hanoï et Lyon, mes deux villes (Linh, class blog)', 'Hanoï et Lyon, mes deux villes (Linh, blog của lớp)'), words: 121, origin: 'original',
          intro: L('For the class blog, Linh compares her two home cities.', 'Trên blog của lớp, Linh so sánh hai thành phố quê hương của mình.'),
          paras: [
            'Hanoï est beaucoup plus grande que Lyon : {{huit millions|a-millions}} de personnes ! Il y a plus de bruit, plus de circulation… et beaucoup plus de motos. À Hanoï, j’avais une moto ; à Lyon, j’ai un vélo.',
            'Le climat est très différent. L’été à Hanoï est plus chaud et plus humide qu’à Lyon. Mais l’hiver à Lyon est plus froid !',
            'La cuisine ? Les deux sont bonnes. Le phở de ma grand-mère est meilleur que tout, mais le fromage de Lyon est une bonne surprise.',
            'Et la vie ? À Hanoï, il y a plus de monde dans les rues le soir. À Lyon, les dimanches sont plus tranquilles. Chaque ville a ses avantages — et j’aime mes deux villes !'],
          annotations: {
            'a-millions': { fr: 'huit millions', en: 'eight million', vi: 'tám triệu', note: null } } },
        mcq('w18d03-r-q1', 'reading', 'comparisons', L('Which city is bigger?', 'Thành phố nào lớn hơn?'), ['Lyon', 'They are the same size', 'Hanoi'], 2, L('Hanoï est beaucoup plus grande que Lyon.', 'Hanoï est beaucoup plus grande que Lyon.'), { optionsVi: ['Lyon', 'Hai thành phố lớn bằng nhau', 'Hà Nội'] }),
        mcq('w18d03-r-q2', 'reading', 'comparisons', L('What does Linh say about summer in Hanoi?', 'Linh nói gì về mùa hè ở Hà Nội?'), ['It is hotter and more humid than in Lyon', 'It is colder than in Lyon', 'It is as hot as in Lyon'], 0, L('plus chaud et plus humide qu’à Lyon.', 'plus chaud et plus humide qu’à Lyon.'), { optionsVi: ['Nóng hơn và ẩm hơn ở Lyon', 'Lạnh hơn ở Lyon', 'Nóng như ở Lyon'] }),
        mcq('w18d03-r-q3', 'reading', 'comparisons', L('What is better than everything, for Linh?', 'Với Linh, món gì ngon hơn tất cả?'), ['Lyon cheese', 'The crêpes', 'Her grandmother’s phở'], 2, L('Le phở de ma grand-mère est meilleur que tout.', 'Le phở de ma grand-mère est meilleur que tout.'), { optionsVi: ['Phô mai Lyon', 'Bánh crêpe', 'Phở của bà cô ấy'] }),
        mcq('w18d03-r-q4', 'reading', 'comparisons', L('« Il y a plus de motos » compares…', '« Il y a plus de motos » so sánh…'), ['an adjective', 'a quantity (noun)', 'two verbs'], 1, L('plus de + noun: a quantity.', 'plus de + danh từ: số lượng.'), { optionsVi: ['một tính từ', 'một số lượng (danh từ)', 'hai động từ'] }),
        { id: 'w18d03-r-text2', kind: 'reading', heading: L('Deux annonces', 'Deux annonces'), words: 71, origin: 'original',
          intro: L('Mei’s friend Yuki arrives in Lyon in March and compares two ads.', 'Yuki, bạn của Mei, tháng ba sẽ đến Lyon và đang so sánh hai tin rao vặt.'),
          paras: [
            'Annonce A — Studio meublé, Part-Dieu. 5e étage, {{immeuble|a-immeuble}} moderne, près de la gare et des magasins. Cuisine moderne. Loyer : 650 € par mois.',
            'Annonce B — Chambre dans un appartement ancien, Croix-Rousse. 2e étage, avec trois colocataires sympas. Grande cuisine, rue calme, marché le samedi. Loyer : 450 € par mois.',
            'Yuki pense : « Le studio est plus moderne et plus près de la gare. Mais la chambre coûte 200 € de moins, et une {{colocation|a-coloc2}}, c’est moins seul ! »'],
          annotations: {
            'a-immeuble': { fr: 'un immeuble', en: 'a building (block of flats)', vi: 'tòa nhà', note: null },
            'a-coloc2': { fr: 'une colocation', en: 'a flat-share', vi: 'việc ở ghép', note: L('un / une colocataire = a flatmate (week 17).', 'un / une colocataire = bạn cùng nhà (tuần 17).') } } },
        mcq('w18d03-r-q5', 'reading', 'comparisons', L('Which is true?', 'Câu nào đúng?'), ['The room costs 200 € less than the studio', 'The studio is cheaper', 'The rents are the same'], 0, L('650 − 450: la chambre coûte 200 € de moins.', '650 − 450: la chambre coûte 200 € de moins.'), { optionsVi: ['Phòng rẻ hơn studio 200 €', 'Studio rẻ hơn', 'Giá thuê bằng nhau'] }),
        mcq('w18d03-r-q6', 'reading', 'comparisons', L('What is an advantage of ad B?', 'Điểm mạnh của tin B là gì?'), ['A modern building', 'Near the station', 'Friendly flatmates and a quiet street'], 2, L('trois colocataires sympas… rue calme.', 'trois colocataires sympas… rue calme.'), { optionsVi: ['Tòa nhà hiện đại', 'Gần nhà ga', 'Bạn cùng nhà thân thiện và phố yên tĩnh'] }),
        mcq('w18d03-r-q7', 'reading', 'comparisons', L('« Une colocation, c’est moins seul » means a flat-share is…', '« Une colocation, c’est moins seul » nghĩa là ở ghép…'), ['lonelier', 'less lonely', 'cheaper'], 1, L('moins seul = less alone.', 'moins seul = đỡ cô đơn hơn.'), { optionsVi: ['cô đơn hơn', 'đỡ cô đơn hơn', 'rẻ hơn'] }),
        mcq('w18d03-r-q8', 'reading', 'comparisons', L('Where is there a market on Saturdays?', 'Ở đâu có chợ vào thứ bảy?'), ['Near the studio', 'Near the room in the Croix-Rousse', 'At the station'], 1, L('Croix-Rousse… marché le samedi.', 'Croix-Rousse… marché le samedi.'), { optionsVi: ['Gần studio', 'Gần căn phòng ở Croix-Rousse', 'Ở nhà ga'] }),
      ],
    },
    {
      id: 'w18d03-produce', type: 'production', skill: 'writing', minutes: { 45: 7, 60: 10 }, outcomes: ['o-read-compare'],
      title: L('Writing: your two cities', 'Viết: hai thành phố của bạn'),
      steps: [
        { id: 'w18d03-w1', kind: 'write', skill: 'writing',
          prompt: L('Like Linh, compare two places you know (4 sentences): size or noise, climate, food, and one plus de / moins de + noun.', 'Như Linh, hãy so sánh hai nơi bạn biết (4 câu): độ lớn hoặc tiếng ồn, khí hậu, đồ ăn, và một câu plus de / moins de + danh từ.'),
          model: 'Ma ville est plus petite que Hanoï, et les rues sont plus tranquilles. Le climat est moins humide. Il y a moins de restaurants, mais le marché est très bon. Et il y a plus de jardins !',
          hints: [{ re: '(?<![a-zà-ÿœ])(plus|moins|aussi) [a-zéèêâîôç]+(?![a-zà-ÿœ])', label: L('A comparison with an adjective.', 'Đã có so sánh với tính từ.'), miss: L('Compare: plus tranquille, moins humide…', 'So sánh: plus tranquille, moins humide…') },
            { re: '(?<![a-zà-ÿœ])(plus|moins|autant) de [a-zéèêâîôç]+', label: L('plus de / moins de + noun.', 'Đã có plus de / moins de + danh từ.'), miss: L('Add a quantity: il y a plus de…, moins de…', 'Thêm số lượng: il y a plus de…, moins de…') }],
          checklist: [L('Adjectives agree; de before the noun.', 'Tính từ hòa hợp; de đứng trước danh từ.'), L('bon → meilleur.', 'bon → meilleur.')] },
      ],
    },
    {
      id: 'w18d03-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 6, 60: 8 }, outcomes: ['o-read-compare'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        mcq('w18d03-c1', 'grammar', 'comparisons', L('Il y a … de bruit la nuit à la campagne.', 'Il y a … de bruit la nuit à la campagne.'), ['moins', 'aussi', 'autant que'], 0, L('moins de bruit.', 'moins de bruit.')),
        text('w18d03-c2', 'grammar', 'comparisons', L('Complete: Il y a ___ de cafés ici qu’au centre-ville. (=)', 'Hoàn thành: Il y a ___ de cafés ici qu’au centre-ville. (=)'), ['autant'], L('autant de + noun.', 'autant de + danh từ.'), { frame: 'Il y a ___ de cafés ici qu’au centre-ville.' }),
        mcq('w18d03-c3', 'grammar', 'pc-imparfait', L('Review from week 16: À Hanoï, Linh … une moto.', 'Ôn tuần 16: À Hanoï, Linh … une moto.'), ['avait', 'a eu', 'a'], 0, L('A state in the past: elle avait une moto.', 'Trạng thái trong quá khứ: elle avait une moto.')),
      ],
    },
  ],
};

day.provenance.created = '2026-11-30';

day.provenance.created = '2026-11-30';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-11-30', by: 'Claude (AI acting as French teacher) + automated QA', notes: "moto and tranquille proposed as new but taught in weeks 15 and 9; replaced with vivant and monde. elles me manquent (untaught indirect pronoun), je vis (vivre), une belle découverte and huit millions handled by rewriting or annotation. The plus de pronunciation tip rewritten around the real minimal pair: j'ai plus de temps [plys] vs je n'ai plus de temps [ply]. The Croix-Rousse ad was made clearly distinct from Mei's full flat-share (another street)." };

require('./_culture')(day);
module.exports = day;
