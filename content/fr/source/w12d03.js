// Week 12 · Day 3 — Reading everyday documents: an email, small ads, a programme; la galette des rois. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-galette', fr: 'galette des rois', pos: 'noun', gender: 'f', article: 'la', plural: 'galettes des rois', ipa: 'ga.lɛt de ʁwa', en: 'kings’ cake (eaten in January)', vi: 'bánh vua (ăn vào tháng một)',
    ex: { fr: 'En janvier, on mange la galette des rois.', en: 'In January people eat the kings’ cake.', vi: 'Vào tháng một, người ta ăn bánh vua.' }, note: L('For Epiphany (6 January; in France it is celebrated on the Sunday between 2 and 8 January); bakeries sell it all through January.', 'Dịp lễ Hiển Linh (6 tháng một; ở Pháp lễ được tổ chức vào ngày chủ nhật trong khoảng từ 2 đến 8 tháng một); các tiệm bánh bán suốt tháng một.') },
  { id: 'v-feve', fr: 'fève', pos: 'noun', gender: 'f', article: 'la', plural: 'fèves', ipa: 'fɛv', en: 'small charm hidden in the kings’ cake; broad bean', vi: 'tượng nhỏ giấu trong bánh vua; đậu tằm',
    ex: { fr: 'Qui a la fève ?', en: 'Who has the charm?', vi: 'Ai có tượng nhỏ?' }, note: L('Once a real bean; today usually a little porcelain figure.', 'Ngày xưa là một hạt đậu thật; ngày nay thường là một tượng sứ nhỏ.') },
  { id: 'v-couronne', fr: 'couronne', pos: 'noun', gender: 'f', article: 'la', plural: 'couronnes', ipa: 'ku.ʁɔn', en: 'crown', vi: 'vương miện',
    ex: { fr: 'Avec la galette, il y a une couronne en papier.', en: 'With the cake there is a paper crown.', vi: 'Kèm theo bánh có một vương miện bằng giấy.' }, note: null },
  { id: 'v-roi', fr: 'roi', pos: 'noun', gender: 'm', article: 'le', plural: 'rois', ipa: 'ʁwa', en: 'king', vi: 'vua',
    ex: { fr: 'Tu as la fève ? Tu es le roi !', en: 'You’ve got the charm? You’re the king!', vi: 'Bạn có tượng nhỏ à? Bạn là vua!' }, note: null },
  { id: 'v-reine', fr: 'reine', pos: 'noun', gender: 'f', article: 'la', plural: 'reines', ipa: 'ʁɛn', en: 'queen', vi: 'nữ hoàng',
    ex: { fr: 'Tu as la fève : tu es la reine !', en: 'You have the charm: you’re the queen!', vi: 'Bạn có tượng nhỏ: bạn là nữ hoàng!' }, note: null },
  { id: 'v-petiteannonce', fr: 'petite annonce', pos: 'noun', gender: 'f', article: 'la', plural: 'petites annonces', ipa: 'pə.ti.t‿a.nɔ̃s', en: 'small ad, classified ad', vi: 'tin rao vặt',
    ex: { fr: 'Je lis les petites annonces.', en: 'I’m reading the small ads.', vi: 'Tôi đọc tin rao vặt.' }, note: null },
  { id: 'v-avendre', fr: 'à vendre', pos: 'expression', ipa: 'a vɑ̃dʁ', en: 'for sale', vi: 'cần bán',
    ex: { fr: 'Vélo à vendre : 80 €.', en: 'Bike for sale: €80.', vi: 'Cần bán xe đạp: 80 €.' }, note: L('à + infinitive on a notice: à vendre (for sale), à louer (to let, for rent).', 'à + nguyên mẫu trên thông báo: à vendre (cần bán), à louer (cho thuê).') },
  { id: 'v-bonetat', fr: 'en bon état', pos: 'expression', ipa: 'ɑ̃ bɔ.n‿e.ta', en: 'in good condition', vi: 'còn tốt',
    ex: { fr: 'Le vélo est vieux, mais en bon état.', en: 'The bike is old but in good condition.', vi: 'Xe đạp cũ, nhưng còn tốt.' }, note: L('Also: en très bon état, comme neuf (as good as new).', 'Cũng nói: en très bon état (còn rất tốt), comme neuf (như mới).') },
  { id: 'v-gratuit', fr: 'gratuit / gratuite', pos: 'adjective', ipa: 'gʁa.tɥi, gʁa.tɥit', en: 'free (no cost)', vi: 'miễn phí',
    ex: { fr: 'L’atelier est gratuit.', en: 'The workshop is free.', vi: 'Buổi hội thảo miễn phí.' }, note: L('libre (week 6) = free, available; gratuit = free of charge.', 'libre (tuần 6) = rảnh, còn trống; gratuit = không mất tiền.') },
];

const day = {
  ...meta(12, 3, 'a1', L('Reading everyday documents: an email, small ads and a programme', 'Đọc văn bản hằng ngày: email, tin rao vặt và chương trình')),
  prerequisites: ['fr-a1-w12-d02'],
  outcomes: [
    { id: 'o-w12-read', ...L('Find the key information in short everyday documents: who, what, when, where, how much.', 'Tìm thông tin chính trong văn bản ngắn hằng ngày: ai, cái gì, khi nào, ở đâu, bao nhiêu.') },
    { id: 'o-w12-ad', ...L('Write a small ad to sell an object.', 'Viết một tin rao vặt để bán đồ.') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w12d03-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 6, 60: 8 }, outcomes: ['o-w12-read'],
      title: L('New words: the kings’ cake and small ads', 'Từ mới: bánh vua và tin rao vặt'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w12d03-v-match', 'vocabulary', 'traditions', L('Match each word with its meaning.', 'Nối mỗi từ với nghĩa của nó.'),
          [['la couronne', L('the crown', 'vương miện')], ['le roi', L('the king', 'vua')], ['la reine', L('the queen', 'nữ hoàng')],
           ['à vendre', L('for sale', 'cần bán')], ['gratuit', L('free of charge', 'miễn phí')], ['en bon état', L('in good condition', 'còn tốt')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w12d03-v-e1', 'vocabulary', 'documents', L('The concert is free: you don’t pay. The concert is…', 'Buổi hòa nhạc miễn phí: bạn không phải trả tiền. Buổi hòa nhạc…'), ['libre', 'gratuit', 'cher'], 1, L('gratuit = free of charge; libre = free, available.', 'gratuit = không mất tiền; libre = rảnh, còn trống.')),
      ],
    },
    {
      id: 'w12d03-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 6, 60: 8 }, outcomes: ['o-w12-read'],
      title: L('Grammar for reading: short forms on notices', 'Ngữ pháp để đọc: cách viết tắt trên thông báo'),
      grammarTopic: { id: 'g-documents', level: 'a1', title: L('Reading notices: à + infinitive, abbreviations, instructions', 'Đọc thông báo: à + nguyên mẫu, chữ viết tắt, lời hướng dẫn') },
      steps: [
        info('w12d03-g-i1', L('Notices use short forms', 'Thông báo dùng cách viết ngắn gọn'), [
          { t: 'objective', text: L('By the end of this lesson you can read an email, a small ad and a programme and find what you need quickly.', 'Cuối bài, bạn có thể đọc email, tin rao vặt và chương trình hoạt động, và tìm nhanh điều mình cần.') },
          { t: 'table', head: [L('On the notice', 'Trên thông báo'), L('Meaning', 'Nghĩa')], rows: [
            ['à vendre, à louer', L('for sale, to let (à + infinitive)', 'cần bán, cho thuê (à + nguyên mẫu)')],
            ['Tél. : 06 12 47 83 50', L('Tél. = téléphone', 'Tél. = điện thoại')],
            ['10 h – 18 h', L('from 10:00 to 18:00', 'từ 10 giờ đến 18 giờ')],
            ['du mardi au samedi', L('from Tuesday to Saturday', 'từ thứ ba đến thứ bảy')],
            ['Inscription à l’accueil', L('Sign up at the reception desk (a noun instead of a verb)', 'Đăng ký ở quầy tiếp đón (dùng danh từ thay động từ)')],
            ['Appelez / Venez / Ne pas…', L('instructions: imperative or infinitive (week 11)', 'lời hướng dẫn: mệnh lệnh hoặc nguyên mẫu (tuần 11)')]] },
          { t: 'tip', text: L('Notices often drop the verb and the article: “Vélo à vendre” = Un vélo est à vendre.', 'Thông báo thường bỏ động từ và mạo từ: “Vélo à vendre” = Un vélo est à vendre.') },
        ]),
        mcq('w12d03-g-e1', 'grammar', 'documents', L('An ad says “Appartement à louer”. The flat is…', 'Một tin rao ghi “Appartement à louer”. Căn hộ này…'), ['for sale', 'for rent', 'free'], 1, L('à louer = to let, for rent.', 'à louer = cho thuê.'), { optionsVi: ['cần bán', 'cho thuê', 'miễn phí'] }),
        text('w12d03-g-e2', 'grammar', 'documents', L('Write the notice “Bike for sale” in French.', 'Viết thông báo “Cần bán xe đạp” bằng tiếng Pháp.'), ['Vélo à vendre', 'Vélo à vendre.', 'À vendre : vélo', 'À vendre : vélo.', 'À vendre : un vélo', 'Un vélo à vendre'], L('Vélo à vendre (à + infinitive).', 'Vélo à vendre (à + nguyên mẫu).')),
        mcq('w12d03-g-e3', 'grammar', 'documents', L('“Ouvert du mardi au samedi.” Is it open on Monday?', '“Ouvert du mardi au samedi.” Thứ hai có mở cửa không?'), ['Yes', 'No'], 1, L('du mardi au samedi: Tuesday to Saturday only.', 'du mardi au samedi: chỉ từ thứ ba đến thứ bảy.'), { optionsVi: ['Có', 'Không'] }),
      ],
    },
    {
      id: 'w12d03-read', type: 'reading', skill: 'reading', minutes: { 45: 20, 60: 26 }, outcomes: ['o-w12-read'],
      title: L('Reading: three documents', 'Đọc: ba văn bản'),
      steps: [
        info('w12d03-r-i1', L('Reading strategy: the document first', 'Chiến lược đọc: nhìn loại văn bản trước'), [
          { t: 'p', text: L('Before reading, look at the shape: an email (Salut… / Bises), an ad (price, phone number), a programme (dates, times). The shape tells you what information to look for. Then read the questions, and look for the answers.', 'Trước khi đọc, hãy nhìn hình thức: email (Salut… / Bises), tin rao (giá, số điện thoại), chương trình (ngày, giờ). Hình thức cho bạn biết cần tìm thông tin gì. Sau đó đọc câu hỏi và tìm câu trả lời.') },
        ]),
        { id: 'w12d03-r-t1', kind: 'reading', heading: L('E-mail : la galette !', 'E-mail : la galette !'), words: 84, origin: 'original',
          paras: [
            'Salut tout le monde !',
            'Samedi 9 janvier, à 16 h, on fait la galette des rois à l’appartement. J’achète deux galettes à la boulangerie en face : une à la {{frangipane|a-frangipane}} et une au chocolat.',
            'Paul, tu fais un jus de pommes ? Sofia rentre de Madrid vendredi soir : elle apporte du {{turrón|a-turron}} ! Mei, tu peux inviter Linh et Minh.',
            'Il y a une fève dans chaque galette. Tu trouves la fève ? Tu es le roi ou la reine, et tu portes la couronne !',
            'Bises,',
            'Kenji'],
          annotations: {
            'a-frangipane': { fr: 'la frangipane', en: 'almond cream (the classic filling)', vi: 'kem hạnh nhân (nhân truyền thống)', note: null },
            'a-turron': { fr: 'le turrón (mot espagnol)', en: 'a Spanish Christmas sweet with almonds and honey', vi: 'kẹo Giáng sinh Tây Ban Nha làm từ hạnh nhân và mật ong', note: L('chaque = each, every (singular).', 'chaque = mỗi (số ít).') } } },
        mcq('w12d03-r-q1', 'reading', 'documents', L('When is the kings’ cake party?', 'Khi nào có buổi ăn bánh vua?'), ['Friday 8 January, 4 p.m.', 'Saturday 9 January, 4 p.m.', 'Saturday 9 January, 6 p.m.'], 1, L('Samedi 9 janvier, à 16 h.', 'Samedi 9 janvier, à 16 h.'), { optionsVi: ['Thứ sáu 8 tháng một, 16 giờ', 'Thứ bảy 9 tháng một, 16 giờ', 'Thứ bảy 9 tháng một, 18 giờ'] }),
        mcq('w12d03-r-q2', 'reading', 'traditions', L('Where does Kenji buy the cakes?', 'Kenji mua bánh ở đâu?'), ['At the supermarket', 'At the market', 'At the bakery opposite'], 2, L('à la boulangerie en face.', 'à la boulangerie en face.'), { optionsVi: ['Ở siêu thị', 'Ở chợ', 'Ở tiệm bánh đối diện'] }),
        mcq('w12d03-r-q3', 'reading', 'documents', L('What does Kenji ask Paul to do?', 'Kenji nhờ Paul làm gì?'), ['Make apple juice', 'Buy a cake', 'Invite Linh'], 0, L('Paul, tu fais un jus de pommes ?', 'Paul, tu fais un jus de pommes ?'), { optionsVi: ['Làm nước ép táo', 'Mua bánh', 'Mời Linh'] }),
        mcq('w12d03-r-q4', 'reading', 'traditions', L('Who wears the crown?', 'Ai đội vương miện?'), ['The youngest person', 'Kenji', 'The person who finds the charm'], 2, L('Tu trouves la fève ? Tu es le roi ou la reine.', 'Tu trouves la fève ? Tu es le roi ou la reine.'), { optionsVi: ['Người nhỏ tuổi nhất', 'Kenji', 'Người tìm được tượng nhỏ'] }),
        { id: 'w12d03-r-t2', kind: 'reading', heading: L('Petites annonces', 'Petites annonces'), words: 37, origin: 'original',
          paras: [
            'À vendre : vélo de ville, bleu, en bon état. 80 €. Tél. : 06 12 47 83 50 (Julien).',
            'Cours de piano pour débutants, adultes et enfants. 20 € l’heure. Étudiant au Conservatoire. Appelez le 07 61 38 22 94.',
            '{{À donner|a-donner}} : deux chatons noirs et blancs, très gentils. Gratuit ! Tél. : 06 55 19 70 08.'],
          annotations: {
            'a-donner': { fr: 'à donner', en: 'free to a good home (literally: to give)', vi: 'tặng miễn phí (nghĩa đen: để cho)', note: L('un chaton = a kitten (un chat + -on, small).', 'un chaton = mèo con (un chat + -on, nhỏ).') } } },
        mcq('w12d03-r-q5', 'reading', 'documents', L('How much is the bike?', 'Xe đạp giá bao nhiêu?'), ['€20', '€80', 'It’s free'], 1, L('80 €.', '80 €.'), { optionsVi: ['20 €', '80 €', 'Miễn phí'] }),
        mcq('w12d03-r-q6', 'reading', 'documents', L('Who are the piano lessons for?', 'Lớp piano dành cho ai?'), ['Beginners: adults and children', 'Children only', 'Students at the Conservatoire'], 0, L('pour débutants, adultes et enfants.', 'pour débutants, adultes et enfants.'), { optionsVi: ['Người mới học: người lớn và trẻ em', 'Chỉ trẻ em', 'Sinh viên Nhạc viện'] }),
        mcq('w12d03-r-q7', 'reading', 'documents', L('How much do the kittens cost?', 'Mèo con giá bao nhiêu?'), ['Nothing', '€20', 'The ad doesn’t say'], 0, L('Gratuit !', 'Gratuit !'), { optionsVi: ['Không mất tiền', '20 €', 'Tin rao không nói'] }),
        { id: 'w12d03-r-t3', kind: 'reading', heading: L('Janvier à la médiathèque', 'Janvier à la médiathèque'), words: 44, origin: 'original',
          paras: [
            'Mercredi 13 janvier, 15 h : {{l’heure du conte|a-conte}} pour les enfants de 3 à 6 ans.',
            'Samedi 16 janvier, 10 h 30 : atelier « Écrire en français » pour les adultes débutants. Gratuit. Inscription à l’accueil.',
            'Horaires : du mardi au samedi, de 10 h à 18 h. Fermé le dimanche et le lundi.'],
          annotations: {
            'a-conte': { fr: 'l’heure du conte', en: 'story time', vi: 'giờ kể chuyện', note: L('un atelier = a workshop; l’accueil = the reception desk.', 'un atelier = buổi thực hành, hội thảo; l’accueil = quầy tiếp đón.') } } },
        mcq('w12d03-r-q8', 'reading', 'documents', L('Mei wants to go to the writing workshop. What must she do?', 'Mei muốn tham gia buổi thực hành viết. Cô ấy phải làm gì?'), ['Sign up at the reception desk', 'Pay at the reception desk', 'Phone the library'], 0, L('Gratuit. Inscription à l’accueil.', 'Gratuit. Inscription à l’accueil.'), { optionsVi: ['Đăng ký ở quầy tiếp đón', 'Trả tiền ở quầy tiếp đón', 'Gọi điện cho thư viện'] }),
        mcq('w12d03-r-q9', 'reading', 'days', L('Can Mei go to the médiathèque on Monday?', 'Mei có thể đến thư viện vào thứ hai không?'), ['Yes, from 10:00', 'No, it is closed', 'Only in the afternoon'], 1, L('Fermé le dimanche et le lundi.', 'Fermé le dimanche et le lundi.'), { optionsVi: ['Có, từ 10 giờ', 'Không, thư viện đóng cửa', 'Chỉ buổi chiều'] }),
      ],
    },
    {
      id: 'w12d03-write', type: 'production', skill: 'writing', minutes: { 45: 7, 60: 10 }, outcomes: ['o-w12-ad'],
      title: L('Writing: a small ad', 'Viết: một tin rao vặt'),
      steps: [
        { id: 'w12d03-w1', kind: 'write', skill: 'writing',
          prompt: L('You are leaving your flat and you want to sell something (a lamp, a desk, a bike…). Write a small ad for the médiathèque notice board (20–30 words): what, colour, condition, price, phone number.', 'Bạn sắp chuyển nhà và muốn bán một món đồ (đèn, bàn làm việc, xe đạp…). Viết một tin rao vặt cho bảng thông báo của thư viện (20–30 từ): món gì, màu gì, tình trạng, giá, số điện thoại.'),
          model: 'À vendre : grande lampe de bureau, blanche, en très bon état. 15 €. Et une table noire avec quatre chaises : 60 €. Tél. : 06 23 81 47 59 (Camille).',
          hints: [{ re: '(?<![a-zà-ÿœ])à vendre(?![a-zà-ÿœ])', label: L('à vendre.', 'Đã có à vendre.'), miss: L('Start with À vendre :', 'Bắt đầu bằng À vendre :') },
            { re: '[0-9]+ ?€|euros?', label: L('A price.', 'Đã có giá.'), miss: L('Give a price: 15 €.', 'Cho biết giá: 15 €.') },
            { re: '(?<![a-zà-ÿœ])(blanc|blanche|noir|noire|bleu|bleue|rouge|vert|verte|gris|grise|jaune|rose|marron|orange)s?(?![a-zà-ÿœ])', label: L('A colour.', 'Đã có màu sắc.'), miss: L('Say the colour: blanc / blanche…', 'Nói màu sắc: blanc / blanche…') },
            { re: '[0-9]{2} ?[0-9]{2} ?[0-9]{2}', label: L('A phone number.', 'Đã có số điện thoại.'), miss: L('Add a phone number: Tél. : 06…', 'Thêm số điện thoại: Tél. : 06…') }],
          checklist: [L('Colours agree with the noun: une lampe blanche.', 'Màu sắc hòa hợp với danh từ: une lampe blanche.'), L('Space before the colon in French: À vendre :', 'Có khoảng trắng trước dấu hai chấm trong tiếng Pháp: À vendre :')] },
      ],
    },
    {
      id: 'w12d03-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 6, 60: 8 }, outcomes: ['o-w12-read'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        mcq('w12d03-c1', 'vocabulary', 'traditions', L('In the kings’ cake, the person who finds … is the king or queen.', 'Trong bánh vua, người tìm được … là vua hoặc nữ hoàng.'), ['la couronne', 'la fève', 'la frangipane'], 1, L('la fève.', 'la fève.')),
        text('w12d03-c2', 'vocabulary', 'documents', L('Feminine form: un atelier gratuit, une visite ___', 'Dạng giống cái: un atelier gratuit, une visite ___'), ['gratuite'], L('gratuit → gratuite (the t is now pronounced).', 'gratuit → gratuite (chữ t giờ được đọc).'), { frame: 'une visite ___' }),
        order('w12d03-c3', 'grammar', 'documents', L('Put the words in order: “Closed on Sundays and Mondays.”', 'Sắp xếp các từ: “Đóng cửa vào chủ nhật và thứ hai.”'),
          ['Fermé', 'le', 'dimanche', 'et', 'le', 'lundi'], L('Fermé le dimanche et le lundi. (le + day = every…)', 'Fermé le dimanche et le lundi. (le + thứ = mọi…)'), ['lundi', 'et', 'Fermé', 'le', 'dimanche', 'le'], { alts: [['Fermé', 'le', 'lundi', 'et', 'le', 'dimanche']] }),
      ],
    },
  ],
};


day.provenance.created = '2026-11-30';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-11-30', by: 'Claude (AI acting as French teacher) + automated QA', notes: "The Epiphany note now says it is celebrated in France on the Sunday between 2 and 8 January. IPA of “en bon état” corrected to [ɑ̃ bɔ.n‿e.ta] (liaison denasalises bon). A writing model signed by Linh, who is not moving, now signed by a one-off name. Two vocabulary examples rewritten (a passive and “Vive la reine”). Word counts corrected. Checked: fève, couronne, frangipane, 13 and 16 January 2027 are a Wednesday and a Saturday." };

require('./_culture')(day);
module.exports = day;
