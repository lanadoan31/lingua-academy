// Week 27 · Day 5 — Speaking: polite requests and suggestions; the Grenoble plan; muguet for tomorrow. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-proposer', fr: 'proposer', pos: 'verb', ipa: 'pʁɔ.po.ze', en: 'to suggest, to offer', vi: 'đề nghị, gợi ý',
    ex: { fr: 'Bastien propose un voyage à Grenoble.', en: 'Bastien suggests a trip to Grenoble.', vi: 'Bastien đề nghị một chuyến đi Grenoble.' }, note: L('proposer de + infinitive: il propose de partir en juin.', 'proposer de + nguyên mẫu: il propose de partir en juin.') },
  { id: 'v-fleur', fr: 'fleur', pos: 'noun', gender: 'f', article: 'la', plural: 'fleurs', ipa: 'flœʁ', en: 'flower', vi: 'bông hoa',
    ex: { fr: 'Quelles fleurs est-ce qu’on offre en France ?', en: 'Which flowers do people give in France?', vi: 'Ở Pháp người ta tặng những loại hoa nào?' }, note: null },
  { id: 'v-muguet', fr: 'muguet', pos: 'noun', gender: 'm', article: 'le', plural: 'muguets', ipa: 'my.ɡɛ', en: 'lily of the valley', vi: 'hoa linh lan',
    ex: { fr: 'Le 1er mai, on offre du muguet.', en: 'On 1 May, people give lily of the valley.', vi: 'Ngày 1 tháng năm, người ta tặng hoa linh lan.' }, note: L('The flower of the fête du Travail (1 May).', 'Loài hoa của fête du Travail (ngày 1 tháng năm).') },
  { id: 'v-fleuriste', fr: 'fleuriste', pos: 'noun', gender: 'mf', article: 'le', plural: 'fleuristes', ipa: 'flœ.ʁist', en: 'florist (le fleuriste, la fleuriste)', vi: 'người bán hoa (le fleuriste, la fleuriste)',
    ex: { fr: 'La fleuriste prépare des brins de muguet.', en: 'The florist is preparing sprigs of lily of the valley.', vi: 'Cô bán hoa đang chuẩn bị những nhành linh lan.' }, note: L('Same word for men and women: le / la fleuriste.', 'Nam nữ dùng cùng một từ: le / la fleuriste.') },
  { id: 'v-brin', fr: 'brin', pos: 'noun', gender: 'm', article: 'le', plural: 'brins', ipa: 'bʁɛ̃', en: 'sprig', vi: 'nhành, cọng',
    ex: { fr: 'Un brin de muguet pour vous !', en: 'A sprig of lily of the valley for you!', vi: 'Một nhành linh lan tặng bạn!' }, note: null },
  { id: 'v-vendre', fr: 'vendre', pos: 'verb', ipa: 'vɑ̃dʁ', en: 'to sell', vi: 'bán',
    ex: { fr: 'Le 1er mai, tout le monde peut vendre du muguet dans la rue.', en: 'On 1 May, anyone may sell lily of the valley in the street.', vi: 'Ngày 1 tháng năm, ai cũng được bán hoa linh lan trên phố.' }, note: L('Like attendre and répondre: je vends, il vend, participle vendu.', 'Chia như attendre và répondre: je vends, il vend, phân từ vendu.') },
  { id: 'v-porter-bonheur', fr: 'porter bonheur', pos: 'phrase', ipa: 'pɔʁ.te bɔ.nœʁ', en: 'to bring good luck', vi: 'mang lại may mắn',
    ex: { fr: 'Le muguet porte bonheur.', en: 'Lily of the valley brings good luck.', vi: 'Hoa linh lan mang lại may mắn.' }, note: L('porter (week 10) + bonheur (week 21): a ready-made little spell.', 'porter (tuần 10) + bonheur (tuần 21): một câu thần chú nhỏ có sẵn.') },
];

const day = {
  ...meta(27, 5, 'b1', L('Could you…? Polite requests and plans', 'Bạn có thể…? Lời đề nghị lịch sự và kế hoạch')),
  prerequisites: ['fr-b1-w27-d04'],
  outcomes: [
    { id: 'o-polite-requests', ...L('Ask politely for things and favours: tu pourrais…, vous pourriez…, est-ce que je pourrais… ?', 'Hỏi xin và nhờ vả một cách lịch sự: tu pourrais…, vous pourriez…, est-ce que je pourrais… ?') },
    { id: 'o-suggestions', ...L('Make and answer suggestions: on pourrait…, ce serait parfait, désolé, je ne peux pas.', 'Đưa ra và đáp lại gợi ý: on pourrait…, ce serait parfait, désolé, je ne peux pas.') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w27d05-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 6, 60: 8 }, outcomes: ['o-suggestions'],
      title: L('New words: a flower for tomorrow', 'Từ mới: một bông hoa cho ngày mai'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w27d05-v-match', 'vocabulary', 'traditions', L('Match each word with its meaning.', 'Nối mỗi từ với nghĩa của nó.'),
          [['proposer', L('to suggest', 'đề nghị')], ['la fleur', L('the flower', 'bông hoa')], ['le muguet', L('lily of the valley', 'hoa linh lan')],
           ['le fleuriste', L('the florist', 'người bán hoa')], ['le brin', L('the sprig', 'nhành hoa')], ['vendre', L('to sell', 'bán')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w27d05-v-e1', 'vocabulary', 'traditions', L('Le 1er mai, on offre un brin de muguet parce qu’il…', 'Ngày 1 tháng năm, người ta tặng một nhành linh lan vì nó…'), ['coûte très cher', 'porte bonheur', 'sent le café'], 1, L('Le muguet porte bonheur — that is the whole tradition.', 'Le muguet porte bonheur — cả truyền thống nằm ở đó.')),
      ],
    },
    {
      id: 'w27d05-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 8, 60: 11 }, outcomes: ['o-polite-requests', 'o-suggestions'],
      title: L('Grammar: asking without pushing', 'Ngữ pháp: hỏi mà không ép'),
      grammarTopic: { id: 'g-polite-requests', level: 'b1', title: L('Polite requests and suggestions with the conditionnel', 'Lời đề nghị lịch sự và gợi ý với conditionnel') },
      steps: [
        info('w27d05-g-i1', L('The three polite questions', 'Ba câu hỏi lịch sự'), [
          { t: 'table', head: [L('To…', 'Để…'), L('Say', 'Hãy nói'), L('Example', 'Ví dụ')], rows: [
            [L('ask a friend a favour', 'nhờ một người bạn'), 'Tu pourrais + infinitif ?', 'Tu pourrais m’aider samedi ?'],
            [L('ask a stranger or staff', 'nhờ người lạ hoặc nhân viên'), 'Vous pourriez + infinitif ?', 'Vous pourriez répéter, s’il vous plaît ?'],
            [L('ask for permission', 'xin phép'), 'Est-ce que je pourrais + infinitif ?', 'Est-ce que je pourrais ouvrir la fenêtre ?'],
            [L('suggest a group plan', 'gợi ý kế hoạch chung'), 'On pourrait + infinitif.', 'On pourrait partir le 26 juin.'],
            [L('dream the result', 'mơ về kết quả'), 'Ce serait + adjectif.', 'Ce serait parfait pour tout le monde !']] },
          { t: 'p', text: L('Answers you already own: Avec plaisir ! · Bonne idée ! · Désolé(e), je ne peux pas (week 11). A polite refusal deserves a reason: …, je travaille ce jour-là.', 'Những câu trả lời bạn đã có: Avec plaisir ! · Bonne idée ! · Désolé(e), je ne peux pas (tuần 11). Một lời từ chối lịch sự nên kèm lý do: …, je travaille ce jour-là.') },
          { t: 'tip', text: L('Mind the r: tu pourrais (request, now) vs tu pouvais (imparfait, past). The conditional always keeps the futur’s r.', 'Chú ý chữ r: tu pourrais (đề nghị, bây giờ) và tu pouvais (imparfait, quá khứ). Conditionnel luôn giữ chữ r của futur.') },
        ]),
        mcq('w27d05-g-e1', 'grammar', 'polite-phrases', L('À une amie : « Tu … garder mon sac deux minutes ? »', 'Với một người bạn: « Tu … garder mon sac deux phút? »'), ['pourrais', 'pouvais', 'pourras'], 0, L('pourrais: the polite r-form.', 'pourrais: dạng lịch sự có chữ r.')),
        text('w27d05-g-e2', 'grammar', 'polite-phrases', L('Complete with pouvoir: Est-ce que je ___ ouvrir la fenêtre ? (conditionnel)', 'Hoàn thành với pouvoir: Est-ce que je ___ ouvrir la fenêtre ? (conditionnel)'), ['pourrais'], L('Asking permission: est-ce que je pourrais… ?', 'Xin phép: est-ce que je pourrais… ?'), { frame: 'Est-ce que je ___ ouvrir la fenêtre ?' }),
        mcq('w27d05-g-e3', 'grammar', 'plans', L('Pour proposer un plan au groupe :', 'Để gợi ý một kế hoạch cho cả nhóm:'), ['On doit partir le 26 juin.', 'On pourrait partir le 26 juin.', 'Partez le 26 juin !'], 1, L('on pourrait = a suggestion, open to discussion.', 'on pourrait = một gợi ý, còn bàn được.')),
        order('w27d05-g-e4', 'grammar', 'polite-phrases', L('Put the words in order: “Could you (vous) repeat, please?”', 'Sắp xếp các từ: “Anh/chị có thể nhắc lại không ạ?”'),
          ['Vous', 'pourriez', 'répéter,', 's’il', 'vous', 'plaît', '?'], L('vous pourriez + infinitive + s’il vous plaît.', 'vous pourriez + nguyên mẫu + s’il vous plaît.'), ['répéter,', 'Vous', 'plaît', 's’il', 'pourriez', 'vous', '?']),
      ],
    },
    {
      id: 'w27d05-pron', type: 'pronunciation', skill: 'pronunciation', minutes: { 45: 7, 60: 9 }, outcomes: ['o-polite-requests'],
      title: L('Pronunciation: the little [j] of nous and vous', 'Phát âm: âm [j] nhỏ của nous và vous'),
      steps: [
        info('w27d05-p-i1', L('pourrons / pourrions, voudrez / voudriez', 'pourrons / pourrions, voudrez / voudriez'), [
          { t: 'p', text: L('The nous and vous conditionals hide a tiny [j]: nous pourrons [pu.ʁɔ̃] → nous pourrions [pu.ʁjɔ̃]; vous voudrez [vu.dʁe] → vous voudriez [vu.dʁi.je]. Say the ladder slowly: pourrons · pourrions · voudrez · voudriez — the [j] is the politeness itself!', 'Conditionnel của nous và vous giấu một âm [j] nhỏ: nous pourrons [pu.ʁɔ̃] → nous pourrions [pu.ʁjɔ̃]; vous voudrez [vu.dʁe] → vous voudriez [vu.dʁi.je]. Đọc chậm chuỗi: pourrons · pourrions · voudrez · voudriez — âm [j] chính là sự lịch sự!') },
        ]),
        mcq('w27d05-p-e1', 'pronunciation', 'polite-phrases', L('Listen. Which do you hear?', 'Nghe. Bạn nghe thấy dạng nào?'), ['Nous pourrons venir.', 'Nous pourrions venir.'], 1, L('[pu.ʁjɔ̃]: the [j] slipped in — conditionnel.', '[pu.ʁjɔ̃]: có âm [j] — conditionnel.'), { audio: 'Nous pourrions venir.' }),
        mcq('w27d05-p-e2', 'pronunciation', 'polite-phrases', L('Listen. Which do you hear?', 'Nghe. Bạn nghe thấy dạng nào?'), ['Vous voudrez un café.', 'Vous voudriez un café ?'], 0, L('[vu.dʁe]: voudrez, no [i] — the futur.', '[vu.dʁe]: voudrez, không có [i] — futur.'), { audio: 'Vous voudrez un café.' }),
        mcq('w27d05-p-e3', 'pronunciation', 'polite-phrases', L('Listen. Which do you hear?', 'Nghe. Bạn nghe thấy dạng nào?'), ['Vous pourriez m’aider ?', 'Vous pourrez m’aider.'], 0, L('[pu.ʁje]: pourriez — the polite question.', '[pu.ʁje]: pourriez — câu hỏi lịch sự.'), { audio: 'Vous pourriez m’aider ?' }),
        dictation('w27d05-p-dict1', 'Vous pourriez répéter la question, s’il vous plaît ?', L('The learner’s best friend, in the conditionnel.', 'Người bạn thân nhất của người học, ở conditionnel.')),
      ],
    },
    {
      id: 'w27d05-speak', type: 'speaking', skill: 'speaking', minutes: { 45: 18, 60: 24 }, outcomes: ['o-polite-requests', 'o-suggestions'],
      title: L('Speaking: the Grenoble plan and the flower errand', 'Nói: kế hoạch Grenoble và việc mua hoa'),
      steps: [
        { id: 'w27d05-l-d1', kind: 'dialogue', heading: L('Le message de Bastien', 'Tin nhắn thoại của Bastien'), context: L('Friday 30 April. A voicemail to the whole group — Bastien’s grandmother is waiting with her phở.', 'Thứ sáu, ngày 30 tháng tư. Một tin nhắn thoại gửi cả nhóm — bà của Bastien đang chờ với nồi phở.'), lines: [
          { sp: 'Bastien', fr: 'Salut tout le monde, c’est Bastien ! Grande nouvelle : ma grand-mère nous invite tous à Grenoble — le grand phở, c’est officiel ! Je propose un samedi de juillet. Vous pourriez regarder vos dates ce week-end ? Dites-moi vite — et demain, je passe avec du muguet. Ça porte bonheur, et avec les examens de juin, on va avoir besoin de bonheur !', en: 'Hi everyone, it’s Bastien! Big news: my grandmother is inviting us all to Grenoble — the great phở is official! I suggest a Saturday in July. Could you look at your dates this weekend? Tell me soon — and tomorrow I’ll come round with lily of the valley. It brings luck, and with the June exams, we are going to need luck!', vi: 'Chào cả nhà, Bastien đây! Tin lớn: bà mình mời tất cả chúng ta đến Grenoble — nồi phở lớn là chính thức! Mình đề nghị một ngày thứ bảy trong tháng bảy. Mọi người xem lịch của mình cuối tuần này được không? Báo mình sớm nhé — và ngày mai mình sẽ ghé qua với hoa linh lan. Nó mang lại may mắn, mà với kỳ thi tháng sáu, chúng ta sẽ cần may mắn đấy!' },
          { sp: 'Linh', fr: 'Bastien, ta grand-mère est adorable ! Mais attention : je pars à Hanoï le 5 juillet. On pourrait choisir la fin du mois de juin ? Le samedi 26, juste après les oraux — ce serait parfait pour tout le monde.', en: 'Bastien, your grandmother is adorable! But careful: I leave for Hanoi on 5 July. Could we choose the end of June? Saturday the 26th, right after the orals — that would be perfect for everyone.', vi: 'Bastien, bà của cậu thật đáng yêu! Nhưng chú ý: mình bay về Hà Nội ngày 5 tháng bảy. Chúng ta chọn cuối tháng sáu được không? Thứ bảy ngày 26, ngay sau kỳ thi nói — thế thì hoàn hảo cho tất cả mọi người.', },
          { sp: 'Bastien', fr: 'Le 26 juin… C’est noté ! Je demande à ma grand-mère ce soir. Et promis : ce jour-là, j’arriverai à l’heure !', en: 'The 26th of June… Noted! I’ll ask my grandmother tonight. And I promise: that day, I will arrive on time!', vi: 'Ngày 26 tháng sáu… Ghi lại rồi! Tối nay mình sẽ hỏi bà. Và hứa đấy: hôm đó mình sẽ đến đúng giờ!' }],
          glossary: [['adorable', L('adorable, lovely', 'đáng yêu')], ['les oraux', L('the oral exams (the week of 21 June)', 'các bài thi nói (tuần của ngày 21 tháng sáu)')], ['c’est noté', L('noted! got it!', 'ghi lại rồi! hiểu rồi!')] ] },
        mcq('w27d05-l-q1', 'listening', 'plans', L('What does Bastien suggest?', 'Bastien đề nghị gì?'), ['A Saturday in July in Grenoble', 'A party at the café', 'A trip to Marseille'], 0, L('Je propose un samedi de juillet.', 'Je propose un samedi de juillet.'), { optionsVi: ['Một ngày thứ bảy tháng bảy ở Grenoble', 'Một bữa tiệc ở quán cà phê', 'Một chuyến đi Marseille'] }),
        mcq('w27d05-l-q2', 'listening', 'plans', L('Why does Linh suggest the end of June instead?', 'Vì sao Linh đề nghị cuối tháng sáu?'), ['She hates July', 'The phở will be cold', 'She leaves for Hanoi on 5 July'], 2, L('Je pars à Hanoï le 5 juillet — on pourrait choisir le 26 juin.', 'Je pars à Hanoï le 5 juillet — on pourrait choisir le 26 juin.'), { optionsVi: ['Cô ấy ghét tháng bảy', 'Phở sẽ nguội', 'Cô ấy bay về Hà Nội ngày 5 tháng bảy'] }),
        mcq('w27d05-l-q3', 'listening', 'traditions', L('What will Bastien bring tomorrow, and why?', 'Ngày mai Bastien sẽ mang gì đến, và vì sao?'), ['A cake, for the exams', 'Lily of the valley, because it brings luck', 'Train tickets for Grenoble'], 1, L('du muguet — ça porte bonheur.', 'du muguet — ça porte bonheur.'), { optionsVi: ['Một cái bánh, cho kỳ thi', 'Hoa linh lan, vì nó mang lại may mắn', 'Vé tàu đi Grenoble'] }),
        { id: 'w27d05-s1', kind: 'speak', skill: 'speaking',
          prompt: L('Answer Bastien’s voicemail aloud: thank him, accept, and suggest the 26 June date with a reason (Linh’s flight) — on pourrait…, ce serait…', 'Trả lời to tin nhắn của Bastien: cảm ơn, nhận lời, và gợi ý ngày 26 tháng sáu kèm lý do (chuyến bay của Linh) — on pourrait…, ce serait…'),
          question: 'Alors, un samedi de juillet pour Grenoble — ça vous va ?', reference: 'Merci Bastien, quelle bonne nouvelle ! Mais Linh part à Hanoï le 5 juillet. On pourrait partir le samedi 26 juin, juste après les examens ? Ce serait parfait : tout le monde serait là, et ta grand-mère aurait son grand phở complet !' },
        { id: 'w27d05-s2', kind: 'speak', skill: 'speaking',
          prompt: L('At the florist’s, Saturday morning: greet, ask politely for three sprigs of lily of the valley, ask if you could pay by card, thank and wish a good 1 May.', 'Ở tiệm hoa, sáng thứ bảy: chào, hỏi mua ba nhành linh lan một cách lịch sự, hỏi xem có thể trả bằng thẻ không, cảm ơn và chúc ngày 1 tháng năm tốt lành.'),
          question: 'Bonjour ! Qu’est-ce qu’il vous faut ?', reference: 'Bonjour ! Je voudrais trois brins de muguet, s’il vous plaît. C’est pour offrir à des amis — ça porte bonheur, non ? Est-ce que je pourrais payer par carte ? Merci beaucoup, et bon 1er mai !' },
        { id: 'w27d05-s3', kind: 'speak', skill: 'speaking',
          prompt: L('Ask a friend a favour politely: you would like help choosing a present for your teacher before the June exam. Use tu pourrais… ? and accept a refusal gracefully.', 'Nhờ một người bạn một cách lịch sự: bạn muốn được giúp chọn một món quà cho cô giáo trước kỳ thi tháng sáu. Dùng tu pourrais… ? và đáp lại lời từ chối một cách nhẹ nhàng.'),
          question: 'Oui ? Tu voulais me demander quelque chose ?', reference: 'Tu pourrais m’aider samedi ? Je voudrais choisir un cadeau pour Mme Dubois — la classe finit en juin. Tu connais les magasins mieux que moi ! … Tu ne peux pas samedi ? Pas de problème : on pourrait regarder dimanche, alors ?' },
        { id: 'w27d05-s4', kind: 'speak', skill: 'speaking', optional45: true,
          prompt: L('Suggest a weekend plan to the group: on pourrait + three ideas, and close with ce serait + adjective.', 'Gợi ý kế hoạch cuối tuần cho cả nhóm: on pourrait + ba ý tưởng, và kết thúc bằng ce serait + tính từ.'),
          question: 'Alors, qu’est-ce qu’on fait ce week-end ?', reference: 'On pourrait aller au marché samedi matin, puis manger chez Karim à midi. L’après-midi, on pourrait marcher au parc de la Tête d’Or. Et dimanche, cinéma ! Ce serait un week-end parfait, non ?' },
      ],
    },
    {
      id: 'w27d05-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 6, 60: 8 }, outcomes: ['o-suggestions'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        mcq('w27d05-c1', 'vocabulary', 'traditions', L('Chez le fleuriste, on achète…', 'Ở tiệm hoa, người ta mua…'), ['des brins de muguet', 'des couteaux', 'des décisions'], 0, L('le fleuriste sells flowers — tomorrow, muguet.', 'le fleuriste bán hoa — ngày mai là hoa linh lan.')),
        text('w27d05-c2', 'grammar', 'plans', L('Complete with pouvoir: On ___ partir le samedi 26 juin. (conditionnel)', 'Hoàn thành với pouvoir: On ___ partir le samedi 26 juin. (conditionnel)'), ['pourrait'], L('on pourrait: the suggestion tool.', 'on pourrait: công cụ gợi ý.'), { frame: 'On ___ partir le samedi 26 juin.' }),
        mcq('w27d05-c3', 'grammar', 'obligation', L('Review from day 4 — gentle advice: Tu … économiser un peu, sinon le voyage sera difficile.', 'Ôn ngày 4 — lời khuyên nhẹ nhàng: Tu … économiser un peu, sinon le voyage sera difficile.'), ['devras', 'devrais', 'devais'], 1, L('Gentle advice: tu devrais.', 'Lời khuyên dịu: tu devrais.')),
      ],
    },
  ],
};

day.provenance.created = '2026-12-01';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-12-01', by: 'Claude (AI acting as French teacher) + automated QA', notes: "Qu'est-ce que je vous sers ? (servir untaught) → Qu'est-ce qu'il vous faut ? in the florist role-play. Answer positions rebalanced from 64%; the pronunciation heading rewritten with whole forms (pourrons / pourrions). Timeline verified: Friday 30 April voicemail, muguet « demain » = Saturday 1 May; the 26 June Grenoble date is a real Saturday after the orals (week of 21 June) and before Linh's 5 July flight." };

require('./_culture')(day);
module.exports = day;
