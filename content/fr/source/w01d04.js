// Week 1 · Day 4 — Être and writing a short introduction. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-etudiant', fr: 'étudiant', pos: 'noun', gender: 'm', article: 'l’', plural: 'étudiants', ipa: 'e.ty.djɑ̃', en: 'student (male, university or adult learner)', vi: 'sinh viên, học viên (nam)',
    ex: { fr: 'Je suis étudiant.', en: 'I am a student.', vi: 'Tôi là sinh viên.' },
    note: L('To say what someone is (job or status) with être, French uses no article: je suis étudiant, elle est étudiante. With an article, say c’est: c’est un étudiant.', 'Để nói ai đó là gì (nghề nghiệp, tư cách) với être, tiếng Pháp không dùng mạo từ: je suis étudiant, elle est étudiante. Nếu có mạo từ, nói c’est: c’est un étudiant.') },
  { id: 'v-etudiante', fr: 'étudiante', pos: 'noun', gender: 'f', article: 'l’', plural: 'étudiantes', ipa: 'e.ty.djɑ̃t', en: 'student (female)', vi: 'sinh viên, học viên (nữ)',
    ex: { fr: 'Linh est étudiante.', en: 'Linh is a student.', vi: 'Linh là sinh viên.' },
    note: L('The added -e makes the t pronounced: [e.ty.djɑ̃t].', 'Chữ -e thêm vào làm chữ t được đọc: [e.ty.djɑ̃t].') },
  { id: 'v-ville', fr: 'ville', pos: 'noun', gender: 'f', article: 'la', plural: 'villes', ipa: 'vil', en: 'town, city', vi: 'thành phố, thị trấn',
    ex: { fr: 'Lyon est une grande ville.', en: 'Lyon is a big city.', vi: 'Lyon là một thành phố lớn.' },
    note: L('ll is pronounced [l] here.', 'll ở đây đọc là [l].') },
  { id: 'v-jesuisde', fr: 'je suis de…', pos: 'expression', ipa: 'ʒə sɥi də', en: 'I’m from… (a town)', vi: 'tôi đến từ… (một thành phố)',
    ex: { fr: 'Je suis de Hanoï.', en: 'I’m from Hanoi.', vi: 'Tôi đến từ Hà Nội.' },
    note: L('de becomes d’ before a vowel: je suis d’Amiens.', 'de thành d’ trước nguyên âm: je suis d’Amiens.') },
  { id: 'v-jhabite', fr: 'j’habite à…', pos: 'expression', ipa: 'ʒa.bit a', en: 'I live in… (a town)', vi: 'tôi sống ở… (một thành phố)',
    ex: { fr: 'J’habite à Lyon.', en: 'I live in Lyon.', vi: 'Tôi sống ở Lyon.' },
    note: L('Use à before a town. The h is silent, so je becomes j’.', 'Dùng à trước tên thành phố. Chữ h không đọc, nên je thành j’.') },
  { id: 'v-ici', fr: 'ici', pos: 'adverb', ipa: 'i.si', en: 'here', vi: 'ở đây',
    ex: { fr: 'Nous sommes ici.', en: 'We are here.', vi: 'Chúng tôi ở đây.' }, note: null },
  { id: 'v-aussi', fr: 'aussi', pos: 'adverb', ipa: 'o.si', en: 'also, too', vi: 'cũng',
    ex: { fr: 'Elle est étudiante aussi.', en: 'She is a student too.', vi: 'Cô ấy cũng là sinh viên.' }, note: null },
  { id: 'v-et', fr: 'et', pos: 'conjunction', ipa: 'e', en: 'and', vi: 'và',
    ex: { fr: 'Paul et Léa sont à Paris.', en: 'Paul and Léa are in Paris.', vi: 'Paul và Léa đang ở Paris.' },
    note: L('The t is always silent, and there is never a liaison after et.', 'Chữ t luôn không đọc, và không bao giờ nối âm sau et.') },
  { id: 'v-mais', fr: 'mais', pos: 'conjunction', ipa: 'mɛ', en: 'but', vi: 'nhưng',
    ex: { fr: 'Je suis de Hué, mais j’habite à Paris.', en: 'I’m from Hue, but I live in Paris.', vi: 'Tôi đến từ Huế, nhưng tôi sống ở Paris.' }, note: null },
  { id: 'v-on', fr: 'on', pos: 'pronoun', ipa: 'ɔ̃', en: 'we (informal); people in general', vi: 'chúng ta, chúng tôi (thân mật); người ta',
    ex: { fr: 'On est à la maison.', en: 'We’re at home.', vi: 'Chúng tôi đang ở nhà.' },
    note: L('In speech, on usually replaces nous. It takes the il/elle form: on est.', 'Trong khẩu ngữ, on thường thay cho nous. Nó chia như il/elle: on est.') },
];

const etreRows = [
  ['je suis', 'ʒə sɥi', L('I am', 'tôi là / tôi ở')], ['tu es', 'ty ɛ', L('you are (informal)', 'bạn là (thân mật)')],
  ['il est', 'i.l‿ɛ', L('he is; it is', 'anh ấy là; nó là')], ['elle est', 'ɛ.l‿ɛ', L('she is; it is', 'cô ấy là; nó là')],
  ['on est', 'ɔ̃.n‿ɛ', L('we are (informal)', 'chúng ta là (thân mật)')], ['nous sommes', 'nu sɔm', L('we are', 'chúng tôi là')],
  ['vous êtes', 'vu.z‿ɛt', L('you are (polite / plural)', 'ông/bà/các bạn là')], ['ils sont', 'il sɔ̃', L('they are (men or mixed)', 'họ là (nam hoặc nhóm có nam)')],
  ['elles sont', 'ɛl sɔ̃', L('they are (only women)', 'họ là (toàn nữ)')],
];

const day = {
  ...meta(1, 4, 'pre-a1', L('Être and writing a short introduction', 'Être và viết một đoạn giới thiệu ngắn')),
  prerequisites: ['fr-a1-w01-d03'],
  outcomes: [
    { id: 'o-etre', ...L('Conjugate être in the present with all subject pronouns.', 'Chia động từ être ở thì hiện tại với mọi đại từ nhân xưng.') },
    { id: 'o-pron', ...L('Choose the right subject pronoun, including on and ils / elles.', 'Chọn đúng đại từ nhân xưng, kể cả on và ils / elles.') },
    { id: 'o-intro', ...L('Write a short introduction: name, where you are from, where you live and what you do.', 'Viết một đoạn giới thiệu ngắn: tên, quê, nơi sống và việc bạn làm.') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w01d04-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 6, 60: 8 }, outcomes: ['o-intro'],
      title: L('New words: introducing yourself', 'Từ mới: tự giới thiệu'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w01d04-v-match', 'vocabulary', 'introductions', L('Match each French word with its meaning.', 'Nối mỗi từ tiếng Pháp với nghĩa của nó.'),
          [['ici', L('here', 'ở đây')], ['aussi', L('also, too', 'cũng')], ['mais', L('but', 'nhưng')], ['la ville', L('the town, the city', 'thành phố')],
           ['j’habite à…', L('I live in…', 'tôi sống ở…')], ['je suis de…', L('I’m from…', 'tôi đến từ…')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w01d04-v-e1', 'vocabulary', 'introductions', L('Linh is a woman at university. Complete: Linh est …', 'Linh là nữ và đang học đại học. Hoàn thành: Linh est …'), ['étudiant', 'étudiante', 'une étudiante'], 1,
          L('A woman: étudiante. After être, no article: Linh est étudiante.', 'Người nữ: étudiante. Sau être, không có mạo từ: Linh est étudiante.')),
        mcq('w01d04-v-e2', 'vocabulary', 'introductions', L('Which sentence means “I live in Lyon”?', 'Câu nào nghĩa là “Tôi sống ở Lyon”?'), ['Je suis de Lyon.', 'J’habite à Lyon.', 'C’est Lyon.'], 1,
          L('J’habite à Lyon = I live in Lyon. Je suis de Lyon = I’m from Lyon.', 'J’habite à Lyon = Tôi sống ở Lyon. Je suis de Lyon = Tôi đến từ Lyon.')),
      ],
    },
    {
      id: 'w01d04-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 14, 60: 18 }, outcomes: ['o-etre', 'o-pron'],
      title: L('Grammar: être and the subject pronouns', 'Ngữ pháp: être và đại từ nhân xưng'),
      grammarTopic: { id: 'g-etre-present', level: 'pre-a1', title: L('Être in the present; subject pronouns', 'Être ở thì hiện tại; đại từ nhân xưng') },
      steps: [
        info('w01d04-g-i1', L('The subject pronouns', 'Các đại từ nhân xưng'), [
          { t: 'objective', text: L('By the end of this lesson you can use every form of être and pick the right pronoun.', 'Cuối bài, bạn có thể dùng mọi dạng của être và chọn đúng đại từ.') },
          { t: 'table', head: [L('Pronoun', 'Đại từ'), L('Meaning', 'Nghĩa')], rows: [
            ['je (j’)', L('I', 'tôi')], ['tu', L('you, one person, informal', 'bạn, một người, thân mật')], ['il / elle', L('he / she (also “it” for things)', 'anh ấy / cô ấy (cũng là “nó” cho đồ vật)')],
            ['on', L('we (informal), people in general', 'chúng ta (thân mật), người ta')], ['nous', L('we', 'chúng tôi, chúng ta')],
            ['vous', L('you, polite or plural', 'ông/bà, các bạn')], ['ils', L('they (men, or a mixed group)', 'họ (nam, hoặc nhóm có cả nam và nữ)')], ['elles', L('they (only women)', 'họ (toàn nữ)')]] },
          { t: 'tip', text: L('A group of nine women and one man is ils. For people, elles is only for a group with no men at all. (Later you will also use elles for things whose nouns are all feminine.)', 'Một nhóm chín nữ và một nam vẫn là ils. Với người, elles chỉ dùng cho nhóm không có nam nào. (Sau này bạn cũng dùng elles cho những vật mà danh từ đều giống cái.)') },
          { t: 'compare', text: L('Vietnamese chooses pronouns by age and relationship (anh, chị, em…). French il and elle only show grammatical gender, never age or respect.', 'Tiếng Việt chọn đại từ theo tuổi và quan hệ (anh, chị, em…). Il và elle trong tiếng Pháp chỉ cho biết giống, không cho biết tuổi tác hay sự kính trọng.') },
        ]),
        info('w01d04-g-i2', L('Être: to be', 'Être: là, thì, ở'), [
          { t: 'p', text: L('Être is irregular: each form must be learned. It is the most frequent verb in French, so it pays to know it by heart.', 'Être là động từ bất quy tắc: phải học thuộc từng dạng. Đây là động từ thông dụng nhất trong tiếng Pháp, nên rất đáng học thuộc lòng.') },
          { t: 'conj', verb: 'être', rows: etreRows },
          { t: 'p', text: L('Il, elle and on share one form: est. Ils and elles share another: sont. The s of ils and elles is silent before sont: [il sɔ̃].', 'Il, elle và on dùng chung một dạng: est. Ils và elles dùng chung dạng khác: sont. Chữ s của ils và elles không đọc trước sont: [il sɔ̃].') },
          { t: 'tip', text: L('Link the sounds: il‿est [ilɛ], elle‿est [ɛlɛ] — the [l] you already say moves onto the next vowel (enchaînement). vous‿êtes [vuzɛt] — the s, normally silent, is said [z] before the vowel (liaison).', 'Nối âm: il‿est [ilɛ], elle‿est [ɛlɛ] — âm [l] vốn đã đọc được nối sang nguyên âm sau (enchaînement). vous‿êtes [vuzɛt] — chữ s vốn không đọc, nay đọc [z] trước nguyên âm (liaison).') },
        ]),
        info('w01d04-g-i3', L('What follows être', 'Những gì đi sau être'), [
          { t: 'examples', rows: [
            ['Je suis étudiante.', L('I am a student. (no article before a job or status)', 'Tôi là sinh viên. (không có mạo từ trước nghề nghiệp, tư cách)')],
            ['Il est de Hué.', L('He is from Hue. (être de + town)', 'Anh ấy đến từ Huế. (être de + thành phố)')],
            ['Nous sommes à Paris.', L('We are in Paris. (être à + town)', 'Chúng tôi đang ở Paris. (être à + thành phố)')],
            ['Vous êtes ici ?', L('Are you here?', 'Ông/bà ở đây à?')]] },
          { t: 'mistakes', rows: [
            ['Je suis un étudiant.', 'Je suis étudiant.', L('To state a job or status with je suis / il est / elle est, use no article. With un or une, French says c’est un étudiant. (An article comes back when you describe the person — une étudiante sérieuse — later.)', 'Để nói nghề nghiệp, tư cách với je suis / il est / elle est, không dùng mạo từ. Với un hoặc une, tiếng Pháp nói c’est un étudiant. (Mạo từ xuất hiện lại khi miêu tả người đó — une étudiante sérieuse — ở bài sau.)')],
            ['Je suis habite à Lyon.', 'J’habite à Lyon.', L('habite is already a verb; don’t add suis.', 'habite đã là động từ; không thêm suis.')],
            ['Nous sont étudiants.', 'Nous sommes étudiants.', L('nous → sommes.', 'nous → sommes.')],
            ['On sommes ici.', 'On est ici.', L('on takes the il/elle form: on est.', 'on chia như il/elle: on est.')]] },
        ]),
        text('w01d04-g-e1', 'grammar', 'etre', L('Complete with être: Nous ___ étudiants.', 'Hoàn thành với être: Nous ___ étudiants.'), ['sommes'], L('nous sommes', 'nous sommes'), { frame: 'Nous ___ étudiants.' }),
        text('w01d04-g-e2', 'grammar', 'etre', L('Complete with être: Elle ___ de Hanoï.', 'Hoàn thành với être: Elle ___ de Hanoï.'), ['est'], L('elle est', 'elle est'), { frame: 'Elle ___ de Hanoï.' }),
        text('w01d04-g-e3', 'grammar', 'etre', L('Complete with être: Ils ___ à Lyon.', 'Hoàn thành với être: Ils ___ à Lyon.'), ['sont'], L('ils sont', 'ils sont'), { frame: 'Ils ___ à Lyon.' }),
        text('w01d04-g-e4', 'grammar', 'etre', L('Complete with être: Tu ___ ici ?', 'Hoàn thành với être: Tu ___ ici ?'), ['es'], L('tu es — no t at the end (that is il est).', 'tu es — không có t ở cuối (đó là il est).'), { frame: 'Tu ___ ici ?' }),
        text('w01d04-g-e5', 'grammar', 'etre', L('Complete with être: On ___ à Paris.', 'Hoàn thành với être: On ___ à Paris.'), ['est'], L('on takes the il/elle form: on est.', 'on chia như il/elle: on est.'), { frame: 'On ___ à Paris.' }),
        text('w01d04-g-e6', 'grammar', 'etre', L('Complete with être: Vous ___ madame Dubois ?', 'Hoàn thành với être: Vous ___ madame Dubois ?'), ['êtes'], L('vous êtes — remember the circumflex.', 'vous êtes — nhớ dấu mũ.'), { frame: 'Vous ___ madame Dubois ?' }),
        mcq('w01d04-g-e7', 'grammar', 'pronouns', L('Léa and Chloé are students. … sont étudiantes.', 'Léa và Chloé là sinh viên. … sont étudiantes.'), ['Ils', 'Elles', 'Nous'], 1,
          L('Two women only: elles.', 'Chỉ có hai nữ: elles.')),
        mcq('w01d04-g-e8', 'grammar', 'pronouns', L('Léa, Chloé and Paul are in Lyon. … sont à Lyon.', 'Léa, Chloé và Paul ở Lyon. … sont à Lyon.'), ['Elles', 'Ils'], 1,
          L('A mixed group takes ils, even with one man.', 'Nhóm có cả nam lẫn nữ dùng ils, dù chỉ có một nam.')),
        mcq('w01d04-g-e9', 'grammar', 'pronouns', L('In everyday speech, which pronoun often replaces nous?', 'Trong khẩu ngữ hằng ngày, đại từ nào thường thay cho nous?'), ['vous', 'ils', 'on'], 2,
          L('on is the everyday “we”: on est ici = nous sommes ici.', 'on là “chúng ta” hằng ngày: on est ici = nous sommes ici.')),
        mcq('w01d04-g-e10', 'grammar', 'etre', L('Which sentence is correct?', 'Câu nào đúng?'), ['Je suis un étudiant.', 'Je suis étudiant.', 'Je étudiant.'], 1,
          L('No article after être before a job or status: je suis étudiant.', 'Không dùng mạo từ sau être trước nghề nghiệp, tư cách: je suis étudiant.')),
        order('w01d04-g-e11', 'grammar', 'etre', L('Put the words in order: “We are from Hue, but we live in Paris.”', 'Sắp xếp các từ: “Chúng tôi đến từ Huế, nhưng chúng tôi sống ở Paris.”'),
          ['Nous', 'sommes', 'de', 'Hué,', 'mais', 'nous', 'habitons', 'à', 'Paris.'],
          L('Nous sommes de Hué, mais nous habitons à Paris. (habitons: the nous form of habiter — you will see -er verbs in week 4.)', 'Nous sommes de Hué, mais nous habitons à Paris. (habitons: dạng nous của habiter — bạn sẽ học động từ -er ở tuần 4.)'),
          ['habitons', 'Hué,', 'Nous', 'à', 'mais', 'sommes', 'Paris.', 'nous', 'de']),
        text('w01d04-g-e12', 'grammar', 'etre', L('Translate: “They are here.” (a group of women)', 'Dịch: “Họ ở đây.” (một nhóm toàn nữ)'), ['Elles sont ici.', 'Elles sont là.'],
          L('Elles sont ici. — elles for women only. (Elles sont là is also right: in speech là often means here.)', 'Elles sont ici. — elles cho nhóm toàn nữ. (Elles sont là cũng đúng: trong khẩu ngữ là thường có nghĩa là ở đây.)')),
      ],
    },
    {
      id: 'w01d04-read', type: 'reading', skill: 'reading', minutes: { 45: 7, 60: 10 }, outcomes: ['o-intro', 'o-pron'],
      title: L('Reading: introductions on a class forum', 'Đọc: lời giới thiệu trên diễn đàn lớp học'),
      steps: [
        { id: 'w01d04-r-text', kind: 'reading', heading: L('Le forum de la classe', 'Le forum de la classe'), words: 63, origin: 'original',
          paras: [
            'Minh : Bonjour à tous ! Je m’appelle Minh. Je suis de Hué, mais j’habite à Lyon. Je suis étudiant.',
            'Sofia : Salut ! Moi, c’est Sofia. Je suis de Madrid. Je suis {{infirmière|a-inf}} à Lyon.',
            'Anna et Paul : Bonjour ! Nous sommes de Lyon. Nous sommes étudiants aussi. On est {{dans|a-dans}} la classe de madame Dubois.',
            'Mme Dubois : {{Bienvenue à tous|a-bienv}} !'],
          annotations: {
            'a-inf': { fr: 'infirmière', en: 'nurse (woman)', vi: 'y tá (nữ)', note: L('A man: infirmier.', 'Nam: infirmier.') },
            'a-dans': { fr: 'dans', en: 'in', vi: 'trong', note: null },
            'a-bienv': { fr: 'Bienvenue à tous !', en: 'Welcome, everyone!', vi: 'Chào mừng tất cả mọi người!', note: null } } },
        mcq('w01d04-r-q1', 'reading', 'introductions', L('Where does Minh live?', 'Minh sống ở đâu?'), ['Hué', 'Lyon', 'Madrid'], 1,
          L('Je suis de Hué, mais j’habite à Lyon.', 'Je suis de Hué, mais j’habite à Lyon.')),
        mcq('w01d04-r-q2', 'reading', 'introductions', L('What is Sofia’s job?', 'Sofia làm nghề gì?'), ['Student', 'Teacher', 'Nurse'], 2,
          L('Je suis infirmière.', 'Je suis infirmière.'), { optionsVi: ['Sinh viên', 'Giáo viên', 'Y tá'] }),
        mcq('w01d04-r-q3', 'reading', 'pronouns', L('Anna and Paul write On est dans la classe. What does on mean here?', 'Anna và Paul viết On est dans la classe. On ở đây nghĩa là gì?'), ['we', 'they', 'people in general'], 0,
          L('On = nous (we) in everyday French.', 'On = nous (chúng tôi) trong tiếng Pháp hằng ngày.'), { optionsVi: ['chúng tôi', 'họ', 'người ta nói chung'] }),
        mcq('w01d04-r-q4', 'reading', 'introductions', L('Moi, c’est Sofia means…', 'Moi, c’est Sofia nghĩa là…'), ['I’m Sofia.', 'This is Sofia, a friend.', 'Who is Sofia?'], 0,
          L('Moi, c’est + name is a friendly way to say your name.', 'Moi, c’est + tên là cách thân thiện để nói tên mình.'), { optionsVi: ['Tôi là Sofia.', 'Đây là Sofia, một người bạn.', 'Sofia là ai?'] }),
      ],
    },
    {
      id: 'w01d04-listen', type: 'listening', skill: 'listening', minutes: { 45: 5, 60: 7 }, outcomes: ['o-etre'],
      title: L('Listening: where are you from?', 'Nghe: bạn đến từ đâu?'),
      steps: [
        { id: 'w01d04-l-d1', kind: 'dialogue', heading: L('First day of class', 'Ngày học đầu tiên'),
          context: L('The teacher talks to a new student.', 'Cô giáo nói chuyện với một học viên mới.'), lines: [
          { sp: 'Mme Dubois', fr: 'Bonjour ! Vous êtes Linh ?', en: 'Hello! Are you Linh?', vi: 'Chào em! Em là Linh phải không?' },
          { sp: 'Linh', fr: 'Oui, c’est moi. Bonjour, madame.', en: 'Yes, that’s me. Hello, madam.', vi: 'Vâng, là em ạ. Chào cô.' },
          { sp: 'Mme Dubois', fr: 'Vous êtes d’où, Linh ?', en: 'Where are you from, Linh?', vi: 'Linh đến từ đâu?' },
          { sp: 'Linh', fr: 'Je suis de Hanoï, mais j’habite ici, à Lyon.', en: 'I’m from Hanoi, but I live here, in Lyon.', vi: 'Em đến từ Hà Nội, nhưng em sống ở đây, ở Lyon.' },
          { sp: 'Mme Dubois', fr: 'Et vous êtes étudiante ?', en: 'And are you a student?', vi: 'Em là sinh viên à?' },
          { sp: 'Linh', fr: 'Oui, je suis étudiante.', en: 'Yes, I’m a student.', vi: 'Vâng, em là sinh viên.' }],
          glossary: [['Vous êtes d’où ?', L('Where are you from? (literally: you are from where?)', 'Bạn đến từ đâu? (nghĩa đen: bạn là từ đâu?)')]] },
        mcq('w01d04-l-q1', 'listening', 'introductions', L('Where is Linh from?', 'Linh đến từ đâu?'), ['Ho Chi Minh City', 'Lyon', 'Hanoi'], 2,
          L('Je suis de Hanoï. Lyon is where she lives now.', 'Je suis de Hanoï. Lyon là nơi cô ấy đang sống.'), { optionsVi: ['TP. Hồ Chí Minh', 'Lyon', 'Hà Nội'] }),
        dictation('w01d04-l-dict1', 'Nous sommes étudiants.', L('Nous sommes étudiants. — -s on étudiants because there are several (men, or a mixed group). Several women would be étudiantes, with the [t] pronounced: [etydjɑ̃t].', 'Nous sommes étudiants. — có -s ở étudiants vì có nhiều người (nam, hoặc nhóm có cả nam lẫn nữ). Nhiều nữ sẽ là étudiantes, có đọc âm [t]: [etydjɑ̃t].')),
        dictation('w01d04-l-dict2', 'Vous êtes d’où ?', L('Vous êtes d’où ? — ê in êtes, ù in où, apostrophe in d’.', 'Vous êtes d’où ? — ê trong êtes, ù trong où, dấu nháy trong d’.')),
      ],
    },
    {
      id: 'w01d04-write', type: 'production', skill: 'writing', minutes: { 45: 9, 60: 11 }, outcomes: ['o-intro'],
      title: L('Writing: introduce yourself on the class forum', 'Viết: tự giới thiệu trên diễn đàn lớp'),
      steps: [
        info('w01d04-w-plan', L('Plan your introduction', 'Lên ý cho lời giới thiệu'), [
          { t: 'p', text: L('A good short introduction has four parts. Use one sentence for each.', 'Một lời giới thiệu ngắn tốt gồm bốn phần. Mỗi phần một câu.') },
          { t: 'table', head: [L('Part', 'Phần'), L('Pattern', 'Mẫu câu')], rows: [
            [L('Greeting', 'Lời chào'), 'Bonjour à tous !'], [L('Name', 'Tên'), 'Je m’appelle… / Moi, c’est…'],
            [L('From / live', 'Quê / nơi sống'), 'Je suis de…, mais j’habite à…'], [L('Status', 'Tư cách'), 'Je suis étudiant / étudiante.'], [L('Ending', 'Kết thúc'), 'À bientôt !']] },
        ]),
        { id: 'w01d04-w1', kind: 'write', skill: 'writing',
          prompt: L('Write 4–5 sentences to introduce yourself on the class forum. Use the plan.', 'Viết 4–5 câu tự giới thiệu trên diễn đàn lớp. Dùng dàn ý ở trên.'),
          model: 'Bonjour à tous ! Je m’appelle Linh. Je suis de Hanoï, mais j’habite à Lyon. Je suis étudiante. À bientôt !',
          hints: [
            { re: '\\b(bonjour|salut)\\b', label: L('Greeting found.', 'Đã có lời chào.'), miss: L('Start with a greeting: Bonjour à tous !', 'Bắt đầu bằng lời chào: Bonjour à tous !') },
            { re: "(je m['’]appelle|c['’]est)", label: L('Your name is there.', 'Đã có tên của bạn.'), miss: L('Give your name: Je m’appelle…', 'Nói tên bạn: Je m’appelle…') },
            { re: 'je suis d|j[\'’]habite', label: L('Where you are from or live.', 'Đã có quê hoặc nơi sống.'), miss: L('Say where you are from (je suis de…) or live (j’habite à…).', 'Nói quê bạn (je suis de…) hoặc nơi sống (j’habite à…).') },
            { re: '\\bje suis\\b', label: L('You used être.', 'Bạn đã dùng être.'), miss: L('Use je suis at least once.', 'Dùng je suis ít nhất một lần.') },
            { re: '(à bientôt|à demain|au revoir)', label: L('Ending found.', 'Đã có lời kết.'), miss: L('End with À bientôt !', 'Kết thúc bằng À bientôt !') }],
          checklist: [L('No article after je suis (je suis étudiant).', 'Không có mạo từ sau je suis (je suis étudiant).'), L('étudiante with -e if I am a woman.', 'étudiante có -e nếu tôi là nữ.'), L('à before my town for j’habite.', 'à trước tên thành phố với j’habite.'), L('Space before ! and ?.', 'Có khoảng trắng trước ! và ?.')] },
      ],
    },
    {
      id: 'w01d04-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 4, 60: 6 }, outcomes: ['o-etre', 'o-pron'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        match('w01d04-c1', 'grammar', 'etre', L('Match each pronoun with its form of être.', 'Nối mỗi đại từ với dạng của être.'),
          [['nous', L('sommes', 'sommes')], ['vous', L('êtes', 'êtes')], ['elles', L('sont', 'sont')], ['tu', L('es', 'es')], ['je', L('suis', 'suis')]],
          L('je suis, tu es, nous sommes, vous êtes, elles sont.', 'je suis, tu es, nous sommes, vous êtes, elles sont.')),
        mcq('w01d04-c2', 'grammar', 'presenting', L('Review from day 3: how do you ask “Who is that?”', 'Ôn ngày 3: hỏi “Đó là ai?” thế nào?'), ['Qui est-ce ?', 'C’est qui est ?', 'Qui sont ?'], 0,
          L('Qui est-ce ?', 'Qui est-ce ?')),
        text('w01d04-c3', 'grammar', 'etre', L('Translate: “He is a student and he lives here.” Use il est and il habite.', 'Dịch: “Anh ấy là sinh viên và anh ấy sống ở đây.” Dùng il est và il habite.'),
          ['Il est étudiant et il habite ici.'], L('Il est étudiant et il habite ici. — no article before étudiant when you say what he is (with an article: c’est un étudiant).', 'Il est étudiant et il habite ici. — không có mạo từ trước étudiant khi nói anh ấy là gì (có mạo từ thì nói: c’est un étudiant).')),
      ],
    },
  ],
};

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-11-29', by: 'Claude (AI acting as French teacher) + automated QA', notes: 'Checked; Linh made consistently from Hanoi (character continuity).' };

require('./_culture')(day);
module.exports = day;
