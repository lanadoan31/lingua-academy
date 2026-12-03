// Week 22 · Day 5 — Speaking: summer plans and promises; promettre que + futur; c’est promis. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-promesse', fr: 'promesse', pos: 'noun', gender: 'f', article: 'la', plural: 'promesses', ipa: 'pʁɔ.mɛs', en: 'promise', vi: 'lời hứa',
    ex: { fr: 'Une promesse est une promesse !', en: 'A promise is a promise!', vi: 'Đã hứa là phải giữ lời!' }, note: L('The noun of promettre (day 1).', 'Danh từ của promettre (ngày 1).') },
  { id: 'v-tenir', fr: 'tenir (sa promesse)', pos: 'verb', ipa: 'tə.niʁ', en: 'to hold; to keep (a promise)', vi: 'giữ; giữ (lời hứa)',
    ex: { fr: 'Bastien tiendra sa promesse.', en: 'Bastien will keep his promise.', vi: 'Bastien sẽ giữ lời hứa của mình.' }, note: L('Like venir: je tiens, il tient — future je tiendrai. You met Tiens ! in week 21.', 'Như venir: je tiens, il tient — tương lai je tiendrai. Bạn đã gặp Tiens ! ở tuần 21.') },
  { id: 'v-examen', fr: 'examen', pos: 'noun', gender: 'm', article: 'l’', plural: 'examens', ipa: 'ɛɡ.za.mɛ̃', en: 'exam', vi: 'kỳ thi',
    ex: { fr: 'L’examen de la classe sera en juin.', en: 'The class exam will be in June.', vi: 'Kỳ thi của lớp sẽ vào tháng sáu.' }, note: L('passer un examen = to take an exam (not to pass it!); réussir = to pass.', 'passer un examen = dự thi (không phải thi đỗ!); réussir = thi đỗ.') },
  { id: 'v-reviser', fr: 'réviser', pos: 'verb', ipa: 'ʁe.vi.ze', en: 'to revise, to study for an exam', vi: 'ôn tập, ôn thi',
    ex: { fr: 'En mai, nous réviserons ensemble au café.', en: 'In May, we will revise together at the café.', vi: 'Tháng năm, chúng tôi sẽ cùng ôn tập ở quán cà phê.' }, note: null },
  { id: 'v-organiser', fr: 'organiser', pos: 'verb', ipa: 'ɔʁ.ɡa.ni.ze', en: 'to organise', vi: 'tổ chức, sắp xếp',
    ex: { fr: 'Qui organisera le voyage ?', en: 'Who will organise the trip?', vi: 'Ai sẽ tổ chức chuyến đi?' }, note: null },
  { id: 'v-emmener', fr: 'emmener', pos: 'verb', ipa: 'ɑ̃m.ne', en: 'to take (someone) along', vi: 'dẫn (ai đó) đi cùng',
    ex: { fr: 'Je vous emmènerai tous à Grenoble !', en: 'I will take you all to Grenoble!', vi: 'Tôi sẽ dẫn tất cả mọi người đi Grenoble!' }, note: L('For people (for things: apporter, week 11). Future: j’emmènerai, with è.', 'Dùng cho người (đồ vật: apporter, tuần 11). Tương lai: j’emmènerai, với è.') },
  { id: 'v-quelque-part', fr: 'quelque part', pos: 'phrase', ipa: 'kɛl.kə paʁ', en: 'somewhere', vi: 'đâu đó',
    ex: { fr: 'Cet été, nous irons quelque part près de la mer.', en: 'This summer we will go somewhere near the sea.', vi: 'Hè này, chúng tôi sẽ đi đâu đó gần biển.' }, note: null },
  { id: 'v-se-baigner', fr: 'se baigner', pos: 'verb', ipa: 'sə be.ɲe', en: 'to swim, to bathe (sea, pool)', vi: 'tắm (biển, hồ bơi)',
    ex: { fr: 'On se baignera tous les jours !', en: 'We will swim every day!', vi: 'Chúng ta sẽ tắm biển mỗi ngày!' }, note: L('Reflexive. nager = the sport; se baigner = to get in the water for fun.', 'Phản thân. nager = môn bơi; se baigner = xuống nước chơi.') },
];

const day = {
  ...meta(22, 5, 'a2', L('Promised! Summer plans out loud', 'Hứa rồi đấy! Nói to kế hoạch mùa hè')),
  prerequisites: ['fr-a2-w22-d04'],
  outcomes: [
    { id: 'o-promise', ...L('Promise and commit: je te promets que + futur, c’est promis, je tiendrai ma promesse.', 'Hứa và cam kết: je te promets que + futur, c’est promis, je tiendrai ma promesse.') },
    { id: 'o-hear-futur', ...L('Hear the difference between je parlais (imparfait) and je parlerai (futur).', 'Nghe ra sự khác biệt giữa je parlais (imparfait) và je parlerai (futur).') },
    { id: 'o-say-plans', ...L('Tell your summer plans aloud in the futur simple.', 'Nói to kế hoạch mùa hè của bạn bằng futur simple.') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w22d05-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 6, 60: 8 }, outcomes: ['o-promise'],
      title: L('New words: promises and summer', 'Từ mới: lời hứa và mùa hè'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w22d05-v-match', 'vocabulary', 'future', L('Match each word with its meaning.', 'Nối mỗi từ với nghĩa của nó.'),
          [['la promesse', L('the promise', 'lời hứa')], ['tenir', L('to keep, to hold', 'giữ')], ['réviser', L('to study for an exam', 'ôn thi')],
           ['organiser', L('to organise', 'tổ chức')], ['emmener', L('to take someone along', 'dẫn ai đó đi cùng')], ['se baigner', L('to swim, to bathe', 'tắm biển')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w22d05-v-e1', 'vocabulary', 'future', L('Faire une … et la tenir.', 'Đưa ra một … và giữ nó.'), ['surprise', 'valise', 'promesse'], 2, L('tenir une promesse = to keep a promise.', 'tenir une promesse = giữ lời hứa.')),
      ],
    },
    {
      id: 'w22d05-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 9, 60: 12 }, outcomes: ['o-promise'],
      title: L('Grammar: the language of promises', 'Ngữ pháp: ngôn ngữ của lời hứa'),
      grammarTopic: { id: 'g-promising', level: 'a2', title: L('promettre de + infinitive; promettre que + futur; c’est promis', 'promettre de + nguyên mẫu; promettre que + futur; c’est promis') },
      steps: [
        info('w22d05-g-i1', L('Three ways to promise', 'Ba cách hứa'), [
          { t: 'table', head: [L('Pattern', 'Mẫu câu'), L('Example', 'Ví dụ')], rows: [
            ['promettre de + infinitive', 'Je promets de venir. Il a promis d’écrire.'],
            ['promettre que + futur', 'Je te promets que nous irons à la mer.'],
            [L('short forms', 'dạng ngắn'), 'C’est promis ! / Promis ! / Je tiendrai ma promesse.']] },
          { t: 'p', text: L('To stay careful, French answers a promise with on verra (we’ll see — voir, day 2) or peut-être. To doubt one: Tu tiendras ta promesse ? Vraiment ?', 'Để dè chừng, tiếng Pháp đáp lại lời hứa bằng on verra (để xem — voir, ngày 2) hoặc peut-être. Để nghi ngờ: Tu tiendras ta promesse ? Vraiment ?') },
          { t: 'tip', text: L('promettre: je promets, il promet, j’ai promis — future je promettrai.', 'promettre: je promets, il promet, j’ai promis — tương lai je promettrai.') },
        ]),
        mcq('w22d05-g-e1', 'grammar', 'future', L('Je te promets … nous irons à Grenoble.', 'Je te promets … nous irons à Grenoble.'), ['de', 'que', 'à'], 1, L('A full sentence follows → promettre que + futur.', 'Theo sau là một mệnh đề → promettre que + futur.')),
        mcq('w22d05-g-e2', 'grammar', 'future', L('Il a promis … venir avant 19 h.', 'Il a promis … venir avant 19 h.'), ['que', 'à', 'de'], 2, L('An infinitive follows → promettre de + infinitive.', 'Theo sau là động từ nguyên mẫu → promettre de + nguyên mẫu.')),
        text('w22d05-g-e3', 'grammar', 'future', L('Complete with tenir in the futur simple: Tu verras, je ___ ma promesse !', 'Hoàn thành với tenir ở futur simple: Tu verras, je ___ ma promesse !'), ['tiendrai'], L('tenir, like venir: je tiendrai.', 'tenir, như venir: je tiendrai.'), { frame: 'Tu verras, je ___ ma promesse !' }),
        mcq('w22d05-g-e4', 'grammar', 'future', L('A careful answer to a big promise:', 'Một câu đáp dè chừng trước lời hứa lớn:'), ['On verra !', 'Jamais !', 'Au revoir !'], 0, L('on verra = we’ll see (the future of voir, day 2).', 'on verra = để xem (tương lai của voir, ngày 2).')),
        text('w22d05-g-e5', 'grammar', 'future', L('Complete with organiser in the futur simple: Pas de problème : on ___ tout en mai.', 'Hoàn thành với organiser ở futur simple: Pas de problème : on ___ tout en mai.'), ['organisera'], L('on + future: on organisera.', 'on + tương lai: on organisera.'), { frame: 'Pas de problème : on ___ tout en mai.' }),
      ],
    },
    {
      id: 'w22d05-pron', type: 'pronunciation', skill: 'pronunciation', minutes: { 45: 9, 60: 12 }, outcomes: ['o-hear-futur'],
      title: L('Pronunciation: parlais or parlerai?', 'Phát âm: parlais hay parlerai?'),
      steps: [
        info('w22d05-p-i1', L('An ear for the future', 'Đôi tai nghe thì tương lai'), [
          { t: 'p', text: L('je parlais (imparfait) ends in [ɛ]. je parlerai (futur) ends in [e] and has an extra step: [paʁ.lə.ʁe]. The safest clue is that extra -re- syllable and the final r-sound before -ai.', 'je parlais (imparfait) kết thúc bằng [ɛ]. je parlerai (futur) kết thúc bằng [e] và có thêm một nhịp: [paʁ.lə.ʁe]. Dấu hiệu chắc nhất là âm tiết -re- thêm vào và âm r cuối trước -ai.') },
          { t: 'tip', text: L('Say the pair slowly, then fast: j’habitais / j’habiterai · je mangeais / je mangerai · tu venais / tu viendras.', 'Đọc từng cặp chậm, rồi nhanh: j’habitais / j’habiterai · je mangeais / je mangerai · tu venais / tu viendras.') },
        ]),
        mcq('w22d05-p-e1', 'pronunciation', 'future', L('Listen. Past or future?', 'Nghe. Quá khứ hay tương lai?'), ['Past — j’habitais', 'Future — j’habiterai'], 1, L('[a.bi.tə.ʁe]: the extra syllable and the r.', '[a.bi.tə.ʁe]: âm tiết thêm và âm r.'), { audio: 'Un jour, j’habiterai près de la mer.', optionsVi: ['Quá khứ — j’habitais', 'Tương lai — j’habiterai'] }),
        mcq('w22d05-p-e2', 'pronunciation', 'future', L('Listen. Past or future?', 'Nghe. Quá khứ hay tương lai?'), ['Future — nous mangerons', 'Past — nous mangions'], 1, L('nous mangions [mɑ̃.ʒjɔ̃]: no r before the ending.', 'nous mangions [mɑ̃.ʒjɔ̃]: không có âm r trước đuôi.'), { audio: 'Avant, nous mangions tard tous les soirs.', optionsVi: ['Tương lai — nous mangerons', 'Quá khứ — nous mangions'] }),
        mcq('w22d05-p-e3', 'pronunciation', 'future', L('Listen. Which promise do you hear?', 'Nghe. Bạn nghe thấy lời hứa nào?'), ['Je tiendrai ma promesse.', 'Je tenais ma promesse.'], 0, L('[tjɛ̃.dʁe]: tiendrai, the future of tenir.', '[tjɛ̃.dʁe]: tiendrai, tương lai của tenir.'), { audio: 'Je tiendrai ma promesse.' }),
        dictation('w22d05-p-dict1', 'Je te promets que nous irons à la mer cet été.', L('promets que + irons (future).', 'promets que + irons (tương lai).')),
      ],
    },
    {
      id: 'w22d05-speak', type: 'speaking', skill: 'speaking', minutes: { 45: 14, 60: 18 }, outcomes: ['o-promise', 'o-say-plans'],
      title: L('Speaking: the summer council', 'Nói: hội nghị mùa hè'),
      steps: [
        { id: 'w22d05-s-model', kind: 'dialogue', heading: L('Après l’examen, la liberté', 'Sau kỳ thi là tự do'), context: L('Wednesday evening after class, at Karim’s café. The talk turns to summer.', 'Tối thứ tư sau giờ học, ở quán của Karim. Câu chuyện chuyển sang mùa hè.'), lines: [
          { sp: 'Léa', fr: 'L’examen de la classe sera en juin… et après : les vacances ! Vous ferez quoi, cet été ?', en: 'The class exam will be in June… and after that: holidays! What will you do this summer?', vi: 'Kỳ thi của lớp sẽ vào tháng sáu… rồi sau đó: nghỉ hè! Hè này mọi người sẽ làm gì?' },
          { sp: 'Linh', fr: 'D’abord, je réviserai beaucoup. Après l’examen, je passerai un mois à Hanoï — je n’ai pas vu ma famille depuis octobre !', en: 'First, I’ll revise a lot. After the exam, I’ll spend a month in Hanoi — I haven’t seen my family since October!', vi: 'Trước tiên, tớ sẽ ôn thi thật nhiều. Sau kỳ thi, tớ sẽ ở Hà Nội một tháng — tớ chưa gặp gia đình từ tháng mười!' },
          { sp: 'Minh', fr: 'Moi, j’irai à Hué en août. Hoa m’attendra à l’aéroport… si elle n’oublie pas !', en: 'Me, I’ll go to Hue in August. Hoa will wait for me at the airport… if she doesn’t forget!', vi: 'Còn tớ, tháng tám tớ sẽ về Huế. Hoa sẽ đợi tớ ở sân bay… nếu con bé không quên!' },
          { sp: 'Bastien', fr: 'Et avant les départs, j’ai un projet : quand l’examen sera fini, je vous emmènerai tous à Grenoble. Ma grand-mère fera son phở — c’est promis !', en: 'And before everyone leaves, I have a plan: when the exam is over, I’ll take you all to Grenoble. My grandmother will make her phở — that’s a promise!', vi: 'Và trước khi mọi người đi, tớ có một kế hoạch: khi thi xong, tớ sẽ dẫn cả nhóm đi Grenoble. Bà tớ sẽ nấu phở — hứa đấy!' },
          { sp: 'Léa', fr: 'Tu promets beaucoup, toi ! Tu tiendras ta promesse ?', en: 'You promise a lot! Will you keep your promise?', vi: 'Cậu hứa nhiều thế! Cậu sẽ giữ lời chứ?' },
          { sp: 'Bastien', fr: 'Je la tiendrai ! On organisera tout en mai, après les révisions.', en: 'I’ll keep it! We’ll organise everything in May, after the revision.', vi: 'Tớ sẽ giữ lời! Bọn mình sẽ sắp xếp mọi thứ vào tháng năm, sau đợt ôn thi.' },
          { sp: 'Karim', fr: 'Et moi ? Qui travaillera au café pendant que vous vous baignerez quelque part ?', en: 'And me? Who will work at the café while you’re all swimming somewhere?', vi: 'Thế còn tôi? Ai sẽ làm ở quán trong lúc mọi người tắm biển đâu đó?' },
          { sp: 'Linh', fr: 'Tu viendras aussi, Karim ! Euh… il y a une plage, à Grenoble ?', en: 'You’ll come too, Karim! Er… is there a beach in Grenoble?', vi: 'Karim cũng đi chứ! Ơ… Grenoble có bãi biển không nhỉ?' },
          { sp: 'Léa', fr: 'Non… mais il y aura la montagne, et le phở !', en: 'No… but there will be the mountains, and the phở!', vi: 'Không… nhưng sẽ có núi, và có phở!' }],
          glossary: [['les révisions', L('revision (before an exam)', 'đợt ôn thi')], ['pendant que', L('while', 'trong lúc')], ['le départ', L('the departure (week 19)', 'sự khởi hành (tuần 19)')]] },
        mcq('w22d05-s-q1', 'listening', 'future', L('What does Bastien promise?', 'Bastien hứa điều gì?'), ['A week at the beach', 'A trip to Grenoble with his grandmother’s phở', 'A party at the café'], 1, L('je vous emmènerai tous à Grenoble… ma grand-mère fera son phở.', 'je vous emmènerai tous à Grenoble… ma grand-mère fera son phở.'), { optionsVi: ['Một tuần ở biển', 'Chuyến đi Grenoble với phở của bà cậu ấy', 'Một bữa tiệc ở quán cà phê'] }),
        mcq('w22d05-s-q2', 'listening', 'future', L('« Quand l’examen sera fini » — why the future after quand?', '« Quand l’examen sera fini » — vì sao dùng tương lai sau quand?'), ['quand always takes the future', 'It is a mistake', 'The sentence is about the future (day 4’s rule)'], 2, L('quand + futur when the whole sentence looks ahead.', 'quand + futur khi cả câu hướng về tương lai.'), { optionsVi: ['quand luôn đi với tương lai', 'Đó là một lỗi sai', 'Câu nói về tương lai (quy tắc ngày 4)'] }),
        { id: 'w22d05-s1', kind: 'speak', skill: 'speaking',
          prompt: L('Promise a friend something for this summer: je te promets que + futur, and close with c’est promis.', 'Hứa với một người bạn điều gì đó cho hè này: je te promets que + futur, và kết bằng c’est promis.'),
          question: 'Cet été, on fera quelque chose ensemble ?', reference: 'Oui ! Je te promets que nous irons à la plage. On se baignera, on mangera trop, et je n’oublierai pas — c’est promis !' },
        { id: 'w22d05-s2', kind: 'speak', skill: 'speaking',
          prompt: L('Tell your three summer plans in the futur simple, in order: d’abord…, après…, en août…', 'Nói ba kế hoạch mùa hè của bạn bằng futur simple, theo thứ tự: d’abord…, après…, en août…'),
          question: 'Et toi, tu feras quoi cet été ?', reference: 'D’abord, je réviserai pour l’examen. Après, je me reposerai toute une semaine. Et en août, j’irai quelque part près de la mer — je me baignerai tous les jours !' },
        { id: 'w22d05-s3', kind: 'speak', skill: 'speaking', optional45: true,
          prompt: L('A friend makes a very big promise. Doubt it politely, then accept.', 'Một người bạn hứa một điều rất lớn. Hãy nghi ngờ một cách lịch sự, rồi chấp nhận.'),
          question: 'Je t’emmènerai au Japon, promis !', reference: 'Au Japon ? Tu tiendras ta promesse, vraiment ? Bon, d’accord… on verra ! Mais moi, je n’oublierai pas.' },
      ],
    },
    {
      id: 'w22d05-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 7, 60: 10 }, outcomes: ['o-promise'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        mcq('w22d05-c1', 'grammar', 'future', L('Bastien … sa promesse, c’est sûr. (tenir, futur simple)', 'Bastien … sa promesse, c’est sûr. (tenir, futur simple)'), ['tient', 'tiendra', 'a tenu'], 1, L('Looking ahead: il tiendra (like viendra).', 'Hướng về tương lai: il tiendra (như viendra).')),
        text('w22d05-c2', 'grammar', 'future', L('Complete with se baigner: Cet été, nous ___ tous les jours.', 'Hoàn thành với se baigner: Cet été, nous ___ tous les jours.'), ['nous baignerons'], L('Reflexive future: nous nous baignerons.', 'Phản thân ở tương lai: nous nous baignerons.'), { frame: 'Cet été, nous ___ tous les jours.' }),
        mcq('w22d05-c3', 'grammar', 'future', L('Review from day 4: Si tu … samedi, nous irons à la plage. (venir)', 'Ôn ngày 4: Si tu … samedi, nous irons à la plage. (venir)'), ['viens', 'viendras', 'es venu'], 0, L('si + present: si tu viens.', 'si + hiện tại: si tu viens.')),
      ],
    },
  ],
};

day.provenance.created = '2026-11-30';

day.provenance.created = '2026-11-30';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-11-30', by: 'Claude (AI acting as French teacher) + automated QA', notes: "A mettre comparison (untaught) removed from the promettre tip; dehors, sérieusement and une semaine entière (untaught) replaced; Ne t'inquiète pas (s'inquiéter untaught) replaced with Pas de problème; stem fragments replaced with full forms; answers rebalanced from 64%. Minh is 20 and from Hue; Hoa meeting him at the airport matches her file." };

require('./_culture')(day);
module.exports = day;
