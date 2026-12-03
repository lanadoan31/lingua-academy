// Week 1 · Day 5 — Speaking: meeting people. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-jetepresente', fr: 'je te présente…', pos: 'expression', ipa: 'ʒə tə pʁe.zɑ̃t', en: 'let me introduce… (to a friend, informal)', vi: 'mình giới thiệu với bạn… (thân mật)',
    ex: { fr: 'Léa, je te présente Karim.', en: 'Léa, this is Karim.', vi: 'Léa, mình giới thiệu với bạn, đây là Karim.' }, note: null },
  { id: 'v-jevouspresente', fr: 'je vous présente…', pos: 'expression', ipa: 'ʒə vu pʁe.zɑ̃t', en: 'may I introduce… (polite, or to several people)', vi: 'xin giới thiệu với ông/bà/các bạn… (lịch sự, hoặc với nhiều người)',
    ex: { fr: 'Madame Petit, je vous présente Linh.', en: 'Mrs Petit, may I introduce Linh.', vi: 'Thưa bà Petit, xin giới thiệu với bà, đây là Linh.' }, note: null },
  { id: 'v-ravi', fr: 'ravi / ravie', pos: 'adjective', ipa: 'ʁa.vi', en: 'delighted (to meet you)', vi: 'rất vui (được gặp)',
    ex: { fr: 'Ravie de vous rencontrer !', en: 'Delighted to meet you! (said by a woman)', vi: 'Rất vui được gặp ông/bà! (người nói là nữ)' },
    note: L('Like enchanté: a woman writes ravie. Both sound the same.', 'Giống enchanté: phụ nữ viết ravie. Hai dạng đọc giống nhau.') },
  { id: 'v-tuesdou', fr: 'Tu es d’où ?', pos: 'expression', ipa: 'ty ɛ du', en: 'Where are you from? (informal)', vi: 'Bạn đến từ đâu? (thân mật)',
    ex: { fr: 'Tu es d’où, Karim ?', en: 'Where are you from, Karim?', vi: 'Karim đến từ đâu?' },
    note: L('Polite form: Vous êtes d’où ?', 'Dạng lịch sự: Vous êtes d’où ?') },
  { id: 'v-excusezmoi', fr: 'excusez-moi', pos: 'expression', ipa: 'ɛk.sky.ze mwa', en: 'excuse me (polite)', vi: 'xin lỗi (lịch sự, để bắt chuyện hoặc xin phép)',
    ex: { fr: 'Excusez-moi, vous êtes madame Petit ?', en: 'Excuse me, are you Mrs Petit?', vi: 'Xin lỗi, bà có phải là bà Petit không?' },
    note: L('With tu: excuse-moi.', 'Với tu: excuse-moi.') },
  { id: 'v-desole', fr: 'désolé / désolée', pos: 'adjective', ipa: 'de.zɔ.le', en: 'sorry', vi: 'xin lỗi, rất tiếc',
    ex: { fr: 'Désolée, je ne comprends pas.', en: 'Sorry, I don’t understand. (said by a woman)', vi: 'Xin lỗi, tôi không hiểu. (người nói là nữ)' },
    note: L('Désolé apologises; excusez-moi gets attention or asks permission.', 'Désolé là lời xin lỗi vì lỗi của mình; excusez-moi để gây chú ý hoặc xin phép.') },
  { id: 'v-biensur', fr: 'bien sûr', pos: 'expression', ipa: 'bjɛ̃ syʁ', en: 'of course', vi: 'tất nhiên, dĩ nhiên',
    ex: { fr: 'Oui, bien sûr !', en: 'Yes, of course!', vi: 'Vâng, tất nhiên rồi!' }, note: null },
  { id: 'v-bonnesoiree', fr: 'Bonne soirée !', pos: 'expression', ipa: 'bɔn swa.ʁe', en: 'Have a good evening!', vi: 'Chúc buổi tối vui vẻ!',
    ex: { fr: 'Merci, bonne soirée !', en: 'Thanks, have a good evening!', vi: 'Cảm ơn, chúc buổi tối vui vẻ!' },
    note: L('Bonsoir is mainly a greeting when you arrive; Bonne soirée ! is the usual wish when you leave.', 'Bonsoir chủ yếu để chào khi đến; Bonne soirée ! là lời chúc thường dùng khi chia tay.') },
  { id: 'v-bonweekend', fr: 'Bon week-end !', pos: 'expression', ipa: 'bɔ̃ wi.kɛnd', en: 'Have a good weekend!', vi: 'Cuối tuần vui vẻ!',
    ex: { fr: 'À lundi ! Bon week-end !', en: 'See you Monday! Have a good weekend!', vi: 'Hẹn thứ Hai nhé! Cuối tuần vui vẻ!' }, note: null },
];

const day = {
  ...meta(1, 5, 'pre-a1', L('Speaking: meeting people', 'Nói: gặp gỡ mọi người')),
  prerequisites: ['fr-a1-w01-d04'],
  outcomes: [
    { id: 'o-introduce', ...L('Introduce someone formally and informally.', 'Giới thiệu một người theo cách lịch sự và thân mật.') },
    { id: 'o-smalltalk', ...L('Hold a short first conversation: names, where you are from, how you are.', 'Thực hiện một cuộc trò chuyện đầu tiên ngắn: tên, quê, sức khỏe.') },
    { id: 'o-intonation', ...L('Ask a yes/no question with rising intonation.', 'Đặt câu hỏi có/không bằng ngữ điệu lên giọng.') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w01d05-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 6, 60: 8 }, outcomes: ['o-introduce', 'o-smalltalk'],
      title: L('New words: introductions and polite phrases', 'Từ mới: giới thiệu và câu lịch sự'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w01d05-v-match', 'vocabulary', 'polite-phrases', L('Match each French expression with its meaning.', 'Nối mỗi cách diễn đạt tiếng Pháp với nghĩa của nó.'),
          [['bien sûr', L('of course', 'tất nhiên')], ['excusez-moi', L('excuse me', 'xin lỗi (bắt chuyện)')], ['désolé', L('sorry', 'xin lỗi, rất tiếc')],
           ['Bonne soirée !', L('Have a good evening!', 'Chúc buổi tối vui vẻ!')], ['Bon week-end !', L('Have a good weekend!', 'Cuối tuần vui vẻ!')], ['ravie', L('delighted', 'rất vui')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w01d05-v-e1', 'vocabulary', 'polite-phrases', L('You want to ask a stranger in the street a question. How do you start?', 'Bạn muốn hỏi một người lạ ngoài phố. Bạn mở đầu thế nào?'),
          ['Désolé !', 'Excusez-moi, madame…', 'Bonne soirée !'], 1,
          L('Excusez-moi gets someone’s attention politely. Désolé is an apology.', 'Excusez-moi để gây chú ý một cách lịch sự. Désolé là lời xin lỗi.')),
        mcq('w01d05-v-e2', 'vocabulary', 'greetings', L('You leave a friend’s dinner at 11 p.m. What do you say?', 'Bạn rời bữa tối nhà bạn lúc 11 giờ đêm. Bạn nói gì?'), ['Bonsoir !', 'Bonne journée !', 'Bonne soirée !'], 2,
          L('Leaving in the evening, the usual wish is Bonne soirée ! (Bonsoir is mainly a greeting when you arrive.)', 'Chia tay buổi tối, lời chúc thường dùng là Bonne soirée ! (Bonsoir chủ yếu dùng để chào khi đến.)')),
      ],
    },
    {
      id: 'w01d05-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 8, 60: 10 }, outcomes: ['o-introduce', 'o-smalltalk'],
      title: L('Grammar: introducing people and asking where they are from', 'Ngữ pháp: giới thiệu người khác và hỏi quê quán'),
      grammarTopic: { id: 'g-presenter', level: 'pre-a1', title: L('Je te / je vous présente; d’où', 'Je te / je vous présente; d’où') },
      steps: [
        info('w01d05-g-i1', L('Introducing someone', 'Giới thiệu một người'), [
          { t: 'objective', text: L('By the end of this lesson you can introduce two people to each other and keep a first conversation going.', 'Cuối bài, bạn có thể giới thiệu hai người với nhau và duy trì cuộc trò chuyện đầu tiên.') },
          { t: 'patterns', rows: [
            ['Je te présente Karim.', L('to one friend (tu)', 'với một người bạn (tu)'), L('This is Karim. / Let me introduce Karim.', 'Đây là Karim. / Mình giới thiệu Karim.')],
            ['Je vous présente Karim.', L('politely, or to several people (vous)', 'lịch sự, hoặc với nhiều người (vous)'), L('May I introduce Karim.', 'Xin giới thiệu Karim.')],
            ['Voici Karim.', L('neutral, any situation', 'trung tính, mọi tình huống'), L('This is Karim.', 'Đây là Karim.')]] },
          { t: 'p', text: L('Te and vous here mean “to you”: they match the tu or vous you use with the listener.', 'Te và vous ở đây nghĩa là “với bạn”: chúng khớp với tu hoặc vous bạn dùng với người nghe.') },
          { t: 'p', text: L('The answer is the same as when you meet someone: Enchanté(e) ! or, a little warmer, Ravi(e) de vous rencontrer ! With tu: Ravi(e) de te rencontrer !', 'Câu đáp giống như khi gặp ai đó lần đầu: Enchanté(e) ! hoặc ấm áp hơn: Ravi(e) de vous rencontrer ! Với tu: Ravi(e) de te rencontrer !') },
        ]),
        info('w01d05-g-i2', L('Asking where someone is from', 'Hỏi ai đó đến từ đâu'), [
          { t: 'patterns', rows: [
            ['Tu es d’où ?', L('informal', 'thân mật'), L('Where are you from?', 'Bạn đến từ đâu?')],
            ['Vous êtes d’où ?', L('polite, everyday', 'lịch sự, hằng ngày'), L('Where are you from?', 'Ông/bà đến từ đâu?')],
            ['Je suis de Hanoï. Et toi ? / Et vous ?', L('answer, then ask back', 'trả lời, rồi hỏi lại'), L('I’m from Hanoi. And you?', 'Tôi đến từ Hà Nội. Còn bạn?')]] },
          { t: 'tip', text: L('d’où = de + où (where). Où has a grave accent; ou without an accent means “or”.', 'd’où = de + où (ở đâu). Où có dấu huyền; ou không dấu nghĩa là “hoặc”.') },
        ]),
        mcq('w01d05-g-e1', 'grammar', 'presenting', L('You introduce your friend Karim to your boss. What do you say to your boss?', 'Bạn giới thiệu bạn mình là Karim với sếp. Bạn nói gì với sếp?'),
          ['Je te présente Karim.', 'Je vous présente Karim.'], 1, L('You say vous to your boss: je vous présente.', 'Bạn dùng vous với sếp: je vous présente.')),
        mcq('w01d05-g-e2', 'grammar', 'presenting', L('You introduce Karim to your friend Léa. What do you say to Léa?', 'Bạn giới thiệu Karim với bạn mình là Léa. Bạn nói gì với Léa?'),
          ['Léa, je te présente Karim.', 'Léa, je vous présente Karim.'], 0, L('Léa is a friend (tu): je te présente.', 'Léa là bạn (tu): je te présente.')),
        text('w01d05-g-e3', 'grammar', 'presenting', L('Complete (polite): Madame Petit, je ___ présente Linh.', 'Hoàn thành (lịch sự): Madame Petit, je ___ présente Linh.'), ['vous'],
          L('Polite: je vous présente.', 'Lịch sự: je vous présente.'), { frame: 'Madame Petit, je ___ présente Linh.' }),
        text('w01d05-g-e4', 'grammar', 'introductions', L('Write the informal question: “Where are you from?”', 'Viết câu hỏi thân mật: “Bạn đến từ đâu?”'), ['Tu es d’où ?', 'D’où tu es ?', 'D’où es-tu ?', 'D’où est-ce que tu es ?', 'Tu viens d’où ?', 'D’où tu viens ?', 'D’où viens-tu ?', 'D’où est-ce que tu viens ?'],
          L('Tu es d’où ? — d’ with an apostrophe, où with a grave accent. (Tu viens d’où ?, with the verb venir, is also very common.)', 'Tu es d’où ? — d’ có dấu nháy, où có dấu huyền. (Tu viens d’où ?, với động từ venir, cũng rất phổ biến.)')),
        mcq('w01d05-g-e5', 'grammar', 'agreement', L('Linh (a woman) meets your boss. What does she say?', 'Linh (nữ) gặp sếp của bạn. Cô ấy nói gì?'), ['Ravi de vous rencontrer !', 'Ravie de vous rencontrer !', 'Ravie de te rencontrer !'], 1,
          L('A woman: ravie. To a boss: vous.', 'Người nữ: ravie. Với sếp: vous.')),
        order('w01d05-g-e6', 'grammar', 'introductions', L('Put the words in order: “I’m from Hue. And you?” (polite)', 'Sắp xếp các từ: “Tôi đến từ Huế. Còn ông/bà?” (lịch sự)'),
          ['Je', 'suis', 'de', 'Hué.', 'Et', 'vous', '?'], L('Je suis de Hué. Et vous ?', 'Je suis de Hué. Et vous ?'), ['vous', 'Hué.', 'Je', '?', 'de', 'Et', 'suis']),
      ],
    },
    {
      id: 'w01d05-pron', type: 'pronunciation', skill: 'pronunciation', minutes: { 45: 6, 60: 8 }, outcomes: ['o-intonation'],
      title: L('Pronunciation: question intonation', 'Phát âm: ngữ điệu câu hỏi'),
      steps: [
        info('w01d05-p-i1', L('Asking with your voice', 'Hỏi bằng giọng'), [
          { t: 'p', text: L('In everyday French you can turn a statement into a yes/no question just by raising your voice at the end. The words stay the same.', 'Trong tiếng Pháp hằng ngày, bạn có thể biến một câu kể thành câu hỏi có/không chỉ bằng cách lên giọng ở cuối câu. Các từ vẫn giữ nguyên.') },
          { t: 'examples', rows: [
            ['Vous êtes étudiante.', L('You are a student. (voice falls)', 'Chị là sinh viên. (giọng xuống)')],
            ['Vous êtes étudiante ?', L('Are you a student? (voice rises)', 'Chị là sinh viên à? (giọng lên)')],
            ['Tu es de Lyon ?', L('Are you from Lyon? (voice rises)', 'Bạn đến từ Lyon à? (giọng lên)')]] },
          { t: 'tip', text: L('French stresses the last syllable of a group, not the first: é-tu-diANTE, bon-JOUR. Keep the other syllables even.', 'Tiếng Pháp nhấn ở âm tiết cuối của cụm từ, không phải âm đầu: é-tu-diANTE, bon-JOUR. Giữ các âm tiết còn lại đều nhau.') },
          { t: 'compare', text: L('Vietnamese uses tones on every syllable and question words like “không” or “à”. In French, the pitch movement is over the whole sentence and only the end goes up.', 'Tiếng Việt dùng thanh điệu cho từng âm tiết và từ để hỏi như “không” hay “à”. Trong tiếng Pháp, cao độ thay đổi trên cả câu và chỉ cuối câu lên giọng.') },
          { t: 'p', text: L('The device voice does not always make the rise clear. Exaggerate it when you practise.', 'Giọng đọc của thiết bị không phải lúc nào cũng lên giọng rõ. Hãy cường điệu khi luyện tập.') },
        ]),
        { id: 'w01d05-p-rep', kind: 'repeat', heading: L('Listen and repeat: statement, then question', 'Nghe và nhắc lại: câu kể, rồi câu hỏi'), items: [
          { fr: 'Tu es étudiant.', ipa: 'ty ɛ e.ty.djɑ̃' }, { fr: 'Tu es étudiant ?', ipa: 'ty ɛ e.ty.djɑ̃ ↗' },
          { fr: 'Vous êtes de Paris.', ipa: 'vu.z‿ɛt də pa.ʁi' }, { fr: 'Vous êtes de Paris ?', ipa: 'vu.z‿ɛt də pa.ʁi ↗' },
          { fr: 'Ça va.', ipa: 'sa va ↘' }, { fr: 'Ça va ?', ipa: 'sa va ↗' }] },
        mcq('w01d05-p-e1', 'pronunciation', 'intonation', L('Where does the voice rise in Vous êtes de Lyon ?', 'Trong Vous êtes de Lyon ?, giọng lên ở đâu?'), ['On Vous', 'On êtes', 'On the end: Lyon'], 2,
          L('In a yes/no question the voice rises at the end of the sentence.', 'Trong câu hỏi có/không, giọng lên ở cuối câu.'), { optionsVi: ['Ở Vous', 'Ở êtes', 'Ở cuối: Lyon'] }),
        mcq('w01d05-p-e2', 'pronunciation', 'intonation', L('Which syllable is stressed in étudiante?', 'Âm tiết nào được nhấn trong étudiante?'), ['é', 'tu', 'diante'], 2,
          L('French stresses the last pronounced syllable: é-tu-DIANTE.', 'Tiếng Pháp nhấn âm tiết cuối được đọc: é-tu-DIANTE.')),
      ],
    },
    {
      id: 'w01d05-listen', type: 'listening', skill: 'listening', minutes: { 45: 9, 60: 12 }, outcomes: ['o-introduce', 'o-smalltalk'],
      title: L('Listening: two introductions', 'Nghe: hai lần giới thiệu'),
      steps: [
        { id: 'w01d05-l-d1', kind: 'dialogue', heading: L('Dialogue 1 — At a party', 'Hội thoại 1 — Ở bữa tiệc'),
          context: L('Léa introduces her friend Karim to Minh.', 'Léa giới thiệu bạn mình là Karim với Minh.'), lines: [
          { sp: 'Léa', fr: 'Minh, je te présente Karim, un ami.', en: 'Minh, this is Karim, a friend.', vi: 'Minh, giới thiệu với bạn, đây là Karim, một người bạn.' },
          { sp: 'Minh', fr: 'Salut, Karim ! Enchanté.', en: 'Hi, Karim! Nice to meet you.', vi: 'Chào Karim! Rất vui được gặp bạn.' },
          { sp: 'Karim', fr: 'Enchanté ! Tu es d’où, Minh ?', en: 'Nice to meet you! Where are you from, Minh?', vi: 'Rất vui được gặp bạn! Minh đến từ đâu?' },
          { sp: 'Minh', fr: 'Je suis de Hué, au Vietnam. Et toi ?', en: 'I’m from Hue, in Vietnam. And you?', vi: 'Mình đến từ Huế, ở Việt Nam. Còn bạn?' },
          { sp: 'Karim', fr: 'Moi, je suis de Marseille.', en: 'I’m from Marseille.', vi: 'Mình đến từ Marseille.' }] },
        mcq('w01d05-l-q1', 'listening', 'introductions', L('Where is Karim from?', 'Karim đến từ đâu?'), ['Hué', 'Marseille', 'Paris'], 1,
          L('Moi, je suis de Marseille.', 'Moi, je suis de Marseille.')),
        mcq('w01d05-l-q2', 'listening', 'presenting', L('How does Léa introduce Karim?', 'Léa giới thiệu Karim thế nào?'), ['Je vous présente Karim.', 'Voici Karim, un collègue.', 'Je te présente Karim, un ami.'], 2,
          L('Minh is her friend, so she uses je te présente.', 'Minh là bạn của cô ấy, nên cô ấy dùng je te présente.')),
        { id: 'w01d05-l-d2', kind: 'dialogue', heading: L('Dialogue 2 — At a conference', 'Hội thoại 2 — Ở hội nghị'),
          context: L('A woman introduces a new colleague to a client.', 'Một phụ nữ giới thiệu đồng nghiệp mới với khách hàng.'), lines: [
          { sp: 'Mme Petit', fr: 'Monsieur Garnier, je vous présente Linh Nguyen, une nouvelle collègue.', en: 'Mr Garnier, may I introduce Linh Nguyen, a new colleague.', vi: 'Thưa ông Garnier, xin giới thiệu với ông, đây là Linh Nguyen, một đồng nghiệp mới.' },
          { sp: 'M. Garnier', fr: 'Enchanté, madame. Vous êtes d’où ?', en: 'Nice to meet you, madam. Where are you from?', vi: 'Rất vui được gặp chị. Chị đến từ đâu?' },
          { sp: 'Linh', fr: 'Je suis de Hanoï, mais j’habite à Lyon. Ravie de vous rencontrer !', en: 'I’m from Hanoi, but I live in Lyon. Delighted to meet you!', vi: 'Tôi đến từ Hà Nội, nhưng tôi sống ở Lyon. Rất vui được gặp ông!' },
          { sp: 'M. Garnier', fr: 'Moi de même. Bienvenue !', en: 'Likewise. Welcome!', vi: 'Tôi cũng vậy. Chào mừng chị!' }],
          glossary: [['Moi de même.', L('Likewise. (more formal than moi aussi)', 'Tôi cũng vậy. (trang trọng hơn moi aussi)')]] },
        mcq('w01d05-l-q3', 'listening', 'tu-vous', L('Do Linh and M. Garnier use tu or vous?', 'Linh và ông Garnier dùng tu hay vous?'), ['tu', 'vous'], 1,
          L('Je vous présente… Vous êtes d’où ? — a professional situation.', 'Je vous présente… Vous êtes d’où ? — tình huống công việc.')),
        mcq('w01d05-l-q4', 'listening', 'introductions', L('Where does Linh live?', 'Linh sống ở đâu?'), ['Hanoï', 'Lyon', 'Marseille'], 1,
          L('Je suis de Hanoï, mais j’habite à Lyon.', 'Je suis de Hanoï, mais j’habite à Lyon.')),
        dictation('w01d05-l-dict1', 'Je vous présente Linh.', L('Je vous présente Linh. — é in présente.', 'Je vous présente Linh. — é trong présente.')),
      ],
    },
    {
      id: 'w01d05-speak', type: 'production', skill: 'speaking', minutes: { 45: 11, 60: 15 }, outcomes: ['o-introduce', 'o-smalltalk', 'o-intonation'],
      title: L('Speaking: role-plays', 'Nói: đóng vai'),
      steps: [
        info('w01d05-s-how', L('How to practise speaking here', 'Cách luyện nói ở đây'), [
          { t: 'list', items: [
            L('Listen to the question twice.', 'Nghe câu hỏi hai lần.'),
            L('Say your answer out loud before you record. Then record it.', 'Nói to câu trả lời trước khi ghi âm. Rồi ghi âm.'),
            L('Open the model answer, compare, and rate yourself honestly. The app cannot score your pronunciation.', 'Mở câu trả lời mẫu, so sánh và tự đánh giá thật lòng. Ứng dụng không chấm được phát âm của bạn.')] },
        ]),
        { id: 'w01d05-s1', kind: 'speak', skill: 'speaking',
          prompt: L('At a party, someone your age greets you. Answer: say hi, give your name and ask theirs.', 'Ở bữa tiệc, một người cùng tuổi chào bạn. Trả lời: chào lại, nói tên bạn và hỏi tên họ.'),
          question: 'Salut !', reference: 'Salut ! Moi, c’est Minh. Et toi, tu t’appelles comment ?' },
        { id: 'w01d05-s2', kind: 'speak', skill: 'speaking',
          prompt: L('A new colleague asks where you are from. Answer politely and ask back.', 'Một đồng nghiệp mới hỏi bạn đến từ đâu. Trả lời lịch sự và hỏi lại.'),
          question: 'Vous êtes d’où ?', reference: 'Je suis de Hanoï, mais j’habite à Lyon. Et vous ?' },
        { id: 'w01d05-s3', kind: 'speak', skill: 'speaking',
          prompt: L('Introduce your friend Léa to your teacher, Mme Dubois.', 'Giới thiệu bạn mình là Léa với cô giáo, bà Dubois.'),
          question: 'Bonjour ! Qui est-ce ?', reference: 'Madame Dubois, je vous présente Léa, une amie.' },
        { id: 'w01d05-s4', kind: 'speak', skill: 'speaking', optional45: true,
          prompt: L('Ask the question with rising intonation: “Are you a student?” (polite, to a woman)', 'Đặt câu hỏi bằng giọng lên: “Chị là sinh viên à?” (lịch sự, với nữ)'),
          question: 'Je m’appelle Sofia.', reference: 'Enchanté, Sofia. Vous êtes étudiante ?' },
      ],
    },
    {
      id: 'w01d05-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 5, 60: 7 }, outcomes: ['o-introduce', 'o-smalltalk'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        mcq('w01d05-c1', 'vocabulary', 'polite-phrases', L('You bump into someone by accident. What do you say?', 'Bạn vô tình va vào ai đó. Bạn nói gì?'), ['Bien sûr !', 'Désolé !', 'Moi aussi !'], 1,
          L('Désolé(e) ! apologises. (Pardon ! also works.)', 'Désolé(e) ! là lời xin lỗi. (Pardon ! cũng được.)')),
        text('w01d05-c2', 'grammar', 'presenting', L('Translate (informal, to your friend Hugo): “Hugo, this is Léa.” Use je te présente.', 'Dịch (thân mật, với bạn Hugo): “Hugo, đây là Léa.” Dùng je te présente.'),
          ['Hugo, je te présente Léa.'], L('Hugo, je te présente Léa.', 'Hugo, je te présente Léa.')),
        mcq('w01d05-c3', 'grammar', 'etre', L('Review from day 4: Karim et Léa … à Lyon.', 'Ôn ngày 4: Karim et Léa … à Lyon.'), ['est', 'sommes', 'sont'], 2,
          L('Two people (ils): sont.', 'Hai người (ils): sont.')),
        mcq('w01d05-c4', 'vocabulary', 'greetings', L('It’s Friday afternoon. You leave work. What do you say to colleagues?', 'Chiều thứ Sáu, bạn tan làm. Bạn nói gì với đồng nghiệp?'), ['Bon week-end !', 'Bonsoir !', 'Enchanté !'], 0,
          L('Bon week-end ! — have a good weekend.', 'Bon week-end ! — cuối tuần vui vẻ.')),
      ],
    },
  ],
};

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-11-29', by: 'Claude (AI acting as French teacher) + automated QA', notes: 'Register fix: Moi de même instead of Moi aussi in a professional meeting; French spellings Hué / Hanoï in options.' };

require('./_culture')(day);
module.exports = day;
