// Week 2 · Day 6 — Week 2 review and check. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const day = {
  ...meta(2, 6, 'a1', L('Week 2 review and check', 'Ôn tập và kiểm tra tuần 2')),
  prerequisites: ['fr-a1-w02-d05'],
  outcomes: [
    { id: 'o-w2-identity', ...L('Give and ask for personal information: age, nationality, job, languages, contact details.', 'Cung cấp và hỏi thông tin cá nhân: tuổi, quốc tịch, nghề nghiệp, ngôn ngữ, thông tin liên lạc.') },
    { id: 'o-w2-grammar', ...L('Use avoir and être correctly, with masculine and feminine forms.', 'Dùng đúng avoir và être, với dạng giống đực và giống cái.') },
    { id: 'o-w2-numbers', ...L('Understand and use numbers up to 69.', 'Hiểu và dùng các số đến 69.') },
    { id: 'o-w2-third', ...L('Describe another person in the third person.', 'Miêu tả một người khác ở ngôi thứ ba.') },
  ],
  vocabulary: [],
  activities: [
    {
      id: 'w02d06-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 10, 60: 13 }, outcomes: ['o-w2-grammar'],
      title: L('Review: the week’s grammar', 'Ôn tập: ngữ pháp trong tuần'),
      grammarTopic: { id: 'g-w02-review', level: 'a1', title: L('Week 2 grammar review', 'Ôn tập ngữ pháp tuần 2') },
      steps: [
        info('w02d06-g-sum', L('Week 2 at a glance', 'Tuần 2 tóm tắt'), [
          { t: 'conj', verb: 'avoir', rows: [['j’ai', 'ʒe', L('I have', 'tôi có')], ['tu as', 'ty a', L('you have', 'bạn có')], ['il / elle / on a', 'i.l‿a', L('he / she / we have', 'anh ấy / cô ấy / chúng ta có')],
            ['nous avons', 'nu.z‿a.vɔ̃', L('we have', 'chúng tôi có')], ['vous avez', 'vu.z‿a.ve', L('you have', 'ông/bà/các bạn có')], ['ils / elles ont', 'il.z‿ɔ̃', L('they have', 'họ có')]] },
          { t: 'list', items: [
            L('Age: avoir + number + ans. J’ai vingt ans.', 'Tuổi: avoir + số + ans. J’ai vingt ans.'),
            L('Nationality and job after être: no article, feminine for a woman. Elle est française. Il est serveur.', 'Quốc tịch và nghề sau être: không mạo từ, dạng giống cái cho người nữ. Elle est française. Il est serveur.'),
            L('c’est + un / une + job: C’est une avocate.', 'c’est + un / une + nghề: C’est une avocate.'),
            L('Countries: en + feminine, au + masculine, aux + plural; à + city.', 'Nước: en + giống cái, au + giống đực, aux + số nhiều; à + thành phố.'),
            L('quel / quelle / quels / quelles agree with the noun.', 'quel / quelle / quels / quelles hòa hợp với danh từ.')] },
        ]),
        mcq('w02d06-g-e1', 'grammar', 'avoir', L('Ils … trois enfants.', 'Ils … trois enfants.'), ['sont', 'ont', 'avez'], 1, L('avoir: ils ont.', 'avoir: ils ont.')),
        mcq('w02d06-g-e2', 'grammar', 'age', L('Choose the correct sentence.', 'Chọn câu đúng.'), ['Elle a trente ans.', 'Elle est trente ans.', 'Elle a trente.'], 0, L('avoir + number + ans.', 'avoir + số + ans.')),
        text('w02d06-g-e3', 'grammar', 'nationalities', L('Feminine: Il est chinois. Elle est ___.', 'Giống cái: Il est chinois. Elle est ___.'), ['chinoise'], L('chinois → chinoise.', 'chinois → chinoise.'), { frame: 'Elle est ___.' }),
        text('w02d06-g-e4', 'grammar', 'professions', L('Feminine: Il est vendeur. Elle est ___.', 'Giống cái: Il est vendeur. Elle est ___.'), ['vendeuse'], L('-eur → -euse.', '-eur → -euse.'), { frame: 'Elle est ___.' }),
        mcq('w02d06-g-e5', 'grammar', 'countries', L('Ma sœur habite … Canada.', 'Ma sœur habite … Canada.'), ['en', 'au', 'à'], 1, L('le Canada is masculine: au Canada.', 'le Canada là giống đực: au Canada.')),
        mcq('w02d06-g-e6', 'grammar', 'questions-quel', L('… langues parlez-vous ?', '… langues parlez-vous ?'), ['Quel', 'Quelle', 'Quelles'], 2, L('Feminine plural: quelles.', 'Giống cái số nhiều: quelles.')),
        text('w02d06-g-e7', 'grammar', 'professions', L('Translate: “She is a lawyer.” (use c’est)', 'Dịch: “Cô ấy là luật sư.” (dùng c’est)'), ['C’est une avocate.'], L('c’est + une + avocate.', 'c’est + une + avocate.')),
        order('w02d06-g-e8', 'grammar', 'countries', L('Put the words in order: “My family lives in Vietnam.”', 'Sắp xếp các từ: “Gia đình tôi sống ở Việt Nam.”'),
          ['Ma', 'famille', 'habite', 'au', 'Vietnam.'], L('Ma famille habite au Vietnam.', 'Ma famille habite au Vietnam.'), ['au', 'Vietnam.', 'Ma', 'habite', 'famille']),
      ],
    },
    {
      id: 'w02d06-listen', type: 'listening', skill: 'listening', minutes: { 45: 9, 60: 11 }, outcomes: ['o-w2-identity', 'o-w2-numbers'],
      title: L('Listening check', 'Kiểm tra nghe'),
      steps: [
        { id: 'w02d06-l-d1', kind: 'dialogue', heading: L('At the gym reception', 'Ở quầy lễ tân phòng tập'), context: L('A woman registers at a gym.', 'Một phụ nữ đăng ký ở phòng tập.'), lines: [
          { sp: 'Accueil', fr: 'Bonjour, madame. Votre nom et votre prénom, s’il vous plaît ?', en: 'Hello, madam. Your surname and first name, please?', vi: 'Chào chị. Xin cho biết họ và tên của chị?' },
          { sp: 'Mme Okafor', fr: 'Okafor, Grace. O, K, A, F, O, R.', en: 'Okafor, Grace. O, K, A, F, O, R.', vi: 'Okafor, Grace. O, K, A, F, O, R.' },
          { sp: 'Accueil', fr: 'Vous avez quel âge ?', en: 'How old are you?', vi: 'Chị bao nhiêu tuổi?' },
          { sp: 'Mme Okafor', fr: 'Trente-huit ans.', en: 'Thirty-eight.', vi: 'Ba mươi tám tuổi.' },
          { sp: 'Accueil', fr: 'Quelle est votre nationalité ?', en: 'What is your nationality?', vi: 'Quốc tịch của chị là gì?' },
          { sp: 'Mme Okafor', fr: 'Je suis nigériane, mais j’habite en France depuis dix ans. Je suis professeure d’anglais.', en: 'I’m Nigerian, but I’ve lived in France for ten years. I’m an English teacher.', vi: 'Tôi là người Nigeria, nhưng tôi sống ở Pháp đã mười năm. Tôi là giáo viên tiếng Anh.' },
          { sp: 'Accueil', fr: 'Et votre numéro de téléphone ?', en: 'And your phone number?', vi: 'Còn số điện thoại của chị?' },
          { sp: 'Mme Okafor', fr: 'C’est le zéro six, cinquante-quatre, vingt et un, trente-trois, dix-sept.', en: 'It’s 06 54 21 33 17.', vi: 'Số là 06 54 21 33 17.' }],
          glossary: [['depuis dix ans', L('for ten years (and still now)', 'đã mười năm (đến giờ vẫn vậy)')]] },
        mcq('w02d06-l-q1', 'listening', 'age', L('How old is Grace?', 'Grace bao nhiêu tuổi?'), ['28', '38', '48'], 1, L('Trente-huit ans.', 'Trente-huit ans.')),
        mcq('w02d06-l-q2', 'listening', 'professions', L('What is her job?', 'Chị ấy làm nghề gì?'), ['English teacher', 'Nurse', 'Lawyer'], 0, L('Je suis professeure d’anglais.', 'Je suis professeure d’anglais.'), { optionsVi: ['Giáo viên tiếng Anh', 'Y tá', 'Luật sư'] }),
        mcq('w02d06-l-q3', 'listening', 'nationalities', L('What nationality is she?', 'Chị ấy quốc tịch gì?'), ['French', 'English', 'Nigerian'], 2, L('Je suis nigériane.', 'Je suis nigériane.'), { optionsVi: ['Pháp', 'Anh', 'Nigeria'] }),
        text('w02d06-l-q4', 'listening', 'numbers', L('Write her phone number in digits, in pairs.', 'Viết số điện thoại của chị ấy bằng chữ số, theo từng cặp.'), ['06 54 21 33 17', '0654213317'],
          L('zéro six, cinquante-quatre, vingt et un, trente-trois, dix-sept.', 'zéro six, cinquante-quatre, vingt et un, trente-trois, dix-sept.'), { audio: 'zéro six, cinquante-quatre, vingt et un, trente-trois, dix-sept' }),
        dictation('w02d06-l-dict1', 'Elle est professeure d’anglais.', L('professeure with -e for a woman; d’ before anglais.', 'professeure có -e cho người nữ; d’ trước anglais.'), ['Elle est professeur d’anglais.']),
      ],
    },
    {
      id: 'w02d06-read', type: 'reading', skill: 'reading', minutes: { 45: 7, 60: 10 }, outcomes: ['o-w2-identity', 'o-w2-third'],
      title: L('Reading check', 'Kiểm tra đọc'),
      steps: [
        { id: 'w02d06-r-text', kind: 'reading', heading: L('Ma colocation', 'Ma colocation'), words: 80, origin: 'original',
          paras: [
            'Je m’appelle Sofia. J’habite à Lyon dans une {{colocation|a-coloc}} avec deux personnes.',
            'J’ai vingt-six ans. Je suis espagnole et je suis infirmière. Je parle espagnol, anglais et français.',
            'Kenji a vingt-trois ans. Il est japonais et il est étudiant en {{musique|a-musique}}. Il parle japonais et un peu français.',
            'Et Paul ? Il est français, il a trente et un ans et il est serveur dans un restaurant. Il a un chat, Moka. On est très {{contents|a-contents}} ensemble !'],
          annotations: {
            'a-coloc': { fr: 'la colocation', en: 'a flat-share', vi: 'nhà ở ghép', note: L('A flatmate is un / une colocataire.', 'Bạn ở ghép là un / une colocataire.') },
            'a-musique': { fr: 'la musique', en: 'music', vi: 'âm nhạc', note: null },
            'a-contents': { fr: 'contents', en: 'happy (plural)', vi: 'vui (số nhiều)', note: L('Singular: content / contente.', 'Số ít: content / contente.') } } },
        mcq('w02d06-r-q1', 'reading', 'nationalities', L('What nationality is Kenji?', 'Kenji quốc tịch gì?'), ['Chinese', 'Japanese', 'Vietnamese'], 1, L('Il est japonais.', 'Il est japonais.'), { optionsVi: ['Trung Quốc', 'Nhật Bản', 'Việt Nam'] }),
        mcq('w02d06-r-q2', 'reading', 'age', L('Who is the oldest flatmate?', 'Ai lớn tuổi nhất trong nhà?'), ['Sofia', 'Kenji', 'Paul'], 2, L('Paul a trente et un ans (31).', 'Paul a trente et un ans (31).')),
        mcq('w02d06-r-q3', 'reading', 'professions', L('Who works in a restaurant?', 'Ai làm việc ở nhà hàng?'), ['Paul', 'Sofia', 'Kenji'], 0, L('il est serveur dans un restaurant.', 'il est serveur dans un restaurant.')),
        mcq('w02d06-r-q4', 'reading', 'avoir', L('Moka is…', 'Moka là…'), ['Paul’s sister', 'Paul’s cat', 'a café'], 1, L('Il a un chat, Moka.', 'Il a un chat, Moka.'), { optionsVi: ['Em gái của Paul', 'Con mèo của Paul', 'Một quán cà phê'] }),
      ],
    },
    {
      id: 'w02d06-produce', type: 'production', skill: 'writing', minutes: { 45: 9, 60: 13 }, outcomes: ['o-w2-third', 'o-w2-identity'],
      title: L('Writing and speaking check', 'Kiểm tra viết và nói'),
      steps: [
        { id: 'w02d06-w1', kind: 'write', skill: 'writing',
          prompt: L('Describe a friend or family member in 4–5 sentences (third person): name, age, nationality, job, languages, one more detail.', 'Miêu tả một người bạn hoặc người thân trong 4–5 câu (ngôi thứ ba): tên, tuổi, quốc tịch, nghề nghiệp, ngôn ngữ, thêm một chi tiết.'),
          model: 'Mon amie s’appelle Mai. Elle a vingt-quatre ans. Elle est vietnamienne et elle habite à Paris. Elle est ingénieure. Elle parle vietnamien, anglais et français. Elle a un chien.',
          hints: [
            { re: "(s['’]appelle|c['’]est)", label: L('Name found.', 'Đã có tên.'), miss: L('Give the name: il / elle s’appelle…', 'Nêu tên: il / elle s’appelle…') },
            { re: '\\b(il|elle) a [a-zé0-9 -]+ ans', label: L('Age with il / elle a … ans.', 'Đã có tuổi với il / elle a … ans.'), miss: L('Give the age: il / elle a … ans.', 'Nêu tuổi: il / elle a … ans.') },
            { re: '\\b(il|elle) est\\b', label: L('être in the third person.', 'Đã dùng être ở ngôi thứ ba.'), miss: L('Use il est / elle est for nationality or job.', 'Dùng il est / elle est cho quốc tịch hoặc nghề.') },
            { re: '\\bparle\\b', label: L('Languages found.', 'Đã có ngôn ngữ.'), miss: L('Add languages: il / elle parle…', 'Thêm ngôn ngữ: il / elle parle…') }],
          checklist: [L('il / elle with the right verb forms: il a, elle est, il parle.', 'il / elle với đúng dạng động từ: il a, elle est, il parle.'), L('Feminine forms for a woman.', 'Dạng giống cái cho người nữ.'), L('No article after est + job.', 'Không có mạo từ sau est + nghề.'), L('Numbers spelled with hyphens.', 'Số viết có gạch nối.')] },
        { id: 'w02d06-s1', kind: 'speak', skill: 'speaking',
          prompt: L('Introduce yourself fully in 4–5 sentences: name, age, nationality, city, job or studies, languages.', 'Tự giới thiệu đầy đủ trong 4–5 câu: tên, tuổi, quốc tịch, thành phố, nghề nghiệp hoặc việc học, ngôn ngữ.'),
          question: 'Présentez-vous, s’il vous plaît.', reference: 'Je m’appelle Linh Nguyen. J’ai dix-neuf ans. Je suis vietnamienne et j’habite à Lyon. Je suis étudiante en informatique. Je parle vietnamien, anglais et un peu français.' },
      ],
    },
    {
      id: 'w02d06-check', type: 'consolidation', skill: 'review', minutes: { 45: 10, 60: 13 }, outcomes: ['o-w2-identity', 'o-w2-grammar', 'o-w2-numbers'],
      title: L('Week 2 check', 'Kiểm tra tuần 2'),
      steps: [
        info('w02d06-c-intro', L('Your week 2 check', 'Bài kiểm tra tuần 2'), [
          { t: 'p', text: L('Ten questions on the whole week. Aim for at least seven correct. This is a self-check for practice, not an official test.', 'Mười câu hỏi về cả tuần. Hãy cố gắng đúng ít nhất bảy câu. Đây là bài tự kiểm tra để luyện tập, không phải bài thi chính thức.') },
        ]),
        mcq('w02d06-c1', 'grammar', 'avoir', L('Which sentence means “They are 20”?', 'Câu nào nghĩa là “Họ 20 tuổi”?'), ['Ils sont vingt ans.', 'Ils ont vingt ans.', 'Ils ont vingt.'], 1, L('avoir + ans.', 'avoir + ans.')),
        text('w02d06-c2', 'vocabulary', 'numbers', L('Write 53 in letters.', 'Viết số 53 bằng chữ.'), ['cinquante-trois'], L('cinquante-trois', 'cinquante-trois')),
        text('w02d06-c3', 'vocabulary', 'numbers', L('Write 41 in letters.', 'Viết số 41 bằng chữ.'), ['quarante et un', 'quarante-et-un'], L('quarante et un (or quarante-et-un).', 'quarante et un (hoặc quarante-et-un).')),
        mcq('w02d06-c4', 'grammar', 'nationalities', L('Mei est…', 'Mei est…'), ['chinois', 'chinoise', 'Chinoise'], 1, L('Feminine, lowercase.', 'Giống cái, viết thường.')),
        mcq('w02d06-c5', 'grammar', 'countries', L('Il habite … États-Unis.', 'Il habite … États-Unis.'), ['aux', 'au', 'en'], 0, L('Plural country: aux.', 'Tên nước số nhiều: aux.')),
        mcq('w02d06-c6', 'grammar', 'professions', L('Which sentence is correct?', 'Câu nào đúng?'), ['Il est un ingénieur.', 'C’est ingénieur.', 'Il est ingénieur.'], 2, L('il est + job, no article.', 'il est + nghề, không mạo từ.')),
        text('w02d06-c7', 'grammar', 'questions-quel', L('Complete: ___ est votre adresse ?', 'Hoàn thành: ___ est votre adresse ?'), ['Quelle'], L('adresse is feminine.', 'adresse là giống cái.'), { frame: '___ est votre adresse ?' }),
        mcq('w02d06-c8', 'listening', 'numbers', L('Listen. Which number?', 'Nghe. Số nào?'), ['15', '50', '55'], 2, L('cinquante-cinq = 55.', 'cinquante-cinq = 55.'), { audio: 'cinquante-cinq' }),
        mcq('w02d06-c9', 'vocabulary', 'personal-info', L('célibataire means…', 'célibataire nghĩa là…'), ['married', 'single', 'student'], 1, L('célibataire = single.', 'célibataire = độc thân.'), { optionsVi: ['đã kết hôn', 'độc thân', 'sinh viên'] }),
        mcq('w02d06-c10', 'grammar', 'tu-vous', L('Review from week 1: how do you ask a new colleague’s job politely?', 'Ôn tuần 1: hỏi nghề của một đồng nghiệp mới một cách lịch sự thế nào?'), ['Tu fais quoi ?', 'Qu’est-ce que vous faites dans la vie ?'], 1, L('Polite: vous.', 'Lịch sự: vous.')),
      ],
    },
  ],
};

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-11-29', by: 'Claude (AI acting as French teacher) + automated QA', notes: 'Checked against the character list; no corrections needed.' };

require('./_culture')(day);
module.exports = day;
