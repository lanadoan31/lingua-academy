// Week 18 · Day 4 — Superlatives: le plus, le meilleur; mieux; writing about “the most … of”. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-endroit', fr: 'endroit', pos: 'noun', gender: 'm', article: 'l’', plural: 'endroits', ipa: 'ɑ̃.dʁwa', en: 'place, spot', vi: 'nơi, địa điểm',
    ex: { fr: 'C’est mon endroit préféré de la ville.', en: 'It’s my favourite spot in the city.', vi: 'Đó là nơi tôi thích nhất trong thành phố.' }, note: L('préféré = favourite, from préférer (week 10).', 'préféré = ưa thích nhất, từ préférer (tuần 10).') },
  { id: 'v-monument', fr: 'monument', pos: 'noun', gender: 'm', article: 'le', plural: 'monuments', ipa: 'mɔ.ny.mɑ̃', en: 'monument, landmark', vi: 'công trình, di tích',
    ex: { fr: 'La basilique de Fourvière est le monument le plus célèbre de Lyon.', en: 'The Fourvière basilica is Lyon’s most famous landmark.', vi: 'Nhà thờ Fourvière là công trình nổi tiếng nhất của Lyon.' }, note: null },
  { id: 'v-region', fr: 'région', pos: 'noun', gender: 'f', article: 'la', plural: 'régions', ipa: 'ʁe.ʒjɔ̃', en: 'region', vi: 'vùng, miền',
    ex: { fr: 'Ma région est célèbre pour sa cuisine.', en: 'My region is famous for its cooking.', vi: 'Vùng quê tôi nổi tiếng về ẩm thực.' }, note: null },
  { id: 'v-fleuve', fr: 'fleuve', pos: 'noun', gender: 'm', article: 'le', plural: 'fleuves', ipa: 'flœv', en: 'river (flowing to the sea)', vi: 'sông (lớn, đổ ra biển)',
    ex: { fr: 'Le Rhône est un fleuve ; la Saône est une rivière.', en: 'The Rhône is a fleuve; the Saône is a rivière.', vi: 'Sông Rhône là fleuve; sông Saône là rivière.' }, note: L('French has two words: un fleuve flows to the sea, une rivière flows into another river.', 'Tiếng Pháp có hai từ: fleuve đổ ra biển, rivière đổ vào một con sông khác.') },
  { id: 'v-colline', fr: 'colline', pos: 'noun', gender: 'f', article: 'la', plural: 'collines', ipa: 'kɔ.lin', en: 'hill', vi: 'ngọn đồi',
    ex: { fr: 'Lyon a deux collines : Fourvière et la Croix-Rousse.', en: 'Lyon has two hills: Fourvière and the Croix-Rousse.', vi: 'Lyon có hai ngọn đồi: Fourvière và Croix-Rousse.' }, note: null },
  { id: 'v-haut', fr: 'haut / haute', pos: 'adjective', ipa: 'o', en: 'high, tall (things)', vi: 'cao (đồ vật, công trình)',
    ex: { fr: 'C’est la plus haute tour de la ville.', en: 'It’s the tallest tower in the city.', vi: 'Đó là tòa tháp cao nhất thành phố.' }, note: L('For people, use grand (week 5). une tour = a tower.', 'Với người, dùng grand (tuần 5). une tour = tòa tháp.') },
  { id: 'v-pont', fr: 'pont', pos: 'noun', gender: 'm', article: 'le', plural: 'ponts', ipa: 'pɔ̃', en: 'bridge', vi: 'cây cầu',
    ex: { fr: 'Nous avons traversé le pont à pied.', en: 'We crossed the bridge on foot.', vi: 'Chúng tôi đi bộ qua cầu.' }, note: L('traverser = to cross (week 9).', 'traverser = băng qua (tuần 9).') },
  { id: 'v-mieux', fr: 'mieux', pos: 'adverb', ipa: 'mjø', en: 'better (doing something)', vi: 'tốt hơn, giỏi hơn (khi làm gì)',
    ex: { fr: 'Kenji joue du piano mieux que moi.', en: 'Kenji plays the piano better than me.', vi: 'Kenji chơi piano giỏi hơn tôi.' }, note: L('The comparative of bien. Things are meilleurs; people do things mieux.', 'Dạng so sánh của bien. Đồ vật thì meilleur; con người làm việc gì đó thì mieux.') },
];

const day = {
  ...meta(18, 4, 'a2', L('The best of all: superlatives', 'Nhất trong tất cả: so sánh nhất')),
  prerequisites: ['fr-a2-w18-d03'],
  outcomes: [
    { id: 'o-superlative', ...L('Use superlatives: le plus grand, la moins chère, le meilleur… de la ville.', 'Dùng so sánh nhất: le plus grand, la moins chère, le meilleur… de la ville.') },
    { id: 'o-mieux-meilleur', ...L('Choose between meilleur (adjective) and mieux (adverb).', 'Phân biệt meilleur (tính từ) và mieux (trạng từ).') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w18d04-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 6, 60: 8 }, outcomes: ['o-superlative'],
      title: L('New words: the city and its records', 'Từ mới: thành phố và những cái nhất'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w18d04-v-match', 'vocabulary', 'comparisons', L('Match each word with its meaning.', 'Nối mỗi từ với nghĩa của nó.'),
          [['l’endroit', L('the place, the spot', 'nơi, địa điểm')], ['le monument', L('the landmark', 'công trình, di tích')], ['le fleuve', L('the river', 'sông lớn')],
           ['la colline', L('the hill', 'ngọn đồi')], ['haut', L('high, tall', 'cao')], ['le pont', L('the bridge', 'cây cầu')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w18d04-v-e1', 'vocabulary', 'comparisons', L('grand ou haut ? « Mon frère est très … » (tall)', 'grand hay haut? « Mon frère est très … » (cao)'), ['grand', 'haut'], 0, L('People are grand, never haut; haut is for things (une haute tour).', 'Người thì dùng grand, không bao giờ dùng haut; haut dành cho vật (une haute tour).')),
      ],
    },
    {
      id: 'w18d04-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 13, 60: 17 }, outcomes: ['o-superlative', 'o-mieux-meilleur'],
      title: L('Grammar: le plus… de', 'Ngữ pháp: le plus… de'),
      grammarTopic: { id: 'g-superlative', level: 'a2', title: L('The superlative; meilleur vs mieux', 'So sánh nhất; meilleur và mieux') },
      steps: [
        info('w18d04-g-i1', L('From “more” to “the most”', 'Từ “hơn” đến “nhất”'), [
          { t: 'objective', text: L('By the end of this lesson you can name champions: le quartier le plus vivant, la meilleure boulangerie de la ville.', 'Cuối bài, bạn có thể gọi tên những “quán quân”: le quartier le plus vivant, la meilleure boulangerie de la ville.') },
          { t: 'p', text: L('Add le / la / les before plus or moins: C’est la colline la plus célèbre. The group you compare inside comes with de: le plus grand parc de Lyon, la rue la moins bruyante du quartier.', 'Thêm le / la / les trước plus hoặc moins: C’est la colline la plus célèbre. Nhóm được so sánh đi với de: le plus grand parc de Lyon, la rue la moins bruyante du quartier.') },
          { t: 'p', text: L('Adjectives that follow the noun repeat the article: le monument le plus célèbre. Short adjectives that come before the noun (grand, petit, beau, vieux…) keep one article: le plus grand parc.', 'Tính từ đứng sau danh từ thì lặp lại mạo từ: le monument le plus célèbre. Tính từ ngắn đứng trước danh từ (grand, petit, beau, vieux…) chỉ cần một mạo từ: le plus grand parc.') },
          { t: 'p', text: L('bon and bien again: the best (thing) = le meilleur / la meilleure; doing something best or better = (le) mieux. Ce café est meilleur. Kenji joue mieux que moi. C’est Léa qui chante le mieux. After c’est, French also says c’est mieux: La ville, c’est mieux ?', 'Lại là bon và bien: cái tốt nhất = le meilleur / la meilleure; làm việc gì giỏi hơn / giỏi nhất = (le) mieux. Ce café est meilleur. Kenji joue mieux que moi. C’est Léa qui chante le mieux. Sau c’est, tiếng Pháp cũng nói c’est mieux: La ville, c’est mieux ?') },
          { t: 'examples', rows: [
            ['Le parc de la Tête d’Or est le plus grand parc de Lyon.', L('The Tête d’Or park is the biggest park in Lyon.', 'Công viên Tête d’Or là công viên lớn nhất Lyon.')],
            ['C’est la meilleure boulangerie du quartier.', L('It’s the best bakery in the neighbourhood.', 'Đó là tiệm bánh ngon nhất khu phố.')],
            ['Décembre est le mois le moins ensoleillé.', L('December is the least sunny month.', 'Tháng mười hai là tháng ít nắng nhất.')]] },
          { t: 'mistakes', rows: [
            ['C’est le plus bon restaurant.', 'C’est le meilleur restaurant.', L('bon → meilleur, also in the superlative.', 'bon → meilleur, cả ở so sánh nhất.')],
            ['la plus célèbre monument', 'le monument le plus célèbre', L('monument is masculine, and célèbre follows the noun.', 'monument là giống đực, và célèbre đứng sau danh từ.')],
            ['Elle chante meilleur que moi.', 'Elle chante mieux que moi.', L('With a verb: mieux.', 'Với động từ: mieux.')]] },
        ]),
        mcq('w18d04-g-e1', 'grammar', 'comparisons', L('Le parc de la Tête d’Or est … grand parc de Lyon.', 'Le parc de la Tête d’Or est … grand parc de Lyon.'), ['le plus', 'plus', 'le moins'], 0, L('The superlative: le plus grand.', 'So sánh nhất: le plus grand.')),
        text('w18d04-g-e2', 'grammar', 'comparisons', L('Complete: C’est la boulangerie ___ chère du quartier. (−)', 'Hoàn thành: C’est la boulangerie ___ chère du quartier. (−)'), ['la moins'], L('The least expensive: la moins chère.', 'Rẻ nhất: la moins chère.'), { frame: 'C’est la boulangerie ___ chère du quartier.' }),
        mcq('w18d04-g-e3', 'grammar', 'comparisons', L('C’est le … restaurant de la ville. (bon)', 'C’est le … restaurant de la ville. (bon)'), ['meilleur', 'plus bon', 'mieux'], 0, L('le meilleur restaurant.', 'le meilleur restaurant.')),
        mcq('w18d04-g-e4', 'grammar', 'comparisons', L('Kenji joue du piano … que moi.', 'Kenji joue du piano … que moi.'), ['meilleur', 'mieux', 'bien'], 1, L('With a verb: mieux.', 'Với động từ: mieux.')),
        text('w18d04-g-e5', 'grammar', 'comparisons', L('Complete: Fourvière est la colline ___ célèbre de Lyon. (+)', 'Hoàn thành: Fourvière est la colline ___ célèbre de Lyon. (+)'), ['la plus'], L('Repeat the article: la colline la plus célèbre.', 'Lặp lại mạo từ: la colline la plus célèbre.'), { frame: 'Fourvière est la colline ___ célèbre de Lyon.' }),
        mcq('w18d04-g-e6', 'grammar', 'comparisons', L('Les crêpes de Mme Dubois sont … de la classe !', 'Les crêpes de Mme Dubois sont … de la classe !'), ['les mieux', 'les meilleures', 'les plus bonnes'], 1, L('les meilleures (feminine plural).', 'les meilleures (giống cái số nhiều).')),
        mcq('w18d04-g-e7', 'grammar', 'comparisons', L('Je dors … le week-end. (bien +)', 'Je dors … le week-end. (bien +)'), ['meilleur', 'plus bien', 'mieux'], 2, L('dormir is a verb: mieux.', 'dormir là động từ: mieux.')),
        order('w18d04-g-e8', 'grammar', 'comparisons', L('Put the words in order: “It is the most famous landmark in the city.”', 'Sắp xếp các từ: “Đó là công trình nổi tiếng nhất thành phố.”'),
          ['C’est', 'le', 'monument', 'le', 'plus', 'célèbre', 'de', 'la', 'ville'], L('The article repeats after the noun: le monument le plus célèbre.', 'Mạo từ lặp lại sau danh từ: le monument le plus célèbre.'), ['célèbre', 'le', 'C’est', 'de', 'monument', 'la', 'plus', 'ville', 'le']),
      ],
    },
    {
      id: 'w18d04-read', type: 'reading', skill: 'reading', minutes: { 45: 6, 60: 8 }, outcomes: ['o-superlative'],
      title: L('A model text: Lyon in superlatives', 'Bài mẫu: Lyon qua các so sánh nhất'),
      steps: [
        { id: 'w18d04-r-model', kind: 'reading', heading: L('Ma ville en trois records', 'Ma ville en trois records'), words: 101, origin: 'original',
          intro: L('Hugo’s post for the class blog (Mme Dubois invited friends of the class to write too).', 'Bài của Hugo trên blog của lớp (cô Dubois mời cả bạn bè của lớp cùng viết).'),
          paras: [
            'Mon premier record : le parc de la Tête d’Or, le plus grand parc de la ville. Le dimanche, je vais là-bas avec Léa et Max.',
            'Mon deuxième record : la colline de Fourvière, l’endroit le plus célèbre de Lyon. De la basilique, on a la plus belle {{vue|a-vue}} de la région.',
            'Mon troisième record : le Vieux-Lyon, un des plus grands quartiers Renaissance d’Europe. Ses petites rues sont les plus belles — et ses restaurants sont les meilleurs !',
            'Et le record de la ville ? Deux collines, un fleuve (le Rhône), une rivière (la Saône)… et une seule question : quel pont choisir ?'],
          annotations: {
            'a-vue': { fr: 'la vue', en: 'the view', vi: 'tầm nhìn, khung cảnh', note: null } } },
        mcq('w18d04-r-q1', 'reading', 'comparisons', L('What is the Tête d’Or park, for Hugo?', 'Với Hugo, công viên Tête d’Or là gì?'), ['The biggest park in the city', 'The most famous spot', 'The oldest district'], 0, L('le plus grand parc de la ville.', 'le plus grand parc de la ville.'), { optionsVi: ['Công viên lớn nhất thành phố', 'Nơi nổi tiếng nhất', 'Khu phố cổ nhất'] }),
        mcq('w18d04-r-q2', 'reading', 'comparisons', L('What do you see from the basilica?', 'Từ nhà thờ lớn, bạn thấy gì?'), ['The best restaurants', 'The most beautiful view of the region', 'The biggest bridge'], 1, L('la plus belle vue de la région.', 'la plus belle vue de la région.'), { optionsVi: ['Những nhà hàng ngon nhất', 'Khung cảnh đẹp nhất của vùng', 'Cây cầu lớn nhất'] }),
        mcq('w18d04-r-q3', 'reading', 'comparisons', L('The Rhône and the Saône are…', 'Sông Rhône và sông Saône là…'), ['two fleuves', 'two rivières', 'a fleuve and a rivière'], 2, L('un fleuve (le Rhône), une rivière (la Saône).', 'un fleuve (le Rhône), une rivière (la Saône).'), { optionsVi: ['hai fleuve', 'hai rivière', 'một fleuve và một rivière'] }),
      ],
    },
    {
      id: 'w18d04-write', type: 'production', skill: 'writing', minutes: { 45: 14, 60: 18 }, outcomes: ['o-superlative', 'o-mieux-meilleur'],
      title: L('Writing: your three records', 'Viết: ba cái nhất của bạn'),
      steps: [
        info('w18d04-w-plan', L('Plan your text', 'Lên dàn ý cho bài viết'), [
          { t: 'table', head: [L('Part', 'Phần'), L('Useful French', 'Tiếng Pháp hữu ích')], rows: [
            [L('A place', 'Một địa điểm'), 'le plus bel endroit de…, le quartier le plus vivant de…'],
            [L('Food', 'Đồ ăn'), 'le meilleur restaurant…, la meilleure cuisine…'],
            [L('A person', 'Một người'), 'la personne la plus drôle de…, c’est … qui chante le mieux'],
            [L('Why', 'Vì sao'), 'parce que…, pour moi…']] },
        ]),
        { id: 'w18d04-w1', kind: 'write', skill: 'writing',
          prompt: L('Write “your three records” (60–80 words): the most beautiful place you know, the best food, and the person who does something best (le mieux) in your family or class. Give one reason.', 'Viết “ba cái nhất của bạn” (60–80 từ): nơi đẹp nhất bạn biết, món ăn ngon nhất, và người làm việc gì đó giỏi nhất (le mieux) trong gia đình hoặc lớp bạn. Nêu một lý do.'),
          model: 'Le plus bel endroit de ma région, c’est la petite plage derrière le port : le matin, c’est l’endroit le plus tranquille du monde. Le meilleur plat du monde, c’est la soupe de ma grand-mère — meilleure que tous les restaurants ! Et dans ma famille, c’est mon père qui cuisine le mieux… après ma grand-mère, bien sûr. Pour moi, les endroits les plus simples sont les plus beaux.',
          hints: [{ re: '(?<![a-zà-ÿœ])(le|la|les) (plus|moins) [a-zéèêâîôç]+', label: L('A superlative.', 'Đã có so sánh nhất.'), miss: L('Use le / la plus + adjective.', 'Dùng le / la plus + tính từ.') },
            { re: '(?<![a-zà-ÿœ])(le |la |les )?meilleure?s?(?![a-zà-ÿœ])', label: L('meilleur(e).', 'Đã có meilleur(e).'), miss: L('Name the best: le meilleur plat…', 'Gọi tên cái ngon nhất: le meilleur plat…') },
            { re: '(?<![a-zà-ÿœ])(le )?mieux(?![a-zà-ÿœ])', label: L('mieux.', 'Đã có mieux.'), miss: L('Who does it best? … le mieux.', 'Ai làm giỏi nhất? … le mieux.') }],
          checklist: [L('le / la / les + plus / moins + adjective; de + group.', 'le / la / les + plus / moins + tính từ; de + nhóm.'), L('Things: meilleur. Actions: mieux.', 'Đồ vật: meilleur. Hành động: mieux.'), L('60 to 80 words.', 'Từ 60 đến 80 từ.')] },
      ],
    },
    {
      id: 'w18d04-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 6, 60: 9 }, outcomes: ['o-superlative'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        mcq('w18d04-c1', 'grammar', 'comparisons', L('C’est Léa qui chante … de la classe.', 'C’est Léa qui chante … de la classe.'), ['le mieux', 'le meilleur', 'meilleur'], 0, L('chanter is a verb: le mieux.', 'chanter là động từ: le mieux.')),
        text('w18d04-c2', 'grammar', 'comparisons', L('Complete: Août est le mois ___ chaud de l’année. (+)', 'Hoàn thành: Août est le mois ___ chaud de l’année. (+)'), ['le plus'], L('le mois le plus chaud.', 'le mois le plus chaud.'), { frame: 'Août est le mois ___ chaud de l’année.' }),
        mcq('w18d04-c3', 'grammar', 'comparisons', L('Review from day 1: Le vélo est … rapide que la moto. (−)', 'Ôn ngày 1: Le vélo est … rapide que la moto. (−)'), ['moins', 'aussi', 'plus'], 0, L('moins rapide que.', 'moins rapide que.')),
      ],
    },
  ],
};

day.provenance.created = '2026-11-30';

day.provenance.created = '2026-11-30';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-11-30', by: 'Claude (AI acting as French teacher) + automated QA', notes: "The grand/haut item was ambiguous (une grande tour is correct French); now tests people (grand, never haut). connaître (untaught) replaced with chanter; j'y vais and il n'y a personne (untaught pronouns) removed from models; problème → question. Facts checked: Tête d'Or is Lyon's biggest park, the Rhône is a fleuve and the Saône a rivière, Fourvière and Croix-Rousse are the two hills." };

require('./_culture')(day);
module.exports = day;
