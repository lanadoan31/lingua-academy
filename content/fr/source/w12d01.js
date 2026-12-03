// Week 12 · Day 1 — The present tense of the key verbs; depuis + present; filling in a form. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-depuis', fr: 'depuis', pos: 'preposition', ipa: 'də.pɥi', en: 'since; for (a time that is still going on)', vi: 'từ (khi); được (bao lâu, đến giờ vẫn còn)',
    ex: { fr: 'J’habite à Lyon depuis octobre.', en: 'I have lived in Lyon since October.', vi: 'Tôi sống ở Lyon từ tháng mười (đến giờ).' }, note: L('French uses the present tense with depuis: the action is still going on.', 'Tiếng Pháp dùng thì hiện tại với depuis: hành động vẫn đang tiếp diễn.') },
  { id: 'v-mediatheque', fr: 'médiathèque', pos: 'noun', gender: 'f', article: 'la', plural: 'médiathèques', ipa: 'me.dja.tɛk', en: 'public library (books, films, music)', vi: 'thư viện công cộng (sách, phim, nhạc)',
    ex: { fr: 'La médiathèque est fermée le lundi.', en: 'The library is closed on Mondays.', vi: 'Thư viện đóng cửa vào thứ hai.' }, note: L('A modern public library; la bibliothèque (week 9) is the general word.', 'Thư viện công cộng hiện đại; la bibliothèque (tuần 9) là từ chung.') },
  { id: 'v-emprunter', fr: 'emprunter', pos: 'verb', ipa: 'ɑ̃.pʁœ̃.te', en: 'to borrow', vi: 'mượn',
    ex: { fr: 'J’emprunte trois livres.', en: 'I’m borrowing three books.', vi: 'Tôi mượn ba cuốn sách.' }, note: L('A regular -er verb.', 'Động từ -er có quy tắc.') },
  { id: 'v-remplir', fr: 'remplir', pos: 'verb', ipa: 'ʁɑ̃.pliʁ', en: 'to fill in (a form); to fill', vi: 'điền (vào mẫu đơn); làm đầy',
    ex: { fr: 'Vous pouvez remplir ce formulaire ?', en: 'Can you fill in this form?', vi: 'Anh/chị có thể điền vào mẫu đơn này không?' }, note: L('An -ir verb (its forms come later). On forms you read: Remplissez… = Fill in…', 'Động từ -ir (các dạng chia sẽ học sau). Trên mẫu đơn bạn đọc: Remplissez… = Hãy điền…') },
  { id: 'v-signer', fr: 'signer', pos: 'verb', ipa: 'si.ɲe', en: 'to sign', vi: 'ký (tên)',
    ex: { fr: 'Signez ici, s’il vous plaît.', en: 'Sign here, please.', vi: 'Xin hãy ký vào đây.' }, note: L('gn sounds like Vietnamese nh: [ɲ].', 'gn đọc giống nh trong tiếng Việt: [ɲ].') },
  { id: 'v-datenaissance', fr: 'date de naissance', pos: 'noun', gender: 'f', article: 'la', plural: 'dates de naissance', ipa: 'dat də nɛ.sɑ̃s', en: 'date of birth', vi: 'ngày sinh',
    ex: { fr: 'Date de naissance : 15/03/2005', en: 'Date of birth: 15/03/2005', vi: 'Ngày sinh: 15/03/2005' }, note: L('French writes the day first: 15/03 = 15 March.', 'Tiếng Pháp viết ngày trước: 15/03 = ngày 15 tháng ba.') },
  { id: 'v-pays', fr: 'pays', pos: 'noun', gender: 'm', article: 'le', plural: 'pays', ipa: 'pe.i', en: 'country', vi: 'đất nước, quốc gia',
    ex: { fr: 'Le Vietnam est un beau pays.', en: 'Vietnam is a beautiful country.', vi: 'Việt Nam là một đất nước đẹp.' }, note: L('Same form in the plural: un pays, des pays.', 'Số nhiều giữ nguyên: un pays, des pays.') },
  { id: 'v-codepostal', fr: 'code postal', pos: 'noun', gender: 'm', article: 'le', plural: 'codes postaux', ipa: 'kɔd pɔs.tal', en: 'postcode, ZIP code', vi: 'mã bưu chính',
    ex: { fr: 'Le code postal de la Croix-Rousse, c’est 69004.', en: 'The postcode of the Croix-Rousse is 69004.', vi: 'Mã bưu chính của khu Croix-Rousse là 69004.' }, note: L('Five figures; it comes before the town: 69004 Lyon.', 'Năm chữ số; đứng trước tên thành phố: 69004 Lyon.') },
  { id: 'v-email', fr: 'e-mail', pos: 'noun', gender: 'm', article: 'l’', plural: 'e-mails', ipa: 'i.mɛl', en: 'email (message or address)', vi: 'thư điện tử, email',
    ex: { fr: 'Votre adresse e-mail, s’il vous plaît ?', en: 'Your email address, please?', vi: 'Xin cho biết địa chỉ email của anh/chị?' }, note: L('Also un mail (everyday) and un courriel (official). Say @ as arobase and the dot as point.', 'Cũng nói un mail (hằng ngày) và un courriel (văn bản chính thức). Ký hiệu @ đọc là arobase, dấu chấm đọc là point.') },
];

const day = {
  ...meta(12, 1, 'a1', L('Who are you? The present tense and depuis', 'Bạn là ai? Thì hiện tại và depuis')),
  prerequisites: ['fr-a1-w11-d06'],
  outcomes: [
    { id: 'o-w12-present', ...L('Use the present tense of the key verbs of A1 (être, avoir, aller, faire, venir, prendre, vouloir, pouvoir, -er verbs).', 'Dùng thì hiện tại của các động từ chính ở trình độ A1 (être, avoir, aller, faire, venir, prendre, vouloir, pouvoir, động từ -er).') },
    { id: 'o-w12-depuis', ...L('Say how long or since when with depuis + present.', 'Nói bao lâu hoặc từ khi nào với depuis + thì hiện tại.') },
    { id: 'o-w12-form', ...L('Give personal information to fill in a form.', 'Cung cấp thông tin cá nhân để điền vào mẫu đơn.') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w12d01-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 6, 60: 8 }, outcomes: ['o-w12-form'],
      title: L('New words: forms and the library', 'Từ mới: mẫu đơn và thư viện'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w12d01-v-match', 'vocabulary', 'personal-info', L('Match each word with its meaning.', 'Nối mỗi từ với nghĩa của nó.'),
          [['la date de naissance', L('date of birth', 'ngày sinh')], ['le code postal', L('postcode', 'mã bưu chính')], ['le pays', L('country', 'đất nước')],
           ['signer', L('to sign', 'ký tên')], ['emprunter', L('to borrow', 'mượn')], ['remplir', L('to fill in', 'điền vào')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w12d01-v-e1', 'vocabulary', 'personal-info', L('How do you say @ in an email address?', 'Ký hiệu @ trong địa chỉ email đọc là gì?'), ['point', 'arobase', 'tiret'], 1, L('@ = arobase; the dot = point.', '@ = arobase; dấu chấm = point.')),
      ],
    },
    {
      id: 'w12d01-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 15, 60: 19 }, outcomes: ['o-w12-present', 'o-w12-depuis'],
      title: L('Grammar: the key verbs; depuis + present', 'Ngữ pháp: các động từ chính; depuis + hiện tại'),
      grammarTopic: { id: 'g-present-depuis', level: 'a1', title: L('The present tense of the key A1 verbs; depuis + present', 'Thì hiện tại của các động từ chính A1; depuis + hiện tại') },
      steps: [
        info('w12d01-g-i1', L('Eight verbs that do most of the work', 'Tám động từ làm phần lớn công việc'), [
          { t: 'objective', text: L('This is milestone week: you bring all of A1 together. By the end of today you can use the key verbs without hesitating and say since when you do something.', 'Đây là tuần mốc: bạn tổng hợp toàn bộ A1. Cuối bài hôm nay, bạn có thể dùng các động từ chính không do dự và nói bạn làm việc gì đó từ khi nào.') },
          { t: 'p', text: L('Regular -er verbs (week 4) all follow one pattern: je parle, nous parlons, ils parlent. The eight irregular verbs below must be learnt by heart. The je, nous and ils forms are the ones that surprise.', 'Động từ -er có quy tắc (tuần 4) đều theo một mẫu: je parle, nous parlons, ils parlent. Tám động từ bất quy tắc dưới đây phải học thuộc. Dạng je, nous và ils là những dạng dễ gây bất ngờ.') },
          { t: 'table', head: [L('Verb', 'Động từ'), 'je', 'nous', 'ils / elles'], rows: [
            [L('être (to be)', 'être (là, thì)'), 'je suis', 'nous sommes', 'ils sont'],
            [L('avoir (to have)', 'avoir (có)'), 'j’ai', 'nous avons', 'ils ont'],
            [L('aller (to go)', 'aller (đi)'), 'je vais', 'nous allons', 'ils vont'],
            [L('faire (to do, make)', 'faire (làm)'), 'je fais', 'nous faisons', 'ils font'],
            [L('venir (to come)', 'venir (đến)'), 'je viens', 'nous venons', 'ils viennent'],
            [L('prendre (to take)', 'prendre (lấy, dùng)'), 'je prends', 'nous prenons', 'ils prennent'],
            [L('vouloir (to want)', 'vouloir (muốn)'), 'je veux', 'nous voulons', 'ils veulent'],
            [L('pouvoir (can)', 'pouvoir (có thể)'), 'je peux', 'nous pouvons', 'ils peuvent']] },
          { t: 'tip', text: L('Four of them end in -ont with ils: ils sont, ils ont, ils vont, ils font. Careful: ils sont [il sɔ̃] and ils ont [ilz‿ɔ̃] differ by one sound: [s] in sont, the liaison [z] in ont.', 'Bốn động từ kết thúc bằng -ont với ils: ils sont, ils ont, ils vont, ils font. Cẩn thận: ils sont [il sɔ̃] và ils ont [ilz‿ɔ̃] chỉ khác nhau một âm: [s] trong sont, âm nối [z] trong ont.') },
          { t: 'mistakes', rows: [
            ['Vous faisez.', 'Vous faites.', L('Like vous êtes: -tes.', 'Giống vous êtes: -tes.')],
            ['Ils prenent.', 'Ils prennent.', L('Two n’s with ils (but nous prenons with one).', 'Hai chữ n với ils (nhưng nous prenons chỉ một).')],
            ['Je suis 20 ans.', 'J’ai 20 ans.', L('Age uses avoir.', 'Tuổi dùng avoir.')]] },
        ]),
        mcq('w12d01-g-e1', 'grammar', 'present-tense', L('Le samedi, nous … du sport.', 'Le samedi, nous … du sport.'), ['faisons', 'faites', 'font'], 0, L('nous faisons [fə.zɔ̃].', 'nous faisons [fə.zɔ̃].')),
        text('w12d01-g-e2', 'grammar', 'present-tense', L('Complete with prendre: Ils ___ le métro.', 'Hoàn thành với prendre: Ils ___ le métro.'), ['prennent'], L('ils prennent — two n’s.', 'ils prennent — hai chữ n.'), { frame: 'Ils ___ le métro.' }),
        mcq('w12d01-g-e3', 'grammar', 'present-tense', L('Tu … avec nous au cinéma ?', 'Tu … avec nous au cinéma ?'), ['vient', 'venez', 'viens'], 2, L('tu viens.', 'tu viens.')),
        text('w12d01-g-e4', 'grammar', 'present-tense', L('Complete with pouvoir: Je ne ___ pas venir ce soir.', 'Hoàn thành với pouvoir: Je ne ___ pas venir ce soir.'), ['peux'], L('je peux (with an x).', 'je peux (có chữ x).'), { frame: 'Je ne ___ pas venir ce soir.' }),
        mcq('w12d01-g-e5', 'grammar', 'present-tense', L('Mes amis … vietnamiens.', 'Mes amis … vietnamiens.'), ['ont', 'sont', 'font'], 1, L('Nationality: être → ils sont.', 'Quốc tịch: être → ils sont.')),
        info('w12d01-g-i2', L('depuis + present: since, for', 'depuis + hiện tại: từ khi, được (bao lâu)'), [
          { t: 'p', text: L('When something started in the past and is still true now, French uses depuis + the present tense. English uses “have been / have lived”.', 'Khi việc gì đó bắt đầu trong quá khứ và bây giờ vẫn còn đúng, tiếng Pháp dùng depuis + thì hiện tại. Tiếng Anh dùng “have been / have lived”.') },
          { t: 'patterns', rows: [
            ['J’habite à Lyon depuis octobre.', L('depuis + a starting point', 'depuis + mốc bắt đầu'), L('I have lived in Lyon since October.', 'Tôi sống ở Lyon từ tháng mười.')],
            ['J’étudie le français depuis trois mois.', L('depuis + a length of time', 'depuis + khoảng thời gian'), L('I have been studying French for three months.', 'Tôi học tiếng Pháp được ba tháng rồi.')],
            ['Vous habitez ici depuis quand ?', L('question: since when?', 'câu hỏi: từ khi nào?'), L('Since when have you lived here?', 'Anh/chị sống ở đây từ khi nào?')],
            ['Depuis combien de temps ?', L('question: for how long?', 'câu hỏi: được bao lâu?'), L('For how long?', 'Được bao lâu rồi?')]] },
          { t: 'compare', text: L('Vietnamese also keeps the verb simple: Tôi sống ở Lyon từ tháng mười. Do the same in French: present tense, no past.', 'Tiếng Việt cũng giữ động từ đơn giản: Tôi sống ở Lyon từ tháng mười. Tiếng Pháp cũng vậy: thì hiện tại, không dùng quá khứ.') },
          { t: 'tip', text: L('depuis is for something still going on. For a finished action you will need a past tense (from week 13).', 'depuis dùng cho việc vẫn đang tiếp diễn. Với việc đã kết thúc, bạn sẽ cần thì quá khứ (từ tuần 13).') },
        ]),
        text('w12d01-g-e6', 'grammar', 'depuis', L('Complete: Linh habite à Lyon ___ octobre.', 'Hoàn thành: Linh habite à Lyon ___ octobre.'), ['depuis'], L('depuis + a starting point.', 'depuis + mốc bắt đầu.'), { frame: 'Linh habite à Lyon ___ octobre.' }),
        mcq('w12d01-g-e7', 'grammar', 'depuis', L('“Sofia travaille à l’hôpital depuis deux ans.” This means:', '“Sofia travaille à l’hôpital depuis deux ans.” Câu này nghĩa là:'),
          ['She worked at the hospital two years ago.', 'She has worked at the hospital for two years and still does.', 'She is going to work at the hospital for two years.'], 1,
          L('depuis + present = it started two years ago and is still true.', 'depuis + hiện tại = bắt đầu từ hai năm trước và bây giờ vẫn đúng.'),
          { optionsVi: ['Cô ấy làm ở bệnh viện cách đây hai năm.', 'Cô ấy làm ở bệnh viện được hai năm và vẫn đang làm.', 'Cô ấy sẽ làm ở bệnh viện trong hai năm.'] }),
        text('w12d01-g-e8', 'grammar', 'depuis', L('Translate: “I have been studying French for three months.” (étudier)', 'Dịch: “Tôi học tiếng Pháp được ba tháng rồi.” (étudier)'),
          ['J’étudie le français depuis trois mois.', 'Depuis trois mois, j’étudie le français.', 'J’étudie le français depuis 3 mois.'], L('Present tense + depuis: J’étudie le français depuis trois mois.', 'Thì hiện tại + depuis: J’étudie le français depuis trois mois.')),
        order('w12d01-g-e9', 'grammar', 'depuis', L('Put the words in order: “Since when have you lived here?” (vous)', 'Sắp xếp các từ: “Anh/chị sống ở đây từ khi nào?” (vous)'),
          ['Vous', 'habitez', 'ici', 'depuis', 'quand'], L('Vous habitez ici depuis quand ?', 'Vous habitez ici depuis quand ?'), ['quand', 'ici', 'Vous', 'depuis', 'habitez'], { alts: [['Depuis', 'quand', 'vous', 'habitez', 'ici']] }),
      ],
    },
    {
      id: 'w12d01-listen', type: 'listening', skill: 'listening', minutes: { 45: 12, 60: 16 }, outcomes: ['o-w12-form', 'o-w12-depuis'],
      title: L('Listening: a library card', 'Nghe: làm thẻ thư viện'),
      steps: [
        { id: 'w12d01-l-d1', kind: 'dialogue', heading: L('À la médiathèque', 'À la médiathèque'), context: L('Mei goes to the médiathèque of her neighbourhood, where Kenji gave his concert in December.', 'Mei đến thư viện của khu phố, nơi Kenji biểu diễn hòa nhạc hồi tháng mười hai.'), lines: [
          { sp: 'Bibliothécaire', fr: 'Bonjour madame. Je peux vous aider ?', en: 'Hello. Can I help you?', vi: 'Chào chị. Tôi có thể giúp gì cho chị?' },
          { sp: 'Mei', fr: 'Bonjour. Je voudrais une carte pour emprunter des livres, s’il vous plaît.', en: 'Hello. I’d like a card to borrow books, please.', vi: 'Chào anh. Tôi muốn làm một thẻ để mượn sách.' },
          { sp: 'Bibliothécaire', fr: 'Bien sûr. Vous habitez dans le quartier ?', en: 'Of course. Do you live in the neighbourhood?', vi: 'Tất nhiên rồi. Chị sống ở khu này à?' },
          { sp: 'Mei', fr: 'Oui, au 8 rue des Tisserands. J’habite là depuis un mois.', en: 'Yes, at 8 rue des Tisserands. I’ve lived there for a month.', vi: 'Vâng, ở số 8 phố Tisserands. Tôi sống ở đó được một tháng rồi.' },
          { sp: 'Bibliothécaire', fr: 'Très bien. Alors, remplissez ce formulaire : nom, prénom, date de naissance, adresse et e-mail.', en: 'Very good. So, fill in this form: surname, first name, date of birth, address and email.', vi: 'Tốt lắm. Vậy chị điền vào mẫu đơn này: họ, tên, ngày sinh, địa chỉ và email.' },
          { sp: 'Mei', fr: 'D’accord. Mon e-mail, c’est Mei, point, Chen, arobase, exemple, point, com.', en: 'OK. My email is mei.chen@exemple.com.', vi: 'Vâng. Email của tôi là mei.chen@exemple.com.' },
          { sp: 'Bibliothécaire', fr: 'Parfait. Signez ici, s’il vous plaît. La carte est gratuite. Vous pouvez emprunter dix livres pendant trois semaines.', en: 'Perfect. Sign here, please. The card is free. You can borrow ten books for three weeks.', vi: 'Hoàn hảo. Chị ký vào đây. Thẻ miễn phí. Chị có thể mượn mười cuốn sách trong ba tuần.' },
          { sp: 'Mei', fr: 'Super ! Merci beaucoup.', en: 'Great! Thank you very much.', vi: 'Tuyệt quá! Cảm ơn anh nhiều.' }],
          glossary: [['le / la bibliothécaire', L('the librarian', 'thủ thư')], ['remplissez', L('fill in (an instruction)', 'hãy điền (câu mệnh lệnh)')], ['gratuit / gratuite', L('free (no cost)', 'miễn phí')], ['pendant trois semaines', L('for three weeks', 'trong ba tuần')]] },
        mcq('w12d01-l-q1', 'listening', 'depuis', L('How long has Mei lived in the rue des Tisserands?', 'Mei sống ở phố Tisserands được bao lâu rồi?'), ['A week', 'A year', 'A month'], 2, L('J’habite là depuis un mois.', 'J’habite là depuis un mois.'), { optionsVi: ['Một tuần', 'Một năm', 'Một tháng'] }),
        mcq('w12d01-l-q2', 'listening', 'personal-info', L('What is NOT on the form?', 'Thông tin nào KHÔNG có trong mẫu đơn?'), ['Date of birth', 'Email', 'Phone number'], 2, L('nom, prénom, date de naissance, adresse et e-mail — no phone number.', 'nom, prénom, date de naissance, adresse et e-mail — không có số điện thoại.'), { optionsVi: ['Ngày sinh', 'Email', 'Số điện thoại'] }),
        mcq('w12d01-l-q3', 'listening', 'personal-info', L('What is Mei’s email address?', 'Địa chỉ email của Mei là gì?'), ['chen.mei@exemple.fr', 'mei.chen@exemple.com', 'chen.mei@exemple.com'], 1, L('Mei, point, Chen, arobase, exemple, point, com: Mei comes first and it ends in .com.', 'Mei, point, Chen, arobase, exemple, point, com: Mei đứng trước và kết thúc bằng .com.')),
        mcq('w12d01-l-q4', 'listening', 'numbers', L('How much does the card cost, and how many books can she borrow?', 'Thẻ giá bao nhiêu, và cô ấy được mượn bao nhiêu cuốn sách?'), ['It’s free; ten books', 'It’s 10 €; three books', 'It’s free; three books'], 0, L('La carte est gratuite… dix livres pendant trois semaines.', 'La carte est gratuite… dix livres pendant trois semaines.'), { optionsVi: ['Miễn phí; mười cuốn', '10 €; ba cuốn', 'Miễn phí; ba cuốn'] }),
        mcq('w12d01-l-q5', 'listening', 'present-tense', L('Listen. Which verb do you hear?', 'Nghe. Bạn nghe thấy động từ nào?'), ['ils sont', 'ils ont'], 1, L('[ilz‿ɔ̃]: the liaison [z] means ils ont.', '[ilz‿ɔ̃]: âm nối [z] cho biết đây là ils ont.'), { audio: 'Ils ont deux enfants.' }),
        mcq('w12d01-l-q6', 'listening', 'present-tense', L('Listen. Which verb do you hear?', 'Nghe. Bạn nghe thấy động từ nào?'), ['ils sont', 'ils ont'], 0, L('[il sɔ̃]: no liaison, a clear [s]: ils sont.', '[il sɔ̃]: không nối âm, âm [s] rõ: ils sont.'), { audio: 'Ils sont à la médiathèque.' }),
        dictation('w12d01-l-dict1', 'J’habite à Lyon depuis trois mois.', L('J’habite with an apostrophe; depuis ends in -s; mois ends in -s.', 'J’habite có dấu lược; depuis kết thúc bằng -s; mois kết thúc bằng -s.')),
      ],
    },
    {
      id: 'w12d01-produce', type: 'production', skill: 'writing', minutes: { 45: 7, 60: 9 }, outcomes: ['o-w12-present', 'o-w12-depuis'],
      title: L('Writing and speaking: introduce yourself again', 'Viết và nói: giới thiệu lại bản thân'),
      steps: [
        { id: 'w12d01-w1', kind: 'write', skill: 'writing',
          prompt: L('Mme Dubois asks each student to introduce themselves on the class blog for the new year. Write 5 sentences: name and nationality, where you live and since when, what you do, what you like, and one plan for this year.', 'Cô Dubois yêu cầu mỗi học viên tự giới thiệu trên blog của lớp nhân dịp năm mới. Viết 5 câu: tên và quốc tịch, bạn sống ở đâu và từ khi nào, bạn làm gì, bạn thích gì, và một dự định cho năm nay.'),
          model: 'Je m’appelle Linh. Je suis vietnamienne, de Hanoï. J’habite à Lyon depuis octobre. Je suis étudiante en informatique et je travaille dans un bureau le matin. J’aime le cinéma et la musique. Cette année, je vais visiter Paris.',
          hints: [{ re: '(?<![a-zà-ÿœ])depuis(?![a-zà-ÿœ])', label: L('depuis + present.', 'Đã có depuis + hiện tại.'), miss: L('Say since when: J’habite à… depuis…', 'Nói từ khi nào: J’habite à… depuis…') },
            { re: '\\b(vais|vas|va|allons|allez|vont) [a-zéèêâîôç]+(er|ir|re)\\b', label: L('A plan with aller + infinitive.', 'Đã có dự định với aller + nguyên mẫu.'), miss: L('Add a plan: Cette année, je vais…', 'Thêm một dự định: Cette année, je vais…') },
            { re: "(?<![a-zà-ÿœ])(j['’]aime|j['’]adore|je préfère)", label: L('Something you like.', 'Đã có điều bạn thích.'), miss: L('Say what you like: J’aime…', 'Nói điều bạn thích: J’aime…') }],
          checklist: [L('Nationality agrees with you: vietnamien / vietnamienne.', 'Quốc tịch hòa hợp với bạn: vietnamien / vietnamienne.'), L('depuis + present tense (not a past tense).', 'depuis + thì hiện tại (không dùng quá khứ).'), L('à + town: à Lyon, à Hanoï.', 'à + thành phố: à Lyon, à Hanoï.')] },
        { id: 'w12d01-s1', kind: 'speak', skill: 'speaking', optional45: true,
          prompt: L('The librarian asks how long you have lived in the neighbourhood. Answer with depuis.', 'Thủ thư hỏi bạn sống ở khu này được bao lâu rồi. Trả lời với depuis.'),
          question: 'Vous habitez dans le quartier depuis quand ?', reference: 'J’habite dans le quartier depuis deux ans.' },
      ],
    },
    {
      id: 'w12d01-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 5, 60: 8 }, outcomes: ['o-w12-present'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        match('w12d01-c1', 'grammar', 'present-tense', L('Match each infinitive with its ils form.', 'Nối mỗi động từ nguyên mẫu với dạng ils của nó.'),
          [['faire', L('ils font', 'ils font')], ['aller', L('ils vont', 'ils vont')], ['avoir', L('ils ont', 'ils ont')], ['venir', L('ils viennent', 'ils viennent')], ['vouloir', L('ils veulent', 'ils veulent')]],
          L('Learn these by heart: they come back every day.', 'Hãy học thuộc: chúng xuất hiện hằng ngày.')),
        text('w12d01-c2', 'grammar', 'present-tense', L('Complete with faire: Vous ___ quoi ce week-end ?', 'Hoàn thành với faire: Vous ___ quoi ce week-end ?'), ['faites'], L('vous faites.', 'vous faites.'), { frame: 'Vous ___ quoi ce week-end ?' }),
        mcq('w12d01-c3', 'grammar', 'depuis', L('Tu étudies le français … combien de temps ? (= for how long, up to now?)', 'Tu étudies le français … combien de temps ? (= được bao lâu rồi, tính đến bây giờ?)'), ['pour', 'depuis', 'dans'], 1, L('Depuis combien de temps… ? = For how long (until now)?', 'Depuis combien de temps… ? = Được bao lâu rồi?')),
      ],
    },
  ],
};


day.provenance.created = '2026-11-30';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-11-30', by: 'Claude (AI acting as French teacher) + automated QA', notes: "A rule said -er verbs were taught in weeks 4–5 (week 4 only); fixed. “emprunter dix livres pour trois semaines” changed to the more natural “pendant trois semaines”. “vous dites” removed from a mistakes row (dire not taught). A distractor that was not a real address replaced. Answer added with the figure 3. Checked: the eight irregular verbs, depuis + present, the 69004 postcode for the Croix-Rousse, @ = arobase." };

require('./_culture')(day);
module.exports = day;
