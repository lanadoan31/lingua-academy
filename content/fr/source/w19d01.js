// Week 19 · Day 1 — Travel: itineraries, de…à, jusqu’à, direct or connection. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-trajet', fr: 'trajet', pos: 'noun', gender: 'm', article: 'le', plural: 'trajets', ipa: 'tʁa.ʒɛ', en: 'journey, trip (from A to B)', vi: 'chặng đường, hành trình',
    ex: { fr: 'Le trajet Lyon–Paris dure deux heures.', en: 'The Lyon–Paris journey takes two hours.', vi: 'Chặng Lyon–Paris mất hai tiếng.' }, note: L('The A-to-B ride; the whole holiday is un voyage (week 14).', 'Chặng đi từ A đến B; cả chuyến đi chơi là un voyage (tuần 14).') },
  { id: 'v-direct', fr: 'direct / directe', pos: 'adjective', ipa: 'di.ʁɛkt', en: 'direct, non-stop', vi: 'thẳng, trực tiếp',
    ex: { fr: 'C’est un train direct, sans changement.', en: 'It’s a direct train, no changes.', vi: 'Đó là tàu chạy thẳng, không phải đổi tàu.' }, note: null },
  { id: 'v-correspondance', fr: 'correspondance', pos: 'noun', gender: 'f', article: 'la', plural: 'correspondances', ipa: 'kɔ.ʁɛs.pɔ̃.dɑ̃s', en: 'connection, change (of train, metro)', vi: 'chuyến nối, việc đổi tàu',
    ex: { fr: 'Il y a une correspondance à Marseille.', en: 'There is a connection in Marseille.', vi: 'Phải đổi tàu ở Marseille.' }, note: null },
  { id: 'v-durer', fr: 'durer', pos: 'verb', ipa: 'dy.ʁe', en: 'to last, to take (time)', vi: 'kéo dài, mất (thời gian)',
    ex: { fr: 'Le film dure deux heures dix.', en: 'The film lasts two hours ten.', vi: 'Bộ phim dài hai tiếng mười phút.' }, note: null },
  { id: 'v-controleur', fr: 'contrôleur / contrôleuse', pos: 'noun', gender: 'm', article: 'le', plural: 'contrôleurs', ipa: 'kɔ̃.tʁo.lœʁ', en: 'ticket inspector', vi: 'nhân viên soát vé',
    ex: { fr: 'Le contrôleur regarde les billets dans le train.', en: 'The inspector checks the tickets on the train.', vi: 'Nhân viên soát vé kiểm tra vé trên tàu.' }, note: null },
  { id: 'v-retour', fr: 'retour', pos: 'noun', gender: 'm', article: 'le', plural: 'retours', ipa: 'ʁə.tuʁ', en: 'return, way back', vi: 'chuyến về, lượt về',
    ex: { fr: 'Le retour est dimanche soir, à 18 h 56.', en: 'The return is on Sunday evening, at 6:56 p.m.', vi: 'Chuyến về là tối chủ nhật, lúc 18 giờ 56.' }, note: L('From retourner (week 14).', 'Từ retourner (tuần 14).') },
  { id: 'v-ligne', fr: 'ligne', pos: 'noun', gender: 'f', article: 'la', plural: 'lignes', ipa: 'liɲ', en: 'line (metro, bus)', vi: 'tuyến (tàu điện, xe buýt)',
    ex: { fr: 'Prenez la ligne D jusqu’à Saxe-Gambetta.', en: 'Take line D as far as Saxe-Gambetta.', vi: 'Hãy đi tuyến D đến Saxe-Gambetta.' }, note: null },
  { id: 'v-station', fr: 'station', pos: 'noun', gender: 'f', article: 'la', plural: 'stations', ipa: 'sta.sjɔ̃', en: 'station, stop (metro)', vi: 'ga, bến (tàu điện ngầm)',
    ex: { fr: 'C’est à trois stations d’ici.', en: 'It’s three stops from here.', vi: 'Cách đây ba bến.' }, note: L('Metro: la station; trains: la gare (week 9).', 'Tàu điện ngầm: la station; tàu hỏa: la gare (tuần 9).') },
  { id: 'v-appli', fr: 'application', pos: 'noun', gender: 'f', article: 'l’', plural: 'applications', ipa: 'a.pli.ka.sjɔ̃', en: 'app', vi: 'ứng dụng',
    ex: { fr: 'J’ai réservé mon billet sur l’application.', en: 'I booked my ticket on the app.', vi: 'Tôi đã đặt vé trên ứng dụng.' }, note: L('In speech, often l’appli.', 'Khi nói, thường rút gọn là l’appli.') },
];

const day = {
  ...meta(19, 1, 'a2', L('From Lyon to Paris: planning a trip', 'Từ Lyon đến Paris: lên kế hoạch cho chuyến đi')),
  prerequisites: ['fr-a2-w18-d06'],
  outcomes: [
    { id: 'o-itinerary', ...L('Describe an itinerary: de … à, jusqu’à, direct or with a connection, how long it lasts.', 'Miêu tả hành trình: de … à, jusqu’à, đi thẳng hay phải đổi tàu, mất bao lâu.') },
    { id: 'o-book-trip', ...L('Book a simple trip: one-way or return, departure and return times.', 'Đặt một chuyến đi đơn giản: một chiều hay khứ hồi, giờ đi và giờ về.') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w19d01-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 6, 60: 8 }, outcomes: ['o-itinerary'],
      title: L('New words: the journey', 'Từ mới: hành trình'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w19d01-v-match', 'vocabulary', 'travel', L('Match each word with its meaning.', 'Nối mỗi từ với nghĩa của nó.'),
          [['le trajet', L('the journey (A to B)', 'chặng đường')], ['direct', L('direct, non-stop', 'chạy thẳng')], ['la correspondance', L('the connection', 'chuyến nối, đổi tàu')],
           ['durer', L('to last', 'kéo dài')], ['le contrôleur', L('the ticket inspector', 'nhân viên soát vé')], ['le retour', L('the return', 'chuyến về')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w19d01-v-e1', 'vocabulary', 'travel', L('You go to Paris and come back: you buy…', 'Bạn đi Paris rồi quay về: bạn mua…'), ['un aller simple', 'un aller-retour', 'une correspondance'], 1, L('There and back: un aller-retour (week 12).', 'Đi và về: un aller-retour (tuần 12).')),
      ],
    },
    {
      id: 'w19d01-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 15, 60: 19 }, outcomes: ['o-itinerary'],
      title: L('Grammar: from A to B', 'Ngữ pháp: từ A đến B'),
      grammarTopic: { id: 'g-itinerary', level: 'a2', title: L('Itineraries: de … à, jusqu’à, en / à + transport, durer', 'Hành trình: de … à, jusqu’à, en / à + phương tiện, durer') },
      steps: [
        info('w19d01-g-i1', L('The itinerary sentence', 'Câu miêu tả hành trình'), [
          { t: 'objective', text: L('By the end of this lesson you can explain a whole trip: Je vais de Lyon à Paris en train ; le trajet dure deux heures.', 'Cuối bài, bạn có thể giải thích cả một chuyến đi: Je vais de Lyon à Paris en train ; le trajet dure deux heures.') },
          { t: 'table', head: [L('To say…', 'Để nói…'), L('Pattern', 'Mẫu câu'), L('Example', 'Ví dụ')], rows: [
            [L('from … to', 'từ … đến'), 'de … à', 'le train de Lyon à Paris'],
            [L('as far as, until', 'đến tận, cho đến'), 'jusqu’à', 'Prenez la ligne D jusqu’à Saxe-Gambetta.'],
            [L('by + transport', 'bằng + phương tiện'), L('en (inside) / à (on)', 'en (ngồi trong) / à (ở trên)'), 'en train, en bus, en voiture, en avion · à pied, à vélo, à moto'],
            [L('how long', 'mất bao lâu'), L('durer + a length of time', 'durer + khoảng thời gian'), 'Le trajet dure deux heures.']] },
          { t: 'p', text: L('jusqu’à contracts like à (week 9): jusqu’au bout de la rue, jusqu’aux collines. Before a vowel: jusqu’à l’aéroport.', 'jusqu’à rút gọn như à (tuần 9): jusqu’au bout de la rue, jusqu’aux collines. Trước nguyên âm: jusqu’à l’aéroport.') },
          { t: 'tip', text: L('Asking about a journey: Le train est direct ? — Non, il y a une correspondance à Marseille. Combien de temps dure le trajet ? — Deux heures.', 'Hỏi về hành trình: Le train est direct ? — Non, il y a une correspondance à Marseille. Combien de temps dure le trajet ? — Deux heures.') },
          { t: 'examples', rows: [
            ['Je vais de Lyon à Paris en train.', L('I’m going from Lyon to Paris by train.', 'Tôi đi từ Lyon đến Paris bằng tàu hỏa.')],
            ['Le bus va jusqu’à la gare, puis je continue à pied.', L('The bus goes as far as the station, then I continue on foot.', 'Xe buýt đi đến tận nhà ga, rồi tôi đi bộ tiếp.')],
            ['Le trajet dure deux heures et le retour est dimanche soir.', L('The journey takes two hours and the return is Sunday evening.', 'Chặng đường mất hai tiếng và chuyến về là tối chủ nhật.')]] },
          { t: 'mistakes', rows: [
            ['Je voyage avec le train.', 'Je voyage en train.', L('Transport you sit inside: en train.', 'Phương tiện ngồi bên trong: en train.')],
            ['Je vais à Paris en pied.', 'Je vais à Paris à pied.', L('On foot: à pied (week 9).', 'Đi bộ: à pied (tuần 9).')],
            ['Le trajet dure depuis deux heures.', 'Le trajet dure deux heures.', L('durer + the length, no preposition.', 'durer + khoảng thời gian, không có giới từ.')]] },
        ]),
        mcq('w19d01-g-e1', 'grammar', 'travel', L('Je vais … Lyon … Paris en train.', 'Je vais … Lyon … Paris en train.'), ['de / à', 'à / de', 'de / en'], 0, L('from … to: de … à.', 'từ … đến: de … à.')),
        text('w19d01-g-e2', 'grammar', 'travel', L('Complete: Prenez la ligne B ___ la gare de la Part-Dieu. (as far as)', 'Hoàn thành: Prenez la ligne B ___ la gare de la Part-Dieu. (đến tận)'), ['jusqu’à'], L('jusqu’à + la gare.', 'jusqu’à + la gare.'), { frame: 'Prenez la ligne B ___ la gare de la Part-Dieu.' }),
        mcq('w19d01-g-e3', 'grammar', 'travel', L('Nous voyageons … avion, puis … pied.', 'Nous voyageons … avion, puis … pied.'), ['en / à', 'à / en', 'en / en'], 0, L('en avion (inside), à pied (not inside).', 'en avion (ngồi trong), à pied (không ngồi trong).')),
        text('w19d01-g-e4', 'grammar', 'travel', L('Complete with durer: Le trajet ___ deux heures.', 'Hoàn thành với durer: Le trajet ___ deux heures.'), ['dure'], L('le trajet dure…', 'le trajet dure…'), { frame: 'Le trajet ___ deux heures.' }),
        mcq('w19d01-g-e5', 'grammar', 'travel', L('Le train n’est pas direct : il y a une … à Marseille.', 'Le train n’est pas direct : il y a une … à Marseille.'), ['ligne', 'correspondance', 'station'], 1, L('A change of train: une correspondance.', 'Đổi tàu: une correspondance.')),
        mcq('w19d01-g-e6', 'grammar', 'travel', L('Le bus va … centre-ville. (jusqu’à + le)', 'Le bus va … centre-ville. (jusqu’à + le)'), ['jusqu’à le', 'jusqu’au', 'jusqu’aux'], 1, L('jusqu’à + le → jusqu’au.', 'jusqu’à + le → jusqu’au.')),
        text('w19d01-g-e7', 'grammar', 'travel', L('Ask how long it takes: ___ de temps dure le trajet ?', 'Hỏi mất bao lâu: ___ de temps dure le trajet ?'), ['Combien'], L('Combien de temps… ? (week 7).', 'Combien de temps… ? (tuần 7).'), { frame: '___ de temps dure le trajet ?' }),
        mcq('w19d01-g-e8', 'grammar', 'travel', L('Which is correct?', 'Câu nào đúng?'), ['Je vais au travail à voiture.', 'Je vais au travail en voiture.', 'Je vais au travail avec voiture.'], 1, L('en voiture.', 'en voiture.')),
        order('w19d01-g-e9', 'grammar', 'travel', L('Put the words in order: “The journey from Lyon to Paris takes two hours.”', 'Sắp xếp các từ: “Chặng Lyon–Paris mất hai tiếng.”'),
          ['Le', 'trajet', 'de', 'Lyon', 'à', 'Paris', 'dure', 'deux', 'heures'], L('de … à + durer.', 'de … à + durer.'), ['dure', 'à', 'Le', 'deux', 'Lyon', 'trajet', 'heures', 'Paris', 'de']),
      ],
    },
    {
      id: 'w19d01-listen', type: 'listening', skill: 'listening', minutes: { 45: 12, 60: 16 }, outcomes: ['o-book-trip'],
      title: L('Listening: Linh books her trip', 'Nghe: Linh đặt vé cho chuyến đi'),
      steps: [
        { id: 'w19d01-l-d1', kind: 'dialogue', heading: L('Un week-end à Paris', 'Un week-end à Paris'), context: L('Monday 22 February, after class. Linh wants to visit her cousin Thu in Paris this weekend; Minh helps her look on the app.', 'Thứ hai, ngày 22 tháng hai, sau giờ học. Linh muốn đi Paris cuối tuần này thăm chị họ Thu; Minh giúp cô tìm trên ứng dụng.'), lines: [
          { sp: 'Linh', fr: 'Je veux aller à Paris samedi, pour voir ma cousine Thu. Regarde sur l’application : il y a un train direct ?', en: 'I want to go to Paris on Saturday, to see my cousin Thu. Look on the app: is there a direct train?', vi: 'Tớ muốn đi Paris thứ bảy để thăm chị họ Thu. Xem trên ứng dụng đi: có tàu chạy thẳng không?' },
          { sp: 'Minh', fr: 'Oui ! Départ 8 h 04, arrivée 10 h 04 : le trajet dure deux heures, sans correspondance.', en: 'Yes! Departure 8:04, arrival 10:04: the journey takes two hours, no connection.', vi: 'Có! Đi lúc 8 giờ 04, đến lúc 10 giờ 04: chặng đường mất hai tiếng, không phải đổi tàu.' },
          { sp: 'Linh', fr: 'Parfait. Et le retour dimanche soir ?', en: 'Perfect. And the return on Sunday evening?', vi: 'Tuyệt. Thế chuyến về tối chủ nhật?' },
          { sp: 'Minh', fr: 'Il y a un train à 18 h 56. L’aller-retour coûte 78 €… ou 58 € avec le départ de 6 h 30 !', en: 'There’s a train at 6:56 p.m. The return ticket costs 78 €… or 58 € with the 6:30 a.m. departure!', vi: 'Có tàu lúc 18 giờ 56. Vé khứ hồi giá 78 €… hoặc 58 € nếu đi chuyến 6 giờ 30 sáng!' },
          { sp: 'Linh', fr: 'À 6 h 30 ? Non merci. Je ne me lève pas plus tôt que le soleil. Je prends le train de 8 h 04 !', en: 'At 6:30? No thanks. I don’t get up earlier than the sun. I’ll take the 8:04 train!', vi: 'Lúc 6 giờ 30 á? Thôi xin. Tớ không dậy sớm hơn mặt trời đâu. Tớ lấy chuyến 8 giờ 04!' },
          { sp: 'Minh', fr: 'Bon choix. Et voilà : billet réservé sur l’application. Bon voyage !', en: 'Good choice. There you go: ticket booked on the app. Have a good trip!', vi: 'Lựa chọn tốt đấy. Xong rồi nhé: vé đã đặt trên ứng dụng. Chúc chuyến đi vui vẻ!' }],
          glossary: [['sans', L('without (week 8)', 'không có (tuần 8)')], ['Bon voyage !', L('Have a good trip!', 'Chúc chuyến đi vui vẻ!')]] },
        mcq('w19d01-l-q1', 'listening', 'travel', L('Why is Linh going to Paris?', 'Vì sao Linh đi Paris?'), ['For work', 'To see her cousin Thu', 'For a concert'], 1, L('pour voir ma cousine Thu.', 'pour voir ma cousine Thu.'), { optionsVi: ['Vì công việc', 'Để thăm chị họ Thu', 'Để xem hòa nhạc'] }),
        mcq('w19d01-l-q2', 'listening', 'travel', L('How long does the direct train take?', 'Tàu chạy thẳng mất bao lâu?'), ['Two hours', 'Three hours', 'Ninety minutes'], 0, L('le trajet dure deux heures.', 'le trajet dure deux heures.'), { optionsVi: ['Hai tiếng', 'Ba tiếng', 'Chín mươi phút'] }),
        mcq('w19d01-l-q3', 'listening', 'travel', L('Why does Linh refuse the 58 € ticket?', 'Vì sao Linh từ chối vé 58 €?'), ['It is not direct', 'The departure is at 6:30 a.m.', 'It is one-way only'], 1, L('le départ de 6 h 30… Je ne me lève pas plus tôt que le soleil !', 'le départ de 6 h 30… Je ne me lève pas plus tôt que le soleil !'), { optionsVi: ['Không phải tàu chạy thẳng', 'Giờ đi là 6 giờ 30 sáng', 'Chỉ là vé một chiều'] }),
        mcq('w19d01-l-q4', 'listening', 'travel', L('Listen. Direct or with a connection?', 'Nghe. Chạy thẳng hay phải đổi tàu?'), ['Direct', 'With a connection'], 1, L('une correspondance à Marseille.', 'une correspondance à Marseille.'), { audio: 'Ce train n’est pas direct : il y a une correspondance à Marseille.', optionsVi: ['Chạy thẳng', 'Phải đổi tàu'] }),
        mcq('w19d01-l-q5', 'listening', 'time', L('Listen. When does the return train leave?', 'Nghe. Tàu về khởi hành lúc nào?'), ['18 h 56', '16 h 56', '18 h 46'], 0, L('dix-huit heures cinquante-six.', 'dix-huit heures cinquante-six.'), { audio: 'Le retour est à dix-huit heures cinquante-six.' }),
        dictation('w19d01-l-dict1', 'Le trajet dure deux heures, sans correspondance.', L('dure (durer); mind the spelling of correspondance.', 'dure (durer); chú ý chính tả của correspondance.')),
      ],
    },
    {
      id: 'w19d01-produce', type: 'production', skill: 'writing', minutes: { 45: 7, 60: 9 }, outcomes: ['o-itinerary'],
      title: L('Writing and speaking: your itinerary', 'Viết và nói: hành trình của bạn'),
      steps: [
        { id: 'w19d01-w1', kind: 'write', skill: 'writing',
          prompt: L('Describe a trip you would like to make (4 sentences): from where to where, how (en / à), direct or with a connection, and how long it takes.', 'Miêu tả một chuyến đi bạn muốn thực hiện (4 câu): từ đâu đến đâu, bằng gì (en / à), đi thẳng hay đổi tàu xe, và mất bao lâu.'),
          model: 'Je veux aller de Hanoï à Huế en train. Le trajet dure treize heures ! Le train est direct, sans correspondance. À Huế, je continue à vélo jusqu’à la rivière.',
          hints: [{ re: '(?<![a-zà-ÿœ])de [A-ZÀ-Ý][a-zà-ÿœë]+ à [A-ZÀ-Ý]', label: L('de + city à + city.', 'Đã có de + thành phố à + thành phố.'), miss: L('Say from where to where: de Lyon à Paris…', 'Nói từ đâu đến đâu: de Lyon à Paris…') },
            { re: '(?<![a-zà-ÿœ])(en (train|bus|voiture|avion|tram)|à (pied|vélo|moto))(?![a-zà-ÿœ])', label: L('A transport with en or à.', 'Đã có phương tiện với en hoặc à.'), miss: L('Add the transport: en train, à vélo…', 'Thêm phương tiện: en train, à vélo…') },
            { re: '(?<![a-zà-ÿœ])dure(nt)?(?![a-zà-ÿœ])', label: L('durer.', 'Đã có durer.'), miss: L('Say how long: le trajet dure…', 'Nói mất bao lâu: le trajet dure…') }],
          checklist: [L('de … à for the route; jusqu’à for “as far as”.', 'de … à cho tuyến đường; jusqu’à cho “đến tận”.'), L('en for transport you sit inside; à for the rest.', 'en cho phương tiện ngồi trong; à cho phần còn lại.')] },
        { id: 'w19d01-s1', kind: 'speak', skill: 'speaking', optional45: true,
          prompt: L('A friend asks how you get to class (or work). Answer with the transport and the time it takes.', 'Một người bạn hỏi bạn đến lớp (hoặc chỗ làm) bằng gì. Trả lời với phương tiện và thời gian.'),
          question: 'Tu viens en cours comment ?', reference: 'Je prends le métro jusqu’à la Part-Dieu, puis je continue à pied. Le trajet dure vingt-cinq minutes.' },
      ],
    },
    {
      id: 'w19d01-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 5, 60: 8 }, outcomes: ['o-itinerary'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        mcq('w19d01-c1', 'grammar', 'travel', L('Le métro ne va pas … l’aéroport.', 'Le métro ne va pas … l’aéroport.'), ['jusqu’à', 'jusqu’au', 'de'], 0, L('Before a vowel: jusqu’à l’aéroport.', 'Trước nguyên âm: jusqu’à l’aéroport.')),
        text('w19d01-c2', 'vocabulary', 'travel', L('Review from week 12: Je ne reviens pas, alors un aller ___, s’il vous plaît.', 'Ôn tuần 12: Je ne reviens pas, alors un aller ___, s’il vous plaît.'), ['simple'], L('No return: un aller simple.', 'Không về: un aller simple.'), { frame: 'Un aller ___, s’il vous plaît.' }),
        mcq('w19d01-c3', 'grammar', 'comparisons', L('Review from week 18: Le train de 6 h 30 coûte 20 € … que le train de 8 h.', 'Ôn tuần 18: Le train de 6 h 30 coûte 20 € … que le train de 8 h.'), ['de moins', 'moins', 'de plus'], 0, L('20 € de moins que.', '20 € de moins que.')),
      ],
    },
  ],
};

day.provenance.created = '2026-11-30';

day.provenance.created = '2026-11-30';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-11-30', by: 'Claude (AI acting as French teacher) + automated QA', notes: "aller simple proposed as new but taught in week 12; replaced with contrôleur. A ?! and a space-before-comma fixed; an English fragment in a French table cell made bilingual. Checked: Lyon–Paris TGV about two hours, arrival at the Paris gare de Lyon, en/à transport split, durer with no preposition." };

require('./_culture')(day);
module.exports = day;
