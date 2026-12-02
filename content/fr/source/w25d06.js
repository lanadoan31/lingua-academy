// Week 25 · Day 6 — Week 25 review: opinions, arguments, debates; weekly check. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const day = {
  ...meta(25, 6, 'b1', L('Week 25 review: opinions on the table', 'Ôn tập tuần 25: quan điểm trên bàn')),
  prerequisites: ['fr-b1-w25-d05'],
  outcomes: [
    { id: 'o-w25-grammar', ...L('Use the whole opinion toolbox: opinion verbs + que, the agreement scale, structure connectors.', 'Dùng trọn bộ đồ nghề quan điểm: động từ quan điểm + que, thang đồng tình, từ nối cấu trúc.') },
    { id: 'o-w25-skills', ...L('Understand debates and reviews; produce balanced opinions, politely.', 'Hiểu tranh luận và bài đánh giá; đưa ra quan điểm cân bằng, lịch sự.') },
  ],
  vocabulary: [],
  activities: [
    {
      id: 'w25d06-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 10, 60: 13 }, outcomes: ['o-w25-grammar'],
      title: L('Review: the opinion toolbox', 'Ôn tập: bộ đồ nghề quan điểm'),
      grammarTopic: { id: 'g-w25-review', level: 'b1', title: L('Week 25 grammar review', 'Ôn tập ngữ pháp tuần 25') },
      steps: [
        info('w25d06-g-sum', L('Everything you think, in one table', 'Mọi điều bạn nghĩ, trong một bảng'), [
          { t: 'objective', text: L('Your first B1 week: giving, hearing, reading and structuring opinions — and this week’s words.', 'Tuần B1 đầu tiên của bạn: nêu, nghe, đọc và cấu trúc quan điểm — cùng từ vựng tuần này.') },
          { t: 'table', head: [L('Tool', 'Công cụ'), L('Example', 'Ví dụ')], rows: [
            [L('opinion verbs + que', 'động từ quan điểm + que'), 'je pense que · je trouve que · je crois que'],
            [L('openers, no que', 'mở đầu, không que'), 'à mon avis · de mon point de vue · franchement'],
            [L('the agreement scale', 'thang đồng tình'), 'absolument · tout à fait · oui, mais · pas du tout'],
            [L('fact vs opinion', 'sự thật và quan điểm'), 'coûte douze euros (un fait) · trop cher (une opinion)'],
            [L('structure', 'cấu trúc'), 'premièrement · en plus · par contre · c’est pourquoi'],
            [L('debate manners', 'phép lịch sự tranh luận'), 'vous avez la parole · je respecte ton opinion, mais…']] },
        ]),
        mcq('w25d06-g-e1', 'grammar', 'opinions', L('Je trouve … ce restaurant est excellent.', 'Je trouve … ce restaurant est excellent.'), ['que', 'à', 'où'], 0, L('Opinion verb + que.', 'Động từ quan điểm + que.')),
        mcq('w25d06-g-e2', 'grammar', 'opinions', L('…, le service était un peu lent.', '…, le service était un peu lent.'), ['À mon avis', 'Je pense que', 'C’est pourquoi'], 0, L('An opener before the comma — no que.', 'Mở đầu trước dấu phẩy — không có que.')),
        text('w25d06-g-e3', 'grammar', 'opinions', L('Complete with croire: Nous ___ que la majorité sera d’accord.', 'Hoàn thành với croire: Nous ___ que la majorité sera d’accord.'), ['croyons'], L('nous croyons.', 'nous croyons.'), { frame: 'Nous ___ que la majorité sera d’accord.' }),
        mcq('w25d06-g-e4', 'grammar', 'opinions', L('C’est bon, … c’est bon pour la santé !', 'C’est bon, … c’est bon pour la santé !'), ['par contre', 'en plus', 'au contraire'], 1, L('Second argument, same side → en plus.', 'Lập luận thứ hai, cùng phía → en plus.')),
        mcq('w25d06-g-e5', 'grammar', 'opinions', L('Fact or opinion? « Le plat coûte douze euros. »', 'Sự thật hay quan điểm? « Le plat coûte douze euros. »'), ['A fact', 'An opinion'], 0, L('A checkable price.', 'Một mức giá kiểm chứng được.'), { optionsVi: ['Sự thật', 'Quan điểm'] }),
        order('w25d06-g-e6', 'grammar', 'opinions', L('Put the polite disagreement in order.', 'Sắp xếp lời phản đối lịch sự theo thứ tự.'),
          ['Je', 'respecte', 'ton', 'opinion,', 'mais', 'je', 'ne', 'suis', 'pas', 'd’accord'], L('Respect first, disagreement after.', 'Tôn trọng trước, phản đối sau.'), ['mais', 'd’accord', 'Je', 'ne', 'ton', 'suis', 'respecte', 'pas', 'opinion,', 'je']),
        text('w25d06-g-e7', 'grammar', 'opinions', L('Complete: Les deux côtés ont de bons arguments ; c’est ___ je choisis les deux !', 'Hoàn thành: Les deux côtés ont de bons arguments ; c’est ___ je choisis les deux !'), ['pourquoi'], L('c’est pourquoi closes the reasoning.', 'c’est pourquoi khép lại lập luận.'), { frame: 'C’est ___ je choisis les deux !' }),
      ],
    },
    {
      id: 'w25d06-listen', type: 'listening', skill: 'listening', minutes: { 45: 9, 60: 12 }, outcomes: ['o-w25-skills'],
      title: L('Listening check', 'Kiểm tra nghe'),
      steps: [
        { id: 'w25d06-l-d1', kind: 'dialogue', heading: L('Au Petit Hanoï', 'Ở Petit Hanoï'), context: L('Sunday 18 April. The group finally takes Yuki to the little Vietnamese restaurant Minh researched on day 3.', 'Chủ nhật, ngày 18 tháng tư. Cả nhóm cuối cùng cũng đưa Yuki đến nhà hàng Việt nhỏ mà Minh đã tìm hiểu ở ngày 3.'), lines: [
          { sp: 'Minh', fr: 'Alors, Yuki — ton premier phở à Lyon ! Qu’est-ce que tu penses de ce phở ?', en: 'So, Yuki — your first phở in Lyon! What do you think of this phở?', vi: 'Nào, Yuki — bát phở đầu tiên của cậu ở Lyon! Cậu nghĩ gì về bát phở này?' },
          { sp: 'Yuki', fr: 'Franchement ? Je trouve que c’est excellent. Le bouillon est très doux… À Tokyo, mon quartier n’avait pas de restaurant vietnamien.', en: 'Frankly? I find it excellent. The broth is very gentle… In Tokyo, my neighbourhood had no Vietnamese restaurant.', vi: 'Thật lòng á? Tớ thấy xuất sắc. Nước dùng rất dịu… Ở Tokyo, khu của tớ không có nhà hàng Việt.' },
          { sp: 'Linh', fr: 'Je suis d’accord — c’est très bon. Par contre, je dois le dire : le phở de ma grand-mère reste le meilleur du monde. Chacun ses goûts !', en: 'I agree — it’s very good. On the other hand, I must say it: my grandmother’s phở remains the best in the world. To each their own!', vi: 'Tớ đồng ý — rất ngon. Ngược lại, tớ phải nói: phở của bà tớ vẫn ngon nhất thế giới. Mỗi người một khẩu vị!' },
          { sp: 'Mei', fr: 'Et le service ? Dans les commentaires, un client était déçu…', en: 'And the service? In the comments, one customer was disappointed…', vi: 'Thế còn phục vụ? Trong phần bình luận, có một khách thất vọng…' },
          { sp: 'Minh', fr: 'J’ai vérifié : ce soir, il y a deux serveuses, et nous avons attendu dix minutes. Je crois que le restaurant a écouté les avis — et ça, c’est excellent.', en: 'I checked: tonight there are two waitresses, and we waited ten minutes. I believe the restaurant listened to the reviews — and that is excellent.', vi: 'Tớ đã kiểm tra: tối nay có hai người phục vụ, và bọn mình chỉ đợi mười phút. Tớ tin là nhà hàng đã lắng nghe các đánh giá — và điều đó thật tuyệt.' },
          { sp: 'Yuki', fr: 'Alors, cinq étoiles ? Moi, je vote pour !', en: 'So, five stars? Me, I vote for it!', vi: 'Vậy, năm sao nhé? Tớ bỏ phiếu thuận!' },
          { sp: 'Linh', fr: 'Tout à fait d’accord. Et on écrira un commentaire honnête : les faits, et nos opinions.', en: 'Entirely agreed. And we will write an honest comment: the facts, and our opinions.', vi: 'Hoàn toàn đồng ý. Và bọn mình sẽ viết một bình luận trung thực: sự thật, và quan điểm của bọn mình.' }],
          glossary: [['doux / douce', L('gentle, mild (week 25 day 3: musique douce)', 'dịu, nhẹ (tuần 25 ngày 3: musique douce)')], ['honnête', L('honest', 'trung thực')]] },
        mcq('w25d06-l-q1', 'listening', 'opinions', L('Yuki’s opinion of the phở is…', 'Quan điểm của Yuki về bát phở là…'), ['excellent', 'average', 'disappointing'], 0, L('Je trouve que c’est excellent.', 'Je trouve que c’est excellent.'), { optionsVi: ['xuất sắc', 'trung bình', 'đáng thất vọng'] }),
        mcq('w25d06-l-q2', 'listening', 'opinions', L('What fact does Minh report about the service?', 'Minh thuật lại sự thật nào về phục vụ?'), ['They waited ten minutes, two waitresses tonight', 'They waited forty minutes', 'There was no waitress'], 0, L('deux serveuses… attendu dix minutes — the day-3 reply came true.', 'deux serveuses… đợi mười phút — lời hồi đáp ở ngày 3 đã thành sự thật.'), { optionsVi: ['Đợi mười phút, tối nay có hai người phục vụ', 'Đợi bốn mươi phút', 'Không có người phục vụ'] }),
        mcq('w25d06-l-q3', 'listening', 'opinions', L('« Le phở de ma grand-mère reste le meilleur du monde » is…', '« Le phở de ma grand-mère reste le meilleur du monde » là…'), ['a fact', 'an opinion — with love behind it', 'a price'], 1, L('A superlative judgement: opinion.', 'Một đánh giá so sánh nhất: quan điểm.'), { optionsVi: ['sự thật', 'quan điểm — với tình yêu phía sau', 'một mức giá'] }),
        mcq('w25d06-l-q4', 'listening', 'opinions', L('What will the friends write?', 'Cả nhóm sẽ viết gì?'), ['A complaint', 'An honest review: facts and opinions', 'A letter to Mme Dubois'], 1, L('un commentaire honnête : les faits, et nos opinions.', 'un commentaire honnête : les faits, et nos opinions.'), { optionsVi: ['Một lời phàn nàn', 'Một đánh giá trung thực: sự thật và quan điểm', 'Một lá thư gửi cô Dubois'] }),
        dictation('w25d06-l-dict1', 'Je crois que le restaurant a écouté les avis.', L('croire que + the sentence.', 'croire que + mệnh đề.')),
      ],
    },
    {
      id: 'w25d06-read', type: 'reading', skill: 'reading', minutes: { 45: 8, 60: 10 }, outcomes: ['o-w25-skills'],
      title: L('Reading check', 'Kiểm tra đọc'),
      steps: [
        { id: 'w25d06-r-text', kind: 'reading', heading: L('The friends’ review, posted Sunday night', 'Bài đánh giá của cả nhóm, đăng tối chủ nhật'), words: 108, origin: 'original',
          intro: L('The promised honest review — spot the facts, the opinions, and the structure.', 'Bài đánh giá trung thực như đã hứa — hãy nhận ra sự thật, quan điểm, và cấu trúc.'),
          paras: [
            'Minh. ★★★★★ — Nous sommes venus à six, un dimanche soir, avec une amie japonaise qui goûtait son premier phở lyonnais.',
            'Les faits, d’abord : nous avons attendu dix minutes, le plat coûte douze euros, et il y a maintenant deux serveuses le week-end.',
            'Nos opinions, ensuite : je trouve que le bouillon est excellent, et l’accueil très {{chaleureux|a-chaleureux}}. Par contre, la salle reste un peu bruyante quand elle est pleine.',
            'Un détail que nous avons adoré : après un commentaire déçu, le restaurant a changé les choses. Écouter ses clients, c’est rare.',
            'C’est pourquoi : cinq étoiles, et nous reviendrons. À mon avis, avec une réservation, c’est parfait.'],
          annotations: {
            'a-chaleureux': { fr: 'chaleureux / chaleureuse', en: 'warm (of a welcome)', vi: 'nồng hậu, ấm áp', note: null } } },
        mcq('w25d06-r-q1', 'reading', 'opinions', L('Which of these is a FACT from the review?', 'Điều nào sau đây là SỰ THẬT trong bài đánh giá?'), ['The broth is excellent', 'The dish costs twelve euros', 'The welcome is warm'], 1, L('A checkable price — the rest are opinions.', 'Một mức giá kiểm chứng được — còn lại là quan điểm.'), { optionsVi: ['Nước dùng xuất sắc', 'Món ăn giá mười hai euro', 'Đón tiếp nồng hậu'] }),
        mcq('w25d06-r-q2', 'reading', 'opinions', L('« Par contre, la salle reste un peu bruyante » — par contre introduces…', '« Par contre, la salle reste un peu bruyante » — par contre dẫn vào…'), ['a second praise', 'the drawback', 'the price'], 1, L('The honest other side.', 'Mặt còn lại một cách trung thực.'), { optionsVi: ['lời khen thứ hai', 'nhược điểm', 'giá cả'] }),
        mcq('w25d06-r-q3', 'reading', 'opinions', L('What impressed the friends most?', 'Điều gì gây ấn tượng nhất với cả nhóm?'), ['The restaurant listened to its customers', 'The music', 'The free tea'], 0, L('après un commentaire déçu, le restaurant a changé les choses.', 'après un commentaire déçu, le restaurant a changé les choses.'), { optionsVi: ['Nhà hàng lắng nghe khách hàng', 'Âm nhạc', 'Trà miễn phí'] }),
        mcq('w25d06-r-q4', 'reading', 'opinions', L('The review’s structure is…', 'Cấu trúc bài đánh giá là…'), ['facts first, then opinions, then the conclusion', 'only opinions', 'a letter'], 0, L('Les faits, d’abord… nos opinions, ensuite… c’est pourquoi.', 'Les faits, d’abord… nos opinions, ensuite… c’est pourquoi.'), { optionsVi: ['sự thật trước, rồi quan điểm, rồi kết luận', 'chỉ có quan điểm', 'một lá thư'] }),
      ],
    },
    {
      id: 'w25d06-produce', type: 'production', skill: 'writing', minutes: { 45: 10, 60: 14 }, outcomes: ['o-w25-skills'],
      title: L('Writing and speaking check', 'Kiểm tra viết và nói'),
      steps: [
        { id: 'w25d06-w1', kind: 'write', skill: 'writing',
          prompt: L('Write your opinion (60–80 words) on this week’s question: learning with friends or alone? One opinion verb + que, one en plus or premièrement, one par contre, one c’est pourquoi.', 'Viết quan điểm của bạn (60–80 từ) về câu hỏi của tuần: học cùng bạn bè hay học một mình? Một động từ quan điểm + que, một en plus hoặc premièrement, một par contre, một c’est pourquoi.'),
          model: 'Je pense que les deux sont utiles, mais j’aime mieux apprendre avec des amis. Premièrement, on parle — et parler, c’est le vrai examen. En plus, quand je suis fatiguée, les autres me donnent du courage ! Par contre, pour la grammaire, je préfère être seule, avec mon café et mon silence. C’est pourquoi je révise seule le matin, et je retrouve mes amis le soir.',
          hints: [{ re: '(?<![a-zà-ÿœ])(pense|trouve|crois) que(?![a-zà-ÿœ])', label: L('An opinion verb + que.', 'Đã có động từ quan điểm + que.'), miss: L('Open with je pense que…', 'Mở đầu với je pense que…') },
            { re: '(?<![a-zà-ÿœ])(premièrement|en plus)(?![a-zà-ÿœ])', label: L('An argument marker.', 'Đã có từ đánh dấu lập luận.'), miss: L('Stack reasons: premièrement… / en plus…', 'Xếp lý lẽ: premièrement… / en plus…') },
            { re: '(?<![a-zà-ÿœ])par contre(?![a-zà-ÿœ])', label: L('The other side.', 'Đã có phía bên kia.'), miss: L('Concede: par contre, …', 'Nhượng bộ: par contre, …') },
            { re: "(?<![a-zà-ÿœ])c['’]est pourquoi(?![a-zà-ÿœ])", label: L('A conclusion.', 'Đã có kết luận.'), miss: L('Close: c’est pourquoi…', 'Kết: c’est pourquoi…') }],
          checklist: [L('Facts and opinions separable; concession honest.', 'Sự thật và quan điểm tách bạch; nhượng bộ trung thực.'), L('60 to 80 words.', 'Từ 60 đến 80 từ.')] },
        { id: 'w25d06-s1', kind: 'speak', skill: 'speaking',
          prompt: L('June practice: give your opinion aloud on living abroad — view, argument, concession, conclusion.', 'Luyện cho tháng sáu: nói to quan điểm của bạn về việc sống ở nước ngoài — quan điểm, lập luận, nhượng bộ, kết luận.'),
          question: 'À votre avis, vivre dans un autre pays, c’est difficile ?', reference: 'À mon avis, oui — et c’est une très bonne chose ! Premièrement, tout est nouveau, donc on apprend vite. Par contre, la famille est loin, et franchement, le premier mois, j’ai pleuré. Pourtant, je crois que je suis plus forte aujourd’hui. C’est pourquoi je dis : difficile, mais magnifique.' },
        { id: 'w25d06-s2', kind: 'speak', skill: 'speaking', optional45: true,
          prompt: L('A friend hates a film you love. React politely aloud: respect, your view with an argument, the peaceful ending.', 'Một người bạn ghét bộ phim bạn yêu thích. Hãy đáp lại lịch sự thành tiếng: tôn trọng, quan điểm của bạn kèm lập luận, câu kết hòa bình.'),
          question: 'Ce film ? Deux heures de ma vie, perdues !', reference: 'Je respecte ton opinion… mais pas du tout d’accord ! Je trouve que la fin est excellente — on ne peut pas l’oublier. Bon : chacun ses goûts. Par contre, le prochain film, c’est moi qui choisis !' },
      ],
    },
    {
      id: 'w25d06-check', type: 'consolidation', skill: 'review', minutes: { 45: 8, 60: 11 }, outcomes: ['o-w25-grammar', 'o-w25-skills'],
      title: L('Weekly check', 'Kiểm tra tuần'),
      steps: [
        info('w25d06-c-intro', L('Your week 25 self-check', 'Tự kiểm tra tuần 25'), [
          { t: 'p', text: L('Ten questions on this week. Aim for at least eight correct. This is a self-check for practice, not an official or scored test; review any lesson where you miss more than one question.', 'Mười câu hỏi về tuần này. Hãy cố gắng đúng ít nhất tám câu. Đây là bài tự kiểm tra để luyện tập, không phải bài thi chính thức hay có chấm điểm; hãy ôn lại bài học nào bạn sai nhiều hơn một câu.') },
        ]),
        mcq('w25d06-c1', 'grammar', 'opinions', L('Je pense … tu as raison.', 'Je pense … tu as raison.'), ['que', 'à', 'de'], 0, L('penser que + sentence.', 'penser que + mệnh đề.')),
        mcq('w25d06-c2', 'grammar', 'opinions', L('À mon avis…', 'À mon avis…'), ['que le service est lent.', ', le service est lent.', 'où le service est lent.'], 1, L('No que after à mon avis.', 'Không có que sau à mon avis.')),
        text('w25d06-c3', 'grammar', 'opinions', L('Complete with trouver: Je ___ que l’ambiance est agréable.', 'Hoàn thành với trouver: Je ___ que l’ambiance est agréable.'), ['trouve'], L('je trouve que.', 'je trouve que.'), { frame: 'Je ___ que l’ambiance est agréable.' }),
        mcq('w25d06-c4', 'listening', 'opinions', L('Listen. For or against?', 'Nghe. Ủng hộ hay phản đối?'), ['For', 'Against'], 1, L('absolument pas = strong no.', 'absolument pas = phản đối mạnh.'), { audio: 'Moi ? Absolument pas. Je suis contre, et j’ai mes raisons.', optionsVi: ['Ủng hộ', 'Phản đối'] }),
        mcq('w25d06-c5', 'grammar', 'opinions', L('Fact or opinion? « Je trouve que c’est trop cher. »', 'Sự thật hay quan điểm? « Je trouve que c’est trop cher. »'), ['A fact', 'An opinion'], 1, L('je trouve que + trop → an opinion.', 'je trouve que + trop → quan điểm.'), { optionsVi: ['Sự thật', 'Quan điểm'] }),
        mcq('w25d06-c6', 'grammar', 'opinions', L('J’adore ce quartier ; …, il est un peu bruyant.', 'J’adore ce quartier ; …, il est un peu bruyant.'), ['en plus', 'par contre', 'premièrement'], 1, L('Switching sides → par contre.', 'Đổi phía → par contre.')),
        text('w25d06-c7', 'grammar', 'opinions', L('Complete: Il a écouté ses clients ; c’est ___ il a cinq étoiles.', 'Hoàn thành: Il a écouté ses clients ; c’est ___ il a cinq étoiles.'), ['pourquoi'], L('c’est pourquoi = that is why.', 'c’est pourquoi = chính vì thế.'), { frame: 'C’est ___ il a cinq étoiles.' }),
        mcq('w25d06-c8', 'grammar', 'opinions', L('Pour donner la parole :', 'Để trao lượt nói:'), ['Vous avez la parole.', 'Vous avez tort.', 'Vous avez raison.'], 0, L('la parole = the floor.', 'la parole = lượt nói.')),
        mcq('w25d06-c9', 'listening', 'opinions', L('Listen. Does she fully agree?', 'Nghe. Cô ấy có hoàn toàn đồng ý không?'), ['Yes — completely', 'No — a but is coming'], 1, L('Oui, mais… prepares the other side.', 'Oui, mais… chuẩn bị cho phía bên kia.'), { audio: 'Oui, mais… je ne suis pas sûre, franchement.', optionsVi: ['Có — hoàn toàn', 'Không — sắp có chữ “nhưng”'] }),
        mcq('w25d06-c10', 'grammar', 'opinions', L('Le débat finit bien :', 'Cuộc tranh luận kết thúc tốt đẹp:'), ['Chacun ses goûts !', 'Pas du tout !', 'Tu as tort !'], 0, L('The peaceful French ending.', 'Câu kết hòa bình kiểu Pháp.')),
      ],
    },
  ],
};

day.provenance.created = '2026-12-01';

day.provenance.created = '2026-12-01';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-12-01', by: 'Claude (AI acting as French teacher) + automated QA', notes: "The B1 clitic en slipped into Minh's line as a self-correction (tu en…) — removed; an English fact in a French table cell became un fait. The Sunday 18 April visit pays off day 3 exactly: ten-minute wait, two waitresses, twelve-euro dish, the promised honest review." };

require('./_culture')(day);
module.exports = day;
