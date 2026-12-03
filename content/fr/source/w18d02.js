// Week 18 · Day 2 — Listening: the three sounds of plus; Lyon vs Marseille; choosing a phone. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-lourd', fr: 'lourd / lourde', pos: 'adjective', ipa: 'luʁ', en: 'heavy', vi: 'nặng',
    ex: { fr: 'Ma valise est trop lourde !', en: 'My suitcase is too heavy!', vi: 'Va li của tôi nặng quá!' }, note: L('Feminine lourde [luʁd].', 'Giống cái lourde [luʁd].') },
  { id: 'v-leger', fr: 'léger / légère', pos: 'adjective', ipa: 'le.ʒe', en: 'light (in weight)', vi: 'nhẹ',
    ex: { fr: 'Ce téléphone est plus léger que l’ancien.', en: 'This phone is lighter than the old one.', vi: 'Chiếc điện thoại này nhẹ hơn cái cũ.' }, note: L('Feminine légère [le.ʒɛʁ].', 'Giống cái légère [le.ʒɛʁ].') },
  { id: 'v-moderne', fr: 'moderne', pos: 'adjective', ipa: 'mɔ.dɛʁn', en: 'modern', vi: 'hiện đại',
    ex: { fr: 'Le quartier de la Part-Dieu est très moderne.', en: 'The Part-Dieu district is very modern.', vi: 'Khu Part-Dieu rất hiện đại.' }, note: null },
  { id: 'v-ancien', fr: 'ancien / ancienne', pos: 'adjective', ipa: 'ɑ̃.sjɛ̃', en: 'old, former', vi: 'cổ, cũ, trước đây',
    ex: { fr: 'Le Vieux-Lyon est un quartier ancien.', en: 'Old Lyon is a historic district.', vi: 'Vieux-Lyon là một khu phố cổ.' }, note: L('mon ancien téléphone (before the noun) = my former phone.', 'mon ancien téléphone (đứng trước danh từ) = điện thoại cũ của tôi.') },
  { id: 'v-choix', fr: 'choix', pos: 'noun', gender: 'm', article: 'le', plural: 'choix', ipa: 'ʃwa', en: 'choice', vi: 'sự lựa chọn',
    ex: { fr: 'Bon choix ! Ce modèle est très pratique.', en: 'Good choice! This model is very practical.', vi: 'Lựa chọn tốt đấy! Mẫu này rất tiện.' }, note: L('From choisir (week 13). Plural: les choix.', 'Từ choisir (tuần 13). Số nhiều: les choix.') },
  { id: 'v-difference', fr: 'différence', pos: 'noun', gender: 'f', article: 'la', plural: 'différences', ipa:'di.fe.ʁɑ̃s', en: 'difference', vi: 'sự khác biệt',
    ex: { fr: 'Quelle est la différence entre les deux ?', en: 'What is the difference between the two?', vi: 'Hai cái khác nhau ở chỗ nào?' }, note: L('entre = between.', 'entre = giữa.') },
  { id: 'v-modele', fr: 'modèle', pos: 'noun', gender: 'm', article: 'le', plural: 'modèles', ipa: 'mɔ.dɛl', en: 'model (of a product)', vi: 'mẫu, kiểu (sản phẩm)',
    ex: { fr: 'Ce modèle coûte 100 € de moins.', en: 'This model costs 100 € less.', vi: 'Mẫu này rẻ hơn 100 €.' }, note: null },
  { id: 'v-ecran', fr: 'écran', pos: 'noun', gender: 'm', article: 'l’', plural: 'écrans', ipa: 'e.kʁɑ̃', en: 'screen', vi: 'màn hình',
    ex: { fr: 'L’écran est plus grand sur ce modèle.', en: 'The screen is bigger on this model.', vi: 'Màn hình của mẫu này lớn hơn.' }, note: null },
];

const day = {
  ...meta(18, 2, 'a2', L('The three sounds of plus', 'Ba cách đọc của plus')),
  prerequisites: ['fr-a2-w18-d01'],
  outcomes: [
    { id: 'o-hear-plus', ...L('Hear and say plus correctly: [ply] before a consonant, [plyz] before a vowel, [plys] at the end.', 'Nghe và đọc đúng plus: [ply] trước phụ âm, [plyz] trước nguyên âm, [plys] ở cuối.') },
    { id: 'o-follow-comparison', ...L('Follow spoken comparisons: two cities, two products.', 'Hiểu các so sánh khi nghe: hai thành phố, hai sản phẩm.') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w18d02-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 5, 60: 7 }, outcomes: ['o-follow-comparison'],
      title: L('New words: old and new, heavy and light', 'Từ mới: cũ và mới, nặng và nhẹ'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w18d02-v-match', 'vocabulary', 'comparisons', L('Match each word with its meaning.', 'Nối mỗi từ với nghĩa của nó.'),
          [['lourd', L('heavy', 'nặng')], ['léger', L('light', 'nhẹ')], ['moderne', L('modern', 'hiện đại')],
           ['ancien', L('old, historic', 'cổ, cũ')], ['le choix', L('the choice', 'sự lựa chọn')], ['l’écran', L('the screen', 'màn hình')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w18d02-v-e1', 'vocabulary', 'comparisons', L('Le contraire de lourd :', 'Từ trái nghĩa với lourd:'), ['léger', 'lent', 'long'], 0, L('lourd ↔ léger.', 'lourd ↔ léger.')),
      ],
    },
    {
      id: 'w18d02-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 7, 60: 9 }, outcomes: ['o-hear-plus'],
      title: L('Grammar: comparing with numbers', 'Ngữ pháp: so sánh với con số'),
      grammarTopic: { id: 'g-compare-numbers', level: 'a2', title: L('que + numbers; de moins / de plus', 'que + con số; de moins / de plus') },
      steps: [
        info('w18d02-g-i1', L('100 € less', 'Rẻ hơn 100 €'), [
          { t: 'p', text: L('To give the size of a difference, French uses de: Ce modèle coûte 100 € de moins (100 € less). Il a deux ans de plus que moi (he is two years older than me).', 'Để nói mức chênh lệch, tiếng Pháp dùng de: Ce modèle coûte 100 € de moins (rẻ hơn 100 €). Il a deux ans de plus que moi (anh ấy hơn tôi hai tuổi).') },
          { t: 'tip', text: L('Asking for a comparison: Quelle est la différence entre A et B ? — A est plus léger, et il coûte 50 € de moins.', 'Hỏi để so sánh: Quelle est la différence entre A et B ? — A est plus léger, et il coûte 50 € de moins.') },
        ]),
        mcq('w18d02-g-e1', 'grammar', 'comparisons', L('Hoa a 16 ans, Minh a 20 ans : Minh a quatre ans … Hoa.', 'Hoa 16 tuổi, Minh 20 tuổi: Minh a quatre ans … Hoa.'), ['de plus que', 'plus que', 'de moins que'], 0, L('Four years more: quatre ans de plus que.', 'Hơn bốn tuổi: quatre ans de plus que.')),
        text('w18d02-g-e2', 'grammar', 'comparisons', L('Complete: Ce modèle coûte 100 € ___ moins.', 'Hoàn thành: Ce modèle coûte 100 € ___ moins.'), ['de'], L('100 € de moins.', '100 € de moins.'), { frame: 'Ce modèle coûte 100 € ___ moins.' }),
        mcq('w18d02-g-e3', 'grammar', 'comparisons', L('Quelle est la différence … les deux modèles ?', 'Quelle est la différence … les deux modèles ?'), ['entre', 'avec', 'que'], 0, L('la différence entre A et B.', 'la différence entre A et B.')),
      ],
    },
    {
      id: 'w18d02-listen', type: 'listening', skill: 'listening', minutes: { 45: 15, 60: 20 }, outcomes: ['o-follow-comparison'],
      title: L('Listening: two cities, two phones', 'Nghe: hai thành phố, hai chiếc điện thoại'),
      steps: [
        { id: 'w18d02-l-d1', kind: 'dialogue', heading: L('Lyon ou Marseille ?', 'Lyon ou Marseille ?'), context: L('At the café, the old debate: Karim defends Marseille, Hugo defends Lyon.', 'Ở quán cà phê, cuộc tranh luận muôn thuở: Karim bênh Marseille, Hugo bênh Lyon.'), lines: [
          { sp: 'Karim', fr: 'Marseille est plus grande que Lyon ! Et il y a la mer.', en: 'Marseille is bigger than Lyon! And there’s the sea.', vi: 'Marseille lớn hơn Lyon! Mà lại có biển nữa.' },
          { sp: 'Hugo', fr: 'Oui, mais Lyon est plus belle. Le Vieux-Lyon, la Croix-Rousse…', en: 'Yes, but Lyon is more beautiful. Old Lyon, the Croix-Rousse…', vi: 'Ừ, nhưng Lyon đẹp hơn. Vieux-Lyon này, Croix-Rousse này…' },
          { sp: 'Karim', fr: 'À Marseille, il fait plus chaud, et les gens sont aussi sympas qu’ici !', en: 'In Marseille it’s warmer, and people are as friendly as here!', vi: 'Ở Marseille trời ấm hơn, và người dân cũng thân thiện như ở đây!' },
          { sp: 'Hugo', fr: 'D’accord, mais la cuisine lyonnaise est meilleure. Ça, c’est sûr !', en: 'OK, but Lyon’s cooking is better. That’s for sure!', vi: 'Được thôi, nhưng ẩm thực Lyon ngon hơn. Cái đó thì chắc chắn!' },
          { sp: 'Karim', fr: 'Quoi ? Et la bouillabaisse de ma mère, alors ? Bon… un match : Lyon–Marseille, le mois prochain. L’équipe de la meilleure ville gagne !', en: 'What? And my mother’s bouillabaisse, then? Right… a match: Lyon–Marseille, next month. The better city’s team wins!', vi: 'Cái gì? Thế món bouillabaisse của mẹ tớ thì sao? Thôi được… một trận đấu: Lyon–Marseille, tháng sau. Đội của thành phố nào ngon hơn thì thắng!' },
          { sp: 'Hugo', fr: 'Comme en janvier ? Lyon a gagné deux à un !', en: 'Like in January? Lyon won two–one!', vi: 'Như hồi tháng một á? Lyon thắng hai–một đấy nhé!' }],
          glossary: [['les gens', L('people', 'người dân, mọi người')], ['la bouillabaisse', L('bouillabaisse (Marseille fish soup)', 'súp cá kiểu Marseille')], ['l’équipe', L('the team', 'đội')]] },
        mcq('w18d02-l-q1', 'listening', 'comparisons', L('What does Karim say about Marseille?', 'Karim nói gì về Marseille?'), ['It is bigger and warmer', 'It is more beautiful', 'Its cooking is better'], 0, L('plus grande que Lyon… il fait plus chaud.', 'plus grande que Lyon… il fait plus chaud.'), { optionsVi: ['Lớn hơn và ấm hơn', 'Đẹp hơn', 'Ẩm thực ngon hơn'] }),
        mcq('w18d02-l-q2', 'listening', 'comparisons', L('For Hugo, what is better in Lyon?', 'Với Hugo, Lyon hơn ở điểm gì?'), ['The sea', 'The cooking', 'The weather'], 1, L('la cuisine lyonnaise est meilleure.', 'la cuisine lyonnaise est meilleure.'), { optionsVi: ['Biển', 'Ẩm thực', 'Thời tiết'] }),
        mcq('w18d02-l-q3', 'listening', 'comparisons', L('« Les gens sont aussi sympas qu’ici » means people in Marseille are…', '« Les gens sont aussi sympas qu’ici » nghĩa là người Marseille…'), ['friendlier', 'less friendly', 'as friendly'], 2, L('aussi … que = as … as.', 'aussi … que = như nhau.'), { optionsVi: ['thân thiện hơn', 'kém thân thiện hơn', 'thân thiện như nhau'] }),
        { id: 'w18d02-l-d2', kind: 'dialogue', heading: L('Au magasin de téléphones', 'Au magasin de téléphones'), context: L('Minh’s old phone is very slow. A salesperson shows him two models.', 'Điện thoại cũ của Minh chậm lắm rồi. Một nhân viên bán hàng giới thiệu hai mẫu.'), lines: [
          { sp: 'La vendeuse', fr: 'Alors, le modèle A coûte 299 €, et le modèle B, 199 €.', en: 'So, model A costs 299 €, and model B 199 €.', vi: 'Vậy ạ, mẫu A giá 299 €, còn mẫu B 199 €.' },
          { sp: 'Minh', fr: 'Quelle est la différence entre les deux ?', en: 'What’s the difference between the two?', vi: 'Hai mẫu khác nhau ở chỗ nào ạ?' },
          { sp: 'La vendeuse', fr: 'Le A a un écran plus grand, et il est plus rapide. Mais le B est plus léger, et il coûte 100 € de moins.', en: 'The A has a bigger screen and it’s faster. But the B is lighter, and it costs 100 € less.', vi: 'Mẫu A màn hình lớn hơn và nhanh hơn. Nhưng mẫu B nhẹ hơn, và rẻ hơn 100 €.' },
          { sp: 'Minh', fr: 'Et la photo ?', en: 'And the camera?', vi: 'Thế còn chụp ảnh?' },
          { sp: 'La vendeuse', fr: 'Aussi bonne sur les deux : c’est le même appareil photo.', en: 'Just as good on both: it’s the same camera.', vi: 'Hai mẫu như nhau: cùng một camera ạ.' },
          { sp: 'Minh', fr: 'Alors le B ! Il est moins cher, et mon ancien téléphone était plus lourd que… qu’un dictionnaire !', en: 'Then the B! It’s cheaper, and my old phone was heavier than… than a dictionary!', vi: 'Vậy em lấy mẫu B! Nó rẻ hơn, mà điện thoại cũ của em thì nặng hơn cả… cuốn từ điển!' }],
          glossary: [['le même / la même', L('the same', 'cùng một, giống nhau')], ['l’appareil photo', L('the camera', 'máy ảnh, camera')], ['le dictionnaire', L('the dictionary', 'cuốn từ điển')]] },
        mcq('w18d02-l-q4', 'listening', 'comparisons', L('What are the two prices?', 'Giá hai mẫu là bao nhiêu?'), ['A: 299 €, B: 199 €', 'A: 199 €, B: 299 €', 'A: 299 €, B: 99 €'], 0, L('le modèle A coûte 299 €, et le modèle B, 199 €.', 'le modèle A coûte 299 €, et le modèle B, 199 €.'), { optionsVi: ['A: 299 €, B: 199 €', 'A: 199 €, B: 299 €', 'A: 299 €, B: 99 €'] }),
        mcq('w18d02-l-q5', 'listening', 'comparisons', L('Which is true?', 'Câu nào đúng?'), ['The B has a bigger screen', 'The A is faster', 'The cameras are different'], 1, L('Le A… est plus rapide.', 'Le A… est plus rapide.'), { optionsVi: ['Mẫu B màn hình lớn hơn', 'Mẫu A nhanh hơn', 'Camera khác nhau'] }),
        mcq('w18d02-l-q6', 'listening', 'comparisons', L('Why does Minh choose the B?', 'Vì sao Minh chọn mẫu B?'), ['It is faster', 'It has a bigger screen', 'It is cheaper and lighter'], 2, L('Il est moins cher… plus léger.', 'Il est moins cher… plus léger.'), { optionsVi: ['Nó nhanh hơn', 'Màn hình lớn hơn', 'Nó rẻ hơn và nhẹ hơn'] }),
      ],
    },
    {
      id: 'w18d02-pron', type: 'pronunciation', skill: 'pronunciation', minutes: { 45: 8, 60: 10 }, outcomes: ['o-hear-plus'],
      title: L('Pronunciation: the three sounds of plus', 'Phát âm: ba cách đọc của plus'),
      steps: [
        info('w18d02-p-i1', L('One word, three sounds', 'Một từ, ba cách đọc'), [
          { t: 'p', text: L('plus is said [ply] before a consonant (plus grand), [plyz] in liaison before a vowel (plus âgé), and [plys] at the end of a phrase or with numbers (100 € de plus). In ne… plus (week 15), it is never [plys]: je ne joue plus [ply].', 'plus đọc là [ply] trước phụ âm (plus grand), [plyz] khi nối âm trước nguyên âm (plus âgé), và [plys] ở cuối cụm hoặc với con số (100 € de plus). Trong ne… plus (tuần 15), không bao giờ đọc [plys]: je ne joue plus [ply].') },
          { t: 'tip', text: L('Say the ladder aloud: plus grand [ply] · plus âgé [plyz] · deux ans de plus [plys].', 'Hãy đọc to chuỗi: plus grand [ply] · plus âgé [plyz] · deux ans de plus [plys].') },
        ]),
        mcq('w18d02-p-e1', 'pronunciation', 'comparisons', L('Listen. Do you hear the liaison [plyz]?', 'Nghe. Bạn có nghe thấy nối âm [plyz] không?'), ['Yes — plus âgé', 'No — plus grand'], 0, L('plus âgé: the z liaison before the vowel.', 'plus âgé: nối âm z trước nguyên âm.'), { audio: 'Carmen est plus âgée que Sofia.', optionsVi: ['Có — plus âgé', 'Không — plus grand'] }),
        mcq('w18d02-p-e2', 'pronunciation', 'comparisons', L('Listen. Which do you hear at the end?', 'Nghe. Bạn nghe thấy gì ở cuối câu?'), ['[ply]', '[plys]'], 1, L('With a number at the end: de plus [plys].', 'Với con số ở cuối: de plus [plys].'), { audio: 'Il a deux ans de plus.' }),
        mcq('w18d02-p-e3', 'pronunciation', 'comparisons', L('Listen. Comparison or ne… plus?', 'Nghe. So sánh hay ne… plus?'), ['comparison (plus … que)', 'ne… plus (not any more)'], 1, L('Je ne joue plus: not any more.', 'Je ne joue plus: không còn nữa.'), { audio: 'Je ne joue plus au tennis.', optionsVi: ['so sánh (plus … que)', 'ne… plus (không còn nữa)'] }),
        dictation('w18d02-p-dict1', 'Ce modèle est plus léger et moins cher.', L('plus [ply] léger, moins cher.', 'plus [ply] léger, moins cher.')),
      ],
    },
    {
      id: 'w18d02-produce', type: 'production', skill: 'speaking', minutes: { 45: 5, 60: 7 }, outcomes: ['o-follow-comparison'],
      title: L('Speaking and writing: your own debate', 'Nói và viết: cuộc tranh luận của bạn'),
      steps: [
        { id: 'w18d02-s1', kind: 'speak', skill: 'speaking',
          prompt: L('Compare two cities you know, like Karim and Hugo: size, weather, food — three sentences.', 'So sánh hai thành phố bạn biết, như Karim và Hugo: độ lớn, thời tiết, đồ ăn — ba câu.'),
          question: 'Ta ville et Lyon, c’est comment ?', reference: 'Ma ville est plus petite que Lyon, mais il fait plus chaud. Les rues sont moins calmes ! Et la cuisine… est aussi bonne, mais différente.' },
        { id: 'w18d02-w1', kind: 'write', skill: 'writing', optional45: true,
          prompt: L('You are choosing between two objects (phones, bikes, bags). Write two sentences comparing them, one with a price difference.', 'Bạn đang chọn giữa hai đồ vật (điện thoại, xe đạp, túi). Viết hai câu so sánh, một câu có mức chênh lệch giá.'),
          model: 'Le vélo bleu est plus léger que le noir. Mais le noir coûte 40 € de moins !',
          hints: [{ re: '(?<![a-zà-ÿœ])(plus|moins|aussi) [a-zéèêâîôç]+ qu', label: L('A comparison with que.', 'Đã có so sánh với que.'), miss: L('Compare: plus léger que…', 'So sánh: plus léger que…') },
            { re: '(?<![a-zà-ÿœ])de (plus|moins)(?![a-zà-ÿœ])', label: L('de plus / de moins.', 'Đã có de plus / de moins.'), miss: L('Give the difference: 40 € de moins.', 'Nêu mức chênh lệch: 40 € de moins.') }],
          checklist: [L('plus / moins / aussi + adjective + que.', 'plus / moins / aussi + tính từ + que.'), L('Number + de plus / de moins.', 'Con số + de plus / de moins.')] },
      ],
    },
    {
      id: 'w18d02-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 5, 60: 7 }, outcomes: ['o-hear-plus'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        mcq('w18d02-c1', 'grammar', 'comparisons', L('In « plus âgé », plus is said…', 'Trong « plus âgé », plus đọc là…'), ['[ply]', '[plyz]', '[plys]'], 1, L('Liaison before the vowel: [plyz].', 'Nối âm trước nguyên âm: [plyz].')),
        text('w18d02-c2', 'grammar', 'comparisons', L('Complete: Carmen a six ans ___ plus que Sofia.', 'Hoàn thành: Carmen a six ans ___ plus que Sofia.'), ['de'], L('six ans de plus que.', 'six ans de plus que.'), { frame: 'Carmen a six ans ___ plus que Sofia.' }),
        mcq('w18d02-c3', 'grammar', 'reflexives', L('Review from week 17: Hier, nous … promenés au Vieux-Lyon.', 'Ôn tuần 17: Hier, nous … promenés au Vieux-Lyon.'), ['nous sommes', 'sommes', 'nous avons'], 0, L('nous nous sommes promenés.', 'nous nous sommes promenés.')),
      ],
    },
  ],
};

day.provenance.created = '2026-11-30';

day.provenance.created = '2026-11-30';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-11-30', by: 'Claude (AI acting as French teacher) + automated QA', notes: "A listening question asked why but its options answered what prices; the question rewritten. The ne… plus example reused fumer, removed from the course in week 15; replaced with jouer. A title containing the invented spelling pluz rewritten. The January Lyon–Marseille score (2–1) matches week 13." };

require('./_culture')(day);
module.exports = day;
