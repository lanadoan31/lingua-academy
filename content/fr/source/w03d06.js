// Week 3 · Day 6 — Week 3 review and check. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const day = {
  ...meta(3, 6, 'a1', L('Week 3 review and check', 'Ôn tập và kiểm tra tuần 3')),
  prerequisites: ['fr-a1-w03-d05'],
  outcomes: [
    { id: 'o-w3-articles', ...L('Choose un, une, des, le, la, l’, les correctly.', 'Chọn đúng un, une, des, le, la, l’, les.') },
    { id: 'o-w3-plural', ...L('Write regular and irregular plurals, and hear the plural.', 'Viết số nhiều có quy tắc và bất quy tắc, và nghe ra số nhiều.') },
    { id: 'o-w3-describe', ...L('Describe a room and the things in it.', 'Miêu tả một căn phòng và đồ vật trong đó.') },
  ],
  vocabulary: [],
  activities: [
    {
      id: 'w03d06-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 10, 60: 13 }, outcomes: ['o-w3-articles', 'o-w3-plural'],
      title: L('Review: articles and plurals', 'Ôn tập: mạo từ và số nhiều'),
      grammarTopic: { id: 'g-w03-review', level: 'a1', title: L('Week 3 grammar review', 'Ôn tập ngữ pháp tuần 3') },
      steps: [
        info('w03d06-g-sum', L('Week 3 at a glance', 'Tuần 3 tóm tắt'), [
          { t: 'table', head: [L('Article', 'Mạo từ'), L('Masculine', 'Giống đực'), L('Feminine', 'Giống cái'), L('Plural', 'Số nhiều')], rows: [
            [L('a / some', 'một / vài'), 'un sac', 'une clé', 'des sacs, des clés'], [L('the', 'xác định'), 'le sac / l’ami', 'la clé / l’école', 'les sacs, les écoles']] },
          { t: 'list', items: [
            L('Learn every noun with its article. Endings help: -tion, -té → feminine; -ment, -eau, -age → masculine (with exceptions).', 'Học mọi danh từ kèm mạo từ. Đuôi từ giúp ích: -tion, -té → giống cái; -ment, -eau, -age → giống đực (có ngoại lệ).'),
            L('Plural -s is silent; you hear the plural in les / des and in liaison.', 'Chữ -s số nhiều không đọc; bạn nghe số nhiều qua les / des và qua nối âm.'),
            L('-eau, -eu → +x; -al → -aux; -s, -x, -z → no change.', '-eau, -eu → +x; -al → -aux; -s, -x, -z → không đổi.'),
            L('C’est + one thing; ce sont + several things.', 'C’est + một vật; ce sont + nhiều vật.')] },
        ]),
        mcq('w03d06-g-e1', 'grammar', 'articles', L('… fenêtre est ouverte.', '… fenêtre est ouverte.'), ['Le', 'La', 'L’'], 1, L('la fenêtre (f).', 'la fenêtre (c).')),
        mcq('w03d06-g-e2', 'grammar', 'articles', L('J’ai … ordinateur.', 'J’ai … ordinateur.'), ['un', 'une', 'l’'], 0, L('ordinateur (m): un ordinateur.', 'ordinateur (đ): un ordinateur.')),
        text('w03d06-g-e3', 'grammar', 'articles', L('Write “the school”.', 'Viết “trường học” (xác định).'), ['l’école'], L('l’ before a vowel.', 'l’ trước nguyên âm.')),
        text('w03d06-g-e4', 'grammar', 'plural', L('Plural: un cadeau → des ___', 'Số nhiều: un cadeau → des ___'), ['cadeaux'], L('-eau → -eaux.', '-eau → -eaux.'), { frame: 'des ___' }),
        text('w03d06-g-e5', 'grammar', 'plural', L('Plural: un animal → des ___', 'Số nhiều: un animal → des ___'), ['animaux'], L('-al → -aux.', '-al → -aux.'), { frame: 'des ___' }),
        mcq('w03d06-g-e6', 'grammar', 'cest-cesont', L('… des lunettes.', '… des lunettes.'), ['Ce sont', 'C’est'], 0, L('Plural: ce sont.', 'Số nhiều: ce sont.')),
        mcq('w03d06-g-e7', 'grammar', 'gender', L('Guess the gender: information', 'Đoán giống: information'), ['masculine', 'feminine'], 1, L('-tion: l’information (f).', '-tion: l’information (c).'), { optionsVi: ['giống đực', 'giống cái'] }),
        mcq('w03d06-g-e8', 'grammar', 'plural', L('How do you count people?', 'Đếm người thế nào?'), ['vingt gens', 'vingt personnes', 'vingt personne'], 1, L('vingt personnes.', 'vingt personnes.')),
      ],
    },
    {
      id: 'w03d06-listen', type: 'listening', skill: 'listening', minutes: { 45: 8, 60: 11 }, outcomes: ['o-w3-plural', 'o-w3-describe'],
      title: L('Listening check', 'Kiểm tra nghe'),
      steps: [
        { id: 'w03d06-l-d1', kind: 'dialogue', heading: L('Visiting the flat-share', 'Đi xem căn hộ ở ghép'), context: L('Sofia shows the free room to Mei.', 'Sofia cho Mei xem phòng còn trống.'), lines: [
          { sp: 'Sofia', fr: 'Voilà la chambre. Il y a un lit, une armoire et un bureau.', en: 'Here’s the room. There’s a bed, a wardrobe and a desk.', vi: 'Phòng đây. Có một cái giường, một tủ quần áo và một bàn làm việc.' },
          { sp: 'Mei', fr: 'Elle est grande ! Et la salle de bains ?', en: 'It’s big! And the bathroom?', vi: 'Rộng quá! Còn phòng tắm thì sao?' },
          { sp: 'Sofia', fr: 'Il y a deux salles de bains. La cuisine est à côté du salon.', en: 'There are two bathrooms. The kitchen is next to the living room.', vi: 'Có hai phòng tắm. Nhà bếp ở cạnh phòng khách.' },
          { sp: 'Mei', fr: 'Et les animaux ? J’ai un chat.', en: 'And animals? I have a cat.', vi: 'Còn thú nuôi thì sao? Mình có một con mèo.' },
          { sp: 'Sofia', fr: 'Pas de problème : Paul a un chat aussi, Moka !', en: 'No problem: Paul has a cat too, Moka!', vi: 'Không sao: Paul cũng có một con mèo, Moka!' }],
          glossary: [['une armoire', L('a wardrobe', 'tủ quần áo')], ['à côté du', L('next to the', 'bên cạnh')], ['Pas de problème', L('No problem', 'Không sao')]] },
        mcq('w03d06-l-q1', 'listening', 'home', L('What is in the room?', 'Trong phòng có gì?'), ['A bed, a wardrobe and a desk', 'A bed, a table and two chairs', 'A desk and a lamp'], 0,
          L('un lit, une armoire et un bureau.', 'un lit, une armoire et un bureau.'), { optionsVi: ['Một giường, một tủ quần áo và một bàn làm việc', 'Một giường, một bàn và hai ghế', 'Một bàn làm việc và một đèn'] }),
        mcq('w03d06-l-q2', 'listening', 'plural', L('How many bathrooms are there?', 'Có bao nhiêu phòng tắm?'), ['One', 'Three', 'Two'], 2, L('deux salles de bains.', 'deux salles de bains.'), { optionsVi: ['Một', 'Ba', 'Hai'] }),
        mcq('w03d06-l-q3', 'listening', 'avoir', L('Who has a cat?', 'Ai có mèo?'), ['Only Mei', 'Mei and Paul', 'Sofia'], 1, L('J’ai un chat … Paul a un chat aussi.', 'J’ai un chat … Paul a un chat aussi.'), { optionsVi: ['Chỉ Mei', 'Mei và Paul', 'Sofia'] }),
        dictation('w03d06-l-dict1', 'Il y a deux salles de bains.', L('salles with -s; bains already ends in -s.', 'salles có -s; bains vốn đã có -s.')),
      ],
    },
    {
      id: 'w03d06-read', type: 'reading', skill: 'reading', minutes: { 45: 7, 60: 9 }, outcomes: ['o-w3-describe'],
      title: L('Reading check', 'Kiểm tra đọc'),
      steps: [
        { id: 'w03d06-r-text', kind: 'reading', heading: L('Objets trouvés', 'Objets trouvés'), words: 56, origin: 'original',
          paras: [
            'Université Lyon 2 — {{Objets trouvés|a-objets}}, semaine du 12 au 18.',
            'Salle 104 : un parapluie noir, des lunettes, deux cahiers.',
            'Bibliothèque : un portefeuille (avec une carte d’étudiant), trois livres de français.',
            '{{Cafétéria|a-cafet}} : une clé USB, des clés de voiture, un téléphone.',
            'Contact : accueil, {{rez-de-chaussée|a-rdc}}.'],
          annotations: {
            'a-objets': { fr: 'les objets trouvés', en: 'lost property (literally: found objects)', vi: 'đồ thất lạc (nghĩa đen: đồ tìm thấy)', note: null },
            'a-cafet': { fr: 'la cafétéria', en: 'the cafeteria', vi: 'căng tin', note: null },
            'a-rdc': { fr: 'le rez-de-chaussée', en: 'the ground floor', vi: 'tầng trệt', note: null } } },
        mcq('w03d06-r-q1', 'reading', 'objects', L('Minh lost his wallet. Where can it be?', 'Minh làm mất ví. Ví có thể ở đâu?'), ['Room 104', 'The cafeteria', 'The library'], 2, L('Bibliothèque : un portefeuille.', 'Bibliothèque : un portefeuille.'), { optionsVi: ['Phòng 104', 'Căng tin', 'Thư viện'] }),
        mcq('w03d06-r-q2', 'reading', 'objects', L('What was found in the cafeteria?', 'Ở căng tin tìm thấy gì?'), ['An umbrella and glasses', 'A USB key, car keys and a phone', 'Three French books'], 1,
          L('une clé USB, des clés de voiture, un téléphone.', 'une clé USB, des clés de voiture, un téléphone.'), { optionsVi: ['Một cái ô và kính', 'Một USB, chìa khóa xe và một điện thoại', 'Ba quyển sách tiếng Pháp'] }),
        mcq('w03d06-r-q3', 'reading', 'home', L('Where is the reception?', 'Quầy lễ tân ở đâu?'), ['On the ground floor', 'In room 104', 'In the library'], 0, L('accueil, rez-de-chaussée.', 'accueil, rez-de-chaussée.'), { optionsVi: ['Ở tầng trệt', 'Ở phòng 104', 'Ở thư viện'] }),
      ],
    },
    {
      id: 'w03d06-produce', type: 'production', skill: 'writing', minutes: { 45: 10, 60: 14 }, outcomes: ['o-w3-describe'],
      title: L('Writing and speaking check', 'Kiểm tra viết và nói'),
      steps: [
        { id: 'w03d06-w1', kind: 'write', skill: 'writing',
          prompt: L('You lost your bag. Write a message to lost property (3–4 sentences): what the bag is like and what is inside.', 'Bạn bị mất túi. Viết tin nhắn cho bộ phận đồ thất lạc (3–4 câu): túi như thế nào và trong túi có gì.'),
          model: 'Bonjour, je cherche mon sac. C’est un sac noir. Dans le sac, il y a un ordinateur, des lunettes, deux cahiers et mon portefeuille. Merci beaucoup !',
          hints: [
            { re: '\\bje cherche\\b', label: L('je cherche found.', 'Đã có je cherche.'), miss: L('Say what you are looking for: je cherche…', 'Nói bạn đang tìm gì: je cherche…') },
            { re: '(il y a|j[\'’]ai)', label: L('Contents listed.', 'Đã liệt kê đồ bên trong.'), miss: L('List what is inside: il y a…', 'Liệt kê đồ bên trong: il y a…') },
            { re: '\\bdes\\s+[a-zé]+(s|x)\\b', label: L('Plural with des found.', 'Đã có số nhiều với des.'), miss: L('Include a plural: des + noun + s/x.', 'Có một danh từ số nhiều: des + danh từ + s/x.') }],
          checklist: [L('Polite greeting and thanks.', 'Có lời chào và cảm ơn lịch sự.'), L('Correct articles and genders.', 'Mạo từ và giống đúng.'), L('Plural spellings checked.', 'Đã kiểm tra cách viết số nhiều.')] },
        { id: 'w03d06-s1', kind: 'speak', skill: 'speaking',
          prompt: L('Describe your room in 3–4 sentences: size, furniture, objects.', 'Miêu tả phòng của bạn trong 3–4 câu: kích thước, đồ đạc, đồ vật.'),
          question: 'Ta chambre est comment ?', reference: 'Ma chambre est petite, mais jolie. Il y a un lit, un bureau et une lampe. Sur le bureau, il y a des livres et mon ordinateur.' },
      ],
    },
    {
      id: 'w03d06-check', type: 'consolidation', skill: 'review', minutes: { 45: 10, 60: 13 }, outcomes: ['o-w3-articles', 'o-w3-plural'],
      title: L('Week 3 check', 'Kiểm tra tuần 3'),
      steps: [
        info('w03d06-c-intro', L('Your week 3 check', 'Bài kiểm tra tuần 3'), [
          { t: 'p', text: L('Ten questions. Aim for at least seven correct. This is a self-check for practice, not an official test.', 'Mười câu hỏi. Hãy cố gắng đúng ít nhất bảy câu. Đây là bài tự kiểm tra để luyện tập, không phải bài thi chính thức.') },
        ]),
        mcq('w03d06-c1', 'grammar', 'articles', L('… chaise', '… chaise'), ['une', 'un'], 0, L('une chaise.', 'une chaise.')),
        mcq('w03d06-c2', 'grammar', 'articles', L('… homme', '… homme'), ['le', 'la', 'l’'], 2, L('Mute h: l’homme.', 'h câm: l’homme.')),
        text('w03d06-c3', 'grammar', 'plural', L('Plural: le jeu → les ___', 'Số nhiều: le jeu → les ___'), ['jeux'], L('-eu → -eux.', '-eu → -eux.'), { frame: 'les ___' }),
        text('w03d06-c4', 'grammar', 'plural', L('Plural: la maison → les ___', 'Số nhiều: la maison → les ___'), ['maisons'], L('Regular: + s.', 'Có quy tắc: + s.'), { frame: 'les ___' }),
        mcq('w03d06-c5', 'listening', 'plural', L('Listen. Singular or plural?', 'Nghe. Số ít hay số nhiều?'), ['singular', 'plural'], 1, L('[le.za.ni.mo]: les animaux.', '[le.za.ni.mo]: les animaux.'), { audio: 'les animaux', optionsVi: ['số ít', 'số nhiều'] }),
        mcq('w03d06-c6', 'grammar', 'gender', L('Which word is feminine?', 'Từ nào là giống cái?'), ['le bureau', 'le moment', 'la nationalité'], 2, L('-té: feminine.', '-té: giống cái.')),
        mcq('w03d06-c7', 'grammar', 'cest-cesont', L('Qu’est-ce que c’est ? — … des tasses.', 'Qu’est-ce que c’est ? — … des tasses.'), ['C’est', 'Ce sont'], 1, L('Plural: ce sont.', 'Số nhiều: ce sont.')),
        text('w03d06-c8', 'grammar', 'articles', L('Translate: “I’m looking for a key.”', 'Dịch: “Tôi đang tìm một chìa khóa.”'), ['Je cherche une clé.', 'Je cherche une clef.'], L('une clé (f).', 'une clé (c).')),
        mcq('w03d06-c9', 'grammar', 'gender', L('le livre or la livre: which means “the book”?', 'le livre hay la livre: cái nào nghĩa là “quyển sách”?'), ['la livre', 'le livre'], 1, L('le livre = the book.', 'le livre = quyển sách.')),
        mcq('w03d06-c10', 'grammar', 'avoir', L('Review from week 2: Les voisins … trois enfants.', 'Ôn tuần 2: Les voisins … trois enfants.'), ['ont', 'sont', 'a'], 0, L('avoir: ils ont.', 'avoir: ils ont.')),
      ],
    },
  ],
};

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-11-29', by: 'Claude (AI acting as French teacher) + automated QA', notes: 'Checked against docs/CHARACTERS.md; no corrections needed.' };

require('./_culture')(day);
module.exports = day;
