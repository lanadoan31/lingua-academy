// Week 49 · Day 5 — DELF B2 preparation, speaking: the oral test as FEI describes it — two subjects drawn, one chosen, 30 minutes of preparation; part 1, monologue suivi (défense d'un point de vue argumenté, 5 to 7 minutes): present the document's theme and problématique, announce a plan, argue with examples; part 2, exercice en interaction (débat, 10 to 13 minutes): react, nuance, concede, defend (« Je comprends ce que vous dites mais… », « Oui, c'est vrai. Toutefois… »). Story: Friday 1 October, 18 h, at Karim's café, a mock oral: Linh presents, Minh plays the examiner. Culture: the métiers d'art — couture embroiderers, plumassiers, silk weavers — and the Journées européennes des métiers d'art (every spring). DELF facts: docs/DELF_B2_FACTS.md. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-metier-art', fr: 'métier d’art', pos: 'noun', gender: 'm', article: 'le', plural: 'métiers d’art', ipa: 'me.tje daʁ', en: 'craft trade (a skilled handicraft)', vi: 'nghề thủ công mỹ nghệ',
    ex: { fr: 'Brodeur, ébéniste, verrier : ce sont des métiers d’art.', en: 'Embroiderer, cabinet-maker, glassmaker: these are craft trades.', vi: 'Thợ thêu, thợ mộc mỹ nghệ, thợ thủy tinh: đó là những nghề thủ công mỹ nghệ.' }, note: null },
  { id: 'v-brodeur', fr: 'brodeur', pos: 'noun', gender: 'm', article: 'le', plural: 'brodeurs', ipa: 'bʁɔ.dœʁ', en: 'embroiderer', vi: 'thợ thêu',
    ex: { fr: 'Les brodeurs travaillent pour la haute couture.', en: 'Embroiderers work for haute couture.', vi: 'Thợ thêu làm việc cho thời trang cao cấp.' }, note: L('Feminine brodeuse. The verb: broder; the noun: la broderie.', 'Giống cái brodeuse. Động từ: broder; danh từ: la broderie.') },
  { id: 'v-transmettre', fr: 'transmettre', pos: 'verb', ipa: 'tʁɑ̃s.mɛtʁ', en: 'to pass on, to hand down', vi: 'truyền lại',
    ex: { fr: 'Il faut transmettre ce savoir-faire aux jeunes.', en: 'This know-how must be passed on to young people.', vi: 'Phải truyền lại tay nghề này cho người trẻ.' }, note: L('Like mettre: je transmets; past participle transmis.', 'Chia như mettre: je transmets; phân từ quá khứ transmis.') },
  { id: 'v-tirer-au-sort', fr: 'tirer au sort', pos: 'expression', ipa: 'ti.ʁe o sɔʁ', en: 'to draw (lots)', vi: 'bốc thăm',
    ex: { fr: 'À l’oral, on tire au sort deux sujets.', en: 'In the oral, you draw two subjects.', vi: 'Ở phần thi nói, thí sinh bốc thăm hai đề.' }, note: null },
  { id: 'v-atout', fr: 'atout', pos: 'noun', gender: 'm', article: 'l’', plural: 'atouts', ipa: 'a.tu', en: 'asset, strength', vi: 'thế mạnh, lợi thế',
    ex: { fr: 'Le savoir-faire est le grand atout des métiers d’art.', en: 'Know-how is the great asset of the craft trades.', vi: 'Tay nghề là thế mạnh lớn của các nghề thủ công mỹ nghệ.' }, note: L('Literally a trump card.', 'Nghĩa đen: quân bài chủ.') },
];

const day = {
  ...meta(49, 5, 'b2', L('A mock oral: monologue and debate', 'Thi nói thử: độc thoại và tranh luận')),
  prerequisites: ['fr-delf-b2-w49-d04'],
  outcomes: [
    { id: 'o-monologue', ...L('Present a document’s theme and problématique, announce a plan and defend a point of view for 5 to 7 minutes.', 'Trình bày chủ đề và vấn đề của một tài liệu, giới thiệu dàn ý và bảo vệ một quan điểm trong 5 đến 7 phút.') },
    { id: 'o-debat-examinateur', ...L('Debate with an examiner: react, nuance, concede, defend your view.', 'Tranh luận với giám khảo: phản hồi, nói có sắc thái, nhượng bộ, bảo vệ quan điểm.') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w49d05-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 5, 60: 7 }, outcomes: ['o-monologue'],
      title: L('New words: crafts and the oral exam', 'Từ mới: nghề thủ công và kỳ thi nói'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w49d05-v-match', 'vocabulary', 'work', L('Match each word with its meaning.', 'Nối mỗi từ với nghĩa của nó.'),
          [['le métier d’art', L('craft trade', 'nghề thủ công mỹ nghệ')], ['le brodeur', L('embroiderer', 'thợ thêu')], ['transmettre', L('to pass on', 'truyền lại')], ['tirer au sort', L('to draw lots', 'bốc thăm')], ['l’atout', L('asset, strength', 'thế mạnh')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
      ],
    },
    {
      id: 'w49d05-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 9, 60: 12 }, outcomes: ['o-monologue', 'o-debat-examinateur'],
      title: L('The oral test, step by step', 'Bài thi nói, từng bước một'),
      grammarTopic: { id: 'g-oral-delf', level: 'b2', title: L('The DELF B2 oral (FEI): draw two subjects, choose one, 30 minutes of preparation; part 1, monologue suivi (5–7 min): thème, problématique, plan, arguments, exemples; part 2, débat (10–13 min): react, nuance, concede, defend', 'Phần thi nói DELF B2 (FEI): bốc hai đề, chọn một, 30 phút chuẩn bị; phần 1, độc thoại (5–7 phút): chủ đề, vấn đề, dàn ý, lý lẽ, ví dụ; phần 2, tranh luận (10–13 phút): phản hồi, sắc thái, nhượng bộ, bảo vệ') },
      steps: [
        info('w49d05-g-i1', L('The oral test (manual) and useful phrases', 'Bài thi nói (theo sổ tay) và mẫu câu hữu ích'), [
          { t: 'table', head: [L('Step', 'Bước'), L('Official description (FEI)', 'Mô tả chính thức (FEI)'), L('Manual’s advice and useful phrases', 'Lời khuyên của sổ tay và mẫu câu hữu ích')], rows: [
            [L('preparation', 'chuẩn bị'), L('draw two subjects, choose one, 30 minutes', 'bốc hai đề, chọn một, 30 phút'), L('notes, not full sentences; a plan; examples', 'ghi chú, không viết câu dài; một dàn ý; ví dụ')],
            [L('part 1: monologue suivi (5–7 min)', 'phần 1: độc thoại (5–7 phút)'), L('find the problem raised by the document, then present your opinion clearly', 'nêu vấn đề mà tài liệu đặt ra, rồi trình bày ý kiến rõ ràng'), 'Ce document traite de… · La problématique est la suivante : … · Je vais d’abord…, puis…'],
            [L('part 2: débat (10–13 min)', 'phần 2: tranh luận (10–13 phút)'), L('defend your point of view in a debate with the examiner', 'bảo vệ quan điểm trong cuộc tranh luận với giám khảo'), '« Je comprends ce que vous dites mais… » · « Oui, c’est vrai. Toutefois… » · « Je ne suis pas d’accord avec vous parce que… »']] },
          { t: 'p', text: L('The manual also says: do not hesitate to disagree with the examiner — the aim is to defend a position and show you can nuance it — and ask the examiner to rephrase if you do not understand.', 'Sổ tay cũng nói: đừng ngại không đồng ý với giám khảo — mục đích là bảo vệ một lập trường và cho thấy bạn biết nói có sắc thái — và hãy nhờ giám khảo nói lại nếu bạn không hiểu.') },
        ]),
        mcq('w49d05-g-e1', 'grammar', 'exams', L('According to FEI, how long is the preparation for the DELF B2 oral?', 'Theo FEI, thời gian chuẩn bị cho phần thi nói DELF B2 là bao lâu?'), ['10 minutes', '30 minutes', 'none'], 1, L('« vous disposez de 30 minutes de préparation ».', '« vous disposez de 30 minutes de préparation » (bạn có 30 phút chuẩn bị).'), { optionsVi: ['10 phút', '30 phút', 'không có'] }),
        mcq('w49d05-g-e2', 'grammar', 'exams', L('Part 1 of the oral is…', 'Phần 1 của bài thi nói là…'), ['a dictation', 'a role play in a shop', 'a monologue defending an argued point of view (5–7 minutes)'], 2, L('Monologue suivi: défense d’un point de vue argumenté.', 'Độc thoại: bảo vệ một quan điểm có lập luận.'), { optionsVi: ['một bài chính tả', 'một cuộc đóng vai trong cửa hàng', 'một bài độc thoại bảo vệ quan điểm có lập luận (5–7 phút)'] }),
        mcq('w49d05-g-e3', 'grammar', 'debate', L('The examiner contradicts you. A good start, from the manual:', 'Giám khảo phản bác bạn. Một cách mở đầu tốt, theo sổ tay:'), ['Vous avez tort.', 'Je comprends ce que vous dites mais…', 'Je ne sais pas.'], 1, L('Acknowledge, then defend.', 'Ghi nhận, rồi bảo vệ.')),
        order('w49d05-g-e4', 'grammar', 'presentations', L('Put the start of the monologue in order.', 'Sắp xếp phần mở đầu của bài độc thoại.'),
          ['Ce document traite des métiers d’art.', 'La problématique est la suivante : faut-il les encourager ?', 'Je vais d’abord présenter leurs atouts,', 'puis leurs difficultés.'], L('Theme → problématique → plan.', 'Chủ đề → vấn đề → dàn ý.'), ['Je vais d’abord présenter leurs atouts,', 'puis leurs difficultés.', 'Ce document traite des métiers d’art.', 'La problématique est la suivante : faut-il les encourager ?']),
        mcq('w49d05-g-e5', 'grammar', 'debate', L('You do not understand the examiner’s question. You say…', 'Bạn không hiểu câu hỏi của giám khảo. Bạn nói…'), ['Passons.', 'Quoi ?', 'Pourriez-vous reformuler votre question, s’il vous plaît ?'], 2, L('The manual advises asking for a rephrase (week 45: pourriez-vous).', 'Sổ tay khuyên nhờ nói lại (tuần 45: pourriez-vous).')),
      ],
    },
    {
      id: 'w49d05-pron', type: 'pronunciation', skill: 'pronunciation', minutes: { 45: 6, 60: 8 }, outcomes: ['o-monologue'],
      title: L('Pronunciation: speaking at a natural pace', 'Phát âm: nói với tốc độ tự nhiên'),
      steps: [
        info('w49d05-p-i1', L('Pace and pauses', 'Tốc độ và chỗ ngừng'), [
          { t: 'p', text: L('The oral grid of the manual includes « un débit de parole naturel, je ne parle ni trop vite ni trop lentement » and varied intonation. Pause after each connector (D’abord, | … Ensuite, | …), stress the last syllable of each group (week 47), and let your voice fall at the end of a statement.', 'Lưới chấm thi nói trong sổ tay có tiêu chí « tốc độ nói tự nhiên, không quá nhanh cũng không quá chậm » và ngữ điệu đa dạng. Hãy ngừng sau mỗi từ nối (D’abord, | … Ensuite, | …), nhấn âm tiết cuối mỗi nhóm (tuần 47), và hạ giọng ở cuối câu trần thuật.') },
        ]),
        mcq('w49d05-p-e1', 'pronunciation', 'intonation', L('Where should you pause in « D’abord les métiers d’art font vivre nos villages »?', 'Bạn nên ngừng ở đâu trong « D’abord les métiers d’art font vivre nos villages »?'), ['after « les »', 'after « D’abord »', 'after « font »'], 1, L('After the connector: D’abord, | les métiers d’art…', 'Sau từ nối: D’abord, | les métiers d’art…'), { optionsVi: ['sau « les »', 'sau « D’abord »', 'sau « font »'] }),
        mcq('w49d05-p-e2', 'pronunciation', 'intonation', L('At the end of a statement, the voice…', 'Ở cuối câu trần thuật, giọng nói…'), ['stops on the first syllable', 'rises', 'falls'], 2, L('Rising = a yes/no question.', 'Lên giọng = câu hỏi có/không.'), { optionsVi: ['dừng ở âm tiết đầu', 'lên cao', 'hạ xuống'] }),
        dictation('w49d05-p-dict1', 'Je comprends ce que vous dites, mais je ne suis pas d’accord.', L('Built from a phrase suggested by the candidate manual.', 'Xây dựng từ một mẫu câu do sổ tay thí sinh gợi ý.')),
      ],
    },
    {
      id: 'w49d05-listen', type: 'listening', skill: 'listening', minutes: { 45: 10, 60: 13 }, outcomes: ['o-monologue', 'o-debat-examinateur'],
      title: L('Listening: the mock oral', 'Nghe: buổi thi nói thử'),
      steps: [
        { id: 'w49d05-l-d1', kind: 'dialogue', heading: L('« Ce document traite des métiers d’art »', '« Tài liệu này bàn về các nghề thủ công mỹ nghệ »'), context: L('Friday 1 October, 18 h, at Karim’s café. Linh has drawn two short documents and chosen one; after 30 minutes of preparation, she presents. Minh plays the examiner (vous); Yuki keeps the time. Here are the beginning of the monologue and the beginning of the debate.', 'Thứ sáu, ngày 1 tháng mười, 18 giờ, ở quán cà phê của Karim. Linh đã bốc hai tài liệu ngắn và chọn một; sau 30 phút chuẩn bị, cô trình bày. Minh đóng vai giám khảo (xưng vous); Yuki bấm giờ. Đây là phần đầu bài độc thoại và phần đầu cuộc tranh luận.'), lines: [
          { sp: 'Linh', fr: 'Ce document, extrait d’un magazine, traite des métiers d’art : brodeurs, plumassiers, tisserands. Il rappelle que chaque printemps, les Journées européennes des métiers d’art ouvrent les ateliers au public. La problématique est la suivante : faut-il encourager les jeunes à choisir ces métiers ? Je présenterai d’abord leurs atouts, puis leurs difficultés.', en: 'This document, taken from a magazine, deals with craft trades: embroiderers, feather-workers, weavers. It reminds us that every spring the European Days of Craft Trades open the workshops to the public. The central question is this: should young people be encouraged to choose these trades? I will first present their strengths, then their difficulties.', vi: 'Tài liệu này, trích từ một tạp chí, bàn về các nghề thủ công mỹ nghệ: thợ thêu, thợ làm lông vũ, thợ dệt. Nó nhắc rằng mỗi mùa xuân, Ngày Nghề thủ công mỹ nghệ châu Âu mở cửa các xưởng cho công chúng. Vấn đề đặt ra là: có nên khuyến khích người trẻ chọn những nghề này không? Tôi sẽ trình bày trước hết những thế mạnh, rồi đến những khó khăn của chúng.' },
          { sp: 'Linh', fr: 'D’abord, ces métiers transmettent un savoir-faire unique : sans les brodeurs, la haute couture n’existerait pas. Par exemple, ici, à la Croix-Rousse, on peut encore voir des tisserands travailler la soie dans d’anciens ateliers de canuts.', en: 'First, these trades pass on a unique know-how: without the embroiderers, haute couture would not exist. For example, here in the Croix-Rousse, you can still see weavers working silk in former canut workshops.', vi: 'Trước hết, những nghề này truyền lại một tay nghề độc nhất: không có thợ thêu, thời trang cao cấp sẽ không tồn tại. Ví dụ, ngay tại Croix-Rousse, ta vẫn có thể thấy thợ dệt làm lụa trong những xưởng dệt cũ của thợ canut.' },
          { sp: 'Yuki', fr: 'Six minutes trente. C’est bon, tu es dans les temps !', en: 'Six minutes thirty. Good, you’re within the time!', vi: 'Sáu phút ba mươi giây. Được rồi, cậu trong thời gian cho phép!' },
          { sp: 'Minh', fr: 'Merci, madame. Mais ces métiers sont longs à apprendre et mal payés. Pourquoi un jeune les choisirait-il ?', en: 'Thank you, madam. But these trades take long to learn and are badly paid. Why would a young person choose them?', vi: 'Cảm ơn chị. Nhưng những nghề này học rất lâu và lương thấp. Tại sao một người trẻ lại chọn chúng?' },
          { sp: 'Linh', fr: 'Je comprends ce que vous dites, mais tous les jeunes ne cherchent pas seulement un salaire. Oui, c’est vrai, l’apprentissage est long. Toutefois, on ne remplace pas une brodeuse par une machine.', en: 'I understand what you are saying, but not all young people are only looking for a salary. Yes, it’s true, the training is long. However, you can’t replace an embroiderer with a machine.', vi: 'Tôi hiểu điều ông nói, nhưng không phải người trẻ nào cũng chỉ tìm kiếm tiền lương. Đúng vậy, quá trình học nghề rất lâu. Tuy nhiên, không thể thay một người thợ thêu bằng một cỗ máy.' },
          { sp: 'Minh', fr: 'Pourtant, les machines brodent très bien aujourd’hui.', en: 'Yet machines embroider very well today.', vi: 'Thế nhưng ngày nay máy móc thêu rất đẹp.' },
          { sp: 'Linh', fr: 'C’est vrai pour des vêtements de série. Mais pour une robe de haute couture, je ne suis pas d’accord avec vous, parce que chaque pièce est unique.', en: 'That’s true for mass-produced clothes. But for a haute couture dress, I don’t agree with you, because each piece is unique.', vi: 'Điều đó đúng với quần áo sản xuất hàng loạt. Nhưng với một chiếc váy cao cấp, tôi không đồng ý với ông, vì mỗi sản phẩm là độc nhất.' }],
          glossary: [['un plumassier', L('a craftsman who works with feathers (for fashion)', 'thợ làm đồ từ lông vũ (cho thời trang)')], ['un tisserand', L('a weaver', 'thợ dệt')], ['être dans les temps', L('to be within the time limit', 'trong thời gian cho phép')], ['de série', L('mass-produced', 'sản xuất hàng loạt')], ['un atout', L('an asset, a strength', 'một thế mạnh, lợi thế')]] },
        mcq('w49d05-l-q1', 'listening', 'presentations', L('What does Linh do first in her monologue?', 'Linh làm gì đầu tiên trong bài độc thoại?'), ['She gives her opinion immediately', 'She presents the document, its theme, the problématique and her plan', 'She asks Minh a question'], 1, L('The structure the manual describes.', 'Cấu trúc mà sổ tay mô tả.'), { optionsVi: ['Cô nêu ý kiến ngay', 'Cô giới thiệu tài liệu, chủ đề, vấn đề và dàn ý', 'Cô hỏi Minh một câu'] }),
        mcq('w49d05-l-q2', 'listening', 'culture', L('When are the Journées européennes des métiers d’art?', 'Ngày Nghề thủ công mỹ nghệ châu Âu diễn ra khi nào?'), ['once every ten years', 'every Christmas', 'every spring'], 2, L('« chaque printemps » — workshops open to the public.', '« chaque printemps » (mỗi mùa xuân) — các xưởng mở cửa cho công chúng.'), { optionsVi: ['mười năm một lần', 'mỗi dịp Giáng sinh', 'mỗi mùa xuân'] }),
        mcq('w49d05-l-q3', 'listening', 'exams', L('Six minutes thirty: is Linh’s monologue within the official time?', 'Sáu phút ba mươi giây: bài độc thoại của Linh có trong thời gian chính thức không?'), ['Yes: part 1 lasts 5 to 7 minutes', 'No: it should last 2 minutes', 'No: it should last 15 minutes'], 0, L('Monologue suivi: 5 à 7 minutes (FEI).', 'Độc thoại: 5 đến 7 phút (FEI).'), { optionsVi: ['Có: phần 1 kéo dài 5 đến 7 phút', 'Không: phải kéo dài 2 phút', 'Không: phải kéo dài 15 phút'] }),
        mcq('w49d05-l-q4', 'listening', 'debate', L('How does Linh answer Minh’s objection about pay?', 'Linh trả lời lời phản bác của Minh về lương thế nào?'), ['She acknowledges it, concedes a point, then defends her view', 'She agrees completely', 'She changes the subject'], 0, L('« Je comprends… mais… Oui, c’est vrai… Toutefois… »', '« Je comprends… mais… Oui, c’est vrai… Toutefois… »'), { optionsVi: ['Cô ghi nhận, nhượng bộ một điểm, rồi bảo vệ quan điểm', 'Cô hoàn toàn đồng ý', 'Cô đổi chủ đề'] }),
        mcq('w49d05-l-q5', 'listening', 'register', L('Why does Minh say « madame » to his friend Linh?', 'Vì sao Minh gọi bạn mình là « madame »?'), ['He plays the examiner: formal register', 'He has forgotten her name', 'It is a mistake'], 0, L('Role play: vous and madame, as in the exam.', 'Đóng vai: vous và madame, như trong kỳ thi.'), { optionsVi: ['Cậu đóng vai giám khảo: văn phong trang trọng', 'Cậu quên tên cô', 'Đó là một lỗi'] }),
        dictation('w49d05-l-dict1', 'Je présenterai d’abord leurs atouts, puis leurs difficultés.', L('Announcing a plan in the futur simple.', 'Giới thiệu dàn ý bằng thì tương lai đơn.')),
      ],
    },
    {
      id: 'w49d05-speak', type: 'speaking', skill: 'speaking', minutes: { 45: 10, 60: 13 }, outcomes: ['o-monologue', 'o-debat-examinateur'],
      title: L('Speaking: your mock oral', 'Nói: buổi thi thử của bạn'),
      steps: [
        { id: 'w49d05-s1', kind: 'speak', skill: 'speaking',
          prompt: L('Document: « De plus en plus de Français achètent leurs vêtements de seconde main. » Give the theme, the problématique and your plan (about one minute — in the exam, the whole monologue lasts 5 to 7 minutes).', 'Tài liệu: « Ngày càng nhiều người Pháp mua quần áo đã qua sử dụng. » Nêu chủ đề, vấn đề và dàn ý (khoảng một phút — trong kỳ thi, cả bài độc thoại kéo dài 5 đến 7 phút).'),
          question: 'Présentez votre document.', reference: 'Ce document traite de la mode de seconde main. La problématique est la suivante : acheter d’occasion peut-il changer notre façon de consommer ? Je présenterai d’abord les avantages de la seconde main, puis ses limites.' },
        { id: 'w49d05-s2', kind: 'speak', skill: 'speaking',
          prompt: L('The examiner objects: « Mais la seconde main, ce n’est que pour ceux qui n’ont pas d’argent. » Disagree with a phrase from the manual, a concession and an example.', 'Giám khảo phản bác: « Nhưng đồ cũ chỉ dành cho những người không có tiền. » Hãy không đồng ý bằng một cách nói từ sổ tay, một sự nhượng bộ và một ví dụ.'),
          question: 'La seconde main, c’est seulement pour ceux qui n’ont pas d’argent.', reference: 'Je ne suis pas d’accord avec vous, parce que beaucoup de gens choisissent la seconde main par conviction. Oui, c’est vrai, c’est moins cher. Toutefois, on y trouve aussi des pièces uniques : par exemple, des vestes des années 1970.' },
        { id: 'w49d05-s3', kind: 'speak', skill: 'speaking', optional45: true,
          prompt: L('You did not understand the examiner. Ask politely for a rephrase, then answer.', 'Bạn không hiểu giám khảo. Hãy lịch sự nhờ nói lại, rồi trả lời.'),
          question: 'Ne pensez-vous pas que cette mode est éphémère ?', reference: 'Pourriez-vous reformuler votre question, s’il vous plaît ? … Ah, je comprends. Je ne pense pas qu’elle soit éphémère : les jeunes y sont très attachés.' },
      ],
    },
    {
      id: 'w49d05-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 5, 60: 7 }, outcomes: ['o-monologue', 'o-debat-examinateur'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        mcq('w49d05-c1', 'grammar', 'exams', L('How many examiners are there in the DELF B2 oral (FEI)?', 'Phần thi nói DELF B2 có bao nhiêu giám khảo (FEI)?'), ['two', 'one', 'five'], 0, L('« Il y a deux examinateurs. »', '« Il y a deux examinateurs. » (có hai giám khảo)'), { optionsVi: ['hai', 'một', 'năm'] }),
        mcq('w49d05-c2', 'grammar', 'exams', L('Part 2 of the oral (the debate) lasts…', 'Phần 2 của bài thi nói (tranh luận) kéo dài…'), ['10 to 13 minutes', '1 to 2 minutes', '45 minutes'], 0, L('Exercice en interaction: 10 à 13 minutes, without preparation.', 'Phần tương tác: 10 đến 13 phút, không chuẩn bị.'), { optionsVi: ['10 đến 13 phút', '1 đến 2 phút', '45 phút'] }),
        mcq('w49d05-c3', 'vocabulary', 'work', L('A craftsman who embroiders is…', 'Người thợ thêu là…'), ['un brodeur', 'un examinateur', 'un plumassier'], 0, L('broder → le brodeur.', 'broder → le brodeur.')),
        mcq('w49d05-c4', 'grammar', 'summary', L('Review (Thursday): a summary contains…', 'Ôn (thứ Năm): bản tóm tắt chứa…'), ['the author’s main ideas, in order', 'your opinion', 'new examples'], 0, L('Main ideas, author’s order, own words.', 'Ý chính, thứ tự của tác giả, lời của bạn.'), { optionsVi: ['các ý chính của tác giả, theo thứ tự', 'ý kiến của bạn', 'các ví dụ mới'] }),
      ],
    },
  ],
};

day.provenance.created = '2026-12-02';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-12-02', by: 'Claude (AI acting as French teacher) + automated QA', notes: "Day 5: the oral test as the manual describes it (two subjects drawn, one chosen, 30 minutes; monologue 5–7 min; débat 10–13 min) and the manual's debate phrases. Story: Friday 1 October at Karim's café, Linh's mock oral with Minh as examiner and Yuki keeping time. Culture: the métiers d'art and the Journées européennes des métiers d'art. Review: « atout » was untaught (now a vocabulary item and glossed); Linh asked « Pourriez-vous préciser ? » and answered without waiting (line rewritten); the examiner's negative question now takes the indicative; table headers now separate the manual's description from the course's phrases; a dictation explanation said a merged sentence was the manual's." };

module.exports = day;
