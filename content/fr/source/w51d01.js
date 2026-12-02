// Week 51 · Day 1 — DELF B2 preparation (writing and speaking), new grammar and vocabulary: the written production as FEI describes it — one exercise, 1 hour, « 250 mots minimum », defend a personal point of view (a contribution to a forum debate or a formal letter) — and the plan of an argued text: introduction (accroche, problématique, annonce du plan), development (arguments, examples, a concession), conclusion (bilan, ouverture). New expressions: force est de constater que + indicative, à mon sens, d'une part… d'autre part. Story: Monday 11 October, evening class: Mme Dubois gives the forum subject « Faut-il protéger les produits du terroir ? ». Culture: French cheese — Roquefort, made from raw sheep's milk and ripened in the caves of Roquefort-sur-Soulzon, the first cheese with an appellation d'origine (law of 1925); the remark about « 246 cheeses » attributed to de Gaulle. DELF facts: docs/DELF_B2_FACTS.md. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-force-constater', fr: 'force est de constater que', pos: 'expression', ipa: 'fɔʁs ɛ də kɔ̃s.ta.te kə', en: 'one has to admit that, the fact is that', vi: 'phải thừa nhận rằng',
    ex: { fr: 'Force est de constater que les petits producteurs disparaissent.', en: 'One has to admit that small producers are disappearing.', vi: 'Phải thừa nhận rằng những nhà sản xuất nhỏ đang biến mất.' }, note: L('Formal, written style; followed by the indicative.', 'Trang trọng, văn viết; theo sau là thức trực thuyết (indicatif).') },
  { id: 'v-terroir', fr: 'terroir', pos: 'noun', gender: 'm', article: 'le', plural: 'terroirs', ipa: 'tɛ.ʁwaʁ', en: 'local area and its traditions (soil, climate, know-how); les produits du terroir = local specialities', vi: 'vùng đất và truyền thống địa phương (đất, khí hậu, tay nghề); les produits du terroir = đặc sản địa phương',
    ex: { fr: 'Le Roquefort est un produit du terroir de l’Aveyron.', en: 'Roquefort is a local speciality of the Aveyron.', vi: 'Roquefort là một đặc sản của vùng Aveyron.' }, note: L('No exact English word; the French word is often borrowed.', 'Không có từ tiếng Anh tương đương; người ta thường mượn nguyên từ tiếng Pháp.') },
  { id: 'v-brebis', fr: 'brebis', pos: 'noun', gender: 'f', article: 'la', plural: 'brebis', ipa: 'bʁə.bi', en: 'ewe, sheep', vi: 'cừu cái',
    ex: { fr: 'Le Roquefort est fait avec du lait de brebis.', en: 'Roquefort is made with sheep’s milk.', vi: 'Roquefort được làm từ sữa cừu.' }, note: L('Same form in the plural.', 'Số nhiều giữ nguyên.') },
  { id: 'v-affiner', fr: 'affiner', pos: 'verb', ipa: 'a.fi.ne', en: 'to mature, to ripen (cheese); to refine', vi: 'ủ chín (phô mai); trau chuốt',
    ex: { fr: 'Ce fromage est affiné dans des grottes.', en: 'This cheese is matured in caves.', vi: 'Loại phô mai này được ủ chín trong hang đá.' }, note: L('l’affinage = maturing; un affineur = a cheese maturer.', 'l’affinage = quá trình ủ; un affineur = người ủ phô mai.') },
  { id: 'v-grotte', fr: 'grotte', pos: 'noun', gender: 'f', article: 'la', plural: 'grottes', ipa: 'ɡʁɔt', en: 'cave', vi: 'hang động',
    ex: { fr: 'On visite les grottes de Roquefort.', en: 'You can visit the caves of Roquefort.', vi: 'Có thể tham quan các hang ở Roquefort.' }, note: null },
  { id: 'v-a-mon-sens', fr: 'à mon sens', pos: 'expression', ipa: 'a mɔ̃ sɑ̃s', en: 'in my view', vi: 'theo tôi',
    ex: { fr: 'À mon sens, il faut aider les petits producteurs.', en: 'In my view, small producers must be helped.', vi: 'Theo tôi, cần giúp đỡ những nhà sản xuất nhỏ.' }, note: L('Slightly more formal than selon moi; the final s of sens is pronounced.', 'Trang trọng hơn selon moi một chút; chữ s cuối của sens được phát âm.') },
];

const day = {
  ...meta(51, 1, 'b2', L('Planning 250 words — the cheese of the caves', 'Lên dàn ý 250 từ — phô mai trong hang đá')),
  prerequisites: ['fr-delf-b2-w50-d06'],
  outcomes: [
    { id: 'o-plan-pe', ...L('Plan an argued text of at least 250 words: introduction, development, conclusion.', 'Lên dàn ý một bài nghị luận ít nhất 250 từ: mở bài, thân bài, kết luận.') },
    { id: 'o-format-pe', ...L('Know the written production of the DELF B2 as FEI describes it.', 'Nắm được phần thi viết DELF B2 theo mô tả của FEI.') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w51d01-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 6, 60: 8 }, outcomes: ['o-plan-pe'],
      title: L('New words: from the caves to the forum', 'Từ mới: từ hang đá đến diễn đàn'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w51d01-v-match', 'vocabulary', 'food', L('Match each word with its meaning.', 'Nối mỗi từ với nghĩa của nó.'),
          [['force est de constater que', L('one has to admit that', 'phải thừa nhận rằng')], ['le terroir', L('local area and its traditions', 'vùng đất và truyền thống địa phương')], ['la brebis', L('ewe, sheep', 'cừu cái')], ['affiner', L('to mature (cheese)', 'ủ chín (phô mai)')], ['la grotte', L('cave', 'hang động')], ['à mon sens', L('in my view', 'theo tôi')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
      ],
    },
    {
      id: 'w51d01-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 14, 60: 18 }, outcomes: ['o-plan-pe', 'o-format-pe'],
      title: L('The written production and its plan', 'Phần thi viết và dàn ý'),
      grammarTopic: { id: 'g-plan-pe', level: 'b2', title: L('The plan of an argued text of 250 words: introduction (accroche, problématique, plan), development (arguments, examples, concession), conclusion (bilan, ouverture); force est de constater que + indicative; à mon sens; d’une part… d’autre part', 'Dàn ý bài nghị luận 250 từ: mở bài (câu dẫn, vấn đề, dàn ý), thân bài (lý lẽ, ví dụ, nhượng bộ), kết luận (tổng kết, mở rộng); force est de constater que + indicatif; à mon sens; d’une part… d’autre part') },
      steps: [
        info('w51d01-g-i1', L('What FEI says about the written test', 'FEI nói gì về phần thi viết'), [
          { t: 'table', head: [L('Point', 'Điểm'), L('Official description (FEI, candidate manual)', 'Mô tả chính thức (FEI, sổ tay thí sinh)')], rows: [
            [L('length and time', 'độ dài và thời gian'), L('one exercise, 1 hour; « 250 mots minimum » — you may write more, never less', 'một bài, 1 tiếng; « 250 mots minimum » — có thể viết nhiều hơn, không được ít hơn')],
            [L('task', 'nhiệm vụ'), L('« Je dois défendre un point de vue personnel. »', '« Je dois défendre un point de vue personnel. » (phải bảo vệ một quan điểm cá nhân)')],
            [L('text types', 'loại văn bản'), L('for example a contribution to a debate on a forum, or a formal letter', 'ví dụ một bài đóng góp cho cuộc tranh luận trên diễn đàn, hoặc một lá thư trang trọng')],
            [L('marking', 'chấm điểm'), L('the test is marked out of 25; the manual’s grid includes the task, coherence and cohesion, the right register, vocabulary and grammar', 'bài thi chấm trên 25 điểm; lưới chấm của sổ tay gồm hoàn thành nhiệm vụ, mạch lạc và liên kết, đúng văn phong, từ vựng và ngữ pháp')]] },
          { t: 'table', head: [L('Part', 'Phần'), L('What it does', 'Chức năng'), L('Useful phrases', 'Cách nói hữu ích')], rows: [
            [L('introduction', 'mở bài'), L('catch the reader, state the problem, announce the plan', 'thu hút người đọc, nêu vấn đề, giới thiệu dàn ý'), 'Force est de constater que… · Faut-il… ? · Nous verrons d’une part…, d’autre part…'],
            [L('development', 'thân bài'), L('two or three arguments, each with an example; one concession', 'hai hoặc ba lý lẽ, mỗi lý lẽ có một ví dụ; một sự nhượng bộ'), 'Tout d’abord… · En outre… · Certes…, mais… · Prenons l’exemple de…'],
            [L('conclusion', 'kết luận'), L('sum up your answer, then open the question', 'tóm lại câu trả lời, rồi mở rộng vấn đề'), 'En somme… · À mon sens… · Reste à savoir si…']] },
          { t: 'p', text: L('This plan is the course’s advice; the manual also recommends an introduction, a development and a conclusion, and keeping 5 to 10 minutes to check spelling and grammar.', 'Dàn ý này là lời khuyên của khóa học; sổ tay cũng khuyên có mở bài, thân bài và kết luận, và dành 5 đến 10 phút để kiểm tra chính tả và ngữ pháp.') },
        ]),
        mcq('w51d01-g-e1', 'grammar', 'exams', L('What is the minimum length of the DELF B2 written production?', 'Độ dài tối thiểu của bài viết DELF B2 là bao nhiêu?'), ['150 words', '250 words', '400 words'], 1, L('« 250 mots minimum » (FEI).', '« 250 mots minimum » (FEI).'), { optionsVi: ['150 từ', '250 từ', '400 từ'] }),
        mcq('w51d01-g-e2', 'grammar', 'argument', L('« Force est de constater que les fromagers … de moins en moins nombreux. » (être)', '« Force est de constater que les fromagers … de moins en moins nombreux. » (être)'), ['être', 'soient', 'sont'], 2, L('force est de constater que + indicative: a fact.', 'force est de constater que + indicatif: một sự thật.')),
        mcq('w51d01-g-e3', 'grammar', 'argument', L('Which sentence belongs in an introduction?', 'Câu nào thuộc về phần mở bài?'), ['Nous verrons d’une part les avantages, d’autre part les limites de cette protection.', 'En somme, il faut protéger ces produits.', 'Prenons l’exemple du Roquefort.'], 0, L('Announcing the plan: introduction.', 'Giới thiệu dàn ý: phần mở bài.')),
        mcq('w51d01-g-e4', 'grammar', 'argument', L('« Reste à savoir si… » is typical of…', '« Reste à savoir si… » đặc trưng cho…'), ['the conclusion (an opening)', 'the accroche', 'an example'], 0, L('The ouverture: a question that goes further.', 'Phần mở rộng: một câu hỏi đi xa hơn.'), { optionsVi: ['phần kết luận (mở rộng)', 'câu dẫn', 'một ví dụ'] }),
        text('w51d01-g-e5', 'grammar', 'connectors', L('Complete: « D’une part, ces produits font vivre les villages ; ___ part, ils attirent les touristes. » (one word)', 'Điền: « D’une part, ces produits font vivre les villages ; ___ part, ils attirent les touristes. » (một từ)'), ['d’autre'], L('d’une part… d’autre part: two sides of the same argument.', 'd’une part… d’autre part: hai mặt của cùng một lý lẽ.'), { frame: '___ part' }),
        order('w51d01-g-e6', 'grammar', 'argument', L('Put the parts of the plan in order.', 'Sắp xếp các phần của dàn ý.'),
          ['Faut-il protéger les produits du terroir ?', 'Tout d’abord, ils font vivre les villages.', 'Certes, ils coûtent plus cher, mais ils sont meilleurs.', 'En somme, il faut les protéger.'], L('Problem → argument → concession → conclusion.', 'Vấn đề → lý lẽ → nhượng bộ → kết luận.'), ['Certes, ils coûtent plus cher, mais ils sont meilleurs.', 'En somme, il faut les protéger.', 'Faut-il protéger les produits du terroir ?', 'Tout d’abord, ils font vivre les villages.']),
      ],
    },
    {
      id: 'w51d01-pron', type: 'pronunciation', skill: 'pronunciation', minutes: { 45: 5, 60: 7 }, outcomes: ['o-plan-pe'],
      title: L('Pronunciation: the final s of « sens »', 'Phát âm: chữ s cuối của « sens »'),
      steps: [
        info('w51d01-p-i1', L('Pronounced or silent?', 'Đọc hay câm?'), [
          { t: 'p', text: L('In « à mon sens » and « le bon sens », the final s is pronounced: [sɑ̃s]. In « brebis » and « Roquefort », the final s and t are silent: [bʁə.bi], [ʁɔk.fɔʁ].', 'Trong « à mon sens » và « le bon sens », chữ s cuối được phát âm: [sɑ̃s]. Trong « brebis » và « Roquefort », chữ s và t cuối câm: [bʁə.bi], [ʁɔk.fɔʁ].') },
        ]),
        mcq('w51d01-p-e1', 'pronunciation', 'sounds', L('In « à mon sens », the final s is…', 'Trong « à mon sens », chữ s cuối…'), ['silent', 'pronounced [s]', 'pronounced [z]'], 1, L('[a mɔ̃ sɑ̃s].', '[a mɔ̃ sɑ̃s].'), { optionsVi: ['câm', 'đọc là [s]', 'đọc là [z]'] }),
        mcq('w51d01-p-e2', 'pronunciation', 'sounds', L('In « la brebis », the final s is…', 'Trong « la brebis », chữ s cuối…'), ['silent', 'pronounced [s]', 'pronounced [z]'], 0, L('[bʁə.bi].', '[bʁə.bi].'), { optionsVi: ['câm', 'đọc là [s]', 'đọc là [z]'] }),
        dictation('w51d01-p-dict1', 'À mon sens, il faut protéger ce fromage.', L('à mon sens [sɑ̃s].', 'à mon sens [sɑ̃s].')),
      ],
    },
    {
      id: 'w51d01-listen', type: 'listening', skill: 'listening', minutes: { 45: 10, 60: 13 }, outcomes: ['o-plan-pe', 'o-format-pe'],
      title: L('Listening: the forum subject', 'Nghe: đề bài diễn đàn'),
      steps: [
        { id: 'w51d01-l-d1', kind: 'dialogue', heading: L('« Faut-il protéger les produits du terroir ? »', '« Có nên bảo vệ đặc sản địa phương không? »'), context: L('Monday 11 October, evening class. Mme Dubois (vous) gives the writing subject of the week. Linh, Minh, Mei and Yuki are there.', 'Thứ hai, ngày 11 tháng mười, buổi học tối. Cô Dubois (xưng vous) giao đề viết của tuần. Linh, Minh, Mei và Yuki có mặt.'), lines: [
          { sp: 'Mme Dubois', fr: 'Cette semaine, nous préparons la production écrite : un seul texte, une heure, deux cent cinquante mots minimum. Voici le sujet : sur un forum, vous répondez à la question « Faut-il protéger les produits du terroir ? ».', en: 'This week we are preparing the written production: one text, one hour, two hundred and fifty words minimum. Here is the subject: on a forum, you answer the question “Should local specialities be protected?”.', vi: 'Tuần này chúng ta chuẩn bị phần thi viết: một bài duy nhất, một tiếng, tối thiểu hai trăm năm mươi từ. Đây là đề: trên một diễn đàn, các em trả lời câu hỏi « Có nên bảo vệ đặc sản địa phương không? ».' },
          { sp: 'Minh', fr: 'Pour l’exemple, je pense tout de suite au Roquefort. Mon colocataire est de l’Aveyron, il en parle tout le temps !', en: 'For an example, I immediately think of Roquefort. My flatmate is from the Aveyron, he talks about it all the time!', vi: 'Về ví dụ, em nghĩ ngay đến Roquefort. Bạn cùng phòng của em là người Aveyron, cậu ấy nói về nó suốt!' },
          { sp: 'Mme Dubois', fr: 'Excellent exemple. Le Roquefort est fait avec du lait cru de brebis et il est affiné dans des grottes, à Roquefort-sur-Soulzon. En 1925, c’est le premier fromage à obtenir une appellation d’origine.', en: 'Excellent example. Roquefort is made with raw sheep’s milk and matured in caves at Roquefort-sur-Soulzon. In 1925 it was the first cheese to obtain an appellation d’origine.', vi: 'Ví dụ rất hay. Roquefort được làm từ sữa cừu tươi chưa thanh trùng và được ủ chín trong hang đá ở Roquefort-sur-Soulzon. Năm 1925, đây là loại phô mai đầu tiên được cấp chứng nhận xuất xứ.' },
          { sp: 'Yuki', fr: 'Et la phrase sur les deux cent quarante-six fromages, c’est vrai ?', en: 'And the line about the two hundred and forty-six cheeses, is it true?', vi: 'Thế còn câu nói về hai trăm bốn mươi sáu loại phô mai, có thật không ạ?' },
          { sp: 'Mme Dubois', fr: 'On l’attribue au général de Gaulle : « Comment voulez-vous gouverner un pays où il existe deux cent quarante-six variétés de fromage ? » Mais attention : dans une copie, une citation attribuée se présente avec prudence. Écrivez « on prête à de Gaulle cette phrase ».', en: 'It is attributed to General de Gaulle: “How can you govern a country that has two hundred and forty-six kinds of cheese?” But careful: in an exam paper, an attributed quotation is presented with caution. Write “this sentence is attributed to de Gaulle”.', vi: 'Người ta gán câu này cho tướng de Gaulle: « Làm sao có thể cai trị một đất nước có hai trăm bốn mươi sáu loại phô mai? » Nhưng chú ý: trong bài thi, một câu trích dẫn được gán cho ai đó phải được trình bày thận trọng. Hãy viết « on prête à de Gaulle cette phrase ».' },
          { sp: 'Mei', fr: 'Et pour le plan ? Introduction, développement, conclusion ?', en: 'And for the plan? Introduction, development, conclusion?', vi: 'Còn dàn ý thì sao ạ? Mở bài, thân bài, kết luận ạ?' },
          { sp: 'Mme Dubois', fr: 'Oui. Force est de constater que beaucoup de candidats oublient la conclusion. Gardez du temps pour la rédiger, et dix minutes à la fin pour relire votre copie.', en: 'Yes. One has to admit that many candidates forget the conclusion. Keep time to write it, and ten minutes at the end to reread your paper.', vi: 'Đúng vậy. Phải thừa nhận rằng nhiều thí sinh quên phần kết luận. Hãy chừa thời gian để viết nó, và mười phút cuối để đọc lại bài.' }],
          glossary: [['le lait cru', L('raw (unpasteurised) milk', 'sữa tươi chưa thanh trùng')], ['un colocataire', L('a flatmate', 'bạn ở chung nhà')], ['prêter une phrase à quelqu’un', L('to attribute a sentence to someone', 'gán một câu nói cho ai đó')], ['une copie', L('an exam paper', 'bài thi')]] },
        mcq('w51d01-l-q1', 'listening', 'exams', L('1. What does Mme Dubois say about the written production?', '1. Cô Dubois nói gì về phần thi viết?'), ['two texts, two hours', 'one text, one hour, 250 words minimum', 'one text, 30 minutes, 150 words'], 1, L('« un seul texte, une heure, deux cent cinquante mots minimum ».', '« un seul texte, une heure, deux cent cinquante mots minimum ».'), { optionsVi: ['hai bài, hai tiếng', 'một bài, một tiếng, tối thiểu 250 từ', 'một bài, 30 phút, 150 từ'] }),
        mcq('w51d01-l-q2', 'listening', 'culture', L('2. Roquefort is made with…', '2. Roquefort được làm từ…'), ['cow’s milk', 'raw sheep’s milk', 'goat’s milk'], 1, L('« du lait cru de brebis ».', '« du lait cru de brebis » (sữa cừu tươi).'), { optionsVi: ['sữa bò', 'sữa cừu tươi', 'sữa dê'] }),
        mcq('w51d01-l-q3', 'listening', 'culture', L('3. Where is Roquefort matured?', '3. Roquefort được ủ chín ở đâu?'), ['in caves at Roquefort-sur-Soulzon', 'in Paris', 'in the sea'], 0, L('« affiné dans des grottes, à Roquefort-sur-Soulzon ».', '« affiné dans des grottes, à Roquefort-sur-Soulzon ».'), { optionsVi: ['trong hang đá ở Roquefort-sur-Soulzon', 'ở Paris', 'dưới biển'] }),
        text('w51d01-l-q4', 'listening', 'culture', L('4. In which year did Roquefort become the first cheese with an appellation d’origine? (number)', '4. Roquefort trở thành loại phô mai đầu tiên có chứng nhận xuất xứ năm nào? (số)'), ['1925', 'en 1925'], L('« En 1925, c’est le premier fromage… »', '« En 1925, c’est le premier fromage… »'), { frame: '___' }),
        mcq('w51d01-l-q5', 'listening', 'critical-reading', L('5. How does Mme Dubois advise using the de Gaulle quotation?', '5. Cô Dubois khuyên dùng câu trích dẫn của de Gaulle thế nào?'), ['as a proven fact', 'with caution, as an attributed sentence', 'never'], 1, L('« on prête à de Gaulle cette phrase »: an attribution, not a proof.', '« on prête à de Gaulle cette phrase »: một sự gán cho, không phải bằng chứng.'), { optionsVi: ['như một sự thật đã được chứng minh', 'thận trọng, như một câu được gán cho ông', 'không bao giờ dùng'] }),
        mcq('w51d01-l-q6', 'listening', 'exams', L('6. What do many candidates forget, according to Mme Dubois?', '6. Theo cô Dubois, nhiều thí sinh hay quên điều gì?'), ['the introduction', 'the conclusion', 'their name'], 1, L('« beaucoup de candidats oublient la conclusion » — her experience as a teacher.', '« beaucoup de candidats oublient la conclusion » — kinh nghiệm của cô với tư cách giáo viên.'), { optionsVi: ['phần mở bài', 'phần kết luận', 'tên của họ'] }),
        dictation('w51d01-l-dict1', 'Force est de constater que beaucoup de candidats oublient la conclusion.', L('force est de constater que + indicative (oublient).', 'force est de constater que + indicatif (oublient).')),
      ],
    },
    {
      id: 'w51d01-produce', type: 'production', skill: 'writing', minutes: { 45: 6, 60: 8 }, outcomes: ['o-plan-pe'],
      title: L('Writing: your introduction', 'Viết: phần mở bài của bạn'),
      steps: [
        { id: 'w51d01-w1', kind: 'write', skill: 'writing',
          prompt: L('Write the introduction of your forum contribution « Faut-il protéger les produits du terroir ? » in 50–70 words: an accroche (force est de constater que…), the problem as a question, and the plan (d’une part…, d’autre part…).', 'Viết phần mở bài cho bài đóng góp trên diễn đàn « Faut-il protéger les produits du terroir ? » trong 50–70 từ: một câu dẫn (force est de constater que…), vấn đề dưới dạng câu hỏi, và dàn ý (d’une part…, d’autre part…).'),
          model: 'Force est de constater que nos fromages, nos vins et nos pains de village attirent le monde entier. Pourtant, beaucoup de petits producteurs vivent difficilement de leur travail. Faut-il donc protéger les produits du terroir ? Nous verrons d’une part ce que cette protection apporte aux régions, d’autre part ses limites, avant de donner notre avis.',
          hints: [{ re: "(?<![a-zà-ÿœ])force est de constater", label: L('An accroche with force est de constater.', 'Câu dẫn với force est de constater.'), miss: L('Start with Force est de constater que…', 'Bắt đầu bằng Force est de constater que…') },
            { re: "\\?", label: L('The problem as a question.', 'Vấn đề dưới dạng câu hỏi.'), miss: L('Ask the question: Faut-il… ?', 'Đặt câu hỏi: Faut-il… ?') },
            { re: "(?<![a-zà-ÿœ])d[’']une part[\\s\\S]*d[’']autre part", label: L('The plan announced.', 'Dàn ý đã được giới thiệu.'), miss: L('Announce the plan: d’une part…, d’autre part…', 'Giới thiệu dàn ý: d’une part…, d’autre part…') }],
          checklist: [L('Accroche → question → plan.', 'Câu dẫn → câu hỏi → dàn ý.'), L('No opinion yet: it comes in the conclusion.', 'Chưa nêu ý kiến: để dành cho kết luận.'), L('50–70 words.', '50–70 từ.')] },
        { id: 'w51d01-s1', kind: 'speak', skill: 'speaking', optional45: true,
          prompt: L('A friend asks what a « produit du terroir » is. Explain with one example from your own country.', 'Một người bạn hỏi « produit du terroir » là gì. Hãy giải thích với một ví dụ từ đất nước của bạn.'),
          question: 'C’est quoi, un produit du terroir ?', reference: 'C’est un produit lié à une région, à sa terre et à son savoir-faire. Par exemple, au Vietnam, le nước mắm de Phú Quốc est un produit du terroir.' },
      ],
    },
    {
      id: 'w51d01-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 4, 60: 6 }, outcomes: ['o-plan-pe', 'o-format-pe'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        mcq('w51d01-c1', 'grammar', 'argument', L('« À mon sens » means…', '« À mon sens » nghĩa là…'), ['in my view', 'to my senses', 'in my direction'], 0, L('= selon moi, slightly more formal.', '= selon moi, trang trọng hơn một chút.'), { optionsVi: ['theo tôi', 'theo giác quan của tôi', 'theo hướng của tôi'] }),
        mcq('w51d01-c2', 'grammar', 'exams', L('According to the candidate manual, in the written production you must…', 'Theo sổ tay thí sinh, trong bài viết bạn phải…'), ['summarise a text', 'defend a personal point of view', 'answer multiple-choice questions'], 1, L('« Je dois défendre un point de vue personnel. »', '« Je dois défendre un point de vue personnel. »'), { optionsVi: ['tóm tắt một văn bản', 'bảo vệ một quan điểm cá nhân', 'trả lời câu hỏi trắc nghiệm'] }),
        mcq('w51d01-c3', 'vocabulary', 'culture', L('Roquefort was the first cheese with an appellation d’origine, in…', 'Roquefort là loại phô mai đầu tiên có chứng nhận xuất xứ, vào năm…'), ['1925', '1789', '2005'], 0, L('The law of 1925.', 'Đạo luật năm 1925.')),
        mcq('w51d01-c4', 'grammar', 'connectors', L('Review (week 50): « Bref » …', 'Ôn (tuần 50): « Bref » …'), ['sums up', 'corrects', 'adds an example'], 0, L('bref = to sum up.', 'bref = tóm lại.'), { optionsVi: ['tóm lại', 'sửa lại', 'thêm một ví dụ'] }),
      ],
    },
  ],
};

day.provenance.created = '2026-12-02';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-12-02', by: 'Claude (AI acting as French teacher) + automated QA', notes: "DELF B2 preparation (writing and speaking), day 1: the written production as FEI describes it (1 hour, 250 words minimum, a personal point of view; forum contribution or formal letter) and the plan of an argued text; force est de constater que, à mon sens, d'une part… d'autre part. Story: Monday 11 October, Mme Dubois gives the forum subject « Faut-il protéger les produits du terroir ? ». Culture: Roquefort (raw sheep's milk, the caves of Roquefort-sur-Soulzon, the first appellation d'origine in 1925); the « 246 cheeses » line presented as attributed to de Gaulle. Review (incl. an independent second AI reader with web checks): « seraient » removed as a defensible answer after force est de constater que; Mme Dubois's time advice made consistent with Thursday's plan; Vietnamese « chưa thanh trùng » (unpasteurised) instead of « chưa tiệt trùng » (sterilised); an untaught phrase in the model replaced." };

module.exports = day;
