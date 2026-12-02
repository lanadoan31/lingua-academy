// Week 12 · Day 2 — Listening to announcements and phone messages; the sounds of A1 (review). AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-train', fr: 'train', pos: 'noun', gender: 'm', article: 'le', plural: 'trains', ipa: 'tʁɛ̃', en: 'train', vi: 'tàu hỏa',
    ex: { fr: 'Je prends le train pour Annecy.', en: 'I’m taking the train to Annecy.', vi: 'Tôi đi tàu đến Annecy.' }, note: L('en train = by train (like en bus, week 9).', 'en train = bằng tàu hỏa (giống en bus, tuần 9).') },
  { id: 'v-voie', fr: 'voie', pos: 'noun', gender: 'f', article: 'la', plural: 'voies', ipa: 'vwa', en: 'track, platform (number or letter)', vi: 'đường ray, sân ga (số hoặc chữ)',
    ex: { fr: 'Le train pour Paris ? Voie B.', en: 'The train to Paris? Platform B.', vi: 'Chuyến tàu đi Paris à? Đường ray B.' }, note: L('Station boards and announcements give the voie: voie 3, voie B.', 'Bảng giờ tàu và thông báo ở ga cho biết voie: voie 3, voie B.') },
  { id: 'v-retard', fr: 'retard', pos: 'noun', gender: 'm', article: 'le', plural: 'retards', ipa: 'ʁə.taʁ', en: 'delay', vi: 'sự chậm trễ',
    ex: { fr: 'Le train a vingt minutes de retard.', en: 'The train is twenty minutes late.', vi: 'Tàu bị chậm hai mươi phút.' }, note: L('avoir … minutes de retard = to be … minutes late. You know être en retard (week 11).', 'avoir … minutes de retard = bị chậm … phút. Bạn đã biết être en retard (tuần 11).') },
  { id: 'v-annule', fr: 'annulé / annulée', pos: 'adjective', ipa: 'a.ny.le', en: 'cancelled', vi: 'bị huỷ',
    ex: { fr: 'Le cours de jeudi est annulé.', en: 'Thursday’s class is cancelled.', vi: 'Buổi học thứ năm bị huỷ.' }, note: L('Agrees like an adjective: le train est annulé, la réunion est annulée.', 'Hòa hợp như tính từ: le train est annulé, la réunion est annulée.') },
  { id: 'v-annonce', fr: 'annonce', pos: 'noun', gender: 'f', article: 'l’', plural: 'annonces', ipa: 'a.nɔ̃s', en: 'announcement; advertisement', vi: 'thông báo; quảng cáo',
    ex: { fr: 'Écoutez l’annonce !', en: 'Listen to the announcement!', vi: 'Hãy nghe thông báo!' }, note: L('une petite annonce = a small ad (day 3).', 'une petite annonce = rao vặt (ngày 3).') },
  { id: 'v-message', fr: 'message', pos: 'noun', gender: 'm', article: 'le', plural: 'messages', ipa: 'me.saʒ', en: 'message', vi: 'tin nhắn, lời nhắn',
    ex: { fr: 'J’ai un message de Léa.', en: 'I have a message from Léa.', vi: 'Tôi có một tin nhắn của Léa.' }, note: L('Masculine, although it ends in -e: most words in -age are masculine (le fromage, le voyage), but a few are feminine (la page, la plage, l’image).', 'Giống đực dù kết thúc bằng -e: phần lớn từ có đuôi -age là giống đực (le fromage, le voyage), nhưng vài từ là giống cái (la page, la plage, l’image).') },
  { id: 'v-rappeler', fr: 'rappeler', pos: 'verb', ipa: 'ʁa.ple', en: 'to call back', vi: 'gọi lại',
    conj: L('je rappelle, tu rappelles, il/elle/on rappelle, nous rappelons, vous rappelez, ils/elles rappellent', 'je rappelle, tu rappelles, il/elle/on rappelle, nous rappelons, vous rappelez, ils/elles rappellent'),
    ex: { fr: 'Merci de rappeler le cabinet.', en: 'Please call the surgery back.', vi: 'Vui lòng gọi lại cho phòng khám.' }, note: L('Like appeler: ll when the ending is silent (je rappelle), one l in nous and vous.', 'Giống appeler: ll khi đuôi câm (je rappelle), một chữ l với nous và vous.') },
  { id: 'v-provenance', fr: 'en provenance de', pos: 'expression', ipa: 'ɑ̃ pʁɔv.nɑ̃s də', en: 'coming from (trains, planes)', vi: 'đến từ (tàu, máy bay)',
    ex: { fr: 'le train en provenance d’Annecy', en: 'the train from Annecy', vi: 'chuyến tàu từ Annecy đến' }, note: L('Formal: you hear it in stations and airports.', 'Trang trọng: bạn nghe ở nhà ga và sân bay.') },
  { id: 'v-destination', fr: 'à destination de', pos: 'expression', ipa: 'a dɛs.ti.na.sjɔ̃ də', en: 'going to (trains, planes)', vi: 'đi đến (tàu, máy bay)',
    ex: { fr: 'le train à destination de Paris', en: 'the train to Paris', vi: 'chuyến tàu đi Paris' }, note: null },
];

const day = {
  ...meta(12, 2, 'a1', L('Listen carefully: announcements, messages and the sounds of A1', 'Nghe kỹ: thông báo, lời nhắn và các âm của A1')),
  prerequisites: ['fr-a1-w12-d01'],
  outcomes: [
    { id: 'o-w12-announce', ...L('Understand the key information in station announcements and phone messages: times, places, changes.', 'Hiểu thông tin chính trong thông báo ở nhà ga và lời nhắn điện thoại: giờ, địa điểm, thay đổi.') },
    { id: 'o-w12-sounds', ...L('Hear and say the sounds of A1: u / ou, nasal vowels, le / les, silent endings and liaison.', 'Nghe và nói các âm của A1: u / ou, nguyên âm mũi, le / les, đuôi câm và nối âm.') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w12d02-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 5, 60: 7 }, outcomes: ['o-w12-announce'],
      title: L('New words: trains and messages', 'Từ mới: tàu hỏa và lời nhắn'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w12d02-v-match', 'vocabulary', 'announcements', L('Match each word with its meaning.', 'Nối mỗi từ với nghĩa của nó.'),
          [['le retard', L('the delay', 'sự chậm trễ')], ['la voie', L('the platform', 'đường ray')], ['annulé', L('cancelled', 'bị huỷ')],
           ['rappeler', L('to call back', 'gọi lại')], ['l’annonce', L('the announcement', 'thông báo')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w12d02-v-e1', 'vocabulary', 'announcements', L('“The train from Annecy” is…', '“Chuyến tàu từ Annecy đến” là…'), ['le train à destination d’Annecy', 'le train de la voie Annecy', 'le train en provenance d’Annecy'], 2, L('en provenance de = coming from; à destination de = going to.', 'en provenance de = đến từ; à destination de = đi đến.')),
      ],
    },
    {
      id: 'w12d02-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 7, 60: 9 }, outcomes: ['o-w12-announce'],
      title: L('How announcements and messages work', 'Cách thông báo và lời nhắn được nói'),
      grammarTopic: { id: 'g-announcements', level: 'a1', title: L('Announcements and phone messages: key structures', 'Thông báo và lời nhắn điện thoại: các cấu trúc chính') },
      steps: [
        info('w12d02-g-i1', L('Listen for four things', 'Nghe bốn điều'), [
          { t: 'objective', text: L('By the end of this lesson you can catch the time, the place and the change in a short announcement or message, even if you don’t understand every word.', 'Cuối bài, bạn có thể nắm được giờ, địa điểm và sự thay đổi trong một thông báo hay lời nhắn ngắn, dù không hiểu hết từng từ.') },
          { t: 'p', text: L('Announcements and phone messages follow a pattern. Before you listen, ask: Who? What? When (time, day)? Where (place, platform)? Then listen for those words only.', 'Thông báo và lời nhắn điện thoại theo một khuôn mẫu. Trước khi nghe, hãy hỏi: Ai? Cái gì? Khi nào (giờ, ngày)? Ở đâu (địa điểm, đường ray)? Sau đó chỉ nghe những từ đó.') },
          { t: 'table', head: [L('You hear', 'Bạn nghe'), L('It means', 'Nghĩa là')], rows: [
            ['Ici le cabinet du docteur Morel.', L('This is Dr Morel’s surgery. (who is calling)', 'Đây là phòng khám của bác sĩ Morel. (ai gọi)')],
            ['C’est Léa.', L('It’s Léa. (a friend calling)', 'Léa đây. (một người bạn gọi)')],
            ['Le train a vingt minutes de retard.', L('The train is twenty minutes late.', 'Tàu bị chậm hai mươi phút.')],
            ['Le rendez-vous est annulé.', L('The appointment is cancelled.', 'Cuộc hẹn bị huỷ.')],
            ['Merci de rappeler le 04 78 29 15 63.', L('Please call back on 04 78 29 15 63.', 'Vui lòng gọi lại số 04 78 29 15 63.')]] },
          { t: 'tip', text: L('Merci de + infinitive (week 11, on signs) is a polite instruction: Merci de rappeler = Please call back.', 'Merci de + nguyên mẫu (tuần 11, trên biển báo) là lời yêu cầu lịch sự: Merci de rappeler = Vui lòng gọi lại.') },
          { t: 'tip', text: L('French phone numbers are read in pairs: 04 78 29 15 63 = zéro quatre, soixante-dix-huit, vingt-neuf, quinze, soixante-trois.', 'Số điện thoại Pháp được đọc theo cặp: 04 78 29 15 63 = zéro quatre, soixante-dix-huit, vingt-neuf, quinze, soixante-trois.') },
        ]),
        mcq('w12d02-g-e1', 'grammar', 'announcements', L('Le train … quinze minutes de retard.', 'Le train … quinze minutes de retard.'), ['est', 'fait', 'a'], 2, L('avoir … minutes de retard.', 'avoir … minutes de retard.')),
        text('w12d02-g-e2', 'grammar', 'announcements', L('Complete (agreement): La réunion est ___. (annulé)', 'Hoàn thành (hòa hợp): La réunion est ___. (annulé)'), ['annulée'], L('réunion is feminine: annulée.', 'réunion là giống cái: annulée.'), { frame: 'La réunion est ___.' }),
        mcq('w12d02-g-e3', 'grammar', 'announcements', L('A polite written instruction: “Please call back.”', 'Lời yêu cầu lịch sự: “Vui lòng gọi lại.”'), ['Merci de rappeler.', 'Merci rappeler.', 'Merci à rappeler.'], 0, L('Merci de + infinitive.', 'Merci de + nguyên mẫu.')),
        text('w12d02-g-e4', 'grammar', 'announcements', L('Complete with rappeler: Je ___ demain matin.', 'Hoàn thành với rappeler: Je ___ demain matin.'), ['rappelle'], L('je rappelle — ll, the -e is silent.', 'je rappelle — ll, đuôi -e câm.'), { frame: 'Je ___ demain matin.' }),
      ],
    },
    {
      id: 'w12d02-listen', type: 'listening', skill: 'listening', minutes: { 45: 15, 60: 20 }, outcomes: ['o-w12-announce'],
      title: L('Listening: at the station and on the phone', 'Nghe: ở nhà ga và qua điện thoại'),
      steps: [
        { id: 'w12d02-l-d1', kind: 'dialogue', heading: L('Gare de la Part-Dieu', 'Gare de la Part-Dieu'), context: L('Sunday evening, 3 January. Hugo is better and is waiting for Léa, who is coming back from her parents’ home in Annecy. First an announcement, then a voice message from Léa.', 'Tối chủ nhật, ngày 3 tháng một. Hugo đã khỏe và đang đợi Léa, người đang trở về từ nhà bố mẹ ở Annecy. Đầu tiên là một thông báo, sau đó là lời nhắn thoại của Léa.'), lines: [
          { sp: 'Annonce', fr: 'Mesdames et messieurs, le train en provenance d’Annecy, prévu à 18 h 12, a environ vingt minutes de retard. Merci de votre compréhension.', en: 'Ladies and gentlemen, the train from Annecy, due at 18:12, is about twenty minutes late. Thank you for your understanding.', vi: 'Thưa quý khách, chuyến tàu từ Annecy, dự kiến đến lúc 18 giờ 12, bị chậm khoảng hai mươi phút. Cảm ơn quý khách đã thông cảm.' },
          { sp: 'Léa', fr: 'Salut Hugo, c’est Léa. Le train a du retard, je suis désolée ! J’arrive vers 18 h 35. On se retrouve devant la sortie, d’accord ? Bisous !', en: 'Hi Hugo, it’s Léa. The train is late, I’m sorry! I’ll be there around 18:35. Let’s meet in front of the exit, OK? Love!', vi: 'Chào Hugo, Léa đây. Tàu bị chậm, mình xin lỗi nhé! Mình đến khoảng 18 giờ 35. Mình gặp nhau trước cửa ra nhé? Hôn cậu!' }],
          glossary: [['Mesdames et messieurs', L('Ladies and gentlemen', 'Thưa quý ông quý bà')], ['prévu à', L('due at, planned for', 'dự kiến lúc')], ['environ', L('about, approximately', 'khoảng')], ['vers 18 h 35', L('at around 18:35', 'vào khoảng 18 giờ 35')], ['la sortie', L('the exit', 'cửa ra')]] },
        mcq('w12d02-l-q1', 'listening', 'announcements', L('Where is the train coming from?', 'Chuyến tàu đến từ đâu?'), ['Paris', 'Annecy', 'Grenoble'], 1, L('le train en provenance d’Annecy.', 'le train en provenance d’Annecy.')),
        mcq('w12d02-l-q2', 'listening', 'time', L('How late is the train?', 'Tàu bị chậm bao lâu?'), ['About 20 minutes', 'About 12 minutes', 'About 35 minutes'], 0, L('environ vingt minutes de retard.', 'environ vingt minutes de retard.'), { optionsVi: ['Khoảng 20 phút', 'Khoảng 12 phút', 'Khoảng 35 phút'] }),
        mcq('w12d02-l-q3', 'listening', 'announcements', L('Where does Léa want to meet Hugo?', 'Léa muốn gặp Hugo ở đâu?'), ['On the platform', 'At the café', 'In front of the exit'], 2, L('devant la sortie.', 'devant la sortie.'), { optionsVi: ['Trên sân ga', 'Ở quán cà phê', 'Trước cửa ra'] }),
        { id: 'w12d02-l-d2', kind: 'dialogue', heading: L('Un message pour Minh', 'Un message pour Minh'), context: L('Monday 4 January. Minh listens to his voicemail.', 'Thứ hai, ngày 4 tháng một. Minh nghe hộp thư thoại.'), lines: [
          { sp: 'Secrétaire', fr: 'Bonjour monsieur Tran, ici le cabinet du docteur Morel. Votre rendez-vous du jeudi 7 janvier à 10 h est annulé : le docteur est malade.', en: 'Hello Mr Tran, this is Dr Morel’s surgery. Your appointment on Thursday 7 January at 10:00 is cancelled: the doctor is ill.', vi: 'Chào anh Tran, đây là phòng khám của bác sĩ Morel. Cuộc hẹn của anh vào thứ năm ngày 7 tháng một lúc 10 giờ bị huỷ: bác sĩ bị ốm.' },
          { sp: 'Secrétaire', fr: 'Le docteur peut vous voir le vendredi 8 janvier à 16 h 30. Merci de rappeler le 04 78 29 15 63. Bonne journée !', en: 'The doctor can see you on Friday 8 January at 16:30. Please call back on 04 78 29 15 63. Have a nice day!', vi: 'Bác sĩ có thể khám cho anh vào thứ sáu ngày 8 tháng một lúc 16 giờ 30. Vui lòng gọi lại số 04 78 29 15 63. Chúc anh một ngày tốt lành!' }],
          glossary: [['le cabinet', L('the (doctor’s) surgery, practice', 'phòng khám')], ['malade', L('ill, sick', 'ốm, bệnh')], ['vous voir', L('see you', 'gặp anh/chị')]] },
        mcq('w12d02-l-q4', 'listening', 'announcements', L('Why is Minh’s appointment cancelled?', 'Tại sao cuộc hẹn của Minh bị huỷ?'), ['The doctor is ill', 'The doctor is on holiday', 'Minh is late'], 0, L('le docteur est malade.', 'le docteur est malade.'), { optionsVi: ['Bác sĩ bị ốm', 'Bác sĩ đi nghỉ', 'Minh đến muộn'] }),
        mcq('w12d02-l-q5', 'listening', 'dates', L('What is the new appointment?', 'Cuộc hẹn mới là khi nào?'), ['Thursday 7 January, 10:00', 'Friday 8 January, 10:30', 'Friday 8 January, 16:30'], 2, L('le vendredi 8 janvier à 16 h 30.', 'le vendredi 8 janvier à 16 h 30.'), { optionsVi: ['Thứ năm 7 tháng một, 10 giờ', 'Thứ sáu 8 tháng một, 10 giờ 30', 'Thứ sáu 8 tháng một, 16 giờ 30'] }),
        mcq('w12d02-l-q6', 'listening', 'numbers', L('Which number must Minh call?', 'Minh phải gọi số nào?'), ['04 78 29 15 63', '04 68 29 15 73', '04 78 39 15 63'], 0, L('zéro quatre, soixante-dix-huit, vingt-neuf, quinze, soixante-trois.', 'zéro quatre, soixante-dix-huit, vingt-neuf, quinze, soixante-trois.')),
        { id: 'w12d02-l-d3', kind: 'dialogue', heading: L('Le message de Mme Dubois', 'Le message de Mme Dubois'), context: L('Tuesday evening. Mme Dubois leaves a voice message for her class.', 'Tối thứ ba. Cô Dubois để lại lời nhắn thoại cho lớp.'), lines: [
          { sp: 'Mme Dubois', fr: 'Bonsoir à tous, c’est Claire Dubois. Demain, mercredi, c’est le petit test, en salle 12, à 18 h 30. Apportez un stylo et votre cahier. Le test dure une heure. Et n’oubliez pas : pas de téléphone pendant le test ! À demain !', en: 'Good evening everyone, it’s Claire Dubois. Tomorrow, Wednesday, is the little test, in room 12, at 18:30. Bring a pen and your exercise book. The test lasts an hour. And don’t forget: no phones during the test! See you tomorrow!', vi: 'Chào cả lớp, cô Claire Dubois đây. Ngày mai, thứ tư, là bài kiểm tra nhỏ, ở phòng 12, lúc 18 giờ 30. Các em mang theo bút và vở nhé. Bài kiểm tra kéo dài một tiếng. Và đừng quên: không dùng điện thoại trong giờ kiểm tra! Hẹn gặp ngày mai!' }],
          glossary: [['dure', L('lasts (durer)', 'kéo dài (durer)')], ['pendant le test', L('during the test', 'trong giờ kiểm tra')]] },
        mcq('w12d02-l-q7', 'listening', 'announcements', L('What must the students bring?', 'Học viên phải mang theo gì?'), ['A pen and their phone', 'A pen and their exercise book', 'A book and a dictionary'], 1, L('Apportez un stylo et votre cahier.', 'Apportez un stylo et votre cahier.'), { optionsVi: ['Bút và điện thoại', 'Bút và vở', 'Sách và từ điển'] }),
        mcq('w12d02-l-q8', 'listening', 'time', L('How long is the test?', 'Bài kiểm tra kéo dài bao lâu?'), ['30 minutes', 'One hour', 'Until 18:30'], 1, L('Le test dure une heure.', 'Le test dure une heure.'), { optionsVi: ['30 phút', 'Một tiếng', 'Đến 18 giờ 30'] }),
        dictation('w12d02-l-dict1', 'Le train a vingt minutes de retard.', L('vingt: silent g and t; minutes with -s; de retard.', 'vingt: g và t câm; minutes có -s; de retard.')),
      ],
    },
    {
      id: 'w12d02-pron', type: 'pronunciation', skill: 'pronunciation', minutes: { 45: 8, 60: 10 }, outcomes: ['o-w12-sounds'],
      title: L('Pronunciation: the sounds of A1', 'Phát âm: các âm của A1'),
      steps: [
        info('w12d02-p-i1', L('Five sound contrasts to master', 'Năm cặp âm cần nắm vững'), [
          { t: 'table', head: [L('Contrast', 'Đối lập'), L('Examples', 'Ví dụ'), L('Tip', 'Mẹo')], rows: [
            ['[y] / [u]', 'la rue / la roue, tu / tout', L('[y]: say [i] with round lips; [u] like Vietnamese u.', '[y]: nói [i] với môi tròn; [u] giống u trong tiếng Việt.')],
            ['[ə] / [e]', 'le livre / les livres', L('The article tells you singular or plural.', 'Mạo từ cho biết số ít hay số nhiều.')],
            ['[ɔ̃] / [ɔn]', 'bon / bonne', L('A pronounced n after the vowel: no nasal.', 'Có âm n được đọc sau nguyên âm: không đọc mũi.')],
            [L('silent endings', 'đuôi câm'), 'il parle / ils parlent', L('Same sound: listen to the rest of the sentence.', 'Cùng âm: hãy nghe phần còn lại của câu.')],
            [L('liaison', 'nối âm'), 'ils ont [z] / ils sont [s]', L('The [z] links ils to a vowel.', 'Âm [z] nối ils với nguyên âm.')]] },
          { t: 'say', items: [['la rue', 'la ʁy'], ['tout', 'tu'], ['les livres', 'le livʁ'], ['bonne', 'bɔn'], ['ils ont', 'il.z‿ɔ̃']] },
        ]),
        mcq('w12d02-p-q1', 'pronunciation', 'sounds', L('Listen. Which word do you hear?', 'Nghe. Bạn nghe thấy từ nào?'), ['la rue (the street)', 'la roue (the wheel)'], 0, L('[y], round lips with the tongue forward: la rue.', '[y], môi tròn, lưỡi đưa ra trước: la rue.'), { audio: 'la rue', optionsVi: ['la rue (con phố)', 'la roue (bánh xe)'] }),
        mcq('w12d02-p-q2', 'pronunciation', 'sounds', L('Listen. One book or several?', 'Nghe. Một cuốn sách hay nhiều cuốn?'), ['one book', 'several books'], 1, L('[le] = les: plural.', '[le] = les: số nhiều.'), { audio: 'les livres', optionsVi: ['một cuốn', 'nhiều cuốn'] }),
        mcq('w12d02-p-q3', 'pronunciation', 'sounds', L('Listen. Which do you hear?', 'Nghe. Bạn nghe thấy từ nào?'), ['bon', 'bonne'], 1, L('[bɔn]: the n is pronounced, so no nasal vowel: bonne.', '[bɔn]: chữ n được đọc nên không có nguyên âm mũi: bonne.'), { audio: 'Bonne idée !' }),
        mcq('w12d02-p-q4', 'pronunciation', 'sounds', L('Listen: “Il parle français.” Can you hear if it is il or ils?', 'Nghe: “Il parle français.” Bạn có nghe ra là il hay ils không?'), ['Yes, il', 'Yes, ils', 'No, il parle and ils parlent sound the same'], 2, L('Silent -ent: il parle and ils parlent are both [il paʁl].', '-ent câm: il parle và ils parlent đều đọc [il paʁl].'), { audio: 'Il parle français.', optionsVi: ['Có, il', 'Có, ils', 'Không, il parle và ils parlent đọc giống nhau'] }),
        { id: 'w12d02-p-rep', kind: 'repeat', heading: L('Listen and repeat', 'Nghe và nhắc lại'), items: [
          { fr: 'Tu habites dans quelle rue ?', ipa: 'ty a.bit dɑ̃ kɛl ʁy' }, { fr: 'Ils ont un train à vingt heures.', ipa: 'il.z‿ɔ̃ ɛ̃ tʁɛ̃ a vɛ̃.t‿œʁ' },
          { fr: 'Bonne année à tous !', ipa: 'bɔ.n‿a.ne a tus' }, { fr: 'Le train a du retard.', ipa: 'lə tʁɛ̃ a dy ʁə.taʁ' }] },
      ],
    },
    {
      id: 'w12d02-produce', type: 'production', skill: 'speaking', minutes: { 45: 5, 60: 7 }, outcomes: ['o-w12-announce'],
      title: L('Speaking and writing: leave a message', 'Nói và viết: để lại lời nhắn'),
      steps: [
        { id: 'w12d02-s1', kind: 'speak', skill: 'speaking',
          prompt: L('Your train is 30 minutes late. Leave a voice message for a friend who is waiting for you: who you are, the problem, your new time, where to meet.', 'Tàu của bạn bị chậm 30 phút. Để lại lời nhắn thoại cho người bạn đang đợi: bạn là ai, vấn đề, giờ đến mới, chỗ gặp.'),
          question: 'Bonjour, vous êtes sur la messagerie de Léa. Laissez un message !', reference: 'Salut Léa, c’est Linh. Mon train a trente minutes de retard. J’arrive vers 19 h. On se retrouve devant la gare ? À bientôt !' },
        { id: 'w12d02-w1', kind: 'write', skill: 'writing', optional45: true,
          prompt: L('Write a text message to your teacher: you are ill and you can’t come to class tomorrow (polite, with vous).', 'Viết tin nhắn cho giáo viên: bạn bị ốm và không thể đến lớp ngày mai (lịch sự, dùng vous).'),
          model: 'Bonsoir madame, je suis malade et je ne peux pas venir au cours demain. Je suis désolé. Bonne soirée, Minh',
          hints: [{ re: "\\b(ne|n['’])\\s?(peux|vais)\\s+pas\\b", label: L('A negative.', 'Đã có câu phủ định.'), miss: L('Say what you can’t do: je ne peux pas venir…', 'Nói điều bạn không thể làm: je ne peux pas venir…') },
            { re: '(?<![a-zà-ÿœ])(madame|monsieur)(?![a-zà-ÿœ])', label: L('A polite greeting.', 'Đã có lời chào lịch sự.'), miss: L('Start politely: Bonsoir madame / monsieur,', 'Mở đầu lịch sự: Bonsoir madame / monsieur,') }],
          checklist: [L('vous register: Bonsoir madame, not Salut.', 'Ngữ vực vous: Bonsoir madame, không dùng Salut.'), L('pouvoir + infinitive: je ne peux pas venir.', 'pouvoir + nguyên mẫu: je ne peux pas venir.')] },
      ],
    },
    {
      id: 'w12d02-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 5, 60: 7 }, outcomes: ['o-w12-announce', 'o-w12-sounds'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        mcq('w12d02-c1', 'vocabulary', 'announcements', L('“Le train à destination de Paris” is the train…', '“Le train à destination de Paris” là chuyến tàu…'), ['coming from Paris', 'going to Paris', 'cancelled in Paris'], 1, L('à destination de = going to.', 'à destination de = đi đến.'), { optionsVi: ['từ Paris đến', 'đi Paris', 'bị huỷ ở Paris'] }),
        text('w12d02-c2', 'grammar', 'announcements', L('Translate: “The class is cancelled.”', 'Dịch: “Buổi học bị huỷ.”'), ['Le cours est annulé.'], L('le cours (m) → annulé.', 'le cours (đ) → annulé.')),
        order('w12d02-c3', 'grammar', 'announcements', L('Put the words in order: “The train is ten minutes late.”', 'Sắp xếp các từ: “Tàu bị chậm mười phút.”'),
          ['Le', 'train', 'a', 'dix', 'minutes', 'de', 'retard'], L('Le train a dix minutes de retard.', 'Le train a dix minutes de retard.'), ['retard', 'a', 'minutes', 'Le', 'de', 'dix', 'train']),
      ],
    },
  ],
};


day.provenance.created = '2026-11-30';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-11-30', by: 'Claude (AI acting as French teacher) + automated QA', notes: "Over-absolute rule (“words in -age are masculine”) corrected with exceptions (la page, la plage, l’image). An example used partir (not taught); replaced. A gap-fill used an object pronoun (Je vous rappelle) before week 21; simplified. “À tout à l’heure” (not taught) replaced by “À bientôt”. Answers rebalanced. Checked: 3, 7 and 8 January 2027 dates, rappeler spelling (ll), phone numbers read in pairs, the five sound contrasts." };

require('./_culture')(day);
module.exports = day;
