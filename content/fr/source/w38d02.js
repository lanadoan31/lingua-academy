// Week 38 · Day 2 — Listening and pronunciation: hearing proposals (il faut / il faudrait, on peut / on pourrait) and the organisers of an argument (premièrement, d’une part… d’autre part, en effet) at the neighbourhood council; [ɔ̃] vs [ɑ̃]. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-conseil-de-quartier', fr: 'conseil de quartier', pos: 'noun', gender: 'm', article: 'le', plural: 'conseils de quartier', ipa: 'kɔ̃.sɛj.də.kaʁ.tje', en: 'neighbourhood council', vi: 'hội đồng khu phố',
    ex: { fr: 'Le conseil de quartier écoute les idées des habitants.', en: 'The neighbourhood council listens to residents’ ideas.', vi: 'Hội đồng khu phố lắng nghe ý kiến của cư dân.' }, note: L('Different from un conseil (a piece of advice, week 20).', 'Khác với un conseil (một lời khuyên, tuần 20).') },
  { id: 'v-ordre-du-jour', fr: 'ordre du jour', pos: 'noun', gender: 'm', article: 'l’', plural: 'ordres du jour', ipa: 'ɔʁ.dʁə.dy.ʒuʁ', en: 'agenda (of a meeting)', vi: 'chương trình nghị sự (của cuộc họp)',
    ex: { fr: 'À l’ordre du jour, un seul point : la place du marché.', en: 'On the agenda, a single item: the market square.', vi: 'Trong chương trình họp chỉ có một mục: quảng trường chợ.' }, note: null },
  { id: 'v-fontaine', fr: 'fontaine', pos: 'noun', gender: 'f', article: 'la', plural: 'fontaines', ipa: 'fɔ̃.tɛn', en: 'fountain', vi: 'đài phun nước, vòi nước công cộng',
    ex: { fr: 'À Paris, on boit encore aux fontaines Wallace.', en: 'In Paris people still drink at the Wallace fountains.', vi: 'Ở Paris, người ta vẫn uống nước ở các vòi nước Wallace.' }, note: null },
  { id: 'v-banc', fr: 'banc', pos: 'noun', gender: 'm', article: 'le', plural: 'bancs', ipa: 'bɑ̃', en: 'bench', vi: 'ghế băng',
    ex: { fr: 'Il faudrait des bancs à l’ombre pour les personnes âgées.', en: 'There should be benches in the shade for elderly people.', vi: 'Cần có ghế băng trong bóng râm cho người già.' }, note: L('The c is silent: [bɑ̃].', 'Chữ c câm: [bɑ̃].') },
  { id: 'v-priorite', fr: 'priorité', pos: 'noun', gender: 'f', article: 'la', plural: 'priorités', ipa: 'pʁi.ɔ.ʁi.te', en: 'priority', vi: 'ưu tiên',
    ex: { fr: 'La priorité, c’est l’ombre pour les enfants.', en: 'The priority is shade for the children.', vi: 'Ưu tiên hàng đầu là bóng râm cho trẻ em.' }, note: null },
  { id: 'v-dune-part', fr: 'd’une part… d’autre part…', pos: 'expression', ipa: 'dyn.paʁ / do.tʁə.paʁ', en: 'on the one hand… on the other hand… (two points that add up)', vi: 'một mặt… mặt khác… (hai ý cộng thêm)',
    ex: { fr: 'D’une part, il n’y a pas d’ombre ; d’autre part, il n’y a pas d’eau.', en: 'On the one hand there is no shade; on the other, there is no water.', vi: 'Một mặt, không có bóng râm; mặt khác, không có nước.' }, note: L('Two points in the same direction. To oppose two sides, keep d’un côté… de l’autre (week 25).', 'Hai ý cùng chiều. Để đối lập hai phía, dùng d’un côté… de l’autre (tuần 25).') },
  { id: 'v-en-effet', fr: 'en effet', pos: 'expression', ipa: 'ɑ̃.ne.fɛ', en: 'indeed (to confirm and explain)', vi: 'quả thật, thật vậy (để xác nhận và giải thích)',
    ex: { fr: 'Il faut faire quelque chose. En effet, la place n’a pas d’ombre.', en: 'Something must be done. Indeed, the square has no shade.', vi: 'Phải làm gì đó thôi. Quả thật, quảng trường không có bóng râm.' }, note: L('Liaison: en‿effet [ɑ̃.ne.fɛ]. It introduces a proof or explanation of what was just said.', 'Nối âm: en‿effet [ɑ̃.ne.fɛ]. Nó dẫn vào một bằng chứng hoặc lời giải thích cho điều vừa nói.') },
  { id: 'v-pompier', fr: 'pompier', pos: 'noun', gender: 'm', article: 'le', plural: 'pompiers', ipa: 'pɔ̃.pje', en: 'firefighter', vi: 'lính cứu hỏa',
    ex: { fr: 'Le 13 juillet au soir, on danse au bal des pompiers.', en: 'On the evening of 13 July, people dance at the firefighters’ ball.', vi: 'Tối 13 tháng bảy, người ta khiêu vũ ở dạ hội của lính cứu hỏa.' }, note: L('Also for a woman: elle est pompier (or une pompière).', 'Dùng cho cả nữ: elle est pompier (hoặc une pompière).') },
];

const day = {
  ...meta(38, 2, 'b1', L('The neighbourhood council: hearing a proposal', 'Hội đồng khu phố: nghe một đề xuất')),
  prerequisites: ['fr-b1-w38-d01'],
  outcomes: [
    { id: 'o-hear-proposal', ...L('Hear the difference between an obligation and a proposal: il faut / il faudrait, on peut / on pourrait, on doit / on devrait.', 'Nghe ra khác biệt giữa nghĩa vụ và đề xuất: il faut / il faudrait, on peut / on pourrait, on doit / on devrait.') },
    { id: 'o-follow-argument', ...L('Follow a spoken argument by its signposts: premièrement, deuxièmement, d’une part… d’autre part, en effet.', 'Theo dõi một lập luận nói nhờ các từ chỉ dẫn: premièrement, deuxièmement, d’une part… d’autre part, en effet.') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w38d02-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 5, 60: 7 }, outcomes: ['o-follow-argument'],
      title: L('New words: the public meeting', 'Từ mới: cuộc họp dân'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w38d02-v-match', 'vocabulary', 'solutions', L('Match each word with its meaning.', 'Nối mỗi từ với nghĩa của nó.'),
          [['le conseil de quartier', L('neighbourhood council', 'hội đồng khu phố')], ['l’ordre du jour', L('agenda', 'chương trình họp')], ['la fontaine', L('fountain', 'vòi nước')],
           ['le banc', L('bench', 'ghế băng')], ['la priorité', L('priority', 'ưu tiên')], ['en effet', L('indeed', 'quả thật')], ['le pompier', L('firefighter', 'lính cứu hỏa')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w38d02-v-e1', 'vocabulary', 'solutions', L('Avant la réunion, on lit l’… : la liste des sujets.', 'Trước cuộc họp, người ta đọc…: danh sách các chủ đề.'), ['ordre du jour', 'banc', 'pompier'], 0, L('l’ordre du jour = the agenda.', 'l’ordre du jour = chương trình họp.'), { optionsVi: ['chương trình họp', 'ghế băng', 'lính cứu hỏa'] }),
      ],
    },
    {
      id: 'w38d02-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 6, 60: 8 }, outcomes: ['o-hear-proposal'],
      title: L('Grammar by ear: an order or an idea?', 'Ngữ pháp bằng tai: mệnh lệnh hay ý kiến?'),
      grammarTopic: { id: 'g-proposal-hear', level: 'b1', title: L('Hearing obligation vs proposal (il faut / il faudrait, on peut / on pourrait, on doit / on devrait) and the signposts of an argument', 'Nghe nghĩa vụ và đề xuất (il faut / il faudrait, on peut / on pourrait, on doit / on devrait) và các từ chỉ dẫn của lập luận') },
      steps: [
        info('w38d02-g-i1', L('One extra syllable changes the tone', 'Thêm một âm tiết là đổi giọng điệu'), [
          { t: 'table', head: [L('Firm (present)', 'Dứt khoát (hiện tại)'), L('Open (conditionnel)', 'Cởi mở (điều kiện)'), L('What you hear', 'Bạn nghe thấy gì')], rows: [
            ['il faut [il.fo]', 'il faudrait [il.fo.dʁɛ]', L('faudrait: one more syllable', 'faudrait: thêm một âm tiết')],
            ['on peut [ɔ̃.pø]', 'on pourrait [ɔ̃.pu.ʁɛ]', L('[ø] becomes [u…ʁɛ]', '[ø] thành [u…ʁɛ]')],
            ['on doit [ɔ̃.dwa]', 'on devrait [ɔ̃.də.vʁɛ]', L('devrait: a new stem, like devras (futur)', 'devrait: một gốc mới, giống devras (futur)')]] },
          { t: 'p', text: L('In a meeting, French speakers number their ideas aloud: premièrement… deuxièmement… enfin. To add a second point in the same direction: d’une part… d’autre part. To prove what you just said: en effet. When you hear these words, a new idea is coming — note it.', 'Trong cuộc họp, người Pháp đánh số các ý của mình thành tiếng: premièrement… deuxièmement… enfin. Để thêm ý thứ hai cùng chiều: d’une part… d’autre part. Để chứng minh điều vừa nói: en effet. Khi nghe những từ này, một ý mới sắp đến — hãy ghi lại.') },
        ]),
        mcq('w38d02-g-e1', 'grammar', 'conditionnel', L('Which one is a proposal, not an obligation?', 'Câu nào là đề xuất, không phải nghĩa vụ?'), ['On doit partir.', 'On devrait partir.', 'Il faut partir.'], 1, L('devrait: conditionnel of devoir — advice.', 'devrait: thức điều kiện của devoir — lời khuyên.')),
        mcq('w38d02-g-e2', 'grammar', 'argument', L('« Il fait trop chaud sur la place. …, à 15 h, il fait trente-six degrés. » Which word introduces the proof?', '« Trên quảng trường nóng quá. …, lúc 15 giờ, trời ba mươi sáu độ. » Từ nào dẫn vào bằng chứng?'), ['Au contraire', 'En effet', 'Par contre'], 1, L('en effet confirms and explains.', 'en effet xác nhận và giải thích.')),
        text('w38d02-g-e3', 'grammar', 'argument', L('Complete: « D’une part, il n’y a pas d’ombre ; d’___ part, il n’y a pas d’eau. »', 'Hoàn thành: « D’une part, il n’y a pas d’ombre ; d’___ part, il n’y a pas d’eau. »'), ['autre'], L('d’une part… d’autre part.', 'd’une part… d’autre part.'), { frame: 'D’une part, il n’y a pas d’ombre ; d’___ part, il n’y a pas d’eau.' }),
      ],
    },
    {
      id: 'w38d02-pron', type: 'pronunciation', skill: 'pronunciation', minutes: { 45: 8, 60: 10 }, outcomes: ['o-hear-proposal'],
      title: L('Pronunciation: [ɔ̃] or [ɑ̃]?', 'Phát âm: [ɔ̃] hay [ɑ̃]?'),
      steps: [
        info('w38d02-p-i1', L('Two nasals that change the word', 'Hai âm mũi làm đổi nghĩa từ'), [
          { t: 'p', text: L('[ɔ̃] (on, bon, fontaine, ombre): lips round and forward. [ɑ̃] (en, banc, temps): mouth open, lips relaxed. Pairs: bon [bɔ̃] / banc [bɑ̃]; long [lɔ̃] / lent [lɑ̃]; ton [tɔ̃] / temps [tɑ̃]. Never add a [ŋ] at the end.', '[ɔ̃] (on, bon, fontaine, ombre): môi tròn và đưa ra trước. [ɑ̃] (en, banc, temps): miệng mở, môi thả lỏng. Các cặp: bon [bɔ̃] / banc [bɑ̃]; long [lɔ̃] / lent [lɑ̃]; ton [tɔ̃] / temps [tɑ̃]. Đừng bao giờ thêm âm [ŋ] ở cuối.') },
        ]),
        mcq('w38d02-p-e1', 'pronunciation', 'sounds', L('Listen. Which word do you hear?', 'Nghe. Bạn nghe thấy từ nào?'), ['bon', 'banc'], 1, L('un banc [bɑ̃]: open mouth.', 'un banc [bɑ̃]: miệng mở.'), { audio: 'Il y a un banc à l’ombre.' }),
        mcq('w38d02-p-e2', 'pronunciation', 'sounds', L('Listen. Which word do you hear?', 'Nghe. Bạn nghe thấy từ nào?'), ['long', 'lent'], 0, L('long [lɔ̃]: round lips.', 'long [lɔ̃]: môi tròn.'), { audio: 'Le chemin est long.' }),
        mcq('w38d02-p-e3', 'pronunciation', 'conditionnel', L('Listen. What do you hear?', 'Nghe. Bạn nghe thấy gì?'), ['il faut', 'il faudrait'], 1, L('[il.fo.dʁɛ] — one syllable more than il faut.', '[il.fo.dʁɛ] — nhiều hơn il faut một âm tiết.'), { audio: 'Il faudrait planter des arbres.' }),
        mcq('w38d02-p-e4', 'pronunciation', 'conditionnel', L('Listen. What do you hear?', 'Nghe. Bạn nghe thấy gì?'), ['on peut', 'on pourrait'], 0, L('[ɔ̃.pø] — present: a possibility, said firmly.', '[ɔ̃.pø] — hiện tại: một khả năng, nói chắc chắn.'), { audio: 'On peut ouvrir la médiathèque.' }),
        dictation('w38d02-p-dict1', 'En effet, il n’y a pas de banc à l’ombre.', L('en‿effet [ɑ̃.ne.fɛ]; banc [bɑ̃]; ombre [ɔ̃bʁ].', 'en‿effet [ɑ̃.ne.fɛ]; banc [bɑ̃]; ombre [ɔ̃bʁ].')),
      ],
    },
    {
      id: 'w38d02-listen', type: 'listening', skill: 'listening', minutes: { 45: 16, 60: 22 }, outcomes: ['o-follow-argument', 'o-hear-proposal'],
      title: L('Listening: the neighbourhood council', 'Nghe: hội đồng khu phố'),
      steps: [
        { id: 'w38d02-l-d1', kind: 'dialogue', heading: L('« Trop chaud sur la place du marché »', '« Quảng trường chợ nóng quá »'), context: L('Tuesday 13 July, 19 h, at the médiathèque. The neighbourhood council meets residents. Hugo and Minh are there; so are Marcel Roux, the retired baker, and the librarian. M. Lambert chairs the meeting.', 'Thứ ba, ngày 13 tháng bảy, 19 giờ, tại thư viện. Hội đồng khu phố gặp cư dân. Hugo và Minh có mặt; cả Marcel Roux, ông thợ làm bánh đã nghỉ hưu, và cô thủ thư. Ông Lambert chủ trì cuộc họp.'), lines: [
          { sp: 'M. Lambert', fr: 'Bonsoir à tous. À l’ordre du jour, un seul point : la place du marché en été. D’une part, il n’y a pas d’ombre ; d’autre part, il n’y a pas d’eau.', en: 'Good evening, everyone. On the agenda, a single item: the market square in summer. On the one hand there is no shade; on the other, there is no water.', vi: 'Chào buổi tối mọi người. Chương trình họp chỉ có một mục: quảng trường chợ vào mùa hè. Một mặt, không có bóng râm; mặt khác, không có nước.' },
          { sp: 'Une habitante', fr: 'En effet, à 15 h, le sol est brûlant. Mes enfants ne peuvent plus jouer sur la place.', en: 'Indeed, at 3 p.m. the ground is burning hot. My children can’t play on the square any more.', vi: 'Quả thật, lúc 15 giờ mặt đất nóng như thiêu. Các con tôi không thể chơi ở quảng trường nữa.' },
          { sp: 'Marcel Roux', fr: 'Et les personnes âgées restent chez elles. Moi, l’après-midi, je ne sors plus !', en: 'And elderly people stay at home. Me, I don’t go out in the afternoon any more!', vi: 'Còn người già thì ở lì trong nhà. Tôi đây, buổi chiều chẳng dám ra ngoài nữa!' },
          { sp: 'Hugo', fr: 'Premièrement, il faudrait planter des arbres. C’est la solution la plus efficace, mais elle est lente.', en: 'Firstly, we should plant trees. It’s the most effective solution, but it’s slow.', vi: 'Thứ nhất, cần trồng cây. Đó là giải pháp hiệu quả nhất, nhưng chậm.' },
          { sp: 'Marcel Roux', fr: 'Et un arbre, ça se plante en automne. Comme on dit : « À la Sainte-Catherine, tout bois prend racine. »', en: 'And a tree is planted in autumn. As the saying goes: “On Saint Catherine’s day, all wood takes root.”', vi: 'Mà cây thì trồng vào mùa thu. Như người ta nói: « Ngày Thánh Catherine, cành nào cắm xuống cũng bén rễ. »' },
          { sp: 'Minh', fr: 'Deuxièmement, on pourrait avoir des bancs à l’ombre et une fontaine, comme les fontaines Wallace à Paris. Ça, c’est plus rapide.', en: 'Secondly, we could have benches in the shade and a fountain, like the Wallace fountains in Paris. That’s quicker.', vi: 'Thứ hai, có thể có ghế băng trong bóng râm và một vòi nước, như các vòi nước Wallace ở Paris. Cái đó nhanh hơn.' },
          { sp: 'La bibliothécaire', fr: 'Et en attendant, je propose d’ouvrir la médiathèque tout l’après-midi en août. Il y fait moins chaud, et c’est gratuit.', en: 'And meanwhile, I propose opening the médiathèque all afternoon in August. It’s less hot there, and it’s free.', vi: 'Trong khi chờ đợi, tôi đề xuất mở cửa thư viện suốt buổi chiều trong tháng tám. Ở đó bớt nóng, mà lại miễn phí.' },
          { sp: 'M. Lambert', fr: 'Merci. La priorité, ce sont les enfants et les personnes âgées. Déposez vos propositions écrites dans la boîte à idées de la médiathèque avant vendredi 16 juillet, 18 h. Nous voterons en septembre.', en: 'Thank you. The priority is children and elderly people. Drop your written proposals in the idea box at the médiathèque before Friday 16 July, 6 p.m. We’ll vote in September.', vi: 'Cảm ơn. Ưu tiên là trẻ em và người già. Hãy gửi đề xuất bằng văn bản trước thứ sáu 16 tháng bảy, 18 giờ, vào hộp ý kiến ở thư viện. Chúng ta sẽ bỏ phiếu vào tháng chín.' },
          { sp: 'Hugo', fr: 'Et maintenant, une autre tradition : ce soir, c’est le bal des pompiers ! Le 13 ou le 14 juillet, les pompiers ouvrent leur caserne et tout le monde danse.', en: 'And now, another tradition: tonight it’s the firefighters’ ball! On 13 or 14 July, firefighters open their station and everybody dances.', vi: 'Còn bây giờ, một truyền thống khác: tối nay là dạ hội lính cứu hỏa! Ngày 13 hoặc 14 tháng bảy, lính cứu hỏa mở cửa trạm và mọi người cùng khiêu vũ.' },
          { sp: 'Minh', fr: 'Un bal chez les pompiers ? Après tout ce travail, on l’a bien mérité !', en: 'A ball at the firefighters’? After all this work, we’ve earned it!', vi: 'Dạ hội ở trạm cứu hỏa á? Sau bao nhiêu việc thế này, bọn mình xứng đáng mà!' }],
          glossary: [['en attendant', L('meanwhile', 'trong khi chờ đợi')], ['déposer', L('to drop off, to hand in', 'bỏ vào, nộp')], ['le sol', L('the ground', 'mặt đất')], ['brûlant', L('burning hot', 'nóng bỏng, nóng như thiêu')], ['la Sainte-Catherine', L('Saint Catherine’s day, 25 November — the traditional tree-planting day', 'ngày Thánh Catherine, 25 tháng mười một — ngày trồng cây theo truyền thống')], ['prendre racine', L('to take root', 'bén rễ')], ['la boîte à idées', L('the idea box, the suggestion box', 'hộp ý kiến')], ['le bal des pompiers', L('the firefighters’ ball (a dance)', 'dạ hội khiêu vũ của lính cứu hỏa')], ['une caserne (de pompiers)', L('a fire station', 'trạm cứu hỏa')], ['mériter', L('to deserve, to earn', 'xứng đáng')]] },
        mcq('w38d02-l-q1', 'listening', 'argument', L('What are the two problems of the square, « d’une part… d’autre part »?', 'Hai vấn đề của quảng trường, « một mặt… mặt khác », là gì?'), ['Noise and rubbish', 'No shade and no water', 'Too many cars and no bus'], 1, L('il n’y a pas d’ombre… il n’y a pas d’eau.', 'không có bóng râm… không có nước.'), { optionsVi: ['Tiếng ồn và rác', 'Không bóng râm và không nước', 'Quá nhiều ô tô và không có xe buýt'] }),
        mcq('w38d02-l-q2', 'listening', 'argument', L('The resident says « En effet, à 15 h, le sol est brûlant. » En effet introduces…', 'Người dân nói « En effet, à 15 h, le sol est brûlant. » En effet dẫn vào…'), ['a proof of what was said', 'an opposite idea', 'a joke'], 0, L('en effet = indeed: a fact that confirms the problem.', 'en effet = quả thật: một sự việc xác nhận vấn đề.'), { optionsVi: ['bằng chứng cho điều vừa nói', 'một ý trái ngược', 'một câu đùa'] }),
        mcq('w38d02-l-q3', 'listening', 'solutions', L('What does Hugo say about planting trees?', 'Hugo nói gì về việc trồng cây?'), ['It is cheap and quick', 'It is impossible', 'It is the most effective solution, but slow'], 2, L('la solution la plus efficace, mais elle est lente.', 'giải pháp hiệu quả nhất, nhưng chậm.'), { optionsVi: ['Rẻ và nhanh', 'Không thể làm được', 'Là giải pháp hiệu quả nhất, nhưng chậm'] }),
        mcq('w38d02-l-q4', 'listening', 'culture', L('According to Marcel’s proverb, when are trees traditionally planted?', 'Theo câu tục ngữ của Marcel, theo truyền thống cây được trồng khi nào?'), ['Around Saint Catherine’s day, in late autumn', 'On 14 July', 'In spring only'], 0, L('« À la Sainte-Catherine (25 November), tout bois prend racine. »', '« Ngày Thánh Catherine (25 tháng mười một), cành nào cũng bén rễ. »'), { optionsVi: ['Quanh ngày Thánh Catherine, cuối mùa thu', 'Ngày 14 tháng bảy', 'Chỉ vào mùa xuân'] }),
        mcq('w38d02-l-q5', 'listening', 'solutions', L('What does the librarian propose « en attendant »?', 'Cô thủ thư đề xuất gì « trong khi chờ đợi »?'), ['A free concert', 'Opening the médiathèque all afternoon in August', 'Closing the market'], 1, L('je propose d’ouvrir la médiathèque tout l’après-midi en août.', 'tôi đề xuất mở thư viện suốt buổi chiều trong tháng tám.'), { optionsVi: ['Một buổi hòa nhạc miễn phí', 'Mở thư viện suốt buổi chiều trong tháng tám', 'Đóng cửa chợ'] }),
        mcq('w38d02-l-q6', 'listening', 'solutions', L('How and when must residents send their proposals?', 'Cư dân phải gửi đề xuất bằng cách nào và khi nào?'), ['By phone, tonight', 'In writing, in the idea box, before Friday 16 July at 6 p.m.', 'At the September vote'], 1, L('propositions écrites avant vendredi 16 juillet, 18 h, dans la boîte à idées.', 'đề xuất bằng văn bản trước thứ sáu 16/7, 18 giờ, vào hộp ý kiến.'), { optionsVi: ['Qua điện thoại, tối nay', 'Bằng văn bản, bỏ vào hộp ý kiến, trước 18 giờ thứ sáu 16/7', 'Tại buổi bỏ phiếu tháng chín'] }),
        mcq('w38d02-l-q7', 'listening', 'culture', L('What is the « bal des pompiers »?', '« Bal des pompiers » là gì?'), ['A sports competition', 'A dance in the fire station, on 13 or 14 July', 'A parade in Paris'], 1, L('les pompiers ouvrent leur caserne et tout le monde danse — a much-loved national-holiday tradition.', 'lính cứu hỏa mở cửa trạm và mọi người cùng khiêu vũ — một truyền thống được yêu thích dịp quốc khánh.'), { optionsVi: ['Một cuộc thi thể thao', 'Buổi khiêu vũ ở trạm cứu hỏa, ngày 13 hoặc 14/7', 'Một cuộc diễu hành ở Paris'] }),
        dictation('w38d02-l-dict1', 'La priorité, ce sont les enfants et les personnes âgées.', L('ce sont + plural; personnes âgées: agreement in -ées.', 'ce sont + số nhiều; personnes âgées: hợp giống số với -ées.')),
      ],
    },
    {
      id: 'w38d02-produce', type: 'production', skill: 'speaking', minutes: { 45: 5, 60: 7 }, outcomes: ['o-follow-argument'],
      title: L('Speaking and writing: take the floor', 'Nói và viết: phát biểu'),
      steps: [
        { id: 'w38d02-s1', kind: 'speak', skill: 'speaking',
          prompt: L('At a neighbourhood meeting, make two numbered proposals for a problem in your street (premièrement… deuxièmement…), with one en effet to justify.', 'Trong một cuộc họp khu phố, đưa ra hai đề xuất có đánh số cho một vấn đề ở con phố của bạn (premièrement… deuxièmement…), với một en effet để biện minh.'),
          question: 'Quelqu’un veut prendre la parole ?', reference: 'Oui, merci. Premièrement, il faudrait des bancs dans la rue. En effet, les personnes âgées ne peuvent pas marcher longtemps. Deuxièmement, on pourrait avoir une fontaine devant la boulangerie.' },
        { id: 'w38d02-w1', kind: 'write', skill: 'writing', optional45: true,
          prompt: L('Describe a problem in your town in two sentences with d’une part… d’autre part…', 'Miêu tả một vấn đề ở thành phố của bạn trong hai câu với d’une part… d’autre part…'),
          model: 'Dans ma ville, d’une part, il y a trop de motos dans le centre ; d’autre part, il n’y a pas assez d’arbres et d’ombre en été.',
          hints: [{ re: "(?<![a-zà-ÿœ])d[’']une part.*d[’']autre part", label: L('d’une part… d’autre part', 'd’une part… d’autre part'), miss: L('Use both halves: d’une part… d’autre part…', 'Dùng cả hai vế: d’une part… d’autre part…') }],
          checklist: [L('Two points in the same direction.', 'Hai ý cùng chiều.')] },
      ],
    },
    {
      id: 'w38d02-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 5, 60: 6 }, outcomes: ['o-hear-proposal'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        mcq('w38d02-c1', 'grammar', 'conditionnel', L('Which one is softer?', 'Câu nào mềm mỏng hơn?'), ['On pourrait voter en septembre.', 'On peut voter en septembre.'], 0, L('on pourrait: conditionnel = an open proposal.', 'on pourrait: thức điều kiện = một đề xuất cởi mở.')),
        text('w38d02-c2', 'vocabulary', 'solutions', L('Complete: Il faudrait des ___ à l’ombre. (benches)', 'Hoàn thành: Il faudrait des ___ à l’ombre. (ghế băng)'), ['bancs'], L('un banc, des bancs.', 'un banc, des bancs.'), { frame: 'Il faudrait des ___ à l’ombre.' }),
        mcq('w38d02-c3', 'grammar', 'contrast', L('Review from week 37: « … les arbres, une fontaine, c’est rapide. »', 'Ôn tuần 37: « … cây cối, một vòi nước thì nhanh. »'), ['Contrairement aux', 'Tandis que les', 'Alors que les'], 0, L('+ noun → contrairement à (à + les = aux).', '+ danh từ → contrairement à (à + les = aux).')),
      ],
    },
  ],
};

day.provenance.created = '2026-12-01';

day.provenance.created = '2026-12-01';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-12-01', by: 'Claude (AI acting as French teacher) + automated QA', notes: "Hearing il faut/il faudrait, on peut/on pourrait, on doit/on devrait; [ɔ̃] vs [ɑ̃]; argument signposts at the neighbourhood council (Tuesday 13 July). Culture: conseils de quartier, Wallace fountains, « À la Sainte-Catherine, tout bois prend racine », the bal des pompiers. Review: « La place du marché a trop chaud » (avoir chaud is for living beings) and « la place est trop chaude » rewritten; envoyer… dans la boîte → déposer (glossed); en attendant (meanwhile), sol, bal des pompiers glossed; stem fragments (-drait, devr-) rewritten as whole forms; agir, poubelles, papiers, parcs removed; Marcel no longer given an invented local memory." };

module.exports = day;
