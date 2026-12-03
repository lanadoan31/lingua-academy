// Week 49 · Day 4 — DELF B2 preparation, grammar and writing: the structure of an argumentative article — thèse, arguments, exemples, concession, conclusion — and the summary (résumé): keep the author's order, use your own words, about a quarter of the length, no opinion. Story: Thursday 30 September at the médiathèque, Linh and Yuki prepare the summary Mme Dubois asked for. Culture: Rose Bertin, « ministre des Modes » of Marie-Antoinette (eighteenth century); second-hand clothes and the debate on « la mode éphémère » (fast fashion). DELF facts: docs/DELF_B2_FACTS.md. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-seconde-main', fr: 'de seconde main', pos: 'expression', ipa: 'də sə.ɡɔ̃d mɛ̃', en: 'second-hand', vi: 'đã qua sử dụng',
    ex: { fr: 'J’achète mes vêtements de seconde main.', en: 'I buy my clothes second-hand.', vi: 'Tôi mua quần áo đã qua sử dụng.' }, note: L('The c of seconde is pronounced [ɡ].', 'Chữ c trong seconde đọc là [ɡ].') },
  { id: 'v-friperie', fr: 'friperie', pos: 'noun', gender: 'f', article: 'la', plural: 'friperies', ipa: 'fʁi.pʁi', en: 'second-hand clothes shop', vi: 'cửa hàng quần áo cũ',
    ex: { fr: 'Il y a trois friperies dans ma rue.', en: 'There are three second-hand clothes shops in my street.', vi: 'Phố tôi có ba cửa hàng quần áo cũ.' }, note: null },
  { id: 'v-ephemere', fr: 'éphémère', pos: 'adjective', ipa: 'e.fe.mɛʁ', en: 'short-lived', vi: 'chóng tàn, ngắn ngủi',
    ex: { fr: 'La mode éphémère pousse à acheter sans cesse.', en: 'Fast fashion pushes people to buy constantly.', vi: 'Thời trang nhanh thúc đẩy người ta mua sắm liên tục.' }, note: L('la mode éphémère = « fast fashion » (the English term is also used).', 'la mode éphémère = « fast fashion » (người Pháp cũng dùng từ tiếng Anh).') },
];

const day = {
  ...meta(49, 4, 'b2', L('Thesis, arguments, examples — and the summary', 'Luận điểm, lý lẽ, ví dụ — và bản tóm tắt')),
  prerequisites: ['fr-delf-b2-w49-d03'],
  outcomes: [
    { id: 'o-structure-texte', ...L('Find the thesis, arguments, examples and concession of an argumentative article.', 'Tìm luận điểm, lý lẽ, ví dụ và sự nhượng bộ trong một bài báo nghị luận.') },
    { id: 'o-resume', ...L('Write a faithful summary in your own words, without your opinion.', 'Viết một bản tóm tắt trung thành bằng lời của bạn, không kèm ý kiến riêng.') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w49d04-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 6, 60: 8 }, outcomes: ['o-structure-texte'],
      title: L('New words: second-hand and summaries', 'Từ mới: đồ cũ và bản tóm tắt'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w49d04-v-match', 'vocabulary', 'environment', L('Match each word with its meaning.', 'Nối mỗi từ với nghĩa của nó.'),
          [['résumer', L('to summarise', 'tóm tắt')], ['de seconde main', L('second-hand', 'đã qua sử dụng')], ['la friperie', L('second-hand clothes shop', 'cửa hàng quần áo cũ')], ['éphémère', L('short-lived', 'chóng tàn')], ['le gaspillage', L('waste', 'sự lãng phí')], ['l’idée principale', L('main idea', 'ý chính')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w49d04-v-e1', 'vocabulary', 'environment', L('How is the c of « seconde » pronounced?', 'Chữ c trong « seconde » đọc thế nào?'), ['[k]', '[ɡ]', '[s]'], 1, L('[sə.ɡɔ̃d].', '[sə.ɡɔ̃d].')),
      ],
    },
    {
      id: 'w49d04-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 13, 60: 17 }, outcomes: ['o-structure-texte', 'o-resume'],
      title: L('The skeleton of an argumentative text', 'Bộ khung của một văn bản nghị luận'),
      grammarTopic: { id: 'g-structure-resume', level: 'b2', title: L('Argumentative structure (thèse, arguments, exemples, concession, conclusion) and its signals; the summary: same order, own words, about a quarter of the length, no « je », no new ideas', 'Cấu trúc nghị luận (luận điểm, lý lẽ, ví dụ, nhượng bộ, kết luận) và các dấu hiệu; bản tóm tắt: giữ thứ tự, dùng lời của mình, khoảng một phần tư độ dài, không « je », không thêm ý mới') },
      steps: [
        info('w49d04-g-i1', L('Find the skeleton, then write the summary', 'Tìm bộ khung, rồi viết bản tóm tắt'), [
          { t: 'table', head: [L('Part', 'Phần'), L('Signals', 'Dấu hiệu')], rows: [
            [L('thesis', 'luận điểm'), L('the first or last paragraph; il faut, nous devons, à mon sens', 'đoạn đầu hoặc đoạn cuối; il faut, nous devons, à mon sens')],
            [L('arguments', 'lý lẽ'), 'd’abord · ensuite · de plus · en outre · enfin'],
            [L('examples', 'ví dụ'), 'par exemple · ainsi · comme le montre…'],
            [L('concession', 'nhượng bộ'), 'certes… mais · il est vrai que… cependant · bien que'],
            [L('conclusion', 'kết luận'), 'en définitive · bref · c’est pourquoi']] },
          { t: 'p', text: L('A summary keeps the author’s order and main ideas, in your own words, at about a quarter of the length (for a short text like today’s, up to a third), without « je », without your opinion and without examples unless they are essential. Week 46 taught the synthesis of two texts; a summary follows one text.', 'Bản tóm tắt giữ thứ tự và các ý chính của tác giả, bằng lời của bạn, khoảng một phần tư độ dài (với văn bản ngắn như bài hôm nay, có thể đến một phần ba), không dùng « je », không kèm ý kiến của bạn và không có ví dụ trừ khi chúng thiết yếu. Tuần 46 đã học tổng hợp hai văn bản; tóm tắt thì theo một văn bản.') },
          { t: 'mistakes', rows: [
            ['Dans ce texte, je pense que l’auteur a raison.', 'L’auteur affirme que…', L('No opinion in a summary.', 'Không nêu ý kiến trong bản tóm tắt.')],
            [L('(copying whole sentences)', '(chép nguyên câu)'), 'Reformuler : « la mode éphémère pollue » → « ce type de mode nuit à l’environnement »', L('Your own words, not the author’s sentences.', 'Bằng lời của bạn, không chép câu của tác giả.')]] },
        ]),
        mcq('w49d04-g-e1', 'grammar', 'argument', L('« Certes, ces vêtements sont bon marché ; mais ils durent peu. » This part of the text is…', '« Certes, ces vêtements sont bon marché ; mais ils durent peu. » Phần này của văn bản là…'), ['an example', 'the conclusion', 'a concession'], 2, L('certes… mais.', 'certes… mais.'), { optionsVi: ['một ví dụ', 'phần kết luận', 'một sự nhượng bộ'] }),
        mcq('w49d04-g-e2', 'grammar', 'summary', L('A summary of a 320-word article should be about…', 'Bản tóm tắt của một bài báo 320 từ nên dài khoảng…'), ['300 words', '80 words', '10 words'], 1, L('About a quarter of the length.', 'Khoảng một phần tư độ dài.'), { optionsVi: ['300 từ', '80 từ', '10 từ'] }),
        mcq('w49d04-g-e3', 'grammar', 'summary', L('Which sentence belongs in a summary?', 'Câu nào thuộc về một bản tóm tắt?'), ['Par exemple, mon pull coûte dix euros.', 'Moi, j’adore les friperies !', 'L’auteur estime que la mode éphémère gaspille des ressources.'], 2, L('The author as subject, own words, no opinion.', 'Tác giả làm chủ ngữ, lời của mình, không có ý kiến riêng.')),
        order('w49d04-g-e4', 'grammar', 'argument', L('Put the parts of the article in order.', 'Sắp xếp các phần của bài báo.'),
          ['Thèse : il faut ralentir.', 'D’abord, la planète…', 'Certes, c’est bon marché ; mais…', 'En définitive, achetons moins.'], L('Thesis → argument → concession → conclusion.', 'Luận điểm → lý lẽ → nhượng bộ → kết luận.'), ['Certes, c’est bon marché ; mais…', 'En définitive, achetons moins.', 'Thèse : il faut ralentir.', 'D’abord, la planète…']),
        text('w49d04-g-e5', 'grammar', 'summary', L('Reformulate in one word: « des vêtements qui ne durent pas longtemps » → « des vêtements ___ »', 'Diễn đạt lại bằng một từ: « những bộ quần áo không bền lâu » → « des vêtements ___ »'), ['éphémères'], L('éphémère, plural éphémères.', 'éphémère, số nhiều éphémères.'), { frame: 'des vêtements ___' }),
        mcq('w49d04-g-e6', 'grammar', 'connectors', L('Which connector adds a further argument?', 'Từ nối nào thêm một lý lẽ nữa?'), ['certes', 'en outre', 'bref'], 1, L('en outre = moreover.', 'en outre = hơn nữa.')),
        mcq('w49d04-g-e7', 'grammar', 'critical-reading', L('Review (Monday): « Le texte … que la mode a un coût caché. » (implies)', 'Ôn (thứ Hai): « Le texte … que la mode a un coût caché. » (ngụ ý)'), ['gaspille', 'résume', 'laisse entendre'], 2, L('laisser entendre que.', 'laisser entendre que.')),
      ],
    },
    {
      id: 'w49d04-read', type: 'reading', skill: 'reading', minutes: { 45: 8, 60: 10 }, outcomes: ['o-structure-texte'],
      title: L('Reading: an article to summarise', 'Đọc: một bài báo để tóm tắt'),
      steps: [
        { id: 'w49d04-r-text1', kind: 'reading', heading: L('Le Petit Journal de la Croix-Rousse — « Et si la mode ralentissait ? »', 'Le Petit Journal de la Croix-Rousse — « Nếu thời trang chậm lại thì sao? »'), words: 126, origin: 'original',
          intro: L('Thursday 30 September at the médiathèque. Mme Dubois’s homework: summarise this article in about 40 words (about a third: the text is short).', 'Thứ năm, ngày 30 tháng chín, ở thư viện. Bài tập của cô Dubois: tóm tắt bài báo này trong khoảng 40 từ (khoảng một phần ba: văn bản ngắn).'),
          paras: [
            'Au XVIIIe siècle, Rose Bertin, la {{marchande de modes|a-marchande-modes}} de Marie-Antoinette, était surnommée « la ministre des Modes ». À l’époque, une robe se transmettait, se réparait, se transformait. Aujourd’hui, nous achetons des vêtements que nous portons {{à peine|a-a-peine}}.',
            'Il faut {{ralentir|a-ralentir}}. D’abord, la mode éphémère gaspille des ressources : de l’eau, de l’énergie, du travail humain. En outre, elle nous rend moins {{attentifs|a-attentif}} à la qualité.',
            'Certes, ces vêtements bon marché permettent à chacun de s’habiller à la mode. Mais il existe d’autres solutions : les friperies, la seconde main, la réparation. Dans notre quartier, d’anciens ateliers de canuts accueillent aujourd’hui des créateurs qui fabriquent sur place.',
            'En définitive, acheter moins mais mieux, c’est retrouver le savoir-faire d’autrefois.'],
          annotations: {
            'a-marchande-modes': { fr: 'une marchande de modes', en: 'a fashion merchant (in the 18th century: she made and sold dresses’ trimmings, hats and accessories)', vi: 'người buôn bán thời trang (thế kỷ XVIII: làm và bán đồ trang trí váy, mũ và phụ kiện)', note: null },
            'a-ralentir': { fr: 'ralentir', en: 'to slow down', vi: 'chậm lại', note: null },
            'a-attentif': { fr: 'attentif à', en: 'attentive to', vi: 'chú ý đến', note: null },
            'a-a-peine': { fr: 'à peine', en: 'hardly, barely', vi: 'hầu như không', note: null } } },
        mcq('w49d04-r-q1', 'reading', 'argument', L('What is the author’s thesis?', 'Luận điểm của tác giả là gì?'), ['Fast fashion is good for everyone', 'We must slow down: buy less but better', 'Rose Bertin was a minister'], 1, L('« Il faut ralentir » + the conclusion.', '« Il faut ralentir » + phần kết luận.'), { optionsVi: ['Thời trang nhanh tốt cho mọi người', 'Chúng ta phải chậm lại: mua ít nhưng chất lượng hơn', 'Rose Bertin là một bộ trưởng'] }),
        mcq('w49d04-r-q2', 'reading', 'argument', L('« Certes, ces vêtements bon marché permettent à chacun de s’habiller à la mode. » This is…', '« Certes, ces vêtements bon marché permettent à chacun de s’habiller à la mode. » Đây là…'), ['a concession to the other side', 'the thesis', 'an example from the eighteenth century'], 0, L('certes… mais: the author grants a point.', 'certes… mais: tác giả công nhận một điểm.'), { optionsVi: ['một sự nhượng bộ với phía bên kia', 'luận điểm', 'một ví dụ từ thế kỷ XVIII'] }),
        mcq('w49d04-r-q3', 'reading', 'culture', L('Who was called « la ministre des Modes »?', 'Ai được gọi là « bộ trưởng Thời trang »?'), ['Rose Bertin, Marie-Antoinette’s fashion merchant', 'Marie-Antoinette herself', 'Coco Chanel'], 0, L('A nickname, not a real ministry.', 'Một biệt danh, không phải bộ thật.'), { optionsVi: ['Rose Bertin, người buôn bán thời trang của Marie-Antoinette', 'Chính Marie-Antoinette', 'Coco Chanel'] }),
        mcq('w49d04-r-q4', 'reading', 'critical-reading', L('Why does the author mention the old canut workshops?', 'Vì sao tác giả nhắc đến các xưởng dệt cũ của thợ dệt lụa?'), ['As a local example of the solution: designers who make things on site', 'To criticise the canuts', 'To sell an apartment'], 0, L('An example supporting the thesis.', 'Một ví dụ ủng hộ luận điểm.'), { optionsVi: ['Như một ví dụ địa phương cho giải pháp: các nhà thiết kế sản xuất tại chỗ', 'Để chỉ trích thợ dệt', 'Để bán một căn hộ'] }),
      ],
    },
    {
      id: 'w49d04-produce', type: 'production', skill: 'writing', minutes: { 45: 12, 60: 16 }, outcomes: ['o-resume'],
      title: L('Writing: your summary, then your opinion', 'Viết: bản tóm tắt, rồi ý kiến của bạn'),
      steps: [
        { id: 'w49d04-w1', kind: 'write', skill: 'writing',
          prompt: L('Part 1: summarise the article in 35–50 words (author’s order, your own words, no opinion). Part 2: give your opinion in 40–60 words, with a concession and an example.', 'Phần 1: tóm tắt bài báo trong 35–50 từ (giữ thứ tự của tác giả, lời của bạn, không có ý kiến riêng). Phần 2: nêu ý kiến của bạn trong 40–60 từ, có một sự nhượng bộ và một ví dụ.'),
          model: 'Résumé : Selon l’auteur, autrefois, on gardait longtemps ses vêtements ; aujourd’hui, on les jette vite. Il estime qu’il faut ralentir, car cette mode gaspille des ressources et fait oublier la qualité. Il reconnaît qu’elle est bon marché, mais propose la seconde main et la réparation.\n\nMon avis : Je partage en grande partie son point de vue. Il est vrai que tout le monde n’a pas les moyens d’acheter des vêtements chers ; cependant, une friperie coûte souvent moins cher qu’un grand magasin. Par exemple, mon manteau d’hiver vient d’une friperie de la Croix-Rousse.',
          hints: [{ re: "(?<![a-zà-ÿœ])(selon l[’']auteur|d[’']après l[’']auteur|pour l[’']auteur|l[’']auteur (estime|affirme|souligne|pense|reconna|montre|explique))", label: L('The author as subject.', 'Tác giả làm chủ ngữ.'), miss: L('Start the summary with selon l’auteur / l’auteur estime…', 'Bắt đầu bản tóm tắt với selon l’auteur / l’auteur estime…') },
            { re: "(?<![a-zà-ÿœ])(il est vrai qu|certes|bien qu|même si)", label: L('A concession in your opinion.', 'Một sự nhượng bộ trong ý kiến của bạn.'), miss: L('Concede: il est vrai que… cependant…', 'Nhượng bộ: il est vrai que… cependant…') },
            { re: "(?<![a-zà-ÿœ])(par exemple|ainsi,)", label: L('An example.', 'Một ví dụ.'), miss: L('Give an example: par exemple…', 'Đưa ví dụ: par exemple…') }],
          checklist: [L('Summary: no « je »; opinion: « je » welcome.', 'Tóm tắt: không « je »; ý kiến: có thể dùng « je ».'), L('35–50 + 40–60 words.', '35–50 + 40–60 từ.')] },
      ],
    },
    {
      id: 'w49d04-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 6, 60: 9 }, outcomes: ['o-structure-texte', 'o-resume'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        mcq('w49d04-c1', 'grammar', 'summary', L('A summary must not contain…', 'Một bản tóm tắt không được chứa…'), ['your own opinion', 'the author’s main ideas', 'the author’s order'], 0, L('No opinion, no new ideas.', 'Không ý kiến riêng, không ý mới.'), { optionsVi: ['ý kiến riêng của bạn', 'các ý chính của tác giả', 'thứ tự của tác giả'] }),
        mcq('w49d04-c2', 'grammar', 'connectors', L('« ___, ces vêtements sont bon marché ; mais ils durent peu. »', '« ___, ces vêtements sont bon marché ; mais ils durent peu. »'), ['Certes', 'En outre', 'Ainsi'], 0, L('certes… mais = concession.', 'certes… mais = nhượng bộ.')),
        mcq('w49d04-c3', 'vocabulary', 'environment', L('« la mode éphémère » is the French for…', '« la mode éphémère » là cách nói tiếng Pháp của…'), ['fast fashion', 'haute couture', 'vintage'], 0, L('éphémère = short-lived.', 'éphémère = chóng tàn.'), { optionsVi: ['thời trang nhanh', 'thời trang cao cấp', 'đồ cổ điển (vintage)'] }),
        mcq('w49d04-c4', 'grammar', 'exams', L('Review (Wednesday): in the reading test, the candidate manual advises you to underline…', 'Ôn (thứ Tư): trong bài thi đọc, sổ tay thí sinh khuyên bạn gạch dưới…'), ['the essential information', 'every adjective', 'nothing'], 0, L('« je souligne les informations essentielles ».', '« je souligne les informations essentielles ».'), { optionsVi: ['những thông tin quan trọng', 'mọi tính từ', 'không gì cả'] }),
      ],
    },
  ],
};

day.provenance.created = '2026-12-02';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-12-02', by: 'Claude (AI acting as French teacher) + automated QA', notes: "Day 4: the structure of an argumentative article and the summary (author's order, own words, no opinion). Story: Thursday 30 September, Linh and Yuki at the médiathèque. Culture: Rose Bertin, « ministre des Modes »; friperies and la mode éphémère. Review: three untaught words in the article now annotated (ralentir, attentif à, à peine); the article is 124 words, so the 40-word task is a third — the rule now says so; Vietnamese « thời trang nhanh » for fast fashion; summary and concession hints accept more correct openings (d'après l'auteur, même si); typography in a cloze; English options given Vietnamese." };

module.exports = day;
