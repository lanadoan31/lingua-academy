// Week 41 · Day 3 — Reading: degrees of certainty in a text (sans aucun doute, certainement, probablement, sans doute = probably, peut-être, apparemment, il paraît que, prétendre); who is sure of what; « Lettre de Hanoï n° 6 » (the Panthéon debate at the family dinner), the café philo flyer on the phrase Voltaire never wrote, Mme Dubois's comment on the salons. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-sans-doute', fr: 'sans doute', pos: 'expression', ipa: 'sɑ̃ dut', en: 'probably (not « without doubt »!)', vi: 'có lẽ (không phải « chắc chắn »!)',
    ex: { fr: 'Elle viendra sans doute vendredi.', en: 'She will probably come on Friday.', vi: 'Có lẽ thứ sáu cô ấy sẽ đến.' }, note: L('A famous false friend: today sans doute = probably. For « without any doubt », say sans aucun doute.', 'Một từ dễ nhầm nổi tiếng: ngày nay sans doute = có lẽ. Muốn nói « không chút nghi ngờ », hãy dùng sans aucun doute.') },
  { id: 'v-sans-aucun-doute', fr: 'sans aucun doute', pos: 'expression', ipa: 'sɑ̃.zo.kœ̃ dut', en: 'without any doubt, certainly', vi: 'chắc chắn, không chút nghi ngờ',
    ex: { fr: 'C’est sans aucun doute la meilleure soupe de Hanoï.', en: 'It is without any doubt the best soup in Hanoi.', vi: 'Đó chắc chắn là món súp ngon nhất Hà Nội.' }, note: L('Liaison: sans‿aucun [sɑ̃.zo.kœ̃].', 'Nối âm: sans‿aucun [sɑ̃.zo.kœ̃].') },
  { id: 'v-probablement', fr: 'probablement', pos: 'adverb', ipa: 'pʁɔ.ba.blə.mɑ̃', en: 'probably', vi: 'có lẽ, nhiều khả năng',
    ex: { fr: 'Je l’écrirai probablement demain.', en: 'I will probably write it tomorrow.', vi: 'Có lẽ mai tôi sẽ viết nó.' }, note: L('Same meaning as sans doute. In compound tenses it goes between the auxiliary and the participle: il est probablement parti.', 'Cùng nghĩa với sans doute. Ở thì kép, đứng sau trợ động từ: il est probablement parti.') },
  { id: 'v-apparemment', fr: 'apparemment', pos: 'adverb', ipa: 'a.pa.ʁa.mɑ̃', en: 'apparently, it seems', vi: 'có vẻ như, hình như',
    ex: { fr: 'Apparemment, le café philo a du succès.', en: 'Apparently, the philosophy café is a success.', vi: 'Có vẻ như buổi cà phê triết học rất thành công.' }, note: L('-emment is said [a.mɑ̃], like évidemment.', '-emment đọc là [a.mɑ̃], giống évidemment.') },
  { id: 'v-certainement', fr: 'certainement', pos: 'adverb', ipa: 'sɛʁ.tɛn.mɑ̃', en: 'certainly; (often) very probably', vi: 'chắc chắn; (thường) rất có thể',
    ex: { fr: 'Il a certainement raison.', en: 'He is very probably right.', vi: 'Rất có thể anh ấy đúng.' }, note: L('Careful: in conversation certainement is often a little weaker than « certainly » — closer to « very probably ». As an answer, « Certainement ! » = « Of course! ».', 'Chú ý: khi nói chuyện, certainement thường yếu hơn « chắc chắn » một chút — gần với « rất có thể ». Khi dùng để trả lời, « Certainement ! » = « Tất nhiên rồi! ».') },
  { id: 'v-pretendre', fr: 'prétendre', pos: 'verb', ipa: 'pʁe.tɑ̃dʁ', en: 'to claim (something that may be false)', vi: 'quả quyết, cho rằng (điều chưa chắc đúng)',
    ex: { fr: 'Il prétend que Voltaire a écrit cette phrase.', en: 'He claims that Voltaire wrote this sentence.', vi: 'Anh ta quả quyết rằng Voltaire đã viết câu này.' }, note: L('A false friend: prétendre = to claim; to pretend = faire semblant. Conjugated like attendre: je prétends, il prétend.', 'Từ dễ nhầm: prétendre = quả quyết; giả vờ = faire semblant. Chia như attendre: je prétends, il prétend.') },
  { id: 'v-a-tort', fr: 'à tort', pos: 'expression', ipa: 'a tɔʁ', en: 'wrongly, mistakenly', vi: 'một cách sai lầm, nhầm',
    ex: { fr: 'On attribue souvent cette phrase à Voltaire, à tort.', en: 'This sentence is often wrongly attributed to Voltaire.', vi: 'Người ta thường gán câu này cho Voltaire, một cách sai lầm.' }, note: L('From avoir tort (to be wrong). The opposite: à juste titre (rightly).', 'Từ avoir tort (sai). Trái nghĩa: à juste titre (đúng, có lý).') },
  { id: 'v-douter', fr: 'douter (de)', pos: 'verb', ipa: 'du.te', en: 'to doubt', vi: 'nghi ngờ',
    ex: { fr: 'Je doute de cette information.', en: 'I doubt this information.', vi: 'Tôi nghi ngờ thông tin này.' }, note: L('douter de + noun. (douter que + a clause needs the subjunctive: week 42.)', 'douter de + danh từ. (douter que + mệnh đề cần thức giả định: tuần 42.)') },
];

const day = {
  ...meta(41, 3, 'b2', L('« Sans doute… » — how sure is the author?', '« Có lẽ… » — tác giả chắc chắn đến mức nào?')),
  prerequisites: ['fr-b2-w41-d02'],
  outcomes: [
    { id: 'o-certainty', ...L('Recognise how sure a writer is (sans aucun doute, probablement, sans doute, peut-être, apparemment, il paraît que) and tell facts from claims.', 'Nhận ra người viết chắc chắn đến mức nào (sans aucun doute, probablement, sans doute, peut-être, apparemment, il paraît que) và phân biệt sự thật với lời khẳng định.') },
    { id: 'o-read-debate', ...L('Follow who thinks what in a text that reports a debate.', 'Theo dõi ai nghĩ gì trong một văn bản thuật lại một cuộc tranh luận.') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w41d03-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 5, 60: 7 }, outcomes: ['o-certainty'],
      title: L('New words: how sure are you?', 'Từ mới: bạn chắc chắn đến mức nào?'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w41d03-v-match', 'vocabulary', 'nuance', L('Match each word with its meaning.', 'Nối mỗi từ với nghĩa của nó.'),
          [['sans doute', L('probably', 'có lẽ')], ['sans aucun doute', L('without any doubt', 'chắc chắn')], ['apparemment', L('apparently', 'có vẻ như')], ['prétendre', L('to claim', 'quả quyết')],
           ['à tort', L('wrongly', 'một cách sai lầm')], ['douter de', L('to doubt', 'nghi ngờ')]],
          L('Watch the two false friends: sans doute and prétendre.', 'Hãy chú ý hai từ dễ nhầm: sans doute và prétendre.')),
        mcq('w41d03-v-e1', 'vocabulary', 'nuance', L('« Il prétend que c’est vrai. » prétendre means…', '« Il prétend que c’est vrai. » prétendre nghĩa là…'), ['to pretend', 'to claim', 'to prove'], 1, L('prétendre = to claim (and the speaker may doubt it). To pretend = faire semblant.', 'prétendre = quả quyết (và người nói có thể nghi ngờ điều đó). Giả vờ = faire semblant.'), { optionsVi: ['giả vờ', 'quả quyết', 'chứng minh'] }),
      ],
    },
    {
      id: 'w41d03-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 8, 60: 10 }, outcomes: ['o-certainty'],
      title: L('Grammar: the scale of certainty', 'Ngữ pháp: thang đo mức độ chắc chắn'),
      grammarTopic: { id: 'g-certainty-scale', level: 'b2', title: L('Degrees of certainty in a text: sans aucun doute, certainement, probablement, sans doute, peut-être, apparemment, il paraît que; prétendre; reading claims critically', 'Mức độ chắc chắn trong văn bản: sans aucun doute, certainement, probablement, sans doute, peut-être, apparemment, il paraît que; prétendre; đọc lời khẳng định một cách có phê phán') },
      steps: [
        info('w41d03-g-i1', L('Every author places a little sign on each sentence', 'Mỗi tác giả đặt một dấu hiệu nhỏ lên từng câu'), [
          { t: 'objective', text: L('A B2 reader does not only understand what a text says, but how sure the author is — and who is speaking. Small adverbs carry this information.', 'Người đọc B2 không chỉ hiểu văn bản nói gì, mà còn hiểu tác giả chắc chắn đến mức nào — và ai đang nói. Những trạng từ nhỏ mang thông tin này.') },
          { t: 'table', head: [L('Certainty', 'Mức chắc chắn'), L('French', 'Tiếng Pháp'), L('Note', 'Ghi chú')], rows: [
            [L('sure', 'chắc chắn'), 'sans aucun doute · évidemment', L('the author is sure', 'tác giả chắc chắn')],
            [L('very probable', 'rất có thể'), 'certainement', L('often a little less than « certainly »', 'thường yếu hơn « chắc chắn » một chút')],
            [L('probable', 'nhiều khả năng'), 'probablement · sans doute', L('sans doute = probably!', 'sans doute = có lẽ!')],
            [L('possible', 'có thể'), 'peut-être', L('maybe', 'có thể, biết đâu')],
            [L('from what one sees', 'theo những gì thấy được'), 'apparemment', L('the author has not checked', 'tác giả chưa kiểm chứng')],
            [L('heard from others', 'nghe người khác nói'), 'il paraît que · on dit que · selon X', L('reported, not checked', 'được thuật lại, chưa kiểm chứng')]] },
          { t: 'p', text: L('Verbs also judge: « X affirme / explique que… » is neutral; « X prétend que… » suggests the author doubts it. All these expressions take the indicative: il paraît que c’est vrai, il est probablement parti.', 'Động từ cũng thể hiện sự đánh giá: « X affirme / explique que… » là trung tính; « X prétend que… » gợi ý tác giả nghi ngờ. Tất cả các cách nói này đi với thức trần thuật: il paraît que c’est vrai, il est probablement parti.') },
          { t: 'mistakes', rows: [
            ['Il viendra sans doute. (pour dire : j’en suis sûr)', 'Il viendra sans aucun doute.', L('sans doute = probably; sans aucun doute = certainly. The most famous trap of this lesson.', 'sans doute = có lẽ; sans aucun doute = chắc chắn. Bẫy nổi tiếng nhất của bài này.')],
            ['Il prétend dormir. (pour dire : il a les yeux fermés, mais il ne dort pas)', 'Il fait semblant de dormir.', L('to pretend = faire semblant; prétendre = to claim.', 'giả vờ = faire semblant; prétendre = quả quyết.')]] },
        ]),
        mcq('w41d03-g-e1', 'grammar', 'nuance', L('« Elle viendra sans doute. » The speaker is…', '« Elle viendra sans doute. » Người nói…'), ['sure she will come', 'fairly sure: she will probably come', 'sure she will not come'], 1, L('sans doute = probably.', 'sans doute = có lẽ.'), { optionsVi: ['chắc chắn cô ấy sẽ đến', 'khá chắc: có lẽ cô ấy sẽ đến', 'chắc chắn cô ấy sẽ không đến'] }),
        mcq('w41d03-g-e2', 'grammar', 'nuance', L('Which sentence shows that the author has NOT checked the information?', 'Câu nào cho thấy tác giả CHƯA kiểm chứng thông tin?'), ['Il paraît que le café ferme en septembre.', 'Le café ferme en septembre.', 'Le café ferme sans aucun doute en septembre.'], 0, L('il paraît que = I heard it, I have not checked.', 'il paraît que = tôi nghe nói, tôi chưa kiểm chứng.')),
        order('w41d03-g-e3', 'grammar', 'nuance', L('Order from the most sure to the least sure.', 'Sắp xếp từ chắc chắn nhất đến ít chắc chắn nhất.'),
          ['sans aucun doute', 'probablement', 'peut-être'], L('sure → probable → possible.', 'chắc chắn → nhiều khả năng → có thể.'), ['peut-être', 'sans aucun doute', 'probablement']),
        mcq('w41d03-g-e4', 'grammar', 'nuance', L('« Il prétend qu’il a tout lu. » What does the writer suggest?', '« Il prétend qu’il a tout lu. » Người viết gợi ý điều gì?'), ['He has certainly read everything', 'He is pretending to read', 'He says so, but the writer doubts it'], 2, L('prétendre que: a claim the writer does not fully believe.', 'prétendre que: một lời khẳng định mà người viết không hoàn toàn tin.'), { optionsVi: ['Chắc chắn anh ta đã đọc hết', 'Anh ta giả vờ đọc', 'Anh ta nói vậy, nhưng người viết nghi ngờ'] }),
        text('w41d03-g-e5', 'grammar', 'nuance', L('Make it certain: « C’est ___ ___ ___ la meilleure soupe de Hanoï. » (without any doubt — three words)', 'Hãy làm cho câu chắc chắn: « C’est ___ ___ ___ la meilleure soupe de Hanoï. » (chắc chắn — ba từ)'), ['sans aucun doute'], L('sans aucun doute = certainly; sans doute alone = probably.', 'sans aucun doute = chắc chắn; chỉ sans doute = có lẽ.'), { frame: 'C’est ___ la meilleure soupe de Hanoï.' }),
      ],
    },
    {
      id: 'w41d03-read', type: 'reading', skill: 'reading', minutes: { 45: 20, 60: 27 }, outcomes: ['o-certainty', 'o-read-debate'],
      title: L('Reading: a family debate, a famous false quotation, a teacher’s comment', 'Đọc: một cuộc tranh luận gia đình, một câu trích dẫn sai nổi tiếng, lời bình của cô giáo'),
      steps: [
        { id: 'w41d03-r-text1', kind: 'reading', heading: L('Le blog de la classe — « Lettre de Hanoï n° 6 : le débat du Panthéon »', 'Blog của lớp — « Thư từ Hà Nội số 6: cuộc tranh luận về điện Panthéon »'), words: 192, origin: 'original',
          intro: L('Wednesday 4 August. Linh’s last letter from Hanoi. Thu arrived on Monday with a debate topic: the inscription on the Panthéon, « Aux grands hommes la patrie reconnaissante ».', 'Thứ tư, ngày 4 tháng tám. Lá thư cuối cùng của Linh từ Hà Nội. Thu đến hôm thứ hai cùng một chủ đề tranh luận: dòng chữ trên điện Panthéon, « Aux grands hommes la patrie reconnaissante » (Tổ quốc biết ơn các vĩ nhân).'),
          paras: [
            'Chers amis,',
            'Lundi midi, Thu est arrivée avec sa valise… et son sujet de débat. Grand-mère lui avait gardé un bol de phở. Le soir, pendant le dîner, Thu a expliqué le Panthéon en vietnamien, puis elle a donné sa {{thèse|a-these}} : « Aux grands hommes », c’est une phrase d’une autre époque ; il faudrait la changer.',
            'Nam n’était pas du tout d’accord. Pour lui, on ne {{touche pas à l’histoire|a-toucher}}. Il prétend même qu’une vieille phrase est {{forcément|a-forcement}} plus belle qu’une nouvelle ! Mon père, lui, était plutôt d’accord avec Thu. Ma mère a dit : « Mangez, ça va être froid. » Apparemment, chez nous aussi, on aime débattre à table.',
            'Et Grand-mère ? Elle a écouté tout le monde, puis elle a dit (je traduis) : « Une vieille phrase raconte son époque. Il ne faut pas l’{{effacer|a-effacer}}. Cependant, rien ne nous {{empêche|a-empeche}} d’en écrire une nouvelle à côté. » Silence. Thu et Nam étaient d’accord… avec elle !',
            'Il me reste une chose à faire avant vendredi : la dernière page de l’album, en français. Je l’écrirai probablement demain matin, {{au calme|a-calme}}.',
            'À très bientôt à Lyon,',
            'Linh'],
          annotations: {
            'a-these': { fr: 'une thèse', en: 'a thesis, the position one defends', vi: 'luận điểm, quan điểm mình bảo vệ', note: null },
            'a-calme': { fr: 'au calme', en: 'in peace and quiet', vi: 'trong yên tĩnh', note: null },
            'a-forcement': { fr: 'forcément', en: 'necessarily, inevitably', vi: 'nhất định, tất yếu', note: null },
            'a-toucher': { fr: 'ne pas toucher à', en: 'not to touch, not to change (something precious)', vi: 'không động đến, không thay đổi (điều quý giá)', note: null },
            'a-effacer': { fr: 'effacer', en: 'to erase', vi: 'xóa', note: null },
            'a-empeche': { fr: 'rien ne nous empêche de…', en: 'nothing stops us from…', vi: 'không có gì ngăn cản chúng ta…', note: null } } },
        mcq('w41d03-r-q1', 'reading', 'nuance', L('What was Thu’s thesis?', 'Luận điểm của Thu là gì?'), ['The Panthéon should close', 'The inscription belongs to another time and should change', 'Phở is better in Paris'], 1, L('c’est une phrase d’une autre époque ; il faudrait la changer.', 'đó là một câu của thời khác; nên thay đổi nó.'), { optionsVi: ['Điện Panthéon nên đóng cửa', 'Dòng chữ thuộc về một thời khác và nên thay đổi', 'Phở ở Paris ngon hơn'] }),
        mcq('w41d03-r-q2', 'reading', 'nuance', L('Linh writes « Il prétend même qu’une vieille phrase est forcément plus belle ». What does prétend show?', 'Linh viết « Il prétend même qu’une vieille phrase est forcément plus belle ». Từ prétend cho thấy điều gì?'), ['Linh doubts her brother’s claim', 'Nam is pretending', 'Linh agrees with Nam'], 0, L('prétendre = to claim — and Linh is not convinced (même adds a smile).', 'prétendre = quả quyết — và Linh không bị thuyết phục (même thêm một chút hài hước).'), { optionsVi: ['Linh nghi ngờ lời khẳng định của em trai', 'Nam đang giả vờ', 'Linh đồng ý với Nam'] }),
        match('w41d03-r-q3', 'reading', 'nuance', L('Who thought what?', 'Ai nghĩ gì?'),
          [['Thu', L('change the sentence', 'thay câu chữ')], ['Nam', L('do not touch history', 'đừng đụng đến lịch sử')], ['le père', L('rather agreed with Thu', 'khá đồng ý với Thu')], ['la grand-mère', L('keep the old one, write a new one beside it', 'giữ câu cũ, viết câu mới bên cạnh')]],
          L('A good reader follows each voice in a reported debate.', 'Người đọc giỏi theo dõi từng tiếng nói trong một cuộc tranh luận được thuật lại.')),
        mcq('w41d03-r-q4', 'reading', 'nuance', L('« Apparemment, chez nous aussi, on aime débattre à table. » Linh is…', '« Apparemment, chez nous aussi, on aime débattre à table. » Linh…'), ['giving a scientific fact', 'drawing a smiling conclusion from what she saw', 'quoting her grandmother'], 1, L('apparemment = from what she saw at dinner — not a general rule.', 'apparemment = theo những gì cô thấy trong bữa tối — không phải quy luật chung.'), { optionsVi: ['đưa ra một sự thật khoa học', 'rút ra một kết luận vui vẻ từ những gì cô thấy', 'trích lời bà'] }),
        mcq('w41d03-r-q5', 'reading', 'connectors', L('In Grandmother’s answer, what does « Cependant » do?', 'Trong câu trả lời của Bà, « Cependant » có chức năng gì?'), ['It adds an argument for Nam', 'It ends the debate', 'It turns from « keep the old sentence » to « write a new one too »'], 2, L('Concession to Nam (keep it), then a step towards Thu (add one): a synthesis.', 'Nhượng bộ với Nam (giữ lại), rồi bước về phía Thu (thêm câu mới): một sự tổng hợp.'), { optionsVi: ['Nó thêm lý lẽ cho Nam', 'Nó kết thúc cuộc tranh luận', 'Nó chuyển từ « giữ câu cũ » sang « viết thêm câu mới »'] }),
        mcq('w41d03-r-q6', 'reading', 'nuance', L('When will Linh write the album’s last page?', 'Khi nào Linh sẽ viết trang cuối của cuốn album?'), ['She has already written it', 'Probably on Thursday morning', 'In Lyon'], 1, L('« Je l’écrirai probablement demain matin » — the letter is from Wednesday: probable, not certain.', '« Je l’écrirai probablement demain matin » — thư viết hôm thứ tư: có thể, chưa chắc chắn.'), { optionsVi: ['Cô đã viết xong rồi', 'Có lẽ vào sáng thứ năm', 'Ở Lyon'] }),
        { id: 'w41d03-r-text2', kind: 'reading', heading: L('Hugo’s flyer for Friday — « Une phrase que Voltaire n’a jamais écrite »', 'Tờ rơi của Hugo cho thứ sáu — « Một câu Voltaire chưa bao giờ viết »'), words: 138, origin: 'original',
          intro: L('Hugo prepares a small flyer for the café philo and puts this box on the back.', 'Hugo chuẩn bị một tờ rơi nhỏ cho buổi cà phê triết học và đặt khung này ở mặt sau.'),
          paras: [
            '« Je ne suis pas d’accord avec ce que vous dites, mais je {{me battrai jusqu’à la mort|a-battre}} pour que vous ayez le droit de le dire. »',
            'On attribue souvent cette phrase à Voltaire. Or, on ne la trouve dans aucun de ses textes. Elle vient d’un livre en anglais sur Voltaire, publié en 1906 par Evelyn Beatrice Hall, sous le nom de S. G. Tallentyre. L’auteure voulait sans doute résumer la {{pensée|a-pensee}} du philosophe, et elle l’a probablement bien résumée : Voltaire a défendu la {{tolérance|a-tolerance}}, par exemple dans son Traité sur la tolérance, en 1763.',
            'Néanmoins, la phrase n’est pas de lui. Elle est citée, à tort, dans des journaux, des discours et de très nombreux messages.',
            '{{Moralité|a-moralite}} : avant de citer, vérifiez vos sources. C’est sans aucun doute la première règle du débat !'],
          annotations: {
            'a-battre': { fr: 'se battre (pour)… jusqu’à la mort', en: 'to fight (for)… to the death', vi: 'chiến đấu (vì)… đến chết', note: L('ayez = subjunctive of avoir, after pour que (week 35).', 'ayez = giả định của avoir, sau pour que (tuần 35).') },
            'a-pensee': { fr: 'la pensée', en: 'thought, way of thinking', vi: 'tư tưởng, suy nghĩ', note: null },
            'a-moralite': { fr: 'moralité', en: 'the moral (of a story)', vi: 'bài học rút ra', note: null },
            'a-tolerance': { fr: 'la tolérance', en: 'tolerance: accepting ideas and religions different from yours', vi: 'sự khoan dung: chấp nhận những tư tưởng và tôn giáo khác mình', note: null } } },
        mcq('w41d03-r-q7', 'reading', 'culture', L('Who wrote the famous sentence?', 'Ai đã viết câu nói nổi tiếng này?'), ['Evelyn Beatrice Hall, in a book in English (1906)', 'Voltaire, in 1763', 'Nobody knows'], 0, L('Elle vient d’un livre en anglais… publié en 1906 par Evelyn Beatrice Hall.', 'Nó đến từ một cuốn sách tiếng Anh… xuất bản năm 1906 bởi Evelyn Beatrice Hall.'), { optionsVi: ['Evelyn Beatrice Hall, trong một cuốn sách tiếng Anh (1906)', 'Voltaire, năm 1763', 'Không ai biết'] }),
        mcq('w41d03-r-q8', 'reading', 'connectors', L('« On attribue souvent cette phrase à Voltaire. Or, on ne la trouve dans aucun de ses textes. » What does Or do?', '« Người ta thường gán câu này cho Voltaire. Or, không tìm thấy nó trong bất kỳ văn bản nào của ông. » Or có chức năng gì?'), ['It adds a second example', 'It brings in the fact that destroys the common belief', 'It means « or else »'], 1, L('The new fact turns the reasoning: the attribution is wrong.', 'Dữ kiện mới làm xoay chuyển lập luận: việc gán câu này là sai.'), { optionsVi: ['Nó thêm một ví dụ thứ hai', 'Nó đưa vào dữ kiện phá vỡ niềm tin phổ biến', 'Nó có nghĩa « nếu không thì »'] }),
        mcq('w41d03-r-q9', 'reading', 'nuance', L('How sure is Hugo that Hall wanted to sum up Voltaire’s thought?', 'Hugo chắc chắn đến mức nào rằng Hall muốn tóm tắt tư tưởng của Voltaire?'), ['Completely sure', 'Not sure at all', 'Fairly sure — « sans doute » = probably'], 2, L('sans doute = probably; for the rule about sources he writes sans aucun doute.', 'sans doute = có lẽ; với quy tắc về nguồn, anh viết sans aucun doute.'), { optionsVi: ['Hoàn toàn chắc chắn', 'Hoàn toàn không chắc', 'Khá chắc — « sans doute » = có lẽ'] }),
        text('w41d03-r-q10', 'reading', 'culture', L('In which year did Voltaire publish his Traité sur la tolérance? (digits)', 'Voltaire xuất bản Traité sur la tolérance (Luận về lòng khoan dung) năm nào? (chữ số)'), ['1763'], L('par exemple dans son Traité sur la tolérance, en 1763.', 'chẳng hạn trong Traité sur la tolérance, năm 1763.')),
        { id: 'w41d03-r-text3', kind: 'reading', heading: L('A comment under « Lettre de Hanoï n° 6 »', 'Một bình luận dưới « Thư từ Hà Nội số 6 »'), words: 59, origin: 'original',
          intro: L('Wednesday evening, from Brittany, Mme Dubois answers on the blog.', 'Tối thứ tư, từ Bretagne, cô Dubois trả lời trên blog.'),
          paras: [
            'Chère Linh, votre grand-mère est sans aucun doute une grande philosophe ! Au XVIIIe siècle, à Paris, des femmes comme Madame Geoffrin recevaient chez elles des écrivains et des philosophes pour discuter des idées nouvelles : on appelait cela un {{salon|a-salon}}. Il me semble que votre dîner était un vrai salon, avec du phở en plus. Bon voyage vendredi ! Cô Dubois'],
          annotations: {
            'a-salon': { fr: 'un salon (au XVIIIe siècle)', en: 'a salon: a regular gathering in a private home to discuss ideas', vi: 'salon: buổi gặp gỡ thường kỳ tại nhà riêng để bàn luận tư tưởng', note: L('Also the everyday word for a living room.', 'Cũng là từ thông dụng chỉ phòng khách.') } } },
        mcq('w41d03-r-q11', 'reading', 'culture', L('What was a salon in eighteenth-century Paris?', 'Salon ở Paris thế kỷ XVIII là gì?'), ['A shop for hairdressers', 'A meeting in a private home where writers and philosophers discussed ideas', 'A room in the Panthéon'], 1, L('des femmes comme Madame Geoffrin recevaient chez elles des écrivains et des philosophes.', 'những phụ nữ như bà Geoffrin tiếp đón các nhà văn và triết gia tại nhà.'), { optionsVi: ['Một tiệm làm tóc', 'Buổi gặp gỡ tại nhà riêng nơi nhà văn và triết gia bàn luận tư tưởng', 'Một gian phòng trong điện Panthéon'] }),
        mcq('w41d03-r-q12', 'reading', 'register', L('Why does Mme Dubois sign « Cô Dubois »?', 'Vì sao cô Dubois ký tên « Cô Dubois »?'), ['It is her first name', 'She is learning Vietnamese and uses the word for « teacher »', 'It is a mistake'], 1, L('She has been learning Vietnamese since April; cô = (female) teacher.', 'Cô học tiếng Việt từ tháng tư; cô = cô giáo.'), { optionsVi: ['Đó là tên của cô', 'Cô đang học tiếng Việt và dùng từ chỉ « cô giáo »', 'Đó là một lỗi'] }),
      ],
    },
    {
      id: 'w41d03-produce', type: 'production', skill: 'writing', minutes: { 45: 7, 60: 9 }, outcomes: ['o-certainty', 'o-read-debate'],
      title: L('Writing: a comment on the blog', 'Viết: một bình luận trên blog'),
      steps: [
        { id: 'w41d03-w1', kind: 'write', skill: 'writing',
          prompt: L('Write a comment (4–5 sentences) under Linh’s letter. Say whose side you are on in the Panthéon debate, how sure you are (sans doute, probablement, sans aucun doute…), and nuance your view with cependant, toutefois or néanmoins.', 'Viết một bình luận (4–5 câu) dưới lá thư của Linh. Nói bạn đứng về phía ai trong cuộc tranh luận về Panthéon, bạn chắc chắn đến mức nào (sans doute, probablement, sans aucun doute…), và làm cho ý kiến có sắc thái với cependant, toutefois hoặc néanmoins.'),
          model: 'Chère Linh, quel dîner ! Je suis plutôt d’accord avec Thu : la phrase « Aux grands hommes » est sans doute un peu vieille aujourd’hui. Cependant, Nam n’a pas tout à fait tort, car c’est un morceau d’histoire. La solution de ta grand-mère est sans aucun doute la meilleure. Bon voyage vendredi !',
          hints: [{ re: "(?<![a-zà-ÿœ])(sans doute|sans aucun doute|probablement|peut-être|apparemment|certainement)(?![a-zà-ÿœ])", label: L('A degree of certainty.', 'Một mức độ chắc chắn.'), miss: L('Say how sure you are: sans doute, probablement, sans aucun doute…', 'Nói bạn chắc chắn đến mức nào: sans doute, probablement, sans aucun doute…') },
            { re: "(?<![a-zà-ÿœ])(cependant|toutefois|néanmoins)(?![a-zà-ÿœ])", label: L('A careful connector.', 'Một từ nối trang trọng.'), miss: L('Nuance with cependant, toutefois or néanmoins.', 'Làm cho ý kiến có sắc thái với cependant, toutefois hoặc néanmoins.') }],
          checklist: [L('sans doute = probably; sans aucun doute = certainly.', 'sans doute = có lẽ; sans aucun doute = chắc chắn.'), L('tu to Linh: she is a friend.', 'Dùng tu với Linh: cô ấy là bạn.')] },
      ],
    },
    {
      id: 'w41d03-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 5, 60: 7 }, outcomes: ['o-certainty'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        mcq('w41d03-c1', 'grammar', 'nuance', L('« Il viendra sans doute. » In English:', '« Il viendra sans doute. » Trong tiếng Anh:'), ['He will come without any doubt.', 'He will probably come.', 'He will not come.'], 1, L('sans doute = probably.', 'sans doute = có lẽ.'), { optionsVi: ['Chắc chắn anh ấy sẽ đến.', 'Có lẽ anh ấy sẽ đến.', 'Anh ấy sẽ không đến.'] }),
        mcq('w41d03-c2', 'grammar', 'nuance', L('Il paraît que le café … fermé en septembre.', 'Il paraît que le café … fermé en septembre. (Nghe nói quán sẽ đóng cửa vào tháng chín.)'), ['sera', 'soit', 'être'], 0, L('il paraît que + indicative: sera.', 'il paraît que + thức trần thuật: sera.')),
        mcq('w41d03-c3', 'grammar', 'nuance', L('Review from day 2: which answer means « not necessarily »?', 'Ôn ngày 2: câu nào có nghĩa « chưa chắc »?'), ['Pas forcément.', 'Tout à fait.', 'Sans aucun doute.'], 0, L('pas forcément = not necessarily.', 'pas forcément = chưa chắc.')),
        text('w41d03-c4', 'vocabulary', 'nuance', L('Complete: « On attribue cette phrase à Voltaire, à ___. » (wrongly)', 'Hoàn thành: « On attribue cette phrase à Voltaire, à ___. » (một cách sai lầm)'), ['tort'], L('à tort = wrongly (from avoir tort).', 'à tort = một cách sai lầm (từ avoir tort).'), { frame: 'On attribue cette phrase à Voltaire, à ___.' }),
      ],
    },
  ],
};

day.provenance.created = '2026-12-01';

day.provenance.created = '2026-12-01';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-12-01', by: 'Claude (AI acting as French teacher) + automated QA', notes: "Degrees of certainty (sans aucun doute, certainement, probablement, sans doute = probably, peut-être, apparemment, il paraît que, prétendre) through « Lettre de Hanoï n° 6 » (the Panthéon dinner debate: Thu, Nam, the father, the grandmother's synthesis), Hugo's flyer on the sentence Voltaire never wrote (Evelyn Beatrice Hall, 1906, as S. G. Tallentyre; Traité sur la tolérance, 1763) and Mme Dubois's comment on the eighteenth-century salons (Madame Geoffrin). Review: TIMELINE — Thu arrived at midday (day 1 message), not « lundi soir »; the quotation restored with « jusqu'à la mort » (a sourcing lesson must quote its source exactly); « des millions de messages » and « toute sa vie » removed; probablement's position rule corrected (between auxiliary and participle); a weak prétendre/faire semblant example replaced; thèse and au calme glossed; Vietnamese certainty labels re-ordered (nhiều khả năng / có thể) and prétendre = quả quyết (not the neutral khẳng định); an invented distractor (« serait été ») replaced." };

module.exports = day;
