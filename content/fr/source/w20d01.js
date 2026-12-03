// Week 20 · Day 1 — The body; avoir mal à; être malade. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-tete', fr: 'tête', pos: 'noun', gender: 'f', article: 'la', plural: 'têtes', ipa: 'tɛt', en: 'head', vi: 'đầu',
    ex: { fr: 'J’ai mal à la tête.', en: 'I have a headache.', vi: 'Tôi đau đầu.' }, note: null },
  { id: 'v-ventre', fr: 'ventre', pos: 'noun', gender: 'm', article: 'le', plural: 'ventres', ipa: 'vɑ̃tʁ', en: 'stomach, belly', vi: 'bụng',
    ex: { fr: 'Trop de crêpes : j’ai mal au ventre !', en: 'Too many crêpes: I have a stomach ache!', vi: 'Ăn nhiều bánh crêpe quá: tôi đau bụng!' }, note: null },
  { id: 'v-gorge', fr: 'gorge', pos: 'noun', gender: 'f', article: 'la', plural: 'gorges', ipa: 'gɔʁʒ', en: 'throat', vi: 'họng',
    ex: { fr: 'Elle a mal à la gorge depuis hier.', en: 'Her throat has hurt since yesterday.', vi: 'Cô ấy đau họng từ hôm qua.' }, note: null },
  { id: 'v-dos', fr: 'dos', pos: 'noun', gender: 'm', article: 'le', plural: 'dos', ipa: 'do', en: 'back', vi: 'lưng',
    ex: { fr: 'Après le jardin, mon père a mal au dos.', en: 'After the garden, my father’s back hurts.', vi: 'Sau khi làm vườn, bố tôi đau lưng.' }, note: L('The final s is silent: [do].', 'Âm s cuối câm: [do].') },
  { id: 'v-bras', fr: 'bras', pos: 'noun', gender: 'm', article: 'le', plural: 'bras', ipa: 'bʁa', en: 'arm', vi: 'cánh tay',
    ex: { fr: 'Il porte sa valise sur le bras.', en: 'He carries his suitcase on his arm.', vi: 'Anh ấy xách va li trên tay.' }, note: L('Same spelling in the plural: les bras.', 'Số nhiều viết y hệt: les bras.') },
  { id: 'v-jambe', fr: 'jambe', pos: 'noun', gender: 'f', article: 'la', plural: 'jambes', ipa: 'ʒɑ̃b', en: 'leg', vi: 'chân (cẳng chân)',
    ex: { fr: 'Après le match, Nam a mal aux jambes.', en: 'After the match, Nam’s legs hurt.', vi: 'Sau trận đấu, Nam đau hai chân.' }, note: L('le pied (week 17) is at the end of la jambe!', 'le pied (tuần 17) nằm ở cuối la jambe!') },
  { id: 'v-main', fr: 'main', pos: 'noun', gender: 'f', article: 'la', plural: 'mains', ipa: 'mɛ̃', en: 'hand', vi: 'bàn tay',
    ex: { fr: 'On se lave les mains avant de manger.', en: 'We wash our hands before eating.', vi: 'Chúng ta rửa tay trước khi ăn.' }, note: L('Feminine, although it does not end in -e.', 'Giống cái, dù không kết thúc bằng -e.') },
  { id: 'v-oreille', fr: 'oreille', pos: 'noun', gender: 'f', article: 'l’', plural: 'oreilles', ipa: 'ɔ.ʁɛj', en: 'ear', vi: 'tai',
    ex: { fr: 'Le bébé a mal à l’oreille.', en: 'The baby has earache.', vi: 'Em bé bị đau tai.' }, note: null },
  { id: 'v-malade', fr: 'malade', pos: 'adjective', ipa: 'ma.lad', en: 'ill, sick', vi: 'ốm, bệnh',
    ex: { fr: 'Minh est malade : il reste au lit.', en: 'Minh is ill: he’s staying in bed.', vi: 'Minh bị ốm: cậu ấy nằm nghỉ trên giường.' }, note: L('Same form for a man or a woman. un / une malade = a sick person.', 'Cùng một dạng cho nam và nữ. un / une malade = người bệnh.') },
  { id: 'v-avoirmal', fr: 'avoir mal (à)', pos: 'phrase', ipa: 'a.vwaʁ mal', en: 'to hurt, to have a pain (in)', vi: 'đau, bị đau (ở)',
    ex: { fr: 'Où est-ce que tu as mal ? — J’ai mal au dos.', en: 'Where does it hurt? — My back hurts.', vi: 'Bạn đau ở đâu? — Tôi đau lưng.' }, note: L('With avoir, like avoir faim, avoir peur (week 16).', 'Dùng với avoir, như avoir faim, avoir peur (tuần 16).') },
];

const day = {
  ...meta(20, 1, 'a2', L('Ouch! The body and avoir mal', 'Ái! Cơ thể và avoir mal')),
  prerequisites: ['fr-a2-w19-d06'],
  outcomes: [
    { id: 'o-body-pain', ...L('Name the main parts of the body and say what hurts: j’ai mal à la tête, au ventre, aux jambes.', 'Gọi tên các bộ phận chính của cơ thể và nói chỗ đau: j’ai mal à la tête, au ventre, aux jambes.') },
    { id: 'o-say-ill', ...L('Say you are ill and since when: je suis malade depuis dimanche.', 'Nói bạn bị ốm và từ khi nào: je suis malade depuis dimanche.') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w20d01-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 6, 60: 8 }, outcomes: ['o-body-pain'],
      title: L('New words: the body', 'Từ mới: cơ thể'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w20d01-v-match', 'vocabulary', 'body', L('Match each word with its meaning.', 'Nối mỗi từ với nghĩa của nó.'),
          [['la tête', L('the head', 'đầu')], ['le ventre', L('the stomach', 'bụng')], ['la gorge', L('the throat', 'họng')],
           ['le dos', L('the back', 'lưng')], ['la jambe', L('the leg', 'chân')], ['la main', L('the hand', 'bàn tay')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w20d01-v-e1', 'vocabulary', 'body', L('You listen with your…', 'Bạn nghe bằng…'), ['oreilles', 'jambes', 'mains'], 0, L('les oreilles = the ears.', 'les oreilles = tai.')),
      ],
    },
    {
      id: 'w20d01-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 15, 60: 19 }, outcomes: ['o-body-pain', 'o-say-ill'],
      title: L('Grammar: j’ai mal au, à la, aux', 'Ngữ pháp: j’ai mal au, à la, aux'),
      grammarTopic: { id: 'g-avoir-mal', level: 'a2', title: L('avoir mal à + body part; être malade; depuis', 'avoir mal à + bộ phận cơ thể; être malade; depuis') },
      steps: [
        info('w20d01-g-i1', L('Pain speaks with à', 'Cơn đau nói bằng à'), [
          { t: 'objective', text: L('By the end of this lesson you can say exactly what hurts, and since when.', 'Cuối bài, bạn có thể nói chính xác chỗ đau, và đau từ khi nào.') },
          { t: 'p', text: L('French says “I have pain at the head”: avoir mal à + the body part, with the article. à + le → au, à + les → aux (week 9): j’ai mal au ventre, à la tête, à l’oreille, aux jambes. The body part keeps le / la / les — not mon / ma (like se brosser les dents, week 17).', 'Tiếng Pháp nói “tôi có cơn đau ở đầu”: avoir mal à + bộ phận cơ thể, kèm mạo từ. à + le → au, à + les → aux (tuần 9): j’ai mal au ventre, à la tête, à l’oreille, aux jambes. Bộ phận cơ thể giữ le / la / les — không dùng mon / ma (như se brosser les dents, tuần 17).') },
          { t: 'p', text: L('Being ill: je suis malade. Since when? depuis (week 12): Je suis malade depuis dimanche. J’ai mal à la gorge depuis deux jours. Getting better: ça va mieux (mieux, week 18!).', 'Bị ốm: je suis malade. Từ khi nào? depuis (tuần 12): Je suis malade depuis dimanche. J’ai mal à la gorge depuis deux jours. Đỡ hơn: ça va mieux (mieux, tuần 18!).') },
          { t: 'examples', rows: [
            ['J’ai mal à la tête depuis ce matin.', L('I have had a headache since this morning.', 'Tôi đau đầu từ sáng nay.')],
            ['Après le football, Nam a mal aux jambes.', L('After football, Nam’s legs hurt.', 'Sau khi đá bóng, Nam đau hai chân.')],
            ['Tu es malade ? — Oui, mais ça va mieux.', L('Are you ill? — Yes, but it’s getting better.', 'Bạn ốm à? — Ừ, nhưng đỡ hơn rồi.')]] },
          { t: 'compare', text: L('English says “my head hurts”; French says “I have pain at the head” — the body part comes last, with le / la / les.', 'Tiếng Anh nói “đầu tôi đau”; tiếng Pháp nói “tôi có cơn đau ở đầu” — bộ phận cơ thể đứng cuối, với le / la / les.') },
          { t: 'mistakes', rows: [
            ['J’ai mal à ma tête.', 'J’ai mal à la tête.', L('The article, not the possessive.', 'Dùng mạo từ, không dùng tính từ sở hữu.')],
            ['J’ai mal à le ventre.', 'J’ai mal au ventre.', L('à + le → au.', 'à + le → au.')],
            ['Je suis mal.', 'J’ai mal. / Je suis malade.', L('Pain: avoir mal. Illness: être malade.', 'Đau: avoir mal. Ốm: être malade.')]] },
        ]),
        mcq('w20d01-g-e1', 'grammar', 'health', L('J’ai mal … tête.', 'J’ai mal … tête.'), ['à la', 'au', 'à le'], 0, L('la tête → à la tête.', 'la tête → à la tête.')),
        text('w20d01-g-e2', 'grammar', 'health', L('Complete: Trop de gâteau ! J’ai mal ___ ventre.', 'Hoàn thành: Trop de gâteau ! J’ai mal ___ ventre.'), ['au'], L('à + le ventre → au ventre.', 'à + le ventre → au ventre.'), { frame: 'J’ai mal ___ ventre.' }),
        mcq('w20d01-g-e3', 'grammar', 'health', L('Après le match, il a mal … jambes.', 'Après le match, il a mal … jambes.'), ['aux', 'à les', 'à la'], 0, L('à + les → aux.', 'à + les → aux.')),
        text('w20d01-g-e4', 'grammar', 'health', L('Complete: Le bébé a mal ___ oreille.', 'Hoàn thành: Le bébé a mal ___ oreille.'), ['à l’'], L('Before a vowel: à l’oreille.', 'Trước nguyên âm: à l’oreille.'), { frame: 'Le bébé a mal ___ oreille.' }),
        mcq('w20d01-g-e5', 'grammar', 'health', L('Which sentence is correct?', 'Câu nào đúng?'), ['J’ai mal à ma gorge.', 'J’ai mal à la gorge.', 'Je suis mal à la gorge.'], 1, L('avoir mal à + article.', 'avoir mal à + mạo từ.')),
        mcq('w20d01-g-e6', 'grammar', 'health', L('Sofia est … depuis dimanche. (ill)', 'Sofia est … depuis dimanche. (ốm)'), ['malade', 'mal', 'mauvaise'], 0, L('Illness: être malade.', 'Ốm: être malade.')),
        text('w20d01-g-e7', 'grammar', 'health', L('Complete: J’ai mal à la gorge ___ deux jours. (since)', 'Hoàn thành: J’ai mal à la gorge ___ deux jours. (từ … nay)'), ['depuis'], L('depuis + duration (week 11).', 'depuis + khoảng thời gian (tuần 11).'), { frame: 'J’ai mal à la gorge ___ deux jours.' }),
        mcq('w20d01-g-e8', 'grammar', 'health', L('Hier, j’avais mal à la tête ; aujourd’hui, ça va …', 'Hier, j’avais mal à la tête ; aujourd’hui, ça va …'), ['meilleur', 'mieux', 'bien que'], 1, L('ça va mieux (week 18).', 'ça va mieux (tuần 18).')),
        order('w20d01-g-e9', 'grammar', 'health', L('Put the words in order: “My back has hurt since yesterday.”', 'Sắp xếp các từ: “Tôi đau lưng từ hôm qua.”'),
          ['J’ai', 'mal', 'au', 'dos', 'depuis', 'hier'], L('avoir mal au + depuis.', 'avoir mal au + depuis.'), ['dos', 'depuis', 'J’ai', 'hier', 'mal', 'au'], { alts: [['Depuis', 'hier', 'J’ai', 'mal', 'au', 'dos']] }),
      ],
    },
    {
      id: 'w20d01-listen', type: 'listening', skill: 'listening', minutes: { 45: 12, 60: 16 }, outcomes: ['o-say-ill'],
      title: L('Listening: who feels what?', 'Nghe: ai thấy thế nào?'),
      steps: [
        { id: 'w20d01-l-d1', kind: 'dialogue', heading: L('Le lundi des malades', 'Le lundi des malades'), context: L('Monday 8 March. Half the class looks tired — winter is not finished.', 'Thứ hai, ngày 8 tháng ba. Nửa lớp trông mệt mỏi — mùa đông chưa chịu hết.'), lines: [
          { sp: 'Mme Dubois', fr: 'Bonsoir à tous… Minh, ça va ? Vous avez l’air fatigué.', en: 'Good evening everyone… Minh, are you OK? You look tired.', vi: 'Chào cả lớp… Minh, em ổn không? Trông em có vẻ mệt.' },
          { sp: 'Minh', fr: 'Pas très bien… J’ai mal à la gorge depuis samedi, et ce matin, j’avais aussi mal à la tête.', en: 'Not great… My throat has hurt since Saturday, and this morning my head hurt too.', vi: 'Không khỏe lắm ạ… Em đau họng từ thứ bảy, và sáng nay còn đau cả đầu.' },
          { sp: 'Mme Dubois', fr: 'Et Anna n’est pas là ?', en: 'And Anna isn’t here?', vi: 'Còn Anna không đến à?' },
          { sp: 'Sofia', fr: 'Elle est malade : elle reste au lit aujourd’hui. À l’hôpital aussi, tout le monde a le même {{virus|a-virus}} cette semaine !', en: 'She’s ill: she’s staying in bed today. At the hospital too, everyone has the same virus this week!', vi: 'Chị ấy ốm: hôm nay chị ấy nằm nghỉ. Ở bệnh viện cũng vậy, tuần này ai cũng dính cùng một con vi rút!' },
          { sp: 'Linh', fr: 'Moi, ça va — mais après le week-end à Paris, j’avais mal aux jambes : nous avons marché pendant des heures !', en: 'I’m fine — but after the Paris weekend my legs hurt: we walked for hours!', vi: 'Em thì ổn — nhưng sau cuối tuần ở Paris, em đau hai chân: bọn em đi bộ hàng tiếng liền!' },
          { sp: 'Mme Dubois', fr: 'Bon. Minh, rentrez chez vous après le cours et reposez-vous. La santé d’abord !', en: 'Right. Minh, go home after class and rest. Health first!', vi: 'Được rồi. Minh, sau giờ học em về nhà nghỉ ngơi nhé. Sức khỏe trước đã!' }],
          glossary: [['le virus', L('the virus', 'vi rút')], ['la santé', L('health', 'sức khỏe')], ['rentrez chez vous', L('go home (rentrer, week 14)', 'về nhà đi (rentrer, tuần 14)')]] },
        mcq('w20d01-l-q1', 'listening', 'health', L('What hurts Minh, and since when?', 'Minh đau ở đâu, từ khi nào?'), ['His throat, since Saturday', 'His back, since this morning', 'His ear, since yesterday'], 0, L('J’ai mal à la gorge depuis samedi.', 'J’ai mal à la gorge depuis samedi.'), { optionsVi: ['Họng, từ thứ bảy', 'Lưng, từ sáng nay', 'Tai, từ hôm qua'] }),
        mcq('w20d01-l-q2', 'listening', 'health', L('Why is Anna absent?', 'Vì sao Anna vắng mặt?'), ['She is travelling', 'She is working', 'She is ill and staying in bed'], 2, L('Elle est malade : elle reste au lit.', 'Elle est malade : elle reste au lit.'), { optionsVi: ['Cô ấy đi xa', 'Cô ấy đi làm', 'Cô ấy ốm và nằm nghỉ'] }),
        mcq('w20d01-l-q3', 'listening', 'health', L('Why did Linh’s legs hurt?', 'Vì sao Linh đau chân?'), ['She is ill', 'She walked for hours in Paris', 'She played football'], 1, L('nous avons marché pendant des heures !', 'nous avons marché pendant des heures !'), { optionsVi: ['Cô ấy ốm', 'Cô ấy đi bộ hàng giờ ở Paris', 'Cô ấy đá bóng'] }),
        mcq('w20d01-l-q4', 'listening', 'health', L('Listen. Where does it hurt?', 'Nghe. Đau ở đâu?'), ['The head', 'The stomach', 'The back'], 1, L('mal au ventre.', 'mal au ventre.'), { audio: 'J’ai très mal au ventre depuis le dîner.', optionsVi: ['Đầu', 'Bụng', 'Lưng'] }),
        mcq('w20d01-l-q5', 'listening', 'health', L('Listen. Is she better?', 'Nghe. Cô ấy đỡ hơn chưa?'), ['Yes', 'No'], 0, L('ça va mieux.', 'ça va mieux.'), { audio: 'J’étais malade lundi, mais ça va mieux maintenant.', optionsVi: ['Rồi', 'Chưa'] }),
        dictation('w20d01-l-dict1', 'J’ai mal à la tête et à la gorge.', L('à la — twice, no contraction before la.', 'à la — hai lần, không rút gọn trước la.')),
      ],
    },
    {
      id: 'w20d01-produce', type: 'production', skill: 'writing', minutes: { 45: 7, 60: 9 }, outcomes: ['o-body-pain', 'o-say-ill'],
      title: L('Writing and speaking: how do you feel?', 'Viết và nói: bạn thấy thế nào?'),
      steps: [
        { id: 'w20d01-w1', kind: 'write', skill: 'writing',
          prompt: L('Write 4 sentences about aches (real or invented): what hurts and since when, after which activity, and whether it is getting better.', 'Viết 4 câu về những chỗ đau (thật hoặc tự nghĩ): đau ở đâu và từ khi nào, sau hoạt động nào, và đã đỡ hơn chưa.'),
          model: 'Depuis lundi, j’ai mal au dos — trop d’heures devant l’ordinateur ! Après le vélo de dimanche, j’avais aussi mal aux jambes. Ce matin, j’ai un peu mal à la tête. Mais ça va mieux ce soir !',
          hints: [{ re: "(?<![a-zà-ÿœ])mal (au|à la|à l['’]|aux) [a-zéèêâîôç]+", label: L('avoir mal à + body part.', 'Đã có avoir mal à + bộ phận.'), miss: L('Say what hurts: j’ai mal au dos…', 'Nói chỗ đau: j’ai mal au dos…') },
            { re: '(?<![a-zà-ÿœ])depuis(?![a-zà-ÿœ])', label: L('depuis.', 'Đã có depuis.'), miss: L('Say since when: depuis lundi…', 'Nói từ khi nào: depuis lundi…') },
            { re: '(?<![a-zà-ÿœ])mieux(?![a-zà-ÿœ])', label: L('ça va mieux.', 'Đã có ça va mieux.'), miss: L('End with ça va mieux (or not!).', 'Kết thúc bằng ça va mieux (hoặc chưa đỡ!).') }],
          checklist: [L('au / à la / à l’ / aux by gender and number.', 'au / à la / à l’ / aux theo giống và số.'), L('The article, never mon / ma, after avoir mal à.', 'Dùng mạo từ, không dùng mon / ma, sau avoir mal à.')] },
        { id: 'w20d01-s1', kind: 'speak', skill: 'speaking', optional45: true,
          prompt: L('A friend asks how you are. You are a little ill: say what hurts and since when.', 'Một người bạn hỏi thăm bạn. Bạn hơi ốm: nói chỗ đau và từ khi nào.'),
          question: 'Ça va ? Tu as l’air fatigué…', reference: 'Pas très bien : je suis un peu malade. J’ai mal à la gorge depuis hier soir, et ce matin, j’avais mal à la tête.' },
      ],
    },
    {
      id: 'w20d01-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 5, 60: 8 }, outcomes: ['o-body-pain'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        match('w20d01-c1', 'grammar', 'health', L('Match the pain with the body part.', 'Nối cơn đau với bộ phận cơ thể.'),
          [['mal au', L('ventre, dos, bras', 'ventre, dos, bras')], ['mal à la', L('tête, gorge, jambe', 'tête, gorge, jambe')], ['mal à l’', L('oreille', 'oreille')], ['mal aux', L('jambes, oreilles', 'jambes, oreilles')]],
          L('au (m), à la (f), à l’ (vowel), aux (plural).', 'au (giống đực), à la (giống cái), à l’ (nguyên âm), aux (số nhiều).')),
        text('w20d01-c2', 'grammar', 'health', L('Complete: Après le concert, Kenji a mal ___ mains !', 'Hoàn thành: Après le concert, Kenji a mal ___ mains !'), ['aux'], L('les mains → aux mains.', 'les mains → aux mains.'), { frame: 'Après le concert, Kenji a mal ___ mains !' }),
        mcq('w20d01-c3', 'grammar', 'reflexives', L('Review from week 17: Avant de manger, on … les mains.', 'Ôn tuần 17: Avant de manger, on … les mains.'), ['lave', 'se lave', 'se lavent'], 1, L('on se lave les mains.', 'on se lave les mains.')),
      ],
    },
  ],
};

day.provenance.created = '2026-11-30';

day.provenance.created = '2026-11-30';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-11-30', by: 'Claude (AI acting as French teacher) + automated QA', notes: "Checked the avoir mal à contractions against week 9, the article-not-possessive rule against se brosser les dents (week 17), and the avoir mal / être malade split. Answers rebalanced (67% in one slot). Nam's football and Linh's Paris walking match the character sheet." };

require('./_culture')(day);
module.exports = day;
