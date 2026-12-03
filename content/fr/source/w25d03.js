// Week 25 · Day 3 — Reading: online reviews; telling facts from opinions. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-note', fr: 'note', pos: 'noun', gender: 'f', article: 'la', plural: 'notes', ipa: 'nɔt', en: 'mark, rating', vi: 'điểm, mức đánh giá',
    ex: { fr: 'Ce restaurant a une très bonne note : 4,6 sur 5.', en: 'This restaurant has a very good rating: 4.6 out of 5.', vi: 'Nhà hàng này có điểm rất cao: 4,6 trên 5.' }, note: L('sur 5 = out of 5.', 'sur 5 = trên thang 5.') },
  { id: 'v-commentaire', fr: 'commentaire', pos: 'noun', gender: 'm', article: 'le', plural: 'commentaires', ipa: 'kɔ.mɑ̃.tɛʁ', en: 'comment', vi: 'bình luận',
    ex: { fr: 'Lis les commentaires avant de choisir !', en: 'Read the comments before choosing!', vi: 'Hãy đọc bình luận trước khi chọn!' }, note: null },
  { id: 'v-decu', fr: 'déçu / déçue', pos: 'adjective', ipa: 'de.sy', en: 'disappointed', vi: 'thất vọng',
    ex: { fr: 'Franchement, je suis déçu : j’ai attendu quarante minutes.', en: 'Frankly, I’m disappointed: I waited forty minutes.', vi: 'Thật lòng mà nói, tôi thất vọng: tôi đã đợi bốn mươi phút.' }, note: L('From décevoir (to disappoint).', 'Từ décevoir (làm thất vọng).') },
  { id: 'v-excellent', fr: 'excellent / excellente', pos: 'adjective', ipa: 'ɛk.se.lɑ̃', en: 'excellent', vi: 'xuất sắc, tuyệt hảo',
    ex: { fr: 'Le phở était excellent — comme à Hanoï !', en: 'The phở was excellent — like in Hanoi!', vi: 'Phở xuất sắc — như ở Hà Nội!' }, note: null },
  { id: 'v-moyen', fr: 'moyen / moyenne', pos: 'adjective', ipa: 'mwa.jɛ̃', en: 'average, so-so', vi: 'trung bình, tàm tạm',
    ex: { fr: 'Trois étoiles : un restaurant moyen.', en: 'Three stars: an average restaurant.', vi: 'Ba sao: một nhà hàng trung bình.' }, note: L('In a review, moyen is polite for “not great”.', 'Trong bài đánh giá, moyen là cách nói lịch sự cho “không hay lắm”.') },
  { id: 'v-service', fr: 'service', pos: 'noun', gender: 'm', article: 'le', plural: 'services', ipa: 'sɛʁ.vis', en: 'service', vi: 'dịch vụ, sự phục vụ',
    ex: { fr: 'Le service était lent, mais très poli.', en: 'The service was slow but very polite.', vi: 'Phục vụ chậm nhưng rất lịch sự.' }, note: null },
  { id: 'v-ambiance', fr: 'ambiance', pos: 'noun', gender: 'f', article: 'l’', plural: 'ambiances', ipa: 'ɑ̃.bjɑ̃s', en: 'atmosphere', vi: 'không khí, bầu không khí',
    ex: { fr: 'Une ambiance calme, avec de la musique douce.', en: 'A calm atmosphere, with soft music.', vi: 'Không khí yên tĩnh, với nhạc nhẹ.' }, note: L('douce / doux = soft, gentle.', 'douce / doux = nhẹ nhàng, êm.') },
  { id: 'v-accueil', fr: 'accueil', pos: 'noun', gender: 'm', article: 'l’', plural: 'accueils', ipa: 'a.kœj', en: 'welcome, reception', vi: 'sự đón tiếp',
    ex: { fr: 'L’accueil est excellent : on se sent chez soi.', en: 'The welcome is excellent: you feel at home.', vi: 'Đón tiếp tuyệt vời: bạn thấy như ở nhà.' }, note: L('se sentir chez soi = to feel at home.', 'se sentir chez soi = cảm thấy như ở nhà.') },
];

const day = {
  ...meta(25, 3, 'b1', L('Four stars: reading other people’s opinions', 'Bốn sao: đọc quan điểm của người khác')),
  prerequisites: ['fr-b1-w25-d02'],
  outcomes: [
    { id: 'o-read-reviews', ...L('Read online reviews: the rating, the praise, the complaint, the reply.', 'Đọc đánh giá trên mạng: điểm số, lời khen, lời phàn nàn, lời hồi đáp.') },
    { id: 'o-fact-opinion', ...L('Tell a fact from an opinion — the reader’s first B1 skill.', 'Phân biệt sự thật và quan điểm — kỹ năng B1 đầu tiên của người đọc.') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w25d03-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 6, 60: 8 }, outcomes: ['o-read-reviews'],
      title: L('New words: the reviewer’s stars', 'Từ mới: những ngôi sao của người đánh giá'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w25d03-v-match', 'vocabulary', 'opinions', L('Match each word with its meaning.', 'Nối mỗi từ với nghĩa của nó.'),
          [['la note', L('the rating', 'điểm đánh giá')], ['le commentaire', L('the comment', 'bình luận')], ['déçu', L('disappointed', 'thất vọng')],
           ['moyen', L('average', 'trung bình')], ['l’ambiance', L('the atmosphere', 'không khí')], ['l’accueil', L('the welcome', 'sự đón tiếp')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w25d03-v-e1', 'vocabulary', 'opinions', L('Cinq étoiles = un restaurant…', 'Năm sao = một nhà hàng…'), ['moyen', 'excellent', 'déçu'], 1, L('Five stars → excellent.', 'Năm sao → xuất sắc.')),
      ],
    },
    {
      id: 'w25d03-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 8, 60: 10 }, outcomes: ['o-fact-opinion'],
      title: L('Grammar: fact or opinion?', 'Ngữ pháp: sự thật hay quan điểm?'),
      grammarTopic: { id: 'g-fact-opinion', level: 'b1', title: L('Telling facts from opinions in a text', 'Phân biệt sự thật và quan điểm trong văn bản') },
      steps: [
        info('w25d03-g-i1', L('The reader’s glasses', 'Cặp kính của người đọc'), [
          { t: 'table', head: [L('Type', 'Loại'), L('You can check it?', 'Kiểm chứng được?'), L('Example', 'Ví dụ')], rows: [
            [L('a fact', 'sự thật'), L('yes — numbers, dates, events', 'có — con số, ngày tháng, sự việc'), 'Le phở coûte douze euros. J’ai attendu 40 minutes.'],
            [L('an opinion', 'quan điểm'), L('no — someone’s feeling or judgement', 'không — cảm nhận hoặc đánh giá của ai đó'), 'C’est trop cher. Le service est excellent.']] },
          { t: 'p', text: L('Opinion signs: je trouve / je pense / à mon avis, judgement adjectives (excellent, moyen, trop cher), and feelings (je suis déçu). A good review mixes both — a good reader separates them.', 'Dấu hiệu quan điểm: je trouve / je pense / à mon avis, tính từ đánh giá (excellent, moyen, trop cher), và cảm xúc (je suis déçu). Một bài đánh giá tốt trộn cả hai — một người đọc giỏi tách chúng ra.') },
          { t: 'tip', text: L('The intensity ladder on adjectives: assez bon (quite) < très bon < excellent — and on the other side: moyen < mauvais. trop = too (much): in a review, normally a complaint (in casual speech, c’est trop bon ! can be praise).', 'Thang cường độ của tính từ: assez bon (khá) < très bon < excellent — và phía bên kia: moyen < mauvais. trop = quá: trong bài đánh giá, thường là lời phàn nàn (trong văn nói thân mật, c’est trop bon ! có thể là lời khen).') },
        ]),
        mcq('w25d03-g-e1', 'grammar', 'opinions', L('Fact or opinion? « Le restaurant ouvre à 19 h. »', 'Sự thật hay quan điểm? « Le restaurant ouvre à 19 h. »'), ['A fact', 'An opinion'], 0, L('Checkable: the opening time.', 'Kiểm chứng được: giờ mở cửa.'), { optionsVi: ['Sự thật', 'Quan điểm'] }),
        mcq('w25d03-g-e2', 'grammar', 'opinions', L('Fact or opinion? « L’ambiance est trop bruyante. »', 'Sự thật hay quan điểm? « L’ambiance est trop bruyante. »'), ['A fact', 'An opinion'], 1, L('trop + a judgement adjective → an opinion.', 'trop + tính từ đánh giá → quan điểm.'), { optionsVi: ['Sự thật', 'Quan điểm'] }),
        mcq('w25d03-g-e3', 'grammar', 'opinions', L('Fact or opinion? « J’ai attendu quarante minutes. »', 'Sự thật hay quan điểm? « J’ai attendu quarante minutes. »'), ['A fact', 'An opinion'], 0, L('A checkable event — even inside an angry review.', 'Một sự việc kiểm chứng được — kể cả trong bài đánh giá bực bội.'), { optionsVi: ['Sự thật', 'Quan điểm'] }),
        mcq('w25d03-g-e4', 'grammar', 'opinions', L('Assez bon, très bon, excellent — which is the warmest?', 'Assez bon, très bon, excellent — từ nào ấm nhất?'), ['assez bon', 'très bon', 'excellent'], 2, L('The top of the ladder.', 'Đỉnh của chiếc thang.')),
        text('w25d03-g-e5', 'grammar', 'opinions', L('Complete the complaint: C’est ___ cher pour une soupe ! (too)', 'Hoàn thành lời phàn nàn: C’est ___ cher pour une soupe ! (quá)'), ['trop'], L('trop = too — here, a complaint.', 'trop = quá — ở đây là lời phàn nàn.'), { frame: 'C’est ___ cher pour une soupe !' }),
      ],
    },
    {
      id: 'w25d03-read', type: 'reading', skill: 'reading', minutes: { 45: 17, 60: 23 }, outcomes: ['o-read-reviews', 'o-fact-opinion'],
      title: L('Reading: three reviews and a reply', 'Đọc: ba bài đánh giá và một lời hồi đáp'),
      steps: [
        { id: 'w25d03-r-text1', kind: 'reading', heading: L('« Le Petit Hanoï » — avis des clients (4,2 sur 5)', '« Le Petit Hanoï » — đánh giá của khách (4,2 trên 5)'), words: 121, origin: 'original',
          intro: L('The friends want to take Yuki out for Vietnamese food. Minh reads the reviews of a little restaurant — carefully.', 'Cả nhóm muốn đưa Yuki đi ăn món Việt. Minh đọc các bài đánh giá về một nhà hàng nhỏ — một cách cẩn thận.'),
          paras: [
            'Mai. ★★★★★ — Le meilleur phở de Lyon — et ma mère est de Hanoï ! Le bouillon {{cuit|a-cuire}} toute la nuit, comme chez nous. L’accueil est excellent : on se sent chez soi. Moi, j’ai déjà réservé pour samedi prochain !',
            'Romain. ★★ — Déçu. Les plats sont bons, pourtant j’ai attendu quarante minutes un samedi soir. Le service était lent et la salle, trop bruyante. À mon avis, il y a trop de tables pour une seule serveuse.',
            'Claire. ★★★★ — Très bonne adresse. L’ambiance est agréable, les prix sont moyens pour le quartier (douze euros le plat), et les assiettes sont bien pleines. Je trouve que le thé glacé maison est excellent. Petit détail : on ne peut pas réserver par téléphone, seulement en ligne.'],
          annotations: {
            'a-bouillon': { fr: 'le bouillon', en: 'the broth', vi: 'nước dùng', note: null },
            'a-cuire': { fr: 'cuire (il cuit)', en: 'to cook (it simmers)', vi: 'ninh, nấu', note: null },
            'a-serveuse': { fr: 'le serveur / la serveuse', en: 'the waiter / waitress', vi: 'người phục vụ', note: null },
            'a-the-glace': { fr: 'le thé glacé', en: 'iced tea', vi: 'trà đá', note: null } } },
        mcq('w25d03-r-q1', 'reading', 'opinions', L('What is the restaurant’s overall rating?', 'Điểm tổng của nhà hàng là bao nhiêu?'), ['4.2 out of 5', '2 out of 5', '5 out of 5'], 0, L('4,2 sur 5 — the French write the comma.', '4,2 trên 5 — tiếng Pháp viết dấu phẩy.'), { optionsVi: ['4,2 trên 5', '2 trên 5', '5 trên 5'] }),
        mcq('w25d03-r-q2', 'reading', 'opinions', L('Fact or opinion? Romain writes: « J’ai attendu quarante minutes un samedi soir. »', 'Sự thật hay quan điểm? Romain viết: « J’ai attendu quarante minutes un samedi soir. »'), ['A fact he reports', 'An opinion'], 0, L('An event you could check — his strongest point.', 'Một sự việc có thể kiểm chứng — điểm mạnh nhất của anh ấy.'), { optionsVi: ['Sự thật anh ấy thuật lại', 'Quan điểm'] }),
        mcq('w25d03-r-q3', 'reading', 'opinions', L('Which review gives a checkable price?', 'Bài đánh giá nào nêu mức giá kiểm chứng được?'), ['Mai’s', 'Romain’s', 'Claire’s'], 2, L('douze euros le plat — a fact in Claire’s review.', 'douze euros le plat — một sự thật trong bài của Claire.'), { optionsVi: ['Của Mai', 'Của Romain', 'Của Claire'] }),
        mcq('w25d03-r-q4', 'reading', 'opinions', L('« À mon avis, il y a trop de tables pour une seule serveuse » — this sentence is…', '« À mon avis, il y a trop de tables pour une seule serveuse » — câu này là…'), ['a fact', 'an opinion with a reason behind the slow service', 'a reservation'], 1, L('à mon avis + trop: his explanation of the delay.', 'à mon avis + trop: cách anh ấy lý giải sự chậm trễ.'), { optionsVi: ['sự thật', 'quan điểm kèm lý do cho sự phục vụ chậm', 'một lượt đặt bàn'] }),
        { id: 'w25d03-r-text2', kind: 'reading', heading: L('Réponse du restaurant', 'Hồi đáp của nhà hàng'), words: 71, origin: 'original',
          intro: L('Under Romain’s two stars, the owner replies.', 'Bên dưới hai sao của Romain, chủ quán hồi đáp.'),
          paras: [
            'Bonjour Romain, et merci pour votre commentaire.',
            'Vous avez raison : samedi dernier, vous avez trop attendu, et nous sommes désolés. La salle était pleine, et notre deuxième serveuse était malade.',
            'Depuis, nous avons changé les choses : une personne de plus le week-end, et moins de tables dans la salle.',
            'Nous espérons vous revoir — le thé glacé sera pour nous. Votre avis nous aide à faire mieux.',
            'L’équipe du Petit Hanoï'],
          annotations: {
            'a-revoir': { fr: 'revoir', en: 'to see again', vi: 'gặp lại', note: L('re- + voir, like relire (week 24).', 're- + voir, như relire (tuần 24).') } } },
        mcq('w25d03-r-q5', 'reading', 'opinions', L('How does the owner begin the reply?', 'Chủ quán mở đầu lời hồi đáp thế nào?'), ['By disagreeing', 'By agreeing and apologising', 'By asking for a better rating'], 1, L('Vous avez raison… nous sommes désolés.', 'Vous avez raison… nous sommes désolés.'), { optionsVi: ['Bằng cách phản đối', 'Bằng cách đồng ý và xin lỗi', 'Bằng cách xin điểm cao hơn'] }),
        mcq('w25d03-r-q6', 'reading', 'opinions', L('What explains the slow evening?', 'Điều gì lý giải buổi tối chậm trễ?'), ['The second waitress was ill', 'The kitchen was closed', 'Romain came too late'], 0, L('notre deuxième serveuse était malade.', 'notre deuxième serveuse était malade.'), { optionsVi: ['Người phục vụ thứ hai bị ốm', 'Bếp đóng cửa', 'Romain đến quá muộn'] }),
        mcq('w25d03-r-q7', 'reading', 'opinions', L('« Le thé glacé sera pour nous » means…', '« Le thé glacé sera pour nous » nghĩa là…'), ['the iced tea will be free for him', 'they will drink it themselves', 'the tea is finished'], 0, L('“On us” — a friendly gesture to win him back.', '“Chúng tôi mời” — một cử chỉ thân thiện để giữ khách.'), { optionsVi: ['trà đá sẽ miễn phí cho anh ấy', 'họ sẽ tự uống', 'hết trà rồi'] }),
        mcq('w25d03-r-q8', 'reading', 'connectors', L('What did the restaurant change since?', 'Nhà hàng đã thay đổi gì từ đó?'), ['New prices', 'One more person at weekends and fewer tables', 'A new cook'], 1, L('une personne de plus le week-end, et moins de tables.', 'une personne de plus le week-end, et moins de tables.'), { optionsVi: ['Giá mới', 'Thêm một người cuối tuần và bớt bàn', 'Một đầu bếp mới'] }),
      ],
    },
    {
      id: 'w25d03-produce', type: 'production', skill: 'writing', minutes: { 45: 8, 60: 11 }, outcomes: ['o-read-reviews', 'o-fact-opinion'],
      title: L('Writing: your review', 'Viết: bài đánh giá của bạn'),
      steps: [
        { id: 'w25d03-w1', kind: 'write', skill: 'writing',
          prompt: L('Write a fair review (50–70 words) of a real place you know: your rating out of 5, one checkable fact (a price, a time), one opinion with je trouve que, and one improvement idea.', 'Viết một bài đánh giá công bằng (50–70 từ) về một nơi có thật bạn biết: điểm trên 5, một sự thật kiểm chứng được (giá, thời gian), một quan điểm với je trouve que, và một ý tưởng cải thiện.'),
          model: 'Ma note : 4 sur 5. Je viens dans ce café depuis deux ans. Un café coûte deux euros, et le matin, il y a de la place pour tout le monde. Je trouve que l’accueil est excellent et l’ambiance très calme. Un petit problème : le week-end, le service est lent. Avec une personne de plus le samedi, ce sera parfait !',
          hints: [{ re: '(?<![a-zà-ÿœ])[0-5],?5? sur 5(?![0-9])|(?<![a-zà-ÿœ])note(?![a-zà-ÿœ])', label: L('A rating.', 'Đã có điểm đánh giá.'), miss: L('Give a rating: 4 sur 5…', 'Cho điểm: 4 sur 5…') },
            { re: '(?<![a-zà-ÿœ])(coûte|euros?|heures?|minutes?)(?![a-zà-ÿœ])', label: L('A checkable fact.', 'Đã có sự thật kiểm chứng được.'), miss: L('Add a fact: a price, a time…', 'Thêm một sự thật: giá, thời gian…') },
            { re: '(?<![a-zà-ÿœ])(trouve|pense|crois) que(?![a-zà-ÿœ])', label: L('An opinion verb.', 'Đã có động từ quan điểm.'), miss: L('Give your view: je trouve que…', 'Nêu quan điểm: je trouve que…') }],
          checklist: [L('Facts and opinions both present — and separable.', 'Có cả sự thật lẫn quan điểm — và tách bạch được.'), L('Fair tone: attack the problem, not the people.', 'Giọng công bằng: phê bình vấn đề, không công kích con người.'), L('50 to 70 words.', 'Từ 50 đến 70 từ.')] },
      ],
    },
    {
      id: 'w25d03-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 6, 60: 8 }, outcomes: ['o-fact-opinion'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        mcq('w25d03-c1', 'grammar', 'opinions', L('Un client qui a attendu une heure est…', 'Một khách hàng đã đợi một tiếng thì…'), ['déçu', 'excellent', 'moyen'], 0, L('déçu = disappointed.', 'déçu = thất vọng.')),
        text('w25d03-c2', 'grammar', 'opinions', L('Complete: L’___ est excellent : on se sent chez soi.', 'Hoàn thành: L’___ est excellent : on se sent chez soi.'), ['accueil'], L('l’accueil = the welcome.', 'l’accueil = sự đón tiếp.'), { frame: 'L’___ est excellent : on se sent chez soi.' }),
        mcq('w25d03-c3', 'grammar', 'relatives', L('Review from week 23: C’est le restaurant … Minh veut emmener Yuki.', 'Ôn tuần 23: C’est le restaurant … Minh veut emmener Yuki.'), ['que', 'où', 'qui'], 1, L('He wants to take her THERE → où.', 'Cậu ấy muốn đưa cô ấy đến ĐÓ → où.')),
      ],
    },
  ],
};

day.provenance.created = '2026-12-01';

day.provenance.created = '2026-12-01';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-12-01', by: 'Claude (AI acting as French teacher) + automated QA', notes: "cuit (cuire, untaught) annotated in the review text; a je sais de quoi je parle idiom (savoir untaught) and another y-slip self-correction rewritten; the restaurant storyline is new canon: Le Petit Hanoï (fictional), 4,2/5, Romain's 40-minute wait and the owner's reply, which day 6 pays off." };

require('./_culture')(day);
module.exports = day;
