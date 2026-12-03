// Week 11 · Day 6 — Week 11 review and check. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const day = {
  ...meta(11, 6, 'a1', L('Week 11 review and check', 'Ôn tập và kiểm tra tuần 11')),
  prerequisites: ['fr-a1-w11-d05'],
  outcomes: [
    { id: 'o-w11-future', ...L('Talk about plans and the weather with the near future and faire.', 'Nói về dự định và thời tiết với tương lai gần và faire.') },
    { id: 'o-w11-imperative', ...L('Give and understand instructions with the imperative.', 'Đưa ra và hiểu chỉ dẫn bằng câu mệnh lệnh.') },
    { id: 'o-w11-invite', ...L('Invite, accept, refuse and arrange to meet (venir).', 'Mời, nhận lời, từ chối và hẹn gặp (venir).') },
  ],
  vocabulary: [],
  activities: [
    {
      id: 'w11d06-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 10, 60: 13 }, outcomes: ['o-w11-future', 'o-w11-imperative', 'o-w11-invite'],
      title: L('Review: near future, faire, imperative, venir', 'Ôn tập: tương lai gần, faire, mệnh lệnh, venir'),
      grammarTopic: { id: 'g-w11-review', level: 'a1', title: L('Week 11 grammar review', 'Ôn tập ngữ pháp tuần 11') },
      steps: [
        info('w11d06-g-sum', L('Week 11 at a glance', 'Tuần 11 tóm tắt'), [
          { t: 'list', items: [
            L('Near future: aller + infinitive: je vais travailler; negative je ne vais pas travailler. demain, ce soir, la semaine prochaine, bientôt.', 'Tương lai gần: aller + nguyên mẫu: je vais travailler; phủ định je ne vais pas travailler. demain, ce soir, la semaine prochaine, bientôt.'),
            L('faire: je fais, nous faisons, vous faites, ils font. Weather: il fait beau / froid / chaud, il pleut, il neige, il va pleuvoir.', 'faire: je fais, nous faisons, vous faites, ils font. Thời tiết: il fait beau / froid / chaud, il pleut, il neige, il va pleuvoir.'),
            L('Imperative: Regarde ! Allons ! Prenez ! (-er verbs and aller: no -s with tu). Negative: N’oublie pas !', 'Mệnh lệnh: Regarde ! Allons ! Prenez ! (động từ -er và aller: không có -s với tu). Phủ định: N’oublie pas !'),
            L('venir: je viens, nous venons, ils viennent; chez moi. Accept: Avec plaisir ! Refuse: Désolé(e), je ne peux pas : + reason.', 'venir: je viens, nous venons, ils viennent; chez moi. Nhận lời: Avec plaisir ! Từ chối: Désolé(e), je ne peux pas : + lý do.'),
            L('Arrangements: On se retrouve où ? À quelle heure ? Plutôt à 20 h ? Ça marche ! Je vais être en retard. J’arrive dans dix minutes.', 'Hẹn gặp: On se retrouve où ? À quelle heure ? Plutôt à 20 h ? Ça marche ! Je vais être en retard. J’arrive dans dix minutes.')] },
        ]),
        text('w11d06-g-e1', 'grammar', 'futur-proche', L('Near future: Elle travaille. → Elle ___.', 'Tương lai gần: Elle travaille. → Elle ___.'), ['va travailler'], L('elle va travailler.', 'elle va travailler.'), { frame: 'Elle ___.' }),
        mcq('w11d06-g-e2', 'grammar', 'faire', L('Qu’est-ce que vous … ce week-end ?', 'Qu’est-ce que vous … ce week-end ?'), ['faites', 'font', 'faisons'], 0, L('vous faites.', 'vous faites.')),
        mcq('w11d06-g-e3', 'grammar', 'imperative', L('(to a friend) … la fenêtre, s’il te plaît !', '(nói với bạn) … la fenêtre, s’il te plaît !'), ['Fermes', 'Fermez', 'Ferme'], 2, L('-er verb, tu: Ferme (no -s).', 'Động từ -er, tu: Ferme (không có -s).')),
        text('w11d06-g-e4', 'grammar', 'venir', L('Complete with venir: Mes parents ___ à Lyon demain.', 'Hoàn thành với venir: Mes parents ___ à Lyon demain.'), ['viennent'], L('ils viennent.', 'ils viennent.'), { frame: 'Mes parents ___ à Lyon demain.' }),
        order('w11d06-g-e5', 'grammar', 'weather', L('Put the words in order: “It’s going to snow tomorrow.”', 'Sắp xếp các từ: “Ngày mai trời sẽ có tuyết.”'),
          ['Il', 'va', 'neiger', 'demain'], L('Il va neiger demain.', 'Il va neiger demain.'), ['neiger', 'demain', 'Il', 'va'], { alts: [['Demain', 'il', 'va', 'neiger']] }),
      ],
    },
    {
      id: 'w11d06-listen', type: 'listening', skill: 'listening', minutes: { 45: 8, 60: 11 }, outcomes: ['o-w11-future', 'o-w11-imperative'],
      title: L('Listening check', 'Kiểm tra nghe'),
      steps: [
        { id: 'w11d06-l-d1', kind: 'dialogue', heading: L('A message from Mme Dubois', 'Tin nhắn của cô Dubois'), context: L('2 January. Mme Dubois leaves a voice message for her class.', 'Ngày 2 tháng một. Cô Dubois để lại tin nhắn thoại cho lớp.'), lines: [
          { sp: 'Mme Dubois', fr: 'Bonjour à tous, c’est Claire Dubois. Bonne année !', en: 'Hello everyone, it’s Claire Dubois. Happy New Year!', vi: 'Chào cả lớp, cô Claire Dubois đây. Chúc mừng năm mới!' },
          { sp: 'Mme Dubois', fr: 'Le cours va recommencer le lundi 4 janvier, à 18 h 30. Mais attention : nous allons changer de salle.', en: 'Class is going to start again on Monday 4 January at 6.30 p.m. But careful: we’re going to change rooms.', vi: 'Lớp sẽ học lại vào thứ hai ngày 4 tháng một, lúc 18 giờ 30. Nhưng chú ý: chúng ta sẽ đổi phòng.' },
          { sp: 'Mme Dubois', fr: 'Venez dans la salle 12, au premier étage.', en: 'Come to room 12, on the first floor.', vi: 'Các em đến phòng 12, ở tầng một.' },
          { sp: 'Mme Dubois', fr: 'Apportez votre cahier et n’oubliez pas : le mercredi 6, nous allons faire un petit test. À lundi !', en: 'Bring your exercise book and don’t forget: on Wednesday the 6th we’re going to do a little test. See you Monday!', vi: 'Mang theo vở và đừng quên: thứ tư ngày 6, chúng ta sẽ làm một bài kiểm tra nhỏ. Hẹn thứ hai!' }],
          glossary: [['changer de salle', L('to change rooms', 'đổi phòng')], ['la salle', L('the room (in a school)', 'phòng học')], ['au premier étage', L('on the first floor (one floor above the ground floor, le rez-de-chaussée)', 'ở tầng một — tức một tầng phía trên tầng trệt (le rez-de-chaussée); ở miền Bắc Việt Nam thường gọi là tầng 2')]] },
        mcq('w11d06-l-q1', 'listening', 'dates', L('When does the class start again?', 'Khi nào lớp học lại?'), ['Monday 4 January, 6.30 p.m.', 'Wednesday 6 January', 'Monday 11 January'], 0, L('le lundi 4 janvier, à 18 h 30.', 'le lundi 4 janvier, à 18 h 30.'), { optionsVi: ['Thứ hai 4 tháng một, 18 giờ 30', 'Thứ tư 6 tháng một', 'Thứ hai 11 tháng một'] }),
        mcq('w11d06-l-q2', 'listening', 'directions', L('Where is the class now?', 'Lớp học giờ ở đâu?'), ['Room 2, ground floor', 'Room 12, first floor', 'Room 12, second floor'], 1, L('la salle 12, au premier étage.', 'la salle 12, au premier étage.'), { optionsVi: ['Phòng 2, tầng trệt', 'Phòng 12, tầng một (trên tầng trệt)', 'Phòng 12, tầng hai (trên tầng trệt hai tầng)'] }),
        mcq('w11d06-l-q3', 'listening', 'futur-proche', L('What is going to happen on Wednesday the 6th?', 'Thứ tư ngày 6 sẽ có gì?'), ['A party', 'No class', 'A little test'], 2, L('nous allons faire un petit test.', 'nous allons faire un petit test.'), { optionsVi: ['Một bữa tiệc', 'Không có lớp', 'Một bài kiểm tra nhỏ'] }),
        dictation('w11d06-l-dict1', 'N’oubliez pas votre cahier.', L('N’ + oubliez + pas; votre (vous).', 'N’ + oubliez + pas; votre (vous).')),
      ],
    },
    {
      id: 'w11d06-read', type: 'reading', skill: 'reading', minutes: { 45: 7, 60: 9 }, outcomes: ['o-w11-invite', 'o-w11-future'],
      title: L('Reading check', 'Kiểm tra đọc'),
      steps: [
        { id: 'w11d06-r-text', kind: 'reading', heading: L('Messages du 31 décembre', 'Messages du 31 décembre'), words: 59, origin: 'original',
          paras: [
            'Mei (17 h) : Attention, il neige à la Croix-Rousse ! Prenez le métro, pas le vélo.',
            'Minh (17 h 30) : Pas de problème. Linh et moi, on arrive à 20 h.',
            'Hugo (18 h) : Désolé, Mei, je ne vais pas venir : je suis {{malade|a-malade}}. Bonne fête à tous !',
            'Paul (19 h) : Le repas est {{prêt|a-pret}} ! Il y a de la soupe, des légumes et trois desserts.'],
          annotations: {
            'a-malade': { fr: 'malade', en: 'ill, sick', vi: 'bị ốm', note: null },
            'a-pret': { fr: 'prêt / prête', en: 'ready', vi: 'sẵn sàng, xong', note: null } } },
        mcq('w11d06-r-q1', 'reading', 'weather', L('What is the weather like?', 'Thời tiết thế nào?'), ['It’s snowing', 'It’s raining', 'It’s sunny'], 0, L('il neige à la Croix-Rousse.', 'il neige à la Croix-Rousse.'), { optionsVi: ['Có tuyết', 'Mưa', 'Nắng'] }),
        mcq('w11d06-r-q2', 'reading', 'imperative', L('What does Mei tell her friends to do?', 'Mei bảo bạn bè làm gì?'), ['Bring a dessert', 'Take the metro, not the bike', 'Arrive at 17 h'], 1, L('Prenez le métro, pas le vélo.', 'Prenez le métro, pas le vélo.'), { optionsVi: ['Mang món tráng miệng', 'Đi tàu điện ngầm, không đi xe đạp', 'Đến lúc 17 giờ'] }),
        mcq('w11d06-r-q3', 'reading', 'invitations', L('Who is not going to come, and why?', 'Ai sẽ không đến, và tại sao?'), ['Minh: he works', 'Paul: he is cooking', 'Hugo: he is ill'], 2, L('Hugo : je ne vais pas venir : je suis malade.', 'Hugo : je ne vais pas venir : je suis malade.'), { optionsVi: ['Minh: anh ấy đi làm', 'Paul: anh ấy đang nấu ăn', 'Hugo: anh ấy bị ốm'] }),
      ],
    },
    {
      id: 'w11d06-produce', type: 'production', skill: 'writing', minutes: { 45: 10, 60: 14 }, outcomes: ['o-w11-invite', 'o-w11-imperative', 'o-w11-future'],
      title: L('Writing and speaking check', 'Kiểm tra viết và nói'),
      steps: [
        { id: 'w11d06-w1', kind: 'write', skill: 'writing',
          prompt: L('Invite your friends to an event (40–50 words): what, when, where; what you are going to do there; two instructions (imperative: come…, bring…, don’t forget…).', 'Mời bạn bè đến một sự kiện (40–50 từ): cái gì, khi nào, ở đâu; các bạn sẽ làm gì ở đó; hai lời dặn (mệnh lệnh: hãy đến…, hãy mang…, đừng quên…).'),
          model: 'Salut tout le monde ! Samedi prochain, je fais un pique-nique au parc de la Tête d’Or. On va manger, jouer au foot et écouter de la musique. Venez à midi, devant l’entrée. Apportez une boisson et n’oubliez pas vos lunettes de soleil ! Bises, Linh',
          hints: [
            { re: '\\b(vais|vas|va|allons|allez|vont) [a-zéèêâîôç]+(er|ir|re)\\b', label: L('Near future.', 'Đã có tương lai gần.'), miss: L('Say what you are going to do: on va manger…', 'Nói các bạn sẽ làm gì: on va manger…') },
            { re: '\\b(venez|viens|apportez|apporte|prenez|prends|n[’\']oubliez pas|n[’\']oublie pas)\\b', label: L('An instruction.', 'Đã có lời dặn.'), miss: L('Add an instruction: Venez…, Apportez…, N’oubliez pas…', 'Thêm lời dặn: Venez…, Apportez…, N’oubliez pas…') },
            { re: '\\b(lundi|mardi|mercredi|jeudi|vendredi|samedi|dimanche|demain|[0-9]+ ?h)\\b', label: L('A day or time.', 'Đã có ngày hoặc giờ.'), miss: L('Say when: samedi, à 20 h…', 'Nói khi nào: samedi, à 20 h…') }],
          checklist: [L('aller + infinitive for the plan.', 'aller + nguyên mẫu cho dự định.'), L('Imperative with vous for a group: Venez, Apportez.', 'Mệnh lệnh với vous cho một nhóm: Venez, Apportez.'), L('French time: 20 h, à midi.', 'Giờ kiểu Pháp: 20 h, à midi.')] },
        { id: 'w11d06-s1', kind: 'speak', skill: 'speaking',
          prompt: L('A friend asks about your weekend. Say what the weather is going to be like and what you are going to do (two plans).', 'Một người bạn hỏi về cuối tuần của bạn. Nói thời tiết sẽ thế nào và bạn sẽ làm gì (hai dự định).'),
          question: 'Tu vas faire quoi ce week-end ?', reference: 'Samedi, il va pleuvoir : je vais rester chez moi et faire la cuisine. Dimanche, il va faire beau, alors je vais faire une promenade.' },
        { id: 'w11d06-s2', kind: 'speak', skill: 'speaking', optional45: true,
          prompt: L('A colleague invites you to dinner on Friday, but you are not free. Refuse politely with a reason and suggest another day.', 'Một đồng nghiệp mời bạn ăn tối thứ sáu, nhưng bạn không rảnh. Từ chối lịch sự kèm lý do và đề nghị ngày khác.'),
          question: 'Vous voulez venir dîner chez nous vendredi ?', reference: 'Merci beaucoup ! Malheureusement, je ne suis pas libre vendredi : je travaille. Samedi, c’est possible ?' },
      ],
    },
    {
      id: 'w11d06-check', type: 'consolidation', skill: 'review', minutes: { 45: 10, 60: 13 }, outcomes: ['o-w11-future', 'o-w11-imperative', 'o-w11-invite'],
      title: L('Week 11 check', 'Kiểm tra tuần 11'),
      steps: [
        info('w11d06-c-intro', L('Your week 11 check', 'Bài kiểm tra tuần 11'), [
          { t: 'p', text: L('Ten questions. Aim for at least seven correct. This is a self-check for practice, not an official test.', 'Mười câu hỏi. Hãy cố gắng đúng ít nhất bảy câu. Đây là bài tự kiểm tra để luyện tập, không phải bài thi chính thức.') },
        ]),
        mcq('w11d06-c1', 'grammar', 'futur-proche', L('Demain, nous … visiter le musée.', 'Demain, nous … visiter le musée.'), ['allons', 'vont', 'allez'], 0, L('nous allons + infinitive.', 'nous allons + nguyên mẫu.')),
        text('w11d06-c2', 'grammar', 'futur-proche', L('Make it negative: Je vais sortir ce soir.', 'Chuyển sang phủ định: Je vais sortir ce soir.'), ['Je ne vais pas sortir ce soir.'], L('ne… pas around vais.', 'ne… pas bao quanh vais.')),
        mcq('w11d06-c3', 'grammar', 'faire', L('Ils … du sport le samedi.', 'Ils … du sport le samedi.'), ['fait', 'font', 'faites'], 1, L('ils font.', 'ils font.')),
        text('w11d06-c4', 'grammar', 'weather', L('Translate: “It’s cold.”', 'Dịch: “Trời lạnh.”'), ['Il fait froid.'], L('il fait froid.', 'il fait froid.')),
        mcq('w11d06-c5', 'grammar', 'imperative', L('(to a friend) … attention !', '(nói với bạn) … attention !'), ['Fait', 'Faites', 'Fais'], 2, L('faire, tu: Fais (it keeps the -s).', 'faire, tu: Fais (giữ -s).')),
        text('w11d06-c6', 'grammar', 'imperative', L('Imperative (tu): écouter → ___ !', 'Mệnh lệnh (tu): écouter → ___ !'), ['Écoute'], L('-er verb: Écoute (no -s).', 'Động từ -er: Écoute (không có -s).'), { frame: '___ !' }),
        mcq('w11d06-c7', 'grammar', 'venir', L('Elles … de Lyon.', 'Elles … de Lyon.'), ['viennent', 'vient', 'venez'], 0, L('elles viennent.', 'elles viennent.')),
        mcq('w11d06-c8', 'grammar', 'invitations', L('“Tu viens samedi ?” You can’t. The best answer:', '“Tu viens samedi ?” Bạn không đến được. Câu trả lời tốt nhất:'), ['Non.', 'Désolée, je ne peux pas : je travaille. Une autre fois ?', 'Avec plaisir !'], 1, L('Sorry + reason + kind word.', 'Xin lỗi + lý do + lời tốt đẹp.')),
        mcq('w11d06-c9', 'listening', 'faire', L('Listen. faire or aller?', 'Nghe. faire hay aller?'), ['ils font (faire)', 'ils vont (aller)'], 0, L('[fɔ̃]: ils font du sport.', '[fɔ̃]: ils font du sport.'), { audio: 'Ils font du sport.' }),
        mcq('w11d06-c10', 'grammar', 'invitations', L('J’arrive … dix minutes.', 'J’arrive … dix minutes.'), ['en', 'dans', 'à'], 1, L('dans + time from now.', 'dans + khoảng thời gian kể từ bây giờ.')),
      ],
    },
  ],
};

day.provenance.created = '2026-11-30';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-11-30', by: 'Claude (AI acting as French teacher) + automated QA', notes: "A distractor (Fermez-tu) replaced. The floor question now explains premier étage (one floor above the ground floor) in English and Vietnamese, since “first floor” and “tầng một” mean different things in different countries. Word count corrected. Checked: the review summary; Mme Dubois’s class on Monday and Wednesday evenings at 18 h 30." };

require('./_culture')(day);
module.exports = day;
