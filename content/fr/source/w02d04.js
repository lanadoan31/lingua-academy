// Week 2 · Day 4 — Numbers 20–69 and writing a personal profile. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-vingt', fr: 'vingt', pos: 'number', ipa: 'vɛ̃', en: 'twenty', vi: 'hai mươi',
    ex: { fr: 'J’ai vingt-trois ans.', en: 'I am twenty-three.', vi: 'Tôi hai mươi ba tuổi.' },
    note: L('Alone: [vɛ̃]. In 21–29 the t is pronounced: vingt-deux [vɛ̃t.dø].', 'Đứng một mình: [vɛ̃]. Từ 21 đến 29 chữ t được đọc: vingt-deux [vɛ̃t.dø].') },
  { id: 'v-trente', fr: 'trente', pos: 'number', ipa: 'tʁɑ̃t', en: 'thirty', vi: 'ba mươi',
    ex: { fr: 'Il a trente et un ans.', en: 'He is thirty-one.', vi: 'Anh ấy ba mươi mốt tuổi.' }, note: null },
  { id: 'v-quarante', fr: 'quarante', pos: 'number', ipa: 'ka.ʁɑ̃t', en: 'forty', vi: 'bốn mươi',
    ex: { fr: 'Ma mère a quarante-cinq ans.', en: 'My mother is forty-five.', vi: 'Mẹ tôi bốn mươi lăm tuổi.' }, note: null },
  { id: 'v-cinquante', fr: 'cinquante', pos: 'number', ipa: 'sɛ̃.kɑ̃t', en: 'fifty', vi: 'năm mươi',
    ex: { fr: 'Cinquante-deux étudiants', en: 'Fifty-two students', vi: 'Năm mươi hai sinh viên' }, note: null },
  { id: 'v-soixante', fr: 'soixante', pos: 'number', ipa: 'swa.sɑ̃t', en: 'sixty', vi: 'sáu mươi',
    ex: { fr: 'Mon père a soixante ans.', en: 'My father is sixty.', vi: 'Bố tôi sáu mươi tuổi.' }, note: L('The x sounds [s]: [swasɑ̃t].', 'Chữ x đọc là [s]: [swasɑ̃t].') },
  { id: 'v-numero', fr: 'numéro', pos: 'noun', gender: 'm', article: 'le', plural: 'numéros', ipa: 'ny.me.ʁo', en: 'number (of a phone, house, room)', vi: 'số (điện thoại, nhà, phòng)',
    ex: { fr: 'Mon numéro de téléphone, c’est le 06 21 43 15 60.', en: 'My phone number is 06 21 43 15 60.', vi: 'Số điện thoại của tôi là 06 21 43 15 60.' },
    note: L('For quantity, French uses nombre; numéro is a number that identifies something.', 'Để chỉ số lượng, tiếng Pháp dùng nombre; numéro là con số để nhận diện.') },
  { id: 'v-adresse', fr: 'adresse', pos: 'noun', gender: 'f', article: 'l’', plural: 'adresses', ipa: 'a.dʁɛs', en: 'address', vi: 'địa chỉ',
    ex: { fr: 'Quelle est votre adresse e-mail ?', en: 'What is your email address?', vi: 'Địa chỉ email của ông/bà là gì?' }, note: L('One d in French (English has two).', 'Tiếng Pháp chỉ có một chữ d (tiếng Anh có hai).') },
  { id: 'v-formulaire', fr: 'formulaire', pos: 'noun', gender: 'm', article: 'le', plural: 'formulaires', ipa: 'fɔʁ.my.lɛʁ', en: 'form (to fill in)', vi: 'mẫu đơn, biểu mẫu',
    ex: { fr: 'Remplissez le formulaire, s’il vous plaît.', en: 'Please fill in the form.', vi: 'Xin vui lòng điền vào mẫu đơn.' }, note: L('Masculine, even though it ends in -e.', 'Giống đực, dù kết thúc bằng -e.') },
  { id: 'v-marie', fr: 'marié / mariée', pos: 'adjective', ipa: 'ma.ʁje', en: 'married', vi: 'đã kết hôn',
    ex: { fr: 'Elle est mariée et elle a deux enfants.', en: 'She is married and has two children.', vi: 'Cô ấy đã kết hôn và có hai con.' }, note: null },
  { id: 'v-celibataire', fr: 'célibataire', pos: 'adjective', ipa: 'se.li.ba.tɛʁ', en: 'single (not married)', vi: 'độc thân',
    ex: { fr: 'Je suis célibataire.', en: 'I am single.', vi: 'Tôi độc thân.' }, note: L('Same form for men and women.', 'Cùng một dạng cho nam và nữ.') },
];

const day = {
  ...meta(2, 4, 'a1', L('Numbers to 69 and writing a profile', 'Số đến 69 và viết hồ sơ cá nhân')),
  prerequisites: ['fr-a1-w02-d03'],
  outcomes: [
    { id: 'o-num69', ...L('Say, write and understand numbers from 20 to 69.', 'Nói, viết và hiểu các số từ 20 đến 69.') },
    { id: 'o-form', ...L('Fill in a simple form with personal information.', 'Điền một biểu mẫu đơn giản với thông tin cá nhân.') },
    { id: 'o-profile', ...L('Write a short personal profile of about 40 words.', 'Viết một hồ sơ cá nhân ngắn khoảng 40 từ.') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w02d04-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 6, 60: 8 }, outcomes: ['o-num69', 'o-form'],
      title: L('New words: tens and personal details', 'Từ mới: hàng chục và thông tin cá nhân'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w02d04-v-match', 'vocabulary', 'numbers', L('Match each number with its value.', 'Nối mỗi số với giá trị của nó.'),
          [['vingt', L('20', '20')], ['trente', L('30', '30')], ['quarante', L('40', '40')], ['cinquante', L('50', '50')], ['soixante', L('60', '60')], ['seize', L('16', '16')]],
          L('Note quarante (40) and quatorze (14): both start with quat-.', 'Chú ý quarante (40) và quatorze (14): cả hai đều bắt đầu bằng quat-.')),
        mcq('w02d04-v-e1', 'vocabulary', 'personal-info', L('On a form, Situation familiale : célibataire means…', 'Trên biểu mẫu, Situation familiale : célibataire nghĩa là…'), ['married', 'single', 'divorced'], 1,
          L('célibataire = single.', 'célibataire = độc thân.'), { optionsVi: ['đã kết hôn', 'độc thân', 'đã ly hôn'] }),
      ],
    },
    {
      id: 'w02d04-numbers', type: 'grammar', skill: 'grammar', minutes: { 45: 12, 60: 15 }, outcomes: ['o-num69'],
      title: L('Numbers from 20 to 69', 'Số từ 20 đến 69'),
      grammarTopic: { id: 'g-numbers-69', level: 'a1', title: L('Numbers 20–69: structure and spelling', 'Số 20–69: cấu tạo và chính tả') },
      steps: [
        info('w02d04-n-i1', L('Building numbers from 20 to 69', 'Cấu tạo số từ 20 đến 69'), [
          { t: 'objective', text: L('By the end of this lesson you can give any age or phone number up to 69.', 'Cuối bài, bạn có thể nói bất kỳ tuổi hay số điện thoại nào đến 69.') },
          { t: 'p', text: L('The tens are vingt, trente, quarante, cinquante, soixante. Add the units with a hyphen: vingt-deux, trente-cinq, quarante-huit.', 'Các số hàng chục là vingt, trente, quarante, cinquante, soixante. Thêm hàng đơn vị bằng dấu gạch nối: vingt-deux, trente-cinq, quarante-huit.') },
          { t: 'table', head: [L('Number', 'Số'), L('French', 'Tiếng Pháp')], rows: [
            [L('21, 31, 41, 51, 61', '21, 31, 41, 51, 61'), 'vingt et un, trente et un, quarante et un, cinquante et un, soixante et un'],
            [L('22, 33, 44', '22, 33, 44'), 'vingt-deux, trente-trois, quarante-quatre'],
            [L('57, 68, 69', '57, 68, 69'), 'cinquante-sept, soixante-huit, soixante-neuf']] },
          { t: 'tip', text: L('Numbers ending in 1 use et and no hyphen: vingt et un. The 1990 spelling reform also allows hyphens everywhere (vingt-et-un); both are correct, and this course accepts both.', 'Số tận cùng bằng 1 dùng et và không có gạch nối: vingt et un. Cải cách chính tả năm 1990 cũng cho phép gạch nối ở mọi nơi (vingt-et-un); cả hai đều đúng, và khóa học chấp nhận cả hai.') },
          { t: 'p', text: L('Pronunciation: vingt alone is [vɛ̃], but in 21–29 you hear the t: vingt-deux [vɛ̃tdø], vingt et un [vɛ̃teɛ̃].', 'Phát âm: vingt đứng một mình đọc [vɛ̃], nhưng từ 21 đến 29 bạn nghe thấy chữ t: vingt-deux [vɛ̃tdø], vingt et un [vɛ̃teɛ̃].') },
          { t: 'say', items: [['vingt', 'vɛ̃'], ['vingt et un', 'vɛ̃.t‿e.ɛ̃'], ['vingt-deux', 'vɛ̃t.dø'], ['trente-trois', 'tʁɑ̃t.tʁwa'], ['quarante-quatre', 'ka.ʁɑ̃t.katʁ'], ['soixante-six', 'swa.sɑ̃t.sis']] },
        ]),
        info('w02d04-n-i2', L('Phone numbers', 'Số điện thoại'), [
          { t: 'p', text: L('French phone numbers have ten digits, said in pairs: 06 21 43 15 60 → zéro six, vingt et un, quarante-trois, quinze, soixante.', 'Số điện thoại Pháp có mười chữ số, đọc theo từng cặp: 06 21 43 15 60 → zéro six, vingt et un, quarante-trois, quinze, soixante.') },
          { t: 'tip', text: L('Mobile numbers start with 06 or 07. You will learn 70 to 99 in week 6.', 'Số di động bắt đầu bằng 06 hoặc 07. Bạn sẽ học các số từ 70 đến 99 ở tuần 6.') },
        ]),
        text('w02d04-n-e1', 'vocabulary', 'numbers', L('Write 25 in letters.', 'Viết số 25 bằng chữ.'), ['vingt-cinq'], L('vingt-cinq', 'vingt-cinq')),
        text('w02d04-n-e2', 'vocabulary', 'numbers', L('Write 31 in letters.', 'Viết số 31 bằng chữ.'), ['trente et un', 'trente-et-un'], L('trente et un (or trente-et-un since 1990).', 'trente et un (hoặc trente-et-un từ năm 1990).')),
        text('w02d04-n-e3', 'vocabulary', 'numbers', L('Write 47 in letters.', 'Viết số 47 bằng chữ.'), ['quarante-sept'], L('quarante-sept', 'quarante-sept')),
        text('w02d04-n-e4', 'vocabulary', 'numbers', L('Write 66 in letters.', 'Viết số 66 bằng chữ.'), ['soixante-six'], L('soixante-six', 'soixante-six')),
        mcq('w02d04-n-e5', 'vocabulary', 'numbers', L('cinquante-huit = ?', 'cinquante-huit = ?'), ['48', '58', '68'], 1, L('cinquante = 50, huit = 8.', 'cinquante = 50, huit = 8.')),
        mcq('w02d04-n-e6', 'vocabulary', 'numbers', L('Which is spelled correctly?', 'Cách viết nào đúng?'), ['vingt-et-un and vingt et un are both correct', 'only vingt-un', 'only vint et un'], 0,
          L('Traditional vingt et un and reformed vingt-et-un are both accepted.', 'Cách truyền thống vingt et un và cách cải cách vingt-et-un đều được chấp nhận.'), { optionsVi: ['vingt-et-un và vingt et un đều đúng', 'chỉ vingt-un', 'chỉ vint et un'] }),
        mcq('w02d04-n-p1', 'pronunciation', 'numbers', L('In vingt-quatre, is the t of vingt pronounced?', 'Trong vingt-quatre, chữ t của vingt có được đọc không?'), ['Yes', 'No'], 0, L('Yes: from 21 to 29 the t is heard: [vɛ̃tkatʁ].', 'Có: từ 21 đến 29 nghe thấy chữ t: [vɛ̃tkatʁ].'), { optionsVi: ['Có', 'Không'] }),
      ],
    },
    {
      id: 'w02d04-listen', type: 'listening', skill: 'listening', minutes: { 45: 7, 60: 9 }, outcomes: ['o-num69'],
      title: L('Listening: numbers in context', 'Nghe: số trong ngữ cảnh'),
      steps: [
        mcq('w02d04-l1', 'listening', 'numbers', L('Listen. Which number do you hear?', 'Nghe. Bạn nghe thấy số nào?'), ['34', '44', '24'], 1, L('quarante-quatre = 44.', 'quarante-quatre = 44.'), { audio: 'quarante-quatre' }),
        mcq('w02d04-l2', 'listening', 'numbers', L('Listen. Which number do you hear?', 'Nghe. Bạn nghe thấy số nào?'), ['16', '60', '66'], 1, L('soixante = 60. seize = 16.', 'soixante = 60. seize = 16.'), { audio: 'soixante' }),
        mcq('w02d04-l3', 'listening', 'numbers', L('Listen. Which number do you hear?', 'Nghe. Bạn nghe thấy số nào?'), ['13', '30', '33'], 2, L('trente-trois = 33.', 'trente-trois = 33.'), { audio: 'trente-trois' }),
        mcq('w02d04-l4', 'listening', 'age', L('Listen. How old is he?', 'Nghe. Anh ấy bao nhiêu tuổi?'), ['51', '41', '61'], 0, L('Il a cinquante et un ans — 51.', 'Il a cinquante et un ans — 51.'), { audio: 'Il a cinquante et un ans.' }),
        text('w02d04-l5', 'listening', 'numbers', L('Listen and write the phone number in digits, in pairs (for example 06 12 …).', 'Nghe và viết số điện thoại bằng chữ số, theo từng cặp (ví dụ 06 12 …).'), ['06 21 43 15 60', '0621431560'],
          L('zéro six, vingt et un, quarante-trois, quinze, soixante.', 'zéro six, vingt et un, quarante-trois, quinze, soixante.'), { audio: 'zéro six, vingt et un, quarante-trois, quinze, soixante' }),
        text('w02d04-l6', 'listening', 'numbers', L('Listen and write the phone number in digits, in pairs.', 'Nghe và viết số điện thoại bằng chữ số, theo từng cặp.'), ['07 33 52 19 48', '0733521948'],
          L('zéro sept, trente-trois, cinquante-deux, dix-neuf, quarante-huit.', 'zéro sept, trente-trois, cinquante-deux, dix-neuf, quarante-huit.'), { audio: 'zéro sept, trente-trois, cinquante-deux, dix-neuf, quarante-huit' }),
      ],
    },
    {
      id: 'w02d04-read', type: 'reading', skill: 'reading', minutes: { 45: 4, 60: 6 }, outcomes: ['o-form'],
      title: L('Reading: a completed form', 'Đọc: một biểu mẫu đã điền'),
      steps: [
        { id: 'w02d04-r-text', kind: 'reading', heading: L('Inscription — Médiathèque de Nantes', 'Inscription — Médiathèque de Nantes'), words: 40, origin: 'original',
          paras: [
            'Nom : PHAM. Prénom : Tuan. Âge : 29 ans.',
            'Nationalité : vietnamienne. {{Profession|a-prof}} : ingénieur.',
            'Situation familiale : marié. Adresse : 12, rue de la République, 44000 Nantes.',
            'Téléphone : 06 45 21 38 60. {{Courriel|a-courriel}} : tuan.pham@exemple.fr'],
          annotations: {
            'a-prof': { fr: 'la profession', en: 'occupation, job', vi: 'nghề nghiệp', note: null },
            'a-courriel': { fr: 'le courriel', en: 'email (official French word)', vi: 'thư điện tử (từ tiếng Pháp chính thức)', note: L('In everyday speech: l’e-mail or le mail.', 'Trong khẩu ngữ: l’e-mail hoặc le mail.') } } },
        mcq('w02d04-r-q1', 'reading', 'personal-info', L('Why is the nationality vietnamienne, with -ienne, when Tuan is a man?', 'Tại sao quốc tịch là vietnamienne, có -ienne, dù Tuan là nam?'),
          ['It agrees with la nationalité, a feminine noun', 'It’s a mistake', 'Because Tuan is married'], 0,
          L('Nationalité : vietnamienne — the adjective agrees with nationalité (feminine). In a sentence, Tuan would say: je suis vietnamien.', 'Nationalité : vietnamienne — tính từ hòa hợp với nationalité (giống cái). Trong câu, Tuan sẽ nói: je suis vietnamien.'),
          { optionsVi: ['Nó hòa hợp với la nationalité, một danh từ giống cái', 'Đó là lỗi', 'Vì Tuan đã kết hôn'] }),
        mcq('w02d04-r-q2', 'reading', 'personal-info', L('Is Tuan married?', 'Tuan đã kết hôn chưa?'), ['Yes', 'No', 'We don’t know'], 0, L('Situation familiale : marié.', 'Situation familiale : marié.'), { optionsVi: ['Rồi', 'Chưa', 'Không biết'] }),
        mcq('w02d04-r-q3', 'reading', 'numbers', L('How old is Tuan?', 'Tuan bao nhiêu tuổi?'), ['vingt-neuf ans', 'trente-neuf ans', 'dix-neuf ans'], 0, L('Âge : 29 ans = vingt-neuf ans.', 'Âge : 29 ans = vingt-neuf ans.')),
      ],
    },
    {
      id: 'w02d04-write', type: 'production', skill: 'writing', minutes: { 45: 12, 60: 15 }, outcomes: ['o-form', 'o-profile'],
      title: L('Writing: a form and a personal profile', 'Viết: biểu mẫu và hồ sơ cá nhân'),
      steps: [
        text('w02d04-w-f1', 'vocabulary', 'personal-info', L('Form practice: write the French form label for “first name”.', 'Luyện điền biểu mẫu: viết nhãn tiếng Pháp cho “tên”.'), ['Prénom'], L('Prénom = first name; Nom = surname.', 'Prénom = tên; Nom = họ.')),
        text('w02d04-w-f2', 'vocabulary', 'personal-info', L('Form practice: a man from Vietnam writes Nationalité : ___ (the label is feminine).', 'Luyện điền biểu mẫu: một người đàn ông Việt Nam viết Nationalité : ___ (nhãn là giống cái).'), ['vietnamienne'],
          L('After the label la nationalité, forms use the feminine: vietnamienne.', 'Sau nhãn la nationalité, biểu mẫu dùng dạng giống cái: vietnamienne.'), { frame: 'Nationalité : ___' }),
        info('w02d04-w-plan', L('Plan your profile', 'Lên ý cho hồ sơ'), [
          { t: 'p', text: L('Now write full sentences. Use this order: name and age; nationality and city; job or studies; family situation; languages.', 'Giờ hãy viết câu hoàn chỉnh. Dùng thứ tự này: tên và tuổi; quốc tịch và thành phố; nghề nghiệp hoặc việc học; tình trạng gia đình; ngôn ngữ.') },
          { t: 'examples', rows: [
            ['Je m’appelle Tuan et j’ai vingt-neuf ans.', L('name + age', 'tên + tuổi')],
            ['Je suis vietnamien et j’habite à Nantes.', L('nationality + city', 'quốc tịch + thành phố')],
            ['Je suis ingénieur. Je suis marié.', L('job + family', 'nghề + gia đình')],
            ['Je parle vietnamien, anglais et un peu français.', L('languages', 'ngôn ngữ')]] },
        ]),
        { id: 'w02d04-w1', kind: 'write', skill: 'writing',
          prompt: L('Write your profile for a language-exchange website (about 40 words). Use the plan.', 'Viết hồ sơ của bạn cho một trang web trao đổi ngôn ngữ (khoảng 40 từ). Dùng dàn ý ở trên.'),
          model: 'Bonjour ! Je m’appelle Linh et j’ai dix-neuf ans. Je suis vietnamienne et j’habite à Lyon. Je suis étudiante. Je suis célibataire. Je parle vietnamien, anglais et un peu français. À bientôt !',
          hints: [
            { re: "(je m['’]appelle|moi, c['’]est)", label: L('Name found.', 'Đã có tên.'), miss: L('Start with your name.', 'Bắt đầu bằng tên của bạn.') },
            { re: "j['’]ai [a-zé0-9 -]+ ans", label: L('Age with avoir.', 'Đã có tuổi với avoir.'), miss: L('Give your age: j’ai … ans.', 'Nêu tuổi: j’ai … ans.') },
            { re: "(j['’]habite|je suis de|je suis d['’])", label: L('City or origin found.', 'Đã có thành phố hoặc quê.'), miss: L('Say where you live: j’habite à…', 'Nói nơi bạn sống: j’habite à…') },
            { re: '\\bparle', label: L('Languages found.', 'Đã có ngôn ngữ.'), miss: L('Add your languages: je parle…', 'Thêm ngôn ngữ: je parle…') },
            { re: '(étudiant|étudiante|marié|mariée|célibataire|[a-z]+(eur|euse|ier|ière|teur|trice|ien|ienne|ais|aise))', label: L('Job, studies or nationality found.', 'Đã có nghề, việc học hoặc quốc tịch.'), miss: L('Add your job or studies.', 'Thêm nghề hoặc việc học.') }],
          checklist: [L('Age with avoir and ans.', 'Tuổi với avoir và ans.'), L('No article after je suis + job.', 'Không có mạo từ sau je suis + nghề.'), L('Feminine forms if I am a woman (étudiante, vietnamienne, mariée).', 'Dạng giống cái nếu tôi là nữ (étudiante, vietnamienne, mariée).'), L('Numbers in letters are spelled correctly, with hyphens.', 'Số viết bằng chữ đúng chính tả, có gạch nối.')] },
      ],
    },
    {
      id: 'w02d04-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 4, 60: 7 }, outcomes: ['o-num69'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        text('w02d04-c1', 'vocabulary', 'numbers', L('What is 30 + 12? Write it in letters.', '30 + 12 bằng bao nhiêu? Viết bằng chữ.'), ['quarante-deux'], L('42 = quarante-deux.', '42 = quarante-deux.')),
        mcq('w02d04-c2', 'grammar', 'professions', L('Review from day 3: Elle est … (a waitress).', 'Ôn ngày 3: Elle est … (nữ phục vụ).'), ['serveur', 'une serveuse', 'serveuse'], 2, L('Feminine, no article: serveuse.', 'Giống cái, không mạo từ: serveuse.')),
        mcq('w02d04-c3', 'grammar', 'nationalities', L('Review from day 2: Il est …', 'Ôn ngày 2: Il est …'), ['américaine', 'américain', 'Américain'], 1, L('Masculine, lowercase: américain.', 'Giống đực, viết thường: américain.')),
      ],
    },
  ],
};

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-11-29', by: 'Claude (AI acting as French teacher) + automated QA', notes: 'Form exercises counted as vocabulary, not unscored writing; continuity: Tuan lives in Nantes.' };

require('./_culture')(day);
module.exports = day;
