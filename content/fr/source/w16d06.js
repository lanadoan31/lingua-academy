// Week 16 · Day 6 — Four-week checkpoint (weeks 13–16): the past tenses. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const day = {
  ...meta(16, 6, 'a2', L('Four-week checkpoint: weeks 13–16', 'Kiểm tra định kỳ bốn tuần: tuần 13–16')),
  prerequisites: ['fr-a2-w16-d05'],
  outcomes: [
    { id: 'o-cp4-grammar', ...L('Use the passé composé (avoir and être) and the imparfait correctly, alone and together.', 'Dùng đúng passé composé (avoir và être) và imparfait, riêng lẻ và kết hợp.') },
    { id: 'o-cp4-listen-read', ...L('Follow spoken and written stories about past events.', 'Hiểu các câu chuyện nói và viết về sự việc trong quá khứ.') },
    { id: 'o-cp4-produce', ...L('Tell and write a short story in the past with a scene, events and an ending.', 'Kể và viết một câu chuyện ngắn trong quá khứ với khung cảnh, sự việc và kết thúc.') },
  ],
  vocabulary: [],
  activities: [
    {
      id: 'w16d06-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 10, 60: 13 }, outcomes: ['o-cp4-grammar'],
      title: L('Review: four weeks of past tenses', 'Ôn tập: bốn tuần các thì quá khứ'),
      grammarTopic: { id: 'g-w16-checkpoint', level: 'a2', title: L('Weeks 13–16 grammar review', 'Ôn tập ngữ pháp tuần 13–16') },
      steps: [
        info('w16d06-g-sum', L('Weeks 13 to 16 at a glance', 'Tuần 13 đến tuần 16 tóm tắt'), [
          { t: 'objective', text: L('Today you check what you can do after weeks 13 to 16: the whole system of the past, in all four skills.', 'Hôm nay bạn kiểm tra những gì mình làm được sau tuần 13 đến tuần 16: toàn bộ hệ thống thì quá khứ, ở cả bốn kỹ năng.') },
          { t: 'table', head: [L('Week', 'Tuần'), L('Key point', 'Điểm chính'), L('Example', 'Ví dụ')], rows: [
            [L('13', '13'), L('passé composé with avoir; irregular participles; déjà / ne… jamais', 'passé composé với avoir; phân từ bất quy tắc; déjà / ne… jamais'), 'J’ai vu ce film. Tu as déjà bu un chocolat chaud ?'],
            [L('14', '14'), L('passé composé with être; agreement with the subject', 'passé composé với être; hòa hợp với chủ ngữ'), 'Elle est partie à 9 h. Nous sommes allés à Grenoble.'],
            [L('15', '15'), L('imparfait: habits and descriptions in the past', 'imparfait: thói quen và miêu tả trong quá khứ'), 'Quand j’étais petit, je jouais dans la rue.'],
            [L('16', '16'), L('the two together: scene (imparfait) + events (passé composé)', 'kết hợp cả hai: khung cảnh (imparfait) + sự việc (passé composé)'), 'Je dormais quand le téléphone a sonné.']] },
        ]),
        mcq('w16d06-g-e1', 'grammar', 'participles', L('Hier, j’… un article très intéressant. (lire)', 'Hier, j’… un article très intéressant. (lire)'), ['ai lu', 'ai lit', 'lisais'], 0, L('One event yesterday: j’ai lu (lire → lu).', 'Một sự việc hôm qua: j’ai lu (lire → lu).')),
        mcq('w16d06-g-e2', 'grammar', 'passe-compose-etre', L('Linh et Léa … au marché samedi matin.', 'Linh et Léa … au marché samedi matin.'), ['sont allés', 'ont allé', 'sont allées'], 2, L('aller takes être; two women → allées.', 'aller đi với être; hai phụ nữ → allées.')),
        text('w16d06-g-e3', 'grammar', 'imparfait', L('Complete with avoir in the imparfait: Avant, nous ___ un chien.', 'Hoàn thành với avoir ở imparfait: Avant, nous ___ un chien.'), ['avions'], L('nous avons → av- + -ions.', 'nous avons → av- + -ions.'), { frame: 'Avant, nous ___ un chien.' }),
        mcq('w16d06-g-e4', 'grammar', 'pc-imparfait', L('Il … ses devoirs quand Mei est arrivée.', 'Il … ses devoirs quand Mei est arrivée.'), ['a fait', 'faisait', 'fait'], 1, L('Action in progress: imparfait.', 'Hành động đang diễn ra: imparfait.')),
        text('w16d06-g-e5', 'grammar', 'pc-imparfait', L('Complete with entendre in the passé composé: Tout à coup, nous ___ un bruit.', 'Hoàn thành với entendre ở passé composé: Tout à coup, nous ___ un bruit.'), ['avons entendu'], L('tout à coup + event: nous avons entendu.', 'tout à coup + sự việc: nous avons entendu.'), { frame: 'Tout à coup, nous ___ un bruit.' }),
        mcq('w16d06-g-e6', 'grammar', 'experiences', L('Je n’ai … mangé d’escargots. (never)', 'Je n’ai … mangé d’escargots. (chưa bao giờ)'), ['déjà', 'plus', 'jamais'], 2, L('ne… jamais around the auxiliary: je n’ai jamais mangé.', 'ne… jamais bao quanh trợ động từ: je n’ai jamais mangé.')),
        order('w16d06-g-e7', 'grammar', 'pc-imparfait', L('Put the words in order: “It was raining when we left.”', 'Sắp xếp các từ: “Trời đang mưa khi chúng tôi rời đi.”'),
          ['Il', 'pleuvait', 'quand', 'nous', 'sommes', 'partis'], L('Scene (pleuvait) + event (sommes partis).', 'Khung cảnh (pleuvait) + sự việc (sommes partis).'), ['partis', 'quand', 'Il', 'sommes', 'nous', 'pleuvait'], { alts: [['Quand', 'nous', 'sommes', 'partis', 'il', 'pleuvait']] }),
        mcq('w16d06-g-e8', 'grammar', 'pc-imparfait', L('J’… très peur quand la lampe est tombée !', 'J’… très peur quand la lampe est tombée !'), ['ai eu', 'avais', 'ai été'], 0, L('A reaction at that moment: j’ai eu peur.', 'Phản ứng vào lúc đó: j’ai eu peur.')),
      ],
    },
    {
      id: 'w16d06-listen', type: 'listening', skill: 'listening', minutes: { 45: 9, 60: 12 }, outcomes: ['o-cp4-listen-read'],
      title: L('Listening check', 'Kiểm tra nghe'),
      steps: [
        { id: 'w16d06-l-d1', kind: 'dialogue', heading: L('Max au parc', 'Max au parc'), context: L('Léa tells Minh what happened with her dog Max on Sunday.', 'Léa kể cho Minh chuyện xảy ra với chú chó Max hôm chủ nhật.'), lines: [
          { sp: 'Léa', fr: 'Dimanche, je marchais dans le parc avec Max. Il faisait beau, il y avait beaucoup de monde.', en: 'On Sunday I was walking in the park with Max. The weather was nice, there were lots of people.', vi: 'Chủ nhật, tớ đang đi dạo trong công viên với Max. Trời đẹp, có rất nhiều người.' },
          { sp: 'Minh', fr: 'Et alors ?', en: 'And then?', vi: 'Rồi sao nữa?' },
          { sp: 'Léa', fr: 'Tout à coup, Max a vu un chat et il est parti très vite ! J’ai crié son nom, j’ai cherché partout…', en: 'All of a sudden Max saw a cat and ran off! I shouted his name, I looked everywhere…', vi: 'Đột nhiên Max nhìn thấy một con mèo và chạy vụt đi! Tớ gọi to tên nó, tìm khắp nơi…' },
          { sp: 'Minh', fr: 'C’est pas vrai ! Qu’est-ce qui s’est passé ?', en: 'No way! What happened?', vi: 'Không thể nào! Rồi chuyện gì xảy ra?' },
          { sp: 'Léa', fr: 'Heureusement, dix minutes après, un enfant est arrivé avec Max. Il dormait près de l’eau, très calme !', en: 'Fortunately, ten minutes later a child came over with Max. He was sleeping by the water, totally calm!', vi: 'May mà mười phút sau, một em bé dắt Max đến. Nó đang ngủ cạnh hồ nước, bình thản vô cùng!' },
          { sp: 'Minh', fr: 'Quelle histoire ! Tu as eu peur ?', en: 'What a story! Did you get scared?', vi: 'Chuyện hay thật! Cậu có hết hồn không?' },
          { sp: 'Léa', fr: 'Oui, j’ai eu très peur. Bref, maintenant, au parc, Max reste avec moi !', en: 'Yes, I got really scared. Anyway, now Max stays with me at the park!', vi: 'Có chứ, tớ sợ hết hồn. Tóm lại, bây giờ ở công viên, Max phải ở cạnh tớ!' }],
          glossary: [['marcher', L('to walk', 'đi bộ, đi dạo')], ['un enfant', L('a child', 'một đứa trẻ')]] },
        mcq('w16d06-l-q1', 'listening', 'pc-imparfait', L('What was the scene on Sunday?', 'Khung cảnh hôm chủ nhật thế nào?'), ['It was raining and the park was empty', 'The weather was nice and the park was busy', 'It was cold and dark'], 1, L('Il faisait beau, il y avait beaucoup de monde.', 'Il faisait beau, il y avait beaucoup de monde.'), { optionsVi: ['Trời mưa và công viên vắng', 'Trời đẹp và công viên đông người', 'Trời lạnh và tối'] }),
        mcq('w16d06-l-q2', 'listening', 'narration', L('Why did Max run off?', 'Vì sao Max chạy vụt đi?'), ['He saw a cat', 'He heard a noise', 'He wanted to swim'], 0, L('Max a vu un chat et il est parti très vite.', 'Max a vu un chat et il est parti très vite.'), { optionsVi: ['Nó nhìn thấy một con mèo', 'Nó nghe thấy một tiếng động', 'Nó muốn bơi'] }),
        mcq('w16d06-l-q3', 'listening', 'narration', L('How did the story end?', 'Câu chuyện kết thúc thế nào?'), ['Léa found Max at home', 'Max stayed lost', 'A child came over with Max'], 2, L('un enfant est arrivé avec Max.', 'un enfant est arrivé avec Max.'), { optionsVi: ['Léa tìm thấy Max ở nhà', 'Max vẫn đi lạc', 'Một em bé dắt Max đến'] }),
        mcq('w16d06-l-q4', 'listening', 'pc-imparfait', L('« Il dormait près de l’eau » — the imparfait shows…', '« Il dormait près de l’eau » — imparfait cho thấy…'), ['what Léa discovered (a scene)', 'one sudden event', 'a habit of Max’s'], 0, L('The scene when the child arrived.', 'Khung cảnh khi em bé đến.'), { optionsVi: ['cảnh Léa nhìn thấy', 'một sự việc đột ngột', 'một thói quen của Max'] }),
        dictation('w16d06-l-dict1', 'Il faisait beau quand nous sommes partis.', L('faisait (scene) + sommes partis (event).', 'faisait (khung cảnh) + sommes partis (sự việc).')),
      ],
    },
    {
      id: 'w16d06-read', type: 'reading', skill: 'reading', minutes: { 45: 8, 60: 10 }, outcomes: ['o-cp4-listen-read'],
      title: L('Reading check', 'Kiểm tra đọc'),
      steps: [
        { id: 'w16d06-r-text', kind: 'reading', heading: L('Linh’s email to Chloé', 'Email của Linh gửi Chloé'), words: 98, origin: 'original',
          intro: L('Linh writes to Chloé about her week — French practice between friends.', 'Linh viết cho Chloé về tuần của mình — luyện tiếng Pháp giữa bạn bè.'),
          paras: [
            'Chère Chloé,',
            'Quelle semaine ! Mardi soir, nous avons fait des crêpes à l’école pour la Chandeleur. Sofia a fait sauter une crêpe avec une pièce dans la main — la première est tombée, mais la deuxième était parfaite !',
            'Jeudi, au café, Karim a raconté une histoire incroyable : un client a laissé son portefeuille sur la table. Karim a attendu, et à midi, le client est revenu. Il était tout rouge !',
            'Et toi ? Quand j’étais au marché samedi, j’ai pensé à toi : il y avait de jolis livres. On va au cinéma la semaine prochaine ?',
            'Bisous, Linh'],
          annotations: {} },
        mcq('w16d06-r-q1', 'reading', 'narration', L('What did the class do on Tuesday evening?', 'Tối thứ ba cả lớp làm gì?'), ['They watched a film', 'They made crêpes for la Chandeleur', 'They had a test'], 1, L('nous avons fait des crêpes à l’école pour la Chandeleur.', 'nous avons fait des crêpes à l’école pour la Chandeleur.'), { optionsVi: ['Họ xem phim', 'Họ làm bánh crêpe cho lễ Chandeleur', 'Họ làm bài kiểm tra'] }),
        mcq('w16d06-r-q2', 'reading', 'pc-imparfait', L('« la deuxième était parfaite » — why the imparfait?', '« la deuxième était parfaite » — vì sao dùng imparfait?'), ['It is a description', 'It is a sudden event', 'It is a habit'], 0, L('A description of the crêpe: imparfait.', 'Miêu tả cái bánh: imparfait.'), { optionsVi: ['Đó là một miêu tả', 'Đó là một sự việc đột ngột', 'Đó là một thói quen'] }),
        mcq('w16d06-r-q3', 'reading', 'narration', L('Who told the wallet story?', 'Ai kể chuyện chiếc ví?'), ['Bastien', 'Linh', 'Karim'], 2, L('Karim a raconté une histoire incroyable.', 'Karim a raconté une histoire incroyable.'), { optionsVi: ['Bastien', 'Linh', 'Karim'] }),
        mcq('w16d06-r-q4', 'reading', 'pc-imparfait', L('« j’ai pensé à toi » is in the passé composé because…', '« j’ai pensé à toi » ở passé composé vì…'), ['it happened at one moment at the market', 'it was a habit', 'it describes the market'], 0, L('One thought at one moment: an event.', 'Một ý nghĩ tại một thời điểm: một sự việc.'), { optionsVi: ['nó xảy ra tại một thời điểm ở chợ', 'đó là thói quen', 'nó miêu tả khu chợ'] }),
      ],
    },
    {
      id: 'w16d06-produce', type: 'production', skill: 'writing', minutes: { 45: 10, 60: 14 }, outcomes: ['o-cp4-produce'],
      title: L('Writing and speaking check', 'Kiểm tra viết và nói'),
      steps: [
        { id: 'w16d06-w1', kind: 'write', skill: 'writing',
          prompt: L('Write a short story (50–70 words) about something that happened to you (or invent it): the scene in the imparfait, two or three events in the passé composé, and an ending with heureusement or malheureusement.', 'Viết một câu chuyện ngắn (50–70 từ) về một việc đã xảy ra với bạn (hoặc tự nghĩ ra): khung cảnh ở imparfait, hai ba sự việc ở passé composé, và kết thúc với heureusement hoặc malheureusement.'),
          model: 'Lundi matin, j’étais en retard et il pleuvait. J’ai attendu le bus pendant vingt minutes. Quand le bus est enfin arrivé, j’ai cherché mon billet partout : rien ! Heureusement, le chauffeur était très gentil. Le soir, j’ai retrouvé le billet… dans mon livre. Quelle histoire !',
          hints: [{ re: '(?<![a-zà-ÿœ])(?!(mais|jamais|français|anglais|vrais|frais)(?![a-zà-ÿœ]))[a-zéèêâîôç]+(ais|ait|ions|iez|aient)(?![a-zà-ÿœ])', label: L('The scene in the imparfait.', 'Đã có khung cảnh ở imparfait.'), miss: L('Set the scene: j’étais…, il pleuvait…', 'Dựng khung cảnh: j’étais…, il pleuvait…') },
            { re: "(?<![a-zà-ÿœ])(ai|as|a|avons|avez|ont|suis|es|est|sommes|êtes|sont) [a-zà-ÿœ]+(é|u|i|t)(e|es|s)?(?![a-zà-ÿœ])", label: L('Events in the passé composé.', 'Đã có sự việc ở passé composé.'), miss: L('Tell the events: j’ai attendu…, le bus est arrivé…', 'Kể các sự việc: j’ai attendu…, le bus est arrivé…') },
            { re: '(?<![a-zà-ÿœ])(heureusement|malheureusement)(?![a-zà-ÿœ])', label: L('An ending word.', 'Đã có từ kết thúc.'), miss: L('End with heureusement… or malheureusement…', 'Kết thúc bằng heureusement… hoặc malheureusement…') }],
          checklist: [L('Scene: imparfait. Events: passé composé. Ending.', 'Khung cảnh: imparfait. Sự việc: passé composé. Kết thúc.'), L('être verbs (aller, partir, arriver…) agree with the subject.', 'Động từ đi với être (aller, partir, arriver…) hòa hợp với chủ ngữ.'), L('50 to 70 words.', 'Từ 50 đến 70 từ.')] },
        { id: 'w16d06-s1', kind: 'speak', skill: 'speaking',
          prompt: L('Answer aloud: what did you use to do five years ago that you don’t do any more? And what have you already done in French?', 'Trả lời thành tiếng: năm năm trước bạn thường làm gì mà bây giờ không làm nữa? Và bạn đã làm được gì bằng tiếng Pháp?'),
          question: 'Qu’est-ce que tu faisais avant, que tu ne fais plus ? Et qu’est-ce que tu as déjà fait en français ?', reference: 'Avant, je regardais la télévision tous les soirs ; maintenant, je ne regarde plus la télévision. Et en français, j’ai déjà lu un article et j’ai écrit une petite histoire.' },
        { id: 'w16d06-s2', kind: 'speak', skill: 'speaking', optional45: true,
          prompt: L('A friend tells you: « Devine quoi ! J’ai perdu mes clés dans la neige ! » React, ask a question, and close.', 'Một người bạn nói: « Devine quoi ! J’ai perdu mes clés dans la neige ! » Hãy phản ứng, đặt một câu hỏi và kết thúc.'),
          question: 'Devine quoi ! J’ai perdu mes clés dans la neige !', reference: 'C’est pas vrai ! Qu’est-ce qui s’est passé ? … Et alors, tu as retrouvé tes clés ? Heureusement ! Quelle histoire !' },
      ],
    },
    {
      id: 'w16d06-check', type: 'consolidation', skill: 'review', minutes: { 45: 8, 60: 11 }, outcomes: ['o-cp4-grammar', 'o-cp4-listen-read'],
      title: L('Four-week checkpoint', 'Kiểm tra định kỳ bốn tuần'),
      steps: [
        info('w16d06-c-intro', L('Your checkpoint for weeks 13–16', 'Bài kiểm tra định kỳ tuần 13–16'), [
          { t: 'p', text: L('Twelve questions: three per week, including listening questions. Aim for at least nine correct. This is a self-check for practice, not an official or scored test; if you miss several questions on one week, go back to that week’s lessons.', 'Mười hai câu hỏi: mỗi tuần ba câu, có cả câu nghe. Hãy cố gắng đúng ít nhất chín câu. Đây là bài tự kiểm tra để luyện tập, không phải bài thi chính thức hay có chấm điểm; nếu bạn sai nhiều câu của cùng một tuần, hãy học lại các bài của tuần đó.') },
        ]),
        mcq('w16d06-c1', 'grammar', 'participles', L('Week 13: Vous avez … le journal ce matin ? (lire)', 'Tuần 13: Vous avez … le journal ce matin ? (lire)'), ['lu', 'lit', 'lisez'], 0, L('lire → lu.', 'lire → lu.')),
        text('w16d06-c2', 'grammar', 'passe-compose', L('Week 13: complete with prendre in the passé composé: Hier, j’___ le métro.', 'Tuần 13: hoàn thành với prendre ở passé composé: Hier, j’___ le métro.'), ['ai pris'], L('prendre → pris.', 'prendre → pris.'), { frame: 'Hier, j’___ le métro.' }),
        mcq('w16d06-c3', 'listening', 'experiences', L('Week 13: listen. Has she ever visited Paris?', 'Tuần 13: nghe. Cô ấy đã từng đến Paris chưa?'), ['Yes, once', 'No, never', 'Yes, many times'], 1, L('Je ne suis jamais allée à Paris: never.', 'Je ne suis jamais allée à Paris: chưa bao giờ.'), { audio: 'Je ne suis jamais allée à Paris.', optionsVi: ['Rồi, một lần', 'Chưa, chưa bao giờ', 'Rồi, nhiều lần'] }),
        mcq('w16d06-c4', 'grammar', 'passe-compose-etre', L('Week 14: Mei … restée à la maison dimanche.', 'Tuần 14: Mei … restée à la maison dimanche.'), ['a', 'est', 'es'], 1, L('rester takes être: elle est restée.', 'rester đi với être: elle est restée.')),
        mcq('w16d06-c5', 'grammar', 'passe-compose-etre', L('Week 14: Hugo et Minh … au cinéma samedi.', 'Tuần 14: Hugo et Minh … au cinéma samedi.'), ['sont allés', 'sont allé', 'ont allé'], 0, L('Two men: ils sont allés.', 'Hai người đàn ông: ils sont allés.')),
        mcq('w16d06-c6', 'grammar', 'biography', L('Week 14: Mme Dubois est née … Bordeaux.', 'Tuần 14: Mme Dubois est née … Bordeaux.'), ['en', 'au', 'à'], 2, L('A city: à Bordeaux.', 'Một thành phố: à Bordeaux.')),
        text('w16d06-c7', 'grammar', 'imparfait', L('Week 15: complete with jouer in the imparfait: Enfant, je ___ dans la rue.', 'Tuần 15: hoàn thành với jouer ở imparfait: Enfant, je ___ dans la rue.'), ['jouais'], L('je jou- + -ais.', 'je jou- + -ais.'), { frame: 'Enfant, je ___ dans la rue.' }),
        mcq('w16d06-c8', 'grammar', 'imparfait', L('Week 15: Quand j’étais petit, il y … beaucoup de bruit dans notre rue.', 'Tuần 15: Quand j’étais petit, il y … beaucoup de bruit dans notre rue.'), ['avait', 'a eu', 'était'], 0, L('A description of how it was: il y avait.', 'Miêu tả ngày xưa thế nào: il y avait.')),
        mcq('w16d06-c9', 'listening', 'imparfait', L('Week 15: listen. Habit or one event?', 'Tuần 15: nghe. Thói quen hay một sự việc?'), ['habit (imparfait)', 'one event (passé composé)'], 0, L('nous allions + chaque été = a habit.', 'nous allions + chaque été = thói quen.'), { audio: 'Chaque été, nous allions à la mer.', optionsVi: ['thói quen (imparfait)', 'một sự việc (passé composé)'] }),
        mcq('w16d06-c10', 'grammar', 'pc-imparfait', L('Week 16: Je … quand on a sonné à la porte.', 'Tuần 16: Je … quand on a sonné à la porte.'), ['ai dormi', 'dormais', 'dors'], 1, L('Background interrupted by an event: je dormais.', 'Bối cảnh bị một sự việc cắt ngang: je dormais.')),
        mcq('w16d06-c11', 'grammar', 'pc-imparfait', L('Week 16: Il faisait beau. Soudain, il …', 'Tuần 16: Il faisait beau. Soudain, il …'), ['pleuvait', 'pleut', 'a plu'], 2, L('soudain + a change: il a plu.', 'soudain + một thay đổi: il a plu.')),
        mcq('w16d06-c12', 'listening', 'pc-imparfait', L('Week 16: listen. Scene or event?', 'Tuần 16: nghe. Khung cảnh hay sự việc?'), ['scene (imparfait)', 'event (passé composé)'], 1, L('quelqu’un a crié: an event.', 'quelqu’un a crié: một sự việc.'), { audio: 'Tout à coup, quelqu’un a crié.', optionsVi: ['khung cảnh (imparfait)', 'sự việc (passé composé)'] }),
      ],
    },
  ],
};

day.provenance.created = '2026-11-30';

day.provenance.created = '2026-11-30';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-11-30', by: 'Claude (AI acting as French teacher) + automated QA', notes: "Checkpoint covers three items per week 13-16 with two listening items. A story error fixed: Carmen lives in Madrid, so Sofia et Carmen sont allées à Madrid made no sense; replaced with Linh and Léa's Saturday market trip (week 12). A speaking reference modelled hesitation around an untaught object pronoun; cleaned. Dates and facts (Mme Dubois born in Bordeaux, Max the dog) verified against docs/CHARACTERS.md." };

require('./_culture')(day);
module.exports = day;
