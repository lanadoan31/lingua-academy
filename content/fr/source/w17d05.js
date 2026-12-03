// Week 17 · Day 5 — Speaking: wake up! Reflexive imperatives and talking about routines. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-allez', fr: 'Allez !', pos: 'expression', ipa: 'a.le', en: 'Come on!', vi: 'Nào! Nhanh lên nào!',
    ex: { fr: 'Allez, dépêche-toi ! Le bus arrive.', en: 'Come on, hurry up! The bus is coming.', vi: 'Nào, nhanh lên! Xe buýt đến rồi.' }, note: L('From aller — but here it just encourages someone.', 'Từ aller — nhưng ở đây chỉ để thúc giục, động viên.') },
  { id: 'v-paresseux', fr: 'paresseux / paresseuse', pos: 'adjective', ipa: 'pa.ʁɛ.sø', en: 'lazy', vi: 'lười',
    ex: { fr: 'Le dimanche, je suis très paresseux.', en: 'On Sundays I’m very lazy.', vi: 'Chủ nhật tôi lười lắm.' }, note: L('-eux → -euse, like sérieux (week 5).', '-eux → -euse, giống sérieux (tuần 5).') },
  { id: 'v-toutlemonde', fr: 'tout le monde', pos: 'phrase', ipa: 'tul.mɔ̃d', en: 'everyone, everybody', vi: 'mọi người, tất cả mọi người',
    ex: { fr: 'Le matin, tout le monde se dépêche.', en: 'In the morning everyone hurries.', vi: 'Buổi sáng, ai cũng vội.' }, note: L('Singular verb: tout le monde se lève.', 'Động từ số ít: tout le monde se lève.') },
  { id: 'v-prendresontemps', fr: 'prendre son temps', pos: 'phrase', ipa: 'pʁɑ̃dʁ sɔ̃ tɑ̃', en: 'to take one’s time', vi: 'thong thả, không vội',
    ex: { fr: 'Le week-end, je prends mon temps.', en: 'At the weekend I take my time.', vi: 'Cuối tuần, tôi cứ thong thả.' }, note: L('son changes with the person: je prends mon temps, tu prends ton temps.', 'son thay đổi theo ngôi: je prends mon temps, tu prends ton temps.') },
  { id: 'v-grassematinee', fr: 'faire la grasse matinée', pos: 'phrase', ipa: 'fɛʁ la gʁas ma.ti.ne', en: 'to sleep in, to have a lie-in', vi: 'ngủ nướng',
    ex: { fr: 'Dimanche, j’ai fait la grasse matinée.', en: 'On Sunday I slept in.', vi: 'Chủ nhật, tôi đã ngủ nướng.' }, note: L('Literally “the fat morning”!', 'Nghĩa đen là “buổi sáng béo”!') },
  { id: 'v-pied', fr: 'pied', pos: 'noun', gender: 'm', article: 'le', plural: 'pieds', ipa: 'pje', en: 'foot', vi: 'bàn chân',
    ex: { fr: 'Je vais au travail à pied.', en: 'I walk to work.', vi: 'Tôi đi bộ đi làm.' }, note: L('You know à pied (week 9).', 'Bạn đã biết à pied (tuần 9).') },
  { id: 'v-piedgauche', fr: 'se lever du pied gauche', pos: 'expression', ipa: 'sə lə.ve dy pje goʃ', en: 'to get up on the wrong side of the bed', vi: 'ngủ dậy đã cáu kỉnh (dậy bằng chân trái)',
    ex: { fr: 'Il ne dit pas bonjour ? Il s’est levé du pied gauche !', en: 'He’s not saying hello? He got up on the wrong side of the bed!', vi: 'Anh ấy không chào à? Chắc sáng nay dậy bằng chân trái rồi!' }, note: L('Literally “to get up on the left foot”.', 'Nghĩa đen: “dậy bằng chân trái”.') },
  { id: 'v-fatigant', fr: 'fatigant / fatigante', pos: 'adjective', ipa: 'fa.ti.gɑ̃', en: 'tiring', vi: 'mệt, gây mệt mỏi',
    ex: { fr: 'Les nuits à l’hôpital sont fatigantes.', en: 'Nights at the hospital are tiring.', vi: 'Những ca đêm ở bệnh viện rất mệt.' }, note: L('fatigant = tiring; fatigué = tired (week 13).', 'fatigant = gây mệt; fatigué = bị mệt (tuần 13).') },
];

const day = {
  ...meta(17, 5, 'a2', L('Wake up! Routines in conversation', 'Dậy đi! Trò chuyện về nếp sinh hoạt')),
  prerequisites: ['fr-a2-w17-d04'],
  outcomes: [
    { id: 'o-reflexive-imperative', ...L('Give instructions with reflexive verbs: Lève-toi ! Dépêchez-vous ! Ne te couche pas tard !', 'Ra chỉ dẫn với động từ phản thân: Lève-toi ! Dépêchez-vous ! Ne te couche pas tard !') },
    { id: 'o-talk-routine', ...L('Ask and answer questions about daily routines in conversation.', 'Hỏi và trả lời về nếp sinh hoạt hằng ngày trong hội thoại.') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w17d05-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 6, 60: 8 }, outcomes: ['o-talk-routine'],
      title: L('New words: slow mornings, fast mornings', 'Từ mới: sáng thong thả, sáng vội vàng'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w17d05-v-match', 'vocabulary', 'routine', L('Match each expression with its meaning.', 'Nối mỗi cách nói với nghĩa của nó.'),
          [['Allez !', L('Come on!', 'Nào, nhanh lên nào!')], ['paresseux', L('lazy', 'lười')], ['tout le monde', L('everyone', 'mọi người')],
           ['prendre son temps', L('to take one’s time', 'thong thả')], ['faire la grasse matinée', L('to sleep in', 'ngủ nướng')], ['fatigant', L('tiring', 'gây mệt mỏi')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w17d05-v-e1', 'vocabulary', 'routine', L('fatigant ou fatigué ? « Ce travail est très … »', 'fatigant hay fatigué? « Ce travail est très … »'), ['fatigué', 'fatigant'], 1, L('The work is tiring (fatigant); the person is tired (fatigué).', 'Công việc gây mệt (fatigant); con người bị mệt (fatigué).')),
      ],
    },
    {
      id: 'w17d05-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 9, 60: 12 }, outcomes: ['o-reflexive-imperative'],
      title: L('Grammar: Lève-toi !', 'Ngữ pháp: Lève-toi !'),
      grammarTopic: { id: 'g-reflexive-imperative', level: 'a2', title: L('The imperative of reflexive verbs; avant de + infinitive', 'Mệnh lệnh của động từ phản thân; avant de + động từ nguyên mẫu') },
      steps: [
        info('w17d05-g-i1', L('The pronoun jumps after the verb', 'Đại từ nhảy ra sau động từ'), [
          { t: 'p', text: L('In the imperative (week 11), the reflexive pronoun moves after the verb, and te becomes toi: Lève-toi ! Dépêche-toi ! Levez-vous ! Dépêchons-nous ! In the negative, it comes back in front: Ne te lève pas ! Ne vous couchez pas trop tard !', 'Ở mệnh lệnh (tuần 11), đại từ phản thân chuyển ra sau động từ, và te thành toi: Lève-toi ! Dépêche-toi ! Levez-vous ! Dépêchons-nous ! Ở phủ định, nó quay lại phía trước: Ne te lève pas ! Ne vous couchez pas trop tard !') },
          { t: 'p', text: L('Another handy pattern: avant de + infinitive (before doing something): Je lis avant de dormir. Brosse-toi les dents avant de te coucher !', 'Một mẫu câu hữu ích khác: avant de + động từ nguyên mẫu (trước khi làm gì): Je lis avant de dormir. Brosse-toi les dents avant de te coucher !') },
          { t: 'examples', rows: [
            ['Allez, lève-toi ! Il est déjà 8 h !', L('Come on, get up! It’s already 8!', 'Nào, dậy đi! 8 giờ rồi đấy!')],
            ['Reposez-vous bien ce week-end.', L('Rest well this weekend.', 'Cuối tuần này anh chị nghỉ ngơi cho khỏe nhé.')],
            ['Ne te dépêche pas, nous avons le temps.', L('Don’t hurry, we have time.', 'Đừng vội, chúng ta còn thời gian.')]] },
          { t: 'mistakes', rows: [
            ['Lève-te !', 'Lève-toi !', L('After the verb, te → toi.', 'Sau động từ, te → toi.')],
            ['Te lève !', 'Lève-toi !', L('Imperative: verb first, then the pronoun.', 'Mệnh lệnh: động từ trước, đại từ sau.')],
            ['Ne lève-toi pas !', 'Ne te lève pas !', L('Negative: the pronoun returns before the verb.', 'Phủ định: đại từ quay lại trước động từ.')]] },
        ]),
        mcq('w17d05-g-e1', 'grammar', 'reflexives', L('Your friend is still in bed at 11. You say:', 'Bạn của bạn 11 giờ vẫn trên giường. Bạn nói:'), ['Lève-te !', 'Te lèves !', 'Lève-toi !'], 2, L('te → toi after the verb: Lève-toi !', 'te → toi sau động từ: Lève-toi !')),
        text('w17d05-g-e2', 'grammar', 'reflexives', L('Complete with se dépêcher (imperative, vous): ___, le film commence !', 'Hoàn thành với se dépêcher (mệnh lệnh, vous): ___, le film commence !'), ['Dépêchez-vous'], L('Dépêchez-vous !', 'Dépêchez-vous !'), { frame: '___, le film commence !' }),
        mcq('w17d05-g-e3', 'grammar', 'reflexives', L('A doctor to a tired patient:', 'Bác sĩ nói với một bệnh nhân mệt mỏi:'), ['Reposez-vous bien.', 'Repose-vous bien.', 'Vous reposez bien.'], 0, L('vous → Reposez-vous.', 'vous → Reposez-vous.')),
        text('w17d05-g-e4', 'grammar', 'reflexives', L('Make it negative: Couche-toi tard. → ___ tard !', 'Chuyển sang phủ định: Couche-toi tard. → ___ tard !'), ['Ne te couche pas'], L('Ne te couche pas tard !', 'Ne te couche pas tard !'), { frame: '___ tard !' }),
        mcq('w17d05-g-e5', 'grammar', 'reflexives', L('Je me brosse les dents avant … coucher.', 'Je me brosse les dents avant … coucher.'), ['de me', 'me', 'de se'], 0, L('avant de + infinitive; the pronoun matches je: avant de me coucher.', 'avant de + nguyên mẫu; đại từ hòa hợp với je: avant de me coucher.')),
      ],
    },
    {
      id: 'w17d05-pron', type: 'pronunciation', skill: 'pronunciation', minutes: { 45: 9, 60: 12 }, outcomes: ['o-reflexive-imperative'],
      title: L('Pronunciation: commands that carry', 'Phát âm: câu mệnh lệnh vang rõ'),
      steps: [
        info('w17d05-p-i1', L('toi, vous, nous at the end', 'toi, vous, nous ở cuối câu'), [
          { t: 'p', text: L('In Lève-toi !, the stress falls on toi [twa] — the last syllable, as always in French. Say the pairs: tu te lèves (flat) / Lève-toi ! (energetic); vous vous dépêchez / Dépêchez-vous !', 'Trong Lève-toi !, trọng âm rơi vào toi [twa] — âm tiết cuối, như mọi khi trong tiếng Pháp. Hãy đọc các cặp: tu te lèves (bình thường) / Lève-toi ! (dứt khoát); vous vous dépêchez / Dépêchez-vous !') },
          { t: 'tip', text: L('Allez [a.le] has no s sound. And in tout le monde, tout le is said [tul]: [tul.mɔ̃d].', 'Allez [a.le] không có âm s. Và trong tout le monde, tout le đọc là [tul]: [tul.mɔ̃d].') },
        ]),
        mcq('w17d05-p-e1', 'pronunciation', 'reflexives', L('Listen. Command or statement?', 'Nghe. Mệnh lệnh hay câu kể?'), ['Lève-toi !', 'Tu te lèves.'], 0, L('The verb comes first and you hear toi at the end: a command.', 'Động từ đứng trước và bạn nghe toi ở cuối: mệnh lệnh.'), { audio: 'Lève-toi !' }),
        mcq('w17d05-p-e2', 'pronunciation', 'reflexives', L('Listen. Command or statement?', 'Nghe. Mệnh lệnh hay câu kể?'), ['Dépêchez-vous !', 'Vous vous dépêchez.'], 1, L('You hear vous vous before the verb: a statement.', 'Bạn nghe vous vous trước động từ: câu kể.'), { audio: 'Vous vous dépêchez.' }),
        mcq('w17d05-p-e3', 'pronunciation', 'routine', L('Listen. Which do you hear?', 'Nghe. Bạn nghe thấy cụm nào?'), ['tout le monde', 'tous les jours'], 0, L('[tul.mɔ̃d]: tout le monde.', '[tul.mɔ̃d]: tout le monde.'), { audio: 'Tout le monde se lève tôt ici.' }),
        dictation('w17d05-p-dict1', 'Allez, dépêche-toi ! Le bus arrive.', L('dépêche-toi with the hyphen; Allez with a capital.', 'dépêche-toi có gạch nối; Allez viết hoa.')),
      ],
    },
    {
      id: 'w17d05-speak', type: 'speaking', skill: 'speaking', minutes: { 45: 14, 60: 18 }, outcomes: ['o-talk-routine', 'o-reflexive-imperative'],
      title: L('Speaking: Saturday morning at the flat-share', 'Nói: sáng thứ bảy ở căn hộ chung'),
      steps: [
        { id: 'w17d05-s-model', kind: 'dialogue', heading: L('Le marché de 9 h', 'Le marché de 9 h'), context: L('Saturday, 8:40 a.m. Mei and Kenji are going to the Croix-Rousse market — but Kenji is taking his time.', 'Thứ bảy, 8 giờ 40 sáng. Mei và Kenji chuẩn bị đi chợ Croix-Rousse — nhưng Kenji cứ thong thả.'), lines: [
          { sp: 'Mei', fr: 'Kenji ! Le marché ferme à midi. Dépêche-toi !', en: 'Kenji! The market closes at midday. Hurry up!', vi: 'Kenji! Chợ đóng cửa lúc giữa trưa. Nhanh lên!' },
          { sp: 'Kenji', fr: 'Je prends mon temps… Le samedi, je ne me dépêche pas !', en: 'I’m taking my time… On Saturdays I don’t hurry!', vi: 'Anh đang thong thả mà… Thứ bảy anh không vội đâu!' },
          { sp: 'Mei', fr: 'Paresseux ! Tu t’es levé à 10 h !', en: 'Lazy! You got up at 10!', vi: 'Đồ lười! 10 giờ anh mới dậy đấy!' },
          { sp: 'Kenji', fr: 'Eh oui, la grasse matinée du samedi. En semaine, je me lève à 6 h 30, moi !', en: 'Well yes, the Saturday lie-in. On weekdays I get up at 6:30, I’ll have you know!', vi: 'Thì đấy, ngủ nướng sáng thứ bảy mà. Ngày thường anh dậy lúc 6 giờ 30 cơ mà!' },
          { sp: 'Mei', fr: 'Allez, habille-toi ! Et chut — Sofia dort, elle a travaillé cette nuit.', en: 'Come on, get dressed! And quiet — Sofia’s sleeping, she worked last night.', vi: 'Nào, mặc đồ đi! Và suỵt — chị Sofia đang ngủ, đêm qua chị ấy làm việc.' },
          { sp: 'Kenji', fr: 'D’accord, d’accord. Tu t’es levée du pied gauche, Mei ?', en: 'OK, OK. Did you get up on the wrong side of the bed, Mei?', vi: 'Được rồi, được rồi. Sáng nay Mei dậy bằng chân trái à? Sao cáu thế?' }],
          glossary: [['Eh oui', L('Well, yes', 'Thì đấy, đúng vậy')], ['D’accord', L('OK, all right (week 11)', 'Được rồi (tuần 11)')]] },
        mcq('w17d05-s-q1', 'listening', 'routine', L('Why does Mei want to hurry?', 'Vì sao Mei muốn đi nhanh?'), ['Sofia is waiting', 'The market closes at midday', 'It is raining'], 1, L('Le marché ferme à midi.', 'Le marché ferme à midi.'), { optionsVi: ['Sofia đang chờ', 'Chợ đóng cửa lúc giữa trưa', 'Trời đang mưa'] }),
        mcq('w17d05-s-q2', 'listening', 'reflexives', L('Why must they be quiet?', 'Vì sao họ phải giữ yên lặng?'), ['Sofia worked last night and is sleeping', 'Paul is studying', 'Moka is sleeping'], 0, L('Sofia dort, elle a travaillé cette nuit.', 'Sofia dort, elle a travaillé cette nuit.'), { optionsVi: ['Sofia làm ca đêm và đang ngủ', 'Paul đang học', 'Moka đang ngủ'] }),
        { id: 'w17d05-s1', kind: 'speak', skill: 'speaking',
          prompt: L('Your friend is still in bed and you leave in 20 minutes. Wake them with three commands (get up, get dressed, hurry) and one reason.', 'Bạn của bạn vẫn trên giường mà 20 phút nữa hai người phải đi. Hãy đánh thức họ bằng ba câu mệnh lệnh (dậy, mặc đồ, nhanh lên) và một lý do.'),
          question: 'Mmm… encore cinq minutes…', reference: 'Allez, lève-toi ! Le train part à 9 h 30. Habille-toi vite et brosse-toi les dents — dépêche-toi, tout le monde est prêt !' },
        { id: 'w17d05-s2', kind: 'speak', skill: 'speaking',
          prompt: L('A classmate interviews you: answer with your real times — when you get up on weekdays, what you do first, when you go to bed.', 'Một bạn cùng lớp phỏng vấn bạn: trả lời với giờ giấc thật của bạn — ngày thường bạn dậy lúc nào, việc đầu tiên bạn làm, bạn đi ngủ lúc nào.'),
          question: 'Tu te lèves à quelle heure en semaine ? Et qu’est-ce que tu fais d’abord ?', reference: 'Je me lève à 6 h 45. D’abord, je me douche, et je prends mon petit-déjeuner après. Le soir, je me couche vers 23 h — mais le week-end, je fais la grasse matinée !' },
        { id: 'w17d05-s3', kind: 'speak', skill: 'speaking', optional45: true,
          prompt: L('Describe your perfect lazy Sunday with three reflexive verbs.', 'Miêu tả một chủ nhật lười lý tưởng của bạn với ba động từ phản thân.'),
          question: 'C’est quoi, ton dimanche parfait ?', reference: 'Je fais la grasse matinée : je me lève à 11 h ! Je prends mon temps, je me promène un peu, et le soir, je me couche tôt. Un dimanche très paresseux !' },
      ],
    },
    {
      id: 'w17d05-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 7, 60: 10 }, outcomes: ['o-reflexive-imperative'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        mcq('w17d05-c1', 'grammar', 'reflexives', L('Nous sommes en retard. …', 'Nous sommes en retard. …'), ['Dépêchons-nous !', 'Nous dépêchons !', 'Dépêche-nous !'], 0, L('nous → Dépêchons-nous !', 'nous → Dépêchons-nous !')),
        text('w17d05-c2', 'grammar', 'reflexives', L('Complete with se brosser (imperative, tu): ___ les dents avant de te coucher !', 'Hoàn thành với se brosser (mệnh lệnh, tu): ___ les dents avant de te coucher !'), ['Brosse-toi'], L('Brosse-toi les dents !', 'Brosse-toi les dents !'), { frame: '___ les dents avant de te coucher !' }),
        mcq('w17d05-c3', 'grammar', 'reflexives', L('Review from day 4: Ce matin, Mei … levée très tôt.', 'Ôn ngày 4: Ce matin, Mei … levée très tôt.'), ['est', 's’est', 'a'], 1, L('se lever in the passé composé: elle s’est levée.', 'se lever ở passé composé: elle s’est levée.')),
      ],
    },
  ],
};

day.provenance.created = '2026-11-30';

day.provenance.created = '2026-11-30';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-11-30', by: 'Claude (AI acting as French teacher) + automated QA', notes: "Checked the imperative transformation (te → toi, negative returns in front) and the stress note. Lave-toi les mains used untaught main; replaced with Brosse-toi les dents. Intonation-dependent items avoided: command vs statement is audible from word order." };

require('./_culture')(day);
module.exports = day;
