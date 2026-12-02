// Week 46 · Day 4 — Grammar and writing: synthesising two points of view — les deux auteurs s'accordent sur…, si A estime que…, B pense au contraire que…, alors que / tandis que, contrairement à, de même, à l'inverse, quant à; writing a short synthesis without giving your own opinion first. Texts: two views of the Halles de Paris — Zola's « ventre de Paris » (1873), Baltard's iron-and-glass pavilions, the move of the wholesale market to Rungis (1969), the demolition of the pavilions in the early 1970s and the one pavilion rebuilt at Nogent-sur-Marne. Story: Thursday 9 September, Linh and Bastien at the médiathèque. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-estimer', fr: 'estimer que', pos: 'verb', ipa: 'ɛs.ti.me kə', en: 'to consider, to be of the opinion that', vi: 'cho rằng, đánh giá rằng',
    ex: { fr: 'L’auteur estime que la démolition était une erreur.', en: 'The author considers that the demolition was a mistake.', vi: 'Tác giả cho rằng việc phá dỡ là một sai lầm.' }, note: L('+ indicative. More formal than penser que.', '+ thức trần thuật. Trang trọng hơn penser que.') },
  { id: 'v-a-linverse', fr: 'à l’inverse', pos: 'expression', ipa: 'a lɛ̃.vɛʁs', en: 'conversely, on the contrary', vi: 'ngược lại',
    ex: { fr: 'Le premier texte regrette les Halles ; à l’inverse, le second défend le nouveau quartier.', en: 'The first text misses the Halles; conversely, the second defends the new district.', vi: 'Văn bản thứ nhất tiếc nuối khu Halles; ngược lại, văn bản thứ hai bảo vệ khu phố mới.' }, note: L('Near en revanche (week 37).', 'Gần nghĩa với en revanche (tuần 37).') },
  { id: 'v-de-meme', fr: 'de même', pos: 'expression', ipa: 'də mɛm', en: 'likewise, in the same way', vi: 'tương tự như vậy',
    ex: { fr: 'De même, le second texte reconnaît que les pavillons étaient beaux.', en: 'Likewise, the second text admits that the pavilions were beautiful.', vi: 'Tương tự như vậy, văn bản thứ hai thừa nhận các gian chợ rất đẹp.' }, note: null },
  { id: 'v-synthese', fr: 'synthèse', pos: 'noun', gender: 'f', article: 'la', plural: 'synthèses', ipa: 'sɛ̃.tɛz', en: 'synthesis, summary of several sources', vi: 'bản tổng hợp',
    ex: { fr: 'Une synthèse présente plusieurs points de vue.', en: 'A synthesis presents several points of view.', vi: 'Một bản tổng hợp trình bày nhiều quan điểm.' }, note: null },
  { id: 'v-demolir', fr: 'démolir', pos: 'verb', ipa: 'de.mɔ.liʁ', en: 'to demolish, to pull down', vi: 'phá dỡ',
    ex: { fr: 'Les pavillons ont été démolis au début des années 1970.', en: 'The pavilions were pulled down in the early 1970s.', vi: 'Các gian chợ đã bị phá dỡ vào đầu những năm 1970.' }, note: L('Conjugated like finir: nous démolissons. The noun: la démolition.', 'Chia như finir: nous démolissons. Danh từ: la démolition.') },
  { id: 'v-saccorder', fr: 's’accorder sur', pos: 'verb', ipa: 'sa.kɔʁ.de syʁ', en: 'to agree on', vi: 'thống nhất về, đồng ý về',
    ex: { fr: 'Les deux auteurs s’accordent sur un point.', en: 'The two authors agree on one point.', vi: 'Hai tác giả thống nhất về một điểm.' }, note: null },
];

const day = {
  ...meta(46, 4, 'b2', L('« Les deux auteurs s’accordent sur… » — writing a synthesis', '« Hai tác giả thống nhất về… » — viết bản tổng hợp')),
  prerequisites: ['fr-b2-w46-d03'],
  outcomes: [
    { id: 'o-synthese', ...L('Compare two sources: what they agree on, where they differ.', 'So sánh hai nguồn: điểm chung, điểm khác.') },
    { id: 'o-ecrire-synthese', ...L('Write a short, balanced synthesis of two texts.', 'Viết một bản tổng hợp ngắn, cân bằng về hai văn bản.') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w46d04-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 6, 60: 8 }, outcomes: ['o-synthese'],
      title: L('New words: comparing sources', 'Từ mới: so sánh các nguồn'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w46d04-v-match', 'vocabulary', 'critical-reading', L('Match each word with its meaning.', 'Nối mỗi từ với nghĩa của nó.'),
          [['estimer que', L('to consider that', 'cho rằng')], ['à l’inverse', L('conversely', 'ngược lại')], ['de même', L('likewise', 'tương tự như vậy')], ['la synthèse', L('synthesis', 'bản tổng hợp')], ['démolir', L('to demolish', 'phá dỡ')], ['s’accorder sur', L('to agree on', 'thống nhất về')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w46d04-v-e1', 'vocabulary', 'critical-reading', L('Which connector adds a similar idea?', 'Từ nối nào thêm một ý tương tự?'), ['pourtant', 'à l’inverse', 'de même'], 2, L('de même = likewise.', 'de même = tương tự như vậy.')),
      ],
    },
    {
      id: 'w46d04-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 13, 60: 17 }, outcomes: ['o-synthese', 'o-ecrire-synthese'],
      title: L('Grammar: putting two voices side by side', 'Ngữ pháp: đặt hai tiếng nói cạnh nhau'),
      grammarTopic: { id: 'g-synthese', level: 'b2', title: L('Synthesis of two sources: s’accorder sur, si A… B au contraire…, alors que / tandis que, contrairement à + noun, de même, à l’inverse, quant à', 'Tổng hợp hai nguồn: s’accorder sur, si A… B au contraire…, alors que / tandis que, contrairement à + danh từ, de même, à l’inverse, quant à') },
      steps: [
        info('w46d04-g-i1', L('The toolbox of a synthesis', 'Hộp công cụ của bản tổng hợp'), [
          { t: 'objective', text: L('Present two sources fairly — agreement, then difference — before (or without) giving your opinion.', 'Trình bày hai nguồn một cách công bằng — điểm chung, rồi điểm khác — trước khi (hoặc không) nêu ý kiến của bạn.') },
          { t: 'table', head: [L('To…', 'Để…'), L('Tool', 'Công cụ'), L('Example', 'Ví dụ')], rows: [
            [L('agree', 'nói điểm chung'), 'les deux auteurs s’accordent sur… · de même', 'Les deux auteurs s’accordent sur la beauté des pavillons.'],
            [L('oppose two views', 'đối lập hai quan điểm'), 'si A estime que…, B pense au contraire que…', 'Si le premier estime que la démolition était une erreur, le second souligne au contraire que le départ du marché était nécessaire.'],
            [L('contrast in one sentence', 'đối lập trong một câu'), 'alors que · tandis que · contrairement à + nom', 'Contrairement au premier auteur, le second parle du quartier d’aujourd’hui.'],
            [L('move to the other source', 'chuyển sang nguồn kia'), 'quant à · à l’inverse', 'Quant au second texte, il défend le nouveau quartier.']] },
          { t: 'p', text: L('In a synthesis, the subject of the sentence is the source (le premier texte, l’auteur, le podcast), the verbs come from Monday (affirme, souligne, reconnaît) and the present tense is used even for old texts.', 'Trong bản tổng hợp, chủ ngữ của câu là nguồn (le premier texte, l’auteur, le podcast), động từ lấy từ bài hôm thứ Hai (affirme, souligne, reconnaît) và dùng thì hiện tại ngay cả với văn bản cũ.') },
          { t: 'mistakes', rows: [
            ['Contrairement le premier texte…', 'Contrairement au premier texte…', L('contrairement à + noun: à + le = au.', 'contrairement à + danh từ: à + le = au.')],
            ['Si le premier estime…, le second pense au contraire que le départ soit nécessaire.', '…que le départ était nécessaire.', L('penser que → indicative.', 'penser que → trần thuật.')]] },
        ]),
        mcq('w46d04-g-e1', 'grammar', 'contrast', L('« … au premier texte, le second défend le nouveau quartier. »', '« … au premier texte, le second défend le nouveau quartier. »'), ['De même', 'Contrairement', 'Quant'], 1, L('contrairement à + noun.', 'contrairement à + danh từ.')),
        mcq('w46d04-g-e2', 'grammar', 'contrast', L('« Le premier texte regarde le passé, … le second parle du quartier d’aujourd’hui. »', '« Le premier texte regarde le passé, … le second parle du quartier d’aujourd’hui. »'), ['donc', 'de même', 'tandis que'], 2, L('tandis que = whereas.', 'tandis que = trong khi.')),
        text('w46d04-g-e3', 'grammar', 'critical-reading', L('Complete with one word: « Les deux auteurs s’___ sur un point : les pavillons étaient beaux. »', 'Hoàn thành bằng một từ: « Les deux auteurs s’___ sur un point : les pavillons étaient beaux. »'), ['accordent'], L('s’accorder sur → ils s’accordent.', 's’accorder sur → ils s’accordent.'), { frame: 'Les deux auteurs s’___ sur un point : les pavillons étaient beaux.' }),
        mcq('w46d04-g-e4', 'grammar', 'contrast', L('« … au second texte, il parle surtout du quartier d’aujourd’hui. »', '« … au second texte, il parle surtout du quartier d’aujourd’hui. » (Còn văn bản thứ hai thì chủ yếu nói về khu phố ngày nay.)'), ['Alors', 'Quant', 'Si'], 1, L('quant à = as for.', 'quant à = còn về.')),
        order('w46d04-g-e5', 'grammar', 'contrast', L('Put in order: “If the first author considers that it was a mistake, the second thinks the opposite.”', 'Sắp xếp: “Nếu tác giả thứ nhất cho rằng đó là một sai lầm, thì tác giả thứ hai nghĩ ngược lại.”'),
          ['Si le premier auteur', 'estime que', 'c’était une erreur,', 'le second pense le contraire.'], L('si A…, B… : two views balanced.', 'si A…, B… : hai quan điểm được cân bằng.'), ['le second pense le contraire.', 'estime que', 'Si le premier auteur', 'c’était une erreur,']),
        mcq('w46d04-g-e6', 'grammar', 'critical-reading', L('Which sentence belongs in a synthesis (not an opinion piece)?', 'Câu nào thuộc về một bản tổng hợp (không phải bài nêu ý kiến)?'), ['C’est le plus beau quartier du monde !', 'Moi, je trouve que la démolition était stupide.', 'Les deux textes s’accordent sur la beauté des pavillons.'], 2, L('The subject is the sources; no « je ».', 'Chủ ngữ là các nguồn; không có « je ».')),
        mcq('w46d04-g-e7', 'grammar', 'subjonctif', L('Review (week 42): « Je ne pense pas que la démolition … nécessaire. »', 'Ôn (tuần 42): « Je ne pense pas que la démolition … nécessaire. »'), ['était', 'ait été', 'a été'], 1, L('Negative opinion → subjunctive; the demolition is past → past subjunctive.', 'Ý kiến phủ định → subjonctif; việc phá dỡ đã xảy ra → subjonctif quá khứ.')),
      ],
    },
    {
      id: 'w46d04-read', type: 'reading', skill: 'reading', minutes: { 45: 8, 60: 10 }, outcomes: ['o-synthese'],
      title: L('Reading: two views of the Halles', 'Đọc: hai cái nhìn về khu Halles'),
      steps: [
        { id: 'w46d04-r-text1', kind: 'reading', heading: L('Text A — the médiathèque’s podcast: « Le ventre de Paris »', 'Văn bản A — podcast của thư viện: « Cái bụng của Paris »'), words: 70, origin: 'original',
          intro: L('Thursday 9 September. Linh and Bastien read two short texts at the médiathèque for Mme Dubois’s homework.', 'Thứ năm, ngày 9 tháng chín. Linh và Bastien đọc hai văn bản ngắn ở thư viện để làm bài tập của cô Dubois.'),
          paras: [
            'En 1873, Émile Zola appelle les Halles « le ventre de Paris ». Depuis les années 1850, toute la ville vient y acheter sa nourriture, sous les grands pavillons de fer et de verre de l’architecte Victor Baltard.',
            'En 1969, le marché part à Rungis, au sud de Paris. Au début des années 1970, on démolit presque tous les pavillons. C’est une erreur que beaucoup regrettent encore. Un pavillon a été {{remonté|a-remonte}} à Nogent-sur-Marne.'],
          annotations: {
            'a-remonte': { fr: 'remonter (un bâtiment)', en: 'to rebuild, to reassemble', vi: 'dựng lại, lắp lại', note: null } } },
        { id: 'w46d04-r-text2', kind: 'reading', heading: L('Text B — Bastien’s architecture course notes', 'Văn bản B — ghi chép bài giảng kiến trúc của Bastien'), words: 58, origin: 'original',
          intro: L('A page from Bastien’s notes, which he lends to Linh.', 'Một trang trong vở ghi của Bastien, cậu cho Linh mượn.'),
          paras: [
            'Les pavillons de Baltard étaient beaux, c’est vrai. Mais au XXe siècle, un grand {{marché de gros|a-gros}} au centre de Paris posait de vrais problèmes de circulation.',
            'Le départ vers Rungis était donc nécessaire. Le quartier a été transformé plusieurs fois depuis, et il est aujourd’hui un des lieux de passage les plus {{fréquentés|a-frequentes}} de Paris.'],
          annotations: {
            'a-gros': { fr: 'un marché de gros', en: 'a wholesale market', vi: 'chợ đầu mối', note: null },
            'a-frequentes': { fr: 'fréquenté(e)', en: 'busy, much visited', vi: 'đông người qua lại', note: null } } },
        mcq('w46d04-r-q1', 'reading', 'critical-reading', L('On what point do the two texts agree?', 'Hai văn bản thống nhất ở điểm nào?'), ['The demolition was a mistake', 'Baltard’s pavilions were beautiful', 'Rungis is too far'], 1, L('Text A: « grands pavillons de fer et de verre »; text B: « étaient beaux, c’est vrai ».', 'Văn bản A: « những gian chợ lớn bằng sắt và kính »; văn bản B: « đẹp, đúng vậy ».'), { optionsVi: ['Việc phá dỡ là một sai lầm', 'Các gian chợ của Baltard rất đẹp', 'Rungis quá xa'] }),
        mcq('w46d04-r-q2', 'reading', 'critical-reading', L('Where do they differ?', 'Chúng khác nhau ở đâu?'), ['A regrets the demolition; B thinks the market’s departure was necessary', 'A likes Rungis; B does not', 'They do not differ'], 0, L('A: « une erreur que beaucoup regrettent »; B: « le départ… était nécessaire ».', 'A: « một sai lầm mà nhiều người còn tiếc »; B: « việc chuyển đi… là cần thiết ».'), { optionsVi: ['A tiếc việc phá dỡ; B cho rằng việc chuyển chợ đi là cần thiết', 'A thích Rungis; B thì không', 'Chúng không khác nhau'] }),
        mcq('w46d04-r-q3', 'reading', 'culture', L('Who called the Halles « le ventre de Paris », and when?', 'Ai gọi khu Halles là « cái bụng của Paris », và khi nào?'), ['Émile Zola, 1873', 'Victor Hugo, 1831', 'Victor Baltard, 1969'], 0, L('Zola’s novel Le Ventre de Paris (1873).', 'Tiểu thuyết Le Ventre de Paris (Cái bụng của Paris) của Zola (1873).'), { optionsVi: ['Émile Zola, năm 1873', 'Victor Hugo, năm 1831', 'Victor Baltard, năm 1969'] }),
        mcq('w46d04-r-q4', 'reading', 'culture', L('Where can you still see a Baltard pavilion?', 'Bạn vẫn có thể thấy một gian chợ của Baltard ở đâu?'), ['At Nogent-sur-Marne, where one was rebuilt', 'In the centre of Rungis', 'Nowhere'], 0, L('« Un pavillon a été remonté à Nogent-sur-Marne ».', '« Một gian chợ được dựng lại ở Nogent-sur-Marne ».'), { optionsVi: ['Ở Nogent-sur-Marne, nơi một gian được dựng lại', 'Ở trung tâm Rungis', 'Không ở đâu cả'] }),
      ],
    },
    {
      id: 'w46d04-produce', type: 'production', skill: 'writing', minutes: { 45: 12, 60: 16 }, outcomes: ['o-ecrire-synthese'],
      title: L('Writing: your synthesis', 'Viết: bản tổng hợp của bạn'),
      steps: [
        { id: 'w46d04-w1', kind: 'write', skill: 'writing',
          prompt: L('Write a synthesis of texts A and B (90–120 words) for Mme Dubois. Present the subject, say what the two texts agree on, then where they differ. Use s’accorder sur, si… au contraire or tandis que, contrairement à or quant à, and at least one reporting verb from Monday. Your own opinion may come only in the last sentence.', 'Viết một bản tổng hợp văn bản A và B (90–120 từ) cho cô Dubois. Giới thiệu chủ đề, nói hai văn bản thống nhất ở điểm nào, rồi khác nhau ở đâu. Dùng s’accorder sur, si… au contraire hoặc tandis que, contrairement à hoặc quant à, và ít nhất một động từ thuật lại của bài hôm thứ Hai. Ý kiến riêng của bạn chỉ được nằm ở câu cuối.'),
          model: 'Les deux textes parlent des Halles de Paris, que Zola appelait « le ventre de Paris ». Ils s’accordent sur un point : les pavillons de Victor Baltard étaient beaux.\n\nEn revanche, ils ne jugent pas de la même façon leur disparition. Si le podcast de la médiathèque estime que la démolition était une erreur, les notes de Bastien soulignent au contraire que le départ du marché vers Rungis était nécessaire, à cause de la circulation. Contrairement au premier texte, qui regarde le passé, le second parle surtout du quartier d’aujourd’hui.\n\nPour ma part, je comprends les deux points de vue, mais j’aurais aimé voir ces pavillons.',
          hints: [{ re: "(?<![a-zà-ÿœ])s[’']accord", label: L('s’accorder sur.', 's’accorder sur.'), miss: L('Say what the texts agree on: ils s’accordent sur…', 'Nói các văn bản thống nhất ở điểm nào: ils s’accordent sur…') },
            { re: "(?<![a-zà-ÿœ])(au contraire|tandis que|alors que|à l[’']inverse|en revanche)", label: L('An opposition.', 'Một sự đối lập.'), miss: L('Oppose the two views: si… au contraire, tandis que…', 'Đối lập hai quan điểm: si… au contraire, tandis que…') },
            { re: "(?<![a-zà-ÿœ])(contrairement (à|au|aux)|quant (à|au|aux))", label: L('contrairement à / quant à.', 'contrairement à / quant à.'), miss: L('Use contrairement à or quant à.', 'Dùng contrairement à hoặc quant à.') },
            { re: "(?<![a-zà-ÿœ])(estim|affirm|soulign|reconn|admet|prétend)", label: L('A reporting verb.', 'Một động từ thuật lại.'), miss: L('Report with estime, affirme, souligne…', 'Thuật lại bằng estime, affirme, souligne…') }],
          checklist: [L('Agreement first, then difference.', 'Điểm chung trước, rồi điểm khác.'), L('Your opinion only at the end.', 'Ý kiến của bạn chỉ ở cuối.'), L('90–120 words.', '90–120 từ.')] },
      ],
    },
    {
      id: 'w46d04-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 6, 60: 9 }, outcomes: ['o-synthese'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        mcq('w46d04-c1', 'grammar', 'contrast', L('« Le premier texte regrette les pavillons ; …, le second défend le départ du marché. »', '« Le premier texte regrette les pavillons ; …, le second défend le départ du marché. »'), ['à l’inverse', 'de même', 'quant à'], 0, L('à l’inverse = conversely.', 'à l’inverse = ngược lại.')),
        mcq('w46d04-c2', 'grammar', 'critical-reading', L('In a synthesis, the subject of most sentences is…', 'Trong bản tổng hợp, chủ ngữ của phần lớn các câu là…'), ['the sources (le premier texte, l’auteur…)', 'je', 'on'], 0, L('Sources first; your opinion at the end.', 'Các nguồn trước; ý kiến của bạn ở cuối.'), { optionsVi: ['các nguồn (le premier texte, l’auteur…)', 'je (tôi)', 'on (người ta)'] }),
        mcq('w46d04-c3', 'vocabulary', 'culture', L('When did the wholesale market leave the Halles for Rungis?', 'Chợ đầu mối rời khu Halles đến Rungis khi nào?'), ['1969', '1873', '1889'], 0, L('1969; the pavilions were pulled down in the early 1970s.', 'Năm 1969; các gian chợ bị phá dỡ vào đầu những năm 1970.')),
        mcq('w46d04-c4', 'grammar', 'critical-reading', L('Review (Wednesday): a text that « dénonce » a project…', 'Ôn (thứ Tư): một văn bản « dénonce » một dự án…'), ['criticises it strongly', 'praises it', 'only describes it'], 0, L('dénoncer = to condemn publicly.', 'dénoncer = lên án công khai.'), { optionsVi: ['chỉ trích nó mạnh mẽ', 'ca ngợi nó', 'chỉ mô tả nó'] }),
      ],
    },
  ],
};

day.provenance.created = '2026-12-02';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-12-02', by: 'Claude (AI acting as French teacher) + automated QA', notes: "Synthesis of two sources: s'accorder sur, si… au contraire, tandis que, contrairement à, de même, à l'inverse, quant à; estimer que. Texts: the Halles de Paris — Zola's « ventre de Paris » (1873), Baltard's iron-and-glass pavilions, the market's move to Rungis (1969), the demolition in the early 1970s, a pavilion rebuilt at Nogent-sur-Marne. Review: **the rule's examples contradicted the day's texts** (text B says the market's departure, not the demolition, was necessary; it speaks of today's district, not the future; it does not quote Zola) → every example aligned with the texts; « un seul a été remonté » overstated → « un pavillon »; « pendant plus d'un siècle » after 1873 misleading → depuis les années 1850; a wrong source (la bibliothécaire) → le podcast; Vietnamese « bài thứ hai » (ambiguous) → bài hôm thứ Hai." };

module.exports = day;
