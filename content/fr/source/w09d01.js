// Week 9 · Day 1 — aller; à + le = au; places in town. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const place = (id, fr, gender, article, plural, ipa, en, vi, ex, exEn, exVi, note) => ({ id, fr, pos: 'noun', gender, article, plural, ipa, en, vi, ex: { fr: ex, en: exEn, vi: exVi }, note: note || null });
const vocabulary = [
  { id: 'v-aller', fr: 'aller', pos: 'verb', ipa: 'a.le', en: 'to go', vi: 'đi',
    ex: { fr: 'Je vais au cinéma ce soir.', en: 'I’m going to the cinema tonight.', vi: 'Tối nay tôi đi xem phim.' },
    conj: L('je vais, tu vas, il/elle/on va, nous allons, vous allez, ils/elles vont', 'je vais, tu vas, il/elle/on va, nous allons, vous allez, ils/elles vont'),
    note: L('Very irregular, although it ends in -er. You know it from Ça va ? and Comment allez-vous ?', 'Rất bất quy tắc, dù kết thúc bằng -er. Bạn đã biết qua Ça va ? và Comment allez-vous ?') },
  place('v-gare', 'gare', 'f', 'la', 'gares', 'ɡaʁ', 'railway station', 'nhà ga', 'La gare Part-Dieu est grande.', 'Part-Dieu station is big.', 'Ga Part-Dieu rất lớn.'),
  place('v-banque', 'banque', 'f', 'la', 'banques', 'bɑ̃k', 'bank', 'ngân hàng', 'La banque est fermée le dimanche.', 'The bank is closed on Sundays.', 'Ngân hàng đóng cửa vào Chủ nhật.'),
  place('v-poste', 'poste', 'f', 'la', 'postes', 'pɔst', 'post office', 'bưu điện', 'Je vais à la poste.', 'I’m going to the post office.', 'Tôi đi bưu điện.'),
  place('v-pharmacie', 'pharmacie', 'f', 'la', 'pharmacies', 'faʁ.ma.si', 'chemist’s, pharmacy', 'hiệu thuốc', 'Il y a une pharmacie près d’ici ?', 'Is there a pharmacy near here?', 'Gần đây có hiệu thuốc không?', L('Look for the green cross.', 'Hãy tìm biển chữ thập xanh lá.')),
  place('v-supermarche', 'supermarché', 'm', 'le', 'supermarchés', 'sy.pɛʁ.maʁ.ʃe', 'supermarket', 'siêu thị', 'Nous allons au supermarché le samedi.', 'We go to the supermarket on Saturdays.', 'Thứ Bảy nào chúng tôi cũng đi siêu thị.'),
  place('v-musee', 'musée', 'm', 'le', 'musées', 'my.ze', 'museum', 'bảo tàng', 'Le musée est gratuit le premier dimanche du mois.', 'The museum is free on the first Sunday of the month.', 'Bảo tàng miễn phí vào Chủ nhật đầu tiên của tháng.', L('Masculine, although it ends in -ée.', 'Giống đực, dù kết thúc bằng -ée.')),
  place('v-bibliotheque', 'bibliothèque', 'f', 'la', 'bibliothèques', 'bi.bli.jɔ.tɛk', 'library', 'thư viện', 'Linh étudie à la bibliothèque.', 'Linh studies at the library.', 'Linh học ở thư viện.', L('A bookshop is une librairie — a false friend!', 'Hiệu sách là une librairie — từ dễ nhầm!')),
  place('v-hopital', 'hôpital', 'm', 'l’', 'hôpitaux', 'o.pi.tal', 'hospital', 'bệnh viện', 'Sofia travaille à l’hôpital.', 'Sofia works at the hospital.', 'Sofia làm việc ở bệnh viện.', L('Plural: hôpitaux (-al → -aux). The h is silent.', 'Số nhiều: hôpitaux (-al → -aux). Chữ h không đọc.')),
  place('v-piscine', 'piscine', 'f', 'la', 'piscines', 'pi.sin', 'swimming pool', 'bể bơi', 'Le mercredi, Nam va à la piscine.', 'On Wednesdays, Nam goes to the pool.', 'Thứ Tư nào Nam cũng đi bơi.'),
];

const day = {
  ...meta(9, 1, 'a1', L('Where are you going? aller and places in town', 'Bạn đi đâu? aller và các địa điểm trong thành phố')),
  prerequisites: ['fr-a1-w08-d06'],
  outcomes: [
    { id: 'o-aller', ...L('Conjugate aller in the present.', 'Chia động từ aller ở thì hiện tại.') },
    { id: 'o-au', ...L('Say where you are going with au, à la, à l’, aux.', 'Nói bạn đi đâu với au, à la, à l’, aux.') },
    { id: 'o-town', ...L('Name common places in a town.', 'Gọi tên các địa điểm thông dụng trong thành phố.') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w09d01-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 6, 60: 8 }, outcomes: ['o-town'],
      title: L('New words: places in town', 'Từ mới: các địa điểm trong thành phố'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w09d01-v-match', 'vocabulary', 'town', L('Match each place with its meaning.', 'Nối mỗi địa điểm với nghĩa của nó.'),
          [['la gare', L('the station', 'nhà ga')], ['la banque', L('the bank', 'ngân hàng')], ['la pharmacie', L('the pharmacy', 'hiệu thuốc')],
           ['le musée', L('the museum', 'bảo tàng')], ['la bibliothèque', L('the library', 'thư viện')], ['la piscine', L('the swimming pool', 'bể bơi')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w09d01-v-e1', 'vocabulary', 'town', L('Where do you borrow books?', 'Bạn mượn sách ở đâu?'), ['à la librairie', 'à la bibliothèque', 'à la pharmacie'], 1, L('la bibliothèque = library. (une librairie = a bookshop, where you buy books.)', 'la bibliothèque = thư viện. (une librairie = hiệu sách, nơi mua sách.)')),
      ],
    },
    {
      id: 'w09d01-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 15, 60: 19 }, outcomes: ['o-aller', 'o-au'],
      title: L('Grammar: aller à', 'Ngữ pháp: aller à'),
      grammarTopic: { id: 'g-aller-a', level: 'a1', title: L('aller; à + le = au, à + les = aux', 'aller; à + le = au, à + les = aux') },
      steps: [
        info('w09d01-g-i1', L('aller: to go', 'aller: đi'), [
          { t: 'objective', text: L('By the end of this lesson you can say where you and other people are going.', 'Cuối bài, bạn có thể nói mình và người khác đang đi đâu.') },
          { t: 'conj', verb: 'aller', rows: [
            ['je vais', 'ʒə vɛ', L('I go', 'tôi đi')], ['tu vas', 'ty va', L('you go', 'bạn đi')], ['il / elle / on va', 'il va', L('he / she / one goes', 'anh ấy / cô ấy / người ta đi')],
            ['nous allons', 'nu.z‿a.lɔ̃', L('we go', 'chúng tôi đi')], ['vous allez', 'vu.z‿a.le', L('you go', 'các bạn đi')], ['ils / elles vont', 'il vɔ̃', L('they go', 'họ đi')]] },
          { t: 'tip', text: L('aller is irregular even though it ends in -er. Don’t confuse ils vont (go) with ils font (do) and ils sont (are).', 'aller là động từ bất quy tắc dù kết thúc bằng -er. Đừng nhầm ils vont (đi) với ils font (làm) và ils sont (là).') },
        ]),
        info('w09d01-g-i2', L('à + the article: au, à la, à l’, aux', 'à + mạo từ: au, à la, à l’, aux'), [
          { t: 'table', head: [L('Place', 'Địa điểm'), L('Article', 'Mạo từ'), L('aller à…', 'aller à…')], rows: [
            [L('masculine', 'giống đực'), 'le musée', 'Je vais au musée. (à + le = au)'], [L('feminine', 'giống cái'), 'la banque', 'Je vais à la banque.'],
            [L('vowel or silent h', 'nguyên âm hoặc h câm'), 'l’hôpital', 'Je vais à l’hôpital.'], [L('plural', 'số nhiều'), 'les toilettes', 'Je vais aux toilettes. (à + les = aux)']] },
          { t: 'p', text: L('Never write “à le” or “à les”: they always join into au and aux. With a town, normally just à: Je vais à Paris.', 'Không bao giờ viết “à le” hay “à les”: chúng luôn gộp thành au và aux. Với tên thành phố, thường chỉ dùng à: Je vais à Paris.') },
          { t: 'tip', text: L('You already used au in au restaurant, au café, jouer au football. Now you know why!', 'Bạn đã dùng au trong au restaurant, au café, jouer au football. Giờ bạn biết tại sao rồi!') },
          { t: 'mistakes', rows: [
            ['Je vais à le cinéma.', 'Je vais au cinéma.', L('à + le = au.', 'à + le = au.')],
            ['Nous allons à les toilettes.', 'Nous allons aux toilettes.', L('à + les = aux.', 'à + les = aux.')],
            ['Ils allent au parc.', 'Ils vont au parc.', L('aller is irregular: ils vont.', 'aller bất quy tắc: ils vont.')],
            ['Je vais à la hôpital.', 'Je vais à l’hôpital.', L('Silent h: à l’.', 'h câm: à l’.')]] },
        ]),
        text('w09d01-g-e1', 'grammar', 'aller', L('Complete with aller: Je ___ à la gare.', 'Hoàn thành với aller: Je ___ à la gare.'), ['vais'], L('je vais.', 'je vais.'), { frame: 'Je ___ à la gare.' }),
        text('w09d01-g-e2', 'grammar', 'aller', L('Complete with aller: Nous ___ au musée.', 'Hoàn thành với aller: Nous ___ au musée.'), ['allons'], L('nous allons.', 'nous allons.'), { frame: 'Nous ___ au musée.' }),
        text('w09d01-g-e3', 'grammar', 'aller', L('Complete with aller: Ils ___ à la piscine.', 'Hoàn thành với aller: Ils ___ à la piscine.'), ['vont'], L('ils vont.', 'ils vont.'), { frame: 'Ils ___ à la piscine.' }),
        mcq('w09d01-g-e4', 'grammar', 'aller', L('Tu vas … supermarché ?', 'Tu vas … supermarché ?'), ['à le', 'au', 'à la'], 1, L('supermarché (m): à + le = au.', 'supermarché (đ): à + le = au.')),
        mcq('w09d01-g-e5', 'grammar', 'aller', L('Elle va … pharmacie.', 'Elle va … pharmacie.'), ['à la', 'au', 'aux'], 0, L('pharmacie (f): à la.', 'pharmacie (c): à la.')),
        mcq('w09d01-g-e6', 'grammar', 'aller', L('Sofia va … hôpital.', 'Sofia va … hôpital.'), ['au', 'à la', 'à l’'], 2, L('Silent h: à l’hôpital.', 'h câm: à l’hôpital.')),
        text('w09d01-g-e7', 'grammar', 'aller', L('Complete: Les enfants vont ___ toilettes.', 'Hoàn thành: Les enfants vont ___ toilettes.'), ['aux'], L('à + les = aux.', 'à + les = aux.'), { frame: 'Les enfants vont ___ toilettes.' }),
        text('w09d01-g-e8', 'grammar', 'aller', L('Translate: “I’m going to the bank.”', 'Dịch: “Tôi đi ngân hàng.”'), ['Je vais à la banque.'], L('Je vais à la banque.', 'Je vais à la banque.')),
        order('w09d01-g-e9', 'grammar', 'aller', L('Put the words in order: “Where are you going?” (tu)', 'Sắp xếp các từ: “Bạn đi đâu?” (tu)'),
          ['Tu', 'vas', 'où', '?'], L('Tu vas où ? (also correct: Où tu vas ? — or Où est-ce que tu vas ?)', 'Tu vas où ? (cũng đúng: Où tu vas ? — hoặc Où est-ce que tu vas ?)'), ['où', '?', 'vas', 'Tu'], { alts: [['Où', 'tu', 'vas', '?']] }),
        mcq('w09d01-g-e10', 'grammar', 'aller', L('Which is correct?', 'Câu nào đúng?'), ['Je vais à Lyon.', 'Je vais au Lyon.', 'Je vais à la Lyon.'], 0, L('Towns: just à.', 'Tên thành phố: chỉ dùng à.')),
      ],
    },
    {
      id: 'w09d01-pron', type: 'pronunciation', skill: 'pronunciation', minutes: { 45: 9, 60: 12 }, outcomes: ['o-aller', 'o-au'],
      title: L('Pronunciation: vais, va, vont; au [o]', 'Phát âm: vais, va, vont; au [o]'),
      steps: [
        info('w09d01-p-i1', L('Short words, different vowels', 'Từ ngắn, nguyên âm khác nhau'), [
          { t: 'p', text: L('je vais [vɛ], il va [va], ils vont [vɔ̃]: the vowel tells you who goes. au sounds just [o], like eau.', 'je vais [vɛ], il va [va], ils vont [vɔ̃]: nguyên âm cho biết ai đi. au đọc là [o], giống eau.') },
          { t: 'say', items: [['je vais', 'ʒə vɛ'], ['il va', 'il va'], ['ils vont', 'il vɔ̃'], ['nous allons', 'nu.z‿a.lɔ̃'], ['au musée', 'o my.ze']] },
          { t: 'tip', text: L('Liaison: nous allons [nu.z‿a.lɔ̃], vous allez [vu.z‿a.le].', 'Nối âm: nous allons [nu.z‿a.lɔ̃], vous allez [vu.z‿a.le].') },
        ]),
        { id: 'w09d01-p-rep', kind: 'repeat', heading: L('Listen and repeat', 'Nghe và nhắc lại'), items: [
          { fr: 'Je vais au musée.', ipa: 'ʒə vɛ o my.ze' }, { fr: 'Tu vas à la gare ?', ipa: 'ty va a la ɡaʁ' },
          { fr: 'Nous allons à la piscine.', ipa: 'nu.z‿a.lɔ̃ a la pi.sin' }, { fr: 'Ils vont aux toilettes.', ipa: 'il vɔ̃ o twa.lɛt' }] },
        mcq('w09d01-p-e1', 'listening', 'aller', L('Listen. One person or several?', 'Nghe. Một người hay nhiều người?'), ['one (il va)', 'several (ils vont)'], 1, L('[vɔ̃]: ils vont.', '[vɔ̃]: ils vont.'), { audio: 'Ils vont au parc.', optionsVi: ['một người (il va)', 'nhiều người (ils vont)'] }),
        mcq('w09d01-p-e2', 'listening', 'town', L('Listen. Where is she going?', 'Nghe. Cô ấy đi đâu?'), ['to the bank', 'to the post office', 'to the station'], 2, L('à la gare.', 'à la gare.'), { audio: 'Elle va à la gare.', optionsVi: ['ngân hàng', 'bưu điện', 'nhà ga'] }),
        mcq('w09d01-p-e3', 'listening', 'aller', L('Listen. Which do you hear?', 'Nghe. Bạn nghe thấy gì?'), ['au cinéma', 'à la cinéma'], 0, L('[o si.ne.ma]: au cinéma.', '[o si.ne.ma]: au cinéma.'), { audio: 'Je vais au cinéma.' }),
        mcq('w09d01-p-e4', 'pronunciation', 'liaison', L('How is nous allons pronounced?', 'nous allons được đọc thế nào?'), ['[nu a.lɔ̃]', '[nu.z‿a.lɔ̃]', '[nu.za.lɔ̃s]'], 1, L('Liaison [z], silent final s.', 'Nối âm [z], s cuối không đọc.')),
      ],
    },
    {
      id: 'w09d01-listen', type: 'listening', skill: 'listening', minutes: { 45: 5, 60: 7 }, outcomes: ['o-aller', 'o-town'],
      title: L('Listening: a busy Saturday', 'Nghe: một ngày thứ Bảy bận rộn'),
      steps: [
        { id: 'w09d01-l-d1', kind: 'dialogue', heading: L('Saturday plans', 'Kế hoạch thứ Bảy'), context: L('In the flat-share kitchen, Saturday morning.', 'Trong bếp căn hộ ở ghép, sáng thứ Bảy.'), lines: [
          { sp: 'Kenji', fr: 'Tu vas où, Sofia ?', en: 'Where are you going, Sofia?', vi: 'Sofia đi đâu thế?' },
          { sp: 'Sofia', fr: 'Je vais au marché, puis à la poste. Et toi ?', en: 'I’m going to the market, then to the post office. And you?', vi: 'Mình đi chợ, rồi đi bưu điện. Còn bạn?' },
          { sp: 'Kenji', fr: 'Moi, je vais à la bibliothèque du Conservatoire. Paul et Mei vont au musée.', en: 'I’m going to the Conservatoire library. Paul and Mei are going to the museum.', vi: 'Mình đến thư viện của Nhạc viện. Paul và Mei đi bảo tàng.' },
          { sp: 'Sofia', fr: 'Mei ? Elle habite ici maintenant ?', en: 'Mei? Does she live here now?', vi: 'Mei à? Giờ cô ấy sống ở đây à?' },
          { sp: 'Kenji', fr: 'Oui, depuis lundi ! Elle est dans la chambre libre.', en: 'Yes, since Monday! She’s in the free room.', vi: 'Ừ, từ thứ Hai! Cô ấy ở phòng trống.' }],
          glossary: [['puis', L('then, next', 'rồi, sau đó')], ['maintenant', L('now', 'bây giờ')], ['depuis lundi', L('since Monday', 'từ thứ Hai')]] },
        mcq('w09d01-l-q1', 'listening', 'town', L('Where is Sofia going first?', 'Sofia đi đâu trước?'), ['To the market', 'To the post office', 'To the museum'], 0, L('Je vais au marché, puis à la poste.', 'Je vais au marché, puis à la poste.'), { optionsVi: ['Đi chợ', 'Đi bưu điện', 'Đi bảo tàng'] }),
        mcq('w09d01-l-q2', 'listening', 'aller', L('What is the news about Mei?', 'Tin gì về Mei?'), ['She lives in the flat-share now', 'She is going to Shanghai', 'She works at the museum'], 0, L('Elle habite ici maintenant… depuis lundi.', 'Elle habite ici maintenant… depuis lundi.'), { optionsVi: ['Giờ cô ấy sống ở căn hộ ở ghép', 'Cô ấy về Thượng Hải', 'Cô ấy làm ở bảo tàng'] }),
        dictation('w09d01-l-dict1', 'Je vais au marché.', L('à + le marché = au marché.', 'à + le marché = au marché.')),
      ],
    },
    {
      id: 'w09d01-produce', type: 'production', skill: 'writing', minutes: { 45: 5, 60: 7 }, outcomes: ['o-au', 'o-town'],
      title: L('Writing and speaking: your week in town', 'Viết và nói: tuần của bạn trong thành phố'),
      steps: [
        { id: 'w09d01-w1', kind: 'write', skill: 'writing',
          prompt: L('Write 3 sentences: where you go during the week (le lundi, je vais…).', 'Viết 3 câu: bạn đi đâu trong tuần (le lundi, je vais…).'),
          model: 'Le lundi, je vais à l’université. Le mercredi, je vais à la piscine. Le samedi, nous allons au marché.',
          hints: [
            { re: '\\b(vais|vas|va|allons|allez|vont)\\b', label: L('A form of aller.', 'Đã có một dạng của aller.'), miss: L('Use aller: je vais, nous allons…', 'Dùng aller: je vais, nous allons…') },
            { re: "(?<![a-zà-ÿœ])(au|aux|à la|à l['’])\\s?[a-zéèêâîôç]+", label: L('au / à la / à l’ / aux.', 'Đã có au / à la / à l’ / aux.'), miss: L('Say where: au musée, à la gare, à l’hôpital…', 'Nói đi đâu: au musée, à la gare, à l’hôpital…') }],
          checklist: [L('à + le = au; à + les = aux.', 'à + le = au; à + les = aux.'), L('aller is irregular: je vais, ils vont.', 'aller bất quy tắc: je vais, ils vont.')] },
        { id: 'w09d01-s1', kind: 'speak', skill: 'speaking', optional45: true,
          prompt: L('A friend asks where you are going this afternoon. Answer.', 'Một người bạn hỏi chiều nay bạn đi đâu. Trả lời.'),
          question: 'Tu vas où cet après-midi ?', reference: 'Je vais à la bibliothèque, puis au supermarché.' },
      ],
    },
    {
      id: 'w09d01-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 5, 60: 7 }, outcomes: ['o-aller', 'o-au'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        match('w09d01-c1', 'grammar', 'aller', L('Match each pronoun with its form of aller.', 'Nối mỗi đại từ với dạng của aller.'),
          [['je', L('vais', 'vais')], ['tu', L('vas', 'vas')], ['nous', L('allons', 'allons')], ['vous', L('allez', 'allez')], ['ils', L('vont', 'vont')]],
          L('vais, vas, va, allons, allez, vont.', 'vais, vas, va, allons, allez, vont.')),
        text('w09d01-c2', 'grammar', 'aller', L('Complete: Je vais ___ restaurant ce soir.', 'Hoàn thành: Je vais ___ restaurant ce soir.'), ['au'], L('à + le = au.', 'à + le = au.'), { frame: 'Je vais ___ restaurant ce soir.' }),
        mcq('w09d01-c3', 'grammar', 'partitive', L('Review from week 8: Au marché, j’achète … tomates.', 'Ôn tuần 8: Au marché, j’achète … tomates.'), ['des', 'du', 'de la'], 0, L('Countable, plural: des tomates.', 'Đếm được, số nhiều: des tomates.')),
      ],
    },
  ],
};

day.provenance.created = '2026-11-30';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-11-30', by: 'Claude (AI acting as French teacher) + automated QA', notes: "A writing hint used \\b before au/aux/à and so missed “à la” and “à l’” at the start of a word; fixed with letter look-arounds. The aller table’s English for il / elle / on va now includes “one”. Checked: aller forms and IPA; à + le = au, à + les = aux, à l’ before a silent h; à + town; hôpital/hôpitaux; librairie vs bibliothèque." };

require('./_culture')(day);
module.exports = day;
