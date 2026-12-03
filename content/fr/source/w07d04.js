// Week 7 · Day 4 — Three ways to ask; writing a polite email asking for information. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-renseignement', fr: 'renseignement', pos: 'noun', gender: 'm', article: 'le', plural: 'renseignements', ipa: 'ʁɑ̃.sɛɲ.mɑ̃', en: 'piece of information', vi: 'thông tin (cần hỏi)',
    ex: { fr: 'Je voudrais des renseignements, s’il vous plaît.', en: 'I would like some information, please.', vi: 'Tôi muốn hỏi một số thông tin.' }, note: L('Usually plural: des renseignements.', 'Thường ở số nhiều: des renseignements.') },
  { id: 'v-inscription', fr: 'inscription', pos: 'noun', gender: 'f', article: 'l’', plural: 'inscriptions', ipa: 'ɛ̃s.kʁip.sjɔ̃', en: 'registration, enrolment', vi: 'việc đăng ký, ghi danh',
    ex: { fr: 'L’inscription est en septembre.', en: 'Registration is in September.', vi: 'Việc đăng ký diễn ra vào tháng Chín.' }, note: null },
  { id: 'v-debutant', fr: 'débutant', pos: 'noun', gender: 'm', article: 'le', plural: 'débutants', ipa: 'de.by.tɑ̃', en: 'beginner', vi: 'người mới bắt đầu',
    ex: { fr: 'C’est un cours pour débutants.', en: 'It’s a class for beginners.', vi: 'Đây là lớp cho người mới bắt đầu.' }, note: L('Feminine: une débutante.', 'Giống cái: une débutante.') },
  { id: 'v-niveau', fr: 'niveau', pos: 'noun', gender: 'm', article: 'le', plural: 'niveaux', ipa: 'ni.vo', en: 'level', vi: 'trình độ, cấp độ',
    ex: { fr: 'J’ai le niveau A1.', en: 'I am at level A1.', vi: 'Tôi có trình độ A1.' }, note: L('-eau → -eaux in the plural.', '-eau → -eaux ở số nhiều.') },
  { id: 'v-tarif', fr: 'tarif', pos: 'noun', gender: 'm', article: 'le', plural: 'tarifs', ipa: 'ta.ʁif', en: 'price, rate (official)', vi: 'bảng giá, mức giá',
    ex: { fr: 'Quels sont vos tarifs ?', en: 'What are your prices?', vi: 'Bảng giá của quý vị thế nào?' }, note: L('More formal than prix; used for services and courses.', 'Trang trọng hơn prix; dùng cho dịch vụ và khóa học.') },
  { id: 'v-horaire', fr: 'horaire', pos: 'noun', gender: 'm', article: 'l’', plural: 'horaires', ipa: 'ɔ.ʁɛʁ', en: 'timetable, opening hours', vi: 'lịch giờ, giờ mở cửa',
    ex: { fr: 'Quels sont les horaires du cours ?', en: 'What are the class times?', vi: 'Lịch giờ của lớp học thế nào?' }, note: L('Usually plural: les horaires.', 'Thường ở số nhiều: les horaires.') },
  { id: 'v-madamemonsieur', fr: 'Madame, Monsieur,', pos: 'expression', ipa: 'ma.dam mə.sjø', en: 'Dear Sir or Madam, (opening a formal letter)', vi: 'Kính gửi Quý ông/bà, (mở đầu thư trang trọng)',
    ex: { fr: 'Madame, Monsieur, je voudrais des renseignements sur vos cours.', en: 'Dear Sir or Madam, I would like information about your classes.', vi: 'Kính gửi Quý ông/bà, tôi muốn hỏi thông tin về các khóa học.' }, note: L('Used when you don’t know the person’s name.', 'Dùng khi bạn không biết tên người nhận.') },
  { id: 'v-cordialement', fr: 'Cordialement', pos: 'expression', ipa: 'kɔʁ.djal.mɑ̃', en: 'Kind regards (ending a formal email)', vi: 'Trân trọng (kết thư điện tử trang trọng)',
    ex: { fr: 'Merci d’avance. Cordialement, Mei Chen', en: 'Thank you in advance. Kind regards, Mei Chen', vi: 'Xin cảm ơn trước. Trân trọng, Mei Chen' }, note: L('Not for friends: with friends, end with À bientôt ! or Bisous.', 'Không dùng với bạn bè: với bạn bè, kết thúc bằng À bientôt ! hoặc Bisous.') },
];

const day = {
  ...meta(7, 4, 'a1', L('Formal questions: writing to ask for information', 'Câu hỏi trang trọng: viết thư hỏi thông tin')),
  prerequisites: ['fr-a1-w07-d03'],
  outcomes: [
    { id: 'o-three-ways', ...L('Ask the same question in three registers: intonation, est-ce que, inversion.', 'Đặt cùng một câu hỏi ở ba mức độ: ngữ điệu, est-ce que, đảo ngữ.') },
    { id: 'o-inversion', ...L('Form simple inverted questions with vous: Avez-vous… ? Parlez-vous… ?', 'Tạo câu hỏi đảo ngữ đơn giản với vous: Avez-vous… ? Parlez-vous… ?') },
    { id: 'o-email-info', ...L('Write a short, polite email asking for information.', 'Viết một thư điện tử ngắn, lịch sự để hỏi thông tin.') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w07d04-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 6, 60: 8 }, outcomes: ['o-email-info'],
      title: L('New words: asking about a course', 'Từ mới: hỏi về một khóa học'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w07d04-v-match', 'vocabulary', 'questions', L('Match each word with its meaning.', 'Nối mỗi từ với nghĩa của nó.'),
          [['les renseignements', L('information', 'thông tin')], ['l’inscription', L('registration', 'việc đăng ký')], ['le débutant', L('the beginner', 'người mới bắt đầu')],
           ['le niveau', L('the level', 'trình độ')], ['les tarifs', L('the prices', 'bảng giá')], ['les horaires', L('the timetable', 'lịch giờ')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w07d04-v-e1', 'vocabulary', 'questions', L('How do you end a formal email to a school?', 'Kết thúc thư điện tử trang trọng gửi một trường học thế nào?'), ['Bisous !', 'Cordialement,', 'Salut !'], 1, L('Cordialement — formal.', 'Cordialement — trang trọng.')),
      ],
    },
    {
      id: 'w07d04-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 12, 60: 15 }, outcomes: ['o-three-ways', 'o-inversion'],
      title: L('Grammar: three ways to ask', 'Ngữ pháp: ba cách đặt câu hỏi'),
      grammarTopic: { id: 'g-question-patterns', level: 'a1', title: L('Question patterns: intonation, est-ce que, inversion', 'Các mẫu câu hỏi: ngữ điệu, est-ce que, đảo ngữ') },
      steps: [
        info('w07d04-g-i1', L('From informal to formal', 'Từ thân mật đến trang trọng'), [
          { t: 'objective', text: L('By the end of this lesson you can choose the right kind of question for the situation and write a polite enquiry.', 'Cuối bài, bạn có thể chọn kiểu câu hỏi phù hợp với tình huống và viết thư hỏi thông tin lịch sự.') },
          { t: 'table', head: [L('Register', 'Mức độ'), L('Question', 'Câu hỏi')], rows: [
            [L('informal (speaking)', 'thân mật (nói)'), 'Vous parlez anglais ?'],
            [L('neutral (speaking and writing)', 'trung tính (nói và viết)'), 'Est-ce que vous parlez anglais ?'],
            [L('formal (writing, polite speech)', 'trang trọng (viết, nói lịch sự)'), 'Parlez-vous anglais ?']] },
          { t: 'p', text: L('Inversion: the verb comes before the pronoun, joined by a hyphen. You already know some: Comment allez-vous ? Quel âge avez-vous ?', 'Đảo ngữ: động từ đứng trước đại từ, nối bằng gạch nối. Bạn đã biết vài câu: Comment allez-vous ? Quel âge avez-vous ?') },
          { t: 'examples', rows: [
            ['Avez-vous des cours le samedi ?', L('Do you have classes on Saturdays?', 'Quý vị có lớp vào thứ Bảy không?')],
            ['Êtes-vous libre jeudi ?', L('Are you free on Thursday?', 'Ông/bà có rảnh vào thứ Năm không?')],
            ['Où habitez-vous ?', L('Where do you live?', 'Ông/bà sống ở đâu?')]] },
          { t: 'tip', text: L('At this level, use inversion mainly with vous. With other subjects, est-ce que is always correct and easier.', 'Ở trình độ này, chủ yếu dùng đảo ngữ với vous. Với các chủ ngữ khác, est-ce que luôn đúng và dễ hơn.') },
        ]),
        info('w07d04-g-i2', L('Polite questions in an email', 'Câu hỏi lịch sự trong thư'), [
          { t: 'patterns', rows: [
            ['Est-ce qu’il y a des cours pour débutants ?', L('Are there… ?', 'Có… không?'), L('Are there classes for beginners?', 'Có lớp cho người mới bắt đầu không?')],
            ['Quels sont vos tarifs ?', L('quel + être + noun', 'quel + être + danh từ'), L('What are your prices?', 'Bảng giá của quý vị thế nào?')],
            ['Avez-vous des places le soir ?', L('inversion with vous', 'đảo ngữ với vous'), L('Do you have places in the evening?', 'Quý vị còn chỗ buổi tối không?')]] },
          { t: 'mistakes', rows: [
            ['Parlez vous anglais ?', 'Parlez-vous anglais ?', L('Inversion needs a hyphen.', 'Đảo ngữ cần gạch nối.')],
            ['Est-ce que parlez-vous anglais ?', 'Est-ce que vous parlez anglais ?', L('Don’t mix est-ce que and inversion.', 'Không trộn est-ce que với đảo ngữ.')],
            ['Quel sont vos tarifs ?', 'Quels sont vos tarifs ?', L('tarifs is masculine plural: quels.', 'tarifs là giống đực số nhiều: quels.')]] },
        ]),
        text('w07d04-g-e1', 'grammar', 'questions', L('Formal: ___-vous des cours le samedi ? (avoir)', 'Trang trọng: ___-vous des cours le samedi ? (avoir)'), ['Avez'], L('Avez-vous… ?', 'Avez-vous… ?'), { frame: '___-vous des cours le samedi ?' }),
        text('w07d04-g-e2', 'grammar', 'questions', L('Formal: ___-vous anglais ? (parler)', 'Trang trọng: ___-vous anglais ? (parler)'), ['Parlez'], L('Parlez-vous anglais ?', 'Parlez-vous anglais ?'), { frame: '___-vous anglais ?' }),
        mcq('w07d04-g-e3', 'grammar', 'questions', L('Which question is the most formal?', 'Câu hỏi nào trang trọng nhất?'), ['Vous êtes libre jeudi ?', 'Est-ce que vous êtes libre jeudi ?', 'Êtes-vous libre jeudi ?'], 2, L('Inversion: Êtes-vous… ?', 'Đảo ngữ: Êtes-vous… ?')),
        mcq('w07d04-g-e4', 'grammar', 'questions', L('Choose the correct sentence.', 'Chọn câu đúng.'), ['Est-ce que vous habitez à Lyon ?', 'Est-ce que habitez-vous à Lyon ?'], 0, L('est-ce que + normal order. No inversion after it.', 'est-ce que + trật tự bình thường. Không đảo ngữ sau nó.')),
        mcq('w07d04-g-e5', 'grammar', 'question-words', L('… sont vos horaires ?', '… sont vos horaires ?'), ['Quel', 'Quelle', 'Quels'], 2, L('horaires: masculine plural → quels.', 'horaires: giống đực số nhiều → quels.')),
        text('w07d04-g-e6', 'grammar', 'questions', L('Rewrite with est-ce que: Il y a un test de niveau ? → ___ il y a un test de niveau ?', 'Viết lại với est-ce que: Il y a un test de niveau ? → ___ il y a un test de niveau ?'), ['Est-ce qu’'], L('Est-ce qu’il y a… ?', 'Est-ce qu’il y a… ?'), { frame: '___ il y a un test de niveau ?' }),
        text('w07d04-g-e7', 'grammar', 'questions', L('Translate, formally with inversion: “Where do you live?” (vous)', 'Dịch trang trọng với đảo ngữ: “Ông/bà sống ở đâu?” (vous)'), ['Où habitez-vous ?'], L('Où habitez-vous ?', 'Où habitez-vous ?')),
        order('w07d04-g-e8', 'grammar', 'question-words', L('Put the words in order: “What are your prices?”', 'Sắp xếp các từ: “Bảng giá của quý vị thế nào?”'),
          ['Quels', 'sont', 'vos', 'tarifs', '?'], L('Quels sont vos tarifs ?', 'Quels sont vos tarifs ?'), ['tarifs', 'vos', '?', 'Quels', 'sont']),
        mcq('w07d04-g-e9', 'grammar', 'questions', L('“Vous n’avez pas de cours le dimanche ?” They DO have classes on Sundays. The school answers:', '“Vous n’avez pas de cours le dimanche ?” Trường CÓ lớp vào Chủ nhật. Trường trả lời:'), ['Non, nous avons des cours le dimanche.', 'Si, nous avons des cours le dimanche.', 'Oui, nous n’avons pas de cours.'], 1, L('Contradicting a negative question: si.', 'Phản bác câu hỏi phủ định: si.')),
      ],
    },
    {
      id: 'w07d04-read', type: 'reading', skill: 'reading', minutes: { 45: 6, 60: 8 }, outcomes: ['o-email-info'],
      title: L('Reading: a model email', 'Đọc: một thư mẫu'),
      steps: [
        { id: 'w07d04-r-text', kind: 'reading', heading: L('Un e-mail de Mei à une école de langues', 'Un e-mail de Mei à une école de langues'), words: 57, origin: 'original',
          paras: [
            'Madame, Monsieur,',
            'Je suis étudiante chinoise à Lyon et je cherche un cours de français le soir. J’ai le niveau A1.',
            'Avez-vous des cours pour débutants le mardi ou le jeudi ? Quels sont les horaires et les tarifs ? Est-ce qu’il y a un test de niveau avant l’inscription ?',
            '{{Merci d’avance|a-avance}}.',
            'Cordialement,',
            'Mei Chen'],
          annotations: {
            'a-avance': { fr: 'Merci d’avance', en: 'Thank you in advance', vi: 'Xin cảm ơn trước', note: null } } },
        mcq('w07d04-r-q1', 'reading', 'questions', L('What is Mei looking for?', 'Mei đang tìm gì?'), ['A room in a flat-share', 'An evening French class', 'A job'], 1, L('je cherche un cours de français le soir.', 'je cherche un cours de français le soir.'), { optionsVi: ['Một phòng trong căn hộ ở ghép', 'Một lớp tiếng Pháp buổi tối', 'Một công việc'] }),
        mcq('w07d04-r-q2', 'reading', 'questions', L('How many questions does Mei ask?', 'Mei hỏi bao nhiêu câu?'), ['Two', 'Four', 'Three'], 2, L('Avez-vous… ? Quels sont… ? Est-ce qu’il y a… ?', 'Avez-vous… ? Quels sont… ? Est-ce qu’il y a… ?'), { optionsVi: ['Hai', 'Bốn', 'Ba'] }),
        mcq('w07d04-r-q3', 'reading', 'questions', L('Which question uses inversion?', 'Câu hỏi nào dùng đảo ngữ?'), ['Avez-vous des cours pour débutants… ?', 'Est-ce qu’il y a un test de niveau… ?', 'Quels sont les horaires… ?'], 0, L('Avez-vous: verb + hyphen + pronoun.', 'Avez-vous: động từ + gạch nối + đại từ.')),
      ],
    },
    {
      id: 'w07d04-write', type: 'production', skill: 'writing', minutes: { 45: 15, 60: 20 }, outcomes: ['o-email-info', 'o-three-ways'],
      title: L('Writing: a polite enquiry', 'Viết: thư hỏi thông tin lịch sự'),
      steps: [
        info('w07d04-w-plan', L('Plan your email', 'Lên ý cho thư'), [
          { t: 'table', head: [L('Part', 'Phần'), L('Useful French', 'Tiếng Pháp hữu ích')], rows: [
            [L('Opening', 'Mở đầu'), 'Madame, Monsieur,'], [L('Who you are, what you want', 'Bạn là ai, bạn muốn gì'), 'Je suis… Je cherche… / Je voudrais des renseignements sur…'],
            [L('Two or three questions', 'Hai hoặc ba câu hỏi'), 'Avez-vous… ? Est-ce qu’il y a… ? Quels sont… ?'], [L('Ending', 'Kết thúc'), 'Merci d’avance. Cordialement, Prénom Nom']] },
          { t: 'tip', text: L('Use vous throughout. Check every question mark (with a space before it) and every hyphen in inversion.', 'Dùng vous trong toàn bộ thư. Kiểm tra mọi dấu chấm hỏi (có khoảng trắng phía trước) và mọi gạch nối trong đảo ngữ.') },
        ]),
        { id: 'w07d04-w1', kind: 'write', skill: 'writing',
          prompt: L('Write a polite email (50–60 words) to a sports club, a music school or a language café: say who you are and ask three questions (days, times, prices…).', 'Viết một thư lịch sự (50–60 từ) gửi một câu lạc bộ thể thao, trường nhạc hoặc quán cà phê ngôn ngữ: nói bạn là ai và hỏi ba câu (ngày, giờ, giá…).'),
          model: 'Madame, Monsieur, Je m’appelle Minh Tran et je suis étudiant à Lyon. Je voudrais des renseignements sur vos cours de piano. Avez-vous des cours pour débutants le samedi ? Quels sont les tarifs ? Est-ce qu’il y a un piano à l’école pour les étudiants ? Merci d’avance. Cordialement, Minh Tran',
          hints: [
            { re: 'madame, monsieur', label: L('Formal opening.', 'Đã có lời mở đầu trang trọng.'), miss: L('Start with Madame, Monsieur,', 'Bắt đầu bằng Madame, Monsieur,') },
            { re: "(-vous|est-ce qu['’e]|quel(le)?s? sont)", label: L('A polite question.', 'Đã có câu hỏi lịch sự.'), miss: L('Ask with inversion (Avez-vous… ?), est-ce que, or Quels sont… ?', 'Hỏi bằng đảo ngữ (Avez-vous… ?), est-ce que, hoặc Quels sont… ?') },
            { re: 'cordialement', label: L('Formal ending.', 'Đã có lời kết trang trọng.'), miss: L('End with Cordialement and your name.', 'Kết thúc bằng Cordialement và tên bạn.') }],
          checklist: [L('vous everywhere, never tu.', 'Dùng vous ở mọi chỗ, không dùng tu.'), L('A hyphen in every inversion: Avez-vous.', 'Có gạch nối trong mỗi câu đảo ngữ: Avez-vous.'),
            L('Not mixed: est-ce que + normal order.', 'Không trộn: est-ce que + trật tự bình thường.')] },
      ],
    },
    {
      id: 'w07d04-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 6, 60: 9 }, outcomes: ['o-three-ways'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        match('w07d04-c1', 'grammar', 'questions', L('Match each question with its register.', 'Nối mỗi câu hỏi với mức độ trang trọng của nó.'),
          [['Tu es libre ?', L('informal', 'thân mật')], ['Est-ce que vous êtes libre ?', L('neutral', 'trung tính')], ['Êtes-vous libre ?', L('formal', 'trang trọng')]],
          L('intonation → est-ce que → inversion.', 'ngữ điệu → est-ce que → đảo ngữ.')),
        text('w07d04-c2', 'grammar', 'questions', L('Translate (formal, inversion): “Do you have a beginners’ class?” (vous)', 'Dịch (trang trọng, đảo ngữ): “Quý vị có lớp cho người mới bắt đầu không?” (vous)'),
          ['Avez-vous un cours pour débutants ?', 'Avez-vous des cours pour débutants ?', 'Avez-vous une classe pour débutants ?', 'Avez-vous des classes pour débutants ?'], L('Avez-vous un cours pour débutants ?', 'Avez-vous un cours pour débutants ?')),
        mcq('w07d04-c3', 'grammar', 'question-words', L('Review from day 3: Ça coûte … ? — Trente euros.', 'Ôn ngày 3: Ça coûte … ? — Trente euros.'), ['combien', 'comment', 'quand'], 0, L('A price: combien.', 'Giá tiền: combien.')),
      ],
    },
  ],
};

day.provenance.created = '2026-11-30';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-11-30', by: 'Claude (AI acting as French teacher) + automated QA', notes: "An English placeholder (“your name”) in the French column of the plan table replaced by Prénom Nom; IPA of cordialement corrected; word count corrected (66 → 57). Checked: inversion taught mainly with vous; est-ce que and inversion never mixed." };

require('./_culture')(day);
module.exports = day;
