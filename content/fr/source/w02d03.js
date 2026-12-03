// Week 2 · Day 3 — Jobs and professions (reading). AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-medecin', fr: 'médecin', pos: 'noun', gender: 'mf', article: 'le', plural: 'médecins', ipa: 'med.sɛ̃', en: 'doctor (le / la médecin)', vi: 'bác sĩ',
    ex: { fr: 'Ma mère est médecin.', en: 'My mother is a doctor.', vi: 'Mẹ tôi là bác sĩ.' },
    note: L('Same form for a woman: elle est médecin. The first e is usually silent: [medsɛ̃].', 'Dùng cùng dạng cho nữ: elle est médecin. Chữ e đầu thường không đọc: [medsɛ̃].') },
  { id: 'v-infirmier', fr: 'infirmier / infirmière', pos: 'noun', gender: 'm', article: 'l’', plural: 'infirmiers', ipa: 'ɛ̃.fiʁ.mje / ɛ̃.fiʁ.mjɛʁ', en: 'nurse', vi: 'y tá',
    ex: { fr: 'Sofia est infirmière.', en: 'Sofia is a nurse.', vi: 'Sofia là y tá.' }, note: L('-ier → -ière', '-ier → -ière') },
  { id: 'v-professeur', fr: 'professeur / professeure', pos: 'noun', gender: 'm', article: 'le', plural: 'professeurs', ipa: 'pʁɔ.fɛ.sœʁ', en: 'teacher (secondary school or university)', vi: 'giáo viên, giảng viên',
    ex: { fr: 'Il est professeur de maths.', en: 'He is a maths teacher.', vi: 'Anh ấy là giáo viên toán.' },
    note: L('Both forms sound the same. In speech, people often say prof.', 'Hai dạng đọc giống nhau. Trong khẩu ngữ, người ta thường nói prof.') },
  { id: 'v-ingenieur', fr: 'ingénieur / ingénieure', pos: 'noun', gender: 'm', article: 'l’', plural: 'ingénieurs', ipa: 'ɛ̃.ʒe.njœʁ', en: 'engineer', vi: 'kỹ sư',
    ex: { fr: 'Linh veut être ingénieure.', en: 'Linh wants to be an engineer.', vi: 'Linh muốn làm kỹ sư.' }, note: null },
  { id: 'v-serveur', fr: 'serveur / serveuse', pos: 'noun', gender: 'm', article: 'le', plural: 'serveurs', ipa: 'sɛʁ.vœʁ / sɛʁ.vøz', en: 'waiter / waitress', vi: 'người phục vụ (bàn)',
    ex: { fr: 'Karim est serveur dans un café.', en: 'Karim is a waiter in a café.', vi: 'Karim là phục vụ ở một quán cà phê.' }, note: L('-eur → -euse', '-eur → -euse') },
  { id: 'v-vendeur', fr: 'vendeur / vendeuse', pos: 'noun', gender: 'm', article: 'le', plural: 'vendeurs', ipa: 'vɑ̃.dœʁ / vɑ̃.døz', en: 'shop assistant, salesperson', vi: 'nhân viên bán hàng',
    ex: { fr: 'Chloé est vendeuse.', en: 'Chloé is a shop assistant.', vi: 'Chloé là nhân viên bán hàng.' }, note: null },
  { id: 'v-acteur', fr: 'acteur / actrice', pos: 'noun', gender: 'm', article: 'l’', plural: 'acteurs', ipa: 'ak.tœʁ / ak.tʁis', en: 'actor / actress', vi: 'diễn viên',
    ex: { fr: 'Juliette Binoche est actrice.', en: 'Juliette Binoche is an actress.', vi: 'Juliette Binoche là diễn viên.' }, note: L('-teur → -trice', '-teur → -trice') },
  { id: 'v-avocat', fr: 'avocat / avocate', pos: 'noun', gender: 'm', article: 'l’', plural: 'avocats', ipa: 'a.vɔ.ka / a.vɔ.kat', en: 'lawyer', vi: 'luật sư',
    ex: { fr: 'Mon oncle est avocat.', en: 'My uncle is a lawyer.', vi: 'Chú tôi là luật sư.' }, note: L('Careful: un avocat is also an avocado!', 'Chú ý: un avocat cũng có nghĩa là quả bơ!') },
  { id: 'v-travailler', fr: 'je travaille…', pos: 'expression', ipa: 'ʒə tʁa.vaj', en: 'I work…', vi: 'tôi làm việc…',
    ex: { fr: 'Je travaille dans un hôpital.', en: 'I work in a hospital.', vi: 'Tôi làm việc ở một bệnh viện.' }, note: L('From travailler. The -ille sounds [aj].', 'Từ travailler. -ille đọc là [aj].') },
  { id: 'v-faitesvous', fr: 'Qu’est-ce que vous faites dans la vie ?', pos: 'expression', ipa: 'kɛs kə vu fɛt dɑ̃ la vi', en: 'What do you do (for a living)?', vi: 'Ông/bà làm nghề gì?',
    ex: { fr: '— Qu’est-ce que vous faites dans la vie ? — Je suis avocate.', en: '— What do you do? — I’m a lawyer.', vi: '— Chị làm nghề gì? — Tôi là luật sư.' },
    note: L('Informal: Tu fais quoi dans la vie ?', 'Thân mật: Tu fais quoi dans la vie ?') },
];

const day = {
  ...meta(2, 3, 'a1', L('Reading: jobs and professions', 'Đọc: công việc và nghề nghiệp')),
  prerequisites: ['fr-a1-w02-d02'],
  outcomes: [
    { id: 'o-jobs', ...L('Name common jobs in their masculine and feminine forms.', 'Gọi tên các nghề thông dụng ở dạng giống đực và giống cái.') },
    { id: 'o-jobarticle', ...L('Say what someone does with il est médecin and c’est un médecin.', 'Nói nghề của ai đó với il est médecin và c’est un médecin.') },
    { id: 'o-readprofile', ...L('Read short professional profiles and find key information.', 'Đọc các hồ sơ nghề nghiệp ngắn và tìm thông tin chính.') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w02d03-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 7, 60: 9 }, outcomes: ['o-jobs'],
      title: L('New words: jobs', 'Từ mới: nghề nghiệp'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w02d03-v-match', 'vocabulary', 'professions', L('Match each job with its meaning.', 'Nối mỗi nghề với nghĩa của nó.'),
          [['médecin', L('doctor', 'bác sĩ')], ['serveuse', L('waitress', 'nữ phục vụ')], ['ingénieur', L('engineer', 'kỹ sư')],
           ['avocate', L('lawyer (woman)', 'luật sư (nữ)')], ['vendeur', L('shop assistant (man)', 'nhân viên bán hàng (nam)')], ['actrice', L('actress', 'nữ diễn viên')]],
          L('Look at the endings: -euse, -ière, -trice and -e are feminine.', 'Chú ý đuôi: -euse, -ière, -trice và -e là giống cái.')),
      ],
    },
    {
      id: 'w02d03-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 11, 60: 14 }, outcomes: ['o-jobs', 'o-jobarticle'],
      title: L('Grammar: feminine jobs; il est vs c’est', 'Ngữ pháp: nghề giống cái; il est và c’est'),
      grammarTopic: { id: 'g-professions', level: 'a1', title: L('Professions: feminine forms; il est / c’est un', 'Nghề nghiệp: dạng giống cái; il est / c’est un') },
      steps: [
        info('w02d03-g-i1', L('Feminine forms of jobs', 'Dạng giống cái của tên nghề'), [
          { t: 'objective', text: L('By the end of this lesson you can say what people do, for men and women.', 'Cuối bài, bạn có thể nói nghề của người khác, cả nam và nữ.') },
          { t: 'table', head: [L('Ending', 'Đuôi'), L('Examples', 'Ví dụ')], rows: [
            [L('add -e', 'thêm -e'), 'avocat → avocate, étudiant → étudiante, professeur → professeure'],
            [L('-ier → -ière', '-ier → -ière'), 'infirmier → infirmière, cuisinier → cuisinière'],
            [L('-eur → -euse', '-eur → -euse'), 'serveur → serveuse, vendeur → vendeuse'],
            [L('-teur → -trice', '-teur → -trice'), 'acteur → actrice, directeur → directrice'],
            [L('no change', 'không đổi'), 'médecin, journaliste, architecte, dentiste']] },
          { t: 'p', text: L('Feminine forms for jobs that used to exist only in the masculine, such as professeure, ingénieure and autrice, have been recommended by the French government since 1998 and accepted by the Académie française since 2019. You will hear both une professeure and, more traditionally, un professeur for a woman.', 'Dạng giống cái cho những nghề trước đây chỉ có dạng giống đực, như professeure, ingénieure và autrice, được chính phủ Pháp khuyến nghị từ năm 1998 và được Viện Hàn lâm Pháp chấp nhận từ năm 2019. Bạn sẽ nghe cả une professeure và, theo cách truyền thống, un professeur cho phụ nữ.') },
        ]),
        info('w02d03-g-i2', L('Il est médecin or c’est un médecin?', 'Il est médecin hay c’est un médecin?'), [
          { t: 'patterns', rows: [
            ['Il est médecin.', L('il / elle + être + job, no article', 'il / elle + être + nghề, không mạo từ'), L('He is a doctor.', 'Anh ấy là bác sĩ.')],
            ['C’est un médecin.', L('c’est + un / une + job', 'c’est + un / une + nghề'), L('He’s a doctor. / That’s a doctor.', 'Đó là một bác sĩ.')],
            ['C’est un bon médecin.', L('with an adjective, always c’est un', 'có tính từ, luôn dùng c’est un'), L('He’s a good doctor.', 'Anh ấy là một bác sĩ giỏi.')]] },
          { t: 'mistakes', rows: [
            ['Il est un médecin.', 'Il est médecin. / C’est un médecin.', L('Don’t mix: il est without article, or c’est un.', 'Đừng trộn: il est không có mạo từ, hoặc c’est un.')],
            ['Elle est serveur.', 'Elle est serveuse.', L('A woman: feminine form.', 'Người nữ: dạng giống cái.')],
            ['C’est médecin.', 'C’est un médecin.', L('After c’est, use un / une.', 'Sau c’est, dùng un / une.')]] },
        ]),
        text('w02d03-g-e1', 'grammar', 'professions', L('Feminine: Il est serveur. Elle est ___.', 'Giống cái: Il est serveur. Elle est ___.'), ['serveuse'], L('-eur → -euse.', '-eur → -euse.'), { frame: 'Elle est ___.' }),
        text('w02d03-g-e2', 'grammar', 'professions', L('Feminine: Il est infirmier. Elle est ___.', 'Giống cái: Il est infirmier. Elle est ___.'), ['infirmière'], L('-ier → -ière, with è.', '-ier → -ière, có è.'), { frame: 'Elle est ___.' }),
        text('w02d03-g-e3', 'grammar', 'professions', L('Feminine: Il est acteur. Elle est ___.', 'Giống cái: Il est acteur. Elle est ___.'), ['actrice'], L('-teur → -trice.', '-teur → -trice.'), { frame: 'Elle est ___.' }),
        mcq('w02d03-g-e4', 'grammar', 'professions', L('Which sentence is correct?', 'Câu nào đúng?'), ['Elle est une avocate.', 'Elle est avocate.', 'C’est avocate.'], 1, L('il / elle est + job, no article.', 'il / elle est + nghề, không mạo từ.')),
        mcq('w02d03-g-e5', 'grammar', 'professions', L('Which sentence is correct?', 'Câu nào đúng?'), ['C’est un médecin.', 'C’est médecin.', 'Il est un médecin.'], 0, L('c’est + un / une + job.', 'c’est + un / une + nghề.')),
        mcq('w02d03-g-e6', 'grammar', 'professions', L('Complete: C’est … très bon professeur.', 'Hoàn thành: C’est … très bon professeur.'), ['—', 'le', 'un'], 2, L('With an adjective: c’est un très bon professeur.', 'Có tính từ: c’est un très bon professeur.'), { optionsVi: ['— (không có gì)', 'le', 'un'] }),
        text('w02d03-g-e7', 'grammar', 'professions', L('Translate: “She is a doctor.” (use elle)', 'Dịch: “Cô ấy là bác sĩ.” (dùng elle)'), ['Elle est médecin.'], L('médecin has one form.', 'médecin chỉ có một dạng.')),
      ],
    },
    {
      id: 'w02d03-read', type: 'reading', skill: 'reading', minutes: { 45: 17, 60: 22 }, outcomes: ['o-readprofile', 'o-jobs'],
      title: L('Reading: professional profiles', 'Đọc: hồ sơ nghề nghiệp'),
      steps: [
        info('w02d03-r-strat', L('Reading for specific information', 'Đọc để tìm thông tin cụ thể'), [
          { t: 'p', text: L('You don’t need every word. Read the questions first, then scan the texts for names, numbers, places and job words.', 'Bạn không cần hiểu mọi từ. Đọc câu hỏi trước, rồi lướt văn bản tìm tên, số, địa điểm và từ chỉ nghề.') },
        ]),
        { id: 'w02d03-r-t1', kind: 'reading', heading: L('Profils — Réseau Pro Lyon', 'Profils — Réseau Pro Lyon'), words: 92, origin: 'original',
          paras: [
            'Camille Martin, 34 ans. Je suis française. Je suis ingénieure chez {{Air Rhône|a-air}}. Je parle français, anglais et allemand.',
            'Antoine Lefèvre, 41 ans. Je suis avocat. Je travaille dans {{un cabinet|a-cabinet}} à Lyon. Ma femme, Julie, est médecin.',
            'Nguyen Van An, 28 ans. Je suis vietnamien. Je suis {{cuisinier|a-cuisinier}} dans un restaurant français, {{près de|a-pres}} la gare. Je cherche {{un poste|a-poste}} de chef.',
            'Aïcha Benali, 25 ans. Je suis infirmière à l’{{hôpital|a-hopital}} Édouard-Herriot. Je parle français et arabe.'],
          annotations: {
            'a-air': { fr: 'chez Air Rhône', en: 'at Air Rhône (a company)', vi: 'tại Air Rhône (một công ty)', note: L('chez + company or person = at.', 'chez + công ty hoặc người = ở, tại.') },
            'a-cabinet': { fr: 'un cabinet', en: 'a (law) firm, a practice', vi: 'văn phòng (luật sư, bác sĩ)', note: null },
            'a-cuisinier': { fr: 'cuisinier / cuisinière', en: 'cook', vi: 'đầu bếp', note: null },
            'a-pres': { fr: 'près de', en: 'near', vi: 'gần', note: null },
            'a-poste': { fr: 'un poste', en: 'a job, a position', vi: 'một vị trí công việc', note: null },
            'a-hopital': { fr: 'l’hôpital', en: 'the hospital', vi: 'bệnh viện', note: L('Masculine: un hôpital.', 'Giống đực: un hôpital.') } } },
        mcq('w02d03-r-q1', 'reading', 'professions', L('What is Camille’s job?', 'Camille làm nghề gì?'), ['Lawyer', 'Engineer', 'Doctor'], 1, L('Je suis ingénieure.', 'Je suis ingénieure.'), { optionsVi: ['Luật sư', 'Kỹ sư', 'Bác sĩ'] }),
        mcq('w02d03-r-q2', 'reading', 'professions', L('Who is a doctor?', 'Ai là bác sĩ?'), ['Antoine', 'Aïcha', 'Julie, Antoine’s wife'], 2, L('Ma femme, Julie, est médecin.', 'Ma femme, Julie, est médecin.'), { optionsVi: ['Antoine', 'Aïcha', 'Julie, vợ của Antoine'] }),
        mcq('w02d03-r-q3', 'reading', 'professions', L('What is An looking for?', 'An đang tìm gì?'), ['A job as a chef', 'A restaurant near the station', 'A French teacher'], 0, L('Je cherche un poste de chef.', 'Je cherche un poste de chef.'), { optionsVi: ['Một vị trí đầu bếp trưởng', 'Một nhà hàng gần ga', 'Một giáo viên tiếng Pháp'] }),
        mcq('w02d03-r-q4', 'reading', 'languages', L('Who speaks Arabic?', 'Ai nói tiếng Ả Rập?'), ['Camille', 'An', 'Aïcha'], 2, L('Aïcha: Je parle français et arabe.', 'Aïcha: Je parle français et arabe.')),
        mcq('w02d03-r-q5', 'reading', 'age', L('Who is the oldest?', 'Ai lớn tuổi nhất?'), ['Antoine', 'Camille', 'An'], 0, L('Antoine is 41 (quarante et un ans).', 'Antoine 41 tuổi (quarante et un ans).')),
        mcq('w02d03-r-q6', 'reading', 'professions', L('Why does Aïcha write infirmière and not infirmier?', 'Tại sao Aïcha viết infirmière mà không phải infirmier?'), ['Because she is a woman', 'Because she works at a hospital', 'Because it is plural'], 0,
          L('Aïcha is a woman: feminine form -ière.', 'Aïcha là nữ: dạng giống cái -ière.'), { optionsVi: ['Vì cô ấy là nữ', 'Vì cô ấy làm ở bệnh viện', 'Vì đó là số nhiều'] }),
        { id: 'w02d03-r-t2', kind: 'reading', heading: L('Petite annonce', 'Petite annonce'), words: 33, origin: 'original',
          paras: [
            'Café du Parc {{cherche|a-cherche}} serveur ou serveuse.',
            'Vous avez 18 ans ou plus ? Vous parlez français et anglais ?',
            '{{Contactez|a-contact}} Mme Roux au 04 78 12 34 56.'],
          annotations: {
            'a-cherche': { fr: 'chercher', en: 'to look for', vi: 'tìm', note: null },
            'a-contact': { fr: 'contactez', en: 'contact (polite instruction)', vi: 'hãy liên hệ', note: null } } },
        mcq('w02d03-r-q7', 'reading', 'professions', L('What kind of job is this?', 'Đây là công việc gì?'), ['Waiter or waitress', 'Shop assistant', 'Cook'], 0, L('serveur ou serveuse', 'serveur ou serveuse'), { optionsVi: ['Phục vụ bàn', 'Nhân viên bán hàng', 'Đầu bếp'] }),
        mcq('w02d03-r-q8', 'reading', 'age', L('What age do you need to be?', 'Cần bao nhiêu tuổi?'), ['16 or older', '18 or older', '20 or older'], 1, L('18 ans ou plus.', '18 ans ou plus.'), { optionsVi: ['16 tuổi trở lên', '18 tuổi trở lên', '20 tuổi trở lên'] }),
      ],
    },
    {
      id: 'w02d03-produce', type: 'production', skill: 'writing', minutes: { 45: 5, 60: 8 }, outcomes: ['o-jobs', 'o-jobarticle'],
      title: L('Writing and speaking: your profile', 'Viết và nói: hồ sơ của bạn'),
      steps: [
        { id: 'w02d03-w1', kind: 'write', skill: 'writing',
          prompt: L('Write a profile like the ones you read: name, age, nationality, job or studies, languages.', 'Viết một hồ sơ giống những hồ sơ bạn vừa đọc: tên, tuổi, quốc tịch, nghề nghiệp hoặc việc học, ngôn ngữ.'),
          model: 'Linh Nguyen, 19 ans. Je suis vietnamienne. Je suis étudiante à Lyon. Je parle vietnamien, anglais et un peu français.',
          hints: [
            { re: '\\b(ans)\\b', label: L('Age found.', 'Đã có tuổi.'), miss: L('Give your age: … ans.', 'Nêu tuổi: … ans.') },
            { re: 'je suis [a-zéèê]+(ien|ienne|ais|aise|ain|aine|ois|oise|ol|ole|e)\\b', label: L('Nationality or job with je suis.', 'Đã có quốc tịch hoặc nghề với je suis.'), miss: L('Use je suis for your nationality and job.', 'Dùng je suis cho quốc tịch và nghề.') },
            { re: '\\bparle', label: L('Languages found.', 'Đã có ngôn ngữ.'), miss: L('Add the languages you speak: je parle…', 'Thêm những thứ tiếng bạn nói: je parle…') }],
          checklist: [L('No article after je suis + job.', 'Không có mạo từ sau je suis + nghề.'), L('Feminine forms if I am a woman.', 'Dạng giống cái nếu tôi là nữ.'), L('Lowercase nationality and languages.', 'Quốc tịch và ngôn ngữ viết thường.')] },
        { id: 'w02d03-s1', kind: 'speak', skill: 'speaking', optional45: true,
          prompt: L('Answer the question about your job or studies.', 'Trả lời câu hỏi về công việc hoặc việc học của bạn.'), question: 'Qu’est-ce que vous faites dans la vie ?', reference: 'Je suis étudiante. Et vous ?' },
      ],
    },
    {
      id: 'w02d03-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 5, 60: 7 }, outcomes: ['o-jobs', 'o-jobarticle'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        mcq('w02d03-c1', 'vocabulary', 'professions', L('Un avocat can also mean…', 'Un avocat còn có nghĩa là…'), ['an avocado', 'a lawyer’s office', 'a teacher'], 0, L('un avocat = a lawyer, or an avocado.', 'un avocat = luật sư, hoặc quả bơ.'), { optionsVi: ['quả bơ', 'văn phòng luật sư', 'giáo viên'] }),
        text('w02d03-c2', 'grammar', 'professions', L('Translate: “He is a waiter.” (use il)', 'Dịch: “Anh ấy là phục vụ.” (dùng il)'), ['Il est serveur.'], L('Il est serveur. — no article.', 'Il est serveur. — không có mạo từ.')),
        mcq('w02d03-c3', 'grammar', 'countries', L('Review from day 2: Aïcha habite … France.', 'Ôn ngày 2: Aïcha habite … France.'), ['au', 'en', 'à'], 1, L('en France.', 'en France.')),
      ],
    },
  ],
};

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-11-29', by: 'Claude (AI acting as French teacher) + automated QA', notes: 'Made the history of feminine job titles precise (government 1998, Académie française 2019).' };

require('./_culture')(day);
module.exports = day;
