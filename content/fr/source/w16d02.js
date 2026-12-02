// Week 16 · Day 2 — Listening: la Chandeleur crêpe evening; hearing passé composé vs imparfait. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-crepe', fr: 'crêpe', pos: 'noun', gender: 'f', article: 'la', plural: 'crêpes', ipa: 'kʁɛp', en: 'crêpe, thin pancake', vi: 'bánh crêpe',
    ex: { fr: 'Le 2 février, on mange des crêpes.', en: 'On 2 February people eat crêpes.', vi: 'Ngày 2 tháng hai, người ta ăn bánh crêpe.' }, note: L('You read a crêpe recipe in week 8.', 'Bạn đã đọc công thức bánh crêpe ở tuần 8.') },
  { id: 'v-poele', fr: 'poêle', pos: 'noun', gender: 'f', article: 'la', plural: 'poêles', ipa: 'pwal', en: 'frying pan', vi: 'cái chảo',
    ex: { fr: 'La crêpe est tombée à côté de la poêle !', en: 'The crêpe fell beside the pan!', vi: 'Cái bánh crêpe rơi ra cạnh chảo!' }, note: L('Pronounced [pwal], not [po.ɛl].', 'Đọc là [pwal], không phải [po.ɛl].') },
  { id: 'v-tradition', fr: 'tradition', pos: 'noun', gender: 'f', article: 'la', plural: 'traditions', ipa: 'tʁa.di.sjɔ̃', en: 'tradition', vi: 'truyền thống, phong tục',
    ex: { fr: 'C’est une vieille tradition française.', en: 'It’s an old French tradition.', vi: 'Đó là một phong tục lâu đời của Pháp.' }, note: null },
  { id: 'v-piece', fr: 'pièce', pos: 'noun', gender: 'f', article: 'la', plural: 'pièces', ipa: 'pjɛs', en: 'coin', vi: 'đồng xu',
    ex: { fr: 'Une pièce de deux euros.', en: 'A two-euro coin.', vi: 'Một đồng xu hai euro.' }, note: L('Also a room (une pièce) — here it is money.', 'Cũng có nghĩa là một căn phòng (une pièce) — ở đây là tiền xu.') },
  { id: 'v-attendre', fr: 'attendre', pos: 'verb', ipa: 'a.tɑ̃dʁ', en: 'to wait (for)', vi: 'chờ, đợi',
    ex: { fr: 'J’attendais le bus quand il a commencé à pleuvoir.', en: 'I was waiting for the bus when it started to rain.', vi: 'Tôi đang chờ xe buýt thì trời bắt đầu mưa.' }, note: L('No preposition: attendre le bus. Past participle attendu (week 13).', 'Không có giới từ: attendre le bus. Quá khứ phân từ attendu (tuần 13).') },
  { id: 'v-laisser', fr: 'laisser', pos: 'verb', ipa: 'lɛ.se', en: 'to leave (something somewhere)', vi: 'để lại, bỏ quên',
    ex: { fr: 'Le client a laissé son portefeuille sur la table.', en: 'The customer left his wallet on the table.', vi: 'Vị khách để quên ví trên bàn.' }, note: L('laisser un pourboire = to leave a tip (week 13).', 'laisser un pourboire = để lại tiền boa (tuần 13).') },
  { id: 'v-peur', fr: 'peur', pos: 'noun', gender: 'f', article: 'la', plural: 'peurs', ipa: 'pœʁ', en: 'fear', vi: 'nỗi sợ',
    ex: { fr: 'J’ai eu peur : il y avait un bruit bizarre.', en: 'I got scared: there was a strange noise.', vi: 'Tôi hoảng sợ: có một tiếng động lạ.' }, note: L('avoir peur = to be afraid, like avoir faim, avoir froid.', 'avoir peur = sợ, giống avoir faim, avoir froid.') },
  { id: 'v-chance-nom', fr: 'chance', pos: 'noun', gender: 'f', article: 'la', plural: 'chances', ipa: 'ʃɑ̃s', en: 'luck', vi: 'may mắn',
    ex: { fr: 'Tu as de la chance !', en: 'You’re lucky!', vi: 'Bạn may mắn thật!' }, note: L('avoir de la chance = to be lucky. You know Quelle chance ! (week 13).', 'avoir de la chance = gặp may. Bạn đã biết Quelle chance ! (tuần 13).') },
  { id: 'v-client', fr: 'client / cliente', pos: 'noun', gender: 'm', article: 'le', plural: 'clients', ipa: 'kli.jɑ̃', en: 'customer, client', vi: 'khách hàng',
    ex: { fr: 'Il y avait beaucoup de clients au café.', en: 'There were a lot of customers at the café.', vi: 'Có rất nhiều khách ở quán cà phê.' }, note: L('A woman: une cliente [kli.jɑ̃t].', 'Phụ nữ: une cliente [kli.jɑ̃t].') },
];

const day = {
  ...meta(16, 2, 'a2', L('The crêpe evening: hearing a story', 'Buổi tối bánh crêpe: nghe một câu chuyện')),
  prerequisites: ['fr-a2-w16-d01'],
  outcomes: [
    { id: 'o-hear-pc-imp', ...L('Hear whether a sentence is background (imparfait) or an event (passé composé).', 'Nghe và nhận ra một câu là bối cảnh (imparfait) hay sự việc (passé composé).') },
    { id: 'o-follow-anecdote', ...L('Follow a short spoken anecdote: la Chandeleur, a story at the café.', 'Hiểu một giai thoại ngắn khi nghe: lễ Chandeleur, một câu chuyện ở quán cà phê.') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w16d02-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 5, 60: 7 }, outcomes: ['o-follow-anecdote'],
      title: L('New words: crêpes and customers', 'Từ mới: bánh crêpe và khách hàng'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w16d02-v-match', 'vocabulary', 'traditions', L('Match each word with its meaning.', 'Nối mỗi từ với nghĩa của nó.'),
          [['la poêle', L('the frying pan', 'cái chảo')], ['la pièce', L('the coin', 'đồng xu')], ['attendre', L('to wait', 'chờ, đợi')],
           ['laisser', L('to leave (something)', 'để lại, bỏ quên')], ['la chance', L('luck', 'may mắn')], ['le client', L('the customer', 'khách hàng')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w16d02-v-e1', 'vocabulary', 'traditions', L('“I got scared” is…', '“Tôi đã hoảng sợ” là…'), ['J’ai eu peur.', 'J’ai de la chance.', 'J’ai attendu.'], 0, L('avoir peur — in the passé composé: j’ai eu peur.', 'avoir peur — ở passé composé: j’ai eu peur.')),
      ],
    },
    {
      id: 'w16d02-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 7, 60: 9 }, outcomes: ['o-hear-pc-imp'],
      title: L('Grammar: how to hear the tense', 'Ngữ pháp: nghe ra thì nào'),
      grammarTopic: { id: 'g-pc-imp-hearing', level: 'a2', title: L('Hearing passé composé vs imparfait in a story', 'Nghe ra passé composé và imparfait trong một câu chuyện') },
      steps: [
        info('w16d02-g-i1', L('Three clues for your ears', 'Ba manh mối cho đôi tai'), [
          { t: 'p', text: L('Clue 1 — a little word before the verb: j’ai, tu as, il a, il est… means the passé composé. Je parlais has no auxiliary: imparfait.', 'Manh mối 1 — một từ nhỏ trước động từ: j’ai, tu as, il a, il est… nghĩa là passé composé. Je parlais không có trợ động từ: imparfait.') },
          { t: 'p', text: L('Clue 2 — être and avoir themselves: il était, il y avait, c’était (description) sound very different from il a été, il a eu, il y a eu (event). J’avais peur = I was scared (background); j’ai eu peur = I got a fright (event).', 'Manh mối 2 — chính être và avoir: il était, il y avait, c’était (miêu tả) nghe rất khác il a été, il a eu, il y a eu (sự việc). J’avais peur = tôi đang sợ (bối cảnh); j’ai eu peur = tôi hoảng sợ (sự việc).') },
          { t: 'tip', text: L('Clue 3 — the signal words of day 1: soudain, tout à coup, ensuite → an event is coming; pendant que, tous les jours → background.', 'Manh mối 3 — các từ tín hiệu của ngày 1: soudain, tout à coup, ensuite → sắp có một sự việc; pendant que, tous les jours → bối cảnh.') },
        ]),
        mcq('w16d02-g-e1', 'grammar', 'pc-imparfait', L('Which sentence is an event, not background?', 'Câu nào là sự việc, không phải bối cảnh?'), ['Il y avait du monde.', 'Il y a eu un problème.', 'C’était un lundi.'], 1, L('il y a eu = something happened.', 'il y a eu = đã xảy ra một việc.')),
        mcq('w16d02-g-e2', 'grammar', 'pc-imparfait', L('“J’… peur” — I was scared the whole time (background):', '“J’… peur” — tôi sợ suốt lúc đó (bối cảnh):'), ['ai eu', 'avais', 'ai'], 1, L('Background state: j’avais peur.', 'Trạng thái nền: j’avais peur.')),
        mcq('w16d02-g-e3', 'grammar', 'pc-imparfait', L('Which do you hear in a passé composé sentence?', 'Bạn nghe thấy gì trong một câu passé composé?'), ['An -ais / -ait ending with no auxiliary', 'ai / as / a / est before the verb', 'Always the word hier'], 1, L('The auxiliary avoir or être is the clearest clue.', 'Trợ động từ avoir hoặc être là manh mối rõ nhất.'), { optionsVi: ['Đuôi -ais / -ait, không có trợ động từ', 'ai / as / a / est trước động từ', 'Luôn có từ hier'] }),
      ],
    },
    {
      id: 'w16d02-listen', type: 'listening', skill: 'listening', minutes: { 45: 15, 60: 20 }, outcomes: ['o-follow-anecdote', 'o-hear-pc-imp'],
      title: L('Listening: la Chandeleur and the wallet', 'Nghe: lễ Chandeleur và chiếc ví'),
      steps: [
        { id: 'w16d02-l-d1', kind: 'dialogue', heading: L('La soirée crêpes', 'La soirée crêpes'), context: L('Tuesday 2 February, 7 p.m. The crêpe evening at the language school, announced in January.', 'Thứ ba, ngày 2 tháng hai, 19 giờ. Buổi tối bánh crêpe ở trường ngoại ngữ, đã thông báo từ tháng một.'), lines: [
          { sp: 'Mme Dubois', fr: 'Bonsoir et bienvenue à notre soirée crêpes ! Le 2 février, c’est la Chandeleur : en France, on mange des crêpes ce jour-là.', en: 'Good evening and welcome to our crêpe evening! The second of February is la Chandeleur: in France people eat crêpes on that day.', vi: 'Chào buổi tối và chào mừng đến buổi tối bánh crêpe! Ngày 2 tháng hai là lễ Chandeleur: ở Pháp, người ta ăn bánh crêpe vào ngày đó.' },
          { sp: 'Minh', fr: 'Pourquoi des crêpes ?', en: 'Why crêpes?', vi: 'Tại sao lại là bánh crêpe ạ?' },
          { sp: 'Mme Dubois', fr: 'C’est une vieille tradition ! Et il y a un jeu : on fait sauter la crêpe dans la poêle, avec une pièce dans l’autre main. La crêpe retombe bien dans la poêle ? Alors, on a de la chance toute l’année !', en: 'It’s an old tradition! And there’s a game: you toss the crêpe in the pan with a coin in your other hand. The crêpe lands back nicely in the pan? Then you’ll be lucky all year!', vi: 'Đó là một phong tục lâu đời! Và có một trò chơi: tung bánh crêpe trên chảo, tay kia cầm một đồng xu. Bánh rơi gọn lại vào chảo? Vậy là cả năm may mắn!' },
          { sp: 'Sofia', fr: 'Je peux essayer ?', en: 'Can I try?', vi: 'Em thử được không ạ?' },
          { sp: 'Mme Dubois', fr: 'Bien sûr ! Attention, c’est chaud !', en: 'Of course! Careful, it’s hot!', vi: 'Tất nhiên rồi! Cẩn thận, nóng đấy!' },
          { sp: 'Sofia', fr: 'Oh non ! Elle est tombée à côté de la poêle !', en: 'Oh no! It fell beside the pan!', vi: 'Ôi không! Nó rơi ra cạnh chảo rồi!' },
          { sp: 'Anna', fr: 'Ha ha ! Essaie encore !', en: 'Ha ha! Try again!', vi: 'Ha ha! Thử lại đi!' },
          { sp: 'Sofia', fr: 'Et voilà, la deuxième est bonne ! Bon, je pars : ce soir, je travaille à l’hôpital à 21 h.', en: 'There we go, the second one is good! Right, I’m off: tonight I work at the hospital at 9 p.m.', vi: 'Đây rồi, cái thứ hai được rồi! Thôi, em đi đây: tối nay em làm ở bệnh viện lúc 21 giờ.' },
          { sp: 'Mme Dubois', fr: 'Bon courage, Sofia ! Et bonne soirée à tous !', en: 'Good luck, Sofia! And a good evening to everyone!', vi: 'Cố lên nhé, Sofia! Và chúc cả lớp buổi tối vui vẻ!' }],
          glossary: [['la Chandeleur', L('Candlemas (2 February, the crêpe day)', 'lễ Chandeleur (2 tháng hai, ngày ăn bánh crêpe)')], ['faire sauter la crêpe', L('to toss (flip) the crêpe', 'tung (lật) bánh crêpe')], ['retomber', L('to land, to fall back', 'rơi trở lại')], ['Bon courage !', L('Good luck! Keep it up!', 'Cố lên nhé!')]] },
        mcq('w16d02-l-q1', 'listening', 'traditions', L('What do people in France do at la Chandeleur?', 'Vào lễ Chandeleur, người Pháp làm gì?'), ['They give presents', 'They eat crêpes', 'They watch football'], 1, L('Le 2 février… on mange des crêpes ce jour-là.', 'Le 2 février… on mange des crêpes ce jour-là.'), { optionsVi: ['Họ tặng quà', 'Họ ăn bánh crêpe', 'Họ xem bóng đá'] }),
        mcq('w16d02-l-q2', 'listening', 'traditions', L('In the game, what do you hold in your other hand?', 'Trong trò chơi, tay kia bạn cầm gì?'), ['A coin', 'A spoon', 'A phone'], 0, L('avec une pièce dans l’autre main.', 'avec une pièce dans l’autre main.'), { optionsVi: ['Một đồng xu', 'Một cái thìa', 'Một chiếc điện thoại'] }),
        mcq('w16d02-l-q3', 'listening', 'pc-imparfait', L('What happened to Sofia’s first crêpe?', 'Cái bánh crêpe đầu tiên của Sofia bị làm sao?'), ['It was perfect', 'It burned', 'It fell beside the pan'], 2, L('Elle est tombée à côté de la poêle !', 'Elle est tombée à côté de la poêle !'), { optionsVi: ['Nó hoàn hảo', 'Nó bị cháy', 'Nó rơi ra cạnh chảo'] }),
        mcq('w16d02-l-q4', 'listening', 'time', L('Why does Sofia leave?', 'Vì sao Sofia về sớm?'), ['She is tired', 'She works at the hospital at 9 p.m.', 'She doesn’t like crêpes'], 1, L('ce soir, je travaille à l’hôpital à 21 h.', 'ce soir, je travaille à l’hôpital à 21 h.'), { optionsVi: ['Cô ấy mệt', 'Cô ấy làm ở bệnh viện lúc 21 giờ', 'Cô ấy không thích bánh crêpe'] }),
        { id: 'w16d02-l-d2', kind: 'dialogue', heading: L('L’histoire du portefeuille', 'L’histoire du portefeuille'), context: L('Thursday 4 February, 6 p.m. Linh and Bastien’s language exchange, at the café where Karim works.', 'Thứ năm, ngày 4 tháng hai, 18 giờ. Buổi trao đổi ngôn ngữ của Linh và Bastien, ở quán cà phê nơi Karim làm việc.'), lines: [
          { sp: 'Bastien', fr: 'Karim ! Raconte ton histoire de portefeuille à Linh !', en: 'Karim! Tell Linh your wallet story!', vi: 'Karim! Kể cho Linh nghe chuyện cái ví đi!' },
          { sp: 'Karim', fr: 'Ah oui ! Hier matin, il y avait beaucoup de clients. Un client a bu son café, il a payé et il est parti très vite.', en: 'Oh yes! Yesterday morning there were a lot of customers. One customer drank his coffee, paid and left very quickly.', vi: 'À đúng rồi! Sáng hôm qua, quán rất đông khách. Một vị khách uống cà phê, trả tiền rồi đi rất nhanh.' },
          { sp: 'Karim', fr: 'Dix minutes après, j’ai trouvé un portefeuille sur sa table. Il a laissé son portefeuille !', en: 'Ten minutes later I found a wallet on his table. He’d left his wallet behind!', vi: 'Mười phút sau, tôi thấy một chiếc ví trên bàn của anh ấy. Anh ấy để quên ví!' },
          { sp: 'Linh', fr: 'Qu’est-ce que tu as fait ?', en: 'What did you do?', vi: 'Thế anh đã làm gì?' },
          { sp: 'Karim', fr: 'J’ai attendu. À midi, le client est revenu. Il était tout rouge !', en: 'I waited. At midday the customer came back. He was bright red!', vi: 'Tôi chờ. Đến trưa, vị khách quay lại. Mặt anh ấy đỏ bừng!' },
          { sp: 'Bastien', fr: 'Et alors ?', en: 'And then?', vi: 'Rồi sao nữa?' },
          { sp: 'Karim', fr: 'Heureusement, le portefeuille était toujours là ! Le client était très content, et il a laissé un bon pourboire.', en: 'Fortunately the wallet was still there! The customer was very happy, and he left a good tip.', vi: 'May mà chiếc ví vẫn còn đó! Vị khách rất mừng, và anh ấy để lại một khoản tiền boa hậu hĩnh.' },
          { sp: 'Linh', fr: 'Quelle histoire !', en: 'What a story!', vi: 'Chuyện hay thật!' }],
          glossary: [['tout rouge', L('bright red (in the face)', 'đỏ bừng (mặt)')], ['un pourboire', L('a tip', 'tiền boa')], ['Et alors ?', L('And then? So what happened?', 'Rồi sao nữa?')]] },
        mcq('w16d02-l-q5', 'listening', 'pc-imparfait', L('How was the café yesterday morning?', 'Sáng hôm qua quán cà phê thế nào?'), ['Very busy', 'Empty', 'Closed'], 0, L('il y avait beaucoup de clients (background: imparfait).', 'il y avait beaucoup de clients (bối cảnh: imparfait).'), { optionsVi: ['Rất đông khách', 'Vắng', 'Đóng cửa'] }),
        mcq('w16d02-l-q6', 'listening', 'narration', L('What did the customer leave on the table?', 'Vị khách để quên gì trên bàn?'), ['His phone', 'His keys', 'His wallet'], 2, L('Il a laissé son portefeuille !', 'Il a laissé son portefeuille !'), { optionsVi: ['Điện thoại', 'Chìa khóa', 'Chiếc ví'] }),
        mcq('w16d02-l-q7', 'listening', 'narration', L('What did Karim do with the wallet?', 'Karim đã làm gì với chiếc ví?'), ['He waited for the customer', 'He took it to the police', 'He phoned the customer'], 0, L('J’ai attendu. À midi, le client est revenu.', 'J’ai attendu. À midi, le client est revenu.'), { optionsVi: ['Anh ấy chờ vị khách', 'Anh ấy mang đến đồn cảnh sát', 'Anh ấy gọi điện cho vị khách'] }),
        mcq('w16d02-l-q8', 'listening', 'pc-imparfait', L('“Il était tout rouge” tells us…', '“Il était tout rouge” cho ta biết…'), ['how the customer looked (background)', 'what the customer did (event)'], 0, L('était: a description in the imparfait.', 'était: miêu tả ở imparfait.'), { optionsVi: ['vị khách trông thế nào (bối cảnh)', 'vị khách đã làm gì (sự việc)'] }),
      ],
    },
    {
      id: 'w16d02-pron', type: 'pronunciation', skill: 'pronunciation', minutes: { 45: 8, 60: 10 }, outcomes: ['o-hear-pc-imp'],
      title: L('Hearing practice: parlait or a parlé?', 'Luyện nghe: parlait hay a parlé?'),
      steps: [
        info('w16d02-p-i1', L('Listen for the auxiliary', 'Lắng nghe trợ động từ'), [
          { t: 'p', text: L('il parlait [il paʁ.lɛ] and il a parlé [il a paʁ.le] sound close. The safest clue is the extra [a] (or [ɛ] of j’ai, [ɔ̃] of ont, [ɛst] of est) before the verb.', 'il parlait [il paʁ.lɛ] và il a parlé [il a paʁ.le] nghe khá giống nhau. Manh mối chắc nhất là âm [a] thêm vào (hoặc [ɛ] của j’ai, [ɔ̃] của ont, [ɛst] của est) trước động từ.') },
          { t: 'tip', text: L('Say the pairs aloud: je travaillais / j’ai travaillé · il attendait / il a attendu · ils jouaient / ils ont joué.', 'Hãy đọc to các cặp: je travaillais / j’ai travaillé · il attendait / il a attendu · ils jouaient / ils ont joué.') },
        ]),
        mcq('w16d02-p-e1', 'listening', 'pc-imparfait', L('Listen. Which do you hear?', 'Nghe. Bạn nghe thấy câu nào?'), ['Elle travaillait.', 'Elle a travaillé.'], 1, L('The [a] of elle a: passé composé.', 'Âm [a] của elle a: passé composé.'), { audio: 'Elle a travaillé.' }),
        mcq('w16d02-p-e2', 'listening', 'pc-imparfait', L('Listen. Which do you hear?', 'Nghe. Bạn nghe thấy câu nào?'), ['Ils jouaient au football.', 'Ils ont joué au football.'], 0, L('No auxiliary before jouaient: imparfait.', 'Không có trợ động từ trước jouaient: imparfait.'), { audio: 'Ils jouaient au football.' }),
        mcq('w16d02-p-e3', 'listening', 'pc-imparfait', L('Listen. Which do you hear?', 'Nghe. Bạn nghe thấy câu nào?'), ['Il attendait le bus.', 'Il a attendu le bus.'], 1, L('il a attendu: the [a] and the ending [y].', 'il a attendu: âm [a] và đuôi [y].'), { audio: 'Il a attendu le bus.' }),
        mcq('w16d02-p-e4', 'listening', 'pc-imparfait', L('Listen. Background or event?', 'Nghe. Bối cảnh hay sự việc?'), ['background (imparfait)', 'event (passé composé)'], 0, L('il y avait: description.', 'il y avait: miêu tả.'), { audio: 'Il y avait beaucoup de monde dans la rue.', optionsVi: ['bối cảnh (imparfait)', 'sự việc (passé composé)'] }),
        dictation('w16d02-p-dict1', 'Le client a laissé son portefeuille sur la table.', L('a laissé: passé composé with avoir.', 'a laissé: passé composé với avoir.')),
        dictation('w16d02-p-dict2', 'Il y avait beaucoup de clients au café.', L('il y avait: the imparfait of il y a.', 'il y avait: imparfait của il y a.')),
      ],
    },
    {
      id: 'w16d02-produce', type: 'production', skill: 'speaking', minutes: { 45: 5, 60: 7 }, outcomes: ['o-follow-anecdote'],
      title: L('Speaking and writing: retell the story', 'Nói và viết: kể lại câu chuyện'),
      steps: [
        { id: 'w16d02-s1', kind: 'speak', skill: 'speaking',
          prompt: L('Retell Karim’s wallet story in three or four sentences: the background, then the events.', 'Kể lại câu chuyện chiếc ví của Karim trong ba hoặc bốn câu: bối cảnh, rồi các sự việc.'),
          question: 'Et l’histoire du portefeuille, c’était quoi ?', reference: 'Hier matin, il y avait beaucoup de clients au café. Un client est parti très vite et il a laissé son portefeuille. Karim a attendu, et à midi, le client est revenu. Heureusement, le portefeuille était toujours là !' },
        { id: 'w16d02-w1', kind: 'write', skill: 'writing', optional45: true,
          prompt: L('Write two sentences about a small moment of luck or fright: the background, then the event.', 'Viết hai câu về một lần may mắn hoặc hết hồn: bối cảnh, rồi sự việc.'),
          model: 'J’attendais le tram et je lisais un message. Tout à coup, j’ai entendu mon nom : c’était Bastien !',
          hints: [{ re: '(?<![a-zà-ÿœ])(?!(mais|jamais|français|anglais|vrais|frais)(?![a-zà-ÿœ]))[a-zéèêâîôç]+(ais|ait|ions|iez|aient)(?![a-zà-ÿœ])', label: L('A verb in the imparfait.', 'Đã có động từ ở imparfait.'), miss: L('Start with the background: j’attendais…', 'Bắt đầu bằng bối cảnh: j’attendais…') },
            { re: "(?<![a-zà-ÿœ])(ai|as|a|avons|avez|ont|suis|es|est|sommes|êtes|sont) [a-zà-ÿœ]+(é|u|i|t)(e|es|s)?(?![a-zà-ÿœ])", label: L('A verb in the passé composé.', 'Đã có động từ ở passé composé.'), miss: L('Add the event: j’ai entendu…, j’ai eu peur…', 'Thêm sự việc: j’ai entendu…, j’ai eu peur…') }],
          checklist: [L('Background first (imparfait), event second (passé composé).', 'Bối cảnh trước (imparfait), sự việc sau (passé composé).'), L('soudain / tout à coup introduces the event.', 'soudain / tout à coup mở đầu sự việc.')] },
      ],
    },
    {
      id: 'w16d02-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 5, 60: 7 }, outcomes: ['o-hear-pc-imp'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        mcq('w16d02-c1', 'grammar', 'pc-imparfait', L('J’… peur quand j’ai entendu le bruit. (one sudden fright)', 'J’… peur quand j’ai entendu le bruit. (một cú hết hồn)'), ['avais', 'ai eu', 'ai'], 1, L('A sudden reaction is an event: j’ai eu peur.', 'Phản ứng đột ngột là một sự việc: j’ai eu peur.')),
        text('w16d02-c2', 'grammar', 'pc-imparfait', L('Complete with attendre in the imparfait: Nous ___ le bus depuis dix minutes.', 'Hoàn thành với attendre ở imparfait: Nous ___ le bus depuis dix minutes.'), ['attendions'], L('Background: nous attendions.', 'Bối cảnh: nous attendions.'), { frame: 'Nous ___ le bus depuis dix minutes.' }),
        mcq('w16d02-c3', 'vocabulary', 'traditions', L('La Chandeleur is on…', 'Lễ Chandeleur vào ngày…'), ['2 January', '2 February', '14 February'], 1, L('Le 2 février, c’est la Chandeleur.', 'Le 2 février, c’est la Chandeleur.'), { optionsVi: ['2 tháng một', '2 tháng hai', '14 tháng hai'] }),
      ],
    },
  ],
};

day.provenance.created = '2026-11-30';

day.provenance.created = '2026-11-30';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-11-30', by: 'Claude (AI acting as French teacher) + automated QA', notes: "Checked the Chandeleur facts (2 February, crêpes, the coin tradition), Sofia's Tuesday night shift against docs/CHARACTERS.md, and the register of the café dialogue. Mme Dubois's send-off corrected from bonne nuit to bonne soirée (7 p.m.). v-chance renamed v-chance-nom (Quelle chance ! is week 13)." };

require('./_culture')(day);
module.exports = day;
