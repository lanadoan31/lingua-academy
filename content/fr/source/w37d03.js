// Week 37 · Day 3 — Reading: contrast and comparison (alors que, tandis que, contrairement à, par rapport à) in travel and culture texts. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-alors-que', fr: 'alors que', pos: 'conjunction', ipa: 'a.lɔʁ kə', en: 'whereas, while (contrast)', vi: 'trong khi (đối lập)',
    ex: { fr: 'À Lyon, on dîne vers 20 h, alors que chez moi, on dîne à 18 h 30.', en: 'In Lyon people have dinner around 8 p.m., whereas at home we eat at 6:30.', vi: 'Ở Lyon, người ta ăn tối khoảng 20 giờ, trong khi ở nhà mình, cả nhà ăn lúc 18 giờ 30.' }, note: L('+ indicative. alors qu’ before a vowel.', '+ thức trình bày. alors qu’ trước nguyên âm.') },
  { id: 'v-tandis-que', fr: 'tandis que', pos: 'conjunction', ipa: 'tɑ̃.di kə', en: 'whereas (more written)', vi: 'trong khi đó (văn viết hơn)',
    ex: { fr: 'Les juillettistes partent en juillet, tandis que les aoûtiens attendent le mois d’août.', en: 'July holidaymakers leave in July, whereas August ones wait for August.', vi: 'Người nghỉ tháng bảy đi vào tháng bảy, trong khi người nghỉ tháng tám đợi đến tháng tám.' }, note: L('The s is usually silent [tɑ̃.di.kə]; many speakers also say [tɑ̃.dis.kə].', 'Chữ s thường câm [tɑ̃.di.kə]; nhiều người cũng đọc [tɑ̃.dis.kə].') },
  { id: 'v-contrairement-a', fr: 'contrairement à', pos: 'preposition', ipa: 'kɔ̃.tʁɛʁ.mɑ̃ a', en: 'unlike, contrary to', vi: 'trái với, khác với',
    ex: { fr: 'Contrairement à Lyon, Hanoï ne dort jamais.', en: 'Unlike Lyon, Hanoi never sleeps.', vi: 'Khác với Lyon, Hà Nội không bao giờ ngủ.' }, note: L('+ noun or stressed pronoun: contrairement à toi.', '+ danh từ hoặc đại từ nhấn mạnh: contrairement à toi.') },
  { id: 'v-par-rapport-a', fr: 'par rapport à', pos: 'preposition', ipa: 'paʁ ʁa.pɔʁ a', en: 'compared with, in relation to', vi: 'so với',
    ex: { fr: 'Par rapport à la Croix-Rousse, mon quartier est très bruyant.', en: 'Compared with the Croix-Rousse, my neighbourhood is very noisy.', vi: 'So với khu Croix-Rousse, khu phố của mình rất ồn.' }, note: null },
  { id: 'v-juillettiste', fr: 'juillettiste', pos: 'noun', gender: 'mf', article: 'le', plural: 'juillettistes', ipa: 'ʒɥi.jɛ.tist', en: 'person who takes holidays in July (le juillettiste, la juillettiste)', vi: 'người đi nghỉ vào tháng bảy (le juillettiste, la juillettiste)',
    ex: { fr: 'Linh est juillettiste cette année.', en: 'Linh is a July holidaymaker this year.', vi: 'Năm nay Linh là người nghỉ tháng bảy.' }, note: L('Same form for a woman: une juillettiste.', 'Phụ nữ cũng cùng dạng: une juillettiste.') },
  { id: 'v-aoutien', fr: 'aoûtien / aoûtienne', pos: 'noun', gender: 'm', article: 'l’', plural: 'aoûtiens / aoûtiennes', ipa: 'a.u.sjɛ̃ / a.u.sjɛn', en: 'person who takes holidays in August', vi: 'người đi nghỉ vào tháng tám',
    ex: { fr: 'Thu est aoûtienne : elle part le 1er août.', en: 'Thu is an August holidaymaker: she leaves on 1 August.', vi: 'Thu là người nghỉ tháng tám: chị ấy đi ngày 1 tháng tám.' }, note: L('The t sounds [s]: [a.u.sjɛ̃].', 'Chữ t đọc là [s]: [a.u.sjɛ̃].') },
  { id: 'v-cycliste', fr: 'cycliste', pos: 'noun', gender: 'mf', article: 'le', plural: 'cyclistes', ipa: 'si.klist', en: 'cyclist (le cycliste, la cycliste)', vi: 'người đi xe đạp, tay đua xe đạp (le cycliste, la cycliste)',
    ex: { fr: 'En juillet, les cyclistes du Tour de France traversent le pays.', en: 'In July the Tour de France cyclists cross the country.', vi: 'Vào tháng bảy, các tay đua Tour de France đi khắp đất nước.' }, note: L('un / une cycliste.', 'un / une cycliste.') },
  { id: 'v-cote', fr: 'côte', pos: 'noun', gender: 'f', article: 'la', plural: 'côtes', ipa: 'kot', en: 'coast', vi: 'bờ biển',
    ex: { fr: 'En août, la moitié de la France est sur la côte !', en: 'In August, half of France is on the coast!', vi: 'Vào tháng tám, nửa nước Pháp ở bờ biển!' }, note: L('la Côte d’Azur = the French Riviera. Don’t confuse côte [kot] and côté [ko.te], side.', 'la Côte d’Azur = vùng Riviera của Pháp. Đừng nhầm côte [kot] với côté [ko.te], bên cạnh.') },
];

const day = {
  ...meta(37, 3, 'b1', L('Here and there: reading comparisons', 'Nơi này và nơi kia: đọc các phép so sánh'),),
  prerequisites: ['fr-b1-w37-d02'],
  outcomes: [
    { id: 'o-contrast', ...L('Contrast two places or habits: alors que, tandis que (+ indicative), contrairement à, par rapport à (+ noun).', 'Đối lập hai nơi hoặc hai thói quen: alors que, tandis que (+ thức trình bày), contrairement à, par rapport à (+ danh từ).') },
    { id: 'o-read-compare', ...L('Read travel and culture texts that compare, and find what is compared with what.', 'Đọc các văn bản du lịch và văn hóa có so sánh, và tìm ra cái gì được so với cái gì.') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w37d03-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 5, 60: 7 }, outcomes: ['o-contrast'],
      title: L('New words: whereas, unlike, July and August', 'Từ mới: trong khi, khác với, tháng bảy và tháng tám'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w37d03-v-match', 'vocabulary', 'contrast', L('Match each word with its meaning.', 'Nối mỗi từ với nghĩa của nó.'),
          [['alors que', L('whereas', 'trong khi')], ['contrairement à', L('unlike', 'khác với')], ['par rapport à', L('compared with', 'so với')], ['le juillettiste', L('July holidaymaker', 'người nghỉ tháng bảy')],
           ['l’aoûtien', L('August holidaymaker', 'người nghỉ tháng tám')], ['le cycliste', L('cyclist', 'tay đua xe đạp')], ['la côte', L('coast', 'bờ biển')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w37d03-v-e1', 'vocabulary', 'travel', L('Thu part en vacances en août : elle est…', 'Thu đi nghỉ vào tháng tám: chị ấy là…'), ['juillettiste', 'aoûtienne', 'cycliste'], 1, L('août → aoûtienne.', 'août → aoûtienne.'), { optionsVi: ['người nghỉ tháng bảy', 'người nghỉ tháng tám', 'tay đua xe đạp'] }),
      ],
    },
    {
      id: 'w37d03-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 6, 60: 8 }, outcomes: ['o-contrast'],
      title: L('Grammar: four ways to put two things face to face', 'Ngữ pháp: bốn cách đặt hai điều đối diện nhau'),
      grammarTopic: { id: 'g-contrast', level: 'b1', title: L('Contrast: alors que, tandis que + indicative; contrairement à, par rapport à + noun', 'Đối lập: alors que, tandis que + thức trình bày; contrairement à, par rapport à + danh từ') },
      steps: [
        info('w37d03-g-i1', L('Contrast is not concession', 'Đối lập không phải nhượng bộ'), [
          { t: 'table', head: [L('Tool', 'Công cụ'), L('+', '+'), L('Example', 'Ví dụ')], rows: [
            ['alors que', L('a sentence (indicative)', 'một mệnh đề (thức trình bày)'), 'Il pleut à Lyon, alors qu’il fait 36 degrés à Hanoï.'],
            ['tandis que', L('a sentence (indicative), more written', 'một mệnh đề (thức trình bày), văn viết hơn'), 'Paris est calme en août, tandis que la côte est pleine.'],
            ['contrairement à', L('a noun or pronoun', 'một danh từ hoặc đại từ'), 'Contrairement à Linh, Thu part en août.'],
            ['par rapport à', L('a noun', 'một danh từ'), 'Par rapport à Paris, Lyon est calme.']] },
          { t: 'p', text: L('Contrast puts two different facts side by side. Concession (week 35) says “despite”: bien que + subjonctif. Compare: Il fait chaud à Hanoï, alors qu’il pleut à Lyon (two places, two facts) — Bien qu’il fasse chaud, Linh sort (despite the heat). Careful: alors que can also mean “just when” (Il est arrivé alors que je partais); the context tells you.', 'Đối lập đặt hai sự thật khác nhau cạnh nhau. Nhượng bộ (tuần 35) nói “mặc dù”: bien que + subjonctif. So sánh: Il fait chaud à Hanoï, alors qu’il pleut à Lyon (hai nơi, hai sự thật) — Bien qu’il fasse chaud, Linh sort (mặc dù trời nóng). Chú ý: alors que cũng có thể nghĩa là “đúng lúc” (Il est arrivé alors que je partais); ngữ cảnh sẽ cho bạn biết.') },
        ]),
        mcq('w37d03-g-e1', 'grammar', 'contrast', L('… Linh, Thu part en août.', '… Linh, Thu đi vào tháng tám.'), ['Alors que', 'Contrairement à', 'Bien que'], 1, L('+ a noun (Linh) → contrairement à.', '+ danh từ (Linh) → contrairement à.')),
        mcq('w37d03-g-e2', 'grammar', 'contrast', L('À Lyon, on dîne vers 20 h, … chez Linh, on dîne à 18 h 30.', 'Ở Lyon người ta ăn tối khoảng 20 giờ, … ở nhà Linh ăn lúc 18 giờ 30.'), ['alors que', 'par rapport à', 'malgré'], 0, L('Two facts, two places → alors que + indicative.', 'Hai sự thật, hai nơi → alors que + thức trình bày.')),
        text('w37d03-g-e3', 'grammar', 'contrast', L('Elide: « Il pleut à Lyon, alors ___ fait beau à Hanoï. » (que + il)', 'Lược âm: « Il pleut à Lyon, alors ___ fait beau à Hanoï. » (que + il)'), ['qu’il'], L('alors qu’il.', 'alors qu’il.'), { frame: 'Il pleut à Lyon, alors ___ fait beau à Hanoï.' }),
      ],
    },
    {
      id: 'w37d03-read', type: 'reading', skill: 'reading', minutes: { 45: 19, 60: 26 }, outcomes: ['o-read-compare'],
      title: L('Reading: three texts, two countries', 'Đọc: ba văn bản, hai đất nước'),
      steps: [
        { id: 'w37d03-r-text1', kind: 'reading', heading: L('Le blog de la classe — « Lettre de Hanoï n° 1 »', 'Blog của lớp — « Thư từ Hà Nội số 1 »'), words: 120, origin: 'original',
          intro: L('Wednesday 7 July. Linh promised the class a letter a week, in French. Here is the first.', 'Thứ tư, ngày 7 tháng bảy. Linh đã hứa với cả lớp mỗi tuần một lá thư bằng tiếng Pháp. Đây là lá thư đầu tiên.'),
          paras: [
            'Chers amis,',
            'Hanoï, jour 2. Contrairement à Lyon, Hanoï ne dort jamais : à 5 h du matin, autour du lac Hoàn Kiếm, des {{centaines|a-centaines}} de personnes font du sport et dansent, alors qu’à la Croix-Rousse, à 5 h, seule la boulangerie est réveillée !',
            'Par rapport à Lyon, tout est plus rapide ici : on mange vite, on {{roule|a-rouler}} vite, beaucoup de gens parlent fort. À Lyon, un déjeuner dure une heure, tandis qu’ici, un {{bol|a-bol}} de phở se mange en dix minutes, {{debout|a-debout}} ou sur un petit tabouret.',
            'Mais il y a des {{points communs|a-points}} : le marché du matin, les grands-mères qui parlent aux marchands, et le pain ! Ici, le bánh mì est né… d’une baguette française.',
            'Bises de Hanoï, Linh'],
          annotations: {
            'a-centaines': { fr: 'des centaines', en: 'hundreds', vi: 'hàng trăm', note: null },
            'a-rouler': { fr: 'rouler', en: 'to drive, to ride (on the road)', vi: 'chạy xe, đi xe', note: null },
            'a-bol': { fr: 'un bol', en: 'a bowl', vi: 'một cái bát', note: null },
            'a-debout': { fr: 'debout', en: 'standing', vi: 'đứng', note: null },
            'a-points': { fr: 'un point commun', en: 'something in common', vi: 'điểm chung', note: null } } },
        mcq('w37d03-r-q1', 'reading', 'contrast', L('What happens at 5 a.m. around Hoàn Kiếm lake?', 'Chuyện gì diễn ra lúc 5 giờ sáng quanh hồ Hoàn Kiếm?'), ['Nothing — everyone sleeps', 'Hundreds of people exercise and dance', 'The market opens'], 1, L('des centaines de personnes font du sport et dansent.', 'hàng trăm người tập thể dục và nhảy múa.'), { optionsVi: ['Không gì cả — mọi người ngủ', 'Hàng trăm người tập thể dục và nhảy múa', 'Chợ mở cửa'] }),
        mcq('w37d03-r-q2', 'reading', 'contrast', L('« alors qu’à la Croix-Rousse, à 5 h, seule la boulangerie est réveillée » — this sentence…', '« alors qu’à la Croix-Rousse, à 5 h, seule la boulangerie est réveillée » — câu này…'), ['contrasts two places at the same hour', 'gives a reason', 'expresses a wish'], 0, L('alors que: two facts face to face.', 'alors que: hai sự thật đối diện nhau.'), { optionsVi: ['đối lập hai nơi vào cùng một giờ', 'đưa ra lý do', 'bày tỏ mong muốn'] }),
        mcq('w37d03-r-q3', 'reading', 'contrast', L('How long does lunch last in Lyon, according to Linh?', 'Theo Linh, bữa trưa ở Lyon kéo dài bao lâu?'), ['Ten minutes', 'An hour', 'Two hours'], 1, L('un déjeuner dure une heure — the French lunch takes its time.', 'một bữa trưa kéo dài một tiếng — bữa trưa kiểu Pháp không vội vàng.'), { optionsVi: ['Mười phút', 'Một tiếng', 'Hai tiếng'] }),
        mcq('w37d03-r-q4', 'reading', 'culture', L('What point in common does Linh find in the bread?', 'Linh thấy điểm chung gì ở bánh mì?'), ['The bánh mì comes from the French baguette', 'Both cities have no bread', 'Bread is cheaper in Lyon'], 0, L('le bánh mì est né d’une baguette française — a shared history on a plate.', 'bánh mì ra đời từ ổ baguette Pháp — một lịch sử chung trên đĩa ăn.'), { optionsVi: ['Bánh mì Việt Nam bắt nguồn từ bánh baguette Pháp', 'Cả hai thành phố không có bánh mì', 'Bánh mì ở Lyon rẻ hơn'] }),
        { id: 'w37d03-r-text2', kind: 'reading', heading: L('Le Petit Journal — « La France en vacances »', 'Le Petit Journal — « Nước Pháp đi nghỉ »'), words: 106, origin: 'original',
          intro: L('The local paper’s summer page. A real French tradition: the great July–August divide.', 'Trang mùa hè của tờ báo khu phố. Một truyền thống có thật của Pháp: cuộc chia đôi lớn tháng bảy – tháng tám.'),
          paras: [
            'En France, il y a deux familles : les juillettistes, qui partent en juillet, et les aoûtiens, qui partent en août. Fin juillet, {{les uns|a-uns}} rentrent tandis que les autres partent : sur les {{routes|a-routes}}, c’est le {{chassé-croisé|a-chasse}}.',
            'Par rapport au reste de l’année, les grandes villes sont calmes en août, alors que la côte est pleine.',
            'Et en juillet, il y a le Tour de France ! Depuis 1903, les cyclistes traversent le pays pendant trois semaines. L’arrivée a lieu traditionnellement à Paris, sur les Champs-Élysées.',
            'Avec ses plages, ses montagnes et ses villages, la France est l’un des pays les plus visités du monde.'],
          annotations: {
            'a-routes': { fr: 'la route', en: 'the road', vi: 'con đường, tuyến đường', note: null },
            'a-uns': { fr: 'les uns… les autres', en: 'some… the others', vi: 'người này… người kia', note: null },
            'a-chasse': { fr: 'le chassé-croisé', en: 'the crossover — those coming back and those leaving meet on the roads', vi: 'cảnh người về kẻ đi gặp nhau trên đường', note: null } } },
        mcq('w37d03-r-q5', 'reading', 'travel', L('What is the « chassé-croisé »?', '« Chassé-croisé » là gì?'), ['A dance', 'July holidaymakers coming back while August ones leave', 'A cycling race'], 1, L('les uns rentrent tandis que les autres partent.', 'người này về trong khi người kia đi.'), { optionsVi: ['Một điệu nhảy', 'Người nghỉ tháng bảy trở về trong khi người nghỉ tháng tám ra đi', 'Một cuộc đua xe đạp'] }),
        mcq('w37d03-r-q6', 'reading', 'culture', L('Since when has the Tour de France existed?', 'Tour de France có từ khi nào?'), ['1903', '1936', '1981'], 0, L('Depuis 1903 — about three weeks every July.', 'Từ năm 1903 — khoảng ba tuần mỗi tháng bảy.')),
        mcq('w37d03-r-q7', 'reading', 'contrast', L('In August, compared with the rest of the year, big cities are…', 'Vào tháng tám, so với phần còn lại của năm, các thành phố lớn…'), ['busier', 'calm', 'closed'], 1, L('Par rapport au reste de l’année, les grandes villes sont calmes en août.', 'So với phần còn lại của năm, các thành phố lớn yên tĩnh vào tháng tám.'), { optionsVi: ['đông đúc hơn', 'yên tĩnh', 'đóng cửa'] }),
        { id: 'w37d03-r-text3', kind: 'reading', heading: L('Un e-mail de Thu — « Paris à la plage »', 'Email của Thu — « Paris ra biển »'), words: 73, origin: 'original',
          intro: L('Thu writes to Linh from Paris, in French for practice — as she promised.', 'Thu viết cho Linh từ Paris, bằng tiếng Pháp để luyện tập — như chị đã hứa.'),
          paras: [
            'Ma chère Linh,',
            'Contrairement à toi, je suis aoûtienne : je travaille jusqu’au 30 juillet, et j’arrive à Hanoï le 2 août !',
            'En attendant, Paris est à la plage : depuis 2002, chaque été, la ville apporte du {{sable|a-sable}} au bord de la Seine. On s’y promène en sortant du travail, alors que la mer est à plus de cent kilomètres !',
            'Dis à grand-mère de garder un bol de phở pour moi.',
            'Grosses bises, Thu'],
          annotations: {
            'a-sable': { fr: 'le sable', en: 'sand', vi: 'cát', note: null } } },
        mcq('w37d03-r-q8', 'reading', 'contrast', L('Why does Thu write « Contrairement à toi »?', 'Vì sao Thu viết « Contrairement à toi »?'), ['Linh is in Hanoi in July, Thu only from 2 August', 'Thu doesn’t like Hanoi', 'Linh works more'], 0, L('Linh is a juillettiste, Thu an aoûtienne.', 'Linh nghỉ tháng bảy, Thu nghỉ tháng tám.'), { optionsVi: ['Linh ở Hà Nội vào tháng bảy, còn Thu thì từ ngày 2 tháng tám', 'Thu không thích Hà Nội', 'Linh làm việc nhiều hơn'] }),
        mcq('w37d03-r-q9', 'reading', 'culture', L('What does Paris do every summer since 2002?', 'Từ năm 2002, mỗi mùa hè Paris làm gì?'), ['It closes the Seine', 'It puts sand along the Seine', 'It builds a new beach by the sea'], 1, L('du sable au bord de la Seine — Paris Plages.', 'cát dọc bờ sông Seine — Paris Plages.'), { optionsVi: ['Đóng cửa sông Seine', 'Rải cát dọc bờ sông Seine', 'Xây bãi biển mới cạnh biển'] }),
      ],
    },
    {
      id: 'w37d03-produce', type: 'production', skill: 'writing', minutes: { 45: 8, 60: 10 }, outcomes: ['o-contrast'],
      title: L('Writing: two places face to face', 'Viết: hai nơi đối diện'),
      steps: [
        { id: 'w37d03-w1', kind: 'write', skill: 'writing',
          prompt: L('Answer Linh’s letter in a blog comment (50–70 words): compare one habit in France with the same habit in your country. Use alors que or tandis que, and contrairement à or par rapport à.', 'Trả lời thư của Linh bằng một bình luận trên blog (50–70 từ): so sánh một thói quen ở Pháp với cùng thói quen đó ở nước bạn. Dùng alors que hoặc tandis que, và contrairement à hoặc par rapport à.'),
          model: 'Chère Linh, chez moi aussi, on mange vite ! En France, le déjeuner est un vrai moment, alors que dans mon pays, on déjeune souvent devant son ordinateur. Contrairement aux Français, nous dînons tôt, vers 19 h. Par rapport à Lyon, ma ville est plus bruyante, mais j’aime ce bruit : c’est la vie ! Bon séjour à Hanoï !',
          hints: [{ re: "(?<![a-zà-ÿœ])(alors qu(e |[’'])|tandis qu(e |[’']))", label: L('A contrast + sentence.', 'Một phép đối lập + mệnh đề.'), miss: L('Add alors que… or tandis que…', 'Thêm alors que… hoặc tandis que…') },
            { re: "(?<![a-zà-ÿœ])(contrairement (à|aux?)|par rapport (à|aux?))(?![a-zà-ÿœ])", label: L('A contrast + noun.', 'Một phép đối lập + danh từ.'), miss: L('Add contrairement à… or par rapport à…', 'Thêm contrairement à… hoặc par rapport à…') }],
          checklist: [L('alors que / tandis que + indicative.', 'alors que / tandis que + thức trình bày.'), L('à + les → aux.', 'à + les → aux.'), L('50–70 words.', '50–70 từ.')] },
      ],
    },
    {
      id: 'w37d03-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 7, 60: 9 }, outcomes: ['o-contrast'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        mcq('w37d03-c1', 'grammar', 'contrast', L('Which needs the subjunctive?', 'Từ nào cần subjonctif?'), ['alors que', 'tandis que', 'bien que'], 2, L('Concession bien que + subjonctif; contrast alors que / tandis que + indicative.', 'Nhượng bộ bien que + subjonctif; đối lập alors que / tandis que + thức trình bày.')),
        text('w37d03-c2', 'grammar', 'contrast', L('Complete (à + les): « Contrairement ___ Français, nous dînons tôt. »', 'Hoàn thành (à + les): « Contrairement ___ Français, nous dînons tôt. »'), ['aux'], L('à + les → aux.', 'à + les → aux.'), { frame: 'Contrairement ___ Français, nous dînons tôt.' }),
        mcq('w37d03-c3', 'grammar', 'gerondif', L('Review from day 1: « On s’y promène … du travail. »', 'Ôn ngày 1: « Người ta đi dạo ở đó… sau giờ làm. »'), ['en sortant', 'en sortent', 'en sortir'], 0, L('nous sortons → en sortant.', 'nous sortons → en sortant.')),
      ],
    },
  ],
};

day.provenance.created = '2026-12-01';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-12-01', by: 'Claude (AI acting as French teacher) + automated QA', notes: "Contrast connectors (alors que, tandis que, contrairement à, par rapport à) in three readings: Linh's « Lettre de Hanoï n° 1 » (Hoàn Kiếm at 5 a.m., the bánh mì born of the baguette), « La France en vacances » (juillettistes and aoûtiens, the chassé-croisé, the Tour de France since 1903, France among the most visited countries), Thu's email on Paris Plages (since 2002). Review: centaines, rouler, bol, debout, points communs, les uns, routes, sable annotated; se vider/se remplir, installer removed; the tandis que s now « usually silent »; « pas de mer à cent kilomètres » made precise (more than 150 km); a generalisation softened." };

module.exports = day;
