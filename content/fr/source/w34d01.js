// Week 34 · Day 1 — New grammar and vocabulary: the register system (tu/vous, formal and informal French). AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-formel', fr: 'formel / formelle', pos: 'adjective', ipa: 'fɔʁ.mɛl', en: 'formal', vi: 'trang trọng',
    ex: { fr: 'Avec « vous », « madame » et des phrases complètes, le message est formel.', en: 'With « vous », « madame » and full sentences, the message is formal.', vi: 'Với « vous », « madame » và những câu đầy đủ, tin nhắn mang tính trang trọng.' }, note: null },
  { id: 'v-familier', fr: 'familier / familière', pos: 'adjective', ipa: 'fa.mi.lje', en: 'informal, colloquial', vi: 'thân mật, suồng sã',
    ex: { fr: '« Salut, ça roule ? » — c’est très familier.', en: '“Salut, ça roule?” — that is very informal.', vi: '« Salut, ça roule ? » — rất thân mật.' }, note: L('Feminine familière [fa.mi.ljɛʁ].', 'Giống cái familière [fa.mi.ljɛʁ].') },
  { id: 'v-boulot', fr: 'boulot', pos: 'noun', gender: 'm', article: 'le', plural: 'boulots', ipa: 'bu.lo', en: 'work, job (informal)', vi: 'công việc (thân mật)',
    ex: { fr: 'Le travail au bureau, le boulot au café : deux mots, une vie.', en: 'Le travail at the office, le boulot at the café: two words, one life.', vi: 'Le travail ở văn phòng, le boulot ở quán cà phê: hai từ, một cuộc sống.' }, note: L('The informal twin of le travail — friends only, never in a formal letter.', 'Từ sinh đôi thân mật của le travail — chỉ dùng với bạn bè, không bao giờ trong thư trang trọng.') },
  { id: 'v-chef', fr: 'chef / cheffe', pos: 'noun', gender: 'm', article: 'le', plural: 'chefs', ipa: 'ʃɛf', en: 'boss, head, chief', vi: 'sếp, trưởng',
    ex: { fr: 'Mme Petit est la cheffe du bureau — Linh la vouvoie.', en: 'Mme Petit is the head of the office — Linh says vous to her.', vi: 'Bà Petit là sếp của văn phòng — Linh xưng vous với bà.' }, note: L('Also the kitchen chef — same word, two jobs.', 'Cũng là đầu bếp trưởng — một từ, hai nghề.') },
  { id: 'v-emploi', fr: 'emploi', pos: 'noun', gender: 'm', article: 'l’', plural: 'emplois', ipa: 'ɑ̃.plwa', en: 'job, employment', vi: 'việc làm',
    ex: { fr: 'Omar aime son emploi, mais il rêve de son propre restaurant.', en: 'Omar likes his job, but he dreams of his own restaurant.', vi: 'Omar thích việc làm của mình, nhưng anh ấy mơ về nhà hàng riêng.' }, note: null },
  { id: 'v-salaire', fr: 'salaire', pos: 'noun', gender: 'm', article: 'le', plural: 'salaires', ipa: 'sa.lɛʁ', en: 'salary, pay', vi: 'tiền lương',
    ex: { fr: 'En France, on parle peu de son salaire, même avec ses amis.', en: 'In France, people talk little about their salary, even with friends.', vi: 'Ở Pháp, người ta ít nói về lương của mình, kể cả với bạn bè.' }, note: null },
  { id: 'v-examinateur', fr: 'examinateur / examinatrice', pos: 'noun', gender: 'm', article: 'l’', plural: 'examinateurs', ipa: 'ɛɡ.za.mi.na.tœʁ', en: 'examiner', vi: 'giám khảo',
    ex: { fr: 'À l’oral, on dit vous à l’examinateur — toujours.', en: 'In the oral, you say vous to the examiner — always.', vi: 'Ở bài thi nói, luôn xưng vous với giám khảo.' }, note: null },
];

const day = {
  ...meta(34, 1, 'b1', L('Your French has two outfits', 'Tiếng Pháp của bạn có hai bộ trang phục')),
  prerequisites: ['fr-b1-w33-d06'],
  outcomes: [
    { id: 'o-register-map', ...L('Know who gets tu and who gets vous, and when a situation asks for formal French.', 'Biết ai được xưng tu, ai phải xưng vous, và khi nào tình huống đòi hỏi tiếng Pháp trang trọng.') },
    { id: 'o-register-pairs', ...L('Switch between informal and formal pairs: salut/bonjour, boulot/travail, je veux/je voudrais.', 'Chuyển đổi giữa các cặp thân mật và trang trọng: salut/bonjour, boulot/travail, je veux/je voudrais.') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w34d01-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 6, 60: 8 }, outcomes: ['o-register-pairs'],
      title: L('New words: the world of work', 'Từ mới: thế giới công việc'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w34d01-v-match', 'vocabulary', 'register', L('Match each word with its meaning.', 'Nối mỗi từ với nghĩa của nó.'),
          [['formel', L('formal', 'trang trọng')], ['familier', L('informal', 'thân mật')], ['le boulot', L('work (informal)', 'công việc (thân mật)')],
           ['le chef / la cheffe', L('the boss', 'sếp')], ['l’emploi', L('the job', 'việc làm')], ['le salaire', L('the salary', 'tiền lương')], ['l’examinateur', L('the examiner', 'giám khảo')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w34d01-v-e1', 'vocabulary', 'register', L('Dans une lettre à une entreprise, on écrit…', 'Trong thư gửi một công ty, người ta viết…'), ['le boulot', 'le travail', 'le truc'], 1, L('le travail — boulot stays with friends.', 'le travail — boulot chỉ dành cho bạn bè.')),
        mcq('w34d01-v-e2', 'vocabulary', 'register', L('La personne qui donne le travail au bureau, c’est…', 'Người giao việc ở văn phòng là…'), ['le salaire', 'l’emploi', 'le chef'], 2, L('le chef, la cheffe — like Mme Petit.', 'le chef, la cheffe — như bà Petit.')),
      ],
    },
    {
      id: 'w34d01-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 15, 60: 19 }, outcomes: ['o-register-map', 'o-register-pairs'],
      title: L('Grammar: the register map', 'Ngữ pháp: bản đồ các mức trang trọng'),
      grammarTopic: { id: 'g-register-system', level: 'b1', title: L('Register: tu/vous, formal and informal French', 'Mức trang trọng: tu/vous, tiếng Pháp trang trọng và thân mật') },
      steps: [
        info('w34d01-g-i1', L('Jeans and the Sunday shirt', 'Quần jean và chiếc áo ngày chủ nhật'), [
          { t: 'objective', text: L('Since week 1 you know tu and vous. This week you learn the whole wardrobe: French changes its words, not only its pronouns, when the situation is formal. Same life, two outfits — and choosing the right one is a B1 skill the oral examiner listens for.', 'Từ tuần 1 bạn đã biết tu và vous. Tuần này bạn học cả tủ quần áo: tiếng Pháp thay đổi từ ngữ, không chỉ đại từ, khi tình huống trang trọng. Cùng một cuộc sống, hai bộ trang phục — và chọn đúng bộ là kỹ năng B1 mà giám khảo bài nói lắng nghe.') },
          { t: 'table', head: [L('Informal (friends, family)', 'Thân mật (bạn bè, gia đình)'), L('Formal (work, strangers, exams)', 'Trang trọng (công việc, người lạ, kỳ thi)')], rows: [
            ['Salut ! Ça va ?', 'Bonjour madame. Comment allez-vous ?'],
            ['le boulot · un truc · super', 'le travail · une chose · très bien'],
            ['Je veux un café.', 'Je voudrais un café, s’il vous plaît.'],
            ['Tu peux répéter ?', 'Est-ce que vous pouvez répéter, s’il vous plaît ?'],
            ['Bises · À plus !', 'Cordialement · Bonne journée, madame.']] },
          { t: 'p', text: L('The vous map: strangers, shops and offices, your boss, your teacher (Mme Dubois says vous to her adult students, and they answer vous), anyone older you don’t know — and the examiner next week. The tu map: family, friends, children, and colleagues who offered it. Golden rule: start with vous; moving to tu is the other person’s gift.', 'Bản đồ vous: người lạ, cửa hàng và văn phòng, sếp của bạn, giáo viên của bạn (cô Dubois xưng vous với học viên người lớn, và họ đáp lại bằng vous), người lớn tuổi mà bạn không quen — và giám khảo tuần sau. Bản đồ tu: gia đình, bạn bè, trẻ em, và đồng nghiệp đã đề nghị. Quy tắc vàng: bắt đầu bằng vous; chuyển sang tu là món quà của người kia.') },
          { t: 'mistakes', rows: [
            ['Salut madame Petit !', 'Bonjour, madame.', L('salut is informal — never with the boss.', 'salut là thân mật — không bao giờ dùng với sếp.')],
            ['Je veux un jour de congé.', 'Je voudrais un jour de congé.', L('At work, the conditional dresses the request.', 'Ở nơi làm việc, thức điều kiện khoác áo cho lời đề nghị.')],
            ['Tu peux m’aider, monsieur ?', 'Est-ce que vous pouvez m’aider, monsieur ?', L('monsieur calls for vous.', 'monsieur đi với vous.')]] },
        ]),
        mcq('w34d01-g-e1', 'grammar', 'register', L('À l’oral de la semaine prochaine, avec l’examinateur :', 'Ở bài thi nói tuần sau, với giám khảo:'), ['tu', 'vous', 'tu ou vous'], 1, L('vous — always, both ways.', 'vous — luôn luôn, cả hai chiều.')),
        mcq('w34d01-g-e2', 'grammar', 'register', L('« Salut, ça roule ? » est une salutation…', '« Salut, ça roule ? » là một lời chào…'), ['formelle', 'familière', 'professionnelle'], 1, L('Very informal — friends only.', 'Rất thân mật — chỉ dùng với bạn bè.')),
        text('w34d01-g-e3', 'grammar', 'register', L('Make it formal: « Je veux un jour de congé. » → « Je ___ un jour de congé. »', 'Làm cho trang trọng: « Je veux un jour de congé. » → « Je ___ un jour de congé. »'), ['voudrais', 'aimerais', 'souhaiterais'], L('The week-10 politeness conditional — now a work tool.', 'Thức điều kiện lịch sự của tuần 10 — giờ là công cụ nơi công sở.'), { frame: 'Je ___ un jour de congé.' }),
        mcq('w34d01-g-e4', 'grammar', 'register', L('Un collègue propose : « On se tutoie ? » Cela veut dire :', 'Một đồng nghiệp đề nghị: « On se tutoie ? » Câu đó nghĩa là:'), ['Let’s say tu to each other', 'Let’s work together', 'Let’s have lunch'], 0, L('tutoyer (week 24) — the gift of tu.', 'tutoyer (tuần 24) — món quà tu.'), { optionsVi: ['Mình xưng tu với nhau nhé', 'Mình làm việc cùng nhau nhé', 'Mình đi ăn trưa nhé'] }),
        mcq('w34d01-g-e5', 'grammar', 'register', L('Which sentence belongs in a formal email?', 'Câu nào thuộc về một email trang trọng?'), ['C’est super, merci !', 'À plus !', 'Je vous remercie de votre réponse.'], 2, L('vous + remercier — the formal thank-you.', 'vous + remercier — lời cảm ơn trang trọng.')),
        order('w34d01-g-e6', 'grammar', 'register', L('Put the formal question in order: “Could you repeat, please?”', 'Sắp xếp câu hỏi trang trọng: “Ông/bà có thể nhắc lại không ạ?”'),
          ['Est-ce', 'que', 'vous', 'pouvez', 'répéter', 's’il', 'vous', 'plaît'], L('The full formal shape.', 'Dạng trang trọng đầy đủ.'), ['répéter', 'vous', 'Est-ce', 's’il', 'pouvez', 'que', 'vous', 'plaît'], { alts: [['S’il', 'vous', 'plaît', 'est-ce', 'que', 'vous', 'pouvez', 'répéter']] }),
        mcq('w34d01-g-e7', 'grammar', 'register', L('Mme Dubois dit vous à ses élèves adultes. Les élèves…', 'Cô Dubois xưng vous với học viên người lớn. Các học viên…'), ['disent tu', 'disent vous aussi', 'ne parlent pas'], 1, L('Adult class, both ways vous — her rule since week 1.', 'Lớp người lớn, hai chiều đều vous — quy tắc của cô từ tuần 1.')),
      ],
    },
    {
      id: 'w34d01-listen', type: 'listening', skill: 'listening', minutes: { 45: 12, 60: 16 }, outcomes: ['o-register-map'],
      title: L('Listening: the last class before Wednesday', 'Nghe: buổi học cuối trước thứ tư'),
      steps: [
        { id: 'w34d01-l-d1', kind: 'dialogue', heading: L('Les deux costumes du français', 'Hai bộ trang phục của tiếng Pháp'), context: L('Monday 14 June, in class. Two days before the written exam, Mme Dubois opens the register chapter — the exam’s quiet weapon.', 'Thứ hai, ngày 14 tháng sáu, trong lớp. Hai ngày trước bài thi viết, cô Dubois mở chương về mức trang trọng — vũ khí thầm lặng của kỳ thi.'), lines: [
          { sp: 'Mme Dubois', fr: 'Dernière leçon avant mercredi ! Ce soir, un secret d’examen : le registre. Votre français a deux costumes — le familier pour les amis, le formel pour le travail… et pour l’oral de la semaine prochaine.', en: 'Last lesson before Wednesday! Tonight, an exam secret: register. Your French has two outfits — informal for friends, formal for work… and for next week’s oral.', vi: 'Buổi học cuối trước thứ tư! Tối nay, một bí mật của kỳ thi: mức trang trọng. Tiếng Pháp của các em có hai bộ trang phục — thân mật cho bạn bè, trang trọng cho công việc… và cho bài thi nói tuần sau.' },
          { sp: 'Anna', fr: 'Alors « Salut, ça va ? » à l’examinateur…', en: 'So “Salut, ça va?” to the examiner…', vi: 'Vậy « Salut, ça va ? » với giám khảo…' },
          { sp: 'Mme Dubois', fr: 'Exactement le problème, Anna ! À l’oral : « Bonjour madame » ou « Bonjour monsieur », et vous, du premier au dernier mot.', en: 'Exactly the problem, Anna! In the oral: “Bonjour madame” or “Bonjour monsieur”, and vous, from the first word to the last.', vi: 'Chính xác là vấn đề đó, Anna! Ở bài thi nói: « Bonjour madame » hoặc « Bonjour monsieur », và vous, từ từ đầu tiên đến từ cuối cùng.' },
          { sp: 'Linh', fr: 'Au bureau, je connais ce costume : avec Mme Petit, c’est vous, bonjour madame, je voudrais. Mais au café, avec Karim, tout change — salut, le boulot, un truc !', en: 'At the office I know that outfit: with Mme Petit it’s vous, bonjour madame, je voudrais. But at the café, with Karim, everything changes — salut, le boulot, un truc!', vi: 'Ở văn phòng em biết bộ trang phục đó: với bà Petit là vous, bonjour madame, je voudrais. Nhưng ở quán cà phê, với Karim, mọi thứ thay đổi — salut, le boulot, un truc!' },
          { sp: 'Mme Dubois', fr: 'Parfait, Linh — vous changez de costume sans y penser. Minh, un test : votre chef vous propose « on se tutoie ? ». Vous répondez…', en: 'Perfect, Linh — you change outfits without thinking about it. Minh, a test: your boss offers “on se tutoie?”. You answer…', vi: 'Hoàn hảo, Linh — em thay trang phục mà không cần nghĩ. Minh, một bài kiểm tra: sếp của em đề nghị « on se tutoie ? ». Em trả lời…' },
          { sp: 'Minh', fr: '« Avec plaisir ! » Et après, je peux dire tu. Mais c’est le chef qui ouvre la porte — pas moi.', en: '“With pleasure!” And after that, I can say tu. But the boss opens that door — not me.', vi: '« Avec plaisir ! » Và sau đó, em có thể xưng tu. Nhưng chính sếp là người mở cánh cửa đó — không phải em.' },
          { sp: 'Mme Dubois', fr: 'Exactement. Mercredi, l’écrit ; la semaine prochaine, l’oral en costume formel. Et après tout ça… les glaces. Il paraît qu’un contrat existe.', en: 'Exactly. Wednesday, the written exam; next week, the oral in its formal outfit. And after all that… ice creams. It seems a certain deal exists.', vi: 'Chính xác. Thứ tư là bài thi viết; tuần sau là bài thi nói trong bộ trang phục trang trọng. Và sau tất cả… là kem. Nghe nói có một giao kèo tồn tại.' }],
          glossary: [['le costume', L('the suit; here: the outfit', 'bộ com-lê; ở đây: bộ trang phục')], ['Ça roule ?', L('informal “all good?”', '“ổn cả chứ?” (thân mật)')], ['Il paraît que…', L('It seems that…, word has it that…', 'Nghe nói là…')]] },
        mcq('w34d01-l-q1', 'listening', 'register', L('What is the exam’s « quiet weapon »?', '« Vũ khí thầm lặng » của kỳ thi là gì?'), ['Register — choosing the right outfit', 'Speed', 'Long words'], 0, L('le registre: formal for the exam, informal for friends.', 'mức trang trọng: trang trọng cho kỳ thi, thân mật cho bạn bè.'), { optionsVi: ['Mức trang trọng — chọn đúng bộ trang phục', 'Tốc độ', 'Từ ngữ dài'] }),
        mcq('w34d01-l-q2', 'listening', 'register', L('In the oral, you say vous…', 'Ở bài thi nói, bạn xưng vous…'), ['only at the start', 'if the examiner is old', 'from the first word to the last'], 2, L('du premier au dernier mot.', 'từ từ đầu tiên đến từ cuối cùng.'), { optionsVi: ['chỉ lúc mở đầu', 'nếu giám khảo lớn tuổi', 'từ từ đầu tiên đến từ cuối cùng'] }),
        mcq('w34d01-l-q3', 'listening', 'register', L('Who may open the door to tu at work?', 'Ai được mở cánh cửa sang tu ở nơi làm việc?'), ['The newest colleague', 'Nobody', 'The boss'], 2, L('c’est le chef qui ouvre la porte.', 'chính sếp là người mở cánh cửa.'), { optionsVi: ['Đồng nghiệp mới nhất', 'Không ai cả', 'Sếp'] }),
        mcq('w34d01-l-q4', 'listening', 'exams', L('The week’s programme, selon Mme Dubois:', 'Chương trình của tuần, theo cô Dubois:'), ['Written Wednesday, oral next week — then ice creams', 'Oral Wednesday, written next week', 'No exam at all'], 0, L('mercredi l’écrit, la semaine prochaine l’oral… et les glaces du contrat.', 'thứ tư thi viết, tuần sau thi nói… và kem của giao kèo.'), { optionsVi: ['Thi viết thứ tư, thi nói tuần sau — rồi đến kem', 'Thi nói thứ tư, thi viết tuần sau', 'Không có kỳ thi nào'] }),
        dictation('w34d01-l-dict1', 'Votre français a deux costumes : le familier et le formel.', L('The week in one sentence.', 'Cả tuần trong một câu.')),
      ],
    },
    {
      id: 'w34d01-produce', type: 'production', skill: 'writing', minutes: { 45: 7, 60: 9 }, outcomes: ['o-register-pairs'],
      title: L('Writing and speaking: change the outfit', 'Viết và nói: thay trang phục'),
      steps: [
        { id: 'w34d01-w1', kind: 'write', skill: 'writing',
          prompt: L('Write the same request twice (two or three sentences each): ask a friend to help you move a table (informal — tu, salut), then ask your boss for help with a file (formal — vous, bonjour, je voudrais).', 'Viết cùng một lời nhờ hai lần (mỗi lần hai hoặc ba câu): nhờ một người bạn giúp chuyển cái bàn (thân mật — tu, salut), rồi xin sếp giúp về một hồ sơ (trang trọng — vous, bonjour, je voudrais).'),
          model: 'Salut Hugo ! Tu peux m’aider avec ma table samedi ? Elle est très lourde — je t’offre une pizza après ! — Bonjour madame. Je voudrais dix minutes pour le dossier Garnier, s’il vous plaît. Est-ce que vous pouvez m’aider cet après-midi ? Je vous remercie.',
          hints: [{ re: "(?<![a-zà-ÿœ])(salut|tu peux|tu veux)(?![a-zà-ÿœ])", label: L('The informal outfit.', 'Đã có bộ trang phục thân mật.'), miss: L('Start informal: Salut… tu peux… ?', 'Bắt đầu thân mật: Salut… tu peux… ?') },
            { re: "(?<![a-zà-ÿœ])(je voudrais|vous pouvez|votre aide)(?![a-zà-ÿœ])", label: L('The formal outfit.', 'Đã có bộ trang phục trang trọng.'), miss: L('Then formal: Bonjour madame, je voudrais…', 'Rồi trang trọng: Bonjour madame, je voudrais…') },
            { re: "(?<![a-zà-ÿœ])(s[’\\x27]il vous plaît|je vous remercie)(?![a-zà-ÿœ])", label: L('Formal politeness.', 'Đã có phép lịch sự trang trọng.'), miss: L('Add s’il vous plaît or je vous remercie.', 'Thêm s’il vous plaît hoặc je vous remercie.') }],
          checklist: [L('Same request, two registers.', 'Cùng một lời nhờ, hai mức trang trọng.'), L('tu in the first, vous in the second.', 'tu ở phần đầu, vous ở phần sau.')] },
        { id: 'w34d01-s1', kind: 'speak', skill: 'speaking', optional45: true,
          prompt: L('Say both versions aloud — hear your voice change outfits.', 'Nói to cả hai phiên bản — nghe giọng bạn thay trang phục.'),
          question: 'Alors, la même demande en deux costumes ?', reference: 'Version amis : Salut ! Tu peux m’aider cinq minutes ? Merci, tu es un champion ! Version travail : Bonjour madame. Est-ce que vous auriez cinq minutes pour m’aider, s’il vous plaît ? Je vous remercie beaucoup.' },
      ],
    },
    {
      id: 'w34d01-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 5, 60: 8 }, outcomes: ['o-register-map'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        mcq('w34d01-c1', 'grammar', 'register', L('Au marché, à une vendeuse que vous ne connaissez pas :', 'Ở chợ, với một người bán hàng bạn không quen:'), ['Salut, je veux des fraises !', 'Bonjour madame, je voudrais des fraises, s’il vous plaît.', 'Des fraises !'], 1, L('Stranger + shop = formal outfit.', 'Người lạ + cửa hàng = bộ trang phục trang trọng.')),
        text('w34d01-c2', 'vocabulary', 'register', L('Complete with the informal twin of « le travail » : Après le ___, on va au parc !', 'Hoàn thành với từ sinh đôi thân mật của « le travail »: Après le ___, on va au parc !'), ['boulot'], L('le boulot — with friends only.', 'le boulot — chỉ với bạn bè.'), { frame: 'Après le ___, on va au parc !' }),
        mcq('w34d01-c3', 'grammar', 'relatives', L('Review from week 33: Le registre est la chose … l’examinateur se souvient.', 'Ôn tuần 33: Le registre est la chose … giám khảo nhớ đến.'), ['que', 'dont', 'qui'], 1, L('se souvenir de → dont.', 'se souvenir de → dont.')),
      ],
    },
  ],
};

day.provenance.created = '2026-12-01';

day.provenance.created = '2026-12-01';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-12-01', by: 'Claude (AI acting as French teacher) + automated QA', notes: "diriger and the noun aide caught as untaught and rewritten; examinateur promoted to taught vocabulary after it kept being needed; the Garnier file reused from week-30 canon. The vous map includes the class's own both-ways vous (her rule since week 1) and the golden rule that tu is the other person's gift; the mistakes table bans Salut + boss, undressed je veux and tu + monsieur." };

require('./_culture')(day);
module.exports = day;
