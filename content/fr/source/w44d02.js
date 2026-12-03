// Week 44 · Day 2 — Listening and pronunciation: ce à quoi, ce sur quoi, rien à quoi — quoi after a preposition when the antecedent is ce, rien or quelque chose; hearing long relative sentences. Minh's talk on the Mont-Saint-Michel at the médiathèque (Tuesday 24 August, 16 h): Aubert and the archangel (708), Frémiet's golden statue (1897), the prison years, the tides — « présenté d'en bas ». AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-archange', fr: 'archange', pos: 'noun', gender: 'm', article: 'l’', plural: 'archanges', ipa: 'aʁ.kɑ̃ʒ', en: 'archangel', vi: 'tổng lãnh thiên thần',
    ex: { fr: 'L’archange saint Michel est au sommet du Mont.', en: 'The archangel Saint Michael is at the top of the Mont.', vi: 'Tổng lãnh thiên thần Thánh Michel ở trên đỉnh núi Mont.' }, note: L('ch = [k] here: [aʁ.kɑ̃ʒ].', 'ch đọc là [k] ở đây: [aʁ.kɑ̃ʒ].') },
  { id: 'v-eveque', fr: 'évêque', pos: 'noun', gender: 'm', article: 'l’', plural: 'évêques', ipa: 'e.vɛk', en: 'bishop', vi: 'giám mục',
    ex: { fr: 'Aubert était l’évêque d’Avranches.', en: 'Aubert was the bishop of Avranches.', vi: 'Aubert là giám mục thành Avranches.' }, note: null },
  { id: 'v-statue', fr: 'statue', pos: 'noun', gender: 'f', article: 'la', plural: 'statues', ipa: 'sta.ty', en: 'statue', vi: 'bức tượng',
    ex: { fr: 'La statue dorée brille au soleil.', en: 'The golden statue shines in the sun.', vi: 'Bức tượng mạ vàng lấp lánh dưới nắng.' }, note: L('doré / dorée = golden, gilded.', 'doré / dorée = mạ vàng.') },
  { id: 'v-vertige', fr: 'vertige', pos: 'noun', gender: 'm', article: 'le', plural: 'vertiges', ipa: 'vɛʁ.tiʒ', en: 'dizziness; fear of heights', vi: 'chóng mặt; chứng sợ độ cao',
    ex: { fr: 'J’ai le vertige dès la troisième marche !', en: 'I get dizzy from the third step!', vi: 'Mình chóng mặt ngay từ bậc thang thứ ba!' }, note: L('avoir le vertige = to be afraid of heights (la peur du vide).', 'avoir le vertige = sợ độ cao (la peur du vide).') },
  { id: 'v-ce-a-quoi', fr: 'ce à quoi', pos: 'expression', ipa: 's(ə) a kwa', en: 'what (after a verb + à): what I think of, what I’m interested in', vi: 'điều mà (sau động từ + à)',
    ex: { fr: 'Ce à quoi je pense, c’est la marée.', en: 'What I’m thinking of is the tide.', vi: 'Điều mình đang nghĩ tới là thủy triều.' }, note: L('penser à quelque chose → ce à quoi je pense. Also ce sur quoi, ce pour quoi.', 'penser à quelque chose → ce à quoi je pense. Cũng có ce sur quoi, ce pour quoi.') },
];

const day = {
  ...meta(44, 2, 'b2', L('« Ce à quoi je pense… » — the Mont, seen from below', '« Ce à quoi je pense… » — núi Mont, nhìn từ dưới lên')),
  prerequisites: ['fr-b2-w44-d01'],
  outcomes: [
    { id: 'o-ce-quoi', ...L('Use quoi after a preposition when the antecedent is ce, rien or quelque chose: ce à quoi je pense, ce sur quoi on travaille, quelque chose à quoi je pense.', 'Dùng quoi sau giới từ khi tiền ngữ là ce, rien hoặc quelque chose: ce à quoi je pense, ce sur quoi on travaille, quelque chose à quoi je pense.') },
    { id: 'o-hear-long', ...L('Follow long sentences with relative pronouns in a talk: find who or what each pronoun refers to.', 'Theo dõi câu dài có đại từ quan hệ trong một bài nói: tìm xem mỗi đại từ chỉ ai hay cái gì.') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w44d02-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 5, 60: 7 }, outcomes: ['o-ce-quoi'],
      title: L('New words: an archangel on a rock', 'Từ mới: một thiên thần trên mỏm đá'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w44d02-v-match', 'vocabulary', 'culture', L('Match each word with its meaning.', 'Nối mỗi từ với nghĩa của nó.'),
          [['l’archange', L('archangel', 'tổng lãnh thiên thần')], ['l’évêque', L('bishop', 'giám mục')], ['la statue', L('statue', 'bức tượng')], ['le vertige', L('fear of heights', 'chứng sợ độ cao')], ['ce à quoi', L('what (+ à)', 'điều mà (+ à)')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w44d02-v-e1', 'vocabulary', 'culture', L('« J’ai le vertige » means…', '« J’ai le vertige » nghĩa là…'), ['I’m hungry', 'I’m late', 'I’m afraid of heights / I feel dizzy'], 2, L('Like Minh on any staircase.', 'Như Minh trên mọi cầu thang.'), { optionsVi: ['Mình đói', 'Mình bị muộn', 'Mình sợ độ cao / chóng mặt'] }),
      ],
    },
    {
      id: 'w44d02-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 7, 60: 9 }, outcomes: ['o-ce-quoi'],
      title: L('Grammar: ce à quoi, ce sur quoi', 'Ngữ pháp: ce à quoi, ce sur quoi'),
      grammarTopic: { id: 'g-ce-quoi', level: 'b2', title: L('Preposition + quoi after ce, rien, quelque chose: ce à quoi, ce sur quoi, ce pour quoi; rien à quoi', 'Giới từ + quoi sau ce, rien, quelque chose: ce à quoi, ce sur quoi, ce pour quoi; rien à quoi') },
      steps: [
        info('w44d02-g-i1', L('When there is no noun: quoi', 'Khi không có danh từ: quoi'), [
          { t: 'table', head: [L('Antecedent', 'Tiền ngữ'), L('Pronoun', 'Đại từ'), L('Example', 'Ví dụ')], rows: [
            [L('a thing (a noun)', 'một vật (danh từ)'), L('preposition + lequel', 'giới từ + lequel'), 'le détail auquel je pense'],
            [L('ce (= the thing that)', 'ce (= điều mà)'), L('ce + preposition + quoi', 'ce + giới từ + quoi'), 'ce à quoi je pense'],
            [L('rien, quelque chose', 'rien, quelque chose'), L('preposition + quoi', 'giới từ + quoi'), 'C’est quelque chose sur quoi on peut compter.'],
            [L('ce + de', 'ce + de'), L('ce dont (week 33)', 'ce dont (tuần 33)'), 'ce dont j’ai besoin']] },
          { t: 'p', text: L('Compare the family: ce qui (subject), ce que (object), ce dont (de), ce à quoi (à), ce sur quoi (sur). « Ce à quoi je ne m’attendais pas, c’est la marée ! » is a classic way to highlight an idea in a talk.', 'So sánh cả họ: ce qui (chủ ngữ), ce que (tân ngữ), ce dont (de), ce à quoi (à), ce sur quoi (sur). « Ce à quoi je ne m’attendais pas, c’est la marée ! » là cách nhấn mạnh kinh điển trong một bài nói.') },
          { t: 'mistakes', rows: [
            ['Ce que je pense, c’est à la marée.', 'Ce à quoi je pense, c’est la marée.', L('penser à → ce à quoi.', 'penser à → ce à quoi.')],
            ['ce à lequel je pense', 'ce à quoi je pense', L('After ce: quoi, not lequel.', 'Sau ce: quoi, không phải lequel.')]] },
        ]),
        mcq('w44d02-g-e1', 'grammar', 'relatives', L('« … je m’intéresse, c’est l’histoire du Mont. » (s’intéresser à)', '« … je m’intéresse, c’est l’histoire du Mont. » (s’intéresser à) (Điều mình quan tâm là lịch sử núi Mont.)'), ['Ce que', 'Ce dont', 'Ce à quoi'], 2, L('s’intéresser à → ce à quoi.', 's’intéresser à → ce à quoi.')),
        mcq('w44d02-g-e2', 'grammar', 'relatives', L('« … j’ai besoin, c’est d’un peu de courage. » (avoir besoin de)', '« … j’ai besoin, c’est d’un peu de courage. » (avoir besoin de) (Điều mình cần là một chút can đảm.)'), ['Ce dont', 'Ce à quoi', 'Ce que'], 0, L('avoir besoin de → ce dont.', 'avoir besoin de → ce dont.')),
        text('w44d02-g-e3', 'grammar', 'relatives', L('Complete with one word: « L’amitié, c’est quelque chose sur ___ je compte. »', 'Hoàn thành bằng một từ: « L’amitié, c’est quelque chose sur ___ je compte. » (Tình bạn là điều mà mình tin cậy.)'), ['quoi'], L('quelque chose + preposition + quoi.', 'quelque chose + giới từ + quoi.'), { frame: 'L’amitié, c’est quelque chose sur ___ je compte.' }),
        match('w44d02-g-e4', 'grammar', 'relatives', L('Match each verb with « ce + … ».', 'Nối mỗi động từ với « ce + … ».'),
          [['penser à', L('ce à quoi', 'ce à quoi')], ['parler de', L('ce dont', 'ce dont')], ['aimer quelque chose', L('ce que', 'ce que')], ['compter sur', L('ce sur quoi', 'ce sur quoi')]],
          L('The verb’s preposition chooses the pronoun.', 'Giới từ của động từ quyết định đại từ.')),
      ],
    },
    {
      id: 'w44d02-listen', type: 'listening', skill: 'listening', minutes: { 45: 16, 60: 21 }, outcomes: ['o-ce-quoi', 'o-hear-long'],
      title: L('Listening: « Cinq minutes pour un joyau » — the Mont-Saint-Michel', 'Nghe: « Năm phút cho một báu vật » — Mont-Saint-Michel'),
      steps: [
        { id: 'w44d02-l-d1', kind: 'dialogue', heading: L('16 h 01: « Le Mont, présenté d’en bas »', '16 giờ 01: « Núi Mont, trình bày từ dưới lên »'), context: L('Tuesday 24 August, at the médiathèque. On the screen, Minh’s one picture: the Mont seen from the bay, from far away. Marcel Roux is in the front row, as he promised.', 'Thứ ba, ngày 24 tháng tám, ở thư viện. Trên màn hình, bức ảnh duy nhất của Minh: núi Mont nhìn từ vịnh, từ xa. Marcel Roux ngồi hàng đầu như đã hứa.'), lines: [
          { sp: 'Minh', fr: 'Bonjour à tous. Je dois vous avouer quelque chose : j’ai le vertige. Je n’ai jamais monté les escaliers de l’abbaye. Ce que je vais vous présenter, c’est donc le Mont vu d’en bas — et c’est peut-être la plus belle vue.', en: 'Hello everyone. I must confess something: I’m afraid of heights. I have never climbed the abbey’s stairs. So what I’m going to present is the Mont seen from below — and that may be the most beautiful view.', vi: 'Xin chào mọi người. Tôi phải thú nhận một điều: tôi sợ độ cao. Tôi chưa bao giờ leo cầu thang của tu viện. Vì vậy, điều tôi sắp trình bày là núi Mont nhìn từ dưới lên — và đó có lẽ là góc nhìn đẹp nhất.' },
          { sp: 'Minh', fr: 'D’abord, la légende. En 708, l’archange saint Michel serait apparu en rêve à Aubert, l’évêque d’Avranches, et lui aurait demandé de construire une église sur ce rocher. C’est le début d’une histoire de plus de treize siècles.', en: 'First, the legend. In 708, the archangel Saint Michael is said to have appeared in a dream to Aubert, the bishop of Avranches, and asked him to build a church on this rock. That is the start of a story of more than thirteen centuries.', vi: 'Trước hết, truyền thuyết. Năm 708, tổng lãnh thiên thần Thánh Michel được cho là đã hiện ra trong giấc mơ của Aubert, giám mục Avranches, và yêu cầu ông xây một nhà thờ trên mỏm đá này. Đó là khởi đầu của một câu chuyện hơn mười ba thế kỷ.' },
          { sp: 'Minh', fr: 'Ensuite, ce sur quoi tout le monde lève les yeux : la statue dorée de l’archange, au sommet de la flèche. Elle est l’œuvre du sculpteur Emmanuel Frémiet et elle a été installée en 1897. Je l’ai regardée longtemps… avec des jumelles, depuis la plage !', en: 'Next, what everyone looks up at: the golden statue of the archangel, at the top of the spire. It is the work of the sculptor Emmanuel Frémiet and it was put up in 1897. I looked at it for a long time… with binoculars, from the beach!', vi: 'Tiếp theo, thứ mà ai cũng ngước nhìn: bức tượng mạ vàng của tổng lãnh thiên thần, trên đỉnh ngọn tháp. Đó là tác phẩm của nhà điêu khắc Emmanuel Frémiet và được đặt lên năm 1897. Tôi đã ngắm nó rất lâu… bằng ống nhòm, từ bãi biển!' },
          { sp: 'Minh', fr: 'Enfin, ce à quoi on ne pense pas toujours : après la Révolution, l’abbaye est devenue une prison, jusqu’en 1863. Un lieu de prière, puis un lieu de punition, puis un joyau du patrimoine. Merci !', en: 'Finally, something people don’t always think of: after the Revolution the abbey became a prison, until 1863. A place of prayer, then a place of punishment, then a jewel of heritage. Thank you!', vi: 'Cuối cùng, điều mà người ta không phải lúc nào cũng nghĩ tới: sau Cách mạng, tu viện trở thành nhà tù, cho đến năm 1863. Một nơi cầu nguyện, rồi một nơi trừng phạt, rồi một báu vật di sản. Cảm ơn!' }],
          glossary: [['avouer', L('to confess', 'thú nhận')], ['apparaître (serait apparu)', L('to appear (reportedly appeared — the conditionnel of week 43)', 'hiện ra (được cho là đã hiện ra — conditionnel tuần 43)')], ['un rocher', L('a rock (a big one)', 'mỏm đá')], ['le sculpteur', L('the sculptor', 'nhà điêu khắc')], ['être installé', L('to be put in place (here: on the spire)', 'được đặt vào (ở đây: trên tháp)')], ['la prière', L('prayer', 'lời cầu nguyện')], ['la punition', L('punishment', 'sự trừng phạt')]] },
        mcq('w44d02-l-q1', 'listening', 'culture', L('Why does Minh present the Mont « from below »?', 'Vì sao Minh trình bày núi Mont « từ dưới lên »?'), ['The abbey was closed', 'The librarian asked him to', 'He is afraid of heights and has never climbed the stairs'], 2, L('j’ai le vertige. Je n’ai jamais monté les escaliers de l’abbaye.', 'tôi sợ độ cao. Tôi chưa bao giờ leo cầu thang của tu viện.'), { optionsVi: ['Tu viện đóng cửa', 'Cô thủ thư yêu cầu anh', 'Anh sợ độ cao và chưa bao giờ leo cầu thang'] }),
        mcq('w44d02-l-q2', 'listening', 'conditionnel', L('« l’archange serait apparu en rêve à Aubert » — why the conditionnel?', '« l’archange serait apparu en rêve à Aubert » — vì sao dùng conditionnel?'), ['It is a legend: Minh does not vouch for it', 'It is a si sentence', 'It is the future'], 0, L('The conditionnel of caution (week 43): a legend, reported.', 'Conditionnel thận trọng (tuần 43): một truyền thuyết, được thuật lại.'), { optionsVi: ['Đó là truyền thuyết: Minh không đảm bảo', 'Đó là câu si', 'Đó là thì tương lai'] }),
        mcq('w44d02-l-q3', 'listening', 'culture', L('Who made the golden statue at the top of the spire, and when was it put up?', 'Ai làm bức tượng mạ vàng trên đỉnh tháp, và nó được đặt lên khi nào?'), ['Aubert, in 708', 'Emmanuel Frémiet, in 1897', 'Eiffel, in 1889'], 1, L('l’œuvre du sculpteur Emmanuel Frémiet… installée en 1897.', 'tác phẩm của nhà điêu khắc Emmanuel Frémiet… đặt lên năm 1897.'), { optionsVi: ['Aubert, năm 708', 'Emmanuel Frémiet, năm 1897', 'Eiffel, năm 1889'] }),
        mcq('w44d02-l-q4', 'listening', 'culture', L('What did the abbey become after the Revolution?', 'Sau Cách mạng, tu viện trở thành gì?'), ['A school', 'A prison, until 1863', 'A hotel'], 1, L('l’abbaye est devenue une prison, jusqu’en 1863.', 'tu viện trở thành nhà tù, cho đến năm 1863.'), { optionsVi: ['Một trường học', 'Một nhà tù, cho đến năm 1863', 'Một khách sạn'] }),
        mcq('w44d02-l-q5', 'listening', 'relatives', L('« ce sur quoi tout le monde lève les yeux » — what does quoi refer to?', '« ce sur quoi tout le monde lève les yeux » — quoi chỉ cái gì?'), ['the statue (announced right after)', 'Minh', 'the beach'], 0, L('ce sur quoi… : la statue dorée — a way to announce the next point.', 'ce sur quoi… : bức tượng mạ vàng — một cách giới thiệu ý tiếp theo.'), { optionsVi: ['bức tượng (được nêu ngay sau đó)', 'Minh', 'bãi biển'] }),
        { id: 'w44d02-l-d2', kind: 'dialogue', heading: L('16 h 08: questions', '16 giờ 08: câu hỏi'), context: L('The room is full again. Karim has just arrived from work.', 'Phòng lại kín chỗ. Karim vừa đi làm về tới.'), lines: [
          { sp: 'Marcel Roux', fr: 'Jeune homme, est-ce vrai que la mer monte à la vitesse d’un cheval au galop ?', en: 'Young man, is it true that the sea comes in at the speed of a galloping horse?', vi: 'Chàng trai, có thật là nước biển dâng nhanh như ngựa phi không?' },
          { sp: 'Minh', fr: 'C’est ce qu’on dit, monsieur. Victor Hugo l’aurait même écrit. Ce qui est sûr, c’est que les marées de la baie sont parmi les plus fortes d’Europe : il ne faut jamais marcher dans la baie sans guide.', en: 'That’s what people say, sir. Victor Hugo is even said to have written it. What is certain is that the bay’s tides are among the strongest in Europe: you must never walk in the bay without a guide.', vi: 'Người ta vẫn nói thế, thưa bác. Victor Hugo thậm chí được cho là đã viết như vậy. Điều chắc chắn là thủy triều ở vịnh thuộc loại mạnh nhất châu Âu: không bao giờ được đi bộ trong vịnh mà không có hướng dẫn viên.' },
          { sp: 'Yuki', fr: 'Et toi, Minh, il y a quelque chose à quoi tu rêves, là-bas ?', en: 'And you, Minh, is there something you dream of, over there?', vi: 'Còn cậu, Minh, có điều gì cậu mơ ước ở đó không?' },
          { sp: 'Minh', fr: 'Oui : monter jusqu’à l’abbaye un jour… les yeux fermés !', en: 'Yes: to climb up to the abbey one day… with my eyes closed!', vi: 'Có: một ngày nào đó leo lên tận tu viện… nhắm mắt lại!' },
          { sp: 'Bastien', fr: 'Bravo, Minh. Mardi prochain, c’est moi, avec le gratin. Ce à quoi je pense déjà, c’est la question de M. Roux sur le fromage !', en: 'Well done, Minh. Next Tuesday it’s me, with the gratin. What I’m already thinking about is Monsieur Roux’s question about cheese!', vi: 'Giỏi lắm, Minh. Thứ ba tới đến lượt mình, với món gratin. Điều mình đã nghĩ tới rồi là câu hỏi của bác Roux về phô mai!' }],
          glossary: [['au galop', L('galloping', 'phi nước đại')], ['parmi', L('among', 'trong số')], ['les yeux fermés', L('with one’s eyes closed', 'nhắm mắt')]] },
        mcq('w44d02-l-q6', 'listening', 'nuance', L('How does Minh answer Marcel’s question about the speed of the sea?', 'Minh trả lời câu hỏi của Marcel về tốc độ nước biển thế nào?'), ['He says it is false', 'He reports what people say with caution, then states a sure fact: the tides are among the strongest in Europe', 'He does not know'], 1, L('C’est ce qu’on dit… Victor Hugo l’aurait même écrit. Ce qui est sûr, c’est que…', 'Người ta nói vậy… Victor Hugo được cho là đã viết điều đó. Điều chắc chắn là…'), { optionsVi: ['Anh nói điều đó sai', 'Anh thuật lại điều người ta nói một cách thận trọng, rồi nêu một sự thật chắc chắn: thủy triều thuộc loại mạnh nhất châu Âu', 'Anh không biết'] }),
        mcq('w44d02-l-q7', 'listening', 'culture', L('What safety advice does Minh give?', 'Minh đưa ra lời khuyên an toàn nào?'), ['Never walk in the bay without a guide', 'Always swim at high tide', 'Climb the abbey at night'], 0, L('il ne faut jamais marcher dans la baie sans guide.', 'không bao giờ được đi bộ trong vịnh mà không có hướng dẫn viên.'), { optionsVi: ['Không bao giờ đi bộ trong vịnh mà không có hướng dẫn viên', 'Luôn bơi khi triều cường', 'Leo lên tu viện vào ban đêm'] }),
        mcq('w44d02-l-q8', 'listening', 'relatives', L('Yuki: « quelque chose à quoi tu rêves » — why quoi?', 'Yuki: « quelque chose à quoi tu rêves » — vì sao dùng quoi?'), ['After quelque chose + preposition, French uses quoi', 'It is a question word', 'quoi replaces a person'], 0, L('quelque chose + à + quoi (rêver à; with rêver de → quelque chose dont tu rêves).', 'quelque chose + à + quoi (rêver à; với rêver de → quelque chose dont tu rêves).'), { optionsVi: ['Sau quelque chose + giới từ, tiếng Pháp dùng quoi', 'Đó là từ để hỏi', 'quoi thay cho một người'] }),
        dictation('w44d02-l-dict1', 'Ce à quoi je pense déjà, c’est la question sur le fromage.', L('ce à quoi [s‿a kwa] in fast speech.', 'ce à quoi [s‿a kwa] khi nói nhanh.')),
      ],
    },
    {
      id: 'w44d02-pron', type: 'pronunciation', skill: 'pronunciation', minutes: { 45: 7, 60: 9 }, outcomes: ['o-hear-long'],
      title: L('Pronunciation: breathing in a long sentence', 'Phát âm: lấy hơi trong một câu dài'),
      steps: [
        info('w44d02-p-i1', L('Pause before the relative pronoun', 'Ngắt hơi trước đại từ quan hệ'), [
          { t: 'p', text: L('In a talk, a long sentence is easier to follow if you breathe at the right places: before the relative clause, and before c’est. « Ce à quoi on ne pense pas toujours | c’est la prison. » — « La statue | qu’on voit au sommet | est de Frémiet. » And ch is [k] in archange, but [ʃ] in chocolat.', 'Trong một bài nói, câu dài dễ theo dõi hơn nếu bạn lấy hơi đúng chỗ: trước mệnh đề quan hệ, và trước c’est. « Ce à quoi on ne pense pas toujours | c’est la prison. » — « La statue | qu’on voit au sommet | est de Frémiet. » Và ch đọc [k] trong archange, nhưng [ʃ] trong chocolat.') },
        ]),
        mcq('w44d02-p-e1', 'pronunciation', 'sounds', L('How is ch pronounced in « archange »?', 'ch trong « archange » đọc thế nào?'), ['[ʃ] as in chat', '[k] as in carte'], 1, L('[aʁ.kɑ̃ʒ], like archéologie.', '[aʁ.kɑ̃ʒ], như archéologie.'), { audio: 'l’archange', optionsVi: ['[ʃ] như trong chat', '[k] như trong carte'] }),
        mcq('w44d02-p-e2', 'pronunciation', 'relatives', L('Listen. Which do you hear?', 'Nghe. Bạn nghe thấy cụm nào?'), ['ce que', 'ce à quoi', 'ce dont'], 1, L('[s‿a kwa].', '[s‿a kwa].'), { audio: 'Ce à quoi je pense, c’est la marée.' }),
        mcq('w44d02-p-e3', 'pronunciation', 'relatives', L('Listen. Which do you hear?', 'Nghe. Bạn nghe thấy cụm nào?'), ['ce dont', 'ce sur quoi', 'ce que'], 0, L('[sə dɔ̃].', '[sə dɔ̃].'), { audio: 'Ce dont j’ai besoin, c’est d’un guide.' }),
        dictation('w44d02-p-dict1', 'Il ne faut jamais marcher dans la baie sans guide.', L('il ne faut jamais + infinitive: a strong warning.', 'il ne faut jamais + nguyên mẫu: lời cảnh báo mạnh.')),
      ],
    },
    {
      id: 'w44d02-produce', type: 'production', skill: 'speaking', minutes: { 45: 5, 60: 7 }, outcomes: ['o-ce-quoi'],
      title: L('Speaking: highlight your point', 'Nói: làm nổi bật ý của bạn'),
      steps: [
        { id: 'w44d02-s1', kind: 'speak', skill: 'speaking',
          prompt: L('Present a place you love in two sentences, highlighting one point with « Ce à quoi… » or « Ce sur quoi… » + c’est.', 'Giới thiệu một nơi bạn yêu thích trong hai câu, nhấn mạnh một ý với « Ce à quoi… » hoặc « Ce sur quoi… » + c’est.'),
          question: 'Présente-nous un lieu que tu aimes.', reference: 'J’aime la place de mon quartier. Ce à quoi je pense en premier, c’est la boulangerie, et l’odeur du pain le matin.' },
        { id: 'w44d02-s2', kind: 'speak', skill: 'speaking', optional45: true,
          prompt: L('Someone asks a question about a legend. Report the legend with caution (conditionnel), then say what is sure with « Ce qui est sûr, c’est que… ».', 'Ai đó hỏi về một truyền thuyết. Thuật lại truyền thuyết một cách thận trọng (conditionnel), rồi nói điều chắc chắn với « Ce qui est sûr, c’est que… ».'),
          question: 'C’est vrai que l’archange est apparu à l’évêque ?', reference: 'Selon la légende, il lui serait apparu en rêve, en 708. Ce qui est sûr, c’est qu’on a construit une église sur le rocher, et que beaucoup de pèlerins sont venus au Mont.' },
      ],
    },
    {
      id: 'w44d02-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 5, 60: 7 }, outcomes: ['o-ce-quoi', 'o-hear-long'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        mcq('w44d02-c1', 'grammar', 'relatives', L('« … je ne m’attendais pas, c’est la foule. » (s’attendre à)', '« … je ne m’attendais pas, c’est la foule. » (s’attendre à) (Điều mình không ngờ tới là đám đông.)'), ['Ce que', 'Ce à quoi', 'Ce dont'], 1, L('s’attendre à → ce à quoi.', 's’attendre à → ce à quoi.')),
        mcq('w44d02-c2', 'grammar', 'relatives', L('Review from day 1: « Le rocher sur … l’abbaye est construite est très haut. »', 'Ôn ngày 1: « Le rocher sur … l’abbaye est construite est très haut. » (Mỏm đá mà tu viện được xây trên đó rất cao.)'), ['quoi', 'lequel', 'laquelle'], 1, L('A noun (le rocher) → lequel, not quoi.', 'Một danh từ (le rocher) → lequel, không phải quoi.')),
        text('w44d02-c3', 'vocabulary', 'culture', L('In which year was Frémiet’s golden archangel put on the spire? (digits)', 'Bức tượng tổng lãnh thiên thần mạ vàng của Frémiet được đặt lên tháp năm nào? (chữ số)'), ['1897'], L('1897.', 'Năm 1897.')),
        mcq('w44d02-c4', 'vocabulary', 'culture', L('Until when was the abbey a prison?', 'Tu viện là nhà tù cho đến khi nào?'), ['1789', '1863', '1979'], 1, L('From the Revolution until 1863.', 'Từ thời Cách mạng đến năm 1863.')),
      ],
    },
  ],
};

day.provenance.created = '2026-12-02';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-12-02', by: 'Claude (AI acting as French teacher) + automated QA', notes: "ce à quoi / ce sur quoi / quelque chose à quoi; following long sentences. Story: Minh's Mont-Saint-Michel talk « présenté d'en bas » (Tuesday 24 August). Culture: Aubert and the archangel (708, legend), Frémiet's golden statue (1897), the abbey as a prison until 1863, the tides. Review: a distractor (« rêver takes de ») was true → replaced, with dont for rêver de noted; « Il n'y a rien sur quoi on peut compter » (subjunctive expected after a negative antecedent) replaced; « le proverbe » → ce qu'on dit; English left in a Vietnamese cell; pèlerinage replaced; English options given Vietnamese." };

module.exports = day;
