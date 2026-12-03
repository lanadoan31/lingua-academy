// Week 4 · Day 5 — Talking about free time; suggestions with on. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-aimesfaire', fr: 'Qu’est-ce que tu aimes faire ?', pos: 'expression', ipa: 'kɛs.kə ty ɛm fɛʁ', en: 'What do you like doing? (informal)', vi: 'Bạn thích làm gì? (thân mật)',
    ex: { fr: '— Qu’est-ce que tu aimes faire ? — J’aime danser.', en: '— What do you like doing? — I like dancing.', vi: '— Bạn thích làm gì? — Mình thích nhảy.' },
    note: L('Polite: Qu’est-ce que vous aimez faire ? faire (to do) is irregular; learn this phrase as a whole for now.', 'Lịch sự: Qu’est-ce que vous aimez faire ? faire (làm) là động từ bất quy tắc; tạm thời hãy học cả cụm này.') },
  { id: 'v-daccord', fr: 'd’accord', pos: 'expression', ipa: 'da.kɔʁ', en: 'OK, all right; agreed', vi: 'được, đồng ý',
    ex: { fr: '— On mange ensemble ? — D’accord !', en: '— Shall we eat together? — OK!', vi: '— Mình ăn cùng nhau nhé? — Được!' }, note: null },
  { id: 'v-bonneidee', fr: 'Bonne idée !', pos: 'expression', ipa: 'bɔ.n‿i.de', en: 'Good idea!', vi: 'Ý hay đấy!',
    ex: { fr: '— On regarde un film ? — Bonne idée !', en: '— Shall we watch a film? — Good idea!', vi: '— Mình xem phim nhé? — Ý hay đấy!' }, note: null },
  { id: 'v-avecplaisir', fr: 'Avec plaisir !', pos: 'expression', ipa: 'a.vɛk plɛ.ziʁ', en: 'With pleasure! I’d love to!', vi: 'Rất sẵn lòng!',
    ex: { fr: '— On danse ? — Avec plaisir !', en: '— Shall we dance? — I’d love to!', vi: '— Mình nhảy nhé? — Rất sẵn lòng!' },
    note: L('Warm and polite; fine with friends and with people you call vous.', 'Ấm áp và lịch sự; dùng được với bạn bè và cả với người mình gọi là vous.') },
  { id: 'v-pourquoipas', fr: 'Pourquoi pas ?', pos: 'expression', ipa: 'puʁ.kwa pa', en: 'Why not?', vi: 'Sao lại không?',
    ex: { fr: '— On joue au football ? — Pourquoi pas ?', en: '— Shall we play football? — Why not?', vi: '— Mình chơi bóng đá nhé? — Sao lại không?' },
    note: L('A relaxed yes, a little less enthusiastic than Bonne idée !', 'Một cách đồng ý thoải mái, kém hào hứng hơn Bonne idée ! một chút.') },
  { id: 'v-cadepend', fr: 'Ça dépend.', pos: 'expression', ipa: 'sa de.pɑ̃', en: 'It depends.', vi: 'Còn tùy.',
    ex: { fr: '— Tu aimes le sport ? — Ça dépend.', en: '— Do you like sport? — It depends.', vi: '— Bạn có thích thể thao không? — Còn tùy.' }, note: null },
  { id: 'v-parc', fr: 'parc', pos: 'noun', gender: 'm', article: 'le', plural: 'parcs', ipa: 'paʁk', en: 'park', vi: 'công viên',
    ex: { fr: 'On mange dans le parc ?', en: 'Shall we eat in the park?', vi: 'Mình ăn trong công viên nhé?' }, note: L('The c is pronounced: [paʁk].', 'Chữ c được đọc: [paʁk].') },
  { id: 'v-inviter', fr: 'inviter', pos: 'verb', ipa: 'ɛ̃.vi.te', en: 'to invite', vi: 'mời',
    ex: { fr: 'Bastien invite Linh au cinéma.', en: 'Bastien invites Linh to the cinema.', vi: 'Bastien mời Linh đi xem phim.' }, note: null },
];

const day = {
  ...meta(4, 5, 'a1', L('Free time: asking, suggesting, accepting', 'Thời gian rảnh: hỏi, rủ, nhận lời')),
  prerequisites: ['fr-a1-w04-d04'],
  outcomes: [
    { id: 'o-ask-likes', ...L('Ask someone what they like doing, with tu or vous.', 'Hỏi ai đó thích làm gì, với tu hoặc vous.') },
    { id: 'o-suggest', ...L('Suggest an activity with on + verb and accept a suggestion.', 'Rủ làm một hoạt động với on + động từ và nhận lời.') },
    { id: 'o-chat-free', ...L('Hold a short conversation about free time.', 'Trò chuyện ngắn về thời gian rảnh.') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w04d05-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 6, 60: 8 }, outcomes: ['o-suggest'],
      title: L('New words: saying yes', 'Từ mới: nói đồng ý'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w04d05-v-match', 'vocabulary', 'hobbies', L('Match each phrase with its meaning.', 'Nối mỗi cụm từ với nghĩa của nó.'),
          [['D’accord !', L('OK!', 'Được!')], ['Bonne idée !', L('Good idea!', 'Ý hay đấy!')], ['Avec plaisir !', L('With pleasure!', 'Rất sẵn lòng!')],
           ['Pourquoi pas ?', L('Why not?', 'Sao lại không?')], ['Ça dépend.', L('It depends.', 'Còn tùy.')], ['le parc', L('the park', 'công viên')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w04d05-v-e1', 'vocabulary', 'hobbies', L('A friend asks: “Tu aimes le sport ?” You like some sports, not others. You say:', 'Một người bạn hỏi: “Tu aimes le sport ?” Bạn thích vài môn, không thích vài môn. Bạn nói:'), ['Avec plaisir !', 'Bonne idée !', 'Ça dépend.'], 2,
          L('Ça dépend. — it depends.', 'Ça dépend. — còn tùy.')),
      ],
    },
    {
      id: 'w04d05-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 9, 60: 12 }, outcomes: ['o-ask-likes', 'o-suggest'],
      title: L('Grammar: asking and suggesting', 'Ngữ pháp: hỏi và rủ'),
      grammarTopic: { id: 'g-on-suggestions', level: 'a1', title: L('Asking about likes; suggestions with on + verb', 'Hỏi về sở thích; rủ rê với on + động từ') },
      steps: [
        info('w04d05-g-i1', L('Asking about likes', 'Hỏi về sở thích'), [
          { t: 'objective', text: L('By the end of this lesson you can ask someone about their free time and invite them to do something.', 'Cuối bài, bạn có thể hỏi ai đó về thời gian rảnh và rủ họ làm gì đó.') },
          { t: 'patterns', rows: [
            ['Tu aimes le cinéma ?', L('to a friend: tu + -es', 'với bạn bè: tu + -es'), L('Do you like the cinema?', 'Bạn có thích điện ảnh không?')],
            ['Vous aimez la musique ?', L('polite: vous + -ez', 'lịch sự: vous + -ez'), L('Do you like music?', 'Ông/bà có thích âm nhạc không?')],
            ['Qu’est-ce que tu aimes faire ?', L('an open question', 'câu hỏi mở'), L('What do you like doing?', 'Bạn thích làm gì?')],
            ['Oui, beaucoup ! / Oui, j’adore ! / Ça dépend.', L('answers', 'câu trả lời'), L('Yes, a lot! / Yes, I love it! / It depends.', 'Có, rất thích! / Có, mê lắm! / Còn tùy.')]] },
          { t: 'tip', text: L('A yes/no question can be a statement with a rising voice at the end: Tu aimes le cinéma ?', 'Câu hỏi có/không có thể là một câu kể với giọng lên cao ở cuối: Tu aimes le cinéma ?') },
        ]),
        info('w04d05-g-i2', L('Suggestions with on', 'Rủ rê với on'), [
          { t: 'p', text: L('In everyday French, on + verb with a rising voice is the easiest way to suggest something: On regarde un film ? = Shall we watch a film? The verb takes the il / elle form.', 'Trong tiếng Pháp hằng ngày, on + động từ với giọng lên cao là cách đơn giản nhất để rủ ai đó: On regarde un film ? = Mình xem phim nhé? Động từ chia như với il / elle.') },
          { t: 'examples', rows: [
            ['On mange ensemble ?', L('Shall we eat together?', 'Mình ăn cùng nhau nhé?')],
            ['On danse ?', L('Shall we dance?', 'Mình nhảy nhé?')],
            ['On joue au football dans le parc ?', L('Shall we play football in the park?', 'Mình chơi bóng đá trong công viên nhé?')]] },
          { t: 'p', text: L('To say yes: D’accord ! — Bonne idée ! — Avec plaisir ! — Pourquoi pas ? To say no politely for now: Désolé(e), je travaille. (You will learn negation in week 7.)', 'Để nhận lời: D’accord ! — Bonne idée ! — Avec plaisir ! — Pourquoi pas ? Để từ chối lịch sự lúc này: Désolé(e), je travaille. (Bạn sẽ học câu phủ định ở tuần 7.)') },
          { t: 'mistakes', rows: [
            ['On regardons un film ?', 'On regarde un film ?', L('on takes the il / elle form, not the nous form.', 'on chia như il / elle, không chia như nous.')],
            ['Tu aimez le cinéma ?', 'Tu aimes le cinéma ?', L('tu → -es; vous → -ez.', 'tu → -es; vous → -ez.')]] },
        ]),
        mcq('w04d05-g-e1', 'grammar', 'hobbies', L('Your friend says: “On regarde un film ?” You agree:', 'Bạn của bạn nói: “On regarde un film ?” Bạn đồng ý:'), ['Enchanté !', 'Bonne idée !', 'Pardon ?'], 1,
          L('Bonne idée ! accepts a suggestion.', 'Bonne idée ! là cách nhận lời rủ.')),
        mcq('w04d05-g-e2', 'grammar', 'tu-vous', L('You ask your teacher, Mme Dubois:', 'Bạn hỏi cô giáo của bạn, bà Dubois:'), ['Vous aimez le cinéma ?', 'Tu aimes le cinéma ?'], 0,
          L('With a teacher, use vous: Vous aimez… ?', 'Với giáo viên, dùng vous: Vous aimez… ?')),
        mcq('w04d05-g-e3', 'grammar', 'er-verbs', L('On ___ au football ?', 'On ___ au football ?'), ['jouons', 'joue', 'jouent'], 1, L('on joue — the il / elle form.', 'on joue — dạng của il / elle.')),
        text('w04d05-g-e4', 'grammar', 'er-verbs', L('Translate: “Shall we eat together?”', 'Dịch: “Mình ăn cùng nhau nhé?”'), ['On mange ensemble ?', 'Est-ce qu’on mange ensemble ?'], L('On mange ensemble ? — on + il form, rising voice.', 'On mange ensemble ? — on + dạng của il, giọng lên cao.')),
        order('w04d05-g-e5', 'grammar', 'hobbies', L('Put the words in order: “What do you like doing?”', 'Sắp xếp các từ: “Bạn thích làm gì?”'),
          ['Qu’est-ce', 'que', 'tu', 'aimes', 'faire', '?'], L('Qu’est-ce que tu aimes faire ?', 'Qu’est-ce que tu aimes faire ?'), ['faire', 'tu', '?', 'Qu’est-ce', 'aimes', 'que']),
        text('w04d05-g-e6', 'grammar', 'er-verbs', L('Complete with aimer (polite): Vous ___ danser ?', 'Hoàn thành với aimer (lịch sự): Vous ___ danser ?'), ['aimez'], L('vous aimez.', 'vous aimez.'), { frame: 'Vous ___ danser ?' }),
        mcq('w04d05-g-e7', 'listening', 'liaison', L('Listen. Which do you hear?', 'Nghe. Bạn nghe thấy gì?'), ['Vous avez', 'Vous aimez'], 1,
          L('[vu.z‿e.me]: vous aimez. Vous avez is [vu.z‿a.ve].', '[vu.z‿e.me]: vous aimez. Vous avez là [vu.z‿a.ve].'), { audio: 'Vous aimez danser ?' }),
      ],
    },
    {
      id: 'w04d05-listen', type: 'listening', skill: 'listening', minutes: { 45: 9, 60: 12 }, outcomes: ['o-chat-free', 'o-suggest'],
      title: L('Listening: a language exchange', 'Nghe: buổi trao đổi ngôn ngữ'),
      steps: [
        { id: 'w04d05-l-d1', kind: 'dialogue', heading: L('Linh and Bastien', 'Linh và Bastien'), context: L('Linh meets Bastien, her language-exchange partner, in a café.', 'Linh gặp Bastien, bạn trao đổi ngôn ngữ của cô, ở một quán cà phê.'), lines: [
          { sp: 'Bastien', fr: 'Alors, Linh, qu’est-ce que tu aimes faire ?', en: 'So, Linh, what do you like doing?', vi: 'Thế, Linh thích làm gì?' },
          { sp: 'Linh', fr: 'J’aime beaucoup le cinéma et la musique. Et toi ?', en: 'I really like the cinema and music. And you?', vi: 'Mình rất thích điện ảnh và âm nhạc. Còn bạn?' },
          { sp: 'Bastien', fr: 'Moi, j’adore cuisiner. Tu aimes la cuisine française ?', en: 'Me, I love cooking. Do you like French food?', vi: 'Mình thì mê nấu ăn. Bạn có thích món Pháp không?' },
          { sp: 'Linh', fr: 'Ça dépend… Mais j’adore le fromage !', en: 'It depends… But I love cheese!', vi: 'Còn tùy… Nhưng mình mê phô mai!' },
          { sp: 'Bastien', fr: 'On regarde un film français ce week-end ?', en: 'Shall we watch a French film this weekend?', vi: 'Cuối tuần này mình xem một bộ phim Pháp nhé?' },
          { sp: 'Linh', fr: 'Bonne idée ! Et après, on mange au restaurant ?', en: 'Good idea! And afterwards, shall we eat at a restaurant?', vi: 'Ý hay đấy! Rồi sau đó mình đi ăn nhà hàng nhé?' },
          { sp: 'Bastien', fr: 'Avec plaisir !', en: 'I’d love to!', vi: 'Rất sẵn lòng!' }],
          glossary: [['le fromage', L('cheese', 'phô mai')], ['ce week-end', L('this weekend', 'cuối tuần này')], ['après', L('after, afterwards', 'sau, sau đó')]] },
        mcq('w04d05-l-q1', 'listening', 'likes', L('What does Linh really like?', 'Linh rất thích gì?'), ['Cooking and sport', 'The cinema and music', 'Football'], 1,
          L('J’aime beaucoup le cinéma et la musique.', 'J’aime beaucoup le cinéma et la musique.'), { optionsVi: ['Nấu ăn và thể thao', 'Điện ảnh và âm nhạc', 'Bóng đá'] }),
        mcq('w04d05-l-q2', 'listening', 'hobbies', L('What does Bastien suggest?', 'Bastien rủ gì?'), ['Watching a French film this weekend', 'Cooking together tonight', 'Dancing in the park'], 0,
          L('On regarde un film français ce week-end ?', 'On regarde un film français ce week-end ?'), { optionsVi: ['Xem một bộ phim Pháp cuối tuần này', 'Cùng nấu ăn tối nay', 'Nhảy trong công viên'] }),
        mcq('w04d05-l-q3', 'listening', 'likes', L('Does Linh like French food?', 'Linh có thích món Pháp không?'), ['Yes, everything', 'She hates it', 'It depends, but she loves cheese'], 2,
          L('Ça dépend… Mais j’adore le fromage !', 'Ça dépend… Mais j’adore le fromage !'), { optionsVi: ['Có, thích tất cả', 'Cô ấy ghét', 'Còn tùy, nhưng cô ấy mê phô mai'] }),
        { id: 'w04d05-l-rep', kind: 'repeat', heading: L('Listen and repeat: questions and answers', 'Nghe và nhắc lại: câu hỏi và câu trả lời'), items: [
          { fr: 'Tu aimes le cinéma ?', ipa: 'ty ɛm lə si.ne.ma' },
          { fr: 'Qu’est-ce que tu aimes faire ?', ipa: 'kɛs.kə ty ɛm fɛʁ' },
          { fr: 'On regarde un film ?', ipa: 'ɔ̃ ʁə.ɡaʁ.d‿ɛ̃ film' },
          { fr: 'Bonne idée !', ipa: 'bɔ.n‿i.de' },
          { fr: 'Avec plaisir !', ipa: 'a.vɛk plɛ.ziʁ' }] },
        dictation('w04d05-l-dict1', 'On regarde un film ?', L('on + regarde (il form). The question mark has a space before it in French.', 'on + regarde (dạng của il). Trong tiếng Pháp, trước dấu chấm hỏi có khoảng trắng.')),
      ],
    },
    {
      id: 'w04d05-speak', type: 'production', skill: 'speaking', minutes: { 45: 14, 60: 18 }, outcomes: ['o-chat-free', 'o-ask-likes', 'o-suggest'],
      title: L('Speaking: role-plays', 'Nói: đóng vai'),
      steps: [
        { id: 'w04d05-s1', kind: 'speak', skill: 'speaking', prompt: L('A classmate tells you what they like. Say what you like, then ask what they like doing at the weekend.', 'Một bạn cùng lớp nói họ thích gì. Hãy nói bạn thích gì, rồi hỏi họ thích làm gì vào cuối tuần.'),
          question: 'Moi, j’adore le sport. Et toi ?', reference: 'Moi, j’aime beaucoup la musique. Qu’est-ce que tu aimes faire le week-end ?' },
        { id: 'w04d05-s2', kind: 'speak', skill: 'speaking', prompt: L('Your friend is staying at home this evening. Suggest watching a film together.', 'Bạn của bạn ở nhà tối nay. Hãy rủ cùng xem phim.'),
          question: 'Je reste à la maison ce soir.', reference: 'On regarde un film ensemble ?' },
        { id: 'w04d05-s3', kind: 'speak', skill: 'speaking', prompt: L('A friend invites you to a Vietnamese restaurant. Accept warmly.', 'Một người bạn mời bạn đến nhà hàng Việt. Hãy nhận lời một cách nhiệt tình.'),
          question: 'On mange au restaurant vietnamien ?', reference: 'Bonne idée ! Avec plaisir !' },
        { id: 'w04d05-s4', kind: 'speak', skill: 'speaking', optional45: true, prompt: L('In class, Mme Dubois asks if you have a question. Ask her politely if she likes French cinema.', 'Trong lớp, bà Dubois hỏi bạn có câu hỏi nào không. Hãy hỏi lịch sự xem bà có thích điện ảnh Pháp không.'),
          question: 'Vous avez une question ?', reference: 'Oui, madame. Vous aimez le cinéma français ?' },
      ],
    },
    {
      id: 'w04d05-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 7, 60: 10 }, outcomes: ['o-suggest', 'o-ask-likes'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        mcq('w04d05-c1', 'grammar', 'er-verbs', L('Which sentence is a suggestion (“Shall we…?”)?', 'Câu nào là lời rủ (“Mình… nhé?”)?'), ['Nous dansons.', 'On danse ?', 'Ils dansent.'], 1,
          L('On danse ? — on + verb with a rising voice.', 'On danse ? — on + động từ với giọng lên cao.')),
        text('w04d05-c2', 'grammar', 'likes', L('Translate: “Do you (tu) like the cinema?”', 'Dịch: “Bạn có thích điện ảnh không?” (tu)'), ['Tu aimes le cinéma ?', 'Est-ce que tu aimes le cinéma ?', 'Aimes-tu le cinéma ?'], L('Tu aimes le cinéma ? (Also correct: Est-ce que tu aimes le cinéma ? and, more formal, Aimes-tu le cinéma ?)', 'Tu aimes le cinéma ? (Cũng đúng: Est-ce que tu aimes le cinéma ? và, trang trọng hơn, Aimes-tu le cinéma ?)')),
        mcq('w04d05-c3', 'grammar', 'word-order', L('Review from day 4: choose the correct sentence.', 'Ôn ngày 4: chọn câu đúng.'), ['Nous jouons souvent au football.', 'Nous souvent jouons au football.'], 0, L('souvent after the verb.', 'souvent sau động từ.')),
      ],
    },
  ],
};

day.provenance.created = '2026-11-30';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-11-30', by: 'Claude (AI acting as French teacher) + automated QA', notes: 'Answer positions rebalanced (60% → 50%); tùy (modern tone placement, as elsewhere in the course) added to the spell-check allow list. No language corrections needed.' };

require('./_culture')(day);
module.exports = day;
