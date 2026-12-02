// Week 19 · Day 5 — Speaking: at the ticket counter; missed trains and solutions. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-avoirbesoin', fr: 'avoir besoin de', pos: 'phrase', ipa: 'a.vwaʁ bə.zwɛ̃ də', en: 'to need', vi: 'cần',
    ex: { fr: 'J’ai besoin d’un billet pour Grenoble.', en: 'I need a ticket to Grenoble.', vi: 'Tôi cần một vé đi Grenoble.' }, note: L('With avoir, like avoir faim: j’ai besoin de…', 'Dùng với avoir, như avoir faim: j’ai besoin de…') },
  { id: 'v-probleme', fr: 'problème', pos: 'noun', gender: 'm', article: 'le', plural: 'problèmes', ipa: 'pʁɔ.blɛm', en: 'problem', vi: 'vấn đề',
    ex: { fr: 'Il y a un problème avec mon billet.', en: 'There is a problem with my ticket.', vi: 'Vé của tôi có vấn đề.' }, note: L('Masculine, although it ends in -e!', 'Giống đực, dù kết thúc bằng -e!') },
  { id: 'v-solution', fr: 'solution', pos: 'noun', gender: 'f', article: 'la', plural: 'solutions', ipa: 'sɔ.ly.sjɔ̃', en: 'solution', vi: 'giải pháp',
    ex: { fr: 'Pas de panique, il y a toujours une solution !', en: 'Don’t panic, there is always a solution!', vi: 'Đừng hoảng, lúc nào cũng có giải pháp!' }, note: L('Pas de panique ! = don’t panic!', 'Pas de panique ! = đừng hoảng!') },
  { id: 'v-echanger', fr: 'échanger', pos: 'verb', ipa: 'e.ʃɑ̃.ʒe', en: 'to exchange, to change (a ticket)', vi: 'đổi (vé)',
    ex: { fr: 'Je peux échanger mon billet ?', en: 'Can I exchange my ticket?', vi: 'Tôi đổi vé được không?' }, note: L('From changer (week 15); un échange is also your language exchange!', 'Từ changer (tuần 15); un échange cũng là buổi trao đổi ngôn ngữ của bạn!') },
  { id: 'v-rembourser', fr: 'rembourser', pos: 'verb', ipa: 'ʁɑ̃.buʁ.se', en: 'to refund', vi: 'hoàn tiền',
    ex: { fr: 'Ce billet n’est pas remboursé.', en: 'This ticket is not refunded.', vi: 'Vé này không được hoàn tiền.' }, note: null },
  { id: 'v-suivant', fr: 'suivant / suivante', pos: 'adjective', ipa: 'sɥi.vɑ̃', en: 'next, following', vi: 'kế tiếp, tiếp theo',
    ex: { fr: 'Le train suivant part dans une heure.', en: 'The next train leaves in an hour.', vi: 'Chuyến tàu kế tiếp khởi hành sau một tiếng nữa.' }, note: L('From suivre (day 3). At the counter you also hear: Au suivant ! (next, please!)', 'Từ suivre (ngày 3). Ở quầy bạn còn nghe: Au suivant ! (mời người tiếp theo!)') },
  { id: 'v-monnaie', fr: 'monnaie', pos: 'noun', gender: 'f', article: 'la', plural: 'monnaies', ipa: 'mɔ.nɛ', en: 'change (coins)', vi: 'tiền lẻ, tiền thừa',
    ex: { fr: 'Voici votre monnaie : quatre euros.', en: 'Here is your change: four euros.', vi: 'Tiền thừa của quý khách đây: bốn euro.' }, note: L('Not “money” in general — that is l’argent (you will meet it soon).', 'Không phải “tiền” nói chung — đó là l’argent (bạn sẽ sớm gặp).') },
  { id: 'v-salledattente', fr: 'salle d’attente', pos: 'noun', gender: 'f', article: 'la', plural: 'salles d’attente', ipa: 'sal da.tɑ̃t', en: 'waiting room', vi: 'phòng chờ',
    ex: { fr: 'La salle d’attente se trouve à côté du guichet.', en: 'The waiting room is next to the ticket office.', vi: 'Phòng chờ nằm cạnh quầy vé.' }, note: L('From attendre (week 16).', 'Từ attendre (tuần 16).') },
];

const day = {
  ...meta(19, 5, 'a2', L('I missed my train! Problems and solutions', 'Tôi lỡ tàu rồi! Vấn đề và giải pháp')),
  prerequisites: ['fr-a2-w19-d04'],
  outcomes: [
    { id: 'o-counter', ...L('Buy or exchange a ticket at the counter: j’ai besoin de, je peux échanger… ?', 'Mua hoặc đổi vé ở quầy: j’ai besoin de, je peux échanger… ?') },
    { id: 'o-travel-problem', ...L('Explain a travel problem and understand the solution offered.', 'Trình bày một sự cố khi đi lại và hiểu giải pháp được đưa ra.') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w19d05-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 6, 60: 8 }, outcomes: ['o-counter'],
      title: L('New words: small travel dramas', 'Từ mới: những sự cố nho nhỏ khi đi lại'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w19d05-v-match', 'vocabulary', 'travel', L('Match each word with its meaning.', 'Nối mỗi từ với nghĩa của nó.'),
          [['avoir besoin de', L('to need', 'cần')], ['le problème', L('the problem', 'vấn đề')], ['échanger', L('to exchange', 'đổi (vé)')],
           ['rembourser', L('to refund', 'hoàn tiền')], ['suivant', L('next, following', 'kế tiếp')], ['la monnaie', L('the change (coins)', 'tiền lẻ, tiền thừa')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w19d05-v-e1', 'vocabulary', 'travel', L('Vous attendez le train : vous êtes dans la salle…', 'Bạn đang chờ tàu: bạn ở trong phòng…'), ['d’attente', 'de bains', 'de classe'], 0, L('la salle d’attente.', 'la salle d’attente.')),
      ],
    },
    {
      id: 'w19d05-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 9, 60: 12 }, outcomes: ['o-counter'],
      title: L('Grammar: polite requests at the counter', 'Ngữ pháp: yêu cầu lịch sự ở quầy'),
      grammarTopic: { id: 'g-counter-requests', level: 'a2', title: L('je voudrais, je peux, j’ai besoin de; explaining a problem', 'je voudrais, je peux, j’ai besoin de; trình bày một vấn đề') },
      steps: [
        info('w19d05-g-i1', L('Three ways to ask', 'Ba cách yêu cầu'), [
          { t: 'p', text: L('At the counter: Je voudrais un billet pour… (polite wish, week 10) · Je peux échanger mon billet ? (asking permission, week 10) · J’ai besoin d’un billet pour ce soir (a need). Explain the problem in the passé composé: J’ai raté mon train (week 13). Mon train a vingt minutes de retard.', 'Ở quầy: Je voudrais un billet pour… (mong muốn lịch sự, tuần 10) · Je peux échanger mon billet ? (xin phép, tuần 10) · J’ai besoin d’un billet pour ce soir (một nhu cầu). Trình bày vấn đề ở passé composé: J’ai raté mon train (tuần 13). Mon train a vingt minutes de retard.') },
          { t: 'tip', text: L('The agent’s answers: Pas de problème. · Le train suivant part à… · C’est 10 € de plus. · Ce billet n’est pas remboursé, mais je peux l’échanger… — wait, you will learn that little l’ in week 21; for now the agent says: je peux échanger le billet.', 'Câu trả lời của nhân viên: Pas de problème. · Le train suivant part à… · C’est 10 € de plus. · Vé không được hoàn tiền, nhưng có thể đổi — ở tuần 21 bạn sẽ học chữ l’ nhỏ trong je peux l’échanger; bây giờ nhân viên nói: je peux échanger le billet.') },
          { t: 'examples', rows: [
            ['Bonjour, j’ai besoin d’un aller-retour pour Grenoble.', L('Hello, I need a return ticket to Grenoble.', 'Chào anh, tôi cần một vé khứ hồi đi Grenoble.')],
            ['J’ai raté le train de 14 h 12. Je peux prendre le suivant ?', L('I missed the 2:12 train. Can I take the next one?', 'Tôi lỡ chuyến 14 giờ 12. Tôi đi chuyến kế tiếp được không?')],
            ['Pas de problème : même billet, train suivant.', L('No problem: same ticket, next train.', 'Không vấn đề gì: vé cũ, chuyến kế tiếp.')]] },
        ]),
        mcq('w19d05-g-e1', 'grammar', 'travel', L('Poli au guichet : « … un billet pour Paris, s’il vous plaît. »', 'Lịch sự ở quầy: « … un billet pour Paris, s’il vous plaît. »'), ['Je veux', 'Je voudrais', 'Donne'], 1, L('je voudrais (week 10).', 'je voudrais (tuần 10).')),
        text('w19d05-g-e2', 'grammar', 'travel', L('Complete: J’ai ___ d’un billet pour ce soir.', 'Hoàn thành: J’ai ___ d’un billet pour ce soir.'), ['besoin'], L('avoir besoin de.', 'avoir besoin de.'), { frame: 'J’ai ___ d’un billet pour ce soir.' }),
        mcq('w19d05-g-e3', 'grammar', 'travel', L('Vous avez raté votre train. Vous expliquez :', 'Bạn lỡ tàu. Bạn trình bày:'), ['J’ai raté mon train.', 'Je rate mon train.', 'Je vais rater mon train.'], 0, L('It already happened: passé composé.', 'Việc đã xảy ra: passé composé.')),
        text('w19d05-g-e4', 'grammar', 'travel', L('Complete: Je peux ___ mon billet pour le train suivant ?', 'Hoàn thành: Je peux ___ mon billet pour le train suivant ?'), ['échanger'], L('échanger un billet.', 'échanger un billet.'), { frame: 'Je peux ___ mon billet pour le train suivant ?' }),
        mcq('w19d05-g-e5', 'grammar', 'travel', L('L’agent dit : « Ce billet n’est pas …, mais l’échange est gratuit. »', 'Nhân viên nói: « Ce billet n’est pas …, mais l’échange est gratuit. »'), ['échangé', 'validé', 'remboursé'], 2, L('No refund, free exchange: remboursé.', 'Không hoàn tiền, đổi miễn phí: remboursé.')),
      ],
    },
    {
      id: 'w19d05-pron', type: 'pronunciation', skill: 'pronunciation', minutes: { 45: 9, 60: 12 }, outcomes: ['o-counter'],
      title: L('Pronunciation: polite and clear at the counter', 'Phát âm: lịch sự và rõ ràng ở quầy'),
      steps: [
        info('w19d05-p-i1', L('The music of a request', 'Nhạc điệu của một lời đề nghị'), [
          { t: 'p', text: L('je voudrais [ʒə vu.dʁɛ] and besoin [bə.zwɛ̃] carry the sounds [ʁ] and [wɛ̃]. échanger starts with [e], rembourser with [ʁɑ̃]. Say the ladder: un billet · un billet pour Grenoble · je voudrais un billet pour Grenoble — build the sentence from the end!', 'je voudrais [ʒə vu.dʁɛ] và besoin [bə.zwɛ̃] chứa các âm [ʁ] và [wɛ̃]. échanger bắt đầu bằng [e], rembourser bằng [ʁɑ̃]. Hãy đọc chuỗi: un billet · un billet pour Grenoble · je voudrais un billet pour Grenoble — dựng câu từ cuối lên!') },
          { t: 'tip', text: L('monnaie [mɔ.nɛ] and Monet sound the same — your change is a work of art.', 'monnaie [mɔ.nɛ] và Monet đọc giống nhau — tiền thừa của bạn là một tác phẩm nghệ thuật.') },
        ]),
        mcq('w19d05-p-e1', 'pronunciation', 'travel', L('Listen. Which do you hear?', 'Nghe. Bạn nghe thấy từ nào?'), ['échanger', 'changer'], 0, L('é- [e] at the start: échanger.', 'é- [e] ở đầu: échanger.'), { audio: 'Je voudrais échanger mon billet.' }),
        mcq('w19d05-p-e2', 'pronunciation', 'travel', L('Listen. besoin or boisson?', 'Nghe. besoin hay boisson?'), ['besoin', 'boisson'], 0, L('[bə.zwɛ̃]: besoin.', '[bə.zwɛ̃]: besoin.'), { audio: 'J’ai besoin d’un billet.' }),
        mcq('w19d05-p-e3', 'pronunciation', 'travel', L('Listen. Is the exchange free?', 'Nghe. Đổi vé có miễn phí không?'), ['Yes', 'No — 10 € more'], 1, L('dix euros de plus.', 'dix euros de plus.'), { audio: 'L’échange coûte dix euros de plus.', optionsVi: ['Có', 'Không — thêm 10 €'] }),
        dictation('w19d05-p-dict1', 'J’ai besoin d’échanger mon billet.', L('besoin d’ + infinitive; échanger with é.', 'besoin d’ + nguyên mẫu; échanger với é.')),
      ],
    },
    {
      id: 'w19d05-speak', type: 'speaking', skill: 'speaking', minutes: { 45: 14, 60: 18 }, outcomes: ['o-counter', 'o-travel-problem'],
      title: L('Speaking: Bastien at the counter', 'Nói: Bastien ở quầy vé'),
      steps: [
        { id: 'w19d05-s-model', kind: 'dialogue', heading: L('Le train de 14 h 12', 'Le train de 14 h 12'), context: L('Sunday. Bastien planned to visit his grandparents in Grenoble… and arrived at the station at 14:15.', 'Chủ nhật. Bastien định đi thăm ông bà ở Grenoble… và đến ga lúc 14 giờ 15.'), lines: [
          { sp: 'Bastien', fr: 'Bonjour. J’ai un problème : j’ai raté le train de 14 h 12 pour Grenoble…', en: 'Hello. I have a problem: I missed the 2:12 train to Grenoble…', vi: 'Chào chị. Em có một vấn đề: em lỡ chuyến 14 giờ 12 đi Grenoble…' },
          { sp: 'L’agente', fr: 'Le tram, encore ? Pas de panique, il y a une solution. Le train suivant part à 15 h 12.', en: 'The tram again? Don’t panic, there’s a solution. The next train leaves at 3:12.', vi: 'Lại tại tàu điện à? Đừng hoảng, có giải pháp mà. Chuyến kế tiếp khởi hành lúc 15 giờ 12.' },
          { sp: 'Bastien', fr: 'Je peux échanger mon billet ?', en: 'Can I exchange my ticket?', vi: 'Em đổi vé được không ạ?' },
          { sp: 'L’agente', fr: 'Oui. Ce billet n’est pas remboursé, mais l’échange est gratuit aujourd’hui. Voie 11, voiture 3.', en: 'Yes. This ticket is not refunded, but the exchange is free today. Platform 11, coach 3.', vi: 'Được. Vé này không hoàn tiền, nhưng hôm nay đổi miễn phí. Đường 11, toa 3.' },
          { sp: 'Bastien', fr: 'Merci beaucoup ! Et… il y a une salle d’attente ?', en: 'Thank you! And… is there a waiting room?', vi: 'Cảm ơn chị nhiều! Và… có phòng chờ không ạ?' },
          { sp: 'L’agente', fr: 'Au bout du quai, à côté du café. Bon voyage — et prenez le tram plus tôt la prochaine fois !', en: 'At the end of the platform, next to the café. Have a good trip — and take an earlier tram next time!', vi: 'Ở cuối sân ga, cạnh quán cà phê. Chúc chuyến đi vui vẻ — và lần sau nhớ đi tàu điện sớm hơn nhé!' }],
          glossary: [['Pas de panique !', L('Don’t panic!', 'Đừng hoảng!')], ['la prochaine fois', L('next time', 'lần sau')]] },
        mcq('w19d05-s-q1', 'listening', 'travel', L('Why is Bastien at the counter?', 'Vì sao Bastien ở quầy vé?'), ['His train is cancelled', 'He lost his ticket', 'He missed his train'], 2, L('j’ai raté le train de 14 h 12.', 'j’ai raté le train de 14 h 12.'), { optionsVi: ['Chuyến của anh ấy bị bỏ', 'Anh ấy mất vé', 'Anh ấy lỡ tàu'] }),
        mcq('w19d05-s-q2', 'listening', 'travel', L('What is the solution?', 'Giải pháp là gì?'), ['A free exchange for the 3:12 train', 'A full refund', 'A bus to Grenoble'], 0, L('l’échange est gratuit… le train suivant part à 15 h 12.', 'l’échange est gratuit… le train suivant part à 15 h 12.'), { optionsVi: ['Đổi miễn phí sang chuyến 15 giờ 12', 'Hoàn tiền toàn bộ', 'Xe buýt đi Grenoble'] }),
        { id: 'w19d05-s1', kind: 'speak', skill: 'speaking',
          prompt: L('Your turn at the counter: greet, say you need a return ticket to Grenoble for Saturday, and ask if the train is direct.', 'Đến lượt bạn ở quầy: chào, nói bạn cần vé khứ hồi đi Grenoble cho thứ bảy, và hỏi tàu có chạy thẳng không.'),
          question: 'Bonjour, c’est pour quoi ?', reference: 'Bonjour ! J’ai besoin d’un aller-retour pour Grenoble, samedi matin. Le train est direct, ou il y a une correspondance ?' },
        { id: 'w19d05-s2', kind: 'speak', skill: 'speaking',
          prompt: L('You missed your train. Explain the problem (passé composé), ask to exchange the ticket, and ask when the next train leaves.', 'Bạn lỡ tàu. Trình bày vấn đề (passé composé), xin đổi vé, và hỏi chuyến kế tiếp khởi hành lúc nào.'),
          question: 'Bonjour, je peux vous aider ?', reference: 'Bonjour. J’ai raté mon train — le tram est arrivé en retard. Je peux échanger mon billet ? Le train suivant part à quelle heure ?' },
        { id: 'w19d05-s3', kind: 'speak', skill: 'speaking', optional45: true,
          prompt: L('In the train, the inspector arrives and your e-ticket does not open. Stay calm: explain, apologise, find a solution.', 'Trên tàu, nhân viên soát vé đến mà vé điện tử của bạn không mở được. Hãy bình tĩnh: giải thích, xin lỗi, tìm giải pháp.'),
          question: 'Les billets, s’il vous plaît.', reference: 'Désolé, j’ai un problème avec l’application… Une minute, s’il vous plaît… Voilà le billet ! Merci de votre patience.' },
      ],
    },
    {
      id: 'w19d05-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 7, 60: 10 }, outcomes: ['o-travel-problem'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        mcq('w19d05-c1', 'grammar', 'travel', L('Le train de 14 h 12 est parti : prenez le …', 'Le train de 14 h 12 est parti: prenez le …'), ['dernier', 'suivant', 'premier'], 1, L('The next one: le suivant.', 'Chuyến kế tiếp: le suivant.')),
        text('w19d05-c2', 'grammar', 'travel', L('Complete: Il y a un ___ avec mon billet.', 'Hoàn thành: Il y a un ___ avec mon billet.'), ['problème'], L('un problème — masculine.', 'un problème — giống đực.'), { frame: 'Il y a un ___ avec mon billet.' }),
        mcq('w19d05-c3', 'grammar', 'anecdotes', L('Review from week 16: Devine quoi ! J’ai raté mon train… — …', 'Ôn tuần 16: Devine quoi ! J’ai raté mon train… — …'), ['Bref !', 'Qu’est-ce qui s’est passé ?', 'Bonne nuit !'], 1, L('Relaunch the story: Qu’est-ce qui s’est passé ?', 'Tiếp lời câu chuyện: Qu’est-ce qui s’est passé ?')),
      ],
    },
  ],
};

day.provenance.created = '2026-11-30';

day.provenance.created = '2026-11-30';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-11-30', by: 'Claude (AI acting as French teacher) + automated QA', notes: "Checked the three request patterns against their source weeks (je voudrais W10, je peux W10, passé composé for the problem W13) and kept object pronouns out (the tip openly defers je peux l'échanger to week 21). Bastien's missed train fits his established lateness and his Grenoble grandparents. Answers rebalanced; a spacing error fixed." };

require('./_culture')(day);
module.exports = day;
