// Week 22 · Day 4 — Grammar and writing: quand + futur, si + présent → futur; « Ma vie dans dix ans ». AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-metier', fr: 'métier', pos: 'noun', gender: 'm', article: 'le', plural: 'métiers', ipa: 'me.tje', en: 'job, trade', vi: 'nghề',
    ex: { fr: 'Quel métier ferez-vous dans dix ans ?', en: 'What job will you do in ten years?', vi: 'Mười năm nữa bạn sẽ làm nghề gì?' }, note: L('faire un métier; un beau métier = a fine job.', 'faire un métier; un beau métier = một nghề hay.') },
  { id: 'v-se-marier', fr: 'se marier (avec)', pos: 'verb', ipa: 'sə ma.ʁje', en: 'to get married (to)', vi: 'kết hôn (với)',
    ex: { fr: 'Ils se marieront en juin.', en: 'They will get married in June.', vi: 'Họ sẽ kết hôn vào tháng sáu.' }, note: L('Reflexive, like se lever (week 17): je me marierai.', 'Phản thân, như se lever (tuần 17): je me marierai.') },
  { id: 'v-demenager', fr: 'déménager', pos: 'verb', ipa: 'de.me.na.ʒe', en: 'to move house', vi: 'chuyển nhà',
    ex: { fr: 'Nous déménagerons dans une maison avec un jardin.', en: 'We will move to a house with a garden.', vi: 'Chúng tôi sẽ chuyển đến một ngôi nhà có vườn.' }, note: L('-ger like manger: nous déménageons.', '-ger như manger: nous déménageons.') },
  { id: 'v-entreprise', fr: 'entreprise', pos: 'noun', gender: 'f', article: 'l’', plural: 'entreprises', ipa: 'ɑ̃.tʁə.pʁiz', en: 'company, business', vi: 'công ty, doanh nghiệp',
    ex: { fr: 'Plus tard, Linh travaillera dans une grande entreprise.', en: 'Later, Linh will work in a big company.', vi: 'Sau này, Linh sẽ làm việc trong một công ty lớn.' }, note: null },
  { id: 'v-decider', fr: 'décider (de)', pos: 'verb', ipa: 'de.si.de', en: 'to decide (to)', vi: 'quyết định',
    ex: { fr: 'Lyon ou Hanoï ? Nous déciderons ensemble.', en: 'Lyon or Hanoi? We will decide together.', vi: 'Lyon hay Hà Nội? Chúng tôi sẽ quyết định cùng nhau.' }, note: L('décider de + infinitive: elle a décidé de rester.', 'décider de + nguyên mẫu: elle a décidé de rester.') },
  { id: 'v-jardin', fr: 'jardin', pos: 'noun', gender: 'm', article: 'le', plural: 'jardins', ipa: 'ʒaʁ.dɛ̃', en: 'garden', vi: 'khu vườn',
    ex: { fr: 'Dans dix ans, nous aurons un jardin et deux chats.', en: 'In ten years, we will have a garden and two cats.', vi: 'Mười năm nữa, chúng tôi sẽ có một khu vườn và hai con mèo.' }, note: L('You read des jardins sur les toits in yesterday’s article.', 'Bạn đã đọc des jardins sur les toits trong bài báo hôm qua.') },
  { id: 'v-adulte', fr: 'adulte', pos: 'noun', gender: 'mf', article: 'l’', plural: 'adultes', ipa: 'a.dylt', en: 'adult (un adulte, une adulte)', vi: 'người lớn, người trưởng thành (un adulte, une adulte)',
    ex: { fr: 'Les enfants d’aujourd’hui seront les adultes de 2040.', en: 'Today’s children will be the adults of 2040.', vi: 'Trẻ em hôm nay sẽ là người lớn của năm 2040.' }, note: L('un / une adulte — the same word for both; also an adjective.', 'un / une adulte — một từ cho cả hai giống; cũng là tính từ.') },
  { id: 'v-propre', fr: 'propre', pos: 'adjective', ipa: 'pʁɔpʁ', en: 'own (before the noun); clean (after)', vi: 'riêng (trước danh từ); sạch (sau danh từ)',
    ex: { fr: 'Minh aura son propre café.', en: 'Minh will have his own café.', vi: 'Minh sẽ có quán cà phê của riêng mình.' }, note: L('ma propre chambre = my own room; ma chambre propre = my clean room.', 'ma propre chambre = phòng của riêng tôi; ma chambre propre = phòng sạch của tôi.') },
];

const day = {
  ...meta(22, 4, 'a2', L('When I’m thirty: quand and si', 'Khi tôi ba mươi tuổi: quand và si')),
  prerequisites: ['fr-a2-w22-d03'],
  outcomes: [
    { id: 'o-quand-futur', ...L('Use the future after quand when talking about the future: Quand je serai grand, je serai architecte.', 'Dùng thì tương lai sau quand khi nói về tương lai: Quand je serai grand, je serai architecte.') },
    { id: 'o-si-present', ...L('Build conditions with si + present → future: Si je gagne assez d’argent, je déménagerai.', 'Đặt điều kiện với si + hiện tại → tương lai: Si je gagne assez d’argent, je déménagerai.') },
    { id: 'o-write-future', ...L('Write a short text about your life in ten years in the futur simple.', 'Viết một đoạn văn ngắn về cuộc sống của bạn mười năm nữa bằng futur simple.') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w22d04-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 6, 60: 8 }, outcomes: ['o-write-future'],
      title: L('New words: the life you will build', 'Từ mới: cuộc sống bạn sẽ xây'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w22d04-v-match', 'vocabulary', 'future', L('Match each word with its meaning.', 'Nối mỗi từ với nghĩa của nó.'),
          [['le métier', L('the job, the trade', 'nghề')], ['se marier', L('to get married', 'kết hôn')], ['déménager', L('to move house', 'chuyển nhà')],
           ['l’entreprise', L('the company', 'công ty')], ['décider', L('to decide', 'quyết định')], ['le jardin', L('the garden', 'khu vườn')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w22d04-v-e1', 'vocabulary', 'future', L('“My own café”:', '“Quán cà phê của riêng tôi”:'), ['mon propre café', 'mon café propre'], 0, L('Before the noun, propre = own; after, it means clean.', 'Trước danh từ, propre = riêng; sau danh từ, nghĩa là sạch.')),
      ],
    },
    {
      id: 'w22d04-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 13, 60: 17 }, outcomes: ['o-quand-futur', 'o-si-present'],
      title: L('Grammar: quand + future, si + present', 'Ngữ pháp: quand + tương lai, si + hiện tại'),
      grammarTopic: { id: 'g-quand-si-futur', level: 'a2', title: L('quand + futur; si + présent → futur', 'quand + futur; si + présent → futur') },
      steps: [
        info('w22d04-g-i1', L('Two little words, two rules', 'Hai từ nhỏ, hai quy tắc'), [
          { t: 'objective', text: L('By the end of this lesson you can build full sentences about your future: when something happens, and on what condition.', 'Cuối bài, bạn có thể đặt câu hoàn chỉnh về tương lai của mình: khi nào điều gì xảy ra, và với điều kiện gì.') },
          { t: 'table', head: [L('Pattern', 'Mẫu câu'), L('Rule', 'Quy tắc'), L('Example', 'Ví dụ')], rows: [
            ['quand + futur, futur', L('Both verbs in the future. English says “when I AM thirty”; French says “when I WILL BE thirty”.', 'Cả hai động từ ở tương lai. Tiếng Anh nói “when I AM thirty”; tiếng Pháp nói “when I WILL BE thirty”.'), 'Quand j’aurai trente ans, j’habiterai près de la mer.'],
            ['si + présent, futur', L('The condition stays in the present; only the result is in the future. Never si + futur when si means “if”.', 'Vế điều kiện giữ thì hiện tại; chỉ kết quả ở tương lai. Không bao giờ si + futur khi si nghĩa là “nếu”.'), 'Si je gagne assez d’argent, j’achèterai un appartement.']] },
          { t: 'p', text: L('si + il → s’il: S’il pleut, nous resterons chez Léa. (si + elle does not change: si elle vient…) The two halves can swap: Nous resterons chez Léa s’il pleut.', 'si + il → s’il: S’il pleut, nous resterons chez Léa. (si + elle không thay đổi: si elle vient…) Hai vế có thể đổi chỗ: Nous resterons chez Léa s’il pleut.') },
          { t: 'examples', rows: [
            ['Quand Yuki parlera bien français, elle cherchera un travail à Lyon.', L('When Yuki speaks French well, she will look for a job in Lyon.', 'Khi Yuki nói tiếng Pháp giỏi, cô ấy sẽ tìm việc ở Lyon.')],
            ['Si tu viens au Vietnam, ma famille sera très contente.', L('If you come to Vietnam, my family will be very happy.', 'Nếu bạn đến Việt Nam, gia đình tôi sẽ rất vui.')],
            ['Quand nous aurons un jardin, nous planterons un arbre.', L('When we have a garden, we will plant a tree.', 'Khi chúng tôi có vườn, chúng tôi sẽ trồng một cái cây.')]] },
          { t: 'mistakes', rows: [
            ['Quand je suis grand, je serai architecte.', 'Quand je serai grand, je serai architecte.', L('Future after quand when the sentence is about the future.', 'Dùng tương lai sau quand khi câu nói về tương lai.')],
            ['Si j’aurai le temps, je viendrai.', 'Si j’ai le temps, je viendrai.', L('si + present, never si + future.', 'si + hiện tại, không bao giờ si + tương lai.')],
            ['Si il pleut, nous resterons ici.', 'S’il pleut, nous resterons ici.', L('si + il → s’il.', 'si + il → s’il.')]] },
        ]),
        mcq('w22d04-g-e1', 'grammar', 'future', L('Quand je … adulte, je me marierai… peut-être ! (être)', 'Quand je … adulte, je me marierai… peut-être ! (être)'), ['suis', 'serai', 'étais'], 1, L('The sentence is about the future → quand je serai.', 'Câu nói về tương lai → quand je serai.')),
        mcq('w22d04-g-e2', 'grammar', 'future', L('Si Minh … assez d’argent, il ouvrira son propre café. (gagner)', 'Si Minh … assez d’argent, il ouvrira son propre café. (gagner)'), ['gagne', 'gagnera', 'a gagné'], 0, L('si + present: si Minh gagne.', 'si + hiện tại: si Minh gagne.')),
        text('w22d04-g-e3', 'grammar', 'future', L('Complete with déménager: Quand nous aurons plus d’argent, nous ___', 'Hoàn thành với déménager: Quand nous aurons plus d’argent, nous ___'), ['déménagerons'], L('quand + future in both halves: nous déménagerons.', 'quand + tương lai ở cả hai vế: nous déménagerons.'), { frame: 'Quand nous aurons plus d’argent, nous ___' }),
        order('w22d04-g-e4', 'grammar', 'future', L('Put the words in order: “If it rains, we will stay at Léa’s.”', 'Sắp xếp các từ: “Nếu trời mưa, chúng ta sẽ ở nhà Léa.”'),
          ['S’il', 'pleut', 'nous', 'resterons', 'chez', 'Léa'], L('S’il pleut, nous resterons chez Léa.', 'S’il pleut, nous resterons chez Léa.'), ['nous', 'pleut', 'chez', 'S’il', 'Léa', 'resterons'], { alts: [['nous', 'resterons', 'chez', 'Léa', 'S’il', 'pleut']] }),
        mcq('w22d04-g-e5', 'grammar', 'future', L('Choose the correct sentence:', 'Chọn câu đúng:'), ['Si j’aurai le temps, je viendrai.', 'Si j’ai le temps, je viendrai.'], 1, L('The condition stays in the present: si j’ai.', 'Vế điều kiện giữ thì hiện tại: si j’ai.')),
        text('w22d04-g-e6', 'grammar', 'future', L('Complete with se marier in the futur simple: Mes cousins ___ l’été prochain.', 'Hoàn thành với se marier ở futur simple: Mes cousins ___ l’été prochain.'), ['se marieront'], L('Reflexive future: ils se marieront.', 'Phản thân ở tương lai: ils se marieront.'), { frame: 'Mes cousins ___ l’été prochain.' }),
        mcq('w22d04-g-e7', 'grammar', 'future', L('Quand Yuki … bien français, elle cherchera un travail à Lyon. (parler)', 'Quand Yuki … bien français, elle cherchera un travail à Lyon. (parler)'), ['parle', 'a parlé', 'parlera'], 2, L('quand + future: parlera (si would take the present).', 'quand + tương lai: parlera (với si thì dùng hiện tại).')),
        text('w22d04-g-e8', 'grammar', 'future', L('Complete with déménager in the futur simple: Si je ne trouve pas de travail ici, je ___ à Paris.', 'Hoàn thành với déménager ở futur simple: Si je ne trouve pas de travail ici, je ___ à Paris.'), ['déménagerai'], L('The result is in the future: je déménagerai.', 'Kết quả ở thì tương lai: je déménagerai.'), { frame: 'Si je ne trouve pas de travail ici, je ___ à Paris.' }),
      ],
    },
    {
      id: 'w22d04-read', type: 'reading', skill: 'reading', minutes: { 45: 6, 60: 8 }, outcomes: ['o-write-future'],
      title: L('A model text: Minh in ten years', 'Bài mẫu: Minh mười năm nữa'),
      steps: [
        { id: 'w22d04-r-model', kind: 'reading', heading: L('Ma vie dans dix ans (par Minh)', 'Ma vie dans dix ans (của Minh)'), words: 84, origin: 'original',
          intro: L('Minh’s homework for Mme Dubois’s class blog — read it before writing yours.', 'Bài tập về nhà của Minh cho blog lớp cô Dubois — hãy đọc trước khi viết bài của bạn.'),
          paras: [
            'Dans dix ans, j’aurai trente ans et j’habiterai près de la mer, au Vietnam ou en France. Marseille ou Hué ? Je déciderai plus tard !',
            'J’aurai mon propre café. Le matin, je ferai des gâteaux ; le soir, je fermerai tôt pour regarder la mer. Ma sœur Hoa travaillera peut-être avec moi — elle décidera.',
            'Si je gagne assez d’argent, mes parents viendront chaque été. Et quand mes amis de Lyon visiteront le Vietnam, le café sera ouvert pour eux, jour et nuit !'],
          annotations: {
            'a-ouvert': { fr: 'ouvert / ouverte', en: 'open', vi: 'mở cửa', note: L('From ouvrir (week 16).', 'Từ ouvrir (tuần 16).') } } },
        mcq('w22d04-r-q1', 'reading', 'future', L('Where will Minh’s café be?', 'Quán cà phê của Minh sẽ ở đâu?'), ['Near the sea', 'In Lyon', 'In Paris'], 0, L('j’habiterai près de la mer — au Vietnam ou en France.', 'j’habiterai près de la mer — ở Việt Nam hoặc Pháp.'), { optionsVi: ['Gần biển', 'Ở Lyon', 'Ở Paris'] }),
        mcq('w22d04-r-q2', 'reading', 'future', L('Who will perhaps work with him?', 'Ai có thể sẽ làm việc cùng cậu ấy?'), ['Linh', 'Hugo', 'His sister Hoa'], 2, L('Ma sœur Hoa travaillera peut-être avec moi.', 'Ma sœur Hoa travaillera peut-être avec moi.'), { optionsVi: ['Linh', 'Hugo', 'Hoa, em gái cậu ấy'] }),
        mcq('w22d04-r-q3', 'reading', 'future', L('« Si je gagne assez d’argent… » — gagne is in the…', '« Si je gagne assez d’argent… » — gagne ở thì…'), ['présent', 'futur simple', 'passé composé'], 0, L('si + present; the future (viendront) carries the result.', 'si + hiện tại; thì tương lai (viendront) nằm ở vế kết quả.')),
      ],
    },
    {
      id: 'w22d04-write', type: 'production', skill: 'writing', minutes: { 45: 14, 60: 18 }, outcomes: ['o-write-future', 'o-si-present'],
      title: L('Writing: your life in ten years', 'Viết: cuộc sống của bạn mười năm nữa'),
      steps: [
        info('w22d04-w-plan', L('Plan your text', 'Lên dàn ý'), [
          { t: 'table', head: [L('Part', 'Phần'), L('Useful French', 'Tiếng Pháp hữu ích')], rows: [
            [L('Where?', 'Ở đâu?'), 'Dans dix ans, j’habiterai à… / près de…'],
            [L('Work', 'Công việc'), 'Je serai… / Je travaillerai dans une entreprise…'],
            [L('Family and friends', 'Gia đình và bạn bè'), 'Je me marierai (ou pas !) / Nous aurons…'],
            [L('One condition', 'Một điều kiện'), 'Si je…, je… / S’il…, nous…']] },
        ]),
        { id: 'w22d04-w1', kind: 'write', skill: 'writing',
          prompt: L('Write « Ma vie dans dix ans » (60–80 words): where you will live, your job, family or friends — all in the futur simple — and at least one condition with si + present.', 'Viết « Ma vie dans dix ans » (60–80 từ): bạn sẽ sống ở đâu, nghề nghiệp, gia đình hoặc bạn bè — tất cả ở futur simple — và ít nhất một điều kiện với si + hiện tại.'),
          model: 'Dans dix ans, j’aurai vingt-neuf ans. J’habiterai peut-être à Lyon, peut-être à Hanoï — mes deux villes. Je serai ingénieure en informatique et je travaillerai dans une grande entreprise. Je me marierai… ou pas ! Mais j’aurai un appartement avec une grande fenêtre et deux chats. Si mon entreprise ouvre un bureau au Vietnam, je déménagerai à Hanoï. Et quand ma grand-mère fera son phở, je serai là.',
          hints: [{ re: "(?<![a-zà-ÿœ])(je |j['’])[a-zà-ÿœ]+rai(?![a-zà-ÿœ])", label: L('A je-future.', 'Đã có thì tương lai với je.'), miss: L('Use je + futur simple: j’habiterai, je serai…', 'Dùng je + futur simple: j’habiterai, je serai…') },
            { re: "(?<![a-zà-ÿœ])(si |s['’]il)", label: L('A condition with si.', 'Đã có điều kiện với si.'), miss: L('Add a condition: si + present, result in the future.', 'Thêm một điều kiện: si + hiện tại, kết quả ở tương lai.') },
            { re: '(?<![a-zà-ÿœ])dans (deux|trois|cinq|dix|vingt) ans(?![a-zà-ÿœ])|(?<![a-zà-ÿœ])en 20[2-9][0-9](?![0-9])', label: L('A time phrase.', 'Đã có cụm từ chỉ thời gian.'), miss: L('Say when: dans dix ans, en 2037…', 'Nói rõ khi nào: dans dix ans, en 2037…') }],
          checklist: [L('After quand, both verbs in the future.', 'Sau quand, cả hai động từ ở tương lai.'), L('After si, the present — never si + futur.', 'Sau si, thì hiện tại — không bao giờ si + futur.'), L('60 to 80 words.', 'Từ 60 đến 80 từ.')] },
      ],
    },
    {
      id: 'w22d04-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 6, 60: 9 }, outcomes: ['o-quand-futur'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        mcq('w22d04-c1', 'grammar', 'future', L('Review from day 2: Demain, il … beau, dit la météo. (faire, futur simple)', 'Ôn ngày 2: Demain, il … beau, dit la météo. (faire, futur simple)'), ['fait', 'fera', 'faisait'], 1, L('faire → il fera.', 'faire → il fera.')),
        text('w22d04-c2', 'grammar', 'future', L('Complete with avoir: Dans dix ans, Minh ___ trente ans.', 'Hoàn thành với avoir: Dans dix ans, Minh ___ trente ans.'), ['aura'], L('avoir → il aura.', 'avoir → il aura.'), { frame: 'Dans dix ans, Minh ___ trente ans.' }),
        mcq('w22d04-c3', 'grammar', 'reflexives', L('Review from week 17: Dimanche prochain, nous … tard. (se lever, futur simple)', 'Ôn tuần 17: Dimanche prochain, nous … tard. (se lever, futur simple)'), ['nous levons', 'nous lèverons', 'nous sommes levés'], 1, L('Reflexive in the future: nous nous lèverons.', 'Phản thân ở tương lai: nous nous lèverons.')),
      ],
    },
  ],
};

day.provenance.created = '2026-11-30';

day.provenance.created = '2026-11-30';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-11-30', by: 'Claude (AI acting as French teacher) + automated QA', notes: "A '___ .' frame (space before the full stop) rewritten; a fer-… self-correction in an explanation cleaned. Linh's model checked against her file: 29 in ten years, IT, Hanoi grandmother — consistent." };

require('./_culture')(day);
module.exports = day;
