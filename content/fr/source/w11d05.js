// Week 11 · Day 5 — Speaking: making arrangements (where, when, changing the time, being late). AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-onseretrouve', fr: 'On se retrouve…', pos: 'expression', ipa: 'ɔ̃ sə ʁə.tʁuv', en: 'Let’s meet… / We’ll meet…', vi: 'Chúng ta gặp nhau…',
    ex: { fr: 'On se retrouve devant le cinéma ?', en: 'Shall we meet in front of the cinema?', vi: 'Mình gặp nhau trước rạp chiếu phim nhé?' }, note: L('From se retrouver (to meet up). Learn it as a phrase for now.', 'Từ se retrouver (gặp nhau). Bây giờ hãy học như một cụm từ.') },
  { id: 'v-camarche', fr: 'Ça marche !', pos: 'expression', ipa: 'sa maʁʃ', en: 'OK! That works! (informal)', vi: 'Được đấy! Ổn! (thân mật)',
    ex: { fr: 'À 20 heures ? — Ça marche !', en: 'At 8 p.m.? — OK!', vi: 'Lúc 20 giờ nhé? — Được!' }, note: L('marcher = to walk; also “to work” for plans and machines.', 'marcher = đi bộ; cũng có nghĩa “ổn, chạy được” với kế hoạch và máy móc.') },
  { id: 'v-catev', fr: 'Ça te va ?', pos: 'expression', ipa: 'sa tə va', en: 'Does that suit you? Is that OK for you?', vi: 'Thế có được không? Bạn thấy ổn không?',
    ex: { fr: 'Samedi à midi, ça te va ?', en: 'Saturday at noon, is that OK for you?', vi: 'Thứ bảy lúc 12 giờ trưa, bạn thấy được không?' }, note: L('Answer: Oui, ça me va. Polite form: Ça vous va ?', 'Trả lời: Oui, ça me va. Dạng lịch sự: Ça vous va ?') },
  { id: 'v-plutot', fr: 'plutôt', pos: 'adverb', ipa: 'ply.to', en: 'rather, instead', vi: 'thì hơn, đúng hơn',
    ex: { fr: 'Plutôt à 19 heures ?', en: 'At 7 p.m. instead?', vi: 'Lúc 19 giờ thì hơn nhé?' }, note: L('Use it to suggest another time or place.', 'Dùng để đề nghị thời gian hoặc địa điểm khác.') },
  { id: 'v-enretard', fr: 'en retard', pos: 'expression', ipa: 'ɑ̃ ʁə.taʁ', en: 'late', vi: 'trễ, muộn',
    ex: { fr: 'Désolé, je suis en retard !', en: 'Sorry, I’m late!', vi: 'Xin lỗi, tôi đến muộn!' }, note: L('For a person or a train: être en retard. Late in the day = tard.', 'Với người hoặc tàu xe: être en retard. Muộn trong ngày = tard.') },
  { id: 'v-alheure', fr: 'à l’heure', pos: 'expression', ipa: 'a lœʁ', en: 'on time', vi: 'đúng giờ',
    ex: { fr: 'Le train est à l’heure.', en: 'The train is on time.', vi: 'Tàu đến đúng giờ.' }, note: null },
  { id: 'v-tot', fr: 'tôt', pos: 'adverb', ipa: 'to', en: 'early', vi: 'sớm',
    ex: { fr: 'Le marché commence tôt, à 6 heures.', en: 'The market starts early, at 6.', vi: 'Chợ bắt đầu sớm, lúc 6 giờ.' }, note: L('trop tôt = too early.', 'trop tôt = sớm quá.') },
  { id: 'v-tard', fr: 'tard', pos: 'adverb', ipa: 'taʁ', en: 'late (in the day)', vi: 'muộn, khuya',
    ex: { fr: 'Il est tard, je rentre.', en: 'It’s late, I’m going home.', vi: 'Muộn rồi, tôi về đây.' }, note: L('plus tard = later. À plus tard ! = See you later!', 'plus tard = sau. À plus tard ! = Hẹn gặp lại sau!') },
];

const day = {
  ...meta(11, 5, 'a1', L('Where shall we meet? Making arrangements', 'Gặp nhau ở đâu? Hẹn gặp')),
  prerequisites: ['fr-a1-w11-d04'],
  outcomes: [
    { id: 'o-arrange', ...L('Agree on a place and a time to meet, and suggest another time.', 'Thống nhất địa điểm và thời gian gặp, và đề nghị thời gian khác.') },
    { id: 'o-late', ...L('Say you are going to be late and apologise.', 'Nói bạn sẽ đến muộn và xin lỗi.') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w11d05-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 6, 60: 8 }, outcomes: ['o-arrange'],
      title: L('New words: meeting up', 'Từ mới: hẹn gặp'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w11d05-v-match', 'vocabulary', 'invitations', L('Match each expression with its meaning.', 'Nối mỗi cụm từ với nghĩa của nó.'),
          [['Ça marche !', L('OK! That works!', 'Được đấy!')], ['plutôt', L('rather, instead', 'thì hơn')], ['en retard', L('late', 'muộn')],
           ['à l’heure', L('on time', 'đúng giờ')], ['tôt', L('early', 'sớm')], ['tard', L('late (in the day)', 'khuya, muộn')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w11d05-v-e1', 'vocabulary', 'invitations', L('Your train arrives 20 minutes after the time. It is…', 'Tàu của bạn đến muộn 20 phút. Nó…'), ['à l’heure', 'en retard', 'tôt'], 1, L('en retard = late.', 'en retard = muộn.'), { optionsVi: ['đúng giờ', 'muộn', 'sớm'] }),
      ],
    },
    {
      id: 'w11d05-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 9, 60: 12 }, outcomes: ['o-arrange', 'o-late'],
      title: L('Useful phrases: arranging to meet', 'Mẫu câu hữu ích: hẹn gặp'),
      grammarTopic: { id: 'g-arrangements', level: 'a1', title: L('Making arrangements: place, time, changes, lateness', 'Hẹn gặp: địa điểm, thời gian, thay đổi, đến muộn') },
      steps: [
        info('w11d05-g-i1', L('Where and when?', 'Ở đâu và khi nào?'), [
          { t: 'objective', text: L('By the end of this lesson you can arrange to meet a friend and change the plan if needed.', 'Cuối bài, bạn có thể hẹn gặp một người bạn và thay đổi kế hoạch nếu cần.') },
          { t: 'table', head: [L('To…', 'Để…'), L('Useful French', 'Tiếng Pháp hữu ích')], rows: [
            [L('ask where', 'hỏi ở đâu'), 'On se retrouve où ?'],
            [L('ask when', 'hỏi khi nào'), 'À quelle heure ? On se retrouve quand ?'],
            [L('suggest', 'đề nghị'), 'Devant la gare, à 19 h ? Ça te va ? / Ça vous va ?'],
            [L('suggest another time', 'đề nghị giờ khác'), 'Plutôt à 20 h ? Un peu plus tard ? Je ne peux pas à 19 h : je travaille.'],
            [L('agree', 'đồng ý'), 'D’accord ! Ça marche ! Oui, ça me va. Parfait !'],
            [L('confirm', 'xác nhận'), 'Alors, jeudi, 20 h, devant la station. À jeudi !']] },
          { t: 'tip', text: L('On + present is the usual way to talk about “we” plans: On se retrouve à 8 h ? On va au cinéma ?', 'On + hiện tại là cách thông dụng để nói về dự định của “chúng ta”: On se retrouve à 8 h ? On va au cinéma ?') },
        ]),
        info('w11d05-g-i2', L('Being late', 'Đến muộn'), [
          { t: 'examples', rows: [
            ['Désolé(e), je vais être en retard.', L('Sorry, I’m going to be late.', 'Xin lỗi, mình sẽ đến muộn.')],
            ['J’arrive dans dix minutes.', L('I’ll be there in ten minutes.', 'Mười phút nữa mình đến.')],
            ['Le tram est en retard.', L('The tram is late.', 'Tàu điện đến muộn.')],
            ['Pas de problème, je t’attends.', L('No problem, I’ll wait for you.', 'Không sao, mình đợi bạn.')]] },
          { t: 'p', text: L('dans + time = in (from now): dans dix minutes, dans une heure. The near future is useful here: je vais être en retard.', 'dans + thời gian = sau (kể từ bây giờ): dans dix minutes, dans une heure. Tương lai gần rất hữu ích ở đây: je vais être en retard.') },
          { t: 'mistakes', rows: [
            ['Je suis tard.', 'Je suis en retard.', L('A person is en retard; tard is for the time of day.', 'Người thì en retard; tard dùng cho thời điểm trong ngày.')],
            ['J’arrive en dix minutes.', 'J’arrive dans dix minutes.', L('“In ten minutes (from now)” = dans.', '“Mười phút nữa” = dans.')],
            ['On retrouve où ?', 'On se retrouve où ?', L('Keep se in this phrase.', 'Giữ se trong cụm này.')]] },
        ]),
        mcq('w11d05-g-e1', 'grammar', 'invitations', L('Ask where to meet:', 'Hỏi gặp nhau ở đâu:'), ['On se retrouve où ?', 'Tu es où ?', 'C’est où, la gare ?'], 0, L('On se retrouve où ?', 'On se retrouve où ?')),
        mcq('w11d05-g-e2', 'grammar', 'invitations', L('Your friend suggests 7 p.m. but you prefer 8 p.m.:', 'Bạn của bạn đề nghị 19 giờ nhưng bạn muốn 20 giờ:'), ['Ça marche !', 'Plutôt à 20 heures ?', 'Je suis en retard.'], 1, L('plutôt = instead.', 'plutôt = thì hơn.')),
        text('w11d05-g-e3', 'grammar', 'invitations', L('Translate: “Sorry, I’m late!”', 'Dịch: “Xin lỗi, mình đến muộn!”'), ['Désolé, je suis en retard !', 'Désolée, je suis en retard !', 'Pardon, je suis en retard !', 'Excuse-moi, je suis en retard !', 'Excusez-moi, je suis en retard !'], L('être en retard.', 'être en retard.')),
        text('w11d05-g-e4', 'grammar', 'invitations', L('Complete: J’arrive ___ cinq minutes. (in five minutes)', 'Hoàn thành: J’arrive ___ cinq minutes. (năm phút nữa)'), ['dans'], L('dans + time from now.', 'dans + khoảng thời gian kể từ bây giờ.'), { frame: 'J’arrive ___ cinq minutes.' }),
        mcq('w11d05-g-e5', 'grammar', 'futur-proche', L('Say “I’m going to be late”:', 'Nói “Mình sẽ đến muộn”:'), ['Je vais être en retard.', 'Je suis tard.', 'Je vais en retard.'], 0, L('aller + être + en retard.', 'aller + être + en retard.')),
        order('w11d05-g-e6', 'grammar', 'invitations', L('Put the words in order: “Shall we meet in front of the station at 8?”', 'Sắp xếp các từ: “Mình gặp nhau trước nhà ga lúc 8 giờ nhé?”'),
          ['On', 'se', 'retrouve', 'devant', 'la', 'gare', 'à', '20 h'], L('On se retrouve devant la gare à 20 h ?', 'On se retrouve devant la gare à 20 h ?'), ['gare', 'retrouve', 'On', 'à', 'devant', '20 h', 'se', 'la'], { alts: [['On', 'se', 'retrouve', 'à', '20 h', 'devant', 'la', 'gare']] }),
      ],
    },
    {
      id: 'w11d05-listen', type: 'listening', skill: 'listening', minutes: { 45: 9, 60: 12 }, outcomes: ['o-arrange', 'o-late'],
      title: L('Listening: on the phone', 'Nghe: qua điện thoại'),
      steps: [
        { id: 'w11d05-l-d1', kind: 'dialogue', heading: L('Going to Mei’s party together', 'Cùng đến bữa tiệc của Mei'), context: L('Linh phones Minh about the New Year party.', 'Linh gọi điện cho Minh về bữa tiệc năm mới.'), lines: [
          { sp: 'Linh', fr: 'Allô, Minh ? Pour jeudi, on se retrouve où ?', en: 'Hello, Minh? For Thursday, where shall we meet?', vi: 'Alô, Minh à? Thứ năm mình gặp nhau ở đâu?' },
          { sp: 'Minh', fr: 'Devant la station Croix-Rousse, ça te va ?', en: 'In front of Croix-Rousse station, is that OK for you?', vi: 'Trước ga Croix-Rousse, được không?' },
          { sp: 'Linh', fr: 'Oui, parfait. À 19 h 45 ?', en: 'Yes, perfect. At 7.45?', vi: 'Được, tuyệt. Lúc 19 giờ 45 nhé?' },
          { sp: 'Minh', fr: 'Plutôt à 20 h : je travaille jusqu’à 19 h 30.', en: 'At 8 instead: I work until 7.30.', vi: '20 giờ thì hơn: mình làm đến 19 giờ 30.' },
          { sp: 'Linh', fr: 'Ça marche ! Tu apportes quoi ?', en: 'OK! What are you bringing?', vi: 'Được! Bạn mang gì?' },
          { sp: 'Minh', fr: 'Une bouteille de jus de fruits. Et toi, les nems ?', en: 'A bottle of fruit juice. And you, the spring rolls?', vi: 'Một chai nước hoa quả. Còn bạn, nem rán à?' },
          { sp: 'Linh', fr: 'Oui ! Alors, jeudi, 20 h pile, devant la station. À jeudi !', en: 'Yes! So, Thursday, 8 sharp, in front of the station. See you Thursday!', vi: 'Ừ! Vậy thứ năm, đúng 20 giờ, trước ga. Hẹn thứ năm!' }],
          glossary: [['jusqu’à', L('until', 'cho đến')], ['pile', L('exactly, sharp (time)', 'đúng (giờ)')]] },
        mcq('w11d05-l-q1', 'listening', 'invitations', L('Where do they meet?', 'Họ gặp nhau ở đâu?'), ['At Mei’s flat', 'In front of Croix-Rousse station', 'At the café'], 1, L('Devant la station Croix-Rousse.', 'Devant la station Croix-Rousse.'), { optionsVi: ['Ở căn hộ của Mei', 'Trước ga Croix-Rousse', 'Ở quán cà phê'] }),
        mcq('w11d05-l-q2', 'listening', 'time', L('What time do they agree on?', 'Họ thống nhất lúc mấy giờ?'), ['19 h 30', '19 h 45', '20 h'], 2, L('Plutôt à 20 h… 20 h pile.', 'Plutôt à 20 h… 20 h pile.')),
        mcq('w11d05-l-q3', 'listening', 'invitations', L('Why can’t Minh come at 19 h 45?', 'Tại sao Minh không đến được lúc 19 giờ 45?'), ['He works until 19 h 30', 'His train is late', 'He is cooking'], 0, L('je travaille jusqu’à 19 h 30.', 'je travaille jusqu’à 19 h 30.'), { optionsVi: ['Anh ấy làm việc đến 19 giờ 30', 'Tàu của anh ấy đến muộn', 'Anh ấy đang nấu ăn'] }),
        { id: 'w11d05-l-d2', kind: 'dialogue', heading: L('Bastien is late (again)', 'Bastien lại đến muộn'), context: L('Thursday, 6 p.m. Linh is waiting at the café for her language exchange. Bastien phones.', 'Thứ năm, 18 giờ. Linh đang đợi ở quán cà phê để trao đổi ngôn ngữ. Bastien gọi điện.'), lines: [
          { sp: 'Bastien', fr: 'Linh ? Désolé, je vais être en retard. Le tram est bloqué.', en: 'Linh? Sorry, I’m going to be late. The tram is stuck.', vi: 'Linh à? Xin lỗi, mình sẽ đến muộn. Tàu điện bị kẹt.' },
          { sp: 'Linh', fr: 'Encore ! Tu arrives quand ?', en: 'Again! When will you get here?', vi: 'Lại nữa! Khi nào bạn đến?' },
          { sp: 'Bastien', fr: 'Dans vingt minutes, à peu près.', en: 'In about twenty minutes.', vi: 'Khoảng hai mươi phút nữa.' },
          { sp: 'Linh', fr: 'Pas de problème, je t’attends. Je prends un thé avec Karim !', en: 'No problem, I’ll wait for you. I’ll have a tea with Karim!', vi: 'Không sao, mình đợi bạn. Mình uống trà với Karim!' }],
          glossary: [['bloqué', L('stuck, blocked', 'bị kẹt')], ['encore', L('again', 'lại nữa')], ['à peu près', L('about, roughly', 'khoảng chừng')]] },
        mcq('w11d05-l-q4', 'listening', 'invitations', L('Why is Bastien late?', 'Tại sao Bastien đến muộn?'), ['He forgot', 'The tram is stuck', 'He is working'], 1, L('Le tram est bloqué.', 'Le tram est bloqué.'), { optionsVi: ['Anh ấy quên', 'Tàu điện bị kẹt', 'Anh ấy đang làm việc'] }),
        mcq('w11d05-l-q5', 'listening', 'time', L('When is he going to arrive?', 'Khi nào anh ấy đến?'), ['In about 20 minutes', 'In 10 minutes', 'At 7 p.m.'], 0, L('Dans vingt minutes, à peu près.', 'Dans vingt minutes, à peu près.'), { optionsVi: ['Khoảng 20 phút nữa', '10 phút nữa', 'Lúc 19 giờ'] }),
        { id: 'w11d05-l-rep', kind: 'repeat', heading: L('Listen and repeat', 'Nghe và nhắc lại'), items: [
          { fr: 'On se retrouve où ?', ipa: 'ɔ̃ sə ʁə.tʁuv u' }, { fr: 'Ça te va ?', ipa: 'sa tə va' },
          { fr: 'Plutôt à vingt heures ?', ipa: 'ply.to a vɛ̃.t‿œʁ' }, { fr: 'Je vais être en retard.', ipa: 'ʒə vɛ ɛtʁ ɑ̃ ʁə.taʁ' }] },
      ],
    },
    {
      id: 'w11d05-speak', type: 'production', skill: 'speaking', minutes: { 45: 14, 60: 18 }, outcomes: ['o-arrange', 'o-late'],
      title: L('Speaking: making plans', 'Nói: lên kế hoạch'),
      steps: [
        { id: 'w11d05-s1', kind: 'speak', skill: 'speaking', prompt: L('Your friend agrees to go to the cinema with you. Suggest a place and a time to meet.', 'Bạn của bạn đồng ý đi xem phim với bạn. Đề nghị địa điểm và thời gian gặp.'),
          question: 'D’accord pour le cinéma ! On se retrouve où ?', reference: 'On se retrouve devant le cinéma, à 19 h 30. Ça te va ?' },
        { id: 'w11d05-s2', kind: 'speak', skill: 'speaking', prompt: L('Your friend suggests 6 p.m., but you work until 6. Suggest a later time.', 'Bạn của bạn đề nghị 18 giờ, nhưng bạn làm việc đến 18 giờ. Đề nghị giờ muộn hơn.'),
          question: 'On se retrouve à 18 heures ?', reference: 'Je ne peux pas, je travaille jusqu’à 18 heures. Plutôt à 19 heures ?' },
        { id: 'w11d05-s3', kind: 'speak', skill: 'speaking', prompt: L('You are going to be 15 minutes late. Phone your friend, apologise and say when you will arrive.', 'Bạn sẽ đến muộn 15 phút. Gọi cho bạn của bạn, xin lỗi và nói khi nào bạn đến.'),
          question: 'Allô ? Tu es où ?', reference: 'Désolé, je vais être en retard. J’arrive dans quinze minutes.' },
        { id: 'w11d05-s4', kind: 'speak', skill: 'speaking', optional45: true, prompt: L('Confirm the plan: day, time, place.', 'Xác nhận kế hoạch: ngày, giờ, địa điểm.'),
          question: 'Alors, c’est d’accord ?', reference: 'Oui ! Alors, samedi, 15 h, devant la gare. À samedi !' },
      ],
    },
    {
      id: 'w11d05-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 7, 60: 10 }, outcomes: ['o-arrange'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        match('w11d05-c1', 'grammar', 'invitations', L('Match each question with a good answer.', 'Nối mỗi câu hỏi với câu trả lời phù hợp.'),
          [['On se retrouve où ?', L('Devant le café.', 'Devant le café.')], ['À quelle heure ?', L('À 19 h.', 'À 19 h.')], ['Ça te va ?', L('Oui, ça marche !', 'Oui, ça marche !')], ['Tu arrives quand ?', L('Dans dix minutes.', 'Dans dix minutes.')]],
          L('Place, time, agreement, arrival.', 'Địa điểm, thời gian, đồng ý, giờ đến.')),
        mcq('w11d05-c2', 'vocabulary', 'invitations', L('“À l’heure” means…', '“À l’heure” nghĩa là…'), ['late', 'on time', 'early'], 1, L('à l’heure = on time.', 'à l’heure = đúng giờ.'), { optionsVi: ['muộn', 'đúng giờ', 'sớm'] }),
        text('w11d05-c3', 'grammar', 'venir', L('Review from day 4: Vous ___ à la fête ? (venir)', 'Ôn ngày 4: Vous ___ à la fête ? (venir)'), ['venez'], L('vous venez.', 'vous venez.'), { frame: 'Vous ___ à la fête ?' }),
      ],
    },
  ],
};

day.provenance.created = '2026-11-30';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-11-30', by: 'Claude (AI acting as French teacher) + automated QA', notes: "A vocabulary example used a reflexive verb (je me lève, later); replaced. Checked: on se retrouve taught as a set phrase; en retard vs tard; dans + time from now; plutôt; ça te va / ça me va; continuity (Bastien often late, Thursday 6 p.m. at Karim’s café)." };

require('./_culture')(day);
module.exports = day;
