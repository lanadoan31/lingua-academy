// Week 41 · Day 6 — Review and weekly check: the week's argument toolbox in one table (careful connectors, or, d'ailleurs; degrees of agreement and certainty; the five moves; the debater's phrases); listening (Linh back in Lyon), reading (Hugo's blog post on the first café philo), writing and speaking checks, 10-item self-check. No new words. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const day = {
  ...meta(41, 6, 'b2', L('Review: arguing with nuance', 'Ôn tập: lập luận có sắc thái')),
  prerequisites: ['fr-b2-w41-d05'],
  outcomes: [
    { id: 'o-w41-grammar', ...L('Use the week’s tools: cependant, toutefois, néanmoins, or, d’ailleurs; the degrees of agreement and certainty; the five moves of an argument.', 'Dùng đồ nghề của tuần: cependant, toutefois, néanmoins, or, d’ailleurs; các mức độ đồng ý và chắc chắn; năm bước của một lập luận.') },
    { id: 'o-w41-skills', ...L('Understand and produce a nuanced opinion in speech and in writing.', 'Hiểu và tạo ra một ý kiến có sắc thái khi nói và khi viết.') },
  ],
  vocabulary: [],
  activities: [
    {
      id: 'w41d06-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 10, 60: 13 }, outcomes: ['o-w41-grammar'],
      title: L('The week in one table, and mixed review', 'Cả tuần trong một bảng, và ôn tập tổng hợp'),
      grammarTopic: { id: 'g-w41-review', level: 'b2', title: L('Week 41 summary: arguing with nuance — careful connectors, degrees of agreement and certainty, the five moves, the debater’s phrases', 'Tổng kết tuần 41: lập luận có sắc thái — từ nối trang trọng, mức độ đồng ý và chắc chắn, năm bước, câu cửa miệng của người tranh luận') },
      steps: [
        info('w41d06-g-i1', L('Arguing with nuance: the toolbox', 'Lập luận có sắc thái: hộp đồ nghề'), [
          { t: 'table', head: [L('Day', 'Ngày'), L('Tool', 'Công cụ'), L('Example', 'Ví dụ')], rows: [
            [L('1 · oppose, turn, add', '1 · đối lập, xoay chiều, bổ sung'), 'cependant · toutefois · néanmoins · or · d’ailleurs', 'Je voulais inviter Linh. Or, vendredi, elle prend l’avion.'],
            [L('2 · degrees of agreement', '2 · mức độ đồng ý'), 'tout à fait · plutôt · en partie · pas forcément · pas du tout · il me semble que', 'Je suis en partie d’accord avec Alceste.'],
            [L('3 · degrees of certainty', '3 · mức độ chắc chắn'), 'sans aucun doute · probablement · sans doute · apparemment · il paraît que · prétendre', 'Elle viendra sans doute. (= probablement)'],
            [L('4 · the five moves', '4 · năm bước'), 'd’une part… d’autre part · il est vrai que · cependant · d’ailleurs · il n’en reste pas moins que', 'Il n’en reste pas moins que mentir doit rester une exception.'],
            [L('5 · the debater’s phrases', '5 · những cách nói khi tranh luận'), 'je te l’accorde · si je te suis bien · qu’est-ce qui te fait dire ça ? · revenons à nos moutons', 'Pardon de te couper, mais revenons à nos moutons !']] },
          { t: 'p', text: L('The week’s lesson in one sentence: a B2 speaker does not shout « oui » or « non » — he or she places the opinion, says how sure it is, accepts the best objection and still keeps a clear position.', 'Bài học của tuần trong một câu: người nói ở trình độ B2 không hét « có » hay « không » — mà đặt đúng vị trí ý kiến, nói rõ mức độ chắc chắn, chấp nhận ý phản bác mạnh nhất và vẫn giữ một quan điểm rõ ràng.') },
        ]),
        mcq('w41d06-g-e1', 'grammar', 'connectors', L('« Le café est petit. Il est … très agréable. »', '« Le café est petit. Il est … très agréable. » (Quán cà phê nhỏ. … nó rất dễ chịu.)'), ['mais', 'toutefois', 'd’ailleurs'], 1, L('toutefois can come after the verb; mais cannot; d’ailleurs adds.', 'toutefois có thể đứng sau động từ; mais thì không; d’ailleurs là thêm.')),
        mcq('w41d06-g-e2', 'grammar', 'connectors', L('« On attribue souvent cette phrase à Voltaire. …, elle n’est dans aucun de ses livres. »', '« On attribue souvent cette phrase à Voltaire. …, elle n’est dans aucun de ses livres. » (Người ta thường gán câu này cho Voltaire. …, nó không có trong cuốn sách nào của ông.)'), ['D’ailleurs', 'Par conséquent', 'Or'], 2, L('A new fact that turns the reasoning → or.', 'Một dữ kiện mới làm xoay lập luận → or.')),
        mcq('w41d06-g-e3', 'grammar', 'nuance', L('« Un plat cher est toujours bon. » — « … »', '« Món đắt lúc nào cũng ngon. » — « … »'), ['Pas forcément.', 'Sans aucun doute.', 'Tout à fait.'], 0, L('A polite, precise disagreement.', 'Một sự phản đối lịch sự và chính xác.')),
        mcq('w41d06-g-e4', 'grammar', 'nuance', L('Il me semble que Yuki … raison.', 'Il me semble que Yuki … raison. (Tôi thấy là Yuki có lý.)'), ['ait', 'a', 'avoir'], 1, L('il me semble que + indicative.', 'il me semble que + thức trần thuật.')),
        text('w41d06-g-e5', 'grammar', 'argument', L('Complete with one word: « Il n’en reste pas ___ que la vérité est la règle. »', 'Hoàn thành bằng một từ: « Il n’en reste pas ___ que la vérité est la règle. »'), ['moins'], L('il n’en reste pas moins que = the fact remains that.', 'il n’en reste pas moins que = dù sao thì vẫn.'), { frame: 'Il n’en reste pas ___ que la vérité est la règle.' }),
        order('w41d06-g-e6', 'grammar', 'debate', L('Put in order: “If I follow you, you are against white lies?”', 'Sắp xếp: “Nếu mình hiểu đúng, cậu phản đối những lời nói dối vô hại à?”'),
          ['Si je te suis bien,', 'tu es contre', 'les pieux mensonges ?'], L('si je te suis bien: reformulate before answering.', 'si je te suis bien: diễn đạt lại trước khi trả lời.'), ['les pieux mensonges ?', 'Si je te suis bien,', 'tu es contre']),
        mcq('w41d06-g-e7', 'grammar', 'argument', L('Which connector concedes?', 'Từ nối nào dùng để nhượng bộ?'), ['par conséquent', 'en somme', 'il est vrai que'], 2, L('il est vrai que = you accept a point first.', 'il est vrai que = bạn chấp nhận một điểm trước.')),
      ],
    },
    {
      id: 'w41d06-listen', type: 'listening', skill: 'listening', minutes: { 45: 9, 60: 12 }, outcomes: ['o-w41-skills'],
      title: L('Listening check: « Je suis à Lyon ! »', 'Kiểm tra nghe: « Mình đang ở Lyon! »'),
      steps: [
        { id: 'w41d06-l-d1', kind: 'dialogue', heading: L('Linh calls Minh', 'Linh gọi cho Minh'), context: L('Saturday 7 August, 14 h. Linh landed in Paris this morning and took the train to Lyon. She calls Minh from her flat.', 'Thứ bảy, ngày 7 tháng tám, 14 giờ. Sáng nay Linh hạ cánh ở Paris và đi tàu về Lyon. Cô gọi cho Minh từ căn hộ của mình.'), lines: [
          { sp: 'Linh', fr: 'Minh ? Je suis à Lyon ! Fatiguée, mais contente.', en: 'Minh? I’m in Lyon! Tired, but happy.', vi: 'Minh à? Mình đang ở Lyon! Mệt, nhưng vui.' },
          { sp: 'Minh', fr: 'Bienvenue chez toi ! Il ne pleut pas, cette fois ?', en: 'Welcome home! No rain this time?', vi: 'Chào mừng cậu về nhà! Lần này không mưa chứ?' },
          { sp: 'Linh', fr: 'Non, il fait un soleil magnifique. Alors, ce café philo ? Hugo prétend que c’était « historique » !', en: 'No, there’s a wonderful sun. So, this philosophy café? Hugo claims it was “historic”!', vi: 'Không, nắng đẹp lắm. Thế còn buổi cà phê triết học? Hugo quả quyết là nó « mang tính lịch sử »!' },
          { sp: 'Minh', fr: 'Historique, c’est peut-être un peu trop. C’est vrai qu’on a bien débattu. Mais Hugo m’a coupé la parole au meilleur moment : je parlais du phở de ma grand-mère !', en: 'Historic is maybe a bit much. It’s true we debated well. But Hugo interrupted me at the best moment: I was talking about my grandmother’s phở!', vi: '« Lịch sử » thì có lẽ hơi quá. Đúng là tụi mình đã tranh luận hay. Nhưng Hugo ngắt lời mình đúng lúc hay nhất: mình đang kể về phở của bà mình!' },
          { sp: 'Linh', fr: 'Je l’ai lu sur le blog : « Revenons à nos moutons » ! Et Sofia ?', en: 'I read it on the blog: “Revenons à nos moutons”! And Sofia?', vi: 'Mình đọc trên blog rồi: « Revenons à nos moutons »! Còn Sofia thì sao?' },
          { sp: 'Minh', fr: 'Elle part demain pour Madrid. Et toi, quand est-ce qu’on lit la dernière page de l’album ?', en: 'She leaves for Madrid tomorrow. And you, when do we read the album’s last page?', vi: 'Mai cô ấy đi Madrid. Còn cậu, khi nào tụi mình đọc trang cuối của cuốn album?' },
          { sp: 'Linh', fr: 'Mardi, après l’exposé de Yuki à la médiathèque. J’apporte l’album. D’ailleurs, je veux absolument entendre Kenji jouer Piaf !', en: 'On Tuesday, after Yuki’s talk at the médiathèque. I’ll bring the album. Besides, I really want to hear Kenji play Piaf!', vi: 'Thứ ba, sau bài thuyết trình của Yuki ở thư viện. Mình sẽ mang cuốn album theo. Vả lại, mình nhất định muốn nghe Kenji chơi nhạc Piaf!' }],
          glossary: [['magnifique', L('wonderful, magnificent', 'tuyệt đẹp')], ['historique', L('historic', 'mang tính lịch sử')], ['absolument', L('absolutely, really', 'nhất định, hoàn toàn')]] },
        mcq('w41d06-l-q1', 'listening', 'nuance', L('Hugo « prétend » the café philo was historic. What does Minh think?', 'Hugo « quả quyết » buổi cà phê triết học mang tính lịch sử. Minh nghĩ gì?'), ['It was historic, without any doubt', '« Historic » is maybe a bit much, but they debated well', 'It was a disaster'], 1, L('c’est peut-être un peu trop. C’est vrai qu’on a bien débattu.', 'có lẽ hơi quá. Đúng là tụi mình đã tranh luận hay.'), { optionsVi: ['Chắc chắn là mang tính lịch sử', '« Lịch sử » thì có lẽ hơi quá, nhưng họ đã tranh luận hay', 'Đó là một thảm họa'] }),
        mcq('w41d06-l-q2', 'listening', 'debate', L('What is Minh’s complaint?', 'Minh phàn nàn điều gì?'), ['Hugo interrupted him while he was talking about phở', 'Nobody listened to him', 'Karim forgot his drink'], 0, L('Hugo m’a coupé la parole… je parlais du phở de ma grand-mère !', 'Hugo ngắt lời mình… mình đang kể về phở của bà mình!'), { optionsVi: ['Hugo ngắt lời anh khi anh đang nói về phở', 'Không ai nghe anh nói', 'Karim quên đồ uống của anh'] }),
        mcq('w41d06-l-q3', 'listening', 'debate', L('When will the friends read the album’s last page?', 'Khi nào các bạn sẽ đọc trang cuối của cuốn album?'), ['Tonight', 'On Tuesday, after Yuki’s talk', 'In September'], 1, L('Mardi, après l’exposé de Yuki à la médiathèque.', 'Thứ ba, sau bài thuyết trình của Yuki ở thư viện.'), { optionsVi: ['Tối nay', 'Thứ ba, sau bài thuyết trình của Yuki', 'Tháng chín'] }),
        mcq('w41d06-l-q4', 'listening', 'connectors', L('« D’ailleurs, je veux absolument entendre Kenji jouer Piaf ! » D’ailleurs adds…', '« D’ailleurs, mình nhất định muốn nghe Kenji chơi nhạc Piaf! » D’ailleurs thêm…'), ['an objection', 'a second reason to come on Tuesday', 'a conclusion'], 1, L('A second reason in the same direction.', 'Một lý do thứ hai cùng chiều.'), { optionsVi: ['một ý phản bác', 'một lý do thứ hai để đến vào thứ ba', 'một kết luận'] }),
        dictation('w41d06-l-dict1', 'Historique, c’est peut-être un peu trop.', L('historique: silent h; peut-être [pø.tɛtʁ].', 'historique: h câm; peut-être [pø.tɛtʁ].'), ['Historique c’est peut-être un peu trop.']),
      ],
    },
    {
      id: 'w41d06-read', type: 'reading', skill: 'reading', minutes: { 45: 8, 60: 10 }, outcomes: ['o-w41-skills'],
      title: L('Reading check: Hugo’s blog post', 'Kiểm tra đọc: bài đăng blog của Hugo'),
      steps: [
        { id: 'w41d06-r-text1', kind: 'reading', heading: L('Le blog de la classe — « Notre premier café philo »', 'Blog của lớp — « Buổi cà phê triết học đầu tiên của chúng tôi »'), words: 158, origin: 'original',
          intro: L('Saturday 7 August, early morning. Hugo is not in Mme Dubois’s class, but he writes on the blog.', 'Sáng sớm thứ bảy, ngày 7 tháng tám. Hugo không học lớp cô Dubois, nhưng anh viết trên blog.'),
          paras: [
            'Hier soir, sur la terrasse du café de Karim, sept amis ont débattu pendant une heure : « Faut-il toujours dire la vérité ? »',
            'D’une part, Sofia a expliqué qu’à l’hôpital, la vérité est un droit pour les patients ; d’autre part, Bastien a défendu les pieux mensonges. Mei n’était pas du tout d’accord : pour elle, il jouait sur les mots. Minh, lui, a parlé du phở de sa grand-mère, sans doute un peu trop longtemps. Je lui ai dit : « Revenons à nos moutons ! »',
            'Avons-nous trouvé la vérité sur la vérité ? Probablement pas. Néanmoins, nous avons appris à écouter les arguments des autres. D’ailleurs, personne ne s’est disputé. C’est Yuki qui a eu le dernier mot : « La vérité, oui, mais avec du cœur. »',
            'Prochain café philo : le vendredi 3 septembre, à 18 h. Le sujet, proposé par Yuki : « Peut-on être heureux sans les autres ? » Alceste, le misanthrope de Molière, répondrait sans doute oui. Et vous ?'],
          annotations: {} },
        mcq('w41d06-r-q1', 'reading', 'nuance', L('Did they find « the truth about truth », according to Hugo?', 'Theo Hugo, họ có tìm ra « sự thật về sự thật » không?'), ['Yes, certainly', 'Probably not — but they learnt to listen', 'He does not say'], 1, L('Probablement pas. Néanmoins, nous avons appris à écouter…', 'Có lẽ là không. Dù vậy, chúng tôi đã học cách lắng nghe…'), { optionsVi: ['Có, chắc chắn', 'Có lẽ là không — nhưng họ đã học cách lắng nghe', 'Anh không nói'] }),
        mcq('w41d06-r-q2', 'reading', 'nuance', L('« Minh a parlé du phở… sans doute un peu trop longtemps. » Hugo means…', '« Minh a parlé du phở… sans doute un peu trop longtemps. » Ý Hugo là…'), ['Minh probably spoke a bit too long — with a smile', 'Minh spoke without any doubt', 'Minh did not speak'], 0, L('sans doute = probably: a gentle joke.', 'sans doute = có lẽ: một lời đùa nhẹ nhàng.'), { optionsVi: ['Có lẽ Minh nói hơi lâu — kèm một nụ cười', 'Minh nói không chút nghi ngờ', 'Minh không nói'] }),
        match('w41d06-r-q3', 'reading', 'debate', L('Who said what?', 'Ai đã nói gì?'),
          [['Sofia', L('truth is a patient’s right', 'sự thật là quyền của bệnh nhân')], ['Bastien', L('defended white lies', 'bảo vệ lời nói dối vô hại')], ['Mei', L('« you’re playing with words »', '« cậu đang chơi chữ »')], ['Yuki', L('truth, but with heart', 'sự thật, nhưng bằng tấm lòng')]],
          L('Follow each voice in the report.', 'Theo dõi từng tiếng nói trong bài tường thuật.')),
        mcq('w41d06-r-q4', 'reading', 'culture', L('Why would Alceste « sans doute » answer yes to the next question?', 'Vì sao Alceste « có lẽ » sẽ trả lời có cho câu hỏi tiếp theo?'), ['He loves parties', 'He is a misanthrope: at the end of the play he wants to go far away from people', 'He wrote the question'], 1, L('The misanthrope dislikes other people — see day 2.', 'Kẻ ghét đời không thích người khác — xem ngày 2.'), { optionsVi: ['Anh thích tiệc tùng', 'Anh là kẻ ghét đời: cuối vở kịch anh muốn tránh xa mọi người', 'Anh đặt ra câu hỏi'] }),
        text('w41d06-r-q5', 'reading', 'debate', L('When is the next café philo? (le … septembre — the day number, digits)', 'Khi nào có buổi cà phê triết học tiếp theo? (ngày … tháng chín — số ngày, chữ số)'), ['3'], L('le vendredi 3 septembre, à 18 h.', 'thứ sáu, ngày 3 tháng chín, lúc 18 giờ.')),
      ],
    },
    {
      id: 'w41d06-produce', type: 'production', skill: 'writing', minutes: { 45: 10, 60: 14 }, outcomes: ['o-w41-skills'],
      title: L('Writing and speaking check', 'Kiểm tra viết và nói'),
      steps: [
        { id: 'w41d06-w1', kind: 'write', skill: 'writing',
          prompt: L('Answer Hugo’s question for September, « Peut-on être heureux sans les autres ? », in one paragraph (90–120 words): give your position with d’une part… d’autre part, concede one point, counter it with a careful connector, say how sure you are, and conclude with il n’en reste pas moins que or en somme.', 'Trả lời câu hỏi của Hugo cho tháng chín, « Có thể hạnh phúc mà không cần người khác không? », trong một đoạn văn (90–120 từ): nêu quan điểm với d’une part… d’autre part, nhượng bộ một điểm, phản bác bằng một từ nối trang trọng, nói bạn chắc chắn đến mức nào, và kết luận với il n’en reste pas moins que hoặc en somme.'),
          model: 'À mon avis, on peut être heureux seul, mais pas longtemps. D’une part, les autres nous aident quand tout va mal ; d’autre part, une joie partagée est plus grande. Il est vrai qu’on a parfois besoin de calme : moi aussi, j’aime lire seul le dimanche. Cependant, je raconte toujours mes lectures à mes amis ! Alceste veut partir loin des hommes ; il n’est sans doute pas très heureux à la fin de l’histoire. En somme, on peut être heureux seul un moment. Il n’en reste pas moins qu’on a besoin des autres pour être vraiment heureux.',
          hints: [{ re: "(?<![a-zà-ÿœ])d[’']une part(?![a-zà-ÿœ])[\\s\\S]*d[’']autre part", label: L('d’une part… d’autre part', 'd’une part… d’autre part'), miss: L('Give two reasons with d’une part… d’autre part.', 'Nêu hai lý do với d’une part… d’autre part.') },
            { re: "(?<![a-zà-ÿœ])(il est vrai qu|certes(?![a-zà-ÿœ]))", label: L('A concession.', 'Một câu nhượng bộ.'), miss: L('Concede a point: il est vrai que… / certes…', 'Nhượng bộ một điểm: il est vrai que… / certes…') },
            { re: "(?<![a-zà-ÿœ])(cependant|toutefois|néanmoins|or,)(?![a-zà-ÿœ])", label: L('A careful counter.', 'Một phản bác trang trọng.'), miss: L('Counter with cependant, toutefois, néanmoins or « Or, ».', 'Phản bác với cependant, toutefois, néanmoins hoặc « Or, ».') },
            { re: "(?<![a-zà-ÿœ])(sans doute|sans aucun doute|probablement|peut-être|apparemment|certainement)(?![a-zà-ÿœ])", label: L('A degree of certainty.', 'Một mức độ chắc chắn.'), miss: L('Say how sure you are: sans doute, probablement…', 'Nói bạn chắc chắn đến mức nào: sans doute, probablement…') },
            { re: "(?<![a-zà-ÿœ])(en somme|il n[’']en reste pas moins)(?![a-zà-ÿœ])", label: L('A careful conclusion.', 'Một kết luận trang trọng.'), miss: L('Conclude with il n’en reste pas moins que or en somme.', 'Kết luận với il n’en reste pas moins que hoặc en somme.') }],
          checklist: [L('One paragraph, five moves.', 'Một đoạn văn, năm bước.'), L('sans doute = probably.', 'sans doute = có lẽ.'), L('90–120 words.', '90–120 từ.')] },
        { id: 'w41d06-s1', kind: 'speak', skill: 'speaking',
          prompt: L('A friend says: « Les Français adorent débattre. » Ask for reasons, then give a nuanced answer (en partie, pas forcément, il me semble que).', 'Một người bạn nói: « Người Pháp mê tranh luận. » Hỏi lý do, rồi đưa ra một câu trả lời có sắc thái (en partie, pas forcément, il me semble que).'),
          question: 'Les Français adorent débattre, c’est connu !', reference: 'Qu’est-ce qui te fait dire ça ? Je suis en partie d’accord : au lycée, beaucoup d’élèves font de la philo. Cependant, il me semble que ce n’est pas forcément vrai pour tout le monde.' },
        { id: 'w41d06-s2', kind: 'speak', skill: 'speaking', optional45: true,
          prompt: L('Tell a friend about the week’s debate in Hanoi: who thought what, and who had the last word.', 'Kể cho một người bạn nghe về cuộc tranh luận ở Hà Nội trong tuần: ai nghĩ gì, và ai nói câu cuối.'),
          question: 'Alors, ce débat sur le Panthéon, chez Linh ?', reference: 'Thu voulait changer la phrase ; Nam n’était pas du tout d’accord. La grand-mère de Linh a eu le dernier mot : on garde la vieille phrase, mais on peut en écrire une nouvelle à côté.' },
      ],
    },
    {
      id: 'w41d06-check', type: 'consolidation', skill: 'review', minutes: { 45: 8, 60: 11 }, outcomes: ['o-w41-grammar', 'o-w41-skills'],
      title: L('Weekly check: 10 questions', 'Kiểm tra tuần: 10 câu hỏi'),
      steps: [
        info('w41d06-c-i1', L('Before you start', 'Trước khi bắt đầu'), [
          { t: 'p', text: L('Ten questions on arguing with nuance and on this week’s culture. This is a self-check to guide your revision — not a scored test, a certificate or a DELF result.', 'Mười câu hỏi về lập luận có sắc thái và văn hóa của tuần. Đây là bài tự kiểm tra để định hướng ôn tập — không phải bài thi có chấm điểm, chứng chỉ hay kết quả DELF.') },
        ]),
        mcq('w41d06-c1', 'grammar', 'connectors', L('1. Which word opposes, in a careful style?', '1. Từ nào dùng để đối lập, theo văn phong trang trọng?'), ['d’ailleurs', 'néanmoins', 'en plus'], 1, L('néanmoins = nevertheless.', 'néanmoins = dù vậy.')),
        mcq('w41d06-c2', 'grammar', 'connectors', L('2. « Tous les hommes sont mortels. Or, Socrate est un homme. » Or brings in…', '2. « Mọi người đều phải chết. Or, Socrate là người. » Or đưa vào…'), ['a new fact for the reasoning', 'gold', 'a choice'], 0, L('The logical or.', 'Or logic.'), { optionsVi: ['một dữ kiện mới cho lập luận', 'vàng', 'một lựa chọn'] }),
        mcq('w41d06-c3', 'grammar', 'nuance', L('3. « Je ne suis pas tout à fait d’accord » means…', '3. « Je ne suis pas tout à fait d’accord » nghĩa là…'), ['I completely agree', 'I don’t quite agree', 'I don’t understand'], 1, L('pas tout à fait = not quite.', 'pas tout à fait = không hoàn toàn.'), { optionsVi: ['Tôi hoàn toàn đồng ý', 'Tôi không hoàn toàn đồng ý', 'Tôi không hiểu'] }),
        mcq('w41d06-c4', 'grammar', 'nuance', L('4. « sans doute » means…', '4. « sans doute » nghĩa là…'), ['probably', 'without any doubt', 'never'], 0, L('sans doute = probably; sans aucun doute = certainly.', 'sans doute = có lẽ; sans aucun doute = chắc chắn.'), { optionsVi: ['có lẽ', 'chắc chắn', 'không bao giờ'] }),
        mcq('w41d06-c5', 'vocabulary', 'nuance', L('5. « Il prétend qu’il a raison. » The writer…', '5. « Il prétend qu’il a raison. » Người viết…'), ['says he is pretending', 'agrees with him', 'reports a claim and seems to doubt it'], 2, L('prétendre = to claim.', 'prétendre = quả quyết (chưa chắc đúng).'), { optionsVi: ['nói anh ta đang giả vờ', 'đồng ý với anh ta', 'thuật lại một lời khẳng định và có vẻ nghi ngờ'] }),
        mcq('w41d06-c6', 'grammar', 'argument', L('6. After a concession, which phrase brings you back to your point?', '6. Sau khi nhượng bộ, cụm nào đưa bạn quay lại quan điểm của mình?'), ['Il n’en reste pas moins que…', 'D’une part…', 'Il paraît que…'], 0, L('il n’en reste pas moins que = the fact remains that.', 'il n’en reste pas moins que = dù sao thì vẫn.')),
        mcq('w41d06-c7', 'grammar', 'debate', L('7. You want to check you understood. You say…', '7. Bạn muốn kiểm tra xem mình hiểu đúng chưa. Bạn nói…'), ['Tu joues sur les mots !', 'Je crois qu’on a fait le tour.', 'Si je te suis bien, …'], 2, L('si je te suis bien = if I follow you.', 'si je te suis bien = nếu mình hiểu đúng ý cậu.')),
        mcq('w41d06-c8', 'vocabulary', 'culture', L('8. Le Misanthrope (1666) is a comedy by…', '8. Le Misanthrope (1666) là vở hài kịch của…'), ['Voltaire', 'Molière', 'Montaigne'], 1, L('Molière: Alceste (always frank) against Philinte (polite in society).', 'Molière: Alceste (luôn thẳng thắn) và Philinte (lịch sự trong xã hội).')),
        mcq('w41d06-c9', 'vocabulary', 'culture', L('9. « Je ne suis pas d’accord avec ce que vous dites, mais je me battrai jusqu’à la mort pour que vous ayez le droit de le dire » was written by…', '9. Câu « Je ne suis pas d’accord avec ce que vous dites, mais je me battrai jusqu’à la mort pour que vous ayez le droit de le dire » do ai viết?'), ['Voltaire, in 1763', 'Evelyn Beatrice Hall, in a 1906 book about Voltaire', 'Marc Sautet, in 1992'], 1, L('Attributed to Voltaire, à tort: check your sources!', 'Bị gán cho Voltaire, một cách sai lầm: hãy kiểm tra nguồn!'), { optionsVi: ['Voltaire, năm 1763', 'Evelyn Beatrice Hall, trong một cuốn sách năm 1906 về Voltaire', 'Marc Sautet, năm 1992'] }),
        mcq('w41d06-c10', 'vocabulary', 'culture', L('10. « Revenons à nos moutons » comes from…', '10. « Revenons à nos moutons » xuất phát từ…'), ['the café philo of 1992', 'the 1974 TV debate', 'La Farce de maître Pathelin, a fifteenth-century comedy'], 2, L('The judge in the sheep trial.', 'Quan tòa trong phiên xử vụ trộm cừu.'), { optionsVi: ['buổi cà phê triết học năm 1992', 'cuộc tranh luận truyền hình năm 1974', 'La Farce de maître Pathelin, một vở hài kịch thế kỷ XV'] }),
      ],
    },
  ],
};

day.provenance.created = '2026-12-01';

day.provenance.created = '2026-12-01';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-12-01', by: 'Claude (AI acting as French teacher) + automated QA', notes: "Review and 10-item check: the week's toolbox in one table, Linh's call from Lyon on Saturday 7 August (album page on Tuesday after Yuki's talk), Hugo's blog post « Notre premier café philo » (next one Friday 3 September, « Peut-on être heureux sans les autres ? »). Review: « Tout le monde attribue… » (an absolute and false) → On attribue souvent; the blog now contains the « Revenons à nos moutons » that Linh says she read there; the writing model no longer uses il n'en reste pas moins que to return to the conceded point, and reaches the asked length; « la terrasse de Karim » → du café de Karim (he is a waiter); Minh's casual phone line no longer uses careful connectors; the quote in item 9 completed; a comma-free dictation variant accepted; the bac philo claim softened." };

module.exports = day;
