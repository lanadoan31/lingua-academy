// Week 23 · Day 4 — Grammar and writing: linking words (car, donc, alors, pourtant, finalement); the April-fool story. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-donc', fr: 'donc', pos: 'conjunction', ipa: 'dɔ̃k', en: 'so, therefore', vi: 'vì vậy, do đó',
    ex: { fr: 'Il pleut, donc je prends un parapluie.', en: 'It’s raining, so I’m taking an umbrella.', vi: 'Trời mưa, vì vậy tôi mang ô.' }, note: L('Result after a cause: cause, donc result.', 'Kết quả sau nguyên nhân: nguyên nhân, donc kết quả.') },
  { id: 'v-alors', fr: 'alors', pos: 'conjunction', ipa: 'a.lɔʁ', en: 'so, then (speech)', vi: 'thế là, vậy thì',
    ex: { fr: 'J’étais fatiguée, alors je suis restée chez moi.', en: 'I was tired, so I stayed home.', vi: 'Tôi mệt, thế là tôi ở nhà.' }, note: L('You have heard it since week 1: Alors… — it opens sentences in speech too.', 'Bạn đã nghe nó từ tuần 1: Alors… — nó cũng mở đầu câu trong văn nói.') },
  { id: 'v-car', fr: 'car', pos: 'conjunction', ipa: 'kaʁ', en: 'because, for (written style)', vi: 'vì, bởi vì (văn viết)',
    ex: { fr: 'Je révise, car l’examen est en juin.', en: 'I’m revising, because the exam is in June.', vi: 'Tôi ôn bài, vì kỳ thi vào tháng sáu.' }, note: L('= parce que, but more written. To answer Pourquoi ?, use parce que, never car.', '= parce que, nhưng thiên về văn viết. Trả lời Pourquoi ? dùng parce que, không bao giờ dùng car.') },
  { id: 'v-pourtant', fr: 'pourtant', pos: 'conjunction', ipa: 'puʁ.tɑ̃', en: 'yet, and yet', vi: 'vậy mà, thế nhưng',
    ex: { fr: 'Il est minuit ; pourtant, Minh regarde encore un film.', en: 'It’s midnight; and yet Minh is still watching a film.', vi: 'Đã nửa đêm; vậy mà Minh vẫn đang xem phim.' }, note: L('Stronger than mais: it says “surprising, but true”.', 'Mạnh hơn mais: nó nói “đáng ngạc nhiên, nhưng có thật”.') },
  { id: 'v-finalement', fr: 'finalement', pos: 'adverb', ipa: 'fi.nal.mɑ̃', en: 'in the end', vi: 'cuối cùng thì, rốt cuộc',
    ex: { fr: 'Finalement, j’ai ri aussi.', en: 'In the end, I laughed too.', vi: 'Cuối cùng thì tôi cũng cười.' }, note: L('From final; cousin of enfin (week 13).', 'Từ final; họ hàng với enfin (tuần 13).') },
  { id: 'v-raison', fr: 'raison', pos: 'noun', gender: 'f', article: 'la', plural: 'raisons', ipa: 'ʁɛ.zɔ̃', en: 'reason', vi: 'lý do',
    ex: { fr: 'Quelle est la raison de ton retard ?', en: 'What is the reason for your lateness?', vi: 'Lý do cậu đến muộn là gì?' }, note: L('Also avoir raison = to be right: Tu as raison !', 'Còn có avoir raison = nói đúng: Tu as raison !') },
  { id: 'v-expliquer', fr: 'expliquer', pos: 'verb', ipa: 'ɛks.pli.ke', en: 'to explain', vi: 'giải thích',
    ex: { fr: 'Bastien m’a expliqué la tradition.', en: 'Bastien explained the tradition to me.', vi: 'Bastien đã giải thích truyền thống đó cho tôi.' }, note: L('expliquer quelque chose à quelqu’un.', 'expliquer quelque chose à quelqu’un (giải thích điều gì cho ai).') },
  { id: 'v-coller', fr: 'coller', pos: 'verb', ipa: 'kɔ.le', en: 'to stick, to glue', vi: 'dán',
    ex: { fr: 'Le 1er avril, les enfants collent des poissons dans le dos des gens.', en: 'On 1 April, children stick fish on people’s backs.', vi: 'Ngày 1 tháng tư, trẻ em dán cá lên lưng người khác.' }, note: null },
];

const day = {
  ...meta(23, 4, 'a2', L('Therefore, and yet: linking a story', 'Vì vậy, vậy mà: nối một câu chuyện')),
  prerequisites: ['fr-a2-w23-d03'],
  outcomes: [
    { id: 'o-connectors', ...L('Link cause and result: parce que / car for the cause, donc / alors for the result, pourtant for surprise.', 'Nối nguyên nhân và kết quả: parce que / car cho nguyên nhân, donc / alors cho kết quả, pourtant cho sự ngạc nhiên.') },
    { id: 'o-sequence-story', ...L('Tell a story in order: d’abord, ensuite, puis, enfin — and finalement for the end.', 'Kể chuyện theo trình tự: d’abord, ensuite, puis, enfin — và finalement cho đoạn kết.') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w23d04-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 6, 60: 8 }, outcomes: ['o-connectors'],
      title: L('New words: the glue of French', 'Từ mới: chất keo của tiếng Pháp'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w23d04-v-match', 'vocabulary', 'connectors', L('Match each word with its meaning.', 'Nối mỗi từ với nghĩa của nó.'),
          [['donc', L('so, therefore', 'vì vậy')], ['car', L('because (written)', 'vì (văn viết)')], ['pourtant', L('and yet', 'vậy mà')],
           ['finalement', L('in the end', 'cuối cùng thì')], ['la raison', L('the reason', 'lý do')], ['expliquer', L('to explain', 'giải thích')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w23d04-v-e1', 'vocabulary', 'connectors', L('Tu as … : la réponse est « qui » ! (you are right)', 'Tu as … : đáp án là « qui »! (bạn nói đúng)'), ['raison', 'réponse', 'question'], 0, L('avoir raison = to be right.', 'avoir raison = nói đúng.')),
      ],
    },
    {
      id: 'w23d04-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 13, 60: 17 }, outcomes: ['o-connectors', 'o-sequence-story'],
      title: L('Grammar: cause, result, surprise', 'Ngữ pháp: nguyên nhân, kết quả, ngạc nhiên'),
      grammarTopic: { id: 'g-connectors', level: 'a2', title: L('Linking words: parce que / car, donc / alors, pourtant; sequencing', 'Từ nối: parce que / car, donc / alors, pourtant; trình tự') },
      steps: [
        info('w23d04-g-i1', L('Four directions', 'Bốn hướng đi'), [
          { t: 'objective', text: L('By the end of this lesson your sentences hold hands: cause, result, contrast, and a story in order.', 'Cuối bài, các câu của bạn nắm tay nhau: nguyên nhân, kết quả, tương phản, và một câu chuyện theo trình tự.') },
          { t: 'table', head: [L('Job', 'Nhiệm vụ'), L('Words', 'Từ'), L('Example', 'Ví dụ')], rows: [
            [L('the cause', 'nguyên nhân'), 'parce que · car', 'Je révise parce que l’examen arrive. / Je révise, car l’examen arrive.'],
            [L('the result', 'kết quả'), 'donc · alors', 'L’examen arrive, donc je révise. / …, alors je révise.'],
            [L('the surprise', 'sự ngạc nhiên'), 'pourtant', 'Il a révisé une heure ; pourtant, c’était un jour férié.'],
            [L('the order', 'trình tự'), 'd’abord · ensuite · puis · enfin / finalement', 'D’abord le café, ensuite le travail, enfin le repos.']] },
          { t: 'p', text: L('parce que and car give the same information; car is more at home in writing, and only parce que can answer Pourquoi ? on its own. donc and alors both give the result; alors is the one you hear in speech.', 'parce que và car cho cùng một thông tin; car hợp với văn viết hơn, và chỉ parce que có thể một mình trả lời Pourquoi ?. donc và alors đều chỉ kết quả; alors là từ bạn nghe trong văn nói.') },
          { t: 'mistakes', rows: [
            ['Pourquoi tu ris ? — Car c’est drôle !', 'Pourquoi tu ris ? — Parce que c’est drôle !', L('An answer to pourquoi starts with parce que.', 'Câu trả lời cho pourquoi bắt đầu bằng parce que.')],
            ['Il pleut, parce que je prends un parapluie.', 'Il pleut, donc je prends un parapluie.', L('The umbrella is the result → donc.', 'Cái ô là kết quả → donc.')],
            ['D’abord… d’abord… d’abord…', 'D’abord… ensuite… enfin…', L('Change the signpost at each step.', 'Đổi từ chỉ dẫn ở mỗi bước.')]] },
        ]),
        mcq('w23d04-g-e1', 'grammar', 'connectors', L('L’examen est en juin, … nous révisons déjà.', 'L’examen est en juin, … nous révisons déjà.'), ['parce que', 'donc', 'car'], 1, L('The revision is the result → donc.', 'Việc ôn bài là kết quả → donc.')),
        mcq('w23d04-g-e2', 'grammar', 'connectors', L('Je reste chez moi … je suis malade.', 'Je reste chez moi … je suis malade.'), ['parce que', 'donc', 'pourtant'], 0, L('Being ill is the cause → parce que.', 'Bị ốm là nguyên nhân → parce que.')),
        mcq('w23d04-g-e3', 'grammar', 'connectors', L('Il a quatre-vingt-dix ans ; …, il fait du vélo tous les jours.', 'Il a quatre-vingt-dix ans ; …, il fait du vélo tous les jours.'), ['car', 'donc', 'pourtant'], 2, L('Surprising but true → pourtant.', 'Đáng ngạc nhiên nhưng có thật → pourtant.')),
        text('w23d04-g-e4', 'grammar', 'connectors', L('Complete with the right linking word: Pourquoi tu restes ? — ___ j’aime cet endroit !', 'Hoàn thành bằng từ nối phù hợp: Pourquoi tu restes ? — ___ j’aime cet endroit !'), ['Parce que', 'parce que'], L('Answering pourquoi → parce que (never car).', 'Trả lời pourquoi → parce que (không bao giờ dùng car).'), { frame: '— ___ j’aime cet endroit !' }),
        order('w23d04-g-e5', 'grammar', 'connectors', L('Put the story in order: “First I read the clue, then I looked for the answer, finally I answered.”', 'Sắp xếp câu chuyện: “Trước tiên tôi đọc gợi ý, sau đó tôi tìm câu trả lời, cuối cùng tôi trả lời.”'),
          ['D’abord', 'j’ai lu l’indice,', 'ensuite', 'j’ai cherché la réponse,', 'enfin', 'j’ai répondu'], L('d’abord → ensuite → enfin.', 'd’abord → ensuite → enfin.'), ['ensuite', 'j’ai répondu', 'D’abord', 'enfin', 'j’ai cherché la réponse,', 'j’ai lu l’indice,']),
        mcq('w23d04-g-e6', 'grammar', 'connectors', L('More written than parce que:', 'Thiên về văn viết hơn parce que:'), ['alors', 'car', 'donc'], 1, L('car = because, in writing.', 'car = vì, trong văn viết.')),
        text('w23d04-g-e7', 'grammar', 'connectors', L('Complete with finalement: Tout le monde riait ; ___, j’ai ri aussi.', 'Hoàn thành với finalement: Tout le monde riait ; ___, j’ai ri aussi.'), ['finalement'], L('finalement = in the end.', 'finalement = cuối cùng thì.'), { frame: 'Tout le monde riait ; ___, j’ai ri aussi.' }),
      ],
    },
    {
      id: 'w23d04-read', type: 'reading', skill: 'reading', minutes: { 45: 7, 60: 9 }, outcomes: ['o-sequence-story'],
      title: L('A model story: the paper fish', 'Bài mẫu: chú cá giấy'),
      steps: [
        { id: 'w23d04-r-model', kind: 'reading', heading: L('Mon premier poisson d’avril (par Linh)', 'Mon premier poisson d’avril (của Linh)'), words: 127, origin: 'original',
          intro: L('Linh’s story for the class blog — Thursday 1 April at the café. Watch the linking words do their work.', 'Câu chuyện của Linh cho blog của lớp — thứ năm, ngày 1 tháng tư ở quán cà phê. Hãy quan sát các từ nối làm việc.'),
          paras: [
            'Jeudi 1er avril, je suis arrivée au café pour mon échange avec Bastien. D’abord, tout était normal. Ensuite, Bastien m’a dit, très sérieux : « Mme Dubois a téléphoné. L’examen de juin est… demain matin ! »',
            'Alors j’ai sorti mes cahiers, car je voulais réviser tout de suite. Pourtant, quelque chose était bizarre : Karim riait dans son coin. Puis Bastien a crié : « Poisson d’avril ! »',
            'Il m’a expliqué la tradition : le 1er avril, en France, on fait des blagues, et les enfants collent des poissons {{en papier|a-papier}} dans le dos des gens. C’est donc pour cette raison que Minh avait un poisson sur le dos aujourd’hui !',
            'Finalement, j’ai ri aussi — mais j’ai révisé une heure, parce qu’on ne sait jamais.'],
          annotations: {
            'a-papier': { fr: 'en papier', en: 'made of paper', vi: 'bằng giấy', note: null },
            'a-poisson-avril': { fr: 'Poisson d’avril !', en: 'April fool!', vi: 'Cá tháng Tư! (lời hô khi đùa ngày 1/4)', note: L('France’s 1 April tradition: jokes, and paper fish stuck on backs.', 'Truyền thống ngày 1 tháng tư ở Pháp: những trò đùa, và cá giấy dán sau lưng.') } } },
        mcq('w23d04-r-q1', 'reading', 'connectors', L('What was Bastien’s joke?', 'Trò đùa của Bastien là gì?'), ['The exam is tomorrow morning', 'The café is closed', 'Mme Dubois is leaving'], 0, L('« L’examen de juin est… demain matin ! »', '« L’examen de juin est… demain matin ! »'), { optionsVi: ['Kỳ thi là sáng mai', 'Quán cà phê đóng cửa', 'Cô Dubois sắp chuyển đi'] }),
        mcq('w23d04-r-q2', 'reading', 'connectors', L('« Alors j’ai sorti mes cahiers » — alors introduces…', '« Alors j’ai sorti mes cahiers » — alors dẫn vào…'), ['the cause', 'the result', 'a surprise'], 1, L('The joke is the cause; taking out the notebooks is the result.', 'Trò đùa là nguyên nhân; lấy vở ra là kết quả.'), { optionsVi: ['nguyên nhân', 'kết quả', 'sự ngạc nhiên'] }),
        mcq('w23d04-r-q3', 'reading', 'connectors', L('« Pourtant, quelque chose était bizarre » — what was it?', '« Pourtant, quelque chose était bizarre » — đó là gì?'), ['Karim was laughing in his corner', 'The café was empty', 'Minh had a fish'], 0, L('Karim riait dans son coin.', 'Karim riait dans son coin.'), { optionsVi: ['Karim đang cười trong góc', 'Quán cà phê vắng', 'Minh có một con cá'] }),
        mcq('w23d04-r-q4', 'reading', 'connectors', L('Why did Linh still revise for an hour?', 'Vì sao Linh vẫn ôn bài một tiếng?'), ['The exam was real', 'Because you never know', 'Bastien asked her to'], 1, L('parce qu’on ne sait jamais — just in case!', 'parce qu’on ne sait jamais — đề phòng thôi!'), { optionsVi: ['Kỳ thi là thật', 'Vì biết đâu đấy', 'Bastien nhờ cô ấy'] }),
      ],
    },
    {
      id: 'w23d04-write', type: 'production', skill: 'writing', minutes: { 45: 13, 60: 17 }, outcomes: ['o-connectors', 'o-sequence-story'],
      title: L('Writing: your linked story', 'Viết: câu chuyện có từ nối của bạn'),
      steps: [
        info('w23d04-w-plan', L('Plan your story', 'Lên dàn ý'), [
          { t: 'table', head: [L('Step', 'Bước'), L('Useful French', 'Tiếng Pháp hữu ích')], rows: [
            [L('The setting', 'Bối cảnh'), 'D’abord, tout était normal…'],
            [L('The event', 'Sự việc'), 'Ensuite… / Puis…'],
            [L('Cause and result', 'Nguyên nhân và kết quả'), '…parce que / car… · …donc / alors…'],
            [L('The end', 'Kết thúc'), 'Finalement, … / Enfin, …']] },
        ]),
        { id: 'w23d04-w1', kind: 'write', skill: 'writing',
          prompt: L('Tell a small true (or almost true) story (60–80 words): a joke, a surprise or a misunderstanding. Use d’abord / ensuite, one cause (parce que or car), one result (donc or alors), and close with finalement.', 'Kể một câu chuyện nhỏ có thật (hoặc gần như thật) (60–80 từ): một trò đùa, một bất ngờ hoặc một sự hiểu lầm. Dùng d’abord / ensuite, một nguyên nhân (parce que hoặc car), một kết quả (donc hoặc alors), và kết bằng finalement.'),
          model: 'D’abord, samedi matin, j’ai trouvé un message : « Rendez-vous important à 8 h ». Je suis partie très vite au bureau, car je ne voulais pas être en retard. Ensuite, devant la porte, j’ai vu le problème : le bureau était fermé, parce que c’était samedi ! Le message était vieux d’une semaine. Alors je suis rentrée à pied, lentement. Finalement, j’ai aimé marcher — pourtant, je préfère dormir le samedi.',
          hints: [{ re: "(?<![a-zà-ÿœ])d['’]abord(?![a-zà-ÿœ])", label: L('A d’abord.', 'Đã có d’abord.'), miss: L('Start the story: d’abord…', 'Mở đầu câu chuyện: d’abord…') },
            { re: "(?<![a-zà-ÿœ])(parce qu['’e]|car )", label: L('A cause.', 'Đã có nguyên nhân.'), miss: L('Give a cause: parce que… or car…', 'Nêu nguyên nhân: parce que… hoặc car…') },
            { re: '(?<![a-zà-ÿœ])(donc|alors)(?![a-zà-ÿœ])', label: L('A result.', 'Đã có kết quả.'), miss: L('Give the result: donc… or alors…', 'Nêu kết quả: donc… hoặc alors…') },
            { re: '(?<![a-zà-ÿœ])finalement(?![a-zà-ÿœ])', label: L('A finalement.', 'Đã có finalement.'), miss: L('Close the story: finalement…', 'Kết thúc câu chuyện: finalement…') }],
          checklist: [L('Past story: passé composé for events, imparfait for the scene (week 16).', 'Chuyện quá khứ: passé composé cho sự việc, imparfait cho bối cảnh (tuần 16).'), L('parce que / car = cause; donc / alors = result.', 'parce que / car = nguyên nhân; donc / alors = kết quả.'), L('60 to 80 words.', 'Từ 60 đến 80 từ.')] },
      ],
    },
    {
      id: 'w23d04-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 6, 60: 9 }, outcomes: ['o-connectors'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        mcq('w23d04-c1', 'grammar', 'connectors', L('Minh avait un poisson sur le dos ; …, il ne savait rien !', 'Minh có một con cá sau lưng; …, cậu ấy không hề biết gì!'), ['pourtant', 'car', 'parce que'], 0, L('Surprising but true → pourtant.', 'Đáng ngạc nhiên nhưng có thật → pourtant.')),
        text('w23d04-c2', 'grammar', 'relatives', L('Review from day 3: Le 1er avril est un jour ___ il ne faut pas écouter ses amis !', 'Ôn ngày 3: Le 1er avril est un jour ___ il ne faut pas écouter ses amis !'), ['où'], L('After le jour → où.', 'Sau le jour → où.'), { frame: 'Le 1er avril est un jour ___ il ne faut pas écouter ses amis !' }),
        mcq('w23d04-c3', 'grammar', 'connectors', L('Je n’ai pas répondu … je ne connaissais pas la réponse.', 'Je n’ai pas répondu … je ne connaissais pas la réponse.'), ['donc', 'parce que', 'pourtant'], 1, L('Not knowing is the cause → parce que.', 'Không biết là nguyên nhân → parce que.')),
      ],
    },
  ],
};

day.provenance.created = '2026-11-30';

day.provenance.created = '2026-11-30';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-11-30', by: 'Claude (AI acting as French teacher) + automated QA', notes: "Timeline fix: the paper fish on Minh's back dated lundi — before 1 April; now aujourd'hui (Thursday 1 April, Linh's established exchange day). j'ai couru and Réunion (both previously flagged as untaught) caught again in the model and replaced; réfléchir (glossed only) removed from an order exercise; croire, promenade, se presser, tranquillement (untaught) replaced; space-before-comma typography fixed." };

require('./_culture')(day);
module.exports = day;
