// Week 13 · Day 1 — The passé composé with avoir (-er verbs); hier, dernier, il y a. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-hier', fr: 'hier', pos: 'adverb', ipa: 'jɛʁ', en: 'yesterday', vi: 'hôm qua',
    ex: { fr: 'Hier soir, j’ai regardé un film.', en: 'Yesterday evening I watched a film.', vi: 'Tối hôm qua tôi đã xem một bộ phim.' }, note: L('hier matin, hier après-midi, hier soir.', 'hier matin (sáng hôm qua), hier après-midi (chiều hôm qua), hier soir (tối hôm qua).') },
  { id: 'v-avanthier', fr: 'avant-hier', pos: 'adverb', ipa: 'a.vɑ̃.t‿jɛʁ', en: 'the day before yesterday', vi: 'hôm kia',
    ex: { fr: 'Avant-hier, c’était samedi.', en: 'The day before yesterday was Saturday.', vi: 'Hôm kia là thứ bảy.' }, note: L('The opposite of après-demain (week 11). c’était = it was.', 'Ngược với après-demain (tuần 11). c’était = đã là.') },
  { id: 'v-dernier', fr: 'dernier / dernière', pos: 'adjective', ipa: 'dɛʁ.nje, dɛʁ.njɛʁ', en: 'last', vi: 'trước; cuối cùng',
    ex: { fr: 'samedi dernier, la semaine dernière', en: 'last Saturday, last week', vi: 'thứ bảy tuần trước, tuần trước' }, note: L('After a time word it means “the one before this one”: la semaine dernière. Before a noun it means “the final one”: le dernier jour.', 'Sau từ chỉ thời gian nghĩa là “trước (vừa qua)”: la semaine dernière. Trước danh từ nghĩa là “cuối cùng”: le dernier jour.') },
  { id: 'v-ilya-ago', fr: 'il y a (+ durée)', pos: 'expression', ipa: 'il ja', en: 'ago', vi: 'cách đây',
    ex: { fr: 'J’ai acheté ce vélo il y a deux ans.', en: 'I bought this bike two years ago.', vi: 'Tôi mua chiếc xe đạp này cách đây hai năm.' }, note: L('Same words as il y a = there is (week 9), but followed by a length of time it means “ago”.', 'Cùng các từ với il y a = có (tuần 9), nhưng khi theo sau là một khoảng thời gian thì nghĩa là “cách đây”.') },
  { id: 'v-deja', fr: 'déjà', pos: 'adverb', ipa: 'de.ʒa', en: 'already; ever', vi: 'đã… rồi; đã từng',
    ex: { fr: 'Tu as déjà mangé ?', en: 'Have you already eaten?', vi: 'Bạn đã ăn rồi à?' }, note: L('In the passé composé it goes between avoir and the participle: j’ai déjà mangé.', 'Ở thì passé composé, nó đứng giữa avoir và phân từ: j’ai déjà mangé.') },
  { id: 'v-pendant', fr: 'pendant', pos: 'preposition', ipa: 'pɑ̃.dɑ̃', en: 'during; for (a length of time)', vi: 'trong (suốt)',
    ex: { fr: 'J’ai travaillé pendant les vacances.', en: 'I worked during the holidays.', vi: 'Tôi đã làm việc trong kỳ nghỉ.' }, note: L('pendant trois heures = for three hours (finished). depuis (week 12) = since / for (still going on).', 'pendant trois heures = trong ba tiếng (đã xong). depuis (tuần 12) = từ / được (vẫn đang tiếp diễn).') },
  { id: 'v-trouver', fr: 'trouver', pos: 'verb', ipa: 'tʁu.ve', en: 'to find', vi: 'tìm thấy',
    ex: { fr: 'Minh a trouvé la fève !', en: 'Minh found the charm!', vi: 'Minh đã tìm thấy tượng nhỏ!' }, note: L('A regular -er verb.', 'Động từ -er có quy tắc.') },
  { id: 'v-passer', fr: 'passer', pos: 'verb', ipa: 'pa.se', en: 'to spend (time); to take (an exam)', vi: 'trải qua (thời gian); thi (một bài thi)',
    ex: { fr: 'Vous avez passé un bon week-end ?', en: 'Did you have a good weekend?', vi: 'Các bạn đã có một cuối tuần vui chứ?' }, note: L('passer un examen = to take an exam (not to pass it!). To pass = réussir.', 'passer un examen = đi thi (không phải thi đỗ!). Thi đỗ = réussir.') },
  { id: 'v-gagner', fr: 'gagner', pos: 'verb', ipa: 'ga.ɲe', en: 'to win; to earn', vi: 'thắng; kiếm (tiền)',
    ex: { fr: 'Lyon a gagné le match.', en: 'Lyon won the match.', vi: 'Lyon đã thắng trận đấu.' }, note: L('gn = [ɲ], like Vietnamese nh.', 'gn = [ɲ], giống nh trong tiếng Việt.') },
];

const day = {
  ...meta(13, 1, 'a2', L('What did you do? The passé composé with avoir', 'Bạn đã làm gì? Thì passé composé với avoir')),
  prerequisites: ['fr-a1-w12-d06'],
  outcomes: [
    { id: 'o-pc-avoir', ...L('Say what you did with the passé composé: avoir + past participle of -er verbs (j’ai mangé).', 'Nói điều bạn đã làm với thì passé composé: avoir + phân từ quá khứ của động từ -er (j’ai mangé).') },
    { id: 'o-past-time', ...L('Place events in the past: hier, avant-hier, samedi dernier, il y a deux jours.', 'Đặt sự việc vào quá khứ: hier, avant-hier, samedi dernier, il y a deux jours.') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w13d01-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 6, 60: 8 }, outcomes: ['o-past-time'],
      title: L('New words: yesterday, last week, ago', 'Từ mới: hôm qua, tuần trước, cách đây'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w13d01-v-match', 'vocabulary', 'past-time', L('Match each expression with its meaning.', 'Nối mỗi cụm từ với nghĩa của nó.'),
          [['hier', L('yesterday', 'hôm qua')], ['avant-hier', L('the day before yesterday', 'hôm kia')], ['la semaine dernière', L('last week', 'tuần trước')],
           ['il y a deux jours', L('two days ago', 'cách đây hai ngày')], ['trouver', L('to find', 'tìm thấy')], ['gagner', L('to win', 'thắng')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w13d01-v-e1', 'vocabulary', 'past-time', L('“Last Saturday” is…', '“Thứ bảy tuần trước” là…'), ['samedi prochain', 'samedi dernier', 'le dernier samedi'], 1, L('samedi dernier (dernier after the day). le dernier samedi = the final Saturday (of a month, for example).', 'samedi dernier (dernier đứng sau thứ). le dernier samedi = thứ bảy cuối cùng (của một tháng, chẳng hạn).')),
      ],
    },
    {
      id: 'w13d01-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 15, 60: 19 }, outcomes: ['o-pc-avoir', 'o-past-time'],
      title: L('Grammar: the passé composé with avoir', 'Ngữ pháp: thì passé composé với avoir'),
      grammarTopic: { id: 'g-pc-avoir', level: 'a2', title: L('The passé composé with avoir: -er verbs', 'Thì passé composé với avoir: động từ -er') },
      steps: [
        info('w13d01-g-i1', L('Talking about the past', 'Nói về quá khứ'), [
          { t: 'objective', text: L('Welcome to A2! By the end of this lesson you can say what you did yesterday, last weekend and during the holidays.', 'Chào mừng bạn đến với A2! Cuối bài, bạn có thể nói mình đã làm gì hôm qua, cuối tuần trước và trong kỳ nghỉ.') },
          { t: 'p', text: L('The passé composé is the everyday past tense for finished actions. It has two parts: avoir in the present (week 2) + the past participle of the verb.', 'Passé composé là thì quá khứ thông dụng cho những hành động đã xong. Nó gồm hai phần: avoir ở thì hiện tại (tuần 2) + phân từ quá khứ của động từ.') },
          { t: 'table', head: [L('avoir', 'avoir'), L('+ participle', '+ phân từ'), L('Meaning', 'Nghĩa')], rows: [
            ['j’ai', 'mangé', L('I ate / I have eaten', 'tôi đã ăn')], ['tu as', 'parlé', L('you spoke', 'bạn đã nói')],
            ['il / elle / on a', 'travaillé', L('he / she / we worked', 'anh ấy / cô ấy / chúng ta đã làm việc')],
            ['nous avons', 'regardé', L('we watched', 'chúng tôi đã xem')], ['vous avez', 'acheté', L('you bought', 'các bạn đã mua')],
            ['ils / elles ont', 'trouvé', L('they found', 'họ đã tìm thấy')]] },
          { t: 'p', text: L('For all -er verbs, the participle ends in -é: manger → mangé, acheter → acheté, préférer → préféré.', 'Với mọi động từ -er, phân từ kết thúc bằng -é: manger → mangé, acheter → acheté, préférer → préféré.') },
          { t: 'compare', text: L('One French form covers two English tenses: j’ai mangé = I ate and I have eaten. Vietnamese often just adds đã (or nothing): tôi đã ăn.', 'Một dạng tiếng Pháp tương ứng hai thì tiếng Anh: j’ai mangé = I ate và I have eaten. Tiếng Việt thường chỉ thêm đã (hoặc không thêm gì): tôi đã ăn.') },
          { t: 'p', text: L('Negative: ne… pas goes around avoir: Je n’ai pas mangé. The question “What did you do?” is Qu’est-ce que tu as fait ? (fait is the participle of faire: day 3).', 'Phủ định: ne… pas bao quanh avoir: Je n’ai pas mangé. Câu hỏi “Bạn đã làm gì?” là Qu’est-ce que tu as fait ? (fait là phân từ của faire: ngày 3).') },
          { t: 'tip', text: L('mangé and manger sound the same [e]. After avoir write -é (j’ai mangé); after another verb or a preposition write -er (je vais manger, pour manger).', 'mangé và manger đọc giống nhau [e]. Sau avoir viết -é (j’ai mangé); sau một động từ khác hoặc giới từ viết -er (je vais manger, pour manger).') },
          { t: 'tip', text: L('A few verbs of movement (aller, venir, arriver, rentrer…) use être, not avoir: that is next week. Don’t say “j’ai allé”.', 'Một số động từ chỉ sự di chuyển (aller, venir, arriver, rentrer…) dùng être chứ không dùng avoir: tuần sau sẽ học. Đừng nói “j’ai allé”.') },
          { t: 'mistakes', rows: [
            ['J’ai manger.', 'J’ai mangé.', L('After avoir: -é.', 'Sau avoir: -é.')],
            ['Je n’ai mangé pas.', 'Je n’ai pas mangé.', L('ne… pas around avoir only.', 'ne… pas chỉ bao quanh avoir.')],
            ['Je mangé hier.', 'J’ai mangé hier.', L('Don’t forget avoir.', 'Đừng quên avoir.')]] },
        ]),
        mcq('w13d01-g-e1', 'grammar', 'passe-compose', L('Hier, nous … mangé au restaurant.', 'Hier, nous … mangé au restaurant.'), ['avons', 'avez', 'ont'], 0, L('nous avons + mangé.', 'nous avons + mangé.')),
        text('w13d01-g-e2', 'grammar', 'passe-compose', L('Complete with regarder: Hier soir, ils ___ un film.', 'Hoàn thành với regarder: Hier soir, ils ___ un film.'), ['ont regardé'], L('ils ont + regardé.', 'ils ont + regardé.'), { frame: 'Hier soir, ils ___ un film.' }),
        mcq('w13d01-g-e3', 'grammar', 'passe-compose', L('Samedi, j’ai … une robe.', 'Samedi, j’ai … une robe.'), ['acheter', 'achète', 'acheté'], 2, L('After avoir: the participle acheté.', 'Sau avoir: phân từ acheté.')),
        text('w13d01-g-e4', 'grammar', 'passe-compose', L('Put in the past: Je travaille. → Hier, j’___.', 'Chuyển sang quá khứ: Je travaille. → Hier, j’___.'), ['ai travaillé'], L('j’ai travaillé.', 'j’ai travaillé.'), { frame: 'Hier, j’___.' }),
        text('w13d01-g-e5', 'grammar', 'passe-compose', L('Make it negative: J’ai regardé la télévision. → Je ___ la télévision.', 'Chuyển sang phủ định: J’ai regardé la télévision. → Je ___ la télévision.'), ['n’ai pas regardé'], L('ne… pas around ai: je n’ai pas regardé.', 'ne… pas bao quanh ai: je n’ai pas regardé.'), { frame: 'Je ___ la télévision.' }),
        mcq('w13d01-g-e6', 'grammar', 'passe-compose', L('Demain, je vais … avec Léa.', 'Demain, je vais … avec Léa.'), ['dîné', 'dîner'], 1, L('After vais (another verb): the infinitive dîner.', 'Sau vais (một động từ khác): nguyên mẫu dîner.')),
        mcq('w13d01-g-e7', 'grammar', 'past-time', L('“J’ai acheté ce vélo il y a deux ans.” This means:', '“J’ai acheté ce vélo il y a deux ans.” Câu này nghĩa là:'), ['I bought this bike two years ago.', 'I have had this bike for two years and I still have it.', 'There are two bikes.'], 0,
          L('il y a + a length of time = ago.', 'il y a + khoảng thời gian = cách đây.'), { optionsVi: ['Tôi mua chiếc xe đạp này cách đây hai năm.', 'Tôi có chiếc xe đạp này được hai năm và vẫn còn.', 'Có hai chiếc xe đạp.'] }),
        text('w13d01-g-e8', 'grammar', 'passe-compose', L('Translate: “Yesterday evening I watched a film.”', 'Dịch: “Tối hôm qua tôi đã xem một bộ phim.”'),
          ['Hier soir, j’ai regardé un film.', 'J’ai regardé un film hier soir.', 'Hier soir, j’ai vu un film.', 'J’ai vu un film hier soir.'], L('Hier soir, j’ai regardé un film.', 'Hier soir, j’ai regardé un film.')),
        order('w13d01-g-e9', 'grammar', 'passe-compose', L('Put the words in order: “We didn’t work last week.”', 'Sắp xếp các từ: “Tuần trước chúng tôi đã không làm việc.”'),
          ['Nous', 'n’avons', 'pas', 'travaillé', 'la', 'semaine', 'dernière'], L('Nous n’avons pas travaillé la semaine dernière.', 'Nous n’avons pas travaillé la semaine dernière.'), ['dernière', 'travaillé', 'Nous', 'semaine', 'pas', 'la', 'n’avons'], { alts: [['La', 'semaine', 'dernière', 'nous', 'n’avons', 'pas', 'travaillé']] }),
      ],
    },
    {
      id: 'w13d01-listen', type: 'listening', skill: 'listening', minutes: { 45: 12, 60: 16 }, outcomes: ['o-pc-avoir', 'o-past-time'],
      title: L('Listening: what did you do this weekend?', 'Nghe: cuối tuần này bạn đã làm gì?'),
      steps: [
        { id: 'w13d01-l-d1', kind: 'dialogue', heading: L('Lundi soir, en classe', 'Lundi soir, en classe'), context: L('Monday 11 January, at the start of Mme Dubois’s class. She has just given back the tests.', 'Thứ hai, ngày 11 tháng một, đầu buổi học của cô Dubois. Cô vừa trả bài kiểm tra.'), lines: [
          { sp: 'Mme Dubois', fr: 'Alors, vous avez passé un bon week-end ?', en: 'So, did you have a good weekend?', vi: 'Nào, các em đã có một cuối tuần vui chứ?' },
          { sp: 'Sofia', fr: 'Oui, très bon ! Samedi, nous avons mangé la galette des rois à l’appartement, avec Linh, Minh et mes colocataires.', en: 'Yes, very good! On Saturday we ate the kings’ cake at the flat, with Linh, Minh and my flatmates.', vi: 'Dạ, rất vui ạ! Thứ bảy, chúng em đã ăn bánh vua ở căn hộ, cùng Linh, Minh và các bạn ở chung của em.' },
          { sp: 'Mme Dubois', fr: 'Ah, la galette ! Et qui a trouvé la fève ?', en: 'Ah, the kings’ cake! And who found the charm?', vi: 'À, bánh vua! Thế ai đã tìm thấy tượng nhỏ?' },
          { sp: 'Minh', fr: 'Moi ! J’ai trouvé la fève, et j’ai porté la couronne toute la soirée !', en: 'Me! I found the charm, and I wore the crown all evening!', vi: 'Em ạ! Em đã tìm thấy tượng nhỏ, và em đã đội vương miện suốt cả buổi tối!' },
          { sp: 'Linh', fr: 'Et Kenji a joué du piano. Nous avons chanté et dansé.', en: 'And Kenji played the piano. We sang and danced.', vi: 'Và Kenji đã chơi đàn piano. Chúng em đã hát và nhảy.' },
          { sp: 'Mme Dubois', fr: 'Super ! Et vous, Anna ?', en: 'Great! And you, Anna?', vi: 'Tuyệt! Còn em, Anna?' },
          { sp: 'Anna', fr: 'Moi, j’ai travaillé samedi et dimanche. Je n’ai pas cuisiné, je n’ai pas regardé la télé… Mais dimanche soir, j’ai téléphoné à mes parents.', en: 'I worked on Saturday and Sunday. I didn’t cook, I didn’t watch TV… But on Sunday evening I phoned my parents.', vi: 'Em đã làm việc cả thứ bảy và chủ nhật. Em không nấu ăn, không xem ti vi… Nhưng tối chủ nhật, em đã gọi điện cho bố mẹ.' },
          { sp: 'Mme Dubois', fr: 'Bon. Et pour le test de mercredi, bravo à tous : vous avez bien travaillé !', en: 'Right. And for Wednesday’s test, well done everyone: you worked well!', vi: 'Được rồi. Còn bài kiểm tra hôm thứ tư, cô khen cả lớp: các em đã học rất tốt!' }],
          glossary: [['les colocataires', L('the flatmates', 'những người ở chung')], ['toute la soirée', L('all evening', 'suốt cả buổi tối')], ['jouer du piano', L('to play the piano', 'chơi đàn piano')], ['la télé', L('the TV (short for télévision)', 'ti vi (dạng ngắn của télévision)')]] },
        mcq('w13d01-l-q1', 'listening', 'passe-compose', L('Who found the charm in the kings’ cake?', 'Ai đã tìm thấy tượng nhỏ trong bánh vua?'), ['Sofia', 'Minh', 'Kenji'], 1, L('Minh: J’ai trouvé la fève.', 'Minh: J’ai trouvé la fève.')),
        mcq('w13d01-l-q2', 'listening', 'passe-compose', L('What did Kenji do at the party?', 'Kenji đã làm gì ở bữa tiệc?'), ['He sang', 'He cooked', 'He played the piano'], 2, L('Kenji a joué du piano.', 'Kenji a joué du piano.'), { optionsVi: ['Anh ấy hát', 'Anh ấy nấu ăn', 'Anh ấy chơi đàn piano'] }),
        mcq('w13d01-l-q3', 'listening', 'passe-compose', L('What did Anna do on Sunday evening?', 'Tối chủ nhật Anna đã làm gì?'), ['She phoned her parents', 'She watched TV', 'She cooked'], 0, L('dimanche soir, j’ai téléphoné à mes parents.', 'dimanche soir, j’ai téléphoné à mes parents.'), { optionsVi: ['Cô ấy gọi điện cho bố mẹ', 'Cô ấy xem ti vi', 'Cô ấy nấu ăn'] }),
        mcq('w13d01-l-q4', 'listening', 'passe-compose', L('What does Mme Dubois think of the test?', 'Cô Dubois nghĩ gì về bài kiểm tra?'), ['The class did well', 'It was too difficult', 'Some students didn’t come'], 0, L('bravo à tous : vous avez bien travaillé !', 'bravo à tous : vous avez bien travaillé !'), { optionsVi: ['Cả lớp làm tốt', 'Bài quá khó', 'Vài học viên không đến'] }),
        mcq('w13d01-l-q5', 'listening', 'passe-compose', L('Listen. Present or past?', 'Nghe. Hiện tại hay quá khứ?'), ['present', 'past (passé composé)'], 1, L('[ʒe]: j’ai + mangé = the past.', '[ʒe]: j’ai + mangé = quá khứ.'), { audio: 'J’ai mangé une pomme.', optionsVi: ['hiện tại', 'quá khứ (passé composé)'] }),
        mcq('w13d01-l-q6', 'listening', 'passe-compose', L('Listen. Present or past?', 'Nghe. Hiện tại hay quá khứ?'), ['present', 'past (passé composé)'], 0, L('[ʒə]: je mange = the present.', '[ʒə]: je mange = hiện tại.'), { audio: 'Je mange une pomme.', optionsVi: ['hiện tại', 'quá khứ (passé composé)'] }),
        dictation('w13d01-l-dict1', 'Hier, nous avons mangé au restaurant.', L('avons (avoir) + mangé with -é.', 'avons (avoir) + mangé có -é.')),
      ],
    },
    {
      id: 'w13d01-produce', type: 'production', skill: 'writing', minutes: { 45: 7, 60: 9 }, outcomes: ['o-pc-avoir', 'o-past-time'],
      title: L('Writing and speaking: your weekend', 'Viết và nói: cuối tuần của bạn'),
      steps: [
        { id: 'w13d01-w1', kind: 'write', skill: 'writing',
          prompt: L('Write 4 sentences about last weekend with -er verbs (one sentence negative). Say when: samedi, dimanche, le soir…', 'Viết 4 câu về cuối tuần trước với động từ -er (một câu phủ định). Nói khi nào: samedi, dimanche, le soir…'),
          model: 'Samedi, j’ai travaillé au magasin. Le soir, j’ai dîné chez ma mère. Dimanche, j’ai parlé anglais avec John au café. Et je n’ai pas regardé la télévision !',
          hints: [{ re: "(?<![a-zà-ÿœ])(ai|as|a|avons|avez|ont) [a-zéèêâîôç]+é(?![a-zà-ÿœ])", label: L('avoir + a participle in -é.', 'Đã có avoir + phân từ đuôi -é.'), miss: L('Use the passé composé: j’ai travaillé…', 'Dùng passé composé: j’ai travaillé…') },
            { re: "(?<![a-zà-ÿœ])n['’](ai|as|a|avons|avez|ont) pas(?![a-zà-ÿœ])", label: L('A negative.', 'Đã có câu phủ định.'), miss: L('Add a negative: je n’ai pas regardé…', 'Thêm câu phủ định: je n’ai pas regardé…') }],
          checklist: [L('avoir + participle in -é (not -er).', 'avoir + phân từ đuôi -é (không phải -er).'), L('ne… pas around avoir: je n’ai pas…', 'ne… pas bao quanh avoir: je n’ai pas…'), L('Not yet: verbs like aller and rentrer (they use être, next week).', 'Chưa dùng: các động từ như aller và rentrer (dùng être, tuần sau).')] },
        { id: 'w13d01-s1', kind: 'speak', skill: 'speaking', optional45: true,
          prompt: L('A friend asks what you did yesterday evening. Answer with two actions.', 'Một người bạn hỏi tối qua bạn đã làm gì. Trả lời với hai hành động.'),
          question: 'Qu’est-ce que tu as fait hier soir ?', reference: 'Hier soir, j’ai cuisiné et j’ai regardé un film avec ma colocataire.' },
      ],
    },
    {
      id: 'w13d01-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 5, 60: 8 }, outcomes: ['o-pc-avoir'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        match('w13d01-c1', 'grammar', 'passe-compose', L('Match each subject with the right form.', 'Nối mỗi chủ ngữ với dạng đúng.'),
          [['j’', L('ai parlé', 'ai parlé')], ['tu', L('as parlé', 'as parlé')], ['nous', L('avons parlé', 'avons parlé')], ['ils', L('ont parlé', 'ont parlé')]],
          L('Only avoir changes; the participle stays parlé.', 'Chỉ avoir thay đổi; phân từ giữ nguyên parlé.')),
        mcq('w13d01-c2', 'vocabulary', 'past-time', L('“Pendant les vacances” means…', '“Pendant les vacances” nghĩa là…'), ['since the holidays', 'during the holidays', 'before the holidays'], 1, L('pendant = during.', 'pendant = trong (suốt).'), { optionsVi: ['từ kỳ nghỉ', 'trong kỳ nghỉ', 'trước kỳ nghỉ'] }),
        mcq('w13d01-c3', 'grammar', 'depuis', L('Review from week 12: J’habite à Lyon … octobre.', 'Ôn tuần 12: J’habite à Lyon … octobre.'), ['il y a', 'pendant', 'depuis'], 2, L('Still true now: depuis + present.', 'Vẫn đúng bây giờ: depuis + hiện tại.')),
      ],
    },
  ],
};

day.provenance.created = '2026-11-30';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-11-30', by: 'Claude (AI acting as French teacher) + automated QA', notes: "No factual or grammatical errors found. Checked: avoir + -é for all -er verbs, ne… pas around avoir, -é vs -er spelling rule, the warning about être verbs, il y a + duration = ago, pendant vs depuis, passer un examen (to take, not to pass), 11 January 2027 is a Monday; continuity with the W12 galette (Minh finds the charm, Kenji plays the piano)." };

require('./_culture')(day);
module.exports = day;
