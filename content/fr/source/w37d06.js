// Week 37 · Day 6 — Review and weekly check: gérondif, contrast, adjectives and description; the homecoming phở and its secret. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [];

const day = {
  ...meta(37, 6, 'b1', L('Review: the phở with one more secret', 'Ôn tập: bát phở có thêm một bí mật')),
  prerequisites: ['fr-b1-w37-d05'],
  outcomes: [
    { id: 'o-w37-grammar', ...L('Narrate and describe with the gérondif, contrast words and well-placed adjectives.', 'Kể và miêu tả với gérondif, từ đối lập và tính từ đặt đúng chỗ.') },
    { id: 'o-w37-skills', ...L('Compare two places or customs with nuance, in speech and in writing.', 'So sánh hai nơi hoặc hai phong tục có sắc thái, khi nói và khi viết.') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w37d06-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 10, 60: 13 }, outcomes: ['o-w37-grammar'],
      title: L('Week summary: the traveller’s toolbox', 'Tổng kết tuần: hộp đồ nghề của người du hành'),
      grammarTopic: { id: 'g-w37-review', level: 'b1', title: L('Week 37 summary: gérondif, contrast, adjectives that change meaning', 'Tổng kết tuần 37: gérondif, đối lập, tính từ đổi nghĩa') },
      steps: [
        info('w37d06-g-i1', L('The week on one card', 'Cả tuần trên một tấm thẻ'), [
          { t: 'table', head: [L('Tool', 'Công cụ'), L('Example', 'Ví dụ'), L('Remember', 'Ghi nhớ')], rows: [
            ['en + -ant', 'Elle a préparé le phở en chantant.', L('same subject; nous-stem + -ant; en étant, en ayant, en sachant', 'cùng chủ ngữ; gốc nous + -ant; en étant, en ayant, en sachant')],
            ['alors que / tandis que', 'Il pleut à Lyon, alors qu’il fait 36 degrés à Hanoï.', L('+ indicative', '+ thức trình bày')],
            ['contrairement à / par rapport à', 'Contrairement à Lyon, Hanoï ne dort jamais.', L('+ noun or pronoun', '+ danh từ hoặc đại từ')],
            ['en revanche', 'En revanche, en Espagne, on dîne tard.', L('usually at the start of a new sentence', 'thường đứng đầu câu mới')],
            [L('adjective before / after', 'tính từ trước / sau'), 'ma propre chambre / une chambre propre', L('ancien, cher, grand, propre, dernier, pauvre', 'ancien, cher, grand, propre, dernier, pauvre')]] },
        ]),
        mcq('w37d06-g-e1', 'grammar', 'gerondif', L('Elle a préparé le phở … (chanter)', 'Bà nấu phở… (chanter)'), ['en chantant', 'en chantent', 'en chanté'], 0, L('nous chantons → en chantant.', 'nous chantons → en chantant.')),
        text('w37d06-g-e2', 'grammar', 'gerondif', L('Gérondif of finir: « ___ son bol, Nam a demandé encore du phở. »', 'Gérondif của finir: « ___ son bol, Nam a demandé encore du phở. »'), ['En finissant', 'en finissant'], L('nous finissons → en finissant.', 'nous finissons → en finissant.'), { frame: '___ son bol, Nam a demandé encore du phở.' }),
        mcq('w37d06-g-e3', 'grammar', 'contrast', L('… nous, les grands-mères n’ont pas besoin de dictionnaire.', '… chúng ta, các bà không cần từ điển.'), ['Alors que', 'Contrairement à', 'En revanche'], 1, L('+ pronoun (nous) → contrairement à.', '+ đại từ (nous) → contrairement à.')),
        mcq('w37d06-g-e4', 'grammar', 'contrast', L('À Lyon, il est 13 h, … à Hanoï, il est 18 h.', 'Ở Lyon là 13 giờ, … ở Hà Nội là 18 giờ.'), ['contrairement à', 'par rapport à', 'alors qu’'], 2, L('+ a sentence → alors que.', '+ một mệnh đề → alors que.')),
        mcq('w37d06-g-e5', 'grammar', 'description', L('« C’est un homme grand. » He is…', '« C’est un homme grand. » Ông ấy…'), ['great', 'tall', 'old'], 1, L('grand after the noun = tall.', 'grand đứng sau danh từ = cao.'), { optionsVi: ['vĩ đại', 'cao', 'già'] }),
        order('w37d06-g-e6', 'grammar', 'gerondif', L('Put in order: “She learned French while cooking.”', 'Sắp xếp: “Bà học tiếng Pháp trong lúc nấu ăn.”'),
          ['Elle', 'a', 'appris', 'le', 'français', 'en', 'cuisinant'], L('en + cuisinant: two actions at once. En cuisinant, elle a appris le français is also correct.', 'en + cuisinant: hai việc cùng lúc. En cuisinant, elle a appris le français cũng đúng.'), ['cuisinant', 'le', 'Elle', 'en', 'appris', 'français', 'a'], { alts: [['En', 'cuisinant', 'elle', 'a', 'appris', 'le', 'français']] }),
      ],
    },
    {
      id: 'w37d06-listen', type: 'listening', skill: 'listening', minutes: { 45: 9, 60: 12 }, outcomes: ['o-w37-skills'],
      title: L('Listening: three cities on one screen', 'Nghe: ba thành phố trên một màn hình'),
      steps: [
        { id: 'w37d06-l-d1', kind: 'dialogue', heading: L('« Le secret de plus »', '« Thêm một bí mật »'), context: L('Saturday 10 July: 13 h in Lyon, 18 h in Hanoi. The homecoming phở, live on video: Linh’s family in Hanoi, Minh, Mei, Yuki and Léa in Lyon, Bastien and his grandmother in Grenoble.', 'Thứ bảy, ngày 10 tháng bảy: 13 giờ ở Lyon, 18 giờ ở Hà Nội. Bát phở mừng ngày về, trực tiếp qua video: gia đình Linh ở Hà Nội, Minh, Mei, Yuki và Léa ở Lyon, Bastien và bà ở Grenoble.'), lines: [
          { sp: 'Linh', fr: 'Voilà le grand phở du retour ! Ma grand-mère l’a préparé toute la nuit, en chantant.', en: 'Here is the big homecoming phở! My grandmother made it all night, singing.', vi: 'Đây là bát phở lớn mừng ngày về! Bà mình đã nấu suốt đêm, vừa nấu vừa hát.' },
          { sp: 'Minh', fr: 'Et le secret ? Tu as promis !', en: 'And the secret? You promised!', vi: 'Thế còn bí mật? Cậu đã hứa rồi mà!' },
          { sp: 'La grand-mère de Linh', fr: 'Bonjour, les amis de Linh… Bon appétit !', en: 'Hello, Linh’s friends… Enjoy your meal!', vi: 'Chào các bạn của Linh… Chúc ăn ngon!' },
          { sp: 'Mei', fr: 'Elle parle français !', en: 'She speaks French!', vi: 'Bà nói tiếng Pháp!' },
          { sp: 'Linh', fr: 'C’est ça, le secret de plus ! Elle a appris avec l’application de Nam, tous les matins, en cuisinant. Contrairement à moi, elle n’a jamais eu de prof !', en: 'That’s the extra secret! She learned with Nam’s app, every morning, while cooking. Unlike me, she never had a teacher!', vi: 'Đó chính là bí mật thêm! Bà học bằng ứng dụng của Nam, mỗi sáng, vừa nấu ăn vừa học. Khác với mình, bà chưa bao giờ có thầy cô!' },
          { sp: 'Bastien', fr: 'Et à Grenoble, ma grand-mère répond… en vietnamien : « Chúc ngon miệng ! » Deux grands-mères, deux langues, un seul phở.', en: 'And in Grenoble, my grandmother answers… in Vietnamese: “Chúc ngon miệng!” Two grandmothers, two languages, one phở.', vi: 'Còn ở Grenoble, bà mình đáp lại… bằng tiếng Việt: « Chúc ngon miệng! » Hai bà, hai thứ tiếng, một bát phở.' },
          { sp: 'Léa', fr: 'C’est un grand moment… Et nous, on mange des sandwichs devant un écran !', en: 'It’s a great moment… And us, we’re eating sandwiches in front of a screen!', vi: 'Đúng là một khoảnh khắc đáng nhớ… Còn chúng mình thì ăn bánh kẹp trước màn hình!' }],
          glossary: [['le secret de plus', L('the extra secret', 'bí mật thêm')], ['Chúc ngon miệng', L('Vietnamese for « bon appétit »', 'lời chúc ăn ngon bằng tiếng Việt')]] },
        mcq('w37d06-l-q1', 'listening', 'gerondif', L('How did Linh’s grandmother make the phở?', 'Bà của Linh nấu phở thế nào?'), ['Quickly, in the morning', 'All night, singing', 'With Nam’s help'], 1, L('toute la nuit, en chantant.', 'suốt đêm, vừa nấu vừa hát.'), { optionsVi: ['Nhanh, vào buổi sáng', 'Suốt đêm, vừa nấu vừa hát', 'Với sự giúp đỡ của Nam'] }),
        mcq('w37d06-l-q2', 'listening', 'travel', L('What is « the extra secret »?', '« Bí mật thêm » là gì?'), ['A new spice', 'A new restaurant', 'The grandmother speaks a little French'], 2, L('Bonjour, les amis de Linh… Bon appétit !', 'Chào các bạn của Linh… Chúc ăn ngon!'), { optionsVi: ['Một loại gia vị mới', 'Một nhà hàng mới', 'Bà nói được một chút tiếng Pháp'] }),
        mcq('w37d06-l-q3', 'listening', 'gerondif', L('How did she learn?', 'Bà đã học thế nào?'), ['With Nam’s app, every morning, while cooking', 'In a French class', 'With Linh, by phone'], 0, L('avec l’application de Nam… en cuisinant.', 'bằng ứng dụng của Nam… vừa nấu ăn vừa học.'), { optionsVi: ['Bằng ứng dụng của Nam, mỗi sáng, trong lúc nấu ăn', 'Ở một lớp tiếng Pháp', 'Với Linh, qua điện thoại'] }),
        mcq('w37d06-l-q4', 'listening', 'culture', L('What does Bastien’s grandmother say, and in which language?', 'Bà của Bastien nói gì, bằng tiếng gì?'), ['« Chúc ngon miệng », in Vietnamese', '« Bon appétit », in French', 'Nothing'], 0, L('Two grandmothers, two languages: French in Hanoi, Vietnamese in Grenoble.', 'Hai bà, hai thứ tiếng: tiếng Pháp ở Hà Nội, tiếng Việt ở Grenoble.'), { optionsVi: ['« Chúc ngon miệng », bằng tiếng Việt', '« Bon appétit », bằng tiếng Pháp', 'Không nói gì'] }),
        dictation('w37d06-l-dict1', 'Elle a appris le français en cuisinant.', L('en cuisinant: the gérondif of cuisiner.', 'en cuisinant: gérondif của cuisiner.')),
      ],
    },
    {
      id: 'w37d06-read', type: 'reading', skill: 'reading', minutes: { 45: 8, 60: 10 }, outcomes: ['o-w37-skills'],
      title: L('Reading: Letter from Hanoi n° 2', 'Đọc: Thư từ Hà Nội số 2'),
      steps: [
        { id: 'w37d06-r-text1', kind: 'reading', heading: L('Le blog de la classe — « Lettre de Hanoï n° 2 »', 'Blog của lớp — « Thư từ Hà Nội số 2 »'), words: 100, origin: 'original',
          intro: L('Saturday night in Hanoi. Linh writes her second letter, as promised.', 'Tối thứ bảy ở Hà Nội. Linh viết lá thư thứ hai, như đã hứa.'),
          paras: [
            'Chers amis,',
            'Ce soir, toute la famille a mangé le grand phở sur la terrasse. En vous regardant sur l’écran, j’ai pensé : ma vie a deux maisons.',
            'À Lyon, je suis l’étudiante qui parle vietnamien, alors qu’à Hanoï, je suis la fille qui parle français. Par rapport à l’année dernière, ma grand-mère connaît trois mots de plus… et moi, des centaines !',
            'Une chose ne change pas : la cuisine de ma grand-mère, petite, étroite et pleine d’amour.',
            'Ma propre grand-mère parle français. Mes chers amis, c’est ma plus belle découverte de l’été.',
            'Linh'],
          annotations: {} },
        mcq('w37d06-r-q1', 'reading', 'contrast', L('« À Lyon, je suis l’étudiante qui parle vietnamien, alors qu’à Hanoï… » Linh says that…', '« À Lyon, je suis l’étudiante qui parle vietnamien, alors qu’à Hanoï… » Linh nói rằng…'), ['she feels foreign in both places, in a nice way', 'she prefers Lyon', 'she forgot Vietnamese'], 0, L('In each city she is the one with the other language — « ma vie a deux maisons ».', 'Ở mỗi thành phố, cô là người nói thứ tiếng kia — « cuộc đời mình có hai mái nhà ».'), { optionsVi: ['cô thấy mình là người nơi khác ở cả hai nơi, theo cách dễ thương', 'cô thích Lyon hơn', 'cô quên tiếng Việt'] }),
        mcq('w37d06-r-q2', 'reading', 'description', L('How does Linh describe her grandmother’s kitchen?', 'Linh miêu tả gian bếp của bà thế nào?'), ['Big and modern', 'Small, narrow and full of love', 'Expensive'], 1, L('petite, étroite et pleine d’amour.', 'nhỏ, hẹp và đầy yêu thương.'), { optionsVi: ['Rộng và hiện đại', 'Nhỏ, hẹp và đầy yêu thương', 'Đắt tiền'] }),
        mcq('w37d06-r-q3', 'reading', 'description', L('« Mes chers amis » — cher here means…', '« Mes chers amis » — cher ở đây nghĩa là…'), ['dear', 'expensive', 'old'], 0, L('Before the noun: dear.', 'Đứng trước danh từ: thân mến.'), { optionsVi: ['thân mến', 'đắt', 'cũ'] }),
        mcq('w37d06-r-q4', 'reading', 'gerondif', L('« En vous regardant sur l’écran, j’ai pensé… » Who was looking?', '« En vous regardant sur l’écran, j’ai pensé… » Ai đã nhìn?'), ['The friends', 'The grandmother', 'Linh'], 2, L('Same subject: je (Linh) looked and thought.', 'Cùng chủ ngữ: je (Linh) vừa nhìn vừa nghĩ.'), { optionsVi: ['Các bạn', 'Bà', 'Linh'] }),
      ],
    },
    {
      id: 'w37d06-produce', type: 'production', skill: 'writing', minutes: { 45: 10, 60: 14 }, outcomes: ['o-w37-skills'],
      title: L('Writing and speaking check', 'Kiểm tra viết và nói'),
      steps: [
        { id: 'w37d06-w1', kind: 'write', skill: 'writing',
          prompt: L('Writing check: a postcard from a trip (50–70 words) to a French friend. Use one gérondif, one contrast (alors que / contrairement à) and one adjective whose place matters.', 'Kiểm tra viết: một tấm bưu thiếp từ chuyến đi (50–70 từ) gửi một người bạn Pháp. Dùng một gérondif, một phép đối lập (alors que / contrairement à) và một tính từ mà vị trí quan trọng.'),
          model: 'Chère Léa, me voici à Marseille ! En arrivant au Vieux-Port, j’ai mangé une bouillabaisse : délicieuse, mais très chère ! Contrairement à Lyon, ici, tout le monde vit dehors. Le Panier est un vieux quartier pittoresque, avec des ruelles étroites. Demain, les calanques ! Je t’embrasse, ma chère Léa !',
          hints: [{ re: "(?<![a-zà-ÿœ])en\\s+(s[’']|me\\s+|m[’']|se\\s+)?[a-zà-ÿœ]+ant(?![a-zà-ÿœ])", label: L('A gérondif.', 'Một gérondif.'), miss: L('Add en + -ant.', 'Thêm en + -ant.') },
            { re: "(?<![a-zà-ÿœ])(alors qu(e |[’'])|tandis qu(e |[’'])|contrairement (à|aux?)|par rapport (à|aux?)|en revanche)", label: L('A contrast.', 'Một phép đối lập.'), miss: L('Add alors que… / contrairement à…', 'Thêm alors que… / contrairement à…') }],
          checklist: [L('tu to a friend; a warm close.', 'Dùng tu với bạn; lời kết ấm áp.'), L('50–70 words.', '50–70 từ.')] },
        { id: 'w37d06-s1', kind: 'speak', skill: 'speaking',
          prompt: L('Speaking check: compare a French custom with one from your country, with one point in common, one difference (en revanche) and a nuance (en général / beaucoup de…).', 'Kiểm tra nói: so sánh một phong tục Pháp với một phong tục ở nước bạn, nêu một điểm chung, một điểm khác (en revanche) và một sắc thái (en général / beaucoup de…).'),
          question: 'Une coutume française étonnante, pour toi ?', reference: 'L’apéro ! En général, en France, on prend un verre avant le dîner, avec des amis. Chez nous, en revanche, on mange tout de suite. Mais on a un point commun : on aime manger ensemble, longtemps, en parlant de tout.' },
      ],
    },
    {
      id: 'w37d06-check', type: 'consolidation', skill: 'review', minutes: { 45: 8, 60: 11 }, outcomes: ['o-w37-grammar', 'o-w37-skills'],
      title: L('Weekly check: 10 questions', 'Kiểm tra tuần: 10 câu hỏi'),
      steps: [
        info('w37d06-c-i1', L('Before you start', 'Trước khi bắt đầu'), [
          { t: 'p', text: L('Ten questions on the gérondif, contrast, adjectives and this week’s culture. This is a self-check to guide your revision — not a scored test, a certificate or a DELF result.', 'Mười câu hỏi về gérondif, đối lập, tính từ và văn hóa của tuần này. Đây là bài tự kiểm tra để định hướng ôn tập — không phải bài thi có điểm, chứng chỉ hay kết quả DELF.') },
        ]),
        mcq('w37d06-c1', 'grammar', 'gerondif', L('1. Gérondif of avoir:', '1. Gérondif của avoir:'), ['en ayant', 'en avant', 'en eu'], 0, L('Irregular: en ayant.', 'Bất quy tắc: en ayant.')),
        mcq('w37d06-c2', 'grammar', 'gerondif', L('2. Which sentence is correct?', '2. Câu nào đúng?'), ['En sortant de l’avion, la chaleur était forte.', 'En sortant de l’avion, Linh a senti la chaleur.', 'En sortant de l’avion, le soleil était chaud.'], 1, L('Same subject: Linh goes out and feels.', 'Cùng chủ ngữ: Linh bước ra và cảm thấy.')),
        mcq('w37d06-c3', 'grammar', 'gerondif', L('3. Gérondif of commencer:', '3. Gérondif của commencer:'), ['en commençant', 'en commencer', 'en commencé'], 0, L('nous commençons → en commençant (ç before a).', 'nous commençons → en commençant (ç trước a).')),
        mcq('w37d06-c4', 'grammar', 'contrast', L('4. Linh part en juillet, … Thu part en août.', '4. Linh đi vào tháng bảy, … Thu đi vào tháng tám.'), ['tandis que', 'contrairement à', 'bien que'], 0, L('+ a sentence → tandis que (or alors que).', '+ một mệnh đề → tandis que (hoặc alors que).')),
        mcq('w37d06-c5', 'grammar', 'contrast', L('5. … Paris, Lyon est calme.', '5. … Paris, Lyon yên tĩnh.'), ['Alors que', 'Par rapport à', 'Tandis que'], 1, L('+ noun → par rapport à.', '+ danh từ → par rapport à.')),
        mcq('w37d06-c6', 'grammar', 'description', L('6. « la semaine dernière » means…', '6. « la semaine dernière » nghĩa là…'), ['last week', 'the final week', 'next week'], 0, L('After the noun: the week just past.', 'Đứng sau danh từ: tuần vừa qua.'), { optionsVi: ['tuần trước', 'tuần cuối cùng', 'tuần sau'] }),
        mcq('w37d06-c7', 'grammar', 'description', L('7. « J’ai ma … » = I have my own room.', '7. « J’ai ma … » = Tôi có phòng riêng.'), ['chambre propre', 'propre chambre'], 1, L('propre before = own.', 'propre đứng trước = riêng.'), { optionsVi: ['chambre propre', 'propre chambre'] }),
        mcq('w37d06-c8', 'vocabulary', 'culture', L('8. Lyon’s airport is named after…', '8. Sân bay Lyon mang tên…'), ['a writer and aviator born in Lyon', 'a king of France', 'the Lumière brothers'], 0, L('Antoine de Saint-Exupéry, author of Le Petit Prince.', 'Antoine de Saint-Exupéry, tác giả Hoàng tử bé.'), { optionsVi: ['một nhà văn kiêm phi công sinh ở Lyon', 'một vị vua nước Pháp', 'anh em nhà Lumière'] }),
        mcq('w37d06-c9', 'vocabulary', 'culture', L('9. Le « chassé-croisé » happens…', '9. « Chassé-croisé » xảy ra…'), ['at Christmas', 'on 14 July', 'at the end of July, between July and August holidaymakers'], 2, L('juillettistes come back, aoûtiens leave.', 'người nghỉ tháng bảy về, người nghỉ tháng tám đi.'), { optionsVi: ['vào Giáng sinh', 'ngày 14 tháng bảy', 'cuối tháng bảy, giữa người nghỉ tháng bảy và tháng tám'] }),
        mcq('w37d06-c10', 'grammar', 'culture', L('10. The most nuanced sentence:', '10. Câu có nhiều sắc thái nhất:'), ['Les Français sont froids.', 'Tous les Français font quatre bises.', 'En général, les Français font deux bises, mais ça dépend de la région.'], 2, L('en général… mais… — the French art of the nuance.', 'en général… mais… — nghệ thuật sắc thái của người Pháp.')),
      ],
    },
  ],
};

day.provenance.created = '2026-12-01';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-12-01', by: 'Claude (AI acting as French teacher) + automated QA', notes: "Review and 10-item check: the homecoming phở on video — the « one more secret » (planted week 30) paid off: Linh's grandmother greets the friends in French, learned with Nam's app while cooking, and Bastien's grandmother answers « Chúc ngon miệng ». Linh's « Lettre de Hanoï n° 2 ». Review: invented distractor (en commencant) replaced; briller, directement, étonner removed; « ta chère amie » (self-description) rewritten; answers rebalanced from 64%." };

module.exports = day;
