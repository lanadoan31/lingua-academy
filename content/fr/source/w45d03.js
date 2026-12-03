// Week 45 · Day 3 — Reading: the formulas of administrative French — suite à, à compter du, conformément à, en vue de + noun; nous avons le plaisir de, nous vous informons que, il convient de, veuillez + infinitive. Texts: the language school's letter with the certificates, the mairie's notice for the Journées européennes du patrimoine (18–19 September 2027), a médiathèque note on the ordinance of Villers-Cotterêts (1539) and the Cité internationale de la langue française (2023). AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-suite-a', fr: 'suite à', pos: 'expression', ipa: 'sɥit a', en: 'following (formal)', vi: 'tiếp theo, sau (trang trọng)',
    ex: { fr: 'Suite à votre examen, nous vous envoyons votre attestation.', en: 'Following your exam, we are sending you your certificate.', vi: 'Sau kỳ thi của anh/chị, chúng tôi gửi anh/chị giấy chứng nhận.' }, note: L('Administrative style; in careful writing many prefer « à la suite de ».', 'Văn phong hành chính; khi viết cẩn thận nhiều người thích « à la suite de ».') },
  { id: 'v-a-compter-du', fr: 'à compter du', pos: 'expression', ipa: 'a kɔ̃.te dy', en: 'as from, starting on (a date)', vi: 'kể từ ngày',
    ex: { fr: 'À compter du 6 septembre, les cours ont lieu en salle 12.', en: 'As from 6 September, classes take place in room 12.', vi: 'Kể từ ngày 6 tháng chín, các lớp học diễn ra ở phòng 12.' }, note: null },
  { id: 'v-informer', fr: 'informer', pos: 'verb', ipa: 'ɛ̃.fɔʁ.me', en: 'to inform', vi: 'thông báo',
    ex: { fr: 'Nous vous informons que la médiathèque sera fermée lundi.', en: 'We inform you that the médiathèque will be closed on Monday.', vi: 'Chúng tôi xin thông báo thư viện sẽ đóng cửa thứ hai.' }, note: null },
  { id: 'v-il-convient', fr: 'il convient de', pos: 'expression', ipa: 'il kɔ̃.vjɛ̃ də', en: 'it is advisable to, one should (formal)', vi: 'nên, cần (trang trọng)',
    ex: { fr: 'Il convient de réserver avant le 15 septembre.', en: 'It is advisable to book before 15 September.', vi: 'Nên đặt chỗ trước ngày 15 tháng chín.' }, note: L('Formal for il faut / il vaut mieux.', 'Cách nói trang trọng của il faut / il vaut mieux.') },
  { id: 'v-veuillez', fr: 'veuillez + infinitif', pos: 'expression', ipa: 'vœ.je', en: 'please (formal imperative of vouloir)', vi: 'xin vui lòng (mệnh lệnh trang trọng của vouloir)',
    ex: { fr: 'Veuillez trouver ci-joint votre attestation.', en: 'Please find attached your certificate.', vi: 'Xin vui lòng xem chứng nhận đính kèm.' }, note: L('ci-joint = attached, enclosed.', 'ci-joint = đính kèm.') },
  { id: 'v-ordonnance-royale', fr: 'ordonnance (royale)', pos: 'noun', gender: 'f', article: 'l’', plural: 'ordonnances', ipa: 'ɔʁ.dɔ.nɑ̃s', en: 'ordinance, royal decree', vi: 'sắc lệnh (của nhà vua)',
    ex: { fr: 'L’ordonnance de Villers-Cotterêts date de 1539.', en: 'The ordinance of Villers-Cotterêts dates from 1539.', vi: 'Sắc lệnh Villers-Cotterêts có từ năm 1539.' }, note: L('The same word as a doctor’s prescription (week 20) — context decides.', 'Cùng một từ với đơn thuốc của bác sĩ (tuần 20) — ngữ cảnh quyết định.') },
  { id: 'v-visite-guidee', fr: 'visite guidée', pos: 'noun', gender: 'f', article: 'la', plural: 'visites guidées', ipa: 'vi.zit ɡi.de', en: 'guided tour', vi: 'chuyến tham quan có hướng dẫn',
    ex: { fr: 'Les visites guidées ont lieu sur réservation.', en: 'Guided tours are by booking only.', vi: 'Các chuyến tham quan có hướng dẫn cần đặt chỗ trước.' }, note: null },
];

const day = {
  ...meta(45, 3, 'b2', L('« Veuillez trouver ci-joint… » — reading administrative French', '« Xin vui lòng xem đính kèm… » — đọc tiếng Pháp hành chính')),
  prerequisites: ['fr-b2-w45-d02'],
  outcomes: [
    { id: 'o-formules', ...L('Understand the formulas of administrative letters and notices: suite à, à compter du, conformément à, en vue de, nous vous informons que, il convient de, veuillez + infinitive.', 'Hiểu các công thức trong thư và thông báo hành chính: suite à, à compter du, conformément à, en vue de, nous vous informons que, il convient de, veuillez + nguyên mẫu.') },
    { id: 'o-read-admin', ...L('Find the key information in an official text: who writes, what is decided, what you must do and by when.', 'Tìm thông tin chính trong một văn bản chính thức: ai viết, điều gì được quyết định, bạn phải làm gì và trước khi nào.') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w45d03-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 5, 60: 7 }, outcomes: ['o-formules'],
      title: L('New words: the formulas', 'Từ mới: các công thức'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w45d03-v-match', 'vocabulary', 'register', L('Match each formula with its meaning.', 'Nối mỗi công thức với nghĩa của nó.'),
          [['suite à', L('following', 'tiếp theo')], ['à compter du', L('as from (a date)', 'kể từ ngày')], ['informer', L('to inform', 'thông báo')], ['il convient de', L('one should', 'nên')],
           ['veuillez', L('please (formal)', 'xin vui lòng')], ['la visite guidée', L('guided tour', 'tham quan có hướng dẫn')], ['l’ordonnance royale', L('royal decree', 'sắc lệnh của vua')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w45d03-v-e1', 'vocabulary', 'register', L('« Veuillez trouver ci-joint votre attestation. » means…', '« Veuillez trouver ci-joint votre attestation. » nghĩa là…'), ['Please find attached your certificate.', 'You must find your certificate.', 'We have lost your certificate.'], 0, L('veuillez = formal please; ci-joint = attached.', 'veuillez = xin vui lòng (trang trọng); ci-joint = đính kèm.'), { optionsVi: ['Xin vui lòng xem chứng nhận đính kèm.', 'Bạn phải tìm chứng nhận của mình.', 'Chúng tôi đã làm mất chứng nhận của bạn.'] }),
      ],
    },
    {
      id: 'w45d03-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 8, 60: 10 }, outcomes: ['o-formules'],
      title: L('Grammar: the building blocks of an official letter', 'Ngữ pháp: những viên gạch của một lá thư chính thức'),
      grammarTopic: { id: 'g-formules-admin', level: 'b2', title: L('Administrative formulas: suite à, à compter du, conformément à, en vue de + noun; nous avons le plaisir de, nous vous informons que, il convient de, veuillez + infinitive', 'Công thức hành chính: suite à, à compter du, conformément à, en vue de + danh từ; nous avons le plaisir de, nous vous informons que, il convient de, veuillez + nguyên mẫu') },
      steps: [
        info('w45d03-g-i1', L('Prepositions + nouns, and polite orders', 'Giới từ + danh từ, và mệnh lệnh lịch sự'), [
          { t: 'table', head: [L('Formula', 'Công thức'), L('Everyday French', 'Tiếng Pháp hằng ngày'), L('Example', 'Ví dụ')], rows: [
            [L('suite à + noun', 'suite à + danh từ'), 'après', 'Suite à votre demande…'],
            ['à compter du + date', 'à partir du', 'À compter du 6 septembre…'],
            [L('conformément à + noun', 'conformément à + danh từ'), 'comme le dit…', 'Conformément au règlement…'],
            [L('en vue de + noun', 'en vue de + danh từ'), L('pour (préparer)', 'để (chuẩn bị cho)'), 'En vue de votre visite, veuillez réserver avant le 15 septembre.'],
            ['nous avons le plaisir de + infinitive', 'nous sommes contents de', 'Nous avons le plaisir de vous informer…'],
            ['il convient de + infinitive', 'il faut', 'Il convient de réserver.'],
            ['veuillez + infinitive', 'merci de… / s’il vous plaît', 'Veuillez présenter une pièce d’identité.']] },
          { t: 'p', text: L('These formulas go well with week 45’s nominalisation: « suite à votre réussite » instead of « parce que vous avez réussi ». Read them as signposts: suite à = the cause; à compter du = the date; il convient de / veuillez = what you must do.', 'Các công thức này rất hợp với danh từ hóa của tuần 45: « suite à votre réussite » thay cho « parce que vous avez réussi ». Hãy đọc chúng như biển chỉ đường: suite à = nguyên nhân; à compter du = ngày; il convient de / veuillez = điều bạn phải làm.') },
          { t: 'mistakes', rows: [
            ['Veuillez de présenter votre carte.', 'Veuillez présenter votre carte.', L('veuillez + infinitive, no de.', 'veuillez + nguyên mẫu, không có de.')],
            ['À compter le 6 septembre…', 'À compter du 6 septembre…', L('à compter du (de + le) + date.', 'à compter du (de + le) + ngày.')]] },
        ]),
        mcq('w45d03-g-e1', 'grammar', 'register', L('« … votre demande du 2 août, nous vous envoyons le programme. »', '« … votre demande du 2 août, nous vous envoyons le programme. » (Theo yêu cầu ngày 2 tháng tám của anh/chị, chúng tôi gửi chương trình.)'), ['Suite à', 'À compter de', 'Veuillez'], 0, L('suite à + noun = following.', 'suite à + danh từ = tiếp theo.')),
        mcq('w45d03-g-e2', 'grammar', 'register', L('« … le 6 septembre, les cours reprendront le lundi et le mercredi. »', '« … le 6 septembre, les cours reprendront le lundi et le mercredi. » (Kể từ ngày 6 tháng chín, các lớp học sẽ tiếp tục vào thứ hai và thứ tư.)'), ['Suite au', 'En vue du', 'À compter du'], 2, L('à compter du + date = as from.', 'à compter du + ngày = kể từ.')),
        text('w45d03-g-e3', 'grammar', 'register', L('Complete with one word: « ___ présenter votre carte à l’entrée. » (formal please)', 'Hoàn thành bằng một từ: « ___ présenter votre carte à l’entrée. » (xin vui lòng, trang trọng)'), ['Veuillez'], L('veuillez + infinitive.', 'veuillez + nguyên mẫu.'), { frame: '___ présenter votre carte à l’entrée.' }),
        mcq('w45d03-g-e4', 'grammar', 'register', L('« Il convient de réserver » means…', '« Il convient de réserver » nghĩa là…'), ['booking is forbidden', 'it is advisable to book', 'booking is free'], 1, L('il convient de = it is advisable to / one should.', 'il convient de = nên.'), { optionsVi: ['cấm đặt chỗ', 'nên đặt chỗ', 'đặt chỗ miễn phí'] }),
        order('w45d03-g-e5', 'grammar', 'register', L('Put in order: “We are pleased to send you your certificate.”', 'Sắp xếp: “Chúng tôi hân hạnh gửi anh/chị giấy chứng nhận.”'),
          ['Nous avons le plaisir', 'de vous envoyer', 'votre attestation.'], L('nous avons le plaisir de + infinitive.', 'nous avons le plaisir de + nguyên mẫu.'), ['votre attestation.', 'Nous avons le plaisir', 'de vous envoyer']),
      ],
    },
    {
      id: 'w45d03-read', type: 'reading', skill: 'reading', minutes: { 45: 20, 60: 27 }, outcomes: ['o-formules', 'o-read-admin'],
      title: L('Reading: a letter, a notice and five centuries of official French', 'Đọc: một lá thư, một thông báo và năm thế kỷ tiếng Pháp hành chính'),
      steps: [
        { id: 'w45d03-r-text1', kind: 'reading', heading: L('A letter from the language school', 'Một lá thư từ trường ngôn ngữ'), words: 90, origin: 'original',
          intro: L('Wednesday 1 September. Linh opens her letterbox.', 'Thứ tư, ngày 1 tháng chín. Linh mở hộp thư.'),
          paras: [
            'Objet : envoi de votre attestation',
            'Madame,',
            'Suite à votre réussite à l’examen de fin d’année du 16 juin, nous avons le plaisir de vous envoyer votre attestation. Veuillez trouver ci-joint ce document, ainsi que le calendrier de la rentrée.',
            'Nous vous informons que, à compter du lundi 6 septembre, les cours du soir reprendront en salle 12, le lundi et le mercredi. Conformément au règlement de l’école, il convient de confirmer votre inscription avant le 3 septembre.',
            'Nous vous prions d’agréer, Madame, l’expression de nos salutations distinguées.',
            'La direction'],
          annotations: {} },
        mcq('w45d03-r-q1', 'reading', 'register', L('Why does Linh receive this letter?', 'Vì sao Linh nhận được lá thư này?'), ['She failed the exam', 'She passed the end-of-year exam: her certificate is enclosed', 'She has to pay a fine'], 1, L('Suite à votre réussite… nous avons le plaisir de vous envoyer votre attestation.', 'Tiếp theo việc em thi đỗ… chúng tôi hân hạnh gửi em giấy chứng nhận.'), { optionsVi: ['Cô thi trượt', 'Cô đã đỗ kỳ thi cuối năm: giấy chứng nhận được gửi kèm', 'Cô phải nộp phạt'] }),
        mcq('w45d03-r-q2', 'reading', 'register', L('When do the evening classes start again?', 'Khi nào các lớp buổi tối bắt đầu lại?'), ['Monday 6 September, in room 12', 'Wednesday 1 September', 'Friday 3 September'], 0, L('à compter du lundi 6 septembre… en salle 12.', 'kể từ thứ hai 6 tháng chín… ở phòng 12.'), { optionsVi: ['Thứ hai 6 tháng chín, ở phòng 12', 'Thứ tư 1 tháng chín', 'Thứ sáu 3 tháng chín'] }),
        mcq('w45d03-r-q3', 'reading', 'register', L('What must Linh do, and by when?', 'Linh phải làm gì, và trước khi nào?'), ['Nothing', 'Confirm her registration before 3 September', 'Pay before 6 September'], 1, L('il convient de confirmer votre inscription avant le 3 septembre.', 'nên xác nhận đăng ký trước ngày 3 tháng chín.'), { optionsVi: ['Không gì cả', 'Xác nhận đăng ký trước ngày 3 tháng chín', 'Trả tiền trước ngày 6 tháng chín'] }),
        mcq('w45d03-r-q4', 'reading', 'register', L('« Nous vous prions d’agréer… l’expression de nos salutations distinguées » is…', '« Nous vous prions d’agréer… l’expression de nos salutations distinguées » là…'), ['the formal closing of a letter', 'a request for money', 'a greeting at the start'], 0, L('The classic closing formula (week 34, now from an institution: nous).', 'Công thức kết thư kinh điển (tuần 34, ở đây từ một cơ quan: nous).'), { optionsVi: ['công thức kết thư trang trọng', 'một yêu cầu trả tiền', 'lời chào mở đầu'] }),
        { id: 'w45d03-r-text2', kind: 'reading', heading: L('The mairie’s notice — « Journées européennes du patrimoine »', 'Thông báo của tòa thị chính — « Ngày Di sản châu Âu »'), words: 80, origin: 'original',
          intro: L('A poster on the door of the médiathèque.', 'Một tấm áp phích trên cửa thư viện.'),
          paras: [
            'À l’occasion des Journées européennes du patrimoine, les samedi 18 et dimanche 19 septembre, l’hôtel de ville ouvrira exceptionnellement ses salons au public, de 10 h à 18 h. L’entrée est gratuite.',
            'Les visites guidées s’effectueront uniquement sur réservation, par groupes de quinze personnes. Il convient de réserver avant le mercredi 15 septembre. Veuillez vous présenter à l’accueil dix minutes avant le début de la visite.',
            'Pour des raisons de sécurité, les sacs volumineux devront être laissés à l’entrée.'],
          annotations: {} },
        mcq('w45d03-r-q5', 'reading', 'register', L('When are the Journées européennes du patrimoine this year?', 'Năm nay Ngày Di sản châu Âu diễn ra khi nào?'), ['Saturday 18 and Sunday 19 September', 'Tuesday 31 August', 'Monday 6 September'], 0, L('The Heritage Days are usually on the third weekend of September (here 18–19 September).', 'Ngày Di sản thường diễn ra vào cuối tuần thứ ba của tháng chín (ở đây là 18–19 tháng chín).'), { optionsVi: ['Thứ bảy 18 và chủ nhật 19 tháng chín', 'Thứ ba 31 tháng tám', 'Thứ hai 6 tháng chín'] }),
        mcq('w45d03-r-q6', 'reading', 'register', L('What do you need for a guided tour?', 'Cần gì để tham gia chuyến tham quan có hướng dẫn?'), ['Nothing: just come', 'A booking before 15 September, and to arrive ten minutes early', 'A large bag'], 1, L('uniquement sur réservation… avant le mercredi 15 septembre… dix minutes avant.', 'chỉ khi đặt chỗ… trước thứ tư 15 tháng chín… mười phút trước.'), { optionsVi: ['Không cần gì: cứ đến', 'Đặt chỗ trước ngày 15 tháng chín, và đến sớm mười phút', 'Một chiếc túi lớn'] }),
        mcq('w45d03-r-q7', 'reading', 'register', L('« Les visites s’effectueront sur réservation » — in everyday French…', '« Les visites s’effectueront sur réservation » — nói thông thường…'), ['On ne peut pas visiter.', 'Il faut réserver pour faire la visite.', 'Les visites sont annulées.'], 1, L('s’effectuer = se faire (formal).', 's’effectuer = được thực hiện (trang trọng).')),
        { id: 'w45d03-r-text3', kind: 'reading', heading: L('La médiathèque — « Un classique en trois minutes : 1539 »', 'Thư viện — « Một tác phẩm kinh điển trong ba phút: 1539 »'), words: 84, origin: 'original',
          intro: L('The text of the librarian’s latest podcast, printed for the readers.', 'Văn bản của podcast mới nhất do cô thủ thư thực hiện, in ra cho bạn đọc.'),
          paras: [
            'En 1539, à Villers-Cotterêts, au nord-est de Paris, le roi François Ier signe une ordonnance célèbre. À compter de cette date, les actes de justice et de l’administration doivent être écrits « en langage maternel français », et non plus en latin. C’est l’un des plus anciens textes officiels encore cités sur la langue française.',
            'Le château de Villers-Cotterêts accueille depuis 2023 la Cité internationale de la langue française, un lieu consacré à notre langue et à tous ceux qui la parlent dans le monde.'],
          annotations: {} },
        mcq('w45d03-r-q8', 'reading', 'culture', L('What did the ordinance of Villers-Cotterêts (1539) require?', 'Sắc lệnh Villers-Cotterêts (1539) quy định điều gì?'), ['Official acts written in French, no longer in Latin', 'Every child must learn Latin', 'The court must leave Paris'], 0, L('« en langage maternel français », et non plus en latin.', '« bằng tiếng mẹ đẻ là tiếng Pháp », không còn bằng tiếng La-tinh.'), { optionsVi: ['Văn bản chính thức viết bằng tiếng Pháp, không còn bằng tiếng La-tinh', 'Mọi trẻ em phải học tiếng La-tinh', 'Triều đình phải rời Paris'] }),
        mcq('w45d03-r-q9', 'reading', 'culture', L('What has the château of Villers-Cotterêts housed since 2023?', 'Từ năm 2023, lâu đài Villers-Cotterêts là nơi đặt gì?'), ['A royal prison', 'The Cité internationale de la langue française', 'The Académie française'], 1, L('un lieu consacré à notre langue.', 'một nơi dành cho ngôn ngữ của chúng ta.'), { optionsVi: ['Một nhà tù hoàng gia', 'Cité internationale de la langue française (Trung tâm quốc tế về tiếng Pháp)', 'Viện Hàn lâm Pháp'] }),
      ],
    },
    {
      id: 'w45d03-produce', type: 'production', skill: 'writing', minutes: { 45: 7, 60: 9 }, outcomes: ['o-formules'],
      title: L('Writing: a short formal confirmation', 'Viết: một lời xác nhận trang trọng ngắn'),
      steps: [
        { id: 'w45d03-w1', kind: 'write', skill: 'writing',
          prompt: L('Write Linh’s short formal email to the school (50–80 words) to confirm her registration. Use an Objet line, Madame, Monsieur, suite à, one formula with à compter du or conformément à, and a formal closing.', 'Viết email trang trọng ngắn của Linh gửi trường (50–80 từ) để xác nhận đăng ký. Dùng dòng Objet, Madame, Monsieur, suite à, một công thức với à compter du hoặc conformément à, và câu kết trang trọng.'),
          model: 'Objet : confirmation d’inscription\n\nMadame, Monsieur,\n\nSuite à votre courrier du 1er septembre, je vous confirme mon inscription aux cours du soir à compter du lundi 6 septembre. Je vous remercie également pour l’envoi de mon attestation.\n\nJe vous prie d’agréer, Madame, Monsieur, l’expression de mes salutations distinguées.\n\nLinh Nguyen',
          hints: [{ re: "(?<![a-zà-ÿœ])objet ?:", label: L('An Objet line.', 'Dòng Objet.'), miss: L('Start with « Objet : … ».', 'Bắt đầu bằng « Objet : … ».') },
            { re: "(?<![a-zà-ÿœ])suite à", label: L('suite à', 'suite à'), miss: L('Use suite à + noun.', 'Dùng suite à + danh từ.') },
            { re: "(?<![a-zà-ÿœ])(à compter du|conformément à|conformément au)", label: L('A formula.', 'Một công thức.'), miss: L('Add à compter du or conformément à.', 'Thêm à compter du hoặc conformément à.') },
            { re: "(?<![a-zà-ÿœ])(salutations distinguées|sentiments distingués|cordialement)", label: L('A formal closing.', 'Câu kết trang trọng.'), miss: L('Close formally.', 'Kết thư trang trọng.') }],
          checklist: [L('vous throughout; no familiar words.', 'Dùng vous từ đầu đến cuối; không có từ thân mật.'), L('50–80 words.', '50–80 từ.')] },
      ],
    },
    {
      id: 'w45d03-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 5, 60: 7 }, outcomes: ['o-formules', 'o-read-admin'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        mcq('w45d03-c1', 'grammar', 'register', L('Which one is formal?', 'Câu nào trang trọng?'), ['Merci de pas oublier ta carte !', 'Veuillez vous munir de votre carte.', 'Prends ta carte, d’accord ?'], 1, L('veuillez + infinitive; se munir de = to bring (formal).', 'veuillez + nguyên mẫu; se munir de = mang theo (trang trọng).')),
        mcq('w45d03-c2', 'vocabulary', 'culture', L('In 1539, which king signed the ordinance of Villers-Cotterêts?', 'Năm 1539, vị vua nào đã ký sắc lệnh Villers-Cotterêts?'), ['Louis XIV', 'François Ier', 'Napoléon'], 1, L('François Ier, at Villers-Cotterêts.', 'François Ier, tại Villers-Cotterêts.')),
        mcq('w45d03-c3', 'grammar', 'nominalisation', L('Review (Monday): « Suite à votre … » (réussir)', 'Ôn (thứ hai): « Suite à votre … » (réussir)'), ['réussite', 'réussis', 'réussir'], 0, L('réussir → la réussite.', 'réussir → la réussite.')),
        text('w45d03-c4', 'grammar', 'register', L('Complete: « À ___ du 6 septembre, les cours reprendront. »', 'Hoàn thành: « À ___ du 6 septembre, les cours reprendront. »'), ['compter', 'partir'], L('à compter du = as from (formal); à partir du is the everyday equivalent.', 'à compter du = kể từ (trang trọng); à partir du là cách nói thông thường.'), { frame: 'À ___ du 6 septembre, les cours reprendront.' }),
      ],
    },
  ],
};

day.provenance.created = '2026-12-02';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-12-02', by: 'Claude (AI acting as French teacher) + automated QA', notes: "Administrative formulas (suite à, à compter du, conformément à, en vue de; nous avons le plaisir de, nous vous informons que, il convient de, veuillez). Texts: the school's letter (attestation, classes resume Monday 6 September, salle 12), the mairie's notice for the Journées européennes du patrimoine, the ordinance of Villers-Cotterêts (1539) and the Cité internationale de la langue française (2023). Review: « En vue des Journées » misused (the opening is during them) → À l'occasion des; en vue de now illustrated with its real meaning; « certificat » → attestation (Week 36 canon); the bag rule aligned with the mairie's reply; the 2027 dates hedged as usual (third weekend); English inside French table cells made bilingual." };

module.exports = day;
