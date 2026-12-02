// Week 45 · Day 4 — Grammar and writing: the formal letter — layout (sender, addressee, place and date, Objet), formule d'appel (Madame, Monsieur,), opening (Je me permets de vous écrire afin de…, Suite à…), request in the conditionnel (Je souhaiterais, Pourriez-vous…), closing (Dans l'attente de votre réponse…), formule de politesse (Je vous prie d'agréer…). Culture: Madame de Sévigné and the art of letters (seventeenth century). AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-expediteur', fr: 'expéditeur / expéditrice', pos: 'noun', gender: 'm', article: 'l’', plural: 'expéditeurs', ipa: 'ɛks.pe.di.tœʁ', en: 'sender', vi: 'người gửi',
    ex: { fr: 'L’adresse de l’expéditeur est en haut à gauche.', en: 'The sender’s address is at the top left.', vi: 'Địa chỉ người gửi ở góc trên bên trái.' }, note: null },
  { id: 'v-se-permettre', fr: 'se permettre de', pos: 'verb', ipa: 'sə pɛʁ.mɛtʁ də', en: 'to take the liberty of (polite opening)', vi: 'xin mạn phép (mở đầu lịch sự)',
    ex: { fr: 'Je me permets de vous écrire au sujet des Journées du patrimoine.', en: 'I am writing to you about the Heritage Days.', vi: 'Tôi xin mạn phép viết thư cho ông/bà về Ngày Di sản.' }, note: L('Conjugated like mettre (week 40): je me permets.', 'Chia như mettre (tuần 40): je me permets.') },
  { id: 'v-dans-lattente', fr: 'dans l’attente de', pos: 'expression', ipa: 'dɑ̃ la.tɑ̃t də', en: 'looking forward to, awaiting', vi: 'trong khi chờ đợi',
    ex: { fr: 'Dans l’attente de votre réponse, je vous prie d’agréer…', en: 'Looking forward to your reply, please accept…', vi: 'Trong khi chờ hồi âm của ông/bà, xin ông/bà nhận…' }, note: null },
  { id: 'v-agreer', fr: 'agréer', pos: 'verb', ipa: 'a.ɡʁe.e', en: 'to accept (only in the closing formula of a formal letter)', vi: 'chấp nhận (chỉ dùng trong câu kết thư trang trọng)',
    ex: { fr: 'Je vous prie d’agréer, Madame, l’expression de mes salutations distinguées.', en: 'Yours faithfully (literally: please accept, Madam, the expression of my distinguished greetings).', vi: 'Kính thư (nghĩa đen: xin bà nhận lời chào trân trọng của tôi).' }, note: L('Recognised in week 34; now you write it.', 'Đã nhận biết ở tuần 34; giờ bạn tự viết.') },
  { id: 'v-groupe', fr: 'au nom de', pos: 'expression', ipa: 'o nɔ̃ də', en: 'on behalf of', vi: 'thay mặt cho',
    ex: { fr: 'J’écris au nom de la classe de Mme Dubois.', en: 'I am writing on behalf of Mme Dubois’s class.', vi: 'Tôi viết thay mặt lớp của cô Dubois.' }, note: null },
];

const day = {
  ...meta(45, 4, 'b2', L('« Je vous prie d’agréer… » — writing a formal letter', '« Xin ông/bà nhận… » — viết thư trang trọng')),
  prerequisites: ['fr-b2-w45-d03'],
  outcomes: [
    { id: 'o-lettre-formelle', ...L('Lay out and write a formal letter: sender, addressee, place and date, Objet, Madame, Monsieur, opening, request in the conditionnel, closing, formule de politesse.', 'Trình bày và viết một lá thư trang trọng: người gửi, người nhận, nơi và ngày, Objet, Madame, Monsieur, mở đầu, lời đề nghị ở conditionnel, kết, công thức lịch sự.') },
    { id: 'o-demande-polie', ...L('Make a polite formal request: Je souhaiterais…, Pourriez-vous…, Je vous serais reconnaissant(e) de…', 'Đưa ra lời đề nghị trang trọng lịch sự: Je souhaiterais…, Pourriez-vous…, Je vous serais reconnaissant(e) de…') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w45d04-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 6, 60: 8 }, outcomes: ['o-lettre-formelle'],
      title: L('New words: the parts of a letter', 'Từ mới: các phần của một lá thư'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w45d04-v-match', 'vocabulary', 'register', L('Match each word with its meaning.', 'Nối mỗi từ với nghĩa của nó.'),
          [['le destinataire', L('addressee', 'người nhận')], ['l’expéditeur', L('sender', 'người gửi')], ['se permettre de', L('to take the liberty of', 'xin mạn phép')], ['afin de', L('in order to', 'nhằm')],
           ['dans l’attente de', L('looking forward to', 'trong khi chờ')], ['agréer', L('to accept (closing formula)', 'chấp nhận (câu kết)')], ['au nom de', L('on behalf of', 'thay mặt')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w45d04-v-e1', 'vocabulary', 'register', L('Who is « le destinataire » of a letter?', '« le destinataire » của một lá thư là ai?'), ['the person who writes it', 'the postman', 'the person who receives it'], 2, L('destinataire = addressee; expéditeur = sender.', 'destinataire = người nhận; expéditeur = người gửi.'), { optionsVi: ['người viết thư', 'người đưa thư', 'người nhận thư'] }),
      ],
    },
    {
      id: 'w45d04-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 13, 60: 17 }, outcomes: ['o-lettre-formelle', 'o-demande-polie'],
      title: L('Grammar: the architecture of a formal letter', 'Ngữ pháp: cấu trúc của một lá thư trang trọng'),
      grammarTopic: { id: 'g-lettre-formelle', level: 'b2', title: L('The formal letter: layout, opening, request in the conditionnel, closing and formule de politesse', 'Thư trang trọng: bố cục, mở đầu, lời đề nghị ở conditionnel, phần kết và công thức lịch sự') },
      steps: [
        info('w45d04-g-i1', L('Seven parts, always in the same order', 'Bảy phần, luôn theo cùng thứ tự'), [
          { t: 'table', head: [L('Part', 'Phần'), L('What to write', 'Viết gì')], rows: [
            [L('1. Sender (top left)', '1. Người gửi (trên bên trái)'), 'Linh Nguyen, 12 rue …, 69004 Lyon'],
            [L('2. Addressee (right)', '2. Người nhận (bên phải)'), 'Mairie de Lyon, Service du patrimoine'],
            [L('3. Place and date (right)', '3. Nơi và ngày (bên phải)'), 'Lyon, le 2 septembre 2027'],
            [L('4. Objet', '4. Objet (Về việc)'), 'Objet : réservation d’une visite guidée'],
            [L('5. Formule d’appel', '5. Lời xưng hô'), L('Madame, Monsieur, (if you do not know the name) · Madame la Directrice,', 'Madame, Monsieur, (nếu không biết tên người nhận) · Madame la Directrice,')],
            [L('6. Body: why → what → closing', '6. Thân thư: vì sao → điều gì → kết'), 'Je me permets de vous écrire afin de… · Je souhaiterais… · Dans l’attente de votre réponse,'],
            [L('7. Formule de politesse + signature', '7. Công thức lịch sự + chữ ký'), 'Je vous prie d’agréer, Madame, Monsieur, l’expression de mes salutations distinguées.']] },
          { t: 'p', text: L('The request goes in the conditionnel, the politeness of week 27: « Je souhaiterais réserver… », « Pourriez-vous m’indiquer… ? », « Je vous serais reconnaissant(e) de bien vouloir… ». The formule de politesse repeats the formule d’appel exactly: if you began with « Madame, Monsieur, », you end with « …agréer, Madame, Monsieur, l’expression… ».', 'Lời đề nghị dùng conditionnel, phép lịch sự của tuần 27: « Je souhaiterais réserver… », « Pourriez-vous m’indiquer… ? », « Je vous serais reconnaissant(e) de bien vouloir… ». Công thức lịch sự lặp lại đúng lời xưng hô: nếu mở đầu bằng « Madame, Monsieur, », thì kết thúc bằng « …agréer, Madame, Monsieur, l’expression… ».') },
          { t: 'p', text: L('Culture inside the grammar: the French have treated the letter as an art since the seventeenth century. Madame de Sévigné wrote hundreds of letters, above all to her daughter, full of court news and feeling; they are still read at school as literature.', 'Văn hóa trong ngữ pháp: người Pháp coi lá thư là một nghệ thuật từ thế kỷ XVII. Madame de Sévigné đã viết hàng trăm lá thư, nhất là gửi con gái, đầy tin tức triều đình và cảm xúc; đến nay chúng vẫn được học ở trường như văn chương.') },
          { t: 'mistakes', rows: [
            ['Cher Monsieur le Maire,', 'Monsieur le Maire,', L('No « cher » with a title when you do not know the person.', 'Không dùng « cher » trước chức danh khi bạn không quen người nhận.')],
            ['Je veux réserver une visite.', 'Je souhaiterais réserver une visite.', L('A request in the conditionnel.', 'Lời đề nghị ở conditionnel.')],
            ['Bisous, Linh', 'Je vous prie d’agréer, Madame, Monsieur, l’expression de mes salutations distinguées.', L('A formal closing, never bisous.', 'Kết thư trang trọng, không bao giờ bisous.')]] },
        ]),
        mcq('w45d04-g-e1', 'grammar', 'register', L('You don’t know the name of the person. You begin with…', 'Bạn không biết tên người nhận. Bạn mở đầu bằng…'), ['Cher ami,', 'Salut,', 'Madame, Monsieur,'], 2, L('Madame, Monsieur, — the neutral formal greeting.', 'Madame, Monsieur, — lời xưng hô trang trọng trung tính.')),
        mcq('w45d04-g-e2', 'grammar', 'register', L('« Je … réserver une visite pour neuf personnes. » (polite request in a formal letter)', '« Je … réserver une visite pour neuf personnes. » (lời đề nghị lịch sự trong thư trang trọng) (Tôi muốn đặt một chuyến tham quan cho chín người.)'), ['veux', 'souhaiterais', 'souhaiterai'], 1, L('A polite request → conditionnel: je souhaiterais.', 'Lời đề nghị lịch sự → conditionnel: je souhaiterais.')),
        text('w45d04-g-e3', 'grammar', 'register', L('Complete the opening: « Je me ___ de vous écrire afin de réserver une visite. »', 'Hoàn thành câu mở đầu: « Je me ___ de vous écrire afin de réserver une visite. »'), ['permets'], L('se permettre de: je me permets.', 'se permettre de: je me permets.'), { frame: 'Je me ___ de vous écrire afin de réserver une visite.' }),
        order('w45d04-g-e4', 'grammar', 'register', L('Put the parts of the letter in order.', 'Sắp xếp các phần của lá thư theo thứ tự.'),
          ['Objet : réservation', 'Madame, Monsieur,', 'Je me permets de vous écrire…', 'Je vous prie d’agréer…'], L('Objet → greeting → body → formule de politesse.', 'Objet → lời xưng hô → thân thư → công thức lịch sự.'), ['Je vous prie d’agréer…', 'Madame, Monsieur,', 'Je me permets de vous écrire…', 'Objet : réservation']),
        mcq('w45d04-g-e5', 'grammar', 'register', L('You began with « Madame la Directrice, ». You end with…', 'Bạn mở đầu bằng « Madame la Directrice, ». Bạn kết thúc bằng…'), ['…agréer, Madame, Monsieur, l’expression…', '…agréer, Madame la Directrice, l’expression…', '…Cordialement, Madame la Directrice.'], 1, L('Repeat the formule d’appel exactly.', 'Lặp lại đúng lời xưng hô.')),
        mcq('w45d04-g-e6', 'grammar', 'register', L('« Pourriez-vous m’… les horaires des visites ? »', '« Pourriez-vous m’… les horaires des visites ? »'), ['indiquez', 'indiquer', 'indiquiez'], 1, L('Pourriez-vous + infinitive.', 'Pourriez-vous + nguyên mẫu.')),
        match('w45d04-g-e7', 'grammar', 'register', L('Match each part with its formula.', 'Nối mỗi phần với công thức của nó.'),
          [['Je me permets de vous écrire afin de…', L('the opening', 'câu mở đầu')], ['Je vous serais reconnaissant de…', L('the request', 'lời đề nghị')], ['Dans l’attente de votre réponse,', L('the closing sentence', 'câu kết thư')], ['Je vous prie d’agréer…', L('the formule de politesse', 'công thức lịch sự')]],
          L('Learn these four by heart: they serve in every formal letter, and at the DELF.', 'Học thuộc bốn công thức này: dùng được trong mọi thư trang trọng, và trong kỳ thi DELF.')),
        mcq('w45d04-g-e8', 'grammar', 'si-clauses', L('Review (week 43): « Je vous serais reconnaissante si vous … me répondre avant le 15. »', 'Ôn (tuần 43): « Je vous serais reconnaissante si vous … me répondre avant le 15. »'), ['pourriez', 'pouviez', 'pourrez'], 1, L('si + imparfait → conditionnel: si vous pouviez.', 'si + imparfait → conditionnel: si vous pouviez.')),
      ],
    },
    {
      id: 'w45d04-read', type: 'reading', skill: 'reading', minutes: { 45: 8, 60: 10 }, outcomes: ['o-lettre-formelle'],
      title: L('Reading: Mme Dubois’s advice and Linh’s letter', 'Đọc: lời khuyên của cô Dubois và lá thư của Linh'),
      steps: [
        { id: 'w45d04-r-d1', kind: 'dialogue', heading: L('« Pas de “cher” devant “Monsieur le Maire” ! »', '« Không dùng “cher” trước “Monsieur le Maire”! »'), context: L('Thursday 2 September, 18 h, at Karim’s café. The class wants to visit the hôtel de ville for the Journées du patrimoine. Linh writes the letter; Mme Dubois reads it (vous with Linh).', 'Thứ năm, ngày 2 tháng chín, 18 giờ, ở quán cà phê của Karim. Cả lớp muốn tham quan tòa thị chính dịp Ngày Di sản. Linh viết thư; cô Dubois đọc (xưng vous với Linh).'), lines: [
          { sp: 'Linh', fr: 'J’ai commencé par « Cher Monsieur le Maire »…', en: 'I started with “Dear Mr Mayor”…', vi: 'Em đã mở đầu bằng « Thưa ông thị trưởng thân mến »…' },
          { sp: 'Mme Dubois', fr: 'Pas de « cher » : vous ne connaissez pas le maire ! Et vous écrivez au service du patrimoine, pas au maire lui-même. « Madame, Monsieur, » suffit.', en: 'No “cher”: you don’t know the mayor! And you’re writing to the heritage department, not to the mayor himself. “Madame, Monsieur,” is enough.', vi: 'Không dùng « cher »: em đâu có quen ông thị trưởng! Và em viết cho phòng di sản, chứ không phải cho chính ông thị trưởng. « Madame, Monsieur, » là đủ.' },
          { sp: 'Linh', fr: 'Et pour demander ? « Je veux réserver » ?', en: 'And to ask? “I want to book”?', vi: 'Còn để đề nghị thì sao ạ? « Je veux réserver » ạ?' },
          { sp: 'Mme Dubois', fr: 'Trop direct. Le conditionnel est votre ami : « Je souhaiterais réserver… », « Pourriez-vous… ? ». Madame de Sévigné aurait été plus élégante encore, mais on ne vous en demande pas tant !', en: 'Too direct. The conditionnel is your friend: “I would like to book…”, “Could you…?”. Madame de Sévigné would have been even more elegant, but nobody asks that much of you!', vi: 'Quá thẳng. Conditionnel là bạn của em: « Je souhaiterais réserver… », « Pourriez-vous… ? ». Madame de Sévigné hẳn còn thanh lịch hơn nữa, nhưng không ai đòi hỏi em đến mức đó!' }],
          glossary: [['le maire', L('the mayor', 'thị trưởng')], ['le service du patrimoine', L('the heritage department', 'phòng di sản')], ['tant', L('so much', 'nhiều đến thế')]] },
        { id: 'w45d04-r-text1', kind: 'reading', heading: L('Linh’s letter, final version', 'Lá thư của Linh, bản cuối'), words: 122, origin: 'original',
          intro: L('Sent by email on Thursday 2 September, in the evening.', 'Gửi qua email tối thứ năm, ngày 2 tháng chín.'),
          paras: [
            'Linh Nguyen — Lyon — Mairie de Lyon, Service du patrimoine — Lyon, le 2 septembre 2027',
            'Objet : réservation d’une visite guidée',
            'Madame, Monsieur,',
            'Au nom de la classe de français de Mme Dubois, je me permets de vous écrire afin de réserver une visite guidée de l’hôtel de ville, à l’occasion des Journées européennes du patrimoine.',
            'Nous souhaiterions participer à la visite du samedi 18 septembre, à 10 h, pour un groupe de neuf personnes. Pourriez-vous nous confirmer que des places sont encore disponibles ? Je vous serais également reconnaissante de bien vouloir m’indiquer si nous pouvons venir avec de petits sacs à dos.',
            'Dans l’attente de votre réponse, je vous prie d’agréer, Madame, Monsieur, l’expression de mes salutations distinguées.',
            'Linh Nguyen'],
          annotations: {} },
        mcq('w45d04-r-q1', 'reading', 'register', L('Why does Linh write « Au nom de la classe »?', 'Vì sao Linh viết « Au nom de la classe »?'), ['She writes on behalf of the whole class', 'She is the teacher', 'She wants to visit alone'], 0, L('au nom de = on behalf of.', 'au nom de = thay mặt.'), { optionsVi: ['Cô viết thay mặt cả lớp', 'Cô là giáo viên', 'Cô muốn đi một mình'] }),
        mcq('w45d04-r-q2', 'reading', 'register', L('What does she ask in the second paragraph?', 'Cô đề nghị gì ở đoạn thứ hai?'), ['Two things: to confirm places are free, and whether they may bring small backpacks', 'Only the price', 'To change the date'], 0, L('Pourriez-vous… ? Je vous serais également reconnaissante de…', 'Pourriez-vous… ? Je vous serais également reconnaissante de…'), { optionsVi: ['Hai điều: xác nhận còn chỗ, và có được mang ba lô nhỏ không', 'Chỉ hỏi giá', 'Đổi ngày'] }),
        mcq('w45d04-r-q3', 'reading', 'register', L('Is Linh’s letter sent before the mairie’s deadline (15 September)?', 'Lá thư của Linh có được gửi trước hạn của tòa thị chính (15 tháng chín) không?'), ['Yes, on 2 September', 'No, it is late'], 0, L('Sent on 2 September — well before the 15th.', 'Gửi ngày 2 tháng chín — trước ngày 15 khá lâu.'), { optionsVi: ['Có, ngày 2 tháng chín', 'Không, gửi muộn'] }),
      ],
    },
    {
      id: 'w45d04-produce', type: 'production', skill: 'writing', minutes: { 45: 12, 60: 16 }, outcomes: ['o-lettre-formelle', 'o-demande-polie'],
      title: L('Writing: your formal letter', 'Viết: lá thư trang trọng của bạn'),
      steps: [
        info('w45d04-w-plan', L('Plan before you write', 'Lập dàn ý trước khi viết'), [
          { t: 'table', head: [L('Part', 'Phần'), L('Content', 'Nội dung')], rows: [
            [L('Layout', 'Bố cục'), L('sender, addressee, place and date, Objet', 'người gửi, người nhận, nơi và ngày, Objet')],
            [L('Paragraph 1', 'Đoạn 1'), L('who you are and why you write (je me permets de… afin de…)', 'bạn là ai và vì sao viết (je me permets de… afin de…)')],
            [L('Paragraph 2', 'Đoạn 2'), L('your request(s) in the conditionnel (je souhaiterais, pourriez-vous, je vous serais reconnaissant(e) de…)', 'lời đề nghị ở conditionnel (je souhaiterais, pourriez-vous, je vous serais reconnaissant(e) de…)')],
            [L('Closing', 'Kết'), L('dans l’attente de… + formule de politesse matching the formule d’appel', 'dans l’attente de… + công thức lịch sự khớp với lời xưng hô')]] },
        ]),
        { id: 'w45d04-w1', kind: 'write', skill: 'writing',
          prompt: L('Write a formal letter (130–170 words) to a French museum or château of your choice (for example the château de Versailles or the musée de l’Orangerie) to ask about a group visit: date, number of people, one practical question. Follow the plan; use the conditionnel for your requests.', 'Viết một lá thư trang trọng (130–170 từ) gửi một bảo tàng hoặc lâu đài Pháp bạn chọn (ví dụ lâu đài Versailles hoặc bảo tàng Orangerie) để hỏi về chuyến tham quan theo nhóm: ngày, số người, một câu hỏi thực tế. Theo dàn ý; dùng conditionnel cho lời đề nghị.'),
          model: 'Linh Nguyen\nLyon\n\nMusée de l’Orangerie\nService des groupes\nParis\n\nLyon, le 3 septembre 2027\n\nObjet : demande d’information pour une visite de groupe\n\nMadame, Monsieur,\n\nJe me permets de vous écrire au nom d’un groupe d’étudiants en français de Lyon, afin d’organiser une visite de votre musée. Nous avons étudié les Nymphéas de Claude Monet cet été, et nous souhaiterions maintenant les voir en vrai. Pour la plupart d’entre nous, ce sera notre première visite dans un musée parisien.\n\nNous aimerions venir le samedi 16 octobre, en fin de matinée, à huit personnes. Pourriez-vous m’indiquer si une réservation est nécessaire pour un groupe de cette taille ? Je vous serais également reconnaissante de bien vouloir me préciser les tarifs pour les étudiants. Enfin, serait-il possible de réserver une visite guidée en français, pour un groupe d’étudiants étrangers ?\n\nDans l’attente de votre réponse, je vous prie d’agréer, Madame, Monsieur, l’expression de mes salutations distinguées.\n\nLinh Nguyen',
          hints: [{ re: "(?<![a-zà-ÿœ])objet ?:", label: L('An Objet line.', 'Dòng Objet.'), miss: L('Add « Objet : … ».', 'Thêm « Objet : … ».') },
            { re: "(?<![a-zà-ÿœ])(madame, monsieur|madame la [a-zà-ÿœ]+|monsieur le [a-zà-ÿœ]+),", label: L('A formule d’appel.', 'Lời xưng hô.'), miss: L('Begin with Madame, Monsieur,', 'Mở đầu bằng Madame, Monsieur,') },
            { re: "(?<![a-zà-ÿœ])(souhaiterais|souhaiterions|aimerais|aimerions|pourriez-vous|serais reconnaissante?)", label: L('A request in the conditionnel.', 'Lời đề nghị ở conditionnel.'), miss: L('Ask in the conditionnel: je souhaiterais, pourriez-vous…', 'Đề nghị bằng conditionnel: je souhaiterais, pourriez-vous…') },
            { re: "(?<![a-zà-ÿœ])agréer", label: L('A formule de politesse.', 'Công thức lịch sự.'), miss: L('End with Je vous prie d’agréer…', 'Kết bằng Je vous prie d’agréer…') }],
          checklist: [L('The formule de politesse repeats the formule d’appel.', 'Công thức lịch sự lặp lại lời xưng hô.'), L('No cher with a title for someone you don’t know; no bisous.', 'Không dùng cher với chức danh khi không quen người nhận; không bisous.'), L('130–170 words (without the addresses).', '130–170 từ (không tính địa chỉ).')] },
      ],
    },
    {
      id: 'w45d04-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 6, 60: 9 }, outcomes: ['o-lettre-formelle'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        mcq('w45d04-c1', 'grammar', 'register', L('Where does the place and date go in a French formal letter?', 'Nơi và ngày đặt ở đâu trong thư trang trọng tiếng Pháp?'), ['At the bottom, after the signature', 'At the top right, before the Objet', 'Nowhere'], 1, L('Lyon, le 2 septembre 2027 — top right.', 'Lyon, le 2 septembre 2027 — góc trên bên phải.'), { optionsVi: ['Ở cuối, sau chữ ký', 'Ở góc trên bên phải, trước dòng Objet', 'Không ở đâu cả'] }),
        mcq('w45d04-c2', 'grammar', 'register', L('Which closing is NOT suitable for a formal letter to a museum?', 'Câu kết nào KHÔNG phù hợp với thư trang trọng gửi bảo tàng?'), ['Je vous prie d’agréer, Madame, Monsieur, l’expression de mes salutations distinguées.', 'Bisous et à bientôt !', 'Veuillez agréer, Madame, Monsieur, mes salutations distinguées.'], 1, L('Bisous is for friends and family.', 'Bisous dành cho bạn bè và gia đình.')),
        mcq('w45d04-c3', 'vocabulary', 'culture', L('Madame de Sévigné is famous for…', 'Madame de Sévigné nổi tiếng vì…'), ['her letters (seventeenth century), above all to her daughter', 'her novels about Napoleon', 'a cake'], 0, L('Hundreds of letters, read today as literature.', 'Hàng trăm lá thư, ngày nay được đọc như văn chương.'), { optionsVi: ['những lá thư của bà (thế kỷ XVII), nhất là gửi con gái', 'các tiểu thuyết về Napoléon', 'một loại bánh'] }),
        text('w45d04-c4', 'grammar', 'register', L('Complete: « Dans l’___ de votre réponse, je vous prie d’agréer… »', 'Hoàn thành: « Dans l’___ de votre réponse, je vous prie d’agréer… »'), ['attente'], L('dans l’attente de = looking forward to.', 'dans l’attente de = trong khi chờ đợi.'), { frame: 'Dans l’___ de votre réponse, je vous prie d’agréer…' }),
      ],
    },
  ],
};

day.provenance.created = '2026-12-02';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-12-02', by: 'Claude (AI acting as French teacher) + automated QA', notes: "The formal letter: layout, Objet, formule d'appel, Je me permets de… afin de…, requests in the conditionnel, Dans l'attente de…, Je vous prie d'agréer… Story: Linh writes to the mairie's heritage department (Thursday 2 September) for a visit of the hôtel de ville. Culture: Madame de Sévigné and the art of letters. Review: the letter was dated 3 September against the dialogue → 2 September throughout; a conditionnel item lacked a politeness cue (« je veux » was grammatical); « no cher with a title » too absolute → when you do not know the person; titles capitalised (Monsieur le Maire, Madame la Directrice); a text item gave its answer in the cue → MCQ; the model was under the task's minimum length → lengthened; a hint regex rejected « Monsieur le Directeur, »; duplicate words (destinataire, afin de) removed; a match exercise had English on the French side." };

module.exports = day;
