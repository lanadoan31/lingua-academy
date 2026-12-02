// Week 18 · Day 5 — Speaking: opinions, agreeing and disagreeing with comparisons. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-amonavis', fr: 'à mon avis', pos: 'phrase', ipa: 'a mɔ̃.n‿a.vi', en: 'in my opinion', vi: 'theo tôi, theo ý tôi',
    ex: { fr: 'À mon avis, le printemps est la plus belle saison.', en: 'In my opinion, spring is the most beautiful season.', vi: 'Theo tôi, mùa xuân là mùa đẹp nhất.' }, note: L('un avis = an opinion (week 13). À ton avis ? = what do you think?', 'un avis = ý kiến (tuần 13). À ton avis ? = cậu thấy sao?') },
  { id: 'v-etredaccord', fr: 'être d’accord (avec)', pos: 'phrase', ipa: 'ɛtʁ da.kɔʁ', en: 'to agree (with)', vi: 'đồng ý (với)',
    ex: { fr: 'Je suis d’accord avec toi.', en: 'I agree with you.', vi: 'Tôi đồng ý với cậu.' }, note: L('You know D’accord ! (OK, week 11) — here it is a full verb phrase.', 'Bạn đã biết D’accord ! (OK, tuần 11) — ở đây là cả một cụm động từ.') },
  { id: 'v-avoirraison', fr: 'avoir raison', pos: 'phrase', ipa: 'a.vwaʁ ʁɛ.zɔ̃', en: 'to be right', vi: 'nói đúng, có lý',
    ex: { fr: 'Tu as raison : le train est plus pratique.', en: 'You’re right: the train is more practical.', vi: 'Cậu nói đúng: tàu hỏa tiện hơn.' }, note: L('With avoir, like avoir faim.', 'Dùng với avoir, như avoir faim.') },
  { id: 'v-avoirtort', fr: 'avoir tort', pos: 'phrase', ipa: 'a.vwaʁ tɔʁ', en: 'to be wrong', vi: 'sai, nhầm',
    ex: { fr: 'Désolé, mais tu as tort !', en: 'Sorry, but you’re wrong!', vi: 'Xin lỗi, nhưng cậu sai rồi!' }, note: L('Softer: Je ne suis pas d’accord.', 'Nhẹ nhàng hơn: Je ne suis pas d’accord.') },
  { id: 'v-prefere', fr: 'préféré / préférée', pos: 'adjective', ipa: 'pʁe.fe.ʁe', en: 'favourite', vi: 'ưa thích nhất',
    ex: { fr: 'C’est ma saison préférée.', en: 'It’s my favourite season.', vi: 'Đó là mùa tôi thích nhất.' }, note: L('From préférer (week 10).', 'Từ préférer (tuần 10).') },
  { id: 'v-nager', fr: 'nager', pos: 'verb', ipa: 'na.ʒe', en: 'to swim', vi: 'bơi',
    ex: { fr: 'À la mer, on nage tous les matins.', en: 'At the seaside we swim every morning.', vi: 'Ở biển, sáng nào chúng tôi cũng bơi.' }, note: L('Spelling like manger: nous nageons, je nageais.', 'Chính tả như manger: nous nageons, je nageais.') },
  { id: 'v-parexemple', fr: 'par exemple', pos: 'phrase', ipa: 'paʁ ɛg.zɑ̃pl', en: 'for example', vi: 'ví dụ',
    ex: { fr: 'La montagne est plus calme : par exemple, pas de circulation !', en: 'The mountains are calmer: for example, no traffic!', vi: 'Vùng núi yên tĩnh hơn: ví dụ, không có xe cộ!' }, note: null },
  { id: 'v-avoirlair', fr: 'avoir l’air (+ adjectif)', pos: 'phrase', ipa: 'a.vwaʁ lɛʁ', en: 'to look, to seem', vi: 'trông có vẻ',
    ex: { fr: 'Tu as l’air fatigué aujourd’hui.', en: 'You look tired today.', vi: 'Hôm nay trông cậu có vẻ mệt.' }, note: L('You heard it in week 17: Tu as l’air fatigué.', 'Bạn đã nghe nó ở tuần 17: Tu as l’air fatigué.') },
];

const day = {
  ...meta(18, 5, 'a2', L('In my opinion: friendly debates', 'Theo tôi: tranh luận thân thiện')),
  prerequisites: ['fr-a2-w18-d04'],
  outcomes: [
    { id: 'o-give-opinion', ...L('Give an opinion with a comparison: à mon avis, la mer est plus belle que la montagne.', 'Nêu ý kiến kèm so sánh: à mon avis, la mer est plus belle que la montagne.') },
    { id: 'o-agree-disagree', ...L('Agree and disagree politely: tu as raison, je ne suis pas d’accord, moi aussi / moi non plus.', 'Đồng ý và không đồng ý một cách lịch sự: tu as raison, je ne suis pas d’accord, moi aussi / moi non plus.') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w18d05-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 6, 60: 8 }, outcomes: ['o-agree-disagree'],
      title: L('New words: opinions', 'Từ mới: ý kiến'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w18d05-v-match', 'vocabulary', 'opinions', L('Match each expression with its meaning.', 'Nối mỗi cách nói với nghĩa của nó.'),
          [['à mon avis', L('in my opinion', 'theo tôi')], ['être d’accord', L('to agree', 'đồng ý')], ['avoir raison', L('to be right', 'nói đúng')],
           ['avoir tort', L('to be wrong', 'sai')], ['par exemple', L('for example', 'ví dụ')], ['avoir l’air', L('to look, to seem', 'trông có vẻ')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w18d05-v-e1', 'vocabulary', 'opinions', L('« Je n’aime pas le froid. » You agree:', '« Je n’aime pas le froid. » Bạn đồng tình:'), ['Moi aussi !', 'Moi non plus !', 'Tu as tort !'], 1, L('After a negative: moi non plus.', 'Sau câu phủ định: moi non plus.')),
      ],
    },
    {
      id: 'w18d05-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 9, 60: 12 }, outcomes: ['o-agree-disagree'],
      title: L('Grammar: agreeing without fighting', 'Ngữ pháp: đồng ý mà không cãi nhau'),
      grammarTopic: { id: 'g-opinions', level: 'a2', title: L('Giving opinions; agreeing and disagreeing', 'Nêu ý kiến; đồng ý và không đồng ý') },
      steps: [
        info('w18d05-g-i1', L('The debate toolbox', 'Hộp công cụ tranh luận'), [
          { t: 'p', text: L('Open with your opinion: À mon avis… · Moi, je préfère… · Pour moi… Then compare (weeks 18!): …est plus calme que… Agree: Tu as raison. / Je suis d’accord (avec toi). / C’est vrai. Disagree politely: Je ne suis pas d’accord. / C’est vrai, mais… Echo: Moi aussi (after a positive), Moi non plus (after a negative).', 'Mở đầu bằng ý kiến của bạn: À mon avis… · Moi, je préfère… · Pour moi… Rồi so sánh (tuần 18!): …est plus calme que… Đồng ý: Tu as raison. / Je suis d’accord (avec toi). / C’est vrai. Không đồng ý lịch sự: Je ne suis pas d’accord. / C’est vrai, mais… Hưởng ứng: Moi aussi (sau câu khẳng định), Moi non plus (sau câu phủ định).') },
          { t: 'tip', text: L('Soften a disagreement with a concession: C’est vrai, la mer est belle, mais la montagne est plus tranquille.', 'Làm mềm sự phản đối bằng một nhượng bộ: C’est vrai, la mer est belle, mais la montagne est plus tranquille.') },
          { t: 'examples', rows: [
            ['À mon avis, le vélo est plus pratique que la voiture en ville.', L('In my opinion, a bike is more practical than a car in town.', 'Theo tôi, ở thành phố xe đạp tiện hơn ô tô.')],
            ['Tu as raison, mais le bus est moins fatigant !', L('You’re right, but the bus is less tiring!', 'Cậu nói đúng, nhưng xe buýt đỡ mệt hơn!')],
            ['J’adore l’été. — Moi aussi !', L('I love summer. — Me too!', 'Tôi mê mùa hè. — Tôi cũng vậy!')]] },
        ]),
        mcq('w18d05-g-e1', 'grammar', 'opinions', L('« L’hiver est la meilleure saison ! » You disagree politely:', '« L’hiver est la meilleure saison ! » Bạn phản đối lịch sự:'), ['Tu as tort !', 'Je ne suis pas d’accord : à mon avis, l’été est mieux… euh, meilleur !', 'Non.'], 1, L('Je ne suis pas d’accord + your opinion.', 'Je ne suis pas d’accord + ý kiến của bạn.')),
        mcq('w18d05-g-e2', 'grammar', 'opinions', L('« Je ne me lève jamais avant 10 h le dimanche. » Same for you:', '« Je ne me lève jamais avant 10 h le dimanche. » Bạn cũng vậy:'), ['Moi non plus.', 'Moi aussi.', 'J’ai raison.'], 0, L('A negative sentence → moi non plus (week 7).', 'Câu phủ định → moi non plus (tuần 7).')),
        text('w18d05-g-e3', 'grammar', 'opinions', L('Complete: Tu as ___ : le métro est plus rapide.', 'Hoàn thành: Tu as ___ : le métro est plus rapide.'), ['raison'], L('avoir raison = to be right.', 'avoir raison = nói đúng.'), { frame: 'Tu as ___ : le métro est plus rapide.' }),
        mcq('w18d05-g-e4', 'grammar', 'opinions', L('Start a concession:', 'Mở đầu một nhượng bộ:'), ['C’est vrai, mais…', 'Moi non plus…', 'Par exemple…'], 0, L('C’est vrai, mais… = true, but…', 'C’est vrai, mais… = đúng, nhưng…')),
        text('w18d05-g-e5', 'grammar', 'opinions', L('Complete: À mon ___, la montagne est plus belle en hiver.', 'Hoàn thành: À mon ___, la montagne est plus belle en hiver.'), ['avis'], L('à mon avis.', 'à mon avis.'), { frame: 'À mon ___, la montagne est plus belle en hiver.' }),
      ],
    },
    {
      id: 'w18d05-pron', type: 'pronunciation', skill: 'pronunciation', minutes: { 45: 9, 60: 12 }, outcomes: ['o-give-opinion'],
      title: L('Pronunciation: Moi, je…', 'Phát âm: Moi, je…'),
      steps: [
        info('w18d05-p-i1', L('Stress your opinion', 'Nhấn mạnh ý kiến của bạn'), [
          { t: 'p', text: L('French puts the speaker in front with a strong moi [mwa] and a little pause: Moi, je préfère la mer. Toi, tu préfères la montagne. Listen for the liaison in vous avez raison [vu.za.ve] and à mon avis [a mɔ̃.na.vi].', 'Tiếng Pháp đưa người nói lên trước bằng moi [mwa] nhấn mạnh và một quãng ngắt nhỏ: Moi, je préfère la mer. Toi, tu préfères la montagne. Hãy nghe nối âm trong vous avez raison [vu.za.ve] và à mon avis [a mɔ̃.na.vi].') },
          { t: 'tip', text: L('Say the ladder: d’accord [da.kɔʁ] · pas d’accord · je ne suis pas d’accord — the key word is the last one.', 'Hãy đọc chuỗi: d’accord [da.kɔʁ] · pas d’accord · je ne suis pas d’accord — từ khóa nằm ở cuối.') },
        ]),
        mcq('w18d05-p-e1', 'pronunciation', 'opinions', L('Listen. Does she agree?', 'Nghe. Cô ấy có đồng ý không?'), ['Yes', 'No'], 1, L('Je ne suis pas d’accord: no.', 'Je ne suis pas d’accord: không.'), { audio: 'Je ne suis pas d’accord avec toi.', optionsVi: ['Có', 'Không'] }),
        mcq('w18d05-p-e2', 'pronunciation', 'opinions', L('Listen. Moi aussi or moi non plus?', 'Nghe. Moi aussi hay moi non plus?'), ['Moi aussi', 'Moi non plus'], 1, L('You hear non plus at the end.', 'Bạn nghe thấy non plus ở cuối.'), { audio: 'Moi non plus, je n’aime pas le froid.' }),
        mcq('w18d05-p-e3', 'pronunciation', 'opinions', L('Listen. Where is the liaison?', 'Nghe. Nối âm ở đâu?'), ['vous avez [z]', 'pas d’accord [z]'], 0, L('vous avez: [vu.za.ve].', 'vous avez: [vu.za.ve].'), { audio: 'Vous avez raison, madame.' }),
        dictation('w18d05-p-dict1', 'À mon avis, tu as raison.', L('à mon avis; tu as raison.', 'à mon avis; tu as raison.')),
      ],
    },
    {
      id: 'w18d05-speak', type: 'speaking', skill: 'speaking', minutes: { 45: 14, 60: 18 }, outcomes: ['o-give-opinion', 'o-agree-disagree'],
      title: L('Speaking: sea or mountains?', 'Nói: biển hay núi?'),
      steps: [
        { id: 'w18d05-s-model', kind: 'dialogue', heading: L('Mer ou montagne ?', 'Mer ou montagne ?'), context: L('Thursday exchange at the café. Linh and Bastien plan an imaginary holiday — and disagree.', 'Buổi trao đổi thứ năm ở quán cà phê. Linh và Bastien lên kế hoạch cho một kỳ nghỉ tưởng tượng — và bất đồng.'), lines: [
          { sp: 'Bastien', fr: 'Pour les vacances idéales : la montagne ! C’est plus tranquille que la mer, et l’air est meilleur.', en: 'For the ideal holiday: the mountains! It’s quieter than the sea, and the air is better.', vi: 'Kỳ nghỉ lý tưởng à: vùng núi! Yên tĩnh hơn biển, không khí lại trong lành hơn.' },
          { sp: 'Linh', fr: 'C’est vrai, mais la mer est plus belle, à mon avis. Et on fait plus de choses : on nage, on se promène…', en: 'True, but the sea is more beautiful, in my opinion. And you do more things: you swim, you walk…', vi: 'Đúng thế, nhưng theo em biển đẹp hơn. Và làm được nhiều thứ hơn: bơi này, đi dạo này…' },
          { sp: 'Bastien', fr: 'On se promène aussi bien à la montagne ! Et il y a moins de monde.', en: 'You can walk just as well in the mountains! And there are fewer people.', vi: 'Ở núi cũng đi dạo được vậy! Mà lại ít người hơn.' },
          { sp: 'Linh', fr: 'Tu as raison pour le monde… Mais moi, je viens de Hanoï : la plage de Đà Nẵng est l’endroit le plus beau du monde !', en: 'You’re right about the crowds… But I’m from Hanoi: the beach at Da Nang is the most beautiful place in the world!', vi: 'Về khoản đông người thì anh nói đúng… Nhưng em là người Hà Nội: bãi biển Đà Nẵng là nơi đẹp nhất thế giới!' },
          { sp: 'Bastien', fr: 'D’accord, d’accord ! Alors : une semaine à la mer, une semaine à la montagne. Tout le monde a raison !', en: 'OK, OK! So: one week at the sea, one week in the mountains. Everyone is right!', vi: 'Được rồi, được rồi! Vậy thì: một tuần ở biển, một tuần ở núi. Ai cũng đúng!' }],
          glossary: [['nager', L('to swim', 'bơi')], ['l’air', L('the air', 'không khí')], ['idéal / idéale', L('ideal', 'lý tưởng')]] },
        mcq('w18d05-s-q1', 'listening', 'opinions', L('Why does Bastien prefer the mountains?', 'Vì sao Bastien thích vùng núi hơn?'), ['Quieter and better air', 'More beautiful', 'More things to do'], 0, L('plus tranquille… l’air est meilleur.', 'plus tranquille… l’air est meilleur.'), { optionsVi: ['Yên tĩnh hơn và không khí tốt hơn', 'Đẹp hơn', 'Nhiều hoạt động hơn'] }),
        mcq('w18d05-s-q2', 'listening', 'opinions', L('How does Linh soften her disagreement?', 'Linh làm mềm sự phản đối thế nào?'), ['Tu as tort !', 'C’est vrai, mais…', 'Non, non, non.'], 1, L('C’est vrai, mais… then her opinion.', 'C’est vrai, mais… rồi nêu ý kiến.'), { optionsVi: ['Tu as tort !', 'C’est vrai, mais…', 'Non, non, non.'] }),
        { id: 'w18d05-s1', kind: 'speak', skill: 'speaking',
          prompt: L('Your friend says the city is better than the countryside. Disagree politely with one concession and one comparison.', 'Bạn của bạn nói thành phố tốt hơn nông thôn. Hãy phản đối lịch sự với một nhượng bộ và một so sánh.'),
          question: 'La ville, c’est mieux que la campagne, non ?', reference: 'C’est vrai, il y a plus de choses en ville. Mais à mon avis, la campagne est plus tranquille, et l’air est meilleur. Et le week-end, on se repose mieux !' },
        { id: 'w18d05-s2', kind: 'speak', skill: 'speaking',
          prompt: L('Agree with your friend and add an example.', 'Đồng tình với bạn của bạn và thêm một ví dụ.'),
          question: 'Le train est plus agréable que l’avion, à mon avis.', reference: 'Je suis d’accord avec toi ! Par exemple, dans le train, on peut se promener, et les gares sont au centre-ville. Tu as raison.' },
        { id: 'w18d05-s3', kind: 'speak', skill: 'speaking', optional45: true,
          prompt: L('Give your favourite season and compare it with another, in three sentences.', 'Nêu mùa bạn thích nhất và so sánh với một mùa khác, trong ba câu.'),
          question: 'C’est quoi, ta saison préférée ?', reference: 'Ma saison préférée, c’est l’automne. Il fait moins chaud qu’en été, et les parcs sont les plus beaux. Et à mon avis, c’est la meilleure saison pour lire !' },
      ],
    },
    {
      id: 'w18d05-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 7, 60: 10 }, outcomes: ['o-agree-disagree'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        mcq('w18d05-c1', 'grammar', 'opinions', L('« J’adore les crêpes ! » — Same for you:', '« J’adore les crêpes ! » — Bạn cũng vậy:'), ['Moi non plus !', 'Tu as tort !', 'Moi aussi !'], 2, L('A positive sentence → moi aussi.', 'Câu khẳng định → moi aussi.')),
        text('w18d05-c2', 'grammar', 'opinions', L('Complete: Je suis ___ avec vous, madame.', 'Hoàn thành: Je suis ___ avec vous, madame.'), ['d’accord'], L('être d’accord avec.', 'être d’accord avec.'), { frame: 'Je suis ___ avec vous, madame.' }),
        mcq('w18d05-c3', 'grammar', 'comparisons', L('Review from day 4: C’est … boulangerie du quartier. (bon, superlative)', 'Ôn ngày 4: C’est … boulangerie du quartier. (bon, so sánh nhất)'), ['la meilleure', 'la mieux', 'la plus bonne'], 0, L('la meilleure boulangerie.', 'la meilleure boulangerie.')),
      ],
    },
  ],
};

day.provenance.created = '2026-11-30';

day.provenance.created = '2026-11-30';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-11-30', by: 'Claude (AI acting as French teacher) + automated QA', notes: "moi non plus proposed as new but taught in week 7; replaced with nager. la mer de Đà Nẵng rephrased as la plage de Đà Nẵng. Register check: friendly debate stays in tu between friends; Tu as tort offered only with a softer alternative. Answer positions rebalanced." };

require('./_culture')(day);
module.exports = day;
