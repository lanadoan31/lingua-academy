// Week 27 · Day 1 — New grammar and vocabulary: the conditionnel présent (politeness and dreams). AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-politesse', fr: 'politesse', pos: 'noun', gender: 'f', article: 'la', plural: 'politesses', ipa: 'pɔ.li.tɛs', en: 'politeness', vi: 'sự lịch sự',
    ex: { fr: 'En France, la politesse ouvre toutes les portes.', en: 'In France, politeness opens every door.', vi: 'Ở Pháp, sự lịch sự mở mọi cánh cửa.' }, note: L('From poli / polie (week 24).', 'Từ poli / polie (tuần 24).') },
  { id: 'v-merveilleux', fr: 'merveilleux / merveilleuse', pos: 'adjective', ipa: 'mɛʁ.vɛ.jø', en: 'wonderful, marvellous', vi: 'tuyệt vời',
    ex: { fr: 'Une année sans travail ? Ce serait merveilleux !', en: 'A year without work? That would be wonderful!', vi: 'Một năm không phải làm việc ư? Thật là tuyệt vời!' }, note: L('Feminine merveilleuse [mɛʁ.vɛ.jøz], like heureux / heureuse.', 'Giống cái merveilleuse [mɛʁ.vɛ.jøz], như heureux / heureuse.') },
  { id: 'v-ton-voix', fr: 'ton', pos: 'noun', gender: 'm', article: 'le', plural: 'tons', ipa: 'tɔ̃', en: 'tone (of voice)', vi: 'giọng điệu',
    ex: { fr: 'Le ton est aussi important que les mots.', en: 'The tone matters as much as the words.', vi: 'Giọng điệu quan trọng không kém gì từ ngữ.' }, note: L('Same spelling as ton = your (week 5); the article tells them apart: LE ton.', 'Viết giống ton = của bạn (tuần 5); mạo từ giúp phân biệt: LE ton.') },
  { id: 'v-souhait', fr: 'souhait', pos: 'noun', gender: 'm', article: 'le', plural: 'souhaits', ipa: 'swɛ', en: 'wish', vi: 'điều ước, mong ước',
    ex: { fr: 'Quel est ton souhait pour l’avenir ?', en: 'What is your wish for the future?', vi: 'Điều ước của bạn cho tương lai là gì?' }, note: L('From souhaiter (week 21). After a sneeze, the French say: À tes souhaits !', 'Từ souhaiter (tuần 21). Khi ai đó hắt hơi, người Pháp nói: À tes souhaits !') },
  { id: 'v-imaginaire', fr: 'imaginaire', pos: 'adjective', ipa: 'i.ma.ʒi.nɛʁ', en: 'imaginary', vi: 'trong tưởng tượng',
    ex: { fr: 'Sur mon île imaginaire, il fait toujours beau.', en: 'On my imaginary island, the weather is always fine.', vi: 'Trên hòn đảo tưởng tượng của tôi, trời lúc nào cũng đẹp.' }, note: L('From imaginer (week 26).', 'Từ imaginer (tuần 26).') },
  { id: 'v-ideal', fr: 'idéal / idéale', pos: 'adjective', ipa: 'i.de.al', en: 'ideal', vi: 'lý tưởng',
    ex: { fr: 'Dans un monde idéal, personne ne travaillerait le lundi.', en: 'In an ideal world, nobody would work on Mondays.', vi: 'Trong một thế giới lý tưởng, không ai phải làm việc vào thứ hai.' }, note: null },
  { id: 'v-million', fr: 'million', pos: 'noun', gender: 'm', article: 'le', plural: 'millions', ipa: 'mi.ljɔ̃', en: 'million', vi: 'triệu',
    ex: { fr: 'Avec un million d’euros, qu’est-ce que tu ferais ?', en: 'With a million euros, what would you do?', vi: 'Với một triệu euro, bạn sẽ làm gì?' }, note: L('un million DE : un million d’euros, deux millions d’habitants.', 'un million DE : un million d’euros, deux millions d’habitants.') },
  { id: 'v-realiste', fr: 'réaliste', pos: 'adjective', ipa: 'ʁe.a.list', en: 'realistic', vi: 'thực tế',
    ex: { fr: 'Gagner le concours ? C’est un rêve réaliste !', en: 'Winning the contest? That’s a realistic dream!', vi: 'Thắng cuộc thi ư? Đó là một giấc mơ thực tế!' }, note: L('Same form for masculine and feminine, like timide.', 'Giống đực và giống cái viết như nhau, như timide.') },
];

const day = {
  ...meta(27, 1, 'b1', L('The dreamer’s tense: the conditionnel présent', 'Thì của người mơ mộng: conditionnel présent')),
  prerequisites: ['fr-b1-w26-d06'],
  outcomes: [
    { id: 'o-cond-form', ...L('Form the conditionnel présent: futur stem + imparfait endings (j’aimerais, tu pourrais, il serait, nous irions).', 'Chia conditionnel présent: gốc futur + đuôi imparfait (j’aimerais, tu pourrais, il serait, nous irions).') },
    { id: 'o-cond-use', ...L('Use it for polite requests (je voudrais, vous pourriez) and for dreams (dans ma vie idéale, j’aurais…).', 'Dùng nó cho câu hỏi lịch sự (je voudrais, vous pourriez) và cho ước mơ (dans ma vie idéale, j’aurais…).') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w27d01-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 6, 60: 8 }, outcomes: ['o-cond-use'],
      title: L('New words: wishes and good manners', 'Từ mới: điều ước và phép lịch sự'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w27d01-v-match', 'vocabulary', 'conditionnel', L('Match each word with its meaning.', 'Nối mỗi từ với nghĩa của nó.'),
          [['la politesse', L('politeness', 'sự lịch sự')], ['merveilleux', L('wonderful', 'tuyệt vời')], ['le souhait', L('the wish', 'điều ước')],
           ['imaginaire', L('imaginary', 'trong tưởng tượng')], ['idéal', L('ideal', 'lý tưởng')], ['réaliste', L('realistic', 'thực tế')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w27d01-v-e1', 'vocabulary', 'conditionnel', L('« Je veux un café ! » — qu’est-ce qui manque ?', '« Je veux un café ! » — câu này thiếu gì?'), ['la politesse', 'le souhait', 'le million'], 0, L('Je voudrais un café, s’il vous plaît — much softer.', 'Je voudrais un café, s’il vous plaît — nhẹ nhàng hơn nhiều.')),
      ],
    },
    {
      id: 'w27d01-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 15, 60: 19 }, outcomes: ['o-cond-form', 'o-cond-use'],
      title: L('Grammar: the tense you already use', 'Ngữ pháp: thì bạn đã dùng từ lâu'),
      grammarTopic: { id: 'g-conditionnel-present', level: 'b1', title: L('The conditionnel présent: formation; politeness and dreams', 'Conditionnel présent: cấu tạo; lịch sự và ước mơ') },
      steps: [
        info('w27d01-g-i1', L('Je voudrais — meet the whole family', 'Je voudrais — gặp cả gia đình của nó'), [
          { t: 'objective', text: L('Since week 10 you say je voudrais to be polite. That little word is a whole tense: the conditionnel présent — for polite requests, wishes and dreams.', 'Từ tuần 10 bạn đã nói je voudrais để lịch sự. Từ nhỏ đó là cả một thì: conditionnel présent — cho câu hỏi lịch sự, mong ước và ước mơ.') },
          { t: 'table', head: [L('Build it', 'Cấu tạo'), L('Example', 'Ví dụ')], rows: [
            [L('futur stem (it always ends in -r)', 'gốc futur (luôn kết thúc bằng -r)'), 'je parlerais · je serais · j’aurais · je ferais · j’irais · je pourrais · je devrais · je viendrais · je voudrais'],
            [L('+ imparfait endings: -ais, -ais, -ait, -ions, -iez, -aient', '+ đuôi imparfait: -ais, -ais, -ait, -ions, -iez, -aient'), 'j’aimerais · tu pourrais · il serait · nous irions · vous devriez · ils feraient']] },
          { t: 'p', text: L('Two jobs today. Politeness: je veux → je voudrais; vous pouvez ? → vous pourriez ? Dreams: le futur says a real plan (en 2037, j’aurai un café), the conditionnel says a dream (dans ma vie idéale, j’aurais un café). Same stems as week 22 — only the endings change.', 'Hôm nay có hai nhiệm vụ. Lịch sự: je veux → je voudrais; vous pouvez ? → vous pourriez ? Ước mơ: futur nói về dự định thật (en 2037, j’aurai un café), conditionnel nói về giấc mơ (dans ma vie idéale, j’aurais un café). Gốc giống hệt tuần 22 — chỉ đuôi thay đổi.') },
          { t: 'examples', rows: [
            ['Je voudrais un thé, s’il vous plaît.', L('I would like a tea, please.', 'Tôi muốn một tách trà, xin vui lòng.')],
            ['Vous pourriez répéter la question ?', L('Could you repeat the question?', 'Thầy/cô có thể nhắc lại câu hỏi không ạ?')],
            ['Dans un monde idéal, nous travaillerions moins.', L('In an ideal world, we would work less.', 'Trong một thế giới lý tưởng, chúng ta sẽ làm việc ít hơn.')],
            ['Un jour, j’aimerais visiter le Maroc.', L('One day, I would like to visit Morocco.', 'Một ngày nào đó, tôi muốn được thăm Maroc.')]] },
          { t: 'mistakes', rows: [
            ['Je veux un café.', 'Je voudrais un café, s’il vous plaît.', L('To a waiter or a stranger, soften the request.', 'Với nhân viên phục vụ hoặc người lạ, hãy làm mềm lời đề nghị.')],
            ['Un jour, j’aimerai avoir un jardin. (a dream)', 'Un jour, j’aimerais avoir un jardin.', L('A dream takes the conditionnel: aimerais, with -s.', 'Giấc mơ dùng conditionnel: aimerais, có -s.')],
            ['Il seraient contents.', 'Ils seraient contents.', L('-aient goes with ils / elles.', '-aient đi với ils / elles.')]] },
        ]),
        mcq('w27d01-g-e1', 'grammar', 'polite-phrases', L('Au restaurant, pour être poli : « Je … la soupe, s’il vous plaît. »', 'Ở nhà hàng, để lịch sự: « Je … la soupe, s’il vous plaît. »'), ['veux', 'voudrais', 'voulais'], 1, L('je voudrais — the polite classic.', 'je voudrais — câu lịch sự kinh điển.')),
        text('w27d01-g-e2', 'grammar', 'conditionnel', L('Complete with aimer: J’___ visiter le Vietnam un jour. (conditionnel)', 'Hoàn thành với aimer: J’___ visiter le Vietnam un jour. (conditionnel)'), ['aimerais'], L('From the futur j’aimerai, with the imparfait ending: j’aimerais.', 'Từ futur j’aimerai, thêm đuôi imparfait: j’aimerais.'), { frame: 'J’___ visiter le Vietnam un jour.' }),
        mcq('w27d01-g-e3', 'grammar', 'conditionnel', L('Dans un monde idéal, nous … moins. (travailler)', 'Dans un monde idéal, nous … moins. (travailler)'), ['travaillerons', 'travaillions', 'travaillerions'], 2, L('nous travaillerons (plan) → nous travaillerions (dream).', 'nous travaillerons (dự định) → nous travaillerions (giấc mơ).')),
        mcq('w27d01-g-e4', 'grammar', 'conditionnel', L('« Un jour, j’habiterais près de la mer. » — c’est…', '« Un jour, j’habiterais près de la mer. » — đây là…'), ['a dream (conditionnel)', 'a firm plan (futur)', 'a memory (imparfait)'], 0, L('-rais = the dreamer’s ending.', '-rais = đuôi của người mơ mộng.'), { optionsVi: ['một giấc mơ (conditionnel)', 'một dự định chắc chắn (futur)', 'một kỷ niệm (imparfait)'] }),
        text('w27d01-g-e5', 'grammar', 'conditionnel', L('Complete with être: Ce ___ idéal ! (conditionnel)', 'Hoàn thành với être: Ce ___ idéal ! (conditionnel)'), ['serait'], L('il sera → ce serait: the dream version of être.', 'il sera → ce serait: phiên bản giấc mơ của être.'), { frame: 'Ce ___ idéal !' }),
        mcq('w27d01-g-e6', 'grammar', 'polite-phrases', L('À la gare, poliment : « Vous … me montrer le tableau des départs ? »', 'Ở nhà ga, lịch sự: « Vous … me montrer le tableau des départs ? »'), ['pourrez', 'pourriez', 'pouviez'], 1, L('vous pourrez → vous pourriez: a soft question.', 'vous pourrez → vous pourriez: một câu hỏi nhẹ nhàng.')),
        order('w27d01-g-e7', 'grammar', 'conditionnel', L('Put the words in order: “We would go to the seaside.”', 'Sắp xếp các từ: “Chúng tôi sẽ đi biển (trong mơ).”'),
          ['Nous', 'irions', 'à', 'la', 'mer'], L('From nous irons (futur): nous irions.', 'Từ nous irons (futur): nous irions.'), ['mer', 'Nous', 'à', 'irions', 'la']),
        text('w27d01-g-e8', 'grammar', 'conditionnel', L('Complete with faire: Avec un million d’euros, qu’est-ce que tu ___ ? (conditionnel)', 'Hoàn thành với faire: Avec un million d’euros, qu’est-ce que tu ___ ? (conditionnel)'), ['ferais'], L('tu feras → tu ferais.', 'tu feras → tu ferais.'), { frame: 'Avec un million d’euros, qu’est-ce que tu ___ ?' }),
      ],
    },
    {
      id: 'w27d01-listen', type: 'listening', skill: 'listening', minutes: { 45: 12, 60: 16 }, outcomes: ['o-cond-use'],
      title: L('Listening: the hidden tense', 'Nghe: thì ẩn mình'),
      steps: [
        { id: 'w27d01-l-d1', kind: 'dialogue', heading: L('Un petit mot très poli', 'Một từ nhỏ rất lịch sự'), context: L('Monday 26 April. Mme Dubois writes « je voudrais » on the board — and opens a door the class has been standing in front of for months.', 'Thứ hai, ngày 26 tháng tư. Cô Dubois viết « je voudrais » lên bảng — và mở một cánh cửa mà cả lớp đã đứng trước nó từ nhiều tháng.'), lines: [
          { sp: 'Mme Dubois', fr: 'Regardez ce mot : « je voudrais ». Vous le dites depuis vos premières semaines, au café, dans les magasins. Ce petit mot poli cache un temps complet : le conditionnel !', en: 'Look at this word: “je voudrais”. You have been saying it since your first weeks, at the café, in the shops. This polite little word hides a whole tense: the conditionnel!', vi: 'Hãy nhìn từ này: « je voudrais ». Các em đã nói nó từ những tuần đầu tiên, ở quán cà phê, trong cửa hàng. Từ nhỏ lịch sự này ẩn chứa cả một thì: conditionnel!' },
          { sp: 'Minh', fr: 'Un temps caché ? Et comment ça marche ?', en: 'A hidden tense? And how does it work?', vi: 'Một thì ẩn mình ạ? Thế nó hoạt động thế nào ạ?' },
          { sp: 'Mme Dubois', fr: 'Vous avez déjà tout ! Prenez le futur — je parlerai — et les terminaisons de l’imparfait : je parlerais. Le futur, c’est un projet réel ; le conditionnel, c’est un souhait, un rêve ou une question polie.', en: 'You already have everything! Take the future — je parlerai — and the imparfait endings: je parlerais. The future is a real plan; the conditional is a wish, a dream or a polite question.', vi: 'Các em đã có đủ mọi thứ! Lấy thì futur — je parlerai — và các đuôi của imparfait: je parlerais. Futur là một dự định thật; conditionnel là một mong ước, một giấc mơ hay một câu hỏi lịch sự.' },
          { sp: 'Minh', fr: 'Alors… dans ma vie idéale, j’aurais un petit café près de la mer. Le matin, je ferais des gâteaux, et ma sœur Hoa travaillerait avec moi.', en: 'So… in my ideal life, I would have a little café by the sea. In the morning I would make cakes, and my sister Hoa would work with me.', vi: 'Vậy thì… trong cuộc sống lý tưởng của em, em sẽ có một quán cà phê nhỏ gần biển. Buổi sáng em sẽ làm bánh, và em gái Hoa sẽ làm cùng em.' },
          { sp: 'Mme Dubois', fr: 'Parfait, Minh ! Et en classe, au mois de mars, vous nous avez promis ce café au futur : « j’aurai un café ». Vous voyez la différence ? Le projet… et le rêve.', en: 'Perfect, Minh! And in class, in March, you promised us that café in the future tense: “j’aurai un café”. Do you see the difference? The plan… and the dream.', vi: 'Hoàn hảo, Minh! Và trong lớp, hồi tháng ba, em đã hứa với cả lớp về quán cà phê đó bằng thì futur: « j’aurai un café ». Các em thấy sự khác biệt chứ? Dự định… và giấc mơ.' },
          { sp: 'Anna', fr: 'Moi, c’est facile : je ne travaillerais jamais le lundi. Jamais !', en: 'For me it’s easy: I would never work on Mondays. Never!', vi: 'Với tôi thì dễ: tôi sẽ không bao giờ làm việc vào thứ hai. Không bao giờ!' },
          { sp: 'Linh', fr: 'Moi, j’aimerais gagner le concours de la médiathèque… Mais c’est un rêve, non ?', en: 'I would like to win the library contest… But that’s a dream, isn’t it?', vi: 'Còn em, em ước được thắng cuộc thi của thư viện… Nhưng đó là mơ thôi, phải không ạ?' },
          { sp: 'Mme Dubois', fr: 'Un rêve réaliste, Linh. Les résultats arrivent le 5 juin — bonne chance !', en: 'A realistic dream, Linh. The results come on 5 June — good luck!', vi: 'Một giấc mơ thực tế đấy, Linh. Kết quả sẽ có ngày 5 tháng sáu — chúc may mắn!' }],
          glossary: [['la terminaison', L('the ending (of a verb)', 'đuôi (của động từ)')], ['cacher', L('to hide (week 26)', 'giấu (tuần 26)')], ['promettre', L('to promise (week 22)', 'hứa (tuần 22)')]] },
        mcq('w27d01-l-q1', 'listening', 'conditionnel', L('What hides inside « je voudrais »?', 'Điều gì ẩn trong « je voudrais »?'), ['A whole tense: the conditionnel', 'A new verb', 'An old spelling'], 0, L('Ce petit mot poli cache un temps complet.', 'Ce petit mot poli cache un temps complet.'), { optionsVi: ['Cả một thì: conditionnel', 'Một động từ mới', 'Một cách viết cổ'] }),
        mcq('w27d01-l-q2', 'listening', 'conditionnel', L('How is the conditionnel built?', 'Conditionnel được cấu tạo thế nào?'), ['présent + -ais', 'futur stem + imparfait endings', 'imparfait stem + futur endings'], 1, L('Le futur + les terminaisons de l’imparfait.', 'Gốc futur + đuôi imparfait.'), { optionsVi: ['présent + -ais', 'gốc futur + đuôi imparfait', 'gốc imparfait + đuôi futur'] }),
        mcq('w27d01-l-q3', 'listening', 'conditionnel', L('« J’aurais un petit café près de la mer » — here Minh is telling…', '« J’aurais un petit café près de la mer » — ở đây Minh đang nói về…'), ['a firm plan for 2037', 'his ideal, dreamed life', 'a memory of Hue'], 1, L('Dans ma vie idéale + conditionnel = the dream version.', 'Dans ma vie idéale + conditionnel = phiên bản giấc mơ.'), { optionsVi: ['một kế hoạch chắc chắn cho 2037', 'cuộc sống lý tưởng trong mơ của anh ấy', 'một kỷ niệm ở Huế'] }),
        mcq('w27d01-l-q4', 'listening', 'conditionnel', L('What would Linh like?', 'Linh ước điều gì?'), ['To never work on Mondays', 'To open a café', 'To win the library contest'], 2, L('J’aimerais gagner le concours de la médiathèque.', 'J’aimerais gagner le concours de la médiathèque.'), { optionsVi: ['Không bao giờ làm việc thứ hai', 'Mở một quán cà phê', 'Thắng cuộc thi của thư viện'] }),
        dictation('w27d01-l-dict1', 'Dans ma vie idéale, j’aurais un petit café près de la mer.', L('The dreamer’s sentence of the day.', 'Câu mơ mộng của ngày hôm nay.')),
      ],
    },
    {
      id: 'w27d01-produce', type: 'production', skill: 'writing', minutes: { 45: 7, 60: 9 }, outcomes: ['o-cond-form', 'o-cond-use'],
      title: L('Writing and speaking: your ideal life', 'Viết và nói: cuộc sống lý tưởng của bạn'),
      steps: [
        { id: 'w27d01-w1', kind: 'write', skill: 'writing',
          prompt: L('Write 4 sentences about your ideal life, all in the conditionnel: where you would live, how you would work, what your days would look like. Dreams, not plans!', 'Viết 4 câu về cuộc sống lý tưởng của bạn, tất cả ở conditionnel: bạn sẽ sống ở đâu, làm việc thế nào, ngày của bạn sẽ ra sao. Giấc mơ, không phải kế hoạch!'),
          model: 'Dans ma vie idéale, j’habiterais une petite maison avec un jardin. Je travaillerais trois jours par semaine, pas plus. Le soir, mes amis viendraient manger chez moi, et nous ferions la cuisine ensemble. Ce serait une vie très douce.',
          hints: [{ re: "(?<![a-zà-ÿœ])(aurais|serais|aurait|serait)(?![a-zà-ÿœ])", label: L('A dream with avoir or être.', 'Đã có giấc mơ với avoir hoặc être.'), miss: L('Try: j’aurais…, ce serait…', 'Thử: j’aurais…, ce serait…') },
            { re: "(?<![a-zà-ÿœ])[a-zà-ÿœ]+r(ais|ait|ions|iez|aient)(?![a-zà-ÿœ])", label: L('Verbs in the conditionnel.', 'Đã có động từ ở conditionnel.'), miss: L('Dream endings: -rais, -rait, -rions… (j’habiterais…)', 'Đuôi mơ mộng: -rais, -rait, -rions… (j’habiterais…)') }],
          checklist: [L('Conditionnel everywhere — this is the dream version, not the plan.', 'Conditionnel ở mọi câu — đây là phiên bản giấc mơ, không phải kế hoạch.'), L('Four sentences.', 'Bốn câu.')] },
        { id: 'w27d01-s1', kind: 'speak', skill: 'speaking', optional45: true,
          prompt: L('Describe your ideal day aloud, in the conditionnel: morning, afternoon, evening.', 'Mô tả to ngày lý tưởng của bạn, ở conditionnel: sáng, chiều, tối.'),
          question: 'Décris-moi ta journée idéale !', reference: 'Dans ma journée idéale, je me lèverais tard, vers dix heures. Je prendrais un grand petit-déjeuner avec ma famille. L’après-midi, je lirais près de la fenêtre, et le soir, mes amis viendraient dîner. Ce serait une journée parfaite pour moi.' },
      ],
    },
    {
      id: 'w27d01-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 5, 60: 8 }, outcomes: ['o-cond-use'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        mcq('w27d01-c1', 'grammar', 'polite-phrases', L('Au marché, poliment : « Je … un kilo de tomates, s’il vous plaît. »', 'Ở chợ, lịch sự: « Je … un kilo de tomates, s’il vous plaît. »'), ['voudrais', 'veux', 'voulais'], 0, L('je voudrais + s’il vous plaît: always welcome.', 'je voudrais + s’il vous plaît: luôn được chào đón.')),
        text('w27d01-c2', 'grammar', 'conditionnel', L('Complete with habiter: Dans un monde idéal, nous ___ tous près de la mer. (conditionnel)', 'Hoàn thành với habiter: Dans un monde idéal, nous ___ tous près de la mer. (conditionnel)'), ['habiterions'], L('nous habiterons → nous habiterions.', 'nous habiterons → nous habiterions.'), { frame: 'Dans un monde idéal, nous ___ tous près de la mer.' }),
        mcq('w27d01-c3', 'grammar', 'narration', L('Review from week 26: Quand je suis arrivé au cinéma, le film … déjà commencé.', 'Ôn tuần 26: Quand je suis arrivé au cinéma, le film … déjà commencé.'), ['a', 'avait', 'est'], 1, L('The earlier past → plus-que-parfait.', 'Quá khứ xảy ra trước → plus-que-parfait.')),
      ],
    },
  ],
};

day.provenance.created = '2026-12-01';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-12-01', by: 'Claude (AI acting as French teacher) + automated QA', notes: "poliment proposed as new but taught in week 25 (caught by the build's duplicate-ID check); replaced with merveilleux / merveilleuse, which the week's models use. Stem fragments (ser-, aur-…) in explanations replaced with full forms per the week-22 rule. A decorative self-correction (« pardon, deux tomates ») removed from a consolidation prompt before QA. Minh's café dream and the March futur-simple round match his week-22 file." };

require('./_culture')(day);
module.exports = day;
