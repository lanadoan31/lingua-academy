// Week 19 · Day 6 — Week 19 review: travel and transport; weekly check. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const day = {
  ...meta(19, 6, 'a2', L('Week 19 review: all aboard', 'Ôn tập tuần 19: mời lên tàu')),
  prerequisites: ['fr-a2-w19-d05'],
  outcomes: [
    { id: 'o-w19-grammar', ...L('Use the travel toolbox: de … à, jusqu’à, dans / il y a / pour, visiter vs rendre visite à.', 'Dùng bộ công cụ du lịch: de … à, jusqu’à, dans / il y a / pour, visiter và rendre visite à.') },
    { id: 'o-w19-skills', ...L('Understand announcements, boards and directions; handle a counter conversation; tell a trip.', 'Hiểu thông báo, bảng giờ và chỉ dẫn; giao tiếp ở quầy vé; kể về một chuyến đi.') },
  ],
  vocabulary: [],
  activities: [
    {
      id: 'w19d06-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 10, 60: 13 }, outcomes: ['o-w19-grammar'],
      title: L('Review: the travel toolbox', 'Ôn tập: bộ công cụ du lịch'),
      grammarTopic: { id: 'g-w19-review', level: 'a2', title: L('Week 19 grammar review', 'Ôn tập ngữ pháp tuần 19') },
      steps: [
        info('w19d06-g-sum', L('The week at a glance', 'Cả tuần tóm tắt'), [
          { t: 'objective', text: L('Today you review itineraries, announcements, time words and the counter — and this week’s words.', 'Hôm nay bạn ôn lại hành trình, thông báo, các từ chỉ thời gian và quầy vé — cùng từ vựng tuần này.') },
          { t: 'table', head: [L('Tool', 'Công cụ'), L('Pattern', 'Mẫu câu'), L('Example', 'Ví dụ')], rows: [
            [L('Route', 'Tuyến đường'), 'de … à · jusqu’à', 'de Lyon à Paris · jusqu’au terminus'],
            [L('Transport', 'Phương tiện'), L('en (inside) · à (on)', 'en (ngồi trong) · à (ở trên)'), 'en train · à vélo'],
            [L('Time', 'Thời gian'), 'dans · il y a · pour · durer', 'Je pars dans deux jours pour le week-end.'],
            [L('Visiting', 'Thăm'), L('visiter + place · rendre visite à + person', 'visiter + nơi · rendre visite à + người'), 'visiter Paris · rendre visite à Thu'],
            [L('Problems', 'Sự cố'), L('j’ai raté… · échanger · le suivant', 'j’ai raté… · échanger · le suivant'), 'J’ai raté mon train : je prends le suivant.']] },
        ]),
        mcq('w19d06-g-e1', 'grammar', 'travel', L('Le trajet … Lyon … Grenoble dure une heure et demie.', 'Le trajet … Lyon … Grenoble dure une heure et demie.'), ['de / à', 'à / de', 'de / jusqu’à'], 0, L('de … à.', 'de … à.')),
        text('w19d06-g-e2', 'grammar', 'travel', L('Complete: Le bus va ___ terminus. (jusqu’à + le)', 'Hoàn thành: Le bus va ___ terminus. (jusqu’à + le)'), ['jusqu’au'], L('jusqu’à + le → jusqu’au.', 'jusqu’à + le → jusqu’au.'), { frame: 'Le bus va ___ terminus.' }),
        mcq('w19d06-g-e3', 'grammar', 'travel', L('Yuki arrive … trois jours !', 'Yuki arrive … trois jours !'), ['il y a', 'dans', 'pendant'], 1, L('Future: dans trois jours.', 'Tương lai: dans trois jours.')),
        mcq('w19d06-g-e4', 'grammar', 'travel', L('Ce week-end, Linh a … sa cousine Thu.', 'Ce week-end, Linh a … sa cousine Thu.'), ['visité', 'rendu visite à', 'rendu visite'], 1, L('A person: rendre visite à.', 'Một người: rendre visite à.')),
        text('w19d06-g-e5', 'grammar', 'travel', L('Complete with durer: Le trajet ___ vingt minutes à pied.', 'Hoàn thành với durer: Le trajet ___ vingt minutes à pied.'), ['dure'], L('le trajet dure…', 'le trajet dure…'), { frame: 'Le trajet ___ vingt minutes à pied.' }),
        mcq('w19d06-g-e6', 'grammar', 'travel', L('Nous voyageons … avion, puis nous continuons … pied.', 'Nous voyageons … avion, puis nous continuons … pied.'), ['en / à', 'à / en', 'en / de'], 0, L('en avion, à pied.', 'en avion, à pied.')),
        order('w19d06-g-e7', 'grammar', 'travel', L('Put the words in order: “I need to exchange my ticket.”', 'Sắp xếp các từ: “Tôi cần đổi vé.”'),
          ['J’ai', 'besoin', 'd’échanger', 'mon', 'billet'], L('avoir besoin de + infinitive.', 'avoir besoin de + động từ nguyên mẫu.'), ['mon', 'd’échanger', 'J’ai', 'billet', 'besoin']),
      ],
    },
    {
      id: 'w19d06-listen', type: 'listening', skill: 'listening', minutes: { 45: 9, 60: 12 }, outcomes: ['o-w19-skills'],
      title: L('Listening check', 'Kiểm tra nghe'),
      steps: [
        { id: 'w19d06-l-d1', kind: 'dialogue', heading: L('Le récit du lundi', 'Le récit du lundi'), context: L('Monday 1 March. Mme Dubois asks about the weekend — Linh has a story.', 'Thứ hai, ngày 1 tháng ba. Cô Dubois hỏi về cuối tuần — Linh có chuyện để kể.'), lines: [
          { sp: 'Mme Dubois', fr: 'Alors, ce week-end à Paris, Linh ?', en: 'So, that weekend in Paris, Linh?', vi: 'Nào, cuối tuần ở Paris thế nào, Linh?' },
          { sp: 'Linh', fr: 'Super ! Mais le départ était difficile : changement de voie au dernier moment, et j’ai couru… euh, je suis allée très vite jusqu’à la voie F !', en: 'Great! But the departure was tricky: a platform change at the last minute, and I ran… er, I went very fast to platform F!', vi: 'Tuyệt lắm ạ! Nhưng lúc khởi hành thì vất vả: đổi đường tàu vào phút chót, em phải chạy… à, em đi thật nhanh đến đường F!' },
          { sp: 'Mme Dubois', fr: 'Et à Paris ?', en: 'And in Paris?', vi: 'Thế ở Paris?' },
          { sp: 'Linh', fr: 'J’ai rendu visite à ma cousine Thu. Samedi, nous avons visité son quartier et nous avons mangé le meilleur phở de Paris. Dimanche matin, il pleuvait, mais nous avons vu la tour Eiffel !', en: 'I visited my cousin Thu. On Saturday we explored her neighbourhood and ate the best phở in Paris. On Sunday morning it was raining, but we saw the Eiffel Tower!', vi: 'Em đến thăm chị họ Thu. Thứ bảy, hai chị em đi thăm khu phố của chị ấy và ăn tô phở ngon nhất Paris. Sáng chủ nhật trời mưa, nhưng bọn em vẫn ngắm được tháp Eiffel!' },
          { sp: 'Minh', fr: 'Et le retour ?', en: 'And the return?', vi: 'Thế chuyến về?' },
          { sp: 'Linh', fr: 'Parfait : train à l’heure, voie 9, et j’ai dormi pendant tout le trajet. Paris, c’est beau — mais mon lit aussi !', en: 'Perfect: train on time, platform 9, and I slept for the whole journey. Paris is beautiful — but so is my bed!', vi: 'Hoàn hảo ạ: tàu đúng giờ, đường 9, và em ngủ suốt cả chặng. Paris đẹp thật — nhưng cái giường của em cũng đẹp!' }],
          glossary: [['le récit', L('the account, the story', 'bài kể, câu chuyện')], ['au dernier moment', L('at the last minute', 'vào phút chót')]] },
        mcq('w19d06-l-q1', 'listening', 'travel', L('What made the departure difficult?', 'Điều gì làm lúc khởi hành vất vả?'), ['A platform change at the last minute', 'A fifteen-minute delay', 'A lost ticket'], 0, L('changement de voie au dernier moment.', 'changement de voie au dernier moment.'), { optionsVi: ['Đổi đường tàu vào phút chót', 'Chậm mười lăm phút', 'Mất vé'] }),
        mcq('w19d06-l-q2', 'listening', 'travel', L('What did Linh and Thu do on Saturday?', 'Thứ bảy Linh và Thu làm gì?'), ['They saw the Eiffel Tower', 'They explored the neighbourhood and ate phở', 'They went to a museum'], 1, L('nous avons visité son quartier et nous avons mangé le meilleur phở.', 'nous avons visité son quartier et nous avons mangé le meilleur phở.'), { optionsVi: ['Ngắm tháp Eiffel', 'Đi thăm khu phố và ăn phở', 'Đi bảo tàng'] }),
        mcq('w19d06-l-q3', 'listening', 'pc-imparfait', L('« Il pleuvait, mais nous avons vu la tour Eiffel » — il pleuvait is…', '« Il pleuvait, mais nous avons vu la tour Eiffel » — il pleuvait là…'), ['the background (imparfait)', 'an event (passé composé)'], 0, L('The weather behind the event: imparfait (week 16).', 'Thời tiết làm nền cho sự việc: imparfait (tuần 16).'), { optionsVi: ['bối cảnh (imparfait)', 'sự việc (passé composé)'] }),
        mcq('w19d06-l-q4', 'listening', 'travel', L('Listen. What does the traveller need?', 'Nghe. Hành khách cần gì?'), ['To exchange a ticket', 'A one-way to Dijon', 'A waiting room'], 0, L('échanger mon billet.', 'échanger mon billet.'), { audio: 'Bonjour, j’ai besoin d’échanger mon billet, s’il vous plaît.', optionsVi: ['Đổi vé', 'Vé một chiều đi Dijon', 'Phòng chờ'] }),
        dictation('w19d06-l-dict1', 'Nous avons visité Paris et le trajet a duré deux heures.', L('visité (place), a duré (passé composé).', 'visité (nơi chốn), a duré (passé composé).')),
      ],
    },
    {
      id: 'w19d06-read', type: 'reading', skill: 'reading', minutes: { 45: 8, 60: 10 }, outcomes: ['o-w19-skills'],
      title: L('Reading check', 'Kiểm tra đọc'),
      steps: [
        { id: 'w19d06-r-text', kind: 'reading', heading: L('Le train : trois questions fréquentes', 'Le train : trois questions fréquentes'), words: 95, origin: 'original',
          intro: L('From a (fictional) rail company help page.', 'Từ trang trợ giúp của một công ty đường sắt (hư cấu).'),
          paras: [
            'J’ai raté mon train. Qu’est-ce que je fais ? — Pas de panique : allez au guichet ou sur l’application. Ce billet n’est pas remboursé, mais vous pouvez souvent prendre le train suivant.',
            'Mon train a du retard. — Regardez le tableau des départs : les retards se trouvent à côté de la voie. Avec plus de trente minutes de retard, une partie du prix est remboursée.',
            'Où se trouve ma place ? — Sur le billet : voiture, puis place. Par exemple, « voiture 14, place 32 ». Les numéros de voiture s’affichent sur le quai, avant le départ du train.'],
          annotations: {
            'a-affiche': { fr: 's’afficher', en: 'to be displayed', vi: 'hiển thị', note: null } } },
        mcq('w19d06-r-q1', 'reading', 'travel', L('You missed your train. What does the page say?', 'Bạn lỡ tàu. Trang trợ giúp nói gì?'), ['You lose the ticket', 'You can often take the next train', 'You must buy a plane ticket'], 1, L('vous pouvez souvent prendre le train suivant.', 'vous pouvez souvent prendre le train suivant.'), { optionsVi: ['Bạn mất vé', 'Bạn thường có thể đi chuyến kế tiếp', 'Bạn phải mua vé máy bay'] }),
        mcq('w19d06-r-q2', 'reading', 'travel', L('When is part of the price refunded?', 'Khi nào một phần tiền vé được hoàn?'), ['With any delay', 'With more than 30 minutes’ delay', 'Never'], 1, L('Avec plus de trente minutes de retard.', 'Avec plus de trente minutes de retard.'), { optionsVi: ['Cứ chậm là được hoàn', 'Khi chậm hơn 30 phút', 'Không bao giờ'] }),
        mcq('w19d06-r-q3', 'reading', 'travel', L('« Voiture 14, place 32 » — what does voiture mean here?', '« Voiture 14, place 32 » — voiture ở đây nghĩa là gì?'), ['A car', 'The coach of the train', 'The platform'], 1, L('On a train, la voiture is the coach (week 19).', 'Trên tàu, la voiture là toa tàu (tuần 19).'), { optionsVi: ['Một chiếc ô tô', 'Toa tàu', 'Sân ga'] }),
        mcq('w19d06-r-q4', 'reading', 'travel', L('Where do the coach numbers appear?', 'Số toa hiển thị ở đâu?'), ['On the app only', 'On the platform, before departure', 'In the waiting room'], 1, L('s’affichent sur le quai, avant le départ.', 's’affichent sur le quai, avant le départ.'), { optionsVi: ['Chỉ trên ứng dụng', 'Trên sân ga, trước giờ tàu chạy', 'Trong phòng chờ'] }),
      ],
    },
    {
      id: 'w19d06-produce', type: 'production', skill: 'writing', minutes: { 45: 10, 60: 14 }, outcomes: ['o-w19-skills'],
      title: L('Writing and speaking check', 'Kiểm tra viết và nói'),
      steps: [
        { id: 'w19d06-w1', kind: 'write', skill: 'writing',
          prompt: L('Tell a real or invented trip (50–70 words) in the past: the route (de … à, en train / en bus…), one problem or surprise, who or what you visited, and the return.', 'Kể một chuyến đi có thật hoặc tự nghĩ (50–70 từ) ở thì quá khứ: tuyến đường (de … à, en train / en bus…), một sự cố hoặc bất ngờ, bạn đã thăm ai hoặc nơi nào, và chuyến về.'),
          model: 'L’année dernière, je suis allée de Hanoï à Đà Nẵng en train de nuit. Le trajet a duré quinze heures ! Dans le train, j’ai dormi et j’ai regardé la mer le matin. À Đà Nẵng, j’ai rendu visite à mon oncle et nous avons visité la vieille ville de Hội An. Au retour, l’avion a eu deux heures de retard — mais le voyage était inoubliable.',
          hints: [{ re: '(?<![a-zà-ÿœ])de [A-ZÀ-ÝĐ][a-zà-ÿœà-ỹ]+ à [A-ZÀ-ÝĐ]', label: L('The route: de … à.', 'Đã có tuyến đường: de … à.'), miss: L('Say the route: de Lyon à Paris…', 'Nêu tuyến đường: de Lyon à Paris…') },
            { re: "(?<![a-zà-ÿœ])(ai|as|a|avons|avez|ont|suis|es|est|sommes|êtes|sont) [a-zà-ÿœ]+(é|u|i|t)(e|es|s)?(?![a-zà-ÿœ])", label: L('The passé composé.', 'Đã có passé composé.'), miss: L('Tell the events in the past: j’ai pris…, je suis allé(e)…', 'Kể sự việc ở quá khứ: j’ai pris…, je suis allé(e)…') },
            { re: '(?<![a-zà-ÿœ])(visité|rendu visite)(?![a-zà-ÿœ])', label: L('visiter or rendre visite à.', 'Đã có visiter hoặc rendre visite à.'), miss: L('Say what or whom you visited.', 'Nói bạn đã thăm nơi nào hoặc ai.') },
            { re: '(?<![a-zà-ÿœ])(retour|retard|repars|repartie?)(?![a-zà-ÿœ])', label: L('The return (or a delay).', 'Đã có chuyến về (hoặc sự chậm trễ).'), miss: L('End with the return: au retour…', 'Kết thúc bằng chuyến về: au retour…') }],
          checklist: [L('en + transport; de … à for the route.', 'en + phương tiện; de … à cho tuyến đường.'), L('Past tenses from weeks 13–16.', 'Các thì quá khứ của tuần 13–16.'), L('50 to 70 words.', 'Từ 50 đến 70 từ.')] },
        { id: 'w19d06-s1', kind: 'speak', skill: 'speaking',
          prompt: L('At the counter: you need a return to Paris for next Saturday, leaving in the morning, and you ask the price and the platform.', 'Ở quầy vé: bạn cần vé khứ hồi đi Paris thứ bảy tới, đi buổi sáng, và bạn hỏi giá cùng đường tàu.'),
          question: 'Bonjour ! Je peux vous aider ?', reference: 'Bonjour ! J’ai besoin d’un aller-retour pour Paris, samedi prochain, départ le matin. Ça coûte combien ? … Et le train part de quelle voie ?' },
        { id: 'w19d06-s2', kind: 'speak', skill: 'speaking', optional45: true,
          prompt: L('A friend wants to come to your place by public transport. Give the directions aloud: line, direction, stop, then the street.', 'Một người bạn muốn đến nhà bạn bằng phương tiện công cộng. Hãy chỉ đường thành tiếng: tuyến, hướng, bến xuống, rồi đường phố.'),
          question: 'Je viens chez toi samedi — c’est quel chemin ?', reference: 'Prends la ligne A, direction Vaulx-en-Velin, et descends à la troisième station. Puis marche jusqu’au bout de la rue : mon immeuble se trouve au coin, en face de la boulangerie.' },
      ],
    },
    {
      id: 'w19d06-check', type: 'consolidation', skill: 'review', minutes: { 45: 8, 60: 11 }, outcomes: ['o-w19-grammar', 'o-w19-skills'],
      title: L('Weekly check', 'Kiểm tra tuần'),
      steps: [
        info('w19d06-c-intro', L('Your week 19 self-check', 'Tự kiểm tra tuần 19'), [
          { t: 'p', text: L('Ten questions on this week. Aim for at least eight correct. This is a self-check for practice, not an official or scored test; review any lesson where you miss more than one question.', 'Mười câu hỏi về tuần này. Hãy cố gắng đúng ít nhất tám câu. Đây là bài tự kiểm tra để luyện tập, không phải bài thi chính thức hay có chấm điểm; hãy ôn lại bài học nào bạn sai nhiều hơn một câu.') },
        ]),
        mcq('w19d06-c1', 'grammar', 'travel', L('Le train … destination de Paris part voie C.', 'Le train … destination de Paris part voie C.'), ['à', 'en', 'de'], 0, L('à destination de.', 'à destination de.')),
        mcq('w19d06-c2', 'grammar', 'travel', L('Le train n’est pas direct : il y a une …', 'Le train n’est pas direct: il y a une …'), ['direction', 'correspondance', 'sortie'], 1, L('une correspondance.', 'une correspondance.')),
        text('w19d06-c3', 'grammar', 'travel', L('Complete: Prends la ligne 14, ___ Aéroport d’Orly.', 'Hoàn thành: Prends la ligne 14, ___ Aéroport d’Orly.'), ['direction'], L('direction + the end station.', 'direction + ga cuối.'), { frame: 'Prends la ligne 14, ___ Aéroport d’Orly.' }),
        mcq('w19d06-c4', 'grammar', 'travel', L('Je pars … une semaine. (in a week from now)', 'Je pars … une semaine. (một tuần nữa)'), ['il y a', 'pendant', 'dans'], 2, L('Future: dans une semaine.', 'Tương lai: dans une semaine.')),
        mcq('w19d06-c5', 'grammar', 'travel', L('Dimanche, nous … nos grands-parents.', 'Dimanche, nous … nos grands-parents.'), ['visitons', 'rendons visite à', 'visitons à'], 1, L('People: rendre visite à.', 'Với người: rendre visite à.')),
        mcq('w19d06-c6', 'listening', 'travel', L('Listen. Which platform?', 'Nghe. Đường tàu nào?'), ['Voie 9', 'Voie 5', 'Voie 2'], 0, L('voie neuf.', 'voie neuf.'), { audio: 'Le train partira voie neuf.' }),
        text('w19d06-c7', 'grammar', 'travel', L('Complete: Le trajet ___ deux heures.', 'Hoàn thành: Le trajet ___ deux heures.'), ['dure'], L('durer.', 'durer.'), { frame: 'Le trajet ___ deux heures.' }),
        mcq('w19d06-c8', 'grammar', 'travel', L('J’ai raté mon train : je prends le train …', 'J’ai raté mon train: je prends le train …'), ['dernier', 'suivant', 'direct'], 1, L('le train suivant.', 'le train suivant.')),
        mcq('w19d06-c9', 'listening', 'travel', L('Listen. What is the problem?', 'Nghe. Vấn đề là gì?'), ['A delay', 'A platform change', 'A cancelled train'], 1, L('changement de voie.', 'changement de voie.'), { audio: 'Attention : changement de voie pour le train de quinze heures douze.', optionsVi: ['Chậm trễ', 'Đổi đường tàu', 'Chuyến bị bỏ'] }),
        mcq('w19d06-c10', 'grammar', 'travel', L('« Je suis perdue ! » Elle cherche…', '« Je suis perdue ! » Cô ấy đang tìm…'), ['son chemin', 'sa monnaie', 'sa valise'], 0, L('chercher son chemin = to look for the way; demander son chemin = to ask the way.', 'chercher son chemin = tìm đường; demander son chemin = hỏi đường.'), { optionsVi: ['đường đi', 'tiền lẻ', 'va li'] }),
      ],
    },
  ],
};

day.provenance.created = '2026-11-30';

day.provenance.created = '2026-11-30';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-11-30', by: 'Claude (AI acting as French teacher) + automated QA', notes: "Checked the weekly story (platform change from day 2, phở and the Eiffel Tower from days 3-4, je suis partie très vite replacing the untaught couru — Linh even self-corrects). The refund FAQ keeps figures vague and fictional. Hội An, Vaulx-en-Velin added to the allow list." };

require('./_culture')(day);
module.exports = day;
