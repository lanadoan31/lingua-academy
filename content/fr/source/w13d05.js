// Week 13 · Day 5 — Speaking about experiences: Tu as déjà… ? ne… jamais; reacting; dire → dit. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-jamais', fr: 'ne… jamais', pos: 'adverb', ipa: 'nə ʒa.mɛ', en: 'never', vi: 'không bao giờ, chưa bao giờ',
    ex: { fr: 'Je n’ai jamais vu la mer.', en: 'I have never seen the sea.', vi: 'Tôi chưa bao giờ nhìn thấy biển.' }, note: L('Like ne… pas: around avoir. Alone as an answer: Jamais !', 'Giống ne… pas: bao quanh avoir. Đứng một mình khi trả lời: Jamais !') },
  { id: 'v-fois', fr: 'fois', pos: 'noun', gender: 'f', article: 'la', plural: 'fois', ipa: 'fwa', en: 'time (occasion)', vi: 'lần',
    ex: { fr: 'J’ai vu ce film deux fois.', en: 'I’ve seen this film twice.', vi: 'Tôi đã xem bộ phim này hai lần.' }, note: L('une fois (once), deux fois (twice), la première fois (the first time). The time on a clock is l’heure (week 6).', 'une fois (một lần), deux fois (hai lần), la première fois (lần đầu tiên). Giờ trên đồng hồ là l’heure (tuần 6).') },
  { id: 'v-rencontrer', fr: 'rencontrer', pos: 'verb', ipa: 'ʁɑ̃.kɔ̃.tʁe', en: 'to meet (for the first time; by chance)', vi: 'gặp (lần đầu; tình cờ)',
    ex: { fr: 'J’ai rencontré Mei dans un café de langues.', en: 'I met Mei at a language café.', vi: 'Tôi đã gặp Mei ở một quán cà phê ngôn ngữ.' }, note: L('To meet up with a friend (arranged): retrouver (week 11).', 'Gặp bạn (có hẹn trước): retrouver (tuần 11).') },
  { id: 'v-gouter', fr: 'goûter', pos: 'verb', ipa: 'gu.te', en: 'to taste, to try (food)', vi: 'nếm thử',
    ex: { fr: 'Tu as déjà goûté la raclette ?', en: 'Have you ever tried raclette?', vi: 'Bạn đã từng ăn thử raclette chưa?' }, note: L('As a noun, le goûter is the afternoon snack of French children.', 'Khi là danh từ, le goûter là bữa ăn nhẹ buổi chiều của trẻ em Pháp.') },
  { id: 'v-dire', fr: 'dire', pos: 'verb', ipa: 'diʁ', en: 'to say, to tell', vi: 'nói',
    conj: L('je dis, tu dis, il/elle/on dit, nous disons, vous dites, ils/elles disent — past participle: dit', 'je dis, tu dis, il/elle/on dit, nous disons, vous dites, ils/elles disent — phân từ quá khứ: dit'),
    ex: { fr: 'Qu’est-ce qu’il a dit ?', en: 'What did he say?', vi: 'Anh ấy đã nói gì?' }, note: L('vous dites ends in -tes, like vous êtes and vous faites.', 'vous dites kết thúc bằng -tes, giống vous êtes và vous faites.') },
  { id: 'v-cetait', fr: 'C’était comment ?', pos: 'expression', ipa: 'se.tɛ kɔ.mɑ̃', en: 'How was it?', vi: 'Thế nào?',
    ex: { fr: 'Tu as vu le film ? C’était comment ? — C’était super !', en: 'Did you see the film? How was it? — It was great!', vi: 'Bạn đã xem phim chưa? Thế nào? — Hay lắm!' }, note: L('c’était = it was. Learn it as a phrase for now; this tense (the imparfait) comes in week 15.', 'c’était = (nó) đã là. Bây giờ hãy học như một cụm cố định; thì này (imparfait) sẽ học ở tuần 15.') },
  { id: 'v-genial', fr: 'génial / géniale', pos: 'adjective', ipa: 'ʒe.njal', en: 'great, brilliant', vi: 'tuyệt vời',
    ex: { fr: 'C’était génial !', en: 'It was brilliant!', vi: 'Tuyệt vời lắm!' }, note: L('Masculine plural: géniaux. Informal opposite: nul (rubbish).', 'Giống đực số nhiều: géniaux. Từ trái nghĩa thân mật: nul (dở tệ).') },
  { id: 'v-chance', fr: 'Quelle chance !', pos: 'expression', ipa: 'kɛl ʃɑ̃s', en: 'How lucky! Lucky you!', vi: 'May quá!',
    ex: { fr: 'Tu as gagné ? Quelle chance !', en: 'You won? Lucky you!', vi: 'Bạn thắng à? May quá!' }, note: L('avoir de la chance = to be lucky (day 3).', 'avoir de la chance = gặp may (ngày 3).') },
];

const day = {
  ...meta(13, 5, 'a2', L('Have you ever…? Talking about experiences', 'Bạn đã bao giờ…? Nói về trải nghiệm')),
  prerequisites: ['fr-a2-w13-d04'],
  outcomes: [
    { id: 'o-experiences', ...L('Ask and answer about experiences: Tu as déjà… ? Oui, une fois. / Non, jamais.', 'Hỏi và trả lời về trải nghiệm: Tu as déjà… ? Oui, une fois. / Non, jamais.') },
    { id: 'o-react', ...L('React to what someone tells you: C’était comment ? Génial ! Quelle chance !', 'Phản hồi khi ai đó kể chuyện: C’était comment ? Génial ! Quelle chance !') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w13d05-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 6, 60: 8 }, outcomes: ['o-experiences'],
      title: L('New words: experiences and reactions', 'Từ mới: trải nghiệm và cách phản hồi'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w13d05-v-match', 'vocabulary', 'experiences', L('Match each word with its meaning.', 'Nối mỗi từ với nghĩa của nó.'),
          [['ne… jamais', L('never', 'không bao giờ')], ['une fois', L('once', 'một lần')], ['rencontrer', L('to meet', 'gặp')],
           ['goûter', L('to taste', 'nếm thử')], ['dire', L('to say', 'nói')], ['génial', L('brilliant', 'tuyệt vời')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w13d05-v-e1', 'vocabulary', 'experiences', L('Your friend won a trip to Paris. You say:', 'Bạn của bạn trúng một chuyến đi Paris. Bạn nói:'), ['Quelle chance !', 'Ce n’est pas grave.', 'Pas de problème.'], 0, L('Quelle chance ! = Lucky you!', 'Quelle chance ! = May quá!')),
      ],
    },
    {
      id: 'w13d05-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 9, 60: 12 }, outcomes: ['o-experiences'],
      title: L('Grammar for talking: déjà, jamais, pas encore', 'Ngữ pháp để nói: déjà, jamais, pas encore'),
      grammarTopic: { id: 'g-experiences', level: 'a2', title: L('Experiences: déjà, ne… jamais, ne… pas encore; dire → dit', 'Trải nghiệm: déjà, ne… jamais, ne… pas encore; dire → dit') },
      steps: [
        info('w13d05-g-i1', L('Have you ever…?', 'Bạn đã bao giờ…?'), [
          { t: 'objective', text: L('By the end of this lesson you can chat about things you have done, or never done, and react naturally.', 'Cuối bài, bạn có thể trò chuyện về những việc mình đã làm hoặc chưa bao giờ làm, và phản hồi tự nhiên.') },
          { t: 'patterns', rows: [
            ['Tu as déjà mangé des escargots ?', L('déjà = ever / already', 'déjà = đã bao giờ / đã… rồi'), L('Have you ever eaten snails?', 'Bạn đã bao giờ ăn ốc sên chưa?')],
            ['Oui, une fois. / Oui, souvent.', L('how many times', 'bao nhiêu lần'), L('Yes, once. / Yes, often.', 'Có, một lần. / Có, thường xuyên.')],
            ['Non, je n’ai jamais mangé d’escargots.', L('ne… jamais around avoir', 'ne… jamais bao quanh avoir'), L('No, I have never eaten snails.', 'Không, tôi chưa bao giờ ăn ốc sên.')],
            ['Non, pas encore.', L('not yet (but maybe one day)', 'chưa (nhưng có thể một ngày nào đó)'), L('No, not yet.', 'Chưa.')]] },
          { t: 'tip', text: L('After jamais, like after pas: un / une / du / des → de: je n’ai jamais mangé de raclette.', 'Sau jamais, giống như sau pas: un / une / du / des → de: je n’ai jamais mangé de raclette.') },
          { t: 'p', text: L('To report words: Qu’est-ce qu’il a dit ? — Il a dit « bonjour ». (dire → dit)', 'Để thuật lại lời nói: Qu’est-ce qu’il a dit ? — Il a dit « bonjour ». (dire → dit)') },
          { t: 'mistakes', rows: [
            ['Je n’ai mangé jamais.', 'Je n’ai jamais mangé.', L('jamais goes right after avoir, like pas.', 'jamais đứng ngay sau avoir, giống pas.')],
            ['J’ai jamais vu la mer.', 'Je n’ai jamais vu la mer.', L('In speech the ne often disappears; in writing keep it.', 'Khi nói, ne thường bị lược; khi viết hãy giữ lại.')],
            ['Tu as déjà vu la mer ? — Non, jamais pas.', 'Non, jamais.', L('jamais alone is enough.', 'Chỉ jamais là đủ.')]] },
        ]),
        mcq('w13d05-g-e1', 'grammar', 'experiences', L('Tu as … goûté la raclette ? (ever)', 'Tu as … goûté la raclette ? (đã bao giờ)'), ['déjà', 'jamais', 'encore'], 0, L('Tu as déjà… ? = Have you ever…?', 'Tu as déjà… ? = Bạn đã bao giờ…?')),
        text('w13d05-g-e2', 'grammar', 'experiences', L('Answer “never”: J’ai vu la mer. → Je ___ vu la mer.', 'Trả lời “chưa bao giờ”: J’ai vu la mer. → Je ___ vu la mer.'), ['n’ai jamais'], L('ne… jamais around ai.', 'ne… jamais bao quanh ai.'), { frame: 'Je ___ vu la mer.' }),
        mcq('w13d05-g-e3', 'grammar', 'experiences', L('Je n’ai jamais mangé … escargots.', 'Je n’ai jamais mangé … escargots.'), ['des', 'les', 'd’'], 2, L('After jamais: de → d’ before a vowel.', 'Sau jamais: de → d’ trước nguyên âm.')),
        text('w13d05-g-e4', 'grammar', 'participles', L('Complete with dire: Qu’est-ce qu’elle a ___ ?', 'Hoàn thành với dire: Qu’est-ce qu’elle a ___ ?'), ['dit'], L('dire → dit.', 'dire → dit.'), { frame: 'Qu’est-ce qu’elle a ___ ?' }),
        mcq('w13d05-g-e5', 'grammar', 'experiences', L('You haven’t seen the film yet, but you want to. You say:', 'Bạn chưa xem bộ phim nhưng muốn xem. Bạn nói:'), ['Non, jamais.', 'Non, pas encore.', 'Oui, une fois.'], 1, L('pas encore = not yet.', 'pas encore = chưa.')),
        order('w13d05-g-e6', 'grammar', 'experiences', L('Put the words in order: “Have you ever met an actor?”', 'Sắp xếp các từ: “Bạn đã bao giờ gặp một diễn viên chưa?”'),
          ['Tu', 'as', 'déjà', 'rencontré', 'un', 'acteur'], L('Tu as déjà rencontré un acteur ?', 'Tu as déjà rencontré un acteur ?'), ['acteur', 'rencontré', 'Tu', 'un', 'déjà', 'as']),
      ],
    },
    {
      id: 'w13d05-listen', type: 'listening', skill: 'listening', minutes: { 45: 9, 60: 12 }, outcomes: ['o-experiences', 'o-react'],
      title: L('Listening: in the kitchen of the flat-share', 'Nghe: trong bếp của căn hộ chung'),
      steps: [
        { id: 'w13d05-l-d1', kind: 'dialogue', heading: L('Tu as déjà goûté… ?', 'Tu as déjà goûté… ?'), context: L('Saturday evening. Kenji and Paul are cooking in the flat-share kitchen.', 'Tối thứ bảy. Kenji và Paul đang nấu ăn trong bếp của căn hộ chung.'), lines: [
          { sp: 'Kenji', fr: 'Paul, tu as déjà mangé des escargots ?', en: 'Paul, have you ever eaten snails?', vi: 'Paul, cậu đã bao giờ ăn ốc sên chưa?' },
          { sp: 'Paul', fr: 'Jamais ! Je suis végétarien, tu sais bien. Et toi ?', en: 'Never! I’m vegetarian, you know that. And you?', vi: 'Chưa bao giờ! Tớ ăn chay mà, cậu biết rồi. Còn cậu?' },
          { sp: 'Kenji', fr: 'Oui, une fois, dans un restaurant à Paris. C’était… bizarre ! Mais j’ai beaucoup aimé la sauce.', en: 'Yes, once, in a restaurant in Paris. It was… strange! But I really liked the sauce.', vi: 'Có, một lần, ở một nhà hàng ở Paris. Lạ lắm! Nhưng tớ rất thích nước sốt.' },
          { sp: 'Paul', fr: 'Et toi, tu as déjà rencontré une personne célèbre ?', en: 'And you, have you ever met a famous person?', vi: 'Còn cậu, cậu đã bao giờ gặp người nổi tiếng chưa?' },
          { sp: 'Kenji', fr: 'Oui ! Un grand pianiste, à Tokyo, après un concert. Il a dit : « Travaille beaucoup ! » Et toi ?', en: 'Yes! A great pianist, in Tokyo, after a concert. He said: “Work hard!” And you?', vi: 'Có! Một nghệ sĩ piano lớn, ở Tokyo, sau một buổi hòa nhạc. Ông ấy nói: “Hãy luyện tập nhiều vào!” Còn cậu?' },
          { sp: 'Paul', fr: 'Pas encore. Mais au restaurant, j’ai servi un acteur une fois. Il n’a pas laissé de pourboire !', en: 'Not yet. But at the restaurant I served an actor once. He didn’t leave a tip!', vi: 'Chưa. Nhưng ở nhà hàng, tớ đã phục vụ một diễn viên một lần. Ông ta không để lại tiền boa!' },
          { sp: 'Kenji', fr: 'Ah bon ? Quelle horreur !', en: 'Really? How awful!', vi: 'Thật à? Kinh khủng thật!' }],
          glossary: [['bizarre', L('strange', 'lạ, kỳ quặc')], ['célèbre', L('famous', 'nổi tiếng')], ['servir (j’ai servi)', L('to serve (I served)', 'phục vụ (tôi đã phục vụ)')], ['laisser un pourboire', L('to leave a tip', 'để lại tiền boa')], ['Ah bon ?', L('Really?', 'Thật à?')], ['Quelle horreur !', L('How awful!', 'Kinh khủng thật!')]] },
        mcq('w13d05-l-q1', 'listening', 'experiences', L('Has Paul ever eaten snails?', 'Paul đã bao giờ ăn ốc sên chưa?'), ['Yes, once', 'No, never: he is vegetarian', 'Not yet, but he wants to'], 1, L('Jamais ! Je suis végétarien.', 'Jamais ! Je suis végétarien.'), { optionsVi: ['Có, một lần', 'Chưa bao giờ: anh ấy ăn chay', 'Chưa, nhưng anh ấy muốn thử'] }),
        mcq('w13d05-l-q2', 'listening', 'experiences', L('What did Kenji like about the snails?', 'Kenji thích gì ở món ốc sên?'), ['The sauce', 'The price', 'Nothing'], 0, L('j’ai beaucoup aimé la sauce.', 'j’ai beaucoup aimé la sauce.'), { optionsVi: ['Nước sốt', 'Giá cả', 'Không gì cả'] }),
        mcq('w13d05-l-q3', 'listening', 'participles', L('What did the pianist say to Kenji?', 'Nghệ sĩ piano đã nói gì với Kenji?'), ['“Bravo!”', '“Come to Paris!”', '“Work hard!”'], 2, L('Il a dit : « Travaille beaucoup ! »', 'Il a dit : « Travaille beaucoup ! »'), { optionsVi: ['“Hoan hô!”', '“Hãy đến Paris!”', '“Hãy luyện tập nhiều vào!”'] }),
        mcq('w13d05-l-q4', 'listening', 'experiences', L('What did the actor not do?', 'Người diễn viên đã không làm gì?'), ['Pay the bill', 'Leave a tip', 'Say hello'], 1, L('Il n’a pas laissé de pourboire !', 'Il n’a pas laissé de pourboire !'), { optionsVi: ['Trả tiền', 'Để lại tiền boa', 'Chào hỏi'] }),
        { id: 'w13d05-l-rep', kind: 'repeat', heading: L('Listen and repeat: questions and reactions', 'Nghe và nhắc lại: câu hỏi và phản hồi'), items: [
          { fr: 'Tu as déjà goûté la raclette ?', ipa: 'ty a de.ʒa gu.te la ʁa.klɛt' }, { fr: 'Non, jamais !', ipa: 'nɔ̃ ʒa.mɛ' },
          { fr: 'C’était comment ?', ipa: 'se.tɛ kɔ.mɑ̃' }, { fr: 'Ah bon ? Quelle chance !', ipa: 'a bɔ̃ kɛl ʃɑ̃s' }] },
      ],
    },
    {
      id: 'w13d05-speak', type: 'production', skill: 'speaking', minutes: { 45: 14, 60: 18 }, outcomes: ['o-experiences', 'o-react'],
      title: L('Speaking: chat about experiences', 'Nói: trò chuyện về trải nghiệm'),
      steps: [
        { id: 'w13d05-s1', kind: 'speak', skill: 'speaking', prompt: L('A friend asks if you have ever tried raclette. Answer (yes or no) and add one detail.', 'Một người bạn hỏi bạn đã bao giờ ăn thử raclette chưa. Trả lời (có hoặc không) và thêm một chi tiết.'),
          question: 'Tu as déjà goûté la raclette ?', reference: 'Non, jamais. Mais j’ai déjà mangé une fondue à Annecy, et j’ai beaucoup aimé !' },
        { id: 'w13d05-s2', kind: 'speak', skill: 'speaking', prompt: L('Your friend tells you some news. React and ask a follow-up question in the past.', 'Bạn của bạn kể một tin. Phản hồi và hỏi thêm một câu ở quá khứ.'),
          question: 'Samedi, j’ai vu un concert de jazz, et j’ai rencontré le pianiste !', reference: 'Génial ! Quelle chance ! C’était comment ? Qu’est-ce qu’il a dit ?' },
        { id: 'w13d05-s3', kind: 'speak', skill: 'speaking', prompt: L('Ask your friend two “Tu as déjà… ?” questions (a food, a place, a film…).', 'Hỏi bạn của bạn hai câu “Tu as déjà… ?” (một món ăn, một nơi chốn, một bộ phim…).'),
          question: 'À toi de poser des questions !', reference: 'Tu as déjà visité Paris ? Et tu as déjà mangé des escargots ?' },
        { id: 'w13d05-s4', kind: 'speak', skill: 'speaking', optional45: true, prompt: L('Tell about something you did for the first time (when, where, how it was).', 'Kể về một việc bạn làm lần đầu tiên (khi nào, ở đâu, như thế nào).'),
          question: 'Une première fois ? Raconte !', reference: 'Il y a deux ans, j’ai fait du ski pour la première fois, dans les Alpes. J’ai eu très froid, mais c’était génial !' },
      ],
    },
    {
      id: 'w13d05-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 7, 60: 10 }, outcomes: ['o-experiences', 'o-react'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        mcq('w13d05-c1', 'grammar', 'experiences', L('Which answer means “never”?', 'Câu trả lời nào có nghĩa là “chưa bao giờ”?'), ['Non, pas encore.', 'Oui, deux fois.', 'Non, jamais.'], 2, L('jamais = never.', 'jamais = chưa bao giờ.')),
        text('w13d05-c2', 'grammar', 'experiences', L('Translate: “I have never met Kenji.”', 'Dịch: “Tôi chưa bao giờ gặp Kenji.”'), ['Je n’ai jamais rencontré Kenji.'], L('Je n’ai jamais rencontré Kenji.', 'Je n’ai jamais rencontré Kenji.')),
        mcq('w13d05-c3', 'vocabulary', 'experiences', L('“J’ai vu ce film trois fois.” How many times?', '“J’ai vu ce film trois fois.” Bao nhiêu lần?'), ['3', '13', '1'], 0, L('trois fois = three times.', 'trois fois = ba lần.')),
      ],
    },
  ],
};

day.provenance.created = '2026-11-30';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-11-30', by: 'Claude (AI acting as French teacher) + automated QA', notes: "A speaking reference used rire (ri, not taught) and a question used an imperative with a pronoun (Raconte-moi); both rewritten. Checked: ne… jamais position and de after jamais, pas encore vs jamais, dire forms (vous dites), c’était introduced as a fixed phrase; Paul’s vegetarianism." };

require('./_culture')(day);
module.exports = day;
