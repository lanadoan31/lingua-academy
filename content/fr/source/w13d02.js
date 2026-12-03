// Week 13 · Day 2 — Hearing the passé composé: je / j’ai, il parle / il a parlé; sport and everyday stories. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-match', fr: 'match', pos: 'noun', gender: 'm', article: 'le', plural: 'matchs', ipa: 'matʃ', en: 'match, game', vi: 'trận đấu',
    ex: { fr: 'Tu as regardé le match hier ?', en: 'Did you watch the match yesterday?', vi: 'Hôm qua bạn có xem trận đấu không?' }, note: null },
  { id: 'v-equipe', fr: 'équipe', pos: 'noun', gender: 'f', article: 'l’', plural: 'équipes', ipa: 'e.kip', en: 'team', vi: 'đội',
    ex: { fr: 'Mon équipe préférée, c’est Marseille.', en: 'My favourite team is Marseille.', vi: 'Đội tôi thích nhất là Marseille.' }, note: L('mon équipe: mon before a vowel, although équipe is feminine (week 12).', 'mon équipe: mon trước nguyên âm, dù équipe là giống cái (tuần 12).') },
  { id: 'v-but', fr: 'but', pos: 'noun', gender: 'm', article: 'le', plural: 'buts', ipa: 'by(t)', en: 'goal', vi: 'bàn thắng; mục tiêu',
    ex: { fr: 'Lyon a marqué deux buts.', en: 'Lyon scored two goals.', vi: 'Lyon đã ghi hai bàn thắng.' }, note: L('The final t is often said in the singular [byt], but normally not in the plural [by].', 'Chữ t cuối thường được đọc ở số ít [byt], nhưng thường không đọc ở số nhiều [by].') },
  { id: 'v-marquer', fr: 'marquer', pos: 'verb', ipa: 'maʁ.ke', en: 'to score; to mark', vi: 'ghi (bàn); đánh dấu',
    ex: { fr: 'Qui a marqué ?', en: 'Who scored?', vi: 'Ai đã ghi bàn?' }, note: null },
  { id: 'v-stade', fr: 'stade', pos: 'noun', gender: 'm', article: 'le', plural: 'stades', ipa: 'stad', en: 'stadium', vi: 'sân vận động',
    ex: { fr: 'Le stade est plein.', en: 'The stadium is full.', vi: 'Sân vận động chật kín.' }, note: null },
  { id: 'v-fatigue', fr: 'fatigué / fatiguée', pos: 'adjective', ipa: 'fa.ti.ge', en: 'tired', vi: 'mệt',
    ex: { fr: 'Je suis très fatiguée ce matin.', en: 'I’m very tired this morning.', vi: 'Sáng nay tôi rất mệt.' }, note: L('An adjective after être: it agrees (fatigué, fatiguée, fatigués).', 'Tính từ sau être: phải hòa hợp (fatigué, fatiguée, fatigués).') },
  { id: 'v-nuit', fr: 'nuit', pos: 'noun', gender: 'f', article: 'la', plural: 'nuits', ipa: 'nɥi', en: 'night', vi: 'đêm',
    ex: { fr: 'Sofia a travaillé toute la nuit.', en: 'Sofia worked all night.', vi: 'Sofia đã làm việc suốt đêm.' }, note: L('Bonne nuit ! = Good night! (before sleeping). Bonsoir = good evening (when you arrive).', 'Bonne nuit ! = Chúc ngủ ngon! (trước khi ngủ). Bonsoir = chào buổi tối (khi gặp).') },
  { id: 'v-rater', fr: 'rater', pos: 'verb', ipa: 'ʁa.te', en: 'to miss (a bus, a train); to fail (informal)', vi: 'lỡ (xe buýt, tàu); trượt (thân mật)',
    ex: { fr: 'J’ai raté le tram !', en: 'I missed the tram!', vi: 'Tôi lỡ chuyến tàu điện rồi!' }, note: L('Informal but very common. A neutral verb with the same meaning comes later (manquer).', 'Thân mật nhưng rất phổ biến. Một động từ trung tính cùng nghĩa sẽ học sau (manquer).') },
];

const day = {
  ...meta(13, 2, 'a2', L('Did it happen? Hearing the past', 'Đã xảy ra chưa? Nghe thì quá khứ')),
  prerequisites: ['fr-a2-w13-d01'],
  outcomes: [
    { id: 'o-hear-pc', ...L('Hear the difference between the present and the passé composé (je / j’ai, il parle / il a parlé).', 'Nghe phân biệt thì hiện tại và passé composé (je / j’ai, il parle / il a parlé).') },
    { id: 'o-short-stories', ...L('Understand short spoken stories about a weekend, a match or a problem.', 'Hiểu những câu chuyện ngắn kể về cuối tuần, một trận đấu hay một sự cố.') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w13d02-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 5, 60: 7 }, outcomes: ['o-short-stories'],
      title: L('New words: sport and a long day', 'Từ mới: thể thao và một ngày dài'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w13d02-v-match', 'vocabulary', 'hobbies', L('Match each word with its meaning.', 'Nối mỗi từ với nghĩa của nó.'),
          [['le match', L('the match', 'trận đấu')], ['l’équipe', L('the team', 'đội')], ['le but', L('the goal', 'bàn thắng')],
           ['la nuit', L('the night', 'đêm')], ['fatigué', L('tired', 'mệt')], ['rater', L('to miss', 'lỡ')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w13d02-v-e1', 'vocabulary', 'hobbies', L('Lyon … deux buts.', 'Lyon … deux buts.'), ['a marqué', 'a perdu', 'a gagné'], 0, L('marquer un but = to score a goal.', 'marquer un but = ghi bàn.')),
      ],
    },
    {
      id: 'w13d02-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 7, 60: 9 }, outcomes: ['o-hear-pc'],
      title: L('Grammar by ear: present or past?', 'Ngữ pháp qua tai nghe: hiện tại hay quá khứ?'),
      grammarTopic: { id: 'g-pc-hearing', level: 'a2', title: L('Hearing the passé composé: je / j’ai, il parle / il a parlé', 'Nghe passé composé: je / j’ai, il parle / il a parlé') },
      steps: [
        info('w13d02-g-i1', L('Small sounds, big difference', 'Âm nhỏ, khác biệt lớn'), [
          { t: 'objective', text: L('By the end of this lesson you can hear whether someone is telling you what they do or what they did.', 'Cuối bài, bạn có thể nghe ra người khác đang nói điều họ làm hay điều họ đã làm.') },
          { t: 'table', head: [L('Present', 'Hiện tại'), L('Passé composé', 'Passé composé'), L('Listen for', 'Hãy nghe')], rows: [
            ['je parle [ʒə paʁl]', 'j’ai parlé [ʒe paʁ.le]', L('[ʒə] or [ʒe] at the start; [e] at the end', '[ʒə] hay [ʒe] ở đầu; [e] ở cuối')],
            ['il parle [il paʁl]', 'il a parlé [i.l‿a paʁ.le]', L('an extra [a] + [e] at the end', 'thêm âm [a] + [e] ở cuối')],
            ['nous parlons [nu paʁ.lɔ̃]', 'nous avons parlé [nu.z‿a.vɔ̃ paʁ.le]', L('the liaison [z] + avons', 'âm nối [z] + avons')],
            ['ils parlent [il paʁl]', 'ils ont parlé [il.z‿ɔ̃ paʁ.le]', L('the liaison [z] + ont', 'âm nối [z] + ont')]] },
          { t: 'tip', text: L('The ending -é sounds like a clear [e], as in the English “café”. Smile a little and keep your lips still.', 'Đuôi -é đọc là [e] rõ ràng, như trong chữ “café”. Hơi mỉm cười và giữ môi yên.') },
          { t: 'tip', text: L('Time words help too: hier, la semaine dernière, il y a deux jours → past.', 'Từ chỉ thời gian cũng giúp bạn: hier, la semaine dernière, il y a deux jours → quá khứ.') },
        ]),
        mcq('w13d02-g-e1', 'grammar', 'passe-compose', L('Which sentence is in the past?', 'Câu nào ở thì quá khứ?'), ['Il joue au football.', 'Il va jouer au football.', 'Il a joué au football.'], 2, L('il a + joué.', 'il a + joué.')),
        text('w13d02-g-e2', 'grammar', 'passe-compose', L('Complete with rater: J’___ le bus ce matin.', 'Hoàn thành với rater: J’___ le bus ce matin.'), ['ai raté'], L('j’ai raté.', 'j’ai raté.'), { frame: 'J’___ le bus ce matin.' }),
        mcq('w13d02-g-e3', 'grammar', 'passe-compose', L('Nous … gagné le match !', 'Nous … gagné le match !'), ['avons', 'avez', 'sommes'], 0, L('nous avons gagné.', 'nous avons gagné.')),
        text('w13d02-g-e4', 'grammar', 'adjectives', L('Complete with fatigué: Sofia est très ___.', 'Hoàn thành với fatigué: Sofia est très ___.'), ['fatiguée'], L('Sofia is a woman: fatiguée.', 'Sofia là nữ: fatiguée.'), { frame: 'Sofia est très ___.' }),
      ],
    },
    {
      id: 'w13d02-listen', type: 'listening', skill: 'listening', minutes: { 45: 15, 60: 20 }, outcomes: ['o-short-stories', 'o-hear-pc'],
      title: L('Listening: three short stories', 'Nghe: ba câu chuyện ngắn'),
      steps: [
        { id: 'w13d02-l-d1', kind: 'dialogue', heading: L('Au café, lundi matin', 'Au café, lundi matin'), context: L('Monday morning. Hugo comes into the café where Karim works. Lyon played Marseille on Sunday (an invented match).', 'Sáng thứ hai. Hugo vào quán cà phê nơi Karim làm việc. Chủ nhật, Lyon đã đá với Marseille (một trận đấu hư cấu).'), lines: [
          { sp: 'Hugo', fr: 'Salut Karim ! Tu as regardé le match hier ?', en: 'Hi Karim! Did you watch the match yesterday?', vi: 'Chào Karim! Hôm qua cậu có xem trận đấu không?' },
          { sp: 'Karim', fr: 'Oui, ici, au café, l’après-midi, avec des clients. Lyon a gagné, deux à un…', en: 'Yes, here at the café, in the afternoon, with some customers. Lyon won, two–one…', vi: 'Có, ở đây, trong quán, buổi chiều, với mấy vị khách. Lyon thắng, hai một…' },
          { sp: 'Hugo', fr: 'Super ! Qui a marqué ?', en: 'Great! Who scored?', vi: 'Tuyệt! Ai ghi bàn thế?' },
          { sp: 'Karim', fr: 'Je ne sais pas, j’ai fermé les yeux ! Tu sais, moi, mon équipe, c’est Marseille. Les clients ont chanté pendant une heure…', en: 'I don’t know, I closed my eyes! You know, my team is Marseille. The customers sang for an hour…', vi: 'Tớ không biết, tớ nhắm mắt lại rồi! Cậu biết mà, đội của tớ là Marseille. Khách hát suốt một tiếng…' },
          { sp: 'Hugo', fr: 'Pauvre Karim ! Allez, un café, s’il te plaît. C’est moi qui paie !', en: 'Poor Karim! Come on, a coffee, please. It’s on me!', vi: 'Tội nghiệp Karim! Thôi nào, cho tớ một cà phê. Tớ mời!' }],
          glossary: [['deux à un', L('two–one (2–1)', 'hai một (2–1)')], ['fermer les yeux', L('to close your eyes', 'nhắm mắt')], ['C’est moi qui paie !', L('It’s on me! (I’m paying)', 'Tớ mời! (tớ trả tiền)')]] },
        mcq('w13d02-l-q1', 'listening', 'hobbies', L('What was the score?', 'Tỉ số là bao nhiêu?'), ['Lyon 2, Marseille 1', 'Marseille 2, Lyon 1', 'Lyon 1, Marseille 1'], 0, L('Lyon a gagné, deux à un.', 'Lyon a gagné, deux à un.')),
        mcq('w13d02-l-q2', 'listening', 'hobbies', L('Why doesn’t Karim know who scored?', 'Tại sao Karim không biết ai ghi bàn?'), ['He was working in the kitchen', 'He closed his eyes: he supports Marseille', 'He didn’t watch the match'], 1, L('j’ai fermé les yeux… mon équipe, c’est Marseille.', 'j’ai fermé les yeux… mon équipe, c’est Marseille.'), { optionsVi: ['Anh ấy đang làm trong bếp', 'Anh ấy nhắm mắt: anh ấy cổ vũ Marseille', 'Anh ấy không xem trận đấu'] }),
        { id: 'w13d02-l-d2', kind: 'dialogue', heading: L('Encore en retard !', 'Encore en retard !'), context: L('Thursday, 18 h 15, at the café. Linh has been waiting for Bastien for their language exchange.', 'Thứ năm, 18 giờ 15, ở quán cà phê. Linh đã đợi Bastien cho buổi trao đổi ngôn ngữ.'), lines: [
          { sp: 'Bastien', fr: 'Désolé, Linh ! J’ai raté le tram, et j’ai attendu le suivant pendant vingt minutes.', en: 'Sorry, Linh! I missed the tram, and I waited for the next one for twenty minutes.', vi: 'Xin lỗi Linh! Tớ lỡ chuyến tàu điện, và tớ đã đợi chuyến sau hai mươi phút.' },
          { sp: 'Linh', fr: 'Ce n’est pas grave. Tu as passé un bon week-end ?', en: 'Never mind. Did you have a good weekend?', vi: 'Không sao đâu. Cuối tuần của cậu vui chứ?' },
          { sp: 'Bastien', fr: 'J’ai beaucoup travaillé pour l’université : j’ai dessiné les plans d’une maison. Et j’ai téléphoné à ma grand-mère : elle a déjà acheté les légumes pour le phở de dimanche !', en: 'I worked a lot for university: I drew the plans of a house. And I phoned my grandmother: she has already bought the vegetables for Sunday’s phở!', vi: 'Tớ học rất nhiều cho trường: tớ đã vẽ bản thiết kế một ngôi nhà. Và tớ đã gọi cho bà: bà đã mua sẵn rau cho món phở chủ nhật rồi!' },
          { sp: 'Linh', fr: 'Super ! J’ai déjà acheté mon billet pour Grenoble.', en: 'Great! I’ve already bought my ticket to Grenoble.', vi: 'Tuyệt! Tớ đã mua vé đi Grenoble rồi.' }],
          glossary: [['attendre (j’ai attendu)', L('to wait (for) (I waited)', 'đợi (tôi đã đợi)')], ['le suivant', L('the next one', 'chuyến sau')], ['dessiner', L('to draw', 'vẽ')], ['les plans', L('the plans (of a building)', 'bản thiết kế')]] },
        mcq('w13d02-l-q3', 'listening', 'passe-compose', L('Why is Bastien late?', 'Tại sao Bastien đến muộn?'), ['He forgot', 'He missed the tram', 'He worked late'], 1, L('J’ai raté le tram.', 'J’ai raté le tram.'), { optionsVi: ['Anh ấy quên', 'Anh ấy lỡ chuyến tàu điện', 'Anh ấy làm việc muộn'] }),
        mcq('w13d02-l-q4', 'listening', 'passe-compose', L('What has Bastien’s grandmother already done?', 'Bà của Bastien đã làm gì rồi?'), ['Bought the vegetables for the phở', 'Cooked the phở', 'Bought a train ticket'], 0, L('elle a déjà acheté les légumes pour le phở.', 'elle a déjà acheté les légumes pour le phở.'), { optionsVi: ['Mua rau cho món phở', 'Nấu phở', 'Mua vé tàu'] }),
        { id: 'w13d02-l-d3', kind: 'dialogue', heading: L('Un message de Sofia', 'Un message de Sofia'), context: L('Friday morning. Sofia leaves a voice message for Mei.', 'Sáng thứ sáu. Sofia để lại lời nhắn thoại cho Mei.'), lines: [
          { sp: 'Sofia', fr: 'Coucou Mei, c’est Sofia. J’ai travaillé toute la nuit à l’hôpital et je suis très fatiguée. J’ai oublié mes clés ! Tu es à l’appartement ? Je suis devant la porte, merci !', en: 'Hi Mei, it’s Sofia. I worked all night at the hospital and I’m very tired. I forgot my keys! Are you at the flat? I’m in front of the door, thanks!', vi: 'Chào Mei, Sofia đây. Mình đã làm việc suốt đêm ở bệnh viện và mình mệt lắm. Mình quên chìa khóa rồi! Cậu có ở căn hộ không? Mình đang đứng trước cửa, cảm ơn nhé!' }],
          glossary: [['Coucou !', L('Hi! (very friendly)', 'Chào! (rất thân mật)')]] },
        mcq('w13d02-l-q5', 'listening', 'passe-compose', L('What is Sofia’s problem?', 'Sofia gặp vấn đề gì?'), ['She lost her phone', 'She missed the bus', 'She forgot her keys'], 2, L('J’ai oublié mes clés !', 'J’ai oublié mes clés !'), { optionsVi: ['Cô ấy mất điện thoại', 'Cô ấy lỡ xe buýt', 'Cô ấy quên chìa khóa'] }),
        dictation('w13d02-l-dict1', 'J’ai raté le tram ce matin.', L('j’ai + raté (-é); tram ends in m.', 'j’ai + raté (-é); tram kết thúc bằng m.')),
        dictation('w13d02-l-dict2', 'Ils ont gagné le match.', L('ils ont [il.z‿ɔ̃] + gagné.', 'ils ont [il.z‿ɔ̃] + gagné.')),
      ],
    },
    {
      id: 'w13d02-pron', type: 'pronunciation', skill: 'pronunciation', minutes: { 45: 8, 60: 10 }, outcomes: ['o-hear-pc'],
      title: L('Pronunciation: [ə] and [e]', 'Phát âm: [ə] và [e]'),
      steps: [
        info('w13d02-p-i1', L('je [ʒə] or j’ai [ʒe]?', 'je [ʒə] hay j’ai [ʒe]?'), [
          { t: 'p', text: L('[ə] (je, le, ce) is short and relaxed, with slightly rounded lips. [e] (j’ai, les, -é) is tense, with spread lips. This one sound changes the tense: je parle / j’ai parlé.', '[ə] (je, le, ce) ngắn và thả lỏng, môi hơi tròn. [e] (j’ai, les, -é) căng, môi kéo sang hai bên. Chỉ một âm này làm thay đổi thì: je parle / j’ai parlé.') },
          { t: 'say', items: [['je', 'ʒə'], ['j’ai', 'ʒe'], ['le match', 'lə matʃ'], ['les matchs', 'le matʃ'], ['j’ai gagné', 'ʒe ga.ɲe']] },
        ]),
        mcq('w13d02-p-q1', 'pronunciation', 'passe-compose', L('Listen. Which do you hear?', 'Nghe. Bạn nghe thấy câu nào?'), ['je regarde', 'j’ai regardé'], 1, L('[ʒe] at the start and [e] at the end: j’ai regardé.', '[ʒe] ở đầu và [e] ở cuối: j’ai regardé.'), { audio: 'J’ai regardé.' }),
        mcq('w13d02-p-q2', 'pronunciation', 'passe-compose', L('Listen. Which do you hear?', 'Nghe. Bạn nghe thấy câu nào?'), ['il travaille', 'il a travaillé'], 0, L('No [a], no final [e]: il travaille.', 'Không có [a], không có [e] cuối: il travaille.'), { audio: 'Il travaille.' }),
        mcq('w13d02-p-q3', 'pronunciation', 'passe-compose', L('Listen. Which do you hear?', 'Nghe. Bạn nghe thấy câu nào?'), ['ils marquent', 'ils ont marqué'], 1, L('The liaison [z] + ont: ils ont marqué.', 'Âm nối [z] + ont: ils ont marqué.'), { audio: 'Ils ont marqué.' }),
        { id: 'w13d02-p-rep', kind: 'repeat', heading: L('Listen and repeat', 'Nghe và nhắc lại'), items: [
          { fr: 'J’ai raté le tram.', ipa: 'ʒe ʁa.te lə tʁam' }, { fr: 'Nous avons gagné !', ipa: 'nu.z‿a.vɔ̃ ga.ɲe' },
          { fr: 'Elle a travaillé toute la nuit.', ipa: 'ɛ.l‿a tʁa.va.je tut la nɥi' }, { fr: 'Je regarde, j’ai regardé.', ipa: 'ʒə ʁə.gaʁd ʒe ʁə.gaʁ.de' }] },
      ],
    },
    {
      id: 'w13d02-produce', type: 'production', skill: 'speaking', minutes: { 45: 5, 60: 7 }, outcomes: ['o-short-stories'],
      title: L('Speaking and writing: explain a problem', 'Nói và viết: giải thích một sự cố'),
      steps: [
        { id: 'w13d02-s1', kind: 'speak', skill: 'speaking',
          prompt: L('You arrive late at a language exchange. Apologise and explain what happened (two sentences in the passé composé).', 'Bạn đến muộn buổi trao đổi ngôn ngữ. Xin lỗi và giải thích chuyện gì đã xảy ra (hai câu ở thì passé composé).'),
          question: 'Ah, te voilà ! Il est six heures et demie !', reference: 'Désolée ! J’ai raté le bus et j’ai attendu le suivant pendant quinze minutes.' },
        { id: 'w13d02-w1', kind: 'write', skill: 'writing', optional45: true,
          prompt: L('Text a flatmate: you forgot something at home (keys, phone, wallet…) and ask for help.', 'Nhắn tin cho bạn cùng nhà: bạn quên một thứ ở nhà (chìa khóa, điện thoại, ví…) và nhờ giúp đỡ.'),
          model: 'Salut Paul ! J’ai oublié mon portefeuille sur la table de la cuisine. Tu es à l’appartement ? Merci !',
          hints: [{ re: "(?<![a-zà-ÿœ])(ai|as|a|avons|avez|ont) (oublié|laissé)(?![a-zà-ÿœ])", label: L('j’ai oublié…', 'Đã có j’ai oublié…'), miss: L('Say what you forgot: J’ai oublié…', 'Nói bạn đã quên gì: J’ai oublié…') },
            { re: '\\?', label: L('A question.', 'Đã có câu hỏi.'), miss: L('Ask for help with a question.', 'Nhờ giúp đỡ bằng một câu hỏi.') }],
          checklist: [L('j’ai oublié + mon / ma / mes.', 'j’ai oublié + mon / ma / mes.'), L('Informal register for a flatmate: Salut, tu.', 'Ngữ vực thân mật với bạn cùng nhà: Salut, tu.')] },
      ],
    },
    {
      id: 'w13d02-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 5, 60: 7 }, outcomes: ['o-hear-pc'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        mcq('w13d02-c1', 'listening', 'passe-compose', L('Listen. Present or past?', 'Nghe. Hiện tại hay quá khứ?'), ['present', 'past (passé composé)'], 1, L('nous avons + dansé.', 'nous avons + dansé.'), { audio: 'Nous avons dansé.', optionsVi: ['hiện tại', 'quá khứ (passé composé)'] }),
        text('w13d02-c2', 'grammar', 'passe-compose', L('Translate: “She forgot her keys.”', 'Dịch: “Cô ấy đã quên chìa khóa.”'), ['Elle a oublié ses clés.', 'Elle a oublié ses clefs.'], L('elle a oublié + ses (plural).', 'elle a oublié + ses (số nhiều).')),
        order('w13d02-c3', 'grammar', 'passe-compose', L('Put the words in order: “Who scored the goal?”', 'Sắp xếp các từ: “Ai đã ghi bàn?”'),
          ['Qui', 'a', 'marqué', 'le', 'but'], L('Qui a marqué le but ?', 'Qui a marqué le but ?'), ['but', 'marqué', 'Qui', 'le', 'a']),
      ],
    },
  ],
};

day.provenance.created = '2026-11-30';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-11-30', by: 'Claude (AI acting as French teacher) + automated QA', notes: "Karim watched the match at the café “until midnight”, but his hours are daytime; the match is now in the afternoon and the singing lasts an hour. A table cell had a Cyrillic letter inside an IPA transcription; replaced. Checked: [ʒə] / [ʒe], liaison in nous avons / ils ont, but [by(t)] singular vs [by] plural, rater as informal; Sofia’s night shift on a Thursday." };

require('./_culture')(day);
module.exports = day;
