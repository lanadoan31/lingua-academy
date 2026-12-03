// Week 23 · Day 3 — Reading: the relative où (place and time); Sofia’s hill, Hugo’s cinema. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-touriste', fr: 'touriste', pos: 'noun', gender: 'mf', article: 'le', plural: 'touristes', ipa: 'tu.ʁist', en: 'tourist (le touriste, la touriste)', vi: 'khách du lịch (le touriste, la touriste)',
    ex: { fr: 'En été, les touristes montent à Fourvière.', en: 'In summer, tourists go up to Fourvière.', vi: 'Mùa hè, khách du lịch lên đồi Fourvière.' }, note: L('un / une touriste.', 'un / une touriste.') },
  { id: 'v-guide', fr: 'guide', pos: 'noun', gender: 'm', article: 'le', plural: 'guides', ipa: 'ɡid', en: 'guide (person or book)', vi: 'hướng dẫn viên; sách hướng dẫn',
    ex: { fr: 'Le guide raconte l’histoire du quartier.', en: 'The guide tells the story of the neighbourhood.', vi: 'Hướng dẫn viên kể câu chuyện của khu phố.' }, note: null },
  { id: 'v-ile', fr: 'île', pos: 'noun', gender: 'f', article: 'l’', plural: 'îles', ipa: 'il', en: 'island', vi: 'hòn đảo',
    ex: { fr: 'C’est une île où il n’y a pas de voitures.', en: 'It’s an island where there are no cars.', vi: 'Đó là hòn đảo không có ô tô.' }, note: null },
  { id: 'v-riviere', fr: 'rivière', pos: 'noun', gender: 'f', article: 'la', plural: 'rivières', ipa: 'ʁi.vjɛʁ', en: 'river', vi: 'con sông',
    ex: { fr: 'La Saône est la rivière qui traverse Lyon.', en: 'The Saône is the river that crosses Lyon.', vi: 'Saône là con sông chảy qua Lyon.' }, note: L('A river that flows to the sea is un fleuve (week 18): le Rhône.', 'Sông lớn đổ ra biển là un fleuve (tuần 18): sông Rhône.') },
  { id: 'v-vue', fr: 'vue', pos: 'noun', gender: 'f', article: 'la', plural: 'vues', ipa: 'vy', en: 'view', vi: 'tầm nhìn, quang cảnh',
    ex: { fr: 'De la colline, la vue est très belle.', en: 'From the hill, the view is very beautiful.', vi: 'Từ ngọn đồi, quang cảnh rất đẹp.' }, note: L('From voir: une chambre avec vue.', 'Từ voir: une chambre avec vue (phòng có tầm nhìn đẹp).') },
  { id: 'v-seance', fr: 'séance', pos: 'noun', gender: 'f', article: 'la', plural: 'séances', ipa: 'se.ɑ̃s', en: 'showing, screening (cinema)', vi: 'suất chiếu',
    ex: { fr: 'La dernière séance commence à 22 h.', en: 'The last showing starts at 10 p.m.', vi: 'Suất chiếu cuối bắt đầu lúc 22 giờ.' }, note: null },
  { id: 'v-lieu', fr: 'lieu', pos: 'noun', gender: 'm', article: 'le', plural: 'lieux', ipa: 'ljø', en: 'place', vi: 'nơi chốn, địa điểm',
    ex: { fr: 'C’est un lieu que les touristes ne connaissent pas.', en: 'It’s a place tourists don’t know.', vi: 'Đó là nơi khách du lịch không biết.' }, note: L('Plural in -x: les lieux. A close cousin of l’endroit (week 18).', 'Số nhiều với -x: les lieux. Gần nghĩa với l’endroit (tuần 18).') },
  { id: 'v-habitant', fr: 'habitant / habitante', pos: 'noun', gender: 'm', article: 'l’', plural: 'habitants', ipa: 'a.bi.tɑ̃', en: 'inhabitant, local', vi: 'cư dân, người dân',
    ex: { fr: 'Les habitants du quartier se connaissent tous.', en: 'The locals of the neighbourhood all know each other.', vi: 'Cư dân trong khu phố đều quen biết nhau.' }, note: L('From habiter (week 3).', 'Từ habiter (tuần 3).') },
];

const day = {
  ...meta(23, 3, 'a2', L('The place where, the day when: où', 'Nơi mà, ngày mà: où')),
  prerequisites: ['fr-a2-w23-d02'],
  outcomes: [
    { id: 'o-ou-place', ...L('Describe places with où: le quartier où j’habite, la rue où il y a une boulangerie.', 'Miêu tả nơi chốn với où: le quartier où j’habite, la rue où il y a une boulangerie.') },
    { id: 'o-ou-time', ...L('Describe moments with où: le jour où je suis arrivé, le soir où il est venu.', 'Miêu tả thời điểm với où: le jour où je suis arrivé, le soir où il est venu.') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w23d03-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 6, 60: 8 }, outcomes: ['o-ou-place'],
      title: L('New words: places and views', 'Từ mới: nơi chốn và quang cảnh'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w23d03-v-match', 'vocabulary', 'relatives', L('Match each word with its meaning.', 'Nối mỗi từ với nghĩa của nó.'),
          [['le touriste', L('the tourist', 'khách du lịch')], ['l’île', L('the island', 'hòn đảo')], ['la rivière', L('the river', 'con sông')],
           ['la vue', L('the view', 'quang cảnh')], ['la séance', L('the showing (cinema)', 'suất chiếu')], ['l’habitant', L('the local', 'cư dân')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w23d03-v-e1', 'vocabulary', 'relatives', L('La Saône traverse Lyon : c’est une… (week 18 reminder!)', 'Saône chảy qua Lyon: đó là một… (gợi nhớ tuần 18!)'), ['rivière', 'île', 'vue'], 0, L('The Saône is a rivière; the Rhône, which flows to the sea, is a fleuve.', 'Saône là rivière; sông Rhône đổ ra biển là fleuve.')),
      ],
    },
    {
      id: 'w23d03-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 8, 60: 10 }, outcomes: ['o-ou-place', 'o-ou-time'],
      title: L('Grammar: où, for places and for days', 'Ngữ pháp: où, cho nơi chốn và ngày tháng'),
      grammarTopic: { id: 'g-ou-relative', level: 'a2', title: L('The relative pronoun où (place and time)', 'Đại từ quan hệ où (nơi chốn và thời gian)') },
      steps: [
        info('w23d03-g-i1', L('One word, two jobs', 'Một từ, hai nhiệm vụ'), [
          { t: 'table', head: [L('où after…', 'où sau…'), L('Meaning', 'Nghĩa'), L('Example', 'Ví dụ')], rows: [
            [L('a place', 'một nơi chốn'), L('where', 'nơi mà'), 'le quartier où j’habite · la rue où il y a un marché'],
            [L('a time word (jour, soir, moment, année…)', 'một từ chỉ thời gian (jour, soir, moment, année…)'), L('when', 'khi mà'), 'le jour où je suis arrivée · le soir où il est venu']] },
          { t: 'p', text: L('After a noun, French says où, never quand: le jour où je suis arrivé (not le jour quand). And don’t confuse où (where/when, with the accent) and ou (or, without it): Thé ou café ?', 'Sau danh từ, tiếng Pháp dùng où, không bao giờ dùng quand: le jour où je suis arrivé (không phải le jour quand). Và đừng nhầm où (nơi/khi, có dấu) với ou (hoặc, không dấu): Thé ou café ?') },
          { t: 'mistakes', rows: [
            ['le jour quand je suis arrivé', 'le jour où je suis arrivé', L('After a noun → où.', 'Sau danh từ → où.')],
            ['le quartier que je travaille', 'le quartier où je travaille', L('You work IN the neighbourhood (a place) → où.', 'Bạn làm việc TRONG khu phố (nơi chốn) → où.')],
            ['le café ou je travaille', 'le café où je travaille', L('où takes the accent; ou means “or”.', 'où có dấu huyền; ou nghĩa là “hoặc”.')]] },
        ]),
        mcq('w23d03-g-e1', 'grammar', 'relatives', L('La Croix-Rousse est le quartier … Sofia fait ses courses le samedi.', 'Croix-Rousse là khu phố … Sofia đi chợ vào thứ bảy.'), ['que', 'où', 'qui'], 1, L('She does her shopping IN the neighbourhood → où.', 'Cô ấy đi chợ TRONG khu phố → où.')),
        mcq('w23d03-g-e2', 'grammar', 'relatives', L('Je me souviens du jour … je suis arrivée à Lyon.', 'Tôi nhớ cái ngày … tôi đến Lyon.'), ['quand', 'que', 'où'], 2, L('After le jour → où, never quand.', 'Sau le jour → où, không bao giờ dùng quand.')),
        text('w23d03-g-e3', 'grammar', 'relatives', L('Complete: C’est le café ___ Karim travaille.', 'Hoàn thành: C’est le café ___ Karim travaille.'), ['où'], L('He works THERE → où (with the accent).', 'Anh ấy làm việc Ở ĐÓ → où (có dấu).'), { frame: 'C’est le café ___ Karim travaille.' }),
        mcq('w23d03-g-e4', 'grammar', 'relatives', L('C’est une ville … les touristes adorent.', 'Đó là thành phố … khách du lịch yêu thích.'), ['où', 'qui', 'que'], 2, L('les touristes (a subject) follows → que: they love IT.', 'Theo sau là les touristes (chủ ngữ) → que: họ yêu thích NÓ.')),
        text('w23d03-g-e5', 'grammar', 'relatives', L('Complete: Le matin est le moment ___ la ville est calme.', 'Hoàn thành: Le matin est le moment ___ la ville est calme.'), ['où'], L('A time word (le moment) → où.', 'Từ chỉ thời gian (le moment) → où.'), { frame: 'Le matin est le moment ___ la ville est calme.' }),
      ],
    },
    {
      id: 'w23d03-read', type: 'reading', skill: 'reading', minutes: { 45: 18, 60: 24 }, outcomes: ['o-ou-place', 'o-ou-time'],
      title: L('Reading: two favourite places', 'Đọc: hai nơi yêu thích'),
      steps: [
        { id: 'w23d03-r-text1', kind: 'reading', heading: L('Le quartier où j’habite (par Sofia)', 'Le quartier où j’habite (của Sofia)'), words: 111, origin: 'original',
          intro: L('This week on the class blog: “the place you love”. Sofia begins.', 'Tuần này trên blog của lớp: “nơi bạn yêu thích”. Sofia mở đầu.'),
          paras: [
            'J’habite à la Croix-Rousse, une colline qui regarde la ville. C’est un quartier où les rues montent et descendent toute la journée — ici, tout le monde a de bonnes jambes !',
            'Le samedi matin, je vais au marché où les habitants achètent leurs légumes. Tout près, il y a la Saône, la rivière où les habitants se promènent le dimanche. Et au coin de ma rue, il y a la boulangerie où Mei achète son pain — fermée le lundi, bien sûr.',
            'Je travaille la nuit, alors j’aime les lieux tranquilles. La Croix-Rousse est l’endroit que je préfère à Lyon : une très belle vue, et le calme du matin.'],
          annotations: {
            'a-regarder-ville': { fr: 'une colline qui regarde la ville', en: 'a hill that looks over the city', vi: 'ngọn đồi nhìn xuống thành phố', note: null } } },
        mcq('w23d03-r-q1', 'reading', 'relatives', L('« Un quartier où les rues montent et descendent » — why do locals have good legs?', '« Un quartier où les rues montent et descendent » — vì sao cư dân có đôi chân khỏe?'), ['The hill: streets go up and down', 'There is no metro', 'They all run'], 0, L('La Croix-Rousse is a hill.', 'Croix-Rousse là một ngọn đồi.'), { optionsVi: ['Ngọn đồi: đường phố lên xuống liên tục', 'Không có tàu điện ngầm', 'Họ đều chạy bộ'] }),
        mcq('w23d03-r-q2', 'reading', 'relatives', L('Where do the locals walk on Sundays?', 'Cư dân đi dạo ở đâu vào chủ nhật?'), ['At the market', 'In the bakery', 'Along the Saône'], 2, L('la rivière où les habitants se promènent le dimanche.', 'la rivière où les habitants se promènent le dimanche.'), { optionsVi: ['Ở chợ', 'Trong tiệm bánh', 'Dọc sông Saône'] }),
        mcq('w23d03-r-q3', 'reading', 'relatives', L('Why does Sofia love quiet places?', 'Vì sao Sofia thích những nơi yên tĩnh?'), ['She works at night', 'She is a tourist', 'She hates music'], 0, L('Je travaille la nuit, alors j’aime les lieux tranquilles.', 'Je travaille la nuit, alors j’aime les lieux tranquilles.'), { optionsVi: ['Cô ấy làm việc ban đêm', 'Cô ấy là khách du lịch', 'Cô ấy ghét âm nhạc'] }),
        mcq('w23d03-r-q4', 'reading', 'relatives', L('« La boulangerie où Mei achète son pain » — où refers to…', '« La boulangerie où Mei achète son pain » — où chỉ…'), ['a time', 'a place', 'a person'], 1, L('The bakery: she buys her bread THERE.', 'Tiệm bánh: cô ấy mua bánh mì Ở ĐÓ.'), { optionsVi: ['thời gian', 'nơi chốn', 'con người'] }),
        { id: 'w23d03-r-text2', kind: 'reading', heading: L('Le cinéma où je travaille (par Hugo)', 'Le cinéma où je travaille (của Hugo)'), words: 121, origin: 'original',
          intro: L('A guest post by Hugo — a place, and two evenings he will never forget.', 'Bài viết của khách mời Hugo — một nơi chốn, và hai buổi tối cậu ấy không bao giờ quên.'),
          paras: [
            'Le soir, je travaille dans un petit cinéma du centre-ville. C’est moi qui vends les billets — et parfois, c’est moi qui choisis la musique de l’entrée !',
            'J’aime la dernière séance, quand les clients sortent avec des étoiles dans les yeux. Je me souviens du soir où un acteur très célèbre est venu : il a attendu avec tout le monde et il a acheté un billet pour son propre film. Ce soir-là, je n’ai pas pu parler !',
            'Quand j’étais petit, il y avait un cinéma de quartier où j’allais avec mon grand-père, le samedi après-midi. Ce cinéma est fermé depuis longtemps. Mais le jour où j’ai trouvé ce travail, j’ai pensé à lui.'],
          annotations: {
            'a-cest-moi-qui': { fr: 'c’est moi qui…', en: 'I’m the one who…', vi: 'chính tôi là người…', note: L('c’est + person + qui puts the spotlight on them.', 'c’est + người + qui để nhấn mạnh người đó.') } } },
        mcq('w23d03-r-q5', 'reading', 'relatives', L('What is Hugo’s job at the cinema?', 'Công việc của Hugo ở rạp phim là gì?'), ['He chooses the films', 'He sells the tickets', 'He makes the coffee'], 1, L('C’est moi qui vends les billets.', 'C’est moi qui vends les billets.'), { optionsVi: ['Cậu ấy chọn phim', 'Cậu ấy bán vé', 'Cậu ấy pha cà phê'] }),
        mcq('w23d03-r-q6', 'reading', 'relatives', L('« Le soir où un acteur célèbre est venu » — what did the actor do?', '« Le soir où un acteur célèbre est venu » — diễn viên đã làm gì?'), ['He came in without paying', 'He bought a ticket for his own film', 'He chose the music'], 1, L('il a acheté un billet pour son propre film (the week-16 story).', 'il a acheté un billet pour son propre film (câu chuyện tuần 16).'), { optionsVi: ['Ông ấy vào không trả tiền', 'Ông ấy mua vé xem chính bộ phim của mình', 'Ông ấy chọn nhạc'] }),
        mcq('w23d03-r-q7', 'reading', 'relatives', L('The cinema where Hugo went as a child…', 'Rạp phim nơi Hugo đến hồi nhỏ…'), ['is closed now', 'is where he works now', 'is in Annecy'], 0, L('Ce cinéma est fermé depuis longtemps.', 'Ce cinéma est fermé depuis longtemps.'), { optionsVi: ['giờ đã đóng cửa', 'là nơi cậu ấy làm việc bây giờ', 'ở Annecy'] }),
        mcq('w23d03-r-q8', 'reading', 'relatives', L('« Le jour où j’ai trouvé ce travail » — où refers to…', '« Le jour où j’ai trouvé ce travail » — où chỉ…'), ['a place', 'a person', 'a time'], 2, L('After le jour, où means “when”.', 'Sau le jour, où nghĩa là “khi mà”.'), { optionsVi: ['nơi chốn', 'con người', 'thời gian'] }),
      ],
    },
    {
      id: 'w23d03-produce', type: 'production', skill: 'writing', minutes: { 45: 7, 60: 10 }, outcomes: ['o-ou-place', 'o-ou-time'],
      title: L('Writing: the place you love', 'Viết: nơi bạn yêu thích'),
      steps: [
        { id: 'w23d03-w1', kind: 'write', skill: 'writing',
          prompt: L('Your turn on the class blog (4–5 sentences): describe the place you love with one où (place), one où after a time word (le jour où…), and one qui or que.', 'Đến lượt bạn trên blog của lớp (4–5 câu): miêu tả nơi bạn yêu thích với một où (nơi chốn), một où sau từ chỉ thời gian (le jour où…), và một qui hoặc que.'),
          model: 'L’endroit que je préfère est un petit café près de chez moi. C’est un lieu où on peut lire pendant des heures, avec une table qui regarde la rue. Je me souviens du jour où je l’ai trouvé : il pleuvait, et je suis entrée pour attendre. Maintenant, je pense à ce café même le dimanche, quand il est fermé.',
          hints: [{ re: '(?<![a-zà-ÿœ])où [a-zà-ÿœ’ ]+', label: L('An où.', 'Đã có où.'), miss: L('A place with où: le quartier où j’habite…', 'Một nơi với où: le quartier où j’habite…') },
            { re: '(?<![a-zà-ÿœ])(jour|soir|matin|moment|année|saison) où(?![a-zà-ÿœ])', label: L('A time + où.', 'Đã có thời gian + où.'), miss: L('A moment: le jour où…, le soir où…', 'Một thời điểm: le jour où…, le soir où…') },
            { re: "(?<![a-zà-ÿœ])(qui |que |qu['’])[a-zà-ÿœ]+", label: L('A qui or que.', 'Đã có qui hoặc que.'), miss: L('Add a qui or a que: une table qui…, un plat que…', 'Thêm qui hoặc que: une table qui…, un plat que…') }],
          checklist: [L('où after places AND after time words (le jour où).', 'où sau nơi chốn VÀ sau từ chỉ thời gian (le jour où).'), L('Never le jour quand.', 'Không bao giờ dùng le jour quand.')] },
      ],
    },
    {
      id: 'w23d03-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 6, 60: 8 }, outcomes: ['o-ou-time'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        mcq('w23d03-c1', 'grammar', 'relatives', L('Hué est la ville … Minh est né.', 'Huế là thành phố … Minh sinh ra.'), ['que', 'qui', 'où'], 2, L('He was born THERE → où.', 'Cậu ấy sinh ra Ở ĐÓ → où.')),
        text('w23d03-c2', 'grammar', 'relatives', L('Complete: Je n’oublierai jamais le jour ___ j’ai parlé français pour la première fois.', 'Hoàn thành: Je n’oublierai jamais le jour ___ j’ai parlé français pour la première fois.'), ['où'], L('After le jour → où.', 'Sau le jour → où.'), { frame: 'Je n’oublierai jamais le jour ___ j’ai parlé français pour la première fois.' }),
        mcq('w23d03-c3', 'grammar', 'future', L('Review from week 22: Cet été, Bastien nous … le quartier de sa grand-mère. (montrer, futur simple)', 'Ôn tuần 22: Cet été, Bastien nous … le quartier de sa grand-mère. (montrer, futur simple)'), ['montre', 'montrera', 'a montré'], 1, L('This summer, still to come: il montrera.', 'Mùa hè này, còn ở phía trước: il montrera.')),
      ],
    },
  ],
};

day.provenance.created = '2026-11-30';

day.provenance.created = '2026-11-30';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-11-30', by: 'Claude (AI acting as French teacher) + automated QA', notes: "The model used y (B1, week 25+) inside a self-correction — rewritten as je pense à ce café. saison (untaught) replaced with le moment in a gap-fill. Sofia's text checked against her file: Croix-Rousse flat-share, Saturday market, night shifts, Mei's bakery closed on Mondays, la Saône as rivière — all consistent. Hugo's text reuses his week-13 job, week-15 grandfather cinema and week-16 actor anecdote faithfully." };

require('./_culture')(day);
module.exports = day;
