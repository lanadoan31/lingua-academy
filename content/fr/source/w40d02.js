// Week 40 · Day 2 — B1 milestone week, integration day 2 (listening and pronunciation): hearing the B1 verb forms — passé composé vs imparfait, futur vs conditionnel, nous -ons vs -ions, audible and silent subjunctives, the passive — and what context tells you when the ear can't. The médiathèque's sound check for the August talks; French chanson (Piaf, Brel, Aznavour) and the francophone world. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-paroles-chanson', fr: 'paroles', pos: 'noun', gender: 'f', article: 'les', plural: 'paroles', ipa: 'pa.ʁɔl', en: 'lyrics, the words of a song', vi: 'lời bài hát',
    ex: { fr: 'Édith Piaf a écrit les paroles de « La Vie en rose ».', en: 'Édith Piaf wrote the lyrics of “La Vie en rose”.', vi: 'Édith Piaf đã viết lời bài « La Vie en rose ».' }, note: L('In the plural, les paroles = the lyrics. In the singular, la parole = the floor, speech (week 25).', 'Ở số nhiều, les paroles = lời bài hát. Ở số ít, la parole = lượt nói, lời nói (tuần 25).') },
  { id: 'v-refrain', fr: 'refrain', pos: 'noun', gender: 'm', article: 'le', plural: 'refrains', ipa: 'ʁə.fʁɛ̃', en: 'chorus, refrain', vi: 'điệp khúc',
    ex: { fr: 'Tout le monde chante le refrain.', en: 'Everyone sings the chorus.', vi: 'Mọi người cùng hát điệp khúc.' }, note: null },
  { id: 'v-micro', fr: 'micro', pos: 'noun', gender: 'm', article: 'le', plural: 'micros', ipa: 'mi.kʁo', en: 'microphone, mic', vi: 'micrô',
    ex: { fr: 'Parlez près du micro, s’il vous plaît.', en: 'Speak close to the mic, please.', vi: 'Xin nói gần micrô.' }, note: L('Short for microphone, like la radio, le métro, la photo.', 'Dạng rút gọn của microphone, giống la radio, le métro, la photo.') },
  { id: 'v-haut-parleur', fr: 'haut-parleur', pos: 'noun', gender: 'm', article: 'le', plural: 'haut-parleurs', ipa: 'o.paʁ.lœʁ', en: 'loudspeaker', vi: 'loa',
    ex: { fr: 'Le haut-parleur est trop fort.', en: 'The loudspeaker is too loud.', vi: 'Cái loa to quá.' }, note: L('The h is aspirated: le haut-parleur, des | haut-parleurs (no liaison).', 'Chữ h bật hơi: le haut-parleur, des | haut-parleurs (không nối âm).') },
  { id: 'v-repetition', fr: 'répétition', pos: 'noun', gender: 'f', article: 'la', plural: 'répétitions', ipa: 'ʁe.pe.ti.sjɔ̃', en: 'rehearsal (also: repetition)', vi: 'buổi tập dượt (cũng: sự lặp lại)',
    ex: { fr: 'Demain, c’est la répétition technique.', en: 'Tomorrow is the technical rehearsal.', vi: 'Ngày mai là buổi tập kỹ thuật.' }, note: L('répéter = to rehearse as well as to repeat.', 'répéter = tập dượt, và cũng là lặp lại.') },
  { id: 'v-scene', fr: 'scène', pos: 'noun', gender: 'f', article: 'la', plural: 'scènes', ipa: 'sɛn', en: 'stage; scene', vi: 'sân khấu; cảnh',
    ex: { fr: 'Elle a peur de monter sur scène.', en: 'She is afraid of going on stage.', vi: 'Cô ấy sợ bước lên sân khấu.' }, note: L('sur scène = on stage.', 'sur scène = trên sân khấu.') },
  { id: 'v-tube', fr: 'tube', pos: 'noun', gender: 'm', article: 'le', plural: 'tubes', ipa: 'tyb', en: 'a hit (song) — informal', vi: 'bài hát ăn khách (thân mật)',
    ex: { fr: 'Cette chanson a été un tube en 2010.', en: 'This song was a hit in 2010.', vi: 'Bài hát này từng là một bản hit năm 2010.' }, note: L('Informal. Literally « a tube ».', 'Thân mật. Nghĩa đen là « cái ống ».') },
  { id: 'v-fredonner', fr: 'fredonner', pos: 'verb', ipa: 'fʁə.dɔ.ne', en: 'to hum', vi: 'ngân nga',
    ex: { fr: 'Il fredonne en faisant la cuisine.', en: 'He hums while cooking.', vi: 'Anh ấy ngân nga khi nấu ăn.' }, note: null },
];

const day = {
  ...meta(40, 2, 'b1', L('The sound check: hearing every B1 verb', 'Thử âm thanh: nghe mọi động từ B1')),
  prerequisites: ['fr-b1-w40-d01'],
  outcomes: [
    { id: 'o-hear-b1-verbs', ...L('Hear the difference between the B1 verb forms, and use context when the ear is not enough.', 'Nghe được sự khác biệt giữa các dạng động từ B1, và dùng ngữ cảnh khi tai chưa đủ.') },
    { id: 'o-chanson', ...L('Talk about French songs and singers of the francophone world.', 'Nói về các bài hát và ca sĩ Pháp của thế giới Pháp ngữ.') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w40d02-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 5, 60: 7 }, outcomes: ['o-chanson'],
      title: L('New words: songs and the stage', 'Từ mới: bài hát và sân khấu'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w40d02-v-match', 'vocabulary', 'culture', L('Match each word with its meaning.', 'Nối mỗi từ với nghĩa của nó.'),
          [['les paroles', L('lyrics', 'lời bài hát')], ['le refrain', L('chorus', 'điệp khúc')], ['le micro', L('microphone', 'micrô')], ['le haut-parleur', L('loudspeaker', 'loa')],
           ['la répétition', L('rehearsal', 'buổi tập dượt')], ['la scène', L('stage', 'sân khấu')], ['fredonner', L('to hum', 'ngân nga')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w40d02-v-e1', 'vocabulary', 'culture', L('« Cette chanson a été un énorme tube. » — un tube here is…', '« Cette chanson a été un énorme tube. » — un tube ở đây là…'), ['a big hit', 'a long pipe', 'a bad song'], 0, L('Informal: un tube = a hit song.', 'Thân mật: un tube = bài hát ăn khách.'), { optionsVi: ['một bản hit lớn', 'một cái ống dài', 'một bài hát dở'] }),
      ],
    },
    {
      id: 'w40d02-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 8, 60: 10 }, outcomes: ['o-hear-b1-verbs'],
      title: L('Grammar by ear: what you hear — and what context tells you', 'Ngữ pháp qua tai: điều bạn nghe — và điều ngữ cảnh cho biết'),
      grammarTopic: { id: 'g-hear-b1-verbs', level: 'b1', title: L('Hearing the B1 verb forms: [e] / [ɛ], -ons / -ions, audible subjunctives, est + participle; using context', 'Nghe các dạng động từ B1: [e] / [ɛ], -ons / -ions, giả định thức nghe được, est + phân từ; dùng ngữ cảnh') },
      steps: [
        info('w40d02-g-i1', L('Five pairs to hear', 'Năm cặp cần nghe'), [
          { t: 'objective', text: L('Since week 25 you have met many verb forms that sound almost alike. Today you train your ear on the five pairs that matter most — and you learn what to do when even French speakers say them the same way.', 'Từ tuần 25 bạn đã gặp nhiều dạng động từ nghe gần giống nhau. Hôm nay bạn luyện tai với năm cặp quan trọng nhất — và học cách xử lý khi chính người Pháp cũng nói chúng giống nhau.') },
          { t: 'table', head: [L('Pair', 'Cặp'), L('What you can hear', 'Điều có thể nghe'), L('If the ear is not enough', 'Nếu tai chưa đủ')], rows: [
            ['j’ai chanté · je chantais', L('[e] vs [ɛ] in careful speech', '[e] với [ɛ] khi nói cẩn thận'), L('hier, samedi → event; avant, souvent → habit', 'hier, samedi → sự việc; avant, souvent → thói quen')],
            ['je chanterai · je chanterais', L('[e] vs [ɛ] — many speakers say them the same way', '[e] với [ɛ] — nhiều người nói hai dạng này giống nhau'), L('si + imparfait or a polite request → conditionnel', 'si + imparfait hoặc lời đề nghị lịch sự → conditionnel')],
            ['nous chantons · nous chantions', L('the [j] of -ions', 'âm [j] của -ions'), L('the [j] is always there: listen for it', 'âm [j] luôn có: hãy chú ý nghe')],
            ['il fait · qu’il fasse', L('star subjunctives sound different', 'giả định thức « ngôi sao » nghe khác'), L('il faut que, je veux que → subjonctif', 'il faut que, je veux que → subjonctif')],
            ['c’est fermé · il a fermé', L('est vs a', 'est với a'), L('être + participle → a state or the passive', 'être + phân từ → trạng thái hoặc bị động')]] },
          { t: 'p', text: L('Honest note: in much of France, and especially in the south, many people pronounce -ai, -ais and -ait the same way. So the dictionary difference is real, but you will often decide with your head, not your ears: a time word, si, or a polite context tells you which form it is.', 'Lưu ý thật lòng: ở nhiều vùng của Pháp, nhất là miền nam, nhiều người phát âm -ai, -ais và -ait giống nhau. Vì vậy sự khác biệt trong từ điển là có thật, nhưng bạn thường sẽ quyết định bằng đầu chứ không bằng tai: một từ chỉ thời gian, chữ si, hay một ngữ cảnh lịch sự cho bạn biết đó là dạng nào.') },
        ]),
        mcq('w40d02-g-e1', 'grammar', 'pc-imparfait', L('Listen. An event or a habit?', 'Nghe. Một sự việc hay một thói quen?'), ['An event (passé composé)', 'A habit (imparfait)'], 1, L('Quand j’étais petite… tous les dimanches → a habit: je chantais.', 'Quand j’étais petite… tous les dimanches → thói quen: je chantais.'), { audio: 'Quand j’étais petite, je chantais tous les dimanches avec ma mère.', optionsVi: ['Một sự việc (passé composé)', 'Một thói quen (imparfait)'] }),
        mcq('w40d02-g-e2', 'grammar', 'conditionnel', L('Listen. Futur or conditionnel?', 'Nghe. Tương lai hay conditionnel?'), ['Conditionnel — imagined', 'Futur — a plan'], 0, L('Si j’avais une belle voix… → conditionnel: je chanterais.', 'Si j’avais une belle voix… → conditionnel: je chanterais.'), { audio: 'Si j’avais une belle voix, je chanterais sur scène.', optionsVi: ['Conditionnel — tưởng tượng', 'Tương lai — một dự định'] }),
        mcq('w40d02-g-e3', 'grammar', 'imparfait', L('Listen. Which form do you hear?', 'Nghe. Bạn nghe thấy dạng nào?'), ['nous écoutons', 'nous écoutions'], 1, L('The [j] of -ions: [e.ku.tjɔ̃] — and avant tells you it is the past.', 'Âm [j] của -ions: [e.ku.tjɔ̃] — và avant cho biết đó là quá khứ.'), { audio: 'Avant, nous écoutions la radio le soir.' }),
        mcq('w40d02-g-e4', 'grammar', 'subjonctif', L('Listen. Indicative or subjunctive?', 'Nghe. Thức trần thuật hay giả định?'), ['Subjunctive: qu’il fasse', 'Indicative: il fait'], 0, L('il faut que → qu’il fasse [fas], a star form you can hear.', 'il faut que → qu’il fasse [fas], một dạng « ngôi sao » nghe được.'), { audio: 'Il faut qu’il fasse un test avec le micro.', optionsVi: ['Giả định: qu’il fasse', 'Trần thuật: il fait'] }),
        mcq('w40d02-g-e5', 'grammar', 'passive', L('Listen. Is anyone named who closes the room?', 'Nghe. Có ai được nêu tên là người đóng cửa phòng không?'), ['Yes — the librarian closes it', 'No — la salle est fermée is a state'], 1, L('La salle est fermée: être + participle, a state; nobody is named.', 'La salle est fermée: être + phân từ, một trạng thái; không ai được nêu tên.'), { audio: 'Le lundi, la salle est fermée.', optionsVi: ['Có — cô thủ thư đóng cửa', 'Không — la salle est fermée là một trạng thái'] }),
      ],
    },
    {
      id: 'w40d02-listen', type: 'listening', skill: 'listening', minutes: { 45: 14, 60: 19 }, outcomes: ['o-hear-b1-verbs', 'o-chanson'],
      title: L('Listening: the sound check', 'Nghe: buổi thử âm thanh'),
      steps: [
        { id: 'w40d02-l-d1', kind: 'dialogue', heading: L('« Un, deux, un, deux… »', '« Một, hai, một, hai… »'), context: L('Tuesday 27 July, 16 h, at the médiathèque. Two weeks before the first talk, the librarian tests the microphone, the loudspeaker and the screen. Yuki, Mei and Kenji are there; Kenji tests the old piano.', 'Thứ ba, ngày 27 tháng bảy, 16 giờ, ở thư viện. Hai tuần trước bài thuyết trình đầu tiên, cô thủ thư thử micrô, loa và màn hình. Yuki, Mei và Kenji có mặt; Kenji thử cây đàn piano cũ.'), lines: [
          { sp: 'La bibliothécaire', fr: 'Bonjour à tous ! Aujourd’hui, c’est la répétition technique : on teste le micro, le haut-parleur et l’écran.', en: 'Hello everyone! Today is the technical rehearsal: we’re testing the mic, the loudspeaker and the screen.', vi: 'Chào mọi người! Hôm nay là buổi tập kỹ thuật: chúng ta thử micrô, loa và màn hình.' },
          { sp: 'Yuki', fr: 'Je peux essayer ? « Bonjour à tous. Je vais vous parler du jardin de Monet. » … On m’entend ?', en: 'Can I try? “Hello everyone. I’m going to talk to you about Monet’s garden.” … Can you hear me?', vi: 'Tôi thử được không ạ? « Chào mọi người. Tôi sẽ nói với các bạn về khu vườn của Monet. » … Mọi người có nghe thấy tôi không?' },
          { sp: 'La bibliothécaire', fr: 'Très bien ! Mais ne parlez pas trop près du micro. Kenji, vous pouvez tester le piano ?', en: 'Very well! But don’t speak too close to the mic. Kenji, can you test the piano?', vi: 'Rất tốt! Nhưng đừng nói sát micrô quá. Kenji, anh thử đàn piano giúp được không?' },
          { sp: 'Kenji', fr: 'Bien sûr. Une chanson que tout le monde connaît…', en: 'Of course. A song everyone knows…', vi: 'Tất nhiên. Một bài hát mà ai cũng biết…' },
          { sp: 'Mei', fr: '« La Vie en rose » ! Dans tous les films sur Paris, on entend cette chanson !', en: '“La Vie en rose”! In every film about Paris, you hear this song!', vi: '« La Vie en rose »! Trong mọi bộ phim về Paris, đều nghe thấy bài này!' },
          { sp: 'La bibliothécaire', fr: 'Pas dans tous… mais dans beaucoup, c’est vrai ! C’est Édith Piaf qui a écrit les paroles, en 1945. Elle est née à Paris en 1915, et quand elle était jeune, elle chantait dans la rue.', en: 'Not in every one… but in many, it’s true! It was Édith Piaf who wrote the lyrics, in 1945. She was born in Paris in 1915, and when she was young, she sang in the street.', vi: 'Không phải tất cả… nhưng nhiều phim, đúng vậy! Chính Édith Piaf đã viết lời, năm 1945. Bà sinh ở Paris năm 1915, và hồi trẻ, bà hát ngoài đường phố.' },
          { sp: 'Yuki', fr: 'Et « Non, je ne regrette rien », c’est aussi Piaf ?', en: 'And “Non, je ne regrette rien”, is that Piaf too?', vi: 'Còn « Non, je ne regrette rien », cũng là của Piaf ạ?' },
          { sp: 'La bibliothécaire', fr: 'Oui, en 1960. Mais celle-là, elle ne l’a pas écrite : elle l’a chantée. Et on dit que quand elle la chantait, toute la salle se taisait.', en: 'Yes, in 1960. But that one she didn’t write: she sang it. And they say that when she sang it, the whole hall went silent.', vi: 'Đúng, năm 1960. Nhưng bài đó bà không viết: bà hát nó. Và người ta kể rằng mỗi khi bà hát, cả khán phòng lặng im.' },
          { sp: 'Kenji', fr: 'Ma mère la fredonnait en faisant la cuisine, au Japon. Si je pouvais, je jouerais Piaf tout l’après-midi !', en: 'My mother used to hum it while cooking, in Japan. If I could, I’d play Piaf all afternoon!', vi: 'Mẹ tôi hay ngân nga bài đó khi nấu ăn, ở Nhật. Nếu được, tôi sẽ chơi nhạc Piaf cả buổi chiều!' },
          { sp: 'La bibliothécaire', fr: 'Le 10 août, peut-être, après l’exposé de Yuki ? Il faut que vous veniez à 15 h 30 pour tester le son.', en: 'On 10 August, perhaps, after Yuki’s talk? You need to come at 3.30 p.m. to test the sound.', vi: 'Ngày 10 tháng tám, có lẽ, sau bài thuyết trình của Yuki? Anh cần đến lúc 15 giờ 30 để thử âm thanh.' }],
          glossary: [['tester', L('to test', 'thử, kiểm tra')], ['l’écran', L('the screen (here, for the one picture of each talk)', 'màn hình (ở đây, cho tấm hình duy nhất của mỗi bài)')], ['elle ne l’a pas écrite', L('she didn’t write it (la chanson → écrite: agreement with l’ before avoir)', 'bà không viết nó (la chanson → écrite: hợp giống với l’ đứng trước avoir)')], ['se taire', L('to fall silent (se taisait: imparfait)', 'im lặng (se taisait: imparfait)')]] },
        mcq('w40d02-l-q1', 'listening', 'presentations', L('What is the librarian testing today?', 'Hôm nay cô thủ thư thử những gì?'), ['The mic, the loudspeaker and the screen', 'The lights and the chairs', 'The internet'], 0, L('on teste le micro, le haut-parleur et l’écran.', 'chúng ta thử micrô, loa và màn hình.'), { optionsVi: ['Micrô, loa và màn hình', 'Đèn và ghế', 'Mạng internet'] }),
        mcq('w40d02-l-q2', 'listening', 'culture', L('How does the librarian answer Mei’s « dans tous les films »?', 'Cô thủ thư đáp lại câu « trong mọi bộ phim » của Mei thế nào?'), ['She agrees completely', 'She nuances it: not all, but many', 'She says it is never in films'], 1, L('Pas dans tous… mais dans beaucoup — the French art of nuance.', 'Không phải tất cả… nhưng nhiều — nghệ thuật nói có sắc thái của người Pháp.'), { optionsVi: ['Cô hoàn toàn đồng ý', 'Cô nói cho có sắc thái: không phải tất cả, nhưng nhiều', 'Cô nói không bao giờ có trong phim'] }),
        mcq('w40d02-l-q3', 'listening', 'culture', L('What did Édith Piaf do for « La Vie en rose »?', 'Édith Piaf đã làm gì cho bài « La Vie en rose »?'), ['She wrote the lyrics (1945)', 'She only sang it', 'She wrote it in 1960'], 0, L('C’est Édith Piaf qui a écrit les paroles, en 1945.', 'Chính Édith Piaf đã viết lời, năm 1945.'), { optionsVi: ['Bà viết lời (1945)', 'Bà chỉ hát', 'Bà viết nó năm 1960'] }),
        mcq('w40d02-l-q4', 'listening', 'pc-imparfait', L('« Quand elle la chantait, toute la salle se taisait. » This describes…', '« Quand elle la chantait, toute la salle se taisait. » Câu này mô tả…'), ['one single concert', 'a future concert', 'what happened every time (a habit)'], 2, L('Two imparfaits: what happened each time.', 'Hai imparfait: điều xảy ra mỗi lần.'), { optionsVi: ['một buổi hòa nhạc duy nhất', 'một buổi hòa nhạc sắp tới', 'điều xảy ra mỗi lần (thói quen)'] }),
        mcq('w40d02-l-q5', 'listening', 'conditionnel', L('« Si je pouvais, je jouerais Piaf tout l’après-midi. » Will Kenji play all afternoon?', '« Si je pouvais, je jouerais Piaf tout l’après-midi. » Kenji sẽ chơi cả buổi chiều chứ?'), ['Yes, it is planned', 'No — it is imagined (si + imparfait → conditionnel)'], 1, L('jouerais: conditionnel — a wish, not a plan.', 'jouerais: conditionnel — một mong muốn, không phải dự định.'), { optionsVi: ['Có, đã lên kế hoạch', 'Không — đó là tưởng tượng (si + imparfait → conditionnel)'] }),
        mcq('w40d02-l-q6', 'listening', 'subjonctif', L('When must Kenji come on 10 August, and which form shows the obligation?', 'Ngày 10 tháng tám Kenji phải đến lúc mấy giờ, và dạng nào cho thấy sự bắt buộc?'), ['15 h — vous viendrez', '16 h — vous venez', '15 h 30 — il faut que vous veniez'], 2, L('Il faut que vous veniez à 15 h 30: il faut que + subjunctive.', 'Il faut que vous veniez à 15 h 30: il faut que + giả định.'), { optionsVi: ['15 giờ — vous viendrez', '16 giờ — vous venez', '15 giờ 30 — il faut que vous veniez'] }),
        { id: 'w40d02-l-d2', kind: 'dialogue', heading: L('The librarian’s quiz: « chanson française » or not?', 'Câu đố của cô thủ thư: « chanson française » hay không?'), context: L('Same afternoon. While the screen warms up, the librarian asks the friends a little quiz.', 'Cùng buổi chiều. Trong lúc màn hình khởi động, cô thủ thư đố các bạn một câu đố nhỏ.'), lines: [
          { sp: 'La bibliothécaire', fr: 'Petite question : Jacques Brel, « Ne me quitte pas », 1959. Il était français ?', en: 'Little question: Jacques Brel, “Ne me quitte pas”, 1959. Was he French?', vi: 'Câu hỏi nhỏ: Jacques Brel, « Ne me quitte pas », 1959. Ông ấy là người Pháp à?' },
          { sp: 'Mei', fr: 'Euh… oui ?', en: 'Er… yes?', vi: 'Ơ… phải ạ?' },
          { sp: 'La bibliothécaire', fr: 'Non, belge ! Et Céline Dion vient du Québec, et Stromae, de Bruxelles. La chanson en français ne s’arrête pas aux frontières de la France.', en: 'No, Belgian! And Céline Dion comes from Quebec, and Stromae from Brussels. Songs in French don’t stop at France’s borders.', vi: 'Không, người Bỉ! Còn Céline Dion đến từ Québec, và Stromae từ Brussels. Bài hát tiếng Pháp không dừng lại ở biên giới nước Pháp.' },
          { sp: 'Yuki', fr: 'Et Charles Aznavour ?', en: 'And Charles Aznavour?', vi: 'Còn Charles Aznavour?' },
          { sp: 'La bibliothécaire', fr: 'Né à Paris, de parents arméniens. Il a chanté pendant plus de soixante-dix ans ! Voilà la France aussi.', en: 'Born in Paris, to Armenian parents. He sang for more than seventy years! That’s France too.', vi: 'Sinh ở Paris, cha mẹ là người Armenia. Ông đã hát hơn bảy mươi năm! Đó cũng là nước Pháp.' }],
          glossary: [['belge', L('Belgian', 'người Bỉ')], ['Ne me quitte pas', L('Don’t leave me (a famous love song)', 'Đừng rời xa em (một bản tình ca nổi tiếng)')], ['la frontière', L('the border', 'biên giới')], ['arménien', L('Armenian', 'người Armenia')]] },
        mcq('w40d02-l-q7', 'listening', 'culture', L('What was Jacques Brel’s nationality?', 'Jacques Brel mang quốc tịch gì?'), ['French', 'Belgian', 'Canadian'], 1, L('Non, belge !', 'Không, người Bỉ!'), { optionsVi: ['Pháp', 'Bỉ', 'Canada'] }),
        mcq('w40d02-l-q8', 'listening', 'culture', L('What is the librarian’s point?', 'Ý của cô thủ thư là gì?'), ['Only French singers sing in French', 'Brel and Piaf sang together', 'Songs in French come from the whole francophone world'], 2, L('La chanson en français ne s’arrête pas aux frontières de la France.', 'Bài hát tiếng Pháp không dừng lại ở biên giới nước Pháp.'), { optionsVi: ['Chỉ ca sĩ Pháp mới hát tiếng Pháp', 'Brel và Piaf đã hát cùng nhau', 'Bài hát tiếng Pháp đến từ cả thế giới Pháp ngữ'] }),
        dictation('w40d02-l-dict1', 'Quand elle chantait, toute la salle se taisait.', L('Two imparfaits in -ait [ɛ]; se taisait [sə.tɛ.zɛ].', 'Hai imparfait đuôi -ait [ɛ]; se taisait [sə.tɛ.zɛ].')),
      ],
    },
    {
      id: 'w40d02-pron', type: 'pronunciation', skill: 'pronunciation', minutes: { 45: 8, 60: 10 }, outcomes: ['o-hear-b1-verbs'],
      title: L('Pronunciation: [e] and [ɛ] — say them, then trust the context', 'Phát âm: [e] và [ɛ] — nói được, rồi tin vào ngữ cảnh'),
      steps: [
        info('w40d02-p-i1', L('Smile for [e], open for [ɛ]', 'Cười cho [e], mở miệng cho [ɛ]'), [
          { t: 'table', head: [L('Sound', 'Âm'), L('Mouth', 'Khẩu hình'), L('Spellings in verbs', 'Cách viết trong động từ')], rows: [
            ['[e]', L('closed, lips stretched as in a smile', 'khép, môi kéo như đang cười'), L('-é (chanté), -er (chanter), -ez (chantez), -ai (je chanterai, j’ai)', '-é (chanté), -er (chanter), -ez (chantez), -ai (je chanterai, j’ai)')],
            ['[ɛ]', L('more open, jaw a little lower', 'mở hơn, hàm hạ thấp một chút'), L('-ais, -ait, -aient (je chantais, il chanterait), -è, -ê (père, fête)', '-ais, -ait, -aient (je chantais, il chanterait), -è, -ê (père, fête)')]] },
          { t: 'p', text: L('Practise the pairs slowly: j’ai chanté / je chantais; je chanterai / je chanterais. Then remember the honest note: in fast or regional speech the pairs may sound the same, so a time word or si is your best friend.', 'Luyện các cặp thật chậm: j’ai chanté / je chantais; je chanterai / je chanterais. Rồi nhớ lưu ý thật lòng: khi nói nhanh hoặc theo giọng vùng miền, các cặp này có thể nghe giống nhau, nên một từ chỉ thời gian hay chữ si là người bạn tốt nhất của bạn.') },
        ]),
        mcq('w40d02-p-e1', 'pronunciation', 'sounds', L('Which ending is pronounced [e]?', 'Đuôi nào được phát âm [e]?'), ['chanté', 'chantait', 'chantais'], 0, L('-é = [e]; -ait and -ais = [ɛ].', '-é = [e]; -ait và -ais = [ɛ].')),
        mcq('w40d02-p-e2', 'pronunciation', 'sounds', L('Listen. What do you hear?', 'Nghe. Bạn nghe thấy gì?'), ['j’ai écouté', 'j’écoutais'], 0, L('Hier soir: an event → j’ai écouté [ʒe.e.ku.te].', 'Hier soir: một sự việc → j’ai écouté [ʒe.e.ku.te].'), { audio: 'Hier soir, j’ai écouté Piaf.' }),
        mcq('w40d02-p-e3', 'pronunciation', 'sounds', L('Listen. What do you hear?', 'Nghe. Bạn nghe thấy gì?'), ['je viendrai', 'je viendrais'], 1, L('Si j’avais le temps → conditionnel: je viendrais.', 'Si j’avais le temps → conditionnel: je viendrais.'), { audio: 'Si j’avais le temps, je viendrais à la répétition.' }),
        mcq('w40d02-p-e4', 'pronunciation', 'sounds', L('« je chanterai » and « je chanterais » sound the same for many speakers. Which word below tells you it is the conditionnel?', '« je chanterai » và « je chanterais » nghe giống nhau với nhiều người. Từ nào dưới đây cho biết đó là conditionnel?'), ['demain', 'si j’avais', 'samedi prochain'], 1, L('si + imparfait → the conditionnel follows.', 'si + imparfait → theo sau là conditionnel.'), { optionsVi: ['demain (ngày mai)', 'si j’avais (nếu tôi có)', 'samedi prochain (thứ bảy tới)'] }),
        dictation('w40d02-p-dict1', 'Si je pouvais, je chanterais sur scène.', L('pouvais [pu.vɛ]; chanterais [ʃɑ̃.tə.ʁɛ]; sur scène [syʁ.sɛn].', 'pouvais [pu.vɛ]; chanterais [ʃɑ̃.tə.ʁɛ]; sur scène [syʁ.sɛn].')),
      ],
    },
    {
      id: 'w40d02-produce', type: 'production', skill: 'speaking', minutes: { 45: 5, 60: 7 }, outcomes: ['o-chanson'],
      title: L('Speaking: a song in your life', 'Nói: một bài hát trong đời bạn'),
      steps: [
        { id: 'w40d02-s1', kind: 'speak', skill: 'speaking',
          prompt: L('Tell a short story about a song from your childhood: who sang it, when (imparfait for the habit), and one moment (passé composé).', 'Kể một câu chuyện ngắn về một bài hát thời thơ ấu: ai hát, khi nào (imparfait cho thói quen), và một khoảnh khắc (passé composé).'),
          question: 'Est-ce qu’il y a une chanson de ton enfance que tu aimes encore ?', reference: 'Oui ! Quand j’étais petit, ma grand-mère fredonnait une vieille chanson le soir. Je ne comprenais pas les paroles, mais j’aimais sa voix. L’année dernière, j’ai entendu cette chanson à la radio, et j’ai téléphoné à ma grand-mère tout de suite.' },
        { id: 'w40d02-s2', kind: 'speak', skill: 'speaking', optional45: true,
          prompt: L('Imagine: if you could sing one song on stage at the médiathèque, which one would you choose, and why? Use si + imparfait and the conditionnel.', 'Tưởng tượng: nếu bạn có thể hát một bài trên sân khấu ở thư viện, bạn sẽ chọn bài nào, và vì sao? Dùng si + imparfait và conditionnel.'),
          question: 'Si tu montais sur scène, tu chanterais quoi ?', reference: 'Si je montais sur scène, je chanterais « La Vie en rose », parce que tout le monde connaît le refrain. Comme ça, la salle chanterait avec moi !' },
      ],
    },
    {
      id: 'w40d02-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 5, 60: 7 }, outcomes: ['o-hear-b1-verbs'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        mcq('w40d02-c1', 'grammar', 'pc-imparfait', L('Piaf … à Paris en 1915.', 'Piaf … ở Paris năm 1915.'), ['naissait', 'naîtra', 'est née'], 2, L('A single event in a biography → passé composé: elle est née.', 'Một sự việc duy nhất trong tiểu sử → passé composé: elle est née.')),
        mcq('w40d02-c2', 'grammar', 'subjonctif', L('Review from week 31: Il faut que tu … à 15 h 30.', 'Ôn tuần 31: Bạn phải … lúc 15 giờ 30.'), ['viens', 'viennes', 'viendras'], 1, L('il faut que + subjunctive: que tu viennes (a star form).', 'il faut que + giả định: que tu viennes (một dạng « ngôi sao »).')),
        text('w40d02-c3', 'vocabulary', 'culture', L('Complete: « Tout le monde chante le ___ » (the chorus)', 'Hoàn thành: « Tout le monde chante le ___ » (điệp khúc)'), ['refrain'], L('le refrain = the chorus.', 'le refrain = điệp khúc.'), { frame: 'Tout le monde chante le ___.' }),
        mcq('w40d02-c4', 'grammar', 'passive', L('Review from week 36: « La chanson a été écrite par Piaf. » Who wrote it?', 'Ôn tuần 36: « La chanson a été écrite par Piaf. » Ai đã viết nó?'), ['Piaf', 'Someone unknown', 'The singer of 1960'], 0, L('Passive with par: par Piaf = Piaf did it.', 'Bị động với par: par Piaf = Piaf làm việc đó.'), { optionsVi: ['Piaf', 'Một người không rõ', 'Ca sĩ năm 1960'] }),
      ],
    },
  ],
};

day.provenance.created = '2026-12-01';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-12-01', by: 'Claude (AI acting as French teacher) + automated QA', notes: "Day 2: hearing the B1 verb forms ([e]/[ɛ], -ons/-ions, star subjunctives, être + participle) with an honest note on regional merging; the médiathèque's technical rehearsal (Tuesday 27 July 16 h) and French chanson: Piaf (born 1915, wrote the lyrics of « La Vie en rose » in 1945; « Non, je ne regrette rien », 1960, sung not written), Brel (Belgian, 1959), Céline Dion, Stromae, Aznavour; bon‿appétit moved to day 5. Review: Yuki's Vietnamese register with the librarian (tôi / ạ, not mình); a half-translated Vietnamese explanation; « était née » distractor (correct in narrative) replaced; the [e]/[ɛ] note no longer says speakers merge to [e] only; a passive item's question matched to its sentence; Kenji's mother placed in Japan (no city in canon); the Piaf silence anecdote hedged (on dit que); essai and rappeler kept out before they are taught." };

module.exports = day;
