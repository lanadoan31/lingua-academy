// Week 12 · Day 6 — A1 milestone: four-skill review and self-check of weeks 1–12. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const day = {
  ...meta(12, 6, 'a1', L('A1 milestone: what you can do after twelve weeks', 'Mốc A1: những gì bạn làm được sau mười hai tuần')),
  prerequisites: ['fr-a1-w12-d05'],
  outcomes: [
    { id: 'o-a1-grammar', ...L('Use the core grammar of A1 accurately: present tense, near future, imperative, negation, questions, articles and agreement.', 'Dùng chính xác ngữ pháp cốt lõi của A1: thì hiện tại, tương lai gần, mệnh lệnh, phủ định, câu hỏi, mạo từ và sự hòa hợp.') },
    { id: 'o-a1-listen-read', ...L('Understand short everyday messages, conversations and texts.', 'Hiểu tin nhắn, hội thoại và văn bản ngắn hằng ngày.') },
    { id: 'o-a1-produce', ...L('Write a short message and speak about yourself and everyday situations.', 'Viết tin nhắn ngắn và nói về bản thân cũng như các tình huống hằng ngày.') },
  ],
  vocabulary: [],
  activities: [
    {
      id: 'w12d06-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 8, 60: 10 }, outcomes: ['o-a1-grammar'],
      title: L('Review: A1 grammar at a glance', 'Ôn tập: ngữ pháp A1 tóm tắt'),
      grammarTopic: { id: 'g-a1-milestone', level: 'a1', title: L('A1 grammar review (weeks 1–12)', 'Ôn tập ngữ pháp A1 (tuần 1–12)') },
      steps: [
        info('w12d06-g-sum', L('A1 at a glance', 'A1 tóm tắt'), [
          { t: 'objective', text: L('Today is your A1 milestone. You check what you can do in all four skills after twelve weeks, and see which weeks to review before A2.', 'Hôm nay là mốc A1 của bạn. Bạn kiểm tra những gì mình làm được ở cả bốn kỹ năng sau mười hai tuần, và xem cần ôn lại tuần nào trước khi học A2.') },
          { t: 'table', head: [L('Area', 'Lĩnh vực'), L('Key points', 'Điểm chính'), L('Weeks', 'Tuần')], rows: [
            [L('Verbs in the present', 'Động từ ở hiện tại'), L('-er verbs; être, avoir, aller, faire, venir, prendre, boire, vouloir, pouvoir; depuis + present', 'động từ -er; être, avoir, aller, faire, venir, prendre, boire, vouloir, pouvoir; depuis + hiện tại'), L('1–2, 4, 8–12', '1–2, 4, 8–12')],
            [L('Future and instructions', 'Tương lai và mệnh lệnh'), L('aller + infinitive; the imperative (Regarde ! Prenez !)', 'aller + nguyên mẫu; câu mệnh lệnh (Regarde ! Prenez !)'), L('11', '11')],
            [L('Negation and questions', 'Phủ định và câu hỏi'), L('ne… pas, pas de; est-ce que, si; où, quand, comment, pourquoi, combien, quel', 'ne… pas, pas de; est-ce que, si; où, quand, comment, pourquoi, combien, quel'), L('2, 7', '2, 7')],
            [L('Articles', 'Mạo từ'), L('le / la / les; un / une / des; du / de la / de l’; de after a negative or a quantity', 'le / la / les; un / une / des; du / de la / de l’; de sau phủ định hoặc lượng từ'), L('3, 8', '3, 8')],
            [L('Agreement', 'Sự hòa hợp'), L('adjectives, possessives (mon, ma, mes…), demonstratives (ce, cet, cette, ces); beau / bel / belle', 'tính từ, tính từ sở hữu (mon, ma, mes…), tính từ chỉ định (ce, cet, cette, ces); beau / bel / belle'), L('5, 10, 12', '5, 10, 12')],
            [L('Places', 'Nơi chốn'), L('à + town; en / au / aux + country; au, à la, aux; prepositions of place; chez', 'à + thành phố; en / au / aux + quốc gia; au, à la, aux; giới từ chỉ nơi chốn; chez'), L('2, 9, 11', '2, 9, 11')],
            [L('Numbers and time', 'Số và thời gian'), L('numbers to 1000; the time; dates; prices', 'số đến 1000; giờ; ngày tháng; giá tiền'), L('2, 6, 8', '2, 6, 8')]] },
        ]),
        mcq('w12d06-g-e1', 'grammar', 'present-tense', L('Mes parents … à Lyon ce week-end.', 'Mes parents … à Lyon ce week-end.'), ['viennent', 'venez', 'vient'], 0, L('ils viennent.', 'ils viennent.')),
        text('w12d06-g-e2', 'grammar', 'futur-proche', L('Make it negative: Nous allons voyager.', 'Chuyển sang phủ định: Nous allons voyager.'), ['Nous n’allons pas voyager.'], L('ne… pas around allons: Nous n’allons pas voyager.', 'ne… pas bao quanh allons: Nous n’allons pas voyager.')),
        mcq('w12d06-g-e3', 'grammar', 'nationalities', L('Sofia est …', 'Sofia est …'), ['espagnol', 'espagnoles', 'espagnole'], 2, L('Sofia is a woman: espagnole.', 'Sofia là nữ: espagnole.')),
        text('w12d06-g-e4', 'grammar', 'depuis', L('Translate: “I have lived in Lyon since October.”', 'Dịch: “Tôi sống ở Lyon từ tháng mười.”'), ['J’habite à Lyon depuis octobre.', 'Depuis octobre, j’habite à Lyon.'], L('Present + depuis: J’habite à Lyon depuis octobre.', 'Hiện tại + depuis: J’habite à Lyon depuis octobre.')),
        mcq('w12d06-g-e5', 'grammar', 'partitive', L('Le matin, elle … du thé.', 'Le matin, elle … du thé.'), ['bois', 'boit', 'boivent'], 1, L('boire: elle boit.', 'boire: elle boit.')),
        order('w12d06-g-e6', 'grammar', 'questions', L('Put the words in order: “Can you close the window?” (vous)', 'Sắp xếp các từ: “Anh/chị có thể đóng cửa sổ không?” (vous)'),
          ['Est-ce', 'que', 'vous', 'pouvez', 'fermer', 'la', 'fenêtre'], L('Est-ce que vous pouvez fermer la fenêtre ?', 'Est-ce que vous pouvez fermer la fenêtre ?'), ['fenêtre', 'pouvez', 'Est-ce', 'la', 'vous', 'fermer', 'que']),
      ],
    },
    {
      id: 'w12d06-listen', type: 'listening', skill: 'listening', minutes: { 45: 8, 60: 11 }, outcomes: ['o-a1-listen-read'],
      title: L('Listening check', 'Kiểm tra nghe'),
      steps: [
        { id: 'w12d06-l-d1', kind: 'dialogue', heading: L('Une invitation au téléphone', 'Une invitation au téléphone'), context: L('Thursday evening. Mei phones Linh about the kings’ cake party at the flat-share.', 'Tối thứ năm. Mei gọi điện cho Linh về buổi ăn bánh vua ở căn hộ chung.'), lines: [
          { sp: 'Mei', fr: 'Allô, Linh ? C’est Mei. Tu es libre samedi ? On fait la galette des rois à l’appartement, à 16 h.', en: 'Hello, Linh? It’s Mei. Are you free on Saturday? We’re having the kings’ cake at the flat, at 4 p.m.', vi: 'Alô, Linh à? Mei đây. Thứ bảy cậu rảnh không? Bọn mình ăn bánh vua ở căn hộ, lúc 16 giờ.' },
          { sp: 'Linh', fr: 'Oui, je suis libre ! Le matin, je vais au marché avec Léa, mais à 16 h, c’est parfait. J’apporte quelque chose ?', en: 'Yes, I’m free! In the morning I’m going to the market with Léa, but 4 p.m. is perfect. Shall I bring something?', vi: 'Có, mình rảnh! Buổi sáng mình đi chợ với Léa, nhưng 16 giờ thì hoàn hảo. Mình mang gì đến không?' },
          { sp: 'Mei', fr: 'Oui, du jus de fruits, s’il te plaît. Kenji achète les galettes, et Paul fait un jus de pommes.', en: 'Yes, some fruit juice, please. Kenji is buying the cakes, and Paul is making apple juice.', vi: 'Có, cậu mang nước ép trái cây nhé. Kenji mua bánh, còn Paul làm nước ép táo.' },
          { sp: 'Linh', fr: 'D’accord. C’est au deuxième étage, c’est ça ?', en: 'OK. It’s on the second floor, isn’t it?', vi: 'Được. Ở tầng hai, đúng không?' },
          { sp: 'Mei', fr: 'Oui, au 8 rue des Tisserands. Le code de la porte, c’est quatre, sept, deux, un. Minh vient aussi !', en: 'Yes, at 8 rue des Tisserands. The door code is 4, 7, 2, 1. Minh is coming too!', vi: 'Ừ, số 8 phố Tisserands. Mã cửa là bốn, bảy, hai, một. Minh cũng đến đấy!' },
          { sp: 'Linh', fr: 'Super ! À samedi !', en: 'Great! See you on Saturday!', vi: 'Tuyệt! Hẹn thứ bảy nhé!' }],
          glossary: [['c’est parfait', L('it’s perfect', 'hoàn hảo')], ['le code de la porte', L('the door code', 'mã cửa')], ['au deuxième étage', L('on the second floor (UK: second floor; US: third floor; northern Vietnam: tầng ba; southern Vietnam: lầu hai)', 'ở tầng hai kiểu Pháp (tức tầng ba theo cách đếm ở miền Bắc Việt Nam, lầu hai theo cách gọi ở miền Nam)')]] },
        mcq('w12d06-l-q1', 'listening', 'time', L('What time is the party?', 'Buổi tiệc lúc mấy giờ?'), ['10 a.m.', '6 p.m.', '4 p.m.'], 2, L('à 16 h.', 'à 16 h.'), { optionsVi: ['10 giờ sáng', '18 giờ', '16 giờ'] }),
        mcq('w12d06-l-q2', 'listening', 'food', L('What does Linh bring?', 'Linh mang gì đến?'), ['Fruit juice', 'Apple juice', 'A cake'], 0, L('du jus de fruits (Paul makes the apple juice).', 'du jus de fruits (Paul làm nước ép táo).'), { optionsVi: ['Nước ép trái cây', 'Nước ép táo', 'Một chiếc bánh'] }),
        mcq('w12d06-l-q3', 'listening', 'numbers', L('What is the door code?', 'Mã cửa là gì?'), ['4712', '4721', '7421'], 1, L('quatre, sept, deux, un.', 'quatre, sept, deux, un.')),
        mcq('w12d06-l-q4', 'listening', 'activities', L('What is Linh doing on Saturday morning?', 'Sáng thứ bảy Linh làm gì?'), ['Working at the office', 'Going to the market with Léa', 'Buying the cakes'], 1, L('Le matin, je vais au marché avec Léa.', 'Le matin, je vais au marché avec Léa.'), { optionsVi: ['Làm việc ở văn phòng', 'Đi chợ với Léa', 'Mua bánh'] }),
        dictation('w12d06-l-dict1', 'Kenji achète les galettes à la boulangerie.', L('achète with è; les galettes: two t’s and -s; à la boulangerie.', 'achète có è; les galettes: hai chữ t và -s; à la boulangerie.')),
      ],
    },
    {
      id: 'w12d06-read', type: 'reading', skill: 'reading', minutes: { 45: 7, 60: 9 }, outcomes: ['o-a1-listen-read'],
      title: L('Reading check', 'Kiểm tra đọc'),
      steps: [
        { id: 'w12d06-r-text', kind: 'reading', heading: L('Objet : après le test', 'Objet : après le test'), words: 88, origin: 'original',
          paras: [
            'Bonsoir à tous,',
            'Merci pour le test de mercredi : bravo, le niveau est bon ! {{Je vous rends les copies|a-rends}} lundi 11 janvier.',
            'À partir de lundi, nous commençons le niveau A2 : nous allons étudier le passé (« j’ai mangé », « je suis allé »). Le cours est toujours le lundi et le mercredi à 18 h 30, mais attention : en février, nous changeons de salle. Nouvelle salle : salle 15, deuxième étage.',
            'Et n’oubliez pas : le mardi 2 février, c’est {{la Chandeleur|a-chandeleur}}. Soirée crêpes à l’école à 19 h. Venez nombreux !',
            'Cordialement,',
            'Claire Dubois'],
          annotations: {
            'a-rends': { fr: 'je vous rends les copies', en: 'I’ll give you back your papers', vi: 'cô sẽ trả bài cho các em', note: L('À partir de lundi = from Monday on. nous commençons: ç keeps the [s] sound before o.', 'À partir de lundi = từ thứ hai trở đi. nous commençons: ç giữ âm [s] trước o.') },
            'a-chandeleur': { fr: 'la Chandeleur', en: 'Candlemas (2 February), when the French eat crêpes', vi: 'lễ Nến (2 tháng hai), ngày người Pháp ăn bánh crêpe', note: null } } },
        mcq('w12d06-r-q1', 'reading', 'dates', L('When will the students get their tests back?', 'Khi nào học viên nhận lại bài kiểm tra?'), ['Wednesday 6 January', 'Monday 11 January', 'Tuesday 2 February'], 1, L('Je vous rends les copies lundi 11 janvier.', 'Je vous rends les copies lundi 11 janvier.'), { optionsVi: ['Thứ tư 6 tháng một', 'Thứ hai 11 tháng một', 'Thứ ba 2 tháng hai'] }),
        mcq('w12d06-r-q2', 'reading', 'documents', L('What are they going to study at A2 level?', 'Ở trình độ A2 họ sẽ học gì?'), ['The past', 'The future', 'Numbers'], 0, L('nous allons étudier le passé.', 'nous allons étudier le passé.'), { optionsVi: ['Thì quá khứ', 'Thì tương lai', 'Số đếm'] }),
        mcq('w12d06-r-q3', 'reading', 'documents', L('What changes in February?', 'Điều gì thay đổi vào tháng hai?'), ['The days of the class', 'The time of the class', 'The classroom'], 2, L('en février, nous changeons de salle.', 'en février, nous changeons de salle.'), { optionsVi: ['Các ngày học', 'Giờ học', 'Phòng học'] }),
        mcq('w12d06-r-q4', 'reading', 'traditions', L('What happens on 2 February?', 'Ngày 2 tháng hai có gì?'), ['A test', 'A crêpe evening at the school', 'The kings’ cake'], 1, L('Soirée crêpes à l’école à 19 h.', 'Soirée crêpes à l’école à 19 h.'), { optionsVi: ['Một bài kiểm tra', 'Một buổi tối ăn bánh crêpe ở trường', 'Bánh vua'] }),
      ],
    },
    {
      id: 'w12d06-produce', type: 'production', skill: 'writing', minutes: { 45: 10, 60: 14 }, outcomes: ['o-a1-produce'],
      title: L('Writing and speaking check', 'Kiểm tra viết và nói'),
      steps: [
        { id: 'w12d06-w1', kind: 'write', skill: 'writing',
          prompt: L('Kenji invites you to the kings’ cake party on Saturday at 4 p.m. Reply (40–60 words): thank him and accept, say what you are going to bring, ask a question (address, time, people), and say how you are coming.', 'Kenji mời bạn dự buổi ăn bánh vua vào thứ bảy lúc 16 giờ. Trả lời (40–60 từ): cảm ơn và nhận lời, nói bạn sẽ mang gì, đặt một câu hỏi (địa chỉ, giờ, người tham dự), và nói bạn đến bằng phương tiện gì.'),
          model: 'Salut Kenji ! Merci pour l’invitation, je viens avec plaisir ! Je vais apporter des fruits et du jus d’orange. Est-ce que Sofia est là samedi ? J’arrive à 16 h en métro, je prends la ligne C. C’est au deuxième étage, c’est ça ? À samedi ! Bises, Minh',
          hints: [{ re: '(?<![a-zà-ÿœ])(merci)(?![a-zà-ÿœ])', label: L('A thank-you.', 'Đã có lời cảm ơn.'), miss: L('Thank him: Merci pour l’invitation !', 'Cảm ơn: Merci pour l’invitation !') },
            { re: '\\b(vais|vas|va|allons|allez|vont) [a-zéèêâîôç]+(er|ir|re)\\b', label: L('aller + infinitive.', 'Đã có aller + nguyên mẫu.'), miss: L('Say what you are going to bring: Je vais apporter…', 'Nói bạn sẽ mang gì: Je vais apporter…') },
            { re: '\\?', label: L('A question.', 'Đã có câu hỏi.'), miss: L('Ask a question.', 'Đặt một câu hỏi.') },
            { re: '(?<![a-zà-ÿœ])(en (métro|bus|tram|tramway|voiture|taxi)|à (pied|vélo))(?![a-zà-ÿœ])', label: L('How you are coming.', 'Đã có cách bạn đến.'), miss: L('Say how you are coming: en métro, à pied…', 'Nói cách bạn đến: en métro, à pied…') }],
          checklist: [L('Informal register (tu, Salut, Bises).', 'Ngữ vực thân mật (tu, Salut, Bises).'), L('du / de la / des with food and drink.', 'du / de la / des với đồ ăn và thức uống.'), L('40 to 60 words.', 'Từ 40 đến 60 từ.')] },
        { id: 'w12d06-s1', kind: 'speak', skill: 'speaking',
          prompt: L('Part 1. Introduce yourself: name, nationality, where you live and since when, what you do, what you like.', 'Phần 1. Giới thiệu bản thân: tên, quốc tịch, bạn sống ở đâu và từ khi nào, bạn làm gì, bạn thích gì.'),
          question: 'Bonjour ! Présentez-vous, s’il vous plaît.', reference: 'Bonjour ! Je m’appelle Minh, je suis vietnamien, de Hué. J’habite à Lyon depuis septembre. Je suis étudiant. J’aime la musique et le cinéma.' },
        { id: 'w12d06-s2', kind: 'speak', skill: 'speaking',
          prompt: L('Part 2. Ask the examiner two questions with the cue cards “famille ?” and “week-end ?”.', 'Phần 2. Đặt cho giám khảo hai câu hỏi với thẻ gợi ý “famille ?” và “week-end ?”.'),
          question: 'À vous de poser des questions : « famille ? », « week-end ? ».', reference: 'Vous avez des enfants ? Qu’est-ce que vous faites le week-end ?' },
        { id: 'w12d06-s3', kind: 'speak', skill: 'speaking', optional45: true,
          prompt: L('Part 3. In a clothes shop: you want a jumper in size M, in blue. Ask to try it on and ask the price.', 'Phần 3. Ở cửa hàng quần áo: bạn muốn một chiếc áo len cỡ M, màu xanh dương. Hỏi thử và hỏi giá.'),
          question: 'Bonjour ! Je peux vous aider ?', reference: 'Bonjour, je voudrais ce pull en bleu, en M, s’il vous plaît. Est-ce que je peux essayer ce pull ? Il coûte combien ?' },
      ],
    },
    {
      id: 'w12d06-check', type: 'consolidation', skill: 'review', minutes: { 45: 12, 60: 16 }, outcomes: ['o-a1-grammar', 'o-a1-listen-read'],
      title: L('A1 milestone self-check', 'Tự kiểm tra mốc A1'),
      steps: [
        info('w12d06-c-intro', L('Your A1 self-check: weeks 1–12', 'Bài tự kiểm tra A1: tuần 1–12'), [
          { t: 'p', text: L('Twenty-four questions: two per week, including listening questions. Aim for at least eighteen correct. This is a self-check for practice. It is not a scored test, an official A1 certificate or a DELF result. If you miss both questions for a week, review that week before you start A2.', 'Hai mươi bốn câu hỏi: mỗi tuần hai câu, có cả câu nghe. Hãy cố gắng đúng ít nhất mười tám câu. Đây là bài tự kiểm tra để luyện tập. Nó không phải bài thi có chấm điểm, chứng chỉ A1 chính thức hay kết quả DELF. Nếu bạn sai cả hai câu của một tuần, hãy ôn lại tuần đó trước khi bắt đầu A2.') },
        ]),
        mcq('w12d06-c1', 'grammar', 'introductions', L('Week 1: you meet a new neighbour, an adult you don’t know. You say:', 'Tuần 1: bạn gặp một người hàng xóm mới, một người lớn bạn chưa quen. Bạn nói:'), ['Salut ! Tu t’appelles comment ?', 'Bonjour madame. Je m’appelle Paul, et vous ?', 'Ça va ? Tu es d’où ?'], 1, L('vous with an adult stranger.', 'Dùng vous với người lớn chưa quen.')),
        text('w12d06-c2', 'grammar', 'pronouns', L('Week 1: complete with être: Nous ___ étudiants.', 'Tuần 1: hoàn thành với être: Nous ___ étudiants.'), ['sommes'], L('nous sommes.', 'nous sommes.'), { frame: 'Nous ___ étudiants.' }),
        text('w12d06-c3', 'grammar', 'age', L('Week 2: complete with avoir: Elle ___ vingt ans.', 'Tuần 2: hoàn thành với avoir: Elle ___ vingt ans.'), ['a'], L('Age with avoir: elle a.', 'Tuổi dùng avoir: elle a.'), { frame: 'Elle ___ vingt ans.' }),
        mcq('w12d06-c4', 'grammar', 'countries', L('Week 2: Ma famille habite … Vietnam.', 'Tuần 2: Ma famille habite … Vietnam.'), ['en', 'au', 'à'], 1, L('le Vietnam (m) → au Vietnam.', 'le Vietnam (đ) → au Vietnam.')),
        mcq('w12d06-c5', 'grammar', 'gender', L('Week 3: … ordinateur', 'Tuần 3: … ordinateur'), ['un', 'une'], 0, L('ordinateur is masculine.', 'ordinateur là giống đực.')),
        text('w12d06-c6', 'grammar', 'plural', L('Week 3: plural: un journal → des ___', 'Tuần 3: số nhiều: un journal → des ___'), ['journaux'], L('-al → -aux.', '-al → -aux.'), { frame: 'des ___' }),
        mcq('w12d06-c7', 'grammar', 'er-verbs', L('Week 4: Ils … français.', 'Tuần 4: Ils … français.'), ['parle', 'parlons', 'parlent'], 2, L('ils parlent (silent -ent).', 'ils parlent (-ent câm).')),
        mcq('w12d06-c8', 'listening', 'liaison', L('Week 4: listen. One person or several?', 'Tuần 4: nghe. Một người hay nhiều người?'), ['one person', 'several people'], 1, L('[ɛl.z‿ɛm]: the liaison [z] means elles aiment.', '[ɛl.z‿ɛm]: âm nối [z] cho biết đây là elles aiment.'), { audio: 'Elles aiment le cinéma.', optionsVi: ['một người', 'nhiều người'] }),
        mcq('w12d06-c9', 'grammar', 'possessives', L('Week 5: Sofia et … sœur Carmen', 'Tuần 5: Sofia et … sœur Carmen'), ['son', 'sa', 'ses'], 1, L('sœur is feminine: sa sœur.', 'sœur là giống cái: sa sœur.')),
        text('w12d06-c10', 'grammar', 'adjectives', L('Week 5: complete with heureux: Mes amies sont ___.', 'Tuần 5: hoàn thành với heureux: Mes amies sont ___.'), ['heureuses'], L('Feminine plural: heureuses.', 'Giống cái số nhiều: heureuses.'), { frame: 'Mes amies sont ___.' }),
        mcq('w12d06-c11', 'listening', 'time', L('Week 6: listen. What time is it?', 'Tuần 6: nghe. Mấy giờ rồi?'), ['8 h 30', '8 h 15', '9 h 30'], 0, L('huit heures et demie = 8 h 30.', 'huit heures et demie = 8 h 30.'), { audio: 'Il est huit heures et demie.' }),
        text('w12d06-c12', 'vocabulary', 'numbers', L('Week 6: write 71 in letters.', 'Tuần 6: viết số 71 bằng chữ.'), ['soixante et onze', 'soixante-et-onze'], L('soixante et onze (60 + 11).', 'soixante et onze (60 + 11).')),
        mcq('w12d06-c13', 'grammar', 'questions', L('Week 7: Tu ne viens pas ? — …, je viens !', 'Tuần 7: Tu ne viens pas ? — …, je viens !'), ['Oui', 'Non', 'Si'], 2, L('si contradicts a negative question.', 'si phản bác câu hỏi phủ định.')),
        mcq('w12d06-c14', 'grammar', 'question-words', L('Week 7: … est-ce que tu habites ? — À Lyon.', 'Tuần 7: … est-ce que tu habites ? — À Lyon.'), ['Où', 'Quand', 'Comment'], 0, L('À Lyon answers où.', 'À Lyon trả lời cho où.')),
        mcq('w12d06-c15', 'grammar', 'partitive', L('Week 8: Je ne mange pas … viande.', 'Tuần 8: Je ne mange pas … viande.'), ['de la', 'de', 'la'], 1, L('After a negative: de.', 'Sau phủ định: de.')),
        text('w12d06-c16', 'grammar', 'quantities', L('Week 8: complete: un kilo ___ pommes', 'Tuần 8: hoàn thành: un kilo ___ pommes'), ['de'], L('After a quantity: de.', 'Sau lượng từ: de.'), { frame: 'un kilo ___ pommes' }),
        mcq('w12d06-c17', 'grammar', 'aller', L('Week 9: Ce soir, je vais … cinéma.', 'Tuần 9: Ce soir, je vais … cinéma.'), ['au', 'à la', 'aux'], 0, L('à + le = au.', 'à + le = au.')),
        mcq('w12d06-c18', 'grammar', 'prepositions', L('Week 9: The chemist’s is between the bank and the post office. La pharmacie est … la banque et la poste.', 'Tuần 9: Hiệu thuốc nằm giữa ngân hàng và bưu điện. La pharmacie est … la banque et la poste.'), ['loin de', 'tout droit', 'entre'], 2, L('entre = between.', 'entre = giữa.')),
        mcq('w12d06-c19', 'grammar', 'demonstratives', L('Week 10: J’aime bien … pantalon.', 'Tuần 10: J’aime bien … pantalon.'), ['cette', 'ce', 'ces'], 1, L('pantalon is masculine singular: ce pantalon.', 'pantalon là giống đực số ít: ce pantalon.')),
        text('w12d06-c20', 'grammar', 'vouloir-pouvoir', L('Week 10: complete with vouloir: Vous ___ un café ?', 'Tuần 10: hoàn thành với vouloir: Vous ___ un café ?'), ['voulez'], L('vous voulez.', 'vous voulez.'), { frame: 'Vous ___ un café ?' }),
        text('w12d06-c21', 'grammar', 'futur-proche', L('Week 11: “It’s going to rain tomorrow.” Demain, il ___ pleuvoir.', 'Tuần 11: “Ngày mai trời sẽ mưa.” Demain, il ___ pleuvoir.'), ['va'], L('il va + infinitive.', 'il va + nguyên mẫu.'), { frame: 'Demain, il ___ pleuvoir.' }),
        mcq('w12d06-c22', 'grammar', 'imperative', L('Week 11: (to a friend) … chez moi samedi !', 'Tuần 11: (nói với bạn) … chez moi samedi !'), ['Venez', 'Viens', 'Viennent'], 1, L('Imperative with tu: Viens !', 'Mệnh lệnh với tu: Viens !')),
        text('w12d06-c23', 'grammar', 'depuis', L('Week 12: complete: J’habite ici ___ trois ans.', 'Tuần 12: hoàn thành: J’habite ici ___ trois ans.'), ['depuis'], L('depuis + present.', 'depuis + hiện tại.'), { frame: 'J’habite ici ___ trois ans.' }),
        mcq('w12d06-c24', 'listening', 'announcements', L('Week 12: listen. What is the problem?', 'Tuần 12: nghe. Có vấn đề gì?'), ['The train is late', 'The train is cancelled', 'The platform has changed'], 0, L('vingt minutes de retard = twenty minutes late.', 'vingt minutes de retard = chậm hai mươi phút.'), { audio: 'Le train pour Grenoble a vingt minutes de retard.', optionsVi: ['Tàu bị chậm', 'Tàu bị huỷ', 'Đường ray đã thay đổi'] }),
      ],
    },
  ],
};


day.provenance.created = '2026-11-30';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-11-30', by: 'Claude (AI acting as French teacher) + automated QA', notes: "A speaking reference used an object pronoun (l’essayer); rewritten. Word count corrected. Checked: the self-check covers two items per week for weeks 1–12 and says clearly that it is not a scored test, certificate or DELF result; 6 and 11 January and 2 February 2027 (Chandeleur) weekdays; deuxième étage explained for UK, US and Vietnamese floor numbering." };

require('./_culture')(day);
module.exports = day;
