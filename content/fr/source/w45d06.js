// Week 45 · Day 6 — Review and weekly check: formal French in five tools — nominalisation, the three registers, administrative formulas, the formal letter, formal speech in a debate. Listening (Saturday 4 September at Karim's café: the mairie has replied; « la rentrée »), reading (the mairie's email confirming the visit of the hôtel de ville on Saturday 18 September; a médiathèque note on the hôtel de ville and the fontaine Bartholdi), writing and speaking checks, 10-item self-check. No new words. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const day = {
  ...meta(45, 6, 'b2', L('Review: formal French', 'Ôn tập: tiếng Pháp trang trọng')),
  prerequisites: ['fr-b2-w45-d05'],
  outcomes: [
    { id: 'o-w45-grammar', ...L('Use the formal tools of the week: nominalisation, the right register, administrative formulas, the formal letter and formal speech.', 'Dùng các công cụ trang trọng của tuần: danh từ hóa, đúng văn phong, công thức hành chính, thư trang trọng và lời nói trang trọng.') },
    { id: 'o-w45-skills', ...L('Understand an official message and answer it in the right register.', 'Hiểu một thông báo chính thức và trả lời đúng văn phong.') },
  ],
  vocabulary: [],
  activities: [
    {
      id: 'w45d06-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 10, 60: 13 }, outcomes: ['o-w45-grammar'],
      title: L('The week in one table, and mixed review', 'Cả tuần trong một bảng, và ôn tập tổng hợp'),
      grammarTopic: { id: 'g-w45-review', level: 'b2', title: L('Week 45 summary: nominalisation, registers, administrative formulas, the formal letter, formal debate', 'Tổng kết tuần 45: danh từ hóa, văn phong, công thức hành chính, thư trang trọng, tranh luận trang trọng') },
      steps: [
        info('w45d06-g-i1', L('Formal French: five tools', 'Tiếng Pháp trang trọng: năm công cụ'), [
          { t: 'table', head: [L('Day', 'Ngày'), L('Tool', 'Công cụ'), L('Example', 'Ví dụ')], rows: [
            [L('Monday', 'Thứ hai'), L('nominalisation', 'danh từ hóa'), 'ouvrir → l’ouverture · décider → la décision'],
            [L('Tuesday', 'Thứ ba'), L('three registers', 'ba văn phong'), 'la bagnole · la voiture · le véhicule'],
            [L('Wednesday', 'Thứ tư'), L('administrative formulas', 'công thức hành chính'), 'suite à · à compter du · veuillez + infinitif'],
            [L('Thursday', 'Thứ năm'), L('the formal letter', 'thư trang trọng'), 'Madame, Monsieur, · je souhaiterais · Je vous prie d’agréer…'],
            [L('Friday', 'Thứ sáu'), L('formal speech', 'lời nói trang trọng'), 'Permettez-moi de… · Puis-je ajouter… ?']] },
          { t: 'p', text: L('The message of the week: formal French is not a different language. It is the same French with longer words, nouns instead of verbs, the conditionnel, vous — and no « truc ».', 'Thông điệp của tuần: tiếng Pháp trang trọng không phải là một ngôn ngữ khác. Đó vẫn là tiếng Pháp, với từ dài hơn, danh từ thay cho động từ, conditionnel, vous — và không có « truc ».') },
        ]),
        mcq('w45d06-g-e1', 'grammar', 'nominalisation', L('« La médiathèque ouvre à 10 h » becomes the title…', '« La médiathèque ouvre à 10 h » thành tiêu đề…'), ['Ouvrir de la médiathèque à 10 h', 'Ouverture de la médiathèque à 10 h', 'Ouvert de la médiathèque à 10 h'], 1, L('ouvrir → l’ouverture.', 'ouvrir → l’ouverture.')),
        text('w45d06-g-e2', 'grammar', 'nominalisation', L('Write the noun of « arriver » (with its article): « ___ des visiteurs est prévue à 10 h. »', 'Viết danh từ của « arriver » (có mạo từ): « ___ des visiteurs est prévue à 10 h. »'), ['L’arrivée', 'l’arrivée'], L('arriver → l’arrivée (feminine: prévue).', 'arriver → l’arrivée (giống cái: prévue).'), { frame: '___ des visiteurs est prévue à 10 h.' }),
        mcq('w45d06-g-e3', 'grammar', 'register', L('Which word is familiar?', 'Từ nào thuộc văn phong thân mật?'), ['l’argent', 'le fric', 'les finances'], 1, L('le fric (familiar) · l’argent (everyday).', 'le fric (thân mật) · l’argent (thông dụng).')),
        mcq('w45d06-g-e4', 'grammar', 'register', L('The formal equivalent of « aller à la mairie » is…', 'Cách nói trang trọng của « aller à la mairie » là…'), ['faire la mairie', 'filer à la mairie', 'se rendre à la mairie'], 2, L('se rendre à = aller, formal.', 'se rendre à = aller, trang trọng.')),
        mcq('w45d06-g-e5', 'grammar', 'correspondence', L('An official notice: « … présenter votre carte à l’entrée. »', 'Một thông báo chính thức: « … présenter votre carte à l’entrée. »'), ['Voulez', 'Veux', 'Veuillez'], 2, L('veuillez + infinitive = please (formal).', 'veuillez + nguyên mẫu = vui lòng (trang trọng).')),
        mcq('w45d06-g-e6', 'grammar', 'correspondence', L('The right opening for a letter to a department whose staff you don’t know:', 'Câu mở đầu đúng cho thư gửi một phòng ban mà bạn không biết người phụ trách:'), ['Cher Monsieur le Maire,', 'Madame, Monsieur,', 'Salut à tous,'], 1, L('Madame, Monsieur, — no « cher » with a title.', 'Madame, Monsieur, — không dùng « cher » với chức danh.')),
        order('w45d06-g-e7', 'grammar', 'register', L('Put in order: “I would like to come back to this point.”', 'Sắp xếp: “Tôi muốn quay lại điểm này.”'),
          ['Je souhaiterais', 'revenir', 'sur', 'ce point.'], L('je souhaiterais + revenir sur.', 'je souhaiterais + revenir sur.'), ['sur', 'ce point.', 'revenir', 'Je souhaiterais']),
      ],
    },
    {
      id: 'w45d06-listen', type: 'listening', skill: 'listening', minutes: { 45: 9, 60: 12 }, outcomes: ['o-w45-skills'],
      title: L('Listening: the mairie has replied', 'Nghe: tòa thị chính đã trả lời'),
      steps: [
        { id: 'w45d06-l-d1', kind: 'dialogue', heading: L('« Ils ont répondu ! »', '« Họ đã trả lời rồi! »'), context: L('Saturday 4 September, 10 h, at Karim’s café. Linh, Mme Dubois, Minh and Yuki. Linh sent her letter by email on Thursday evening; the mairie replied on Friday afternoon.', 'Thứ bảy, ngày 4 tháng chín, 10 giờ, ở quán cà phê của Karim. Linh, cô Dubois, Minh và Yuki. Linh đã gửi thư qua email tối thứ năm; tòa thị chính trả lời chiều thứ sáu.'), lines: [
          { sp: 'Linh', fr: 'Ils ont répondu ! La visite est confirmée : samedi 18 septembre, à 10 h, pour neuf personnes.', en: 'They’ve replied! The tour is confirmed: Saturday 18 September, at 10 h, for nine people.', vi: 'Họ trả lời rồi! Chuyến tham quan được xác nhận: thứ bảy, ngày 18 tháng chín, lúc 10 giờ, cho chín người.' },
          { sp: 'Mme Dubois', fr: 'Bravo, Linh. Votre lettre était parfaite : Madame de Sévigné n’aurait pas fait mieux… enfin, presque !', en: 'Well done, Linh. Your letter was perfect: Madame de Sévigné couldn’t have done better… well, almost!', vi: 'Giỏi lắm, Linh. Thư của em hoàn hảo: Madame de Sévigné cũng không viết hay hơn được… à, gần như vậy!' },
          { sp: 'Minh', fr: 'Et pour les sacs à dos ?', en: 'And the backpacks?', vi: 'Còn ba lô thì sao?' },
          { sp: 'Linh', fr: 'Ils écrivent : « Les petits sacs sont autorisés. Les sacs volumineux devront être déposés au vestiaire. » Volumineux, ça veut dire grands, non ?', en: 'They write: “Small bags are allowed. Bulky bags will have to be left at the cloakroom.” Volumineux means big, doesn’t it?', vi: 'Họ viết: « Túi nhỏ được phép mang theo. Túi cồng kềnh phải gửi ở phòng giữ đồ. » Volumineux nghĩa là to, phải không?' },
          { sp: 'Mme Dubois', fr: 'Exactement. C’est le style administratif : on ne dit pas « grand », on dit « volumineux ». Lundi, c’est notre rentrée : vous allez retrouver ce français-là partout, dans les courriers de l’école.', en: 'Exactly. That’s the administrative style: you don’t say “big”, you say “bulky”. On Monday it’s our rentrée: you’ll find that kind of French everywhere, in the letters from the school.', vi: 'Chính xác. Đó là văn phong hành chính: người ta không nói « to », người ta nói « cồng kềnh ». Thứ hai là ngày lớp mình học lại: các em sẽ gặp kiểu tiếng Pháp đó ở khắp nơi, trong thư từ của trường.' },
          { sp: 'Yuki', fr: 'La rentrée, en France, ce n’est pas seulement l’école, n’est-ce pas ? Ma voisine m’a parlé de la « rentrée littéraire ».', en: 'La rentrée in France isn’t only school, is it? My neighbour told me about the “rentrée littéraire”.', vi: 'Ở Pháp, la rentrée không chỉ là chuyện trường học, phải không ạ? Người hàng xóm của mình có kể về « mùa sách mới ».' },
          { sp: 'Mme Dubois', fr: 'En effet. Entre la fin du mois d’août et octobre, des centaines de romans paraissent, et on en parle partout avant les grands prix littéraires de l’automne, comme le Goncourt. Après les vacances, toute la France recommence : l’école, le travail, la politique… et les livres !', en: 'Indeed. Between the end of August and October, hundreds of novels come out, and everyone talks about them before the big literary prizes of the autumn, like the Goncourt. After the holidays, all of France starts again: school, work, politics… and books!', vi: 'Đúng vậy. Từ cuối tháng tám đến tháng mười, hàng trăm cuốn tiểu thuyết ra mắt, và người ta bàn tán khắp nơi trước các giải thưởng văn học lớn mùa thu, như giải Goncourt. Sau kỳ nghỉ, cả nước Pháp bắt đầu lại: trường học, công việc, chính trị… và sách!' }],
          glossary: [['volumineux / volumineuse', L('bulky (formal)', 'cồng kềnh (trang trọng)')], ['le vestiaire', L('cloakroom', 'phòng giữ đồ')], ['la rentrée', L('the return to school and work in early September', 'mùa tựu trường, quay lại làm việc đầu tháng chín')], ['la rentrée littéraire', L('the autumn season of new novels', 'mùa sách mới vào mùa thu')], ['le prix Goncourt', L('France’s best-known literary prize, given every autumn', 'giải văn học nổi tiếng nhất nước Pháp, trao mỗi mùa thu')]] },
        mcq('w45d06-l-q1', 'listening', 'correspondence', L('What does the mairie confirm?', 'Tòa thị chính xác nhận điều gì?'), ['Nothing yet', 'A tour on Sunday 19 September at 18 h', 'A tour on Saturday 18 September at 10 h for nine people'], 2, L('samedi 18 septembre, 10 h, neuf personnes.', 'thứ bảy 18 tháng chín, 10 giờ, chín người.'), { optionsVi: ['Chưa có gì', 'Một chuyến tham quan chủ nhật 19 tháng chín lúc 18 giờ', 'Một chuyến tham quan thứ bảy 18 tháng chín lúc 10 giờ cho chín người'] }),
        mcq('w45d06-l-q2', 'listening', 'register', L('« Les sacs volumineux devront être déposés au vestiaire. » In everyday French:', '« Les sacs volumineux devront être déposés au vestiaire. » Trong tiếng Pháp thông dụng:'), ['Les sacs sont interdits.', 'Prenez tous vos sacs.', 'Laissez les grands sacs au vestiaire.'], 2, L('volumineux = grand; déposer = laisser.', 'volumineux = grand; déposer = laisser.')),
        mcq('w45d06-l-q3', 'listening', 'culture', L('What is « la rentrée littéraire »?', '« La rentrée littéraire » là gì?'), ['Hundreds of new novels from late August to October, before the autumn prizes', 'The first day of school', 'A book fair in July'], 0, L('Une saison de livres, avant le Goncourt et les autres prix.', 'Một mùa sách, trước giải Goncourt và các giải khác.'), { optionsVi: ['Hàng trăm tiểu thuyết mới từ cuối tháng tám đến tháng mười, trước các giải mùa thu', 'Ngày đầu tiên đi học', 'Một hội chợ sách vào tháng bảy'] }),
        mcq('w45d06-l-q4', 'listening', 'register', L('Mme Dubois: « Madame de Sévigné n’aurait pas fait mieux ». She means…', 'Cô Dubois: « Madame de Sévigné n’aurait pas fait mieux ». Cô muốn nói…'), ['The letter was excellent (with a smile: « presque »)', 'The letter was bad', 'Madame de Sévigné wrote to the mairie'], 0, L('A compliment in the conditionnel passé (week 43), softened with humour.', 'Một lời khen bằng conditionnel quá khứ (tuần 43), làm nhẹ bằng sự hài hước.'), { optionsVi: ['Lá thư rất xuất sắc (kèm nụ cười: « presque »)', 'Lá thư tồi', 'Madame de Sévigné đã viết thư cho tòa thị chính'] }),
        dictation('w45d06-l-dict1', 'Les petits sacs sont autorisés.', L('autorisés agrees with les sacs (masculine plural).', 'autorisés hợp với les sacs (giống đực số nhiều).')),
      ],
    },
    {
      id: 'w45d06-read', type: 'reading', skill: 'reading', minutes: { 45: 8, 60: 10 }, outcomes: ['o-w45-skills'],
      title: L('Reading: the mairie’s reply', 'Đọc: thư trả lời của tòa thị chính'),
      steps: [
        { id: 'w45d06-r-text1', kind: 'reading', heading: L('« Objet : votre demande de visite du 2 septembre »', '« Về việc: yêu cầu tham quan ngày 2 tháng chín của bạn »'), words: 130, origin: 'original',
          intro: L('The email Linh received on Friday afternoon, 3 September.', 'Email Linh nhận chiều thứ sáu, ngày 3 tháng chín.'),
          paras: [
            'Madame,',
            'Suite à votre courrier du 2 septembre, nous avons le plaisir de vous confirmer la visite guidée de l’hôtel de ville pour un groupe de neuf personnes, le samedi 18 septembre à 10 h. Nous vous remercions de bien vouloir vous présenter dix minutes avant le début de la visite, place des Terreaux. Les petits sacs sont autorisés ; les sacs volumineux devront être déposés au vestiaire.',
            'Le bâtiment actuel a été construit au XVIIe siècle. Sur la place des Terreaux se trouve aussi la fontaine de Bartholdi, le sculpteur de la statue de la Liberté de New York. Le centre historique de Lyon est inscrit sur la liste du patrimoine mondial de l’UNESCO depuis 1998.',
            'Nous vous prions d’agréer, Madame, l’expression de nos salutations distinguées.',
            'Le service du patrimoine'],
          annotations: {} },
        mcq('w45d06-r-q1', 'reading', 'correspondence', L('« Suite à votre courrier du 2 septembre » means…', '« Suite à votre courrier du 2 septembre » nghĩa là…'), ['Following your letter of 2 September', 'Before your letter', 'Your letter is late'], 0, L('suite à + noun (Wednesday).', 'suite à + danh từ (thứ tư).'), { optionsVi: ['Tiếp theo thư của bạn ngày 2 tháng chín', 'Trước thư của bạn', 'Thư của bạn bị muộn'] }),
        mcq('w45d06-r-q2', 'reading', 'correspondence', L('When and where should the group arrive?', 'Nhóm phải đến khi nào và ở đâu?'), ['At 9 h 50, place des Terreaux', 'At 10 h, inside the hôtel de ville', 'At 10 h 10, at the cloakroom'], 0, L('dix minutes avant 10 h, place des Terreaux.', 'mười phút trước 10 giờ, ở quảng trường Terreaux.'), { optionsVi: ['Lúc 9 giờ 50, ở quảng trường Terreaux', 'Lúc 10 giờ, bên trong tòa thị chính', 'Lúc 10 giờ 10, ở phòng giữ đồ'] }),
        mcq('w45d06-r-q3', 'reading', 'culture', L('Who made the fountain on the place des Terreaux?', 'Ai làm đài phun nước ở quảng trường Terreaux?'), ['Bartholdi, the sculptor of the Statue of Liberty', 'Monet', 'Napoléon'], 0, L('Auguste Bartholdi also made the Statue of Liberty in New York.', 'Auguste Bartholdi cũng là tác giả tượng Nữ thần Tự do ở New York.'), { optionsVi: ['Bartholdi, nhà điêu khắc tượng Nữ thần Tự do', 'Monet', 'Napoléon'] }),
        mcq('w45d06-r-q4', 'reading', 'register', L('« Nous vous remercions de bien vouloir vous présenter… » is a polite way of saying…', '« Nous vous remercions de bien vouloir vous présenter… » là cách nói lịch sự của…'), ['Please arrive…', 'Thank you for coming yesterday', 'Don’t come'], 0, L('An administrative formula for a request: thank you in advance = please.', 'Một công thức hành chính để yêu cầu: cảm ơn trước = vui lòng.'), { optionsVi: ['Vui lòng đến…', 'Cảm ơn vì hôm qua đã đến', 'Đừng đến'] }),
      ],
    },
    {
      id: 'w45d06-produce', type: 'production', skill: 'writing', minutes: { 45: 10, 60: 14 }, outcomes: ['o-w45-skills'],
      title: L('Writing and speaking check', 'Kiểm tra viết và nói'),
      steps: [
        { id: 'w45d06-w1', kind: 'write', skill: 'writing',
          prompt: L('Write a short formal email (80–120 words) to the service du patrimoine to thank them and ask one more question (can the group take photos inside?). Use: a formule d’appel, suite à…, je souhaiterais or pourriez-vous, one noun made from a verb (la visite, la confirmation, l’arrivée…), and a formule de politesse.', 'Viết một email trang trọng ngắn (80–120 từ) gửi phòng di sản để cảm ơn và hỏi thêm một câu (nhóm có được chụp ảnh bên trong không?). Dùng: câu chào mở đầu, suite à…, je souhaiterais hoặc pourriez-vous, một danh từ tạo từ động từ (la visite, la confirmation, l’arrivée…), và câu kết lịch sự.'),
          model: 'Madame, Monsieur,\n\nSuite à votre courriel du 3 septembre, je vous remercie de la confirmation de notre visite du samedi 18 septembre à 10 h.\n\nJe souhaiterais vous poser une dernière question : pourriez-vous me dire s’il est possible de prendre des photos à l’intérieur de l’hôtel de ville ? Plusieurs membres du groupe aimeraient garder un souvenir des salons.\n\nNous serons place des Terreaux à 9 h 50, avec de petits sacs uniquement.\n\nDans l’attente de votre réponse, je vous prie d’agréer, Madame, Monsieur, l’expression de mes salutations distinguées.\n\nLinh Nguyen',
          hints: [{ re: "(?<![a-zà-ÿœ])(madame|monsieur)", label: L('A formule d’appel.', 'Câu chào mở đầu.'), miss: L('Start with Madame, Monsieur,', 'Mở đầu bằng Madame, Monsieur,') },
            { re: "(?<![a-zà-ÿœ])suite à", label: L('suite à.', 'suite à.'), miss: L('Refer to their email with suite à…', 'Nhắc đến email của họ bằng suite à…') },
            { re: "(?<![a-zà-ÿœ])(souhaiterais|pourriez|voudrais|serait-il)", label: L('A polite request.', 'Một lời đề nghị lịch sự.'), miss: L('Ask in the conditionnel: je souhaiterais / pourriez-vous…', 'Hỏi bằng conditionnel: je souhaiterais / pourriez-vous…') },
            { re: "(?<![a-zà-ÿœ])(agréer|salutations|cordialement)", label: L('A formule de politesse.', 'Câu kết lịch sự.'), miss: L('End with Je vous prie d’agréer… or at least Cordialement.', 'Kết thúc bằng Je vous prie d’agréer… hoặc ít nhất Cordialement.') }],
          checklist: [L('vous everywhere, no familiar words.', 'Dùng vous khắp nơi, không có từ thân mật.'), L('80–120 words.', '80–120 từ.')] },
        { id: 'w45d06-s1', kind: 'speak', skill: 'speaking',
          prompt: L('Say the same thing twice: to a friend (tu, familiar), then to the guide at the hôtel de ville (vous, formal). Ask if you can take photos.', 'Nói cùng một điều hai lần: với một người bạn (tu, thân mật), rồi với hướng dẫn viên ở tòa thị chính (vous, trang trọng). Hỏi xem có được chụp ảnh không.'),
          question: 'On peut prendre des photos ?', reference: 'À mon ami : « Tu crois qu’on peut prendre des photos ? » Au guide : « Excusez-moi, monsieur, pourriez-vous me dire si nous pouvons prendre des photos ? »' },
        { id: 'w45d06-s2', kind: 'speak', skill: 'speaking', optional45: true,
          prompt: L('At a public meeting, take the floor formally and give your opinion: should museums be free on the Heritage Days?', 'Trong một buổi họp công khai, xin phát biểu trang trọng và nêu ý kiến: các bảo tàng có nên miễn phí vào Ngày Di sản không?'),
          question: 'Qui souhaite prendre la parole ?', reference: 'Permettez-moi de donner mon avis : la gratuité de ces journées permet à tout le monde de découvrir le patrimoine. Il me semble que c’est essentiel.' },
      ],
    },
    {
      id: 'w45d06-check', type: 'consolidation', skill: 'review', minutes: { 45: 8, 60: 11 }, outcomes: ['o-w45-grammar', 'o-w45-skills'],
      title: L('Weekly self-check: 10 questions', 'Tự kiểm tra cuối tuần: 10 câu hỏi'),
      steps: [
        info('w45d06-c-i1', L('Before you start', 'Trước khi bắt đầu'), [
          { t: 'p', text: L('Ten questions on the week’s formal French. This is a self-check to guide your revision — not a scored test, a certificate or a DELF result.', 'Mười câu hỏi về tiếng Pháp trang trọng của tuần. Đây là bài tự kiểm tra để định hướng ôn tập — không phải bài thi có chấm điểm, chứng chỉ hay kết quả DELF.') },
        ]),
        mcq('w45d06-c1', 'grammar', 'nominalisation', L('1. The noun for the act of deciding (décider):', '1. Danh từ chỉ hành động quyết định (décider):'), ['décisif', 'la décision', 'décidé'], 1, L('décider → la décision (décisif is an adjective, décidé a participle).', 'décider → la décision (décisif là tính từ, décidé là phân từ).')),
        mcq('w45d06-c2', 'grammar', 'nominalisation', L('2. The noun made from « simple »:', '2. Danh từ tạo từ « simple »:'), ['la simplicité', 'simplement', 'simplifier'], 0, L('simple → la simplicité (simplement is an adverb, simplifier a verb).', 'simple → la simplicité (simplement là trạng từ, simplifier là động từ).')),
        mcq('w45d06-c3', 'grammar', 'nominalisation', L('3. Which noun is masculine?', '3. Danh từ nào giống đực?'), ['l’ouverture', 'le changement', 'la réunion'], 1, L('-ment nouns are masculine: le changement.', 'Danh từ đuôi -ment là giống đực: le changement.')),
        mcq('w45d06-c4', 'grammar', 'register', L('4. « la bagnole » is…', '4. « la bagnole » là…'), ['formal', 'everyday', 'familiar'], 2, L('la bagnole (familiar) = la voiture (everyday).', 'la bagnole (thân mật) = la voiture (thông dụng).'), { optionsVi: ['trang trọng', 'thông dụng', 'thân mật'] }),
        mcq('w45d06-c5', 'grammar', 'register', L('5. The formal verb for « faire un paiement » is…', '5. Động từ trang trọng cho « faire un paiement » là…'), ['effectuer un paiement', 'bosser un paiement', 'demeurer un paiement'], 0, L('effectuer = faire, formal.', 'effectuer = faire, trang trọng.')),
        mcq('w45d06-c6', 'grammar', 'correspondence', L('6. « … du 1er octobre, la médiathèque ouvrira le dimanche. »', '6. « … du 1er octobre, la médiathèque ouvrira le dimanche. »'), ['À compter', 'Suite', 'Veuillez'], 0, L('à compter du = from (a date).', 'à compter du = kể từ (một ngày).')),
        mcq('w45d06-c7', 'grammar', 'correspondence', L('7. « Il convient de réserver » means…', '7. « Il convient de réserver » nghĩa là…'), ['You should book', 'It is convenient to book', 'Booking is forbidden'], 0, L('il convient de = it is advisable to (a false friend: not « convenient »).', 'il convient de = nên (từ dễ nhầm: không phải « convenient »).'), { optionsVi: ['Nên đặt chỗ', 'Đặt chỗ thì tiện', 'Cấm đặt chỗ'] }),
        mcq('w45d06-c8', 'grammar', 'correspondence', L('8. Which closing is right for a formal letter?', '8. Câu kết nào đúng cho thư trang trọng?'), ['Bisous !', 'Je vous prie d’agréer, Madame, l’expression de mes salutations distinguées.', 'À plus !'], 1, L('The formule de politesse repeats the formule d’appel (Madame).', 'Câu kết lịch sự lặp lại câu chào mở đầu (Madame).')),
        mcq('w45d06-c9', 'grammar', 'correspondence', L('9. « Je … de vous écrire afin de réserver une visite. »', '9. « Je … de vous écrire afin de réserver une visite. »'), ['me permets', 'permets', 'me permet'], 0, L('se permettre de: je me permets (with s).', 'se permettre de: je me permets (có s).')),
        mcq('w45d06-c10', 'grammar', 'register', L('10. To interrupt a stranger politely in a debate:', '10. Để ngắt lời một người lạ lịch sự trong tranh luận:'), ['Pardon de te couper.', 'Je me permets de vous interrompre.', 'Attends !'], 1, L('vous + je me permets de: formal.', 'vous + je me permets de: trang trọng.')),
      ],
    },
  ],
};

day.provenance.created = '2026-12-02';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-12-02', by: 'Claude (AI acting as French teacher) + automated QA', notes: "Weekly review of formal French with a 10-item self-check. Story: Saturday 4 September at Karim's café — the mairie has confirmed the visit (Saturday 18 September, 10 h, nine people, small bags only); the class's rentrée on Monday. Reading: the mairie's reply in administrative style. Culture: la rentrée littéraire and the Goncourt, Lyon's hôtel de ville (seventeenth century), the Bartholdi fountain on the place des Terreaux (by the sculptor of the Statue of Liberty), Lyon's historic centre on UNESCO's list (1998). Review: the fountain was moved in the 1990s and no longer stands in front of the hôtel de ville → « sur la place des Terreaux »; the summary row put a verb (se restaurer, untaught) on a noun ladder → la bagnole · la voiture · le véhicule; the guide's gender; « la rentrée » (national date not canon) → notre rentrée; invented distractors (décidation, simplesse) replaced; letter dates aligned with day 4; a straight apostrophe in an answer key." };

module.exports = day;
