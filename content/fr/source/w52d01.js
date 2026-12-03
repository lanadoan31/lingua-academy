// Week 52 · Day 1 — DELF B2 preparation, final week (mock exam and readiness), new grammar and vocabulary: the B2 traps to check before handing in a paper — subjunctive or indicative (bien que / avant que + subjunctive; après que, il est certain que, force est de constater que + indicative), si + imparfait → conditionnel (never « si + conditionnel »), the agreement of the past participle with avoir (the direct object placed before), elision and register. Exam-day words: une épreuve, une convocation, une pièce d'identité. Story: Monday 18 October, evening class: Mme Dubois announces the mock exam week. Culture: the Sainte-Chapelle in Paris, built for Louis IX to house the relics of the Passion, including the Crown of Thorns, and consecrated in 1248; its walls of stained glass. DELF facts: docs/DELF_B2_FACTS.md. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-epreuve', fr: 'épreuve', pos: 'noun', gender: 'f', article: 'l’', plural: 'épreuves', ipa: 'e.pʁœv', en: 'test, paper (of an exam); ordeal', vi: 'phần thi; thử thách',
    ex: { fr: 'Le DELF B2 compte quatre épreuves.', en: 'The DELF B2 has four tests.', vi: 'DELF B2 gồm bốn phần thi.' }, note: L('l’épreuve écrite / orale = the written / oral test.', 'l’épreuve écrite / orale = phần thi viết / nói.') },
  { id: 'v-convocation', fr: 'convocation', pos: 'noun', gender: 'f', article: 'la', plural: 'convocations', ipa: 'kɔ̃.vɔ.ka.sjɔ̃', en: 'official notice to attend (an exam, a meeting)', vi: 'giấy triệu tập, giấy báo dự thi',
    ex: { fr: 'N’oubliez pas votre convocation le jour de l’examen.', en: 'Don’t forget your notice to attend on the day of the exam.', vi: 'Đừng quên giấy báo dự thi vào ngày thi.' }, note: L('The exam centre sends it; its rules vary by centre.', 'Trung tâm thi gửi giấy này; quy định khác nhau tùy trung tâm.') },
  { id: 'v-piece-identite', fr: 'pièce d’identité', pos: 'noun', gender: 'f', article: 'la', plural: 'pièces d’identité', ipa: 'pjɛs di.dɑ̃.ti.te', en: 'identity document', vi: 'giấy tờ tùy thân',
    ex: { fr: 'Une pièce d’identité vous sera demandée.', en: 'You will be asked for an identity document.', vi: 'Bạn sẽ được yêu cầu xuất trình giấy tờ tùy thân.' }, note: null },
  { id: 'v-piege', fr: 'piège', pos: 'noun', gender: 'm', article: 'le', plural: 'pièges', ipa: 'pjɛʒ', en: 'trap', vi: 'cái bẫy',
    ex: { fr: '« Si j’aurais » est un piège classique.', en: '“Si j’aurais” is a classic trap.', vi: '« Si j’aurais » là một cái bẫy kinh điển.' }, note: L('tomber dans le piège = to fall into the trap.', 'tomber dans le piège = rơi vào bẫy.') },
  { id: 'v-relique', fr: 'relique', pos: 'noun', gender: 'f', article: 'la', plural: 'reliques', ipa: 'ʁə.lik', en: 'relic', vi: 'thánh tích, di vật',
    ex: { fr: 'La Sainte-Chapelle a été construite pour abriter des reliques.', en: 'The Sainte-Chapelle was built to house relics.', vi: 'Nhà nguyện Sainte-Chapelle được xây để lưu giữ thánh tích.' }, note: null },
  { id: 'v-consacrer', fr: 'consacrer', pos: 'verb', ipa: 'kɔ̃.sa.kʁe', en: 'to consecrate; to devote', vi: 'thánh hiến; dành cho',
    ex: { fr: 'La chapelle a été consacrée en 1248.', en: 'The chapel was consecrated in 1248.', vi: 'Nhà nguyện được thánh hiến năm 1248.' }, note: L('consacrer du temps à = to devote time to.', 'consacrer du temps à = dành thời gian cho.') },
];

const day = {
  ...meta(52, 1, 'b2', L('The B2 traps — the Sainte-Chapelle', 'Những cái bẫy B2 — nhà nguyện Sainte-Chapelle')),
  prerequisites: ['fr-delf-b2-w51-d06'],
  outcomes: [
    { id: 'o-pieges', ...L('Check a text for the classic B2 traps: mood, si-clauses, participle agreement, elision, register.', 'Kiểm tra một bài viết để tìm những cái bẫy B2 kinh điển: thức, câu điều kiện si, hợp phân từ, lược âm, văn phong.') },
    { id: 'o-semaine-blanche', ...L('Know how this week’s mock exam works and what it can and cannot tell you.', 'Biết tuần thi thử này diễn ra thế nào và nó có thể cũng như không thể cho bạn biết điều gì.') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w52d01-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 6, 60: 8 }, outcomes: ['o-semaine-blanche'],
      title: L('New words: exam day and a royal chapel', 'Từ mới: ngày thi và một nhà nguyện hoàng gia'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w52d01-v-match', 'vocabulary', 'exams', L('Match each word with its meaning.', 'Nối mỗi từ với nghĩa của nó.'),
          [['l’épreuve', L('test (of an exam)', 'phần thi')], ['la convocation', L('notice to attend', 'giấy báo dự thi')], ['la pièce d’identité', L('identity document', 'giấy tờ tùy thân')], ['le piège', L('trap', 'cái bẫy')], ['la relique', L('relic', 'thánh tích')], ['consacrer', L('to consecrate', 'thánh hiến')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
      ],
    },
    {
      id: 'w52d01-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 14, 60: 18 }, outcomes: ['o-pieges'],
      title: L('Five traps to check before handing in', 'Năm cái bẫy cần kiểm tra trước khi nộp bài'),
      grammarTopic: { id: 'g-pieges-b2', level: 'b2', title: L('The B2 traps: subjunctive or indicative (bien que, avant que + subjunctive; après que, il est certain que + indicative); si + imparfait → conditionnel; past participle with avoir agreeing with a preceding direct object; elision; register', 'Những cái bẫy B2: subjonctif hay indicatif (bien que, avant que + subjonctif; après que, il est certain que + indicatif); si + imparfait → conditionnel; phân từ quá khứ với avoir hợp với bổ ngữ trực tiếp đứng trước; lược âm (élision); văn phong') },
      steps: [
        info('w52d01-g-i1', L('The checklist', 'Bảng kiểm'), [
          { t: 'table', head: [L('Trap', 'Bẫy'), L('Wrong', 'Sai'), L('Right', 'Đúng')], rows: [
            [L('mood after a conjunction', 'thức sau liên từ'), 'bien qu’il est tard', 'bien qu’il soit tard · après qu’il est parti'],
            [L('si-clause', 'câu điều kiện si'), 'si j’aurais le temps', 'si j’avais le temps, je viendrais'],
            [L('participle with avoir', 'phân từ với avoir'), 'les vitraux que j’ai vu', 'les vitraux que j’ai vus'],
            [L('elision', 'lược âm'), 'je ai, si il, que elle', 'j’ai, s’il, qu’elle'],
            [L('register', 'văn phong'), 'du coup, c’est pas', 'par conséquent, ce n’est pas']] },
          { t: 'p', text: L('Après que takes the indicative in careful French (après qu’il est parti), even though the subjunctive is often heard; avant que takes the subjunctive. The manual suggests keeping 5 to 10 minutes at the end of the written test to check spelling and grammar: use this list.', 'Après que đi với indicatif trong tiếng Pháp chuẩn mực (après qu’il est parti), dù người ta thường nghe dùng subjonctif; avant que đi với subjonctif. Sổ tay khuyên dành 5 đến 10 phút cuối bài thi viết để kiểm tra chính tả và ngữ pháp: hãy dùng bảng này.') },
        ]),
        mcq('w52d01-g-e1', 'grammar', 'subjonctif', L('« Bien que la chapelle … petite, elle est magnifique. » (être)', '« Bien que la chapelle … petite, elle est magnifique. » (être)'), ['est', 'serait', 'soit'], 2, L('bien que + subjunctive.', 'bien que + subjonctif.')),
        mcq('w52d01-g-e2', 'grammar', 'si-clauses', L('« Si j’… le temps, je visiterais la Sainte-Chapelle. » (avoir)', '« Si j’… le temps, je visiterais la Sainte-Chapelle. » (avoir)'), ['aurais', 'aie', 'avais'], 2, L('si + imparfait, then conditionnel.', 'si + imparfait, rồi conditionnel.')),
        text('w52d01-g-e3', 'grammar', 'participles', L('Agree the participle: « Les vitraux que nous avons ___ étaient superbes. » (voir)', 'Hợp phân từ: « Les vitraux que nous avons ___ étaient superbes. » (voir)'), ['vus'], L('que = les vitraux (m. pl.), placed before avoir → vus.', 'que = les vitraux (giống đực số nhiều), đứng trước avoir → vus.'), { frame: 'que nous avons ___' }),
        mcq('w52d01-g-e4', 'grammar', 'subjonctif', L('« Il est certain que la chapelle … très visitée. » (être)', '« Il est certain que la chapelle … très visitée. » (être)'), ['soit', 'être', 'est'], 2, L('Certainty → indicative.', 'Sự chắc chắn → indicatif.')),
        mcq('w52d01-g-e5', 'grammar', 'subjonctif', L('« Relisez votre copie avant que le temps ne … écoulé. » (être; écoulé = up, elapsed)', '« Relisez votre copie avant que le temps ne … écoulé. » (être; écoulé = hết)'), ['est', 'sera', 'soit'], 2, L('avant que + subjunctive (the ne here is optional and not negative).', 'avant que + subjonctif (ne ở đây không bắt buộc và không mang nghĩa phủ định).')),
        mcq('w52d01-g-e6', 'grammar', 'register', L('Which sentence is correct in a formal text?', 'Câu nào đúng trong một văn bản trang trọng?'), ['Si il pleut, la visite est annulée.', 'S’il pleut, la visite est annulée.', 'Si il pleuvrait, la visite serait annulée.'], 1, L('si + il → s’il.', 'si + il → s’il.')),
      ],
    },
    {
      id: 'w52d01-pron', type: 'pronunciation', skill: 'pronunciation', minutes: { 45: 5, 60: 7 }, outcomes: ['o-pieges'],
      title: L('Pronunciation: when the agreement can be heard', 'Phát âm: khi sự hợp giống nghe được'),
      steps: [
        info('w52d01-p-i1', L('Heard or not?', 'Nghe được hay không?'), [
          { t: 'p', text: L('Most participle agreements are silent: vu / vus / vue sound the same [vy]. But some can be heard: « la lettre que j’ai écrite » [e.kʁit], « la porte qu’il a ouverte » [u.vɛʁt]. Listen for a consonant sounded before the final -e (écrite, ouverte).', 'Phần lớn sự hợp giống của phân từ không nghe được: vu / vus / vue đọc giống nhau [vy]. Nhưng một số nghe được: « la lettre que j’ai écrite » [e.kʁit], « la porte qu’il a ouverte » [u.vɛʁt]. Hãy nghe phụ âm cuối đứng trước -e.') },
        ]),
        mcq('w52d01-p-e1', 'pronunciation', 'participles', L('In which phrase can you hear the feminine agreement?', 'Trong cụm nào bạn nghe được sự hợp giống cái?'), ['la chapelle que j’ai vue', 'la lettre que j’ai écrite', 'la visite que j’ai aimée'], 1, L('écrite [e.kʁit]: the t is heard.', 'écrite [e.kʁit]: âm t được đọc.')),
        mcq('w52d01-p-e2', 'pronunciation', 'participles', L('« vu », « vus », « vue » sound…', '« vu », « vus », « vue » đọc…'), ['the same', 'all different', 'different only in the plural'], 0, L('All [vy].', 'Đều là [vy].'), { optionsVi: ['giống nhau', 'khác nhau hoàn toàn', 'chỉ khác ở số nhiều'] }),
        dictation('w52d01-p-dict1', 'La lettre que j’ai écrite est sur la table.', L('écrite: agreement heard [e.kʁit].', 'écrite: nghe được sự hợp giống [e.kʁit].')),
      ],
    },
    {
      id: 'w52d01-listen', type: 'listening', skill: 'listening', minutes: { 45: 10, 60: 13 }, outcomes: ['o-semaine-blanche'],
      title: L('Listening: « Une semaine d’épreuves blanches »', 'Nghe: « Một tuần thi thử »'),
      steps: [
        { id: 'w52d01-l-d1', kind: 'dialogue', heading: L('The last week of the course', 'Tuần cuối của khóa học'), context: L('Monday 18 October, evening class, salle 12. Mme Dubois (vous) explains the mock exam week. Linh, Minh, Mei and Yuki are there.', 'Thứ hai, ngày 18 tháng mười, buổi học tối, phòng 12. Cô Dubois (xưng vous) giải thích tuần thi thử. Linh, Minh, Mei và Yuki có mặt.'), lines: [
          { sp: 'Mme Dubois', fr: 'Cette semaine est notre semaine d’épreuves blanches : chaque jour, une épreuve dans le format du DELF B2. Mardi l’écoute, mercredi la lecture, jeudi l’écrit, vendredi l’oral. Samedi, nous ferons le bilan.', en: 'This week is our week of mock tests: every day, one test in the format of the DELF B2. Tuesday listening, Wednesday reading, Thursday writing, Friday speaking. On Saturday we will take stock.', vi: 'Tuần này là tuần thi thử của chúng ta: mỗi ngày một phần thi theo hình thức DELF B2. Thứ ba nghe, thứ tư đọc, thứ năm viết, thứ sáu nói. Thứ bảy, chúng ta sẽ tổng kết.' },
          { sp: 'Mei', fr: 'Et à la fin, vous nous donnerez une note ?', en: 'And at the end, will you give us a mark?', vi: 'Và cuối cùng, cô sẽ cho chúng em điểm ạ?' },
          { sp: 'Mme Dubois', fr: 'Pour l’écoute et la lecture, vous pourrez compter vos bonnes réponses. Mais ce ne sera pas une note officielle, et personne ne peut vous promettre un résultat. Seule une vraie session d’examen, avec de vrais examinateurs, permet d’obtenir le diplôme.', en: 'For listening and reading, you will be able to count your correct answers. But it will not be an official mark, and nobody can promise you a result. Only a real exam session, with real examiners, can lead to the diploma.', vi: 'Với phần nghe và đọc, các em sẽ có thể đếm số câu đúng. Nhưng đó không phải là điểm chính thức, và không ai có thể hứa với các em một kết quả. Chỉ một kỳ thi thật, với giám khảo thật, mới có thể giúp các em đạt văn bằng.' },
          { sp: 'Minh', fr: 'Et pour l’échauffement, ce soir ?', en: 'And for the warm-up tonight?', vi: 'Còn phần khởi động tối nay thì sao ạ?' },
          { sp: 'Mme Dubois', fr: 'Une petite chronique. Écoutez : la Sainte-Chapelle, à Paris, a été construite pour le roi Louis IX, qu’on appelle Saint Louis. Elle devait abriter des reliques, dont la couronne d’épines, et elle a été consacrée en 1248. À l’étage, les murs semblent faits de lumière : ce sont presque entièrement des vitraux.', en: 'A short chronicle. Listen: the Sainte-Chapelle in Paris was built for King Louis IX, known as Saint Louis. It was meant to house relics, including the Crown of Thorns, and it was consecrated in 1248. Upstairs, the walls seem made of light: they are almost entirely stained glass.', vi: 'Một chuyên mục nhỏ. Các em nghe nhé: nhà nguyện Sainte-Chapelle ở Paris được xây cho vua Louis IX, người được gọi là Thánh Louis. Nó được dùng để lưu giữ thánh tích, trong đó có mão gai, và được thánh hiến năm 1248. Ở tầng trên, những bức tường dường như làm bằng ánh sáng: chúng gần như hoàn toàn là kính màu.' },
          { sp: 'Yuki', fr: 'Bien qu’elle soit petite, c’est la plus belle église que j’aie vue à Paris !', en: 'Although it is small, it’s the most beautiful church I have seen in Paris!', vi: 'Dù nhỏ, đó là nhà thờ đẹp nhất mà em từng thấy ở Paris!' }],
          glossary: [['une épreuve blanche', L('a mock test (« un examen blanc » = a mock exam)', 'một bài thi thử (« un examen blanc » = kỳ thi thử)')], ['la couronne d’épines', L('the Crown of Thorns (a relic of the Passion of Christ)', 'mão gai (một thánh tích về cuộc Khổ nạn của Chúa Kitô)')], ['abriter', L('to house, to shelter', 'lưu giữ, che chở')], ['l’échauffement', L('the warm-up', 'phần khởi động')]] },
        mcq('w52d01-l-q1', 'listening', 'exams', L('1. Which test is on Thursday?', '1. Thứ năm là phần thi nào?'), ['listening', 'writing', 'speaking'], 1, L('« jeudi l’écrit ».', '« jeudi l’écrit ».'), { optionsVi: ['nghe', 'viết', 'nói'] }),
        mcq('w52d01-l-q2', 'listening', 'exams', L('2. What does Mme Dubois say about marks?', '2. Cô Dubois nói gì về điểm số?'), ['She will give official marks', 'You can count your correct answers, but it is not an official mark and no result can be promised', 'There will be no correction at all'], 1, L('Honesty: self-assessment, not an official result.', 'Trung thực: tự đánh giá, không phải kết quả chính thức.'), { optionsVi: ['Cô sẽ cho điểm chính thức', 'Có thể đếm số câu đúng, nhưng đó không phải điểm chính thức và không ai hứa được kết quả', 'Sẽ không có chữa bài'] }),
        mcq('w52d01-l-q3', 'listening', 'culture', L('3. For whom was the Sainte-Chapelle built?', '3. Nhà nguyện Sainte-Chapelle được xây cho ai?'), ['Louis XIV', 'Louis IX, known as Saint Louis', 'François Ier'], 1, L('« le roi Louis IX, qu’on appelle Saint Louis ».', '« le roi Louis IX, qu’on appelle Saint Louis ».'), { optionsVi: ['Louis XIV', 'Louis IX, được gọi là Thánh Louis', 'François Ier'] }),
        text('w52d01-l-q4', 'listening', 'culture', L('4. In which year was it consecrated? (number)', '4. Nó được thánh hiến năm nào? (số)'), ['1248', 'en 1248'], L('« consacrée en 1248 ».', '« consacrée en 1248 ».'), { frame: '___' }),
        mcq('w52d01-l-q5', 'listening', 'subjonctif', L('5. « Bien qu’elle soit petite, c’est la plus belle église que j’aie vue » — why « aie vue »?', '5. « Bien qu’elle soit petite, c’est la plus belle église que j’aie vue » — vì sao « aie vue »?'), ['after a superlative (la plus belle… que), the subjunctive is common; vue agrees with que = l’église', 'it is a mistake', 'because of « Paris »'], 0, L('Superlative + que + subjunctive (often); agreement with the preceding direct object.', 'So sánh nhất + que + subjonctif (thường dùng); hợp với bổ ngữ trực tiếp đứng trước.'), { optionsVi: ['sau so sánh nhất (la plus belle… que), subjonctif thường được dùng; vue hợp với que = l’église', 'đó là một lỗi', 'vì « Paris »'] }),
        dictation('w52d01-l-dict1', 'Elle a été consacrée en 1248.', L('consacrée agrees with elle (être).', 'consacrée hợp với elle (être).')),
      ],
    },
    {
      id: 'w52d01-produce', type: 'production', skill: 'writing', minutes: { 45: 6, 60: 8 }, outcomes: ['o-pieges'],
      title: L('Writing: correct a paragraph', 'Viết: sửa một đoạn văn'),
      steps: [
        { id: 'w52d01-w1', kind: 'write', skill: 'writing',
          prompt: L('Copy and correct this paragraph (five traps): « Bien que la Sainte-Chapelle est petite, les vitraux que j’ai vu sont immenses. Si j’aurais plus de temps, je y retournerais. Du coup, je la recommande. »', 'Chép lại và sửa đoạn văn này (năm cái bẫy): « Bien que la Sainte-Chapelle est petite, les vitraux que j’ai vu sont immenses. Si j’aurais plus de temps, je y retournerais. Du coup, je la recommande. »'),
          model: 'Bien que la Sainte-Chapelle soit petite, les vitraux que j’ai vus sont immenses. Si j’avais plus de temps, j’y retournerais. Par conséquent, je la recommande.',
          hints: [{ re: "(?<![a-zà-ÿœ])soit petite", label: L('bien que + subjunctive.', 'bien que + subjonctif.'), miss: L('Bien que + subjunctive: soit.', 'Bien que + subjonctif: soit.') },
            { re: "(?<![a-zà-ÿœ])vus(?![a-zà-ÿœ])", label: L('vus agrees.', 'vus đã hợp.'), miss: L('que = les vitraux → vus.', 'que = les vitraux → vus.') },
            { re: "(?<![a-zà-ÿœ])si j[’']avais", label: L('si + imparfait.', 'si + imparfait.'), miss: L('Si j’avais…', 'Si j’avais…') },
            { re: "(?<![a-zà-ÿœ])j[’']y ", label: L('Elision: j’y.', 'Lược âm: j’y.'), miss: L('je + y → j’y.', 'je + y → j’y.') },
            { re: "(?<![a-zà-ÿœ])(par conséquent|en conséquence|c[’']est pourquoi|donc|ainsi|aussi)(?![a-zà-ÿœ])", label: L('A formal connector.', 'Một từ nối trang trọng.'), miss: L('Replace du coup: par conséquent / c’est pourquoi.', 'Thay du coup: par conséquent / c’est pourquoi.') }],
          checklist: [L('Five corrections.', 'Năm chỗ sửa.'), L('Nothing else changed.', 'Không thay đổi gì khác.')] },
      ],
    },
    {
      id: 'w52d01-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 4, 60: 6 }, outcomes: ['o-pieges', 'o-semaine-blanche'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        mcq('w52d01-c1', 'grammar', 'subjonctif', L('« Après qu’il … parti, la classe a commencé. » (careful French)', '« Après qu’il … parti, la classe a commencé. » (tiếng Pháp chuẩn mực)'), ['soit', 'était', 'fût'], 1, L('après que + indicative in careful French.', 'après que + indicatif trong tiếng Pháp chuẩn mực.')),
        mcq('w52d01-c2', 'vocabulary', 'culture', L('The Sainte-Chapelle is famous above all for…', 'Nhà nguyện Sainte-Chapelle nổi tiếng nhất nhờ…'), ['its stained glass', 'its tower', 'its gardens'], 0, L('Walls almost entirely of stained glass.', 'Tường gần như hoàn toàn bằng kính màu.'), { optionsVi: ['kính màu', 'ngọn tháp', 'khu vườn'] }),
        mcq('w52d01-c3', 'grammar', 'exams', L('A mock exam in this course gives you…', 'Một bài thi thử trong khóa học này cho bạn…'), ['an official DELF mark', 'a practice and a self-assessment, not an official result', 'the diploma'], 1, L('Only a real exam session can lead to the diploma (awarded by the French Ministry of Education).', 'Chỉ kỳ thi thật mới có thể dẫn đến văn bằng (do Bộ Giáo dục Pháp cấp).'), { optionsVi: ['điểm DELF chính thức', 'một buổi luyện tập và tự đánh giá, không phải kết quả chính thức', 'văn bằng'] }),
        mcq('w52d01-c4', 'grammar', 'presentations', L('Review (week 51): « J’en viens maintenant … limites. »', 'Ôn (tuần 51): « J’en viens maintenant … limites. »'), ['aux', 'des', 'les'], 0, L('venir à + les = aux.', 'venir à + les = aux.')),
      ],
    },
  ],
};

day.provenance.created = '2026-12-02';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-12-02', by: 'Claude (AI acting as French teacher) + automated QA', notes: "Final week (mock exam and readiness), day 1: the B2 traps to check before handing in (mood after conjunctions, si-clauses, participle agreement, elision, register); exam-day words. Story: Monday 18 October, Mme Dubois announces the week of mock tests and says a mock count is not an official mark. Culture: the Sainte-Chapelle (Louis IX, the Crown of Thorns, consecrated 1248). Review (incl. an independent second AI reader with web checks): **who awards the diploma** — « Seul le vrai examen délivre le diplôme » replaced by « Seule une vraie session d’examen… permet d’obtenir le diplôme » (the diploma is issued by the ministry); « semaine blanche » usually means a week without classes (now « semaine d’épreuves blanches »); « avant que le temps ne soit fini » → « écoulé »; Vietnamese « lược âm » (elision), not « nối âm » (liaison); a pronunciation tip worded backwards; « en conséquence » accepted." };

module.exports = day;
