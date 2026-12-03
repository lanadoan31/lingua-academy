// Week 35 · Day 1 — New grammar and vocabulary: cause and consequence (parce que, car, puisque, comme; donc, c’est pourquoi, si bien que). AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-environnement', fr: 'environnement', pos: 'noun', gender: 'm', article: 'l’', plural: 'environnements', ipa: 'ɑ̃.vi.ʁɔn.mɑ̃', en: 'environment', vi: 'môi trường',
    ex: { fr: 'Le sujet de l’oral : la ville et l’environnement.', en: 'The oral’s topic: the city and the environment.', vi: 'Chủ đề bài thi nói: thành phố và môi trường.' }, note: L('Note the double n and the missing a: environnement.', 'Chú ý hai chữ n và không có chữ a: environnement.') },
  { id: 'v-planete', fr: 'planète', pos: 'noun', gender: 'f', article: 'la', plural: 'planètes', ipa: 'pla.nɛt', en: 'planet', vi: 'hành tinh',
    ex: { fr: 'Le vélo, c’est bon pour la santé et pour la planète.', en: 'Cycling is good for your health and for the planet.', vi: 'Đi xe đạp tốt cho sức khỏe và cho hành tinh.' }, note: null },
  { id: 'v-pollution', fr: 'pollution', pos: 'noun', gender: 'f', article: 'la', plural: 'pollutions', ipa: 'pɔ.ly.sjɔ̃', en: 'pollution', vi: 'sự ô nhiễm',
    ex: { fr: 'La pollution de l’air est un problème dans les grandes villes.', en: 'Air pollution is a problem in big cities.', vi: 'Ô nhiễm không khí là một vấn đề ở các thành phố lớn.' }, note: null },
  { id: 'v-polluer', fr: 'polluer', pos: 'verb', ipa: 'pɔ.lɥe', en: 'to pollute', vi: 'làm ô nhiễm',
    ex: { fr: 'Une voiture pollue beaucoup plus qu’un tram.', en: 'A car pollutes much more than a tram.', vi: 'Một chiếc ô tô gây ô nhiễm nhiều hơn hẳn một chiếc tàu điện.' }, note: null },
  { id: 'v-dechet', fr: 'déchet', pos: 'noun', gender: 'm', article: 'le', plural: 'déchets', ipa: 'de.ʃɛ', en: 'piece of waste; (plural) waste, rubbish', vi: 'rác thải',
    ex: { fr: 'Moins de déchets, c’est moins de pollution.', en: 'Less waste means less pollution.', vi: 'Ít rác hơn là ít ô nhiễm hơn.' }, note: L('Mostly used in the plural: les déchets.', 'Thường dùng ở số nhiều: les déchets.') },
  { id: 'v-proteger', fr: 'protéger', pos: 'verb', ipa: 'pʁɔ.te.ʒe', en: 'to protect', vi: 'bảo vệ',
    ex: { fr: 'Les Français protègent leurs vieux villages comme des trésors.', en: 'The French protect their old villages like treasures.', vi: 'Người Pháp bảo vệ những ngôi làng cổ của họ như báu vật.' }, note: L('Like préférer: je protège, nous protégeons (the e after g keeps the soft [ʒ]).', 'Giống préférer: je protège, nous protégeons (e sau g giữ âm [ʒ] mềm).') },
  { id: 'v-puisque', fr: 'puisque', pos: 'conjunction', ipa: 'pɥis.kə', en: 'since (a reason everyone knows)', vi: 'vì (lý do ai cũng biết)',
    ex: { fr: 'Puisque tu connais Lyon, tu fais le guide !', en: 'Since you know Lyon, you be the guide!', vi: 'Vì cậu biết Lyon rồi, cậu làm hướng dẫn viên đi!' }, note: L('puisqu’ before a vowel: puisqu’il, puisqu’on.', 'puisqu’ trước nguyên âm: puisqu’il, puisqu’on.') },
];

const day = {
  ...meta(35, 1, 'b1', L('Why? Because… so…', 'Tại sao? Bởi vì… nên…')),
  prerequisites: ['fr-b1-w34-d06'],
  outcomes: [
    { id: 'o-cause', ...L('Give a reason four ways: parce que, car, puisque, comme — each in its right place.', 'Nêu lý do theo bốn cách: parce que, car, puisque, comme — mỗi từ đúng vị trí của nó.') },
    { id: 'o-consequence', ...L('Announce a consequence: donc, c’est pourquoi, si bien que.', 'Nêu hệ quả: donc, c’est pourquoi, si bien que.') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w35d01-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 6, 60: 8 }, outcomes: ['o-cause'],
      title: L('New words: the planet and the city', 'Từ mới: hành tinh và thành phố'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w35d01-v-match', 'vocabulary', 'environment', L('Match each word with its meaning.', 'Nối mỗi từ với nghĩa của nó.'),
          [['l’environnement', L('the environment', 'môi trường')], ['la planète', L('the planet', 'hành tinh')], ['la pollution', L('pollution', 'sự ô nhiễm')],
           ['polluer', L('to pollute', 'làm ô nhiễm')], ['les déchets', L('waste, rubbish', 'rác thải')], ['protéger', L('to protect', 'bảo vệ')], ['puisque', L('since (known reason)', 'vì (lý do đã biết)')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w35d01-v-e1', 'vocabulary', 'environment', L('Une voiture… plus qu’un vélo.', 'Một chiếc ô tô… nhiều hơn một chiếc xe đạp.'), ['protège', 'pollue', 'recycle'], 1, L('polluer: il pollue.', 'polluer: il pollue.'), { optionsVi: ['bảo vệ', 'gây ô nhiễm', 'tái chế'] }),
        mcq('w35d01-v-e2', 'vocabulary', 'environment', L('Après le pique-nique, on emporte ses…', 'Sau buổi dã ngoại, ta mang theo… của mình.'), ['planètes', 'déchets', 'pollutions'], 1, L('ses déchets — never left in the park.', 'rác của mình — không bao giờ bỏ lại công viên.'), { optionsVi: ['hành tinh', 'rác', 'ô nhiễm'] }),
      ],
    },
    {
      id: 'w35d01-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 15, 60: 19 }, outcomes: ['o-cause', 'o-consequence'],
      title: L('Grammar: four ways to say why, three ways to say so', 'Ngữ pháp: bốn cách nói vì sao, ba cách nói vì thế'),
      grammarTopic: { id: 'g-cause-consequence-b1', level: 'b1', title: L('Cause and consequence: parce que, car, puisque, comme; donc, c’est pourquoi, si bien que', 'Nguyên nhân và hệ quả: parce que, car, puisque, comme; donc, c’est pourquoi, si bien que') },
      steps: [
        info('w35d01-g-i1', L('The examiner’s favourite question: « Pourquoi ? »', 'Câu hỏi yêu thích của giám khảo: « Pourquoi ? »'), [
          { t: 'objective', text: L('You have used parce que since week 7 and car, donc since week 23. A B1 speaker varies: four tools for the cause, three for the consequence — and each tool has its place in the sentence.', 'Bạn đã dùng parce que từ tuần 7, car và donc từ tuần 23. Người nói trình độ B1 biết thay đổi: bốn công cụ cho nguyên nhân, ba cho hệ quả — và mỗi công cụ có vị trí riêng trong câu.') },
          { t: 'table', head: [L('Tool', 'Công cụ'), L('Where and when', 'Ở đâu và khi nào'), L('Example', 'Ví dụ')], rows: [
            ['parce que', L('answers « pourquoi ? »; everyday, neutral', 'trả lời « pourquoi ? »; hằng ngày, trung tính'), 'Je prends le vélo parce que c’est rapide.'],
            ['car', L('written or careful speech; never first in the sentence', 'văn viết hoặc lời nói cẩn thận; không bao giờ đứng đầu câu'), 'Le tram est plein, car il pleut.'],
            ['puisque', L('a reason the listener already knows', 'lý do người nghe đã biết'), 'Puisque tu aimes le fromage, goûte le saint-marcellin !'],
            ['comme', L('FIRST in the sentence: the reason, then the result', 'ĐỨNG ĐẦU câu: lý do trước, kết quả sau'), 'Comme Lyon est entre deux fleuves, la ville a beaucoup de ponts.']] },
          { t: 'table', head: [L('Consequence', 'Hệ quả'), L('Register', 'Mức trang trọng'), L('Example', 'Ví dụ')], rows: [
            ['donc', L('everywhere', 'mọi nơi'), 'Il fait beau, donc on mange dehors.'],
            ['c’est pourquoi', L('explaining, a little formal', 'giải thích, hơi trang trọng'), 'Le 21 juin est le jour le plus long : c’est pourquoi on fête la musique ce jour-là.'],
            ['si bien que', L('formal, written', 'trang trọng, văn viết'), 'Lyon a ouvert ses stations Vélo’v en 2005, si bien que les vélos sont partout aujourd’hui.']] },
          { t: 'p', text: L('Culture inside the grammar: in 1982 the minister of culture Jack Lang created the fête de la musique and chose 21 June — the longest day of the year. Comme le 21 juin est le jour le plus long, la musique dure jusqu’à la nuit. Lyon sits where the Rhône meets the Saône; the saint-marcellin is a small, soft cow’s-milk cheese from the Dauphiné that Lyon loves.', 'Văn hóa trong ngữ pháp: năm 1982, bộ trưởng văn hóa Jack Lang đã tạo ra lễ hội âm nhạc và chọn ngày 21 tháng sáu — ngày dài nhất trong năm. Comme le 21 juin est le jour le plus long, la musique dure jusqu’à la nuit. Lyon nằm nơi sông Rhône gặp sông Saône; saint-marcellin là một loại phô mai sữa bò nhỏ, mềm của vùng Dauphiné mà người Lyon rất yêu thích.') },
          { t: 'mistakes', rows: [
            ['Car il pleut, je reste.', 'Comme il pleut, je reste.', L('car never opens a sentence — comme does.', 'car không bao giờ mở đầu câu — comme thì có.')],
            ['Je reste comme il pleut.', 'Je reste parce qu’il pleut.', L('comme (cause) goes first; after the result, use parce que.', 'comme (nguyên nhân) đứng đầu; sau kết quả, dùng parce que.')],
            ['Pourquoi ? — Puisque je suis fatigué.', 'Pourquoi ? — Parce que je suis fatigué.', L('Only parce que answers « pourquoi ? ».', 'Chỉ parce que mới trả lời « pourquoi ? ».')]] },
        ]),
        mcq('w35d01-g-e1', 'grammar', 'cause-consequence', L('« Pourquoi tu prends le vélo ? » — « … c’est plus rapide. »', '« Pourquoi cậu đi xe đạp? » — « … nhanh hơn. »'), ['Comme', 'Donc', 'Parce que'], 2, L('Only parce que answers pourquoi.', 'Chỉ parce que trả lời pourquoi.')),
        mcq('w35d01-g-e2', 'grammar', 'cause-consequence', L('… Lyon est entre deux fleuves, la ville a beaucoup de ponts.', '… Lyon nằm giữa hai con sông, thành phố có rất nhiều cây cầu.'), ['Comme', 'Car', 'Donc'], 0, L('Reason first → comme.', 'Lý do đứng đầu → comme.')),
        text('w35d01-g-e3', 'grammar', 'cause-consequence', L('Complete (a reason we both know): « ___ tu aimes le fromage, goûte le saint-marcellin ! »', 'Hoàn thành (lý do cả hai đều biết): « ___ tu aimes le fromage, goûte le saint-marcellin ! »'), ['Puisque', 'puisque', 'Comme', 'comme'], L('puisque — you love cheese, we both know it. Comme also works at the start.', 'puisque — bạn mê phô mai, cả hai ta đều biết. Comme đứng đầu câu cũng được.'), { frame: '___ tu aimes le fromage, goûte le saint-marcellin !' }),
        mcq('w35d01-g-e4', 'grammar', 'cause-consequence', L('Le 21 juin est le jour le plus long : … on fête la musique ce jour-là.', 'Ngày 21 tháng sáu là ngày dài nhất: … người ta mừng lễ hội âm nhạc vào ngày đó.'), ['parce que', 'c’est pourquoi', 'puisque'], 1, L('The reason comes first, so the consequence tool: c’est pourquoi.', 'Lý do đã nói trước, nên dùng công cụ hệ quả: c’est pourquoi.')),
        mcq('w35d01-g-e5', 'grammar', 'cause-consequence', L('Which sentence is wrong?', 'Câu nào sai?'), ['Je reste, car il pleut.', 'Comme il pleut, je reste.', 'Car il pleut, je reste.'], 2, L('car never opens the sentence.', 'car không bao giờ mở đầu câu.')),
        order('w35d01-g-e6', 'grammar', 'cause-consequence', L('Put in order: “Since it’s sunny, we’re eating outside.”', 'Sắp xếp: “Vì trời nắng, chúng ta ăn ngoài trời.”'),
          ['Comme', 'il', 'fait', 'beau', 'on', 'mange', 'dehors'], L('Comme + reason, then the result.', 'Comme + lý do, rồi kết quả.'), ['mange', 'il', 'dehors', 'Comme', 'beau', 'on', 'fait']),
        mcq('w35d01-g-e7', 'grammar', 'cause-consequence', L('In a formal text: « Lyon a ouvert ses stations Vélo’v en 2005, … les vélos sont partout aujourd’hui. »', 'Trong văn bản trang trọng: « Lyon a ouvert ses stations Vélo’v en 2005, … les vélos sont partout aujourd’hui. »'), ['si bien que', 'puisque', 'comme'], 0, L('si bien que = so that, as a result (formal).', 'si bien que = đến mức, kết quả là (trang trọng).')),
        text('w35d01-g-e8', 'grammar', 'cause-consequence', L('Elide: « Il prend le tram, puisque ___ pleut. » (puisque + il)', 'Nối âm: « Il prend le tram, puisque ___ pleut. » (puisque + il)'), ['puisqu’il'], L('puisque + il → puisqu’il.', 'puisque + il → puisqu’il.'), { frame: 'Il prend le tram, ___ pleut.' }),
      ],
    },
    {
      id: 'w35d01-listen', type: 'listening', skill: 'listening', minutes: { 45: 12, 60: 16 }, outcomes: ['o-cause'],
      title: L('Listening: the corridor before the oral', 'Nghe: hành lang trước giờ thi nói'),
      steps: [
        { id: 'w35d01-l-d1', kind: 'dialogue', heading: L('« Pourquoi ? » — la question de l’examinateur', '« Pourquoi ? » — câu hỏi của giám khảo'), context: L('Monday 21 June, 18 h, the corridor outside room 12. The first orals: Linh, Mei and Anna tonight; the others on Wednesday. Each candidate draws a topic about the city, the environment or society.', 'Thứ hai, ngày 21 tháng sáu, 18 giờ, hành lang trước phòng 12. Những bài thi nói đầu tiên: Linh, Mei và Anna tối nay; những người khác vào thứ tư. Mỗi thí sinh bốc một chủ đề về thành phố, môi trường hoặc xã hội.'), lines: [
          { sp: 'Mme Dubois', fr: 'Bonsoir ! Un dernier conseil : l’examinateur pose toujours la même petite question… « Pourquoi ? ». Alors variez : parce que, comme, puisque — et pour la conséquence, donc, c’est pourquoi.', en: 'Good evening! One last tip: the examiner always asks the same little question… “Why?”. So vary: parce que, comme, puisque — and for the consequence, donc, c’est pourquoi.', vi: 'Chào các em! Một lời khuyên cuối: giám khảo luôn hỏi cùng một câu nhỏ… « Pourquoi ? ». Vậy hãy thay đổi: parce que, comme, puisque — và cho hệ quả, donc, c’est pourquoi.' },
          { sp: 'Linh', fr: 'Mon sujet : « Le vélo en ville ». Bon… comme Lyon a des stations Vélo’v partout, beaucoup d’étudiants prennent le vélo. La ville pollue moins, c’est pourquoi l’air est meilleur. Ça va ?', en: 'My topic: “Bikes in the city”. Well… since Lyon has Vélo’v stations everywhere, lots of students cycle. The city pollutes less, which is why the air is better. Is that OK?', vi: 'Chủ đề của em: « Xe đạp trong thành phố ». Thế này… vì Lyon có trạm Vélo’v ở khắp nơi, nhiều sinh viên đi xe đạp. Thành phố ít ô nhiễm hơn, vì thế không khí trong lành hơn. Được không ạ?' },
          { sp: 'Mme Dubois', fr: 'Très bien — une cause, une conséquence. Et Mei ?', en: 'Very good — a cause, a consequence. And Mei?', vi: 'Rất tốt — một nguyên nhân, một hệ quả. Còn Mei?' },
          { sp: 'Mei', fr: 'Moi : « La fête dans la rue : joie ou bruit ? ». Puisque c’est le 21 juin, je vais donner des exemples en direct ! Les Français adorent faire la fête dehors, donc les villes sont pleines de musique ce soir.', en: 'Mine: “Parties in the street: joy or noise?”. Since it’s 21 June, I’ll give live examples! The French love celebrating outdoors, so towns are full of music tonight.', vi: 'Của em: « Lễ hội ngoài phố: niềm vui hay tiếng ồn? ». Vì hôm nay là 21 tháng sáu, em sẽ đưa ra ví dụ trực tiếp! Người Pháp rất thích ăn mừng ngoài trời, nên tối nay các thành phố tràn ngập âm nhạc.' },
          { sp: 'Anna', fr: 'Et moi, « Le marché du samedi ». Facile : comme les Français aiment les produits de saison, le marché est plein chaque semaine !', en: 'And me, “The Saturday market”. Easy: since the French love seasonal produce, the market is full every week!', vi: 'Còn em, « Chợ phiên thứ bảy ». Dễ thôi: vì người Pháp thích sản phẩm theo mùa, chợ lúc nào cũng đông mỗi tuần!' },
          { sp: 'Mme Dubois', fr: 'Parfait. Les résultats arriveront par e-mail le vendredi 2 juillet. Et ce soir, Linh et Mei, 21 h, place du marché : vous lisez vos histoires. Le jour le plus long de l’année… et le plus beau !', en: 'Perfect. The results will arrive by email on Friday 2 July. And tonight, Linh and Mei, 9 p.m., the market square: you read your stories. The longest day of the year… and the most beautiful!', vi: 'Hoàn hảo. Kết quả sẽ được gửi qua email vào thứ sáu, ngày 2 tháng bảy. Và tối nay, Linh và Mei, 21 giờ, quảng trường chợ: các em đọc truyện của mình. Ngày dài nhất trong năm… và đẹp nhất!' }],
          glossary: [['Vélo’v', L('Lyon’s self-service bikes, since 2005', 'xe đạp công cộng tự phục vụ của Lyon, từ năm 2005')], ['en direct', L('live', 'trực tiếp')], ['les produits de saison', L('seasonal produce', 'sản phẩm theo mùa')]] },
        mcq('w35d01-l-q1', 'listening', 'cause-consequence', L('What is the examiner’s favourite question?', 'Câu hỏi yêu thích của giám khảo là gì?'), ['« Comment ? »', '« Pourquoi ? »', '« Combien ? »'], 1, L('Pourquoi — so prepare your cause tools.', 'Pourquoi — nên hãy chuẩn bị công cụ chỉ nguyên nhân.')),
        mcq('w35d01-l-q2', 'listening', 'environment', L('Why do many Lyon students cycle, according to Linh?', 'Theo Linh, vì sao nhiều sinh viên Lyon đi xe đạp?'), ['Because buses are expensive', 'Because there are Vélo’v stations everywhere', 'Because it is the law'], 1, L('comme Lyon a des stations Vélo’v partout.', 'vì Lyon có trạm Vélo’v ở khắp nơi.'), { optionsVi: ['Vì xe buýt đắt', 'Vì có trạm Vélo’v ở khắp nơi', 'Vì đó là luật'] }),
        mcq('w35d01-l-q3', 'listening', 'cause-consequence', L('Mei: « Puisque c’est le 21 juin… » — puisque because…', 'Mei: « Puisque c’est le 21 juin… » — dùng puisque vì…'), ['everyone knows what day it is', 'it is a question', 'it is formal writing'], 0, L('A reason everyone already knows → puisque.', 'Lý do ai cũng đã biết → puisque.'), { optionsVi: ['ai cũng biết hôm nay là ngày gì', 'đó là câu hỏi', 'đó là văn viết trang trọng'] }),
        mcq('w35d01-l-q4', 'listening', 'exams', L('When will the oral results arrive?', 'Khi nào có kết quả thi nói?'), ['Tonight', 'Friday 2 July, by email', 'In September'], 1, L('le vendredi 2 juillet, par e-mail — three days before Linh’s flight.', 'thứ sáu, ngày 2 tháng bảy, qua email — ba ngày trước chuyến bay của Linh.'), { optionsVi: ['Tối nay', 'Thứ sáu 2 tháng bảy, qua email', 'Vào tháng chín'] }),
        mcq('w35d01-l-q5', 'listening', 'cause-consequence', L('Anna’s sentence: why is the market full every week?', 'Câu của Anna: vì sao chợ đông mỗi tuần?'), ['The French love seasonal produce', 'It is free', 'It is on Sunday'], 0, L('comme les Français aiment les produits de saison.', 'vì người Pháp thích sản phẩm theo mùa.'), { optionsVi: ['Người Pháp thích sản phẩm theo mùa', 'Vì miễn phí', 'Vì họp vào chủ nhật'] }),
        dictation('w35d01-l-dict1', 'Comme il fait beau, les Français font la fête dehors.', L('Reason first with comme, then the result.', 'Lý do đứng đầu với comme, rồi kết quả.')),
      ],
    },
    {
      id: 'w35d01-produce', type: 'production', skill: 'writing', minutes: { 45: 7, 60: 9 }, outcomes: ['o-cause', 'o-consequence'],
      title: L('Writing and speaking: why, and so', 'Viết và nói: vì sao, và vì thế'),
      steps: [
        { id: 'w35d01-w1', kind: 'write', skill: 'writing',
          prompt: L('Write three sentences about your city or a French city you love: one with comme (first), one with parce que, one with donc or c’est pourquoi.', 'Viết ba câu về thành phố của bạn hoặc một thành phố Pháp bạn yêu thích: một câu với comme (đứng đầu), một câu với parce que, một câu với donc hoặc c’est pourquoi.'),
          model: 'Comme Lyon est entre le Rhône et la Saône, on se promène souvent au bord de l’eau. J’aime la Croix-Rousse parce que le marché du samedi est magnifique. Les petits restaurants lyonnais ont une cuisine riche, c’est pourquoi je ne mange pas beaucoup le soir !',
          hints: [{ re: "^\\s*comme(?![a-zà-ÿœ])|[.!?]\\s*comme(?![a-zà-ÿœ])", label: L('comme opens a sentence.', 'comme mở đầu một câu.'), miss: L('Start one sentence with Comme…', 'Bắt đầu một câu bằng Comme…') },
            { re: "(?<![a-zà-ÿœ])parce qu(e |[’'])", label: L('A parce que reason.', 'Một lý do với parce que.'), miss: L('Add a reason with parce que.', 'Thêm một lý do với parce que.') },
            { re: "(?<![a-zà-ÿœ])(donc|c[’']est pourquoi)(?![a-zà-ÿœ])", label: L('A consequence.', 'Một hệ quả.'), miss: L('Add a consequence: donc… / c’est pourquoi…', 'Thêm một hệ quả: donc… / c’est pourquoi…') }],
          checklist: [L('comme at the start, never car.', 'comme đứng đầu, không bao giờ car.'), L('One cause, one consequence at least.', 'Ít nhất một nguyên nhân, một hệ quả.')] },
        { id: 'w35d01-s1', kind: 'speak', skill: 'speaking', optional45: true,
          prompt: L('The examiner asks a culture question. Answer aloud in three sentences with one cause and one consequence.', 'Giám khảo hỏi một câu về văn hóa. Trả lời to trong ba câu, có một nguyên nhân và một hệ quả.'),
          question: 'Pourquoi les Français aiment-ils tant leurs marchés ?', reference: 'Parce que les produits sont frais et de saison. Comme on parle avec les vendeurs, le marché est aussi un moment social. C’est pourquoi, le samedi matin, beaucoup de Français préfèrent le marché au supermarché.' },
      ],
    },
    {
      id: 'w35d01-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 5, 60: 8 }, outcomes: ['o-cause'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        mcq('w35d01-c1', 'grammar', 'cause-consequence', L('Which tool can NEVER open a sentence?', 'Công cụ nào KHÔNG BAO GIỜ được mở đầu câu?'), ['comme', 'puisque', 'car'], 2, L('car stays in the middle.', 'car luôn đứng giữa câu.')),
        text('w35d01-c2', 'vocabulary', 'environment', L('Complete: Le vélo est bon pour la santé et pour la ___.', 'Hoàn thành: Le vélo est bon pour la santé et pour la ___.'), ['planète'], L('la planète.', 'la planète.'), { frame: 'Le vélo est bon pour la santé et pour la ___.' }),
        mcq('w35d01-c3', 'grammar', 'cause-consequence', L('Review from week 28: Le marché est plein … aux produits de saison.', 'Ôn tuần 28: Le marché est plein … aux produits de saison.'), ['grâce', 'à cause', 'parce que'], 0, L('A good cause + noun → grâce à (à + les → aux).', 'Nguyên nhân tốt + danh từ → grâce à (à + les → aux).')),
      ],
    },
  ],
};

day.provenance.created = '2026-12-01';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-12-01', by: 'Claude (AI acting as French teacher) + automated QA', notes: "First week under the owner's French-culture-first rule: cause/consequence taught through the fête de la musique's 1982 origin (Jack Lang, 21 June = longest day), Lyon between Rhône and Saône, Vélo'v (2005) and the saint-marcellin. créer (untaught) rewritten twice (ouvrir ses stations); servir removed from the model; bouchon kept out of learner models; straight-apostrophe variant removed from an answer key; answers rebalanced. Canon planted: orals Monday 21 (Linh, Mei, Anna) and Wednesday 23 June, topics on city/environment/society, results by email Friday 2 July." };

module.exports = day;
