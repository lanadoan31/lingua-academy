// Week 51 · Day 5 — DELF B2 preparation, speaking: a full mock oral as FEI describes it — two subjects drawn, one chosen, 30 minutes of preparation; part 1, monologue suivi (5 to 7 minutes): theme, problématique, plan, arguments with examples, conclusion; part 2, débat (10 to 13 minutes): defend, nuance, concede, ask for a rephrase. Tools: linking the parts of a monologue (Je commencerai par… ; J'en viens maintenant à… ; Pour conclure…), keeping going when you lack a word (paraphrase: c'est une sorte de… ; ce qu'on appelle…). Story: Friday 15 October, 18 h, at Karim's café: Minh's mock oral, Linh plays the examiner, Mei keeps time. Culture: Auguste Escoffier — Le Guide culinaire (1903), the organisation of the kitchen « brigade », his work with César Ritz; the school canteen as a place to learn taste. DELF facts: docs/DELF_B2_FACTS.md. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-brigade', fr: 'brigade', pos: 'noun', gender: 'f', article: 'la', plural: 'brigades', ipa: 'bʁi.ɡad', en: 'kitchen brigade (the team of a restaurant kitchen)', vi: 'đội bếp (tổ chức nhân sự trong bếp nhà hàng)',
    ex: { fr: 'Dans une brigade, chacun a son poste.', en: 'In a kitchen brigade, everyone has their station.', vi: 'Trong một đội bếp, mỗi người có vị trí riêng.' }, note: L('Also a police or army unit.', 'Cũng chỉ một đơn vị cảnh sát hay quân đội.') },
  { id: 'v-malbouffe', fr: 'malbouffe', pos: 'noun', gender: 'f', article: 'la', plural: 'malbouffes', ipa: 'mal.buf', en: 'junk food, bad eating', vi: 'đồ ăn kém chất lượng, ăn uống không lành mạnh',
    ex: { fr: 'La malbouffe touche beaucoup de jeunes.', en: 'Junk food affects many young people.', vi: 'Đồ ăn kém chất lượng ảnh hưởng đến nhiều người trẻ.' }, note: L('Informal but common in the press; from mal + bouffe (familiar: food).', 'Thân mật nhưng phổ biến trên báo chí; từ mal + bouffe (thân mật: đồ ăn).') },
  { id: 'v-cantine', fr: 'cantine', pos: 'noun', gender: 'f', article: 'la', plural: 'cantines', ipa: 'kɑ̃.tin', en: 'canteen (school, work)', vi: 'căng tin',
    ex: { fr: 'À la cantine, les enfants goûtent de nouveaux plats.', en: 'At the canteen, children taste new dishes.', vi: 'Ở căng tin, trẻ em được nếm những món mới.' }, note: null },
  { id: 'v-equilibre', fr: 'équilibré', pos: 'adjective', ipa: 'e.ki.li.bʁe', en: 'balanced', vi: 'cân bằng',
    ex: { fr: 'Un repas équilibré, c’est des légumes, des protéines et du pain.', en: 'A balanced meal means vegetables, protein and bread.', vi: 'Một bữa ăn cân bằng gồm rau, chất đạm và bánh mì.' }, note: L('Feminine équilibrée.', 'Giống cái équilibrée.') },
];

const day = {
  ...meta(51, 5, 'b2', L('A full mock oral — cooking at school?', 'Một buổi thi nói thử trọn vẹn — học nấu ăn ở trường?')),
  prerequisites: ['fr-delf-b2-w51-d04'],
  outcomes: [
    { id: 'o-oral-complet', ...L('Go through a full mock oral: a structured monologue, then a debate.', 'Thực hiện một buổi thi nói thử trọn vẹn: một bài độc thoại có cấu trúc, rồi tranh luận.') },
    { id: 'o-paraphrase', ...L('Keep talking when a word is missing: paraphrase.', 'Tiếp tục nói khi thiếu từ: diễn đạt vòng.') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w51d05-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 5, 60: 7 }, outcomes: ['o-oral-complet'],
      title: L('New words: kitchens and canteens', 'Từ mới: bếp và căng tin'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w51d05-v-match', 'vocabulary', 'food', L('Match each word with its meaning.', 'Nối mỗi từ với nghĩa của nó.'),
          [['la brigade', L('kitchen team', 'đội bếp')], ['la malbouffe', L('junk food', 'đồ ăn kém chất lượng')], ['la cantine', L('canteen', 'căng tin')], ['équilibré', L('balanced', 'cân bằng')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
      ],
    },
    {
      id: 'w51d05-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 9, 60: 12 }, outcomes: ['o-oral-complet', 'o-paraphrase'],
      title: L('Linking the monologue, and paraphrasing', 'Nối các phần độc thoại, và diễn đạt vòng'),
      grammarTopic: { id: 'g-oral-liens', level: 'b2', title: L('Linking the parts of a monologue (Je commencerai par… ; J’en viens maintenant à… ; Pour conclure…) and paraphrasing a missing word (c’est une sorte de… ; ce qu’on appelle… ; c’est ce qui sert à…)', 'Nối các phần độc thoại (Je commencerai par… ; J’en viens maintenant à… ; Pour conclure…) và diễn đạt vòng khi thiếu từ (c’est une sorte de… ; ce qu’on appelle… ; c’est ce qui sert à…)') },
      steps: [
        info('w51d05-g-i1', L('Two tool kits', 'Hai bộ công cụ'), [
          { t: 'table', head: [L('Need', 'Nhu cầu'), L('Phrases', 'Cách nói')], rows: [
            [L('announce and move on', 'giới thiệu và chuyển ý'), 'Je commencerai par… · J’en viens maintenant à… · Passons à… · Pour conclure…'],
            [L('a word is missing', 'thiếu một từ'), 'C’est une sorte de… · C’est ce qui sert à… · Ce qu’on appelle, je crois, …'],
            [L('you did not understand', 'bạn không hiểu'), 'Pourriez-vous reformuler votre question, s’il vous plaît ?']] },
          { t: 'p', text: L('The manual asks for a clear, argued monologue with an introduction, a development and a conclusion, and varied connectors; in the débat, it allows you to ask the examiner to rephrase. Paraphrasing a missing word is the course’s advice: keep talking rather than stop.', 'Sổ tay yêu cầu một bài độc thoại rõ ràng, có lập luận, có mở bài, thân bài và kết luận, với các từ nối đa dạng; trong phần tranh luận, bạn được nhờ giám khảo nói lại. Diễn đạt vòng khi thiếu từ là lời khuyên của khóa học: hãy tiếp tục nói thay vì dừng lại.') },
        ]),
        mcq('w51d05-g-e1', 'grammar', 'presentations', L('You finish your first argument and start the second. You say…', 'Bạn kết thúc lý lẽ thứ nhất và bắt đầu lý lẽ thứ hai. Bạn nói…'), ['Pour conclure…', 'Je commencerai par…', 'J’en viens maintenant à mon deuxième argument.'], 2, L('J’en viens à… = I now come to…', 'J’en viens à… = giờ tôi chuyển sang…')),
        mcq('w51d05-g-e2', 'grammar', 'presentations', L('You have forgotten the word « louche » (ladle). You say…', 'Bạn quên từ « louche » (cái muôi). Bạn nói…'), ['Je ne sais pas.', 'Passons à autre chose.', 'C’est ce qui sert à servir la soupe.'], 2, L('Describe its use: c’est ce qui sert à…', 'Mô tả công dụng: c’est ce qui sert à…')),
        mcq('w51d05-g-e3', 'grammar', 'presentations', L('« Je … par présenter le document. » (commencer, futur simple)', '« Je … par présenter le document. » (commencer, futur simple)'), ['commencerai', 'commencerais', 'commence'], 0, L('Announcing a plan: futur simple, je commencerai.', 'Giới thiệu dàn ý: futur simple, je commencerai.')),
        order('w51d05-g-e4', 'grammar', 'presentations', L('Put the linking phrases of a monologue in order.', 'Sắp xếp các cụm nối của bài độc thoại.'),
          ['Je commencerai par les avantages.', 'J’en viens maintenant aux limites.', 'Pour conclure, je pense qu’il faut essayer.'], L('Start → move on → conclude.', 'Bắt đầu → chuyển ý → kết luận.'), ['Pour conclure, je pense qu’il faut essayer.', 'Je commencerai par les avantages.', 'J’en viens maintenant aux limites.']),
      ],
    },
    {
      id: 'w51d05-pron', type: 'pronunciation', skill: 'pronunciation', minutes: { 45: 6, 60: 8 }, outcomes: ['o-oral-complet'],
      title: L('Pronunciation: pausing in the right place', 'Phát âm: ngắt nghỉ đúng chỗ'),
      steps: [
        info('w51d05-p-i1', L('Pauses that help the listener', 'Những chỗ ngắt giúp người nghe'), [
          { t: 'p', text: L('Pause after a linking phrase (« Pour conclure, | je pense… »), never in the middle of a group (« la | cantine »). The manual’s grid looks for a natural pace, neither too fast nor too slow, and varied intonation.', 'Hãy ngắt sau một cụm nối (« Pour conclure, | je pense… »), đừng bao giờ ngắt giữa một nhóm từ (« la | cantine »). Lưới chấm của sổ tay tìm một tốc độ tự nhiên, không quá nhanh cũng không quá chậm, và ngữ điệu đa dạng.') },
        ]),
        mcq('w51d05-p-e1', 'pronunciation', 'intonation', L('Where is the best pause? « Pour conclure je pense que la cantine peut enseigner le goût. »', 'Chỗ ngắt tốt nhất ở đâu? « Pour conclure je pense que la cantine peut enseigner le goût. »'), ['after « la »', 'after « Pour conclure »', 'after « le »'], 1, L('After the linking phrase.', 'Sau cụm nối.'), { optionsVi: ['sau « la »', 'sau « Pour conclure »', 'sau « le »'] }),
        mcq('w51d05-p-e2', 'pronunciation', 'intonation', L('According to the manual’s grid, a good pace is…', 'Theo lưới chấm của sổ tay, tốc độ nói tốt là…'), ['as fast as possible', 'natural, neither too fast nor too slow', 'very slow'], 1, L('« J’ai un débit de parole naturel, je ne parle ni trop vite ni trop lentement. »', '« J’ai un débit de parole naturel, je ne parle ni trop vite ni trop lentement. »'), { optionsVi: ['càng nhanh càng tốt', 'tự nhiên, không quá nhanh cũng không quá chậm', 'rất chậm'] }),
        dictation('w51d05-p-dict1', 'Pour conclure, je pense que la cantine peut enseigner le goût.', L('Pause after « Pour conclure ».', 'Ngắt sau « Pour conclure ».')),
      ],
    },
    {
      id: 'w51d05-listen', type: 'listening', skill: 'listening', minutes: { 45: 10, 60: 13 }, outcomes: ['o-oral-complet', 'o-paraphrase'],
      title: L('Listening: Minh’s mock oral', 'Nghe: buổi thi nói thử của Minh'),
      steps: [
        { id: 'w51d05-l-d1', kind: 'dialogue', heading: L('« Faut-il apprendre à cuisiner à l’école ? »', '« Có nên học nấu ăn ở trường không? »'), context: L('Friday 15 October, 18 h, at Karim’s café. Minh drew two subjects and chose this one; after 30 minutes of preparation, he speaks. Linh plays the examiner (vous); Mei keeps time.', 'Thứ sáu, ngày 15 tháng mười, 18 giờ, ở quán cà phê của Karim. Minh đã bốc hai đề và chọn đề này; sau 30 phút chuẩn bị, cậu bắt đầu nói. Linh đóng vai giám khảo (xưng vous); Mei bấm giờ.'), lines: [
          { sp: 'Minh', fr: 'Ce document traite de la place de la cuisine à l’école. Il pose le problème de la malbouffe chez les jeunes. Faut-il donc apprendre à cuisiner à l’école ? Je commencerai par les avantages, puis j’en viendrai aux limites.', en: 'This document deals with the place of cooking at school. It raises the problem of junk food among young people. So should children learn to cook at school? I will start with the advantages, then come to the limits.', vi: 'Tài liệu này nói về vị trí của việc nấu ăn ở trường học. Nó đặt ra vấn đề đồ ăn kém chất lượng ở giới trẻ. Vậy có nên học nấu ăn ở trường không? Tôi sẽ bắt đầu bằng những lợi ích, rồi đến những giới hạn.' },
          { sp: 'Minh', fr: 'Tout d’abord, savoir cuisiner, c’est savoir manger équilibré. En France, la cuisine a même ses classiques : Auguste Escoffier a publié Le Guide culinaire en 1903, et il a organisé la cuisine en brigade, où chacun a son poste.', en: 'First of all, knowing how to cook means knowing how to eat a balanced diet. In France, cooking even has its classics: Auguste Escoffier published Le Guide culinaire in 1903, and organised the kitchen as a brigade, where everyone has their station.', vi: 'Trước hết, biết nấu ăn là biết ăn uống cân bằng. Ở Pháp, ẩm thực thậm chí có những tác phẩm kinh điển: Auguste Escoffier đã xuất bản cuốn Le Guide culinaire năm 1903, và tổ chức nhà bếp thành đội bếp, nơi mỗi người có vị trí riêng.' },
          { sp: 'Minh', fr: 'J’en viens maintenant aux limites. Il faut du matériel, des… comment dire… c’est ce qui sert à cuire, sur la table de cuisine…', en: 'I now come to the limits. You need equipment, some… how can I put it… the thing used for cooking, on the kitchen table…', vi: 'Giờ tôi chuyển sang những giới hạn. Cần có dụng cụ, những… nói thế nào nhỉ… cái dùng để nấu, trên bàn bếp…' },
          { sp: 'Linh', fr: 'Des plaques de cuisson ?', en: 'Hobs?', vi: 'Bếp điện à?' },
          { sp: 'Minh', fr: 'Voilà, des plaques de cuisson, et des professeurs formés. Pour conclure, je pense que la cantine peut déjà enseigner le goût, même sans cours de cuisine.', en: 'That’s it, hobs, and trained teachers. To conclude, I think the canteen can already teach taste, even without cooking classes.', vi: 'Đúng rồi, bếp điện, và giáo viên được đào tạo. Để kết luận, tôi nghĩ rằng căng tin đã có thể dạy về vị giác, ngay cả khi không có giờ học nấu ăn.' },
          { sp: 'Mei', fr: 'Six minutes dix. Tu es dans les temps !', en: 'Six minutes ten. You’re within the time!', vi: 'Sáu phút mười giây. Cậu vẫn trong thời gian cho phép!' },
          { sp: 'Linh', fr: 'Merci. Je ne suis pas convaincue : les parents ne devraient-ils pas apprendre la cuisine à leurs enfants ?', en: 'Thank you. I’m not convinced: shouldn’t parents teach their children to cook?', vi: 'Cảm ơn. Tôi chưa bị thuyết phục: chẳng lẽ cha mẹ không nên dạy con cái nấu ăn sao?' },
          { sp: 'Minh', fr: 'Je comprends ce que vous dites, mais beaucoup de parents travaillent tard. L’école, elle, est là pour tous les enfants.', en: 'I understand what you are saying, but many parents work late. School, on the other hand, is there for all children.', vi: 'Tôi hiểu điều chị nói, nhưng nhiều cha mẹ làm việc muộn. Còn trường học thì ở đó cho tất cả trẻ em.' }],
          glossary: [['une plaque de cuisson', L('a hob, a cooking plate', 'bếp (điện, từ)')], ['formé', L('trained', 'được đào tạo')], ['dans les temps', L('within the time limit', 'trong thời gian cho phép')], ['Le Guide culinaire', L('Escoffier’s reference book of French cooking (1903)', 'sách tham khảo về ẩm thực Pháp của Escoffier (1903)')]] },
        mcq('w51d05-l-q1', 'listening', 'presentations', L('1. How does Minh start his monologue?', '1. Minh bắt đầu bài độc thoại thế nào?'), ['with his opinion', 'with the theme, the problem, the question and the plan', 'with a joke'], 1, L('The structure the manual describes.', 'Cấu trúc mà sổ tay mô tả.'), { optionsVi: ['bằng ý kiến của mình', 'bằng chủ đề, vấn đề, câu hỏi và dàn ý', 'bằng một câu đùa'] }),
        mcq('w51d05-l-q2', 'listening', 'culture', L('2. What did Auguste Escoffier publish in 1903?', '2. Năm 1903, Auguste Escoffier đã xuất bản gì?'), ['a novel', 'Le Guide culinaire', 'a newspaper'], 1, L('Le Guide culinaire, 1903.', 'Le Guide culinaire, 1903.'), { optionsVi: ['một cuốn tiểu thuyết', 'Le Guide culinaire', 'một tờ báo'] }),
        mcq('w51d05-l-q3', 'listening', 'culture', L('3. What is a kitchen « brigade », as Minh describes it?', '3. Theo Minh mô tả, « brigade » trong bếp là gì?'), ['a team where everyone has their station', 'a police unit', 'a cooking competition'], 0, L('« où chacun a son poste ».', '« où chacun a son poste » (mỗi người có vị trí riêng).'), { optionsVi: ['một đội mà mỗi người có vị trí riêng', 'một đơn vị cảnh sát', 'một cuộc thi nấu ăn'] }),
        mcq('w51d05-l-q4', 'listening', 'presentations', L('4. Minh forgets a word. What does he do?', '4. Minh quên một từ. Cậu làm gì?'), ['He stops talking', 'He paraphrases: « c’est ce qui sert à cuire »', 'He speaks English'], 1, L('A paraphrase keeps the talk going.', 'Diễn đạt vòng giúp bài nói tiếp tục.'), { optionsVi: ['Cậu ngừng nói', 'Cậu diễn đạt vòng: « c’est ce qui sert à cuire »', 'Cậu nói tiếng Anh'] }),
        mcq('w51d05-l-q5', 'listening', 'exams', L('5. Is Minh’s monologue within the time of part 1 (5 to 7 minutes)?', '5. Bài độc thoại của Minh có nằm trong thời gian phần 1 (5 đến 7 phút) không?'), ['Yes: six minutes ten', 'No: too short', 'No: too long'], 0, L('« Six minutes dix. Tu es dans les temps ! »', '« Six minutes dix. Tu es dans les temps ! »'), { optionsVi: ['Có: sáu phút mười giây', 'Không: quá ngắn', 'Không: quá dài'] }),
        mcq('w51d05-l-q6', 'listening', 'debate', L('6. How does Minh answer the examiner’s objection?', '6. Minh trả lời phản bác của giám khảo thế nào?'), ['He agrees and stops', 'He concedes, then gives a counter-argument', 'He asks for a rephrase'], 1, L('« Je comprends ce que vous dites, mais… » (candidate manual).', '« Je comprends ce que vous dites, mais… » (sổ tay thí sinh).'), { optionsVi: ['Cậu đồng ý và dừng lại', 'Cậu nhượng bộ, rồi đưa ra phản lý lẽ', 'Cậu nhờ nói lại câu hỏi'] }),
        dictation('w51d05-l-dict1', 'J’en viens maintenant aux limites.', L('venir à + les = aux.', 'venir à + les = aux.')),
      ],
    },
    {
      id: 'w51d05-speak', type: 'speaking', skill: 'speaking', minutes: { 45: 10, 60: 13 }, outcomes: ['o-oral-complet', 'o-paraphrase'],
      title: L('Speaking: your mock oral', 'Nói: buổi thi nói thử của bạn'),
      steps: [
        { id: 'w51d05-s1', kind: 'speak', skill: 'speaking',
          prompt: L('Part 1 (practise 2–3 minutes here; 5 to 7 in the exam): present the subject « Faut-il apprendre à cuisiner à l’école ? » — theme, problématique, plan, one argument with an example, a conclusion. Use Je commencerai par…, J’en viens à…, Pour conclure…', 'Phần 1 (ở đây luyện 2–3 phút; trong kỳ thi là 5 đến 7 phút): trình bày đề « Faut-il apprendre à cuisiner à l’école ? » — chủ đề, vấn đề, dàn ý, một lý lẽ có ví dụ, kết luận. Dùng Je commencerai par…, J’en viens à…, Pour conclure…'),
          question: 'Présentez votre point de vue.', reference: 'Ce document traite de la cuisine à l’école. Il pose le problème de la malbouffe. Je commencerai par les avantages : savoir cuisiner, c’est savoir manger équilibré ; par exemple, un enfant qui prépare une soupe mange plus de légumes. J’en viens maintenant aux limites : il faut du matériel et des professeurs formés. Pour conclure, je pense que l’école peut commencer par la cantine.' },
        { id: 'w51d05-s2', kind: 'speak', skill: 'speaking',
          prompt: L('Part 2: the examiner objects « C’est le rôle des parents, pas de l’école. » Concede with a phrase from the manual, then defend your view with an example.', 'Phần 2: giám khảo phản bác « Đó là vai trò của cha mẹ, không phải của nhà trường. » Hãy nhượng bộ bằng một câu từ sổ tay, rồi bảo vệ quan điểm với một ví dụ.'),
          question: 'C’est le rôle des parents, pas de l’école.', reference: 'Oui, c’est vrai, les parents ont un rôle important. Toutefois, tous les parents n’ont pas le temps de cuisiner ; par exemple, beaucoup rentrent tard le soir. L’école, elle, peut offrir la même chance à tous les enfants.' },
        { id: 'w51d05-s3', kind: 'speak', skill: 'speaking', optional45: true,
          prompt: L('You do not know the word for « whisk » (le fouet). Paraphrase it in one sentence.', 'Bạn không biết từ « cái đánh trứng » (le fouet). Hãy diễn đạt vòng trong một câu.'),
          question: 'Et pour faire une mousse au chocolat ?', reference: 'Il faut… c’est une sorte de petit outil en métal, c’est ce qui sert à battre les œufs très vite.' },
      ],
    },
    {
      id: 'w51d05-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 5, 60: 7 }, outcomes: ['o-oral-complet'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        mcq('w51d05-c1', 'grammar', 'exams', L('Before the DELF B2 oral, you…', 'Trước phần thi nói DELF B2, bạn…'), ['choose any subject you like', 'draw two subjects and choose one', 'have no preparation'], 1, L('« Vous tirez au sort deux sujets. Vous en choisissez un. » 30 minutes of preparation (FEI).', '« Vous tirez au sort deux sujets. Vous en choisissez un. » 30 phút chuẩn bị (FEI).'), { optionsVi: ['chọn đề nào cũng được', 'bốc hai đề và chọn một', 'không có thời gian chuẩn bị'] }),
        mcq('w51d05-c2', 'grammar', 'presentations', L('« C’est ce qui sert à… » is used to…', '« C’est ce qui sert à… » dùng để…'), ['describe a missing word by its use', 'conclude', 'disagree'], 0, L('Paraphrase.', 'Diễn đạt vòng.'), { optionsVi: ['mô tả từ bị thiếu qua công dụng', 'kết luận', 'phản đối'] }),
        mcq('w51d05-c3', 'vocabulary', 'culture', L('Auguste Escoffier is known for…', 'Auguste Escoffier nổi tiếng nhờ…'), ['Le Guide culinaire (1903) and the kitchen brigade', 'inventing the baguette', 'the first café in Paris'], 0, L('A great name of French cuisine.', 'Một tên tuổi lớn của ẩm thực Pháp.'), { optionsVi: ['Le Guide culinaire (1903) và đội bếp', 'phát minh ra bánh mì baguette', 'quán cà phê đầu tiên ở Paris'] }),
        mcq('w51d05-c4', 'grammar', 'correspondence', L('Review (Thursday): the closing formula of a formal letter starts with…', 'Ôn (thứ Năm): công thức kết thư trang trọng bắt đầu bằng…'), ['Je vous prie d’agréer…', 'Bisous…', 'À plus…'], 0, L('Formal register.', 'Văn phong trang trọng.'), { optionsVi: ['Je vous prie d’agréer…', 'Bisous…', 'À plus…'] }),
      ],
    },
  ],
};

day.provenance.created = '2026-12-02';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-12-02', by: 'Claude (AI acting as French teacher) + automated QA', notes: "Day 5: a full mock oral (two subjects drawn, 30 minutes, monologue 5–7 minutes, débat 10–13 minutes); linking a monologue and paraphrasing a missing word. Story: Friday 15 October at Karim's café, Minh's mock oral, Linh as examiner, Mei keeping time. Culture: Escoffier, Le Guide culinaire (1903), the kitchen brigade. Review: a line implied the brigade dated from the twentieth century (« au début du XXe siècle » removed); an English mistranslation (counter → table); an untaught word replaced." };

module.exports = day;
