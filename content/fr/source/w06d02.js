// Week 6 · Day 2 — Telling the time; hearing times and liaison. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-heure', fr: 'heure', pos: 'noun', gender: 'f', article: 'l’', plural: 'heures', ipa: 'œʁ', en: 'hour; time (on the clock)', vi: 'giờ; tiếng (đồng hồ)',
    ex: { fr: 'Il est huit heures.', en: 'It’s eight o’clock.', vi: 'Bây giờ là tám giờ.' }, note: L('The h is silent: une heure [y.nœʁ], deux heures [dø.zœʁ].', 'Chữ h không đọc: une heure [y.nœʁ], deux heures [dø.zœʁ].') },
  { id: 'v-minute', fr: 'minute', pos: 'noun', gender: 'f', article: 'la', plural: 'minutes', ipa: 'mi.nyt', en: 'minute', vi: 'phút',
    ex: { fr: 'Le bus arrive dans cinq minutes.', en: 'The bus arrives in five minutes.', vi: 'Năm phút nữa xe buýt đến.' }, note: null },
  { id: 'v-midi', fr: 'midi', pos: 'noun', gender: 'm', article: 'le', plural: 'midis', ipa: 'mi.di', en: 'noon, midday', vi: 'buổi trưa, 12 giờ trưa',
    ex: { fr: 'Il est midi.', en: 'It’s noon.', vi: 'Bây giờ là mười hai giờ trưa.' }, note: L('Il est midi, not “douze heures” in everyday speech.', 'Trong giao tiếp hằng ngày nói Il est midi, ít khi nói “douze heures”.') },
  { id: 'v-minuit', fr: 'minuit', pos: 'noun', gender: 'm', article: 'le', plural: 'minuits', ipa: 'mi.nɥi', en: 'midnight', vi: 'nửa đêm, 12 giờ đêm',
    ex: { fr: 'Il est minuit : bonne nuit !', en: 'It’s midnight: good night!', vi: 'Nửa đêm rồi: chúc ngủ ngon!' }, note: null },
  { id: 'v-quart', fr: 'quart', pos: 'noun', gender: 'm', article: 'le', plural: 'quarts', ipa: 'kaʁ', en: 'quarter', vi: 'một phần tư; 15 phút',
    ex: { fr: 'Il est trois heures et quart.', en: 'It’s a quarter past three.', vi: 'Bây giờ là ba giờ mười lăm.' }, note: L('et quart = :15; moins le quart = :45 (a quarter to).', 'et quart = :15; moins le quart = :45 (kém mười lăm).') },
  { id: 'v-etdemie', fr: 'et demie', pos: 'expression', ipa: 'e də.mi', en: 'half past', vi: 'rưỡi',
    ex: { fr: 'Il est sept heures et demie.', en: 'It’s half past seven.', vi: 'Bây giờ là bảy giờ rưỡi.' }, note: L('With heure (feminine): et demie. With midi / minuit: et demi.', 'Với heure (giống cái): et demie. Với midi / minuit: et demi.') },
  { id: 'v-apresmidi', fr: 'après-midi', pos: 'noun', gender: 'm', article: 'l’', plural: 'après-midi', ipa: 'a.pʁɛ.mi.di', en: 'afternoon', vi: 'buổi chiều',
    ex: { fr: 'Il est quatre heures de l’après-midi.', en: 'It’s four in the afternoon.', vi: 'Bây giờ là bốn giờ chiều.' }, note: L('Usually masculine: un après-midi.', 'Thường là giống đực: un après-midi.') },
  { id: 'v-quelleheure', fr: 'Il est quelle heure ?', pos: 'expression', ipa: 'i.l‿ɛ kɛ.l‿œʁ', en: 'What time is it?', vi: 'Mấy giờ rồi?',
    ex: { fr: '— Il est quelle heure ? — Il est dix heures.', en: '— What time is it? — It’s ten o’clock.', vi: '— Mấy giờ rồi? — Mười giờ.' }, note: L('More formal: Quelle heure est-il ?', 'Trang trọng hơn: Quelle heure est-il ?') },
];

const day = {
  ...meta(6, 2, 'a1', L('What time is it? Hearing the time', 'Mấy giờ rồi? Nghe giờ')),
  prerequisites: ['fr-a1-w06-d01'],
  outcomes: [
    { id: 'o-tell-time', ...L('Ask and tell the time: et quart, et demie, moins le quart, midi, minuit.', 'Hỏi và nói giờ: et quart, et demie, moins le quart, midi, minuit.') },
    { id: 'o-24h', ...L('Understand times on the 24-hour clock (timetables, films, trains).', 'Hiểu giờ theo hệ 24 giờ (lịch trình, phim, tàu).') },
    { id: 'o-hear-time', ...L('Hear times correctly, including liaison before heures.', 'Nghe đúng giờ, kể cả nối âm trước heures.') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w06d02-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 6, 60: 8 }, outcomes: ['o-tell-time'],
      title: L('New words: the clock', 'Từ mới: đồng hồ'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w06d02-v-match', 'vocabulary', 'time', L('Match each word with its meaning.', 'Nối mỗi từ với nghĩa của nó.'),
          [['l’heure', L('the hour, the time', 'giờ')], ['la minute', L('the minute', 'phút')], ['midi', L('noon', 'trưa')],
           ['minuit', L('midnight', 'nửa đêm')], ['et quart', L('quarter past', 'mười lăm phút')], ['et demie', L('half past', 'rưỡi')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w06d02-v-e1', 'vocabulary', 'time', L('How do you ask the time?', 'Hỏi giờ thế nào?'), ['Tu as quel âge ?', 'Il est quelle heure ?', 'C’est quel jour ?'], 1, L('Il est quelle heure ?', 'Il est quelle heure ?')),
      ],
    },
    {
      id: 'w06d02-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 12, 60: 15 }, outcomes: ['o-tell-time', 'o-24h'],
      title: L('Grammar: telling the time', 'Ngữ pháp: nói giờ'),
      grammarTopic: { id: 'g-time', level: 'a1', title: L('Telling the time; à + time', 'Nói giờ; à + giờ') },
      steps: [
        info('w06d02-g-i1', L('Il est … heures', 'Il est … heures'), [
          { t: 'objective', text: L('By the end of this lesson you can tell the time and understand times in timetables.', 'Cuối bài, bạn có thể nói giờ và hiểu giờ trong các lịch trình.') },
          { t: 'table', head: [L('Clock', 'Đồng hồ'), L('Everyday French', 'Tiếng Pháp hằng ngày')], rows: [
            ['1 h', 'Il est une heure.'], ['3 h', 'Il est trois heures.'], ['3 h 15', 'Il est trois heures et quart.'],
            ['3 h 30', 'Il est trois heures et demie.'], ['3 h 45', 'Il est quatre heures moins le quart.'], ['3 h 50', 'Il est quatre heures moins dix.'],
            ['3 h 10', 'Il est trois heures dix.'], ['12 h', 'Il est midi. / Il est minuit.'], ['12 h 30', 'Il est midi et demi.']] },
          { t: 'tip', text: L('After half past, French counts down to the next hour: 3 h 45 is “four hours minus the quarter”. Always say heure(s) after the number: Il est huit heures, not “Il est huit”.', 'Sau giờ rưỡi, tiếng Pháp đếm lùi về giờ tiếp theo: 3 h 45 là “bốn giờ trừ mười lăm phút”. Luôn nói heure(s) sau con số: Il est huit heures, không nói “Il est huit”.') },
          { t: 'p', text: L('To make clear which part of the day: du matin (in the morning), de l’après-midi, du soir. Il est huit heures du soir.', 'Để rõ là buổi nào trong ngày: du matin (buổi sáng), de l’après-midi (buổi chiều), du soir (buổi tối). Il est huit heures du soir.') },
        ]),
        info('w06d02-g-i2', L('Timetables: the 24-hour clock', 'Lịch trình: hệ 24 giờ'), [
          { t: 'tip', text: L('French writes times with h: 9 h, 9 h 15, 14 h 30 (also 14h30). A colon (14:30) is mostly seen on digital screens.', 'Tiếng Pháp viết giờ với chữ h: 9 h, 9 h 15, 14 h 30 (hoặc 14h30). Dấu hai chấm (14:30) chủ yếu thấy trên màn hình điện tử.') },
          { t: 'p', text: L('Timetables, films, shops and trains use the 24-hour clock, with plain minutes and no et quart / et demie: 14 h 30 = quatorze heures trente; 20 h 15 = vingt heures quinze.', 'Lịch trình, phim, cửa hàng và tàu dùng hệ 24 giờ, đọc phút bình thường, không dùng et quart / et demie: 14 h 30 = quatorze heures trente; 20 h 15 = vingt heures quinze.') },
          { t: 'examples', rows: [
            ['Le film est à vingt heures trente.', L('The film is at 8:30 p.m.', 'Phim chiếu lúc 20 giờ 30.')],
            ['Le cours commence à dix-huit heures.', L('The class starts at 6 p.m.', 'Lớp bắt đầu lúc 18 giờ.')],
            ['À quelle heure ? — À neuf heures.', L('At what time? — At nine.', 'Lúc mấy giờ? — Lúc chín giờ.')]] },
          { t: 'mistakes', rows: [
            ['Il est huit.', 'Il est huit heures.', L('Always say heure(s).', 'Luôn nói heure(s).')],
            ['Il est trois heures et quarante-cinq.', 'Il est quatre heures moins le quart.', L('In everyday speech, count down after the half hour.', 'Trong giao tiếp hằng ngày, đếm lùi sau giờ rưỡi.')],
            ['Il est une heures.', 'Il est une heure.', L('une heure: singular.', 'une heure: số ít.')]] },
        ]),
        mcq('w06d02-g-e1', 'grammar', 'time', L('7 h 30 = Il est sept heures …', '7 h 30 = Il est sept heures …'), ['et quart', 'et demie', 'moins le quart'], 1, L(':30 = et demie.', ':30 = et demie.')),
        mcq('w06d02-g-e2', 'grammar', 'time', L('5 h 45 = Il est …', '5 h 45 = Il est …'), ['cinq heures moins le quart', 'six heures et quart', 'six heures moins le quart'], 2, L('Count down to six: six heures moins le quart.', 'Đếm lùi về sáu giờ: six heures moins le quart.')),
        text('w06d02-g-e3', 'grammar', 'time', L('Write 9 h 15 in words: Il est neuf heures ___.', 'Viết 9 h 15 bằng chữ: Il est neuf heures ___.'), ['et quart', 'quinze'], L('et quart (or, more formally, quinze).', 'et quart (hoặc trang trọng hơn: quinze).'), { frame: 'Il est neuf heures ___.' }),
        text('w06d02-g-e4', 'grammar', 'time', L('Write 12 h (daytime) in French: Il est ___.', 'Viết 12 h (ban ngày) bằng tiếng Pháp: Il est ___.'), ['midi', 'douze heures'], L('Il est midi.', 'Il est midi.'), { frame: 'Il est ___.' }),
        text('w06d02-g-e5', 'grammar', 'time', L('Translate: “It’s one o’clock.”', 'Dịch: “Bây giờ là một giờ.”'), ['Il est une heure.'], L('une heure — singular, feminine.', 'une heure — số ít, giống cái.')),
        mcq('w06d02-g-e6', 'grammar', 'time', L('A train timetable says 16 h 30. The station announcement says:', 'Bảng giờ tàu ghi 16 h 30. Loa thông báo ở nhà ga nói:'), ['seize heures trente', 'quatre heures et demie', 'seize heures et demie'], 0, L('24-hour clock: seize heures trente.', 'Hệ 24 giờ: seize heures trente.')),
        order('w06d02-g-e7', 'grammar', 'time', L('Put the words in order: “The film is at eight o’clock.”', 'Sắp xếp các từ: “Phim chiếu lúc tám giờ.”'),
          ['Le', 'film', 'est', 'à', 'huit', 'heures'], L('Le film est à huit heures. — à + time.', 'Le film est à huit heures. — à + giờ.'), ['heures', 'à', 'Le', 'huit', 'film', 'est']),
      ],
    },
    {
      id: 'w06d02-listen', type: 'listening', skill: 'listening', minutes: { 45: 17, 60: 22 }, outcomes: ['o-hear-time', 'o-24h', 'o-tell-time'],
      title: L('Listening: times and timetables', 'Nghe: giờ và lịch trình'),
      steps: [
        info('w06d02-l-i1', L('Liaison before heures', 'Nối âm trước heures'), [
          { t: 'p', text: L('heure starts with a silent h, so the number links to it — and some numbers change their last sound.', 'heure bắt đầu bằng h câm, nên số được nối âm vào — và một số số đổi âm cuối.') },
          { t: 'say', items: [['une heure', 'y.nœʁ'], ['deux heures', 'dø.zœʁ'], ['trois heures', 'tʁwa.zœʁ'], ['six heures', 'si.zœʁ'], ['neuf heures', 'nœ.vœʁ'], ['dix heures', 'di.zœʁ'], ['vingt heures', 'vɛ̃.tœʁ']] },
          { t: 'tip', text: L('Same changes as with ans (week 2): s and x sound [z], and the f of neuf sounds [v].', 'Giống như với ans (tuần 2): s và x đọc là [z], và f của neuf đọc là [v].') },
        ]),
        mcq('w06d02-l-q1', 'listening', 'time', L('Listen. What time is it?', 'Nghe. Mấy giờ rồi?'), ['2 h', '12 h', '10 h'], 0, L('[dø.zœʁ]: deux heures.', '[dø.zœʁ]: deux heures.'), { audio: 'Il est deux heures.' }),
        mcq('w06d02-l-q2', 'listening', 'time', L('Listen. What time is it?', 'Nghe. Mấy giờ rồi?'), ['9 h', '5 h', '1 h'], 0, L('[nœ.vœʁ]: neuf heures.', '[nœ.vœʁ]: neuf heures.'), { audio: 'Il est neuf heures.' }),
        mcq('w06d02-l-q3', 'listening', 'time', L('Listen. What time is it?', 'Nghe. Mấy giờ rồi?'), ['6 h 15', '5 h 45', '6 h 45'], 1, L('six heures moins le quart = 5 h 45.', 'six heures moins le quart = 5 h 45.'), { audio: 'Il est six heures moins le quart.' }),
        { id: 'w06d02-l-d1', kind: 'dialogue', heading: L('A call to Hanoi', 'Cuộc gọi về Hà Nội'), context: L('On a Sunday in December, Linh phones her brother Nam.', 'Một ngày Chủ nhật tháng Mười Hai, Linh gọi điện cho em trai Nam.'), lines: [
          { sp: 'Nam', fr: 'Allô, Linh ? Il est quelle heure à Lyon ?', en: 'Hello, Linh? What time is it in Lyon?', vi: 'Alô, chị Linh à? Ở Lyon mấy giờ rồi?' },
          { sp: 'Linh', fr: 'Il est deux heures de l’après-midi. Et à Hanoï ?', en: 'It’s two in the afternoon. And in Hanoi?', vi: 'Hai giờ chiều. Còn ở Hà Nội?' },
          { sp: 'Nam', fr: 'Ici, il est huit heures du soir. Maman prépare le dîner !', en: 'Here, it’s eight in the evening. Mum is making dinner!', vi: 'Ở đây tám giờ tối rồi. Mẹ đang nấu bữa tối!' },
          { sp: 'Linh', fr: 'Six heures de différence… Tu téléphones dimanche prochain, à la même heure ?', en: 'Six hours’ difference… Will you call next Sunday, at the same time?', vi: 'Lệch nhau sáu tiếng… Chủ nhật tuần sau em gọi vào giờ này nhé?' },
          { sp: 'Nam', fr: 'D’accord ! À dimanche !', en: 'OK! See you on Sunday!', vi: 'Vâng! Hẹn chị Chủ nhật!' }],
          glossary: [['Allô ?', L('Hello? (normally only on the phone)', 'Alô? (thường chỉ dùng khi nói điện thoại)')], ['dimanche prochain', L('next Sunday', 'Chủ nhật tuần sau')], ['à la même heure', L('at the same time', 'vào cùng giờ')], ['le dîner', L('dinner (day 4)', 'bữa tối (ngày 4)')]] },
        mcq('w06d02-l-q4', 'listening', 'time', L('What time is it in Lyon?', 'Ở Lyon mấy giờ?'), ['8 p.m.', '2 p.m.', '6 a.m.'], 1, L('deux heures de l’après-midi.', 'deux heures de l’après-midi.'), { optionsVi: ['8 giờ tối', '2 giờ chiều', '6 giờ sáng'] }),
        mcq('w06d02-l-q5', 'listening', 'time', L('What is the time difference?', 'Hai nơi lệch nhau bao nhiêu giờ?'), ['Six hours', 'Two hours', 'Eight hours'], 0,
          L('Six heures de différence. (In winter Hanoi is six hours ahead of France; five in the French summer.)', 'Six heures de différence. (Mùa đông Hà Nội đi trước Pháp sáu tiếng; mùa hè ở Pháp thì năm tiếng.)'), { optionsVi: ['Sáu tiếng', 'Hai tiếng', 'Tám tiếng'] }),
        { id: 'w06d02-l-d2', kind: 'dialogue', heading: L('Which showing?', 'Suất chiếu nào?'), context: L('Hugo and Léa look at cinema times on Hugo’s phone.', 'Hugo và Léa xem giờ chiếu phim trên điện thoại của Hugo.'), lines: [
          { sp: 'Léa', fr: 'Le film est à quelle heure ?', en: 'What time is the film?', vi: 'Phim chiếu lúc mấy giờ?' },
          { sp: 'Hugo', fr: 'À dix-neuf heures quinze ou à vingt et une heures trente.', en: 'At 7:15 p.m. or at 9:30 p.m.', vi: 'Lúc 19 giờ 15 hoặc 21 giờ 30.' },
          { sp: 'Léa', fr: 'Vingt et une heures trente, c’est tard. Je travaille demain matin.', en: '9:30 p.m. is late. I’m working tomorrow morning.', vi: '21 giờ 30 thì muộn quá. Sáng mai mình đi làm.' },
          { sp: 'Hugo', fr: 'Alors, dix-neuf heures quinze. Rendez-vous au cinéma à sept heures ?', en: 'So, 7:15. Meet at the cinema at seven?', vi: 'Vậy thì 19 giờ 15. Hẹn nhau ở rạp lúc bảy giờ nhé?' },
          { sp: 'Léa', fr: 'Parfait !', en: 'Perfect!', vi: 'Tuyệt!' }],
          glossary: [['tard', L('late', 'muộn')], ['demain matin', L('tomorrow morning', 'sáng mai')], ['Rendez-vous à…', L('Let’s meet at…', 'Hẹn gặp lúc…')]] },
        mcq('w06d02-l-q6', 'listening', 'time', L('Which showing do they choose?', 'Họ chọn suất chiếu nào?'), ['9:30 p.m.', '7 p.m.', '7:15 p.m.'], 2, L('Alors, dix-neuf heures quinze.', 'Alors, dix-neuf heures quinze.'), { optionsVi: ['21 giờ 30', '19 giờ', '19 giờ 15'] }),
        mcq('w06d02-l-q7', 'listening', 'time', L('Why not the later film?', 'Tại sao không xem suất muộn hơn?'), ['It’s too expensive', 'Léa works tomorrow morning', 'Hugo doesn’t like it'], 1,
          L('Je travaille demain matin.', 'Je travaille demain matin.'), { optionsVi: ['Đắt quá', 'Sáng mai Léa đi làm', 'Hugo không thích'] }),
        dictation('w06d02-l-dict1', 'Il est neuf heures et demie.', L('neuf heures [nœ.vœʁ]; et demie with -e (heure is feminine).', 'neuf heures [nœ.vœʁ]; et demie có -e (heure là giống cái).')),
        dictation('w06d02-l-dict2', 'Le film est à vingt heures.', L('à + time; vingt heures [vɛ̃.tœʁ].', 'à + giờ; vingt heures [vɛ̃.tœʁ].'), ['Le film est à 20 heures.', 'Le film est à 20 h.']),
      ],
    },
    {
      id: 'w06d02-produce', type: 'production', skill: 'speaking', minutes: { 45: 5, 60: 7 }, outcomes: ['o-tell-time'],
      title: L('Speaking and writing: the time', 'Nói và viết: giờ giấc'),
      steps: [
        { id: 'w06d02-s1', kind: 'speak', skill: 'speaking',
          prompt: L('Someone in the street asks you the time. Look at your phone and answer politely.', 'Một người trên phố hỏi giờ bạn. Nhìn điện thoại và trả lời lịch sự.'),
          question: 'Excusez-moi, il est quelle heure, s’il vous plaît ?', reference: 'Il est trois heures et quart.' },
        { id: 'w06d02-w1', kind: 'write', skill: 'writing', optional45: true,
          prompt: L('Write the time now in your city and in another city (two sentences), like Linh and Nam.', 'Viết giờ hiện tại ở thành phố của bạn và ở một thành phố khác (hai câu), giống Linh và Nam.'),
          model: 'À Lyon, il est neuf heures du matin. À Hanoï, il est trois heures de l’après-midi.',
          hints: [
            { re: '\\bil est [a-zé-]+ heures?\\b|\\bil est (midi|minuit)\\b', label: L('il est + time.', 'Đã có il est + giờ.'), miss: L('Use il est + number + heure(s).', 'Dùng il est + số + heure(s).') },
            { re: '\\b(du matin|de l[’\']après-midi|du soir)\\b', label: L('Part of the day.', 'Đã có buổi trong ngày.'), miss: L('Add du matin, de l’après-midi or du soir.', 'Thêm du matin, de l’après-midi hoặc du soir.') }],
          checklist: [L('heure(s) after the number.', 'heure(s) sau con số.'), L('une heure (singular), deux heures (plural).', 'une heure (số ít), deux heures (số nhiều).')] },
      ],
    },
    {
      id: 'w06d02-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 5, 60: 8 }, outcomes: ['o-tell-time'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        match('w06d02-c1', 'grammar', 'time', L('Match each time with its French.', 'Nối mỗi giờ với tiếng Pháp.'),
          [['8 h 15', L('huit heures et quart', 'huit heures et quart')], ['8 h 30', L('huit heures et demie', 'huit heures et demie')], ['7 h 45', L('huit heures moins le quart', 'huit heures moins le quart')], ['0 h', L('minuit', 'minuit')]],
          L('et quart, et demie, moins le quart, minuit.', 'et quart, et demie, moins le quart, minuit.')),
        text('w06d02-c2', 'grammar', 'time', L('Write 12 h 30 (daytime) in words: Il est ___.', 'Viết 12 h 30 (ban ngày) bằng chữ: Il est ___.'), ['midi et demi', 'midi et demie', 'midi trente', 'douze heures trente'], L('midi et demi (midi is masculine; et demie is also often seen).', 'midi et demi (midi là giống đực; et demie cũng hay gặp).'), { frame: 'Il est ___.' }),
        mcq('w06d02-c3', 'vocabulary', 'numbers', L('Review from day 1: quatre-vingt-six = ?', 'Ôn ngày 1: quatre-vingt-six = ?'), ['76', '96', '86'], 2, L('4 × 20 + 6 = 86.', '4 × 20 + 6 = 86.')),
      ],
    },
  ],
};

day.provenance.created = '2026-11-30';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-11-30', by: 'Claude (AI acting as French teacher) + automated QA', notes: "Times written 3:15 changed to the French notation 3 h 15 throughout, with a note; English sentences keep 7:15 p.m. Checked: midi et demi (et demie accepted), liaison before heures (neuf heures [nœvœʁ]), and the Lyon–Hanoi time difference (6 hours in winter, 5 in the French summer)." };

require('./_culture')(day);
module.exports = day;
