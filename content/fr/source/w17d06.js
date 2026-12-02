// Week 17 · Day 6 — Week 17 review: reflexive verbs, routines, and the weekly check. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const day = {
  ...meta(17, 6, 'a2', L('Week 17 review: your day from wake-up to bed', 'Ôn tập tuần 17: một ngày từ lúc dậy đến lúc ngủ')),
  prerequisites: ['fr-a2-w17-d05'],
  outcomes: [
    { id: 'o-w17-grammar', ...L('Use reflexive verbs in the present, the passé composé and the imperative.', 'Dùng động từ phản thân ở hiện tại, passé composé và mệnh lệnh.') },
    { id: 'o-w17-skills', ...L('Understand, tell and write daily routines and morning stories.', 'Hiểu, kể và viết về nếp sinh hoạt và những câu chuyện buổi sáng.') },
  ],
  vocabulary: [],
  activities: [
    {
      id: 'w17d06-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 10, 60: 13 }, outcomes: ['o-w17-grammar'],
      title: L('Review: the week in one table', 'Ôn tập: cả tuần trong một bảng'),
      grammarTopic: { id: 'g-w17-review', level: 'a2', title: L('Week 17 grammar review', 'Ôn tập ngữ pháp tuần 17') },
      steps: [
        info('w17d06-g-sum', L('Reflexive verbs at a glance', 'Động từ phản thân tóm tắt'), [
          { t: 'objective', text: L('Today you review the whole system: the pronouns, the past, the commands — and your week-17 words.', 'Hôm nay bạn ôn lại cả hệ thống: các đại từ, thì quá khứ, câu mệnh lệnh — và từ vựng tuần 17.') },
          { t: 'table', head: [L('Pattern', 'Mẫu câu'), L('Rule', 'Quy tắc'), L('Example', 'Ví dụ')], rows: [
            [L('Present', 'Hiện tại'), L('me / te / se… before the verb; m’ / t’ / s’ + vowel', 'me / te / se… trước động từ; m’ / t’ / s’ + nguyên âm'), 'Je me lève. Il s’habille.'],
            [L('Negative', 'Phủ định'), L('ne before the pronoun', 'ne trước đại từ'), 'Je ne me couche pas tard.'],
            [L('Passé composé', 'Passé composé'), L('always être; participle agrees', 'luôn dùng être; phân từ hòa hợp'), 'Elle s’est levée à 6 h.'],
            [L('Imperative', 'Mệnh lệnh'), L('pronoun after the verb; te → toi', 'đại từ ra sau động từ; te → toi'), 'Lève-toi ! Dépêchez-vous !'],
            [L('Before doing', 'Trước khi làm gì'), 'avant de + infinitive', 'Je lis avant de dormir.']] },
        ]),
        mcq('w17d06-g-e1', 'grammar', 'reflexives', L('Le matin, nous … préparons ensemble.', 'Buổi sáng, nous … préparons ensemble.'), ['se', 'nous', 'vous'], 1, L('nous nous préparons.', 'nous nous préparons.')),
        text('w17d06-g-e2', 'grammar', 'reflexives', L('Complete with s’endormir: Je ___ toujours avant minuit.', 'Hoàn thành với s’endormir: Je ___ toujours avant minuit.'), ['m’endors'], L('je m’endors (like dormir).', 'je m’endors (như dormir).'), { frame: 'Je ___ toujours avant minuit.' }),
        mcq('w17d06-g-e3', 'grammar', 'reflexives', L('Hier, Linh et Léa … promenées au parc.', 'Hier, Linh et Léa … promenées au parc.'), ['se sont', 'sont', 'ont'], 0, L('Reflexive passé composé: elles se sont promenées.', 'Phản thân ở passé composé: elles se sont promenées.')),
        text('w17d06-g-e4', 'grammar', 'reflexives', L('Complete with se réveiller (passé composé): Ce matin, je ___ à 6 h. (a woman)', 'Hoàn thành với se réveiller (passé composé): Ce matin, je ___ à 6 h. (một phụ nữ)'), ['me suis réveillée'], L('je me suis réveillée — with the -e.', 'je me suis réveillée — thêm -e.'), { frame: 'Ce matin, je ___ à 6 h.' }),
        mcq('w17d06-g-e5', 'grammar', 'reflexives', L('Votre ami dort encore :', 'Bạn của bạn vẫn đang ngủ:'), ['Réveille-toi !', 'Réveillez-toi !', 'Te réveille !'], 0, L('tu → Réveille-toi !', 'tu → Réveille-toi !')),
        text('w17d06-g-e6', 'grammar', 'reflexives', L('Make it negative: Elle s’est dépêchée. → Elle ___ dépêchée.', 'Chuyển sang phủ định: Elle s’est dépêchée. → Elle ___ dépêchée.'), ['ne s’est pas'], L('ne s’est pas dépêchée.', 'ne s’est pas dépêchée.'), { frame: 'Elle ___ dépêchée.' }),
        mcq('w17d06-g-e7', 'grammar', 'reflexives', L('s’occuper de : Paul … Moka.', 's’occuper de: Paul … Moka.'), ['s’occupe de', 'occupe', 's’occupe'], 0, L('s’occuper de + someone: il s’occupe de Moka.', 's’occuper de + ai đó: il s’occupe de Moka.')),
      ],
    },
    {
      id: 'w17d06-listen', type: 'listening', skill: 'listening', minutes: { 45: 9, 60: 12 }, outcomes: ['o-w17-skills'],
      title: L('Listening check', 'Kiểm tra nghe'),
      steps: [
        { id: 'w17d06-l-d1', kind: 'dialogue', heading: L('Après la soirée au cinéma', 'Après la soirée au cinéma'), context: L('Saturday afternoon. Léa asks Hugo about his morning — he worked at the cinema until late.', 'Chiều thứ bảy. Léa hỏi Hugo về buổi sáng của anh ấy — tối qua anh làm ở rạp phim đến khuya.'), lines: [
          { sp: 'Léa', fr: 'Tu as l’air fatigué… Tu t’es couché à quelle heure ?', en: 'You look tired… What time did you go to bed?', vi: 'Trông cậu mệt thế… Cậu đi ngủ lúc mấy giờ?' },
          { sp: 'Hugo', fr: 'À 1 h du matin ! Le film a fini tard, et après, j’ai fermé le cinéma avec le patron.', en: 'At 1 a.m.! The film finished late, and afterwards I closed the cinema with the boss.', vi: 'Lúc 1 giờ sáng! Phim kết thúc muộn, sau đó tớ đóng cửa rạp cùng ông chủ.' },
          { sp: 'Léa', fr: 'Et ce matin ?', en: 'And this morning?', vi: 'Thế sáng nay?' },
          { sp: 'Hugo', fr: 'J’ai fait la grasse matinée : je me suis réveillé à 10 h 30 et je me suis levé à 11 h. Je ne me suis pas dépêché !', en: 'I slept in: I woke up at 10:30 and got up at 11. I didn’t hurry!', vi: 'Tớ ngủ nướng: 10 giờ 30 tỉnh dậy và 11 giờ mới ra khỏi giường. Tớ chẳng vội gì cả!' },
          { sp: 'Léa', fr: 'Moi, je me suis levée à 7 h 30 : Max se réveille tôt, lui !', en: 'Me, I got up at 7:30: Max wakes up early, he does!', vi: 'Tớ thì dậy lúc 7 giờ 30: Max nó dậy sớm lắm!' },
          { sp: 'Hugo', fr: 'Un chien, c’est un réveil à quatre pattes !', en: 'A dog is an alarm clock on four paws!', vi: 'Chó là cái đồng hồ báo thức bốn chân mà!' }],
          glossary: [['Tu as l’air fatigué', L('You look tired', 'Trông cậu có vẻ mệt')], ['le patron', L('the boss', 'ông chủ')], ['la patte', L('the paw', 'chân (động vật)')]] },
        mcq('w17d06-l-q1', 'listening', 'routine', L('Why did Hugo go to bed at 1 a.m.?', 'Vì sao 1 giờ sáng Hugo mới đi ngủ?'), ['He watched TV', 'He was at a party', 'He closed the cinema after a late film'], 2, L('j’ai fermé le cinéma avec le patron.', 'j’ai fermé le cinéma avec le patron.'), { optionsVi: ['Anh ấy xem ti vi', 'Anh ấy đi tiệc', 'Anh ấy đóng cửa rạp sau suất phim muộn'] }),
        mcq('w17d06-l-q2', 'listening', 'reflexives', L('What did Hugo do this morning?', 'Sáng nay Hugo đã làm gì?'), ['He got up at 7:30', 'He hurried to work', 'He slept in and got up at 11'], 2, L('je me suis réveillé à 10 h 30 et je me suis levé à 11 h.', 'je me suis réveillé à 10 h 30 et je me suis levé à 11 h.'), { optionsVi: ['Dậy lúc 7 giờ 30', 'Vội đi làm', 'Ngủ nướng và 11 giờ mới dậy'] }),
        mcq('w17d06-l-q3', 'listening', 'reflexives', L('Why does Léa get up early?', 'Vì sao Léa dậy sớm?'), ['Max wakes up early', 'She works on Saturdays', 'She likes mornings'], 0, L('Max se réveille tôt, lui !', 'Max se réveille tôt, lui !'), { optionsVi: ['Max thức dậy sớm', 'Thứ bảy cô ấy đi làm', 'Cô ấy thích buổi sáng'] }),
        mcq('w17d06-l-q4', 'listening', 'reflexives', L('Listen. Did she hurry?', 'Nghe. Cô ấy có vội không?'), ['Yes', 'No'], 1, L('Je ne me suis pas dépêchée: no.', 'Je ne me suis pas dépêchée: không.'), { audio: 'Je ne me suis pas dépêchée ce matin.', optionsVi: ['Có', 'Không'] }),
        dictation('w17d06-l-dict1', 'Je me suis levé à onze heures et je me suis douché.', L('me suis levé, me suis douché: être + agreement.', 'me suis levé, me suis douché: être + hòa hợp.')),
      ],
    },
    {
      id: 'w17d06-read', type: 'reading', skill: 'reading', minutes: { 45: 8, 60: 10 }, outcomes: ['o-w17-skills'],
      title: L('Reading check', 'Kiểm tra đọc'),
      steps: [
        { id: 'w17d06-r-text', kind: 'reading', heading: L('Bastien’s message', 'Tin nhắn của Bastien'), words: 82, origin: 'original',
          intro: L('Bastien writes to Linh on Saturday evening.', 'Bastien nhắn cho Linh tối thứ bảy.'),
          paras: [
            'Salut Linh !',
            'On se promène demain au parc de la Tête d’Or ? Tout le monde vient : Léa avec Max, Hugo, Minh… Rendez-vous à 10 h 30 devant la grande porte.',
            'Oui, 10 h 30, le matin ! {{Je sais|a-jesais}}, le dimanche, tu fais la grasse matinée. Mais lève-toi tôt pour une fois — il va faire beau !',
            'Et une {{promesse|a-promesse}} : moi, demain, je me réveille à 9 h, je me prépare tranquillement et j’arrive en avance. Le garçon toujours en retard, c’est fini !',
            'À demain, Bastien'],
          annotations: {
            'a-jesais': { fr: 'Je sais', en: 'I know', vi: 'Mình biết', note: null },
            'a-promesse': { fr: 'une promesse', en: 'a promise', vi: 'một lời hứa', note: L('From promettre, to promise.', 'Từ promettre, hứa.') } } },
        mcq('w17d06-r-q1', 'reading', 'routine', L('What does Bastien suggest?', 'Bastien rủ làm gì?'), ['A walk in the park on Sunday morning', 'A film on Saturday evening', 'Breakfast at the café'], 0, L('On se promène demain au parc de la Tête d’Or ?', 'On se promène demain au parc de la Tête d’Or ?'), { optionsVi: ['Đi dạo công viên sáng chủ nhật', 'Xem phim tối thứ bảy', 'Ăn sáng ở quán cà phê'] }),
        mcq('w17d06-r-q2', 'reading', 'reflexives', L('What does Bastien ask Linh to do?', 'Bastien nhờ Linh làm gì?'), ['To bring Max', 'To get up early for once', 'To arrive late'], 1, L('lève-toi tôt pour une fois !', 'lève-toi tôt pour une fois !'), { optionsVi: ['Dắt Max theo', 'Dậy sớm một lần', 'Đến muộn'] }),
        mcq('w17d06-r-q3', 'reading', 'reflexives', L('What is Bastien’s promise?', 'Lời hứa của Bastien là gì?'), ['To bring crêpes', 'To phone at 8', 'To wake at 9, get ready calmly and arrive early'], 2, L('je me réveille à 9 h… et j’arrive en avance.', 'je me réveille à 9 h… et j’arrive en avance.'), { optionsVi: ['Mang bánh crêpe', 'Gọi điện lúc 8 giờ', 'Dậy lúc 9 giờ, sửa soạn thong thả và đến sớm'] }),
        mcq('w17d06-r-q4', 'reading', 'reflexives', L('« On se promène demain ? » — the pronoun se goes with…', '« On se promène demain ? » — đại từ se đi với…'), ['demain', 'on', 'le parc'], 1, L('on se promène: on works like il / elle.', 'on se promène: on dùng như il / elle.')),
      ],
    },
    {
      id: 'w17d06-produce', type: 'production', skill: 'writing', minutes: { 45: 10, 60: 14 }, outcomes: ['o-w17-skills'],
      title: L('Writing and speaking check', 'Kiểm tra viết và nói'),
      steps: [
        { id: 'w17d06-w1', kind: 'write', skill: 'writing',
          prompt: L('Then and now (50–70 words): compare your routine as a child and today. Use the imparfait with reflexives (je me couchais…) and the present (je me couche…).', 'Xưa và nay (50–70 từ): so sánh nếp sinh hoạt của bạn hồi nhỏ và bây giờ. Dùng imparfait với động từ phản thân (je me couchais…) và thì hiện tại (je me couche…).'),
          model: 'Quand j’étais petit, je me couchais à 20 h 30 et je me levais à 6 h 30 pour l’école. Le matin, je m’habillais très vite pour jouer ! Maintenant, je me couche vers minuit et je me lève à 7 h. Je ne fais plus la sieste — mais le dimanche, je fais la grasse matinée.',
          hints: [{ re: "(?<![a-zà-ÿœ])(me|te|se) [a-zéèêâîôç]+(ais|ait|ions|iez|aient)(?![a-zà-ÿœ])", label: L('A reflexive in the imparfait.', 'Đã có phản thân ở imparfait.'), miss: L('The past: je me couchais, je me levais…', 'Quá khứ: je me couchais, je me levais…') },
            { re: "(?<![a-zà-ÿœ])(me|te|se) [a-zéèêâîôç]+e(?![a-zà-ÿœ])|(?<![a-zà-ÿœ])(m|t|s)['’][a-zéèêâîôç]+", label: L('A reflexive in the present.', 'Đã có phản thân ở hiện tại.'), miss: L('Now: je me couche, je me lève…', 'Bây giờ: je me couche, je me lève…') },
            { re: '(?<![a-zà-ÿœ])(maintenant|aujourd[’\']hui)(?![a-zà-ÿœ])', label: L('Then vs now.', 'Đã có xưa và nay.'), miss: L('Use maintenant for today.', 'Dùng maintenant cho hiện tại.') }],
          checklist: [L('Imparfait for childhood habits (week 15).', 'Imparfait cho thói quen thuở nhỏ (tuần 15).'), L('The pronoun always matches the subject.', 'Đại từ luôn hòa hợp với chủ ngữ.'), L('50 to 70 words.', 'Từ 50 đến 70 từ.')] },
        { id: 'w17d06-s1', kind: 'speak', skill: 'speaking',
          prompt: L('Answer aloud: tell this morning’s story in the passé composé — three reflexive verbs.', 'Trả lời thành tiếng: kể chuyện sáng nay ở passé composé — ba động từ phản thân.'),
          question: 'Raconte : qu’est-ce que tu as fait ce matin ?', reference: 'Je me suis réveillé à 6 h 45 et je me suis levé tout de suite. Je me suis douché, je me suis habillé, et j’ai pris mon petit-déjeuner en dix minutes.' },
        { id: 'w17d06-s2', kind: 'speak', skill: 'speaking', optional45: true,
          prompt: L('Your little cousin won’t get ready for school. Give three commands.', 'Em họ nhỏ của bạn không chịu chuẩn bị đi học. Hãy ra ba câu mệnh lệnh.'),
          question: 'Non ! Je reste au lit !', reference: 'Allez, lève-toi ! Habille-toi et brosse-toi les dents — on part dans dix minutes !' },
      ],
    },
    {
      id: 'w17d06-check', type: 'consolidation', skill: 'review', minutes: { 45: 8, 60: 11 }, outcomes: ['o-w17-grammar', 'o-w17-skills'],
      title: L('Weekly check', 'Kiểm tra tuần'),
      steps: [
        info('w17d06-c-intro', L('Your week 17 self-check', 'Tự kiểm tra tuần 17'), [
          { t: 'p', text: L('Ten questions on this week. Aim for at least eight correct. This is a self-check for practice, not an official or scored test; review any lesson where you miss more than one question.', 'Mười câu hỏi về tuần này. Hãy cố gắng đúng ít nhất tám câu. Đây là bài tự kiểm tra để luyện tập, không phải bài thi chính thức hay có chấm điểm; hãy ôn lại bài học nào bạn sai nhiều hơn một câu.') },
        ]),
        mcq('w17d06-c1', 'grammar', 'reflexives', L('Je … brosse les dents.', 'Je … brosse les dents.'), ['me', 'se', 'te'], 0, L('je me brosse.', 'je me brosse.')),
        mcq('w17d06-c2', 'grammar', 'reflexives', L('Il … à 6 h 30 tous les jours.', 'Il … à 6 h 30 tous les jours.'), ['se lèvent', 'se lève', 'me lève'], 1, L('il se lève.', 'il se lève.')),
        text('w17d06-c3', 'grammar', 'reflexives', L('Complete with s’habiller: Elles ___ pour la fête.', 'Hoàn thành với s’habiller: Elles ___ pour la fête.'), ['s’habillent'], L('elles s’habillent.', 'elles s’habillent.'), { frame: 'Elles ___ pour la fête.' }),
        mcq('w17d06-c4', 'grammar', 'reflexives', L('Hier soir, je … couché à minuit.', 'Hier soir, je … couché à minuit.'), ['me suis', 'm’ai', 'suis'], 0, L('Reflexive passé composé: je me suis couché.', 'Phản thân ở passé composé: je me suis couché.')),
        mcq('w17d06-c5', 'grammar', 'reflexives', L('Sofia … trompée de bus ce matin.', 'Sofia … trompée de bus ce matin.'), ['a', 's’est', 'est'], 1, L('se tromper: elle s’est trompée.', 'se tromper: elle s’est trompée.')),
        mcq('w17d06-c6', 'listening', 'reflexives', L('Listen. Present or past?', 'Nghe. Hiện tại hay quá khứ?'), ['present', 'past'], 1, L('je me suis levée: the passé composé.', 'je me suis levée: passé composé.'), { audio: 'Ce matin, je me suis levée très tôt.', optionsVi: ['hiện tại', 'quá khứ'] }),
        mcq('w17d06-c7', 'grammar', 'reflexives', L('Vous êtes en retard !', 'Vous êtes en retard !'), ['Dépêchez-vous !', 'Dépêche-toi !', 'Vous dépêchez !'], 0, L('vous → Dépêchez-vous !', 'vous → Dépêchez-vous !')),
        text('w17d06-c8', 'grammar', 'reflexives', L('Complete: Je lis un peu avant ___ coucher.', 'Hoàn thành: Je lis un peu avant ___ coucher.'), ['de me'], L('avant de me coucher.', 'avant de me coucher.'), { frame: 'Je lis un peu avant ___ coucher.' }),
        mcq('w17d06-c9', 'vocabulary', 'routine', L('Dimanche, j’ai dormi jusqu’à 11 h : j’ai fait…', 'Chủ nhật, tôi ngủ đến 11 giờ: tôi đã…'), ['la sieste', 'une promenade', 'la grasse matinée'], 2, L('faire la grasse matinée = to sleep in.', 'faire la grasse matinée = ngủ nướng.'), { optionsVi: ['ngủ trưa', 'đi dạo', 'ngủ nướng'] }),
        mcq('w17d06-c10', 'listening', 'reflexives', L('Listen. Command or question?', 'Nghe. Mệnh lệnh hay câu hỏi?'), ['command', 'question'], 0, L('Réveille-toi: the verb first, toi after.', 'Réveille-toi: động từ trước, toi sau.'), { audio: 'Réveille-toi, il est huit heures !', optionsVi: ['mệnh lệnh', 'câu hỏi'] }),
      ],
    },
  ],
};

day.provenance.created = '2026-11-30';

day.provenance.created = '2026-11-30';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-11-30', by: 'Claude (AI acting as French teacher) + automated QA', notes: "Un réveil à quatre pieds corrected to à quatre pattes (French uses pattes for animals) with a gloss. Je sais (savoir untaught) annotated. Answer positions rebalanced (60% in one slot). Hugo's cinema job, Max's early waking and Bastien's lateness trait all verified against docs/CHARACTERS.md." };

require('./_culture')(day);
module.exports = day;
