// Week 6 · Day 6 — Week 6 review and check. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const day = {
  ...meta(6, 6, 'a1', L('Week 6 review and check', 'Ôn tập và kiểm tra tuần 6')),
  prerequisites: ['fr-a1-w06-d05'],
  outcomes: [
    { id: 'o-w6-numbers', ...L('Use numbers up to 1000 for prices, phone numbers and years.', 'Dùng các số đến 1000 cho giá tiền, số điện thoại và năm.') },
    { id: 'o-w6-time', ...L('Tell the time and understand timetables, dates and opening hours.', 'Nói giờ và hiểu lịch trình, ngày tháng và giờ mở cửa.') },
    { id: 'o-w6-routine', ...L('Describe a routine and arrange a meeting.', 'Miêu tả sinh hoạt hằng ngày và hẹn gặp.') },
  ],
  vocabulary: [],
  activities: [
    {
      id: 'w06d06-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 10, 60: 13 }, outcomes: ['o-w6-numbers', 'o-w6-time'],
      title: L('Review: numbers, time and dates', 'Ôn tập: số, giờ và ngày tháng'),
      grammarTopic: { id: 'g-w06-review', level: 'a1', title: L('Week 6 grammar review', 'Ôn tập ngữ pháp tuần 6') },
      steps: [
        info('w06d06-g-sum', L('Week 6 at a glance', 'Tuần 6 tóm tắt'), [
          { t: 'list', items: [
            L('70 soixante-dix, 71 soixante et onze, 80 quatre-vingts, 81 quatre-vingt-un, 90 quatre-vingt-dix, 100 cent, 200 deux cents, 250 deux cent cinquante, 1000 mille.', '70 soixante-dix, 71 soixante et onze, 80 quatre-vingts, 81 quatre-vingt-un, 90 quatre-vingt-dix, 100 cent, 200 deux cents, 250 deux cent cinquante, 1000 mille.'),
            L('Il est trois heures et quart / et demie / quatre heures moins le quart; midi, minuit. Timetables: 14 h 30 = quatorze heures trente.', 'Il est trois heures et quart / et demie / quatre heures moins le quart; midi, minuit. Lịch trình: 14 h 30 = quatorze heures trente.'),
            L('Dates: le 14 juillet, le 1er (premier) mai, en août, en 2026. Days and months: no capital letter.', 'Ngày tháng: le 14 juillet, le 1er (premier) mai, en août, en 2026. Ngày và tháng: không viết hoa.'),
            L('lundi = this Monday; le lundi = every Monday. toujours, souvent, parfois after the verb; d’habitude at the start.', 'lundi = thứ Hai này; le lundi = mọi thứ Hai. toujours, souvent, parfois sau động từ; d’habitude ở đầu câu.')] },
        ]),
        text('w06d06-g-e1', 'vocabulary', 'numbers', L('Write 75 in letters.', 'Viết số 75 bằng chữ.'), ['soixante-quinze'], L('60 + 15.', '60 + 15.')),
        text('w06d06-g-e2', 'vocabulary', 'numbers', L('Write 80 in letters.', 'Viết số 80 bằng chữ.'), ['quatre-vingts'], L('quatre-vingts, with -s.', 'quatre-vingts, có -s.')),
        mcq('w06d06-g-e3', 'vocabulary', 'numbers', L('six cents euros = ?', 'six cents euros = ?'), ['60 €', '106 €', '600 €'], 2, L('6 × 100 = 600.', '6 × 100 = 600.')),
        mcq('w06d06-g-e4', 'grammar', 'time', L('10 h 45 (everyday speech) = Il est …', '10 h 45 (giao tiếp hằng ngày) = Il est …'), ['onze heures moins le quart', 'dix heures moins le quart', 'dix heures et quart'], 0, L('Count down to eleven.', 'Đếm lùi về mười một giờ.')),
        text('w06d06-g-e5', 'grammar', 'dates', L('Write “the 1st of January” with a word: le ___ janvier', 'Viết “ngày 1 tháng Một” bằng chữ: le ___ janvier'), ['premier'], L('le premier janvier.', 'le premier janvier.'), { frame: 'le ___ janvier' }),
        mcq('w06d06-g-e6', 'grammar', 'days', L('“On Sundays, I cook.”', '“Chủ nhật nào tôi cũng nấu ăn.”'), ['Dimanche, je cuisine.', 'Le dimanche, je cuisine.', 'En dimanche, je cuisine.'], 1, L('Every Sunday: le dimanche.', 'Mọi Chủ nhật: le dimanche.')),
        order('w06d06-g-e7', 'grammar', 'frequency', L('Put the words in order: “She often has lunch at noon.”', 'Sắp xếp các từ: “Cô ấy thường ăn trưa lúc mười hai giờ.”'),
          ['Elle', 'déjeune', 'souvent', 'à', 'midi'], L('Elle déjeune souvent à midi.', 'Elle déjeune souvent à midi.'), ['midi', 'souvent', 'Elle', 'à', 'déjeune'], { alts: [['À', 'midi', 'elle', 'déjeune', 'souvent'], ['Souvent', 'elle', 'déjeune', 'à', 'midi']] }),
        text('w06d06-g-e8', 'grammar', 'er-verbs', L('Complete with commencer: Nous ___ à huit heures.', 'Hoàn thành với commencer: Nous ___ à huit heures.'), ['commençons'], L('ç before o.', 'ç trước o.'), { frame: 'Nous ___ à huit heures.' }),
      ],
    },
    {
      id: 'w06d06-listen', type: 'listening', skill: 'listening', minutes: { 45: 8, 60: 11 }, outcomes: ['o-w6-time', 'o-w6-routine'],
      title: L('Listening check', 'Kiểm tra nghe'),
      steps: [
        { id: 'w06d06-l-d1', kind: 'dialogue', heading: L('A nurse’s week', 'Một tuần của y tá'), context: L('In the flat-share, Paul asks Sofia about her week.', 'Ở căn hộ ở ghép, Paul hỏi Sofia về tuần làm việc của cô.'), lines: [
          { sp: 'Paul', fr: 'Tu travailles quand, cette semaine ?', en: 'When are you working this week?', vi: 'Tuần này bạn làm việc khi nào?' },
          { sp: 'Sofia', fr: 'Mardi, jeudi et vendredi, je travaille de nuit, de vingt et une heures à sept heures.', en: 'Tuesday, Thursday and Friday, I work nights, from 9 p.m. to 7 a.m.', vi: 'Thứ Ba, thứ Năm và thứ Sáu, mình làm ca đêm, từ 21 giờ đến 7 giờ sáng.' },
          { sp: 'Paul', fr: 'C’est fatigant ! Et samedi ?', en: 'That’s tiring! And Saturday?', vi: 'Mệt thật! Còn thứ Bảy?' },
          { sp: 'Sofia', fr: 'Samedi, je suis libre. D’habitude, je reste à la maison et je dors !', en: 'On Saturday I’m free. Usually I stay home and sleep!', vi: 'Thứ Bảy mình rảnh. Thường thì mình ở nhà và ngủ!' },
          { sp: 'Paul', fr: 'Samedi soir, on dîne ensemble ? Kenji cuisine, vers vingt heures.', en: 'Saturday evening, shall we have dinner together? Kenji is cooking, around 8 p.m.', vi: 'Tối thứ Bảy mình ăn tối cùng nhau nhé? Kenji nấu, khoảng 20 giờ.' },
          { sp: 'Sofia', fr: 'Avec plaisir !', en: 'I’d love to!', vi: 'Rất sẵn lòng!' }],
          glossary: [['de nuit', L('at night, on night shifts', 'ca đêm')], ['je dors', L('I sleep (from dormir, an irregular verb)', 'tôi ngủ (từ dormir, động từ bất quy tắc)')]] },
        mcq('w06d06-l-q1', 'listening', 'time', L('What are Sofia’s hours on Tuesday?', 'Thứ Ba Sofia làm việc giờ nào?'), ['9 a.m. to 7 p.m.', '7 a.m. to 9 p.m.', '9 p.m. to 7 a.m.'], 2, L('de vingt et une heures à sept heures.', 'de vingt et une heures à sept heures.'), { optionsVi: ['9 giờ sáng đến 7 giờ tối', '7 giờ sáng đến 9 giờ tối', '21 giờ đến 7 giờ sáng'] }),
        mcq('w06d06-l-q2', 'listening', 'days', L('When is Sofia free?', 'Khi nào Sofia rảnh?'), ['Saturday', 'Tuesday', 'Friday'], 0, L('Samedi, je suis libre.', 'Samedi, je suis libre.'), { optionsVi: ['Thứ Bảy', 'Thứ Ba', 'Thứ Sáu'] }),
        mcq('w06d06-l-q3', 'listening', 'routine', L('What is planned for Saturday evening?', 'Tối thứ Bảy có kế hoạch gì?'), ['A film at the cinema', 'Dinner together, cooked by Kenji', 'Sofia works'], 1, L('Samedi soir, on dîne ensemble ? Kenji cuisine.', 'Samedi soir, on dîne ensemble ? Kenji cuisine.'), { optionsVi: ['Xem phim ở rạp', 'Ăn tối cùng nhau, Kenji nấu', 'Sofia đi làm'] }),
        dictation('w06d06-l-dict1', 'Je suis libre samedi.', L('libre; samedi without a capital letter.', 'libre; samedi không viết hoa.')),
      ],
    },
    {
      id: 'w06d06-read', type: 'reading', skill: 'reading', minutes: { 45: 7, 60: 9 }, outcomes: ['o-w6-time'],
      title: L('Reading check', 'Kiểm tra đọc'),
      steps: [
        { id: 'w06d06-r-text', kind: 'reading', heading: L('Boulangerie Garnier — horaires', 'Boulangerie Garnier — horaires'), words: 31, origin: 'original',
          paras: [
            'Du mardi au samedi : de 7 h à 13 h et de 15 h 30 à 19 h 30.',
            'Le dimanche : de 7 h à 13 h.',
            '{{Fermé|a-ferme}} le lundi.',
            'Vacances : la boulangerie est fermée du 1er au 21 août.'],
          annotations: {
            'a-ferme': { fr: 'fermé / fermée', en: 'closed', vi: 'đóng cửa', note: L('The opposite is ouvert / ouverte (open).', 'Trái nghĩa là ouvert / ouverte (mở cửa).') } } },
        mcq('w06d06-r-q1', 'reading', 'days', L('Which day is the bakery closed every week?', 'Tiệm bánh đóng cửa vào thứ mấy hằng tuần?'), ['Sunday', 'Monday', 'Saturday'], 1, L('Fermé le lundi.', 'Fermé le lundi.'), { optionsVi: ['Chủ nhật', 'Thứ Hai', 'Thứ Bảy'] }),
        mcq('w06d06-r-q2', 'reading', 'time', L('Can you buy bread on a Thursday at 2 p.m.?', 'Bạn có mua được bánh mì vào thứ Năm lúc 14 giờ không?'), ['Yes', 'No, it’s closed from 1 p.m. to 3:30 p.m.', 'Only in August'], 1,
          L('de 7 h à 13 h et de 15 h 30 à 19 h 30.', 'de 7 h à 13 h et de 15 h 30 à 19 h 30.'), { optionsVi: ['Có', 'Không, đóng cửa từ 13 giờ đến 15 giờ 30', 'Chỉ vào tháng Tám'] }),
        mcq('w06d06-r-q3', 'reading', 'dates', L('When is the bakery on holiday?', 'Tiệm bánh đóng cửa đi nghỉ khi nào?'), ['From 1 to 21 August', 'All of July', 'On Sundays'], 0, L('du 1er au 21 août.', 'du 1er au 21 août.'), { optionsVi: ['Từ 1 đến 21 tháng Tám', 'Cả tháng Bảy', 'Chủ nhật hằng tuần'] }),
      ],
    },
    {
      id: 'w06d06-produce', type: 'production', skill: 'writing', minutes: { 45: 10, 60: 14 }, outcomes: ['o-w6-routine'],
      title: L('Writing and speaking check', 'Kiểm tra viết và nói'),
      steps: [
        { id: 'w06d06-w1', kind: 'write', skill: 'writing',
          prompt: L('Write a message to a friend (40–50 words): say when you are busy this week, suggest a day and a time to meet, and say where.', 'Viết tin nhắn cho một người bạn (40–50 từ): nói khi nào bạn bận trong tuần này, đề nghị một ngày và giờ để gặp, và nói ở đâu.'),
          model: 'Salut Léa ! Cette semaine, je travaille lundi et mardi, de 9 h à 18 h. Le mercredi soir, j’ai cours de français. Tu es libre jeudi ? Rendez-vous à 19 h au café de Karim ? On dîne ensemble après. Bisous !',
          hints: [
            { re: '\\b(lundi|mardi|mercredi|jeudi|vendredi|samedi|dimanche)\\b', label: L('A day of the week.', 'Đã có thứ trong tuần.'), miss: L('Name a day: jeudi, samedi…', 'Nêu một ngày: jeudi, samedi…') },
            { re: '(?<![a-zà-ÿœ])à [0-9]{1,2} ?h(?![a-zà-ÿœ])|(?<![a-zà-ÿœ])à [a-zé-]+ heures?(?![a-zà-ÿœ])|(?<![a-zà-ÿœ])à (midi|minuit)(?![a-zà-ÿœ])', label: L('A time with à.', 'Đã có giờ với à.'), miss: L('Give a time: à 19 h, à sept heures…', 'Ghi giờ: à 19 h, à sept heures…') },
            { re: '\\b(libre|rendez-vous|c[’\']est possible)\\b', label: L('A suggestion.', 'Đã có lời đề nghị.'), miss: L('Suggest a meeting: Tu es libre… ? Rendez-vous à… ?', 'Đề nghị gặp: Tu es libre… ? Rendez-vous à… ?') }],
          checklist: [L('Days and months without capitals.', 'Ngày và tháng không viết hoa.'), L('le + day for habits, day alone for this week.', 'le + ngày cho thói quen, chỉ tên ngày cho tuần này.'), L('heure(s) or h after the number.', 'heure(s) hoặc h sau con số.')] },
        { id: 'w06d06-s1', kind: 'speak', skill: 'speaking',
          prompt: L('Describe your typical day in 3–4 sentences with times.', 'Miêu tả một ngày điển hình của bạn trong 3–4 câu, có giờ giấc.'),
          question: 'Ta journée, c’est comment ?', reference: 'Je commence à neuf heures. Je déjeune à midi et demi. Je termine à dix-sept heures et je rentre à la maison vers six heures.' },
        { id: 'w06d06-s2', kind: 'speak', skill: 'speaking', optional45: true,
          prompt: L('Say the date of your birthday and the year now.', 'Nói ngày sinh nhật của bạn và năm hiện tại.'),
          question: 'Ton anniversaire, c’est quand ?', reference: 'C’est le 3 avril. Et nous sommes en deux mille vingt-six.' },
      ],
    },
    {
      id: 'w06d06-check', type: 'consolidation', skill: 'review', minutes: { 45: 10, 60: 13 }, outcomes: ['o-w6-numbers', 'o-w6-time'],
      title: L('Week 6 check', 'Kiểm tra tuần 6'),
      steps: [
        info('w06d06-c-intro', L('Your week 6 check', 'Bài kiểm tra tuần 6'), [
          { t: 'p', text: L('Ten questions. Aim for at least seven correct. This is a self-check for practice, not an official test.', 'Mười câu hỏi. Hãy cố gắng đúng ít nhất bảy câu. Đây là bài tự kiểm tra để luyện tập, không phải bài thi chính thức.') },
        ]),
        mcq('w06d06-c1', 'listening', 'numbers', L('Listen. Which number do you hear?', 'Nghe. Bạn nghe thấy số nào?'), ['93', '73', '83'], 0, L('quatre-vingt-treize = 93.', 'quatre-vingt-treize = 93.'), { audio: 'quatre-vingt-treize' }),
        text('w06d06-c2', 'vocabulary', 'numbers', L('Write 71 in letters.', 'Viết số 71 bằng chữ.'), ['soixante et onze', 'soixante-et-onze'], L('soixante et onze.', 'soixante et onze.')),
        mcq('w06d06-c3', 'grammar', 'numbers', L('Which is correct for 300?', 'Cách nào đúng cho số 300?'), ['trois cent', 'trois cents', 'trente'], 1, L('cents ends the number: trois cents.', 'cents đứng cuối số: trois cents.')),
        mcq('w06d06-c4', 'listening', 'time', L('Listen. What time is it?', 'Nghe. Mấy giờ rồi?'), ['3 h 30', '2 h 30', '3 h 15'], 0, L('trois heures et demie = 3 h 30.', 'trois heures et demie = 3 h 30.'), { audio: 'Il est trois heures et demie.' }),
        text('w06d06-c5', 'grammar', 'time', L('Translate: “It’s noon.”', 'Dịch: “Bây giờ là mười hai giờ trưa.”'), ['Il est midi.', 'Il est douze heures.'], L('Il est midi.', 'Il est midi.')),
        mcq('w06d06-c6', 'grammar', 'dates', L('“In July” is…', '“Vào tháng Bảy” là…'), ['le juillet', 'à juillet', 'en juillet'], 2, L('en + month.', 'en + tháng.')),
        mcq('w06d06-c7', 'vocabulary', 'days', L('Which day comes before jeudi?', 'Ngày nào đứng trước jeudi?'), ['vendredi', 'mercredi', 'mardi'], 1, L('mercredi → jeudi.', 'mercredi → jeudi.')),
        mcq('w06d06-c8', 'grammar', 'frequency', L('Choose the correct sentence.', 'Chọn câu đúng.'), ['Il arrive toujours à l’heure.', 'Il toujours arrive à l’heure.'], 0, L('toujours after the verb.', 'toujours sau động từ.')),
        text('w06d06-c9', 'grammar', 'frequency', L('Translate: “Are you free on Saturday?” (tu)', 'Dịch: “Thứ Bảy bạn rảnh không?” (tu)'), ['Tu es libre samedi ?', 'Est-ce que tu es libre samedi ?', 'Es-tu libre samedi ?'], L('Tu es libre samedi ?', 'Tu es libre samedi ?')),
        mcq('w06d06-c10', 'grammar', 'possessives', L('Review from week 5: Linh téléphone à … parents.', 'Ôn tuần 5: Linh téléphone à … parents.'), ['sa', 'son', 'ses'], 2, L('Plural: ses parents.', 'Số nhiều: ses parents.')),
      ],
    },
  ],
};

day.provenance.created = '2026-11-30';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-11-30', by: 'Claude (AI acting as French teacher) + automated QA', notes: "Continuity: Sofia works at the hospital every Thursday (day 1), so her night shifts are now Tuesday, Thursday and Friday and her free day Saturday. A non-word distractor (trois centes) replaced. Writing hint \\bà fixed (never matched). Word count corrected." };

require('./_culture')(day);
module.exports = day;
