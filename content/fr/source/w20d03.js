// Week 20 · Day 3 — Reading: advice against a cold; il faut; a medicine label. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-conseil', fr: 'conseil', pos: 'noun', gender: 'm', article: 'le', plural: 'conseils', ipa: 'kɔ̃.sɛj', en: 'piece of advice, tip', vi: 'lời khuyên',
    ex: { fr: 'Un bon conseil : reste au lit !', en: 'A good piece of advice: stay in bed!', vi: 'Một lời khuyên hay: hãy nằm nghỉ!' }, note: null },
  { id: 'v-ilfaut', fr: 'il faut', pos: 'phrase', ipa: 'il fo', en: 'you have to, one must', vi: 'cần phải, phải',
    ex: { fr: 'Il faut boire beaucoup d’eau.', en: 'You have to drink lots of water.', vi: 'Cần phải uống thật nhiều nước.' }, note: L('Always il, for everyone in general. Negative: il ne faut pas…', 'Luôn dùng il, cho mọi người nói chung. Phủ định: il ne faut pas…') },
  { id: 'v-sirop', fr: 'sirop', pos: 'noun', gender: 'm', article: 'le', plural: 'sirops', ipa: 'si.ʁo', en: 'syrup (medicine or sweet)', vi: 'si rô (thuốc hoặc nước ngọt)',
    ex: { fr: 'Prenez le sirop trois fois par jour.', en: 'Take the syrup three times a day.', vi: 'Uống si rô ba lần mỗi ngày.' }, note: null },
  { id: 'v-parjour', fr: 'par jour', pos: 'phrase', ipa: 'paʁ ʒuʁ', en: 'per day, a day', vi: 'mỗi ngày',
    ex: { fr: 'Trois fois par jour, après les repas.', en: 'Three times a day, after meals.', vi: 'Ba lần mỗi ngày, sau bữa ăn.' }, note: L('Also par semaine, par mois (week 18: le loyer par mois).', 'Cũng có par semaine, par mois (tuần 18: le loyer par mois).') },
  { id: 'v-miel', fr: 'miel', pos: 'noun', gender: 'm', article: 'le', plural: 'miels', ipa: 'mjɛl', en: 'honey', vi: 'mật ong',
    ex: { fr: 'Du thé avec du miel et du citron !', en: 'Tea with honey and lemon!', vi: 'Trà với mật ong và chanh!' }, note: null },
  { id: 'v-citron', fr: 'citron', pos: 'noun', gender: 'm', article: 'le', plural: 'citrons', ipa: 'si.tʁɔ̃', en: 'lemon', vi: 'chanh',
    ex: { fr: 'Le citron est bon pour la gorge.', en: 'Lemon is good for the throat.', vi: 'Chanh tốt cho họng.' }, note: null },
  { id: 'v-sesoigner', fr: 'se soigner', pos: 'verb', ipa: 'sə swa.ɲe', en: 'to look after yourself, to treat an illness', vi: 'tự chăm sóc, chữa bệnh',
    ex: { fr: 'Soigne-toi bien !', en: 'Get well soon! (Look after yourself!)', vi: 'Giữ gìn sức khỏe, mau khỏe nhé!' }, note: L('A week-17 reflexive. Soigne-toi bien ! closes a message to someone ill.', 'Động từ phản thân như tuần 17. Soigne-toi bien ! dùng để kết thúc tin nhắn gửi người ốm.') },
  { id: 'v-repos', fr: 'repos', pos: 'noun', gender: 'm', article: 'le', plural: 'repos', ipa: 'ʁə.po', en: 'rest', vi: 'sự nghỉ ngơi',
    ex: { fr: 'Le meilleur médicament, c’est le repos.', en: 'The best medicine is rest.', vi: 'Liều thuốc tốt nhất là nghỉ ngơi.' }, note: L('From se reposer (week 17).', 'Từ se reposer (tuần 17).') },
];

const day = {
  ...meta(20, 3, 'a2', L('Honey, lemon and rest: reading advice', 'Mật ong, chanh và nghỉ ngơi: đọc lời khuyên')),
  prerequisites: ['fr-a2-w20-d02'],
  outcomes: [
    { id: 'o-ilfaut', ...L('Understand and give general advice with il faut / il ne faut pas + infinitive.', 'Hiểu và đưa ra lời khuyên chung với il faut / il ne faut pas + động từ nguyên mẫu.') },
    { id: 'o-read-label', ...L('Read health texts: an advice column and a medicine label (doses, times per day).', 'Đọc văn bản sức khỏe: mục lời khuyên và nhãn thuốc (liều, số lần mỗi ngày).') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w20d03-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 6, 60: 8 }, outcomes: ['o-ilfaut'],
      title: L('New words: home remedies', 'Từ mới: các bài thuốc tại nhà'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w20d03-v-match', 'vocabulary', 'health', L('Match each word with its meaning.', 'Nối mỗi từ với nghĩa của nó.'),
          [['le conseil', L('the advice', 'lời khuyên')], ['le sirop', L('the syrup', 'si rô')], ['le miel', L('the honey', 'mật ong')],
           ['le citron', L('the lemon', 'chanh')], ['se soigner', L('to look after yourself', 'tự chăm sóc')], ['le repos', L('the rest', 'sự nghỉ ngơi')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w20d03-v-e1', 'vocabulary', 'health', L('« Trois fois … jour » (three times a day)', '« Trois fois … jour » (ba lần mỗi ngày)'), ['pour', 'par', 'de'], 1, L('par jour.', 'par jour.')),
      ],
    },
    {
      id: 'w20d03-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 8, 60: 10 }, outcomes: ['o-ilfaut'],
      title: L('Grammar: il faut — advice for everyone', 'Ngữ pháp: il faut — lời khuyên cho mọi người'),
      grammarTopic: { id: 'g-il-faut', level: 'a2', title: L('il faut / il ne faut pas + infinitive; devoir vs il faut', 'il faut / il ne faut pas + động từ nguyên mẫu; devoir và il faut') },
      steps: [
        info('w20d03-g-i1', L('One little verb for all rules', 'Một động từ nhỏ cho mọi quy tắc'), [
          { t: 'p', text: L('il faut + infinitive gives a rule or general advice: Il faut dormir huit heures. It only exists with il. Negative: Il ne faut pas sortir sans manteau. Compare devoir (day 2), which points at a person: Tu dois dormir (you, specifically) — Il faut dormir (everyone, in general).', 'il faut + động từ nguyên mẫu đưa ra quy tắc hoặc lời khuyên chung: Il faut dormir huit heures. Nó chỉ tồn tại với il. Phủ định: Il ne faut pas sortir sans manteau. So sánh với devoir (ngày 2), vốn nhắm vào một người: Tu dois dormir (chính bạn) — Il faut dormir (mọi người nói chung).') },
          { t: 'tip', text: L('In advice columns you will see all three: il faut…, vous devez…, and the imperative (buvez !, reposez-vous !).', 'Trong các mục lời khuyên, bạn sẽ gặp cả ba: il faut…, vous devez…, và mệnh lệnh (buvez !, reposez-vous !).') },
        ]),
        mcq('w20d03-g-e1', 'grammar', 'obligation', L('… boire beaucoup d’eau quand on est malade.', '… boire beaucoup d’eau quand on est malade.'), ['Il faut', 'Il doit', 'On faut'], 0, L('General advice: il faut.', 'Lời khuyên chung: il faut.')),
        text('w20d03-g-e2', 'grammar', 'obligation', L('Make it negative: Il faut sortir ce soir. → Il ___ sortir ce soir.', 'Chuyển sang phủ định: Il faut sortir ce soir. → Il ___ sortir ce soir.'), ['ne faut pas'], L('il ne faut pas + infinitive.', 'il ne faut pas + động từ nguyên mẫu.'), { frame: 'Il ___ sortir ce soir.' }),
        mcq('w20d03-g-e3', 'grammar', 'obligation', L('General or personal? « Minh, tu … rester au lit ! »', 'Chung hay cá nhân? « Minh, tu … rester au lit ! »'), ['faut', 'dois', 'il faut'], 1, L('A specific person: devoir.', 'Một người cụ thể: devoir.')),
        text('w20d03-g-e4', 'grammar', 'obligation', L('Complete: Pour la gorge, il ___ boire du thé au miel.', 'Hoàn thành: Pour la gorge, il ___ boire du thé au miel.'), ['faut'], L('il faut + infinitive.', 'il faut + động từ nguyên mẫu.'), { frame: 'Pour la gorge, il ___ boire du thé au miel.' }),
      ],
    },
    {
      id: 'w20d03-read', type: 'reading', skill: 'reading', minutes: { 45: 18, 60: 24 }, outcomes: ['o-ilfaut', 'o-read-label'],
      title: L('Reading: advice, a label, a kind message', 'Đọc: lời khuyên, nhãn thuốc, một tin nhắn ấm áp'),
      steps: [
        { id: 'w20d03-r-text1', kind: 'reading', heading: L('Contre le rhume : cinq conseils', 'Contre le rhume : cinq conseils'), words: 80, origin: 'original',
          intro: L('From the health page of a (fictional) free magazine.', 'Từ trang sức khỏe của một tạp chí miễn phí (hư cấu).'),
          paras: [
            'Un rhume ? Pas de panique : voici cinq conseils simples.',
            '1. Il faut boire beaucoup : de l’eau, du thé au miel et au citron.',
            '2. Il faut dormir plus que d’habitude. Le meilleur médicament, c’est le repos !',
            '3. Il faut se laver les mains souvent — pour vous et pour les autres.',
            '4. Il ne faut pas faire de sport avec de la fièvre.',
            '5. Vous avez très mal à la gorge ou aux oreilles depuis trois jours ? Alors il faut voir un médecin.'],
          annotations: {
            'a-autres': { fr: 'les autres', en: 'other people', vi: 'những người khác', note: null } } },
        mcq('w20d03-r-q1', 'reading', 'health', L('What is “the best medicine”?', '“Liều thuốc tốt nhất” là gì?'), ['Syrup', 'Rest', 'Tea'], 1, L('Le meilleur médicament, c’est le repos !', 'Le meilleur médicament, c’est le repos !'), { optionsVi: ['Si rô', 'Nghỉ ngơi', 'Trà'] }),
        mcq('w20d03-r-q2', 'reading', 'obligation', L('What must you NOT do with a fever?', 'Khi sốt, KHÔNG được làm gì?'), ['Sleep', 'Drink tea', 'Do sport'], 2, L('Il ne faut pas faire de sport avec de la fièvre.', 'Il ne faut pas faire de sport avec de la fièvre.'), { optionsVi: ['Ngủ', 'Uống trà', 'Chơi thể thao'] }),
        mcq('w20d03-r-q3', 'reading', 'health', L('When should you see a doctor?', 'Khi nào nên đi khám bác sĩ?'), ['After one day of cough', 'If the throat or ears have hurt badly for three days', 'Never, for a cold'], 1, L('depuis trois jours ? Alors il faut voir un médecin.', 'depuis trois jours ? Alors il faut voir un médecin.'), { optionsVi: ['Sau một ngày ho', 'Nếu họng hoặc tai đau nhiều đã ba ngày', 'Cảm lạnh thì không bao giờ cần'] }),
        { id: 'w20d03-r-text2', kind: 'reading', heading: L('Sirop Toussol — mode d’emploi', 'Sirop Toussol — mode d’emploi'), words: 52, origin: 'original',
          intro: L('The label of Minh’s (fictional) cough syrup.', 'Nhãn chai si rô ho (hư cấu) của Minh.'),
          paras: [
            'Sirop Toussol — contre la toux.',
            'Adultes : trois fois par jour, après les repas.',
            'Enfants de 6 à 12 ans : deux fois par jour.',
            'Il ne faut pas prendre ce médicament avant de conduire.',
            'Il faut garder ce sirop loin des enfants. À prendre pendant cinq jours au maximum : après, il faut voir un médecin.'],
          annotations: {
            'a-toux': { fr: 'la toux', en: 'the cough', vi: 'cơn ho', note: L('From tousser (day 2).', 'Từ tousser (ngày 2).') },
            'a-conduire': { fr: 'conduire', en: 'to drive', vi: 'lái xe', note: null } } },
        mcq('w20d03-r-q4', 'reading', 'health', L('How often do adults take the syrup?', 'Người lớn uống si rô mấy lần?'), ['Three times a day, after meals', 'Twice a day', 'Only in the evening'], 0, L('Adultes : trois fois par jour, après les repas.', 'Adultes : trois fois par jour, après les repas.'), { optionsVi: ['Ba lần mỗi ngày, sau bữa ăn', 'Hai lần mỗi ngày', 'Chỉ buổi tối'] }),
        mcq('w20d03-r-q5', 'reading', 'obligation', L('What must you not do after taking it?', 'Sau khi uống, không được làm gì?'), ['Eat', 'Sleep', 'Drive'], 2, L('Il ne faut pas prendre ce médicament avant de conduire.', 'Il ne faut pas prendre ce médicament avant de conduire.'), { optionsVi: ['Ăn', 'Ngủ', 'Lái xe'] }),
        mcq('w20d03-r-q6', 'reading', 'health', L('What happens after five days of syrup?', 'Sau năm ngày dùng si rô thì sao?'), ['You stop and see a doctor', 'You double the dose', 'Nothing special'], 0, L('cinq jours au maximum : après, il faut voir un médecin.', 'cinq jours au maximum : après, il faut voir un médecin.'), { optionsVi: ['Ngừng thuốc và đi khám bác sĩ', 'Tăng gấp đôi liều', 'Không có gì đặc biệt'] }),
        { id: 'w20d03-r-text3', kind: 'reading', heading: L('Le message de Sofia', 'Le message de Sofia'), words: 54, origin: 'original',
          intro: L('Sofia, the class’s nurse, writes to Anna, still in bed.', 'Sofia, y tá của lớp, nhắn cho Anna, vẫn đang nằm nghỉ.'),
          paras: [
            'Coucou Anna, comment tu te sens ce soir ?',
            'Conseil d’infirmière : il faut dormir, boire chaud et prendre ta température matin et soir. Avec de la fièvre après jeudi, il faut appeler ton médecin.',
            'Il ne faut pas revenir en cours trop tôt — le cours peut attendre, ta santé non !',
            'Repose-toi bien. Bises, Sofia'],
          annotations: {
            'a-coucou': { fr: 'Coucou', en: 'Hi (very informal)', vi: 'Chào (rất thân mật)', note: null },
            'a-temperature': { fr: 'la température', en: 'the temperature', vi: 'nhiệt độ', note: null } } },
        mcq('w20d03-r-q7', 'reading', 'health', L('What should Anna check morning and evening?', 'Anna nên kiểm tra gì sáng và tối?'), ['Her temperature', 'Her emails', 'Her throat'], 0, L('prendre ta température matin et soir.', 'prendre ta température matin et soir.'), { optionsVi: ['Nhiệt độ', 'Email', 'Họng'] }),
        mcq('w20d03-r-q8', 'reading', 'obligation', L('« Il ne faut pas revenir en cours trop tôt » means…', '« Il ne faut pas revenir en cours trop tôt » nghĩa là…'), ['Come back quickly', 'Don’t come back too early', 'Never come back'], 1, L('il ne faut pas = one must not.', 'il ne faut pas = không nên, không được.'), { optionsVi: ['Hãy quay lại nhanh', 'Đừng quay lại quá sớm', 'Đừng bao giờ quay lại'] }),
      ],
    },
    {
      id: 'w20d03-produce', type: 'production', skill: 'writing', minutes: { 45: 7, 60: 10 }, outcomes: ['o-ilfaut'],
      title: L('Writing: your three tips', 'Viết: ba lời khuyên của bạn'),
      steps: [
        { id: 'w20d03-w1', kind: 'write', skill: 'writing',
          prompt: L('Write three tips against tiredness (or stress): two with il faut, one with il ne faut pas. Add one home remedy from your country!', 'Viết ba lời khuyên chống mệt mỏi (hoặc căng thẳng): hai câu với il faut, một câu với il ne faut pas. Thêm một bài thuốc dân gian của nước bạn!'),
          model: 'Contre la fatigue, il faut dormir huit heures et il faut marcher un peu tous les jours. Il ne faut pas boire de café après 17 h ! Et le conseil de ma grand-mère : il faut boire un thé au gingembre, chaud, le soir.',
          hints: [{ re: '(?<![a-zà-ÿœ])[Ii]l faut [a-zéèêâîôç]+', label: L('il faut + infinitive.', 'Đã có il faut + nguyên mẫu.'), miss: L('Give a rule: il faut dormir…', 'Đưa ra quy tắc: il faut dormir…') },
            { re: "(?<![a-zà-ÿœ])[Ii]l ne faut pas(?![a-zà-ÿœ])", label: L('il ne faut pas.', 'Đã có il ne faut pas.'), miss: L('Forbid something: il ne faut pas…', 'Cấm một việc: il ne faut pas…') }],
          checklist: [L('il faut + infinitive, never a conjugated verb.', 'il faut + động từ nguyên mẫu, không chia động từ.'), L('After pas: de (il ne faut pas boire de café).', 'Sau pas: de (il ne faut pas boire de café).')] },
      ],
    },
    {
      id: 'w20d03-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 6, 60: 8 }, outcomes: ['o-read-label'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        mcq('w20d03-c1', 'grammar', 'obligation', L('devoir ou il faut ? Rule for everyone: « … se laver les mains. »', 'devoir hay il faut? Quy tắc cho mọi người: « … se laver les mains. »'), ['Il faut', 'Tu dois', 'Vous devez'], 0, L('General rule: il faut.', 'Quy tắc chung: il faut.')),
        text('w20d03-c2', 'vocabulary', 'health', L('Complete: Du thé au ___ et au citron pour la gorge.', 'Hoàn thành: Du thé au ___ et au citron pour la gorge.'), ['miel'], L('du thé au miel.', 'du thé au miel.'), { frame: 'Du thé au ___ et au citron pour la gorge.' }),
        mcq('w20d03-c3', 'grammar', 'health', L('Review from day 2: Vous toussez ? Vous … prendre ce sirop.', 'Ôn ngày 2: Vous toussez ? Vous … prendre ce sirop.'), ['faut', 'devez', 'doit'], 1, L('vous devez.', 'vous devez.')),
      ],
    },
  ],
};

day.provenance.created = '2026-11-30';

day.provenance.created = '2026-11-30';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-11-30', by: 'Claude (AI acting as French teacher) + automated QA', notes: "A careless scripted edit briefly corrupted one question (caught by the build and repaired). The medicine label advises seeing a doctor after five days and keeps doses realistic; il faut is introduced for general rules and contrasted with devoir. Toussol (fictional brand) added to the allow list." };

require('./_culture')(day);
module.exports = day;
