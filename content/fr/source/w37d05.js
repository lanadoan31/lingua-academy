// Week 37 · Day 5 — Speaking: comparing cultures without clichés (en revanche, point commun, se ressembler, en général); the bise, the apéro, dinner times, Obon. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-coutume', fr: 'coutume', pos: 'noun', gender: 'f', article: 'la', plural: 'coutumes', ipa: 'ku.tym', en: 'custom', vi: 'phong tục',
    ex: { fr: 'La bise est une coutume française.', en: 'La bise is a French custom.', vi: 'Hôn má chào hỏi là một phong tục của Pháp.' }, note: null },
  { id: 'v-point-commun', fr: 'point commun', pos: 'noun', gender: 'm', article: 'le', plural: 'points communs', ipa: 'pwɛ̃ kɔ.mœ̃', en: 'thing in common', vi: 'điểm chung',
    ex: { fr: 'Nos deux pays ont un point commun : on adore manger ensemble.', en: 'Our two countries have something in common: we love eating together.', vi: 'Hai đất nước của chúng ta có một điểm chung: rất thích ăn cùng nhau.' }, note: null },
  { id: 'v-se-ressembler', fr: 'se ressembler', pos: 'verb', ipa: 'sə ʁə.sɑ̃.ble', en: 'to look alike, to be similar', vi: 'giống nhau',
    ex: { fr: 'Le bánh mì et la baguette se ressemblent un peu.', en: 'The bánh mì and the baguette are a bit alike.', vi: 'Bánh mì Việt Nam và bánh baguette hơi giống nhau.' }, note: L('ressembler à (week 5) + se = to resemble each other.', 'ressembler à (tuần 5) + se = giống nhau.') },
  { id: 'v-en-revanche', fr: 'en revanche', pos: 'adverb', ipa: 'ɑ̃ ʁə.vɑ̃ʃ', en: 'on the other hand', vi: 'ngược lại, mặt khác',
    ex: { fr: 'En Espagne, on dîne tard. En revanche, au Vietnam, on dîne tôt.', en: 'In Spain people dine late. On the other hand, in Vietnam people dine early.', vi: 'Ở Tây Ban Nha người ta ăn tối muộn. Ngược lại, ở Việt Nam người ta ăn tối sớm.' }, note: L('More careful than par contre (week 25); good for the exam.', 'Cẩn thận hơn par contre (tuần 25); hợp cho bài thi.') },
  { id: 'v-accueillant', fr: 'accueillant / accueillante', pos: 'adjective', ipa: 'a.kœ.jɑ̃ / a.kœ.jɑ̃t', en: 'welcoming', vi: 'hiếu khách, niềm nở',
    ex: { fr: 'Les gens du quartier sont très accueillants.', en: 'The people in the neighbourhood are very welcoming.', vi: 'Người trong khu phố rất niềm nở.' }, note: L('From l’accueil (reception). Spelling: after c, write ueil (not euil).', 'Từ l’accueil (sự đón tiếp). Chính tả: sau c viết ueil (không phải euil).') },
  { id: 'v-apero', fr: 'apéro', pos: 'noun', gender: 'm', article: 'l’', plural: 'apéros', ipa: 'a.pe.ʁo', en: 'pre-dinner drink and nibbles (informal)', vi: 'tiệc nhẹ trước bữa tối (thân mật)',
    ex: { fr: 'On prend l’apéro dans le jardin ?', en: 'Shall we have an apéro in the garden?', vi: 'Mình làm chút đồ nhắm trước bữa tối ngoài vườn nhé?' }, note: L('Short for l’apéritif.', 'Viết tắt của l’apéritif.') },
  { id: 'v-en-general', fr: 'en général', pos: 'adverb', ipa: 'ɑ̃ ʒe.ne.ʁal', en: 'generally, as a rule', vi: 'nói chung, thường thì',
    ex: { fr: 'En général, les Français dînent vers 20 h — pas tous !', en: 'Generally the French have dinner around 8 p.m. — not all of them!', vi: 'Thường thì người Pháp ăn tối khoảng 20 giờ — không phải tất cả!' }, note: null },
  { id: 'v-cliche', fr: 'cliché', pos: 'noun', gender: 'm', article: 'le', plural: 'clichés', ipa: 'kli.ʃe', en: 'cliché, stereotype', vi: 'định kiến, khuôn sáo',
    ex: { fr: '« Tous les Français mangent du fromage à chaque repas » : c’est un cliché !', en: '“All French people eat cheese at every meal”: that’s a cliché!', vi: '« Người Pháp nào cũng ăn phô mai mỗi bữa »: đó là một định kiến!' }, note: null },
];

const day = {
  ...meta(37, 5, 'b1', L('Comparing cultures — without clichés', 'So sánh các nền văn hóa — không định kiến')),
  prerequisites: ['fr-b1-w37-d04'],
  outcomes: [
    { id: 'o-compare-cultures', ...L('Compare customs politely: chez nous / chez vous, en revanche, un point commun, se ressembler.', 'So sánh phong tục một cách lịch sự: chez nous / chez vous, en revanche, un point commun, se ressembler.') },
    { id: 'o-nuance', ...L('Nuance a generalisation the French way: en général, souvent, beaucoup de… mais pas tous.', 'Làm mềm một nhận định chung kiểu Pháp: en général, souvent, beaucoup de… mais pas tous.') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w37d05-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 5, 60: 7 }, outcomes: ['o-compare-cultures'],
      title: L('New words: customs and clichés', 'Từ mới: phong tục và định kiến'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w37d05-v-match', 'vocabulary', 'culture', L('Match each word with its meaning.', 'Nối mỗi từ với nghĩa của nó.'),
          [['la coutume', L('custom', 'phong tục')], ['le point commun', L('thing in common', 'điểm chung')], ['se ressembler', L('to be alike', 'giống nhau')], ['en revanche', L('on the other hand', 'ngược lại')],
           ['accueillant', L('welcoming', 'niềm nở')], ['l’apéro', L('pre-dinner drink', 'tiệc nhẹ trước bữa tối')], ['en général', L('generally', 'nói chung')], ['le cliché', L('stereotype', 'định kiến')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w37d05-v-e1', 'vocabulary', 'culture', L('« Tous les Français font du vélo tous les jours » : c’est…', '« Người Pháp nào cũng đạp xe mỗi ngày »: đó là…'), ['une coutume', 'un cliché', 'un point commun'], 1, L('un cliché — a false generalisation.', 'một định kiến — khái quát sai.'), { optionsVi: ['một phong tục', 'một định kiến', 'một điểm chung'] }),
      ],
    },
    {
      id: 'w37d05-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 7, 60: 9 }, outcomes: ['o-compare-cultures', 'o-nuance'],
      title: L('Grammar for interaction: comparing and softening', 'Ngữ pháp giao tiếp: so sánh và làm mềm nhận định'),
      grammarTopic: { id: 'g-compare-cultures', level: 'b1', title: L('Comparing cultures: chez nous / chez vous, en revanche, se ressembler; softening generalisations', 'So sánh văn hóa: chez nous / chez vous, en revanche, se ressembler; làm mềm nhận định chung') },
      steps: [
        info('w37d05-g-i1', L('The French art of the nuance', 'Nghệ thuật sắc thái của người Pháp'), [
          { t: 'table', head: [L('To…', 'Để…'), L('Say', 'Nói'), L('Example', 'Ví dụ')], rows: [
            [L('compare', 'so sánh'), 'chez nous… / chez vous…', 'Chez nous, on dîne tôt. Et chez vous ?'],
            [L('contrast (careful)', 'đối lập (cẩn thận)'), 'en revanche', 'En revanche, en Espagne, on dîne tard.'],
            [L('find a likeness', 'tìm điểm giống'), 'un point commun / se ressembler / c’est pareil', 'Nos grands-mères se ressemblent !'],
            [L('nuance', 'làm mềm'), 'en général, souvent, beaucoup de… mais pas tous', 'Beaucoup de Français font la bise, mais pas tous.']] },
          { t: 'p', text: L('In French conversation, « Les Français sont… » sounds like a cliché. Say « beaucoup de Français… », « en général… », « dans ma famille… ». It is a real habit of French thinking: question the generalisation, add the nuance — c’est moins simple que ça !', 'Trong hội thoại tiếng Pháp, « Les Français sont… » nghe như một định kiến. Hãy nói « beaucoup de Français… », « en général… », « dans ma famille… ». Đó là một thói quen thật sự trong cách nghĩ của người Pháp: đặt câu hỏi cho lời khái quát, thêm sắc thái — c’est moins simple que ça !') },
        ]),
        mcq('w37d05-g-e1', 'grammar', 'culture', L('The most nuanced sentence:', 'Câu có nhiều sắc thái nhất:'), ['Les Français sont froids.', 'Beaucoup de Français sont timides au début, mais très accueillants ensuite.', 'Tous les Français sont accueillants.'], 1, L('beaucoup de… mais… — never « all » or « always ».', 'beaucoup de… mais… — không bao giờ « tất cả » hay « luôn luôn ».')),
        mcq('w37d05-g-e2', 'grammar', 'culture', L('À Madrid, on dîne vers 22 h. …, à Hanoï, on dîne vers 18 h 30.', 'Ở Madrid người ta ăn tối khoảng 22 giờ. …, ở Hà Nội người ta ăn tối khoảng 18 giờ 30.'), ['En revanche', 'Donc', 'Pour que'], 0, L('Two opposite facts → en revanche.', 'Hai sự thật trái ngược → en revanche.')),
        text('w37d05-g-e3', 'grammar', 'culture', L('Complete: « Nos deux grands-mères se ___ : elles cuisinent le phở ! » (ressembler)', 'Hoàn thành: « Nos deux grands-mères se ___ : elles cuisinent le phở ! » (ressembler)'), ['ressemblent'], L('elles se ressemblent.', 'elles se ressemblent.'), { frame: 'Nos deux grands-mères se ___ : elles cuisinent le phở !' }),
      ],
    },
    {
      id: 'w37d05-pron', type: 'pronunciation', skill: 'pronunciation', minutes: { 45: 6, 60: 8 }, outcomes: ['o-compare-cultures'],
      title: L('Pronunciation: en revanche, accueillant', 'Phát âm: en revanche, accueillant'),
      steps: [
        info('w37d05-p-i1', L('Three tricky words', 'Ba từ khó'), [
          { t: 'p', text: L('en revanche [ɑ̃.ʁə.vɑ̃ʃ] — two [ɑ̃], the final -che is [ʃ]. accueillant [a.kœ.jɑ̃] — the spelling ueill sounds [œj]. tandis que [tɑ̃.di.kə] — the s is usually silent (some say [tɑ̃.dis.kə]).', 'en revanche [ɑ̃.ʁə.vɑ̃ʃ] — hai âm [ɑ̃], đuôi -che là [ʃ]. accueillant [a.kœ.jɑ̃] — cụm chữ ueill đọc là [œj]. tandis que [tɑ̃.di.kə] — chữ s thường câm (có người đọc [tɑ̃.dis.kə]).') },
        ]),
        mcq('w37d05-p-e1', 'pronunciation', 'culture', L('How do you say accueillant?', 'accueillant đọc thế nào?'), ['[a.ku.ɛ.jɑ̃]', '[a.kœ.jɑ̃]', '[a.kɥe.jɑ̃]'], 1, L('[a.kœ.jɑ̃] — like l’accueil [a.kœj].', '[a.kœ.jɑ̃] — giống l’accueil [a.kœj].')),
        mcq('w37d05-p-e2', 'pronunciation', 'contrast', L('In tandis que, the s is…', 'Trong tandis que, chữ s…'), ['usually silent (some say [s])', 'pronounced [z]', 'pronounced [ʃ]'], 0, L('[tɑ̃.di.kə] — usually silent.', '[tɑ̃.di.kə] — thường câm.'), { optionsVi: ['thường câm (có người đọc [s])', 'đọc là [z]', 'đọc là [ʃ]'] }),
        dictation('w37d05-p-dict1', 'En revanche, chez nous, on dîne tôt.', L('en revanche: [ɑ̃.ʁə.vɑ̃ʃ].', 'en revanche: [ɑ̃.ʁə.vɑ̃ʃ].')),
      ],
    },
    {
      id: 'w37d05-speak', type: 'speaking', skill: 'speaking', minutes: { 45: 21, 60: 28 }, outcomes: ['o-compare-cultures', 'o-nuance'],
      title: L('Speaking: five countries in one kitchen', 'Nói: năm đất nước trong một gian bếp'),
      steps: [
        { id: 'w37d05-l-d1', kind: 'dialogue', heading: L('L’apéro des cinq pays', 'Bữa apéro của năm đất nước'), context: L('Friday 9 July, 19 h, the Croix-Rousse flat-share. Paul (French) prepares an apéro; Sofia (Spanish), Kenji and Yuki (Japanese) and Mei (Chinese) compare their summers.', 'Thứ sáu, ngày 9 tháng bảy, 19 giờ, căn hộ chung ở Croix-Rousse. Paul (người Pháp) chuẩn bị bữa apéro; Sofia (Tây Ban Nha), Kenji và Yuki (Nhật Bản) và Mei (Trung Quốc) so sánh mùa hè của họ.'), lines: [
          { sp: 'Paul', fr: 'L’apéro, c’est une coutume très française : un verre, des olives, du fromage, et on discute avant le dîner. Mais attention, en général, l’apéro, ce n’est pas le dîner !', en: 'The apéro is a very French custom: a drink, olives, cheese, and we chat before dinner. But careful, as a rule the apéro isn’t dinner!', vi: 'Apéro là một phong tục rất Pháp: một ly đồ uống, ô liu, phô mai, và trò chuyện trước bữa tối. Nhưng chú ý, thường thì apéro không phải là bữa tối đâu!' },
          { sp: 'Sofia', fr: 'Chez nous, à Madrid, on dîne vers 22 h. Alors pour moi, l’apéro dure longtemps ! En août, je rentre en Espagne : là-bas, on vit la nuit en été.', en: 'At home in Madrid we have dinner around 10 p.m. So for me, the apéro lasts a long time! In August I go back to Spain: there, people live at night in summer.', vi: 'Ở nhà mình, ở Madrid, bọn mình ăn tối khoảng 22 giờ. Nên với mình, apéro kéo dài lắm! Tháng tám mình về Tây Ban Nha: ở đó, mùa hè người ta sống về đêm.' },
          { sp: 'Kenji', fr: 'Au Japon, en revanche, la grande fête de l’été, c’est Obon, en général à la mi-août : les familles se retrouvent pour honorer leurs ancêtres. C’est un peu comme la Toussaint, mais en été, et on danse.', en: 'In Japan, on the other hand, the big summer festival is Obon, usually in mid-August: families gather to honour their ancestors. It’s a bit like All Saints’ Day, but in summer, and people dance.', vi: 'Ngược lại, ở Nhật, lễ hội lớn của mùa hè là Obon, thường vào giữa tháng tám: các gia đình sum họp để tưởng nhớ tổ tiên. Hơi giống lễ Các Thánh, nhưng vào mùa hè và có múa.' },
          { sp: 'Yuki', fr: 'Et la bise ! Au Japon, on se dit bonjour de loin. Ici, combien de bises ? Deux ? Trois ?', en: 'And la bise! In Japan we greet each other from a distance. Here, how many kisses? Two? Three?', vi: 'Còn chuyện hôn má! Ở Nhật, người ta chào nhau từ xa. Ở đây, hôn mấy cái? Hai? Ba?' },
          { sp: 'Paul', fr: 'Ça dépend de la région ! En général, deux à Paris et à Lyon, mais dans d’autres régions, c’est trois, ou même quatre. Même les Français se trompent !', en: 'It depends on the region! As a rule, two in Paris and Lyon, but in some regions it’s three, or even four. Even French people get it wrong!', vi: 'Tùy vùng! Thường thì hai cái ở Paris và Lyon, nhưng ở một số vùng là ba, thậm chí bốn. Đến người Pháp còn nhầm!' },
          { sp: 'Mei', fr: 'Alors on a un point commun : partout, on aime manger ensemble. Nos pays ne se ressemblent pas, mais nos tables, si !', en: 'So we have something in common: everywhere, people love eating together. Our countries aren’t alike, but our tables are!', vi: 'Vậy là chúng ta có một điểm chung: ở đâu người ta cũng thích ăn cùng nhau. Đất nước chúng ta không giống nhau, nhưng bàn ăn thì có!' }],
          glossary: [['des olives', L('olives', 'quả ô liu')], ['à la mi-août', L('in mid-August', 'vào giữa tháng tám')], ['honorer', L('to honour', 'tôn vinh, tưởng nhớ')], ['la Toussaint', L('All Saints’ Day (1 November), when French families visit the graves of their loved ones', 'lễ Các Thánh (1 tháng mười một), khi các gia đình Pháp viếng mộ người thân')], ['ça dépend de', L('it depends on', 'tùy vào')]] },
        mcq('w37d05-s-q1', 'listening', 'culture', L('What is an apéro, according to Paul?', 'Theo Paul, apéro là gì?'), ['A big dinner', 'A drink and nibbles before dinner', 'A breakfast'], 1, L('un verre, des olives, du fromage… avant le dîner.', 'một ly đồ uống, ô liu, phô mai… trước bữa tối.'), { optionsVi: ['Một bữa tối thịnh soạn', 'Đồ uống và đồ nhắm trước bữa tối', 'Một bữa sáng'] }),
        mcq('w37d05-s-q2', 'listening', 'culture', L('What is Obon?', 'Obon là gì?'), ['A Japanese summer festival honouring ancestors', 'A Spanish dinner', 'A French custom'], 0, L('la grande fête de l’été… honorer leurs ancêtres.', 'lễ hội lớn của mùa hè… tưởng nhớ tổ tiên.'), { optionsVi: ['Lễ hội mùa hè của Nhật tưởng nhớ tổ tiên', 'Một bữa tối kiểu Tây Ban Nha', 'Một phong tục Pháp'] }),
        mcq('w37d05-s-q3', 'listening', 'culture', L('How many bises in France?', 'Ở Pháp hôn má mấy cái?'), ['Always two', 'Always four', 'It depends on the region'], 2, L('Ça dépend de la région — two in Paris and Lyon, sometimes three or four elsewhere.', 'Tùy vùng — hai cái ở Paris và Lyon, nơi khác đôi khi ba hoặc bốn.'), { optionsVi: ['Luôn là hai', 'Luôn là bốn', 'Tùy vùng'] }),
        { id: 'w37d05-s1', kind: 'speak', skill: 'speaking',
          prompt: L('Compare one custom of your country with France: say what is different (en revanche) and find one point in common.', 'So sánh một phong tục ở nước bạn với nước Pháp: nói điều gì khác (en revanche) và tìm một điểm chung.'),
          question: 'Et chez toi, c’est comment, le dîner ?', reference: 'Chez nous, en général, on dîne tôt, vers 18 h 30, et toute la famille mange ensemble. En revanche, en France, beaucoup de gens dînent vers 20 h. Mais on a un point commun : le repas, c’est un moment important pour parler.' },
        { id: 'w37d05-s2', kind: 'speak', skill: 'speaking',
          prompt: L('A friend says « Les Français sont froids ». Nuance the cliché: en général, beaucoup de…, mais…', 'Một người bạn nói « Người Pháp lạnh lùng ». Hãy làm mềm định kiến đó: en général, beaucoup de…, mais…'),
          question: 'Les Français sont froids, non ?', reference: 'C’est un cliché ! Beaucoup de Français sont un peu timides au début, c’est vrai. Mais quand on les connaît mieux, ils sont très accueillants. Mes voisins à Lyon m’ont invitée à dîner après deux mois.' },
        { id: 'w37d05-s3', kind: 'speak', skill: 'speaking',
          prompt: L('A newcomer asks how to greet people in France. Explain la bise, the handshake and the bonjour — with nuance.', 'Một người mới đến hỏi cách chào hỏi ở Pháp. Giải thích chuyện hôn má, bắt tay và lời chào bonjour — có sắc thái.'),
          question: 'Comment on dit bonjour, en France ? On fait la bise à tout le monde ?', reference: 'Non, pas à tout le monde ! En général, on fait la bise aux amis et à la famille — deux bises à Lyon, mais ça dépend de la région. Au travail, on se serre souvent la main. Et partout, on dit « bonjour » en entrant dans un magasin.' },
        { id: 'w37d05-s4', kind: 'speak', skill: 'speaking', optional45: true,
          prompt: L('Tell your first day in a new country in four sentences, with two gérondifs.', 'Kể ngày đầu tiên của bạn ở một đất nước mới trong bốn câu, có hai gérondif.'),
          question: 'Raconte-moi ton premier jour ici !', reference: 'En arrivant à l’aéroport, j’étais épuisée. J’ai pris le Rhônexpress en regardant la ville par la fenêtre. Le soir, en cherchant une boulangerie, je n’ai pas trouvé la bonne rue. Mais une dame très accueillante m’a montré le chemin.' },
      ],
    },
    {
      id: 'w37d05-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 6, 60: 8 }, outcomes: ['o-nuance'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        mcq('w37d05-c1', 'grammar', 'culture', L('Which sentence is a cliché?', 'Câu nào là định kiến?'), ['Beaucoup de Français aiment le fromage.', 'Tous les Français mangent du fromage à chaque repas.', 'En général, on dîne vers 20 h en France.'], 1, L('« Tous… » + « à chaque… » = a cliché.', '« Tous… » + « à chaque… » = định kiến.')),
        text('w37d05-c2', 'vocabulary', 'culture', L('Complete: On prend l’___ avant le dîner ? (informal)', 'Hoàn thành: On prend l’___ avant le dîner ? (thân mật)'), ['apéro', 'apéritif'], L('l’apéro (l’apéritif).', 'l’apéro (l’apéritif).'), { frame: 'On prend l’___ avant le dîner ?' }),
        mcq('w37d05-c3', 'grammar', 'gerondif', L('Review from day 1: « … dans le magasin, on dit bonjour. »', 'Ôn ngày 1: « … vào cửa hàng, người ta chào. »'), ['En entrant', 'En entrer', 'En entré'], 0, L('nous entrons → en entrant.', 'nous entrons → en entrant.')),
      ],
    },
  ],
};

day.provenance.created = '2026-12-01';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-12-01', by: 'Claude (AI acting as French teacher) + automated QA', notes: "Comparing cultures without clichés (en revanche, point commun, se ressembler, en général) in the Croix-Rousse flat-share: the apéro, Spanish dinner around 22 h, Obon (usually mid-August), the number of bises by region. Review: remplacer, toucher, se perdre, béret, escargots, balcon, réservé (person), certaines, compliqué removed; olives, mi-août glossed; a correct distractor about tandis que replaced; Obon spelled without hyphen and hedged; Toussaint gloss reworded." };

module.exports = day;
