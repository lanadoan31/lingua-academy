// Week 35 · Day 2 — Listening and pronunciation: the fête de la musique evening; du coup and the consequence ladder; parce que vs pour que by ear. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-gobelet', fr: 'gobelet', pos: 'noun', gender: 'm', article: 'le', plural: 'gobelets', ipa: 'ɡɔ.blɛ', en: 'cup (plastic or paper, for drinks at events)', vi: 'cốc (nhựa hoặc giấy, dùng ở sự kiện)',
    ex: { fr: 'À la fête, on boit dans un gobelet, pas dans un verre.', en: 'At the festival you drink from a cup, not a glass.', vi: 'Ở lễ hội, người ta uống bằng cốc nhựa, không phải ly thủy tinh.' }, note: null },
  { id: 'v-reutilisable', fr: 'réutilisable', pos: 'adjective', ipa: 'ʁe.y.ti.li.zabl', en: 'reusable', vi: 'tái sử dụng được',
    ex: { fr: 'Un gobelet réutilisable, on le garde des années.', en: 'A reusable cup, you keep it for years.', vi: 'Một chiếc cốc tái sử dụng thì dùng được nhiều năm.' }, note: L('ré- (again) + utilisable — like refaire, relire.', 'ré- (lại) + utilisable — giống refaire, relire.') },
  { id: 'v-jeter', fr: 'jeter', pos: 'verb', ipa: 'ʒə.te', en: 'to throw (away)', vi: 'vứt, ném',
    ex: { fr: 'Ne jette pas ton gobelet : rapporte-le !', en: 'Don’t throw your cup away: bring it back!', vi: 'Đừng vứt cốc của bạn: hãy mang trả lại!' }, note: L('Double t before a silent ending (the e before it then sounds [ɛ]): je jette, tu jettes, ils jettent — but nous jetons, vous jetez.', 'Gấp đôi t trước đuôi câm (khi đó chữ e trước nó đọc là [ɛ]): je jette, tu jettes, ils jettent — nhưng nous jetons, vous jetez.') },
  { id: 'v-poubelle', fr: 'poubelle', pos: 'noun', gender: 'f', article: 'la', plural: 'poubelles', ipa: 'pu.bɛl', en: 'bin, rubbish bin', vi: 'thùng rác',
    ex: { fr: 'En France, la poubelle jaune, c’est souvent pour le recyclage.', en: 'In France the yellow bin is often for recycling.', vi: 'Ở Pháp, thùng rác màu vàng thường là để tái chế.' }, note: L('Named after Eugène Poubelle, the Paris prefect who made bins compulsory in 1883–1884.', 'Mang tên Eugène Poubelle, vị tỉnh trưởng Paris đã bắt buộc dùng thùng rác vào năm 1883–1884.') },
  { id: 'v-trier', fr: 'trier', pos: 'verb', ipa: 'tʁi.je', en: 'to sort (waste)', vi: 'phân loại (rác)',
    ex: { fr: 'En France, on trie : le verre d’un côté, le papier de l’autre.', en: 'In France people sort: glass on one side, paper on the other.', vi: 'Ở Pháp, người ta phân loại rác: thủy tinh một bên, giấy một bên.' }, note: null },
  { id: 'v-foule', fr: 'foule', pos: 'noun', gender: 'f', article: 'la', plural: 'foules', ipa: 'ful', en: 'crowd', vi: 'đám đông',
    ex: { fr: 'Le 21 juin, il y a une foule dans toutes les rues.', en: 'On 21 June there’s a crowd in every street.', vi: 'Ngày 21 tháng sáu, phố nào cũng đông nghịt người.' }, note: null },
  { id: 'v-du-coup', fr: 'du coup', pos: 'phrase', ipa: 'dy.ku', en: 'so, as a result (informal)', vi: 'thế nên, vậy là (thân mật)',
    ex: { fr: 'Il pleuvait, du coup on est restés à la maison.', en: 'It was raining, so we stayed home.', vi: 'Trời mưa, thế là bọn mình ở nhà.' }, note: L('Very frequent in speech; avoid it in a formal letter or the written exam — use donc.', 'Rất hay gặp trong văn nói; tránh dùng trong thư trang trọng hoặc bài thi viết — hãy dùng donc.') },
];

const day = {
  ...meta(35, 2, 'b1', L('The longest day, heard again', 'Nghe lại ngày dài nhất')),
  prerequisites: ['fr-b1-w35-d01'],
  outcomes: [
    { id: 'o-consequence-ladder', ...L('Choose the consequence word for the situation: du coup (friends), donc (everywhere), c’est pourquoi / si bien que (formal).', 'Chọn từ chỉ hệ quả hợp với tình huống: du coup (bạn bè), donc (mọi nơi), c’est pourquoi / si bien que (trang trọng).') },
    { id: 'o-hear-cause-purpose', ...L('Hear the difference between parce que (cause) and pour que / pour (purpose) at normal speed.', 'Nghe ra sự khác biệt giữa parce que (nguyên nhân) và pour que / pour (mục đích) ở tốc độ bình thường.') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w35d02-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 5, 60: 7 }, outcomes: ['o-consequence-ladder'],
      title: L('New words: a clean party', 'Từ mới: một lễ hội sạch sẽ'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w35d02-v-match', 'vocabulary', 'environment', L('Match each word with its meaning.', 'Nối mỗi từ với nghĩa của nó.'),
          [['le gobelet', L('the cup', 'cái cốc')], ['réutilisable', L('reusable', 'tái sử dụng được')], ['jeter', L('to throw away', 'vứt')],
           ['la poubelle', L('the bin', 'thùng rác')], ['trier', L('to sort', 'phân loại')], ['la foule', L('the crowd', 'đám đông')], ['du coup', L('so (informal)', 'thế nên (thân mật)')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w35d02-v-e1', 'vocabulary', 'environment', L('Le verre, le papier, le plastique : en France, on les…', 'Thủy tinh, giấy, nhựa: ở Pháp, người ta… chúng.'), ['jette ensemble', 'boit', 'trie'], 2, L('trier — each in its bin.', 'phân loại — mỗi thứ một thùng.'), { optionsVi: ['vứt chung', 'uống', 'phân loại'] }),
      ],
    },
    {
      id: 'w35d02-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 6, 60: 8 }, outcomes: ['o-consequence-ladder'],
      title: L('Grammar: the consequence ladder', 'Ngữ pháp: nấc thang hệ quả'),
      grammarTopic: { id: 'g-consequence-register', level: 'b1', title: L('Consequence by register: du coup, donc, c’est pourquoi, si bien que', 'Hệ quả theo mức trang trọng: du coup, donc, c’est pourquoi, si bien que') },
      steps: [
        info('w35d02-g-i1', L('Last week’s two outfits, now for « so »', 'Hai bộ trang phục của tuần trước, giờ dành cho « vì thế »'), [
          { t: 'table', head: [L('Jeans', 'Quần jean'), L('Everyday', 'Hằng ngày'), L('Sunday shirt', 'Áo sơ mi ngày chủ nhật')], rows: [
            ['du coup', 'donc · alors', 'c’est pourquoi · si bien que']] },
          { t: 'p', text: L('Listen to young French people for one evening and you will hear du coup in every second sentence — it has become a verbal habit, and many French people tease each other about it. Understand it, use it with friends, but write donc in the exam.', 'Hãy nghe người Pháp trẻ nói chuyện một buổi tối, bạn sẽ nghe du coup ở gần như mọi câu — nó đã thành một thói quen khi nói, và nhiều người Pháp hay trêu nhau về điều đó. Hãy hiểu nó, dùng với bạn bè, nhưng trong bài thi hãy viết donc.') },
        ]),
        mcq('w35d02-g-e1', 'grammar', 'cause-consequence', L('Text message to a friend: « Le tram est en panne, … j’arrive à pied ! »', 'Tin nhắn cho bạn: « Le tram est en panne, … j’arrive à pied ! »'), ['si bien que', 'du coup', 'c’est pourquoi'], 1, L('Friends, informal → du coup.', 'Bạn bè, thân mật → du coup.')),
        mcq('w35d02-g-e2', 'grammar', 'cause-consequence', L('In the written exam: « Les villes ont plus de vélos, … l’air est meilleur. »', 'Trong bài thi viết: « Les villes ont plus de vélos, … l’air est meilleur. »'), ['si bien que', 'du coup', 'puisque'], 0, L('Formal writing → si bien que (or donc).', 'Văn viết trang trọng → si bien que (hoặc donc).')),
        text('w35d02-g-e3', 'grammar', 'cause-consequence', L('Make it neutral: « Il pleuvait, du coup on est restés. » → « Il pleuvait, ___ on est restés. »', 'Chuyển sang trung tính: « Il pleuvait, du coup on est restés. » → « Il pleuvait, ___ on est restés. »'), ['donc', 'alors'], L('donc (or alors in speech).', 'donc (hoặc alors khi nói).'), { frame: 'Il pleuvait, ___ on est restés.' }),
      ],
    },
    {
      id: 'w35d02-pron', type: 'pronunciation', skill: 'pronunciation', minutes: { 45: 8, 60: 10 }, outcomes: ['o-hear-cause-purpose'],
      title: L('Pronunciation: parce que or pour que?', 'Phát âm: parce que hay pour que?'),
      steps: [
        info('w35d02-p-i1', L('Two little words, two different worlds', 'Hai từ nhỏ, hai thế giới khác nhau'), [
          { t: 'p', text: L('parce que [paʁs.kə] gives a CAUSE (why it happened). pour que [puʁ.kə] gives a PURPOSE (what we want) — you will study it on Thursday. At speed, parce que shrinks to [pas.kə]: hear it, don’t write it. The key sound: [paʁs] has an a and an s; [puʁ] has ou and no s. Same trap with puisque [pɥis.kə]: a gliding [ɥi], like in huit.', 'parce que [paʁs.kə] nêu NGUYÊN NHÂN (vì sao điều đó xảy ra). pour que [puʁ.kə] nêu MỤC ĐÍCH (điều ta muốn) — bạn sẽ học vào thứ năm. Khi nói nhanh, parce que rút gọn thành [pas.kə]: nghe thì hiểu, đừng viết như vậy. Âm then chốt: [paʁs] có a và s; [puʁ] có ou và không có s. Cũng cái bẫy đó với puisque [pɥis.kə]: âm [ɥi] lướt, như trong huit.') },
        ]),
        mcq('w35d02-p-e1', 'pronunciation', 'cause-consequence', L('Listen. Cause or purpose?', 'Nghe. Nguyên nhân hay mục đích?'), ['Cause (parce que)', 'Purpose (pour)'], 0, L('parce qu’il fait beau — a cause.', 'parce qu’il fait beau — một nguyên nhân.'), { audio: 'On mange dehors parce qu’il fait beau.', optionsVi: ['Nguyên nhân (parce que)', 'Mục đích (pour)'] }),
        mcq('w35d02-p-e2', 'pronunciation', 'purpose-concession', L('Listen. Cause or purpose?', 'Nghe. Nguyên nhân hay mục đích?'), ['Cause (parce que)', 'Purpose (pour)'], 1, L('pour garder la place propre — a purpose.', 'pour garder la place propre — một mục đích.'), { audio: 'Prenez un gobelet réutilisable pour garder la place propre.', optionsVi: ['Nguyên nhân (parce que)', 'Mục đích (pour)'] }),
        mcq('w35d02-p-e3', 'pronunciation', 'cause-consequence', L('Which word do you hear?', 'Bạn nghe thấy từ nào?'), ['parce que', 'puisque', 'pour que'], 1, L('[pɥis.kə] — the gliding [ɥi].', '[pɥis.kə] — âm [ɥi] lướt.'), { audio: 'Puisque tu es là, tu peux m’aider.' }),
        mcq('w35d02-p-e4', 'pronunciation', 'cause-consequence', L('« du coup » sounds like…', '« du coup » nghe như…'), ['[dy.ku]', '[dy.kup]', '[du.ku]'], 0, L('[dy.ku] — the final p is silent.', '[dy.ku] — chữ p cuối câm.')),
        dictation('w35d02-p-dict1', 'Je trie mes déchets parce que j’aime ma ville.', L('trier, parce que: the week’s sounds.', 'trier, parce que: các âm của tuần.')),
      ],
    },
    {
      id: 'w35d02-listen', type: 'listening', skill: 'listening', minutes: { 45: 14, 60: 19 }, outcomes: ['o-consequence-ladder', 'o-hear-cause-purpose'],
      title: L('Listening: the place du marché, Monday 21 h', 'Nghe: quảng trường chợ, thứ hai 21 giờ'),
      steps: [
        { id: 'w35d02-l-d1', kind: 'dialogue', heading: L('La soirée des histoires — le téléphone de Mei', 'Buổi tối của những câu chuyện — bản ghi âm của Mei'), context: L('Tuesday 22 June. Mei recorded last night’s reading on her phone; the group listens again at Karim’s café. First the librarian, then the retired baker Marcel Roux.', 'Thứ ba, ngày 22 tháng sáu. Mei đã ghi âm buổi đọc tối qua bằng điện thoại; cả nhóm nghe lại ở quán cà phê của Karim. Đầu tiên là cô thủ thư, rồi đến bác thợ làm bánh về hưu Marcel Roux.'), lines: [
          { sp: 'La bibliothécaire', fr: 'Bonsoir à tous ! Quelle foule ! Avant les histoires, un petit mot : ce soir, les gobelets sont réutilisables. Vous payez un euro, et quand vous rapportez le gobelet, on vous rend votre euro. Ne jetez rien : la place du marché est à nous tous.', en: 'Good evening, everyone! What a crowd! Before the stories, a quick word: tonight the cups are reusable. You pay one euro, and when you bring the cup back, you get your euro back. Throw nothing away: the market square belongs to all of us.', vi: 'Chào mọi người! Đông quá! Trước khi đọc truyện, xin nói ngắn: tối nay cốc là loại tái sử dụng. Quý vị trả một euro, và khi mang cốc trả lại, quý vị được hoàn lại một euro. Đừng vứt gì cả: quảng trường chợ là của tất cả chúng ta.' },
          { sp: 'Marcel Roux', fr: 'Bonsoir. Je m’appelle Marcel, et j’ai fait du pain pendant soixante ans. Comme je me levais à trois heures du matin, je n’ai jamais vu de fête de la musique. Jamais ! C’est pourquoi ce soir… c’est ma première.', en: 'Good evening. My name is Marcel, and I made bread for sixty years. Since I got up at three in the morning, I never saw a fête de la musique. Never! That’s why tonight… is my first.', vi: 'Chào quý vị. Tôi tên là Marcel, và tôi đã làm bánh mì suốt sáu mươi năm. Vì tôi dậy lúc ba giờ sáng, tôi chưa bao giờ được xem lễ hội âm nhạc. Chưa bao giờ! Vì thế tối nay… là lần đầu tiên của tôi.' },
          { sp: 'Marcel Roux', fr: 'Vous savez, la baguette n’est pas seulement du pain. En 2022, l’UNESCO a inscrit le savoir-faire de la baguette au patrimoine immatériel de l’humanité. Du coup, les boulangers comme moi sont un peu… des artistes !', en: 'You know, the baguette isn’t just bread. In 2022 UNESCO added the craft of the baguette to humanity’s intangible heritage. So bakers like me are a bit… artists!', vi: 'Quý vị biết đấy, bánh mì baguette không chỉ là bánh mì. Năm 2022, UNESCO đã ghi danh nghề làm bánh baguette vào di sản phi vật thể của nhân loại. Thế nên những thợ làm bánh như tôi cũng là… nghệ sĩ một chút!' },
          { sp: 'Karim', fr: '(au café) Il a dit « du coup » ? Même les grands-pères disent « du coup » maintenant !', en: '(at the café) Did he say “du coup”? Even grandfathers say “du coup” now!', vi: '(ở quán cà phê) Ông ấy nói « du coup » à? Bây giờ đến các ông cũng nói « du coup »!' },
          { sp: 'Linh', fr: 'Et après Marcel, c’était moi… J’avais le trac, parce que la foule était énorme. Mais quand j’ai vu Bastien et Minh au premier rang, j’ai lu sans trembler.', en: 'And after Marcel, it was me… I had stage fright, because the crowd was huge. But when I saw Bastien and Minh in the front row, I read without shaking.', vi: 'Và sau bác Marcel là đến em… Em run lắm, vì đám đông rất lớn. Nhưng khi thấy Bastien và Minh ở hàng đầu, em đã đọc mà không hề run.' },
          { sp: 'Mei', fr: 'Moi, j’ai lu en dernier, à 22 h, sous les lumières. Les gens écoutaient en silence, si bien qu’on entendait les guitares de la rue d’à côté !', en: 'I read last, at 10 p.m., under the lights. People listened in silence, so much so that you could hear the guitars from the next street!', vi: 'Còn em đọc cuối cùng, lúc 22 giờ, dưới ánh đèn. Mọi người lắng nghe trong im lặng, đến mức nghe được cả tiếng đàn ghi-ta từ con phố bên cạnh!' }],
          glossary: [['rapporter', L('to bring back', 'mang trả lại')], ['le savoir-faire', L('know-how, craft', 'bí quyết, tay nghề')], ['le patrimoine immatériel de l’humanité', L('humanity’s intangible heritage', 'di sản phi vật thể của nhân loại')], ['au premier rang', L('in the front row', 'ở hàng đầu')], ['la guitare', L('the guitar', 'đàn ghi-ta')]] },
        mcq('w35d02-l-q1', 'listening', 'environment', L('How do the reusable cups work?', 'Cốc tái sử dụng hoạt động thế nào?'), ['They are free', 'You pay one euro and get it back when you return the cup', 'You keep them'], 1, L('Un euro, rendu quand vous rapportez le gobelet — a French deposit system (la consigne).', 'Một euro, được hoàn lại khi mang trả cốc — hệ thống đặt cọc kiểu Pháp (la consigne).'), { optionsVi: ['Miễn phí', 'Trả một euro và được hoàn lại khi trả cốc', 'Được giữ luôn'] }),
        mcq('w35d02-l-q2', 'listening', 'cause-consequence', L('Why had Marcel never seen a fête de la musique?', 'Vì sao bác Marcel chưa bao giờ xem lễ hội âm nhạc?'), ['He hated music', 'He lived abroad', 'He got up at 3 a.m. to make bread'], 2, L('Comme je me levais à trois heures du matin… — a baker’s life.', 'Vì tôi dậy lúc ba giờ sáng… — cuộc đời thợ làm bánh.'), { optionsVi: ['Bác ghét âm nhạc', 'Bác sống ở nước ngoài', 'Bác dậy lúc 3 giờ sáng để làm bánh'] }),
        mcq('w35d02-l-q3', 'listening', 'environment', L('What happened to the baguette in 2022?', 'Điều gì xảy ra với bánh baguette năm 2022?'), ['UNESCO added its craft to the heritage of humanity', 'Its price doubled', 'It became sweet'], 0, L('Le savoir-faire de la baguette — UNESCO intangible heritage since 2022.', 'Nghề làm bánh baguette — di sản phi vật thể UNESCO từ năm 2022.'), { optionsVi: ['UNESCO ghi danh nghề làm bánh vào di sản nhân loại', 'Giá tăng gấp đôi', 'Nó trở nên ngọt'] }),
        mcq('w35d02-l-q4', 'listening', 'cause-consequence', L('Karim laughs because Marcel says…', 'Karim cười vì bác Marcel nói…'), ['« donc »', '« si bien que »', '« du coup »'], 2, L('du coup — the informal word everyone uses, even grandfathers.', 'du coup — từ thân mật ai cũng dùng, kể cả các ông.')),
        mcq('w35d02-l-q5', 'listening', 'emotions', L('Why did Linh have stage fright?', 'Vì sao Linh bị run?'), ['The crowd was huge', 'She forgot her text', 'Bastien was late'], 0, L('parce que la foule était énorme — but her friends in the front row helped.', 'vì đám đông rất lớn — nhưng bạn bè ở hàng đầu đã giúp cô.'), { optionsVi: ['Đám đông rất lớn', 'Cô quên bài', 'Bastien đến muộn'] }),
        mcq('w35d02-l-q6', 'listening', 'cause-consequence', L('Mei: « Les gens écoutaient en silence, si bien qu’on entendait les guitares… » — si bien que gives…', 'Mei: « Les gens écoutaient en silence, si bien qu’on entendait les guitares… » — si bien que nêu…'), ['the cause', 'the consequence', 'a wish'], 1, L('Silence → (result) you could hear the guitars.', 'Im lặng → (kết quả) nghe được tiếng đàn.'), { optionsVi: ['nguyên nhân', 'hệ quả', 'một mong muốn'] }),
        dictation('w35d02-l-dict1', 'Ne jetez rien : la place du marché est à nous tous.', L('The librarian’s rule of the evening.', 'Quy tắc của cô thủ thư tối hôm đó.')),
      ],
    },
    {
      id: 'w35d02-produce', type: 'production', skill: 'speaking', minutes: { 45: 6, 60: 8 }, outcomes: ['o-consequence-ladder'],
      title: L('Speaking: tell it twice', 'Nói: kể lại hai lần'),
      steps: [
        { id: 'w35d02-s1', kind: 'speak', skill: 'speaking',
          prompt: L('Tell a friend about a festival or party you went to: one cause, one consequence with du coup. Then say the consequence again, formally, with c’est pourquoi.', 'Kể cho một người bạn về một lễ hội hoặc bữa tiệc bạn đã đi: một nguyên nhân, một hệ quả với du coup. Rồi nói lại hệ quả đó một cách trang trọng với c’est pourquoi.'),
          question: 'Alors, cette fête de la musique ?', reference: 'C’était génial ! Il y avait une foule énorme parce que tout le monde était dehors. Du coup, on a écouté trois groupes dans trois rues. — Version formelle : la soirée était très populaire, c’est pourquoi les rues étaient pleines jusqu’à minuit.' },
      ],
    },
    {
      id: 'w35d02-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 6, 60: 8 }, outcomes: ['o-consequence-ladder'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        mcq('w35d02-c1', 'grammar', 'cause-consequence', L('Which « so » belongs in a formal email?', '« Vì thế » nào hợp với email trang trọng?'), ['du coup', 'c’est pourquoi'], 1, L('c’est pourquoi — du coup stays with friends.', 'c’est pourquoi — du coup chỉ dùng với bạn bè.')),
        text('w35d02-c2', 'vocabulary', 'environment', L('Complete: Ne ___ pas ton gobelet, rapporte-le ! (jeter, tu)', 'Hoàn thành: Ne ___ pas ton gobelet, rapporte-le ! (jeter, tu)'), ['jette'], L('Imperative of jeter: jette — with a double t.', 'Mệnh lệnh của jeter: jette — với hai chữ t.'), { frame: 'Ne ___ pas ton gobelet, rapporte-le !' }),
        mcq('w35d02-c3', 'vocabulary', 'environment', L('Eugène Poubelle gave his name to…', 'Eugène Poubelle đã đặt tên cho…'), ['the bin', 'the baguette', 'the cup'], 0, L('la poubelle — Paris, 1883–1884.', 'thùng rác — Paris, 1883–1884.'), { optionsVi: ['thùng rác', 'bánh baguette', 'cái cốc'] }),
      ],
    },
  ],
};

day.provenance.created = '2026-12-01';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-12-01', by: 'Claude (AI acting as French teacher) + automated QA', notes: "Negation fix: « je n'ai jamais vu une fête » → « de fête ». servir (untaught) removed from a vocabulary example; a dictation note mentioning jette fixed to the sentence's actual words; Eugène Poubelle dated 1883–1884 (decree, application) rather than a single year; the baguette's 2022 UNESCO listing named precisely as intangible heritage; the yellow bin hedged as 'often' (it varies by town). Marcel Roux, Linh and Mei read in that order; answers rebalanced from 73%." };

module.exports = day;
