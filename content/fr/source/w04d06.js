// Week 4 · Day 6 — Four-week checkpoint (weeks 1–4). AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const day = {
  ...meta(4, 6, 'a1', L('Four-week checkpoint: weeks 1–4', 'Kiểm tra định kỳ bốn tuần: tuần 1–4')),
  prerequisites: ['fr-a1-w04-d05'],
  outcomes: [
    { id: 'o-cp1-verbs', ...L('Use être, avoir and regular -er verbs correctly in the present.', 'Dùng đúng être, avoir và động từ nhóm -er ở thì hiện tại.') },
    { id: 'o-cp1-nouns', ...L('Choose articles and plurals correctly.', 'Chọn đúng mạo từ và số nhiều.') },
    { id: 'o-cp1-listen-read', ...L('Understand short conversations and texts about people, their lives and their likes.', 'Hiểu các đoạn hội thoại và bài đọc ngắn về con người, cuộc sống và sở thích của họ.') },
    { id: 'o-cp1-produce', ...L('Introduce yourself in writing and speaking: identity, age, home, work or studies, likes.', 'Tự giới thiệu bằng văn viết và lời nói: lý lịch, tuổi, nơi ở, công việc hoặc việc học, sở thích.') },
  ],
  vocabulary: [],
  activities: [
    {
      id: 'w04d06-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 10, 60: 13 }, outcomes: ['o-cp1-verbs', 'o-cp1-nouns'],
      title: L('Review: four weeks of grammar', 'Ôn tập: ngữ pháp bốn tuần'),
      grammarTopic: { id: 'g-w04-checkpoint', level: 'a1', title: L('Weeks 1–4 grammar review', 'Ôn tập ngữ pháp tuần 1–4') },
      steps: [
        info('w04d06-g-sum', L('Four weeks at a glance', 'Bốn tuần tóm tắt'), [
          { t: 'objective', text: L('Today you check what you can do after four weeks, in all four skills.', 'Hôm nay bạn kiểm tra những gì mình làm được sau bốn tuần, ở cả bốn kỹ năng.') },
          { t: 'table', head: [L('Week', 'Tuần'), L('Key point', 'Điểm chính'), L('Example', 'Ví dụ')], rows: [
            [L('1', '1'), L('être; tu with friends, vous with adults you don’t know', 'être; tu với bạn bè, vous với người lớn không quen'), 'Vous êtes étudiante ? — Oui, je suis étudiante.'],
            [L('2', '2'), L('avoir; age with avoir … ans; jobs without un / une after être', 'avoir; tuổi với avoir … ans; nghề nghiệp không có un / une sau être'), 'Elle a vingt ans. Elle est infirmière.'],
            [L('3', '3'), L('un / une / des; le / la / l’ / les; plurals -s, -x, -aux', 'un / une / des; le / la / l’ / les; số nhiều -s, -x, -aux'), 'Il y a des journaux sur la table.'],
            [L('4', '4'), L('-er verbs: -e, -es, -e, -ons, -ez, -ent; aimer + le / la / les or + infinitive; adverbs after the verb', 'động từ -er: -e, -es, -e, -ons, -ez, -ent; aimer + le / la / les hoặc + nguyên mẫu; trạng từ sau động từ'), 'Nous aimons beaucoup voyager.']] },
          { t: 'tip', text: L('être and avoir are irregular: learn them by heart. Almost every -er verb follows the regular pattern.', 'être và avoir là động từ bất quy tắc: hãy học thuộc. Hầu hết động từ -er đều theo khuôn mẫu có quy tắc.') },
        ]),
        mcq('w04d06-g-e1', 'grammar', 'etre', L('Nous … étudiants.', 'Nous … étudiants.'), ['avons', 'sommes', 'êtes'], 1, L('être: nous sommes.', 'être: nous sommes.')),
        mcq('w04d06-g-e2', 'grammar', 'age', L('Elle … dix-neuf ans.', 'Elle … dix-neuf ans.'), ['a', 'est', 'aime'], 0, L('Age takes avoir: elle a dix-neuf ans.', 'Tuổi dùng avoir: elle a dix-neuf ans.')),
        text('w04d06-g-e3', 'grammar', 'er-verbs', L('Complete with parler: Ils ___ vietnamien.', 'Hoàn thành với parler: Ils ___ vietnamien.'), ['parlent'], L('ils parlent — silent -ent.', 'ils parlent — đuôi -ent không đọc.'), { frame: 'Ils ___ vietnamien.' }),
        mcq('w04d06-g-e4', 'grammar', 'likes', L('J’adore … cinéma.', 'J’adore … cinéma.'), ['le', 'un', 'la'], 0, L('Likes in general: le cinéma (m).', 'Thích chung chung: le cinéma (đ).')),
        text('w04d06-g-e5', 'grammar', 'plural', L('Plural: un journal → des ___', 'Số nhiều: un journal → des ___'), ['journaux'], L('-al → -aux.', '-al → -aux.'), { frame: 'des ___' }),
        mcq('w04d06-g-e6', 'grammar', 'tu-vous', L('You meet an older woman at the office in the morning. You say:', 'Bạn gặp một phụ nữ lớn tuổi ở văn phòng vào buổi sáng. Bạn nói:'), ['Salut, ça va ?', 'Bonjour, madame. Comment allez-vous ?', 'Bonsoir, tu vas bien ?'], 1,
          L('Polite greeting with vous: Bonjour, madame. Comment allez-vous ?', 'Lời chào lịch sự với vous: Bonjour, madame. Comment allez-vous ?')),
        text('w04d06-g-e7', 'grammar', 'professions', L('Translate: “She is a nurse.”', 'Dịch: “Cô ấy là y tá.”'), ['Elle est infirmière.', 'C’est une infirmière.'], L('Elle est infirmière. — no article after il / elle est + job (or: C’est une infirmière).', 'Elle est infirmière. — không có mạo từ sau il / elle est + nghề (hoặc: C’est une infirmière).')),
        order('w04d06-g-e8', 'grammar', 'word-order', L('Put the words in order: “We really like travelling.”', 'Sắp xếp các từ: “Chúng tôi rất thích đi du lịch.”'),
          ['Nous', 'aimons', 'beaucoup', 'voyager'], L('Nous aimons beaucoup voyager. — beaucoup after the verb, voyager in the infinitive.', 'Nous aimons beaucoup voyager. — beaucoup sau động từ, voyager ở dạng nguyên mẫu.'), ['voyager', 'beaucoup', 'Nous', 'aimons']),
      ],
    },
    {
      id: 'w04d06-listen', type: 'listening', skill: 'listening', minutes: { 45: 9, 60: 12 }, outcomes: ['o-cp1-listen-read'],
      title: L('Listening check', 'Kiểm tra nghe'),
      steps: [
        { id: 'w04d06-l-d1', kind: 'dialogue', heading: L('At the language café', 'Ở quán cà phê ngôn ngữ'), context: L('Minh meets Mei at an evening language café.', 'Minh gặp Mei ở một buổi cà phê ngôn ngữ buổi tối.'), lines: [
          { sp: 'Mei', fr: 'Bonsoir ! Je m’appelle Mei. Et toi ?', en: 'Good evening! My name is Mei. And you?', vi: 'Chào buổi tối! Mình tên là Mei. Còn bạn?' },
          { sp: 'Minh', fr: 'Moi, c’est Minh. Je suis vietnamien, de Hué. Tu es d’où ?', en: 'I’m Minh. I’m Vietnamese, from Hue. Where are you from?', vi: 'Mình là Minh. Mình là người Việt, quê ở Huế. Bạn đến từ đâu?' },
          { sp: 'Mei', fr: 'Je suis chinoise, de Shanghai. J’étudie le français à Lyon.', en: 'I’m Chinese, from Shanghai. I’m studying French in Lyon.', vi: 'Mình là người Trung Quốc, ở Thượng Hải. Mình học tiếng Pháp ở Lyon.' },
          { sp: 'Minh', fr: 'Moi aussi ! J’ai vingt ans. J’ai une sœur, elle a seize ans.', en: 'Me too! I’m twenty. I have a sister; she’s sixteen.', vi: 'Mình cũng vậy! Mình hai mươi tuổi. Mình có một em gái, em ấy mười sáu tuổi.' },
          { sp: 'Mei', fr: 'Moi, j’ai un chat ! Tu aimes les animaux ?', en: 'I have a cat! Do you like animals?', vi: 'Mình thì có một con mèo! Bạn có thích động vật không?' },
          { sp: 'Minh', fr: 'Oui, beaucoup. Et j’adore la musique. On écoute le concert ?', en: 'Yes, a lot. And I love music. Shall we listen to the concert?', vi: 'Có, rất thích. Và mình mê âm nhạc. Mình nghe buổi hòa nhạc nhé?' },
          { sp: 'Mei', fr: 'Bonne idée !', en: 'Good idea!', vi: 'Ý hay đấy!' }],
          glossary: [['le concert', L('the concert', 'buổi hòa nhạc')], ['On écoute… ?', L('Shall we listen to…? (a suggestion with on)', 'Mình nghe… nhé? (lời rủ với on)')]] },
        mcq('w04d06-l-q1', 'listening', 'nationalities', L('Where is Mei from?', 'Mei đến từ đâu?'), ['Hue', 'Lyon', 'Shanghai'], 2,
          L('Je suis chinoise, de Shanghai.', 'Je suis chinoise, de Shanghai.'), { optionsVi: ['Huế', 'Lyon', 'Thượng Hải'] }),
        mcq('w04d06-l-q2', 'listening', 'age', L('How old is Minh’s sister?', 'Em gái của Minh bao nhiêu tuổi?'), ['16', '6', '20'], 0,
          L('elle a seize ans — 16.', 'elle a seize ans — 16.')),
        mcq('w04d06-l-q3', 'listening', 'avoir', L('What does Mei have?', 'Mei có gì?'), ['A dog', 'A cat', 'A sister'], 1,
          L('j’ai un chat !', 'j’ai un chat !'), { optionsVi: ['Một con chó', 'Một con mèo', 'Một em gái'] }),
        mcq('w04d06-l-q4', 'listening', 'hobbies', L('What does Minh suggest?', 'Minh rủ gì?'), ['Watching a film', 'Eating at a restaurant', 'Listening to the concert'], 2,
          L('On écoute le concert ?', 'On écoute le concert ?'), { optionsVi: ['Xem phim', 'Ăn ở nhà hàng', 'Nghe buổi hòa nhạc'] }),
        dictation('w04d06-l-dict1', 'J’étudie le français à Lyon.', L('j’ before a vowel; à with a grave accent before a city.', 'j’ trước nguyên âm; à có dấu huyền trước tên thành phố.')),
      ],
    },
    {
      id: 'w04d06-read', type: 'reading', skill: 'reading', minutes: { 45: 8, 60: 10 }, outcomes: ['o-cp1-listen-read'],
      title: L('Reading check', 'Kiểm tra đọc'),
      steps: [
        { id: 'w04d06-r-text', kind: 'reading', heading: L('Annonce : échange de langues', 'Annonce : échange de langues'), words: 76, origin: 'original',
          paras: [
            'Bonjour ! Je m’appelle Chloé Lefèvre. Je suis française et j’habite à Lyon, dans un petit appartement avec deux chats.',
            'Je suis vendeuse dans un {{magasin de vêtements|a-magasin}}. J’étudie l’anglais le soir : j’ai le {{niveau|a-niveau}} B1.',
            'J’aime beaucoup les livres, le cinéma et les {{voyages|a-voyages}}. Je déteste la télévision !',
            'Je cherche une personne anglaise ou américaine pour parler ensemble. Mon amie Linh parle très bien anglais, mais elle étudie le français !'],
          annotations: {
            'a-magasin': { fr: 'un magasin de vêtements', en: 'a clothes shop', vi: 'một cửa hàng quần áo', note: null },
            'a-niveau': { fr: 'le niveau', en: 'the level', vi: 'trình độ', note: null },
            'a-voyages': { fr: 'les voyages (m)', en: 'travel, trips', vi: 'những chuyến du lịch', note: L('From the same family as voyager.', 'Cùng họ với voyager.') } } },
        mcq('w04d06-r-q1', 'reading', 'professions', L('What is Chloé’s job?', 'Chloé làm nghề gì?'), ['She is an English teacher', 'She is a shop assistant', 'She is a student'], 1,
          L('Je suis vendeuse dans un magasin de vêtements.', 'Je suis vendeuse dans un magasin de vêtements.'), { optionsVi: ['Cô ấy là giáo viên tiếng Anh', 'Cô ấy là nhân viên bán hàng', 'Cô ấy là sinh viên'] }),
        mcq('w04d06-r-q2', 'reading', 'activities', L('When does Chloé study English?', 'Chloé học tiếng Anh khi nào?'), ['In the morning', 'At the weekend', 'In the evening'], 2,
          L('J’étudie l’anglais le soir.', 'J’étudie l’anglais le soir.'), { optionsVi: ['Buổi sáng', 'Cuối tuần', 'Buổi tối'] }),
        mcq('w04d06-r-q3', 'reading', 'likes', L('What does Chloé hate?', 'Chloé ghét gì?'), ['Television', 'Books', 'The cinema'], 0,
          L('Je déteste la télévision !', 'Je déteste la télévision !'), { optionsVi: ['Ti vi', 'Sách', 'Điện ảnh'] }),
        mcq('w04d06-r-q4', 'reading', 'languages', L('Who is Chloé looking for?', 'Chloé đang tìm ai?'), ['A French teacher', 'Linh', 'An English or American person'], 2,
          L('Je cherche une personne anglaise ou américaine.', 'Je cherche une personne anglaise ou américaine.'), { optionsVi: ['Một giáo viên tiếng Pháp', 'Linh', 'Một người Anh hoặc người Mỹ'] }),
      ],
    },
    {
      id: 'w04d06-produce', type: 'production', skill: 'writing', minutes: { 45: 10, 60: 14 }, outcomes: ['o-cp1-produce'],
      title: L('Writing and speaking check', 'Kiểm tra viết và nói'),
      steps: [
        { id: 'w04d06-w1', kind: 'write', skill: 'writing',
          prompt: L('Answer Chloé’s ad, or write your own language-exchange profile (about 60 words): your name, nationality, city, age, work or studies, likes and dislikes.', 'Trả lời thông báo của Chloé, hoặc viết hồ sơ trao đổi ngôn ngữ của riêng bạn (khoảng 60 từ): tên, quốc tịch, thành phố, tuổi, công việc hoặc việc học, sở thích và điều không thích.'),
          model: 'Bonjour ! Je m’appelle Lan. Je suis vietnamienne et j’habite à Lyon. J’ai vingt-cinq ans. Je suis infirmière : je travaille beaucoup ! Le week-end, j’aime cuisiner et j’adore le cinéma, mais je déteste le sport. Je cherche une partenaire pour parler français. À bientôt !',
          hints: [
            { re: "(je m[’']appelle|je suis [a-zé]+(ais|aise|ien|ienne|ois|oise|ain|aine|ol|ole))", label: L('Name or nationality.', 'Đã có tên hoặc quốc tịch.'), miss: L('Say your name and nationality: Je m’appelle… Je suis…', 'Nói tên và quốc tịch: Je m’appelle… Je suis…') },
            { re: "j[’']ai [a-zé0-9-]+ ans", label: L('Your age with j’ai … ans.', 'Đã có tuổi với j’ai … ans.'), miss: L('Give your age: J’ai … ans.', 'Nói tuổi: J’ai … ans.') },
            { re: "j[’']habite à", label: L('Your city with j’habite à.', 'Đã có thành phố với j’habite à.'), miss: L('Say where you live: J’habite à…', 'Nói nơi bạn sống: J’habite à…') },
            { re: "(j[’'](aime|adore)|je déteste)", label: L('Likes or dislikes.', 'Đã có sở thích hoặc điều không thích.'), miss: L('Say what you like or hate: J’aime… / Je déteste…', 'Nói bạn thích hoặc ghét gì: J’aime… / Je déteste…') }],
          checklist: [L('être for nationality and job, avoir for age.', 'être cho quốc tịch và nghề nghiệp, avoir cho tuổi.'),
            L('Feminine forms if you are a woman (vietnamienne, infirmière).', 'Dùng dạng giống cái nếu bạn là nữ (vietnamienne, infirmière).'),
            L('-er verb endings match their subjects; adverbs after the verb.', 'Đuôi động từ -er khớp với chủ ngữ; trạng từ sau động từ.'),
            L('Likes take le / la / les or an infinitive.', 'Sở thích đi với le / la / les hoặc động từ nguyên mẫu.')] },
        { id: 'w04d06-s1', kind: 'speak', skill: 'speaking',
          prompt: L('Someone you have just met asks what you do. Answer in 2–3 sentences.', 'Một người bạn vừa quen hỏi bạn làm gì. Trả lời trong 2–3 câu.'),
          question: 'Qu’est-ce que vous faites dans la vie ?', reference: 'Je suis étudiant. J’étudie l’informatique et je travaille le soir dans un café.' },
        { id: 'w04d06-s2', kind: 'speak', skill: 'speaking', optional45: true,
          prompt: L('A friend asks about your weekends. Answer, then suggest an activity together.', 'Một người bạn hỏi về cuối tuần của bạn. Trả lời, rồi rủ cùng làm một hoạt động.'),
          question: 'Qu’est-ce que tu aimes faire le week-end ?', reference: 'Le week-end, j’aime cuisiner et je regarde souvent un film. On regarde un film ensemble ?' },
      ],
    },
    {
      id: 'w04d06-check', type: 'consolidation', skill: 'review', minutes: { 45: 8, 60: 11 }, outcomes: ['o-cp1-verbs', 'o-cp1-nouns', 'o-cp1-listen-read'],
      title: L('Four-week checkpoint', 'Kiểm tra định kỳ bốn tuần'),
      steps: [
        info('w04d06-c-intro', L('Your four-week checkpoint', 'Bài kiểm tra định kỳ bốn tuần'), [
          { t: 'p', text: L('Twelve questions on weeks 1 to 4: three per week, including two listening questions. Aim for at least nine correct. This is a self-check for practice, not an official or scored test; if you miss several questions on one week, go back to that week’s lessons.', 'Mười hai câu hỏi về tuần 1 đến tuần 4: mỗi tuần ba câu, trong đó có hai câu nghe. Hãy cố gắng đúng ít nhất chín câu. Đây là bài tự kiểm tra để luyện tập, không phải bài thi chính thức hay có chấm điểm; nếu bạn sai nhiều câu của cùng một tuần, hãy học lại các bài của tuần đó.') },
        ]),
        mcq('w04d06-c1', 'grammar', 'etre', L('Week 1: Vous … français ?', 'Tuần 1: Vous … français ?'), ['êtes', 'es', 'sommes'], 0, L('vous êtes.', 'vous êtes.')),
        mcq('w04d06-c2', 'grammar', 'greetings', L('Week 1: You greet your teacher in the morning.', 'Tuần 1: Bạn chào cô giáo vào buổi sáng.'), ['Bonjour, madame.', 'Salut !', 'Bonsoir !'], 0, L('Bonjour, madame. — polite, daytime.', 'Bonjour, madame. — lịch sự, ban ngày.')),
        mcq('w04d06-c3', 'grammar', 'tu-vous', L('Week 1: Which question is for a friend?', 'Tuần 1: Câu hỏi nào dành cho một người bạn?'), ['Comment allez-vous ?', 'Ça va ?'], 1, L('Ça va ? is informal.', 'Ça va ? là cách hỏi thân mật.')),
        text('w04d06-c4', 'vocabulary', 'numbers', L('Week 2: write 16 in letters.', 'Tuần 2: viết số 16 bằng chữ.'), ['seize'], L('seize = 16.', 'seize = 16.')),
        mcq('w04d06-c5', 'listening', 'age', L('Week 2: listen. How old is he?', 'Tuần 2: nghe. Anh ấy bao nhiêu tuổi?'), ['35', '45', '55'], 1, L('quarante-cinq = 45.', 'quarante-cinq = 45.'), { audio: 'Il a quarante-cinq ans.' }),
        mcq('w04d06-c6', 'grammar', 'professions', L('Week 2: choose the correct sentence.', 'Tuần 2: chọn câu đúng.'), ['Il est médecin.', 'Il est un médecin.'], 0, L('No article after il est + job.', 'Không có mạo từ sau il est + nghề.')),
        mcq('w04d06-c7', 'grammar', 'articles', L('Week 3: … école', 'Tuần 3: … école'), ['le', 'la', 'l’'], 2, L('l’ before a vowel: l’école.', 'l’ trước nguyên âm: l’école.')),
        text('w04d06-c8', 'grammar', 'plural', L('Week 3: plural: un bureau → des ___', 'Tuần 3: số nhiều: un bureau → des ___'), ['bureaux'], L('-eau → -eaux.', '-eau → -eaux.'), { frame: 'des ___' }),
        mcq('w04d06-c9', 'grammar', 'cest-cesont', L('Week 3: … des clés.', 'Tuần 3: … des clés.'), ['Ce sont', 'C’est'], 0, L('Plural: ce sont.', 'Số nhiều: ce sont.')),
        text('w04d06-c10', 'grammar', 'er-verbs', L('Week 4: complete with habiter: Vous ___ où ?', 'Tuần 4: hoàn thành với habiter: Vous ___ où ?'), ['habitez'], L('vous habitez.', 'vous habitez.'), { frame: 'Vous ___ où ?' }),
        mcq('w04d06-c11', 'listening', 'liaison', L('Week 4: listen. One person or several?', 'Tuần 4: nghe. Một người hay nhiều người?'), ['one (elle)', 'several (elles)'], 1,
          L('[ɛl.z‿e.kut]: the [z] means elles écoutent.', '[ɛl.z‿e.kut]: âm [z] cho biết elles écoutent.'), { audio: 'Elles écoutent la radio.', optionsVi: ['một người (elle)', 'nhiều người (elles)'] }),
        text('w04d06-c12', 'grammar', 'word-order', L('Week 4: translate: “We often watch television.”', 'Tuần 4: dịch: “Chúng tôi hay xem ti vi.”'),
          ['Nous regardons souvent la télévision.', 'On regarde souvent la télévision.', 'Nous regardons souvent la télé.', 'On regarde souvent la télé.'],
          L('Nous regardons souvent la télévision. — souvent after the verb.', 'Nous regardons souvent la télévision. — souvent sau động từ.')),
      ],
    },
  ],
};

day.provenance.created = '2026-11-30';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-11-30', by: 'Claude (AI acting as French teacher) + automated QA', notes: 'Glossary entry for a phrase that did not occur in the dialogue replaced; reading word count corrected. Checkpoint items cover weeks 1–4 evenly (three each).' };

require('./_culture')(day);
module.exports = day;
