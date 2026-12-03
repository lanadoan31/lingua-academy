// Week 39 · Day 5 — Speaking: giving a short talk and handling questions (c’est une bonne question, si je comprends bien, pour répondre à votre question, je vais vérifier). Yuki rehearses « Le jardin de Monet » at Karim’s café; the summaries go to the librarian before the deadline. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-peindre', fr: 'peindre', pos: 'verb', ipa: 'pɛ̃dʁ', en: 'to paint', vi: 'vẽ (tranh), sơn',
    ex: { fr: 'Monet peint son jardin pendant près de trente ans.', en: 'Monet paints his garden for nearly thirty years.', vi: 'Monet vẽ khu vườn của mình gần ba mươi năm.' }, note: L('Irregular: je peins, il peint, nous peignons; passé composé il a peint.', 'Bất quy tắc: je peins, il peint, nous peignons; passé composé il a peint.') },
  { id: 'v-peinture', fr: 'peinture', pos: 'noun', gender: 'f', article: 'la', plural: 'peintures', ipa: 'pɛ̃.tyʁ', en: 'painting; paint', vi: 'hội họa, bức tranh; sơn',
    ex: { fr: 'Yuki aime la peinture impressionniste.', en: 'Yuki likes impressionist painting.', vi: 'Yuki thích hội họa trường phái ấn tượng.' }, note: null },
  { id: 'v-toile', fr: 'toile', pos: 'noun', gender: 'f', article: 'la', plural: 'toiles', ipa: 'twal', en: 'canvas; a painting on canvas', vi: 'vải bố; bức tranh sơn dầu',
    ex: { fr: 'Les plus grandes toiles sont au musée de l’Orangerie.', en: 'The biggest canvases are at the Musée de l’Orangerie.', vi: 'Những bức tranh lớn nhất ở bảo tàng Orangerie.' }, note: null },
  { id: 'v-nenuphar', fr: 'nénuphar', pos: 'noun', gender: 'm', article: 'le', plural: 'nénuphars', ipa: 'ne.ny.faʁ', en: 'water lily', vi: 'hoa súng',
    ex: { fr: 'Il y a des nénuphars sur l’eau du jardin.', en: 'There are water lilies on the garden’s water.', vi: 'Có những bông hoa súng trên mặt nước trong vườn.' }, note: L('Monet’s paintings are called « les Nymphéas » — the botanical name.', 'Các bức tranh của Monet tên là « les Nymphéas » — tên khoa học của hoa súng.') },
  { id: 'v-estampe', fr: 'estampe', pos: 'noun', gender: 'f', article: 'l’', plural: 'estampes', ipa: 'ɛs.tɑ̃p', en: 'a print (an image printed from a carved block)', vi: 'tranh in, tranh khắc',
    ex: { fr: 'Monet aime beaucoup les estampes japonaises.', en: 'Monet loves Japanese prints.', vi: 'Monet rất thích tranh khắc Nhật Bản.' }, note: null },
  { id: 'v-impressionniste', fr: 'impressionniste', pos: 'adjective', ipa: 'ɛ̃.pʁɛ.sjɔ.nist', en: 'impressionist', vi: 'thuộc trường phái ấn tượng',
    ex: { fr: 'Claude Monet est un peintre impressionniste.', en: 'Claude Monet is an impressionist painter.', vi: 'Claude Monet là họa sĩ trường phái ấn tượng.' }, note: L('Also a noun: les impressionnistes. The movement: l’impressionnisme.', 'Cũng là danh từ: les impressionnistes. Trường phái: l’impressionnisme.') },
  { id: 'v-se-moquer', fr: 'se moquer de', pos: 'verb', ipa: 'sə mɔ.ke də', en: 'to make fun of', vi: 'chế giễu',
    ex: { fr: 'En 1874, un critique se moque d’un tableau de Monet.', en: 'In 1874 a critic makes fun of a painting by Monet.', vi: 'Năm 1874, một nhà phê bình chế giễu một bức tranh của Monet.' }, note: L('Reflexive: je me moque de, il s’est moqué de.', 'Phản thân: je me moque de, il s’est moqué de.') },
  { id: 'v-date-limite', fr: 'date limite', pos: 'noun', gender: 'f', article: 'la', plural: 'dates limites', ipa: 'dat li.mit', en: 'deadline', vi: 'hạn chót',
    ex: { fr: 'La date limite, c’est vendredi soir.', en: 'The deadline is Friday evening.', vi: 'Hạn chót là tối thứ sáu.' }, note: null },
];

const day = {
  ...meta(39, 5, 'b1', L('« C’est une bonne question ! » — talks and questions', '« Câu hỏi hay đấy! » — thuyết trình và trả lời câu hỏi')),
  prerequisites: ['fr-b1-w39-d04'],
  outcomes: [
    { id: 'o-handle-questions', ...L('Handle questions after a talk: welcome them, check you understood, answer, or admit you don’t know and promise to check.', 'Xử lý câu hỏi sau bài thuyết trình: đón nhận, kiểm tra mình đã hiểu, trả lời, hoặc thừa nhận mình chưa biết và hứa sẽ kiểm tra.') },
    { id: 'o-short-talk', ...L('Give a short talk that opens, moves through its parts and closes clearly.', 'Thuyết trình ngắn với phần mở đầu, các phần và phần kết rõ ràng.') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w39d05-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 5, 60: 7 }, outcomes: ['o-short-talk'],
      title: L('New words: a painter’s garden', 'Từ mới: khu vườn của một họa sĩ'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w39d05-v-match', 'vocabulary', 'culture', L('Match each word with its meaning.', 'Nối mỗi từ với nghĩa của nó.'),
          [['peindre', L('to paint', 'vẽ tranh')], ['la toile', L('canvas', 'vải bố, bức tranh')], ['le nénuphar', L('water lily', 'hoa súng')], ['l’estampe', L('print', 'tranh khắc')],
           ['se moquer de', L('to make fun of', 'chế giễu')], ['la date limite', L('deadline', 'hạn chót')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w39d05-v-e1', 'vocabulary', 'culture', L('Sur l’eau du jardin de Monet, il y a des…', 'Trên mặt nước vườn Monet có những…'), ['estampes', 'toiles', 'nénuphars'], 2, L('les nénuphars — Monet’s Nymphéas.', 'hoa súng — những bức Nymphéas của Monet.'), { optionsVi: ['tranh khắc', 'bức tranh', 'hoa súng'] }),
      ],
    },
    {
      id: 'w39d05-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 9, 60: 12 }, outcomes: ['o-handle-questions'],
      title: L('Grammar for interaction: after the talk, the questions', 'Ngữ pháp giao tiếp: sau bài nói là câu hỏi'),
      grammarTopic: { id: 'g-handle-questions', level: 'b1', title: L('Handling questions after a talk: welcoming, checking, answering, admitting you don’t know', 'Xử lý câu hỏi sau bài thuyết trình: đón nhận, kiểm tra, trả lời, thừa nhận chưa biết') },
      steps: [
        info('w39d05-g-i1', L('Five moves for the question time', 'Năm bước cho phần hỏi đáp'), [
          { t: 'table', head: [L('Move', 'Bước'), L('Say', 'Hãy nói'), L('Why', 'Vì sao')], rows: [
            [L('1. Welcome', '1. Đón nhận'), 'C’est une bonne question ! · Merci pour cette question.', L('It gives you three seconds to think.', 'Nó cho bạn ba giây để suy nghĩ.')],
            [L('2. Check', '2. Kiểm tra'), 'Si je comprends bien, vous voulez savoir si… / pourquoi…', L('You answer the right question.', 'Bạn trả lời đúng câu hỏi.')],
            [L('3. Answer', '3. Trả lời'), 'Pour répondre à votre question, …', L('Then one idea, one example (day 3).', 'Rồi một ý, một ví dụ (ngày 3).')],
            [L('4. Don’t know?', '4. Không biết?'), 'Je ne suis pas sûr(e). Je vais vérifier et je vous réponds.', L('Honest — and you keep your promise.', 'Trung thực — và giữ lời hứa.')],
            [L('5. Close', '5. Kết thúc'), 'S’il n’y a pas d’autres questions, merci beaucoup !', L('A clear end.', 'Một cái kết rõ ràng.')]] },
          { t: 'p', text: L('Savoir-vivre: in France, saying « je ne sais pas, je vais vérifier » after a talk is respected; inventing an answer is not. And the question is often a compliment: someone listened.', 'Phép lịch sự: ở Pháp, nói « tôi không biết, tôi sẽ kiểm tra » sau bài thuyết trình được tôn trọng; bịa ra câu trả lời thì không. Và câu hỏi thường là một lời khen: có người đã lắng nghe.') },
          { t: 'mistakes', rows: [
            ['Si je comprends bien, vous voulez savoir pourquoi est le pont japonais ?', 'Si je comprends bien, vous voulez savoir pourquoi il y a un pont japonais ?', L('Indirect question: normal word order, no inversion (week 30).', 'Câu hỏi gián tiếp: trật tự từ bình thường, không đảo ngữ (tuần 30).')],
            ['Pour répondre votre question, …', 'Pour répondre à votre question, …', L('répondre à.', 'répondre à.')]] },
        ]),
        mcq('w39d05-g-e1', 'grammar', 'presentations', L('Someone asks a question you need a moment to think about. You start with…', 'Ai đó hỏi một câu bạn cần chút thời gian suy nghĩ. Bạn bắt đầu bằng…'), ['Je ne veux pas répondre.', 'Pour conclure…', 'C’est une bonne question !'], 2, L('Welcoming the question gives you time.', 'Đón nhận câu hỏi cho bạn thời gian.')),
        text('w39d05-g-e2', 'grammar', 'presentations', L('Complete: « Pour répondre ___ votre question, Monet aimait le Japon. » (one word)', 'Hoàn thành: « Pour répondre ___ votre question, Monet aimait le Japon. » (một từ)'), ['à'], L('répondre à + the question.', 'répondre à + câu hỏi.'), { frame: 'Pour répondre ___ votre question, Monet aimait le Japon.' }),
        mcq('w39d05-g-e3', 'grammar', 'reported-speech', L('Si je comprends bien, vous voulez savoir…', 'Nếu tôi hiểu đúng, anh/chị muốn biết…'), ['où est-ce que Monet habitait ?', 'où habitait-il Monet ?', 'où Monet habitait ?'], 2, L('Indirect question: où + subject + verb — no -t-il / -il inversion and no est-ce que inside it. (With a noun subject, « où habitait Monet » is also correct.)', 'Câu hỏi gián tiếp: où + chủ ngữ + động từ — không đảo ngữ kiểu -t-il / -il và không có est-ce que bên trong. (Với chủ ngữ là danh từ, « où habitait Monet » cũng đúng.)')),
        mcq('w39d05-g-e4', 'grammar', 'presentations', L('You don’t know the answer. The best reply:', 'Bạn không biết câu trả lời. Câu đáp tốt nhất:'), ['Je ne suis pas sûre. Je vais vérifier et je vous réponds.', 'C’est une mauvaise question.', 'Je ne sais pas. Au revoir.'], 0, L('Honest, polite, with a promise.', 'Trung thực, lịch sự, kèm lời hứa.')),
        order('w39d05-g-e5', 'grammar', 'presentations', L('Put in order: “If there are no other questions, thank you very much!”', 'Sắp xếp: “Nếu không còn câu hỏi nào khác, cảm ơn rất nhiều!”'),
          ['S’il', 'n’y', 'a', 'pas', 'd’autres', 'questions,', 'merci', 'beaucoup'], L('si + il → s’il; pas de → pas d’autres.', 'si + il → s’il; pas de → pas d’autres.'), ['questions,', 'merci', 'S’il', 'pas', 'beaucoup', 'a', 'd’autres', 'n’y']),
      ],
    },
    {
      id: 'w39d05-pron', type: 'pronunciation', skill: 'pronunciation', minutes: { 45: 6, 60: 8 }, outcomes: ['o-short-talk'],
      title: L('Pronunciation: Monet or Manet? Names you must say right', 'Phát âm: Monet hay Manet? Những cái tên phải nói đúng'),
      steps: [
        info('w39d05-p-i1', L('Two painters, one vowel apart', 'Hai họa sĩ, khác nhau một nguyên âm'), [
          { t: 'p', text: L('Claude Monet [mɔ.nɛ] painted the water lilies; Édouard Manet [ma.nɛ] was another great painter of the same period. Only the first vowel changes: [ɔ] with round lips, [a] with an open mouth. In both names the final t is silent. Also: Giverny [ʒi.vɛʁ.ni]; impression [ɛ̃.pʁɛ.sjɔ̃] — the nasal [ɛ̃] as in vin.', 'Claude Monet [mɔ.nɛ] vẽ hoa súng; Édouard Manet [ma.nɛ] là một họa sĩ lớn khác cùng thời. Chỉ nguyên âm đầu thay đổi: [ɔ] môi tròn, [a] miệng mở. Ở cả hai tên, chữ t cuối không đọc. Thêm: Giverny [ʒi.vɛʁ.ni]; impression [ɛ̃.pʁɛ.sjɔ̃] — âm mũi [ɛ̃] như trong vin.') },
        ]),
        mcq('w39d05-p-e1', 'pronunciation', 'sounds', L('Listen. Which painter?', 'Nghe. Họa sĩ nào?'), ['Monet', 'Manet'], 0, L('[mɔ.nɛ]: round lips.', '[mɔ.nɛ]: môi tròn.'), { audio: 'Claude Monet a peint les nénuphars.' }),
        mcq('w39d05-p-e2', 'pronunciation', 'sounds', L('Listen. Which painter?', 'Nghe. Họa sĩ nào?'), ['Monet', 'Manet'], 1, L('[ma.nɛ]: open mouth.', '[ma.nɛ]: miệng mở.'), { audio: 'Édouard Manet est un autre grand peintre.' }),
        mcq('w39d05-p-e3', 'pronunciation', 'sounds', L('Is the final t of Monet pronounced?', 'Chữ t cuối của Monet có được đọc không?'), ['Yes', 'No'], 1, L('Monet [mɔ.nɛ]: silent t.', 'Monet [mɔ.nɛ]: t câm.'), { optionsVi: ['Có', 'Không'] }),
        dictation('w39d05-p-dict1', 'C’est une bonne question.', L('c’est‿une [sɛ.tyn] — the liaison is natural here.', 'c’est‿une [sɛ.tyn] — nối âm tự nhiên ở đây.')),
      ],
    },
    {
      id: 'w39d05-listen', type: 'listening', skill: 'listening', minutes: { 45: 10, 60: 13 }, outcomes: ['o-handle-questions'],
      title: L('Listening: Yuki takes questions', 'Nghe: Yuki trả lời câu hỏi'),
      steps: [
        { id: 'w39d05-l-d1', kind: 'dialogue', heading: L('« Le jardin de Monet » — question time', '« Khu vườn của Monet » — phần hỏi đáp'), context: L('Friday 23 July, 18 h, at Karim’s café. Yuki has just rehearsed her talk. Karim timed it; Sofia listens before her night shift; Hugo, Mei and Minh are there too. Now, the questions.', 'Thứ sáu, ngày 23 tháng bảy, 18 giờ, ở quán cà phê của Karim. Yuki vừa tập xong bài thuyết trình. Karim bấm giờ; Sofia nghe trước ca trực đêm; Hugo, Mei và Minh cũng có mặt. Giờ là phần hỏi đáp.'), lines: [
          { sp: 'Karim', fr: 'Quatre minutes cinquante, bravo ! Ma question : pourquoi un pont japonais en Normandie ?', en: 'Four minutes fifty, well done! My question: why a Japanese bridge in Normandy?', vi: 'Bốn phút năm mươi, giỏi lắm! Câu hỏi của mình: sao lại có cây cầu kiểu Nhật ở Normandie?' },
          { sp: 'Yuki', fr: 'C’est une bonne question ! Monet aimait beaucoup les estampes japonaises : il en avait plus de deux cents. Pour répondre à ta question : il a créé un jardin d’eau avec un pont, comme sur ces images.', en: 'That’s a good question! Monet loved Japanese prints: he had more than two hundred. To answer your question: he created a water garden with a bridge, like in those pictures.', vi: 'Câu hỏi hay đấy! Monet rất thích tranh khắc Nhật Bản: ông có hơn hai trăm bức. Để trả lời câu hỏi của cậu: ông đã tạo một khu vườn nước có cây cầu, giống như trong những bức tranh ấy.' },
          { sp: 'Sofia', fr: 'Si je comprends bien, les Nymphéas, ce sont les fleurs de ce jardin ?', en: 'If I understand correctly, the Nymphéas are the flowers of that garden?', vi: 'Nếu mình hiểu đúng thì Nymphéas là hoa trong khu vườn đó?' },
          { sp: 'Yuki', fr: 'Oui : les nénuphars de son jardin. Et les Nymphéas, ce sont ses tableaux. Monet a peint ses nénuphars pendant près de trente ans. Les plus grandes toiles sont à Paris, au musée de l’Orangerie.', en: 'Yes: the water lilies of his garden. And the Nymphéas are his paintings. Monet painted his water lilies for nearly thirty years. The biggest canvases are in Paris, at the Musée de l’Orangerie.', vi: 'Đúng: hoa súng trong vườn của ông. Còn Nymphéas là những bức tranh của ông. Monet vẽ những bông hoa súng của mình gần ba mươi năm. Những bức tranh lớn nhất ở Paris, tại bảo tàng Orangerie.' },
          { sp: 'Hugo', fr: 'Et le mot « impressionnisme », il vient d’où ?', en: 'And the word “impressionism” — where does it come from?', vi: 'Còn từ « impressionnisme » thì từ đâu ra?' },
          { sp: 'Yuki', fr: 'Alors… je crois que ça vient d’un tableau de Monet, « Impression, soleil levant ». Mais je ne suis pas sûre. Je vais vérifier et je te réponds.', en: 'Well… I think it comes from a painting by Monet, “Impression, Sunrise”. But I’m not sure. I’ll check and get back to you.', vi: 'Ờ… mình nghĩ nó đến từ một bức tranh của Monet, « Ấn tượng, mặt trời mọc ». Nhưng mình không chắc. Mình sẽ kiểm tra rồi trả lời cậu.' },
          { sp: 'Mei', fr: 'Pas besoin, j’ai vérifié sur mon téléphone : tu as raison ! En 1874, un critique s’est moqué de ce tableau. Il a appelé ces peintres « les impressionnistes »… et le nom est resté !', en: 'No need, I checked on my phone: you’re right! In 1874 a critic made fun of that painting. He called these painters “the impressionists”… and the name stuck!', vi: 'Không cần đâu, mình vừa kiểm tra trên điện thoại: cậu đúng rồi! Năm 1874, một nhà phê bình đã chế giễu bức tranh đó. Ông ta gọi những họa sĩ này là « những người theo trường phái ấn tượng »… và cái tên ấy đã ở lại!' },
          { sp: 'Minh', fr: 'Une moquerie qui devient le nom d’un mouvement. J’adore !', en: 'A mocking remark that becomes the name of a movement. I love it!', vi: 'Một lời chế giễu trở thành tên của cả một trường phái. Mình thích quá!' },
          { sp: 'Sofia', fr: 'Bon, moi, je pars à l’hôpital. Yuki, et ton résumé ? C’est la date limite ce soir !', en: 'Right, I’m off to the hospital. Yuki, what about your summary? The deadline is tonight!', vi: 'Thôi, mình đi bệnh viện đây. Yuki, bản tóm tắt của cậu đâu? Hạn chót là tối nay đó!' },
          { sp: 'Yuki', fr: 'C’est fait ! Mon résumé est parti à midi. Et ceux de Mei et de Minh aussi.', en: 'Done! My summary went off at noon. And Mei’s and Minh’s too.', vi: 'Xong rồi! Bản tóm tắt của mình đã gửi lúc trưa. Cả của Mei và Minh nữa.' }],
          glossary: [['créer', L('to create', 'tạo ra')], ['« Impression, soleil levant »', L('“Impression, Sunrise” (1872), a view of the port of Le Havre', '« Ấn tượng, mặt trời mọc » (1872), cảnh cảng Le Havre')], ['un critique', L('a (art) critic', 'nhà phê bình (nghệ thuật)')], ['le nom est resté', L('the name stuck', 'cái tên ấy đã ở lại')], ['une moquerie', L('a mocking remark', 'lời chế giễu')]] },
        mcq('w39d05-l-q1', 'listening', 'culture', L('Why is there a Japanese bridge in Monet’s garden?', 'Vì sao có cây cầu kiểu Nhật trong vườn Monet?'), ['A Japanese friend built it', 'Monet loved Japanese prints and created a garden like them', 'It was there before Monet'], 1, L('Monet aimait beaucoup les estampes japonaises… comme sur ces images.', 'Monet rất thích tranh khắc Nhật… giống như trong những bức tranh ấy.'), { optionsVi: ['Một người bạn Nhật xây nó', 'Monet yêu tranh khắc Nhật và tạo khu vườn giống như vậy', 'Nó có từ trước khi Monet đến'] }),
        mcq('w39d05-l-q2', 'listening', 'presentations', L('Which words does Sofia use to check that she understood?', 'Sofia dùng câu nào để kiểm tra rằng mình đã hiểu?'), ['Si je comprends bien…', 'Pour conclure…', 'C’est une bonne question !'], 0, L('Si je comprends bien, les Nymphéas, ce sont les fleurs de ce jardin ?', 'Nếu mình hiểu đúng, Nymphéas là hoa trong khu vườn đó?')),
        mcq('w39d05-l-q3', 'listening', 'culture', L('Where are the biggest water-lily canvases?', 'Những bức tranh hoa súng lớn nhất ở đâu?'), ['In Giverny', 'In Lyon', 'In Paris, at the Musée de l’Orangerie'], 2, L('Les plus grandes toiles sont à Paris, au musée de l’Orangerie.', 'Những bức lớn nhất ở Paris, tại bảo tàng Orangerie.'), { optionsVi: ['Ở Giverny', 'Ở Lyon', 'Ở Paris, bảo tàng Orangerie'] }),
        mcq('w39d05-l-q4', 'listening', 'presentations', L('What does Yuki do when she is not sure?', 'Yuki làm gì khi không chắc chắn?'), ['She invents an answer', 'She changes the subject', 'She says so and promises to check'], 2, L('Je ne suis pas sûre. Je vais vérifier et je te réponds.', 'Mình không chắc. Mình sẽ kiểm tra rồi trả lời cậu.'), { optionsVi: ['Cô bịa ra câu trả lời', 'Cô đổi chủ đề', 'Cô nói thật và hứa sẽ kiểm tra'] }),
        mcq('w39d05-l-q5', 'listening', 'culture', L('Where does the word « impressionnisme » come from, according to Mei?', 'Theo Mei, từ « impressionnisme » từ đâu ra?'), ['A critic mocked Monet’s « Impression, soleil levant » in 1874', 'A king gave the name', 'A Japanese print'], 0, L('En 1874, un critique s’est moqué de ce tableau… et le nom est resté !', 'Năm 1874, một nhà phê bình đã chế giễu bức tranh đó… và cái tên ấy ở lại!'), { optionsVi: ['Một nhà phê bình chế giễu bức « Impression, soleil levant » của Monet năm 1874', 'Một vị vua đặt tên', 'Một bức tranh khắc Nhật'] }),
        mcq('w39d05-l-q6', 'listening', 'presentations', L('What about the summaries for the programme?', 'Còn các bản tóm tắt cho chương trình thì sao?'), ['Nobody has sent them', 'Yuki’s, Mei’s and Minh’s were sent before the deadline', 'The deadline is next week'], 1, L('Mon résumé est parti à midi. Et ceux de Mei et de Minh aussi.', 'Bản tóm tắt của mình gửi lúc trưa. Cả của Mei và Minh nữa.'), { optionsVi: ['Chưa ai gửi', 'Của Yuki, Mei và Minh đã được gửi trước hạn', 'Hạn chót là tuần sau'] }),
      ],
    },
    {
      id: 'w39d05-speak', type: 'speaking', skill: 'speaking', minutes: { 45: 10, 60: 13 }, outcomes: ['o-handle-questions', 'o-short-talk'],
      title: L('Speaking: your turn on stage', 'Nói: đến lượt bạn lên sân khấu'),
      steps: [
        { id: 'w39d05-s1', kind: 'speak', skill: 'speaking',
          prompt: L('After your talk, someone asks a question you can answer. Welcome it, then answer with « Pour répondre à votre question… » and one example.', 'Sau bài thuyết trình, có người hỏi một câu bạn trả lời được. Đón nhận câu hỏi, rồi trả lời với « Pour répondre à votre question… » và một ví dụ.'),
          question: 'Pourquoi avez-vous choisi ce joyau ?', reference: 'C’est une bonne question ! Pour répondre à votre question : ce lieu ressemble un peu à mon pays. Par exemple, le pont du jardin ressemble à un pont de ma ville.' },
        { id: 'w39d05-s2', kind: 'speak', skill: 'speaking',
          prompt: L('A question is not clear. Check it with « Si je comprends bien, vous voulez savoir si… » before answering.', 'Một câu hỏi chưa rõ. Kiểm tra lại với « Si je comprends bien, vous voulez savoir si… » trước khi trả lời.'),
          question: 'Et le jardin, aujourd’hui, on peut y aller, ou… ?', reference: 'Si je comprends bien, vous voulez savoir si on peut visiter le jardin aujourd’hui ? Oui : il est ouvert au public, mais pas en hiver.' },
        { id: 'w39d05-s3', kind: 'speak', skill: 'speaking',
          prompt: L('You don’t know the answer. Say so honestly and promise to check.', 'Bạn không biết câu trả lời. Hãy nói thật và hứa sẽ kiểm tra.'),
          question: 'Combien de tableaux de nénuphars Monet a-t-il peints ?', reference: 'Je ne suis pas sûr. Beaucoup, en tout cas ! Je vais vérifier et je vous réponds à la fin de la séance.' },
        { id: 'w39d05-s4', kind: 'speak', skill: 'speaking', optional45: true,
          prompt: L('Give a one-minute version of your own talk: topic, plan in three parts, one sentence per part, thanks.', 'Trình bày phiên bản một phút của bài nói của bạn: chủ đề, dàn ý ba phần, mỗi phần một câu, lời cảm ơn.'),
          question: 'À vous ! Une minute, pas plus.', reference: 'Je vais vous parler du gratin dauphinois. Dans un premier temps, son histoire : il vient du Dauphiné, la région de Grenoble. Dans un second temps, sa recette : des pommes de terre, du lait, de la crème et de l’ail — pas de fromage ! Pour finir, ma grand-mère, qui le fait le mieux. Merci de votre attention !' },
      ],
    },
    {
      id: 'w39d05-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 5, 60: 7 }, outcomes: ['o-handle-questions'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        mcq('w39d05-c1', 'grammar', 'presentations', L('… je comprends bien, vous voulez savoir pourquoi ?', '… tôi hiểu đúng, anh/chị muốn biết vì sao?'), ['Si', 'Quand', 'Que'], 0, L('Si je comprends bien = if I understand correctly.', 'Si je comprends bien = nếu tôi hiểu đúng.')),
        mcq('w39d05-c2', 'grammar', 'cohesion', L('Review from day 4: … aux toiles, elles sont à Paris.', 'Ôn ngày 4: … những bức tranh, chúng ở Paris.'), ['Ainsi', 'Quant', 'Non seulement'], 1, L('quant aux toiles = as for the canvases.', 'quant aux toiles = còn những bức tranh.')),
        text('w39d05-c3', 'vocabulary', 'culture', L('Passé composé of peindre: « Monet a ___ ses nénuphars pendant trente ans. »', 'Passé composé của peindre: « Monet a ___ ses nénuphars pendant trente ans. »'), ['peint'], L('peindre → il a peint.', 'peindre → il a peint.'), { frame: 'Monet a ___ ses nénuphars pendant trente ans.' }),
      ],
    },
  ],
};

day.provenance.created = '2026-12-01';

day.provenance.created = '2026-12-01';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-12-01', by: 'Claude (AI acting as French teacher) + automated QA', notes: "Handling questions after a talk (c'est une bonne question, si je comprends bien, pour répondre à votre question, je vais vérifier) and Monet / Manet, through Yuki's rehearsal at Karim's café (Friday 23 July). Culture: Giverny, Monet's Japanese prints, the water lilies and the Orangerie, « Impression, soleil levant » and the 1874 critic. Review: an explanation that claimed indirect questions take no question mark (contradicting the lesson's own examples) corrected, and the example put in the past for a dead painter; Minh's « une moquerie qui devient un chef-d'œuvre » made logical (le nom d'un mouvement); Yuki now distinguishes the flowers from the Nymphéas paintings; rappeler (taught only as « call back ») removed; Yuki's « cinq lignes » changed to « mon résumé » to match day 6 (four lines); English labels removed from French options; answers rebalanced from 60%." };

module.exports = day;
