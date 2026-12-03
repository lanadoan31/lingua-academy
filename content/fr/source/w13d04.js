// Week 13 · Day 4 — -ir / -re participles; adverb position; d’abord, ensuite, enfin; writing about a weekend. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-finir', fr: 'finir', pos: 'verb', ipa: 'fi.niʁ', en: 'to finish', vi: 'hoàn thành, kết thúc',
    conj: L('je finis, tu finis, il/elle/on finit, nous finissons, vous finissez, ils/elles finissent — past participle: fini', 'je finis, tu finis, il/elle/on finit, nous finissons, vous finissez, ils/elles finissent — phân từ quá khứ: fini'),
    ex: { fr: 'J’ai fini mes devoirs.', en: 'I’ve finished my homework.', vi: 'Tôi đã làm xong bài tập.' }, note: L('A model for many -ir verbs (choisir, remplir): -iss- in the plural.', 'Mẫu cho nhiều động từ -ir (choisir, remplir): có -iss- ở số nhiều.') },
  { id: 'v-choisir', fr: 'choisir', pos: 'verb', ipa: 'ʃwa.ziʁ', en: 'to choose', vi: 'chọn',
    conj: L('je choisis, tu choisis, il/elle/on choisit, nous choisissons, vous choisissez, ils/elles choisissent — past participle: choisi', 'je choisis, tu choisis, il/elle/on choisit, nous choisissons, vous choisissez, ils/elles choisissent — phân từ quá khứ: choisi'),
    ex: { fr: 'Vous avez choisi ?', en: 'Have you chosen? (in a restaurant)', vi: 'Quý khách đã chọn món chưa?' }, note: L('You heard Vous avez choisi ? in the restaurant (week 8).', 'Bạn đã nghe Vous avez choisi ? ở nhà hàng (tuần 8).') },
  { id: 'v-dormir', fr: 'dormir', pos: 'verb', ipa: 'dɔʁ.miʁ', en: 'to sleep', vi: 'ngủ',
    conj: L('je dors, tu dors, il/elle/on dort, nous dormons, vous dormez, ils/elles dorment — past participle: dormi', 'je dors, tu dors, il/elle/on dort, nous dormons, vous dormez, ils/elles dorment — phân từ quá khứ: dormi'),
    ex: { fr: 'Tu as bien dormi ?', en: 'Did you sleep well?', vi: 'Bạn ngủ ngon không?' }, note: null },
  { id: 'v-perdre', fr: 'perdre', pos: 'verb', ipa: 'pɛʁdʁ', en: 'to lose', vi: 'mất; thua',
    conj: L('je perds, tu perds, il/elle/on perd, nous perdons, vous perdez, ils/elles perdent — past participle: perdu', 'je perds, tu perds, il/elle/on perd, nous perdons, vous perdez, ils/elles perdent — phân từ quá khứ: perdu'),
    ex: { fr: 'Marseille a perdu le match.', en: 'Marseille lost the match.', vi: 'Marseille đã thua trận đấu.' }, note: L('You know the adjective perdu (lost, week 9): Je suis perdu.', 'Bạn đã biết tính từ perdu (lạc đường, tuần 9): Je suis perdu.') },
  { id: 'v-repondre', fr: 'répondre', pos: 'verb', ipa: 'ʁe.pɔ̃dʁ', en: 'to answer, to reply', vi: 'trả lời',
    conj: L('je réponds, tu réponds, il/elle/on répond, nous répondons, vous répondez, ils/elles répondent — past participle: répondu', 'je réponds, tu réponds, il/elle/on répond, nous répondons, vous répondez, ils/elles répondent — phân từ quá khứ: répondu'),
    ex: { fr: 'Elle n’a pas répondu à mon message.', en: 'She didn’t answer my message.', vi: 'Cô ấy chưa trả lời tin nhắn của tôi.' }, note: L('répondre à quelqu’un / à un message.', 'répondre à quelqu’un / à un message (trả lời ai / trả lời tin nhắn).') },
  { id: 'v-dabord', fr: 'd’abord', pos: 'adverb', ipa: 'da.bɔʁ', en: 'first, first of all', vi: 'trước tiên',
    ex: { fr: 'D’abord, j’ai fait les courses.', en: 'First, I did the shopping.', vi: 'Trước tiên, tôi đã đi chợ.' }, note: null },
  { id: 'v-ensuite', fr: 'ensuite', pos: 'adverb', ipa: 'ɑ̃.sɥit', en: 'then, next', vi: 'sau đó, tiếp theo',
    ex: { fr: 'Ensuite, nous avons déjeuné.', en: 'Then we had lunch.', vi: 'Sau đó, chúng tôi ăn trưa.' }, note: L('Also puis (then) and après (afterwards).', 'Cũng dùng puis (rồi) và après (sau đó).') },
  { id: 'v-enfin', fr: 'enfin', pos: 'adverb', ipa: 'ɑ̃.fɛ̃', en: 'finally, at last', vi: 'cuối cùng',
    ex: { fr: 'Enfin, le soir, j’ai téléphoné à ma famille.', en: 'Finally, in the evening, I phoned my family.', vi: 'Cuối cùng, buổi tối, tôi gọi điện cho gia đình.' }, note: null },
];

const day = {
  ...meta(13, 4, 'a2', L('First, then, finally: telling your weekend', 'Trước tiên, sau đó, cuối cùng: kể về cuối tuần')),
  prerequisites: ['fr-a2-w13-d03'],
  outcomes: [
    { id: 'o-pc-ir-re', ...L('Form the participles of -ir and -re verbs (fini, dormi, perdu, répondu) and place short adverbs (bien, beaucoup, déjà, pas encore).', 'Tạo phân từ của động từ -ir và -re (fini, dormi, perdu, répondu) và đặt đúng vị trí các trạng từ ngắn (bien, beaucoup, déjà, pas encore).') },
    { id: 'o-narrate', ...L('Write a short email telling what you did, in order (d’abord, ensuite, enfin).', 'Viết một email ngắn kể lại những gì bạn đã làm, theo thứ tự (d’abord, ensuite, enfin).') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w13d04-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 6, 60: 8 }, outcomes: ['o-narrate'],
      title: L('New words: verbs and story words', 'Từ mới: động từ và từ nối khi kể chuyện'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w13d04-v-match', 'vocabulary', 'sequencing', L('Match each word with its meaning.', 'Nối mỗi từ với nghĩa của nó.'),
          [['d’abord', L('first', 'trước tiên')], ['ensuite', L('then', 'sau đó')], ['enfin', L('finally', 'cuối cùng')],
           ['choisir', L('to choose', 'chọn')], ['perdre', L('to lose', 'mất; thua')], ['répondre', L('to answer', 'trả lời')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w13d04-v-e1', 'vocabulary', 'sequencing', L('Which word starts a story?', 'Từ nào dùng để bắt đầu câu chuyện?'), ['Enfin', 'Ensuite', 'D’abord'], 2, L('d’abord = first; ensuite = then; enfin = finally.', 'd’abord = trước tiên; ensuite = sau đó; enfin = cuối cùng.')),
      ],
    },
    {
      id: 'w13d04-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 13, 60: 17 }, outcomes: ['o-pc-ir-re'],
      title: L('Grammar: -i and -u participles; where adverbs go', 'Ngữ pháp: phân từ đuôi -i và -u; vị trí trạng từ'),
      grammarTopic: { id: 'g-pc-ir-re-adverbs', level: 'a2', title: L('Passé composé: -ir and -re verbs; adverb position', 'Passé composé: động từ -ir và -re; vị trí trạng từ') },
      steps: [
        info('w13d04-g-i1', L('Three regular patterns', 'Ba mẫu có quy tắc'), [
          { t: 'objective', text: L('By the end of this lesson you can write a short story of your weekend with the right participles and the right word order.', 'Cuối bài, bạn có thể viết một câu chuyện ngắn về cuối tuần với phân từ đúng và trật tự từ đúng.') },
          { t: 'table', head: [L('Infinitive ends in', 'Nguyên mẫu kết thúc bằng'), L('Participle', 'Phân từ'), L('Examples', 'Ví dụ')], rows: [
            ['-er', '-é', 'manger → mangé, trouver → trouvé'],
            ['-ir', '-i', 'finir → fini, choisir → choisi, dormir → dormi'],
            ['-re', '-u', 'attendre → attendu, perdre → perdu, répondre → répondu']] },
          { t: 'tip', text: L('These are patterns, not rules for every verb: prendre → pris and écrire → écrit (day 3) don’t follow them.', 'Đây là các mẫu, không phải quy tắc cho mọi động từ: prendre → pris và écrire → écrit (ngày 3) không theo mẫu.') },
          { t: 'p', text: L('Short adverbs go between avoir and the participle: bien, beaucoup, déjà, trop, assez. Time expressions (hier, samedi, le soir) go at the start or the end of the sentence.', 'Trạng từ ngắn đứng giữa avoir và phân từ: bien, beaucoup, déjà, trop, assez. Cụm từ chỉ thời gian (hier, samedi, le soir) đứng ở đầu hoặc cuối câu.') },
          { t: 'examples', rows: [
            ['J’ai bien dormi.', L('I slept well.', 'Tôi đã ngủ ngon.')],
            ['Nous avons beaucoup mangé.', L('We ate a lot.', 'Chúng tôi đã ăn rất nhiều.')],
            ['Tu as déjà fini ?', L('Have you finished already?', 'Bạn đã xong rồi à?')],
            ['Je n’ai pas encore répondu.', L('I haven’t answered yet.', 'Tôi chưa trả lời.')]] },
          { t: 'mistakes', rows: [
            ['J’ai finé.', 'J’ai fini.', L('-ir → -i.', '-ir → -i.')],
            ['J’ai dormi bien.', 'J’ai bien dormi.', L('bien between avoir and the participle.', 'bien đứng giữa avoir và phân từ.')],
            ['J’ai hier mangé.', 'Hier, j’ai mangé.', L('Time words don’t go in the middle.', 'Từ chỉ thời gian không đứng ở giữa.')]] },
        ]),
        mcq('w13d04-g-e1', 'grammar', 'participles', L('Vous avez … ? (choisir)', 'Vous avez … ? (choisir)'), ['choisi', 'choisis', 'choisir'], 0, L('-ir → -i: choisi.', '-ir → -i: choisi.')),
        text('w13d04-g-e2', 'grammar', 'participles', L('Complete with perdre: Marseille a ___ le match.', 'Hoàn thành với perdre: Marseille a ___ le match.'), ['perdu'], L('-re → -u: perdu.', '-re → -u: perdu.'), { frame: 'Marseille a ___ le match.' }),
        text('w13d04-g-e3', 'grammar', 'participles', L('Complete with finir: Les cours ont ___ à 20 h.', 'Hoàn thành với finir: Les cours ont ___ à 20 h.'), ['fini'], L('finir → fini.', 'finir → fini.'), { frame: 'Les cours ont ___ à 20 h.' }),
        mcq('w13d04-g-e4', 'grammar', 'word-order', L('Which sentence is correct?', 'Câu nào đúng?'), ['J’ai dormi bien.', 'J’ai bien dormi.', 'Bien j’ai dormi.'], 1, L('bien between avoir and the participle.', 'bien đứng giữa avoir và phân từ.')),
        order('w13d04-g-e5', 'grammar', 'word-order', L('Put the words in order: “We ate a lot on Saturday.”', 'Sắp xếp các từ: “Thứ bảy chúng tôi đã ăn rất nhiều.”'),
          ['Samedi', 'nous', 'avons', 'beaucoup', 'mangé'], L('Samedi, nous avons beaucoup mangé.', 'Samedi, nous avons beaucoup mangé.'), ['mangé', 'beaucoup', 'Samedi', 'avons', 'nous'], { alts: [['Nous', 'avons', 'beaucoup', 'mangé', 'samedi']] }),
        text('w13d04-g-e6', 'grammar', 'word-order', L('Translate: “I haven’t answered yet.”', 'Dịch: “Tôi chưa trả lời.”'), ['Je n’ai pas encore répondu.'], L('ne… pas encore around ai: Je n’ai pas encore répondu.', 'ne… pas encore bao quanh ai: Je n’ai pas encore répondu.')),
        mcq('w13d04-g-e7', 'grammar', 'participles', L('Tu as bien … ? — Oui, huit heures !', 'Tu as bien … ? — Oui, huit heures !'), ['dormir', 'dormi', 'dort'], 1, L('After avoir: the participle dormi.', 'Sau avoir: phân từ dormi.')),
      ],
    },
    {
      id: 'w13d04-model', type: 'reading', skill: 'reading', minutes: { 45: 6, 60: 8 }, outcomes: ['o-narrate'],
      title: L('Model text: Linh’s email', 'Bài mẫu: email của Linh'),
      steps: [
        { id: 'w13d04-r-text', kind: 'reading', heading: L('Mon week-end', 'Mon week-end'), words: 94, origin: 'original',
          paras: [
            'Salut Chloé !',
            'J’ai passé un super week-end. Samedi matin, d’abord, j’ai fait le marché avec Léa : nous avons acheté des légumes et du fromage. Ensuite, l’après-midi, nous avons mangé la galette des rois chez Mei. Minh a trouvé la fève ! Puis Kenji a joué du piano et nous avons beaucoup chanté.',
            'Dimanche, j’ai bien dormi, et après, j’ai fini mes devoirs d’informatique. Enfin, le soir, j’ai téléphoné à ma famille.',
            'Et toi, qu’est-ce que tu as fait ? Tu as lu un bon roman ?',
            'Bises,',
            'Linh'],
          annotations: {} },
        mcq('w13d04-r-q1', 'reading', 'sequencing', L('What did Linh do first on Saturday?', 'Thứ bảy Linh đã làm gì trước tiên?'), ['She went to the market with Léa', 'She ate the kings’ cake', 'She phoned her family'], 0, L('Samedi matin, d’abord, j’ai fait le marché avec Léa.', 'Samedi matin, d’abord, j’ai fait le marché avec Léa.'), { optionsVi: ['Cô ấy đi chợ với Léa', 'Cô ấy ăn bánh vua', 'Cô ấy gọi điện cho gia đình'] }),
        mcq('w13d04-r-q2', 'reading', 'participles', L('What did she finish on Sunday?', 'Chủ nhật cô ấy đã làm xong việc gì?'), ['A novel', 'Her computer-science homework', 'The shopping'], 1, L('j’ai fini mes devoirs d’informatique.', 'j’ai fini mes devoirs d’informatique.'), { optionsVi: ['Một cuốn tiểu thuyết', 'Bài tập tin học', 'Việc mua sắm'] }),
        mcq('w13d04-r-q3', 'reading', 'word-order', L('Find the adverb between avoir and the participle: “nous avons … chanté”.', 'Tìm trạng từ giữa avoir và phân từ: “nous avons … chanté”.'), ['bien', 'déjà', 'beaucoup'], 2, L('nous avons beaucoup chanté.', 'nous avons beaucoup chanté.')),
      ],
    },
    {
      id: 'w13d04-write', type: 'production', skill: 'writing', minutes: { 45: 14, 60: 18 }, outcomes: ['o-narrate', 'o-pc-ir-re'],
      title: L('Writing: an email about your weekend', 'Viết: email kể về cuối tuần của bạn'),
      steps: [
        info('w13d04-w-plan', L('Plan your email', 'Lên dàn ý cho email'), [
          { t: 'table', head: [L('Part', 'Phần'), L('Useful French', 'Tiếng Pháp hữu ích')], rows: [
            [L('Greeting', 'Lời chào'), 'Salut… ! / Coucou… !'],
            [L('General impression', 'Ấn tượng chung'), 'J’ai passé un super / un bon / un week-end tranquille.'],
            [L('Events in order', 'Các sự việc theo thứ tự'), 'D’abord, j’ai… Ensuite, nous avons… Puis… Après… Enfin…'],
            [L('Details', 'Chi tiết'), 'J’ai bien dormi. Nous avons beaucoup mangé. J’ai vu / lu / pris…'],
            [L('A negative', 'Một câu phủ định'), 'Je n’ai pas travaillé. Je n’ai pas encore fini…'],
            [L('Question and ending', 'Câu hỏi và lời kết'), 'Et toi, qu’est-ce que tu as fait ? Bises !']] },
          { t: 'tip', text: L('Only avoir verbs this week. To say you went somewhere, use faire (j’ai fait le marché, j’ai fait une promenade) or visiter (j’ai visité le musée): aller in the past comes next week.', 'Tuần này chỉ dùng động từ với avoir. Để nói bạn đã đi đâu, hãy dùng faire (j’ai fait le marché, j’ai fait une promenade) hoặc visiter (j’ai visité le musée): aller ở quá khứ sẽ học tuần sau.') },
        ]),
        { id: 'w13d04-w1', kind: 'write', skill: 'writing',
          prompt: L('Write an email to a French friend about your last weekend (60–80 words): say what you did in order (d’abord, ensuite, enfin), use at least four verbs in the passé composé (one irregular, one negative) and end with a question.', 'Viết email cho một người bạn Pháp về cuối tuần trước (60–80 từ): kể những gì bạn đã làm theo thứ tự (d’abord, ensuite, enfin), dùng ít nhất bốn động từ ở passé composé (một động từ bất quy tắc, một câu phủ định) và kết thúc bằng một câu hỏi.'),
          model: 'Salut Hugo ! J’ai passé un week-end tranquille. D’abord, samedi matin, j’ai bien dormi. Ensuite, j’ai fait une promenade au parc de la Tête d’Or avec Sofia, et nous avons pris un chocolat chaud. Dimanche, il a plu, alors je n’ai pas fait de sport : j’ai lu et j’ai regardé une série. Enfin, le soir, j’ai cuisiné une soupe. Et toi, tu as passé un bon week-end ? Bises, Léa',
          hints: [{ re: "(?<![a-zà-ÿœ])(d['’]abord|ensuite|puis|enfin)(?![a-zà-ÿœ])", label: L('Sequencing words.', 'Đã có từ nối thứ tự.'), miss: L('Use d’abord, ensuite, enfin.', 'Dùng d’abord, ensuite, enfin.') },
            { re: '(?<![a-zà-ÿœ])(fait|pris|eu|été|vu|lu|écrit|bu|pu|voulu|plu)(?![a-zà-ÿœ])', label: L('An irregular participle.', 'Đã có phân từ bất quy tắc.'), miss: L('Add an irregular participle: j’ai fait, j’ai pris…', 'Thêm một phân từ bất quy tắc: j’ai fait, j’ai pris…') },
            { re: "(?<![a-zà-ÿœ])n['’](ai|as|a|avons|avez|ont) pas(?![a-zà-ÿœ])", label: L('A negative.', 'Đã có câu phủ định.'), miss: L('Add a negative: je n’ai pas…', 'Thêm câu phủ định: je n’ai pas…') },
            { re: '\\?', label: L('A question.', 'Đã có câu hỏi.'), miss: L('End with a question to your friend.', 'Kết thúc bằng một câu hỏi cho bạn của bạn.') }],
          checklist: [L('avoir + participle: -é, -i, -u, or irregular (fait, pris…).', 'avoir + phân từ: -é, -i, -u, hoặc bất quy tắc (fait, pris…).'), L('bien / beaucoup between avoir and the participle.', 'bien / beaucoup đứng giữa avoir và phân từ.'),
            L('je n’ai pas fait de sport: de after a negative.', 'je n’ai pas fait de sport: de sau phủ định.'), L('60 to 80 words.', 'Từ 60 đến 80 từ.')] },
      ],
    },
    {
      id: 'w13d04-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 6, 60: 9 }, outcomes: ['o-pc-ir-re'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        match('w13d04-c1', 'grammar', 'participles', L('Match each infinitive with its participle.', 'Nối mỗi động từ nguyên mẫu với phân từ của nó.'),
          [['finir', L('fini', 'fini')], ['dormir', L('dormi', 'dormi')], ['attendre', L('attendu', 'attendu')], ['répondre', L('répondu', 'répondu')], ['acheter', L('acheté', 'acheté')]],
          L('-er → -é, -ir → -i, -re → -u.', '-er → -é, -ir → -i, -re → -u.')),
        text('w13d04-c2', 'grammar', 'participles', L('Complete with répondre: Elle n’a pas ___ à mon e-mail.', 'Hoàn thành với répondre: Elle n’a pas ___ à mon e-mail.'), ['répondu'], L('répondre → répondu.', 'répondre → répondu.'), { frame: 'Elle n’a pas ___ à mon e-mail.' }),
        mcq('w13d04-c3', 'grammar', 'negation', L('J’ai fait du sport. → Je n’ai pas fait … sport.', 'J’ai fait du sport. → Je n’ai pas fait … sport.'), ['du', 'de', 'le'], 1, L('After a negative: de (week 7), also in the past.', 'Sau phủ định: de (tuần 7), ở quá khứ cũng vậy.')),
      ],
    },
  ],
};

day.provenance.created = '2026-11-30';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-11-30', by: 'Claude (AI acting as French teacher) + automated QA', notes: "Two distractors were not real words (choisé, choisu); replaced by choisis and choisir. The writing model gave Léa a sister she does not have; now Sofia. Checked: -er / -ir / -re participle patterns stated as patterns, not rules (pris, écrit as exceptions), adverb position (bien, beaucoup, déjà, pas encore), de after the negative; Vous avez choisi ? did appear in week 8." };

require('./_culture')(day);
module.exports = day;
