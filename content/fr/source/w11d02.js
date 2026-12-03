// Week 11 · Day 2 — faire; the weather (il fait beau, il pleut); nasal vowels. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-faire', fr: 'faire', pos: 'verb', ipa: 'fɛʁ', en: 'to do; to make', vi: 'làm',
    ex: { fr: 'Qu’est-ce que tu fais ce soir ?', en: 'What are you doing tonight?', vi: 'Tối nay bạn làm gì?' }, note: L('Irregular: nous faisons [fə.zɔ̃], vous faites (no -ez!), ils font.', 'Bất quy tắc: nous faisons [fə.zɔ̃], vous faites (không có -ez!), ils font.'),
    conj: L('je fais, tu fais, il/elle/on fait, nous faisons, vous faites, ils/elles font', 'je fais, tu fais, il/elle/on fait, nous faisons, vous faites, ils/elles font') },
  { id: 'v-ilfaitbeau', fr: 'il fait beau', pos: 'expression', ipa: 'il fɛ bo', en: 'the weather is nice, it’s sunny', vi: 'trời đẹp',
    ex: { fr: 'Aujourd’hui, il fait beau.', en: 'Today the weather is nice.', vi: 'Hôm nay trời đẹp.' }, note: L('The opposite: il fait mauvais (the weather is bad).', 'Ngược lại: il fait mauvais (trời xấu).') },
  { id: 'v-ilfaitfroid', fr: 'il fait froid', pos: 'expression', ipa: 'il fɛ fʁwa', en: 'it’s cold', vi: 'trời lạnh',
    ex: { fr: 'En décembre, il fait froid à Lyon.', en: 'In December, it’s cold in Lyon.', vi: 'Tháng mười hai, ở Lyon trời lạnh.' }, note: L('For a person: j’ai froid (I’m cold), not je suis froid.', 'Với người: j’ai froid (tôi lạnh), không nói je suis froid.') },
  { id: 'v-ilfaitchaud', fr: 'il fait chaud', pos: 'expression', ipa: 'il fɛ ʃo', en: 'it’s hot, it’s warm', vi: 'trời nóng',
    ex: { fr: 'À Hanoï, en juillet, il fait très chaud.', en: 'In Hanoi in July, it’s very hot.', vi: 'Ở Hà Nội tháng bảy trời rất nóng.' }, note: L('For a person: j’ai chaud (I’m hot).', 'Với người: j’ai chaud (tôi nóng).') },
  { id: 'v-ilpleut', fr: 'il pleut', pos: 'expression', ipa: 'il plø', en: 'it’s raining, it rains', vi: 'trời mưa',
    ex: { fr: 'Il pleut : prends ton parapluie !', en: 'It’s raining: take your umbrella!', vi: 'Trời mưa: mang ô theo nhé!' }, note: L('From pleuvoir: il va pleuvoir = it’s going to rain. la pluie = the rain.', 'Từ pleuvoir: il va pleuvoir = trời sắp mưa. la pluie = mưa.') },
  { id: 'v-ilneige', fr: 'il neige', pos: 'expression', ipa: 'il nɛʒ', en: 'it’s snowing', vi: 'trời có tuyết',
    ex: { fr: 'Il neige à la montagne.', en: 'It’s snowing in the mountains.', vi: 'Trên núi đang có tuyết.' }, note: L('From neiger: il va neiger. la neige = the snow.', 'Từ neiger: il va neiger. la neige = tuyết.') },
  { id: 'v-meteo', fr: 'météo', pos: 'noun', gender: 'f', article: 'la', plural: 'météos', ipa: 'me.te.o', en: 'weather forecast', vi: 'dự báo thời tiết',
    ex: { fr: 'Qu’est-ce que la météo dit pour demain ?', en: 'What does the forecast say for tomorrow?', vi: 'Dự báo thời tiết ngày mai thế nào?' }, note: null },
  { id: 'v-soleil', fr: 'soleil', pos: 'noun', gender: 'm', article: 'le', plural: 'soleils', ipa: 'sɔ.lɛj', en: 'sun', vi: 'mặt trời, nắng',
    ex: { fr: 'Il y a du soleil.', en: 'It’s sunny.', vi: 'Trời có nắng.' }, note: L('Il y a du soleil / du vent (wind) / des nuages (clouds).', 'Il y a du soleil / du vent (gió) / des nuages (mây).') },
];

const day = {
  ...meta(11, 2, 'a1', L('What’s the weather like? faire and the weather', 'Thời tiết thế nào? faire và thời tiết')),
  prerequisites: ['fr-a1-w11-d01'],
  outcomes: [
    { id: 'o-faire', ...L('Conjugate faire and use it for activities and the weather.', 'Chia động từ faire và dùng nó cho hoạt động và thời tiết.') },
    { id: 'o-weather', ...L('Understand a simple weather forecast.', 'Hiểu một bản dự báo thời tiết đơn giản.') },
    { id: 'o-nasals', ...L('Hear the three nasal vowels: [ɑ̃] temps, [ɔ̃] font, [ɛ̃] demain.', 'Nghe ba nguyên âm mũi: [ɑ̃] temps, [ɔ̃] font, [ɛ̃] demain.') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w11d02-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 6, 60: 8 }, outcomes: ['o-weather'],
      title: L('New words: the weather', 'Từ mới: thời tiết'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w11d02-v-match', 'vocabulary', 'weather', L('Match each expression with its meaning.', 'Nối mỗi cụm từ với nghĩa của nó.'),
          [['il fait beau', L('the weather is nice', 'trời đẹp')], ['il fait froid', L('it’s cold', 'trời lạnh')], ['il fait chaud', L('it’s hot', 'trời nóng')],
           ['il pleut', L('it’s raining', 'trời mưa')], ['il neige', L('it’s snowing', 'trời có tuyết')], ['la météo', L('the forecast', 'dự báo thời tiết')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w11d02-v-e1', 'vocabulary', 'weather', L('You are cold. You say:', 'Bạn thấy lạnh. Bạn nói:'), ['Je suis froid.', 'J’ai froid.', 'Il fait froid moi.'], 1, L('avoir froid: j’ai froid.', 'avoir froid: j’ai froid.')),
      ],
    },
    {
      id: 'w11d02-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 10, 60: 13 }, outcomes: ['o-faire', 'o-weather'],
      title: L('Grammar: faire; il fait…', 'Ngữ pháp: faire; il fait…'),
      grammarTopic: { id: 'g-faire-weather', level: 'a1', title: L('faire in the present; weather expressions', 'faire ở thì hiện tại; cách nói thời tiết') },
      steps: [
        info('w11d02-g-i1', L('faire: to do, to make', 'faire: làm'), [
          { t: 'objective', text: L('By the end of this lesson you can say what you do and what the weather is like.', 'Cuối bài, bạn có thể nói bạn làm gì và thời tiết thế nào.') },
          { t: 'conj', verb: 'faire', rows: [
            ['je fais', 'ʒə fɛ', L('I do', 'tôi làm')], ['tu fais', 'ty fɛ', L('you do', 'bạn làm')], ['il / elle / on fait', 'il fɛ', L('he / she does', 'anh ấy / cô ấy làm')],
            ['nous faisons', 'nu fə.zɔ̃', L('we do', 'chúng tôi làm')], ['vous faites', 'vu fɛt', L('you do', 'các bạn làm')], ['ils / elles font', 'il fɔ̃', L('they do', 'họ làm')]] },
          { t: 'tip', text: L('Three surprises: nous faisons is said [fə.zɔ̃]; vous faites ends in -tes, like vous êtes; ils font rhymes with ils vont and ils sont.', 'Ba điều bất ngờ: nous faisons đọc là [fə.zɔ̃]; vous faites kết thúc bằng -tes, giống vous êtes; ils font vần với ils vont và ils sont.') },
          { t: 'examples', rows: [
            ['Je fais du sport le samedi.', L('I do sport on Saturdays.', 'Tôi chơi thể thao vào thứ bảy.')],
            ['Nous faisons les courses au marché.', L('We do the shopping at the market.', 'Chúng tôi đi chợ ở chợ.')],
            ['Vous faites quoi ce soir ?', L('What are you doing tonight?', 'Tối nay các bạn làm gì?')]] },
        ]),
        info('w11d02-g-i2', L('The weather', 'Thời tiết'), [
          { t: 'p', text: L('French talks about the weather with il (“it”, no real subject): il fait + adjective, or a weather verb.', 'Tiếng Pháp nói về thời tiết với il (“nó”, không có chủ ngữ thật): il fait + tính từ, hoặc một động từ chỉ thời tiết.') },
          { t: 'table', head: [L('Structure', 'Cấu trúc'), L('Examples', 'Ví dụ')], rows: [
            [L('il fait + adjective (or a temperature)', 'il fait + tính từ (hoặc nhiệt độ)'), 'il fait beau, il fait mauvais, il fait froid, il fait chaud, il fait 5 degrés'],
            [L('il + weather verb', 'il + động từ thời tiết'), 'il pleut (pleuvoir), il neige (neiger)'],
            [L('il y a + du / des', 'il y a + du / des'), 'il y a du soleil, il y a du vent, il y a des nuages'],
            [L('near future', 'tương lai gần'), 'il va faire beau, il va pleuvoir, il va neiger']] },
          { t: 'p', text: L('Quel temps fait-il ? / Il fait quel temps ? = What’s the weather like?', 'Quel temps fait-il ? / Il fait quel temps ? = Thời tiết thế nào?') },
          { t: 'mistakes', rows: [
            ['vous faisez', 'vous faites', L('Irregular: vous faites.', 'Bất quy tắc: vous faites.')],
            ['C’est froid aujourd’hui.', 'Il fait froid aujourd’hui.', L('Weather: il fait.', 'Thời tiết: il fait.')],
            ['Il va pleut.', 'Il va pleuvoir.', L('aller + infinitive: pleuvoir.', 'aller + nguyên mẫu: pleuvoir.')]] },
        ]),
        mcq('w11d02-g-e1', 'grammar', 'faire', L('Vous … du sport ?', 'Vous … du sport ?'), ['faisons', 'faites', 'font'], 1, L('vous faites.', 'vous faites.')),
        text('w11d02-g-e2', 'grammar', 'faire', L('Complete with faire: Ils ___ les courses.', 'Hoàn thành với faire: Ils ___ les courses.'), ['font'], L('ils font.', 'ils font.'), { frame: 'Ils ___ les courses.' }),
        text('w11d02-g-e3', 'grammar', 'faire', L('Complete with faire: Nous ___ la cuisine ensemble.', 'Hoàn thành với faire: Nous ___ la cuisine ensemble.'), ['faisons'], L('nous faisons [fə.zɔ̃].', 'nous faisons [fə.zɔ̃].'), { frame: 'Nous ___ la cuisine ensemble.' }),
        mcq('w11d02-g-e4', 'grammar', 'weather', L('Aujourd’hui, … froid.', 'Aujourd’hui, … froid.'), ['c’est', 'il est', 'il fait'], 2, L('Weather: il fait froid.', 'Thời tiết: il fait froid.')),
        text('w11d02-g-e5', 'grammar', 'weather', L('Near future: Il pleut. → Il va ___.', 'Tương lai gần: Il pleut. → Il va ___.'), ['pleuvoir'], L('pleuvoir is the infinitive of il pleut.', 'pleuvoir là nguyên mẫu của il pleut.'), { frame: 'Il va ___.' }),
        text('w11d02-g-e6', 'grammar', 'weather', L('Translate: “What’s the weather like in Lyon?”', 'Dịch: “Thời tiết ở Lyon thế nào?”'), ['Quel temps fait-il à Lyon ?', 'Il fait quel temps à Lyon ?', 'À Lyon, il fait quel temps ?', 'Quel temps il fait à Lyon ?'], L('Quel temps fait-il à Lyon ?', 'Quel temps fait-il à Lyon ?')),
        order('w11d02-g-e7', 'grammar', 'weather', L('Put the words in order: “Tomorrow the weather is going to be nice.”', 'Sắp xếp các từ: “Ngày mai trời sẽ đẹp.”'),
          ['Demain', 'il', 'va', 'faire', 'beau'], L('Demain, il va faire beau.', 'Demain, il va faire beau.'), ['beau', 'va', 'Demain', 'faire', 'il'], { alts: [['Il', 'va', 'faire', 'beau', 'demain']] }),
      ],
    },
    {
      id: 'w11d02-listen', type: 'listening', skill: 'listening', minutes: { 45: 17, 60: 22 }, outcomes: ['o-weather', 'o-nasals', 'o-faire'],
      title: L('Listening and pronunciation: the forecast', 'Nghe và phát âm: dự báo thời tiết'),
      steps: [
        info('w11d02-l-i1', L('Three nasal vowels', 'Ba nguyên âm mũi'), [
          { t: 'p', text: L('In a nasal vowel, air goes through the nose and the mouth. The n or m is not pronounced. French has three in everyday speech.', 'Ở nguyên âm mũi, hơi đi qua cả mũi và miệng. Chữ n hoặc m không được đọc. Tiếng Pháp hằng ngày có ba nguyên âm mũi.') },
          { t: 'table', head: [L('Sound', 'Âm'), L('Spellings', 'Cách viết'), L('Examples', 'Ví dụ')], rows: [
            ['[ɑ̃]', 'an, am, en, em', 'le temps, le vent, les vacances, ensemble'],
            ['[ɔ̃]', 'on, om', 'ils font, ils vont, bon, le nom'],
            ['[ɛ̃]', 'in, im, ain, ein, un', 'demain, prochain, vingt, un']] },
          { t: 'p', text: L('un was once a fourth nasal vowel [œ̃]; today most speakers in France say it [ɛ̃].', 'un từng là nguyên âm mũi thứ tư [œ̃]; ngày nay phần lớn người Pháp đọc là [ɛ̃].') },
          { t: 'say', items: [['le vent', 'lə vɑ̃'], ['ils vont', 'il vɔ̃'], ['demain', 'də.mɛ̃'], ['le temps', 'lə tɑ̃'], ['bon', 'bɔ̃']] },
          { t: 'tip', text: L('Lips help: [ɑ̃] mouth open; [ɔ̃] lips round and pushed forward; [ɛ̃] lips spread, as in a smile.', 'Môi giúp bạn: [ɑ̃] miệng mở; [ɔ̃] môi tròn và đẩy ra trước; [ɛ̃] môi kéo sang hai bên, như khi cười.') },
        ]),
        mcq('w11d02-l-q1', 'pronunciation', 'weather', L('Listen. Which do you hear?', 'Nghe. Bạn nghe thấy từ nào?'), ['le vent [ɑ̃]', 'ils vont [ɔ̃]'], 1, L('[ɔ̃], lips round: ils vont.', '[ɔ̃], môi tròn: ils vont.'), { audio: 'ils vont' }),
        mcq('w11d02-l-q2', 'pronunciation', 'weather', L('Listen. Which do you hear?', 'Nghe. Bạn nghe thấy từ nào?'), ['le vent [ɑ̃]', 'ils vont [ɔ̃]'], 0, L('[ɑ̃], mouth open: le vent.', '[ɑ̃], miệng mở: le vent.'), { audio: 'le vent' }),
        { id: 'w11d02-l-rep', kind: 'repeat', heading: L('Listen and repeat', 'Nghe và nhắc lại'), items: [
          { fr: 'Il fait beau.', ipa: 'il fɛ bo' }, { fr: 'Demain, il va pleuvoir.', ipa: 'də.mɛ̃ il va plø.vwaʁ' },
          { fr: 'Il y a du vent.', ipa: 'il ja dy vɑ̃' }, { fr: 'Ils font du sport.', ipa: 'il fɔ̃ dy spɔʁ' }] },
        { id: 'w11d02-l-d1', kind: 'dialogue', heading: L('La météo à la radio', 'La météo à la radio'), context: L('A weather forecast on a Lyon radio station, Friday morning.', 'Dự báo thời tiết trên một đài phát thanh ở Lyon, sáng thứ sáu.'), lines: [
          { sp: 'Radio', fr: 'Bonjour à tous ! Aujourd’hui, à Lyon, il fait froid : trois degrés ce matin, sept degrés cet après-midi.', en: 'Hello everyone! Today in Lyon it’s cold: three degrees this morning, seven degrees this afternoon.', vi: 'Xin chào quý vị! Hôm nay ở Lyon trời lạnh: sáng nay ba độ, chiều nay bảy độ.' },
          { sp: 'Radio', fr: 'Il y a des nuages, mais il ne pleut pas.', en: 'There are clouds, but it isn’t raining.', vi: 'Có mây, nhưng không mưa.' },
          { sp: 'Radio', fr: 'Demain, samedi, il va pleuvoir toute la journée. Prenez votre parapluie !', en: 'Tomorrow, Saturday, it’s going to rain all day. Take your umbrella!', vi: 'Ngày mai, thứ bảy, trời sẽ mưa cả ngày. Hãy mang ô theo!' },
          { sp: 'Radio', fr: 'Et dimanche, il va faire beau, avec du soleil. Bon week-end !', en: 'And on Sunday the weather is going to be nice, with sunshine. Have a good weekend!', vi: 'Còn chủ nhật, trời sẽ đẹp, có nắng. Chúc cuối tuần vui vẻ!' }],
          glossary: [['trois degrés', L('three degrees (°C)', 'ba độ (°C)')], ['toute la journée', L('all day', 'cả ngày')], ['prenez', L('take (an instruction: day 3)', 'hãy mang (câu mệnh lệnh: ngày 3)')]] },
        mcq('w11d02-l-q3', 'listening', 'weather', L('What is the temperature this afternoon?', 'Chiều nay nhiệt độ bao nhiêu?'), ['3 °C', '7 °C', '17 °C'], 1, L('sept degrés cet après-midi.', 'sept degrés cet après-midi.')),
        mcq('w11d02-l-q4', 'listening', 'weather', L('Is it raining today?', 'Hôm nay trời có mưa không?'), ['Yes, all day', 'No, but there are clouds', 'No, it’s sunny'], 1, L('Il y a des nuages, mais il ne pleut pas.', 'Il y a des nuages, mais il ne pleut pas.'), { optionsVi: ['Có, cả ngày', 'Không, nhưng có mây', 'Không, trời nắng'] }),
        mcq('w11d02-l-q5', 'listening', 'weather', L('What will the weather be like on Saturday?', 'Thứ bảy thời tiết sẽ thế nào?'), ['Rain all day', 'Sunny', 'Snow'], 0, L('il va pleuvoir toute la journée.', 'il va pleuvoir toute la journée.'), { optionsVi: ['Mưa cả ngày', 'Nắng', 'Tuyết'] }),
        mcq('w11d02-l-q6', 'listening', 'weather', L('And on Sunday?', 'Còn chủ nhật?'), ['Cold and snowy', 'Rainy', 'Nice and sunny'], 2, L('il va faire beau, avec du soleil.', 'il va faire beau, avec du soleil.'), { optionsVi: ['Lạnh và có tuyết', 'Mưa', 'Đẹp và có nắng'] }),
        { id: 'w11d02-l-d2', kind: 'dialogue', heading: L('Saturday plans', 'Dự định thứ bảy'), context: L('In the flat-share kitchen, Mei and Kenji listen to the forecast.', 'Trong bếp căn hộ ở ghép, Mei và Kenji nghe dự báo thời tiết.'), lines: [
          { sp: 'Mei', fr: 'Il va pleuvoir demain… On ne va pas faire la promenade à Fourvière ?', en: 'It’s going to rain tomorrow… We’re not going to do the walk to Fourvière?', vi: 'Mai trời sẽ mưa… Mình không đi dạo lên Fourvière à?' },
          { sp: 'Kenji', fr: 'Non, on va faire la promenade dimanche. Il va faire beau.', en: 'No, we’ll do the walk on Sunday. The weather is going to be nice.', vi: 'Không, mình sẽ đi dạo vào chủ nhật. Trời sẽ đẹp.' },
          { sp: 'Mei', fr: 'Et demain, qu’est-ce qu’on fait ?', en: 'And tomorrow, what shall we do?', vi: 'Thế mai mình làm gì?' },
          { sp: 'Kenji', fr: 'On fait un gâteau et on regarde un film !', en: 'We’ll make a cake and watch a film!', vi: 'Mình làm bánh và xem phim!' }],
          glossary: [['une promenade', L('a walk', 'một cuộc đi dạo')], ['un gâteau', L('a cake', 'một cái bánh ngọt')]] },
        mcq('w11d02-l-q7', 'listening', 'futur-proche', L('When are Mei and Kenji going to walk to Fourvière?', 'Khi nào Mei và Kenji sẽ đi dạo lên Fourvière?'), ['Saturday', 'Sunday', 'Tonight'], 1, L('on va faire la promenade dimanche.', 'on va faire la promenade dimanche.'), { optionsVi: ['Thứ bảy', 'Chủ nhật', 'Tối nay'] }),
        dictation('w11d02-l-dict1', 'Demain, il va pleuvoir.', L('demain [ɛ̃] with -ain; pleuvoir, the infinitive.', 'demain [ɛ̃] viết -ain; pleuvoir, dạng nguyên mẫu.')),
      ],
    },
    {
      id: 'w11d02-produce', type: 'production', skill: 'speaking', minutes: { 45: 6, 60: 8 }, outcomes: ['o-weather', 'o-faire'],
      title: L('Speaking and writing: weather and plans', 'Nói và viết: thời tiết và dự định'),
      steps: [
        { id: 'w11d02-s1', kind: 'speak', skill: 'speaking',
          prompt: L('A friend in another country asks about the weather where you are. Say what it is like today and what it is going to be like tomorrow.', 'Một người bạn ở nước khác hỏi thời tiết chỗ bạn. Nói hôm nay thế nào và ngày mai sẽ thế nào.'),
          question: 'Il fait quel temps chez toi ?', reference: 'Aujourd’hui, il fait froid et il y a des nuages. Demain, il va pleuvoir.' },
        { id: 'w11d02-w1', kind: 'write', skill: 'writing', optional45: true,
          prompt: L('Write the weather for today and tomorrow where you live, and one thing you are going to do because of it (2–3 sentences).', 'Viết thời tiết hôm nay và ngày mai nơi bạn sống, và một việc bạn sẽ làm vì thời tiết đó (2–3 câu).'),
          model: 'Aujourd’hui, il fait chaud et il y a du soleil. Demain, il va pleuvoir : je vais rester à la maison et faire la cuisine.',
          hints: [{ re: '\\b(il fait|il pleut|il neige|il y a du (soleil|vent)|il va (pleuvoir|neiger|faire))\\b', label: L('Weather.', 'Đã có thời tiết.'), miss: L('Describe the weather: il fait beau, il pleut…', 'Miêu tả thời tiết: il fait beau, il pleut…') }],
          checklist: [L('il fait + adjective; il pleut, il neige.', 'il fait + tính từ; il pleut, il neige.'), L('Future: il va pleuvoir, il va faire beau.', 'Tương lai: il va pleuvoir, il va faire beau.')] },
      ],
    },
    {
      id: 'w11d02-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 6, 60: 8 }, outcomes: ['o-faire', 'o-weather'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        match('w11d02-c1', 'grammar', 'faire', L('Match each pronoun with its form of faire.', 'Nối mỗi đại từ với dạng của faire.'),
          [['je', L('fais', 'fais')], ['il', L('fait', 'fait')], ['nous', L('faisons', 'faisons')], ['vous', L('faites', 'faites')], ['ils', L('font', 'font')]],
          L('fais, fais, fait, faisons, faites, font.', 'fais, fais, fait, faisons, faites, font.')),
        mcq('w11d02-c2', 'pronunciation', 'weather', L('Which word has the nasal vowel [ɛ̃]?', 'Từ nào có nguyên âm mũi [ɛ̃]?'), ['demain', 'le temps', 'bon'], 0, L('demain [də.mɛ̃].', 'demain [də.mɛ̃].')),
        text('w11d02-c3', 'grammar', 'futur-proche', L('Review from day 1: Ce soir, je ___ cuisiner. (aller)', 'Ôn ngày 1: Ce soir, je ___ cuisiner. (aller)'), ['vais'], L('je vais + infinitive.', 'je vais + động từ nguyên mẫu.'), { frame: 'Ce soir, je ___ cuisiner.' }),
      ],
    },
  ],
};

day.provenance.created = '2026-11-30';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-11-30', by: 'Claude (AI acting as French teacher) + automated QA', notes: "A non-word distractor (faisez) replaced. English labels in the French column of a table made bilingual. A note added that un [œ̃] is now said [ɛ̃] by most speakers. Checked: faire forms and IPA (nous faisons [fə.zɔ̃], vous faites, ils font); il fait + adjective, il pleut / il neige, il va pleuvoir; j’ai froid (not je suis froid); the three nasal vowels and their spellings." };

require('./_culture')(day);
module.exports = day;
