// Week 51 · Day 4 — DELF B2 preparation, grammar and writing: the argued formal letter, one of the text types named by FEI — layout and formulas (Madame, Monsieur ; Je me permets de vous écrire afin de… ; Je vous prie d'agréer… l'expression de mes salutations distinguées), the argument in the middle (thèse, two arguments with examples, a concession, a request), the register (vous, no familiar words), and counting your words. Story: Thursday 14 October at the médiathèque, Linh drafts a letter to the mairie d'arrondissement supporting the request of the Café de la Place (where Karim works) to enlarge its terrace. Culture: the Paris café as an institution — the Procope, founded in 1686 and often presented as the oldest café in Paris; the Café de Flore, where Sartre and Simone de Beauvoir wrote during the 1940s. DELF facts: docs/DELF_B2_FACTS.md. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-terrasse', fr: 'terrasse', pos: 'noun', gender: 'f', article: 'la', plural: 'terrasses', ipa: 'tɛ.ʁas', en: 'café terrace (tables outside)', vi: 'khu bàn ngoài trời (của quán cà phê)',
    ex: { fr: 'On prend un café en terrasse ?', en: 'Shall we have a coffee outside?', vi: 'Mình uống cà phê ở bàn ngoài trời nhé?' }, note: L('en terrasse = at a table outside.', 'en terrasse = ngồi bàn ngoài trời.') },
  { id: 'v-comptoir', fr: 'comptoir', pos: 'noun', gender: 'm', article: 'le', plural: 'comptoirs', ipa: 'kɔ̃.twaʁ', en: 'counter, bar', vi: 'quầy',
    ex: { fr: 'Un café au comptoir coûte moins cher.', en: 'A coffee at the counter costs less.', vi: 'Một ly cà phê uống ở quầy rẻ hơn.' }, note: null },
  { id: 'v-riverain', fr: 'riverain', pos: 'noun', gender: 'm', article: 'le', plural: 'riverains', ipa: 'ʁi.vʁɛ̃', en: 'local resident (living along a street)', vi: 'cư dân sống dọc phố',
    ex: { fr: 'Les riverains craignent le bruit.', en: 'Local residents fear the noise.', vi: 'Cư dân trong phố lo ngại tiếng ồn.' }, note: L('Feminine riveraine.', 'Giống cái riveraine.') },
  { id: 'v-solliciter', fr: 'solliciter', pos: 'verb', ipa: 'sɔ.li.si.te', en: 'to request (formal)', vi: 'thỉnh cầu, xin (trang trọng)',
    ex: { fr: 'Le café sollicite une autorisation.', en: 'The café is requesting a permit.', vi: 'Quán cà phê xin một giấy phép.' }, note: L('Formal; in everyday French: demander.', 'Trang trọng; trong tiếng Pháp hằng ngày: demander.') },
  { id: 'v-favorable', fr: 'favorable', pos: 'adjective', ipa: 'fa.vɔ.ʁabl', en: 'in favour; favourable', vi: 'ủng hộ; thuận lợi',
    ex: { fr: 'Je suis favorable à ce projet.', en: 'I am in favour of this project.', vi: 'Tôi ủng hộ dự án này.' }, note: L('être favorable à ≠ être opposé à.', 'être favorable à ≠ être opposé à.') },
  { id: 'v-nuisance', fr: 'nuisance', pos: 'noun', gender: 'f', article: 'la', plural: 'nuisances', ipa: 'nɥi.zɑ̃s', en: 'nuisance, disturbance', vi: 'sự phiền nhiễu',
    ex: { fr: 'Les nuisances sonores inquiètent les voisins.', en: 'Noise disturbance worries the neighbours.', vi: 'Tiếng ồn gây phiền khiến hàng xóm lo lắng.' }, note: L('Often plural: les nuisances sonores = noise.', 'Thường ở số nhiều: les nuisances sonores = tiếng ồn.') },
];

const day = {
  ...meta(51, 4, 'b2', L('The argued formal letter — the café terrace', 'Thư trang trọng nghị luận — khu bàn ngoài trời của quán')),
  prerequisites: ['fr-delf-b2-w51-d03'],
  outcomes: [
    { id: 'o-lettre-formelle', ...L('Write an argued formal letter with the right layout, formulas and register.', 'Viết một lá thư trang trọng có lập luận với bố cục, công thức và văn phong đúng.') },
    { id: 'o-compter', ...L('Plan your hour: plan, write, count your words, reread.', 'Phân bổ một tiếng: lập dàn ý, viết, đếm từ, đọc lại.') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w51d04-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 6, 60: 8 }, outcomes: ['o-lettre-formelle'],
      title: L('New words: the café and the street', 'Từ mới: quán cà phê và đường phố'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w51d04-v-match', 'vocabulary', 'correspondence', L('Match each word with its meaning.', 'Nối mỗi từ với nghĩa của nó.'),
          [['la terrasse', L('café terrace', 'bàn ngoài trời')], ['le comptoir', L('counter', 'quầy')], ['le riverain', L('local resident', 'cư dân trong phố')], ['solliciter', L('to request (formal)', 'thỉnh cầu')], ['favorable', L('in favour', 'ủng hộ')], ['la nuisance', L('disturbance', 'sự phiền nhiễu')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
      ],
    },
    {
      id: 'w51d04-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 13, 60: 17 }, outcomes: ['o-lettre-formelle', 'o-compter'],
      title: L('The argued formal letter', 'Thư trang trọng có lập luận'),
      grammarTopic: { id: 'g-lettre-argumentee', level: 'b2', title: L('The argued formal letter: layout, opening (Madame, Monsieur ; Je me permets de vous écrire afin de…), argument (thèse, arguments, concession, request), closing formula (Je vous prie d’agréer, Madame, Monsieur, l’expression de mes salutations distinguées); vous throughout; planning the hour', 'Thư trang trọng có lập luận: bố cục, mở đầu (Madame, Monsieur ; Je me permets de vous écrire afin de…), lập luận (luận điểm, lý lẽ, nhượng bộ, yêu cầu), công thức kết thư (Je vous prie d’agréer, Madame, Monsieur, l’expression de mes salutations distinguées); dùng vous suốt thư; phân bổ thời gian') },
      steps: [
        info('w51d04-g-i1', L('The letter in five blocks', 'Lá thư trong năm khối'), [
          { t: 'table', head: [L('Block', 'Khối'), L('Content', 'Nội dung'), L('Formula', 'Công thức')], rows: [
            [L('heading', 'đầu thư'), L('your name and address, the recipient, place and date, the subject (Objet)', 'tên và địa chỉ của bạn, người nhận, nơi và ngày, chủ đề (Objet)'), 'Lyon, le 14 octobre 2027 · Objet : demande de terrasse'],
            [L('opening', 'mở đầu'), L('who you are and why you write', 'bạn là ai và vì sao viết'), 'Madame, Monsieur, · Je me permets de vous écrire afin de…'],
            [L('argument', 'lập luận'), L('your position, two arguments with examples, one concession', 'lập trường của bạn, hai lý lẽ có ví dụ, một sự nhượng bộ'), 'Tout d’abord… · De plus… · Certes…, mais…'],
            [L('request', 'yêu cầu'), L('what you ask for, politely', 'điều bạn đề nghị, một cách lịch sự'), 'C’est pourquoi je vous serais reconnaissant(e) de…'],
            [L('closing', 'kết thư'), L('the formula, then your signature', 'công thức, rồi chữ ký'), 'Je vous prie d’agréer, Madame, Monsieur, l’expression de mes salutations distinguées.']] },
          { t: 'p', text: L('In one hour, a possible plan (the course’s advice): 10 minutes to read the subject and plan on the draft paper, 35 minutes to write, 5 minutes to count your words and write the number at the bottom of your paper, 10 minutes to reread. The manual reminds you that « le brouillon n’est pas corrigé » and that you must write at least 250 words.', 'Trong một tiếng, một cách phân bổ (lời khuyên của khóa học): 10 phút đọc đề và lập dàn ý trên giấy nháp, 35 phút viết, 5 phút đếm từ và ghi số từ ở cuối bài, 10 phút đọc lại. Sổ tay nhắc rằng « le brouillon n’est pas corrigé » (giấy nháp không được chấm) và phải viết ít nhất 250 từ.') },
        ]),
        mcq('w51d04-g-e1', 'grammar', 'correspondence', L('The best opening for a letter to the mairie:', 'Câu mở đầu tốt nhất cho thư gửi tòa thị chính:'), ['Salut !', 'Madame, Monsieur,', 'Coucou la mairie,'], 1, L('Formal letter, unknown recipient: Madame, Monsieur,', 'Thư trang trọng, không biết người nhận: Madame, Monsieur,')),
        mcq('w51d04-g-e2', 'grammar', 'correspondence', L('« Je me permets de vous écrire … soutenir la demande du Café de la Place. »', '« Je me permets de vous écrire … soutenir la demande du Café de la Place. »'), ['pour que', 'afin que', 'afin de'], 2, L('afin de + infinitive (same subject); afin que + subjunctive (week 35).', 'afin de + động từ nguyên mẫu (cùng chủ ngữ); afin que + subjonctif (tuần 35).')),
        mcq('w51d04-g-e3', 'grammar', 'register', L('Which sentence has the wrong register for a formal letter?', 'Câu nào sai văn phong trong thư trang trọng?'), ['Je suis favorable à ce projet.', 'Du coup, c’est super pour le quartier.', 'Ce projet présente plusieurs avantages.'], 1, L('du coup and super are familiar (week 50).', 'du coup và super là thân mật (tuần 50).')),
        text('w51d04-g-e4', 'grammar', 'correspondence', L('Complete the closing formula: « Je vous prie d’___, Madame, Monsieur, l’expression de mes salutations distinguées. » (one word)', 'Điền công thức kết thư: « Je vous prie d’___, Madame, Monsieur, l’expression de mes salutations distinguées. » (một từ)'), ['agréer'], L('agréer (week 45).', 'agréer (tuần 45).'), { frame: 'Je vous prie d’___' }),
        mcq('w51d04-g-e5', 'grammar', 'correspondence', L('« Je vous serais reconnaissante de bien vouloir … ma demande. »', '« Je vous serais reconnaissante de bien vouloir … ma demande. »'), ['examiner', 'examinez', 'examinant'], 0, L('bien vouloir + infinitive.', 'bien vouloir + động từ nguyên mẫu.')),
        order('w51d04-g-e6', 'grammar', 'correspondence', L('Put the blocks of the letter in order.', 'Sắp xếp các khối của lá thư.'),
          ['Madame, Monsieur,', 'Je me permets de vous écrire afin de soutenir ce projet.', 'Certes, les riverains craignent le bruit, mais…', 'Je vous prie d’agréer l’expression de mes salutations distinguées.'], L('Opening → purpose → argument → closing.', 'Mở đầu → mục đích → lập luận → kết thư.'), ['Certes, les riverains craignent le bruit, mais…', 'Je vous prie d’agréer l’expression de mes salutations distinguées.', 'Madame, Monsieur,', 'Je me permets de vous écrire afin de soutenir ce projet.']),
      ],
    },
    {
      id: 'w51d04-read', type: 'reading', skill: 'reading', minutes: { 45: 8, 60: 10 }, outcomes: ['o-lettre-formelle'],
      title: L('Reading: arguments from history', 'Đọc: lý lẽ từ lịch sử'),
      steps: [
        { id: 'w51d04-r-text1', kind: 'reading', heading: L('Le Petit Journal de la Croix-Rousse — « Le café, une institution française »', 'Le Petit Journal de la Croix-Rousse — « Quán cà phê, một định chế của nước Pháp »'), words: 92, origin: 'original',
          intro: L('Thursday 14 October at the médiathèque. Linh looks for examples for her letter.', 'Thứ năm, ngày 14 tháng mười, ở thư viện. Linh tìm ví dụ cho lá thư của mình.'),
          paras: [
            'En 1686, un Sicilien ouvre à Paris le Procope, qu’on présente souvent comme le plus ancien café de la ville. On raconte que Voltaire et Diderot y venaient discuter.',
            'Plus tard, pendant les années 1940, Jean-Paul Sartre et Simone de Beauvoir écrivent au Café de Flore, à Saint-Germain-des-Prés. Le café devient un bureau, un salon, un lieu de débat.',
            'Aujourd’hui encore, au comptoir ou en terrasse, le café de quartier reste un lieu où l’on se parle. Fermer un café, c’est parfois fermer la dernière place publique d’une rue.'],
          annotations: {} },
        mcq('w51d04-r-q1', 'reading', 'culture', L('1. The Procope opened in…', '1. Quán Procope mở cửa năm…'), ['1686', '1789', '1940'], 0, L('« En 1686… ».', '« En 1686… ».')),
        mcq('w51d04-r-q2', 'reading', 'certainty', L('2. « On raconte que Voltaire et Diderot y venaient » — the author…', '2. « On raconte que Voltaire et Diderot y venaient » — tác giả…'), ['presents it as a well-documented fact', 'reports what is said, without guaranteeing it', 'denies it'], 1, L('on raconte que = it is said that.', 'on raconte que = người ta kể rằng.'), { optionsVi: ['trình bày như một sự thật có tư liệu rõ ràng', 'thuật lại lời kể, không bảo đảm', 'phủ nhận điều đó'] }),
        mcq('w51d04-r-q3', 'reading', 'culture', L('3. Who wrote at the Café de Flore during the 1940s?', '3. Ai đã viết ở Café de Flore trong những năm 1940?'), ['Voltaire and Diderot', 'Sartre and Simone de Beauvoir', 'Monet and Leblanc'], 1, L('Paragraph 2.', 'Đoạn 2.'), { optionsVi: ['Voltaire và Diderot', 'Sartre và Simone de Beauvoir', 'Monet và Leblanc'] }),
        mcq('w51d04-r-q4', 'reading', 'argument', L('4. Which sentence of the article could Linh use as an argument for the café’s terrace?', '4. Linh có thể dùng câu nào trong bài báo làm lý lẽ cho khu bàn ngoài trời của quán?'), ['« En 1686, un Sicilien ouvre à Paris le Procope »', '« le café de quartier reste un lieu où l’on se parle »', '« Le café devient un bureau »'], 1, L('A general idea that supports her position.', 'Một ý chung ủng hộ lập trường của cô.')),
      ],
    },
    {
      id: 'w51d04-produce', type: 'production', skill: 'writing', minutes: { 45: 12, 60: 16 }, outcomes: ['o-lettre-formelle', 'o-compter'],
      title: L('Writing: Linh’s letter', 'Viết: lá thư của Linh'),
      steps: [
        { id: 'w51d04-w1', kind: 'write', skill: 'writing',
          prompt: L('The owner of the Café de la Place, where Karim works, asks the mairie d’arrondissement for permission to add four tables to the terrace. Some residents fear the noise. Write the body of a formal letter in support (120–160 words): opening, two arguments with an example, a concession about the noise, a request and the closing formula. (In the exam, the whole text must be at least 250 words.)', 'Chủ quán Café de la Place, nơi Karim làm việc, xin tòa thị chính quận cho phép thêm bốn bàn ở khu ngoài trời. Một số cư dân lo ngại tiếng ồn. Hãy viết phần thân một lá thư trang trọng ủng hộ (120–160 từ): mở đầu, hai lý lẽ có ví dụ, một sự nhượng bộ về tiếng ồn, một lời đề nghị và công thức kết thư. (Trong kỳ thi, toàn bài phải ít nhất 250 từ.)'),
          model: 'Madame, Monsieur,\nJe me permets de vous écrire afin de soutenir la demande du Café de la Place, qui souhaite ajouter quatre tables à sa terrasse.\nTout d’abord, une terrasse plus grande rendrait la place plus vivante : aujourd’hui, beaucoup de clients ne trouvent pas de table. De plus, le café est un lieu de rencontre pour tout le quartier ; par exemple, les étudiants du cours de français s’y retrouvent chaque semaine. Depuis le Procope, en 1686, les cafés font partie de la vie française.\nCertes, certains riverains craignent les nuisances sonores. Toutefois, le café propose de fermer la terrasse à 22 heures.\nC’est pourquoi je vous serais reconnaissante de bien vouloir examiner cette demande favorablement.\nJe vous prie d’agréer, Madame, Monsieur, l’expression de mes salutations distinguées.\nLinh Nguyen',
          hints: [{ re: "(?<![a-zà-ÿœ])(madame, monsieur|monsieur le maire|madame la maire)", label: L('The formal opening.', 'Lời mở đầu trang trọng.'), miss: L('Start with Madame, Monsieur,', 'Bắt đầu bằng Madame, Monsieur,') },
            { re: "(?<![a-zà-ÿœ])(certes|il est vrai qu|bien qu|même si|je comprends|j[’']admets|je reconnais)", label: L('A concession.', 'Một sự nhượng bộ.'), miss: L('Concede the residents’ point: Certes…, mais…', 'Nhượng bộ ý của cư dân: Certes…, mais…') },
            { re: "(?<![a-zà-ÿœ])(par exemple|ainsi,|prenons l[’']exemple|comme le montre|notamment)", label: L('An example.', 'Một ví dụ.'), miss: L('Give an example: par exemple…', 'Đưa ví dụ: par exemple…') },
            { re: "(?<![a-zà-ÿœ])agréer", label: L('The closing formula.', 'Công thức kết thư.'), miss: L('End with Je vous prie d’agréer…', 'Kết thúc bằng Je vous prie d’agréer…') }],
          checklist: [L('vous throughout; no familiar words (du coup, super, sympa).', 'Dùng vous suốt thư; không dùng từ thân mật (du coup, super, sympa).'), L('Count your words and write the number at the end.', 'Đếm từ và ghi số từ ở cuối.'), L('120–160 words.', '120–160 từ.')] },
      ],
    },
    {
      id: 'w51d04-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 6, 60: 9 }, outcomes: ['o-lettre-formelle'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        mcq('w51d04-c1', 'grammar', 'exams', L('According to FEI, the written production can be…', 'Theo FEI, bài viết có thể là…'), ['a formal letter or a contribution to a forum debate', 'a poem', 'a dictation'], 0, L('Text types named by FEI.', 'Các loại văn bản được FEI nêu.'), { optionsVi: ['một lá thư trang trọng hoặc một bài đóng góp tranh luận trên diễn đàn', 'một bài thơ', 'một bài chính tả'] }),
        mcq('w51d04-c2', 'grammar', 'exams', L('At the end of your written production, you should…', 'Ở cuối bài viết, bạn nên…'), ['write the number of words', 'draw a picture', 'write your score'], 0, L('The candidate notes the word count at the bottom of the paper (manual).', 'Thí sinh ghi số từ ở cuối bài (sổ tay).'), { optionsVi: ['ghi số từ', 'vẽ một bức tranh', 'ghi điểm của mình'] }),
        mcq('w51d04-c3', 'vocabulary', 'culture', L('The Procope is often presented as…', 'Quán Procope thường được xem là…'), ['the oldest café in Paris', 'the newest café in Lyon', 'a museum of coffee'], 0, L('Founded in 1686.', 'Thành lập năm 1686.'), { optionsVi: ['quán cà phê lâu đời nhất ở Paris', 'quán cà phê mới nhất ở Lyon', 'một bảo tàng cà phê'] }),
        mcq('w51d04-c4', 'grammar', 'presentations', L('Review (Wednesday): « Il … le problème de la protection des paysages. »', 'Ôn (thứ Tư): « Il … le problème de la protection des paysages. »'), ['pose', 'traite', 'dit'], 0, L('poser le problème de.', 'poser le problème de.')),
      ],
    },
  ],
};

day.provenance.created = '2026-12-02';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-12-02', by: 'Claude (AI acting as French teacher) + automated QA', notes: "Day 4: the argued formal letter (layout, opening and closing formulas, register, the hour planned). Story: Thursday 14 October, Linh writes in support of the Café de la Place's request to enlarge its terrace. Culture: the Procope (1686, « often presented as » the oldest café in Paris; Voltaire and Diderot hedged), Sartre and Beauvoir at the Café de Flore in the 1940s. Review: continuity — Karim is a waiter, not the owner, and the café already has a terrace (fixed while drafting); hints accept « Monsieur le Maire », « j'admets », « notamment »; two untaught words in the model replaced; Vietnamese word order in a question." };

module.exports = day;
