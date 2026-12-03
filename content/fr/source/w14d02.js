// Week 14 · Day 2 — Hearing être and avoir in the past; liaison; travel stories (plane, visit). AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-avion', fr: 'avion', pos: 'noun', gender: 'm', article: 'l’', plural: 'avions', ipa: 'a.vjɔ̃', en: 'plane, aeroplane', vi: 'máy bay',
    ex: { fr: 'Je suis rentrée en avion.', en: 'I came back by plane.', vi: 'Tôi đã về bằng máy bay.' }, note: L('en avion = by plane (like en train, en bus).', 'en avion = bằng máy bay (giống en train, en bus).') },
  { id: 'v-aeroport', fr: 'aéroport', pos: 'noun', gender: 'm', article: 'l’', plural: 'aéroports', ipa: 'a.e.ʁɔ.pɔʁ', en: 'airport', vi: 'sân bay',
    ex: { fr: 'L’aéroport de Lyon s’appelle Saint-Exupéry.', en: 'Lyon’s airport is called Saint-Exupéry.', vi: 'Sân bay Lyon tên là Saint-Exupéry.' }, note: L('aé: two separate vowels [a.e].', 'aé: hai nguyên âm riêng biệt [a.e].') },
  { id: 'v-vol', fr: 'vol', pos: 'noun', gender: 'm', article: 'le', plural: 'vols', ipa: 'vɔl', en: 'flight', vi: 'chuyến bay',
    ex: { fr: 'Le vol pour Madrid est complet.', en: 'The flight to Madrid is full.', vi: 'Chuyến bay đi Madrid đã hết chỗ.' }, note: L('Also means “theft” (week 13): the context tells you which.', 'Cũng có nghĩa là “vụ trộm” (tuần 13): ngữ cảnh cho bạn biết nghĩa nào.') },
  { id: 'v-valise', fr: 'valise', pos: 'noun', gender: 'f', article: 'la', plural: 'valises', ipa: 'va.liz', en: 'suitcase', vi: 'va li',
    ex: { fr: 'Ma valise est trop lourde.', en: 'My suitcase is too heavy.', vi: 'Va li của tôi nặng quá.' }, note: L('lourd / lourde = heavy.', 'lourd / lourde = nặng.') },
  { id: 'v-ascenseur', fr: 'ascenseur', pos: 'noun', gender: 'm', article: 'l’', plural: 'ascenseurs', ipa: 'a.sɑ̃.sœʁ', en: 'lift, elevator', vi: 'thang máy',
    ex: { fr: 'L’ascenseur est en panne : prenez l’escalier.', en: 'The lift is out of order: take the stairs.', vi: 'Thang máy bị hỏng: hãy đi cầu thang bộ.' }, note: L('en panne = out of order, broken down.', 'en panne = bị hỏng.') },
  { id: 'v-enavance', fr: 'en avance', pos: 'expression', ipa: 'ɑ̃.n‿a.vɑ̃s', en: 'early (before the planned time)', vi: 'sớm (trước giờ hẹn)',
    ex: { fr: 'Le train est arrivé en avance.', en: 'The train arrived early.', vi: 'Tàu đã đến sớm.' }, note: L('The opposite of en retard (week 11). tôt (week 11) = early in the day.', 'Ngược với en retard (tuần 11). tôt (tuần 11) = sớm (trong ngày).') },
  { id: 'v-decoller', fr: 'décoller', pos: 'verb', ipa: 'de.kɔ.le', en: 'to take off (a plane)', vi: 'cất cánh',
    ex: { fr: 'L’avion a décollé à 18 h.', en: 'The plane took off at 18:00.', vi: 'Máy bay đã cất cánh lúc 18 giờ.' }, note: L('With avoir: l’avion a décollé.', 'Dùng avoir: l’avion a décollé.') },
  { id: 'v-atterrir', fr: 'atterrir', pos: 'verb', ipa: 'a.te.ʁiʁ', en: 'to land (a plane)', vi: 'hạ cánh',
    ex: { fr: 'L’avion a atterri à Lyon à 20 h 10.', en: 'The plane landed in Lyon at 20:10.', vi: 'Máy bay đã hạ cánh ở Lyon lúc 20 giờ 10.' }, note: L('Like finir; with avoir: l’avion a atterri.', 'Giống finir; dùng avoir: l’avion a atterri.') },
];

const day = {
  ...meta(14, 2, 'a2', L('Did they go? Hearing être and avoir', 'Họ đã đi chưa? Nghe être và avoir')),
  prerequisites: ['fr-a2-w14-d01'],
  outcomes: [
    { id: 'o-hear-aux', ...L('Hear which auxiliary is used (il a / il est, ils ont / ils sont) and the liaisons of the passé composé.', 'Nghe ra trợ động từ được dùng (il a / il est, ils ont / ils sont) và các âm nối của passé composé.') },
    { id: 'o-travel-story', ...L('Understand a spoken travel story: departure, delay, arrival, return.', 'Hiểu một câu chuyện kể về chuyến đi: khởi hành, chậm trễ, đến nơi, trở về.') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w14d02-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 5, 60: 7 }, outcomes: ['o-travel-story'],
      title: L('New words: at the airport', 'Từ mới: ở sân bay'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w14d02-v-match', 'vocabulary', 'travel', L('Match each word with its meaning.', 'Nối mỗi từ với nghĩa của nó.'),
          [['l’avion', L('the plane', 'máy bay')], ['le vol', L('the flight', 'chuyến bay')], ['la valise', L('the suitcase', 'va li')],
           ['décoller', L('to take off', 'cất cánh')], ['atterrir', L('to land', 'hạ cánh')], ['en avance', L('early', 'sớm')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w14d02-v-e1', 'vocabulary', 'travel', L('The lift doesn’t work. You take…', 'Thang máy không hoạt động. Bạn đi…'), ['l’escalier', 'l’ascenseur', 'l’avion'], 0, L('l’escalier = the stairs.', 'l’escalier = cầu thang.')),
      ],
    },
    {
      id: 'w14d02-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 7, 60: 9 }, outcomes: ['o-hear-aux'],
      title: L('Grammar by ear: a or est? ont or sont?', 'Ngữ pháp qua tai nghe: a hay est? ont hay sont?'),
      grammarTopic: { id: 'g-pc-aux-hearing', level: 'a2', title: L('Hearing the auxiliary: il a / il est, ils ont / ils sont; liaison', 'Nghe trợ động từ: il a / il est, ils ont / ils sont; âm nối') },
      steps: [
        info('w14d02-g-i1', L('One small sound tells you the auxiliary', 'Một âm nhỏ cho biết trợ động từ'), [
          { t: 'objective', text: L('By the end of this lesson you can hear whether someone used avoir or être, and follow a story about a journey.', 'Cuối bài, bạn có thể nghe ra người nói dùng avoir hay être, và theo dõi câu chuyện về một chuyến đi.') },
          { t: 'table', head: [L('avoir', 'avoir'), L('être', 'être'), L('Listen for', 'Hãy nghe')], rows: [
            ['il a mangé [i.l‿a]', 'il est parti [i.lɛ]', L('[a] or [ɛ]', '[a] hay [ɛ]')],
            ['ils ont mangé [il.z‿ɔ̃]', 'ils sont partis [il sɔ̃]', L('[z] or [s]', '[z] hay [s]')],
            ['j’ai mangé [ʒe]', 'je suis parti [ʒə sɥi]', L('[ʒe] or [ʒə sɥi]', '[ʒe] hay [ʒə sɥi]')]] },
          { t: 'p', text: L('Liaisons: est, sont and suis usually link to a participle that starts with a vowel: elle est arrivée [ɛ.t‿a.ʁi.ve], ils sont allés [sɔ̃.t‿a.le], je suis allé [sɥi.z‿a.le].', 'Âm nối: est, sont và suis thường nối với phân từ bắt đầu bằng nguyên âm: elle est arrivée [ɛ.t‿a.ʁi.ve], ils sont allés [sɔ̃.t‿a.le], je suis allé [sɥi.z‿a.le].') },
          { t: 'tip', text: L('Planes: l’avion est parti (être, it left) but l’avion a décollé, a atterri (avoir, it took off, it landed).', 'Máy bay: l’avion est parti (être, nó đã đi) nhưng l’avion a décollé, a atterri (avoir, nó đã cất cánh, hạ cánh).') },
        ]),
        mcq('w14d02-g-e1', 'grammar', 'passe-compose-etre', L('L’avion … atterri à 20 h 10.', 'L’avion … atterri à 20 h 10.'), ['est', 'a', 'sont'], 1, L('atterrir uses avoir.', 'atterrir dùng avoir.')),
        mcq('w14d02-g-e2', 'grammar', 'passe-compose-etre', L('Mes sœurs … arrivées vendredi.', 'Mes sœurs … arrivées vendredi.'), ['ont', 'sont', 'est'], 1, L('arriver uses être: elles sont arrivées.', 'arriver dùng être: elles sont arrivées.')),
        text('w14d02-g-e3', 'grammar', 'passe-compose-etre', L('Complete with arriver: Le train ___ en avance.', 'Hoàn thành với arriver: Le train ___ en avance.'), ['est arrivé'], L('le train (m) est arrivé.', 'le train (đ) est arrivé.'), { frame: 'Le train ___ en avance.' }),
        mcq('w14d02-g-e4', 'grammar', 'passe-compose-etre', L('Which sentence is correct?', 'Câu nào đúng?'), ['Ils ont partis à 8 h.', 'Ils sont partis à 8 h.', 'Ils sont parti à 8 h.'], 1, L('partir: être + agreement (-s).', 'partir: être + hòa hợp (-s).')),
      ],
    },
    {
      id: 'w14d02-listen', type: 'listening', skill: 'listening', minutes: { 45: 15, 60: 20 }, outcomes: ['o-travel-story', 'o-hear-aux'],
      title: L('Listening: two journeys', 'Nghe: hai chuyến đi'),
      steps: [
        { id: 'w14d02-l-d1', kind: 'dialogue', heading: L('Le retour de Sofia', 'Le retour de Sofia'), context: L('In the flat-share kitchen, Mei asks Sofia about her journey back from Madrid on Friday 8 January.', 'Trong bếp căn hộ chung, Mei hỏi Sofia về chuyến trở về từ Madrid hôm thứ sáu ngày 8 tháng một.'), lines: [
          { sp: 'Mei', fr: 'Alors, ton voyage ? Tu es rentrée tard, vendredi !', en: 'So, how was your journey? You got home late on Friday!', vi: 'Thế chuyến đi của cậu thế nào? Thứ sáu cậu về muộn quá!' },
          { sp: 'Sofia', fr: 'Oui ! Je suis partie de chez Carmen à 15 h et je suis arrivée à l’aéroport à 16 h. Mais l’avion a décollé avec une heure de retard !', en: 'Yes! I left Carmen’s at 3 p.m. and arrived at the airport at 4 p.m. But the plane took off an hour late!', vi: 'Ừ! Mình rời nhà chị Carmen lúc 15 giờ và đến sân bay lúc 16 giờ. Nhưng máy bay cất cánh trễ một tiếng!' },
          { sp: 'Mei', fr: 'Oh non ! Et tu es arrivée à Lyon à quelle heure ?', en: 'Oh no! And what time did you get to Lyon?', vi: 'Ôi không! Thế cậu đến Lyon lúc mấy giờ?' },
          { sp: 'Sofia', fr: 'L’avion a atterri à 21 h. Ensuite, j’ai pris le Rhônexpress jusqu’à la Part-Dieu, et après, le métro. Je suis rentrée à minuit, avec ma valise et le turrón !', en: 'The plane landed at 9 p.m. Then I took the Rhônexpress to Part-Dieu, and after that the metro. I got home at midnight, with my suitcase and the turrón!', vi: 'Máy bay hạ cánh lúc 21 giờ. Sau đó mình đi Rhônexpress đến Part-Dieu, rồi đi tàu điện ngầm. Mình về đến nhà lúc nửa đêm, cùng với va li và kẹo turrón!' }],
          glossary: [['le Rhônexpress', L('the tram between Lyon airport and Part-Dieu station', 'tàu điện nối sân bay Lyon với ga Part-Dieu')], ['jusqu’à', L('as far as, to', 'đến tận')]] },
        mcq('w14d02-l-q1', 'listening', 'passe-compose-etre', L('What time did Sofia get to the airport in Madrid?', 'Sofia đến sân bay ở Madrid lúc mấy giờ?'), ['3 p.m.', '4 p.m.', '9 p.m.'], 1, L('je suis arrivée à l’aéroport à 16 h.', 'je suis arrivée à l’aéroport à 16 h.'), { optionsVi: ['15 giờ', '16 giờ', '21 giờ'] }),
        mcq('w14d02-l-q2', 'listening', 'travel', L('What was the problem?', 'Đã có vấn đề gì?'), ['The flight was cancelled', 'She lost her suitcase', 'The plane took off an hour late'], 2, L('l’avion a décollé avec une heure de retard.', 'l’avion a décollé avec une heure de retard.'), { optionsVi: ['Chuyến bay bị huỷ', 'Cô ấy mất va li', 'Máy bay cất cánh trễ một tiếng'] }),
        mcq('w14d02-l-q3', 'listening', 'travel', L('How did she get from the airport to Part-Dieu?', 'Cô ấy đi từ sân bay đến Part-Dieu bằng gì?'), ['By the Rhônexpress tram', 'By taxi', 'By bus'], 0, L('j’ai pris le Rhônexpress jusqu’à la Part-Dieu.', 'j’ai pris le Rhônexpress jusqu’à la Part-Dieu.'), { optionsVi: ['Bằng tàu điện Rhônexpress', 'Bằng taxi', 'Bằng xe buýt'] }),
        mcq('w14d02-l-q4', 'listening', 'time', L('When did she get home?', 'Cô ấy về đến nhà lúc nào?'), ['At 9 p.m.', 'At midnight', 'At 11 p.m.'], 1, L('Je suis rentrée à minuit.', 'Je suis rentrée à minuit.'), { optionsVi: ['Lúc 21 giờ', 'Lúc nửa đêm', 'Lúc 23 giờ'] }),
        { id: 'w14d02-l-d2', kind: 'dialogue', heading: L('Les jumelles à Lyon', 'Les jumelles à Lyon'), context: L('Monday at the café. Karim tells Hugo about his twin sisters’ visit.', 'Thứ hai ở quán cà phê. Karim kể với Hugo về chuyến thăm của hai em gái sinh đôi.'), lines: [
          { sp: 'Hugo', fr: 'Tes sœurs sont venues de Marseille, non ?', en: 'Your sisters came from Marseille, didn’t they?', vi: 'Hai em gái cậu từ Marseille lên chơi phải không?' },
          { sp: 'Karim', fr: 'Oui, Nadia et Samia sont arrivées vendredi soir. Samedi, nous sommes montés à Fourvière en funiculaire, et nous sommes descendus à pied dans le Vieux-Lyon.', en: 'Yes, Nadia and Samia arrived on Friday evening. On Saturday we went up to Fourvière by funicular, and we walked down into Vieux-Lyon.', vi: 'Ừ, Nadia và Samia đến tối thứ sáu. Thứ bảy, bọn tớ lên đồi Fourvière bằng tàu kéo, rồi đi bộ xuống khu Vieux-Lyon.' },
          { sp: 'Hugo', fr: 'Et elles sont reparties quand ?', en: 'And when did they leave again?', vi: 'Thế bao giờ hai em ấy về?' },
          { sp: 'Karim', fr: 'Dimanche, à 17 h. Mais Samia a oublié son téléphone chez moi ! Elle est revenue en courant… et elle a presque raté son train !', en: 'On Sunday at 5 p.m. But Samia forgot her phone at my place! She came back running… and she almost missed her train!', vi: 'Chủ nhật, lúc 17 giờ. Nhưng Samia để quên điện thoại ở nhà tớ! Em ấy chạy quay lại… và suýt nữa lỡ tàu!' }],
          glossary: [['les jumelles', L('the twin sisters', 'chị em sinh đôi')], ['le funiculaire', L('the funicular railway', 'tàu kéo leo dốc')], ['repartir (elles sont reparties)', L('to leave again (they left again)', 'lại đi (họ lại đi)')], ['en courant', L('running', 'chạy')], ['presque', L('almost', 'suýt, gần như')]] },
        mcq('w14d02-l-q5', 'listening', 'passe-compose-etre', L('How did they go up to Fourvière?', 'Họ lên Fourvière bằng gì?'), ['On foot', 'By funicular', 'By bus'], 1, L('nous sommes montés à Fourvière en funiculaire.', 'nous sommes montés à Fourvière en funiculaire.'), { optionsVi: ['Đi bộ', 'Bằng tàu kéo', 'Bằng xe buýt'] }),
        mcq('w14d02-l-q6', 'listening', 'passe-compose-etre', L('Why did Samia come back?', 'Tại sao Samia quay lại?'), ['She forgot her phone', 'She missed her train', 'She wanted to see Hugo'], 0, L('Samia a oublié son téléphone chez moi !', 'Samia a oublié son téléphone chez moi !'), { optionsVi: ['Cô ấy quên điện thoại', 'Cô ấy lỡ tàu', 'Cô ấy muốn gặp Hugo'] }),
        dictation('w14d02-l-dict1', 'Elles sont arrivées vendredi soir.', L('elles sont + arrivées (feminine plural: -ées).', 'elles sont + arrivées (giống cái số nhiều: -ées).')),
      ],
    },
    {
      id: 'w14d02-pron', type: 'pronunciation', skill: 'pronunciation', minutes: { 45: 8, 60: 10 }, outcomes: ['o-hear-aux'],
      title: L('Pronunciation: liaisons in the past', 'Phát âm: âm nối ở thì quá khứ'),
      steps: [
        info('w14d02-p-i1', L('Link the auxiliary to the participle', 'Nối trợ động từ với phân từ'), [
          { t: 'p', text: L('Before a vowel, the silent final consonant of suis, est and sont is usually pronounced and joins the next word: [z] after suis, [t] after est and sont. These liaisons are optional, but very common, especially after est.', 'Trước nguyên âm, phụ âm cuối câm của suis, est và sont thường được đọc và nối với từ tiếp theo: [z] sau suis, [t] sau est và sont. Các âm nối này không bắt buộc nhưng rất phổ biến, nhất là sau est.') },
          { t: 'say', items: [['je suis allé', 'ʒə sɥi.z‿a.le'], ['elle est arrivée', 'ɛ.lɛ.t‿a.ʁi.ve'], ['ils sont entrés', 'il sɔ̃.t‿ɑ̃.tʁe'], ['il est parti', 'i.lɛ paʁ.ti']] },
        ]),
        mcq('w14d02-p-q1', 'pronunciation', 'passe-compose-etre', L('Listen. Which do you hear?', 'Nghe. Bạn nghe thấy câu nào?'), ['ils ont mangé', 'ils sont allés'], 1, L('[sɔ̃.t‿a.le]: [s] at the start, [t] before allés → être.', '[sɔ̃.t‿a.le]: [s] ở đầu, [t] trước allés → être.'), { audio: 'Ils sont allés au musée.' }),
        mcq('w14d02-p-q2', 'pronunciation', 'passe-compose-etre', L('Listen. Which do you hear?', 'Nghe. Bạn nghe thấy câu nào?'), ['il a dansé', 'il est descendu'], 0, L('[i.l‿a]: il a → avoir.', '[i.l‿a]: il a → avoir.'), { audio: 'Il a dansé.' }),
        mcq('w14d02-p-q3', 'pronunciation', 'passe-compose-etre', L('Listen. Is the liaison [t] pronounced?', 'Nghe. Âm nối [t] có được đọc không?'), ['yes', 'no'], 0, L('elle est [t] arrivée.', 'elle est [t] arrivée.'), { audio: 'Elle est arrivée.', optionsVi: ['có', 'không'] }),
        { id: 'w14d02-p-rep', kind: 'repeat', heading: L('Listen and repeat', 'Nghe và nhắc lại'), items: [
          { fr: 'Je suis allée à l’aéroport.', ipa: 'ʒə sɥi.z‿a.le a l‿a.e.ʁɔ.pɔʁ' }, { fr: 'L’avion est arrivé en avance.', ipa: 'la.vjɔ̃ ɛ.t‿a.ʁi.ve ɑ̃.n‿a.vɑ̃s' },
          { fr: 'Ils sont montés à Fourvière.', ipa: 'il sɔ̃ mɔ̃.te a fuʁ.vjɛʁ' }, { fr: 'Elle est rentrée à minuit.', ipa: 'ɛ.lɛ ʁɑ̃.tʁe a mi.nɥi' }] },
      ],
    },
    {
      id: 'w14d02-produce', type: 'production', skill: 'speaking', minutes: { 45: 5, 60: 7 }, outcomes: ['o-travel-story'],
      title: L('Speaking and writing: a journey', 'Nói và viết: một chuyến đi'),
      steps: [
        { id: 'w14d02-s1', kind: 'speak', skill: 'speaking',
          prompt: L('A friend asks about your last journey. Say when you left, when you arrived, and one problem.', 'Một người bạn hỏi về chuyến đi gần nhất của bạn. Nói khi nào bạn đi, khi nào bạn đến, và một sự cố.'),
          question: 'Alors, ton voyage ? C’était comment ?', reference: 'Pas mal ! Je suis partie à 8 h, mais le train est arrivé avec trente minutes de retard. Je suis arrivée à midi.' },
        { id: 'w14d02-w1', kind: 'write', skill: 'writing', optional45: true,
          prompt: L('Text a friend: you have arrived (where, when, how was the journey).', 'Nhắn tin cho một người bạn: bạn đã đến nơi (ở đâu, khi nào, chuyến đi thế nào).'),
          model: 'Coucou ! Je suis bien arrivée à Madrid à 20 h. L’avion est parti à l’heure. Bises !',
          hints: [{ re: '(?<![a-zà-ÿœ])(suis|est|sommes|sont) (bien )?(arrivé|arrivée|arrivés|arrivées)(?![a-zà-ÿœ])', label: L('être + arrivé(e).', 'Đã có être + arrivé(e).'), miss: L('Say that you have arrived: je suis bien arrivé(e).', 'Nói rằng bạn đã đến: je suis bien arrivé(e).') }],
          checklist: [L('Je suis bien arrivé(e) = I got here safely (a very common message).', 'Je suis bien arrivé(e) = Tôi đã đến nơi an toàn (tin nhắn rất phổ biến).'), L('Agreement with your own gender.', 'Hòa hợp theo giới tính của bạn.')] },
      ],
    },
    {
      id: 'w14d02-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 5, 60: 7 }, outcomes: ['o-hear-aux'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        mcq('w14d02-c1', 'listening', 'passe-compose-etre', L('Listen. avoir or être?', 'Nghe. avoir hay être?'), ['avoir', 'être'], 0, L('[il.z‿ɔ̃]: ils ont → avoir.', '[il.z‿ɔ̃]: ils ont → avoir.'), { audio: 'Ils ont pris le métro.' }),
        text('w14d02-c2', 'grammar', 'passe-compose-etre', L('Translate: “The plane landed at nine o’clock.”', 'Dịch: “Máy bay đã hạ cánh lúc chín giờ.”'), ['L’avion a atterri à neuf heures.', 'L’avion a atterri à 9 heures.', 'L’avion a atterri à 9 h.'], L('atterrir → avoir + atterri.', 'atterrir → avoir + atterri.')),
        order('w14d02-c3', 'grammar', 'passe-compose-etre', L('Put the words in order: “They went up by funicular.”', 'Sắp xếp các từ: “Họ đã lên bằng tàu kéo.”'),
          ['Ils', 'sont', 'montés', 'en', 'funiculaire'], L('Ils sont montés en funiculaire.', 'Ils sont montés en funiculaire.'), ['funiculaire', 'montés', 'Ils', 'en', 'sont']),
      ],
    },
  ],
};

day.provenance.created = '2026-11-30';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-11-30', by: 'Claude (AI acting as French teacher) + automated QA', notes: "A speaking question used a reflexive in the past (Ça s’est bien passé ?, week 17); replaced. Checked: il a [a] / il est [ɛ], ils ont [z] / ils sont [s], liaisons after suis / est / sont, décoller and atterrir with avoir but partir with être, the Rhônexpress between Lyon airport and Part-Dieu, the Fourvière funicular." };

require('./_culture')(day);
module.exports = day;
