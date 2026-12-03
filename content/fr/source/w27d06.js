// Week 27 · Day 6 — Week 27 review: the conditionnel and its four jobs; weekly check; the 1 May muguet. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const day = {
  ...meta(27, 6, 'b1', L('Week 27 review: a sprig of luck', 'Ôn tập tuần 27: một nhành hoa may mắn')),
  prerequisites: ['fr-b1-w27-d05'],
  outcomes: [
    { id: 'o-w27-grammar', ...L('Form the conditionnel présent and choose the right job: polite request, dream, suggestion or advice.', 'Chia conditionnel présent và chọn đúng nhiệm vụ: đề nghị lịch sự, giấc mơ, gợi ý hay lời khuyên.') },
    { id: 'o-w27-skills', ...L('Understand, give and answer softened requests and advice in real situations.', 'Hiểu, đưa ra và đáp lại những lời đề nghị và lời khuyên nhẹ nhàng trong tình huống thật.') },
  ],
  vocabulary: [],
  activities: [
    {
      id: 'w27d06-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 10, 60: 13 }, outcomes: ['o-w27-grammar'],
      title: L('Review: one tense, four jobs', 'Ôn tập: một thì, bốn nhiệm vụ'),
      grammarTopic: { id: 'g-w27-review', level: 'b1', title: L('Week 27 grammar review', 'Ôn tập ngữ pháp tuần 27') },
      steps: [
        info('w27d06-g-sum', L('The conditionnel’s job board', 'Bảng nhiệm vụ của conditionnel'), [
          { t: 'objective', text: L('This week you unlocked the conditionnel présent: the futur stem (always with its r) + the imparfait endings. Review its four jobs — and this week’s words.', 'Tuần này bạn đã mở khóa conditionnel présent: gốc futur (luôn có chữ r) + đuôi imparfait. Hãy ôn bốn nhiệm vụ của nó — cùng từ vựng tuần này.') },
          { t: 'table', head: [L('Job', 'Nhiệm vụ'), L('Tools', 'Công cụ'), L('Example', 'Ví dụ')], rows: [
            [L('polite request', 'đề nghị lịch sự'), 'je voudrais · tu pourrais ? · vous pourriez ?', 'Vous pourriez répéter, s’il vous plaît ?'],
            [L('dream, wish', 'giấc mơ, mong ước'), 'j’aimerais · ce serait · j’aurais', 'Dans ma vie idéale, j’aurais un jardin.'],
            [L('suggestion', 'gợi ý'), 'on pourrait', 'On pourrait partir le 26 juin.'],
            [L('advice', 'lời khuyên'), 'tu devrais · il faudrait · à ta place, je…', 'À ta place, je resterais prudent.']] },
          { t: 'tip', text: L('The r test: devrais, pourrait, serait all keep the futur’s r. No r (devais, pouvait, était) → you are in the imparfait, back in the past.', 'Phép thử chữ r: devrais, pourrait, serait đều giữ chữ r của futur. Không có r (devais, pouvait, était) → bạn đang ở imparfait, quay về quá khứ.') },
        ]),
        mcq('w27d06-g-e1', 'grammar', 'conditionnel', L('« Nous … tous près de la mer ! » (habiter, un rêve)', '« Nous … tous près de la mer ! » (habiter, một giấc mơ)'), ['habiterions', 'habiterons', 'habitions'], 0, L('Dream + nous → habiterions.', 'Giấc mơ + nous → habiterions.')),
        text('w27d06-g-e2', 'grammar', 'polite-phrases', L('Complete with pouvoir: Vous ___ parler plus lentement, s’il vous plaît ? (conditionnel)', 'Hoàn thành với pouvoir: Vous ___ parler plus lentement, s’il vous plaît ? (conditionnel)'), ['pourriez'], L('vous pourrez → vous pourriez: the polite question.', 'vous pourrez → vous pourriez: câu hỏi lịch sự.'), { frame: 'Vous ___ parler plus lentement, s’il vous plaît ?' }),
        mcq('w27d06-g-e3', 'grammar', 'obligation', L('Conseil d’ami : « À ta place, je … mon patron demain. » (voir)', 'Lời khuyên bạn bè: « À ta place, je … mon patron demain. » (voir)'), ['voyais', 'verrais', 'verrai'], 1, L('voir: je verrai → je verrais; à ta place opens the imagined world.', 'voir: je verrai → je verrais; à ta place mở thế giới tưởng tượng.')),
        mcq('w27d06-g-e4', 'grammar', 'conditionnel', L('Projet ou rêve ? « Cet été, nous irons à Grenoble. »', 'Dự định hay giấc mơ? « Cet été, nous irons à Grenoble. »'), ['Un projet (futur)', 'Un rêve (conditionnel)'], 0, L('irons — no conditional ending: a real plan.', 'irons — không có đuôi conditionnel: một dự định thật.'), { optionsVi: ['Dự định (futur)', 'Giấc mơ (conditionnel)'] }),
        text('w27d06-g-e5', 'grammar', 'obligation', L('Complete with devoir: Tu ___ économiser un peu chaque mois. (conseil doux)', 'Hoàn thành với devoir: Tu ___ économiser un peu chaque mois. (lời khuyên dịu)'), ['devrais'], L('tu devras → tu devrais: gentle advice keeps the r.', 'tu devras → tu devrais: lời khuyên dịu giữ chữ r.'), { frame: 'Tu ___ économiser un peu chaque mois.' }),
        order('w27d06-g-e6', 'grammar', 'plans', L('Put the words in order: “We could leave on Saturday.”', 'Sắp xếp các từ: “Chúng ta có thể đi vào thứ bảy.”'),
          ['On', 'pourrait', 'partir', 'samedi'], L('on pourrait + infinitive: the suggestion.', 'on pourrait + nguyên mẫu: lời gợi ý.'), ['partir', 'On', 'samedi', 'pourrait'], { alts: [['samedi', 'On', 'pourrait', 'partir']] }),
        mcq('w27d06-g-e7', 'grammar', 'obligation', L('« Tu devais réserver » et « tu devrais réserver » :', '« Tu devais réserver » và « tu devrais réserver »:'), ['both are advice', 'devais = past (imparfait), devrais = advice (conditionnel)', 'both are past'], 1, L('The r makes the advice.', 'Chữ r tạo nên lời khuyên.'), { optionsVi: ['cả hai là lời khuyên', 'devais = quá khứ (imparfait), devrais = lời khuyên (conditionnel)', 'cả hai là quá khứ'] }),
      ],
    },
    {
      id: 'w27d06-listen', type: 'listening', skill: 'listening', minutes: { 45: 9, 60: 12 }, outcomes: ['o-w27-skills'],
      title: L('Listening check', 'Kiểm tra nghe'),
      steps: [
        { id: 'w27d06-l-d1', kind: 'dialogue', heading: L('Le muguet du 1er mai', 'Hoa linh lan ngày 1 tháng năm'), context: L('Saturday 1 May, la fête du Travail. The Croix-Rousse market smells of lily of the valley — and Bastien keeps a promise.', 'Thứ bảy, ngày 1 tháng năm, fête du Travail. Chợ Croix-Rousse thơm mùi linh lan — và Bastien giữ một lời hứa.'), lines: [
          { sp: 'Bastien', fr: 'Comme promis : un brin de muguet pour tout le monde ! Joyeux 1er mai !', en: 'As promised: a sprig of lily of the valley for everyone! Happy 1st of May!', vi: 'Như đã hứa: một nhành linh lan cho mọi người! Chúc mừng ngày 1 tháng năm!' },
          { sp: 'Linh', fr: 'Merci ! Mais pourquoi tout le monde vend du muguet aujourd’hui — même les enfants, au coin de la rue ?', en: 'Thank you! But why is everyone selling lily of the valley today — even the children on the street corner?', vi: 'Cảm ơn! Nhưng sao hôm nay ai cũng bán linh lan — cả trẻ con ở góc phố nữa?' },
          { sp: 'Bastien', fr: 'C’est la tradition : le 1er mai, tout le monde peut vendre du muguet dans la rue, sans magasin. Et cette petite fleur porte bonheur — parfait pour les examens de juin !', en: 'It’s the tradition: on 1 May, anyone may sell lily of the valley in the street, without a shop. And this little flower brings luck — perfect for the June exams!', vi: 'Đó là truyền thống: ngày 1 tháng năm, ai cũng được bán linh lan trên phố, không cần cửa hàng. Và bông hoa nhỏ này mang lại may mắn — thật hoàn hảo cho kỳ thi tháng sáu!' },
          { sp: 'Yuki', fr: 'Au Japon, nous n’avons pas cette fête. Et aujourd’hui, presque tout est fermé ! C’est le jour où personne ne travaille ?', en: 'In Japan we don’t have this holiday. And today almost everything is closed! Is it the day nobody works?', vi: 'Ở Nhật chúng tôi không có lễ này. Mà hôm nay gần như mọi thứ đều đóng cửa! Đây là ngày không ai làm việc à?' },
          { sp: 'Sofia', fr: 'Presque personne — pas l’hôpital ! Moi, je travaille cette nuit. Mais d’abord : le marché, le soleil, et mon brin de muguet.', en: 'Almost nobody — not the hospital! I work tonight. But first: the market, the sun, and my sprig of lily of the valley.', vi: 'Gần như không ai — trừ bệnh viện! Tôi làm ca đêm nay. Nhưng trước hết: chợ, nắng, và nhành linh lan của tôi.' },
          { sp: 'Linh', fr: 'Je voudrais envoyer un brin à Hanoï, à ma grand-mère… mais une photo, ce serait plus prudent !', en: 'I would like to send a sprig to Hanoi, to my grandmother… but a photo would be wiser!', vi: 'Em muốn gửi một nhành về Hà Nội cho bà… nhưng một tấm ảnh thì chắc là khôn ngoan hơn!' }],
          glossary: [['joyeux / joyeuse', L('happy (in wishes): joyeux 1er mai !', 'vui vẻ (trong lời chúc): joyeux 1er mai !')], ['la fête du Travail', L('Labour Day (1 May), a public holiday — férié (week 23)', 'Ngày Quốc tế Lao động (1 tháng năm), ngày nghỉ lễ — férié (tuần 23)')]] },
        mcq('w27d06-l-q1', 'listening', 'traditions', L('What is special about selling muguet on 1 May?', 'Việc bán linh lan ngày 1 tháng năm có gì đặc biệt?'), ['Only florists may sell it', 'Anyone may sell it in the street', 'It is forbidden'], 1, L('tout le monde peut vendre du muguet dans la rue.', 'tout le monde peut vendre du muguet dans la rue.'), { optionsVi: ['Chỉ người bán hoa được bán', 'Ai cũng được bán trên phố', 'Bị cấm'] }),
        mcq('w27d06-l-q2', 'listening', 'traditions', L('Why does Bastien give the sprigs?', 'Vì sao Bastien tặng những nhành hoa?'), ['They bring luck — and June exams are coming', 'They are cheap', 'His grandmother sells them'], 0, L('cette petite fleur porte bonheur… pour les examens de juin.', 'cette petite fleur porte bonheur… pour les examens de juin.'), { optionsVi: ['Chúng mang may mắn — và kỳ thi tháng sáu sắp đến', 'Chúng rẻ', 'Bà của cậu ấy bán chúng'] }),
        mcq('w27d06-l-q3', 'listening', 'traditions', L('Who still works on 1 May?', 'Ai vẫn làm việc ngày 1 tháng năm?'), ['Chloé, at the shop', 'Sofia, at the hospital tonight', 'Mme Dubois, in class'], 1, L('pas l’hôpital ! Moi, je travaille cette nuit.', 'pas l’hôpital ! Moi, je travaille cette nuit.'), { optionsVi: ['Chloé, ở cửa hàng', 'Sofia, ở bệnh viện đêm nay', 'Cô Dubois, trong lớp'] }),
        mcq('w27d06-l-q4', 'listening', 'conditionnel', L('« Une photo, ce serait plus prudent » — Linh uses the conditionnel to…', '« Une photo, ce serait plus prudent » — Linh dùng conditionnel để…'), ['give an order', 'tell a memory', 'weigh an imagined idea softly'], 2, L('ce serait: the gentle, imagined comparison.', 'ce serait: phép so sánh tưởng tượng, nhẹ nhàng.'), { optionsVi: ['ra lệnh', 'kể một kỷ niệm', 'cân nhắc nhẹ nhàng một ý tưởng tưởng tượng'] }),
        dictation('w27d06-l-dict1', 'Le premier mai, on offre un brin de muguet : il porte bonheur.', L('The tradition, in one sentence.', 'Cả truyền thống, trong một câu.')),
      ],
    },
    {
      id: 'w27d06-read', type: 'reading', skill: 'reading', minutes: { 45: 8, 60: 10 }, outcomes: ['o-w27-skills'],
      title: L('Reading check', 'Kiểm tra đọc'),
      steps: [
        { id: 'w27d06-r-text', kind: 'reading', heading: L('Linh’s email to Thu: the week of dreams', 'Email của Linh gửi Thu: tuần của những giấc mơ'), words: 131, origin: 'original',
          intro: L('Saturday evening: Linh sums up the conditional week for her cousin.', 'Tối thứ bảy: Linh tóm tắt tuần học conditionnel cho chị họ.'),
          paras: [
            'Chère Thu,',
            'Cette semaine, nous avons appris le temps des rêves : le conditionnel. Avec un million d’euros, Karim achèterait son café, Léa ouvrirait une maison pour les vieux chiens, et moi… j’enverrais un billet d’avion à toute ma famille !',
            'Jeudi, j’ai enfin présenté Omar à Minh. Deux rêves de cuisine à la même table — ils pourraient parler pendant des heures ! Nous avons donné nos conseils à Omar : il devrait garder son travail et économiser, une étape après l’autre.',
            'Grande nouvelle aussi : le voyage à Grenoble serait le samedi 26 juin, juste avant mon départ. Le grand phở nous attend !',
            'Ce matin, Bastien a offert du muguet à tout le monde. Ça porte bonheur, paraît-il. Résultats du concours le 5 juin — je garde mon brin !',
            'Je t’embrasse,',
            'Linh'],
          annotations: {
            'a-enverrais': { fr: 'j’enverrais', en: 'I would send (envoyer: j’enverrai → j’enverrais)', vi: 'tôi sẽ gửi (envoyer: j’enverrai → j’enverrais)', note: null },
            'a-parait-il': { fr: 'paraît-il', en: 'so they say, apparently', vi: 'nghe nói vậy', note: null } } },
        mcq('w27d06-r-q1', 'reading', 'conditionnel', L('« Karim achèterait son café » — why the conditionnel?', '« Karim achèterait son café » — vì sao dùng conditionnel?'), ['It already happened', 'It is a dream with an imagined million', 'It is a plan for May'], 1, L('The radio game: avec un million d’euros…', 'Trò chơi trên đài: avec un million d’euros…'), { optionsVi: ['Việc đó đã xảy ra', 'Đó là giấc mơ với một triệu euro tưởng tượng', 'Đó là kế hoạch cho tháng năm'] }),
        mcq('w27d06-r-q2', 'reading', 'obligation', L('What advice did the friends give Omar?', 'Các bạn đã khuyên Omar điều gì?'), ['Rent the restaurant now', 'Say no to his boss', 'Keep his job and save, step by step'], 2, L('il devrait garder son travail et économiser, une étape après l’autre.', 'il devrait garder son travail et économiser, une étape après l’autre.'), { optionsVi: ['Thuê nhà hàng ngay', 'Từ chối ông chủ', 'Giữ việc làm và tiết kiệm, từng bước một'] }),
        mcq('w27d06-r-q3', 'reading', 'plans', L('« Le voyage à Grenoble serait le samedi 26 juin » — serait, because the date is…', '« Le voyage à Grenoble serait le samedi 26 juin » — serait, vì ngày đó…'), ['confirmed and bought', 'still a proposal, waiting for the grandmother’s yes', 'already past'], 1, L('Bastien still has to ask his grandmother — so the conditionnel softens it.', 'Bastien còn phải hỏi bà — nên conditionnel làm mềm thông tin.'), { optionsVi: ['đã chốt và mua vé', 'vẫn là đề xuất, chờ bà đồng ý', 'đã qua rồi'] }),
        mcq('w27d06-r-q4', 'reading', 'traditions', L('Why does Linh keep her sprig of muguet?', 'Vì sao Linh giữ nhành linh lan?'), ['To sell it', 'For luck — the contest results come on 5 June', 'To send it to Hanoi'], 1, L('Ça porte bonheur… résultats le 5 juin.', 'Ça porte bonheur… résultats le 5 juin.'), { optionsVi: ['Để bán', 'Để lấy may — kết quả cuộc thi ngày 5 tháng sáu', 'Để gửi về Hà Nội'] }),
      ],
    },
    {
      id: 'w27d06-produce', type: 'production', skill: 'writing', minutes: { 45: 10, 60: 14 }, outcomes: ['o-w27-skills'],
      title: L('Writing and speaking check', 'Kiểm tra viết và nói'),
      steps: [
        { id: 'w27d06-w1', kind: 'write', skill: 'writing',
          prompt: L('A friend wants to learn your language. In 50–70 words, give three pieces of advice with three different tools (tu devrais, tu pourrais, à ta place / il faudrait) and one dream result (ce serait…).', 'Một người bạn muốn học ngôn ngữ của bạn. Trong 50–70 từ, hãy cho ba lời khuyên bằng ba công cụ khác nhau (tu devrais, tu pourrais, à ta place / il faudrait) và một kết quả trong mơ (ce serait…).'),
          model: 'Tu veux apprendre le vietnamien ? Quelle bonne décision ! D’abord, tu devrais écouter des chansons — la musique reste dans la tête. Ensuite, tu pourrais trouver un échange de langue, comme moi avec Bastien. À ta place, je parlerais tout de suite, sans honte : les erreurs sont tes amies. Dans un an, nous pourrions parler ensemble — ce serait merveilleux !',
          hints: [{ re: "(?<![a-zà-ÿœ])(devrais|devriez)(?![a-zà-ÿœ])", label: L('Advice with devoir.', 'Đã có lời khuyên với devoir.'), miss: L('Use: tu devrais…', 'Dùng: tu devrais…') },
            { re: "(?<![a-zà-ÿœ])(pourrais|pourriez|faudrait|à ta place|à votre place)(?![a-zà-ÿœ])", label: L('A second, different tool.', 'Đã có công cụ thứ hai, khác.'), miss: L('Add: tu pourrais…, il faudrait… or à ta place, je…', 'Thêm: tu pourrais…, il faudrait… hoặc à ta place, je…') },
            { re: "(?<![a-zà-ÿœ])(serait|serions|seraient|pourrions)(?![a-zà-ÿœ])", label: L('A dream result.', 'Đã có kết quả trong mơ.'), miss: L('Close with: ce serait…', 'Kết bằng: ce serait…') }],
          checklist: [L('Three different advice tools.', 'Ba công cụ khuyên khác nhau.'), L('50 to 70 words.', 'Từ 50 đến 70 từ.')] },
        { id: 'w27d06-s1', kind: 'speak', skill: 'speaking',
          prompt: L('June oral practice: answer aloud — « Qu’est-ce que vous feriez avec une année libre ? » Three sentences in the conditionnel, then one polite question back.', 'Luyện thi nói tháng sáu: trả lời to — « Qu’est-ce que vous feriez avec une année libre ? » Ba câu ở conditionnel, rồi một câu hỏi lịch sự đáp lại.'),
          question: 'Qu’est-ce que vous feriez avec une année libre ?', reference: 'Avec une année libre, je voyagerais d’abord au Vietnam, pour revoir ma famille. Ensuite, j’apprendrais à faire la cuisine de ma grand-mère. Et je lirais tous les livres qui m’attendent. Et vous, qu’est-ce que vous feriez ?' },
        { id: 'w27d06-s2', kind: 'speak', skill: 'speaking', optional45: true,
          prompt: L('Retell the week in three sentences: one dream (radio), one piece of advice (Omar), one suggestion (Grenoble).', 'Kể lại tuần này trong ba câu: một giấc mơ (đài), một lời khuyên (Omar), một gợi ý (Grenoble).'),
          question: 'Alors, cette semaine du conditionnel ?', reference: 'À la radio, Léa ouvrirait une maison pour les vieux chiens avec son million. Nous avons dit à Omar qu’il devrait économiser, une étape après l’autre. Et pour Grenoble, on pourrait partir le 26 juin — ce serait parfait !' },
      ],
    },
    {
      id: 'w27d06-check', type: 'consolidation', skill: 'review', minutes: { 45: 8, 60: 11 }, outcomes: ['o-w27-grammar', 'o-w27-skills'],
      title: L('Weekly check', 'Kiểm tra tuần'),
      steps: [
        info('w27d06-c-intro', L('Your week 27 self-check', 'Tự kiểm tra tuần 27'), [
          { t: 'p', text: L('Ten questions on this week. Aim for at least eight correct. This is a self-check for practice, not an official or scored test; review any lesson where you miss more than one question.', 'Mười câu hỏi về tuần này. Hãy cố gắng đúng ít nhất tám câu. Đây là bài tự kiểm tra để luyện tập, không phải bài thi chính thức hay có chấm điểm; hãy ôn lại bài học nào bạn sai nhiều hơn một câu.') },
        ]),
        mcq('w27d06-c1', 'grammar', 'conditionnel', L('Le conditionnel se construit avec…', 'Conditionnel được cấu tạo từ…'), ['le futur + les terminaisons de l’imparfait', 'le présent + les terminaisons du futur', 'l’imparfait + les terminaisons du présent'], 0, L('futur stem + imparfait endings — je parlerai → je parlerais.', 'gốc futur + đuôi imparfait — je parlerai → je parlerais.')),
        text('w27d06-c2', 'grammar', 'polite-phrases', L('Complete with vouloir: Je ___ un brin de muguet, s’il vous plaît. (poli)', 'Hoàn thành với vouloir: Je ___ un brin de muguet, s’il vous plaît. (lịch sự)'), ['voudrais'], L('je voudrais — where this week began.', 'je voudrais — nơi tuần này bắt đầu.'), { frame: 'Je ___ un brin de muguet, s’il vous plaît.' }),
        mcq('w27d06-c3', 'grammar', 'conditionnel', L('« Dans ma vie idéale, j’… un grand jardin. »', '« Dans ma vie idéale, j’… un grand jardin. »'), ['aurai', 'avais', 'aurais'], 2, L('A dream → j’aurais.', 'Giấc mơ → j’aurais.')),
        mcq('w27d06-c4', 'listening', 'conditionnel', L('Listen. Plan or dream?', 'Nghe. Dự định hay giấc mơ?'), ['Plan — elle sera', 'Dream — elle serait'], 1, L('[sə.ʁɛ]: serait.', '[sə.ʁɛ]: serait.'), { audio: 'Avec un jardin, elle serait très contente.', optionsVi: ['Dự định — elle sera', 'Giấc mơ — elle serait'] }),
        text('w27d06-c5', 'grammar', 'obligation', L('Complete with falloir: Il ___ réserver les billets de train avant juin. (conseil doux)', 'Hoàn thành với falloir: Il ___ réserver les billets de train avant juin. (lời khuyên dịu)'), ['faudrait'], L('il faudrait: soft, general advice.', 'il faudrait: lời khuyên mềm, chung.'), { frame: 'Il ___ réserver les billets de train avant juin.' }),
        mcq('w27d06-c6', 'grammar', 'obligation', L('L’outil le plus doux pour un conseil :', 'Công cụ dịu nhất cho một lời khuyên:'), ['Il faut partir tôt.', 'Pars tôt !', 'À ta place, je partirais tôt.'], 2, L('à ta place + conditionnel: advice from a friend.', 'à ta place + conditionnel: lời khuyên từ một người bạn.')),
        mcq('w27d06-c7', 'vocabulary', 'traditions', L('Le 1er mai, on offre…', 'Ngày 1 tháng năm, người ta tặng…'), ['un couteau', 'un brin de muguet', 'un trésor'], 1, L('…et il porte bonheur.', '…và nó mang lại may mắn.')),
        mcq('w27d06-c8', 'grammar', 'polite-phrases', L('Poliment, à un inconnu :', 'Lịch sự, với một người lạ:'), ['Tu pourrais m’aider ?', 'Vous pourriez m’aider, s’il vous plaît ?', 'Aide-moi !'], 1, L('vous + pourriez + s’il vous plaît.', 'vous + pourriez + s’il vous plaît.')),
        mcq('w27d06-c9', 'listening', 'obligation', L('Listen. Is this advice or the past?', 'Nghe. Đây là lời khuyên hay quá khứ?'), ['Advice — tu devrais', 'Past — tu devais'], 0, L('[də.vʁɛ]: the r of devrais.', '[də.vʁɛ]: chữ r của devrais.'), { audio: 'Tu devrais parler avec ta patronne.', optionsVi: ['Lời khuyên — tu devrais', 'Quá khứ — tu devais'] }),
        mcq('w27d06-c10', 'vocabulary', 'obligation', L('Garde ton travail pour le moment, … le loyer sera difficile à payer.', 'Garde ton travail pour le moment, … le loyer sera difficile à payer.'), ['sinon', 'ensuite', 'pourtant'], 0, L('sinon = otherwise: the warning word.', 'sinon = nếu không thì: từ cảnh báo.')),
      ],
    },
  ],
};

day.provenance.created = '2026-12-01';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-12-01', by: 'Claude (AI acting as French teacher) + automated QA', notes: "The clitic en slipped into Bastien's muguet line (« vous en aurez besoin ») — removed, en arrives in week 29. dès (untaught) removed from the writing model. One check item accidentally written with Vietnamese inside the English options — rebuilt with whole-word French options. 1 May 2027 verified as a Saturday; the anyone-may-sell-muguet rule and the fête du Travail closure are real French facts; Sofia's night shift and the hospital exception match her file." };

require('./_culture')(day);
module.exports = day;
