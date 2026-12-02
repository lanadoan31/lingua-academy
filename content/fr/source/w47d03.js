// Week 47 · Day 3 — Reading: how advertising persuades — the imperative and the direct address (vous / tu), the superlative, the short nominal slogan, the play on words and sounds; persuading versus manipulating. Texts: the médiathèque's exhibition panel on French posters (Bibendum by O'Galop, 1898, « Nunc est bibendum »; Cassandre's « Dubo… Dubon… Dubonnet », 1932); a Petit Journal article on the loi Évin (10 January 1991) limiting tobacco and alcohol advertising; the new poster of Karim's café. Story: Wednesday 15 September, evening class. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-publicite', fr: 'publicité', pos: 'noun', gender: 'f', article: 'la', plural: 'publicités', ipa: 'py.bli.si.te', en: 'advertising, an advertisement', vi: 'quảng cáo',
    ex: { fr: 'Cette publicité est très drôle.', en: 'This advert is very funny.', vi: 'Quảng cáo này rất buồn cười.' }, note: L('Familiar: la pub.', 'Thân mật: la pub.') },
  { id: 'v-affiche', fr: 'affiche', pos: 'noun', gender: 'f', article: 'l’', plural: 'affiches', ipa: 'a.fiʃ', en: 'poster', vi: 'áp phích',
    ex: { fr: 'L’affiche de Cassandre est célèbre.', en: 'Cassandre’s poster is famous.', vi: 'Tấm áp phích của Cassandre rất nổi tiếng.' }, note: null },
  { id: 'v-slogan', fr: 'slogan', pos: 'noun', gender: 'm', article: 'le', plural: 'slogans', ipa: 'slɔ.ɡɑ̃', en: 'slogan', vi: 'khẩu hiệu',
    ex: { fr: 'Un bon slogan est court.', en: 'A good slogan is short.', vi: 'Một khẩu hiệu hay thì ngắn gọn.' }, note: null },
  { id: 'v-marque', fr: 'marque', pos: 'noun', gender: 'f', article: 'la', plural: 'marques', ipa: 'maʁk', en: 'brand', vi: 'thương hiệu',
    ex: { fr: 'Le Bibendum représente une marque de pneus.', en: 'Bibendum represents a brand of tyres.', vi: 'Bibendum đại diện cho một thương hiệu lốp xe.' }, note: null },
  { id: 'v-seduire', fr: 'séduire', pos: 'verb', ipa: 'se.dɥiʁ', en: 'to attract, to win over', vi: 'quyến rũ, thu hút',
    ex: { fr: 'La publicité cherche à séduire le client.', en: 'Advertising tries to win the customer over.', vi: 'Quảng cáo tìm cách thu hút khách hàng.' }, note: L('Like conduire: il séduit, séduit (past participle).', 'Chia như conduire: il séduit, séduit (phân từ quá khứ).') },
  { id: 'v-interdire', fr: 'interdire', pos: 'verb', ipa: 'ɛ̃.tɛʁ.diʁ', en: 'to forbid, to ban', vi: 'cấm',
    ex: { fr: 'La loi interdit la publicité pour le tabac.', en: 'The law bans tobacco advertising.', vi: 'Luật cấm quảng cáo thuốc lá.' }, note: L('vous interdisez (not « interdites »). Past participle: interdit.', 'vous interdisez (không phải « interdites »). Phân từ quá khứ: interdit.') },
];

const day = {
  ...meta(47, 3, 'b2', L('Persuade or manipulate? — reading advertising', 'Thuyết phục hay thao túng? — đọc quảng cáo')),
  prerequisites: ['fr-b2-w47-d02'],
  outcomes: [
    { id: 'o-pub', ...L('Recognise the techniques of advertising: imperative, direct address, superlative, slogan, wordplay.', 'Nhận ra các kỹ thuật của quảng cáo: mệnh lệnh, xưng hô trực tiếp, so sánh nhất, khẩu hiệu, chơi chữ.') },
    { id: 'o-lire-pub', ...L('Read texts about advertising and say whether they persuade or manipulate.', 'Đọc các văn bản về quảng cáo và nói chúng thuyết phục hay thao túng.') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w47d03-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 5, 60: 7 }, outcomes: ['o-pub'],
      title: L('New words: advertising', 'Từ mới: quảng cáo'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w47d03-v-match', 'vocabulary', 'media', L('Match each word with its meaning.', 'Nối mỗi từ với nghĩa của nó.'),
          [['la publicité', L('advertising', 'quảng cáo')], ['l’affiche', L('poster', 'áp phích')], ['le slogan', L('slogan', 'khẩu hiệu')], ['la marque', L('brand', 'thương hiệu')], ['séduire', L('to win over', 'thu hút')], ['interdire', L('to ban', 'cấm')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
      ],
    },
    {
      id: 'w47d03-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 8, 60: 10 }, outcomes: ['o-pub'],
      title: L('The grammar of a poster', 'Ngữ pháp của một tấm áp phích'),
      grammarTopic: { id: 'g-langage-pub', level: 'b2', title: L('The language of advertising: imperative, direct address (vous / tu), superlative, nominal slogan, wordplay', 'Ngôn ngữ quảng cáo: mệnh lệnh, xưng hô trực tiếp (vous / tu), so sánh nhất, khẩu hiệu danh từ, chơi chữ') },
      steps: [
        info('w47d03-g-i1', L('Five techniques', 'Năm kỹ thuật'), [
          { t: 'table', head: [L('Technique', 'Kỹ thuật'), L('Example', 'Ví dụ')], rows: [
            [L('the imperative', 'mệnh lệnh'), 'Venez comme vous êtes.'],
            [L('the direct address: vous (respect) or tu (friendship, youth)', 'xưng hô trực tiếp: vous (tôn trọng) hoặc tu (thân thiết, trẻ trung)'), 'Et toi, tu attends quoi ?'],
            [L('the superlative', 'so sánh nhất'), 'Le meilleur café de la Croix-Rousse.'],
            [L('the nominal slogan (no verb)', 'khẩu hiệu danh từ (không có động từ)'), 'Lyon, ville des Lumières.'],
            [L('the play on words or sounds', 'chơi chữ hoặc chơi âm'), 'Dubo… Dubon… Dubonnet'] ] },
          { t: 'p', text: L('Persuading gives reasons; manipulating plays on fear, guilt or a false promise. « Le café le moins cher du quartier » can be checked; « Sans ce produit, vous serez seul » plays on fear.', 'Thuyết phục là đưa ra lý lẽ; thao túng là đánh vào nỗi sợ, cảm giác tội lỗi hay một lời hứa sai sự thật. « Le café le moins cher du quartier » (cà phê rẻ nhất khu phố) thì kiểm chứng được; « Sans ce produit, vous serez seul » (không có sản phẩm này, bạn sẽ cô đơn) thì đánh vào nỗi sợ.') },
        ]),
        mcq('w47d03-g-e1', 'grammar', 'media', L('« Le meilleur croissant de Lyon. » — which technique?', '« Le meilleur croissant de Lyon. » — kỹ thuật nào?'), ['the imperative', 'the superlative', 'a rhetorical question'], 1, L('le meilleur… de = superlative.', 'le meilleur… de = so sánh nhất.'), { optionsVi: ['mệnh lệnh', 'so sánh nhất', 'câu hỏi tu từ'] }),
        mcq('w47d03-g-e2', 'grammar', 'media', L('An ad for teenagers will probably use…', 'Một quảng cáo cho thanh thiếu niên có lẽ sẽ dùng…'), ['on', 'vous', 'tu'], 2, L('tu = closeness, youth.', 'tu = gần gũi, trẻ trung.')),
        mcq('w47d03-g-e3', 'grammar', 'media', L('« Sans notre crème, vos amis vous trouveront vieux. » This ad…', '« Sans notre crème, vos amis vous trouveront vieux. » Quảng cáo này…'), ['gives a reason that can be checked', 'plays on fear: it manipulates', 'is neutral'], 1, L('A threat, not a reason.', 'Một lời đe doạ, không phải lý lẽ.'), { optionsVi: ['đưa ra lý lẽ kiểm chứng được', 'đánh vào nỗi sợ: nó thao túng', 'trung tính'] }),
        text('w47d03-g-e4', 'grammar', 'imperative', L('Imperative (vous) of venir: « ___ goûter notre tarte aux pralines ! »', 'Mệnh lệnh (vous) của venir: « ___ goûter notre tarte aux pralines ! »'), ['Venez', 'venez'], L('venir → venez.', 'venir → venez.'), { frame: '___ goûter notre tarte aux pralines !' }),
      ],
    },
    {
      id: 'w47d03-read', type: 'reading', skill: 'reading', minutes: { 45: 20, 60: 27 }, outcomes: ['o-lire-pub'],
      title: L('Reading: posters, a law and a café', 'Đọc: áp phích, một đạo luật và một quán cà phê'),
      steps: [
        { id: 'w47d03-r-text1', kind: 'reading', heading: L('The médiathèque’s exhibition — « Un siècle d’affiches »', 'Triển lãm của thư viện — « Một thế kỷ áp phích »'), words: 72, origin: 'original',
          intro: L('Wednesday 15 September. Before class, Linh and Yuki visit the small exhibition in the médiathèque’s hall.', 'Thứ tư, ngày 15 tháng chín. Trước giờ học, Linh và Yuki xem triển lãm nhỏ ở sảnh thư viện.'),
          paras: [
            'En 1898, le dessinateur O’Galop crée le Bibendum, un {{bonhomme|a-bonhomme}} fait de {{pneus|a-pneus}}. Sur l’affiche, il lève une coupe pleine de {{clous|a-clous}} et de morceaux de verre : « Nunc est bibendum », « c’est maintenant qu’il faut boire », en latin. Le message : ce pneu boit l’obstacle !',
            'En 1932, Cassandre joue avec le nom d’un apéritif : « Dubo… Dubon… Dubonnet ». Trois mots qui grandissent, comme l’homme dessiné qui se remplit de couleur.'],
          annotations: {
            'a-bonhomme': { fr: 'un bonhomme', en: 'a little man, a figure', vi: 'một hình nhân', note: null },
            'a-pneus': { fr: 'un pneu', en: 'a tyre', vi: 'lốp xe', note: null },
            'a-clous': { fr: 'un clou', en: 'a nail', vi: 'cái đinh', note: null } } },
        mcq('w47d03-r-q1', 'reading', 'culture', L('What does Bibendum’s glass contain on the 1898 poster?', 'Trên áp phích năm 1898, cốc của Bibendum chứa gì?'), ['Water', 'Wine', 'Nails and broken glass'], 2, L('The tyre « drinks » the obstacles.', 'Chiếc lốp « uống » các chướng ngại.'), { optionsVi: ['Nước', 'Rượu vang', 'Đinh và mảnh kính vỡ'] }),
        mcq('w47d03-r-q2', 'reading', 'media', L('« Dubo… Dubon… Dubonnet » uses…', '« Dubo… Dubon… Dubonnet » dùng…'), ['the imperative', 'a play on sounds that grows, in three steps', 'a superlative'], 1, L('dubo (du beau), dubon (du bon), Dubonnet: a rhythm in three (Tuesday).', 'dubo (du beau: cái đẹp), dubon (du bon: cái ngon), Dubonnet: nhịp ba (thứ Ba).'), { optionsVi: ['mệnh lệnh', 'chơi âm lớn dần, theo ba bước', 'so sánh nhất'] }),
        { id: 'w47d03-r-text2', kind: 'reading', heading: L('Le Petit Journal de la Croix-Rousse — « La loi Évin, trente-six ans après »', 'Le Petit Journal — « Luật Évin, ba mươi sáu năm sau »'), words: 65, origin: 'original',
          intro: L('An article from the neighbourhood paper.', 'Một bài báo của tờ báo khu phố.'),
          paras: [
            'Le 10 janvier 1991, la loi Évin limite fortement la publicité pour l’alcool et interdit presque toute publicité pour le tabac. Son objectif : protéger la santé, surtout celle des jeunes.',
            'Ses défenseurs affirment qu’une publicité ne vend pas seulement un produit, mais un rêve. Ses adversaires, eux, estiment que les adultes sont capables de choisir seuls. Le débat continue, mais la loi est toujours là.'],
          annotations: {} },
        mcq('w47d03-r-q3', 'reading', 'culture', L('What does the loi Évin (1991) do?', 'Luật Évin (1991) làm gì?'), ['It creates a prize for posters', 'It bans all advertising', 'It strongly limits alcohol advertising and bans almost all tobacco advertising'], 2, L('To protect health, especially young people’s.', 'Để bảo vệ sức khỏe, nhất là của giới trẻ.'), { optionsVi: ['Lập một giải thưởng cho áp phích', 'Cấm mọi quảng cáo', 'Hạn chế mạnh quảng cáo rượu và cấm gần như mọi quảng cáo thuốc lá'] }),
        mcq('w47d03-r-q4', 'reading', 'critical-reading', L('« Ses défenseurs affirment… Ses adversaires, eux, estiment… » This paragraph…', '« Ses défenseurs affirment… Ses adversaires, eux, estiment… » Đoạn này…'), ['defends only the law', 'presents both sides without taking a position', 'makes fun of the law'], 1, L('Two views, no « je ».', 'Hai quan điểm, không có « je ».'), { optionsVi: ['chỉ bảo vệ đạo luật', 'trình bày cả hai phía, không nêu lập trường', 'chế giễu đạo luật'] }),
        { id: 'w47d03-r-text3', kind: 'reading', heading: L('The new poster at Karim’s café', 'Tấm áp phích mới ở quán cà phê của Karim'), words: 32, origin: 'original',
          intro: L('Karim’s boss has put up a poster in the window. Karim sends a photo to the group.', 'Ông chủ của Karim dán một tấm áp phích lên cửa kính. Karim gửi ảnh cho cả nhóm.'),
          paras: [
            'Le Café de la Place — le meilleur café de la Croix-Rousse !',
            'Venez comme vous êtes. Restez aussi longtemps que vous voulez.',
            'Un café acheté = un débat offert.',
            'Et vous, vous prenez quoi ?'],
          annotations: {} },
        mcq('w47d03-r-q5', 'reading', 'media', L('Find the superlative.', 'Hãy tìm cách so sánh nhất.'), ['le meilleur café de la Croix-Rousse', 'Venez comme vous êtes', 'Et vous, vous prenez quoi ?'], 0, L('le meilleur… de.', 'le meilleur… de.')),
        mcq('w47d03-r-q6', 'reading', 'media', L('« Un café acheté = un débat offert. » — what does it refer to?', '« Un café acheté = un débat offert. » — nó nói đến điều gì?'), ['The café philo and the rule that everyone has a drink', 'A free coffee for everyone', 'A football match'], 0, L('A wink at the café philo (week 41: everyone orders a drink).', 'Một cái nháy mắt về cà phê triết học (tuần 41: ai cũng gọi đồ uống).'), { optionsVi: ['Cà phê triết học và quy định ai cũng gọi đồ uống', 'Cà phê miễn phí cho mọi người', 'Một trận bóng đá'] }),
        mcq('w47d03-r-q7', 'reading', 'critical-reading', L('Does the poster persuade or manipulate?', 'Tấm áp phích thuyết phục hay thao túng?'), ['It persuades, with humour: no fear, no false promise', 'It manipulates with fear', 'It gives no message'], 0, L('« le meilleur » is an opinion, but nothing plays on fear.', '« le meilleur » là một ý kiến, nhưng không có gì đánh vào nỗi sợ.'), { optionsVi: ['Nó thuyết phục, một cách hài hước: không gây sợ hãi, không hứa hẹn sai', 'Nó thao túng bằng nỗi sợ', 'Nó không truyền tải thông điệp nào'] }),
      ],
    },
    {
      id: 'w47d03-produce', type: 'production', skill: 'writing', minutes: { 45: 7, 60: 9 }, outcomes: ['o-pub'],
      title: L('Writing: a poster for the market square', 'Viết: một tấm áp phích cho quảng trường chợ'),
      steps: [
        { id: 'w47d03-w1', kind: 'write', skill: 'writing',
          prompt: L('Write a short poster (30–50 words) asking neighbours to vote for the fountain and benches on Friday. Use an imperative, a direct address, a nominal slogan and a rhetorical question. Persuade — do not manipulate.', 'Viết một tấm áp phích ngắn (30–50 từ) kêu gọi hàng xóm bỏ phiếu cho đài nước và ghế băng vào thứ sáu. Dùng một câu mệnh lệnh, một cách xưng hô trực tiếp, một khẩu hiệu danh từ và một câu hỏi tu từ. Thuyết phục — đừng thao túng.'),
          model: 'De l’ombre, de l’eau, des bancs : la place pour tous !\n\nVendredi 17 septembre, 19 h, à la médiathèque, venez voter pour la fontaine et les bancs.\n\nVous avez chaud au marché en juillet ? Vos enfants ont soif ? Alors, venez nombreux !',
          hints: [{ re: "(?<![a-zà-ÿœ])(venez|votez|rejoignez|participez|soutenez|viens|vote)(?![a-zà-ÿœ])", label: L('An imperative.', 'Một câu mệnh lệnh.'), miss: L('Add an imperative: venez, votez…', 'Thêm một câu mệnh lệnh: venez, votez…') },
            { re: "\\?", label: L('A question.', 'Một câu hỏi.'), miss: L('Add a rhetorical question.', 'Thêm một câu hỏi tu từ.') },
            { re: "(?<![a-zà-ÿœ])(vous|vos|votre|tu|ton|tes)(?![a-zà-ÿœ])", label: L('Direct address.', 'Xưng hô trực tiếp.'), miss: L('Speak to the reader: vous / tu.', 'Nói trực tiếp với người đọc: vous / tu.') }],
          checklist: [L('A short slogan without a verb.', 'Một khẩu hiệu ngắn không có động từ.'), L('No fear, no false promise.', 'Không gây sợ hãi, không hứa hẹn sai.'), L('30–50 words.', '30–50 từ.')] },
      ],
    },
    {
      id: 'w47d03-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 5, 60: 7 }, outcomes: ['o-pub', 'o-lire-pub'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        mcq('w47d03-c1', 'vocabulary', 'media', L('« La loi … la publicité pour le tabac. »', '« La loi … la publicité pour le tabac. »'), ['interdit', 'séduit', 'affiche'], 0, L('interdire = to ban.', 'interdire = cấm.')),
        mcq('w47d03-c2', 'grammar', 'media', L('« Lyon, ville des Lumières. » is…', '« Lyon, ville des Lumières. » là…'), ['a nominal slogan', 'an imperative', 'a question'], 0, L('No verb.', 'Không có động từ.'), { optionsVi: ['một khẩu hiệu danh từ', 'một câu mệnh lệnh', 'một câu hỏi'] }),
        mcq('w47d03-c3', 'vocabulary', 'culture', L('Who created Bibendum in 1898?', 'Ai tạo ra Bibendum năm 1898?'), ['O’Galop', 'Cassandre', 'Zola'], 0, L('The illustrator O’Galop.', 'Họa sĩ minh họa O’Galop.')),
        mcq('w47d03-c4', 'grammar', 'argument', L('Review (Tuesday): « C’est bon, c’est très bon, c’est divin ! » is…', 'Ôn (thứ Ba): « C’est bon, c’est très bon, c’est divin ! » là…'), ['a gradation in three', 'a rhetorical question', 'a nominal slogan'], 0, L('Three steps that grow stronger.', 'Ba bước mạnh dần lên.'), { optionsVi: ['phép tăng tiến theo nhịp ba', 'câu hỏi tu từ', 'khẩu hiệu danh từ'] }),
      ],
    },
  ],
};

day.provenance.created = '2026-12-02';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-12-02', by: 'Claude (AI acting as French teacher) + automated QA', notes: "The language of advertising: imperative, direct address, superlative, nominal slogan, wordplay; persuading versus manipulating. Texts: the médiathèque's exhibition (O'Galop's Bibendum, 1898, « Nunc est bibendum »; Cassandre's « Dubo… Dubon… Dubonnet », 1932), the Petit Journal on the loi Évin (1991), the new poster of Karim's café (« Le Café de la Place »). Review: declared reading lengths were inflated → recounted; « un verre plein de… verre » → une coupe; « Restez autant que » → aussi longtemps que; « Lyon, ville de lumière » (Paris's nickname) → ville des Lumières; a « gradation » that did not grow → bon, très bon, divin; « a synthesis » for a two-sided paragraph corrected; French examples kept in French in the Vietnamese note." };

module.exports = day;
