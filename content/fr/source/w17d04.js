// Week 17 · Day 4 — Reflexive verbs in the passé composé; writing “a difficult morning”. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-sepasser', fr: 'se passer', pos: 'verb', ipa: 'sə pa.se', en: 'to happen', vi: 'xảy ra',
    ex: { fr: 'Qu’est-ce qui se passe ici ?', en: 'What’s going on here?', vi: 'Ở đây đang có chuyện gì thế?' }, note: L('Week 16’s chunk explained: Qu’est-ce qui s’est passé ? = se passer in the past.', 'Giải thích cụm từ của tuần 16: Qu’est-ce qui s’est passé ? = se passer ở quá khứ.') },
  { id: 'v-setromper', fr: 'se tromper (de)', pos: 'verb', ipa: 'sə tʁɔ̃.pe', en: 'to make a mistake, to get the wrong…', vi: 'nhầm, nhầm lẫn',
    ex: { fr: 'Je me suis trompé de bus !', en: 'I took the wrong bus!', vi: 'Tôi lên nhầm xe buýt!' }, note: L('se tromper de + noun without an article: de bus, de porte, de jour.', 'se tromper de + danh từ không có mạo từ: de bus, de porte, de jour.') },
  { id: 'v-miroir', fr: 'miroir', pos: 'noun', gender: 'm', article: 'le', plural: 'miroirs', ipa: 'mi.ʁwaʁ', en: 'mirror', vi: 'cái gương',
    ex: { fr: 'Il y a un grand miroir dans la salle de bains.', en: 'There is a big mirror in the bathroom.', vi: 'Trong phòng tắm có một cái gương lớn.' }, note: null },
  { id: 'v-casser', fr: 'casser', pos: 'verb', ipa: 'ka.se', en: 'to break', vi: 'làm vỡ, làm gãy',
    ex: { fr: 'J’ai cassé une tasse ce matin.', en: 'I broke a cup this morning.', vi: 'Sáng nay tôi làm vỡ một cái tách.' }, note: null },
  { id: 'v-serviette', fr: 'serviette', pos: 'noun', gender: 'f', article: 'la', plural: 'serviettes', ipa: 'sɛʁ.vjɛt', en: 'towel; napkin', vi: 'khăn tắm; khăn ăn',
    ex: { fr: 'Je me douche, puis je prends ma serviette.', en: 'I shower, then take my towel.', vi: 'Tôi tắm vòi sen, rồi lấy khăn tắm.' }, note: null },
  { id: 'v-secoiffer', fr: 'se coiffer', pos: 'verb', ipa: 'sə kwa.fe', en: 'to do one’s hair', vi: 'chải tóc, làm tóc',
    ex: { fr: 'Elle se coiffe devant le miroir.', en: 'She does her hair in front of the mirror.', vi: 'Cô ấy chải tóc trước gương.' }, note: L('un miroir = a mirror.', 'un miroir = cái gương.') },
  { id: 'v-secalmer', fr: 'se calmer', pos: 'verb', ipa: 'sə kal.me', en: 'to calm down', vi: 'bình tĩnh lại',
    ex: { fr: 'Je bois un thé et je me calme.', en: 'I drink a tea and calm down.', vi: 'Tôi uống một tách trà và bình tĩnh lại.' }, note: L('From calme (week 5).', 'Từ calme (tuần 5).') },
  { id: 'v-montre', fr: 'montre', pos: 'noun', gender: 'f', article: 'la', plural: 'montres', ipa: 'mɔ̃tʁ', en: 'watch', vi: 'đồng hồ đeo tay',
    ex: { fr: 'Ma montre s’est arrêtée à 7 h 10 !', en: 'My watch stopped at 7:10!', vi: 'Đồng hồ của tôi dừng lúc 7 giờ 10!' }, note: null },
];

const day = {
  ...meta(17, 4, 'a2', L('I got up late: reflexives in the past', 'Tôi dậy muộn: động từ phản thân ở quá khứ')),
  prerequisites: ['fr-a2-w17-d03'],
  outcomes: [
    { id: 'o-reflexive-pc', ...L('Use reflexive verbs in the passé composé with être: je me suis levé(e), elle s’est trompée.', 'Dùng động từ phản thân ở passé composé với être: je me suis levé(e), elle s’est trompée.') },
    { id: 'o-write-morning', ...L('Write the story of a difficult (or perfect) morning.', 'Viết câu chuyện về một buổi sáng vất vả (hoặc hoàn hảo).') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w17d04-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 6, 60: 8 }, outcomes: ['o-write-morning'],
      title: L('New words: when mornings go wrong', 'Từ mới: khi buổi sáng trục trặc'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w17d04-v-match', 'vocabulary', 'routine', L('Match each word with its meaning.', 'Nối mỗi từ với nghĩa của nó.'),
          [['se passer', L('to happen', 'xảy ra')], ['se tromper', L('to make a mistake', 'nhầm lẫn')], ['rater', L('to miss (a bus)', 'lỡ (xe buýt)')],
           ['casser', L('to break', 'làm vỡ')], ['le miroir', L('the mirror', 'cái gương')], ['se calmer', L('to calm down', 'bình tĩnh lại')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w17d04-v-e1', 'vocabulary', 'routine', L('Je me coiffe devant le…', 'Tôi chải tóc trước cái…'), ['placard', 'miroir', 'réveil'], 1, L('se coiffer devant le miroir.', 'se coiffer devant le miroir.')),
      ],
    },
    {
      id: 'w17d04-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 13, 60: 17 }, outcomes: ['o-reflexive-pc'],
      title: L('Grammar: je me suis levé(e)', 'Ngữ pháp: je me suis levé(e)'),
      grammarTopic: { id: 'g-reflexives-pc', level: 'a2', title: L('Reflexive verbs in the passé composé', 'Động từ phản thân ở passé composé') },
      steps: [
        info('w17d04-g-i1', L('Always with être', 'Luôn đi với être'), [
          { t: 'objective', text: L('By the end of this lesson you can tell what happened this morning: je me suis réveillé(e) tard, je me suis dépêché(e)…', 'Cuối bài, bạn có thể kể chuyện sáng nay: je me suis réveillé(e) tard, je me suis dépêché(e)…') },
          { t: 'p', text: L('In the passé composé, every reflexive verb uses être — and, like the être verbs of week 14, the participle agrees with the subject: il s’est levé, elle s’est levée, ils se sont levés, elles se sont levées.', 'Ở passé composé, mọi động từ phản thân đều dùng être — và, như các động từ đi với être ở tuần 14, phân từ hòa hợp với chủ ngữ: il s’est levé, elle s’est levée, ils se sont levés, elles se sont levées.') },
          { t: 'table', head: [L('Subject', 'Chủ ngữ'), 'se lever', L('Notice', 'Chú ý')], rows: [
            ['je', 'je me suis levé(e)', L('-e if you are a woman', 'thêm -e nếu bạn là nữ')], ['tu', 'tu t’es levé(e)', L('t’es: te + es run together', 't’es: te + es đọc liền')], ['il / elle', 'il s’est levé / elle s’est levée', L('agreement', 'hòa hợp')],
            ['nous', 'nous nous sommes levés / levées', ''], ['vous', 'vous vous êtes levé(e)(s)', ''], ['ils / elles', 'ils se sont levés / elles se sont levées', '']] },
          { t: 'p', text: L('Negative: ne … pas goes around the pronoun and être: Je ne me suis pas réveillé. Question: Tu t’es levé à quelle heure ? And now you understand week 16: Qu’est-ce qui s’est passé ? is simply se passer in the passé composé!', 'Phủ định: ne … pas bao quanh đại từ và être: Je ne me suis pas réveillé. Câu hỏi: Tu t’es levé à quelle heure ? Và giờ bạn hiểu tuần 16: Qu’est-ce qui s’est passé ? chính là se passer ở passé composé!') },
          { t: 'examples', rows: [
            ['Ce matin, je me suis réveillée à 8 h 20 !', L('This morning I woke up at 8:20! (a woman speaking)', 'Sáng nay tôi tỉnh dậy lúc 8 giờ 20! (một phụ nữ nói)')],
            ['Linh et Léa se sont promenées au parc.', L('Linh and Léa went for a walk in the park.', 'Linh và Léa đã đi dạo trong công viên.')],
            ['Nous ne nous sommes pas dépêchés : nous étions en avance.', L('We didn’t hurry: we were early.', 'Chúng tôi không vội: chúng tôi đến sớm.')]] },
          { t: 'mistakes', rows: [
            ['Je m’ai levé à 7 h.', 'Je me suis levé à 7 h.', L('Reflexives never take avoir: me suis, t’es, s’est…', 'Động từ phản thân không bao giờ dùng avoir: me suis, t’es, s’est…')],
            ['Elle s’est levé tard.', 'Elle s’est levée tard.', L('elle → levée, with -e.', 'elle → levée, thêm -e.')],
            ['Je ne me suis réveillé pas.', 'Je ne me suis pas réveillé.', L('pas comes right after être.', 'pas đứng ngay sau être.')]] },
        ]),
        mcq('w17d04-g-e1', 'grammar', 'reflexives', L('Ce matin, je … réveillé très tard.', 'Ce matin, je … réveillé très tard.'), ['me suis', 'm’ai', 'me'], 0, L('Reflexive + passé composé = être: je me suis réveillé.', 'Phản thân + passé composé = être: je me suis réveillé.')),
        text('w17d04-g-e2', 'grammar', 'reflexives', L('Complete with se lever (passé composé): Elle ___ à 6 h.', 'Hoàn thành với se lever (passé composé): Elle ___ à 6 h.'), ['s’est levée'], L('elle s’est levée — with the -e.', 'elle s’est levée — thêm -e.'), { frame: 'Elle ___ à 6 h.' }),
        mcq('w17d04-g-e3', 'grammar', 'reflexives', L('Tu … à quelle heure hier soir ?', 'Tu … à quelle heure hier soir ?'), ['t’es couché', 'tu es couché', 't’as couché'], 0, L('tu t’es couché.', 'tu t’es couché.')),
        text('w17d04-g-e4', 'grammar', 'reflexives', L('Complete with se tromper (passé composé): Nous ___ de métro !', 'Hoàn thành với se tromper (passé composé): Nous ___ de métro !'), ['nous sommes trompés', 'nous sommes trompées'], L('nous nous sommes trompés (or trompées).', 'nous nous sommes trompés (hoặc trompées).'), { frame: 'Nous ___ de métro !' }),
        mcq('w17d04-g-e5', 'grammar', 'reflexives', L('Linh et Léa … promenées au parc.', 'Linh et Léa … promenées au parc.'), ['sont se', 'se sont', 'ont'], 1, L('elles se sont promenées.', 'elles se sont promenées.')),
        text('w17d04-g-e6', 'grammar', 'reflexives', L('Make it negative: Je me suis dépêché. → Je ___ dépêché.', 'Chuyển sang phủ định: Je me suis dépêché. → Je ___ dépêché.'), ['ne me suis pas'], L('ne me suis pas dépêché.', 'ne me suis pas dépêché.'), { frame: 'Je ___ dépêché.' }),
        mcq('w17d04-g-e7', 'grammar', 'reflexives', L('Which question asks what happened?', 'Câu hỏi nào hỏi chuyện gì đã xảy ra?'), ['Qu’est-ce qui se passe ?', 'Qu’est-ce qui s’est passé ?', 'Qu’est-ce que tu fais ?'], 1, L('s’est passé: the passé composé of se passer.', 's’est passé: passé composé của se passer.')),
        order('w17d04-g-e8', 'grammar', 'reflexives', L('Put the words in order: “She did not wake up before 9.”', 'Sắp xếp các từ: “Cô ấy không tỉnh dậy trước 9 giờ.”'),
          ['Elle', 'ne', 's’est', 'pas', 'réveillée', 'avant', '9', 'h'], L('Elle ne s’est pas réveillée avant 9 h.', 'Elle ne s’est pas réveillée avant 9 h.'), ['réveillée', 'pas', 'Elle', '9', 's’est', 'avant', 'ne', 'h']),
      ],
    },
    {
      id: 'w17d04-read', type: 'reading', skill: 'reading', minutes: { 45: 6, 60: 8 }, outcomes: ['o-write-morning'],
      title: L('A model story: Minh’s Tuesday', 'Bài mẫu: thứ ba của Minh'),
      steps: [
        { id: 'w17d04-r-model', kind: 'reading', heading: L('Un mardi difficile', 'Un mardi difficile'), words: 99, origin: 'original',
          intro: L('For the class blog, Minh tells the story of last Tuesday — he has classes at the university on Tuesday mornings.', 'Trên blog của lớp, Minh kể chuyện thứ ba tuần trước — sáng thứ ba anh ấy có giờ học ở trường đại học.'),
          paras: [
            'Mardi dernier, mon réveil n’a pas sonné. Je me suis réveillé à 8 h 20 — le cours commence à 9 h !',
            'Je me suis douché en trois minutes et je me suis habillé très vite. Dans la cuisine, j’ai cassé une tasse. Je ne me suis pas calmé : je suis parti très vite… et je me suis trompé de bus !',
            'Dans ce bus, j’ai regardé ma montre : elle s’est arrêtée à 7 h 10. Quelle matinée !',
            'Je suis arrivé au cours à 9 h 40. Mais devine quoi : le professeur est arrivé à 9 h 45. Son réveil n’a pas sonné non plus !'],
          annotations: {} },
        mcq('w17d04-r-q1', 'reading', 'reflexives', L('Why did Minh wake up at 8:20?', 'Vì sao 8 giờ 20 Minh mới tỉnh dậy?'), ['His alarm didn’t ring', 'He went to bed at midnight', 'His watch stopped'], 0, L('mon réveil n’a pas sonné.', 'mon réveil n’a pas sonné.'), { optionsVi: ['Báo thức không reo', 'Anh ấy đi ngủ lúc nửa đêm', 'Đồng hồ đeo tay bị dừng'] }),
        mcq('w17d04-r-q2', 'reading', 'reflexives', L('What went wrong on the way?', 'Trên đường đi có chuyện gì trục trặc?'), ['He lost his bag', 'He took the wrong bus', 'He missed the tram'], 1, L('je me suis trompé de bus !', 'je me suis trompé de bus !'), { optionsVi: ['Anh ấy mất túi', 'Anh ấy lên nhầm xe buýt', 'Anh ấy lỡ tàu điện'] }),
        mcq('w17d04-r-q3', 'reading', 'narration', L('What is the funny ending?', 'Kết thúc hài hước là gì?'), ['There was no class', 'Minh was early', 'The teacher’s alarm didn’t ring either'], 2, L('Son réveil n’a pas sonné non plus !', 'Son réveil n’a pas sonné non plus !'), { optionsVi: ['Không có buổi học', 'Minh đến sớm', 'Báo thức của thầy giáo cũng không reo'] }),
      ],
    },
    {
      id: 'w17d04-write', type: 'production', skill: 'writing', minutes: { 45: 14, 60: 18 }, outcomes: ['o-write-morning'],
      title: L('Writing: a difficult (or perfect) morning', 'Viết: một buổi sáng vất vả (hoặc hoàn hảo)'),
      steps: [
        info('w17d04-w-plan', L('Plan your story', 'Lên dàn ý cho câu chuyện'), [
          { t: 'table', head: [L('Part', 'Phần'), L('Useful French', 'Tiếng Pháp hữu ích')], rows: [
            [L('The scene', 'Khung cảnh'), 'C’était lundi matin… Il pleuvait… J’étais fatigué(e)…'],
            [L('The morning, step by step', 'Buổi sáng, từng bước'), 'Je me suis réveillé(e)… je me suis douché(e)… je me suis habillé(e)…'],
            [L('The problem', 'Sự cố'), 'Je me suis trompé(e) de… / J’ai raté… / J’ai cassé…'],
            [L('The ending', 'Kết thúc'), 'Heureusement… / À la fin… / Je me suis calmé(e).']] },
        ]),
        { id: 'w17d04-w1', kind: 'write', skill: 'writing',
          prompt: L('Write the story of a difficult or a perfect morning (60–80 words), real or invented: the scene in the imparfait (week 16), then what happened, with at least three reflexive verbs in the passé composé.', 'Viết câu chuyện về một buổi sáng vất vả hoặc hoàn hảo (60–80 từ), có thật hoặc tự nghĩ: khung cảnh ở imparfait (tuần 16), rồi chuyện đã xảy ra, với ít nhất ba động từ phản thân ở passé composé.'),
          model: 'C’était un lundi et il faisait encore nuit. Je me suis réveillée en retard : mon téléphone était dans le salon ! Je me suis préparée en dix minutes et je ne me suis pas coiffée. Dans l’escalier, je suis presque tombée ! Je me suis calmée dans le bus. À la fin, je suis arrivée en avance : le cours commençait à 10 h, pas à 9 h ! Je me suis trompée d’heure.',
          hints: [{ re: "(?<![a-zà-ÿœ])(me suis|t['’]es|s['’]est|nous sommes|vous êtes|se sont) [a-zà-ÿœ]+", label: L('A reflexive in the passé composé.', 'Đã có phản thân ở passé composé.'), miss: L('Use je me suis levé(e), je me suis trompé(e)…', 'Dùng je me suis levé(e), je me suis trompé(e)…') },
            { re: '(?<![a-zà-ÿœ])(?!(mais|jamais|français|anglais|vrais|frais)(?![a-zà-ÿœ]))[a-zéèêâîôç]+(ais|ait|ions|iez|aient)(?![a-zà-ÿœ])', label: L('The scene in the imparfait.', 'Đã có khung cảnh ở imparfait.'), miss: L('Set the scene: c’était…, il faisait…', 'Dựng khung cảnh: c’était…, il faisait…') },
            { re: '(?<![a-zà-ÿœ])(en retard|en avance|heureusement|malheureusement)(?![a-zà-ÿœ])', label: L('en retard / en avance or an ending word.', 'Đã có en retard / en avance hoặc từ kết thúc.'), miss: L('Say how it ended: en retard ? en avance ? heureusement ?', 'Nói kết cục: en retard? en avance? heureusement?') }],
          checklist: [L('Reflexives in the past use être and agree: elle s’est levée.', 'Phản thân ở quá khứ dùng être và hòa hợp: elle s’est levée.'), L('Scene in the imparfait, events in the passé composé (week 16).', 'Khung cảnh ở imparfait, sự việc ở passé composé (tuần 16).'), L('60 to 80 words.', 'Từ 60 đến 80 từ.')] },
      ],
    },
    {
      id: 'w17d04-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 6, 60: 9 }, outcomes: ['o-reflexive-pc'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        mcq('w17d04-c1', 'grammar', 'reflexives', L('Hier, elles … couchées à minuit.', 'Hier, elles … couchées à minuit.'), ['se sont', 'sont se', 'se ont'], 0, L('elles se sont couchées.', 'elles se sont couchées.')),
        text('w17d04-c2', 'grammar', 'reflexives', L('Complete with s’arrêter (passé composé): Ma montre ___ à 7 h 10.', 'Hoàn thành với s’arrêter (passé composé): Ma montre ___ à 7 h 10.'), ['s’est arrêtée'], L('la montre → s’est arrêtée, with -e.', 'la montre → s’est arrêtée, thêm -e.'), { frame: 'Ma montre ___ à 7 h 10.' }),
        mcq('w17d04-c3', 'grammar', 'passe-compose-etre', L('Review from week 14: Minh … tombé dans l’escalier.', 'Ôn tuần 14: Minh … tombé dans l’escalier.'), ['a', 'est', 's’est'], 1, L('tomber takes être (not reflexive): il est tombé.', 'tomber đi với être (không phản thân): il est tombé.')),
      ],
    },
  ],
};

day.provenance.created = '2026-11-30';

day.provenance.created = '2026-11-30';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-11-30', by: 'Claude (AI acting as French teacher) + automated QA', notes: "rater and en avance were proposed as new but are from weeks 13-14; replaced with miroir and serviette. j'ai couru (untaught participle) removed from the model; the ending said je me suis trompée de jour although the mistake was the hour — corrected to d'heure. A table cell in English was being spell-checked as French; translated." };

require('./_culture')(day);
module.exports = day;
