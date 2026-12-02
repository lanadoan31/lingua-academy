// Week 50 · Day 3 — DELF B2 preparation, reading: written and spoken versions of the same information — an article and the transcript of a radio interview on Chartres cathedral (rebuilt after the fire of 1194; its stained glass and the « bleu de Chartres »; the floor labyrinth; UNESCO World Heritage, 1979), then a short article on the Pont du Gard (a Roman aqueduct bridge of the first century AD that brought water to Nîmes; UNESCO, 1985). Skills: recognising what transcripts keep (hesitations, en fait, bon, repetitions) and what articles add (structure, precision); extracting the same facts from both. Story: Wednesday 6 October, evening class. DELF facts: docs/DELF_B2_FACTS.md. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-cathedrale', fr: 'cathédrale', pos: 'noun', gender: 'f', article: 'la', plural: 'cathédrales', ipa: 'ka.te.dʁal', en: 'cathedral', vi: 'nhà thờ chính tòa',
    ex: { fr: 'La cathédrale de Chartres est célèbre pour ses vitraux.', en: 'Chartres cathedral is famous for its stained glass.', vi: 'Nhà thờ chính tòa Chartres nổi tiếng nhờ các ô kính màu.' }, note: null },
  { id: 'v-vitrail', fr: 'vitrail', pos: 'noun', gender: 'm', article: 'le', plural: 'vitraux', ipa: 'vi.tʁaj', en: 'stained-glass window', vi: 'ô kính màu',
    ex: { fr: 'Les vitraux racontent des histoires de la Bible.', en: 'The stained-glass windows tell stories from the Bible.', vi: 'Những ô kính màu kể các câu chuyện trong Kinh Thánh.' }, note: L('Irregular plural: un vitrail, des vitraux (like travail → travaux).', 'Số nhiều bất quy tắc: un vitrail, des vitraux (giống travail → travaux).') },
  { id: 'v-incendie', fr: 'incendie', pos: 'noun', gender: 'm', article: 'l’', plural: 'incendies', ipa: 'ɛ̃.sɑ̃.di', en: 'fire (a large, destructive fire)', vi: 'đám cháy, hỏa hoạn',
    ex: { fr: 'Un incendie a détruit en grande partie l’ancienne cathédrale en 1194.', en: 'A fire destroyed most of the earlier cathedral in 1194.', vi: 'Một trận hỏa hoạn đã phá hủy phần lớn nhà thờ cũ năm 1194.' }, note: L('Masculine despite the -e: un incendie (week 47 gloss).', 'Giống đực dù tận cùng bằng -e: un incendie.') },
  { id: 'v-aqueduc', fr: 'aqueduc', pos: 'noun', gender: 'm', article: 'l’', plural: 'aqueducs', ipa: 'ak.dyk', en: 'aqueduct', vi: 'cầu dẫn nước',
    ex: { fr: 'Le pont du Gard faisait partie d’un aqueduc romain.', en: 'The Pont du Gard was part of a Roman aqueduct.', vi: 'Cầu Pont du Gard từng là một phần của một hệ thống dẫn nước La Mã.' }, note: L('Note the pronunciation [ak.dyk]: « que » is pronounced [k].', 'Chú ý phát âm [ak.dyk]: « que » đọc là [k].') },
  { id: 'v-transcription', fr: 'transcription', pos: 'noun', gender: 'f', article: 'la', plural: 'transcriptions', ipa: 'tʁɑ̃s.kʁip.sjɔ̃', en: 'transcript', vi: 'bản ghi lời',
    ex: { fr: 'La transcription garde les hésitations de l’oral.', en: 'The transcript keeps the hesitations of speech.', vi: 'Bản ghi lời giữ lại những chỗ ngập ngừng của lời nói.' }, note: null },
];

const day = {
  ...meta(50, 3, 'b2', L('Written and spoken: Chartres and the Pont du Gard', 'Viết và nói: Chartres và cầu Pont du Gard')),
  prerequisites: ['fr-delf-b2-w50-d02'],
  outcomes: [
    { id: 'o-ecrit-oral', ...L('Compare an article and a transcript on the same subject: what each keeps, what each adds.', 'So sánh một bài báo và một bản ghi lời cùng chủ đề: mỗi loại giữ gì, thêm gì.') },
    { id: 'o-infos-precises', ...L('Find precise information (dates, figures, names) in a written or spoken text.', 'Tìm thông tin chính xác (ngày tháng, con số, tên) trong văn bản viết hoặc nói.') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w50d03-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 5, 60: 7 }, outcomes: ['o-infos-precises'],
      title: L('New words: stone, glass and water', 'Từ mới: đá, kính và nước'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w50d03-v-match', 'vocabulary', 'culture', L('Match each word with its meaning.', 'Nối mỗi từ với nghĩa của nó.'),
          [['la cathédrale', L('cathedral', 'nhà thờ chính tòa')], ['le vitrail', L('stained-glass window', 'ô kính màu')], ['l’incendie', L('fire', 'hỏa hoạn')], ['l’aqueduc', L('aqueduct', 'cầu dẫn nước')], ['la transcription', L('transcript', 'bản ghi lời')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
      ],
    },
    {
      id: 'w50d03-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 8, 60: 10 }, outcomes: ['o-ecrit-oral'],
      title: L('Written versus spoken', 'Văn viết và văn nói'),
      grammarTopic: { id: 'g-ecrit-oral', level: 'b2', title: L('Written and spoken French: transcripts keep hesitations (euh, bon, enfin), corrections (en fait), repetitions, dropped ne and short sentences; articles add structure, nominalisation and precision', 'Tiếng Pháp viết và nói: bản ghi lời giữ lại sự ngập ngừng (euh, bon, enfin), sự sửa ý (en fait), sự lặp lại, việc lược ne và câu ngắn; bài báo thêm cấu trúc, danh từ hóa và độ chính xác') },
      steps: [
        info('w50d03-g-i1', L('Same facts, two clothes', 'Cùng sự kiện, hai bộ trang phục'), [
          { t: 'table', head: [L('Spoken (transcript)', 'Nói (bản ghi lời)'), L('Written (article)', 'Viết (bài báo)')], rows: [
            ['Euh, bon, la cathédrale, elle a brûlé, hein, en 1194.', 'La cathédrale a été détruite par un incendie en 1194.'],
            ['C’est pas que du bleu, en fait.', 'Le bleu n’est pas la seule couleur.'],
            ['Y en a, des vitraux… plus de cent, je crois.', 'Elle compte de nombreux vitraux.']] },
          { t: 'p', text: L('When you read a transcript, skip the hesitations and keep the information. When you listen, expect the facts to come with « euh », repetitions and corrections: the precise date often comes after a hesitation.', 'Khi đọc bản ghi lời, hãy bỏ qua chỗ ngập ngừng và giữ lại thông tin. Khi nghe, hãy chờ đợi các sự kiện đến cùng « euh », sự lặp lại và sự sửa ý: ngày tháng chính xác thường đến sau một chỗ ngập ngừng.') },
        ]),
        mcq('w50d03-g-e1', 'grammar', 'register', L('Which sentence comes from a transcript?', 'Câu nào đến từ một bản ghi lời?'), ['L’aqueduc date de l’époque romaine.', 'Bon, euh, l’aqueduc, il est romain, hein.', 'L’époque romaine a vu la construction de l’aqueduc.'], 1, L('Hesitations, a repeated subject (l’aqueduc, il…).', 'Sự ngập ngừng, chủ ngữ lặp lại (l’aqueduc, il…).')),
        mcq('w50d03-g-e2', 'grammar', 'nominalisation', L('Written version of « Elle a brûlé en 1194 » in an article title:', 'Phiên bản viết của « Elle a brûlé en 1194 » trong tiêu đề bài báo:'), ['Brûler en 1194', 'Elle a brûlé, 1194', 'L’incendie de 1194'], 2, L('Nominalisation (week 45).', 'Danh từ hóa (tuần 45).')),
        text('w50d03-g-e3', 'grammar', 'plural', L('Plural: « un vitrail » → « des ___ »', 'Số nhiều: « un vitrail » → « des ___ »'), ['vitraux'], L('-ail → -aux (vitrail, travail).', '-ail → -aux (vitrail, travail).'), { frame: 'des ___' }),
      ],
    },
    {
      id: 'w50d03-read', type: 'reading', skill: 'reading', minutes: { 45: 20, 60: 27 }, outcomes: ['o-ecrit-oral', 'o-infos-precises'],
      title: L('Reading: one cathedral, two texts — and a bridge', 'Đọc: một nhà thờ, hai văn bản — và một cây cầu'),
      steps: [
        { id: 'w50d03-r-text1', kind: 'reading', heading: L('Text A — the article: « Chartres, la cathédrale de lumière »', 'Văn bản A — bài báo: « Chartres, nhà thờ của ánh sáng »'), words: 79, origin: 'original',
          intro: L('Wednesday 6 October, evening class. Mme Dubois gives two versions of the same information.', 'Thứ tư, ngày 6 tháng mười, buổi học tối. Cô Dubois đưa ra hai phiên bản của cùng một thông tin.'),
          paras: [
            'Détruite en grande partie par un incendie en 1194, la cathédrale de Chartres est reconstruite très rapidement, en quelques {{décennies|a-decennie}}. Ce {{chantier|a-chantier}} exceptionnel explique sa grande unité de style.',
            'Elle est surtout célèbre pour ses vitraux, dont beaucoup datent du Moyen Âge, et pour le « bleu de Chartres », une {{teinte|a-teinte}} lumineuse. Sur le sol de la {{nef|a-nef}}, un labyrinthe invite encore les visiteurs à marcher lentement. La cathédrale est inscrite sur la liste du patrimoine mondial de l’UNESCO depuis 1979.'],
          annotations: {
            'a-decennie': { fr: 'une décennie', en: 'a decade', vi: 'một thập kỷ', note: null },
            'a-chantier': { fr: 'un chantier', en: 'a building project, building site', vi: 'một công trình xây dựng', note: null },
            'a-teinte': { fr: 'une teinte', en: 'a shade, a hue', vi: 'một sắc màu', note: null },
            'a-nef': { fr: 'la nef', en: 'the nave (the main hall of a church)', vi: 'gian giữa (của nhà thờ)', note: null } } },
        { id: 'w50d03-r-text2', kind: 'reading', heading: L('Text B — the transcript of a radio interview', 'Văn bản B — bản ghi lời của một cuộc phỏng vấn radio'), words: 79, origin: 'original',
          intro: L('A guide speaks on the radio about the same cathedral.', 'Một hướng dẫn viên nói trên radio về cùng nhà thờ ấy.'),
          paras: [
            '« Bon, Chartres, euh… ce qui frappe d’abord, c’est la lumière, hein. Les vitraux, y en a partout. Et le bleu… le fameux bleu de Chartres, on peut pas l’oublier.',
            'En fait, ce que les gens savent pas, c’est qu’elle a été reconstruite très vite, après le grand incendie de… 1194, voilà. Du coup, elle est très homogène. Et le labyrinthe, par terre, faut le faire à pied, doucement. C’est… c’est une expérience, vraiment. »'],
          annotations: {} },
        mcq('w50d03-r-q1', 'reading', 'culture', L('1. What happened in 1194?', '1. Điều gì xảy ra năm 1194?'), ['The cathedral was finished', 'A fire destroyed most of the earlier cathedral', 'UNESCO listed it'], 1, L('Both texts give the date — the transcript after a hesitation.', 'Cả hai văn bản đều cho ngày tháng — bản ghi lời thì sau một chỗ ngập ngừng.'), { optionsVi: ['Nhà thờ được hoàn thành', 'Một trận hỏa hoạn phá hủy phần lớn nhà thờ cũ', 'UNESCO ghi danh'] }),
        mcq('w50d03-r-q2', 'reading', 'critical-reading', L('2. Why is the cathedral so unified in style, according to both texts?', '2. Theo cả hai văn bản, vì sao nhà thờ có phong cách rất đồng nhất?'), ['It was never finished', 'It was built by one man', 'It was rebuilt very quickly'], 2, L('A: « reconstruite très rapidement… grande unité de style »; B: « reconstruite très vite… très homogène ».', 'A: « reconstruite très rapidement… grande unité de style »; B: « reconstruite très vite… très homogène ».'), { optionsVi: ['Nó chưa bao giờ hoàn thành', 'Nó do một người xây', 'Nó được xây lại rất nhanh'] }),
        text('w50d03-r-q3', 'reading', 'exams', L('3. Since what year has the cathedral been on UNESCO’s list? (figures)', '3. Nhà thờ có trong danh sách UNESCO từ năm nào? (chữ số)'), ['1979', 'depuis 1979', 'Depuis 1979'], L('Only text A gives it: articles add precision.', 'Chỉ văn bản A cho biết: bài báo thêm độ chính xác.'), { frame: '___' }),
        mcq('w50d03-r-q4', 'reading', 'register', L('4. « on peut pas l’oublier », « faut le faire » — what is typical of speech here?', '4. « on peut pas l’oublier », « faut le faire » — điều gì là đặc trưng của văn nói ở đây?'), ['the subjunctive', 'ne and il are dropped', 'nominalisation'], 1, L('On ne peut pas… / Il faut… in writing.', 'Viết là: On ne peut pas… / Il faut…'), { optionsVi: ['subjonctif', 'ne và il bị lược', 'danh từ hóa'] }),
        { id: 'w50d03-r-text3', kind: 'reading', heading: L('Text C — « Le pont du Gard, deux mille ans de génie »', 'Văn bản C — « Cầu Pont du Gard, hai nghìn năm thiên tài »'), words: 68, origin: 'original',
          intro: L('A short article from the same magazine.', 'Một bài báo ngắn từ cùng tạp chí.'),
          paras: [
            'Construit au Ier siècle après J.-C., le pont du Gard faisait partie d’un aqueduc qui apportait l’eau jusqu’à Nîmes. Avec ses trois niveaux d’arches, il approche les cinquante mètres de haut.',
            'Les pierres tiennent sans {{mortier|a-mortier}} sur la plus grande partie de l’ouvrage : un exploit technique. Inscrit au patrimoine mondial en 1985, il reste l’un des monuments romains les plus visités de France.'],
          annotations: {
            'a-mortier': { fr: 'le mortier', en: 'mortar (the mix that binds stones)', vi: 'vữa (hỗn hợp gắn đá)', note: null } } },
        mcq('w50d03-r-q5', 'reading', 'culture', L('5. What was the Pont du Gard for?', '5. Cầu Pont du Gard dùng để làm gì?'), ['It was a temple', 'It was a road for chariots', 'It carried water to Nîmes, as part of an aqueduct'], 2, L('« faisait partie d’un aqueduc qui apportait l’eau jusqu’à Nîmes ».', '« faisait partie d’un aqueduc… jusqu’à Nîmes » (thuộc một hệ thống dẫn nước… đến Nîmes).'), { optionsVi: ['Nó là một ngôi đền', 'Nó là con đường cho xe ngựa', 'Nó dẫn nước đến Nîmes, là một phần của hệ thống dẫn nước'] }),
        mcq('w50d03-r-q6', 'reading', 'critical-reading', L('6. « un exploit technique » — what does the author admire?', '6. « un exploit technique » — tác giả ngưỡng mộ điều gì?'), ['that most of the stones hold without mortar', 'that it is the tallest bridge in the world', 'that it is modern'], 0, L('The clue just before: « sans mortier ».', 'Dấu hiệu ngay trước: « sans mortier » (không có vữa).'), { optionsVi: ['phần lớn các khối đá đứng vững mà không cần vữa', 'nó là cây cầu cao nhất thế giới', 'nó hiện đại'] }),
        match('w50d03-r-e1', 'reading', 'register', L('Match each phrase with its text.', 'Nối mỗi cụm với văn bản của nó.'),
          [['Bon, Chartres, euh…', L('the transcript (B)', 'bản ghi lời (B)')], ['Détruite en grande partie par un incendie', L('the article (A)', 'bài báo (A)')], ['Construit au Ier siècle après J.-C.', L('the bridge article (C)', 'bài báo về cây cầu (C)')]],
          L('Spoken markers vs written structures.', 'Dấu hiệu văn nói và cấu trúc văn viết.')),
      ],
    },
    {
      id: 'w50d03-produce', type: 'production', skill: 'writing', minutes: { 45: 7, 60: 9 }, outcomes: ['o-ecrit-oral'],
      title: L('Writing: from transcript to article', 'Viết: từ bản ghi lời đến bài báo'),
      steps: [
        { id: 'w50d03-w1', kind: 'write', skill: 'writing',
          prompt: L('Rewrite the radio transcript (text B) as two written sentences (35–50 words): no hesitations, ne and il restored, one nominalisation, one connector.', 'Viết lại bản ghi lời radio (văn bản B) thành hai câu văn viết (35–50 từ): không ngập ngừng, khôi phục ne và il, một danh từ hóa, một từ nối.'),
          model: 'À Chartres, la lumière des vitraux et le célèbre bleu frappent d’abord le visiteur. Reconstruite rapidement après l’incendie de 1194, la cathédrale est donc très homogène, et il ne faut pas oublier de parcourir lentement le labyrinthe.',
          hints: [{ re: "(?<![a-zà-ÿœ])(incendie|reconstruction|construction|visite|lumière)", label: L('A nominalisation.', 'Một danh từ hóa.'), miss: L('Use a noun: l’incendie de 1194, la reconstruction…', 'Dùng danh từ: l’incendie de 1194, la reconstruction…') },
            { re: "(?<![a-zà-ÿœ])(donc|ainsi|c[’']est pourquoi|par conséquent|si bien que|de plus|en outre)", label: L('A written connector.', 'Một từ nối văn viết.'), miss: L('Replace du coup with donc / ainsi.', 'Thay du coup bằng donc / ainsi.') }],
          checklist: [L('No euh, bon, hein, du coup.', 'Không có euh, bon, hein, du coup.'), L('35–50 words.', '35–50 từ.')] },
      ],
    },
    {
      id: 'w50d03-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 5, 60: 7 }, outcomes: ['o-infos-precises'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        mcq('w50d03-c1', 'vocabulary', 'culture', L('Which word follows the same plural rule as « vitrail » → « vitraux »?', 'Từ nào có cùng quy tắc số nhiều như « vitrail » → « vitraux »?'), ['le travail → les travaux', 'le détail → les détails', 'le rail → les rails'], 0, L('travail and vitrail: -ail → -aux; détail and rail simply add -s.', 'travail và vitrail: -ail → -aux; détail và rail chỉ thêm -s.')),
        mcq('w50d03-c2', 'vocabulary', 'culture', L('The Pont du Gard was built…', 'Cầu Pont du Gard được xây…'), ['in the first century AD', 'in 1194', 'in the nineteenth century'], 0, L('Roman, first century AD.', 'Thời La Mã, thế kỷ I sau Công nguyên.'), { optionsVi: ['vào thế kỷ I sau Công nguyên', 'năm 1194', 'vào thế kỷ XIX'] }),
        mcq('w50d03-c3', 'grammar', 'register', L('« Du coup » in a written article becomes…', '« Du coup » trong bài báo viết thành…'), ['donc', 'bon', 'hein'], 0, L('du coup is familiar.', 'du coup mang tính thân mật.')),
        mcq('w50d03-c4', 'grammar', 'negation', L('Review (Tuesday): « On peut pas l’oublier. » in writing:', 'Ôn (thứ Ba): « On peut pas l’oublier. » khi viết:'), ['On ne peut pas l’oublier.', 'On peut l’oublier.', 'On peut pas ne l’oublier.'], 0, L('Restore ne.', 'Thêm lại ne.')),
      ],
    },
  ],
};

day.provenance.created = '2026-12-02';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-12-02', by: 'Claude (AI acting as French teacher) + automated QA', notes: "Day 3: written and spoken versions of the same information (article, transcript). Culture: Chartres (the 1194 fire, the bleu de Chartres, the labyrinth, UNESCO 1979); the Pont du Gard (1st century AD, water for Nîmes, UNESCO 1985). Review: Chartres was not the « first » cathedral (earlier ones on the site; now « most of the earlier cathedral »); five untaught words annotated (décennie, chantier, teinte, nef, mortier); writing hints accept more correct nouns and connectors; reading lengths corrected after counting." };

module.exports = day;
