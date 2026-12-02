// Week 4 · Day 1 — Regular -er verbs in the present. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-parler', fr: 'parler', pos: 'verb', ipa: 'paʁ.le', en: 'to speak, to talk', vi: 'nói, nói chuyện',
    ex: { fr: 'Nous parlons anglais et français.', en: 'We speak English and French.', vi: 'Chúng tôi nói tiếng Anh và tiếng Pháp.' },
    conj: L('je parle, tu parles, il/elle/on parle, nous parlons, vous parlez, ils/elles parlent', 'je parle, tu parles, il/elle/on parle, nous parlons, vous parlez, ils/elles parlent'),
    note: L('You have used je parle since week 2 — this is its dictionary form.', 'Bạn đã dùng je parle từ tuần 2 — đây là dạng nguyên mẫu của nó.') },
  { id: 'v-habiter', fr: 'habiter', pos: 'verb', ipa: 'a.bi.te', en: 'to live (somewhere)', vi: 'sống, cư trú (ở đâu đó)',
    ex: { fr: 'Vous habitez où ?', en: 'Where do you live?', vi: 'Ông/bà sống ở đâu?' },
    note: L('The h is silent, so je becomes j’: j’habite.', 'Chữ h không đọc, nên je thành j’: j’habite.') },
  { id: 'v-travailler-verbe', fr: 'travailler', pos: 'verb', ipa: 'tʁa.va.je', en: 'to work', vi: 'làm việc',
    ex: { fr: 'Karim travaille dans un café.', en: 'Karim works in a café.', vi: 'Karim làm việc trong một quán cà phê.' }, note: null },
  { id: 'v-etudier', fr: 'étudier', pos: 'verb', ipa: 'e.ty.dje', en: 'to study', vi: 'học',
    ex: { fr: 'Linh étudie le français.', en: 'Linh studies French.', vi: 'Linh học tiếng Pháp.' },
    note: L('The language takes le: j’étudie le français. But after parler there is usually no article: je parle français.', 'Tên ngôn ngữ đi với le: j’étudie le français. Nhưng sau parler thường không có mạo từ: je parle français.') },
  { id: 'v-ecouter', fr: 'écouter', pos: 'verb', ipa: 'e.ku.te', en: 'to listen (to)', vi: 'nghe',
    ex: { fr: 'J’écoute la radio.', en: 'I listen to the radio.', vi: 'Tôi nghe đài.' },
    note: L('No preposition in French: écouter la radio, not “écouter à”.', 'Tiếng Pháp không cần giới từ: écouter la radio, không nói “écouter à”.') },
  { id: 'v-regarder', fr: 'regarder', pos: 'verb', ipa: 'ʁə.ɡaʁ.de', en: 'to watch, to look at', vi: 'xem, nhìn',
    ex: { fr: 'Tu regardes un film ?', en: 'Are you watching a film?', vi: 'Bạn đang xem phim à?' }, note: null },
  { id: 'v-aimer', fr: 'aimer', pos: 'verb', ipa: 'e.me', en: 'to like, to love', vi: 'thích, yêu',
    ex: { fr: 'J’aime la musique.', en: 'I like music.', vi: 'Tôi thích âm nhạc.' },
    note: L('With a noun, use le / la / les for general likes: J’aime le sport.', 'Với danh từ, dùng le / la / les khi nói thích chung chung: J’aime le sport.') },
  { id: 'v-musique', fr: 'musique', pos: 'noun', gender: 'f', article: 'la', plural: 'musiques', ipa: 'my.zik', en: 'music', vi: 'âm nhạc, nhạc',
    ex: { fr: 'Vous aimez la musique ?', en: 'Do you like music?', vi: 'Ông/bà có thích âm nhạc không?' }, note: null },
  { id: 'v-television', fr: 'télévision', pos: 'noun', gender: 'f', article: 'la', plural: 'télévisions', ipa: 'te.le.vi.zjɔ̃', en: 'television, TV', vi: 'ti vi, truyền hình',
    ex: { fr: 'Nous regardons la télévision.', en: 'We watch television.', vi: 'Chúng tôi xem ti vi.' },
    note: L('Everyday short form: la télé.', 'Dạng rút gọn thường dùng: la télé.') },
  { id: 'v-film', fr: 'film', pos: 'noun', gender: 'm', article: 'le', plural: 'films', ipa: 'film', en: 'film, movie', vi: 'bộ phim',
    ex: { fr: 'Nous regardons un film.', en: 'We are watching a film.', vi: 'Chúng tôi đang xem một bộ phim.' }, note: null },
  { id: 'v-radio', fr: 'radio', pos: 'noun', gender: 'f', article: 'la', plural: 'radios', ipa: 'ʁa.djo', en: 'radio', vi: 'đài, ra-đi-ô',
    ex: { fr: 'Nous écoutons la radio dans la cuisine.', en: 'We listen to the radio in the kitchen.', vi: 'Chúng tôi nghe đài trong bếp.' }, note: null },
];

const day = {
  ...meta(4, 1, 'a1', L('Regular -er verbs: what people do', 'Động từ nhóm -er: mọi người làm gì')),
  prerequisites: ['fr-a1-w03-d06'],
  outcomes: [
    { id: 'o-er-conj', ...L('Conjugate regular -er verbs in the present for every subject.', 'Chia động từ nhóm -er ở thì hiện tại với mọi chủ ngữ.') },
    { id: 'o-er-known', ...L('Recognise the phrases you already know (j’habite, je parle…) as forms of -er verbs.', 'Nhận ra các mẫu câu đã biết (j’habite, je parle…) là các dạng của động từ nhóm -er.') },
    { id: 'o-er-silent', ...L('Know which endings are silent and which are pronounced.', 'Biết đuôi nào không đọc và đuôi nào được đọc.') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w04d01-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 6, 60: 8 }, outcomes: ['o-er-known'],
      title: L('New words: everyday actions', 'Từ mới: hành động hằng ngày'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w04d01-v-match', 'vocabulary', 'activities', L('Match each verb with its meaning.', 'Nối mỗi động từ với nghĩa của nó.'),
          [['parler', L('to speak', 'nói')], ['travailler', L('to work', 'làm việc')], ['écouter', L('to listen', 'nghe')],
           ['regarder', L('to watch', 'xem')], ['habiter', L('to live somewhere', 'sống ở đâu đó')], ['aimer', L('to like', 'thích')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w04d01-v-e1', 'vocabulary', 'activities', L('Which verb goes with la radio?', 'Động từ nào đi với la radio?'), ['écouter', 'habiter', 'travailler'], 0,
          L('écouter la radio — to listen to the radio.', 'écouter la radio — nghe đài.')),
      ],
    },
    {
      id: 'w04d01-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 15, 60: 19 }, outcomes: ['o-er-conj', 'o-er-known'],
      title: L('Grammar: -er verbs in the present', 'Ngữ pháp: động từ nhóm -er ở thì hiện tại'),
      grammarTopic: { id: 'g-er-verbs', level: 'a1', title: L('Regular -er verbs in the present', 'Động từ nhóm -er ở thì hiện tại') },
      steps: [
        info('w04d01-g-i1', L('One pattern, hundreds of verbs', 'Một khuôn mẫu, hàng trăm động từ'), [
          { t: 'objective', text: L('By the end of this lesson you can conjugate any regular -er verb for any subject.', 'Cuối bài, bạn có thể chia bất kỳ động từ nhóm -er có quy tắc nào với mọi chủ ngữ.') },
          { t: 'p', text: L('Most French verbs end in -er in the dictionary form (the infinitive): parler, habiter, regarder… Almost all of them follow one pattern: remove -er, then add an ending for each subject.', 'Phần lớn động từ tiếng Pháp kết thúc bằng -er ở dạng nguyên mẫu (dạng trong từ điển): parler, habiter, regarder… Hầu hết đều theo một khuôn mẫu: bỏ -er, rồi thêm đuôi tương ứng với chủ ngữ.') },
          { t: 'conj', verb: 'parler', rows: [
            ['je parle', 'ʒə paʁl', L('I speak', 'tôi nói')], ['tu parles', 'ty paʁl', L('you speak (informal)', 'bạn nói (thân mật)')],
            ['il / elle / on parle', 'il paʁl', L('he / she speaks; we speak', 'anh ấy / cô ấy nói; chúng ta nói')], ['nous parlons', 'nu paʁ.lɔ̃', L('we speak', 'chúng tôi nói')],
            ['vous parlez', 'vu paʁ.le', L('you speak (polite / plural)', 'ông/bà/các bạn nói')], ['ils / elles parlent', 'il paʁl', L('they speak', 'họ nói')]] },
          { t: 'tip', text: L('The endings -e, -es and -ent are silent: je parle, tu parles, il parle and ils parlent all sound exactly the same, [paʁl]. Only -ons and -ez are pronounced.', 'Các đuôi -e, -es và -ent không đọc: je parle, tu parles, il parle và ils parlent nghe hoàn toàn giống nhau, [paʁl]. Chỉ -ons và -ez được đọc.') },
        ]),
        info('w04d01-g-i2', L('You already know these verbs', 'Bạn đã biết những động từ này'), [
          { t: 'p', text: L('Since week 1 you have used j’habite, je parle, je travaille and je cherche as fixed phrases. They are all regular -er verbs: habiter, parler, travailler, chercher. Now you have the whole system.', 'Từ tuần 1, bạn đã dùng j’habite, je parle, je travaille và je cherche như những mẫu câu cố định. Tất cả đều là động từ nhóm -er có quy tắc: habiter, parler, travailler, chercher. Giờ bạn đã có cả hệ thống.') },
          { t: 'examples', rows: [
            ['Tu habites à Lyon ?', L('Do you live in Lyon?', 'Bạn sống ở Lyon à?')],
            ['Nous travaillons ici.', L('We work here.', 'Chúng tôi làm việc ở đây.')],
            ['Elle cherche la salle 104.', L('She is looking for room 104.', 'Cô ấy đang tìm phòng 104.')],
            ['Ils regardent la télévision.', L('They are watching television.', 'Họ đang xem ti vi.')]] },
          { t: 'tip', text: L('je becomes j’ before a vowel sound: j’aime, j’écoute, j’étudie — and j’habite, because the h of habiter is silent.', 'je thành j’ trước âm nguyên âm: j’aime, j’écoute, j’étudie — và j’habite, vì chữ h trong habiter không đọc.') },
          { t: 'compare', text: L('French has one present tense where English has two: je parle means both “I speak” and “I am speaking”.', 'Tiếng Pháp chỉ có một thì hiện tại trong khi tiếng Anh có hai: je parle vừa là “I speak” vừa là “I am speaking”.') },
        ]),
        info('w04d01-g-i3', L('Common mistakes', 'Lỗi thường gặp'), [
          { t: 'mistakes', rows: [
            ['Je parles français.', 'Je parle français.', L('After je the ending is -e, with no s.', 'Sau je, đuôi là -e, không có s.')],
            ['Je habite à Lyon.', 'J’habite à Lyon.', L('je → j’ before a vowel sound (silent h).', 'je → j’ trước âm nguyên âm (h câm).')],
            ['Nous parlent anglais.', 'Nous parlons anglais.', L('nous → -ons; ils/elles → -ent.', 'nous → -ons; ils/elles → -ent.')],
            ['Vous parler anglais ?', 'Vous parlez anglais ?', L('With vous, write -ez. The infinitive parler sounds the same but is the dictionary form.', 'Với vous, viết -ez. Nguyên mẫu parler nghe giống hệt nhưng là dạng từ điển.')]] },
        ]),
        text('w04d01-g-e1', 'grammar', 'er-verbs', L('Complete with parler: Tu ___ anglais ?', 'Hoàn thành với parler: Tu ___ anglais ?'), ['parles'], L('tu parles — with a silent s.', 'tu parles — có s không đọc.'), { frame: 'Tu ___ anglais ?' }),
        text('w04d01-g-e2', 'grammar', 'er-verbs', L('Complete with habiter: Nous ___ à Lyon.', 'Hoàn thành với habiter: Nous ___ à Lyon.'), ['habitons'], L('nous habitons.', 'nous habitons.'), { frame: 'Nous ___ à Lyon.' }),
        text('w04d01-g-e3', 'grammar', 'er-verbs', L('Complete with travailler: Elle ___ dans un bureau.', 'Hoàn thành với travailler: Elle ___ dans un bureau.'), ['travaille'], L('elle travaille — the -e is silent.', 'elle travaille — đuôi -e không đọc.'), { frame: 'Elle ___ dans un bureau.' }),
        text('w04d01-g-e4', 'grammar', 'er-verbs', L('Complete with écouter: Vous ___ la radio ?', 'Hoàn thành với écouter: Vous ___ la radio ?'), ['écoutez'], L('vous écoutez.', 'vous écoutez.'), { frame: 'Vous ___ la radio ?' }),
        text('w04d01-g-e5', 'grammar', 'er-verbs', L('Complete with regarder: Ils ___ un film.', 'Hoàn thành với regarder: Ils ___ un film.'), ['regardent'], L('ils regardent — the -ent is silent.', 'ils regardent — đuôi -ent không đọc.'), { frame: 'Ils ___ un film.' }),
        text('w04d01-g-e6', 'grammar', 'er-verbs', L('Complete with étudier: J’___ le français.', 'Hoàn thành với étudier: J’___ le français.'), ['étudie'], L('j’étudie — étudier keeps its é, then the ending -e.', 'j’étudie — étudier giữ chữ é, rồi thêm đuôi -e.'), { frame: 'J’___ le français.' }),
        mcq('w04d01-g-e7', 'grammar', 'er-verbs', L('Choose the correct sentence.', 'Chọn câu đúng.'), ['Je parles français.', 'Je parle français.'], 1, L('je parle — no s after je.', 'je parle — không có s sau je.')),
        mcq('w04d01-g-e8', 'grammar', 'er-verbs', L('On ___ la télévision.', 'On ___ la télévision.'), ['regarde', 'regardons', 'regardent'], 0, L('on takes the same form as il / elle: on regarde.', 'on dùng cùng dạng với il / elle: on regarde.')),
        order('w04d01-g-e9', 'grammar', 'er-verbs', L('Put the words in order: “Where do you (vous) work?”', 'Sắp xếp các từ: “Ông/bà làm việc ở đâu?”'),
          ['Vous', 'travaillez', 'où', '?'], L('Vous travaillez où ? — the question word can come last in spoken French.', 'Vous travaillez où ? — trong văn nói, từ để hỏi có thể đứng cuối.'), ['où', 'travaillez', '?', 'Vous']),
        text('w04d01-g-e10', 'grammar', 'er-verbs', L('Translate: “We speak Vietnamese.”', 'Dịch: “Chúng tôi nói tiếng Việt.”'), ['Nous parlons vietnamien.', 'On parle vietnamien.', 'Nous parlons le vietnamien.', 'On parle le vietnamien.'], L('Nous parlons vietnamien. — after parler, the language usually has no article (le vietnamien is also correct).', 'Nous parlons vietnamien. — sau parler, tên ngôn ngữ thường không có mạo từ (le vietnamien cũng đúng).')),
        mcq('w04d01-g-e11', 'listening', 'er-verbs', L('Listen. Which form do you hear?', 'Nghe. Bạn nghe thấy dạng nào?'), ['écoutez', 'écoutons', 'écoute'], 1, L('You heard [e.ku.tɔ̃]: nous écoutons.', 'Bạn nghe [e.ku.tɔ̃]: nous écoutons.'), { audio: 'Nous écoutons la radio.' }),
      ],
    },
    {
      id: 'w04d01-pron', type: 'pronunciation', skill: 'pronunciation', minutes: { 45: 10, 60: 13 }, outcomes: ['o-er-silent'],
      title: L('Pronunciation: silent endings', 'Phát âm: các đuôi không đọc'),
      steps: [
        info('w04d01-p-i1', L('Four forms, one sound', 'Bốn dạng, một âm'), [
          { t: 'p', text: L('In -er verbs, four of the six forms sound identical. You hear who does the action in the pronoun, not in the verb: il parle and ils parlent sound the same.', 'Ở động từ nhóm -er, bốn trong sáu dạng nghe giống hệt nhau. Bạn nhận ra ai làm hành động nhờ đại từ, không phải nhờ động từ: il parle và ils parlent nghe như nhau.') },
          { t: 'say', items: [['je parle', 'ʒə paʁl'], ['tu parles', 'ty paʁl'], ['ils parlent', 'il paʁl'], ['nous parlons', 'nu paʁ.lɔ̃'], ['vous parlez', 'vu paʁ.le']] },
          { t: 'tip', text: L('-er (the infinitive) and -ez (the vous form) both sound [e]: parler and parlez are twins to the ear. Spelling tells them apart.', '-er (nguyên mẫu) và -ez (dạng vous) đều đọc là [e]: parler và parlez nghe giống hệt nhau. Chỉ chính tả mới phân biệt được.') },
        ]),
        { id: 'w04d01-p-rep', kind: 'repeat', heading: L('Listen and repeat', 'Nghe và nhắc lại'), items: [
          { fr: 'Je parle, tu parles, il parle.', ipa: 'ʒə paʁl ty paʁl il paʁl' },
          { fr: 'Nous parlons français.', ipa: 'nu paʁ.lɔ̃ fʁɑ̃.sɛ' },
          { fr: 'Vous travaillez ici ?', ipa: 'vu tʁa.va.je i.si' },
          { fr: 'J’habite à Lyon.', ipa: 'ʒa.bi.t‿a ljɔ̃' },
          { fr: 'Elle écoute la radio.', ipa: 'ɛ.l‿e.kut la ʁa.djo' }] },
        mcq('w04d01-p-e1', 'pronunciation', 'er-verbs', L('How is ils regardent pronounced?', 'ils regardent được đọc thế nào?'), ['[il ʁə.ɡaʁ.dɑ̃]', '[il ʁə.ɡaʁd]', '[il ʁə.ɡaʁ.de]'], 1,
          L('-ent is completely silent: [il ʁə.ɡaʁd].', '-ent hoàn toàn không đọc: [il ʁə.ɡaʁd].')),
        mcq('w04d01-p-e2', 'pronunciation', 'er-verbs', L('Which form sounds different from the others?', 'Dạng nào nghe khác các dạng còn lại?'), ['je parle', 'tu parles', 'vous parlez', 'elle parle'], 2,
          L('vous parlez ends in [e]; the others all sound [paʁl].', 'vous parlez kết thúc bằng [e]; các dạng kia đều đọc là [paʁl].')),
        mcq('w04d01-p-e3', 'listening', 'er-verbs', L('Listen. Which do you hear?', 'Nghe. Bạn nghe thấy gì?'), ['Nous regardons', 'Vous regardez'], 1, L('You heard [ʁə.ɡaʁ.de]: vous regardez.', 'Bạn nghe [ʁə.ɡaʁ.de]: vous regardez.'), { audio: 'Vous regardez la télévision ?' }),
        text('w04d01-p-e4', 'grammar', 'er-verbs', L('Spelling: vous ___ (habiter)', 'Chính tả: vous ___ (habiter)'), ['habitez'], L('vous habitez — -ez, not -er.', 'vous habitez — đuôi -ez, không phải -er.'), { frame: 'vous ___' }),
      ],
    },
    {
      id: 'w04d01-listen', type: 'listening', skill: 'listening', minutes: { 45: 5, 60: 7 }, outcomes: ['o-er-conj'],
      title: L('Listening: at the office', 'Nghe: ở văn phòng'),
      steps: [
        { id: 'w04d01-l-d1', kind: 'dialogue', heading: L('A chat with Mme Petit', 'Trò chuyện với bà Petit'), context: L('Linh talks with her supervisor during a break.', 'Linh trò chuyện với người phụ trách của mình trong giờ nghỉ.'), lines: [
          { sp: 'Mme Petit', fr: 'Vous étudiez le français, Linh ?', en: 'Are you studying French, Linh?', vi: 'Cháu đang học tiếng Pháp à, Linh?' },
          { sp: 'Linh', fr: 'Oui, madame. J’étudie le français et j’aime beaucoup la langue !', en: 'Yes, madam. I’m studying French and I really like the language!', vi: 'Vâng, thưa bà. Cháu đang học tiếng Pháp và rất thích ngôn ngữ này!' },
          { sp: 'Mme Petit', fr: 'Vous parlez très bien. Vous habitez où ?', en: 'You speak very well. Where do you live?', vi: 'Cháu nói giỏi lắm. Cháu sống ở đâu?' },
          { sp: 'Linh', fr: 'J’habite à Lyon. Et vous ?', en: 'I live in Lyon. And you?', vi: 'Cháu sống ở Lyon. Còn bà?' },
          { sp: 'Mme Petit', fr: 'Moi aussi. Thomas et moi, nous travaillons dans le bureau 12.', en: 'Me too. Thomas and I work in office 12.', vi: 'Bà cũng vậy. Thomas và bà làm việc ở phòng số 12.' }],
          glossary: [['beaucoup', L('a lot, very much', 'nhiều, rất')], ['Thomas et moi, nous…', L('Thomas and I, we… (the pronoun repeats the subject)', 'Thomas và tôi, chúng tôi… (đại từ nhắc lại chủ ngữ)')]] },
        mcq('w04d01-l-q1', 'listening', 'activities', L('What does Linh do?', 'Linh làm gì?'), ['She works in a café', 'She watches French films', 'She studies French'], 2,
          L('J’étudie le français.', 'J’étudie le français.'),
          { optionsVi: ['Cô ấy làm việc ở quán cà phê', 'Cô ấy xem phim Pháp', 'Cô ấy học tiếng Pháp'] }),
        mcq('w04d01-l-q2', 'listening', 'activities', L('Where does Mme Petit live?', 'Bà Petit sống ở đâu?'), ['In Paris', 'In Lyon', 'In Marseille'], 1,
          L('Linh says she lives in Lyon and Mme Petit answers Moi aussi.', 'Linh nói cô ấy sống ở Lyon và bà Petit đáp Moi aussi.'), { optionsVi: ['Ở Paris', 'Ở Lyon', 'Ở Marseille'] }),
        dictation('w04d01-l-dict1', 'Nous travaillons ici.', L('nous travaillons — the ending -ons is pronounced [ɔ̃].', 'nous travaillons — đuôi -ons đọc là [ɔ̃].')),
      ],
    },
    {
      id: 'w04d01-produce', type: 'production', skill: 'writing', minutes: { 45: 4, 60: 6 }, outcomes: ['o-er-conj', 'o-er-known'],
      title: L('Writing and speaking: your everyday life', 'Viết và nói: cuộc sống hằng ngày của bạn'),
      steps: [
        { id: 'w04d01-w1', kind: 'write', skill: 'writing',
          prompt: L('Write 3 sentences about yourself with -er verbs: where you live, what you do (work or study), and one more activity.', 'Viết 3 câu về bản thân với động từ nhóm -er: bạn sống ở đâu, bạn làm gì (làm việc hay đi học), và một hoạt động nữa.'),
          model: 'J’habite à Lyon. Je travaille dans un bureau et j’étudie le français. J’aime la musique et je regarde la télévision.',
          hints: [
            { re: "j[’']habite à", label: L('Where you live with j’habite à…', 'Đã nói nơi sống với j’habite à…'), miss: L('Say where you live: J’habite à…', 'Nói nơi bạn sống: J’habite à…') },
            { re: "(je travaille|j[’']étudie)", label: L('Work or study mentioned.', 'Đã nói về công việc hoặc học tập.'), miss: L('Say what you do: je travaille… or j’étudie…', 'Nói bạn làm gì: je travaille… hoặc j’étudie…') },
            { re: "(j[’']aime|je regarde|j[’']écoute|je parle)", label: L('One more activity with an -er verb.', 'Đã có thêm một hoạt động với động từ nhóm -er.'), miss: L('Add one more activity: j’aime…, je regarde…, j’écoute…', 'Thêm một hoạt động nữa: j’aime…, je regarde…, j’écoute…') }],
          checklist: [L('Every verb ending matches its subject (je -e, nous -ons, vous -ez).', 'Mỗi đuôi động từ khớp với chủ ngữ (je -e, nous -ons, vous -ez).'),
            L('j’ before a vowel or silent h: j’aime, j’habite.', 'j’ trước nguyên âm hoặc h câm: j’aime, j’habite.'),
            L('No -s after je: je parle.', 'Không có -s sau je: je parle.')] },
        { id: 'w04d01-s1', kind: 'speak', skill: 'speaking', optional45: true,
          prompt: L('Answer the question about where you live and what you do.', 'Trả lời câu hỏi về nơi bạn sống và việc bạn làm.'),
          question: 'Vous habitez où ?', reference: 'J’habite à Lyon. Je travaille dans un bureau et j’étudie le français.' },
      ],
    },
    {
      id: 'w04d01-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 5, 60: 7 }, outcomes: ['o-er-conj'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        match('w04d01-c1', 'grammar', 'er-verbs', L('Match each pronoun with its form of travailler.', 'Nối mỗi đại từ với dạng của travailler.'),
          [['je', L('travaille', 'travaille')], ['tu', L('travailles', 'travailles')], ['nous', L('travaillons', 'travaillons')], ['vous', L('travaillez', 'travaillez')], ['elles', L('travaillent', 'travaillent')]],
          L('je travaille, tu travailles, nous travaillons, vous travaillez, elles travaillent.', 'je travaille, tu travailles, nous travaillons, vous travaillez, elles travaillent.')),
        mcq('w04d01-c2', 'grammar', 'avoir', L('Review from week 2: Elles ___ vingt ans.', 'Ôn tuần 2: Elles ___ vingt ans.'), ['ont', 'sont', 'parlent'], 0, L('Age takes avoir: elles ont vingt ans.', 'Tuổi dùng avoir: elles ont vingt ans.')),
        text('w04d01-c3', 'grammar', 'articles', L('Review from week 3: write “the music” with its article.', 'Ôn tuần 3: viết “âm nhạc” với mạo từ xác định.'), ['la musique'], L('la musique (f).', 'la musique (c).')),
      ],
    },
  ],
};

day.provenance.created = '2026-11-30';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-11-30', by: 'Claude (AI acting as French teacher) + automated QA', notes: 'Vietnamese register in the Mme Petit dialogue (cô/tôi → cháu/bà, matching Linh’s cháu/bà); “no article after parler” softened to “usually”, and le vietnamien accepted; listening question no longer relies on facts outside the dialogue; distractor manger (not yet taught) replaced; ID clash v-travailler (W2 expression) avoided with v-travailler-verbe; la radio added to vocabulary because exercises use it.' };

require('./_culture')(day);
module.exports = day;
