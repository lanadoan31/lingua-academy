// Week 19 · Day 2 — Listening: station announcements; Linh’s departure from the Part-Dieu. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-passager', fr: 'passager / passagère', pos: 'noun', gender: 'm', article: 'le', plural: 'passagers', ipa: 'pa.sa.ʒe', en: 'passenger', vi: 'hành khách',
    ex: { fr: 'Les passagers du TGV 6612 sont en voiture 14.', en: 'The passengers of TGV 6612 are in coach 14.', vi: 'Hành khách tàu TGV 6612 ngồi toa 14.' }, note: L('You met it in the metro story (week 16); le voyageur is a close cousin.', 'Bạn đã gặp từ này trong câu chuyện tàu điện ngầm (tuần 16); le voyageur là từ gần nghĩa.') },
  { id: 'v-supprime', fr: 'supprimé / supprimée', pos: 'adjective', ipa: 'sy.pʁi.me', en: 'cancelled', vi: 'bị bỏ chuyến',
    ex: { fr: 'Le train de 9 h 12 est supprimé.', en: 'The 9:12 train is cancelled.', vi: 'Chuyến tàu 9 giờ 12 bị bỏ.' }, note: L('The word you never want to hear at the station.', 'Từ mà bạn không bao giờ muốn nghe ở nhà ga.') },
  { id: 'v-tableau', fr: 'tableau', pos: 'noun', gender: 'm', article: 'le', plural: 'tableaux', ipa: 'ta.blo', en: 'board; painting', vi: 'bảng; bức tranh',
    ex: { fr: 'Regarde le tableau des départs : voie 9 !', en: 'Look at the departures board: platform 9!', vi: 'Nhìn bảng giờ tàu kìa: đường 9!' }, note: L('Plural in -x: les tableaux. Also a painting in a museum!', 'Số nhiều với -x: les tableaux. Cũng là một bức tranh trong bảo tàng!') },
  { id: 'v-annoncer', fr: 'annoncer', pos: 'verb', ipa: 'a.nɔ̃.se', en: 'to announce', vi: 'thông báo',
    ex: { fr: 'On annonce un changement de voie.', en: 'A platform change is being announced.', vi: 'Người ta thông báo đổi đường tàu.' }, note: L('From une annonce (week 12). Spelling like commencer: nous annonçons.', 'Từ une annonce (tuần 12). Chính tả như commencer: nous annonçons.') },
  { id: 'v-changement', fr: 'changement', pos: 'noun', gender: 'm', article: 'le', plural: 'changements', ipa: 'ʃɑ̃ʒ.mɑ̃', en: 'change', vi: 'sự thay đổi',
    ex: { fr: 'Attention : changement de voie pour le TGV 6612 !', en: 'Attention: platform change for TGV 6612!', vi: 'Chú ý: tàu TGV 6612 đổi đường!' }, note: L('From changer (week 15).', 'Từ changer (tuần 15).') },
  { id: 'v-bagages', fr: 'bagages', pos: 'noun', gender: 'm', article: 'les', plural: 'bagages', ipa: 'ba.gaʒ', en: 'luggage', vi: 'hành lý',
    ex: { fr: 'Ne laissez pas vos bagages seuls.', en: 'Do not leave your luggage unattended.', vi: 'Xin đừng để hành lý của quý vị không có người trông.' }, note: L('Usually plural; one bag is un bagage or une valise (week 14).', 'Thường ở số nhiều; một kiện là un bagage hoặc une valise (tuần 14).') },
  { id: 'v-composter', fr: 'valider', pos: 'verb', ipa: 'va.li.de', en: 'to validate (a ticket, a card)', vi: 'quẹt (vé, thẻ), xác nhận vé',
    ex: { fr: 'Validez votre carte dans le bus.', en: 'Validate your card on the bus.', vi: 'Hãy quẹt thẻ khi lên xe buýt.' }, note: L('For e-tickets on your phone, nothing to validate — just show the code.', 'Với vé điện tử trên điện thoại thì không cần quẹt — chỉ cần đưa mã.') },
  { id: 'v-pour-direction', fr: 'pour', pos: 'preposition', ipa: 'puʁ', en: 'for, to (a destination)', vi: 'đi, đến (điểm đến)',
    ex: { fr: 'Le prochain train pour Grenoble part à 14 h 12.', en: 'The next train to Grenoble leaves at 2:12 p.m.', vi: 'Chuyến tàu tiếp theo đi Grenoble khởi hành lúc 14 giờ 12.' }, note: L('You know pour = for (week 4); with places it names the destination.', 'Bạn đã biết pour = cho (tuần 4); với địa danh, nó chỉ điểm đến.') },
];

const day = {
  ...meta(19, 2, 'a2', L('Platform C: understanding announcements', 'Đường tàu C: nghe hiểu thông báo')),
  prerequisites: ['fr-a2-w19-d01'],
  outcomes: [
    { id: 'o-hear-announcements', ...L('Catch the key facts in a station announcement: train, destination, platform, time, change.', 'Nắm được thông tin chính trong thông báo nhà ga: chuyến tàu, điểm đến, đường tàu, giờ, thay đổi.') },
    { id: 'o-station-day', ...L('Follow a departure at the station from arrival to boarding.', 'Theo dõi một chuyến khởi hành ở nhà ga từ lúc đến ga đến lúc lên tàu.') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w19d02-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 5, 60: 7 }, outcomes: ['o-hear-announcements'],
      title: L('New words: at the station', 'Từ mới: ở nhà ga'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w19d02-v-match', 'vocabulary', 'travel', L('Match each expression with its meaning.', 'Nối mỗi cách nói với nghĩa của nó.'),
          [['le passager', L('the passenger', 'hành khách')], ['supprimé', L('cancelled', 'bị bỏ chuyến')], ['le tableau', L('the board', 'tấm bảng')],
           ['le changement', L('the change', 'sự thay đổi')], ['les bagages', L('the luggage', 'hành lý')], ['valider', L('to validate (a ticket)', 'quẹt vé')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w19d02-v-e1', 'vocabulary', 'travel', L('« Le train … de Marseille arrive voie B. » (arriving from)', '« Le train … de Marseille arrive voie B. » (đến từ)'), ['à destination', 'en provenance', 'en retard'], 1, L('Arriving from: en provenance de.', 'Đến từ: en provenance de.')),
      ],
    },
    {
      id: 'w19d02-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 7, 60: 9 }, outcomes: ['o-hear-announcements'],
      title: L('Grammar: the anatomy of an announcement', 'Ngữ pháp: cấu trúc một thông báo'),
      grammarTopic: { id: 'g-announcements', level: 'a2', title: L('Station announcements: order of information', 'Thông báo nhà ga: thứ tự thông tin') },
      steps: [
        info('w19d02-g-i1', L('Always the same order', 'Luôn cùng một thứ tự'), [
          { t: 'p', text: L('A French station announcement almost always follows one order: the train (Le TGV 6612) + where (à destination de Paris / en provenance de Marseille) + the time + the platform (voie C). Catch those four and you can ignore the rest!', 'Thông báo nhà ga ở Pháp hầu như luôn theo một thứ tự: chuyến tàu (Le TGV 6612) + đi đâu / từ đâu (à destination de Paris / en provenance de Marseille) + giờ + đường tàu (voie C). Nắm được bốn yếu tố đó là đủ!') },
          { t: 'tip', text: L('Danger words: retard (delay), changement de voie (platform change), supprimé (cancelled — one of today’s words). When you hear attention, listen harder!', 'Những từ báo động: retard (chậm trễ), changement de voie (đổi đường tàu), supprimé (bị bỏ chuyến — một từ mới hôm nay). Khi nghe attention, hãy tập trung hơn!') },
        ]),
        mcq('w19d02-g-e1', 'grammar', 'travel', L('In an announcement, « à destination de Lyon » tells you…', 'Trong thông báo, « à destination de Lyon » cho bạn biết…'), ['where the train is going', 'where the train comes from', 'the platform'], 0, L('à destination de = bound for.', 'à destination de = đi đến.'), { optionsVi: ['tàu đi đâu', 'tàu đến từ đâu', 'đường tàu nào'] }),
        text('w19d02-g-e2', 'grammar', 'travel', L('Complete: Attention, ___ de voie : le train part voie F.', 'Hoàn thành: Attention, ___ de voie: le train part voie F.'), ['changement'], L('changement de voie = platform change.', 'changement de voie = đổi đường tàu.'), { frame: 'Attention, ___ de voie : le train part voie F.' }),
        mcq('w19d02-g-e3', 'grammar', 'travel', L('In conversation, “the train to Grenoble” is…', 'Khi trò chuyện, “tàu đi Grenoble” là…'), ['le train pour Grenoble', 'le train en provenance de Grenoble', 'le train de voie Grenoble'], 0, L('Everyday speech: le train pour Grenoble.', 'Văn nói hằng ngày: le train pour Grenoble.')),
      ],
    },
    {
      id: 'w19d02-listen', type: 'listening', skill: 'listening', minutes: { 45: 15, 60: 20 }, outcomes: ['o-hear-announcements', 'o-station-day'],
      title: L('Listening: Saturday morning at the Part-Dieu', 'Nghe: sáng thứ bảy ở ga Part-Dieu'),
      steps: [
        mcq('w19d02-l-a1', 'listening', 'travel', L('Announcement 1. Where is this train going?', 'Thông báo 1. Tàu này đi đâu?'), ['Paris', 'Marseille', 'Grenoble'], 0, L('à destination de Paris.', 'à destination de Paris.'), { audio: 'Le TGV numéro 6612, à destination de Paris, partira voie C.', optionsVi: ['Paris', 'Marseille', 'Grenoble'] }),
        mcq('w19d02-l-a2', 'listening', 'travel', L('Announcement 2. What platform does the Marseille train arrive at?', 'Thông báo 2. Tàu từ Marseille vào đường nào?'), ['Voie B', 'Voie C', 'Voie D'], 0, L('en provenance de Marseille… voie B.', 'en provenance de Marseille… voie B.'), { audio: 'Le train en provenance de Marseille arrive voie B.' }),
        mcq('w19d02-l-a3', 'listening', 'travel', L('Announcement 3. What is the problem?', 'Thông báo 3. Có vấn đề gì?'), ['A delay of fifteen minutes', 'A platform change', 'The train is full'], 0, L('un retard de quinze minutes.', 'un retard de quinze minutes.'), { audio: 'Le train de huit heures quatre a un retard de quinze minutes.', optionsVi: ['Chậm mười lăm phút', 'Đổi đường tàu', 'Tàu hết chỗ'] }),
        { id: 'w19d02-l-d1', kind: 'dialogue', heading: L('Le départ de Linh', 'Le départ de Linh'), context: L('Saturday 27 February, 7:45 a.m. Linh is at the Part-Dieu station with her small suitcase.', 'Thứ bảy, ngày 27 tháng hai, 7 giờ 45 sáng. Linh ở ga Part-Dieu với chiếc va li nhỏ.'), lines: [
          { sp: 'Le haut-parleur', fr: 'Votre attention : le TGV 6612 à destination de Paris partira aujourd’hui voie F, et non voie C. Changement de voie !', en: 'Your attention: TGV 6612 for Paris will today leave from platform F, not platform C. Platform change!', vi: 'Xin quý khách chú ý: tàu TGV 6612 đi Paris hôm nay khởi hành ở đường F, không phải đường C. Đổi đường tàu!' },
          { sp: 'Linh', fr: 'Voie F ? Pardon, madame, la voie F, c’est par où ?', en: 'Platform F? Excuse me, where is platform F?', vi: 'Đường F ạ? Xin lỗi cô, đường F đi lối nào ạ?' },
          { sp: 'Une passagère', fr: 'Là-bas : montez l’escalier, puis c’est tout droit, jusqu’au bout.', en: 'Over there: go up the stairs, then straight on, right to the end.', vi: 'Đằng kia: cô lên cầu thang, rồi đi thẳng, đến tận cuối.' },
          { sp: 'Linh', fr: 'Merci beaucoup ! Et… c’est quelle voiture, sur le billet ? Ah, voiture 14, place 32.', en: 'Thank you! And… which coach is it on the ticket? Ah, coach 14, seat 32.', vi: 'Cảm ơn cô nhiều! Và… trên vé ghi toa nào nhỉ? À, toa 14, chỗ 32.' },
          { sp: 'Le contrôleur', fr: 'Les billets, s’il vous plaît… Merci. Bon voyage, madame !', en: 'Tickets, please… Thank you. Have a good trip, madam!', vi: 'Xin quý khách cho xem vé… Cảm ơn. Chúc chuyến đi vui vẻ!' },
          { sp: 'Linh', fr: 'Ouf, je suis dans le train ! Paris, me voilà.', en: 'Phew, I’m on the train! Paris, here I come.', vi: 'Phù, lên tàu rồi! Paris, mình đến đây.' }],
          glossary: [['le haut-parleur', L('the loudspeaker', 'loa phóng thanh')], ['la voiture (d’un train)', L('the coach, the carriage', 'toa tàu')], ['jusqu’au bout', L('right to the end', 'đến tận cuối')], ['Me voilà !', L('Here I come! Here I am!', 'Mình đến đây!')]] },
        mcq('w19d02-l-q1', 'listening', 'travel', L('What does the announcement change?', 'Thông báo thay đổi điều gì?'), ['The departure time', 'The platform: F instead of C', 'The destination'], 1, L('voie F, et non voie C.', 'voie F, et non voie C.'), { optionsVi: ['Giờ khởi hành', 'Đường tàu: F thay vì C', 'Điểm đến'] }),
        mcq('w19d02-l-q2', 'listening', 'travel', L('How does Linh find platform F?', 'Linh tìm đường F bằng cách nào?'), ['She looks at the board', 'She asks a passenger', 'She phones Minh'], 1, L('Pardon, madame, la voie F, c’est par où ?', 'Pardon, madame, la voie F, c’est par où ?'), { optionsVi: ['Cô ấy nhìn bảng', 'Cô ấy hỏi một hành khách', 'Cô ấy gọi cho Minh'] }),
        mcq('w19d02-l-q3', 'listening', 'travel', L('What are Linh’s coach and seat?', 'Toa và chỗ ngồi của Linh là gì?'), ['Coach 14, seat 32', 'Coach 32, seat 14', 'Coach 12, seat 34'], 0, L('voiture 14, place 32.', 'voiture 14, place 32.'), { optionsVi: ['Toa 14, chỗ 32', 'Toa 32, chỗ 14', 'Toa 12, chỗ 34'] }),
        mcq('w19d02-l-q4', 'listening', 'travel', L('« La voiture », on a train, is…', '« La voiture » trên tàu hỏa là…'), ['a car on the train', 'the coach (carriage)', 'the dining room'], 1, L('Same word as car (week 7), new meaning: coach.', 'Cùng từ với ô tô (tuần 7), nghĩa mới: toa tàu.'), { optionsVi: ['một chiếc ô tô trên tàu', 'toa tàu', 'toa ăn'] }),
        dictation('w19d02-l-dict1', 'Le train à destination de Paris part voie F.', L('à destination de; voie with -oie.', 'à destination de; voie viết -oie.')),
      ],
    },
    {
      id: 'w19d02-pron', type: 'pronunciation', skill: 'pronunciation', minutes: { 45: 8, 60: 10 }, outcomes: ['o-hear-announcements'],
      title: L('Hearing practice: numbers and letters in the noise', 'Luyện nghe: số và chữ giữa tiếng ồn'),
      steps: [
        info('w19d02-p-i1', L('Trains speak in numbers', 'Tàu hỏa nói bằng con số'), [
          { t: 'p', text: L('Announcements pack numbers tightly: le TGV 6612 = soixante-six douze (it can be read two by two!), voie C [se], 18 h 56 = dix-huit heures cinquante-six. Letters come from week 1: B [be], C [se], F [ɛf].', 'Thông báo dồn dập con số: le TGV 6612 = soixante-six douze (có thể đọc từng cặp!), voie C [se], 18 h 56 = dix-huit heures cinquante-six. Các chữ cái học từ tuần 1: B [be], C [se], F [ɛf].') },
          { t: 'tip', text: L('B [be] and D [de] are close; C [se] and F [ɛf] are easy. When in doubt, ask: Voie B comme Bastien ?', 'B [be] và D [de] nghe gần nhau; C [se] và F [ɛf] thì dễ. Khi không chắc, hãy hỏi: Voie B comme Bastien ?') },
        ]),
        mcq('w19d02-p-e1', 'pronunciation', 'travel', L('Listen. Which platform?', 'Nghe. Đường tàu nào?'), ['Voie B', 'Voie D', 'Voie C'], 1, L('D [de].', 'D [de].'), { audio: 'Le train partira voie D.' }),
        mcq('w19d02-p-e2', 'pronunciation', 'travel', L('Listen. Which train number?', 'Nghe. Tàu số mấy?'), ['6612', '6212', '6672'], 0, L('soixante-six douze: 66 12.', 'soixante-six douze: 66 12.'), { audio: 'Le TGV numéro soixante-six douze va partir.' }),
        mcq('w19d02-p-e3', 'pronunciation', 'time', L('Listen. What time?', 'Nghe. Mấy giờ?'), ['10 h 04', '10 h 14', '2 h 04'], 0, L('dix heures quatre.', 'dix heures quatre.'), { audio: 'Arrivée à Paris à dix heures quatre.' }),
        dictation('w19d02-p-dict1', 'Le prochain train pour Grenoble part à quatorze heures douze.', L('pour + destination; 14 h 12.', 'pour + điểm đến; 14 h 12.')),
      ],
    },
    {
      id: 'w19d02-produce', type: 'production', skill: 'speaking', minutes: { 45: 5, 60: 7 }, outcomes: ['o-station-day'],
      title: L('Speaking and writing: at the station', 'Nói và viết: ở nhà ga'),
      steps: [
        { id: 'w19d02-s1', kind: 'speak', skill: 'speaking',
          prompt: L('The announcement says your platform has changed and you cannot find it. Ask a passenger politely, then thank them.', 'Thông báo nói đường tàu của bạn đã đổi mà bạn không tìm thấy. Hãy hỏi một hành khách một cách lịch sự, rồi cảm ơn.'),
          question: 'Votre attention : changement de voie, le train partira voie E.', reference: 'Pardon, madame, la voie E, c’est par où, s’il vous plaît ? … Ah, je monte l’escalier et c’est à gauche. Merci beaucoup !' },
        { id: 'w19d02-w1', kind: 'write', skill: 'writing', optional45: true,
          prompt: L('Write a two-line message to the person waiting for you: your train has 15 minutes’ delay and your new arrival time.', 'Viết tin nhắn hai dòng cho người đang chờ bạn: tàu của bạn chậm 15 phút và giờ đến mới.'),
          model: 'Mon train a quinze minutes de retard. J’arrive à 10 h 20 — à tout à l’heure !',
          hints: [{ re: '(?<![a-zà-ÿœ])(de )?retard(?![a-zà-ÿœ])', label: L('The delay.', 'Đã có sự chậm trễ.'), miss: L('Say the delay: quinze minutes de retard.', 'Nói mức chậm: quinze minutes de retard.') },
            { re: "(?<![a-zà-ÿœ])j['’]arrive à [0-9]+ h", label: L('The new arrival time.', 'Đã có giờ đến mới.'), miss: L('Give the new time: j’arrive à…', 'Cho giờ mới: j’arrive à…') }],
          checklist: [L('X minutes de retard.', 'X minutes de retard.'), L('Times the French way: 10 h 20.', 'Giờ viết kiểu Pháp: 10 h 20.')] },
      ],
    },
    {
      id: 'w19d02-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 5, 60: 7 }, outcomes: ['o-hear-announcements'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        mcq('w19d02-c1', 'vocabulary', 'travel', L('On your phone you have an e-ticket. You…', 'Trên điện thoại bạn có vé điện tử. Bạn…'), ['validate it in a machine', 'show the code to the inspector', 'buy another at the counter'], 1, L('Nothing to validate: show the code.', 'Không cần quẹt: đưa mã cho nhân viên soát vé.'), { optionsVi: ['quẹt vé vào máy', 'đưa mã cho nhân viên soát vé', 'mua vé khác ở quầy'] }),
        text('w19d02-c2', 'grammar', 'travel', L('Complete: Le train … provenance de Marseille a dix minutes de retard.', 'Hoàn thành: Le train … provenance de Marseille a dix minutes de retard.'), ['en'], L('en provenance de.', 'en provenance de.'), { frame: 'Le train ___ provenance de Marseille a dix minutes de retard.' }),
        mcq('w19d02-c3', 'grammar', 'reflexives', L('Review from week 17: Linh … levée tôt pour son train.', 'Ôn tuần 17: Linh … levée tôt pour son train.'), ['est', 's’est', 'a'], 1, L('se lever: elle s’est levée.', 'se lever: elle s’est levée.')),
      ],
    },
  ],
};

day.provenance.created = '2026-11-30';

day.provenance.created = '2026-11-30';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-11-30', by: 'Claude (AI acting as French teacher) + automated QA', notes: "à destination de and en provenance de proposed as new but taught in week 12; replaced with supprimé and tableau, and the tip rewritten so it no longer promises supprimé for later. The announcement format (train + where + time + platform) verified against real SNCF announcements; the number 6612 is read in pairs only where the exercise depends on it." };

require('./_culture')(day);
module.exports = day;
