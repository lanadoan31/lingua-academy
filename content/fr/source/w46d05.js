// Week 46 · Day 5 — Speaking: presenting a short document and taking a position — Ce document traite de…, Il s'agit de… (week 32), La problématique est la suivante : …, D'une part… d'autre part…, Je prends position : …, Pour conclure… Story: Friday 10 September, 18 h, at Karim's café, Mei practises the presentation Mme Dubois asked for, with Yuki and Minh as the jury. Document: an article from the Petit Journal on the Fête des Lumières in Lyon (8 December; its origin on 8 December 1852, when the Lyonnais put lights in their windows for the statue of the Virgin on Fourvière). AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-traiter-de', fr: 'traiter de', pos: 'verb', ipa: 'tʁɛ.te də', en: 'to deal with, to be about (a document)', vi: 'đề cập đến, bàn về',
    ex: { fr: 'Ce document traite de la Fête des Lumières.', en: 'This document deals with the Festival of Lights.', vi: 'Tài liệu này bàn về Lễ hội Ánh sáng.' }, note: L('More formal than parler de.', 'Trang trọng hơn parler de.') },
  { id: 'v-problematique', fr: 'problématique', pos: 'noun', gender: 'f', article: 'la', plural: 'problématiques', ipa: 'pʁɔ.ble.ma.tik', en: 'the central question (raised by a document)', vi: 'vấn đề đặt ra, câu hỏi trọng tâm',
    ex: { fr: 'La problématique est la suivante : faut-il limiter le nombre de visiteurs ?', en: 'The central question is this: should the number of visitors be limited?', vi: 'Vấn đề đặt ra là: có nên giới hạn số lượng du khách không?' }, note: L('A key word of the DELF B2 oral: you present the document, then its problématique.', 'Một từ then chốt của bài thi nói DELF B2: bạn trình bày tài liệu, rồi vấn đề đặt ra.') },
  { id: 'v-exposer', fr: 'exposer', pos: 'verb', ipa: 'ɛks.po.ze', en: 'to set out, to present (ideas)', vi: 'trình bày',
    ex: { fr: 'Je vais exposer deux arguments.', en: 'I am going to set out two arguments.', vi: 'Tôi sẽ trình bày hai lý lẽ.' }, note: L('Also « exposer des tableaux » = to exhibit paintings; the noun: une exposition.', 'Cũng có « exposer des tableaux » = trưng bày tranh; danh từ: une exposition.') },
  { id: 'v-prendre-position', fr: 'prendre position', pos: 'expression', ipa: 'pʁɑ̃dʁ po.zi.sjɔ̃', en: 'to take a stand, to give one’s position', vi: 'nêu lập trường',
    ex: { fr: 'À la fin, il faut prendre position.', en: 'At the end you have to take a stand.', vi: 'Cuối cùng, bạn phải nêu lập trường.' }, note: null },
  { id: 'v-lumignon', fr: 'lumignon', pos: 'noun', gender: 'm', article: 'le', plural: 'lumignons', ipa: 'ly.mi.ɲɔ̃', en: 'small candle in a glass (Lyon’s 8 December lights)', vi: 'nến nhỏ trong cốc (đèn ngày 8 tháng mười hai ở Lyon)',
    ex: { fr: 'Le 8 décembre, les Lyonnais posent des lumignons sur leurs fenêtres.', en: 'On 8 December the people of Lyon put little candles on their windowsills.', vi: 'Ngày 8 tháng mười hai, người Lyon đặt những ngọn nến nhỏ trên bậu cửa sổ.' }, note: null },
];

const day = {
  ...meta(46, 5, 'b2', L('« Ce document traite de… » — present and take a stand', '« Tài liệu này bàn về… » — trình bày và nêu lập trường')),
  prerequisites: ['fr-b2-w46-d04'],
  outcomes: [
    { id: 'o-presenter-doc', ...L('Present a short document: its subject, its source and its central question.', 'Trình bày một tài liệu ngắn: chủ đề, nguồn và vấn đề trọng tâm.') },
    { id: 'o-prendre-position', ...L('Take a clear, argued position in two or three minutes.', 'Nêu một lập trường rõ ràng, có lý lẽ, trong hai hoặc ba phút.') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w46d05-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 5, 60: 7 }, outcomes: ['o-presenter-doc'],
      title: L('New words: presenting a document', 'Từ mới: trình bày một tài liệu'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w46d05-v-match', 'vocabulary', 'presentations', L('Match each word with its meaning.', 'Nối mỗi từ với nghĩa của nó.'),
          [['traiter de', L('to deal with', 'bàn về')], ['la problématique', L('the central question', 'vấn đề đặt ra')], ['exposer', L('to set out', 'trình bày')], ['prendre position', L('to take a stand', 'nêu lập trường')], ['le lumignon', L('little candle in a glass', 'nến nhỏ trong cốc')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
      ],
    },
    {
      id: 'w46d05-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 9, 60: 12 }, outcomes: ['o-presenter-doc', 'o-prendre-position'],
      title: L('Grammar for speaking: the plan of a presentation', 'Ngữ pháp cho bài nói: dàn ý một bài trình bày'),
      grammarTopic: { id: 'g-presenter-document', level: 'b2', title: L('Presenting a document: Ce document traite de…, Il s’agit de…, Il est extrait de…, La problématique est la suivante : …; D’une part… d’autre part…; Je prends position : …; Pour conclure…', 'Trình bày tài liệu: Ce document traite de…, Il s’agit de…, Il est extrait de…, La problématique est la suivante : …; D’une part… d’autre part…; Je prends position : …; Pour conclure…') },
      steps: [
        info('w46d05-g-i1', L('Four steps in three minutes', 'Bốn bước trong ba phút'), [
          { t: 'table', head: [L('Step', 'Bước'), L('Formula', 'Công thức')], rows: [
            [L('1. the document', '1. tài liệu'), 'Ce document est extrait du Petit Journal. Il s’agit d’un article sur… / Il traite de…'],
            [L('2. the central question', '2. vấn đề trọng tâm'), 'La problématique est la suivante : faut-il… ?'],
            [L('3. your arguments', '3. lý lẽ của bạn'), 'D’une part, … D’autre part, … De plus, …'],
            [L('4. your position', '4. lập trường của bạn'), 'Je prends position : … Pour conclure, …']] },
          { t: 'p', text: L('Il s’agit de is impersonal: the subject is always il. Never « L’article s’agit de… » — say « Dans cet article, il s’agit de… » or « L’article traite de… ».', 'Il s’agit de là cấu trúc phi ngôi: chủ ngữ luôn là il. Không bao giờ nói « L’article s’agit de… » — hãy nói « Dans cet article, il s’agit de… » hoặc « L’article traite de… ».') },
          { t: 'mistakes', rows: [
            ['Ce document s’agit de la fête.', 'Ce document traite de la fête. / Il s’agit de la fête.', L('s’agir de: only with il.', 's’agir de: chỉ đi với il.')],
            ['La problématique est : est-ce qu’on doit… ?', 'La problématique est la suivante : faut-il… ?', L('A formal question, with inversion or faut-il.', 'Một câu hỏi trang trọng, với đảo ngữ hoặc faut-il.')]] },
        ]),
        mcq('w46d05-g-e1', 'grammar', 'presentations', L('Which sentence is correct?', 'Câu nào đúng?'), ['Cet article s’agit de la Fête des Lumières.', 'Dans cet article, il s’agit de la Fête des Lumières.', 'Il s’agit la Fête des Lumières.'], 1, L('il s’agit de: impersonal il + de.', 'il s’agit de: il phi ngôi + de.')),
        mcq('w46d05-g-e2', 'grammar', 'presentations', L('« Ce document … du Petit Journal. »', '« Ce document … du Petit Journal. » (Tài liệu này được trích từ Petit Journal.)'), ['expose', 'traite', 'est extrait'], 2, L('être extrait de = to be taken from.', 'être extrait de = được trích từ.')),
        text('w46d05-g-e3', 'grammar', 'presentations', L('Complete: « La problématique est la ___ : faut-il limiter le nombre de visiteurs ? »', 'Hoàn thành: « La problématique est la ___ : faut-il limiter le nombre de visiteurs ? »'), ['suivante'], L('la suivante (feminine, like problématique).', 'la suivante (giống cái, như problématique).'), { frame: 'La problématique est la ___ : faut-il limiter le nombre de visiteurs ?' }),
        order('w46d05-g-e4', 'grammar', 'argument', L('Put the plan in order.', 'Sắp xếp dàn ý.'),
          ['Ce document traite de…', 'La problématique est la suivante : …', 'D’une part… d’autre part…', 'Pour conclure, je prends position : …'], L('Document → question → arguments → position.', 'Tài liệu → vấn đề → lý lẽ → lập trường.'), ['D’une part… d’autre part…', 'Pour conclure, je prends position : …', 'Ce document traite de…', 'La problématique est la suivante : …']),
        mcq('w46d05-g-e5', 'grammar', 'presentations', L('Which is a well-formed central question?', 'Câu nào là một vấn đề trọng tâm được đặt đúng?'), ['Les visiteurs, beaucoup.', 'Faut-il limiter le nombre de visiteurs ?', 'Moi, j’aime la fête.'], 1, L('A real question, open to two answers.', 'Một câu hỏi thật, mở cho hai câu trả lời.')),
      ],
    },
    {
      id: 'w46d05-pron', type: 'pronunciation', skill: 'pronunciation', minutes: { 45: 6, 60: 8 }, outcomes: ['o-presenter-doc'],
      title: L('Pronunciation: the sound [ɲ]', 'Phát âm: âm [ɲ]'),
      steps: [
        info('w46d05-p-i1', L('gn = [ɲ], like Vietnamese « nh »', 'gn = [ɲ], giống « nh » trong tiếng Việt'), [
          { t: 'p', text: L('The letters gn make one sound, [ɲ], close to the Vietnamese « nh » in « nhà »: lumignon [ly.mi.ɲɔ̃], souligner [su.li.ɲe], signataire [si.ɲa.tɛʁ], Avignon [a.vi.ɲɔ̃]. Do not say [g] + [n].', 'Hai chữ gn tạo một âm duy nhất, [ɲ], gần với « nh » trong « nhà »: lumignon [ly.mi.ɲɔ̃], souligner [su.li.ɲe], signataire [si.ɲa.tɛʁ], Avignon [a.vi.ɲɔ̃]. Đừng đọc thành [g] + [n].') },
        ]),
        mcq('w46d05-p-e1', 'pronunciation', 'sounds', L('Listen. Which word do you hear?', 'Nghe. Bạn nghe thấy từ nào?'), ['soulever', 'souligner'], 1, L('[su.li.ɲe] — the [ɲ] of gn.', '[su.li.ɲe] — âm [ɲ] của gn.'), { audio: 'souligner' }),
        mcq('w46d05-p-e2', 'pronunciation', 'sounds', L('How is « gn » pronounced in « lumignon »?', '« gn » trong « lumignon » đọc thế nào?'), ['it is silent', '[g] + [n]', '[ɲ], like Vietnamese nh'], 2, L('One sound: [ly.mi.ɲɔ̃].', 'Một âm: [ly.mi.ɲɔ̃].'), { optionsVi: ['không đọc', '[g] + [n]', '[ɲ], như nh tiếng Việt'] }),
        dictation('w46d05-p-dict1', 'Les Lyonnais posent des lumignons sur leurs fenêtres.', L('lumignons [ly.mi.ɲɔ̃].', 'lumignons [ly.mi.ɲɔ̃].')),
      ],
    },
    {
      id: 'w46d05-listen', type: 'listening', skill: 'listening', minutes: { 45: 10, 60: 13 }, outcomes: ['o-presenter-doc', 'o-prendre-position'],
      title: L('Listening: Mei’s rehearsal', 'Nghe: Mei tập dượt'),
      steps: [
        { id: 'w46d05-l-d1', kind: 'dialogue', heading: L('« Fête des Lumières : trop de monde ? »', '« Lễ hội Ánh sáng: quá đông người? »'), context: L('Friday 10 September, 18 h, at Karim’s café. Mme Dubois has asked each student to present a short document on Monday. Mei rehearses; Yuki and Minh play the jury (Yuki times her). Mei speaks formally, as at an exam.', 'Thứ sáu, ngày 10 tháng chín, 18 giờ, ở quán cà phê của Karim. Cô Dubois yêu cầu mỗi học viên trình bày một tài liệu ngắn vào thứ hai. Mei tập dượt; Yuki và Minh đóng vai ban giám khảo (Yuki bấm giờ). Mei nói trang trọng, như trong kỳ thi.'), lines: [
          { sp: 'Mei', fr: 'Ce document est extrait du Petit Journal. Il traite de la Fête des Lumières, qui a lieu chaque année à Lyon autour du 8 décembre.', en: 'This document is taken from the Petit Journal. It deals with the Festival of Lights, which takes place in Lyon every year around 8 December.', vi: 'Tài liệu này được trích từ Petit Journal. Nó bàn về Lễ hội Ánh sáng, diễn ra hằng năm ở Lyon vào khoảng ngày 8 tháng mười hai.' },
          { sp: 'Mei', fr: 'D’abord, un peu d’histoire : le 8 décembre 1852, on inaugurait une statue de la Vierge à Fourvière. Les Lyonnais ont alors posé des lumignons sur leurs fenêtres, et la tradition est restée.', en: 'First, a little history: on 8 December 1852, a statue of the Virgin was being inaugurated at Fourvière. The people of Lyon then put little candles on their windowsills, and the tradition stayed.', vi: 'Trước hết, một chút lịch sử: ngày 8 tháng mười hai năm 1852, người ta khánh thành một bức tượng Đức Mẹ ở Fourvière. Khi đó người Lyon đặt những ngọn nến nhỏ trên bậu cửa sổ, và truyền thống ấy còn mãi.' },
          { sp: 'Mei', fr: 'Aujourd’hui, la fête attire des visiteurs du monde entier. La problématique est donc la suivante : faut-il limiter le nombre de visiteurs ?', en: 'Today the festival attracts visitors from all over the world. So the central question is this: should the number of visitors be limited?', vi: 'Ngày nay, lễ hội thu hút du khách khắp thế giới. Vậy vấn đề đặt ra là: có nên giới hạn số lượng du khách không?' },
          { sp: 'Mei', fr: 'D’une part, la foule pose des problèmes de sécurité, et certains habitants ne peuvent plus sortir de chez eux. D’autre part, c’est une fête populaire et gratuite : la limiter, ce serait trahir son esprit.', en: 'On the one hand, the crowd raises safety problems, and some residents can no longer leave their homes. On the other hand, it is a free, popular festival: limiting it would betray its spirit.', vi: 'Một mặt, đám đông gây ra vấn đề an ninh, và một số cư dân không thể ra khỏi nhà. Mặt khác, đây là một lễ hội bình dân và miễn phí: giới hạn nó sẽ là phản bội tinh thần của nó.' },
          { sp: 'Mei', fr: 'Je prends position : il ne faut pas limiter l’entrée, mais mieux organiser la circulation. Pour conclure, les lumignons des Lyonnais nous rappellent que cette fête appartient d’abord aux habitants.', en: 'I take a stand: entry should not be limited, but traffic should be better organised. To conclude, the Lyonnais’ little candles remind us that this festival belongs first of all to the residents.', vi: 'Tôi nêu lập trường: không nên giới hạn việc vào cửa, mà nên tổ chức việc đi lại tốt hơn. Để kết luận, những ngọn nến nhỏ của người Lyon nhắc chúng ta rằng lễ hội này trước hết thuộc về cư dân.' },
          { sp: 'Yuki', fr: 'Une minute vingt. Clair, mais un peu court !', en: 'One minute twenty. Clear, but a bit short!', vi: 'Một phút hai mươi giây. Rõ ràng, nhưng hơi ngắn!' },
          { sp: 'Minh', fr: 'Une question du jury : vous avez dit « trahir son esprit ». Pourriez-vous préciser ?', en: 'A question from the jury: you said “betray its spirit”. Could you be more precise?', vi: 'Một câu hỏi của ban giám khảo: bạn nói « phản bội tinh thần của nó ». Bạn có thể nói rõ hơn không?' },
          { sp: 'Mei', fr: 'Bien sûr. À l’origine, ce sont les habitants qui ont décoré leurs fenêtres. Une fête payante, ce ne serait plus leur fête.', en: 'Of course. Originally it was the residents who decorated their windows. A festival you have to pay for would no longer be their festival.', vi: 'Tất nhiên. Ban đầu, chính cư dân đã trang trí cửa sổ của họ. Một lễ hội phải trả tiền thì không còn là lễ hội của họ nữa.' }],
          glossary: [['inaugurer', L('to inaugurate, to open officially', 'khánh thành')], ['la Vierge', L('the Virgin Mary', 'Đức Mẹ Đồng Trinh')], ['trahir', L('to betray', 'phản bội')], ['appartenir à', L('to belong to', 'thuộc về')]] },
        mcq('w46d05-l-q1', 'listening', 'presentations', L('How does Mei begin?', 'Mei bắt đầu thế nào?'), ['With a joke', 'With her opinion', 'With the source and the subject of the document'], 2, L('« Ce document est extrait du… Il traite de… »', '« Tài liệu này được trích từ… Nó bàn về… »'), { optionsVi: ['Với một câu đùa', 'Với ý kiến của cô', 'Với nguồn và chủ đề của tài liệu'] }),
        mcq('w46d05-l-q2', 'listening', 'culture', L('Where does the Fête des Lumières come from?', 'Lễ hội Ánh sáng bắt nguồn từ đâu?'), ['From the 1998 Football World Cup', 'On 8 December 1852, the Lyonnais put lights in their windows for a statue of the Virgin at Fourvière', 'From the Exposition universelle of 1889'], 1, L('A tradition born in 1852.', 'Một truyền thống ra đời năm 1852.'), { optionsVi: ['Từ Cúp bóng đá thế giới năm 1998', 'Ngày 8 tháng mười hai năm 1852, người Lyon thắp đèn ở cửa sổ cho một bức tượng Đức Mẹ ở Fourvière', 'Từ Triển lãm Thế giới năm 1889'] }),
        mcq('w46d05-l-q3', 'listening', 'presentations', L('What is the problématique?', 'Vấn đề đặt ra là gì?'), ['Should the number of visitors be limited?', 'Is the festival beautiful?', 'When was Fourvière built?'], 0, L('« faut-il limiter le nombre de visiteurs ? »', '« có nên giới hạn số lượng du khách không? »'), { optionsVi: ['Có nên giới hạn số lượng du khách không?', 'Lễ hội có đẹp không?', 'Fourvière được xây khi nào?'] }),
        mcq('w46d05-l-q4', 'listening', 'argument', L('What position does Mei take?', 'Mei nêu lập trường gì?'), ['Do not limit entry, but organise traffic better', 'Sell tickets', 'Cancel the festival'], 0, L('« il ne faut pas limiter l’entrée, mais mieux organiser la circulation ».', '« không nên giới hạn việc vào cửa, mà nên tổ chức việc đi lại tốt hơn ».'), { optionsVi: ['Không giới hạn việc vào cửa, nhưng tổ chức đi lại tốt hơn', 'Bán vé', 'Hủy lễ hội'] }),
        mcq('w46d05-l-q5', 'listening', 'register', L('Minh: « Pourriez-vous préciser ? » — why vous?', 'Minh: « Pourriez-vous préciser ? » — vì sao dùng vous?'), ['He plays the jury, as at an exam', 'He is angry with Mei', 'It is a mistake'], 0, L('Role play: an examiner uses vous.', 'Đóng vai: giám khảo dùng vous.'), { optionsVi: ['Cậu đóng vai ban giám khảo, như trong kỳ thi', 'Cậu giận Mei', 'Đó là một lỗi'] }),
        dictation('w46d05-l-dict1', 'Ce document traite de la Fête des Lumières.', L('traite [tʁɛt]: the final -e is silent, the [t] is heard.', 'traite [tʁɛt]: chữ -e cuối không đọc, âm [t] vẫn nghe thấy.')),
      ],
    },
    {
      id: 'w46d05-speak', type: 'speaking', skill: 'speaking', minutes: { 45: 10, 60: 13 }, outcomes: ['o-presenter-doc', 'o-prendre-position'],
      title: L('Speaking: your three minutes', 'Nói: ba phút của bạn'),
      steps: [
        { id: 'w46d05-s1', kind: 'speak', skill: 'speaking',
          prompt: L('Present this document in one minute: an article from the Petit Journal, « Musées gratuits le premier dimanche du mois : une bonne idée ? ». Give the source, the subject and the problématique.', 'Trình bày tài liệu này trong một phút: một bài báo của Petit Journal, « Bảo tàng miễn phí vào chủ nhật đầu tiên của tháng: một ý hay? ». Nêu nguồn, chủ đề và vấn đề đặt ra.'),
          question: 'Présentez le document.', reference: 'Ce document est extrait du Petit Journal. Il s’agit d’un article sur les musées gratuits le premier dimanche du mois. La problématique est la suivante : faut-il rendre les musées gratuits pour attirer plus de visiteurs ?' },
        { id: 'w46d05-s2', kind: 'speak', skill: 'speaking',
          prompt: L('Now give two arguments (d’une part… d’autre part…) and take a position.', 'Bây giờ nêu hai lý lẽ (d’une part… d’autre part…) và nêu lập trường.'),
          question: 'Et vous, qu’en pensez-vous ?', reference: 'D’une part, la gratuité permet aux familles et aux étudiants de découvrir l’art. D’autre part, il y a alors beaucoup trop de monde. Je prends position : c’est une bonne idée, mais il faudrait réserver.' },
        { id: 'w46d05-s3', kind: 'speak', skill: 'speaking', optional45: true,
          prompt: L('The jury asks you to be more precise. Answer politely and give an example.', 'Ban giám khảo yêu cầu bạn nói rõ hơn. Trả lời lịch sự và đưa ra một ví dụ.'),
          question: 'Vous avez dit « trop de monde ». Pourriez-vous préciser ?', reference: 'Bien sûr. Par exemple, ces dimanches-là, dans les grands musées parisiens, il faut parfois attendre une heure.' },
      ],
    },
    {
      id: 'w46d05-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 5, 60: 7 }, outcomes: ['o-presenter-doc'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        mcq('w46d05-c1', 'grammar', 'presentations', L('Which sentence presents the source?', 'Câu nào giới thiệu nguồn?'), ['Ce document est extrait du Petit Journal.', 'Je prends position.', 'D’autre part, la foule est dangereuse.'], 0, L('être extrait de.', 'être extrait de.')),
        mcq('w46d05-c2', 'grammar', 'presentations', L('« Dans cet article, il … de la Fête des Lumières. »', '« Dans cet article, il … de la Fête des Lumières. »'), ['s’agit', 'agit', 'est'], 0, L('il s’agit de: impersonal il + the reflexive s’.', 'il s’agit de: il phi ngôi + đại từ phản thân s’.')),
        mcq('w46d05-c3', 'vocabulary', 'culture', L('What do the Lyonnais put on their windowsills on 8 December?', 'Ngày 8 tháng mười hai, người Lyon đặt gì trên bậu cửa sổ?'), ['lumignons', 'pralines', 'drapeaux'], 0, L('Little candles in glasses, since 1852.', 'Những ngọn nến nhỏ trong cốc, từ năm 1852.')),
        mcq('w46d05-c4', 'grammar', 'contrast', L('Review (Thursday): « … au premier texte, le second défend le projet. »', 'Ôn (thứ Năm): « … au premier texte, le second défend le projet. »'), ['Contrairement', 'De même', 'Pour conclure'], 0, L('contrairement à + noun.', 'contrairement à + danh từ.')),
      ],
    },
  ],
};

day.provenance.created = '2026-12-02';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-12-02', by: 'Claude (AI acting as French teacher) + automated QA', notes: "Presenting a document and taking a position: Ce document est extrait de…, traite de…, il s'agit de (impersonal only), la problématique est la suivante, d'une part… d'autre part, je prends position, pour conclure. Story: Mei rehearses at Karim's café (Friday 10 September), Yuki times her, Minh plays the jury (vous). Culture: the Fête des Lumières (8 December 1852, the statue of the Virgin at Fourvière, lumignons); free museums on the first Sunday of the month. Pronunciation: gn = [ɲ] (Vietnamese nh). Review: Yuki's timing was implausible for Mei's text → one minute twenty, « un peu court »; a distractor close to the truth (a light show of 2000; the modern festival dates from 1999) → the 1998 World Cup; « une fête avec des tickets » → payante; « très pleins » → beaucoup trop de monde; a check item with two possible answers (il traite de) fixed." };

module.exports = day;
