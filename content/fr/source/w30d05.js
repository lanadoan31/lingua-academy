// Week 30 · Day 5 — Speaking: the live messenger — relaying, interpreting, avoiding misunderstandings. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-interprete', fr: 'interprète', pos: 'noun', gender: 'mf', article: 'l’', plural: 'interprètes', ipa: 'ɛ̃.tɛʁ.pʁɛt', en: 'interpreter (un interprète, une interprète)', vi: 'phiên dịch viên (un interprète, une interprète)',
    ex: { fr: 'Entre sa grand-mère et ses amis, Linh joue l’interprète.', en: 'Between her grandmother and her friends, Linh plays interpreter.', vi: 'Giữa bà và các bạn, Linh đóng vai phiên dịch viên.' }, note: L('Same word for men and women: l’interprète.', 'Nam nữ dùng cùng một từ: l’interprète.') },
  { id: 'v-ne-quittez-pas', fr: 'Ne quittez pas !', pos: 'phrase', ipa: 'nə ki.te pɑ', en: 'hold the line!', vi: 'xin giữ máy!',
    ex: { fr: 'Un instant, ne quittez pas — je vous la passe.', en: 'One moment, hold the line — I’ll put her on.', vi: 'Xin chờ một lát, giữ máy nhé — tôi chuyển máy cho chị ấy.' }, note: L('je vous le / la passe = I’ll put him / her on.', 'je vous le / la passe = tôi chuyển máy cho anh/chị ấy.') },
  { id: 'v-malentendu', fr: 'malentendu', pos: 'noun', gender: 'm', article: 'le', plural: 'malentendus', ipa: 'ma.lɑ̃.tɑ̃.dy', en: 'misunderstanding', vi: 'sự hiểu lầm',
    ex: { fr: 'Un message mal rapporté, et voilà un malentendu !', en: 'One badly relayed message, and there is a misunderstanding!', vi: 'Một tin nhắn truyền sai, và thế là có hiểu lầm!' }, note: L('mal + entendu: badly heard.', 'mal + entendu: nghe không rõ.') },
];

const day = {
  ...meta(30, 5, 'b1', L('The live messenger: say it for me', 'Người đưa tin trực tiếp: nói giúp mình nhé')),
  prerequisites: ['fr-b1-w30-d04'],
  outcomes: [
    { id: 'o-relay-live', ...L('Relay messages live: on the phone (ne quittez pas, de la part de), between people, across languages.', 'Chuyển lời trực tiếp: trên điện thoại (ne quittez pas, de la part de), giữa người với người, giữa hai ngôn ngữ.') },
    { id: 'o-avoid-malentendu', ...L('Check and confirm to avoid misunderstandings: Il a bien dit que… ? Tu es sûr qu’il a dit ça ?', 'Kiểm tra và xác nhận để tránh hiểu lầm: Il a bien dit que… ? Tu es sûr qu’il a dit ça ?') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w30d05-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 5, 60: 7 }, outcomes: ['o-relay-live'],
      title: L('New words: between two voices', 'Từ mới: giữa hai giọng nói'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w30d05-v-match', 'vocabulary', 'reported-speech', L('Match each word with its meaning.', 'Nối mỗi từ với nghĩa của nó.'),
          [['l’interprète', L('the interpreter', 'phiên dịch viên')], ['Ne quittez pas !', L('hold the line!', 'xin giữ máy!')], ['le malentendu', L('the misunderstanding', 'sự hiểu lầm')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w30d05-v-e1', 'vocabulary', 'reported-speech', L('Il traduit entre deux personnes qui ne parlent pas la même langue : c’est un…', 'Anh ấy dịch giữa hai người không nói cùng ngôn ngữ: anh ấy là…'), ['journaliste', 'interprète', 'marchand'], 1, L('l’interprète — the living bridge.', 'l’interprète — cây cầu sống.')),
      ],
    },
    {
      id: 'w30d05-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 8, 60: 11 }, outcomes: ['o-avoid-malentendu'],
      title: L('Grammar: check before you carry', 'Ngữ pháp: kiểm tra trước khi mang đi'),
      grammarTopic: { id: 'g-relay-check', level: 'b1', title: L('Confirming a message: il a bien dit que… ?', 'Xác nhận một tin nhắn: il a bien dit que… ?') },
      steps: [
        info('w30d05-g-i1', L('The messenger’s safety net', 'Tấm lưới an toàn của người đưa tin'), [
          { t: 'table', head: [L('Move', 'Nước đi'), L('Say', 'Hãy nói')], rows: [
            [L('check you heard right', 'kiểm tra mình nghe đúng'), 'Il a bien dit que c’était samedi ?'],
            [L('ask for a repeat', 'xin nhắc lại'), 'Vous pouvez répéter ? J’écris le message.'],
            [L('confirm before relaying', 'xác nhận trước khi chuyển'), 'Donc : 26 juin, train de 9 h 15 — c’est bien ça ?'],
            [L('pass the phone instead', 'chuyển máy luôn'), 'Un instant, ne quittez pas — je vous le passe !']] },
          { t: 'tip', text: L('bien inside the question = “really / correctly”: Il a bien dit 9 h 15 ? C’est bien ça ? — the two-gram glue of every good messenger.', 'bien trong câu hỏi = “đúng là / thật sự”: Il a bien dit 9 h 15 ? C’est bien ça ? — chất keo hai từ của mọi người đưa tin giỏi.') },
        ]),
        mcq('w30d05-g-e1', 'grammar', 'reported-speech', L('Tu n’es pas sûr du jour. Tu demandes :', 'Bạn không chắc về ngày. Bạn hỏi:'), ['Il dit samedi !', 'Samedi, c’est tout.', 'Il a bien dit que c’était samedi ?'], 2, L('Check first, relay after.', 'Kiểm tra trước, chuyển lời sau.')),
        mcq('w30d05-g-e2', 'grammar', 'reported-speech', L('Au téléphone, avant de passer l’appareil :', 'Trên điện thoại, trước khi chuyển máy:'), ['Allez-y !', 'Ne quittez pas !', 'J’en ai assez !'], 1, L('Ne quittez pas — je vous le passe.', 'Ne quittez pas — je vous le passe.')),
        text('w30d05-g-e3', 'grammar', 'reported-speech', L('Complete: Donc, le train est à 9 h 15 — c’est ___ ça ?', 'Hoàn thành: Donc, le train est à 9 h 15 — c’est ___ ça ?'), ['bien'], L('c’est bien ça ? = the confirming bien.', 'c’est bien ça ? = chữ bien xác nhận.'), { frame: 'Donc, le train est à 9 h 15 — c’est ___ ça ?' }),
        mcq('w30d05-g-e4', 'grammar', 'reported-speech', L('Un malentendu commence souvent par…', 'Một sự hiểu lầm thường bắt đầu bằng…'), ['une question de trop', 'un message mal rapporté', 'un dictionnaire'], 1, L('Badly relayed words — the rumour machine.', 'Lời truyền sai — cỗ máy tin đồn.')),
      ],
    },
    {
      id: 'w30d05-pron', type: 'pronunciation', skill: 'pronunciation', minutes: { 45: 7, 60: 9 }, outcomes: ['o-relay-live'],
      title: L('Pronunciation: the melody of relaying', 'Phát âm: giai điệu của việc chuyển lời'),
      steps: [
        info('w30d05-p-i1', L('Flat frame, living content', 'Khung phẳng, nội dung sống'), [
          { t: 'p', text: L('When you relay, the frame is quick and flat — il dit que, said as one little run — and the content carries the information: Il dit qu’il-ARRIVE-à-DIX-heures. Practise: keep dit que light, land on the facts. And the check question rises at the end: c’est bien ça ↗ ?', 'Khi chuyển lời, phần khung nhanh và phẳng — il dit que, đọc liền một hơi — còn nội dung mang thông tin: Il dit qu’il-ARRIVE-à-DIX-heures. Luyện: giữ dit que thật nhẹ, nhấn vào thông tin. Và câu hỏi xác nhận lên giọng ở cuối: c’est bien ça ↗ ?') },
        ]),
        mcq('w30d05-p-e1', 'pronunciation', 'reported-speech', L('Listen. Which number does the message land on?', 'Nghe. Tin nhắn nhấn vào con số nào?'), ['9 h 15', '10 h 15', '9 h 50'], 0, L('neuf heures quinze.', 'neuf heures quinze.'), { audio: 'Il dit que le train part à neuf heures quinze.', optionsVi: ['9 h 15', '10 h 15', '9 h 50'] }),
        mcq('w30d05-p-e2', 'pronunciation', 'reported-speech', L('Listen. Is she checking or telling?', 'Nghe. Cô ấy đang xác nhận hay thông báo?'), ['Telling — c’est ça.', 'Checking — c’est bien ça ?'], 1, L('The rising check.', 'Câu xác nhận lên giọng.'), { audio: 'Vingt-six juin, train de neuf heures quinze — c’est bien ça ?', optionsVi: ['Thông báo — c’est ça.', 'Xác nhận — c’est bien ça ?'] }),
        mcq('w30d05-p-e3', 'pronunciation', 'reported-speech', L('Listen. What should the caller do?', 'Nghe. Người gọi nên làm gì?'), ['Hold the line', 'Call back later', 'Leave a message'], 0, L('Ne quittez pas !', 'Ne quittez pas !'), { audio: 'Un instant, ne quittez pas — je vous la passe.', optionsVi: ['Giữ máy', 'Gọi lại sau', 'Để lại lời nhắn'] }),
        dictation('w30d05-p-dict1', 'Il a bien dit que le train partait à neuf heures quinze ?', L('The careful messenger’s question.', 'Câu hỏi của người đưa tin cẩn thận.')),
      ],
    },
    {
      id: 'w30d05-speak', type: 'speaking', skill: 'speaking', minutes: { 45: 19, 60: 25 }, outcomes: ['o-relay-live', 'o-avoid-malentendu'],
      title: L('Speaking: Omar’s answer travels back', 'Nói: câu trả lời của Omar quay về'),
      steps: [
        { id: 'w30d05-l-d1', kind: 'dialogue', heading: L('Le oui d’Omar', 'Lời đồng ý của Omar'), context: L('Saturday 22 May. Omar phones Linh after reading her relay email — and sends his own message back along the chain.', 'Thứ bảy, ngày 22 tháng năm. Omar gọi cho Linh sau khi đọc email chuyển lời — và gửi lời nhắn của mình ngược theo chuỗi.'), lines: [
          { sp: 'Omar', fr: 'Linh ! J’ai lu ton e-mail trois fois — quelle invitation ! Alors, message pour Bastien, mot à mot : dis-lui que je viens, bien sûr que je viens !', en: 'Linh! I read your email three times — what an invitation! So, message for Bastien, word for word: tell him I’m coming, of course I’m coming!', vi: 'Linh! Mình đọc email của cậu ba lần — lời mời tuyệt quá! Vậy, tin nhắn cho Bastien, từng từ một: nhắn cậu ấy là mình đi, tất nhiên là mình đi!' },
          { sp: 'Linh', fr: 'Il sera si content ! Et ses deux questions ? Tu es libre le 26, et tu aimes manger… quoi ?', en: 'He’ll be so pleased! And his two questions? You’re free on the 26th, and you like eating… what?', vi: 'Cậu ấy sẽ vui lắm! Còn hai câu hỏi của cậu ấy? Cậu rảnh ngày 26, và cậu thích ăn… gì?' },
          { sp: 'Omar', fr: 'Libre, oui — mon patron me donne le samedi. Et dis à sa grand-mère que j’aime tout, vraiment tout. Mais demande-lui si je peux apporter un dessert de Rabat : les cornes de gazelle de ma mère. On ne refuse pas un dessert de ma mère !', en: 'Free, yes — my boss is giving me the Saturday. And tell his grandmother that I like everything, really everything. But ask her if I can bring a dessert from Rabat: my mother’s gazelle horns. Nobody refuses my mother’s dessert!', vi: 'Rảnh — ông chủ cho mình nghỉ thứ bảy. Và nhắn với bà của cậu ấy là mình ăn gì cũng thích, thật sự là tất cả. Nhưng hỏi bà xem mình có thể mang một món tráng miệng từ Rabat không: bánh sừng linh dương của mẹ mình. Không ai từ chối món tráng miệng của mẹ mình đâu!' },
          { sp: 'Linh', fr: 'Donc : tu viens, tu aimes tout, et tu demandes si tu peux apporter les cornes de gazelle de ta mère — c’est bien ça ?', en: 'So: you’re coming, you like everything, and you’re asking if you can bring your mother’s gazelle horns — is that right?', vi: 'Vậy: cậu đi, cậu ăn gì cũng thích, và cậu hỏi liệu có thể mang bánh sừng linh dương của mẹ cậu — đúng chứ?' },
          { sp: 'Omar', fr: 'Exact, madame l’interprète ! Et… merci, Linh. Grâce à toi et à Minh, Lyon devient une deuxième maison.', en: 'Exactly, madam interpreter! And… thank you, Linh. Thanks to you and Minh, Lyon is becoming a second home.', vi: 'Chính xác, thưa cô phiên dịch! Và… cảm ơn Linh. Nhờ cậu và Minh, Lyon đang trở thành ngôi nhà thứ hai.' }],
          glossary: [['les cornes de gazelle', L('gazelle horns — a Moroccan almond pastry', 'bánh sừng linh dương — bánh hạnh nhân Ma-rốc')], ['si content', L('so pleased (si = so before an adjective)', 'vui đến thế (si = “đến thế” trước tính từ)')]] },
        mcq('w30d05-l-q1', 'listening', 'reported-speech', L('What is Omar’s message for Bastien?', 'Tin nhắn của Omar cho Bastien là gì?'), ['He is coming, of course', 'He will think about it', 'He cannot come'], 0, L('dis-lui que je viens, bien sûr que je viens !', 'dis-lui que je viens, bien sûr que je viens !'), { optionsVi: ['Anh ấy đi, tất nhiên rồi', 'Anh ấy sẽ suy nghĩ', 'Anh ấy không đi được'] }),
        mcq('w30d05-l-q2', 'listening', 'reported-speech', L('What must Linh ASK the grandmother?', 'Linh phải HỎI bà điều gì?'), ['If the train is at 9:15', 'If Omar can pay', 'If Omar can bring a dessert from Rabat'], 2, L('demande-lui si je peux apporter un dessert de Rabat.', 'demande-lui si je peux apporter un dessert de Rabat.'), { optionsVi: ['Tàu có chạy lúc 9 h 15 không', 'Omar có thể trả tiền không', 'Omar có thể mang món tráng miệng từ Rabat không'] }),
        mcq('w30d05-l-q3', 'listening', 'reported-speech', L('Why does Linh repeat everything at the end?', 'Vì sao cuối cùng Linh nhắc lại tất cả?'), ['To check before relaying — c’est bien ça ?', 'She forgot the message', 'To tease Omar'], 0, L('The messenger’s safety net.', 'Tấm lưới an toàn của người đưa tin.'), { optionsVi: ['Để xác nhận trước khi chuyển — c’est bien ça ?', 'Cô ấy quên tin nhắn', 'Để trêu Omar'] }),
        { id: 'w30d05-s1', kind: 'speak', skill: 'speaking',
          prompt: L('Now relay Omar’s answer to Bastien aloud: il dit que…, il demande si… — all of it, accurately.', 'Giờ hãy chuyển to câu trả lời của Omar cho Bastien: il dit que…, il demande si… — đầy đủ và chính xác.'),
          question: 'Alors, Omar a répondu ?', reference: 'Oui ! Il dit qu’il vient, bien sûr. Il dit que son patron lui donne le samedi, et qu’il aime tout manger. Et il demande si sa mère peut… non, pardon : il demande s’il peut apporter un dessert de sa mère, les cornes de gazelle. Tu vas adorer !' },
        { id: 'w30d05-s2', kind: 'speak', skill: 'speaking',
          prompt: L('Phone role-play: answer, say who you are, take a message for a flatmate (de la part de qui ? c’est noté), and promise to pass it on.', 'Nhập vai điện thoại: nghe máy, xưng danh, ghi lời nhắn cho bạn cùng nhà (de la part de qui ? c’est noté), và hứa chuyển lời.'),
          question: 'Allô, bonjour — est-ce que Paul est là ?', reference: 'Bonjour ! Non, Paul n’est pas là ce matin. Je peux prendre un message ? … C’est de la part de qui ? … C’est noté : vous êtes le fleuriste du marché, et ses herbes sont arrivées. Je lui dis de passer avant midi. Bonne journée !' },
        { id: 'w30d05-s3', kind: 'speak', skill: 'speaking',
          prompt: L('Interpreter role-play: your friend speaks no French. The baker asks: « Vous voulez le pain coupé ? Et avec ça ? » Relay in French what your friend answers (il dit que… il demande si…).', 'Nhập vai phiên dịch: bạn của bạn không nói tiếng Pháp. Người bán bánh hỏi: « Vous voulez le pain coupé ? Et avec ça ? » Hãy chuyển bằng tiếng Pháp câu trả lời của bạn ấy (il dit que… il demande si…).'),
          question: 'Vous voulez le pain coupé ? Et avec ça ?', reference: 'Il dit que oui, coupé, merci. Et il demande si les croissants sont encore chauds… Il dit qu’il en prend trois, alors. Et moi, j’en prends un aussi — être interprète, ça donne faim !' },
        { id: 'w30d05-s4', kind: 'speak', skill: 'speaking', optional45: true,
          prompt: L('Clear up a misunderstanding: your friend heard « samedi 27 ». Check (il a bien dit… ?) and correct gently (non, il a dit que…).', 'Giải quyết một hiểu lầm: bạn của bạn nghe thành « thứ bảy 27 ». Hãy kiểm tra (il a bien dit… ?) và sửa nhẹ nhàng (non, il a dit que…).'),
          question: 'Donc, rendez-vous samedi 27, non ?', reference: 'Attends — il a bien dit le 27 ? Non, non : il a dit que c’était le samedi 26, train de 9 h 15. Vérifie dans l’e-mail de Linh… Tu vois ? Le 26. Un petit malentendu — réglé !' },
      ],
    },
    {
      id: 'w30d05-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 6, 60: 8 }, outcomes: ['o-relay-live'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        mcq('w30d05-c1', 'vocabulary', 'reported-speech', L('Ton ami comprend « 27 » au lieu de « 26 » : c’est un…', 'Bạn của bạn nghe « 27 » thay vì « 26 »: đó là một…'), ['mystère', 'malentendu', 'ordre'], 1, L('un malentendu — caught in time!', 'một sự hiểu lầm — may mà phát hiện kịp!')),
        text('w30d05-c2', 'grammar', 'reported-speech', L('Complete: Un instant, ne ___ pas — je vous le passe !', 'Hoàn thành: Un instant, ne ___ pas — je vous le passe !'), ['quittez'], L('Ne quittez pas = hold the line.', 'Ne quittez pas = xin giữ máy.'), { frame: 'Un instant, ne ___ pas — je vous le passe !' }),
        mcq('w30d05-c3', 'grammar', 'connectors', L('Review from week 28: « … à toi et à Minh, Lyon devient une deuxième maison. » (Omar)', 'Ôn tuần 28: « … à toi et à Minh, Lyon devient une deuxième maison. » (Omar)'), ['À cause', 'Grâce', 'Selon'], 1, L('A positive cause → grâce à.', 'Nguyên nhân tích cực → grâce à.')),
      ],
    },
  ],
};

day.provenance.created = '2026-12-01';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-12-01', by: 'Claude (AI acting as French teacher) + automated QA', notes: "One self-correction kept deliberately in the s1 reference — the messenger catches a relay error and fixes it, which is the taught skill of the day (c'est bien ça ?); logged as the first use of the week-23 pedagogical exception since the device was retired. email → e-mail (the week-24 spelling); an invented fragment (ildiqu') removed from the pronunciation note; answers rebalanced from 92%, the worst imbalance so far. New canon: Omar says yes to Grenoble and will bring his mother's cornes de gazelle." };

require('./_culture')(day);
module.exports = day;
