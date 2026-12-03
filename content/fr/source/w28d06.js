// Week 28 · Day 6 — Four-week checkpoint (weeks 25–28): opinions, three pasts, conditionnel, si clauses; the 8 May picnic. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const day = {
  ...meta(28, 6, 'b1', L('Checkpoint: four weeks of B1', 'Kiểm tra định kỳ: bốn tuần B1')),
  prerequisites: ['fr-b1-w28-d05'],
  outcomes: [
    { id: 'o-cp7-grammar', ...L('Use together everything from weeks 25–28: opinions, the three pasts, the conditionnel and both si machines.', 'Dùng kết hợp mọi thứ của tuần 25–28: nêu ý kiến, ba thì quá khứ, conditionnel và cả hai cỗ máy si.') },
    { id: 'o-cp7-skills', ...L('Hold a B1 conversation: tell, compare, advise, imagine and negotiate.', 'Giữ được một cuộc trò chuyện B1: kể, so sánh, khuyên, tưởng tượng và thương lượng.') },
  ],
  vocabulary: [],
  activities: [
    {
      id: 'w28d06-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 10, 60: 13 }, outcomes: ['o-cp7-grammar'],
      title: L('Review: the B1 toolbox so far', 'Ôn tập: hộp đồ nghề B1 đến lúc này'),
      grammarTopic: { id: 'g-w28-checkpoint', level: 'b1', title: L('Weeks 25–28 grammar review', 'Ôn tập ngữ pháp tuần 25–28') },
      steps: [
        info('w28d06-g-sum', L('Four weeks on one table', 'Bốn tuần trên một chiếc bàn'), [
          { t: 'objective', text: L('Four weeks of B1: review the tools side by side, then check yourself with twelve questions — three per week.', 'Bốn tuần B1: ôn các công cụ cạnh nhau, rồi tự kiểm tra với mười hai câu hỏi — ba câu mỗi tuần.') },
          { t: 'table', head: [L('Week', 'Tuần'), L('Tool', 'Công cụ'), L('Example', 'Ví dụ')], rows: [
            [L('25 — opinions', '25 — ý kiến'), 'penser / trouver / croire que · à mon avis', 'À mon avis, Lyon est plus douce que Paris.'],
            [L('26 — the three pasts', '26 — ba thì quá khứ'), 'imparfait · passé composé · plus-que-parfait', 'Le café était plein ; Karim a ri : le client avait oublié son portefeuille.'],
            [L('27 — the conditionnel', '27 — conditionnel'), 'je voudrais · tu devrais · on pourrait · ce serait', 'À ta place, je resterais prudent.'],
            [L('28 — the si machines', '28 — những cỗ máy si'), 'si + présent → futur · si + imparfait → conditionnel', 'S’il pleut, nous resterons. Si j’avais le temps, je lirais.']] },
          { t: 'tip', text: L('The four work together: you give an opinion, tell what happened, advise — and open an imagined world. That is a real B1 conversation.', 'Bốn công cụ làm việc cùng nhau: bạn nêu ý kiến, kể chuyện đã xảy ra, khuyên nhủ — và mở một thế giới tưởng tượng. Đó chính là một cuộc trò chuyện B1 thật sự.') },
        ]),
        mcq('w28d06-g-e1', 'grammar', 'si-clauses', L('« Si Hoa venait cet été, Minh … très heureux. »', '« Si Hoa venait cet été, Minh … très heureux. »'), ['sera', 'serait', 'était'], 1, L('venait (imparfait) → serait (conditionnel).', 'venait (imparfait) → serait (conditionnel).')),
        text('w28d06-g-e2', 'grammar', 'si-clauses', L('Complete with avoir: Si j’___ une année libre, je voyagerais. (imparfait)', 'Hoàn thành với avoir: Si j’___ une année libre, je voyagerais. (imparfait)'), ['avais'], L('After si: the imparfait.', 'Sau si: imparfait.'), { frame: 'Si j’___ une année libre, je voyagerais.' }),
        mcq('w28d06-g-e3', 'grammar', 'conditionnel', L('Conseil doux : « Vous … réserver les billets avant juin. »', 'Lời khuyên dịu: « Vous … réserver les billets avant juin. »'), ['devriez', 'devez', 'deviez'], 0, L('devriez: week 27’s gentle advice.', 'devriez: lời khuyên dịu của tuần 27.')),
        mcq('w28d06-g-e4', 'grammar', 'narration', L('Quand le groupe est arrivé au parc, Karim … déjà choisi les fromages.', 'Quand le groupe est arrivé au parc, Karim … déjà choisi les fromages.'), ['avait', 'a', 'aurait'], 0, L('The earlier past → avait déjà choisi (week 26).', 'Quá khứ xảy ra trước → avait déjà choisi (tuần 26).')),
        mcq('w28d06-g-e5', 'grammar', 'opinions', L('« Je … que le 8 mai est le plus beau jour de mai. » (week 25)', '« Je … que le 8 mai est le plus beau jour de mai. » (tuần 25)'), ['trouve', 'trouverais', 'trouvais'], 0, L('An opinion now → je trouve que + présent.', 'Ý kiến lúc này → je trouve que + présent.')),
        order('w28d06-g-e6', 'grammar', 'si-clauses', L('Put the words in order: “If I won, I would read my story.”', 'Sắp xếp các từ: “Nếu thắng, tôi sẽ đọc câu chuyện của mình.”'),
          ['Si', 'je', 'gagnais,', 'je', 'lirais', 'mon', 'histoire'], L('gagnais → lirais: the imagined machine.', 'gagnais → lirais: cỗ máy tưởng tượng.'), ['lirais', 'Si', 'mon', 'je', 'gagnais,', 'histoire', 'je']),
        mcq('w28d06-g-e7', 'grammar', 'connectors', L('… à la météo d’Hugo, le groupe a acheté le pain avant la fête.', '… à la météo d’Hugo, le groupe a acheté le pain avant la fête.'), ['À cause', 'Grâce', 'Selon'], 1, L('Positive cause → grâce à.', 'Nguyên nhân tích cực → grâce à.')),
      ],
    },
    {
      id: 'w28d06-listen', type: 'listening', skill: 'listening', minutes: { 45: 9, 60: 12 }, outcomes: ['o-cp7-skills'],
      title: L('Listening check', 'Kiểm tra nghe'),
      steps: [
        { id: 'w28d06-l-d1', kind: 'dialogue', heading: L('Le pique-nique du 8 mai', 'Buổi dã ngoại ngày 8 tháng năm'), context: L('Saturday 8 May, noon, by the lake of the Tête d’Or. Flags in the streets, sun on the grass — and a history question.', 'Thứ bảy, ngày 8 tháng năm, giữa trưa, cạnh hồ công viên Tête d’Or. Cờ trên các con phố, nắng trên bãi cỏ — và một câu hỏi lịch sử.'), lines: [
          { sp: 'Yuki', fr: 'J’ai vu des drapeaux partout ce matin. C’est quoi, exactement, la fête d’aujourd’hui ?', en: 'I saw flags everywhere this morning. What exactly is today’s holiday?', vi: 'Sáng nay mình thấy cờ khắp nơi. Hôm nay chính xác là lễ gì vậy?' },
          { sp: 'Bastien', fr: 'Le 8 mai 1945, la guerre a fini en Europe. Alors chaque année, le 8 mai est férié : on fête la victoire, et surtout la paix.', en: 'On 8 May 1945, the war ended in Europe. So every year, 8 May is a public holiday: we celebrate the victory, and above all the peace.', vi: 'Ngày 8 tháng năm 1945, chiến tranh kết thúc ở châu Âu. Nên mỗi năm, ngày 8 tháng năm là ngày nghỉ lễ: người ta kỷ niệm chiến thắng, và trên hết là hòa bình.' },
          { sp: 'Linh', fr: 'Premier mai, huit mai… et jeudi, c’était déjà l’Ascension ! Trois jours fériés en une semaine ?', en: 'The first of May, the eighth of May… and Thursday was already Ascension! Three public holidays in one week?', vi: 'Mùng một tháng năm, mùng tám tháng năm… và thứ năm vừa rồi đã là lễ Thăng Thiên! Ba ngày nghỉ lễ trong một tuần sao?' },
          { sp: 'Karim', fr: 'Bienvenue en mai, Linh ! Si tous les mois étaient comme mai, la France serait un pique-nique permanent.', en: 'Welcome to May, Linh! If every month were like May, France would be one permanent picnic.', vi: 'Chào mừng đến với tháng năm, Linh! Nếu tháng nào cũng như tháng năm, nước Pháp sẽ là một buổi dã ngoại vĩnh viễn.' },
          { sp: 'Omar', fr: 'Moi, je trouve ça très bien : grâce aux jours fériés, le restaurant ferme — et je fais un pique-nique avec vous pour la première fois !', en: 'I think it’s great: thanks to the public holidays, the restaurant closes — and I’m picnicking with you for the first time!', vi: 'Mình thấy thế rất tuyệt: nhờ những ngày nghỉ lễ, nhà hàng đóng cửa — và lần đầu tiên mình được dã ngoại cùng mọi người!' },
          { sp: 'Sofia', fr: 'Et samedi prochain, le 15 ?', en: 'And next Saturday, the 15th?', vi: 'Thế thứ bảy tới, ngày 15?' },
          { sp: 'Linh', fr: 'Le 15 mai, dernier jour du concours ! Mais nos histoires attendent à la médiathèque depuis avril. Nous, on attend juste le 5 juin.', en: '15 May, the contest’s last day! But our stories have been waiting at the library since April. We are just waiting for 5 June.', vi: 'Ngày 15 tháng năm, ngày cuối của cuộc thi! Nhưng truyện của bọn mình đã nằm chờ ở thư viện từ tháng tư. Giờ chỉ còn chờ ngày 5 tháng sáu.' }],
          glossary: [['le drapeau', L('the flag', 'lá cờ')], ['l’Ascension', L('Ascension — a Christian holiday, always a Thursday, a public holiday in France', 'lễ Thăng Thiên — luôn vào thứ năm, là ngày nghỉ lễ ở Pháp')], ['permanent / permanente', L('permanent', 'vĩnh viễn, thường trực')]] },
        mcq('w28d06-l-q1', 'listening', 'traditions', L('What does 8 May celebrate?', 'Ngày 8 tháng năm kỷ niệm điều gì?'), ['The start of summer', 'The music festival', 'The 1945 victory and the peace'], 2, L('on fête la victoire, et surtout la paix.', 'on fête la victoire, et surtout la paix.'), { optionsVi: ['Đầu mùa hè', 'Lễ hội âm nhạc', 'Chiến thắng 1945 và hòa bình'] }),
        mcq('w28d06-l-q2', 'listening', 'si-clauses', L('« Si tous les mois étaient comme mai… » — Karim’s sentence is…', '« Si tous les mois étaient comme mai… » — câu của Karim là…'), ['a real plan', 'an imagined world, for fun', 'a memory'], 1, L('étaient → serait: the imagined machine, used for a joke.', 'étaient → serait: cỗ máy tưởng tượng, dùng để đùa.'), { optionsVi: ['một kế hoạch thật', 'một thế giới tưởng tượng, để đùa vui', 'một kỷ niệm'] }),
        mcq('w28d06-l-q3', 'listening', 'connectors', L('Why can Omar come to the picnic?', 'Vì sao Omar đến được buổi dã ngoại?'), ['He changed jobs', 'He refused to work', 'Thanks to the holiday, the restaurant is closed'], 2, L('grâce aux jours fériés, le restaurant ferme.', 'grâce aux jours fériés, le restaurant ferme.'), { optionsVi: ['Anh ấy đổi việc', 'Anh ấy từ chối đi làm', 'Nhờ ngày nghỉ lễ, nhà hàng đóng cửa'] }),
        mcq('w28d06-l-q4', 'listening', 'narration', L('What happens on 15 May?', 'Ngày 15 tháng năm có gì?'), ['The contest results', 'The contest’s last day — but their stories are already in', 'The June exam'], 1, L('dernier jour du concours — nos histoires attendent depuis avril.', 'dernier jour du concours — nos histoires attendent depuis avril.'), { optionsVi: ['Kết quả cuộc thi', 'Ngày cuối nhận bài — nhưng truyện của họ đã nộp rồi', 'Kỳ thi tháng sáu'] }),
        dictation('w28d06-l-dict1', 'Si tous les mois étaient comme mai, la France serait un pique-nique permanent.', L('Karim’s May theory.', 'Lý thuyết tháng năm của Karim.')),
      ],
    },
    {
      id: 'w28d06-read', type: 'reading', skill: 'reading', minutes: { 45: 8, 60: 10 }, outcomes: ['o-cp7-skills'],
      title: L('Reading check', 'Kiểm tra đọc'),
      steps: [
        { id: 'w28d06-r-text', kind: 'reading', heading: L('Linh’s email to Thu: a week of si', 'Email của Linh gửi Thu: một tuần của si'), words: 117, origin: 'original',
          intro: L('Saturday evening, after the picnic: Linh sums up four weeks of B1 for her cousin — watch every tool at work.', 'Tối thứ bảy, sau buổi dã ngoại: Linh tóm tắt bốn tuần B1 cho chị họ — hãy quan sát mọi công cụ đang làm việc.'),
          paras: [
            'Chère Thu,',
            'Cette semaine, nous avons appris la phrase avec si. Maintenant, je rêve en français : si je gagnais le concours, je lirais mon histoire le 21 juin, à la fête de la musique !',
            'Grande nouvelle : grâce à la grand-mère de Bastien, Grenoble est confirmé — le samedi 26 juin, train de 9 h 15. À cause des examens, un seul jour. Mais quel jour !',
            'Selon un test du magazine, je suis « curieuse mais prudente ». C’est vrai : avant le voyage de Paris, j’avais comparé tous les prix, tu te rappelles ?',
            'Aujourd’hui, pique-nique du 8 mai au bord du lac. Omar est venu pour la première fois. S’il venait à Grenoble aussi, le groupe serait complet !',
            'Je t’embrasse,',
            'Linh'],
          annotations: {
            'a-au-bord': { fr: 'au bord du lac', en: 'by the lake', vi: 'bên bờ hồ', note: null } } },
        mcq('w28d06-r-q1', 'reading', 'si-clauses', L('« Si je gagnais le concours, je lirais mon histoire » — this is…', '« Si je gagnais le concours, je lirais mon histoire » — đây là…'), ['a confirmed plan', 'Linh’s dream in the imagined machine', 'something that already happened'], 1, L('gagnais → lirais: imagined, for now.', 'gagnais → lirais: tưởng tượng, hiện giờ.'), { optionsVi: ['một kế hoạch đã chốt', 'giấc mơ của Linh trong cỗ máy tưởng tượng', 'điều đã xảy ra'] }),
        mcq('w28d06-r-q2', 'reading', 'connectors', L('Find the causes: Grenoble is confirmed… and only one day long…', 'Tìm nguyên nhân: Grenoble được xác nhận… và chỉ kéo dài một ngày…'), ['grâce à the grandmother; à cause de the exams', 'à cause de the grandmother; grâce à the exams', 'both grâce à'], 0, L('Positive cause → grâce à; negative → à cause de.', 'Nguyên nhân tích cực → grâce à; tiêu cực → à cause de.'), { optionsVi: ['grâce à bà; à cause de kỳ thi', 'à cause de bà; grâce à kỳ thi', 'cả hai đều grâce à'] }),
        mcq('w28d06-r-q3', 'reading', 'narration', L('« J’avais comparé tous les prix » — the plus-que-parfait shows the comparing happened…', '« J’avais comparé tous les prix » — plus-que-parfait cho thấy việc so sánh xảy ra…'), ['before the Paris trip', 'during the trip', 'next week'], 0, L('Week 26’s earlier past, still at work.', 'Quá khứ xảy ra trước của tuần 26, vẫn đang làm việc.'), { optionsVi: ['trước chuyến đi Paris', 'trong chuyến đi', 'tuần sau'] }),
        mcq('w28d06-r-q4', 'reading', 'si-clauses', L('« S’il venait à Grenoble aussi, le groupe serait complet » — Omar’s coming is…', '« S’il venait à Grenoble aussi, le groupe serait complet » — việc Omar đi cùng là…'), ['confirmed', 'impossible', 'a hope, in the imagined machine'], 2, L('venait → serait: a wish, not yet a plan.', 'venait → serait: một mong ước, chưa phải kế hoạch.'), { optionsVi: ['đã chốt', 'không thể', 'một hy vọng, trong cỗ máy tưởng tượng'] }),
      ],
    },
    {
      id: 'w28d06-produce', type: 'production', skill: 'writing', minutes: { 45: 10, 60: 14 }, outcomes: ['o-cp7-skills'],
      title: L('Writing and speaking check', 'Kiểm tra viết và nói'),
      steps: [
        { id: 'w28d06-w1', kind: 'write', skill: 'writing',
          prompt: L('In 50–70 words: if you had one extra day per week, what would you do? Use si + imparfait → conditionnel, one opinion (à mon avis / je trouve que) and one grâce à.', 'Trong 50–70 từ: nếu mỗi tuần bạn có thêm một ngày, bạn sẽ làm gì? Dùng si + imparfait → conditionnel, một ý kiến (à mon avis / je trouve que) và một grâce à.'),
          model: 'Si j’avais un jour de plus par semaine, je l’appellerais « le jour pour moi ». Le matin, je dormirais sans réveil ; l’après-midi, je cuisinerais un grand phở, et mes amis viendraient le soir. À mon avis, tout le monde travaillerait mieux grâce à ce jour. Les perdants ? Personne !',
          hints: [{ re: "(?<![a-zà-ÿœ])si j[’\\x27]avais(?![a-zà-ÿœ])|(?<![a-zà-ÿœ])si [a-zà-ÿœ’ ]{0,16}(ais|ait)(?![a-zà-ÿœ])", label: L('The imagined si.', 'Đã có si tưởng tượng.'), miss: L('Open the dream: si j’avais un jour de plus…', 'Mở giấc mơ: si j’avais un jour de plus…') },
            { re: "(?<![a-zà-ÿœ])[a-zà-ÿœ]+r(ais|ait|ions|aient)(?![a-zà-ÿœ])", label: L('Dreamed results in the conditionnel.', 'Đã có kết quả mơ ở conditionnel.'), miss: L('What would you do? je dormirais…, je lirais…', 'Bạn sẽ làm gì? je dormirais…, je lirais…') },
            { re: "(?<![a-zà-ÿœ])(à mon avis|je trouve que|je pense que|je crois que)(?![a-zà-ÿœ])", label: L('An opinion (week 25).', 'Đã có ý kiến (tuần 25).'), miss: L('Add your view: à mon avis…', 'Thêm quan điểm: à mon avis…') },
            { re: "(?<![a-zà-ÿœ])grâce (à|au|aux)(?![a-zà-ÿœ])", label: L('A grâce à.', 'Đã có grâce à.'), miss: L('Thank the day: grâce à ce jour…', 'Cảm ơn ngày đó: grâce à ce jour…') }],
          checklist: [L('si + imparfait, results in the conditionnel.', 'si + imparfait, kết quả ở conditionnel.'), L('One opinion, one grâce à.', 'Một ý kiến, một grâce à.'), L('50 to 70 words.', 'Từ 50 đến 70 từ.')] },
        { id: 'w28d06-s1', kind: 'speak', skill: 'speaking',
          prompt: L('June oral practice: « Si vous pouviez habiter dans une autre ville, où est-ce que vous habiteriez ? » Answer with a choice, two reasons (grâce à, parce que) and one opinion.', 'Luyện thi nói tháng sáu: « Si vous pouviez habiter dans une autre ville, où est-ce que vous habiteriez ? » Trả lời với một lựa chọn, hai lý do (grâce à, parce que) và một ý kiến.'),
          question: 'Si vous pouviez habiter dans une autre ville, où est-ce que vous habiteriez ?', reference: 'Si je pouvais choisir, j’habiterais à Đà Nẵng, près de la mer. Grâce à la plage, je nagerais tous les matins, et je mangerais du poisson très frais. Mais à mon avis, je rentrerais vite à Lyon — parce que mes amis sont ici, et une ville sans amis, c’est une maison sans fenêtres.' },
        { id: 'w28d06-s2', kind: 'speak', skill: 'speaking', optional45: true,
          prompt: L('Retell the four weeks in four sentences: one opinion (25), one past story line (26), one piece of advice (27), one si dream (28).', 'Kể lại bốn tuần trong bốn câu: một ý kiến (25), một câu chuyện quá khứ (26), một lời khuyên (27), một giấc mơ si (28).'),
          question: 'Alors, ces quatre semaines de B1 ?', reference: 'À mon avis, le conditionnel est le plus beau temps du français. Avant, je ne pouvais pas rêver en français — maintenant, si ! En février, Karim avait trouvé un portefeuille, et cette histoire est devenue son texte de concours. À ta place, je participerais l’année prochaine. Et si nous gagnions tous ? Ce serait une belle fête de la musique !' },
      ],
    },
    {
      id: 'w28d06-check', type: 'consolidation', skill: 'review', minutes: { 45: 8, 60: 11 }, outcomes: ['o-cp7-grammar', 'o-cp7-skills'],
      title: L('Checkpoint: weeks 25–28', 'Kiểm tra định kỳ: tuần 25–28'),
      steps: [
        info('w28d06-c-intro', L('Your checkpoint for weeks 25–28', 'Bài kiểm tra định kỳ tuần 25–28'), [
          { t: 'p', text: L('Twelve questions — three per week. Aim for at least ten correct. This is a self-check for practice, not an official or scored test; review any week where you miss more than one question.', 'Mười hai câu hỏi — ba câu mỗi tuần. Hãy cố gắng đúng ít nhất mười câu. Đây là bài tự kiểm tra để luyện tập, không phải bài thi chính thức hay có chấm điểm; hãy ôn lại tuần nào bạn sai nhiều hơn một câu.') },
        ]),
        mcq('w28d06-c1', 'grammar', 'opinions', L('Week 25: « Je … que cette idée est excellente ! »', 'Tuần 25: « Je … que cette idée est excellente ! »'), ['trouve', 'trouverais', 'suis'], 0, L('je trouve que + indicative.', 'je trouve que + lối trần thuật.')),
        mcq('w28d06-c2', 'grammar', 'opinions', L('Week 25: Pour être d’accord à 100 % :', 'Tuần 25: Để đồng ý 100 %:'), ['Absolument !', 'Pas du tout !', 'Peut-être…'], 0, L('absolument = total agreement.', 'absolument = hoàn toàn đồng ý.')),
        mcq('w28d06-c3', 'reading', 'opinions', L('Week 25: « Le service a duré quarante minutes » — fait ou opinion ?', 'Tuần 25: « Le service a duré quarante minutes » — sự kiện hay ý kiến?'), ['Un fait', 'Une opinion'], 0, L('A measurable fact.', 'Một sự kiện đo đếm được.')),
        text('w28d06-c4', 'grammar', 'narration', L('Week 26: complete with fermer: La porte était ouverte — pourtant, je l’___ ! (plus-que-parfait)', 'Tuần 26: hoàn thành với fermer: La porte était ouverte — pourtant, je l’___ ! (plus-que-parfait)'), ['avais fermée', 'avais fermé'], L('The earlier past: je l’avais fermée (written French agrees with l’ = la porte; fermé sounds the same and is accepted for now — see week 21).', 'Quá khứ xảy ra trước: je l’avais fermée (văn viết hòa hợp với l’ = la porte; fermé đọc giống hệt và tạm được chấp nhận — xem tuần 21).'), { frame: 'La porte était ouverte — pourtant, je l’___ !' }),
        mcq('w28d06-c5', 'grammar', 'narration', L('Week 26: Which happened FIRST? « Quand Omar est arrivé, Karim avait choisi les fromages. »', 'Tuần 26: Điều gì xảy ra TRƯỚC? « Quand Omar est arrivé, Karim avait choisi les fromages. »'), ['Omar arrived', 'Karim chose the cheeses'], 1, L('avait choisi = before the arrival.', 'avait choisi = trước khi anh ấy đến.'), { optionsVi: ['Omar đến', 'Karim chọn phô mai'] }),
        mcq('w28d06-c6', 'listening', 'narration', L('Week 26: listen. Which past?', 'Tuần 26: nghe. Thì quá khứ nào?'), ['il a fini', 'il avait fini'], 1, L('[a.vɛ]: avait fini.', '[a.vɛ]: avait fini.'), { audio: 'Quand nous sommes arrivés, il avait fini le gâteau.' }),
        mcq('w28d06-c7', 'grammar', 'polite-phrases', L('Week 27: poliment, au fleuriste :', 'Tuần 27: lịch sự, với người bán hoa:'), ['Je voudrais trois brins, s’il vous plaît.', 'Je veux trois brins.', 'Donnez trois brins.'], 0, L('je voudrais + s’il vous plaît.', 'je voudrais + s’il vous plaît.')),
        text('w28d06-c8', 'grammar', 'obligation', L('Week 27: complete with devoir: À ta place, je garderais mon travail — tu ___ économiser d’abord. (conseil doux)', 'Tuần 27: hoàn thành với devoir: À ta place, je garderais mon travail — tu ___ économiser d’abord. (lời khuyên dịu)'), ['devrais'], L('tu devrais: the r makes it advice.', 'tu devrais: chữ r biến nó thành lời khuyên.'), { frame: 'À ta place, je garderais mon travail — tu ___ économiser d’abord.' }),
        mcq('w28d06-c9', 'listening', 'conditionnel', L('Week 27: listen. Plan or dream?', 'Tuần 27: nghe. Dự định hay giấc mơ?'), ['Plan — ils feront', 'Dream — ils feraient'], 1, L('[fə.ʁɛ]: feraient.', '[fə.ʁɛ]: feraient.'), { audio: 'Avec plus de temps, ils feraient le voyage ensemble.', optionsVi: ['Dự định — ils feront', 'Giấc mơ — ils feraient'] }),
        mcq('w28d06-c10', 'grammar', 'si-clauses', L('Week 28: « Si tu … le temps samedi, viens au parc ! » (réel)', 'Tuần 28: « Si tu … le temps samedi, viens au parc ! » (thật)'), ['as', 'avais', 'aurais'], 0, L('Real machine: si + présent.', 'Cỗ máy thật: si + présent.')),
        text('w28d06-c11', 'grammar', 'si-clauses', L('Week 28: suggest it — Et si on ___ un pique-nique dimanche ? (faire, imparfait)', 'Tuần 28: gợi ý — Et si on ___ un pique-nique dimanche ? (faire, imparfait)'), ['faisait'], L('Et si on faisait… ?', 'Et si on faisait… ?'), { frame: 'Et si on ___ un pique-nique dimanche ?' }),
        mcq('w28d06-c12', 'grammar', 'connectors', L('Week 28: « … la pluie, le match est annulé. »', 'Tuần 28: « … la pluie, le match est annulé. »'), ['Grâce à', 'À cause de', 'Selon'], 1, L('Negative cause → à cause de.', 'Nguyên nhân tiêu cực → à cause de.')),
      ],
    },
  ],
};

day.provenance.created = '2026-12-01';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-12-01', by: 'Claude (AI acting as French teacher) + automated QA', notes: "A passive (le pain était acheté — week 36 material) removed from an exercise prompt; the verb pique-niquer (untaught) replaced with faire un pique-nique; savoir removed from a reference answer. Ascension verified as Thursday 6 May 2027 (Easter 28 March + 39 days) and glossed; the 12-item checkpoint covers three items per week 25–28 with the usual honesty wording. Answer positions rebalanced from 68%." };

require('./_culture')(day);
module.exports = day;
