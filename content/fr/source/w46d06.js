// Week 46 · Day 6 — Review and weekly check: critical reading in five tools — reporting verbs and stance, fact / opinion / rumour, the author's intention and irony, synthesis of two sources, presenting a document. Listening (Saturday 11 September, Bastien's walk on the rue de la République in Lyon: the prefect Vaïsse and the « rue Impériale » of the 1850s), reading (a Petit Journal synthesis on Haussmann's Paris, 1853–1870), writing and speaking checks, 10-item self-check. No new words. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const day = {
  ...meta(46, 6, 'b2', L('Review: reading with a critical eye', 'Ôn tập: đọc bằng con mắt phản biện')),
  prerequisites: ['fr-b2-w46-d05'],
  outcomes: [
    { id: 'o-w46-grammar', ...L('Use the week’s tools: reporting verbs, markers of fact and rumour, intention words, synthesis connectors, the plan of a presentation.', 'Dùng công cụ của tuần: động từ thuật lại, dấu hiệu của sự thật và tin đồn, từ chỉ ý đồ, từ nối tổng hợp, dàn ý bài trình bày.') },
    { id: 'o-w46-skills', ...L('Read and listen critically, and write a short balanced synthesis.', 'Đọc và nghe một cách phản biện, và viết một bản tổng hợp ngắn, cân bằng.') },
  ],
  vocabulary: [],
  activities: [
    {
      id: 'w46d06-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 10, 60: 13 }, outcomes: ['o-w46-grammar'],
      title: L('The week in one table, and mixed review', 'Cả tuần trong một bảng, và ôn tập tổng hợp'),
      grammarTopic: { id: 'g-w46-review', level: 'b2', title: L('Week 46 summary: reporting verbs, fact / opinion / rumour, intention and irony, synthesis, presenting a document', 'Tổng kết tuần 46: động từ thuật lại, sự thật / ý kiến / tin đồn, ý đồ và mỉa mai, tổng hợp, trình bày tài liệu') },
      steps: [
        info('w46d06-g-i1', L('Critical reading: five questions', 'Đọc phản biện: năm câu hỏi'), [
          { t: 'table', head: [L('Day', 'Ngày'), L('Question', 'Câu hỏi'), L('Tools', 'Công cụ')], rows: [
            [L('Monday', 'Thứ hai'), L('What does the author say — and do I believe it?', 'Tác giả nói gì — và tôi có tin không?'), 'affirmer · souligner · admettre · prétendre · nier que + subjonctif'],
            [L('Tuesday', 'Thứ ba'), L('Fact, opinion or rumour?', 'Sự thật, ý kiến hay tin đồn?'), 'à mon avis · il paraît que · soi-disant · conditionnel'],
            [L('Wednesday', 'Thứ tư'), L('What does the text want?', 'Văn bản muốn gì?'), 'vise à · dénonce · fait l’éloge de · se moque de · ironie'],
            [L('Thursday', 'Thứ năm'), L('What do two sources share, and where do they differ?', 'Hai nguồn có điểm gì chung, khác nhau ở đâu?'), 's’accordent sur · si… au contraire · contrairement à · quant à'],
            [L('Friday', 'Thứ sáu'), L('How do I present a document?', 'Tôi trình bày một tài liệu thế nào?'), 'traite de · il s’agit de · la problématique · je prends position']] },
          { t: 'p', text: L('The week’s lesson: a critical reader is not a negative reader. It is someone who knows who speaks, what can be checked, and what the text wants from them — before deciding.', 'Bài học của tuần: người đọc phản biện không phải người đọc tiêu cực. Đó là người biết ai đang nói, điều gì kiểm chứng được, và văn bản muốn gì ở mình — trước khi quyết định.') },
        ]),
        mcq('w46d06-g-e1', 'grammar', 'critical-reading', L('You think the claim is false: « Le guide … que Haussmann a construit Lyon. »', 'Bạn nghĩ điều được nói là sai: « Le guide … que Haussmann a construit Lyon. »'), ['souligne', 'prétend', 'reconnaît'], 1, L('prétendre que = the reporter doubts it.', 'prétendre que = người thuật lại nghi ngờ.')),
        mcq('w46d06-g-e2', 'grammar', 'subjonctif', L('« Ses adversaires nient que ces boulevards … beaux. »', '« Ses adversaires nient que ces boulevards … beaux. »'), ['sont', 'soient', 'seront'], 1, L('nier que → subjunctive.', 'nier que → subjonctif.')),
        mcq('w46d06-g-e3', 'grammar', 'critical-reading', L('« Il paraît que la rue va devenir piétonne. » This is…', '« Il paraît que la rue va devenir piétonne. » Đây là…'), ['an opinion', 'a fact', 'a rumour'], 2, L('il paraît que = unverified.', 'il paraît que = chưa kiểm chứng.'), { optionsVi: ['một ý kiến', 'một sự thật', 'một tin đồn'] }),
        mcq('w46d06-g-e4', 'grammar', 'critical-reading', L('« Bravo pour les travaux, la rue est fermée depuis un an ! » The tone is…', '« Bravo pour les travaux, la rue est fermée depuis un an ! » Giọng điệu là…'), ['admiring', 'neutral', 'ironic'], 2, L('Praise contradicted by a fact: irony.', 'Lời khen bị một sự thật phủ nhận: mỉa mai.'), { optionsVi: ['ngưỡng mộ', 'trung tính', 'mỉa mai'] }),
        text('w46d06-g-e5', 'grammar', 'contrast', L('One word: « ___ au premier auteur, le second défend Haussmann. »', 'Một từ: « ___ au premier auteur, le second défend Haussmann. »'), ['Contrairement', 'contrairement'], L('contrairement à + noun.', 'contrairement à + danh từ.'), { frame: '___ au premier auteur, le second défend Haussmann.' }),
        mcq('w46d06-g-e6', 'grammar', 'presentations', L('Which sentence is correct?', 'Câu nào đúng?'), ['Ce texte s’agit de Haussmann.', 'Ce texte traite de Haussmann.', 'Ce texte traite Haussmann de.'], 1, L('traiter de; s’agir de only with il.', 'traiter de; s’agir de chỉ đi với il.')),
      ],
    },
    {
      id: 'w46d06-listen', type: 'listening', skill: 'listening', minutes: { 45: 9, 60: 12 }, outcomes: ['o-w46-skills'],
      title: L('Listening: a walk on the rue de la République', 'Nghe: dạo bộ trên phố République'),
      steps: [
        { id: 'w46d06-l-d1', kind: 'dialogue', heading: L('« Le Haussmann lyonnais »', '« Haussmann của Lyon »'), context: L('Saturday 11 September, 10 h, on the rue de la République in Lyon. Bastien, the architecture student, shows Linh and Minh the buildings (tu between friends).', 'Thứ bảy, ngày 11 tháng chín, 10 giờ, trên phố République ở Lyon. Bastien, sinh viên kiến trúc, chỉ cho Linh và Minh các tòa nhà (bạn bè xưng tu).'), lines: [
          { sp: 'Bastien', fr: 'Regardez ces façades : toutes à la même hauteur, avec des balcons. Ça vous rappelle Paris, non ?', en: 'Look at these façades: all the same height, with balconies. Reminds you of Paris, doesn’t it?', vi: 'Nhìn những mặt tiền này xem: tất cả cùng một độ cao, có ban công. Gợi nhớ Paris, đúng không?' },
          { sp: 'Minh', fr: 'Oui ! Il paraît que c’est Haussmann qui a construit cette rue.', en: 'Yes! Apparently it was Haussmann who built this street.', vi: 'Đúng! Nghe nói chính Haussmann đã xây con phố này.' },
          { sp: 'Bastien', fr: 'Pas tout à fait. Haussmann était préfet à Paris. À Lyon, à la même époque, c’est le préfet Vaïsse qui a ouvert cette rue, dans les années 1850. Sous le Second Empire, elle s’appelait la rue Impériale.', en: 'Not quite. Haussmann was prefect in Paris. In Lyon, at the same period, it was the prefect Vaïsse who opened this street, in the 1850s. Under the Second Empire it was called the rue Impériale.', vi: 'Không hẳn. Haussmann là tỉnh trưởng ở Paris. Ở Lyon, cùng thời kỳ đó, chính tỉnh trưởng Vaïsse đã mở con phố này, vào những năm 1850. Dưới thời Đệ nhị Đế chế, nó có tên là phố Impériale (phố Hoàng đế).' },
          { sp: 'Linh', fr: 'Donc ton « il paraît que », Minh, c’était une rumeur. Bastien, ta source, c’est quoi ?', en: 'So your “il paraît que”, Minh, was a rumour. Bastien, what’s your source?', vi: 'Vậy câu « nghe nói » của cậu, Minh, là một tin đồn. Bastien, nguồn của cậu là gì?' },
          { sp: 'Bastien', fr: 'Mon cours d’histoire de l’architecture. Mais je reconnais que les deux préfets se ressemblent : ils ont démoli beaucoup de vieilles maisons pour ouvrir de grandes rues droites.', en: 'My architectural history course. But I admit that the two prefects are alike: they pulled down many old houses to open big straight streets.', vi: 'Bài giảng lịch sử kiến trúc của mình. Nhưng mình thừa nhận hai ông tỉnh trưởng giống nhau: họ đã phá dỡ nhiều ngôi nhà cũ để mở những con phố lớn và thẳng.' },
          { sp: 'Minh', fr: 'Et c’était une bonne idée ?', en: 'And was it a good idea?', vi: 'Và đó có phải là một ý hay không?' },
          { sp: 'Bastien', fr: 'Ça, c’est une question d’opinion ! Les rues sont plus claires et plus saines… mais un quartier entier a disparu. Lisez l’article du Petit Journal sur Haussmann : il présente les deux points de vue.', en: 'That’s a matter of opinion! The streets are lighter and healthier… but a whole district disappeared. Read the Petit Journal article on Haussmann: it presents both points of view.', vi: 'Cái đó là chuyện ý kiến! Các con phố sáng sủa và trong lành hơn… nhưng cả một khu phố đã biến mất. Hãy đọc bài báo của Petit Journal về Haussmann: nó trình bày cả hai quan điểm.' }],
          glossary: [['piéton / piétonne', L('pedestrian (une rue piétonne = a street for walkers only)', 'dành cho người đi bộ (une rue piétonne = phố đi bộ)')], ['un préfet', L('a prefect, the State’s representative in a département', 'tỉnh trưởng, đại diện của Nhà nước ở một tỉnh')], ['la façade', L('the front of a building', 'mặt tiền')], ['sain / saine', L('healthy', 'trong lành, lành mạnh')], ['impérial', L('imperial (here: of Napoleon III’s Second Empire)', 'thuộc đế chế (ở đây: Đệ nhị Đế chế của Napoléon III)')]] },
        mcq('w46d06-l-q1', 'listening', 'critical-reading', L('Minh’s « il paraît que c’est Haussmann… » turns out to be…', 'Câu « Il paraît que c’est Haussmann… » của Minh hóa ra là…'), ['Bastien’s opinion', 'a checked fact', 'a rumour: it was the prefect Vaïsse in Lyon'], 2, L('Haussmann worked in Paris; in Lyon it was Vaïsse.', 'Haussmann làm việc ở Paris; ở Lyon là Vaïsse.'), { optionsVi: ['ý kiến của Bastien', 'một sự thật đã kiểm chứng', 'một tin đồn: ở Lyon là tỉnh trưởng Vaïsse'] }),
        mcq('w46d06-l-q2', 'listening', 'culture', L('What was the rue de la République called under the Second Empire?', 'Dưới thời Đệ nhị Đế chế, phố République có tên là gì?'), ['la rue des Lumières', 'la rue Haussmann', 'la rue Impériale'], 2, L('la rue Impériale — under the Second Empire.', 'la rue Impériale — dưới thời Đệ nhị Đế chế.')),
        mcq('w46d06-l-q3', 'listening', 'critical-reading', L('What does Bastien admit (reconnaît)?', 'Bastien thừa nhận (reconnaît) điều gì?'), ['That Haussmann lived in Lyon', 'That he has no source', 'That the two prefects are alike'], 2, L('« je reconnais que les deux préfets se ressemblent ».', '« mình thừa nhận hai ông tỉnh trưởng giống nhau ».'), { optionsVi: ['Rằng Haussmann sống ở Lyon', 'Rằng cậu không có nguồn', 'Rằng hai ông tỉnh trưởng giống nhau'] }),
        mcq('w46d06-l-q4', 'listening', 'critical-reading', L('« Et c’était une bonne idée ? » — Bastien answers that this is…', '« Et c’était une bonne idée ? » — Bastien trả lời rằng đây là…'), ['a simple fact', 'a question of opinion, with arguments on both sides', 'a rumour'], 1, L('Opinion: lighter, healthier streets vs a lost district.', 'Ý kiến: phố sáng và trong lành hơn so với một khu phố đã mất.'), { optionsVi: ['một sự thật đơn giản', 'chuyện ý kiến, có lý lẽ cho cả hai phía', 'một tin đồn'] }),
        dictation('w46d06-l-dict1', 'Je reconnais que les deux préfets se ressemblent.', L('reconnais [ʁə.kɔ.nɛ]; se ressemblent [sə ʁə.sɑ̃bl].', 'reconnais [ʁə.kɔ.nɛ]; se ressemblent [sə ʁə.sɑ̃bl].')),
      ],
    },
    {
      id: 'w46d06-read', type: 'reading', skill: 'reading', minutes: { 45: 8, 60: 10 }, outcomes: ['o-w46-skills'],
      title: L('Reading: « Haussmann, génie ou démolisseur ? »', 'Đọc: « Haussmann, thiên tài hay kẻ phá hủy? »'),
      steps: [
        { id: 'w46d06-r-text1', kind: 'reading', heading: L('Le Petit Journal — « Haussmann, génie ou démolisseur ? »', 'Le Petit Journal — « Haussmann, thiên tài hay kẻ phá hủy? »'), words: 90, origin: 'original',
          intro: L('The article Bastien mentioned, from the neighbourhood paper’s « Histoire » page. (un génie = a genius; un démolisseur = a demolisher.)', 'Bài báo mà Bastien nhắc đến, trên trang « Lịch sử » của tờ báo khu phố. (un génie = thiên tài; un démolisseur = kẻ phá hủy.)'),
          paras: [
            'De 1853 à 1870, sous Napoléon III, le préfet Haussmann transforme Paris : grands boulevards, immeubles de pierre aux façades {{alignées|a-alignees}}, parcs, {{égouts|a-egouts}}. C’est le Paris que les touristes admirent aujourd’hui.',
            'Ses défenseurs soulignent que la ville est devenue plus saine et plus facile à traverser. Ses {{adversaires|a-adversaires}}, à l’inverse, affirment qu’il a {{détruit|a-detruit}} le vieux Paris et que beaucoup d’habitants pauvres ont dû partir loin du centre.',
            'Les deux camps s’accordent sur un point : sans Haussmann, Paris ne ressemblerait pas à Paris. À vous de juger !'],
          annotations: {
            'a-alignees': { fr: 'aligné(e)', en: 'in a straight line, lined up', vi: 'thẳng hàng', note: null },
            'a-egouts': { fr: 'un égout', en: 'a sewer', vi: 'cống ngầm', note: null },
            'a-adversaires': { fr: 'un adversaire', en: 'an opponent', vi: 'đối thủ, người phản đối', note: null },
            'a-detruit': { fr: 'détruire', en: 'to destroy', vi: 'phá hủy', note: null } } },
        mcq('w46d06-r-q1', 'reading', 'culture', L('When did Haussmann transform Paris?', 'Haussmann cải tạo Paris khi nào?'), ['1969–1977', '1789–1799, during the Revolution', '1853–1870, under Napoleon III'], 2, L('Under the Second Empire.', 'Dưới thời Đệ nhị Đế chế.'), { optionsVi: ['1969–1977', '1789–1799, thời Cách mạng', '1853–1870, dưới thời Napoléon III'] }),
        mcq('w46d06-r-q2', 'reading', 'critical-reading', L('What do his opponents (adversaires) say?', 'Những người phản đối (adversaires) nói gì?'), ['He destroyed old Paris and poor residents had to move far from the centre', 'The city became healthier', 'The boulevards are too narrow'], 0, L('« à l’inverse, affirment qu’il a détruit le vieux Paris… »', '« ngược lại, khẳng định rằng ông đã phá hủy Paris cổ… »'), { optionsVi: ['Ông đã phá hủy Paris cổ và cư dân nghèo phải chuyển xa trung tâm', 'Thành phố trở nên trong lành hơn', 'Các đại lộ quá hẹp'] }),
        mcq('w46d06-r-q3', 'reading', 'critical-reading', L('Is the article one-sided (partial)?', 'Bài báo có phiến diện (partial) không?'), ['No: it presents both sides and leaves the judgement to the reader', 'Yes: it only praises Haussmann', 'Yes: it only attacks Haussmann'], 0, L('« À vous de juger ! » — a synthesis, not an opinion piece.', '« Bạn tự đánh giá! » — một bản tổng hợp, không phải bài nêu ý kiến.'), { optionsVi: ['Không: nó trình bày cả hai phía và để người đọc tự đánh giá', 'Có: nó chỉ ca ngợi Haussmann', 'Có: nó chỉ công kích Haussmann'] }),
        mcq('w46d06-r-q4', 'reading', 'contrast', L('« Les deux camps s’accordent sur un point » — which one?', '« Hai phe thống nhất ở một điểm » — điểm nào?'), ['Without Haussmann, Paris would not look like Paris', 'Haussmann was a genius', 'The poor were happy'], 0, L('The point of agreement closes the synthesis.', 'Điểm chung khép lại bản tổng hợp.'), { optionsVi: ['Không có Haussmann, Paris sẽ không giống Paris', 'Haussmann là thiên tài', 'Người nghèo hài lòng'] }),
      ],
    },
    {
      id: 'w46d06-produce', type: 'production', skill: 'writing', minutes: { 45: 10, 60: 14 }, outcomes: ['o-w46-skills'],
      title: L('Writing and speaking check', 'Kiểm tra viết và nói'),
      steps: [
        { id: 'w46d06-w1', kind: 'write', skill: 'writing',
          prompt: L('Write a short synthesis (80–110 words) of two views on a change in your own city (a new building, a pedestrian street, a demolished market…). Present the subject, the point of agreement, the difference, then — only at the end — your position. Use a reporting verb, s’accorder sur, a contrast (à l’inverse / tandis que / contrairement à) and one marker of fact or rumour.', 'Viết một bản tổng hợp ngắn (80–110 từ) về hai quan điểm đối với một thay đổi ở thành phố của bạn (một công trình mới, một phố đi bộ, một khu chợ bị phá dỡ…). Giới thiệu chủ đề, điểm chung, điểm khác, rồi — chỉ ở cuối — lập trường của bạn. Dùng một động từ thuật lại, s’accorder sur, một sự đối lập (à l’inverse / tandis que / contrairement à) và một dấu hiệu của sự thật hoặc tin đồn.'),
          model: 'À Hô Chi Minh-Ville, la rue Nguyễn Huệ est devenue piétonne en 2015 : c’est un fait. Les deux camps s’accordent sur un point : la rue est beaucoup plus belle qu’avant. Ses défenseurs soulignent que les familles peuvent enfin s’y promener le soir. À l’inverse, certains commerçants affirment qu’ils ont perdu des clients, car on ne peut plus s’y garer.\n\nIl paraît que d’autres rues vont suivre, mais je n’ai pas trouvé de source fiable. Pour ma part, je prends position pour la rue piétonne : une ville doit aussi être faite pour marcher.',
          hints: [{ re: "(?<![a-zà-ÿœ])(affirm|soulign|reconn|admet|prétend|estim|nie)", label: L('A reporting verb.', 'Một động từ thuật lại.'), miss: L('Report each side with affirme, souligne, estime…', 'Thuật lại mỗi phía bằng affirme, souligne, estime…') },
            { re: "(?<![a-zà-ÿœ])s[’']accord", label: L('s’accorder sur.', 's’accorder sur.'), miss: L('Give the point of agreement: ils s’accordent sur…', 'Nêu điểm chung: ils s’accordent sur…') },
            { re: "(?<![a-zà-ÿœ])(à l[’']inverse|tandis que|alors que|contrairement|en revanche|au contraire)", label: L('A contrast.', 'Một sự đối lập.'), miss: L('Oppose the two views.', 'Đối lập hai quan điểm.') },
            { re: "(?<![a-zà-ÿœ])(il paraît|on dit|soi-disant|c[’']est un fait|selon|d[’']après)", label: L('A marker of fact or rumour.', 'Một dấu hiệu của sự thật hoặc tin đồn.'), miss: L('Mark what is checked or not: c’est un fait / il paraît que / selon…', 'Đánh dấu điều đã hoặc chưa kiểm chứng: c’est un fait / il paraît que / selon…') }],
          checklist: [L('Your position only at the end.', 'Lập trường của bạn chỉ ở cuối.'), L('80–110 words.', '80–110 từ.')] },
        { id: 'w46d06-s1', kind: 'speak', skill: 'speaking',
          prompt: L('Present the Petit Journal article on Haussmann in four steps: source and subject, problématique, the two views, your position.', 'Trình bày bài báo của Petit Journal về Haussmann theo bốn bước: nguồn và chủ đề, vấn đề đặt ra, hai quan điểm, lập trường của bạn.'),
          question: 'Présentez le document.', reference: 'Ce document est extrait du Petit Journal. Il traite des transformations de Paris par Haussmann, de 1853 à 1870. La problématique est la suivante : Haussmann a-t-il embelli ou détruit Paris ? D’une part, ses défenseurs soulignent que la ville est devenue plus saine ; d’autre part, ses adversaires affirment qu’il a détruit le vieux Paris. Je prends position : malgré les démolitions, je pense que Paris lui doit beaucoup.' },
        { id: 'w46d06-s2', kind: 'speak', skill: 'speaking', optional45: true,
          prompt: L('A friend repeats a rumour about your city. Ask for the source and separate fact from opinion.', 'Một người bạn nhắc lại một tin đồn về thành phố của bạn. Hỏi nguồn và tách sự thật khỏi ý kiến.'),
          question: 'Il paraît que la tour de la Part-Dieu va être démolie !', reference: 'Ah bon ? Tu as une source fiable ? C’est un fait que la tour existe depuis 1977, mais ça, c’est une rumeur.' },
      ],
    },
    {
      id: 'w46d06-check', type: 'consolidation', skill: 'review', minutes: { 45: 8, 60: 11 }, outcomes: ['o-w46-grammar', 'o-w46-skills'],
      title: L('Weekly self-check: 10 questions', 'Tự kiểm tra cuối tuần: 10 câu hỏi'),
      steps: [
        info('w46d06-c-i1', L('Before you start', 'Trước khi bắt đầu'), [
          { t: 'p', text: L('Ten questions on the week’s critical reading. This is a self-check to guide your revision — not a scored test, a certificate or a DELF result.', 'Mười câu hỏi về đọc phản biện của tuần. Đây là bài tự kiểm tra để định hướng ôn tập — không phải bài thi có chấm điểm, chứng chỉ hay kết quả DELF.') },
        ]),
        mcq('w46d06-c1', 'grammar', 'critical-reading', L('1. Which verb concedes a point?', '1. Động từ nào thể hiện sự nhượng bộ?'), ['admettre', 'prétendre', 'dénoncer'], 0, L('admettre / reconnaître que.', 'admettre / reconnaître que.')),
        mcq('w46d06-c2', 'grammar', 'critical-reading', L('2. « prétendre » means…', '2. « prétendre » nghĩa là…'), ['to claim', 'to pretend', 'to prefer'], 0, L('A false friend: to pretend = faire semblant.', 'Từ dễ nhầm: giả vờ = faire semblant.'), { optionsVi: ['cho là, tự nhận', 'giả vờ', 'thích hơn'] }),
        mcq('w46d06-c3', 'grammar', 'subjonctif', L('3. « Il nie que le texte … partial. »', '3. « Il nie que le texte … partial. »'), ['est', 'soit', 'serait'], 1, L('nier que + subjunctive.', 'nier que + subjonctif.')),
        mcq('w46d06-c4', 'grammar', 'conditionnel', L('4. Not yet confirmed: « Selon nos informations, le musée … fermé en 2028. »', '4. Chưa được xác nhận: « Selon nos informations, le musée … fermé en 2028. »'), ['sera', 'serait', 'soit'], 1, L('selon… + conditionnel: unverified (week 43).', 'selon… + conditionnel: chưa kiểm chứng (tuần 43).')),
        mcq('w46d06-c5', 'vocabulary', 'critical-reading', L('5. A reliable source is…', '5. Một nguồn đáng tin cậy là…'), ['fiable', 'soi-disant', 'ironique'], 0, L('fiable.', 'fiable.')),
        mcq('w46d06-c6', 'grammar', 'critical-reading', L('6. « Ce texte vise … convaincre. »', '6. « Ce texte vise … convaincre. »'), ['à', 'de', 'pour'], 0, L('viser à + infinitive.', 'viser à + nguyên mẫu.')),
        mcq('w46d06-c7', 'vocabulary', 'critical-reading', L('7. To praise =', '7. Ca ngợi ='), ['faire l’éloge de', 'se moquer de', 'dénoncer'], 0, L('faire l’éloge de.', 'faire l’éloge de.')),
        mcq('w46d06-c8', 'grammar', 'contrast', L('8. « Les deux auteurs … sur un point. »', '8. « Les deux auteurs … sur un point. »'), ['s’accordent', 'expriment', 'traitent'], 0, L('s’accorder sur.', 's’accorder sur.')),
        mcq('w46d06-c9', 'grammar', 'contrast', L('9. « … au second texte, il parle de l’avenir. » (as for)', '9. « … au second texte, il parle de l’avenir. » (còn về)'), ['Quant', 'Contrairement', 'De même'], 0, L('quant à = as for.', 'quant à = còn về.')),
        mcq('w46d06-c10', 'grammar', 'presentations', L('10. The first sentence of a document presentation:', '10. Câu đầu tiên của một bài trình bày tài liệu:'), ['Ce document est extrait de…', 'Je prends position.', 'Pour conclure…'], 0, L('Source first.', 'Nguồn trước tiên.')),
      ],
    },
  ],
};

day.provenance.created = '2026-12-02';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-12-02', by: 'Claude (AI acting as French teacher) + automated QA', notes: "Weekly review of critical reading with a 10-item self-check. Listening: Bastien's walk on the rue de la République (Saturday 11 September) — Minh's « il paraît que c'est Haussmann » is a rumour: in Lyon it was the prefect Vaïsse, in the 1850s; under the Second Empire the street was the rue Impériale. Reading: a Petit Journal synthesis on Haussmann's Paris (1853–1870, under Napoleon III), defenders and opponents, the point of agreement. Model: the Nguyễn Huệ walking street in Hô Chi Minh-Ville (2015). Review: **an invented form (« s'agissent ») among distractors** replaced; « Personne ne nie que » (indicative also possible) → affirmative nier; Vietnamese « Hoàng gia » for impérial → Hoàng đế; the naming date of the rue Impériale hedged; the model put the agreement after the difference → reordered; détruire, piétonne, génie, démolisseur glossed; a conditionnel check item with two answers (devrait / pourrait) replaced." };

module.exports = day;
