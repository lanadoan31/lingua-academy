// Week 16 · Day 1 — Passé composé vs imparfait: background and events in one story. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-raconter', fr: 'raconter', pos: 'verb', ipa: 'ʁa.kɔ̃.te', en: 'to tell (a story, what happened)', vi: 'kể (chuyện)',
    ex: { fr: 'Linh raconte son voyage à Grenoble.', en: 'Linh tells the story of her trip to Grenoble.', vi: 'Linh kể về chuyến đi Grenoble của mình.' }, note: L('You saw raconter des histoires in week 15 (Linh’s grandmother).', 'Bạn đã gặp raconter des histoires ở tuần 15 (bà của Linh).') },
  { id: 'v-soudain', fr: 'soudain', pos: 'adverb', ipa: 'su.dɛ̃', en: 'suddenly', vi: 'bỗng nhiên',
    ex: { fr: 'Je lisais. Soudain, on a sonné à la porte.', en: 'I was reading. Suddenly the doorbell rang.', vi: 'Tôi đang đọc sách. Bỗng nhiên có người bấm chuông cửa.' }, note: null },
  { id: 'v-toutacoup', fr: 'tout à coup', pos: 'phrase', ipa: 'tu.ta.ku', en: 'all of a sudden', vi: 'đột nhiên',
    ex: { fr: 'Tout à coup, il a commencé à pleuvoir.', en: 'All of a sudden it started to rain.', vi: 'Đột nhiên trời bắt đầu mưa.' }, note: L('Same meaning as soudain.', 'Nghĩa giống soudain.') },
  { id: 'v-entendre', fr: 'entendre', pos: 'verb', ipa: 'ɑ̃.tɑ̃dʁ', en: 'to hear', vi: 'nghe thấy',
    ex: { fr: 'J’ai entendu un bruit dans la cuisine.', en: 'I heard a noise in the kitchen.', vi: 'Tôi nghe thấy một tiếng động trong bếp.' }, note: L('Past participle entendu, like the -re verbs of week 13.', 'Quá khứ phân từ entendu, như các động từ -re ở tuần 13.') },
  { id: 'v-sonner', fr: 'sonner', pos: 'verb', ipa: 'sɔ.ne', en: 'to ring', vi: 'reo, đổ chuông',
    ex: { fr: 'Le téléphone a sonné à minuit.', en: 'The phone rang at midnight.', vi: 'Điện thoại reo lúc nửa đêm.' }, note: L('On a sonné à la porte = someone rang the doorbell.', 'On a sonné à la porte = có người bấm chuông cửa.') },
  { id: 'v-moment', fr: 'moment', pos: 'noun', gender: 'm', article: 'le', plural: 'moments', ipa: 'mɔ.mɑ̃', en: 'moment', vi: 'lúc, khoảnh khắc',
    ex: { fr: 'À ce moment-là, j’étais dans le bus.', en: 'At that moment I was on the bus.', vi: 'Lúc đó, tôi đang ở trên xe buýt.' }, note: L('À ce moment-là = at that moment (in a story).', 'À ce moment-là = vào lúc đó (trong một câu chuyện).') },
  { id: 'v-heureusement', fr: 'heureusement', pos: 'adverb', ipa: 'ø.ʁøz.mɑ̃', en: 'fortunately, luckily', vi: 'may mà, may thay',
    ex: { fr: 'Heureusement, il n’a pas plu !', en: 'Fortunately it didn’t rain!', vi: 'May mà trời đã không mưa!' }, note: L('The opposite of malheureusement (week 11).', 'Trái nghĩa với malheureusement (tuần 11).') },
  { id: 'v-vite', fr: 'vite', pos: 'adverb', ipa: 'vit', en: 'fast, quickly', vi: 'nhanh',
    ex: { fr: 'Il a vite fermé la fenêtre.', en: 'He quickly shut the window.', vi: 'Anh ấy đóng nhanh cửa sổ.' }, note: null },
];

const day = {
  ...meta(16, 1, 'a2', L('Suddenly: passé composé or imparfait?', 'Bỗng nhiên: passé composé hay imparfait?')),
  prerequisites: ['fr-a2-w15-d06'],
  outcomes: [
    { id: 'o-pc-imp-contrast', ...L('Choose the imparfait for the situation and the passé composé for the events of a story.', 'Chọn imparfait cho bối cảnh và passé composé cho các sự việc trong một câu chuyện.') },
    { id: 'o-interrupted', ...L('Say what was going on when something happened: Je dormais quand le téléphone a sonné.', 'Nói việc gì đang diễn ra thì một việc khác xảy ra: Je dormais quand le téléphone a sonné.') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w16d01-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 6, 60: 8 }, outcomes: ['o-pc-imp-contrast'],
      title: L('New words: telling a story', 'Từ mới: kể chuyện'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w16d01-v-match', 'vocabulary', 'narration', L('Match each word with its meaning.', 'Nối mỗi từ với nghĩa của nó.'),
          [['raconter', L('to tell (a story)', 'kể (chuyện)')], ['soudain', L('suddenly', 'bỗng nhiên')], ['entendre', L('to hear', 'nghe thấy')],
           ['sonner', L('to ring', 'reo, đổ chuông')], ['heureusement', L('fortunately', 'may mà')], ['vite', L('fast, quickly', 'nhanh')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w16d01-v-e1', 'vocabulary', 'narration', L('The opposite of malheureusement is…', 'Từ trái nghĩa với malheureusement là…'), ['soudain', 'heureusement', 'vite'], 1, L('heureusement = fortunately; malheureusement = unfortunately.', 'heureusement = may mà; malheureusement = thật không may.')),
      ],
    },
    {
      id: 'w16d01-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 15, 60: 19 }, outcomes: ['o-pc-imp-contrast', 'o-interrupted'],
      title: L('Grammar: two tenses, one story', 'Ngữ pháp: hai thì, một câu chuyện'),
      grammarTopic: { id: 'g-pc-vs-imparfait', level: 'a2', title: L('Passé composé vs imparfait: events and background', 'Passé composé và imparfait: sự việc và bối cảnh') },
      steps: [
        info('w16d01-g-i1', L('The camera and the photos', 'Máy quay và những tấm ảnh'), [
          { t: 'objective', text: L('By the end of this lesson you can tell a short story: the background in the imparfait, the events in the passé composé.', 'Cuối bài, bạn có thể kể một câu chuyện ngắn: bối cảnh ở imparfait, các sự việc ở passé composé.') },
          { t: 'p', text: L('You know both past tenses. In a real story they work together. The imparfait is the camera filming the scene: the weather, the time, how people felt, what was already going on. The passé composé is the photos: the events, one after another, that move the story forward.', 'Bạn đã biết cả hai thì quá khứ. Trong một câu chuyện thực, chúng đi cùng nhau. Imparfait là máy quay đang quay khung cảnh: thời tiết, thời gian, cảm xúc, việc đang diễn ra. Passé composé là những tấm ảnh: các sự việc nối tiếp nhau, đẩy câu chuyện đi tới.') },
          { t: 'table', head: [L('Question it answers', 'Trả lời cho câu hỏi'), L('Tense', 'Thì'), L('Example', 'Ví dụ')], rows: [
            [L('How was it? What was going on?', 'Lúc đó thế nào? Việc gì đang diễn ra?'), 'imparfait', 'Il faisait nuit. Je regardais un film.'],
            [L('What happened? What happened next?', 'Chuyện gì đã xảy ra? Rồi sao nữa?'), 'passé composé', 'Soudain, on a sonné à la porte. J’ai ouvert.']] },
          { t: 'p', text: L('The classic story sentence: background + quand + event. Je dormais quand le téléphone a sonné (I was sleeping when the phone rang). With pendant que, the background clause follows it: Pendant que je préparais le dîner, ma sœur a téléphoné.', 'Câu kể chuyện kinh điển: bối cảnh + quand + sự việc. Je dormais quand le téléphone a sonné (Tôi đang ngủ thì điện thoại reo). Với pendant que, mệnh đề bối cảnh đứng sau nó: Pendant que je préparais le dîner, ma sœur a téléphoné.') },
          { t: 'tip', text: L('Signal words (clues, not rules). Imparfait: tous les jours, le samedi, souvent, pendant que. Passé composé: soudain, tout à coup, hier, une fois, d’abord / ensuite / enfin (week 13).', 'Từ tín hiệu (gợi ý, không phải quy tắc). Imparfait: tous les jours, le samedi, souvent, pendant que. Passé composé: soudain, tout à coup, hier, une fois, d’abord / ensuite / enfin (tuần 13).') },
          { t: 'examples', rows: [
            ['Je dormais quand le téléphone a sonné.', L('I was sleeping when the phone rang.', 'Tôi đang ngủ thì điện thoại reo.')],
            ['Il faisait froid, alors nous sommes restés à la maison.', L('It was cold, so we stayed at home.', 'Trời lạnh nên chúng tôi ở nhà.')],
            ['Pendant que Linh travaillait, Bastien a envoyé un message.', L('While Linh was working, Bastien sent a message.', 'Trong lúc Linh đang làm việc, Bastien đã gửi tin nhắn.')]] },
          { t: 'compare', text: L('English: “was doing” is usually the imparfait, “did” is usually the passé composé. Vietnamese: đang (đang ngủ) for the background, thì / đã for the event.', 'Tiếng Anh: “was doing” thường là imparfait, “did” thường là passé composé. Tiếng Việt: đang (đang ngủ) cho bối cảnh, thì / đã cho sự việc.') },
          { t: 'mistakes', rows: [
            ['Je regardais la télé quand Hugo arrivait.', 'Je regardais la télé quand Hugo est arrivé.', L('The arrival is one event: passé composé.', 'Việc đến là một sự việc: passé composé.')],
            ['Pendant que mon frère a fait ses devoirs, j’ai regardé un film.', 'Pendant que mon frère faisait ses devoirs, j’ai regardé un film.', L('After pendant que: the imparfait (action in progress).', 'Sau pendant que: imparfait (hành động đang diễn ra).')],
            ['Quand j’étais petit, j’ai joué au foot tous les dimanches.', 'Quand j’étais petit, je jouais au foot tous les dimanches.', L('tous les dimanches = a habit: imparfait (week 15).', 'tous les dimanches = thói quen: imparfait (tuần 15).')]] },
        ]),
        mcq('w16d01-g-e1', 'grammar', 'pc-imparfait', L('J’… la radio quand Linh est arrivée.', 'J’… la radio quand Linh est arrivée.'), ['écoutais', 'ai écouté', 'écoute'], 0, L('Action in progress (background): imparfait.', 'Hành động đang diễn ra (bối cảnh): imparfait.')),
        text('w16d01-g-e2', 'grammar', 'pc-imparfait', L('Complete with sonner in the passé composé: Je dormais quand le téléphone ___.', 'Hoàn thành với sonner ở passé composé: Je dormais quand le téléphone ___.'), ['a sonné'], L('One event interrupts the background: a sonné.', 'Một sự việc cắt ngang bối cảnh: a sonné.'), { frame: 'Je dormais quand le téléphone ___.' }),
        mcq('w16d01-g-e3', 'grammar', 'pc-imparfait', L('Il … froid, alors nous sommes restés à la maison.', 'Il … froid, alors nous sommes restés à la maison.'), ['a fait', 'fait', 'faisait'], 2, L('The weather is background: il faisait froid.', 'Thời tiết là bối cảnh: il faisait froid.')),
        text('w16d01-g-e4', 'grammar', 'pc-imparfait', L('Complete with entendre in the passé composé: Soudain, j’___ un bruit.', 'Hoàn thành với entendre ở passé composé: Soudain, j’___ un bruit.'), ['ai entendu'], L('soudain + one event: j’ai entendu.', 'soudain + một sự việc: j’ai entendu.'), { frame: 'Soudain, j’___ un bruit.' }),
        mcq('w16d01-g-e5', 'grammar', 'pc-imparfait', L('Pendant que je préparais le dîner, ma sœur … trois fois.', 'Pendant que je préparais le dîner, ma sœur … trois fois.'), ['téléphonait', 'a téléphoné', 'téléphone'], 1, L('trois fois = counted events: passé composé.', 'trois fois = sự việc đếm được: passé composé.')),
        mcq('w16d01-g-e6', 'grammar', 'pc-imparfait', L('Which sentence is correct?', 'Câu nào đúng?'), ['Quand Hugo est arrivé, nous regardions un film.', 'Quand Hugo arrivait, nous avons regardé un film.', 'Quand Hugo est arrivé, nous avons regardions un film.'], 0, L('Event (est arrivé) + background (regardions).', 'Sự việc (est arrivé) + bối cảnh (regardions).')),
        text('w16d01-g-e7', 'grammar', 'pc-imparfait', L('Complete with regarder in the imparfait: Quand Hugo est arrivé, nous ___ un film.', 'Hoàn thành với regarder ở imparfait: Quand Hugo est arrivé, nous ___ un film.'), ['regardions'], L('The film was already on: imparfait, nous regardions.', 'Bộ phim đang chiếu: imparfait, nous regardions.'), { frame: 'Quand Hugo est arrivé, nous ___ un film.' }),
        mcq('w16d01-g-e8', 'grammar', 'pc-imparfait', L('Quand nous étions enfants, tous les soirs, nous … au parc.', 'Quand nous étions enfants, tous les soirs, nous … au parc.'), ['allions', 'sommes allés', 'allons'], 0, L('tous les soirs = a habit in the past: imparfait.', 'tous les soirs = thói quen trong quá khứ: imparfait.')),
        order('w16d01-g-e9', 'grammar', 'pc-imparfait', L('Put the words in order: “I was sleeping when the phone rang.”', 'Sắp xếp các từ: “Tôi đang ngủ thì điện thoại reo.”'),
          ['Je', 'dormais', 'quand', 'le', 'téléphone', 'a', 'sonné'], L('Background (imparfait) + quand + event (passé composé).', 'Bối cảnh (imparfait) + quand + sự việc (passé composé).'), ['téléphone', 'a', 'Je', 'quand', 'sonné', 'le', 'dormais'], { alts: [['Quand', 'le', 'téléphone', 'a', 'sonné', 'je', 'dormais']] }),
      ],
    },
    {
      id: 'w16d01-listen', type: 'listening', skill: 'listening', minutes: { 45: 12, 60: 16 }, outcomes: ['o-pc-imp-contrast', 'o-interrupted'],
      title: L('Listening: the weekend, told in two tenses', 'Nghe: cuối tuần, kể bằng hai thì'),
      steps: [
        { id: 'w16d01-l-d1', kind: 'dialogue', heading: L('Racontez votre week-end !', 'Racontez votre week-end !'), context: L('Monday 1 February. The French class meets for the first time in room 15, on the second floor.', 'Thứ hai, ngày 1 tháng hai. Lớp tiếng Pháp học buổi đầu tiên ở phòng 15, tầng hai.'), lines: [
          { sp: 'Mme Dubois', fr: 'Bienvenue dans la salle 15 ! Alors, racontez : qu’est-ce que vous avez fait ce week-end ?', en: 'Welcome to room 15! So, tell us: what did you do this weekend?', vi: 'Chào mừng đến phòng 15! Nào, kể đi: cuối tuần các em đã làm gì?' },
          { sp: 'Minh', fr: 'Samedi, je regardais un match à la télévision quand Hugo a téléphoné. Alors, le soir, nous sommes allés au cinéma.', en: 'On Saturday I was watching a match on TV when Hugo phoned. So in the evening we went to the cinema.', vi: 'Thứ bảy, em đang xem một trận đấu trên ti vi thì Hugo gọi điện. Thế là buổi tối, bọn em đi xem phim.' },
          { sp: 'Sofia', fr: 'Moi, j’ai travaillé samedi soir à l’hôpital. Dimanche, je dormais encore à midi quand ma sœur Carmen a téléphoné de Madrid !', en: 'I worked on Saturday night at the hospital. On Sunday I was still sleeping at midday when my sister Carmen phoned from Madrid!', vi: 'Em thì làm việc tối thứ bảy ở bệnh viện. Chủ nhật, 12 giờ trưa em vẫn đang ngủ thì chị Carmen gọi điện từ Madrid!' },
          { sp: 'Anna', fr: 'Il faisait très froid dimanche. Je suis restée à la maison et j’ai lu un roman.', en: 'It was very cold on Sunday. I stayed at home and read a novel.', vi: 'Chủ nhật trời rất lạnh. Em ở nhà và đọc một cuốn tiểu thuyết.' },
          { sp: 'Linh', fr: 'Pendant que je préparais le déjeuner dimanche, ma grand-mère a téléphoné de Hanoï. Nous avons parlé pendant une heure !', en: 'While I was making lunch on Sunday, my grandmother phoned from Hanoi. We talked for an hour!', vi: 'Trong lúc em đang nấu bữa trưa chủ nhật, bà em gọi điện từ Hà Nội. Hai bà cháu nói chuyện cả một tiếng!' },
          { sp: 'Mme Dubois', fr: 'Très bien ! Vous voyez ? La situation à l’imparfait, les événements au passé composé.', en: 'Very good! You see? The situation in the imparfait, the events in the passé composé.', vi: 'Rất tốt! Các em thấy chưa? Bối cảnh ở imparfait, các sự việc ở passé composé.' }],
          glossary: [['un événement', L('an event', 'sự việc, sự kiện')], ['alors', L('so, then', 'thế là, vậy nên')]] },
        mcq('w16d01-l-q1', 'listening', 'pc-imparfait', L('What was Minh doing when Hugo phoned?', 'Minh đang làm gì thì Hugo gọi điện?'), ['Watching a match on TV', 'Sleeping', 'Making dinner'], 0, L('je regardais un match… quand Hugo a téléphoné.', 'je regardais un match… quand Hugo a téléphoné.'), { optionsVi: ['Đang xem một trận đấu trên ti vi', 'Đang ngủ', 'Đang nấu bữa tối'] }),
        mcq('w16d01-l-q2', 'listening', 'pc-imparfait', L('Why was Sofia still sleeping at midday on Sunday?', 'Vì sao 12 giờ trưa chủ nhật Sofia vẫn đang ngủ?'), ['She was ill', 'She had worked on Saturday night', 'She had watched a film'], 1, L('j’ai travaillé samedi soir à l’hôpital.', 'j’ai travaillé samedi soir à l’hôpital.'), { optionsVi: ['Cô ấy bị ốm', 'Cô ấy đã làm việc tối thứ bảy', 'Cô ấy đã xem một bộ phim'] }),
        mcq('w16d01-l-q3', 'listening', 'weather', L('Who stayed at home because of the cold?', 'Ai ở nhà vì trời lạnh?'), ['Sofia', 'Linh', 'Anna'], 2, L('Il faisait très froid… Je suis restée à la maison (Anna).', 'Il faisait très froid… Je suis restée à la maison (Anna).'), { optionsVi: ['Sofia', 'Linh', 'Anna'] }),
        mcq('w16d01-l-q4', 'listening', 'pc-imparfait', L('What was Linh doing when her grandmother phoned?', 'Linh đang làm gì thì bà gọi điện?'), ['Reading a novel', 'Making lunch', 'Sleeping'], 1, L('Pendant que je préparais le déjeuner… ma grand-mère a téléphoné.', 'Pendant que je préparais le déjeuner… ma grand-mère a téléphoné.'), { optionsVi: ['Đang đọc tiểu thuyết', 'Đang nấu bữa trưa', 'Đang ngủ'] }),
        mcq('w16d01-l-q5', 'listening', 'pc-imparfait', L('Listen. Background (imparfait) or event (passé composé)?', 'Nghe. Bối cảnh (imparfait) hay sự việc (passé composé)?'), ['background (imparfait)', 'event (passé composé)'], 0, L('Il faisait nuit: the scene, not an event.', 'Il faisait nuit: khung cảnh, không phải sự việc.'), { audio: 'Il faisait nuit et les rues étaient calmes.', optionsVi: ['bối cảnh (imparfait)', 'sự việc (passé composé)'] }),
        mcq('w16d01-l-q6', 'listening', 'pc-imparfait', L('Listen. Background (imparfait) or event (passé composé)?', 'Nghe. Bối cảnh (imparfait) hay sự việc (passé composé)?'), ['background (imparfait)', 'event (passé composé)'], 1, L('Tout à coup + a sonné: an event.', 'Tout à coup + a sonné: một sự việc.'), { audio: 'Tout à coup, on a sonné à la porte.', optionsVi: ['bối cảnh (imparfait)', 'sự việc (passé composé)'] }),
        dictation('w16d01-l-dict1', 'Je dormais quand le téléphone a sonné.', L('dormais (imparfait) + a sonné (passé composé).', 'dormais (imparfait) + a sonné (passé composé).')),
      ],
    },
    {
      id: 'w16d01-produce', type: 'production', skill: 'writing', minutes: { 45: 7, 60: 9 }, outcomes: ['o-pc-imp-contrast', 'o-interrupted'],
      title: L('Writing and speaking: your weekend story', 'Viết và nói: chuyện cuối tuần của bạn'),
      steps: [
        { id: 'w16d01-w1', kind: 'write', skill: 'writing',
          prompt: L('Write 4 sentences about last weekend: the situation (weather or how you felt) in the imparfait, two events in the passé composé, and one sentence with quand or pendant que.', 'Viết 4 câu về cuối tuần vừa rồi: bối cảnh (thời tiết hoặc cảm xúc) ở imparfait, hai sự việc ở passé composé, và một câu với quand hoặc pendant que.'),
          model: 'Dimanche, il faisait froid et j’étais un peu fatigué. Le matin, j’ai lu un roman. Je lisais quand ma mère a téléphoné. Heureusement, l’après-midi, j’ai dormi !',
          hints: [{ re: '(?<![a-zà-ÿœ])(?!(mais|jamais|français|anglais|vrais|frais)(?![a-zà-ÿœ]))[a-zéèêâîôç]+(ais|ait|ions|iez|aient)(?![a-zà-ÿœ])', label: L('A verb in the imparfait.', 'Đã có động từ ở imparfait.'), miss: L('Describe the situation: il faisait froid, j’étais fatigué(e)…', 'Miêu tả bối cảnh: il faisait froid, j’étais fatigué(e)…') },
            { re: "(?<![a-zà-ÿœ])(ai|as|a|avons|avez|ont|suis|es|est|sommes|êtes|sont) [a-zà-ÿœ]+(é|u|i|t)(e|es|s)?(?![a-zà-ÿœ])", label: L('A verb in the passé composé.', 'Đã có động từ ở passé composé.'), miss: L('Add an event: j’ai lu, ma mère a téléphoné…', 'Thêm một sự việc: j’ai lu, ma mère a téléphoné…') },
            { re: '(?<![a-zà-ÿœ])(quand|pendant que)(?![a-zà-ÿœ])', label: L('quand or pendant que.', 'Đã có quand hoặc pendant que.'), miss: L('Join a background and an event: Je lisais quand…', 'Nối bối cảnh và sự việc: Je lisais quand…') }],
          checklist: [L('Imparfait for the situation; passé composé for the events.', 'Imparfait cho bối cảnh; passé composé cho sự việc.'), L('quand + the event in the passé composé.', 'quand + sự việc ở passé composé.'), L('Pendant que + the imparfait.', 'Pendant que + imparfait.')] },
        { id: 'w16d01-s1', kind: 'speak', skill: 'speaking', optional45: true,
          prompt: L('A friend asks about your weekend. Give the situation, then one event.', 'Một người bạn hỏi về cuối tuần của bạn. Nêu bối cảnh, rồi một sự việc.'),
          question: 'Qu’est-ce que tu as fait ce week-end ? Raconte !', reference: 'Samedi, il pleuvait, alors je suis resté chez moi. Je regardais une série quand mon frère est arrivé, et nous avons préparé le dîner ensemble.' },
      ],
    },
    {
      id: 'w16d01-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 5, 60: 8 }, outcomes: ['o-pc-imp-contrast'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        mcq('w16d01-c1', 'grammar', 'pc-imparfait', L('Quand j’étais petit, tous les dimanches, nous … chez ma grand-mère.', 'Quand j’étais petit, tous les dimanches, nous … chez ma grand-mère.'), ['mangions', 'avons mangé', 'mangeons'], 0, L('tous les dimanches = a past habit: imparfait (week 15).', 'tous les dimanches = thói quen trong quá khứ: imparfait (tuần 15).')),
        text('w16d01-c2', 'grammar', 'passe-compose-etre', L('Review from week 14 — complete with partir in the passé composé: Elles ___ à 8 h.', 'Ôn tuần 14 — hoàn thành với partir ở passé composé: Elles ___ à 8 h.'), ['sont parties'], L('partir takes être; elles → parties.', 'partir đi với être; elles → parties.'), { frame: 'Elles ___ à 8 h.' }),
        mcq('w16d01-c3', 'grammar', 'participles', L('Review from week 13: Tu as … le film ? (voir)', 'Ôn tuần 13: Tu as … le film ? (voir)'), ['vu', 'vous', 'voir'], 0, L('voir → vu.', 'voir → vu.')),
      ],
    },
  ],
};

day.provenance.created = '2026-11-30';

day.provenance.created = '2026-11-30';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-11-30', by: 'Claude (AI acting as French teacher) + automated QA', notes: "Checked the contrast rule, signal words and all answer keys. The pendant que exercise accepted two readings (ma sœur téléphonait is also correct); added trois fois to force the passé composé. Dates verified: Monday 1 February 2027, class now in room 15 as announced in week 12." };

require('./_culture')(day);
module.exports = day;
