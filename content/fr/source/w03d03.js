// Week 3 · Day 3 — Reading: describing a home. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const n = (id, fr, gender, article, plural, ipa, en, vi, ex, note) => ({ id, fr, pos: 'noun', gender, article, plural, ipa, en, vi, ex, note: note || null });
const vocabulary = [
  n('v-maison', 'maison', 'f', 'la', 'maisons', 'mɛ.zɔ̃', 'house; home', 'ngôi nhà; nhà', { fr: 'C’est une grande maison.', en: 'It’s a big house.', vi: 'Đó là một ngôi nhà lớn.' }, L('à la maison = at home.', 'à la maison = ở nhà.')),
  n('v-appartement', 'appartement', 'm', 'l’', 'appartements', 'a.paʁ.tə.mɑ̃', 'flat, apartment', 'căn hộ', { fr: 'L’appartement a trois pièces.', en: 'The flat has three rooms.', vi: 'Căn hộ có ba phòng.' }, L('Two p’s and one t: appartement (English: apartment).', 'Hai chữ p và một chữ t: appartement (tiếng Anh: apartment).')),
  n('v-studio', 'studio', 'm', 'le', 'studios', 'sty.djo', 'studio flat', 'căn hộ một phòng', { fr: 'Linh habite dans un studio.', en: 'Linh lives in a studio flat.', vi: 'Linh sống trong một căn hộ một phòng.' }),
  n('v-chambre', 'chambre', 'f', 'la', 'chambres', 'ʃɑ̃bʁ', 'bedroom', 'phòng ngủ', { fr: 'Ma chambre est petite.', en: 'My bedroom is small.', vi: 'Phòng ngủ của tôi nhỏ.' }),
  n('v-cuisine', 'cuisine', 'f', 'la', 'cuisines', 'kɥi.zin', 'kitchen; cooking', 'nhà bếp; món ăn, việc nấu nướng', { fr: 'La cuisine est à gauche.', en: 'The kitchen is on the left.', vi: 'Nhà bếp ở bên trái.' }),
  n('v-sdb', 'salle de bains', 'f', 'la', 'salles de bains', 'sal də bɛ̃', 'bathroom', 'phòng tắm', { fr: 'La salle de bains est petite.', en: 'The bathroom is small.', vi: 'Phòng tắm nhỏ.' }, L('In the plural only salle changes: des salles de bains.', 'Ở số nhiều chỉ salle thay đổi: des salles de bains.')),
  n('v-salon', 'salon', 'm', 'le', 'salons', 'sa.lɔ̃', 'living room', 'phòng khách', { fr: 'Le salon est grand et clair.', en: 'The living room is big and bright.', vi: 'Phòng khách rộng và sáng.' }),
  n('v-lit', 'lit', 'm', 'le', 'lits', 'li', 'bed', 'cái giường', { fr: 'Il y a un lit et un bureau.', en: 'There’s a bed and a desk.', vi: 'Có một cái giường và một cái bàn làm việc.' }, L('The t is silent: [li].', 'Chữ t không đọc: [li].')),
  n('v-bureau', 'bureau', 'm', 'le', 'bureaux', 'by.ʁo', 'desk; office', 'bàn làm việc; văn phòng', { fr: 'Les bureaux sont au deuxième étage.', en: 'The offices are on the second floor.', vi: 'Các văn phòng ở tầng ba.' }, L('-eau → -eaux in the plural.', '-eau → -eaux ở số nhiều.')),
  n('v-lampe', 'lampe', 'f', 'la', 'lampes', 'lɑ̃p', 'lamp', 'cái đèn', { fr: 'La lampe est sur le bureau.', en: 'The lamp is on the desk.', vi: 'Cái đèn ở trên bàn.' }),
];

const day = {
  ...meta(3, 3, 'a1', L('Reading: a home', 'Đọc: một ngôi nhà')),
  prerequisites: ['fr-a1-w03-d02'],
  outcomes: [
    { id: 'o-home', ...L('Understand a short description of a home.', 'Hiểu một đoạn miêu tả ngắn về nơi ở.') },
    { id: 'o-cest', ...L('Identify things with Qu’est-ce que c’est ?, c’est and ce sont.', 'Nhận diện đồ vật với Qu’est-ce que c’est ?, c’est và ce sont.') },
    { id: 'o-endings', ...L('Use common noun endings to guess gender.', 'Dùng các đuôi danh từ thông dụng để đoán giống.') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w03d03-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 7, 60: 9 }, outcomes: ['o-home'],
      title: L('New words: rooms and furniture', 'Từ mới: phòng và đồ đạc'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w03d03-v-match', 'vocabulary', 'home', L('Match each room or object with its meaning.', 'Nối mỗi phòng hoặc đồ vật với nghĩa của nó.'),
          [['la chambre', L('the bedroom', 'phòng ngủ')], ['la cuisine', L('the kitchen', 'nhà bếp')], ['le salon', L('the living room', 'phòng khách')],
           ['la salle de bains', L('the bathroom', 'phòng tắm')], ['le lit', L('the bed', 'cái giường')], ['le bureau', L('the desk', 'bàn làm việc')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
      ],
    },
    {
      id: 'w03d03-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 10, 60: 13 }, outcomes: ['o-cest', 'o-endings'],
      title: L('Grammar: c’est / ce sont; gender clues', 'Ngữ pháp: c’est / ce sont; dấu hiệu nhận biết giống'),
      grammarTopic: { id: 'g-cest-cesont-endings', level: 'a1', title: L('Qu’est-ce que c’est ? C’est / ce sont; gender from endings', 'Qu’est-ce que c’est ? C’est / ce sont; đoán giống qua đuôi từ') },
      steps: [
        info('w03d03-g-i1', L('What is it?', 'Cái gì đây?'), [
          { t: 'objective', text: L('By the end of this lesson you can ask what something is and answer for one or several things.', 'Cuối bài, bạn có thể hỏi một vật là gì và trả lời cho một hoặc nhiều vật.') },
          { t: 'patterns', rows: [
            ['Qu’est-ce que c’est ?', L('question', 'câu hỏi'), L('What is it? What is that?', 'Cái gì đây? Đó là cái gì?')],
            ['C’est une lampe.', L('one thing', 'một vật'), L('It’s a lamp.', 'Đó là một cái đèn.')],
            ['Ce sont des livres.', L('several things', 'nhiều vật'), L('They’re books.', 'Đó là những quyển sách.')]] },
          { t: 'tip', text: L('In everyday speech many people say c’est des livres; in writing, use ce sont.', 'Trong khẩu ngữ, nhiều người nói c’est des livres; khi viết, hãy dùng ce sont.') },
        ]),
        info('w03d03-g-i2', L('Endings that suggest the gender', 'Những đuôi từ gợi ý giống'), [
          { t: 'p', text: L('There is no complete rule, but some endings are reliable most of the time.', 'Không có quy tắc hoàn chỉnh, nhưng một số đuôi từ thường đáng tin cậy.') },
          { t: 'table', head: [L('Usually masculine', 'Thường là giống đực'), L('Usually feminine', 'Thường là giống cái')], rows: [
            ['-ment : l’appartement, le moment', '-tion / -sion : la nation, la télévision'],
            ['-eau : le bureau, le gâteau', '-té : la liberté, la nationalité'],
            ['-age : le fromage, le voyage', '-ette : la baguette, la fourchette'],
            ['-isme : le tourisme', '-ure : la voiture, la culture']] },
          { t: 'tip', text: L('Exceptions exist: la page, la plage, l’image (f), l’eau (f). The ending is a clue, the flashcard is the answer.', 'Có ngoại lệ: la page, la plage, l’image (c), l’eau (c). Đuôi từ là gợi ý, thẻ từ mới là đáp án.') },
          { t: 'mistakes', rows: [
            ['Ce sont une lampe.', 'C’est une lampe.', L('One thing: c’est.', 'Một vật: c’est.')],
            ['C’est un salle de bains.', 'C’est une salle de bains.', L('salle is feminine.', 'salle là giống cái.')],
            ['des bureaus', 'des bureaux', L('-eau → -eaux.', '-eau → -eaux.')]] },
        ]),
        mcq('w03d03-g-e1', 'grammar', 'cest-cesont', L('… des chaises.', '… des chaises.'), ['C’est', 'Ce sont'], 1, L('Plural: ce sont.', 'Số nhiều: ce sont.')),
        text('w03d03-g-e2', 'grammar', 'cest-cesont', L('Write the question: “What is it?”', 'Viết câu hỏi: “Cái gì đây?”'), ['Qu’est-ce que c’est ?', 'C’est quoi ?'], L('Qu’est-ce que c’est ? (In relaxed speech also: C’est quoi ?)', 'Qu’est-ce que c’est ? (Trong khẩu ngữ thoải mái cũng nói: C’est quoi ?)')),
        mcq('w03d03-g-e3', 'grammar', 'gender', L('Guess the gender: télévision', 'Đoán giống: télévision'), ['feminine', 'masculine'], 0, L('-sion is usually feminine: la télévision.', '-sion thường là giống cái: la télévision.'), { optionsVi: ['giống cái', 'giống đực'] }),
        mcq('w03d03-g-e4', 'grammar', 'gender', L('Guess the gender: gâteau', 'Đoán giống: gâteau'), ['feminine', 'masculine'], 1, L('-eau is usually masculine: le gâteau.', '-eau thường là giống đực: le gâteau.'), { optionsVi: ['giống cái', 'giống đực'] }),
        mcq('w03d03-g-e5', 'grammar', 'gender', L('Guess the gender: liberté', 'Đoán giống: liberté'), ['feminine', 'masculine'], 0, L('-té is usually feminine: la liberté.', '-té thường là giống cái: la liberté.'), { optionsVi: ['giống cái', 'giống đực'] }),
        mcq('w03d03-g-e6', 'grammar', 'gender', L('Which one is an exception?', 'Từ nào là ngoại lệ?'), ['le voyage', 'le fromage', 'la plage'], 2, L('-age is usually masculine, but la plage is feminine.', '-age thường là giống đực, nhưng la plage là giống cái.')),
        text('w03d03-g-e7', 'grammar', 'plural', L('Plural: le bureau → ___', 'Số nhiều: le bureau → ___'), ['les bureaux'], L('-eau → -eaux.', '-eau → -eaux.')),
      ],
    },
    {
      id: 'w03d03-read', type: 'reading', skill: 'reading', minutes: { 45: 17, 60: 22 }, outcomes: ['o-home'],
      title: L('Reading: two homes', 'Đọc: hai nơi ở'),
      steps: [
        { id: 'w03d03-r-t1', kind: 'reading', heading: L('Le studio de Linh', 'Le studio de Linh'), words: 74, origin: 'original',
          paras: [
            'J’habite dans un studio à Lyon, {{au troisième étage|a-etage}}. C’est petit, mais c’est {{joli|a-joli}}.',
            'Il y a une pièce principale avec un lit, un bureau et une lampe. Sur le bureau, il y a mon ordinateur et des livres.',
            'La cuisine est petite : il y a une table et deux chaises. La salle de bains est à côté.',
            'La fenêtre donne sur un parc. J’adore !'],
          annotations: {
            'a-etage': { fr: 'au troisième étage', en: 'on the third floor (fourth floor in US counting)', vi: 'ở tầng ba (tức tầng bốn theo cách tính của Việt Nam)', note: L('In France the ground floor is le rez-de-chaussée; le premier étage is one floor up.', 'Ở Pháp tầng trệt là le rez-de-chaussée; le premier étage là tầng ngay trên đó.') },
            'a-joli': { fr: 'joli / jolie', en: 'pretty, nice', vi: 'xinh, đẹp', note: null } } },
        mcq('w03d03-r-q1', 'reading', 'home', L('What kind of home does Linh have?', 'Linh sống ở loại nhà nào?'), ['A big house', 'A studio flat', 'A flat-share'], 1, L('J’habite dans un studio.', 'J’habite dans un studio.'), { optionsVi: ['Một ngôi nhà lớn', 'Một căn hộ một phòng', 'Một căn hộ ở ghép'] }),
        mcq('w03d03-r-q2', 'reading', 'home', L('What is on the desk?', 'Trên bàn làm việc có gì?'), ['A lamp and a bed', 'Two chairs', 'Her computer and some books'], 2, L('Sur le bureau, il y a mon ordinateur et des livres.', 'Sur le bureau, il y a mon ordinateur et des livres.'), { optionsVi: ['Một cái đèn và một cái giường', 'Hai cái ghế', 'Máy tính và vài quyển sách'] }),
        mcq('w03d03-r-q3', 'reading', 'home', L('What can Linh see from the window?', 'Từ cửa sổ, Linh nhìn thấy gì?'), ['A street', 'A park', 'The kitchen'], 1, L('La fenêtre donne sur un parc.', 'La fenêtre donne sur un parc.'), { optionsVi: ['Một con phố', 'Một công viên', 'Nhà bếp'] }),
        { id: 'w03d03-r-t2', kind: 'reading', heading: L('Annonce : colocation', 'Annonce : colocation'), words: 46, origin: 'original',
          paras: [
            'Colocation à Lyon, quartier {{Croix-Rousse|a-croix}}. Grand appartement : quatre chambres, un salon, une cuisine équipée, deux salles de bains.',
            'Une chambre {{libre|a-libre}} {{à partir du|a-partir}} 1er janvier. 450 € par mois.',
            'Contact : Sofia, Kenji et Paul.'],
          annotations: {
            'a-croix': { fr: 'la Croix-Rousse', en: 'a neighbourhood of Lyon', vi: 'một khu phố của Lyon', note: null },
            'a-libre': { fr: 'libre', en: 'free, available', vi: 'trống, còn trống', note: null },
            'a-partir': { fr: 'à partir du', en: 'from, starting on', vi: 'từ (ngày)', note: null } } },
        mcq('w03d03-r-q4', 'reading', 'home', L('How many bathrooms are there?', 'Có bao nhiêu phòng tắm?'), ['One', 'Two', 'Three'], 1, L('deux salles de bains.', 'deux salles de bains.'), { optionsVi: ['Một', 'Hai', 'Ba'] }),
        mcq('w03d03-r-q5', 'reading', 'home', L('What is available?', 'Cái gì còn trống?'), ['One bedroom', 'The whole flat', 'The living room'], 0, L('Une chambre libre.', 'Une chambre libre.'), { optionsVi: ['Một phòng ngủ', 'Cả căn hộ', 'Phòng khách'] }),
        mcq('w03d03-r-q6', 'reading', 'plural', L('Why is it salles de bains but not salles de bainss?', 'Tại sao viết salles de bains mà không phải salles de bainss?'), ['bains is already plural; only salle changes', 'It’s a mistake', 'salles is singular'], 0,
          L('In salle de bains, only the first noun takes the plural mark.', 'Trong salle de bains, chỉ danh từ đầu tiên thêm dấu số nhiều.'), { optionsVi: ['bains đã là số nhiều; chỉ salle thay đổi', 'Đó là lỗi', 'salles là số ít'] }),
      ],
    },
    {
      id: 'w03d03-produce', type: 'production', skill: 'writing', minutes: { 45: 6, 60: 8 }, outcomes: ['o-home', 'o-cest'],
      title: L('Writing and speaking: your home', 'Viết và nói: nơi ở của bạn'),
      steps: [
        { id: 'w03d03-w1', kind: 'write', skill: 'writing',
          prompt: L('Describe your home or your room in 3–4 sentences. Use il y a, c’est and articles.', 'Miêu tả nhà hoặc phòng của bạn trong 3–4 câu. Dùng il y a, c’est và mạo từ.'),
          model: 'J’habite dans un appartement à Hanoï. Il y a deux chambres, un salon et une cuisine. Ma chambre est petite. Il y a un lit, un bureau et une lampe.',
          hints: [
            { re: "j['’]habite", label: L('j’habite found.', 'Đã có j’habite.'), miss: L('Start with j’habite dans un / une…', 'Bắt đầu bằng j’habite dans un / une…') },
            { re: 'il y a', label: L('il y a found.', 'Đã có il y a.'), miss: L('List rooms or things with il y a.', 'Liệt kê phòng hoặc đồ đạc với il y a.') },
            { re: '\\b(un|une|des)\\b', label: L('Articles found.', 'Đã có mạo từ.'), miss: L('Use un, une, des before nouns.', 'Dùng un, une, des trước danh từ.') }],
          checklist: [L('Every noun has the right article (check genders).', 'Mỗi danh từ có đúng mạo từ (kiểm tra giống).'), L('Plural nouns end in -s or -x.', 'Danh từ số nhiều kết thúc bằng -s hoặc -x.')] },
        { id: 'w03d03-s1', kind: 'speak', skill: 'speaking', optional45: true,
          prompt: L('Your friend points at a photo of your room. Answer.', 'Bạn của bạn chỉ vào ảnh phòng bạn. Trả lời.'), question: 'Qu’est-ce que c’est ?', reference: 'C’est ma chambre. Il y a un lit, un bureau et des livres.' },
      ],
    },
    {
      id: 'w03d03-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 5, 60: 8 }, outcomes: ['o-cest', 'o-endings'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        mcq('w03d03-c1', 'grammar', 'cest-cesont', L('Which is correct for two lamps?', 'Câu nào đúng với hai cái đèn?'), ['C’est des lampe.', 'Ce sont des lampes.', 'Ce sont les lampe.'], 1, L('Ce sont des lampes.', 'Ce sont des lampes.')),
        mcq('w03d03-c2', 'grammar', 'gender', L('Guess the gender: situation', 'Đoán giống: situation'), ['feminine', 'masculine'], 0, L('-tion: la situation.', '-tion: la situation.'), { optionsVi: ['giống cái', 'giống đực'] }),
        mcq('w03d03-c3', 'grammar', 'plural', L('Review from day 2: you count people with…', 'Ôn ngày 2: đếm người dùng…'), ['personnes', 'gens'], 0, L('trois personnes.', 'trois personnes.')),
      ],
    },
  ],
};

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-11-29', by: 'Claude (AI acting as French teacher) + automated QA', notes: 'French typography (space before colon) in the gender-endings table; garbled spelling note on appartement rewritten; flat-share ad now lists four bedrooms (three flatmates + one free room); replaced la toilette with la fourchette as an -ette example; rebalanced answers (79% → 43%).' };

require('./_culture')(day);
module.exports = day;
