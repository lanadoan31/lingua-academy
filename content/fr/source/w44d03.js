// Week 44 · Day 3 — Reading: participial structures of written French — the participe présent without en (les visiteurs souhaitant…, = qui souhaitent), the participe passé at the head of a sentence (Construite au XIIIe siècle, la Merveille…), ayant / étant + participle (Ayant terminé son exposé, Minh…); telling them from the gérondif. Texts: the Petit Journal on Minh's talk, a guidebook page on the omelette of La Mère Poulard and Breton salted-butter caramel, Mme Dubois's « Des nouvelles de Bretagne n° 6 ». AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-omelette', fr: 'omelette', pos: 'noun', gender: 'f', article: 'l’', plural: 'omelettes', ipa: 'ɔm.lɛt', en: 'omelette', vi: 'trứng tráng',
    ex: { fr: 'L’omelette de la Mère Poulard est très légère.', en: 'La Mère Poulard’s omelette is very light.', vi: 'Món trứng tráng của Mère Poulard rất xốp nhẹ.' }, note: null },
  { id: 'v-auberge', fr: 'auberge', pos: 'noun', gender: 'f', article: 'l’', plural: 'auberges', ipa: 'o.bɛʁʒ', en: 'inn', vi: 'quán trọ',
    ex: { fr: 'Les pèlerins dormaient dans une auberge au pied du Mont.', en: 'The pilgrims slept in an inn at the foot of the Mont.', vi: 'Những người hành hương ngủ trong một quán trọ dưới chân núi Mont.' }, note: L('une auberge de jeunesse = a youth hostel.', 'une auberge de jeunesse = nhà nghỉ thanh niên.') },
  { id: 'v-cuivre', fr: 'cuivre', pos: 'noun', gender: 'm', article: 'le', plural: 'cuivres', ipa: 'kɥivʁ', en: 'copper', vi: 'đồng (kim loại)',
    ex: { fr: 'On bat les œufs dans un bol en cuivre.', en: 'The eggs are beaten in a copper bowl.', vi: 'Người ta đánh trứng trong một cái bát bằng đồng.' }, note: null },
  { id: 'v-beurre-sale', fr: 'beurre salé', pos: 'noun', gender: 'm', article: 'le', plural: 'beurres salés', ipa: 'bœʁ sa.le', en: 'salted butter', vi: 'bơ mặn',
    ex: { fr: 'En Bretagne, le beurre est souvent salé.', en: 'In Brittany, butter is often salted.', vi: 'Ở Bretagne, bơ thường là bơ mặn.' }, note: L('le caramel au beurre salé: a Breton speciality.', 'le caramel au beurre salé (caramel bơ mặn): đặc sản Bretagne.') },
  { id: 'v-participe-ayant', fr: 'ayant / étant + participe', pos: 'expression', ipa: 'ɛ.jɑ̃ · e.tɑ̃', en: 'having done / having gone (written style)', vi: 'sau khi đã… (văn viết)',
    ex: { fr: 'Ayant fini son exposé, Minh a souri.', en: 'Having finished his talk, Minh smiled.', vi: 'Sau khi trình bày xong, Minh mỉm cười.' }, note: L('ayant = present participle of avoir; étant = of être.', 'ayant = phân từ hiện tại của avoir; étant = của être.') },
  { id: 'v-souhaitant', fr: 'souhaiter (souhaitant)', pos: 'verb', ipa: 'swɛ.te', en: 'to wish (wishing)', vi: 'mong muốn (đang mong muốn)',
    ex: { fr: 'Les visiteurs souhaitant traverser la baie doivent prendre un guide.', en: 'Visitors wishing to cross the bay must take a guide.', vi: 'Du khách muốn băng qua vịnh phải đi cùng hướng dẫn viên.' }, note: L('You know souhaiter (week 21); souhaitant is its participe présent. un visiteur = a visitor.', 'Bạn đã biết souhaiter (tuần 21); souhaitant là phân từ hiện tại của nó. un visiteur = du khách.') },
];

const day = {
  ...meta(44, 3, 'b2', L('« Construite au XIIIe siècle… » — participles in written French', '« Construite au XIIIe siècle… » — phân từ trong văn viết tiếng Pháp')),
  prerequisites: ['fr-b2-w44-d02'],
  outcomes: [
    { id: 'o-participes', ...L('Understand and use the participe présent without en, the participe passé at the head of a sentence, and ayant / étant + participle, and rewrite them with a relative clause or a time clause.', 'Hiểu và dùng phân từ hiện tại không có en, phân từ quá khứ đứng đầu câu, và ayant / étant + phân từ, rồi viết lại bằng mệnh đề quan hệ hoặc mệnh đề thời gian.') },
    { id: 'o-read-dense', ...L('Read a dense written text: find the subject of each participle.', 'Đọc một văn bản dày đặc: tìm chủ ngữ của mỗi phân từ.') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w44d03-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 5, 60: 7 }, outcomes: ['o-participes'],
      title: L('New words: an inn, an omelette, a caramel', 'Từ mới: quán trọ, trứng tráng, caramel'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w44d03-v-match', 'vocabulary', 'food', L('Match each word with its meaning.', 'Nối mỗi từ với nghĩa của nó.'),
          [['l’omelette', L('omelette', 'trứng tráng')], ['l’auberge', L('inn', 'quán trọ')], ['le cuivre', L('copper', 'đồng')], ['le beurre salé', L('salted butter', 'bơ mặn')], ['souhaitant', L('wishing', 'mong muốn')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w44d03-v-e1', 'vocabulary', 'food', L('Which region is famous for salted-butter caramel?', 'Vùng nào nổi tiếng với caramel bơ mặn?'), ['Brittany', 'Provence', 'Alsace'], 0, L('le caramel au beurre salé — Brittany.', 'caramel bơ mặn — Bretagne.'), { optionsVi: ['Bretagne', 'Provence', 'Alsace'] }),
      ],
    },
    {
      id: 'w44d03-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 8, 60: 10 }, outcomes: ['o-participes'],
      title: L('Grammar: participles that shorten sentences', 'Ngữ pháp: phân từ giúp rút gọn câu'),
      grammarTopic: { id: 'g-participes', level: 'b2', title: L('Participial structures: participe présent without en (= qui…), participe passé at the head of a sentence, ayant / étant + participle; vs the gérondif', 'Cấu trúc phân từ: phân từ hiện tại không có en (= qui…), phân từ quá khứ đầu câu, ayant / étant + phân từ; so với gérondif') },
      steps: [
        info('w44d03-g-i1', L('Three ways written French saves words', 'Ba cách văn viết tiếng Pháp tiết kiệm chữ'), [
          { t: 'table', head: [L('Structure', 'Cấu trúc'), L('Example', 'Ví dụ'), L('= in longer French', '= viết dài hơn')], rows: [
            [L('participe présent (no en): describes a noun', 'phân từ hiện tại (không en): mô tả danh từ'), 'les visiteurs souhaitant traverser la baie', 'les visiteurs qui souhaitent traverser la baie'],
            [L('participe passé at the head', 'phân từ quá khứ đứng đầu'), 'Construite au XIIIe siècle, la Merveille domine la baie.', 'La Merveille, qui a été construite au XIIIe siècle, domine la baie.'],
            [L('ayant / étant + participle: an earlier action', 'ayant / étant + phân từ: hành động trước đó'), 'Ayant fini son exposé, Minh a souri.', 'Après avoir fini son exposé, Minh a souri. / Quand il a fini son exposé, Minh a souri.']] },
          { t: 'p', text: L('Do not confuse with the gérondif (week 37): « en souhaitant » = while / by wishing, and its subject is the subject of the sentence. Without en, the participe présent either follows the noun it describes (les visiteurs souhaitant…) or, at the head of the sentence before a comma, refers to the subject (Arrivant fatigués, les pèlerins…). The participe présent never agrees (des visiteurs souhaitant); a participe passé agrees like an adjective (Construite… la Merveille).', 'Đừng nhầm với gérondif (tuần 37): « en souhaitant » = trong khi / bằng cách mong muốn, và chủ ngữ của nó là chủ ngữ của câu. Không có en, phân từ hiện tại hoặc đứng sau danh từ nó mô tả (les visiteurs souhaitant…), hoặc đứng đầu câu trước dấu phẩy và chỉ chủ ngữ (Arrivant fatigués, les pèlerins…). Phân từ hiện tại không bao giờ hợp giống số (des visiteurs souhaitant); phân từ quá khứ hợp như tính từ (Construite… la Merveille).') },
          { t: 'p', text: L('This style is typical of guidebooks, newspapers and exam texts. In conversation, people prefer qui… and quand…', 'Văn phong này điển hình trong sách hướng dẫn du lịch, báo chí và đề thi. Khi trò chuyện, người ta thích dùng qui… và quand… hơn.') },
          { t: 'mistakes', rows: [
            ['des visiteurs souhaitants', 'des visiteurs souhaitant', L('The participe présent does not agree.', 'Phân từ hiện tại không hợp giống số.')],
            ['Construit au XIIIe siècle, la Merveille…', 'Construite au XIIIe siècle, la Merveille…', L('The participe passé agrees with its noun: la Merveille → construite.', 'Phân từ quá khứ hợp với danh từ của nó: la Merveille → construite.')],
            ['Étant fini son exposé, Minh…', 'Ayant fini son exposé, Minh…', L('finir takes avoir → ayant fini.', 'finir đi với avoir → ayant fini.')]] },
        ]),
        mcq('w44d03-g-e1', 'grammar', 'participles', L('« Les touristes … visiter l’abbaye doivent réserver. » (= qui veulent)', '« Les touristes … visiter l’abbaye doivent réserver. » (= qui veulent) (Du khách muốn tham quan tu viện phải đặt trước.)'), ['voulant', 'voulu', 'en voulant'], 0, L('participe présent, no agreement: voulant.', 'phân từ hiện tại, không hợp: voulant.')),
        mcq('w44d03-g-e2', 'grammar', 'participles', L('« … au XIXe siècle, la flèche domine la baie. » (construire)', '« … au XIXe siècle, la flèche domine la baie. » (construire) (Được xây vào thế kỷ XIX, ngọn tháp nhọn nhìn xuống vịnh.)'), ['Construit', 'Construite', 'Construisant'], 1, L('Participe passé agreeing with la flèche: construite.', 'Phân từ quá khứ hợp với la flèche: construite.')),
        mcq('w44d03-g-e3', 'grammar', 'participles', L('« … partie à 7 h, Mme Dubois est arrivée à Cancale avant le brouillard. »', '« … partie à 7 h, Mme Dubois est arrivée à Cancale avant le brouillard. » (Đi từ lúc 7 giờ, cô Dubois đến Cancale trước khi có sương mù.)'), ['Ayant', 'Étant', 'En'], 1, L('partir takes être → étant partie.', 'partir đi với être → étant partie.')),
        text('w44d03-g-e4', 'grammar', 'participles', L('Rewrite with ayant: « Après avoir lu l’article, Minh a souri. » → « ___ lu l’article, Minh a souri. »', 'Viết lại với ayant: « Après avoir lu l’article, Minh a souri. » → « ___ lu l’article, Minh a souri. »'), ['Ayant'], L('avoir → ayant + participle.', 'avoir → ayant + phân từ.'), { frame: '___ lu l’article, Minh a souri.' }),
        mcq('w44d03-g-e5', 'grammar', 'participles', L('« Il a appris l’histoire en lisant un guide » vs « les lecteurs lisant ce guide » — the first is…', '« Il a appris l’histoire en lisant un guide » và « les lecteurs lisant ce guide » — cụm đầu là…'), ['a gérondif: how he learnt (subject: il)', 'a participe présent describing les lecteurs', 'a mistake'], 0, L('en + -ant = gérondif; without en, the -ant form here follows and describes les lecteurs.', 'en + -ant = gérondif; không có en, dạng -ant ở đây đứng sau và mô tả les lecteurs.'), { optionsVi: ['một gérondif: cách anh học (chủ ngữ: il)', 'một phân từ hiện tại mô tả les lecteurs', 'một lỗi'] }),
      ],
    },
    {
      id: 'w44d03-read', type: 'reading', skill: 'reading', minutes: { 45: 20, 60: 27 }, outcomes: ['o-participes', 'o-read-dense'],
      title: L('Reading: the Mont in the paper, an omelette, a letter from Brittany', 'Đọc: núi Mont trên báo, một món trứng tráng, một lá thư từ Bretagne'),
      steps: [
        { id: 'w44d03-r-text1', kind: 'reading', heading: L('Le Petit Journal — « Le Mont, vu d’en bas »', 'Le Petit Journal — « Núi Mont, nhìn từ dưới lên »'), words: 88, origin: 'original',
          intro: L('The neighbourhood paper, Wednesday 25 August.', 'Tờ báo của khu phố, thứ tư ngày 25 tháng tám.'),
          paras: [
            'Avouant dès la première phrase qu’il a le vertige, Minh, étudiant vietnamien du quartier, a présenté mardi le Mont-Saint-Michel « vu d’en bas ». Ayant observé la statue de l’archange avec des jumelles depuis la plage, il a raconté la légende d’Aubert, puis les années pendant lesquelles l’abbaye a servi de prison.',
            'Les spectateurs souhaitant traverser la baie ont reçu un conseil clair : jamais sans guide. Applaudi par une salle pleine, Minh a passé la parole à Bastien, qui présentera mardi prochain le gratin dauphinois.'],
          annotations: {} },
        mcq('w44d03-r-q1', 'reading', 'participles', L('« Ayant observé la statue avec des jumelles, il a raconté… » — what happened first?', '« Ayant observé la statue avec des jumelles, il a raconté… » — điều gì xảy ra trước?'), ['He told the legend', 'He observed the statue', 'Both at the same time'], 1, L('ayant + participle = an earlier action.', 'ayant + phân từ = hành động xảy ra trước.'), { optionsVi: ['Anh kể truyền thuyết', 'Anh quan sát bức tượng', 'Cả hai cùng lúc'] }),
        mcq('w44d03-r-q2', 'reading', 'participles', L('« Les spectateurs souhaitant traverser la baie » = …', '« Les spectateurs souhaitant traverser la baie » = …'), ['the spectators who wish to cross the bay', 'the spectators, while wishing…', 'the spectators wished'], 0, L('participe présent = qui + verb.', 'phân từ hiện tại = qui + động từ.'), { optionsVi: ['những khán giả muốn băng qua vịnh', 'những khán giả, trong khi mong muốn…', 'những khán giả đã mong muốn'] }),
        mcq('w44d03-r-q3', 'reading', 'participles', L('« Applaudi par une salle pleine, Minh a passé la parole à Bastien. » Who was applauded?', '« Applaudi par une salle pleine, Minh a passé la parole à Bastien. » Ai được vỗ tay?'), ['Bastien', 'Minh', 'the room'], 1, L('A participe passé at the head refers to the subject: Minh.', 'Phân từ quá khứ đứng đầu chỉ chủ ngữ: Minh.'), { optionsVi: ['Bastien', 'Minh', 'căn phòng'] }),
        { id: 'w44d03-r-text2', kind: 'reading', heading: L('A guidebook page — « L’omelette du Mont »', 'Một trang sách hướng dẫn — « Món trứng tráng của núi Mont »'), words: 90, origin: 'original',
          intro: L('From a travel guide that Minh borrowed from the médiathèque.', 'Trích từ một cuốn sách hướng dẫn du lịch mà Minh mượn ở thư viện.'),
          paras: [
            'Arrivant souvent fatigués après la traversée de la baie, les pèlerins avaient faim. {{Installée|a-installee}} au pied du Mont à la fin du XIXe siècle, Annette Poulard, dite « la Mère Poulard », leur servait une omelette légère, battue dans un bol en cuivre et cuite au feu de bois. Son auberge existe toujours, et l’omelette plaît encore à beaucoup de touristes.',
            'Les visiteurs préférant les desserts goûteront plutôt le caramel au beurre salé, venu de la Bretagne voisine. Ayant goûté les deux, l’auteur de ce guide ne veut pas choisir !'],
          annotations: {
            'a-installee': { fr: 'installé(e)', en: 'settled, set up (in a place)', vi: 'đã định cư, đã mở (cửa hàng)', note: null } } },
        mcq('w44d03-r-q4', 'reading', 'culture', L('Who was « la Mère Poulard »?', '« la Mère Poulard » là ai?'), ['A pilgrim', 'Annette Poulard, who served omelettes at her inn at the foot of the Mont from the late nineteenth century', 'A bishop'], 1, L('Installée au pied du Mont à la fin du XIXe siècle, Annette Poulard…', 'Định cư dưới chân núi Mont vào cuối thế kỷ XIX, Annette Poulard…'), { optionsVi: ['Một người hành hương', 'Annette Poulard, người phục vụ món trứng tráng ở quán trọ của bà dưới chân núi Mont từ cuối thế kỷ XIX', 'Một giám mục'] }),
        mcq('w44d03-r-q5', 'reading', 'culture', L('How is the omelette made, according to the guide?', 'Theo sách hướng dẫn, món trứng tráng được làm thế nào?'), ['Beaten in a copper bowl and cooked over a wood fire', 'With cheese, in a microwave', 'Without eggs'], 0, L('battue dans un bol en cuivre et cuite au feu de bois.', 'được đánh trong bát đồng và nấu trên bếp củi.'), { optionsVi: ['Đánh trong bát đồng và nấu trên bếp củi', 'Với phô mai, trong lò vi sóng', 'Không có trứng'] }),
        mcq('w44d03-r-q6', 'reading', 'participles', L('« Arrivant souvent fatigués… » — who arrived tired?', '« Arrivant souvent fatigués… » — ai đến nơi trong tình trạng mệt mỏi?'), ['the pilgrims', 'la Mère Poulard', 'the author'], 0, L('The participle refers to the subject of the sentence: les pèlerins.', 'Phân từ chỉ chủ ngữ của câu: les pèlerins.'), { optionsVi: ['những người hành hương', 'Mère Poulard', 'tác giả'] }),
        { id: 'w44d03-r-text3', kind: 'reading', heading: L('Le blog de la classe — « Des nouvelles de Bretagne n° 6 »', 'Blog của lớp — « Tin từ Bretagne số 6 »'), words: 50, origin: 'original',
          intro: L('Wednesday 25 August. Mme Dubois’s last letter from Brittany.', 'Thứ tư, ngày 25 tháng tám. Lá thư cuối cùng của cô Dubois từ Bretagne.'),
          paras: [
            'Chers amis, ayant lu le Petit Journal en ligne, je vous félicite, Minh : un exposé commençant par un aveu, c’est très courageux ! Partie de Lyon en juillet, je serai de retour avant la rentrée, la valise pleine de caramels au beurre salé. Rendez-vous en septembre, en salle 12. Cô Dubois'],
          annotations: {} },
        mcq('w44d03-r-q7', 'reading', 'participles', L('« un exposé commençant par un aveu » = …', '« un exposé commençant par un aveu » = …'), ['a talk which begins with a confession', 'while beginning a talk', 'a talk that began yesterday'], 0, L('participe présent = qui commence.', 'phân từ hiện tại = qui commence.'), { optionsVi: ['một bài nói bắt đầu bằng một lời thú nhận', 'trong khi bắt đầu một bài nói', 'một bài nói đã bắt đầu hôm qua'] }),
        mcq('w44d03-r-q8', 'reading', 'culture', L('What will Mme Dubois bring back from Brittany?', 'Cô Dubois sẽ mang gì từ Bretagne về?'), ['Oysters', 'Salted-butter caramels', 'A marinière'], 1, L('la valise pleine de caramels au beurre salé.', 'va li đầy kẹo caramel bơ mặn.'), { optionsVi: ['Hàu', 'Kẹo caramel bơ mặn', 'Một chiếc áo sọc thủy thủ'] }),
      ],
    },
    {
      id: 'w44d03-produce', type: 'production', skill: 'writing', minutes: { 45: 7, 60: 9 }, outcomes: ['o-participes'],
      title: L('Writing: a guidebook paragraph', 'Viết: một đoạn sách hướng dẫn'),
      steps: [
        { id: 'w44d03-w1', kind: 'write', skill: 'writing',
          prompt: L('Write a short guidebook paragraph (60–90 words) about a place or a dish from your country or region. Use one participe présent without en (les visiteurs souhaitant…), one participe passé at the head of a sentence (Construit(e)… / Situé(e)…), and one ayant or étant + participle.', 'Viết một đoạn sách hướng dẫn ngắn (60–90 từ) về một địa điểm hay món ăn của đất nước hoặc vùng bạn. Dùng một phân từ hiện tại không có en (les visiteurs souhaitant…), một phân từ quá khứ đầu câu (Construit(e)… / Situé(e)…), và một ayant hoặc étant + phân từ.'),
          model: 'Construit au XIe siècle, le temple de la Littérature est l’un des lieux les plus calmes de Hanoï. Les visiteurs souhaitant éviter la foule y vont tôt le matin. Ayant traversé les deux premières cours, on arrive devant de grandes pierres très anciennes, sur lesquelles sont écrits les noms des docteurs. Ensuite, les touristes ayant faim peuvent manger un bol de phở dans une petite rue voisine. Étant venue trois fois, je le recommande à tous mes amis.',
          hints: [{ re: "(?<![a-zà-ÿœ])(?<!en )(?!avant|pendant|devant|maintenant|restaurant|enfant)[a-zà-ÿœ]+ant (?!de )", label: L('A participle in -ant.', 'Một phân từ đuôi -ant.'), miss: L('Use a participe présent: les visiteurs souhaitant…', 'Dùng phân từ hiện tại: les visiteurs souhaitant…') },
            { re: "^(Construit|Construite|Créé|Créée|Installé|Installée|Ouvert|Ouverte|Né|Née|Fondé|Fondée|Bâti|Bâtie|Situé|Située|Inventé|Inventée)", label: L('A participe passé at the head.', 'Phân từ quá khứ đầu câu.'), miss: L('Start with a participe passé: Construit(e) au… ', 'Bắt đầu bằng phân từ quá khứ: Construit(e) au…') },
            { re: "(?<![a-zà-ÿœ])(ayant|étant) [a-zà-ÿœ]+", label: L('ayant / étant + participle.', 'ayant / étant + phân từ.'), miss: L('Add ayant / étant + participle.', 'Thêm ayant / étant + phân từ.') }],
          checklist: [L('The participe présent does not agree; the participe passé agrees.', 'Phân từ hiện tại không hợp giống số; phân từ quá khứ thì có.'), L('Each participle has a clear subject.', 'Mỗi phân từ có chủ ngữ rõ ràng.'), L('60–90 words.', '60–90 từ.')] },
      ],
    },
    {
      id: 'w44d03-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 5, 60: 7 }, outcomes: ['o-participes'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        mcq('w44d03-c1', 'grammar', 'participles', L('« … de Lyon à 6 h, nous sommes arrivés au Mont à midi. » (partir)', '« … de Lyon à 6 h, nous sommes arrivés au Mont à midi. » (partir) (Xuất phát từ Lyon lúc 6 giờ, chúng tôi đến núi Mont lúc trưa.)'), ['Ayant parti', 'Étant partis', 'Étant parti'], 1, L('partir → être: étant partis (agreement with nous).', 'partir → être: étant partis (hợp với nous).')),
        mcq('w44d03-c2', 'grammar', 'participles', L('« Les élèves … partir tôt doivent prévenir. » (= qui veulent)', '« Les élèves … partir tôt doivent prévenir. » (= qui veulent) (Học sinh muốn về sớm phải báo trước.)'), ['voulaient', 'voulant', 'en voulant'], 1, L('participe présent = qui + verb; it never agrees.', 'phân từ hiện tại = qui + động từ; không bao giờ hợp giống số.')),
        mcq('w44d03-c3', 'grammar', 'relatives', L('Review (Monday): « les années pendant … l’abbaye a servi de prison »', 'Ôn (thứ hai): « les années pendant … l’abbaye a servi de prison » (những năm mà tu viện được dùng làm nhà tù)'), ['lesquels', 'lesquelles', 'laquelle'], 0, L('les années (feminine plural)… careful: une année is feminine, but un an is masculine — here les années → lesquelles.', 'les années (giống cái số nhiều)… cẩn thận: une année là giống cái, nhưng un an là giống đực — ở đây les années → lesquelles.')),
        text('w44d03-c4', 'grammar', 'participles', L('Complete: « ___ fini son omelette, Minh a commandé un caramel. » (one word)', 'Hoàn thành: « ___ fini son omelette, Minh a commandé un caramel. » (một từ)'), ['Ayant'], L('finir → avoir → ayant fini.', 'finir → avoir → ayant fini.'), { frame: '___ fini son omelette, Minh a commandé un caramel.' }),
      ],
    },
  ],
};

day.provenance.created = '2026-12-02';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-12-02', by: 'Claude (AI acting as French teacher) + automated QA', notes: "Participial structures (participe présent without en, participe passé at the head, ayant / étant + participle) vs the gérondif. Texts: the Petit Journal on Minh's talk, a guidebook page on La Mère Poulard's omelette and salted-butter caramel, Mme Dubois's « Des nouvelles de Bretagne n° 6 ». Review: **a rule contradicted the day's own readings** (an -ant form at the head of a sentence refers to the subject) — corrected; an untaught passé surcomposé (« quand il a eu fini ») removed; invented forms (voulants, Ayant partis, En partis) replaced; visiteur glossed, installée glossed, créer removed from the task; the Temple of Literature model corrected (the steles are after the first two courtyards); a hint regex that credited avant, pendant, enfant… tightened; « je rentrerai avant la rentrée » → je serai de retour." };

module.exports = day;
