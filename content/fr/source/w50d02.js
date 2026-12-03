// Week 50 · Day 2 — DELF B2 preparation, listening and pronunciation: an interview of about five minutes heard twice, following the official procedure of one listening format (FEI: 1 minute to read the questions, first listening, 3 minutes to answer, second listening, 5 more minutes); identifying each speaker's position. Pronunciation: negation without « ne » in spoken French (c'est pas, j'ai jamais, y a pas) — still negative. Story: Tuesday 5 October, Bastien and Linh listen to an architecture podcast. Culture: the Cité de Carcassonne, restored from the mid-nineteenth century by Viollet-le-Duc, whose pointed slate roofs were criticised; on UNESCO's World Heritage list since 1997. DELF facts: docs/DELF_B2_FACTS.md. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-rempart', fr: 'rempart', pos: 'noun', gender: 'm', article: 'le', plural: 'remparts', ipa: 'ʁɑ̃.paʁ', en: 'rampart, city wall', vi: 'tường thành',
    ex: { fr: 'Les remparts de Carcassonne font près de trois kilomètres.', en: 'Carcassonne’s ramparts are nearly three kilometres long.', vi: 'Tường thành Carcassonne dài gần ba cây số.' }, note: L('Usually plural: les remparts.', 'Thường dùng số nhiều: les remparts.') },
  { id: 'v-restaurer', fr: 'restaurer', pos: 'verb', ipa: 'ʁɛs.to.ʁe', en: 'to restore (a building)', vi: 'trùng tu',
    ex: { fr: 'Viollet-le-Duc a restauré la Cité.', en: 'Viollet-le-Duc restored the Cité.', vi: 'Viollet-le-Duc đã trùng tu khu thành cổ.' }, note: L('The noun: la restauration — also the catering / restaurant trade. Context decides.', 'Danh từ: la restauration — cũng có nghĩa « ngành nhà hàng ». Ngữ cảnh quyết định.') },
  { id: 'v-toit', fr: 'toit', pos: 'noun', gender: 'm', article: 'le', plural: 'toits', ipa: 'twa', en: 'roof', vi: 'mái nhà',
    ex: { fr: 'Les toits pointus en ardoise ont fait scandale.', en: 'The pointed slate roofs caused a scandal.', vi: 'Những mái nhọn lợp đá phiến đã gây tai tiếng.' }, note: L('l’ardoise (f.) = slate; pointu = pointed.', 'l’ardoise (giống cái) = đá phiến lợp mái; pointu = nhọn.') },
  { id: 'v-fidele', fr: 'fidèle', pos: 'adjective', ipa: 'fi.dɛl', en: 'faithful, true (to)', vi: 'trung thành, đúng với',
    ex: { fr: 'Cette restauration est-elle fidèle au Moyen Âge ?', en: 'Is this restoration faithful to the Middle Ages?', vi: 'Việc trùng tu này có đúng với thời Trung Cổ không?' }, note: L('fidèle à + noun.', 'fidèle à + danh từ.') },
];

const day = {
  ...meta(50, 2, 'b2', L('Five minutes, heard twice — Carcassonne', 'Năm phút, nghe hai lần — Carcassonne')),
  prerequisites: ['fr-delf-b2-w50-d01'],
  outcomes: [
    { id: 'o-ecoute-longue', ...L('Follow an interview heard twice, with the steps of the five-minute format, and answer in the order of the recording.', 'Theo dõi một cuộc phỏng vấn nghe hai lần, theo các bước của hình thức bản ghi 5 phút, và trả lời theo thứ tự bản ghi.') },
    { id: 'o-negation-orale', ...L('Understand negation without « ne » in spoken French.', 'Hiểu câu phủ định không có « ne » trong tiếng Pháp nói.') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w50d02-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 5, 60: 7 }, outcomes: ['o-ecoute-longue'],
      title: L('New words: a medieval city', 'Từ mới: một thành phố thời Trung Cổ'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w50d02-v-match', 'vocabulary', 'culture', L('Match each word with its meaning.', 'Nối mỗi từ với nghĩa của nó.'),
          [['le rempart', L('city wall', 'tường thành')], ['restaurer', L('to restore', 'trùng tu')], ['le toit', L('roof', 'mái nhà')], ['fidèle', L('faithful', 'trung thành, đúng với')], ['l’invité', L('guest (review, week 40)', 'khách mời (ôn, tuần 40)')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
      ],
    },
    {
      id: 'w50d02-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 7, 60: 9 }, outcomes: ['o-negation-orale'],
      title: L('Spoken negation: the missing « ne »', 'Phủ định khi nói: chữ « ne » biến mất'),
      grammarTopic: { id: 'g-negation-orale', level: 'b2', title: L('Negation in spoken French: « ne » is often dropped (c’est pas, j’ai jamais, y a plus personne); the meaning stays negative; write « ne » in formal texts', 'Phủ định trong tiếng Pháp nói: « ne » thường bị lược (c’est pas, j’ai jamais, y a plus personne); nghĩa vẫn là phủ định; khi viết trang trọng phải có « ne »') },
      steps: [
        info('w50d02-g-i1', L('Heard and written', 'Khi nghe và khi viết'), [
          { t: 'table', head: [L('Heard (familiar or everyday speech)', 'Nghe (lời nói thân mật hoặc thông thường)'), L('Written (formal)', 'Viết (trang trọng)')], rows: [
            ['C’est pas fidèle.', 'Ce n’est pas fidèle.'],
            ['J’ai jamais vu ça.', 'Je n’ai jamais vu cela.'],
            ['Y a plus personne.', 'Il n’y a plus personne.'],
            ['Il est pas d’accord.', 'Il n’est pas d’accord.']] },
          { t: 'p', text: L('In interviews, even educated speakers often drop « ne »: listen for pas, jamais, plus, rien, personne. In the written test, always write « ne » (week 45: register).', 'Trong các cuộc phỏng vấn, ngay cả người có học vấn cũng thường lược « ne »: hãy chú ý pas, jamais, plus, rien, personne. Trong bài thi viết, luôn viết « ne » (tuần 45: văn phong).') },
        ]),
        mcq('w50d02-g-e1', 'grammar', 'negation', L('« C’est pas très fidèle, cette restauration. » The speaker thinks the restoration is…', '« C’est pas très fidèle, cette restauration. » Người nói nghĩ việc trùng tu…'), ['very faithful', 'not very faithful', 'perfect'], 1, L('pas = negative, even without ne.', 'pas = phủ định, dù không có ne.'), { optionsVi: ['rất đúng', 'không đúng lắm', 'hoàn hảo'] }),
        mcq('w50d02-g-e2', 'grammar', 'register', L('In your DELF written production, you write…', 'Trong bài viết DELF, bạn viết…'), ['Il y a plus de remparts.', 'Y a plus de remparts.', 'Il n’y a plus de remparts.'], 2, L('Formal writing keeps ne. (« Il y a plus de » means « there are more »!)', 'Văn viết trang trọng giữ ne. (« Il y a plus de » nghĩa là « có nhiều hơn »!)')),
        text('w50d02-g-e3', 'grammar', 'negation', L('Rewrite formally, one word missing: « J’ai jamais vu ça. » → « Je ___ jamais vu cela. »', 'Viết lại trang trọng, thiếu một từ: « J’ai jamais vu ça. » → « Je ___ jamais vu cela. »'), ['n’ai'], L('ne + ai → n’ai.', 'ne + ai → n’ai.'), { frame: 'Je ___ jamais vu cela.' }),
      ],
    },
    {
      id: 'w50d02-listen', type: 'listening', skill: 'listening', minutes: { 45: 16, 60: 21 }, outcomes: ['o-ecoute-longue'],
      title: L('Listening: « Carcassonne, vraie ou fausse ? »', 'Nghe: « Carcassonne, thật hay giả? »'),
      steps: [
        info('w50d02-l-i1', L('The procedure of one official format', 'Quy trình của một hình thức thi chính thức'), [
          { t: 'p', text: L('Do as in the format described by FEI: 1 minute to read the questions; listen once; 3 minutes to answer; listen a second time; 5 more minutes to complete your answers. Here, play the dialogue twice and follow the same steps. (This is a practice recording written for this course, not an official one.)', 'Hãy làm như hình thức thi FEI mô tả: 1 phút đọc câu hỏi; nghe lần một; 3 phút trả lời; nghe lần hai; thêm 5 phút để hoàn thành câu trả lời. Ở đây, hãy phát đoạn hội thoại hai lần và làm theo các bước đó. (Đây là bản ghi luyện tập được viết cho khóa học này, không phải bản chính thức.)') },
        ]),
        { id: 'w50d02-l-d1', kind: 'dialogue', heading: L('Podcast « Pierres et passions » — the interview', 'Podcast « Đá và đam mê » — cuộc phỏng vấn'), context: L('Tuesday 5 October, evening. Bastien and Linh listen to an architecture podcast at Bastien’s flat. A presenter interviews an architect specialised in heritage (vous).', 'Tối thứ ba, ngày 5 tháng mười. Bastien và Linh nghe một podcast về kiến trúc ở căn hộ của Bastien. Một người dẫn chương trình phỏng vấn một kiến trúc sư chuyên về di sản (xưng vous).'), lines: [
          { sp: 'La présentatrice', fr: 'Notre invitée travaille sur les monuments anciens. Première question : la Cité de Carcassonne, c’est vraiment le Moyen Âge ?', en: 'Our guest works on old monuments. First question: is the Cité of Carcassonne really the Middle Ages?', vi: 'Khách mời của chúng tôi làm việc với các công trình cổ. Câu hỏi đầu tiên: khu thành cổ Carcassonne có thật sự là thời Trung Cổ không?' },
          { sp: 'L’architecte', fr: 'Oui et non. Les remparts sont pour l’essentiel médiévaux, mais au XIXe siècle, la Cité tombait en ruine. On a même envisagé de la démolir. C’est Viollet-le-Duc qui l’a sauvée : il l’a restaurée à partir des années 1850.', en: 'Yes and no. The ramparts are mostly medieval, but in the nineteenth century the Cité was falling into ruin. People even considered demolishing it. It was Viollet-le-Duc who saved it: he restored it from the 1850s.', vi: 'Vừa đúng vừa không. Tường thành phần lớn có từ thời Trung Cổ, nhưng vào thế kỷ XIX, khu thành cổ đang đổ nát. Người ta thậm chí đã tính phá bỏ nó. Chính Viollet-le-Duc đã cứu nó: ông trùng tu từ những năm 1850.' },
          { sp: 'La présentatrice', fr: 'Et les fameux toits pointus ?', en: 'And the famous pointed roofs?', vi: 'Còn những mái nhọn nổi tiếng thì sao?' },
          { sp: 'L’architecte', fr: 'Ah, les toits ! Viollet-le-Duc a mis de l’ardoise, comme dans le nord de la France. Ses critiques disaient : « C’est pas le Midi, ça ! » En fait, dans la région, on utilisait plutôt des tuiles, avec des toits plus plats. Autrement dit, il a restauré la Cité telle qu’il l’imaginait, pas toujours telle qu’elle était.', en: 'Ah, the roofs! Viollet-le-Duc used slate, as in the north of France. His critics said: “That’s not the South!” Actually, in the region they rather used tiles, with flatter roofs. In other words, he restored the Cité as he imagined it, not always as it was.', vi: 'À, những mái nhà! Viollet-le-Duc đã dùng đá phiến, giống như ở miền bắc nước Pháp. Những người chỉ trích ông nói: « Đây đâu phải miền Nam! » Thực ra, ở vùng này người ta thường dùng ngói, với mái phẳng hơn. Nói cách khác, ông đã trùng tu khu thành cổ theo cách ông tưởng tượng, không phải lúc nào cũng đúng như nó vốn có.' },
          { sp: 'La présentatrice', fr: 'Alors, faut-il lui en vouloir ?', en: 'So should we hold it against him?', vi: 'Vậy có nên trách ông ấy không?' },
          { sp: 'L’architecte', fr: 'Je ne pense pas. Sans lui, il n’y aurait plus rien à visiter. Et l’UNESCO a inscrit la Cité sur la liste du patrimoine mondial en 1997, en tenant compte de cette histoire. Bref, Carcassonne est vraie… et un peu rêvée.', en: 'I don’t think so. Without him there would be nothing left to visit. And UNESCO put the Cité on the World Heritage list in 1997, taking that history into account. In short, Carcassonne is real… and a little dreamt.', vi: 'Tôi không nghĩ vậy. Không có ông, sẽ không còn gì để tham quan. Và UNESCO đã ghi danh khu thành cổ vào danh sách di sản thế giới năm 1997, có tính đến lịch sử ấy. Tóm lại, Carcassonne là thật… và phần nào là mộng tưởng.' },
          { sp: 'Bastien', fr: 'Tu as remarqué ? Elle a dit « c’est pas le Midi », sans « ne ». Mais c’était une citation des critiques.', en: 'Did you notice? She said “c’est pas le Midi”, without “ne”. But it was quoting the critics.', vi: 'Cậu có để ý không? Bà ấy nói « c’est pas le Midi », không có « ne ». Nhưng đó là trích lời những người chỉ trích.' },
          { sp: 'Linh', fr: 'Et « bref » à la fin : la conclusion. J’ai tout noté pendant la deuxième écoute !', en: 'And “bref” at the end: the conclusion. I noted everything during the second listening!', vi: 'Và chữ « bref » ở cuối: phần kết luận. Mình đã ghi lại hết trong lần nghe thứ hai!' }],
          glossary: [['tomber en ruine', L('to fall into ruin', 'đổ nát')], ['envisager de', L('to consider (doing)', 'tính đến việc')], ['l’ardoise', L('slate', 'đá phiến lợp mái')], ['la tuile', L('roof tile', 'ngói')], ['le Midi', L('the South of France', 'miền Nam nước Pháp')], ['en vouloir à quelqu’un', L('to hold it against someone', 'trách ai, giận ai')]] },
        mcq('w50d02-l-q1', 'listening', 'culture', L('1. Who saved the Cité of Carcassonne in the nineteenth century?', '1. Ai đã cứu khu thành cổ Carcassonne vào thế kỷ XIX?'), ['François Ier', 'Viollet-le-Duc', 'UNESCO'], 1, L('He restored it from the 1850s.', 'Ông trùng tu từ những năm 1850.')),
        mcq('w50d02-l-q2', 'listening', 'culture', L('2. What was considered before the restoration?', '2. Trước khi trùng tu, người ta đã tính đến điều gì?'), ['selling it', 'building a museum', 'demolishing the Cité'], 2, L('« On a même envisagé de la démolir. »', '« On a même envisagé de la démolir. » (người ta thậm chí đã tính phá bỏ)'), { optionsVi: ['bán nó', 'xây một bảo tàng', 'phá bỏ khu thành cổ'] }),
        mcq('w50d02-l-q3', 'listening', 'critical-reading', L('3. Why were the roofs criticised?', '3. Vì sao những mái nhà bị chỉ trích?'), ['They were too expensive', 'Slate and pointed roofs belong to the north; the region used flatter tiled roofs', 'They were made of glass'], 1, L('« Autrement dit, il a restauré la Cité telle qu’il l’imaginait. »', '« Autrement dit, il a restauré la Cité telle qu’il l’imaginait. » (ông trùng tu theo cách ông tưởng tượng)'), { optionsVi: ['Chúng quá đắt', 'Đá phiến và mái nhọn thuộc về miền bắc; vùng này dùng mái ngói phẳng hơn', 'Chúng làm bằng kính'] }),
        text('w50d02-l-q4', 'listening', 'exams', L('4. In what year was the Cité put on UNESCO’s World Heritage list? (figures)', '4. Khu thành cổ được ghi vào danh sách di sản thế giới của UNESCO năm nào? (chữ số)'), ['1997', 'en 1997', 'En 1997'], L('« en 1997 ».', '« en 1997 ».'), { frame: '___' }),
        mcq('w50d02-l-q5', 'listening', 'debate', L('5. Does the architect hold Viollet-le-Duc’s choices against him?', '5. Kiến trúc sư có trách những lựa chọn của Viollet-le-Duc không?'), ['She does not answer', 'Yes, completely', 'No: without him there would be nothing left to visit'], 2, L('« Je ne pense pas. Sans lui, il n’y aurait plus rien à visiter. »', '« Je ne pense pas… » (tôi không nghĩ vậy…)'), { optionsVi: ['Bà không trả lời', 'Có, hoàn toàn', 'Không: không có ông thì sẽ chẳng còn gì để tham quan'] }),
        mcq('w50d02-l-q6', 'listening', 'negation', L('6. « C’est pas le Midi, ça ! » means…', '6. « C’est pas le Midi, ça ! » nghĩa là…'), ['That is the South!', 'That is not the South!', 'The South is far.'], 1, L('Spoken negation without ne.', 'Phủ định khi nói, không có ne.'), { optionsVi: ['Đây là miền Nam!', 'Đây đâu phải miền Nam!', 'Miền Nam ở xa.'] }),
        dictation('w50d02-l-dict1', 'Il a restauré la Cité telle qu’il l’imaginait.', L('telle agrees with la Cité.', 'telle hợp với la Cité.')),
      ],
    },
    {
      id: 'w50d02-pron', type: 'pronunciation', skill: 'pronunciation', minutes: { 45: 7, 60: 9 }, outcomes: ['o-negation-orale'],
      title: L('Pronunciation: hearing a negation', 'Phát âm: nghe ra câu phủ định'),
      steps: [
        info('w50d02-p-i1', L('Listen for the second word', 'Hãy nghe từ thứ hai'), [
          { t: 'p', text: L('Without « ne », the negation rests on one word: pas [pa], plus [ply], jamais [ʒa.mɛ], rien [ʁjɛ̃], personne [pɛʁ.sɔn]. Careful with « plus »: the negative « plus » is [ply] (j’en veux plus = I don’t want any more), while « plus » meaning « more » is often [plys] (j’en veux plus [plys] = I want more).', 'Khi không có « ne », câu phủ định chỉ dựa vào một từ: pas [pa], plus [ply], jamais [ʒa.mɛ], rien [ʁjɛ̃], personne [pɛʁ.sɔn]. Cẩn thận với « plus »: « plus » phủ định đọc [ply] (j’en veux plus = tôi không muốn nữa), còn « plus » nghĩa là « thêm » thường đọc [plys] (j’en veux plus [plys] = tôi muốn thêm).') },
        ]),
        mcq('w50d02-p-e1', 'pronunciation', 'negation', L('Listen. Is the sentence negative?', 'Nghe. Câu này có phải câu phủ định không?'), ['yes', 'no'], 0, L('« J’ai jamais visité Carcassonne » — jamais = never.', '« J’ai jamais visité Carcassonne » — jamais = chưa bao giờ.'), { audio: 'J’ai jamais visité Carcassonne.', optionsVi: ['có', 'không'] }),
        mcq('w50d02-p-e2', 'pronunciation', 'negation', L('Listen. Is the sentence negative?', 'Nghe. Câu này có phải câu phủ định không?'), ['yes', 'no'], 0, L('« Je connais personne ici » — personne = nobody, even without ne.', '« Je connais personne ici » — personne = không ai, dù không có ne.'), { audio: 'Je connais personne ici.', optionsVi: ['có', 'không'] }),
        dictation('w50d02-p-dict1', 'Il n’y aurait plus rien à visiter.', L('Written form: ne… plus rien.', 'Dạng viết: ne… plus rien.')),
      ],
    },
    {
      id: 'w50d02-produce', type: 'production', skill: 'speaking', minutes: { 45: 5, 60: 7 }, outcomes: ['o-ecoute-longue'],
      title: L('Speaking: report the interview', 'Nói: thuật lại cuộc phỏng vấn'),
      steps: [
        { id: 'w50d02-s1', kind: 'speak', skill: 'speaking',
          prompt: L('Report the architect’s position in three sentences, with a reporting verb (week 46) and bref.', 'Thuật lại lập trường của kiến trúc sư trong ba câu, với một động từ thuật lại (tuần 46) và bref.'),
          question: 'Qu’est-ce qu’elle a dit, l’architecte ?', reference: 'Elle reconnaît que Viollet-le-Duc n’a pas toujours été fidèle au Moyen Âge. Cependant, elle souligne que sans lui, la Cité aurait disparu. Bref, pour elle, Carcassonne est vraie et un peu rêvée.' },
        { id: 'w50d02-s2', kind: 'speak', skill: 'speaking', optional45: true,
          prompt: L('Give your opinion: should a restoration be faithful, or can it imagine?', 'Nêu ý kiến của bạn: việc trùng tu nên trung thành với nguyên bản, hay có thể sáng tạo?'),
          question: 'Une restauration doit-elle être fidèle ?', reference: 'À mon avis, elle doit être fidèle autant que possible. Il est vrai qu’on manque parfois de documents ; dans ce cas, il faut le dire aux visiteurs.' },
      ],
    },
    {
      id: 'w50d02-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 5, 60: 7 }, outcomes: ['o-ecoute-longue', 'o-negation-orale'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        mcq('w50d02-c1', 'grammar', 'exams', L('In the « 5-minute recording » format (FEI), after the first listening you have…', 'Ở hình thức « bản ghi 5 phút » (FEI), sau lần nghe đầu bạn có…'), ['3 minutes to answer', 'no time at all', '20 minutes'], 0, L('1 min reading, listening, 3 min, listening, 5 min.', '1 phút đọc, nghe, 3 phút, nghe, 5 phút.'), { optionsVi: ['3 phút để trả lời', 'không có chút thời gian nào', '20 phút'] }),
        mcq('w50d02-c2', 'grammar', 'negation', L('« Y a plus personne. » in formal French is…', '« Y a plus personne. » trong tiếng Pháp trang trọng là…'), ['Il n’y a plus personne.', 'Il y a plus de personnes.', 'Il n’y a personne de plus.'], 0, L('Restore il and ne.', 'Thêm lại il và ne.')),
        mcq('w50d02-c3', 'vocabulary', 'culture', L('Since when has the Cité of Carcassonne been on UNESCO’s list?', 'Khu thành cổ Carcassonne có trong danh sách UNESCO từ khi nào?'), ['1997', '1853', '2018'], 0, L('1997.', '1997.')),
        mcq('w50d02-c4', 'grammar', 'connectors', L('Review (Monday): « Autrement dit… » announces…', 'Ôn (thứ Hai): « Autrement dit… » báo trước…'), ['a reformulation', 'a correction', 'a joke'], 0, L('autrement dit = in other words.', 'autrement dit = nói cách khác.'), { optionsVi: ['một sự diễn đạt lại', 'một sự sửa ý', 'một câu đùa'] }),
      ],
    },
  ],
};

day.provenance.created = '2026-12-02';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-12-02', by: 'Claude (AI acting as French teacher) + automated QA', notes: "Day 2: an interview heard twice following the steps of the five-minute format (1 min, listening, 3 min, listening, 5 min); negation without « ne » in speech. Story: Tuesday 5 October, Bastien and Linh listen to an architecture podcast. Culture: Carcassonne (Viollet-le-Duc from the 1850s, the slate roofs, UNESCO 1997). Review: the recording is not five minutes long (outcome reworded to « the steps of the format »); the ramparts are mostly, not wholly, medieval (Gallo-Roman foundations); « pointu » glossed; a topic label; a vocabulary note on la restauration; Vietnamese wording; a duplicate word removed." };

module.exports = day;
