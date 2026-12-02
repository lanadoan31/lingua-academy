// Week 47 · Day 4 — Grammar and writing: the argumentative essay — introduction (an accroche, the subject, the problématique, the plan announced), body (arguments, each with an example; concession and refutation from Monday), conclusion (a summary and an ouverture); dans un premier temps… dans un second temps…, en définitive. Story: Thursday 16 September, Linh drafts an essay for Mme Dubois at her flat; Bastien reads it. Culture: Victor Hugo's « Guerre aux démolisseurs ! » (written 1825, published 1832) and Prosper Mérimée, inspector general of historic monuments from 1834 — the birth of heritage protection in France. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-accroche', fr: 'accroche', pos: 'noun', gender: 'f', article: 'l’', plural: 'accroches', ipa: 'a.kʁɔʃ', en: 'hook (the first sentence that catches the reader)', vi: 'câu mở đầu gây chú ý',
    ex: { fr: 'Une citation fait une bonne accroche.', en: 'A quotation makes a good hook.', vi: 'Một câu trích dẫn là câu mở đầu gây chú ý tốt.' }, note: L('From accrocher, to hook, to hang.', 'Từ accrocher: móc, treo.') },
  { id: 'v-these', fr: 'thèse', pos: 'noun', gender: 'f', article: 'la', plural: 'thèses', ipa: 'tɛz', en: 'thesis, position defended', vi: 'luận điểm, quan điểm được bảo vệ',
    ex: { fr: 'L’auteur défend la thèse suivante : il faut protéger les vieux quartiers.', en: 'The author defends the following thesis: old districts must be protected.', vi: 'Tác giả bảo vệ luận điểm sau: phải bảo vệ các khu phố cũ.' }, note: L('Also a doctoral thesis: une thèse de doctorat.', 'Cũng có nghĩa là luận án: une thèse de doctorat.') },
  { id: 'v-illustrer', fr: 'illustrer', pos: 'verb', ipa: 'i.lys.tʁe', en: 'to illustrate (with an example)', vi: 'minh họa',
    ex: { fr: 'Illustrez chaque argument par un exemple.', en: 'Illustrate each argument with an example.', vi: 'Hãy minh họa mỗi lý lẽ bằng một ví dụ.' }, note: null },
  { id: 'v-en-definitive', fr: 'en définitive', pos: 'expression', ipa: 'ɑ̃ de.fi.ni.tiv', en: 'all in all, in the end', vi: 'rốt cuộc, tóm lại',
    ex: { fr: 'En définitive, protéger le patrimoine, c’est protéger notre mémoire.', en: 'All in all, protecting heritage means protecting our memory.', vi: 'Tóm lại, bảo vệ di sản là bảo vệ ký ức của chúng ta.' }, note: L('Starts a conclusion, like en somme (week 41).', 'Mở đầu phần kết luận, như en somme (tuần 41).') },
  { id: 'v-ouverture', fr: 'ouverture', pos: 'noun', gender: 'f', article: 'l’', plural: 'ouvertures', ipa: 'u.vɛʁ.tyʁ', en: 'opening; (in an essay) a wider question at the very end', vi: 'sự mở cửa; (trong bài luận) câu hỏi mở rộng ở cuối bài',
    ex: { fr: 'La conclusion se termine par une ouverture.', en: 'The conclusion ends with a wider question.', vi: 'Phần kết luận kết thúc bằng một câu hỏi mở rộng.' }, note: L('Week 45: l’ouverture de la médiathèque (from ouvrir). Here a new, school meaning.', 'Tuần 45: l’ouverture de la médiathèque (từ ouvrir). Ở đây là nghĩa mới, dùng trong nhà trường.') },
  { id: 'v-monument-historique', fr: 'monument historique', pos: 'noun', gender: 'm', article: 'le', plural: 'monuments historiques', ipa: 'mɔ.ny.mɑ̃ is.tɔ.ʁik', en: 'listed historic monument', vi: 'di tích lịch sử (được xếp hạng)',
    ex: { fr: 'L’hôtel de ville de Lyon est un monument historique.', en: 'Lyon’s town hall is a listed historic monument.', vi: 'Tòa thị chính Lyon là một di tích lịch sử được xếp hạng.' }, note: L('An official status in France since the nineteenth century.', 'Một danh hiệu chính thức ở Pháp từ thế kỷ XIX.') },
];

const day = {
  ...meta(47, 4, 'b2', L('Introduction, body, conclusion — the argumentative essay', 'Mở bài, thân bài, kết luận — bài luận nghị luận')),
  prerequisites: ['fr-b2-w47-d03'],
  outcomes: [
    { id: 'o-plan-essai', ...L('Build an argumentative essay: introduction, two parts with examples, conclusion with an ouverture.', 'Xây dựng một bài luận nghị luận: mở bài, hai phần có ví dụ, kết luận có câu mở rộng.') },
    { id: 'o-ecrire-essai', ...L('Write a 180–220-word essay — a step towards the longer essays of weeks 49–52.', 'Viết một bài luận 180–220 từ — một bước tiến tới các bài luận dài hơn ở tuần 49–52.') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w47d04-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 6, 60: 8 }, outcomes: ['o-plan-essai'],
      title: L('New words: the essay', 'Từ mới: bài luận'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w47d04-v-match', 'vocabulary', 'argument', L('Match each word with its meaning.', 'Nối mỗi từ với nghĩa của nó.'),
          [['l’accroche', L('hook', 'câu mở đầu gây chú ý')], ['la thèse', L('thesis', 'luận điểm')], ['illustrer', L('to illustrate', 'minh họa')], ['en définitive', L('all in all', 'tóm lại')], ['l’ouverture', L('wider question at the end', 'câu hỏi mở rộng ở cuối')], ['le monument historique', L('listed monument', 'di tích lịch sử')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w47d04-v-e1', 'vocabulary', 'argument', L('The very first sentence of an essay, which catches the reader, is…', 'Câu đầu tiên của bài luận, thu hút người đọc, là…'), ['l’ouverture', 'l’accroche', 'la thèse'], 1, L('l’accroche opens; l’ouverture closes.', 'l’accroche mở đầu; l’ouverture khép lại.')),
      ],
    },
    {
      id: 'w47d04-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 13, 60: 17 }, outcomes: ['o-plan-essai'],
      title: L('The plan of an essay', 'Dàn ý một bài luận'),
      grammarTopic: { id: 'g-essai-argumentatif', level: 'b2', title: L('The argumentative essay: accroche, problématique, annonce du plan; dans un premier temps… dans un second temps…; argument + exemple; conclusion: bilan + ouverture; en définitive', 'Bài luận nghị luận: câu mở đầu, vấn đề đặt ra, giới thiệu dàn ý; dans un premier temps… dans un second temps…; lý lẽ + ví dụ; kết luận: tổng kết + câu mở rộng; en définitive') },
      steps: [
        info('w47d04-g-i1', L('Three parts, one road map', 'Ba phần, một lộ trình'), [
          { t: 'objective', text: L('Guide the reader: say where you are going, go there, then say where you have arrived.', 'Dẫn đường cho người đọc: nói bạn sẽ đi đâu, đi đến đó, rồi nói bạn đã đến đâu.') },
          { t: 'table', head: [L('Part', 'Phần'), L('Content', 'Nội dung'), L('Formulas', 'Công thức')], rows: [
            [L('Introduction', 'Mở bài'), L('accroche → subject → problématique → plan', 'câu mở đầu → chủ đề → vấn đề → dàn ý'), 'En 1832, Victor Hugo lançait déjà « Guerre aux démolisseurs ! »… · On peut se demander si… · Nous verrons dans un premier temps…, puis…'],
            [L('Body', 'Thân bài'), L('2 parts; each argument + an example; a concession', '2 phần; mỗi lý lẽ + một ví dụ; một sự nhượng bộ'), 'Dans un premier temps, … En effet, … Par exemple, … Certes, … mais…'],
            [L('Conclusion', 'Kết luận'), L('summary + your answer + ouverture', 'tổng kết + câu trả lời của bạn + câu mở rộng'), 'En définitive, … · Reste à savoir si…']] },
          { t: 'p', text: L('Two French habits: the problématique is often an indirect question (« On peut se demander si… », no inversion, no question mark), and the ouverture opens a related question without answering it.', 'Hai thói quen của người Pháp: vấn đề đặt ra thường là câu hỏi gián tiếp (« On peut se demander si… », không đảo ngữ, không có dấu hỏi), và câu mở rộng mở ra một câu hỏi liên quan mà không trả lời nó.') },
          { t: 'mistakes', rows: [
            ['On peut se demander si faut-il protéger tout ?', 'On peut se demander s’il faut tout protéger.', L('Indirect question: no inversion, no question mark; si + il = s’il.', 'Câu hỏi gián tiếp: không đảo ngữ, không dấu hỏi; si + il = s’il.')],
            ['En conclusion, je pense que oui. Fin.', 'En définitive, … Reste à savoir si…', L('A conclusion sums up and opens.', 'Kết luận tổng kết và mở rộng.')]] },
        ]),
        mcq('w47d04-g-e1', 'grammar', 'argument', L('Which is a correct problématique?', 'Câu nào là một vấn đề đặt ra đúng?'), ['On peut se demander s’il faut-il tout protéger.', 'On peut se demander si faut-il tout protéger ?', 'On peut se demander s’il faut tout protéger.'], 2, L('Indirect question: s’il faut…, no inversion.', 'Câu hỏi gián tiếp: s’il faut…, không đảo ngữ.')),
        order('w47d04-g-e2', 'grammar', 'argument', L('Put the introduction in order.', 'Sắp xếp phần mở bài.'),
          ['En 1832, Victor Hugo lançait déjà « Guerre aux démolisseurs ! ».', 'Aujourd’hui encore, des quartiers anciens disparaissent.', 'On peut se demander s’il faut tout protéger.', 'Nous verrons d’abord…, puis…'], L('Accroche → subject → problématique → plan.', 'Câu mở đầu → chủ đề → vấn đề → dàn ý.'), ['On peut se demander s’il faut tout protéger.', 'Nous verrons d’abord…, puis…', 'En 1832, Victor Hugo lançait déjà « Guerre aux démolisseurs ! ».', 'Aujourd’hui encore, des quartiers anciens disparaissent.']),
        mcq('w47d04-g-e3', 'grammar', 'argument', L('« Reste à savoir si nos villes pourront rester vivantes. » This is…', '« Reste à savoir si nos villes pourront rester vivantes. » Đây là…'), ['an accroche', 'an ouverture', 'an example'], 1, L('A wider question at the very end.', 'Một câu hỏi mở rộng ở cuối bài.'), { optionsVi: ['một câu mở đầu', 'một câu mở rộng', 'một ví dụ'] }),
        text('w47d04-g-e4', 'grammar', 'argument', L('One word: « Dans un ___ temps, nous verrons les limites de cette idée. » (second part)', 'Một từ: « Dans un ___ temps, nous verrons les limites de cette idée. » (phần thứ hai)'), ['second', 'deuxième'], L('dans un premier temps… dans un second temps.', 'dans un premier temps… dans un second temps.'), { frame: 'Dans un ___ temps, nous verrons les limites de cette idée.' }),
        mcq('w47d04-g-e5', 'grammar', 'argument', L('What must follow an argument in the body?', 'Điều gì phải theo sau một lý lẽ trong thân bài?'), ['a new problématique', 'the conclusion', 'an example that illustrates it'], 2, L('argument + exemple, always.', 'lý lẽ + ví dụ, luôn luôn.'), { optionsVi: ['một vấn đề mới', 'phần kết luận', 'một ví dụ minh họa cho nó'] }),
        mcq('w47d04-g-e6', 'grammar', 'argument', L('Review (week 41): « Certes, ce bâtiment est vieux ; … il fait partie de notre histoire. »', 'Ôn (tuần 41): « Certes, ce bâtiment est vieux ; … il fait partie de notre histoire. »'), ['donc', 'mais', 'parce que'], 1, L('Certes… mais: concession, then the main point.', 'Certes… mais: nhượng bộ, rồi đến ý chính.')),
      ],
    },
    {
      id: 'w47d04-read', type: 'reading', skill: 'reading', minutes: { 45: 8, 60: 10 }, outcomes: ['o-plan-essai'],
      title: L('Reading: Linh’s introduction', 'Đọc: phần mở bài của Linh'),
      steps: [
        { id: 'w47d04-r-d1', kind: 'dialogue', heading: L('« Ton accroche est parfaite »', '« Câu mở đầu của cậu hoàn hảo »'), context: L('Thursday 16 September, 18 h 30, at Linh’s flat. Mme Dubois’s homework: an essay, « Faut-il protéger tous les bâtiments anciens ? ». Bastien, the architecture student, reads Linh’s draft (tu).', 'Thứ năm, ngày 16 tháng chín, 18 giờ 30, ở căn hộ của Linh. Bài tập của cô Dubois: một bài luận, « Có nên bảo vệ mọi công trình cổ không? ». Bastien, sinh viên kiến trúc, đọc bản nháp của Linh (xưng tu).'), lines: [
          { sp: 'Bastien', fr: 'Ton accroche est parfaite : « Guerre aux démolisseurs ! », Victor Hugo. Tu sais que c’est un de nos premiers textes de cours ?', en: 'Your hook is perfect: “War on the demolishers!”, Victor Hugo. Did you know it’s one of the first texts in our course?', vi: 'Câu mở đầu của cậu hoàn hảo: « Chiến tranh với những kẻ phá hủy! », Victor Hugo. Cậu có biết đó là một trong những văn bản đầu tiên trong khóa học của bọn mình không?' },
          { sp: 'Linh', fr: 'Oui, la bibliothécaire me l’a conseillé. Hugo a commencé ce combat en 1825, très jeune, contre la destruction des églises et des châteaux anciens ; il a publié « Guerre aux démolisseurs ! » en 1832.', en: 'Yes, the librarian recommended it. Hugo started this fight in 1825, very young, against the destruction of old churches and castles; he published “War on the demolishers!” in 1832.', vi: 'Ừ, cô thủ thư đã giới thiệu cho mình. Hugo bắt đầu cuộc đấu tranh này năm 1825, khi còn rất trẻ, chống lại việc phá hủy các nhà thờ và lâu đài cổ; năm 1832 ông đăng « Guerre aux démolisseurs ! ».' },
          { sp: 'Bastien', fr: 'Et deux ans plus tard, en 1834, Prosper Mérimée — l’auteur de Carmen — devient inspecteur général des monuments historiques. Il voyage dans toute la France pour sauver des bâtiments. Tu peux le citer comme exemple dans ta première partie.', en: 'And two years later, in 1834, Prosper Mérimée — the author of Carmen — becomes inspector general of historic monuments. He travels all over France to save buildings. You can cite him as an example in your first part.', vi: 'Và hai năm sau, năm 1834, Prosper Mérimée — tác giả của Carmen — trở thành tổng thanh tra các di tích lịch sử. Ông đi khắp nước Pháp để cứu các công trình. Cậu có thể dẫn ông làm ví dụ trong phần một.' },
          { sp: 'Linh', fr: 'Et dans la seconde partie, je fais une concession : on ne peut pas tout garder. Les Halles de Baltard, c’était beau, mais le marché avait besoin de partir.', en: 'And in the second part I make a concession: we can’t keep everything. Baltard’s Halles were beautiful, but the market needed to leave.', vi: 'Còn ở phần hai, mình nhượng bộ: không thể giữ lại tất cả. Khu Halles của Baltard rất đẹp, nhưng khu chợ cần phải chuyển đi.' },
          { sp: 'Bastien', fr: 'Bonne idée, tu réutilises ta synthèse de la semaine dernière. Et ton ouverture ?', en: 'Good idea, you’re reusing last week’s synthesis. And your ouverture?', vi: 'Ý hay, cậu dùng lại bản tổng hợp tuần trước. Còn câu mở rộng của cậu?' },
          { sp: 'Linh', fr: '« Reste à savoir ce que nous laisserons, nous, aux générations futures. »', en: '“It remains to be seen what we, in turn, will leave to future generations.”', vi: '« Còn phải xem chính chúng ta sẽ để lại gì cho các thế hệ tương lai. »' }],
          glossary: [['un démolisseur', L('a demolisher (week 46: démolir)', 'kẻ phá hủy (tuần 46: démolir)')], ['un inspecteur général', L('an inspector general', 'tổng thanh tra')], ['Carmen', L('Mérimée’s short novel (1845), later Bizet’s opera', 'truyện vừa của Mérimée (1845), sau thành vở opera của Bizet')], ['les générations futures', L('future generations', 'các thế hệ tương lai')]] },
        mcq('w47d04-r-q1', 'reading', 'culture', L('What did Victor Hugo attack in « Guerre aux démolisseurs ! »?', 'Victor Hugo công kích điều gì trong « Guerre aux démolisseurs ! »?'), ['The death penalty', 'The Eiffel Tower', 'The destruction of old churches and castles'], 2, L('A first text in 1825; « Guerre aux démolisseurs ! » in 1832.', 'Bài đầu tiên năm 1825; « Guerre aux démolisseurs ! » năm 1832.'), { optionsVi: ['Án tử hình', 'Tháp Eiffel', 'Việc phá hủy các nhà thờ và lâu đài cổ'] }),
        mcq('w47d04-r-q2', 'reading', 'culture', L('What did Prosper Mérimée become in 1834?', 'Năm 1834, Prosper Mérimée trở thành gì?'), ['Mayor of Lyon', 'Inspector general of historic monuments', 'Minister of Justice'], 1, L('He travelled all over France to save buildings.', 'Ông đi khắp nước Pháp để cứu các công trình.'), { optionsVi: ['Thị trưởng Lyon', 'Tổng thanh tra các di tích lịch sử', 'Bộ trưởng Tư pháp'] }),
        mcq('w47d04-r-q3', 'reading', 'argument', L('Linh’s second part contains…', 'Phần hai của Linh chứa…'), ['a concession: we cannot keep everything', 'her accroche', 'no example'], 0, L('With an example: the Halles (week 46).', 'Kèm ví dụ: khu Halles (tuần 46).'), { optionsVi: ['một sự nhượng bộ: không thể giữ lại tất cả', 'câu mở đầu của cô', 'không có ví dụ'] }),
        mcq('w47d04-r-q4', 'reading', 'argument', L('« Reste à savoir ce que nous laisserons aux générations futures. » is Linh’s…', '« Reste à savoir ce que nous laisserons aux générations futures. » là… của Linh'), ['ouverture', 'accroche', 'thèse'], 0, L('It opens a wider question at the end.', 'Nó mở ra một câu hỏi rộng hơn ở cuối.'), { optionsVi: ['câu mở rộng', 'câu mở đầu', 'luận điểm'] }),
      ],
    },
    {
      id: 'w47d04-produce', type: 'production', skill: 'writing', minutes: { 45: 12, 60: 16 }, outcomes: ['o-ecrire-essai'],
      title: L('Writing: your essay', 'Viết: bài luận của bạn'),
      steps: [
        { id: 'w47d04-w1', kind: 'write', skill: 'writing',
          prompt: L('Write an essay (180–220 words): « Faut-il protéger tous les bâtiments anciens ? ». Introduction (accroche, problématique with « On peut se demander si… », plan), two parts (argument + example; one concession with certes… mais or avoir beau), conclusion with en définitive and an ouverture.', 'Viết một bài luận (180–220 từ): « Có nên bảo vệ mọi công trình cổ không? ». Mở bài (câu mở đầu, vấn đề với « On peut se demander si… », dàn ý), hai phần (lý lẽ + ví dụ; một sự nhượng bộ với certes… mais hoặc avoir beau), kết luận với en définitive và một câu mở rộng.'),
          model: 'En 1832, Victor Hugo lançait déjà « Guerre aux démolisseurs ! ». Aujourd’hui encore, des bâtiments anciens disparaissent dans nos villes. On peut donc se demander s’il faut tous les protéger. Nous verrons dans un premier temps pourquoi ce patrimoine est précieux, puis dans un second temps pourquoi on ne peut pas tout garder.\n\nDans un premier temps, les bâtiments anciens racontent notre histoire. En effet, ils montrent comment nos ancêtres vivaient et travaillaient. Par exemple, Prosper Mérimée, inspecteur des monuments historiques à partir de 1834, a sauvé de nombreuses églises de la destruction. De plus, ces bâtiments attirent les visiteurs : sans le Vieux-Lyon, notre ville perdrait une grande partie de son charme.\n\nDans un second temps, il faut reconnaître qu’une ville doit aussi changer. Certes, les pavillons de Baltard étaient magnifiques, mais le grand marché des Halles posait de vrais problèmes de circulation au centre de Paris. On a beau aimer le passé, on ne peut pas transformer toute une ville en musée.\n\nEn définitive, il faut protéger les bâtiments les plus importants, tout en laissant la ville évoluer. Reste à savoir ce que nous laisserons, nous, aux générations futures.',
          hints: [{ re: "(?<![a-zà-ÿœ])se demander si|(?<![a-zà-ÿœ])se demander s[’']", label: L('A problématique.', 'Vấn đề đặt ra.'), miss: L('Ask the question: On peut se demander si…', 'Đặt câu hỏi: On peut se demander si…') },
            { re: "(?<![a-zà-ÿœ])(dans un premier temps|d[’']abord|tout d[’']abord)", label: L('The plan announced.', 'Giới thiệu dàn ý.'), miss: L('Announce the plan: dans un premier temps… puis…', 'Giới thiệu dàn ý: dans un premier temps… puis…') },
            { re: "(?<![a-zà-ÿœ])(par exemple|ainsi,|comme le montre)", label: L('An example.', 'Một ví dụ.'), miss: L('Illustrate with par exemple…', 'Minh họa bằng par exemple…') },
            { re: "(?<![a-zà-ÿœ])(certes|beau )", label: L('A concession.', 'Một sự nhượng bộ.'), miss: L('Concede: certes… mais / avoir beau.', 'Nhượng bộ: certes… mais / avoir beau.') },
            { re: "(?<![a-zà-ÿœ])(en définitive|en somme|en conclusion)", label: L('A conclusion.', 'Kết luận.'), miss: L('Conclude with en définitive…', 'Kết luận với en définitive…') },
            { re: "(?<![a-zà-ÿœ])(reste à savoir|la question)", label: L('An ouverture.', 'Câu mở rộng.'), miss: L('Open with reste à savoir si…', 'Mở rộng với reste à savoir si…') }],
          checklist: [L('Each argument has an example.', 'Mỗi lý lẽ có một ví dụ.'), L('180–220 words.', '180–220 từ.')] },
      ],
    },
    {
      id: 'w47d04-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 6, 60: 9 }, outcomes: ['o-plan-essai'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        mcq('w47d04-c1', 'grammar', 'argument', L('The order of an introduction is…', 'Thứ tự của phần mở bài là…'), ['accroche → subject → problématique → plan', 'plan → accroche → subject', 'problématique → conclusion → plan'], 0, L('From the hook to the road map.', 'Từ câu mở đầu đến lộ trình.'), { optionsVi: ['câu mở đầu → chủ đề → vấn đề → dàn ý', 'dàn ý → câu mở đầu → chủ đề', 'vấn đề → kết luận → dàn ý'] }),
        mcq('w47d04-c2', 'vocabulary', 'argument', L('« …, protéger le patrimoine, c’est protéger notre mémoire. » (to start the conclusion)', '« …, protéger le patrimoine, c’est protéger notre mémoire. » (để mở đầu kết luận)'), ['En définitive', 'Par exemple', 'Dans un premier temps'], 0, L('en définitive = all in all.', 'en définitive = tóm lại.')),
        mcq('w47d04-c3', 'vocabulary', 'culture', L('Prosper Mérimée is also the author of…', 'Prosper Mérimée còn là tác giả của…'), ['Carmen', 'Les Misérables', 'J’accuse… !'], 0, L('Carmen (1845), which inspired Bizet’s opera.', 'Carmen (1845), nguồn cảm hứng cho vở opera của Bizet.')),
        mcq('w47d04-c4', 'grammar', 'media', L('Review (Wednesday): « Votez pour la fontaine ! » uses…', 'Ôn (thứ Tư): « Votez pour la fontaine ! » dùng…'), ['the imperative', 'the superlative', 'a nominal slogan'], 0, L('votez = imperative.', 'votez = mệnh lệnh.'), { optionsVi: ['mệnh lệnh', 'so sánh nhất', 'khẩu hiệu danh từ'] }),
      ],
    },
  ],
};

day.provenance.created = '2026-12-02';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-12-02', by: 'Claude (AI acting as French teacher) + automated QA', notes: "The argumentative essay: accroche, problématique as an indirect question (On peut se demander si…), plan announced, argument + example, conclusion with en définitive and an ouverture. Story: Linh's essay draft read by Bastien (Thursday 16 September). Culture: Victor Hugo's fight for monuments (from 1825; « Guerre aux démolisseurs ! », 1832) and Prosper Mérimée, inspector general of historic monuments (1834), author of Carmen. Review: **the title « Guerre aux démolisseurs ! » belongs to the 1832 text, not 1825** → dates fixed everywhere; **an outcome claimed 180–220 words is « the length of the DELF B2 written task »** (unverified, and the curriculum plans 250+) → removed; « Two words » for a one-word answer; the model was under its range (172) → 192; a « Review (Monday) » item was week 41; the ouverture hint was satisfied by the problématique." };

module.exports = day;
