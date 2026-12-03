// Week 6 · Day 3 — Months and dates; reading a programme and an invitation. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

// Months are masculine but normally used without an article (en janvier, le 3 janvier), so they use pos 'noun (month)'.
const month = (id, fr, ipa, en, vi, ex, exEn, exVi, note) => ({ id, fr, pos: 'noun (month)', gender: 'm', ipa, en, vi, ex: { fr: ex, en: exEn, vi: exVi }, note: note || null });
const vocabulary = [
  month('v-janvier', 'janvier', 'ʒɑ̃.vje', 'January', 'tháng Một', 'Le 1er janvier, c’est le Nouvel An.', 'The 1st of January is New Year’s Day.', 'Ngày 1 tháng Một là Tết Dương lịch.',
    L('Months have no capital letter in French.', 'Trong tiếng Pháp, tên tháng không viết hoa.')),
  month('v-fevrier', 'février', 'fe.vʁi.je', 'February', 'tháng Hai', 'En février, il fait froid à Lyon.', 'In February, it’s cold in Lyon.', 'Tháng Hai ở Lyon trời lạnh.'),
  month('v-mars', 'mars', 'maʁs', 'March', 'tháng Ba', 'Mon anniversaire, c’est le 12 mars.', 'My birthday is on the 12th of March.', 'Sinh nhật tôi là ngày 12 tháng Ba.', L('The s is pronounced: [maʁs].', 'Chữ s được đọc: [maʁs].')),
  month('v-avril', 'avril', 'a.vʁil', 'April', 'tháng Tư', 'En avril, nous voyageons.', 'In April, we travel.', 'Tháng Tư, chúng tôi đi du lịch.'),
  month('v-mai', 'mai', 'mɛ', 'May', 'tháng Năm', 'Le 1er mai est un jour férié.', 'The 1st of May is a public holiday.', 'Ngày 1 tháng Năm là ngày nghỉ lễ.'),
  month('v-juin', 'juin', 'ʒɥɛ̃', 'June', 'tháng Sáu', 'Les examens sont en juin.', 'The exams are in June.', 'Các kỳ thi diễn ra vào tháng Sáu.'),
  month('v-juillet', 'juillet', 'ʒɥi.jɛ', 'July', 'tháng Bảy', 'Le 14 juillet, c’est la fête nationale.', 'The 14th of July is the national holiday.', 'Ngày 14 tháng Bảy là Quốc khánh Pháp.'),
  month('v-aout', 'août', 'ut', 'August', 'tháng Tám', 'En août, beaucoup de Français sont en vacances.', 'In August, many French people are on holiday.', 'Tháng Tám, nhiều người Pháp đi nghỉ.', L('Usually pronounced [ut]; some people say [u].', 'Thường đọc là [ut]; một số người đọc là [u].')),
  month('v-septembre', 'septembre', 'sɛp.tɑ̃bʁ', 'September', 'tháng Chín', 'Les cours commencent en septembre.', 'Classes start in September.', 'Các lớp học bắt đầu vào tháng Chín.', L('Here the p is pronounced, unlike in sept.', 'Ở đây chữ p được đọc, khác với sept.')),
  month('v-octobre', 'octobre', 'ɔk.tɔbʁ', 'October', 'tháng Mười', 'Linh habite à Lyon depuis octobre.', 'Linh has lived in Lyon since October.', 'Linh sống ở Lyon từ tháng Mười.'),
  month('v-novembre', 'novembre', 'nɔ.vɑ̃bʁ', 'November', 'tháng Mười Một', 'Aujourd’hui, c’est le 30 novembre.', 'Today is the 30th of November.', 'Hôm nay là ngày 30 tháng Mười Một.'),
  month('v-decembre', 'décembre', 'de.sɑ̃bʁ', 'December', 'tháng Mười Hai', 'Noël, c’est le 25 décembre.', 'Christmas is on the 25th of December.', 'Lễ Giáng sinh là ngày 25 tháng Mười Hai.'),
];

const day = {
  ...meta(6, 3, 'a1', L('Months and dates: reading a programme', 'Tháng và ngày: đọc một chương trình')),
  prerequisites: ['fr-a1-w06-d02'],
  outcomes: [
    { id: 'o-months', ...L('Name the months and say the date: le 14 juillet, le premier mai.', 'Gọi tên các tháng và nói ngày: le 14 juillet, le premier mai.') },
    { id: 'o-years', ...L('Say a year: en deux mille vingt-six.', 'Nói một năm: en deux mille vingt-six.') },
    { id: 'o-read-dates', ...L('Find dates and times in a programme and an invitation.', 'Tìm ngày và giờ trong một chương trình và một lời mời.') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w06d03-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 7, 60: 9 }, outcomes: ['o-months'],
      title: L('New words: the twelve months', 'Từ mới: mười hai tháng'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w06d03-v-match', 'vocabulary', 'dates', L('Match each month with its meaning.', 'Nối mỗi tháng với nghĩa của nó.'),
          [['janvier', L('January', 'tháng Một')], ['mars', L('March', 'tháng Ba')], ['juin', L('June', 'tháng Sáu')],
           ['juillet', L('July', 'tháng Bảy')], ['août', L('August', 'tháng Tám')], ['décembre', L('December', 'tháng Mười Hai')]],
          L('juin and juillet are easy to mix up: juin = June, juillet = July.', 'juin và juillet dễ nhầm: juin = tháng Sáu, juillet = tháng Bảy.')),
        mcq('w06d03-v-e1', 'vocabulary', 'dates', L('Which month comes after septembre?', 'Tháng nào đứng sau septembre?'), ['octobre', 'août', 'novembre'], 0, L('septembre → octobre → novembre.', 'septembre → octobre → novembre.')),
      ],
    },
    {
      id: 'w06d03-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 10, 60: 13 }, outcomes: ['o-months', 'o-years'],
      title: L('Grammar: saying the date', 'Ngữ pháp: nói ngày tháng'),
      grammarTopic: { id: 'g-dates', level: 'a1', title: L('Dates: le + number + month; years; en + month', 'Ngày tháng: le + số + tháng; năm; en + tháng') },
      steps: [
        info('w06d03-g-i1', L('le 14 juillet', 'le 14 juillet'), [
          { t: 'objective', text: L('By the end of this lesson you can say and understand dates, birthdays and years.', 'Cuối bài, bạn có thể nói và hiểu ngày tháng, ngày sinh nhật và năm.') },
          { t: 'patterns', rows: [
            ['le 14 juillet', L('le + number + month', 'le + số + tháng'), L('the 14th of July', 'ngày 14 tháng Bảy')],
            ['le 1er mai (le premier mai)', L('only the 1st uses premier', 'chỉ ngày mùng 1 dùng premier'), L('the 1st of May', 'ngày 1 tháng Năm')],
            ['en juin / au mois de juin', L('in + month', 'trong tháng'), L('in June', 'vào tháng Sáu')],
            ['lundi 30 novembre 2026', L('day, date, month, year', 'thứ, ngày, tháng, năm'), L('Monday 30 November 2026', 'thứ Hai, ngày 30 tháng 11 năm 2026')]] },
          { t: 'tip', text: L('French uses ordinary numbers for dates (le deux, le trois…), except the first: le premier. Written: le 1er.', 'Tiếng Pháp dùng số đếm thường cho ngày (le deux, le trois…), trừ ngày đầu tháng: le premier. Viết tắt: le 1er.') },
          { t: 'compare', text: L('Like Vietnamese, French puts the day before the month: 30/11/2026. English (US) often writes 11/30/2026.', 'Giống tiếng Việt, tiếng Pháp đặt ngày trước tháng: 30/11/2026. Tiếng Anh (Mỹ) thường viết 11/30/2026.') },
        ]),
        info('w06d03-g-i2', L('Years and questions', 'Năm và câu hỏi'), [
          { t: 'p', text: L('Years from 2000: deux mille + number. 2026 = deux mille vingt-six. In a year: en 2026.', 'Năm từ 2000: deux mille + số. 2026 = deux mille vingt-six. Vào năm nào đó: en 2026.') },
          { t: 'examples', rows: [
            ['On est le combien, aujourd’hui ? — On est le 30.', L('What’s the date today? — It’s the 30th.', 'Hôm nay ngày bao nhiêu? — Ngày 30.')],
            ['Quelle est la date, aujourd’hui ?', L('What is today’s date? (more formal)', 'Hôm nay là ngày mấy? (trang trọng hơn)')],
            ['Ton anniversaire, c’est quand ? — C’est le 12 mars.', L('When is your birthday? — It’s on the 12th of March.', 'Sinh nhật bạn là khi nào? — Ngày 12 tháng Ba.')]] },
          { t: 'mistakes', rows: [
            ['le un mai', 'le premier mai (le 1er mai)', L('The first day of the month: premier.', 'Ngày đầu tháng: premier.')],
            ['le juillet 14', 'le 14 juillet', L('Number before the month.', 'Số đứng trước tháng.')],
            ['en le juin', 'en juin', L('en + month, no article.', 'en + tháng, không có mạo từ.')],
            ['Juillet', 'juillet', L('No capital letter.', 'Không viết hoa.')]] },
        ]),
        text('w06d03-g-e1', 'grammar', 'dates', L('Write in letters: “the 1st of May” — le ___ mai', 'Viết bằng chữ: “ngày 1 tháng Năm” — le ___ mai'), ['premier'], L('le premier mai.', 'le premier mai.'), { frame: 'le ___ mai' }),
        mcq('w06d03-g-e2', 'grammar', 'dates', L('“The 14th of July” is…', '“Ngày 14 tháng Bảy” là…'), ['le juillet 14', 'le quatorze juillet', 'le quatorzième juillet'], 1, L('le + number + month: le quatorze juillet.', 'le + số + tháng: le quatorze juillet.')),
        mcq('w06d03-g-e3', 'grammar', 'dates', L('“In August” is…', '“Vào tháng Tám” là…'), ['en août', 'le août', 'à août'], 0, L('en + month.', 'en + tháng.')),
        text('w06d03-g-e4', 'vocabulary', 'numbers', L('Write the year 2026 in letters.', 'Viết năm 2026 bằng chữ.'), ['deux mille vingt-six', 'deux-mille-vingt-six'], L('deux mille vingt-six. (mille never takes -s.)', 'deux mille vingt-six. (mille không bao giờ thêm -s.)')),
        text('w06d03-g-e5', 'grammar', 'dates', L('Translate: “My birthday is on the 12th of March.” (numbers in digits are fine)', 'Dịch: “Sinh nhật tôi là ngày 12 tháng Ba.” (có thể viết số bằng chữ số)'),
          ['Mon anniversaire, c’est le 12 mars.', 'Mon anniversaire est le 12 mars.', 'Mon anniversaire, c’est le douze mars.', 'Mon anniversaire est le douze mars.'], L('Mon anniversaire, c’est le 12 mars.', 'Mon anniversaire, c’est le 12 mars.')),
        mcq('w06d03-g-e6', 'grammar', 'dates', L('How do you ask the date informally?', 'Hỏi ngày một cách thân mật thế nào?'), ['Il est quelle heure ?', 'Tu as quel âge ?', 'On est le combien ?'], 2, L('On est le combien ? — On est le 30.', 'On est le combien ? — On est le 30.')),
        order('w06d03-g-e7', 'grammar', 'dates', L('Put the words in order: “Christmas is on the 25th of December.”', 'Sắp xếp các từ: “Giáng sinh là ngày 25 tháng Mười Hai.”'),
          ['Noël', 'est', 'le', '25', 'décembre'], L('Noël est le 25 décembre.', 'Noël est le 25 décembre.'), ['décembre', 'le', 'Noël', '25', 'est'], { alts: [['Le', '25', 'décembre', 'est', 'Noël']] }),
        mcq('w06d03-g-e8', 'listening', 'dates', L('Listen. Which date do you hear?', 'Nghe. Bạn nghe thấy ngày nào?'), ['12 June', '2 July', '12 July'], 2, L('le douze juillet.', 'le douze juillet.'), { audio: 'C’est le douze juillet.', optionsVi: ['12 tháng Sáu', '2 tháng Bảy', '12 tháng Bảy'] }),
      ],
    },
    {
      id: 'w06d03-read', type: 'reading', skill: 'reading', minutes: { 45: 17, 60: 22 }, outcomes: ['o-read-dates'],
      title: L('Reading: a programme and an invitation', 'Đọc: một chương trình và một lời mời'),
      steps: [
        info('w06d03-r-i1', L('Reading strategy: scan for what you need', 'Chiến lược đọc: lướt tìm thông tin cần'), [
          { t: 'p', text: L('You don’t need to read a programme from top to bottom. Read the question first, then look only for the day, the date or the time you need.', 'Bạn không cần đọc một chương trình từ đầu đến cuối. Hãy đọc câu hỏi trước, rồi chỉ tìm thứ, ngày hoặc giờ bạn cần.') },
        ]),
        { id: 'w06d03-r-t1', kind: 'reading', heading: L('Médiathèque : le programme de décembre', 'Médiathèque : le programme de décembre'), words: 40, origin: 'original',
          paras: [
            'Mercredi 2 décembre, 15 h : {{l’heure du conte|a-conte}} (enfants de 4 à 8 ans).',
            'Samedi 5 décembre, 10 h 30 : {{atelier|a-atelier}} de conversation français-anglais. {{Gratuit|a-gratuit}} !',
            'Vendredi 18 décembre, 20 h : concert de piano avec Kenji et des étudiants du {{Conservatoire|a-conserv}}.',
            '{{Fermeture|a-fermeture}} : du jeudi 24 décembre au vendredi 1er janvier.'],
          annotations: {
            'a-conte': { fr: 'l’heure du conte', en: 'story time', vi: 'giờ kể chuyện', note: null },
            'a-atelier': { fr: 'un atelier', en: 'a workshop', vi: 'buổi sinh hoạt, hội thảo nhỏ', note: null },
            'a-gratuit': { fr: 'gratuit / gratuite', en: 'free (of charge)', vi: 'miễn phí', note: null },
            'a-conserv': { fr: 'le Conservatoire', en: 'the music school (conservatoire)', vi: 'nhạc viện', note: null },
            'a-fermeture': { fr: 'la fermeture', en: 'closure', vi: 'thời gian đóng cửa', note: null } } },
        mcq('w06d03-r-q1', 'reading', 'dates', L('When is the conversation workshop?', 'Buổi sinh hoạt hội thoại diễn ra khi nào?'), ['Wednesday 2 December, 3 p.m.', 'Saturday 5 December, 10:30 a.m.', 'Friday 18 December, 8 p.m.'], 1,
          L('Samedi 5 décembre, 10 h 30.', 'Samedi 5 décembre, 10 h 30.'), { optionsVi: ['Thứ Tư 2/12, 15 giờ', 'Thứ Bảy 5/12, 10 giờ 30', 'Thứ Sáu 18/12, 20 giờ'] }),
        mcq('w06d03-r-q2', 'reading', 'time', L('What time is Kenji’s concert?', 'Buổi hòa nhạc của Kenji lúc mấy giờ?'), ['8 p.m.', '3 p.m.', '10:30 a.m.'], 0, L('20 h = vingt heures (8 p.m.).', '20 h = vingt heures (8 giờ tối).'), { optionsVi: ['20 giờ', '15 giờ', '10 giờ 30'] }),
        mcq('w06d03-r-q3', 'reading', 'dates', L('Is the médiathèque open on 31 December?', 'Médiathèque có mở cửa ngày 31/12 không?'), ['Yes, in the morning', 'Yes, all day', 'No, it is closed from 24 December to 1 January'], 2,
          L('Fermeture : du jeudi 24 décembre au vendredi 1er janvier.', 'Fermeture : du jeudi 24 décembre au vendredi 1er janvier.'), { optionsVi: ['Có, buổi sáng', 'Có, cả ngày', 'Không, đóng cửa từ 24/12 đến 1/1'] }),
        { id: 'w06d03-r-t2', kind: 'reading', heading: L('Invitation : les vingt ans de Léa', 'Invitation : les vingt ans de Léa'), words: 48, origin: 'original',
          paras: [
            'Salut tout le monde !',
            'Le 10 décembre, j’ai vingt ans ! On {{fête ça|a-fete}} samedi 12 décembre, à partir de 20 h, {{chez moi|a-chezmoi}}.',
            'Il y a de la musique et un {{gâteau|a-gateau}} — mon frère Théo cuisine. Vous apportez une {{boisson|a-boisson}} ?',
            'Réponse avant le 8 décembre, s’il vous plaît. Bisous, Léa'],
          annotations: {
            'a-chezmoi': { fr: 'chez moi', en: 'at my place', vi: 'ở nhà mình', note: null },
            'a-fete': { fr: 'fêter quelque chose', en: 'to celebrate something', vi: 'ăn mừng điều gì', note: L('A regular -er verb: on fête ça = let’s celebrate it.', 'Động từ nhóm -er có quy tắc: on fête ça = cùng ăn mừng nhé.') },
            'a-boisson': { fr: 'une boisson', en: 'a drink', vi: 'đồ uống', note: null },
            'a-gateau': { fr: 'le gâteau', en: 'the cake', vi: 'bánh ngọt, bánh kem', note: L('Plural with -x: les gâteaux.', 'Số nhiều với -x: les gâteaux.') } } },
        mcq('w06d03-r-q4', 'reading', 'dates', L('When is Léa’s birthday?', 'Sinh nhật Léa là ngày nào?'), ['12 December', '8 December', '10 December'], 2,
          L('Le 10 décembre, j’ai vingt ans !', 'Le 10 décembre, j’ai vingt ans !'), { optionsVi: ['12 tháng 12', '8 tháng 12', '10 tháng 12'] }),
        mcq('w06d03-r-q5', 'reading', 'dates', L('When is the party?', 'Bữa tiệc diễn ra khi nào?'), ['Saturday 12 December from 8 p.m.', 'Thursday 10 December at noon', 'Friday 18 December at 8 p.m.'], 0,
          L('samedi 12 décembre, à partir de 20 h.', 'samedi 12 décembre, à partir de 20 h.'), { optionsVi: ['Thứ Bảy 12/12 từ 20 giờ', 'Thứ Năm 10/12 lúc trưa', 'Thứ Sáu 18/12 lúc 20 giờ'] }),
        mcq('w06d03-r-q6', 'reading', 'dates', L('By when should guests answer?', 'Khách cần trả lời trước ngày nào?'), ['10 December', 'Before 8 December', '12 December'], 1,
          L('Réponse avant le 8 décembre.', 'Réponse avant le 8 décembre.'), { optionsVi: ['10 tháng 12', 'Trước ngày 8 tháng 12', '12 tháng 12'] }),
      ],
    },
    {
      id: 'w06d03-produce', type: 'production', skill: 'writing', minutes: { 45: 6, 60: 8 }, outcomes: ['o-months', 'o-years'],
      title: L('Writing and speaking: your important dates', 'Viết và nói: những ngày quan trọng của bạn'),
      steps: [
        { id: 'w06d03-w1', kind: 'write', skill: 'writing',
          prompt: L('Write 3 sentences: your birthday, a holiday or festival you like (with its date), and when you study French.', 'Viết 3 câu: sinh nhật của bạn, một ngày lễ bạn thích (kèm ngày), và khi nào bạn học tiếng Pháp.'),
          model: 'Mon anniversaire, c’est le 3 avril. J’adore le Têt : en 2027, c’est le 6 février. J’étudie le français le lundi et le jeudi.',
          hints: [
            { re: '\\ble (1er|premier|[0-9]{1,2}|[a-zé-]+) (janvier|février|mars|avril|mai|juin|juillet|août|septembre|octobre|novembre|décembre)\\b', label: L('A date: le + number + month.', 'Đã có ngày: le + số + tháng.'), miss: L('Give a date: le 3 avril, le 1er mai…', 'Ghi một ngày: le 3 avril, le 1er mai…') },
            { re: '\\banniversaire\\b', label: L('Your birthday.', 'Đã có sinh nhật.'), miss: L('Say when your birthday is: Mon anniversaire, c’est le…', 'Nói sinh nhật bạn: Mon anniversaire, c’est le…') }],
          checklist: [L('Months without capital letters.', 'Tên tháng không viết hoa.'), L('le 1er (premier), then le 2, le 3…', 'le 1er (premier), rồi le 2, le 3…'), L('en + month or year: en mars, en 2027.', 'en + tháng hoặc năm: en mars, en 2027.')] },
        { id: 'w06d03-s1', kind: 'speak', skill: 'speaking', optional45: true,
          prompt: L('A friend asks when your birthday is. Answer.', 'Một người bạn hỏi sinh nhật bạn là khi nào. Trả lời.'),
          question: 'Ton anniversaire, c’est quand ?', reference: 'C’est le 3 avril. Et toi ?' },
      ],
    },
    {
      id: 'w06d03-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 5, 60: 8 }, outcomes: ['o-months'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        mcq('w06d03-c1', 'vocabulary', 'dates', L('Which month is juin?', 'juin là tháng nào?'), ['July', 'June', 'January'], 1, L('juin = June; juillet = July.', 'juin = tháng Sáu; juillet = tháng Bảy.'), { optionsVi: ['tháng Bảy', 'tháng Sáu', 'tháng Một'] }),
        text('w06d03-c2', 'grammar', 'dates', L('Write “in March” in French.', 'Viết “vào tháng Ba” bằng tiếng Pháp.'), ['en mars', 'au mois de mars'], L('en mars.', 'en mars.')),
        mcq('w06d03-c3', 'grammar', 'time', L('Review from day 2: 20 h 30 on a cinema timetable is…', 'Ôn ngày 2: 20 h 30 trên lịch chiếu phim là…'), ['vingt heures trente', 'huit heures et quart', 'vingt heures et quart'], 0, L('24-hour clock: vingt heures trente.', 'Hệ 24 giờ: vingt heures trente.')),
      ],
    },
  ],
};

day.provenance.created = '2026-11-30';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-11-30', by: 'Claude (AI acting as French teacher) + automated QA', notes: "Two words in the invitation (fêter, boisson) were not annotated; added. Reading word counts corrected (64 → 40, 62 → 48). Calendar checked: every weekday + date in the texts matches December 2026; Têt 2027 falls on 6 February." };

require('./_culture')(day);
module.exports = day;
