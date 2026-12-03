// Week 29 · Day 4 — Grammar and writing: y and en with verbs that take à / de; the June revision plan. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-sinteresser', fr: 's’intéresser à', pos: 'verb', ipa: 'sɛ̃.te.ʁe.se a', en: 'to be interested in', vi: 'quan tâm đến',
    ex: { fr: 'La grammaire ? Minh s’y intéresse enfin !', en: 'Grammar? Minh is finally interested in it!', vi: 'Ngữ pháp à? Cuối cùng Minh cũng quan tâm đến nó!' }, note: L('A reflexive (week 17) that takes à — so its pronoun is y.', 'Một động từ phản thân (tuần 17) đi với à — nên đại từ của nó là y.') },
  { id: 'v-revision', fr: 'révision', pos: 'noun', gender: 'f', article: 'la', plural: 'révisions', ipa: 'ʁe.vi.zjɔ̃', en: 'revision', vi: 'việc ôn tập',
    ex: { fr: 'Les révisions de juin commencent maintenant.', en: 'The June revision starts now.', vi: 'Việc ôn tập cho tháng sáu bắt đầu từ bây giờ.' }, note: L('The noun of réviser (week 22).', 'Danh từ của réviser (tuần 22).') },
  { id: 'v-total', fr: 'total', pos: 'noun', gender: 'm', article: 'le', plural: 'totaux', ipa: 'tɔ.tal', en: 'total', vi: 'tổng số',
    ex: { fr: 'Le total : cinq semaines avant l’examen.', en: 'The total: five weeks before the exam.', vi: 'Tổng cộng: năm tuần trước kỳ thi.' }, note: L('au total = in total; plural in -aux: les totaux.', 'au total = tổng cộng; số nhiều với -aux: les totaux.') },
  { id: 'v-vocabulaire', fr: 'vocabulaire', pos: 'noun', gender: 'm', article: 'le', plural: 'vocabulaires', ipa: 'vɔ.ka.by.lɛʁ', en: 'vocabulary', vi: 'vốn từ vựng',
    ex: { fr: 'Le vocabulaire, on s’en occupe chaque matin.', en: 'Vocabulary — we take care of it every morning.', vi: 'Từ vựng — chúng ta lo nó mỗi sáng.' }, note: null },
  { id: 'v-fiche', fr: 'fiche', pos: 'noun', gender: 'f', article: 'la', plural: 'fiches', ipa: 'fiʃ', en: 'revision card, sheet', vi: 'thẻ ôn tập, phiếu',
    ex: { fr: 'Une fiche par semaine de grammaire — j’en ai déjà douze.', en: 'One card per week of grammar — I already have twelve.', vi: 'Một thẻ cho mỗi tuần ngữ pháp — tôi đã có mười hai thẻ.' }, note: L('une fiche de révision = the French student’s best friend.', 'une fiche de révision = người bạn thân nhất của học sinh Pháp.') },
];

const day = {
  ...meta(29, 4, 'b1', L('J’y pense, j’en ai besoin: verbs with à and de', 'J’y pense, j’en ai besoin: động từ đi với à và de')),
  prerequisites: ['fr-b1-w29-d03'],
  outcomes: [
    { id: 'o-y-en-verbs', ...L('Use y for verb + à + thing (j’y pense, je m’y intéresse) and en for verb + de + thing (j’en ai besoin, je m’en occupe).', 'Dùng y cho động từ + à + sự vật (j’y pense, je m’y intéresse) và en cho động từ + de + sự vật (j’en ai besoin, je m’en occupe).') },
    { id: 'o-revision-plan', ...L('Write a revision plan for June that uses y and en naturally.', 'Viết một kế hoạch ôn tập cho tháng sáu dùng y và en một cách tự nhiên.') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w29d04-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 6, 60: 8 }, outcomes: ['o-revision-plan'],
      title: L('New words: the revision table', 'Từ mới: chiếc bàn ôn tập'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w29d04-v-match', 'vocabulary', 'exams', L('Match each word with its meaning.', 'Nối mỗi từ với nghĩa của nó.'),
          [['s’intéresser à', L('to be interested in', 'quan tâm đến')], ['la révision', L('revision', 'việc ôn tập')], ['le total', L('the total', 'tổng số')],
           ['le vocabulaire', L('vocabulary', 'vốn từ vựng')], ['la fiche', L('the revision card', 'thẻ ôn tập')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w29d04-v-e1', 'vocabulary', 'exams', L('Avant un examen, les étudiants français font des…', 'Trước kỳ thi, học sinh Pháp làm những…'), ['fiches', 'paniers', 'visas'], 0, L('des fiches de révision.', 'những thẻ ôn tập.')),
      ],
    },
    {
      id: 'w29d04-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 13, 60: 17 }, outcomes: ['o-y-en-verbs'],
      title: L('Grammar: which little word does your verb want?', 'Ngữ pháp: động từ của bạn muốn từ nhỏ nào?'),
      grammarTopic: { id: 'g-y-en-verbs', level: 'b1', title: L('y and en with verb + à / de', 'y và en với động từ + à / de') },
      steps: [
        info('w29d04-g-i1', L('Follow the preposition', 'Lần theo giới từ'), [
          { t: 'objective', text: L('Some verbs carry a preposition in their pocket: penser À, avoir besoin DE. The preposition chooses the pronoun: à + thing → y; de + thing → en. At last you can say the sentences we kept locked for weeks!', 'Một số động từ mang sẵn giới từ trong túi: penser À, avoir besoin DE. Giới từ chọn đại từ: à + sự vật → y; de + sự vật → en. Cuối cùng bạn đã nói được những câu bị khóa suốt nhiều tuần!') },
          { t: 'table', head: [L('Verb + à → y', 'Động từ + à → y'), L('Verb + de → en', 'Động từ + de → en')], rows: [
            ['penser à → J’y pense tous les jours.', 'avoir besoin de → J’en ai besoin.'],
            ['participer à → Mei y a participé.', 'parler de → On en parle en classe.'],
            ['répondre à → J’y réponds ce soir.', 's’occuper de → Je m’en occupe !'],
            ['s’intéresser à → Il s’y intéresse.', 'se souvenir de → Je m’en souviens.']] },
          { t: 'p', text: L('Important: with these verbs, y and en stand for THINGS and ideas. For a person, keep the strong pronoun: je pense à Thu → je pense à elle; je m’occupe de Nam → je m’occupe de lui. (Two reminders: répondre à / parler à + a person take lui / leur — week 21; and en with a number can stand for people: des frères ? J’en ai un.)', 'Quan trọng: với các động từ này, y và en dành cho SỰ VẬT và ý tưởng. Với người, giữ đại từ mạnh: je pense à Thu → je pense à elle; je m’occupe de Nam → je m’occupe de lui. (Hai lưu ý: répondre à / parler à + người thì dùng lui / leur — tuần 21; còn en đi với số đếm thì có thể chỉ người: des frères ? J’en ai un.)') },
          { t: 'mistakes', rows: [
            ['L’examen ? Je pense beaucoup.', 'J’y pense beaucoup.', L('penser à quelque chose → y pense.', 'penser à điều gì → y pense.')],
            ['Du courage ? Nous avons besoin !', 'Nous en avons besoin !', L('avoir besoin de → en.', 'avoir besoin de → en.')],
            ['Je pense à Linh. → J’y pense.', 'Je pense à elle.', L('A person keeps her pronoun: à elle.', 'Con người giữ đại từ của mình: à elle.')]] },
        ]),
        mcq('w29d04-g-e1', 'grammar', 'exams', L('L’examen de juin ? J’… pense tous les matins !', 'L’examen de juin ? J’… pense tous les matins !'), ['y', 'en', 'le'], 0, L('penser à → y.', 'penser à → y.')),
        mcq('w29d04-g-e2', 'grammar', 'exams', L('Du temps pour réviser ? Nous … avons tous besoin.', 'Du temps pour réviser ? Nous … avons tous besoin.'), ['y', 'en', 'le'], 1, L('avoir besoin de → en.', 'avoir besoin de → en.')),
        text('w29d04-g-e3', 'grammar', 'exams', L('Complete: Le concours ? Mei y a participé — et elle s’___ souvient avec un grand sourire.', 'Hoàn thành: Le concours ? Mei y a participé — et elle s’___ souvient avec un grand sourire.'), ['en'], L('se souvenir de → s’en souvenir.', 'se souvenir de → s’en souvenir.'), { frame: 'Le concours ? Mei y a participé — et elle s’___ souvient avec un grand sourire.' }),
        mcq('w29d04-g-e4', 'grammar', 'exams', L('« Qui s’occupe des fiches de vocabulaire ? » — « Je m’… occupe ! »', '« Qui s’occupe des fiches de vocabulaire ? » — « Je m’… occupe ! »'), ['en', 'y', 'les'], 0, L('s’occuper de → s’en occuper.', 's’occuper de → s’en occuper.')),
        mcq('w29d04-g-e5', 'grammar', 'exams', L('Tu penses à ta grand-mère ? — Oui, je pense souvent…', 'Tu penses à ta grand-mère ? — Oui, je pense souvent…'), ['à elle', 'y', 'en'], 0, L('A person → à elle, never y.', 'Con người → à elle, không bao giờ là y.')),
        order('w29d04-g-e6', 'grammar', 'exams', L('Put the words in order: “The oral? We talk about it every Thursday.”', 'Sắp xếp các từ: “Bài thi nói ư? Chúng tôi nói về nó mỗi thứ năm.”'),
          ['L’oral', '?', 'Nous', 'en', 'parlons', 'chaque', 'jeudi'], L('parler de → en parlons.', 'parler de → en parlons.'), ['parlons', 'L’oral', 'chaque', '?', 'en', 'jeudi', 'Nous']),
      ],
    },
    {
      id: 'w29d04-read', type: 'reading', skill: 'reading', minutes: { 45: 8, 60: 10 }, outcomes: ['o-revision-plan'],
      title: L('Reading: Bastien’s revision pact', 'Đọc: giao ước ôn tập của Bastien'),
      steps: [
        { id: 'w29d04-r-text1', kind: 'reading', heading: L('Le pacte de révision (jeudi 13 mai)', 'Giao ước ôn tập (thứ năm, 13 tháng năm)'), words: 108, origin: 'original',
          intro: L('At the Thursday exchange, Bastien and Linh wrote a pact for the five weeks before the exam — full of y and en.', 'Ở buổi trao đổi thứ năm, Bastien và Linh viết một giao ước cho năm tuần trước kỳ thi — đầy y và en.'),
          paras: [
            'Notre pacte de révision — Linh et Bastien.',
            'L’examen est le 16 juin. On y pense, mais sans peur : au total, cinq semaines.',
            'Le vocabulaire ? Linh s’en occupe : une fiche par thème, et on en lit une ensemble chaque jeudi, au café.',
            'La grammaire ? Bastien s’y intéresse enfin — « le conditionnel, c’est de la musique », dit-il. Une fiche par semaine de cours : il y en a seize… courage !',
            'L’oral ? On en parle déjà : chaque échange du jeudi finit par dix minutes de questions d’examen.',
            'Et le 16 juin au soir, s’il fait beau : glaces au parc. On en prendra deux chacun. Signé : L. et B.'],
          annotations: {
            'a-pacte': { fr: 'le pacte', en: 'the pact', vi: 'giao ước', note: null },
            'a-theme': { fr: 'le thème', en: 'the theme, topic', vi: 'chủ đề', note: null },
            'a-glace': { fr: 'la glace', en: 'the ice cream (week 8)', vi: 'kem (tuần 8)', note: null } } },
        mcq('w29d04-r-q1', 'reading', 'exams', L('« On y pense, mais sans peur » — y is…', '« On y pense, mais sans peur » — y là…'), ['the café', 'the exam', 'the park'], 1, L('penser à l’examen → y.', 'penser à l’examen → y.'), { optionsVi: ['quán cà phê', 'kỳ thi', 'công viên'] }),
        mcq('w29d04-r-q2', 'reading', 'exams', L('Who takes care of the vocabulary cards?', 'Ai lo các thẻ từ vựng?'), ['Bastien', 'Linh', 'Mme Dubois'], 1, L('Le vocabulaire ? Linh s’en occupe.', 'Le vocabulaire ? Linh s’en occupe.'), { optionsVi: ['Bastien', 'Linh', 'Cô Dubois'] }),
        mcq('w29d04-r-q3', 'reading', 'exams', L('« Il y en a seize » — sixteen what?', '« Il y en a seize » — mười sáu cái gì?'), ['Grammar cards: one per week of class', 'Ice creams', 'Exams'], 0, L('Une fiche par semaine de cours — il y en a seize.', 'Une fiche par semaine de cours — il y en a seize.'), { optionsVi: ['Thẻ ngữ pháp: mỗi tuần học một thẻ', 'Những cây kem', 'Những kỳ thi'] }),
      ],
    },
    {
      id: 'w29d04-produce', type: 'production', skill: 'writing', minutes: { 45: 12, 60: 17 }, outcomes: ['o-revision-plan'],
      title: L('Writing: your own revision pact', 'Viết: giao ước ôn tập của riêng bạn'),
      steps: [
        info('w29d04-w-plan', L('Plan your pact', 'Lập dàn ý giao ước'), [
          { t: 'table', head: [L('Step', 'Bước'), L('Language', 'Ngôn ngữ')], rows: [
            [L('1. The goal and how you feel about it', '1. Mục tiêu và cảm giác của bạn'), 'L’examen… J’y pense…'],
            [L('2. Vocabulary: who takes care of it, how', '2. Từ vựng: ai lo, lo thế nào'), 'Je m’en occupe… des fiches, j’en fais…'],
            [L('3. What you need', '3. Bạn cần gì'), 'Du temps, du silence ? J’en ai besoin !'],
            [L('4. The reward', '4. Phần thưởng'), 'Et après l’examen… !']] },
        ]),
        { id: 'w29d04-w1', kind: 'write', skill: 'writing',
          prompt: L('Write YOUR revision pact for June (60–80 words): the goal (j’y pense), the vocabulary plan (je m’en occupe, j’en fais…), what you need (j’en ai besoin), and the reward.', 'Viết giao ước ôn tập CỦA BẠN cho tháng sáu (60–80 từ): mục tiêu (j’y pense), kế hoạch từ vựng (je m’en occupe, j’en fais…), thứ bạn cần (j’en ai besoin), và phần thưởng.'),
          model: 'Mon pacte de juin. L’examen arrive — j’y pense chaque matin, cinq minutes, pas plus. Le vocabulaire ? Je m’en occupe avec des fiches : j’en fais une par jour, et j’en relis trois le soir. Du silence et du thé, voilà ce qu’il me faut — j’en ai besoin pour bien travailler. Et après l’examen ? Une glace au parc. J’en prendrai deux !',
          hints: [{ re: "(?<![a-zà-ÿœ])(j[’\\x27]y|on y|nous y) [a-zà-ÿœ]+", label: L('y with a verb + à.', 'Đã có y với động từ + à.'), miss: L('Think of the goal: j’y pense…', 'Nghĩ về mục tiêu: j’y pense…') },
            { re: "(?<![a-zà-ÿœ])(j[’\\x27]en|m[’\\x27]en|en ai|en fais|en relis|en prendrai)(?![a-zà-ÿœ])", label: L('en with a verb + de or a quantity.', 'Đã có en với động từ + de hoặc số lượng.'), miss: L('Use en: je m’en occupe, j’en fais une par jour…', 'Dùng en: je m’en occupe, j’en fais une par jour…') },
            { re: "(?<![a-zà-ÿœ])en ai besoin(?![a-zà-ÿœ])", label: L('What you need: en avoir besoin.', 'Đã có thứ bạn cần: en avoir besoin.'), miss: L('Say your need: j’en ai besoin.', 'Nói điều bạn cần: j’en ai besoin.') }],
          checklist: [L('y at least once, en at least three times.', 'y ít nhất một lần, en ít nhất ba lần.'), L('60 to 80 words, and a reward at the end.', 'Từ 60 đến 80 từ, và một phần thưởng ở cuối.')] },
      ],
    },
    {
      id: 'w29d04-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 6, 60: 8 }, outcomes: ['o-y-en-verbs'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        mcq('w29d04-c1', 'grammar', 'exams', L('La fête de la musique ? On … parle beaucoup en ce moment !', 'La fête de la musique ? On … parle beaucoup en ce moment !'), ['y', 'la', 'en'], 2, L('parler de → en.', 'parler de → en.')),
        text('w29d04-c2', 'grammar', 'exams', L('Complete: La grammaire ? Minh s’___ intéresse enfin !', 'Hoàn thành: La grammaire ? Minh s’___ intéresse enfin !'), ['y'], L('s’intéresser à → s’y intéresser.', 's’intéresser à → s’y intéresser.'), { frame: 'La grammaire ? Minh s’___ intéresse enfin !' }),
        mcq('w29d04-c3', 'grammar', 'si-clauses', L('Review from week 28: Si on faisait une fiche par jour, on … prêts en juin !', 'Ôn tuần 28: Si on faisait une fiche par jour, on … prêts en juin !'), ['sera', 'serait', 'était'], 1, L('faisait → serait: the imagined machine.', 'faisait → serait: cỗ máy tưởng tượng.')),
      ],
    },
  ],
};

day.provenance.created = '2026-12-01';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-12-01', by: 'Claude (AI acting as French teacher) + automated QA', notes: "A self-correction (chaque exchange… pardon) removed — the retired device, now with an English word inside; and the plan table showed J'en ai besoin DE…, doubling the preposition en already carries — corrected. The people-vs-things rule (je pense à elle, never j'y pense for a person) is taught and tested. bien travailler word order fixed in the model. Rebalanced from 60%." };

require('./_culture')(day);
module.exports = day;
