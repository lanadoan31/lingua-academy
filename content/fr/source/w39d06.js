// Week 39 · Day 6 — Review and weekly check: celui / celle, reformulating, the spoken plan, liaisons, summarising, connected writing, handling questions. The August programme at the médiathèque and « Lettre de Hanoï n° 4 » written as a summary. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [];

const day = {
  ...meta(39, 6, 'b1', L('Review: four jewels, one programme, one letter', 'Ôn tập: bốn viên ngọc, một chương trình, một lá thư')),
  prerequisites: ['fr-b1-w39-d05'],
  outcomes: [
    { id: 'o-w39-grammar', ...L('Use celui / celle, autrement dit, the signposts of a talk, en ce qui concerne / quant à, non seulement… mais aussi and ainsi.', 'Dùng celui / celle, autrement dit, các từ chỉ dẫn của bài thuyết trình, en ce qui concerne / quant à, non seulement… mais aussi và ainsi.') },
    { id: 'o-w39-skills', ...L('Summarise a text, write a connected text, give a short talk and handle questions.', 'Tóm tắt một văn bản, viết văn bản mạch lạc, thuyết trình ngắn và trả lời câu hỏi.') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w39d06-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 10, 60: 13 }, outcomes: ['o-w39-grammar'],
      title: L('Grammar review: the week on one card', 'Ôn ngữ pháp: cả tuần trên một tấm thẻ'),
      grammarTopic: { id: 'g-w39-review', level: 'b1', title: L('Week 39 summary: independent expression — summarising, connecting, presenting', 'Tóm tắt tuần 39: diễn đạt độc lập — tóm tắt, liên kết, thuyết trình') },
      steps: [
        info('w39d06-g-i1', L('The week on one card', 'Cả tuần trên một tấm thẻ'), [
          { t: 'table', head: [L('Job', 'Việc'), L('Tools', 'Công cụ'), L('Remember', 'Ghi nhớ')], rows: [
            [L('Not repeating a noun', 'Không lặp danh từ'), L('celui, celle, ceux, celles · ce / cette + noun · il, elle', 'celui, celle, ceux, celles · ce / cette + danh từ · il, elle'), L('celui + de / qui / que / où / -ci / -là, never alone', 'celui + de / qui / que / où / -ci / -là, không đứng một mình')],
            [L('Rephrasing', 'Diễn đạt lại'), 'autrement dit · c’est-à-dire', L('the same idea, simpler', 'cùng ý, đơn giản hơn')],
            [L('Summarising', 'Tóm tắt'), L('main idea per paragraph; cut examples', 'ý chính mỗi đoạn; bỏ ví dụ'), L('your own words, no opinion', 'lời của bạn, không ý kiến')],
            [L('Connecting', 'Liên kết'), 'en ce qui concerne · quant à (au, aux) · non seulement… mais aussi · ainsi', L('+ noun / + a new point / + a conclusion', '+ danh từ / + ý mới / + kết luận')],
            [L('Presenting', 'Thuyết trình'), 'je vais vous parler de · dans un premier temps · passons à · pour conclure · merci de votre attention', L('announce the plan, then follow it', 'báo dàn ý, rồi đi theo nó')],
            [L('Questions', 'Câu hỏi'), 'c’est une bonne question · si je comprends bien · je vais vérifier', L('honest beats perfect', 'trung thực hơn hoàn hảo')]] },
        ]),
        mcq('w39d06-g-e1', 'grammar', 'demonstratives', L('Quelle ville ? … où je suis né.', 'Thành phố nào? … nơi tôi sinh ra.'), ['Celui', 'Celle', 'Ceux'], 1, L('la ville (f.) → celle où…', 'la ville (giống cái) → celle où…')),
        mcq('w39d06-g-e2', 'grammar', 'cohesion', L('… au prix, l’entrée est gratuite.', '… giá vé, vào cửa miễn phí.'), ['Ainsi', 'Non seulement', 'Quant'], 2, L('quant au prix = as for the price.', 'quant au prix = còn về giá.')),
        text('w39d06-g-e3', 'grammar', 'presentations', L('Complete: « ___ maintenant à la deuxième partie. » (let’s move on)', 'Hoàn thành: « ___ maintenant à la deuxième partie. » (chúng ta chuyển sang)'), ['Passons'], L('passer à → passons à (nous imperative).', 'passer à → passons à (mệnh lệnh ngôi nous).'), { frame: '___ maintenant à la deuxième partie.' }),
        order('w39d06-g-e4', 'grammar', 'cohesion', L('Put in order: “This dish is not only simple but also old.”', 'Sắp xếp: “Món này không chỉ đơn giản mà còn có từ lâu đời.”'),
          ['Ce', 'plat', 'est', 'non', 'seulement', 'simple,', 'mais', 'aussi', 'ancien'], L('non seulement + first point, mais aussi + second point.', 'non seulement + ý một, mais aussi + ý hai.'), ['ancien', 'non', 'Ce', 'mais', 'simple,', 'est', 'aussi', 'plat', 'seulement']),
        mcq('w39d06-g-e5', 'grammar', 'summary', L('« Cinq minutes, une image. …, il faut choisir. »', '« Năm phút, một hình ảnh. …, phải biết chọn. »'), ['Autrement dit', 'Quant à', 'Par exemple'], 0, L('autrement dit: the same idea in other words.', 'autrement dit: cùng ý bằng lời khác.')),
      ],
    },
    {
      id: 'w39d06-listen', type: 'listening', skill: 'listening', minutes: { 45: 9, 60: 12 }, outcomes: ['o-w39-skills'],
      title: L('Listening: the August programme', 'Nghe: chương trình tháng tám'),
      steps: [
        { id: 'w39d06-l-d1', kind: 'dialogue', heading: L('« Le programme est prêt ! »', '« Chương trình đã sẵn sàng! »'), context: L('Saturday 24 July, 10 h, market day. The librarian pins the August programme on the médiathèque door. Hugo and Minh are there with their coffee; Marcel Roux stops on his way to the market.', 'Thứ bảy, ngày 24 tháng bảy, 10 giờ, ngày chợ phiên. Cô thủ thư ghim chương trình tháng tám lên cửa thư viện. Hugo và Minh đang ở đó với ly cà phê; ông Marcel Roux dừng lại trên đường ra chợ.'), lines: [
          { sp: 'La bibliothécaire', fr: 'Le programme est prêt ! « Cinq minutes pour un joyau » : quatre exposés, le mardi à 16 h, pendant tout le mois d’août. Entrée libre.', en: 'The programme is ready! “Five minutes for a jewel”: four talks, on Tuesdays at 4 p.m., all through August. Free entry.', vi: 'Chương trình đã sẵn sàng! « Năm phút cho một viên ngọc »: bốn bài thuyết trình, chiều thứ ba lúc 16 giờ, suốt tháng tám. Vào cửa tự do.' },
          { sp: 'Hugo', fr: 'Je lis : le 10 août, Yuki, le jardin de Monet. Le 17, Mei, Versailles. Le 24, Minh, le Mont-Saint-Michel. Et le 31, Bastien, le gratin dauphinois.', en: 'I’ll read it: 10 August, Yuki, Monet’s garden. The 17th, Mei, Versailles. The 24th, Minh, the Mont-Saint-Michel. And the 31st, Bastien, gratin dauphinois.', vi: 'Mình đọc nhé: ngày 10 tháng tám, Yuki, khu vườn của Monet. Ngày 17, Mei, Versailles. Ngày 24, Minh, Mont-Saint-Michel. Và ngày 31, Bastien, món gratin dauphinois.' },
          { sp: 'Minh', fr: 'Et nos résumés sont sur l’affiche ! Celui de Yuki est le plus court : quatre lignes seulement.', en: 'And our summaries are on the poster! Yuki’s is the shortest: only four lines.', vi: 'Và các bản tóm tắt của tụi mình có trên áp phích! Bản của Yuki ngắn nhất: chỉ bốn dòng.' },
          { sp: 'La bibliothécaire', fr: 'Comme dit Pascal : faire court, c’est un vrai travail ! Pourquoi le mardi à 16 h ? Parce que c’est calme, et qu’à cette heure-là, il fait trop chaud dans la rue. Ici, on est bien.', en: 'As Pascal says: making it short is real work! Why Tuesdays at 4 p.m.? Because it’s quiet, and at that time it’s too hot in the street. In here, it’s pleasant.', vi: 'Như Pascal nói: viết ngắn là một công việc thật sự! Vì sao chiều thứ ba lúc 16 giờ? Vì lúc đó yên tĩnh, và giờ ấy ngoài đường quá nóng. Ở đây thì dễ chịu.' },
          { sp: 'Marcel Roux', fr: 'Un gratin à la médiathèque ? Je viendrai le 31, c’est sûr. Mais dites au jeune homme : pas de fromage !', en: 'A gratin at the médiathèque? I’ll come on the 31st, that’s for sure. But tell the young man: no cheese!', vi: 'Món gratin ở thư viện à? Ngày 31 tôi chắc chắn sẽ đến. Nhưng nhắn chàng trai ấy giùm: không phô mai đâu!' },
          { sp: 'Hugo', fr: 'Bastien est d’accord avec vous, monsieur Roux. Sa grand-mère aussi !', en: 'Bastien agrees with you, Mr Roux. So does his grandmother!', vi: 'Bastien đồng ý với ông, ông Roux ạ. Bà của cậu ấy cũng vậy!' },
          { sp: 'Minh', fr: 'Et moi, le 24 août, je présente le Mont-Saint-Michel… d’en bas, bien sûr !', en: 'And me, on 24 August, I present the Mont-Saint-Michel… from below, of course!', vi: 'Còn mình, ngày 24 tháng tám, mình giới thiệu Mont-Saint-Michel… từ dưới chân, tất nhiên!' }],
          glossary: [['pendant tout le mois d’août', L('throughout August', 'suốt tháng tám')], ['jeune homme', L('young man (an older person speaking kindly)', 'chàng trai (người lớn tuổi nói thân mật)')]] },
        mcq('w39d06-l-q1', 'listening', 'presentations', L('When are the talks?', 'Các bài thuyết trình diễn ra khi nào?'), ['Saturdays at 10 a.m.', 'Tuesdays at 4 p.m., in August', 'Every evening in July'], 1, L('le mardi à 16 h, pendant tout le mois d’août.', 'chiều thứ ba lúc 16 giờ, suốt tháng tám.'), { optionsVi: ['Thứ bảy lúc 10 giờ', 'Thứ ba lúc 16 giờ, trong tháng tám', 'Mỗi tối trong tháng bảy'] }),
        mcq('w39d06-l-q2', 'listening', 'presentations', L('Who speaks on 17 August, and about what?', 'Ai thuyết trình ngày 17 tháng tám, về chủ đề gì?'), ['Mei — Versailles', 'Yuki — Monet’s garden', 'Bastien — gratin dauphinois'], 0, L('Le 17, Mei, Versailles.', 'Ngày 17, Mei, Versailles.'), { optionsVi: ['Mei — Versailles', 'Yuki — vườn Monet', 'Bastien — gratin dauphinois'] }),
        mcq('w39d06-l-q3', 'listening', 'summary', L('Whose summary is the shortest?', 'Bản tóm tắt của ai ngắn nhất?'), ['Minh’s', 'Mei’s', 'Yuki’s'], 2, L('Celui de Yuki est le plus court : quatre lignes seulement.', 'Bản của Yuki ngắn nhất: chỉ bốn dòng.'), { optionsVi: ['Của Minh', 'Của Mei', 'Của Yuki'] }),
        mcq('w39d06-l-q4', 'listening', 'presentations', L('Why Tuesdays at 4 p.m.?', 'Vì sao chiều thứ ba lúc 16 giờ?'), ['It is quiet, and too hot in the street at that time', 'The librarian is free only then', 'The market is open'], 0, L('c’est calme, et à cette heure-là, il fait trop chaud dans la rue.', 'lúc đó yên tĩnh, và giờ ấy ngoài đường quá nóng.'), { optionsVi: ['Yên tĩnh, và giờ ấy ngoài đường quá nóng', 'Cô thủ thư chỉ rảnh lúc đó', 'Chợ đang mở'] }),
        mcq('w39d06-l-q5', 'listening', 'culture', L('What does Marcel Roux warn Bastien about?', 'Ông Marcel Roux nhắc Bastien điều gì?'), ['Not to be late', 'No cheese in the gratin', 'Not to speak too fast'], 1, L('pas de fromage ! — the traditional recipe.', 'không phô mai! — công thức truyền thống.'), { optionsVi: ['Đừng đến muộn', 'Không cho phô mai vào gratin', 'Đừng nói quá nhanh'] }),
        dictation('w39d06-l-dict1', 'Celui de Yuki est le plus court.', L('celui de: the summary of Yuki.', 'celui de: bản tóm tắt của Yuki.')),
      ],
    },
    {
      id: 'w39d06-read', type: 'reading', skill: 'reading', minutes: { 45: 8, 60: 10 }, outcomes: ['o-w39-skills'],
      title: L('Reading: Lettre de Hanoï n° 4', 'Đọc: Thư từ Hà Nội số 4'),
      steps: [
        { id: 'w39d06-r-text1', kind: 'reading', heading: L('Le blog de la classe — « Lettre de Hanoï n° 4 »', 'Blog của lớp — « Thư từ Hà Nội số 4 »'), words: 145, origin: 'original',
          intro: L('Saturday 24 July. This week Linh’s letter is — she says — a summary.', 'Thứ bảy, ngày 24 tháng bảy. Tuần này, theo lời Linh, lá thư của cô là một bản tóm tắt.'),
          paras: [
            'Chers amis,',
            'Cette semaine, ma lettre est un résumé. Autrement dit : l’essentiel, en trois parties.',
            'D’abord, dimanche dernier, nos deux grands-mères ont fait leur premier appel du dimanche. En ce qui concerne la langue, elles ont parlé français, avec du vietnamien quand elles ne trouvaient pas un mot. Pendant une heure, elles ont échangé des recettes : celle du gratin dauphinois contre celle des nems.',
            'Ensuite, jeudi, j’ai aidé Bastien à améliorer le texte de son exposé. Non seulement son sujet est délicieux, mais son texte est aussi très clair maintenant !',
            'Enfin, mon congé finit le 6 août : je serai à Lyon pour vos exposés. Quant à la dernière page de l’album, je l’écrirai pendant ma dernière semaine ici, promis.',
            'Ainsi, ma grand-mère a maintenant une amie à Grenoble, et moi, j’ai un nouveau mot préféré : « gratin » !',
            'Bises de Hanoï,',
            'Linh'],
          annotations: {} },
        mcq('w39d06-r-q1', 'reading', 'summary', L('How is Linh’s letter organised?', 'Lá thư của Linh được sắp xếp thế nào?'), ['Three parts: d’abord, ensuite, enfin — and a conclusion with ainsi', 'As a list of dates', 'As a recipe'], 0, L('l’essentiel, en trois parties… Ainsi, …', 'điều cốt yếu, trong ba phần… Ainsi, …'), { optionsVi: ['Ba phần: d’abord, ensuite, enfin — và kết luận với ainsi', 'Như một danh sách ngày tháng', 'Như một công thức nấu ăn'] }),
        mcq('w39d06-r-q2', 'reading', 'culture', L('Which language did the grandmothers speak?', 'Hai bà đã nói bằng ngôn ngữ nào?'), ['Only Vietnamese', 'French, with Vietnamese when a word was missing', 'English'], 1, L('elles ont parlé français, avec du vietnamien quand elles ne trouvaient pas un mot.', 'hai bà nói tiếng Pháp, kèm tiếng Việt khi không tìm ra từ.'), { optionsVi: ['Chỉ tiếng Việt', 'Tiếng Pháp, kèm tiếng Việt khi thiếu từ', 'Tiếng Anh'] }),
        mcq('w39d06-r-q3', 'reading', 'cohesion', L('« celle des nems » — celle replaces…', '« celle des nems » — celle thay cho…'), ['la langue', 'la recette', 'la grand-mère'], 1, L('des recettes : celle du gratin contre celle des nems.', 'những công thức: công thức gratin đổi lấy công thức nem.')),
        mcq('w39d06-r-q4', 'reading', 'culture', L('When will Linh write the album’s last page?', 'Khi nào Linh sẽ viết trang cuối của cuốn album?'), ['Tonight', 'During her last week in Hanoi', 'In Lyon, in September'], 1, L('je l’écrirai pendant ma dernière semaine ici, promis.', 'mình sẽ viết nó trong tuần cuối ở đây, hứa đấy.'), { optionsVi: ['Tối nay', 'Trong tuần cuối ở Hà Nội', 'Ở Lyon, vào tháng chín'] }),
        mcq('w39d06-r-q5', 'reading', 'summary', L('What is Linh’s conclusion?', 'Kết luận của Linh là gì?'), ['Her grandmother now has a friend in Grenoble — and Linh a new favourite word', 'She will stay in Hanoi', 'Bastien’s gratin was bad'], 0, L('Ainsi, ma grand-mère a maintenant une amie à Grenoble…', 'Như vậy, bà mình giờ có một người bạn ở Grenoble…'), { optionsVi: ['Bà cô giờ có một người bạn ở Grenoble — và Linh có một từ yêu thích mới', 'Cô sẽ ở lại Hà Nội', 'Món gratin của Bastien dở'] }),
      ],
    },
    {
      id: 'w39d06-produce', type: 'production', skill: 'writing', minutes: { 45: 10, 60: 14 }, outcomes: ['o-w39-skills'],
      title: L('Writing and speaking check', 'Kiểm tra viết và nói'),
      steps: [
        { id: 'w39d06-w1', kind: 'write', skill: 'writing',
          prompt: L('Writing check (40–60 words): summarise this week of the story — the médiathèque project — in three sentences with d’abord, ensuite, enfin, plus one reprise (celui / celle or ce + noun). No dates, no opinion.', 'Kiểm tra viết (40–60 từ): tóm tắt tuần này của câu chuyện — dự án của thư viện — trong ba câu với d’abord, ensuite, enfin, cộng một phép thế (celui / celle hoặc ce + danh từ). Không ngày tháng, không ý kiến.'),
          model: 'D’abord, la médiathèque cherche des habitants pour faire de petits exposés sur les joyaux de la France. Ensuite, Yuki, Mei, Minh et Bastien choisissent leur sujet et préparent leur résumé ; celui de Yuki est le plus court. Enfin, ce projet devient un programme de quatre exposés cet été.',
          hints: [{ re: "(?<![a-zà-ÿœ])d[’']abord(?![a-zà-ÿœ])", label: L('d’abord', 'd’abord'), miss: L('Start with D’abord, …', 'Bắt đầu bằng D’abord, …') },
            { re: "(?<![a-zà-ÿœ])enfin(?![a-zà-ÿœ])", label: L('enfin', 'enfin'), miss: L('Close with Enfin, …', 'Kết thúc với Enfin, …') },
            { re: "(?<![a-zà-ÿœ])(celui|celle|ceux|celles|ce projet|cette|ces)(?![a-zà-ÿœ])", label: L('A reprise.', 'Một phép thế.'), miss: L('Add a reprise: celui / celle, or ce + noun.', 'Thêm một phép thế: celui / celle, hoặc ce + danh từ.') }],
          checklist: [L('Three sentences, one main idea each.', 'Ba câu, mỗi câu một ý chính.'), L('40–60 words.', '40–60 từ.')] },
        { id: 'w39d06-s1', kind: 'speak', skill: 'speaking',
          prompt: L('Speaking check: open your own five-minute talk (topic and plan), then answer a question from the audience — welcome it and check it with « Si je comprends bien… ».', 'Kiểm tra nói: mở đầu bài thuyết trình năm phút của bạn (chủ đề và dàn ý), rồi trả lời một câu hỏi của khán giả — đón nhận và kiểm tra lại với « Si je comprends bien… ».'),
          question: 'Excusez-moi : ce plat, on le mange en été ou plutôt en hiver ?', reference: 'C’est une bonne question ! Si je comprends bien, vous voulez savoir quand on mange le gratin ? Plutôt en hiver, parce que c’est un plat chaud. Mais quant à moi, je le mange toute l’année !' },
      ],
    },
    {
      id: 'w39d06-check', type: 'consolidation', skill: 'review', minutes: { 45: 8, 60: 11 }, outcomes: ['o-w39-grammar', 'o-w39-skills'],
      title: L('Weekly check: 10 questions', 'Kiểm tra tuần: 10 câu hỏi'),
      steps: [
        info('w39d06-c-i1', L('Before you start', 'Trước khi bắt đầu'), [
          { t: 'p', text: L('Ten questions on summarising, connecting and presenting, and on this week’s culture. This is a self-check to guide your revision — not a scored test, a certificate or a DELF result.', 'Mười câu hỏi về tóm tắt, liên kết, thuyết trình và văn hóa của tuần này. Đây là bài tự kiểm tra để định hướng ôn tập — không phải bài thi có điểm, chứng chỉ hay kết quả DELF.') },
        ]),
        mcq('w39d06-c1', 'grammar', 'demonstratives', L('1. Les exposés ? Je préfère … qui sont courts.', '1. Các bài thuyết trình? Tôi thích … ngắn.'), ['ceux', 'celles', 'celui'], 0, L('les exposés (m. plural) → ceux qui…', 'les exposés (giống đực số nhiều) → ceux qui…')),
        mcq('w39d06-c2', 'grammar', 'demonstratives', L('2. Deux cartes postales : je prends …', '2. Hai tấm bưu thiếp: tôi lấy …'), ['celui-ci', 'celle-ci', 'ceux-ci'], 1, L('la carte (f.) → celle-ci.', 'la carte (giống cái) → celle-ci.')),
        mcq('w39d06-c3', 'grammar', 'presentations', L('3. The plan of a talk is announced…', '3. Dàn ý của bài thuyết trình được báo…'), ['at the start', 'in the middle', 'never'], 0, L('Dans un premier temps… — at the start, the French way.', 'Dans un premier temps… — ngay từ đầu, theo kiểu Pháp.'), { optionsVi: ['ngay từ đầu', 'ở giữa', 'không bao giờ'] }),
        mcq('w39d06-c4', 'pronunciation', 'liaison', L('4. Where is the liaison forbidden?', '4. Nối âm bị cấm ở đâu?'), ['les œuvres', 'dans un', 'et une'], 2, L('Never a liaison after et.', 'Không bao giờ nối âm sau et.')),
        mcq('w39d06-c5', 'grammar', 'summary', L('5. In a summary, you keep…', '5. Trong bản tóm tắt, bạn giữ…'), ['the examples', 'the main ideas', 'your opinion'], 1, L('Main ideas, in your own words.', 'Các ý chính, bằng lời của bạn.'), { optionsVi: ['các ví dụ', 'các ý chính', 'ý kiến của bạn'] }),
        mcq('w39d06-c6', 'grammar', 'cohesion', L('6. … la recette, elle est simple.', '6. … công thức, nó đơn giản.'), ['En ce qui concerne', 'Ainsi', 'Autrement dit'], 0, L('en ce qui concerne + noun opens a topic.', 'en ce qui concerne + danh từ mở ra một chủ đề.')),
        mcq('w39d06-c7', 'grammar', 'cohesion', L('7. Non seulement c’est beau, … c’est aussi gratuit.', '7. Không chỉ đẹp, … còn miễn phí.'), ['donc', 'car', 'mais'], 2, L('non seulement… mais aussi.', 'non seulement… mais aussi.')),
        mcq('w39d06-c8', 'grammar', 'presentations', L('8. You are not sure of the answer. You say…', '8. Bạn không chắc câu trả lời. Bạn nói…'), ['C’est une mauvaise question.', 'Je vais vérifier et je vous réponds.', 'Pour conclure…'], 1, L('Honest, with a promise.', 'Trung thực, kèm lời hứa.')),
        mcq('w39d06-c9', 'vocabulary', 'culture', L('9. The word « impressionnisme » comes from…', '9. Từ « impressionnisme » đến từ…'), ['a critic mocking Monet’s « Impression, soleil levant » (1874)', 'the Palace of Versailles', 'a Japanese print'], 0, L('The name, first a joke, stuck.', 'Cái tên, lúc đầu là lời chế giễu, đã ở lại.'), { optionsVi: ['một nhà phê bình chế giễu bức « Impression, soleil levant » của Monet (1874)', 'cung điện Versailles', 'một bức tranh khắc Nhật'] }),
        mcq('w39d06-c10', 'vocabulary', 'culture', L('10. The Mont-Saint-Michel is in…', '10. Mont-Saint-Michel nằm ở…'), ['Brittany', 'Normandy', 'the Dauphiné'], 1, L('In Normandy — « Le Couesnon, dans sa folie, a mis le Mont en Normandie. »', 'Ở Normandie — « Le Couesnon, dans sa folie, a mis le Mont en Normandie. »'), { optionsVi: ['Bretagne', 'Normandie', 'Dauphiné'] }),
      ],
    },
  ],
};

day.provenance.created = '2026-12-01';

day.provenance.created = '2026-12-01';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-12-01', by: 'Claude (AI acting as French teacher) + automated QA', notes: "Review and 10-item check: the August programme (Tuesdays at 16 h: 10 Yuki, 17 Mei, 24 Minh, 31 Bastien) and « Lettre de Hanoï n° 4 » written as a summary. Review: continuity — the grandmothers had already greeted each other on 10 July, so the letter now says « leur premier appel du dimanche »; Linh helped improve the text of Bastien's talk, not his five-line summary; she has not tasted his gratin (son sujet est délicieux); Marcel's no-cheese warning addressed to the absent Bastien (dites au jeune homme); Minh's « premier exposé devant un vrai public » removed (unverifiable); « en août » removed from a model that forbids dates; a celle-ci item reformatted." };

module.exports = day;
