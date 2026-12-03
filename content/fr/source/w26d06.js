// Week 26 · Day 6 — Week 26 review: the three pasts and the narrative shape; weekly check. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const day = {
  ...meta(26, 6, 'b1', L('Week 26 review: stories delivered', 'Ôn tập tuần 26: những câu chuyện được gửi đi')),
  prerequisites: ['fr-b1-w26-d05'],
  outcomes: [
    { id: 'o-w26-grammar', ...L('Choose between passé composé, imparfait and plus-que-parfait in any story.', 'Chọn đúng giữa passé composé, imparfait và plus-que-parfait trong mọi câu chuyện.') },
    { id: 'o-w26-skills', ...L('Understand, tell and write complete narratives with a backstory.', 'Hiểu, kể và viết những truyện kể hoàn chỉnh có tiền truyện.') },
  ],
  vocabulary: [],
  activities: [
    {
      id: 'w26d06-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 10, 60: 13 }, outcomes: ['o-w26-grammar'],
      title: L('Review: three clocks, one storyteller', 'Ôn tập: ba chiếc đồng hồ, một người kể chuyện'),
      grammarTopic: { id: 'g-w26-review', level: 'b1', title: L('Week 26 grammar review', 'Ôn tập ngữ pháp tuần 26') },
      steps: [
        info('w26d06-g-sum', L('The storyteller’s table', 'Chiếc bàn của người kể chuyện'), [
          { t: 'objective', text: L('This week you gained the third past and the shape of a whole story — review both, and this week’s words.', 'Tuần này bạn có thêm thì quá khứ thứ ba và hình dáng của một truyện kể trọn vẹn — hãy ôn cả hai, cùng từ vựng tuần này.') },
          { t: 'table', head: [L('Tool', 'Công cụ'), L('Job', 'Nhiệm vụ'), L('Example', 'Ví dụ')], rows: [
            ['imparfait', L('the scene', 'khung cảnh'), 'Le couloir était silencieux.'],
            ['plus-que-parfait', L('the backstory (avait / était + participle)', 'tiền truyện (avait / était + phân từ)'), 'Kenji était parti le matin même.'],
            ['passé composé', L('the events', 'các sự việc'), 'Soudain, trois notes ont traversé le couloir.'],
            [L('time markers', 'từ chỉ thời gian'), 'la veille · déjà · soudain · puis · depuis', 'La veille, j’avais tout préparé.'],
            [L('the five steps', 'năm chặng'), L('scene → backstory → events → resolution → last line', 'khung cảnh → tiền truyện → sự việc → hồi kết → câu cuối'), '150 mots, comme au concours !']] },
        ]),
        mcq('w26d06-g-e1', 'grammar', 'narration', L('Quand Mei s’est levée, la porte du salon … ouverte.', 'Quand Mei s’est levée, la porte du salon … ouverte.'), ['était', 'a été', 'est'], 0, L('The scene she found → imparfait.', 'Khung cảnh cô ấy thấy → imparfait.')),
        mcq('w26d06-g-e2', 'grammar', 'narration', L('Pourtant, elle … cette porte avant de se coucher !', 'Pourtant, elle … cette porte avant de se coucher !'), ['a fermé', 'avait fermé', 'fermait'], 1, L('Before going to bed = the earlier past.', 'Trước khi đi ngủ = quá khứ xảy ra trước.')),
        text('w26d06-g-e3', 'grammar', 'narration', L('Complete with traverser: Soudain, trois notes ___ le couloir. (passé composé)', 'Hoàn thành với traverser: Soudain, trois notes ___ le couloir. (passé composé)'), ['ont traversé'], L('soudain + event → passé composé.', 'soudain + sự việc → passé composé.'), { frame: 'Soudain, trois notes ___ le couloir.' }),
        mcq('w26d06-g-e4', 'grammar', 'narration', L('Which happened FIRST? « Quand Karim a regardé, le client avait laissé son portefeuille. »', 'Điều nào xảy ra TRƯỚC? « Quand Karim a regardé, le client avait laissé son portefeuille. »'), ['Karim looked', 'The client left the wallet', 'Both together'], 1, L('avait laissé = before he looked.', 'avait laissé = trước khi anh ấy nhìn.'), { optionsVi: ['Karim nhìn', 'Vị khách để quên ví', 'Cùng lúc'] }),
        text('w26d06-g-e5', 'grammar', 'narration', L('Complete with se coucher: La veille, personne ne ___ avant minuit. (plus-que-parfait)', 'Hoàn thành với se coucher: La veille, personne ne ___ avant minuit. (plus-que-parfait)'), ['s’était couché'], L('Reflexive pluperfect with être.', 'Phản thân ở plus-que-parfait với être.'), { frame: 'La veille, personne ne ___ avant minuit.' }),
        order('w26d06-g-e6', 'grammar', 'narration', L('Put the words in order: “The machine had eaten my suitcase!”', 'Sắp xếp các từ: “Cái máy đã nuốt va li của tôi!”'),
          ['La', 'machine', 'avait', 'mangé', 'ma', 'valise'], L('avait + mangé: the backstory.', 'avait + mangé: tiền truyện.'), ['mangé', 'La', 'valise', 'avait', 'ma', 'machine']),
        mcq('w26d06-g-e7', 'grammar', 'narration', L('« Hier, j’ai vu Léa. » — why NOT j’avais vu?', '« Hier, j’ai vu Léa. » — vì sao KHÔNG dùng j’avais vu?'), ['A single event with no later past to lean on', 'hier is future', 'voir never takes avoir'], 0, L('The pluperfect needs a later past anchor.', 'Plus-que-parfait cần một mốc quá khứ muộn hơn.'), { optionsVi: ['Sự việc đơn lẻ, không có mốc quá khứ muộn hơn', 'hier là tương lai', 'voir không bao giờ đi với avoir'] }),
      ],
    },
    {
      id: 'w26d06-listen', type: 'listening', skill: 'listening', minutes: { 45: 9, 60: 12 }, outcomes: ['o-w26-skills'],
      title: L('Listening check', 'Kiểm tra nghe'),
      steps: [
        { id: 'w26d06-l-d1', kind: 'dialogue', heading: L('À l’accueil de la médiathèque', 'Ở quầy tiếp đón thư viện'), context: L('Saturday 24 April. Mei, Yuki and Linh hand in their stories — three weeks before the deadline.', 'Thứ bảy, ngày 24 tháng tư. Mei, Yuki và Linh nộp truyện — ba tuần trước hạn chót.'), lines: [
          { sp: 'La bibliothécaire', fr: 'Bonjour ! Trois histoires d’un coup ? Le jury sera content.', en: 'Hello! Three stories at once? The jury will be pleased.', vi: 'Xin chào! Ba câu chuyện cùng lúc à? Ban giám khảo sẽ vui lắm.' },
          { sp: 'Mei', fr: 'Mon histoire parle d’un chat qui avait appris le piano — enfin, presque !', en: 'My story is about a cat that had learned the piano — well, almost!', vi: 'Truyện của tôi kể về một con mèo đã học dương cầm — à thì, gần như vậy!' },
          { sp: 'La bibliothécaire', fr: 'Ah, c’est vous, l’histoire du piano de minuit ! Votre atelier d’écriture de janvier m’avait déjà montré votre talent.', en: 'Ah, you’re the midnight-piano story! Your January writing workshop had already shown me your talent.', vi: 'À, chị là tác giả truyện dương cầm lúc nửa đêm! Buổi thực hành viết hồi tháng một đã cho tôi thấy tài năng của chị rồi.' },
          { sp: 'Yuki', fr: 'Moi, c’est l’histoire d’une machine qui avait mangé ma valise. Tout est vrai — malheureusement !', en: 'Mine is the story of a machine that had eaten my suitcase. All true — unfortunately!', vi: 'Của tôi là chuyện cái máy đã nuốt va li. Tất cả đều thật — tiếc là vậy!' },
          { sp: 'Linh', fr: 'Et moi, la petite fille de l’aéroport. J’avais écrit une première version trop longue : cent quatre-vingts mots. Alors hier, j’ai coupé trente mots — le règlement, c’est le règlement.', en: 'And me, the little girl from the airport. I had written a first version that was too long: a hundred and eighty words. So yesterday I cut thirty words — rules are rules.', vi: 'Còn tôi, cô bé ở sân bay. Tôi đã viết bản đầu quá dài: một trăm tám mươi từ. Nên hôm qua tôi cắt ba mươi từ — thể lệ là thể lệ.' },
          { sp: 'La bibliothécaire', fr: 'Bravo. Résultats le 5 juin — et peut-être, la fête de la musique pour vous trois. Bonne chance !', en: 'Well done. Results on 5 June — and perhaps the music festival for the three of you. Good luck!', vi: 'Hoan hô. Kết quả ngày 5 tháng sáu — và biết đâu, lễ hội âm nhạc cho cả ba. Chúc may mắn!' },
          { sp: 'Mei', fr: 'Et Karim ? — Il arrive demain avec son portefeuille. La version vraie, sans ministre !', en: 'And Karim? — He’s coming tomorrow with his wallet story. The true version, without the minister!', vi: 'Thế còn Karim? — Mai anh ấy đến với chuyện chiếc ví. Phiên bản thật, không có bộ trưởng!' }],
          glossary: [['le/la bibliothécaire', L('the librarian', 'thủ thư')], ['d’un coup', L('at once, in one go', 'cùng một lúc')], ['couper', L('to cut (week 20)', 'cắt (tuần 20)')]] },
        mcq('w26d06-l-q1', 'listening', 'narration', L('« Un chat qui avait appris le piano » — had learned, because…', '« Un chat qui avait appris le piano » — “đã học”, vì…'), ['it happened before the night of the story', 'cats learn fast', 'it is the future'], 0, L('The pluperfect inside her summary.', 'Plus-que-parfait trong phần tóm tắt của cô ấy.'), { optionsVi: ['việc đó xảy ra trước đêm trong truyện', 'mèo học nhanh', 'đó là tương lai'] }),
        mcq('w26d06-l-q2', 'listening', 'narration', L('What had Linh done wrong at first?', 'Ban đầu Linh đã làm gì chưa đúng?'), ['Written 180 words — too long', 'Missed the deadline', 'Invented a minister'], 0, L('J’avais écrit une première version trop longue.', 'J’avais écrit une première version trop longue.'), { optionsVi: ['Viết 180 từ — quá dài', 'Lỡ hạn chót', 'Bịa ra một bộ trưởng'] }),
        mcq('w26d06-l-q3', 'listening', 'narration', L('How did the librarian already know Mei?', 'Vì sao thủ thư đã biết Mei?'), ['From the January writing workshop', 'From the café', 'From Kenji'], 0, L('Votre atelier d’écriture de janvier m’avait déjà montré votre talent.', 'Votre atelier d’écriture de janvier m’avait déjà montré votre talent.'), { optionsVi: ['Từ buổi thực hành viết tháng một', 'Từ quán cà phê', 'Từ Kenji'] }),
        mcq('w26d06-l-q4', 'listening', 'narration', L('Which version will Karim submit?', 'Karim sẽ nộp phiên bản nào?'), ['The one with the minister', 'The true version', 'A new invented one'], 1, L('La version vraie, sans ministre !', 'La version vraie, sans ministre !'), { optionsVi: ['Bản có bộ trưởng', 'Bản thật', 'Một bản bịa mới'] }),
        dictation('w26d06-l-dict1', 'J’avais écrit une version trop longue, alors j’ai coupé trente mots.', L('Backstory + event: the editor’s sentence.', 'Tiền truyện + sự việc: câu của người biên tập.')),
      ],
    },
    {
      id: 'w26d06-read', type: 'reading', skill: 'reading', minutes: { 45: 8, 60: 10 }, outcomes: ['o-w26-skills'],
      title: L('Reading check', 'Kiểm tra đọc'),
      steps: [
        { id: 'w26d06-r-text', kind: 'reading', heading: L('Linh’s email to Thu: a week of stories', 'Email của Linh gửi Thu: một tuần của những câu chuyện'), words: 110, origin: 'original',
          intro: L('Sunday evening: Linh tells Thu about the contest week — spot the three pasts at work.', 'Tối chủ nhật: Linh kể cho Thu về tuần dự thi — hãy nhận ra ba thì quá khứ đang làm việc.'),
          paras: [
            'Chère Thu,',
            'Cette semaine, tout le monde écrivait des histoires ! La médiathèque a organisé un concours — 150 mots, une histoire vraie.',
            'Vendredi, on a fait une soirée des histoires au café. Yuki avait le trac, et au milieu de son histoire, un mot a disparu de sa mémoire. Mais elle avait bien écouté Mme Dubois : elle a décrit la chose — « la machine qui garde les valises » — et tout le monde a compris !',
            'Moi, j’ai raconté mon arrivée à Lyon. Avant de commencer, j’avais peur ; après, j’étais fière. Samedi, nous avons déposé nos histoires à la médiathèque.',
            'Résultats le 5 juin — je te raconterai la suite !',
            'Je t’embrasse,',
            'Linh'],
          annotations: {
            'a-fiere': { fr: 'fier / fière', en: 'proud', vi: 'tự hào', note: null },
            'a-deposer': { fr: 'déposer', en: 'to drop off, to hand in', vi: 'nộp, gửi lại', note: null } } },
        mcq('w26d06-r-q1', 'reading', 'narration', L('« Tout le monde écrivait des histoires » — the imparfait paints…', '« Tout le monde écrivait des histoires » — imparfait vẽ nên…'), ['the week’s atmosphere', 'one single event', 'the future'], 0, L('The scene of the whole week.', 'Khung cảnh của cả tuần.'), { optionsVi: ['không khí của cả tuần', 'một sự việc đơn lẻ', 'tương lai'] }),
        mcq('w26d06-r-q2', 'reading', 'narration', L('« Elle avait bien écouté Mme Dubois » — this explains…', '« Elle avait bien écouté Mme Dubois » — câu này lý giải…'), ['why Yuki could repair her blank', 'why Yuki forgot', 'why the café was full'], 0, L('The earlier listening prepared the repair.', 'Việc lắng nghe từ trước đã chuẩn bị cho cú sửa chữa.'), { optionsVi: ['vì sao Yuki sửa được chỗ quên', 'vì sao Yuki quên', 'vì sao quán đông'] }),
        mcq('w26d06-r-q3', 'reading', 'narration', L('How did Linh feel before and after telling her story?', 'Linh cảm thấy thế nào trước và sau khi kể?'), ['Afraid, then proud', 'Proud, then afraid', 'Calm both times'], 0, L('j’avais peur ; après, j’étais fière.', 'j’avais peur ; après, j’étais fière.'), { optionsVi: ['Sợ, rồi tự hào', 'Tự hào, rồi sợ', 'Bình tĩnh cả hai lần'] }),
        mcq('w26d06-r-q4', 'reading', 'narration', L('« Je te raconterai la suite » — which tense closes the letter?', '« Je te raconterai la suite » — thì nào khép lại lá thư?'), ['futur simple', 'plus-que-parfait', 'imparfait'], 0, L('The story continues on 5 June.', 'Câu chuyện tiếp tục vào ngày 5 tháng sáu.')),
      ],
    },
    {
      id: 'w26d06-produce', type: 'production', skill: 'writing', minutes: { 45: 10, 60: 14 }, outcomes: ['o-w26-skills'],
      title: L('Writing and speaking check', 'Kiểm tra viết và nói'),
      steps: [
        { id: 'w26d06-w1', kind: 'write', skill: 'writing',
          prompt: L('In 50–70 words, tell the story of YOUR week: the scene (imparfait), one thing that had happened before (plus-que-parfait), one event (passé composé), and a last line in the present.', 'Trong 50–70 từ, kể câu chuyện TUẦN của bạn: khung cảnh (imparfait), một điều đã xảy ra từ trước (plus-que-parfait), một sự việc (passé composé), và câu cuối ở hiện tại.'),
          model: 'Cette semaine, j’étais fatiguée : la semaine d’avant, j’avais trop travaillé. Mercredi soir, une amie a frappé à ma porte, avec une soupe chaude et un film drôle. Nous avons ri jusqu’à minuit. Elle était venue sans téléphoner — comme avant, comme toujours. Depuis mercredi, je dors mieux. Les amis, c’est le meilleur médicament.',
          hints: [{ re: "(?<![a-zà-ÿœ])(étais|était|étaient|avais peur|faisait)(?![a-zà-ÿœ])", label: L('A scene.', 'Đã có khung cảnh.'), miss: L('Paint the week: j’étais…, il faisait…', 'Vẽ khung cảnh tuần: j’étais…, il faisait…') },
            { re: "(?<![a-zà-ÿœ])(avais|avait|avions|avaient) [a-zéèêâîôç]+(é|u|i|t|s)(?![a-zà-ÿœ])|(?<![a-zà-ÿœ])(étais|était|étions|étaient) [a-zà-ÿœ]+(é|ée|és|ées)(?![a-zà-ÿœ])", label: L('A backstory.', 'Đã có tiền truyện.'), miss: L('One step further back: j’avais…, elle était venue…', 'Lùi thêm một bước: j’avais…, elle était venue…') },
            { re: '(?<![a-zà-ÿœ])depuis(?![a-zà-ÿœ])|(?<![a-zà-ÿœ])(maintenant|aujourd[’\\x27]hui)(?![a-zà-ÿœ])', label: L('A landing in today.', 'Đã có cú đáp về hôm nay.'), miss: L('Land the ending: depuis…, maintenant…', 'Đáp cái kết: depuis…, maintenant…') }],
          checklist: [L('Three pasts, each doing its own job.', 'Ba thì quá khứ, mỗi thì một nhiệm vụ.'), L('50 to 70 words.', 'Từ 50 đến 70 từ.')] },
        { id: 'w26d06-s1', kind: 'speak', skill: 'speaking',
          prompt: L('June practice: answer aloud — Racontez un souvenir important. Scene, backstory, events, and why it matters today.', 'Luyện cho tháng sáu: trả lời to — Racontez un souvenir important. Khung cảnh, tiền truyện, sự việc, và vì sao nó quan trọng hôm nay.'),
          question: 'Racontez-moi un souvenir important pour vous.', reference: 'C’était mon dernier soir au Vietnam. Ma grand-mère avait préparé mon plat préféré, et toute la famille était là. À la fin du repas, elle m’a donné une petite boîte. Dans la boîte, il y avait son secret du phở, écrit à la main. Depuis, ce petit papier voyage avec moi, de cuisine en cuisine.' },
        { id: 'w26d06-s2', kind: 'speak', skill: 'speaking', optional45: true,
          prompt: L('Retell the week-16 wallet story in three sentences — one per past tense.', 'Kể lại chuyện chiếc ví của tuần 16 trong ba câu — mỗi câu một thì quá khứ.'),
          question: 'L’histoire du portefeuille, version trois phrases !', reference: 'C’était un jeudi de février, et le café était calme. Un client avait laissé son portefeuille sur la table. Karim a attendu jusqu’à midi — et le client est revenu, très content !' },
      ],
    },
    {
      id: 'w26d06-check', type: 'consolidation', skill: 'review', minutes: { 45: 8, 60: 11 }, outcomes: ['o-w26-grammar', 'o-w26-skills'],
      title: L('Weekly check', 'Kiểm tra tuần'),
      steps: [
        info('w26d06-c-intro', L('Your week 26 self-check', 'Tự kiểm tra tuần 26'), [
          { t: 'p', text: L('Ten questions on this week. Aim for at least eight correct. This is a self-check for practice, not an official or scored test; review any lesson where you miss more than one question.', 'Mười câu hỏi về tuần này. Hãy cố gắng đúng ít nhất tám câu. Đây là bài tự kiểm tra để luyện tập, không phải bài thi chính thức hay có chấm điểm; hãy ôn lại bài học nào bạn sai nhiều hơn một câu.') },
        ]),
        mcq('w26d06-c1', 'grammar', 'narration', L('Quand je suis arrivé, le film … commencé.', 'Quand je suis arrivé, le film … commencé.'), ['avait déjà', 'a déjà', 'aura'], 0, L('commencer takes avoir: avait déjà commencé.', 'commencer đi với avoir: avait déjà commencé.')),
        text('w26d06-c2', 'grammar', 'narration', L('Complete with partir: Le train ___ quand nous sommes arrivés. (plus-que-parfait)', 'Hoàn thành với partir: Le train ___ quand nous sommes arrivés. (plus-que-parfait)'), ['était parti', 'était déjà parti'], L('partir takes être: était parti.', 'partir đi với être: était parti.'), { frame: 'Le train ___ quand nous sommes arrivés.' }),
        mcq('w26d06-c3', 'grammar', 'narration', L('Elle était fatiguée parce qu’elle … toute la nuit.', 'Elle était fatiguée parce qu’elle … toute la nuit.'), ['travaillait', 'avait travaillé', 'a travaillé'], 1, L('The working came before the tiredness.', 'Việc làm đêm xảy ra trước cơn mệt.')),
        mcq('w26d06-c4', 'grammar', 'narration', L('« Hier, j’… au cinéma. » (one simple event)', '« Hier, j’… au cinéma. » (một sự việc đơn lẻ)'), ['étais allé', 'suis allé', 'allais'], 1, L('No later anchor → passé composé.', 'Không có mốc muộn hơn → passé composé.')),
        mcq('w26d06-c5', 'listening', 'narration', L('Listen. Which past?', 'Nghe. Thì quá khứ nào?'), ['a fermé', 'avait fermé'], 1, L('[a.vɛ]: the stretched helper.', '[a.vɛ]: trợ động từ kéo dài.'), { audio: 'Quelqu’un avait fermé la fenêtre avant la nuit.' }),
        text('w26d06-c6', 'grammar', 'narration', L('Complete with oublier: J’ai ouvert mon sac : j’___ mon livre ! (plus-que-parfait)', 'Hoàn thành với oublier: J’ai ouvert mon sac : j’___ mon livre ! (plus-que-parfait)'), ['avais oublié'], L('The forgetting came first.', 'Việc quên xảy ra trước.'), { frame: 'J’ai ouvert mon sac : j’___ mon livre !' }),
        mcq('w26d06-c7', 'grammar', 'narration', L('La scène d’une histoire s’écrit…', 'Khung cảnh của một câu chuyện được viết bằng…'), ['au passé composé', 'à l’imparfait', 'au futur'], 1, L('imparfait = the scene.', 'imparfait = khung cảnh.')),
        mcq('w26d06-c8', 'grammar', 'narration', L('« Soudain, … »', '« Soudain, … »'), ['le chat marchait sur le piano.', 'le chat avait marché sur le piano.', 'trois notes ont traversé le couloir.'], 2, L('soudain + event → passé composé.', 'soudain + sự việc → passé composé.')),
        mcq('w26d06-c9', 'listening', 'narration', L('Listen. What happened FIRST?', 'Nghe. Điều gì xảy ra TRƯỚC?'), ['She arrived', 'He had prepared dinner', 'They ate'], 1, L('il avait préparé — before her arrival.', 'il avait préparé — trước khi cô ấy đến.'), { audio: 'Quand elle est arrivée, il avait préparé le dîner, et ils ont mangé ensemble.', optionsVi: ['Cô ấy đến', 'Anh ấy đã chuẩn bị bữa tối', 'Họ ăn'] }),
        mcq('w26d06-c10', 'grammar', 'narration', L('Exagérer, mentir ou avouer ? « Bon, d’accord : le ministre n’existe pas. »', 'Exagérer, mentir hay avouer? « Bon, d’accord : le ministre n’existe pas. »'), ['exagérer', 'mentir', 'avouer'], 2, L('Admitting the truth → avouer.', 'Thú nhận sự thật → avouer.')),
      ],
    },
  ],
};

day.provenance.created = '2026-12-01';

day.provenance.created = '2026-12-01';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-12-01', by: 'Claude (AI acting as French teacher) + automated QA', notes: "The retired self-correction device tried to come back twice (dedans… pardon; la mienne… euh) — both cleaned, la mienne being an untaught possessive pronoun; était déjà (a defensible colloquial alternative) removed from a distractor set; feuille replaced. Timeline checked: Mon 19 – Sat 24 April 2027, Thursday exchange day respected." };

require('./_culture')(day);
module.exports = day;
