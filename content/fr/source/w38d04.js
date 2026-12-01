// Week 38 · Day 4 — Grammar and writing: organising and justifying an argument (de plus, en outre, par ailleurs; en effet, car; pour conclure, bref) and the French three-part plan; the friends’ written proposal to the neighbourhood council; Linh and Bastien solve the grandmothers’ problem. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-en-outre', fr: 'en outre', pos: 'expression', ipa: 'ɑ̃.nutʁ', en: 'furthermore, in addition (formal)', vi: 'ngoài ra, hơn nữa (trang trọng)',
    ex: { fr: 'Une fontaine est utile. En outre, elle coûte peu.', en: 'A fountain is useful. Furthermore, it costs little.', vi: 'Một vòi nước rất có ích. Hơn nữa, nó tốn ít tiền.' }, note: L('Liaison: en‿outre [ɑ̃.nutʁ]. Mostly written; in speech, de plus or en plus.', 'Nối âm: en‿outre [ɑ̃.nutʁ]. Chủ yếu dùng khi viết; khi nói: de plus hoặc en plus.') },
  { id: 'v-par-ailleurs', fr: 'par ailleurs', pos: 'expression', ipa: 'paʁ.a.jœʁ', en: 'besides, also (a new point)', vi: 'bên cạnh đó, mặt khác (một ý mới)',
    ex: { fr: 'Par ailleurs, la médiathèque pourrait ouvrir l’après-midi.', en: 'Besides, the médiathèque could open in the afternoon.', vi: 'Bên cạnh đó, thư viện có thể mở cửa buổi chiều.' }, note: L('It opens a slightly different point, not just one more of the same.', 'Nó mở ra một ý hơi khác, không chỉ thêm một ý cùng loại.') },
  { id: 'v-pour-conclure', fr: 'pour conclure', pos: 'expression', ipa: 'puʁ.kɔ̃.klyʁ', en: 'to conclude', vi: 'để kết luận',
    ex: { fr: 'Pour conclure, la priorité, c’est l’ombre.', en: 'To conclude, the priority is shade.', vi: 'Để kết luận, ưu tiên là bóng râm.' }, note: L('Also: en conclusion (written), bref (spoken: in short).', 'Cũng có: en conclusion (văn viết), bref (văn nói: tóm lại).') },
  { id: 'v-justifier', fr: 'justifier', pos: 'verb', ipa: 'ʒys.ti.fje', en: 'to justify', vi: 'nêu lý do, lý giải',
    ex: { fr: 'Il faut justifier chaque proposition.', en: 'You must justify every proposal.', vi: 'Phải giải thích lý do cho mỗi đề xuất.' }, note: null },
  { id: 'v-preuve', fr: 'preuve', pos: 'noun', gender: 'f', article: 'la', plural: 'preuves', ipa: 'pʁœv', en: 'proof, evidence', vi: 'bằng chứng',
    ex: { fr: 'La preuve : à 15 h, le sol est brûlant.', en: 'The proof: at 3 p.m. the ground is burning hot.', vi: 'Bằng chứng là: lúc 15 giờ, mặt đất nóng như thiêu.' }, note: null },
  { id: 'v-convaincant', fr: 'convaincant / convaincante', pos: 'adjective', ipa: 'kɔ̃.vɛ̃.kɑ̃ / kɔ̃.vɛ̃.kɑ̃t', en: 'convincing', vi: 'thuyết phục',
    ex: { fr: 'Un bon exemple est plus convaincant qu’une longue phrase.', en: 'A good example is more convincing than a long sentence.', vi: 'Một ví dụ hay thuyết phục hơn một câu dài.' }, note: L('From convaincre (week 35).', 'Từ convaincre (tuần 35).') },
  { id: 'v-dissertation', fr: 'dissertation', pos: 'noun', gender: 'f', article: 'la', plural: 'dissertations', ipa: 'di.sɛʁ.ta.sjɔ̃', en: 'essay (the French school argument essay)', vi: 'bài luận (bài nghị luận ở trường Pháp)',
    ex: { fr: 'Au lycée, on apprend à faire une dissertation en trois parties.', en: 'At secondary school, you learn to write an essay in three parts.', vi: 'Ở trung học, người ta học viết bài luận ba phần.' }, note: L('Not a university thesis (une thèse).', 'Không phải luận án đại học (une thèse).') },
];

const day = {
  ...meta(38, 4, 'b1', L('« Premièrement… pour conclure » — building an argument', '« Thứ nhất… để kết luận » — xây dựng lập luận')),
  prerequisites: ['fr-b1-w38-d03'],
  outcomes: [
    { id: 'o-connect-args', ...L('Link arguments: add (de plus, en outre, par ailleurs), justify (en effet, car, la preuve), conclude (pour conclure, bref).', 'Liên kết các lập luận: thêm ý (de plus, en outre, par ailleurs), biện minh (en effet, car, la preuve), kết luận (pour conclure, bref).') },
    { id: 'o-write-proposal', ...L('Write a short formal proposal: problem, justified solutions, conclusion.', 'Viết một đề xuất trang trọng ngắn: vấn đề, các giải pháp có lý do, kết luận.') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w38d04-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 6, 60: 8 }, outcomes: ['o-connect-args'],
      title: L('New words: the arguer’s links', 'Từ mới: các mắt xích lập luận'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w38d04-v-match', 'vocabulary', 'argument', L('Match each word with its meaning.', 'Nối mỗi từ với nghĩa của nó.'),
          [['en outre', L('furthermore', 'hơn nữa')], ['par ailleurs', L('besides', 'bên cạnh đó')], ['pour conclure', L('to conclude', 'để kết luận')],
           ['justifier', L('to justify', 'biện minh')], ['la preuve', L('proof', 'bằng chứng')], ['convaincant', L('convincing', 'thuyết phục')], ['la dissertation', L('essay', 'bài luận')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w38d04-v-e1', 'vocabulary', 'argument', L('Un bon argument, c’est un argument…', 'Một lập luận tốt là một lập luận…'), ['convaincant', 'brûlant', 'étroit'], 0, L('convaincant = convincing.', 'convaincant = thuyết phục.'), { optionsVi: ['thuyết phục', 'nóng bỏng', 'hẹp'] }),
      ],
    },
    {
      id: 'w38d04-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 14, 60: 18 }, outcomes: ['o-connect-args'],
      title: L('Grammar: the links of an argument', 'Ngữ pháp: các mắt xích của lập luận'),
      grammarTopic: { id: 'g-argument-connectors', level: 'b1', title: L('Organising an argument: adding (de plus, en outre, par ailleurs), justifying (en effet, car, la preuve), concluding (pour conclure, bref); the French three-part plan', 'Tổ chức lập luận: thêm ý (de plus, en outre, par ailleurs), biện minh (en effet, car, la preuve), kết luận (pour conclure, bref); dàn bài ba phần kiểu Pháp') },
      steps: [
        info('w38d04-g-i1', L('Every argument has joints', 'Lập luận nào cũng có khớp nối'), [
          { t: 'table', head: [L('Job', 'Việc'), L('Spoken', 'Văn nói'), L('Written / formal', 'Văn viết / trang trọng')], rows: [
            [L('Start', 'Mở đầu'), 'd’abord', 'premièrement · tout d’abord'],
            [L('Add a point', 'Thêm ý'), 'en plus · et puis', 'de plus · en outre · par ailleurs'],
            [L('Justify', 'Biện minh'), 'parce que · la preuve, …', 'en effet · car'],
            [L('Concede', 'Nhượng bộ'), 'c’est vrai, mais…', 'certes… mais'],
            [L('Conclude', 'Kết luận'), 'bref · donc', 'pour conclure · en conclusion']] },
          { t: 'p', text: L('Each proposal needs its justification right after it: proposal + en effet / car + a fact or an example. One precise example (à 15 h, le sol est brûlant) convinces more than three adjectives.', 'Mỗi đề xuất cần lý do ngay sau nó: đề xuất + en effet / car + một sự việc hoặc ví dụ. Một ví dụ cụ thể (lúc 15 giờ, mặt đất nóng như thiêu) thuyết phục hơn ba tính từ.') },
          { t: 'p', text: L('Culture: French pupils learn the dissertation, often in three parts — la thèse (yes, because…), l’antithèse (but on the other hand…), la synthèse (so, yes, but…). It is why the French so often answer « oui, mais… »: thinking in two directions before deciding is a school habit — and a national pleasure at the dinner table.', 'Văn hóa: học sinh Pháp học viết bài luận (dissertation), thường theo ba phần — luận đề (có, vì…), phản đề (nhưng mặt khác…), tổng hợp (vậy thì có, nhưng…). Vì thế người Pháp hay trả lời « oui, mais… »: suy nghĩ theo hai hướng trước khi quyết định là thói quen từ trường học — và là một thú vui của cả nước bên bàn ăn.') },
          { t: 'mistakes', rows: [
            ['Une fontaine est utile. En outre, elle coûte très cher.', 'Une fontaine est utile. Mais elle coûte très cher.', L('en outre adds in the same direction; a problem needs mais or par contre.', 'en outre thêm ý cùng chiều; một điểm bất lợi cần mais hoặc par contre.')],
            ['En effet, je propose une fontaine.', 'Je propose une fontaine. En effet, il n’y a pas d’eau.', L('en effet comes after the idea, to prove it.', 'en effet đứng sau ý, để chứng minh nó.')],
            ['Pour conclure, premièrement…', 'Premièrement… Pour conclure…', L('The conclusion closes; it never opens.', 'Kết luận để khép lại, không bao giờ để mở đầu.')]] },
        ]),
        mcq('w38d04-g-e1', 'grammar', 'argument', L('« Les arbres donnent de l’ombre. …, ils rendent la ville plus belle. » (adding)', '« Cây cho bóng râm. …, cây làm thành phố đẹp hơn. » (thêm ý)'), ['En outre', 'Pourtant', 'Au contraire'], 0, L('en outre adds a point in the same direction.', 'en outre thêm một ý cùng chiều.')),
        mcq('w38d04-g-e2', 'grammar', 'argument', L('« Il faut vite trouver une solution. …, la canicule va durer. » (justifying)', '« Phải nhanh chóng tìm giải pháp. …, đợt nắng nóng sẽ kéo dài. » (biện minh)'), ['Pour conclure', 'En effet', 'Par ailleurs'], 1, L('en effet + the fact that proves it.', 'en effet + sự việc chứng minh.')),
        text('w38d04-g-e3', 'grammar', 'argument', L('Complete with the formal concluding phrase: « ___ conclure, la priorité, ce sont les enfants. »', 'Điền cụm kết luận trang trọng: « ___ conclure, la priorité, ce sont les enfants. »'), ['Pour'], L('pour conclure.', 'pour conclure = để kết luận.'), { frame: '___ conclure, la priorité, ce sont les enfants.' }),
        mcq('w38d04-g-e4', 'grammar', 'argument', L('Which word is the spoken way to conclude?', 'Từ nào là cách kết luận trong văn nói?'), ['en outre', 'bref', 'par ailleurs'], 1, L('bref = in short (spoken); pour conclure is more formal.', 'bref = tóm lại (văn nói); pour conclure trang trọng hơn.')),
        order('w38d04-g-e5', 'grammar', 'argument', L('Put in order: “Furthermore, a fountain costs little.”', 'Sắp xếp: “Hơn nữa, một vòi nước tốn ít tiền.”'),
          ['En', 'outre,', 'une', 'fontaine', 'coûte', 'peu'], L('Connector first, then a comma.', 'Từ nối đứng đầu, rồi dấu phẩy.'), ['peu', 'fontaine', 'outre,', 'coûte', 'une', 'En']),
        mcq('w38d04-g-e6', 'grammar', 'argument', L('« … c’est cher, mais c’est efficace. »', '« … đúng là đắt, nhưng hiệu quả. »'), ['Certes,', 'En effet,', 'De plus,'], 0, L('certes… mais: concede, then counter (week 35).', 'certes… mais: nhượng bộ rồi phản biện (tuần 35).')),
        { id: 'w38d04-l-d1', kind: 'dialogue', heading: L('Jeudi, 13 h à Lyon, 18 h à Hanoï', 'Thứ năm, 13 giờ ở Lyon, 18 giờ ở Hà Nội'), context: L('Thursday 15 July. The weekly video exchange: Bastien in Lyon, Linh in Hanoi. Linh has a problem to solve.', 'Thứ năm, ngày 15 tháng bảy. Buổi trao đổi video hằng tuần: Bastien ở Lyon, Linh ở Hà Nội. Linh có một vấn đề cần giải quyết.'), lines: [
          { sp: 'Linh', fr: 'J’ai un problème. Ma grand-mère veut garder son français après mon départ, le 6 août. L’application de Nam, c’est bien, mais elle veut parler avec quelqu’un.', en: 'I have a problem. My grandmother wants to keep up her French after I leave on 6 August. Nam’s app is good, but she wants to talk to someone.', vi: 'Mình có một vấn đề. Bà mình muốn tiếp tục học tiếng Pháp sau khi mình đi, ngày 6 tháng tám. Ứng dụng của Nam thì tốt, nhưng bà muốn nói chuyện với một người thật.' },
          { sp: 'Bastien', fr: 'Faisons comme à l’école : la thèse, l’antithèse, la synthèse. La thèse : l’application suffit. Elle est gratuite, et ta grand-mère l’utilise tous les matins.', en: 'Let’s do it like at school: thesis, antithesis, synthesis. Thesis: the app is enough. It’s free, and your grandmother uses it every morning.', vi: 'Làm như ở trường đi: luận đề, phản đề, tổng hợp. Luận đề: ứng dụng là đủ. Nó miễn phí, và bà cậu dùng nó mỗi sáng.' },
          { sp: 'Linh', fr: 'L’antithèse : une application ne répond pas comme une personne. La preuve : samedi, pendant le grand phở en vidéo, ma grand-mère a ri pendant une heure !', en: 'Antithesis: an app doesn’t answer like a person. The proof: on Saturday, during the big phở on video, my grandmother laughed for an hour!', vi: 'Phản đề: ứng dụng không trả lời như một con người. Bằng chứng là: hôm thứ bảy, trong bữa phở lớn qua video, bà mình đã cười suốt một tiếng!' },
          { sp: 'Bastien', fr: 'Alors, la synthèse : ma grand-mère ! D’une part, elle parle français et vietnamien ; d’autre part, elles adorent toutes les deux la cuisine. Je propose qu’elles se parlent le dimanche, à 9 h à Grenoble, 14 h à Hanoï.', en: 'Then, the synthesis: my grandmother! On the one hand she speaks French and Vietnamese; on the other, they both love cooking. I suggest they talk on Sundays, at 9 a.m. in Grenoble, 2 p.m. in Hanoi.', vi: 'Vậy thì tổng hợp: bà mình! Một mặt, bà nói được tiếng Pháp và tiếng Việt; mặt khác, cả hai bà đều mê nấu ăn. Mình đề nghị hai bà nói chuyện vào chủ nhật, 9 giờ ở Grenoble, 14 giờ ở Hà Nội.' },
          { sp: 'Linh', fr: 'C’est parfait ! De plus, quand un mot manque, elles peuvent passer au vietnamien. Bref, deux grands-mères, une solution.', en: 'That’s perfect! Furthermore, when a word is missing, they can switch to Vietnamese. In short: two grandmothers, one solution.', vi: 'Hoàn hảo! Hơn nữa, khi thiếu từ, hai bà có thể chuyển sang tiếng Việt. Tóm lại: hai bà, một giải pháp.' },
          { sp: 'Bastien', fr: 'Et la dernière page de l’album ?', en: 'And the last page of the album?', vi: 'Còn trang cuối của cuốn album?' },
          { sp: 'Linh', fr: 'Je l’écrirai la dernière semaine, en français, promis. Il faut d’abord vivre la fin de l’histoire !', en: 'I’ll write it in the last week, in French, I promise. First I have to live the end of the story!', vi: 'Mình sẽ viết nó vào tuần cuối, bằng tiếng Pháp, hứa đấy. Trước hết phải sống cho hết câu chuyện đã!' }],
          glossary: [['suffire', L('to be enough (l’application suffit)', 'đủ (ứng dụng là đủ)')], ['rire (a ri)', L('to laugh (laughed)', 'cười (đã cười)')], ['manquer', L('to be missing', 'thiếu')], ['passer au vietnamien', L('to switch to Vietnamese', 'chuyển sang tiếng Việt')]] },
        mcq('w38d04-l-q1', 'listening', 'solutions', L('What is Linh’s problem?', 'Vấn đề của Linh là gì?'), ['Her grandmother wants to talk French with someone after Linh leaves', 'Nam has lost his phone', 'Bastien cannot call on Thursdays'], 0, L('elle veut parler avec quelqu’un — the app is not a person.', 'bà muốn nói chuyện với một người — ứng dụng không phải là người.'), { optionsVi: ['Bà muốn nói tiếng Pháp với ai đó sau khi Linh đi', 'Nam làm mất điện thoại', 'Bastien không gọi được vào thứ năm'] }),
        mcq('w38d04-l-q2', 'listening', 'argument', L('What is Linh’s « preuve » for the antithesis?', '« Bằng chứng » của Linh cho phản đề là gì?'), ['The app is expensive', 'Her grandmother laughed for an hour during Saturday’s video phở', 'Nam prefers football'], 1, L('La preuve : samedi… ma grand-mère a ri pendant une heure !', 'Bằng chứng: hôm thứ bảy… bà đã cười suốt một tiếng!'), { optionsVi: ['Ứng dụng đắt', 'Hôm thứ bảy bà cười suốt một tiếng trong bữa phở qua video', 'Nam thích bóng đá hơn'] }),
        mcq('w38d04-l-q3', 'listening', 'solutions', L('When will the two grandmothers talk?', 'Khi nào hai bà sẽ nói chuyện?'), ['Thursdays, 1 p.m. in Lyon', 'Sundays, 9 a.m. in Grenoble, 2 p.m. in Hanoi', 'Saturdays, 6 p.m. in Hanoi'], 1, L('le dimanche, à 9 h à Grenoble, 14 h à Hanoï — five hours’ difference in summer.', 'chủ nhật, 9 giờ ở Grenoble, 14 giờ ở Hà Nội — chênh năm tiếng vào mùa hè.'), { optionsVi: ['Thứ năm, 13 giờ ở Lyon', 'Chủ nhật, 9 giờ ở Grenoble, 14 giờ ở Hà Nội', 'Thứ bảy, 18 giờ ở Hà Nội'] }),
      ],
    },
    {
      id: 'w38d04-read', type: 'reading', skill: 'reading', minutes: { 45: 7, 60: 10 }, outcomes: ['o-write-proposal'],
      title: L('Model: the friends’ proposal', 'Văn mẫu: đề xuất của nhóm bạn'),
      steps: [
        { id: 'w38d04-r-text1', kind: 'reading', heading: L('Une lettre pour la boîte à idées', 'Một lá thư cho hộp ý kiến'), words: 114, origin: 'original',
          intro: L('Thursday evening. Minh and Hugo write their proposal for the neighbourhood council; they will print it and drop it in the idea box (deadline: Friday, 18 h). Formal register, as in week 34.', 'Tối thứ năm. Minh và Hugo viết đề xuất gửi hội đồng khu phố; họ sẽ in ra và bỏ vào hộp ý kiến (hạn chót: thứ sáu, 18 giờ). Văn phong trang trọng, như ở tuần 34.'),
          paras: [
            'Objet : Proposition pour la place du marché',
            'Madame, Monsieur,',
            'En été, la place du marché n’a ni ombre ni eau. En effet, à 15 h, le {{sol|a-sol}} est brûlant, et les enfants ne peuvent plus y jouer.',
            'Premièrement, nous proposons de planter des arbres. Certes, c’est lent, mais c’est la solution la plus efficace.',
            'De plus, il faudrait des bancs à l’ombre et une fontaine, car les personnes âgées ont besoin de se reposer à l’ombre et de boire.',
            'Par ailleurs, la médiathèque pourrait ouvrir l’après-midi dès cet été.',
            'Pour conclure, nous pensons que la priorité, ce sont les enfants et les personnes âgées.',
            'Cordialement,',
            'Minh Tran et Hugo'],
          annotations: { 'a-sol': { fr: 'le sol', en: 'the ground', vi: 'mặt đất', note: null } } },
        mcq('w38d04-r-q1', 'reading', 'argument', L('Which sentence justifies the problem?', 'Câu nào chứng minh cho vấn đề?'), ['En effet, à 15 h, le sol est brûlant…', 'Cordialement,', 'Premièrement, nous proposons…'], 0, L('en effet + a precise fact.', 'en effet + một sự việc cụ thể.')),
        mcq('w38d04-r-q2', 'reading', 'argument', L('How do they handle the weak point of the trees?', 'Họ xử lý điểm yếu của việc trồng cây thế nào?'), ['They hide it', 'Certes, c’est lent, mais… — they concede it, then counter', 'They say trees are quick'], 1, L('certes… mais: honest and convincing.', 'certes… mais: trung thực và thuyết phục.'), { optionsVi: ['Họ giấu nó đi', 'Certes, c’est lent, mais… — họ thừa nhận rồi phản biện', 'Họ nói cây mọc nhanh'] }),
        mcq('w38d04-r-q3', 'reading', 'argument', L('Why do they want benches and a fountain?', 'Vì sao họ muốn có ghế băng và vòi nước?'), ['For the market sellers only', 'Because elderly people need to rest in the shade and drink', 'Because it is cheaper than trees'], 1, L('car les personnes âgées ont besoin de se reposer à l’ombre et de boire.', 'vì người già cần nghỉ ngơi trong bóng râm và uống nước.'), { optionsVi: ['Chỉ cho người bán hàng ở chợ', 'Vì người già cần nghỉ trong bóng râm và uống nước', 'Vì rẻ hơn trồng cây'] }),
      ],
    },
    {
      id: 'w38d04-produce', type: 'production', skill: 'writing', minutes: { 45: 12, 60: 16 }, outcomes: ['o-write-proposal'],
      title: L('Writing: your proposal', 'Viết: đề xuất của bạn'),
      steps: [
        info('w38d04-w-plan', L('Plan your proposal', 'Lập dàn ý đề xuất'), [
          { t: 'table', head: [L('Part', 'Phần'), L('Tool', 'Công cụ'), L('Example', 'Ví dụ')], rows: [
            [L('1. The problem + proof', '1. Vấn đề + bằng chứng'), 'en effet', 'En effet, à 15 h, le sol est brûlant.'],
            [L('2. Solution 1 + its limit', '2. Giải pháp 1 + hạn chế'), 'nous proposons de · certes… mais', 'Certes, c’est lent, mais c’est efficace.'],
            [L('3. Solution 2 + reason', '3. Giải pháp 2 + lý do'), 'de plus · il faudrait · car', 'De plus, il faudrait une fontaine, car…'],
            [L('4. Conclusion', '4. Kết luận'), 'pour conclure', 'Pour conclure, la priorité, ce sont…']] },
        ]),
        { id: 'w38d04-w1', kind: 'write', skill: 'writing',
          prompt: L('Write a formal email (80–110 words) to your town hall or neighbourhood council about a real problem where you live: the problem with a proof, two justified solutions, a conclusion. Start with Objet and Madame, Monsieur; end with Cordialement.', 'Viết một email trang trọng (80–110 từ) gửi tòa thị chính hoặc hội đồng khu phố về một vấn đề có thật nơi bạn sống: vấn đề kèm bằng chứng, hai giải pháp có lý do, một kết luận. Mở đầu bằng Objet và Madame, Monsieur; kết thúc bằng Cordialement.'),
          model: 'Objet : Proposition pour la rue de l’école. Madame, Monsieur, Le matin, devant l’école, il y a trop de voitures. En effet, à 8 h 30, les enfants traversent entre les voitures. Premièrement, nous proposons de fermer la rue aux voitures de 8 h à 9 h. Certes, ce n’est pas pratique pour les parents, mais c’est plus sûr. De plus, il faudrait des places pour les vélos devant l’école, car beaucoup d’enfants habitent tout près. Pour conclure, nous pensons que la priorité, c’est la sécurité des enfants. Cordialement, Anna',
          hints: [{ re: "(?<![a-zà-ÿœ])en effet(?![a-zà-ÿœ])", label: L('A proof with en effet.', 'Một bằng chứng với en effet.'), miss: L('Prove the problem: En effet, …', 'Chứng minh vấn đề: En effet, …') },
            { re: "(?<![a-zà-ÿœ])(de plus|en outre|par ailleurs)(?![a-zà-ÿœ])", label: L('An adding connector.', 'Một từ nối thêm ý.'), miss: L('Add your second solution with de plus / en outre / par ailleurs.', 'Thêm giải pháp thứ hai với de plus / en outre / par ailleurs.') },
            { re: "(?<![a-zà-ÿœ])(pour conclure|en conclusion)(?![a-zà-ÿœ])", label: L('A conclusion.', 'Một kết luận.'), miss: L('Close with Pour conclure, …', 'Khép lại bằng Pour conclure, …') },
            { re: "(?<![a-zà-ÿœ])cordialement(?![a-zà-ÿœ])", label: L('The formal closing.', 'Lời kết trang trọng.'), miss: L('End with Cordialement.', 'Kết thúc bằng Cordialement.') }],
          checklist: [L('vous form throughout (formal).', 'Dùng vous suốt bài (trang trọng).'), L('Each solution has its reason (car, en effet).', 'Mỗi giải pháp có lý do (car, en effet).'), L('80–110 words.', '80–110 từ.')] },
      ],
    },
    {
      id: 'w38d04-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 6, 60: 8 }, outcomes: ['o-connect-args'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        mcq('w38d04-c1', 'grammar', 'argument', L('In the French three-part plan, the second part is…', 'Trong dàn bài ba phần kiểu Pháp, phần thứ hai là…'), ['la synthèse', 'l’antithèse', 'la conclusion'], 1, L('thèse → antithèse → synthèse.', 'luận đề → phản đề → tổng hợp.'), { optionsVi: ['tổng hợp', 'phản đề', 'kết luận'] }),
        text('w38d04-c2', 'vocabulary', 'argument', L('Complete: « La ___ : samedi, elle a ri pendant une heure. » (proof)', 'Hoàn thành: « La ___ : samedi, elle a ri pendant une heure. » (bằng chứng)'), ['preuve'], L('la preuve = the proof.', 'la preuve = bằng chứng.'), { frame: 'La ___ : samedi, elle a ri pendant une heure.' }),
        mcq('w38d04-c3', 'grammar', 'subjonctif', L('Review from day 1: « Je propose qu’elles … le dimanche. »', 'Ôn ngày 1: « Tôi đề nghị hai bà… vào chủ nhật. »'), ['se parlent', 'se parler', 'se parleront'], 0, L('je propose que + subjunctive; for -er verbs, the ils form: qu’elles se parlent.', 'je propose que + giả định cách; với động từ -er, giống dạng ils: qu’elles se parlent.')),
      ],
    },
  ],
};

day.provenance.created = '2026-12-01';

day.provenance.created = '2026-12-01';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-12-01', by: 'Claude (AI acting as French teacher) + automated QA', notes: "Argument connectors (de plus, en outre, par ailleurs; en effet, car, la preuve; pour conclure, bref) and the French dissertation plan (thèse, antithèse, synthèse); the friends' proposal letter; Linh and Bastien's Thursday video (13 h / 18 h) solving the grandmothers' problem. Review: the proposal is a printed letter for the idea box, not an e-mail (consistency with days 5–6); Linh's spoken « en outre » changed to « de plus » (the lesson says en outre is written); continuer (untaught) → garder son français; s'asseoir, ouverture, précis, agir removed; the model's weak bike argument rewritten; Vietnamese gloss of justifier changed from biện minh to nêu lý do, lý giải." };

module.exports = day;
