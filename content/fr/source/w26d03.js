// Week 26 · Day 3 — Reading: a full three-past narrative (Mei’s contest story) and the contest rules. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-allumer', fr: 'allumer', pos: 'verb', ipa: 'a.ly.me', en: 'to switch on, to light', vi: 'bật (đèn), thắp',
    ex: { fr: 'J’ai allumé la lumière du couloir.', en: 'I switched on the hallway light.', vi: 'Tôi bật đèn hành lang.' }, note: L('allumé(e) = on (you met it in week 26 day 1).', 'allumé(e) = đang bật (bạn đã gặp ở tuần 26 ngày 1).') },
  { id: 'v-eteindre', fr: 'éteindre', pos: 'verb', ipa: 'e.tɛ̃dʁ', en: 'to switch off', vi: 'tắt',
    ex: { fr: 'Qui a éteint la lumière ?', en: 'Who switched off the light?', vi: 'Ai đã tắt đèn?' }, note: L('Participle éteint: la lumière était éteinte.', 'Phân từ éteint: la lumière était éteinte.') },
  { id: 'v-couloir', fr: 'couloir', pos: 'noun', gender: 'm', article: 'le', plural: 'couloirs', ipa: 'ku.lwaʁ', en: 'corridor, hallway', vi: 'hành lang',
    ex: { fr: 'Le couloir était noir et silencieux.', en: 'The hallway was dark and silent.', vi: 'Hành lang tối om và im ắng.' }, note: L('silencieux / silencieuse — from le silence (day 1).', 'silencieux / silencieuse — từ le silence (ngày 1).') },
  { id: 'v-doucement', fr: 'doucement', pos: 'adverb', ipa: 'dus.mɑ̃', en: 'softly, gently', vi: 'nhẹ nhàng, khe khẽ',
    ex: { fr: 'J’ai ouvert la porte très doucement.', en: 'I opened the door very gently.', vi: 'Tôi mở cửa thật khẽ.' }, note: L('From doux / douce (week 25).', 'Từ doux / douce (tuần 25).') },
  { id: 'v-frapper', fr: 'frapper', pos: 'verb', ipa: 'fʁa.pe', en: 'to knock; to hit', vi: 'gõ (cửa); đánh',
    ex: { fr: 'On a frappé à la porte : trois petits coups.', en: 'There was a knock at the door: three little knocks.', vi: 'Có tiếng gõ cửa: ba tiếng gõ nhỏ.' }, note: L('un coup = a knock, a blow.', 'un coup = một tiếng gõ, một cú.') },
  { id: 'v-patte', fr: 'patte', pos: 'noun', gender: 'f', article: 'la', plural: 'pattes', ipa: 'pat', en: 'paw', vi: 'chân (động vật)',
    ex: { fr: 'Des petites pattes sur le piano…', en: 'Little paws on the piano…', vi: 'Những bàn chân nhỏ trên phím đàn…' }, note: L('à quatre pattes = on all fours (week 15).', 'à quatre pattes = bò bằng bốn chân (tuần 15).') },
  { id: 'v-jury', fr: 'jury', pos: 'noun', gender: 'm', article: 'le', plural: 'jurys', ipa: 'ʒy.ʁi', en: 'jury, judging panel', vi: 'ban giám khảo',
    ex: { fr: 'Le jury lira toutes les histoires.', en: 'The jury will read all the stories.', vi: 'Ban giám khảo sẽ đọc tất cả các câu chuyện.' }, note: null },
  { id: 'v-reglement', fr: 'règlement', pos: 'noun', gender: 'm', article: 'le', plural: 'règlements', ipa: 'ʁɛ.ɡlə.mɑ̃', en: 'rules, regulations', vi: 'thể lệ, quy định',
    ex: { fr: 'Lisez le règlement avant de participer.', en: 'Read the rules before taking part.', vi: 'Hãy đọc thể lệ trước khi tham gia.' }, note: L('From la règle — the rule.', 'Từ la règle — quy tắc.') },
];

const day = {
  ...meta(26, 3, 'b1', L('The midnight piano: reading a whole story', 'Tiếng dương cầm lúc nửa đêm: đọc một câu chuyện trọn vẹn')),
  prerequisites: ['fr-b1-w26-d02'],
  outcomes: [
    { id: 'o-read-narrative', ...L('Read a full narrative and track its three pasts: scene, events, backstory.', 'Đọc một truyện kể trọn vẹn và theo dõi ba thì quá khứ: khung cảnh, sự việc, tiền truyện.') },
    { id: 'o-read-rules', ...L('Read practical rules: deadlines, length, conditions.', 'Đọc thể lệ thực tế: hạn chót, độ dài, điều kiện.') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w26d03-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 6, 60: 8 }, outcomes: ['o-read-narrative'],
      title: L('New words: in the dark hallway', 'Từ mới: trong hành lang tối'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w26d03-v-match', 'vocabulary', 'narration', L('Match each word with its meaning.', 'Nối mỗi từ với nghĩa của nó.'),
          [['allumer', L('to switch on', 'bật')], ['éteindre', L('to switch off', 'tắt')], ['le couloir', L('the hallway', 'hành lang')],
           ['doucement', L('softly', 'khe khẽ')], ['frapper', L('to knock', 'gõ')], ['le jury', L('the jury', 'ban giám khảo')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w26d03-v-e1', 'vocabulary', 'narration', L('Le contraire d’allumer :', 'Trái nghĩa với allumer:'), ['éteindre', 'frapper', 'ouvrir'], 0, L('allumer ↔ éteindre.', 'allumer ↔ éteindre.')),
      ],
    },
    {
      id: 'w26d03-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 8, 60: 10 }, outcomes: ['o-read-narrative'],
      title: L('Grammar: reading the clocks in a story', 'Ngữ pháp: đọc những chiếc đồng hồ trong truyện'),
      grammarTopic: { id: 'g-narrative-reading', level: 'b1', title: L('Tracking tenses while reading', 'Theo dõi các thì khi đọc') },
      steps: [
        info('w26d03-g-i1', L('A reader’s map', 'Tấm bản đồ của người đọc'), [
          { t: 'p', text: L('In a good story the tenses are signposts. imparfait: you are looking at the scene. passé composé: something just moved. plus-que-parfait: the narrator opens a door to before. When you get lost in a long text, find the verbs — they tell you where in time you are.', 'Trong một truyện hay, các thì là biển chỉ đường. imparfait: bạn đang ngắm khung cảnh. passé composé: điều gì đó vừa chuyển động. plus-que-parfait: người kể mở cánh cửa về trước đó. Khi lạc trong một văn bản dài, hãy tìm động từ — chúng cho biết bạn đang ở đâu trong thời gian.') },
          { t: 'tip', text: L('déjà, la veille, avant are the pluperfect’s friends; soudain and tout à coup (week 16) announce a passé composé.', 'déjà, la veille, avant là bạn của plus-que-parfait; soudain và tout à coup (tuần 16) báo hiệu một passé composé.') },
        ]),
        mcq('w26d03-g-e1', 'grammar', 'narration', L('« Le couloir était silencieux » — where are you in the story?', '« Le couloir était silencieux » — bạn đang ở đâu trong truyện?'), ['Looking at the scene', 'An event just happened', 'In the backstory'], 0, L('imparfait → the scene.', 'imparfait → khung cảnh.'), { optionsVi: ['Đang ngắm khung cảnh', 'Một sự việc vừa xảy ra', 'Trong tiền truyện'] }),
        mcq('w26d03-g-e2', 'grammar', 'narration', L('« Soudain, le piano a joué trois notes » — soudain announces…', '« Soudain, le piano a joué trois notes » — soudain báo hiệu…'), ['an imparfait', 'a passé composé event', 'a pluperfect'], 1, L('soudain + event tense.', 'soudain + thì sự việc.'), { optionsVi: ['một imparfait', 'một sự việc ở passé composé', 'một plus-que-parfait'] }),
        text('w26d03-g-e3', 'grammar', 'narration', L('Complete with partir: Kenji ___ le matin même. (plus-que-parfait)', 'Hoàn thành với partir: Kenji ___ le matin même. (plus-que-parfait)'), ['était parti'], L('The backstory door: il était parti.', 'Cánh cửa tiền truyện: il était parti.'), { frame: 'Kenji ___ le matin même.' }),
        mcq('w26d03-g-e4', 'grammar', 'narration', L('La veille, elle … la fenêtre ouverte. (laisser)', 'La veille, elle … la fenêtre ouverte. (laisser)'), ['a laissé', 'laissait', 'avait laissé'], 2, L('la veille → the earlier past.', 'la veille → quá khứ xảy ra trước.')),
      ],
    },
    {
      id: 'w26d03-read', type: 'reading', skill: 'reading', minutes: { 45: 18, 60: 24 }, outcomes: ['o-read-narrative', 'o-read-rules'],
      title: L('Reading: the story and the rules', 'Đọc: câu chuyện và thể lệ'),
      steps: [
        { id: 'w26d03-r-text1', kind: 'reading', heading: L('Le piano de minuit (par Mei Chen) — histoire pour le concours', 'Le piano de minuit (của Mei Chen) — truyện dự thi'), words: 140, origin: 'original',
          intro: L('Mei entered the contest the day Linh sent her the poster. Here is her 150-word story — true, she promises.', 'Mei đã dự thi ngay hôm Linh gửi tấm áp phích. Đây là câu chuyện 150 từ của cô ấy — có thật, cô ấy hứa vậy.'),
          paras: [
            'Cette nuit-là, l’appartement était silencieux. Kenji était parti pour Paris le matin même, avec son sac et ses livres. Avant Kenji, personne ne {{jouait du piano|a-jouer-du}} chez nous — et ce soir-là, son piano dormait dans le salon, couvert et fermé.',
            'À minuit, trois notes ont traversé le couloir.',
            'Je me suis levée sans allumer la lumière. Les autres dormaient. La porte du salon était ouverte — pourtant, je l’avais fermée avant de me coucher. J’ai marché doucement, {{le cœur rapide|a-coeur}}.',
            'Au piano, il y avait… mon chat. Il marchait sur les touches, très sérieux, comme un petit {{musicien|a-musicien}} noir.',
            'Le matin, j’ai tout raconté à Kenji au téléphone. Il a ri : la veille, il avait ouvert le piano pour prendre une partition — et il avait oublié de le refermer.',
            'Depuis, mon chat a un nouveau nom : Mozart.'],
          annotations: {
            'a-couvert': { fr: 'couvert / couverte', en: 'covered', vi: 'được phủ kín', note: null },
            'a-jouer-du': { fr: 'jouer du piano', en: 'to play the piano', vi: 'chơi dương cầm', note: L('jouer de + an instrument; jouer à + a sport (week 13).', 'jouer de + nhạc cụ; jouer à + môn thể thao (tuần 13).') },
            'a-coeur': { fr: 'le cœur rapide', en: 'heart beating fast', vi: 'tim đập nhanh', note: null },
            'a-musicien': { fr: 'le musicien / la musicienne', en: 'the musician', vi: 'nhạc công', note: null },
            'a-touches': { fr: 'les touches', en: 'the keys (of a piano)', vi: 'các phím đàn', note: null },
            'a-partition': { fr: 'une partition', en: 'a music score', vi: 'bản nhạc', note: null },
            'a-refermer': { fr: 'refermer', en: 'to close again', vi: 'đóng lại', note: L('re- + fermer, like relire (week 24).', 're- + fermer, như relire (tuần 24).') } } },
        mcq('w26d03-r-q1', 'reading', 'narration', L('« Kenji était parti le matin même » — when, relative to the night?', '« Kenji était parti le matin même » — khi nào, so với đêm đó?'), ['Before the night of the story', 'During the night', 'The next day'], 0, L('The pluperfect opens the backstory.', 'Plus-que-parfait mở tiền truyện.'), { optionsVi: ['Trước đêm của câu chuyện', 'Trong đêm đó', 'Ngày hôm sau'] }),
        mcq('w26d03-r-q2', 'reading', 'narration', L('Why is the open door frightening?', 'Vì sao cánh cửa mở lại đáng sợ?'), ['Mei had closed it before going to bed', 'It was broken', 'Kenji never closes doors'], 0, L('je l’avais fermée avant de me coucher — pluperfect again.', 'je l’avais fermée avant de me coucher — lại là plus-que-parfait.'), { optionsVi: ['Mei đã đóng nó trước khi đi ngủ', 'Nó bị hỏng', 'Kenji không bao giờ đóng cửa'] }),
        mcq('w26d03-r-q3', 'reading', 'narration', L('Who was the midnight musician?', 'Nhạc công lúc nửa đêm là ai?'), ['Kenji, come back early', 'Mei’s cat on the keys', 'A neighbour'], 1, L('mon chat… comme un petit {{musicien|a-musicien}} noir.', 'mon chat… comme un petit {{musicien|a-musicien}} noir.'), { optionsVi: ['Kenji về sớm', 'Con mèo của Mei trên phím đàn', 'Một người hàng xóm'] }),
        mcq('w26d03-r-q4', 'reading', 'narration', L('What was the real explanation?', 'Lời giải thật sự là gì?'), ['The window was open', 'Kenji had opened the piano the day before and forgotten to close it', 'The cat opened the piano'], 1, L('la veille, il avait ouvert le piano… et il avait oublié de le refermer.', 'la veille, il avait ouvert le piano… et il avait oublié de le refermer.'), { optionsVi: ['Cửa sổ mở', 'Hôm trước Kenji mở đàn và quên đóng lại', 'Con mèo tự mở đàn'] }),
        mcq('w26d03-r-q5', 'reading', 'narration', L('The cat’s new name is…', 'Tên mới của con mèo là…'), ['Minuit', 'Mozart', 'Piano'], 1, L('Depuis, mon chat a un nouveau nom : Mozart.', 'Depuis, mon chat a un nouveau nom : Mozart.'), { optionsVi: ['Minuit', 'Mozart', 'Piano'] }),
        { id: 'w26d03-r-text2', kind: 'reading', heading: L('Concours « Histoires vraies » — le règlement', 'Cuộc thi « Histoires vraies » — thể lệ'), words: 90, origin: 'original',
          intro: L('The poster from the médiathèque — read the rules before you enter.', 'Tấm áp phích của thư viện — hãy đọc thể lệ trước khi dự thi.'),
          paras: [
            'La médiathèque du quartier organise son concours de printemps : « Histoires vraies ».',
            'Le règlement en quatre points :',
            '1. Une histoire vraie, en français, de 150 mots au maximum.',
            '2. Le concours est ouvert à tous les habitants du quartier, et à tous les étudiants en français.',
            '3. Envoyez votre texte avant le samedi 15 mai, par e-mail ou à l’accueil de la médiathèque.',
            '4. Le jury donnera les résultats le samedi 5 juin. Les trois meilleures histoires seront lues à la fête de la musique, le 21 juin.',
            'Une question ? Posez-la à l’accueil — nous adorons les histoires.'],
          annotations: {
            'a-au-maximum': { fr: 'au maximum', en: 'at most', vi: 'tối đa', note: null } } },
        mcq('w26d03-r-q6', 'reading', 'narration', L('What is the deadline?', 'Hạn chót là khi nào?'), ['Saturday 15 May', 'Saturday 5 June', '21 June'], 0, L('avant le samedi 15 mai.', 'avant le samedi 15 mai.'), { optionsVi: ['Thứ bảy 15 tháng năm', 'Thứ bảy 5 tháng sáu', '21 tháng sáu'] }),
        mcq('w26d03-r-q7', 'reading', 'narration', L('Who may enter?', 'Ai được dự thi?'), ['Only library members', 'Locals and all French learners', 'Children only'], 1, L('ouvert à tous les habitants… et à tous les étudiants en français.', 'ouvert à tous les habitants… et à tous les étudiants en français.'), { optionsVi: ['Chỉ thành viên thư viện', 'Cư dân và mọi người học tiếng Pháp', 'Chỉ trẻ em'] }),
        mcq('w26d03-r-q8', 'reading', 'narration', L('What happens on 21 June?', 'Ngày 21 tháng sáu có gì?'), ['The deadline', 'The jury meets', 'The three best stories are read at the music festival'], 2, L('lues à la fête de la musique, le 21 juin.', 'lues à la fête de la musique, le 21 juin.'), { optionsVi: ['Hạn chót', 'Ban giám khảo họp', 'Ba truyện hay nhất được đọc tại lễ hội âm nhạc'] }),
      ],
    },
    {
      id: 'w26d03-produce', type: 'production', skill: 'writing', minutes: { 45: 7, 60: 10 }, outcomes: ['o-read-narrative'],
      title: L('Writing: open your own backstory', 'Viết: mở tiền truyện của chính bạn'),
      steps: [
        { id: 'w26d03-w1', kind: 'write', skill: 'writing',
          prompt: L('Write the OPENING of your contest story (4–5 sentences): the scene in the imparfait, one backstory door in the plus-que-parfait, and the first event in the passé composé. (You will finish the story tomorrow.)', 'Viết PHẦN MỞ ĐẦU truyện dự thi của bạn (4–5 câu): khung cảnh ở imparfait, một cánh cửa tiền truyện ở plus-que-parfait, và sự việc đầu tiên ở passé composé. (Ngày mai bạn sẽ viết nốt.)'),
          model: 'C’était un dimanche de janvier, et la maison sentait le café. La veille, nous avions fêté l’anniversaire de ma mère, et personne ne s’était couché avant minuit. Tout le monde dormait encore. Soudain, on a frappé à la porte — trois petits coups, très doucement.',
          hints: [{ re: "(?<![a-zà-ÿœ])(était|étaient|avait|avaient|faisait|dormait|sentait)(?![a-zà-ÿœ])", label: L('A scene in the imparfait.', 'Đã có khung cảnh ở imparfait.'), miss: L('Paint the scene: c’était…, il faisait…', 'Vẽ khung cảnh: c’était…, il faisait…') },
            { re: "(?<![a-zà-ÿœ])(avais|avait|avions|aviez|avaient) [a-zéèêâîôç]+(é|u|i|t|s)(?![a-zà-ÿœ])|(?<![a-zà-ÿœ])(étais|était|étions|étiez|étaient) [a-zà-ÿœ]+(é|ée|és|ées)(?![a-zà-ÿœ])|(?<![a-zà-ÿœ])s['’]était [a-zà-ÿœ]+", label: L('A backstory in the plus-que-parfait.', 'Đã có tiền truyện ở plus-que-parfait.'), miss: L('Open the backstory door: la veille, nous avions…', 'Mở cánh cửa tiền truyện: la veille, nous avions…') },
            { re: '(?<![a-zà-ÿœ])(soudain|tout à coup)(?![a-zà-ÿœ])', label: L('A soudain.', 'Đã có soudain.'), miss: L('Launch the first event: soudain, …', 'Khởi động sự việc đầu tiên: soudain, …') }],
          checklist: [L('Scene (imparfait) → backstory (plus-que-parfait) → first event (passé composé).', 'Khung cảnh (imparfait) → tiền truyện (plus-que-parfait) → sự việc đầu (passé composé).'), L('A true story — the contest rules say so!', 'Chuyện có thật — thể lệ cuộc thi yêu cầu vậy!')] },
      ],
    },
    {
      id: 'w26d03-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 6, 60: 8 }, outcomes: ['o-read-rules'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        mcq('w26d03-c1', 'grammar', 'narration', L('Pourquoi la porte du salon était-elle ouverte ? Parce que Mei…', 'Vì sao cửa phòng khách mở? Vì Mei…'), ['l’avait fermée — c’est le mystère !', 'l’avait ouverte', 'l’a cassée'], 0, L('She HAD closed it — that is why it was strange.', 'Cô ấy ĐÃ đóng nó — vì thế mới kỳ lạ.')),
        text('w26d03-c2', 'grammar', 'narration', L('Complete with éteindre: À minuit, nous ___ toutes les lumières. (plus-que-parfait)', 'Hoàn thành với éteindre: À minuit, nous ___ toutes les lumières. (plus-que-parfait)'), ['avions éteint'], L('nous avions éteint — before the three notes.', 'nous avions éteint — trước ba nốt nhạc.'), { frame: 'À minuit, nous ___ toutes les lumières.' }),
        mcq('w26d03-c3', 'grammar', 'relatives', L('Review from week 23: La médiathèque est le lieu … Mei a trouvé ses deux histoires de chat !', 'Ôn tuần 23: Thư viện là nơi … Mei tìm thấy cả hai câu chuyện về mèo!'), ['que', 'où', 'qui'], 1, L('She found them THERE → où.', 'Cô ấy tìm thấy Ở ĐÓ → où.')),
      ],
    },
  ],
};

day.provenance.created = '2026-12-01';

day.provenance.created = '2026-12-01';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-12-01', by: 'Claude (AI acting as French teacher) + automated QA', notes: "Real French error caught: jouait de piano → jouait du piano (annotated — jouer de + instrument vs jouer à). cœur, musicien, avancer, colocataires handled by annotation or replacement. Mei's story reuses her canon (Kenji's piano through the wall, the cat under the bed, the week-13 workshop); the cat is now named Mozart. Contest rules canon: deadline 15 May, results 5 June, reading 21 June (fête de la musique)." };

require('./_culture')(day);
module.exports = day;
