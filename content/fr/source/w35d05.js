// Week 35 · Day 5 — Speaking: conceding and countering in debate (c’est vrai que… mais, certes… mais); the French art of disagreeing at the table. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-certes', fr: 'certes', pos: 'adverb', ipa: 'sɛʁt', en: 'admittedly, of course (… but)', vi: 'đành rằng, quả thật (… nhưng)',
    ex: { fr: 'Certes, le marché est plus cher, mais les produits sont meilleurs.', en: 'Admittedly, the market is dearer, but the produce is better.', vi: 'Đành rằng chợ đắt hơn, nhưng sản phẩm ngon hơn.' }, note: L('In a concession it waits for its mais (or pourtant). One syllable, [sɛʁt]: the final s is silent.', 'Trong câu nhượng bộ, nó chờ chữ mais (hoặc pourtant) đi kèm. Một âm tiết, [sɛʁt]: chữ s cuối câm.') },
  { id: 'v-convaincre', fr: 'convaincre', pos: 'verb', ipa: 'kɔ̃.vɛ̃kʁ', en: 'to convince', vi: 'thuyết phục',
    ex: { fr: 'Tu ne me convaincs pas… mais continue, j’écoute !', en: 'You’re not convincing me… but go on, I’m listening!', vi: 'Cậu chưa thuyết phục được mình… nhưng cứ nói tiếp, mình nghe đây!' }, note: L('je convaincs, il convainc, nous convainquons; être convaincu(e) = to be convinced.', 'je convaincs, il convainc, nous convainquons; être convaincu(e) = bị thuyết phục, tin chắc.') },
  { id: 'v-partager', fr: 'partager', pos: 'verb', ipa: 'paʁ.ta.ʒe', en: 'to share', vi: 'chia sẻ',
    ex: { fr: 'Je partage ton avis sur un point.', en: 'I share your view on one point.', vi: 'Mình đồng ý với cậu ở một điểm.' }, note: L('Like manger: nous partageons.', 'Giống manger: nous partageons.') },
  { id: 'v-plastique', fr: 'plastique', pos: 'noun', gender: 'm', article: 'le', plural: 'plastiques', ipa: 'plas.tik', en: 'plastic', vi: 'nhựa',
    ex: { fr: 'Depuis 2016, en France, plus de sacs en plastique aux caisses.', en: 'Since 2016 in France, no more plastic bags at the checkout.', vi: 'Từ năm 2016, ở Pháp không còn túi nhựa ở quầy thu ngân nữa.' }, note: L('un sac en plastique — material after en.', 'un sac en plastique — chất liệu đứng sau en.') },
  { id: 'v-recycler', fr: 'recycler', pos: 'verb', ipa: 'ʁə.si.kle', en: 'to recycle', vi: 'tái chế',
    ex: { fr: 'On recycle le verre depuis longtemps en France.', en: 'Glass has long been recycled in France.', vi: 'Ở Pháp người ta tái chế thủy tinh từ lâu rồi.' }, note: null },
  { id: 'v-maquillage', fr: 'maquillage', pos: 'noun', gender: 'm', article: 'le', plural: 'maquillages', ipa: 'ma.ki.jaʒ', en: 'make-up', vi: 'đồ trang điểm, việc trang điểm',
    ex: { fr: 'Un maquillage léger, une chemise blanche : le style « naturel » à la française.', en: 'Light make-up, a white shirt: the French “natural” style.', vi: 'Trang điểm nhẹ, một chiếc sơ mi trắng: phong cách « tự nhiên » kiểu Pháp.' }, note: L('The verb: se maquiller (je me maquille). Paris and its region are home to world-famous beauty and perfume houses — Grasse, near Nice, has been the perfume capital since the 1700s.', 'Động từ: se maquiller (je me maquille). Paris và vùng lân cận là nơi có những hãng mỹ phẩm và nước hoa nổi tiếng thế giới — Grasse, gần Nice, là thủ đô nước hoa từ thế kỷ 18.') },
  { id: 'v-raler', fr: 'râler', pos: 'verb', ipa: 'ʁɑ.le', en: 'to grumble, to moan (informal)', vi: 'càu nhàu, phàn nàn (thân mật)',
    ex: { fr: 'Les Français râlent beaucoup… mais ils restent à table !', en: 'The French grumble a lot… but they stay at the table!', vi: 'Người Pháp càu nhàu nhiều lắm… nhưng họ vẫn ngồi lại bàn ăn!' }, note: L('Grumbling is almost a national sport — said with a smile, it is a way of talking, not anger.', 'Càu nhàu gần như là môn thể thao quốc gia — nói kèm nụ cười, đó là một cách trò chuyện, không phải giận dữ.') },
];

const day = {
  ...meta(35, 5, 'b1', L('Speaking: disagree like the French', 'Nói: bất đồng kiểu Pháp')),
  prerequisites: ['fr-b1-w35-d04'],
  outcomes: [
    { id: 'o-concede-counter', ...L('Concede a point, then counter it: c’est vrai que… mais, certes… mais, je comprends, pourtant…', 'Thừa nhận một ý rồi phản bác: c’est vrai que… mais, certes… mais, je comprends, pourtant…') },
    { id: 'o-debate-culture', ...L('Take part in a friendly French-style debate — firm on ideas, warm with people.', 'Tham gia một cuộc tranh luận thân thiện kiểu Pháp — cứng rắn về ý tưởng, ấm áp với con người.') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w35d05-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 4, 60: 6 }, outcomes: ['o-concede-counter'],
      title: L('New words: the debater’s kit', 'Từ mới: bộ đồ nghề tranh luận'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w35d05-v-match', 'vocabulary', 'purpose-concession', L('Match each word with its meaning.', 'Nối mỗi từ với nghĩa của nó.'),
          [['certes', L('admittedly', 'đành rằng')], ['convaincre', L('to convince', 'thuyết phục')], ['partager', L('to share', 'chia sẻ')],
           ['le plastique', L('plastic', 'nhựa')], ['recycler', L('to recycle', 'tái chế')], ['le maquillage', L('make-up', 'trang điểm')], ['râler', L('to grumble', 'càu nhàu')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w35d05-v-e1', 'vocabulary', 'purpose-concession', L('« Encore la pluie ! Et le tram est en retard ! » — Il…', '« Lại mưa! Và tàu điện lại trễ! » — Anh ấy…'), ['râle', 'recycle', 'partage'], 0, L('He grumbles — very French, very normal.', 'Anh ấy càu nhàu — rất Pháp, rất bình thường.')),
      ],
    },
    {
      id: 'w35d05-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 8, 60: 11 }, outcomes: ['o-concede-counter', 'o-debate-culture'],
      title: L('Grammar for interaction: yes… but', 'Ngữ pháp để giao tiếp: đúng… nhưng'),
      grammarTopic: { id: 'g-concede-counter', level: 'b1', title: L('Conceding and countering in debate', 'Thừa nhận và phản bác trong tranh luận') },
      steps: [
        info('w35d05-g-i1', L('Give a little, then take it back', 'Nhường một chút, rồi lấy lại'), [
          { t: 'table', head: [L('Concede', 'Thừa nhận'), L('Counter', 'Phản bác'), L('Register', 'Mức trang trọng')], rows: [
            ['C’est vrai que le train est cher…', '… mais il pollue beaucoup moins.', L('everyday', 'hằng ngày')],
            ['Tu as raison sur un point :…', '… pourtant, je ne suis pas convaincu.', L('everyday', 'hằng ngày')],
            ['Je comprends ton idée…', '… mais je vois les choses autrement.', L('polite', 'lịch sự')],
            ['Certes, le marché est plus cher…', '… mais les produits sont de saison.', L('careful, oral exam', 'cẩn thận, thi nói')]] },
          { t: 'p', text: L('The French mindset: at a French dinner table, disagreeing is a pleasure, not a fight. People interrupt, raise their voices a little, grumble (râler)… and then pass the cheese. The golden rule: attack the idea, never the person. Saying « je ne suis pas d’accord » to a friend is perfectly polite — as long as you give a reason (parce que…) and concede one point first.', 'Tư duy kiểu Pháp: ở bàn ăn của người Pháp, bất đồng là một niềm vui, không phải một cuộc cãi vã. Người ta ngắt lời nhau, hơi cao giọng, càu nhàu (râler)… rồi chuyền đĩa phô mai cho nhau. Quy tắc vàng: phản bác ý tưởng, không bao giờ công kích con người. Nói « je ne suis pas d’accord » với bạn bè hoàn toàn lịch sự — miễn là bạn đưa ra lý do (parce que…) và thừa nhận trước một điểm.') },
          { t: 'mistakes', rows: [
            ['Tu as tort, c’est tout.', 'Je comprends, mais je ne suis pas d’accord, parce que…', L('No reason, no concession: in French it sounds like a door slammed.', 'Không lý do, không nhượng bộ: trong tiếng Pháp nghe như đóng sầm cửa.')],
            ['Certes, c’est cher.', 'Certes, c’est cher, mais c’est bon.', L('In a concession, certes calls for its counter: mais (or pourtant).', 'Trong câu nhượng bộ, certes cần vế phản bác: mais (hoặc pourtant).')]] },
        ]),
        mcq('w35d05-g-e1', 'grammar', 'purpose-concession', L('« Certes, Paris est cher, … »', '« Certes, Paris est cher, … »'), ['donc j’y vais.', 'mais c’est la plus belle ville du monde !', 'parce que c’est cher.'], 1, L('certes… mais — concede, then counter.', 'certes… mais — thừa nhận, rồi phản bác.')),
        mcq('w35d05-g-e2', 'grammar', 'purpose-concession', L('The most polite way to disagree with a friend:', 'Cách lịch sự nhất để bất đồng với một người bạn:'), ['Tu as tort.', 'Non. C’est tout.', 'Je comprends ton idée, mais je vois les choses autrement.'], 2, L('Concede, counter, keep the friend.', 'Thừa nhận, phản bác, giữ người bạn.')),
        text('w35d05-g-e3', 'grammar', 'purpose-concession', L('Complete: « C’est ___ que le train est cher, mais il pollue moins. »', 'Hoàn thành: « C’est ___ que le train est cher, mais il pollue moins. »'), ['vrai'], L('C’est vrai que… mais — the everyday concession.', 'C’est vrai que… mais — cách nhượng bộ hằng ngày.'), { frame: 'C’est ___ que le train est cher, mais il pollue moins.' }),
      ],
    },
    {
      id: 'w35d05-pron', type: 'pronunciation', skill: 'pronunciation', minutes: { 45: 7, 60: 9 }, outcomes: ['o-concede-counter'],
      title: L('Pronunciation: the joins of concession', 'Phát âm: những chỗ nối của sự nhượng bộ'),
      steps: [
        info('w35d05-p-i1', L('Say them as one word', 'Đọc liền như một từ'), [
          { t: 'p', text: L('même s’il [mɛm.sil] · bien qu’il [bjɛ̃.kil] · malgré tout [mal.ɡʁe.tu] · certes [sɛʁt] — one syllable, the s is silent. Say each three times, then the full sentence: « Certes, il pleut, mais même s’il pleut, on part ! »', 'même s’il [mɛm.sil] · bien qu’il [bjɛ̃.kil] · malgré tout [mal.ɡʁe.tu] · certes [sɛʁt] — một âm tiết, chữ s câm. Đọc mỗi cụm ba lần, rồi cả câu: « Certes, il pleut, mais même s’il pleut, on part ! »') },
        ]),
        mcq('w35d05-p-e1', 'pronunciation', 'purpose-concession', L('« certes » sounds like…', '« certes » nghe như…'), ['[sɛʁ.tɛs]', '[sɛʁt]', '[sɛʁ.te]'], 1, L('One syllable: [sɛʁt].', 'Một âm tiết: [sɛʁt].')),
        mcq('w35d05-p-e2', 'pronunciation', 'purpose-concession', L('Listen. Which tool do you hear?', 'Nghe. Bạn nghe thấy công cụ nào?'), ['même si', 'malgré', 'bien que'], 0, L('[mɛm.sil] — même s’il.', '[mɛm.sil] — même s’il.'), { audio: 'Même s’il fait chaud, on va marcher.' }),
        mcq('w35d05-p-e3', 'pronunciation', 'purpose-concession', L('Listen. Which tool do you hear?', 'Nghe. Bạn nghe thấy công cụ nào?'), ['même si', 'malgré', 'bien que'], 2, L('[bjɛ̃.kil] — bien qu’il.', '[bjɛ̃.kil] — bien qu’il.'), { audio: 'Bien qu’il soit tard, le café est encore ouvert.' }),
        dictation('w35d05-p-dict1', 'Certes, c’est plus cher, mais c’est meilleur pour la planète.', L('The concession in one breath.', 'Sự nhượng bộ trong một hơi thở.')),
      ],
    },
    {
      id: 'w35d05-speak', type: 'speaking', skill: 'speaking', minutes: { 45: 20, 60: 26 }, outcomes: ['o-concede-counter', 'o-debate-culture'],
      title: L('Speaking: the great cup debate', 'Nói: cuộc tranh luận lớn về chiếc cốc'),
      steps: [
        { id: 'w35d05-l-d1', kind: 'dialogue', heading: L('Vingt centimes pour une tasse', 'Hai mươi xu cho một chiếc cốc'), context: L('Friday 25 June, Karim’s café, the evening before Grenoble. Karim brings news from his boss — and a debate starts, French-style.', 'Thứ sáu, ngày 25 tháng sáu, quán cà phê của Karim, tối trước chuyến Grenoble. Karim mang tin từ ông chủ — và một cuộc tranh luận bắt đầu, theo kiểu Pháp.'), lines: [
          { sp: 'Karim', fr: 'Nouvelle règle du patron : si vous apportez votre propre tasse pour un café à emporter, vous payez vingt centimes de moins. C’est pour réduire les gobelets en plastique.', en: 'New rule from the boss: if you bring your own cup for a takeaway coffee, you pay twenty cents less. It’s to reduce plastic cups.', vi: 'Quy định mới của ông chủ: nếu mang cốc riêng khi mua cà phê mang đi, bạn trả ít hơn hai mươi xu. Để giảm cốc nhựa.' },
          { sp: 'Léa', fr: 'Vingt centimes ? Certes, c’est une bonne idée, mais c’est trop peu ! Personne ne va porter une tasse dans son sac pour vingt centimes.', en: 'Twenty cents? Admittedly it’s a good idea, but it’s too little! Nobody will carry a cup in their bag for twenty cents.', vi: 'Hai mươi xu á? Đành rằng ý hay, nhưng ít quá! Chẳng ai mang cốc trong túi chỉ vì hai mươi xu đâu.' },
          { sp: 'Omar', fr: 'Je comprends, Léa, mais je ne suis pas d’accord. Au restaurant, on voit des clients changer d’habitude pour moins que ça. Ce n’est pas l’argent : c’est le geste.', en: 'I understand, Léa, but I don’t agree. At the restaurant we see customers change habits for less than that. It isn’t the money: it’s the gesture.', vi: 'Tôi hiểu, Léa, nhưng tôi không đồng ý. Ở nhà hàng, chúng tôi thấy khách thay đổi thói quen vì ít hơn thế. Không phải chuyện tiền: mà là cử chỉ.' },
          { sp: 'Bastien', fr: 'Tu as raison sur un point, Léa : c’est peu. Pourtant, avec une gourde et une tasse, je ne jette plus rien. Bon… je râle quand je l’oublie !', en: 'You’re right on one point, Léa: it’s not much. Yet with a water bottle and a cup, I throw nothing away any more. Well… I grumble when I forget it!', vi: 'Cậu đúng ở một điểm, Léa: đúng là ít. Thế nhưng với một bình nước và một chiếc cốc, mình không vứt gì nữa. Thôi thì… mình càu nhàu khi quên mang!' },
          { sp: 'Linh', fr: 'Et demain, pas de râleur : rendez-vous à 8 h 45 à la Part-Dieu, pour que personne ne rate le train de 9 h 15. Bastien, même si tu es toujours en retard…', en: 'And tomorrow, no grumblers: meet at 8:45 at Part-Dieu, so that nobody misses the 9:15 train. Bastien, even if you’re always late…', vi: 'Và ngày mai, không ai được càu nhàu: hẹn 8 giờ 45 ở ga Part-Dieu, để không ai lỡ chuyến tàu 9 giờ 15. Bastien, dù cậu lúc nào cũng trễ…' },
          { sp: 'Bastien', fr: '… demain, je serai le premier. C’est écrit depuis le mois de mai ! Et Omar apporte les cornes de gazelle de sa mère — donc personne ne va râler.', en: '… tomorrow I’ll be the first. It’s been in writing since May! And Omar is bringing his mother’s cornes de gazelle — so nobody is going to grumble.', vi: '… ngày mai mình sẽ là người đầu tiên. Đã viết thành văn từ tháng năm rồi! Và Omar mang bánh sừng linh dương của mẹ cậu ấy — nên chẳng ai càu nhàu đâu.' }],
          glossary: [['le centime', L('cent (1/100 euro)', 'xu (1/100 euro)')], ['à emporter', L('takeaway', 'mang đi')], ['le râleur / la râleuse', L('grumbler', 'người hay càu nhàu')]] },
        mcq('w35d05-s-q1', 'listening', 'environment', L('What is the boss’s new rule?', 'Quy định mới của ông chủ là gì?'), ['Twenty cents off with your own cup', 'No more takeaway coffee', 'Free coffee on Fridays'], 0, L('vingt centimes de moins avec votre propre tasse.', 'giảm hai mươi xu nếu mang cốc riêng.'), { optionsVi: ['Giảm hai mươi xu khi mang cốc riêng', 'Không bán cà phê mang đi nữa', 'Cà phê miễn phí thứ sáu'] }),
        mcq('w35d05-s-q2', 'listening', 'purpose-concession', L('How does Omar disagree with Léa?', 'Omar bất đồng với Léa thế nào?'), ['He says she is wrong, full stop', 'He leaves the café', 'Je comprends… mais — and gives a reason from his restaurant'], 2, L('Concede, counter, reason — the French way.', 'Thừa nhận, phản bác, lý do — kiểu Pháp.'), { optionsVi: ['Anh nói cô sai, hết', 'Anh rời quán', 'Je comprends… mais — và đưa lý do từ nhà hàng của anh'] }),
        mcq('w35d05-s-q3', 'listening', 'purpose-concession', L('Why meet at 8:45 at Part-Dieu?', 'Vì sao hẹn 8 giờ 45 ở Part-Dieu?'), ['So that nobody misses the 9:15 train', 'To buy breakfast', 'Because Bastien asked'], 0, L('pour que personne ne rate le train de 9 h 15.', 'để không ai lỡ chuyến tàu 9 giờ 15.'), { optionsVi: ['Để không ai lỡ chuyến tàu 9 giờ 15', 'Để mua bữa sáng', 'Vì Bastien yêu cầu'] }),
        { id: 'w35d05-s1', kind: 'speak', skill: 'speaking',
          prompt: L('Join the cup debate: concede one point to Léa with certes or c’est vrai que, then counter with mais and a reason.', 'Tham gia cuộc tranh luận về chiếc cốc: thừa nhận một ý của Léa với certes hoặc c’est vrai que, rồi phản bác với mais và một lý do.'),
          question: 'Vingt centimes, c’est trop peu ! Tu n’es pas d’accord ?', reference: 'Certes, vingt centimes, ce n’est pas beaucoup. Mais si cent clients apportent leur tasse chaque jour, ça fait cent gobelets de moins à la poubelle. Donc pour moi, c’est une très bonne idée.' },
        { id: 'w35d05-s2', kind: 'speak', skill: 'speaking',
          prompt: L('A French cliché, debated: « La Parisienne se maquille peu : la beauté française, c’est le naturel. » Say what part you accept and what part you don’t.', 'Tranh luận về một định kiến Pháp: « Phụ nữ Paris trang điểm rất ít: vẻ đẹp Pháp là sự tự nhiên. » Nói phần nào bạn đồng ý và phần nào không.'),
          question: 'Le style « naturel » à la française, c’est vrai ou c’est un cliché ?', reference: 'C’est vrai que beaucoup de Françaises aiment un maquillage léger et un style simple : une belle chemise, un jean, et c’est tout. Mais c’est aussi un cliché, parce que chaque femme est différente. Et puis, même si le style a l’air simple, il demande souvent beaucoup de temps !' },
        { id: 'w35d05-s3', kind: 'speak', skill: 'speaking',
          prompt: L('A friend grumbles (râle) about the 2016 ban on single-use plastic bags at French checkouts. Answer: understand, concede, counter.', 'Một người bạn càu nhàu (râle) về lệnh cấm túi nhựa dùng một lần ở quầy thu ngân Pháp từ năm 2016. Trả lời: thông cảm, thừa nhận, phản bác.'),
          question: 'Plus de sacs en plastique au supermarché ! C’est nul, non ?', reference: 'Je comprends, c’est difficile quand on oublie son sac. C’est vrai aussi qu’il faut changer ses habitudes. Pourtant, avant, on jetait des millions de sacs en plastique. Maintenant, j’ai toujours un sac réutilisable — et je ne râle plus !' },
        { id: 'w35d05-s4', kind: 'speak', skill: 'speaking', optional45: true,
          prompt: L('Explain to a friend from home, in French, why the French love to debate at the table — and why it is not rude.', 'Giải thích cho một người bạn ở quê nhà, bằng tiếng Pháp, vì sao người Pháp thích tranh luận ở bàn ăn — và vì sao điều đó không bất lịch sự.'),
          question: 'Pourquoi les Français ne sont jamais d’accord à table ? C’est poli ?', reference: 'Ce n’est pas grave, c’est un débat ! En France, on aime parler des idées, de la politique, du cinéma. On n’est pas d’accord, on râle un peu, mais on reste amis, parce qu’on critique l’idée, pas la personne. Et à la fin, on partage le fromage !' },
      ],
    },
    {
      id: 'w35d05-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 6, 60: 8 }, outcomes: ['o-concede-counter'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        mcq('w35d05-c1', 'grammar', 'purpose-concession', L('In a concession, certes normally waits for…', 'Trong câu nhượng bộ, certes thường chờ…'), ['donc', 'mais', 'parce que'], 1, L('certes… mais.', 'certes… mais.')),
        mcq('w35d05-c2', 'vocabulary', 'purpose-concession', L('In a French debate, you attack…', 'Trong tranh luận kiểu Pháp, bạn phản bác…'), ['the person', 'the idea', 'nobody — you stay silent'], 1, L('The idea, never the person.', 'Ý tưởng, không bao giờ con người.'), { optionsVi: ['con người', 'ý tưởng', 'không ai — bạn im lặng'] }),
        mcq('w35d05-c3', 'grammar', 'purpose-concession', L('Review from day 4: Je t’appelle pour que tu … le plan.', 'Ôn ngày 4: Je t’appelle pour que tu … le plan.'), ['connais', 'connaisses', 'connaître'], 1, L('pour que + subjonctif: tu connaisses.', 'pour que + subjonctif: tu connaisses.')),
      ],
    },
  ],
};

day.provenance.created = '2026-12-01';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-12-01', by: 'Claude (AI acting as French teacher) + automated QA', notes: "French debate culture (concede, then counter; attack the idea, not the person; râler) taught as the speaking skill; maquillage added as vocabulary for the owner-requested beauty/lifestyle content (the 'natural French look' presented explicitly as a cliché to debate; Grasse as perfume capital). The 2016 plastic-bag ban described as a ban on single-use bags at checkouts, not 'free' bags; se disputer, N'importe quoi, pénible and tissu (untaught) removed from references and options; a self-contradicting pronunciation note on certes rewritten ([sɛʁt], s silent)." };

module.exports = day;
