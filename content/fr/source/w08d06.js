// Week 8 · Day 6 — Four-week checkpoint (weeks 5–8). AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const day = {
  ...meta(8, 6, 'a1', L('Four-week checkpoint: weeks 5–8', 'Kiểm tra định kỳ bốn tuần: tuần 5–8')),
  prerequisites: ['fr-a1-w08-d05'],
  outcomes: [
    { id: 'o-cp2-grammar', ...L('Use possessives, adjective agreement, negation, questions and partitive articles correctly.', 'Dùng đúng tính từ sở hữu, sự hòa hợp tính từ, phủ định, câu hỏi và mạo từ bộ phận.') },
    { id: 'o-cp2-numbers', ...L('Understand numbers up to 1000, times, dates and prices.', 'Hiểu các số đến 1000, giờ, ngày tháng và giá tiền.') },
    { id: 'o-cp2-listen-read', ...L('Understand conversations and texts about family, schedules and food.', 'Hiểu hội thoại và bài đọc về gia đình, lịch trình và ăn uống.') },
    { id: 'o-cp2-produce', ...L('Write an invitation and speak about people and meals.', 'Viết một lời mời và nói về con người và bữa ăn.') },
  ],
  vocabulary: [],
  activities: [
    {
      id: 'w08d06-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 10, 60: 13 }, outcomes: ['o-cp2-grammar'],
      title: L('Review: four weeks of grammar', 'Ôn tập: ngữ pháp bốn tuần'),
      grammarTopic: { id: 'g-w08-checkpoint', level: 'a1', title: L('Weeks 5–8 grammar review', 'Ôn tập ngữ pháp tuần 5–8') },
      steps: [
        info('w08d06-g-sum', L('Weeks 5 to 8 at a glance', 'Tuần 5 đến tuần 8 tóm tắt'), [
          { t: 'objective', text: L('Today you check what you can do after weeks 5 to 8, in all four skills.', 'Hôm nay bạn kiểm tra những gì mình làm được sau tuần 5 đến tuần 8, ở cả bốn kỹ năng.') },
          { t: 'table', head: [L('Week', 'Tuần'), L('Key point', 'Điểm chính'), L('Example', 'Ví dụ')], rows: [
            [L('5', '5'), L('possessives agree with the noun; adjectives agree with the person', 'tính từ sở hữu hòa hợp với danh từ; tính từ hòa hợp với người'), 'Léa et son père. Ma sœur est sportive.'],
            [L('6', '6'), L('numbers to 1000; time; dates; le lundi = every Monday', 'số đến 1000; giờ; ngày tháng; le lundi = mọi thứ Hai'), 'Le 1er mai, à neuf heures moins le quart.'],
            [L('7', '7'), L('ne… pas, pas de; est-ce que; si; question words', 'ne… pas, pas de; est-ce que; si; từ để hỏi'), 'Tu n’as pas de vélo ? — Si !'],
            [L('8', '8'), L('du / de la / de l’ / des; de after a quantity or a negative', 'du / de la / de l’ / des; de sau lượng từ hoặc phủ định'), 'Je bois du thé, un peu de lait, pas de sucre.']] },
        ]),
        mcq('w08d06-g-e1', 'grammar', 'possessives', L('Minh et … sœur', 'Minh et … sœur'), ['son', 'sa', 'ses'], 1, L('sœur is feminine: sa sœur.', 'sœur là giống cái: sa sœur.')),
        mcq('w08d06-g-e2', 'grammar', 'adjectives', L('Mes cousines sont …', 'Mes cousines sont …'), ['sportifs', 'sportive', 'sportives'], 2, L('Feminine plural: sportives.', 'Giống cái số nhiều: sportives.')),
        text('w08d06-g-e3', 'grammar', 'time', L('8 h 45 (everyday speech): Il est neuf heures ___.', '8 h 45 (giao tiếp hằng ngày): Il est neuf heures ___.'), ['moins le quart'], L('Count down: neuf heures moins le quart.', 'Đếm lùi: neuf heures moins le quart.'), { frame: 'Il est neuf heures ___.' }),
        mcq('w08d06-g-e4', 'grammar', 'negation', L('Il y a du lait ? — Non, il n’y a pas … lait.', 'Il y a du lait ? — Non, il n’y a pas … lait.'), ['du', 'de', 'le'], 1, L('After a negative: de.', 'Sau phủ định: de.')),
        text('w08d06-g-e5', 'grammar', 'questions', L('Make a question: Elle aime le thé. → ___ elle aime le thé ?', 'Đặt câu hỏi: Elle aime le thé. → ___ elle aime le thé ?'), ['Est-ce qu’'], L('Est-ce qu’ before elle.', 'Est-ce qu’ trước elle.'), { frame: '___ elle aime le thé ?' }),
        mcq('w08d06-g-e6', 'grammar', 'partitive', L('Je mange … salade et … pain.', 'Je mange … salade et … pain.'), ['de la / du', 'du / de la', 'la / le'], 0, L('salade (f): de la; pain (m): du.', 'salade (c): de la; pain (đ): du.')),
        text('w08d06-g-e7', 'grammar', 'quantities', L('Complete: un kilo ___ carottes', 'Hoàn thành: un kilo ___ carottes'), ['de'], L('After a quantity: de.', 'Sau lượng từ: de.'), { frame: 'un kilo ___ carottes' }),
        order('w08d06-g-e8', 'grammar', 'restaurant', L('Put the words in order: “We’ll have the dish of the day.”', 'Sắp xếp các từ: “Chúng tôi chọn món của ngày.”'),
          ['Nous', 'prenons', 'le', 'plat', 'du', 'jour'], L('Nous prenons le plat du jour.', 'Nous prenons le plat du jour.'), ['jour', 'prenons', 'plat', 'Nous', 'du', 'le']),
      ],
    },
    {
      id: 'w08d06-listen', type: 'listening', skill: 'listening', minutes: { 45: 9, 60: 12 }, outcomes: ['o-cp2-listen-read', 'o-cp2-numbers'],
      title: L('Listening check', 'Kiểm tra nghe'),
      steps: [
        { id: 'w08d06-l-d1', kind: 'dialogue', heading: L('Parents visiting', 'Bố mẹ đến thăm'), context: L('Karim tells Hugo about his parents’ visit from Marseille.', 'Karim kể với Hugo về chuyến thăm của bố mẹ anh từ Marseille.'), lines: [
          { sp: 'Karim', fr: 'Mes parents arrivent samedi, à onze heures et quart, à la gare.', en: 'My parents arrive on Saturday, at a quarter past eleven, at the station.', vi: 'Bố mẹ tớ đến vào thứ Bảy, lúc mười một giờ mười lăm, ở nhà ga.' },
          { sp: 'Hugo', fr: 'Super ! Vous mangez au restaurant ?', en: 'Great! Are you eating at a restaurant?', vi: 'Tuyệt! Mọi người ăn ở nhà hàng à?' },
          { sp: 'Karim', fr: 'Non, ils ont un restaurant, ils n’aiment pas manger au restaurant ! Je cuisine du poisson avec des légumes.', en: 'No, they have a restaurant, they don’t like eating at restaurants! I’m cooking fish with vegetables.', vi: 'Không, họ có nhà hàng mà, họ không thích ăn nhà hàng! Tớ nấu cá với rau.' },
          { sp: 'Hugo', fr: 'Et comme dessert ?', en: 'And for dessert?', vi: 'Thế tráng miệng?' },
          { sp: 'Karim', fr: 'Une tarte. Mais pas de chocolat : mon père déteste ça !', en: 'A tart. But no chocolate: my father hates it!', vi: 'Một cái bánh tart. Nhưng không có sô-cô-la: bố tớ ghét món đó lắm!' }],
          glossary: [['la gare', L('the (railway) station', 'nhà ga')], ['une tarte', L('a tart, a pie', 'bánh tart')]] },
        mcq('w08d06-l-q1', 'listening', 'time', L('When do Karim’s parents arrive?', 'Bố mẹ Karim đến lúc nào?'), ['Saturday at 11:15', 'Saturday at 10:45', 'Sunday at 11:15'], 0, L('samedi, à onze heures et quart.', 'samedi, à onze heures et quart.'), { optionsVi: ['Thứ Bảy lúc 11 giờ 15', 'Thứ Bảy lúc 10 giờ 45', 'Chủ nhật lúc 11 giờ 15'] }),
        mcq('w08d06-l-q2', 'listening', 'food', L('Why don’t they go to a restaurant?', 'Tại sao họ không đi nhà hàng?'), ['It’s too expensive', 'His parents run a restaurant and don’t like eating out', 'Karim works'], 1,
          L('ils ont un restaurant, ils n’aiment pas manger au restaurant !', 'ils ont un restaurant, ils n’aiment pas manger au restaurant !'), { optionsVi: ['Đắt quá', 'Bố mẹ anh ấy có nhà hàng và không thích ăn ngoài', 'Karim đi làm'] }),
        mcq('w08d06-l-q3', 'listening', 'negation', L('What won’t there be for dessert?', 'Món tráng miệng sẽ không có gì?'), ['Fruit', 'A tart', 'Chocolate'], 2, L('pas de chocolat : mon père déteste ça !', 'pas de chocolat : mon père déteste ça !'), { optionsVi: ['Trái cây', 'Bánh tart', 'Sô-cô-la'] }),
        mcq('w08d06-l-q4', 'listening', 'numbers', L('Listen. How much is it?', 'Nghe. Giá bao nhiêu?'), ['17,90 €', '16,50 €', '60,50 €'], 1, L('seize euros cinquante = 16,50 €.', 'seize euros cinquante = 16,50 €.'), { audio: 'Le menu coûte seize euros cinquante.' }),
        dictation('w08d06-l-dict1', 'Mes parents arrivent samedi.', L('mes parents → arrivent (-ent); samedi without a capital.', 'mes parents → arrivent (-ent); samedi không viết hoa.')),
      ],
    },
    {
      id: 'w08d06-read', type: 'reading', skill: 'reading', minutes: { 45: 8, 60: 10 }, outcomes: ['o-cp2-listen-read', 'o-cp2-numbers'],
      title: L('Reading check', 'Kiểm tra đọc'),
      steps: [
        { id: 'w08d06-r-text', kind: 'reading', heading: L('Chez Lucien — le menu du jour', 'Chez Lucien — le menu du jour'), words: 59, origin: 'original',
          paras: [
            'Menu à 16,50 € (entrée + plat + dessert) ou 13 € (entrée + plat ou plat + dessert).',
            'Entrées : soupe à l’oignon ou salade de tomates.',
            'Plats : poisson du jour avec du riz, ou {{gratin de légumes|a-gratin}} (végétarien).',
            'Desserts : tarte aux pommes ou crème brûlée.',
            'Ouvert du mardi au samedi, de 12 h à 14 h et de 19 h à 22 h 30. Fermé le dimanche et le lundi.'],
          annotations: {
            'a-gratin': { fr: 'un gratin de légumes', en: 'vegetables baked with cheese', vi: 'rau đút lò phủ phô mai', note: null } } },
        mcq('w08d06-r-q1', 'reading', 'numbers', L('How much is a starter, a main course and a dessert?', 'Một món khai vị, một món chính và một món tráng miệng giá bao nhiêu?'), ['13 €', '16,50 €', '22,30 €'], 1, L('Menu à 16,50 € (entrée + plat + dessert).', 'Menu à 16,50 € (entrée + plat + dessert).')),
        mcq('w08d06-r-q2', 'reading', 'food', L('Paul is vegetarian. Which main course can he have?', 'Paul ăn chay. Anh ấy có thể chọn món chính nào?'), ['The vegetable gratin', 'The fish of the day', 'There is none'], 0, L('gratin de légumes (végétarien).', 'gratin de légumes (végétarien).'), { optionsVi: ['Rau đút lò phủ phô mai', 'Cá của ngày', 'Không có món nào'] }),
        mcq('w08d06-r-q3', 'reading', 'days', L('Can you eat there on Monday evening?', 'Bạn có thể ăn ở đó vào tối thứ Hai không?'), ['No, it is closed on Mondays', 'Yes, from 7 p.m.', 'Only at lunchtime'], 0, L('Fermé le dimanche et le lundi.', 'Fermé le dimanche et le lundi.'), { optionsVi: ['Không, thứ Hai đóng cửa', 'Có, từ 19 giờ', 'Chỉ buổi trưa'] }),
        mcq('w08d06-r-q4', 'reading', 'time', L('What time does the restaurant close in the evening?', 'Buổi tối nhà hàng đóng cửa lúc mấy giờ?'), ['10:30 p.m.', '2 p.m.', '7 p.m.'], 0, L('de 19 h à 22 h 30.', 'de 19 h à 22 h 30.'), { optionsVi: ['22 giờ 30', '14 giờ', '19 giờ'] }),
      ],
    },
    {
      id: 'w08d06-produce', type: 'production', skill: 'writing', minutes: { 45: 10, 60: 14 }, outcomes: ['o-cp2-produce'],
      title: L('Writing and speaking check', 'Kiểm tra viết và nói'),
      steps: [
        { id: 'w08d06-w1', kind: 'write', skill: 'writing',
          prompt: L('Invite a friend to dinner at your place (50–60 words): the day and time, what you are cooking, one thing you don’t cook or eat, and a question for your friend.', 'Mời một người bạn đến nhà ăn tối (50–60 từ): ngày và giờ, bạn nấu món gì, một thứ bạn không nấu hoặc không ăn, và một câu hỏi cho bạn của bạn.'),
          model: 'Salut Chloé ! Tu es libre samedi soir ? Dîner chez moi à huit heures, ça te dit ? Je cuisine une soupe vietnamienne avec du bœuf et des légumes. Il n’y a pas de dessert, mais j’achète des fruits au marché. Est-ce que tu manges de la viande ? Bisous !',
          hints: [
            { re: '(lundi|mardi|mercredi|jeudi|vendredi|samedi|dimanche)', label: L('A day.', 'Đã có ngày.'), miss: L('Say the day: samedi soir…', 'Nói ngày: samedi soir…') },
            { re: "(?<![a-zà-ÿœ])(du |de la |de l['’] ?|des )[a-zà-ÿœ]", label: L('Food with a partitive.', 'Đã có món ăn với mạo từ bộ phận.'), miss: L('Say what you cook: du poisson, de la soupe…', 'Nói bạn nấu gì: du poisson, de la soupe…') },
            { re: "\\b(ne|n['’])\\s?(y a|[a-zéèêâîôç]+)\\s+pas\\b", label: L('A negative sentence.', 'Đã có câu phủ định.'), miss: L('Add a negative: il n’y a pas de… / je ne mange pas de…', 'Thêm một câu phủ định: il n’y a pas de… / je ne mange pas de…') },
            { re: '\\?', label: L('A question.', 'Đã có câu hỏi.'), miss: L('Ask your friend a question.', 'Hỏi bạn của bạn một câu.') }],
          checklist: [L('Partitives: du / de la / de l’ / des; de after a negative or a quantity.', 'Mạo từ bộ phận: du / de la / de l’ / des; de sau phủ định hoặc lượng từ.'),
            L('The time with à + heure(s).', 'Giờ với à + heure(s).'), L('A friendly greeting and ending.', 'Lời chào và lời kết thân mật.')] },
        { id: 'w08d06-s1', kind: 'speak', skill: 'speaking',
          prompt: L('Describe someone in your family: who, age, appearance, personality.', 'Miêu tả một người trong gia đình bạn: là ai, tuổi, ngoại hình, tính cách.'),
          question: 'Et dans ta famille ? Ta sœur, ton frère… Il ou elle est comment ?', reference: 'Ma sœur s’appelle Mai. Elle a dix-huit ans. Elle est petite, elle a les cheveux longs et noirs. Elle est drôle et très sérieuse.' },
        { id: 'w08d06-s2', kind: 'speak', skill: 'speaking', optional45: true,
          prompt: L('At Chez Lucien, order the 16,50 € menu course by course.', 'Ở Chez Lucien, gọi thực đơn 16,50 € từng món một.'),
          question: 'Bonsoir ! Vous avez choisi ?', reference: 'Oui. Le menu à seize euros cinquante : en entrée, la salade de tomates, en plat, le poisson, et comme dessert, la crème brûlée.' },
      ],
    },
    {
      id: 'w08d06-check', type: 'consolidation', skill: 'review', minutes: { 45: 8, 60: 11 }, outcomes: ['o-cp2-grammar', 'o-cp2-numbers'],
      title: L('Four-week checkpoint', 'Kiểm tra định kỳ bốn tuần'),
      steps: [
        info('w08d06-c-intro', L('Your checkpoint for weeks 5–8', 'Bài kiểm tra định kỳ tuần 5–8'), [
          { t: 'p', text: L('Twelve questions: three per week, including listening questions. Aim for at least nine correct. This is a self-check for practice, not an official or scored test; if you miss several questions on one week, go back to that week’s lessons.', 'Mười hai câu hỏi: mỗi tuần ba câu, có cả câu nghe. Hãy cố gắng đúng ít nhất chín câu. Đây là bài tự kiểm tra để luyện tập, không phải bài thi chính thức hay có chấm điểm; nếu bạn sai nhiều câu của cùng một tuần, hãy học lại các bài của tuần đó.') },
        ]),
        mcq('w08d06-c1', 'grammar', 'possessives', L('Week 5: Léa et … frères', 'Tuần 5: Léa et … frères'), ['ses', 'son', 'sa'], 0, L('Plural: ses frères.', 'Số nhiều: ses frères.')),
        text('w08d06-c2', 'grammar', 'adjectives', L('Week 5: complete with sérieux: Ma mère est ___.', 'Tuần 5: hoàn thành với sérieux: Ma mère est ___.'), ['sérieuse'], L('-eux → -euse.', '-eux → -euse.'), { frame: 'Ma mère est ___.' }),
        mcq('w08d06-c3', 'grammar', 'appearance', L('Week 5: Il … les yeux bleus.', 'Tuần 5: Il … les yeux bleus.'), ['est', 'a'], 1, L('Eyes: avoir.', 'Mắt: avoir.')),
        text('w08d06-c4', 'vocabulary', 'numbers', L('Week 6: write 80 in letters.', 'Tuần 6: viết số 80 bằng chữ.'), ['quatre-vingts'], L('quatre-vingts.', 'quatre-vingts.')),
        mcq('w08d06-c5', 'listening', 'time', L('Week 6: listen. What time is it?', 'Tuần 6: nghe. Mấy giờ rồi?'), ['7 h 15', '6 h 45', '7 h 45'], 1, L('sept heures moins le quart = 6 h 45.', 'sept heures moins le quart = 6 h 45.'), { audio: 'Il est sept heures moins le quart.' }),
        mcq('w08d06-c6', 'grammar', 'dates', L('Week 6: “the 1st of May”', 'Tuần 6: “ngày 1 tháng Năm”'), ['le un mai', 'le mai premier', 'le premier mai'], 2, L('le premier mai.', 'le premier mai.')),
        mcq('w08d06-c7', 'grammar', 'negation', L('Week 7: J’ai une voiture. → Je n’ai pas … voiture.', 'Tuần 7: J’ai une voiture. → Je n’ai pas … voiture.'), ['une', 'la', 'de'], 2, L('une → de after a negative.', 'une → de sau phủ định.')),
        mcq('w08d06-c8', 'grammar', 'questions', L('Week 7: “Tu n’es pas libre ?” You are free. You answer:', 'Tuần 7: “Tu n’es pas libre ?” Bạn rảnh. Bạn trả lời:'), ['Si, je suis libre.', 'Oui, je suis libre.', 'Non, je suis libre.'], 0, L('si contradicts a negative question.', 'si phản bác câu hỏi phủ định.')),
        mcq('w08d06-c9', 'grammar', 'question-words', L('Week 7: … est-ce que tu étudies le français ? — Parce que j’habite à Lyon.', 'Tuần 7: … est-ce que tu étudies le français ? — Parce que j’habite à Lyon.'), ['Pourquoi', 'Où', 'Quand'], 0, L('parce que → pourquoi.', 'parce que → pourquoi.')),
        mcq('w08d06-c10', 'grammar', 'partitive', L('Week 8: Je bois … eau.', 'Tuần 8: Je bois … eau.'), ['du', 'de la', 'de l’'], 2, L('Before a vowel: de l’eau.', 'Trước nguyên âm: de l’eau.')),
        mcq('w08d06-c11', 'listening', 'partitive', L('Week 8: listen. Does the person eat meat?', 'Tuần 8: nghe. Người đó có ăn thịt không?'), ['yes', 'no'], 1, L('pas de viande: no.', 'pas de viande: không.'), { audio: 'Merci, mais je ne mange pas de viande.', optionsVi: ['có', 'không'] }),
        text('w08d06-c12', 'grammar', 'restaurant', L('Week 8: complete with prendre: Ils ___ un café.', 'Tuần 8: hoàn thành với prendre: Ils ___ un café.'), ['prennent'], L('ils prennent — two n’s.', 'ils prennent — hai chữ n.'), { frame: 'Ils ___ un café.' }),
      ],
    },
  ],
};

day.provenance.created = '2026-11-30';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-11-30', by: 'Claude (AI acting as French teacher) + automated QA', notes: "Two later structures removed (je t’invite in the writing model; an imperative with a pronoun in a speaking question). The negation hint did not accept “il n’y a pas de…” (two words between n’ and pas); fixed here and in W7 D1 and D6. Answers rebalanced (62% → 38%); word count corrected." };

require('./_culture')(day);
module.exports = day;
