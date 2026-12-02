// Week 52 · Day 3 — DELF B2 preparation, final week: a mock reading test — two practice texts, questions in the order of the text, multiple choice and short written answers, one hour shared between the exercises (the course gives 20–27 minutes here). Self-scoring of correct answers only. Story: Wednesday 20 October, evening class. Culture: Notre-Dame de Paris — the fire of 15 April 2019, the fall of the spire designed by Viollet-le-Duc, the choice to rebuild it identically, the reopening in December 2024; the viaduct of Millau (opened in 2004; architect Norman Foster, engineer Michel Virlogeux), a modern work that became a landmark. DELF facts: docs/DELF_B2_FACTS.md. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-a-lidentique', fr: 'à l’identique', pos: 'expression', ipa: 'a li.dɑ̃.tik', en: 'identically, exactly as it was', vi: 'y như cũ',
    ex: { fr: 'La flèche a été reconstruite à l’identique.', en: 'The spire was rebuilt exactly as it was.', vi: 'Ngọn tháp nhọn được xây lại y như cũ.' }, note: null },
  { id: 'v-viaduc', fr: 'viaduc', pos: 'noun', gender: 'm', article: 'le', plural: 'viaducs', ipa: 'vja.dyk', en: 'viaduct', vi: 'cầu cạn',
    ex: { fr: 'Le viaduc de Millau traverse la vallée du Tarn.', en: 'The Millau viaduct crosses the Tarn valley.', vi: 'Cầu cạn Millau bắc qua thung lũng sông Tarn.' }, note: null },
  { id: 'v-rouvrir', fr: 'rouvrir', pos: 'verb', ipa: 'ʁu.vʁiʁ', en: 'to reopen', vi: 'mở cửa lại',
    ex: { fr: 'La cathédrale a rouvert en décembre 2024.', en: 'The cathedral reopened in December 2024.', vi: 'Nhà thờ đã mở cửa lại vào tháng mười hai năm 2024.' }, note: L('Like ouvrir: past participle rouvert; la réouverture = the reopening.', 'Chia như ouvrir: phân từ quá khứ rouvert; la réouverture = sự mở cửa lại.') },
];

const day = {
  ...meta(52, 3, 'b2', L('Mock reading test — Notre-Dame and Millau', 'Thi thử phần đọc — Notre-Dame và Millau')),
  prerequisites: ['fr-delf-b2-w52-d02'],
  outcomes: [
    { id: 'o-ce-blanc', ...L('Take a mock reading test against the clock and count your correct answers.', 'Làm bài thi thử phần đọc có tính giờ và đếm số câu đúng.') },
    { id: 'o-comparer', ...L('Compare two texts that defend opposite choices (rebuilding the old, building the new).', 'So sánh hai văn bản bảo vệ hai lựa chọn trái ngược (xây lại cái cũ, xây mới).') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w52d03-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 5, 60: 7 }, outcomes: ['o-ce-blanc'],
      title: L('New words: rebuilding and building', 'Từ mới: xây lại và xây mới'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w52d03-v-match', 'vocabulary', 'culture', L('Match each word with its meaning.', 'Nối mỗi từ với nghĩa của nó.'),
          [['à l’identique', L('exactly as it was', 'y như cũ')], ['le viaduc', L('viaduct', 'cầu cạn')], ['l’ingénieur', L('engineer (review)', 'kỹ sư (ôn)')], ['rouvrir', L('to reopen', 'mở cửa lại')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
      ],
    },
    {
      id: 'w52d03-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 8, 60: 10 }, outcomes: ['o-ce-blanc'],
      title: L('The reader’s method, one last time', 'Phương pháp đọc, lần cuối'),
      grammarTopic: { id: 'g-ce-methode', level: 'b2', title: L('The reader’s method for the mock test: share your time, questions first, underline, short precise answers (a date, a name, a nominal group), stance and tone (prises de position, ton)', 'Phương pháp đọc cho bài thi thử: chia thời gian, đọc câu hỏi trước, gạch dưới, trả lời ngắn và chính xác (ngày, tên, cụm danh từ), lập trường và giọng điệu') },
      steps: [
        info('w52d03-g-i1', L('From the candidate manual', 'Từ sổ tay thí sinh'), [
          { t: 'p', text: L('« Je partage équitablement mon temps entre les exercices. » « Pour chaque exercice, je lis d’abord les questions, puis le texte. » « Les questions sont dans l’ordre des documents. » « Je repère aussi les prises de position et le ton employé dans chaque texte. » Today: about ten minutes for each text.', '« Je partage équitablement mon temps entre les exercices. » (chia đều thời gian) « Pour chaque exercice, je lis d’abord les questions, puis le texte. » (đọc câu hỏi trước) « Les questions sont dans l’ordre des documents. » (câu hỏi theo thứ tự) « Je repère aussi les prises de position et le ton employé dans chaque texte. » (nhận ra lập trường và giọng điệu) Hôm nay: khoảng mười phút cho mỗi văn bản.') },
        ]),
        mcq('w52d03-g-e1', 'grammar', 'exams', L('A question asks « En quelle année la cathédrale a-t-elle rouvert ? ». The best answer is…', 'Câu hỏi: « En quelle année la cathédrale a-t-elle rouvert ? ». Câu trả lời tốt nhất là…'), ['« En 2024. »', '« La cathédrale, après des années de travaux et beaucoup de discussions… »', '« Je pense que c’est récent. »'], 0, L('Short and precise (week 49).', 'Ngắn và chính xác (tuần 49).')),
        mcq('w52d03-g-e2', 'grammar', 'critical-reading', L('« Fallait-il vraiment tout reconstruire à l’identique ? On peut en douter. » — the author…', '« Fallait-il vraiment tout reconstruire à l’identique ? On peut en douter. » — tác giả…'), ['doubts the choice', 'gives a date', 'agrees totally'], 0, L('Here the question and « On peut en douter » show doubt. Careful: an author may also ask a question and then answer it (Text 1: « Je le crois. »). Read what follows.', 'Ở đây câu hỏi và « On peut en douter » cho thấy sự nghi ngờ. Chú ý: tác giả cũng có thể đặt câu hỏi rồi tự trả lời (văn bản 1: « Je le crois. »). Hãy đọc phần tiếp theo.'), { optionsVi: ['nghi ngờ lựa chọn đó', 'đưa ra một ngày', 'hoàn toàn đồng ý'] }),
        text('w52d03-g-e3', 'grammar', 'nominalisation', L('Nominalise for a short answer: « rouvrir la cathédrale » → « la ___ de la cathédrale »', 'Danh từ hóa để trả lời ngắn: « rouvrir la cathédrale » → « la ___ de la cathédrale »'), ['réouverture'], L('rouvrir → la réouverture.', 'rouvrir → la réouverture.'), { frame: 'la ___ de la cathédrale' }),
      ],
    },
    {
      id: 'w52d03-read', type: 'reading', skill: 'reading', minutes: { 45: 20, 60: 27 }, outcomes: ['o-ce-blanc', 'o-comparer'],
      title: L('Mock reading test: two texts, eight questions', 'Thi thử đọc: hai văn bản, tám câu hỏi'),
      steps: [
        info('w52d03-r-i1', L('Instructions', 'Hướng dẫn'), [
          { t: 'p', text: L('Wednesday 20 October, salle 12. « Pour répondre aux questions, cochez la bonne réponse ou écrivez l’information demandée. » Read the questions first. Practice texts written for this course, not official papers.', 'Thứ tư, ngày 20 tháng mười, phòng 12. « Pour répondre aux questions, cochez la bonne réponse ou écrivez l’information demandée. » (đánh dấu câu đúng hoặc viết thông tin được hỏi) Hãy đọc câu hỏi trước. Văn bản luyện tập viết cho khóa học này, không phải đề thi chính thức.') },
        ]),
        { id: 'w52d03-r-text1', kind: 'reading', heading: L('Text 1 — « Notre-Dame : le choix de la fidélité »', 'Văn bản 1 — « Notre-Dame: lựa chọn trung thành với cái cũ »'), words: 95, origin: 'original',
          intro: L('An opinion column.', 'Một bài bình luận.'),
          paras: [
            'Le 15 avril 2019, le monde entier a vu brûler Notre-Dame de Paris. Le soir même, la flèche dessinée au XIXe siècle par Viollet-le-Duc {{s’est effondrée|a-effondrer}}.',
            'Après de longs débats, on a choisi de la reconstruire à l’identique. Certains rêvaient d’une flèche moderne, en verre ou en acier. Fallait-il vraiment refaire le passé ?',
            'Je le crois. Une cathédrale n’est pas un musée de l’architecture d’aujourd’hui : c’est une mémoire. En décembre 2024, quand elle a rouvert, des milliers de Parisiens ont retrouvé leur Notre-Dame. Visiblement, c’est ce qu’ils attendaient.'],
          annotations: {
            'a-effondrer': { fr: 's’effondrer', en: 'to collapse', vi: 'sụp đổ', note: null } } },
        mcq('w52d03-r-q1', 'reading', 'culture', L('1. What happened on 15 April 2019?', '1. Điều gì xảy ra ngày 15 tháng tư năm 2019?'), ['Notre-Dame reopened', 'the spire was finished', 'a fire at Notre-Dame; the spire fell'], 2, L('Paragraph 1.', 'Đoạn 1.'), { optionsVi: ['Notre-Dame mở cửa lại', 'ngọn tháp nhọn được hoàn thành', 'một vụ cháy ở Notre-Dame; ngọn tháp nhọn sụp đổ'] }),
        text('w52d03-r-q2', 'reading', 'culture', L('2. Who designed the spire that fell? (a name)', '2. Ai đã thiết kế ngọn tháp nhọn bị sụp? (một cái tên)'), ['Viollet-le-Duc', 'viollet-le-duc', 'Viollet le Duc', 'Eugène Viollet-le-Duc'], L('« la flèche dessinée au XIXe siècle par Viollet-le-Duc » (week 50: Carcassonne).', '« la flèche dessinée au XIXe siècle par Viollet-le-Duc » (tuần 50: Carcassonne).'), { frame: '___' }),
        mcq('w52d03-r-q3', 'reading', 'argument', L('3. The author’s position is…', '3. Lập trường của tác giả là…'), ['for a modern spire', 'for rebuilding identically: a cathedral is a memory', 'neutral'], 1, L('« Je le crois. Une cathédrale… c’est une mémoire. »', '« Je le crois. Une cathédrale… c’est une mémoire. »'), { optionsVi: ['ủng hộ ngọn tháp hiện đại', 'ủng hộ xây lại y như cũ: nhà thờ là ký ức', 'trung lập'] }),
        text('w52d03-r-q4', 'reading', 'culture', L('4. When did the cathedral reopen? (month and year, or the year)', '4. Nhà thờ mở cửa lại khi nào? (tháng và năm, hoặc năm)'), ['décembre 2024', 'en décembre 2024', '2024', 'en 2024'], L('Paragraph 3.', 'Đoạn 3.'), { frame: '___' }),
        { id: 'w52d03-r-text2', kind: 'reading', heading: L('Text 2 — « Millau : oser le neuf »', 'Văn bản 2 — « Millau: dám làm cái mới »'), words: 84, origin: 'original',
          intro: L('An article from a travel magazine.', 'Một bài báo từ tạp chí du lịch.'),
          paras: [
            'Inauguré en 2004, le viaduc de Millau traverse la vallée du Tarn, dans l’Aveyron. Il a été conçu par l’ingénieur Michel Virlogeux et l’architecte Norman Foster.',
            'Au début, beaucoup d’habitants s’inquiétaient : un {{ouvrage|a-ouvrage}} aussi haut allait-il {{défigurer|a-defigurer}} le paysage ? Aujourd’hui, les visiteurs viennent l’admirer, et le viaduc figure sur les cartes postales.',
            'Le patrimoine de demain se construit aujourd’hui. Si nos ancêtres n’avaient construit que des copies, nous n’aurions ni cathédrales gothiques ni ponts audacieux.'],
          annotations: {
            'a-ouvrage': { fr: 'un ouvrage (d’art)', en: 'a large structure (bridge, viaduct)', vi: 'công trình (cầu, cầu cạn)', note: null },
            'a-defigurer': { fr: 'défigurer', en: 'to disfigure, to spoil', vi: 'làm biến dạng, làm xấu đi', note: null } } },
        mcq('w52d03-r-q5', 'reading', 'culture', L('5. Who designed the viaduct of Millau?', '5. Ai thiết kế cầu cạn Millau?'), ['Viollet-le-Duc', 'the engineer Michel Virlogeux and the architect Norman Foster', 'Auguste Perret'], 1, L('Paragraph 1.', 'Đoạn 1.'), { optionsVi: ['Viollet-le-Duc', 'kỹ sư Michel Virlogeux và kiến trúc sư Norman Foster', 'Auguste Perret'] }),
        mcq('w52d03-r-q6', 'reading', 'critical-reading', L('6. What did many residents fear at first?', '6. Lúc đầu nhiều cư dân lo sợ điều gì?'), ['that the viaduct would spoil the landscape', 'that it would be too short', 'that nobody would use it'], 0, L('« défigurer le paysage ».', '« défigurer le paysage » (làm xấu cảnh quan).'), { optionsVi: ['rằng cầu cạn sẽ làm xấu cảnh quan', 'rằng nó sẽ quá ngắn', 'rằng không ai dùng nó'] }),
        mcq('w52d03-r-q7', 'reading', 'si-clauses', L('7. « Si nos ancêtres n’avaient construit que des copies, nous n’aurions ni cathédrales… » — this sentence…', '7. « Si nos ancêtres n’avaient construit que des copies, nous n’aurions ni cathédrales… » — câu này…'), ['imagines an unreal past to defend new buildings', 'describes a real event', 'gives a date'], 0, L('si + plus-que-parfait, conditionnel présent: an unreal past with a present consequence.', 'si + plus-que-parfait, conditionnel présent: quá khứ không có thật với hệ quả ở hiện tại.'), { optionsVi: ['tưởng tượng một quá khứ không có thật để bảo vệ công trình mới', 'mô tả một sự kiện có thật', 'đưa ra một ngày'] }),
        mcq('w52d03-r-q8', 'reading', 'argument', L('8. Compared with Text 1, Text 2…', '8. So với văn bản 1, văn bản 2…'), ['defends the same choice', 'defends daring new buildings rather than copies', 'has no opinion'], 1, L('Two opposite stances: memory (text 1) and daring (text 2).', 'Hai lập trường đối lập: ký ức (văn bản 1) và sự táo bạo (văn bản 2).'), { optionsVi: ['bảo vệ cùng lựa chọn', 'bảo vệ những công trình mới táo bạo hơn là bản sao', 'không có ý kiến'] }),
        info('w52d03-r-i2', L('Count your answers', 'Đếm câu trả lời của bạn'), [
          { t: 'p', text: L('Count your correct answers out of 8. Note how long you took. This is practice information for you, not a DELF score and not a prediction.', 'Đếm số câu đúng trên 8. Ghi lại thời gian bạn đã dùng. Đây là thông tin luyện tập cho bạn, không phải điểm DELF và không phải dự đoán.') },
        ]),
      ],
    },
    {
      id: 'w52d03-produce', type: 'production', skill: 'writing', minutes: { 45: 7, 60: 9 }, outcomes: ['o-comparer'],
      title: L('Writing: compare the two texts', 'Viết: so sánh hai văn bản'),
      steps: [
        { id: 'w52d03-w1', kind: 'write', skill: 'writing',
          prompt: L('In 40–60 words, compare the two positions (alors que / tandis que / en revanche) and say which one convinces you more, with one reason.', 'Trong 40–60 từ, so sánh hai lập trường (alors que / tandis que / en revanche) và nói lập trường nào thuyết phục bạn hơn, với một lý do.'),
          model: 'Le premier auteur défend la reconstruction de Notre-Dame à l’identique, car une cathédrale est une mémoire, alors que le second invite à oser des ouvrages modernes comme le viaduc de Millau. Pour ma part, je suis plus convaincu par le premier texte : un monument blessé doit d’abord retrouver son visage.',
          hints: [{ re: "(?<![a-zà-ÿœ])(alors que|tandis que|en revanche|au contraire|contrairement)", label: L('A contrast.', 'Một sự đối lập.'), miss: L('Contrast the texts: alors que / en revanche…', 'Đối lập hai văn bản: alors que / en revanche…') },
            { re: "(?<![a-zà-ÿœ])(pour ma part|à mon sens|selon moi|je pense|je trouve|je suis (plus )?convaincu|il me semble|personnellement|je préfère|me convainc|me paraît)", label: L('Your opinion.', 'Ý kiến của bạn.'), miss: L('Give your opinion: pour ma part…', 'Nêu ý kiến: pour ma part…') },
            { re: "(?<![a-zà-ÿœ])(car|parce qu|puisqu|en effet)", label: L('A reason.', 'Một lý do.'), miss: L('Justify: car… / parce que…', 'Giải thích: car… / parce que…') }],
          checklist: [L('Both texts named.', 'Nêu cả hai văn bản.'), L('A contrast connector.', 'Một từ nối đối lập.'), L('40–60 words.', '40–60 từ.')] },
      ],
    },
    {
      id: 'w52d03-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 5, 60: 7 }, outcomes: ['o-ce-blanc'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        mcq('w52d03-c1', 'grammar', 'exams', L('The DELF B2 reading test lasts…', 'Phần thi đọc DELF B2 kéo dài…'), ['30 minutes', '1 hour', '2 hours'], 1, L('1 heure (FEI).', '1 tiếng (FEI).'), { optionsVi: ['30 phút', '1 tiếng', '2 tiếng'] }),
        mcq('w52d03-c2', 'vocabulary', 'culture', L('After the fire of 2019, the spire of Notre-Dame was…', 'Sau vụ cháy năm 2019, ngọn tháp nhọn của Notre-Dame được…'), ['replaced by a glass spire', 'rebuilt identically', 'never rebuilt'], 1, L('à l’identique.', 'y như cũ.'), { optionsVi: ['thay bằng một ngọn tháp kính', 'xây lại y như cũ', 'không bao giờ được xây lại'] }),
        mcq('w52d03-c3', 'grammar', 'passive', L('Review (Tuesday): « Le viaduc a été conçu par Michel Virlogeux. » The agent is introduced by…', 'Ôn (thứ Ba): « Le viaduc a été conçu par Michel Virlogeux. » Tác nhân được giới thiệu bằng…'), ['par', 'de', 'a été'], 0, L('Passive + par + agent.', 'Bị động + par + tác nhân.')),
        mcq('w52d03-c4', 'grammar', 'participles', L('Review (Monday): « La cathédrale que nous avons … était magnifique. » (visiter)', 'Ôn (thứ Hai): « La cathédrale que nous avons … était magnifique. » (visiter)'), ['visité', 'visitée', 'visités'], 1, L('que = la cathédrale (f.), before avoir.', 'que = la cathédrale (giống cái), đứng trước avoir.')),
      ],
    },
  ],
};

day.provenance.created = '2026-12-02';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-12-02', by: 'Claude (AI acting as French teacher) + automated QA', notes: "Day 3: a mock reading test, two texts with opposite stances. Culture: Notre-Dame (the fire of 15 April 2019, Viollet-le-Duc’s spire, rebuilt identically, reopened December 2024); the Millau viaduct (2004, Virlogeux and Foster). Review: **a tone item taught « a rhetorical question signals doubt » while Text 1 answers its own question** — the item now includes « On peut en douter » and warns to read what follows; two answer-carrying words annotated (s’effondrer, ouvrage); more opinion phrases accepted; a Vietnamese prompt kept in French; a duplicate word removed; reading lengths corrected." };

module.exports = day;
