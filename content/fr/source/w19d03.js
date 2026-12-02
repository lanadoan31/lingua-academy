// Week 19 · Day 3 — Reading: Thu’s metro directions; the departures board. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-direction-terminus', fr: 'direction', pos: 'noun', gender: 'f', article: 'la', plural: 'directions', ipa: 'di.ʁɛk.sjɔ̃', en: 'direction (the end station of a line)', vi: 'hướng (ga cuối của tuyến)',
    ex: { fr: 'Prenez la ligne 14, direction Aéroport d’Orly.', en: 'Take line 14, direction Orly Airport.', vi: 'Đi tuyến 14, hướng sân bay Orly.' }, note: L('In the metro, the direction is the name of the last station.', 'Trong tàu điện ngầm, direction là tên ga cuối của tuyến.') },
  { id: 'v-sortie', fr: 'sortie', pos: 'noun', gender: 'f', article: 'la', plural: 'sorties', ipa: 'sɔʁ.ti', en: 'exit', vi: 'lối ra',
    ex: { fr: 'Prends la sortie 3, « Rue de Tolbiac ».', en: 'Take exit 3, “Rue de Tolbiac”.', vi: 'Ra lối số 3, « Rue de Tolbiac ».' }, note: L('From sortir (week 14). The opposite of l’entrée (week 8).', 'Từ sortir (tuần 14). Trái nghĩa với l’entrée (tuần 8).') },
  { id: 'v-suivre', fr: 'suivre', pos: 'verb', ipa: 'sɥivʁ', en: 'to follow', vi: 'đi theo',
    ex: { fr: 'Suivez la direction « Sortie » jusqu’à la rue.', en: 'Follow the “Exit” signs as far as the street.', vi: 'Đi theo biển « Sortie » đến tận ngoài đường.' }, note: L('je suis, tu suis, il suit, nous suivons — yes, je suis looks like être!', 'je suis, tu suis, il suit, nous suivons — đúng vậy, je suis giống hệt động từ être!') },
  { id: 'v-coin', fr: 'coin', pos: 'noun', gender: 'm', article: 'le', plural: 'coins', ipa: 'kwɛ̃', en: 'corner', vi: 'góc (phố)',
    ex: { fr: 'La boulangerie est au coin de la rue.', en: 'The bakery is on the corner of the street.', vi: 'Tiệm bánh ở góc phố.' }, note: null },
  { id: 'v-aubout', fr: 'au bout de', pos: 'phrase', ipa: 'o bu də', en: 'at the end of', vi: 'ở cuối',
    ex: { fr: 'Mon immeuble est au bout de la rue.', en: 'My building is at the end of the street.', vi: 'Tòa nhà của tôi ở cuối phố.' }, note: L('You heard jusqu’au bout (right to the end) at the station.', 'Bạn đã nghe jusqu’au bout (đến tận cuối) ở nhà ga.') },
  { id: 'v-setrouver', fr: 'se trouver', pos: 'verb', ipa: 'sə tʁu.ve', en: 'to be (located)', vi: 'nằm ở',
    ex: { fr: 'La station se trouve en face du parc.', en: 'The station is opposite the park.', vi: 'Nhà ga nằm đối diện công viên.' }, note: L('A reflexive from week 17’s family: où se trouve… ? = where is… ?', 'Một động từ phản thân như ở tuần 17: où se trouve… ? = … nằm ở đâu?') },
  { id: 'v-terminus', fr: 'terminus', pos: 'noun', gender: 'm', article: 'le', plural: 'terminus', ipa: 'tɛʁ.mi.nys', en: 'last stop, terminus', vi: 'ga cuối, bến cuối',
    ex: { fr: '« Aéroport d’Orly », c’est le terminus de la ligne 14.', en: '“Aéroport d’Orly” is the last stop of line 14.', vi: '« Aéroport d’Orly » là ga cuối của tuyến 14.' }, note: L('The final s is pronounced: [tɛʁ.mi.nys].', 'Âm s cuối được đọc: [tɛʁ.mi.nys].') },
  { id: 'v-chemin', fr: 'chemin', pos: 'noun', gender: 'm', article: 'le', plural: 'chemins', ipa: 'ʃə.mɛ̃', en: 'way, route; path', vi: 'đường đi, lối đi',
    ex: { fr: 'Tu peux demander ton chemin à un passager.', en: 'You can ask a passenger the way.', vi: 'Bạn có thể hỏi đường một hành khách.' }, note: L('demander son chemin = to ask the way.', 'demander son chemin = hỏi đường.') },
];

const day = {
  ...meta(19, 3, 'a2', L('Line 14, direction Olympiades: reading directions', 'Tuyến 14, hướng Olympiades: đọc chỉ dẫn đường đi')),
  prerequisites: ['fr-a2-w19-d02'],
  outcomes: [
    { id: 'o-read-directions', ...L('Follow written metro and street directions (ligne, direction, sortie, au coin de).', 'Hiểu chỉ dẫn đi tàu điện ngầm và đường phố bằng văn viết (ligne, direction, sortie, au coin de).') },
    { id: 'o-read-board', ...L('Read a departures board: times, platforms, delays, prices.', 'Đọc bảng giờ tàu: giờ, đường tàu, chậm trễ, giá vé.') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w19d03-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 6, 60: 8 }, outcomes: ['o-read-directions'],
      title: L('New words: finding the way', 'Từ mới: tìm đường'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w19d03-v-match', 'vocabulary', 'travel', L('Match each word with its meaning.', 'Nối mỗi từ với nghĩa của nó.'),
          [['la sortie', L('the exit', 'lối ra')], ['suivre', L('to follow', 'đi theo')], ['le coin', L('the corner', 'góc phố')],
           ['au bout de', L('at the end of', 'ở cuối')], ['le terminus', L('the last stop', 'ga cuối')], ['le chemin', L('the way, the route', 'đường đi')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w19d03-v-e1', 'vocabulary', 'travel', L('In the metro, « direction Aéroport d’Orly » is…', 'Trong tàu điện ngầm, « direction Aéroport d’Orly » là…'), ['the last station of the line', 'the next station', 'the exit'], 0, L('The direction names the end of the line.', 'Direction là tên ga cuối của tuyến.'), { optionsVi: ['ga cuối của tuyến', 'ga tiếp theo', 'lối ra'] }),
      ],
    },
    {
      id: 'w19d03-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 8, 60: 10 }, outcomes: ['o-read-directions'],
      title: L('Grammar: instructions to a friend', 'Ngữ pháp: chỉ dẫn cho một người bạn'),
      grammarTopic: { id: 'g-directions-tu', level: 'a2', title: L('Directions with tu imperatives; où se trouve… ?', 'Chỉ đường bằng mệnh lệnh với tu; où se trouve… ?') },
      steps: [
        info('w19d03-g-i1', L('prends, descends, suis', 'prends, descends, suis'), [
          { t: 'p', text: L('Between friends, directions use tu imperatives (week 11): Prends la ligne 14. Descends à Olympiades. Suis la sortie 3. Tourne à gauche. Compare the polite version from week 9: Prenez… descendez… tournez…', 'Giữa bạn bè, chỉ đường dùng mệnh lệnh với tu (tuần 11): Prends la ligne 14. Descends à Olympiades. Suis la sortie 3. Tourne à gauche. So sánh với dạng lịch sự ở tuần 9: Prenez… descendez… tournez…') },
          { t: 'p', text: L('To say where something is, French loves se trouver (a week-17 reflexive): La station se trouve en face du parc. Où se trouve la sortie ?', 'Để nói một nơi nằm ở đâu, tiếng Pháp hay dùng se trouver (động từ phản thân như tuần 17): La station se trouve en face du parc. Où se trouve la sortie ?') },
          { t: 'tip', text: L('Street maths: la deuxième rue à droite (ordinals, week 9), au coin de la rue, au bout de la rue.', 'Toán đường phố: la deuxième rue à droite (số thứ tự, tuần 9), au coin de la rue, au bout de la rue.') },
        ]),
        mcq('w19d03-g-e1', 'grammar', 'travel', L('To a friend: « … la ligne B jusqu’à la gare. »', 'Nói với bạn: « … la ligne B jusqu’à la gare. »'), ['Prenez', 'Prends', 'Prend'], 1, L('tu imperative: prends.', 'Mệnh lệnh với tu: prends.')),
        text('w19d03-g-e2', 'grammar', 'travel', L('Complete with descendre (tu imperative): ___ à la station Olympiades.', 'Hoàn thành với descendre (mệnh lệnh với tu): ___ à la station Olympiades.'), ['Descends'], L('Descends à…', 'Descends à…'), { frame: '___ à la station Olympiades.' }),
        mcq('w19d03-g-e3', 'grammar', 'travel', L('Où … la sortie 3 ?', 'Où … la sortie 3 ?'), ['se trouve', 'trouve', 'se trouvent'], 0, L('la sortie (singular): se trouve.', 'la sortie (số ít): se trouve.')),
        text('w19d03-g-e4', 'grammar', 'travel', L('Complete: Mon café préféré est au ___ de la rue. (corner)', 'Hoàn thành: Mon café préféré est au ___ de la rue. (góc phố)'), ['coin'], L('au coin de la rue.', 'au coin de la rue.'), { frame: 'Mon café préféré est au ___ de la rue.' }),
      ],
    },
    {
      id: 'w19d03-read', type: 'reading', skill: 'reading', minutes: { 45: 18, 60: 24 }, outcomes: ['o-read-directions', 'o-read-board'],
      title: L('Reading: Thu’s message and the big board', 'Đọc: tin nhắn của Thu và bảng giờ tàu'),
      steps: [
        { id: 'w19d03-r-text1', kind: 'reading', heading: L('Le message de Thu', 'Le message de Thu'), words: 110, origin: 'original',
          intro: L('Friday evening. Thu sends Linh the way from the station to her flat in the 13th arrondissement of Paris.', 'Tối thứ sáu. Thu nhắn cho Linh đường đi từ nhà ga đến căn hộ của cô ấy ở quận 13 của Paris.'),
          paras: [
            'Salut Linh ! Voici le chemin pour samedi.',
            'Ton train arrive à la gare de Lyon — oui, à Paris, la gare s’appelle « gare de Lyon », c’est drôle, non ?',
            'Dans la gare, suis les panneaux « Métro ». Prends la ligne 14, direction Aéroport d’Orly. C’est un métro {{automatique|a-auto}} — il n’y a pas de conducteur !',
            'Descends à Olympiades — quatre stations. Prends la sortie 2, « Rue de Tolbiac ».',
            'Dans la rue, tourne à droite et marche jusqu’au bout de la rue. Mon immeuble se trouve au coin, en face de la pharmacie. C’est le numéro 15, troisième étage.',
            'Le trajet dure vingt minutes. Si tu es perdue, téléphone ! À samedi, cousine !'],
          annotations: {
            'a-auto': { fr: 'automatique', en: 'automatic, driverless', vi: 'tự động, không người lái', note: L('un conducteur = a driver.', 'un conducteur = người lái.') } } },
        mcq('w19d03-r-q1', 'reading', 'travel', L('Which metro line does Linh take, and in which direction?', 'Linh đi tuyến tàu điện ngầm nào, hướng nào?'), ['Line 14, direction Aéroport d’Orly', 'Line 4, direction Olympiades', 'Line 14, direction Gare de Lyon'], 0, L('Prends la ligne 14, direction Aéroport d’Orly.', 'Prends la ligne 14, direction Aéroport d’Orly.'), { optionsVi: ['Tuyến 14, hướng Aéroport d’Orly', 'Tuyến 4, hướng Olympiades', 'Tuyến 14, hướng Gare de Lyon'] }),
        mcq('w19d03-r-q2', 'reading', 'travel', L('Where does Linh get off?', 'Linh xuống ở đâu?'), ['Rue de Tolbiac', 'Gare de Lyon', 'Olympiades'], 2, L('Descends à Olympiades.', 'Descends à Olympiades.'), { optionsVi: ['Rue de Tolbiac', 'Gare de Lyon', 'Olympiades'] }),
        mcq('w19d03-r-q3', 'reading', 'travel', L('Where exactly is Thu’s building?', 'Tòa nhà của Thu nằm chính xác ở đâu?'), ['Opposite the station', 'At the corner, opposite the chemist’s', 'Next to the bakery'], 1, L('au coin, en face de la pharmacie.', 'au coin, en face de la pharmacie.'), { optionsVi: ['Đối diện nhà ga', 'Ở góc phố, đối diện hiệu thuốc', 'Cạnh tiệm bánh'] }),
        mcq('w19d03-r-q4', 'reading', 'travel', L('What is funny about the Paris station?', 'Nhà ga ở Paris có gì buồn cười?'), ['It has no trains', 'It is called « gare de Lyon »', 'It is tiny'], 1, L('à Paris, la gare s’appelle « gare de Lyon ».', 'à Paris, la gare s’appelle « gare de Lyon ».'), { optionsVi: ['Không có tàu', 'Nó tên là « gare de Lyon »', 'Nó bé xíu'] }),
        { id: 'w19d03-r-text2', kind: 'reading', heading: L('Le tableau des départs', 'Le tableau des départs'), words: 48, origin: 'original',
          intro: L('Sunday evening, gare de Lyon (Paris). Linh reads the departures board for her return.', 'Tối chủ nhật, ga Lyon (Paris). Linh đọc bảng giờ tàu cho chuyến về.'),
          paras: [
            'DÉPARTS — 18 h 20',
            'TGV 6623 · Lyon Part-Dieu · départ 18 h 56 · voie 9 · à l’heure',
            'TGV 6625 · Lyon Part-Dieu · départ 19 h 56 · voie 11 · retard 10 min',
            'TER · Dijon · départ 18 h 40 · voie 17 · à l’heure',
            'TGV 6781 · Marseille (correspondance à Lyon) · départ 19 h 04 · voie 7 · à l’heure',
            'Information : les billets se trouvent sur votre application. Bon voyage !'],
          annotations: {
            'a-alheure': { fr: 'à l’heure', en: 'on time', vi: 'đúng giờ', note: null } } },
        mcq('w19d03-r-q5', 'reading', 'travel', L('Linh’s train is TGV 6623. Which platform?', 'Tàu của Linh là TGV 6623. Đường tàu nào?'), ['Voie 7', 'Voie 11', 'Voie 9'], 2, L('TGV 6623… voie 9.', 'TGV 6623… voie 9.'), { optionsVi: ['Đường 7', 'Đường 11', 'Đường 9'] }),
        mcq('w19d03-r-q6', 'reading', 'travel', L('Which train has a delay?', 'Chuyến nào bị chậm?'), ['TGV 6625', 'TGV 6623', 'The TER to Dijon'], 0, L('TGV 6625… retard 10 min.', 'TGV 6625… retard 10 min.'), { optionsVi: ['TGV 6625', 'TGV 6623', 'TER đi Dijon'] }),
        mcq('w19d03-r-q7', 'reading', 'travel', L('What is special about the 19:04 to Marseille?', 'Chuyến 19 giờ 04 đi Marseille có gì đặc biệt?'), ['It is cancelled', 'It has a connection in Lyon', 'It leaves from platform 17'], 1, L('Marseille (correspondance à Lyon).', 'Marseille (correspondance à Lyon).'), { optionsVi: ['Bị bỏ chuyến', 'Phải đổi tàu ở Lyon', 'Khởi hành đường 17'] }),
        mcq('w19d03-r-q8', 'reading', 'travel', L('« À l’heure » means…', '« À l’heure » nghĩa là…'), ['on time', 'delayed', 'every hour'], 0, L('à l’heure = on time.', 'à l’heure = đúng giờ.'), { optionsVi: ['đúng giờ', 'bị chậm', 'mỗi giờ một chuyến'] }),
      ],
    },
    {
      id: 'w19d03-produce', type: 'production', skill: 'writing', minutes: { 45: 7, 60: 10 }, outcomes: ['o-read-directions'],
      title: L('Writing: directions to your place', 'Viết: chỉ đường đến nhà bạn'),
      steps: [
        { id: 'w19d03-w1', kind: 'write', skill: 'writing',
          prompt: L('A friend visits you for the first time. Write the way from the station or bus stop to your home (4 sentences, tu imperatives): the line or bus, where to get off, the street directions, and where your door is.', 'Một người bạn đến nhà bạn lần đầu. Hãy viết đường đi từ nhà ga hoặc bến xe buýt đến nhà bạn (4 câu, mệnh lệnh với tu): tuyến tàu hoặc xe buýt, xuống ở đâu, chỉ dẫn trên phố, và cửa nhà bạn ở đâu.'),
          model: 'Prends le bus 27 jusqu’à l’arrêt « Mairie ». Descends là, puis tourne à gauche au coin de la boulangerie. Marche jusqu’au bout de la rue : mon immeuble se trouve en face du petit parc. C’est le numéro 8, deuxième étage !',
          hints: [{ re: '(?<![a-zà-ÿœ])(Prends|Descends|Tourne|Suis|Marche|Continue)(?![a-zà-ÿœ])', label: L('A tu imperative.', 'Đã có mệnh lệnh với tu.'), miss: L('Use Prends…, Descends…, Tourne…', 'Dùng Prends…, Descends…, Tourne…') },
            { re: "(?<![a-zà-ÿœ])(au coin|au bout|en face|à gauche|à droite)(?![a-zà-ÿœ])", label: L('A position in the street.', 'Đã có vị trí trên phố.'), miss: L('Place things: au coin de…, en face de…', 'Định vị: au coin de…, en face de…') },
            { re: '(?<![a-zà-ÿœ])se trouve(?![a-zà-ÿœ])', label: L('se trouver.', 'Đã có se trouver.'), miss: L('Say where it is: mon immeuble se trouve…', 'Nói nó nằm ở đâu: mon immeuble se trouve…') }],
          checklist: [L('tu imperatives: prends, descends, tourne.', 'Mệnh lệnh với tu: prends, descends, tourne.'), L('jusqu’à / jusqu’au for “as far as”.', 'jusqu’à / jusqu’au cho “đến tận”.')] },
      ],
    },
    {
      id: 'w19d03-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 6, 60: 8 }, outcomes: ['o-read-board'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        mcq('w19d03-c1', 'vocabulary', 'travel', L('Le train part à 18 h 56 et il est 18 h 50 : le train est…', 'Tàu chạy lúc 18 giờ 56 và bây giờ là 18 giờ 50: tàu…'), ['en retard', 'à l’heure', 'supprimé'], 1, L('à l’heure = on time.', 'à l’heure = đúng giờ.'), { optionsVi: ['bị chậm', 'đúng giờ', 'bị bỏ chuyến'] }),
        text('w19d03-c2', 'grammar', 'travel', L('Complete with suivre (vous imperative): ___ les panneaux « Sortie ».', 'Hoàn thành với suivre (mệnh lệnh với vous): ___ les panneaux « Sortie ».'), ['Suivez'], L('Suivez les panneaux.', 'Suivez les panneaux.'), { frame: '___ les panneaux « Sortie ».' }),
        mcq('w19d03-c3', 'grammar', 'reflexives', L('Review from week 17: La pharmacie … au coin de la rue.', 'Ôn tuần 17: La pharmacie … au coin de la rue.'), ['se trouve', 'trouve', 'se trouvent'], 0, L('se trouver: elle se trouve.', 'se trouver: elle se trouve.')),
      ],
    },
  ],
};

day.provenance.created = '2026-11-30';

day.provenance.created = '2026-11-30';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-11-30', by: 'Claude (AI acting as French teacher) + automated QA', notes: "Real-world facts corrected: since the 2024 extension, Olympiades is no longer the terminus of Paris line 14 (Aéroport d'Orly is), and gare de Lyon to Olympiades is four stops, not five. arrêt and perdu proposed as new but taught in week 9; replaced with terminus and chemin. Untaught words in Thu's message (coucou, envie de te voir, conducteur) removed or annotated." };

require('./_culture')(day);
module.exports = day;
