// Week 17 · Day 3 — Reading: French mornings, Sofia’s upside-down day, Moka’s routine. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-sendormir', fr: 's’endormir', pos: 'verb', ipa: 'sɑ̃.dɔʁ.miʁ', en: 'to fall asleep', vi: 'ngủ thiếp đi',
    ex: { fr: 'Je m’endors devant la télévision.', en: 'I fall asleep in front of the TV.', vi: 'Tôi ngủ thiếp đi trước ti vi.' }, note: L('Conjugates like dormir (week 13): je m’endors, nous nous endormons.', 'Chia như dormir (tuần 13): je m’endors, nous nous endormons.') },
  { id: 'v-soccuper', fr: 's’occuper de', pos: 'verb', ipa: 'sɔ.ky.pe də', en: 'to take care of, to look after', vi: 'chăm sóc, lo cho',
    ex: { fr: 'La nuit, Sofia s’occupe des patients.', en: 'At night Sofia looks after the patients.', vi: 'Ban đêm, Sofia chăm sóc bệnh nhân.' }, note: L('s’occuper de + someone: je m’occupe de mon frère.', 's’occuper de + ai đó: je m’occupe de mon frère.') },
  { id: 'v-patient', fr: 'patient / patiente', pos: 'noun', gender: 'm', article: 'le', plural: 'patients', ipa: 'pa.sjɑ̃', en: 'patient', vi: 'bệnh nhân',
    ex: { fr: 'Les patients dorment ; l’hôpital est calme.', en: 'The patients are sleeping; the hospital is quiet.', vi: 'Bệnh nhân đang ngủ; bệnh viện yên tĩnh.' }, note: L('A woman: une patiente [pa.sjɑ̃t].', 'Phụ nữ: une patiente [pa.sjɑ̃t].') },
  { id: 'v-sondage', fr: 'sondage', pos: 'noun', gender: 'm', article: 'le', plural: 'sondages', ipa: 'sɔ̃.daʒ', en: 'survey, poll', vi: 'cuộc khảo sát',
    ex: { fr: 'Un sondage sur les matins des Français.', en: 'A survey about French people’s mornings.', vi: 'Một cuộc khảo sát về buổi sáng của người Pháp.' }, note: null },
  { id: 'v-presque', fr: 'presque', pos: 'adverb', ipa: 'pʁɛsk', en: 'almost, nearly', vi: 'gần như, suýt',
    ex: { fr: 'Dans le métro, je m’endors presque !', en: 'On the metro I almost fall asleep!', vi: 'Trên tàu điện ngầm, tôi suýt ngủ thiếp đi!' }, note: null },
  { id: 'v-vers', fr: 'vers', pos: 'preposition', ipa: 'vɛʁ', en: 'at around (a time); towards', vi: 'khoảng (giờ); về phía',
    ex: { fr: 'Les enfants se couchent vers 21 h.', en: 'Children go to bed at around 9 p.m.', vi: 'Trẻ em đi ngủ khoảng 21 giờ.' }, note: L('You saw vers 8 h in the metro story (week 16).', 'Bạn đã gặp vers 8 h trong câu chuyện tàu điện ngầm (tuần 16).') },
  { id: 'v-sieste', fr: 'sieste', pos: 'noun', gender: 'f', article: 'la', plural: 'siestes', ipa: 'sjɛst', en: 'nap', vi: 'giấc ngủ trưa',
    ex: { fr: 'Moka fait la sieste de 9 h à 16 h !', en: 'Moka naps from 9 a.m. to 4 p.m.!', vi: 'Moka ngủ trưa từ 9 giờ đến 16 giờ!' }, note: L('faire la sieste = to have a nap.', 'faire la sieste = ngủ trưa.') },
  { id: 'v-sarreter', fr: 's’arrêter', pos: 'verb', ipa: 'sa.ʁɛ.te', en: 'to stop', vi: 'dừng lại',
    ex: { fr: 'Le bus s’arrête devant l’hôpital.', en: 'The bus stops in front of the hospital.', vi: 'Xe buýt dừng trước bệnh viện.' }, note: null },
];

const day = {
  ...meta(17, 3, 'a2', L('Days upside down: reading routines', 'Những ngày đảo ngược: đọc về nếp sinh hoạt')),
  prerequisites: ['fr-a2-w17-d02'],
  outcomes: [
    { id: 'o-read-routines', ...L('Follow written texts about daily routines, including reflexive verbs about other people (il se lave, elle s’occupe de…).', 'Hiểu các bài viết về nếp sinh hoạt hằng ngày, kể cả động từ phản thân nói về người khác (il se lave, elle s’occupe de…).') },
    { id: 'o-read-survey', ...L('Read simple survey results (trois Français sur dix…).', 'Đọc kết quả khảo sát đơn giản (trois Français sur dix…).') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w17d03-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 6, 60: 8 }, outcomes: ['o-read-routines'],
      title: L('New words: day and night', 'Từ mới: ngày và đêm'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w17d03-v-match', 'vocabulary', 'routine', L('Match each word with its meaning.', 'Nối mỗi từ với nghĩa của nó.'),
          [['s’endormir', L('to fall asleep', 'ngủ thiếp đi')], ['s’occuper de', L('to look after', 'chăm sóc')], ['le sondage', L('the survey', 'cuộc khảo sát')],
           ['presque', L('almost', 'gần như')], ['la sieste', L('the nap', 'giấc ngủ trưa')], ['s’arrêter', L('to stop', 'dừng lại')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w17d03-v-e1', 'vocabulary', 'routine', L('s’endormir ou se coucher ? « Je … à 23 h, mais je … seulement à minuit ! »', 's’endormir hay se coucher? « Je … à 23 h, mais je … seulement à minuit ! »'), ['me couche / m’endors', 'm’endors / me couche'], 0, L('First into bed (se coucher), then asleep (s’endormir).', 'Lên giường trước (se coucher), rồi mới ngủ thiếp đi (s’endormir).')),
      ],
    },
    {
      id: 'w17d03-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 8, 60: 10 }, outcomes: ['o-read-routines'],
      title: L('Grammar: spotting se in a text', 'Ngữ pháp: nhận ra se trong bài đọc'),
      grammarTopic: { id: 'g-reflexives-reading', level: 'a2', title: L('Reflexive verbs about other people; s’occuper de', 'Động từ phản thân nói về người khác; s’occuper de') },
      steps: [
        info('w17d03-g-i1', L('He washes — himself or the cat?', 'Anh ấy rửa — chính mình hay con mèo?'), [
          { t: 'p', text: L('In a text about someone else, look for se / s’ before the verb: Paul lave Moka = Paul washes Moka. Moka se lave = Moka washes himself. Elle réveille les enfants = she wakes the children. Elle se réveille = she wakes up.', 'Trong bài viết về người khác, hãy tìm se / s’ trước động từ: Paul lave Moka = Paul tắm cho Moka. Moka se lave = Moka tự liếm rửa. Elle réveille les enfants = cô ấy đánh thức bọn trẻ. Elle se réveille = cô ấy thức dậy.') },
          { t: 'p', text: L('Some reflexive verbs add de: s’occuper de (to look after). The de contracts as in week 9: elle s’occupe des patients, il s’occupe du chat.', 'Một số động từ phản thân đi kèm de: s’occuper de (chăm sóc). de rút gọn như ở tuần 9: elle s’occupe des patients, il s’occupe du chat.') },
          { t: 'tip', text: L('Survey language: trois Français sur dix = three French people out of ten; presque tous = almost all.', 'Ngôn ngữ khảo sát: trois Français sur dix = ba trên mười người Pháp; presque tous = gần như tất cả.') },
        ]),
        mcq('w17d03-g-e1', 'grammar', 'reflexives', L('Which sentence means “Léa wakes up at 7”?', 'Câu nào nghĩa là “Léa thức dậy lúc 7 giờ”?'), ['Léa réveille à 7 h.', 'Léa se réveille à 7 h.', 'Léa réveille Max à 7 h.'], 1, L('se réveiller = to wake (yourself) up.', 'se réveiller = tự thức dậy.')),
        text('w17d03-g-e2', 'grammar', 'reflexives', L('Complete with s’occuper de: Sofia ___ patients la nuit.', 'Hoàn thành với s’occuper de: Sofia ___ patients la nuit.'), ['s’occupe des'], L('de + les → des: elle s’occupe des patients.', 'de + les → des: elle s’occupe des patients.'), { frame: 'Sofia ___ patients la nuit.' }),
        mcq('w17d03-g-e3', 'grammar', 'reflexives', L('« Trois Français sur dix » means…', '« Trois Français sur dix » nghĩa là…'), ['3% of French people', '3 out of 10 French people', '13 French people'], 1, L('sur dix = out of ten.', 'sur dix = trên mười.'), { optionsVi: ['3% người Pháp', '3 trên 10 người Pháp', '13 người Pháp'] }),
        text('w17d03-g-e4', 'grammar', 'reflexives', L('Complete with s’arrêter: Le métro ___ à Croix-Rousse.', 'Hoàn thành với s’arrêter: Le métro ___ à Croix-Rousse.'), ['s’arrête'], L('il s’arrête.', 'il s’arrête.'), { frame: 'Le métro ___ à Croix-Rousse.' }),
      ],
    },
    {
      id: 'w17d03-read', type: 'reading', skill: 'reading', minutes: { 45: 18, 60: 24 }, outcomes: ['o-read-routines', 'o-read-survey'],
      title: L('Reading: three routines', 'Đọc: ba nếp sinh hoạt'),
      steps: [
        { id: 'w17d03-r-text1', kind: 'reading', heading: L('Les matins des Français', 'Les matins des Français'), words: 94, origin: 'original',
          intro: L('A short magazine item about a (fictional) survey.', 'Một mẩu báo ngắn về một cuộc khảo sát (hư cấu).'),
          paras: [
            'Un sondage du magazine Bonjour Matin pose la question : qu’est-ce que les Français font entre le réveil et le travail ?',
            'En semaine, trois Français sur dix se lèvent avant 6 h 30. Presque tous se douchent le matin, et un sur deux écoute la radio pendant le petit-déjeuner.',
            'Les enfants se couchent vers 21 h, mais un adulte sur trois se couche après minuit — et le matin, il se dépêche !',
            'Et le week-end ? Beaucoup de Français ne se lèvent pas avant 9 h. La sieste du dimanche reste une tradition : presque un Français sur deux la fait.'],
          annotations: {} },
        mcq('w17d03-r-q1', 'reading', 'routine', L('How many French people get up before 6:30 on weekdays?', 'Bao nhiêu người Pháp dậy trước 6 giờ 30 vào ngày thường?'), ['Three out of ten', 'One out of two', 'Almost all'], 0, L('trois Français sur dix se lèvent avant 6 h 30.', 'trois Français sur dix se lèvent avant 6 h 30.'), { optionsVi: ['Ba trên mười', 'Một trên hai', 'Gần như tất cả'] }),
        mcq('w17d03-r-q2', 'reading', 'routine', L('What do almost all French people do in the morning?', 'Gần như tất cả người Pháp làm gì vào buổi sáng?'), ['They listen to the radio', 'They take a shower', 'They have a nap'], 1, L('Presque tous se douchent le matin.', 'Presque tous se douchent le matin.'), { optionsVi: ['Nghe đài', 'Tắm vòi sen', 'Ngủ trưa'] }),
        mcq('w17d03-r-q3', 'reading', 'routine', L('What Sunday tradition does the survey mention?', 'Khảo sát nhắc đến truyền thống chủ nhật nào?'), ['The market', 'The nap', 'The cinema'], 1, L('La sieste du dimanche reste une tradition.', 'La sieste du dimanche reste une tradition.'), { optionsVi: ['Đi chợ', 'Ngủ trưa', 'Xem phim'] }),
        { id: 'w17d03-r-text2', kind: 'reading', heading: L('Une journée à l’envers (Sofia, class blog)', 'Une journée à l’envers (Sofia, blog của lớp)'), words: 107, origin: 'original',
          intro: L('For the class blog, Sofia describes a night-shift day.', 'Trên blog của lớp, Sofia miêu tả một ngày làm ca đêm.'),
          paras: [
            'Ma journée commence le soir ! Les jours d’hôpital, je me lève à 15 h et je me prépare {{tranquillement|a-tranquillement}}. À 19 h, je mange avec mes {{colocataires|a-coloc}} : c’est mon « petit-déjeuner » !',
            'À 20 h 30, je prends le métro, et je commence à 21 h. La nuit, je m’occupe des patients. Vers 4 h du matin, l’hôpital est très calme ; les patients s’endorment et moi, je bois un café.',
            'Je finis à 7 h. Dans le métro, je m’endors presque ! À 8 h, je me couche — quand mes colocataires se lèvent.',
            'La sieste ? Non merci : je dors très bien le jour. Mais le dimanche, je fais comme tout le monde !'],
          annotations: {
            'a-tranquillement': { fr: 'tranquillement', en: 'calmly, without hurrying', vi: 'thong thả', note: null },
            'a-coloc': { fr: 'un / une colocataire', en: 'a flatmate', vi: 'bạn cùng nhà', note: null } } },
        mcq('w17d03-r-q4', 'reading', 'routine', L('When does Sofia get up on hospital days?', 'Những ngày làm bệnh viện, Sofia dậy lúc nào?'), ['At 7 a.m.', 'At 3 p.m.', 'At 8 p.m.'], 1, L('je me lève à 15 h.', 'je me lève à 15 h.'), { optionsVi: ['7 giờ sáng', '15 giờ', '20 giờ'] }),
        mcq('w17d03-r-q5', 'reading', 'routine', L('What happens at around 4 a.m.?', 'Khoảng 4 giờ sáng có gì?'), ['The hospital is very quiet', 'Sofia goes home', 'The patients wake up'], 0, L('Vers 4 h du matin, l’hôpital est très calme.', 'Vers 4 h du matin, l’hôpital est très calme.'), { optionsVi: ['Bệnh viện rất yên tĩnh', 'Sofia về nhà', 'Bệnh nhân thức dậy'] }),
        mcq('w17d03-r-q6', 'reading', 'reflexives', L('« je m’endors presque » — what almost happens on the metro?', '« je m’endors presque » — điều gì suýt xảy ra trên tàu điện ngầm?'), ['She almost falls asleep', 'She almost misses her stop', 'She almost loses her bag'], 0, L('s’endormir = to fall asleep; presque = almost.', 's’endormir = ngủ thiếp đi; presque = suýt.'), { optionsVi: ['Cô ấy suýt ngủ thiếp đi', 'Cô ấy suýt lỡ bến', 'Cô ấy suýt mất túi'] }),
        { id: 'w17d03-r-text3', kind: 'reading', heading: L('La journée de Moka', 'La journée de Moka'), words: 61, origin: 'original',
          intro: L('Paul’s contribution to the flat-share notice board.', 'Bài góp của Paul cho bảng tin của căn hộ chung.'),
          paras: [
            'Moka se réveille à 6 h — et il réveille Paul ! Il mange, puis il se lave pendant une heure : c’est un chat très sérieux.',
            'De 9 h à 16 h, la grande sieste. Le soir, il regarde la rue par la fenêtre et il joue avec Mei.',
            'La nuit, il dort sur le lit de Paul. Il ne se dépêche jamais. Quelle vie !'],
          annotations: {} },
        mcq('w17d03-r-q7', 'reading', 'reflexives', L('« il réveille Paul » (no se) means…', '« il réveille Paul » (không có se) nghĩa là…'), ['Moka wakes up', 'Moka wakes Paul up', 'Paul wakes up'], 1, L('No se: the action goes to Paul.', 'Không có se: hành động hướng đến Paul.'), { optionsVi: ['Moka thức dậy', 'Moka đánh thức Paul', 'Paul tự thức dậy'] }),
        mcq('w17d03-r-q8', 'reading', 'routine', L('What does Moka do from 9 to 4?', 'Moka làm gì từ 9 đến 16 giờ?'), ['He watches the street', 'He plays with Mei', 'He has his big nap'], 2, L('De 9 h à 16 h, la grande sieste.', 'De 9 h à 16 h, la grande sieste.'), { optionsVi: ['Nhìn ra đường', 'Chơi với Mei', 'Ngủ giấc dài'] }),
      ],
    },
    {
      id: 'w17d03-produce', type: 'production', skill: 'writing', minutes: { 45: 7, 60: 10 }, outcomes: ['o-read-routines'],
      title: L('Writing: someone else’s day', 'Viết: một ngày của người khác'),
      steps: [
        { id: 'w17d03-w1', kind: 'write', skill: 'writing',
          prompt: L('Write 3 or 4 sentences about the day of someone (or some animal) you know: when they get up, one thing they do, when they go to bed. Third person: il / elle se…', 'Viết 3 hoặc 4 câu về một ngày của một người (hoặc con vật) bạn biết: họ dậy lúc nào, một việc họ làm, họ đi ngủ lúc nào. Ngôi thứ ba: il / elle se…'),
          model: 'Ma mère se réveille vers 5 h 30 ! Elle se prépare, puis elle s’occupe du jardin avant le travail. Le soir, elle se couche tôt, vers 22 h. Le dimanche, elle fait la sieste après le déjeuner.',
          hints: [{ re: "(?<![a-zà-ÿœ])(il|elle|on) (se|s['’])[a-zéèêâîôç]+|(?<![a-zà-ÿœ])se [a-zéèêâîôç]+|(?<![a-zà-ÿœ])s['’][a-zéèêâîôç]+", label: L('A third-person reflexive.', 'Đã có phản thân ngôi thứ ba.'), miss: L('Use il / elle se lève, s’occupe de…', 'Dùng il / elle se lève, s’occupe de…') },
            { re: '[0-9]+ h( [0-9]+)?', label: L('A time.', 'Đã có mốc giờ.'), miss: L('Add a time: vers 7 h…', 'Thêm mốc giờ: vers 7 h…') }],
          checklist: [L('Third person: il / elle se couche (not me).', 'Ngôi thứ ba: il / elle se couche (không phải me).'), L('vers + a time = at around.', 'vers + giờ = khoảng.')] },
      ],
    },
    {
      id: 'w17d03-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 6, 60: 8 }, outcomes: ['o-read-routines'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        mcq('w17d03-c1', 'grammar', 'reflexives', L('Les patients … vers 4 h du matin.', 'Les patients … vers 4 h du matin.'), ['s’endort', 'se dorment', 's’endorment'], 2, L('ils s’endorment (s’endormir).', 'ils s’endorment (s’endormir).')),
        text('w17d03-c2', 'vocabulary', 'routine', L('Complete: Après le déjeuner du dimanche, mon père fait la ___.', 'Hoàn thành: Après le déjeuner du dimanche, mon père fait la ___.'), ['sieste'], L('faire la sieste = to have a nap.', 'faire la sieste = ngủ trưa.'), { frame: 'Après le déjeuner du dimanche, mon père fait la ___.' }),
        mcq('w17d03-c3', 'grammar', 'pc-imparfait', L('Review from week 16: L’hôpital … calme quand Sofia a fini.', 'Ôn tuần 16: L’hôpital … calme quand Sofia a fini.'), ['a été', 'était', 'est'], 1, L('Description: l’hôpital était calme.', 'Miêu tả: l’hôpital était calme.')),
      ],
    },
  ],
};

day.provenance.created = '2026-11-30';

day.provenance.created = '2026-11-30';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-11-30', by: 'Claude (AI acting as French teacher) + automated QA', notes: "je vis (vivre, untaught) replaced with je fais comme tout le monde. The survey is clearly framed as fictional; the sur dix language is taught before it is used. Moka as Paul's cat and the Croix-Rousse metro stop verified." };

require('./_culture')(day);
module.exports = day;
