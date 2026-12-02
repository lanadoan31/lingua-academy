// Week 18 · Day 1 — Comparatives: plus / moins / aussi … que; meilleur. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-vieux', fr: 'vieux / vieil / vieille', pos: 'adjective', ipa: 'vjø', en: 'old', vi: 'già; cũ',
    ex: { fr: 'Mon vélo est vieux, mais il marche très bien.', en: 'My bike is old, but it works very well.', vi: 'Xe đạp của tôi cũ rồi, nhưng vẫn chạy rất tốt.' }, note: L('vieil before a vowel: un vieil ami. For people, âgé (week 5) is more polite.', 'vieil trước nguyên âm: un vieil ami. Với người, âgé (tuần 5) lịch sự hơn.') },
  { id: 'v-rapide', fr: 'rapide', pos: 'adjective', ipa: 'ʁa.pid', en: 'fast', vi: 'nhanh',
    ex: { fr: 'Le métro est plus rapide que le bus.', en: 'The metro is faster than the bus.', vi: 'Tàu điện ngầm nhanh hơn xe buýt.' }, note: L('The adverb is vite (week 16): il marche vite.', 'Trạng từ là vite (tuần 16): il marche vite.') },
  { id: 'v-lent', fr: 'lent / lente', pos: 'adjective', ipa: 'lɑ̃', en: 'slow', vi: 'chậm',
    ex: { fr: 'Le week-end, les matins sont lents et agréables.', en: 'At the weekend, mornings are slow and pleasant.', vi: 'Cuối tuần, buổi sáng chậm rãi và dễ chịu.' }, note: L('Feminine lente [lɑ̃t].', 'Giống cái lente [lɑ̃t].') },
  { id: 'v-facile', fr: 'facile', pos: 'adjective', ipa: 'fa.sil', en: 'easy', vi: 'dễ',
    ex: { fr: 'Cet exercice est facile !', en: 'This exercise is easy!', vi: 'Bài tập này dễ mà!' }, note: null },
  { id: 'v-difficile', fr: 'difficile', pos: 'adjective', ipa: 'di.fi.sil', en: 'difficult, hard', vi: 'khó',
    ex: { fr: 'Le français est moins difficile qu’avant !', en: 'French is less difficult than before!', vi: 'Tiếng Pháp giờ đỡ khó hơn trước rồi!' }, note: null },
  { id: 'v-fort', fr: 'fort / forte', pos: 'adjective', ipa: 'fɔʁ', en: 'strong; good (at something)', vi: 'khỏe, mạnh; giỏi',
    ex: { fr: 'Hoa est forte en maths.', en: 'Hoa is good at maths.', vi: 'Hoa giỏi toán.' }, note: L('fort en + subject = good at it.', 'fort en + môn học = giỏi môn đó.') },
  { id: 'v-pratique', fr: 'pratique', pos: 'adjective', ipa: 'pʁa.tik', en: 'practical, handy', vi: 'tiện, tiện lợi',
    ex: { fr: 'Le vélo, c’est pratique en ville.', en: 'A bike is handy in town.', vi: 'Xe đạp rất tiện trong thành phố.' }, note: null },
  { id: 'v-confortable', fr: 'confortable', pos: 'adjective', ipa: 'kɔ̃.fɔʁ.tabl', en: 'comfortable', vi: 'thoải mái, êm',
    ex: { fr: 'Le bus est moins confortable que le train.', en: 'The bus is less comfortable than the train.', vi: 'Xe buýt kém thoải mái hơn tàu hỏa.' }, note: null },
  { id: 'v-agreable', fr: 'agréable', pos: 'adjective', ipa: 'a.gʁe.abl', en: 'pleasant, nice', vi: 'dễ chịu, thú vị',
    ex: { fr: 'Les matins de week-end sont très agréables.', en: 'Weekend mornings are very pleasant.', vi: 'Buổi sáng cuối tuần rất dễ chịu.' }, note: null },
  { id: 'v-meilleur', fr: 'meilleur / meilleure', pos: 'adjective', ipa: 'mɛ.jœʁ', en: 'better', vi: 'tốt hơn, ngon hơn',
    ex: { fr: 'Le café de Karim est meilleur que mon café !', en: 'Karim’s coffee is better than my coffee!', vi: 'Cà phê của Karim ngon hơn cà phê của tôi!' }, note: L('The comparative of bon — never plus bon.', 'Dạng so sánh của bon — không bao giờ nói plus bon.') },
];

const day = {
  ...meta(18, 1, 'a2', L('Faster, easier, better: comparing', 'Nhanh hơn, dễ hơn, tốt hơn: so sánh')),
  prerequisites: ['fr-a2-w17-d06'],
  outcomes: [
    { id: 'o-comparative', ...L('Compare people and things: plus / moins / aussi + adjective + que; bon → meilleur.', 'So sánh người và vật: plus / moins / aussi + tính từ + que; bon → meilleur.') },
    { id: 'o-compare-people', ...L('Describe and compare two people (age, size, personality).', 'Miêu tả và so sánh hai người (tuổi, vóc dáng, tính cách).') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w18d01-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 6, 60: 8 }, outcomes: ['o-comparative'],
      title: L('New words: adjectives for comparing', 'Từ mới: tính từ để so sánh'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w18d01-v-match', 'vocabulary', 'comparisons', L('Match each adjective with its opposite or meaning.', 'Nối mỗi tính từ với từ trái nghĩa hoặc nghĩa của nó.'),
          [['rapide', L('fast', 'nhanh')], ['lent', L('slow', 'chậm')], ['facile', L('easy', 'dễ')],
           ['difficile', L('difficult', 'khó')], ['pratique', L('handy', 'tiện lợi')], ['confortable', L('comfortable', 'thoải mái')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w18d01-v-e1', 'vocabulary', 'comparisons', L('vieux, vieil ou vieille ? « un … ami »', 'vieux, vieil hay vieille? « un … ami »'), ['vieux', 'vieil', 'vieille'], 1, L('Before a vowel: un vieil ami.', 'Trước nguyên âm: un vieil ami.')),
      ],
    },
    {
      id: 'w18d01-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 15, 60: 19 }, outcomes: ['o-comparative', 'o-compare-people'],
      title: L('Grammar: plus… que, moins… que, aussi… que', 'Ngữ pháp: plus… que, moins… que, aussi… que'),
      grammarTopic: { id: 'g-comparative', level: 'a2', title: L('The comparative of adjectives; meilleur', 'So sánh hơn kém của tính từ; meilleur') },
      steps: [
        info('w18d01-g-i1', L('Three little words before the adjective', 'Ba từ nhỏ trước tính từ'), [
          { t: 'objective', text: L('By the end of this lesson you can compare two people or things: Le métro est plus rapide que le bus.', 'Cuối bài, bạn có thể so sánh hai người hoặc hai vật: Le métro est plus rapide que le bus.') },
          { t: 'table', head: [L('To say…', 'Để nói…'), L('Pattern', 'Mẫu câu'), L('Example', 'Ví dụ')], rows: [
            [L('more … than', 'hơn'), 'plus + adjective + que', 'Théo est plus grand que Jules.'],
            [L('less … than', 'kém hơn'), 'moins + adjective + que', 'Le bus est moins rapide que le métro.'],
            [L('as … as', 'bằng, ngang nhau'), 'aussi + adjective + que', 'Nadia est aussi grande que Samia.']] },
          { t: 'p', text: L('The adjective still agrees with the first noun (week 5): Hoa est plus grande que Minh. Mes sœurs sont plus jeunes que moi. After que, use a name or moi, toi, lui, elle, nous, vous, eux, elles.', 'Tính từ vẫn hòa hợp với danh từ thứ nhất (tuần 5): Hoa est plus grande que Minh. Mes sœurs sont plus jeunes que moi. Sau que, dùng tên riêng hoặc moi, toi, lui, elle, nous, vous, eux, elles.') },
          { t: 'tip', text: L('One exception: bon. “Better” is meilleur(e), never plus bon: Ce café est meilleur que l’autre. But “worse” can stay regular: plus mauvais (or pire — later).', 'Một ngoại lệ: bon. “Tốt hơn” là meilleur(e), không bao giờ nói plus bon: Ce café est meilleur que l’autre. Còn “tệ hơn” có thể nói bình thường: plus mauvais (hoặc pire — học sau).') },
          { t: 'examples', rows: [
            ['Nam est plus jeune que Linh.', L('Nam is younger than Linh.', 'Nam trẻ hơn Linh.')],
            ['Le français est moins difficile qu’avant.', L('French is less difficult than before.', 'Tiếng Pháp đỡ khó hơn trước.')],
            ['Les crêpes de Mme Dubois sont meilleures que mes crêpes !', L('Mme Dubois’s crêpes are better than my crêpes!', 'Bánh crêpe của cô Dubois ngon hơn bánh của tôi!')]] },
          { t: 'compare', text: L('English adds -er or “more”; French always uses plus before the adjective. Vietnamese puts hơn after: cao hơn = plus grand.', 'Tiếng Anh thêm -er hoặc “more”; tiếng Pháp luôn dùng plus trước tính từ. Tiếng Việt đặt hơn ở sau: cao hơn = plus grand.') },
          { t: 'mistakes', rows: [
            ['Ce thé est plus bon que le café.', 'Ce thé est meilleur que le café.', L('bon → meilleur.', 'bon → meilleur.')],
            ['Hoa est plus grand que Minh.', 'Hoa est plus grande que Minh.', L('Hoa is a woman: grande.', 'Hoa là nữ: grande.')],
            ['Il est plus jeune que je.', 'Il est plus jeune que moi.', L('After que: moi, toi, lui…', 'Sau que: moi, toi, lui…')]] },
        ]),
        mcq('w18d01-g-e1', 'grammar', 'comparisons', L('Le métro est … rapide que le bus. (+)', 'Le métro est … rapide que le bus. (+)'), ['plus', 'moins', 'aussi'], 0, L('More: plus … que.', 'Hơn: plus … que.')),
        text('w18d01-g-e2', 'grammar', 'comparisons', L('Complete: Jules (14 ans) est ___ jeune que Théo (24 ans).', 'Hoàn thành: Jules (14 tuổi) ___ jeune que Théo (24 tuổi).'), ['plus'], L('14 < 24: plus jeune.', '14 < 24: plus jeune.'), { frame: 'Jules est ___ jeune que Théo.' }),
        mcq('w18d01-g-e3', 'grammar', 'comparisons', L('Nadia et Samia ont 18 ans toutes les deux. Nadia est … âgée que Samia.', 'Nadia và Samia đều 18 tuổi. Nadia … âgée que Samia.'), ['plus', 'aussi', 'moins'], 1, L('Twins, same age: aussi … que.', 'Sinh đôi, cùng tuổi: aussi … que.')),
        mcq('w18d01-g-e4', 'grammar', 'comparisons', L('Ce restaurant est … que l’autre. (bon +)', 'Ce restaurant est … que l’autre. (bon +)'), ['plus bon', 'mieux', 'meilleur'], 2, L('bon → meilleur (plus bon does not exist).', 'bon → meilleur (không có plus bon).')),
        text('w18d01-g-e5', 'grammar', 'comparisons', L('Complete with grand (agreeing): Hoa est plus ___ que son frère.', 'Hoàn thành với grand (hòa hợp): Hoa est plus ___ que son frère.'), ['grande'], L('Hoa → grande.', 'Hoa → grande.'), { frame: 'Hoa est plus ___ que son frère.' }),
        mcq('w18d01-g-e6', 'grammar', 'comparisons', L('Mon vélo est vieux, mais il est … pratique que le bus. (+)', 'Mon vélo est vieux, mais il est … pratique que le bus. (+)'), ['aussi', 'plus', 'que'], 1, L('More practical: plus pratique que.', 'Tiện hơn: plus pratique que.')),
        text('w18d01-g-e7', 'grammar', 'comparisons', L('Complete: Il est plus fort que ___. (= than me)', 'Hoàn thành: Il est plus fort que ___. (= hơn tôi)'), ['moi'], L('After que: moi.', 'Sau que: moi.'), { frame: 'Il est plus fort que ___.' }),
        mcq('w18d01-g-e8', 'grammar', 'comparisons', L('Les crêpes de la boulangerie sont … que mes crêpes. (bon +)', 'Les crêpes de la boulangerie sont … que mes crêpes. (bon +)'), ['meilleurs', 'meilleures', 'meilleur'], 1, L('les crêpes (f pl) → meilleures.', 'les crêpes (giống cái, số nhiều) → meilleures.')),
        order('w18d01-g-e9', 'grammar', 'comparisons', L('Put the words in order: “The train is more comfortable than the bus.”', 'Sắp xếp các từ: “Tàu hỏa thoải mái hơn xe buýt.”'),
          ['Le', 'train', 'est', 'plus', 'confortable', 'que', 'le', 'bus'], L('plus + adjective + que.', 'plus + tính từ + que.'), ['que', 'confortable', 'Le', 'bus', 'est', 'le', 'plus', 'train']),
      ],
    },
    {
      id: 'w18d01-listen', type: 'listening', skill: 'listening', minutes: { 45: 12, 60: 16 }, outcomes: ['o-compare-people'],
      title: L('Listening: brothers and sisters', 'Nghe: anh chị em'),
      steps: [
        { id: 'w18d01-l-d1', kind: 'dialogue', heading: L('Plus grand, plus jeune…', 'Plus grand, plus jeune…'), context: L('Monday 15 February. Mme Dubois starts the comparison chapter with the students’ families.', 'Thứ hai, ngày 15 tháng hai. Cô Dubois mở đầu chương so sánh bằng gia đình của học viên.'), lines: [
          { sp: 'Mme Dubois', fr: 'Aujourd’hui, on compare ! Minh, votre sœur Hoa et vous, qui est plus grand ?', en: 'Today we’re comparing! Minh, your sister Hoa and you — who is taller?', vi: 'Hôm nay chúng ta so sánh! Minh, em gái Hoa và em, ai cao hơn?' },
          { sp: 'Minh', fr: 'Hoa est plus grande que moi — et elle a seize ans ! Elle est aussi plus forte en maths.', en: 'Hoa is taller than me — and she’s sixteen! She’s also better at maths.', vi: 'Hoa cao hơn em — mà con bé mới mười sáu tuổi! Nó còn giỏi toán hơn em nữa.' },
          { sp: 'Linh', fr: 'Mon frère Nam est plus jeune que moi, mais il est plus sportif : il joue au football tous les jours.', en: 'My brother Nam is younger than me, but he’s sportier: he plays football every day.', vi: 'Em trai Nam nhỏ tuổi hơn em, nhưng nó thể thao hơn: ngày nào nó cũng đá bóng.' },
          { sp: 'Sofia', fr: 'Ma sœur Carmen est plus âgée que moi : elle a trente-deux ans. Mais je suis aussi grande qu’elle maintenant !', en: 'My sister Carmen is older than me: she’s thirty-two. But I’m as tall as her now!', vi: 'Chị Carmen lớn hơn em: chị ấy ba mươi hai tuổi. Nhưng giờ em cao bằng chị ấy rồi!' },
          { sp: 'Anna', fr: 'Moi, je suis moins bavarde que ma mère… Tout le monde est moins bavard que ma mère !', en: 'Me, I’m less chatty than my mother… Everyone is less chatty than my mother!', vi: 'Em thì ít nói hơn mẹ em… Mà ai cũng ít nói hơn mẹ em!' },
          { sp: 'Mme Dubois', fr: 'Ha ha ! Plus grand que, moins bavard que, aussi grande que… Vous comparez déjà très bien !', en: 'Ha ha! Taller than, less chatty than, as tall as… You’re already comparing very well!', vi: 'Ha ha! Cao hơn, ít nói hơn, cao bằng… Các em so sánh giỏi lắm rồi đấy!' }],
          glossary: [['sportif / sportive', L('sporty (week 5)', 'thể thao, năng vận động (tuần 5)')], ['bavard / bavarde', L('chatty (week 5)', 'nói nhiều (tuần 5)')]] },
        mcq('w18d01-l-q1', 'listening', 'comparisons', L('Who is taller, Minh or Hoa?', 'Ai cao hơn, Minh hay Hoa?'), ['Minh', 'Hoa', 'They are the same height'], 1, L('Hoa est plus grande que moi.', 'Hoa est plus grande que moi.'), { optionsVi: ['Minh', 'Hoa', 'Hai người cao bằng nhau'] }),
        mcq('w18d01-l-q2', 'listening', 'comparisons', L('What does Linh say about Nam?', 'Linh nói gì về Nam?'), ['He is older and sportier', 'He is younger but sportier', 'He is as sporty as her'], 1, L('plus jeune que moi, mais il est plus sportif.', 'plus jeune que moi, mais il est plus sportif.'), { optionsVi: ['Cậu ấy lớn hơn và thể thao hơn', 'Cậu ấy nhỏ hơn nhưng thể thao hơn', 'Cậu ấy thể thao ngang cô ấy'] }),
        mcq('w18d01-l-q3', 'listening', 'comparisons', L('« Je suis aussi grande qu’elle » — Sofia and Carmen are…', '« Je suis aussi grande qu’elle » — Sofia và Carmen…'), ['the same height', 'different heights', 'the same age'], 0, L('aussi grande que = as tall as.', 'aussi grande que = cao bằng.'), { optionsVi: ['cao bằng nhau', 'cao khác nhau', 'bằng tuổi nhau'] }),
        mcq('w18d01-l-q4', 'listening', 'comparisons', L('Listen. Is the metro faster or slower than the bus?', 'Nghe. Tàu điện ngầm nhanh hơn hay chậm hơn xe buýt?'), ['Faster', 'Slower', 'The same'], 0, L('plus rapide que le bus.', 'plus rapide que le bus.'), { audio: 'Le métro est plus rapide que le bus.', optionsVi: ['Nhanh hơn', 'Chậm hơn', 'Như nhau'] }),
        mcq('w18d01-l-q5', 'listening', 'comparisons', L('Listen. plus, moins or aussi?', 'Nghe. plus, moins hay aussi?'), ['plus', 'moins', 'aussi'], 2, L('aussi facile que: as easy as.', 'aussi facile que: dễ như nhau.'), { audio: 'Cet exercice est aussi facile que le premier.' }),
        dictation('w18d01-l-dict1', 'Ma sœur est plus jeune que moi.', L('plus … que; moi after que.', 'plus … que; moi sau que.')),
      ],
    },
    {
      id: 'w18d01-produce', type: 'production', skill: 'writing', minutes: { 45: 7, 60: 9 }, outcomes: ['o-compare-people'],
      title: L('Writing and speaking: two people you know', 'Viết và nói: hai người bạn biết'),
      steps: [
        { id: 'w18d01-w1', kind: 'write', skill: 'writing',
          prompt: L('Compare two people you know (4 sentences): one plus… que, one moins… que, one aussi… que, and one meilleur(e).', 'So sánh hai người bạn biết (4 câu): một câu plus… que, một câu moins… que, một câu aussi… que, và một câu meilleur(e).'),
          model: 'Mon père est plus calme que ma mère. Ma mère est moins grande que lui, mais elle est aussi sportive que mon père. Et sa cuisine est meilleure — désolé, papa !',
          hints: [{ re: '(?<![a-zà-ÿœ])plus [a-zéèêâîôç]+ qu', label: L('plus … que.', 'Đã có plus … que.'), miss: L('Add plus + adjective + que…', 'Thêm plus + tính từ + que…') },
            { re: '(?<![a-zà-ÿœ])(moins|aussi) [a-zéèêâîôç]+ qu', label: L('moins or aussi … que.', 'Đã có moins hoặc aussi … que.'), miss: L('Add moins … que or aussi … que.', 'Thêm moins … que hoặc aussi … que.') },
            { re: '(?<![a-zà-ÿœ])meilleure?s?(?![a-zà-ÿœ])', label: L('meilleur(e).', 'Đã có meilleur(e).'), miss: L('Use meilleur(e) for bon.', 'Dùng meilleur(e) cho bon.') }],
          checklist: [L('The adjective agrees with the first person.', 'Tính từ hòa hợp với người thứ nhất.'), L('After que: moi, toi, lui, elle…', 'Sau que: moi, toi, lui, elle…'), L('bon → meilleur.', 'bon → meilleur.')] },
        { id: 'w18d01-s1', kind: 'speak', skill: 'speaking', optional45: true,
          prompt: L('A friend asks about you and your best friend. Compare yourselves in two sentences.', 'Một người bạn hỏi về bạn và bạn thân của bạn. Hãy so sánh hai người trong hai câu.'),
          question: 'Ton meilleur ami et toi, vous êtes comment ?', reference: 'Il est plus drôle que moi, mais je suis plus calme que lui. Et nous sommes aussi paresseux le dimanche !' },
      ],
    },
    {
      id: 'w18d01-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 5, 60: 8 }, outcomes: ['o-comparative'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        mcq('w18d01-c1', 'grammar', 'comparisons', L('Le train est … cher que le bus. (−)', 'Le train est … cher que le bus. (−)'), ['aussi', 'moins', 'plus'], 1, L('Less: moins … que.', 'Kém hơn: moins … que.')),
        text('w18d01-c2', 'grammar', 'comparisons', L('Complete: Ce café est ___ que l’autre. (bon +)', 'Hoàn thành: Ce café est ___ que l’autre. (bon +)'), ['meilleur'], L('bon → meilleur.', 'bon → meilleur.'), { frame: 'Ce café est ___ que l’autre.' }),
        mcq('w18d01-c3', 'grammar', 'reflexives', L('Review from week 17: Le dimanche, je … tard.', 'Ôn tuần 17: Le dimanche, je … tard.'), ['me lève', 'lève', 'se lève'], 0, L('je me lève.', 'je me lève.')),
      ],
    },
  ],
};

day.provenance.created = '2026-11-30';

day.provenance.created = '2026-11-30';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-11-30', by: 'Claude (AI acting as French teacher) + automated QA', notes: "An item where aussi was also correct (mon vélo est … pratique que le bus) was given the (+) cue every other tense/degree item carries. agréable was used before it was taught; added as a ninth word. A spacing error before a period fixed. Family facts verified: Hoa 16 and tall, Nam 15 and sporty, Carmen 32, Théo 24, Jules 14." };

require('./_culture')(day);
module.exports = day;
