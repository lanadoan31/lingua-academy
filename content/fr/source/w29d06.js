// Week 29 · Day 6 — Week 29 review: y and en everywhere; the contest closes; weekly check. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const day = {
  ...meta(29, 6, 'b1', L('Week 29 review: forty-two stories', 'Ôn tập tuần 29: bốn mươi hai câu chuyện')),
  prerequisites: ['fr-b1-w29-d05'],
  outcomes: [
    { id: 'o-w29-grammar', ...L('Choose between y and en — and place them correctly in any tense.', 'Chọn đúng giữa y và en — và đặt chúng đúng chỗ ở mọi thì.') },
    { id: 'o-w29-skills', ...L('Understand and use y / en in real listening, reading and conversation.', 'Hiểu và dùng y / en trong nghe, đọc và hội thoại thật.') },
  ],
  vocabulary: [],
  activities: [
    {
      id: 'w29d06-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 10, 60: 13 }, outcomes: ['o-w29-grammar'],
      title: L('Review: the twins, side by side', 'Ôn tập: cặp song sinh, cạnh nhau'),
      grammarTopic: { id: 'g-w29-review', level: 'b1', title: L('Week 29 grammar review', 'Ôn tập ngữ pháp tuần 29') },
      steps: [
        info('w29d06-g-sum', L('The twins’ table', 'Chiếc bàn của cặp song sinh'), [
          { t: 'objective', text: L('This week you gained the two most French little words. Review them side by side — and this week’s phrases.', 'Tuần này bạn đã có hai từ nhỏ “Pháp” nhất. Hãy ôn chúng cạnh nhau — cùng các cụm từ của tuần.') },
          { t: 'table', head: [L('Pronoun', 'Đại từ'), L('Replaces', 'Thay cho'), L('Examples', 'Ví dụ')], rows: [
            ['en', L('du / de la / des + noun · quantities · verb + de + thing', 'du / de la / des + danh từ · số lượng · động từ + de + sự vật'), 'J’en veux. · J’en ai deux. · J’en ai besoin.'],
            ['y', L('à / chez / dans + place · verb + à + thing', 'à / chez / dans + nơi chốn · động từ + à + sự vật'), 'J’y vais. · J’y pense. · On y va !'],
            [L('position', 'vị trí'), L('before the verb, before the helper, after ne', 'trước động từ, trước trợ động từ, sau ne'), 'J’y suis allé. · Je n’en veux pas.'],
            [L('people', 'con người'), L('after penser à, s’occuper de…: keep their pronouns', 'sau penser à, s’occuper de…: giữ đại từ riêng'), 'Je pense à elle. · Je m’occupe de lui.'],
            [L('phrases', 'cụm từ'), 'on y va · vas-y · ça y est · il y en a · j’en ai assez', 'Allez-y, il y en a pour tout le monde !']] },
        ]),
        mcq('w29d06-g-e1', 'grammar', 'quantities', L('Des fiches ? J’… fais une par jour.', 'Des fiches ? J’… fais une par jour.'), ['en', 'y', 'les'], 0, L('Quantity → en… une.', 'Số lượng → en… une.')),
        mcq('w29d06-g-e2', 'grammar', 'travel', L('La médiathèque ? J’… vais cet après-midi.', 'La médiathèque ? J’… vais cet après-midi.'), ['en', 'y', 'la'], 1, L('à + place → y.', 'à + nơi chốn → y.')),
        text('w29d06-g-e3', 'grammar', 'exams', L('Complete: L’examen ? Nous ___ pensons tous, mais sans peur.', 'Hoàn thành: L’examen ? Nous ___ pensons tous, mais sans peur.'), ['y'], L('penser à → y.', 'penser à → y.'), { frame: 'L’examen ? Nous ___ pensons tous, mais sans peur.' }),
        text('w29d06-g-e4', 'grammar', 'quantities', L('Complete: Du courage ? Vous ___ avez besoin — et vous ___ avez !', 'Hoàn thành: Du courage ? Vous ___ avez besoin — et vous ___ avez !'), ['en, en', 'en…en'], L('avoir besoin de → en; avoir du courage → en.', 'avoir besoin de → en; avoir du courage → en.'), { frame: 'Du courage ? Vous ___ avez besoin — et vous ___ avez !' }),
        mcq('w29d06-g-e5', 'grammar', 'quantities', L('La négation correcte :', 'Câu phủ định đúng:'), ['Je n’en veux pas.', 'J’en ne veux pas.', 'Je ne veux pas en.'], 0, L('ne + en + verb + pas.', 'ne + en + động từ + pas.')),
        order('w29d06-g-e6', 'grammar', 'travel', L('Put the words in order: “I went there in February.”', 'Sắp xếp các từ: “Tôi đã đến đó hồi tháng hai.”'),
          ['J’y', 'suis', 'allée', 'en', 'février'], L('y before the helper: j’y suis allée.', 'y đứng trước trợ động từ: j’y suis allée.'), ['allée', 'J’y', 'février', 'suis', 'en']),
        mcq('w29d06-g-e7', 'grammar', 'exams', L('Tu t’occupes de Nam ce week-end ? — Oui, je m’occupe…', 'Tu t’occupes de Nam cuối tuần này? — Oui, je m’occupe…'), ['de lui', 'en', 'y'], 0, L('Nam is a person → de lui.', 'Nam là con người → de lui.')),
      ],
    },
    {
      id: 'w29d06-listen', type: 'listening', skill: 'listening', minutes: { 45: 9, 60: 12 }, outcomes: ['o-w29-skills'],
      title: L('Listening check', 'Kiểm tra nghe'),
      steps: [
        { id: 'w29d06-l-d1', kind: 'dialogue', heading: L('Quarante-deux !', 'Bốn mươi hai!'), context: L('Saturday 15 May, late afternoon. The contest has just closed — Mei phones the médiathèque, then reports to the group.', 'Thứ bảy, ngày 15 tháng năm, chiều muộn. Cuộc thi vừa đóng — Mei gọi cho thư viện, rồi báo lại cho cả nhóm.'), lines: [
          { sp: 'Mei', fr: 'Ça y est, c’est officiel : le concours est fermé ! J’ai téléphoné à la médiathèque — des histoires, il y en a quarante-deux !', en: 'That’s it, it’s official: the contest is closed! I phoned the library — stories, there are forty-two of them!', vi: 'Xong rồi, chính thức nhé: cuộc thi đã đóng! Mình gọi cho thư viện — truyện á, có bốn mươi hai bài!' },
          { sp: 'Karim', fr: 'Quarante-deux ? La semaine dernière, il y en avait quarante. Deux rêveurs de dernière minute !', en: 'Forty-two? Last week there were forty. Two last-minute dreamers!', vi: 'Bốn mươi hai? Tuần trước có bốn mươi. Hai kẻ mơ mộng phút chót!' },
          { sp: 'Linh', fr: 'Et le jury ?', en: 'And the jury?', vi: 'Thế ban giám khảo?' },
          { sp: 'Mei', fr: 'Il commence lundi. La bibliothécaire m’a dit : « Trois semaines de lecture. On s’en occupe avec amour. »', en: 'It starts on Monday. The librarian told me: “Three weeks of reading. We take care of it with love.”', vi: 'Thứ hai bắt đầu. Cô thủ thư bảo mình: « Ba tuần đọc. Chúng tôi chăm chút việc này bằng cả tấm lòng. »' },
          { sp: 'Yuki', fr: 'Quarante-deux histoires, quatre des nôtres… Les résultats, j’y pense chaque matin dans le métro.', en: 'Forty-two stories, four of them ours… The results — I think about them every morning on the metro.', vi: 'Bốn mươi hai câu chuyện, bốn bài của chúng ta… Kết quả á, sáng nào trên tàu điện mình cũng nghĩ đến.' },
          { sp: 'Karim', fr: 'Alors règle du groupe jusqu’au 5 juin : on n’en parle plus le soir ! Le soir, on révise — l’examen, lui, n’attend pas.', en: 'Group rule until 5 June then: no more talking about it in the evenings! In the evenings we revise — the exam, for its part, won’t wait.', vi: 'Vậy luật của nhóm đến ngày 5 tháng sáu: buổi tối không nói về nó nữa! Buổi tối là để ôn tập — kỳ thi thì không chờ ai.' },
          { sp: 'Mei', fr: 'D’accord… dernière phrase, alors : bonne chance à nos quatre histoires. Allez-y, petites — on croit en vous !', en: 'All right… one last sentence then: good luck to our four stories. Go on, little ones — we believe in you!', vi: 'Được rồi… câu cuối nhé: chúc may mắn cho bốn câu chuyện của chúng ta. Cố lên nào, các bé — cả nhóm tin ở các bạn!' }],
          glossary: [['de dernière minute', L('last-minute', 'phút chót')], ['des nôtres', L('of ours (just read it — possessives like this come later)', 'của chúng ta (chỉ cần hiểu khi đọc — loại đại từ này học sau)')], ['croire en', L('to believe in', 'tin vào')]] },
        mcq('w29d06-l-q1', 'listening', 'quantities', L('How many stories in the end?', 'Cuối cùng có bao nhiêu truyện?'), ['Forty', 'Forty-two', 'Four'], 1, L('il y en a quarante-deux.', 'il y en a quarante-deux.'), { optionsVi: ['Bốn mươi', 'Bốn mươi hai', 'Bốn'] }),
        mcq('w29d06-l-q2', 'listening', 'quantities', L('« Il y en avait quarante » — when?', '« Il y en avait quarante » — khi nào?'), ['Last week', 'This morning', 'In April'], 0, L('The imparfait of il y en a: last week’s number.', 'Imparfait của il y en a: con số của tuần trước.'), { optionsVi: ['Tuần trước', 'Sáng nay', 'Hồi tháng tư'] }),
        mcq('w29d06-l-q3', 'listening', 'exams', L('« On s’en occupe avec amour » — the librarian takes care of…', '« On s’en occupe avec amour » — cô thủ thư chăm chút…'), ['the reading of the stories', 'the exam', 'the café'], 0, L('s’occuper de la lecture → s’en occuper.', 's’occuper de việc đọc → s’en occuper.'), { optionsVi: ['việc đọc các câu chuyện', 'kỳ thi', 'quán cà phê'] }),
        mcq('w29d06-l-q4', 'listening', 'conversation', L('What is the group rule until 5 June?', 'Luật của nhóm đến ngày 5 tháng sáu là gì?'), ['Talk about the results every evening', 'No more results-talk in the evenings — revision instead', 'No more café'], 1, L('on n’en parle plus le soir ! Le soir, on révise.', 'on n’en parle plus le soir ! Le soir, on révise.'), { optionsVi: ['Tối nào cũng bàn về kết quả', 'Buổi tối không bàn kết quả nữa — thay bằng ôn tập', 'Không ra quán nữa'] }),
        dictation('w29d06-l-dict1', 'Des histoires ? Il y en a quarante-deux, et quatre sont à nous.', L('The week’s number, in one wave.', 'Con số của tuần, trong một làn sóng.')),
      ],
    },
    {
      id: 'w29d06-read', type: 'reading', skill: 'reading', minutes: { 45: 8, 60: 10 }, outcomes: ['o-w29-skills'],
      title: L('Reading check', 'Kiểm tra đọc'),
      steps: [
        { id: 'w29d06-r-text', kind: 'reading', heading: L('Linh’s email to Thu: two little words', 'Email của Linh gửi Thu: hai từ nhỏ'), words: 117, origin: 'original',
          intro: L('Saturday evening: Linh writes to Thu — and counts how often the new words appear by themselves.', 'Tối thứ bảy: Linh viết cho Thu — và đếm xem hai từ mới tự xuất hiện bao nhiêu lần.'),
          paras: [
            'Chère Thu,',
            'Cette semaine, le français m’a donné ses deux plus petits mots : y et en. Et maintenant, je les entends partout !',
            'Au marché : « Des fraises ? J’en prends un kilo. » En classe : « L’examen ? On y pense. » Au café, Karim : « Du courage ? Il y en a pour tout le monde ! »',
            'Le concours est fermé : quarante-deux histoires. Je n’en dors pas très bien — alors nouvelle règle, on n’en parle plus le soir.',
            'Et Hanoï ? J’y pense chaque jour, tu le sais. Sept semaines ! Mon vol est réservé, ma liste est prête : des cadeaux, j’en ai déjà trois, et ta mangue séchée préférée — j’en rapporterai deux kilos, promis.',
            'Je t’embrasse,',
            'Linh'],
          annotations: {
            'a-mangue': { fr: 'la mangue séchée', en: 'dried mango', vi: 'xoài sấy', note: null },
            'a-rapporter': { fr: 'rapporter', en: 'to bring back (re- + apporter, week 11)', vi: 'mang về (re- + apporter, tuần 11)', note: null } } },
        mcq('w29d06-r-q1', 'reading', 'quantities', L('« Je n’en dors pas très bien » — Linh sleeps badly because of…', '« Je n’en dors pas très bien » — Linh ngủ không ngon vì…'), ['the contest wait', 'the market', 'the exam'], 0, L('The forty-two stories and the 5 June wait.', 'Bốn mươi hai câu chuyện và sự chờ đợi đến 5 tháng sáu.'), { optionsVi: ['sự chờ đợi kết quả cuộc thi', 'khu chợ', 'kỳ thi'] }),
        mcq('w29d06-r-q2', 'reading', 'travel', L('« Et Hanoï ? J’y pense chaque jour » — y points to…', '« Et Hanoï ? J’y pense chaque jour » — y chỉ về…'), ['Hanoi', 'the exam', 'Lyon'], 0, L('penser à Hanoï → y.', 'penser à Hanoï → y.'), { optionsVi: ['Hà Nội', 'kỳ thi', 'Lyon'] }),
        mcq('w29d06-r-q3', 'reading', 'quantities', L('What will Linh bring back for Thu?', 'Linh sẽ mang gì về cho Thu?'), ['Three presents', 'Two kilos of dried mango', 'A phở recipe'], 1, L('ta mangue séchée préférée — j’en rapporterai deux kilos.', 'ta mangue séchée préférée — j’en rapporterai deux kilos.'), { optionsVi: ['Ba món quà', 'Hai ký xoài sấy', 'Một công thức phở'] }),
        mcq('w29d06-r-q4', 'reading', 'quantities', L('« Il y en a pour tout le monde ! » — Karim offers…', '« Il y en a pour tout le monde ! » — Karim mời…'), ['courage — enough for everyone', 'coffee for two', 'nothing'], 0, L('Du courage ? Il y en a pour tout le monde.', 'Du courage ? Il y en a pour tout le monde.'), { optionsVi: ['sự can đảm — đủ cho tất cả', 'cà phê cho hai người', 'không gì cả'] }),
      ],
    },
    {
      id: 'w29d06-produce', type: 'production', skill: 'writing', minutes: { 45: 10, 60: 14 }, outcomes: ['o-w29-skills'],
      title: L('Writing and speaking check', 'Kiểm tra viết và nói'),
      steps: [
        { id: 'w29d06-w1', kind: 'write', skill: 'writing',
          prompt: L('In 50–70 words, write about a place you dream of visiting: j’y pense…, j’y ferais…, and what you would bring back (j’en rapporterais…). Use y three times and en twice.', 'Trong 50–70 từ, viết về một nơi bạn mơ được đến: j’y pense…, j’y ferais…, và bạn sẽ mang gì về (j’en rapporterais…). Dùng y ba lần và en hai lần.'),
          model: 'Le Japon — j’y pense depuis des années. Si je pouvais, j’y passerais tout un automne : j’y marcherais le matin, j’y dessinerais le soir. Des photos ? J’en prendrais mille. Et du thé vert, j’en rapporterais un kilo pour mes amis. Un jour, j’y arriverai — j’en suis sûre.',
          hints: [{ re: "(?<![a-zà-ÿœ])(j[’\\x27]y|on y|nous y) [a-zà-ÿœ]+", label: L('y with its verbs.', 'Đã có y với động từ.'), miss: L('Point at the place: j’y pense, j’y ferais…', 'Chỉ về nơi đó: j’y pense, j’y ferais…') },
            { re: "(?<![a-zà-ÿœ])(j[’\\x27]en|en prendrais|en rapporterais|en suis)(?![a-zà-ÿœ])", label: L('en with its verbs.', 'Đã có en với động từ.'), miss: L('Count with en: j’en prendrais mille…', 'Đếm với en: j’en prendrais mille…') },
            { re: "(?<![a-zà-ÿœ])[a-zà-ÿœ]+r(ais|ait|ions|aient)(?![a-zà-ÿœ])", label: L('The dream stays in the conditionnel.', 'Giấc mơ vẫn ở conditionnel.'), miss: L('Dream it: j’y passerais…, j’en rapporterais…', 'Hãy mơ: j’y passerais…, j’en rapporterais…') }],
          checklist: [L('y three times, en twice.', 'y ba lần, en hai lần.'), L('50 to 70 words.', 'Từ 50 đến 70 từ.')] },
        { id: 'w29d06-s1', kind: 'speak', skill: 'speaking',
          prompt: L('June oral practice: « Parlez-moi d’un endroit important pour vous. » Use y and en at least four times in total.', 'Luyện thi nói tháng sáu: « Parlez-moi d’un endroit important pour vous. » Dùng y và en tổng cộng ít nhất bốn lần.'),
          question: 'Parlez-moi d’un endroit important pour vous.', reference: 'La maison de ma grand-mère, à Hanoï. J’y ai passé tous mes étés d’enfance. On y mange tous ensemble, le soir, portes ouvertes. Des souvenirs ? J’en ai mille là-bas. J’y retourne cet été — ma grand-mère m’y attend déjà, avec le grand phở du retour.' },
        { id: 'w29d06-s2', kind: 'speak', skill: 'speaking', optional45: true,
          prompt: L('Speed round — answer each aloud with y or en, fast: Tu vas à la classe lundi ? Tu as des fiches ? Tu penses aux résultats ? Tu veux du café ?', 'Vòng tốc độ — trả lời to từng câu với y hoặc en, thật nhanh: Tu vas à la classe lundi ? Tu as des fiches ? Tu penses aux résultats ? Tu veux du café ?'),
          question: 'Prêt ? Tu vas à la classe lundi ?', reference: 'J’y vais ! Des fiches ? J’en ai quatorze. Les résultats ? J’y pense — mais pas le soir ! Du café ? J’en veux bien une tasse, merci.' },
      ],
    },
    {
      id: 'w29d06-check', type: 'consolidation', skill: 'review', minutes: { 45: 8, 60: 11 }, outcomes: ['o-w29-grammar', 'o-w29-skills'],
      title: L('Weekly check', 'Kiểm tra tuần'),
      steps: [
        info('w29d06-c-intro', L('Your week 29 self-check', 'Tự kiểm tra tuần 29'), [
          { t: 'p', text: L('Ten questions on this week. Aim for at least eight correct. This is a self-check for practice, not an official or scored test; review any lesson where you miss more than one question.', 'Mười câu hỏi về tuần này. Hãy cố gắng đúng ít nhất tám câu. Đây là bài tự kiểm tra để luyện tập, không phải bài thi chính thức hay có chấm điểm; hãy ôn lại bài học nào bạn sai nhiều hơn một câu.') },
        ]),
        mcq('w29d06-c1', 'grammar', 'quantities', L('Tu veux des cerises ? — Oui, j’… veux bien un panier !', 'Tu veux des cerises ? — Oui, j’… veux bien un panier !'), ['en', 'y', 'les'], 0, L('des cerises → en.', 'des cerises → en.')),
        mcq('w29d06-c2', 'grammar', 'travel', L('Tu vas au marché samedi ? — Oui, j’… vais avec Mei.', 'Tu vas au marché samedi ? — Oui, j’… vais avec Mei.'), ['en', 'la', 'y'], 2, L('au marché = a place → y.', 'au marché = nơi chốn → y.')),
        text('w29d06-c3', 'grammar', 'quantities', L('Complete: Des frères ? J’___ ai un — il a seize ans.', 'Hoàn thành: Des frères ? J’___ ai un — il a seize ans.'), ['en'], L('j’en ai un.', 'j’en ai un.'), { frame: 'Des frères ? J’___ ai un — il a seize ans.' }),
        mcq('w29d06-c4', 'listening', 'quantities', L('Listen. Any left?', 'Nghe. Còn không?'), ['Yes, some is left', 'No, none left'], 1, L('il n’y en a plus.', 'il n’y en a plus.'), { audio: 'Désolé, il n’y en a plus du tout.', optionsVi: ['Còn một ít', 'Hết sạch rồi'] }),
        mcq('w29d06-c5', 'grammar', 'exams', L('L’examen ? J’… pense, mais sans peur.', 'L’examen ? J’… pense, mais sans peur.'), ['en', 'y', 'le'], 1, L('penser à → y.', 'penser à → y.')),
        mcq('w29d06-c6', 'grammar', 'exams', L('Du temps libre ? Nous … avons tous besoin !', 'Du temps libre ? Nous … avons tous besoin !'), ['y', 'le', 'en'], 2, L('avoir besoin de → en.', 'avoir besoin de → en.')),
        text('w29d06-c7', 'grammar', 'travel', L('Complete: Hanoï ? J’___ retourne le 5 juillet !', 'Hoàn thành: Hanoï ? J’___ retourne le 5 juillet !'), ['y'], L('retourner à Hanoï → y retourner.', 'retourner à Hanoï → y retourner.'), { frame: 'Hanoï ? J’___ retourne le 5 juillet !' }),
        mcq('w29d06-c8', 'grammar', 'conversation', L('Tout le monde est prêt ? Alors…', 'Mọi người sẵn sàng chưa? Vậy thì…'), ['on y va !', 'il y en a !', 'j’en ai assez !'], 0, L('On y va = let’s go.', 'On y va = đi thôi.')),
        mcq('w29d06-c9', 'listening', 'conversation', L('Listen. What does she mean?', 'Nghe. Cô ấy muốn nói gì?'), ['Something is finally done', 'She wants more', 'She is leaving'], 0, L('Ça y est = done at last.', 'Ça y est = cuối cùng cũng xong.'), { audio: 'Ça y est, ma valise est prête !', optionsVi: ['Một việc cuối cùng đã xong', 'Cô ấy muốn thêm', 'Cô ấy rời đi'] }),
        mcq('w29d06-c10', 'grammar', 'exams', L('Tu penses à ta grand-mère ? — Oui, je pense beaucoup…', 'Tu penses à ta grand-mère ? — Oui, je pense beaucoup…'), ['y', 'à elle', 'en'], 1, L('A person → à elle.', 'Con người → à elle.')),
      ],
    },
  ],
};

day.provenance.created = '2026-12-01';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-12-01', by: 'Claude (AI acting as French teacher) + automated QA', notes: "savoir slipped into a reference (je sais que) — removed, sixth catch. Summary-table cells with English semicolons made bilingual with proper spacing (the French typography check caught them). New topic label exams added for the revision items. New canon: forty-two entries in the closed contest, four from the group (Linh, Mei, Yuki, Karim); the jury reads for three weeks; the group bans evening results-talk until 5 June." };

require('./_culture')(day);
module.exports = day;
