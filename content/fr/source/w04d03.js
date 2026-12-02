// Week 4 · Day 3 — Likes and dislikes; reading profiles and messages. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-adorer', fr: 'adorer', pos: 'verb', ipa: 'a.dɔ.ʁe', en: 'to love, to adore', vi: 'rất thích, mê',
    ex: { fr: 'J’adore le cinéma.', en: 'I love the cinema.', vi: 'Tôi rất mê điện ảnh.' },
    note: L('Stronger than aimer for things and activities. With a person, aimer itself means to love: J’aime ma famille.', 'Mạnh hơn aimer khi nói về đồ vật và hoạt động. Với một người, chính aimer đã có nghĩa là yêu thương: J’aime ma famille.') },
  { id: 'v-detester', fr: 'détester', pos: 'verb', ipa: 'de.tɛs.te', en: 'to hate, to detest', vi: 'ghét',
    ex: { fr: 'Il déteste le football.', en: 'He hates football.', vi: 'Anh ấy ghét bóng đá.' }, note: null },
  { id: 'v-manger', fr: 'manger', pos: 'verb', ipa: 'mɑ̃.ʒe', en: 'to eat', vi: 'ăn',
    ex: { fr: 'Nous mangeons au restaurant.', en: 'We eat at the restaurant.', vi: 'Chúng tôi ăn ở nhà hàng.' },
    conj: L('je mange, tu manges, il/elle/on mange, nous mangeons, vous mangez, ils/elles mangent', 'je mange, tu manges, il/elle/on mange, nous mangeons, vous mangez, ils/elles mangent'),
    note: L('nous mangeons keeps an e after g, so the g still sounds [ʒ].', 'nous mangeons giữ chữ e sau g, để g vẫn đọc là [ʒ].') },
  { id: 'v-cuisiner', fr: 'cuisiner', pos: 'verb', ipa: 'kɥi.zi.ne', en: 'to cook', vi: 'nấu ăn',
    ex: { fr: 'Paul cuisine le week-end.', en: 'Paul cooks at the weekend.', vi: 'Paul nấu ăn vào cuối tuần.' }, note: null },
  { id: 'v-voyager', fr: 'voyager', pos: 'verb', ipa: 'vwa.ja.ʒe', en: 'to travel', vi: 'đi du lịch, đi xa',
    ex: { fr: 'Nous voyageons en France.', en: 'We are travelling in France.', vi: 'Chúng tôi đi du lịch ở Pháp.' },
    note: L('Like manger: nous voyageons, with an e after g.', 'Giống manger: nous voyageons, có chữ e sau g.') },
  { id: 'v-weekend', fr: 'week-end', pos: 'noun', gender: 'm', article: 'le', plural: 'week-ends', ipa: 'wi.kɛnd', en: 'weekend', vi: 'cuối tuần',
    ex: { fr: 'Le week-end, je cuisine.', en: 'At the weekend, I cook.', vi: 'Vào cuối tuần, tôi nấu ăn.' },
    note: L('le week-end with no preposition means “at the weekend” or “at weekends”.', 'le week-end không cần giới từ, nghĩa là “vào cuối tuần” hoặc “các dịp cuối tuần”.') },
  { id: 'v-restaurant', fr: 'restaurant', pos: 'noun', gender: 'm', article: 'le', plural: 'restaurants', ipa: 'ʁɛs.to.ʁɑ̃', en: 'restaurant', vi: 'nhà hàng',
    ex: { fr: 'Paul travaille dans un restaurant.', en: 'Paul works in a restaurant.', vi: 'Paul làm việc trong một nhà hàng.' },
    note: L('The final t is silent.', 'Chữ t cuối không đọc.') },
  { id: 'v-cafe', fr: 'café', pos: 'noun', gender: 'm', article: 'le', plural: 'cafés', ipa: 'ka.fe', en: 'coffee; café', vi: 'cà phê; quán cà phê',
    ex: { fr: 'Karim travaille dans un café.', en: 'Karim works in a café.', vi: 'Karim làm việc trong một quán cà phê.' },
    note: L('Un café is both a cup of coffee and the place where you drink it.', 'Un café vừa là một tách cà phê, vừa là nơi bạn uống cà phê.') },
];

const day = {
  ...meta(4, 3, 'a1', L('Likes and dislikes: reading profiles', 'Thích và ghét: đọc hồ sơ giới thiệu')),
  prerequisites: ['fr-a1-w04-d02'],
  outcomes: [
    { id: 'o-likes', ...L('Say what you like, love and hate with aimer, adorer and détester.', 'Nói điều bạn thích, mê và ghét với aimer, adorer và détester.') },
    { id: 'o-like-inf', ...L('Use aimer + le / la / les + noun, and aimer + infinitive.', 'Dùng aimer + le / la / les + danh từ, và aimer + động từ nguyên mẫu.') },
    { id: 'o-read-profile', ...L('Understand a short profile and an informal message about everyday activities.', 'Hiểu một hồ sơ giới thiệu ngắn và một tin nhắn thân mật về hoạt động hằng ngày.') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w04d03-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 6, 60: 8 }, outcomes: ['o-likes'],
      title: L('New words: likes, food and going out', 'Từ mới: sở thích, ăn uống và đi chơi'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w04d03-v-match', 'vocabulary', 'likes', L('Match each word with its meaning.', 'Nối mỗi từ với nghĩa của nó.'),
          [['adorer', L('to love', 'rất thích')], ['détester', L('to hate', 'ghét')], ['manger', L('to eat', 'ăn')],
           ['cuisiner', L('to cook', 'nấu ăn')], ['voyager', L('to travel', 'đi du lịch')], ['le week-end', L('the weekend', 'cuối tuần')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w04d03-v-e1', 'vocabulary', 'places', L('Where does Karim work?', 'Karim làm việc ở đâu?'), ['dans un restaurant', 'dans un café', 'dans un bureau'], 1,
          L('Karim is a waiter in a café (week 2).', 'Karim là người phục vụ trong một quán cà phê (tuần 2).')),
      ],
    },
    {
      id: 'w04d03-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 10, 60: 13 }, outcomes: ['o-likes', 'o-like-inf'],
      title: L('Grammar: aimer + noun or + verb', 'Ngữ pháp: aimer + danh từ hoặc + động từ'),
      grammarTopic: { id: 'g-aimer-infinitive', level: 'a1', title: L('Aimer, adorer, détester + le / la / les or + infinitive', 'Aimer, adorer, détester + le / la / les hoặc + động từ nguyên mẫu') },
      steps: [
        info('w04d03-g-i1', L('Talking about likes', 'Nói về sở thích'), [
          { t: 'objective', text: L('By the end of this lesson you can say what you like and don’t like doing.', 'Cuối bài, bạn có thể nói mình thích và không thích làm gì.') },
          { t: 'patterns', rows: [
            ['J’aime la musique.', L('aimer + le / la / les + noun', 'aimer + le / la / les + danh từ'), L('I like music (in general).', 'Tôi thích âm nhạc (nói chung).')],
            ['J’adore les films français.', L('adorer + les + plural noun', 'adorer + les + danh từ số nhiều'), L('I love French films.', 'Tôi rất mê phim Pháp.')],
            ['Il déteste le sport.', L('détester + le + noun', 'détester + le + danh từ'), L('He hates sport.', 'Anh ấy ghét thể thao.')],
            ['Nous aimons danser.', L('aimer + infinitive', 'aimer + động từ nguyên mẫu'), L('We like dancing / to dance.', 'Chúng tôi thích nhảy.')]] },
          { t: 'tip', text: L('Likes in general take le / la / les — never un / une, and never nothing: J’aime le café, not “J’aime café”.', 'Khi nói thích chung chung, dùng le / la / les — không dùng un / une, và không bỏ mạo từ: J’aime le café, không nói “J’aime café”.') },
          { t: 'p', text: L('When two verbs follow each other, only the first one is conjugated. The second stays in the infinitive (-er): elle aime chanter, vous adorez voyager.', 'Khi hai động từ đi liền nhau, chỉ động từ đầu được chia. Động từ thứ hai giữ nguyên mẫu (-er): elle aime chanter, vous adorez voyager.') },
          { t: 'compare', text: L('English says “I like dancing” with -ing. French uses the infinitive: J’aime danser.', 'Tiếng Anh nói “I like dancing” với -ing. Tiếng Pháp dùng động từ nguyên mẫu: J’aime danser.') },
        ]),
        info('w04d03-g-i2', L('Spelling: manger and voyager with nous', 'Chính tả: manger và voyager với nous'), [
          { t: 'p', text: L('In verbs ending in -ger, the nous form keeps an e before -ons: nous mangeons, nous voyageons. Without it, g + o would sound [ɡ] as in “go”.', 'Ở các động từ đuôi -ger, dạng nous giữ chữ e trước -ons: nous mangeons, nous voyageons. Nếu không có e, g + o sẽ đọc là [ɡ] như trong “go”.') },
          { t: 'mistakes', rows: [
            ['J’aime musique.', 'J’aime la musique.', L('Likes need le / la / les.', 'Sở thích cần le / la / les.')],
            ['J’aime danse.', 'J’aime danser.', L('After aimer, the verb stays in the infinitive.', 'Sau aimer, động từ giữ nguyên mẫu.')],
            ['Nous aimons dansons.', 'Nous aimons danser.', L('Only the first verb is conjugated.', 'Chỉ động từ đầu được chia.')],
            ['Nous mangons.', 'Nous mangeons.', L('Keep the e: -geons.', 'Giữ chữ e: -geons.')]] },
        ]),
        mcq('w04d03-g-e1', 'grammar', 'likes', L('J’aime … musique.', 'J’aime … musique.'), ['une', 'la', 'des'], 1, L('Likes in general: la musique.', 'Thích chung chung: la musique.')),
        mcq('w04d03-g-e2', 'grammar', 'likes', L('Elle aime …', 'Elle aime …'), ['danse', 'dansons', 'danser'], 2, L('aimer + infinitive: elle aime danser.', 'aimer + nguyên mẫu: elle aime danser.')),
        mcq('w04d03-g-e3', 'grammar', 'likes', L('Choose the correct sentence.', 'Chọn câu đúng.'), ['Je déteste le sport.', 'Je déteste sport.', 'Je déteste un sport.'], 0, L('détester + le: je déteste le sport.', 'détester + le: je déteste le sport.')),
        text('w04d03-g-e4', 'grammar', 'er-verbs', L('Complete with manger: Nous ___ au restaurant.', 'Hoàn thành với manger: Nous ___ au restaurant.'), ['mangeons'], L('nous mangeons — keep the e.', 'nous mangeons — giữ chữ e.'), { frame: 'Nous ___ au restaurant.' }),
        text('w04d03-g-e5', 'grammar', 'er-verbs', L('Complete with voyager: Nous ___ en France.', 'Hoàn thành với voyager: Nous ___ en France.'), ['voyageons'], L('nous voyageons — like mangeons.', 'nous voyageons — giống mangeons.'), { frame: 'Nous ___ en France.' }),
        text('w04d03-g-e6', 'grammar', 'likes', L('Translate: “I love cooking.”', 'Dịch: “Tôi rất thích nấu ăn.”'), ['J’adore cuisiner.', 'J’aime cuisiner.', 'J’aime beaucoup cuisiner.'], L('J’adore cuisiner. — the second verb stays in the infinitive.', 'J’adore cuisiner. — động từ thứ hai giữ nguyên mẫu.')),
        text('w04d03-g-e7', 'grammar', 'likes', L('Translate: “We like the cinema.”', 'Dịch: “Chúng tôi thích điện ảnh.”'), ['Nous aimons le cinéma.', 'On aime le cinéma.'], L('Nous aimons le cinéma. (On aime le cinéma is also correct.)', 'Nous aimons le cinéma. (On aime le cinéma cũng đúng.)')),
        order('w04d03-g-e8', 'grammar', 'likes', L('Put the words in order: “She likes watching television.”', 'Sắp xếp các từ: “Cô ấy thích xem ti vi.”'),
          ['Elle', 'aime', 'regarder', 'la', 'télévision'], L('Elle aime regarder la télévision.', 'Elle aime regarder la télévision.'), ['regarder', 'la', 'Elle', 'télévision', 'aime']),
        mcq('w04d03-g-e9', 'listening', 'liaison', L('Listen. One person or several?', 'Nghe. Một người hay nhiều người?'), ['one (il)', 'several (ils)'], 1,
          L('[il.z‿a.dɔʁ]: the [z] means ils adorent.', '[il.z‿a.dɔʁ]: âm [z] cho biết ils adorent.'), { audio: 'Ils adorent voyager.', optionsVi: ['một người (il)', 'nhiều người (ils)'] }),
      ],
    },
    {
      id: 'w04d03-read', type: 'reading', skill: 'reading', minutes: { 45: 17, 60: 22 }, outcomes: ['o-read-profile', 'o-likes'],
      title: L('Reading: a profile and a message', 'Đọc: một hồ sơ và một tin nhắn'),
      steps: [
        info('w04d03-r-i1', L('Reading strategy: find the verbs', 'Chiến lược đọc: tìm động từ'), [
          { t: 'p', text: L('Before reading every word, find the verbs. In these texts most verbs end in -e, -ons, -ez or -ent: they tell you who does what. Then look at the words after aime, adore and déteste.', 'Trước khi đọc từng chữ, hãy tìm các động từ. Trong các bài này, phần lớn động từ kết thúc bằng -e, -ons, -ez hoặc -ent: chúng cho biết ai làm gì. Sau đó nhìn các từ đứng sau aime, adore và déteste.') },
          { t: 'p', text: L('Linh found her language-exchange partner, Bastien, on the Tandem Lyon website. The first text is his profile. The second is a message from Sofia to Mei, who visited the free room in her flat-share.', 'Linh tìm được bạn trao đổi ngôn ngữ, Bastien, trên trang Tandem Lyon. Bài đầu là hồ sơ của anh ấy. Bài thứ hai là tin nhắn của Sofia gửi Mei, người đã đến xem phòng trống ở căn hộ ở ghép của cô.') },
          { t: 'tip', text: L('Tap an underlined word to see its meaning and save it to your flashcards.', 'Chạm vào từ được gạch chân để xem nghĩa và lưu vào thẻ từ.') },
        ]),
        { id: 'w04d03-r-t1', kind: 'reading', heading: L('Profil — Tandem Lyon', 'Profil — Tandem Lyon'), words: 69, origin: 'original',
          paras: [
            'Bonjour ! Je m’appelle Bastien. J’ai vingt-deux ans et j’habite à Lyon. Je suis étudiant en architecture.',
            'Ma grand-mère est vietnamienne, {{alors|a-alors}} j’étudie le vietnamien. J’adore la cuisine vietnamienne : le {{phở|a-pho}}, les {{nems|a-nems}}… Je cuisine le week-end !',
            'J’aime aussi le cinéma et la musique. Je déteste le sport à la télévision.',
            'Je cherche un ou une {{partenaire|a-partenaire}} pour parler vietnamien et français. À bientôt !'],
          annotations: {
            'a-alors': { fr: 'alors', en: 'so, therefore', vi: 'vì vậy, cho nên', note: null },
            'a-pho': { fr: 'le phở', en: 'pho (Vietnamese noodle soup)', vi: 'phở', note: null },
            'a-nems': { fr: 'les nems', en: 'Vietnamese fried spring rolls', vi: 'nem rán, chả giò', note: L('In France, Vietnamese spring rolls are called nems.', 'Ở Pháp, nem rán được gọi là nems.') },
            'a-partenaire': { fr: 'un / une partenaire', en: 'a partner (here: a language-exchange partner)', vi: 'bạn đồng hành (ở đây: bạn trao đổi ngôn ngữ)', note: null } } },
        mcq('w04d03-r-q1', 'reading', 'likes', L('Why does Bastien study Vietnamese?', 'Vì sao Bastien học tiếng Việt?'), ['He travels to Vietnam often', 'His grandmother is Vietnamese', 'He works in a Vietnamese restaurant'], 1,
          L('Ma grand-mère est vietnamienne, alors j’étudie le vietnamien.', 'Ma grand-mère est vietnamienne, alors j’étudie le vietnamien.'), { optionsVi: ['Anh ấy hay đi Việt Nam', 'Bà của anh ấy là người Việt', 'Anh ấy làm việc ở một nhà hàng Việt'] }),
        mcq('w04d03-r-q2', 'reading', 'activities', L('What does Bastien do at the weekend?', 'Bastien làm gì vào cuối tuần?'), ['He cooks', 'He watches sport', 'He works'], 0,
          L('Je cuisine le week-end !', 'Je cuisine le week-end !'), { optionsVi: ['Anh ấy nấu ăn', 'Anh ấy xem thể thao', 'Anh ấy đi làm'] }),
        mcq('w04d03-r-q3', 'reading', 'likes', L('What does Bastien hate?', 'Bastien ghét gì?'), ['The cinema', 'Vietnamese food', 'Sport on television'], 2,
          L('Je déteste le sport à la télévision.', 'Je déteste le sport à la télévision.'), { optionsVi: ['Điện ảnh', 'Món ăn Việt', 'Thể thao trên ti vi'] }),
        { id: 'w04d03-r-t2', kind: 'reading', heading: L('Un message de Sofia', 'Un message de Sofia'), words: 68, origin: 'original',
          paras: [
            'Salut Mei !',
            'Merci pour ta visite ! Voici la vie à la {{coloc|a-coloc}}. Kenji étudie la musique : il joue du piano dans le salon. Paul est serveur, il travaille dans un restaurant. Moi, je travaille à l’{{hôpital|a-hopital}}.',
            'Le week-end, nous cuisinons {{ensemble|a-ensemble}} et nous regardons un film. Paul et Moka, son chat, adorent le {{canapé|a-canape}} !',
            'Et ton chat ? Pas de problème : Moka aime les chats. À bientôt ! Sofia'],
          annotations: {
            'a-coloc': { fr: 'la coloc (la colocation)', en: 'the flat-share (everyday short form)', vi: 'nhà ở ghép (cách nói rút gọn)', note: null },
            'a-hopital': { fr: 'l’hôpital (m)', en: 'the hospital', vi: 'bệnh viện', note: L('Sofia is a nurse.', 'Sofia là y tá.') },
            'a-ensemble': { fr: 'ensemble', en: 'together', vi: 'cùng nhau', note: null },
            'a-canape': { fr: 'le canapé', en: 'the sofa', vi: 'ghế sofa', note: null } } },
        mcq('w04d03-r-q4', 'reading', 'places', L('Where does Sofia work?', 'Sofia làm việc ở đâu?'), ['In a restaurant', 'In a hospital', 'In a café'], 1,
          L('je travaille à l’hôpital.', 'je travaille à l’hôpital.'), { optionsVi: ['Trong một nhà hàng', 'Trong một bệnh viện', 'Trong một quán cà phê'] }),
        mcq('w04d03-r-q5', 'reading', 'activities', L('What do the flatmates do at the weekend?', 'Những người ở ghép làm gì vào cuối tuần?'), ['They play the piano together', 'They eat at the restaurant', 'They cook together and watch a film'], 2,
          L('nous cuisinons ensemble et nous regardons un film.', 'nous cuisinons ensemble et nous regardons un film.'), { optionsVi: ['Họ cùng chơi piano', 'Họ ăn ở nhà hàng', 'Họ cùng nấu ăn và xem phim'] }),
        mcq('w04d03-r-q6', 'reading', 'er-verbs', L('Why does Sofia write adorent in “Paul et Moka adorent le canapé”?', 'Vì sao Sofia viết adorent trong “Paul et Moka adorent le canapé”?'), ['Two subjects = ils: -ent', 'It’s a mistake: adore', 'Because canapé is plural'], 0,
          L('Paul et Moka = ils, so the verb ends in -ent.', 'Paul et Moka = ils, nên động từ có đuôi -ent.'), { optionsVi: ['Hai chủ ngữ = ils: đuôi -ent', 'Đó là lỗi: phải là adore', 'Vì canapé ở số nhiều'] }),
      ],
    },
    {
      id: 'w04d03-produce', type: 'production', skill: 'writing', minutes: { 45: 6, 60: 8 }, outcomes: ['o-likes', 'o-like-inf'],
      title: L('Writing and speaking: your tandem profile', 'Viết và nói: hồ sơ trao đổi ngôn ngữ của bạn'),
      steps: [
        { id: 'w04d03-w1', kind: 'write', skill: 'writing',
          prompt: L('Write a short language-exchange profile (3–4 sentences) like Bastien’s: who you are, what you love, what you hate.', 'Viết một hồ sơ trao đổi ngôn ngữ ngắn (3–4 câu) giống của Bastien: bạn là ai, bạn mê gì, bạn ghét gì.'),
          model: 'Bonjour ! Je m’appelle Minh et j’habite à Lyon. J’adore la musique et j’aime voyager. Je déteste le football à la télévision. Je cherche un partenaire pour parler français.',
          hints: [
            { re: "j[’'](aime|adore)", label: L('A like with aimer or adorer.', 'Đã có sở thích với aimer hoặc adorer.'), miss: L('Say what you like: J’aime… / J’adore…', 'Nói bạn thích gì: J’aime… / J’adore…') },
            { re: '\\bje déteste\\b', label: L('A dislike with détester.', 'Đã có điều không thích với détester.'), miss: L('Say what you hate: Je déteste…', 'Nói bạn ghét gì: Je déteste…') },
            { re: "(j[’'](aime|adore)|déteste) (le|la|les|l[’'])", label: L('le / la / les after a verb of liking.', 'Đã có le / la / les sau động từ chỉ sở thích.'), miss: L('Use le / la / les after aimer, adorer or détester: J’aime la musique.', 'Dùng le / la / les sau aimer, adorer hoặc détester: J’aime la musique.') }],
          checklist: [L('Likes in general take le / la / les.', 'Sở thích chung chung dùng le / la / les.'),
            L('After aimer / adorer / détester, a second verb stays in the infinitive.', 'Sau aimer / adorer / détester, động từ thứ hai giữ nguyên mẫu.'),
            L('j’ before a vowel: j’aime, j’adore.', 'j’ trước nguyên âm: j’aime, j’adore.')] },
        { id: 'w04d03-s1', kind: 'speak', skill: 'speaking', optional45: true,
          prompt: L('Bastien asks what you like. Answer with two likes.', 'Bastien hỏi bạn thích gì. Trả lời với hai sở thích.'),
          question: 'Tu aimes le cinéma ?', reference: 'Oui, j’adore le cinéma ! Et j’aime aussi cuisiner.' },
      ],
    },
    {
      id: 'w04d03-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 5, 60: 8 }, outcomes: ['o-likes', 'o-like-inf'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        mcq('w04d03-c1', 'grammar', 'likes', L('Nous aimons … le week-end.', 'Nous aimons … le week-end.'), ['cuisinons', 'cuisiner', 'cuisine'], 1, L('aimer + infinitive: nous aimons cuisiner.', 'aimer + nguyên mẫu: nous aimons cuisiner.')),
        text('w04d03-c2', 'grammar', 'er-verbs', L('Complete with manger: Vous ___ ici ?', 'Hoàn thành với manger: Vous ___ ici ?'), ['mangez'], L('vous mangez — the e is only needed before -ons.', 'vous mangez — chữ e chỉ cần trước -ons.'), { frame: 'Vous ___ ici ?' }),
        mcq('w04d03-c3', 'grammar', 'etre', L('Review from week 1: Bastien … étudiant.', 'Ôn tuần 1: Bastien … étudiant.'), ['a', 'est', 'aime'], 1, L('être: il est étudiant.', 'être: il est étudiant.')),
      ],
    },
  ],
};

day.provenance.created = '2026-11-30';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-11-30', by: 'Claude (AI acting as French teacher) + automated QA', notes: 'Note on adorer corrected (aimer, not adorer, is the usual verb of love for people, but the earlier wording was too absolute); continuity: Bastien’s profile framed as the profile through which Linh found him (he is already her partner since W2 D5); Sofia signs À bientôt rather than Bisous to someone she has met once; word counts corrected; full stop removed from a word-order exercise.' };

require('./_culture')(day);
module.exports = day;
