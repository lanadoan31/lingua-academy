// Week 48 · Day 4 — B2 milestone week, integration day 4 (grammar and writing): the B2 writer's toolbox — nominalisation and administrative formulas (45), cohesion (ce dernier, ce qui… c'est, 44), nuance and connectors (41), concession (bien que + subjunctive, malgré + noun, avoir beau, 47) — in a formal letter of support. Story: Thursday 23 September at the médiathèque, Linh writes to the mairie d'arrondissement to support the fountain project; the librarian suggests a reading for the class. Culture: Lyon and the Resistance — Jean Moulin arrested at Caluire on 21 June 1943; the Centre d'histoire de la Résistance et de la Déportation (opened 1992). AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-resistance', fr: 'Résistance', pos: 'noun', gender: 'f', article: 'la', plural: 'Résistance', ipa: 'ʁe.zis.tɑ̃s', en: 'the Resistance (1940–1944)', vi: 'cuộc Kháng chiến (1940–1944)',
    ex: { fr: 'Lyon a été une capitale de la Résistance.', en: 'Lyon was a capital of the Resistance.', vi: 'Lyon từng là một thủ phủ của cuộc Kháng chiến.' }, note: L('With a capital R for the movement; un résistant / une résistante = a member.', 'Viết hoa R khi chỉ phong trào; un résistant / une résistante = một chiến sĩ kháng chiến.') },
  { id: 'v-arreter', fr: 'arrêter', pos: 'verb', ipa: 'a.ʁe.te', en: 'to arrest (also: to stop)', vi: 'bắt giữ (cũng có nghĩa: dừng)',
    ex: { fr: 'Jean Moulin a été arrêté à Caluire en 1943.', en: 'Jean Moulin was arrested at Caluire in 1943.', vi: 'Jean Moulin bị bắt ở Caluire năm 1943.' }, note: L('The noun: l’arrestation (f.).', 'Danh từ: l’arrestation (giống cái).') },
  { id: 'v-arrondissement', fr: 'arrondissement', pos: 'noun', gender: 'm', article: 'l’', plural: 'arrondissements', ipa: 'a.ʁɔ̃.dis.mɑ̃', en: 'district (of Paris, Lyon or Marseille)', vi: 'quận (ở Paris, Lyon hoặc Marseille)',
    ex: { fr: 'Le plateau de la Croix-Rousse est dans le 4e arrondissement.', en: 'The Croix-Rousse plateau is in the 4th district.', vi: 'Cao nguyên Croix-Rousse nằm ở quận 4.' }, note: L('Lyon has nine arrondissements, each with its own mairie.', 'Lyon có chín quận, mỗi quận có tòa thị chính riêng.') },
];

const day = {
  ...meta(48, 4, 'b2', L('The B2 writer’s toolbox: a letter of support', 'Hộp công cụ của người viết B2: một lá thư ủng hộ')),
  prerequisites: ['fr-b2-w48-d03'],
  outcomes: [
    { id: 'o-ecrire-b2', ...L('Write a formal letter that uses the B2 toolbox: formulas, nominalisation, concession, cohesion.', 'Viết một lá thư trang trọng dùng hộp công cụ B2: công thức, danh từ hóa, nhượng bộ, liên kết.') },
    { id: 'o-pieges-ecrit', ...L('Avoid the classic written traps: malgré que, bien que + indicative, afin que / afin de.', 'Tránh các bẫy viết kinh điển: malgré que, bien que + trần thuật, afin que / afin de.') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w48d04-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 6, 60: 8 }, outcomes: ['o-ecrire-b2'],
      title: L('New words: memory and support', 'Từ mới: ký ức và sự ủng hộ'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w48d04-v-match', 'vocabulary', 'culture', L('Match each word with its meaning.', 'Nối mỗi từ với nghĩa của nó.'),
          [['la Résistance', L('the Resistance', 'cuộc Kháng chiến')], ['arrêter', L('to arrest', 'bắt giữ')], ['la mémoire', L('memory (of a people)', 'ký ức')], ['soutenir', L('to support', 'ủng hộ')], ['l’arrondissement', L('district', 'quận')], ['malgré', L('despite', 'mặc dù')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w48d04-v-e1', 'vocabulary', 'culture', L('« le mémoire » (masculine) means…', '« le mémoire » (giống đực) nghĩa là…'), ['memory', 'a dissertation', 'a museum'], 1, L('la mémoire = memory; le mémoire = a dissertation.', 'la mémoire = ký ức; le mémoire = luận văn.'), { optionsVi: ['ký ức', 'một bài luận văn', 'một bảo tàng'] }),
      ],
    },
    {
      id: 'w48d04-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 13, 60: 17 }, outcomes: ['o-ecrire-b2', 'o-pieges-ecrit'],
      title: L('The B2 writer’s toolbox and its traps', 'Hộp công cụ của người viết B2 và các bẫy'),
      grammarTopic: { id: 'g-ecrivain-b2', level: 'b2', title: L('B2 writing toolbox: formulas and nominalisation (45), cohesion (44), connectors and nuance (41), concession (35, 47); traps: malgré + noun, bien que + subjunctive, afin de / afin que + subjunctive', 'Hộp công cụ viết B2: công thức và danh từ hóa (45), liên kết (44), từ nối và sắc thái (41), nhượng bộ (35, 47); bẫy: malgré + danh từ, bien que + subjonctif, afin de / afin que + subjonctif') },
      steps: [
        info('w48d04-g-i1', L('Six tools for a B2 letter', 'Sáu công cụ cho một lá thư B2'), [
          { t: 'table', head: [L('Tool', 'Công cụ'), L('Week', 'Tuần'), L('Example', 'Ví dụ')], rows: [
            [L('formulas', 'công thức'), '45', 'Je me permets de vous écrire afin de… · Dans l’attente de votre réponse…'],
            [L('nominalisation', 'danh từ hóa'), '45', 'l’installation d’une fontaine · la réparation des bancs'],
            [L('cohesion', 'liên kết'), '44', 'ce dernier · ce qui compte, c’est…'],
            [L('nuance', 'sắc thái'), '41', 'il est vrai que… ; cependant… · sans doute'],
            [L('concession', 'nhượng bộ'), '35 · 47', 'bien que + subjonctif · malgré + nom · avoir beau'],
            [L('purpose', 'mục đích'), '35', 'afin de + infinitif · afin que + subjonctif']] },
          { t: 'mistakes', rows: [
            ['Malgré que le projet coûte cher…', 'Bien que le projet coûte cher… / Malgré son coût…', L('malgré + noun; bien que + subjunctive. « Malgré que » is avoided in careful writing.', 'malgré + danh từ; bien que + subjonctif. « Malgré que » nên tránh khi viết cẩn thận.')],
            ['Bien que le projet est utile…', 'Bien que le projet soit utile…', L('bien que + subjunctive.', 'bien que + subjonctif.')],
            ['Je travaille afin que je puisse venir.', 'Je travaille afin de pouvoir venir.', L('Same subject (je… je) → afin de + infinitive.', 'Cùng chủ ngữ (je… je) → afin de + nguyên mẫu.')]] },
        ]),
        mcq('w48d04-g-e1', 'grammar', 'purpose-concession', L('« … son coût, ce projet est indispensable. »', '« … son coût, ce projet est indispensable. »'), ['Afin de', 'Bien que', 'Malgré'], 2, L('malgré + noun.', 'malgré + danh từ.')),
        mcq('w48d04-g-e2', 'grammar', 'purpose-concession', L('« Bien que la place … petite, deux bancs suffiront. »', '« Bien que la place … petite, deux bancs suffiront. »'), ['est', 'soit', 'sera'], 1, L('bien que + subjunctive.', 'bien que + subjonctif.')),
        mcq('w48d04-g-e3', 'grammar', 'purpose-concession', L('« Je vous écris afin … soutenir le projet. »', '« Je vous écris afin … soutenir le projet. »'), ['pour', 'que', 'de'], 2, L('Same subject → afin de + infinitive.', 'Cùng chủ ngữ → afin de + nguyên mẫu.')),
        mcq('w48d04-g-e4', 'grammar', 'purpose-concession', L('« Nous installerons des bancs afin que les personnes âgées … se reposer. »', '« Nous installerons des bancs afin que les personnes âgées … se reposer. »'), ['peuvent', 'puissent', 'pourront'], 1, L('Different subject → afin que + subjunctive.', 'Khác chủ ngữ → afin que + subjonctif.')),
        text('w48d04-g-e5', 'grammar', 'nominalisation', L('Nominalise: « installer une fontaine » → « l’___ d’une fontaine »', 'Danh từ hóa: « installer une fontaine » → « l’___ d’une fontaine »'), ['installation'], L('installer → l’installation (-tion).', 'installer → l’installation (-tion).'), { frame: 'l’___ d’une fontaine' }),
        mcq('w48d04-g-e6', 'grammar', 'cohesion', L('« J’ai écrit au maire et à son adjointe ; … m’a répondu. » (the second person named; une adjointe = a deputy)', '« J’ai écrit au maire et à son adjointe ; … m’a répondu. » (người được nhắc đến sau; une adjointe = nữ phó thị trưởng)'), ['la première', 'ce dernier', 'cette dernière'], 2, L('ce dernier / cette dernière = the last one mentioned (week 44).', 'ce dernier / cette dernière = người được nhắc đến sau cùng (tuần 44).')),
        order('w48d04-g-e7', 'grammar', 'correspondence', L('Put the letter’s parts in order.', 'Sắp xếp các phần của lá thư.'),
          ['Madame, Monsieur,', 'Je me permets de vous écrire afin de soutenir…', 'Dans l’attente de votre réponse,', 'je vous prie d’agréer…'], L('Greeting → opening → closing → formule de politesse (week 45).', 'Lời chào → mở đầu → kết thư → công thức lịch sự (tuần 45).'), ['Dans l’attente de votre réponse,', 'je vous prie d’agréer…', 'Madame, Monsieur,', 'Je me permets de vous écrire afin de soutenir…']),
      ],
    },
    {
      id: 'w48d04-read', type: 'reading', skill: 'reading', minutes: { 45: 8, 60: 10 }, outcomes: ['o-ecrire-b2'],
      title: L('Reading: at the médiathèque', 'Đọc: ở thư viện'),
      steps: [
        { id: 'w48d04-r-d1', kind: 'dialogue', heading: L('« Une lettre pour la fontaine »', '« Một lá thư cho đài nước »'), context: L('Thursday 23 September, 17 h, at the médiathèque. Linh writes a letter to the mairie d’arrondissement to support the market-square project. The librarian (vous) helps her and suggests a reading for the class.', 'Thứ năm, ngày 23 tháng chín, 17 giờ, ở thư viện. Linh viết thư gửi tòa thị chính quận để ủng hộ dự án quảng trường chợ. Cô thủ thư (xưng vous) giúp cô và gợi ý một bài đọc cho cả lớp.'), lines: [
          { sp: 'Linh', fr: 'J’ai écrit : « Malgré que le projet coûte cher… ». C’est correct ?', en: 'I wrote: “Malgré que le projet coûte cher…”. Is that correct?', vi: 'Em đã viết: « Malgré que le projet coûte cher… ». Như vậy có đúng không ạ?' },
          { sp: 'La bibliothécaire', fr: 'On l’entend, mais dans une lettre, évitez-le. Écrivez « Bien que le projet coûte cher » ou « Malgré son coût ». Et pensez aux noms : « l’installation d’une fontaine », c’est plus élégant.', en: 'You hear it, but in a letter, avoid it. Write “Bien que le projet coûte cher” or “Malgré son coût”. And think of nouns: “the installation of a fountain” is more elegant.', vi: 'Người ta vẫn nghe thấy cách nói đó, nhưng trong thư thì nên tránh. Hãy viết « Bien que le projet coûte cher » hoặc « Malgré son coût ». Và hãy nghĩ đến danh từ: « việc lắp đặt một đài nước » thì thanh lịch hơn.' },
          { sp: 'Linh', fr: 'Merci. Mme Dubois nous a demandé de choisir un lieu de mémoire de Lyon pour lundi. Vous avez une idée ?', en: 'Thank you. Mme Dubois asked us to choose a place of memory in Lyon for Monday. Do you have an idea?', vi: 'Em cảm ơn. Cô Dubois yêu cầu chúng em chọn một địa điểm tưởng niệm ở Lyon cho thứ hai. Cô có ý tưởng nào không ạ?' },
          { sp: 'La bibliothécaire', fr: 'Le Centre d’histoire de la Résistance et de la Déportation, ouvert en 1992. Lyon a été une capitale de la Résistance : c’est à Caluire, tout près d’ici, que Jean Moulin a été arrêté, le 21 juin 1943. Ce dernier avait réuni les mouvements de résistance sous l’autorité du général de Gaulle.', en: 'The Centre for the History of the Resistance and Deportation, opened in 1992. Lyon was a capital of the Resistance: it was at Caluire, very near here, that Jean Moulin was arrested, on 21 June 1943. He had brought the resistance movements together under General de Gaulle’s authority.', vi: 'Trung tâm Lịch sử Kháng chiến và Lưu đày, mở cửa năm 1992. Lyon từng là một thủ phủ của cuộc Kháng chiến: chính ở Caluire, rất gần đây, Jean Moulin đã bị bắt, ngày 21 tháng sáu năm 1943. Ông là người đã thống nhất các phong trào kháng chiến dưới quyền tướng de Gaulle.' }],
          glossary: [['un lieu de mémoire', L('a place of memory, a memorial site', 'một địa điểm tưởng niệm')], ['la Déportation', L('the deportation (to the Nazi camps)', 'sự đày đi trại tập trung (của phát xít)')], ['réunir', L('to bring together', 'tập hợp')]] },
        mcq('w48d04-r-q1', 'reading', 'purpose-concession', L('What does the librarian advise instead of « malgré que »?', 'Cô thủ thư khuyên dùng gì thay cho « malgré que »?'), ['parce que', 'bien que + subjunctive, or malgré + noun', 'nothing: it is perfect'], 1, L('« Bien que le projet coûte cher » / « Malgré son coût ».', '« Bien que le projet coûte cher » / « Malgré son coût ».'), { optionsVi: ['parce que', 'bien que + subjonctif, hoặc malgré + danh từ', 'không gì cả: như vậy là hoàn hảo'] }),
        mcq('w48d04-r-q2', 'reading', 'culture', L('Where and when was Jean Moulin arrested?', 'Jean Moulin bị bắt ở đâu và khi nào?'), ['At Caluire, on 21 June 1943', 'In Paris, in 1944', 'At the hôtel de ville, in 1940'], 0, L('« à Caluire… le 21 juin 1943 ».', '« à Caluire… le 21 juin 1943 » (ở Caluire… ngày 21 tháng sáu năm 1943).'), { optionsVi: ['Ở Caluire, ngày 21 tháng sáu năm 1943', 'Ở Paris, năm 1944', 'Ở tòa thị chính, năm 1940'] }),
        mcq('w48d04-r-q3', 'reading', 'cohesion', L('« Ce dernier avait unifié les mouvements… » — ce dernier refers to…', '« Ce dernier avait unifié les mouvements… » — ce dernier chỉ…'), ['Jean Moulin', 'Caluire', 'the general'], 0, L('The last person named before: Jean Moulin.', 'Người được nhắc đến sau cùng: Jean Moulin.'), { optionsVi: ['Jean Moulin', 'Caluire', 'vị tướng'] }),
      ],
    },
    {
      id: 'w48d04-produce', type: 'production', skill: 'writing', minutes: { 45: 12, 60: 16 }, outcomes: ['o-ecrire-b2', 'o-pieges-ecrit'],
      title: L('Writing: your letter of support', 'Viết: lá thư ủng hộ của bạn'),
      steps: [
        { id: 'w48d04-w1', kind: 'write', skill: 'writing',
          prompt: L('Write a formal letter (130–170 words, without addresses) to the mairie of your arrondissement to support a local project (a fountain, a bench, a plaque for a place of memory…). Use: the formulas of week 45, two nominalisations, bien que + subjunctive or malgré + noun, afin de or afin que, ce dernier or ce qui… c’est, and a nuance (il est vrai que… ; cependant…).', 'Viết một lá thư trang trọng (130–170 từ, không tính địa chỉ) gửi tòa thị chính quận của bạn để ủng hộ một dự án địa phương (một đài nước, một băng ghế, một tấm biển cho một địa điểm tưởng niệm…). Dùng: các công thức của tuần 45, hai danh từ hóa, bien que + subjonctif hoặc malgré + danh từ, afin de hoặc afin que, ce dernier hoặc ce qui… c’est, và một sắc thái (il est vrai que… ; cependant…).'),
          model: 'Objet : soutien au projet de la place du marché\n\nMadame, Monsieur,\n\nCliente fidèle du marché de la place, je me permets de vous écrire afin de soutenir le projet adopté par le conseil de quartier le 17 septembre : l’installation d’une fontaine et de bancs à l’ombre sur la place du marché.\n\nIl est vrai que ce projet a un coût ; cependant, la place est presque vide en été, faute d’ombre et d’eau. Bien que la place soit petite, deux bancs et une fontaine suffiraient à la rendre plus agréable. Ce qui compte, c’est que les enfants et les personnes âgées puissent y rester sans souffrir de la chaleur. Le marché du samedi attire chaque semaine de nombreux habitants : une fontaine serait utile à tous.\n\nJe vous serais donc reconnaissante d’examiner ce projet afin que la réalisation des travaux puisse débuter avant l’hiver.\n\nDans l’attente de votre réponse, je vous prie d’agréer, Madame, Monsieur, l’expression de mes salutations distinguées.\n\nLinh Nguyen',
          hints: [{ re: "(?<![a-zà-ÿœ])(je me permets|suite à|dans l[’']attente|agréer)", label: L('Formulas (week 45).', 'Công thức (tuần 45).'), miss: L('Use the formulas of a formal letter.', 'Dùng các công thức của thư trang trọng.') },
            { re: "(?<![a-zà-ÿœ])(bien qu|malgré )", label: L('Concession.', 'Nhượng bộ.'), miss: L('Add bien que + subjunctive or malgré + noun.', 'Thêm bien que + subjonctif hoặc malgré + danh từ.') },
            { re: "(?<![a-zà-ÿœ])afin (de|d[’']|que|qu[’'])", label: L('Purpose.', 'Mục đích.'), miss: L('Add afin de / afin que.', 'Thêm afin de / afin que.') },
            { re: "(?<![a-zà-ÿœ])(ce dernier|cette dernière|ce qui [^.]*, c[’']est|ce que [^.]*, c[’']est)", label: L('Cohesion.', 'Liên kết.'), miss: L('Add ce dernier or ce qui…, c’est…', 'Thêm ce dernier hoặc ce qui…, c’est…') },
            { re: "(?<![a-zà-ÿœ])il est vrai qu[\\s\\S]*(cependant|toutefois|néanmoins)", label: L('Nuance.', 'Sắc thái.'), miss: L('Concede and counter: il est vrai que… ; cependant…', 'Nhượng bộ rồi phản bác: il est vrai que… ; cependant…') }],
          checklist: [L('Two nominalisations (l’installation, la réparation…).', 'Hai danh từ hóa (l’installation, la réparation…).'), L('130–170 words.', '130–170 từ.')] },
      ],
    },
    {
      id: 'w48d04-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 6, 60: 9 }, outcomes: ['o-pieges-ecrit'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        mcq('w48d04-c1', 'grammar', 'purpose-concession', L('Which sentence is best in a formal letter?', 'Câu nào tốt nhất trong thư trang trọng?'), ['Malgré son coût, ce projet est utile.', 'Malgré que ça coûte, c’est utile.', 'Ça coûte, mais bon, c’est utile.'], 0, L('malgré + noun, formal vocabulary.', 'malgré + danh từ, từ vựng trang trọng.')),
        mcq('w48d04-c2', 'grammar', 'purpose-concession', L('« Bien qu’il … tard, la médiathèque est encore ouverte. »', '« Bien qu’il … tard, la médiathèque est encore ouverte. »'), ['soit', 'est', 'sera'], 0, L('bien que + subjunctive.', 'bien que + subjonctif.')),
        mcq('w48d04-c3', 'vocabulary', 'culture', L('Jean Moulin was arrested in 1943 at…', 'Năm 1943, Jean Moulin bị bắt ở…'), ['Caluire, near Lyon', 'Marseille', 'the Louvre'], 0, L('21 June 1943.', 'Ngày 21 tháng sáu năm 1943.'), { optionsVi: ['Caluire, gần Lyon', 'Marseille', 'bảo tàng Louvre'] }),
        mcq('w48d04-c4', 'grammar', 'nominalisation', L('« réparer les bancs » → …', '« réparer les bancs » → …'), ['la réparation des bancs', 'réparé les bancs', 'en réparant les bancs'], 0, L('-tion: la réparation (week 45).', '-tion: la réparation (tuần 45).')),
      ],
    },
  ],
};

day.provenance.created = '2026-12-02';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-12-02', by: 'Claude (AI acting as French teacher) + automated QA', notes: "Integration day 4 (writing): the B2 writer's toolbox in a formal letter of support for the market-square project; traps malgré que, bien que + indicative, afin que with the same subject. Culture: Lyon and the Resistance — Jean Moulin arrested at Caluire on 21 June 1943; the CHRD (opened 1992). Review: Moulin « réunit les mouvements sous l'autorité de de Gaulle » (not « pour »); only the Croix-Rousse plateau is in the 4th arrondissement; « la Déportation » is not exile (lưu đày) in Vietnamese; the model had one nominalisation for a task asking two; English left in a French cell; Linh no longer presented as a Croix-Rousse resident (not canon); duplicate words mémoire, soutenir, malgré removed." };

module.exports = day;
