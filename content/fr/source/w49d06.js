// Week 49 · Day 6 — Review and weekly check: DELF B2 reading preparation in five tools — the implicit (laisser entendre, en déduire), degrees of certainty, the reader's method (questions first, questions in order, underline, share your time), short written answers, the structure of an argument and the summary. Listening (Saturday 2 October, a friperie in the Croix-Rousse: Mei finds a silk carré), reading (a short timed text in the style of the exam: « La soie revient à la Croix-Rousse »), writing and speaking checks, 10-item self-check. No new words. DELF facts: docs/DELF_B2_FACTS.md. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const day = {
  ...meta(49, 6, 'b2', L('Review: reading like a candidate', 'Ôn tập: đọc như một thí sinh')),
  prerequisites: ['fr-delf-b2-w49-d05'],
  outcomes: [
    { id: 'o-w49-grammar', ...L('Use the week’s reading tools: inference, certainty, written answers, structure, summary.', 'Dùng các công cụ đọc của tuần: suy luận, mức độ chắc chắn, trả lời viết, cấu trúc, tóm tắt.') },
    { id: 'o-w49-skills', ...L('Read a short text against the clock and answer in the order of the text.', 'Đọc một văn bản ngắn có tính giờ và trả lời theo thứ tự văn bản.') },
  ],
  vocabulary: [],
  activities: [
    {
      id: 'w49d06-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 10, 60: 13 }, outcomes: ['o-w49-grammar'],
      title: L('The week in one table, and mixed review', 'Cả tuần trong một bảng, và ôn tập tổng hợp'),
      grammarTopic: { id: 'g-w49-review', level: 'b2', title: L('Week 49 summary: the implicit, certainty, the reader’s method, written answers, structure and summary', 'Tổng kết tuần 49: hàm ý, mức độ chắc chắn, phương pháp đọc, trả lời viết, cấu trúc và tóm tắt') },
      steps: [
        info('w49d06-g-i1', L('This week’s five tools', 'Năm công cụ của tuần'), [
          { t: 'table', head: [L('Day', 'Ngày'), L('Tool', 'Công cụ'), L('Example', 'Ví dụ')], rows: [
            [L('Monday', 'Thứ Hai'), L('the implicit', 'hàm ý'), 'Le texte laisse entendre que… · On peut en déduire que…'],
            [L('Tuesday', 'Thứ Ba'), L('certainty', 'mức độ chắc chắn'), 'visiblement · sans doute · apparemment · il semblerait que + subjonctif'],
            [L('Wednesday', 'Thứ Tư'), L('method and short answers', 'phương pháp và câu trả lời ngắn'), L('questions first · underline · share your time · « En 2018. »', 'câu hỏi trước · gạch dưới · chia thời gian · « En 2018. »')],
            [L('Thursday', 'Thứ Năm'), L('structure and summary', 'cấu trúc và tóm tắt'), 'thèse · arguments · certes… mais · en définitive'],
            [L('Friday', 'Thứ Sáu'), L('the oral', 'phần thi nói'), 'Ce document traite de… · Je comprends ce que vous dites mais…']] },
          { t: 'p', text: L('The summary is a course exercise to check understanding, not a DELF task. Reminder: this course prepares the format of the DELF B2 described by France Éducation international. It does not award the diploma, and its exercises are not official papers.', 'Tóm tắt là bài tập của khóa học để kiểm tra mức hiểu, không phải một phần thi DELF. Lưu ý: khóa học này chuẩn bị cho hình thức của kỳ thi DELF B2 theo mô tả của France Éducation international. Khóa học không cấp văn bằng, và các bài tập không phải là đề thi chính thức.') },
        ]),
        mcq('w49d06-g-e1', 'grammar', 'critical-reading', L('« Ce “déjà” … que l’auteur s’attendait à mieux. »', '« Ce “déjà” … que l’auteur s’attendait à mieux. »'), ['nie', 'sous-entend', 'résume'], 1, L('A small word as a clue to the implicit.', 'Một từ nhỏ làm dấu hiệu của hàm ý.')),
        mcq('w49d06-g-e2', 'grammar', 'certainty', L('Which expression is the most certain?', 'Cách nói nào chắc chắn nhất?'), ['apparemment', 'sans doute', 'sans aucun doute'], 2, L('sans doute = probably.', 'sans doute = có lẽ.')),
        mcq('w49d06-g-e3', 'grammar', 'subjonctif', L('« Il semblerait que la boutique … fermée le lundi. »', '« Il semblerait que la boutique … fermée le lundi. »'), ['est', 'soit', 'sera'], 1, L('il semblerait que + subjunctive.', 'il semblerait que + subjonctif.')),
        mcq('w49d06-g-e4', 'grammar', 'summary', L('Which sentence could open a summary?', 'Câu nào có thể mở đầu một bản tóm tắt?'), ['Par exemple, ma voisine tisse.', 'J’adore la soie !', 'Selon l’auteur, la soie revient à Lyon.'], 2, L('The author as subject; no « je ».', 'Tác giả làm chủ ngữ; không có « je ».')),
        text('w49d06-g-e5', 'grammar', 'nominalisation', L('Short answer, one word: « Qu’est-ce que l’atelier propose ? — La ___ de vieux vêtements. » (réparer)', 'Trả lời ngắn, một từ: « Xưởng đề xuất gì? — La ___ de vieux vêtements. » (réparer)'), ['réparation'], L('réparer → la réparation (week 45).', 'réparer → la réparation (tuần 45).'), { frame: 'La ___ de vieux vêtements.' }),
      ],
    },
    {
      id: 'w49d06-listen', type: 'listening', skill: 'listening', minutes: { 45: 9, 60: 12 }, outcomes: ['o-w49-skills'],
      title: L('Listening: at the friperie', 'Nghe: ở cửa hàng quần áo cũ'),
      steps: [
        { id: 'w49d06-l-d1', kind: 'dialogue', heading: L('« Un carré pour cinq euros ! »', '« Một chiếc khăn vuông giá năm euro! »'), context: L('Saturday 2 October, 11 h, in a friperie of the Croix-Rousse. Mei, Yuki and Linh (tu); the shopkeeper uses vous.', 'Thứ bảy, ngày 2 tháng mười, 11 giờ, trong một cửa hàng quần áo cũ ở Croix-Rousse. Mei, Yuki và Linh (xưng tu); người bán hàng xưng vous.'), lines: [
          { sp: 'Mei', fr: 'Regardez ce carré en soie ! Cinq euros. Visiblement, il a beaucoup voyagé.', en: 'Look at this silk carré! Five euros. It has clearly travelled a lot.', vi: 'Nhìn chiếc khăn lụa vuông này xem! Năm euro. Rõ ràng là nó đã đi qua nhiều nơi.' },
          { sp: 'La vendeuse', fr: 'Il vient d’une dame du quartier. Apparemment, sa mère travaillait dans un atelier de soie, sur les pentes. Je ne peux pas vous le garantir, mais c’est ce qu’elle m’a raconté.', en: 'It comes from a lady in the neighbourhood. Apparently her mother worked in a silk workshop on the slopes. I can’t guarantee it, but that’s what she told me.', vi: 'Nó là của một bà trong khu phố. Nghe nói mẹ bà ấy từng làm trong một xưởng lụa trên sườn đồi. Tôi không dám chắc, nhưng bà ấy đã kể với tôi như vậy.' },
          { sp: 'Yuki', fr: 'Tu entends, Mei ? « Apparemment… je ne peux pas le garantir » : c’est une information non vérifiée. On est en pleine compréhension de l’oral !', en: 'Do you hear, Mei? “Apparently… I can’t guarantee it”: it’s unchecked information. We’re right in the middle of a listening test!', vi: 'Cậu có nghe không, Mei? « Nghe nói… tôi không dám chắc »: đó là thông tin chưa kiểm chứng. Chúng ta đang làm bài nghe hiểu luôn rồi!' },
          { sp: 'Linh', fr: 'Et le prix laisse entendre que la vendeuse ne connaît pas sa vraie valeur…', en: 'And the price implies that the shopkeeper doesn’t know its real value…', vi: 'Và cái giá ngụ ý rằng người bán không biết giá trị thật của nó…' },
          { sp: 'La vendeuse', fr: 'Oh, je la connais très bien, mademoiselle. Mais je préfère qu’il aille chez quelqu’un qui l’aimera plutôt que dans un tiroir.', en: 'Oh, I know it very well, miss. But I prefer it to go to someone who will love it rather than into a drawer.', vi: 'Ồ, tôi biết rất rõ, thưa cô. Nhưng tôi muốn nó về với người sẽ yêu quý nó hơn là nằm trong ngăn kéo.' },
          { sp: 'Mei', fr: 'Alors je le prends. Et je le porterai pour l’examen blanc, pour me porter chance !', en: 'Then I’ll take it. And I’ll wear it for the mock exam, for luck!', vi: 'Vậy em lấy nó. Và em sẽ đeo nó khi thi thử, để lấy may!' }],
          glossary: [['garantir', L('to guarantee', 'bảo đảm')], ['un tiroir', L('a drawer', 'ngăn kéo')], ['porter chance', L('to bring luck', 'mang lại may mắn')]] },
        mcq('w49d06-l-q1', 'listening', 'certainty', L('Is the story of the silk workshop certain?', 'Câu chuyện về xưởng lụa có chắc chắn không?'), ['Yes, it is proven', 'No: « apparemment… je ne peux pas vous le garantir »', 'The shopkeeper invented it'], 1, L('Reported and unchecked.', 'Được thuật lại và chưa kiểm chứng.'), { optionsVi: ['Có, đã được chứng minh', 'Không: « apparemment… je ne peux pas vous le garantir »', 'Người bán bịa ra'] }),
        mcq('w49d06-l-q2', 'listening', 'critical-reading', L('Linh infers that the shopkeeper does not know the scarf’s value. Is she right?', 'Linh suy ra người bán không biết giá trị của chiếc khăn. Cô ấy có đúng không?'), ['The scarf has no value', 'Yes', 'No: the shopkeeper knows it, but prefers the scarf to be loved'], 2, L('An inference can be wrong: check it against the text.', 'Một suy luận có thể sai: hãy đối chiếu với văn bản.'), { optionsVi: ['Chiếc khăn không có giá trị', 'Có', 'Không: người bán biết rõ, nhưng muốn chiếc khăn được yêu quý'] }),
        mcq('w49d06-l-q3', 'listening', 'subjonctif', L('« je préfère qu’il aille chez quelqu’un… » — aille is…', '« je préfère qu’il aille chez quelqu’un… » — aille là…'), ['the imparfait', 'the subjunctive of aller (after préférer que)', 'the futur'], 1, L('préférer que + subjunctive.', 'préférer que + subjonctif.'), { optionsVi: ['imparfait', 'subjonctif của aller (sau préférer que)', 'futur'] }),
        dictation('w49d06-l-dict1', 'Je ne peux pas vous le garantir, mais c’est ce qu’elle m’a raconté.', L('A speaker marking an unverified story.', 'Người nói đánh dấu một câu chuyện chưa kiểm chứng.')),
      ],
    },
    {
      id: 'w49d06-read', type: 'reading', skill: 'reading', minutes: { 45: 8, 60: 10 }, outcomes: ['o-w49-skills'],
      title: L('Reading: eight minutes on the clock', 'Đọc: tám phút trên đồng hồ'),
      steps: [
        { id: 'w49d06-r-text1', kind: 'reading', heading: L('« La soie revient à la Croix-Rousse »', '« Lụa trở lại Croix-Rousse »'), words: 114, origin: 'original',
          intro: L('Read the questions first. Then read the text, underlining the key information. Aim for eight minutes. A practice text written for this course.', 'Hãy đọc câu hỏi trước. Rồi đọc văn bản và gạch dưới thông tin quan trọng. Cố gắng làm trong tám phút. Một văn bản luyện tập viết cho khóa học này.'),
          paras: [
            'Pendant plus d’un siècle, les pentes de la Croix-Rousse ont résonné du bruit des métiers à tisser. Puis les ateliers {{se sont tus|a-se-taire}}, un à un.',
            'Depuis quelques années, pourtant, quelques tisserands font revivre des ateliers : associations, ateliers-musées, artisans. Ils ne travaillent plus pour les grandes {{fabriques|a-fabrique}} d’autrefois, mais pour des créateurs, des théâtres ou des {{particuliers|a-particulier}}. Leurs commandes restent modestes ; il n’en reste pas moins que leur savoir-faire attire des visiteurs venus de loin.',
            'Faut-il y voir un simple effet de mode ? Rien n’est moins sûr. Ces artisans ont choisi un métier long à apprendre et peu {{rentable|a-rentable}}. Visiblement, ce n’est pas l’argent qui les fait rester.'],
          annotations: {
            'a-se-taire': { fr: 'se taire (ils se sont tus)', en: 'to fall silent', vi: 'im lặng', note: null },
            'a-fabrique': { fr: 'une fabrique', en: 'a (silk) manufacturer, a factory', vi: 'xưởng sản xuất', note: null },
            'a-particulier': { fr: 'un particulier', en: 'a private individual', vi: 'khách hàng cá nhân', note: null },
            'a-rentable': { fr: 'rentable', en: 'profitable', vi: 'có lãi', note: null } } },
        mcq('w49d06-r-q1', 'reading', 'critical-reading', L('1. « Puis les ateliers se sont tus, un à un. » The author implies that…', '1. « Puis les ateliers se sont tus, un à un. » Tác giả ngụ ý rằng…'), ['the looms became silent machines', 'the weavers stopped talking', 'the workshops closed little by little'], 2, L('se taire = to fall silent: the noise of looms stopped.', 'se taire = im lặng: tiếng khung cửi đã ngừng.'), { optionsVi: ['khung cửi trở thành máy im lặng', 'thợ dệt ngừng nói chuyện', 'các xưởng dần dần đóng cửa'] }),
        mcq('w49d06-r-q2', 'reading', 'argument', L('2. « il n’en reste pas moins que leur savoir-faire attire des visiteurs venus de loin » — this sentence…', '2. « il n’en reste pas moins que leur savoir-faire attire des visiteurs venus de loin » — câu này…'), ['says the artisans are rich', 'concedes that orders are small, then stresses the positive', 'is the author’s conclusion'], 1, L('Week 41: il n’en reste pas moins que = the fact remains that.', 'Tuần 41: il n’en reste pas moins que = dù sao thì vẫn.'), { optionsVi: ['nói rằng các nghệ nhân giàu có', 'nhượng bộ rằng đơn hàng nhỏ, rồi nhấn mạnh điểm tích cực', 'là kết luận của tác giả'] }),
        text('w49d06-r-q3', 'reading', 'exams', L('3. For whom do the artisans work today? Give one answer from the text.', '3. Ngày nay các nghệ nhân làm việc cho ai? Nêu một câu trả lời từ văn bản.'), ['pour des créateurs', 'des créateurs', 'pour des théâtres', 'des théâtres', 'pour des particuliers', 'des particuliers', 'créateurs', 'théâtres', 'particuliers', 'des créateurs, des théâtres ou des particuliers', 'pour des créateurs, des théâtres ou des particuliers'], L('Paragraph 2: créateurs, théâtres, particuliers.', 'Đoạn 2: créateurs, théâtres, particuliers.'), { frame: '___' }),
        mcq('w49d06-r-q4', 'reading', 'certainty', L('4. « Visiblement, ce n’est pas l’argent qui les fait rester. » — the author…', '4. « Visiblement, ce n’est pas l’argent qui les fait rester. » — tác giả…'), ['asks a question', 'reports a rumour', 'draws a confident conclusion from visible signs'], 2, L('visiblement + the facts given (a trade long to learn, not profitable).', 'visiblement + các dữ kiện đã nêu (nghề học lâu, không sinh lời).'), { optionsVi: ['đặt một câu hỏi', 'thuật lại một tin đồn', 'rút ra kết luận chắc chắn từ dấu hiệu rõ ràng'] }),
      ],
    },
    {
      id: 'w49d06-produce', type: 'production', skill: 'writing', minutes: { 45: 10, 60: 14 }, outcomes: ['o-w49-skills'],
      title: L('Writing and speaking check', 'Kiểm tra viết và nói'),
      steps: [
        { id: 'w49d06-w1', kind: 'write', skill: 'writing',
          prompt: L('Summarise « La soie revient à la Croix-Rousse » in 30–40 words (author’s order, your own words, no opinion), then add one sentence saying what the text implies without saying it (laisser entendre / on peut en déduire).', 'Tóm tắt « La soie revient à la Croix-Rousse » trong 30–40 từ (thứ tự của tác giả, lời của bạn, không ý kiến riêng), rồi thêm một câu nói văn bản ngụ ý điều gì mà không nói ra (laisser entendre / on peut en déduire).'),
          model: 'Selon l’auteur, les ateliers de soie de la Croix-Rousse avaient disparu, mais quelques tisserands les font revivre. Leurs commandes sont petites ; pourtant, leur savoir-faire attire des visiteurs venus de loin. Ce retour ne serait donc pas une simple mode. Le texte laisse entendre que ces artisans sont guidés par la passion.',
          hints: [{ re: "(?<![a-zà-ÿœ])(selon l[’']auteur|d[’']après l[’']auteur|pour l[’']auteur|l[’']auteur (estime|affirme|souligne|explique|pense|montre|reconna))", label: L('The author as subject.', 'Tác giả làm chủ ngữ.'), miss: L('Start with selon l’auteur…', 'Bắt đầu với selon l’auteur…') },
            { re: "(?<![a-zà-ÿœ])(laiss[a-zà-ÿ]* entendre|en déduire|sous-entend)", label: L('The implicit.', 'Hàm ý.'), miss: L('Add laisser entendre / on peut en déduire.', 'Thêm laisser entendre / on peut en déduire.') }],
          checklist: [L('Summary without « je ».', 'Tóm tắt không có « je ».'), L('30–40 words + one sentence.', '30–40 từ + một câu.')] },
        { id: 'w49d06-s1', kind: 'speak', skill: 'speaking',
          prompt: L('Mock oral, part 1 opening: present the text’s theme, a problématique and a plan in under a minute.', 'Thi nói thử, phần mở đầu phần 1: trình bày chủ đề, vấn đề và dàn ý của văn bản trong dưới một phút.'),
          question: 'Présentez le document.', reference: 'Ce document traite du retour des artisans de la soie à la Croix-Rousse. La problématique est la suivante : les métiers d’art ont-ils un avenir ? Je présenterai d’abord les raisons de ce retour, puis ses limites.' },
      ],
    },
    {
      id: 'w49d06-check', type: 'consolidation', skill: 'review', minutes: { 45: 8, 60: 11 }, outcomes: ['o-w49-grammar', 'o-w49-skills'],
      title: L('Weekly self-check: 10 questions', 'Tự kiểm tra cuối tuần: 10 câu hỏi'),
      steps: [
        info('w49d06-c-i1', L('Before you start', 'Trước khi bắt đầu'), [
          { t: 'p', text: L('Ten questions on the week’s reading tools and on the format of the DELF B2 as described by France Éducation international. This is a self-check to guide your revision — not a scored test, a certificate or a DELF result.', 'Mười câu hỏi về công cụ đọc của tuần và về hình thức của kỳ thi DELF B2 theo mô tả của France Éducation international. Đây là bài tự kiểm tra để định hướng ôn tập — không phải bài thi có chấm điểm, chứng chỉ hay kết quả DELF.') },
        ]),
        mcq('w49d06-c1', 'grammar', 'critical-reading', L('1. « On peut … déduire que… »', '1. « On peut … déduire que… »'), ['en', 'y', 'le'], 0, L('en déduire.', 'en déduire.')),
        mcq('w49d06-c2', 'grammar', 'critical-reading', L('2. « laisser entendre que » is followed by…', '2. « laisser entendre que » đi với…'), ['the indicative', 'the subjunctive', 'an infinitive'], 0, L('laisser entendre que + indicative.', 'laisser entendre que + trần thuật.'), { optionsVi: ['thức trần thuật', 'subjonctif', 'động từ nguyên mẫu'] }),
        mcq('w49d06-c3', 'grammar', 'certainty', L('3. « apparemment » marks information that is…', '3. « apparemment » đánh dấu thông tin…'), ['reported, not checked', 'certain', 'false'], 0, L('apparemment = it seems (from appearances or hearsay), not confirmed.', 'apparemment = có vẻ như (theo bề ngoài hoặc nghe nói), chưa xác nhận.'), { optionsVi: ['được thuật lại, chưa kiểm chứng', 'chắc chắn', 'sai'] }),
        mcq('w49d06-c4', 'grammar', 'exams', L('4. How long is the DELF B2 reading test (FEI)?', '4. Phần thi đọc DELF B2 kéo dài bao lâu (FEI)?'), ['1 hour', '30 minutes', '2 hours'], 0, L('Compréhension des écrits: 1 heure.', 'Đọc hiểu: 1 tiếng.'), { optionsVi: ['1 tiếng', '30 phút', '2 tiếng'] }),
        mcq('w49d06-c5', 'grammar', 'exams', L('5. Each DELF B2 test is marked out of…', '5. Mỗi phần thi DELF B2 được chấm trên thang…'), ['25 points', '20 points', '100 points'], 0, L('Each test /25; total /100 (FEI).', 'Mỗi phần /25; tổng /100 (FEI).'), { optionsVi: ['25 điểm', '20 điểm', '100 điểm'] }),
        mcq('w49d06-c6', 'grammar', 'exams', L('6. To obtain the diploma you need at least…', '6. Để đạt văn bằng, bạn cần tối thiểu…'), ['50/100, and at least 5/25 in each test', '50/100 only', '75/100'], 0, L('Below 5/25 in one test is « éliminatoire » (FEI).', 'Dưới 5/25 ở một phần là bị loại (FEI).'), { optionsVi: ['50/100, và tối thiểu 5/25 mỗi phần', 'chỉ cần 50/100', '75/100'] }),
        mcq('w49d06-c7', 'grammar', 'exams', L('7. The minimum length of the DELF B2 written production is…', '7. Độ dài tối thiểu của bài viết DELF B2 là…'), ['250 words', '150 words', '500 words'], 0, L('« 250 mots minimum » (FEI).', '« 250 mots minimum » (FEI).'), { optionsVi: ['250 từ', '150 từ', '500 từ'] }),
        mcq('w49d06-c8', 'grammar', 'summary', L('8. A summary is about…', '8. Bản tóm tắt dài khoảng…'), ['a quarter of the text', 'the same length as the text', 'one word'], 0, L('About a quarter.', 'Khoảng một phần tư.'), { optionsVi: ['một phần tư văn bản', 'bằng độ dài văn bản', 'một từ'] }),
        mcq('w49d06-c9', 'grammar', 'argument', L('9. « Certes… mais… » introduces…', '9. « Certes… mais… » đưa vào…'), ['a concession', 'an example', 'the thesis'], 0, L('certes… mais.', 'certes… mais.'), { optionsVi: ['một sự nhượng bộ', 'một ví dụ', 'luận điểm'] }),
        mcq('w49d06-c10', 'grammar', 'exams', L('10. In the oral, part 1 (the monologue) lasts…', '10. Ở phần thi nói, phần 1 (độc thoại) kéo dài…'), ['5 to 7 minutes', '20 minutes', '1 minute'], 0, L('Monologue suivi: 5 à 7 minutes (FEI).', 'Độc thoại: 5 đến 7 phút (FEI).'), { optionsVi: ['5 đến 7 phút', '20 phút', '1 phút'] }),
      ],
    },
  ],
};

day.provenance.created = '2026-12-02';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-12-02', by: 'Claude (AI acting as French teacher) + automated QA', notes: "Day 6: weekly review and 10-item check. Story: Saturday 2 October, Mei buys a 5 € silk carré in a Croix-Rousse friperie. Reading: « La soie revient à la Croix-Rousse ». Review: an unverifiable claim (young artisans with clients worldwide) replaced by what is documented (associations, workshop-museums, a few weavers; visitors from far away); four untaught words annotated (se taire, fabrique, particulier, rentable); a short-answer key now accepts the whole list; nested guillemets; the review table no longer calls the summary a DELF task; Mei wears the carré « pour l'examen blanc » (she is not registered for the DELF in canon); Vietnamese for the mock exam." };

module.exports = day;
