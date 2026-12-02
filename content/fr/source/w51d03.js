// Week 51 · Day 3 — DELF B2 preparation, reading: reading a short document as the starting point of the oral (the manual's « document déclencheur ») — find the theme, then turn it into a problématique (Ce document soulève la question de… ; Il pose le problème de… ; nominalisation of the question). Two practice documents. Culture: the Climats of the Burgundy vineyard and the hillsides, houses and cellars of Champagne, both inscribed on UNESCO's World Heritage list in 2015; the legend of Dom Pérignon, the Benedictine monk of Hautvillers often wrongly credited with « inventing » champagne. Story: Wednesday 13 October, evening class: Mme Dubois hands out two documents. DELF facts: docs/DELF_B2_FACTS.md. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-vignoble', fr: 'vignoble', pos: 'noun', gender: 'm', article: 'le', plural: 'vignobles', ipa: 'vi.ɲɔbl', en: 'vineyard, wine-growing area', vi: 'vùng trồng nho, vườn nho',
    ex: { fr: 'Les Climats du vignoble de Bourgogne sont inscrits à l’UNESCO.', en: 'The Climats of the Burgundy vineyard are on the UNESCO list.', vi: 'Các Climats của vùng trồng nho Bourgogne được UNESCO ghi danh.' }, note: L('la vigne = the vine (the plant).', 'la vigne = cây nho.') },
  { id: 'v-vigne', fr: 'vigne', pos: 'noun', gender: 'f', article: 'la', plural: 'vignes', ipa: 'viɲ', en: 'vine; a plot of vines', vi: 'cây nho; ruộng nho',
    ex: { fr: 'Les vignes couvrent les collines.', en: 'The vines cover the hills.', vi: 'Những ruộng nho phủ kín các ngọn đồi.' }, note: null },
  { id: 'v-moine', fr: 'moine', pos: 'noun', gender: 'm', article: 'le', plural: 'moines', ipa: 'mwan', en: 'monk', vi: 'thầy tu, tu sĩ',
    ex: { fr: 'Dom Pérignon était un moine bénédictin.', en: 'Dom Pérignon was a Benedictine monk.', vi: 'Dom Pérignon là một tu sĩ dòng Biển Đức.' }, note: null },
  { id: 'v-bulle', fr: 'bulle', pos: 'noun', gender: 'f', article: 'la', plural: 'bulles', ipa: 'byl', en: 'bubble', vi: 'bọt, bong bóng',
    ex: { fr: 'Le champagne est célèbre pour ses bulles.', en: 'Champagne is famous for its bubbles.', vi: 'Rượu champagne nổi tiếng nhờ bọt khí.' }, note: null },
  { id: 'v-mythe', fr: 'mythe', pos: 'noun', gender: 'm', article: 'le', plural: 'mythes', ipa: 'mit', en: 'myth', vi: 'huyền thoại, chuyện hoang đường',
    ex: { fr: 'C’est un mythe, pas un fait historique.', en: 'It’s a myth, not a historical fact.', vi: 'Đó là một huyền thoại, không phải sự thật lịch sử.' }, note: null },
];

const day = {
  ...meta(51, 3, 'b2', L('From a document to a question — vineyards', 'Từ tài liệu đến vấn đề — những vùng nho')),
  prerequisites: ['fr-delf-b2-w51-d02'],
  outcomes: [
    { id: 'o-problematique', ...L('Read a short document, find its theme and turn it into a problématique.', 'Đọc một tài liệu ngắn, tìm chủ đề và biến nó thành một vấn đề cần bàn.') },
    { id: 'o-lire-vite', ...L('Read two short texts against the clock and answer in the order of the text.', 'Đọc hai văn bản ngắn có tính giờ và trả lời theo thứ tự văn bản.') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w51d03-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 5, 60: 7 }, outcomes: ['o-lire-vite'],
      title: L('New words: vines and legends', 'Từ mới: nho và huyền thoại'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w51d03-v-match', 'vocabulary', 'food', L('Match each word with its meaning.', 'Nối mỗi từ với nghĩa của nó.'),
          [['le vignoble', L('vineyard', 'vùng trồng nho')], ['la vigne', L('vine', 'cây nho')], ['le moine', L('monk', 'tu sĩ')], ['la bulle', L('bubble', 'bọt')], ['le mythe', L('myth', 'huyền thoại')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
      ],
    },
    {
      id: 'w51d03-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 8, 60: 10 }, outcomes: ['o-problematique'],
      title: L('From theme to problématique', 'Từ chủ đề đến vấn đề'),
      grammarTopic: { id: 'g-problematique', level: 'b2', title: L('From the theme of a document to a problématique: Ce document traite de… ; Il soulève la question de… ; Il pose le problème de… + noun (nominalisation); a problématique is a real question with several possible answers (Faut-il… ? Peut-on… ? Dans quelle mesure… ?)', 'Từ chủ đề của tài liệu đến vấn đề: Ce document traite de… ; Il soulève la question de… ; Il pose le problème de… + danh từ (danh từ hóa); một vấn đề là câu hỏi thật sự có nhiều câu trả lời (Faut-il… ? Peut-on… ? Dans quelle mesure… ?)') },
      steps: [
        info('w51d03-g-i1', L('Theme, then question', 'Chủ đề, rồi câu hỏi'), [
          { t: 'table', head: [L('Step', 'Bước'), L('Phrase', 'Cách nói'), L('Example', 'Ví dụ')], rows: [
            [L('the theme', 'chủ đề'), 'Ce document traite de…', 'Ce document traite de l’inscription des vignobles à l’UNESCO.'],
            [L('the question raised', 'câu hỏi được đặt ra'), 'Il soulève la question de… · Il pose le problème de…', 'Il pose le problème de la protection des paysages.'],
            [L('the problématique', 'vấn đề cần bàn'), 'Faut-il… ? · Peut-on… ? · Dans quelle mesure… ?', 'Dans quelle mesure faut-il protéger un paysage agricole ?']] },
          { t: 'p', text: L('During the preparation, the manual advises reading the document carefully, underlining the key words and identifying its problématique. A good problématique has several possible answers: « Le champagne est-il français ? » is not one; « Faut-il croire les légendes qui font vendre un produit ? » is.', 'Trong lúc chuẩn bị, sổ tay khuyên đọc kỹ tài liệu, gạch dưới các từ khóa và xác định vấn đề của nó. Một vấn đề tốt có nhiều câu trả lời khả dĩ: « Le champagne est-il français ? » không phải là vấn đề; « Faut-il croire les légendes qui font vendre un produit ? » mới là vấn đề.') },
        ]),
        mcq('w51d03-g-e1', 'grammar', 'presentations', L('Which is a real problématique?', 'Câu nào là một vấn đề cần bàn thực sự?'), ['Où se trouve la Bourgogne ?', 'Dans quelle mesure le tourisme menace-t-il les vignobles ?', 'Quand le champagne a-t-il été inscrit ?'], 1, L('Several possible answers: a debate is possible.', 'Có nhiều câu trả lời khả dĩ: có thể tranh luận.')),
        text('w51d03-g-e2', 'grammar', 'nominalisation', L('Nominalise: « protéger les paysages » → « la ___ des paysages »', 'Danh từ hóa: « protéger les paysages » → « la ___ des paysages »'), ['protection'], L('protéger → la protection.', 'protéger → la protection.'), { frame: 'la ___ des paysages' }),
        mcq('w51d03-g-e3', 'grammar', 'presentations', L('« Ce document … la question du tourisme de masse. »', '« Ce document … la question du tourisme de masse. »'), ['pose de', 'dit', 'soulève'], 2, L('soulever une question; poser le problème de; traiter de + topic.', 'soulever une question; poser le problème de; traiter de + chủ đề.')),
        order('w51d03-g-e4', 'grammar', 'presentations', L('Put the start of an oral presentation in order.', 'Sắp xếp phần mở đầu của bài trình bày nói.'),
          ['Ce document traite des vignobles de Bourgogne.', 'Il pose le problème de la protection des paysages.', 'Dans quelle mesure faut-il les protéger ?'], L('Theme → question raised → problématique.', 'Chủ đề → câu hỏi được đặt ra → vấn đề.'), ['Dans quelle mesure faut-il les protéger ?', 'Ce document traite des vignobles de Bourgogne.', 'Il pose le problème de la protection des paysages.']),
      ],
    },
    {
      id: 'w51d03-read', type: 'reading', skill: 'reading', minutes: { 45: 20, 60: 27 }, outcomes: ['o-lire-vite', 'o-problematique'],
      title: L('Reading: two documents to start a talk', 'Đọc: hai tài liệu để mở đầu bài nói'),
      steps: [
        info('w51d03-r-i1', L('Wednesday 13 October, evening class', 'Thứ tư, ngày 13 tháng mười, buổi học tối'), [
          { t: 'p', text: L('Mme Dubois hands out two short documents: « Read the questions first, then the texts. Ten minutes for each. Then find the problématique. » Practice texts written for this course, not official papers.', 'Cô Dubois phát hai tài liệu ngắn: « Đọc câu hỏi trước, rồi đến văn bản. Mười phút cho mỗi bài. Sau đó tìm vấn đề. » Văn bản luyện tập viết cho khóa học này, không phải đề thi chính thức.') },
        ]),
        { id: 'w51d03-r-text1', kind: 'reading', heading: L('Document 1 — « Les Climats, une mosaïque de vignes »', 'Tài liệu 1 — « Les Climats, một bức khảm của những ruộng nho »'), words: 86, origin: 'original',
          intro: L('A magazine article.', 'Một bài báo tạp chí.'),
          paras: [
            'En Bourgogne, on ne parle pas seulement de vignobles, mais de « climats ». Un climat est une {{parcelle|a-parcelle}} de vigne précisément {{délimitée|a-delimite}}, avec son sol, son exposition et son nom, parfois depuis le Moyen Âge.',
            'En 2015, l’UNESCO a inscrit les Climats du vignoble de Bourgogne sur la liste du patrimoine mondial. La même année, les {{coteaux|a-coteau}}, maisons et caves de Champagne ont été inscrits eux aussi.',
            'Cette reconnaissance attire des visiteurs. Mais certains {{vignerons|a-vigneron}} s’inquiètent : comment accueillir les touristes sans transformer les villages en décor ?'],
          annotations: {
            'a-parcelle': { fr: 'une parcelle', en: 'a plot (of land)', vi: 'một mảnh đất, một thửa', note: null },
            'a-delimite': { fr: 'délimité', en: 'marked out, with fixed limits', vi: 'được phân định ranh giới', note: null },
            'a-vigneron': { fr: 'un vigneron', en: 'a winegrower', vi: 'người trồng nho làm rượu', note: null },
            'a-coteau': { fr: 'un coteau', en: 'a hillside (often with vines)', vi: 'sườn đồi (thường trồng nho)', note: null } } },
        mcq('w51d03-r-q1', 'reading', 'culture', L('1. In Burgundy, a « climat » is…', '1. Ở Bourgogne, một « climat » là…'), ['the weather of the year', 'a precisely delimited plot of vines with its own name', 'a type of wine glass'], 1, L('Paragraph 1: « une parcelle de vigne précisément {{délimitée|a-delimite}} ».', 'Đoạn 1: « une parcelle de vigne précisément {{délimitée|a-delimite}} ».'), { optionsVi: ['thời tiết trong năm', 'một thửa nho được phân định chính xác, có tên riêng', 'một loại ly rượu'] }),
        text('w51d03-r-q2', 'reading', 'culture', L('2. In which year were the Climats inscribed by UNESCO? (number)', '2. Các Climats được UNESCO ghi danh năm nào? (số)'), ['2015', 'en 2015'], L('Paragraph 2.', 'Đoạn 2.'), { frame: '___' }),
        mcq('w51d03-r-q3', 'reading', 'culture', L('3. What else was inscribed the same year?', '3. Cái gì khác cũng được ghi danh cùng năm?'), ['the hillsides, houses and cellars of Champagne', 'the château de Chambord', 'the Pont du Gard'], 0, L('« les coteaux, maisons et caves de Champagne ».', '« les coteaux, maisons et caves de Champagne » (các sườn đồi, nhà rượu và hầm rượu vùng Champagne).'), { optionsVi: ['các sườn đồi, nhà rượu và hầm rượu vùng Champagne', 'lâu đài Chambord', 'cầu Pont du Gard'] }),
        mcq('w51d03-r-q4', 'reading', 'critical-reading', L('4. What problem does the last paragraph raise?', '4. Đoạn cuối đặt ra vấn đề gì?'), ['how to welcome tourists without turning villages into a stage set', 'how to make more wine', 'how to change the names of the climats'], 0, L('« sans transformer les villages en décor »: the problématique of the document.', '« sans transformer les villages en décor »: vấn đề của tài liệu.'), { optionsVi: ['làm sao đón khách du lịch mà không biến làng thành sân khấu', 'làm sao làm ra nhiều rượu hơn', 'làm sao đổi tên các climat'] }),
        { id: 'w51d03-r-text2', kind: 'reading', heading: L('Document 2 — « Dom Pérignon n’a pas inventé le champagne »', 'Tài liệu 2 — « Dom Pérignon không phát minh ra champagne »'), words: 95, origin: 'original',
          intro: L('A short history column.', 'Một chuyên mục lịch sử ngắn.'),
          paras: [
            'On raconte qu’un moine, Dom Pérignon, aurait inventé le champagne à l’abbaye d’Hautvillers, à la fin du XVIIe siècle, en {{s’écriant|a-secrier}} : « Venez vite, je bois des étoiles ! »',
            'C’est une belle histoire, mais les {{historiens|a-historien}} la considèrent comme un mythe. Dom Pérignon a sans doute amélioré la qualité des vins de l’abbaye, notamment en {{assemblant|a-assembler}} des {{raisins|a-raisin}} de plusieurs vignes. En revanche, les bulles n’ont pas été « inventées » par un seul homme.',
            'Pourquoi cette légende dure-t-elle ? Peut-être parce qu’une histoire simple fait mieux vendre qu’une longue évolution.'],
          annotations: {
            'a-secrier': { fr: 's’écrier', en: 'to exclaim', vi: 'thốt lên', note: null },
            'a-assembler': { fr: 'assembler', en: 'to blend (wines, grapes)', vi: 'pha trộn (rượu, nho)', note: null },
            'a-raisin': { fr: 'le raisin', en: 'grapes (not raisins!)', vi: 'quả nho (không phải nho khô!)', note: null },
            'a-historien': { fr: 'un historien', en: 'a historian', vi: 'nhà sử học', note: null } } },
        mcq('w51d03-r-q5', 'reading', 'certainty', L('5. « Dom Pérignon aurait inventé le champagne » — the conditionnel shows that…', '5. « Dom Pérignon aurait inventé le champagne » — thức điều kiện cho thấy…'), ['the information is reported, not confirmed', 'it is a proven fact', 'it will happen in the future'], 0, L('Conditionnel of reported information (week 46).', 'Thức điều kiện cho thông tin được thuật lại (tuần 46).'), { optionsVi: ['thông tin được thuật lại, chưa được xác nhận', 'đó là sự thật đã được chứng minh', 'điều đó sẽ xảy ra trong tương lai'] }),
        mcq('w51d03-r-q6', 'reading', 'culture', L('6. According to the text, what did Dom Pérignon probably do?', '6. Theo văn bản, Dom Pérignon có lẽ đã làm gì?'), ['He invented the bubbles', 'He improved the abbey’s wines, notably by blending grapes from several vines', 'He founded the abbey'], 1, L('« a sans doute amélioré… en assemblant… ».', '« a sans doute amélioré… en assemblant… » (có lẽ đã cải thiện… bằng cách pha trộn…).'), { optionsVi: ['Ông phát minh ra bọt khí', 'Ông cải thiện rượu của tu viện, nhất là bằng cách pha trộn nho từ nhiều ruộng', 'Ông thành lập tu viện'] }),
        text('w51d03-r-q7', 'reading', 'critical-reading', L('7. How do historians describe the story? (one word from paragraph 2)', '7. Các nhà sử học mô tả câu chuyện thế nào? (một từ trong đoạn 2)'), ['mythe', 'un mythe', 'comme un mythe'], L('« les historiens la considèrent comme un mythe ».', '« les historiens la considèrent comme un mythe ».'), { frame: '___' }),
        mcq('w51d03-r-q8', 'reading', 'critical-reading', L('8. Which problématique fits Document 2 best?', '8. Vấn đề nào phù hợp nhất với tài liệu 2?'), ['Le champagne a-t-il des bulles ?', 'Faut-il croire les légendes qui aident à vendre un produit ?', 'Où se trouve Hautvillers ?'], 1, L('A real question with several possible answers, built on the last paragraph.', 'Một câu hỏi thực sự có nhiều câu trả lời, dựa trên đoạn cuối.')),
      ],
    },
    {
      id: 'w51d03-produce', type: 'production', skill: 'writing', minutes: { 45: 7, 60: 9 }, outcomes: ['o-problematique'],
      title: L('Writing: prepare your oral introduction', 'Viết: chuẩn bị phần mở đầu bài nói'),
      steps: [
        { id: 'w51d03-w1', kind: 'write', skill: 'writing',
          prompt: L('Choose one of the two documents. In 30–50 words, write the start of your oral: the theme (Ce document traite de…), the question it raises (Il pose le problème de… / Il soulève la question de…) and your problématique as a question.', 'Chọn một trong hai tài liệu. Trong 30–50 từ, viết phần mở đầu bài nói: chủ đề (Ce document traite de…), câu hỏi được đặt ra (Il pose le problème de… / Il soulève la question de…) và vấn đề của bạn dưới dạng câu hỏi.'),
          model: 'Ce document traite de la légende de Dom Pérignon, un moine qui aurait inventé le champagne. Il soulève la question du rôle des légendes dans le commerce. Faut-il croire les belles histoires qui aident à vendre un produit ?',
          hints: [{ re: "(?<![a-zà-ÿœ])((ce|le|cet|l[’'])\\s?(document|texte|article|doc) (traite|parle|présente|porte|évoque|aborde)|il s[’']agit)", label: L('The theme.', 'Chủ đề.'), miss: L('Start with Ce document traite de…', 'Bắt đầu bằng Ce document traite de…') },
            { re: "(?<![a-zà-ÿœ])(soul[eè]v|pos)[a-zà-ÿ]*( [a-zà-ÿ]+)? (la|le|une|un) (question|problème)", label: L('The question raised.', 'Câu hỏi được đặt ra.'), miss: L('Add Il pose le problème de… / Il soulève la question de…', 'Thêm Il pose le problème de… / Il soulève la question de…') },
            { re: "\\?", label: L('The problématique as a question.', 'Vấn đề dưới dạng câu hỏi.'), miss: L('End with a real question: Faut-il… ? Dans quelle mesure… ?', 'Kết thúc bằng một câu hỏi thực sự: Faut-il… ? Dans quelle mesure… ?') }],
          checklist: [L('Theme → question raised → problématique.', 'Chủ đề → câu hỏi được đặt ra → vấn đề.'), L('A question with several possible answers.', 'Một câu hỏi có nhiều câu trả lời khả dĩ.'), L('30–50 words.', '30–50 từ.')] },
      ],
    },
    {
      id: 'w51d03-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 5, 60: 7 }, outcomes: ['o-problematique'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        mcq('w51d03-c1', 'grammar', 'presentations', L('« Ce document traite … vignobles de Bourgogne. »', '« Ce document traite … vignobles de Bourgogne. »'), ['des', 'les', 'aux'], 0, L('traiter de + les = des.', 'traiter de + les = des.')),
        mcq('w51d03-c2', 'vocabulary', 'culture', L('Dom Pérignon was…', 'Dom Pérignon là…'), ['a Benedictine monk of the abbey of Hautvillers', 'a king of France', 'the inventor of the bubbles'], 0, L('A monk; the « invention » is a legend.', 'Một tu sĩ; « phát minh » chỉ là truyền thuyết.'), { optionsVi: ['một tu sĩ dòng Biển Đức ở tu viện Hautvillers', 'một vị vua nước Pháp', 'người phát minh ra bọt khí'] }),
        mcq('w51d03-c3', 'grammar', 'exams', L('During the 30 minutes of preparation for the oral, the manual advises you to…', 'Trong 30 phút chuẩn bị cho bài thi nói, sổ tay khuyên bạn…'), ['write your whole talk in long sentences', 'underline the key words and identify the problématique', 'read nothing'], 1, L('« je souligne les mots clés et je repère la problématique du document ».', '« je souligne les mots clés et je repère la problématique du document ».'), { optionsVi: ['viết toàn bộ bài nói bằng câu dài', 'gạch dưới từ khóa và xác định vấn đề', 'không đọc gì cả'] }),
        mcq('w51d03-c4', 'grammar', 'debate', L('Review (Tuesday): « Pas tout à fait » is…', 'Ôn (thứ Ba): « Pas tout à fait » là…'), ['a nuance', 'a total refusal', 'a greeting'], 0, L('Not quite.', 'Không hẳn.'), { optionsVi: ['một sắc thái', 'một sự từ chối hoàn toàn', 'một lời chào'] }),
      ],
    },
  ],
};

day.provenance.created = '2026-12-02';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-12-02', by: 'Claude (AI acting as French teacher) + automated QA', notes: "Day 3: from a document déclencheur to a problématique (Ce document traite de… ; Il pose le problème de… ; Dans quelle mesure… ?). Culture: the Climats of the Burgundy vineyard and the hillsides, houses and cellars of Champagne (UNESCO 2015); the legend of Dom Pérignon. Review: **« traite » was a second defensible answer** (traiter une question is grammatical) → replaced; the vocabulary example now names the inscribed property exactly (« les Climats du vignoble de Bourgogne »); seven untaught words annotated (délimité, vigneron, coteau, s'écrier, assembler, raisin — a false friend — historien); hints accept il s'agit de, évoque, aborde, and an adverb before « la question »; reading lengths corrected after counting." };

module.exports = day;
