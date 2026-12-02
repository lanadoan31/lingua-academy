// Week 20 · Day 2 — Listening: at the doctor’s; devoir (obligation). AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-fievre', fr: 'fièvre', pos: 'noun', gender: 'f', article: 'la', plural: 'fièvres', ipa: 'fjɛvʁ', en: 'fever, temperature', vi: 'sốt',
    ex: { fr: 'Il a 38,5 de fièvre.', en: 'He has a temperature of 38.5.', vi: 'Cậu ấy sốt 38,5 độ.' }, note: L('avoir de la fièvre = to have a temperature.', 'avoir de la fièvre = bị sốt.') },
  { id: 'v-tousser', fr: 'tousser', pos: 'verb', ipa: 'tu.se', en: 'to cough', vi: 'ho',
    ex: { fr: 'Je tousse depuis trois jours.', en: 'I have been coughing for three days.', vi: 'Tôi ho đã ba ngày nay.' }, note: null },
  { id: 'v-rhume', fr: 'rhume', pos: 'noun', gender: 'm', article: 'le', plural: 'rhumes', ipa: 'ʁym', en: 'cold (illness)', vi: 'cảm lạnh',
    ex: { fr: 'Ce n’est pas grave : c’est un rhume.', en: 'It’s nothing serious: it’s a cold.', vi: 'Không có gì nghiêm trọng: chỉ là cảm lạnh.' }, note: L('The h is silent: un rhume [ʁym].', 'Chữ h câm: un rhume [ʁym].') },
  { id: 'v-grippe', fr: 'grippe', pos: 'noun', gender: 'f', article: 'la', plural: 'grippes', ipa: 'gʁip', en: 'flu', vi: 'cúm',
    ex: { fr: 'La grippe est plus forte qu’un rhume.', en: 'Flu is stronger than a cold.', vi: 'Cúm nặng hơn cảm lạnh.' }, note: null },
  { id: 'v-medicament', fr: 'médicament', pos: 'noun', gender: 'm', article: 'le', plural: 'médicaments', ipa:'me.di.ka.mɑ̃', en: 'medicine, medication', vi: 'thuốc',
    ex: { fr: 'Prenez ce médicament matin et soir.', en: 'Take this medicine morning and evening.', vi: 'Uống thuốc này sáng và tối.' }, note: null },
  { id: 'v-ordonnance', fr: 'ordonnance', pos: 'noun', gender: 'f', article: 'l’', plural: 'ordonnances', ipa: 'ɔʁ.dɔ.nɑ̃s', en: 'prescription', vi: 'đơn thuốc',
    ex: { fr: 'Voici l’ordonnance pour la pharmacie.', en: 'Here is the prescription for the pharmacy.', vi: 'Đây là đơn thuốc để mua ở hiệu thuốc.' }, note: null },
  { id: 'v-sesentir', fr: 'se sentir', pos: 'verb', ipa: 'sə sɑ̃.tiʁ', en: 'to feel', vi: 'cảm thấy',
    ex: { fr: 'Je me sens fatigué depuis lundi.', en: 'I have felt tired since Monday.', vi: 'Tôi thấy mệt từ thứ hai.' }, note: L('A week-17 reflexive: je me sens, tu te sens, il se sent.', 'Động từ phản thân như tuần 17: je me sens, tu te sens, il se sent.') },
  { id: 'v-docteur', fr: 'docteur', pos: 'noun', gender: 'm', article: 'le', plural: 'docteurs', ipa: 'dɔk.tœʁ', en: 'doctor (also the title)', vi: 'bác sĩ (cũng là cách xưng hô)',
    ex: { fr: 'Bonjour, docteur. — Bonjour, asseyez-vous.', en: 'Hello, doctor. — Hello, have a seat.', vi: 'Chào bác sĩ. — Chào bạn, mời ngồi.' }, note: L('The profession is le médecin (week 2); you address them as docteur.', 'Nghề là le médecin (tuần 2); khi xưng hô thì gọi docteur.') },
  { id: 'v-grave', fr: 'grave', pos: 'adjective', ipa: 'gʁav', en: 'serious', vi: 'nghiêm trọng',
    ex: { fr: 'Ce n’est pas grave !', en: 'It’s not serious! / No worries!', vi: 'Không nghiêm trọng đâu! / Không sao đâu!' }, note: L('Ce n’est pas grave also just means “no problem”.', 'Ce n’est pas grave cũng chỉ có nghĩa “không sao”.') },
];

const day = {
  ...meta(20, 2, 'a2', L('At the doctor’s: you must rest', 'Ở phòng khám: bạn phải nghỉ ngơi')),
  prerequisites: ['fr-a2-w20-d01'],
  outcomes: [
    { id: 'o-devoir', ...L('Use devoir for obligation: je dois rester au lit, vous devez boire de l’eau.', 'Dùng devoir chỉ sự bắt buộc: je dois rester au lit, vous devez boire de l’eau.') },
    { id: 'o-doctor-visit', ...L('Follow a doctor’s appointment: symptoms, diagnosis, instructions.', 'Hiểu một buổi khám bệnh: triệu chứng, chẩn đoán, lời dặn.') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w20d02-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 5, 60: 7 }, outcomes: ['o-doctor-visit'],
      title: L('New words: the appointment', 'Từ mới: buổi khám'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w20d02-v-match', 'vocabulary', 'health', L('Match each word with its meaning.', 'Nối mỗi từ với nghĩa của nó.'),
          [['la fièvre', L('the fever', 'sốt')], ['tousser', L('to cough', 'ho')], ['le rhume', L('the cold', 'cảm lạnh')],
           ['le médicament', L('the medicine', 'thuốc')], ['l’ordonnance', L('the prescription', 'đơn thuốc')], ['se sentir', L('to feel', 'cảm thấy')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w20d02-v-e1', 'vocabulary', 'health', L('Plus fort qu’un rhume :', 'Nặng hơn cảm lạnh:'), ['la grippe', 'la fièvre', 'la gorge'], 0, L('la grippe = the flu.', 'la grippe = cúm.')),
      ],
    },
    {
      id: 'w20d02-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 7, 60: 9 }, outcomes: ['o-devoir'],
      title: L('Grammar: devoir — what you must do', 'Ngữ pháp: devoir — điều bạn phải làm'),
      grammarTopic: { id: 'g-devoir', level: 'a2', title: L('devoir + infinitive: obligation', 'devoir + động từ nguyên mẫu: sự bắt buộc') },
      steps: [
        info('w20d02-g-i1', L('A new modal verb', 'Một động từ khuyết thiếu mới'), [
          { t: 'p', text: L('You know vouloir and pouvoir (week 10). The third of the family is devoir (must, to have to): je dois, tu dois, il doit, nous devons, vous devez, ils doivent + infinitive. Vous devez rester au lit. Negative = must not: Tu ne dois pas sortir ce soir !', 'Bạn đã biết vouloir và pouvoir (tuần 10). Động từ thứ ba trong gia đình là devoir (phải): je dois, tu dois, il doit, nous devons, vous devez, ils doivent + động từ nguyên mẫu. Vous devez rester au lit. Phủ định = không được: Tu ne dois pas sortir ce soir !') },
          { t: 'tip', text: L('Say [dwa] for dois / doit, [dwav] for doivent. And yes — les devoirs (homework, week 16) are literally “the things you must do”!', 'Đọc [dwa] cho dois / doit, [dwav] cho doivent. Và đúng vậy — les devoirs (bài tập, tuần 16) nghĩa đen là “những việc phải làm”!') },
        ]),
        mcq('w20d02-g-e1', 'grammar', 'obligation', L('Vous êtes malade : vous … rester au lit.', 'Vous êtes malade: vous … rester au lit.'), ['devez', 'devons', 'doivent'], 0, L('vous devez.', 'vous devez.')),
        text('w20d02-g-e2', 'grammar', 'obligation', L('Complete with devoir: Je ___ prendre ce médicament matin et soir.', 'Hoàn thành với devoir: Je ___ prendre ce médicament matin et soir.'), ['dois'], L('je dois + infinitive.', 'je dois + động từ nguyên mẫu.'), { frame: 'Je ___ prendre ce médicament matin et soir.' }),
        mcq('w20d02-g-e3', 'grammar', 'obligation', L('Les enfants malades ne … pas aller à l’école.', 'Les enfants malades ne … pas aller à l’école.'), ['doit', 'doivent', 'devez'], 1, L('ils doivent [dwav].', 'ils doivent [dwav].')),
        text('w20d02-g-e4', 'grammar', 'obligation', L('Make it negative: Tu dois sortir. → Tu ___ sortir.', 'Chuyển sang phủ định: Tu dois sortir. → Tu ___ sortir.'), ['ne dois pas'], L('must not: tu ne dois pas.', 'không được: tu ne dois pas.'), { frame: 'Tu ___ sortir.' }),
      ],
    },
    {
      id: 'w20d02-listen', type: 'listening', skill: 'listening', minutes: { 45: 15, 60: 20 }, outcomes: ['o-doctor-visit', 'o-devoir'],
      title: L('Listening: Minh chez le docteur Morel', 'Nghe: Minh ở phòng khám bác sĩ Morel'),
      steps: [
        { id: 'w20d02-l-d1', kind: 'dialogue', heading: L('La consultation', 'La consultation'), context: L('Tuesday 9 March. Minh sees Dr Morel — his usual doctor since week 6.', 'Thứ ba, ngày 9 tháng ba. Minh khám bác sĩ Morel — bác sĩ quen của cậu từ tuần 6.'), lines: [
          { sp: 'Dr Morel', fr: 'Bonjour, Minh. Asseyez-vous. Qu’est-ce qui ne va pas ?', en: 'Hello, Minh. Have a seat. What’s wrong?', vi: 'Chào Minh. Mời em ngồi. Em làm sao thế?' },
          { sp: 'Minh', fr: 'Bonjour, docteur. Je ne me sens pas bien : j’ai mal à la gorge depuis samedi, je tousse, et ce matin j’avais mal à la tête.', en: 'Hello, doctor. I don’t feel well: my throat has hurt since Saturday, I’m coughing, and this morning my head hurt.', vi: 'Chào bác sĩ. Em thấy không khỏe: em đau họng từ thứ bảy, em ho, và sáng nay còn đau đầu.' },
          { sp: 'Dr Morel', fr: 'Vous avez de la fièvre ?', en: 'Do you have a temperature?', vi: 'Em có sốt không?' },
          { sp: 'Minh', fr: 'Oui, 38,5 ce matin.', en: 'Yes, 38.5 this morning.', vi: 'Có ạ, sáng nay 38,5 độ.' },
          { sp: 'Dr Morel', fr: 'Bon… La gorge est rouge, mais ce n’est pas grave : c’est une petite grippe. Voici l’ordonnance : un médicament matin et soir, pendant cinq jours.', en: 'Right… Your throat is red, but it’s not serious: it’s a mild flu. Here’s the prescription: one medicine morning and evening, for five days.', vi: 'Nào… Họng em đỏ, nhưng không nghiêm trọng: chỉ là cúm nhẹ. Đây là đơn thuốc: một loại thuốc uống sáng và tối, trong năm ngày.' },
          { sp: 'Minh', fr: 'Je peux aller en cours ce soir ?', en: 'Can I go to class this evening?', vi: 'Tối nay em đi học được không ạ?' },
          { sp: 'Dr Morel', fr: 'Non ! Vous devez rester au lit deux jours, boire beaucoup d’eau et dormir. Et vous ne devez pas faire de sport cette semaine.', en: 'No! You must stay in bed for two days, drink lots of water and sleep. And you must not do any sport this week.', vi: 'Không! Em phải nằm nghỉ hai ngày, uống thật nhiều nước và ngủ. Và tuần này em không được chơi thể thao.' },
          { sp: 'Minh', fr: 'D’accord, docteur. Merci !', en: 'OK, doctor. Thank you!', vi: 'Vâng ạ, bác sĩ. Em cảm ơn!' }],
          glossary: [['Asseyez-vous.', L('Have a seat.', 'Mời ngồi.')], ['Qu’est-ce qui ne va pas ?', L('What’s wrong?', 'Bạn làm sao thế?')], ['la consultation', L('the (medical) appointment', 'buổi khám')]] },
        mcq('w20d02-l-q1', 'listening', 'health', L('What are Minh’s symptoms?', 'Triệu chứng của Minh là gì?'), ['Sore throat, cough, headache, fever', 'Stomach ache and backache', 'Earache only'], 0, L('mal à la gorge, je tousse, mal à la tête, 38,5.', 'mal à la gorge, je tousse, mal à la tête, 38,5.'), { optionsVi: ['Đau họng, ho, đau đầu, sốt', 'Đau bụng và đau lưng', 'Chỉ đau tai'] }),
        mcq('w20d02-l-q2', 'listening', 'health', L('What is the diagnosis?', 'Chẩn đoán là gì?'), ['A serious illness', 'A mild flu', 'A broken arm'], 1, L('ce n’est pas grave : c’est une petite grippe.', 'ce n’est pas grave : c’est une petite grippe.'), { optionsVi: ['Bệnh nghiêm trọng', 'Cúm nhẹ', 'Gãy tay'] }),
        mcq('w20d02-l-q3', 'listening', 'obligation', L('How must Minh take the medicine?', 'Minh phải uống thuốc thế nào?'), ['Morning and evening, for five days', 'Once a day, for two days', 'Only with fever'], 0, L('matin et soir, pendant cinq jours.', 'matin et soir, pendant cinq jours.'), { optionsVi: ['Sáng và tối, trong năm ngày', 'Mỗi ngày một lần, trong hai ngày', 'Chỉ khi sốt'] }),
        mcq('w20d02-l-q4', 'listening', 'obligation', L('What must Minh NOT do?', 'Minh KHÔNG được làm gì?'), ['Drink water', 'Sleep', 'Do sport this week'], 2, L('vous ne devez pas faire de sport.', 'vous ne devez pas faire de sport.'), { optionsVi: ['Uống nước', 'Ngủ', 'Chơi thể thao tuần này'] }),
        mcq('w20d02-l-q5', 'listening', 'obligation', L('Listen. What must she do?', 'Nghe. Cô ấy phải làm gì?'), ['Stay in bed', 'Go to the pharmacy', 'Phone the doctor'], 1, L('aller à la pharmacie avec l’ordonnance.', 'aller à la pharmacie avec l’ordonnance.'), { audio: 'Vous devez aller à la pharmacie avec cette ordonnance.', optionsVi: ['Nằm nghỉ', 'Đến hiệu thuốc', 'Gọi cho bác sĩ'] }),
        dictation('w20d02-l-dict1', 'Vous devez rester au lit et boire beaucoup d’eau.', L('devez + two infinitives.', 'devez + hai động từ nguyên mẫu.')),
      ],
    },
    {
      id: 'w20d02-pron', type: 'pronunciation', skill: 'pronunciation', minutes: { 45: 8, 60: 10 }, outcomes: ['o-devoir'],
      title: L('Pronunciation: dois, doit, doivent', 'Phát âm: dois, doit, doivent'),
      steps: [
        info('w20d02-p-i1', L('One sound for three forms', 'Một âm cho ba dạng'), [
          { t: 'p', text: L('je dois, tu dois, il doit are all [dwa]; ils doivent is [dwav] — the only spoken difference in the singular family. tousser is [tu.se]; rhume starts [ʁy], the h is silent.', 'je dois, tu dois, il doit đều đọc [dwa]; ils doivent là [dwav] — khác biệt duy nhất khi nói. tousser đọc [tu.se]; rhume bắt đầu [ʁy], chữ h câm.') },
          { t: 'tip', text: L('Hear the difference: il doit [dwa] partir / ils doivent [dwav] partir.', 'Nghe sự khác biệt: il doit [dwa] partir / ils doivent [dwav] partir.') },
        ]),
        mcq('w20d02-p-e1', 'pronunciation', 'obligation', L('Listen. One person or several?', 'Nghe. Một người hay nhiều người?'), ['il doit', 'ils doivent'], 1, L('[dwav]: doivent.', '[dwav]: doivent.'), { audio: 'Ils doivent rester au lit.' }),
        mcq('w20d02-p-e2', 'pronunciation', 'obligation', L('Listen. One person or several?', 'Nghe. Một người hay nhiều người?'), ['elle doit', 'elles doivent'], 0, L('[dwa]: doit.', '[dwa]: doit.'), { audio: 'Elle doit prendre un médicament.' }),
        mcq('w20d02-p-e3', 'pronunciation', 'health', L('Listen. rhume or légume?', 'Nghe. rhume hay légume?'), ['un rhume', 'un légume'], 0, L('[ʁym]: rhume.', '[ʁym]: rhume.'), { audio: 'Ce n’est pas grave, c’est un rhume.' }),
        dictation('w20d02-p-dict1', 'Je tousse et j’ai de la fièvre.', L('tousse with double s; de la fièvre.', 'tousse với hai chữ s; de la fièvre.')),
      ],
    },
    {
      id: 'w20d02-produce', type: 'production', skill: 'speaking', minutes: { 45: 5, 60: 7 }, outcomes: ['o-doctor-visit'],
      title: L('Speaking and writing: the patient', 'Nói và viết: bệnh nhân'),
      steps: [
        { id: 'w20d02-s1', kind: 'speak', skill: 'speaking',
          prompt: L('You are at the doctor’s. Describe three symptoms and say since when.', 'Bạn đang ở phòng khám. Miêu tả ba triệu chứng và nói từ khi nào.'),
          question: 'Bonjour ! Qu’est-ce qui ne va pas ?', reference: 'Bonjour, docteur. Je ne me sens pas bien depuis lundi : j’ai mal à la tête, je tousse beaucoup, et j’ai de la fièvre — 38 ce matin.' },
        { id: 'w20d02-w1', kind: 'write', skill: 'writing', optional45: true,
          prompt: L('Write the doctor’s two instructions for a friend with a cold: one devoir, one ne pas devoir.', 'Viết hai lời dặn của bác sĩ cho một người bạn bị cảm: một câu devoir, một câu ne pas devoir.'),
          model: 'Tu dois boire beaucoup d’eau et dormir. Tu ne dois pas sortir ce soir !',
          hints: [{ re: '(?<![a-zà-ÿœ])(dois|doit|devez|devons|doivent) [a-zéèêâîôç]+', label: L('devoir + infinitive.', 'Đã có devoir + nguyên mẫu.'), miss: L('Give an order: tu dois dormir…', 'Ra y lệnh: tu dois dormir…') },
            { re: "(?<![a-zà-ÿœ])ne (dois|doit|devez|devons|doivent) pas(?![a-zà-ÿœ])", label: L('A must-not.', 'Đã có điều không được làm.'), miss: L('Forbid something: tu ne dois pas…', 'Cấm một việc: tu ne dois pas…') }],
          checklist: [L('devoir + infinitive, never two conjugated verbs.', 'devoir + động từ nguyên mẫu, không chia hai động từ.')] },
      ],
    },
    {
      id: 'w20d02-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 5, 60: 7 }, outcomes: ['o-devoir'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        mcq('w20d02-c1', 'grammar', 'obligation', L('Nous … prendre rendez-vous chez le médecin.', 'Nous … prendre rendez-vous chez le médecin.'), ['devons', 'devez', 'doivent'], 0, L('nous devons.', 'nous devons.')),
        text('w20d02-c2', 'grammar', 'health', L('Complete with se sentir: Je ___ mieux depuis hier !', 'Hoàn thành với se sentir: Je ___ mieux depuis hier !'), ['me sens'], L('je me sens mieux.', 'je me sens mieux.'), { frame: 'Je ___ mieux depuis hier !' }),
        mcq('w20d02-c3', 'grammar', 'health', L('Review from day 1: Elle a mal … oreilles.', 'Ôn ngày 1: Elle a mal … oreilles.'), ['à la', 'aux', 'au'], 1, L('les oreilles → aux.', 'les oreilles → aux.')),
      ],
    },
  ],
};

day.provenance.created = '2026-11-30';

day.provenance.created = '2026-11-30';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-11-30', by: 'Claude (AI acting as French teacher) + automated QA', notes: "Checked the devoir conjugation and [dwa]/[dwav], the fever written the French way (38,5) and the realistic diagnosis and dosage. Dr Morel is Minh's established doctor (week 6). The vous register between doctor and patient is kept throughout." };

require('./_culture')(day);
module.exports = day;
