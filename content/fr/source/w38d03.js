// Week 38 · Day 3 — Reading: mapping a problem–solution text (problème → cause → solution → résultat; pour cela, grâce à, c’est ainsi que) on 14 July: the fête nationale, three French solutions in history, and Thu’s Paris fireworks. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-peuple', fr: 'peuple', pos: 'noun', gender: 'm', article: 'le', plural: 'peuples', ipa: 'pœpl', en: 'people (a nation, the ordinary people)', vi: 'nhân dân, dân tộc',
    ex: { fr: 'En 1789, le peuple de Paris a faim.', en: 'In 1789 the people of Paris are hungry.', vi: 'Năm 1789, nhân dân Paris đói.' }, note: L('le peuple = the people as a group; des gens = some people.', 'le peuple = nhân dân như một tập thể; des gens = người ta, một số người.') },
  { id: 'v-prison', fr: 'prison', pos: 'noun', gender: 'f', article: 'la', plural: 'prisons', ipa: 'pʁi.zɔ̃', en: 'prison', vi: 'nhà tù',
    ex: { fr: 'La Bastille était une prison.', en: 'The Bastille was a prison.', vi: 'Bastille từng là một nhà tù.' }, note: null },
  { id: 'v-revolution', fr: 'révolution', pos: 'noun', gender: 'f', article: 'la', plural: 'révolutions', ipa: 'ʁe.vɔ.ly.sjɔ̃', en: 'revolution', vi: 'cách mạng',
    ex: { fr: 'La Révolution française commence en 1789.', en: 'The French Revolution begins in 1789.', vi: 'Cách mạng Pháp bắt đầu năm 1789.' }, note: L('With a capital R for the French Revolution.', 'Viết hoa R khi nói về Cách mạng Pháp.') },
  { id: 'v-defile', fr: 'défilé', pos: 'noun', gender: 'm', article: 'le', plural: 'défilés', ipa: 'de.fi.le', en: 'parade; (fashion) show', vi: 'cuộc diễu hành; buổi trình diễn thời trang',
    ex: { fr: 'Le matin du 14 juillet, il y a un défilé sur les Champs-Élysées.', en: 'On the morning of 14 July there is a parade on the Champs-Élysées.', vi: 'Sáng 14 tháng bảy có cuộc diễu hành trên đại lộ Champs-Élysées.' }, note: L('Also un défilé de mode, a fashion show — Paris has its fashion weeks.', 'Còn có un défilé de mode, buổi trình diễn thời trang — Paris có các tuần lễ thời trang.') },
  { id: 'v-feu-artifice', fr: 'feu d’artifice', pos: 'noun', gender: 'm', article: 'le', plural: 'feux d’artifice', ipa: 'fø.daʁ.ti.fis', en: 'fireworks (display)', vi: 'pháo hoa',
    ex: { fr: 'Le soir, on regarde le feu d’artifice.', en: 'In the evening we watch the fireworks.', vi: 'Buổi tối, người ta xem pháo hoa.' }, note: L('One display = un feu d’artifice (singular in French).', 'Một màn pháo hoa = un feu d’artifice (số ít trong tiếng Pháp).') },
  { id: 'v-canal', fr: 'canal', pos: 'noun', gender: 'm', article: 'le', plural: 'canaux', ipa: 'ka.nal', en: 'canal', vi: 'kênh đào',
    ex: { fr: 'Le canal du Midi va de Toulouse à la Méditerranée.', en: 'The Canal du Midi goes from Toulouse to the Mediterranean.', vi: 'Kênh đào Midi chạy từ Toulouse đến Địa Trung Hải.' }, note: L('Plural: un canal, des canaux (like un journal, des journaux).', 'Số nhiều: un canal, des canaux (giống un journal, des journaux).') },
  { id: 'v-soie', fr: 'soie', pos: 'noun', gender: 'f', article: 'la', plural: 'soies', ipa: 'swa', en: 'silk', vi: 'lụa',
    ex: { fr: 'Au XIXe siècle, Lyon était la capitale de la soie.', en: 'In the 19th century Lyon was the silk capital.', vi: 'Vào thế kỷ XIX, Lyon là kinh đô của lụa.' }, note: L('un foulard en soie = a silk scarf.', 'un foulard en soie = khăn lụa.') },
  { id: 'v-pour-cela', fr: 'pour cela', pos: 'expression', ipa: 'puʁ.sə.la', en: 'to do this, for that purpose', vi: 'để làm điều đó',
    ex: { fr: 'Ils voulaient éviter la pluie. Pour cela, ils passaient par les traboules.', en: 'They wanted to avoid the rain. To do this, they went through the traboules.', vi: 'Họ muốn tránh mưa. Để làm vậy, họ đi qua các lối traboule.' }, note: L('Written style; in speech: pour ça.', 'Văn viết; khi nói: pour ça.') },
];

const day = {
  ...meta(38, 3, 'b1', L('14 July: from a problem to a celebration', 'Ngày 14 tháng bảy: từ một vấn đề đến một ngày hội')),
  prerequisites: ['fr-b1-w38-d02'],
  outcomes: [
    { id: 'o-map-text', ...L('Map a problem–solution text: problem, cause, solution, result.', 'Lập sơ đồ một văn bản vấn đề – giải pháp: vấn đề, nguyên nhân, giải pháp, kết quả.') },
    { id: 'o-read-history', ...L('Read short historical texts about 14 July and French solutions (the traboules, the Canal du Midi, Parmentier).', 'Đọc các văn bản lịch sử ngắn về ngày 14 tháng bảy và những giải pháp của người Pháp (traboule, kênh đào Midi, Parmentier).') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w38d03-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 5, 60: 7 }, outcomes: ['o-read-history'],
      title: L('New words: history and the fête nationale', 'Từ mới: lịch sử và ngày quốc khánh'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w38d03-v-match', 'vocabulary', 'culture', L('Match each word with its meaning.', 'Nối mỗi từ với nghĩa của nó.'),
          [['le peuple', L('the people', 'nhân dân')], ['la prison', L('prison', 'nhà tù')], ['la révolution', L('revolution', 'cách mạng')],
           ['le défilé', L('parade', 'diễu hành')], ['le feu d’artifice', L('fireworks', 'pháo hoa')], ['le canal', L('canal', 'kênh đào')], ['la soie', L('silk', 'lụa')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w38d03-v-e1', 'vocabulary', 'culture', L('Le soir du 14 juillet, au-dessus de la tour Eiffel, il y a un…', 'Tối 14 tháng bảy, phía trên tháp Eiffel có…'), ['défilé', 'feu d’artifice', 'canal'], 1, L('le feu d’artifice — in the sky, at night.', 'pháo hoa — trên trời, vào ban đêm.'), { optionsVi: ['cuộc diễu hành', 'pháo hoa', 'kênh đào'] }),
      ],
    },
    {
      id: 'w38d03-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 6, 60: 8 }, outcomes: ['o-map-text'],
      title: L('Reading strategy: the four boxes', 'Chiến lược đọc: bốn ô'),
      grammarTopic: { id: 'g-problem-solution-reading', level: 'b1', title: L('Reading a problem–solution text: problème → cause → solution → résultat (pour cela, grâce à, c’est ainsi que)', 'Đọc văn bản vấn đề – giải pháp: vấn đề → nguyên nhân → giải pháp → kết quả (pour cela, grâce à, c’est ainsi que)') },
      steps: [
        info('w38d03-g-i1', L('Four boxes, four kinds of signpost', 'Bốn ô, bốn loại từ chỉ dẫn'), [
          { t: 'table', head: [L('Box', 'Ô'), L('Signposts', 'Từ chỉ dẫn'), L('Example', 'Ví dụ')], rows: [
            [L('1. Problem', '1. Vấn đề'), 'le problème, c’est que · il n’y a pas de · ne… plus', 'Le pain est très cher.'],
            [L('2. Cause', '2. Nguyên nhân'), 'parce que · car · à cause de · en effet', 'En effet, il n’y a pas assez de pain.'],
            [L('3. Solution', '3. Giải pháp'), 'pour cela · afin de · grâce à · on décide de', 'Pour cela, on construit un canal.'],
            [L('4. Result', '4. Kết quả'), 'donc · si bien que · c’est ainsi que · aujourd’hui', 'C’est ainsi que le 14 juillet est devenu une fête.']] },
          { t: 'p', text: L('Read the first time for the boxes, not for every word: find the problem, then look for the signposts. c’est ainsi que (that is how) announces a result — recognise it while reading; you will use it later.', 'Đọc lần đầu để tìm các ô, không phải để hiểu từng từ: tìm vấn đề, rồi tìm các từ chỉ dẫn. c’est ainsi que (chính vì thế mà / đó là cách mà) báo hiệu một kết quả — hãy nhận ra nó khi đọc; bạn sẽ dùng nó sau.') },
        ]),
        mcq('w38d03-g-e1', 'grammar', 'argument', L('« Pour cela, on construit un canal. » This sentence belongs to box…', '« Pour cela, on construit un canal. » Câu này thuộc ô…'), ['1. Problem', '2. Cause', '3. Solution'], 2, L('pour cela introduces the means: a solution.', 'pour cela dẫn vào phương tiện: một giải pháp.'), { optionsVi: ['1. Vấn đề', '2. Nguyên nhân', '3. Giải pháp'] }),
        mcq('w38d03-g-e2', 'grammar', 'argument', L('« C’est ainsi que le 14 juillet est devenu la fête nationale. » This sentence gives…', '« C’est ainsi que le 14 juillet est devenu la fête nationale. » Câu này đưa ra…'), ['a result', 'a cause', 'a problem'], 0, L('c’est ainsi que = that is how → the result.', 'c’est ainsi que = đó là cách mà → kết quả.'), { optionsVi: ['một kết quả', 'một nguyên nhân', 'một vấn đề'] }),
        match('w38d03-g-e3', 'grammar', 'argument', L('Match each signpost with its box.', 'Nối mỗi từ chỉ dẫn với ô của nó.'),
          [['à cause de', L('cause', 'nguyên nhân')], ['grâce à', L('solution', 'giải pháp')], ['si bien que', L('result', 'kết quả')], ['le problème, c’est que', L('problem', 'vấn đề')]],
          L('grâce à introduces a positive cause — in a problem–solution text, often the solution.', 'grâce à dẫn vào một nguyên nhân tích cực — trong văn bản vấn đề – giải pháp, thường chính là giải pháp.')),
      ],
    },
    {
      id: 'w38d03-read', type: 'reading', skill: 'reading', minutes: { 45: 19, 60: 26 }, outcomes: ['o-map-text', 'o-read-history'],
      title: L('Reading: three texts for the fête nationale', 'Đọc: ba văn bản cho ngày quốc khánh'),
      steps: [
        { id: 'w38d03-r-text1', kind: 'reading', heading: L('Le Petit Journal — « Le 14 Juillet : d’un problème à une fête »', 'Le Petit Journal — « Ngày 14 tháng bảy: từ một vấn đề đến một ngày hội »'), words: 127, origin: 'original',
          intro: L('Wednesday 14 July. The local paper’s holiday page explains the day.', 'Thứ tư, ngày 14 tháng bảy. Trang ngày lễ của tờ báo khu phố giải thích về ngày này.'),
          paras: [
            'Pourquoi les Français font-ils la fête le 14 juillet ? Tout commence par un problème.',
            'En 1789, le pain est très cher et le peuple a faim. Au printemps, partout en France, on écrit les problèmes et les propositions des habitants dans des {{cahiers de doléances|a-doleances}}.',
            'Le 14 juillet 1789, le peuple de Paris prend la Bastille, une prison, {{symbole|a-symbole}} du pouvoir du roi. C’est le début de la Révolution.',
            'Un an plus tard, le 14 juillet 1790, la {{fête de la Fédération|a-federation}} est la fête de l’{{unité|a-unite}} du pays. C’est ainsi que, depuis 1880, le 14 juillet est la fête nationale.',
            'Aujourd’hui, le matin, il y a un grand défilé sur les Champs-Élysées ; le soir, partout en France, on regarde les feux d’artifice et on danse aux {{bals des pompiers|a-bal}}.'],
          annotations: {
            'a-doleances': { fr: 'un cahier de doléances', en: 'a book of grievances (written for the king in 1789)', vi: 'sổ ghi kiến nghị, nỗi bất bình (viết gửi nhà vua năm 1789)', note: null },
            'a-symbole': { fr: 'un symbole', en: 'a symbol', vi: 'biểu tượng', note: null },
            'a-bal': { fr: 'le bal des pompiers', en: 'the firefighters’ ball', vi: 'dạ hội của lính cứu hỏa', note: null },
            'a-federation': { fr: 'la fête de la Fédération', en: 'a great national celebration of unity (14 July 1790)', vi: 'ngày hội Liên bang, đại lễ đoàn kết toàn quốc (14/7/1790)', note: null },
            'a-unite': { fr: 'l’unité', en: 'unity', vi: 'sự thống nhất', note: null } } },
        mcq('w38d03-r-q1', 'reading', 'culture', L('What was the problem in 1789, according to the paper?', 'Theo tờ báo, vấn đề năm 1789 là gì?'), ['There was too much bread', 'Bread was very expensive and the people were hungry', 'The king was ill'], 1, L('le pain est très cher et le peuple a faim — box 1.', 'bánh mì rất đắt và dân đói — ô 1.'), { optionsVi: ['Có quá nhiều bánh mì', 'Bánh mì rất đắt và dân đói', 'Nhà vua bị ốm'] }),
        mcq('w38d03-r-q2', 'reading', 'culture', L('What were the cahiers de doléances?', 'Cahiers de doléances là gì?'), ['Books where people’s problems and proposals were written', 'School exercise books', 'Recipe books'], 0, L('on écrit les problèmes et les propositions des habitants — France’s great list of problems in 1789.', 'người ta ghi các vấn đề và đề xuất của cư dân — bản danh sách vấn đề lớn của nước Pháp năm 1789.'), { optionsVi: ['Những cuốn sổ ghi vấn đề và đề xuất của người dân', 'Vở bài tập ở trường', 'Sách dạy nấu ăn'] }),
        mcq('w38d03-r-q3', 'reading', 'culture', L('What was the Bastille?', 'Bastille là gì?'), ['A palace', 'A prison, a symbol of the king’s power', 'A bakery'], 1, L('une prison, symbole du pouvoir du roi.', 'một nhà tù, biểu tượng quyền lực của nhà vua.'), { optionsVi: ['Một cung điện', 'Một nhà tù, biểu tượng quyền lực của nhà vua', 'Một tiệm bánh'] }),
        mcq('w38d03-r-q4', 'reading', 'culture', L('Since when has 14 July been the fête nationale?', '14 tháng bảy là ngày quốc khánh từ khi nào?'), ['1789', '1790', '1880'], 2, L('depuis 1880 — it recalls both 1789 and the 1790 fête de la Fédération.', 'từ năm 1880 — gợi nhớ cả năm 1789 lẫn ngày hội Fédération năm 1790.')),
        { id: 'w38d03-r-text2', kind: 'reading', heading: L('Le Petit Journal — « Trois problèmes, trois solutions à la française »', 'Le Petit Journal — « Ba vấn đề, ba giải pháp kiểu Pháp »'), words: 126, origin: 'original',
          intro: L('The same page continues: French history is also a list of good ideas.', 'Cùng trang báo đó tiếp tục: lịch sử Pháp cũng là một danh sách những ý tưởng hay.'),
          paras: [
            '1. Lyon, XIXe siècle. Les {{canuts|a-canuts}} de la Croix-Rousse travaillent la soie, mais il pleut souvent. Pour porter la soie sans la {{mouiller|a-mouiller}}, ils passent par les {{traboules|a-traboules}} : des {{passages à travers les immeubles|a-passages}}, d’une rue à l’autre.',
            '2. XVIIe siècle. Pour aller de l’Atlantique à la Méditerranée, les {{bateaux|a-bateaux}} doivent faire le tour de l’Espagne. Pierre-Paul Riquet a une idée : un canal. Grâce à lui, depuis 1681, le canal du Midi {{relie|a-relier}} Toulouse à la Méditerranée. Il est inscrit au {{patrimoine mondial|a-patrimoine}} de l’UNESCO depuis 1996.',
            '3. XVIIIe siècle. Beaucoup de Français ne mangent pas la pomme de terre. Le pharmacien Antoine Parmentier la présente aux Français, qui l’aiment enfin. C’est ainsi qu’aujourd’hui, un plat porte son nom : le {{hachis parmentier|a-hachis}}.'],
          annotations: {
            'a-canuts': { fr: 'les canuts', en: 'the silk workers of Lyon', vi: 'thợ dệt lụa ở Lyon', note: null },
            'a-traboules': { fr: 'une traboule', en: 'a covered passage through buildings (Lyon)', vi: 'lối đi xuyên qua các tòa nhà (ở Lyon)', note: null },
            'a-mouiller': { fr: 'mouiller', en: 'to get (something) wet', vi: 'làm ướt', note: null },
            'a-bateaux': { fr: 'un bateau, des bateaux', en: 'a boat, a ship', vi: 'thuyền, tàu', note: null },
            'a-patrimoine': { fr: 'le patrimoine mondial', en: 'world heritage', vi: 'di sản thế giới', note: null },
            'a-passages': { fr: 'des passages à travers les immeubles', en: 'passages through the buildings', vi: 'những lối đi xuyên qua các tòa nhà', note: null },
            'a-relier': { fr: 'relier', en: 'to link, to connect', vi: 'nối liền', note: null },
            'a-hachis': { fr: 'le hachis parmentier', en: 'a dish of minced meat under mashed potato', vi: 'món thịt băm phủ khoai tây nghiền', note: null } } },
        mcq('w38d03-r-q5', 'reading', 'culture', L('Why did the canuts use the traboules?', 'Vì sao thợ dệt canut đi qua các traboule?'), ['To carry the silk without getting it wet', 'To hide from the king', 'To sell bread'], 0, L('Pour porter la soie sans la mouiller — the rain was the problem.', 'Để mang lụa đi mà không bị ướt — vấn đề là mưa.'), { optionsVi: ['Để mang lụa đi mà không bị ướt', 'Để trốn nhà vua', 'Để bán bánh mì'] }),
        mcq('w38d03-r-q6', 'reading', 'culture', L('What problem did the Canal du Midi solve?', 'Kênh đào Midi đã giải quyết vấn đề gì?'), ['Boats had to sail around Spain to reach the Mediterranean', 'Toulouse had no water', 'There was too much rain'], 0, L('faire le tour de l’Espagne — the canal (with the Garonne river) gave a shorter way between the two seas.', 'đi vòng qua Tây Ban Nha — kênh đào (cùng sông Garonne) mở ra đường ngắn hơn giữa hai biển.'), { optionsVi: ['Tàu phải đi vòng qua Tây Ban Nha để đến Địa Trung Hải', 'Toulouse không có nước', 'Mưa quá nhiều'] }),
        mcq('w38d03-r-q7', 'reading', 'argument', L('In text 2, « Grâce à lui » refers to…', 'Trong văn bản 2, « Grâce à lui » chỉ…'), ['the king', 'Pierre-Paul Riquet', 'Parmentier'], 1, L('lui = Riquet, whose idea made the canal possible.', 'lui = Riquet, người có ý tưởng giúp làm nên kênh đào.'), { optionsVi: ['nhà vua', 'Pierre-Paul Riquet', 'Parmentier'] }),
        text('w38d03-r-q8', 'reading', 'culture', L('Which dish carries Parmentier’s name? « le hachis ___ »', 'Món ăn nào mang tên Parmentier? « le hachis ___ »'), ['parmentier', 'Parmentier'], L('le hachis parmentier — a family classic.', 'le hachis parmentier — món ăn gia đình kinh điển.'), { frame: 'le hachis ___' }),
        { id: 'w38d03-r-text3', kind: 'reading', heading: L('Un e-mail de Thu — « Mon 14 Juillet »', 'Email của Thu — « Ngày 14 tháng bảy của chị »'), words: 86, origin: 'original',
          intro: L('That night Thu writes to Linh from Paris, in French as always.', 'Tối hôm đó, Thu viết cho Linh từ Paris, vẫn bằng tiếng Pháp như mọi khi.'),
          paras: [
            'Ma chère Linh,',
            'Joyeux 14 Juillet ! Ce matin, j’ai regardé le défilé à la télé. Ce soir, problème : le Champ-de-Mars était plein, il y avait une foule énorme pour le feu d’artifice de la tour Eiffel.',
            'Ma solution : une amie habite près de la Seine. Nous avons vu le feu d’artifice depuis le quai, sans la foule. C’était très beau !',
            'Dans dix-neuf jours, je suis à Hanoï. Dis à ta grand-mère que je n’ai pas oublié mon bol de phở !',
            'Bises, Thu'],
          annotations: {} },
        mcq('w38d03-r-q9', 'reading', 'solutions', L('What was Thu’s problem in the evening?', 'Buổi tối, vấn đề của Thu là gì?'), ['The fireworks were cancelled', 'An enormous crowd on the Champ-de-Mars', 'She had to work'], 1, L('le Champ-de-Mars était plein, une foule énorme.', 'Champ-de-Mars chật kín, một đám đông khổng lồ.'), { optionsVi: ['Màn pháo hoa bị hủy', 'Một đám đông khổng lồ ở Champ-de-Mars', 'Chị ấy phải làm việc'] }),
        mcq('w38d03-r-q10', 'reading', 'solutions', L('What was her solution?', 'Giải pháp của chị là gì?'), ['She watched from the quay near a friend’s home', 'She stayed home', 'She took the train to Lyon'], 0, L('une amie habite près de la Seine… depuis le quai.', 'một người bạn sống gần sông Seine… từ bờ kè.'), { optionsVi: ['Chị xem từ bờ kè gần nhà một người bạn', 'Chị ở nhà', 'Chị đi tàu về Lyon'] }),
      ],
    },
    {
      id: 'w38d03-produce', type: 'production', skill: 'writing', minutes: { 45: 8, 60: 10 }, outcomes: ['o-map-text'],
      title: L('Writing: a problem solved', 'Viết: một vấn đề đã được giải quyết'),
      steps: [
        { id: 'w38d03-w1', kind: 'write', skill: 'writing',
          prompt: L('Tell a small problem that was solved (in your street, your family, your work) in four sentences — one per box: problem, cause, solution (pour cela or grâce à), result.', 'Kể một vấn đề nhỏ đã được giải quyết (ở con phố, trong gia đình, ở chỗ làm của bạn) trong bốn câu — mỗi câu một ô: vấn đề, nguyên nhân, giải pháp (pour cela hoặc grâce à), kết quả.'),
          model: 'Dans ma rue, le problème, c’était le bruit des voitures le dimanche. En effet, beaucoup de gens passaient par notre rue pour aller au marché. Les habitants voulaient du calme ; pour cela, ils ont écrit au conseil de quartier. Maintenant, la rue est fermée aux voitures le dimanche, si bien que les enfants y jouent.',
          hints: [{ re: "(?<![a-zà-ÿœ])(pour cela|grâce à|grâce aux?)(?![a-zà-ÿœ])", label: L('A solution signpost.', 'Một từ chỉ dẫn giải pháp.'), miss: L('Add pour cela… or grâce à…', 'Thêm pour cela… hoặc grâce à…') },
            { re: "(?<![a-zà-ÿœ])(donc|si bien qu(e |[’'])|maintenant|aujourd[’']hui)(?![a-zà-ÿœ])", label: L('A result.', 'Một kết quả.'), miss: L('Finish with the result: donc… / si bien que… / maintenant…', 'Kết thúc bằng kết quả: donc… / si bien que… / maintenant…') }],
          checklist: [L('Four boxes, in order.', 'Bốn ô, theo thứ tự.'), L('Imparfait for the situation, passé composé for what was done.', 'Imparfait cho tình huống, passé composé cho việc đã làm.')] },
      ],
    },
    {
      id: 'w38d03-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 7, 60: 9 }, outcomes: ['o-read-history'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        text('w38d03-c1', 'vocabulary', 'culture', L('Plural: un canal, des ___', 'Số nhiều: un canal, des ___'), ['canaux'], L('-al → -aux: un canal, des canaux (like un journal, des journaux).', '-al → -aux: un canal, des canaux (giống un journal, des journaux).'), { frame: 'un canal, des ___' }),
        text('w38d03-c2', 'vocabulary', 'culture', L('Complete: Le matin du 14 juillet, il y a un ___ sur les Champs-Élysées. (parade)', 'Hoàn thành: Le matin du 14 juillet, il y a un ___ sur les Champs-Élysées. (diễu hành)'), ['défilé'], L('le défilé du 14 Juillet.', 'cuộc diễu hành ngày 14 tháng bảy.'), { frame: 'Le matin du 14 juillet, il y a un ___ sur les Champs-Élysées.' }),
        mcq('w38d03-c3', 'grammar', 'passive', L('Review from week 36: « La Bastille … par le peuple le 14 juillet 1789. »', 'Ôn tuần 36: « Bastille… bởi nhân dân ngày 14/7/1789. »'), ['a été prise', 'a pris', 'a été pris'], 0, L('Passive, passé composé: a été + participle, agreeing with la Bastille → prise.', 'Bị động, passé composé: a été + phân từ, hợp với la Bastille → prise.')),
        dictation('w38d03-c4', 'Depuis 1880, le 14 juillet est la fête nationale.', L('Write the date in figures, as the French do: le 14 juillet.', 'Viết ngày bằng số, như người Pháp: le 14 juillet.'), ['Depuis 1880, le quatorze juillet est la fête nationale.']),
      ],
    },
  ],
};

day.provenance.created = '2026-12-01';

day.provenance.created = '2026-12-01';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-12-01', by: 'Claude (AI acting as French teacher) + automated QA', notes: "Reading a problem–solution text (four boxes; pour cela, grâce à, c'est ainsi que for recognition) on 14 July. Culture: 1789 bread prices, cahiers de doléances, the Bastille, fête de la Fédération (1790), fête nationale since 1880, parade and fireworks; traboules and canuts; Canal du Midi (Riquet, 1681, UNESCO 1996); Parmentier and the hachis parmentier; Thu's Eiffel Tower fireworks. Review: invented plural distractors (canals, canales) replaced by a typed answer; the model misused pour cela (no stated goal) — rewritten; causative faire rewritten; bateaux, patrimoine mondial, passages à travers, fête de la Fédération, mouiller annotated; fabriquer, récolte removed; canal date sentence made idiomatic (depuis 1681); grâce à explained as a positive cause." };

module.exports = day;
