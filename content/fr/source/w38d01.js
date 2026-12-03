// Week 38 · Day 1 — New grammar and vocabulary: proposing solutions (il faudrait, on pourrait, il vaudrait mieux, je propose que + subjonctif, pourquoi ne pas…). AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-canicule', fr: 'canicule', pos: 'noun', gender: 'f', article: 'la', plural: 'canicules', ipa: 'ka.ni.kyl', en: 'heatwave', vi: 'đợt nắng nóng gay gắt',
    ex: { fr: 'Trente-six degrés depuis trois jours : c’est la canicule.', en: 'Thirty-six degrees for three days: it’s a heatwave.', vi: 'Ba mươi sáu độ suốt ba ngày: đúng là đợt nắng nóng.' }, note: null },
  { id: 'v-ombre', fr: 'ombre', pos: 'noun', gender: 'f', article: 'l’', plural: 'ombres', ipa: 'ɔ̃bʁ', en: 'shade, shadow', vi: 'bóng râm, bóng',
    ex: { fr: 'L’après-midi, on reste à l’ombre.', en: 'In the afternoon, we stay in the shade.', vi: 'Buổi chiều, người ta ở trong bóng râm.' }, note: L('à l’ombre = in the shade.', 'à l’ombre = trong bóng râm.') },
  { id: 'v-eviter', fr: 'éviter', pos: 'verb', ipa: 'e.vi.te', en: 'to avoid', vi: 'tránh',
    ex: { fr: 'Pour éviter la chaleur, sortez le matin.', en: 'To avoid the heat, go out in the morning.', vi: 'Để tránh nóng, hãy ra ngoài vào buổi sáng.' }, note: L('éviter de + infinitive: évitez de sortir à 15 h.', 'éviter de + nguyên thể: évitez de sortir à 15 h (tránh ra ngoài lúc 15 giờ).') },
  { id: 'v-resoudre', fr: 'résoudre', pos: 'verb', ipa: 'ʁe.zudʁ', en: 'to solve', vi: 'giải quyết',
    ex: { fr: 'Comment résoudre ce problème ?', en: 'How can we solve this problem?', vi: 'Làm sao giải quyết vấn đề này?' }, note: L('Irregular: je résous, nous résolvons; passé composé j’ai résolu.', 'Bất quy tắc: je résous, nous résolvons; passé composé j’ai résolu.') },
  { id: 'v-efficace', fr: 'efficace', pos: 'adjective', ipa: 'e.fi.kas', en: 'effective, efficient', vi: 'hiệu quả',
    ex: { fr: 'Une carafe d’eau, c’est simple et efficace.', en: 'A jug of water is simple and effective.', vi: 'Một bình nước, đơn giản mà hiệu quả.' }, note: L('Same form for masculine and feminine.', 'Giống đực và giống cái cùng một dạng.') },
  { id: 'v-il-vaut-mieux', fr: 'il vaut mieux / il vaudrait mieux', pos: 'expression', ipa: 'il.vo.mjø / il.vo.dʁɛ.mjø', en: 'it is better to / it would be better to', vi: 'tốt hơn là / có lẽ tốt hơn là',
    ex: { fr: 'Il vaudrait mieux ouvrir la terrasse à 7 h.', en: 'It would be better to open the terrace at 7 a.m.', vi: 'Có lẽ tốt hơn là mở khu bàn ngoài trời lúc 7 giờ.' }, note: L('+ infinitive, with no de: il vaut mieux partir.', '+ nguyên thể, không có de: il vaut mieux partir.') },
  { id: 'v-suggerer', fr: 'suggérer', pos: 'verb', ipa: 'syɡ.ʒe.ʁe', en: 'to suggest', vi: 'gợi ý',
    ex: { fr: 'Je suggère de changer la carte en été.', en: 'I suggest changing the menu in summer.', vi: 'Tôi gợi ý đổi thực đơn vào mùa hè.' }, note: L('Like préférer: je suggère, nous suggérons. suggérer de + infinitive.', 'Giống préférer: je suggère, nous suggérons. suggérer de + nguyên thể.') },
  { id: 'v-mesure', fr: 'mesure', pos: 'noun', gender: 'f', article: 'la', plural: 'mesures', ipa: 'mə.zyʁ', en: 'measure (an action taken)', vi: 'biện pháp',
    ex: { fr: 'Pendant une canicule, la ville prend des mesures.', en: 'During a heatwave, the city takes measures.', vi: 'Trong đợt nắng nóng, thành phố áp dụng các biện pháp.' }, note: L('prendre des mesures = to take measures.', 'prendre des mesures = áp dụng biện pháp.') },
];

const day = {
  ...meta(38, 1, 'b1', L('« Il faudrait… » — proposing solutions', '« Có lẽ cần… » — đề xuất giải pháp')),
  prerequisites: ['fr-b1-w37-d06'],
  outcomes: [
    { id: 'o-propose', ...L('Propose a solution politely: il faudrait, on pourrait, il vaudrait mieux + infinitive; pourquoi ne pas + infinitive ?', 'Đề xuất giải pháp một cách lịch sự: il faudrait, on pourrait, il vaudrait mieux + nguyên thể; pourquoi ne pas + nguyên thể ?') },
    { id: 'o-propose-que', ...L('Use je propose de + infinitive and je propose qu’on + subjunctive, and name the problem (le problème, c’est que…).', 'Dùng je propose de + nguyên thể và je propose qu’on + giả định cách, và gọi tên vấn đề (le problème, c’est que…).') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w38d01-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 6, 60: 8 }, outcomes: ['o-propose'],
      title: L('New words: a problem, a solution', 'Từ mới: một vấn đề, một giải pháp'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w38d01-v-match', 'vocabulary', 'solutions', L('Match each word with its meaning.', 'Nối mỗi từ với nghĩa của nó.'),
          [['la canicule', L('heatwave', 'nắng nóng')], ['l’ombre', L('shade', 'bóng râm')], ['éviter', L('to avoid', 'tránh')],
           ['résoudre', L('to solve', 'giải quyết')], ['efficace', L('effective', 'hiệu quả')], ['suggérer', L('to suggest', 'gợi ý')], ['la mesure', L('measure', 'biện pháp')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w38d01-v-e1', 'vocabulary', 'solutions', L('Il fait trente-six degrés : restez à l’…', 'Trời ba mươi sáu độ: hãy ở trong…'), ['mesure', 'canicule', 'ombre'], 2, L('à l’ombre = in the shade.', 'à l’ombre = trong bóng râm.'), { optionsVi: ['biện pháp', 'nắng nóng', 'bóng râm'] }),
      ],
    },
    {
      id: 'w38d01-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 15, 60: 19 }, outcomes: ['o-propose', 'o-propose-que'],
      title: L('Grammar: the solution toolbox', 'Ngữ pháp: hộp công cụ giải pháp'),
      grammarTopic: { id: 'g-propose-solutions', level: 'b1', title: L('Proposing solutions: il faudrait, on pourrait, il vaudrait mieux, pourquoi ne pas + infinitive; je propose de / qu’on + subjunctive', 'Đề xuất giải pháp: il faudrait, on pourrait, il vaudrait mieux, pourquoi ne pas + nguyên thể; je propose de / qu’on + giả định cách') },
      steps: [
        info('w38d01-g-i1', L('First the problem, then the solution', 'Trước là vấn đề, sau là giải pháp'), [
          { t: 'objective', text: L('This week you learn to say what is wrong and what could be done — the French way: name the problem clearly, then propose with the conditionnel, which sounds open and polite.', 'Tuần này bạn học cách nói điều gì đang không ổn và có thể làm gì — theo cách của người Pháp: gọi tên vấn đề cho rõ, rồi đề xuất bằng thức điều kiện, nghe cởi mở và lịch sự.') },
          { t: 'table', head: [L('Tool', 'Công cụ'), L('Followed by', 'Theo sau là'), L('Example', 'Ví dụ')], rows: [
            ['Le problème, c’est que…', L('a full sentence', 'một mệnh đề'), 'Le problème, c’est que la terrasse est vide l’après-midi.'],
            ['Pourquoi ne pas… ?', L('infinitive', 'nguyên thể'), 'Pourquoi ne pas ouvrir plus tôt ?'],
            ['On pourrait…', L('infinitive', 'nguyên thể'), 'On pourrait changer la carte.'],
            ['Il faudrait…', L('infinitive or a noun', 'nguyên thể hoặc danh từ'), 'Il faudrait plus d’ombre.'],
            ['Il vaudrait mieux…', L('infinitive (no de!)', 'nguyên thể (không có de!)'), 'Il vaudrait mieux ouvrir à 7 h.'],
            ['Je propose de… / Je suggère de…', L('infinitive', 'nguyên thể'), 'Je propose d’ouvrir à 7 h.'],
            ['Je propose qu’on…', L('subjunctive', 'giả định cách'), 'Je propose qu’on fasse une carte d’été.'],
            ['La meilleure solution, ce serait de…', L('infinitive', 'nguyên thể'), 'La meilleure solution, ce serait d’ouvrir le matin.']] },
          { t: 'p', text: L('Why the conditionnel? Il faut (present) can sound like an order; il faudrait (conditionnel of falloir) and on pourrait offer an idea that the others can discuss. After je propose que, the subjunctive comes back (week 31): it is a wish, not a fact — je propose qu’on fasse, qu’on aille, qu’on ouvre.', 'Vì sao dùng thức điều kiện? Il faut (hiện tại) có thể nghe như mệnh lệnh; il faudrait (thức điều kiện của falloir) và on pourrait đưa ra một ý để mọi người cùng bàn. Sau je propose que, giả định cách quay lại (tuần 31): đó là mong muốn, không phải sự thật — je propose qu’on fasse, qu’on aille, qu’on ouvre.') },
          { t: 'p', text: L('Culture inside the grammar: in 1637, the French philosopher René Descartes gave a famous rule in his Discours de la méthode — divide each difficulty into as many small parts as you can. French pupils still meet his method — and his « Je pense, donc je suis ». A big problem becomes several small ones, each with its own solution.', 'Văn hóa trong ngữ pháp: năm 1637, triết gia Pháp René Descartes đưa ra một quy tắc nổi tiếng trong Discours de la méthode (Luận về phương pháp) — hãy chia mỗi khó khăn thành càng nhiều phần nhỏ càng tốt. Học sinh Pháp ngày nay vẫn học phương pháp của ông — và câu « Je pense, donc je suis » (Tôi tư duy, vậy tôi tồn tại). Một vấn đề lớn trở thành nhiều vấn đề nhỏ, mỗi cái có giải pháp riêng.') },
          { t: 'mistakes', rows: [
            ['Il vaut mieux de partir tôt.', 'Il vaut mieux partir tôt.', L('No de after il vaut mieux.', 'Không có de sau il vaut mieux.')],
            ['Je propose qu’on fait une carte d’été.', 'Je propose qu’on fasse une carte d’été.', L('je propose que + subjunctive.', 'je propose que + giả định cách.')],
            ['Pourquoi ne pas on ouvre plus tôt ?', 'Pourquoi ne pas ouvrir plus tôt ?', L('pourquoi ne pas + infinitive, with no subject.', 'pourquoi ne pas + nguyên thể, không có chủ ngữ.')]] },
        ]),
        mcq('w38d01-g-e1', 'grammar', 'solutions', L('Il vaut mieux … la terrasse à 7 h.', 'Tốt hơn là… khu bàn ngoài trời lúc 7 giờ.'), ['d’ouvrir', 'ouvrir', 'ouvert'], 1, L('il vaut mieux + infinitive, without de.', 'il vaut mieux + nguyên thể, không có de.')),
        text('w38d01-g-e2', 'grammar', 'solutions', L('Conditionnel of falloir: « Il ___ plus d’ombre sur la place. »', 'Thức điều kiện của falloir: « Il ___ plus d’ombre sur la place. »'), ['faudrait'], L('il faut → il faudrait: softer, an idea to discuss.', 'il faut → il faudrait: mềm hơn, một ý để bàn.'), { frame: 'Il ___ plus d’ombre sur la place.' }),
        mcq('w38d01-g-e3', 'grammar', 'subjonctif', L('Je propose qu’on … une carte d’été.', 'Tôi đề nghị mình … một thực đơn mùa hè.'), ['fait', 'faire', 'fasse'], 2, L('je propose que + subjunctive: qu’on fasse.', 'je propose que + giả định cách: qu’on fasse.')),
        order('w38d01-g-e4', 'grammar', 'solutions', L('Put in order: “Why not open the terrace earlier?”', 'Sắp xếp: “Sao không mở khu bàn ngoài trời sớm hơn?”'),
          ['Pourquoi', 'ne', 'pas', 'ouvrir', 'la', 'terrasse', 'plus', 'tôt', '?'], L('pourquoi ne pas + infinitive.', 'pourquoi ne pas + nguyên thể.'), ['tôt', 'ouvrir', 'pas', 'la', 'Pourquoi', '?', 'plus', 'terrasse', 'ne'], { alts: [['Pourquoi', 'ne', 'pas', 'ouvrir', 'plus', 'tôt', 'la', 'terrasse', '?']] }),
        mcq('w38d01-g-e5', 'grammar', 'solutions', L('Which proposal sounds the most open to discussion?', 'Đề xuất nào nghe cởi mở nhất để bàn bạc?'), ['Fermez la terrasse !', 'On pourrait fermer la terrasse l’après-midi.', 'Il faut fermer la terrasse.'], 1, L('on pourrait (conditionnel) = an idea, not an order.', 'on pourrait (thức điều kiện) = một ý kiến, không phải mệnh lệnh.')),
        text('w38d01-g-e6', 'grammar', 'solutions', L('Complete with de or d’: « Je propose ___ ouvrir à 7 h. »', 'Điền de hoặc d’: « Je propose ___ ouvrir à 7 h. »'), ['d’'], L('de + ouvrir → d’ouvrir (elision before a vowel).', 'de + ouvrir → d’ouvrir (lược âm trước nguyên âm).'), { frame: 'Je propose ___ ouvrir à 7 h.' }),
        mcq('w38d01-g-e7', 'vocabulary', 'solutions', L('Pour … la chaleur, sortez le matin.', 'Để… cái nóng, hãy ra ngoài vào buổi sáng.'), ['résoudre', 'éviter', 'suggérer'], 1, L('éviter la chaleur = to avoid the heat.', 'éviter la chaleur = tránh nóng.'), { optionsVi: ['giải quyết', 'tránh', 'gợi ý'] }),
        mcq('w38d01-g-e8', 'grammar', 'conditionnel', L('La meilleure solution, ce … d’ouvrir le matin.', 'Giải pháp tốt nhất có lẽ … mở cửa vào buổi sáng.'), ['serais', 'serait', 'serions'], 1, L('ce + serait (3rd person singular of the conditionnel).', 'ce + serait (ngôi thứ ba số ít của thức điều kiện).')),
      ],
    },
    {
      id: 'w38d01-listen', type: 'listening', skill: 'listening', minutes: { 45: 12, 60: 16 }, outcomes: ['o-propose', 'o-propose-que'],
      title: L('Listening: a heatwave at Karim’s café', 'Nghe: nắng nóng ở quán cà phê của Karim'),
      steps: [
        { id: 'w38d01-l-d1', kind: 'dialogue', heading: L('« Je pense, donc j’ai chaud »', '« Tôi tư duy, vậy tôi thấy nóng »'), context: L('Monday 12 July, 17 h. Karim is back from Marseille. In Lyon it is thirty-six degrees. Hugo, Léa and Minh sit inside the café, not on the terrace.', 'Thứ hai, ngày 12 tháng bảy, 17 giờ. Karim đã về từ Marseille. Ở Lyon trời ba mươi sáu độ. Hugo, Léa và Minh ngồi trong quán, không ngồi ngoài hiên.'), lines: [
          { sp: 'Hugo', fr: 'Trente-six degrés aujourd’hui, et ça va durer jusqu’à jeudi. C’est une vraie canicule.', en: 'Thirty-six degrees today, and it will last until Thursday. It’s a real heatwave.', vi: 'Hôm nay ba mươi sáu độ, và sẽ kéo dài đến thứ năm. Đúng là nắng nóng thật sự.' },
          { sp: 'Karim', fr: 'Justement, mon patron a un problème. Le problème, c’est que la terrasse est vide tout l’après-midi. Il cherche des idées.', en: 'Exactly — my boss has a problem. The problem is that the terrace is empty all afternoon. He’s looking for ideas.', vi: 'Đúng lúc ghê, ông chủ mình đang gặp vấn đề. Vấn đề là khu bàn ngoài trời vắng tanh suốt buổi chiều. Ông ấy đang tìm ý tưởng.' },
          { sp: 'Léa', fr: 'Il faudrait plus d’ombre. Pourquoi ne pas acheter de grands parasols ?', en: 'There should be more shade. Why not buy big parasols?', vi: 'Cần thêm bóng râm. Sao không mua mấy cái dù lớn?' },
          { sp: 'Karim', fr: 'Ça coûte cher, et le trottoir est trop étroit.', en: 'It’s expensive, and the pavement is too narrow.', vi: 'Tốn tiền lắm, mà vỉa hè lại quá hẹp.' },
          { sp: 'Minh', fr: 'Alors il vaudrait mieux ouvrir la terrasse plus tôt. À 7 h, il fait moins chaud.', en: 'Then it would be better to open the terrace earlier. At 7 a.m. it’s less hot.', vi: 'Vậy thì tốt hơn là mở khu bàn ngoài trời sớm hơn. Lúc 7 giờ trời bớt nóng.' },
          { sp: 'Karim', fr: 'C’est ce qu’on fait à Marseille : on vit le matin et le soir, et l’après-midi, on reste à l’ombre.', en: 'That’s what we do in Marseille: we live in the morning and the evening, and in the afternoon we stay in the shade.', vi: 'Ở Marseille người ta làm vậy đấy: sống vào buổi sáng và buổi tối, còn buổi chiều thì ở trong bóng râm.' },
          { sp: 'Hugo', fr: 'Et je propose qu’on fasse une carte d’été : un café glacé, une citronnade… Et une carafe d’eau sur chaque table — en France, elle est gratuite !', en: 'And I suggest we make a summer menu: an iced coffee, a lemonade… And a jug of water on every table — in France it’s free!', vi: 'Và mình đề nghị làm một thực đơn mùa hè: cà phê đá, nước chanh… Và một bình nước trên mỗi bàn — ở Pháp, nước đó miễn phí mà!' },
          { sp: 'Léa', fr: 'Voilà : un grand problème, trois petites solutions. C’est la méthode de Descartes !', en: 'There you go: one big problem, three small solutions. That’s Descartes’ method!', vi: 'Đấy: một vấn đề lớn, ba giải pháp nhỏ. Phương pháp của Descartes đó!' },
          { sp: 'Karim', fr: 'Descartes disait : « Je pense, donc je suis. » Moi, je pense, donc j’ai chaud !', en: 'Descartes said: “I think, therefore I am.” Me, I think, therefore I’m hot!', vi: 'Descartes nói: « Tôi tư duy, vậy tôi tồn tại. » Còn tôi, tôi tư duy, vậy tôi thấy nóng!' },
          { sp: 'Hugo', fr: 'Autre chose : demain soir, il y a une réunion du conseil de quartier. Le sujet : la place du marché, sans ombre en été. Vous venez ?', en: 'Something else: tomorrow evening there’s a neighbourhood council meeting. The subject: the market square, with no shade in summer. Are you coming?', vi: 'Chuyện khác nữa: tối mai có cuộc họp hội đồng khu phố. Chủ đề: quảng trường chợ, mùa hè chẳng có bóng râm. Các cậu đến không?' },
          { sp: 'Karim (message, 21 h)', fr: 'Bonne nouvelle : le patron est d’accord ! Terrasse ouverte dès 7 h, café glacé et carafe d’eau. Merci, les philosophes !', en: 'Good news: the boss agrees! Terrace open from 7 a.m., iced coffee and a jug of water. Thanks, philosophers!', vi: 'Tin vui: ông chủ đồng ý rồi! Khu bàn ngoài trời mở từ 7 giờ, có cà phê đá và bình nước. Cảm ơn các triết gia nhé!' }],
          glossary: [['justement', L('exactly, as it happens', 'đúng lúc, chính vì thế')], ['un parasol', L('a parasol, a big sunshade', 'cây dù che nắng')], ['glacé', L('iced', 'đá, ướp lạnh')], ['une citronnade', L('a lemonade (lemon, water, sugar)', 'nước chanh')], ['une carafe d’eau', L('a jug of tap water — free with a meal in French restaurants, and usually given in cafés too', 'bình nước máy — miễn phí khi dùng bữa ở nhà hàng Pháp, và thường cũng được phục vụ ở quán cà phê')], ['un philosophe', L('a philosopher', 'triết gia')]] },
        mcq('w38d01-l-q1', 'listening', 'solutions', L('What is the boss’s problem?', 'Vấn đề của ông chủ là gì?'), ['The coffee is too expensive', 'The terrace is empty all afternoon', 'Karim is on holiday'], 1, L('Le problème, c’est que la terrasse est vide tout l’après-midi.', 'Vấn đề là khu bàn ngoài trời vắng suốt buổi chiều.'), { optionsVi: ['Cà phê quá đắt', 'Khu bàn ngoài trời vắng suốt buổi chiều', 'Karim đang đi nghỉ'] }),
        mcq('w38d01-l-q2', 'listening', 'solutions', L('Why does Karim say no to the parasols?', 'Vì sao Karim gạt ý tưởng dù che nắng?'), ['They are ugly', 'The boss hates them', 'They cost a lot and the pavement is too narrow'], 2, L('Ça coûte cher, et le trottoir est trop étroit.', 'Tốn tiền, và vỉa hè quá hẹp.'), { optionsVi: ['Chúng xấu', 'Ông chủ ghét chúng', 'Chúng tốn tiền và vỉa hè quá hẹp'] }),
        mcq('w38d01-l-q3', 'listening', 'culture', L('What do people do in Marseille in summer, according to Karim?', 'Theo Karim, mùa hè ở Marseille người ta làm gì?'), ['Live in the morning and evening, stay in the shade in the afternoon', 'Work all afternoon', 'Go to the mountains'], 0, L('on vit le matin et le soir, et l’après-midi, on reste à l’ombre.', 'sống vào buổi sáng và buổi tối, buổi chiều ở trong bóng râm.'), { optionsVi: ['Sống vào buổi sáng và buổi tối, buổi chiều ở trong bóng râm', 'Làm việc suốt buổi chiều', 'Lên núi'] }),
        mcq('w38d01-l-q4', 'listening', 'culture', L('What does Hugo say about the jug of water?', 'Hugo nói gì về bình nước?'), ['It is free in France', 'It costs two euros', 'It is only for children'], 0, L('en France, elle est gratuite — with a meal you can always ask for « une carafe d’eau ».', 'ở Pháp, nó miễn phí — khi dùng bữa, bạn luôn có thể xin « une carafe d’eau ».'), { optionsVi: ['Ở Pháp nó miễn phí', 'Nó giá hai euro', 'Nó chỉ dành cho trẻ em'] }),
        mcq('w38d01-l-q5', 'listening', 'culture', L('What is « la méthode de Descartes », according to Léa?', 'Theo Léa, « phương pháp của Descartes » là gì?'), ['Never change your mind', 'Divide one big problem into small ones', 'Always think in the evening'], 1, L('un grand problème, trois petites solutions — divide each difficulty into parts.', 'một vấn đề lớn, ba giải pháp nhỏ — chia mỗi khó khăn thành nhiều phần.'), { optionsVi: ['Không bao giờ đổi ý', 'Chia một vấn đề lớn thành những vấn đề nhỏ', 'Luôn suy nghĩ vào buổi tối'] }),
        mcq('w38d01-l-q6', 'listening', 'solutions', L('What did the boss finally decide?', 'Cuối cùng ông chủ quyết định gì?'), ['To close in July', 'To buy parasols', 'Terrace open from 7 a.m., iced coffee and a jug of water'], 2, L('Terrasse ouverte dès 7 h, café glacé et carafe d’eau.', 'Mở từ 7 giờ, cà phê đá và bình nước.'), { optionsVi: ['Đóng cửa vào tháng bảy', 'Mua dù che nắng', 'Mở từ 7 giờ, cà phê đá và bình nước'] }),
        dictation('w38d01-l-dict1', 'Il vaudrait mieux ouvrir la terrasse plus tôt.', L('il vaudrait mieux [il.vo.dʁɛ.mjø] + infinitive.', 'il vaudrait mieux [il.vo.dʁɛ.mjø] + nguyên thể.')),
      ],
    },
    {
      id: 'w38d01-produce', type: 'production', skill: 'writing', minutes: { 45: 7, 60: 9 }, outcomes: ['o-propose', 'o-propose-que'],
      title: L('Writing and speaking: your ideas', 'Viết và nói: ý tưởng của bạn'),
      steps: [
        { id: 'w38d01-w1', kind: 'write', skill: 'writing',
          prompt: L('A heatwave hits your town. Name the problem in one sentence, then propose two or three solutions with different tools (il faudrait, on pourrait, il vaudrait mieux, je propose…).', 'Một đợt nắng nóng ập đến thành phố của bạn. Nêu vấn đề trong một câu, rồi đề xuất hai hoặc ba giải pháp bằng các công cụ khác nhau (il faudrait, on pourrait, il vaudrait mieux, je propose…).'),
          model: 'Le problème, c’est que les personnes âgées restent seules chez elles pendant la canicule. Il faudrait les appeler tous les jours. On pourrait aussi ouvrir la médiathèque l’après-midi, parce qu’il y fait moins chaud. Et je propose qu’on fasse une liste de voisins qui peuvent les aider.',
          hints: [{ re: "(?<![a-zà-ÿœ])(il faudrait|on pourrait|il vaudrait mieux|je propose|je suggère|pourquoi ne pas)(?![a-zà-ÿœ])", label: L('A proposal tool.', 'Một công cụ đề xuất.'), miss: L('Add il faudrait…, on pourrait… or je propose…', 'Thêm il faudrait…, on pourrait… hoặc je propose…') },
            { re: "(?<![a-zà-ÿœ])le problème, c[’']est qu", label: L('The problem named.', 'Vấn đề được gọi tên.'), miss: L('Start with « Le problème, c’est que… ».', 'Bắt đầu bằng « Le problème, c’est que… ».') }],
          checklist: [L('After je propose que: the subjunctive.', 'Sau je propose que: giả định cách.'), L('After il vaut mieux: no de.', 'Sau il vaut mieux: không có de.')] },
        { id: 'w38d01-s1', kind: 'speak', skill: 'speaking', optional45: true,
          prompt: L('A friend can’t sleep because of the heat. Give three pieces of advice with three different tools.', 'Một người bạn không ngủ được vì nóng. Hãy cho ba lời khuyên bằng ba công cụ khác nhau.'),
          question: 'Il fait trop chaud, je ne dors plus ! Qu’est-ce que je peux faire ?', reference: 'Il vaudrait mieux fermer les fenêtres pendant la journée. Pourquoi ne pas prendre une douche avant de dormir ? Et on pourrait aller à la piscine demain matin, avant la chaleur !' },
      ],
    },
    {
      id: 'w38d01-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 5, 60: 8 }, outcomes: ['o-propose'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        mcq('w38d01-c1', 'grammar', 'solutions', L('Pourquoi ne pas … le matin ?', 'Sao không… vào buổi sáng?'), ['sortir', 'sortons', 'sortez'], 0, L('pourquoi ne pas + infinitive.', 'pourquoi ne pas + nguyên thể.')),
        text('w38d01-c2', 'vocabulary', 'solutions', L('Complete: Comment ___ ce problème ? (to solve)', 'Hoàn thành: Comment ___ ce problème ? (giải quyết)'), ['résoudre'], L('résoudre un problème.', 'résoudre un problème = giải quyết một vấn đề.'), { frame: 'Comment ___ ce problème ?' }),
        mcq('w38d01-c3', 'grammar', 'gerondif', L('Review from week 37: « … le matin, on évite la chaleur. »', 'Ôn tuần 37: « … buổi sáng, người ta tránh được cái nóng. »'), ['En sortant', 'En sortir', 'Sortir'], 0, L('The gérondif of means: en sortant (nous sortons).', 'Gérondif chỉ cách thức: en sortant (nous sortons).')),
      ],
    },
  ],
};

day.provenance.created = '2026-12-01';

day.provenance.created = '2026-12-01';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-12-01', by: 'Claude (AI acting as French teacher) + automated QA', notes: "Proposing solutions (il faudrait, on pourrait, il vaudrait mieux, pourquoi ne pas, je propose de / qu'on + subjonctif) through the heatwave at Karim's café, Monday 12 July. Culture: Descartes' Discours de la méthode (1637) and the cogito; the free carafe d'eau; Marseille's morning-and-evening summer life. Review (incl. an independent second AI reader): an invented distractor (En sorti) replaced; frais and mettre kept out (untaught); justement glossed; « il faut sounds like an order » softened to « can sound »; Vietnamese prompts given gaps instead of giving the answer away." };

module.exports = day;
