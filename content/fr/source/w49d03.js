// Week 49 · Day 3 — DELF B2 preparation (reading): a timed practice in the style of the reading test — two articles, questions in the order of the text, multiple choice and short written answers (the two formats described by FEI). Method: read the questions first, underline key information, share your time equally. Texts (evening class, Wednesday 29 September): « Grasse, la ville où naissent les parfums » (the savoir-faire of perfume in the Pays de Grasse, UNESCO intangible heritage list, 2018; « le nez »; Chanel N°5, 1921) and « Rose choquante » (Elsa Schiaparelli, her « shocking pink » of 1937 and the lobster dress made with Salvador Dalí). DELF facts: docs/DELF_B2_FACTS.md. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-parfumeur', fr: 'parfumeur', pos: 'noun', gender: 'm', article: 'le', plural: 'parfumeurs', ipa: 'paʁ.fy.mœʁ', en: 'perfumer', vi: 'nhà pha chế nước hoa',
    ex: { fr: 'On appelle souvent le parfumeur « le nez ».', en: 'The perfumer is often called “the nose”.', vi: 'Nhà pha chế nước hoa thường được gọi là « cái mũi ».' }, note: L('Feminine parfumeuse.', 'Giống cái parfumeuse.') },
  { id: 'v-savoir-faire', fr: 'savoir-faire', pos: 'noun', gender: 'm', article: 'le', plural: 'savoir-faire', ipa: 'sa.vwaʁ fɛʁ', en: 'know-how, craft skill', vi: 'bí quyết nghề, tay nghề',
    ex: { fr: 'Le savoir-faire des parfumeurs se transmet depuis des siècles.', en: 'The perfumers’ know-how has been handed down for centuries.', vi: 'Tay nghề của người làm nước hoa được truyền lại qua nhiều thế kỷ.' }, note: L('Invariable: des savoir-faire. Compare savoir-vivre (manners).', 'Không đổi dạng: des savoir-faire. So sánh savoir-vivre (phép lịch sự).') },
  { id: 'v-flacon', fr: 'flacon', pos: 'noun', gender: 'm', article: 'le', plural: 'flacons', ipa: 'fla.kɔ̃', en: 'small bottle (of perfume)', vi: 'lọ nhỏ (nước hoa)',
    ex: { fr: 'Le flacon du N°5 est très simple.', en: 'The N°5 bottle is very simple.', vi: 'Lọ nước hoa N°5 rất đơn giản.' }, note: null },
  { id: 'v-audace', fr: 'audace', pos: 'noun', gender: 'f', article: 'l’', plural: 'audaces', ipa: 'o.das', en: 'boldness, daring', vi: 'sự táo bạo',
    ex: { fr: 'Schiaparelli a surpris Paris par son audace.', en: 'Schiaparelli surprised Paris with her boldness.', vi: 'Schiaparelli đã làm Paris bất ngờ bởi sự táo bạo của bà.' }, note: L('The adjective: audacieux (week 46).', 'Tính từ: audacieux (tuần 46).') },
];

const day = {
  ...meta(49, 3, 'b2', L('Timed reading: perfume and pink', 'Đọc có tính giờ: nước hoa và sắc hồng')),
  prerequisites: ['fr-delf-b2-w49-d02'],
  outcomes: [
    { id: 'o-lecture-chrono', ...L('Read two articles within a set time and answer questions in the order of the text.', 'Đọc hai bài báo trong thời gian quy định và trả lời câu hỏi theo thứ tự văn bản.') },
    { id: 'o-reponse-ecrite', ...L('Give short written answers using the words of the text.', 'Trả lời viết ngắn gọn bằng từ ngữ của văn bản.') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w49d03-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 5, 60: 7 }, outcomes: ['o-lecture-chrono'],
      title: L('New words: the world of perfume', 'Từ mới: thế giới nước hoa'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w49d03-v-match', 'vocabulary', 'culture', L('Match each word with its meaning.', 'Nối mỗi từ với nghĩa của nó.'),
          [['le parfumeur', L('perfumer', 'nhà pha chế nước hoa')], ['le savoir-faire', L('know-how', 'tay nghề')], ['le flacon', L('small bottle', 'lọ nhỏ')], ['l’audace', L('boldness', 'sự táo bạo')], ['souligner', L('to underline', 'gạch dưới')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
      ],
    },
    {
      id: 'w49d03-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 8, 60: 10 }, outcomes: ['o-lecture-chrono', 'o-reponse-ecrite'],
      title: L('Exam method: written answers', 'Phương pháp thi: trả lời viết'),
      grammarTopic: { id: 'g-reponse-ecrite', level: 'b2', title: L('Answering reading questions: find the paragraph by the question’s key word; answer with the words of the text, in a short phrase; nominal answers (« la création du flacon ») and justifications (« Justifiez : … »)', 'Trả lời câu hỏi đọc hiểu: tìm đoạn văn nhờ từ khóa của câu hỏi; trả lời bằng từ ngữ của văn bản, trong một cụm ngắn; câu trả lời dạng danh từ (« la création du flacon ») và lời chứng minh (« Justifiez : … »)') },
      steps: [
        info('w49d03-g-i1', L('Four habits', 'Bốn thói quen'), [
          { t: 'table', head: [L('Habit', 'Thói quen'), L('Why', 'Vì sao')], rows: [
            [L('read the questions first', 'đọc câu hỏi trước'), L('candidate manual: « je lis d’abord les questions, puis le texte »', 'sổ tay thí sinh: « je lis d’abord les questions, puis le texte »')],
            [L('underline the essential information', 'gạch dưới thông tin quan trọng'), L('candidate manual: « je souligne les informations essentielles »', 'sổ tay thí sinh: « je souligne les informations essentielles »')],
            [L('share your time between exercises', 'chia thời gian giữa các bài'), L('candidate manual: « je partage équitablement mon temps »', 'sổ tay thí sinh: « je partage équitablement mon temps »')],
            [L('answer briefly with the text’s words', 'trả lời ngắn gọn bằng từ của văn bản'), L('a short phrase is enough; copying a whole paragraph is not an answer', 'một cụm ngắn là đủ; chép cả đoạn văn không phải là câu trả lời')]] },
          { t: 'p', text: L('Week 45’s nominalisation helps: to « Qu’est-ce qui a rendu Grasse célèbre ? » you can answer « la fabrication des parfums » rather than a full sentence.', 'Danh từ hóa của tuần 45 rất có ích: với câu « Điều gì làm Grasse nổi tiếng? », bạn có thể trả lời « la fabrication des parfums » thay vì một câu đầy đủ.') },
        ]),
        mcq('w49d03-g-e1', 'grammar', 'exams', L('In the reading test, the candidate manual advises you to…', 'Trong bài thi đọc, sổ tay thí sinh khuyên bạn…'), ['spend most of the hour on the first text', 'share your time equally between the exercises', 'skip the questions'], 1, L('« Je partage équitablement mon temps entre les exercices. »', '« Je partage équitablement mon temps entre les exercices. » (chia đều thời gian giữa các bài)'), { optionsVi: ['dành gần hết một tiếng cho văn bản đầu', 'chia đều thời gian giữa các bài', 'bỏ qua các câu hỏi'] }),
        text('w49d03-g-e2', 'grammar', 'nominalisation', L('Nominalise for a short answer: « fabriquer des parfums » → « la ___ des parfums »', 'Danh từ hóa để trả lời ngắn: « fabriquer des parfums » → « la ___ des parfums »'), ['fabrication'], L('fabriquer → la fabrication.', 'fabriquer → la fabrication.'), { frame: 'la ___ des parfums' }),
        mcq('w49d03-g-e3', 'grammar', 'exams', L('Question: « Quand les savoir-faire liés au parfum en Pays de Grasse ont-ils été inscrits par l’UNESCO ? » The best answer is…', 'Câu hỏi: « Các bí quyết nghề nước hoa ở vùng Grasse được UNESCO ghi danh khi nào? » Câu trả lời tốt nhất là…'), ['Je ne sais pas.', 'Grasse est une ville où naissent les parfums depuis des siècles et…', 'En 2018.'], 2, L('Short and precise.', 'Ngắn gọn và chính xác.')),
      ],
    },
    {
      id: 'w49d03-read', type: 'reading', skill: 'reading', minutes: { 45: 20, 60: 27 }, outcomes: ['o-lecture-chrono', 'o-reponse-ecrite'],
      title: L('Reading: two articles, one timer', 'Đọc: hai bài báo, một đồng hồ'),
      steps: [
        info('w49d03-r-i1', L('Before you start', 'Trước khi bắt đầu'), [
          { t: 'p', text: L('Mme Dubois’s rule for tonight: about ten minutes per article. Read the questions of each article first. This is practice in the style of the exam, written for this course — not an official DELF paper, and not scored like one.', 'Quy tắc của cô Dubois tối nay: khoảng mười phút cho mỗi bài báo. Hãy đọc câu hỏi của từng bài trước. Đây là bài luyện tập theo phong cách bài thi, được viết cho khóa học này — không phải đề DELF chính thức, và không được chấm như đề chính thức.') },
        ]),
        { id: 'w49d03-r-text1', kind: 'reading', heading: L('Article 1 — « Grasse, la ville où naissent les parfums »', 'Bài 1 — « Grasse, thành phố nơi nước hoa ra đời »'), words: 112, origin: 'original',
          intro: L('Wednesday 29 September, evening class. Mme Dubois hands out two articles.', 'Thứ tư, ngày 29 tháng chín, buổi học tối. Cô Dubois phát hai bài báo.'),
          paras: [
            'Sur les collines au-dessus de Cannes, la petite ville de Grasse vit depuis des siècles au rythme des fleurs : rose, jasmin, {{tubéreuse|a-tubereuse}}. Ici, on cultive les plantes, on en {{extrait les essences|a-essences}} et on compose les parfums.',
            'En 2018, ces savoir-faire ont été inscrits par l’UNESCO sur la liste du patrimoine culturel immatériel. Une reconnaissance qui récompense moins un produit de luxe qu’une chaîne de métiers : cultivateurs, spécialistes des matières premières et parfumeurs.',
            'Le parfumeur, qu’on appelle « le nez », peut reconnaître des centaines d’odeurs. Certains parfums sont devenus des légendes, comme le N°5 de Chanel, créé en 1921, dont le flacon, d’une grande simplicité, n’a presque pas changé.'],
          annotations: {
            'a-tubereuse': { fr: 'la tubéreuse', en: 'tuberose (a very fragrant white flower)', vi: 'hoa huệ (loài hoa trắng rất thơm)', note: null },
            'a-essences': { fr: 'extraire les essences', en: 'to extract the essential oils', vi: 'chiết xuất tinh dầu', note: null } } },
        mcq('w49d03-r-q1', 'reading', 'culture', L('1. Where is Grasse?', '1. Grasse ở đâu?'), ['Near Lyon', 'On the hills above Cannes', 'In Paris'], 1, L('« Sur les collines au-dessus de Cannes ».', '« Sur les collines au-dessus de Cannes » (trên những ngọn đồi phía trên Cannes).'), { optionsVi: ['Gần Lyon', 'Trên những ngọn đồi phía trên Cannes', 'Ở Paris'] }),
        text('w49d03-r-q2', 'reading', 'exams', L('2. In what year did UNESCO recognise the savoir-faire of Grasse? (figures)', '2. UNESCO công nhận tay nghề của Grasse năm nào? (chữ số)'), ['2018', 'en 2018', 'En 2018'], L('Paragraph 2.', 'Đoạn 2.'), { frame: '___' }),
        mcq('w49d03-r-q3', 'reading', 'critical-reading', L('3. « Une reconnaissance qui récompense moins un produit de luxe qu’une chaîne de métiers » — the author suggests that…', '3. « Une reconnaissance qui récompense moins un produit de luxe qu’une chaîne de métiers » — tác giả gợi ý rằng…'), ['UNESCO dislikes luxury', 'perfume is not a luxury', 'the honour is above all for the people and their skills'], 2, L('moins… que = less… than: the stress is on the trades.', 'moins… que = ít… hơn: nhấn mạnh vào các nghề.'), { optionsVi: ['UNESCO không thích hàng xa xỉ', 'nước hoa không phải hàng xa xỉ', 'vinh dự này trước hết dành cho con người và tay nghề của họ'] }),
        text('w49d03-r-q4', 'reading', 'exams', L('4. What nickname is given to the perfumer? (two words, from the text)', '4. Người chế tạo nước hoa có biệt danh gì? (hai từ, trong văn bản)'), ['le nez', 'Le nez', '« le nez »'], L('Paragraph 3.', 'Đoạn 3.'), { frame: '___' }),
        mcq('w49d03-r-q5', 'reading', 'culture', L('5. What is said about the N°5 bottle?', '5. Văn bản nói gì về lọ nước hoa N°5?'), ['It changes every year', 'It is very simple and has hardly changed since 1921', 'It was designed in Grasse in 2018'], 1, L('« d’une grande simplicité, n’a presque pas changé ».', '« d’une grande simplicité, n’a presque pas changé » (rất đơn giản, gần như không thay đổi).'), { optionsVi: ['Nó thay đổi mỗi năm', 'Nó rất đơn giản và gần như không thay đổi từ năm 1921', 'Nó được thiết kế ở Grasse năm 2018'] }),
        { id: 'w49d03-r-text2', kind: 'reading', heading: L('Article 2 — « Rose shocking »', 'Bài 2 — « Hồng gây sốc »'), words: 96, origin: 'original',
          intro: L('The second article, from the same magazine.', 'Bài báo thứ hai, từ cùng tạp chí.'),
          paras: [
            'Dans le Paris des années 1930, une couturière d’origine italienne fait parler d’elle : Elsa Schiaparelli. Là où d’autres recherchent l’élégance discrète, elle préfère surprendre.',
            'En 1937, elle lance une couleur qui deviendra sa signature, un rose vif qu’elle appelle « shocking ». La même année, elle imagine avec le peintre Salvador Dalí une robe du soir blanche décorée d’un grand {{homard|a-homard}}.',
            'Ses admirateurs y voyaient de l’art ; ses critiques, une simple provocation. Aujourd’hui, on lui reconnaît au moins une chose : elle a montré que la mode pouvait aussi faire rire et penser.'],
          annotations: {
            'a-homard': { fr: 'un homard', en: 'a lobster', vi: 'con tôm hùm', note: null } } },
        mcq('w49d03-r-q6', 'reading', 'critical-reading', L('6. « Là où d’autres recherchent l’élégance discrète, elle préfère surprendre. » This sentence…', '6. « Là où d’autres recherchent l’élégance discrète, elle préfère surprendre. » Câu này…'), ['criticises her', 'says she copied the others', 'contrasts Schiaparelli with the other designers'], 2, L('là où… = a contrast.', 'là où… = một sự đối lập.'), { optionsVi: ['chỉ trích bà', 'nói bà sao chép người khác', 'đối lập Schiaparelli với các nhà thiết kế khác'] }),
        text('w49d03-r-q7', 'reading', 'exams', L('7. What name did Schiaparelli give to her bright pink? (one word)', '7. Schiaparelli đặt tên gì cho màu hồng tươi của bà? (một từ)'), ['shocking', 'Shocking', '« shocking »'], L('Paragraph 2.', 'Đoạn 2.'), { frame: '___' }),
        mcq('w49d03-r-q8', 'reading', 'culture', L('8. With whom did she design the dress with a lobster?', '8. Bà đã thiết kế chiếc váy có hình con tôm hùm cùng với ai?'), ['the painter Salvador Dalí', 'Coco Chanel', 'a perfumer from Grasse'], 0, L('« avec le peintre Salvador Dalí ».', '« avec le peintre Salvador Dalí » (cùng họa sĩ Salvador Dalí).'), { optionsVi: ['họa sĩ Salvador Dalí', 'Coco Chanel', 'một người làm nước hoa ở Grasse'] }),
        mcq('w49d03-r-q9', 'reading', 'critical-reading', L('9. What is the author’s final view?', '9. Quan điểm cuối cùng của tác giả là gì?'), ['Whatever her critics said, she showed that fashion can make people laugh and think', 'She was only a provocateur', 'Her dresses were ugly'], 0, L('« on lui reconnaît au moins une chose » — a concession that ends on her side.', '« on lui reconnaît au moins une chose » — một sự nhượng bộ kết thúc ở phía bà.'), { optionsVi: ['Dù giới phê bình nói gì, bà đã cho thấy thời trang có thể làm người ta cười và suy nghĩ', 'Bà chỉ là kẻ khiêu khích', 'Váy của bà xấu'] }),
      ],
    },
    {
      id: 'w49d03-produce', type: 'production', skill: 'writing', minutes: { 45: 7, 60: 9 }, outcomes: ['o-reponse-ecrite'],
      title: L('Writing: justify an answer', 'Viết: chứng minh một câu trả lời'),
      steps: [
        { id: 'w49d03-w1', kind: 'write', skill: 'writing',
          prompt: L('« Vrai ou faux ? Justifiez avec une phrase du texte : Schiaparelli recherchait avant tout l’élégance discrète. » Answer in 30–50 words: say true or false, quote the text, and explain in your own words.', '« Đúng hay sai? Hãy chứng minh bằng một câu trong văn bản: Schiaparelli trước hết tìm kiếm sự thanh lịch kín đáo. » Trả lời trong 30–50 từ: nói đúng hay sai, trích văn bản, và giải thích bằng lời của bạn.'),
          model: 'Faux. Le texte dit : « Là où d’autres recherchent l’élégance discrète, elle préfère surprendre. » Autrement dit, Schiaparelli cherchait au contraire à étonner, par exemple avec son rose « shocking » ou sa robe au homard.',
          hints: [{ re: "(?<![a-zà-ÿœ])(faux|vrai)(?![a-zà-ÿœ])", label: L('True or false.', 'Đúng hay sai.'), miss: L('Start with vrai or faux.', 'Bắt đầu bằng vrai hoặc faux.') },
            { re: "[«\"“]", label: L('A quotation.', 'Một trích dẫn.'), miss: L('Quote the text « … ».', 'Trích văn bản « … ».') },
            { re: "(?<![a-zà-ÿœ])(autrement dit|c[’']est-à-dire|en d[’']autres termes)", label: L('A reformulation.', 'Một sự diễn đạt lại.'), miss: L('Explain: autrement dit…', 'Giải thích: autrement dit…') }],
          checklist: [L('Quote, then explain in your own words.', 'Trích dẫn, rồi giải thích bằng lời của bạn.'), L('30–50 words.', '30–50 từ.')] },
      ],
    },
    {
      id: 'w49d03-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 5, 60: 7 }, outcomes: ['o-lecture-chrono'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        mcq('w49d03-c1', 'vocabulary', 'culture', L('In 2018, UNESCO recognised in Grasse…', 'Năm 2018, UNESCO đã công nhận ở Grasse…'), ['the savoir-faire of perfume', 'a cathedral', 'a fashion house'], 0, L('Intangible cultural heritage.', 'Di sản văn hóa phi vật thể.'), { optionsVi: ['tay nghề làm nước hoa', 'một nhà thờ lớn', 'một hãng thời trang'] }),
        mcq('w49d03-c2', 'grammar', 'exams', L('A good written answer in a reading test is…', 'Một câu trả lời viết tốt trong bài thi đọc là…'), ['short, precise, with the words of the text', 'a copy of the whole paragraph', 'your personal opinion'], 0, L('Short and precise.', 'Ngắn gọn và chính xác.'), { optionsVi: ['ngắn, chính xác, dùng từ của văn bản', 'chép lại cả đoạn văn', 'ý kiến cá nhân của bạn'] }),
        mcq('w49d03-c3', 'vocabulary', 'culture', L('Schiaparelli’s « shocking » colour is…', 'Màu « shocking » của Schiaparelli là…'), ['a bright pink', 'a dark blue', 'black'], 0, L('Launched in 1937.', 'Ra mắt năm 1937.'), { optionsVi: ['một màu hồng tươi', 'một màu xanh đậm', 'màu đen'] }),
        mcq('w49d03-c4', 'grammar', 'certainty', L('Review (Tuesday): « sans doute » means…', 'Ôn (thứ Ba): « sans doute » nghĩa là…'), ['probably', 'certainly', 'never'], 0, L('sans aucun doute = certainly.', 'sans aucun doute = chắc chắn.'), { optionsVi: ['có lẽ', 'chắc chắn', 'không bao giờ'] }),
      ],
    },
  ],
};

day.provenance.created = '2026-12-02';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-12-02', by: 'Claude (AI acting as French teacher) + automated QA', notes: "Day 3: a timed reading in the two FEI formats (multiple choice and short written answers), nominalisation for short answers. Culture: the perfume know-how of the Pays de Grasse (UNESCO 2018), the nez, Chanel N°5 (1921); Schiaparelli's shocking pink and the lobster dress with Dalí (1937). Review: the UNESCO listing is of the know-how, not the town (question rewritten; « chimistes » → « spécialistes des matières premières »); the title « Rose choquante » read as a flower → « Rose shocking »; Vietnamese for parfumeur (nhà pha chế nước hoa); a hint required « » only; reading lengths corrected after counting." };

module.exports = day;
