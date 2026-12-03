// Week 17 · Day 1 — Reflexive verbs in the present; the morning routine. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-sereveiller', fr: 'se réveiller', pos: 'verb', ipa: 'sə ʁe.vɛ.je', en: 'to wake up', vi: 'thức dậy, tỉnh giấc',
    ex: { fr: 'Je me réveille à 7 h.', en: 'I wake up at 7.', vi: 'Tôi thức dậy lúc 7 giờ.' }, note: L('Waking up — getting out of bed is se lever.', 'Tỉnh giấc — còn ra khỏi giường là se lever.') },
  { id: 'v-selever', fr: 'se lever', pos: 'verb', ipa: 'sə lə.ve', en: 'to get up', vi: 'dậy, ra khỏi giường',
    ex: { fr: 'Linh se lève à 7 h 15.', en: 'Linh gets up at 7:15.', vi: 'Linh dậy lúc 7 giờ 15.' }, note: L('e → è in four forms: je me lève, tu te lèves, il se lève, ils se lèvent — like j’achète (week 8).', 'e → è ở bốn dạng: je me lève, tu te lèves, il se lève, ils se lèvent — giống j’achète (tuần 8).') },
  { id: 'v-selaver', fr: 'se laver', pos: 'verb', ipa: 'sə la.ve', en: 'to wash (oneself)', vi: 'tắm rửa',
    ex: { fr: 'Mon chat se lave tout le temps !', en: 'My cat washes itself all the time!', vi: 'Con mèo của tôi lúc nào cũng tự liếm rửa!' }, note: L('laver le chat = to wash the cat; se laver = to wash yourself.', 'laver le chat = tắm cho con mèo; se laver = tự tắm rửa.') },
  { id: 'v-shabiller', fr: 's’habiller', pos: 'verb', ipa: 'sa.bi.je', en: 'to get dressed', vi: 'mặc quần áo',
    ex: { fr: 'Je m’habille en cinq minutes.', en: 'I get dressed in five minutes.', vi: 'Tôi mặc quần áo trong năm phút.' }, note: L('me → m’ before a vowel: je m’habille.', 'me → m’ trước nguyên âm: je m’habille.') },
  { id: 'v-secoucher', fr: 'se coucher', pos: 'verb', ipa: 'sə ku.ʃe', en: 'to go to bed', vi: 'đi ngủ',
    ex: { fr: 'Après la nuit à l’hôpital, Sofia se couche à 8 h du matin.', en: 'After a night at the hospital, Sofia goes to bed at 8 a.m.', vi: 'Sau ca đêm ở bệnh viện, Sofia đi ngủ lúc 8 giờ sáng.' }, note: null },
  { id: 'v-sebrosser', fr: 'se brosser (les dents)', pos: 'verb', ipa: 'sə bʁɔ.se', en: 'to brush (one’s teeth)', vi: 'đánh (răng)',
    ex: { fr: 'Je me brosse les dents après le petit-déjeuner.', en: 'I brush my teeth after breakfast.', vi: 'Tôi đánh răng sau bữa sáng.' }, note: L('French says les dents, not mes dents, after a reflexive verb.', 'Tiếng Pháp nói les dents, không phải mes dents, sau động từ phản thân.') },
  { id: 'v-dent', fr: 'dent', pos: 'noun', gender: 'f', article: 'la', plural: 'dents', ipa: 'dɑ̃', en: 'tooth', vi: 'răng',
    ex: { fr: 'Les enfants se brossent les dents le soir.', en: 'Children brush their teeth in the evening.', vi: 'Trẻ em đánh răng vào buổi tối.' }, note: null },
  { id: 'v-reveil', fr: 'réveil', pos: 'noun', gender: 'm', article: 'le', plural: 'réveils', ipa: 'ʁe.vɛj', en: 'alarm clock', vi: 'đồng hồ báo thức',
    ex: { fr: 'Mon réveil sonne à 6 h 30.', en: 'My alarm rings at 6:30.', vi: 'Đồng hồ báo thức của tôi reo lúc 6 giờ 30.' }, note: L('From se réveiller; sonner is from week 16.', 'Từ se réveiller; sonner học ở tuần 16.') },
  { id: 'v-douche', fr: 'douche', pos: 'noun', gender: 'f', article: 'la', plural: 'douches', ipa: 'duʃ', en: 'shower', vi: 'vòi sen, việc tắm vòi sen',
    ex: { fr: 'Je prends une douche le matin.', en: 'I take a shower in the morning.', vi: 'Tôi tắm vòi sen vào buổi sáng.' }, note: L('prendre une douche; the verb se doucher comes tomorrow.', 'prendre une douche; động từ se doucher sẽ học vào ngày mai.') },
];

const day = {
  ...meta(17, 1, 'a2', L('Getting up: reflexive verbs', 'Thức dậy: động từ phản thân')),
  prerequisites: ['fr-a2-w16-d06'],
  outcomes: [
    { id: 'o-reflexive-present', ...L('Use reflexive verbs in the present: je me lève, tu te lèves, il s’habille.', 'Dùng động từ phản thân ở hiện tại: je me lève, tu te lèves, il s’habille.') },
    { id: 'o-routine-morning', ...L('Describe your morning routine with times.', 'Miêu tả nếp sinh hoạt buổi sáng của bạn kèm giờ giấc.') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w17d01-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 6, 60: 8 }, outcomes: ['o-routine-morning'],
      title: L('New words: the morning', 'Từ mới: buổi sáng'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w17d01-v-match', 'vocabulary', 'routine', L('Match each verb with its meaning.', 'Nối mỗi động từ với nghĩa của nó.'),
          [['se réveiller', L('to wake up', 'thức dậy')], ['se lever', L('to get up', 'dậy, ra khỏi giường')], ['se laver', L('to wash (oneself)', 'tắm rửa')],
           ['s’habiller', L('to get dressed', 'mặc quần áo')], ['se coucher', L('to go to bed', 'đi ngủ')], ['le réveil', L('the alarm clock', 'đồng hồ báo thức')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w17d01-v-e1', 'vocabulary', 'routine', L('First you wake up, then you…', 'Đầu tiên bạn thức dậy, sau đó bạn…'), ['te couches', 'te lèves', 'te réveilles'], 1, L('se réveiller (eyes open) → se lever (out of bed).', 'se réveiller (mở mắt) → se lever (ra khỏi giường).')),
      ],
    },
    {
      id: 'w17d01-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 15, 60: 19 }, outcomes: ['o-reflexive-present'],
      title: L('Grammar: me, te, se — verbs with a mirror', 'Ngữ pháp: me, te, se — động từ soi gương'),
      grammarTopic: { id: 'g-reflexives-present', level: 'a2', title: L('Reflexive verbs in the present', 'Động từ phản thân ở hiện tại') },
      steps: [
        info('w17d01-g-i1', L('You have known one since day 1', 'Bạn đã biết một động từ như thế từ ngày đầu tiên'), [
          { t: 'objective', text: L('By the end of this lesson you can say what you do every morning and evening: je me lève, je m’habille, je me couche.', 'Cuối bài, bạn có thể nói những việc bạn làm mỗi sáng và mỗi tối: je me lève, je m’habille, je me couche.') },
          { t: 'p', text: L('When the action comes back to the person who does it, French adds a small pronoun before the verb: Je lave mon chat (I wash the cat) but Je me lave (I wash myself). These are reflexive verbs — and you have used one since week 1: je m’appelle (literally “I call myself”).', 'Khi hành động quay về chính người thực hiện, tiếng Pháp thêm một đại từ nhỏ trước động từ: Je lave mon chat (tôi tắm cho mèo) nhưng Je me lave (tôi tự tắm). Đó là động từ phản thân — và bạn đã dùng một động từ như thế từ tuần 1: je m’appelle (nghĩa đen “tôi gọi chính mình”).') },
          { t: 'table', head: [L('Subject', 'Chủ ngữ'), L('Pronoun', 'Đại từ'), 'se lever', 's’habiller'], rows: [
            ['je', 'me / m’', 'je me lève', 'je m’habille'], ['tu', 'te / t’', 'tu te lèves', 'tu t’habilles'], ['il / elle / on', 'se / s’', 'elle se lève', 'il s’habille'],
            ['nous', 'nous', 'nous nous levons', 'nous nous habillons'], ['vous', 'vous', 'vous vous levez', 'vous vous habillez'], ['ils / elles', 'se / s’', 'ils se lèvent', 'elles s’habillent']] },
          { t: 'tip', text: L('Before a vowel, me / te / se become m’ / t’ / s’: je m’habille, tu t’habilles, il s’appelle. And se lever changes e → è exactly like j’achète (week 8): je me lève, but nous nous levons.', 'Trước nguyên âm, me / te / se thành m’ / t’ / s’: je m’habille, tu t’habilles, il s’appelle. Và se lever đổi e → è đúng như j’achète (tuần 8): je me lève, nhưng nous nous levons.') },
          { t: 'p', text: L('Negative: ne comes before the pronoun — Je ne me lève pas tôt. With aller + infinitive (week 11), the pronoun stays with the infinitive and matches the subject: Je vais me coucher. Tu vas te coucher ?', 'Phủ định: ne đứng trước đại từ — Je ne me lève pas tôt. Với aller + động từ nguyên mẫu (tuần 11), đại từ đi cùng động từ nguyên mẫu và hòa hợp với chủ ngữ: Je vais me coucher. Tu vas te coucher ?') },
          { t: 'examples', rows: [
            ['Je me réveille à 6 h 30, mais je me lève à 7 h.', L('I wake up at 6:30, but I get up at 7.', 'Tôi tỉnh giấc lúc 6 giờ 30, nhưng 7 giờ mới dậy.')],
            ['Minh ne se couche pas avant minuit.', L('Minh doesn’t go to bed before midnight.', 'Minh không đi ngủ trước nửa đêm.')],
            ['Vous vous levez à quelle heure ?', L('What time do you get up?', 'Mấy giờ anh chị dậy?')]] },
          { t: 'mistakes', rows: [
            ['Je lève à 7 h.', 'Je me lève à 7 h.', L('Getting (yourself) up needs the pronoun: je me lève.', 'Tự dậy cần đại từ: je me lève.')],
            ['Je me habille.', 'Je m’habille.', L('me + a vowel → m’.', 'me + nguyên âm → m’.')],
            ['Je me ne couche pas tard.', 'Je ne me couche pas tard.', L('ne comes before me: ne me couche pas.', 'ne đứng trước me: ne me couche pas.')]] },
        ]),
        mcq('w17d01-g-e1', 'grammar', 'reflexives', L('Je … réveille à 7 h.', 'Je … réveille à 7 h.'), ['me', 'te', 'se'], 0, L('je → me: je me réveille.', 'je → me: je me réveille.')),
        text('w17d01-g-e2', 'grammar', 'reflexives', L('Complete with s’habiller: Tu ___ très vite !', 'Hoàn thành với s’habiller: Tu ___ très vite !'), ['t’habilles'], L('tu → t’ before a vowel: tu t’habilles.', 'tu → t’ trước nguyên âm: tu t’habilles.'), { frame: 'Tu ___ très vite !' }),
        mcq('w17d01-g-e3', 'grammar', 'reflexives', L('Nous … levons à 6 h 45.', 'Nous … levons à 6 h 45.'), ['vous', 'se', 'nous'], 2, L('nous nous levons — the pronoun repeats.', 'nous nous levons — đại từ lặp lại.')),
        text('w17d01-g-e4', 'grammar', 'reflexives', L('Complete with se lever: Elle ___ à 8 h le dimanche.', 'Hoàn thành với se lever: Elle ___ à 8 h le dimanche.'), ['se lève'], L('elle se lève — with è.', 'elle se lève — với è.'), { frame: 'Elle ___ à 8 h le dimanche.' }),
        mcq('w17d01-g-e5', 'grammar', 'reflexives', L('Which sentence is correct?', 'Câu nào đúng?'), ['Je me habille dans ma chambre.', 'Je m’habille dans ma chambre.', 'Je habille dans ma chambre.'], 1, L('me + habille → m’habille.', 'me + habille → m’habille.')),
        text('w17d01-g-e6', 'grammar', 'reflexives', L('Make it negative: Je me couche tard. → Je ___ tard.', 'Chuyển sang phủ định: Je me couche tard. → Je ___ tard.'), ['ne me couche pas'], L('ne before the pronoun: je ne me couche pas.', 'ne đứng trước đại từ: je ne me couche pas.'), { frame: 'Je ___ tard.' }),
        mcq('w17d01-g-e7', 'grammar', 'reflexives', L('Il est 23 h. Je vais … coucher.', 'Il est 23 h. Je vais … coucher.'), ['se', 'te', 'me'], 2, L('The pronoun matches the subject: je vais me coucher.', 'Đại từ hòa hợp với chủ ngữ: je vais me coucher.')),
        mcq('w17d01-g-e8', 'grammar', 'reflexives', L('Mes sœurs … les dents après le dîner.', 'Mes sœurs … les dents après le dîner.'), ['se brossent', 'se brosse', 'brossent'], 0, L('elles se brossent les dents.', 'elles se brossent les dents.')),
        order('w17d01-g-e9', 'grammar', 'reflexives', L('Put the words in order: “What time do you (vous) get up?”', 'Sắp xếp các từ: “Mấy giờ anh chị dậy?”'),
          ['Vous', 'vous', 'levez', 'à', 'quelle', 'heure', '?'], L('Vous vous levez à quelle heure ?', 'Vous vous levez à quelle heure ?'), ['levez', 'quelle', 'Vous', 'à', '?', 'vous', 'heure'], { alts: [['À', 'quelle', 'heure', 'vous', 'vous', 'levez', '?']] }),
      ],
    },
    {
      id: 'w17d01-listen', type: 'listening', skill: 'listening', minutes: { 45: 12, 60: 16 }, outcomes: ['o-routine-morning'],
      title: L('Listening: who gets up first?', 'Nghe: ai dậy sớm nhất?'),
      steps: [
        { id: 'w17d01-l-d1', kind: 'dialogue', heading: L('Vos matinées', 'Vos matinées'), context: L('Monday 8 February. Mme Dubois starts the new chapter: daily routines.', 'Thứ hai, ngày 8 tháng hai. Cô Dubois bắt đầu chương mới: nếp sinh hoạt hằng ngày.'), lines: [
          { sp: 'Mme Dubois', fr: 'Cette semaine, on parle de vos journées. Linh, vous vous levez à quelle heure ?', en: 'This week we’re talking about your days. Linh, what time do you get up?', vi: 'Tuần này chúng ta nói về một ngày của các em. Linh, em dậy lúc mấy giờ?' },
          { sp: 'Linh', fr: 'Mon réveil sonne à 7 h. Je me lève à 7 h 15, je prends une douche, je m’habille et je vais au bureau à vélo.', en: 'My alarm rings at 7. I get up at 7:15, take a shower, get dressed and bike to the office.', vi: 'Báo thức của em reo lúc 7 giờ. Em dậy lúc 7 giờ 15, tắm vòi sen, mặc quần áo rồi đạp xe đến văn phòng.' },
          { sp: 'Minh', fr: 'Moi, je me réveille à 7 h… mais je me lève à 7 h 40 ! Alors je m’habille en cinq minutes et je suis souvent en retard.', en: 'I wake up at 7… but I get up at 7:40! So I get dressed in five minutes and I’m often late.', vi: 'Em thì tỉnh giấc lúc 7 giờ… nhưng 7 giờ 40 mới dậy! Thế nên em mặc quần áo trong năm phút và hay bị muộn.' },
          { sp: 'Sofia', fr: 'Ma routine est différente : après une nuit à l’hôpital, je me couche à 8 h du matin et je me lève à 15 h.', en: 'My routine is different: after a night at the hospital I go to bed at 8 a.m. and get up at 3 p.m.', vi: 'Nếp sinh hoạt của em thì khác: sau ca đêm ở bệnh viện, em đi ngủ lúc 8 giờ sáng và dậy lúc 15 giờ.' },
          { sp: 'Anna', fr: 'Et moi, le dimanche, je ne me lève pas avant 11 h !', en: 'And me, on Sundays I don’t get up before 11!', vi: 'Còn em, chủ nhật em không dậy trước 11 giờ đâu!' },
          { sp: 'Mme Dubois', fr: 'Ha ha ! Vous voyez : se lever, s’habiller, se coucher… Le petit mot change avec la personne.', en: 'Ha ha! You see: se lever, s’habiller, se coucher… The little word changes with the person.', vi: 'Ha ha! Các em thấy chưa: se lever, s’habiller, se coucher… Từ nhỏ ấy thay đổi theo ngôi.' }],
          glossary: [['différent / différente', L('different', 'khác')], ['la routine', L('the routine', 'nếp sinh hoạt')]] },
        mcq('w17d01-l-q1', 'listening', 'routine', L('What does Linh do after getting up?', 'Sau khi dậy, Linh làm gì?'), ['She takes a shower and gets dressed', 'She goes back to sleep', 'She brushes the cat'], 0, L('je prends une douche, je m’habille.', 'je prends une douche, je m’habille.'), { optionsVi: ['Tắm vòi sen và mặc quần áo', 'Ngủ tiếp', 'Chải lông mèo'] }),
        mcq('w17d01-l-q2', 'listening', 'routine', L('Why is Minh often late?', 'Vì sao Minh hay bị muộn?'), ['His alarm doesn’t ring', 'He gets up 40 minutes after waking', 'He takes long showers'], 1, L('je me réveille à 7 h… mais je me lève à 7 h 40 !', 'je me réveille à 7 h… mais je me lève à 7 h 40 !'), { optionsVi: ['Báo thức không reo', 'Anh ấy dậy 40 phút sau khi tỉnh giấc', 'Anh ấy tắm lâu'] }),
        mcq('w17d01-l-q3', 'listening', 'routine', L('When does Sofia go to bed after a night shift?', 'Sau ca đêm, Sofia đi ngủ lúc nào?'), ['At 11 p.m.', 'At 3 p.m.', 'At 8 in the morning'], 2, L('je me couche à 8 h du matin.', 'je me couche à 8 h du matin.'), { optionsVi: ['23 giờ', '15 giờ', '8 giờ sáng'] }),
        mcq('w17d01-l-q4', 'listening', 'reflexives', L('Listen. Does she wash the dog or herself?', 'Nghe. Cô ấy tắm cho con chó hay tự tắm?'), ['The dog', 'Herself'], 0, L('Je lave mon chien — no reflexive pronoun: the dog.', 'Je lave mon chien — không có đại từ phản thân: con chó.'), { audio: 'Le samedi, je lave mon chien dans le jardin.', optionsVi: ['Con chó', 'Tự tắm'] }),
        mcq('w17d01-l-q5', 'listening', 'reflexives', L('Listen. Wash the dog or herself?', 'Nghe. Tắm cho chó hay tự tắm?'), ['The dog', 'Herself'], 1, L('Je me lave — the reflexive pronoun me: herself.', 'Je me lave — đại từ phản thân me: tự tắm.'), { audio: 'Je me lave à l’eau froide tous les matins !', optionsVi: ['Con chó', 'Tự tắm'] }),
        dictation('w17d01-l-dict1', 'Je me lève à sept heures et je m’habille.', L('me lève, then m’ before habille.', 'me lève, rồi m’ trước habille.')),
      ],
    },
    {
      id: 'w17d01-produce', type: 'production', skill: 'writing', minutes: { 45: 7, 60: 9 }, outcomes: ['o-routine-morning'],
      title: L('Writing and speaking: your morning', 'Viết và nói: buổi sáng của bạn'),
      steps: [
        { id: 'w17d01-w1', kind: 'write', skill: 'writing',
          prompt: L('Write 4 sentences about your mornings and evenings: when you get up, two things you do, and when you go to bed. Use at least three reflexive verbs and one time.', 'Viết 4 câu về buổi sáng và buổi tối của bạn: bạn dậy lúc nào, hai việc bạn làm, và bạn đi ngủ lúc nào. Dùng ít nhất ba động từ phản thân và một mốc giờ.'),
          model: 'Mon réveil sonne à 6 h 30, mais je me lève à 7 h ! Je prends une douche et je m’habille. Après le petit-déjeuner, je me brosse les dents. Le soir, je me couche à 23 h.',
          hints: [{ re: "(?<![a-zà-ÿœ])(me|te|se) [a-zéèêâîôç]+|(?<![a-zà-ÿœ])(m|t|s)['’][a-zéèêâîôç]+", label: L('A reflexive verb.', 'Đã có động từ phản thân.'), miss: L('Use je me lève, je m’habille…', 'Dùng je me lève, je m’habille…') },
            { re: '[0-9]+ h( [0-9]+)?|(?<![a-zà-ÿœ])(sept|huit|neuf|dix|onze) heures', label: L('A time.', 'Đã có mốc giờ.'), miss: L('Add a time: à 7 h, à 23 h…', 'Thêm mốc giờ: à 7 h, à 23 h…') },
            { re: '(?<![a-zà-ÿœ])(me|se) couche', label: L('Going to bed.', 'Đã có việc đi ngủ.'), miss: L('Say when you go to bed: je me couche à…', 'Nói bạn đi ngủ lúc nào: je me couche à…') }],
          checklist: [L('The pronoun matches the subject: je me…, il se…', 'Đại từ hòa hợp với chủ ngữ: je me…, il se…'), L('m’ / t’ / s’ before a vowel.', 'm’ / t’ / s’ trước nguyên âm.'), L('Times the French way: 7 h, 23 h.', 'Giờ viết kiểu Pháp: 7 h, 23 h.')] },
        { id: 'w17d01-s1', kind: 'speak', skill: 'speaking', optional45: true,
          prompt: L('A friend asks about your mornings. Answer with two reflexive verbs and a time.', 'Một người bạn hỏi về buổi sáng của bạn. Trả lời với hai động từ phản thân và một mốc giờ.'),
          question: 'Tu te lèves à quelle heure, toi ?', reference: 'Je me réveille à 6 h 30, mais je me lève à 7 h. Et le week-end, je ne me lève pas avant 10 h !' },
      ],
    },
    {
      id: 'w17d01-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 5, 60: 8 }, outcomes: ['o-reflexive-present'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        match('w17d01-c1', 'grammar', 'reflexives', L('Match each subject with the right pronoun.', 'Nối mỗi chủ ngữ với đại từ đúng.'),
          [['je', L('me', 'me')], ['tu', L('te', 'te')], ['elle', L('se', 'se')], ['nous', L('nous', 'nous')], ['vous', L('vous', 'vous')]],
          L('je me, tu te, il / elle se, nous nous, vous vous, ils se.', 'je me, tu te, il / elle se, nous nous, vous vous, ils se.')),
        text('w17d01-c2', 'grammar', 'reflexives', L('Complete with se coucher: Ils ___ très tard le samedi.', 'Hoàn thành với se coucher: Ils ___ très tard le samedi.'), ['se couchent'], L('ils se couchent.', 'ils se couchent.'), { frame: 'Ils ___ très tard le samedi.' }),
        mcq('w17d01-c3', 'grammar', 'pc-imparfait', L('Review from week 16: Je dormais quand mon réveil …', 'Ôn tuần 16: Je dormais quand mon réveil …'), ['sonnait', 'a sonné', 'sonne'], 1, L('The event that interrupts: a sonné.', 'Sự việc cắt ngang: a sonné.')),
      ],
    },
  ],
};

day.provenance.created = '2026-11-30';

day.provenance.created = '2026-11-30';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-11-30', by: 'Claude (AI acting as French teacher) + automated QA', notes: "Checked the conjugation table (è in the four silent-ending forms), elision, negation and the futur proche + reflexive rule. An audio item dragged in untaught health vocabulary (c'est bon pour la santé); replaced. Hooked the lesson to je m'appelle, known since week 1." };

require('./_culture')(day);
module.exports = day;
