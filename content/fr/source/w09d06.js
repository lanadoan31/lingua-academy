// Week 9 · Day 6 — Week 9 review and check. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const day = {
  ...meta(9, 6, 'a1', L('Week 9 review and check', 'Ôn tập và kiểm tra tuần 9')),
  prerequisites: ['fr-a1-w09-d05'],
  outcomes: [
    { id: 'o-w9-places', ...L('Say where you are going and where places are (aller à, au, prepositions of place).', 'Nói bạn đi đâu và các địa điểm ở đâu (aller à, au, giới từ chỉ vị trí).') },
    { id: 'o-w9-directions', ...L('Ask for and follow simple directions.', 'Hỏi và làm theo lời chỉ đường đơn giản.') },
    { id: 'o-w9-describe', ...L('Describe a neighbourhood with il y a and c’est.', 'Miêu tả một khu phố với il y a và c’est.') },
  ],
  vocabulary: [],
  activities: [
    {
      id: 'w09d06-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 10, 60: 13 }, outcomes: ['o-w9-places', 'o-w9-describe'],
      title: L('Review: aller, places and prepositions', 'Ôn tập: aller, địa điểm và giới từ'),
      grammarTopic: { id: 'g-w09-review', level: 'a1', title: L('Week 9 grammar review', 'Ôn tập ngữ pháp tuần 9') },
      steps: [
        info('w09d06-g-sum', L('Week 9 at a glance', 'Tuần 9 tóm tắt'), [
          { t: 'list', items: [
            L('aller: je vais, tu vas, il va, nous allons, vous allez, ils vont. à + le = au, à + les = aux; à la and à l’ stay.', 'aller: je vais, tu vas, il va, nous allons, vous allez, ils vont. à + le = au, à + les = aux; à la và à l’ giữ nguyên.'),
            L('Directions: tout droit, à gauche, à droite; vous tournez, vous traversez, vous prenez la première / deuxième rue.', 'Chỉ đường: tout droit, à gauche, à droite; vous tournez, vous traversez, vous prenez la première / deuxième rue.'),
            L('Place: devant, derrière, entre (no de); à côté de, en face de, près de, loin de (de + le = du, de + les = des).', 'Vị trí: devant, derrière, entre (không có de); à côté de, en face de, près de, loin de (de + le = du, de + les = des).'),
            L('il y a / il n’y a pas de = what is (not) there; c’est = what it is, what it is like.', 'il y a / il n’y a pas de = có / không có gì; c’est = đó là gì, như thế nào.'),
            L('Transport: en bus, en métro, en voiture; à pied, à vélo. Pour aller à… ? C’est loin ?', 'Phương tiện: en bus, en métro, en voiture; à pied, à vélo. Pour aller à… ? C’est loin ?')] },
        ]),
        text('w09d06-g-e1', 'grammar', 'aller', L('Complete with aller: Vous ___ à la piscine ?', 'Hoàn thành với aller: Vous ___ à la piscine ?'), ['allez'], L('vous allez.', 'vous allez.'), { frame: 'Vous ___ à la piscine ?' }),
        mcq('w09d06-g-e2', 'grammar', 'aller', L('Les enfants vont … parc.', 'Les enfants vont … parc.'), ['à la', 'au', 'aux'], 1, L('le parc → au parc.', 'le parc → au parc.')),
        mcq('w09d06-g-e3', 'grammar', 'prepositions', L('J’habite près … magasins.', 'J’habite près … magasins.'), ['des', 'de les', 'du'], 0, L('de + les = des.', 'de + les = des.')),
        mcq('w09d06-g-e4', 'grammar', 'il-y-a', L('Dans mon quartier, … deux boulangeries.', 'Dans mon quartier, … deux boulangeries.'), ['c’est', 'il y a', 'ce sont'], 1, L('Saying what is there: il y a.', 'Nói có gì: il y a.')),
        order('w09d06-g-e5', 'grammar', 'transport', L('Put the words in order: “I go to work by metro.”', 'Sắp xếp các từ: “Tôi đi làm bằng tàu điện ngầm.”'),
          ['Je', 'vais', 'au', 'travail', 'en', 'métro'], L('Je vais au travail en métro.', 'Je vais au travail en métro.'), ['métro', 'au', 'Je', 'en', 'travail', 'vais'], { alts: [['Je', 'vais', 'en', 'métro', 'au', 'travail']] }),
      ],
    },
    {
      id: 'w09d06-listen', type: 'listening', skill: 'listening', minutes: { 45: 8, 60: 11 }, outcomes: ['o-w9-directions'],
      title: L('Listening check', 'Kiểm tra nghe'),
      steps: [
        { id: 'w09d06-l-d1', kind: 'dialogue', heading: L('A voice message from Mei', 'Tin nhắn thoại của Mei'), context: L('Mei invites Linh to a small party at the flat-share and explains the way.', 'Mei mời Linh đến một bữa tiệc nhỏ ở căn hộ ở ghép và chỉ đường.'), lines: [
          { sp: 'Mei', fr: 'Salut Linh, c’est Mei ! Samedi soir, il y a une petite fête à la coloc. Tu es libre ?', en: 'Hi Linh, it’s Mei! On Saturday evening there’s a little party at the flat-share. Are you free?', vi: 'Chào Linh, Mei đây! Tối thứ bảy có một bữa tiệc nhỏ ở căn hộ ở ghép. Bạn rảnh không?' },
          { sp: 'Mei', fr: 'Tu prends le métro C et tu descends à Croix-Rousse.', en: 'You take metro line C and get off at Croix-Rousse.', vi: 'Bạn đi tàu điện ngầm tuyến C và xuống ở ga Croix-Rousse.' },
          { sp: 'Mei', fr: 'Après, tu traverses le boulevard et tu prends la deuxième rue à gauche, la rue des Tisserands.', en: 'Then you cross the boulevard and take the second street on the left, rue des Tisserands.', vi: 'Sau đó bạn đi qua đại lộ và rẽ vào phố thứ hai bên trái, phố Tisserands.' },
          { sp: 'Mei', fr: 'L’immeuble est au numéro 8, en face de la boulangerie. C’est au deuxième étage. À samedi !', en: 'The building is at number 8, opposite the bakery. It’s on the second floor. See you on Saturday!', vi: 'Tòa nhà ở số 8, đối diện tiệm bánh mì. Ở tầng hai. Hẹn gặp thứ bảy nhé!' }],
          glossary: [['une fête', L('a party', 'một bữa tiệc')], ['descendre', L('to get off (a bus, the metro)', 'xuống (xe buýt, tàu điện)')]] },
        mcq('w09d06-l-q1', 'listening', 'transport', L('How does Linh get there?', 'Linh đến đó bằng gì?'), ['By bus', 'By metro, line C', 'By tram'], 1, L('Tu prends le métro C.', 'Tu prends le métro C.'), { optionsVi: ['Bằng xe buýt', 'Bằng tàu điện ngầm, tuyến C', 'Bằng tàu điện mặt đất'] }),
        mcq('w09d06-l-q2', 'listening', 'directions', L('After the metro, which street does she take?', 'Sau khi xuống tàu, cô ấy rẽ vào phố nào?'), ['The second on the left', 'The first on the right', 'The second on the right'], 0, L('la deuxième rue à gauche.', 'la deuxième rue à gauche.'), { optionsVi: ['Phố thứ hai bên trái', 'Phố đầu tiên bên phải', 'Phố thứ hai bên phải'] }),
        mcq('w09d06-l-q3', 'listening', 'prepositions', L('Where is the building?', 'Tòa nhà ở đâu?'), ['Next to the pharmacy', 'Behind the market', 'Opposite the bakery'], 2, L('en face de la boulangerie.', 'en face de la boulangerie.'), { optionsVi: ['Cạnh hiệu thuốc', 'Phía sau chợ', 'Đối diện tiệm bánh mì'] }),
        dictation('w09d06-l-dict1', 'L’immeuble est en face de la boulangerie.', L('immeuble with two m; en face de (three words).', 'immeuble có hai chữ m; en face de (ba từ).')),
      ],
    },
    {
      id: 'w09d06-read', type: 'reading', skill: 'reading', minutes: { 45: 7, 60: 9 }, outcomes: ['o-w9-places', 'o-w9-describe'],
      title: L('Reading check', 'Kiểm tra đọc'),
      steps: [
        { id: 'w09d06-r-text', kind: 'reading', heading: L('Petit guide du quartier, par Sofia', 'Petit guide du quartier, par Sofia'), words: 87, origin: 'original',
          paras: [
            'Bienvenue à la coloc, Mei ! Voici le quartier.',
            'Le pain : la boulangerie en face de l’immeuble. Elle est {{fermée|a-fermee}} le lundi.',
            'Les médicaments : la pharmacie à côté de l’immeuble.',
            'Les fruits et les légumes : le marché, sur le boulevard, du mardi au dimanche, le matin.',
            'Le métro : la station Croix-Rousse (ligne C), à cinq minutes à pied. Pour aller à Bellecour, on prend le métro C, puis le métro A à Hôtel de Ville.',
            'Les livres : la bibliothèque, près de la place de la Croix-Rousse.'],
          annotations: {
            'a-fermee': { fr: 'fermé / fermée', en: 'closed', vi: 'đóng cửa', note: L('The opposite is ouvert / ouverte (open).', 'Từ trái nghĩa là ouvert / ouverte (mở cửa).') } } },
        mcq('w09d06-r-q1', 'reading', 'days', L('When is the bakery closed?', 'Tiệm bánh mì đóng cửa khi nào?'), ['On Sundays', 'On Mondays', 'Every morning'], 1, L('Elle est fermée le lundi.', 'Elle est fermée le lundi.'), { optionsVi: ['Chủ nhật', 'Thứ hai', 'Mỗi buổi sáng'] }),
        mcq('w09d06-r-q2', 'reading', 'town', L('Where does Mei buy fruit and vegetables?', 'Mei mua hoa quả và rau ở đâu?'), ['At the market on the boulevard', 'At the pharmacy', 'At the bakery'], 0, L('le marché, sur le boulevard.', 'le marché, sur le boulevard.'), { optionsVi: ['Ở chợ trên đại lộ', 'Ở hiệu thuốc', 'Ở tiệm bánh mì'] }),
        mcq('w09d06-r-q3', 'reading', 'transport', L('How do you get to Bellecour?', 'Đi đến Bellecour thế nào?'), ['On foot, five minutes', 'Metro C, then metro A', 'Metro A, then the bus'], 1,
          L('Pour aller à Bellecour, on prend le métro C, puis le métro A.', 'Pour aller à Bellecour, on prend le métro C, puis le métro A.'), { optionsVi: ['Đi bộ, năm phút', 'Tàu điện C, rồi tàu điện A', 'Tàu điện A, rồi xe buýt'] }),
      ],
    },
    {
      id: 'w09d06-produce', type: 'production', skill: 'writing', minutes: { 45: 10, 60: 14 }, outcomes: ['o-w9-directions', 'o-w9-describe'],
      title: L('Writing and speaking check', 'Kiểm tra viết và nói'),
      steps: [
        { id: 'w09d06-w1', kind: 'write', skill: 'writing',
          prompt: L('A friend is coming to your home for the first time. Write a message (40–50 words): how to come (transport), the way from the stop or station, and what is near your building.', 'Một người bạn lần đầu đến nhà bạn. Viết một tin nhắn (40–50 từ): đến bằng gì, đường đi từ trạm hoặc ga, và gần tòa nhà của bạn có gì.'),
          model: 'Salut Hugo ! Tu prends le bus 9 et tu descends à l’arrêt Mairie. Après, tu vas tout droit et tu prends la première rue à droite. Mon immeuble est au numéro 15, à côté d’une pharmacie. Il y a un café en face. C’est au troisième étage. À samedi !',
          hints: [
            { re: '(?<![a-zà-ÿœ])(en (bus|métro|tram|tramway|voiture|train)|à pied|à vélo|le (bus|métro|tram|tramway|train))(?![a-zà-ÿœ])', label: L('Transport.', 'Đã có phương tiện.'), miss: L('Say how to come: tu prends le bus, en métro, à pied…', 'Nói cách đến: tu prends le bus, en métro, à pied…') },
            { re: '\\b(gauche|droite|tout droit)\\b', label: L('Directions.', 'Đã có chỉ hướng.'), miss: L('Give directions: tout droit, à gauche, à droite.', 'Chỉ đường: tout droit, à gauche, à droite.') },
            { re: '(à côté|en face|près|loin|au coin|devant|derrière|entre)', label: L('A preposition of place.', 'Đã có giới từ chỉ vị trí.'), miss: L('Say what is near: à côté d’une pharmacie, en face de…', 'Nói gần đó có gì: à côté d’une pharmacie, en face de…') }],
          checklist: [L('tu + verb: tu prends, tu vas, tu traverses.', 'tu + động từ: tu prends, tu vas, tu traverses.'), L('la première rue (feminine).', 'la première rue (giống cái).'), L('de + le = du; à + le = au.', 'de + le = du; à + le = au.')] },
        { id: 'w09d06-s1', kind: 'speak', skill: 'speaking',
          prompt: L('A tourist asks the way to the museum. It is straight on, then the first street on the right, opposite the bank.', 'Một du khách hỏi đường đến bảo tàng. Đi thẳng, rồi phố đầu tiên bên phải, đối diện ngân hàng.'),
          question: 'Excusez-moi, pour aller au musée, s’il vous plaît ?', reference: 'Vous allez tout droit, puis vous prenez la première rue à droite. Le musée est en face de la banque.' },
        { id: 'w09d06-s2', kind: 'speak', skill: 'speaking', optional45: true,
          prompt: L('Describe your neighbourhood in three sentences: il y a, il n’y a pas de, c’est.', 'Miêu tả khu phố của bạn bằng ba câu: il y a, il n’y a pas de, c’est.'),
          question: 'Ton quartier, il est comment ?', reference: 'Il y a beaucoup de magasins et un grand parc. Il n’y a pas de piscine. C’est un quartier agréable, mais un peu bruyant.' },
      ],
    },
    {
      id: 'w09d06-check', type: 'consolidation', skill: 'review', minutes: { 45: 10, 60: 13 }, outcomes: ['o-w9-places', 'o-w9-directions', 'o-w9-describe'],
      title: L('Week 9 check', 'Kiểm tra tuần 9'),
      steps: [
        info('w09d06-c-intro', L('Your week 9 check', 'Bài kiểm tra tuần 9'), [
          { t: 'p', text: L('Ten questions. Aim for at least seven correct. This is a self-check for practice, not an official test.', 'Mười câu hỏi. Hãy cố gắng đúng ít nhất bảy câu. Đây là bài tự kiểm tra để luyện tập, không phải bài thi chính thức.') },
        ]),
        mcq('w09d06-c1', 'grammar', 'aller', L('Ils … au cinéma ce soir.', 'Ils … au cinéma ce soir.'), ['vont', 'vas', 'allez'], 0, L('ils vont.', 'ils vont.')),
        mcq('w09d06-c2', 'grammar', 'aller', L('Je vais … marché.', 'Je vais … marché.'), ['à le', 'à la', 'au'], 2, L('à + le = au.', 'à + le = au.')),
        text('w09d06-c3', 'grammar', 'aller', L('Translate: “I’m going to the hospital.”', 'Dịch: “Tôi đi đến bệnh viện.”'), ['Je vais à l’hôpital.'], L('l’hôpital → à l’hôpital.', 'l’hôpital → à l’hôpital.')),
        mcq('w09d06-c4', 'listening', 'directions', L('Listen. Right or straight on?', 'Nghe. Rẽ phải hay đi thẳng?'), ['right (à droite)', 'straight on (tout droit)'], 1, L('[tu dʁwa], no final [t]: tout droit.', '[tu dʁwa], không có [t] cuối: tout droit.'), { audio: 'Vous continuez tout droit.', optionsVi: ['phải (à droite)', 'thẳng (tout droit)'] }),
        text('w09d06-c5', 'grammar', 'directions', L('Write in French: “the third street”.', 'Viết bằng tiếng Pháp: “con phố thứ ba”.'), ['la troisième rue'], L('la troisième rue.', 'la troisième rue.')),
        mcq('w09d06-c6', 'grammar', 'prepositions', L('La poste est en face … musée.', 'La poste est en face … musée.'), ['de le', 'du', 'de la'], 1, L('de + le = du.', 'de + le = du.')),
        mcq('w09d06-c7', 'grammar', 'prepositions', L('Le café est … la banque et la gare.', 'Le café est … la banque et la gare.'), ['à côté', 'en face', 'entre'], 2, L('entre … et …', 'entre … et …')),
        mcq('w09d06-c8', 'grammar', 'il-y-a', L('La Croix-Rousse ? … un quartier très agréable.', 'La Croix-Rousse ? … un quartier très agréable.'), ['C’est', 'Il y a', 'Il est'], 0, L('Describing: c’est un quartier…', 'Miêu tả: c’est un quartier…')),
        text('w09d06-c9', 'grammar', 'negation', L('Make it negative: Il y a un cinéma.', 'Chuyển sang phủ định: Il y a un cinéma.'), ['Il n’y a pas de cinéma.'], L('il n’y a pas de cinéma.', 'il n’y a pas de cinéma.')),
        mcq('w09d06-c10', 'grammar', 'transport', L('Je rentre … pied.', 'Je rentre … pied.'), ['en', 'à', 'au'], 1, L('à pied.', 'à pied.')),
      ],
    },
  ],
};

day.provenance.created = '2026-11-30';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-11-30', by: 'Claude (AI acting as French teacher) + automated QA', notes: "A dialogue line contained annotation markup (not supported in dialogues); removed. A check item (… un quartier très agréable) also accepted Il y a in some contexts; the stem now starts “La Croix-Rousse ?”. The guide’s route “to the city centre” via Hôtel de Ville (already central) now goes to Bellecour (metro C then A, correct). Reading word count corrected (78 → 87). Checked: Croix-Rousse market Tuesday–Sunday mornings; metro C to Croix-Rousse; tu + present for directions." };

require('./_culture')(day);
module.exports = day;
