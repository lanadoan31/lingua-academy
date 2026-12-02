// Week 28 · Day 5 — Speaking: negotiating with conditions; the 8 May picnic plan. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-refuser', fr: 'refuser', pos: 'verb', ipa: 'ʁə.fy.ze', en: 'to refuse', vi: 'từ chối',
    ex: { fr: 'Elle refuse poliment, avec une raison.', en: 'She refuses politely, with a reason.', vi: 'Cô ấy từ chối một cách lịch sự, kèm lý do.' }, note: L('refuser de + infinitive; the opposite of accepter (week 11).', 'refuser de + nguyên mẫu; trái nghĩa với accepter (tuần 11).') },
  { id: 'v-pique-nique', fr: 'pique-nique', pos: 'noun', gender: 'm', article: 'le', plural: 'pique-niques', ipa: 'pik.nik', en: 'picnic', vi: 'buổi dã ngoại',
    ex: { fr: 'S’il fait beau, pique-nique au parc !', en: 'If the weather is fine, picnic in the park!', vi: 'Nếu trời đẹp, dã ngoại ở công viên!' }, note: L('You lived one at the Tête d’Or in March (week 22) — now you have the word.', 'Bạn đã trải qua một buổi ở Tête d’Or hồi tháng ba (tuần 22) — giờ bạn có từ này.') },
  { id: 'v-victoire', fr: 'victoire', pos: 'noun', gender: 'f', article: 'la', plural: 'victoires', ipa: 'vik.twaʁ', en: 'victory', vi: 'chiến thắng',
    ex: { fr: 'Le 8 mai, la France fête la victoire de 1945.', en: 'On 8 May, France celebrates the 1945 victory.', vi: 'Ngày 8 tháng năm, nước Pháp kỷ niệm chiến thắng năm 1945.' }, note: null },
  { id: 'v-guerre', fr: 'guerre', pos: 'noun', gender: 'f', article: 'la', plural: 'guerres', ipa: 'ɡɛʁ', en: 'war', vi: 'chiến tranh',
    ex: { fr: 'En 1945, la guerre a fini en Europe.', en: 'In 1945, the war ended in Europe.', vi: 'Năm 1945, chiến tranh kết thúc ở châu Âu.' }, note: null },
  { id: 'v-paix', fr: 'paix', pos: 'noun', gender: 'f', article: 'la', plural: 'paix', ipa: 'pɛ', en: 'peace', vi: 'hòa bình',
    ex: { fr: 'Après la guerre, la paix.', en: 'After war, peace.', vi: 'Sau chiến tranh là hòa bình.' }, note: L('Same spelling in the plural; the x is silent.', 'Số nhiều viết y hệt; chữ x câm.') },
  { id: 'v-changer-davis', fr: 'changer d’avis', pos: 'phrase', ipa: 'ʃɑ̃.ʒe da.vi', en: 'to change one’s mind', vi: 'đổi ý',
    ex: { fr: 'Tu peux changer d’avis — mais dis-le vite !', en: 'You can change your mind — but say it quickly!', vi: 'Bạn có thể đổi ý — nhưng hãy nói sớm!' }, note: L('changer (week 15) + l’avis (week 13): a new tool from old parts.', 'changer (tuần 15) + l’avis (tuần 13): công cụ mới từ linh kiện cũ.') },
];

const day = {
  ...meta(28, 5, 'b1', L('Yes, no, only if: negotiating plans', 'Có, không, chỉ khi: thương lượng kế hoạch')),
  prerequisites: ['fr-b1-w28-d04'],
  outcomes: [
    { id: 'o-negotiate', ...L('Propose, accept with a condition, refuse politely with a reason and a counter-proposal.', 'Đề xuất, nhận lời kèm điều kiện, từ chối lịch sự kèm lý do và đề xuất khác.') },
    { id: 'o-conditions-speech', ...L('Use both si machines naturally in conversation (s’il pleut… nous resterons; si on faisait… ?).', 'Dùng tự nhiên cả hai cỗ máy si trong hội thoại (s’il pleut… nous resterons; si on faisait… ?).') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w28d05-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 6, 60: 8 }, outcomes: ['o-negotiate'],
      title: L('New words: a holiday Saturday', 'Từ mới: một thứ bảy nghỉ lễ'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w28d05-v-match', 'vocabulary', 'traditions', L('Match each word with its meaning.', 'Nối mỗi từ với nghĩa của nó.'),
          [['refuser', L('to refuse', 'từ chối')], ['le pique-nique', L('the picnic', 'buổi dã ngoại')], ['la victoire', L('the victory', 'chiến thắng')],
           ['la guerre', L('the war', 'chiến tranh')], ['la paix', L('peace', 'hòa bình')], ['changer d’avis', L('to change one’s mind', 'đổi ý')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w28d05-v-e1', 'vocabulary', 'traditions', L('Le 8 mai 1945, la guerre a fini en Europe : c’est la fête de la…', 'Ngày 8 tháng năm 1945, chiến tranh kết thúc ở châu Âu: đó là ngày lễ của…'), ['victoire', 'musique', 'rentrée'], 0, L('la fête de la Victoire — un jour férié.', 'la fête de la Victoire — một ngày nghỉ lễ.')),
      ],
    },
    {
      id: 'w28d05-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 8, 60: 11 }, outcomes: ['o-negotiate'],
      title: L('Grammar: the negotiator’s four moves', 'Ngữ pháp: bốn nước đi của người thương lượng'),
      grammarTopic: { id: 'g-negotiate-conditions', level: 'b1', title: L('Negotiating with conditions: proposing, accepting, refusing', 'Thương lượng với điều kiện: đề xuất, nhận lời, từ chối') },
      steps: [
        info('w28d05-g-i1', L('Propose, accept, condition, refuse', 'Đề xuất, nhận lời, ra điều kiện, từ chối'), [
          { t: 'table', head: [L('Move', 'Nước đi'), L('Tools', 'Công cụ'), L('Example', 'Ví dụ')], rows: [
            [L('propose', 'đề xuất'), 'Et si on… ? · On pourrait…', 'Et si on faisait un pique-nique demain ?'],
            [L('accept', 'nhận lời'), 'Bonne idée ! · Avec plaisir !', 'Avec plaisir — je ferai un gâteau.'],
            [L('accept with a condition', 'nhận lời kèm điều kiện'), 'D’accord, mais si… · à une condition :', 'D’accord, mais s’il pleut, nous resterons chez Léa.'],
            [L('refuse politely', 'từ chối lịch sự'), 'Désolé(e), je ne peux pas + raison + autre idée', 'Désolée, je travaille samedi. Et si on mangeait dimanche ?']] },
          { t: 'tip', text: L('A polite refusal has three parts: the no, the reason, the counter-proposal. And anyone may change their mind — tu peux changer d’avis ! — as long as they say it early.', 'Một lời từ chối lịch sự có ba phần: lời từ chối, lý do, đề xuất khác. Và ai cũng có thể đổi ý — tu peux changer d’avis! — miễn là nói sớm.') },
        ]),
        mcq('w28d05-g-e1', 'grammar', 'si-clauses', L('Accepter avec condition : « D’accord, mais … pleut, plan B chez Léa ! »', 'Nhận lời kèm điều kiện: « D’accord, mais … pleut, plan B chez Léa ! »'), ['si il', 's’il', 'si'], 1, L('si + il → s’il pleut.', 'si + il → s’il pleut.')),
        mcq('w28d05-g-e2', 'grammar', 'polite-phrases', L('Le refus poli complet :', 'Lời từ chối lịch sự đầy đủ:'), ['Non.', 'Je refuse, c’est tout.', 'Désolée, je travaille samedi. Et si on mangeait dimanche ?'], 2, L('No + reason + counter-proposal.', 'Từ chối + lý do + đề xuất khác.')),
        text('w28d05-g-e3', 'grammar', 'si-clauses', L('Complete with faire: Et si on ___ le pique-nique près du lac ? (imparfait)', 'Hoàn thành với faire: Et si on ___ le pique-nique près du lac ? (imparfait)'), ['faisait'], L('Et si on faisait… ? — the friendly proposal.', 'Et si on faisait… ? — lời đề xuất thân thiện.'), { frame: 'Et si on ___ le pique-nique près du lac ?' }),
        mcq('w28d05-g-e4', 'grammar', 'si-clauses', L('« J’accepte, à une condition : je choisis les fromages ! » — Karim…', '« J’accepte, à une condition : je choisis les fromages ! » — Karim…'), ['refuses', 'accepts with a condition', 'changes his mind'], 1, L('à une condition : the negotiator’s classic.', 'à une condition: nước đi kinh điển của người thương lượng.'), { optionsVi: ['từ chối', 'nhận lời kèm điều kiện', 'đổi ý'] }),
      ],
    },
    {
      id: 'w28d05-pron', type: 'pronunciation', skill: 'pronunciation', minutes: { 45: 7, 60: 9 }, outcomes: ['o-conditions-speech'],
      title: L('Pronunciation: pleut, pleuvait; peux, pouvais', 'Phát âm: pleut, pleuvait; peux, pouvais'),
      steps: [
        info('w28d05-p-i1', L('Short real, long imagined', 'Thật thì ngắn, tưởng tượng thì dài'), [
          { t: 'p', text: L('The real machine is short, the imagined one grows a syllable: s’il pleut [plø] / s’il pleuvait [plø.vɛ] · si tu peux [pø] / si tu pouvais [pu.vɛ] · on fera [fə.ʁa] / on ferait [fə.ʁɛ]. Say each pair aloud three times, faster each time.', 'Cỗ máy thật thì ngắn, cỗ máy tưởng tượng mọc thêm một âm tiết: s’il pleut [plø] / s’il pleuvait [plø.vɛ] · si tu peux [pø] / si tu pouvais [pu.vɛ] · on fera [fə.ʁa] / on ferait [fə.ʁɛ]. Đọc to mỗi cặp ba lần, mỗi lần nhanh hơn.') },
        ]),
        mcq('w28d05-p-e1', 'pronunciation', 'si-clauses', L('Listen. Which do you hear?', 'Nghe. Bạn nghe thấy dạng nào?'), ['s’il pleut', 's’il pleuvait'], 0, L('[plø]: one syllable — pleut.', '[plø]: một âm tiết — pleut.'), { audio: 'S’il pleut demain, nous resterons chez Léa.' }),
        mcq('w28d05-p-e2', 'pronunciation', 'si-clauses', L('Listen. Which do you hear?', 'Nghe. Bạn nghe thấy dạng nào?'), ['si tu peux', 'si tu pouvais'], 1, L('[pu.vɛ]: pouvais, two syllables.', '[pu.vɛ]: pouvais, hai âm tiết.'), { audio: 'Si tu pouvais venir, la fête serait parfaite.' }),
        mcq('w28d05-p-e3', 'pronunciation', 'si-clauses', L('Listen. Which result do you hear?', 'Nghe. Bạn nghe thấy kết quả nào?'), ['on fera', 'on ferait'], 1, L('[fə.ʁɛ]: ferait — the imagined result.', '[fə.ʁɛ]: ferait — kết quả tưởng tượng.'), { audio: 'Sans le travail, on ferait ça tous les jours.' }),
        dictation('w28d05-p-dict1', 'S’il pleut samedi, nous resterons chez Léa.', L('Plan B, in one sentence.', 'Kế hoạch B, trong một câu.')),
      ],
    },
    {
      id: 'w28d05-speak', type: 'speaking', skill: 'speaking', minutes: { 45: 18, 60: 24 }, outcomes: ['o-negotiate', 'o-conditions-speech'],
      title: L('Speaking: the picnic negotiation', 'Nói: thương lượng buổi dã ngoại'),
      steps: [
        { id: 'w28d05-l-d1', kind: 'dialogue', heading: L('Les messages du vendredi soir', 'Những tin nhắn tối thứ sáu'), context: L('Friday 7 May. Tomorrow is a holiday Saturday — the group’s voice messages fly back and forth.', 'Thứ sáu, ngày 7 tháng năm. Mai là thứ bảy nghỉ lễ — tin nhắn thoại của cả nhóm bay qua bay lại.'), lines: [
          { sp: 'Léa', fr: 'Demain, c’est férié — la fête de la Victoire ! Et si on faisait un pique-nique à la Tête d’Or ? S’il pleut, plan B : chez moi, comme en mars.', en: 'Tomorrow is a public holiday — Victory day! How about a picnic at the Tête d’Or? If it rains, plan B: at my place, like in March.', vi: 'Mai là ngày nghỉ lễ — lễ Chiến thắng! Hay là mình dã ngoại ở Tête d’Or? Nếu mưa, kế hoạch B: ở nhà mình, như hồi tháng ba.' },
          { sp: 'Hugo', fr: 'La météo confirme : grand soleil, vingt-deux degrés. Mais attention — demain, presque tous les magasins seront fermés. Donc, achetez le pain ce soir !', en: 'The forecast confirms: bright sun, twenty-two degrees. But careful — tomorrow almost all the shops will be closed. So buy the bread tonight!', vi: 'Dự báo xác nhận: nắng to, hai mươi hai độ. Nhưng chú ý — mai gần như mọi cửa hàng đều đóng. Nên tối nay hãy mua bánh mì!' },
          { sp: 'Mei', fr: 'Bonne idée ! Et si on invitait Omar et Yuki ? Yuki n’a jamais fait de pique-nique à la française.', en: 'Good idea! How about we invited Omar and Yuki? Yuki has never had a French-style picnic.', vi: 'Ý hay! Hay là mình mời Omar và Yuki? Yuki chưa bao giờ dã ngoại kiểu Pháp.' },
          { sp: 'Karim', fr: 'J’accepte — à une condition : je choisis les fromages ! Et je refuse une seule chose : la pluie.', en: 'I accept — on one condition: I choose the cheeses! And I refuse only one thing: rain.', vi: 'Mình nhận lời — với một điều kiện: mình chọn phô mai! Và mình chỉ từ chối một thứ: mưa.' },
          { sp: 'Linh', fr: 'Alors c’est confirmé — et personne ne change d’avis ! Rendez-vous demain à midi, près du lac.', en: 'Then it’s confirmed — and nobody changes their mind! Meeting tomorrow at noon, by the lake.', vi: 'Vậy là chốt — và không ai được đổi ý! Hẹn mai giữa trưa, cạnh hồ.' }],
          glossary: [['la fête de la Victoire', L('Victory day (8 May 1945) — a public holiday', 'lễ Chiến thắng (8 tháng năm 1945) — ngày nghỉ lễ')], ['à la française', L('French-style', 'kiểu Pháp')]] },
        mcq('w28d05-l-q1', 'listening', 'si-clauses', L('What is plan B?', 'Kế hoạch B là gì?'), ['Cancel the picnic', 'At Léa’s, if it rains', 'The cinema'], 1, L('S’il pleut, plan B : chez moi.', 'S’il pleut, plan B : chez moi.'), { optionsVi: ['Bỏ buổi dã ngoại', 'Ở nhà Léa, nếu trời mưa', 'Đi xem phim'] }),
        mcq('w28d05-l-q2', 'listening', 'traditions', L('Why buy the bread tonight?', 'Vì sao phải mua bánh mì tối nay?'), ['It is cheaper', 'Hugo works tomorrow', 'Almost all shops will be closed on the holiday'], 2, L('demain, presque tous les magasins seront fermés.', 'demain, presque tous les magasins seront fermés.'), { optionsVi: ['Rẻ hơn', 'Hugo đi làm ngày mai', 'Gần như mọi cửa hàng đóng cửa ngày lễ'] }),
        mcq('w28d05-l-q3', 'listening', 'si-clauses', L('What is Karim’s condition?', 'Điều kiện của Karim là gì?'), ['He chooses the cheeses', 'He stays home if it is cold', 'He brings his parents'], 0, L('à une condition : je choisis les fromages !', 'à une condition : je choisis les fromages !'), { optionsVi: ['Anh ấy chọn phô mai', 'Anh ấy ở nhà nếu trời lạnh', 'Anh ấy đưa bố mẹ đến'] }),
        { id: 'w28d05-s1', kind: 'speak', skill: 'speaking',
          prompt: L('Propose a weekend plan aloud with BOTH machines: Et si on… ? for the idea, then s’il pleut / s’il fait beau + futur for the two versions.', 'Đề xuất to một kế hoạch cuối tuần với CẢ HAI cỗ máy: Et si on… ? cho ý tưởng, rồi s’il pleut / s’il fait beau + futur cho hai phương án.'),
          question: 'Alors, on fait quoi ce week-end ?', reference: 'Et si on faisait un pique-nique au parc ? S’il fait beau, nous mangerons près du lac, et je ferai un gâteau. S’il pleut, nous resterons chez moi — films et chocolat chaud !' },
        { id: 'w28d05-s2', kind: 'speak', skill: 'speaking',
          prompt: L('Refuse an invitation politely, in three moves: the no, the reason, the counter-proposal.', 'Từ chối một lời mời lịch sự, theo ba bước: từ chối, lý do, đề xuất khác.'),
          question: 'On va au cinéma ce soir — tu viens ?', reference: 'Désolée, je ne peux pas ce soir : je travaille tôt demain. Mais si tu es libre dimanche, on pourrait aller au cinéma l’après-midi ? Je t’invite !' },
        { id: 'w28d05-s3', kind: 'speak', skill: 'speaking',
          prompt: L('June oral practice: answer aloud — « Si vous pouviez changer une chose dans votre ville, qu’est-ce que vous changeriez ? » Three sentences with a reason.', 'Luyện thi nói tháng sáu: trả lời to — « Si vous pouviez changer une chose dans votre ville, qu’est-ce que vous changeriez ? » Ba câu kèm lý do.'),
          question: 'Si vous pouviez changer une chose dans votre ville, qu’est-ce que vous changeriez ?', reference: 'Si je pouvais changer une chose, il y aurait moins de voitures dans le centre. Grâce à ça, on marcherait plus et on respirerait mieux. Et il y aurait des tables de café dans toutes les rues — ce serait une ville plus douce.' },
        { id: 'w28d05-s4', kind: 'speak', skill: 'speaking', optional45: true,
          prompt: L('Accept an invitation — but with one condition (à une condition : …).', 'Nhận một lời mời — nhưng kèm một điều kiện (à une condition : …).'),
          question: 'Tu viens au pique-nique demain ?', reference: 'Avec plaisir ! Mais à une condition : si je viens, je choisis la musique. Et s’il pleut, on garde le plan B — chez Léa, au chaud !' },
      ],
    },
    {
      id: 'w28d05-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 6, 60: 8 }, outcomes: ['o-negotiate'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        mcq('w28d05-c1', 'vocabulary', 'traditions', L('Après la guerre, la… — et après le 8 mai, le pique-nique !', 'Sau chiến tranh là… — và sau ngày 8 tháng năm là buổi dã ngoại!'), ['paix', 'victoire', 'météo'], 0, L('la paix — peace.', 'la paix — hòa bình.')),
        text('w28d05-c2', 'grammar', 'si-clauses', L('Complete with rester: S’il pleut, nous ___ chez Léa. (futur)', 'Hoàn thành với rester: S’il pleut, nous ___ chez Léa. (futur)'), ['resterons'], L('Real machine: s’il pleut → resterons.', 'Cỗ máy thật: s’il pleut → resterons.'), { frame: 'S’il pleut, nous ___ chez Léa.' }),
        mcq('w28d05-c3', 'grammar', 'connectors', L('Review from day 4: … à Hugo et à sa météo, le groupe a acheté le pain ce soir.', 'Ôn ngày 4: … à Hugo et à sa météo, le groupe a acheté le pain ce soir.'), ['Grâce', 'À cause', 'Selon'], 0, L('Positive cause → grâce à Hugo.', 'Nguyên nhân tích cực → grâce à Hugo.')),
      ],
    },
  ],
};

day.provenance.created = '2026-12-01';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-12-01', by: 'Claude (AI acting as French teacher) + automated QA', notes: "Hủy (not in the Vietnamese dictionary, caught once before in week 19) replaced with Bỏ. The polite-refusal formula is taught as no + reason + counter-proposal. The picnic scene reuses the week-22 plan-B canon (chez Léa) and Hugo's weatherman role; 8 May 1945 facts are real. Answer positions rebalanced from 67%." };

require('./_culture')(day);
module.exports = day;
