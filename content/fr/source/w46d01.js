// Week 46 · Day 1 — New grammar and vocabulary: reporting what an author says, and how the choice of verb shows the reader's view — affirmer que, souligner que, reconnaître que, admettre que (neutral or positive); prétendre que (the reporter doubts it); nier que + subjunctive; selon / d'après l'auteur; l'auteur cherche à + infinitive. Story: the evening class resumes (Monday 6 September, salle 12). Culture: the « Protestation des artistes » against the Eiffel Tower (Le Temps, 14 February 1887), the Tower and the Exposition universelle of 1889, the Maupassant anecdote (told, not proven). AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-affirmer', fr: 'affirmer', pos: 'verb', ipa: 'a.fiʁ.me', en: 'to state, to assert', vi: 'khẳng định',
    ex: { fr: 'Les artistes affirment que la tour est inutile.', en: 'The artists state that the tower is useless.', vi: 'Các nghệ sĩ khẳng định rằng tòa tháp là vô ích.' }, note: L('affirmer que + indicative.', 'affirmer que + thức trần thuật.') },
  { id: 'v-souligner', fr: 'souligner', pos: 'verb', ipa: 'su.li.ɲe', en: 'to underline, to stress (a point)', vi: 'nhấn mạnh',
    ex: { fr: 'L’auteur souligne que Paris est une ville d’histoire.', en: 'The author stresses that Paris is a city of history.', vi: 'Tác giả nhấn mạnh rằng Paris là một thành phố của lịch sử.' }, note: L('Literally « to draw a line under »: souligner un mot.', 'Nghĩa đen là « gạch dưới »: souligner un mot (gạch dưới một từ).') },
  { id: 'v-nier', fr: 'nier', pos: 'verb', ipa: 'nje', en: 'to deny', vi: 'phủ nhận',
    ex: { fr: 'Personne ne nie que la tour soit haute.', en: 'Nobody denies that the tower is tall.', vi: 'Không ai phủ nhận rằng tòa tháp cao.' }, note: L('nier que + subjunctive, usually — like douter que (week 42).', 'nier que thường + subjonctif — giống douter que (tuần 42).') },
  { id: 'v-admettre', fr: 'admettre', pos: 'verb', ipa: 'ad.mɛtʁ', en: 'to admit, to accept', vi: 'thừa nhận',
    ex: { fr: 'Il admet que son projet est difficile.', en: 'He admits that his project is difficult.', vi: 'Ông thừa nhận rằng dự án của mình khó khăn.' }, note: L('Conjugated like mettre (week 40): il admet, ils admettent; past participle admis.', 'Chia như mettre (tuần 40): il admet, ils admettent; phân từ quá khứ admis.') },
  { id: 'v-inutile', fr: 'inutile', pos: 'adjective', ipa: 'i.ny.til', en: 'useless', vi: 'vô ích',
    ex: { fr: 'Selon les artistes, la tour est inutile.', en: 'According to the artists, the tower is useless.', vi: 'Theo các nghệ sĩ, tòa tháp là vô ích.' }, note: L('in- + utile (useful). Same form for masculine and feminine.', 'in- + utile (có ích). Giống đực và giống cái cùng một dạng.') },
  { id: 'v-protestation', fr: 'protestation', pos: 'noun', gender: 'f', article: 'la', plural: 'protestations', ipa: 'pʁɔ.tɛs.ta.sjɔ̃', en: 'protest', vi: 'sự phản đối, lời phản đối',
    ex: { fr: 'La « Protestation des artistes » a paru en 1887.', en: 'The “Artists’ Protest” appeared in 1887.', vi: '« Lời phản đối của các nghệ sĩ » được đăng năm 1887.' }, note: L('From protester (week 45: nominalisation, -tion).', 'Từ protester (tuần 45: danh từ hóa, -tion).') },
  { id: 'v-signataire', fr: 'signataire', pos: 'noun', gender: 'm', article: 'le', plural: 'signataires', ipa: 'si.ɲa.tɛʁ', en: 'signatory, person who signs', vi: 'người ký tên',
    ex: { fr: 'Maupassant était l’un des signataires.', en: 'Maupassant was one of the signatories.', vi: 'Maupassant là một trong những người ký tên.' }, note: L('Also la signataire for a woman.', 'Cũng có la signataire cho phụ nữ.') },
  { id: 'v-partial', fr: 'partial', pos: 'adjective', ipa: 'paʁ.sjal', en: 'biased, one-sided', vi: 'thiên vị, phiến diện',
    ex: { fr: 'Ce texte est très partial : il ne donne qu’un seul point de vue.', en: 'This text is very one-sided: it gives only one point of view.', vi: 'Văn bản này rất phiến diện: nó chỉ đưa ra một quan điểm.' }, note: L('Feminine partiale; plural partiaux. Opposite: impartial, objectif.', 'Giống cái partiale; số nhiều partiaux. Trái nghĩa: impartial, objectif.') },
];

const day = {
  ...meta(46, 1, 'b2', L('« Ils prétendent que… » — reporting an author’s view', '« Họ khăng khăng rằng… » — thuật lại quan điểm của tác giả')),
  prerequisites: ['fr-b2-w45-d06'],
  outcomes: [
    { id: 'o-verbes-intro', ...L('Report what an author says with the right verb: affirmer, souligner, reconnaître, admettre, prétendre, nier.', 'Thuật lại lời tác giả bằng đúng động từ: affirmer, souligner, reconnaître, admettre, prétendre, nier.') },
    { id: 'o-lire-intention', ...L('Recognise the intention of a text and whether it is one-sided.', 'Nhận ra ý đồ của một văn bản và liệu nó có phiến diện không.') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w46d01-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 6, 60: 8 }, outcomes: ['o-verbes-intro'],
      title: L('New words: what the author does', 'Từ mới: tác giả làm gì'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w46d01-v-match', 'vocabulary', 'critical-reading', L('Match each word with its meaning.', 'Nối mỗi từ với nghĩa của nó.'),
          [['affirmer', L('to state', 'khẳng định')], ['souligner', L('to stress', 'nhấn mạnh')], ['nier', L('to deny', 'phủ nhận')], ['admettre', L('to admit', 'thừa nhận')],
           ['la protestation', L('protest', 'sự phản đối')], ['le signataire', L('signatory', 'người ký tên')], ['partial', L('one-sided', 'phiến diện')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w46d01-v-e1', 'vocabulary', 'critical-reading', L('A text that gives only one side of the question is…', 'Một văn bản chỉ đưa ra một phía của vấn đề là…'), ['signataire', 'inutile', 'partial'], 2, L('partial = one-sided (the opposite: objectif, impartial).', 'partial = phiến diện (trái nghĩa: objectif, impartial).')),
      ],
    },
    {
      id: 'w46d01-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 14, 60: 18 }, outcomes: ['o-verbes-intro', 'o-lire-intention'],
      title: L('Grammar: the verb that reports also judges', 'Ngữ pháp: động từ thuật lại cũng là động từ đánh giá'),
      grammarTopic: { id: 'g-verbes-introducteurs', level: 'b2', title: L('Reporting verbs and stance: affirmer, souligner, reconnaître, admettre, prétendre que + indicative; nier que + subjunctive; selon / d’après; l’auteur cherche à + infinitive', 'Động từ thuật lại và lập trường: affirmer, souligner, reconnaître, admettre, prétendre que + trần thuật; nier que + subjonctif; selon / d’après; l’auteur cherche à + nguyên mẫu') },
      steps: [
        info('w46d01-g-i1', L('« Il dit que… » is not enough', '« Il dit que… » là chưa đủ'), [
          { t: 'objective', text: L('Choose a reporting verb that says exactly what the author does — and what you think of it.', 'Chọn một động từ thuật lại nói chính xác tác giả làm gì — và bạn nghĩ gì về điều đó.') },
          { t: 'table', head: [L('Verb', 'Động từ'), L('What it shows', 'Nó cho thấy gì'), L('Example', 'Ví dụ')], rows: [
            ['affirmer que', L('the author states it firmly (neutral)', 'tác giả khẳng định chắc chắn (trung tính)'), 'Les artistes affirment que la tour est inutile.'],
            ['souligner que', L('the author stresses an important point', 'tác giả nhấn mạnh một điểm quan trọng'), 'Ils soulignent que Paris est une ville d’art.'],
            ['reconnaître / admettre que', L('the author concedes a point against his own side', 'tác giả nhượng bộ một điểm bất lợi cho phía mình'), 'L’architecte admet que son projet coûte cher.'],
            ['prétendre que', L('the author claims it — and you, the reporter, doubt it', 'tác giả cho là vậy — còn bạn, người thuật lại, nghi ngờ'), 'Ils prétendent que la tour va défigurer Paris.'],
            ['nier que (+ subjonctif)', L('the author says it is not true', 'tác giả nói điều đó không đúng'), 'Eiffel nie que la tour soit inutile.']] },
          { t: 'p', text: L('Two other tools: selon / d’après + the source (« Selon les artistes, la tour est monstrueuse ») and l’auteur cherche à + infinitive for the intention (« Les signataires cherchent à arrêter les travaux »). Careful: prétendre is a false friend — it does not mean « to pretend » (faire semblant).', 'Hai công cụ khác: selon / d’après + nguồn (« Theo các nghệ sĩ, tòa tháp thật quái dị ») và l’auteur cherche à + nguyên mẫu để nói ý đồ (« Những người ký tên tìm cách dừng công trình »). Cẩn thận: prétendre là từ dễ nhầm — nó không có nghĩa « to pretend » (giả vờ, tiếng Pháp là faire semblant).') },
          { t: 'mistakes', rows: [
            ['Il nie que la tour est inutile.', 'Il nie que la tour soit inutile.', L('nier que → subjunctive, like douter que (week 42).', 'nier que → subjonctif, giống douter que (tuần 42).')],
            ['Il prétend être malade. (meaning « he is pretending »)', 'Il fait semblant d’être malade.', L('« to pretend » = faire semblant; prétendre = to claim.', '« giả vờ » = faire semblant; prétendre = cho là, tự nhận.')]] },
        ]),
        mcq('w46d01-g-e1', 'grammar', 'critical-reading', L('You doubt what the newspaper says. You write: « Le journal … que tout va bien. »', 'Bạn nghi ngờ điều tờ báo nói. Bạn viết: « Le journal … que tout va bien. »'), ['souligne', 'prétend', 'reconnaît'], 1, L('prétendre que = the reporter does not believe it.', 'prétendre que = người thuật lại không tin.')),
        mcq('w46d01-g-e2', 'grammar', 'subjonctif', L('« Eiffel nie que sa tour … inutile. »', '« Eiffel nie que sa tour … inutile. » (Eiffel phủ nhận rằng tòa tháp của ông vô ích.)'), ['est', 'soit', 'sera'], 1, L('nier que → subjunctive.', 'nier que → subjonctif.')),
        mcq('w46d01-g-e3', 'grammar', 'critical-reading', L('The author concedes a point that goes against his own side:', 'Tác giả nhượng bộ một điểm bất lợi cho phía mình:'), ['Il nie que le projet soit difficile.', 'Il prétend que le projet est difficile.', 'Il reconnaît que le projet est difficile.'], 2, L('reconnaître que = to concede.', 'reconnaître que = thừa nhận, nhượng bộ.')),
        text('w46d01-g-e4', 'grammar', 'critical-reading', L('Complete with one word: « ___ les signataires, la tour est monstrueuse. » (according to)', 'Hoàn thành bằng một từ: « ___ les signataires, la tour est monstrueuse. » (theo)'), ['Selon', 'selon', 'D’après', 'd’après'], L('selon or d’après + the source.', 'selon hoặc d’après + nguồn.'), { frame: '___ les signataires, la tour est monstrueuse.' }),
        order('w46d01-g-e5', 'grammar', 'critical-reading', L('Put in order: “The signatories are trying to stop the work.”', 'Sắp xếp: “Những người ký tên tìm cách dừng công trình.”'),
          ['Les signataires', 'cherchent', 'à arrêter', 'les travaux.'], L('chercher à + infinitive = to try to (intention).', 'chercher à + nguyên mẫu = tìm cách (ý đồ).'), ['à arrêter', 'les travaux.', 'Les signataires', 'cherchent']),
        mcq('w46d01-g-e6', 'grammar', 'critical-reading', L('« Il prétend être architecte » means…', '« Il prétend être architecte » nghĩa là…'), ['He is certainly an architect.', 'He pretends to be an architect for fun.', 'He claims to be an architect (I am not sure it is true).'], 2, L('prétendre = to claim, often with doubt. A false friend!', 'prétendre = tự nhận, thường kèm nghi ngờ. Từ dễ nhầm!'), { optionsVi: ['Anh ta chắc chắn là kiến trúc sư.', 'Anh ta giả vờ làm kiến trúc sư cho vui.', 'Anh ta tự nhận là kiến trúc sư (tôi không chắc điều đó đúng).'] }),
        match('w46d01-g-e7', 'grammar', 'critical-reading', L('Match each verb with what the author does.', 'Nối mỗi động từ với việc tác giả làm.'),
          [['souligner', L('stresses a point', 'nhấn mạnh một điểm')], ['admettre', L('concedes a point', 'nhượng bộ một điểm')], ['nier', L('says it is not true', 'nói rằng điều đó không đúng')], ['prétendre', L('claims (the reporter doubts)', 'tự cho là (người thuật lại nghi ngờ)')]],
          L('The reporting verb is already a judgement.', 'Động từ thuật lại đã là một sự đánh giá.')),
      ],
    },
    {
      id: 'w46d01-pron', type: 'pronunciation', skill: 'pronunciation', minutes: { 45: 5, 60: 7 }, outcomes: ['o-verbes-intro'],
      title: L('Pronunciation: il admet / ils admettent', 'Phát âm: il admet / ils admettent'),
      steps: [
        info('w46d01-p-i1', L('Hearing singular and plural', 'Nghe số ít và số nhiều'), [
          { t: 'table', head: [L('Verb', 'Động từ'), L('il / elle', 'il / elle'), L('ils / elles', 'ils / elles')], rows: [
            ['affirmer', 'il affirme [a.fiʁm]', L('ils affirment [il.za.fiʁm] — same verb sound; only the liaison [z] tells you', 'ils affirment [il.za.fiʁm] — động từ đọc giống hệt; chỉ có nối âm [z] cho biết')],
            ['admettre', 'il admet [ad.mɛ]', 'ils admettent [il.zad.mɛt]'],
            ['reconnaître', 'il reconnaît [ʁə.kɔ.nɛ]', 'ils reconnaissent [ʁə.kɔ.nɛs]']] },
          { t: 'p', text: L('With -er verbs, singular and plural sound the same before a consonant (il souligne / ils soulignent). With admettre or reconnaître, the plural adds a consonant you can hear.', 'Với động từ -er, số ít và số nhiều đọc giống nhau trước phụ âm (il souligne / ils soulignent). Với admettre hay reconnaître, số nhiều thêm một phụ âm nghe được.') },
        ]),
        mcq('w46d01-p-e1', 'pronunciation', 'sounds', L('Listen. One person or several?', 'Nghe. Một người hay nhiều người?'), ['one (il admet)', 'several (ils admettent)'], 1, L('[ad.mɛt]: the final [t] = plural.', '[ad.mɛt]: âm [t] cuối = số nhiều.'), { audio: 'Ils admettent que la tour est belle.', optionsVi: ['một (il admet)', 'nhiều (ils admettent)'] }),
        mcq('w46d01-p-e2', 'pronunciation', 'sounds', L('Listen. One person or several?', 'Nghe. Một người hay nhiều người?'), ['one (il reconnaît)', 'several (ils reconnaissent)'], 0, L('[ʁə.kɔ.nɛ] with no [s] = singular.', '[ʁə.kɔ.nɛ] không có [s] = số ít.'), { audio: 'Il reconnaît que le projet est difficile.', optionsVi: ['một (il reconnaît)', 'nhiều (ils reconnaissent)'] }),
        dictation('w46d01-p-dict1', 'Les artistes affirment que la tour est inutile.', L('affirment: the -ent is silent.', 'affirment: đuôi -ent không đọc.')),
      ],
    },
    {
      id: 'w46d01-listen', type: 'listening', skill: 'listening', minutes: { 45: 10, 60: 13 }, outcomes: ['o-verbes-intro', 'o-lire-intention'],
      title: L('Listening: back in salle 12', 'Nghe: trở lại phòng 12'),
      steps: [
        { id: 'w46d01-l-d1', kind: 'dialogue', heading: L('« L’inutile et monstrueuse tour Eiffel »', '« Tòa tháp Eiffel vô ích và quái dị »'), context: L('Monday 6 September, the first evening class of the year, salle 12. Mme Dubois (vous with the class) hands out a short text from 1887. Linh, Minh, Mei and Yuki are there.', 'Thứ hai, ngày 6 tháng chín, buổi học tối đầu tiên của năm, phòng 12. Cô Dubois (xưng vous với cả lớp) phát một văn bản ngắn từ năm 1887. Linh, Minh, Mei và Yuki có mặt.'), lines: [
          { sp: 'Mme Dubois', fr: 'Bonsoir et bonne rentrée ! On commence l’année avec un texte célèbre : la « Protestation des artistes », publiée dans le journal Le Temps le 14 février 1887. Les signataires y parlent de « l’inutile et monstrueuse tour Eiffel ».', en: 'Good evening and welcome back! We’re starting the year with a famous text: the “Artists’ Protest”, published in the newspaper Le Temps on 14 February 1887. The signatories speak of “the useless and monstrous Eiffel Tower”.', vi: 'Chào cả lớp và chúc mừng năm học mới! Chúng ta mở đầu năm bằng một văn bản nổi tiếng: « Lời phản đối của các nghệ sĩ », đăng trên báo Le Temps ngày 14 tháng hai năm 1887. Những người ký tên gọi đó là « tòa tháp Eiffel vô ích và quái dị ».' },
          { sp: 'Minh', fr: 'Monstrueuse ? Mais c’est le symbole de Paris !', en: 'Monstrous? But it’s the symbol of Paris!', vi: 'Quái dị ư? Nhưng đó là biểu tượng của Paris mà!' },
          { sp: 'Mme Dubois', fr: 'Aujourd’hui, oui. Mais la tour n’existait pas encore : elle a été construite pour l’Exposition universelle de 1889. Alors, que font les auteurs ? Ils décrivent, ou ils cherchent à convaincre ?', en: 'Today, yes. But the tower didn’t exist yet: it was built for the Universal Exhibition of 1889. So what are the authors doing? Are they describing, or trying to convince?', vi: 'Ngày nay thì đúng. Nhưng lúc đó tòa tháp chưa tồn tại: nó được xây cho Triển lãm Thế giới năm 1889. Vậy các tác giả đang làm gì? Họ mô tả, hay họ tìm cách thuyết phục?' },
          { sp: 'Mei', fr: 'Ils cherchent à convaincre. Le texte est très partial : ils ne donnent aucun argument pour la tour.', en: 'They’re trying to convince. The text is very one-sided: they give no argument for the tower.', vi: 'Họ tìm cách thuyết phục. Văn bản rất phiến diện: họ không đưa ra lý lẽ nào ủng hộ tòa tháp.' },
          { sp: 'Linh', fr: 'Donc, dans mon résumé, je ne vais pas écrire « ils disent que la tour est monstrueuse ». Je vais écrire « ils prétendent que la tour va défigurer Paris ».', en: 'So in my summary I won’t write “they say the tower is monstrous”. I’ll write “they claim the tower will disfigure Paris”.', vi: 'Vậy trong bài tóm tắt, em sẽ không viết « họ nói tòa tháp quái dị ». Em sẽ viết « họ khăng khăng rằng tòa tháp sẽ làm xấu Paris ».' },
          { sp: 'Mme Dubois', fr: 'Très bien, Linh : avec « prétendre », vous montrez que vous n’êtes pas d’accord. Et une petite histoire pour finir : on raconte que Maupassant, l’un des signataires, déjeunait souvent au restaurant de la tour… parce que c’était le seul endroit de Paris d’où on ne la voyait pas !', en: 'Very good, Linh: with “prétendre” you show that you don’t agree. And a little story to finish: it is said that Maupassant, one of the signatories, often had lunch at the tower’s restaurant… because it was the only place in Paris from which you couldn’t see it!', vi: 'Rất tốt, Linh: với « prétendre », em cho thấy em không đồng ý. Và một câu chuyện nhỏ để kết thúc: người ta kể rằng Maupassant, một trong những người ký tên, thường ăn trưa ở nhà hàng trên tháp… vì đó là nơi duy nhất ở Paris mà người ta không nhìn thấy nó!' },
          { sp: 'Yuki', fr: 'C’est vrai, cette histoire ?', en: 'Is that story true?', vi: 'Chuyện đó có thật không ạ?' },
          { sp: 'Mme Dubois', fr: 'On la raconte depuis longtemps, mais je ne peux pas affirmer qu’elle est vraie. Voilà une bonne leçon de lecture critique !', en: 'People have told it for a long time, but I can’t state that it is true. There’s a good lesson in critical reading!', vi: 'Người ta kể chuyện này từ lâu, nhưng cô không thể khẳng định là nó có thật. Đó là một bài học hay về đọc phản biện!' }],
          glossary: [['Le Temps', L('a major Paris daily newspaper of the nineteenth century', 'một nhật báo lớn ở Paris thế kỷ XIX')], ['l’Exposition universelle de 1889', L('the Paris world’s fair of 1889, for the centenary of the Revolution', 'Triển lãm Thế giới ở Paris năm 1889, kỷ niệm một trăm năm Cách mạng')], ['monstrueux / monstrueuse', L('monstrous', 'quái dị')], ['défigurer', L('to disfigure, to spoil the look of', 'làm xấu đi, làm biến dạng')], ['on raconte que', L('it is said that (a story, not a proven fact)', 'người ta kể rằng (một câu chuyện, không phải sự thật đã được chứng minh)')]] },
        mcq('w46d01-l-q1', 'listening', 'culture', L('When and where was the « Protestation des artistes » published?', '« Lời phản đối của các nghệ sĩ » được đăng khi nào và ở đâu?'), ['In Le Temps, 14 February 1887', 'In Le Monde, 1889', 'On the tower itself, 1900'], 0, L('Le Temps, 14 février 1887 — two years before the tower opened.', 'Le Temps, 14 tháng hai năm 1887 — hai năm trước khi tòa tháp khánh thành.'), { optionsVi: ['Trên báo Le Temps, 14 tháng hai năm 1887', 'Trên báo Le Monde, năm 1889', 'Trên chính tòa tháp, năm 1900'] }),
        mcq('w46d01-l-q2', 'listening', 'critical-reading', L('According to Mei, why is the text « partial »?', 'Theo Mei, vì sao văn bản « partial »?'), ['It gives no argument for the tower', 'It is too short', 'It is written in old French'], 0, L('Only one side is given: a one-sided text.', 'Chỉ có một phía: văn bản phiến diện.'), { optionsVi: ['Nó không đưa ra lý lẽ nào ủng hộ tòa tháp', 'Nó quá ngắn', 'Nó viết bằng tiếng Pháp cổ'] }),
        mcq('w46d01-l-q3', 'listening', 'critical-reading', L('Why does Linh choose « prétendent » in her summary?', 'Vì sao Linh chọn « prétendent » trong bài tóm tắt?'), ['To show that she does not agree with the artists', 'Because it means « to pretend »', 'Because it is more polite'], 0, L('prétendre que = the reporter doubts the claim.', 'prétendre que = người thuật lại nghi ngờ điều được nói.'), { optionsVi: ['Để cho thấy cô không đồng ý với các nghệ sĩ', 'Vì nó có nghĩa là « giả vờ »', 'Vì nó lịch sự hơn'] }),
        mcq('w46d01-l-q4', 'listening', 'culture', L('The Maupassant story: what does Mme Dubois say about it?', 'Chuyện về Maupassant: cô Dubois nói gì về nó?'), ['It is told, but she cannot state that it is true', 'It is a proven fact', 'Maupassant wrote it himself'], 0, L('« on raconte que… je ne peux pas affirmer qu’elle est vraie » — a story, not a proof.', '« người ta kể rằng… cô không thể khẳng định là nó có thật » — một câu chuyện, không phải bằng chứng.'), { optionsVi: ['Người ta kể vậy, nhưng cô không thể khẳng định là thật', 'Đó là sự thật đã được chứng minh', 'Chính Maupassant viết ra'] }),
        mcq('w46d01-l-q5', 'listening', 'culture', L('Why was the Eiffel Tower built?', 'Tháp Eiffel được xây để làm gì?'), ['For the Exposition universelle of 1889', 'As a church tower', 'For the 1924 Olympic Games'], 0, L('For the 1889 world’s fair, the centenary of the Revolution.', 'Cho Triển lãm Thế giới năm 1889, kỷ niệm một trăm năm Cách mạng.'), { optionsVi: ['Cho Triển lãm Thế giới năm 1889', 'Làm tháp chuông nhà thờ', 'Cho Thế vận hội năm 1924'] }),
        dictation('w46d01-l-dict1', 'Ils prétendent que la tour va défigurer Paris.', L('prétendent: the -ent is silent.', 'prétendent: đuôi -ent không đọc.')),
      ],
    },
    {
      id: 'w46d01-produce', type: 'production', skill: 'writing', minutes: { 45: 6, 60: 8 }, outcomes: ['o-verbes-intro', 'o-lire-intention'],
      title: L('Writing: report the artists’ view', 'Viết: thuật lại quan điểm của các nghệ sĩ'),
      steps: [
        { id: 'w46d01-w1', kind: 'write', skill: 'writing',
          prompt: L('In 50–70 words, report what the signatories of 1887 say and want, then give your view. Use at least three different reporting tools: affirmer / souligner / prétendre / nier que…, selon…, ils cherchent à…', 'Trong 50–70 từ, thuật lại những gì người ký tên năm 1887 nói và muốn, rồi nêu quan điểm của bạn. Dùng ít nhất ba công cụ thuật lại khác nhau: affirmer / souligner / prétendre / nier que…, selon…, ils cherchent à…'),
          model: 'En 1887, des artistes publient une protestation contre la tour Eiffel. Selon eux, la tour est inutile et monstrueuse. Ils soulignent que Paris est une ville d’art et d’histoire, et ils prétendent que la tour va défigurer la capitale. Ils cherchent à arrêter les travaux. À mon avis, ils avaient tort : aujourd’hui, personne ne nie que la tour soit devenue le symbole de Paris.',
          hints: [{ re: "(?<![a-zà-ÿœ])(affirm|soulign|prétend|reconn|admet|nie)", label: L('A precise reporting verb.', 'Một động từ thuật lại chính xác.'), miss: L('Use affirmer, souligner, prétendre, reconnaître, admettre or nier.', 'Dùng affirmer, souligner, prétendre, reconnaître, admettre hoặc nier.') },
            { re: "(?<![a-zà-ÿœ])(selon|d[’']après)", label: L('selon / d’après.', 'selon / d’après.'), miss: L('Name the source with selon or d’après.', 'Nêu nguồn bằng selon hoặc d’après.') },
            { re: "(?<![a-zà-ÿœ])cherch\\w* à", label: L('The intention.', 'Ý đồ.'), miss: L('Say what they want: ils cherchent à + infinitive.', 'Nói họ muốn gì: ils cherchent à + nguyên mẫu.') }],
          checklist: [L('No « ils disent que » three times!', 'Đừng viết « ils disent que » ba lần!'), L('50–70 words.', '50–70 từ.')] },
        { id: 'w46d01-s1', kind: 'speak', skill: 'speaking', optional45: true,
          prompt: L('Tell a friend about the 1887 protest in two sentences, with prétendre and the Maupassant story (told as a story: on raconte que…).', 'Kể cho một người bạn về cuộc phản đối năm 1887 trong hai câu, với prétendre và chuyện về Maupassant (kể như một câu chuyện: on raconte que…).'),
          question: 'C’était quoi, cette protestation ?', reference: 'En 1887, des artistes prétendaient que la tour Eiffel allait défigurer Paris. On raconte même que Maupassant déjeunait à la tour pour ne pas la voir !' },
      ],
    },
    {
      id: 'w46d01-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 4, 60: 6 }, outcomes: ['o-verbes-intro'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        mcq('w46d01-c1', 'grammar', 'critical-reading', L('Which verb shows that the reporter doubts the claim?', 'Động từ nào cho thấy người thuật lại nghi ngờ điều được nói?'), ['souligner', 'prétendre', 'affirmer'], 1, L('prétendre que.', 'prétendre que.')),
        mcq('w46d01-c2', 'grammar', 'subjonctif', L('« Il nie que ce texte … important. »', '« Il nie que ce texte … important. »'), ['est', 'soit', 'a'], 1, L('nier que → subjunctive.', 'nier que → subjonctif.')),
        mcq('w46d01-c3', 'vocabulary', 'culture', L('The Eiffel Tower opened for…', 'Tháp Eiffel khánh thành nhân dịp…'), ['the Exposition universelle of 1889', 'the Olympic Games of 1924', 'the year 1887'], 0, L('1889, a century after 1789.', '1889, một thế kỷ sau năm 1789.'), { optionsVi: ['Triển lãm Thế giới năm 1889', 'Thế vận hội năm 1924', 'năm 1887'] }),
        mcq('w46d01-c4', 'grammar', 'nominalisation', L('Review (week 45): the noun for the action of « protester » is…', 'Ôn (tuần 45): danh từ chỉ hành động của « protester » là…'), ['la protestation', 'le protestant', 'protesté'], 0, L('-tion: la protestation. (un protestant = a Protestant; protesté is a participle.)', '-tion: la protestation. (un protestant = tín đồ Tin Lành; protesté là phân từ.)')),
      ],
    },
  ],
};

day.provenance.created = '2026-12-02';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-12-02', by: 'Claude (AI acting as French teacher) + automated QA', notes: "Reporting verbs and stance: affirmer, souligner, reconnaître, admettre, prétendre que (the reporter doubts), nier que + subjunctive; selon / d'après; chercher à. Story: the evening class resumes (Monday 6 September, salle 12). Culture: the « Protestation des artistes » (Le Temps, 14 February 1887, « l'inutile et monstrueuse tour Eiffel »), the Tower and the Exposition universelle of 1889, the Maupassant restaurant anecdote told as a story (« on raconte que… je ne peux pas affirmer qu'elle est vraie »). Review (incl. an independent second AI reader): « Personne ne nie que… » also allows the indicative → affirmative nier; a wrong/right row mixed two errors (prétendre de); the nier note overstated week 42; a distractor (the Revolution of 1789) too close to the answer; the model now gives the writer's view; Vietnamese for prétendre made sceptical (khăng khăng / tự cho là); untaught words (audacieux, laid) replaced; an invented distractor (protestement) replaced; objectif not used before it is glossed." };

module.exports = day;
