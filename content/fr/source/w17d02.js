// Week 17 · Day 2 — Listening: routines through the week; hearing the reflexive pronouns. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-sedoucher', fr: 'se doucher', pos: 'verb', ipa: 'sə du.ʃe', en: 'to take a shower', vi: 'tắm vòi sen',
    ex: { fr: 'Je me douche en cinq minutes.', en: 'I shower in five minutes.', vi: 'Tôi tắm vòi sen trong năm phút.' }, note: L('Same meaning as prendre une douche (day 1).', 'Nghĩa như prendre une douche (ngày 1).') },
  { id: 'v-sedepecher', fr: 'se dépêcher', pos: 'verb', ipa: 'sə de.pɛ.ʃe', en: 'to hurry', vi: 'vội, nhanh lên',
    ex: { fr: 'Je me dépêche : le bus part dans dix minutes !', en: 'I’m hurrying: the bus leaves in ten minutes!', vi: 'Tôi đang vội: mười phút nữa xe buýt chạy!' }, note: null },
  { id: 'v-sereposer', fr: 'se reposer', pos: 'verb', ipa: 'sə ʁə.po.ze', en: 'to rest', vi: 'nghỉ ngơi',
    ex: { fr: 'Le dimanche, nous nous reposons.', en: 'On Sundays we rest.', vi: 'Chủ nhật, chúng tôi nghỉ ngơi.' }, note: null },
  { id: 'v-sepromener', fr: 'se promener', pos: 'verb', ipa: 'sə pʁɔm.ne', en: 'to go for a walk', vi: 'đi dạo',
    ex: { fr: 'Elles se promènent au parc après le déjeuner.', en: 'They go for a walk in the park after lunch.', vi: 'Họ đi dạo trong công viên sau bữa trưa.' }, note: L('e → è like se lever: je me promène, nous nous promenons.', 'e → è như se lever: je me promène, nous nous promenons.') },
  { id: 'v-sepreparer', fr: 'se préparer', pos: 'verb', ipa: 'sə pʁe.pa.ʁe', en: 'to get ready', vi: 'chuẩn bị, sửa soạn',
    ex: { fr: 'Sofia se prépare pour la nuit à l’hôpital.', en: 'Sofia is getting ready for her night at the hospital.', vi: 'Sofia đang sửa soạn cho ca đêm ở bệnh viện.' }, note: L('préparer le dîner = to make dinner; se préparer = to get (yourself) ready.', 'préparer le dîner = nấu bữa tối; se préparer = tự chuẩn bị.') },
  { id: 'v-routine', fr: 'routine', pos: 'noun', gender: 'f', article: 'la', plural: 'routines', ipa: 'ʁu.tin', en: 'routine', vi: 'nếp sinh hoạt',
    ex: { fr: 'Ma routine du matin est très simple.', en: 'My morning routine is very simple.', vi: 'Nếp sinh hoạt buổi sáng của tôi rất đơn giản.' }, note: null },
  { id: 'v-pret', fr: 'prêt / prête', pos: 'adjective', ipa: 'pʁɛ', en: 'ready', vi: 'sẵn sàng',
    ex: { fr: 'Je me prépare vite : je suis prêt dans dix minutes !', en: 'I get ready fast: I’m ready in ten minutes!', vi: 'Tôi sửa soạn nhanh lắm: mười phút nữa là xong!' }, note: L('Feminine: prête [pʁɛt].', 'Giống cái: prête [pʁɛt].') },
  { id: 'v-ensemaine', fr: 'en semaine', pos: 'phrase', ipa: 'ɑ̃ sə.mɛn', en: 'on weekdays, during the week', vi: 'vào ngày thường trong tuần',
    ex: { fr: 'En semaine, je me lève tôt ; le week-end, non !', en: 'On weekdays I get up early; at the weekend I don’t!', vi: 'Ngày thường tôi dậy sớm; cuối tuần thì không!' }, note: L('From la semaine (week 6).', 'Từ la semaine (tuần 6).') },
];

const day = {
  ...meta(17, 2, 'a2', L('Routines: hearing the little pronouns', 'Nếp sinh hoạt: nghe các đại từ nhỏ')),
  prerequisites: ['fr-a2-w17-d01'],
  outcomes: [
    { id: 'o-hear-reflexive', ...L('Hear the reflexive pronouns, with their elided forms m’, t’, s’.', 'Nghe ra các đại từ phản thân, kể cả dạng rút gọn m’, t’, s’.') },
    { id: 'o-week-vs-weekend', ...L('Understand and compare weekday and weekend routines.', 'Hiểu và so sánh nếp sinh hoạt ngày thường và cuối tuần.') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w17d02-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 5, 60: 7 }, outcomes: ['o-week-vs-weekend'],
      title: L('New words: through the week', 'Từ mới: suốt tuần'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w17d02-v-match', 'vocabulary', 'routine', L('Match each word with its meaning.', 'Nối mỗi từ với nghĩa của nó.'),
          [['se dépêcher', L('to hurry', 'vội, nhanh lên')], ['se reposer', L('to rest', 'nghỉ ngơi')], ['se promener', L('to go for a walk', 'đi dạo')],
           ['se préparer', L('to get ready', 'chuẩn bị, sửa soạn')], ['prêt', L('ready', 'sẵn sàng')], ['en semaine', L('on weekdays', 'ngày thường trong tuần')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w17d02-v-e1', 'vocabulary', 'routine', L('Le bus part dans cinq minutes ! Je…', 'Xe buýt chạy trong năm phút nữa! Tôi…'), ['me repose', 'me promène', 'me dépêche'], 2, L('se dépêcher = to hurry.', 'se dépêcher = vội, nhanh lên.')),
      ],
    },
    {
      id: 'w17d02-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 7, 60: 9 }, outcomes: ['o-hear-reflexive'],
      title: L('Grammar: asking about routines', 'Ngữ pháp: hỏi về nếp sinh hoạt'),
      grammarTopic: { id: 'g-reflexive-questions', level: 'a2', title: L('Questions with reflexive verbs; on se…', 'Câu hỏi với động từ phản thân; on se…') },
      steps: [
        info('w17d02-g-i1', L('Questions keep the pronoun', 'Câu hỏi giữ nguyên đại từ'), [
          { t: 'p', text: L('Questions work as in week 7 — the pronoun stays glued to the verb: Tu te lèves à quelle heure ? Est-ce que vous vous reposez le dimanche ? And with on (= we, week 4): On se promène ? — Bonne idée !', 'Câu hỏi như ở tuần 7 — đại từ vẫn dính liền động từ: Tu te lèves à quelle heure ? Est-ce que vous vous reposez le dimanche ? Và với on (= chúng ta, tuần 4): On se promène ? — Bonne idée !') },
          { t: 'tip', text: L('Short answers reuse the verb: Tu te couches tard ? — Oui, je me couche à minuit. / Non, pas très tard.', 'Câu trả lời ngắn dùng lại động từ: Tu te couches tard ? — Oui, je me couche à minuit. / Non, pas très tard.') },
        ]),
        mcq('w17d02-g-e1', 'grammar', 'reflexives', L('… te réveilles à quelle heure ?', '… te réveilles à quelle heure ?'), ['Tu', 'Vous', 'Il'], 0, L('te goes with tu: Tu te réveilles…', 'te đi với tu: Tu te réveilles…')),
        text('w17d02-g-e2', 'grammar', 'reflexives', L('Complete with se promener: On ___ au parc dimanche ?', 'Hoàn thành với se promener: On ___ au parc dimanche ?'), ['se promène'], L('on works like il / elle: on se promène.', 'on dùng như il / elle: on se promène.'), { frame: 'On ___ au parc dimanche ?' }),
        mcq('w17d02-g-e3', 'grammar', 'reflexives', L('Est-ce que vous … reposez le week-end ?', 'Est-ce que vous … reposez le week-end ?'), ['se', 'nous', 'vous'], 2, L('vous vous reposez.', 'vous vous reposez.')),
        text('w17d02-g-e4', 'grammar', 'reflexives', L('Answer: Tu te douches le matin ou le soir ? — Je ___ le matin.', 'Trả lời: Tu te douches le matin ou le soir ? — Je ___ le matin.'), ['me douche'], L('je me douche.', 'je me douche.'), { frame: 'Je ___ le matin.' }),
      ],
    },
    {
      id: 'w17d02-listen', type: 'listening', skill: 'listening', minutes: { 45: 15, 60: 20 }, outcomes: ['o-week-vs-weekend', 'o-hear-reflexive'],
      title: L('Listening: a musician’s day, a Sunday call', 'Nghe: một ngày của nhạc công, cuộc gọi chủ nhật'),
      steps: [
        { id: 'w17d02-l-d1', kind: 'dialogue', heading: L('La journée de Kenji', 'La journée de Kenji'), context: L('Tuesday morning in the flat-share kitchen. Mei asks Kenji about his famous discipline.', 'Sáng thứ ba trong bếp của căn hộ chung. Mei hỏi Kenji về kỷ luật nổi tiếng của anh ấy.'), lines: [
          { sp: 'Mei', fr: 'Kenji, tu te lèves à quelle heure, toi ? Je t’entends le matin…', en: 'Kenji, what time do you get up? I hear you in the mornings…', vi: 'Kenji, anh dậy lúc mấy giờ thế? Sáng nào em cũng nghe thấy anh…' },
          { sp: 'Kenji', fr: 'À 6 h 30 ! Je me douche, je prends un thé, et de 7 h à 8 h, je joue du piano. C’est ma routine depuis l’enfance.', en: 'At 6:30! I shower, have a tea, and from 7 to 8 I play the piano. It’s been my routine since childhood.', vi: 'Lúc 6 giờ 30! Anh tắm, uống trà, rồi từ 7 đến 8 giờ anh chơi piano. Đó là nếp của anh từ nhỏ.' },
          { sp: 'Mei', fr: 'Tous les jours ?', en: 'Every day?', vi: 'Ngày nào cũng vậy á?' },
          { sp: 'Kenji', fr: 'En semaine, oui. Mais le dimanche, je ne me réveille pas avant 10 h, et l’après-midi, je me promène au parc avec Paul.', en: 'On weekdays, yes. But on Sundays I don’t wake up before 10, and in the afternoon I go for a walk in the park with Paul.', vi: 'Ngày thường thì vậy. Nhưng chủ nhật anh không tỉnh dậy trước 10 giờ, và buổi chiều anh đi dạo công viên với Paul.' },
          { sp: 'Mei', fr: 'Et Sofia ? Sa routine est incroyable, non ?', en: 'And Sofia? Her routine is incredible, isn’t it?', vi: 'Còn chị Sofia? Nếp sinh hoạt của chị ấy khó tin nhỉ?' },
          { sp: 'Kenji', fr: 'Oui ! Après une nuit de travail, elle se couche quand nous nous levons. Alors le matin, dans la cuisine… chut !', en: 'Yes! After a night’s work she goes to bed when we get up. So in the morning, in the kitchen… quiet!', vi: 'Ừ! Sau ca đêm, chị ấy đi ngủ đúng lúc bọn anh thức dậy. Nên buổi sáng, trong bếp… suỵt!' }],
          glossary: [['Je t’entends', L('I (can) hear you', 'em nghe thấy anh')], ['depuis l’enfance', L('since childhood', 'từ thuở nhỏ')], ['Chut !', L('Quiet!', 'Suỵt!')]] },
        mcq('w17d02-l-q1', 'listening', 'routine', L('What does Kenji do from 7 to 8 on weekdays?', 'Ngày thường, Kenji làm gì từ 7 đến 8 giờ?'), ['He plays the piano', 'He goes for a walk', 'He sleeps'], 0, L('de 7 h à 8 h, je joue du piano.', 'de 7 h à 8 h, je joue du piano.'), { optionsVi: ['Anh ấy chơi piano', 'Anh ấy đi dạo', 'Anh ấy ngủ'] }),
        mcq('w17d02-l-q2', 'listening', 'routine', L('What is different on Sundays?', 'Chủ nhật có gì khác?'), ['He gets up at 6:30', 'He doesn’t wake up before 10', 'He works at the hospital'], 1, L('le dimanche, je ne me réveille pas avant 10 h.', 'le dimanche, je ne me réveille pas avant 10 h.'), { optionsVi: ['Anh ấy dậy lúc 6 giờ 30', 'Anh ấy không tỉnh dậy trước 10 giờ', 'Anh ấy làm ở bệnh viện'] }),
        mcq('w17d02-l-q3', 'listening', 'routine', L('Why must the kitchen be quiet in the morning?', 'Vì sao buổi sáng bếp phải yên tĩnh?'), ['Kenji is playing', 'Mei is studying', 'Sofia is going to bed when they get up'], 2, L('elle se couche quand nous nous levons.', 'elle se couche quand nous nous levons.'), { optionsVi: ['Kenji đang chơi đàn', 'Mei đang học', 'Sofia đi ngủ đúng lúc họ thức dậy'] }),
        { id: 'w17d02-l-d2', kind: 'dialogue', heading: L('Allô, Minh ?', 'Allô, Minh ?'), context: L('Sunday, midday. Léa phones Minh.', 'Chủ nhật, giữa trưa. Léa gọi điện cho Minh.'), lines: [
          { sp: 'Léa', fr: 'Salut Minh ! On se promène au parc avec Max cet après-midi ?', en: 'Hi Minh! Shall we walk in the park with Max this afternoon?', vi: 'Chào Minh! Chiều nay đi dạo công viên với Max không?' },
          { sp: 'Minh', fr: 'Euh… bonne idée… mais je me lève maintenant !', en: 'Er… good idea… but I’m just getting up now!', vi: 'Ờ… ý hay đấy… nhưng tớ đang dậy bây giờ đây này!' },
          { sp: 'Léa', fr: 'Quoi ? Il est midi ! Tu te lèves maintenant ?', en: 'What? It’s midday! You’re getting up now?', vi: 'Cái gì? Giữa trưa rồi! Giờ cậu mới dậy á?' },
          { sp: 'Minh', fr: 'D’habitude, je me lève à 9 h le dimanche ! Mais hier soir, j’ai regardé trois films… Bon, je me dépêche : douche, café, et j’arrive à 14 h !', en: 'Usually I get up at 9 on Sundays! But last night I watched three films… OK, I’ll hurry: shower, coffee, and I’ll be there at 2!', vi: 'Thường thì chủ nhật tớ dậy lúc 9 giờ mà! Nhưng tối qua tớ xem ba bộ phim… Thôi được, tớ nhanh đây: tắm, cà phê, và 14 giờ tớ đến!' }],
          glossary: [['Quoi ?', L('What?', 'Cái gì?')], ['Bonne idée !', L('Good idea!', 'Ý hay đấy!')]] },
        mcq('w17d02-l-q4', 'listening', 'routine', L('What does Léa suggest?', 'Léa rủ làm gì?'), ['A film at the cinema', 'A walk in the park with Max', 'Lunch at her place'], 1, L('On se promène au parc avec Max cet après-midi ?', 'On se promène au parc avec Max cet après-midi ?'), { optionsVi: ['Xem phim ở rạp', 'Đi dạo công viên với Max', 'Ăn trưa ở nhà cô ấy'] }),
        mcq('w17d02-l-q5', 'listening', 'routine', L('Why is Minh getting up at midday?', 'Vì sao giữa trưa Minh mới dậy?'), ['He watched three films last night', 'He worked at night', 'His alarm didn’t ring'], 0, L('hier soir, j’ai regardé trois films…', 'hier soir, j’ai regardé trois films…'), { optionsVi: ['Tối qua anh ấy xem ba bộ phim', 'Anh ấy làm ca đêm', 'Báo thức không reo'] }),
        dictation('w17d02-l-dict1', 'D’habitude, je me lève à neuf heures le dimanche.', L('d’habitude with the apostrophe; je me lève.', 'd’habitude có dấu lược; je me lève.')),
      ],
    },
    {
      id: 'w17d02-pron', type: 'pronunciation', skill: 'pronunciation', minutes: { 45: 8, 60: 10 }, outcomes: ['o-hear-reflexive'],
      title: L('Pronunciation: je me lève, je me lave', 'Phát âm: je me lève, je me lave'),
      steps: [
        info('w17d02-p-i1', L('Small sounds, big differences', 'Âm nhỏ, khác biệt lớn'), [
          { t: 'p', text: L('In everyday speech, je me is often said [ʒəm], tu te [tyt], nous nous [nu.nu], vous vous [vu.vu] — doubled little words are normal! Before a vowel you hear [m], [t], [s] glued to the verb: je m’habille [ʒə ma.bij], il s’appelle [il sa.pɛl].', 'Trong khẩu ngữ hằng ngày, je me thường đọc là [ʒəm], tu te [tyt], nous nous [nu.nu], vous vous [vu.vu] — từ nhỏ lặp đôi là bình thường! Trước nguyên âm, bạn nghe [m], [t], [s] dính liền động từ: je m’habille [ʒə ma.bij], il s’appelle [il sa.pɛl].') },
          { t: 'tip', text: L('Mind the vowel pair è [ɛ] / a [a]: je me lève (I get up) and je me lave (I wash) differ by one sound!', 'Chú ý cặp nguyên âm è [ɛ] / a [a]: je me lève (tôi dậy) và je me lave (tôi tắm rửa) chỉ khác nhau một âm!') },
        ]),
        mcq('w17d02-p-e1', 'pronunciation', 'reflexives', L('Listen. Which do you hear?', 'Nghe. Bạn nghe thấy câu nào?'), ['Je me lève à 7 h.', 'Je me lave à 7 h.'], 0, L('lève [lɛv]: the open è.', 'lève [lɛv]: âm è mở.'), { audio: 'Je me lève à sept heures.' }),
        mcq('w17d02-p-e2', 'pronunciation', 'reflexives', L('Listen. Which do you hear?', 'Nghe. Bạn nghe thấy câu nào?'), ['Il se lève.', 'Il se lave.'], 1, L('lave [lav]: the open a.', 'lave [lav]: âm a mở.'), { audio: 'Il se lave.' }),
        mcq('w17d02-p-e3', 'pronunciation', 'reflexives', L('Listen. Reflexive or not?', 'Nghe. Có phản thân hay không?'), ['Je prépare le dîner.', 'Je me prépare.'], 1, L('You hear the [m] of me: je me prépare.', 'Bạn nghe thấy âm [m] của me: je me prépare.'), { audio: 'Je me prépare.' }),
        dictation('w17d02-p-dict1', 'Je me douche et je m’habille très vite.', L('me douche, then m’ before habille.', 'me douche, rồi m’ trước habille.')),
      ],
    },
    {
      id: 'w17d02-produce', type: 'production', skill: 'speaking', minutes: { 45: 5, 60: 7 }, outcomes: ['o-week-vs-weekend'],
      title: L('Speaking and writing: weekdays and Sundays', 'Nói và viết: ngày thường và chủ nhật'),
      steps: [
        { id: 'w17d02-s1', kind: 'speak', skill: 'speaking',
          prompt: L('A friend asks about your Sundays. Compare: on weekdays you…, but on Sundays you…', 'Một người bạn hỏi về chủ nhật của bạn. Hãy so sánh: ngày thường bạn…, nhưng chủ nhật bạn…'),
          question: 'Et toi, qu’est-ce que tu fais le dimanche ?', reference: 'En semaine, je me lève à 6 h 30 et je me dépêche. Mais le dimanche, je me repose : je me lève à 10 h et je me promène l’après-midi.' },
        { id: 'w17d02-w1', kind: 'write', skill: 'writing', optional45: true,
          prompt: L('Write two sentences: one weekday habit, one Sunday habit, with d’habitude or en semaine.', 'Viết hai câu: một thói quen ngày thường, một thói quen chủ nhật, dùng d’habitude hoặc en semaine.'),
          model: 'En semaine, je me prépare en trente minutes. Le dimanche, d’habitude, nous nous promenons au parc.',
          hints: [{ re: "(?<![a-zà-ÿœ])(me|te|se|nous|vous) [a-zéèêâîôç]+|(?<![a-zà-ÿœ])(m|t|s)['’][a-zéèêâîôç]+", label: L('A reflexive verb.', 'Đã có động từ phản thân.'), miss: L('Use je me repose, nous nous promenons…', 'Dùng je me repose, nous nous promenons…') },
            { re: "(?<![a-zà-ÿœ])(d['’]habitude|en semaine)(?![a-zà-ÿœ])", label: L('d’habitude or en semaine.', 'Đã có d’habitude hoặc en semaine.'), miss: L('Start with D’habitude… or En semaine…', 'Bắt đầu bằng D’habitude… hoặc En semaine…') }],
          checklist: [L('The pronoun matches the subject.', 'Đại từ hòa hợp với chủ ngữ.'), L('nous nous, vous vous: the double is correct!', 'nous nous, vous vous: lặp đôi là đúng!')] },
      ],
    },
    {
      id: 'w17d02-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 5, 60: 7 }, outcomes: ['o-hear-reflexive'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        mcq('w17d02-c1', 'grammar', 'reflexives', L('Sofia se couche quand nous … levons.', 'Sofia se couche quand nous … levons.'), ['se', 'vous', 'nous'], 2, L('nous nous levons.', 'nous nous levons.')),
        text('w17d02-c2', 'grammar', 'reflexives', L('Complete with se dépêcher: Je ___ parce que je suis en retard.', 'Hoàn thành với se dépêcher: Je ___ parce que je suis en retard.'), ['me dépêche'], L('je me dépêche.', 'je me dépêche.'), { frame: 'Je ___ parce que je suis en retard.' }),
        mcq('w17d02-c3', 'grammar', 'imparfait', L('Review from week 15: Enfant, Kenji … du piano tous les matins.', 'Ôn tuần 15: Hồi nhỏ, Kenji … du piano tous les matins.'), ['a joué', 'jouait', 'joue'], 1, L('A childhood habit: imparfait.', 'Thói quen thuở nhỏ: imparfait.')),
      ],
    },
  ],
};

day.provenance.created = '2026-11-30';

day.provenance.created = '2026-11-30';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-11-30', by: 'Claude (AI acting as French teacher) + automated QA', notes: "d'habitude was proposed as new but is from week 6; replaced with prêt / prête. Fixed ?! punctuation (no space before the second mark) and a leftover drafting fragment in a prompt. Kenji's 6:30 piano habit and Sofia's night shifts match docs/CHARACTERS.md." };

require('./_culture')(day);
module.exports = day;
