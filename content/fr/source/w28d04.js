// Week 28 · Day 4 — Grammar and writing: cause and consequence (grâce à, à cause de); the Grenoble confirmation; plan vs dream. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-grace-a', fr: 'grâce à', pos: 'phrase', ipa: 'ɡʁɑs a', en: 'thanks to', vi: 'nhờ có',
    ex: { fr: 'Grâce à ma grand-mère, le voyage est confirmé.', en: 'Thanks to my grandmother, the trip is confirmed.', vi: 'Nhờ có bà, chuyến đi đã được xác nhận.' }, note: L('A positive cause: you could thank the noun after it.', 'Nguyên nhân tích cực: bạn có thể cảm ơn danh từ đứng sau nó.') },
  { id: 'v-cause', fr: 'cause', pos: 'noun', gender: 'f', article: 'la', plural: 'causes', ipa: 'koz', en: 'cause', vi: 'nguyên nhân',
    ex: { fr: 'Quelle est la cause du retard ?', en: 'What is the cause of the delay?', vi: 'Nguyên nhân của sự chậm trễ là gì?' }, note: L('à cause de = because of — for negative causes.', 'à cause de = tại vì — cho nguyên nhân tiêu cực.') },
  { id: 'v-consequence', fr: 'conséquence', pos: 'noun', gender: 'f', article: 'la', plural: 'conséquences', ipa: 'kɔ̃.se.kɑ̃s', en: 'consequence', vi: 'hệ quả',
    ex: { fr: 'Pas de train ? Conséquence : pas de voyage.', en: 'No train? Consequence: no trip.', vi: 'Không có tàu? Hệ quả: không có chuyến đi.' }, note: L('donc and alors (week 23) introduce consequences.', 'donc và alors (tuần 23) dẫn vào hệ quả.') },
  { id: 'v-positif', fr: 'positif / positive', pos: 'adjective', ipa: 'po.zi.tif', en: 'positive', vi: 'tích cực',
    ex: { fr: 'Une conséquence positive : nous parlons mieux.', en: 'A positive consequence: we speak better.', vi: 'Một hệ quả tích cực: chúng ta nói giỏi hơn.' }, note: L('Feminine positive [po.zi.tiv], like sportif / sportive.', 'Giống cái positive [po.zi.tiv], như sportif / sportive.') },
  { id: 'v-negatif', fr: 'négatif / négative', pos: 'adjective', ipa: 'ne.ɡa.tif', en: 'negative', vi: 'tiêu cực',
    ex: { fr: 'Le loyer est cher : c’est le côté négatif.', en: 'The rent is expensive: that is the negative side.', vi: 'Tiền thuê nhà đắt: đó là mặt tiêu cực.' }, note: null },
  { id: 'v-confirmer', fr: 'confirmer', pos: 'verb', ipa: 'kɔ̃.fiʁ.me', en: 'to confirm', vi: 'xác nhận',
    ex: { fr: 'Bastien confirme : le 26 juin, nous irons à Grenoble !', en: 'Bastien confirms: on 26 June we are going to Grenoble!', vi: 'Bastien xác nhận: ngày 26 tháng sáu, chúng ta sẽ đi Grenoble!' }, note: L('C’est confirmé ! = it’s official.', 'C’est confirmé ! = chính thức rồi.') },
];

const day = {
  ...meta(28, 4, 'b1', L('Because of, thanks to: causes and consequences', 'Tại vì, nhờ có: nguyên nhân và hệ quả')),
  prerequisites: ['fr-b1-w28-d03'],
  outcomes: [
    { id: 'o-cause-tools', ...L('Express causes (parce que, grâce à, à cause de) and consequences (donc, alors, c’est pourquoi).', 'Diễn đạt nguyên nhân (parce que, grâce à, à cause de) và hệ quả (donc, alors, c’est pourquoi).') },
    { id: 'o-plan-dream-text', ...L('Write about a project twice: the real plan (si + présent → futur) and the dream version (si + imparfait → conditionnel).', 'Viết về một dự định theo hai cách: kế hoạch thật (si + présent → futur) và phiên bản giấc mơ (si + imparfait → conditionnel).') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w28d04-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 6, 60: 8 }, outcomes: ['o-cause-tools'],
      title: L('New words: why and so', 'Từ mới: vì sao và cho nên'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w28d04-v-match', 'vocabulary', 'connectors', L('Match each word with its meaning.', 'Nối mỗi từ với nghĩa của nó.'),
          [['grâce à', L('thanks to', 'nhờ có')], ['la cause', L('the cause', 'nguyên nhân')], ['la conséquence', L('the consequence', 'hệ quả')],
           ['positif', L('positive', 'tích cực')], ['négatif', L('negative', 'tiêu cực')], ['confirmer', L('to confirm', 'xác nhận')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w28d04-v-e1', 'vocabulary', 'connectors', L('Le voyage est sûr maintenant : Bastien l’a…', 'Chuyến đi giờ đã chắc chắn: Bastien đã… nó.'), ['confirmé', 'compté', 'risqué'], 0, L('confirmer — c’est confirmé !', 'confirmer — c’est confirmé !')),
      ],
    },
    {
      id: 'w28d04-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 13, 60: 17 }, outcomes: ['o-cause-tools'],
      title: L('Grammar: the why-and-so toolbox', 'Ngữ pháp: hộp công cụ vì-sao-cho-nên'),
      grammarTopic: { id: 'g-cause-consequence', level: 'b1', title: L('Cause and consequence: grâce à, à cause de, donc', 'Nguyên nhân và hệ quả: grâce à, à cause de, donc') },
      steps: [
        info('w28d04-g-i1', L('Four causes, three consequences', 'Bốn nguyên nhân, ba hệ quả'), [
          { t: 'table', head: [L('Tool', 'Công cụ'), L('Takes', 'Đi với'), L('Example', 'Ví dụ')], rows: [
            ['parce que / car (week 23)', L('a sentence', 'một mệnh đề'), 'Je révise parce que l’examen arrive.'],
            [L('grâce à — positive cause', 'grâce à — nguyên nhân tích cực'), L('a noun or name', 'một danh từ hoặc tên'), 'Grâce à mes amis, je parle mieux.'],
            [L('à cause de — negative cause', 'à cause de — nguyên nhân tiêu cực'), L('a noun or name', 'một danh từ hoặc tên'), 'À cause de la pluie, le match est annulé.'],
            [L('si — condition as cause', 'si — điều kiện như nguyên nhân'), L('présent or imparfait', 'présent hoặc imparfait'), 'Si tu viens, la fête sera plus belle.'],
            ['donc · alors · c’est pourquoi', L('introduce the consequence', 'dẫn vào hệ quả'), 'Il pleut, donc nous restons chez Léa.']] },
          { t: 'p', text: L('grâce à and à cause de carry feelings: grâce au soleil (merci, le soleil !) but à cause de la pluie (pas merci). Both contract: à cause de + le = du, de + les = des (à cause du bruit); grâce à + le = au, à + les = aux (grâce au soleil, grâce aux amis).', 'grâce à và à cause de mang cảm xúc: grâce au soleil (cảm ơn mặt trời!) nhưng à cause de la pluie (không cảm ơn đâu). Cả hai đều rút gọn: à cause de + le = du, de + les = des (à cause du bruit); grâce à + le = au, à + les = aux (grâce au soleil, grâce aux amis).') },
          { t: 'mistakes', rows: [
            ['Grâce à la pluie, le pique-nique est annulé.', 'À cause de la pluie, le pique-nique est annulé.', L('Negative result → à cause de.', 'Kết quả tiêu cực → à cause de.')],
            ['À cause de Mme Dubois, je parle bien français.', 'Grâce à Mme Dubois, je parle bien français.', L('Positive result → grâce à — say thank you!', 'Kết quả tích cực → grâce à — hãy nói cảm ơn!')],
            ['Grâce à il, tout va bien.', 'Grâce à lui, tout va bien.', L('After à: lui / elle, never il.', 'Sau à: lui / elle, không bao giờ là il.')]] },
        ]),
        mcq('w28d04-g-e1', 'grammar', 'connectors', L('… mes amis, mon français fait des progrès.', '… mes amis, mon français fait des progrès.'), ['Grâce à', 'À cause de', 'Sinon'], 0, L('A positive cause → grâce à.', 'Nguyên nhân tích cực → grâce à.')),
        mcq('w28d04-g-e2', 'grammar', 'connectors', L('… du bruit, je dors mal.', '… du bruit, je dors mal.'), ['À cause', 'Grâce', 'Parce'], 0, L('Negative → à cause du bruit.', 'Tiêu cực → à cause du bruit.')),
        text('w28d04-g-e3', 'grammar', 'connectors', L('Complete: Il pleut, ___ nous resterons chez Léa. (consequence, one word)', 'Hoàn thành: Il pleut, ___ nous resterons chez Léa. (hệ quả, một từ)'), ['donc', 'alors'], L('donc / alors introduce the consequence.', 'donc / alors dẫn vào hệ quả.'), { frame: 'Il pleut, ___ nous resterons chez Léa.' }),
        mcq('w28d04-g-e4', 'grammar', 'connectors', L('Choisissez la phrase correcte :', 'Chọn câu đúng:'), ['Grâce à il, le voyage est confirmé.', 'Grâce à lui, le voyage est confirmé.', 'Grâce il, le voyage est confirmé.'], 1, L('grâce à + lui / elle / eux.', 'grâce à + lui / elle / eux.')),
        order('w28d04-g-e5', 'grammar', 'connectors', L('Put the words in order: “Because of the exams, we will stay one day.”', 'Sắp xếp các từ: “Vì kỳ thi, chúng ta sẽ ở lại một ngày.”'),
          ['À', 'cause', 'des', 'examens,', 'nous', 'resterons', 'un', 'jour'], L('à cause de + les = à cause des.', 'à cause de + les = à cause des.'), ['examens,', 'À', 'resterons', 'cause', 'un', 'des', 'nous', 'jour']),
        mcq('w28d04-g-e6', 'grammar', 'si-clauses', L('Cause en si : « Si Hoa réussit son examen, elle … peut-être à Lyon. » (venir, réel)', 'Nguyên nhân bằng si: « Si Hoa réussit son examen, elle … peut-être à Lyon. » (venir, thật)'), ['venait', 'viendrait', 'viendra'], 2, L('Real machine: si + présent → futur (viendra).', 'Cỗ máy thật: si + présent → futur (viendra).')),
      ],
    },
    {
      id: 'w28d04-read', type: 'reading', skill: 'reading', minutes: { 45: 8, 60: 10 }, outcomes: ['o-cause-tools'],
      title: L('Reading: it’s confirmed!', 'Đọc: chính thức rồi!'),
      steps: [
        { id: 'w28d04-r-text1', kind: 'reading', heading: L('Le message de Bastien au groupe (jeudi 6 mai)', 'Tin nhắn của Bastien gửi cả nhóm (thứ năm, 6 tháng năm)'), words: 98, origin: 'original',
          intro: L('Thursday evening, after the exchange: Bastien has news — full of causes and consequences.', 'Tối thứ năm, sau buổi trao đổi: Bastien có tin mới — đầy nguyên nhân và hệ quả.'),
          paras: [
            'Mes amis, grande nouvelle du jeudi soir : c’est confirmé !',
            'Grâce à ma grand-mère — et à son grand cœur — le voyage à Grenoble est officiel : samedi 26 juin. Si tout va bien, nous prendrons le train de 9 h 15, comme Linh en janvier.',
            'À cause des examens, nous resterons un seul jour — mais quel jour ! Le téléphérique de la Bastille, la vieille ville, et le grand phở de ma grand-mère. Conséquence : personne ne fait la cuisine le 26 juin.',
            'Donc, réservez votre samedi — et merci de répondre avant dimanche !',
            'Bastien (à l’heure, pour une fois, dans le train de 9 h 15)'],
          annotations: {
            'a-coeur': { fr: 'le cœur', en: 'the heart (you met it in Mei’s story, week 26)', vi: 'trái tim (bạn đã gặp trong truyện của Mei, tuần 26)', note: null },
            'a-telepherique': { fr: 'le téléphérique', en: 'the cable car (Linh rode it in January, week 14)', vi: 'cáp treo (Linh đã đi hồi tháng một, tuần 14)', note: null } } },
        mcq('w28d04-r-q1', 'reading', 'connectors', L('Thanks to whom is the trip confirmed?', 'Nhờ ai mà chuyến đi được xác nhận?'), ['Mme Dubois', 'Bastien’s grandmother', 'The SNCF'], 1, L('Grâce à ma grand-mère — et à son grand cœur.', 'Grâce à ma grand-mère — et à son grand cœur.'), { optionsVi: ['Cô Dubois', 'Bà của Bastien', 'Hãng tàu SNCF'] }),
        mcq('w28d04-r-q2', 'reading', 'connectors', L('Why will they stay only one day?', 'Vì sao họ chỉ ở lại một ngày?'), ['Because of the exams', 'Thanks to the train', 'Because of the phở'], 0, L('À cause des examens — a negative cause.', 'À cause des examens — nguyên nhân tiêu cực.'), { optionsVi: ['Vì kỳ thi', 'Nhờ chuyến tàu', 'Vì món phở'] }),
        mcq('w28d04-r-q3', 'reading', 'connectors', L('« Conséquence : personne ne fait la cuisine le 26 juin. » — why?', '« Conséquence : personne ne fait la cuisine le 26 juin. » — vì sao?'), ['The kitchen is closed', 'They will eat on the train', 'The grandmother’s big phở feeds everyone'], 2, L('le grand phở de ma grand-mère — the happy consequence.', 'nồi phở lớn của bà — hệ quả hạnh phúc.'), { optionsVi: ['Bếp đóng cửa', 'Họ sẽ ăn trên tàu', 'Nồi phở lớn của bà đủ cho tất cả'] }),
      ],
    },
    {
      id: 'w28d04-produce', type: 'production', skill: 'writing', minutes: { 45: 12, 60: 17 }, outcomes: ['o-plan-dream-text'],
      title: L('Writing: your project, real and dreamed', 'Viết: dự định của bạn, bản thật và bản mơ'),
      steps: [
        info('w28d04-w-plan', L('Plan your text', 'Lập dàn ý'), [
          { t: 'table', head: [L('Step', 'Bước'), L('Language', 'Ngôn ngữ')], rows: [
            [L('1. Your project', '1. Dự định của bạn'), 'Mon projet, c’est…'],
            [L('2. The real plan', '2. Kế hoạch thật'), 'Si + présent, … futur. Grâce à…'],
            [L('3. One difficulty', '3. Một khó khăn'), 'À cause de…, donc…'],
            [L('4. The dream version', '4. Phiên bản giấc mơ'), 'Et si + imparfait, … conditionnel !']] },
        ]),
        { id: 'w28d04-w1', kind: 'write', skill: 'writing',
          prompt: L('Write about one project of yours (60–80 words): the real plan with si + présent → futur and one grâce à; one difficulty with à cause de; then the dream version with si + imparfait → conditionnel.', 'Viết về một dự định của bạn (60–80 từ): kế hoạch thật với si + présent → futur và một grâce à; một khó khăn với à cause de; rồi phiên bản giấc mơ với si + imparfait → conditionnel.'),
          model: 'Mon projet, c’est l’examen de juin. Si je continue comme ça, je passerai l’examen sans peur : grâce à Mme Dubois et à mes amis, je parle un peu mieux chaque semaine. À cause de mon travail, je n’ai pas beaucoup de temps le soir, donc je révise le matin, avec un café. Et si j’avais une année libre ? J’habiterais un mois à Lyon, un mois à Hanoï — et je lirais tous les livres de la médiathèque !',
          hints: [{ re: "(?<![a-zà-ÿœ])grâce (à|au|aux)(?![a-zà-ÿœ])", label: L('A positive cause with grâce à.', 'Đã có nguyên nhân tích cực với grâce à.'), miss: L('Thank someone: grâce à…', 'Cảm ơn ai đó: grâce à…') },
            { re: "(?<![a-zà-ÿœ])à cause (de|du|des|d’)", label: L('A difficulty with à cause de.', 'Đã có khó khăn với à cause de.'), miss: L('Name the difficulty: à cause de…', 'Nêu khó khăn: à cause de…') },
            { re: "(?<![a-zà-ÿœ])[a-zà-ÿœ]+r(ai|as|a|ons|ont)(?![a-zà-ÿœ])", label: L('A real result in the futur.', 'Đã có kết quả thật ở futur.'), miss: L('The real plan: si je continue, je passerai…', 'Kế hoạch thật: si je continue, je passerai…') },
            { re: "(?<![a-zà-ÿœ])[a-zà-ÿœ]+r(ais|ait|ions|aient)(?![a-zà-ÿœ])", label: L('A dreamed result in the conditionnel.', 'Đã có kết quả mơ ở conditionnel.'), miss: L('The dream: si j’avais…, j’habiterais…', 'Giấc mơ: si j’avais…, j’habiterais…') }],
          checklist: [L('Real machine first, dream machine last.', 'Cỗ máy thật trước, cỗ máy mơ sau.'), L('One grâce à, one à cause de.', 'Một grâce à, một à cause de.'), L('60 to 80 words.', 'Từ 60 đến 80 từ.')] },
      ],
    },
    {
      id: 'w28d04-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 6, 60: 8 }, outcomes: ['o-cause-tools'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        mcq('w28d04-c1', 'grammar', 'connectors', L('… au muguet de Bastien, la semaine a bien commencé !', '… au muguet de Bastien, la semaine a bien commencé !'), ['À cause', 'Grâce', 'Selon'], 1, L('Positive → grâce au muguet.', 'Tích cực → grâce au muguet.')),
        text('w28d04-c2', 'grammar', 'connectors', L('Complete: ___ cause du loyer, Omar reste prudent. (one word)', 'Hoàn thành: ___ cause du loyer, Omar reste prudent. (một từ)'), ['à'], L('à cause du loyer.', 'à cause du loyer.'), { frame: '___ cause du loyer, Omar reste prudent.' }),
        mcq('w28d04-c3', 'grammar', 'si-clauses', L('Review from day 1: Si nous avions un jardin, nous … un grand pique-nique. (faire)', 'Ôn ngày 1: Si nous avions un jardin, nous … un grand pique-nique. (faire)'), ['ferons', 'ferions', 'faisions'], 1, L('Imagined machine: avions → ferions.', 'Cỗ máy tưởng tượng: avions → ferions.')),
      ],
    },
  ],
};

day.provenance.created = '2026-12-01';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-12-01', by: 'Claude (AI acting as French teacher) + automated QA', notes: "grâce à + il → lui covered as a mistakes row; du/des contractions stated. The accepted answer for the à-gap reduced to à alone (no bare a). The 9 h 15 train echoes Linh's January ticket (week 12/14 canon); the one-day stay follows from the June exams. Answer positions rebalanced from 70%." };

require('./_culture')(day);
module.exports = day;
