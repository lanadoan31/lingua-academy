// Week 45 · Day 1 — New grammar and vocabulary: formal written French — nominalisation (verb → noun: décider → la décision, ouvrir → l'ouverture, arriver → l'arrivée, changer → le changement; adjective → noun: simple → la simplicité) for titles, notes and minutes; the compte rendu. Culture: the office « pot de départ », Napoleon's Code civil (1804) and Stendhal reading it to find his style, Courteline's « ronds-de-cuir » (1893). AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-compte-rendu', fr: 'compte rendu', pos: 'noun', gender: 'm', article: 'le', plural: 'comptes rendus', ipa: 'kɔ̃t ʁɑ̃.dy', en: 'report, minutes (of a meeting)', vi: 'biên bản, bản tường thuật',
    ex: { fr: 'Linh rédige le compte rendu de la réunion.', en: 'Linh is writing the minutes of the meeting.', vi: 'Linh soạn biên bản cuộc họp.' }, note: L('rédiger = to write (a formal text).', 'rédiger = soạn (một văn bản trang trọng).') },
  { id: 'v-rediger', fr: 'rédiger', pos: 'verb', ipa: 'ʁe.di.ʒe', en: 'to write, to draft (a formal text)', vi: 'soạn thảo',
    ex: { fr: 'Pourriez-vous rédiger une note pour l’équipe ?', en: 'Could you draft a note for the team?', vi: 'Em có thể soạn một ghi chú cho cả nhóm không?' }, note: L('nous rédigeons: e after g before o.', 'nous rédigeons: thêm e sau g trước o.') },
  { id: 'v-administratif', fr: 'administratif / administrative', pos: 'adjective', ipa: 'ad.mi.nis.tʁa.tif', en: 'administrative', vi: 'hành chính',
    ex: { fr: 'Le français administratif utilise beaucoup de noms.', en: 'Administrative French uses a lot of nouns.', vi: 'Tiếng Pháp hành chính dùng rất nhiều danh từ.' }, note: null },
  { id: 'v-pot-de-depart', fr: 'pot de départ', pos: 'noun', gender: 'm', article: 'le', plural: 'pots de départ', ipa: 'po də de.paʁ', en: 'leaving drinks (a small office party for a colleague who leaves)', vi: 'tiệc chia tay (ở công sở)',
    ex: { fr: 'Le pot de départ de Camille aura lieu mardi à 17 h.', en: 'Camille’s leaving drinks will be on Tuesday at 5 p.m.', vi: 'Tiệc chia tay Camille sẽ diễn ra thứ ba lúc 17 giờ.' }, note: L('un pot = a drink, a small party (familiar).', 'un pot = một ly, một bữa tiệc nhỏ (thân mật).') },
  { id: 'v-nominalisation', fr: 'nominalisation', pos: 'noun', gender: 'f', article: 'la', plural: 'nominalisations', ipa: 'nɔ.mi.na.li.za.sjɔ̃', en: 'nominalisation (turning a verb or adjective into a noun)', vi: 'danh từ hóa',
    ex: { fr: '« La fermeture » est la nominalisation de « fermer ».', en: '“La fermeture” is the nominalisation of “fermer”.', vi: '« La fermeture » là dạng danh từ hóa của « fermer ».' }, note: null },
  { id: 'v-reouverture', fr: 'réouverture', pos: 'noun', gender: 'f', article: 'la', plural: 'réouvertures', ipa: 'ʁe.u.vɛʁ.tyʁ', en: 'reopening', vi: 'sự mở cửa lại',
    ex: { fr: 'Réouverture de la boulangerie le 23 août.', en: 'The bakery reopens on 23 August.', vi: 'Tiệm bánh mở cửa lại ngày 23 tháng tám.' }, note: L('From rouvrir (week 42); the noun keeps ré-.', 'Từ rouvrir (tuần 42); danh từ giữ tiền tố ré-.') },
  { id: 'v-rond-de-cuir', fr: 'rond-de-cuir', pos: 'noun', gender: 'm', article: 'le', plural: 'ronds-de-cuir', ipa: 'ʁɔ̃ də kɥiʁ', en: 'pen-pusher (a mocking word for an office clerk)', vi: 'công chức bàn giấy (cách gọi chế giễu)',
    ex: { fr: 'Courteline s’est moqué des ronds-de-cuir.', en: 'Courteline made fun of pen-pushers.', vi: 'Courteline đã chế giễu những công chức bàn giấy.' }, note: L('Literally the round leather cushion on clerks’ chairs.', 'Nghĩa đen là tấm đệm da tròn trên ghế của nhân viên văn phòng.') },
];

const day = {
  ...meta(45, 1, 'b2', L('« Réouverture le 23 août » — formal French and nominalisation', '« Réouverture le 23 août » — tiếng Pháp trang trọng và danh từ hóa')),
  prerequisites: ['fr-b2-w44-d06'],
  outcomes: [
    { id: 'o-nominal', ...L('Turn verbs and adjectives into nouns (-tion, -ment, -ure, -age, -ée, -ité…) and use them in titles, notes and minutes.', 'Biến động từ và tính từ thành danh từ (-tion, -ment, -ure, -age, -ée, -ité…) và dùng chúng trong tiêu đề, ghi chú và biên bản.') },
    { id: 'o-formal-note', ...L('Recognise and write the style of a short formal note: nouns, no tu, no familiar words.', 'Nhận ra và viết văn phong của một ghi chú trang trọng ngắn: danh từ, không « tu », không từ thân mật.') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w45d01-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 6, 60: 8 }, outcomes: ['o-formal-note'],
      title: L('New words: the office', 'Từ mới: văn phòng'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w45d01-v-match', 'vocabulary', 'work', L('Match each word with its meaning.', 'Nối mỗi từ với nghĩa của nó.'),
          [['le compte rendu', L('minutes', 'biên bản')], ['rédiger', L('to draft', 'soạn thảo')], ['la réunion', L('meeting', 'cuộc họp')], ['le pot de départ', L('leaving drinks', 'tiệc chia tay')],
           ['la réouverture', L('reopening', 'sự mở cửa lại')], ['le rond-de-cuir', L('pen-pusher', 'công chức bàn giấy')], ['administratif', L('administrative', 'hành chính')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w45d01-v-e1', 'vocabulary', 'work', L('In a French office, « un pot de départ » is…', 'Ở công sở Pháp, « un pot de départ » là…'), ['a plant for the desk', 'a coffee machine', 'a small party for a colleague who leaves'], 2, L('Drinks and snacks, often offered by the person who leaves.', 'Đồ uống và đồ ăn nhẹ, thường do người ra đi mời.'), { optionsVi: ['một chậu cây để bàn', 'một máy pha cà phê', 'một bữa tiệc nhỏ chia tay đồng nghiệp'] }),
      ],
    },
    {
      id: 'w45d01-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 14, 60: 18 }, outcomes: ['o-nominal', 'o-formal-note'],
      title: L('Grammar: when verbs become nouns', 'Ngữ pháp: khi động từ thành danh từ'),
      grammarTopic: { id: 'g-nominalisation', level: 'b2', title: L('Nominalisation: verb → noun (-tion, -ment, -ure, -age, -ée, zero ending), adjective → noun (-ité, -eur, -ise); the style of formal notes', 'Danh từ hóa: động từ → danh từ (-tion, -ment, -ure, -age, -ée, không đuôi), tính từ → danh từ (-ité, -eur, -ise); văn phong ghi chú trang trọng') },
      steps: [
        info('w45d01-g-i1', L('Formal French loves nouns', 'Tiếng Pháp trang trọng rất thích danh từ'), [
          { t: 'objective', text: L('A friend writes « La boulangerie ferme du 2 au 22 août et rouvre le 23. » A sign or an official note says « Fermeture du 2 au 22 août. Réouverture le 23 août. » Formal and written French often replaces a verb with a noun: it is shorter, more neutral, and it fits titles, notes and minutes.', 'Một người bạn viết « La boulangerie ferme du 2 au 22 août et rouvre le 23. » Biển báo hay ghi chú chính thức viết « Fermeture du 2 au 22 août. Réouverture le 23 août. » Tiếng Pháp trang trọng và văn viết thường thay động từ bằng danh từ: ngắn hơn, trung tính hơn, hợp với tiêu đề, ghi chú và biên bản.') },
          { t: 'table', head: [L('Ending', 'Đuôi'), L('Examples', 'Ví dụ'), L('Gender', 'Giống')], rows: [
            ['-tion / -sion', 'décider → la décision · réparer → la réparation · organiser → l’organisation', L('feminine', 'giống cái')],
            ['-ment', 'changer → le changement · commencer → le commencement', L('masculine', 'giống đực')],
            ['-ure', 'fermer → la fermeture · ouvrir → l’ouverture · signer → la signature', L('feminine', 'giống cái')],
            ['-age', 'nettoyer → le nettoyage · laver → le lavage', L('masculine', 'giống đực')],
            ['-ée', 'arriver → l’arrivée · entrer → l’entrée', L('feminine', 'giống cái')],
            [L('no ending', 'không đuôi'), 'partir → le départ · visiter → la visite · finir → la fin', L('learn each one', 'học từng từ')],
            [L('adjective → -ité / -eur / -ise', 'tính từ → -ité / -eur / -ise'), 'simple → la simplicité · long → la longueur · franc → la franchise (week 41)', L('feminine', 'giống cái')]] },
          { t: 'p', text: L('The verb’s object becomes de + noun: « on répare l’imprimante » → « la réparation de l’imprimante ». The subject also becomes de + noun, or a possessive: « Camille part le 31 » → « le départ de Camille / son départ, le 31 »; « Linh arrive » → « l’arrivée de Linh ».', 'Tân ngữ của động từ thành de + danh từ: « on répare l’imprimante » → « la réparation de l’imprimante ». Chủ ngữ cũng thành de + danh từ hoặc tính từ sở hữu: « Camille part le 31 » → « le départ de Camille / son départ, le 31 »; « Linh arrive » → « l’arrivée de Linh ».') },
          { t: 'p', text: L('Culture inside the grammar: French administrative style has a long history. Napoleon’s Code civil (1804) is famous for its clear, dry sentences — Stendhal wrote to Balzac that, while writing La Chartreuse de Parme, he read a few pages of it every morning « pour prendre le ton ». And in 1893, Georges Courteline laughed at office clerks in Messieurs les ronds-de-cuir.', 'Văn hóa trong ngữ pháp: văn phong hành chính Pháp có lịch sử lâu đời. Bộ luật Dân sự của Napoléon (1804) nổi tiếng vì những câu văn rõ ràng, khô khan — Stendhal viết cho Balzac rằng khi viết La Chartreuse de Parme, mỗi sáng ông đọc vài trang của nó « để lấy giọng văn ». Và năm 1893, Georges Courteline chế giễu nhân viên văn phòng trong Messieurs les ronds-de-cuir.') },
          { t: 'mistakes', rows: [
            ['le fermeture', 'la fermeture', L('-ure nouns are feminine.', 'Danh từ đuôi -ure là giống cái.')],
            ['la changement', 'le changement', L('-ment nouns are masculine.', 'Danh từ đuôi -ment là giống đực.')],
            ['l’arrivée à Camille', 'l’arrivée de Camille', L('The subject of the verb becomes de + noun.', 'Chủ ngữ của động từ thành de + danh từ.')]] },
        ]),
        mcq('w45d01-g-e1', 'grammar', 'nominalisation', L('The noun for the action of « décider » is…', 'Danh từ chỉ hành động của « décider » là…'), ['le décideur', 'décidément', 'la décision'], 2, L('décider → la décision (the action). le décideur = the decision-maker; décidément is an adverb.', 'décider → la décision (hành động). le décideur = người quyết định; décidément là trạng từ.')),
        mcq('w45d01-g-e2', 'grammar', 'nominalisation', L('« … annuelle du 2 au 22 août » (fermer)', '« … annuelle du 2 au 22 août » (fermer)'), ['Fermement', 'Fermée', 'Fermeture'], 2, L('fermer → la fermeture (and fermement is an adverb: firmly).', 'fermer → la fermeture (còn fermement là trạng từ: một cách kiên quyết).')),
        text('w45d01-g-e3', 'grammar', 'nominalisation', L('Turn into a note: « Camille part le 31 août. » → « ___ de Camille le 31 août. » (noun, with or without le)', 'Chuyển thành ghi chú: « Camille part le 31 août. » → « ___ de Camille le 31 août. » (danh từ, có hoặc không có le)'), ['Départ', 'Le départ'], L('partir → le départ.', 'partir → le départ.'), { frame: '___ de Camille le 31 août.' }),
        mcq('w45d01-g-e4', 'grammar', 'nominalisation', L('Which noun is masculine?', 'Danh từ nào là giống đực?'), ['le nettoyage', 'la réparation', 'l’arrivée'], 0, L('-age nouns are masculine: le nettoyage.', 'Danh từ đuôi -age là giống đực: le nettoyage.')),
        text('w45d01-g-e5', 'grammar', 'nominalisation', L('The noun of « simple » (with -ité): la ___', 'Danh từ của « simple » (với -ité): la ___'), ['simplicité'], L('simple → la simplicité.', 'simple → la simplicité.'), { frame: 'la ___' }),
        match('w45d01-g-e6', 'grammar', 'nominalisation', L('Match each verb with its noun.', 'Nối mỗi động từ với danh từ của nó.'),
          [['arriver', L('l’arrivée', 'l’arrivée')], ['changer', L('le changement', 'le changement')], ['signer', L('la signature', 'la signature')], ['visiter', L('la visite', 'la visite')]],
          L('-ée, -ment, -ure, or no ending.', '-ée, -ment, -ure, hoặc không đuôi.')),
        mcq('w45d01-g-e7', 'grammar', 'nominalisation', L('A formal note: which one is the most suitable?', 'Một ghi chú trang trọng: câu nào phù hợp nhất?'), ['On va réparer l’imprimante demain, c’est sûr !', 'L’imprimante, Thomas va la réparer, t’inquiète !', 'Réparation de l’imprimante : demain, 9 h.'], 2, L('Noun + colon + time: the style of an office note.', 'Danh từ + dấu hai chấm + thời gian: văn phong ghi chú công sở.')),
        order('w45d01-g-e8', 'grammar', 'nominalisation', L('Put in order: “Arrival of the new software on Monday.”', 'Sắp xếp: “Phần mềm mới về vào thứ hai.”'),
          ['Arrivée', 'du nouveau logiciel', 'lundi.'], L('arriver → l’arrivée + de.', 'arriver → l’arrivée + de.'), ['lundi.', 'Arrivée', 'du nouveau logiciel']),
        text('w45d01-g-e9', 'grammar', 'nominalisation', L('The noun of « long » (with -eur): la ___', 'Danh từ của « long » (với -eur): la ___'), ['longueur'], L('long → la longueur.', 'long → la longueur.'), { frame: 'la ___' }),
        mcq('w45d01-g-e10', 'grammar', 'nominalisation', L('« Linh organise la réunion » → « … de la réunion par Linh »', '« Linh organise la réunion » → « … de la réunion par Linh »'), ['L’organisation', 'L’organisateur', 'L’organisme'], 0, L('organiser → l’organisation (the action). l’organisateur = the person; l’organisme = a body, an organisation.', 'organiser → l’organisation (hành động). l’organisateur = người tổ chức; l’organisme = cơ quan, tổ chức.')),
      ],
    },
    {
      id: 'w45d01-pron', type: 'pronunciation', skill: 'pronunciation', minutes: { 45: 5, 60: 7 }, outcomes: ['o-nominal'],
      title: L('Pronunciation: the endings -tion, -sion, -ure', 'Phát âm: các đuôi -tion, -sion, -ure'),
      steps: [
        info('w45d01-p-i1', L('Three common endings', 'Ba đuôi thường gặp'), [
          { t: 'table', head: [L('Ending', 'Đuôi'), L('Sound', 'Âm'), L('Example', 'Ví dụ')], rows: [
            ['-tion', L('[sjɔ̃] — but -stion = [stjɔ̃]: la question [kɛs.tjɔ̃]', '[sjɔ̃] — nhưng -stion = [stjɔ̃]: la question [kɛs.tjɔ̃]'), 'la réparation [ʁe.pa.ʁa.sjɔ̃]'], ['-sion', L('[zjɔ̃] after a vowel, [sjɔ̃] after a consonant; -ssion = [sjɔ̃]: la mission', '[zjɔ̃] sau nguyên âm, [sjɔ̃] sau phụ âm; -ssion = [sjɔ̃]: la mission'), 'la décision [de.si.zjɔ̃] · la version [vɛʁ.sjɔ̃]'], ['-ure', '[yʁ]', 'la fermeture [fɛʁ.mə.tyʁ]']] },
        ]),
        mcq('w45d01-p-e1', 'pronunciation', 'sounds', L('How is -sion pronounced in « décision »?', '-sion trong « décision » đọc thế nào?'), ['[zjɔ̃]', '[sjɔ̃]'], 0, L('s between two vowels → [z]: [de.si.zjɔ̃].', 's giữa hai nguyên âm → [z]: [de.si.zjɔ̃].'), { audio: 'la décision' }),
        mcq('w45d01-p-e2', 'pronunciation', 'sounds', L('How many syllables in « réouverture »?', '« réouverture » có bao nhiêu âm tiết?'), ['three', 'four', 'five'], 1, L('[ʁe.u.vɛʁ.tyʁ]: four.', '[ʁe.u.vɛʁ.tyʁ]: bốn.'), { audio: 'réouverture', optionsVi: ['ba', 'bốn', 'năm'] }),
        dictation('w45d01-p-dict1', 'Réouverture de la boulangerie le 23 août.', L('réouverture [ʁe.u.vɛʁ.tyʁ].', 'réouverture [ʁe.u.vɛʁ.tyʁ].'), ['Réouverture de la boulangerie le vingt-trois août.']),
      ],
    },
    {
      id: 'w45d01-listen', type: 'listening', skill: 'listening', minutes: { 45: 10, 60: 13 }, outcomes: ['o-nominal', 'o-formal-note'],
      title: L('Listening: Monday at the office', 'Nghe: thứ hai ở văn phòng'),
      steps: [
        { id: 'w45d01-l-d1', kind: 'dialogue', heading: L('« Pourriez-vous rédiger le compte rendu ? »', '« Em có thể soạn biên bản được không? »'), context: L('Monday 30 August, 9 h 30, at Mme Petit’s office, after the weekly meeting. Mme Petit uses vous with Linh; Linh and Camille use tu. Camille Roche leaves the office tomorrow.', 'Thứ hai, ngày 30 tháng tám, 9 giờ 30, ở văn phòng của bà Petit, sau cuộc họp tuần. Bà Petit xưng vous với Linh; Linh và Camille xưng tu. Ngày mai Camille Roche rời văn phòng.'), lines: [
          { sp: 'Mme Petit', fr: 'Linh, pourriez-vous rédiger le compte rendu de la réunion ? Quatre points : le départ de Camille, l’arrivée du nouveau logiciel de comptabilité, la réparation de l’imprimante et la date de notre prochaine réunion.', en: 'Linh, could you write the minutes of the meeting? Four points: Camille’s departure, the arrival of the new accounting software, the repair of the printer and the date of our next meeting.', vi: 'Linh, em có thể soạn biên bản cuộc họp được không? Bốn điểm: việc Camille nghỉ, việc có phần mềm kế toán mới, việc sửa máy in và ngày họp lần tới.' },
          { sp: 'Linh', fr: 'Bien sûr, madame. J’écris des phrases complètes ?', en: 'Of course, madame. Shall I write full sentences?', vi: 'Dạ được ạ. Em viết câu hoàn chỉnh ạ?' },
          { sp: 'Mme Petit', fr: 'Non, des titres courts, avec des noms : « Départ de Camille Roche : mardi 31 août. » C’est plus rapide à lire. Et pas de « on », pas de mots familiers.', en: 'No, short headings with nouns: “Departure of Camille Roche: Tuesday 31 August.” It’s quicker to read. And no “on”, no familiar words.', vi: 'Không, tiêu đề ngắn, dùng danh từ: « Camille Roche nghỉ việc: thứ ba 31 tháng tám. » Đọc nhanh hơn. Và không dùng « on », không dùng từ thân mật.' },
          { sp: 'Camille', fr: 'Et n’oublie pas le point le plus important : le pot de départ, demain à 17 h ! J’apporte une tarte aux pralines, de Lyon.', en: 'And don’t forget the most important point: the leaving drinks, tomorrow at 5 p.m.! I’m bringing a praline tart, from Lyon.', vi: 'Và đừng quên điểm quan trọng nhất: tiệc chia tay, chiều mai lúc 17 giờ! Mình mang bánh tarte aux pralines, đặc sản Lyon.' },
          { sp: 'Mme Petit', fr: 'Dans un compte rendu, on écrira plutôt : « Pot de départ : mardi, 17 h, salle de réunion. » Mais la tarte, je ne l’oublierai pas.', en: 'In minutes we would rather write: “Leaving drinks: Tuesday, 5 p.m., meeting room.” But the tart, I won’t forget.', vi: 'Trong biên bản, ta sẽ viết: « Tiệc chia tay: thứ ba, 17 giờ, phòng họp. » Nhưng cái bánh thì chị không quên đâu.' },
          { sp: 'Thomas', fr: 'Pour l’imprimante, note : « Réparation effectuée ce matin par Thomas. » Comme d’habitude !', en: 'For the printer, write: “Repair carried out this morning by Thomas.” As usual!', vi: 'Về máy in, ghi giúp: « Đã sửa xong sáng nay, người sửa: Thomas. » Như mọi khi!' },
          { sp: 'Linh', fr: 'C’est drôle : en français administratif, les verbes disparaissent.', en: 'It’s funny: in administrative French, the verbs disappear.', vi: 'Buồn cười thật: trong tiếng Pháp hành chính, động từ biến mất.' },
          { sp: 'Mme Petit', fr: 'Pas tous ! Mais c’est vrai, on aime les noms. Stendhal a écrit à Balzac : « Pour prendre le ton, je lisais chaque matin deux ou trois pages du Code civil. »', en: 'Not all of them! But it’s true, we love nouns. Stendhal wrote to Balzac: “To find the right tone, I read two or three pages of the Code civil every morning.”', vi: 'Không phải tất cả! Nhưng đúng là người ta thích danh từ. Stendhal đã viết cho Balzac: « Để tìm đúng giọng văn, mỗi sáng tôi đọc hai ba trang Bộ luật Dân sự. »' }],
          glossary: [['le logiciel de comptabilité', L('accounting software', 'phần mềm kế toán')], ['la tarte aux pralines', L('a Lyon speciality: a tart with pink sugared almonds', 'đặc sản Lyon: bánh tart hạnh nhân bọc đường hồng')], ['effectué(e)', L('carried out (formal)', 'đã được thực hiện (trang trọng)')], ['disparaître', L('to disappear', 'biến mất')]] },
        mcq('w45d01-l-q1', 'listening', 'work', L('How does Mme Petit want the minutes written?', 'Chị Petit muốn biên bản được viết thế nào?'), ['In full sentences with on', 'Short headings with nouns, no familiar words', 'In English'], 1, L('des titres courts, avec des noms… pas de mots familiers.', 'tiêu đề ngắn, dùng danh từ… không dùng từ thân mật.'), { optionsVi: ['Câu hoàn chỉnh dùng on', 'Tiêu đề ngắn dùng danh từ, không từ thân mật', 'Bằng tiếng Anh'] }),
        mcq('w45d01-l-q2', 'listening', 'work', L('When is Camille’s leaving party?', 'Tiệc chia tay của Camille diễn ra khi nào?'), ['Tuesday 31 August, 17 h, meeting room', 'Friday 3 September, 18 h', 'Today at noon'], 0, L('Pot de départ : mardi, 17 h, salle de réunion.', 'Tiệc chia tay: thứ ba, 17 giờ, phòng họp.'), { optionsVi: ['Thứ ba 31 tháng tám, 17 giờ, phòng họp', 'Thứ sáu 3 tháng chín, 18 giờ', 'Trưa nay'] }),
        mcq('w45d01-l-q3', 'listening', 'culture', L('What is Camille bringing, and where is it from?', 'Camille mang gì, và nó đến từ đâu?'), ['A tarte Tatin, from Lamotte-Beuvron', 'A tarte aux pralines, a Lyon speciality', 'Oysters from Cancale'], 1, L('une tarte aux pralines, de Lyon — with pink sugared almonds.', 'bánh tarte aux pralines, đặc sản Lyon — với hạnh nhân bọc đường hồng.'), { optionsVi: ['Bánh tarte Tatin, từ Lamotte-Beuvron', 'Bánh tarte aux pralines, đặc sản Lyon', 'Hàu Cancale'] }),
        mcq('w45d01-l-q4', 'listening', 'nominalisation', L('Thomas: « Réparation effectuée ce matin. » This is…', 'Thomas: « Réparation effectuée ce matin. » Đây là…'), ['a formal note with a noun', 'a question', 'a familiar message'], 0, L('réparer → la réparation; effectuée = carried out (formal).', 'réparer → la réparation; effectuée = đã được thực hiện (trang trọng).'), { optionsVi: ['một ghi chú trang trọng dùng danh từ', 'một câu hỏi', 'một tin nhắn thân mật'] }),
        mcq('w45d01-l-q5', 'listening', 'culture', L('Why did Stendhal read the Code civil, according to Mme Petit?', 'Theo bà Petit, vì sao Stendhal đọc Bộ luật Dân sự?'), ['To become a lawyer', 'To find a clear, natural tone', 'Because it was his job'], 1, L('« pour prendre le ton » — he wrote it to Balzac (1840).', '« pour prendre le ton » — ông viết điều này cho Balzac (1840).'), { optionsVi: ['Để thành luật sư', 'Để tìm giọng văn rõ ràng, tự nhiên', 'Vì đó là công việc của ông'] }),
        dictation('w45d01-l-dict1', 'Départ de Camille Roche : mardi 31 août.', L('A note: noun + colon + date.', 'Một ghi chú: danh từ + dấu hai chấm + ngày.'), ['Départ de Camille Roche : mardi trente et un août.', 'Départ de Camille Roche : mardi trente-et-un août.']),
      ],
    },
    {
      id: 'w45d01-produce', type: 'production', skill: 'writing', minutes: { 45: 6, 60: 8 }, outcomes: ['o-nominal', 'o-formal-note'],
      title: L('Writing and speaking: Linh’s minutes', 'Viết và nói: biên bản của Linh'),
      steps: [
        { id: 'w45d01-w1', kind: 'write', skill: 'writing',
          prompt: L('Write Linh’s minutes: four short points with nouns (no tu, no on), one per line: Camille’s departure, the new software, the printer, the next meeting (Monday 6 September, 10 h).', 'Viết biên bản của Linh: bốn điểm ngắn dùng danh từ (không tu, không on), mỗi điểm một dòng: việc Camille nghỉ, phần mềm mới, máy in, cuộc họp tới (thứ hai 6 tháng chín, 10 giờ).'),
          model: 'Compte rendu de la réunion du 30 août\n1. Départ de Camille Roche : mardi 31 août. Pot de départ à 17 h, salle de réunion.\n2. Arrivée du nouveau logiciel de comptabilité : lundi 6 septembre.\n3. Réparation de l’imprimante : effectuée ce matin par Thomas.\n4. Prochaine réunion : lundi 6 septembre, 10 h.',
          hints: [{ re: "(?<![a-zà-ÿœ])(départ|arrivée|réparation|réunion|fermeture|ouverture|installation)(?![a-zà-ÿœ])", label: L('Nouns instead of verbs.', 'Danh từ thay cho động từ.'), miss: L('Use nouns: départ, arrivée, réparation…', 'Dùng danh từ: départ, arrivée, réparation…') },
            { re: "^(?![\\s\\S]*(?<![a-zà-ÿœ])(tu|t[’']|on|sympa|boulot)(?![a-zà-ÿœ]))", label: L('No familiar words.', 'Không có từ thân mật.'), miss: L('Remove tu, on and familiar words.', 'Bỏ tu, on và từ thân mật.') }],
          checklist: [L('One point per line.', 'Mỗi dòng một điểm.'), L('Check the gender of each noun.', 'Kiểm tra giống của từng danh từ.')] },
        { id: 'w45d01-s1', kind: 'speak', skill: 'speaking', optional45: true,
          prompt: L('Your boss asks you, with vous, to do something formal. Answer politely and ask one practical question.', 'Sếp nhờ bạn, xưng vous, làm một việc trang trọng. Trả lời lịch sự và hỏi một câu thực tế.'),
          question: 'Pourriez-vous rédiger le compte rendu avant midi ?', reference: 'Bien sûr, madame. Je l’envoie à toute l’équipe, ou seulement à vous ?' },
      ],
    },
    {
      id: 'w45d01-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 4, 60: 6 }, outcomes: ['o-nominal'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        mcq('w45d01-c1', 'grammar', 'nominalisation', L('The noun for the action of « entrer » is…', 'Danh từ chỉ hành động của « entrer » là…'), ['l’entretien', 'l’entrée', 'l’entente'], 1, L('-ée: l’entrée (like l’arrivée). l’entretien = an interview, a conversation; l’entente = agreement (from entendre).', '-ée: l’entrée (như l’arrivée). l’entretien = cuộc phỏng vấn, cuộc trò chuyện; l’entente = sự hòa hợp (từ entendre).')),
        mcq('w45d01-c2', 'grammar', 'nominalisation', L('Which article? « … changement d’horaire »', 'Mạo từ nào? « … changement d’horaire »'), ['La', 'Le', 'L’'], 1, L('-ment → masculine: le changement.', '-ment → giống đực: le changement.')),
        mcq('w45d01-c3', 'vocabulary', 'culture', L('In which year was Napoleon’s Code civil published?', 'Bộ luật Dân sự của Napoléon được ban hành năm nào?'), ['1789', '1804', '1893'], 1, L('1804 — the same year Napoleon became emperor.', 'Năm 1804 — cùng năm Napoléon lên ngôi hoàng đế.')),
        mcq('w45d01-c4', 'grammar', 'cohesion', L('Review (week 44): « C’est Thomas … répare toujours l’imprimante. »', 'Ôn (tuần 44): « C’est Thomas … répare toujours l’imprimante. »'), ['que', 'qui', 'dont'], 1, L('C’est… qui highlights the subject.', 'C’est… qui nhấn mạnh chủ ngữ.')),
      ],
    },
  ],
};

day.provenance.created = '2026-12-02';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-12-02', by: 'Claude (AI acting as French teacher) + automated QA', notes: "Nominalisation (verb → noun: -tion, -ment, -ure, -age, -ée, zero ending; adjective → noun: -ité, -eur, -ise) for notes and minutes. Story: Linh writes the minutes of Mme Petit's weekly meeting (Monday 30 August); Camille's pot de départ. Culture: the office pot de départ, tarte aux pralines, Napoleon's Code civil (1804) and Stendhal's letter to Balzac (1840, quoted directly), Courteline's ronds-de-cuir (1893). Review (incl. an independent second AI reader): the de + noun rule called a subject a complement → object and subject both shown; two items had a second defensible noun (le décideur, l'entrant) → « the noun for the action »; reported speech with backshift (« Stendhal disait qu'il lisait ») → his own words in direct speech; -stion and -ssion exceptions added; a duplicate word (réunion, week 30) removed; Mme Petit is bà in Vietnamese narration; invented distractors replaced." };

module.exports = day;
