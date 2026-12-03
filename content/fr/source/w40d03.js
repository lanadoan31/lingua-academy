// Week 40 · Day 3 — B1 milestone week, integration day 3 (reading): the four questions a B1 reader asks any text — who writes to whom, the main idea, fact or opinion, the author's intention — and the small words that point back (en, y, celui, dont). Three texts: Mme Dubois's « Des nouvelles de Bretagne n° 3 » (Saint-Malo, Jacques Cartier, the marinière and its legend), Thu's email from the Panthéon, and the Petit Journal's summer news. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-mariniere', fr: 'marinière', pos: 'noun', gender: 'f', article: 'la', plural: 'marinières', ipa: 'ma.ʁi.njɛʁ', en: 'the Breton striped top', vi: 'áo sọc thủy thủ (áo sọc Bretagne)',
    ex: { fr: 'Elle porte une marinière bleue et blanche.', en: 'She is wearing a blue and white striped top.', vi: 'Cô ấy mặc một chiếc áo sọc thủy thủ xanh trắng.' }, note: L('From marin (sailor). A classic of French fashion.', 'Từ marin (thủy thủ). Một món kinh điển của thời trang Pháp.') },
  { id: 'v-rayure', fr: 'rayure', pos: 'noun', gender: 'f', article: 'la', plural: 'rayures', ipa: 'ʁɛ.jyʁ', en: 'stripe', vi: 'sọc, vằn',
    ex: { fr: 'Un maillot à rayures.', en: 'A striped top.', vi: 'Một chiếc áo sọc.' }, note: L('à rayures = striped.', 'à rayures = có sọc.') },
  { id: 'v-marin', fr: 'marin', pos: 'noun', gender: 'm', article: 'le', plural: 'marins', ipa: 'ma.ʁɛ̃', en: 'sailor', vi: 'thủy thủ',
    ex: { fr: 'Les marins bretons partaient pour de longs mois.', en: 'Breton sailors used to leave for long months.', vi: 'Các thủy thủ xứ Bretagne thường ra khơi hàng tháng trời.' }, note: L('la Marine (capital M) = the Navy.', 'la Marine (viết hoa M) = Hải quân.') },
  { id: 'v-mode', fr: 'mode', pos: 'noun', gender: 'f', article: 'la', plural: 'modes', ipa: 'mɔd', en: 'fashion', vi: 'thời trang',
    ex: { fr: 'Paris est une capitale de la mode.', en: 'Paris is a capital of fashion.', vi: 'Paris là một kinh đô thời trang.' }, note: L('à la mode = fashionable. Careful: le mode (masculine) = the mode, the way (le mode d’emploi = the instructions).', 'à la mode = hợp thời trang. Cẩn thận: le mode (giống đực) = cách thức (le mode d’emploi = hướng dẫn sử dụng).') },
  { id: 'v-auteur', fr: 'auteur', pos: 'noun', gender: 'm', article: 'l’', plural: 'auteurs', ipa: 'o.tœʁ', en: 'author, writer (of a text)', vi: 'tác giả',
    ex: { fr: 'Quelle est l’intention de l’auteur ?', en: 'What is the author’s intention?', vi: 'Ý định của tác giả là gì?' }, note: L('For a woman, today you will read une autrice or une auteure.', 'Với phụ nữ, ngày nay bạn sẽ đọc thấy une autrice hoặc une auteure.') },
  { id: 'v-intention', fr: 'intention', pos: 'noun', gender: 'f', article: 'l’', plural: 'intentions', ipa: 'ɛ̃.tɑ̃.sjɔ̃', en: 'intention, purpose', vi: 'ý định, mục đích',
    ex: { fr: 'Son intention est de nous faire rire.', en: 'Her intention is to make us laugh.', vi: 'Ý định của cô ấy là làm chúng ta cười.' }, note: L('avoir l’intention de + infinitive = to intend to.', 'avoir l’intention de + nguyên thể = có ý định.') },
  { id: 'v-idee-recue', fr: 'idée reçue', pos: 'noun', gender: 'f', article: 'l’', plural: 'idées reçues', ipa: 'i.de ʁə.sy', en: 'a received idea, a common misconception', vi: 'quan niệm sai phổ biến',
    ex: { fr: 'C’est une idée reçue : les Français ne portent pas tous un béret !', en: 'It’s a misconception: French people don’t all wear a beret!', vi: 'Đó là quan niệm sai: không phải người Pháp nào cũng đội mũ nồi!' }, note: L('Literally « a received idea »: something everyone repeats without checking.', 'Nghĩa đen « một ý được tiếp nhận »: điều ai cũng nhắc lại mà không kiểm tra.') },
  { id: 'v-legende', fr: 'légende', pos: 'noun', gender: 'f', article: 'la', plural: 'légendes', ipa: 'le.ʒɑ̃d', en: 'legend (also: a caption under a picture)', vi: 'truyền thuyết (cũng: chú thích dưới ảnh)',
    ex: { fr: 'C’est une jolie légende, rien de plus.', en: 'It’s a pretty legend, nothing more.', vi: 'Đó là một truyền thuyết đẹp, không hơn.' }, note: null },
];

const day = {
  ...meta(40, 3, 'b1', L('Reading like a B1: who, what, fact or legend?', 'Đọc như người B1: ai, cái gì, sự thật hay truyền thuyết?')),
  prerequisites: ['fr-b1-w40-d02'],
  outcomes: [
    { id: 'o-read-b1', ...L('Find who writes to whom, the main idea, facts and opinions, and the author’s intention in a text.', 'Tìm ra ai viết cho ai, ý chính, sự thật và ý kiến, và ý định của tác giả trong một văn bản.') },
    { id: 'o-reference', ...L('Follow the small words that point back: en, y, celui, dont, le / la.', 'Theo dõi các từ nhỏ chỉ ngược lại: en, y, celui, dont, le / la.') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w40d03-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 5, 60: 7 }, outcomes: ['o-read-b1'],
      title: L('New words: fashion, legends and authors', 'Từ mới: thời trang, truyền thuyết và tác giả'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w40d03-v-match', 'vocabulary', 'culture', L('Match each word with its meaning.', 'Nối mỗi từ với nghĩa của nó.'),
          [['la marinière', L('the striped top', 'áo sọc thủy thủ')], ['la rayure', L('stripe', 'sọc')], ['le marin', L('sailor', 'thủy thủ')], ['la mode', L('fashion', 'thời trang')],
           ['l’auteur', L('author', 'tác giả')], ['l’idée reçue', L('misconception', 'quan niệm sai phổ biến')], ['la légende', L('legend', 'truyền thuyết')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w40d03-v-e1', 'vocabulary', 'culture', L('« Tous les Français mangent des escargots tous les jours. » This is…', '« Người Pháp nào cũng ăn ốc sên mỗi ngày. » Đây là…'), ['a fact', 'an idée reçue', 'a recipe'], 1, L('Something everyone repeats without checking: une idée reçue.', 'Điều ai cũng nhắc lại mà không kiểm tra: une idée reçue.'), { optionsVi: ['một sự thật', 'một quan niệm sai phổ biến', 'một công thức nấu ăn'] }),
      ],
    },
    {
      id: 'w40d03-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 7, 60: 9 }, outcomes: ['o-read-b1', 'o-reference'],
      title: L('Strategy: four questions for any text', 'Chiến lược: bốn câu hỏi cho mọi văn bản'),
      grammarTopic: { id: 'g-read-b1', level: 'b1', title: L('Reading like a B1: who and to whom, main idea, fact or opinion, intention; following en, y, celui, dont', 'Đọc như người B1: ai và gửi ai, ý chính, sự thật hay ý kiến, ý định; theo dõi en, y, celui, dont') },
      steps: [
        info('w40d03-g-i1', L('Four questions, then the small words', 'Bốn câu hỏi, rồi đến các từ nhỏ'), [
          { t: 'objective', text: L('Since week 25 you have read opinions, stories, news, letters and explanations. A B1 reader asks the same four questions every time — before the details.', 'Từ tuần 25 bạn đã đọc ý kiến, câu chuyện, tin tức, thư từ và bài giải thích. Người đọc B1 luôn đặt bốn câu hỏi giống nhau — trước khi đi vào chi tiết.') },
          { t: 'table', head: [L('Question', 'Câu hỏi'), L('Clues', 'Dấu hiệu'), L('Week', 'Tuần')], rows: [
            [L('Who writes to whom?', 'Ai viết cho ai?'), L('tu or vous, Chers tous / Coucou, Bises / Cordialement', 'tu hay vous, Chers tous / Coucou, Bises / Cordialement'), '34'],
            [L('What is the main idea?', 'Ý chính là gì?'), L('the title, the first and last sentences of each paragraph', 'tiêu đề, câu đầu và câu cuối mỗi đoạn'), '39'],
            [L('Fact or opinion?', 'Sự thật hay ý kiến?'), L('dates and numbers vs à mon avis, je trouve que, il faudrait', 'ngày tháng, con số với à mon avis, je trouve que, il faudrait'), '25'],
            [L('Why was it written?', 'Viết ra để làm gì?'), L('to inform, to tell, to convince, to make us laugh', 'để thông tin, để kể, để thuyết phục, để gây cười'), '32, 38']] },
          { t: 'p', text: L('Then follow the small words that point back to something already said: en (de + it), y (à + it, or there), celui / celle (the one), dont (of which, whose), le / la / les (it, them). A wrong arrow and you misread the sentence.', 'Sau đó theo dõi các từ nhỏ chỉ ngược về điều đã nói: en (de + nó), y (à + nó, hoặc ở đó), celui / celle (cái đó), dont (mà… của nó), le / la / les (nó, chúng). Chỉ sai mũi tên là bạn hiểu sai câu.') },
          { t: 'p', text: L('Culture: a legend is not a lie, but it is not a fact either. Today, French schools teach pupils to ask « Qui le dit ? » (who says so?) about what they read — in the spirit of the Enlightenment philosophers, who wanted to examine ideas with reason.', 'Văn hóa: truyền thuyết không phải lời nói dối, nhưng cũng không phải sự thật. Ngày nay, trường học Pháp dạy học sinh hỏi « Qui le dit ? » (ai nói thế?) về những gì các em đọc — theo tinh thần của các triết gia thời Khai sáng, những người muốn xem xét các ý tưởng bằng lý trí.') },
        ]),
        mcq('w40d03-g-e1', 'reading', 'b1-review', L('« À mon avis, il faudrait changer cette phrase. » This is…', '« Theo tôi, nên thay đổi câu này. » Đây là…'), ['a fact', 'an opinion'], 1, L('à mon avis + il faudrait → an opinion.', 'à mon avis + il faudrait → một ý kiến.'), { optionsVi: ['một sự thật', 'một ý kiến'] }),
        mcq('w40d03-g-e2', 'reading', 'b1-review', L('« En 1534, Jacques Cartier est parti de Saint-Malo. » This is…', '« Năm 1534, Jacques Cartier khởi hành từ Saint-Malo. » Đây là…'), ['an opinion', 'a fact', 'a legend'], 1, L('A date and an event that can be checked → a fact.', 'Một ngày tháng và một sự việc kiểm tra được → sự thật.'), { optionsVi: ['một ý kiến', 'một sự thật', 'một truyền thuyết'] }),
        mcq('w40d03-g-e3', 'grammar', 'relatives', L('« C’est une ville dont je rêve depuis longtemps. » — dont replaces…', '« C’est une ville dont je rêve depuis longtemps. » (Đó là một thành phố mà tôi mơ đến từ lâu.) — dont thay cho…'), ['cette ville (direct object)', 'à cette ville', 'de cette ville (rêver de)'], 2, L('rêver de quelque chose → dont.', 'rêver de quelque chose → dont.'), { optionsVi: ['cette ville (bổ ngữ trực tiếp)', 'à cette ville', 'de cette ville (rêver de)'] }),
        mcq('w40d03-g-e4', 'grammar', 'object-pronouns', L('« Saint-Malo ? J’y suis allée en 2019. » — y means…', '« Saint-Malo ? J’y suis allée en 2019. » — y nghĩa là…'), ['there, in Saint-Malo', 'some of it', 'to her'], 0, L('y = à / dans + a place already named.', 'y = à / dans + một nơi đã nhắc tới.'), { optionsVi: ['ở đó, ở Saint-Malo', 'một ít trong đó', 'cho cô ấy'] }),
      ],
    },
    {
      id: 'w40d03-read', type: 'reading', skill: 'reading', minutes: { 45: 22, 60: 29 }, outcomes: ['o-read-b1', 'o-reference'],
      title: L('Reading: a blog, an email, a newspaper', 'Đọc: một blog, một email, một tờ báo'),
      steps: [
        { id: 'w40d03-r-text1', kind: 'reading', heading: L('Le blog de la classe — « Des nouvelles de Bretagne n° 3 »', 'Blog của lớp — « Tin từ Bretagne số 3 »'), words: 157, origin: 'original',
          intro: L('Wednesday 28 July. Mme Dubois writes from Saint-Malo, on the north coast of Brittany.', 'Thứ tư, ngày 28 tháng bảy. Cô Dubois viết từ Saint-Malo, trên bờ biển phía bắc vùng Bretagne.'),
          paras: [
            'Chers tous,',
            'Je vous écris de Saint-Malo, la {{cité corsaire|a-corsaire}}. Ce matin, j’ai fait le tour de la ville sur les {{remparts|a-remparts}}. C’est d’ici que Jacques Cartier est parti en 1534 vers le Canada. À {{marée basse|a-maree-basse}}, on peut même aller à pied jusqu’à une petite île, le Grand Bé, où se trouve la {{tombe|a-tombe}} de l’écrivain Chateaubriand.',
            'Au marché, j’ai acheté une marinière. Ce {{maillot|a-maillot}} à rayures était le {{vêtement|a-vetement}} des marins bretons ; en 1858, la Marine l’a choisi pour ses {{uniformes|a-uniformes}}. On dit qu’il a vingt et une rayures, une pour chaque victoire de Napoléon : c’est une jolie légende, rien de plus. Plus tard, Coco Chanel en a porté une, et la marinière est devenue à la mode.',
            'Et mon bilan à moi ? Depuis avril, j’apprends une phrase vietnamienne par jour. Mon point faible : les tons ! À vous maintenant : j’attends vos réponses avant samedi.',
            'Claire Dubois'],
          annotations: {
            'a-corsaire': { fr: 'la cité corsaire', en: 'the corsair city: Saint-Malo’s nickname, from the privateers who sailed from its port for the king', vi: 'thành phố của các corsaire: biệt danh của Saint-Malo, từ những thuyền trưởng tư nhân được nhà vua cho phép tấn công tàu địch, ra khơi từ cảng này', note: null },
            'a-remparts': { fr: 'les remparts', en: 'the city walls', vi: 'tường thành', note: null },
            'a-maree-basse': { fr: 'à marée basse', en: 'at low tide', vi: 'lúc thủy triều xuống', note: L('la marée: week 39 (the Mont-Saint-Michel).', 'la marée: tuần 39 (Mont-Saint-Michel).') },
            'a-tombe': { fr: 'la tombe', en: 'the grave', vi: 'ngôi mộ', note: null },
            'a-maillot': { fr: 'un maillot', en: 'a (knitted) top, a jersey', vi: 'áo thun dệt kim', note: null },
            'a-vetement': { fr: 'un vêtement', en: 'a piece of clothing', vi: 'một món quần áo', note: null },
            'a-uniformes': { fr: 'un uniforme', en: 'a uniform', vi: 'đồng phục', note: null } } },
        mcq('w40d03-r-q1', 'reading', 'b1-review', L('Who writes to whom, and how can you tell?', 'Ai viết cho ai, và làm sao bạn biết?'), ['A teacher to her learners: Chers tous, vous, her name', 'A tourist guide to visitors', 'A student to her teacher'], 0, L('Chers tous… Je vous écris… Claire Dubois.', 'Chers tous… Je vous écris… Claire Dubois.'), { optionsVi: ['Một cô giáo gửi học viên: Chers tous, vous, tên cô', 'Một hướng dẫn viên gửi du khách', 'Một học viên gửi cô giáo'] }),
        mcq('w40d03-r-q2', 'reading', 'culture', L('What happened in Saint-Malo in 1534?', 'Điều gì đã xảy ra ở Saint-Malo năm 1534?'), ['Chateaubriand was born there', 'Jacques Cartier left from there for Canada', 'The Navy chose the marinière'], 1, L('C’est d’ici que Jacques Cartier est parti en 1534 vers le Canada.', 'Chính từ đây Jacques Cartier đã ra đi năm 1534 về phía Canada.'), { optionsVi: ['Chateaubriand sinh ra ở đó', 'Jacques Cartier khởi hành từ đó đi Canada', 'Hải quân chọn áo sọc thủy thủ'] }),
        mcq('w40d03-r-q3', 'reading', 'culture', L('Where does the marinière come from?', 'Áo sọc thủy thủ có nguồn gốc từ đâu?'), ['From Coco Chanel’s first shop', 'From Napoléon’s army', 'From Breton sailors; the Navy chose it in 1858'], 2, L('le vêtement des marins bretons ; en 1858, la Marine l’a choisi.', 'quần áo của thủy thủ Bretagne; năm 1858, Hải quân chọn nó.'), { optionsVi: ['Từ cửa hàng đầu tiên của Coco Chanel', 'Từ quân đội của Napoléon', 'Từ thủy thủ Bretagne; Hải quân chọn nó năm 1858'] }),
        mcq('w40d03-r-q4', 'reading', 'b1-review', L('« Une rayure pour chaque victoire de Napoléon » — for Mme Dubois, this is…', '« Mỗi sọc cho một chiến thắng của Napoléon » — với cô Dubois, đây là…'), ['a proven fact', 'a pretty legend, nothing more', 'her own opinion about fashion'], 1, L('On dit que… c’est une jolie légende, rien de plus. « On dit » is a warning sign.', 'On dit que… đó là một truyền thuyết đẹp, không hơn. « On dit » là dấu hiệu cảnh báo.'), { optionsVi: ['một sự thật đã được chứng minh', 'một truyền thuyết đẹp, không hơn', 'ý kiến riêng của cô về thời trang'] }),
        mcq('w40d03-r-q5', 'reading', 'object-pronouns', L('« Coco Chanel en a porté une » — en une means…', '« Coco Chanel en a porté une » — en une nghĩa là…'), ['one marinière', 'one victory', 'one sailor'], 0, L('en replaces de + marinière: one of them.', 'en thay cho de + marinière: một chiếc trong số đó.'), { optionsVi: ['một chiếc áo sọc thủy thủ', 'một chiến thắng', 'một thủy thủ'] }),
        mcq('w40d03-r-q6', 'reading', 'b1-review', L('What is the main intention of the post?', 'Ý định chính của bài đăng là gì?'), ['To sell marinières', 'To complain about the weather', 'To give news, share some culture and remind the class of the challenge'], 2, L('News, culture, then: À vous maintenant… avant samedi.', 'Tin tức, văn hóa, rồi: À vous maintenant… avant samedi.'), { optionsVi: ['Để bán áo sọc thủy thủ', 'Để phàn nàn về thời tiết', 'Để báo tin, chia sẻ văn hóa và nhắc lớp về thử thách'] }),
        { id: 'w40d03-r-text2', kind: 'reading', heading: L('Thu’s email — « Le Panthéon (et les grandes femmes) »', 'Email của Thu — « Điện Panthéon (và những người phụ nữ vĩ đại) »'), words: 124, origin: 'original',
          intro: L('The same evening, in Paris. Thu, Linh’s cousin, has two more days of work before her flight to Hanoi.', 'Cùng buổi tối, ở Paris. Thu, chị họ của Linh, còn hai ngày làm việc trước chuyến bay về Hà Nội.'),
          paras: [
            'Coucou Linh,',
            'Plus que deux jours de travail, et lundi, je serai à Hanoï ! Dimanche, je suis allée au Panthéon, dans le Quartier latin. Sur le monument, on lit : « Aux grands hommes la {{patrie reconnaissante|a-patrie}} ». Il y a Voltaire, Rousseau, Victor Hugo… mais aussi des femmes : Marie Curie y est entrée en 1995, Simone Veil en 2018 et {{Joséphine Baker en 2021|a-baker}}.',
            'Et les grandes femmes, alors ? (Oui, je sais : en français, une grande femme, c’est surtout une femme de grande taille !) À mon avis, il faudrait changer la phrase. Mon amie parisienne n’est pas d’accord : pour elle, c’est un morceau d’histoire. Bref, j’ai trouvé un sujet de débat pour le dîner avec Grand-mère !',
            'Garde-moi un bol de phở. Bisous,',
            'Thu'],
          annotations: {
            'a-baker': { fr: 'Joséphine Baker au Panthéon', en: 'a symbolic entry: her body stays in Monaco; the Panthéon has a memorial tomb (a cenotaph)', vi: 'một sự vinh danh mang tính biểu tượng: thi hài bà vẫn ở Monaco; điện Panthéon có một ngôi mộ tưởng niệm', note: null },
            'a-patrie': { fr: 'la patrie reconnaissante', en: 'the grateful homeland (the motto on the Panthéon, where France honours its great figures)', vi: 'tổ quốc biết ơn (dòng chữ trên điện Panthéon, nơi nước Pháp tôn vinh các vĩ nhân)', note: null } } },
        mcq('w40d03-r-q7', 'reading', 'b1-review', L('Which sentence is an opinion?', 'Câu nào là một ý kiến?'), ['Marie Curie est au Panthéon depuis 1995.', 'Le Panthéon est dans le Quartier latin.', 'Il faudrait changer la phrase.'], 2, L('Thu’s opinion: À mon avis, il faudrait…', 'Ý kiến của Thu: À mon avis, il faudrait…')),
        mcq('w40d03-r-q8', 'reading', 'description', L('Review from week 37: « une grande femme » usually means…', 'Ôn tuần 37: « une grande femme » thường có nghĩa là…'), ['a great woman', 'a tall woman', 'an old woman'], 1, L('Thu’s joke: une grande femme = une femme de grande taille. (un grand homme = a great man)', 'Câu đùa của Thu: une grande femme = một phụ nữ cao. (un grand homme = một vĩ nhân)'), { optionsVi: ['một người phụ nữ vĩ đại', 'một người phụ nữ cao', 'một người phụ nữ lớn tuổi'] }),
        mcq('w40d03-r-q9', 'reading', 'argument', L('How does Thu present the debate?', 'Thu trình bày cuộc tranh luận thế nào?'), ['Her opinion, then her friend’s opposite opinion with a reason', 'Only facts', 'Only her friend’s opinion'], 0, L('À mon avis… Mon amie n’est pas d’accord : pour elle… — two sides.', 'À mon avis… Bạn mình không đồng ý: với cô ấy… — hai phía.'), { optionsVi: ['Ý kiến của cô, rồi ý kiến ngược lại của bạn cô kèm lý do', 'Chỉ có sự thật', 'Chỉ có ý kiến của bạn cô'] }),
        mcq('w40d03-r-q10', 'reading', 'future', L('When will Thu be in Hanoi?', 'Khi nào Thu sẽ ở Hà Nội?'), ['On Sunday', 'Tomorrow', 'On Monday, 2 August'], 2, L('lundi, je serai à Hanoï — Monday 2 August.', 'lundi, je serai à Hanoï — thứ hai, ngày 2 tháng tám.'), { optionsVi: ['Chủ nhật', 'Ngày mai', 'Thứ hai, ngày 2 tháng tám'] }),
        { id: 'w40d03-r-text3', kind: 'reading', heading: L('Le Petit Journal du quartier — « L’été au quartier : trois bonnes nouvelles »', 'Báo khu phố — « Mùa hè ở khu phố: ba tin vui »'), words: 102, origin: 'original',
          intro: L('Wednesday’s local paper.', 'Tờ báo địa phương số thứ tư.'),
          paras: [
            'Bonne nouvelle pour les habitants : en août, la médiathèque sera ouverte tout l’après-midi. La {{mairie|a-mairie}} a donné son accord. Chaque mardi d’août à 16 h, un habitant y présentera en cinq minutes un « joyau » de la France : en tout, quatre exposés (le jardin de Monet, Versailles, le Mont-Saint-Michel et le gratin dauphinois). L’entrée est libre.',
            'Sur la place, la terrasse du café ouvre maintenant à 7 h, et une carafe d’eau est offerte à chaque client.',
            'Enfin, quarante propositions ont été déposées dans la boîte à idées du conseil de quartier. Le vote aura lieu en septembre, à la rentrée.'],
          annotations: { 'a-mairie': { fr: 'la mairie', en: 'the town hall', vi: 'tòa thị chính', note: null } } },
        mcq('w40d03-r-q11', 'reading', 'media', L('What is the main idea of the article?', 'Ý chính của bài báo là gì?'), ['The weather in August', 'Three pieces of good news for the summer in the neighbourhood', 'The results of the council vote'], 1, L('The title says it: trois bonnes nouvelles.', 'Tiêu đề đã nói: trois bonnes nouvelles.'), { optionsVi: ['Thời tiết tháng tám', 'Ba tin vui cho mùa hè ở khu phố', 'Kết quả bỏ phiếu của hội đồng'] }),
        mcq('w40d03-r-q12', 'reading', 'passive', L('« quarante propositions ont été déposées » — who put them in the box?', '« quarante propositions ont été déposées » — ai đã bỏ chúng vào hộp?'), ['The mairie', 'The article does not say (a passive without par)', 'The journalist'], 1, L('No par + agent: the doer is not named (we can guess: residents).', 'Không có par + tác nhân: người làm không được nêu (có thể đoán: cư dân).'), { optionsVi: ['Tòa thị chính', 'Bài báo không nói (bị động không có par)', 'Nhà báo'] }),
        mcq('w40d03-r-q13', 'reading', 'object-pronouns', L('« un habitant y présentera… » — y means…', '« un habitant y présentera… » — y nghĩa là…'), ['to the mairie', 'in September', 'at the médiathèque'], 2, L('y = à la médiathèque, the place just named.', 'y = ở thư viện, nơi vừa được nhắc tới.'), { optionsVi: ['cho tòa thị chính', 'vào tháng chín', 'ở thư viện'] }),
      ],
    },
    {
      id: 'w40d03-produce', type: 'production', skill: 'writing', minutes: { 45: 6, 60: 8 }, outcomes: ['o-read-b1'],
      title: L('Writing: a comment on the teacher’s blog', 'Viết: một bình luận trên blog của cô giáo'),
      steps: [
        { id: 'w40d03-w1', kind: 'write', skill: 'writing',
          prompt: L('Write a comment under Mme Dubois’s post (40–70 words). Use vous: thank her, react to one fact or legend from her post, and answer one of her three bilan questions.', 'Viết một bình luận dưới bài đăng của cô Dubois (40–70 từ). Dùng vous: cảm ơn cô, phản hồi về một sự thật hoặc truyền thuyết trong bài, và trả lời một trong ba câu hỏi tổng kết của cô.'),
          model: 'Chère Madame Dubois, merci pour vos nouvelles de Saint-Malo ! J’ai appris une chose : la Marine a choisi la marinière en 1858. Et la légende des rayures est très jolie, même si elle n’est pas vraie ! Mon bilan : en octobre, je ne lisais pas le journal ; aujourd’hui, je comprends presque tout le Petit Journal. Bonnes vacances, et bon courage avec les tons !',
          hints: [{ re: "(?<![a-zà-ÿœ])(vous|vos|votre)(?![a-zà-ÿœ])", label: L('vous to your teacher.', 'vous với cô giáo.'), miss: L('Use vous / votre / vos with your teacher.', 'Dùng vous / votre / vos với cô giáo.') },
            { re: "(?<![a-zà-ÿœ])merci(?![a-zà-ÿœ])", label: L('A thank-you.', 'Một lời cảm ơn.'), miss: L('Start by thanking her: Merci pour…', 'Bắt đầu bằng lời cảm ơn: Merci pour…') }],
          checklist: [L('vous from the first word to the last.', 'vous từ chữ đầu đến chữ cuối.'), L('One reaction to the post, one answer to the challenge.', 'Một phản hồi về bài đăng, một câu trả lời cho thử thách.'), L('40–70 words.', '40–70 từ.')] },
      ],
    },
    {
      id: 'w40d03-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 5, 60: 7 }, outcomes: ['o-reference'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        mcq('w40d03-c1', 'grammar', 'relatives', L('Review from week 33: La marinière est un vêtement … tout le monde parle.', 'Ôn tuần 33: La marinière est un vêtement … tout le monde parle. (Áo sọc thủy thủ là món đồ mà ai cũng nói đến.)'), ['que', 'dont', 'où'], 1, L('parler de quelque chose → dont.', 'parler de quelque chose → dont.')),
        mcq('w40d03-c2', 'grammar', 'reported-speech', L('Review from week 30: Thu writes « Je serai à Hanoï lundi. » Linh tells her mother: « Thu dit qu’elle … à Hanoï lundi. »', 'Ôn tuần 30: Thu viết « Je serai à Hanoï lundi. » Linh nói với mẹ: « Thu nói rằng chị ấy … ở Hà Nội thứ hai. »'), ['était', 'serai', 'sera'], 2, L('dire que (present) + the same tense; je → elle: elle sera.', 'dire que (hiện tại) + giữ nguyên thì; je → elle: elle sera.')),
        mcq('w40d03-c3', 'grammar', 'demonstratives', L('Review from week 39: Deux marinières : … de Saint-Malo est plus jolie.', 'Ôn tuần 39: Hai chiếc áo sọc: chiếc … Saint-Malo đẹp hơn.'), ['celui', 'celle', 'ceux'], 1, L('la marinière (f.) → celle de…', 'la marinière (giống cái) → celle de…')),
        text('w40d03-c4', 'vocabulary', 'culture', L('Complete: « C’est une jolie ___, rien de plus. » (legend)', 'Hoàn thành: « C’est une jolie ___, rien de plus. » (truyền thuyết)'), ['légende'], L('la légende.', 'la légende.'), { frame: 'C’est une jolie ___, rien de plus.' }),
        dictation('w40d03-c-dict1', 'Elle porte une marinière à rayures.', L('marinière [ma.ʁi.njɛʁ]; à rayures [a.ʁɛ.jyʁ].', 'marinière [ma.ʁi.njɛʁ]; à rayures [a.ʁɛ.jyʁ].')),
      ],
    },
  ],
};

day.provenance.created = '2026-12-01';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-12-01', by: 'Claude (AI acting as French teacher) + automated QA', notes: "Day 3: the four questions of a B1 reader (who to whom, main idea, fact or opinion, intention) and the small pointing words (en, y, celui, dont). Texts: Mme Dubois's « Des nouvelles de Bretagne n° 3 » from Saint-Malo (Jacques Cartier 1534, Chateaubriand on the Grand Bé, the marinière and the Navy in 1858, the 21-stripes legend, Chanel), Thu's Panthéon email (Marie Curie 1995, Simone Veil 2018, Joséphine Baker 2021 — symbolic, annotated as a cenotaph; « une grande femme »), the Petit Journal's summer news. Review: the writing model said the marinière comes from the Navy (it comes from Breton sailors) — fixed, plus an agreement slip; the article implied four talks every Tuesday — now one per Tuesday; corsaire translated as « hải tặc » (pirate) → licensed privateers; « Qui le dit ? » claim hedged; Mme Dubois's Vietnamese « depuis avril » (canon); béret example rephrased; idée reçue no longer glossed as « định kiến » (prejudice)." };

module.exports = day;
