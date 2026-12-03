// Week 50 · Day 1 — DELF B2 preparation (listening), new grammar and vocabulary: the markers of spoken French that organise a talk — en fait (correction), bon / enfin (hesitation, self-correction), du coup (consequence, familiar), bref (summary), c'est-à-dire / autrement dit (reformulation), d'ailleurs (adding) — and what they tell a listener. The official listening format (FEI): 30 minutes; one format with several documents, another with one recording of about 5 minutes heard twice. Story: Monday 4 October, evening class: Mme Dubois plays a radio chronicle on Chambord. Culture: the château de Chambord (begun in 1519 for François Ier), its double spiral staircase (often attributed to an idea of Leonardo da Vinci, without proof). DELF facts: docs/DELF_B2_FACTS.md. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-en-fait', fr: 'en fait', pos: 'expression', ipa: 'ɑ̃ fɛt', en: 'actually, in fact (often correcting)', vi: 'thực ra',
    ex: { fr: 'On croit que c’est un château fort ; en fait, c’est un château de plaisance.', en: 'People think it is a fortress; actually, it is a pleasure palace.', vi: 'Người ta tưởng đó là pháo đài; thực ra, đó là một lâu đài để nghỉ dưỡng.' }, note: L('The t is pronounced: [ɑ̃ fɛt]. It often corrects an idea, unlike « en effet » (indeed), which confirms it.', 'Chữ t được đọc: [ɑ̃ fɛt]. Nó thường sửa lại một ý, khác với « en effet » (quả thật) dùng để xác nhận.') },
  { id: 'v-escalier-vis', fr: 'escalier à vis', pos: 'noun', gender: 'm', article: 'l’', plural: 'escaliers à vis', ipa: 'ɛs.ka.lje a vis', en: 'spiral staircase', vi: 'cầu thang xoắn ốc',
    ex: { fr: 'Le grand escalier de Chambord est un double escalier à vis.', en: 'Chambord’s great staircase is a double spiral staircase.', vi: 'Cầu thang lớn của Chambord là một cầu thang xoắn ốc đôi.' }, note: L('une vis = a screw; the s is pronounced [vis].', 'une vis = con vít; chữ s được đọc [vis].') },
  { id: 'v-chronique', fr: 'chronique', pos: 'noun', gender: 'f', article: 'la', plural: 'chroniques', ipa: 'kʁɔ.nik', en: 'regular radio or newspaper column', vi: 'chuyên mục (radio, báo chí)',
    ex: { fr: 'J’écoute sa chronique tous les matins.', en: 'I listen to his column every morning.', vi: 'Tôi nghe chuyên mục của anh ấy mỗi sáng.' }, note: L('The person: le chroniqueur / la chroniqueuse.', 'Người phụ trách: le chroniqueur / la chroniqueuse.') },
  { id: 'v-chasse', fr: 'chasse', pos: 'noun', gender: 'f', article: 'la', plural: 'chasses', ipa: 'ʃas', en: 'hunting', vi: 'săn bắn',
    ex: { fr: 'Chambord était aussi un domaine de chasse.', en: 'Chambord was also a hunting estate.', vi: 'Chambord cũng là một khu săn bắn.' }, note: L('The verb: chasser. Careful: la chasse d’eau = the toilet flush.', 'Động từ: chasser. Chú ý: la chasse d’eau = nút xả bồn cầu.') },
];

const day = {
  ...meta(50, 1, 'b2', L('« En fait… bref… » — the signposts of spoken French', '« Thực ra… tóm lại… » — các dấu hiệu của tiếng Pháp nói')),
  prerequisites: ['fr-delf-b2-w49-d06'],
  outcomes: [
    { id: 'o-marqueurs-oral', ...L('Use the markers of spoken French to follow a talk: correction, reformulation, addition, summary.', 'Dùng các dấu hiệu của tiếng Pháp nói để theo dõi một bài nói: sửa ý, diễn đạt lại, bổ sung, tóm tắt.') },
    { id: 'o-format-oral', ...L('Know the official format of the DELF B2 listening test.', 'Biết hình thức chính thức của bài thi nghe DELF B2.') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w50d01-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 6, 60: 8 }, outcomes: ['o-marqueurs-oral'],
      title: L('New words: a château on the radio', 'Từ mới: một lâu đài trên radio'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w50d01-v-match', 'vocabulary', 'culture', L('Match each word with its meaning.', 'Nối mỗi từ với nghĩa của nó.'),
          [['en fait', L('actually', 'thực ra')], ['d’ailleurs', L('besides (review, week 41)', 'vả lại (ôn, tuần 41)')], ['l’escalier à vis', L('spiral staircase', 'cầu thang xoắn ốc')], ['la chronique', L('radio column', 'chuyên mục')], ['la chasse', L('hunting', 'săn bắn')], ['attribuer', L('to attribute (review, week 40)', 'gán cho (ôn, tuần 40)')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w50d01-v-e1', 'vocabulary', 'connectors', L('« en fait » usually…', '« en fait » thường…'), ['confirms an idea', 'corrects an idea', 'ends a talk'], 1, L('en fait corrects; en effet confirms.', 'en fait sửa ý; en effet xác nhận.'), { optionsVi: ['xác nhận một ý', 'sửa lại một ý', 'kết thúc bài nói'] }),
      ],
    },
    {
      id: 'w50d01-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 14, 60: 18 }, outcomes: ['o-marqueurs-oral', 'o-format-oral'],
      title: L('Grammar for listening: the signposts', 'Ngữ pháp cho việc nghe: các biển chỉ đường'),
      grammarTopic: { id: 'g-marqueurs-oral', level: 'b2', title: L('Markers of spoken discourse: en fait (correction), en effet (confirmation), d’ailleurs (addition), c’est-à-dire / autrement dit (reformulation), bon / enfin (hesitation), du coup (consequence, familiar), bref (summary)', 'Dấu hiệu của lời nói: en fait (sửa ý), en effet (xác nhận), d’ailleurs (bổ sung), c’est-à-dire / autrement dit (diễn đạt lại), bon / enfin (ngập ngừng), du coup (hệ quả, thân mật), bref (tóm tắt)') },
      steps: [
        info('w50d01-g-i1', L('What each marker announces', 'Mỗi dấu hiệu báo trước điều gì'), [
          { t: 'objective', text: L('When you hear a marker, predict what comes next — and note it.', 'Khi nghe một dấu hiệu, hãy đoán điều sẽ đến tiếp theo — và ghi lại.') },
          { t: 'table', head: [L('Marker', 'Dấu hiệu'), L('Announces', 'Báo trước'), L('Listen for', 'Hãy chú ý')], rows: [
            ['en fait', L('a correction: what people believe is wrong', 'một sự sửa ý: điều người ta tin là sai'), L('the true information', 'thông tin đúng')],
            ['en effet', L('a confirmation, a reason', 'một sự xác nhận, một lý do'), L('the justification', 'lời giải thích')],
            ['d’ailleurs', L('an extra argument', 'một lý lẽ thêm'), L('a second idea', 'một ý thứ hai')],
            ['c’est-à-dire · autrement dit', L('the same idea in other words', 'cùng ý bằng lời khác'), L('a definition — useful if you missed the first version', 'một định nghĩa — có ích nếu bạn bỏ lỡ lần đầu')],
            ['bon · enfin', L('hesitation or self-correction', 'sự ngập ngừng hoặc tự sửa'), L('the corrected version', 'phiên bản đã sửa')],
            [L('du coup (familiar)', 'du coup (thân mật)'), L('a consequence', 'một hệ quả'), L('the result', 'kết quả')],
            ['bref', L('a summary', 'một bản tóm tắt'), L('the main idea — note it!', 'ý chính — hãy ghi lại!')]] },
          { t: 'p', text: L('The listening test (FEI) lasts 30 minutes. Two formats are in circulation: several documents, or one recording of about 5 minutes heard twice (1 minute to read the questions, a first listening, 3 minutes to answer, a second listening, 5 more minutes). The manual warns: « il y a parfois deux écoutes, parfois une seule écoute ».', 'Bài thi nghe (FEI) kéo dài 30 phút. Có hai hình thức đang được dùng: nhiều tài liệu, hoặc một bản ghi âm khoảng 5 phút nghe hai lần (1 phút đọc câu hỏi, nghe lần một, 3 phút trả lời, nghe lần hai, thêm 5 phút). Sổ tay lưu ý: « có khi nghe hai lần, có khi chỉ nghe một lần ».') },
        ]),
        mcq('w50d01-g-e1', 'grammar', 'connectors', L('« On pense que Chambord était une forteresse ; …, c’était un lieu de fête. »', '« On pense que Chambord était une forteresse ; …, c’était un lieu de fête. »'), ['d’ailleurs', 'en effet', 'en fait'], 2, L('A correction → en fait.', 'Sửa ý → en fait.')),
        mcq('w50d01-g-e2', 'grammar', 'connectors', L('« Le château est immense. …, il compte plus de quatre cents pièces. » (confirming with a fact)', '« Le château est immense. …, il compte plus de quatre cents pièces. » (xác nhận bằng một sự kiện)'), ['En fait', 'En effet', 'Bref'], 1, L('A confirmation with a fact → en effet.', 'Xác nhận bằng một sự kiện → en effet.')),
        mcq('w50d01-g-e3', 'grammar', 'connectors', L('« … : un château de rêve, mais peu habité. » (summary)', '« … : un château de rêve, mais peu habité. » (tóm tắt)'), ['Du coup', 'D’ailleurs', 'Bref'], 2, L('bref = in short.', 'bref = tóm lại.')),
        text('w50d01-g-e4', 'grammar', 'connectors', L('One word: « C’est un château de plaisance, c’est-à-___, un lieu pour se divertir. »', 'Một từ: « C’est un château de plaisance, c’est-à-___, un lieu pour se divertir. »'), ['dire'], L('c’est-à-dire = that is to say.', 'c’est-à-dire = nghĩa là.'), { frame: 'C’est un château de plaisance, c’est-à-___, un lieu pour se divertir.' }),
        mcq('w50d01-g-e5', 'grammar', 'register', L('« Il pleuvait, du coup on est restés à l’intérieur. » du coup is…', '« Il pleuvait, du coup on est restés à l’intérieur. » du coup là…'), ['a formal connector for letters', 'a familiar « donc »', 'a correction'], 1, L('Avoid it in a formal letter; use donc, par conséquent.', 'Tránh dùng trong thư trang trọng; dùng donc, par conséquent.'), { optionsVi: ['một từ nối trang trọng cho thư từ', 'một « donc » thân mật', 'một sự sửa ý'] }),
        mcq('w50d01-g-e6', 'grammar', 'exams', L('How long is the DELF B2 listening test (FEI)?', 'Bài thi nghe DELF B2 kéo dài bao lâu (FEI)?'), ['10 minutes', '1 hour', '30 minutes'], 2, L('Compréhension de l’oral: 30 minutes.', 'Nghe hiểu: 30 phút.'), { optionsVi: ['10 phút', '1 tiếng', '30 phút'] }),
        match('w50d01-g-e7', 'grammar', 'connectors', L('Match each marker with what it announces.', 'Nối mỗi dấu hiệu với điều nó báo trước.'),
          [['en fait', L('a correction', 'một sự sửa ý')], ['autrement dit', L('a reformulation', 'một sự diễn đạt lại')], ['d’ailleurs', L('an extra argument', 'một lý lẽ thêm')], ['bref', L('a summary', 'một bản tóm tắt')]],
          L('Signposts for the ear.', 'Biển chỉ đường cho đôi tai.')),
      ],
    },
    {
      id: 'w50d01-pron', type: 'pronunciation', skill: 'pronunciation', minutes: { 45: 5, 60: 7 }, outcomes: ['o-marqueurs-oral'],
      title: L('Pronunciation: en fait or en effet?', 'Phát âm: en fait hay en effet?'),
      steps: [
        info('w50d01-p-i1', L('Two markers that sound alike', 'Hai dấu hiệu nghe giống nhau'), [
          { t: 'p', text: L('en fait [ɑ̃ fɛt] — two syllables, final t heard. en effet [ɑ̃.ne.fɛ] — three syllables, liaison [n], final t silent. They mean opposite things: correction vs confirmation.', 'en fait [ɑ̃ fɛt] — hai âm tiết, chữ t cuối được đọc. en effet [ɑ̃.ne.fɛ] — ba âm tiết, nối âm [n], chữ t cuối không đọc. Nghĩa của chúng trái ngược: sửa ý và xác nhận.') },
        ]),
        mcq('w50d01-p-e1', 'pronunciation', 'sounds', L('Listen. Which marker?', 'Nghe. Dấu hiệu nào?'), ['en fait', 'en effet'], 1, L('[ɑ̃.ne.fɛ]: liaison, three syllables.', '[ɑ̃.ne.fɛ]: nối âm, ba âm tiết.'), { audio: 'En effet, le château est très grand.' }),
        mcq('w50d01-p-e2', 'pronunciation', 'sounds', L('Listen. Which marker?', 'Nghe. Dấu hiệu nào?'), ['en effet', 'en fait'], 1, L('[ɑ̃ fɛt]: two syllables, final t.', '[ɑ̃ fɛt]: hai âm tiết, chữ t cuối.'), { audio: 'En fait, le roi n’y vivait presque jamais.' }),
        dictation('w50d01-p-dict1', 'En fait, le roi n’y vivait presque jamais.', L('en fait [ɑ̃ fɛt].', 'en fait [ɑ̃ fɛt].')),
      ],
    },
    {
      id: 'w50d01-listen', type: 'listening', skill: 'listening', minutes: { 45: 10, 60: 13 }, outcomes: ['o-marqueurs-oral', 'o-format-oral'],
      title: L('Listening: a radio chronicle on Chambord', 'Nghe: chuyên mục radio về Chambord'),
      steps: [
        { id: 'w50d01-l-d1', kind: 'dialogue', heading: L('« La chronique patrimoine »', '« Chuyên mục di sản »'), context: L('Monday 4 October, evening class, salle 12. Mme Dubois plays a short radio chronicle twice, as in one exam format. Read the questions below before listening.', 'Thứ hai, ngày 4 tháng mười, buổi học tối, phòng 12. Cô Dubois cho nghe hai lần một chuyên mục radio ngắn, như ở một hình thức thi. Hãy đọc câu hỏi bên dưới trước khi nghe.'), lines: [
          { sp: 'Le chroniqueur', fr: 'Bonjour à tous. Aujourd’hui, Chambord. On imagine souvent un château fort ; en fait, c’est un château de plaisance, c’est-à-dire un lieu fait pour la chasse, les fêtes et le prestige du roi.', en: 'Hello everyone. Today, Chambord. People often imagine a fortress; actually it is a pleasure palace, that is to say a place built for hunting, festivities and the king’s prestige.', vi: 'Xin chào mọi người. Hôm nay, Chambord. Người ta thường hình dung một pháo đài; thực ra, đó là một lâu đài để nghỉ dưỡng, nghĩa là một nơi để săn bắn, tổ chức lễ hội và thể hiện uy thế của nhà vua.' },
          { sp: 'Le chroniqueur', fr: 'Sa construction commence en 1519, pour le jeune roi François Ier. D’ailleurs, le roi n’y a passé que quelques semaines dans toute sa vie. Un château gigantesque… et presque vide !', en: 'Its construction begins in 1519, for the young King François I. Besides, the king spent only a few weeks there in his whole life. A huge château… and almost empty!', vi: 'Việc xây dựng bắt đầu năm 1519, cho vị vua trẻ François I. Vả lại, cả đời nhà vua chỉ ở đó vài tuần. Một lâu đài đồ sộ… mà gần như trống không!' },
          { sp: 'Le chroniqueur', fr: 'Au centre, le fameux escalier à double vis : deux personnes peuvent monter en même temps sans jamais se croiser. On attribue souvent l’idée à Léonard de Vinci, qui a passé ses dernières années en France, à Amboise. Bon, enfin… aucun document ne le prouve. C’est une hypothèse.', en: 'In the centre, the famous double spiral staircase: two people can go up at the same time without ever meeting. The idea is often attributed to Leonardo da Vinci, who spent his last years in France, at Amboise. Well, actually… no document proves it. It’s a hypothesis.', vi: 'Ở chính giữa là cầu thang xoắn ốc đôi nổi tiếng: hai người có thể cùng lúc đi lên mà không bao giờ gặp nhau. Ý tưởng này thường được cho là của Leonardo da Vinci, người đã sống những năm cuối đời ở Pháp, tại Amboise. À, thật ra… không có tài liệu nào chứng minh điều đó. Đó chỉ là một giả thuyết.' },
          { sp: 'Le chroniqueur', fr: 'Bref : un rêve de pierre, plus fait pour être admiré que pour être habité. À la semaine prochaine !', en: 'In short: a dream in stone, made more to be admired than to be lived in. See you next week!', vi: 'Tóm lại: một giấc mơ bằng đá, được làm để chiêm ngưỡng hơn là để ở. Hẹn gặp lại tuần sau!' },
          { sp: 'Mme Dubois', fr: 'Alors, qu’avez-vous noté pendant la première écoute ?', en: 'So, what did you note during the first listening?', vi: 'Nào, các em đã ghi lại gì trong lần nghe đầu?' },
          { sp: 'Minh', fr: 'Le type de document, une chronique ; le thème, Chambord ; et le « bref » à la fin, avec l’idée principale !', en: 'The type of document, a column; the theme, Chambord; and the “bref” at the end, with the main idea!', vi: 'Loại tài liệu là một chuyên mục; chủ đề là Chambord; và chữ « bref » ở cuối, cùng với ý chính!' }],
          glossary: [['un château fort', L('a fortified castle', 'pháo đài, lâu đài phòng thủ')], ['un château de plaisance', L('a pleasure palace', 'lâu đài để nghỉ dưỡng')], ['se croiser', L('to cross each other’s path', 'gặp nhau, đi ngang qua nhau')], ['le prestige', L('prestige', 'uy thế, uy tín')]] },
        mcq('w50d01-l-q1', 'listening', 'culture', L('1. According to the chronicle, what is Chambord?', '1. Theo chuyên mục, Chambord là gì?'), ['A prison', 'A fortress for war', 'A pleasure palace, for hunting, festivities and the king’s prestige'], 2, L('« en fait, c’est un château de plaisance » — a correction.', '« en fait, c’est un château de plaisance » — một sự sửa ý.'), { optionsVi: ['Một nhà tù', 'Một pháo đài cho chiến tranh', 'Một lâu đài nghỉ dưỡng, để săn bắn, lễ hội và uy thế của nhà vua'] }),
        mcq('w50d01-l-q2', 'listening', 'culture', L('2. When did the construction begin?', '2. Việc xây dựng bắt đầu khi nào?'), ['1519', '1591', '1915'], 0, L('« en 1519, pour le jeune roi François Ier ».', '« en 1519, pour le jeune roi François Ier ».')),
        mcq('w50d01-l-q3', 'listening', 'connectors', L('3. « D’ailleurs, le roi n’y a passé que quelques semaines » — d’ailleurs adds…', '3. « D’ailleurs, le roi n’y a passé que quelques semaines » — d’ailleurs thêm vào…'), ['an extra, surprising fact', 'a correction', 'the conclusion'], 0, L('d’ailleurs = besides.', 'd’ailleurs = vả lại.'), { optionsVi: ['một sự kiện thêm, gây ngạc nhiên', 'một sự sửa ý', 'phần kết luận'] }),
        mcq('w50d01-l-q4', 'listening', 'certainty', L('4. Did Leonardo da Vinci design the staircase?', '4. Leonardo da Vinci có thiết kế chiếc cầu thang không?'), ['It is a hypothesis: no document proves it', 'Yes, it is certain', 'No, it was the king'], 0, L('« On attribue souvent… aucun document ne le prouve. »', '« On attribue souvent… aucun document ne le prouve. » (thường được cho là… không tài liệu nào chứng minh)'), { optionsVi: ['Đó là một giả thuyết: không tài liệu nào chứng minh', 'Có, chắc chắn', 'Không, là nhà vua'] }),
        mcq('w50d01-l-q5', 'listening', 'exams', L('5. What did Minh note during the first listening?', '5. Minh đã ghi lại gì trong lần nghe đầu?'), ['the type of document, the theme and the main idea after « bref »', 'every word', 'nothing'], 0, L('The candidate manual’s method (week 49).', 'Phương pháp của sổ tay thí sinh (tuần 49).'), { optionsVi: ['loại tài liệu, chủ đề và ý chính sau « bref »', 'mọi từ', 'không gì cả'] }),
        dictation('w50d01-l-dict1', 'Bref, un rêve de pierre, plus fait pour être admiré que pour être habité.', L('bref announces the summary.', 'bref báo trước phần tóm tắt.')),
      ],
    },
    {
      id: 'w50d01-produce', type: 'production', skill: 'writing', minutes: { 45: 6, 60: 8 }, outcomes: ['o-marqueurs-oral'],
      title: L('Writing: your own chronicle', 'Viết: chuyên mục của riêng bạn'),
      steps: [
        { id: 'w50d01-w1', kind: 'write', skill: 'writing',
          prompt: L('Write a short radio chronicle (50–70 words) about a monument you know, to be read aloud. Use at least four markers: en fait, c’est-à-dire / autrement dit, d’ailleurs, bref.', 'Viết một chuyên mục radio ngắn (50–70 từ) về một công trình bạn biết, để đọc to. Dùng ít nhất bốn dấu hiệu: en fait, c’est-à-dire / autrement dit, d’ailleurs, bref.'),
          model: 'Aujourd’hui, le Temple de la Littérature, à Hanoï. On croit souvent que c’est un temple comme les autres ; en fait, c’est la première université du Viêt Nam, c’est-à-dire un lieu d’étude autant que de prière. D’ailleurs, les étudiants viennent encore y prier avant leurs examens. Bref : un monument où le savoir est sacré.',
          hints: [{ re: "(?<![a-zà-ÿœ])en fait(?![a-zà-ÿœ])", label: L('en fait.', 'en fait.'), miss: L('Correct an idea with en fait.', 'Sửa một ý với en fait.') },
            { re: "(?<![a-zà-ÿœ])(c[’']est-à-dire|autrement dit|en d[’']autres termes)", label: L('A reformulation.', 'Một sự diễn đạt lại.'), miss: L('Reformulate: c’est-à-dire…', 'Diễn đạt lại: c’est-à-dire…') },
            { re: "(?<![a-zà-ÿœ])d[’']ailleurs", label: L('d’ailleurs.', 'd’ailleurs.'), miss: L('Add an extra fact with d’ailleurs.', 'Thêm một sự kiện với d’ailleurs.') },
            { re: "(?<![a-zà-ÿœ])bref(?![a-zà-ÿœ])", label: L('bref.', 'bref.'), miss: L('Sum up with bref.', 'Tóm lại với bref.') }],
          checklist: [L('Written to be read aloud: short sentences.', 'Viết để đọc to: câu ngắn.'), L('50–70 words.', '50–70 từ.')] },
        { id: 'w50d01-s1', kind: 'speak', skill: 'speaking', optional45: true,
          prompt: L('Read your chronicle aloud, pausing after each marker.', 'Đọc to chuyên mục của bạn, ngừng sau mỗi dấu hiệu.'),
          question: 'À vous, le micro !', reference: 'Aujourd’hui, le Temple de la Littérature. En fait, | c’est la première université du Viêt Nam. | Bref, | un lieu où le savoir est sacré.' },
      ],
    },
    {
      id: 'w50d01-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 4, 60: 6 }, outcomes: ['o-marqueurs-oral', 'o-format-oral'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        mcq('w50d01-c1', 'grammar', 'connectors', L('Which marker announces the main idea in a summary?', 'Dấu hiệu nào báo trước ý chính trong một lời tóm tắt?'), ['bref', 'd’ailleurs', 'en effet'], 0, L('bref.', 'bref.')),
        mcq('w50d01-c2', 'grammar', 'exams', L('In one listening format (FEI), you hear a recording of about 5 minutes…', 'Ở một hình thức thi nghe (FEI), bạn nghe một bản ghi âm khoảng 5 phút…'), ['twice', 'once only', 'four times'], 0, L('« Vous allez entendre deux fois un enregistrement de 5 minutes environ. »', '« Vous allez entendre deux fois un enregistrement de 5 minutes environ. » (bạn sẽ nghe hai lần)'), { optionsVi: ['hai lần', 'chỉ một lần', 'bốn lần'] }),
        mcq('w50d01-c3', 'vocabulary', 'culture', L('For whom was Chambord built?', 'Chambord được xây cho ai?'), ['François Ier', 'Louis XIV', 'Napoléon'], 0, L('From 1519.', 'Từ năm 1519.')),
        mcq('w50d01-c4', 'grammar', 'certainty', L('Review (week 49): « apparemment » means the information is…', 'Ôn (tuần 49): « apparemment » nghĩa là thông tin…'), ['not confirmed (it seems)', 'certain', 'a correction'], 0, L('apparemment = it seems, not confirmed.', 'apparemment = có vẻ như, chưa xác nhận.'), { optionsVi: ['chưa được xác nhận (có vẻ như)', 'chắc chắn', 'một sự sửa ý'] }),
      ],
    },
  ],
};

day.provenance.created = '2026-12-02';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-12-02', by: 'Claude (AI acting as French teacher) + automated QA', notes: "DELF B2 preparation (listening), day 1: the markers of spoken French (en fait, en effet, enfin, du coup, bref, c'est-à-dire, autrement dit) and the FEI listening format (30 minutes, two formats). Story: Monday 4 October, Mme Dubois plays a radio chronicle on Chambord. Culture: Chambord (begun 1519 for François Ier; the double spiral staircase, its attribution to Leonardo hedged). Review (incl. an independent second AI reader with web checks): Leonardo died in May 1519, before building began — he « spent his last years in France, at Amboise »; a two-minute chronicle that is under a minute (now « short »); a tense clash in a cloze; a prompt said « two words » for one; apparemment narrowed to hearsay again (fixed as in week 49); duplicate words with weeks 40–41 removed from the vocabulary and kept as review." };

module.exports = day;
