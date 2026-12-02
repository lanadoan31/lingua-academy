// Week 11 · Day 3 — The imperative; reading: signs and a concert flyer. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-entrer', fr: 'entrer', pos: 'verb', ipa: 'ɑ̃.tʁe', en: 'to go in, to come in, to enter', vi: 'đi vào, vào',
    ex: { fr: 'Entrez, s’il vous plaît !', en: 'Come in, please!', vi: 'Mời vào!' }, note: L('French says entrer dans: entrer dans la salle (to enter the room).', 'Tiếng Pháp nói entrer dans: entrer dans la salle (vào phòng).') },
  { id: 'v-fermer', fr: 'fermer', pos: 'verb', ipa: 'fɛʁ.me', en: 'to close, to shut', vi: 'đóng',
    ex: { fr: 'Ferme la fenêtre, il fait froid !', en: 'Close the window, it’s cold!', vi: 'Đóng cửa sổ lại, trời lạnh!' }, note: L('fermé / fermée = closed (week 9).', 'fermé / fermée = đóng cửa (tuần 9).') },
  { id: 'v-oublier', fr: 'oublier', pos: 'verb', ipa: 'u.bli.je', en: 'to forget', vi: 'quên',
    ex: { fr: 'N’oublie pas ton parapluie !', en: 'Don’t forget your umbrella!', vi: 'Đừng quên ô của bạn nhé!' }, note: null },
  { id: 'v-appeler', fr: 'appeler', pos: 'verb', ipa: 'a.ple', en: 'to call', vi: 'gọi',
    ex: { fr: 'Appelle-moi ce soir.', en: 'Call me tonight.', vi: 'Tối nay gọi cho mình nhé.' }, note: L('ll when the ending is silent: j’appelle, ils appellent (nous appelons). Like je m’appelle (week 1).', 'Viết ll khi đuôi câm: j’appelle, ils appellent (nous appelons). Giống je m’appelle (tuần 1).') },
  { id: 'v-attention', fr: 'Attention !', pos: 'expression', ipa: 'a.tɑ̃.sjɔ̃', en: 'Careful! Watch out!', vi: 'Cẩn thận! Chú ý!',
    ex: { fr: 'Attention, la porte est fragile !', en: 'Careful, the door is fragile!', vi: 'Cẩn thận, cánh cửa dễ vỡ!' }, note: L('faire attention = to be careful: Fais attention !', 'faire attention = cẩn thận: Fais attention !') },
  { id: 'v-interdit', fr: 'interdit / interdite', pos: 'adjective', ipa: 'ɛ̃.tɛʁ.di, ɛ̃.tɛʁ.dit', en: 'forbidden, not allowed', vi: 'bị cấm',
    ex: { fr: 'Il est interdit de fumer ici.', en: 'Smoking is not allowed here.', vi: 'Cấm hút thuốc ở đây.' }, note: L('On signs: Interdit aux chiens (no dogs).', 'Trên biển báo: Interdit aux chiens (cấm chó).') },
  { id: 'v-panneau', fr: 'panneau', pos: 'noun', gender: 'm', article: 'le', plural: 'panneaux', ipa: 'pa.no', en: 'sign, notice board', vi: 'biển báo, bảng',
    ex: { fr: 'Lis le panneau !', en: 'Read the sign!', vi: 'Đọc biển báo đi!' }, note: L('Plural: panneaux (-eau → -eaux).', 'Số nhiều: panneaux (-eau → -eaux).') },
  { id: 'v-entreelibre', fr: 'entrée libre', pos: 'expression', ipa: 'ɑ̃.tʁe libʁ', en: 'free admission', vi: 'vào cửa tự do (miễn phí)',
    ex: { fr: 'Concert à 20 h, entrée libre.', en: 'Concert at 8 p.m., free admission.', vi: 'Hòa nhạc lúc 20 giờ, vào cửa miễn phí.' }, note: L('libre = free (no ticket); gratuit = free (no money).', 'libre = tự do (không cần vé); gratuit = miễn phí (không mất tiền).') },
];

const day = {
  ...meta(11, 3, 'a1', L('Come in! Don’t forget! The imperative', 'Mời vào! Đừng quên! Câu mệnh lệnh')),
  prerequisites: ['fr-a1-w11-d02'],
  outcomes: [
    { id: 'o-imperative', ...L('Give instructions and advice with the imperative (tu, nous, vous), positive and negative.', 'Đưa ra chỉ dẫn và lời khuyên bằng câu mệnh lệnh (tu, nous, vous), khẳng định và phủ định.') },
    { id: 'o-read-signs', ...L('Understand signs and a short event flyer.', 'Hiểu biển báo và một tờ thông báo sự kiện ngắn.') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w11d03-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 6, 60: 8 }, outcomes: ['o-imperative'],
      title: L('New words: instructions and signs', 'Từ mới: chỉ dẫn và biển báo'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w11d03-v-match', 'vocabulary', 'imperative', L('Match each word with its meaning.', 'Nối mỗi từ với nghĩa của nó.'),
          [['entrer', L('to come in', 'đi vào')], ['fermer', L('to close', 'đóng')], ['oublier', L('to forget', 'quên')],
           ['appeler', L('to call', 'gọi')], ['interdit', L('forbidden', 'bị cấm')], ['le panneau', L('the sign', 'biển báo')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w11d03-v-e1', 'vocabulary', 'imperative', L('A poster says “Entrée libre”. It means…', 'Áp phích ghi “Entrée libre”. Nghĩa là…'), ['Exit', 'Free admission', 'Entrance closed'], 1, L('entrée libre = you can come in without paying.', 'entrée libre = bạn có thể vào mà không trả tiền.'), { optionsVi: ['Lối ra', 'Vào cửa miễn phí', 'Lối vào đóng'] }),
      ],
    },
    {
      id: 'w11d03-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 10, 60: 13 }, outcomes: ['o-imperative'],
      title: L('Grammar: the imperative', 'Ngữ pháp: câu mệnh lệnh'),
      grammarTopic: { id: 'g-imperative', level: 'a1', title: L('The imperative: tu, nous, vous; positive and negative', 'Câu mệnh lệnh: tu, nous, vous; khẳng định và phủ định') },
      steps: [
        info('w11d03-g-i1', L('Orders, instructions, advice', 'Ra lệnh, chỉ dẫn, khuyên bảo'), [
          { t: 'objective', text: L('By the end of this lesson you can tell someone what to do (or not to do), politely.', 'Cuối bài, bạn có thể bảo ai đó làm (hoặc không làm) gì, một cách lịch sự.') },
          { t: 'p', text: L('Take the present tense of tu, nous or vous and remove the pronoun. For -er verbs (and aller), the tu form also loses its -s.', 'Lấy thì hiện tại của tu, nous hoặc vous và bỏ đại từ. Với động từ -er (và aller), dạng tu còn bỏ chữ -s.') },
          { t: 'table', head: [L('Verb', 'Động từ'), 'tu', 'nous', 'vous'], rows: [
            ['regarder', 'Regarde !', 'Regardons !', 'Regardez !'],
            ['aller', 'Va !', 'Allons !', 'Allez !'],
            ['prendre', 'Prends !', 'Prenons !', 'Prenez !'],
            ['faire', 'Fais !', 'Faisons !', 'Faites !']] },
          { t: 'p', text: L('The nous form means “let’s…”: Allons au cinéma ! = Let’s go to the cinema! Use vous for several people or to be polite, and add s’il vous plaît.', 'Dạng nous có nghĩa “chúng ta hãy…”: Allons au cinéma ! = Chúng ta đi xem phim đi! Dùng vous khi nói với nhiều người hoặc để lịch sự, và thêm s’il vous plaît.') },
          { t: 'p', text: L('Negative: ne… pas around the verb: Ne ferme pas la porte ! N’oubliez pas !', 'Phủ định: ne… pas bao quanh động từ: Ne ferme pas la porte ! N’oubliez pas !') },
          { t: 'tip', text: L('être and avoir have special forms (sois, soyez; aie, ayez); you will meet them later. On signs and in recipes, French often uses the infinitive instead: Ne pas fumer. Mélanger (week 8).', 'être và avoir có dạng riêng (sois, soyez; aie, ayez); bạn sẽ gặp sau. Trên biển báo và công thức nấu ăn, tiếng Pháp hay dùng động từ nguyên mẫu: Ne pas fumer. Mélanger (tuần 8).') },
          { t: 'mistakes', rows: [
            ['Regardes !', 'Regarde !', L('-er verbs: no -s with tu.', 'Động từ -er: không có -s với tu.')],
            ['Tu ferme la porte !', 'Ferme la porte !', L('No pronoun in the imperative.', 'Câu mệnh lệnh không có đại từ.')],
            ['Pas oublie !', 'N’oublie pas !', L('ne… pas around the verb.', 'ne… pas bao quanh động từ.')]] },
        ]),
        mcq('w11d03-g-e1', 'grammar', 'imperative', L('(to a friend) … ! Le bus arrive !', '(nói với bạn) … ! Le bus arrive !'), ['Regardes', 'Regarde', 'Tu regardes'], 1, L('-er verb, tu: Regarde (no -s).', 'Động từ -er, tu: Regarde (không có -s).')),
        text('w11d03-g-e2', 'grammar', 'imperative', L('Imperative (vous): entrer → ___, s’il vous plaît !', 'Mệnh lệnh (vous): entrer → ___, s’il vous plaît !'), ['Entrez'], L('vous entrez → Entrez !', 'vous entrez → Entrez !'), { frame: '___, s’il vous plaît !' }),
        text('w11d03-g-e3', 'grammar', 'imperative', L('“Let’s go to the park!” → ___ au parc !', '“Chúng ta đi công viên đi!” → ___ au parc !'), ['Allons'], L('nous allons → Allons !', 'nous allons → Allons !'), { frame: '___ au parc !' }),
        mcq('w11d03-g-e4', 'grammar', 'imperative', L('(to a friend) … ton parapluie !', '(nói với bạn) … ton parapluie !'), ['Prends', 'Prend', 'Prenez'], 0, L('prendre, tu: Prends (it keeps its -s: not an -er verb).', 'prendre, tu: Prends (giữ -s: không phải động từ -er).')),
        text('w11d03-g-e5', 'grammar', 'imperative', L('Make it negative: Fermez la porte ! → ___ la porte !', 'Chuyển sang phủ định: Fermez la porte ! → ___ la porte !'), ['Ne fermez pas'], L('Ne fermez pas la porte !', 'Ne fermez pas la porte !'), { frame: '___ la porte !' }),
        text('w11d03-g-e6', 'grammar', 'imperative', L('Translate (tu): “Don’t forget your umbrella!”', 'Dịch (tu): “Đừng quên ô của bạn!”'), ['N’oublie pas ton parapluie !'], L('N’oublie pas… (no -s with tu).', 'N’oublie pas… (không có -s với tu).')),
        order('w11d03-g-e7', 'grammar', 'imperative', L('Put the words in order: “Take the second street on the right.” (vous)', 'Sắp xếp các từ: “Hãy đi vào con phố thứ hai bên phải.” (vous)'),
          ['Prenez', 'la', 'deuxième', 'rue', 'à', 'droite'], L('Prenez la deuxième rue à droite.', 'Prenez la deuxième rue à droite.'), ['droite', 'rue', 'Prenez', 'à', 'deuxième', 'la']),
      ],
    },
    {
      id: 'w11d03-read', type: 'reading', skill: 'reading', minutes: { 45: 17, 60: 22 }, outcomes: ['o-read-signs', 'o-imperative'],
      title: L('Reading: signs and a flyer', 'Đọc: biển báo và tờ thông báo'),
      steps: [
        info('w11d03-r-i1', L('Reading strategy: who is speaking to whom?', 'Chiến lược đọc: ai nói với ai?'), [
          { t: 'p', text: L('Signs and flyers speak to everyone, so they use vous (Entrez, Prenez) or the infinitive (Ne pas toucher). Look at the verb first: it tells you what to do.', 'Biển báo và tờ thông báo nói với mọi người, nên dùng vous (Entrez, Prenez) hoặc động từ nguyên mẫu (Ne pas toucher). Hãy nhìn động từ trước: nó cho bạn biết phải làm gì.') },
        ]),
        { id: 'w11d03-r-t1', kind: 'reading', heading: L('Panneaux en ville', 'Panneaux en ville'), words: 35, origin: 'original',
          paras: [
            'Sur une porte : {{POUSSEZ|a-poussez}}. De l’autre côté : {{TIREZ|a-tirez}}.',
            'Dans un musée : Ne pas toucher, s’il vous plaît.',
            'Dans un parc : Interdit aux chiens.',
            'Dans un bus : Merci de ne pas parler au conducteur.'],
          annotations: {
            'a-poussez': { fr: 'poussez (pousser)', en: 'push', vi: 'đẩy', note: null },
            'a-tirez': { fr: 'tirez (tirer)', en: 'pull', vi: 'kéo', note: L('Merci de + infinitive = please… (a polite instruction on signs). le conducteur = the driver.', 'Merci de + nguyên mẫu = xin vui lòng… (lời yêu cầu lịch sự trên biển báo). le conducteur = tài xế.') } } },
        mcq('w11d03-r-q1', 'reading', 'imperative', L('A door says TIREZ. What do you do?', 'Cánh cửa ghi TIREZ. Bạn làm gì?'), ['Push', 'Pull', 'Knock'], 1, L('tirer = to pull; pousser = to push.', 'tirer = kéo; pousser = đẩy.'), { optionsVi: ['Đẩy', 'Kéo', 'Gõ cửa'] }),
        mcq('w11d03-r-q2', 'reading', 'imperative', L('What can’t you do in the museum?', 'Bạn không được làm gì trong bảo tàng?'), ['Touch', 'Take photos', 'Talk'], 0, L('Ne pas toucher.', 'Ne pas toucher.'), { optionsVi: ['Chạm vào', 'Chụp ảnh', 'Nói chuyện'] }),
        mcq('w11d03-r-q3', 'reading', 'imperative', L('Who can’t go into the park?', 'Ai không được vào công viên?'), ['Dogs', 'Children', 'Bikes'], 0, L('Interdit aux chiens.', 'Interdit aux chiens.'), { optionsVi: ['Chó', 'Trẻ em', 'Xe đạp'] }),
        { id: 'w11d03-r-t2', kind: 'reading', heading: L('Concert de piano', 'Concert de piano'), words: 53, origin: 'original',
          paras: [
            'Vendredi 18 décembre, 19 h 30, à la médiathèque du quartier. Entrée libre.',
            'Kenji, étudiant au Conservatoire de Lyon, joue Debussy et Satie.',
            'Arrivez à 19 h 15 : il y a {{peu de places|a-places}} ! Prenez le métro C, station Croix-Rousse.',
            'Pendant le concert, ne prenez pas de photos et {{éteignez|a-eteignez}} votre téléphone, s’il vous plaît.',
            '{{Venez nombreux|a-venez}} !'],
          annotations: {
            'a-places': { fr: 'peu de places', en: 'not many seats', vi: 'ít chỗ ngồi', note: L('peu de = not much / not many.', 'peu de = ít.') },
            'a-eteignez': { fr: 'éteignez (éteindre)', en: 'switch off', vi: 'hãy tắt', note: L('An irregular verb; learn this form for now.', 'Động từ bất quy tắc; bây giờ hãy học dạng này.') },
            'a-venez': { fr: 'Venez nombreux !', en: 'Come in large numbers! (= Everyone welcome!)', vi: 'Hãy đến thật đông!', note: L('venez = come (venir: day 4).', 'venez = hãy đến (venir: ngày 4).') } } },
        mcq('w11d03-r-q4', 'reading', 'time', L('What time does the concert start?', 'Buổi hòa nhạc bắt đầu lúc mấy giờ?'), ['19 h 15', '19 h 30', '18 h'], 1, L('19 h 30. (Arrive at 19 h 15.)', '19 h 30. (Hãy đến lúc 19 h 15.)')),
        mcq('w11d03-r-q5', 'reading', 'shopping', L('How much is a ticket?', 'Vé giá bao nhiêu?'), ['It’s free', '10 €', 'You need to book'], 0, L('Entrée libre.', 'Entrée libre.'), { optionsVi: ['Miễn phí', '10 €', 'Phải đặt trước'] }),
        mcq('w11d03-r-q6', 'reading', 'imperative', L('What must you not do during the concert?', 'Trong buổi hòa nhạc bạn không được làm gì?'), ['Arrive early', 'Take the metro', 'Take photos'], 2, L('ne prenez pas de photos.', 'ne prenez pas de photos.'), { optionsVi: ['Đến sớm', 'Đi tàu điện ngầm', 'Chụp ảnh'] }),
      ],
    },
    {
      id: 'w11d03-produce', type: 'production', skill: 'writing', minutes: { 45: 7, 60: 9 }, outcomes: ['o-imperative'],
      title: L('Writing and speaking: instructions', 'Viết và nói: chỉ dẫn'),
      steps: [
        { id: 'w11d03-w1', kind: 'write', skill: 'writing',
          prompt: L('A friend is going to stay in your home while you are away. Write 3–4 instructions (tu), including one negative.', 'Một người bạn sẽ ở nhà bạn khi bạn đi vắng. Viết 3–4 lời dặn (tu), có một câu phủ định.'),
          model: 'Ferme bien la porte le soir. Donne à manger au chat le matin. Prends des fruits dans la cuisine ! N’oublie pas : le marché est le samedi.',
          hints: [{ re: '(^|[.!?]\\s*)(ferme|donne|prends|fais|va|regarde|écoute|mange|achète|appelle|oublie|n[’\']oublie|ne [a-zéèê]+)\\b', label: L('An imperative.', 'Đã có câu mệnh lệnh.'), miss: L('Start a sentence with a verb: Ferme…, Prends…', 'Bắt đầu câu bằng động từ: Ferme…, Prends…') },
            { re: "\\b(ne|n['’])\\s?[a-zéèêâîôç]+\\s+pas\\b", label: L('A negative.', 'Đã có câu phủ định.'), miss: L('Add a negative: N’oublie pas…, Ne ferme pas…', 'Thêm câu phủ định: N’oublie pas…, Ne ferme pas…') }],
          checklist: [L('-er verbs: no -s with tu (Ferme, Donne).', 'Động từ -er: không có -s với tu (Ferme, Donne).'), L('Other verbs keep it: Prends, Fais.', 'Động từ khác giữ -s: Prends, Fais.')] },
        { id: 'w11d03-s1', kind: 'speak', skill: 'speaking', optional45: true,
          prompt: L('Your friend is leaving and it is going to rain. Give two pieces of advice (tu).', 'Bạn của bạn sắp ra ngoài và trời sắp mưa. Đưa ra hai lời khuyên (tu).'),
          question: 'Bon, j’y vais !', reference: 'Prends ton parapluie ! Et n’oublie pas ton téléphone !' },
      ],
    },
    {
      id: 'w11d03-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 5, 60: 8 }, outcomes: ['o-imperative'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        match('w11d03-c1', 'grammar', 'imperative', L('Match each verb with its tu imperative.', 'Nối mỗi động từ với dạng mệnh lệnh tu.'),
          [['regarder', L('Regarde !', 'Regarde !')], ['aller', L('Va !', 'Va !')], ['prendre', L('Prends !', 'Prends !')], ['faire', L('Fais !', 'Fais !')]],
          L('-er verbs and aller lose the -s; prendre and faire keep it.', 'Động từ -er và aller bỏ -s; prendre và faire giữ -s.')),
        mcq('w11d03-c2', 'grammar', 'imperative', L('“Let’s eat!” =', '“Chúng ta ăn thôi!” ='), ['Mangeons !', 'Mange !', 'Mangez !'], 0, L('nous form = let’s: Mangeons ! (with -e- to keep the [ʒ] sound).', 'dạng nous = chúng ta hãy: Mangeons ! (có -e- để giữ âm [ʒ]).')),
        mcq('w11d03-c3', 'grammar', 'weather', L('Review from day 2: Il va … demain.', 'Ôn ngày 2: Il va … demain.'), ['pleut', 'pleuvoir', 'pleuve'], 1, L('aller + infinitive: pleuvoir.', 'aller + nguyên mẫu: pleuvoir.')),
      ],
    },
  ],
};

day.provenance.created = '2026-11-30';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-11-30', by: 'Claude (AI acting as French teacher) + automated QA', notes: "Answers rebalanced (64% → 45%). Reading word counts corrected. The entrer note was confusing (“no into”); rewritten as entrer dans. Checked: imperative formation, the dropped -s for -er verbs and aller (Va !), Prends / Fais keep -s, nous = let’s, negative imperative, infinitive on signs; POUSSEZ / TIREZ." };

require('./_culture')(day);
module.exports = day;
