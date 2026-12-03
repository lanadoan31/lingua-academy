// Week 33 · Day 4 — Grammar and writing: dont for possession, ce dont; explaining step by step. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-methode', fr: 'méthode', pos: 'noun', gender: 'f', article: 'la', plural: 'méthodes', ipa: 'me.tɔd', en: 'method', vi: 'phương pháp',
    ex: { fr: 'Ma méthode est simple : une fiche par soir, à voix haute.', en: 'My method is simple: one card per evening, out loud.', vi: 'Phương pháp của tôi đơn giản: mỗi tối một tấm thẻ, đọc to lên.' }, note: null },
  { id: 'v-explication', fr: 'explication', pos: 'noun', gender: 'f', article: 'l’', plural: 'explications', ipa: 'ɛks.pli.ka.sjɔ̃', en: 'explanation', vi: 'lời giải thích',
    ex: { fr: 'Une bonne explication commence par un exemple.', en: 'A good explanation starts with an example.', vi: 'Một lời giải thích hay bắt đầu bằng một ví dụ.' }, note: L('The noun of expliquer (week 23).', 'Danh từ của expliquer (tuần 23).') },
  { id: 'v-cestadire', fr: 'c’est-à-dire', pos: 'expression', ipa: 'sɛ.ta.diʁ', en: 'that is to say, in other words', vi: 'tức là, nghĩa là',
    ex: { fr: 'L’écrit dure une heure trente, c’est-à-dire quatre-vingt-dix minutes.', en: 'The written exam lasts an hour and a half, that is, ninety minutes.', vi: 'Bài thi viết kéo dài một tiếng rưỡi, tức là chín mươi phút.' }, note: null },
  { id: 'v-definition', fr: 'définition', pos: 'noun', gender: 'f', article: 'la', plural: 'définitions', ipa: 'de.fi.ni.sjɔ̃', en: 'definition', vi: 'định nghĩa',
    ex: { fr: 'Le dictionnaire donne une définition ; un ami donne un exemple.', en: 'A dictionary gives a definition; a friend gives an example.', vi: 'Từ điển cho một định nghĩa; một người bạn cho một ví dụ.' }, note: null },
  { id: 'v-sens', fr: 'sens', pos: 'noun', gender: 'm', article: 'le', plural: 'sens', ipa: 'sɑ̃s', en: 'meaning', vi: 'nghĩa, ý nghĩa',
    ex: { fr: 'Le mot « son » a deux sens : le son du piano, et son livre (le livre de Linh).', en: 'The word « son » has two meanings: the sound of the piano, and son livre (Linh’s book).', vi: 'Từ « son » có hai nghĩa: le son là âm thanh của đàn piano, còn son livre là cuốn sách của Linh (từ sở hữu).' }, note: L('The final s is pronounced: [sɑ̃s]. Singular and plural look the same.', 'Chữ s cuối được phát âm: [sɑ̃s]. Số ít và số nhiều viết giống nhau.') },
  { id: 'v-exemple', fr: 'exemple', pos: 'noun', gender: 'm', article: 'l’', plural: 'exemples', ipa: 'ɛɡ.zɑ̃pl', en: 'example', vi: 'ví dụ',
    ex: { fr: 'Pour chaque règle, écris un exemple dont tu te souviens facilement.', en: 'For each rule, write an example you remember easily.', vi: 'Với mỗi quy tắc, hãy viết một ví dụ mà bạn dễ nhớ.' }, note: L('You have said par exemple since week 18 — here is the noun alone.', 'Bạn đã nói par exemple từ tuần 18 — đây là danh từ đứng riêng.') },
  { id: 'v-reflechir', fr: 'réfléchir', pos: 'verb', ipa: 'ʁe.fle.ʃiʁ', en: 'to think (something) over', vi: 'suy nghĩ kỹ',
    ex: { fr: 'Avant de répondre, réfléchis dix secondes.', en: 'Before answering, think for ten seconds.', vi: 'Trước khi trả lời, hãy suy nghĩ mười giây.' }, note: L('A regular -ir verb like finir: je réfléchis, nous réfléchissons. penser is lighter; réfléchir takes time.', 'Động từ -ir đều như finir: je réfléchis, nous réfléchissons. penser thì nhẹ hơn; réfléchir cần thời gian.') },
];

const day = {
  ...meta(33, 4, 'b1', L('Dont, part two — and the art of explaining', 'Dont, phần hai — và nghệ thuật giải thích')),
  prerequisites: ['fr-b1-w33-d03'],
  outcomes: [
    { id: 'o-dont-whose', ...L('Use dont + le/la/les for “whose”: un ami dont la grand-mère habite à Grenoble; recognise ce dont.', 'Dùng dont + le/la/les cho “mà… của nó”: un ami dont la grand-mère habite à Grenoble; nhận ra ce dont.') },
    { id: 'o-explain-steps', ...L('Explain a method step by step with d’abord, ensuite, enfin, c’est-à-dire and par exemple.', 'Giải thích một phương pháp từng bước với d’abord, ensuite, enfin, c’est-à-dire và par exemple.') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w33d04-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 5, 60: 7 }, outcomes: ['o-explain-steps'],
      title: L('New words: the explainer’s toolbox', 'Từ mới: hộp dụng cụ của người giải thích'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w33d04-v-match', 'vocabulary', 'explaining', L('Match each word with its meaning.', 'Nối mỗi từ với nghĩa của nó.'),
          [['la méthode', L('the method', 'phương pháp')], ['l’explication', L('the explanation', 'lời giải thích')], ['c’est-à-dire', L('that is to say', 'tức là')],
           ['la définition', L('the definition', 'định nghĩa')], ['le sens', L('the meaning', 'nghĩa')], ['réfléchir', L('to think it over', 'suy nghĩ kỹ')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w33d04-v-e1', 'vocabulary', 'explaining', L('« L’écrit dure 1 h 30, … 90 minutes. »', '« L’écrit dure 1 h 30, … 90 phút. »'), ['par exemple', 'c’est-à-dire', 'enfin'], 1, L('c’est-à-dire — the same thing, said more clearly.', 'c’est-à-dire — cùng một điều, nói rõ hơn.')),
      ],
    },
    {
      id: 'w33d04-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 13, 60: 17 }, outcomes: ['o-dont-whose'],
      title: L('Grammar: dont for “whose”; ce dont', 'Ngữ pháp: dont cho “mà… của nó”; ce dont'),
      grammarTopic: { id: 'g-dont-whose', level: 'b1', title: L('dont + le/la/les (possession); ce dont', 'dont + le/la/les (sở hữu); ce dont') },
      steps: [
        info('w33d04-g-i1', L('The key opens a second door', 'Chiếc chìa khóa mở cánh cửa thứ hai'), [
          { t: 'objective', text: L('Yesterday you read it; today you build it. dont can also replace de + a person or thing that OWNS something: « Bastien est un ami. La grand-mère DE cet ami habite à Grenoble. » → « Bastien est un ami dont la grand-mère habite à Grenoble. »', 'Hôm qua bạn đã đọc nó; hôm nay bạn đặt câu. dont cũng thay cho de + người hoặc vật SỞ HỮU một thứ gì đó: « Bastien est un ami. La grand-mère DE cet ami habite à Grenoble. » → « Bastien est un ami dont la grand-mère habite à Grenoble. »') },
          { t: 'table', head: [L('Two sentences', 'Hai câu'), L('One sentence with dont', 'Một câu với dont')], rows: [
            ['C’est une langue. La musique DE cette langue est douce.', 'C’est une langue dont la musique est douce.'],
            ['Voilà une prof. Les élèves DE cette prof font des progrès.', 'Voilà une prof dont les élèves font des progrès.'],
            ['Marcel est un boulanger. L’histoire DE ce boulanger a gagné.', 'Marcel est un boulanger dont l’histoire a gagné.']] },
          { t: 'p', text: L('Keep the article! French says dont LA musique, dont LES élèves — never a possessive. And one more little door: when there is no noun to point to, ce does the job — « Dormir : voilà ce dont tout le monde a besoin. » You met ce que in week 30; ce dont is its de-cousin.', 'Giữ lại mạo từ! Tiếng Pháp nói dont LA musique, dont LES élèves — không bao giờ dùng từ sở hữu. Và thêm một cánh cửa nhỏ: khi không có danh từ để chỉ về, ce làm nhiệm vụ ấy — « Dormir : voilà ce dont tout le monde a besoin. » Bạn đã gặp ce que ở tuần 30; ce dont là anh em họ với de của nó.') },
          { t: 'mistakes', rows: [
            ['un ami dont sa grand-mère habite à Grenoble', 'un ami dont la grand-mère habite à Grenoble', L('After dont: the article (la), never sa.', 'Sau dont: mạo từ (la), không bao giờ dùng sa.')],
            ['C’est ce que j’ai besoin.', 'C’est ce dont j’ai besoin.', L('avoir besoin de → ce dont.', 'avoir besoin de → ce dont.')]] },
        ]),
        mcq('w33d04-g-e1', 'grammar', 'relatives', L('Bastien est l’ami … la grand-mère fait le meilleur phở.', 'Bastien là người bạn … bà của cậu ấy nấu phở ngon nhất.'), ['que', 'dont', 'qui'], 1, L('the grandmother OF the friend → dont la grand-mère.', 'bà CỦA người bạn → dont la grand-mère.')),
        mcq('w33d04-g-e2', 'grammar', 'relatives', L('Which is correct?', 'Câu nào đúng?'), ['une prof dont ses élèves sont contents', 'une prof dont les élèves sont contents', 'une prof dont élèves sont contents'], 1, L('dont + LES élèves: keep the article, drop the possessive.', 'dont + LES élèves: giữ mạo từ, bỏ từ sở hữu.')),
        text('w33d04-g-e3', 'grammar', 'relatives', L('Join with dont: « Marcel est un boulanger. L’histoire de ce boulanger a gagné. » → Marcel est un boulanger ___ l’histoire a gagné.', 'Nối bằng dont: « Marcel est un boulanger. L’histoire de ce boulanger a gagné. » → Marcel est un boulanger ___ l’histoire a gagné.'), ['dont'], L('The story OF the baker → dont l’histoire.', 'Câu chuyện CỦA người thợ làm bánh → dont l’histoire.'), { frame: 'Marcel est un boulanger ___ l’histoire a gagné.' }),
        mcq('w33d04-g-e4', 'grammar', 'relatives', L('Du calme et du sommeil : voilà … nous avons tous besoin.', 'Sự bình tĩnh và giấc ngủ: đó là … tất cả chúng ta đều cần.'), ['ce que', 'ce dont', 'ce qui'], 1, L('avoir besoin de → ce dont.', 'avoir besoin de → ce dont.')),
        order('w33d04-g-e5', 'grammar', 'relatives', L('Put the words in order: “Mei is a student whose cat is famous.”', 'Sắp xếp các từ: “Mei là một sinh viên mà con mèo của cô ấy nổi tiếng.”'),
          ['Mei', 'est', 'une', 'étudiante', 'dont', 'le', 'chat', 'est', 'célèbre'], L('dont LE chat — the article stays.', 'dont LE chat — mạo từ được giữ lại.'), ['chat', 'est', 'Mei', 'dont', 'une', 'célèbre', 'le', 'étudiante', 'est']),
        mcq('w33d04-g-e6', 'grammar', 'relatives', L('Comprendre la question : c’est … est le plus important à l’oral.', 'Hiểu câu hỏi: đó là … quan trọng nhất ở bài thi nói.'), ['ce qui', 'ce dont', 'ce que'], 0, L('Here the thing IS important (subject) → ce qui. Compare: ce dont j’ai besoin.', 'Ở đây điều đó LÀ quan trọng (chủ ngữ) → ce qui. So sánh: ce dont j’ai besoin.')),
        text('w33d04-g-e7', 'grammar', 'relatives', L('Complete: La musique est la seule chose ___ Kenji parle pendant des heures.', 'Hoàn thành: La musique est la seule chose ___ Kenji parle pendant des heures.'), ['dont'], L('parler de → dont.', 'parler de → dont.'), { frame: 'La musique est la seule chose ___ Kenji parle pendant des heures.' }),
      ],
    },
    {
      id: 'w33d04-read', type: 'reading', skill: 'reading', minutes: { 45: 8, 60: 10 }, outcomes: ['o-explain-steps'],
      title: L('A model to read: the seventeenth card', 'Một bài mẫu để đọc: tấm thẻ thứ mười bảy'),
      steps: [
        { id: 'w33d04-r-text', kind: 'reading', heading: L('Bastien explains his card method', 'Bastien giải thích phương pháp làm thẻ'), words: 124, origin: 'original',
          intro: L('Thursday 10 June, the last exchange before the exam. After the ten minutes of exam questions, Linh and Bastien write a bonus card — number seventeen, for dont — and Bastien explains his method. Spot the steps: d’abord, ensuite, enfin.', 'Thứ năm, ngày 10 tháng sáu, buổi trao đổi cuối trước kỳ thi. Sau mười phút câu hỏi luyện thi, Linh và Bastien viết một tấm thẻ thưởng — số mười bảy, cho dont — và Bastien giải thích phương pháp của mình. Hãy tìm các bước: d’abord, ensuite, enfin.'),
          paras: [
            'Ma méthode pour une bonne fiche ? Je t’explique, c’est simple.',
            'D’abord, j’écris la règle en une seule phrase. Pas dix phrases — une ! Par exemple : « dont = de + un mot. »',
            'Ensuite, je cherche deux exemples dont je me souviens facilement, c’est-à-dire des exemples de NOTRE vie : « le concours dont on parle », « l’ami dont la grand-mère habite à Grenoble ». La grammaire aime les histoires vraies.',
            'Enfin, je retourne la fiche et je réfléchis : je répète la règle et mes deux exemples à voix haute, sans regarder. Si je me trompe, je recommence — avec le sourire, parce que l’erreur fait partie de la méthode.',
            'Et voilà ! La fiche dix-sept est prête. Dix-sept fiches, deux amis, un examen mercredi : nous sommes prêts.'],
          annotations: {
            'a-retourner': { fr: 'retourner (la fiche)', en: 'to turn (the card) over', vi: 'lật (tấm thẻ) lại', note: null },
            'a-faire-partie': { fr: 'faire partie de', en: 'to be part of', vi: 'là một phần của', note: null } } },
        mcq('w33d04-r-q1', 'reading', 'explaining', L('What are the three steps of Bastien’s method?', 'Ba bước trong phương pháp của Bastien là gì?'), ['Rule in one sentence → two examples from their life → say it aloud without looking', 'Read ten lines → copy them → sleep', 'Write the exam → correct it → cry'], 0, L('d’abord la règle, ensuite les exemples, enfin à voix haute.', 'd’abord quy tắc, ensuite ví dụ, enfin đọc to.'), { optionsVi: ['Quy tắc trong một câu → hai ví dụ từ đời họ → đọc to không nhìn', 'Đọc mười dòng → chép lại → đi ngủ', 'Viết bài thi → chữa bài → khóc'] }),
        mcq('w33d04-r-q2', 'reading', 'explaining', L('« des exemples dont je me souviens facilement, c’est-à-dire… » — what does c’est-à-dire introduce?', '« des exemples dont je me souviens facilement, c’est-à-dire… » — c’est-à-dire giới thiệu điều gì?'), ['A clearer version of the same idea', 'A new rule', 'A question'], 0, L('c’est-à-dire explains: examples from THEIR life.', 'c’est-à-dire giải thích rõ: ví dụ từ đời sống CỦA HỌ.'), { optionsVi: ['Một cách nói rõ hơn của cùng một ý', 'Một quy tắc mới', 'Một câu hỏi'] }),
        mcq('w33d04-r-q3', 'reading', 'explaining', L('What is part of the method, selon Bastien?', 'Điều gì là một phần của phương pháp, theo Bastien?'), ['Mistakes', 'Coffee', 'Silence'], 0, L('l’erreur fait partie de la méthode — like Mme Dubois said.', 'l’erreur fait partie de la méthode — như cô Dubois đã nói.'), { optionsVi: ['Lỗi sai', 'Cà phê', 'Sự im lặng'] }),
      ],
    },
    {
      id: 'w33d04-produce', type: 'production', skill: 'writing', minutes: { 45: 13, 60: 18 }, outcomes: ['o-explain-steps', 'o-dont-whose'],
      title: L('Writing: explain YOUR method', 'Viết: giải thích phương pháp CỦA BẠN'),
      steps: [
        info('w33d04-w-plan', L('Plan your explanation', 'Lập dàn ý cho lời giải thích'), [
          { t: 'table', head: [L('Step', 'Bước'), L('Tool', 'Công cụ'), L('Example', 'Ví dụ')], rows: [
            [L('1. Name the method', '1. Gọi tên phương pháp'), 'ma méthode, c’est…', 'Ma méthode, c’est la musique.'],
            [L('2. First step', '2. Bước đầu'), 'd’abord', 'D’abord, je choisis une chanson française.'],
            [L('3. Next step, made clearer', '3. Bước tiếp, nói rõ hơn'), 'ensuite · c’est-à-dire · par exemple', 'Ensuite, je l’écoute trois fois, c’est-à-dire une fois par repas !'],
            [L('4. Last step + why it works', '4. Bước cuối + vì sao hiệu quả'), 'enfin · donc', 'Enfin, je chante — donc je n’oublie jamais les mots.']] },
        ]),
        { id: 'w33d04-w1', kind: 'write', skill: 'writing',
          prompt: L('Explain your own learning method (60–80 words): the three steps with d’abord / ensuite / enfin, one c’est-à-dire or par exemple, and one dont sentence (une méthode dont je suis content, les mots dont j’ai besoin…).', 'Giải thích phương pháp học của chính bạn (60–80 từ): ba bước với d’abord / ensuite / enfin, một c’est-à-dire hoặc par exemple, và một câu dont (une méthode dont je suis content, les mots dont j’ai besoin…).'),
          model: 'Ma méthode, c’est le petit cahier. D’abord, j’écris chaque mot nouveau dont j’ai besoin, avec une phrase de ma vie. Ensuite, je relis le cahier le soir, c’est-à-dire cinq minutes avant de dormir. Enfin, le samedi, je ferme le cahier et je réfléchis : quels mots est-ce que je me rappelle ? C’est une méthode simple dont je suis très content — les mots restent dans ma tête !',
          hints: [{ re: "(?<![a-zà-ÿœ])d[’\\x27]abord(?![a-zà-ÿœ])", label: L('d’abord — step one.', 'Đã có d’abord — bước một.'), miss: L('Start the steps: d’abord…', 'Bắt đầu các bước: d’abord…') },
            { re: "(?<![a-zà-ÿœ])(ensuite|puis)(?![a-zà-ÿœ])", label: L('A next step.', 'Đã có bước tiếp theo.'), miss: L('Continue: ensuite…', 'Tiếp tục: ensuite…') },
            { re: "(?<![a-zà-ÿœ])enfin(?![a-zà-ÿœ])", label: L('enfin — the last step.', 'Đã có enfin — bước cuối.'), miss: L('Close the steps: enfin…', 'Khép lại các bước: enfin…') },
            { re: "(?<![a-zà-ÿœ])(c[’\\x27]est-à-dire|par exemple)", label: L('A clarifier.', 'Đã có công cụ làm rõ.'), miss: L('Make one step clearer: c’est-à-dire… or par exemple…', 'Làm rõ một bước: c’est-à-dire… hoặc par exemple…') },
            { re: "(?<![a-zà-ÿœ])dont(?![a-zà-ÿœ])", label: L('A dont sentence.', 'Đã có câu dont.'), miss: L('Add one dont: une méthode dont je suis content…', 'Thêm một câu dont: une méthode dont je suis content…') }],
          checklist: [L('Three steps in order.', 'Ba bước theo thứ tự.'), L('One clarifier (c’est-à-dire / par exemple).', 'Một công cụ làm rõ (c’est-à-dire / par exemple).'), L('One dont sentence.', 'Một câu dont.'), L('60–80 words.', '60–80 từ.')] },
      ],
    },
    {
      id: 'w33d04-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 6, 60: 8 }, outcomes: ['o-dont-whose'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        mcq('w33d04-c1', 'grammar', 'relatives', L('Linh est l’étudiante … l’histoire a gagné le concours.', 'Linh là cô sinh viên … câu chuyện của cô ấy đã thắng cuộc thi.'), ['que', 'qui', 'dont'], 2, L('the story OF the student → dont l’histoire.', 'câu chuyện CỦA cô sinh viên → dont l’histoire.')),
        mcq('w33d04-c2', 'grammar', 'relatives', L('Le sommeil, c’est … tout le monde parle cette semaine.', 'Giấc ngủ là điều … mọi người nói đến tuần này.'), ['ce dont', 'ce que', 'ce qui'], 0, L('parler de → ce dont.', 'parler de → ce dont.')),
        mcq('w33d04-c3', 'grammar', 'explaining', L('Review from week 23: Je révise chaque soir, … je suis prêt.', 'Ôn tuần 23: Tôi ôn mỗi tối, … tôi đã sẵn sàng.'), ['dont', 'donc', 'que'], 1, L('A consequence → donc.', 'Một hệ quả → donc.')),
      ],
    },
  ],
};

day.provenance.created = '2026-12-01';

day.provenance.created = '2026-12-01';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-12-01', by: 'Claude (AI acting as French teacher) + automated QA', notes: "guitare slipped back into a vocab example → piano; redire (untaught) → répéter; carnet → cahier, plein and remplacer rewritten; se rappeler verified as taught (week 26). Card seventeen written as a bonus so the week-29 canon of sixteen cards stays true; dont + article (never a possessive) and ce dont each taught and tested; the writing task’s five hints all pass on the model." };

require('./_culture')(day);
module.exports = day;
