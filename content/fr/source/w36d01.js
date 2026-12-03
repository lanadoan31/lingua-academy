// Week 36 · Day 1 — New grammar and vocabulary: the passive voice (être + past participle, agreement, par). AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-logiciel', fr: 'logiciel', pos: 'noun', gender: 'm', article: 'le', plural: 'logiciels', ipa: 'lɔ.ʒi.sjɛl', en: 'software, program', vi: 'phần mềm',
    ex: { fr: 'Tous les dossiers du bureau sont dans ce logiciel.', en: 'All the office files are in this software.', vi: 'Tất cả hồ sơ của văn phòng đều nằm trong phần mềm này.' }, note: L('A French word, made around 1970 so that French would not need the English “software”.', 'Một từ tiếng Pháp, được tạo ra khoảng năm 1970 để tiếng Pháp không cần dùng từ tiếng Anh “software”.') },
  { id: 'v-mot-de-passe', fr: 'mot de passe', pos: 'noun', gender: 'm', article: 'le', plural: 'mots de passe', ipa: 'mo.d(ə).pas', en: 'password', vi: 'mật khẩu',
    ex: { fr: 'Le mot de passe est changé chaque mois.', en: 'The password is changed every month.', vi: 'Mật khẩu được đổi mỗi tháng.' }, note: L('Plural: des mots de passe — only mot takes the s.', 'Số nhiều: des mots de passe — chỉ mot thêm s.') },
  { id: 'v-fichier', fr: 'fichier', pos: 'noun', gender: 'm', article: 'le', plural: 'fichiers', ipa: 'fi.ʃje', en: 'file (on a computer)', vi: 'tệp, tập tin',
    ex: { fr: 'Le fichier est enregistré sur l’ordinateur de Linh.', en: 'The file is saved on Linh’s computer.', vi: 'Tệp được lưu trên máy tính của Linh.' }, note: null },
  { id: 'v-imprimante', fr: 'imprimante', pos: 'noun', gender: 'f', article: 'l’', plural: 'imprimantes', ipa: 'ɛ̃.pʁi.mɑ̃t', en: 'printer', vi: 'máy in',
    ex: { fr: 'L’imprimante du bureau est encore en panne !', en: 'The office printer is broken again!', vi: 'Máy in của văn phòng lại hỏng nữa rồi!' }, note: null },
  { id: 'v-imprimer', fr: 'imprimer', pos: 'verb', ipa: 'ɛ̃.pʁi.me', en: 'to print', vi: 'in',
    ex: { fr: 'Les lettres importantes sont imprimées et signées.', en: 'Important letters are printed and signed.', vi: 'Những lá thư quan trọng được in ra và ký.' }, note: null },
  { id: 'v-enregistrer', fr: 'enregistrer', pos: 'verb', ipa: 'ɑ̃.ʁə.ʒis.tʁe', en: 'to save (a file); to record', vi: 'lưu (tệp); ghi âm, ghi lại',
    ex: { fr: 'Le soir, tous les fichiers sont enregistrés deux fois.', en: 'In the evening, all the files are saved twice.', vi: 'Buổi tối, tất cả các tệp được lưu hai lần.' }, note: L('Also “to record”: Mei a enregistré la soirée sur son téléphone.', 'Cũng có nghĩa “ghi âm, ghi hình”: Mei a enregistré la soirée sur son téléphone.') },
  { id: 'v-utiliser', fr: 'utiliser', pos: 'verb', ipa: 'y.ti.li.ze', en: 'to use', vi: 'sử dụng',
    ex: { fr: 'Ce logiciel est utilisé par tout le bureau.', en: 'This software is used by the whole office.', vi: 'Phần mềm này được cả văn phòng sử dụng.' }, note: null },
  { id: 'v-construire', fr: 'construire', pos: 'verb', ipa: 'kɔ̃s.tʁɥiʁ', en: 'to build', vi: 'xây dựng',
    ex: { fr: 'La tour Eiffel a été construite pour l’Exposition universelle de 1889.', en: 'The Eiffel Tower was built for the 1889 World’s Fair.', vi: 'Tháp Eiffel được xây cho Triển lãm Thế giới năm 1889.' }, note: L('Like traduire: je construis, nous construisons; past participle construit.', 'Giống traduire: je construis, nous construisons; phân từ quá khứ construit.') },
  { id: 'v-technologie', fr: 'technologie', pos: 'noun', gender: 'f', article: 'la', plural: 'technologies', ipa: 'tɛk.nɔ.lɔ.ʒi', en: 'technology', vi: 'công nghệ',
    ex: { fr: 'La technologie change vite, mais le bonjour du matin reste.', en: 'Technology changes fast, but the morning bonjour stays.', vi: 'Công nghệ thay đổi nhanh, nhưng lời chào buổi sáng thì vẫn còn đó.' }, note: null },
];

const day = {
  ...meta(36, 1, 'b1', L('Camille’s first day: the passive voice', 'Ngày đầu của Camille: thể bị động')),
  prerequisites: ['fr-b1-w35-d06'],
  outcomes: [
    { id: 'o-passive-form', ...L('Form the passive: être + past participle agreeing with the subject, par + the doer.', 'Tạo câu bị động: être + phân từ quá khứ hợp với chủ ngữ, par + người thực hiện.') },
    { id: 'o-passive-when', ...L('Know when French uses the passive: the doer is unknown or unimportant, or the thing is the topic.', 'Biết khi nào tiếng Pháp dùng thể bị động: không biết hoặc không quan trọng ai làm, hoặc sự vật là chủ đề.') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w36d01-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 6, 60: 8 }, outcomes: ['o-passive-form'],
      title: L('New words: the office and its machines', 'Từ mới: văn phòng và máy móc'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w36d01-v-match', 'vocabulary', 'technology', L('Match each word with its meaning.', 'Nối mỗi từ với nghĩa của nó.'),
          [['le logiciel', L('software', 'phần mềm')], ['le mot de passe', L('password', 'mật khẩu')], ['le fichier', L('computer file', 'tệp')],
           ['l’imprimante', L('printer', 'máy in')], ['enregistrer', L('to save, to record', 'lưu, ghi âm')], ['utiliser', L('to use', 'sử dụng')], ['construire', L('to build', 'xây dựng')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w36d01-v-e1', 'vocabulary', 'technology', L('Before you close the computer, you… your file.', 'Trước khi tắt máy tính, bạn… tệp của mình.'), ['imprimes', 'construis', 'enregistres'], 2, L('enregistrer un fichier = to save a file.', 'enregistrer un fichier = lưu một tệp.'), { optionsVi: ['in', 'xây', 'lưu'] }),
        mcq('w36d01-v-e2', 'vocabulary', 'technology', L('Ne donnez jamais votre… à personne !', 'Đừng bao giờ đưa… của bạn cho ai cả!'), ['mot de passe', 'imprimante', 'technologie'], 0, L('le mot de passe — secret.', 'mật khẩu — phải giữ bí mật.'), { optionsVi: ['mật khẩu', 'máy in', 'công nghệ'] }),
      ],
    },
    {
      id: 'w36d01-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 15, 60: 19 }, outcomes: ['o-passive-form', 'o-passive-when'],
      title: L('Grammar: the passive — être + past participle', 'Ngữ pháp: thể bị động — être + phân từ quá khứ'),
      grammarTopic: { id: 'g-passive-b1', level: 'b1', title: L('The passive voice: être + past participle (present and passé composé), agreement, par', 'Thể bị động: être + phân từ quá khứ (hiện tại và passé composé), sự hợp giống số, par') },
      steps: [
        info('w36d01-g-i1', L('Turn the sentence around', 'Lật ngược câu lại'), [
          { t: 'objective', text: L('Until now, almost every sentence you built had the doer first: Linh ouvre le courrier. This week the sentence turns around: the thing comes first, the doer goes to the end with par — or disappears.', 'Cho đến nay, hầu hết các câu bạn đặt đều đặt người làm lên đầu: Linh ouvre le courrier. Tuần này câu được lật lại: sự vật đứng đầu, người làm chuyển xuống cuối với par — hoặc biến mất.') },
          { t: 'table', head: [L('Active', 'Chủ động'), L('Passive', 'Bị động'), L('Tense of être', 'Thì của être')], rows: [
            ['Linh ouvre le courrier.', 'Le courrier est ouvert par Linh.', L('present: est', 'hiện tại: est')],
            ['Mme Petit a choisi Camille.', 'Camille a été choisie par Mme Petit.', L('passé composé: a été', 'passé composé: a été')],
            ['On change le mot de passe chaque mois.', 'Le mot de passe est changé chaque mois.', L('no doer: no par', 'không có người làm: không có par')]] },
          { t: 'p', text: L('The recipe: subject + être (in the tense you need) + past participle + (par + the doer). The participle agrees with the subject, like an adjective: le fichier est enregistré · la lettre est imprimée · les fichiers sont enregistrés · les lettres sont imprimées. In the passé composé, été never changes: elle a été choisie.', 'Công thức: chủ ngữ + être (ở thì cần dùng) + phân từ quá khứ + (par + người làm). Phân từ hợp giống số với chủ ngữ, như một tính từ: le fichier est enregistré · la lettre est imprimée · les fichiers sont enregistrés · les lettres sont imprimées. Ở passé composé, été không bao giờ thay đổi: elle a été choisie.') },
          { t: 'p', text: L('When do the French use it? When the doer is unknown or unimportant (Le mot de passe est changé chaque mois — who cares who changes it?), and when the thing is the topic. History loves it: La ligne TGV Paris–Lyon a été ouverte en 1981 — the very first TGV line in France. La tour Eiffel a été construite pour l’Exposition universelle de 1889.', 'Người Pháp dùng nó khi nào? Khi không biết hoặc không quan trọng ai làm (Le mot de passe est changé chaque mois — ai đổi thì có sao đâu?), và khi sự vật là chủ đề. Lịch sử rất thích thể bị động: La ligne TGV Paris–Lyon a été ouverte en 1981 — tuyến TGV đầu tiên của nước Pháp. La tour Eiffel a été construite pour l’Exposition universelle de 1889.') },
          { t: 'p', text: L('Culture inside the grammar: before the internet, France had the Minitel — a small screen and keyboard on the phone line, in millions of French homes from the 1980s. It was switched off for good on 30 June 2012: Le Minitel a été éteint en 2012. And the word ordinateur itself was chosen in 1955, when IBM France asked a professor of Latin for a French name for its new machine.', 'Văn hóa trong ngữ pháp: trước internet, nước Pháp đã có Minitel — một màn hình nhỏ và bàn phím nối vào đường dây điện thoại, có mặt trong hàng triệu gia đình Pháp từ những năm 1980. Nó bị tắt hẳn vào ngày 30 tháng sáu năm 2012: Le Minitel a été éteint en 2012. Còn chính từ ordinateur được chọn năm 1955, khi công ty IBM Pháp nhờ một giáo sư tiếng La-tinh đặt tên tiếng Pháp cho cỗ máy mới của họ.') },
          { t: 'mistakes', rows: [
            ['La lettre est imprimé.', 'La lettre est imprimée.', L('The participle agrees with the subject (la lettre → -ée).', 'Phân từ hợp với chủ ngữ (la lettre → -ée).')],
            ['Le courrier est ouvert de Linh.', 'Le courrier est ouvert par Linh.', L('The doer comes with par.', 'Người làm đi với par.')],
            ['Le fichier a enregistré.', 'Le fichier a été enregistré.', L('Without été, the file did the saving! The passé composé passive needs a été.', 'Thiếu été thì cái tệp tự lưu! Bị động ở passé composé cần a été.')]] },
        ]),
        mcq('w36d01-g-e1', 'grammar', 'passive', L('La lettre est … par Camille.', 'Lá thư được… bởi Camille.'), ['imprimé', 'imprimer', 'imprimée'], 2, L('la lettre (feminine) → imprimée.', 'la lettre (giống cái) → imprimée.')),
        mcq('w36d01-g-e2', 'grammar', 'passive', L('Active: « Linh ouvre le courrier. » Passive: « Le courrier … par Linh. »', 'Chủ động: « Linh ouvre le courrier. » Bị động: « Le courrier … par Linh. »'), ['est ouvert', 'a ouvert', 'ouvre'], 0, L('être + participle: est ouvert.', 'être + phân từ: est ouvert.')),
        text('w36d01-g-e3', 'grammar', 'passive', L('Complete with enregistrer: « Les fichiers sont ___ chaque soir. »', 'Điền dạng đúng của enregistrer: « Les fichiers sont ___ chaque soir. »'), ['enregistrés'], L('les fichiers (masculine plural) → enregistrés.', 'les fichiers (giống đực số nhiều) → enregistrés.'), { frame: 'Les fichiers sont ___ chaque soir.' }),
        mcq('w36d01-g-e4', 'grammar', 'passive', L('Camille … par Mme Petit en juin.', 'Camille… bởi bà Petit vào tháng sáu.'), ['a choisi', 'a été choisie', 'a été choisi'], 1, L('Camille is a woman: a été choisie.', 'Camille là nữ: a été choisie.')),
        text('w36d01-g-e5', 'grammar', 'passive', L('Passé composé passive of ouvrir: « La ligne TGV Paris–Lyon ___ en 1981. »', 'Bị động passé composé của ouvrir: « La ligne TGV Paris–Lyon ___ en 1981. »'), ['a été ouverte'], L('la ligne (feminine) → a été ouverte.', 'la ligne (giống cái) → a été ouverte.'), { frame: 'La ligne TGV Paris–Lyon ___ en 1981.' }),
        order('w36d01-g-e6', 'grammar', 'passive', L('Put in order: “The password is changed every month.”', 'Sắp xếp: “Mật khẩu được đổi mỗi tháng.”'),
          ['Le', 'mot', 'de', 'passe', 'est', 'changé', 'chaque', 'mois'], L('No doer, no par: the thing is the topic.', 'Không có người làm, không có par: sự vật là chủ đề.'), ['changé', 'mois', 'Le', 'est', 'passe', 'chaque', 'mot', 'de'], { alts: [['Chaque', 'mois', 'le', 'mot', 'de', 'passe', 'est', 'changé']] }),
        mcq('w36d01-g-e7', 'grammar', 'passive', L('Which sentence is passive?', 'Câu nào là câu bị động?'), ['Linh a imprimé la lettre.', 'La lettre est sur la table.', 'La lettre a été imprimée.'], 2, L('être + participle of an action. « est sur la table » is just a place.', 'être + phân từ của một hành động. « est sur la table » chỉ là vị trí.')),
        mcq('w36d01-g-e8', 'grammar', 'passive', L('Le Minitel a été … en 2012.', 'Minitel đã bị… vào năm 2012.'), ['éteinte', 'éteint', 'éteindre'], 1, L('le Minitel (masculine) → éteint.', 'le Minitel (giống đực) → éteint.')),
        text('w36d01-g-e9', 'grammar', 'passive', L('« Mme Petit signe les lettres. » → « Les lettres sont ___ par Mme Petit. »', '« Mme Petit signe les lettres. » → « Les lettres sont ___ par Mme Petit. »'), ['signées'], L('les lettres (feminine plural) → signées.', 'les lettres (giống cái số nhiều) → signées.'), { frame: 'Les lettres sont ___ par Mme Petit.' }),
      ],
    },
    {
      id: 'w36d01-listen', type: 'listening', skill: 'listening', minutes: { 45: 12, 60: 16 }, outcomes: ['o-passive-when'],
      title: L('Listening: Linh trains Camille', 'Nghe: Linh hướng dẫn Camille'),
      steps: [
        { id: 'w36d01-l-d1', kind: 'dialogue', heading: L('« Ici, tout est enregistré deux fois »', '« Ở đây, mọi thứ được lưu hai lần »'), context: L('Monday 28 June, 9 h, Mme Petit’s office. Camille Roche starts today; she will replace Linh in July. Linh has one week to show her everything.', 'Thứ hai, ngày 28 tháng sáu, 9 giờ, văn phòng của bà Petit. Camille Roche bắt đầu làm việc hôm nay; cô sẽ thay Linh trong tháng bảy. Linh có một tuần để chỉ cho cô mọi thứ.'), lines: [
          { sp: 'Mme Petit', fr: 'Bonjour, Camille, et bienvenue ! Linh va tout vous montrer cette semaine. Vous êtes entre de bonnes mains.', en: 'Hello, Camille, and welcome! Linh will show you everything this week. You’re in good hands.', vi: 'Chào Camille, và chào mừng em! Tuần này Linh sẽ chỉ cho em mọi thứ. Em yên tâm, em đang ở trong tay người đáng tin đấy.' },
          { sp: 'Camille', fr: 'Bonjour, madame. Merci, je suis très contente d’être là. Linh… on se tutoie ?', en: 'Hello, madam. Thank you, I’m very happy to be here. Linh… shall we say tu?', vi: 'Chào bà. Cảm ơn bà, em rất vui được ở đây. Linh… mình xưng hô thân mật nhé?' },
          { sp: 'Linh', fr: 'Avec plaisir ! Alors, le matin, le courrier est ouvert à 9 h. Les lettres importantes sont données à Mme Petit, et elles sont signées avant midi.', en: 'With pleasure! So, in the morning, the post is opened at 9. The important letters are given to Mme Petit, and they are signed before noon.', vi: 'Rất sẵn lòng! Vậy nhé, buổi sáng, thư từ được mở lúc 9 giờ. Những lá thư quan trọng được đưa cho bà Petit, và được ký trước buổi trưa.' },
          { sp: 'Camille', fr: 'Et ce logiciel, il est utilisé par tout le bureau ?', en: 'And this software, is it used by the whole office?', vi: 'Còn phần mềm này, cả văn phòng đều dùng à?' },
          { sp: 'Linh', fr: 'Oui, tous les dossiers sont dedans. Attention : le mot de passe est changé chaque mois. Il a été changé vendredi. Et le soir, tout est enregistré deux fois !', en: 'Yes, all the files are in it. Careful: the password is changed every month. It was changed on Friday. And in the evening, everything is saved twice!', vi: 'Ừ, tất cả hồ sơ đều ở trong đó. Chú ý: mật khẩu được đổi mỗi tháng. Nó vừa được đổi hôm thứ sáu. Và buổi tối, mọi thứ được lưu hai lần!' },
          { sp: 'Linh', fr: 'Ah, et l’imprimante… Elle est souvent en panne. Elle est toujours réparée par Thomas, et personne ne comprend comment.', en: 'Oh, and the printer… It often breaks down. It’s always repaired by Thomas, and nobody understands how.', vi: 'À, còn máy in… Nó hay hỏng lắm. Lúc nào cũng được Thomas sửa, và chẳng ai hiểu anh ấy sửa thế nào.' },
          { sp: 'Mme Petit', fr: 'Et la première règle du bureau, Camille : le matin, on dit bonjour à tout le monde. La technologie change, le bonjour reste !', en: 'And the office’s first rule, Camille: in the morning, you say hello to everyone. Technology changes, the bonjour stays!', vi: 'Và quy tắc đầu tiên của văn phòng, Camille: buổi sáng, phải chào tất cả mọi người. Công nghệ thay đổi, lời chào thì vẫn còn!' },
          { sp: 'Camille', fr: 'Bonjour, Thomas !', en: 'Hello, Thomas!', vi: 'Chào anh Thomas!' }],
          glossary: [['être entre de bonnes mains', L('to be in good hands', 'được giao cho người giỏi, ở trong tay người đáng tin')], ['dedans', L('inside (it)', 'ở trong đó')]] },
        mcq('w36d01-l-q1', 'listening', 'work', L('When is the post opened?', 'Thư từ được mở lúc nào?'), ['At 9 h', 'At noon', 'In the evening'], 0, L('le courrier est ouvert à 9 h.', 'thư được mở lúc 9 giờ.'), { optionsVi: ['Lúc 9 giờ', 'Buổi trưa', 'Buổi tối'] }),
        mcq('w36d01-l-q2', 'listening', 'passive', L('« Le mot de passe est changé chaque mois. » Who changes it?', '« Le mot de passe est changé chaque mois. » Ai đổi mật khẩu?'), ['Linh', 'Mme Petit', 'We are not told'], 2, L('No par: the passive hides the doer — it doesn’t matter.', 'Không có par: thể bị động giấu người làm — điều đó không quan trọng.'), { optionsVi: ['Linh', 'Bà Petit', 'Không được nói'] }),
        mcq('w36d01-l-q3', 'listening', 'register', L('What does Camille ask Linh?', 'Camille hỏi Linh điều gì?'), ['If they can say tu to each other', 'Where the printer is', 'Her password'], 0, L('« On se tutoie ? » — two young colleagues, and the offer is accepted.', '« On se tutoie ? » — hai đồng nghiệp trẻ, và lời đề nghị được chấp nhận.'), { optionsVi: ['Hai người có thể xưng tu không', 'Máy in ở đâu', 'Mật khẩu của cô'] }),
        mcq('w36d01-l-q4', 'listening', 'passive', L('Who repairs the printer?', 'Ai sửa máy in?'), ['Linh', 'Thomas', 'Camille'], 1, L('Elle est toujours réparée par Thomas — par shows the doer.', 'Elle est toujours réparée par Thomas — par chỉ người làm.'), { optionsVi: ['Linh', 'Thomas', 'Camille'] }),
        mcq('w36d01-l-q5', 'listening', 'work', L('What is the office’s first rule, according to Mme Petit?', 'Theo bà Petit, quy tắc đầu tiên của văn phòng là gì?'), ['Never print', 'Say bonjour to everyone in the morning', 'Change the password'], 1, L('In a French office, you greet each colleague on arrival — a real rule of savoir-vivre.', 'Ở văn phòng Pháp, khi đến nơi phải chào từng đồng nghiệp — một quy tắc ứng xử thật sự.'), { optionsVi: ['Không bao giờ in', 'Chào mọi người vào buổi sáng', 'Đổi mật khẩu'] }),
        dictation('w36d01-l-dict1', 'Le soir, tous les fichiers sont enregistrés.', L('fichiers is masculine plural → enregistrés.', 'fichiers là giống đực số nhiều → enregistrés.')),
      ],
    },
    {
      id: 'w36d01-produce', type: 'production', skill: 'writing', minutes: { 45: 7, 60: 9 }, outcomes: ['o-passive-form'],
      title: L('Writing and speaking: how things are done', 'Viết và nói: mọi việc được làm thế nào'),
      steps: [
        { id: 'w36d01-w1', kind: 'write', skill: 'writing',
          prompt: L('Write three or four sentences about how things are done at your office, your school or your home. Use the passive at least twice, and par once.', 'Viết ba hoặc bốn câu về cách mọi việc được làm ở văn phòng, trường học hoặc nhà bạn. Dùng thể bị động ít nhất hai lần, và par một lần.'),
          model: 'Chez moi, les courses sont faites le samedi matin, au marché. Le dîner est souvent préparé par mon frère. Les fenêtres sont ouvertes tous les matins, même en hiver. Et le dimanche, les photos de la semaine sont envoyées à ma grand-mère !',
          hints: [{ re: "(?<![a-zà-ÿœ])(est|sont|été)\\s+(souvent\\s+|toujours\\s+)?[a-zà-ÿœ]+(é|ée|és|ées|t|te|tes|ts|is|ise|ises|u|ue|us|ues)(?![a-zà-ÿœ])", label: L('A passive: être + participle.', 'Một câu bị động: être + phân từ.'), miss: L('Add a passive: … est / sont + participle.', 'Thêm câu bị động: … est / sont + phân từ.') },
            { re: "(?<![a-zà-ÿœ])par(?![a-zà-ÿœ])", label: L('A doer with par.', 'Người làm với par.'), miss: L('Name the doer once: … par mon frère.', 'Nêu người làm một lần: … par mon frère.') }],
          checklist: [L('The participle agrees with the subject.', 'Phân từ hợp với chủ ngữ.'), L('No par when the doer doesn’t matter.', 'Không dùng par khi người làm không quan trọng.')] },
        { id: 'w36d01-s1', kind: 'speak', skill: 'speaking', optional45: true,
          prompt: L('A new colleague asks how the post works at your office. Answer aloud in three sentences, with the passive.', 'Một đồng nghiệp mới hỏi thư từ ở văn phòng bạn được xử lý thế nào. Trả lời to trong ba câu, dùng thể bị động.'),
          question: 'Et le courrier, ça marche comment, chez vous ?', reference: 'Le courrier est ouvert le matin, à 9 h. Les lettres importantes sont données à la cheffe, et elles sont signées avant midi. Les autres sont lues dans la journée.' },
      ],
    },
    {
      id: 'w36d01-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 5, 60: 8 }, outcomes: ['o-passive-form'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        mcq('w36d01-c1', 'grammar', 'passive', L('Les lettres ont été…', 'Những lá thư đã được…'), ['imprimés', 'imprimées', 'imprimé'], 1, L('les lettres (feminine plural) → imprimées; été never changes.', 'les lettres (giống cái số nhiều) → imprimées; été không bao giờ đổi.')),
        text('w36d01-c2', 'vocabulary', 'technology', L('Complete: Ce ___ est utilisé par tout le bureau. (software)', 'Hoàn thành: Ce ___ est utilisé par tout le bureau. (phần mềm)'), ['logiciel'], L('le logiciel.', 'le logiciel.'), { frame: 'Ce ___ est utilisé par tout le bureau.' }),
        mcq('w36d01-c3', 'grammar', 'cause-consequence', L('Review from week 35: … le mot de passe a été changé, Camille ne peut pas ouvrir le logiciel.', 'Ôn tuần 35: … mật khẩu đã được đổi, Camille không mở được phần mềm.'), ['Comme', 'Car', 'Donc'], 0, L('Reason first → comme.', 'Lý do đứng đầu → comme.')),
      ],
    },
  ],
};

day.provenance.created = '2026-12-01';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-12-01', by: 'Claude (AI acting as French teacher) + automated QA', notes: "Passive introduced carefully (first week it is allowed): être + participle, agreement, par. Culture: TGV Paris–Lyon 1981, Minitel (switched off 30 June 2012), « ordinateur » coined 1955 for IBM France, « logiciel » c. 1970, the office bonjour rule. Review: ranger (taught day 4) removed from the model and reference; a hint regex missed masculine -t participles (est ouvert) — fixed; the objective no longer claims every earlier sentence put the doer first; canon: Camille was hired in June (not « le 15 juin », the interview date); Vietnamese register of Mme Petit's welcome improved." };

module.exports = day;
