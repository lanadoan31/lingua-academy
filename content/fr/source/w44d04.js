// Week 44 · Day 4 — Grammar and writing: cohesion — avoiding repetition with the « reprise » (pronouns, synonyms and general words: ce plat, cette spécialité), ce dernier / cette dernière, le premier… le second, and the summarising relative « …, ce qui… / ce que… »; a connected article. Culture: the gratin dauphinois and the dinner of 1788 in Valence, the walnuts of Grenoble (AOC 1938), the Dauphiné. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-ce-dernier', fr: 'ce dernier / cette dernière', pos: 'pronoun', ipa: 'sə dɛʁ.nje', en: 'the latter (the last person or thing mentioned)', vi: 'người / cái sau cùng (vừa nhắc đến)',
    ex: { fr: 'Bastien a parlé à Marcel Roux ; ce dernier a promis de venir.', en: 'Bastien spoke to Marcel Roux; the latter promised to come.', vi: 'Bastien đã nói chuyện với Marcel Roux; ông ấy (người sau) hứa sẽ đến.' }, note: L('It removes ambiguity: « il » could be Bastien or Marcel; « ce dernier » is Marcel.', 'Nó tránh mơ hồ: « il » có thể là Bastien hoặc Marcel; « ce dernier » là Marcel.') },
  { id: 'v-specialite', fr: 'spécialité', pos: 'noun', gender: 'f', article: 'la', plural: 'spécialités', ipa: 'spe.sja.li.te', en: 'speciality (a typical dish)', vi: 'đặc sản',
    ex: { fr: 'Le gratin dauphinois est une spécialité du Dauphiné.', en: 'Gratin dauphinois is a speciality of the Dauphiné.', vi: 'Gratin dauphinois là đặc sản của vùng Dauphiné.' }, note: null },
  { id: 'v-noix', fr: 'noix', pos: 'noun', gender: 'f', article: 'la', plural: 'noix', ipa: 'nwa', en: 'walnut; nut', vi: 'quả óc chó',
    ex: { fr: 'La noix de Grenoble a une appellation d’origine depuis 1938.', en: 'The Grenoble walnut has had a protected designation of origin since 1938.', vi: 'Quả óc chó Grenoble có chứng nhận xuất xứ từ năm 1938.' }, note: L('Same form in the plural; x is silent.', 'Số nhiều giữ nguyên; chữ x câm.') },
  { id: 'v-appellation', fr: 'appellation d’origine', pos: 'noun', gender: 'f', article: 'l’', plural: 'appellations d’origine', ipa: 'a.pɛ.la.sjɔ̃ dɔ.ʁi.ʒin', en: 'designation of origin (a protected regional name)', vi: 'chứng nhận xuất xứ',
    ex: { fr: 'Une appellation d’origine protège le nom d’un produit et sa région.', en: 'A designation of origin protects the name of a product and its region.', vi: 'Chứng nhận xuất xứ bảo vệ tên một sản phẩm và vùng của nó.' }, note: L('Often shortened to AOC (appellation d’origine contrôlée) or AOP.', 'Thường viết tắt là AOC (appellation d’origine contrôlée) hoặc AOP.') },
  { id: 'v-repetition-eviter', fr: 'éviter une répétition', pos: 'expression', ipa: 'e.vi.te yn ʁe.pe.ti.sjɔ̃', en: 'to avoid repeating a word', vi: 'tránh lặp từ',
    ex: { fr: 'Pour éviter une répétition, on remplace le nom par un pronom.', en: 'To avoid repeating, you replace the noun with a pronoun.', vi: 'Để tránh lặp từ, ta thay danh từ bằng một đại từ.' }, note: L('éviter = to avoid.', 'éviter = tránh.') },
  { id: 'v-cohesion', fr: 'cohérent / cohérente', pos: 'adjective', ipa: 'kɔ.e.ʁɑ̃', en: 'coherent, consistent', vi: 'mạch lạc',
    ex: { fr: 'Un texte cohérent se lit facilement.', en: 'A coherent text is easy to read.', vi: 'Một văn bản mạch lạc thì dễ đọc.' }, note: L('The two vowels o-é are said separately: [kɔ.e.ʁɑ̃].', 'Hai nguyên âm o-é đọc tách rời: [kɔ.e.ʁɑ̃].') },
];

const day = {
  ...meta(44, 4, 'b2', L('« Ce dernier… » — writing a connected text', '« Ce dernier… » — viết một văn bản mạch lạc')),
  prerequisites: ['fr-b2-w44-d03'],
  outcomes: [
    { id: 'o-reprise', ...L('Avoid repetition with pronouns, synonyms and general words (ce plat, cette spécialité), ce dernier / cette dernière, le premier… le second, and a summarising « ce qui… / ce que… ».', 'Tránh lặp từ bằng đại từ, từ đồng nghĩa và từ khái quát (ce plat, cette spécialité), ce dernier / cette dernière, le premier… le second, và mệnh đề tóm ý « ce qui… / ce que… ».') },
    { id: 'o-article', ...L('Write a short, connected article of three paragraphs.', 'Viết một bài báo ngắn, mạch lạc, ba đoạn.') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w44d04-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 6, 60: 8 }, outcomes: ['o-reprise'],
      title: L('New words: a speciality, a walnut, a latter', 'Từ mới: đặc sản, quả óc chó, « người sau »'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w44d04-v-match', 'vocabulary', 'cohesion', L('Match each word with its meaning.', 'Nối mỗi từ với nghĩa của nó.'),
          [['ce dernier', L('the latter', 'người / cái sau cùng')], ['la spécialité', L('speciality', 'đặc sản')], ['la noix', L('walnut', 'quả óc chó')], ['l’appellation d’origine', L('designation of origin', 'chứng nhận xuất xứ')], ['cohérent', L('coherent', 'mạch lạc')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w44d04-v-e1', 'vocabulary', 'cohesion', L('« Linh a écrit à Thu ; cette dernière était à Paris. » Who was in Paris?', '« Linh a écrit à Thu ; cette dernière était à Paris. » Ai ở Paris?'), ['Linh', 'both', 'Thu'], 2, L('cette dernière = the last one mentioned: Thu.', 'cette dernière = người được nhắc sau cùng: Thu.'), { optionsVi: ['Linh', 'cả hai', 'Thu'] }),
      ],
    },
    {
      id: 'w44d04-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 13, 60: 17 }, outcomes: ['o-reprise'],
      title: L('Grammar: the art of not repeating', 'Ngữ pháp: nghệ thuật không lặp từ'),
      grammarTopic: { id: 'g-cohesion-b2', level: 'b2', title: L('Cohesion: the reprise (pronoun, synonym, general word), ce dernier, le premier… le second, summarising « ce qui / ce que »', 'Liên kết văn bản: phép thế (đại từ, từ đồng nghĩa, từ khái quát), ce dernier, le premier… le second, mệnh đề tóm ý « ce qui / ce que »') },
      steps: [
        info('w44d04-g-i1', L('French teachers hate repetition', 'Giáo viên Pháp rất ghét lặp từ'), [
          { t: 'objective', text: L('In a French text, the same noun three times in three sentences sounds poor. Good writers change the form each time: a pronoun, a synonym, a more general word. In week 39 you met la reprise with celui-ci; today you complete the toolbox.', 'Trong văn bản tiếng Pháp, một danh từ lặp ba lần trong ba câu nghe rất kém. Người viết giỏi thay đổi hình thức mỗi lần: một đại từ, một từ đồng nghĩa, một từ khái quát hơn. Ở tuần 39 bạn đã gặp phép thế với celui-ci; hôm nay bạn hoàn thiện hộp công cụ.') },
          { t: 'table', head: [L('Tool', 'Công cụ'), L('Example', 'Ví dụ')], rows: [
            [L('pronoun', 'đại từ'), 'Le gratin dauphinois est simple. Il ne contient pas de fromage.'],
            [L('synonym or general word', 'từ đồng nghĩa hoặc từ khái quát'), 'Le gratin dauphinois… Ce plat… Cette spécialité…'],
            [L('ce dernier / cette dernière (the last one mentioned)', 'ce dernier / cette dernière (người / vật vừa nhắc sau cùng)'), 'Bastien a appelé Marcel Roux ; ce dernier a promis de venir.'],
            [L('le premier… le second / l’un… l’autre', 'le premier… le second / l’un… l’autre'), 'Minh et Bastien présentent deux joyaux : le premier a parlé du Mont, le second parlera du gratin.'],
            [L('a summarising ce qui / ce que', 'ce qui / ce que tóm ý'), 'Le gratin n’a pas de fromage, ce qui surprend beaucoup de touristes.']] },
          { t: 'p', text: L('The summarising « …, ce qui… » refers to the whole previous idea, not to one noun: « Il a plu toute la journée, ce qui a rempli la médiathèque. » Compare: « …, qui » refers to the noun just before.', '« …, ce qui… » tóm ý chỉ toàn bộ ý trước đó, không chỉ một danh từ: « Il a plu toute la journée, ce qui a rempli la médiathèque. » So sánh: « …, qui » chỉ danh từ ngay trước đó.') },
          { t: 'p', text: L('Culture inside the grammar: the gratin dauphinois comes from the Dauphiné, the old province around Grenoble. The menu of a dinner given in 1788 in Valence is often cited as one of its first written mentions. And the walnuts of Grenoble received an appellation d’origine in 1938 — among the very first fruits to be protected this way.', 'Văn hóa trong ngữ pháp: gratin dauphinois đến từ Dauphiné, tỉnh cũ quanh Grenoble. Thực đơn của một bữa tối năm 1788 ở Valence thường được nhắc đến như một trong những ghi chép đầu tiên về món này. Còn quả óc chó Grenoble được chứng nhận xuất xứ năm 1938 — thuộc những loại quả đầu tiên được bảo vệ theo cách này.') },
          { t: 'mistakes', rows: [
            ['Le gratin est simple. Le gratin n’a pas de fromage. Le gratin est délicieux.', 'Le gratin est simple. Il n’a pas de fromage, et ce plat est délicieux.', L('Vary the form: pronoun, general word.', 'Thay đổi hình thức: đại từ, từ khái quát.')],
            ['Il a plu, qui a rempli la salle.', 'Il a plu, ce qui a rempli la salle.', L('A whole idea → ce qui.', 'Cả một ý → ce qui.')]] },
        ]),
        mcq('w44d04-g-e1', 'grammar', 'cohesion', L('« Bastien a écrit à Marcel Roux ; … a répondu tout de suite. » (Marcel answered)', '« Bastien a écrit à Marcel Roux ; … a répondu tout de suite. » (Marcel trả lời)'), ['il', 'le premier', 'ce dernier'], 2, L('ce dernier = Marcel, the last one mentioned. « il » would be ambiguous.', 'ce dernier = Marcel, người được nhắc sau cùng. « il » sẽ gây mơ hồ.')),
        mcq('w44d04-g-e2', 'grammar', 'cohesion', L('« Le gratin n’a pas de fromage, … étonne souvent les touristes. »', '« Le gratin n’a pas de fromage, … étonne souvent les touristes. » (Gratin không có phô mai, điều đó thường làm du khách ngạc nhiên.)'), ['qui', 'ce qui', 'ce que'], 1, L('The whole idea is the subject → ce qui.', 'Cả ý là chủ ngữ → ce qui.')),
        mcq('w44d04-g-e3', 'grammar', 'cohesion', L('« Il n’y a pas de fromage dans le gratin, … Bastien répète à chaque repas. »', '« Il n’y a pas de fromage dans le gratin, … Bastien répète à chaque repas. » (Không có phô mai trong gratin, điều mà Bastien nhắc lại ở mỗi bữa ăn.)'), ['ce qui', 'ce que', 'ce dont'], 1, L('The idea is the object of répéter → ce que.', 'Ý đó là tân ngữ của répéter → ce que.')),
        text('w44d04-g-e4', 'grammar', 'cohesion', L('Avoid the repetition with a general word: « Le gratin dauphinois est simple. ___ plat demande seulement des pommes de terre, du lait et de la crème. » (one word)', 'Tránh lặp với từ khái quát: « Le gratin dauphinois est simple. ___ plat demande seulement des pommes de terre, du lait et de la crème. » (một từ)'), ['Ce'], L('ce plat = this dish.', 'ce plat = món này.'), { frame: '___ plat demande seulement des pommes de terre, du lait et de la crème.' }),
        mcq('w44d04-g-e4b', 'grammar', 'cohesion', L('« Mei et Minh ont présenté deux joyaux : … Versailles, … le Mont-Saint-Michel. »', '« Mei et Minh ont présenté deux joyaux : … Versailles, … le Mont-Saint-Michel. » (Mei và Minh đã giới thiệu hai báu vật: người thứ nhất Versailles, người thứ hai Mont-Saint-Michel.)'), ['la première… le second', 'le premier… la seconde', 'ce dernier… cette dernière'], 0, L('la première = Mei (f.), le second = Minh (m.).', 'la première = Mei (giống cái), le second = Minh (giống đực).')),
        order('w44d04-g-e5', 'grammar', 'cohesion', L('Put in order: “It rained, which filled the room.”', 'Sắp xếp: “Trời mưa, điều đó làm phòng kín chỗ.”'),
          ['Il a plu,', 'ce qui', 'a rempli', 'la salle.'], L(', ce qui… sums up the previous idea.', ', ce qui… tóm lại ý trước đó.'), ['a rempli', 'la salle.', 'Il a plu,', 'ce qui']),
        match('w44d04-g-e6', 'grammar', 'cohesion', L('Match each word with a general word that can replace it.', 'Nối mỗi từ với một từ khái quát có thể thay thế.'),
          [['le gratin dauphinois', L('ce plat', 'ce plat')], ['le Mont-Saint-Michel', L('ce monument', 'ce monument')], ['Grenoble', L('la ville', 'la ville')], ['la noix', L('ce fruit', 'ce fruit')]],
          L('A general word avoids repetition and keeps the reader on track.', 'Từ khái quát giúp tránh lặp và giữ mạch cho người đọc.')),
        mcq('w44d04-g-e7', 'grammar', 'relatives', L('Review (Monday): « Le plat dans … on met de l’ail s’appelle un gratin. »', 'Ôn (thứ hai): « Le plat dans … on met de l’ail s’appelle un gratin. » (Món mà người ta cho tỏi vào gọi là gratin.)'), ['lequel', 'laquelle', 'quoi'], 0, L('le plat (masculine singular) → dans lequel.', 'le plat (giống đực số ít) → dans lequel.')),
      ],
    },
    {
      id: 'w44d04-read', type: 'reading', skill: 'reading', minutes: { 45: 8, 60: 10 }, outcomes: ['o-reprise'],
      title: L('Reading: Bastien’s draft, rewritten', 'Đọc: bản nháp của Bastien, được viết lại'),
      steps: [
        { id: 'w44d04-r-d1', kind: 'dialogue', heading: L('« Tu répètes “gratin” à chaque phrase ! »', '« Cậu lặp chữ “gratin” ở mỗi câu! »'), context: L('Thursday 26 August, 18 h 30, at Linh’s flat. Bastien gives his talk next Tuesday and reads Linh his first paragraph.', 'Thứ năm, ngày 26 tháng tám, 18 giờ 30, ở căn hộ của Linh. Thứ ba tới Bastien có bài nói, anh đọc cho Linh nghe đoạn đầu.'), lines: [
          { sp: 'Bastien', fr: '« Le gratin dauphinois est un gratin de pommes de terre. Le gratin dauphinois n’a pas de fromage. Le gratin dauphinois vient du Dauphiné… »', en: '“Gratin dauphinois is a potato gratin. Gratin dauphinois has no cheese. Gratin dauphinois comes from the Dauphiné…”', vi: '« Gratin dauphinois là món khoai tây nướng gratin. Gratin dauphinois không có phô mai. Gratin dauphinois đến từ Dauphiné… »' },
          { sp: 'Linh', fr: 'Stop ! Tu répètes « gratin » à chaque phrase. Mme Dubois dirait : « Pensez à la reprise ! » Utilise « il », « ce plat », « cette spécialité ».', en: 'Stop! You repeat “gratin” in every sentence. Mme Dubois would say: “Think of the reprise!” Use “il”, “ce plat”, “cette spécialité”.', vi: 'Dừng lại! Cậu lặp chữ « gratin » ở mỗi câu. Cô Dubois sẽ nói: « Hãy nghĩ đến phép thế! » Dùng « il », « ce plat », « cette spécialité » đi.' },
          { sp: 'Bastien', fr: 'Et pour ma grand-mère et la tienne ? « Ma grand-mère a appelé ta grand-mère ; elle lui a donné la recette. » Qui a donné la recette à qui ?', en: 'And for my grandmother and yours? “My grandmother called your grandmother; she gave her the recipe.” Who gave the recipe to whom?', vi: 'Còn bà mình và bà cậu thì sao? « Bà mình gọi cho bà cậu; bà ấy đưa cho bà ấy công thức. » Ai đưa công thức cho ai?' },
          { sp: 'Linh', fr: 'Exactement le problème ! Écris : « Ma grand-mère a appelé celle de Linh ; cette dernière a noté la recette en français. »', en: 'Exactly the problem! Write: “My grandmother called Linh’s; the latter wrote down the recipe in French.”', vi: 'Đúng là vấn đề đó! Viết thế này: « Bà mình gọi cho bà của Linh; bà ấy (người sau) ghi lại công thức bằng tiếng Pháp. »' }],
          glossary: [['penser à', L('to think of', 'nghĩ đến')], ['noter', L('to write down', 'ghi lại')]] },
        mcq('w44d04-r-q1', 'reading', 'cohesion', L('In Linh’s sentence, who wrote down the recipe in French?', 'Trong câu của Linh, ai đã ghi lại công thức bằng tiếng Pháp?'), ['Bastien’s grandmother', 'Linh’s grandmother', 'Linh'], 1, L('cette dernière = the last one mentioned: celle de Linh. (True to the story: she wrote the gratin recipe down in French in July.)', 'cette dernière = người được nhắc sau cùng: bà của Linh. (Đúng với câu chuyện: bà đã ghi công thức gratin bằng tiếng Pháp vào tháng bảy.)'), { optionsVi: ['Bà của Bastien', 'Bà của Linh', 'Linh'] }),
        { id: 'w44d04-r-text1', kind: 'reading', heading: L('Bastien’s paragraph, version 2', 'Đoạn văn của Bastien, bản 2'), words: 90, origin: 'original',
          intro: L('After Linh’s advice.', 'Sau lời khuyên của Linh.'),
          paras: [
            'Le gratin dauphinois est un plat de pommes de terre cuites au four avec du lait, de la crème et un peu d’ail. Il ne contient pas de fromage, ce qui étonne beaucoup de touristes. Cette spécialité vient du Dauphiné, l’ancienne province dont Grenoble était la capitale. On cite souvent le menu d’un dîner donné en 1788 à Valence comme l’une de ses premières mentions écrites. Ma grand-mère a appelé celle de Linh ; cette dernière a noté la recette en français, ce que je trouve très émouvant.'],
          annotations: {} },
        mcq('w44d04-r-q2', 'reading', 'cohesion', L('How many times does the word « gratin » appear in version 2?', 'Trong bản 2, chữ « gratin » xuất hiện mấy lần?'), ['once', 'three times', 'six times'], 0, L('Replaced by il, cette spécialité and ses.', 'Được thay bằng il, cette spécialité và ses.'), { optionsVi: ['một lần', 'ba lần', 'sáu lần'] }),
        mcq('w44d04-r-q3', 'reading', 'cohesion', L('« Il ne contient pas de fromage, ce qui étonne beaucoup de touristes. » What astonishes the tourists?', '« Il ne contient pas de fromage, ce qui étonne beaucoup de touristes. » Điều gì làm du khách ngạc nhiên?'), ['the cheese', 'the fact that there is no cheese', 'the potatoes'], 1, L('ce qui sums up the whole idea.', 'ce qui tóm lại cả ý.'), { optionsVi: ['phô mai', 'việc không có phô mai', 'khoai tây'] }),
        mcq('w44d04-r-q4', 'reading', 'culture', L('What does Bastien say about the year 1788?', 'Bastien nói gì về năm 1788?'), ['The gratin was invented by a king', 'The menu of a dinner in Valence is often cited as one of the first written mentions of the gratin', 'Grenoble became French'], 1, L('On cite souvent… — a hedged historical fact.', 'Người ta thường nhắc… — một sự kiện lịch sử được nói thận trọng.'), { optionsVi: ['Món gratin do một vị vua nghĩ ra', 'Một bữa tối ở Valence thường được nhắc là một trong những ghi chép đầu tiên về gratin', 'Grenoble trở thành của Pháp'] }),
      ],
    },
    {
      id: 'w44d04-produce', type: 'production', skill: 'writing', minutes: { 45: 12, 60: 16 }, outcomes: ['o-article', 'o-reprise'],
      title: L('Writing: an article for the Petit Journal', 'Viết: một bài báo cho Petit Journal'),
      steps: [
        info('w44d04-w-plan', L('Plan before you write', 'Lập dàn ý trước khi viết'), [
          { t: 'table', head: [L('Paragraph', 'Đoạn'), L('Content', 'Nội dung'), L('Tools', 'Công cụ')], rows: [
            [L('1. Present', '1. Giới thiệu'), L('what the dish or place is', 'món ăn hay địa điểm đó là gì'), L('a relative with lequel / dont; a participle', 'mệnh đề quan hệ với lequel / dont; một phân từ')],
            [L('2. History', '2. Lịch sử'), L('where it comes from; a hedged fact', 'nguồn gốc; một sự kiện được nói thận trọng'), L('on cite souvent… · selon… + conditionnel', 'on cite souvent… · selon… + conditionnel')],
            [L('3. Today', '3. Ngày nay'), L('why people still love it', 'vì sao người ta vẫn yêu thích'), L('ce qui / ce que; ce dernier', 'ce qui / ce que; ce dernier')]] },
        ]),
        { id: 'w44d04-w1', kind: 'write', skill: 'writing',
          prompt: L('Write a short article for the Petit Journal (140–180 words, three paragraphs) about a regional dish from France or from your country. Never repeat the dish’s name twice in a row: use a pronoun, ce plat / cette spécialité, ce dernier / cette dernière, and at least one summarising « …, ce qui… » or « …, ce que… ». Add one relative with a preposition (dans lequel, auquel…).', 'Viết một bài báo ngắn cho Petit Journal (140–180 từ, ba đoạn) về một món ăn vùng miền của Pháp hoặc của nước bạn. Không bao giờ lặp tên món hai lần liền: dùng đại từ, ce plat / cette spécialité, ce dernier / cette dernière, và ít nhất một mệnh đề tóm ý « …, ce qui… » hoặc « …, ce que… ». Thêm một mệnh đề quan hệ có giới từ (dans lequel, auquel…).'),
          model: 'Le bánh xèo est une grande crêpe vietnamienne, très fine, dans laquelle on met de la viande et des légumes. On la mange avec des herbes et une sauce au poisson. Ce plat est très populaire dans le sud du Viêt Nam.\n\nSon nom viendrait du bruit de la pâte dans la poêle chaude : « xèo ! », ce qui fait toujours rire les enfants. Selon ma mère, chaque famille aurait sa recette ; celle de ma mère vient de ma grand-mère, et cette dernière l’a apprise de sa propre mère.\n\nAujourd’hui, on trouve cette spécialité dans les restaurants vietnamiens de Lyon, ce qui fait plaisir aux étudiants loin de chez eux. Les jours de pluie, beaucoup de familles vietnamiennes en préparent à la maison, car ce plat se partage. Mon conseil : mangez-la avec les doigts, comme au Viêt Nam. C’est une façon de manger à laquelle les Français ne pensent pas toujours !',
          hints: [{ re: "(?<![a-zà-ÿœ])(ce plat|cette spécialité|ce monument|ce lieu|cette recette)(?![a-zà-ÿœ])", label: L('A general word.', 'Một từ khái quát.'), miss: L('Replace the name with ce plat / cette spécialité.', 'Thay tên bằng ce plat / cette spécialité.') },
            { re: "(?<![a-zà-ÿœ])(ce dernier|cette dernière|ces derniers|ces dernières)(?![a-zà-ÿœ])", label: L('ce dernier / cette dernière.', 'ce dernier / cette dernière.'), miss: L('Use ce dernier / cette dernière once.', 'Dùng ce dernier / cette dernière một lần.') },
            { re: ", ce (qui|que|qu[’'])", label: L('A summarising ce qui / ce que.', 'Một ce qui / ce que tóm ý.'), miss: L('Add « …, ce qui… » or « …, ce que… ».', 'Thêm « …, ce qui… » hoặc « …, ce que… ».') },
            { re: "(?<![a-zà-ÿœ])(lequel|laquelle|lesquels|lesquelles|auquel|auxquels|auxquelles|duquel)(?![a-zà-ÿœ])", label: L('A relative with a preposition.', 'Mệnh đề quan hệ có giới từ.'), miss: L('Add dans lequel / à laquelle…', 'Thêm dans lequel / à laquelle…') }],
          checklist: [L('Never the same noun in two sentences in a row.', 'Không lặp một danh từ ở hai câu liền nhau.'), L('ce qui = subject; ce que = object.', 'ce qui = chủ ngữ; ce que = tân ngữ.'), L('Three paragraphs; 140–180 words.', 'Ba đoạn; 140–180 từ.')] },
      ],
    },
    {
      id: 'w44d04-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 6, 60: 9 }, outcomes: ['o-reprise'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        mcq('w44d04-c1', 'grammar', 'cohesion', L('« Linh a présenté Bastien à Marcel Roux ; … était ravi de le rencontrer. » (Marcel)', '« Linh a présenté Bastien à Marcel Roux ; … était ravi de le rencontrer. » (Marcel)'), ['ce dernier', 'le premier', 'celle-ci'], 0, L('The last one mentioned: Marcel → ce dernier.', 'Người được nhắc sau cùng: Marcel → ce dernier.')),
        mcq('w44d04-c2', 'grammar', 'cohesion', L('« Il a raté le train, … l’a mis en retard. »', '« Il a raté le train, … l’a mis en retard. » (Anh lỡ tàu, điều đó làm anh trễ.)'), ['qui', 'ce qui', 'ce que'], 1, L('The whole idea → ce qui.', 'Cả ý → ce qui.')),
        mcq('w44d04-c3', 'vocabulary', 'culture', L('Since when do the walnuts of Grenoble have an appellation d’origine?', 'Quả óc chó Grenoble có chứng nhận xuất xứ từ khi nào?'), ['1788', '1938', '1998'], 1, L('1938 — among the first fruits protected this way.', 'Năm 1938 — thuộc những loại quả đầu tiên được bảo vệ như vậy.')),
        mcq('w44d04-c4', 'grammar', 'participles', L('Review (Wednesday): « … au XIXe siècle, la flèche domine la baie. » (construire)', 'Ôn (thứ tư): « … au XIXe siècle, la flèche domine la baie. » (construire) (Được xây vào thế kỷ XIX, ngọn tháp nhọn nhìn xuống vịnh.)'), ['Construite', 'Construit', 'Construisant'], 0, L('Participe passé agreeing with la flèche.', 'Phân từ quá khứ hợp với la flèche.')),
      ],
    },
  ],
};

day.provenance.created = '2026-12-02';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-12-02', by: 'Claude (AI acting as French teacher) + automated QA', notes: "Cohesion: the reprise (pronoun, general word), ce dernier, le premier… le second, summarising ce qui / ce que; a connected article. Story: Linh helps Bastien rewrite his gratin paragraph (Thursday 26 August). Culture: the gratin dauphinois (the menu of a 1788 dinner in Valence often cited), the Dauphiné, Grenoble walnuts (AOC 1938). Review: Bastien had not yet spoken (talk on the 31st) → « le second parlera du gratin »; « six fois » contradicted the draft shown → à chaque phrase; the model was under 140 words and its « ce que » referred to one noun (against the lesson's rule) — rewritten and lengthened; a dinner is not a written mention → its menu; crevettes, frais, imiter, la sienne, tenir de (untaught) replaced; English-mixed table cells made bilingual; answers balanced." };

module.exports = day;
