// Week 18 · Day 6 — Week 18 review: comparatives, superlatives, opinions; weekly check. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const day = {
  ...meta(18, 6, 'a2', L('Week 18 review: the best week?', 'Ôn tập tuần 18: tuần tuyệt nhất?')),
  prerequisites: ['fr-a2-w18-d05'],
  outcomes: [
    { id: 'o-w18-grammar', ...L('Use comparatives (plus / moins / aussi … que, plus de), superlatives (le plus, le meilleur) and mieux.', 'Dùng so sánh hơn kém (plus / moins / aussi … que, plus de), so sánh nhất (le plus, le meilleur) và mieux.') },
    { id: 'o-w18-skills', ...L('Understand, give and discuss opinions with comparisons.', 'Hiểu, nêu và trao đổi ý kiến kèm so sánh.') },
  ],
  vocabulary: [],
  activities: [
    {
      id: 'w18d06-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 10, 60: 13 }, outcomes: ['o-w18-grammar'],
      title: L('Review: the week in one table', 'Ôn tập: cả tuần trong một bảng'),
      grammarTopic: { id: 'g-w18-review', level: 'a2', title: L('Week 18 grammar review', 'Ôn tập ngữ pháp tuần 18') },
      steps: [
        info('w18d06-g-sum', L('Comparing at a glance', 'So sánh tóm tắt'), [
          { t: 'objective', text: L('Today you review comparatives, superlatives, quantities and opinions — and this week’s words.', 'Hôm nay bạn ôn lại so sánh hơn kém, so sánh nhất, số lượng và cách nêu ý kiến — cùng từ vựng tuần này.') },
          { t: 'table', head: [L('Pattern', 'Mẫu câu'), L('Rule', 'Quy tắc'), L('Example', 'Ví dụ')], rows: [
            [L('Adjectives', 'Tính từ'), L('plus / moins / aussi + adjective + que', 'plus / moins / aussi + tính từ + que'), 'Hoa est plus grande que Minh.'],
            [L('Quantities', 'Số lượng'), L('plus de / moins de / autant de + noun', 'plus de / moins de / autant de + danh từ'), 'Il y a plus de motos à Hanoï.'],
            [L('The top', 'Cái nhất'), L('le / la / les plus (or moins) + adjective + de', 'le / la / les plus (hoặc moins) + tính từ + de'), 'le plus grand parc de Lyon'],
            [L('bon and bien', 'bon và bien'), L('meilleur for things, mieux for actions', 'meilleur cho đồ vật, mieux cho hành động'), 'Ce café est meilleur. Elle chante mieux.'],
            [L('Opinions', 'Ý kiến'), L('à mon avis · tu as raison · d’accord', 'à mon avis · tu as raison · d’accord'), 'À mon avis, tu as raison !']] },
        ]),
        mcq('w18d06-g-e1', 'grammar', 'comparisons', L('Le vélo est … rapide que le métro, mais plus agréable ! (−)', 'Le vélo est … rapide que le métro, mais plus agréable ! (−)'), ['moins', 'aussi', 'le moins'], 0, L('moins rapide que.', 'moins rapide que.')),
        text('w18d06-g-e2', 'grammar', 'comparisons', L('Complete: Il y a ___ de circulation le dimanche. (−)', 'Hoàn thành: Il y a ___ de circulation le dimanche. (−)'), ['moins'], L('moins de + noun.', 'moins de + danh từ.'), { frame: 'Il y a ___ de circulation le dimanche.' }),
        mcq('w18d06-g-e3', 'grammar', 'comparisons', L('C’est le quartier … vivant de la ville.', 'C’est le quartier … vivant de la ville.'), ['plus', 'le plus', 'mieux'], 1, L('Superlative: le quartier le plus vivant.', 'So sánh nhất: le quartier le plus vivant.')),
        mcq('w18d06-g-e4', 'grammar', 'comparisons', L('Sofia cuisine bien, mais Kenji cuisine … qu’elle.', 'Sofia cuisine bien, mais Kenji cuisine … qu’elle.'), ['meilleur', 'mieux', 'plus bien'], 1, L('With a verb: mieux.', 'Với động từ: mieux.')),
        text('w18d06-g-e5', 'grammar', 'comparisons', L('Complete: Ce sont les ___ crêpes de Lyon ! (bon, superlative)', 'Hoàn thành: Ce sont les ___ crêpes de Lyon ! (bon, so sánh nhất)'), ['meilleures'], L('les meilleures crêpes.', 'les meilleures crêpes.'), { frame: 'Ce sont les ___ crêpes de Lyon !' }),
        mcq('w18d06-g-e6', 'grammar', 'comparisons', L('Carmen (32 ans) a six ans … Sofia (26 ans).', 'Carmen (32 tuổi) a six ans … Sofia (26 tuổi).'), ['de plus que', 'plus que', 'de moins que'], 0, L('six ans de plus que.', 'six ans de plus que.')),
        order('w18d06-g-e7', 'grammar', 'comparisons', L('Put the words in order: “Hanoi is much bigger than Lyon.”', 'Sắp xếp các từ: “Hà Nội lớn hơn Lyon nhiều.”'),
          ['Hanoï', 'est', 'beaucoup', 'plus', 'grande', 'que', 'Lyon'], L('beaucoup plus grande que.', 'beaucoup plus grande que.'), ['plus', 'Lyon', 'Hanoï', 'que', 'grande', 'est', 'beaucoup']),
      ],
    },
    {
      id: 'w18d06-listen', type: 'listening', skill: 'listening', minutes: { 45: 9, 60: 12 }, outcomes: ['o-w18-skills'],
      title: L('Listening check', 'Kiểm tra nghe'),
      steps: [
        { id: 'w18d06-l-d1', kind: 'dialogue', heading: L('Le nouveau téléphone', 'Le nouveau téléphone'), context: L('Minh shows Hugo the phone he bought this week.', 'Minh khoe với Hugo chiếc điện thoại mua tuần này.'), lines: [
          { sp: 'Minh', fr: 'Regarde mon nouveau téléphone ! Il est plus léger que l’ancien, et il coûte 100 € de moins que l’autre modèle.', en: 'Look at my new phone! It’s lighter than the old one, and it costs 100 € less than the other model.', vi: 'Nhìn điện thoại mới của tớ này! Nhẹ hơn cái cũ, và rẻ hơn mẫu kia 100 €.' },
          { sp: 'Hugo', fr: 'Pas mal ! Et l’écran ?', en: 'Not bad! And the screen?', vi: 'Được đấy! Thế màn hình?' },
          { sp: 'Minh', fr: 'Un peu moins grand que sur l’autre modèle. Mais la photo est aussi bonne, et il est beaucoup plus rapide que mon vieux téléphone !', en: 'A little smaller than on the other model. But the camera is just as good, and it’s much faster than my old phone!', vi: 'Hơi nhỏ hơn mẫu kia một chút. Nhưng chụp ảnh thì tốt ngang nhau, và nhanh hơn cái điện thoại cũ của tớ nhiều!' },
          { sp: 'Hugo', fr: 'À mon avis, tu as fait le meilleur choix. Le plus important, c’est le prix !', en: 'In my opinion you made the best choice. The most important thing is the price!', vi: 'Theo tớ, cậu đã chọn đúng nhất rồi. Quan trọng nhất là giá mà!' },
          { sp: 'Minh', fr: 'Tu as raison. Et mon vieux téléphone ? Je suis d’accord avec Léa : c’est le téléphone le plus lourd du monde !', en: 'You’re right. And my old phone? I agree with Léa: it’s the heaviest phone in the world!', vi: 'Cậu nói đúng. Còn cái điện thoại cũ á? Tớ đồng ý với Léa: nó là cái điện thoại nặng nhất thế giới!' }],
          glossary: [['Pas mal !', L('Not bad!', 'Khá đấy!')], ['le plus important', L('the most important thing', 'điều quan trọng nhất')]] },
        mcq('w18d06-l-q1', 'listening', 'comparisons', L('How does the new phone compare with the old one?', 'Điện thoại mới so với cái cũ thế nào?'), ['Lighter and much faster', 'Heavier but faster', 'The same'], 0, L('plus léger… beaucoup plus rapide.', 'plus léger… beaucoup plus rapide.'), { optionsVi: ['Nhẹ hơn và nhanh hơn nhiều', 'Nặng hơn nhưng nhanh hơn', 'Như nhau'] }),
        mcq('w18d06-l-q2', 'listening', 'comparisons', L('What is a little smaller than on the other model?', 'Cái gì hơi nhỏ hơn so với mẫu kia?'), ['The price', 'The screen', 'The camera'], 1, L('l’écran… un peu moins grand.', 'l’écran… un peu moins grand.'), { optionsVi: ['Giá', 'Màn hình', 'Camera'] }),
        mcq('w18d06-l-q3', 'listening', 'opinions', L('For Hugo, what is the most important thing?', 'Với Hugo, điều quan trọng nhất là gì?'), ['The screen', 'The camera', 'The price'], 2, L('Le plus important, c’est le prix !', 'Le plus important, c’est le prix !'), { optionsVi: ['Màn hình', 'Camera', 'Giá'] }),
        mcq('w18d06-l-q4', 'listening', 'comparisons', L('Listen. plus, moins or aussi?', 'Nghe. plus, moins hay aussi?'), ['plus', 'moins', 'aussi'], 2, L('aussi bonne que: as good as.', 'aussi bonne que: tốt ngang nhau.'), { audio: 'La photo est aussi bonne que sur l’autre modèle.' }),
        dictation('w18d06-l-dict1', 'Ce modèle est meilleur et moins cher.', L('meilleur (bon) + moins cher.', 'meilleur (bon) + moins cher.')),
      ],
    },
    {
      id: 'w18d06-read', type: 'reading', skill: 'reading', minutes: { 45: 8, 60: 10 }, outcomes: ['o-w18-skills'],
      title: L('Reading check', 'Kiểm tra đọc'),
      steps: [
        { id: 'w18d06-r-text', kind: 'reading', heading: L('Yuki’s email to Mei', 'Email của Yuki gửi Mei'), words: 98, origin: 'original',
          intro: L('Yuki has chosen her room and writes to Mei (in French, for practice!).', 'Yuki đã chọn được phòng và viết cho Mei (bằng tiếng Pháp, để luyện tập!).'),
          paras: [
            'Chère Mei,',
            '{{Ça y est|a-cayest}} : j’ai choisi la chambre de la Croix-Rousse — dans une autre rue, pas loin de chez toi ! Le studio de la Part-Dieu était plus moderne, mais la chambre coûte 200 € de moins, et les colocataires ont l’air très sympas.',
            'La Croix-Rousse a l’air plus vivante que mon quartier de Tokyo, mais moins bruyante — c’est bizarre, non ? Et le marché du samedi est, à ton avis, le meilleur de la ville ?',
            'J’arrive le 3 mars. À mon avis, c’est le début de la meilleure année de ma vie !',
            'À bientôt, Yuki'],
          annotations: {
            'a-cayest': { fr: 'Ça y est', en: 'That’s it, it’s done', vi: 'Xong rồi, vậy là xong', note: null } } },
        mcq('w18d06-r-q1', 'reading', 'comparisons', L('Why did Yuki choose the room over the studio?', 'Vì sao Yuki chọn căn phòng thay vì studio?'), ['It is more modern', 'It costs 200 € less and the flatmates seem nice', 'It is nearer the station'], 1, L('200 € de moins… les colocataires ont l’air très sympas.', '200 € de moins… les colocataires ont l’air très sympas.'), { optionsVi: ['Nó hiện đại hơn', 'Rẻ hơn 200 € và bạn cùng nhà có vẻ dễ mến', 'Gần nhà ga hơn'] }),
        mcq('w18d06-r-q2', 'reading', 'comparisons', L('How does Yuki compare the Croix-Rousse with her Tokyo neighbourhood?', 'Yuki so sánh Croix-Rousse với khu phố Tokyo của mình thế nào?'), ['Livelier but less noisy', 'Noisier and livelier', 'Quieter and less lively'], 0, L('plus vivante… mais moins bruyante.', 'plus vivante… mais moins bruyante.'), { optionsVi: ['Nhộn nhịp hơn nhưng đỡ ồn hơn', 'Ồn hơn và nhộn nhịp hơn', 'Yên tĩnh hơn và kém nhộn nhịp hơn'] }),
        mcq('w18d06-r-q3', 'reading', 'opinions', L('« Les colocataires ont l’air très sympas » means they…', '« Les colocataires ont l’air très sympas » nghĩa là họ…'), ['are certainly nice', 'seem nice', 'are not nice'], 1, L('avoir l’air = to seem.', 'avoir l’air = trông có vẻ.'), { optionsVi: ['chắc chắn dễ mến', 'có vẻ dễ mến', 'không dễ mến'] }),
        mcq('w18d06-r-q4', 'reading', 'comparisons', L('When does Yuki arrive?', 'Khi nào Yuki đến?'), ['On 3 March', 'On 13 March', 'Next week'], 0, L('J’arrive le 3 mars.', 'J’arrive le 3 mars.'), { optionsVi: ['Ngày 3 tháng ba', 'Ngày 13 tháng ba', 'Tuần sau'] }),
      ],
    },
    {
      id: 'w18d06-produce', type: 'production', skill: 'writing', minutes: { 45: 10, 60: 14 }, outcomes: ['o-w18-skills'],
      title: L('Writing and speaking check', 'Kiểm tra viết và nói'),
      steps: [
        { id: 'w18d06-w1', kind: 'write', skill: 'writing',
          prompt: L('A friend hesitates between two things you know well (two cities, two cafés, two phones…). Write your advice (50–70 words): compare them (plus / moins / aussi … que), give one quantity (plus de / moins de), name the best one (le meilleur / la meilleure), and give your opinion (à mon avis).', 'Một người bạn phân vân giữa hai thứ bạn biết rõ (hai thành phố, hai quán cà phê, hai chiếc điện thoại…). Viết lời khuyên của bạn (50–70 từ): so sánh (plus / moins / aussi … que), nêu một số lượng (plus de / moins de), gọi tên cái tốt nhất (le meilleur / la meilleure), và nêu ý kiến (à mon avis).'),
          model: 'Les deux cafés ? Voici mon avis ! Le Café du Pont est plus moderne, mais il y a plus de monde et c’est moins tranquille. Le petit café de la place est aussi bon et moins cher — et, à mon avis, c’est l’endroit le plus agréable du quartier. Pour travailler, c’est le meilleur choix !',
          hints: [{ re: '(?<![a-zà-ÿœ])(plus|moins|aussi) [a-zéèêâîôç]+(?![a-zà-ÿœ])', label: L('A comparison.', 'Đã có so sánh.'), miss: L('Compare: plus moderne, moins cher…', 'So sánh: plus moderne, moins cher…') },
            { re: '(?<![a-zà-ÿœ])(plus|moins|autant) de [a-zéèêâîôç]+', label: L('A quantity.', 'Đã có số lượng.'), miss: L('Add plus de / moins de + noun.', 'Thêm plus de / moins de + danh từ.') },
            { re: '(?<![a-zà-ÿœ])(le |la |les )?meilleure?s?(?![a-zà-ÿœ])', label: L('The best one.', 'Đã có cái tốt nhất.'), miss: L('Name the best: le meilleur…', 'Gọi tên cái tốt nhất: le meilleur…') },
            { re: "(?<![a-zà-ÿœ])à (mon|ton) avis(?![a-zà-ÿœ])", label: L('An opinion.', 'Đã có ý kiến.'), miss: L('Give your opinion: à mon avis…', 'Nêu ý kiến: à mon avis…') }],
          checklist: [L('Adjectives agree; bon → meilleur.', 'Tính từ hòa hợp; bon → meilleur.'), L('plus de + noun for quantities.', 'plus de + danh từ cho số lượng.'), L('50 to 70 words.', 'Từ 50 đến 70 từ.')] },
        { id: 'w18d06-s1', kind: 'speak', skill: 'speaking',
          prompt: L('Answer aloud: which do you prefer, mornings or evenings? Compare them and give your opinion.', 'Trả lời thành tiếng: bạn thích buổi sáng hay buổi tối hơn? So sánh và nêu ý kiến.'),
          question: 'Tu préfères le matin ou le soir ?', reference: 'Je préfère le soir : c’est plus calme, et je travaille mieux. Le matin, je suis moins rapide que tout le monde ! À mon avis, les meilleures idées arrivent la nuit.' },
        { id: 'w18d06-s2', kind: 'speak', skill: 'speaking', optional45: true,
          prompt: L('Your friend says: « Le football est plus intéressant que le cinéma. » React: agree or disagree politely, with one comparison.', 'Bạn của bạn nói: « Le football est plus intéressant que le cinéma. » Hãy phản ứng: đồng ý hoặc phản đối lịch sự, kèm một so sánh.'),
          question: 'Le football est plus intéressant que le cinéma, non ?', reference: 'Je ne suis pas d’accord ! C’est vrai, un match est plus vivant, mais au cinéma, les histoires sont meilleures. Et le cinéma est moins cher qu’un billet de match !' },
      ],
    },
    {
      id: 'w18d06-check', type: 'consolidation', skill: 'review', minutes: { 45: 8, 60: 11 }, outcomes: ['o-w18-grammar', 'o-w18-skills'],
      title: L('Weekly check', 'Kiểm tra tuần'),
      steps: [
        info('w18d06-c-intro', L('Your week 18 self-check', 'Tự kiểm tra tuần 18'), [
          { t: 'p', text: L('Ten questions on this week. Aim for at least eight correct. This is a self-check for practice, not an official or scored test; review any lesson where you miss more than one question.', 'Mười câu hỏi về tuần này. Hãy cố gắng đúng ít nhất tám câu. Đây là bài tự kiểm tra để luyện tập, không phải bài thi chính thức hay có chấm điểm; hãy ôn lại bài học nào bạn sai nhiều hơn một câu.') },
        ]),
        mcq('w18d06-c1', 'grammar', 'comparisons', L('Hoa (16 ans) est … jeune que Minh (20 ans).', 'Hoa (16 tuổi) … jeune que Minh (20 tuổi).'), ['plus', 'moins', 'aussi'], 0, L('16 < 20: plus jeune.', '16 < 20: plus jeune.')),
        mcq('w18d06-c2', 'grammar', 'comparisons', L('Ce plat est … que l’autre. (bon +)', 'Ce plat est … que l’autre. (bon +)'), ['mieux', 'meilleur', 'plus bon'], 1, L('bon → meilleur.', 'bon → meilleur.')),
        text('w18d06-c3', 'grammar', 'comparisons', L('Complete: Il y a plus ___ monde le samedi.', 'Hoàn thành: Il y a plus ___ monde le samedi.'), ['de'], L('plus de + noun.', 'plus de + danh từ.'), { frame: 'Il y a plus ___ monde le samedi.' }),
        mcq('w18d06-c4', 'grammar', 'comparisons', L('C’est … haute colline de la ville.', 'C’est … haute colline de la ville.'), ['la plus', 'plus', 'le plus'], 0, L('la colline → la plus haute.', 'la colline → la plus haute.')),
        mcq('w18d06-c5', 'grammar', 'comparisons', L('Je dors … quand il fait froid. (bien +)', 'Je dors … quand il fait froid. (bien +)'), ['meilleur', 'plus bien', 'mieux'], 2, L('With a verb: mieux.', 'Với động từ: mieux.')),
        mcq('w18d06-c6', 'listening', 'comparisons', L('Listen. Which is cheaper?', 'Nghe. Cái nào rẻ hơn?'), ['Model A', 'Model B', 'They cost the same'], 1, L('Le modèle B coûte 100 € de moins.', 'Le modèle B coûte 100 € de moins.'), { audio: 'Le modèle B coûte cent euros de moins que le modèle A.', optionsVi: ['Mẫu A', 'Mẫu B', 'Giá bằng nhau'] }),
        mcq('w18d06-c7', 'grammar', 'opinions', L('« Le train est plus agréable que l’avion. » You agree:', '« Le train est plus agréable que l’avion. » Bạn đồng ý:'), ['Tu as tort.', 'Tu as raison.', 'Moi non plus.'], 1, L('tu as raison = you’re right.', 'tu as raison = bạn nói đúng.')),
        text('w18d06-c8', 'grammar', 'opinions', L('Complete: À mon ___, c’est le meilleur quartier.', 'Hoàn thành: À mon ___, c’est le meilleur quartier.'), ['avis'], L('à mon avis.', 'à mon avis.'), { frame: 'À mon ___, c’est le meilleur quartier.' }),
        mcq('w18d06-c9', 'listening', 'comparisons', L('Listen. plus [ply], [plyz] or [plys]?', 'Nghe. plus đọc [ply], [plyz] hay [plys]?'), ['[ply]', '[plyz]', '[plys]'], 1, L('plus âgée: the liaison [plyz].', 'plus âgée: nối âm [plyz].'), { audio: 'Ma sœur est plus âgée que moi.' }),
        mcq('w18d06-c10', 'grammar', 'comparisons', L('Lyon a … de motos que Hanoï.', 'Lyon a … de motos que Hanoï.'), ['aussi', 'moins', 'plus que'], 1, L('Far fewer motorbikes: moins de.', 'Ít xe máy hơn nhiều: moins de.')),
      ],
    },
  ],
};

day.provenance.created = '2026-11-30';

day.provenance.created = '2026-11-30';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-11-30', by: 'Claude (AI acting as French teacher) + automated QA', notes: "Summary-table rule cells were being spell-checked as French; made bilingual, and a missing French space before a semicolon avoided. terrasse and hésiter (untaught) removed from the model; Ça y est annotated. Yuki's room is in another street of the Croix-Rousse, so it does not clash with Mei's full flat-share." };

require('./_culture')(day);
module.exports = day;
