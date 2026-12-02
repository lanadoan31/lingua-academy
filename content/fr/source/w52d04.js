// Week 52 · Day 4 — DELF B2 preparation, final week: a mock written production — one hour, a contribution to a forum debate, « 250 mots minimum », a personal point of view defended with an introduction, a development and a conclusion. Tools: planning on the draft paper, counting words, the five-minute check with the trap list (week 52 day 1). Self-assessment with a checklist based on the criteria named in the candidate manual — not a mark. Story: Thursday 21 October, at the médiathèque, Linh and Yuki write the mock test against the clock. Culture: the Parc national des Calanques near Marseille (created in 2012) and the free reservation required in summer to reach the calanque de Sugiton by the most direct path, introduced in 2022 to protect a site overwhelmed by visitors. DELF facts: docs/DELF_B2_FACTS.md. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-surfrequentation', fr: 'surfréquentation', pos: 'noun', gender: 'f', article: 'la', plural: 'surfréquentations', ipa: 'syʁ.fʁe.kɑ̃.ta.sjɔ̃', en: 'overcrowding (too many visitors)', vi: 'tình trạng quá tải du khách',
    ex: { fr: 'La surfréquentation menace les calanques.', en: 'Overcrowding threatens the calanques.', vi: 'Tình trạng quá tải du khách đe doạ các vịnh đá calanque.' }, note: L('Also: le surtourisme (overtourism).', 'Cũng nói: le surtourisme (du lịch quá tải).') },
  { id: 'v-quota', fr: 'quota', pos: 'noun', gender: 'm', article: 'le', plural: 'quotas', ipa: 'kɔ.ta', en: 'quota, limit', vi: 'hạn ngạch, giới hạn số lượng',
    ex: { fr: 'Faut-il un quota de visiteurs ?', en: 'Should there be a quota of visitors?', vi: 'Có nên đặt hạn ngạch du khách không?' }, note: null },
  { id: 'v-pietiner', fr: 'piétiner', pos: 'verb', ipa: 'pje.ti.ne', en: 'to trample', vi: 'giẫm đạp',
    ex: { fr: 'Les visiteurs piétinent la végétation.', en: 'Visitors trample the vegetation.', vi: 'Du khách giẫm đạp lên thảm thực vật.' }, note: null },
  { id: 'v-acces', fr: 'accès', pos: 'noun', gender: 'm', article: 'l’', plural: 'accès', ipa: 'ak.sɛ', en: 'access', vi: 'lối vào, quyền tiếp cận',
    ex: { fr: 'L’accès à la plage est gratuit, mais sur réservation.', en: 'Access to the beach is free, but you must book.', vi: 'Vào bãi biển miễn phí, nhưng phải đặt chỗ trước.' }, note: L('Same form in the plural.', 'Số nhiều giữ nguyên.') },
  { id: 'v-ecosysteme', fr: 'écosystème', pos: 'noun', gender: 'm', article: 'l’', plural: 'écosystèmes', ipa: 'e.ko.sis.tɛm', en: 'ecosystem', vi: 'hệ sinh thái',
    ex: { fr: 'C’est un écosystème fragile.', en: 'It is a fragile ecosystem.', vi: 'Đó là một hệ sinh thái mong manh.' }, note: L('Masculine despite the -e.', 'Giống đực dù tận cùng bằng -e.') },
];

const day = {
  ...meta(52, 4, 'b2', L('Mock writing test — the Calanques', 'Thi thử phần viết — các vịnh đá Calanques')),
  prerequisites: ['fr-delf-b2-w52-d03'],
  outcomes: [
    { id: 'o-pe-blanc', ...L('Write a forum contribution of at least 250 words in one hour: plan, write, count, check.', 'Viết một bài đóng góp diễn đàn tối thiểu 250 từ trong một tiếng: lập dàn ý, viết, đếm từ, kiểm tra.') },
    { id: 'o-autoeval-pe', ...L('Assess your own text with a checklist based on the manual’s criteria (not a mark).', 'Tự đánh giá bài viết của mình bằng bảng kiểm dựa trên tiêu chí của sổ tay (không phải điểm số).') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w52d04-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 6, 60: 8 }, outcomes: ['o-pe-blanc'],
      title: L('New words: too many visitors', 'Từ mới: quá nhiều du khách'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w52d04-v-match', 'vocabulary', 'environment', L('Match each word with its meaning.', 'Nối mỗi từ với nghĩa của nó.'),
          [['la surfréquentation', L('overcrowding', 'quá tải du khách')], ['le quota', L('quota', 'hạn ngạch')], ['piétiner', L('to trample', 'giẫm đạp')], ['l’accès', L('access', 'lối vào')], ['l’écosystème', L('ecosystem', 'hệ sinh thái')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
      ],
    },
    {
      id: 'w52d04-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 13, 60: 17 }, outcomes: ['o-pe-blanc', 'o-autoeval-pe'],
      title: L('One hour, step by step — and how to check yourself', 'Một tiếng, từng bước — và cách tự kiểm tra'),
      grammarTopic: { id: 'g-pe-blanc', level: 'b2', title: L('The mock written production: subject analysis (theme, type of text, key words), a plan on the draft paper, writing 250 words or more, counting, a final check with the trap list; self-assessment by the criteria named in the manual’s grid', 'Bài thi thử viết: phân tích đề (chủ đề, loại văn bản, từ khóa), dàn ý trên giấy nháp, viết 250 từ trở lên, đếm từ, kiểm tra cuối với bảng các cái bẫy; tự đánh giá theo các tiêu chí trong lưới chấm của sổ tay') },
      steps: [
        info('w52d04-g-i1', L('The subject', 'Đề bài'), [
          { t: 'p', text: L('« Sur le forum d’un magazine de voyage, on débat : faut-il limiter le nombre de visiteurs dans les sites naturels les plus célèbres ? Vous écrivez une contribution argumentée pour donner votre opinion. (250 mots minimum) » — a practice subject written for this course.', '« Trên diễn đàn của một tạp chí du lịch, mọi người tranh luận: có nên giới hạn số du khách ở các thắng cảnh thiên nhiên nổi tiếng nhất không? Bạn viết một bài đóng góp có lập luận để nêu ý kiến. (tối thiểu 250 từ) » — đề luyện tập viết cho khóa học này.') },
          { t: 'table', head: [L('Criterion in the manual’s grid', 'Tiêu chí trong lưới chấm của sổ tay'), L('Ask yourself', 'Tự hỏi')], rows: [
            [L('task completion', 'hoàn thành nhiệm vụ'), L('Is it a forum contribution? Did I give my opinion? 250 words or more?', 'Đây có phải bài đóng góp diễn đàn không? Mình đã nêu ý kiến chưa? 250 từ trở lên chưa?')],
            [L('coherence and cohesion', 'mạch lạc và liên kết'), L('Introduction, development, conclusion? Varied connectors?', 'Có mở bài, thân bài, kết luận không? Từ nối đa dạng không?')],
            [L('sociolinguistic fit', 'phù hợp văn phong'), L('A register right for a forum: clear, polite, no slang?', 'Văn phong phù hợp diễn đàn: rõ ràng, lịch sự, không tiếng lóng?')],
            [L('vocabulary', 'từ vựng'), L('Precise words, few repetitions?', 'Từ chính xác, ít lặp không?')],
            [L('grammar', 'ngữ pháp'), L('Moods, si-clauses, agreements, elision checked?', 'Đã kiểm tra thức, câu si, hợp giống, lược âm chưa?')]] },
          { t: 'p', text: L('Only trained examiners can mark a DELF paper. This checklist helps you find what to improve; it does not give a score.', 'Chỉ giám khảo được đào tạo mới chấm được bài DELF. Bảng kiểm này giúp bạn tìm điều cần cải thiện; nó không cho điểm.') },
        ]),
        mcq('w52d04-g-e1', 'grammar', 'exams', L('What type of text does the subject ask for?', 'Đề bài yêu cầu loại văn bản nào?'), ['a formal letter', 'a summary', 'a forum contribution'], 2, L('« une contribution argumentée » on a forum.', '« une contribution argumentée » trên diễn đàn.'), { optionsVi: ['một lá thư trang trọng', 'một bản tóm tắt', 'một bài đóng góp diễn đàn'] }),
        mcq('w52d04-g-e2', 'grammar', 'exams', L('You count 231 words. You should…', 'Bạn đếm được 231 từ. Bạn nên…'), ['stop: it is close enough', 'add an argument or an example: 250 is a minimum', 'remove the conclusion'], 1, L('« je ne dois pas écrire moins » (manual).', '« je ne dois pas écrire moins » (sổ tay: không được viết ít hơn).'), { optionsVi: ['dừng lại: gần đủ rồi', 'thêm một lý lẽ hoặc ví dụ: 250 là tối thiểu', 'bỏ phần kết luận'] }),
        mcq('w52d04-g-e3', 'grammar', 'subjonctif', L('« Il faut que chacun … réserver gratuitement. » (pouvoir)', '« Il faut que chacun … réserver gratuitement. » (pouvoir)'), ['peut', 'puisse', 'pourra'], 1, L('il faut que + subjunctive.', 'il faut que + subjonctif.')),
        order('w52d04-g-e4', 'grammar', 'argument', L('Put the steps of your hour in order (course advice).', 'Sắp xếp các bước trong một tiếng của bạn (lời khuyên của khóa học).'),
          ['analyser le sujet', 'faire un plan au brouillon', 'rédiger le texte', 'compter les mots', 'relire avec la liste des pièges'], L('Analyse → plan → write → count → check.', 'Phân tích → dàn ý → viết → đếm → kiểm tra.'), ['rédiger le texte', 'relire avec la liste des pièges', 'analyser le sujet', 'compter les mots', 'faire un plan au brouillon']),
      ],
    },
    {
      id: 'w52d04-read', type: 'reading', skill: 'reading', minutes: { 45: 8, 60: 10 }, outcomes: ['o-pe-blanc'],
      title: L('Reading: ideas for your arguments', 'Đọc: ý tưởng cho lý lẽ của bạn'),
      steps: [
        { id: 'w52d04-r-text1', kind: 'reading', heading: L('« Sugiton : réserver pour se baigner »', '« Sugiton: đặt chỗ để được tắm biển »'), words: 87, origin: 'original',
          intro: L('Thursday 21 October, médiathèque. Before writing, Linh reads a short article for examples. Practice text written for this course.', 'Thứ năm, ngày 21 tháng mười, thư viện. Trước khi viết, Linh đọc một bài báo ngắn để tìm ví dụ. Văn bản luyện tập viết cho khóa học này.'),
          paras: [
            'Entre Marseille et Cassis, les calanques sont des {{criques|a-crique}} d’eau turquoise entre de hautes falaises blanches. Depuis 2012, elles forment un parc national.',
            'Mais leur succès a un prix : certains jours d’été, des milliers de visiteurs piétinaient les {{sentiers|a-sentier}} de Sugiton, et la végétation disparaissait. Depuis 2022, en été, il faut réserver gratuitement pour y accéder par le chemin le plus direct.',
            'Certains y voient une {{atteinte|a-atteinte}} à la liberté. D’autres répondent qu’un écosystème fragile ne peut pas {{accueillir|a-accueillir}} tout le monde en même temps.'],
          annotations: {
            'a-crique': { fr: 'une crique', en: 'a cove, a small inlet', vi: 'một vịnh nhỏ', note: null },
            'a-sentier': { fr: 'un sentier', en: 'a footpath', vi: 'đường mòn', note: null },
            'a-atteinte': { fr: 'une atteinte à', en: 'an attack on, an infringement of', vi: 'sự xâm phạm', note: null },
            'a-accueillir': { fr: 'accueillir', en: 'to take in, to receive', vi: 'đón nhận, tiếp nhận', note: null } } },
        mcq('w52d04-r-q1', 'reading', 'culture', L('1. Since when have the calanques formed a national park?', '1. Các calanque trở thành vườn quốc gia từ năm nào?'), ['2012', '2022', '1979'], 0, L('« Depuis 2012 ».', '« Depuis 2012 ».')),
        mcq('w52d04-r-q2', 'reading', 'environment', L('2. What has been required in summer since 2022 to reach Sugiton by the most direct path?', '2. Từ năm 2022, vào mùa hè cần làm gì để đến Sugiton bằng đường ngắn nhất?'), ['to pay a high fee', 'to book, free of charge', 'to come with a guide'], 1, L('« il faut réserver gratuitement ».', '« il faut réserver gratuitement » (phải đặt chỗ miễn phí).'), { optionsVi: ['trả một khoản phí cao', 'đặt chỗ, miễn phí', 'đi cùng hướng dẫn viên'] }),
        mcq('w52d04-r-q3', 'reading', 'argument', L('3. The last paragraph…', '3. Đoạn cuối…'), ['gives two opposite opinions', 'gives the author’s final decision', 'describes the landscape'], 0, L('Certains… D’autres…: two positions — useful for your concession.', 'Certains… D’autres…: hai lập trường — hữu ích cho phần nhượng bộ.'), { optionsVi: ['đưa ra hai ý kiến trái ngược', 'đưa ra quyết định cuối cùng của tác giả', 'mô tả phong cảnh'] }),
      ],
    },
    {
      id: 'w52d04-produce', type: 'production', skill: 'writing', minutes: { 45: 12, 60: 16 }, outcomes: ['o-pe-blanc', 'o-autoeval-pe'],
      title: L('Mock written production', 'Bài thi thử viết'),
      steps: [
        { id: 'w52d04-w1', kind: 'write', skill: 'writing',
          prompt: L('Write your forum contribution: « Faut-il limiter le nombre de visiteurs dans les sites naturels les plus célèbres ? » — 250 words minimum, with an introduction, two or three arguments with examples, a concession and a conclusion. If you are short of time today, plan it fully and write at least the introduction and one argument; finish it later in one hour without help.', 'Viết bài đóng góp diễn đàn: « Có nên giới hạn số du khách ở các thắng cảnh thiên nhiên nổi tiếng nhất không? » — tối thiểu 250 từ, có mở bài, hai hoặc ba lý lẽ kèm ví dụ, một sự nhượng bộ và kết luận. Nếu hôm nay không đủ thời gian, hãy lập dàn ý đầy đủ và viết ít nhất phần mở bài và một lý lẽ; sau đó hoàn thành trong một tiếng mà không có trợ giúp.'),
          model: 'Force est de constater que les plus beaux sites naturels attirent chaque année davantage de visiteurs. Grâce aux réseaux sociaux, une crique ou une falaise peut devenir célèbre en quelques jours. Faut-il pour autant limiter le nombre de visiteurs ? Nous verrons d’une part pourquoi cette limite paraît nécessaire, d’autre part ses inconvénients, avant de proposer une solution.\nTout d’abord, la surfréquentation abîme les paysages. Dans les calanques de Marseille, par exemple, des milliers de promeneurs piétinaient certains jours d’été les sentiers de Sugiton, et la végétation disparaissait. De plus, un site envahi perd ce qui faisait son charme : le calme, le silence, le sentiment d’être loin de tout. Enfin, les habitants souffrent eux aussi des embouteillages et des déchets : dans certains villages, on ne trouve même plus de place pour se garer.\nCertes, limiter l’accès peut sembler injuste. La nature appartient à tout le monde, et un système de réservation risque d’exclure ceux qui ne sont pas habitués à internet. Il n’empêche que, sans règles, il n’y aura bientôt plus rien à protéger.\nÀ mon sens, la meilleure solution est une limite souple : une réservation gratuite, seulement pendant les périodes les plus chargées, et accompagnée d’explications sur la fragilité de l’écosystème. C’est le choix que fait le parc national des Calanques depuis 2022, et il semble fonctionner.\nEn somme, limiter les visiteurs, ce n’est pas fermer la nature : c’est permettre à nos enfants de la découvrir à leur tour. Reste à savoir si les autres sites célèbres auront le courage de suivre cet exemple.',
          hints: [{ re: "\\?", label: L('A question in the introduction.', 'Một câu hỏi ở mở bài.'), miss: L('State the problem as a question.', 'Nêu vấn đề dưới dạng câu hỏi.') },
            { re: "(?<![a-zà-ÿœ])(tout d[’']abord|d[’']abord|premièrement|en premier lieu|d[’']une part)", label: L('A first argument announced.', 'Lý lẽ thứ nhất đã được giới thiệu.'), miss: L('Start the development: Tout d’abord…', 'Bắt đầu thân bài: Tout d’abord…') },
            { re: "(?<![a-zà-ÿœ])(par exemple|prenons l[’']exemple|ainsi,|comme le montre|c[’']est le cas|notamment|tel est le cas)", label: L('An example.', 'Một ví dụ.'), miss: L('Give an example: par exemple…', 'Đưa ví dụ: par exemple…') },
            { re: "(?<![a-zà-ÿœ])(certes|il est vrai qu|bien qu|même si|je reconnais|bien sûr|on (peut|pourrait) objecter|il faut reconnaître|j[’']admets)", label: L('A concession.', 'Một sự nhượng bộ.'), miss: L('Concede: Certes…, mais…', 'Nhượng bộ: Certes…, mais…') },
            { re: "(?<![a-zà-ÿœ])(en somme|pour conclure|en conclusion|en définitive|finalement|pour finir|pour terminer|en résumé|bref)", label: L('A conclusion.', 'Một kết luận.'), miss: L('Conclude: En somme…', 'Kết luận: En somme…') }],
          checklist: [L('250 words or more (write the number at the end).', '250 từ trở lên (ghi số từ ở cuối).'), L('My opinion is clear.', 'Ý kiến của mình rõ ràng.'), L('Checked with the trap list (mood, si, agreement, elision, register).', 'Đã kiểm tra bằng bảng các cái bẫy (thức, câu si, hợp giống, lược âm, văn phong).')] },
      ],
    },
    {
      id: 'w52d04-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 6, 60: 9 }, outcomes: ['o-autoeval-pe'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        mcq('w52d04-c1', 'grammar', 'exams', L('Who can mark a DELF written production officially?', 'Ai có thể chấm chính thức bài viết DELF?'), ['this app', 'trained examiners at an exam session', 'any French speaker'], 1, L('This course gives checklists, never official marks.', 'Khóa học này đưa ra bảng kiểm, không bao giờ cho điểm chính thức.'), { optionsVi: ['ứng dụng này', 'giám khảo được đào tạo trong kỳ thi', 'bất kỳ người nói tiếng Pháp nào'] }),
        mcq('w52d04-c2', 'vocabulary', 'environment', L('« la surfréquentation » means…', '« la surfréquentation » nghĩa là…'), ['too many visitors', 'a lack of visitors', 'a free visit'], 0, L('Overcrowding.', 'Quá tải du khách.'), { optionsVi: ['quá nhiều du khách', 'thiếu du khách', 'một chuyến tham quan miễn phí'] }),
        mcq('w52d04-c3', 'grammar', 'si-clauses', L('Review (Monday): « Si on ne … rien, il n’y aurait plus rien à protéger. » (faire)', 'Ôn (thứ Hai): « Si on ne … rien, il n’y aurait plus rien à protéger. » (faire)'), ['ferait', 'faisait', 'fasse'], 1, L('si + imparfait, conditionnel.', 'si + imparfait, conditionnel.')),
        mcq('w52d04-c4', 'grammar', 'argument', L('Review (week 51): « Reste à savoir si… » is…', 'Ôn (tuần 51): « Reste à savoir si… » là…'), ['an opening at the end of a conclusion', 'an accroche', 'a closing formula of a letter'], 0, L('The ouverture.', 'Phần mở rộng.'), { optionsVi: ['câu mở rộng cuối phần kết luận', 'một câu dẫn', 'một công thức kết thư'] }),
      ],
    },
  ],
};

day.provenance.created = '2026-12-02';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-12-02', by: 'Claude (AI acting as French teacher) + automated QA', notes: "Day 4: a mock written production (forum contribution, at least 250 words in one hour) with a self-assessment checklist based on the criteria named in the manual — not a mark. Culture: the Parc national des Calanques (2012) and the free summer reservation for Sugiton since 2022. Review: the model was under 250 words at drafting (extended to 259); « chaque jour d’été » → « certains jours d’été » (matches the reading); « depuis + présent »; the outcome now says « at least 250 words »; three untaught words annotated (sentier, atteinte, accueillir); hints accept more conclusions, examples and concessions; the order item in French." };

module.exports = day;
