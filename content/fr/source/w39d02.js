// Week 39 · Day 2 — Listening and pronunciation: the spoken plan of an exposé (je vais vous parler de, dans un premier temps, passons à, pour conclure, merci de votre attention); compulsory and forbidden liaisons. Mei rehearses « Versailles ». AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-partie', fr: 'partie', pos: 'noun', gender: 'f', article: 'la', plural: 'parties', ipa: 'paʁ.ti', en: 'part (of a whole)', vi: 'phần',
    ex: { fr: 'Mon exposé a trois parties.', en: 'My talk has three parts.', vi: 'Bài thuyết trình của tôi có ba phần.' }, note: L('Not une partie = a party (that is une fête); here, a part of a whole.', 'Không phải bữa tiệc (đó là une fête); ở đây là một phần của tổng thể.') },
  { id: 'v-aborder', fr: 'aborder', pos: 'verb', ipa: 'a.bɔʁ.de', en: 'to tackle, to deal with (a topic)', vi: 'đề cập đến, bàn đến (một chủ đề)',
    ex: { fr: 'Ensuite, je vais aborder les jardins.', en: 'Next, I’ll deal with the gardens.', vi: 'Tiếp theo, tôi sẽ bàn đến các khu vườn.' }, note: null },
  { id: 'v-passer-a', fr: 'passer à', pos: 'verb', ipa: 'pa.se a', en: 'to move on to', vi: 'chuyển sang',
    ex: { fr: 'Passons maintenant à la deuxième partie.', en: 'Let’s now move on to the second part.', vi: 'Bây giờ chúng ta chuyển sang phần thứ hai.' }, note: L('Passons à… = let’s move on to… (imperative, nous form).', 'Passons à… = chúng ta chuyển sang… (mệnh lệnh, ngôi nous).') },
  { id: 'v-premier-temps', fr: 'dans un premier temps', pos: 'expression', ipa: 'dɑ̃.zœ̃ pʁə.mje tɑ̃', en: 'first, to begin with', vi: 'trước tiên, ở bước đầu',
    ex: { fr: 'Dans un premier temps, je vais présenter son histoire.', en: 'First, I’ll present its history.', vi: 'Trước tiên, tôi sẽ giới thiệu lịch sử của nó.' }, note: L('Then: dans un second temps [sə.ɡɔ̃] — the c is said [ɡ].', 'Sau đó: dans un second temps [sə.ɡɔ̃] — chữ c đọc là [ɡ].') },
  { id: 'v-conclure', fr: 'conclure', pos: 'verb', ipa: 'kɔ̃.klyʁ', en: 'to conclude', vi: 'kết luận',
    ex: { fr: 'Pour conclure, Versailles est un lieu unique.', en: 'To conclude, Versailles is a unique place.', vi: 'Để kết luận, Versailles là một nơi độc nhất.' }, note: L('Passé composé: j’ai conclu.', 'Passé composé: j’ai conclu.') },
  { id: 'v-galerie', fr: 'galerie', pos: 'noun', gender: 'f', article: 'la', plural: 'galeries', ipa: 'ɡal.ʁi', en: 'gallery, long hall', vi: 'phòng dài, hành lang lớn; phòng trưng bày',
    ex: { fr: 'La galerie des Glaces mesure plus de soixante-dix mètres.', en: 'The Hall of Mirrors is more than seventy metres long.', vi: 'Phòng Gương dài hơn bảy mươi mét.' }, note: L('une glace = a mirror here (also ice cream!).', 'une glace = tấm gương ở đây (cũng là kem!).') },
  { id: 'v-traite', fr: 'traité', pos: 'noun', gender: 'm', article: 'le', plural: 'traités', ipa: 'tʁɛ.te', en: 'treaty', vi: 'hiệp ước',
    ex: { fr: 'Le traité de Versailles est signé en 1919.', en: 'The Treaty of Versailles was signed in 1919.', vi: 'Hiệp ước Versailles được ký năm 1919.' }, note: null },
  { id: 'v-geometrique', fr: 'géométrique', pos: 'adjective', ipa: 'ʒe.ɔ.me.tʁik', en: 'geometric', vi: 'theo hình học',
    ex: { fr: 'Dans un jardin à la française, tout est géométrique.', en: 'In a formal French garden, everything is geometric.', vi: 'Trong khu vườn kiểu Pháp, mọi thứ đều theo hình học.' }, note: L('Same form for masculine and feminine.', 'Giống đực và giống cái cùng một dạng.') },
];

const day = {
  ...meta(39, 2, 'b1', L('« Dans un premier temps… » — the plan you can hear', '« Trước tiên… » — dàn ý nghe được')),
  prerequisites: ['fr-b1-w39-d01'],
  outcomes: [
    { id: 'o-hear-plan', ...L('Follow a short talk by its spoken signposts: the announced plan, the move to each part, the conclusion.', 'Theo dõi một bài thuyết trình ngắn qua các từ chỉ dẫn khi nói: dàn ý được báo trước, chuyển sang từng phần, kết luận.') },
    { id: 'o-liaison-b1', ...L('Make the compulsory liaisons of a talk (les‿œuvres, vous‿avez, dans‿un) and avoid the forbidden ones (after et, before an aspirated h).', 'Nối âm bắt buộc trong bài thuyết trình (les‿œuvres, vous‿avez, dans‿un) và tránh nối âm bị cấm (sau et, trước h bật hơi).') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w39d02-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 5, 60: 7 }, outcomes: ['o-hear-plan'],
      title: L('New words: the parts of a talk', 'Từ mới: các phần của bài thuyết trình'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w39d02-v-match', 'vocabulary', 'presentations', L('Match each word with its meaning.', 'Nối mỗi từ với nghĩa của nó.'),
          [['la partie', L('part', 'phần')], ['aborder', L('to deal with (a topic)', 'bàn đến')], ['passer à', L('to move on to', 'chuyển sang')],
           ['conclure', L('to conclude', 'kết luận')], ['le traité', L('treaty', 'hiệp ước')], ['géométrique', L('geometric', 'theo hình học')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w39d02-v-e1', 'vocabulary', 'presentations', L('Mon exposé a trois…', 'Bài thuyết trình của tôi có ba…'), ['fêtes', 'parties', 'traités'], 1, L('une partie = a part of a whole.', 'une partie = một phần của tổng thể.'), { optionsVi: ['bữa tiệc', 'phần', 'hiệp ước'] }),
      ],
    },
    {
      id: 'w39d02-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 7, 60: 9 }, outcomes: ['o-hear-plan'],
      title: L('Grammar: the signposts of a talk', 'Ngữ pháp: các từ chỉ dẫn của bài thuyết trình'),
      grammarTopic: { id: 'g-expose-signposts', level: 'b1', title: L('The spoken plan of an exposé: announcing the topic and the plan, moving on, concluding, thanking', 'Dàn ý nói của bài thuyết trình: báo chủ đề và dàn ý, chuyển phần, kết luận, cảm ơn') },
      steps: [
        info('w39d02-g-i1', L('Say where you are going — then go there', 'Nói mình sẽ đi đâu — rồi đi đến đó'), [
          { t: 'table', head: [L('Step', 'Bước'), L('Signposts', 'Từ chỉ dẫn'), L('Example', 'Ví dụ')], rows: [
            [L('1. Topic', '1. Chủ đề'), 'Je vais vous parler de… · Mon sujet, c’est…', 'Je vais vous parler du château de Versailles.'],
            [L('2. Plan', '2. Dàn ý'), 'Dans un premier temps… · dans un second temps… · pour finir…', 'Dans un premier temps, je vais présenter son histoire.'],
            [L('3. Moving on', '3. Chuyển phần'), 'Passons (maintenant) à… · J’aborde maintenant…', 'Passons maintenant aux jardins.'],
            [L('4. Conclusion', '4. Kết luận'), 'Pour conclure, … · En résumé, …', 'Pour conclure, Versailles, c’est le pouvoir et l’art.'],
            [L('5. Thanks', '5. Cảm ơn'), 'Merci de votre attention. · Avez-vous des questions ?', 'Merci de votre attention !']] },
          { t: 'p', text: L('Culture: French pupils learn early to « annoncer le plan » — to say at the start how many parts a talk or an essay will have. Since 2021 the baccalauréat (the end-of-school exam) even has a « Grand oral ». For your listeners it is a map: they always know where they are.', 'Văn hóa: học sinh Pháp sớm được học « annoncer le plan » — nói ngay từ đầu bài nói hay bài luận có mấy phần. Từ năm 2021, kỳ thi tú tài (baccalauréat, thi cuối cấp) còn có cả « Grand oral » (bài thi nói lớn). Với người nghe, dàn ý là một tấm bản đồ: họ luôn biết mình đang ở đâu.') },
          { t: 'mistakes', rows: [
            ['Passons maintenant de la deuxième partie.', 'Passons maintenant à la deuxième partie.', L('passer à + the next part.', 'passer à + phần tiếp theo.')],
            ['Merci pour écouter.', 'Merci de votre attention. / Merci de m’avoir écouté.', L('The fixed phrase: merci de votre attention.', 'Câu cố định: merci de votre attention.')]] },
        ]),
        mcq('w39d02-g-e1', 'grammar', 'presentations', L('The first sentence of a talk:', 'Câu đầu tiên của bài thuyết trình:'), ['Pour conclure, c’est beau.', 'Je vais vous parler du Mont-Saint-Michel.', 'Merci de votre attention.'], 1, L('Step 1: the topic.', 'Bước 1: chủ đề.')),
        text('w39d02-g-e2', 'grammar', 'presentations', L('Complete: « Passons maintenant ___ la deuxième partie. » (one word)', 'Hoàn thành: « Passons maintenant ___ la deuxième partie. » (một từ)'), ['à'], L('passer à: Passons à la deuxième partie.', 'passer à: Passons à la deuxième partie.'), { frame: 'Passons maintenant ___ la deuxième partie.' }),
        order('w39d02-g-e3', 'grammar', 'presentations', L('Put in order: “First, I’ll present its history.”', 'Sắp xếp: “Trước tiên, tôi sẽ giới thiệu lịch sử của nó.”'),
          ['Dans', 'un', 'premier', 'temps,', 'je', 'vais', 'présenter', 'son', 'histoire'], L('dans un premier temps + futur proche.', 'dans un premier temps + tương lai gần.'), ['histoire', 'je', 'temps,', 'premier', 'vais', 'Dans', 'son', 'un', 'présenter']),
        mcq('w39d02-g-e4', 'grammar', 'presentations', L('Which signpost belongs at the very end?', 'Từ chỉ dẫn nào nằm ở cuối cùng?'), ['Dans un premier temps', 'Passons à', 'Merci de votre attention'], 2, L('Thank, then invite questions.', 'Cảm ơn, rồi mời đặt câu hỏi.')),
        mcq('w39d02-g-e5', 'grammar', 'presentations', L('Dans un premier temps…, dans un … temps…', 'Dans un premier temps…, dans un … temps…'), ['seconde', 'second', 'autre'], 1, L('The usual pair: dans un premier temps / dans un second temps (dans un deuxième temps is also correct). temps is masculine: second, not seconde.', 'Cặp thường dùng: dans un premier temps / dans un second temps (dans un deuxième temps cũng đúng). temps là giống đực: second, không phải seconde.')),
      ],
    },
    {
      id: 'w39d02-listen', type: 'listening', skill: 'listening', minutes: { 45: 15, 60: 20 }, outcomes: ['o-hear-plan'],
      title: L('Listening: Mei rehearses « Versailles »', 'Nghe: Mei tập dượt « Versailles »'),
      steps: [
        { id: 'w39d02-l-d1', kind: 'dialogue', heading: L('« Je vais vous parler d’un joyau »', '« Tôi sẽ nói với các bạn về một viên ngọc »'), context: L('Tuesday 20 July, 20 h, in Mei’s kitchen. Mei rehearses her talk for the médiathèque. Yuki listens; Kenji, from the flat-share, times her on his phone.', 'Thứ ba, ngày 20 tháng bảy, 20 giờ, trong bếp nhà Mei. Mei tập bài thuyết trình cho thư viện. Yuki lắng nghe; Kenji, bạn cùng nhà, bấm giờ bằng điện thoại.'), lines: [
          { sp: 'Mei', fr: 'Bonjour à tous. Je vais vous parler d’un joyau : le château de Versailles. Dans un premier temps, je vais présenter son histoire. Dans un second temps, je vais aborder ses jardins. Pour finir, je vais vous montrer une salle très célèbre.', en: 'Hello everyone. I’m going to talk to you about a jewel: the Palace of Versailles. First, I’ll present its history. Second, I’ll deal with its gardens. Finally, I’ll show you a very famous room.', vi: 'Xin chào mọi người. Tôi sẽ nói với các bạn về một viên ngọc: cung điện Versailles. Trước tiên, tôi sẽ giới thiệu lịch sử của nó. Sau đó, tôi sẽ bàn đến các khu vườn. Cuối cùng, tôi sẽ cho các bạn xem một căn phòng rất nổi tiếng.' },
          { sp: 'Mei', fr: 'Première partie : l’histoire. Au début, Versailles est un petit château de chasse. En 1682, il devient la maison du roi Louis XIV et le centre du pouvoir. Autrement dit, c’est à Versailles que le roi prend les grandes décisions.', en: 'Part one: the history. At first, Versailles is a small hunting lodge. In 1682 it becomes the home of King Louis XIV and the centre of power. In other words, it is at Versailles that the king takes the big decisions.', vi: 'Phần một: lịch sử. Lúc đầu, Versailles là một tòa lâu đài nhỏ dùng khi đi săn. Năm 1682, nó trở thành nơi ở của vua Louis XIV và trung tâm quyền lực. Nói cách khác, chính ở Versailles nhà vua đưa ra những quyết định lớn.' },
          { sp: 'Mei', fr: 'Passons maintenant à la deuxième partie : les jardins. Ils sont l’œuvre d’André Le Nôtre. Ce sont des jardins à la française : tout y est géométrique. Même la nature suit les ordres du roi !', en: 'Let’s now move on to the second part: the gardens. They are the work of André Le Nôtre. They are French-style gardens: everything there is geometric. Even nature follows the king’s orders!', vi: 'Bây giờ chúng ta chuyển sang phần thứ hai: các khu vườn. Chúng là tác phẩm của André Le Nôtre. Đó là những khu vườn kiểu Pháp: mọi thứ ở đó đều theo hình học. Ngay cả thiên nhiên cũng tuân lệnh nhà vua!' },
          { sp: 'Mei', fr: 'Pour finir, la galerie des Glaces : plus de trois cents miroirs. C’est dans cette galerie qu’on a signé le traité de Versailles, en 1919, après la Première Guerre mondiale.', en: 'Finally, the Hall of Mirrors: more than three hundred mirrors. It was in this hall that the Treaty of Versailles was signed, in 1919, after the First World War.', vi: 'Cuối cùng, Phòng Gương: hơn ba trăm tấm gương. Chính trong phòng này người ta đã ký Hiệp ước Versailles năm 1919, sau Chiến tranh thế giới thứ nhất.' },
          { sp: 'Mei', fr: 'Pour conclure : Versailles, c’est le pouvoir, l’art et l’histoire de France dans un seul lieu. Merci de votre attention !', en: 'To conclude: Versailles is power, art and French history in one single place. Thank you for your attention!', vi: 'Để kết luận: Versailles là quyền lực, nghệ thuật và lịch sử nước Pháp trong cùng một nơi. Cảm ơn các bạn đã chú ý lắng nghe!' }],
          glossary: [['un château de chasse', L('a hunting lodge', 'lâu đài nhỏ dùng khi đi săn')], ['André Le Nôtre', L('Louis XIV’s gardener (1613–1700)', 'người làm vườn của Louis XIV (1613–1700)')], ['un jardin à la française', L('a formal French garden: straight lines, symmetry', 'vườn kiểu Pháp: đường thẳng, đối xứng')], ['le centre du pouvoir', L('the centre of power', 'trung tâm quyền lực')], ['la Première Guerre mondiale', L('the First World War (1914–1918)', 'Chiến tranh thế giới thứ nhất (1914–1918)')]] },
        mcq('w39d02-l-q1', 'listening', 'presentations', L('How many parts does Mei announce?', 'Mei báo trước mấy phần?'), ['Two', 'Three', 'Four'], 1, L('dans un premier temps… dans un second temps… pour finir: three.', 'dans un premier temps… dans un second temps… pour finir: ba phần.'), { optionsVi: ['Hai', 'Ba', 'Bốn'] }),
        mcq('w39d02-l-q2', 'listening', 'culture', L('What happens in 1682?', 'Năm 1682 có chuyện gì?'), ['The gardens are finished', 'A treaty is signed', 'Versailles becomes Louis XIV’s home and the centre of power'], 2, L('En 1682, il devient la maison du roi Louis XIV et le centre du pouvoir.', 'Năm 1682, nó trở thành nơi ở của vua Louis XIV và trung tâm quyền lực.'), { optionsVi: ['Các khu vườn hoàn thành', 'Một hiệp ước được ký', 'Versailles trở thành nơi ở của Louis XIV và trung tâm quyền lực'] }),
        mcq('w39d02-l-q3', 'listening', 'culture', L('What is a « jardin à la française », according to Mei?', 'Theo Mei, « vườn kiểu Pháp » là gì?'), ['A garden where everything is geometric', 'A wild garden', 'A vegetable garden'], 0, L('tout y est géométrique — even nature follows the king’s orders.', 'mọi thứ ở đó đều theo hình học — ngay cả thiên nhiên cũng tuân lệnh vua.'), { optionsVi: ['Khu vườn mà mọi thứ đều theo hình học', 'Một khu vườn hoang dã', 'Một vườn rau'] }),
        mcq('w39d02-l-q4', 'listening', 'culture', L('What was signed in the Hall of Mirrors in 1919?', 'Năm 1919, điều gì được ký trong Phòng Gương?'), ['The Treaty of Versailles, after the First World War', 'The cahiers de doléances', 'A marriage'], 0, L('le traité de Versailles, en 1919, après la Première Guerre mondiale.', 'Hiệp ước Versailles, năm 1919, sau Chiến tranh thế giới thứ nhất.'), { optionsVi: ['Hiệp ước Versailles, sau Thế chiến thứ nhất', 'Các sổ kiến nghị', 'Một đám cưới'] }),
        mcq('w39d02-l-q5', 'listening', 'presentations', L('Which signpost does Mei use to move to part two?', 'Mei dùng từ chỉ dẫn nào để chuyển sang phần hai?'), ['Pour conclure', 'Passons maintenant à', 'Autrement dit'], 1, L('Passons maintenant à la deuxième partie.', 'Passons maintenant à la deuxième partie.')),
        { id: 'w39d02-l-d2', kind: 'dialogue', heading: L('« Si je résume… »', '« Nếu tôi tóm tắt… »'), context: L('Straight after the rehearsal.', 'Ngay sau buổi tập.'), lines: [
          { sp: 'Kenji', fr: 'Quatre minutes trente. Parfait, tu as encore trente secondes !', en: 'Four minutes thirty. Perfect, you still have thirty seconds!', vi: 'Bốn phút ba mươi. Hoàn hảo, cậu còn ba mươi giây nữa!' },
          { sp: 'Yuki', fr: 'Et tu as annoncé ton plan au début. C’est très français !', en: 'And you announced your plan at the start. That’s very French!', vi: 'Và cậu đã báo dàn ý ngay từ đầu. Rất kiểu Pháp!' },
          { sp: 'Mei', fr: 'Mme Dubois dit que les Français l’apprennent à l’école. Et depuis 2021, au bac, il y a même un « Grand oral ».', en: 'Mme Dubois says the French learn it at school. And since 2021 the bac even has a “Grand oral”.', vi: 'Cô Dubois nói người Pháp học điều đó ở trường. Và từ năm 2021, kỳ thi tú tài còn có cả « Grand oral ».' },
          { sp: 'Kenji', fr: 'Si je résume : d’abord la maison du Roi-Soleil, ensuite des jardins où tout est géométrique, et enfin la galerie où on a signé la paix. C’est ça ?', en: 'If I sum up: first the Sun King’s home, then gardens where everything is geometric, and finally the hall where peace was signed. Is that it?', vi: 'Nếu tôi tóm tắt: trước là nơi ở của Vua Mặt Trời, sau là những khu vườn mà mọi thứ đều theo hình học, và cuối cùng là phòng nơi người ta đã ký hòa ước. Đúng không?' },
          { sp: 'Mei', fr: 'C’est exactement ça ! Si tu peux résumer, c’est que mon plan est clair. Et pour l’image unique ?', en: 'That’s exactly it! If you can sum it up, my plan is clear. And for the one picture?', vi: 'Chính xác! Nếu cậu tóm tắt được thì dàn ý của mình rõ ràng. Còn hình ảnh duy nhất thì sao?' },
          { sp: 'Yuki', fr: 'Celle de la galerie des Glaces, bien sûr. Celle-là, tout le monde s’en souvient !', en: 'The one of the Hall of Mirrors, of course. Everyone remembers that one!', vi: 'Hình Phòng Gương, tất nhiên. Hình đó thì ai cũng nhớ!' }],
          glossary: [['le bac (le baccalauréat)', L('the French end-of-school exam', 'kỳ thi tú tài, thi cuối cấp ở Pháp')], ['si je résume', L('if I sum up', 'nếu tôi tóm tắt')], ['se souvenir de', L('to remember (s’en souvenir = to remember it)', 'nhớ (s’en souvenir = nhớ điều đó)')]] },
        mcq('w39d02-l-q6', 'listening', 'presentations', L('How long did Mei speak?', 'Mei đã nói bao lâu?'), ['Five minutes thirty', 'Four minutes thirty', 'Three minutes'], 1, L('Quatre minutes trente — thirty seconds to spare.', 'Bốn phút ba mươi — còn dư ba mươi giây.'), { optionsVi: ['Năm phút ba mươi', 'Bốn phút ba mươi', 'Ba phút'] }),
        mcq('w39d02-l-q7', 'listening', 'summary', L('Why is Mei happy with Kenji’s summary?', 'Vì sao Mei hài lòng với bản tóm tắt của Kenji?'), ['It proves her plan is clear', 'It is longer than her talk', 'He adds a fourth part'], 0, L('Si tu peux résumer, c’est que mon plan est clair.', 'Nếu cậu tóm tắt được thì dàn ý của mình rõ ràng.'), { optionsVi: ['Nó chứng tỏ dàn ý của cô rõ ràng', 'Nó dài hơn bài nói của cô', 'Anh ấy thêm phần thứ tư'] }),
        mcq('w39d02-l-q8', 'listening', 'culture', L('What does Mei say about French schools?', 'Mei nói gì về trường học Pháp?'), ['Pupils never speak in class', 'Pupils learn to announce their plan; the bac has a « Grand oral » since 2021', 'There is no exam at the end of school'], 1, L('les Français l’apprennent à l’école… depuis 2021, au bac, il y a même un « Grand oral ».', 'người Pháp học điều đó ở trường… từ 2021, kỳ thi tú tài có cả « Grand oral ».'), { optionsVi: ['Học sinh không bao giờ nói trong lớp', 'Học sinh học cách báo dàn ý; kỳ thi tú tài có « Grand oral » từ 2021', 'Không có kỳ thi cuối cấp'] }),
        dictation('w39d02-l-dict1', 'Passons maintenant à la deuxième partie.', L('passons [pa.sɔ̃]; deuxième [dø.zjɛm].', 'passons [pa.sɔ̃]; deuxième [dø.zjɛm].')),
      ],
    },
    {
      id: 'w39d02-pron', type: 'pronunciation', skill: 'pronunciation', minutes: { 45: 8, 60: 10 }, outcomes: ['o-liaison-b1'],
      title: L('Pronunciation: liaisons you must make — and must not', 'Phát âm: nối âm bắt buộc — và bị cấm'),
      steps: [
        info('w39d02-p-i1', L('Always, or never', 'Ba điều phải, ba điều cấm'), [
          { t: 'table', head: [L('Liaison', 'Nối âm'), L('Where', 'Ở đâu'), L('Example', 'Ví dụ')], rows: [
            [L('Compulsory', 'Bắt buộc'), L('determiner + noun', 'từ hạn định + danh từ'), 'les‿œuvres [le.zœvʁ] · un‿exposé [œ̃.nɛk.spo.ze]'],
            [L('Compulsory', 'Bắt buộc'), L('pronoun + verb', 'đại từ + động từ'), 'vous‿avez [vu.za.ve] · ils‿ont [il.zɔ̃]'],
            [L('Compulsory', 'Bắt buộc'), L('after a short preposition', 'sau giới từ ngắn'), 'dans‿un [dɑ̃.zœ̃] · en‿été [ɑ̃.ne.te]'],
            [L('Forbidden', 'Bị cấm'), L('after et', 'sau et'), 'Versailles et | une galerie'],
            [L('Forbidden', 'Bị cấm'), L('before an aspirated h', 'trước h bật hơi'), L('des | haricots (beans) · les | héros (heroes)', 'des | haricots (đậu) · les | héros (anh hùng)')],
            [L('Forbidden', 'Bị cấm'), L('after a singular noun', 'sau danh từ số ít'), 'un château | immense']] },
          { t: 'p', text: L('In a talk, the compulsory liaisons make you sound fluent; a forbidden one (et‿un, des‿haricots) makes French listeners smile. The h of haricot and héros is « aspiré »: it is silent, but it blocks liaison and elision (le héros, not l’héros).', 'Trong bài thuyết trình, nối âm bắt buộc giúp bạn nghe trôi chảy; một nối âm bị cấm (et‿un, des‿haricots) sẽ khiến người Pháp mỉm cười. Chữ h của haricot và héros là « h bật hơi »: không đọc, nhưng chặn nối âm và lược âm (le héros, không phải l’héros).') },
        ]),
        mcq('w39d02-p-e1', 'pronunciation', 'liaison', L('Listen. Do you hear a [z] between les and œuvres?', 'Nghe. Bạn có nghe âm [z] giữa les và œuvres không?'), ['Yes: [le.zœvʁ]', 'No: [le.œvʁ]'], 0, L('determiner + noun: compulsory liaison.', 'từ hạn định + danh từ: nối âm bắt buộc.'), { audio: 'Les œuvres de Monet sont à Paris.', optionsVi: ['Có: [le.zœvʁ]', 'Không: [le.œvʁ]'] }),
        mcq('w39d02-p-e2', 'pronunciation', 'liaison', L('Listen. Do you hear a [z] before haricots?', 'Nghe. Bạn có nghe âm [z] trước haricots không?'), ['Yes', 'No — the h is aspirated'], 1, L('des | haricots (beans): no liaison before an aspirated h.', 'des | haricots (đậu): không nối âm trước h bật hơi.'), { audio: 'J’achète des haricots au marché.', optionsVi: ['Có', 'Không — h bật hơi'] }),
        mcq('w39d02-p-e3', 'pronunciation', 'liaison', L('In which phrase is the liaison forbidden?', 'Trong cụm nào nối âm bị cấm?'), ['vous avez', 'les arbres', 'Versailles et une galerie'], 2, L('Never a liaison after et.', 'Không bao giờ nối âm sau et.')),
        mcq('w39d02-p-e4', 'pronunciation', 'liaison', L('Listen. What do you hear?', 'Nghe. Bạn nghe thấy gì?'), ['[dɑ̃.zœ̃]', '[dɑ̃.œ̃]'], 0, L('dans‿un: compulsory liaison after a short preposition.', 'dans‿un: nối âm bắt buộc sau giới từ ngắn.'), { audio: 'Dans un premier temps, je vais présenter son histoire.' }),
        mcq('w39d02-p-e5', 'pronunciation', 'liaison', L('Listen. Do you hear [vu.za.ve]?', 'Nghe. Bạn có nghe [vu.za.ve] không?'), ['Yes', 'No'], 0, L('vous‿avez: pronoun + verb, compulsory.', 'vous‿avez: đại từ + động từ, bắt buộc.'), { audio: 'Avez-vous des questions ? Vous avez la parole.', optionsVi: ['Có', 'Không'] }),
        dictation('w39d02-p-dict1', 'Les jardins et une galerie sont des chefs-d’œuvre.', L('No liaison after et; chefs-d’œuvre [ʃɛ.dœvʁ].', 'Không nối âm sau et; chefs-d’œuvre [ʃɛ.dœvʁ].')),
      ],
    },
    {
      id: 'w39d02-produce', type: 'production', skill: 'speaking', minutes: { 45: 5, 60: 7 }, outcomes: ['o-hear-plan', 'o-liaison-b1'],
      title: L('Speaking: announce your plan', 'Nói: báo dàn ý của bạn'),
      steps: [
        { id: 'w39d02-s1', kind: 'speak', skill: 'speaking',
          prompt: L('Open your own five-minute talk: the topic in one sentence, then the plan in three parts with dans un premier temps, dans un second temps, pour finir. Make the liaisons in dans‿un and vous‿.', 'Mở đầu bài thuyết trình năm phút của bạn: chủ đề trong một câu, rồi dàn ý ba phần với dans un premier temps, dans un second temps, pour finir. Nhớ nối âm ở dans‿un và vous‿.'),
          question: 'Alors, de quoi allez-vous nous parler ?', reference: 'Je vais vous parler d’un joyau : le Mont-Saint-Michel. Dans un premier temps, je vais présenter son histoire. Dans un second temps, je vais aborder la mer et les marées. Pour finir, je vais vous donner des conseils pour la visite.' },
        { id: 'w39d02-s2', kind: 'speak', skill: 'speaking', optional45: true,
          prompt: L('A friend has just given a talk. Sum it up in two sentences with « Si je résume… » and check with « C’est ça ? ».', 'Một người bạn vừa thuyết trình xong. Tóm tắt nó trong hai câu với « Si je résume… » và kiểm tra lại với « C’est ça ? ».'),
          question: 'Alors, tu as compris mon exposé sur Versailles ?', reference: 'Oui ! Si je résume : Versailles, c’est d’abord la maison de Louis XIV, puis des jardins géométriques et la galerie des Glaces. C’est ça ?' },
      ],
    },
    {
      id: 'w39d02-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 5, 60: 7 }, outcomes: ['o-hear-plan'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        mcq('w39d02-c1', 'grammar', 'presentations', L('Pour …, Versailles, c’est le pouvoir et l’art.', 'Để …, Versailles là quyền lực và nghệ thuật.'), ['conclure', 'aborder', 'passer'], 0, L('pour conclure: the last part.', 'pour conclure: phần cuối.')),
        mcq('w39d02-c2', 'grammar', 'demonstratives', L('Review from day 1: Quelle image ? … de la galerie des Glaces.', 'Ôn ngày 1: Hình nào? … của Phòng Gương.'), ['Celui', 'Celle', 'Ceux'], 1, L('l’image (f.) → celle.', 'l’image (giống cái) → celle.')),
        text('w39d02-c3', 'vocabulary', 'culture', L('Complete: le ___ de Versailles (1919) — a treaty', 'Hoàn thành: le ___ de Versailles (1919) — hiệp ước'), ['traité'], L('le traité de Versailles, signed in the Hall of Mirrors.', 'Hiệp ước Versailles, ký trong Phòng Gương.'), { frame: 'le ___ de Versailles' }),
        dictation('w39d02-c-dict1', 'Merci de votre attention. Avez-vous des questions ?', L('The two closing sentences of every talk.', 'Hai câu kết của mọi bài thuyết trình.')),
      ],
    },
  ],
};

day.provenance.created = '2026-12-01';

day.provenance.created = '2026-12-01';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-12-01', by: 'Claude (AI acting as French teacher) + automated QA', notes: "The spoken plan of an exposé (je vais vous parler de, dans un premier temps / second temps, passons à, pour conclure, merci de votre attention) and compulsory vs forbidden liaisons, through Mei's Versailles rehearsal (Tuesday 20 July). Culture: Versailles (hunting lodge, 1682, Le Nôtre and the jardin à la française, the Hall of Mirrors and the 1919 treaty), annoncer le plan at school, the bac's Grand oral since 2021. Review: le pouvoir (noun) dropped as a vocabulary duplicate of the verb and glossed instead; Mei's Vietnamese register made consistent (cậu/mình); an English historical present (« is signed in 1919 ») put in the past; haricots / héros glossed; quelques removed (untaught)." };

module.exports = day;
