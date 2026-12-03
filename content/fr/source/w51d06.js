// Week 51 · Day 6 — Review and weekly check: DELF B2 writing and speaking preparation in five tools — the plan of a 250-word text, reacting in a debate, from document to problématique, the argued formal letter, the full mock oral (linking, paraphrase) — and a 10-item check including the written and oral tests as FEI describes them. Story: Saturday 16 October, the market on the boulevard de la Croix-Rousse: Linh and Yuki buy cheese; the cheesemonger talks about the Beaujolais nouveau (released on the third Thursday of November). Reading: a candidate's forum contribution to assess. Culture: the Beaujolais vineyards just north of Lyon and the Beaujolais nouveau; regional cheeses at the market. DELF facts: docs/DELF_B2_FACTS.md. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const day = {
  ...meta(51, 6, 'b2', L('Review: writing and speaking like a candidate', 'Ôn tập: viết và nói như một thí sinh')),
  prerequisites: ['fr-delf-b2-w51-d05'],
  outcomes: [
    { id: 'o-w51-grammar', ...L('Use the week’s tools: the plan, reacting, the problématique, the formal letter, linking and paraphrase.', 'Dùng các công cụ của tuần: dàn ý, phản hồi, vấn đề, thư trang trọng, nối ý và diễn đạt vòng.') },
    { id: 'o-w51-skills', ...L('Assess a forum contribution against the manual’s criteria and improve it.', 'Đánh giá một bài đóng góp trên diễn đàn theo tiêu chí của sổ tay và cải thiện nó.') },
  ],
  vocabulary: [],
  activities: [
    {
      id: 'w51d06-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 10, 60: 13 }, outcomes: ['o-w51-grammar'],
      title: L('The week in one table, and mixed review', 'Cả tuần trong một bảng, và ôn tập tổng hợp'),
      grammarTopic: { id: 'g-w51-review', level: 'b2', title: L('Week 51 summary: the plan of a 250-word text, reacting in a debate, the problématique, the argued formal letter, linking and paraphrase in the oral', 'Tổng kết tuần 51: dàn ý bài 250 từ, phản hồi trong tranh luận, vấn đề, thư trang trọng có lập luận, nối ý và diễn đạt vòng khi nói') },
      steps: [
        info('w51d06-g-i1', L('This week’s five tools', 'Năm công cụ của tuần'), [
          { t: 'table', head: [L('Day', 'Ngày'), L('Tool', 'Công cụ'), L('Example', 'Ví dụ')], rows: [
            [L('Monday', 'Thứ Hai'), L('the plan', 'dàn ý'), 'Force est de constater que… · d’une part…, d’autre part… · Reste à savoir si…'],
            [L('Tuesday', 'Thứ Ba'), L('reacting', 'phản hồi'), '« Oui, c’est vrai. Toutefois… » · pas tout à fait · il n’empêche que…'],
            [L('Wednesday', 'Thứ Tư'), L('the problématique', 'vấn đề'), 'Ce document traite de… · Il pose le problème de… · Dans quelle mesure… ?'],
            [L('Thursday', 'Thứ Năm'), L('the formal letter', 'thư trang trọng'), 'Madame, Monsieur, · Je me permets de… · Je vous prie d’agréer…'],
            [L('Friday', 'Thứ Sáu'), L('the full oral', 'bài thi nói trọn vẹn'), 'Je commencerai par… · J’en viens à… · c’est ce qui sert à…']] },
          { t: 'p', text: L('Reminder: this course prepares the format of the DELF B2 described by France Éducation international. It does not award the diploma, it cannot mark your texts as an examiner would, and its exercises are not official papers.', 'Lưu ý: khóa học này chuẩn bị cho hình thức của kỳ thi DELF B2 theo mô tả của France Éducation international. Khóa học không cấp văn bằng, không thể chấm bài của bạn như một giám khảo, và các bài tập không phải là đề thi chính thức.') },
        ]),
        mcq('w51d06-g-e1', 'grammar', 'argument', L('« Force est de constater que les marchés … de plus en plus fréquentés. » (être)', '« Force est de constater que les marchés … de plus en plus fréquentés. » (être)'), ['soient', 'être', 'sont'], 2, L('+ indicative.', '+ indicatif.')),
        mcq('w51d06-g-e2', 'grammar', 'debate', L('Which phrase maintains your view after a concession?', 'Cách nói nào giữ quan điểm sau một sự nhượng bộ?'), ['Il n’empêche que…', 'Je me rallie à votre idée.', 'Vous avez tout à fait raison.'], 0, L('il n’empêche que = all the same.', 'il n’empêche que = dù sao thì vẫn.')),
        mcq('w51d06-g-e3', 'grammar', 'correspondence', L('Which sentence suits a formal letter?', 'Câu nào phù hợp với thư trang trọng?'), ['Je vous serais reconnaissant de bien vouloir examiner ma demande.', 'Ce serait cool de regarder ma demande.', 'Regarde ma demande, stp.'], 0, L('vous, conditional, bien vouloir.', 'vous, điều kiện, bien vouloir.')),
        mcq('w51d06-g-e4', 'grammar', 'presentations', L('You have forgotten the word « l’étal » (market stall). You say…', 'Bạn quên từ « l’étal » (quầy hàng ở chợ). Bạn nói…'), ['C’est une sorte de table où le marchand présente ses produits.', 'Je ne sais pas.', 'Passons.'], 0, L('Paraphrase: c’est une sorte de…', 'Diễn đạt vòng: c’est une sorte de…')),
        text('w51d06-g-e5', 'grammar', 'nominalisation', L('Nominalise for a problématique: « protéger les marchés » → « la ___ des marchés »', 'Danh từ hóa cho vấn đề: « protéger les marchés » → « la ___ des marchés »'), ['protection'], L('protéger → la protection.', 'protéger → la protection.'), { frame: 'la ___ des marchés' }),
      ],
    },
    {
      id: 'w51d06-listen', type: 'listening', skill: 'listening', minutes: { 45: 9, 60: 12 }, outcomes: ['o-w51-skills'],
      title: L('Listening: at the cheese stall', 'Nghe: ở quầy phô mai'),
      steps: [
        { id: 'w51d06-l-d1', kind: 'dialogue', heading: L('« Le troisième jeudi de novembre »', '« Ngày thứ năm thứ ba của tháng mười một »'), context: L('Saturday 16 October, 10 h, the market on the boulevard de la Croix-Rousse. Linh and Yuki at a cheese stall. The cheesemonger uses vous with them.', 'Thứ bảy, ngày 16 tháng mười, 10 giờ, chợ trên đại lộ Croix-Rousse. Linh và Yuki ở một quầy phô mai. Người bán phô mai xưng vous với họ.'), lines: [
          { sp: 'Le fromager', fr: 'Bonjour ! Aujourd’hui, j’ai un beau Roquefort, affiné dans les caves de Roquefort-sur-Soulzon.', en: 'Good morning! Today I have a fine Roquefort, matured in the cellars of Roquefort-sur-Soulzon.', vi: 'Chào hai cháu! Hôm nay tôi có một miếng Roquefort ngon, được ủ trong các hầm ở Roquefort-sur-Soulzon.' },
          { sp: 'Yuki', fr: 'Le premier fromage avec une appellation d’origine, en 1925 ! On l’a vu en cours lundi.', en: 'The first cheese with an appellation d’origine, in 1925! We saw it in class on Monday.', vi: 'Loại phô mai đầu tiên có chứng nhận xuất xứ, năm 1925! Bọn cháu đã học ở lớp hôm thứ hai.' },
          { sp: 'Le fromager', fr: 'Bravo ! Et dans un mois, c’est le beaujolais nouveau : il arrive toujours le troisième jeudi de novembre. Le Beaujolais, c’est juste au nord de Lyon.', en: 'Well done! And in a month it’s the Beaujolais nouveau: it always arrives on the third Thursday of November. The Beaujolais is just north of Lyon.', vi: 'Giỏi lắm! Và một tháng nữa là đến beaujolais nouveau: nó luôn ra mắt vào ngày thứ năm thứ ba của tháng mười một. Vùng Beaujolais ở ngay phía bắc Lyon.' },
          { sp: 'Linh', fr: 'Nous, on ne boit pas beaucoup de vin. Mais pour notre sujet de débat, « Faut-il protéger les produits du terroir ? », vous êtes l’exemple parfait.', en: 'We don’t drink much wine. But for our debate subject, “Should local specialities be protected?”, you are the perfect example.', vi: 'Bọn cháu không uống nhiều rượu vang. Nhưng với đề tranh luận của bọn cháu, « Có nên bảo vệ đặc sản địa phương không? », bác là ví dụ hoàn hảo.' },
          { sp: 'Le fromager', fr: 'Alors écrivez que les petits producteurs ont besoin de clients fidèles. Certes, c’est un peu plus cher qu’au supermarché. Il n’empêche que derrière chaque fromage, il y a un village.', en: 'Then write that small producers need loyal customers. Granted, it’s a bit more expensive than at the supermarket. All the same, behind every cheese there is a village.', vi: 'Vậy thì hãy viết rằng những nhà sản xuất nhỏ cần khách hàng trung thành. Đúng là nó đắt hơn ở siêu thị một chút. Dù sao thì đằng sau mỗi loại phô mai là cả một ngôi làng.' }],
          glossary: [['le fromager', L('the cheesemonger', 'người bán phô mai')], ['le beaujolais nouveau', L('the new wine of the Beaujolais, sold from the third Thursday of November', 'rượu vang mới của vùng Beaujolais, bán từ ngày thứ năm thứ ba của tháng mười một')], ['fidèle', L('loyal (week 50)', 'trung thành (tuần 50)')]] },
        mcq('w51d06-l-q1', 'listening', 'culture', L('1. When does the Beaujolais nouveau arrive?', '1. Beaujolais nouveau ra mắt khi nào?'), ['on 1 January', 'every Saturday', 'on the third Thursday of November'], 2, L('« le troisième jeudi de novembre ».', '« le troisième jeudi de novembre ».'), { optionsVi: ['ngày 1 tháng một', 'mỗi thứ bảy', 'ngày thứ năm thứ ba của tháng mười một'] }),
        mcq('w51d06-l-q2', 'listening', 'culture', L('2. Where is the Beaujolais, according to the cheesemonger?', '2. Theo người bán phô mai, vùng Beaujolais ở đâu?'), ['just north of Lyon', 'in Normandy', 'near Marseille'], 0, L('« juste au nord de Lyon ».', '« juste au nord de Lyon ».'), { optionsVi: ['ngay phía bắc Lyon', 'ở Normandie', 'gần Marseille'] }),
        mcq('w51d06-l-q3', 'listening', 'debate', L('3. « Certes, c’est un peu plus cher… Il n’empêche que… » — the cheesemonger…', '3. « Certes, c’est un peu plus cher… Il n’empêche que… » — người bán phô mai…'), ['concedes a point, then maintains his view', 'changes his mind', 'refuses to answer'], 0, L('Concession + il n’empêche que.', 'Nhượng bộ + il n’empêche que.'), { optionsVi: ['nhượng bộ một điểm, rồi giữ quan điểm', 'đổi ý', 'từ chối trả lời'] }),
        text('w51d06-l-q4', 'listening', 'culture', L('4. In which year did Roquefort get its appellation d’origine, according to Yuki? (number)', '4. Theo Yuki, Roquefort được chứng nhận xuất xứ năm nào? (số)'), ['1925', 'en 1925'], L('Monday’s lesson.', 'Bài học thứ Hai.'), { frame: '___' }),
        dictation('w51d06-l-dict1', 'Il n’empêche que derrière chaque fromage, il y a un village.', L('il n’empêche que + indicative.', 'il n’empêche que + indicatif.')),
      ],
    },
    {
      id: 'w51d06-read', type: 'reading', skill: 'reading', minutes: { 45: 8, 60: 10 }, outcomes: ['o-w51-skills'],
      title: L('Reading: assess a forum contribution', 'Đọc: đánh giá một bài đóng góp trên diễn đàn'),
      steps: [
        { id: 'w51d06-r-text1', kind: 'reading', heading: L('Forum « Mieux manger » — a contribution by « Tom_69 »', 'Diễn đàn « Mieux manger » — bài viết của « Tom_69 »'), words: 77, origin: 'original',
          intro: L('An extract from a practice contribution written for this course. Read it as an examiner would: is the task done? Is it well organised? Is the register right?', 'Một đoạn trích từ bài đóng góp luyện tập viết cho khóa học này. Hãy đọc như một giám khảo: nhiệm vụ đã hoàn thành chưa? Bài có được tổ chức tốt không? Văn phong có đúng không?'),
          paras: [
            'Force est de constater que nos marchés attirent de plus en plus de monde. Faut-il {{pour autant|a-pour-autant}} protéger les produits du terroir par la loi ?',
            'Tout d’abord, ces produits font vivre des villages entiers : le Roquefort, par exemple, fait travailler des {{éleveurs|a-eleveur}} et des affineurs. De plus, ils racontent l’histoire d’une région.',
            'Certes, ils coûtent plus cher. Du coup, c’est pas super pour les étudiants. Mais bon, on peut acheter moins et mieux.'],
          annotations: {
            'a-pour-autant': { fr: 'pour autant', en: 'for all that (here: does that mean we should…?)', vi: 'vì thế mà (ở đây: như vậy có nghĩa là phải…?)', note: null },
            'a-eleveur': { fr: 'un éleveur', en: 'a livestock farmer', vi: 'người chăn nuôi', note: null } } },
        mcq('w51d06-r-q1', 'reading', 'argument', L('1. What is good in the first paragraph?', '1. Điều gì tốt trong đoạn đầu?'), ['an accroche and a real question', 'the conclusion', 'a formal closing formula'], 0, L('Force est de constater que… + Faut-il… ?', 'Force est de constater que… + Faut-il… ?'), { optionsVi: ['một câu dẫn và một câu hỏi thực sự', 'phần kết luận', 'một công thức kết thư trang trọng'] }),
        mcq('w51d06-r-q2', 'reading', 'register', L('2. Which sentence breaks the register?', '2. Câu nào sai văn phong?'), ['« De plus, ils racontent l’histoire d’une région. »', '« Certes, ils coûtent plus cher. »', '« Du coup, c’est pas super pour les étudiants. »'], 2, L('du coup, c’est pas (no ne), super: familiar spoken French (week 50).', 'du coup, c’est pas (thiếu ne), super: tiếng Pháp nói thân mật (tuần 50).')),
        mcq('w51d06-r-q3', 'reading', 'argument', L('3. What is missing from this extract, compared with a complete text?', '3. So với một bài hoàn chỉnh, đoạn trích này thiếu gì?'), ['an example', 'a conclusion with the writer’s clear opinion', 'a question'], 1, L('No conclusion yet: the opinion must be stated clearly.', 'Chưa có kết luận: ý kiến phải được nêu rõ.'), { optionsVi: ['một ví dụ', 'một kết luận nêu rõ ý kiến của người viết', 'một câu hỏi'] }),
        text('w51d06-r-q4', 'reading', 'register', L('4. Rewrite « c’est pas super » in a formal register (complete: « ce n’est pas ___ pour les étudiants »). One word, e.g. idéal.', '4. Viết lại « c’est pas super » theo văn phong trang trọng (điền: « ce n’est pas ___ pour les étudiants »). Một từ, ví dụ idéal.'), ['idéal', 'pratique', 'facile', 'avantageux', 'simple', 'abordable', 'évident', 'commode', 'intéressant', 'favorable', 'accessible', 'économique', 'bon', 'agréable', 'satisfaisant', 'raisonnable'], L('Restore ne and choose a neutral adjective.', 'Khôi phục ne và chọn một tính từ trung tính.'), { frame: 'ce n’est pas ___ pour les étudiants' }),
      ],
    },
    {
      id: 'w51d06-produce', type: 'production', skill: 'writing', minutes: { 45: 10, 60: 14 }, outcomes: ['o-w51-skills', 'o-w51-grammar'],
      title: L('Writing and speaking check', 'Kiểm tra viết và nói'),
      steps: [
        { id: 'w51d06-w1', kind: 'write', skill: 'writing',
          prompt: L('Improve Tom’s contribution: rewrite his third paragraph in a formal register, then add a conclusion with a clear opinion and an opening (60–90 words in all).', 'Cải thiện bài của Tom: viết lại đoạn thứ ba theo văn phong trang trọng, rồi thêm một kết luận với ý kiến rõ ràng và một câu mở rộng (tổng cộng 60–90 từ).'),
          model: 'Certes, ces produits coûtent plus cher, et ce n’est pas idéal pour les étudiants. Toutefois, on peut acheter moins, mais mieux : un bon fromage du marché vaut mieux que trois produits industriels. En somme, à mon sens, il faut protéger les produits du terroir, car ils font vivre les villages et transmettent un savoir-faire. Reste à savoir si les consommateurs accepteront de payer un peu plus pour les défendre.',
          hints: [{ re: "(?<![a-zà-ÿœ])(n[’']est pas|ne sont pas)", label: L('ne restored.', 'Đã khôi phục ne.'), miss: L('Restore ne: ce n’est pas…', 'Khôi phục ne: ce n’est pas…') },
            { re: "(?<![a-zà-ÿœ])(en somme|pour conclure|en conclusion|en définitive|finalement|en résumé|pour finir)", label: L('A conclusion connector.', 'Một từ nối kết luận.'), miss: L('Start the conclusion: En somme… / Pour conclure…', 'Bắt đầu kết luận: En somme… / Pour conclure…') },
            { re: "(?<![a-zà-ÿœ])(à mon sens|selon moi|je pense|j[’']estime|il me semble|pour ma part|je suis convaincu|à mon avis|je crois|je considère)", label: L('A clear opinion.', 'Một ý kiến rõ ràng.'), miss: L('Give your opinion: à mon sens…', 'Nêu ý kiến: à mon sens…') },
            { re: "(?<![a-zà-ÿœ])(reste à savoir|on peut se demander|la question reste|\\?)", label: L('An opening.', 'Một câu mở rộng.'), miss: L('Open the question: Reste à savoir si…', 'Mở rộng vấn đề: Reste à savoir si…') }],
          checklist: [L('No familiar words (du coup, super, mais bon).', 'Không dùng từ thân mật (du coup, super, mais bon).'), L('Opinion in the conclusion, then an opening.', 'Ý kiến trong kết luận, rồi câu mở rộng.'), L('60–90 words.', '60–90 từ.')] },
        { id: 'w51d06-s1', kind: 'speak', skill: 'speaking',
          prompt: L('Part 2 practice: the examiner says « Les produits du terroir, c’est du luxe pour touristes. » React: concede, object with an example, maintain your view.', 'Luyện phần 2: giám khảo nói « Đặc sản địa phương là đồ xa xỉ cho khách du lịch. » Hãy phản hồi: nhượng bộ, phản bác với một ví dụ, giữ quan điểm.'),
          question: 'Les produits du terroir, c’est du luxe pour touristes.', reference: 'Je comprends ce que vous dites : certains produits sont chers. Toutefois, au marché de la Croix-Rousse, beaucoup de clients sont des habitants du quartier, pas des touristes. Il n’empêche que ces produits font vivre nos villages : ce n’est pas un luxe, c’est un patrimoine.' },
      ],
    },
    {
      id: 'w51d06-check', type: 'consolidation', skill: 'review', minutes: { 45: 8, 60: 11 }, outcomes: ['o-w51-grammar', 'o-w51-skills'],
      title: L('Weekly self-check: 10 questions', 'Tự kiểm tra cuối tuần: 10 câu hỏi'),
      steps: [
        info('w51d06-c-i1', L('Before you start', 'Trước khi bắt đầu'), [
          { t: 'p', text: L('Ten questions on the week’s tools and on the written and oral tests of the DELF B2 as described by France Éducation international and its candidate manual. This is a self-check to guide your revision — not a scored test, a certificate or a DELF result.', 'Mười câu hỏi về các công cụ của tuần và về phần thi viết và nói DELF B2 theo mô tả của France Éducation international và sổ tay thí sinh. Đây là bài tự kiểm tra để định hướng ôn tập — không phải bài thi có điểm, chứng chỉ hay kết quả DELF.') },
        ]),
        mcq('w51d06-c1', 'grammar', 'exams', L('1. The DELF B2 written production lasts…', '1. Bài thi viết DELF B2 kéo dài…'), ['30 minutes', '1 hour', '2 hours'], 1, L('1 heure (FEI).', '1 tiếng (FEI).'), { optionsVi: ['30 phút', '1 tiếng', '2 tiếng'] }),
        mcq('w51d06-c2', 'grammar', 'exams', L('2. Its minimum length is…', '2. Độ dài tối thiểu là…'), ['200 words', '250 words', '300 words'], 1, L('« 250 mots minimum ».', '« 250 mots minimum ».'), { optionsVi: ['200 từ', '250 từ', '300 từ'] }),
        mcq('w51d06-c3', 'grammar', 'exams', L('3. In it, the candidate must…', '3. Trong bài đó, thí sinh phải…'), ['defend a personal point of view', 'summarise two texts', 'translate a letter'], 0, L('« Je dois défendre un point de vue personnel. »', '« Je dois défendre un point de vue personnel. »'), { optionsVi: ['bảo vệ một quan điểm cá nhân', 'tóm tắt hai văn bản', 'dịch một lá thư'] }),
        mcq('w51d06-c4', 'grammar', 'exams', L('4. Is the draft paper (brouillon) marked?', '4. Giấy nháp có được chấm điểm không?'), ['Yes, half the marks', 'No: « le brouillon n’est pas corrigé »', 'Only the plan'], 1, L('Manual: the draft is not marked.', 'Sổ tay: giấy nháp không được chấm.'), { optionsVi: ['Có, một nửa số điểm', 'Không: « le brouillon n’est pas corrigé »', 'Chỉ chấm dàn ý'] }),
        mcq('w51d06-c5', 'grammar', 'exams', L('5. The oral: how many examiners?', '5. Phần thi nói: có bao nhiêu giám khảo?'), ['one', 'two', 'five'], 1, L('« Il y a deux examinateurs. »', '« Il y a deux examinateurs. »'), { optionsVi: ['một', 'hai', 'năm'] }),
        mcq('w51d06-c6', 'grammar', 'exams', L('6. Part 2 of the oral (the débat) lasts…', '6. Phần 2 của bài thi nói (tranh luận) kéo dài…'), ['5 to 7 minutes', '10 to 13 minutes', '30 minutes'], 1, L('Débat: 10 to 13 minutes, without preparation.', 'Tranh luận: 10 đến 13 phút, không chuẩn bị.'), { optionsVi: ['5 đến 7 phút', '10 đến 13 phút', '30 phút'] }),
        mcq('w51d06-c7', 'grammar', 'argument', L('7. « Reste à savoir si… » belongs to…', '7. « Reste à savoir si… » thuộc về…'), ['the introduction', 'the conclusion (an opening)', 'the closing formula of a letter'], 1, L('The ouverture.', 'Phần mở rộng.'), { optionsVi: ['phần mở bài', 'phần kết luận (mở rộng)', 'công thức kết thư'] }),
        mcq('w51d06-c8', 'grammar', 'correspondence', L('8. « Je me permets de vous écrire … vous présenter ma demande. »', '8. « Je me permets de vous écrire … vous présenter ma demande. »'), ['afin que', 'afin de', 'pour que'], 1, L('afin de + infinitive.', 'afin de + động từ nguyên mẫu.')),
        mcq('w51d06-c9', 'grammar', 'presentations', L('9. A good problématique is…', '9. Một vấn đề tốt là…'), ['a question with only one answer', 'a question with several possible answers', 'a statement'], 1, L('Dans quelle mesure… ? Faut-il… ?', 'Dans quelle mesure… ? Faut-il… ?'), { optionsVi: ['một câu hỏi chỉ có một câu trả lời', 'một câu hỏi có nhiều câu trả lời khả dĩ', 'một câu khẳng định'] }),
        mcq('w51d06-c10', 'grammar', 'presentations', L('10. In the oral, you forget a word. The course advises you to…', '10. Khi thi nói, bạn quên một từ. Khóa học khuyên bạn…'), ['stop and wait', 'paraphrase: c’est ce qui sert à…', 'switch to English'], 1, L('Keep talking: paraphrase.', 'Tiếp tục nói: diễn đạt vòng.'), { optionsVi: ['dừng lại và chờ', 'diễn đạt vòng: c’est ce qui sert à…', 'chuyển sang tiếng Anh'] }),
      ],
    },
  ],
};

day.provenance.created = '2026-12-02';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-12-02', by: 'Claude (AI acting as French teacher) + automated QA', notes: "Day 6: weekly review and 10-item check (written and oral tests as FEI and the manual describe them). Story: Saturday 16 October at the Croix-Rousse market; a cheesemonger and the Beaujolais nouveau (third Thursday of November). Reading: a candidate's forum contribution to assess. Review: **the speaking reference misused « il n'empêche que » to concede instead of maintaining the view**; the model was two words short of its range; « seraient » removed as a defensible answer; the formal-register key accepts more adjectives; hints accept more correct conclusions and opinions; two untaught words annotated; Vietnamese cháu/bác with the cheesemonger." };

module.exports = day;
