// Week 48 · Day 3 — B2 milestone week, integration day 3 (reading): the five questions of a B2 reader — who speaks, what the text wants, fact or opinion, how sure the author is (subjunctive, conditionnel, il paraît que), and how two texts compare. Texts (evening class, Wednesday 22 September): a Petit Journal portrait of Eugénie Brazier, « la Mère Brazier » (three Michelin stars in two restaurants in 1933) and her apprentice Paul Bocuse; Hugo's ironic post on « the most authentic bouchon »; two readers' reviews of a bouchon (la cervelle de canut, the quenelle, the tablier de sapeur). AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-bouchon', fr: 'bouchon', pos: 'noun', gender: 'm', article: 'le', plural: 'bouchons', ipa: 'bu.ʃɔ̃', en: 'traditional Lyon restaurant (also: a cork; a traffic jam)', vi: 'quán ăn truyền thống Lyon (cũng có nghĩa: nút chai; tắc đường)',
    ex: { fr: 'On a mangé dans un vrai bouchon lyonnais.', en: 'We ate in a real Lyon bouchon.', vi: 'Chúng tôi đã ăn ở một quán bouchon Lyon thực thụ.' }, note: L('Three meanings: context decides.', 'Ba nghĩa: ngữ cảnh quyết định.') },
  { id: 'v-apprenti', fr: 'apprenti', pos: 'noun', gender: 'm', article: 'l’', plural: 'apprentis', ipa: 'a.pʁɑ̃.ti', en: 'apprentice', vi: 'người học việc',
    ex: { fr: 'Paul Bocuse a été son apprenti.', en: 'Paul Bocuse was her apprentice.', vi: 'Paul Bocuse từng là người học việc của bà.' }, note: L('Feminine apprentie. The noun: l’apprentissage.', 'Giống cái apprentie. Danh từ: l’apprentissage (sự học nghề).') },
  { id: 'v-authentique', fr: 'authentique', pos: 'adjective', ipa: 'o.tɑ̃.tik', en: 'authentic, genuine', vi: 'chính hiệu, đích thực',
    ex: { fr: 'Un bouchon authentique a des nappes à carreaux.', en: 'An authentic bouchon has checked tablecloths.', vi: 'Một quán bouchon chính hiệu có khăn trải bàn kẻ ô.' }, note: L('Same form in the masculine and feminine.', 'Giống đực và giống cái cùng dạng.') },
  { id: 'v-copieux', fr: 'copieux', pos: 'adjective', ipa: 'kɔ.pjø', en: 'generous, plentiful (a meal)', vi: 'thịnh soạn, nhiều',
    ex: { fr: 'Le repas était copieux : impossible de finir !', en: 'The meal was generous: impossible to finish!', vi: 'Bữa ăn thật thịnh soạn: không thể ăn hết!' }, note: L('Feminine copieuse.', 'Giống cái copieuse.') },
];

const day = {
  ...meta(48, 3, 'b2', L('Reading like a B2 reader: the Mères lyonnaises', 'Đọc như người đọc B2: những « Bà mẹ Lyon »')),
  prerequisites: ['fr-b2-w48-d02'],
  outcomes: [
    { id: 'o-lecteur-b2', ...L('Ask the five questions of a B2 reader about any text.', 'Đặt năm câu hỏi của người đọc B2 cho bất kỳ văn bản nào.') },
    { id: 'o-comparer-textes', ...L('Compare two short texts on the same subject.', 'So sánh hai văn bản ngắn cùng chủ đề.') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w48d03-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 5, 60: 7 }, outcomes: ['o-lecteur-b2'],
      title: L('New words: Lyon at the table', 'Từ mới: Lyon bên bàn ăn'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w48d03-v-match', 'vocabulary', 'food', L('Match each word with its meaning.', 'Nối mỗi từ với nghĩa của nó.'),
          [['le bouchon', L('traditional Lyon restaurant', 'quán ăn truyền thống Lyon')], ['l’étoile', L('(Michelin) star', 'sao (Michelin)')], ['l’apprenti', L('apprentice', 'người học việc')], ['authentique', L('authentic', 'chính hiệu')], ['copieux', L('generous (a meal)', 'thịnh soạn')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
      ],
    },
    {
      id: 'w48d03-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 8, 60: 10 }, outcomes: ['o-lecteur-b2'],
      title: L('The five questions of a B2 reader', 'Năm câu hỏi của người đọc B2'),
      grammarTopic: { id: 'g-lecteur-b2', level: 'b2', title: L('B2 reading in five questions: who speaks; what the text wants (informer, dénoncer, faire l’éloge, se moquer); fact or opinion; how sure (subjonctif, conditionnel, il paraît que); how two texts compare', 'Đọc B2 qua năm câu hỏi: ai nói; văn bản muốn gì (informer, dénoncer, faire l’éloge, se moquer); sự thật hay ý kiến; chắc chắn đến đâu (subjonctif, conditionnel, il paraît que); hai văn bản so sánh thế nào') },
      steps: [
        info('w48d03-g-i1', L('Weeks 41–47 in five questions', 'Tuần 41–47 trong năm câu hỏi'), [
          { t: 'table', head: [L('Question', 'Câu hỏi'), L('Look for…', 'Tìm…'), L('Week', 'Tuần')], rows: [
            [L('1. Who speaks, to whom?', '1. Ai nói, với ai?'), L('the source, the register (tu / vous, familier / soutenu)', 'nguồn, văn phong (tu / vous, thân mật / trang trọng)'), '45'],
            [L('2. What does the text want?', '2. Văn bản muốn gì?'), 'informer · dénoncer · faire l’éloge de · se moquer de', '46'],
            [L('3. Fact or opinion?', '3. Sự thật hay ý kiến?'), L('dates, figures, sources / à mon avis, adjectives', 'ngày tháng, con số, nguồn / à mon avis, tính từ'), '46'],
            [L('4. How sure is the author?', '4. Tác giả chắc chắn đến đâu?'), 'il paraît que · aurait · il semble que + subjonctif', '42–43'],
            [L('5. How do two texts compare?', '5. Hai văn bản so sánh thế nào?'), 's’accordent sur · à l’inverse · contrairement à', '46']] },
        ]),
        mcq('w48d03-g-e1', 'grammar', 'critical-reading', L('« Il paraît que ce bouchon est le plus ancien de Lyon. » The author…', '« Il paraît que ce bouchon est le plus ancien de Lyon. » Tác giả…'), ['states a checked fact', 'has not checked it', 'denies it'], 1, L('il paraît que = a rumour.', 'il paraît que = một tin đồn.'), { optionsVi: ['khẳng định một sự thật đã kiểm chứng', 'chưa kiểm chứng điều đó', 'phủ nhận điều đó'] }),
        mcq('w48d03-g-e2', 'grammar', 'critical-reading', L('« Quelle chance de payer trente euros pour une salade ! » The tone is…', '« Quelle chance de payer trente euros pour une salade ! » Giọng điệu là…'), ['admiring', 'neutral', 'ironic'], 2, L('Praise contradicted by the price.', 'Lời khen bị mâu thuẫn bởi giá tiền.'), { optionsVi: ['ngưỡng mộ', 'trung tính', 'mỉa mai'] }),
        mcq('w48d03-g-e3', 'grammar', 'critical-reading', L('« En 1933, elle obtient trois étoiles. » This is…', '« En 1933, elle obtient trois étoiles. » Đây là…'), ['an opinion', 'a fact', 'a rumour'], 1, L('A date that can be checked.', 'Một ngày tháng kiểm chứng được.'), { optionsVi: ['một ý kiến', 'một sự thật', 'một tin đồn'] }),
        mcq('w48d03-g-e4', 'grammar', 'contrast', L('« Les deux critiques … sur un point : les quenelles sont excellentes. »', '« Les deux critiques … sur un point : les quenelles sont excellentes. »'), ['dénoncent', 'se moquent', 's’accordent'], 2, L('s’accorder sur.', 's’accorder sur.')),
      ],
    },
    {
      id: 'w48d03-read', type: 'reading', skill: 'reading', minutes: { 45: 20, 60: 27 }, outcomes: ['o-lecteur-b2', 'o-comparer-textes'],
      title: L('Reading: three texts about eating in Lyon', 'Đọc: ba văn bản về chuyện ăn uống ở Lyon'),
      steps: [
        { id: 'w48d03-r-text1', kind: 'reading', heading: L('Le Petit Journal de la Croix-Rousse — « La Mère Brazier »', 'Le Petit Journal de la Croix-Rousse — « Bà Mẹ Brazier »'), words: 69, origin: 'original',
          intro: L('Wednesday 22 September. Mme Dubois’s first text of the evening.', 'Thứ tư, ngày 22 tháng chín. Văn bản đầu tiên của cô Dubois tối nay.'),
          paras: [
            'Lyon doit une partie de sa réputation à des cuisinières qu’on appelait « les Mères ». La plus célèbre, Eugénie Brazier, a ouvert son restaurant en 1921. En 1933, elle obtient trois étoiles au guide Michelin pour deux restaurants à la fois : personne ne l’avait fait avant elle.',
            'Parmi ses apprentis, un jeune homme nommé Paul Bocuse, qui deviendra à son tour l’un des chefs les plus célèbres du monde.'],
          annotations: {} },
        mcq('w48d03-r-q1', 'reading', 'culture', L('What did Eugénie Brazier achieve in 1933?', 'Năm 1933, Eugénie Brazier đã đạt được gì?'), ['She opened her first restaurant', 'Three Michelin stars for two restaurants at once', 'She became Bocuse’s apprentice'], 1, L('« personne ne l’avait fait avant elle ».', '« personne ne l’avait fait avant elle » (chưa ai làm được trước bà).'), { optionsVi: ['Bà mở nhà hàng đầu tiên', 'Ba sao Michelin cho hai nhà hàng cùng lúc', 'Bà trở thành người học việc của Bocuse'] }),
        mcq('w48d03-r-q2', 'reading', 'critical-reading', L('What does this text mainly want?', 'Văn bản này chủ yếu muốn gì?'), ['to sell a menu', 'to make fun of the Mères', 'to inform and pay tribute'], 2, L('Dates, names, one admiring detail.', 'Ngày tháng, tên người, một chi tiết ngưỡng mộ.'), { optionsVi: ['bán một thực đơn', 'chế giễu các Bà mẹ', 'thông tin và tôn vinh'] }),
        mcq('w48d03-r-q3', 'reading', 'narration', L('« qui deviendra à son tour… » — why the future after a past story?', '« qui deviendra à son tour… » — vì sao dùng tương lai sau một câu chuyện quá khứ?'), ['It is a mistake', 'It looks ahead from the moment told: what happened later', 'It is a hypothesis'], 1, L('A future « in the story », common in historical narration.', 'Thì tương lai « trong câu chuyện », hay gặp khi kể lịch sử.'), { optionsVi: ['Đó là một lỗi', 'Nó nhìn về phía trước từ thời điểm được kể: điều xảy ra sau đó', 'Đó là một giả định'] }),
        { id: 'w48d03-r-text2', kind: 'reading', heading: L('Le blog de Hugo — « Le bouchon le plus authentique du monde »', 'Blog của Hugo — « Quán bouchon chính hiệu nhất thế giới »'), words: 61, origin: 'original',
          intro: L('Hugo, in his usual tone.', 'Hugo, với giọng điệu quen thuộc.'),
          paras: [
            'Hier, j’ai trouvé le bouchon le plus authentique du monde : menu en quatre langues, nappes à carreaux fabriquées en usine, et un serveur qui m’a demandé si je voulais du ketchup avec mon {{andouillette|a-andouillette}}.',
            'Le tout pour quarante-cinq euros. Quelle chance ! Demain, je retourne chez ma voisine : sa cervelle de canut est meilleure, et elle ne me demande rien.'],
          annotations: {
            'a-andouillette': { fr: 'une andouillette', en: 'a tripe sausage, a Lyon classic', vi: 'xúc xích lòng, món kinh điển của Lyon', note: null } } },
        mcq('w48d03-r-q4', 'reading', 'critical-reading', L('Is Hugo’s bouchon really « le plus authentique du monde »?', 'Quán bouchon của Hugo có thật sự « chính hiệu nhất thế giới » không?'), ['He does not say', 'Yes, he admires it', 'No: he is being ironic — the details show a tourist trap'], 2, L('Menu in four languages, ketchup, forty-five euros: irony.', 'Thực đơn bốn thứ tiếng, sốt cà chua, bốn mươi lăm euro: mỉa mai.'), { optionsVi: ['Anh không nói', 'Có, anh ngưỡng mộ nó', 'Không: anh đang mỉa mai — các chi tiết cho thấy một cái bẫy du lịch'] }),
        mcq('w48d03-r-q5', 'reading', 'culture', L('What is « la cervelle de canut »?', '« La cervelle de canut » là gì?'), ['A Lyon speciality of fresh cheese with herbs', 'A puppet', 'A kind of silk'], 0, L('Literally « the silk weaver’s brain »: fresh cheese, herbs, shallot — a joke on the canuts.', 'Nghĩa đen là « bộ não thợ dệt »: phô mai tươi, rau thơm, hành tím — một câu đùa về thợ dệt.'), { optionsVi: ['Một đặc sản Lyon làm từ phô mai tươi trộn rau thơm', 'Một con rối', 'Một loại lụa'] }),
        { id: 'w48d03-r-text3', kind: 'reading', heading: L('Two reviews of the same bouchon', 'Hai lời nhận xét về cùng một quán bouchon'), words: 48, origin: 'original',
          intro: L('From a website of readers’ reviews, printed by Mme Dubois.', 'Từ một trang web nhận xét của độc giả, cô Dubois in ra.'),
          paras: [
            'Avis 1 — « Un vrai bouchon : les {{quenelles|a-quenelles}} sont excellentes, le {{tablier de sapeur|a-tablier}} aussi. C’est copieux, bruyant et chaleureux. Je reviendrai ! » — Claudine, 5/5',
            'Avis 2 — « Les quenelles sont excellentes, je le reconnais. Mais il semble que le patron ait oublié les végétariens : rien pour eux sur la carte. Dommage. » — Arthur, 3/5'],
          annotations: {
            'a-quenelles': { fr: 'une quenelle', en: 'a light dumpling of flour, eggs and fish or meat, often in a sauce', vi: 'một loại bánh viên nhẹ làm từ bột, trứng và cá hoặc thịt, thường ăn với nước sốt', note: null },
            'a-tablier': { fr: 'le tablier de sapeur', en: 'breaded, fried tripe (literally « the sapper’s apron »)', vi: 'lòng bò tẩm bột chiên (nghĩa đen « tạp dề lính công binh »)', note: null } } },
        mcq('w48d03-r-q6', 'reading', 'contrast', L('On what do the two reviewers agree?', 'Hai người nhận xét đồng ý ở điểm nào?'), ['The quenelles are excellent', 'The place is too noisy', 'There is food for vegetarians'], 0, L('Both praise the quenelles.', 'Cả hai đều khen món quenelle.'), { optionsVi: ['Món quenelle rất ngon', 'Quán quá ồn', 'Có món cho người ăn chay'] }),
        mcq('w48d03-r-q7', 'reading', 'subjonctif', L('« il semble que le patron ait oublié… » — why ait?', '« il semble que le patron ait oublié… » — vì sao dùng ait?'), ['il semble que + subjunctive (past)', 'It is the passé composé', 'It is a mistake'], 0, L('Week 42: il semble que + subjunctive; ait oublié = past subjunctive.', 'Tuần 42: il semble que + subjonctif; ait oublié = subjonctif quá khứ.'), { optionsVi: ['il semble que + subjonctif (quá khứ)', 'Đó là passé composé', 'Đó là một lỗi'] }),
        match('w48d03-r-e1', 'reading', 'critical-reading', L('Match each text with its intention.', 'Nối mỗi văn bản với ý đồ của nó.'),
          [['La Mère Brazier', L('informs and pays tribute', 'thông tin và tôn vinh')], ['Le bouchon le plus authentique', L('makes fun (irony)', 'chế giễu (mỉa mai)')], ['Avis 2', L('praises, then criticises', 'khen, rồi chê')]],
          L('Three texts, three intentions.', 'Ba văn bản, ba ý đồ.')),
      ],
    },
    {
      id: 'w48d03-produce', type: 'production', skill: 'writing', minutes: { 45: 7, 60: 9 }, outcomes: ['o-comparer-textes'],
      title: L('Writing: synthesise the two reviews', 'Viết: tổng hợp hai lời nhận xét'),
      steps: [
        { id: 'w48d03-w1', kind: 'write', skill: 'writing',
          prompt: L('Write a synthesis of the two reviews (50–80 words): the point of agreement, the difference, and how sure each reviewer is. No « je » before the last sentence.', 'Viết một bản tổng hợp hai lời nhận xét (50–80 từ): điểm chung, điểm khác, và mỗi người chắc chắn đến đâu. Không dùng « je » trước câu cuối.'),
          model: 'Les deux clients s’accordent sur un point : les quenelles sont excellentes. Claudine fait l’éloge du restaurant, dont elle apprécie les plats copieux et l’ambiance chaleureuse. Arthur, à l’inverse, est plus nuancé : il reconnaît la qualité de la cuisine, mais il regrette qu’il n’y ait rien pour les végétariens. Il reste prudent : selon lui, il semble que le patron les ait oubliés. Pour ma part, j’aimerais goûter ces quenelles.',
          hints: [{ re: "(?<![a-zà-ÿœ])s[’']accord", label: L('s’accorder sur.', 's’accorder sur.'), miss: L('Give the point of agreement.', 'Nêu điểm chung.') },
            { re: "(?<![a-zà-ÿœ])(à l[’']inverse|en revanche|tandis que|alors que|contrairement)", label: L('A contrast.', 'Một sự đối lập.'), miss: L('Contrast the two reviews.', 'Đối chiếu hai lời nhận xét.') },
            { re: "(?<![a-zà-ÿœ])(reconna|éloge|regrett|estim|soulign|affirm)", label: L('A reporting verb.', 'Một động từ thuật lại.'), miss: L('Report with reconnaît, regrette, fait l’éloge de…', 'Thuật lại bằng reconnaît, regrette, fait l’éloge de…') }],
          checklist: [L('Sources first, your view last.', 'Các nguồn trước, ý kiến của bạn sau cùng.'), L('50–80 words.', '50–80 từ.')] },
      ],
    },
    {
      id: 'w48d03-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 5, 60: 7 }, outcomes: ['o-lecteur-b2'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        mcq('w48d03-c1', 'vocabulary', 'culture', L('Who was Paul Bocuse’s teacher, among others?', 'Ai là một trong những người thầy của Paul Bocuse?'), ['Eugénie Brazier', 'Laurent Mourguet', 'Émile Zola'], 0, L('He was her apprentice.', 'Ông từng là người học việc của bà.')),
        mcq('w48d03-c2', 'grammar', 'subjonctif', L('« Il regrette qu’il n’y … rien pour les végétariens. »', '« Il regrette qu’il n’y … rien pour les végétariens. »'), ['ait', 'a', 'aura'], 0, L('regretter que + subjunctive (feeling).', 'regretter que + subjonctif (cảm xúc).')),
        mcq('w48d03-c3', 'vocabulary', 'food', L('« un bouchon » in Lyon is also…', '« un bouchon » ở Lyon còn là…'), ['a traditional restaurant', 'a puppet', 'a silk shop'], 0, L('And elsewhere a cork or a traffic jam.', 'Và ở nơi khác là nút chai hoặc tắc đường.'), { optionsVi: ['một quán ăn truyền thống', 'một con rối', 'một cửa hàng lụa'] }),
        mcq('w48d03-c4', 'grammar', 'critical-reading', L('Review (week 46): « soi-disant » shows…', 'Ôn (tuần 46): « soi-disant » thể hiện…'), ['doubt', 'admiration', 'certainty'], 0, L('un soi-disant expert = a so-called expert.', 'un soi-disant expert = một kẻ tự xưng là chuyên gia.'), { optionsVi: ['sự nghi ngờ', 'sự ngưỡng mộ', 'sự chắc chắn'] }),
      ],
    },
  ],
};

day.provenance.created = '2026-12-02';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-12-02', by: 'Claude (AI acting as French teacher) + automated QA', notes: "Integration day 3 (reading): the five questions of a B2 reader. Texts: the Petit Journal portrait of Eugénie Brazier (restaurant opened 1921; three Michelin stars in two restaurants in 1933, a first) and her apprentice Paul Bocuse; Hugo's ironic post on a tourist-trap bouchon; two reviews (quenelles, tablier de sapeur, cervelle de canut, andouillette). Review: **declared reading lengths inflated again** (90/70/80 → 69/61/48); « Au XXe siècle… qu'on appelait » tense clash; the synthesis model now covers « how sure each reviewer is »; « un restaurant copieux » made idiomatic; duplicate word étoile (week 22) removed." };

module.exports = day;
