// Week 25 · Day 4 — Grammar and writing: structuring an opinion (d’un côté / de l’autre, par contre, c’est pourquoi). AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-inconvenient', fr: 'inconvénient', pos: 'noun', gender: 'm', article: 'l’', plural: 'inconvénients', ipa: 'ɛ̃.kɔ̃.ve.njɑ̃', en: 'disadvantage, drawback', vi: 'nhược điểm, bất tiện',
    ex: { fr: 'Chaque solution a ses avantages et ses inconvénients.', en: 'Every solution has its advantages and drawbacks.', vi: 'Mỗi giải pháp đều có ưu điểm và nhược điểm.' }, note: L('The partner of l’avantage (week 18).', 'Cặp đôi với l’avantage (tuần 18).') },
  { id: 'v-dun-cote', fr: 'd’un côté… de l’autre…', pos: 'phrase', ipa: 'dœ̃ ko.te də lotʁ', en: 'on one hand… on the other…', vi: 'một mặt… mặt khác…',
    ex: { fr: 'D’un côté, c’est pratique ; de l’autre, c’est cher.', en: 'On one hand it’s practical; on the other, it’s expensive.', vi: 'Một mặt thì tiện; mặt khác thì đắt.' }, note: L('le côté = the side. You met Côté amour… in the week-22 horoscope.', 'le côté = phía, mặt. Bạn đã gặp Côté amour… trong tử vi tuần 22.') },
  { id: 'v-par-contre', fr: 'par contre', pos: 'phrase', ipa: 'paʁ kɔ̃tʁ', en: 'on the other hand, however', vi: 'ngược lại, tuy nhiên',
    ex: { fr: 'Le plat était excellent ; par contre, le service était lent.', en: 'The dish was excellent; on the other hand, the service was slow.', vi: 'Món ăn xuất sắc; ngược lại, phục vụ thì chậm.' }, note: L('Everyday spoken contrast — contre from day 2.', 'Từ tương phản thường ngày trong văn nói — contre từ ngày 2.') },
  { id: 'v-en-plus', fr: 'en plus', pos: 'phrase', ipa: 'ɑ̃ plys', en: 'on top of that, moreover', vi: 'hơn nữa, thêm vào đó',
    ex: { fr: 'C’est bon, et en plus, ce n’est pas cher !', en: 'It’s good, and on top of that, it’s not expensive!', vi: 'Ngon, hơn nữa lại không đắt!' }, note: L('Adds a second argument on the same side.', 'Thêm một lập luận thứ hai cùng phía.') },
  { id: 'v-premierement', fr: 'premièrement', pos: 'adverb', ipa: 'pʁə.mjɛʁ.mɑ̃', en: 'firstly', vi: 'thứ nhất',
    ex: { fr: 'Premièrement, c’est bon pour la santé ; deuxièmement, c’est gratuit.', en: 'Firstly, it’s good for your health; secondly, it’s free.', vi: 'Thứ nhất, nó tốt cho sức khỏe; thứ hai, nó miễn phí.' }, note: L('deuxièmement, troisièmement… the numbered cousins of d’abord / ensuite.', 'deuxièmement, troisièmement… anh em có số của d’abord / ensuite.') },
  { id: 'v-cest-pourquoi', fr: 'c’est pourquoi', pos: 'phrase', ipa: 'sɛ puʁ.kwa', en: 'that is why', vi: 'vì vậy, chính vì thế',
    ex: { fr: 'Personne ne corrige mes fautes ; c’est pourquoi je préfère la classe.', en: 'Nobody corrects my mistakes; that is why I prefer the class.', vi: 'Không ai sửa lỗi cho tôi; chính vì thế tôi thích học ở lớp hơn.' }, note: L('A more written donc — perfect before your conclusion.', 'Một donc thiên về văn viết — hoàn hảo trước phần kết luận.') },
  { id: 'v-conclusion', fr: 'conclusion', pos: 'noun', gender: 'f', article: 'la', plural: 'conclusions', ipa: 'kɔ̃.kly.zjɔ̃', en: 'conclusion', vi: 'kết luận',
    ex: { fr: 'En conclusion, je pense que les deux solutions sont bonnes.', en: 'In conclusion, I think both solutions are good.', vi: 'Kết luận, tôi nghĩ cả hai giải pháp đều tốt.' }, note: L('en conclusion = to conclude.', 'en conclusion = để kết luận.') },
  { id: 'v-au-contraire', fr: 'au contraire', pos: 'phrase', ipa: 'o kɔ̃.tʁɛʁ', en: 'on the contrary', vi: 'ngược lại (hoàn toàn)',
    ex: { fr: 'Ennuyeux ? Au contraire, c’est passionnant !', en: 'Boring? On the contrary, it’s fascinating!', vi: 'Chán á? Ngược lại, nó cực kỳ cuốn hút!' }, note: L('le contraire = the opposite.', 'le contraire = điều ngược lại.') },
];

const day = {
  ...meta(25, 4, 'b1', L('On one hand: building an opinion', 'Một mặt: xây dựng một quan điểm')),
  prerequisites: ['fr-b1-w25-d03'],
  outcomes: [
    { id: 'o-structure', ...L('Organise an opinion: both sides (d’un côté / de l’autre, par contre), added arguments (en plus), the conclusion (c’est pourquoi).', 'Tổ chức một quan điểm: hai mặt (d’un côté / de l’autre, par contre), lập luận bổ sung (en plus), kết luận (c’est pourquoi).') },
    { id: 'o-opinion-text', ...L('Write a balanced opinion paragraph: view, arguments, example, concession, conclusion.', 'Viết một đoạn văn quan điểm cân bằng: quan điểm, lập luận, ví dụ, nhượng bộ, kết luận.') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w25d04-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 6, 60: 8 }, outcomes: ['o-structure'],
      title: L('New words: the architect’s tools', 'Từ mới: đồ nghề của kiến trúc sư'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w25d04-v-match', 'vocabulary', 'opinions', L('Match each word with its meaning.', 'Nối mỗi từ với nghĩa của nó.'),
          [['l’inconvénient', L('the drawback', 'nhược điểm')], ['par contre', L('on the other hand', 'ngược lại')], ['en plus', L('moreover', 'hơn nữa')],
           ['premièrement', L('firstly', 'thứ nhất')], ['c’est pourquoi', L('that is why', 'chính vì thế')], ['au contraire', L('on the contrary', 'ngược lại hoàn toàn')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w25d04-v-e1', 'vocabulary', 'opinions', L('Le contraire de l’avantage :', 'Trái nghĩa với l’avantage:'), ['l’inconvénient', 'la conclusion', 'le côté'], 0, L('avantage ↔ inconvénient.', 'avantage ↔ inconvénient.')),
      ],
    },
    {
      id: 'w25d04-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 13, 60: 17 }, outcomes: ['o-structure'],
      title: L('Grammar: the opinion blueprint', 'Ngữ pháp: bản vẽ của một quan điểm'),
      grammarTopic: { id: 'g-opinion-structure', level: 'b1', title: L('Structuring an opinion text', 'Cấu trúc một bài viết quan điểm') },
      steps: [
        info('w25d04-g-i1', L('Five floors, one building', 'Năm tầng, một tòa nhà'), [
          { t: 'objective', text: L('Bastien draws buildings; today you draw an opinion. Same rule: a plan first, floor by floor.', 'Bastien vẽ những tòa nhà; hôm nay bạn vẽ một quan điểm. Cùng một quy tắc: dàn ý trước, từng tầng một.') },
          { t: 'table', head: [L('Floor', 'Tầng'), L('Tools', 'Công cụ'), L('Example', 'Ví dụ')], rows: [
            [L('your view', 'quan điểm của bạn'), 'à mon avis · je pense que', 'À mon avis, la classe est la meilleure solution.'],
            [L('argument 1 + 2', 'lập luận 1 + 2'), 'premièrement · en plus', 'Premièrement, un professeur corrige. En plus, on parle à de vraies personnes.'],
            [L('the other side', 'phía bên kia'), 'd’un côté… de l’autre · par contre', 'Par contre, la classe a une heure fixe.'],
            [L('an example', 'một ví dụ'), 'par exemple', 'Par exemple, le lundi, je finis tard.'],
            [L('the conclusion', 'kết luận'), 'c’est pourquoi · en conclusion', 'C’est pourquoi je choisis les deux !']] },
          { t: 'mistakes', rows: [
            ['D’un côté, c’est pratique. D’un côté, c’est cher.', 'D’un côté, c’est pratique. De l’autre, c’est cher.', L('The second side changes: de l’autre.', 'Vế thứ hai phải đổi: de l’autre.')],
            ['En conclusion que je préfère la classe.', 'En conclusion, je préfère la classe.', L('en conclusion opens the sentence — no que.', 'en conclusion mở đầu câu — không có que.')],
            ['C’est pourquoi ? Je préfère la classe.', 'C’est pourquoi je préfère la classe.', L('c’est pourquoi is a connector, not a question.', 'c’est pourquoi là từ nối, không phải câu hỏi.')]] },
        ]),
        mcq('w25d04-g-e1', 'grammar', 'opinions', L('D’un côté, c’est rapide ; …, c’est cher.', 'D’un côté, c’est rapide ; …, c’est cher.'), ['de l’autre', 'd’un côté', 'en plus'], 0, L('The pair: d’un côté… de l’autre.', 'Cặp đôi: d’un côté… de l’autre.')),
        mcq('w25d04-g-e2', 'grammar', 'opinions', L('C’est bon pour la santé ; …, c’est gratuit !', 'C’est bon pour la santé ; …, c’est gratuit !'), ['par contre', 'en plus', 'au contraire'], 1, L('Same side, second argument → en plus.', 'Cùng phía, lập luận thứ hai → en plus.')),
        mcq('w25d04-g-e3', 'grammar', 'opinions', L('J’adore ce café ; …, il ferme trop tôt.', 'J’adore ce café ; …, il ferme trop tôt.'), ['en plus', 'premièrement', 'par contre'], 2, L('Switching sides → par contre.', 'Đổi phía → par contre.')),
        text('w25d04-g-e4', 'grammar', 'opinions', L('Complete: Personne ne corrige mes fautes ; c’est ___ je préfère la classe.', 'Hoàn thành: Personne ne corrige mes fautes ; c’est ___ je préfère la classe.'), ['pourquoi'], L('c’est pourquoi = that is why.', 'c’est pourquoi = chính vì thế.'), { frame: 'C’est ___ je préfère la classe.' }),
        mcq('w25d04-g-e5', 'grammar', 'opinions', L('« Tu détestes la pluie ? » — « …, j’adore marcher sous la pluie ! »', '« Tu détestes la pluie ? » — « …, j’adore marcher sous la pluie ! »'), ['Au contraire', 'En plus', 'Premièrement'], 0, L('The full reversal → au contraire.', 'Đảo ngược hoàn toàn → au contraire.')),
        order('w25d04-g-e6', 'grammar', 'opinions', L('Build the mini-argument in order.', 'Xây lập luận nhỏ theo thứ tự.'),
          ['À mon avis, le vélo est parfait en ville.', 'Premièrement, c’est rapide.', 'En plus, c’est bon pour la santé.', 'Par contre, sous la pluie…', 'C’est pourquoi j’ai aussi un parapluie !'], L('View → arguments → other side → conclusion.', 'Quan điểm → lập luận → phía bên kia → kết luận.'), ['En plus, c’est bon pour la santé.', 'C’est pourquoi j’ai aussi un parapluie !', 'À mon avis, le vélo est parfait en ville.', 'Par contre, sous la pluie…', 'Premièrement, c’est rapide.']),
        text('w25d04-g-e7', 'grammar', 'opinions', L('Complete: Chaque solution a ses avantages et ses ___.', 'Hoàn thành: Chaque solution a ses avantages et ses ___.'), ['inconvénients'], L('The plural pair of l’avantage.', 'Dạng số nhiều, cặp với l’avantage.'), { frame: 'Chaque solution a ses avantages et ses ___.' }),
      ],
    },
    {
      id: 'w25d04-read', type: 'reading', skill: 'reading', minutes: { 45: 7, 60: 9 }, outcomes: ['o-opinion-text'],
      title: L('A model opinion: school or solo?', 'Bài quan điểm mẫu: học ở lớp hay tự học?'),
      steps: [
        { id: 'w25d04-r-model', kind: 'reading', heading: L('Apprendre une langue : en classe ou tout seul ? (par Minh)', 'Apprendre une langue : en classe ou tout seul ? (của Minh)'), words: 120, origin: 'original',
          intro: L('Minh’s opinion piece for the class blog — watch the five floors.', 'Bài quan điểm của Minh cho blog của lớp — hãy quan sát năm tầng.'),
          paras: [
            'À mon avis, la classe reste la meilleure façon d’apprendre une langue — mais pas la seule.',
            'Premièrement, un professeur corrige vos fautes tout de suite ; seul, on répète ses fautes sans les voir. En plus, en classe, on parle à de vraies personnes : Sofia, Anna, Linh… et la conversation, c’est la langue vivante.',
            'Par contre, la classe a un inconvénient : l’heure fixe. D’un côté, le lundi soir, c’est parfait pour moi ; de l’autre, quand je travaille tard, je rate le cours.',
            'Les applications, au contraire, sont toujours ouvertes. Par exemple, je révise mon vocabulaire dans le bus.',
            'C’est pourquoi, en conclusion, je choisis… les deux : la classe pour parler, le téléphone pour réviser !'],
          annotations: {
            'a-facon': { fr: 'la façon', en: 'the way, the manner', vi: 'cách thức', note: null },
            'a-application': { fr: 'une application', en: 'an app', vi: 'ứng dụng', note: null } } },
        mcq('w25d04-r-q1', 'reading', 'opinions', L('Minh’s first argument for the class is…', 'Lập luận đầu tiên của Minh cho lớp học là…'), ['It is free', 'A teacher corrects your mistakes at once', 'It is at a fixed time'], 1, L('un professeur corrige vos fautes tout de suite.', 'un professeur corrige vos fautes tout de suite.'), { optionsVi: ['Miễn phí', 'Giáo viên sửa lỗi ngay lập tức', 'Giờ học cố định'] }),
        mcq('w25d04-r-q2', 'reading', 'opinions', L('« Par contre, la classe a un inconvénient » — which one?', '« Par contre, la classe a un inconvénient » — là gì?'), ['The fixed time', 'The price', 'The homework'], 0, L('l’heure fixe — he misses class when he works late.', 'l’heure fixe — cậu ấy lỡ buổi học khi làm muộn.'), { optionsVi: ['Giờ cố định', 'Giá cả', 'Bài tập về nhà'] }),
        mcq('w25d04-r-q3', 'reading', 'opinions', L('What is Minh’s conclusion?', 'Kết luận của Minh là gì?'), ['Apps only', 'Class only', 'Both: class to speak, phone to revise'], 2, L('je choisis… les deux.', 'je choisis… les deux.'), { optionsVi: ['Chỉ dùng ứng dụng', 'Chỉ học ở lớp', 'Cả hai: lớp để nói, điện thoại để ôn'] }),
      ],
    },
    {
      id: 'w25d04-write', type: 'production', skill: 'writing', minutes: { 45: 13, 60: 18 }, outcomes: ['o-opinion-text', 'o-structure'],
      title: L('Writing: your opinion piece', 'Viết: bài quan điểm của bạn'),
      steps: [
        info('w25d04-w-plan', L('Plan your five floors', 'Lên dàn ý năm tầng'), [
          { t: 'table', head: [L('Floor', 'Tầng'), L('Your notes', 'Ghi chú của bạn')], rows: [
            [L('View', 'Quan điểm'), 'À mon avis, …'],
            [L('Arguments', 'Lập luận'), 'Premièrement, … En plus, …'],
            [L('Other side', 'Phía bên kia'), 'Par contre, …'],
            [L('Example', 'Ví dụ'), 'Par exemple, …'],
            [L('Conclusion', 'Kết luận'), 'C’est pourquoi…']] },
        ]),
        { id: 'w25d04-w1', kind: 'write', skill: 'writing',
          prompt: L('Your opinion piece (80–100 words). Choose: living in a big city or a small town? Use the five floors: your view, two arguments (premièrement / en plus), the other side (par contre), an example, and a conclusion (c’est pourquoi).', 'Bài quan điểm của bạn (80–100 từ). Chọn: sống ở thành phố lớn hay thị trấn nhỏ? Dùng năm tầng: quan điểm, hai lập luận (premièrement / en plus), phía bên kia (par contre), một ví dụ, và kết luận (c’est pourquoi).'),
          model: 'À mon avis, une petite ville est plus agréable qu’une grande ville. Premièrement, la vie est plus calme, et on connaît ses voisins. En plus, tout est à dix minutes à pied. Par contre, il y a moins de concerts et de cinémas — c’est vrai. Par exemple, chez mes parents, le dernier cinéma a fermé il y a cinq ans. Mais on va au cinéma une fois par mois, et on dort bien toutes les nuits ! C’est pourquoi je choisis la petite ville, sans hésiter.',
          hints: [{ re: '(?<![a-zà-ÿœ])à mon avis(?![a-zà-ÿœ])|(?<![a-zà-ÿœ])(pense|trouve|crois) que(?![a-zà-ÿœ])', label: L('Your view.', 'Đã có quan điểm.'), miss: L('Open with à mon avis / je pense que…', 'Mở đầu bằng à mon avis / je pense que…') },
            { re: '(?<![a-zà-ÿœ])(premièrement|en plus)(?![a-zà-ÿœ])', label: L('A numbered or added argument.', 'Đã có lập luận đánh số hoặc bổ sung.'), miss: L('Stack your reasons: premièrement…, en plus…', 'Xếp lý lẽ: premièrement…, en plus…') },
            { re: '(?<![a-zà-ÿœ])par contre(?![a-zà-ÿœ])', label: L('The other side.', 'Đã có phía bên kia.'), miss: L('Concede something: par contre, …', 'Nhượng bộ một điều: par contre, …') },
            { re: '(?<![a-zà-ÿœ])par exemple(?![a-zà-ÿœ])', label: L('An example.', 'Đã có ví dụ.'), miss: L('Ground it: par exemple, …', 'Nêu dẫn chứng: par exemple, …') },
            { re: "(?<![a-zà-ÿœ])(c['’]est pourquoi|en conclusion)(?![a-zà-ÿœ])", label: L('A conclusion.', 'Đã có kết luận.'), miss: L('Close: c’est pourquoi… / en conclusion, …', 'Kết: c’est pourquoi… / en conclusion, …') }],
          checklist: [L('One idea per floor; the connectors carry the reader.', 'Mỗi tầng một ý; từ nối dẫn dắt người đọc.'), L('Concede honestly — it makes your view stronger.', 'Nhượng bộ trung thực — nó làm quan điểm của bạn mạnh hơn.'), L('80 to 100 words.', 'Từ 80 đến 100 từ.')] },
      ],
    },
    {
      id: 'w25d04-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 6, 60: 8 }, outcomes: ['o-structure'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        mcq('w25d04-c1', 'grammar', 'opinions', L('en plus ou par contre ? « C’est bon, … c’est très cher. »', 'en plus hay par contre? « C’est bon, … c’est très cher. »'), ['en plus', 'par contre', 'premièrement'], 1, L('The price is the other side → par contre.', 'Giá cả là phía bên kia → par contre.')),
        text('w25d04-c2', 'grammar', 'opinions', L('Complete: En ___, je pense que les deux solutions sont bonnes.', 'Hoàn thành: En ___, je pense que les deux solutions sont bonnes.'), ['conclusion'], L('en conclusion = to conclude.', 'en conclusion = để kết luận.'), { frame: 'En ___, je pense que les deux solutions sont bonnes.' }),
        mcq('w25d04-c3', 'grammar', 'connectors', L('Review from week 23 — add the consequence: Je rate le cours quand je travaille tard ; …, je révise dans le bus.', 'Ôn tuần 23 — thêm hệ quả: Je rate le cours quand je travaille tard ; …, je révise dans le bus.'), ['pourtant', 'alors', 'parce que'], 1, L('The bus revision is his solution-result → alors.', 'Ôn bài trên xe buýt là kết quả-giải pháp → alors.')),
      ],
    },
  ],
};

day.provenance.created = '2026-12-01';

day.provenance.created = '2026-12-01';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-12-01', by: 'Claude (AI acting as French teacher) + automated QA', notes: "erreurs and sans le savoir replaced with ses fautes sans les voir; me va très bien rephrased; another y self-correction removed from the model; blank-space typography fixed in bulk (16 QA errors from one pattern)." };

require('./_culture')(day);
module.exports = day;
