// Week 39 · Day 1 — New grammar and vocabulary: the demonstrative pronouns celui, celle, ceux, celles (+ de / qui / que / où; -ci / -là) for choosing and for not repeating yourself; reformulating with autrement dit. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-expose', fr: 'exposé', pos: 'noun', gender: 'm', article: 'l’', plural: 'exposés', ipa: 'ɛk.spo.ze', en: 'a talk, a short presentation (on a topic)', vi: 'bài thuyết trình (về một chủ đề)',
    ex: { fr: 'Elle prépare un exposé de cinq minutes.', en: 'She is preparing a five-minute talk.', vi: 'Cô ấy chuẩn bị một bài thuyết trình năm phút.' }, note: L('faire un exposé = to give a talk — a classic exercise in French schools.', 'faire un exposé = thuyết trình — một bài tập kinh điển ở trường học Pháp.') },
  { id: 'v-joyau', fr: 'joyau', pos: 'noun', gender: 'm', article: 'le', plural: 'joyaux', ipa: 'ʒwa.jo', en: 'jewel, gem (also: a treasure of a country)', vi: 'viên ngọc quý (cũng: báu vật của một đất nước)',
    ex: { fr: 'Le Mont-Saint-Michel est un joyau de la Normandie.', en: 'The Mont-Saint-Michel is a jewel of Normandy.', vi: 'Mont-Saint-Michel là một viên ngọc của vùng Normandie.' }, note: L('Plural in -x: des joyaux (-au → -aux).', 'Số nhiều với -x: des joyaux (-au → -aux).') },
  { id: 'v-patrimoine', fr: 'patrimoine', pos: 'noun', gender: 'm', article: 'le', plural: 'patrimoines', ipa: 'pa.tʁi.mwan', en: 'heritage', vi: 'di sản',
    ex: { fr: 'Les châteaux, les plats et les fêtes font partie du patrimoine.', en: 'Castles, dishes and festivals are part of the heritage.', vi: 'Các lâu đài, món ăn và lễ hội là một phần của di sản.' }, note: L('le patrimoine mondial de l’UNESCO = UNESCO World Heritage.', 'le patrimoine mondial de l’UNESCO = di sản thế giới của UNESCO.') },
  { id: 'v-chateau', fr: 'château', pos: 'noun', gender: 'm', article: 'le', plural: 'châteaux', ipa: 'ʃa.to', en: 'castle, palace, stately home', vi: 'lâu đài, cung điện',
    ex: { fr: 'Le château de Versailles est très grand.', en: 'The Palace of Versailles is very big.', vi: 'Cung điện Versailles rất lớn.' }, note: L('Plural in -x: des châteaux. The circumflex on â is the trace of an old s (compare English castle).', 'Số nhiều với -x: des châteaux. Dấu mũ trên â là dấu vết của một chữ s cũ (so sánh với tiếng Anh castle).') },
  { id: 'v-chef-doeuvre', fr: 'chef-d’œuvre', pos: 'noun', gender: 'm', article: 'le', plural: 'chefs-d’œuvre', ipa: 'ʃɛ.dœvʁ', en: 'masterpiece', vi: 'kiệt tác',
    ex: { fr: 'Pour beaucoup de gens, la galerie des Glaces est un chef-d’œuvre.', en: 'For many people, the Hall of Mirrors is a masterpiece.', vi: 'Với nhiều người, Phòng Gương là một kiệt tác.' }, note: L('The f of chef is silent here: [ʃɛ.dœvʁ]. Plural: des chefs-d’œuvre (only chef takes the s).', 'Chữ f của chef không đọc ở đây: [ʃɛ.dœvʁ]. Số nhiều: des chefs-d’œuvre (chỉ chef thêm s).') },
  { id: 'v-oeuvre', fr: 'œuvre', pos: 'noun', gender: 'f', article: 'l’', plural: 'œuvres', ipa: 'œvʁ', en: 'a work (of art, of literature)', vi: 'tác phẩm',
    ex: { fr: 'Le Petit Prince est une œuvre de Saint-Exupéry.', en: 'The Little Prince is a work by Saint-Exupéry.', vi: 'Hoàng tử bé là một tác phẩm của Saint-Exupéry.' }, note: L('œ is one letter: o and e joined.', 'œ là một chữ: o và e ghép liền.') },
  { id: 'v-reformuler', fr: 'reformuler', pos: 'verb', ipa: 'ʁə.fɔʁ.my.le', en: 'to rephrase, to put in other words', vi: 'diễn đạt lại',
    ex: { fr: 'Pour un résumé, il faut reformuler, pas copier.', en: 'For a summary, you must rephrase, not copy.', vi: 'Khi tóm tắt, phải diễn đạt lại, không chép.' }, note: null },
  { id: 'v-autrement-dit', fr: 'autrement dit', pos: 'expression', ipa: 'o.tʁə.mɑ̃ di', en: 'in other words', vi: 'nói cách khác',
    ex: { fr: 'Cinq minutes, pas plus : autrement dit, il faut choisir.', en: 'Five minutes, no more: in other words, you have to choose.', vi: 'Năm phút, không hơn: nói cách khác, phải biết chọn lọc.' }, note: L('Announces the same idea in simpler words — like c’est-à-dire (week 33).', 'Báo hiệu cùng một ý bằng lời đơn giản hơn — giống c’est-à-dire (tuần 33).') },
];

const day = {
  ...meta(39, 1, 'b1', L('« Celui de Versailles ! » — choosing a jewel', '« Cái của Versailles! » — chọn một viên ngọc')),
  prerequisites: ['fr-b1-w38-d06'],
  outcomes: [
    { id: 'o-celui', ...L('Use celui, celle, ceux, celles with de, qui, que and où, and celui-ci / celui-là, to choose and to avoid repeating a noun.', 'Dùng celui, celle, ceux, celles với de, qui, que và où, cùng celui-ci / celui-là, để lựa chọn và tránh lặp lại danh từ.') },
    { id: 'o-reformulate', ...L('Rephrase an idea with autrement dit and c’est-à-dire.', 'Diễn đạt lại một ý với autrement dit và c’est-à-dire.') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w39d01-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 6, 60: 8 }, outcomes: ['o-celui'],
      title: L('New words: jewels and heritage', 'Từ mới: báu vật và di sản'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w39d01-v-match', 'vocabulary', 'culture', L('Match each word with its meaning.', 'Nối mỗi từ với nghĩa của nó.'),
          [['l’exposé', L('a short talk', 'bài thuyết trình')], ['le joyau', L('jewel', 'viên ngọc quý')], ['le patrimoine', L('heritage', 'di sản')],
           ['le château', L('castle, palace', 'lâu đài')], ['le chef-d’œuvre', L('masterpiece', 'kiệt tác')], ['reformuler', L('to rephrase', 'diễn đạt lại')], ['autrement dit', L('in other words', 'nói cách khác')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        text('w39d01-v-e1', 'vocabulary', 'culture', L('Plural: un château → des ___', 'Số nhiều: un château → des ___'), ['châteaux'], L('-eau → -eaux: des châteaux (like des gâteaux).', '-eau → -eaux: des châteaux (giống des gâteaux).'), { frame: 'des ___' }),
      ],
    },
    {
      id: 'w39d01-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 15, 60: 19 }, outcomes: ['o-celui', 'o-reformulate'],
      title: L('Grammar: celui, celle, ceux, celles', 'Ngữ pháp: celui, celle, ceux, celles'),
      grammarTopic: { id: 'g-celui', level: 'b1', title: L('Demonstrative pronouns: celui, celle, ceux, celles + de / qui / que / où; celui-ci, celui-là', 'Đại từ chỉ định: celui, celle, ceux, celles + de / qui / que / où; celui-ci, celui-là') },
      steps: [
        info('w39d01-g-i1', L('One pronoun, four forms — never alone', 'Một đại từ, bốn dạng — không bao giờ đứng một mình'), [
          { t: 'objective', text: L('This week you speak and write at length: summaries, connected texts, a five-minute talk. A long text needs tools that avoid repeating the same noun. The first tool: celui and its family = « the one(s) ».', 'Tuần này bạn nói và viết dài: tóm tắt, văn bản mạch lạc, bài thuyết trình năm phút. Một văn bản dài cần công cụ để khỏi lặp cùng một danh từ. Công cụ đầu tiên: celui và gia đình của nó = « cái/người… (đó) ».') },
          { t: 'table', head: [L('', ''), L('Masculine', 'Giống đực'), L('Feminine', 'Giống cái')], rows: [
            [L('Singular', 'Số ít'), 'celui', 'celle'],
            [L('Plural', 'Số nhiều'), 'ceux', 'celles']] },
          { t: 'p', text: L('celui replaces a noun already said, and it is never alone: it is followed by de, by a relative pronoun (qui, que, où, dont), or by -ci / -là. It takes the gender and number of the noun it replaces.', 'celui thay cho một danh từ đã nói, và không bao giờ đứng một mình: theo sau nó là de, một đại từ quan hệ (qui, que, où, dont), hoặc -ci / -là. Nó mang giống và số của danh từ mà nó thay thế.') },
          { t: 'table', head: [L('Followed by', 'Theo sau là'), L('Example', 'Ví dụ'), L('Meaning', 'Nghĩa')], rows: [
            ['de', 'Quel château ? Celui de Versailles.', L('the one of / in…', 'cái của / ở…')],
            ['qui', 'Les exposés ? Je préfère ceux qui sont courts.', L('the ones that…', 'những cái mà…')],
            ['que', 'Le jardin de Monet, c’est celui que je préfère.', L('the one (that) I…', 'cái mà tôi…')],
            ['où', 'Ma ville, c’est celle où je suis né.', L('the one where…', 'nơi mà…')],
            ['-ci / -là', 'Deux cartes postales : celle-ci ou celle-là ?', L('this one / that one', 'cái này / cái kia')]] },
          { t: 'p', text: L('Culture inside the grammar: in 1656 the philosopher Blaise Pascal ended one of his letters with a famous excuse: « Je n’ai fait celle-ci plus longue que parce que je n’ai pas eu le loisir de la faire plus courte. » — celle-ci = this letter. In other words: making it short takes more time than making it long. French teachers still quote him when they ask for a summary.', 'Văn hóa trong ngữ pháp: năm 1656, triết gia Blaise Pascal kết thúc một lá thư bằng lời xin lỗi nổi tiếng: « Je n’ai fait celle-ci plus longue que parce que je n’ai pas eu le loisir de la faire plus courte. » (Tôi viết lá này dài hơn chỉ vì tôi không có thời gian để viết nó ngắn hơn) — celle-ci = lá thư này. Nói cách khác: viết ngắn tốn thời gian hơn viết dài. Giáo viên Pháp vẫn trích câu này khi yêu cầu tóm tắt.') },
          { t: 'mistakes', rows: [
            ['Quel château ? Celui.', 'Quel château ? Celui de Versailles. / Celui-ci.', L('celui is never alone.', 'celui không bao giờ đứng một mình.')],
            ['La ville ? C’est celui où je suis né.', 'La ville ? C’est celle où je suis né.', L('la ville → celle (feminine).', 'la ville → celle (giống cái).')],
            ['Les plats ? Je préfère celles de ma grand-mère.', 'Les plats ? Je préfère ceux de ma grand-mère.', L('les plats (m. plural) → ceux.', 'les plats (giống đực số nhiều) → ceux.')]] },
        ]),
        mcq('w39d01-g-e1', 'grammar', 'demonstratives', L('Quel jardin ? … de Monet, à Giverny.', 'Khu vườn nào? … của Monet, ở Giverny.'), ['Celle', 'Celui', 'Ceux'], 1, L('le jardin (m. sing.) → celui.', 'le jardin (giống đực số ít) → celui.')),
        mcq('w39d01-g-e2', 'grammar', 'demonstratives', L('Les affiches (posters) ? Je préfère … qui ont une seule image.', 'Les affiches (áp phích)? Tôi thích … có một hình duy nhất.'), ['celles', 'ceux', 'celle'], 0, L('les affiches (f. plural) → celles.', 'les affiches (giống cái số nhiều) → celles.')),
        text('w39d01-g-e3', 'grammar', 'demonstratives', L('La Normandie ? Complete: « C’est celle ___ je préfère. » (one word)', 'La Normandie? Hoàn thành: « C’est celle ___ je préfère. » (một từ)'), ['que'], L('je préfère quoi ? → que (object).', 'je préfère cái gì? → que (bổ ngữ).'), { frame: 'C’est celle ___ je préfère.' }),
        mcq('w39d01-g-e4', 'grammar', 'demonstratives', L('Ma ville, c’est celle … je suis née.', 'Thành phố của tôi là nơi … tôi sinh ra.'), ['où', 'que', 'qui'], 0, L('A place where something happens → où.', 'Nơi một việc xảy ra → où.')),
        order('w39d01-g-e5', 'grammar', 'demonstratives', L('Put in order: “It’s the one of the Sun King.”', 'Sắp xếp: “Đó là cái của Vua Mặt Trời.”'),
          ['C’est', 'celui', 'du', 'Roi-Soleil'], L('celui + de (du = de + le).', 'celui + de (du = de + le).'), ['du', 'Roi-Soleil', 'C’est', 'celui']),
        mcq('w39d01-g-e6', 'grammar', 'demonstratives', L('Deux pots de confiture (m.) sur la table. “I’ll take this one.”', 'Deux pots de confiture (giống đực) trên bàn. “Tôi lấy hũ này.”'), ['Je prends celui-ci.', 'Je prends celui.', 'Je prends ceux-ci.'], 0, L('celui + -ci = this one.', 'celui + -ci = cái này.')),
        match('w39d01-g-e7', 'grammar', 'demonstratives', L('Which pronoun replaces each noun?', 'Đại từ nào thay cho mỗi danh từ?'),
          [['le château', L('celui', 'celui')], ['l’œuvre', L('celle', 'celle')], ['les exposés', L('ceux', 'ceux')], ['les images', L('celles', 'celles')]],
          L('Gender and number of the noun: œuvre and image are feminine.', 'Giống và số của danh từ: œuvre và image là giống cái.')),
        mcq('w39d01-g-e8', 'vocabulary', 'summary', L('« Cinq minutes, pas plus. … : il faut choisir l’essentiel. »', '« Năm phút, không hơn. … : phải chọn điều cốt yếu. »'), ['Pourtant', 'Autrement dit', 'Grâce à'], 1, L('autrement dit = in other words: the same idea, said differently.', 'autrement dit = nói cách khác: cùng ý, nói theo cách khác.'), { optionsVi: ['Tuy nhiên', 'Nói cách khác', 'Nhờ vào'] }),
      ],
    },
    {
      id: 'w39d01-listen', type: 'listening', skill: 'listening', minutes: { 45: 12, 60: 16 }, outcomes: ['o-celui', 'o-reformulate'],
      title: L('Listening: a new poster at the médiathèque', 'Nghe: một tấm áp phích mới ở thư viện'),
      steps: [
        { id: 'w39d01-l-d1', kind: 'dialogue', heading: L('« Cinq minutes pour un joyau »', '« Năm phút cho một viên ngọc »'), context: L('Monday 19 July, 17 h, at the médiathèque on the market square. Hugo, Mei, Yuki and Minh are reading a new poster by the door. The librarian comes over.', 'Thứ hai, ngày 19 tháng bảy, 17 giờ, tại thư viện ở quảng trường chợ. Hugo, Mei, Yuki và Minh đang đọc một tấm áp phích mới cạnh cửa. Cô thủ thư đi đến.'), lines: [
          { sp: 'Hugo', fr: '« Cinq minutes pour un joyau »… Qu’est-ce que c’est, cette affiche ?', en: '“Five minutes for a jewel”… What’s this poster?', vi: '« Năm phút cho một viên ngọc »… Tấm áp phích này là gì vậy?' },
          { sp: 'La bibliothécaire', fr: 'C’est notre programme d’août ! La médiathèque sera ouverte tout l’après-midi, et nous cherchons des habitants pour faire un petit exposé : cinq minutes, une image, un joyau de la France.', en: 'It’s our August programme! The médiathèque will be open all afternoon, and we’re looking for residents to give a short talk: five minutes, one picture, one jewel of France.', vi: 'Đó là chương trình tháng tám của chúng tôi! Thư viện sẽ mở cửa cả buổi chiều, và chúng tôi tìm cư dân để thuyết trình ngắn: năm phút, một hình ảnh, một viên ngọc của nước Pháp.' },
          { sp: 'Yuki', fr: 'Un joyau ? Comme une bague ?', en: 'A jewel? Like a ring?', vi: 'Một viên ngọc? Như chiếc nhẫn à?' },
          { sp: 'La bibliothécaire', fr: 'Ici, c’est une image. Les joyaux de la France, ce sont ses plus beaux lieux, ses plats, ses traditions. Autrement dit, son patrimoine.', en: 'Here it’s a figure of speech. The jewels of France are its most beautiful places, its dishes, its traditions. In other words, its heritage.', vi: 'Ở đây đó là cách nói hình ảnh. Những viên ngọc của nước Pháp là những nơi đẹp nhất, những món ăn, những truyền thống. Nói cách khác, di sản của nó.' },
          { sp: 'Mei', fr: 'Alors moi, je choisis un château : celui de Versailles !', en: 'Then I’ll choose a palace: the one at Versailles!', vi: 'Vậy mình chọn một lâu đài: lâu đài Versailles!' },
          { sp: 'Minh', fr: 'Il y a beaucoup de châteaux en France. Pourquoi celui-là ?', en: 'There are lots of castles in France. Why that one?', vi: 'Nước Pháp có rất nhiều lâu đài. Sao lại chọn cái đó?' },
          { sp: 'Mei', fr: 'Parce que c’est celui du Roi-Soleil, Louis XIV. Et sa galerie des Glaces est un chef-d’œuvre.', en: 'Because it’s the Sun King’s, Louis XIV’s. And its Hall of Mirrors is a masterpiece.', vi: 'Vì đó là lâu đài của Vua Mặt Trời, Louis XIV. Và Phòng Gương của nó là một kiệt tác.' },
          { sp: 'Yuki', fr: 'Moi, je pense au jardin de Monet, à Giverny. C’est celui que je préfère : il y a un pont japonais !', en: 'I’m thinking of Monet’s garden at Giverny. It’s the one I like best: there’s a Japanese bridge!', vi: 'Mình thì nghĩ đến khu vườn của Monet ở Giverny. Đó là khu vườn mình thích nhất: có một cây cầu kiểu Nhật!' },
          { sp: 'Minh', fr: 'Et moi, le Mont-Saint-Michel. Mais j’ai peur du vide… Je vais le présenter d’en bas !', en: 'And me, the Mont-Saint-Michel. But I’m afraid of heights… I’ll present it from the bottom!', vi: 'Còn mình, Mont-Saint-Michel. Nhưng mình sợ độ cao… Mình sẽ giới thiệu nó từ dưới chân!' },
          { sp: 'Hugo', fr: 'Il y a des règles, madame ?', en: 'Are there rules, madam?', vi: 'Có quy định gì không ạ?' },
          { sp: 'La bibliothécaire', fr: 'Trois. Cinq minutes, pas plus. Une seule image. Et avant vendredi soir, envoyez-moi un résumé de cinq lignes pour le programme.', en: 'Three. Five minutes, no more. One picture only. And before Friday evening, send me a five-line summary for the programme.', vi: 'Ba. Năm phút, không hơn. Chỉ một hình ảnh. Và trước tối thứ sáu, hãy gửi cho tôi một bản tóm tắt năm dòng cho chương trình.' },
          { sp: 'Yuki', fr: 'Cinq lignes pour tout Monet ? C’est difficile !', en: 'Five lines for the whole of Monet? That’s hard!', vi: 'Năm dòng cho cả Monet? Khó quá!' },
          { sp: 'La bibliothécaire', fr: 'Pascal l’a écrit dans une de ses lettres : faire court, ça prend plus de temps que faire long !', en: 'Pascal wrote it in one of his letters: making it short takes more time than making it long!', vi: 'Pascal đã viết điều đó trong một lá thư: viết ngắn tốn nhiều thời gian hơn viết dài!' },
          { sp: 'Bastien (message, 21 h)', fr: 'Hugo m’a parlé de l’affiche. Je m’inscris aussi ! Mon joyau : le gratin dauphinois. Celui de ma grand-mère, bien sûr.', en: 'Hugo told me about the poster. I’m signing up too! My jewel: gratin dauphinois. My grandmother’s, of course.', vi: 'Hugo kể cho mình về tấm áp phích rồi. Mình cũng đăng ký! Viên ngọc của mình: món gratin dauphinois. Món của bà mình, tất nhiên.' }],
          glossary: [['une affiche', L('a poster', 'tấm áp phích')], ['une bague', L('a ring (jewellery)', 'chiếc nhẫn')], ['une image', L('a picture; also a figure of speech', 'hình ảnh; cũng là cách nói hình ảnh')], ['le Roi-Soleil', L('the Sun King: Louis XIV (king 1643–1715)', 'Vua Mặt Trời: Louis XIV (trị vì 1643–1715)')], ['la galerie des Glaces', L('the Hall of Mirrors at Versailles', 'Phòng Gương ở Versailles')], ['avoir peur du vide', L('to be afraid of heights', 'sợ độ cao')], ['d’en bas', L('from below', 'từ bên dưới')], ['le gratin dauphinois', L('a baked dish of sliced potatoes and cream from the Dauphiné, the region of Grenoble', 'món khoai tây thái lát nướng với kem sữa của vùng Dauphiné, quanh Grenoble')]] },
        mcq('w39d01-l-q1', 'listening', 'presentations', L('What is the médiathèque looking for?', 'Thư viện đang tìm gì?'), ['Residents to give five-minute talks in August', 'Volunteers to clean the square', 'New books about castles'], 0, L('des habitants pour faire un petit exposé : cinq minutes, une image, un joyau.', 'cư dân để thuyết trình ngắn: năm phút, một hình ảnh, một viên ngọc.'), { optionsVi: ['Cư dân thuyết trình năm phút vào tháng tám', 'Tình nguyện viên dọn quảng trường', 'Sách mới về lâu đài'] }),
        mcq('w39d01-l-q2', 'listening', 'culture', L('What are « les joyaux de la France », according to the librarian?', 'Theo cô thủ thư, « những viên ngọc của nước Pháp » là gì?'), ['Its most beautiful places, dishes and traditions', 'Rings and necklaces', 'Only its castles'], 0, L('ses plus beaux lieux, ses plats, ses traditions — autrement dit, son patrimoine.', 'những nơi đẹp nhất, món ăn, truyền thống — nói cách khác, di sản.'), { optionsVi: ['Những nơi đẹp nhất, món ăn và truyền thống', 'Nhẫn và vòng cổ', 'Chỉ có lâu đài'] }),
        mcq('w39d01-l-q3', 'listening', 'culture', L('Why does Mei choose Versailles?', 'Vì sao Mei chọn Versailles?'), ['It is near Lyon', 'It is the Sun King’s palace, with the Hall of Mirrors', 'It is free'], 1, L('celui du Roi-Soleil, Louis XIV… la galerie des Glaces est un chef-d’œuvre.', 'lâu đài của Vua Mặt Trời, Louis XIV… Phòng Gương là một kiệt tác.'), { optionsVi: ['Nó gần Lyon', 'Đó là cung điện của Vua Mặt Trời, có Phòng Gương', 'Nó miễn phí'] }),
        mcq('w39d01-l-q4', 'listening', 'culture', L('What does Yuki like in Monet’s garden?', 'Yuki thích gì ở khu vườn của Monet?'), ['The roses', 'The café', 'The Japanese bridge'], 2, L('il y a un pont japonais !', 'có một cây cầu kiểu Nhật!'), { optionsVi: ['Những bông hồng', 'Quán cà phê', 'Cây cầu kiểu Nhật'] }),
        mcq('w39d01-l-q5', 'listening', 'presentations', L('Which is NOT one of the three rules?', 'Điều nào KHÔNG thuộc ba quy định?'), ['Five minutes, no more', 'Read your notes aloud', 'A five-line summary before Friday evening'], 1, L('The rules: five minutes, one picture, a five-line summary.', 'Các quy định: năm phút, một hình ảnh, một bản tóm tắt năm dòng.'), { optionsVi: ['Năm phút, không hơn', 'Đọc to ghi chú của mình', 'Một bản tóm tắt năm dòng trước tối thứ sáu'] }),
        mcq('w39d01-l-q6', 'listening', 'culture', L('What does Bastien choose, and why « celui de ma grand-mère »?', 'Bastien chọn gì, và vì sao « celui de ma grand-mère »?'), ['A castle in Grenoble', 'Gratin dauphinois — his grandmother’s version', 'A painting'], 1, L('celui = le gratin: his grandmother’s gratin.', 'celui = le gratin: món gratin của bà anh ấy.'), { optionsVi: ['Một lâu đài ở Grenoble', 'Món gratin dauphinois — phiên bản của bà anh', 'Một bức tranh'] }),
        dictation('w39d01-l-dict1', 'C’est celui que je préfère.', L('celui [sə.lɥi] — the e is often dropped in speech: [slɥi].', 'celui [sə.lɥi] — âm e thường bị nuốt khi nói: [slɥi].')),
      ],
    },
    {
      id: 'w39d01-produce', type: 'production', skill: 'writing', minutes: { 45: 7, 60: 9 }, outcomes: ['o-celui', 'o-reformulate'],
      title: L('Writing and speaking: your jewel', 'Viết và nói: viên ngọc của bạn'),
      steps: [
        { id: 'w39d01-w1', kind: 'write', skill: 'writing',
          prompt: L('Choose your « joyau » — a place, a dish or a tradition of France (or of your country). In three or four sentences, say which one and why, using celui / celle at least once and autrement dit or c’est-à-dire once.', 'Chọn « viên ngọc » của bạn — một nơi, một món ăn hoặc một truyền thống của Pháp (hoặc của nước bạn). Trong ba hoặc bốn câu, nói đó là gì và vì sao, dùng celui / celle ít nhất một lần và autrement dit hoặc c’est-à-dire một lần.'),
          model: 'Mon joyau, c’est un fromage, le comté : celui du Jura, ma région préférée. On le fait avec du lait de montagne. Autrement dit, chaque morceau raconte un paysage. Parmi tous les fromages français, c’est celui que je préfère.',
          hints: [{ re: "(?<![a-zà-ÿœ])(celui|celle|ceux|celles)(?![a-zà-ÿœ])", label: L('A demonstrative pronoun.', 'Một đại từ chỉ định.'), miss: L('Use celui / celle (+ de, qui, que, où).', 'Dùng celui / celle (+ de, qui, que, où).') },
            { re: "(?<![a-zà-ÿœ])(autrement dit|c[’']est-à-dire)(?![a-zà-ÿœ])", label: L('A rephrasing.', 'Một cách diễn đạt lại.'), miss: L('Rephrase once with autrement dit or c’est-à-dire.', 'Diễn đạt lại một lần với autrement dit hoặc c’est-à-dire.') }],
          checklist: [L('celui / celle agrees with the noun it replaces.', 'celui / celle hợp giống, số với danh từ được thay.'), L('celui is never alone: + de, qui, que, où or -ci / -là.', 'celui không đứng một mình: + de, qui, que, où hoặc -ci / -là.')] },
        { id: 'w39d01-s1', kind: 'speak', skill: 'speaking', optional45: true,
          prompt: L('A friend shows you two postcards and asks which one you prefer. Answer with celle-ci / celle-là and give a reason.', 'Một người bạn cho bạn xem hai tấm bưu thiếp và hỏi bạn thích tấm nào. Trả lời với celle-ci / celle-là và nêu lý do.'),
          question: 'Pour ma grand-mère, je prends quelle carte postale ? Celle de Paris ou celle de Lyon ?', reference: 'Je préfère celle-ci, celle de Lyon : on voit la basilique de Fourvière au-dessus de la ville. Celle de Paris, tout le monde l’envoie !' },
      ],
    },
    {
      id: 'w39d01-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 5, 60: 8 }, outcomes: ['o-celui'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        mcq('w39d01-c1', 'grammar', 'demonstratives', L('Les plats de ma grand-mère sont meilleurs que … du restaurant.', 'Các món của bà tôi ngon hơn … của nhà hàng.'), ['celles', 'ceux', 'celui'], 1, L('les plats (m. plural) → ceux.', 'les plats (giống đực số nhiều) → ceux.')),
        text('w39d01-c2', 'vocabulary', 'culture', L('Complete: un chef-d’œuvre → des ___ (plural)', 'Hoàn thành: un chef-d’œuvre → des ___ (số nhiều)'), ['chefs-d’œuvre'], L('Only chef takes the s: des chefs-d’œuvre.', 'Chỉ chef thêm s: des chefs-d’œuvre.'), { frame: 'des ___' }),
        mcq('w39d01-c3', 'grammar', 'solutions', L('Review from week 38: Pourquoi ne pas … un exposé ?', 'Ôn tuần 38: Sao không … một bài thuyết trình?'), ['faire', 'fais', 'fasse'], 0, L('pourquoi ne pas + infinitive.', 'pourquoi ne pas + nguyên thể.')),
        mcq('w39d01-c4', 'grammar', 'demonstratives', L('Deux exposés : … de Mei parle de Versailles, … de Yuki parle de Giverny.', 'Hai bài thuyết trình: … của Mei nói về Versailles, … của Yuki nói về Giverny.'), ['celle / celle', 'celui / celui', 'ceux / ceux'], 1, L('l’exposé (m. sing.) → celui de Mei, celui de Yuki.', 'l’exposé (giống đực số ít) → celui de Mei, celui de Yuki.')),
      ],
    },
  ],
};

day.provenance.created = '2026-12-01';

day.provenance.created = '2026-12-01';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-12-01', by: 'Claude (AI acting as French teacher) + automated QA', notes: "celui / celle / ceux / celles (+ de, qui, que, où, -ci / -là) and autrement dit, through the médiathèque poster « Cinq minutes pour un joyau » (Monday 19 July). Culture: patrimoine, Versailles and the Roi-Soleil, Giverny's Japanese bridge, Pascal's 1656 « celle-ci plus longue » letter, comté, Fourvière. Review (incl. an independent second AI reader): an invented distractor (ce-ci) replaced by ceux-ci and the noun given in French; qu’ removed from a key where only que fits; affiche glossed where first used; visiteurs replaced (untaught); an œuvre example whose Vietnamese read « the flowers are a work » replaced; a celui item that contradicted the talks' timings neutralised; the comté model clarified; châteaus (invented plural) removed after QA." };

module.exports = day;
