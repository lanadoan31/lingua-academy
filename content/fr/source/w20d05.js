// Week 20 · Day 5 — Speaking: at the pharmacy; giving advice. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-pharmacien', fr: 'pharmacien / pharmacienne', pos: 'noun', gender: 'm', article: 'le', plural: 'pharmaciens', ipa: 'faʁ.ma.sjɛ̃', en: 'pharmacist', vi: 'dược sĩ',
    ex: { fr: 'Le pharmacien explique l’ordonnance.', en: 'The pharmacist explains the prescription.', vi: 'Dược sĩ giải thích đơn thuốc.' }, note: null },
  { id: 'v-comprime', fr: 'comprimé', pos: 'noun', gender: 'm', article: 'le', plural: 'comprimés', ipa: 'kɔ̃.pʁi.me', en: 'tablet, pill', vi: 'viên thuốc',
    ex: { fr: 'Un comprimé toutes les six heures.', en: 'One tablet every six hours.', vi: 'Một viên mỗi sáu tiếng.' }, note: null },
  { id: 'v-boite', fr: 'boîte', pos: 'noun', gender: 'f', article: 'la', plural: 'boîtes', ipa: 'bwat', en: 'box', vi: 'cái hộp',
    ex: { fr: 'Une boîte de douze comprimés.', en: 'A box of twelve tablets.', vi: 'Một hộp mười hai viên.' }, note: L('You met it with Mei’s cat (week 16) — it loves boxes!', 'Bạn đã gặp từ này với con mèo của Mei (tuần 16) — nó mê hộp lắm!') },
  { id: 'v-sante', fr: 'santé', pos: 'noun', gender: 'f', article: 'la', plural: 'santés', ipa: 'sɑ̃.te', en: 'health', vi: 'sức khỏe',
    ex: { fr: 'Marcher tous les jours, c’est bon pour la santé.', en: 'Walking every day is good for your health.', vi: 'Đi bộ mỗi ngày tốt cho sức khỏe.' }, note: L('Santé ! is also the toast — “cheers!”', 'Santé ! cũng là lời chúc khi nâng ly — “cạn ly!”') },
  { id: 'v-dangereux', fr: 'dangereux / dangereuse', pos: 'adjective', ipa: 'dɑ̃ʒ.ʁø', en: 'dangerous', vi: 'nguy hiểm',
    ex: { fr: 'Trop de médicaments, c’est dangereux.', en: 'Too much medicine is dangerous.', vi: 'Uống quá nhiều thuốc rất nguy hiểm.' }, note: L('-eux → -euse, like sérieux (week 5).', '-eux → -euse, giống sérieux (tuần 5).') },
  { id: 'v-garder', fr: 'garder', pos: 'verb', ipa: 'gaʁ.de', en: 'to keep', vi: 'giữ',
    ex: { fr: 'Gardez les médicaments loin des enfants.', en: 'Keep medicines away from children.', vi: 'Giữ thuốc xa tầm tay trẻ em.' }, note: L('garder le lit = to stay in bed (doctor’s French).', 'garder le lit = nằm nghỉ trên giường (cách nói của bác sĩ).') },
  { id: 'v-touteslesheures', fr: 'toutes les… heures', pos: 'phrase', ipa: 'tut le … œʁ', en: 'every … hours', vi: 'mỗi … tiếng',
    ex: { fr: 'Prenez un comprimé toutes les six heures.', en: 'Take one tablet every six hours.', vi: 'Uống một viên mỗi sáu tiếng.' }, note: L('Also tous les deux jours = every two days.', 'Cũng có tous les deux jours = hai ngày một lần.') },
  { id: 'v-conseiller', fr: 'conseiller', pos: 'verb', ipa: 'kɔ̃.sɛ.je', en: 'to advise, to recommend', vi: 'khuyên, gợi ý',
    ex: { fr: 'Je vous conseille ce sirop au miel.', en: 'I recommend this honey syrup.', vi: 'Tôi khuyên anh dùng si rô mật ong này.' }, note: L('From le conseil (day 3).', 'Từ le conseil (ngày 3).') },
];

const day = {
  ...meta(20, 5, 'a2', L('At the pharmacy: advice out loud', 'Ở hiệu thuốc: lời khuyên thành tiếng')),
  prerequisites: ['fr-a2-w20-d04'],
  outcomes: [
    { id: 'o-pharmacy', ...L('Handle a pharmacy visit: hand in a prescription, understand the doses, ask questions.', 'Xử lý một lần mua thuốc: đưa đơn, hiểu liều dùng, đặt câu hỏi.') },
    { id: 'o-give-advice', ...L('Give a friend health advice with il faut, tu dois and imperatives.', 'Khuyên bạn bè về sức khỏe với il faut, tu dois và câu mệnh lệnh.') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w20d05-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 6, 60: 8 }, outcomes: ['o-pharmacy'],
      title: L('New words: at the pharmacy', 'Từ mới: ở hiệu thuốc'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w20d05-v-match', 'vocabulary', 'health', L('Match each word with its meaning.', 'Nối mỗi từ với nghĩa của nó.'),
          [['le pharmacien', L('the pharmacist', 'dược sĩ')], ['le comprimé', L('the tablet', 'viên thuốc')], ['la boîte', L('the box', 'cái hộp')],
           ['la santé', L('health', 'sức khỏe')], ['dangereux', L('dangerous', 'nguy hiểm')], ['garder', L('to keep', 'giữ')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w20d05-v-e1', 'vocabulary', 'health', L('« Un comprimé … les six heures. »', '« Un comprimé … les six heures. »'), ['tous', 'toutes', 'tout'], 1, L('les heures (f pl) → toutes les six heures.', 'les heures (giống cái, số nhiều) → toutes les six heures.')),
      ],
    },
    {
      id: 'w20d05-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 9, 60: 12 }, outcomes: ['o-give-advice'],
      title: L('Grammar: three voices of advice', 'Ngữ pháp: ba giọng của lời khuyên'),
      grammarTopic: { id: 'g-advice-voices', level: 'a2', title: L('Advice: il faut, devoir, the imperative — and conseiller', 'Lời khuyên: il faut, devoir, mệnh lệnh — và conseiller') },
      steps: [
        info('w20d05-g-i1', L('From soft to firm', 'Từ nhẹ nhàng đến dứt khoát'), [
          { t: 'p', text: L('To advise a friend, you can be general (Il faut dormir), personal (Tu dois dormir), direct (Dors ! Repose-toi !) — or professional: Je te conseille ce sirop. The pharmacist says: Je vous conseille…', 'Để khuyên một người bạn, bạn có thể nói chung (Il faut dormir), nhắm vào người đó (Tu dois dormir), trực tiếp (Dors ! Repose-toi !) — hoặc kiểu nhà nghề: Je te conseille ce sirop. Dược sĩ nói: Je vous conseille…') },
          { t: 'tip', text: L('Soften advice with peut-être (maybe) or with a question: Tu dois peut-être rester chez toi ? Et pourquoi pas un thé au miel ?', 'Làm mềm lời khuyên bằng peut-être (có lẽ) hoặc bằng câu hỏi: Tu dois peut-être rester chez toi ? Et pourquoi pas un thé au miel ?') },
        ]),
        mcq('w20d05-g-e1', 'grammar', 'obligation', L('Le pharmacien (vous) : « Je … conseille ce sirop. »', 'Dược sĩ (vous): « Je … conseille ce sirop. »'), ['te', 'vous', 'les'], 1, L('With vous: je vous conseille.', 'Với vous: je vous conseille.')),
        text('w20d05-g-e2', 'grammar', 'obligation', L('Direct advice with se reposer (tu imperative): ___ bien ce week-end !', 'Lời khuyên trực tiếp với se reposer (mệnh lệnh với tu): ___ bien ce week-end !'), ['Repose-toi'], L('Repose-toi ! (week 17).', 'Repose-toi ! (tuần 17).'), { frame: '___ bien ce week-end !' }),
        mcq('w20d05-g-e3', 'grammar', 'obligation', L('Which is the most general?', 'Câu nào chung nhất?'), ['Dors !', 'Tu dois dormir.', 'Il faut dormir.'], 2, L('il faut = for everyone.', 'il faut = cho mọi người.')),
        text('w20d05-g-e4', 'grammar', 'obligation', L('Complete: Prenez un comprimé ___ les quatre heures.', 'Hoàn thành: Prenez un comprimé ___ les quatre heures.'), ['toutes'], L('toutes les quatre heures.', 'toutes les quatre heures.'), { frame: 'Prenez un comprimé ___ les quatre heures.' }),
        mcq('w20d05-g-e5', 'grammar', 'obligation', L('Deux boîtes de sirop par jour ? C’est … !', 'Hai hộp si rô mỗi ngày? Thật là … !'), ['dangereux', 'gratuit', 'pratique'], 0, L('Too much medicine: dangereux.', 'Quá nhiều thuốc: dangereux.')),
      ],
    },
    {
      id: 'w20d05-pron', type: 'pronunciation', skill: 'pronunciation', minutes: { 45: 9, 60: 12 }, outcomes: ['o-pharmacy'],
      title: L('Pronunciation: pharmacie, santé, comprimé', 'Phát âm: pharmacie, santé, comprimé'),
      steps: [
        info('w20d05-p-i1', L('ph says f', 'ph đọc là f'), [
          { t: 'p', text: L('ph is always [f]: pharmacie [faʁ.ma.si], pharmacien [faʁ.ma.sjɛ̃]. santé carries the nasal [ɑ̃]; comprimé ends in the clear [e]. And the polite question melody: Vous avez quelque chose contre la toux ?', 'ph luôn đọc là [f]: pharmacie [faʁ.ma.si], pharmacien [faʁ.ma.sjɛ̃]. santé mang âm mũi [ɑ̃]; comprimé kết thúc bằng âm [e] rõ. Và giai điệu câu hỏi lịch sự: Vous avez quelque chose contre la toux ?') },
          { t: 'tip', text: L('Say the ladder: la santé · bon pour la santé · c’est bon pour la santé !', 'Hãy đọc chuỗi: la santé · bon pour la santé · c’est bon pour la santé !') },
        ]),
        mcq('w20d05-p-e1', 'pronunciation', 'health', L('Listen. Which do you hear?', 'Nghe. Bạn nghe thấy từ nào?'), ['comprimé', 'compris'], 0, L('[kɔ̃.pʁi.me]: the final é.', '[kɔ̃.pʁi.me]: âm é cuối.'), { audio: 'Prenez un comprimé après le repas.' }),
        mcq('w20d05-p-e2', 'pronunciation', 'health', L('Listen. santé or semaine?', 'Nghe. santé hay semaine?'), ['santé', 'semaine'], 0, L('[sɑ̃.te]: santé.', '[sɑ̃.te]: santé.'), { audio: 'C’est bon pour la santé !' }),
        mcq('w20d05-p-e3', 'pronunciation', 'health', L('Listen. How often?', 'Nghe. Bao lâu một lần?'), ['Every four hours', 'Every six hours', 'Four times a day'], 1, L('toutes les six heures.', 'toutes les six heures.'), { audio: 'Un comprimé toutes les six heures.', optionsVi: ['Mỗi bốn tiếng', 'Mỗi sáu tiếng', 'Bốn lần mỗi ngày'] }),
        dictation('w20d05-p-dict1', 'Le pharmacien me conseille un sirop au miel.', L('pharmacien with ph; conseille like conseil.', 'pharmacien với ph; conseille như conseil.')),
      ],
    },
    {
      id: 'w20d05-speak', type: 'speaking', skill: 'speaking', minutes: { 45: 14, 60: 18 }, outcomes: ['o-pharmacy', 'o-give-advice'],
      title: L('Speaking: the green cross', 'Nói: chữ thập xanh'),
      steps: [
        { id: 'w20d05-s-model', kind: 'dialogue', heading: L('À la pharmacie', 'À la pharmacie'), context: L('Tuesday, after the doctor. Minh stops at the pharmacy on the way home.', 'Thứ ba, sau khi khám. Minh ghé hiệu thuốc trên đường về nhà.'), lines: [
          { sp: 'Minh', fr: 'Bonjour. Voici mon ordonnance.', en: 'Hello. Here is my prescription.', vi: 'Chào chị. Đây là đơn thuốc của em.' },
          { sp: 'La pharmacienne', fr: 'Merci… Alors : une boîte de comprimés — un comprimé matin et soir, pendant cinq jours. Et le sirop Toussol, trois fois par jour.', en: 'Thank you… So: one box of tablets — one tablet morning and evening, for five days. And Toussol syrup, three times a day.', vi: 'Cảm ơn em… Vậy nhé: một hộp thuốc viên — mỗi viên sáng và tối, trong năm ngày. Và si rô Toussol, ba lần mỗi ngày.' },
          { sp: 'Minh', fr: 'Je peux prendre les deux ensemble ?', en: 'Can I take both together?', vi: 'Em uống cả hai cùng lúc được không ạ?' },
          { sp: 'La pharmacienne', fr: 'Oui, mais pas plus : deux boîtes par jour, c’est dangereux. Et il ne faut pas prendre le sirop avant de conduire.', en: 'Yes, but no more: two boxes a day is dangerous. And you must not take the syrup before driving.', vi: 'Được, nhưng không hơn: hai hộp mỗi ngày là nguy hiểm đấy. Và không được uống si rô trước khi lái xe.' },
          { sp: 'Minh', fr: 'Pas de problème, je suis venu à pied ! Vous me conseillez quelque chose pour la gorge ?', en: 'No problem, I came on foot! Do you recommend anything for the throat?', vi: 'Không sao ạ, em đi bộ đến mà! Chị có gợi ý gì cho họng không ạ?' },
          { sp: 'La pharmacienne', fr: 'Du thé au miel et au citron — gratuit et très bon pour la santé. Soignez-vous bien !', en: 'Tea with honey and lemon — free and very good for your health. Get well soon!', vi: 'Trà mật ong với chanh — miễn phí mà rất tốt cho sức khỏe. Em mau khỏe nhé!' }],
          glossary: [['la carte Vitale', L('the French health-insurance card', 'thẻ bảo hiểm y tế của Pháp')], ['Soignez-vous bien !', L('Get well soon!', 'Mau khỏe nhé!')]] },
        mcq('w20d05-s-q1', 'listening', 'health', L('How does Minh take the tablets?', 'Minh uống thuốc viên thế nào?'), ['One, morning and evening, for five days', 'Three a day for two days', 'One per week'], 0, L('un comprimé matin et soir, pendant cinq jours.', 'un comprimé matin et soir, pendant cinq jours.'), { optionsVi: ['Một viên, sáng và tối, trong năm ngày', 'Ba viên mỗi ngày trong hai ngày', 'Một viên mỗi tuần'] }),
        mcq('w20d05-s-q2', 'listening', 'health', L('What free advice does the pharmacist give?', 'Dược sĩ cho lời khuyên miễn phí nào?'), ['A second syrup', 'Tea with honey and lemon', 'A day at the sea'], 1, L('Du thé au miel et au citron — gratuit.', 'Du thé au miel et au citron — gratuit.'), { optionsVi: ['Một loại si rô thứ hai', 'Trà mật ong với chanh', 'Một ngày đi biển'] }),
        { id: 'w20d05-s1', kind: 'speak', skill: 'speaking',
          prompt: L('At the pharmacy: hand in your prescription, ask how to take the medicine, and ask for something for a headache.', 'Ở hiệu thuốc: đưa đơn thuốc, hỏi cách dùng thuốc, và hỏi mua gì đó trị đau đầu.'),
          question: 'Bonjour ! Je peux vous aider ?', reference: 'Bonjour, voici mon ordonnance. Je prends les comprimés combien de fois par jour ? … Et vous me conseillez quelque chose contre le mal de tête ?' },
        { id: 'w20d05-s2', kind: 'speak', skill: 'speaking',
          prompt: L('Your friend has a cold and wants to play football tonight. Give three pieces of advice: one il faut, one tu dois, one imperative.', 'Bạn của bạn bị cảm mà tối nay vẫn muốn đá bóng. Hãy cho ba lời khuyên: một câu il faut, một câu tu dois, một câu mệnh lệnh.'),
          question: 'Ce soir, je joue au football avec l’équipe !', reference: 'Quoi ? Non ! Avec un rhume, il ne faut pas faire de sport. Tu dois rester chez toi ce soir. Bois un thé chaud et couche-toi tôt — le match peut attendre !' },
        { id: 'w20d05-s3', kind: 'speak', skill: 'speaking', optional45: true,
          prompt: L('Phone your teacher: you are ill, you apologise and ask what you must do for the homework.', 'Gọi điện cho giáo viên: bạn ốm, xin lỗi và hỏi phải làm gì với bài tập.'),
          question: 'Allô, oui ?', reference: 'Bonjour madame, c’est Linh. Je m’excuse : je suis malade et je ne peux pas venir ce soir. Qu’est-ce que je dois faire pour les devoirs ? … Merci beaucoup, à lundi !' },
      ],
    },
    {
      id: 'w20d05-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 7, 60: 10 }, outcomes: ['o-give-advice'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        mcq('w20d05-c1', 'grammar', 'health', L('Le médecin dit : « … le lit deux jours ! »', 'Bác sĩ nói: « … le lit deux jours ! »'), ['Gardez', 'Garder', 'Gardes'], 0, L('vous imperative: Gardez le lit.', 'Mệnh lệnh với vous: Gardez le lit.')),
        text('w20d05-c2', 'grammar', 'health', L('Complete with conseiller: Je te ___ un thé au miel.', 'Hoàn thành với conseiller: Je te ___ un thé au miel.'), ['conseille'], L('je conseille.', 'je conseille.'), { frame: 'Je te ___ un thé au miel.' }),
        mcq('w20d05-c3', 'grammar', 'obligation', L('Review from day 4: Je veux venir, mais je ne … pas.', 'Ôn ngày 4: Je veux venir, mais je ne … pas.'), ['dois', 'peux', 'faut'], 1, L('Impossible: je ne peux pas.', 'Không thể: je ne peux pas.')),
      ],
    },
  ],
};

day.provenance.created = '2026-11-30';

day.provenance.created = '2026-11-30';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-11-30', by: 'Claude (AI acting as French teacher) + automated QA', notes: "Checked the pharmacist's warnings (two boxes a day is dangerous; no syrup before driving — consistent with the day-3 label), the ph = [f] rule, and the register (vous at the pharmacy, tu between friends). The carte Vitale appears as a cultural gloss only." };

require('./_culture')(day);
module.exports = day;
