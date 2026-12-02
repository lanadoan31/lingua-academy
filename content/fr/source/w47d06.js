// Week 47 · Day 6 — Review and weekly check: persuasion in five tools — concession and refutation (avoir beau, loin de, on pourrait objecter que… ; or…), rhetorical devices, the language of advertising, the argumentative essay, answering objections. Listening (Saturday 18 September, 10 h: the class's visit of Lyon's hôtel de ville for the Journées européennes du patrimoine — a seventeenth-century building, a façade rebuilt after the fire of 1674 to plans by Jules Hardouin-Mansart), reading (the Petit Journal on the council vote, and a reader's letter), writing and speaking checks, 10-item self-check. No new words. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const day = {
  ...meta(47, 6, 'b2', L('Review: the art of persuading', 'Ôn tập: nghệ thuật thuyết phục')),
  prerequisites: ['fr-b2-w47-d05'],
  outcomes: [
    { id: 'o-w47-grammar', ...L('Use the week’s tools: avoir beau, loin de, objection + or, rhetorical devices, the plan of an essay, answers to objections.', 'Dùng công cụ của tuần: avoir beau, loin de, phản bác + or, biện pháp tu từ, dàn ý bài luận, cách trả lời ý kiến phản đối.') },
    { id: 'o-w47-skills', ...L('Recognise persuasion in what you hear and read, and persuade in writing and speech.', 'Nhận ra sự thuyết phục trong điều bạn nghe và đọc, và thuyết phục bằng bài viết và lời nói.') },
  ],
  vocabulary: [],
  activities: [
    {
      id: 'w47d06-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 10, 60: 13 }, outcomes: ['o-w47-grammar'],
      title: L('The week in one table, and mixed review', 'Cả tuần trong một bảng, và ôn tập tổng hợp'),
      grammarTopic: { id: 'g-w47-review', level: 'b2', title: L('Week 47 summary: concession and refutation, rhetoric, advertising, the essay, objections', 'Tổng kết tuần 47: nhượng bộ và bác bỏ, tu từ, quảng cáo, bài luận, ý kiến phản đối') },
      steps: [
        info('w47d06-g-i1', L('Persuading: five tools', 'Thuyết phục: năm công cụ'), [
          { t: 'table', head: [L('Day', 'Ngày'), L('Tool', 'Công cụ'), L('Example', 'Ví dụ')], rows: [
            [L('Monday', 'Thứ Hai'), L('concede and refute', 'nhượng bộ và bác bỏ'), 'Ils ont beau protester, … · Loin d’être inutile, … · On pourrait objecter que… ; or…'],
            [L('Tuesday', 'Thứ Ba'), L('rhetoric', 'tu từ'), 'Demain, grâce à vous… · Qui peut être contre ? · Liberté, Égalité, Fraternité'],
            [L('Wednesday', 'Thứ Tư'), L('advertising', 'quảng cáo'), 'Venez ! · le meilleur… · Dubo… Dubon… Dubonnet'],
            [L('Thursday', 'Thứ Năm'), L('the essay', 'bài luận'), 'On peut se demander si… · Dans un premier temps… · En définitive… Reste à savoir si…'],
            [L('Friday', 'Thứ Sáu'), L('objections', 'ý kiến phản đối'), 'Je comprends votre inquiétude. · Vous craignez que + subjonctif. · Permettez-moi de vous rassurer.']] },
          { t: 'p', text: L('The week’s lesson: the best persuaders listen first. Conceding a true point makes the rest of your argument more credible.', 'Bài học của tuần: người thuyết phục giỏi nhất là người lắng nghe trước. Nhượng bộ một điểm đúng làm cho phần còn lại của lập luận đáng tin hơn.') },
        ]),
        mcq('w47d06-g-e1', 'grammar', 'argument', L('« Elles … beau insister, le guide refuse. »', '« Elles … beau insister, le guide refuse. »'), ['sont', 'ont', 'font'], 1, L('avoir beau + infinitive.', 'avoir beau + nguyên mẫu.')),
        mcq('w47d06-g-e2', 'grammar', 'argument', L('« … d’être ennuyeuse, la visite a passionné tout le monde. » (ennuyeux = boring; passionner = to fascinate)', '« … d’être ennuyeuse, la visite a passionné tout le monde. » (ennuyeux = nhàm chán; passionner = làm say mê)'), ['Bien', 'Malgré', 'Loin'], 2, L('loin d’être = far from being.', 'loin d’être = còn lâu mới.')),
        mcq('w47d06-g-e3', 'grammar', 'argument', L('« Peut-on aimer Lyon sans aimer son histoire ? » is…', '« Peut-on aimer Lyon sans aimer son histoire ? » là…'), ['a real question to the guide', 'a rhetorical question', 'a slogan'], 1, L('The answer is obvious: no.', 'Câu trả lời đã rõ: không.'), { optionsVi: ['một câu hỏi thật dành cho hướng dẫn viên', 'một câu hỏi tu từ', 'một khẩu hiệu'] }),
        mcq('w47d06-g-e4', 'grammar', 'argument', L('Which problématique is correct?', 'Vấn đề đặt ra nào đúng?'), ['On peut se demander que les monuments sont gratuits.', 'On peut se demander si les monuments doivent-ils être gratuits ?', 'On peut se demander si les monuments doivent être gratuits.'], 2, L('Indirect question: si + normal word order.', 'Câu hỏi gián tiếp: si + trật tự từ bình thường.')),
        mcq('w47d06-g-e5', 'grammar', 'subjonctif', L('« Vous craignez que la visite … trop longue. »', '« Vous craignez que la visite … trop longue. »'), ['est', 'soit', 'sera'], 1, L('craindre que + subjunctive.', 'craindre que + subjonctif.')),
        text('w47d06-g-e6', 'grammar', 'imperative', L('Imperative (vous) of voter: « ___ pour la fontaine ! »', 'Mệnh lệnh (vous) của voter: « ___ pour la fontaine ! »'), ['Votez', 'votez'], L('voter → votez.', 'voter → votez.'), { frame: '___ pour la fontaine !' }),
      ],
    },
    {
      id: 'w47d06-listen', type: 'listening', skill: 'listening', minutes: { 45: 9, 60: 12 }, outcomes: ['o-w47-skills'],
      title: L('Listening: inside the hôtel de ville', 'Nghe: bên trong tòa thị chính'),
      steps: [
        { id: 'w47d06-l-d1', kind: 'dialogue', heading: L('« Bienvenue à l’hôtel de ville »', '« Chào mừng đến tòa thị chính »'), context: L('Saturday 18 September, 10 h, Journées européennes du patrimoine. The group of nine met at 9 h 50 on the place des Terreaux, with small bags only. A guide (vous) welcomes them. Linh, Mme Dubois, Minh, Mei, Yuki, Bastien and Hugo speak.', 'Thứ bảy, ngày 18 tháng chín, 10 giờ, Ngày Di sản châu Âu. Nhóm chín người gặp nhau lúc 9 giờ 50 ở quảng trường Terreaux, chỉ mang túi nhỏ. Một hướng dẫn viên (xưng vous) chào đón họ. Linh, cô Dubois, Minh, Mei, Yuki, Bastien và Hugo lên tiếng.'), lines: [
          { sp: 'Le guide', fr: 'Bonjour à tous, et bienvenue ! Ce bâtiment a été construit au XVIIe siècle. Après un incendie en 1674, la façade a été refaite au début du siècle suivant, sur des plans de Jules Hardouin-Mansart — l’un des architectes de Versailles.', en: 'Hello everyone, and welcome! This building was built in the seventeenth century. After a fire in 1674, the façade was rebuilt at the beginning of the next century, to plans by Jules Hardouin-Mansart — one of the architects of Versailles.', vi: 'Xin chào mọi người, và chào mừng! Tòa nhà này được xây dựng vào thế kỷ XVII. Sau một trận hỏa hoạn năm 1674, mặt tiền được xây lại vào đầu thế kỷ sau, theo bản vẽ của Jules Hardouin-Mansart — một trong những kiến trúc sư của Versailles.' },
          { sp: 'Bastien', fr: 'Celui de la galerie des Glaces ?', en: 'The one who did the Hall of Mirrors?', vi: 'Người đã làm Phòng Gương ạ?' },
          { sp: 'Le guide', fr: 'Exactement. Vous êtes architecte ?', en: 'Exactly. Are you an architect?', vi: 'Chính xác. Anh là kiến trúc sư à?' },
          { sp: 'Bastien', fr: 'Presque ! Étudiant.', en: 'Almost! A student.', vi: 'Gần như vậy ạ! Sinh viên thôi.' },
          { sp: 'Mei', fr: 'Pourquoi ces salons sont-ils si rarement ouverts au public ?', en: 'Why are these rooms so rarely open to the public?', vi: 'Vì sao các phòng khánh tiết này hiếm khi mở cửa cho công chúng ạ?' },
          { sp: 'Le guide', fr: 'Je comprends votre question. On pourrait objecter qu’un si beau lieu devrait être ouvert tous les jours ; or, c’est un lieu de travail : le conseil municipal se réunit ici. Nous avons beau aimer recevoir le public, nous ne pouvons ouvrir que pour des visites guidées et les Journées du patrimoine !', en: 'I understand your question. One could object that such a beautiful place should be open every day; but it is a workplace: the city council meets here. However much we love welcoming the public, we can only open for guided tours and the Heritage Days!', vi: 'Tôi hiểu câu hỏi của chị. Người ta có thể phản bác rằng một nơi đẹp như thế nên mở cửa mỗi ngày; thế nhưng đây là nơi làm việc: hội đồng thành phố họp ở đây. Dù chúng tôi rất thích đón công chúng, chúng tôi chỉ có thể mở cửa cho các chuyến tham quan có hướng dẫn và Ngày Di sản!' },
          { sp: 'Mme Dubois', fr: 'Vous avez entendu ? « On pourrait objecter que… ; or… », et même « avoir beau » : notre guide a révisé la leçon de lundi !', en: 'Did you hear? “One could object that…; but…”, and even “avoir beau”: our guide has revised Monday’s lesson!', vi: 'Các em nghe thấy không? « On pourrait objecter que… ; or… », và cả « avoir beau »: hướng dẫn viên của chúng ta đã ôn bài hôm thứ Hai đấy!' },
          { sp: 'Hugo', fr: 'Et en sortant, on passe voir la fontaine Bartholdi. Ce soir, je fais un article sur mon blog : « Lyon, ville de fontaines » !', en: 'And on the way out, we’ll go and see the Bartholdi fountain. Tonight I’m writing a post on my blog: “Lyon, city of fountains”!', vi: 'Và khi ra về, chúng ta ghé xem đài phun nước Bartholdi. Tối nay mình sẽ viết bài trên blog: « Lyon, thành phố của những đài nước »!' }],
          glossary: [['un incendie', L('a (large) fire', 'một trận hỏa hoạn')], ['la galerie des Glaces', L('the Hall of Mirrors at Versailles', 'Phòng Gương ở Versailles')], ['le conseil municipal', L('the city council', 'hội đồng thành phố')]] },
        mcq('w47d06-l-q1', 'listening', 'culture', L('What happened to the hôtel de ville in 1674?', 'Điều gì xảy ra với tòa thị chính năm 1674?'), ['It became a museum', 'It was built', 'A fire; the façade was later rebuilt to Hardouin-Mansart’s plans'], 2, L('Built in the seventeenth century; a fire in 1674; a new façade in the early eighteenth century.', 'Xây vào thế kỷ XVII; hỏa hoạn năm 1674; mặt tiền mới vào đầu thế kỷ XVIII.'), { optionsVi: ['Nó trở thành bảo tàng', 'Nó được xây dựng', 'Một trận hỏa hoạn; mặt tiền sau đó được xây lại theo bản vẽ của Hardouin-Mansart'] }),
        mcq('w47d06-l-q2', 'listening', 'argument', L('How does the guide answer Mei’s question?', 'Hướng dẫn viên trả lời câu hỏi của Mei thế nào?'), ['He refuses to answer', 'He acknowledges it, states an objection, then refutes it with a fact (or…)', 'He agrees that it should be open every day'], 1, L('« Je comprends… On pourrait objecter que… ; or, c’est un lieu de travail. »', '« Je comprends… On pourrait objecter que… ; or, c’est un lieu de travail. » (tôi hiểu… người ta có thể phản bác rằng… ; thế nhưng đây là nơi làm việc).'), { optionsVi: ['Anh từ chối trả lời', 'Anh ghi nhận câu hỏi, nêu một lời phản bác, rồi bác bỏ bằng một sự kiện (or…)', 'Anh đồng ý rằng nơi này nên mở cửa mỗi ngày'] }),
        mcq('w47d06-l-q3', 'listening', 'culture', L('Who meets in the hôtel de ville?', 'Ai họp ở tòa thị chính?'), ['The National Assembly', 'The neighbourhood council of the Croix-Rousse', 'The city council'], 2, L('le conseil municipal.', 'le conseil municipal (hội đồng thành phố).'), { optionsVi: ['Quốc hội', 'Hội đồng khu phố Croix-Rousse', 'Hội đồng thành phố'] }),
        mcq('w47d06-l-q4', 'listening', 'media', L('Hugo’s blog title « Lyon, ville de fontaines » is…', 'Tiêu đề blog của Hugo « Lyon, ville de fontaines » là…'), ['a rhetorical question', 'a nominal slogan', 'an imperative'], 1, L('No verb (Wednesday).', 'Không có động từ (thứ Tư).'), { optionsVi: ['một câu hỏi tu từ', 'một khẩu hiệu danh từ', 'một câu mệnh lệnh'] }),
        dictation('w47d06-l-dict1', 'On pourrait objecter qu’un si beau lieu devrait être ouvert tous les jours.', L('objecter que → qu’ before un.', 'objecter que → qu’ trước un.')),
      ],
    },
    {
      id: 'w47d06-read', type: 'reading', skill: 'reading', minutes: { 45: 8, 60: 10 }, outcomes: ['o-w47-skills'],
      title: L('Reading: the vote in the Petit Journal', 'Đọc: cuộc bỏ phiếu trên Petit Journal'),
      steps: [
        { id: 'w47d06-r-text1', kind: 'reading', heading: L('Le Petit Journal de la Croix-Rousse — « La place aura sa fontaine »', 'Le Petit Journal de la Croix-Rousse — « Quảng trường sẽ có đài nước »'), words: 109, origin: 'original',
          intro: L('Saturday 18 September: a short news item, then a reader’s letter on the same page.', 'Thứ bảy, ngày 18 tháng chín: một mẩu tin ngắn, rồi một lá thư bạn đọc trên cùng trang.'),
          paras: [
            'Vendredi soir, le conseil de quartier a adopté à l’unanimité le projet d’une fontaine et de bancs à l’ombre sur la place du marché. Les arbres seront étudiés l’an prochain. Si la mairie donne son accord, les travaux devraient commencer avant l’hiver.',
            'Courrier des lecteurs — « J’étais contre. J’habite en face et je craignais le bruit. Certes, je reste un peu inquiète ; mais le jeune homme qui a présenté le projet m’a écoutée, a répondu à chaque question et a déplacé les bancs. Loin d’être un caprice, cette fontaine sera utile à tous. Alors, finalement, j’ai voté pour. » — Mme Fabre'],
          annotations: {} },
        mcq('w47d06-r-q1', 'reading', 'critical-reading', L('« Les travaux devraient commencer avant l’hiver. » The conditionnel here shows…', '« Les travaux devraient commencer avant l’hiver. » Conditionnel ở đây cho thấy…'), ['an order', 'a reproach', 'a forecast that is not certain'], 2, L('devoir in the conditionnel = it is expected, not sure.', 'devoir ở conditionnel = được dự kiến, chưa chắc chắn.'), { optionsVi: ['một mệnh lệnh', 'một lời trách', 'một dự kiến chưa chắc chắn'] }),
        mcq('w47d06-r-q2', 'reading', 'argument', L('Why did Mme Fabre change her vote?', 'Vì sao bà Fabre đổi phiếu?'), ['She was paid', 'Minh listened, answered every question and moved the benches', 'She moved house'], 1, L('Listening first persuades — the lesson of Friday.', 'Lắng nghe trước sẽ thuyết phục — bài học hôm thứ Sáu.'), { optionsVi: ['Bà được trả tiền', 'Minh đã lắng nghe, trả lời mọi câu hỏi và dời các ghế băng', 'Bà chuyển nhà'] }),
        mcq('w47d06-r-q3', 'reading', 'argument', L('« Certes, je reste un peu inquiète ; mais… » is…', '« Certes, je reste un peu inquiète ; mais… » là…'), ['a rumour', 'a slogan', 'a concession'], 2, L('certes… mais.', 'certes… mais.'), { optionsVi: ['một tin đồn', 'một khẩu hiệu', 'một sự nhượng bộ'] }),
        mcq('w47d06-r-q4', 'reading', 'argument', L('« Loin d’être un caprice, cette fontaine sera utile à tous. » means…', '« Loin d’être un caprice, cette fontaine sera utile à tous. » nghĩa là…'), ['It is not a whim at all: it will be useful to everyone', 'It is a whim', 'It is far away'], 0, L('loin d’être = the opposite is true.', 'loin d’être = điều ngược lại mới đúng.'), { optionsVi: ['Nó hoàn toàn không phải ý thích nhất thời: nó sẽ có ích cho mọi người', 'Nó là một ý thích nhất thời', 'Nó ở rất xa'] }),
      ],
    },
    {
      id: 'w47d06-produce', type: 'production', skill: 'writing', minutes: { 45: 10, 60: 14 }, outcomes: ['o-w47-skills'],
      title: L('Writing and speaking check', 'Kiểm tra viết và nói'),
      steps: [
        { id: 'w47d06-w1', kind: 'write', skill: 'writing',
          prompt: L('Write a letter to the Petit Journal (120–160 words): « Les monuments devraient-ils être gratuits toute l’année ? ». Take a clear position. Use an accroche, a problématique (On peut se demander si…), two arguments with examples, one concession (certes… mais / avoir beau / on pourrait objecter que… ; or…), a rhetorical question, and a conclusion with en définitive.', 'Viết một lá thư gửi Petit Journal (120–160 từ): « Các di tích có nên miễn phí quanh năm không? ». Nêu lập trường rõ ràng. Dùng một câu mở đầu, một vấn đề đặt ra (On peut se demander si…), hai lý lẽ có ví dụ, một sự nhượng bộ (certes… mais / avoir beau / on pourrait objecter que… ; or…), một câu hỏi tu từ, và một kết luận với en définitive.'),
          model: 'Madame, Monsieur,\n\nCe matin, l’hôtel de ville de Lyon était plein de visiteurs ravis. J’ai vu des familles entières écouter le guide avec passion. Une question se pose alors : on peut se demander si les monuments devraient être gratuits toute l’année.\n\nD’abord, la gratuité ouvre la culture à tous. Par exemple, beaucoup d’étudiants découvrent les monuments pendant les Journées du patrimoine. Ensuite, un monument visité est un monument protégé : le public apprend à l’aimer.\n\nOn pourrait objecter que l’entretien coûte cher ; or, les touristes dépensent aussi dans les cafés et les commerces de la ville. Certes, certains lieux sont aussi des lieux de travail, mais ils pourraient ouvrir un jour par mois.\n\nQui peut être contre un patrimoine ouvert à tous ? En définitive, je souhaite plus de jours gratuits, au moins pour les jeunes.\n\nJe vous prie d’agréer, Madame, Monsieur, l’expression de mes salutations distinguées.\n\nLinh Nguyen',
          hints: [{ re: "(?<![a-zà-ÿœ])se demander s", label: L('A problématique.', 'Vấn đề đặt ra.'), miss: L('On peut se demander si…', 'On peut se demander si…') },
            { re: "(?<![a-zà-ÿœ])(par exemple|ainsi,)", label: L('An example.', 'Một ví dụ.'), miss: L('Illustrate with par exemple…', 'Minh họa bằng par exemple…') },
            { re: "(?<![a-zà-ÿœ])(certes|beau |objecter)", label: L('A concession.', 'Một sự nhượng bộ.'), miss: L('Concede: certes… mais / avoir beau / on pourrait objecter que…', 'Nhượng bộ: certes… mais / avoir beau / on pourrait objecter que…') },
            { re: "\\?", label: L('A rhetorical question.', 'Một câu hỏi tu từ.'), miss: L('Add a rhetorical question.', 'Thêm một câu hỏi tu từ.') },
            { re: "(?<![a-zà-ÿœ])(en définitive|en somme)", label: L('A conclusion.', 'Kết luận.'), miss: L('Conclude with en définitive…', 'Kết luận với en définitive…') }],
          checklist: [L('A clear position.', 'Một lập trường rõ ràng.'), L('120–160 words (without the greeting and closing).', '120–160 từ (không tính lời chào và câu kết).')] },
        { id: 'w47d06-s1', kind: 'speak', skill: 'speaking',
          prompt: L('A friend says the Journées du patrimoine are « une perte de temps ». Answer: acknowledge, reformulate, refute with a fact, and end with a rhetorical question.', 'Một người bạn nói Ngày Di sản là « phí thời gian ». Trả lời: ghi nhận, diễn đạt lại, bác bỏ bằng một sự kiện, và kết thúc bằng một câu hỏi tu từ.'),
          question: 'Le patrimoine, c’est une perte de temps !', reference: 'Je vois ce que tu veux dire : si je te comprends bien, tu as peur que ce soit ennuyeux. Or, ce matin, j’ai vu des salons qu’on voit rarement le reste de l’année. Qui voudrait rater ça ?' },
        { id: 'w47d06-s2', kind: 'speak', skill: 'speaking', optional45: true,
          prompt: L('Create a one-line slogan and a three-part anaphora for the next Journées du patrimoine.', 'Tạo một khẩu hiệu một dòng và một phép điệp ba lần cho Ngày Di sản lần tới.'),
          question: 'Ton slogan ?', reference: 'Le patrimoine, portes ouvertes ! Venez pour l’histoire, venez pour la beauté, venez pour les surprises.' },
      ],
    },
    {
      id: 'w47d06-check', type: 'consolidation', skill: 'review', minutes: { 45: 8, 60: 11 }, outcomes: ['o-w47-grammar', 'o-w47-skills'],
      title: L('Weekly self-check: 10 questions', 'Tự kiểm tra cuối tuần: 10 câu hỏi'),
      steps: [
        info('w47d06-c-i1', L('Before you start', 'Trước khi bắt đầu'), [
          { t: 'p', text: L('Ten questions on the week’s persuasion tools. This is a self-check to guide your revision — not a scored test, a certificate or a DELF result.', 'Mười câu hỏi về các công cụ thuyết phục của tuần. Đây là bài tự kiểm tra để định hướng ôn tập — không phải bài thi có chấm điểm, chứng chỉ hay kết quả DELF.') },
        ]),
        mcq('w47d06-c1', 'grammar', 'argument', L('1. « J’… beau chercher, je ne trouve pas. »', '1. « J’… beau chercher, je ne trouve pas. »'), ['ai', 'suis', 'avais eu'], 0, L('j’ai beau + infinitive.', 'j’ai beau + nguyên mẫu.')),
        mcq('w47d06-c2', 'grammar', 'argument', L('2. After avoir beau, the second clause…', '2. Sau avoir beau, mệnh đề thứ hai…'), ['has no connector', 'starts with mais', 'starts with donc'], 0, L('« Ils ont beau protester, la loi passe. »', '« Ils ont beau protester, la loi passe. »'), { optionsVi: ['không có từ nối', 'bắt đầu bằng mais', 'bắt đầu bằng donc'] }),
        mcq('w47d06-c3', 'grammar', 'argument', L('3. « Demain, grâce à vous… Demain, grâce à vous… » is…', '3. « Demain, grâce à vous… Demain, grâce à vous… » là…'), ['an anaphora', 'a gradation', 'irony'], 0, L('Repeated opening words.', 'Lặp lại từ mở đầu.'), { optionsVi: ['phép điệp đầu câu', 'phép tăng tiến', 'sự mỉa mai'] }),
        mcq('w47d06-c4', 'grammar', 'argument', L('4. In a French rhythm group, the stress falls on…', '4. Trong nhóm nhịp tiếng Pháp, trọng âm rơi vào…'), ['the last syllable', 'the first syllable', 'the verb'], 0, L('The last syllable of the group.', 'Âm tiết cuối của nhóm.'), { optionsVi: ['âm tiết cuối', 'âm tiết đầu', 'động từ'] }),
        mcq('w47d06-c5', 'grammar', 'media', L('5. An ad that threatens « Sans nous, vous serez seul » …', '5. Một quảng cáo đe doạ « Sans nous, vous serez seul » …'), ['manipulates', 'persuades with reasons', 'informs'], 0, L('It plays on fear.', 'Nó đánh vào nỗi sợ.'), { optionsVi: ['thao túng', 'thuyết phục bằng lý lẽ', 'thông tin'] }),
        mcq('w47d06-c6', 'vocabulary', 'culture', L('6. The loi Évin (1991) limits advertising for…', '6. Luật Évin (1991) hạn chế quảng cáo cho…'), ['alcohol and tobacco', 'cars', 'museums'], 0, L('To protect health.', 'Để bảo vệ sức khỏe.'), { optionsVi: ['rượu và thuốc lá', 'ô tô', 'bảo tàng'] }),
        mcq('w47d06-c7', 'grammar', 'argument', L('7. The last part of an essay’s conclusion is…', '7. Phần cuối cùng của kết luận bài luận là…'), ['l’ouverture', 'l’accroche', 'la problématique'], 0, L('A wider question.', 'Một câu hỏi mở rộng.')),
        mcq('w47d06-c8', 'grammar', 'argument', L('8. « On peut se demander … il faut tout protéger. »', '8. « On peut se demander … il faut tout protéger. »'), ['s’', 'que', 'est-ce qu’'], 0, L('si + il = s’il.', 'si + il = s’il.')),
        mcq('w47d06-c9', 'grammar', 'subjonctif', L('9. « Ils craignent que le projet … trop. » (coûter)', '9. « Ils craignent que le projet … trop. » (coûter)'), ['coûte', 'coûtera', 'coûtait'], 0, L('craindre que + subjunctive.', 'craindre que + subjonctif.')),
        mcq('w47d06-c10', 'grammar', 'debate', L('10. To show you have listened to an objection:', '10. Để cho thấy bạn đã lắng nghe một ý kiến phản đối:'), ['Si je vous ai bien compris, vous…', 'C’est faux.', 'Passons.'], 0, L('Reformulate before answering.', 'Diễn đạt lại trước khi trả lời.')),
      ],
    },
  ],
};

day.provenance.created = '2026-12-02';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-12-02', by: 'Claude (AI acting as French teacher) + automated QA', notes: "Weekly review of persuasion with a 10-item self-check. Story: the class's visit of Lyon's hôtel de ville for the Journées européennes du patrimoine (Saturday 18 September, 10 h): built in the seventeenth century, a fire in 1674, a façade rebuilt in the early eighteenth century to plans by Jules Hardouin-Mansart; the city council meets there. Reading: the Petit Journal on the council vote and Mme Fabre's letter. Review: **the salons are not open « only two days a year »** (guided tours run during the year) → « si rarement »; the council vote made consultative; the model letter was under its range → lengthened, with a logical link to the problématique; « Le patrimoine, porte ouverte » → portes ouvertes; « salons » is phòng khánh tiết in Vietnamese; « one rhetorical device » vs a hint that requires a question." };

module.exports = day;
