// Week 50 · Day 4 — DELF B2 preparation, grammar and writing: taking notes while listening — keywords, abbreviations and symbols (→, =, ≠, +, ex., env., XIXe s.) — and turning notes back into full sentences (a short compte rendu). Story: Thursday 7 October, Linh and Mei at the médiathèque listen to a podcast and compare their notes. Culture: Strasbourg cathedral, the tallest building in the world from the mid-seventeenth to the late nineteenth century, its pink sandstone and its astronomical clock (the present mechanism dates from 1842). DELF facts: docs/DELF_B2_FACTS.md. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-prise-de-notes', fr: 'prise de notes', pos: 'noun', gender: 'f', article: 'la', plural: 'prises de notes', ipa: 'pʁiz də nɔt', en: 'note-taking', vi: 'việc ghi chép',
    ex: { fr: 'La prise de notes est une compétence d’examen.', en: 'Note-taking is an exam skill.', vi: 'Ghi chép là một kỹ năng khi thi.' }, note: L('From prendre des notes (nominalisation, week 45).', 'Từ prendre des notes (danh từ hóa, tuần 45).') },
  { id: 'v-abreviation', fr: 'abréviation', pos: 'noun', gender: 'f', article: 'l’', plural: 'abréviations', ipa: 'a.bʁe.vja.sjɔ̃', en: 'abbreviation', vi: 'chữ viết tắt',
    ex: { fr: '« env. » est l’abréviation de « environ ».', en: '“env.” is the abbreviation of “environ”.', vi: '« env. » là chữ viết tắt của « environ ».' }, note: null },
  { id: 'v-gres', fr: 'grès', pos: 'noun', gender: 'm', article: 'le', plural: 'grès', ipa: 'ɡʁɛ', en: 'sandstone', vi: 'đá sa thạch',
    ex: { fr: 'La cathédrale de Strasbourg est en grès rose.', en: 'Strasbourg cathedral is made of pink sandstone.', vi: 'Nhà thờ Strasbourg được xây bằng đá sa thạch hồng.' }, note: L('The s is silent: [ɡʁɛ].', 'Chữ s không đọc: [ɡʁɛ].') },
  { id: 'v-horloge', fr: 'horloge', pos: 'noun', gender: 'f', article: 'l’', plural: 'horloges', ipa: 'ɔʁ.lɔʒ', en: 'clock (large, public)', vi: 'đồng hồ lớn (công cộng)',
    ex: { fr: 'L’horloge astronomique attire des foules à midi et demi.', en: 'The astronomical clock draws crowds at half past twelve.', vi: 'Chiếc đồng hồ thiên văn thu hút đám đông lúc mười hai giờ rưỡi.' }, note: L('Feminine: une horloge. A watch is une montre.', 'Giống cái: une horloge. Đồng hồ đeo tay là une montre.') },
  { id: 'v-fleche', fr: 'flèche', pos: 'noun', gender: 'f', article: 'la', plural: 'flèches', ipa: 'flɛʃ', en: 'spire (also: an arrow)', vi: 'ngọn tháp nhọn (cũng là: mũi tên)',
    ex: { fr: 'La flèche de Strasbourg mesure environ 142 mètres.', en: 'The Strasbourg spire is about 142 metres high.', vi: 'Ngọn tháp Strasbourg cao khoảng 142 mét.' }, note: L('In notes, a flèche (→) means « leads to ».', 'Trong ghi chép, mũi tên (→) nghĩa là « dẫn đến ».') },
  { id: 'v-rediger-notes', fr: 'mettre au propre', pos: 'expression', ipa: 'mɛtʁ o pʁɔpʁ', en: 'to write up neatly (from a draft)', vi: 'chép lại cho sạch đẹp',
    ex: { fr: 'Après l’écoute, je mets mes notes au propre.', en: 'After listening, I write up my notes neatly.', vi: 'Sau khi nghe, tôi chép lại ghi chú cho sạch đẹp.' }, note: L('The opposite: le brouillon (draft). The candidate manual says the brouillon is not marked.', 'Trái nghĩa: le brouillon (bản nháp). Sổ tay thí sinh nói bản nháp không được chấm.') },
];

const day = {
  ...meta(50, 4, 'b2', L('Notes and arrows — Strasbourg cathedral', 'Ghi chép và mũi tên — nhà thờ Strasbourg')),
  prerequisites: ['fr-delf-b2-w50-d03'],
  outcomes: [
    { id: 'o-prise-notes', ...L('Take fast notes with keywords, abbreviations and symbols.', 'Ghi chép nhanh bằng từ khóa, chữ viết tắt và ký hiệu.') },
    { id: 'o-rediger-notes', ...L('Turn notes back into correct, connected sentences.', 'Biến ghi chép trở lại thành những câu đúng và mạch lạc.') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w50d04-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 6, 60: 8 }, outcomes: ['o-prise-notes'],
      title: L('New words: notes and a cathedral', 'Từ mới: ghi chép và một nhà thờ'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w50d04-v-match', 'vocabulary', 'exams', L('Match each word with its meaning.', 'Nối mỗi từ với nghĩa của nó.'),
          [['la prise de notes', L('note-taking', 'việc ghi chép')], ['l’abréviation', L('abbreviation', 'chữ viết tắt')], ['le grès', L('sandstone', 'đá sa thạch')], ['l’horloge', L('public clock', 'đồng hồ lớn')], ['la flèche', L('spire, arrow', 'ngọn tháp nhọn, mũi tên')], ['mettre au propre', L('to write up neatly', 'chép lại sạch đẹp')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w50d04-v-e1', 'vocabulary', 'culture', L('« une horloge » is…', '« une horloge » là…'), ['a wristwatch', 'a large public clock', 'a calendar'], 1, L('A watch: une montre.', 'Đồng hồ đeo tay: une montre.'), { optionsVi: ['đồng hồ đeo tay', 'một chiếc đồng hồ công cộng lớn', 'một cuốn lịch'] }),
      ],
    },
    {
      id: 'w50d04-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 13, 60: 17 }, outcomes: ['o-prise-notes', 'o-rediger-notes'],
      title: L('The grammar of notes — and back again', 'Ngữ pháp của ghi chép — và ngược lại'),
      grammarTopic: { id: 'g-prise-notes', level: 'b2', title: L('Note-taking: keywords (nouns), abbreviations (env., ex., cath., XIXe s.) and symbols (→ = ≠ + ↑ ↓); writing notes up: restore verbs, articles and connectors', 'Ghi chép: từ khóa (danh từ), chữ viết tắt (env., ex., cath., XIXe s.) và ký hiệu (→ = ≠ + ↑ ↓); viết lại từ ghi chép: khôi phục động từ, mạo từ và từ nối') },
      steps: [
        info('w50d04-g-i1', L('Notes are nouns; sentences need verbs', 'Ghi chép là danh từ; câu cần động từ'), [
          { t: 'table', head: [L('Symbol / abbreviation', 'Ký hiệu / chữ viết tắt'), L('Meaning', 'Nghĩa'), L('Example note → sentence', 'Ví dụ ghi chép → câu')], rows: [
            ['→', L('leads to, causes (verb: entraîner = to lead to)', 'dẫn đến, gây ra (động từ: entraîner = dẫn đến)'), 'incendie 1194 → reconstr. rapide · L’incendie de 1194 a entraîné une reconstruction rapide.'],
            ['=', L('is, means', 'là, có nghĩa'), 'grès rose = couleur cath. · La couleur de la cathédrale vient du grès rose.'],
            ['≠', L('is different from, opposite', 'khác với, trái ngược'), 'château plaisance ≠ château fort'],
            ['+', L('and, plus, in addition', 'và, thêm vào'), 'vitraux + bleu'],
            ['env. · ex. · XIXe s.', L('environ · par exemple · dix-neuvième siècle', 'environ · par exemple · thế kỷ mười chín'), 'flèche env. 142 m']] },
          { t: 'p', text: L('Week 45’s nominalisation is the secret of fast notes: write « constr. 1176 » rather than « on a commencé à la construire en 1176 ». To write the notes up, do the opposite: give back the verbs, the articles and the connectors.', 'Danh từ hóa của tuần 45 là bí quyết ghi chép nhanh: viết « constr. 1176 » thay vì « người ta bắt đầu xây năm 1176 ». Khi viết lại, hãy làm ngược lại: trả lại động từ, mạo từ và từ nối.') },
        ]),
        mcq('w50d04-g-e1', 'grammar', 'exams', L('What does « → » mean in notes?', '« → » nghĩa là gì trong ghi chép?'), ['is the opposite of', 'is equal to', 'leads to, causes'], 2, L('→ = cause / consequence.', '→ = nguyên nhân / hệ quả.'), { optionsVi: ['trái ngược với', 'bằng', 'dẫn đến, gây ra'] }),
        mcq('w50d04-g-e2', 'grammar', 'exams', L('The best note for « La cathédrale a été la plus haute du monde pendant plus de deux siècles »:', 'Ghi chép tốt nhất cho « Nhà thờ là công trình cao nhất thế giới trong hơn hai thế kỷ »:'), ['La cathédrale elle a été très haute', 'cath. = + haute du monde > 2 s.', 'haute'], 1, L('Keywords + symbols; nothing essential lost.', 'Từ khóa + ký hiệu; không mất thông tin thiết yếu.')),
        text('w50d04-g-e3', 'grammar', 'nominalisation', L('Note → sentence, one word: « restaur. XIXe s. » → « La ___ date du XIXe siècle. »', 'Ghi chép → câu, một từ: « restaur. XIXe s. » → « La ___ date du XIXe siècle. »'), ['restauration'], L('restaur. = restauration.', 'restaur. = restauration.'), { frame: 'La ___ date du XIXe siècle.' }),
        order('w50d04-g-e4', 'grammar', 'connectors', L('Write the note « incendie → reconstr. rapide » as a sentence.', 'Viết ghi chép « incendie → reconstr. rapide » thành câu.'),
          ['L’incendie', 'a entraîné', 'une reconstruction', 'rapide.'], L('→ becomes a verb of consequence: entraîner.', '→ trở thành một động từ chỉ hệ quả: entraîner.'), ['une reconstruction', 'rapide.', 'L’incendie', 'a entraîné']),
        mcq('w50d04-g-e5', 'grammar', 'exams', L('In the DELF written test, is the brouillon (draft) marked?', 'Trong bài thi viết DELF, bản nháp có được chấm không?'), ['Only the first page', 'Yes, half the points', 'No: « le brouillon n’est pas corrigé » (candidate manual)'], 2, L('Copy what matters onto your exam paper.', 'Hãy chép những gì quan trọng vào bài thi.'), { optionsVi: ['Chỉ trang đầu', 'Có, một nửa số điểm', 'Không: « le brouillon n’est pas corrigé » (sổ tay thí sinh)'] }),
        mcq('w50d04-g-e6', 'grammar', 'nominalisation', L('Review (week 45): the noun for the action of « construire » is…', 'Ôn (tuần 45): danh từ chỉ hành động của « construire » là…'), ['le constructeur', 'la construction', 'constructif'], 1, L('-tion.', '-tion.')),
      ],
    },
    {
      id: 'w50d04-read', type: 'reading', skill: 'reading', minutes: { 45: 8, 60: 10 }, outcomes: ['o-prise-notes'],
      title: L('Reading: two sets of notes', 'Đọc: hai bản ghi chép'),
      steps: [
        { id: 'w50d04-r-d1', kind: 'dialogue', heading: L('« Montre-moi tes notes ! »', '« Cho mình xem ghi chép của cậu! »'), context: L('Thursday 7 October, 17 h, at the médiathèque. Linh and Mei have just listened to a podcast on Strasbourg cathedral and compare their notes (tu).', 'Thứ năm, ngày 7 tháng mười, 17 giờ, ở thư viện. Linh và Mei vừa nghe một podcast về nhà thờ Strasbourg và so sánh ghi chép (xưng tu).'), lines: [
          { sp: 'Mei', fr: 'Moi, j’ai écrit des phrases entières… et j’ai raté la moitié !', en: 'I wrote whole sentences… and missed half of it!', vi: 'Mình viết cả câu… và bỏ lỡ một nửa!' },
          { sp: 'Linh', fr: 'Regarde les miennes : « cath. Strasbourg = grès rose. Flèche env. 142 m → + haut bâtiment du monde, milieu XVIIe s. → fin XIXe s. Horloge astro. : mécanisme actuel 1842. »', en: 'Look at mine: “Strasbourg cath. = pink sandstone. Spire approx. 142 m → tallest building in the world, mid-17th c. → late 19th c. Astro. clock: current mechanism 1842.”', vi: 'Xem của mình này: « Nhà thờ Strasbourg = sa thạch hồng. Ngọn tháp khoảng 142 m → công trình cao nhất thế giới, giữa thế kỷ XVII → cuối thế kỷ XIX. Đồng hồ thiên văn: bộ máy hiện tại 1842. »' },
          { sp: 'Mei', fr: 'Mais tu ne pourras jamais relire ça !', en: 'But you’ll never be able to read that back!', vi: 'Nhưng cậu sẽ không bao giờ đọc lại được đâu!' },
          { sp: 'Linh', fr: 'Si : je mets au propre juste après. Par exemple : « La cathédrale de Strasbourg, en grès rose, a été le plus haut bâtiment du monde pendant plus de deux siècles, grâce à sa flèche d’environ 142 mètres. »', en: 'Yes I will: I write it up right afterwards. For example: “Strasbourg cathedral, in pink sandstone, was the tallest building in the world for more than two centuries, thanks to its spire of about 142 metres.”', vi: 'Có chứ: mình chép lại ngay sau đó. Ví dụ: « Nhà thờ Strasbourg, bằng sa thạch hồng, từng là công trình cao nhất thế giới trong hơn hai thế kỷ, nhờ ngọn tháp cao khoảng 142 mét. »' },
          { sp: 'Mei', fr: 'Et l’horloge ? Le podcast dit que les gens viennent à midi et demi pour voir les automates.', en: 'And the clock? The podcast says people come at half past twelve to see the automata.', vi: 'Còn chiếc đồng hồ? Podcast nói người ta đến lúc mười hai giờ rưỡi để xem các hình người máy chuyển động.' },
          { sp: 'Linh', fr: 'Je l’ai noté : « 12 h 30 = automates ». Une flèche, un signe égal, et j’ai le temps d’écouter la suite !', en: 'I noted it: “12.30 = automata”. An arrow, an equals sign, and I have time to listen to what comes next!', vi: 'Mình đã ghi: « 12 giờ 30 = người máy ». Một mũi tên, một dấu bằng, và mình có thời gian nghe tiếp!' }],
          glossary: [['un automate', L('an automaton, a moving mechanical figure', 'hình người máy, hình máy chuyển động')], ['relire', L('to read again', 'đọc lại')], ['la suite', L('what comes next', 'phần tiếp theo')]] },
        mcq('w50d04-r-q1', 'reading', 'exams', L('Why did Mei miss half of the podcast?', 'Vì sao Mei bỏ lỡ một nửa podcast?'), ['The podcast was too short', 'She did not listen', 'She wrote whole sentences'], 2, L('Whole sentences are too slow.', 'Viết cả câu thì quá chậm.'), { optionsVi: ['Podcast quá ngắn', 'Cô không nghe', 'Cô viết cả câu'] }),
        mcq('w50d04-r-q2', 'reading', 'culture', L('For how long was Strasbourg cathedral the tallest building in the world?', 'Nhà thờ Strasbourg là công trình cao nhất thế giới trong bao lâu?'), ['more than two centuries (mid-17th to late 19th century)', 'ten years', 'it never was'], 0, L('From Linh’s notes, written up.', 'Từ ghi chép của Linh, đã viết lại.'), { optionsVi: ['hơn hai thế kỷ (giữa thế kỷ XVII đến cuối thế kỷ XIX)', 'mười năm', 'chưa bao giờ'] }),
        mcq('w50d04-r-q3', 'reading', 'culture', L('What does the date 1842 refer to?', 'Năm 1842 đề cập đến điều gì?'), ['the present mechanism of the astronomical clock', 'the spire', 'the pink sandstone'], 0, L('« Horloge astro. : mécanisme actuel 1842 ».', '« Horloge astro. : mécanisme actuel 1842 » (bộ máy hiện tại 1842).'), { optionsVi: ['bộ máy hiện tại của đồng hồ thiên văn', 'ngọn tháp', 'đá sa thạch hồng'] }),
      ],
    },
    {
      id: 'w50d04-produce', type: 'production', skill: 'writing', minutes: { 45: 12, 60: 16 }, outcomes: ['o-rediger-notes'],
      title: L('Writing: from notes to a compte rendu', 'Viết: từ ghi chép đến bản tường thuật'),
      steps: [
        { id: 'w50d04-w1', kind: 'write', skill: 'writing',
          prompt: L('Write up these notes as a short compte rendu (60–90 words): « Pont du Gard = aqueduc romain, Ier s. → eau → Nîmes. 3 niveaux d’arches, env. 50 m. Pierres sans mortier = exploit. UNESCO 1985. ≠ simple pont : canal en haut. » Use full sentences, at least two connectors, and no symbols.', 'Viết lại các ghi chép này thành một bản tường thuật ngắn (60–90 từ): « Pont du Gard = cầu dẫn nước La Mã, thế kỷ I → nước → Nîmes. 3 tầng vòm, khoảng 50 m. Đá không dùng vữa = kỳ công. UNESCO 1985. ≠ cây cầu bình thường: kênh nước ở trên cùng. » Viết câu đầy đủ, ít nhất hai từ nối, và không dùng ký hiệu.'),
          model: 'Le pont du Gard est un aqueduc romain construit au Ier siècle après J.-C. Il apportait l’eau jusqu’à Nîmes. Contrairement à un simple pont, il porte un canal tout en haut, sur trois niveaux d’arches qui atteignent environ cinquante mètres. De plus, ses pierres tiennent en grande partie sans mortier, ce qui représente un véritable exploit. Enfin, il est inscrit sur la liste du patrimoine mondial de l’UNESCO depuis 1985.',
          hints: [{ re: "(?<![a-zà-ÿœ])(de plus|en outre|contrairement|c[’']est pourquoi|ainsi|donc|par conséquent)", label: L('A connector.', 'Một từ nối.'), miss: L('Link the ideas: de plus, c’est pourquoi…', 'Nối các ý: de plus, c’est pourquoi…') },
            { re: "(?<![a-zà-ÿœ])(apport|amen|condui|transport|achemin|aliment)", label: L('→ turned into a verb.', '→ đã thành động từ.'), miss: L('Turn « → eau → Nîmes » into a verb: apportait l’eau jusqu’à Nîmes.', 'Biến « → eau → Nîmes » thành động từ: apportait l’eau jusqu’à Nîmes.') }],
          checklist: [L('No →, =, ≠ left.', 'Không còn →, =, ≠.'), L('60–90 words.', '60–90 từ.')] },
      ],
    },
    {
      id: 'w50d04-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 6, 60: 9 }, outcomes: ['o-prise-notes', 'o-rediger-notes'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        mcq('w50d04-c1', 'grammar', 'exams', L('« ≠ » in notes means…', '« ≠ » trong ghi chép nghĩa là…'), ['is different from', 'leads to', 'and'], 0, L('≠ = different, opposite.', '≠ = khác, trái ngược.'), { optionsVi: ['khác với', 'dẫn đến', 'và'] }),
        mcq('w50d04-c2', 'vocabulary', 'culture', L('Strasbourg cathedral is built of…', 'Nhà thờ Strasbourg được xây bằng…'), ['pink sandstone', 'white marble', 'brick'], 0, L('le grès rose.', 'le grès rose.'), { optionsVi: ['đá sa thạch hồng', 'đá cẩm thạch trắng', 'gạch'] }),
        mcq('w50d04-c3', 'grammar', 'exams', L('Good notes are mostly…', 'Ghi chép tốt chủ yếu là…'), ['keywords (nouns), abbreviations and symbols', 'complete sentences', 'drawings'], 0, L('Nominalisation is your friend.', 'Danh từ hóa là bạn của bạn.'), { optionsVi: ['từ khóa (danh từ), chữ viết tắt và ký hiệu', 'câu hoàn chỉnh', 'hình vẽ'] }),
        mcq('w50d04-c4', 'grammar', 'register', L('Review (Wednesday): in a transcript, « faut le faire » is written in an article as…', 'Ôn (thứ Tư): trong bản ghi lời, « faut le faire » khi viết thành bài báo là…'), ['il faut le faire', 'faut-il le faire', 'il le faut faire'], 0, L('Restore il.', 'Thêm lại il.')),
      ],
    },
  ],
};

day.provenance.created = '2026-12-02';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-12-02', by: 'Claude (AI acting as French teacher) + automated QA', notes: "Day 4: taking notes while listening (→, =, ≠, +, ex., env.) and turning notes into a compte rendu. Story: Thursday 7 October, Linh and Mei at the médiathèque. Culture: Strasbourg cathedral (tallest building 1647–1874, about 142 m, pink sandstone, the astronomical clock of 1842, the automata at 12 h 30); the Pont du Gard. Review: the model implied UNESCO listed the bridge because of its mortar-free stones (« C'est pourquoi » → « Enfin »); a hint rejected correct verbs (transportait, acheminait, alimentait); « entraîner » glossed; invented distractors replaced while drafting." };

module.exports = day;
