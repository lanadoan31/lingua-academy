// Week 7 · Day 2 — Yes/no questions; est-ce que; si; hearing spoken negation without ne. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-estceque', fr: 'est-ce que', pos: 'expression', ipa: 'ɛs.kə', en: '(turns a sentence into a yes/no question)', vi: '(biến câu kể thành câu hỏi có/không)',
    ex: { fr: 'Est-ce que tu es libre ce soir ?', en: 'Are you free this evening?', vi: 'Tối nay bạn có rảnh không?' },
    note: L('Before a vowel: est-ce qu’il, est-ce qu’elle.', 'Trước nguyên âm: est-ce qu’il, est-ce qu’elle.') },
  { id: 'v-si', fr: 'si', pos: 'adverb', ipa: 'si', en: 'yes (answering a negative question)', vi: 'có chứ (đáp lại câu hỏi phủ định)',
    ex: { fr: '— Tu n’aimes pas le café ? — Si, j’adore ça !', en: '— Don’t you like coffee? — Yes, I love it!', vi: '— Bạn không thích cà phê à? — Có chứ, mình mê lắm!' },
    note: L('Use si, not oui, to contradict a negative question.', 'Dùng si, không dùng oui, để phản bác một câu hỏi phủ định.') },
  { id: 'v-peutetre', fr: 'peut-être', pos: 'adverb', ipa: 'pø.tɛtʁ', en: 'maybe, perhaps', vi: 'có lẽ, có thể',
    ex: { fr: 'Demain, peut-être.', en: 'Tomorrow, maybe.', vi: 'Có lẽ là ngày mai.' }, note: L('With a hyphen.', 'Có gạch nối.') },
  { id: 'v-vrai', fr: 'vrai / vraie', pos: 'adjective', ipa: 'vʁɛ', en: 'true', vi: 'đúng, thật',
    ex: { fr: 'C’est vrai ?', en: 'Is that true? Really?', vi: 'Thật à?' }, note: null },
  { id: 'v-faux', fr: 'faux / fausse', pos: 'adjective', ipa: 'fo, fos', en: 'false, wrong', vi: 'sai',
    ex: { fr: 'Vrai ou faux ?', en: 'True or false?', vi: 'Đúng hay sai?' }, note: L('Feminine: fausse.', 'Giống cái: fausse.') },
  { id: 'v-pasencore', fr: 'pas encore', pos: 'expression', ipa: 'pa.z‿ɑ̃.kɔʁ', en: 'not yet', vi: 'chưa',
    ex: { fr: 'Je ne sais pas encore.', en: 'I don’t know yet.', vi: 'Tôi chưa biết.' }, note: null },
  { id: 'v-question', fr: 'question', pos: 'noun', gender: 'f', article: 'la', plural: 'questions', ipa: 'kɛs.tjɔ̃', en: 'question', vi: 'câu hỏi',
    ex: { fr: 'J’ai une question, madame.', en: 'I have a question.', vi: 'Thưa cô, em có một câu hỏi.' }, note: L('-tion: feminine.', '-tion: giống cái.') },
  { id: 'v-reponse', fr: 'réponse', pos: 'noun', gender: 'f', article: 'la', plural: 'réponses', ipa: 'ʁe.pɔ̃s', en: 'answer', vi: 'câu trả lời',
    ex: { fr: 'C’est la bonne réponse !', en: 'That’s the right answer!', vi: 'Đó là câu trả lời đúng!' }, note: null },
];

const day = {
  ...meta(7, 2, 'a1', L('Questions and answers: est-ce que, oui, si', 'Hỏi và đáp: est-ce que, oui, si')),
  prerequisites: ['fr-a1-w07-d01'],
  outcomes: [
    { id: 'o-yesno', ...L('Ask yes/no questions with est-ce que or with intonation.', 'Đặt câu hỏi có/không với est-ce que hoặc bằng ngữ điệu.') },
    { id: 'o-si', ...L('Answer oui, non or si correctly.', 'Trả lời đúng oui, non hoặc si.') },
    { id: 'o-spoken-neg', ...L('Understand everyday spoken negation without ne (je sais pas, c’est pas grave).', 'Hiểu câu phủ định trong khẩu ngữ không có ne (je sais pas, c’est pas grave).') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w07d02-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 6, 60: 8 }, outcomes: ['o-yesno', 'o-si'],
      title: L('New words: questions and answers', 'Từ mới: câu hỏi và câu trả lời'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w07d02-v-match', 'vocabulary', 'questions', L('Match each word with its meaning.', 'Nối mỗi từ với nghĩa của nó.'),
          [['peut-être', L('maybe', 'có lẽ')], ['vrai', L('true', 'đúng')], ['faux', L('false', 'sai')],
           ['pas encore', L('not yet', 'chưa')], ['la question', L('the question', 'câu hỏi')], ['la réponse', L('the answer', 'câu trả lời')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w07d02-v-e1', 'vocabulary', 'questions', L('“Tu n’es pas français ?” You ARE French. You answer:', '“Tu n’es pas français ?” Bạn LÀ người Pháp. Bạn trả lời:'), ['Si, je suis français.', 'Oui, je suis français.', 'Non, je suis français.'], 0,
          L('To contradict a negative question: si.', 'Để phản bác câu hỏi phủ định: si.')),
      ],
    },
    {
      id: 'w07d02-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 12, 60: 15 }, outcomes: ['o-yesno', 'o-si', 'o-spoken-neg'],
      title: L('Grammar: yes/no questions', 'Ngữ pháp: câu hỏi có/không'),
      grammarTopic: { id: 'g-yesno-questions', level: 'a1', title: L('Yes/no questions: intonation, est-ce que; oui / non / si', 'Câu hỏi có/không: ngữ điệu, est-ce que; oui / non / si') },
      steps: [
        info('w07d02-g-i1', L('Two everyday ways to ask', 'Hai cách hỏi hằng ngày'), [
          { t: 'objective', text: L('By the end of this lesson you can ask yes/no questions and answer negative questions correctly.', 'Cuối bài, bạn có thể đặt câu hỏi có/không và trả lời đúng câu hỏi phủ định.') },
          { t: 'patterns', rows: [
            ['Tu es libre ce soir ?', L('statement + rising voice', 'câu kể + giọng lên cao'), L('Are you free tonight?', 'Tối nay bạn rảnh không?')],
            ['Est-ce que tu es libre ce soir ?', L('est-ce que + statement', 'est-ce que + câu kể'), L('Are you free tonight?', 'Tối nay bạn có rảnh không?')],
            ['Est-ce qu’il habite ici ?', L('est-ce qu’ before a vowel', 'est-ce qu’ trước nguyên âm'), L('Does he live here?', 'Anh ấy có sống ở đây không?')]] },
          { t: 'compare', text: L('est-ce que works like Vietnamese có… không: it simply marks the question. The word order of the sentence does not change.', 'est-ce que giống như có… không trong tiếng Việt: nó chỉ đánh dấu câu hỏi. Trật tự từ trong câu không đổi.') },
        ]),
        info('w07d02-g-i2', L('oui, non, si', 'oui, non, si'), [
          { t: 'examples', rows: [
            ['Tu aimes le thé ? — Oui. / Non.', L('positive question: oui or non', 'câu hỏi khẳng định: oui hoặc non')],
            ['Tu n’aimes pas le thé ? — Si, j’aime le thé !', L('negative question, you disagree: si', 'câu hỏi phủ định, bạn không đồng ý: si')],
            ['Tu n’aimes pas le thé ? — Non, je n’aime pas le thé.', L('negative question, you agree: non', 'câu hỏi phủ định, bạn đồng ý: non')]] },
          { t: 'p', text: L('In everyday speech, French people often drop ne: je sais pas, c’est pas grave, j’aime pas ça. Understand it when you hear it, but write ne… pas.', 'Trong giao tiếp hằng ngày, người Pháp thường bỏ ne: je sais pas, c’est pas grave, j’aime pas ça. Hãy hiểu khi nghe thấy, nhưng khi viết thì dùng ne… pas.') },
          { t: 'mistakes', rows: [
            ['Tu n’es pas libre ? — Oui, je suis libre.', 'Tu n’es pas libre ? — Si, je suis libre.', L('Contradicting a negative question: si.', 'Phản bác câu hỏi phủ định: si.')],
            ['Est-ce que il travaille ?', 'Est-ce qu’il travaille ?', L('que → qu’ before a vowel.', 'que → qu’ trước nguyên âm.')],
            ['Est-ce que tu es libre est ?', 'Est-ce que tu es libre ?', L('Don’t add anything else: est-ce que + normal sentence.', 'Không thêm gì khác: est-ce que + câu bình thường.')]] },
        ]),
        text('w07d02-g-e1', 'grammar', 'questions', L('Make a question with est-ce que: Tu parles anglais. → ___ tu parles anglais ?', 'Đặt câu hỏi với est-ce que: Tu parles anglais. → ___ tu parles anglais ?'), ['Est-ce que'], L('Est-ce que + statement.', 'Est-ce que + câu kể.'), { frame: '___ tu parles anglais ?' }),
        text('w07d02-g-e2', 'grammar', 'questions', L('Make a question: Elle habite à Lyon. → ___ elle habite à Lyon ?', 'Đặt câu hỏi: Elle habite à Lyon. → ___ elle habite à Lyon ?'), ['Est-ce qu’'], L('Before elle: est-ce qu’.', 'Trước elle: est-ce qu’.'), { frame: '___ elle habite à Lyon ?' }),
        mcq('w07d02-g-e3', 'grammar', 'questions', L('“Tu n’as pas de vélo ?” You have one. You answer:', '“Tu n’as pas de vélo ?” Bạn có xe đạp. Bạn trả lời:'), ['Oui, j’ai un vélo.', 'Non, j’ai un vélo.', 'Si, j’ai un vélo.'], 2, L('si contradicts a negative question.', 'si phản bác câu hỏi phủ định.')),
        mcq('w07d02-g-e4', 'grammar', 'questions', L('“Tu n’es pas libre ce soir ?” You aren’t free. You answer:', '“Tu n’es pas libre ce soir ?” Bạn không rảnh. Bạn trả lời:'), ['Non, je ne suis pas libre.', 'Si, je ne suis pas libre.', 'Oui, je ne suis pas libre.'], 0, L('You agree with the negative: non.', 'Bạn đồng ý với câu phủ định: non.')),
        mcq('w07d02-g-e5', 'grammar', 'negation', L('You hear: “Je sais pas.” What does it mean?', 'Bạn nghe: “Je sais pas.” Câu đó nghĩa là gì?'), ['I know.', 'I don’t know.', 'I know now.'], 1, L('Spoken form of je ne sais pas: ne is dropped.', 'Dạng khẩu ngữ của je ne sais pas: bỏ ne.'), { optionsVi: ['Tôi biết.', 'Tôi không biết.', 'Giờ tôi biết rồi.'] }),
        text('w07d02-g-e6', 'grammar', 'questions', L('Translate with est-ce que: “Do you like music?” (tu)', 'Dịch với est-ce que: “Bạn có thích âm nhạc không?” (tu)'), ['Est-ce que tu aimes la musique ?'], L('Est-ce que tu aimes la musique ?', 'Est-ce que tu aimes la musique ?')),
        order('w07d02-g-e7', 'grammar', 'questions', L('Put the words in order: “Does he work here?”', 'Sắp xếp các từ: “Anh ấy có làm việc ở đây không?”'),
          ['Est-ce', 'qu’il', 'travaille', 'ici', '?'], L('Est-ce qu’il travaille ici ?', 'Est-ce qu’il travaille ici ?'), ['ici', 'travaille', '?', 'Est-ce', 'qu’il']),
      ],
    },
    {
      id: 'w07d02-listen', type: 'listening', skill: 'listening', minutes: { 45: 17, 60: 22 }, outcomes: ['o-spoken-neg', 'o-yesno', 'o-si'],
      title: L('Listening: real conversations', 'Nghe: hội thoại thực tế'),
      steps: [
        mcq('w07d02-l-q1', 'listening', 'negation', L('Listen. Positive or negative?', 'Nghe. Khẳng định hay phủ định?'), ['positive', 'negative'], 1, L('C’est pas grave — negative, ne dropped.', 'C’est pas grave — phủ định, bỏ ne.'), { audio: 'C’est pas grave.', optionsVi: ['khẳng định', 'phủ định'] }),
        mcq('w07d02-l-q2', 'listening', 'questions', L('Listen. Is it a question?', 'Nghe. Đó có phải câu hỏi không?'), ['yes', 'no'], 0, L('Est-ce que… always marks a question.', 'Est-ce que… luôn đánh dấu câu hỏi.'), { audio: 'Est-ce que tu habites à Lyon ?', optionsVi: ['có', 'không'] }),
        mcq('w07d02-l-q3', 'listening', 'questions', L('Listen to the answer. Does the person like tea?', 'Nghe câu trả lời. Người đó có thích trà không?'), ['yes', 'no'], 0, L('Si, j’aime le thé ! — si means yes.', 'Si, j’aime le thé ! — si nghĩa là có.'), { audio: 'Tu n’aimes pas le thé ? Si, j’aime le thé !', optionsVi: ['có', 'không'] }),
        { id: 'w07d02-l-d1', kind: 'dialogue', heading: L('This evening?', 'Tối nay nhé?'), context: L('Hugo phones Karim. They speak quickly and informally.', 'Hugo gọi điện cho Karim. Họ nói nhanh và thân mật.'), lines: [
          { sp: 'Hugo', fr: 'Est-ce que tu es libre ce soir ? Il y a un film d’action au cinéma.', en: 'Are you free this evening? There’s an action film at the cinema.', vi: 'Tối nay cậu rảnh không? Rạp đang chiếu một phim hành động.' },
          { sp: 'Karim', fr: 'Non, je suis pas libre, je travaille jusqu’à minuit.', en: 'No, I’m not free, I’m working until midnight.', vi: 'Không, tớ không rảnh, tớ làm đến nửa đêm.' },
          { sp: 'Hugo', fr: 'Et demain soir ?', en: 'And tomorrow evening?', vi: 'Thế tối mai?' },
          { sp: 'Karim', fr: 'Demain, peut-être. Je sais pas encore.', en: 'Tomorrow, maybe. I don’t know yet.', vi: 'Mai thì có lẽ. Tớ chưa biết.' },
          { sp: 'Hugo', fr: 'Tu n’aimes pas les films d’action ?', en: 'Don’t you like action films?', vi: 'Cậu không thích phim hành động à?' },
          { sp: 'Karim', fr: 'Si ! J’adore ça ! C’est pas le problème.', en: 'Yes! I love them! That’s not the problem.', vi: 'Có chứ! Tớ mê lắm! Không phải vấn đề đó.' }],
          glossary: [['jusqu’à minuit', L('until midnight', 'đến nửa đêm')], ['je suis pas, je sais pas, c’est pas', L('spoken forms without ne (written: je ne suis pas…)', 'dạng khẩu ngữ không có ne (khi viết: je ne suis pas…)')]] },
        mcq('w07d02-l-q4', 'listening', 'negation', L('Is Karim free this evening?', 'Tối nay Karim có rảnh không?'), ['Yes', 'No, he works until midnight', 'Maybe'], 1, L('je suis pas libre, je travaille jusqu’à minuit.', 'je suis pas libre, je travaille jusqu’à minuit.'), { optionsVi: ['Có', 'Không, anh ấy làm đến nửa đêm', 'Có lẽ'] }),
        mcq('w07d02-l-q5', 'listening', 'questions', L('Does Karim like action films?', 'Karim có thích phim hành động không?'), ['Yes, he loves them', 'No, not at all', 'He doesn’t know'], 0, L('Si ! J’adore ça !', 'Si ! J’adore ça !'), { optionsVi: ['Có, anh ấy rất mê', 'Không, chẳng chút nào', 'Anh ấy không biết'] }),
        { id: 'w07d02-l-d2', kind: 'dialogue', heading: L('Radio quiz: vrai ou faux ?', 'Câu đố trên đài: đúng hay sai?'), context: L('A presenter asks a listener questions about France.', 'Một người dẫn chương trình hỏi thính giả các câu hỏi về nước Pháp.'), lines: [
          { sp: 'Animateur', fr: 'Première question : est-ce que Lyon est la capitale de la France ?', en: 'First question: is Lyon the capital of France?', vi: 'Câu hỏi thứ nhất: Lyon có phải là thủ đô của Pháp không?' },
          { sp: 'Auditrice', fr: 'Non, ce n’est pas la capitale. C’est Paris !', en: 'No, it isn’t the capital. It’s Paris!', vi: 'Không, đó không phải là thủ đô. Là Paris!' },
          { sp: 'Animateur', fr: 'Bonne réponse ! Deuxième question, vrai ou faux : la fête nationale, c’est le 14 juillet.', en: 'Correct! Second question, true or false: the national holiday is on the 14th of July.', vi: 'Chính xác! Câu thứ hai, đúng hay sai: Quốc khánh là ngày 14 tháng Bảy.' },
          { sp: 'Auditrice', fr: 'Vrai !', en: 'True!', vi: 'Đúng!' },
          { sp: 'Animateur', fr: 'Bravo ! Et est-ce qu’on parle français en Belgique ?', en: 'Well done! And do people speak French in Belgium?', vi: 'Hoan hô! Còn ở Bỉ người ta có nói tiếng Pháp không?' },
          { sp: 'Auditrice', fr: 'Oui, mais pas seulement : on parle aussi néerlandais et allemand.', en: 'Yes, but not only: people also speak Dutch and German.', vi: 'Có, nhưng không chỉ vậy: người ta còn nói tiếng Hà Lan và tiếng Đức.' }],
          glossary: [['la capitale', L('the capital city', 'thủ đô')], ['pas seulement', L('not only', 'không chỉ')], ['la Belgique', L('Belgium', 'nước Bỉ')]] },
        mcq('w07d02-l-q6', 'listening', 'questions', L('What is the answer to the first question?', 'Câu trả lời cho câu hỏi thứ nhất là gì?'), ['Lyon is the capital', 'The capital is Paris, not Lyon', 'She doesn’t know'], 1,
          L('Non, ce n’est pas la capitale. C’est Paris !', 'Non, ce n’est pas la capitale. C’est Paris !'), { optionsVi: ['Lyon là thủ đô', 'Thủ đô là Paris, không phải Lyon', 'Cô ấy không biết'] }),
        mcq('w07d02-l-q7', 'listening', 'languages', L('Which languages are spoken in Belgium, according to the listener?', 'Theo thính giả, ở Bỉ người ta nói những thứ tiếng nào?'), ['Only French', 'French and English', 'French, Dutch and German'], 2,
          L('on parle aussi néerlandais et allemand. (Belgium has three official languages.)', 'on parle aussi néerlandais et allemand. (Bỉ có ba ngôn ngữ chính thức.)'), { optionsVi: ['Chỉ tiếng Pháp', 'Tiếng Pháp và tiếng Anh', 'Tiếng Pháp, tiếng Hà Lan và tiếng Đức'] }),
        dictation('w07d02-l-dict1', 'Est-ce que tu es libre ce soir ?', L('Est-ce que + statement; ce soir = this evening.', 'Est-ce que + câu kể; ce soir = tối nay.')),
        dictation('w07d02-l-dict2', 'Je ne sais pas encore.', L('Written: ne… pas, even if people often say je sais pas.', 'Khi viết: ne… pas, dù người ta hay nói je sais pas.'), ['Je ne sais pas encore']),
      ],
    },
    {
      id: 'w07d02-produce', type: 'production', skill: 'speaking', minutes: { 45: 5, 60: 7 }, outcomes: ['o-yesno', 'o-si'],
      title: L('Speaking and writing: ask and answer', 'Nói và viết: hỏi và đáp'),
      steps: [
        { id: 'w07d02-s1', kind: 'speak', skill: 'speaking',
          prompt: L('Your friend thinks you don’t like music. Contradict them with si, then add something.', 'Bạn của bạn nghĩ bạn không thích âm nhạc. Hãy phản bác bằng si, rồi nói thêm.'),
          question: 'Tu n’aimes pas la musique ?', reference: 'Si ! J’adore la musique. J’écoute la radio tous les jours.' },
        { id: 'w07d02-w1', kind: 'write', skill: 'writing', optional45: true,
          prompt: L('Write three yes/no questions with est-ce que for a new classmate.', 'Viết ba câu hỏi có/không với est-ce que cho một bạn cùng lớp mới.'),
          model: 'Est-ce que tu habites à Lyon ? Est-ce que tu parles anglais ? Est-ce qu’il y a un café près de l’école ?',
          hints: [
            { re: "\\best-ce qu(e|['’])", label: L('est-ce que used.', 'Đã dùng est-ce que.'), miss: L('Start your questions with est-ce que.', 'Bắt đầu câu hỏi bằng est-ce que.') },
            { re: '\\?', label: L('Question marks.', 'Đã có dấu chấm hỏi.'), miss: L('End each question with ? (with a space before it).', 'Kết thúc mỗi câu hỏi bằng ? (có khoảng trắng phía trước).') }],
          checklist: [L('est-ce qu’ before a vowel.', 'est-ce qu’ trước nguyên âm.'), L('Normal word order after est-ce que.', 'Trật tự từ bình thường sau est-ce que.')] },
      ],
    },
    {
      id: 'w07d02-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 5, 60: 8 }, outcomes: ['o-si', 'o-yesno'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        mcq('w07d02-c1', 'grammar', 'questions', L('Which answer contradicts “Tu ne travailles pas ?”', 'Câu trả lời nào phản bác “Tu ne travailles pas ?”'), ['Non.', 'Si.', 'Oui.'], 1, L('si.', 'si.')),
        text('w07d02-c2', 'grammar', 'negation', L('Write in correct written French: “C’est pas grave.” → Ce ___ grave.', 'Viết đúng văn viết: “C’est pas grave.” → Ce ___ grave.'), ['n’est pas'], L('Ce n’est pas grave. (written with ne)', 'Ce n’est pas grave. (văn viết có ne)'), { frame: 'Ce ___ grave.' }),
        mcq('w07d02-c3', 'grammar', 'negation', L('Review from day 1: Il y a un parc ? — Non, il n’y a pas … parc.', 'Ôn ngày 1: Il y a un parc ? — Non, il n’y a pas … parc.'), ['un', 'de', 'le'], 1, L('un → de after a negative verb.', 'un → de sau động từ phủ định.')),
      ],
    },
  ],
};

day.provenance.created = '2026-11-30';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-11-30', by: 'Claude (AI acting as French teacher) + automated QA', notes: "A consolidation prompt said “C’___ grave” while its gap frame said “Ce ___ grave”; aligned. Checked si vs oui / non with negative questions, spoken negation without ne (recognition only, written forms keep ne), and Belgium’s three official languages." };

require('./_culture')(day);
module.exports = day;
