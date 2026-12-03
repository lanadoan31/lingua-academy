// Week 22 · Day 1 — The futur simple: regular formation; plans and promises. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-avenir', fr: 'avenir', pos: 'noun', gender: 'm', article: 'l’', plural: 'avenirs', ipa: 'av.niʁ', en: 'future', vi: 'tương lai',
    ex: { fr: 'Personne ne connaît l’avenir !', en: 'Nobody knows the future!', vi: 'Không ai biết trước tương lai!' }, note: L('à l’avenir = from now on.', 'à l’avenir = từ nay về sau.') },
  { id: 'v-esperer', fr: 'espérer', pos: 'verb', ipa: 'ɛs.pe.ʁe', en: 'to hope', vi: 'hy vọng',
    ex: { fr: 'J’espère visiter le Vietnam un jour.', en: 'I hope to visit Vietnam one day.', vi: 'Tôi hy vọng một ngày nào đó được thăm Việt Nam.' }, note: L('é → è like préférer: j’espère, nous espérons.', 'é → è như préférer: j’espère, nous espérons.') },
  { id: 'v-promettre', fr: 'promettre', pos: 'verb', ipa: 'pʁɔ.mɛtʁ', en: 'to promise', vi: 'hứa',
    ex: { fr: 'Je promets : j’arriverai à l’heure !', en: 'I promise: I will arrive on time!', vi: 'Tôi hứa: tôi sẽ đến đúng giờ!' }, note: L('je promets, tu promets, il promet; participle: promis.', 'je promets, tu promets, il promet; phân từ: promis.') },
  { id: 'v-unjour', fr: 'un jour', pos: 'phrase', ipa: 'œ̃ ʒuʁ', en: 'one day, someday', vi: 'một ngày nào đó',
    ex: { fr: 'Un jour, j’habiterai près de la mer.', en: 'One day I will live by the sea.', vi: 'Một ngày nào đó, tôi sẽ sống gần biển.' }, note: null },
  { id: 'v-dansdixans', fr: 'dans dix ans', pos: 'phrase', ipa: 'dɑ̃ di.z‿ɑ̃', en: 'in ten years', vi: 'mười năm nữa',
    ex: { fr: 'Dans dix ans, tu parleras très bien français.', en: 'In ten years you will speak French very well.', vi: 'Mười năm nữa, bạn sẽ nói tiếng Pháp rất giỏi.' }, note: L('dans + time, from week 19.', 'dans + thời gian, từ tuần 19.') },
  { id: 'v-reve', fr: 'rêve', pos: 'noun', gender: 'm', article: 'le', plural: 'rêves', ipa: 'ʁɛv', en: 'dream', vi: 'giấc mơ, ước mơ',
    ex: { fr: 'Mon rêve ? Un petit café près d’un parc.', en: 'My dream? A little café near a park.', vi: 'Ước mơ của tôi á? Một quán cà phê nhỏ cạnh công viên.' }, note: L('From rêver (week 15).', 'Từ rêver (tuần 15).') },
  { id: 'v-surement', fr: 'sûrement', pos: 'adverb', ipa: 'syʁ.mɑ̃', en: 'surely, most likely', vi: 'chắc chắn, hẳn là',
    ex: { fr: 'Elle réussira sûrement.', en: 'She will surely succeed.', vi: 'Cô ấy chắc chắn sẽ thành công.' }, note: L('From sûr (c’est sûr, week 10).', 'Từ sûr (c’est sûr, tuần 10).') },
  { id: 'v-reussir', fr: 'réussir', pos: 'verb', ipa: 'ʁe.y.siʁ', en: 'to succeed, to pass (an exam)', vi: 'thành công, đỗ (kỳ thi)',
    ex: { fr: 'Tu réussiras ton examen, c’est sûr !', en: 'You will pass your exam, for sure!', vi: 'Bạn sẽ đỗ kỳ thi, chắc chắn luôn!' }, note: L('Like finir: nous réussissons. réussir un examen.', 'Chia như finir: nous réussissons. réussir un examen.') },
];

const day = {
  ...meta(22, 1, 'a2', L('One day, I will: the futur simple', 'Một ngày nào đó, tôi sẽ: thì futur simple')),
  prerequisites: ['fr-a2-w21-d06'],
  outcomes: [
    { id: 'o-futur-form', ...L('Form the futur simple of regular verbs: je parlerai, tu finiras, il prendra.', 'Chia futur simple của động từ có quy tắc: je parlerai, tu finiras, il prendra.') },
    { id: 'o-futur-vs-proche', ...L('Choose between the futur proche (soon, sure) and the futur simple (later, plans, promises).', 'Chọn giữa futur proche (sắp, chắc chắn) và futur simple (xa hơn, dự định, lời hứa).') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w22d01-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 6, 60: 8 }, outcomes: ['o-futur-form'],
      title: L('New words: tomorrow and beyond', 'Từ mới: ngày mai và xa hơn'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w22d01-v-match', 'vocabulary', 'future', L('Match each word with its meaning.', 'Nối mỗi từ với nghĩa của nó.'),
          [['l’avenir', L('the future', 'tương lai')], ['espérer', L('to hope', 'hy vọng')], ['promettre', L('to promise', 'hứa')],
           ['un jour', L('someday', 'một ngày nào đó')], ['le rêve', L('the dream', 'ước mơ')], ['réussir', L('to succeed', 'thành công')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w22d01-v-e1', 'vocabulary', 'future', L('réussir se conjugue comme…', 'réussir chia như…'), ['finir', 'partir', 'parler'], 0, L('Like finir: nous réussissons.', 'Như finir: nous réussissons.')),
      ],
    },
    {
      id: 'w22d01-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 15, 60: 19 }, outcomes: ['o-futur-form', 'o-futur-vs-proche'],
      title: L('Grammar: infinitive + avoir', 'Ngữ pháp: động từ nguyên mẫu + avoir'),
      grammarTopic: { id: 'g-futur-simple', level: 'a2', title: L('The futur simple: regular formation', 'Futur simple: cách chia có quy tắc') },
      steps: [
        info('w22d01-g-i1', L('A future built on the infinitive', 'Một thì tương lai xây trên động từ nguyên mẫu'), [
          { t: 'objective', text: L('By the end of this lesson you can make plans and promises: un jour, j’habiterai près de la mer.', 'Cuối bài, bạn có thể nói dự định và lời hứa: un jour, j’habiterai près de la mer.') },
          { t: 'p', text: L('Take the infinitive and add the endings of avoir: -ai, -as, -a, -ons, -ez, -ont. parler → je parlerai; finir → tu finiras; -re verbs drop the e: prendre → il prendra, attendre → nous attendrons.', 'Lấy động từ nguyên mẫu và thêm các đuôi của avoir: -ai, -as, -a, -ons, -ez, -ont. parler → je parlerai; finir → tu finiras; động từ -re bỏ e: prendre → il prendra, attendre → nous attendrons.') },
          { t: 'table', head: [L('Subject', 'Chủ ngữ'), L('Ending', 'Đuôi'), 'parler', 'prendre'], rows: [
            ['je', '-ai', 'je parlerai', 'je prendrai'], ['tu', '-as', 'tu parleras', 'tu prendras'], ['il / elle / on', '-a', 'elle parlera', 'on prendra'],
            ['nous', '-ons', 'nous parlerons', 'nous prendrons'], ['vous', '-ez', 'vous parlerez', 'vous prendrez'], ['ils / elles', '-ont', 'ils parleront', 'elles prendront']] },
          { t: 'p', text: L('Two futures, two main jobs: the futur proche (week 11: je vais partir) mostly for what is close and already decided; the futur simple for further plans, dreams and promises: Un jour, je visiterai le Vietnam. Ce soir, je vais dormir tôt.', 'Hai thì tương lai, hai nhiệm vụ chính: futur proche (tuần 11: je vais partir) chủ yếu cho việc gần và đã chắc; futur simple cho dự định xa hơn, ước mơ và lời hứa: Un jour, je visiterai le Vietnam. Ce soir, je vais dormir tôt.') },
          { t: 'examples', rows: [
            ['L’été prochain, nous visiterons Grenoble.', L('Next summer we will visit Grenoble.', 'Hè tới, chúng tôi sẽ thăm Grenoble.')],
            ['Tu réussiras ton examen, c’est sûr !', L('You will pass your exam, for sure!', 'Bạn sẽ đỗ kỳ thi, chắc chắn!')],
            ['Je promets : j’arriverai à l’heure.', L('I promise: I will arrive on time.', 'Tôi hứa: tôi sẽ đến đúng giờ.')]] },
          { t: 'compare', text: L('English uses “will”; French packs it into the ending: je parlerai = I will speak. Vietnamese uses sẽ before the verb.', 'Tiếng Anh dùng “will”; tiếng Pháp gói vào đuôi từ: je parlerai = tôi sẽ nói. Tiếng Việt dùng sẽ trước động từ.') },
          { t: 'mistakes', rows: [
            ['Je prendrerai le train.', 'Je prendrai le train.', L('-re verbs drop the e before the ending.', 'Động từ -re bỏ e trước đuôi.')],
            ['ils parlerons', 'ils parleront', L('nous → -ons, ils → -ont: the same sound [ɔ̃], different spelling.', 'nous → -ons, ils → -ont: đọc giống nhau [ɔ̃], chính tả khác nhau.')],
            ['Demain, un jour je visiterai Paris.', 'Un jour, je visiterai Paris.', L('Choose one time word.', 'Chọn một từ chỉ thời gian thôi.')]] },
        ]),
        mcq('w22d01-g-e1', 'grammar', 'future', L('Un jour, j’… près de la mer. (habiter)', 'Un jour, j’… près de la mer. (habiter)'), ['habiterai', 'habiterais', 'habite'], 0, L('infinitive + -ai: j’habiterai.', 'nguyên mẫu + -ai: j’habiterai.')),
        text('w22d01-g-e2', 'grammar', 'future', L('Complete with finir in the futur simple: Tu ___ tes études dans deux ans.', 'Hoàn thành với finir ở futur simple: Tu ___ tes études dans deux ans.'), ['finiras'], L('finir + -as: tu finiras.', 'finir + -as: tu finiras.'), { frame: 'Tu ___ tes études dans deux ans.' }),
        mcq('w22d01-g-e3', 'grammar', 'future', L('Nous … le train de 8 h. (prendre, futur simple)', 'Nous … le train de 8 h. (prendre, futur simple)'), ['prendrions', 'prendrons', 'prenons'], 1, L('prendre drops the e: nous prendrons.', 'prendre bỏ e: nous prendrons.')),
        text('w22d01-g-e4', 'grammar', 'future', L('Complete with réussir: Elle ___ sûrement son examen.', 'Hoàn thành với réussir: Elle ___ sûrement son examen.'), ['réussira'], L('réussir + -a.', 'réussir + -a.'), { frame: 'Elle ___ sûrement son examen.' }),
        mcq('w22d01-g-e5', 'grammar', 'future', L('Ils … leur maison l’année prochaine. (vendre, futur simple)', 'Ils … leur maison l’année prochaine. (vendre, futur simple)'), ['vendront', 'vendrons', 'vendent'], 0, L('ils + -ont: vendront.', 'ils + -ont: vendront.')),
        mcq('w22d01-g-e6', 'grammar', 'future', L('Proche ou simple ? « Attention, tu … tomber ! »', 'Proche hay simple? « Attention, tu … tomber ! »'), ['vas', 'tomberas', 'iras'], 0, L('Immediate and sure: futur proche, tu vas tomber.', 'Ngay lập tức và chắc chắn: futur proche, tu vas tomber.')),
        mcq('w22d01-g-e7', 'grammar', 'future', L('Proche ou simple ? « Un jour, mes parents … la France. »', 'Proche hay simple? « Un jour, mes parents … la France. »'), ['vont visiter', 'visiteront', 'visitaient'], 1, L('A distant dream → futur simple: ils visiteront.', 'Một giấc mơ xa → futur simple: ils visiteront.')),
        text('w22d01-g-e8', 'grammar', 'future', L('Complete with écouter in the futur simple: Promis, j’___ le professeur !', 'Hoàn thành với écouter ở futur simple: Promis, j’___ le professeur !'), ['écouterai'], L('écouter + -ai.', 'écouter + -ai.'), { frame: 'Promis, j’___ le professeur !' }),
        order('w22d01-g-e9', 'grammar', 'future', L('Put the words in order: “One day I will speak French very well.”', 'Sắp xếp các từ: “Một ngày nào đó tôi sẽ nói tiếng Pháp rất giỏi.”'),
          ['Un', 'jour', 'je', 'parlerai', 'très', 'bien', 'français'], L('un jour + futur simple.', 'un jour + futur simple.'), ['parlerai', 'bien', 'Un', 'français', 'je', 'très', 'jour'], { alts: [['je', 'parlerai', 'très', 'bien', 'français', 'Un', 'jour'], ['Un', 'jour', 'je', 'parlerai', 'français', 'très', 'bien']] }),
      ],
    },
    {
      id: 'w22d01-listen', type: 'listening', skill: 'listening', minutes: { 45: 12, 60: 16 }, outcomes: ['o-futur-form'],
      title: L('Listening: the dream round', 'Nghe: vòng tròn ước mơ'),
      steps: [
        { id: 'w22d01-l-d1', kind: 'dialogue', heading: L('Dans dix ans…', 'Dans dix ans…'), context: L('Monday 22 March. Mme Dubois opens the future chapter with one question: and in ten years?', 'Thứ hai, ngày 22 tháng ba. Cô Dubois mở đầu chương về tương lai với một câu hỏi: mười năm nữa thì sao?'), lines: [
          { sp: 'Mme Dubois', fr: 'Nouvelle question : dans dix ans, vous habiterez où, vous ferez quoi ? Rêvez !', en: 'New question: in ten years, where will you live, what will you do? Dream!', vi: 'Câu hỏi mới: mười năm nữa, các em sẽ sống ở đâu, làm gì? Cứ mơ đi!' },
          { sp: 'Linh', fr: 'Dans dix ans, je travaillerai dans l’informatique — peut-être entre Lyon et Hanoï ! Et je parlerai trois langues… non, quatre.', en: 'In ten years I will work in IT — maybe between Lyon and Hanoi! And I will speak three languages… no, four.', vi: 'Mười năm nữa, em sẽ làm trong ngành tin học — có thể là giữa Lyon và Hà Nội! Và em sẽ nói ba thứ tiếng… à không, bốn.' },
          { sp: 'Minh', fr: 'Moi, j’habiterai près de la mer. Je finirai mes études, et un jour, j’ouvrirai un petit café avec de la musique.', en: 'Me, I will live by the sea. I will finish my studies, and one day I will open a little café with music.', vi: 'Em thì sẽ sống gần biển. Em sẽ học xong, và một ngày nào đó sẽ mở một quán cà phê nhỏ có nhạc.' },
          { sp: 'Sofia', fr: 'Je resterai infirmière, mais je travaillerai le jour ! Et Carmen et moi, nous visiterons le Japon — on le promet depuis dix ans.', en: 'I will stay a nurse, but I will work days! And Carmen and I will visit Japan — we have been promising it for ten years.', vi: 'Em vẫn sẽ làm y tá, nhưng làm ban ngày! Và em với chị Carmen sẽ thăm Nhật Bản — hai chị em hứa với nhau mười năm rồi.' },
          { sp: 'Anna', fr: 'Moi, je ne travaillerai pas le lundi. C’est tout. C’est mon rêve.', en: 'Me, I will not work on Mondays. That’s all. That’s my dream.', vi: 'Em thì sẽ không làm việc vào thứ hai. Thế thôi. Đó là ước mơ của em.' },
          { sp: 'Mme Dubois', fr: 'Ha ha ! Et vous réussirez tous votre examen de juin — ça, ce n’est pas un rêve, c’est un projet !', en: 'Ha ha! And you will all pass your June exam — that is not a dream, that is a plan!', vi: 'Ha ha! Và các em sẽ đỗ kỳ thi tháng sáu — cái đó không phải mơ đâu, là kế hoạch đấy!' }],
          glossary: [['l’informatique', L('IT, computing (week 1: Linh’s field)', 'tin học (tuần 1: ngành của Linh)')], ['les études', L('studies', 'việc học, chuyện học hành')], ['C’est tout.', L('That’s all.', 'Thế thôi.')]] },
        mcq('w22d01-l-q1', 'listening', 'future', L('Where will Linh work, in her dream?', 'Trong ước mơ, Linh sẽ làm việc ở đâu?'), ['Only in Hanoi', 'Between Lyon and Hanoi', 'In Paris'], 1, L('peut-être entre Lyon et Hanoï !', 'peut-être entre Lyon et Hanoï !'), { optionsVi: ['Chỉ ở Hà Nội', 'Giữa Lyon và Hà Nội', 'Ở Paris'] }),
        mcq('w22d01-l-q2', 'listening', 'future', L('What will Minh open one day?', 'Một ngày nào đó Minh sẽ mở gì?'), ['A bookshop', 'A little café with music', 'A restaurant'], 1, L('j’ouvrirai un petit café avec de la musique.', 'j’ouvrirai un petit café avec de la musique.'), { optionsVi: ['Một hiệu sách', 'Một quán cà phê nhỏ có nhạc', 'Một nhà hàng'] }),
        mcq('w22d01-l-q3', 'listening', 'future', L('What have Sofia and Carmen been promising for ten years?', 'Sofia và Carmen đã hứa với nhau điều gì suốt mười năm?'), ['To visit Japan', 'To live together', 'To open a hospital'], 0, L('nous visiterons le Japon.', 'nous visiterons le Japon.'), { optionsVi: ['Thăm Nhật Bản', 'Sống cùng nhau', 'Mở một bệnh viện'] }),
        mcq('w22d01-l-q4', 'listening', 'future', L('Anna’s dream is…', 'Ước mơ của Anna là…'), ['A big house', 'Not working on Mondays', 'A dog'], 1, L('je ne travaillerai pas le lundi.', 'je ne travaillerai pas le lundi.'), { optionsVi: ['Một ngôi nhà to', 'Không làm việc vào thứ hai', 'Một chú chó'] }),
        mcq('w22d01-l-q5', 'listening', 'future', L('Listen. Present or future?', 'Nghe. Hiện tại hay tương lai?'), ['Present — je parle', 'Future — je parlerai'], 1, L('[paʁ.lə.ʁe]: the -rai of the future.', '[paʁ.lə.ʁe]: đuôi -rai của tương lai.'), { audio: 'Dans dix ans, je parlerai quatre langues.', optionsVi: ['Hiện tại — je parle', 'Tương lai — je parlerai'] }),
        dictation('w22d01-l-dict1', 'Un jour, j’ouvrirai un petit café.', L('ouvrir + -ai: j’ouvrirai.', 'ouvrir + -ai: j’ouvrirai.')),
      ],
    },
    {
      id: 'w22d01-produce', type: 'production', skill: 'writing', minutes: { 45: 7, 60: 9 }, outcomes: ['o-futur-form'],
      title: L('Writing and speaking: in ten years', 'Viết và nói: mười năm nữa'),
      steps: [
        { id: 'w22d01-w1', kind: 'write', skill: 'writing',
          prompt: L('Write 4 sentences about your life in ten years (futur simple): where you will live, your work, one dream with un jour, and one promise (je promets…).', 'Viết 4 câu về cuộc sống của bạn mười năm nữa (futur simple): bạn sẽ sống ở đâu, công việc, một ước mơ với un jour, và một lời hứa (je promets…).'),
          model: 'Dans dix ans, j’habiterai dans une petite ville tranquille. Je travaillerai à la maison, avec un grand bureau près de la fenêtre. Un jour, je visiterai le Japon avec ma sœur. Et je promets : je parlerai français tous les jours !',
          hints: [{ re: '(?<![a-zà-ÿœ])[a-zéèêâîôç]+er(ai|as|a|ons|ez|ont)(?![a-zà-ÿœ])', label: L('A futur simple of an -er verb.', 'Đã có futur simple của động từ -er.'), miss: L('Use the future: j’habiterai, je travaillerai…', 'Dùng thì tương lai: j’habiterai, je travaillerai…') },
            { re: '(?<![a-zà-ÿœ])[Uu]n jour(?![a-zà-ÿœ])', label: L('un jour.', 'Đã có un jour.'), miss: L('A dream: un jour, je…', 'Một ước mơ: un jour, je…') },
            { re: '(?<![a-zà-ÿœ])[Jj]e promets(?![a-zà-ÿœ])', label: L('A promise.', 'Đã có lời hứa.'), miss: L('Promise something: je promets…', 'Hứa một điều: je promets…') }],
          checklist: [L('Infinitive + -ai, -as, -a, -ons, -ez, -ont.', 'Nguyên mẫu + -ai, -as, -a, -ons, -ez, -ont.'), L('-re verbs drop the e: je prendrai.', 'Động từ -re bỏ e: je prendrai.')] },
        { id: 'w22d01-s1', kind: 'speak', skill: 'speaking', optional45: true,
          prompt: L('Answer Mme Dubois’s question aloud: in ten years, where will you live and what will you do?', 'Trả lời câu hỏi của cô Dubois thành tiếng: mười năm nữa, bạn sẽ sống ở đâu và làm gì?'),
          question: 'Dans dix ans, vous habiterez où, vous ferez quoi ?', reference: 'Dans dix ans, j’habiterai près de la mer, je travaillerai trois jours par semaine, et je parlerai français avec mes enfants. Un rêve ? Peut-être — mais je réussirai !' },
      ],
    },
    {
      id: 'w22d01-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 5, 60: 8 }, outcomes: ['o-futur-form'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        match('w22d01-c1', 'grammar', 'future', L('Match each subject with the right future of parler.', 'Nối mỗi chủ ngữ với dạng tương lai đúng của parler.'),
          [['je', L('parlerai', 'parlerai')], ['tu', L('parleras', 'parleras')], ['elle', L('parlera', 'parlera')], ['nous', L('parlerons', 'parlerons')], ['ils', L('parleront', 'parleront')]],
          L('Infinitive + the endings of avoir.', 'Nguyên mẫu + các đuôi của avoir.')),
        text('w22d01-c2', 'grammar', 'future', L('Complete with attendre in the futur simple: Je t’___ devant le cinéma à 20 h.', 'Hoàn thành với attendre ở futur simple: Je t’___ devant le cinéma à 20 h.'), ['attendrai'], L('attendre drops the e: j’attendrai.', 'attendre bỏ e: j’attendrai.'), { frame: 'Je t’___ devant le cinéma à 20 h.' }),
        mcq('w22d01-c3', 'grammar', 'object-pronouns', L('Review from week 21: Ce rêve ? Je … raconte à tout le monde !', 'Ôn tuần 21: Ước mơ này á? Je … raconte à tout le monde !'), ['le', 'lui', 'leur'], 0, L('raconter quelque chose → le.', 'raconter cái gì → le.')),
      ],
    },
  ],
};

day.provenance.created = '2026-11-30';

day.provenance.created = '2026-11-30';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-11-30', by: 'Claude (AI acting as French teacher) + automated QA', notes: "g-e7 marked visiteront in « … en France » (ungrammatical: visiter is transitive) — rewritten with la France and three real forms; a joke distractor and a j'en suis self-correction (en untaught) removed; the -ons/-ont mistakes row rebuilt around a real wrong form (ils parlerons); the promettre note no longer leans on mettre (untaught). examen appears in glossed examples before its formal introduction on day 5." };

require('./_culture')(day);
module.exports = day;
