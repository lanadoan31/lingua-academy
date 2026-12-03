// Week 20 · Day 6 — Four-week checkpoint (weeks 17–20). AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const day = {
  ...meta(20, 6, 'a2', L('Four-week checkpoint: weeks 17–20', 'Kiểm tra định kỳ bốn tuần: tuần 17–20')),
  prerequisites: ['fr-a2-w20-d05'],
  outcomes: [
    { id: 'o-cp5-grammar', ...L('Use reflexive verbs, comparisons, travel prepositions and the obligation tools correctly.', 'Dùng đúng động từ phản thân, so sánh, giới từ du lịch và các công cụ chỉ sự bắt buộc.') },
    { id: 'o-cp5-listen-read', ...L('Understand conversations and texts about routines, trips and health.', 'Hiểu hội thoại và bài đọc về nếp sinh hoạt, chuyến đi và sức khỏe.') },
    { id: 'o-cp5-produce', ...L('Write advice and speak about daily life, plans and health.', 'Viết lời khuyên và nói về cuộc sống hằng ngày, kế hoạch và sức khỏe.') },
  ],
  vocabulary: [],
  activities: [
    {
      id: 'w20d06-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 10, 60: 13 }, outcomes: ['o-cp5-grammar'],
      title: L('Review: four weeks in one table', 'Ôn tập: bốn tuần trong một bảng'),
      grammarTopic: { id: 'g-w20-checkpoint', level: 'a2', title: L('Weeks 17–20 grammar review', 'Ôn tập ngữ pháp tuần 17–20') },
      steps: [
        info('w20d06-g-sum', L('Weeks 17 to 20 at a glance', 'Tuần 17 đến tuần 20 tóm tắt'), [
          { t: 'objective', text: L('Today you check what you can do after weeks 17 to 20, in all four skills.', 'Hôm nay bạn kiểm tra những gì mình làm được sau tuần 17 đến tuần 20, ở cả bốn kỹ năng.') },
          { t: 'table', head: [L('Week', 'Tuần'), L('Key point', 'Điểm chính'), L('Example', 'Ví dụ')], rows: [
            [L('17', '17'), L('reflexives: present, passé composé (être), imperative', 'động từ phản thân: hiện tại, passé composé (être), mệnh lệnh'), 'Je me lève tôt. Elle s’est trompée. Dépêche-toi !'],
            [L('18', '18'), L('comparisons and superlatives; meilleur / mieux', 'so sánh hơn kém và so sánh nhất; meilleur / mieux'), 'plus rapide que · le meilleur café · elle chante mieux'],
            [L('19', '19'), L('trips: de … à, jusqu’à, dans, visiter vs rendre visite à', 'chuyến đi: de … à, jusqu’à, dans, visiter và rendre visite à'), 'Je pars dans deux jours de Lyon à Paris.'],
            [L('20', '20'), L('avoir mal à; devoir; il faut', 'avoir mal à; devoir; il faut'), 'J’ai mal à la tête : je dois rester au lit.']] },
        ]),
        mcq('w20d06-g-e1', 'grammar', 'reflexives', L('Ce matin, nous … levés à 6 h 30.', 'Ce matin, nous … levés à 6 h 30.'), ['nous sommes', 'sommes', 'nous avons'], 0, L('Reflexive passé composé: nous nous sommes levés.', 'Phản thân ở passé composé: nous nous sommes levés.')),
        mcq('w20d06-g-e2', 'grammar', 'comparisons', L('Ce sirop est … que l’autre. (bon +)', 'Ce sirop est … que l’autre. (bon +)'), ['mieux', 'meilleur', 'plus bon'], 1, L('bon → meilleur.', 'bon → meilleur.')),
        text('w20d06-g-e3', 'grammar', 'travel', L('Complete: Le train va ___ terminus. (jusqu’à + le)', 'Hoàn thành: Le train va ___ terminus. (jusqu’à + le)'), ['jusqu’au'], L('jusqu’à + le → jusqu’au.', 'jusqu’à + le → jusqu’au.'), { frame: 'Le train va ___ terminus.' }),
        mcq('w20d06-g-e4', 'grammar', 'health', L('Après la longue promenade, Max a mal … pattes !', 'Sau buổi dạo chơi dài, Max đau … chân!'), ['aux', 'à les', 'au'], 0, L('à + les → aux: aux pattes (a dog has pattes, paws — week 17).', 'à + les → aux: aux pattes (chó có pattes, tức chân thú — tuần 17).')),
        text('w20d06-g-e5', 'grammar', 'obligation', L('Complete with devoir: Vous ___ prévenir le professeur.', 'Hoàn thành với devoir: Vous ___ prévenir le professeur.'), ['devez'], L('vous devez + infinitive.', 'vous devez + động từ nguyên mẫu.'), { frame: 'Vous ___ prévenir le professeur.' }),
        mcq('w20d06-g-e6', 'grammar', 'travel', L('Samedi, je … ma grand-mère.', 'Samedi, je … ma grand-mère.'), ['visite', 'rends visite à', 'visite à'], 1, L('A person: rendre visite à.', 'Một người: rendre visite à.')),
        order('w20d06-g-e7', 'grammar', 'obligation', L('Put the words in order: “You must not go out with a fever.”', 'Sắp xếp các từ: “Không được ra ngoài khi đang sốt.”'),
          ['Il', 'ne', 'faut', 'pas', 'sortir', 'avec', 'de', 'la', 'fièvre'], L('il ne faut pas + infinitive.', 'il ne faut pas + động từ nguyên mẫu.'), ['sortir', 'faut', 'Il', 'la', 'de', 'pas', 'avec', 'ne', 'fièvre'], { alts: [['Avec', 'de', 'la', 'fièvre', 'il', 'ne', 'faut', 'pas', 'sortir']] }),
        mcq('w20d06-g-e8', 'grammar', 'reflexives', L('Vous êtes fatigués : …-vous ce week-end !', 'Vous êtes fatigués: …-vous ce week-end !'), ['Reposez', 'Repose', 'Reposer'], 0, L('vous imperative: Reposez-vous !', 'Mệnh lệnh với vous: Reposez-vous !')),
      ],
    },
    {
      id: 'w20d06-listen', type: 'listening', skill: 'listening', minutes: { 45: 9, 60: 12 }, outcomes: ['o-cp5-listen-read'],
      title: L('Listening check', 'Kiểm tra nghe'),
      steps: [
        { id: 'w20d06-l-d1', kind: 'dialogue', heading: L('Le retour d’Anna', 'Le retour d’Anna'), context: L('Monday 15 March. Anna is back in class after her week of flu.', 'Thứ hai, ngày 15 tháng ba. Anna trở lại lớp sau một tuần bị cúm.'), lines: [
          { sp: 'Mme Dubois', fr: 'Anna, bienvenue ! Vous allez mieux ?', en: 'Anna, welcome back! Are you better?', vi: 'Anna, mừng em trở lại! Em đỡ hơn chưa?' },
          { sp: 'Anna', fr: 'Oui, merci ! La semaine dernière, c’était difficile : j’avais de la fièvre, j’ai gardé le lit quatre jours, et je me sentais très fatiguée.', en: 'Yes, thank you! Last week was hard: I had a fever, I stayed in bed four days, and I felt very tired.', vi: 'Rồi ạ, cảm ơn cô! Tuần trước vất vả lắm: em sốt, nằm nghỉ bốn ngày, và lúc nào cũng thấy mệt.' },
          { sp: 'Sofia', fr: 'Et tu as suivi mes conseils ?', en: 'And did you follow my advice?', vi: 'Thế cậu có làm theo lời khuyên của tớ không?' },
          { sp: 'Anna', fr: 'Oui, infirmière Sofia ! Du thé au miel trois fois par jour, et je me suis couchée tôt tous les soirs. Maintenant, je dors mieux qu’avant !', en: 'Yes, nurse Sofia! Honey tea three times a day, and I went to bed early every evening. Now I sleep better than before!', vi: 'Có chứ, y tá Sofia! Trà mật ong ba lần mỗi ngày, và tối nào em cũng đi ngủ sớm. Giờ em ngủ ngon hơn trước!' },
          { sp: 'Mme Dubois', fr: 'Très bien. Mais il ne faut pas revenir trop vite : pas de sport cette semaine !', en: 'Very good. But you must not come back too fast: no sport this week!', vi: 'Tốt lắm. Nhưng không được vội quá: tuần này chưa chơi thể thao nhé!' },
          { sp: 'Anna', fr: 'Promis. Cette semaine, je me repose — et je fais mes devoirs de français !', en: 'Promise. This week I’m resting — and doing my French homework!', vi: 'Em hứa. Tuần này em nghỉ ngơi — và làm bài tập tiếng Pháp!' }],
          glossary: [['suivre des conseils', L('to follow advice (suivre, week 19)', 'làm theo lời khuyên (suivre, tuần 19)')], ['Promis !', L('Promise!', 'Hứa đấy!')]] },
        mcq('w20d06-l-q1', 'listening', 'health', L('How long did Anna stay in bed?', 'Anna nằm nghỉ bao lâu?'), ['Two days', 'Four days', 'A week'], 1, L('j’ai gardé le lit quatre jours.', 'j’ai gardé le lit quatre jours.'), { optionsVi: ['Hai ngày', 'Bốn ngày', 'Một tuần'] }),
        mcq('w20d06-l-q2', 'listening', 'health', L('Which advice did Anna follow?', 'Anna đã làm theo lời khuyên nào?'), ['Honey tea and early nights', 'Sport every day', 'A trip to the sea'], 0, L('thé au miel… je me suis couchée tôt.', 'thé au miel… je me suis couchée tôt.'), { optionsVi: ['Trà mật ong và đi ngủ sớm', 'Thể thao mỗi ngày', 'Một chuyến đi biển'] }),
        mcq('w20d06-l-q3', 'listening', 'comparisons', L('« Je dors mieux qu’avant » means she sleeps…', '« Je dors mieux qu’avant » nghĩa là cô ấy ngủ…'), ['less than before', 'better than before', 'as before'], 1, L('mieux que = better than (week 18).', 'mieux que = tốt hơn (tuần 18).'), { optionsVi: ['ít hơn trước', 'ngon hơn trước', 'như trước'] }),
        mcq('w20d06-l-q4', 'listening', 'obligation', L('What must Anna not do this week?', 'Tuần này Anna không được làm gì?'), ['Homework', 'Rest', 'Sport'], 2, L('pas de sport cette semaine !', 'pas de sport cette semaine !'), { optionsVi: ['Bài tập', 'Nghỉ ngơi', 'Thể thao'] }),
        dictation('w20d06-l-dict1', 'Je me suis couchée tôt et je dors mieux.', L('reflexive passé composé + mieux.', 'phản thân ở passé composé + mieux.')),
      ],
    },
    {
      id: 'w20d06-read', type: 'reading', skill: 'reading', minutes: { 45: 8, 60: 10 }, outcomes: ['o-cp5-listen-read'],
      title: L('Reading check', 'Kiểm tra đọc'),
      steps: [
        { id: 'w20d06-r-text', kind: 'reading', heading: L('Mei’s message: Yuki est là !', 'Tin nhắn của Mei: Yuki est là !'), words: 111, origin: 'original',
          intro: L('Mei writes to Linh after Yuki’s first week in Lyon.', 'Mei nhắn cho Linh sau tuần đầu tiên của Yuki ở Lyon.'),
          paras: [
            'Coucou Linh !',
            'Ça y est, Yuki est là ! Elle est arrivée le 3 mars. Son avion avait une heure de retard, mais le Rhônexpress était plus rapide que le bus : à 21 h, elle était chez elle.',
            'Sa chambre se trouve à dix minutes de chez nous, alors nous nous promenons souvent ensemble. Elle dit que la Croix-Rousse est plus tranquille que Tokyo — mais elle doit encore apprendre une chose : ici, tout ferme à 19 h !',
            'Petit problème : depuis mardi, elle a mal à la gorge. Sofia lui a donné… pardon, Sofia a donné à Yuki tous ses conseils : du thé, du repos, pas de sport.',
            'On visite le Vieux-Lyon ensemble dimanche ? Bises, Mei'],
          annotations: {
            'a-apprendre': { fr: 'apprendre', en: 'to learn', vi: 'học, làm quen', note: null } } },
        mcq('w20d06-r-q1', 'reading', 'travel', L('How did Yuki get from the airport?', 'Yuki từ sân bay về bằng gì?'), ['By bus', 'By Rhônexpress', 'By taxi'], 1, L('le Rhônexpress était plus rapide que le bus.', 'le Rhônexpress était plus rapide que le bus.'), { optionsVi: ['Xe buýt', 'Tàu Rhônexpress', 'Tắc xi'] }),
        mcq('w20d06-r-q2', 'reading', 'comparisons', L('How does Yuki find the Croix-Rousse?', 'Yuki thấy Croix-Rousse thế nào?'), ['Noisier than Tokyo', 'Quieter than Tokyo', 'Bigger than Tokyo'], 1, L('plus tranquille que Tokyo.', 'plus tranquille que Tokyo.'), { optionsVi: ['Ồn hơn Tokyo', 'Yên tĩnh hơn Tokyo', 'Lớn hơn Tokyo'] }),
        mcq('w20d06-r-q3', 'reading', 'health', L('What is Yuki’s small problem?', 'Vấn đề nho nhỏ của Yuki là gì?'), ['She is lost', 'Her throat has hurt since Tuesday', 'Her room is far away'], 1, L('depuis mardi, elle a mal à la gorge.', 'depuis mardi, elle a mal à la gorge.'), { optionsVi: ['Cô ấy bị lạc', 'Cô ấy đau họng từ thứ ba', 'Phòng cô ấy ở xa'] }),
        mcq('w20d06-r-q4', 'reading', 'reflexives', L('« Nous nous promenons souvent » — the first nous is…', '« Nous nous promenons souvent » — chữ nous đầu tiên là…'), ['the subject', 'the reflexive pronoun', 'a mistake'], 0, L('nous (subject) + nous (reflexive): normal doubling (week 17).', 'nous (chủ ngữ) + nous (phản thân): lặp đôi bình thường (tuần 17).'), { optionsVi: ['chủ ngữ', 'đại từ phản thân', 'một lỗi sai'] }),
      ],
    },
    {
      id: 'w20d06-produce', type: 'production', skill: 'writing', minutes: { 45: 10, 60: 14 }, outcomes: ['o-cp5-produce'],
      title: L('Writing and speaking check', 'Kiểm tra viết và nói'),
      steps: [
        { id: 'w20d06-w1', kind: 'write', skill: 'writing',
          prompt: L('Yuki is new in Lyon and a little ill. Write her a welcome message (60–80 words): one comparison about the city, two pieces of health advice (il faut / tu dois), one routine tip with a reflexive verb, and propose a visit (on visite… ?).', 'Yuki mới đến Lyon và hơi ốm. Viết cho cô ấy một tin nhắn chào mừng (60–80 từ): một câu so sánh về thành phố, hai lời khuyên sức khỏe (il faut / tu dois), một mẹo sinh hoạt với động từ phản thân, và rủ đi thăm một nơi (on visite… ?).'),
          model: 'Bienvenue à Lyon, Yuki ! Ici, l’hiver est plus froid qu’à Tokyo, alors il faut boire du thé chaud et tu dois dormir beaucoup cette semaine. Un conseil de routine : couche-toi tôt, et le dimanche, on se promène — c’est le meilleur médicament ! Si tu vas mieux samedi, on visite le Vieux-Lyon ensemble ? Soigne-toi bien ! Bises',
          hints: [{ re: '(?<![a-zà-ÿœ])(plus|moins|aussi) [a-zéèêâîôç]+ qu', label: L('A comparison.', 'Đã có so sánh.'), miss: L('Compare the cities: plus froid que…', 'So sánh hai thành phố: plus froid que…') },
            { re: '(?<![a-zà-ÿœ])(il faut|tu dois)(?![a-zà-ÿœ])', label: L('Health advice.', 'Đã có lời khuyên sức khỏe.'), miss: L('Advise: il faut…, tu dois…', 'Khuyên: il faut…, tu dois…') },
            { re: "(?<![a-zà-ÿœ])(te |se |me )[a-zéèêâîôç]+|(?<![a-zà-ÿœ])(couche|lève|repose)-toi(?![a-zà-ÿœ])", label: L('A reflexive verb.', 'Đã có động từ phản thân.'), miss: L('A routine tip: couche-toi tôt…', 'Mẹo sinh hoạt: couche-toi tôt…') },
            { re: '(?<![a-zà-ÿœ])on visite(?![a-zà-ÿœ])', label: L('A visit proposal.', 'Đã có lời rủ đi thăm.'), miss: L('Propose: on visite… ?', 'Rủ: on visite… ?') }],
          checklist: [L('il faut / devoir + infinitive.', 'il faut / devoir + động từ nguyên mẫu.'), L('Reflexive imperative: couche-toi.', 'Mệnh lệnh phản thân: couche-toi.'), L('60 to 80 words.', 'Từ 60 đến 80 từ.')] },
        { id: 'w20d06-s1', kind: 'speak', skill: 'speaking',
          prompt: L('Answer aloud: compare your life now with your life four weeks ago (routine, French, energy) — use mieux, plus, moins.', 'Trả lời thành tiếng: so sánh cuộc sống của bạn bây giờ với bốn tuần trước (nếp sinh hoạt, tiếng Pháp, năng lượng) — dùng mieux, plus, moins.'),
          question: 'Et toi, ça va mieux qu’avant ?', reference: 'Oui ! Je me lève plus tôt qu’avant, et je parle mieux français. Je suis moins fatigué, parce que je me couche avant minuit. Le plus difficile ? Les verbes réfléchis… mais ça va mieux !' },
        { id: 'w20d06-s2', kind: 'speak', skill: 'speaking', optional45: true,
          prompt: L('Your friend phones: they missed their train and they have a headache. React, advise, propose a solution.', 'Bạn của bạn gọi điện: họ lỡ tàu và đang đau đầu. Hãy phản ứng, khuyên nhủ, đề xuất giải pháp.'),
          question: 'Allô ? J’ai raté mon train et j’ai mal à la tête…', reference: 'Oh non ! Pas de panique. D’abord, tu dois boire de l’eau et te reposer cinq minutes. Ensuite, va au guichet : il faut échanger ton billet pour le train suivant. Ça va aller !' },
      ],
    },
    {
      id: 'w20d06-check', type: 'consolidation', skill: 'review', minutes: { 45: 8, 60: 11 }, outcomes: ['o-cp5-grammar', 'o-cp5-listen-read'],
      title: L('Four-week checkpoint', 'Kiểm tra định kỳ bốn tuần'),
      steps: [
        info('w20d06-c-intro', L('Your checkpoint for weeks 17–20', 'Bài kiểm tra định kỳ tuần 17–20'), [
          { t: 'p', text: L('Twelve questions: three per week, including listening questions. Aim for at least nine correct. This is a self-check for practice, not an official or scored test; if you miss several questions on one week, go back to that week’s lessons.', 'Mười hai câu hỏi: mỗi tuần ba câu, có cả câu nghe. Hãy cố gắng đúng ít nhất chín câu. Đây là bài tự kiểm tra để luyện tập, không phải bài thi chính thức hay có chấm điểm; nếu bạn sai nhiều câu của cùng một tuần, hãy học lại các bài của tuần đó.') },
        ]),
        mcq('w20d06-c1', 'grammar', 'reflexives', L('Week 17: Je … réveille à 7 h.', 'Tuần 17: Je … réveille à 7 h.'), ['me', 'se', 'te'], 0, L('je me réveille.', 'je me réveille.')),
        text('w20d06-c2', 'grammar', 'reflexives', L('Week 17: complete with se coucher (passé composé): Hier, elle ___ à minuit.', 'Tuần 17: hoàn thành với se coucher (passé composé): Hier, elle ___ à minuit.'), ['s’est couchée'], L('elle s’est couchée, with -e.', 'elle s’est couchée, thêm -e.'), { frame: 'Hier, elle ___ à minuit.' }),
        mcq('w20d06-c3', 'listening', 'reflexives', L('Week 17: listen. Command or statement?', 'Tuần 17: nghe. Mệnh lệnh hay câu kể?'), ['Command', 'Statement'], 0, L('Dépêchez-vous: verb first.', 'Dépêchez-vous: động từ đứng trước.'), { audio: 'Dépêchez-vous, le cours commence !', optionsVi: ['Mệnh lệnh', 'Câu kể'] }),
        mcq('w20d06-c4', 'grammar', 'comparisons', L('Week 18: Hoa est … grande que Minh. (+)', 'Tuần 18: Hoa est … grande que Minh. (+)'), ['aussi', 'moins', 'plus'], 2, L('plus grande que.', 'plus grande que.')),
        mcq('w20d06-c5', 'grammar', 'comparisons', L('Week 18: C’est … boulangerie du quartier. (bon, superlative)', 'Tuần 18: C’est … boulangerie du quartier. (bon, so sánh nhất)'), ['la meilleure', 'la mieux', 'la plus bonne'], 0, L('la meilleure.', 'la meilleure.')),
        mcq('w20d06-c6', 'grammar', 'comparisons', L('Week 18: Kenji joue du piano … que moi.', 'Tuần 18: Kenji joue du piano … que moi.'), ['meilleur', 'mieux', 'bien'], 1, L('With a verb: mieux.', 'Với động từ: mieux.')),
        mcq('w20d06-c7', 'grammar', 'travel', L('Week 19: Yuki est arrivée … une semaine. (a week ago)', 'Tuần 19: Yuki est arrivée … une semaine. (cách đây một tuần)'), ['dans', 'il y a', 'pour'], 1, L('Past: il y a une semaine.', 'Quá khứ: il y a une semaine.')),
        text('w20d06-c8', 'grammar', 'travel', L('Week 19: complete: Le trajet ___ deux heures. (durer)', 'Tuần 19: hoàn thành: Le trajet ___ deux heures. (durer)'), ['dure'], L('le trajet dure.', 'le trajet dure.'), { frame: 'Le trajet ___ deux heures.' }),
        mcq('w20d06-c9', 'listening', 'travel', L('Week 19: listen. What is announced?', 'Tuần 19: nghe. Thông báo gì?'), ['A delay', 'A platform change', 'A cancelled train'], 2, L('supprimé = cancelled.', 'supprimé = bị bỏ chuyến.'), { audio: 'Le train de seize heures est supprimé.', optionsVi: ['Chậm trễ', 'Đổi đường tàu', 'Chuyến bị bỏ'] }),
        mcq('w20d06-c10', 'grammar', 'health', L('Week 20: Elle a mal … gorge.', 'Tuần 20: Elle a mal … gorge.'), ['au', 'à la', 'aux'], 1, L('la gorge → à la gorge.', 'la gorge → à la gorge.')),
        mcq('w20d06-c11', 'grammar', 'obligation', L('Week 20: Vous êtes malade : vous … rester au lit.', 'Tuần 20: Vous êtes malade: vous … rester au lit.'), ['faut', 'devez', 'voulez'], 1, L('vous devez.', 'vous devez.')),
        mcq('w20d06-c12', 'listening', 'health', L('Week 20: listen. What hurts?', 'Tuần 20: nghe. Đau ở đâu?'), ['The head', 'The back', 'The stomach'], 1, L('mal au dos.', 'mal au dos.'), { audio: 'J’ai très mal au dos depuis ce matin.', optionsVi: ['Đầu', 'Lưng', 'Bụng'] }),
      ],
    },
  ],
};

day.provenance.created = '2026-11-30';

day.provenance.created = '2026-11-30';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-11-30', by: 'Claude (AI acting as French teacher) + automated QA', notes: "Checkpoint covers three items per week 17-20 with three listening items. Two gimmicky options that gave away answers were replaced; t'asseoir (s'asseoir untaught) replaced with te reposer. Anna's recovery timeline (ill 8-14 March, back the 15th), Yuki's arrival on Wednesday 3 March and Mei's self-correction around the untaught lui (object pronouns arrive in week 21) all verified." };

require('./_culture')(day);
module.exports = day;
