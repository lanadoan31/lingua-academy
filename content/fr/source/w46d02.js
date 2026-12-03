// Week 46 · Day 2 — Listening and pronunciation: fact, opinion or rumour? — markers of fact (dates, figures, a named source), of opinion (à mon avis, je trouve que, il est scandaleux que + subjunctive) and of unverified information (il paraît que, on dit que, soi-disant, the conditionnel of caution from week 43). Story: Tuesday 7 September, Linh and Bastien listen to a radio debate on the Louvre Pyramid at lunchtime. Culture: I. M. Pei's pyramid at the Louvre (opened 1989), the controversy of the 1980s, a famous rumour about the number of its panes. Pronunciation: hearing years and figures. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-un-fait', fr: 'fait', pos: 'noun', gender: 'm', article: 'le', plural: 'faits', ipa: 'fɛ', en: 'fact', vi: 'sự kiện, sự thật',
    ex: { fr: 'C’est un fait : la pyramide a ouvert en 1989.', en: 'It’s a fact: the pyramid opened in 1989.', vi: 'Đó là sự thật: kim tự tháp mở cửa năm 1989.' }, note: L('The t is often pronounced in « un fait » [fɛt] when it is alone at the end of a sentence; both [fɛ] and [fɛt] are heard.', 'Âm t thường được đọc trong « un fait » [fɛt] khi đứng một mình cuối câu; cả [fɛ] và [fɛt] đều nghe thấy.') },
  { id: 'v-soi-disant', fr: 'soi-disant', pos: 'adjective', ipa: 'swa.di.zɑ̃', en: 'so-called, supposedly', vi: 'gọi là, nghe đâu (nghi ngờ)',
    ex: { fr: 'C’est un soi-disant expert.', en: 'He’s a so-called expert.', vi: 'Đó là một kẻ tự xưng là chuyên gia.' }, note: L('Never changes form: une soi-disant experte. It shows doubt.', 'Không bao giờ đổi dạng: une soi-disant experte. Nó thể hiện sự nghi ngờ.') },
  { id: 'v-fiable', fr: 'fiable', pos: 'adjective', ipa: 'fjabl', en: 'reliable', vi: 'đáng tin cậy',
    ex: { fr: 'Cette source est-elle fiable ?', en: 'Is this source reliable?', vi: 'Nguồn này có đáng tin cậy không?' }, note: null },
  { id: 'v-il-parait', fr: 'il paraît que', pos: 'expression', ipa: 'il pa.ʁɛ kə', en: 'apparently, I’ve heard that', vi: 'nghe nói là',
    ex: { fr: 'Il paraît que la pyramide a 666 vitres.', en: 'Apparently the pyramid has 666 panes.', vi: 'Nghe nói kim tự tháp có 666 tấm kính.' }, note: L('+ indicative. It reports a rumour: you have not checked it.', '+ thức trần thuật. Nó thuật lại một lời đồn: bạn chưa kiểm chứng.') },
  { id: 'v-chiffre', fr: 'chiffre', pos: 'noun', gender: 'm', article: 'le', plural: 'chiffres', ipa: 'ʃifʁ', en: 'figure, number', vi: 'con số',
    ex: { fr: 'Ce chiffre est faux.', en: 'This figure is wrong.', vi: 'Con số này sai.' }, note: null },
  { id: 'v-pyramide', fr: 'pyramide', pos: 'noun', gender: 'f', article: 'la', plural: 'pyramides', ipa: 'pi.ʁa.mid', en: 'pyramid', vi: 'kim tự tháp',
    ex: { fr: 'La pyramide du Louvre est en verre.', en: 'The Louvre pyramid is made of glass.', vi: 'Kim tự tháp Louvre làm bằng kính.' }, note: null },
];

const day = {
  ...meta(46, 2, 'b2', L('Fact, opinion or rumour? — a radio debate', 'Sự thật, ý kiến hay tin đồn? — một cuộc tranh luận trên radio')),
  prerequisites: ['fr-b2-w46-d01'],
  outcomes: [
    { id: 'o-fait-opinion', ...L('Tell facts, opinions and unverified claims apart, by their markers.', 'Phân biệt sự thật, ý kiến và thông tin chưa kiểm chứng qua các dấu hiệu.') },
    { id: 'o-ecoute-debat', ...L('Follow a radio debate and say who thinks what.', 'Theo dõi một cuộc tranh luận trên radio và nói ai nghĩ gì.') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w46d02-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 5, 60: 7 }, outcomes: ['o-fait-opinion'],
      title: L('New words: checking what you hear', 'Từ mới: kiểm chứng điều bạn nghe'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w46d02-v-match', 'vocabulary', 'critical-reading', L('Match each word with its meaning.', 'Nối mỗi từ với nghĩa của nó.'),
          [['un fait', L('a fact', 'một sự thật')], ['soi-disant', L('so-called', 'tự xưng (nghi ngờ)')], ['fiable', L('reliable', 'đáng tin cậy')], ['il paraît que', L('apparently', 'nghe nói là')], ['un chiffre', L('a figure', 'một con số')], ['une pyramide', L('a pyramid', 'một kim tự tháp')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w46d02-v-e1', 'vocabulary', 'critical-reading', L('« Un soi-disant expert » — the speaker…', '« Un soi-disant expert » — người nói…'), ['is the expert', 'admires the expert', 'doubts that he is an expert'], 2, L('soi-disant shows doubt.', 'soi-disant thể hiện sự nghi ngờ.'), { optionsVi: ['chính là chuyên gia', 'ngưỡng mộ chuyên gia', 'nghi ngờ rằng ông ta là chuyên gia'] }),
      ],
    },
    {
      id: 'w46d02-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 7, 60: 9 }, outcomes: ['o-fait-opinion'],
      title: L('Grammar: three kinds of sentence', 'Ngữ pháp: ba loại câu'),
      grammarTopic: { id: 'g-fait-opinion-rumeur', level: 'b2', title: L('Fact, opinion or rumour: dates, figures and named sources; à mon avis, je trouve que, il est scandaleux que + subjunctive; il paraît que, on dit que, soi-disant, the conditionnel of caution', 'Sự thật, ý kiến hay tin đồn: ngày tháng, con số và nguồn có tên; à mon avis, je trouve que, il est scandaleux que + subjonctif; il paraît que, on dit que, soi-disant, conditionnel thận trọng') },
      steps: [
        info('w46d02-g-i1', L('Listen for the markers', 'Hãy nghe các dấu hiệu'), [
          { t: 'table', head: [L('Kind', 'Loại'), L('Markers', 'Dấu hiệu'), L('Example', 'Ví dụ')], rows: [
            [L('a fact', 'sự thật'), L('a date, a figure, a named source, the indicative', 'ngày tháng, con số, nguồn có tên, thức trần thuật'), 'La pyramide a ouvert en 1989.'],
            [L('an opinion', 'ý kiến'), 'à mon avis · je trouve que · il est scandaleux que + subjonctif', 'À mon avis, elle est magnifique.'],
            [L('an unverified claim', 'thông tin chưa kiểm chứng'), L('il paraît que · on dit que · soi-disant · the conditionnel (week 43)', 'il paraît que · on dit que · soi-disant · conditionnel (tuần 43)'), 'La pyramide aurait 666 vitres.']] },
          { t: 'p', text: L('A good listener asks three questions: Who says it? Can it be checked? Is it a judgement? The conditionnel is the journalist’s way to say « I have not checked »: « Le ministre serait malade » = he is said to be ill.', 'Một người nghe tốt đặt ba câu hỏi: Ai nói? Có kiểm chứng được không? Có phải là một nhận định không? Conditionnel là cách nhà báo nói « tôi chưa kiểm chứng »: « Le ministre serait malade » = nghe nói ông bộ trưởng bị ốm.') },
        ]),
        mcq('w46d02-g-e1', 'grammar', 'critical-reading', L('« La pyramide a été dessinée par l’architecte I. M. Pei. » This is…', '« La pyramide a été dessinée par l’architecte I. M. Pei. » Đây là…'), ['a rumour', 'an opinion', 'a fact'], 2, L('A name that can be checked, the indicative.', 'Một cái tên kiểm chứng được, thức trần thuật.'), { optionsVi: ['một tin đồn', 'một ý kiến', 'một sự thật'] }),
        mcq('w46d02-g-e2', 'grammar', 'critical-reading', L('« Il est scandaleux qu’on … du verre au Louvre ! » (mettre)', '« Il est scandaleux qu’on … du verre au Louvre ! » (mettre) (Thật đáng phẫn nộ khi người ta đặt kính ở Louvre!)'), ['met', 'mette', 'mettra'], 1, L('An opinion: il est scandaleux que + subjunctive.', 'Một ý kiến: il est scandaleux que + subjonctif.')),
        mcq('w46d02-g-e3', 'grammar', 'conditionnel', L('A journalist has not checked the figure: « La pyramide … 666 vitres. »', 'Nhà báo chưa kiểm chứng con số: « La pyramide … 666 vitres. »'), ['a', 'aurait', 'avait'], 1, L('The conditionnel of caution (week 43).', 'Conditionnel thận trọng (tuần 43).')),
        match('w46d02-g-e4', 'grammar', 'critical-reading', L('Match each sentence with its kind.', 'Nối mỗi câu với loại của nó.'),
          [['Il paraît que la pyramide va fermer.', L('a rumour', 'một tin đồn')], ['À mon avis, elle est trop moderne.', L('an opinion', 'một ý kiến')], ['Le musée a ouvert la pyramide en 1989.', L('a fact', 'một sự thật')]],
          L('Rumour, opinion, fact.', 'Tin đồn, ý kiến, sự thật.')),
      ],
    },
    {
      id: 'w46d02-listen', type: 'listening', skill: 'listening', minutes: { 45: 16, 60: 21 }, outcomes: ['o-fait-opinion', 'o-ecoute-debat'],
      title: L('Listening: « Faut-il aimer la pyramide ? »', 'Nghe: « Có nên yêu kim tự tháp không? »'),
      steps: [
        { id: 'w46d02-l-d1', kind: 'dialogue', heading: L('On the radio: two guests, one pyramid', 'Trên radio: hai khách mời, một kim tự tháp'), context: L('Tuesday 7 September, 12 h 30. Linh and Bastien eat a sandwich in a park and listen to a culture programme on a local radio. Two guests: an architect and a journalist. The presenter uses vous.', 'Thứ ba, ngày 7 tháng chín, 12 giờ 30. Linh và Bastien ăn bánh mì kẹp trong công viên và nghe một chương trình văn hóa trên một đài phát thanh địa phương. Hai khách mời: một kiến trúc sư và một nhà báo. Người dẫn chương trình xưng vous.'), lines: [
          { sp: 'La présentatrice', fr: 'Bonjour à tous. Aujourd’hui, un vieux débat : la pyramide du Louvre. Elle a été dessinée par l’architecte I. M. Pei et elle a ouvert au public en 1989. Madame l’architecte, vous l’aimez ?', en: 'Hello everyone. Today, an old debate: the Louvre pyramid. It was designed by the architect I. M. Pei and opened to the public in 1989. Madam architect, do you like it?', vi: 'Xin chào quý vị. Hôm nay, một cuộc tranh luận cũ: kim tự tháp Louvre. Nó được kiến trúc sư I. M. Pei thiết kế và mở cửa cho công chúng năm 1989. Thưa bà kiến trúc sư, bà có thích nó không?' },
          { sp: 'L’architecte', fr: 'Beaucoup. À mon avis, c’est une réussite : le verre laisse voir le palais, et l’entrée est enfin à la mesure du musée.', en: 'Very much. In my opinion it’s a success: the glass lets you see the palace, and the entrance is at last on the scale of the museum.', vi: 'Rất thích. Theo tôi, đó là một thành công: kính cho phép nhìn thấy cung điện, và lối vào cuối cùng cũng xứng tầm với bảo tàng.' },
          { sp: 'Le journaliste', fr: 'Je ne partage pas tout à fait votre point de vue. Dans les années 1980, beaucoup de Parisiens trouvaient scandaleux qu’on mette une pyramide moderne devant un palais royal. Et il paraît qu’elle a 666 vitres : le chiffre du diable !', en: 'I don’t entirely share your point of view. In the 1980s many Parisians found it scandalous to put a modern pyramid in front of a royal palace. And apparently it has 666 panes: the devil’s number!', vi: 'Tôi không hoàn toàn đồng quan điểm với bà. Vào những năm 1980, nhiều người Paris thấy thật đáng phẫn nộ khi đặt một kim tự tháp hiện đại trước một cung điện hoàng gia. Và nghe nói nó có 666 tấm kính: con số của quỷ dữ!' },
          { sp: 'L’architecte', fr: 'C’est une rumeur, et elle est fausse : le musée a compté les vitres, et ce n’est pas le bon chiffre. Une source fiable, c’est le musée, pas un roman !', en: 'That’s a rumour, and it’s false: the museum has counted the panes, and that’s not the right figure. A reliable source is the museum, not a novel!', vi: 'Đó là một tin đồn, và nó sai: bảo tàng đã đếm các tấm kính, và đó không phải con số đúng. Nguồn đáng tin cậy là bảo tàng, chứ không phải một cuốn tiểu thuyết!' },
          { sp: 'Le journaliste', fr: 'Je vous l’accorde. Mais vous reconnaissez que le débat a été très violent ?', en: 'I grant you that. But you admit that the debate was very violent?', vi: 'Tôi công nhận điều đó. Nhưng bà thừa nhận rằng cuộc tranh luận đã rất gay gắt chứ?' },
          { sp: 'L’architecte', fr: 'Bien sûr. Comme pour la tour Eiffel ! Aujourd’hui, des millions de visiteurs entrent par la pyramide chaque année.', en: 'Of course. Just like the Eiffel Tower! Today millions of visitors enter through the pyramid every year.', vi: 'Tất nhiên. Giống như tháp Eiffel vậy! Ngày nay hàng triệu du khách đi vào qua kim tự tháp mỗi năm.' }],
          glossary: [['scandaleux / scandaleuse', L('scandalous, outrageous', 'đáng phẫn nộ, tai tiếng')], ['I. M. Pei', L('Ieoh Ming Pei (1917–2019), Chinese-American architect', 'Ieoh Ming Pei (1917–2019), kiến trúc sư người Mỹ gốc Hoa')], ['une vitre', L('a pane of glass', 'một tấm kính')], ['une réussite', L('a success', 'một thành công')], ['à la mesure de', L('on the scale of, worthy of', 'xứng tầm với')], ['le diable', L('the devil', 'quỷ dữ')], ['un roman', L('a novel (here: a best-selling novel made the rumour famous)', 'một cuốn tiểu thuyết (ở đây: một cuốn tiểu thuyết bán chạy đã làm tin đồn nổi tiếng)')]] },
        { id: 'w46d02-l-d2', kind: 'dialogue', heading: L('After the programme', 'Sau chương trình'), context: L('Linh and Bastien (tu) talk about what they heard. Bastien is an architecture student.', 'Linh và Bastien (xưng tu) nói về điều họ vừa nghe. Bastien là sinh viên kiến trúc.'), lines: [
          { sp: 'Bastien', fr: 'Tu as remarqué ? Le journaliste a dit « il paraît que » : il n’avait pas vérifié son chiffre.', en: 'Did you notice? The journalist said “il paraît que”: he hadn’t checked his figure.', vi: 'Cậu có để ý không? Nhà báo nói « il paraît que »: ông ấy chưa kiểm chứng con số của mình.' },
          { sp: 'Linh', fr: 'Et l’architecte a donné une source : le musée. Mais « c’est une réussite », c’est son opinion, pas un fait.', en: 'And the architect gave a source: the museum. But “it’s a success” is her opinion, not a fact.', vi: 'Còn bà kiến trúc sư đưa ra một nguồn: bảo tàng. Nhưng « đó là một thành công » là ý kiến của bà ấy, không phải sự thật.' },
          { sp: 'Bastien', fr: 'Exactement. Moi, je suis d’accord avec elle, mais je suis architecte… enfin, presque. Je ne suis pas très objectif !', en: 'Exactly. I agree with her, but I’m an architect… well, almost. I’m not very objective!', vi: 'Chính xác. Mình thì đồng ý với bà ấy, nhưng mình là kiến trúc sư… à, gần như vậy. Mình không khách quan lắm đâu!' }],
          glossary: [['objectif / objective', L('objective, impartial', 'khách quan')]] },
        mcq('w46d02-l-q1', 'listening', 'culture', L('Who designed the Louvre pyramid, and when did it open?', 'Ai thiết kế kim tự tháp Louvre, và nó mở cửa khi nào?'), ['I. M. Pei; 1989', 'Gustave Eiffel; 1889', 'Le Corbusier; 1959'], 0, L('I. M. Pei; opened to the public in 1989.', 'I. M. Pei; mở cửa cho công chúng năm 1989.'), { optionsVi: ['I. M. Pei; năm 1989', 'Gustave Eiffel; năm 1889', 'Le Corbusier; năm 1959'] }),
        mcq('w46d02-l-q2', 'listening', 'critical-reading', L('« À mon avis, c’est une réussite. » This is…', '« À mon avis, c’est une réussite. » Đây là…'), ['an opinion', 'a fact', 'a rumour'], 0, L('à mon avis = an opinion.', 'à mon avis = một ý kiến.'), { optionsVi: ['một ý kiến', 'một sự thật', 'một tin đồn'] }),
        mcq('w46d02-l-q3', 'listening', 'critical-reading', L('The 666 panes: what is it, according to the architect?', '666 tấm kính: theo bà kiến trúc sư, đó là gì?'), ['A false rumour: the museum counted, and it is not the right figure', 'A fact checked by the museum', 'The architect’s own opinion'], 0, L('« C’est une rumeur, et elle est fausse » — the museum is the reliable source.', '« Đó là một tin đồn, và nó sai » — bảo tàng là nguồn đáng tin.'), { optionsVi: ['Một tin đồn sai: bảo tàng đã đếm, và đó không phải con số đúng', 'Một sự thật được bảo tàng kiểm chứng', 'Ý kiến riêng của bà kiến trúc sư'] }),
        mcq('w46d02-l-q4', 'listening', 'culture', L('Why were many Parisians angry in the 1980s?', 'Vì sao nhiều người Paris tức giận vào những năm 1980?'), ['A modern pyramid in front of a royal palace seemed scandalous to them', 'The museum closed for ten years', 'The pyramid was too expensive to visit'], 0, L('The old debate — like the Eiffel Tower in 1887.', 'Cuộc tranh luận cũ — giống tháp Eiffel năm 1887.'), { optionsVi: ['Họ thấy một kim tự tháp hiện đại trước cung điện hoàng gia là đáng phẫn nộ', 'Bảo tàng đóng cửa mười năm', 'Vào kim tự tháp quá đắt'] }),
        mcq('w46d02-l-q5', 'listening', 'critical-reading', L('Why does Bastien say he is « pas très objectif »?', 'Vì sao Bastien nói mình « pas très objectif »?'), ['He studies architecture, so he is on the architect’s side', 'He has never seen the pyramid', 'He did not listen'], 0, L('He knows his own bias: a good critical reflex.', 'Cậu biết thiên kiến của mình: một phản xạ phản biện tốt.'), { optionsVi: ['Cậu học kiến trúc, nên đứng về phía bà kiến trúc sư', 'Cậu chưa bao giờ thấy kim tự tháp', 'Cậu không nghe'] }),
        mcq('w46d02-l-q6', 'listening', 'debate', L('« Je vous l’accorde » — the journalist…', '« Je vous l’accorde » — nhà báo…'), ['concedes a point', 'refuses the point', 'changes the subject'], 0, L('Week 41: je te / vous l’accorde = I grant you that.', 'Tuần 41: je te / vous l’accorde = tôi công nhận điều đó.'), { optionsVi: ['nhượng bộ một điểm', 'bác bỏ điểm đó', 'đổi chủ đề'] }),
        dictation('w46d02-l-dict1', 'Il paraît qu’elle a six cent soixante-six vitres.', L('il paraît que → qu’ before a vowel.', 'il paraît que → qu’ trước nguyên âm.'), ['Il paraît qu’elle a 666 vitres.', 'Il paraît qu’elle a six-cent-soixante-six vitres.']),
      ],
    },
    {
      id: 'w46d02-pron', type: 'pronunciation', skill: 'pronunciation', minutes: { 45: 7, 60: 9 }, outcomes: ['o-ecoute-debat'],
      title: L('Pronunciation: hearing years and figures', 'Phát âm: nghe năm và con số'),
      steps: [
        info('w46d02-p-i1', L('Facts are often numbers', 'Sự thật thường là những con số'), [
          { t: 'p', text: L('To check a fact, you must hear the number right. French years: 1889 = mille huit cent quatre-vingt-neuf (or dix-huit cent quatre-vingt-neuf); 1989 = mille neuf cent quatre-vingt-neuf. Watch 70–99: soixante-dix (70), quatre-vingts (80), quatre-vingt-dix (90).', 'Để kiểm chứng một sự thật, bạn phải nghe đúng con số. Năm trong tiếng Pháp: 1889 = mille huit cent quatre-vingt-neuf (hoặc dix-huit cent quatre-vingt-neuf); 1989 = mille neuf cent quatre-vingt-neuf. Chú ý 70–99: soixante-dix (70), quatre-vingts (80), quatre-vingt-dix (90).') },
        ]),
        mcq('w46d02-p-e1', 'pronunciation', 'numbers', L('Listen. Which year?', 'Nghe. Năm nào?'), ['1979', '1989', '1999'], 1, L('quatre-vingt-neuf = 89.', 'quatre-vingt-neuf = 89.'), { audio: 'La pyramide a ouvert en mille neuf cent quatre-vingt-neuf.' }),
        mcq('w46d02-p-e2', 'pronunciation', 'numbers', L('Listen. Which year?', 'Nghe. Năm nào?'), ['1887', '1897', '1867'], 0, L('quatre-vingt-sept = 87.', 'quatre-vingt-sept = 87.'), { audio: 'La protestation a paru en mille huit cent quatre-vingt-sept.' }),
        mcq('w46d02-p-e3', 'pronunciation', 'numbers', L('Listen. Which number?', 'Nghe. Số nào?'), ['676', '666', '766'], 1, L('six cent soixante-six.', 'six cent soixante-six.'), { audio: 'six cent soixante-six' }),
        dictation('w46d02-p-dict1', 'Ce chiffre n’est pas fiable.', L('chiffre [ʃifʁ], fiable [fjabl].', 'chiffre [ʃifʁ], fiable [fjabl].')),
      ],
    },
    {
      id: 'w46d02-produce', type: 'production', skill: 'speaking', minutes: { 45: 5, 60: 7 }, outcomes: ['o-fait-opinion'],
      title: L('Speaking: fact or opinion?', 'Nói: sự thật hay ý kiến?'),
      steps: [
        { id: 'w46d02-s1', kind: 'speak', skill: 'speaking',
          prompt: L('Give one fact and one opinion about a famous building you know, and mark each clearly.', 'Nêu một sự thật và một ý kiến về một công trình nổi tiếng mà bạn biết, và đánh dấu rõ từng loại.'),
          question: 'Parle-moi d’un monument que tu aimes.', reference: 'C’est un fait : la tour Eiffel a été construite pour l’Exposition universelle de 1889. À mon avis, c’est le plus beau monument de Paris.' },
        { id: 'w46d02-s2', kind: 'speak', skill: 'speaking', optional45: true,
          prompt: L('A friend repeats a rumour. Answer with caution: say it is not checked and ask for the source.', 'Một người bạn nhắc lại một tin đồn. Trả lời thận trọng: nói rằng nó chưa được kiểm chứng và hỏi nguồn.'),
          question: 'Il paraît que la tour Eiffel va être repeinte en rose !', reference: 'Ah bon ? C’est une rumeur, non ? Tu as une source fiable ? Je ne crois pas que ce soit vrai.' },
      ],
    },
    {
      id: 'w46d02-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 5, 60: 7 }, outcomes: ['o-fait-opinion', 'o-ecoute-debat'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        mcq('w46d02-c1', 'grammar', 'critical-reading', L('Which sentence reports an unverified claim?', 'Câu nào thuật lại một thông tin chưa kiểm chứng?'), ['Le musée a ouvert en 1793.', 'Il paraît que le musée va fermer.', 'Je trouve ce musée magnifique.'], 1, L('il paraît que = a rumour.', 'il paraît que = một tin đồn.')),
        mcq('w46d02-c2', 'vocabulary', 'critical-reading', L('A source you can trust is…', 'Một nguồn bạn có thể tin là…'), ['fiable', 'soi-disant', 'partial'], 0, L('fiable = reliable.', 'fiable = đáng tin cậy.')),
        mcq('w46d02-c3', 'grammar', 'critical-reading', L('Review (Monday): « Le journaliste … que la pyramide a 666 vitres, mais c’est faux. »', 'Ôn (thứ Hai): « Le journaliste … que la pyramide a 666 vitres, mais c’est faux. »'), ['souligne', 'prétend', 'reconnaît'], 1, L('prétendre que: the reporter knows it is false.', 'prétendre que: người thuật lại biết điều đó sai.')),
        mcq('w46d02-c4', 'grammar', 'subjonctif', L('« Il est scandaleux que ce musée … fermé le dimanche. »', '« Il est scandaleux que ce musée … fermé le dimanche. »'), ['est', 'soit', 'sera'], 1, L('il est scandaleux que + subjunctive.', 'il est scandaleux que + subjonctif.')),
      ],
    },
  ],
};

day.provenance.created = '2026-12-02';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-12-02', by: 'Claude (AI acting as French teacher) + automated QA', notes: "Fact, opinion or rumour: dates, figures and named sources; à mon avis, il est scandaleux que + subjunctive; il paraît que, soi-disant, the conditionnel of caution. Story: Linh and Bastien listen to a radio debate on the Louvre Pyramid (Tuesday 7 September). Culture: I. M. Pei's pyramid (opened 1989), the 1980s controversy, the false « 666 panes » rumour made famous by a novel, the Louvre as a museum since 1793. Pronunciation: hearing years and figures (TTS-safe items, no intonation judgements). Review: soi-disant translated as tự xưng; quoted French kept in Vietnamese stems; the dictation now accepts the figure 666 in digits; scandaleux glossed." };

module.exports = day;
