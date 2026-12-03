// Week 38 · Day 6 — Review and weekly check: proposing, justifying, organising and negotiating solutions; the Saturday market after the deadline and « Lettre de Hanoï n° 3 » — the two grandmothers. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [];

const day = {
  ...meta(38, 6, 'b1', L('Review: one problem, three plans, two grandmothers', 'Ôn tập: một vấn đề, ba kế hoạch, hai người bà')),
  prerequisites: ['fr-b1-w38-d05'],
  outcomes: [
    { id: 'o-w38-grammar', ...L('Propose, justify and organise solutions: the conditionnel tools, je propose que + subjunctive, en effet, de plus / en outre, pour conclure.', 'Đề xuất, biện minh và sắp xếp giải pháp: các công cụ thức điều kiện, je propose que + giả định cách, en effet, de plus / en outre, pour conclure.') },
    { id: 'o-w38-skills', ...L('Present a problem and argue for a solution, in speech and in writing, and negotiate a compromise.', 'Trình bày một vấn đề và lập luận cho một giải pháp, khi nói và khi viết, và thương lượng một thỏa hiệp.') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w38d06-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 10, 60: 13 }, outcomes: ['o-w38-grammar'],
      title: L('Grammar review: the week on one card', 'Ôn ngữ pháp: cả tuần trên một tấm thẻ'),
      grammarTopic: { id: 'g-w38-review', level: 'b1', title: L('Week 38 summary: proposing, justifying, organising and negotiating solutions', 'Tóm tắt tuần 38: đề xuất, biện minh, sắp xếp và thương lượng giải pháp') },
      steps: [
        info('w38d06-g-i1', L('The week on one card', 'Cả tuần trên một tấm thẻ'), [
          { t: 'table', head: [L('Job', 'Việc'), L('Tools', 'Công cụ'), L('Remember', 'Ghi nhớ')], rows: [
            [L('Name the problem', 'Gọi tên vấn đề'), 'le problème, c’est que…', L('+ indicative', '+ thức trần thuật')],
            [L('Propose', 'Đề xuất'), 'il faudrait · on pourrait · il vaudrait mieux · pourquoi ne pas…', L('+ infinitive; no de after il vaut mieux', '+ nguyên thể; không có de sau il vaut mieux')],
            ['', 'je propose de… / je propose qu’on…', L('de + infinitive / que + subjunctive', 'de + nguyên thể / que + giả định cách')],
            [L('Justify', 'Biện minh'), 'en effet · car · la preuve', L('after the idea, with a precise fact', 'đứng sau ý, kèm một sự việc cụ thể')],
            [L('Organise', 'Sắp xếp'), 'premièrement · de plus · en outre · par ailleurs · d’une part… d’autre part', L('same direction', 'cùng chiều')],
            [L('Conclude', 'Kết luận'), 'pour conclure · bref', L('only at the end', 'chỉ ở cuối')],
            [L('Negotiate', 'Thương lượng'), 'je vois ce que tu veux dire, mais… · coupons la poire en deux', L('attack the idea, never the person', 'phản bác ý kiến, không bao giờ công kích người')]] },
        ]),
        mcq('w38d06-g-e1', 'grammar', 'solutions', L('Il vaudrait mieux … avant midi.', 'Có lẽ tốt hơn là… trước trưa.'), ['de partir', 'partir', 'parti'], 1, L('il vaudrait mieux + infinitive, no de.', 'il vaudrait mieux + nguyên thể, không có de.')),
        mcq('w38d06-g-e2', 'grammar', 'subjonctif', L('Je propose qu’on … à la médiathèque à 17 h.', 'Tôi đề nghị mình… đến thư viện lúc 17 giờ.'), ['va', 'aller', 'aille'], 2, L('je propose que + subjunctive: qu’on aille.', 'je propose que + giả định cách: qu’on aille.')),
        text('w38d06-g-e3', 'grammar', 'conditionnel', L('Conditionnel of pouvoir: « On ___ ouvrir la terrasse plus tôt. »', 'Thức điều kiện của pouvoir: « On ___ ouvrir la terrasse plus tôt. »'), ['pourrait'], L('on peut → on pourrait: an open proposal.', 'on peut → on pourrait: một đề xuất cởi mở.'), { frame: 'On ___ ouvrir la terrasse plus tôt.' }),
        mcq('w38d06-g-e4', 'grammar', 'argument', L('« Une fontaine coûte peu. …, elle est utile tout l’été. »', '« Một vòi nước tốn ít tiền. …, nó có ích suốt mùa hè. »'), ['Pourtant', 'De plus', 'Pour conclure'], 1, L('Adding in the same direction: de plus.', 'Thêm ý cùng chiều: de plus.')),
        order('w38d06-g-e5', 'grammar', 'solutions', L('Put in order: “I suggest we plant trees in November.”', 'Sắp xếp: “Tôi đề nghị chúng ta trồng cây vào tháng mười một.”'),
          ['Je', 'propose', 'qu’on', 'plante', 'des', 'arbres', 'en', 'novembre'], L('je propose qu’on + subjunctive (plante = ils plantent → plante).', 'je propose qu’on + giả định cách (plante = ils plantent → plante).'), ['arbres', 'novembre', 'Je', 'plante', 'en', 'qu’on', 'des', 'propose'], { alts: [['En', 'novembre', 'je', 'propose', 'qu’on', 'plante', 'des', 'arbres']] }),
      ],
    },
    {
      id: 'w38d06-listen', type: 'listening', skill: 'listening', minutes: { 45: 9, 60: 12 }, outcomes: ['o-w38-skills'],
      title: L('Listening: the Saturday market', 'Nghe: phiên chợ thứ bảy'),
      steps: [
        { id: 'w38d06-l-d1', kind: 'dialogue', heading: L('« La boîte à idées est pleine »', '« Hộp ý kiến đã đầy »'), context: L('Saturday 17 July, 10 h, the market square. It is a little less hot. Minh and Hugo meet the librarian and Marcel Roux among the stalls.', 'Thứ bảy, ngày 17 tháng bảy, 10 giờ, quảng trường chợ. Trời bớt nóng một chút. Minh và Hugo gặp cô thủ thư và Marcel Roux giữa các sạp hàng.'), lines: [
          { sp: 'La bibliothécaire', fr: 'Bonjour, messieurs ! Votre lettre est arrivée à 17 h 40, juste à temps. La boîte à idées est pleine : quarante propositions !', en: 'Good morning, gentlemen! Your letter arrived at 5:40 p.m., just in time. The idea box is full: forty proposals!', vi: 'Chào hai anh! Thư của các anh đến lúc 17 giờ 40, vừa kịp. Hộp ý kiến đầy rồi: bốn mươi đề xuất!' },
          { sp: 'Hugo', fr: 'Quarante ! Et la fontaine, il y a d’autres habitants qui la proposent ?', en: 'Forty! And the fountain — are there other residents who propose it?', vi: 'Bốn mươi! Thế còn vòi nước, có cư dân nào khác đề xuất không?' },
          { sp: 'La bibliothécaire', fr: 'Je ne peux rien dire avant le vote de septembre. Mais j’ai une bonne nouvelle : la mairie est d’accord, la médiathèque ouvrira tout l’après-midi en août.', en: 'I can’t say anything before the September vote. But I have good news: the town hall agrees, the médiathèque will open all afternoon in August.', vi: 'Tôi không thể nói gì trước buổi bỏ phiếu tháng chín. Nhưng tôi có tin vui: tòa thị chính đồng ý, thư viện sẽ mở cửa suốt buổi chiều trong tháng tám.' },
          { sp: 'Marcel Roux', fr: 'Et moi, ce matin au café, Karim m’a parlé de votre compromis. Les arbres à la Sainte-Catherine : c’est une proposition de boulanger, ça. Patience et bon sens !', en: 'And this morning at the café, Karim told me about your compromise. Trees on Saint Catherine’s day: that’s a baker’s proposal. Patience and common sense!', vi: 'Còn tôi, sáng nay ở quán cà phê, Karim đã kể với tôi về thỏa hiệp của các cậu. Trồng cây vào ngày Thánh Catherine: đúng là đề xuất của một ông thợ làm bánh. Kiên nhẫn và lẽ thường!' },
          { sp: 'Minh', fr: 'C’était son idée, d’ailleurs. Il dit toujours : « Coupons la poire en deux. »', en: 'It was his idea, in fact. He always says: “Let’s split the difference.”', vi: 'Mà đó chính là ý của anh ấy. Anh ấy lúc nào cũng nói: « Mỗi bên nhường một nửa. »' },
          { sp: 'Marcel Roux', fr: 'Un vrai Marseillais : il négocie comme au marché ! Bon, je vous propose un café… à l’ombre, bien sûr.', en: 'A true Marseillais: he negotiates like at the market! Well, let me offer you a coffee… in the shade, of course.', vi: 'Đúng là dân Marseille: thương lượng như ở chợ! Thôi, tôi mời các cậu một tách cà phê… trong bóng râm, tất nhiên.' }],
          glossary: [['juste à temps', L('just in time', 'vừa kịp lúc')], ['d’ailleurs', L('in fact, by the way', 'mà, thật ra thì')], ['le bon sens', L('common sense', 'lẽ thường, óc phán đoán')], ['négocier', L('to negotiate', 'thương lượng')]] },
        mcq('w38d06-l-q1', 'listening', 'solutions', L('How many proposals are in the idea box?', 'Có bao nhiêu đề xuất trong hộp ý kiến?'), ['Four', 'Fourteen', 'Forty'], 2, L('quarante propositions.', 'bốn mươi đề xuất.'), { optionsVi: ['Bốn', 'Mười bốn', 'Bốn mươi'] }),
        mcq('w38d06-l-q2', 'listening', 'solutions', L('Why can’t the librarian say more about the fountain?', 'Vì sao cô thủ thư không thể nói thêm về vòi nước?'), ['She hasn’t read the proposals', 'Nothing can be said before the September vote', 'The fountain is already built'], 1, L('Je ne peux rien dire avant le vote de septembre.', 'Tôi không thể nói gì trước buổi bỏ phiếu tháng chín.'), { optionsVi: ['Cô chưa đọc các đề xuất', 'Không thể nói gì trước buổi bỏ phiếu tháng chín', 'Vòi nước đã được làm xong'] }),
        mcq('w38d06-l-q3', 'listening', 'solutions', L('What is the good news?', 'Tin vui là gì?'), ['The médiathèque will open all afternoon in August', 'The trees will be planted tomorrow', 'The market will close in August'], 0, L('la médiathèque ouvrira tout l’après-midi en août — the librarian’s own proposal from Tuesday.', 'thư viện sẽ mở suốt buổi chiều tháng tám — chính đề xuất của cô thủ thư hôm thứ ba.'), { optionsVi: ['Thư viện sẽ mở suốt buổi chiều trong tháng tám', 'Cây sẽ được trồng vào ngày mai', 'Chợ sẽ đóng cửa trong tháng tám'] }),
        mcq('w38d06-l-q4', 'listening', 'solutions', L('Whose idea was the compromise, according to Minh?', 'Theo Minh, thỏa hiệp là ý của ai?'), ['Hugo’s', 'Marcel’s', 'Karim’s'], 2, L('C’était son idée (Karim’s) — « Coupons la poire en deux. »', 'Đó là ý của anh ấy (Karim) — « Mỗi bên nhường một nửa. »'), { optionsVi: ['Của Hugo', 'Của Marcel', 'Của Karim'] }),
        dictation('w38d06-l-dict1', 'Votre lettre est arrivée juste à temps.', L('la lettre → arrivée (être + agreement).', 'la lettre → arrivée (être + hợp giống).')),
      ],
    },
    {
      id: 'w38d06-read', type: 'reading', skill: 'reading', minutes: { 45: 8, 60: 10 }, outcomes: ['o-w38-skills'],
      title: L('Reading: Lettre de Hanoï n° 3', 'Đọc: Thư từ Hà Nội số 3'),
      steps: [
        { id: 'w38d06-r-text1', kind: 'reading', heading: L('Le blog de la classe — « Lettre de Hanoï n° 3 »', 'Blog của lớp — « Thư từ Hà Nội số 3 »'), words: 140, origin: 'original',
          intro: L('Saturday 17 July. Linh’s weekly letter — written, she says, like a French school essay.', 'Thứ bảy, ngày 17 tháng bảy. Lá thư hằng tuần của Linh — theo lời cô, được viết như một bài luận ở trường Pháp.'),
          paras: [
            'Chers amis,',
            'Cette semaine, j’avais un problème à résoudre : ma grand-mère veut garder son français après mon départ, le 6 août. J’ai fait comme les élèves français : thèse, antithèse, synthèse.',
            'La thèse : l’application de Nam suffit. En effet, elle est gratuite, et ma grand-mère l’utilise chaque matin en préparant le petit-déjeuner.',
            'L’antithèse : une application ne rit pas. Ma grand-mère a besoin de parler avec quelqu’un.',
            'La synthèse : la grand-mère de Bastien ! Dès demain, dimanche, à 14 h ici et à 9 h à Grenoble, elles vont se parler en vidéo. D’une part, la grand-mère de Bastien parle français et vietnamien ; d’autre part, elles adorent toutes les deux la cuisine.',
            'Pour conclure : un problème, c’est parfois le début d’une {{amitié|a-amitie}}.',
            'Bises de Hanoï, Linh',
            'P.-S. Minh m’a tout raconté. Bravo pour le compromis !'],
          annotations: { 'a-amitie': { fr: 'une amitié', en: 'a friendship', vi: 'một tình bạn', note: null } } },
        mcq('w38d06-r-q1', 'reading', 'argument', L('How does Linh organise her letter?', 'Linh sắp xếp lá thư của mình thế nào?'), ['Like a recipe', 'Thesis, antithesis, synthesis — the French three-part plan', 'In the order of the days'], 1, L('J’ai fait comme les élèves français : thèse, antithèse, synthèse.', 'Mình làm như học sinh Pháp: luận đề, phản đề, tổng hợp.'), { optionsVi: ['Như một công thức nấu ăn', 'Luận đề, phản đề, tổng hợp — dàn bài ba phần kiểu Pháp', 'Theo thứ tự các ngày'] }),
        mcq('w38d06-r-q2', 'reading', 'argument', L('What is the antithesis?', 'Phản đề là gì?'), ['The app is too expensive', 'Nam doesn’t want to share his phone', 'An app doesn’t laugh: her grandmother needs a person'], 2, L('une application ne rit pas… parler avec quelqu’un.', 'ứng dụng không biết cười… nói chuyện với một người.'), { optionsVi: ['Ứng dụng quá đắt', 'Nam không muốn cho mượn điện thoại', 'Ứng dụng không biết cười: bà cần một con người'] }),
        mcq('w38d06-r-q3', 'reading', 'solutions', L('When is the grandmothers’ first call?', 'Cuộc gọi đầu tiên của hai bà là khi nào?'), ['Sunday, 2 p.m. in Hanoi, 9 a.m. in Grenoble', 'Thursday, 1 p.m. in Lyon', 'On 6 August'], 0, L('Dès demain, dimanche, à 14 h ici et à 9 h à Grenoble — five hours apart in summer.', 'Ngay ngày mai, chủ nhật, 14 giờ ở đây và 9 giờ ở Grenoble — chênh năm tiếng vào mùa hè.'), { optionsVi: ['Chủ nhật, 14 giờ ở Hà Nội, 9 giờ ở Grenoble', 'Thứ năm, 13 giờ ở Lyon', 'Ngày 6 tháng tám'] }),
        mcq('w38d06-r-q4', 'reading', 'argument', L('« D’une part… d’autre part… » gives…', '« D’une part… d’autre part… » đưa ra…'), ['two opposite ideas', 'two reasons in the same direction', 'a date and a place'], 1, L('Bastien’s grandmother speaks both languages, and both love cooking: two reasons that add up.', 'Bà của Bastien nói được cả hai thứ tiếng, và cả hai bà cùng mê nấu ăn: hai lý do cộng lại.'), { optionsVi: ['hai ý trái ngược', 'hai lý do cùng chiều', 'một ngày và một nơi'] }),
      ],
    },
    {
      id: 'w38d06-produce', type: 'production', skill: 'writing', minutes: { 45: 10, 60: 14 }, outcomes: ['o-w38-skills'],
      title: L('Writing and speaking check', 'Kiểm tra viết và nói'),
      steps: [
        { id: 'w38d06-w1', kind: 'write', skill: 'writing',
          prompt: L('Writing check (60–80 words): a problem in your daily life and its best solution, in three parts — thèse, antithèse, synthèse. Use one en effet, one adding connector and pour conclure.', 'Kiểm tra viết (60–80 từ): một vấn đề trong đời sống hằng ngày của bạn và giải pháp tốt nhất, theo ba phần — luận đề, phản đề, tổng hợp. Dùng một en effet, một từ nối thêm ý và pour conclure.'),
          model: 'Le problème : je n’ai pas le temps de cuisiner le soir. La thèse : il vaudrait mieux manger au restaurant. En effet, c’est rapide. L’antithèse : c’est cher, et ce n’est pas toujours bon pour la santé. De plus, j’aime cuisiner. La synthèse : je propose de cuisiner le dimanche pour toute la semaine. Pour conclure, la meilleure solution, c’est souvent un peu d’organisation !',
          hints: [{ re: "(?<![a-zà-ÿœ])en effet(?![a-zà-ÿœ])", label: L('en effet', 'en effet'), miss: L('Justify with en effet.', 'Biện minh với en effet.') },
            { re: "(?<![a-zà-ÿœ])(de plus|en outre|par ailleurs)(?![a-zà-ÿœ])", label: L('An adding connector.', 'Một từ nối thêm ý.'), miss: L('Add de plus / en outre / par ailleurs.', 'Thêm de plus / en outre / par ailleurs.') },
            { re: "(?<![a-zà-ÿœ])pour conclure(?![a-zà-ÿœ])", label: L('Pour conclure.', 'Pour conclure.'), miss: L('Close with Pour conclure.', 'Khép lại bằng Pour conclure.') }],
          checklist: [L('Three parts in order.', 'Ba phần theo thứ tự.'), L('60–80 words.', '60–80 từ.')] },
        { id: 'w38d06-s1', kind: 'speak', skill: 'speaking',
          prompt: L('Speaking check: a friend proposes a solution you only half like. Recognise a point, object politely, and propose a compromise.', 'Kiểm tra nói: một người bạn đề xuất một giải pháp mà bạn chỉ thích một nửa. Công nhận một điểm, phản đối lịch sự và đề xuất thỏa hiệp.'),
          question: 'Pour économiser, je propose qu’on ne sorte plus le week-end. Tu es d’accord ?', reference: 'Tu as raison sur un point : sortir, ça coûte cher. Mais ne plus sortir du tout, ça me paraît triste. Coupons la poire en deux : on sort un samedi sur deux, et on fait un pique-nique au parc le dimanche !' },
      ],
    },
    {
      id: 'w38d06-check', type: 'consolidation', skill: 'review', minutes: { 45: 8, 60: 11 }, outcomes: ['o-w38-grammar', 'o-w38-skills'],
      title: L('Weekly check: 10 questions', 'Kiểm tra tuần: 10 câu hỏi'),
      steps: [
        info('w38d06-c-i1', L('Before you start', 'Trước khi bắt đầu'), [
          { t: 'p', text: L('Ten questions on proposing, justifying, organising and negotiating, and on this week’s culture. This is a self-check to guide your revision — not a scored test, a certificate or a DELF result.', 'Mười câu hỏi về đề xuất, biện minh, sắp xếp và thương lượng, cùng văn hóa của tuần. Đây là bài tự kiểm tra để định hướng ôn tập — không phải bài thi có điểm, chứng chỉ hay kết quả DELF.') },
        ]),
        mcq('w38d06-c1', 'grammar', 'solutions', L('1. Il vaut mieux … tôt.', '1. Tốt hơn là… sớm.'), ['partir', 'de partir', 'qu’on part'], 0, L('il vaut mieux + infinitive.', 'il vaut mieux + nguyên thể.')),
        mcq('w38d06-c2', 'grammar', 'subjonctif', L('2. Je propose qu’on … une carte d’été.', '2. Tôi đề nghị mình … một thực đơn mùa hè.'), ['fasse', 'fait', 'fera'], 0, L('je propose que + subjunctive.', 'je propose que + giả định cách.')),
        mcq('w38d06-c3', 'grammar', 'conditionnel', L('3. The most open proposal:', '3. Đề xuất cởi mở nhất:'), ['Il faut fermer.', 'Fermez !', 'On pourrait fermer.'], 2, L('on pourrait: conditionnel.', 'on pourrait: thức điều kiện.')),
        mcq('w38d06-c4', 'grammar', 'solutions', L('4. Pourquoi ne pas … le matin ?', '4. Sao không… vào buổi sáng?'), ['venez', 'venu', 'venir'], 2, L('pourquoi ne pas + infinitive.', 'pourquoi ne pas + nguyên thể.')),
        mcq('w38d06-c5', 'grammar', 'argument', L('5. « Il faut trouver une solution. …, la canicule va durer. » (proof)', '5. « Phải tìm giải pháp. …, đợt nắng nóng sẽ kéo dài. » (bằng chứng)'), ['En effet', 'Pour conclure', 'Par contre'], 0, L('en effet + a fact.', 'en effet + một sự việc.')),
        mcq('w38d06-c6', 'grammar', 'argument', L('6. D’une part, c’est cher ; …, c’est lent.', '6. Một mặt, nó đắt; …, nó chậm.'), ['d’autre part', 'au contraire', 'pour conclure'], 0, L('d’une part… d’autre part: two points in the same direction.', 'd’une part… d’autre part: hai ý cùng chiều.')),
        mcq('w38d06-c7', 'grammar', 'argument', L('7. « Je vois ce que tu veux dire, mais… » is used to…', '7. « Je vois ce que tu veux dire, mais… » dùng để…'), ['accept', 'disagree politely', 'conclude'], 1, L('Recognise first, then object.', 'Ghi nhận trước, rồi phản đối.'), { optionsVi: ['chấp nhận', 'phản đối lịch sự', 'kết luận'] }),
        mcq('w38d06-c8', 'vocabulary', 'solutions', L('8. « Couper la poire en deux » =', '8. « Couper la poire en deux » ='), ['to give up', 'to start again', 'to split the difference'], 2, L('Each side gives a little: a compromise.', 'Mỗi bên nhường một chút: thỏa hiệp.'), { optionsVi: ['bỏ cuộc', 'làm lại từ đầu', 'mỗi bên nhường một nửa'] }),
        mcq('w38d06-c9', 'vocabulary', 'culture', L('9. On 14 July, France remembers…', '9. Ngày 14 tháng bảy, nước Pháp tưởng nhớ…'), ['the taking of the Bastille (1789) and the fête de la Fédération (1790)', 'the end of a war in 1880', 'the birth of Descartes'], 0, L('The fête nationale since 1880 recalls 1789 and 1790.', 'Ngày quốc khánh từ năm 1880 gợi nhớ năm 1789 và 1790.'), { optionsVi: ['việc chiếm ngục Bastille (1789) và ngày hội Fédération (1790)', 'kết thúc một cuộc chiến năm 1880', 'ngày sinh của Descartes'] }),
        mcq('w38d06-c10', 'vocabulary', 'culture', L('10. Descartes’ famous rule for a difficult problem:', '10. Quy tắc nổi tiếng của Descartes cho một vấn đề khó:'), ['Wait until it disappears', 'Divide it into small parts', 'Ask the king'], 1, L('Discours de la méthode (1637): divide each difficulty into parts.', 'Luận về phương pháp (1637): chia mỗi khó khăn thành nhiều phần.'), { optionsVi: ['Chờ đến khi nó biến mất', 'Chia nó thành những phần nhỏ', 'Hỏi nhà vua'] }),
      ],
    },
  ],
};

day.provenance.created = '2026-12-01';

day.provenance.created = '2026-12-01';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-12-01', by: 'Claude (AI acting as French teacher) + automated QA', notes: "Review and 10-item check: the Saturday market (forty proposals; the August afternoon opening agreed; nothing before the September vote) and « Lettre de Hanoï n° 3 » written as a dissertation — the two grandmothers' Sunday calls (9 h Grenoble / 14 h Hanoi). Review: the synthesis said both grandmothers speak Vietnamese (defeating the French practice) — now Bastien's grandmother speaks French and Vietnamese; Marcel learns of the compromise from Karim at the café instead of reading a confidential letter; continuer, lycéens, dépenser, agir removed; Vietnamese prompt gapped; answers rebalanced from 57%." };

module.exports = day;
