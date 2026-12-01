// Week 39 · Day 3 — Reading: main idea, secondary ideas and examples; from a text to a five-line summary. The Mont-Saint-Michel (Minh’s source), Mme Dubois’s « Des nouvelles de Bretagne n° 2 » (Carnac, the fest-noz, the Couesnon) and Minh’s two drafts. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-maree', fr: 'marée', pos: 'noun', gender: 'f', article: 'la', plural: 'marées', ipa: 'ma.ʁe', en: 'tide', vi: 'thủy triều',
    ex: { fr: 'À marée haute, la mer remplit la baie.', en: 'At high tide, the sea fills the bay.', vi: 'Khi nước lớn, biển tràn đầy vịnh.' }, note: L('marée haute / marée basse = high / low tide; les grandes marées = the biggest tides of the year.', 'marée haute / marée basse = nước lớn / nước ròng; les grandes marées = những đợt triều lớn nhất trong năm.') },
  { id: 'v-baie', fr: 'baie', pos: 'noun', gender: 'f', article: 'la', plural: 'baies', ipa: 'bɛ', en: 'bay', vi: 'vịnh',
    ex: { fr: 'La baie du Mont-Saint-Michel est très grande.', en: 'The bay of the Mont-Saint-Michel is very big.', vi: 'Vịnh Mont-Saint-Michel rất lớn.' }, note: L('Vietnamese learners know one famous baie: la baie d’Halong.', 'Người Việt biết một vịnh nổi tiếng: la baie d’Halong (vịnh Hạ Long).') },
  { id: 'v-abbaye', fr: 'abbaye', pos: 'noun', gender: 'f', article: 'l’', plural: 'abbayes', ipa: 'a.be.i', en: 'abbey', vi: 'tu viện',
    ex: { fr: 'L’abbaye est au sommet du rocher.', en: 'The abbey is at the top of the rock.', vi: 'Tu viện nằm trên đỉnh tảng đá.' }, note: L('Three syllables: [a.be.i].', 'Ba âm tiết: [a.be.i].') },
  { id: 'v-pelerin', fr: 'pèlerin / pèlerine', pos: 'noun', gender: 'm', article: 'le', plural: 'pèlerins', ipa: 'pɛl.ʁɛ̃', en: 'pilgrim', vi: 'người hành hương',
    ex: { fr: 'Au Moyen Âge, des milliers de pèlerins traversent la baie à pied.', en: 'In the Middle Ages, thousands of pilgrims cross the bay on foot.', vi: 'Thời Trung Cổ, hàng nghìn người hành hương đi bộ băng qua vịnh.' }, note: null },
  { id: 'v-moyen-age', fr: 'Moyen Âge', pos: 'noun', gender: 'm', article: 'le', plural: '—', ipa: 'mwa.jɛ.nɑʒ', en: 'the Middle Ages', vi: 'thời Trung Cổ',
    ex: { fr: 'Carcassonne est une ville du Moyen Âge.', en: 'Carcassonne is a medieval town.', vi: 'Carcassonne là một thành phố thời Trung Cổ.' }, note: L('Singular in French: au Moyen Âge = in the Middle Ages. Liaison: Moyen‿Âge [mwa.jɛ.nɑʒ].', 'Số ít trong tiếng Pháp: au Moyen Âge = vào thời Trung Cổ. Nối âm: Moyen‿Âge [mwa.jɛ.nɑʒ].') },
  { id: 'v-entourer', fr: 'entourer', pos: 'verb', ipa: 'ɑ̃.tu.ʁe', en: 'to surround', vi: 'bao quanh',
    ex: { fr: 'Pendant les grandes marées, la mer entoure le Mont.', en: 'During the biggest tides, the sea surrounds the Mont.', vi: 'Vào những đợt triều lớn, biển bao quanh ngọn núi.' }, note: null },
  { id: 'v-idee-principale', fr: 'idée principale', pos: 'noun', gender: 'f', article: 'l’', plural: 'idées principales', ipa: 'i.de pʁɛ̃.si.pal', en: 'main idea', vi: 'ý chính',
    ex: { fr: 'Une idée principale par paragraphe.', en: 'One main idea per paragraph.', vi: 'Mỗi đoạn một ý chính.' }, note: L('principal / principale, plural principaux / principales.', 'principal / principale, số nhiều principaux / principales.') },
  { id: 'v-secondaire', fr: 'secondaire', pos: 'adjective', ipa: 'sə.ɡɔ̃.dɛʁ', en: 'secondary', vi: 'phụ, thứ yếu',
    ex: { fr: 'Les dates sont souvent des détails secondaires.', en: 'Dates are often secondary details.', vi: 'Ngày tháng thường là chi tiết phụ.' }, note: L('The c is said [ɡ], as in second.', 'Chữ c đọc là [ɡ], như trong second.') },
];

const day = {
  ...meta(39, 3, 'b1', L('From a text to five lines: finding the main idea', 'Từ một văn bản đến năm dòng: tìm ý chính')),
  prerequisites: ['fr-b1-w39-d02'],
  outcomes: [
    { id: 'o-main-idea', ...L('Tell the main idea of a paragraph from its secondary ideas and examples.', 'Phân biệt ý chính của một đoạn với các ý phụ và ví dụ.') },
    { id: 'o-summary-b1', ...L('Turn an explanatory text into a short summary: keep the main ideas, rephrase them, cut the examples.', 'Biến một văn bản giải thích thành bản tóm tắt ngắn: giữ ý chính, diễn đạt lại, bỏ ví dụ.') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w39d03-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 5, 60: 7 }, outcomes: ['o-main-idea'],
      title: L('New words: between land and sea', 'Từ mới: giữa đất và biển'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w39d03-v-match', 'vocabulary', 'culture', L('Match each word with its meaning.', 'Nối mỗi từ với nghĩa của nó.'),
          [['la marée', L('tide', 'thủy triều')], ['la baie', L('bay', 'vịnh')], ['l’abbaye', L('abbey', 'tu viện')], ['le pèlerin', L('pilgrim', 'người hành hương')],
           ['le Moyen Âge', L('the Middle Ages', 'thời Trung Cổ')], ['entourer', L('to surround', 'bao quanh')], ['secondaire', L('secondary', 'phụ')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w39d03-v-e1', 'vocabulary', 'culture', L('Deux fois par jour, la mer monte et descend : ce sont les…', 'Mỗi ngày hai lần, biển dâng lên rồi rút xuống: đó là…'), ['baies', 'marées', 'abbayes'], 1, L('la marée = the tide.', 'la marée = thủy triều.'), { optionsVi: ['vịnh', 'thủy triều', 'tu viện'] }),
      ],
    },
    {
      id: 'w39d03-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 7, 60: 9 }, outcomes: ['o-main-idea', 'o-summary-b1'],
      title: L('Reading strategy: main idea, secondary ideas, examples', 'Chiến lược đọc: ý chính, ý phụ, ví dụ'),
      grammarTopic: { id: 'g-main-idea', level: 'b1', title: L('Finding the main idea of a paragraph and summarising an explanatory text', 'Tìm ý chính của một đoạn và tóm tắt một văn bản giải thích') },
      steps: [
        info('w39d03-g-i1', L('Three floors in every paragraph', 'Ba tầng trong mỗi đoạn văn'), [
          { t: 'table', head: [L('Floor', 'Tầng'), L('What it does', 'Nó làm gì'), L('In a summary?', 'Trong bản tóm tắt?')], rows: [
            [L('Main idea', 'Ý chính'), L('what the paragraph says — often in its first sentence', 'điều đoạn văn nói — thường ở câu đầu'), L('Keep it, in your own words', 'Giữ, bằng lời của bạn')],
            [L('Secondary ideas', 'Ý phụ'), L('explain or develop the main idea', 'giải thích hay phát triển ý chính'), L('Keep one, or join them', 'Giữ một ý, hoặc gộp lại')],
            [L('Examples and details', 'Ví dụ và chi tiết'), L('dates, numbers, names, anecdotes — after par exemple, comme…', 'ngày tháng, con số, tên, giai thoại — sau par exemple, comme…'), L('Cut them', 'Bỏ đi')]] },
          { t: 'p', text: L('Week 32 gave you the résumé of a news article (who, what, when, where). An explanatory text is different: look for one main idea per paragraph, rephrase it (autrement dit, day 1), and join the ideas with d’abord, ensuite, enfin. A good summary of a 150-word text is three or four sentences.', 'Tuần 32 đã cho bạn cách tóm tắt một bài báo tin tức (ai, gì, khi nào, ở đâu). Văn bản giải thích thì khác: tìm một ý chính cho mỗi đoạn, diễn đạt lại (autrement dit, ngày 1), và nối các ý bằng d’abord, ensuite, enfin. Bản tóm tắt tốt cho một văn bản 150 từ là ba hoặc bốn câu.') },
        ]),
        mcq('w39d03-g-e1', 'grammar', 'summary', L('« Le Mont est célèbre pour ses marées. Par exemple, la mer peut monter de quatorze mètres. » The second sentence is…', '« Le Mont est célèbre pour ses marées. Par exemple, la mer peut monter de quatorze mètres. » Câu thứ hai là…'), ['the main idea', 'an example', 'the conclusion'], 1, L('par exemple announces an example — cut it in a summary.', 'par exemple báo hiệu một ví dụ — bỏ đi khi tóm tắt.'), { optionsVi: ['ý chính', 'một ví dụ', 'kết luận'] }),
        mcq('w39d03-g-e2', 'grammar', 'summary', L('What goes into a summary?', 'Điều gì được đưa vào bản tóm tắt?'), ['Every date of the text', 'Your opinion of the text', 'The main ideas, in your own words'], 2, L('Main ideas, rephrased; no list of details, no opinion.', 'Ý chính, được diễn đạt lại; không liệt kê chi tiết, không ý kiến riêng.'), { optionsVi: ['Mọi ngày tháng trong văn bản', 'Ý kiến của bạn về văn bản', 'Các ý chính, bằng lời của bạn'] }),
        match('w39d03-g-e3', 'grammar', 'summary', L('Match each signpost with its job.', 'Nối mỗi từ chỉ dẫn với chức năng của nó.'),
          [['par exemple', L('an example', 'một ví dụ')], ['autrement dit', L('the same idea, rephrased', 'cùng ý, diễn đạt lại')], ['d’abord… ensuite', L('the order of ideas', 'thứ tự các ý')], ['en résumé', L('a summary', 'tóm tắt')]],
          L('Examples are cut; the others help you build the summary.', 'Ví dụ bị bỏ; những từ còn lại giúp bạn xây dựng bản tóm tắt.')),
      ],
    },
    {
      id: 'w39d03-read', type: 'reading', skill: 'reading', minutes: { 45: 20, 60: 27 }, outcomes: ['o-main-idea', 'o-summary-b1'],
      title: L('Reading: a guide, a blog, two drafts', 'Đọc: một cuốn sách hướng dẫn, một blog, hai bản nháp'),
      steps: [
        { id: 'w39d03-r-text1', kind: 'reading', heading: L('Minh’s source — « Le Mont-Saint-Michel, entre terre et mer »', 'Nguồn của Minh — « Mont-Saint-Michel, giữa đất và biển »'), words: 119, origin: 'original',
          intro: L('Wednesday 21 July. Minh borrows a guide at the médiathèque and copies this page into his notebook.', 'Thứ tư, ngày 21 tháng bảy. Minh mượn một cuốn sách hướng dẫn ở thư viện và chép trang này vào vở.'),
          paras: [
            'Le Mont-Saint-Michel est un petit {{rocher|a-rocher}} dans une baie, entre la Normandie et la Bretagne. Il est célèbre pour ses marées, parmi les plus fortes d’Europe. Pendant les grandes marées, la mer entoure le Mont : il redevient une île.',
            'Au {{sommet|a-sommet}} du rocher, il y a une abbaye. Selon la tradition, l’histoire commence en 708 : un {{évêque|a-eveque}} construit une petite église pour saint Michel. Au Moyen Âge, des milliers de pèlerins viennent à pied, à travers la baie. Le chemin est dangereux : on dit que la mer monte {{« à la vitesse d’un cheval au galop »|a-galop}}.',
            'Aujourd’hui, le Mont est {{inscrit au patrimoine mondial|a-inscrit}} de l’UNESCO, depuis 1979, et des millions de {{visiteurs|a-visiteurs}} y viennent chaque année.'],
          annotations: {
            'a-rocher': { fr: 'un rocher', en: 'a rock (a big one)', vi: 'tảng đá lớn, mỏm đá', note: null },
            'a-sommet': { fr: 'le sommet', en: 'the top, the summit', vi: 'đỉnh', note: null },
            'a-eveque': { fr: 'un évêque', en: 'a bishop', vi: 'giám mục', note: null },
            'a-galop': { fr: 'à la vitesse d’un cheval au galop', en: 'as fast as a galloping horse (a famous exaggeration)', vi: 'nhanh như ngựa phi (một câu nói phóng đại nổi tiếng)', note: null },
            'a-visiteurs': { fr: 'un visiteur, une visiteuse', en: 'a visitor', vi: 'du khách, khách tham quan', note: null },
            'a-inscrit': { fr: 'inscrit au patrimoine mondial', en: 'listed as World Heritage', vi: 'được ghi danh là di sản thế giới', note: null } } },
        mcq('w39d03-r-q1', 'reading', 'summary', L('What is the main idea of paragraph 1?', 'Ý chính của đoạn 1 là gì?'), ['The Mont is a rock in a bay, famous for its tides', 'The abbey dates from 708', 'There are millions of visitors'], 0, L('The first sentences: the place and its tides.', 'Những câu đầu: địa điểm và thủy triều.'), { optionsVi: ['Mont là một mỏm đá trong vịnh, nổi tiếng vì thủy triều', 'Tu viện có từ năm 708', 'Có hàng triệu du khách'] }),
        mcq('w39d03-r-q2', 'reading', 'culture', L('When does the Mont become an island again?', 'Khi nào Mont lại trở thành một hòn đảo?'), ['During the biggest tides', 'Every night', 'In winter only'], 0, L('Pendant les grandes marées, la mer entoure le Mont.', 'Vào những đợt triều lớn, biển bao quanh Mont.'), { optionsVi: ['Vào những đợt triều lớn', 'Mỗi đêm', 'Chỉ vào mùa đông'] }),
        mcq('w39d03-r-q3', 'reading', 'summary', L('In paragraph 2, « on dit que la mer monte à la vitesse d’un cheval au galop » is…', 'Ở đoạn 2, « người ta nói biển dâng nhanh như ngựa phi » là…'), ['the main idea', 'the conclusion', 'a detail — a famous saying, not a measurement'], 2, L('on dit que = people say: a saying that illustrates the danger.', 'on dit que = người ta nói: một câu nói minh họa sự nguy hiểm.'), { optionsVi: ['ý chính', 'kết luận', 'một chi tiết — câu nói nổi tiếng, không phải số đo'] }),
        mcq('w39d03-r-q4', 'reading', 'culture', L('Why did pilgrims come in the Middle Ages?', 'Vì sao người hành hương đến vào thời Trung Cổ?'), ['To see the abbey of saint Michel', 'To swim in the bay', 'To sell bread'], 0, L('une abbaye… une petite église pour saint Michel… des milliers de pèlerins.', 'một tu viện… một nhà thờ nhỏ cho thánh Michel… hàng nghìn người hành hương.'), { optionsVi: ['Để viếng tu viện thánh Michel', 'Để bơi trong vịnh', 'Để bán bánh mì'] }),
        text('w39d03-r-q5', 'reading', 'culture', L('Since which year has the Mont been on UNESCO’s World Heritage list? (digits)', 'Mont được ghi danh di sản thế giới UNESCO từ năm nào? (chữ số)'), ['1979'], L('depuis 1979.', 'từ năm 1979.')),
        { id: 'w39d03-r-text2', kind: 'reading', heading: L('Le blog de la classe — « Des nouvelles de Bretagne n° 2 »', 'Blog của lớp — « Tin tức từ Bretagne số 2 »'), words: 141, origin: 'original',
          intro: L('The same evening Mme Dubois posts from Brittany. She has read Hugo’s post about the médiathèque talks.', 'Tối cùng ngày, cô Dubois đăng bài từ Bretagne. Cô đã đọc bài của Hugo về các buổi thuyết trình ở thư viện.'),
          paras: [
            'Chers tous,',
            'J’ai lu sur le blog la grande nouvelle : vous préparez des exposés pour la médiathèque. Bravo ! Ici, en Bretagne, j’ai vu les {{alignements de Carnac|a-carnac}} : près de trois mille {{menhirs|a-menhir}}, dressés par des hommes il y a des milliers d’années. Personne ne sait vraiment pourquoi. Samedi soir, j’ai dansé à un {{fest-noz|a-festnoz}}, une grande fête bretonne avec de la musique traditionnelle. Depuis 2012, le fest-noz fait partie du {{patrimoine immatériel|a-immateriel}} de l’UNESCO.',
            'Minh, j’ai une question pour vous : le Mont-Saint-Michel, il est en Normandie ou en Bretagne ? Les Bretons disent en riant : {{« Le Couesnon, dans sa folie, a mis le Mont en Normandie. »|a-couesnon}} Le Couesnon, c’est la rivière entre les deux régions !',
            'Mon conseil pour vos exposés : une idée principale par partie, et un exemple pour chaque idée. Le reste, coupez-le !',
            'Claire Dubois'],
          annotations: {
            'a-carnac': { fr: 'les alignements de Carnac', en: 'the stone rows of Carnac (south Brittany)', vi: 'những hàng đá dựng ở Carnac (nam Bretagne)', note: null },
            'a-immateriel': { fr: 'le patrimoine culturel immatériel', en: 'intangible cultural heritage (traditions, music, know-how)', vi: 'di sản văn hóa phi vật thể (truyền thống, âm nhạc, bí quyết)', note: null },
            'a-menhir': { fr: 'un menhir', en: 'a standing stone (a Breton word: « long stone »)', vi: 'cự thạch, đá dựng đứng (từ gốc Breton: « đá dài »)', note: null },
            'a-festnoz': { fr: 'un fest-noz', en: 'a Breton night festival of traditional dance and music', vi: 'lễ hội đêm của người Breton, với nhạc và điệu nhảy truyền thống', note: null },
            'a-couesnon': { fr: '« Le Couesnon, dans sa folie, a mis le Mont en Normandie. »', en: '“The Couesnon, in its madness, put the Mont in Normandy.” (a mis = passé composé of mettre, to put; the river once changed its course)', vi: '« Dòng Couesnon, trong cơn điên của nó, đã đặt Mont vào Normandie. » (a mis = passé composé của mettre, đặt; con sông từng đổi dòng)', note: null } } },
        mcq('w39d03-r-q6', 'reading', 'culture', L('What did Mme Dubois see at Carnac?', 'Cô Dubois đã thấy gì ở Carnac?'), ['A castle', 'An abbey on a rock', 'Nearly three thousand standing stones'], 2, L('près de trois mille menhirs — and nobody really knows why they are there.', 'gần ba nghìn cự thạch — và không ai thực sự biết vì sao chúng ở đó.'), { optionsVi: ['Một lâu đài', 'Một tu viện trên mỏm đá', 'Gần ba nghìn cự thạch'] }),
        mcq('w39d03-r-q7', 'reading', 'culture', L('What is a fest-noz?', 'Fest-noz là gì?'), ['A Breton night festival with traditional music and dance', 'A pancake', 'A boat race'], 0, L('une grande fête bretonne avec de la musique traditionnelle — UNESCO heritage since 2012.', 'một lễ hội lớn của người Breton với nhạc truyền thống — di sản UNESCO từ 2012.'), { optionsVi: ['Lễ hội đêm của người Breton với nhạc và điệu nhảy truyền thống', 'Một loại bánh crêpe', 'Một cuộc đua thuyền'] }),
        mcq('w39d03-r-q8', 'reading', 'culture', L('Where is the Mont-Saint-Michel, according to the Breton saying?', 'Theo câu nói của người Breton, Mont-Saint-Michel ở đâu?'), ['In Brittany', 'In Normandy — because of the river Couesnon', 'In the sea'], 1, L('le Couesnon… a mis le Mont en Normandie: the river is the border, and the Mont is on the Norman side.', 'dòng Couesnon… đã đặt Mont vào Normandie: con sông là ranh giới, và Mont nằm ở phía Normandie.'), { optionsVi: ['Ở Bretagne', 'Ở Normandie — vì dòng sông Couesnon', 'Ở giữa biển'] }),
        mcq('w39d03-r-q9', 'reading', 'summary', L('Mme Dubois’s advice for the talks:', 'Lời khuyên của cô Dubois cho các bài thuyết trình:'), ['One main idea per part, one example per idea, cut the rest', 'Many examples for each idea', 'Read the guide aloud'], 0, L('une idée principale par partie, et un exemple pour chaque idée. Le reste, coupez-le !', 'mỗi phần một ý chính, mỗi ý một ví dụ. Phần còn lại, cắt đi!'), { optionsVi: ['Mỗi phần một ý chính, mỗi ý một ví dụ, cắt phần còn lại', 'Nhiều ví dụ cho mỗi ý', 'Đọc to cuốn sách hướng dẫn'] }),
        { id: 'w39d03-r-text3', kind: 'reading', heading: L('Minh’s two drafts for the programme', 'Hai bản nháp của Minh cho chương trình'), words: 89, origin: 'original',
          intro: L('Thursday morning Minh shows Hugo two versions of his five-line summary.', 'Sáng thứ năm, Minh cho Hugo xem hai phiên bản bản tóm tắt năm dòng của mình.'),
          paras: [
            'Version A : Le Mont-Saint-Michel est un petit rocher dans une baie, entre la Normandie et la Bretagne. Il est célèbre pour ses marées, parmi les plus fortes d’Europe. Selon la tradition, l’histoire commence en 708 : un évêque construit une petite église.',
            'Version B : Dans son exposé, Minh présente le Mont-Saint-Michel. D’abord, un rocher que la mer entoure pendant les grandes marées. Ensuite, une abbaye où les pèlerins viennent depuis le Moyen Âge. Enfin, une question : Normandie ou Bretagne ? Autrement dit, une île, une histoire et un débat !'],
          annotations: {} },
        mcq('w39d03-r-q10', 'reading', 'summary', L('Which version is the better summary?', 'Phiên bản nào là bản tóm tắt tốt hơn?'), ['Version A', 'Version B'], 1, L('B keeps one main idea per part, rephrases, and links with d’abord, ensuite, enfin.', 'B giữ một ý chính cho mỗi phần, diễn đạt lại, và nối bằng d’abord, ensuite, enfin.'), { optionsVi: ['Phiên bản A', 'Phiên bản B'] }),
        mcq('w39d03-r-q11', 'reading', 'summary', L('What is the problem with version A?', 'Phiên bản A có vấn đề gì?'), ['It has an opinion', 'It is in English', 'It copies the guide’s sentences and keeps details'], 2, L('A copies the source word for word and stops at 708: no rephrasing, no plan.', 'A chép nguyên văn nguồn và dừng ở năm 708: không diễn đạt lại, không có dàn ý.'), { optionsVi: ['Nó có ý kiến riêng', 'Nó viết bằng tiếng Anh', 'Nó chép câu của sách hướng dẫn và giữ chi tiết'] }),
      ],
    },
    {
      id: 'w39d03-produce', type: 'production', skill: 'writing', minutes: { 45: 7, 60: 9 }, outcomes: ['o-summary-b1'],
      title: L('Writing: summarise the blog post', 'Viết: tóm tắt bài blog'),
      steps: [
        { id: 'w39d03-w1', kind: 'write', skill: 'writing',
          prompt: L('Summarise Mme Dubois’s blog post in three or four sentences (35–50 words): one main idea per paragraph, in your own words, no examples. Start with « Dans son message, Mme Dubois… ».', 'Tóm tắt bài blog của cô Dubois trong ba hoặc bốn câu (35–50 từ): mỗi đoạn một ý chính, bằng lời của bạn, không ví dụ. Bắt đầu bằng « Dans son message, Mme Dubois… ».'),
          model: 'Dans son message, Mme Dubois raconte d’abord ce qu’elle a vu en Bretagne : des pierres très anciennes et une fête traditionnelle. Ensuite, elle pose une question à Minh sur la région du Mont-Saint-Michel. Enfin, elle donne un conseil pour les exposés : peu d’idées, mais claires.',
          hints: [{ re: "(?<![a-zà-ÿœ])dans son message(?![a-zà-ÿœ])", label: L('The opening.', 'Câu mở đầu.'), miss: L('Start with « Dans son message, Mme Dubois… ».', 'Bắt đầu bằng « Dans son message, Mme Dubois… ».') },
            { re: "(?<![a-zà-ÿœ])(d[’']abord|ensuite|enfin)(?![a-zà-ÿœ])", label: L('Linking words.', 'Từ nối.'), miss: L('Link the ideas with d’abord, ensuite, enfin.', 'Nối các ý bằng d’abord, ensuite, enfin.') }],
          checklist: [L('No dates or numbers: they are details.', 'Không ngày tháng hay con số: đó là chi tiết.'), L('No opinion of your own.', 'Không có ý kiến riêng.'), L('35–50 words.', '35–50 từ.')] },
      ],
    },
    {
      id: 'w39d03-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 6, 60: 8 }, outcomes: ['o-main-idea'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        mcq('w39d03-c1', 'vocabulary', 'culture', L('Au …, des pèlerins traversent la baie à pied.', 'Vào thời …, những người hành hương đi bộ băng qua vịnh.'), ['Moyen Âge', 'marée', 'sommet'], 0, L('au Moyen Âge = in the Middle Ages.', 'au Moyen Âge = vào thời Trung Cổ.'), { optionsVi: ['Trung Cổ', 'thủy triều', 'đỉnh'] }),
        mcq('w39d03-c2', 'grammar', 'demonstratives', L('Review from day 1: Les deux versions de Minh ? Hugo préfère … qui est la plus claire.', 'Ôn ngày 1: Hai phiên bản của Minh? Hugo thích … rõ ràng hơn.'), ['celui', 'celle', 'ceux'], 1, L('la version (f. sing.) → celle qui…', 'la version (giống cái số ít) → celle qui…')),
        text('w39d03-c3', 'vocabulary', 'summary', L('Complete: une idée ___ (main)', 'Hoàn thành: une idée ___ (chính)'), ['principale'], L('une idée principale (feminine).', 'une idée principale (giống cái).'), { frame: 'une idée ___' }),
        mcq('w39d03-c4', 'grammar', 'summary', L('In a summary, a list of dates is…', 'Trong bản tóm tắt, một danh sách ngày tháng là…'), ['essential', 'the title', 'a detail to cut'], 2, L('Dates and numbers are details: cut them.', 'Ngày tháng và con số là chi tiết: bỏ đi.'), { optionsVi: ['thiết yếu', 'tiêu đề', 'một chi tiết cần bỏ'] }),
      ],
    },
  ],
};

day.provenance.created = '2026-12-01';

day.provenance.created = '2026-12-01';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-12-01', by: 'Claude (AI acting as French teacher) + automated QA', notes: "Main idea vs secondary ideas vs examples, and summarising an explanatory text: the Mont-Saint-Michel guide page, Mme Dubois's « Des nouvelles de Bretagne n° 2 » (Carnac, the fest-noz, the Couesnon saying) and Minh's two drafts. Review: a past reporting frame with a present clause (« Hugo a écrit que vous préparez » — backshift untaught) rewritten; the fest-noz sentence fixed (elle → le fest-noz; patrimoine immatériel glossed; danser à un fest-noz); a marée example that contradicted the reading (the Mont is an island only at the big tides) rewritten; « en mars, la mer monte de quatorze mètres » softened to peut monter; menhirs dressés; Vietnamese tide terms (nước lớn / nước ròng); lors, plusieurs and découvertes replaced (untaught); answers rebalanced from 69%." };

module.exports = day;
