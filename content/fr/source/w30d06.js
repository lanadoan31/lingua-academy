// Week 30 · Day 6 — Week 30 review: reported speech end to end; weekly check. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const day = {
  ...meta(30, 6, 'b1', L('Week 30 review: the message came back true', 'Ôn tập tuần 30: tin nhắn trở về nguyên vẹn')),
  prerequisites: ['fr-b1-w30-d05'],
  outcomes: [
    { id: 'o-w30-grammar', ...L('Report statements, questions and requests with que, si, ce que, où/quand, and de + infinitive.', 'Tường thuật câu kể, câu hỏi và lời nhờ với que, si, ce que, où/quand, và de + nguyên mẫu.') },
    { id: 'o-w30-skills', ...L('Be a reliable messenger in listening, reading, writing and speech.', 'Là một người đưa tin đáng tin cậy khi nghe, đọc, viết và nói.') },
  ],
  vocabulary: [],
  activities: [
    {
      id: 'w30d06-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 10, 60: 13 }, outcomes: ['o-w30-grammar'],
      title: L('Review: the messenger’s toolbox', 'Ôn tập: hộp đồ nghề của người đưa tin'),
      grammarTopic: { id: 'g-w30-review', level: 'b1', title: L('Week 30 grammar review', 'Ôn tập ngữ pháp tuần 30') },
      steps: [
        info('w30d06-g-sum', L('Five tools, one job', 'Năm công cụ, một nhiệm vụ'), [
          { t: 'objective', text: L('This week you learned to carry words without breaking them. Review the five tools — and the messenger’s safety net.', 'Tuần này bạn đã học cách mang lời nói đi mà không làm vỡ. Hãy ôn năm công cụ — và tấm lưới an toàn của người đưa tin.') },
          { t: 'table', head: [L('Direct', 'Trực tiếp'), L('Tool', 'Công cụ'), L('Reported', 'Gián tiếp')], rows: [
            ['« Je viens ! »', 'dire que', 'Il dit qu’il vient.'],
            ['« Tu es libre ? »', 'demander si', 'Elle demande si tu es libre.'],
            ['« Qu’est-ce que tu fais ? »', 'ce que', 'Il demande ce que je fais.'],
            ['« Où es-tu ? »', L('où, quand, pourquoi… unchanged', 'où, quand, pourquoi… giữ nguyên'), 'Elle demande où je suis.'],
            ['« Apporte un dessert ! »', 'dire / demander de + infinitif', 'Il me dit d’apporter un dessert.']] },
          { t: 'tip', text: L('Pronouns shift, tenses stay (with a present frame), question marks die, and the safety net never rusts: c’est bien ça ?', 'Đại từ đổi, thì giữ nguyên (với khung ở hiện tại), dấu chấm hỏi biến mất, và tấm lưới an toàn không bao giờ gỉ: c’est bien ça ?') },
        ]),
        mcq('w30d06-g-e1', 'grammar', 'reported-speech', L('« Nous sommes prêts. » → Ils disent…', '« Nous sommes prêts. » → Ils disent…'), ['qu’ils sont prêts.', 'que nous sommes prêts.', 's’ils sont prêts.'], 0, L('nous → ils, dire que.', 'nous → ils, dire que.')),
        text('w30d06-g-e2', 'grammar', 'reported-speech', L('Complete: « Tu viens à Grenoble ? » → Bastien demande ___ tu viens à Grenoble.', 'Hoàn thành: « Tu viens à Grenoble ? » → Bastien demande ___ tu viens à Grenoble.'), ['si'], L('Yes/no → si.', 'Có/không → si.'), { frame: '« Tu viens à Grenoble ? » → Bastien demande ___ tu viens à Grenoble.' }),
        mcq('w30d06-g-e3', 'grammar', 'reported-speech', L('« Qu’est-ce que vous aimez manger ? » → La grand-mère demande…', '« Qu’est-ce que vous aimez manger ? » → Bà hỏi…'), ['qu’est-ce que nous aimons manger.', 'ce que nous aimons manger.', 'si nous aimons manger.'], 1, L('qu’est-ce que → ce que.', 'qu’est-ce que → ce que.')),
        mcq('w30d06-g-e4', 'grammar', 'reported-speech', L('« Réponds avant dimanche ! » → Il me demande…', '« Réponds avant dimanche ! » → Anh ấy nhờ tôi…'), ['que je réponds avant dimanche.', 'si je réponds avant dimanche.', 'de répondre avant dimanche.'], 2, L('An order → de + infinitive.', 'Mệnh lệnh → de + nguyên mẫu.')),
        text('w30d06-g-e5', 'grammar', 'reported-speech', L('Complete: « Ne sois pas en retard ! » → Elle lui dit de ___ ___ être en retard.', 'Hoàn thành: « Ne sois pas en retard ! » → Elle lui dit de ___ ___ être en retard.'), ['ne pas'], L('de ne pas + infinitive.', 'de ne pas + nguyên mẫu.'), { frame: '« Ne sois pas en retard ! » → Elle lui dit de ___ ___ être en retard.' }),
        order('w30d06-g-e6', 'grammar', 'reported-speech', L('Put the words in order: “She asks where the meeting is.”', 'Sắp xếp các từ: “Cô ấy hỏi cuộc họp ở đâu.”'),
          ['Elle', 'demande', 'où', 'est', 'la', 'réunion'], L('où travels unchanged, no question mark. Both orders are correct: où est la réunion (usual with a short verb) or où la réunion est.', 'où giữ nguyên, không dấu chấm hỏi. Cả hai trật tự đều đúng: où est la réunion (thường dùng với động từ ngắn) hoặc où la réunion est.'), ['réunion', 'Elle', 'est', 'où', 'demande', 'la'], { alts: [['Elle', 'demande', 'où', 'la', 'réunion', 'est']] }),
        mcq('w30d06-g-e7', 'grammar', 'reported-speech', L('Quelle phrase rapporte un ORDRE ?', 'Câu nào tường thuật một MỆNH LỆNH?'), ['Il dit que le train part à neuf heures.', 'Il demande si le train part.', 'Il nous dit de prendre le train de neuf heures.'], 2, L('dire de + infinitive = a carried order.', 'dire de + nguyên mẫu = một mệnh lệnh được chuyển đi.')),
      ],
    },
    {
      id: 'w30d06-listen', type: 'listening', skill: 'listening', minutes: { 45: 9, 60: 12 }, outcomes: ['o-w30-skills'],
      title: L('Listening check', 'Kiểm tra nghe'),
      steps: [
        { id: 'w30d06-l-d1', kind: 'dialogue', heading: L('La chaîne est complète', 'Chuỗi tin nhắn đã khép kín'), context: L('Sunday 23 May, at the café. The relay of the week comes full circle — and a rumour dies politely.', 'Chủ nhật, ngày 23 tháng năm, ở quán cà phê. Cuộc chuyển lời của tuần khép lại trọn vòng — và một tin đồn ra đi trong lịch sự.'), lines: [
          { sp: 'Bastien', fr: 'Linh m’a transmis le message d’Omar : il dit qu’il vient le 26 juin ! Et ma grand-mère répond qu’elle est d’accord pour le dessert — elle demande juste ce que c’est, les cornes de gazelle.', en: 'Linh passed me Omar’s message: he says he’s coming on 26 June! And my grandmother replies that she agrees about the dessert — she just asks what gazelle horns are.', vi: 'Linh đã chuyển cho mình tin nhắn của Omar: cậu ấy nói là sẽ đi ngày 26 tháng sáu! Và bà mình trả lời là đồng ý về món tráng miệng — bà chỉ hỏi bánh sừng linh dương là gì thôi.' },
          { sp: 'Minh', fr: 'Dis-lui que c’est un petit gâteau marocain — et qu’avec Omar en cuisine, le 26 juin sera délicieux du matin au soir.', en: 'Tell her it’s a small Moroccan pastry — and that with Omar around the kitchen, 26 June will be delicious from morning to night.', vi: 'Nhắn bà là đó là một loại bánh nhỏ của Ma-rốc — và có Omar bên bếp, ngày 26 tháng sáu sẽ ngon lành từ sáng đến tối.' },
          { sp: 'Karim', fr: 'Et moi, j’ai une question sérieuse. La rumeur dit que j’ai douze frères. Qui a commencé ?', en: 'And I have a serious question. Rumour says I have twelve brothers. Who started it?', vi: 'Còn mình có một câu hỏi nghiêm túc. Tin đồn nói mình có mười hai anh em trai. Ai bắt đầu vậy?' },
          { sp: 'Sofia', fr: 'Le jeu du téléphone de mardi ! Mme Dubois a dit : « Karim adore les fraises. » Et à la fin, Anna dit que tu as douze frères. Un malentendu de trente secondes !', en: 'Tuesday’s telephone game! Mme Dubois said: “Karim loves strawberries.” And by the end, Anna says you have twelve brothers. A thirty-second misunderstanding!', vi: 'Trò chơi điện thoại hôm thứ ba! Cô Dubois nói: « Karim adore les fraises. » Và đến cuối, Anna nói cậu có mười hai anh em trai. Một sự hiểu lầm ba mươi giây!' },
          { sp: 'Karim', fr: 'Alors, message officiel, mot à mot : des frères, je n’en ai pas — j’ai deux sœurs. Et des fraises, oui, j’en mange un kilo par semaine !', en: 'Then here is the official message, word for word: brothers, I have none — I have two sisters. And strawberries, yes, I eat a kilo of them a week!', vi: 'Vậy đây là tin nhắn chính thức, từng từ một: anh em trai, mình không có — mình có hai em gái. Còn dâu tây thì đúng, mỗi tuần mình ăn một ký!' },
          { sp: 'Mei', fr: 'Je publie ça sur le blog de la classe : « Karim dit qu’il n’a pas de frères et qu’il adore les fraises. » La rumeur est morte — la vérité voyage aussi !', en: 'I’m publishing that on the class blog: “Karim says he has no brothers and that he loves strawberries.” The rumour is dead — truth travels too!', vi: 'Mình sẽ đăng lên blog của lớp: « Karim dit qu’il n’a pas de frères et qu’il adore les fraises. » Tin đồn đã chết — sự thật cũng biết du hành!' }],
          glossary: [['transmettre (il m’a transmis)', L('to pass on', 'chuyển, truyền đạt')], ['officiel / officielle', L('official (week 27: c’est officiel)', 'chính thức (tuần 27: c’est officiel)')]] },
        mcq('w30d06-l-q1', 'listening', 'reported-speech', L('What does the grandmother ask?', 'Bà hỏi điều gì?'), ['If Omar can pay', 'What gazelle horns are', 'When the train leaves'], 1, L('elle demande ce que c’est, les cornes de gazelle.', 'elle demande ce que c’est, les cornes de gazelle.'), { optionsVi: ['Omar có trả tiền không', 'Bánh sừng linh dương là gì', 'Khi nào tàu chạy'] }),
        mcq('w30d06-l-q2', 'listening', 'reported-speech', L('Where did the twelve-brothers rumour come from?', 'Tin đồn mười hai anh em trai từ đâu ra?'), ['The newspaper', 'Tuesday’s telephone game', 'Omar'], 1, L('Le jeu du téléphone de mardi.', 'Le jeu du téléphone de mardi.'), { optionsVi: ['Tờ báo', 'Trò chơi điện thoại hôm thứ ba', 'Omar'] }),
        mcq('w30d06-l-q3', 'listening', 'quantities', L('« Des frères, je n’en ai pas — j’ai deux sœurs. » — Karim has…', '« Des frères, je n’en ai pas — j’ai deux sœurs. » — Karim có…'), ['Twelve brothers', 'No brothers, two sisters', 'Two brothers'], 1, L('Nadia and Samia — the week-8 twins, officially confirmed.', 'Nadia và Samia — cặp song sinh của tuần 8, được xác nhận chính thức.'), { optionsVi: ['Mười hai anh em trai', 'Không có anh em trai, có hai em gái', 'Hai anh em trai'] }),
        mcq('w30d06-l-q4', 'listening', 'reported-speech', L('How does Mei kill the rumour?', 'Mei dập tắt tin đồn bằng cách nào?'), ['By publishing Karim’s words, reported accurately, on the class blog', 'By closing the blog', 'By whispering'], 0, L('La vérité voyage aussi.', 'La vérité voyage aussi.'), { optionsVi: ['Đăng lời của Karim, được tường thuật chính xác, lên blog lớp', 'Đóng blog', 'Bằng cách thì thầm'] }),
        dictation('w30d06-l-dict1', 'Karim dit qu’il n’a pas de frères et qu’il adore les fraises.', L('The rumour’s official ending.', 'Cái kết chính thức của tin đồn.')),
      ],
    },
    {
      id: 'w30d06-read', type: 'reading', skill: 'reading', minutes: { 45: 8, 60: 10 }, outcomes: ['o-w30-skills'],
      title: L('Reading check', 'Kiểm tra đọc'),
      steps: [
        { id: 'w30d06-r-text', kind: 'reading', heading: L('Linh’s email to Thu: the week of messages', 'Email của Linh gửi Thu: tuần của những tin nhắn'), words: 125, origin: 'original',
          intro: L('Sunday evening: Linh reports a week spent reporting.', 'Tối chủ nhật: Linh tường thuật một tuần đi tường thuật.'),
          paras: [
            'Chère Thu,',
            'Cette semaine, j’étais messagère — au bureau, en classe, entre amis.',
            'Au bureau, Mme Petit dit que je suis « la meilleure messagère du bureau ». Un client appelle, je note tout, je rapporte mot à mot : il dit que…, elle demande si… Mon carnet est plein de petites flèches !',
            'La grande mission : Bastien m’a demandé de parler à Omar pour Grenoble. Résultat — Omar vient le 26 juin, et il demande s’il peut apporter un dessert de sa mère. La grand-mère de Bastien répond que oui, bien sûr. Le groupe est complet !',
            'Merci pour les nouvelles de Hanoï. Dis à maman que je mange très bien, et à Nam que… non, ne lui dis rien. Il comprendra en juillet.',
            'Je t’embrasse, Linh'],
          annotations: {
            'a-carnet': { fr: 'le carnet', en: 'the notebook (week 21: mistake notebook)', vi: 'cuốn sổ (tuần 21)', note: null },
            'a-fleche': { fr: 'la flèche', en: 'the arrow', vi: 'mũi tên', note: null } } },
        mcq('w30d06-r-q1', 'reading', 'reported-speech', L('What does Mme Petit say about Linh?', 'Bà Petit nói gì về Linh?'), ['She talks too much', 'She is late', 'She is the best messenger in the office'], 2, L('la meilleure messagère du bureau.', 'la meilleure messagère du bureau.'), { optionsVi: ['Cô ấy nói nhiều', 'Cô ấy đi trễ', 'Cô ấy là người đưa tin giỏi nhất văn phòng'] }),
        mcq('w30d06-r-q2', 'reading', 'reported-speech', L('What was the week’s big mission?', 'Nhiệm vụ lớn của tuần là gì?'), ['Writing an article', 'Relaying the Grenoble invitation to Omar', 'Translating a book'], 1, L('Bastien m’a demandé de parler à Omar.', 'Bastien m’a demandé de parler à Omar.'), { optionsVi: ['Viết một bài báo', 'Chuyển lời mời Grenoble cho Omar', 'Dịch một cuốn sách'] }),
        mcq('w30d06-r-q3', 'reading', 'reported-speech', L('« Dis à maman que je mange très bien » — Thu must…', '« Dis à maman que je mange très bien » — Thu phải…'), ['tell the mother a statement (que)', 'ask the mother a question (si)', 'give the mother an order (de)'], 0, L('dire que: a carried statement.', 'dire que: một câu kể được chuyển đi.'), { optionsVi: ['nói với mẹ một câu kể (que)', 'hỏi mẹ một câu hỏi (si)', 'ra lệnh cho mẹ (de)'] }),
        mcq('w30d06-r-q4', 'reading', 'reported-speech', L('« Ne lui dis rien. Il comprendra en juillet. » — why?', '« Ne lui dis rien. Il comprendra en juillet. » — vì sao?'), ['Linh will surprise Nam in person', 'Nam is angry', 'The message was lost'], 0, L('Some messages are better delivered face to face.', 'Có những tin nhắn nên được trao tận tay.'), { optionsVi: ['Linh sẽ dành cho Nam một bất ngờ khi gặp mặt', 'Nam đang giận', 'Tin nhắn bị thất lạc'] }),
      ],
    },
    {
      id: 'w30d06-produce', type: 'production', skill: 'writing', minutes: { 45: 10, 60: 14 }, outcomes: ['o-w30-skills'],
      title: L('Writing and speaking check', 'Kiểm tra viết và nói'),
      steps: [
        { id: 'w30d06-w1', kind: 'write', skill: 'writing',
          prompt: L('A voicemail from your teacher: « L’examen commence à 18 h 30, pas à 18 h. Apportez vos papiers. Vous avez des questions ? » Relay it to a classmate in 50–70 words: elle dit que…, elle nous demande de…, elle demande si…', 'Tin nhắn thoại từ cô giáo: « L’examen commence à 18 h 30, pas à 18 h. Apportez vos papiers. Vous avez des questions ? » Hãy chuyển cho một bạn học trong 50–70 từ: elle dit que…, elle nous demande de…, elle demande si…'),
          model: 'Message de Mme Dubois ! Elle dit que l’examen commence à dix-huit heures trente, pas à dix-huit heures — note bien l’heure. Elle nous demande d’apporter nos papiers, et de ne pas arriver en retard. Et elle demande si nous avons des questions. Moi, j’en ai une : est-ce qu’on peut apporter un dictionnaire ? Je lui demande demain !',
          hints: [{ re: "(?<![a-zà-ÿœ])(dit|disent) qu(e |[’\\x27])", label: L('The fact with dit que.', 'Đã có thông tin với dit que.'), miss: L('Start: elle dit que…', 'Bắt đầu: elle dit que…') },
            { re: "(?<![a-zà-ÿœ])demande (de|d[’\\x27]|si|s[’\\x27])", label: L('A request or question frame.', 'Đã có khung lời nhờ hoặc câu hỏi.'), miss: L('Add: elle nous demande de…, elle demande si…', 'Thêm: elle nous demande de…, elle demande si…') },
            { re: "(?<![a-zà-ÿœ])(18|dix-huit)(?![0-9])", label: L('The exact time — stay accurate!', 'Giờ chính xác — hãy chính xác!'), miss: L('The time matters: dix-huit heures trente.', 'Giờ giấc quan trọng: dix-huit heures trente.') }],
          checklist: [L('que, de + infinitive, and si — all three.', 'que, de + nguyên mẫu, và si — cả ba.'), L('50 to 70 words, facts unchanged.', 'Từ 50 đến 70 từ, thông tin không đổi.')] },
        { id: 'w30d06-s1', kind: 'speak', skill: 'speaking',
          prompt: L('June oral practice: « Parlez-moi d’une conversation importante de votre semaine. » Report it: il/elle a dit que…, il/elle demande si… (keep present frames where you can).', 'Luyện thi nói tháng sáu: « Parlez-moi d’une conversation importante de votre semaine. » Hãy tường thuật: il/elle a dit que…, il/elle demande si… (giữ khung hiện tại khi có thể).'),
          question: 'Parlez-moi d’une conversation importante de votre semaine.', reference: 'Jeudi, j’ai parlé avec mon ami Omar. Il dit que Lyon devient sa deuxième maison, grâce à ses nouveaux amis. Il demande souvent ce que les mots français veulent dire, et moi, je lui demande des mots arabes. Chacun apprend la langue de l’autre — c’est ma conversation préférée de la semaine.' },
        { id: 'w30d06-s2', kind: 'speak', skill: 'speaking', optional45: true,
          prompt: L('Retell the rumour’s life in three sentences: how it was born (le jeu), what it said (elle disait que…), how it died (Karim dit que…).', 'Kể lại cuộc đời của tin đồn trong ba câu: nó ra đời thế nào (trò chơi), nó nói gì (elle disait que…), nó chết ra sao (Karim dit que…).'),
          question: 'Alors, cette rumeur des douze frères ?', reference: 'La rumeur est née mardi, dans le jeu du téléphone. Elle disait que Karim avait douze frères — pauvre Karim ! Samedi, il a donné le message officiel : il dit qu’il n’a pas de frères, qu’il a deux sœurs, et qu’il adore les fraises. Fin de la rumeur !' },
      ],
    },
    {
      id: 'w30d06-check', type: 'consolidation', skill: 'review', minutes: { 45: 8, 60: 11 }, outcomes: ['o-w30-grammar', 'o-w30-skills'],
      title: L('Weekly check', 'Kiểm tra tuần'),
      steps: [
        info('w30d06-c-intro', L('Your week 30 self-check', 'Tự kiểm tra tuần 30'), [
          { t: 'p', text: L('Ten questions on this week. Aim for at least eight correct. This is a self-check for practice, not an official or scored test; review any lesson where you miss more than one question.', 'Mười câu hỏi về tuần này. Hãy cố gắng đúng ít nhất tám câu. Đây là bài tự kiểm tra để luyện tập, không phải bài thi chính thức hay có chấm điểm; hãy ôn lại bài học nào bạn sai nhiều hơn một câu.') },
        ]),
        mcq('w30d06-c1', 'grammar', 'reported-speech', L('« Je suis libre samedi. » → Omar dit…', '« Je suis libre samedi. » → Omar dit…'), ['qu’il est libre samedi.', 'que je suis libre samedi.', 's’il est libre samedi.'], 0, L('je → il, dire que.', 'je → il, dire que.')),
        mcq('w30d06-c2', 'grammar', 'reported-speech', L('« Vous venez ce soir ? » → Elle demande…', '« Vous venez ce soir ? » → Elle demande…'), ['que nous venons ce soir.', 'si nous venons ce soir.', 'ce que nous venons ce soir.'], 1, L('Yes/no → si.', 'Có/không → si.')),
        text('w30d06-c3', 'grammar', 'reported-speech', L('Complete: « Qu’est-ce que tu lis ? » → Il demande ___ ___ je lis.', 'Hoàn thành: « Qu’est-ce que tu lis ? » → Il demande ___ ___ je lis.'), ['ce que'], L('qu’est-ce que → ce que.', 'qu’est-ce que → ce que.'), { frame: '« Qu’est-ce que tu lis ? » → Il demande ___ ___ je lis.' }),
        mcq('w30d06-c4', 'grammar', 'reported-speech', L('« Rappelez-moi demain ! » → Il nous demande…', '« Rappelez-moi demain ! » → Anh ấy nhờ chúng tôi…'), ['de le rappeler demain.', 'que nous le rappelons demain.', 'si nous le rappelons demain.'], 0, L('An order → de + infinitive.', 'Mệnh lệnh → de + nguyên mẫu.')),
        mcq('w30d06-c5', 'listening', 'reported-speech', L('Listen. Direct or reported?', 'Nghe. Trực tiếp hay tường thuật?'), ['Direct', 'Reported'], 1, L('elle dit que…: the frame.', 'elle dit que…: khung tường thuật.'), { audio: 'Elle dit que la réunion commence à neuf heures.', optionsVi: ['Trực tiếp', 'Tường thuật'] }),
        text('w30d06-c6', 'grammar', 'reported-speech', L('Complete: « Où est la salle 15 ? » → Un étudiant demande ___ est la salle 15.', 'Hoàn thành: « Où est la salle 15 ? » → Một học viên hỏi ___ est la salle 15.'), ['où'], L('où travels unchanged.', 'où đi nguyên vẹn.'), { frame: '« Où est la salle 15 ? » → Un étudiant demande ___ est la salle 15.' }),
        mcq('w30d06-c7', 'vocabulary', 'reported-speech', L('Au téléphone, pour demander qui appelle :', 'Trên điện thoại, để hỏi ai gọi:'), ['Ne quittez pas !', 'C’est bien ça ?', 'C’est de la part de qui ?'], 2, L('de la part de qui = who is calling.', 'de la part de qui = ai gọi đấy ạ.')),
        mcq('w30d06-c8', 'listening', 'reported-speech', L('Listen. What must you do?', 'Nghe. Bạn phải làm gì?'), ['Hold the line', 'Call back', 'Leave a message'], 0, L('Ne quittez pas.', 'Ne quittez pas.'), { audio: 'Un instant, ne quittez pas, je vous le passe.', optionsVi: ['Giữ máy', 'Gọi lại', 'Để lại lời nhắn'] }),
        mcq('w30d06-c9', 'grammar', 'reported-speech', L('Avant de transmettre, le bon messager vérifie :', 'Trước khi chuyển lời, người đưa tin giỏi kiểm tra:'), ['Vas-y !', 'C’est bien ça ?', 'J’en ai assez !'], 1, L('The safety net.', 'Tấm lưới an toàn.')),
        mcq('w30d06-c10', 'vocabulary', 'reported-speech', L('Le jeu du téléphone fabrique souvent…', 'Trò chơi điện thoại thường tạo ra…'), ['des dossiers', 'des malentendus et des rumeurs', 'des visas'], 1, L('misunderstandings and rumours — unless you stay exact.', 'hiểu lầm và tin đồn — trừ khi bạn giữ chính xác.'), { optionsVi: ['hồ sơ', 'hiểu lầm và tin đồn', 'thị thực'] }),
      ],
    },
  ],
};

day.provenance.created = '2026-12-01';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-12-01', by: 'Claude (AI acting as French teacher) + automated QA', notes: "A tense backshift (Anna a dit que tu avais…) rewritten into a present frame — backshift is deliberately untaught at B1 intro level; another decorative self-correction (mon amie… pardon, mon ami) removed; Tant pis (untaught) replaced in a distractor set. The rumour arc closes with Karim's canon confirmed (two sisters, no brothers) and Mei publishing the accurate report." };

require('./_culture')(day);
module.exports = day;
