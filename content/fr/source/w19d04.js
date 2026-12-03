// Week 19 · Day 4 — Grammar and writing: planning the stay; visiter vs rendre visite; dans + time. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-visiter', fr: 'visiter', pos: 'verb', ipa: 'vi.zi.te', en: 'to visit (a place)', vi: 'tham quan (một nơi)',
    ex: { fr: 'Samedi, nous visitons le musée du Louvre.', en: 'On Saturday we’re visiting the Louvre.', vi: 'Thứ bảy, chúng tôi tham quan bảo tàng Louvre.' }, note: L('Places only! For people, see rendre visite à.', 'Chỉ dùng cho nơi chốn! Với người, xem rendre visite à.') },
  { id: 'v-rendrevisite', fr: 'rendre visite à', pos: 'phrase', ipa: 'ʁɑ̃dʁ vi.zit a', en: 'to visit (a person)', vi: 'đến thăm (một người)',
    ex: { fr: 'Linh rend visite à sa cousine Thu.', en: 'Linh is visiting her cousin Thu.', vi: 'Linh đến thăm chị họ Thu.' }, note: L('rendre conjugates like attendre: je rends, elle rend.', 'rendre chia như attendre: je rends, elle rend.') },
  { id: 'v-fairesavalise', fr: 'faire sa valise', pos: 'phrase', ipa: 'fɛʁ sa va.liz', en: 'to pack (one’s suitcase)', vi: 'xếp va li, soạn đồ',
    ex: { fr: 'Je fais ma valise vendredi soir.', en: 'I’m packing on Friday evening.', vi: 'Tối thứ sáu tôi xếp va li.' }, note: L('sa changes with the person: je fais ma valise.', 'sa thay đổi theo ngôi: je fais ma valise.') },
  { id: 'v-emporter', fr: 'emporter', pos: 'verb', ipa: 'ɑ̃.pɔʁ.te', en: 'to take (along), to bring with you', vi: 'mang theo',
    ex: { fr: 'J’emporte un livre pour le train.', en: 'I’m taking a book for the train.', vi: 'Tôi mang theo một quyển sách để đọc trên tàu.' }, note: L('From porter (week 10).', 'Từ porter (tuần 10).') },
  { id: 'v-tour-eiffel', fr: 'tour', pos: 'noun', gender: 'f', article: 'la', plural: 'tours', ipa: 'tuʁ', en: 'tower', vi: 'tòa tháp',
    ex: { fr: 'La tour Eiffel est le monument le plus célèbre de Paris.', en: 'The Eiffel Tower is the most famous landmark in Paris.', vi: 'Tháp Eiffel là công trình nổi tiếng nhất Paris.' }, note: L('le tour (masculine) is a turn or a tour — the gender changes the meaning!', 'le tour (giống đực) là một vòng — giống của từ thay đổi nghĩa!') },
  { id: 'v-passeport', fr: 'passeport', pos: 'noun', gender: 'm', article: 'le', plural: 'passeports', ipa: 'pas.pɔʁ', en: 'passport', vi: 'hộ chiếu',
    ex: { fr: 'Pour le train en France, pas besoin de passeport — mais emporte une pièce d’identité !', en: 'For trains in France you don’t need a passport — but take some ID!', vi: 'Đi tàu trong nước Pháp không cần hộ chiếu — nhưng hãy mang theo giấy tờ tùy thân!' }, note: L('une pièce d’identité = an identity document.', 'une pièce d’identité = giấy tờ tùy thân.') },
  { id: 'v-liste', fr: 'liste', pos: 'noun', gender: 'f', article: 'la', plural: 'listes', ipa: 'list', en: 'list', vi: 'danh sách',
    ex: { fr: 'Je fais une liste avant de faire ma valise.', en: 'I make a list before packing.', vi: 'Tôi lập danh sách trước khi xếp va li.' }, note: null },
  { id: 'v-pluie', fr: 'pluie', pos: 'noun', gender: 'f', article: 'la', plural: 'pluies', ipa: 'plɥi', en: 'rain', vi: 'mưa, cơn mưa',
    ex: { fr: 'Emporte un parapluie : il y a souvent de la pluie en février !', en: 'Take an umbrella: there is often rain in February!', vi: 'Mang theo ô nhé: tháng hai trời hay mưa!' }, note: L('The noun of il pleut (week 11); un parapluie protects you from it (week 3).', 'Danh từ của il pleut (tuần 11); un parapluie che cho bạn khỏi nó (tuần 3).') },
];

const day = {
  ...meta(19, 4, 'a2', L('Two days in Paris: planning the stay', 'Hai ngày ở Paris: lên kế hoạch cho kỳ lưu trú')),
  prerequisites: ['fr-a2-w19-d03'],
  outcomes: [
    { id: 'o-plan-stay', ...L('Plan a short stay: dans deux jours, pour le week-end, rester deux jours, visiter vs rendre visite à.', 'Lên kế hoạch một kỳ lưu trú ngắn: dans deux jours, pour le week-end, rester deux jours, visiter và rendre visite à.') },
    { id: 'o-write-confirm', ...L('Write a short email confirming a visit: arrival, plans, return.', 'Viết email ngắn xác nhận chuyến thăm: giờ đến, kế hoạch, giờ về.') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w19d04-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 6, 60: 8 }, outcomes: ['o-plan-stay'],
      title: L('New words: before you go', 'Từ mới: trước khi lên đường'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w19d04-v-match', 'vocabulary', 'travel', L('Match each word with its meaning.', 'Nối mỗi từ với nghĩa của nó.'),
          [['visiter', L('to visit (a place)', 'tham quan (nơi chốn)')], ['rendre visite à', L('to visit (a person)', 'đến thăm (người)')], ['faire sa valise', L('to pack', 'xếp va li')],
           ['emporter', L('to take along', 'mang theo')], ['le passeport', L('the passport', 'hộ chiếu')], ['la pluie', L('the rain', 'cơn mưa')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w19d04-v-e1', 'vocabulary', 'travel', L('visiter ou rendre visite ? « Dimanche, je … mes grands-parents. »', 'visiter hay rendre visite? « Dimanche, je … mes grands-parents. »'), ['visite', 'rends visite à', 'visite à'], 1, L('People: rendre visite à.', 'Với người: rendre visite à.')),
      ],
    },
    {
      id: 'w19d04-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 13, 60: 17 }, outcomes: ['o-plan-stay'],
      title: L('Grammar: dans deux jours', 'Ngữ pháp: dans deux jours'),
      grammarTopic: { id: 'g-trip-time', level: 'a2', title: L('Time for trips: dans, pour, pendant, rester; visiter vs rendre visite à', 'Thời gian cho chuyến đi: dans, pour, pendant, rester; visiter và rendre visite à') },
      steps: [
        info('w19d04-g-i1', L('Three little time words', 'Ba từ nhỏ chỉ thời gian'), [
          { t: 'objective', text: L('By the end of this lesson you can place a trip in time: Je pars dans deux jours, pour le week-end, et je reste deux jours.', 'Cuối bài, bạn có thể định vị chuyến đi trong thời gian: Je pars dans deux jours, pour le week-end, et je reste deux jours.') },
          { t: 'table', head: [L('Word', 'Từ'), L('Means', 'Nghĩa'), L('Example', 'Ví dụ')], rows: [
            [L('dans + a time', 'dans + thời gian'), L('in … (from now, future)', 'sau … nữa (tính từ bây giờ)'), 'Je pars dans deux jours.'],
            [L('il y a + a time', 'il y a + thời gian'), L('… ago (past, week 13)', 'cách đây … (quá khứ, tuần 13)'), 'Je suis arrivée il y a un an.'],
            [L('pendant + a time', 'pendant + thời gian'), L('during, for (how long it lasts, week 13)', 'trong suốt (kéo dài bao lâu, tuần 13)'), 'Nous avons parlé pendant une heure.'],
            [L('pour + a time', 'pour + thời gian'), L('for (planned length)', 'cho (khoảng thời gian dự kiến)'), 'Je pars pour le week-end.']] },
          { t: 'p', text: L('With no preposition at all: rester + length — Je reste deux jours. And the visiting pair: visiter + a place (visiter Paris), rendre visite à + a person (rendre visite à Thu). For friends and family, don’t say visiter: je rends visite à ma cousine.', 'Không cần giới từ: rester + khoảng thời gian — Je reste deux jours. Và cặp “thăm”: visiter + nơi chốn (visiter Paris), rendre visite à + người (rendre visite à Thu). Với bạn bè, người thân, đừng dùng visiter: je rends visite à ma cousine.') },
          { t: 'examples', rows: [
            ['Yuki arrive dans une semaine.', L('Yuki arrives in a week.', 'Một tuần nữa Yuki sẽ đến.')],
            ['Linh part pour le week-end : elle reste deux jours chez Thu.', L('Linh is going for the weekend: she’s staying two days at Thu’s.', 'Linh đi dịp cuối tuần: cô ấy ở nhà Thu hai ngày.')],
            ['Elles vont visiter le Louvre et rendre visite à des amis.', L('They’re going to visit the Louvre and visit some friends.', 'Họ sẽ tham quan Louvre và đến thăm vài người bạn.')]] },
          { t: 'mistakes', rows: [
            ['Je pars en deux jours.', 'Je pars dans deux jours.', L('In two days (future): dans.', 'Hai ngày nữa (tương lai): dans.')],
            ['Samedi, je visite ma cousine.', 'Samedi, je rends visite à ma cousine.', L('A person: rendre visite à.', 'Một người: rendre visite à.')],
            ['Je reste pendant pour deux jours.', 'Je reste deux jours.', L('rester + length, nothing between.', 'rester + khoảng thời gian, không cần giới từ.')]] },
        ]),
        mcq('w19d04-g-e1', 'grammar', 'travel', L('Le train part … vingt minutes : dépêche-toi !', 'Le train part … vingt minutes: dépêche-toi !'), ['dans', 'il y a', 'pendant'], 0, L('Future from now: dans vingt minutes.', 'Tương lai tính từ bây giờ: dans vingt minutes.')),
        mcq('w19d04-g-e2', 'grammar', 'travel', L('Linh est arrivée en France … cinq mois.', 'Linh est arrivée en France … cinq mois.'), ['dans', 'il y a', 'pour'], 1, L('Five months ago: il y a (week 13).', 'Cách đây năm tháng: il y a (tuần 13).')),
        text('w19d04-g-e3', 'grammar', 'travel', L('Complete: Je pars ___ le week-end, chez ma cousine.', 'Hoàn thành: Je pars ___ le week-end, chez ma cousine.'), ['pour'], L('Planned length: pour le week-end.', 'Khoảng thời gian dự kiến: pour le week-end.'), { frame: 'Je pars ___ le week-end, chez ma cousine.' }),
        mcq('w19d04-g-e4', 'grammar', 'travel', L('Nous allons … le musée des Confluences.', 'Nous allons … le musée des Confluences.'), ['rendre visite à', 'visiter', 'visiter à'], 1, L('A place: visiter.', 'Một nơi: visiter.')),
        text('w19d04-g-e5', 'grammar', 'travel', L('Complete with rendre visite: Dimanche, elle ___ à sa grand-mère.', 'Hoàn thành với rendre visite: Dimanche, elle ___ à sa grand-mère.'), ['rend visite'], L('elle rend visite à…', 'elle rend visite à…'), { frame: 'Dimanche, elle ___ à sa grand-mère.' }),
        mcq('w19d04-g-e6', 'grammar', 'travel', L('Je … deux jours à Paris.', 'Je … deux jours à Paris.'), ['reste', 'reste pendant pour', 'reste dans'], 0, L('rester + length: je reste deux jours.', 'rester + khoảng thời gian: je reste deux jours.')),
        text('w19d04-g-e7', 'grammar', 'travel', L('Complete: Yuki arrive ___ une semaine ! (in a week)', 'Hoàn thành: Yuki arrive ___ une semaine ! (một tuần nữa)'), ['dans'], L('dans une semaine.', 'dans une semaine.'), { frame: 'Yuki arrive ___ une semaine !' }),
        order('w19d04-g-e8', 'grammar', 'travel', L('Put the words in order: “Linh is visiting her cousin this weekend.”', 'Sắp xếp các từ: “Cuối tuần này Linh đến thăm chị họ.”'),
          ['Linh', 'rend', 'visite', 'à', 'sa', 'cousine', 'ce', 'week-end'], L('rendre visite à + person.', 'rendre visite à + người.'), ['visite', 'sa', 'Linh', 'week-end', 'à', 'rend', 'ce', 'cousine'], { alts: [['Ce', 'week-end', 'Linh', 'rend', 'visite', 'à', 'sa', 'cousine']] }),
      ],
    },
    {
      id: 'w19d04-read', type: 'reading', skill: 'reading', minutes: { 45: 6, 60: 8 }, outcomes: ['o-write-confirm'],
      title: L('A model email: see you Saturday', 'Email mẫu: hẹn gặp thứ bảy'),
      steps: [
        { id: 'w19d04-r-model', kind: 'reading', heading: L('La réponse de Linh à Thu', 'La réponse de Linh à Thu'), words: 98, origin: 'original',
          intro: L('Linh confirms her visit — a model for your own email.', 'Linh xác nhận chuyến thăm — bài mẫu cho email của bạn.'),
          paras: [
            'Chère Thu,',
            'Merci pour le chemin ! Alors, j’arrive samedi à 10 h 04 à la gare de Lyon, et je prends la ligne 14 jusqu’à Olympiades. Je suis chez toi vers 10 h 45.',
            'Mon programme idéal : samedi après-midi, on visite le quartier et on mange une soupe phở — la meilleure de Paris, tu as dit ! Dimanche matin, je veux voir la tour Eiffel. Et dimanche, le musée est gratuit : on visite ?',
            'Je repars dimanche soir : mon train est à 18 h 56, je reste {{donc|a-donc}} presque deux jours.',
            'Je fais ma valise ce soir — avec un parapluie ! À samedi, grosses bises, Linh'],
          annotations: {
            'a-donc': { fr: 'donc', en: 'so, therefore', vi: 'vậy nên', note: null } } },
        mcq('w19d04-r-q1', 'reading', 'travel', L('When will Linh be at Thu’s?', 'Khi nào Linh có mặt ở nhà Thu?'), ['At around 10:45 on Saturday', 'At 10:04 on Sunday', 'On Friday evening'], 0, L('Je suis chez toi vers 10 h 45.', 'Je suis chez toi vers 10 h 45.'), { optionsVi: ['Khoảng 10 giờ 45 thứ bảy', 'Lúc 10 giờ 04 chủ nhật', 'Tối thứ sáu'] }),
        mcq('w19d04-r-q2', 'reading', 'travel', L('Why does Linh suggest the museum on Sunday?', 'Vì sao Linh gợi ý đi bảo tàng vào chủ nhật?'), ['It is closed on Saturdays', 'It is free that day', 'It is next to the station'], 1, L('dimanche, le musée est gratuit.', 'dimanche, le musée est gratuit.'), { optionsVi: ['Thứ bảy bảo tàng đóng cửa', 'Hôm đó miễn phí', 'Nó cạnh nhà ga'] }),
        mcq('w19d04-r-q3', 'reading', 'travel', L('What does Linh pack against the weather?', 'Linh mang theo gì để phòng thời tiết?'), ['A map', 'A book', 'An umbrella'], 2, L('avec un parapluie !', 'avec un parapluie !'), { optionsVi: ['Bản đồ', 'Sách', 'Cái ô'] }),
      ],
    },
    {
      id: 'w19d04-write', type: 'production', skill: 'writing', minutes: { 45: 14, 60: 18 }, outcomes: ['o-write-confirm'],
      title: L('Writing: your confirmation email', 'Viết: email xác nhận của bạn'),
      steps: [
        info('w19d04-w-plan', L('Plan your email', 'Lên dàn ý cho email'), [
          { t: 'table', head: [L('Part', 'Phần'), L('Useful French', 'Tiếng Pháp hữu ích')], rows: [
            [L('Arrival', 'Giờ đến'), 'J’arrive samedi à… / Mon train arrive à…'],
            [L('Plans', 'Kế hoạch'), 'On visite… / Je veux voir… / On va + infinitive'],
            [L('The people', 'Những người'), 'Je rends visite à… / On mange chez…'],
            [L('Return', 'Chuyến về'), 'Je repars dimanche à… / Je reste deux jours.']] },
        ]),
        { id: 'w19d04-w1', kind: 'write', skill: 'writing',
          prompt: L('You are visiting a friend in another city this weekend. Write the confirmation email (60–80 words): when you arrive, two plans (one visiter, one rendre visite à), how long you stay, and when you leave.', 'Cuối tuần này bạn đến thăm một người bạn ở thành phố khác. Viết email xác nhận (60–80 từ): bạn đến lúc nào, hai kế hoạch (một visiter, một rendre visite à), bạn ở lại bao lâu, và bạn về lúc nào.'),
          model: 'Chère Camille, merci pour l’invitation ! J’arrive samedi matin à 9 h 30, en bus. L’après-midi, on visite le vieux quartier ensemble ? Dimanche, je veux rendre visite à ta grand-mère — ses crêpes sont les meilleures ! Je reste deux jours : je repars dimanche, dans le bus de 19 h. Je fais ma valise ce soir. À samedi !',
          hints: [{ re: "(?<![a-zà-ÿœ])j['’]arrive [a-zà-ÿœ ]+à [0-9]+ h", label: L('Arrival day and time.', 'Đã có ngày giờ đến.'), miss: L('Say when you arrive: j’arrive samedi à 9 h 30.', 'Nói bạn đến lúc nào: j’arrive samedi à 9 h 30.') },
            { re: '(?<![a-zà-ÿœ])visit(e|es|er|ons|ez)(?![a-zà-ÿœ])', label: L('visiter.', 'Đã có visiter.'), miss: L('Plan a place: on visite…', 'Lên kế hoạch một nơi: on visite…') },
            { re: '(?<![a-zà-ÿœ])rend(s|re)? visite(?![a-zà-ÿœ])', label: L('rendre visite à.', 'Đã có rendre visite à.'), miss: L('Plan a person: je rends visite à…', 'Lên kế hoạch thăm người: je rends visite à…') },
            { re: '(?<![a-zà-ÿœ])(je reste|je repars)(?![a-zà-ÿœ])', label: L('The stay or the return.', 'Đã có thời gian ở lại hoặc chuyến về.'), miss: L('Say how long or when you leave: je reste…, je repars…', 'Nói ở bao lâu hoặc về lúc nào: je reste…, je repars…') }],
          checklist: [L('visiter + place; rendre visite à + person.', 'visiter + nơi; rendre visite à + người.'), L('dans + time for the future; rester + length.', 'dans + thời gian cho tương lai; rester + khoảng thời gian.'), L('60 to 80 words.', 'Từ 60 đến 80 từ.')] },
      ],
    },
    {
      id: 'w19d04-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 6, 60: 9 }, outcomes: ['o-plan-stay'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        mcq('w19d04-c1', 'grammar', 'travel', L('dans ou il y a ? « Le prochain bus passe … dix minutes. »', 'dans hay il y a? « Le prochain bus passe … dix minutes. »'), ['il y a', 'dans', 'pendant'], 1, L('Future: dans dix minutes.', 'Tương lai: dans dix minutes.')),
        text('w19d04-c2', 'grammar', 'travel', L('Complete: Cet été, nous allons ___ le Vietnam ! (visit the country)', 'Hoàn thành: Cet été, nous allons ___ le Vietnam ! (tham quan đất nước)'), ['visiter'], L('A place: visiter.', 'Một nơi: visiter.'), { frame: 'Cet été, nous allons ___ le Vietnam !' }),
        mcq('w19d04-c3', 'grammar', 'comparisons', L('Review from week 18: Le train de 8 h est … cher que le train de 6 h 30. (+)', 'Ôn tuần 18: Le train de 8 h est … cher que le train de 6 h 30. (+)'), ['moins', 'aussi', 'plus'], 2, L('plus cher que.', 'plus cher que.')),
      ],
    },
  ],
};

day.provenance.created = '2026-11-30';

day.provenance.created = '2026-11-30';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-11-30', by: 'Claude (AI acting as French teacher) + automated QA', notes: "gratuit and parapluie proposed as new but taught in weeks 12 and 3; replaced with passeport and pluie. A writing hint failed its own model (two words between j'arrive and the time); widened. English table fragments made bilingual. The model letter greeted Léa although she lives in Lyon and the task says another city; renamed Camille." };

require('./_culture')(day);
module.exports = day;
