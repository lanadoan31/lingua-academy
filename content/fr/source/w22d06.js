// Week 22 · Day 6 — Week 22 review: the futur simple; quand and si; promises; weekly check. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const day = {
  ...meta(22, 6, 'a2', L('Week 22 review: the future is yours', 'Ôn tập tuần 22: tương lai thuộc về bạn')),
  prerequisites: ['fr-a2-w22-d05'],
  outcomes: [
    { id: 'o-w22-grammar', ...L('Form the futur simple, regular and irregular, and use quand + futur and si + présent.', 'Chia futur simple, có quy tắc và bất quy tắc, và dùng quand + futur, si + présent.') },
    { id: 'o-w22-skills', ...L('Understand forecasts and plans, and make promises about the future.', 'Hiểu dự báo và kế hoạch, và đưa ra lời hứa về tương lai.') },
  ],
  vocabulary: [],
  activities: [
    {
      id: 'w22d06-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 10, 60: 13 }, outcomes: ['o-w22-grammar'],
      title: L('Review: the future machine', 'Ôn tập: cỗ máy tương lai'),
      grammarTopic: { id: 'g-w22-review', level: 'a2', title: L('Week 22 grammar review', 'Ôn tập ngữ pháp tuần 22') },
      steps: [
        info('w22d06-g-sum', L('Everything about tomorrow', 'Tất tần tật về ngày mai'), [
          { t: 'objective', text: L('Today you review the whole futur simple — forms, irregular stems, quand, si — and this week’s words.', 'Hôm nay bạn ôn lại toàn bộ futur simple — cách chia, gốc bất quy tắc, quand, si — cùng từ vựng tuần này.') },
          { t: 'table', head: [L('Rule', 'Quy tắc'), L('Example', 'Ví dụ')], rows: [
            [L('Regular: infinitive + -ai, -as, -a, -ons, -ez, -ont (-re drops the e)', 'Có quy tắc: nguyên mẫu + -ai, -as, -a, -ons, -ez, -ont (-re bỏ e)'), 'je parlerai · tu finiras · nous prendrons'],
            [L('Irregular stems', 'Gốc bất quy tắc'), 'être → serai · avoir → aurai · aller → irai · faire → ferai · venir (tenir) → viendrai · voir → verrai · pouvoir → pourrai · devoir → devrai'],
            [L('Weather and set phrases', 'Thời tiết và cụm cố định'), 'il y aura · il pleuvra · il faudra'],
            ['quand + futur, futur', 'Quand l’examen sera fini, nous irons à Grenoble.'],
            ['si + présent, futur', 'Si vous révisez, vous réussirez.'],
            [L('Promising', 'Hứa hẹn'), 'Je promets de venir. Je te promets que je viendrai. C’est promis !']] },
        ]),
        mcq('w22d06-g-e1', 'grammar', 'future', L('Dans dix ans, Minh … son propre café. (avoir)', 'Dans dix ans, Minh … son propre café. (avoir)'), ['aura', 'avoir', 'avait'], 0, L('avoir → il aura.', 'avoir → il aura.')),
        text('w22d06-g-e2', 'grammar', 'future', L('Complete with réussir in the futur simple: Si tu révises, tu ___ en juin.', 'Hoàn thành với réussir ở futur simple: Si tu révises, tu ___ en juin.'), ['réussiras'], L('The result is in the future: tu réussiras.', 'Kết quả ở thì tương lai: tu réussiras.'), { frame: 'Si tu révises, tu ___ en juin.' }),
        mcq('w22d06-g-e3', 'grammar', 'future', L('Quand Linh … à Hanoï, sa famille sera à l’aéroport. (arriver)', 'Quand Linh … à Hanoï, sa famille sera à l’aéroport. (arriver)'), ['arrive', 'arrivera', 'est arrivée'], 1, L('quand + future in both halves: elle arrivera.', 'quand + tương lai ở cả hai vế: elle arrivera.')),
        mcq('w22d06-g-e4', 'grammar', 'future', L('Ce week-end, vous … voir la mer. (pouvoir, futur simple)', 'Cuối tuần này, vous … voir la mer. (pouvoir, futur simple)'), ['pouvez', 'pourriez', 'pourrez'], 2, L('pouvoir → vous pourrez.', 'pouvoir → vous pourrez.')),
        text('w22d06-g-e5', 'grammar', 'future', L('Complete with emmener in the futur simple: Bastien nous ___ à Grenoble cet été.', 'Hoàn thành với emmener ở futur simple: Bastien nous ___ à Grenoble cet été.'), ['emmènera'], L('emmener → il emmènera, with è.', 'emmener → il emmènera, với è.'), { frame: 'Bastien nous ___ à Grenoble cet été.' }),
        order('w22d06-g-e6', 'grammar', 'future', L('Put the words in order: “When I’m an adult, I will travel.”', 'Sắp xếp các từ: “Khi là người lớn, tôi sẽ đi du lịch.”'),
          ['Quand', 'je', 'serai', 'adulte,', 'je', 'voyagerai'], L('Quand je serai adulte, je voyagerai.', 'Quand je serai adulte, je voyagerai.'), ['je', 'voyagerai', 'Quand', 'adulte,', 'serai', 'je'], { alts: [['je', 'voyagerai', 'Quand', 'je', 'serai', 'adulte,']] }),
        mcq('w22d06-g-e7', 'grammar', 'future', L('Choose the correct sentence:', 'Chọn câu đúng:'), ['Si j’aurai le temps, je t’aiderai.', 'Si j’ai le temps, je t’aiderai.'], 1, L('si + present, never si + future.', 'si + hiện tại, không bao giờ si + tương lai.')),
      ],
    },
    {
      id: 'w22d06-listen', type: 'listening', skill: 'listening', minutes: { 45: 9, 60: 12 }, outcomes: ['o-w22-skills'],
      title: L('Listening check', 'Kiểm tra nghe'),
      steps: [
        { id: 'w22d06-l-d1', kind: 'dialogue', heading: L('Le jour du pique-nique', 'Ngày đi dã ngoại'), context: L('Sunday 28 March, 10 a.m. Léa phones Linh about the picnic planned on day 2.', 'Chủ nhật, ngày 28 tháng ba, 10 giờ sáng. Léa gọi cho Linh về buổi dã ngoại đã hẹn ở ngày 2.'), lines: [
          { sp: 'Léa', fr: 'Allô, Linh ? Alors, ce pique-nique ? Tu as regardé la météo ?', en: 'Hello, Linh? So, this picnic? Did you check the forecast?', vi: 'Alô, Linh à? Thế buổi dã ngoại sao rồi? Cậu xem dự báo chưa?' },
          { sp: 'Linh', fr: 'Oui ! Ce matin, il y a des nuages, mais cet après-midi, il fera beau. Vingt degrés !', en: 'Yes! This morning there are clouds, but this afternoon the weather will be fine. Twenty degrees!', vi: 'Rồi! Sáng nay có mây, nhưng chiều nay trời sẽ đẹp. Hai mươi độ!' },
          { sp: 'Léa', fr: 'Parfait. Et ce soir ?', en: 'Perfect. And this evening?', vi: 'Tuyệt. Thế tối nay?' },
          { sp: 'Linh', fr: 'Ce soir, il y aura un orage. Mais on partira du parc avant 19 h, comme promis !', en: 'This evening there will be a storm. But we’ll leave the park before 7 p.m., as promised!', vi: 'Tối nay sẽ có dông. Nhưng bọn mình sẽ rời công viên trước 19 giờ, như đã hứa!' },
          { sp: 'Léa', fr: 'D’accord. Yuki viendra ?', en: 'OK. Will Yuki come?', vi: 'Được. Yuki sẽ đến chứ?' },
          { sp: 'Linh', fr: 'Oui, avec Mei — elle apportera des gâteaux japonais. Et Karim viendra après le travail.', en: 'Yes, with Mei — she’ll bring Japanese cakes. And Karim will come after work.', vi: 'Có, đi cùng Mei — cô ấy sẽ mang bánh ngọt Nhật. Còn Karim sẽ đến sau giờ làm.' },
          { sp: 'Léa', fr: 'Alors à 15 h, près du lac. S’il pleut avant, on ira chez moi !', en: 'Then 3 p.m., by the lake. If it rains before that, we’ll go to my place!', vi: 'Vậy 15 giờ, cạnh hồ nhé. Nếu trời mưa trước đó, cả nhóm sẽ sang nhà tớ!' },
          { sp: 'Linh', fr: 'Il ne pleuvra pas avant le soir, Léa — la météo le dit !', en: 'It won’t rain before the evening, Léa — the forecast says so!', vi: 'Trước tối trời sẽ không mưa đâu, Léa — dự báo nói thế mà!' }],
          glossary: [['le lac', L('the lake', 'cái hồ')], ['comme promis', L('as promised', 'như đã hứa')]] },
        mcq('w22d06-l-q1', 'listening', 'weather', L('What will the weather be like this afternoon?', 'Chiều nay thời tiết sẽ thế nào?'), ['Fine, twenty degrees', 'Cloudy and cold', 'A storm'], 0, L('cet après-midi, il fera beau. Vingt degrés.', 'cet après-midi, il fera beau. Vingt degrés.'), { optionsVi: ['Đẹp trời, hai mươi độ', 'Nhiều mây và lạnh', 'Có dông'] }),
        mcq('w22d06-l-q2', 'listening', 'future', L('When will the friends leave the park?', 'Khi nào cả nhóm sẽ rời công viên?'), ['Before 5 p.m.', 'Before 7 p.m.', 'After the storm'], 1, L('on partira du parc avant 19 h.', 'on partira du parc avant 19 h.'), { optionsVi: ['Trước 17 giờ', 'Trước 19 giờ', 'Sau cơn dông'] }),
        mcq('w22d06-l-q3', 'listening', 'future', L('What will Mei bring?', 'Mei sẽ mang gì?'), ['Coffee', 'Her cat', 'Japanese cakes'], 2, L('elle apportera des gâteaux japonais.', 'elle apportera des gâteaux japonais.'), { optionsVi: ['Cà phê', 'Con mèo của cô ấy', 'Bánh ngọt Nhật'] }),
        mcq('w22d06-l-q4', 'listening', 'future', L('« S’il pleut avant, on ira chez moi » — whose place?', '« S’il pleut avant, on ira chez moi » — nhà của ai?'), ['Léa’s', 'Linh’s', 'Mei’s'], 0, L('Léa is speaking: chez moi = her place (the day-2 plan B).', 'Léa đang nói: chez moi = nhà cô ấy (phương án B của ngày 2).'), { optionsVi: ['Nhà Léa', 'Nhà Linh', 'Nhà Mei'] }),
        dictation('w22d06-l-dict1', 'Ce soir, il y aura un orage, mais nous partirons avant.', L('il y aura; nous partirons.', 'il y aura; nous partirons.')),
      ],
    },
    {
      id: 'w22d06-read', type: 'reading', skill: 'reading', minutes: { 45: 8, 60: 10 }, outcomes: ['o-w22-skills'],
      title: L('Reading check', 'Kiểm tra đọc'),
      steps: [
        { id: 'w22d06-r-text', kind: 'reading', heading: L('On the class blog: « Nos vies en 2037 »', 'Trên blog của lớp: « Nos vies en 2037 »'), words: 114, origin: 'original',
          intro: L('Mme Dubois writes up Monday’s game for the class blog.', 'Cô Dubois viết lại trò chơi hôm thứ hai cho blog của lớp.'),
          paras: [
            'Lundi, nous avons joué à un petit jeu : la classe en 2037. Voici vos réponses — gardez cette page, nous la {{relirons|a-relire}} dans dix ans !',
            'Linh travaillera dans l’informatique, à Lyon ou à Hanoï — elle décidera plus tard. Minh ouvrira son propre café près de la mer, et toute la classe aura un café {{gratuit|a-gratuit}}… euh, non : il a dit « pas cher » ! Sofia visitera le Japon avec sa sœur Carmen. Anna, elle, ne travaillera jamais le lundi.',
            'Et moi ? J’étudierai le vietnamien. C’est promis !',
            'Une dernière chose : l’examen de la classe sera en juin. Si vous révisez un peu chaque jour, vous réussirez. Et quand vous relirez cette page en 2037, vous rirez !'],
          annotations: {
            'a-relire': { fr: 'relire (nous relirons)', en: 'to reread (we will reread)', vi: 'đọc lại (chúng ta sẽ đọc lại)', note: L('re- + lire (week 13).', 're- + lire (tuần 13).') },
            'a-gratuit': { fr: 'gratuit / gratuite', en: 'free (costing nothing)', vi: 'miễn phí', note: null } } },
        mcq('w22d06-r-q1', 'reading', 'future', L('Where will Linh work?', 'Linh sẽ làm việc ở lĩnh vực nào?'), ['In IT', 'In a café', 'In a school'], 0, L('Linh travaillera dans l’informatique.', 'Linh travaillera dans l’informatique.'), { optionsVi: ['Công nghệ thông tin', 'Trong một quán cà phê', 'Trong một trường học'] }),
        mcq('w22d06-r-q2', 'reading', 'future', L('What did Minh really promise the class?', 'Minh thật ra đã hứa gì với lớp?'), ['Free coffee', 'Cheap coffee', 'Free cakes'], 1, L('il a dit « pas cher » — not gratuit!', 'il a dit « pas cher » — không phải gratuit!'), { optionsVi: ['Cà phê miễn phí', 'Cà phê rẻ', 'Bánh miễn phí'] }),
        mcq('w22d06-r-q3', 'reading', 'future', L('What does Mme Dubois promise?', 'Cô Dubois hứa điều gì?'), ['To visit Vietnam', 'To learn Vietnamese', 'To open a blog'], 1, L('J’étudierai le vietnamien. C’est promis !', 'J’étudierai le vietnamien. C’est promis !'), { optionsVi: ['Đến thăm Việt Nam', 'Học tiếng Việt', 'Mở một blog'] }),
        mcq('w22d06-r-q4', 'reading', 'future', L('« Si vous révisez un peu chaque jour, vous réussirez » — the pattern is…', '« Si vous révisez un peu chaque jour, vous réussirez » — mẫu câu là…'), ['si + présent → futur', 'si + futur → futur', 'quand + futur'], 0, L('The condition stays in the present.', 'Vế điều kiện giữ thì hiện tại.')),
      ],
    },
    {
      id: 'w22d06-produce', type: 'production', skill: 'writing', minutes: { 45: 10, 60: 14 }, outcomes: ['o-w22-skills'],
      title: L('Writing and speaking check', 'Kiểm tra viết và nói'),
      steps: [
        { id: 'w22d06-w1', kind: 'write', skill: 'writing',
          prompt: L('Write three promises for this summer (50–70 words): one with je promets de + infinitive, one with je te promets que + futur, and one condition with si + present. Close with c’est promis !', 'Viết ba lời hứa cho hè này (50–70 từ): một với je promets de + nguyên mẫu, một với je te promets que + futur, và một điều kiện với si + hiện tại. Kết bằng c’est promis !'),
          model: 'Cet été, je promets de téléphoner à ma famille chaque semaine. Je te promets aussi que nous irons quelque part près de la mer : on se baignera et on mangera trop. Et si je réussis l’examen en juin, j’organiserai une grande fête — tu viendras, bien sûr. Je tiendrai mes promesses, c’est promis !',
          hints: [{ re: "(?<![a-zà-ÿœ])promets de [a-zà-ÿœ'’]+", label: L('promettre de + infinitive.', 'Đã có promettre de + nguyên mẫu.'), miss: L('Promise an action: je promets de venir…', 'Hứa một hành động: je promets de venir…') },
            { re: "(?<![a-zà-ÿœ])promets [a-zà-ÿœ'’ ]*que(?![a-zà-ÿœ])", label: L('promettre que + a sentence.', 'Đã có promettre que + một mệnh đề.'), miss: L('Promise with que: je te promets que + futur…', 'Hứa với que: je te promets que + futur…') },
            { re: "(?<![a-zà-ÿœ])(si |s['’]il)", label: L('A condition with si.', 'Đã có điều kiện với si.'), miss: L('Add a condition: si + present → future.', 'Thêm điều kiện: si + hiện tại → tương lai.') }],
          checklist: [L('Futur simple after que and in results; present after si.', 'Futur simple sau que và ở vế kết quả; hiện tại sau si.'), L('Irregular stems: serai, aurai, irai, ferai, viendrai…', 'Gốc bất quy tắc: serai, aurai, irai, ferai, viendrai…'), L('50 to 70 words.', 'Từ 50 đến 70 từ.')] },
        { id: 'w22d06-s1', kind: 'speak', skill: 'speaking',
          prompt: L('Answer aloud: what will your life be like in ten years? Where will you live, what job will you do, and one thing you will have.', 'Trả lời thành tiếng: mười năm nữa cuộc sống của bạn sẽ thế nào? Bạn sẽ sống ở đâu, làm nghề gì, và một thứ bạn sẽ có.'),
          question: 'Dans dix ans, ta vie sera comment ?', reference: 'Dans dix ans, j’habiterai dans une petite maison avec un jardin. Je ferai un métier que j’aime, et j’aurai deux chats. Si tout va bien, je voyagerai chaque année !' },
        { id: 'w22d06-s2', kind: 'speak', skill: 'speaking', optional45: true,
          prompt: L('Give tomorrow’s forecast for your town aloud: morning, afternoon, evening — three futures.', 'Nói to dự báo thời tiết ngày mai cho thành phố của bạn: sáng, chiều, tối — ba câu ở thì tương lai.'),
          question: 'Quel temps fera-t-il demain ?', reference: 'Demain matin, il y aura des nuages. L’après-midi, il fera beau et chaud — vingt-cinq degrés. Mais le soir, il pleuvra, alors prenez un parapluie !' },
      ],
    },
    {
      id: 'w22d06-check', type: 'consolidation', skill: 'review', minutes: { 45: 8, 60: 11 }, outcomes: ['o-w22-grammar', 'o-w22-skills'],
      title: L('Weekly check', 'Kiểm tra tuần'),
      steps: [
        info('w22d06-c-intro', L('Your week 22 self-check', 'Tự kiểm tra tuần 22'), [
          { t: 'p', text: L('Ten questions on this week. Aim for at least eight correct. This is a self-check for practice, not an official or scored test; review any lesson where you miss more than one question.', 'Mười câu hỏi về tuần này. Hãy cố gắng đúng ít nhất tám câu. Đây là bài tự kiểm tra để luyện tập, không phải bài thi chính thức hay có chấm điểm; hãy ôn lại bài học nào bạn sai nhiều hơn một câu.') },
        ]),
        mcq('w22d06-c1', 'grammar', 'future', L('Demain, nous … nos devoirs ensemble. (finir, futur simple)', 'Demain, nous … nos devoirs ensemble. (finir, futur simple)'), ['finissons', 'finirons', 'finissions'], 1, L('Regular future: nous finirons.', 'Tương lai có quy tắc: nous finirons.')),
        mcq('w22d06-c2', 'grammar', 'future', L('L’année prochaine, Sofia … au Japon. (aller)', 'L’année prochaine, Sofia … au Japon. (aller)'), ['ira', 'allait', 'est allée'], 0, L('aller → elle ira (allait is the imparfait, est allée the passé composé).', 'aller → elle ira (allait là thì imparfait, est allée là passé composé).')),
        text('w22d06-c3', 'grammar', 'weather', L('Complete with avoir in the futur simple: Ce soir, il y ___ un orage.', 'Hoàn thành với avoir ở futur simple: Ce soir, il y ___ un orage.'), ['aura'], L('il y a → il y aura.', 'il y a → il y aura.'), { frame: 'Ce soir, il y ___ un orage.' }),
        mcq('w22d06-c4', 'grammar', 'future', L('Quand je … adulte, j’aurai un jardin. (être)', 'Quand je … adulte, j’aurai un jardin. (être)'), ['suis', 'étais', 'serai'], 2, L('quand + future: je serai.', 'quand + tương lai: je serai.')),
        mcq('w22d06-c5', 'grammar', 'future', L('Si tu … chaque jour, tu réussiras. (réviser)', 'Si tu … chaque jour, tu réussiras. (réviser)'), ['révises', 'réviseras', 'as révisé'], 0, L('si + present: si tu révises.', 'si + hiện tại: si tu révises.')),
        mcq('w22d06-c6', 'listening', 'future', L('Listen. Past or future?', 'Nghe. Quá khứ hay tương lai?'), ['Past — je jouais', 'Future — je jouerai'], 0, L('[ʒu.ɛ], no extra syllable: jouais, the imparfait.', '[ʒu.ɛ], không có âm tiết thêm: jouais, thì imparfait.'), { audio: 'Quand j’étais petit, je jouais dans la rue.', optionsVi: ['Quá khứ — je jouais', 'Tương lai — je jouerai'] }),
        text('w22d06-c7', 'grammar', 'future', L('Complete with venir in the futur simple: Yuki ___ au pique-nique dimanche.', 'Hoàn thành với venir ở futur simple: Yuki ___ au pique-nique dimanche.'), ['viendra'], L('venir → elle viendra.', 'venir → elle viendra.'), { frame: 'Yuki ___ au pique-nique dimanche.' }),
        mcq('w22d06-c8', 'grammar', 'future', L('Je te promets … je viendrai.', 'Je te promets … je viendrai.'), ['de', 'que', 'à'], 1, L('A full sentence follows → que.', 'Theo sau là một mệnh đề → que.')),
        mcq('w22d06-c9', 'listening', 'weather', L('Listen. Where will it rain tomorrow?', 'Nghe. Ngày mai trời sẽ mưa ở đâu?'), ['In the north', 'In the south'], 0, L('il pleuvra sur le nord; il fera beau sur le sud.', 'il pleuvra sur le nord; il fera beau sur le sud.'), { audio: 'Demain, il pleuvra sur le nord, mais il fera beau sur le sud.', optionsVi: ['Ở miền bắc', 'Ở miền nam'] }),
        mcq('w22d06-c10', 'grammar', 'future', L('voir, in the future:', 'voir, ở thì tương lai:'), ['je vois', 'je voyais', 'je verrai'], 2, L('voir → je verrai, with two r.', 'voir → je verrai, với hai chữ r.')),
      ],
    },
  ],
};

day.provenance.created = '2026-11-30';

day.provenance.created = '2026-11-30';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-11-30', by: 'Claude (AI acting as French teacher) + automated QA', notes: "Carmen corrected from 'son amie' to 'sa sœur' (Sofia's older sister in Madrid), and Sofia's plan aligned with day 1 (visiter le Japon, not habiter); invented distractors allera and voirai replaced with real forms (allait, je vois); a '___ .' frame rewritten. Sunday 28 March 2027 verified as a Sunday; picnic details match day 2 (20 degrees, evening storm, leave before 19 h, plan B chez Léa, Yuki with Mei)." };

require('./_culture')(day);
module.exports = day;
