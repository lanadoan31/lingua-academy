// Week 6 · Day 4 — Numbers to 1000; my day with times; writing a daily routine. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-commencer', fr: 'commencer', pos: 'verb', ipa: 'kɔ.mɑ̃.se', en: 'to start, to begin', vi: 'bắt đầu',
    ex: { fr: 'Le cours commence à dix-huit heures.', en: 'The class starts at 6 p.m.', vi: 'Lớp học bắt đầu lúc 18 giờ.' },
    conj: L('je commence, tu commences, il commence, nous commençons, vous commencez, ils commencent', 'je commence, tu commences, il commence, nous commençons, vous commencez, ils commencent'),
    note: L('nous commençons: ç keeps the soft [s] sound before o.', 'nous commençons: ç giữ âm [s] mềm trước o.') },
  { id: 'v-terminer', fr: 'terminer', pos: 'verb', ipa: 'tɛʁ.mi.ne', en: 'to finish, to end', vi: 'kết thúc, xong',
    ex: { fr: 'Je termine à dix-sept heures.', en: 'I finish at 5 p.m.', vi: 'Tôi xong việc lúc 17 giờ.' }, note: null },
  { id: 'v-dejeuner', fr: 'déjeuner', pos: 'verb', ipa: 'de.ʒœ.ne', en: 'to have lunch', vi: 'ăn trưa',
    ex: { fr: 'Nous déjeunons à midi.', en: 'We have lunch at noon.', vi: 'Chúng tôi ăn trưa lúc mười hai giờ.' },
    note: L('Also a noun: le déjeuner (lunch). Breakfast is le petit-déjeuner.', 'Cũng là danh từ: le déjeuner (bữa trưa). Bữa sáng là le petit-déjeuner.') },
  { id: 'v-diner', fr: 'dîner', pos: 'verb', ipa: 'di.ne', en: 'to have dinner', vi: 'ăn tối',
    ex: { fr: 'En France, on dîne vers vingt heures.', en: 'In France, people have dinner around 8 p.m.', vi: 'Ở Pháp, người ta ăn tối khoảng 20 giờ.' },
    note: L('Also a noun: le dîner (dinner).', 'Cũng là danh từ: le dîner (bữa tối).') },
  { id: 'v-rentrer', fr: 'rentrer', pos: 'verb', ipa: 'ʁɑ̃.tʁe', en: 'to go back home, to come home', vi: 'về nhà, trở về',
    ex: { fr: 'Je rentre à la maison à six heures.', en: 'I get home at six.', vi: 'Tôi về nhà lúc sáu giờ.' }, note: null },
  { id: 'v-arriver', fr: 'arriver', pos: 'verb', ipa: 'a.ʁi.ve', en: 'to arrive', vi: 'đến, tới',
    ex: { fr: 'Linh arrive au bureau à huit heures et demie.', en: 'Linh arrives at the office at half past eight.', vi: 'Linh đến văn phòng lúc tám giờ rưỡi.' }, note: null },
  { id: 'v-cent', fr: 'cent', pos: 'number', ipa: 'sɑ̃', en: 'a hundred', vi: 'một trăm',
    ex: { fr: 'Le vélo coûte deux cents euros.', en: 'The bike costs two hundred euros.', vi: 'Chiếc xe đạp giá hai trăm euro.' },
    note: L('deux cents takes -s, but not when a number follows: deux cent cinquante.', 'deux cents có -s, nhưng không có -s khi có số đi sau: deux cent cinquante.') },
  { id: 'v-mille', fr: 'mille', pos: 'number', ipa: 'mil', en: 'a thousand', vi: 'một nghìn',
    ex: { fr: 'Le loyer est de mille euros par mois.', en: 'The rent is a thousand euros a month.', vi: 'Tiền thuê nhà là một nghìn euro một tháng.' },
    note: L('Never un mille, never -s: mille, deux mille.', 'Không bao giờ nói un mille, không bao giờ thêm -s: mille, deux mille.') },
];

const day = {
  ...meta(6, 4, 'a1', L('My day: numbers to 1000 and a daily routine', 'Một ngày của tôi: số đến 1000 và sinh hoạt hằng ngày')),
  prerequisites: ['fr-a1-w06-d03'],
  outcomes: [
    { id: 'o-num1000', ...L('Say and write numbers up to 1000, for prices and years.', 'Nói và viết các số đến 1000, cho giá tiền và năm.') },
    { id: 'o-routine-times', ...L('Say when you do things: à huit heures, de 9 h à 17 h.', 'Nói khi nào bạn làm việc gì: à huit heures, de 9 h à 17 h.') },
    { id: 'o-routine-text', ...L('Write a short description of your day.', 'Viết một đoạn ngắn miêu tả một ngày của bạn.') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w06d04-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 6, 60: 8 }, outcomes: ['o-routine-times'],
      title: L('New words: a day’s actions', 'Từ mới: các việc trong ngày'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w06d04-v-match', 'vocabulary', 'routine', L('Match each verb with its meaning.', 'Nối mỗi động từ với nghĩa của nó.'),
          [['commencer', L('to start', 'bắt đầu')], ['terminer', L('to finish', 'kết thúc')], ['déjeuner', L('to have lunch', 'ăn trưa')],
           ['dîner', L('to have dinner', 'ăn tối')], ['rentrer', L('to go home', 'về nhà')], ['arriver', L('to arrive', 'đến')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w06d04-v-e1', 'vocabulary', 'routine', L('In France, dinner is often around…', 'Ở Pháp, bữa tối thường vào khoảng…'), ['17 h', '20 h', '23 h'], 1, L('On dîne souvent vers vingt heures.', 'Người Pháp thường ăn tối khoảng 20 giờ.')),
      ],
    },
    {
      id: 'w06d04-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 12, 60: 15 }, outcomes: ['o-num1000', 'o-routine-times'],
      title: L('Grammar: hundreds, and times in sentences', 'Ngữ pháp: hàng trăm, và giờ trong câu'),
      grammarTopic: { id: 'g-numbers-1000', level: 'a1', title: L('Numbers 100–1000; à + time, de… à…', 'Số từ 100 đến 1000; à + giờ, de… à…') },
      steps: [
        info('w06d04-g-i1', L('cent and mille', 'cent và mille'), [
          { t: 'objective', text: L('By the end of this lesson you can read prices and describe your day hour by hour.', 'Cuối bài, bạn có thể đọc giá tiền và miêu tả một ngày của mình theo từng giờ.') },
          { t: 'table', head: [L('Number', 'Số'), L('French', 'Tiếng Pháp')], rows: [
            ['100', 'cent'], ['101', 'cent un'], ['150', 'cent cinquante'], ['200', 'deux cents'], ['250', 'deux cent cinquante'],
            ['380', 'trois cent quatre-vingts'], ['999', 'neuf cent quatre-vingt-dix-neuf'], ['1000', 'mille'], ['2026', 'deux mille vingt-six']] },
          { t: 'tip', text: L('Say cent, not “un cent”; mille, not “un mille”. cents takes -s only when it ends the number (deux cents); mille never does.', 'Nói cent, không nói “un cent”; mille, không nói “un mille”. cents chỉ có -s khi đứng cuối số (deux cents); mille không bao giờ có -s.') },
        ]),
        info('w06d04-g-i2', L('When? à + time, de… à…', 'Khi nào? à + giờ, de… à…'), [
          { t: 'examples', rows: [
            ['Je commence à neuf heures.', L('I start at nine.', 'Tôi bắt đầu lúc chín giờ.')],
            ['Je travaille de 9 h à 17 h.', L('I work from 9 to 5.', 'Tôi làm việc từ 9 giờ đến 17 giờ.')],
            ['Nous déjeunons vers midi.', L('We have lunch around noon.', 'Chúng tôi ăn trưa khoảng mười hai giờ.')],
            ['Nous commençons à huit heures.', L('We start at eight.', 'Chúng tôi bắt đầu lúc tám giờ.')]] },
          { t: 'p', text: L('à = at (an exact time); vers = around; de… à… = from… to…. commencer keeps the [s] sound with ç before o: nous commençons, like nous mangeons keeps the e.', 'à = lúc (giờ chính xác); vers = khoảng; de… à… = từ… đến…. commencer giữ âm [s] bằng ç trước o: nous commençons, giống như nous mangeons giữ chữ e.') },
          { t: 'mistakes', rows: [
            ['deux cent euros', 'deux cents euros', L('Nothing follows cent here: -s.', 'Không có số nào sau cent: thêm -s.')],
            ['deux cents cinquante', 'deux cent cinquante', L('A number follows: no -s.', 'Có số đi sau: không thêm -s.')],
            ['deux milles', 'deux mille', L('mille never takes -s.', 'mille không bao giờ thêm -s.')],
            ['nous commencons', 'nous commençons', L('ç before o.', 'ç trước o.')]] },
        ]),
        text('w06d04-g-e1', 'vocabulary', 'numbers', L('Write 200 in letters.', 'Viết số 200 bằng chữ.'), ['deux cents'], L('deux cents — with -s.', 'deux cents — có -s.')),
        text('w06d04-g-e2', 'vocabulary', 'numbers', L('Write 350 in letters.', 'Viết số 350 bằng chữ.'), ['trois cent cinquante', 'trois-cent-cinquante'], L('trois cent cinquante — no -s on cent.', 'trois cent cinquante — cent không có -s.')),
        text('w06d04-g-e3', 'vocabulary', 'numbers', L('Write 1000 in letters.', 'Viết số 1000 bằng chữ.'), ['mille'], L('mille — not “un mille”.', 'mille — không nói “un mille”.')),
        mcq('w06d04-g-e4', 'vocabulary', 'numbers', L('quatre cent vingt euros = ?', 'quatre cent vingt euros = ?'), ['240 €', '420 €', '480 €'], 1, L('4 × 100 + 20 = 420.', '4 × 100 + 20 = 420.')),
        mcq('w06d04-g-e5', 'grammar', 'numbers', L('Which spelling is correct for 500?', 'Cách viết nào đúng cho số 500?'), ['cinq cents', 'cinq cent'], 0, L('cents ends the number: cinq cents.', 'cents đứng cuối số: cinq cents.')),
        text('w06d04-g-e6', 'grammar', 'er-verbs', L('Complete with commencer: Nous ___ à neuf heures.', 'Hoàn thành với commencer: Nous ___ à neuf heures.'), ['commençons'], L('nous commençons — with ç.', 'nous commençons — có ç.'), { frame: 'Nous ___ à neuf heures.' }),
        text('w06d04-g-e7', 'grammar', 'er-verbs', L('Complete with déjeuner: Je ___ à midi.', 'Hoàn thành với déjeuner: Je ___ à midi.'), ['déjeune'], L('je déjeune.', 'je déjeune.'), { frame: 'Je ___ à midi.' }),
        text('w06d04-g-e8', 'grammar', 'routine', L('Translate: “I work from 9 to 5.” (use digits and h)', 'Dịch: “Tôi làm việc từ 9 giờ đến 5 giờ chiều.” (dùng chữ số và h)'),
          ['Je travaille de 9 h à 17 h.', 'Je travaille de 9h à 17h.', 'Je travaille de 9 heures à 17 heures.', 'Je travaille de neuf heures à dix-sept heures.', 'Je travaille de neuf heures à cinq heures.'],
          L('Je travaille de 9 h à 17 h. — de… à… for from… to….', 'Je travaille de 9 h à 17 h. — de… à… nghĩa là từ… đến….')),
        order('w06d04-g-e9', 'grammar', 'routine', L('Put the words in order: “I get home at six.”', 'Sắp xếp các từ: “Tôi về nhà lúc sáu giờ.”'),
          ['Je', 'rentre', 'à', 'la', 'maison', 'à', 'six', 'heures'], L('Je rentre à la maison à six heures.', 'Je rentre à la maison à six heures.'), ['six', 'maison', 'Je', 'à', 'heures', 'rentre', 'la', 'à'], { alts: [['À', 'six', 'heures', 'je', 'rentre', 'à', 'la', 'maison'], ['Je', 'rentre', 'à', 'six', 'heures', 'à', 'la', 'maison']] }),
        mcq('w06d04-g-e10', 'listening', 'numbers', L('Listen. How much is it?', 'Nghe. Giá bao nhiêu?'), ['280 €', '390 €', '380 €'], 2, L('trois cent quatre-vingts = 380.', 'trois cent quatre-vingts = 380.'), { audio: 'Ça fait trois cent quatre-vingts euros.' }),
      ],
    },
    {
      id: 'w06d04-read', type: 'reading', skill: 'reading', minutes: { 45: 6, 60: 8 }, outcomes: ['o-routine-text'],
      title: L('Reading: a model text', 'Đọc: một bài mẫu'),
      steps: [
        { id: 'w06d04-r-text', kind: 'reading', heading: L('Ma journée, par Karim', 'Ma journée, par Karim'), words: 70, origin: 'original',
          paras: [
            'Je commence à sept heures. Les premiers clients arrivent à sept heures et demie : ils prennent un café et un {{croissant|a-croissant}}.',
            'À midi, il y a beaucoup de monde. Moi, je déjeune {{après|a-apres}}, vers quatorze heures.',
            'Je termine à seize heures. Je rentre à la maison et je regarde le football.',
            'Le vendredi, je travaille aussi le soir, de dix-neuf heures à minuit. C’est {{fatigant|a-fatigant}}, mais j’aime mon travail !'],
          annotations: {
            'a-croissant': { fr: 'un croissant', en: 'a croissant', vi: 'bánh sừng bò', note: L('ils prennent = they have (take): from prendre, an irregular verb you will learn later.', 'ils prennent = họ dùng (ăn, uống): từ prendre, động từ bất quy tắc sẽ học sau.') },
            'a-apres': { fr: 'après', en: 'after, afterwards', vi: 'sau, sau đó', note: null },
            'a-fatigant': { fr: 'fatigant / fatigante', en: 'tiring', vi: 'mệt, vất vả', note: null } } },
        mcq('w06d04-r-q1', 'reading', 'time', L('When does Karim have lunch?', 'Karim ăn trưa lúc nào?'), ['At noon', 'Around 2 p.m.', 'At 4 p.m.'], 1, L('je déjeune après, vers quatorze heures.', 'je déjeune après, vers quatorze heures.'), { optionsVi: ['Lúc 12 giờ', 'Khoảng 14 giờ', 'Lúc 16 giờ'] }),
        mcq('w06d04-r-q2', 'reading', 'routine', L('What does Karim do after work?', 'Sau giờ làm, Karim làm gì?'), ['He watches football', 'He works in the evening', 'He cooks'], 0, L('Je rentre à la maison et je regarde le football.', 'Je rentre à la maison et je regarde le football.'), { optionsVi: ['Anh ấy xem bóng đá', 'Anh ấy làm ca tối', 'Anh ấy nấu ăn'] }),
        mcq('w06d04-r-q3', 'reading', 'days', L('When does he work late?', 'Anh ấy làm muộn vào khi nào?'), ['Every day', 'On Saturdays', 'On Fridays, until midnight'], 2, L('Le vendredi … de dix-neuf heures à minuit.', 'Le vendredi … de dix-neuf heures à minuit.'), { optionsVi: ['Mỗi ngày', 'Thứ Bảy hằng tuần', 'Thứ Sáu hằng tuần, đến nửa đêm'] }),
      ],
    },
    {
      id: 'w06d04-write', type: 'production', skill: 'writing', minutes: { 45: 15, 60: 20 }, outcomes: ['o-routine-text', 'o-routine-times'],
      title: L('Writing: my day', 'Viết: một ngày của tôi'),
      steps: [
        info('w06d04-w-plan', L('Plan your text', 'Lên ý cho bài viết'), [
          { t: 'table', head: [L('Part of the day', 'Buổi trong ngày'), L('Useful French', 'Tiếng Pháp hữu ích')], rows: [
            [L('Morning', 'Buổi sáng'), 'J’arrive au bureau / à l’université à… Je commence à…'],
            [L('Lunch', 'Buổi trưa'), 'Je déjeune à midi / vers une heure.'],
            [L('Afternoon', 'Buổi chiều'), 'Je travaille / j’étudie de… à… Je termine à…'],
            [L('Evening', 'Buổi tối'), 'Je rentre à… Je dîne vers… Le soir, je regarde / j’écoute…']] },
          { t: 'tip', text: L('Use à for exact times and vers for approximate ones. Link your sentences with et, mais, après.', 'Dùng à cho giờ chính xác và vers cho giờ ước chừng. Nối câu bằng et, mais, après.') },
        ]),
        { id: 'w06d04-w1', kind: 'write', skill: 'writing',
          prompt: L('Write about a normal day (about 60 words): when you start, have lunch, finish, go home and have dinner.', 'Viết về một ngày bình thường (khoảng 60 từ): khi nào bạn bắt đầu, ăn trưa, kết thúc, về nhà và ăn tối.'),
          model: 'Le matin, j’arrive à l’université à huit heures et demie. Les cours commencent à neuf heures. Je déjeune à midi avec mes amis. L’après-midi, j’étudie à la bibliothèque de deux heures à cinq heures. Je rentre à la maison vers six heures. Je dîne à huit heures et, le soir, je regarde un film.',
          hints: [
            { re: '(?<![a-zà-ÿœ])(à|vers) [a-zé0-9-]+ heures?(?![a-zà-ÿœ])|(?<![a-zà-ÿœ])(à|vers) (midi|minuit)(?![a-zà-ÿœ])|(?<![a-zà-ÿœ])(à|vers) [0-9]{1,2} ?h(?![a-zà-ÿœ])', label: L('Times with à or vers.', 'Đã có giờ với à hoặc vers.'), miss: L('Give times: à huit heures, vers midi…', 'Ghi giờ: à huit heures, vers midi…') },
            { re: '\\b(commence|commençons|commencent|termine|terminons|terminent)\\b', label: L('commencer or terminer.', 'Đã có commencer hoặc terminer.'), miss: L('Say when you start or finish: je commence / je termine à…', 'Nói khi nào bạn bắt đầu hoặc kết thúc: je commence / je termine à…') },
            { re: '\\b(déjeune|dîne|rentre|déjeunons|dînons|rentrons)\\b', label: L('Lunch, dinner or going home.', 'Đã có ăn trưa, ăn tối hoặc về nhà.'), miss: L('Add je déjeune, je dîne or je rentre.', 'Thêm je déjeune, je dîne hoặc je rentre.') }],
          checklist: [L('heure(s) after each number.', 'heure(s) sau mỗi con số.'), L('à for exact times, vers for approximate times.', 'à cho giờ chính xác, vers cho giờ ước chừng.'),
            L('Every verb ending matches its subject.', 'Mỗi đuôi động từ khớp với chủ ngữ.')] },
      ],
    },
    {
      id: 'w06d04-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 6, 60: 9 }, outcomes: ['o-num1000'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        match('w06d04-c1', 'vocabulary', 'numbers', L('Match each number with its French name.', 'Nối mỗi số với tên tiếng Pháp của nó.'),
          [['100', L('cent', 'cent')], ['200', L('deux cents', 'deux cents')], ['210', L('deux cent dix', 'deux cent dix')], ['1000', L('mille', 'mille')]],
          L('cent, deux cents, deux cent dix, mille.', 'cent, deux cents, deux cent dix, mille.')),
        text('w06d04-c2', 'grammar', 'er-verbs', L('Complete with terminer: Les cours ___ à dix-sept heures.', 'Hoàn thành với terminer: Les cours ___ à dix-sept heures.'), ['terminent'], L('Plural subject: terminent.', 'Chủ ngữ số nhiều: terminent.'), { frame: 'Les cours ___ à dix-sept heures.' }),
        mcq('w06d04-c3', 'grammar', 'dates', L('Review from day 3: “the 1st of April”', 'Ôn ngày 3: “ngày 1 tháng Tư”'), ['le un avril', 'le premier avril', 'le avril un'], 1, L('le premier avril (le 1er avril).', 'le premier avril (le 1er avril).')),
      ],
    },
  ],
};

day.provenance.created = '2026-11-30';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-11-30', by: 'Claude (AI acting as French teacher) + automated QA', notes: "Writing hint used \\b before à, which never matches in JavaScript: a learner writing only “à neuf heures” was told the time was missing. Fixed with accent-aware boundaries; QA now checks for this." };

require('./_culture')(day);
module.exports = day;
