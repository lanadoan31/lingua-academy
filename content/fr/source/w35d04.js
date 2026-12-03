// Week 35 · Day 4 — Grammar and writing: purpose (pour, pour que, afin de/que) and introductory concession (même si, malgré, bien que); « Mon petit geste ». AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-pour-que', fr: 'pour que', pos: 'conjunction', ipa: 'puʁ kə', en: 'so that, in order that (+ subjonctif)', vi: 'để mà (+ subjonctif)',
    ex: { fr: 'Je t’explique le plan pour que tu ne rates pas le train.', en: 'I’m explaining the plan so that you don’t miss the train.', vi: 'Mình giải thích kế hoạch để cậu không lỡ tàu.' }, note: L('A purpose for SOMEONE ELSE → subjonctif, like vouloir que.', 'Mục đích cho NGƯỜI KHÁC → subjonctif, giống vouloir que.') },
  { id: 'v-afin-de', fr: 'afin de / afin que', pos: 'phrase', ipa: 'a.fɛ̃ də', en: 'in order to / so that (formal)', vi: 'nhằm, để (trang trọng)',
    ex: { fr: 'Afin de réduire les déchets, la ville propose des gourdes gratuites.', en: 'In order to reduce waste, the city offers free water bottles.', vi: 'Nhằm giảm rác thải, thành phố phát bình nước miễn phí.' }, note: L('The formal twin of pour / pour que: letters, notices, the written exam.', 'Từ sinh đôi trang trọng của pour / pour que: thư từ, thông báo, bài thi viết.') },
  { id: 'v-meme-si', fr: 'même si', pos: 'conjunction', ipa: 'mɛm si', en: 'even if, even though (+ indicative)', vi: 'cho dù, mặc dù (+ thức trình bày)',
    ex: { fr: 'Même s’il fait froid, les Parisiens prennent un café en terrasse.', en: 'Even when it’s cold, Parisians have coffee on a terrace.', vi: 'Dù trời lạnh, người Paris vẫn uống cà phê ở bàn ngoài hiên.' }, note: L('même si + il → même s’il (only before il/ils).', 'même si + il → même s’il (chỉ trước il/ils).') },
  { id: 'v-malgre', fr: 'malgré', pos: 'preposition', ipa: 'mal.ɡʁe', en: 'despite, in spite of (+ noun)', vi: 'bất chấp, mặc dù (+ danh từ)',
    ex: { fr: 'Malgré la pluie, la fête continue.', en: 'Despite the rain, the party goes on.', vi: 'Bất chấp trời mưa, lễ hội vẫn tiếp tục.' }, note: null },
  { id: 'v-bien-que', fr: 'bien que', pos: 'conjunction', ipa: 'bjɛ̃ kə', en: 'although (+ subjonctif)', vi: 'mặc dù (+ subjonctif)',
    ex: { fr: 'Bien que l’avion pollue, je le prends pour voir ma famille.', en: 'Although the plane pollutes, I take it to see my family.', vi: 'Mặc dù máy bay gây ô nhiễm, tôi vẫn đi để gặp gia đình.' }, note: L('Careful, a little formal. In speech, même si + indicative is more common.', 'Cẩn thận, hơi trang trọng. Khi nói, même si + thức trình bày phổ biến hơn.') },
  { id: 'v-effort', fr: 'effort', pos: 'noun', gender: 'm', article: 'l’', plural: 'efforts', ipa: 'e.fɔʁ', en: 'effort', vi: 'nỗ lực',
    ex: { fr: 'Un petit effort chaque jour, c’est déjà beaucoup.', en: 'A small effort every day is already a lot.', vi: 'Một nỗ lực nhỏ mỗi ngày đã là rất nhiều.' }, note: L('faire un effort, faire des efforts.', 'faire un effort, faire des efforts.') },
  { id: 'v-gourde', fr: 'gourde', pos: 'noun', gender: 'f', article: 'la', plural: 'gourdes', ipa: 'ɡuʁd', en: 'water bottle (reusable)', vi: 'bình nước (dùng nhiều lần)',
    ex: { fr: 'Avec une gourde, plus de bouteilles en plastique.', en: 'With a water bottle, no more plastic bottles.', vi: 'Có bình nước rồi, không cần chai nhựa nữa.' }, note: L('Paris has hundreds of free public fountains — the green Wallace fountains since the 1870s. Fill your gourde!', 'Paris có hàng trăm vòi nước công cộng miễn phí — những vòi Wallace màu xanh từ những năm 1870. Hãy rót đầy bình!') },
];

const day = {
  ...meta(35, 4, 'b1', L('So that… even if…', 'Để mà… cho dù…')),
  prerequisites: ['fr-b1-w35-d03'],
  outcomes: [
    { id: 'o-purpose', ...L('Express a purpose: pour + infinitive (same person), pour que + subjonctif (someone else), afin de / afin que (formal).', 'Diễn đạt mục đích: pour + nguyên thể (cùng chủ ngữ), pour que + subjonctif (người khác), afin de / afin que (trang trọng).') },
    { id: 'o-concession', ...L('Concede a point: même si + indicative, malgré + noun, bien que + subjonctif.', 'Nhượng bộ một ý: même si + thức trình bày, malgré + danh từ, bien que + subjonctif.') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w35d04-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 5, 60: 7 }, outcomes: ['o-purpose', 'o-concession'],
      title: L('New words: aims and buts', 'Từ mới: mục đích và những chữ « nhưng »'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w35d04-v-match', 'vocabulary', 'purpose-concession', L('Match each word with its meaning.', 'Nối mỗi từ với nghĩa của nó.'),
          [['pour que', L('so that', 'để mà')], ['afin de', L('in order to (formal)', 'nhằm (trang trọng)')], ['même si', L('even if', 'cho dù')],
           ['malgré', L('despite', 'bất chấp')], ['bien que', L('although', 'mặc dù')], ['l’effort', L('the effort', 'nỗ lực')], ['la gourde', L('the water bottle', 'bình nước')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w35d04-v-e1', 'vocabulary', 'environment', L('À Paris, on remplit sa … aux fontaines Wallace.', 'Ở Paris, người ta rót đầy … ở các vòi nước Wallace.'), ['poubelle', 'gourde', 'foule'], 1, L('la gourde — free water since the 1870s.', 'bình nước — nước miễn phí từ những năm 1870.'), { optionsVi: ['thùng rác', 'bình nước', 'đám đông'] }),
      ],
    },
    {
      id: 'w35d04-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 14, 60: 18 }, outcomes: ['o-purpose', 'o-concession'],
      title: L('Grammar: the aim and the « but »', 'Ngữ pháp: mục đích và chữ « nhưng »'),
      grammarTopic: { id: 'g-purpose-concession', level: 'b1', title: L('Purpose and introductory concession: pour (que), afin de/que; même si, malgré, bien que', 'Mục đích và nhượng bộ cơ bản: pour (que), afin de/que; même si, malgré, bien que') },
      steps: [
        info('w35d04-g-i1', L('Purpose: the same rule as vouloir que', 'Mục đích: cùng quy tắc với vouloir que'), [
          { t: 'objective', text: L('In week 31 you learned: je veux partir (same person) but je veux que tu partes (someone else). Purpose works exactly the same way.', 'Ở tuần 31 bạn đã học: je veux partir (cùng một người) nhưng je veux que tu partes (người khác). Mục đích hoạt động y hệt như vậy.') },
          { t: 'table', head: [L('Same person', 'Cùng một người'), L('Someone else', 'Người khác')], rows: [
            ['Gustave Eiffel a construit sa tour pour l’Exposition universelle de 1889.', '—'],
            ['Je prends le train pour polluer moins. (pour + infinitif)', 'Je t’explique pour que tu comprennes. (pour que + subjonctif)'],
            ['Afin de réduire les déchets…', 'Afin que chacun soit à l’heure…']] },
          { t: 'p', text: L('History in a purpose clause: in 1936 the Front populaire gave French workers their first paid holidays — two weeks — pour que les familles partent enfin en vacances. Many workers saw the sea for the first time. Today the French have five weeks of congés payés (since 1982), and August still empties Paris.', 'Lịch sử trong một mệnh đề mục đích: năm 1936, chính phủ Mặt trận Bình dân đã cho công nhân Pháp những ngày nghỉ có lương đầu tiên — hai tuần — pour que les familles partent enfin en vacances. Nhiều công nhân lần đầu được thấy biển. Ngày nay người Pháp có năm tuần nghỉ phép có lương (từ năm 1982), và tháng tám vẫn làm Paris vắng tanh.') },
        ]),
        info('w35d04-g-i2', L('Concession: yes… but still', 'Nhượng bộ: đúng là… nhưng vẫn'), [
          { t: 'table', head: [L('Tool', 'Công cụ'), L('+ what', '+ gì'), L('Example', 'Ví dụ')], rows: [
            ['même si', L('indicative', 'thức trình bày'), 'Même si la semaine de travail est de 35 heures, beaucoup de Français travaillent plus.'],
            ['malgré', L('a noun', 'một danh từ'), 'Malgré les critiques de nombreux artistes, la tour Eiffel est restée — c’est aujourd’hui le symbole de Paris.'],
            ['bien que', L('subjonctif (careful style)', 'subjonctif (văn phong cẩn thận)'), 'Bien qu’il fasse froid, les Parisiens restent en terrasse.'],
            ['pourtant', L('a new sentence (week 23)', 'một câu mới (tuần 23)'), 'Coco Chanel était pauvre. Pourtant, elle a changé la mode du monde entier.']] },
          { t: 'p', text: L('Fashion history: Coco Chanel designed simple clothes — jersey, the little black dress (1926) — pour que les femmes soient libres. Paris fashion still lives on that idea of élégance simple.', 'Lịch sử thời trang: Coco Chanel thiết kế quần áo đơn giản — vải jersey, chiếc váy đen nhỏ (1926) — pour que les femmes soient libres. Thời trang Paris vẫn sống với ý tưởng về sự thanh lịch giản dị ấy.') },
          { t: 'mistakes', rows: [
            ['Je travaille pour que je réussisse.', 'Je travaille pour réussir.', L('Same person → pour + infinitive.', 'Cùng chủ ngữ → pour + nguyên thể.')],
            ['Pour que tu comprends.', 'Pour que tu comprennes.', L('pour que always takes the subjonctif.', 'pour que luôn đi với subjonctif.')],
            ['Même s’il fasse froid…', 'Même s’il fait froid…', L('même si takes the indicative — never the subjonctif.', 'même si đi với thức trình bày — không bao giờ subjonctif.')],
            ['Malgré il pleut…', 'Malgré la pluie… / Même s’il pleut…', L('malgré takes a noun.', 'malgré đi với danh từ.')]] },
        ]),
        mcq('w35d04-g-e1', 'grammar', 'purpose-concession', L('Je prends le train … polluer moins.', 'Tôi đi tàu … ít gây ô nhiễm hơn.'), ['pour que', 'bien que', 'pour'], 2, L('Same person (je… je) → pour + infinitive.', 'Cùng chủ ngữ (je… je) → pour + nguyên thể.')),
        mcq('w35d04-g-e2', 'grammar', 'purpose-concession', L('Bastien explique le plan pour que tout le monde … à l’heure.', 'Bastien giải thích kế hoạch để mọi người … đúng giờ.'), ['est', 'soit', 'être'], 1, L('pour que + subjonctif: soit (être).', 'pour que + subjonctif: soit (être).')),
        text('w35d04-g-e3', 'grammar', 'purpose-concession', L('Complete with the subjonctif: Je t’écris pour que tu ___ (comprendre).', 'Hoàn thành với subjonctif: Je t’écris pour que tu ___ (comprendre).'), ['comprennes'], L('ils comprennent → que tu comprennes.', 'ils comprennent → que tu comprennes.'), { frame: 'Je t’écris pour que tu ___.' }),
        mcq('w35d04-g-e4', 'grammar', 'purpose-concession', L('… la pluie, la fête continue.', '… trời mưa, lễ hội vẫn tiếp tục.'), ['Même si', 'Bien que', 'Malgré'], 2, L('+ a noun (la pluie) → malgré.', '+ danh từ (la pluie) → malgré.')),
        mcq('w35d04-g-e5', 'grammar', 'purpose-concession', L('Même s’il … froid, les Parisiens restent en terrasse.', 'Dù trời …, người Paris vẫn ngồi ngoài hiên.'), ['fait', 'fasse', 'faire'], 0, L('même si + indicative: il fait.', 'même si + thức trình bày: il fait.')),
        mcq('w35d04-g-e6', 'grammar', 'purpose-concession', L('Bien qu’il … froid, les Parisiens restent en terrasse.', 'Mặc dù trời …, người Paris vẫn ngồi ngoài hiên.'), ['fait', 'fasse', 'fera'], 1, L('bien que + subjonctif: il fasse.', 'bien que + subjonctif: il fasse.')),
        text('w35d04-g-e7', 'grammar', 'purpose-concession', L('Formal notice: « ___ de réduire les déchets, apportez votre gourde. »', 'Thông báo trang trọng: « ___ de réduire les déchets, apportez votre gourde. »'), ['Afin', 'afin'], L('afin de — the formal pour.', 'afin de — dạng trang trọng của pour.'), { frame: '___ de réduire les déchets, apportez votre gourde.' }),
        order('w35d04-g-e8', 'grammar', 'purpose-concession', L('Put in order: “Despite the critics, the tower stayed.”', 'Sắp xếp: “Bất chấp những lời chỉ trích, tòa tháp vẫn ở lại.”'),
          ['Malgré', 'les', 'critiques', 'la', 'tour', 'est', 'restée'], L('Malgré + noun, then the main clause.', 'Malgré + danh từ, rồi mệnh đề chính.'), ['tour', 'Malgré', 'restée', 'les', 'est', 'critiques', 'la'], { alts: [['La', 'tour', 'est', 'restée', 'malgré', 'les', 'critiques']] }),
        mcq('w35d04-g-e9', 'grammar', 'purpose-concession', L('Coco Chanel faisait des vêtements simples pour que les femmes … libres.', 'Coco Chanel làm ra quần áo đơn giản để phụ nữ … tự do.'), ['soient', 'sont', 'être'], 0, L('pour que + subjonctif: elles soient.', 'pour que + subjonctif: elles soient.')),
      ],
    },
    {
      id: 'w35d04-read', type: 'reading', skill: 'reading', minutes: { 45: 6, 60: 8 }, outcomes: ['o-concession'],
      title: L('Model text: Linh’s honest post', 'Bài mẫu: bài viết thành thật của Linh'),
      steps: [
        { id: 'w35d04-r-text1', kind: 'reading', heading: L('Le blog de la classe — « L’avion du 5 juillet »', 'Blog của lớp — « Chuyến bay ngày 5 tháng bảy »'), words: 108, origin: 'original',
          intro: L('Thursday 24 June, after her last exchange with Bastien before Grenoble. Linh writes about a question every traveller asks.', 'Thứ năm, ngày 24 tháng sáu, sau buổi trao đổi cuối với Bastien trước chuyến Grenoble. Linh viết về câu hỏi mà mọi người đi xa đều tự hỏi.'),
          paras: [
            'Lundi, à l’oral, mon sujet était le vélo en ville. Facile ! Mais une autre question me suit depuis lundi : et l’avion ?',
            'Le 5 juillet, je pars à Hanoï. Bien que l’avion pollue beaucoup, je le prends, parce que ma famille m’attend depuis des mois. Je ne peux pas aller au Viêt Nam à vélo !',
            'Alors je fais des efforts ailleurs, pour que mon voyage soit un peu plus juste : samedi, nous allons à Grenoble en train, pas en voiture ; j’ai une gourde ; j’achète au marché.',
            'Même si ce n’est pas parfait, c’est un début. Et vous, quel est votre petit geste ?'],
          annotations: {
            'a-ailleurs': { fr: 'ailleurs', en: 'elsewhere', vi: 'ở chỗ khác', note: null },
            'a-juste': { fr: 'juste', en: 'fair', vi: 'công bằng, đúng đắn', note: null } } },
        mcq('w35d04-r-q1', 'reading', 'purpose-concession', L('Why does Linh take the plane although it pollutes?', 'Vì sao Linh đi máy bay dù máy bay gây ô nhiễm?'), ['It is cheaper', 'Her family has been waiting for months', 'She is afraid of trains'], 1, L('parce que ma famille m’attend depuis des mois.', 'vì gia đình đã chờ cô nhiều tháng.'), { optionsVi: ['Rẻ hơn', 'Gia đình đã chờ cô nhiều tháng', 'Cô sợ tàu hỏa'] }),
        mcq('w35d04-r-q2', 'reading', 'purpose-concession', L('« Bien que l’avion pollue » — pollue is…', '« Bien que l’avion pollue » — pollue là…'), ['subjonctif (after bien que)', 'futur', 'imparfait'], 0, L('bien que + subjonctif — for -er verbs it looks like the present.', 'bien que + subjonctif — với động từ -er nó trông giống thì hiện tại.'), { optionsVi: ['subjonctif (sau bien que)', 'tương lai', 'quá khứ chưa hoàn thành'] }),
        mcq('w35d04-r-q3', 'reading', 'environment', L('Which is NOT one of Linh’s efforts?', 'Điều nào KHÔNG phải nỗ lực của Linh?'), ['Train to Grenoble', 'A water bottle', 'Buying a car'], 2, L('Train, gourde, market — no car!', 'Tàu, bình nước, chợ — không có ô tô!'), { optionsVi: ['Đi tàu đến Grenoble', 'Bình nước', 'Mua ô tô'] }),
      ],
    },
    {
      id: 'w35d04-produce', type: 'production', skill: 'writing', minutes: { 45: 13, 60: 17 }, outcomes: ['o-purpose', 'o-concession'],
      title: L('Writing: « Mon petit geste »', 'Viết: « Cử chỉ nhỏ của tôi »'),
      steps: [
        info('w35d04-w-plan', L('Plan your post in four moves', 'Lập dàn ý bài viết trong bốn bước'), [
          { t: 'table', head: [L('Move', 'Bước'), L('Tool', 'Công cụ'), L('Example', 'Ví dụ')], rows: [
            [L('1. Your habit', '1. Thói quen của bạn'), L('present tense', 'thì hiện tại'), 'Le samedi, je fais mes courses au marché.'],
            [L('2. Why', '2. Vì sao'), 'parce que / comme', 'Comme les produits viennent de la région, ils voyagent peu.'],
            [L('3. What for', '3. Để làm gì'), 'pour / pour que', 'J’apporte mon panier pour réduire les déchets.'],
            [L('4. The honest « but »', '4. Chữ « nhưng » thành thật'), 'même si / malgré / bien que', 'Même si c’est plus cher, je préfère le marché.']] },
        ]),
        { id: 'w35d04-w1', kind: 'write', skill: 'writing',
          prompt: L('Answer Linh’s question in a blog comment (70–90 words): « Et vous, quel est votre petit geste ? » Follow the four moves: habit, cause, purpose, concession.', 'Trả lời câu hỏi của Linh bằng một bình luận trên blog (70–90 từ): « Et vous, quel est votre petit geste ? » Theo bốn bước: thói quen, nguyên nhân, mục đích, nhượng bộ.'),
          model: 'Mon petit geste ? Le samedi matin, je fais mes courses au marché de mon quartier. Comme les légumes viennent de la région, ils voyagent peu, et ils sont de saison. J’apporte toujours mon panier pour réduire les déchets, et je parle avec les vendeurs pour que mes enfants apprennent le nom des fromages ! Même si le marché est un peu plus cher que le supermarché, je ne change pas : c’est mon moment français de la semaine.',
          hints: [{ re: "(?<![a-zà-ÿœ])(parce qu(e |[’'])|comme |puisqu(e |[’'])|car )", label: L('Move 2: a cause.', 'Bước 2: một nguyên nhân.'), miss: L('Say why: comme… / parce que…', 'Nói vì sao: comme… / parce que…') },
            { re: "(?<![a-zà-ÿœ])(pour|afin de|afin qu(e |[’']))(?![a-zà-ÿœ])", label: L('Move 3: a purpose.', 'Bước 3: một mục đích.'), miss: L('Say what for: pour… / pour que…', 'Nói để làm gì: pour… / pour que…') },
            { re: "(?<![a-zà-ÿœ])(même si|même s[’']|malgré|bien qu(e |[’']))", label: L('Move 4: the concession.', 'Bước 4: sự nhượng bộ.'), miss: L('Add the honest « but »: même si… / malgré…', 'Thêm chữ « nhưng » thành thật: même si… / malgré…') }],
          checklist: [L('pour + infinitive for yourself, pour que + subjonctif for others.', 'pour + nguyên thể cho bản thân, pour que + subjonctif cho người khác.'), L('même si + indicative.', 'même si + thức trình bày.'), L('70–90 words.', '70–90 từ.')] },
      ],
    },
    {
      id: 'w35d04-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 7, 60: 10 }, outcomes: ['o-purpose', 'o-concession'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        mcq('w35d04-c1', 'grammar', 'purpose-concession', L('Which one takes the SUBJONCTIF?', 'Từ nào đi với SUBJONCTIF?'), ['même si', 'bien que', 'malgré'], 1, L('bien que (and pour que).', 'bien que (và pour que).')),
        text('w35d04-c2', 'grammar', 'purpose-concession', L('Complete: Même s’il ___ (pleuvoir, présent), on part à Grenoble !', 'Hoàn thành: Même s’il ___ (pleuvoir, hiện tại), on part à Grenoble !'), ['pleut'], L('même si + indicative: il pleut.', 'même si + thức trình bày: il pleut.'), { frame: 'Même s’il ___, on part à Grenoble !' }),
        mcq('w35d04-c3', 'grammar', 'purpose-concession', L('In 1936 the Front populaire gave workers paid holidays pour que les familles … en vacances.', 'Năm 1936, Mặt trận Bình dân cho công nhân nghỉ phép có lương để các gia đình … đi nghỉ.'), ['partent', 'partir', 'partaient'], 0, L('pour que + subjonctif: qu’elles partent.', 'pour que + subjonctif: qu’elles partent.')),
        mcq('w35d04-c4', 'grammar', 'cause-consequence', L('Review from day 1: … Lyon est entre deux fleuves, on y voit beaucoup de ponts.', 'Ôn ngày 1: … Lyon nằm giữa hai con sông, ở đó có rất nhiều cầu.'), ['Car', 'Comme', 'Malgré'], 1, L('Reason first → comme.', 'Lý do đứng đầu → comme.')),
      ],
    },
  ],
};

day.provenance.created = '2026-12-01';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-12-01', by: 'Claude (AI acting as French teacher) + automated QA', notes: "Purpose and concession taught through French history and style: Eiffel's tower for 1889 and the artists' protest, the 1936 Front populaire paid holidays (five weeks since 1982), the 35-hour week, Coco Chanel and the little black dress (1926). Only taught subjunctive forms used (puisse avoided); bouger, créer, cadres, légale (untaught) rewritten; English asides removed from French table cells; Linh's post no longer uses a past reporting frame (backshift still deferred) and no longer invents that she cycles daily." };

module.exports = day;
