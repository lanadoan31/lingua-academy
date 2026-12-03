// Week 15 · Day 5 — Speaking: then and now; ne… plus; toujours / encore; childhood dreams. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-neplus', fr: 'ne… plus', pos: 'adverb', ipa: 'nə ply', en: 'no longer, not any more', vi: 'không… nữa',
    ex: { fr: 'Je n’ai plus de moto.', en: 'I don’t have a motorbike any more.', vi: 'Tôi không còn xe máy nữa.' }, note: L('Like ne… pas: around the verb; de after it (plus de moto).', 'Giống ne… pas: bao quanh động từ; dùng de sau nó (plus de moto).') },
  { id: 'v-changer', fr: 'changer', pos: 'verb', ipa: 'ʃɑ̃.ʒe', en: 'to change', vi: 'thay đổi',
    ex: { fr: 'Ma vie a beaucoup changé.', en: 'My life has changed a lot.', vi: 'Cuộc sống của tôi đã thay đổi nhiều.' }, note: L('Like manger: nous changeons, je changeais.', 'Giống manger: nous changeons, je changeais.') },
  { id: 'v-vie', fr: 'vie', pos: 'noun', gender: 'f', article: 'la', plural: 'vies', ipa: 'vi', en: 'life', vi: 'cuộc sống, cuộc đời',
    ex: { fr: 'La vie à Lyon est calme.', en: 'Life in Lyon is calm.', vi: 'Cuộc sống ở Lyon yên bình.' }, note: L('You know Qu’est-ce que vous faites dans la vie ? (week 2).', 'Bạn đã biết Qu’est-ce que vous faites dans la vie ? (tuần 2).') },
  { id: 'v-habitude', fr: 'habitude', pos: 'noun', gender: 'f', article: 'l’', plural: 'habitudes', ipa: 'a.bi.tyd', en: 'habit', vi: 'thói quen',
    ex: { fr: 'J’ai changé mes habitudes.', en: 'I’ve changed my habits.', vi: 'Tôi đã thay đổi thói quen.' }, note: L('d’habitude = usually (week 6).', 'd’habitude = thường thường (tuần 6).') },
  { id: 'v-rever', fr: 'rêver', pos: 'verb', ipa: 'ʁɛ.ve', en: 'to dream', vi: 'mơ, mơ ước',
    ex: { fr: 'Je rêvais de voyager.', en: 'I dreamed of travelling.', vi: 'Tôi từng mơ được đi du lịch.' }, note: L('rêver de + infinitive or noun. un rêve = a dream.', 'rêver de + nguyên mẫu hoặc danh từ. un rêve = giấc mơ.') },
  { id: 'v-pareil', fr: 'pareil / pareille', pos: 'adjective', ipa: 'pa.ʁɛj', en: 'the same, alike', vi: 'giống nhau, như nhau',
    ex: { fr: 'Ce n’est pas pareil !', en: 'It’s not the same!', vi: 'Không giống nhau đâu!' }, note: L('Very common in speech (c’est pareil); in careful writing, le même / la même is often preferred.', 'Rất phổ biến khi nói (c’est pareil); khi viết trang trọng, người ta thường dùng le même / la même.') },
  { id: 'v-different', fr: 'différent / différente', pos: 'adjective', ipa: 'di.fe.ʁɑ̃, di.fe.ʁɑ̃t', en: 'different', vi: 'khác',
    ex: { fr: 'Ma vie est très différente maintenant.', en: 'My life is very different now.', vi: 'Cuộc sống của tôi bây giờ rất khác.' }, note: L('différent de = different from.', 'différent de = khác với.') },
  { id: 'v-encore', fr: 'encore', pos: 'adverb', ipa: 'ɑ̃.kɔʁ', en: 'still; again', vi: 'vẫn còn; lại',
    ex: { fr: 'Tu joues encore au football ?', en: 'Do you still play football?', vi: 'Bạn vẫn còn chơi bóng đá à?' }, note: L('toujours (week 6) can also mean still: Tu habites toujours à Hué ?', 'toujours (tuần 6) cũng có thể nghĩa là vẫn: Tu habites toujours à Hué ?') },
];

const day = {
  ...meta(15, 5, 'a2', L('Then and now: how life has changed', 'Xưa và nay: cuộc sống đã thay đổi thế nào')),
  prerequisites: ['fr-a2-w15-d04'],
  outcomes: [
    { id: 'o-then-now', ...L('Compare then and now in conversation: Avant, je… ; maintenant, je ne… plus.', 'So sánh xưa và nay khi trò chuyện: Avant, je… ; maintenant, je ne… plus.') },
    { id: 'o-ask-childhood', ...L('Ask someone about their childhood and their childhood dreams.', 'Hỏi người khác về tuổi thơ và ước mơ thời thơ ấu của họ.') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w15d05-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 6, 60: 8 }, outcomes: ['o-then-now'],
      title: L('New words: change', 'Từ mới: sự thay đổi'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w15d05-v-match', 'vocabulary', 'then-now', L('Match each word with its meaning.', 'Nối mỗi từ với nghĩa của nó.'),
          [['ne… plus', L('no longer', 'không… nữa')], ['changer', L('to change', 'thay đổi')], ['la vie', L('life', 'cuộc sống')],
           ['l’habitude', L('the habit', 'thói quen')], ['rêver', L('to dream', 'mơ')], ['encore', L('still', 'vẫn còn')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w15d05-v-e1', 'vocabulary', 'then-now', L('“Ce n’est pas pareil” means…', '“Ce n’est pas pareil” nghĩa là…'), ['It’s not the same.', 'It’s not possible.', 'It’s not far.'], 0, L('pareil = the same.', 'pareil = giống nhau.'), { optionsVi: ['Không giống nhau.', 'Không thể được.', 'Không xa.'] }),
      ],
    },
    {
      id: 'w15d05-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 9, 60: 12 }, outcomes: ['o-then-now', 'o-ask-childhood'],
      title: L('Grammar for talking: ne… plus, still, dreams', 'Ngữ pháp để nói: ne… plus, vẫn, ước mơ'),
      grammarTopic: { id: 'g-ne-plus', level: 'a2', title: L('ne… plus; toujours / encore; je voulais devenir…', 'ne… plus; toujours / encore; je voulais devenir…') },
      steps: [
        info('w15d05-g-i1', L('Talking about change', 'Nói về sự thay đổi'), [
          { t: 'objective', text: L('By the end of this lesson you can say what you still do, what you don’t do any more, and what you dreamed of as a child.', 'Cuối bài, bạn có thể nói việc bạn vẫn làm, việc bạn không làm nữa, và điều bạn mơ ước khi còn nhỏ.') },
          { t: 'patterns', rows: [
            ['Je ne joue plus au football.', L('ne… plus = no longer', 'ne… plus = không… nữa'), L('I don’t play football any more.', 'Tôi không chơi bóng đá nữa.')],
            ['Je n’ai plus de moto.', L('plus de + noun (like pas de)', 'plus de + danh từ (giống pas de)'), L('I don’t have a motorbike any more.', 'Tôi không còn xe máy nữa.')],
            ['Tu habites toujours / encore à Hué ?', L('still', 'vẫn'), L('Do you still live in Hue?', 'Bạn vẫn sống ở Huế à?')],
            ['Quand j’étais petit, je voulais devenir pilote.', L('childhood dream: vouloir in the imparfait', 'ước mơ thời nhỏ: vouloir ở imparfait'), L('When I was little I wanted to be a pilot.', 'Hồi nhỏ tôi muốn trở thành phi công.')]] },
          { t: 'tip', text: L('Answering a “still” question: Oui, toujours. / Non, plus maintenant. (= not any more)', 'Trả lời câu hỏi “vẫn…?”: Oui, toujours. / Non, plus maintenant. (= không còn nữa)') },
          { t: 'mistakes', rows: [
            ['Je ne joue pas plus.', 'Je ne joue plus.', L('plus replaces pas.', 'plus thay cho pas.')],
            ['Je n’ai plus une moto.', 'Je n’ai plus de moto.', L('de after plus, like after pas.', 'de sau plus, giống như sau pas.')]] },
        ]),
        mcq('w15d05-g-e1', 'grammar', 'then-now', L('Before, I played tennis; now I don’t: Je ne joue … au tennis.', 'Trước đây tôi chơi quần vợt; bây giờ thì không: Je ne joue … au tennis.'), ['pas', 'plus', 'jamais'], 1, L('ne… plus = no longer.', 'ne… plus = không… nữa.')),
        text('w15d05-g-e2', 'grammar', 'then-now', L('Make it “no longer”: J’ai une moto. → Je ___ moto.', 'Chuyển sang “không… nữa”: J’ai une moto. → Je ___ moto.'), ['n’ai plus de'], L('ne… plus + de.', 'ne… plus + de.'), { frame: 'Je ___ moto.' }),
        mcq('w15d05-g-e3', 'grammar', 'then-now', L('Tu habites … à Hanoï ? — Non, plus maintenant.', 'Tu habites … à Hanoï ? — Non, plus maintenant.'), ['jamais', 'déjà', 'toujours'], 2, L('toujours / encore = still.', 'toujours / encore = vẫn.')),
        text('w15d05-g-e4', 'grammar', 'imparfait', L('Translate: “When I was little, I wanted to be a doctor.” (a woman speaking)', 'Dịch: “Hồi nhỏ tôi muốn làm bác sĩ.” (người nói là nữ)'), ['Quand j’étais petite, je voulais devenir médecin.', 'Quand j’étais petite, je voulais être médecin.', 'Je voulais devenir médecin quand j’étais petite.', 'Je voulais être médecin quand j’étais petite.'], L('je voulais devenir / être + job (no article).', 'je voulais devenir / être + nghề nghiệp (không có mạo từ).')),
        order('w15d05-g-e5', 'grammar', 'then-now', L('Put the words in order: “I don’t eat meat any more.”', 'Sắp xếp các từ: “Tôi không ăn thịt nữa.”'),
          ['Je', 'ne', 'mange', 'plus', 'de', 'viande'], L('Je ne mange plus de viande.', 'Je ne mange plus de viande.'), ['viande', 'plus', 'Je', 'de', 'mange', 'ne']),
      ],
    },
    {
      id: 'w15d05-listen', type: 'listening', skill: 'listening', minutes: { 45: 9, 60: 12 }, outcomes: ['o-then-now'],
      title: L('Listening: Shanghai, Hanoi, Lyon', 'Nghe: Thượng Hải, Hà Nội, Lyon'),
      steps: [
        { id: 'w15d05-l-d1', kind: 'dialogue', heading: L('Avant et maintenant', 'Avant et maintenant'), context: L('Sunday afternoon, Linh and Mei have a tea at the flat-share and compare their lives.', 'Chiều chủ nhật, Linh và Mei uống trà ở căn hộ chung và so sánh cuộc sống của họ.'), lines: [
          { sp: 'Mei', fr: 'À Shanghai, j’habitais au vingtième étage, dans une grande tour. Maintenant, j’habite au deuxième étage, et il n’y a pas d’ascenseur !', en: 'In Shanghai I lived on the twentieth floor, in a big tower. Now I live on the second floor, and there’s no lift!', vi: 'Ở Thượng Hải, mình sống ở tầng hai mươi, trong một tòa tháp lớn. Bây giờ mình sống ở tầng hai, và không có thang máy!' },
          { sp: 'Linh', fr: 'Moi, à Hanoï, j’allais partout à moto. Ici, je n’ai plus de moto : j’ai un vélo !', en: 'In Hanoi I went everywhere by motorbike. Here I don’t have a motorbike any more: I have a bike!', vi: 'Mình thì ở Hà Nội, đi đâu cũng bằng xe máy. Ở đây mình không còn xe máy nữa: mình có xe đạp!' },
          { sp: 'Mei', fr: 'Et la nourriture ? Tu manges toujours vietnamien ?', en: 'And the food? Do you still eat Vietnamese?', vi: 'Còn đồ ăn? Cậu vẫn ăn món Việt chứ?' },
          { sp: 'Linh', fr: 'Oui, le dimanche, je cuisine toujours une soupe. Mais avant, je ne mangeais jamais de fromage. Maintenant, j’adore ça !', en: 'Yes, on Sundays I still cook a soup. But before, I never ate cheese. Now I love it!', vi: 'Có, chủ nhật mình vẫn nấu một nồi súp. Nhưng trước đây mình chưa bao giờ ăn phô mai. Bây giờ thì mình mê lắm!' },
          { sp: 'Mei', fr: 'Et quand tu étais petite, tu voulais devenir quoi ?', en: 'And when you were little, what did you want to be?', vi: 'Thế hồi nhỏ cậu muốn làm nghề gì?' },
          { sp: 'Linh', fr: 'Professeure, comme ma mère. Et toi ?', en: 'A teacher, like my mother. And you?', vi: 'Giáo viên, giống mẹ mình. Còn cậu?' },
          { sp: 'Mei', fr: 'Vétérinaire, à cause de mon chat ! Mais maintenant, je rêve de travailler dans un musée.', en: 'A vet, because of my cat! But now I dream of working in a museum.', vi: 'Bác sĩ thú y, vì con mèo của mình! Nhưng bây giờ mình mơ được làm việc trong một bảo tàng.' }],
          glossary: [['la tour', L('the tower (block)', 'tòa tháp, cao ốc')], ['partout', L('everywhere', 'khắp nơi')], ['la nourriture', L('food', 'đồ ăn')], ['vétérinaire', L('vet', 'bác sĩ thú y')], ['à cause de', L('because of', 'vì, do')]] },
        mcq('w15d05-l-q1', 'listening', 'then-now', L('What floor did Mei live on in Shanghai?', 'Ở Thượng Hải Mei sống ở tầng mấy?'), ['The second', 'The twelfth', 'The twentieth'], 2, L('au vingtième étage.', 'au vingtième étage.'), { optionsVi: ['Tầng hai', 'Tầng mười hai', 'Tầng hai mươi'] }),
        mcq('w15d05-l-q2', 'listening', 'then-now', L('What has changed for Linh’s transport?', 'Phương tiện đi lại của Linh đã thay đổi thế nào?'), ['Motorbike before, bike now', 'Bike before, metro now', 'Car before, bike now'], 0, L('à moto… je n’ai plus de moto : j’ai un vélo.', 'à moto… je n’ai plus de moto : j’ai un vélo.'), { optionsVi: ['Trước đi xe máy, giờ đi xe đạp', 'Trước đi xe đạp, giờ đi tàu điện ngầm', 'Trước đi ô tô, giờ đi xe đạp'] }),
        mcq('w15d05-l-q3', 'listening', 'then-now', L('What new thing does Linh love in France?', 'Ở Pháp Linh mê món gì mới?'), ['Bread', 'Cheese', 'Wine'], 1, L('avant, je ne mangeais jamais de fromage. Maintenant, j’adore ça !', 'avant, je ne mangeais jamais de fromage. Maintenant, j’adore ça !'), { optionsVi: ['Bánh mì', 'Phô mai', 'Rượu vang'] }),
        mcq('w15d05-l-q4', 'listening', 'imparfait', L('What did Mei want to be as a child?', 'Hồi nhỏ Mei muốn làm nghề gì?'), ['A teacher', 'A vet', 'A museum guide'], 1, L('Vétérinaire, à cause de mon chat !', 'Vétérinaire, à cause de mon chat !'), { optionsVi: ['Giáo viên', 'Bác sĩ thú y', 'Hướng dẫn viên bảo tàng'] }),
        { id: 'w15d05-l-rep', kind: 'repeat', heading: L('Listen and repeat: then and now', 'Nghe và nhắc lại: xưa và nay'), items: [
          { fr: 'Avant, j’habitais à Hanoï.', ipa: 'a.vɑ̃ ʒa.bi.tɛ a a.nɔj' }, { fr: 'Maintenant, je n’ai plus de moto.', ipa: 'mɛ̃t.nɑ̃ ʒə ne ply d(ə) mɔ.to' },
          { fr: 'Tu cuisines toujours vietnamien ?', ipa: 'ty kɥi.zin tu.ʒuʁ vjɛt.na.mjɛ̃' }, { fr: 'Je voulais devenir professeure.', ipa: 'ʒə vu.lɛ də.və.niʁ pʁɔ.fɛ.sœʁ' }] },
      ],
    },
    {
      id: 'w15d05-speak', type: 'production', skill: 'speaking', minutes: { 45: 14, 60: 18 }, outcomes: ['o-then-now', 'o-ask-childhood'],
      title: L('Speaking: your life before and now', 'Nói: cuộc sống của bạn trước đây và bây giờ'),
      steps: [
        { id: 'w15d05-s1', kind: 'speak', skill: 'speaking', prompt: L('Compare your life before and now: home, transport, food (three sentences with avant / maintenant).', 'So sánh cuộc sống trước đây và bây giờ: nhà ở, đi lại, ăn uống (ba câu với avant / maintenant).'),
          question: 'Ta vie a beaucoup changé ?', reference: 'Oui ! Avant, j’habitais chez mes parents ; maintenant, j’habite seul. Avant, je prenais le bus ; maintenant, je vais au travail à vélo. Et je ne mange plus de riz tous les jours !' },
        { id: 'w15d05-s2', kind: 'speak', skill: 'speaking', prompt: L('Answer: what did you want to be as a child? And now?', 'Trả lời: hồi nhỏ bạn muốn làm nghề gì? Còn bây giờ?'),
          question: 'Quand tu étais petit, tu voulais devenir quoi ?', reference: 'Je voulais devenir pilote, comme Saint-Exupéry ! Maintenant, je rêve de travailler dans l’informatique.' },
        { id: 'w15d05-s3', kind: 'speak', skill: 'speaking', prompt: L('Ask a new friend two questions about their childhood.', 'Hỏi một người bạn mới hai câu về tuổi thơ của họ.'),
          question: 'À toi de poser des questions sur mon enfance !', reference: 'Tu habitais où quand tu étais petit ? Et qu’est-ce que tu faisais le week-end ?' },
        { id: 'w15d05-s4', kind: 'speak', skill: 'speaking', optional45: true, prompt: L('Say one thing you don’t do any more and one thing you still do.', 'Nói một việc bạn không làm nữa và một việc bạn vẫn làm.'),
          question: 'Et aujourd’hui, c’est différent ?', reference: 'Je ne regarde plus la télévision, mais je lis toujours beaucoup de bandes dessinées.' },
      ],
    },
    {
      id: 'w15d05-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 7, 60: 10 }, outcomes: ['o-then-now'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        mcq('w15d05-c1', 'grammar', 'then-now', L('Tu joues encore du piano ? — Non, …', 'Tu joues encore du piano ? — Non, …'), ['plus maintenant.', 'toujours.', 'déjà.'], 0, L('Non, plus maintenant. = No, not any more.', 'Non, plus maintenant. = Không, không còn nữa.')),
        text('w15d05-c2', 'grammar', 'then-now', L('Translate: “I don’t live in Hanoi any more.”', 'Dịch: “Tôi không sống ở Hà Nội nữa.”'), ['Je n’habite plus à Hanoï.', 'Je n’habite plus à Hanoi.'], L('ne… plus around habite.', 'ne… plus bao quanh habite.')),
        text('w15d05-c4', 'grammar', 'then-now', L('Complete with “still”: Tu habites ___ à Lyon ? — Oui, toujours.', 'Hoàn thành với “vẫn”: Tu habites ___ à Lyon ? — Oui, toujours.'), ['toujours', 'encore'], L('toujours or encore = still.', 'toujours hoặc encore = vẫn.'), { frame: 'Tu habites ___ à Lyon ?' }),
        mcq('w15d05-c3', 'grammar', 'imparfait', L('Quand elle était petite, elle … devenir vétérinaire.', 'Quand elle était petite, elle … devenir vétérinaire.'), ['voulait', 'veut', 'a voulu'], 0, L('Childhood dream: imparfait, elle voulait.', 'Ước mơ thời nhỏ: imparfait, elle voulait.')),
      ],
    },
  ],
};

day.provenance.created = '2026-11-30';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-11-30', by: 'Claude (AI acting as French teacher) + automated QA', notes: "An untaught verb (fumer), an imperative with a pronoun (Pose-moi) and an untaught structure (Qu’est-ce qui) replaced. The note on pareil overstated its informality; reworded. One exercise added (14 → 15). Checked: ne… plus and de after it, toujours / encore = still, je voulais devenir + job, Linh’s love of cheese and her motorbike in Hanoi." };

require('./_culture')(day);
module.exports = day;
