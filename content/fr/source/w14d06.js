// Week 14 · Day 6 — Week 14 review and check (passé composé with être; avoir or être). AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const day = {
  ...meta(14, 6, 'a2', L('Week 14 review: where did they go?', 'Ôn tập tuần 14: họ đã đi đâu?')),
  prerequisites: ['fr-a2-w14-d05'],
  outcomes: [
    { id: 'o-w14-etre', ...L('Use être verbs in the passé composé with agreement, and choose avoir or être.', 'Dùng các động từ với être ở passé composé có hòa hợp, và chọn avoir hay être.') },
    { id: 'o-w14-listen-read', ...L('Understand spoken and written accounts of trips and events.', 'Hiểu lời kể nói và viết về chuyến đi và sự việc.') },
    { id: 'o-w14-produce', ...L('Tell about a trip or a visit, in writing and in speaking.', 'Kể về một chuyến đi hay một chuyến thăm, khi viết và khi nói.') },
  ],
  vocabulary: [],
  activities: [
    {
      id: 'w14d06-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 10, 60: 13 }, outcomes: ['o-w14-etre'],
      title: L('Review: the passé composé with être', 'Ôn tập: passé composé với être'),
      grammarTopic: { id: 'g-w14-review', level: 'a2', title: L('Week 14 grammar review', 'Ôn tập ngữ pháp tuần 14') },
      steps: [
        info('w14d06-g-sum', L('Week 14 at a glance', 'Tuần 14 tóm tắt'), [
          { t: 'list', items: [
            L('être verbs (movement or change): aller, venir, arriver, partir, entrer, sortir, monter, descendre, rester, tomber, rentrer, retourner, revenir, repartir, devenir, naître (né), mourir (mort).', 'Động từ với être (di chuyển hoặc thay đổi): aller, venir, arriver, partir, entrer, sortir, monter, descendre, rester, tomber, rentrer, retourner, revenir, repartir, devenir, naître (né), mourir (mort).'),
            L('Agreement with the subject: elle est partie, ils sont arrivés, elles sont restées; a mixed group → masculine plural.', 'Hòa hợp với chủ ngữ: elle est partie, ils sont arrivés, elles sont restées; nhóm hỗn hợp → giống đực số nhiều.'),
            L('avoir verbs don’t agree with the subject: elles ont mangé.', 'Động từ với avoir không hòa hợp với chủ ngữ: elles ont mangé.'),
            L('Planes: l’avion est parti, but l’avion a décollé / a atterri.', 'Máy bay: l’avion est parti, nhưng l’avion a décollé / a atterri.'),
            L('Story time words: la veille, le lendemain, puis, après, plus tard. Years: en 1900.', 'Từ chỉ thời gian khi kể chuyện: la veille, le lendemain, puis, après, plus tard. Năm: en 1900.'),
            L('Trip questions: Tu es allé(e) où ? Tu es resté(e) combien de temps ? C’était comment ?', 'Câu hỏi về chuyến đi: Tu es allé(e) où ? Tu es resté(e) combien de temps ? C’était comment ?')] },
        ]),
        mcq('w14d06-g-e1', 'grammar', 'passe-compose-etre', L('Hier, nous … sortis avec Hugo.', 'Hier, nous … sortis avec Hugo.'), ['sommes', 'avons', 'êtes'], 0, L('sortir: être → nous sommes sortis.', 'sortir: être → nous sommes sortis.')),
        text('w14d06-g-e2', 'grammar', 'passe-compose-etre', L('Complete with arriver: Mes amies ___ à midi.', 'Hoàn thành với arriver: Mes amies ___ à midi.'), ['sont arrivées'], L('mes amies (feminine plural): sont arrivées.', 'mes amies (giống cái số nhiều): sont arrivées.'), { frame: 'Mes amies ___ à midi.' }),
        mcq('w14d06-g-e3', 'grammar', 'passe-compose-etre', L('Elle … pris le train et elle … arrivée à 10 h.', 'Elle … pris le train et elle … arrivée à 10 h.'), ['est / a', 'a / est', 'a / a'], 1, L('prendre → avoir; arriver → être.', 'prendre → avoir; arriver → être.')),
        text('w14d06-g-e4', 'grammar', 'biography', L('Translate: “He was born in 1990.”', 'Dịch: “Anh ấy sinh năm 1990.”'), ['Il est né en 1990.'], L('naître → être: il est né en 1990.', 'naître → être: il est né en 1990.')),
        mcq('w14d06-g-e5', 'grammar', 'passe-compose-etre', L('Ils ne … pas restés longtemps.', 'Ils ne … pas restés longtemps.'), ['ont', 'est', 'sont'], 2, L('ne… pas around sont: ils ne sont pas restés.', 'ne… pas bao quanh sont: ils ne sont pas restés.')),
        order('w14d06-g-e6', 'grammar', 'sequencing', L('Put the words in order: “The next day, she left again.”', 'Sắp xếp các từ: “Ngày hôm sau, cô ấy lại đi.”'),
          ['Le', 'lendemain', 'elle', 'est', 'repartie'], L('Le lendemain, elle est repartie.', 'Le lendemain, elle est repartie.'), ['repartie', 'est', 'Le', 'elle', 'lendemain'], { alts: [['Elle', 'est', 'repartie', 'le', 'lendemain']] }),
      ],
    },
    {
      id: 'w14d06-listen', type: 'listening', skill: 'listening', minutes: { 45: 9, 60: 12 }, outcomes: ['o-w14-listen-read'],
      title: L('Listening check', 'Kiểm tra nghe'),
      steps: [
        { id: 'w14d06-l-d1', kind: 'dialogue', heading: L('Les vacances de Mme Petit', 'Les vacances de Mme Petit'), context: L('Monday morning at the office. Mme Petit is back from a week of holiday.', 'Sáng thứ hai ở văn phòng. Bà Petit vừa đi nghỉ một tuần về.'), lines: [
          { sp: 'Linh', fr: 'Bonjour madame ! Vous êtes partie où, la semaine dernière ?', en: 'Good morning! Where did you go last week?', vi: 'Chào bà ạ! Tuần trước bà đi đâu ạ?' },
          { sp: 'Mme Petit', fr: 'À Chamonix, à la montagne, avec mon mari. Nous sommes partis mardi et nous sommes restés six jours.', en: 'To Chamonix, in the mountains, with my husband. We left on Tuesday and stayed six days.', vi: 'Đi Chamonix, lên núi, với chồng tôi. Chúng tôi đi thứ ba và ở lại sáu ngày.' },
          { sp: 'Linh', fr: 'Vous avez fait du ski ?', en: 'Did you go skiing?', vi: 'Ông bà có trượt tuyết không ạ?' },
          { sp: 'Mme Petit', fr: 'Moi, oui, tous les jours. Mais mon mari est tombé le deuxième jour ! Il est resté à l’hôtel avec un bon livre.', en: 'I did, every day. But my husband fell on the second day! He stayed at the hotel with a good book.', vi: 'Tôi thì có, ngày nào cũng trượt. Nhưng chồng tôi bị ngã ngay ngày thứ hai! Ông ấy ở lại khách sạn với một cuốn sách hay.' },
          { sp: 'Linh', fr: 'Oh non ! Et maintenant, ça va ?', en: 'Oh no! And is he all right now?', vi: 'Ôi không! Bây giờ ông ấy ổn chứ ạ?' },
          { sp: 'Mme Petit', fr: 'Oui, ça va. Et il a lu trois romans ! Nous sommes rentrés hier soir.', en: 'Yes, he’s fine. And he read three novels! We got back yesterday evening.', vi: 'Ừ, ổn rồi. Và ông ấy đã đọc ba cuốn tiểu thuyết! Chúng tôi về tối hôm qua.' }],
          glossary: [['Chamonix', L('a ski resort near Mont Blanc', 'một khu trượt tuyết gần núi Mont Blanc')], ['le deuxième jour', L('on the second day', 'vào ngày thứ hai')]] },
        mcq('w14d06-l-q1', 'listening', 'trip-questions', L('How long did Mme Petit stay in Chamonix?', 'Bà Petit ở Chamonix bao lâu?'), ['Six days', 'A week and a half', 'Two days'], 0, L('nous sommes restés six jours.', 'nous sommes restés six jours.'), { optionsVi: ['Sáu ngày', 'Một tuần rưỡi', 'Hai ngày'] }),
        mcq('w14d06-l-q2', 'listening', 'passe-compose-etre', L('What happened to her husband?', 'Chuyện gì đã xảy ra với chồng bà ấy?'), ['He got lost', 'He fell on the second day', 'He missed the train'], 1, L('mon mari est tombé le deuxième jour.', 'mon mari est tombé le deuxième jour.'), { optionsVi: ['Ông ấy bị lạc', 'Ông ấy bị ngã vào ngày thứ hai', 'Ông ấy lỡ tàu'] }),
        mcq('w14d06-l-q3', 'listening', 'participles', L('What did her husband do at the hotel?', 'Chồng bà ấy đã làm gì ở khách sạn?'), ['He watched TV', 'He slept', 'He read three novels'], 2, L('il a lu trois romans !', 'il a lu trois romans !'), { optionsVi: ['Ông ấy xem ti vi', 'Ông ấy ngủ', 'Ông ấy đọc ba cuốn tiểu thuyết'] }),
        mcq('w14d06-l-q4', 'listening', 'past-time', L('When did they come back?', 'Họ trở về khi nào?'), ['Last Saturday', 'Yesterday evening', 'This morning'], 1, L('Nous sommes rentrés hier soir.', 'Nous sommes rentrés hier soir.'), { optionsVi: ['Thứ bảy tuần trước', 'Tối hôm qua', 'Sáng nay'] }),
        dictation('w14d06-l-dict1', 'Nous sommes rentrés hier soir.', L('sommes (être) + rentrés (-és: masculine plural).', 'sommes (être) + rentrés (-és: giống đực số nhiều).'), ['Nous sommes rentrées hier soir.']),
      ],
    },
    {
      id: 'w14d06-read', type: 'reading', skill: 'reading', minutes: { 45: 8, 60: 10 }, outcomes: ['o-w14-listen-read'],
      title: L('Reading check', 'Kiểm tra đọc'),
      steps: [
        { id: 'w14d06-r-text', kind: 'reading', heading: L('Objet : absence lundi', 'Objet : absence lundi'), words: 76, origin: 'original',
          paras: [
            'Madame,',
            'Je suis désolée : je ne suis pas venue au cours lundi soir. Dimanche, je suis tombée malade et je suis restée au lit toute la journée. Lundi matin, je suis allée chez le médecin.',
            'Aujourd’hui, {{ça va mieux|a-mieux}}. J’ai lu les exercices sur le passé composé, mais je n’ai pas compris la règle de l’accord avec être. Est-ce que je peux poser une question mercredi, après le cours ?',
            'Cordialement,',
            'Sofia García'],
          annotations: {
            'a-mieux': { fr: 'ça va mieux', en: 'I’m feeling better', vi: 'tôi đã đỡ hơn', note: L('la règle de l’accord = the agreement rule.', 'la règle de l’accord = quy tắc hòa hợp.') } } },
        mcq('w14d06-r-q1', 'reading', 'passe-compose-etre', L('Why didn’t Sofia come to class?', 'Tại sao Sofia không đến lớp?'), ['She was working at the hospital', 'She fell ill on Sunday', 'She was in Madrid'], 1, L('Dimanche, je suis tombée malade.', 'Dimanche, je suis tombée malade.'), { optionsVi: ['Cô ấy làm việc ở bệnh viện', 'Cô ấy bị ốm vào chủ nhật', 'Cô ấy ở Madrid'] }),
        mcq('w14d06-r-q2', 'reading', 'passe-compose-etre', L('What did she do on Monday morning?', 'Sáng thứ hai cô ấy đã làm gì?'), ['She went to the doctor’s', 'She went to work', 'She stayed in bed'], 0, L('Lundi matin, je suis allée chez le médecin.', 'Lundi matin, je suis allée chez le médecin.'), { optionsVi: ['Cô ấy đi khám bác sĩ', 'Cô ấy đi làm', 'Cô ấy nằm trên giường'] }),
        mcq('w14d06-r-q3', 'reading', 'documents', L('What didn’t she understand?', 'Cô ấy đã không hiểu điều gì?'), ['The agreement rule with être', 'The exercises on numbers', 'The date of the next class'], 0, L('je n’ai pas compris la règle de l’accord avec être.', 'je n’ai pas compris la règle de l’accord avec être.'), { optionsVi: ['Quy tắc hòa hợp với être', 'Bài tập về số', 'Ngày học tiếp theo'] }),
        mcq('w14d06-r-q4', 'reading', 'documents', L('Is the email formal or informal?', 'Email này trang trọng hay thân mật?'), ['Formal: Madame, vous, Cordialement', 'Informal: tu and Bises'], 0, L('To a teacher: Madame… Cordialement.', 'Gửi giáo viên: Madame… Cordialement.'), { optionsVi: ['Trang trọng: Madame, vous, Cordialement', 'Thân mật: tu và Bises'] }),
      ],
    },
    {
      id: 'w14d06-produce', type: 'production', skill: 'writing', minutes: { 45: 10, 60: 14 }, outcomes: ['o-w14-produce'],
      title: L('Writing and speaking check', 'Kiểm tra viết và nói'),
      steps: [
        { id: 'w14d06-w1', kind: 'write', skill: 'writing',
          prompt: L('Write about a trip you remember well (60–80 words): where and when you went, with whom, how long you stayed, what you did, and how it was. Use avoir and être verbs.', 'Viết về một chuyến đi bạn nhớ rõ (60–80 từ): bạn đã đi đâu và khi nào, với ai, ở lại bao lâu, đã làm gì, và chuyến đi thế nào. Dùng động từ với avoir và être.'),
          model: 'Il y a trois ans, je suis allé à Hoi An avec mes parents. Nous sommes partis de Hué en bus et nous sommes restés quatre jours. Nous avons visité la ville, et le soir, nous avons mangé au marché. Le dernier jour, il a plu, alors nous sommes restés à l’hôtel et nous avons joué aux cartes. Nous sommes rentrés fatigués mais contents. C’est un très bon souvenir !',
          hints: [{ re: '(?<![a-zà-ÿœ])(suis|es|est|sommes|êtes|sont) (allé|venu|parti|reparti|arrivé|sorti|resté|rentré|monté|descendu|tombé|revenu|retourné|entré)e?s?(?![a-zà-ÿœ])', label: L('être + a verb of movement.', 'Đã có être + động từ chỉ sự di chuyển.'), miss: L('Use être verbs: je suis allé(e), nous sommes restés…', 'Dùng động từ với être: je suis allé(e), nous sommes restés…') },
            { re: '(?<![a-zà-ÿœ])(ai|as|a|avons|avez|ont) [a-zéèêâîôç]+(é|i|u|t|s)(?![a-zà-ÿœ])', label: L('avoir + a participle.', 'Đã có avoir + phân từ.'), miss: L('Use avoir verbs too: nous avons visité…', 'Dùng cả động từ với avoir: nous avons visité…') },
            { re: '(?<![a-zà-ÿœ])(il y a|en (1[0-9]{3}|20[0-9]{2})|l[’\'](année|été) dernière?)(?![a-zà-ÿœ])', label: L('When it happened.', 'Đã có thời điểm.'), miss: L('Say when: il y a trois ans, en 2019, l’été dernier…', 'Nói khi nào: il y a trois ans, en 2019, l’été dernier…') }],
          checklist: [L('être verbs agree; avoir verbs don’t.', 'Động từ với être hòa hợp; động từ với avoir thì không.'), L('A mixed group: masculine plural (nous sommes partis).', 'Nhóm hỗn hợp: giống đực số nhiều (nous sommes partis).'), L('60 to 80 words.', 'Từ 60 đến 80 từ.')] },
        { id: 'w14d06-s1', kind: 'speak', skill: 'speaking',
          prompt: L('A new classmate asks where you were born and when you came to the city where you live now.', 'Một bạn học mới hỏi bạn sinh ra ở đâu và bạn đến thành phố đang sống khi nào.'),
          question: 'Tu es né où ? Et tu es arrivé ici quand ?', reference: 'Je suis né à Hué, au Vietnam. Je suis arrivé à Lyon en septembre.' },
        { id: 'w14d06-s2', kind: 'speak', skill: 'speaking', optional45: true,
          prompt: L('Ask your friend three questions about their last holidays.', 'Hỏi bạn của bạn ba câu về kỳ nghỉ gần nhất của họ.'),
          question: 'Je suis rentrée de vacances dimanche !', reference: 'Ah bon ? Tu es allée où ? Tu es partie avec qui ? Et c’était comment ?' },
      ],
    },
    {
      id: 'w14d06-check', type: 'consolidation', skill: 'review', minutes: { 45: 8, 60: 11 }, outcomes: ['o-w14-etre'],
      title: L('Weekly check', 'Kiểm tra cuối tuần'),
      steps: [
        info('w14d06-c-intro', L('Your Week 14 check', 'Bài kiểm tra tuần 14'), [
          { t: 'p', text: L('Ten questions on this week. Aim for at least eight correct. This is a self-check for practice, not a scored test; if you miss several questions on one day, go back to that lesson.', 'Mười câu hỏi về tuần này. Hãy cố gắng đúng ít nhất tám câu. Đây là bài tự kiểm tra để luyện tập, không phải bài thi có chấm điểm; nếu bạn sai nhiều câu của cùng một ngày, hãy học lại bài đó.') },
        ]),
        mcq('w14d06-c1', 'grammar', 'passe-compose-etre', L('Je … allée chez le médecin.', 'Je … allée chez le médecin.'), ['ai', 'est', 'suis'], 2, L('aller: être.', 'aller: être.')),
        text('w14d06-c2', 'grammar', 'passe-compose-etre', L('Complete with partir: Ils ___ à 8 h.', 'Hoàn thành với partir: Ils ___ à 8 h.'), ['sont partis'], L('ils sont partis.', 'ils sont partis.'), { frame: 'Ils ___ à 8 h.' }),
        mcq('w14d06-c3', 'listening', 'passe-compose-etre', L('Listen. avoir or être?', 'Nghe. avoir hay être?'), ['avoir', 'être'], 1, L('[sɔ̃.t‿a.ʁi.ve]: ils sont arrivés → être.', '[sɔ̃.t‿a.ʁi.ve]: ils sont arrivés → être.'), { audio: 'Ils sont arrivés en retard.' }),
        mcq('w14d06-c4', 'grammar', 'passe-compose-etre', L('Linh et Bastien sont …', 'Linh et Bastien sont …'), ['parties', 'partis', 'partie'], 1, L('Mixed group: masculine plural, partis.', 'Nhóm hỗn hợp: giống đực số nhiều, partis.')),
        text('w14d06-c5', 'grammar', 'travel', L('Complete with atterrir: L’avion ___ à 21 h.', 'Hoàn thành với atterrir: L’avion ___ à 21 h.'), ['a atterri'], L('atterrir: avoir.', 'atterrir: avoir.'), { frame: 'L’avion ___ à 21 h.' }),
        mcq('w14d06-c6', 'grammar', 'biography', L('Antoine de Saint-Exupéry … né à Lyon.', 'Antoine de Saint-Exupéry … né à Lyon.'), ['est', 'a', 'es'], 0, L('naître: être.', 'naître: être.')),
        text('w14d06-c7', 'grammar', 'biography', L('Complete with devenir: Ma sœur ___ médecin.', 'Hoàn thành với devenir: Ma sœur ___ médecin.'), ['est devenue'], L('être + devenu + e.', 'être + devenu + e.'), { frame: 'Ma sœur ___ médecin.' }),
        mcq('w14d06-c8', 'vocabulary', 'sequencing', L('In a story in the past, “the next day” is…', 'Trong câu chuyện ở quá khứ, “ngày hôm sau” là…'), ['le lendemain', 'demain', 'la veille'], 0, L('le lendemain.', 'le lendemain.')),
        mcq('w14d06-c9', 'grammar', 'passe-compose-etre', L('Elles ont … une pizza.', 'Elles ont … une pizza.'), ['mangées', 'mangés', 'mangé'], 2, L('avoir: no agreement.', 'avoir: không hòa hợp.')),
        text('w14d06-c10', 'grammar', 'trip-questions', L('Ask (informal, to a man): “How long did you stay?”', 'Hỏi (thân mật, với một người nam): “Bạn đã ở lại bao lâu?”'), ['Tu es resté combien de temps ?', 'Combien de temps es-tu resté ?', 'Combien de temps est-ce que tu es resté ?', 'Combien de temps tu es resté ?', 'Tu es resté pendant combien de temps ?', 'Pendant combien de temps es-tu resté ?', 'Pendant combien de temps est-ce que tu es resté ?'], L('rester: être; tu es resté.', 'rester: être; tu es resté.')),
      ],
    },
  ],
};

day.provenance.created = '2026-11-30';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-11-30', by: 'Claude (AI acting as French teacher) + automated QA', notes: "Minh’s arrival in Lyon contradicted week 12 (“depuis septembre”); now “en septembre”. Untaught vieille removed and ça va mieux annotated. Answers rebalanced (71% in one slot). Checked: Chamonix near Mont Blanc, formal register in Sofia’s email, Sofia’s Monday absence matches her not speaking in the W14 D1 class." };

require('./_culture')(day);
module.exports = day;
