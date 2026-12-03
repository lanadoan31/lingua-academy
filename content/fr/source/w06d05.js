// Week 6 · Day 5 — Speaking: how often; making an appointment. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-toujours', fr: 'toujours', pos: 'adverb', ipa: 'tu.ʒuʁ', en: 'always; still', vi: 'luôn luôn; vẫn',
    ex: { fr: 'Je téléphone toujours à ma famille le dimanche.', en: 'I always phone my family on Sundays.', vi: 'Chủ nhật tôi luôn gọi điện cho gia đình.' }, note: L('After the verb, like souvent.', 'Đứng sau động từ, giống souvent.') },
  { id: 'v-parfois', fr: 'parfois', pos: 'adverb', ipa: 'paʁ.fwa', en: 'sometimes', vi: 'thỉnh thoảng',
    ex: { fr: 'Parfois, nous dînons au restaurant.', en: 'Sometimes we have dinner at a restaurant.', vi: 'Thỉnh thoảng chúng tôi ăn tối ở nhà hàng.' }, note: L('After the verb or at the start of the sentence.', 'Đứng sau động từ hoặc ở đầu câu.') },
  { id: 'v-dhabitude', fr: 'd’habitude', pos: 'adverb', ipa: 'da.bi.tyd', en: 'usually', vi: 'thường thường, thông thường',
    ex: { fr: 'D’habitude, je rentre à six heures.', en: 'Usually I get home at six.', vi: 'Thường thì tôi về nhà lúc sáu giờ.' }, note: L('Usually at the start of the sentence.', 'Thường đứng ở đầu câu.') },
  { id: 'v-touslesjours', fr: 'tous les jours', pos: 'expression', ipa: 'tu le ʒuʁ', en: 'every day', vi: 'mỗi ngày, hằng ngày',
    ex: { fr: 'Nam joue au football tous les jours.', en: 'Nam plays football every day.', vi: 'Nam chơi bóng đá mỗi ngày.' }, note: L('Also: toutes les semaines (every week), une fois par semaine (once a week).', 'Cũng có: toutes les semaines (mỗi tuần), une fois par semaine (mỗi tuần một lần).') },
  { id: 'v-rendezvous', fr: 'rendez-vous', pos: 'noun', gender: 'm', article: 'le', plural: 'rendez-vous', ipa: 'ʁɑ̃.de.vu', en: 'appointment; meeting (with a friend)', vi: 'cuộc hẹn',
    ex: { fr: 'J’ai rendez-vous chez le médecin jeudi.', en: 'I have a doctor’s appointment on Thursday.', vi: 'Thứ Năm tôi có hẹn với bác sĩ.' }, note: L('Same form in the plural. Rendez-vous à 15 h ! = Let’s meet at 3 p.m.!', 'Số nhiều giữ nguyên. Rendez-vous à 15 h ! = Hẹn gặp lúc 15 giờ nhé!') },
  { id: 'v-libre', fr: 'libre', pos: 'adjective', ipa: 'libʁ', en: 'free, available', vi: 'rảnh, trống',
    ex: { fr: 'Tu es libre samedi ?', en: 'Are you free on Saturday?', vi: 'Thứ Bảy bạn có rảnh không?' }, note: L('Not “free of charge” — that is gratuit.', 'Không phải “miễn phí” — miễn phí là gratuit.') },
  { id: 'v-quand', fr: 'quand', pos: 'adverb', ipa: 'kɑ̃', en: 'when', vi: 'khi nào',
    ex: { fr: 'Le concert, c’est quand ?', en: 'When is the concert?', vi: 'Buổi hòa nhạc là khi nào?' }, note: L('The d is silent, except in liaison: Quand est-ce que… [kɑ̃.t‿ɛs.kə].', 'Chữ d không đọc, trừ khi nối âm: Quand est-ce que… [kɑ̃.t‿ɛs.kə].') },
  { id: 'v-aquelleheure', fr: 'À quelle heure ?', pos: 'expression', ipa: 'a kɛ.l‿œʁ', en: 'At what time?', vi: 'Lúc mấy giờ?',
    ex: { fr: '— Le film commence à quelle heure ? — À vingt heures.', en: '— What time does the film start? — At 8 p.m.', vi: '— Phim bắt đầu lúc mấy giờ? — Lúc 20 giờ.' }, note: null },
];

const day = {
  ...meta(6, 5, 'a1', L('How often? Making an appointment', 'Bao lâu một lần? Đặt lịch hẹn')),
  prerequisites: ['fr-a1-w06-d04'],
  outcomes: [
    { id: 'o-frequency', ...L('Say how often you do things: toujours, souvent, parfois, tous les jours.', 'Nói bạn làm việc gì thường xuyên đến đâu: toujours, souvent, parfois, tous les jours.') },
    { id: 'o-appointment', ...L('Suggest a day and time, accept or offer another, and make an appointment by phone.', 'Đề nghị ngày giờ, nhận lời hoặc đề nghị lúc khác, và đặt lịch hẹn qua điện thoại.') },
    { id: 'o-when', ...L('Ask quand ? and à quelle heure ?', 'Hỏi quand ? và à quelle heure ?') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w06d05-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 6, 60: 8 }, outcomes: ['o-frequency', 'o-appointment'],
      title: L('New words: how often and when', 'Từ mới: bao lâu một lần và khi nào'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w06d05-v-match', 'vocabulary', 'frequency', L('Match each word with its meaning.', 'Nối mỗi từ với nghĩa của nó.'),
          [['toujours', L('always', 'luôn luôn')], ['parfois', L('sometimes', 'thỉnh thoảng')], ['d’habitude', L('usually', 'thường thường')],
           ['tous les jours', L('every day', 'mỗi ngày')], ['libre', L('free, available', 'rảnh')], ['quand', L('when', 'khi nào')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w06d05-v-e1', 'vocabulary', 'frequency', L('Put in order, from most to least often: souvent, toujours, parfois', 'Sắp xếp từ thường xuyên nhất đến ít nhất: souvent, toujours, parfois'), ['souvent, toujours, parfois', 'parfois, souvent, toujours', 'toujours, souvent, parfois'], 2,
          L('toujours (always) > souvent (often) > parfois (sometimes).', 'toujours (luôn luôn) > souvent (thường) > parfois (thỉnh thoảng).')),
      ],
    },
    {
      id: 'w06d05-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 9, 60: 12 }, outcomes: ['o-frequency', 'o-when', 'o-appointment'],
      title: L('Grammar: frequency, and arranging a time', 'Ngữ pháp: tần suất, và hẹn giờ'),
      grammarTopic: { id: 'g-frequency', level: 'a1', title: L('Frequency adverbs; quand, à quelle heure; making an appointment', 'Trạng từ tần suất; quand, à quelle heure; đặt lịch hẹn') },
      steps: [
        info('w06d05-g-i1', L('How often?', 'Bao lâu một lần?'), [
          { t: 'objective', text: L('By the end of this lesson you can talk about your habits and agree on a day and time with someone.', 'Cuối bài, bạn có thể nói về thói quen của mình và thống nhất ngày giờ với ai đó.') },
          { t: 'examples', rows: [
            ['Je téléphone toujours à ma famille le dimanche.', L('always — after the verb', 'luôn luôn — sau động từ')],
            ['Je regarde souvent des films.', L('often — after the verb', 'thường — sau động từ')],
            ['Je cuisine parfois. / Parfois, je cuisine.', L('sometimes — after the verb or at the start', 'thỉnh thoảng — sau động từ hoặc ở đầu câu')],
            ['D’habitude, je rentre à six heures.', L('usually — at the start', 'thường thường — ở đầu câu')],
            ['Il joue au football tous les jours.', L('every day — at the end', 'mỗi ngày — ở cuối câu')]] },
          { t: 'tip', text: L('Never (jamais) needs negation, which comes in week 7.', 'Muốn nói “không bao giờ” (jamais) thì cần câu phủ định, sẽ học ở tuần 7.') },
        ]),
        info('w06d05-g-i2', L('Arranging a time', 'Hẹn giờ'), [
          { t: 'patterns', rows: [
            ['Tu es libre samedi ?', L('asking a friend', 'hỏi bạn bè'), L('Are you free on Saturday?', 'Thứ Bảy bạn rảnh không?')],
            ['Samedi, je travaille. Dimanche, c’est possible ?', L('offering another day', 'đề nghị ngày khác'), L('On Saturday I’m working. Is Sunday possible?', 'Thứ Bảy mình đi làm. Chủ nhật được không?')],
            ['Rendez-vous à quelle heure ? — À trois heures.', L('fixing the time', 'chốt giờ'), L('Meet at what time? — At three.', 'Hẹn lúc mấy giờ? — Lúc ba giờ.')],
            ['Je voudrais un rendez-vous, s’il vous plaît.', L('polite: at a doctor’s, an office', 'lịch sự: ở phòng khám, văn phòng'), L('I would like an appointment, please.', 'Tôi muốn đặt một cuộc hẹn.')]] },
          { t: 'p', text: L('Je voudrais (I would like) is the polite way to ask for something. Learn it as a set phrase for now; the verb vouloir comes in week 10.', 'Je voudrais (tôi muốn) là cách lịch sự để xin điều gì đó. Tạm thời hãy học như một cụm cố định; động từ vouloir sẽ học ở tuần 10.') },
          { t: 'mistakes', rows: [
            ['Je toujours téléphone.', 'Je téléphone toujours.', L('toujours goes after the verb.', 'toujours đứng sau động từ.')],
            ['Tu es gratuit samedi ?', 'Tu es libre samedi ?', L('Available = libre; gratuit = free of charge.', 'Rảnh = libre; gratuit = miễn phí.')],
            ['À quelle heure tu es libre à ?', 'Tu es libre à quelle heure ?', L('Only one à.', 'Chỉ dùng một à.')]] },
        ]),
        order('w06d05-g-e1', 'grammar', 'frequency', L('Put the words in order: “I always work on Mondays.”', 'Sắp xếp các từ: “Thứ Hai nào tôi cũng làm việc.”'),
          ['Je', 'travaille', 'toujours', 'le', 'lundi'], L('Je travaille toujours le lundi. — toujours after the verb.', 'Je travaille toujours le lundi. — toujours sau động từ.'), ['lundi', 'toujours', 'Je', 'le', 'travaille'], { alts: [['Le', 'lundi', 'je', 'travaille', 'toujours']] }),
        mcq('w06d05-g-e2', 'grammar', 'frequency', L('Choose the correct sentence.', 'Chọn câu đúng.'), ['Elle souvent cuisine.', 'Elle cuisine souvent.'], 1, L('souvent after the verb.', 'souvent sau động từ.')),
        mcq('w06d05-g-e3', 'grammar', 'frequency', L('“Are you free on Friday?”', '“Thứ Sáu bạn rảnh không?”'), ['Tu es libre vendredi ?', 'Tu es gratuit vendredi ?', 'Tu as libre vendredi ?'], 0, L('être libre = to be free, available.', 'être libre = rảnh.')),
        text('w06d05-g-e4', 'grammar', 'frequency', L('Translate: “Usually, I have dinner at eight.”', 'Dịch: “Thường thì tôi ăn tối lúc tám giờ.”'), ['D’habitude, je dîne à huit heures.', 'D’habitude je dîne à huit heures.', 'D’habitude, je dîne à 20 h.', 'D’habitude, je dîne à 20h.', 'D’habitude, je dîne à 20 heures.', 'D’habitude, je dîne à vingt heures.', 'Je dîne d’habitude à huit heures.'], L('D’habitude, je dîne à huit heures.', 'D’habitude, je dîne à huit heures.')),
        mcq('w06d05-g-e5', 'grammar', 'time', L('Your friend asks: “Rendez-vous à quelle heure ?” You answer:', 'Bạn của bạn hỏi: “Rendez-vous à quelle heure ?” Bạn trả lời:'), ['Samedi.', 'Au cinéma.', 'À trois heures.'], 2, L('à quelle heure → à + time.', 'à quelle heure → à + giờ.')),
        mcq('w06d05-g-e6', 'grammar', 'frequency', L('At the doctor’s, on the phone, you say:', 'Gọi điện đến phòng khám, bạn nói:'), ['Je voudrais un rendez-vous, s’il vous plaît.', 'Tu es libre, docteur ?', 'Rendez-vous à trois heures !'], 0, L('Polite: Je voudrais un rendez-vous, s’il vous plaît.', 'Lịch sự: Je voudrais un rendez-vous, s’il vous plaît.')),
        text('w06d05-g-e7', 'grammar', 'frequency', L('Translate: “When is the class?” (informal)', 'Dịch: “Lớp học là khi nào?” (thân mật)'), ['Le cours, c’est quand ?', 'Le cours est quand ?', 'C’est quand, le cours ?', 'Quand est le cours ?'], L('Le cours, c’est quand ?', 'Le cours, c’est quand ?')),
      ],
    },
    {
      id: 'w06d05-listen', type: 'listening', skill: 'listening', minutes: { 45: 9, 60: 12 }, outcomes: ['o-appointment'],
      title: L('Listening: arranging to meet', 'Nghe: hẹn gặp'),
      steps: [
        { id: 'w06d05-l-d1', kind: 'dialogue', heading: L('Next tandem meeting', 'Buổi trao đổi ngôn ngữ tới'), context: L('Bastien and Linh arrange their next language exchange.', 'Bastien và Linh hẹn buổi trao đổi ngôn ngữ tiếp theo.'), lines: [
          { sp: 'Bastien', fr: 'Tu es libre quand, cette semaine ?', en: 'When are you free this week?', vi: 'Tuần này bạn rảnh khi nào?' },
          { sp: 'Linh', fr: 'Le lundi et le mercredi, j’ai cours le soir. Jeudi, c’est possible ?', en: 'On Mondays and Wednesdays I have class in the evening. Is Thursday possible?', vi: 'Thứ Hai và thứ Tư mình có lớp buổi tối. Thứ Năm được không?' },
          { sp: 'Bastien', fr: 'Jeudi, d’accord. À quelle heure ?', en: 'Thursday, OK. At what time?', vi: 'Thứ Năm, được. Mấy giờ?' },
          { sp: 'Linh', fr: 'À dix-huit heures, au café de Karim ?', en: 'At 6 p.m., at Karim’s café?', vi: '18 giờ, ở quán cà phê chỗ Karim làm nhé?' },
          { sp: 'Bastien', fr: 'Parfait. Et d’habitude, je suis toujours en retard… mais jeudi, je suis à l’heure, promis !', en: 'Perfect. And usually I’m always late… but on Thursday I’ll be on time, I promise!', vi: 'Tuyệt. Mà thường thì mình hay đến muộn lắm… nhưng thứ Năm này mình sẽ đúng giờ, hứa đấy!' }],
          glossary: [['cette semaine', L('this week', 'tuần này')], ['le café de Karim', L('the café where Karim works', 'quán cà phê nơi Karim làm việc')], ['en retard / à l’heure', L('late / on time', 'muộn / đúng giờ')], ['promis !', L('promise!', 'hứa đấy!')]] },
        mcq('w06d05-l-q1', 'listening', 'days', L('When do they meet?', 'Họ gặp nhau khi nào?'), ['Monday', 'Thursday at 6 p.m.', 'Wednesday evening'], 1, L('Jeudi … À dix-huit heures.', 'Jeudi … À dix-huit heures.'), { optionsVi: ['Thứ Hai', 'Thứ Năm lúc 18 giờ', 'Tối thứ Tư'] }),
        mcq('w06d05-l-q2', 'listening', 'frequency', L('What is Bastien usually like?', 'Bastien thường như thế nào?'), ['Always early', 'Always late', 'Always busy'], 1, L('d’habitude, je suis toujours en retard.', 'd’habitude, je suis toujours en retard.'), { optionsVi: ['Luôn đến sớm', 'Luôn đến muộn', 'Luôn bận rộn'] }),
        { id: 'w06d05-l-d2', kind: 'dialogue', heading: L('At the doctor’s, by phone', 'Gọi điện đến phòng khám'), context: L('Minh phones a doctor’s surgery.', 'Minh gọi điện đến phòng khám của bác sĩ.'), lines: [
          { sp: 'Secrétaire', fr: 'Cabinet du docteur Morel, bonjour !', en: 'Dr Morel’s surgery, hello!', vi: 'Phòng khám bác sĩ Morel xin nghe!' },
          { sp: 'Minh', fr: 'Bonjour, madame. Je voudrais un rendez-vous, s’il vous plaît.', en: 'Hello. I would like an appointment, please.', vi: 'Chào chị. Tôi muốn đặt lịch hẹn ạ.' },
          { sp: 'Secrétaire', fr: 'Mardi à neuf heures et quart ?', en: 'Tuesday at a quarter past nine?', vi: 'Thứ Ba lúc chín giờ mười lăm được không ạ?' },
          { sp: 'Minh', fr: 'Désolé, le mardi matin, j’ai cours. Mercredi après-midi, c’est possible ?', en: 'Sorry, on Tuesday mornings I have classes. Is Wednesday afternoon possible?', vi: 'Xin lỗi, sáng thứ Ba tôi có giờ học. Chiều thứ Tư có được không ạ?' },
          { sp: 'Secrétaire', fr: 'Mercredi à seize heures trente. Votre nom, s’il vous plaît ?', en: 'Wednesday at 4:30 p.m. Your name, please?', vi: 'Thứ Tư lúc 16 giờ 30. Xin cho biết tên anh?' },
          { sp: 'Minh', fr: 'Tran, T-R-A-N. Merci beaucoup, madame !', en: 'Tran, T-R-A-N. Thank you very much!', vi: 'Tran, T-R-A-N. Cảm ơn chị nhiều!' }],
          glossary: [['le cabinet (médical)', L('the (doctor’s) surgery, practice', 'phòng khám')], ['j’ai cours', L('I have class(es)', 'tôi có giờ học')]] },
        mcq('w06d05-l-q3', 'listening', 'time', L('When is Minh’s appointment?', 'Lịch hẹn của Minh là khi nào?'), ['Tuesday at 9:15', 'Wednesday at 4:30 p.m.', 'Wednesday at 6 p.m.'], 1, L('Mercredi à seize heures trente.', 'Mercredi à seize heures trente.'), { optionsVi: ['Thứ Ba lúc 9 giờ 15', 'Thứ Tư lúc 16 giờ 30', 'Thứ Tư lúc 18 giờ'] }),
        mcq('w06d05-l-q4', 'listening', 'days', L('Why not Tuesday morning?', 'Tại sao không phải sáng thứ Ba?'), ['Minh has classes', 'The doctor is not there', 'Minh works'], 0, L('le mardi matin, j’ai cours.', 'le mardi matin, j’ai cours.'), { optionsVi: ['Minh có giờ học', 'Bác sĩ không có mặt', 'Minh đi làm'] }),
        dictation('w06d05-l-dict1', 'Tu es libre jeudi ?', L('libre: free, available; jeudi without a capital.', 'libre: rảnh; jeudi không viết hoa.')),
      ],
    },
    {
      id: 'w06d05-speak', type: 'production', skill: 'speaking', minutes: { 45: 14, 60: 18 }, outcomes: ['o-frequency', 'o-appointment'],
      title: L('Speaking: role-plays', 'Nói: đóng vai'),
      steps: [
        { id: 'w06d05-s1', kind: 'speak', skill: 'speaking', prompt: L('A friend asks whether you often watch television. Answer with a frequency word.', 'Một người bạn hỏi bạn có hay xem ti vi không. Trả lời với một từ chỉ tần suất.'),
          question: 'Tu regardes souvent la télévision ?', reference: 'Parfois, le soir. Mais j’écoute la radio tous les jours.' },
        { id: 'w06d05-s2', kind: 'speak', skill: 'speaking', prompt: L('A friend asks if you are free on Saturday. You work; suggest Sunday afternoon.', 'Một người bạn hỏi thứ Bảy bạn có rảnh không. Bạn đi làm; hãy đề nghị chiều Chủ nhật.'),
          question: 'Tu es libre samedi ?', reference: 'Désolé, samedi, je travaille. Dimanche après-midi, c’est possible ?' },
        { id: 'w06d05-s3', kind: 'speak', skill: 'speaking', prompt: L('Phone a doctor’s surgery. Greet politely, ask for an appointment and suggest Thursday morning.', 'Gọi điện đến phòng khám. Chào lịch sự, xin đặt lịch hẹn và đề nghị sáng thứ Năm.'),
          question: 'Cabinet médical, bonjour !', reference: 'Bonjour, madame. Je voudrais un rendez-vous, s’il vous plaît. Jeudi matin, c’est possible ?' },
        { id: 'w06d05-s4', kind: 'speak', skill: 'speaking', optional45: true, prompt: L('A friend asks what you do on Sundays. Describe your usual Sunday.', 'Một người bạn hỏi bạn làm gì vào Chủ nhật. Miêu tả một ngày Chủ nhật bình thường của bạn.'),
          question: 'Tu fais quoi le dimanche ?', reference: 'D’habitude, je reste à la maison. Je téléphone toujours à ma famille et parfois, je cuisine avec des amis.' },
      ],
    },
    {
      id: 'w06d05-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 7, 60: 10 }, outcomes: ['o-frequency'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        mcq('w06d05-c1', 'grammar', 'frequency', L('Where does toujours go? “Elle (1) arrive (2) à l’heure.”', 'toujours đứng ở đâu? “Elle (1) arrive (2) à l’heure.”'), ['position 1', 'position 2'], 1, L('After the verb: Elle arrive toujours à l’heure.', 'Sau động từ: Elle arrive toujours à l’heure.'), { optionsVi: ['vị trí 1', 'vị trí 2'] }),
        text('w06d05-c2', 'grammar', 'time', L('Translate: “At what time?”', 'Dịch: “Lúc mấy giờ?”'), ['À quelle heure ?'], L('À quelle heure ?', 'À quelle heure ?')),
        mcq('w06d05-c3', 'vocabulary', 'numbers', L('Review from day 4: deux cent cinquante = ?', 'Ôn ngày 4: deux cent cinquante = ?'), ['250', '205', '2050'], 0, L('2 × 100 + 50 = 250.', '2 × 100 + 50 = 250.')),
      ],
    },
  ],
};

day.provenance.created = '2026-11-30';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-11-30', by: 'Claude (AI acting as French teacher) + automated QA', notes: "Vietnamese tip about jamais was ambiguous (could be read as “jamais never needs negation”); reworded. Continuity checked: Linh’s and Minh’s class is on Monday and Wednesday evenings." };

require('./_culture')(day);
module.exports = day;
