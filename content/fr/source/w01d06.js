// Week 1 · Day 6 — Week 1 review and assessment. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const day = {
  ...meta(1, 6, 'pre-a1', L('Week 1 review and check', 'Ôn tập và kiểm tra tuần 1')),
  prerequisites: ['fr-a1-w01-d05'],
  outcomes: [
    { id: 'o-w1-greet', ...L('Greet, introduce yourself and others, and take leave in formal and informal situations.', 'Chào hỏi, giới thiệu bản thân và người khác, và tạm biệt trong tình huống lịch sự và thân mật.') },
    { id: 'o-w1-grammar', ...L('Use être, s’appeler and the subject pronouns correctly.', 'Dùng đúng être, s’appeler và các đại từ nhân xưng.') },
    { id: 'o-w1-spell', ...L('Spell names and ask for repetition.', 'Đánh vần tên và đề nghị nhắc lại.') },
    { id: 'o-w1-produce', ...L('Write and say a short introduction.', 'Viết và nói một đoạn giới thiệu ngắn.') },
  ],
  vocabulary: [],
  activities: [
    {
      id: 'w01d06-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 9, 60: 12 }, outcomes: ['o-w1-grammar'],
      title: L('Review: the week’s grammar', 'Ôn tập: ngữ pháp trong tuần'),
      grammarTopic: { id: 'g-w01-review', level: 'pre-a1', title: L('Week 1 grammar review', 'Ôn tập ngữ pháp tuần 1') },
      steps: [
        info('w01d06-g-sum', L('Week 1 at a glance', 'Tuần 1 tóm tắt'), [
          { t: 'objective', text: L('Read the summary, then test yourself. Anything you get wrong goes to your mistake notebook.', 'Đọc phần tóm tắt, rồi tự kiểm tra. Câu nào sai sẽ vào sổ lỗi sai của bạn.') },
          { t: 'conj', verb: 'être', rows: [['je suis', 'ʒə sɥi', L('I am', 'tôi là')], ['tu es', 'ty ɛ', L('you are', 'bạn là')], ['il / elle / on est', 'i.l‿ɛ · ɛ.l‿ɛ · ɔ̃.n‿ɛ', L('he / she / we are', 'anh ấy / cô ấy / chúng ta là')],
            ['nous sommes', 'nu sɔm', L('we are', 'chúng tôi là')], ['vous êtes', 'vu.z‿ɛt', L('you are', 'ông/bà/các bạn là')], ['ils / elles sont', 'il sɔ̃ · ɛl sɔ̃', L('they are', 'họ là')]] },
          { t: 'conj', verb: 's’appeler', rows: [['je m’appelle', 'ʒə ma.pɛl', L('my name is', 'tôi tên là')], ['tu t’appelles', 'ty ta.pɛl', L('your name is', 'bạn tên là')], ['vous vous appelez', 'vu vu.z‿a.ple', L('your name is', 'ông/bà tên là')]] },
          { t: 'list', items: [
            L('tu for one friend; vous for one person politely, or for several people.', 'tu cho một người bạn; vous cho một người một cách lịch sự, hoặc cho nhiều người.'),
            L('Elision: je, me, te, de lose their e before a vowel or a silent h, and ce before est: j’habite, m’appelle, d’où, c’est.', 'Lược âm: je, me, te, de mất chữ e trước nguyên âm hoặc h câm, và ce trước est: j’habite, m’appelle, d’où, c’est.'),
            L('No article after être for a job or status: je suis étudiante.', 'Không có mạo từ sau être trước nghề nghiệp, tư cách: je suis étudiante.'),
            L('Present people with voici, c’est, je te présente / je vous présente.', 'Giới thiệu người khác với voici, c’est, je te présente / je vous présente.')] },
        ]),
        text('w01d06-g-e1', 'grammar', 'etre', L('Complete: Vous ___ d’où ?', 'Hoàn thành: Vous ___ d’où ?'), ['êtes'], L('vous êtes', 'vous êtes'), { frame: 'Vous ___ d’où ?' }),
        text('w01d06-g-e2', 'grammar', 'etre', L('Complete: Hugo et Karim ___ à Marseille.', 'Hoàn thành: Hugo et Karim ___ à Marseille.'), ['sont'], L('Two people = ils: sont.', 'Hai người = ils: sont.'), { frame: 'Hugo et Karim ___ à Marseille.' }),
        text('w01d06-g-e3', 'grammar', 's-appeler', L('Complete: Comment tu ___ ?', 'Hoàn thành: Comment tu ___ ?'), ['t’appelles'], L('tu t’appelles — t’ and two l’s.', 'tu t’appelles — t’ và hai chữ l.'), { frame: 'Comment tu ___ ?' }),
        mcq('w01d06-g-e4', 'grammar', 'tu-vous', L('Which is right with a new client?', 'Câu nào đúng với một khách hàng mới?'), ['Tu es d’où ?', 'Vous êtes d’où ?'], 1, L('A client: vous.', 'Khách hàng: vous.')),
        mcq('w01d06-g-e5', 'grammar', 'pronouns', L('Chloé and Sofia: … sont amies.', 'Chloé và Sofia: … sont amies.'), ['Ils', 'Elles'], 1, L('Only women: elles.', 'Toàn nữ: elles.')),
        text('w01d06-g-e6', 'grammar', 'elision', L('Correct the mistake: Je habite à Lyon.', 'Sửa lỗi: Je habite à Lyon.'), ['J’habite à Lyon.'], L('je + habite → j’habite (silent h).', 'je + habite → j’habite (h câm).')),
        mcq('w01d06-g-e7', 'grammar', 'etre', L('Which sentence is correct?', 'Câu nào đúng?'), ['Elle étudiante.', 'Elle est une étudiante.', 'Elle est étudiante.'], 2, L('No article after être for a status.', 'Không có mạo từ sau être trước tư cách.')),
        order('w01d06-g-e8', 'grammar', 'presenting', L('Put the words in order: “Mrs Petit, may I introduce Hugo.”', 'Sắp xếp các từ: “Thưa bà Petit, xin giới thiệu Hugo.”'),
          ['Madame', 'Petit,', 'je', 'vous', 'présente', 'Hugo.'], L('Madame Petit, je vous présente Hugo.', 'Madame Petit, je vous présente Hugo.'), ['présente', 'Hugo.', 'vous', 'Madame', 'je', 'Petit,']),
      ],
    },
    {
      id: 'w01d06-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 5, 60: 7 }, outcomes: ['o-w1-greet', 'o-w1-spell'],
      title: L('Review: the week’s words', 'Ôn tập: từ vựng trong tuần'),
      steps: [
        match('w01d06-v-m1', 'vocabulary', 'greetings', L('Match each situation with what you say.', 'Nối mỗi tình huống với câu bạn nói.'),
          [['Bonsoir !', L('arriving in the evening', 'đến nơi vào buổi tối')], ['Bonne soirée !', L('leaving in the evening', 'ra về vào buổi tối')],
           ['Bonne journée !', L('leaving during the day', 'chia tay vào ban ngày')], ['À demain !', L('you will meet tomorrow', 'sẽ gặp lại ngày mai')],
           ['Salut !', L('hi or bye to a friend', 'chào hoặc tạm biệt bạn bè')], ['Enchanté !', L('meeting someone new', 'gặp người mới')]],
          L('Greetings change with the time of day and with tu / vous.', 'Lời chào thay đổi theo thời điểm trong ngày và theo tu / vous.')),
        mcq('w01d06-v-e1', 'vocabulary', 'classroom', L('The teacher speaks too fast. You say…', 'Cô giáo nói quá nhanh. Bạn nói…'), ['Plus lentement, s’il vous plaît.', 'Bien sûr !', 'Moi aussi.'], 0, L('Plus lentement, s’il vous plaît.', 'Plus lentement, s’il vous plaît.')),
        mcq('w01d06-v-e2', 'vocabulary', 'spelling', L('On a form, Prénom means…', 'Trên biểu mẫu, Prénom nghĩa là…'), ['surname', 'first name', 'city'], 1, L('prénom = first name; nom = surname.', 'prénom = tên; nom = họ.'), { optionsVi: ['họ', 'tên', 'thành phố'] }),
        mcq('w01d06-v-e3', 'vocabulary', 'polite-phrases', L('Which word apologises?', 'Từ nào là lời xin lỗi?'), ['Désolé', 'Merci', 'Voici'], 0, L('Désolé(e) = sorry.', 'Désolé(e) = xin lỗi.')),
      ],
    },
    {
      id: 'w01d06-listen', type: 'listening', skill: 'listening', minutes: { 45: 8, 60: 10 }, outcomes: ['o-w1-greet', 'o-w1-spell'],
      title: L('Listening check', 'Kiểm tra nghe'),
      steps: [
        { id: 'w01d06-l-d1', kind: 'dialogue', heading: L('At the sports club', 'Ở câu lạc bộ thể thao'),
          context: L('A new member signs up at reception.', 'Một thành viên mới đăng ký ở quầy lễ tân.'), lines: [
          { sp: 'Accueil', fr: 'Bonsoir, monsieur ! Votre nom, s’il vous plaît ?', en: 'Good evening, sir! Your surname, please?', vi: 'Chào anh! Xin cho biết họ của anh?' },
          { sp: 'M. Pham', fr: 'Pham. P, H, A, M.', en: 'Pham. P, H, A, M.', vi: 'Pham. P, H, A, M.' },
          { sp: 'Accueil', fr: 'Merci. Et votre prénom ?', en: 'Thank you. And your first name?', vi: 'Cảm ơn anh. Còn tên của anh?' },
          { sp: 'M. Pham', fr: 'Tuan. Je suis de Da Nang, mais j’habite ici, à Nantes.', en: 'Tuan. I’m from Da Nang, but I live here, in Nantes.', vi: 'Tuấn. Tôi đến từ Đà Nẵng, nhưng tôi sống ở đây, ở Nantes.' },
          { sp: 'Accueil', fr: 'Parfait. Je vous présente Julie, la coach.', en: 'Perfect. May I introduce Julie, the coach.', vi: 'Tốt lắm. Xin giới thiệu với anh, đây là Julie, huấn luyện viên.' },
          { sp: 'Julie', fr: 'Enchantée, Tuan ! Bienvenue au club.', en: 'Nice to meet you, Tuan! Welcome to the club.', vi: 'Rất vui được gặp anh, Tuấn! Chào mừng anh đến với câu lạc bộ.' },
          { sp: 'M. Pham', fr: 'Merci ! Bonne soirée !', en: 'Thank you! Have a good evening!', vi: 'Cảm ơn! Chúc buổi tối vui vẻ!' }] },
        mcq('w01d06-l-q1', 'listening', 'spelling', L('What is the man’s surname?', 'Họ của người đàn ông là gì?'), ['Tuan', 'Pham', 'Nantes'], 1, L('Votre nom ? — Pham. P, H, A, M.', 'Votre nom ? — Pham. P, H, A, M.')),
        mcq('w01d06-l-q2', 'listening', 'introductions', L('Where does he live?', 'Anh ấy sống ở đâu?'), ['Da Nang', 'Paris', 'Nantes'], 2, L('J’habite ici, à Nantes.', 'J’habite ici, à Nantes.'), { optionsVi: ['Đà Nẵng', 'Paris', 'Nantes'] }),
        mcq('w01d06-l-q3', 'listening', 'presenting', L('Who is Julie?', 'Julie là ai?'), ['The coach', 'The receptionist', 'His friend'], 0, L('Julie, la coach.', 'Julie, la coach.'), { optionsVi: ['Huấn luyện viên', 'Lễ tân', 'Bạn của anh ấy'] }),
        mcq('w01d06-l-q4', 'listening', 'greetings', L('What time of day is it?', 'Lúc đó là thời điểm nào trong ngày?'), ['Morning', 'Evening'], 1, L('Bonsoir and Bonne soirée: it is the evening.', 'Bonsoir và Bonne soirée: đó là buổi tối.'), { optionsVi: ['Buổi sáng', 'Buổi tối'] }),
        dictation('w01d06-l-dict1', 'Je suis de Da Nang, mais j’habite à Nantes.', L('Check j’ with an apostrophe and à with an accent.', 'Kiểm tra j’ có dấu nháy và à có dấu huyền.'), ['Je suis de Danang, mais j’habite à Nantes.', 'Je suis de Đà Nẵng, mais j’habite à Nantes.']),
      ],
    },
    {
      id: 'w01d06-read', type: 'reading', skill: 'reading', minutes: { 45: 7, 60: 9 }, outcomes: ['o-w1-greet'],
      title: L('Reading check', 'Kiểm tra đọc'),
      steps: [
        { id: 'w01d06-r-text', kind: 'reading', heading: L('Un message de Chloé', 'Un message de Chloé'), words: 58, origin: 'original',
          paras: [
            'Salut Linh !',
            'Ça va ? Moi, ça va très bien. Je te présente Sofia : c’est une amie de Madrid. Elle est infirmière à Lyon et elle est {{nouvelle|a-nouvelle}} ici. On est au café ce soir, avec Hugo et Karim. Tu viens ?',
            'À ce soir, j’{{espère|a-espere}} !',
            'Chloé'],
          annotations: {
            'a-nouvelle': { fr: 'nouvelle', en: 'new (feminine)', vi: 'mới (giống cái)', note: L('Masculine: nouveau.', 'Giống đực: nouveau.') },
            'a-espere': { fr: 'j’espère', en: 'I hope', vi: 'mình mong là', note: null } } },
        mcq('w01d06-r-q1', 'reading', 'presenting', L('Who is Sofia?', 'Sofia là ai?'), ['Chloé’s friend from Madrid', 'Linh’s colleague', 'Hugo’s sister'], 0,
          L('c’est une amie de Madrid.', 'c’est une amie de Madrid.'), { optionsVi: ['Bạn của Chloé đến từ Madrid', 'Đồng nghiệp của Linh', 'Chị của Hugo'] }),
        mcq('w01d06-r-q2', 'reading', 'introductions', L('What does Sofia do?', 'Sofia làm nghề gì?'), ['She is a student', 'She is a coach', 'She is a nurse in Lyon'], 2,
          L('Elle est infirmière à Lyon.', 'Elle est infirmière à Lyon.'), { optionsVi: ['Cô ấy là sinh viên', 'Cô ấy là huấn luyện viên', 'Cô ấy là y tá ở Lyon'] }),
        mcq('w01d06-r-q3', 'reading', 'pronouns', L('On est au café ce soir. Who is on?', 'On est au café ce soir. On là ai?'), ['Only Chloé', 'Chloé and her friends', 'People in general'], 1,
          L('Here on = nous: Chloé, Sofia, Hugo and Karim.', 'Ở đây on = nous: Chloé, Sofia, Hugo và Karim.'), { optionsVi: ['Chỉ Chloé', 'Chloé và các bạn', 'Người ta nói chung'] }),
        mcq('w01d06-r-q4', 'reading', 'tu-vous', L('Why does Chloé write je te présente and not je vous présente?', 'Tại sao Chloé viết je te présente mà không viết je vous présente?'), ['Linh is her friend', 'Sofia is a nurse', 'It is the evening'], 0,
          L('Chloé says tu to Linh, a friend.', 'Chloé xưng tu với Linh, một người bạn.'), { optionsVi: ['Linh là bạn của cô ấy', 'Sofia là y tá', 'Đó là buổi tối'] }),
      ],
    },
    {
      id: 'w01d06-produce', type: 'production', skill: 'writing', minutes: { 45: 8, 60: 11 }, outcomes: ['o-w1-produce'],
      title: L('Writing and speaking check', 'Kiểm tra viết và nói'),
      steps: [
        { id: 'w01d06-w1', kind: 'write', skill: 'writing',
          prompt: L('Reply to Chloé (about 30 words): say how you are, say you are happy to meet Sofia, introduce yourself to Sofia (name, where you are from, where you live), and say see you this evening.', 'Trả lời Chloé (khoảng 30 từ): nói bạn thế nào, nói bạn vui được gặp Sofia, tự giới thiệu với Sofia (tên, quê, nơi sống), và hẹn gặp tối nay.'),
          model: 'Salut Chloé ! Ça va bien, merci. Sofia, enchantée ! Je m’appelle Linh. Je suis de Hanoï, mais j’habite à Lyon. Je suis étudiante. À ce soir !',
          hints: [
            { re: '\\b(salut|coucou|bonjour)\\b', label: L('Greeting found.', 'Đã có lời chào.'), miss: L('Start with Salut Chloé !', 'Bắt đầu bằng Salut Chloé !') },
            { re: '(ça va|très bien|bien|pas mal)', label: L('You say how you are.', 'Bạn đã nói mình thế nào.'), miss: L('Say how you are.', 'Nói bạn thế nào.') },
            { re: '(enchanté|ravi)', label: L('Polite meeting phrase found.', 'Đã có câu chào khi gặp mặt.'), miss: L('Greet Sofia with enchanté(e) or ravi(e).', 'Chào Sofia với enchanté(e) hoặc ravi(e).') },
            { re: "(je m['’]appelle|moi, c['’]est)", label: L('Your name is there.', 'Đã có tên của bạn.'), miss: L('Give your name.', 'Nói tên bạn.') },
            { re: "(je suis de|je suis d['’]|j['’]habite)", label: L('Where you are from or live.', 'Đã có quê hoặc nơi sống.'), miss: L('Say where you are from or live.', 'Nói quê hoặc nơi sống.') },
            { re: '(à ce soir|à bientôt)', label: L('Ending found.', 'Đã có lời kết.'), miss: L('End with À ce soir !', 'Kết thúc bằng À ce soir !') }],
          checklist: [L('I used tu-style informal French (Chloé is a friend).', 'Tôi dùng cách nói thân mật (Chloé là bạn).'), L('I checked elision: j’habite, m’appelle, c’est.', 'Tôi đã kiểm tra lược âm: j’habite, m’appelle, c’est.'), L('I checked agreement: enchantée, étudiante if I am a woman.', 'Tôi đã kiểm tra hòa hợp: enchantée, étudiante nếu tôi là nữ.'), L('I checked accents and the space before ! and ?.', 'Tôi đã kiểm tra dấu và khoảng trắng trước ! và ?.')] },
        { id: 'w01d06-s1', kind: 'speak', skill: 'speaking',
          prompt: L('Answer in 3–4 sentences: greet, give your name and spell it, say where you are from and where you live.', 'Trả lời bằng 3–4 câu: chào, nói tên và đánh vần, nói quê và nơi bạn sống.'),
          question: 'Bonjour ! Présentez-vous, s’il vous plaît.', reference: 'Bonjour, madame ! Je m’appelle Linh Nguyen. Nguyen, ça s’écrit N, G, U, Y, E, N. Je suis de Hanoï, mais j’habite à Lyon.' },
      ],
    },
    {
      id: 'w01d06-check', type: 'consolidation', skill: 'review', minutes: { 45: 8, 60: 11 }, outcomes: ['o-w1-greet', 'o-w1-grammar', 'o-w1-spell'],
      title: L('Week 1 check', 'Kiểm tra tuần 1'),
      steps: [
        info('w01d06-c-intro', L('Your week 1 check', 'Bài kiểm tra tuần 1'), [
          { t: 'p', text: L('Eight quick questions on the whole week. Aim for at least six correct. This is a self-check for practice, not an official test: the result helps you decide what to revise before week 2.', 'Tám câu hỏi nhanh về cả tuần. Hãy cố gắng đúng ít nhất sáu câu. Đây là bài tự kiểm tra để luyện tập, không phải bài thi chính thức: kết quả giúp bạn quyết định cần ôn gì trước tuần 2.') },
        ]),
        mcq('w01d06-c1', 'vocabulary', 'greetings', L('You meet your neighbour, an older lady, at 9 a.m. What do you say?', 'Bạn gặp bà hàng xóm lớn tuổi lúc 9 giờ sáng. Bạn nói gì?'), ['Bonjour, madame !', 'Salut !', 'Bonsoir, madame !'], 0, L('Daytime and polite: Bonjour, madame !', 'Ban ngày và lịch sự: Bonjour, madame !')),
        text('w01d06-c2', 'grammar', 's-appeler', L('Translate (polite): “What is your name?”', 'Dịch (lịch sự): “Ông/bà tên là gì?”'), ['Comment vous appelez-vous ?', 'Vous vous appelez comment ?', 'Comment est-ce que vous vous appelez ?', 'Comment vous vous appelez ?', 'Quel est votre nom ?', 'Comment vous nommez-vous ?'],
          L('Comment vous appelez-vous ? or, in everyday speech, Vous vous appelez comment ?', 'Comment vous appelez-vous ? hoặc, trong khẩu ngữ, Vous vous appelez comment ?')),
        text('w01d06-c3', 'grammar', 'etre', L('Complete: Nous ___ de Hué.', 'Hoàn thành: Nous ___ de Hué.'), ['sommes'], L('nous sommes', 'nous sommes'), { frame: 'Nous ___ de Hué.' }),
        mcq('w01d06-c4', 'pronunciation', 'alphabet', L('Someone spells: [ʒi]. Which letter is it?', 'Ai đó đánh vần: [ʒi]. Đó là chữ nào?'), ['G', 'J', 'I'], 1, L('J = [ʒi]; G = [ʒe].', 'J = [ʒi]; G = [ʒe].')),
        mcq('w01d06-c5', 'pronunciation', 'silent-letters', L('In Comment allez-vous ?, the t of comment is…', 'Trong Comment allez-vous ?, chữ t của comment…'), ['pronounced, linked to allez', 'silent', 'pronounced [d]'], 0,
          L('Liaison: [kɔmɑ̃tale vu].', 'Nối âm: [kɔmɑ̃tale vu].'), { optionsVi: ['được đọc, nối với allez', 'không đọc', 'đọc là [d]'] }),
        mcq('w01d06-c6', 'grammar', 'presenting', L('Which sentence presents someone?', 'Câu nào dùng để giới thiệu một người?'), ['Qui est-ce ?', 'Tu es d’où ?', 'Voici Karim.'], 2, L('Voici Karim. = This is Karim.', 'Voici Karim. = Đây là Karim.')),
        text('w01d06-c7', 'vocabulary', 'classroom', L('Write: “Sorry? Please repeat.”', 'Viết: “Sao cơ? Xin nhắc lại.”'), ['Pardon ? Répétez, s’il vous plaît.', 'Pardon ? Vous pouvez répéter, s’il vous plaît ?', 'Pardon ? Pouvez-vous répéter, s’il vous plaît ?', 'Pardon ? Répète, s’il te plaît.', 'Pardon ? Tu peux répéter, s’il te plaît ?'],
          L('Pardon ? Répétez, s’il vous plaît. (With a friend: Pardon ? Répète, s’il te plaît.)', 'Pardon ? Répétez, s’il vous plaît. (Với bạn bè: Pardon ? Répète, s’il te plaît.)')),
        mcq('w01d06-c8', 'grammar', 'tu-vous', L('You speak to three friends at once. Which pronoun?', 'Bạn nói với ba người bạn cùng lúc. Dùng đại từ nào?'), ['tu', 'vous'], 1, L('Several people: always vous.', 'Nhiều người: luôn là vous.')),
      ],
    },
  ],
};

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-11-29', by: 'Claude (AI acting as French teacher) + automated QA', notes: 'Character continuity (Linh is a student, not a nurse); Da Nang spelling; rebalanced answer positions (74% → 42% in one slot).' };

require('./_culture')(day);
module.exports = day;
