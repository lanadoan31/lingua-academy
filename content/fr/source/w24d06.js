// Week 24 · Day 6 — A2 milestone: four-skill review of weeks 13–24 and the 24-item self-check. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const day = {
  ...meta(24, 6, 'a2', L('The A2 milestone: look how far you have come', 'Mốc A2: hãy nhìn lại chặng đường của bạn')),
  prerequisites: ['fr-a2-w24-d05'],
  outcomes: [
    { id: 'o-a2-grammar', ...L('Use the whole A2 toolbox: both past tenses, the future, reflexives, pronouns, comparisons, qui / que / où, linking words.', 'Dùng trọn bộ đồ nghề A2: hai thì quá khứ, tương lai, phản thân, đại từ, so sánh, qui / que / où, từ nối.') },
    { id: 'o-a2-skills', ...L('Understand and produce real conversations, stories and letters at A2 level.', 'Hiểu và tạo ra hội thoại, câu chuyện và thư từ thực tế ở trình độ A2.') },
  ],
  vocabulary: [],
  activities: [
    {
      id: 'w24d06-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 8, 60: 10 }, outcomes: ['o-a2-grammar'],
      title: L('Review: A2 at a glance', 'Ôn tập: A2 trong một cái nhìn'),
      grammarTopic: { id: 'g-a2-milestone', level: 'a2', title: L('A2 grammar review (weeks 13–24)', 'Ôn tập ngữ pháp A2 (tuần 13–24)') },
      steps: [
        info('w24d06-g-sum', L('Twelve weeks in one table', 'Mười hai tuần trong một bảng'), [
          { t: 'objective', text: L('In January you could describe your day. Now you tell stories, compare, promise, write letters and hold conversations. Here is the whole A2 toolbox.', 'Hồi tháng một, bạn mới tả được một ngày của mình. Giờ bạn kể chuyện, so sánh, hứa hẹn, viết thư và trò chuyện. Đây là trọn bộ đồ nghề A2.') },
          { t: 'table', head: [L('Tool', 'Công cụ'), L('Example', 'Ví dụ')], rows: [
            [L('passé composé — events (13–14)', 'passé composé — sự việc (13–14)'), 'j’ai mangé · je suis arrivée'],
            [L('imparfait — backgrounds and habits (15–16)', 'imparfait — bối cảnh và thói quen (15–16)'), 'il pleuvait · je jouais tous les soirs'],
            [L('reflexives (17)', 'phản thân (17)'), 'je me lève · nous nous sommes couchés'],
            [L('comparisons (18)', 'so sánh (18)'), 'plus grand que · le plus beau quartier'],
            [L('devoir, il faut (20)', 'devoir, il faut (20)'), 'tu dois rester au lit · il faut réviser'],
            [L('object pronouns (21)', 'đại từ tân ngữ (21)'), 'je l’invite · je leur téléphone'],
            [L('futur simple; si and quand (22)', 'futur simple; si và quand (22)'), 'j’irai · si tu viens, nous irons'],
            [L('qui, que, où; linking words (23)', 'qui, que, où; từ nối (23)'), 'le café où il travaille · donc, pourtant'],
            [L('conversations and letters (24)', 'hội thoại và thư từ (24)'), 'On peut se tutoyer ? · Cordialement,']] },
        ]),
        mcq('w24d06-g-e1', 'grammar', 'pc-imparfait', L('Je … tranquillement quand Bastien a crié « Poisson d’avril ! »', 'Je … tranquillement quand Bastien a crié « Poisson d’avril ! »'), ['lisais', 'ai lu', 'lirai'], 0, L('Background (imparfait) + event (passé composé).', 'Bối cảnh (imparfait) + sự việc (passé composé).')),
        text('w24d06-g-e2', 'grammar', 'future', L('Complete with être: Quand tu ___ à Hanoï, écris-nous !', 'Hoàn thành với être: Quand tu ___ à Hanoï, écris-nous !'), ['seras'], L('quand + future: tu seras.', 'quand + tương lai: tu seras.'), { frame: 'Quand tu ___ à Hanoï, écris-nous !' }),
        mcq('w24d06-g-e3', 'grammar', 'relatives', L('L’A2 est un niveau … on raconte sa vie — au passé, au présent et au futur.', 'A2 là trình độ … người ta kể về cuộc đời mình — ở quá khứ, hiện tại và tương lai.'), ['que', 'où', 'qui'], 1, L('At that level → où.', 'Ở trình độ đó → où.')),
        mcq('w24d06-g-e4', 'grammar', 'object-pronouns', L('Ces douze semaines ? Je ne … oublierai jamais !', 'Mười hai tuần này á? Je ne … oublierai jamais !'), ['les', 'leur', 'la'], 0, L('les semaines → les.', 'les semaines → les.')),
        order('w24d06-g-e5', 'grammar', 'connectors', L('Put the words in order: “I revised, so I will pass.”', 'Sắp xếp các từ: “Tôi đã ôn bài, vì vậy tôi sẽ đỗ.”'),
          ['J’ai', 'révisé,', 'donc', 'je', 'réussirai'], L('Past cause, donc, future result.', 'Nguyên nhân quá khứ, donc, kết quả tương lai.'), ['donc', 'réussirai', 'J’ai', 'je', 'révisé,']),
      ],
    },
    {
      id: 'w24d06-listen', type: 'listening', skill: 'listening', minutes: { 45: 8, 60: 11 }, outcomes: ['o-a2-skills'],
      title: L('Listening check', 'Kiểm tra nghe'),
      steps: [
        { id: 'w24d06-l-d1', kind: 'dialogue', heading: L('Regardez le chemin !', 'Hãy nhìn lại chặng đường!'), context: L('Wednesday 7 April. Mme Dubois closes the A2 book with one question: and in January, you were how?', 'Thứ tư, ngày 7 tháng tư. Cô Dubois khép lại chương trình A2 với một câu hỏi: hồi tháng một, các bạn thế nào?'), lines: [
          { sp: 'Mme Dubois', fr: 'Dernière page du niveau A2, mes amis. Souvenez-vous : en janvier, nous commencions le passé composé. Vous aviez peur !', en: 'Last page of A2, my friends. Remember: in January we were starting the passé composé. You were afraid!', vi: 'Trang cuối của trình độ A2, các bạn của tôi. Hãy nhớ lại: hồi tháng một, chúng ta mới bắt đầu passé composé. Các bạn đã sợ lắm!' },
          { sp: 'Minh', fr: 'C’est vrai ! Le jour où vous avez dit « imparfait », je voulais rentrer à Hué.', en: 'It’s true! The day you said “imparfait”, I wanted to go home to Hue.', vi: 'Đúng vậy! Cái ngày cô nói « imparfait », em đã muốn về Huế luôn.' },
          { sp: 'Sofia', fr: 'Et maintenant, Minh raconte des histoires qui durent dix minutes — avec les deux temps !', en: 'And now Minh tells stories that last ten minutes — with both tenses!', vi: 'Còn bây giờ, Minh kể những câu chuyện dài mười phút — với cả hai thì!' },
          { sp: 'Anna', fr: 'Moi, j’écrivais trois phrases avec le dictionnaire. Hier, j’ai écrit une vraie lettre à ma grand-mère — sans dictionnaire.', en: 'Me, I used to write three sentences with the dictionary. Yesterday I wrote a real letter to my grandmother — without a dictionary.', vi: 'Còn em, trước đây em viết ba câu với từ điển. Hôm qua, em đã viết một lá thư thật cho bà — không cần từ điển.' },
          { sp: 'Mme Dubois', fr: 'Voilà le niveau A2 : vous racontez le passé, vous faites des projets, vous écrivez des lettres. En juin, vous me montrerez tout ça. Et après l’été… le niveau B1 nous attendra !', en: 'That is A2: you tell the past, you make plans, you write letters. In June you will show me all of it. And after the summer… B1 will be waiting for us!', vi: 'Đó chính là A2: các bạn kể quá khứ, lập kế hoạch, viết thư. Tháng sáu, các bạn sẽ cho tôi thấy tất cả. Và sau mùa hè… trình độ B1 sẽ chờ chúng ta!' },
          { sp: 'Linh', fr: 'Alors ce soir, on fête ça au café — c’est Karim qui offre le chocolat chaud… s’il est d’accord !', en: 'Then tonight we celebrate at the café — Karim is offering the hot chocolate… if he agrees!', vi: 'Vậy tối nay cả lớp ăn mừng ở quán — Karim sẽ đãi sô-cô-la nóng… nếu cậu ấy đồng ý!' }],
          glossary: [['Souvenez-vous', L('remember! (the imperative of se souvenir, week 23)', 'hãy nhớ lại! (mệnh lệnh của se souvenir, tuần 23)')]] },
        mcq('w24d06-l-q1', 'listening', 'pc-imparfait', L('« En janvier, nous commencions le passé composé » — commencions is…', '« En janvier, nous commencions le passé composé » — commencions là…'), ['passé composé', 'imparfait (a background)', 'futur'], 1, L('A scene in the past → imparfait.', 'Một bối cảnh trong quá khứ → imparfait.'), { optionsVi: ['passé composé', 'imparfait (bối cảnh)', 'tương lai'] }),
        mcq('w24d06-l-q2', 'listening', 'conversation', L('What did Anna do yesterday?', 'Hôm qua Anna đã làm gì?'), ['Wrote three sentences', 'Wrote a real letter without a dictionary', 'Phoned Sofia'], 1, L('j’ai écrit une vraie lettre — sans dictionnaire.', 'j’ai écrit une vraie lettre — sans dictionnaire.'), { optionsVi: ['Viết ba câu', 'Viết một lá thư thật không cần từ điển', 'Gọi cho Sofia'] }),
        mcq('w24d06-l-q3', 'listening', 'future', L('What waits after the summer?', 'Điều gì chờ sau mùa hè?'), ['The B1 level', 'Another A2 exam', 'A new classroom'], 0, L('le niveau B1 nous attendra.', 'le niveau B1 nous attendra.'), { optionsVi: ['Trình độ B1', 'Một kỳ thi A2 khác', 'Một phòng học mới'] }),
        dictation('w24d06-l-dict1', 'Vous racontez le passé et vous faites des projets.', L('The two halves of A2 in one sentence.', 'Hai nửa của A2 trong một câu.')),
      ],
    },
    {
      id: 'w24d06-read', type: 'reading', skill: 'reading', minutes: { 45: 7, 60: 9 }, outcomes: ['o-a2-skills'],
      title: L('Reading check', 'Kiểm tra đọc'),
      steps: [
        { id: 'w24d06-r-text', kind: 'reading', heading: L('On the class blog: « Six mois »', 'Trên blog của lớp: « Six mois »'), words: 127, origin: 'original',
          intro: L('Linh closes the A2 chapter with a post about the road travelled.', 'Linh khép lại chương A2 bằng một bài viết về chặng đường đã qua.'),
          paras: [
            'Il y a six mois, je suis arrivée à Lyon sous la pluie, avec deux valises et trois mots de français. Le premier soir, j’ai téléphoné à ma mère et j’ai pleuré un peu.',
            'Aujourd’hui, je raconte mes journées en français. Je connais un café où on me dit « comme d’habitude ? », des amis qui viennent de cinq pays, et une ville que j’aime.',
            'Hier, Mme Dubois nous a demandé notre plus grand progrès. Minh a dit : « les histoires ». Sofia : « le téléphone ». Moi, j’ai répondu : « oser ».',
            'En juin, il y aura l’examen. Si je travaille un peu chaque jour, je réussirai. Et quand je serai à Hanoï cet été, je parlerai français… avec ma grand-mère, qui apprendra trois mots pour moi !'],
          annotations: {} },
        mcq('w24d06-r-q1', 'reading', 'pc-imparfait', L('How did Linh arrive six months ago?', 'Sáu tháng trước Linh đến như thế nào?'), ['In the rain, with two suitcases', 'By train, with her mother', 'In the summer, alone'], 0, L('sous la pluie, avec deux valises (her week-16 story).', 'sous la pluie, avec deux valises (câu chuyện tuần 16 của cô ấy).'), { optionsVi: ['Dưới mưa, với hai va li', 'Bằng tàu, cùng mẹ', 'Vào mùa hè, một mình'] }),
        mcq('w24d06-r-q2', 'reading', 'relatives', L('« Un café où on me dit “comme d’habitude ?” » — this shows…', '« Un café où on me dit “comme d’habitude ?” » — điều này cho thấy…'), ['she works there', 'she dislikes it', 'she is a regular there'], 2, L('They know her usual order — she belongs.', 'Họ biết món quen của cô ấy — cô ấy đã thuộc về nơi này.'), { optionsVi: ['cô ấy làm việc ở đó', 'cô ấy không thích nơi đó', 'cô ấy là khách quen ở đó'] }),
        mcq('w24d06-r-q3', 'reading', 'conversation', L('What was Linh’s biggest progress, in her own word?', 'Tiến bộ lớn nhất của Linh, theo chính cô ấy?'), ['The stories', 'The phone', 'Daring'], 2, L('« oser » — to dare.', '« oser » — dám.'), { optionsVi: ['Những câu chuyện', 'Điện thoại', 'Sự mạnh dạn'] }),
        mcq('w24d06-r-q4', 'reading', 'future', L('« Si je travaille un peu chaque jour, je réussirai » — the pattern is…', '« Si je travaille un peu chaque jour, je réussirai » — mẫu câu là…'), ['si + présent → futur', 'quand + futur', 'si + futur'], 0, L('The A2 condition, one last time.', 'Mẫu điều kiện của A2, một lần cuối.'), { optionsVi: ['si + présent → futur', 'quand + futur', 'si + futur'] }),
      ],
    },
    {
      id: 'w24d06-produce', type: 'production', skill: 'writing', minutes: { 45: 10, 60: 14 }, outcomes: ['o-a2-skills'],
      title: L('Writing and speaking check', 'Kiểm tra viết và nói'),
      steps: [
        { id: 'w24d06-w1', kind: 'write', skill: 'writing',
          prompt: L('Your own « Six mois » (70–90 words): how you started (imparfait or passé composé), what you can do now (present), one si or quand sentence about what comes next. Reread with the five questions from day 4!', '« Six mois » của riêng bạn (70–90 từ): bạn đã bắt đầu thế nào (imparfait hoặc passé composé), bây giờ bạn làm được gì (hiện tại), một câu si hoặc quand về chặng tiếp theo. Đọc lại với năm câu hỏi của ngày 4!'),
          model: 'Quand j’ai commencé ce cours, je ne connaissais que « bonjour » et « merci ». Les verbes étaient un mur trop haut. Aujourd’hui, je raconte ma journée, j’écris des messages à mes amis, et je comprends des conversations qui vont vite. Je fais encore des fautes, pourtant je n’ai plus peur : une faute, ça se corrige. Quand je finirai ce cours, je parlerai avec tout le monde — et si un jour je visite la France, je commanderai mon café en français !',
          hints: [{ re: "(?<![a-zà-ÿœ])(quand j['’]ai commencé|au début|il y a .{1,20} mois)", label: L('How it started.', 'Đã có đoạn khởi đầu.'), miss: L('Start at the start: quand j’ai commencé… / il y a six mois…', 'Bắt đầu từ lúc khởi đầu: quand j’ai commencé… / il y a six mois…') },
            { re: "(?<![a-zà-ÿœ])(aujourd['’]hui|maintenant)(?![a-zà-ÿœ])", label: L('The now.', 'Đã có hiện tại.'), miss: L('Say what you can do now: aujourd’hui, je…', 'Nói điều bạn làm được bây giờ: aujourd’hui, je…') },
            { re: "(?<![a-zà-ÿœ])(si |s['’]il |quand )[a-zà-ÿœ'’ ]+r(ai|as|a|ons|ez|ont)(?![a-zà-ÿœ])", label: L('A si or quand sentence about the future.', 'Đã có câu si hoặc quand về tương lai.'), miss: L('Look ahead: quand je finirai… / si je continue, je…', 'Hướng về phía trước: quand je finirai… / si je continue, je…') }],
          checklist: [L('Past, present and future in one text.', 'Quá khứ, hiện tại và tương lai trong một bài.'), L('The five reread questions.', 'Năm câu hỏi đọc lại.'), L('70 to 90 words.', 'Từ 70 đến 90 từ.')] },
        { id: 'w24d06-s1', kind: 'speak', skill: 'speaking',
          prompt: L('June-conversation practice: answer aloud in full sentences — Qu’est-ce que vous avez fait le week-end dernier ? Qu’est-ce que vous ferez cet été ?', 'Luyện cho cuộc trò chuyện tháng sáu: trả lời to bằng câu đầy đủ — Qu’est-ce que vous avez fait le week-end dernier ? Qu’est-ce que vous ferez cet été ?'),
          question: 'Le week-end dernier ? Et cet été ?', reference: 'Le week-end dernier, j’ai visité le vieux quartier avec des amis — il faisait très beau. Et cet été, j’irai voir ma famille : je resterai trois semaines, et on mangera tous ensemble, comme avant !' },
        { id: 'w24d06-s2', kind: 'speak', skill: 'speaking', optional45: true,
          prompt: L('Describe aloud a person who helped you this year — with one qui, one que, and a thank-you.', 'Miêu tả to một người đã giúp bạn trong năm nay — với một qui, một que, và một lời cảm ơn.'),
          question: 'Qui est une personne importante pour toi cette année ?', reference: 'C’est une amie qui répond toujours à mes questions, même le dimanche soir. C’est quelqu’un que je trouve formidable, tout simplement ! Je la remercie souvent, mais jamais assez.' },
      ],
    },
    {
      id: 'w24d06-check', type: 'consolidation', skill: 'review', minutes: { 45: 12, 60: 16 }, outcomes: ['o-a2-grammar', 'o-a2-skills'],
      title: L('A2 milestone self-check', 'Tự kiểm tra mốc A2'),
      steps: [
        info('w24d06-c-intro', L('Your A2 self-check: weeks 13–24', 'Bài tự kiểm tra A2: tuần 13–24'), [
          { t: 'p', text: L('Twenty-four questions: two per week, including listening questions. Aim for at least eighteen correct. This is a self-check for practice. It is not a scored test, an official A2 certificate or a DELF result. If you miss both questions for a week, review that week before you start B1.', 'Hai mươi bốn câu hỏi: mỗi tuần hai câu, có cả câu nghe. Hãy cố gắng đúng ít nhất mười tám câu. Đây là bài tự kiểm tra để luyện tập. Nó không phải bài thi có chấm điểm, chứng chỉ A2 chính thức hay kết quả DELF. Nếu bạn sai cả hai câu của một tuần, hãy ôn lại tuần đó trước khi bắt đầu B1.') },
        ]),
        mcq('w24d06-c1', 'grammar', 'passe-compose', L('Week 13: Hier, nous … un très bon film. (regarder)', 'Tuần 13: Hier, nous … un très bon film. (regarder)'), ['regardons', 'avons regardé', 'regarderons'], 1, L('hier → passé composé with avoir.', 'hier → passé composé với avoir.')),
        text('w24d06-c2', 'grammar', 'passe-compose', L('Week 13: complete with finir: J’___ mes devoirs hier soir.', 'Tuần 13: hoàn thành với finir: J’___ mes devoirs hier soir.'), ['ai fini'], L('j’ai fini.', 'j’ai fini.'), { frame: 'J’___ mes devoirs hier soir.' }),
        mcq('w24d06-c3', 'grammar', 'passe-compose-etre', L('Week 14: Linh … née à Hanoï.', 'Tuần 14: Linh … née à Hanoï.'), ['a', 'était', 'est'], 2, L('naître takes être: elle est née.', 'naître đi với être: elle est née.')),
        text('w24d06-c4', 'grammar', 'passe-compose-etre', L('Week 14: complete with être: Nous ___ allés à Paris en février.', 'Tuần 14: hoàn thành với être: Nous ___ allés à Paris en février.'), ['sommes'], L('aller takes être: nous sommes allés.', 'aller đi với être: nous sommes allés.'), { frame: 'Nous ___ allés à Paris en février.' }),
        mcq('w24d06-c5', 'grammar', 'imparfait', L('Week 15: Avant, nous … dans une petite ville. (habiter)', 'Tuần 15: Avant, nous … dans une petite ville. (habiter)'), ['habitons', 'habitions', 'avons habité'], 1, L('avant + a lasting state → imparfait.', 'avant + trạng thái kéo dài → imparfait.')),
        mcq('w24d06-c6', 'listening', 'imparfait', L('Week 15 — listen. A habit or a single event?', 'Tuần 15 — nghe. Thói quen hay sự việc một lần?'), ['A habit — je jouais', 'A single event'], 0, L('tous les soirs + imparfait → a habit.', 'tous les soirs + imparfait → thói quen.'), { audio: 'Quand j’avais dix ans, je jouais au football tous les soirs.', optionsVi: ['Thói quen — je jouais', 'Sự việc một lần'] }),
        mcq('w24d06-c7', 'grammar', 'pc-imparfait', L('Week 16: Je … quand le téléphone a sonné. (dormir)', 'Tuần 16: Je … quand le téléphone a sonné. (dormir)'), ['ai dormi', 'dormais', 'dors'], 1, L('Background → imparfait; the ring is the event.', 'Bối cảnh → imparfait; tiếng chuông là sự việc.')),
        text('w24d06-c8', 'grammar', 'pc-imparfait', L('Week 16: complete with pleuvoir: Il ___ quand je suis sortie.', 'Tuần 16: hoàn thành với pleuvoir: Il ___ quand je suis sortie.'), ['pleuvait'], L('The weather behind the event → il pleuvait.', 'Thời tiết phía sau sự việc → il pleuvait.'), { frame: 'Il ___ quand je suis sortie.' }),
        mcq('w24d06-c9', 'grammar', 'reflexives', L('Week 17: Le matin, je … à 7 h. (se lever)', 'Tuần 17: Le matin, je … à 7 h. (se lever)'), ['lève', 'me suis levé', 'me lève'], 2, L('A present habit: je me lève.', 'Thói quen hiện tại: je me lève.')),
        text('w24d06-c10', 'grammar', 'reflexives', L('Week 17: complete: Hier soir, nous nous ___ très tard. (coucher)', 'Tuần 17: hoàn thành: Hier soir, nous nous ___ très tard. (coucher)'), ['sommes couchés', 'sommes couchées'], L('Reflexive past with être: nous nous sommes couchés (couchées for women only).', 'Phản thân ở quá khứ với être: nous nous sommes couchés.'), { frame: 'Hier soir, nous nous ___ très tard.' }),
        mcq('w24d06-c11', 'grammar', 'comparisons', L('Week 18: Hoa est … grande que Minh — c’est Minh qui le dit !', 'Tuần 18: Hoa est … grande que Minh — c’est Minh qui le dit!'), ['plus', 'aussi', 'moins'], 0, L('His established fact: she is taller.', 'Sự thật đã biết: cô bé cao hơn.')),
        mcq('w24d06-c12', 'grammar', 'comparisons', L('Week 18: Le Vieux-Lyon est le quartier le … ancien de la ville.', 'Tuần 18: Le Vieux-Lyon est le quartier le … ancien de la ville.'), ['très', 'moins', 'plus'], 2, L('The superlative: le plus ancien.', 'So sánh nhất: le plus ancien.')),
        mcq('w24d06-c13', 'listening', 'travel', L('Week 19 — listen. Which platform?', 'Tuần 19 — nghe. Đường ray nào?'), ['Platform C', 'Platform 14', 'Platform F'], 2, L('voie F.', 'voie F.'), { audio: 'Le train de 8 h 04 pour Paris partira voie F.', optionsVi: ['Đường ray C', 'Đường ray 14', 'Đường ray F'] }),
        text('w24d06-c14', 'grammar', 'travel', L('Week 19: complete with durer: Le trajet ___ deux heures.', 'Tuần 19: hoàn thành với durer: Le trajet ___ deux heures.'), ['dure', 'durera', 'a duré'], L('le trajet dure… (durera and a duré are correct too).', 'le trajet dure… (durera và a duré cũng đúng).'), { frame: 'Le trajet ___ deux heures.' }),
        mcq('w24d06-c15', 'grammar', 'obligation', L('Week 20: Tu es malade : tu … rester au lit.', 'Tuần 20: Tu es malade : tu … rester au lit.'), ['veux', 'dois', 'peux'], 1, L('Obligation → devoir: tu dois.', 'Bắt buộc → devoir: tu dois.')),
        text('w24d06-c16', 'grammar', 'body', L('Week 20: complete: J’ai mal ___ tête.', 'Tuần 20: hoàn thành: J’ai mal ___ tête.'), ['à la'], L('avoir mal à + la tête.', 'avoir mal à + la tête.'), { frame: 'J’ai mal ___ tête.' }),
        mcq('w24d06-c17', 'grammar', 'object-pronouns', L('Week 21: Mes parents ? Je … téléphone le dimanche.', 'Tuần 21: Bố mẹ tôi á? Je … téléphone le dimanche.'), ['les', 'lui', 'leur'], 2, L('téléphoner à + them → leur.', 'téléphoner à + họ → leur.')),
        text('w24d06-c18', 'grammar', 'object-pronouns', L('Week 21: complete: Ce livre ? Je ___ ai lu deux fois !', 'Tuần 21: hoàn thành: Ce livre ? Je ___ ai lu deux fois !'), ['l’'], L('le livre → l’ before ai.', 'le livre → l’ trước ai.'), { frame: 'Ce livre ? Je ___ ai lu deux fois !' }),
        mcq('w24d06-c19', 'grammar', 'future', L('Week 22: Demain, il … beau sur tout le sud. (faire, futur simple)', 'Tuần 22: Demain, il … beau sur tout le sud. (faire, futur simple)'), ['fera', 'fait', 'faisait'], 0, L('Tomorrow’s forecast → il fera.', 'Dự báo ngày mai → il fera.')),
        text('w24d06-c20', 'grammar', 'future', L('Week 22: complete with aller in the futur simple: Si tu viens samedi, nous ___ au parc.', 'Tuần 22: hoàn thành với aller ở futur simple: Si tu viens samedi, nous ___ au parc.'), ['irons'], L('si + present → future: nous irons.', 'si + hiện tại → tương lai: nous irons.'), { frame: 'Si tu viens samedi, nous ___ au parc.' }),
        mcq('w24d06-c21', 'grammar', 'relatives', L('Week 23: C’est le café … Karim travaille.', 'Tuần 23: C’est le café … Karim travaille.'), ['que', 'où', 'qui'], 1, L('He works THERE → où.', 'Anh ấy làm việc Ở ĐÓ → où.')),
        mcq('w24d06-c22', 'grammar', 'connectors', L('Week 23: Il pleut, … nous restons à la maison.', 'Tuần 23: Il pleut, … nous restons à la maison.'), ['parce que', 'donc', 'pourtant'], 1, L('Staying in is the result → donc.', 'Ở nhà là kết quả → donc.')),
        mcq('w24d06-c23', 'listening', 'conversation', L('Week 24 — listen. What do they agree to do?', 'Tuần 24 — nghe. Họ đồng ý điều gì?'), ['To hang up', 'To say tu to each other', 'To write letters'], 1, L('se tutoyer = to switch to tu.', 'se tutoyer = chuyển sang dùng tu.'), { audio: 'On peut se tutoyer ? — Oui, bien sûr !', optionsVi: ['Cúp máy', 'Xưng hô thân mật với nhau', 'Viết thư'] }),
        mcq('w24d06-c24', 'grammar', 'conversation', L('Week 24: Une lettre à l’école des langues finit avec :', 'Tuần 24: Thư gửi trường ngoại ngữ kết thúc bằng:'), ['Bises !', 'Je t’embrasse,', 'Cordialement,'], 2, L('Formal → Cordialement.', 'Trang trọng → Cordialement.')),
      ],
    },
  ],
};

day.provenance.created = '2026-12-01';

day.provenance.created = '2026-12-01';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-12-01', by: 'Claude (AI acting as French teacher) + automated QA', notes: "Timeline fix: the passé composé began in January (week 13), not February — Mme Dubois's line and the review objective corrected. An admirer self-correction cleaned; lui-même (untaught) rephrased. The 24-item milestone check covers two items per week 13–24 with three listening items, and its intro repeats the honesty wording from week 12 (self-check, not a scored test, certificate or DELF result)." };

require('./_culture')(day);
module.exports = day;
