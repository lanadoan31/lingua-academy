// Week 7 · Day 3 — Question words; reading an interview and an FAQ. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-ou', fr: 'où', pos: 'adverb', ipa: 'u', en: 'where', vi: 'ở đâu',
    ex: { fr: 'Tu habites où ?', en: 'Where do you live?', vi: 'Bạn sống ở đâu?' }, note: L('With an accent: où (where); without: ou (or).', 'Có dấu: où (ở đâu); không dấu: ou (hoặc).') },
  { id: 'v-comment', fr: 'comment', pos: 'adverb', ipa: 'kɔ.mɑ̃', en: 'how; what… like', vi: 'thế nào, như thế nào',
    ex: { fr: 'Comment est ta ville ?', en: 'What is your town like?', vi: 'Thành phố của bạn thế nào?' }, note: L('You know it from Comment ça va ? and Elle est comment ?', 'Bạn đã biết từ này qua Comment ça va ? và Elle est comment ?') },
  { id: 'v-pourquoi', fr: 'pourquoi', pos: 'adverb', ipa: 'puʁ.kwa', en: 'why', vi: 'tại sao',
    ex: { fr: 'Pourquoi est-ce que tu étudies le français ?', en: 'Why are you studying French?', vi: 'Tại sao bạn học tiếng Pháp?' }, note: null },
  { id: 'v-parceque', fr: 'parce que', pos: 'conjunction', ipa: 'paʁs.kə', en: 'because', vi: 'bởi vì',
    ex: { fr: 'Parce que j’habite à Lyon !', en: 'Because I live in Lyon!', vi: 'Bởi vì tôi sống ở Lyon!' }, note: L('parce qu’ before a vowel: parce qu’il…', 'parce qu’ trước nguyên âm: parce qu’il…') },
  { id: 'v-qui', fr: 'qui', pos: 'pronoun', ipa: 'ki', en: 'who', vi: 'ai',
    ex: { fr: 'Qui est ton professeur ?', en: 'Who is your teacher?', vi: 'Giáo viên của bạn là ai?' }, note: L('You know Qui est-ce ? (Who is it?).', 'Bạn đã biết Qui est-ce ? (Ai đấy?).') },
  { id: 'v-questceque', fr: 'qu’est-ce que', pos: 'expression', ipa: 'kɛs.kə', en: 'what (at the start of a question)', vi: 'cái gì (ở đầu câu hỏi)',
    ex: { fr: 'Qu’est-ce que tu aimes ?', en: 'What do you like?', vi: 'Bạn thích gì?' }, note: L('qu’est-ce qu’ before a vowel: Qu’est-ce qu’il fait ?', 'qu’est-ce qu’ trước nguyên âm: Qu’est-ce qu’il fait ?') },
  { id: 'v-quoi', fr: 'quoi', pos: 'pronoun', ipa: 'kwa', en: 'what (at the end, informal)', vi: 'gì (ở cuối câu, thân mật)',
    ex: { fr: 'Tu aimes quoi ?', en: 'What do you like?', vi: 'Bạn thích gì?' }, note: L('Informal; at the end of the question. Same meaning as qu’est-ce que at the start.', 'Thân mật; ở cuối câu hỏi. Cùng nghĩa với qu’est-ce que ở đầu câu.') },
  { id: 'v-cours', fr: 'cours', pos: 'noun', gender: 'm', article: 'le', plural: 'cours', ipa: 'kuʁ', en: 'class, lesson, course', vi: 'lớp học, buổi học, khóa học',
    ex: { fr: 'Le cours de français commence à 18 h 30.', en: 'The French class starts at 6:30 p.m.', vi: 'Lớp tiếng Pháp bắt đầu lúc 18 giờ 30.' }, note: L('Same form in the plural. J’ai cours = I have class.', 'Số nhiều giữ nguyên. J’ai cours = tôi có giờ học.') },
];

const day = {
  ...meta(7, 3, 'a1', L('Question words: reading an interview', 'Từ để hỏi: đọc một bài phỏng vấn')),
  prerequisites: ['fr-a1-w07-d02'],
  outcomes: [
    { id: 'o-qwords', ...L('Ask where, when, how, why, who, what and how much.', 'Hỏi ở đâu, khi nào, thế nào, tại sao, ai, cái gì và bao nhiêu.') },
    { id: 'o-qword-order', ...L('Put the question word at the end (informal) or before est-ce que.', 'Đặt từ để hỏi ở cuối câu (thân mật) hoặc trước est-ce que.') },
    { id: 'o-read-qa', ...L('Understand an interview and a list of frequently asked questions.', 'Hiểu một bài phỏng vấn và một danh sách câu hỏi thường gặp.') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w07d03-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 6, 60: 8 }, outcomes: ['o-qwords'],
      title: L('New words: question words', 'Từ mới: từ để hỏi'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w07d03-v-match', 'vocabulary', 'question-words', L('Match each question word with its meaning.', 'Nối mỗi từ để hỏi với nghĩa của nó.'),
          [['où', L('where', 'ở đâu')], ['quand', L('when', 'khi nào')], ['comment', L('how', 'thế nào')],
           ['pourquoi', L('why', 'tại sao')], ['qui', L('who', 'ai')], ['combien', L('how much, how many', 'bao nhiêu')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w07d03-v-e1', 'vocabulary', 'question-words', L('“Pourquoi ?” — How do you start your answer?', '“Pourquoi ?” — Bạn bắt đầu câu trả lời thế nào?'), ['Parce que…', 'Pour…', 'Comment…'], 0, L('Pourquoi ? — Parce que…', 'Pourquoi ? — Parce que…')),
      ],
    },
    {
      id: 'w07d03-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 10, 60: 13 }, outcomes: ['o-qwords', 'o-qword-order'],
      title: L('Grammar: where to put the question word', 'Ngữ pháp: đặt từ để hỏi ở đâu'),
      grammarTopic: { id: 'g-question-words', level: 'a1', title: L('Question words: où, quand, comment, pourquoi, qui, quoi / qu’est-ce que, combien', 'Từ để hỏi: où, quand, comment, pourquoi, qui, quoi / qu’est-ce que, combien') },
      steps: [
        info('w07d03-g-i1', L('Two common patterns', 'Hai mẫu thông dụng'), [
          { t: 'objective', text: L('By the end of this lesson you can ask open questions and understand them in texts.', 'Cuối bài, bạn có thể đặt câu hỏi mở và hiểu chúng trong bài đọc.') },
          { t: 'table', head: [L('Informal: word at the end', 'Thân mật: từ để hỏi ở cuối'), L('Standard: word + est-ce que', 'Chuẩn: từ để hỏi + est-ce que'), L('Meaning', 'Nghĩa')], rows: [
            ['Tu habites où ?', 'Où est-ce que tu habites ?', L('Where do you live?', 'Bạn sống ở đâu?')],
            ['Le cours, c’est quand ?', 'Quand est-ce que le cours commence ?', L('When is / does the class start?', 'Khi nào lớp học bắt đầu?')],
            ['Tu aimes quoi ?', 'Qu’est-ce que tu aimes ?', L('What do you like?', 'Bạn thích gì?')],
            ['Ça coûte combien ?', 'Combien est-ce que ça coûte ?', L('How much does it cost?', 'Cái đó giá bao nhiêu?')]] },
          { t: 'tip', text: L('pourquoi usually comes first: Pourquoi est-ce que tu étudies le français ? — Parce que… qui can start a question directly: Qui parle anglais ?', 'pourquoi thường đứng đầu câu: Pourquoi est-ce que tu étudies le français ? — Parce que… qui có thể đứng đầu câu hỏi trực tiếp: Qui parle anglais ?') },
          { t: 'compare', text: L('Vietnamese often puts the question word at the end (Bạn sống ở đâu?) — like informal French (Tu habites où ?).', 'Tiếng Việt thường đặt từ để hỏi ở cuối câu (Bạn sống ở đâu?) — giống tiếng Pháp thân mật (Tu habites où ?).') },
        ]),
        info('w07d03-g-i2', L('quoi or qu’est-ce que?', 'quoi hay qu’est-ce que?'), [
          { t: 'p', text: L('Both mean “what”. quoi goes at the end (informal): Tu fais quoi ? qu’est-ce que goes at the start: Qu’est-ce que tu fais ? Never start a question with quoi + verb.', 'Cả hai đều nghĩa là “cái gì”. quoi đứng cuối (thân mật): Tu fais quoi ? qu’est-ce que đứng đầu: Qu’est-ce que tu fais ? Không bao giờ bắt đầu câu hỏi bằng quoi + động từ.') },
          { t: 'mistakes', rows: [
            ['Quoi tu aimes ?', 'Qu’est-ce que tu aimes ? / Tu aimes quoi ?', L('quoi only at the end.', 'quoi chỉ đứng cuối.')],
            ['Où tu habites est-ce que ?', 'Où est-ce que tu habites ?', L('Question word + est-ce que + subject + verb.', 'Từ để hỏi + est-ce que + chủ ngữ + động từ.')],
            ['Pourquoi ? — Pour je travaille ici.', 'Pourquoi ? — Parce que je travaille ici.', L('Because = parce que.', 'Bởi vì = parce que.')],
            ['Ou habites-tu ?', 'Où habites-tu ?', L('where = où, with an accent.', 'ở đâu = où, có dấu.')]] },
        ]),
        mcq('w07d03-g-e1', 'grammar', 'question-words', L('… est-ce que tu habites ? — À Lyon.', '… est-ce que tu habites ? — À Lyon.'), ['Quand', 'Où', 'Qui'], 1, L('Answer = a place: où.', 'Câu trả lời là một nơi: où.')),
        mcq('w07d03-g-e2', 'grammar', 'question-words', L('Le concert, c’est … ? — Vendredi.', 'Le concert, c’est … ? — Vendredi.'), ['quand', 'où', 'combien'], 0, L('Answer = a day: quand.', 'Câu trả lời là một ngày: quand.')),
        mcq('w07d03-g-e3', 'grammar', 'question-words', L('… est-ce que tu étudies le français ? — Parce que j’habite en France.', '… est-ce que tu étudies le français ? — Parce que j’habite en France.'), ['Comment', 'Qui', 'Pourquoi'], 2, L('Answer with parce que: pourquoi.', 'Trả lời bằng parce que: pourquoi.')),
        text('w07d03-g-e4', 'grammar', 'question-words', L('Complete: ___ tu aimes ? (What do you like? — standard)', 'Hoàn thành: ___ tu aimes ? (Bạn thích gì? — chuẩn)'), ['Qu’est-ce que'], L('Qu’est-ce que tu aimes ?', 'Qu’est-ce que tu aimes ?'), { frame: '___ tu aimes ?' }),
        mcq('w07d03-g-e4b', 'grammar', 'question-words', L('Which question is correct?', 'Câu hỏi nào đúng?'), ['Quoi tu regardes ?', 'Tu regardes quoi ?'], 1, L('quoi goes at the end.', 'quoi đứng cuối.')),
        text('w07d03-g-e5', 'grammar', 'question-words', L('Translate (informal): “Where do you work?” (tu)', 'Dịch (thân mật): “Bạn làm việc ở đâu?” (tu)'), ['Tu travailles où ?', 'Où est-ce que tu travailles ?', 'Où tu travailles ?'], L('Tu travailles où ? (or Où est-ce que tu travailles ?)', 'Tu travailles où ? (hoặc Où est-ce que tu travailles ?)')),
        order('w07d03-g-e6', 'grammar', 'question-words', L('Put the words in order: “Why are you learning French?”', 'Sắp xếp các từ: “Tại sao bạn học tiếng Pháp?”'),
          ['Pourquoi', 'est-ce', 'que', 'tu', 'étudies', 'le', 'français', '?'], L('Pourquoi est-ce que tu étudies le français ?', 'Pourquoi est-ce que tu étudies le français ?'), ['français', 'tu', '?', 'est-ce', 'étudies', 'Pourquoi', 'le', 'que']),
        text('w07d03-g-e7', 'grammar', 'question-words', L('Complete the answer: Pourquoi ? — ___ j’aime la France.', 'Hoàn thành câu trả lời: Pourquoi ? — ___ j’aime la France.'), ['Parce que'], L('Parce que…', 'Parce que…'), { frame: '___ j’aime la France.' }),
      ],
    },
    {
      id: 'w07d03-read', type: 'reading', skill: 'reading', minutes: { 45: 17, 60: 22 }, outcomes: ['o-read-qa', 'o-qwords'],
      title: L('Reading: an interview and an FAQ', 'Đọc: một bài phỏng vấn và một trang hỏi đáp'),
      steps: [
        info('w07d03-r-i1', L('Reading strategy: questions guide you', 'Chiến lược đọc: câu hỏi dẫn đường'), [
          { t: 'p', text: L('In an interview or an FAQ, the question word tells you what kind of answer comes next: où → a place, quand → a time, pourquoi → a reason (parce que), combien → a number or price.', 'Trong bài phỏng vấn hay trang hỏi đáp, từ để hỏi cho bạn biết loại câu trả lời sắp đến: où → một nơi, quand → thời gian, pourquoi → lý do (parce que), combien → con số hoặc giá.') },
        ]),
        { id: 'w07d03-r-t1', kind: 'reading', heading: L('Cinq questions à Claire Dubois, professeure de français', 'Cinq questions à Claire Dubois, professeure de français'), words: 78, origin: 'original',
          paras: [
            'Où est-ce que vous habitez ? — À Lyon, depuis dix ans. Je suis de Bordeaux.',
            'Pourquoi est-ce que vous êtes professeure de français ? — Parce que j’adore les langues et les gens !',
            'Qui sont vos étudiants ? — Ils sont vietnamiens, espagnols, chinois… C’est une classe {{internationale|a-inter}}.',
            'Qu’est-ce que vous aimez dans votre travail ? — Les questions des étudiants ! Elles sont toujours intéressantes.',
            'Est-ce que c’est difficile ? — Non, ce n’est pas difficile, mais c’est fatigant le soir !'],
          annotations: {
            'a-inter': { fr: 'international / internationale', en: 'international', vi: 'quốc tế', note: null } } },
        mcq('w07d03-r-q1', 'reading', 'question-words', L('Where is Claire Dubois from?', 'Claire Dubois quê ở đâu?'), ['Lyon', 'Bordeaux', 'Paris'], 1, L('Je suis de Bordeaux.', 'Je suis de Bordeaux.')),
        mcq('w07d03-r-q2', 'reading', 'question-words', L('Why is she a French teacher?', 'Tại sao bà ấy là giáo viên tiếng Pháp?'), ['Because she loves languages and people', 'Because it is easy', 'Because she lives in Lyon'], 0,
          L('Parce que j’adore les langues et les gens !', 'Parce que j’adore les langues et les gens !'), { optionsVi: ['Vì bà yêu ngôn ngữ và con người', 'Vì công việc dễ', 'Vì bà sống ở Lyon'] }),
        mcq('w07d03-r-q3', 'reading', 'negation', L('Is her job difficult, according to her?', 'Theo bà ấy, công việc có khó không?'), ['Yes, very', 'No, but it is tiring in the evening', 'She doesn’t know'], 1,
          L('Non, ce n’est pas difficile, mais c’est fatigant le soir !', 'Non, ce n’est pas difficile, mais c’est fatigant le soir !'), { optionsVi: ['Có, rất khó', 'Không, nhưng buổi tối thì mệt', 'Bà không biết'] }),
        { id: 'w07d03-r-t2', kind: 'reading', heading: L('Café des langues — questions fréquentes', 'Café des langues — questions fréquentes'), words: 70, origin: 'original',
          paras: [
            'C’est quoi ? — Une soirée pour parler des langues {{étrangères|a-etr}} avec des gens {{du monde entier|a-monde}}.',
            'C’est quand ? — Le mardi, de 19 h à 21 h.',
            'C’est où ? — Au café Le Bouchon, 12 rue de la République.',
            'Combien ça coûte ? — L’entrée est gratuite. Une boisson coûte trois euros.',
            'C’est pour qui ? — Pour tout le monde, {{débutants|a-deb}} et {{avancés|a-avances}} !',
            'Est-ce qu’{{il faut réserver|a-faut}} ? — Non, ce n’est pas nécessaire.'],
          annotations: {
            'a-deb': { fr: 'un débutant / une débutante', en: 'a beginner', vi: 'người mới bắt đầu', note: null },
            'a-etr': { fr: 'étranger / étrangère', en: 'foreign', vi: 'nước ngoài', note: null },
            'a-monde': { fr: 'du monde entier', en: 'from all over the world', vi: 'từ khắp nơi trên thế giới', note: null },
            'a-faut': { fr: 'il faut réserver', en: 'you have to book (il faut = it is necessary to)', vi: 'cần đặt trước (il faut = cần phải)', note: null },
            'a-avances': { fr: 'avancé / avancée', en: 'advanced', vi: 'trình độ cao', note: null } } },
        mcq('w07d03-r-q4', 'reading', 'days', L('When is the language café?', 'Cà phê ngôn ngữ diễn ra khi nào?'), ['On Tuesdays, 7–9 p.m.', 'On Thursdays, 6 p.m.', 'Every day'], 0, L('Le mardi, de 19 h à 21 h.', 'Le mardi, de 19 h à 21 h.'), { optionsVi: ['Thứ Ba hằng tuần, 19–21 giờ', 'Thứ Năm hằng tuần, 18 giờ', 'Mỗi ngày'] }),
        mcq('w07d03-r-q5', 'reading', 'numbers', L('How much does it cost to go in?', 'Vào cửa giá bao nhiêu?'), ['Three euros', 'Nothing: entry is free', 'Twelve euros'], 1, L('L’entrée est gratuite. (A drink costs three euros.)', 'L’entrée est gratuite. (Một đồ uống giá ba euro.)'), { optionsVi: ['Ba euro', 'Không mất gì: vào cửa miễn phí', 'Mười hai euro'] }),
        mcq('w07d03-r-q6', 'reading', 'negation', L('Do you need to book?', 'Có cần đặt trước không?'), ['Yes, always', 'Only for beginners', 'No, it isn’t necessary'], 2, L('Non, ce n’est pas nécessaire.', 'Non, ce n’est pas nécessaire.'), { optionsVi: ['Có, luôn luôn', 'Chỉ với người mới bắt đầu', 'Không, không cần thiết'] }),
      ],
    },
    {
      id: 'w07d03-produce', type: 'production', skill: 'writing', minutes: { 45: 6, 60: 8 }, outcomes: ['o-qwords', 'o-qword-order'],
      title: L('Writing and speaking: your interview questions', 'Viết và nói: câu hỏi phỏng vấn của bạn'),
      steps: [
        { id: 'w07d03-w1', kind: 'write', skill: 'writing',
          prompt: L('You are going to interview a classmate. Write four questions with four different question words.', 'Bạn sắp phỏng vấn một bạn cùng lớp. Viết bốn câu hỏi với bốn từ để hỏi khác nhau.'),
          model: 'Où est-ce que tu habites ? Pourquoi est-ce que tu étudies le français ? Qu’est-ce que tu aimes faire le week-end ? Ton anniversaire, c’est quand ?',
          hints: [
            { re: "(?<![a-zà-ÿœ])(où|quand|comment|pourquoi|qui|quoi|combien|qu['’]est-ce qu)(?![a-zà-ÿœ])", label: L('Question words used.', 'Đã dùng từ để hỏi.'), miss: L('Use où, quand, comment, pourquoi, qui, qu’est-ce que…', 'Dùng où, quand, comment, pourquoi, qui, qu’est-ce que…') },
            { re: '\\?', label: L('Question marks.', 'Đã có dấu chấm hỏi.'), miss: L('End each question with ?', 'Kết thúc mỗi câu hỏi bằng ?') }],
          checklist: [L('où with an accent.', 'où có dấu.'), L('quoi at the end, qu’est-ce que at the start.', 'quoi ở cuối, qu’est-ce que ở đầu.'), L('A space before ? in French.', 'Có khoảng trắng trước ? trong tiếng Pháp.')] },
        { id: 'w07d03-s1', kind: 'speak', skill: 'speaking', optional45: true,
          prompt: L('Answer a classmate’s question with parce que.', 'Trả lời câu hỏi của bạn cùng lớp với parce que.'),
          question: 'Pourquoi est-ce que tu étudies le français ?', reference: 'Parce que j’habite à Lyon et j’adore la culture française.' },
      ],
    },
    {
      id: 'w07d03-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 5, 60: 8 }, outcomes: ['o-qwords'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        match('w07d03-c1', 'grammar', 'question-words', L('Match each question with a good answer.', 'Nối mỗi câu hỏi với câu trả lời phù hợp.'),
          [['Tu habites où ?', L('À Lyon.', 'À Lyon.')], ['C’est quand ?', L('Samedi.', 'Samedi.')], ['Ça coûte combien ?', L('Dix euros.', 'Dix euros.')], ['Pourquoi ?', L('Parce que c’est sympa.', 'Parce que c’est sympa.')]],
          L('où → place, quand → time, combien → price, pourquoi → parce que.', 'où → nơi chốn, quand → thời gian, combien → giá, pourquoi → parce que.')),
        mcq('w07d03-c2', 'grammar', 'question-words', L('“ou” or “où”? Tu préfères le thé … le café ?', '“ou” hay “où”? Tu préfères le thé … le café ?'), ['où', 'ou'], 1, L('ou (no accent) = or.', 'ou (không dấu) = hoặc.')),
        mcq('w07d03-c3', 'grammar', 'questions', L('Review from day 2: Est-ce … il travaille ici ?', 'Ôn ngày 2: Est-ce … il travaille ici ?'), ['qu’', 'que', 'quoi'], 0, L('que → qu’ before il.', 'que → qu’ trước il.')),
      ],
    },
  ],
};

day.provenance.created = '2026-11-30';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-11-30', by: 'Claude (AI acting as French teacher) + automated QA', notes: "Three expressions in the FAQ (étrangères, du monde entier, il faut réserver) were not annotated; added. Reading word counts corrected (84 → 78, 72 → 70)." };

require('./_culture')(day);
module.exports = day;
