// Week 40 · Day 4 — B1 milestone week, integration day 4 (grammar and writing): the B1 writer's toolbox in one table — relatives (qui, que, où, dont), cause, consequence, purpose, concession, contrast, addition and la reprise — with the traps that remain (bien que + subjunctive, malgré + noun, pour + infinitive with the same subject, dont). The Thursday video: Linh plans « Lettre de Hanoï n° 5 » as an essai, Montaigne's word; Bastien on Hanoi's Opera House and the Long Biên bridge myth. Writing: « Mon année de français » in four paragraphs. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-essai', fr: 'essai', pos: 'noun', gender: 'm', article: 'l’', plural: 'essais', ipa: 'e.sɛ', en: 'an essay; also an attempt, a try', vi: 'bài tiểu luận; cũng là sự thử',
    ex: { fr: 'Montaigne a écrit les « Essais ».', en: 'Montaigne wrote the “Essays”.', vi: 'Montaigne đã viết cuốn « Tiểu luận ».' }, note: L('From essayer (to try): an essai is a text where you « try out » your ideas.', 'Từ essayer (thử): essai là văn bản trong đó bạn « thử » các ý tưởng của mình.') },
  { id: 'v-opera', fr: 'opéra', pos: 'noun', gender: 'm', article: 'l’', plural: 'opéras', ipa: 'ɔ.pe.ʁa', en: 'opera; opera house', vi: 'nhạc kịch; nhà hát lớn',
    ex: { fr: 'L’Opéra de Hanoï a été inauguré en 1911.', en: 'Hanoi’s Opera House was opened in 1911.', vi: 'Nhà hát Lớn Hà Nội được khánh thành năm 1911.' }, note: L('With a capital O for the building: l’Opéra Garnier, l’Opéra de Hanoï.', 'Viết hoa O khi chỉ tòa nhà: l’Opéra Garnier, l’Opéra de Hanoï.') },
  { id: 'v-architecte', fr: 'architecte', pos: 'noun', gender: 'mf', article: 'l’', plural: 'architectes', ipa: 'aʁ.ʃi.tɛkt', en: 'architect (un architecte, une architecte)', vi: 'kiến trúc sư (un architecte, une architecte)',
    ex: { fr: 'Bastien veut devenir architecte.', en: 'Bastien wants to become an architect.', vi: 'Bastien muốn trở thành kiến trúc sư.' }, note: L('Same form for a woman: une architecte. ch = [ʃ] here.', 'Cùng một dạng cho phụ nữ: une architecte. ch = [ʃ] ở đây.') },
  { id: 'v-facade', fr: 'façade', pos: 'noun', gender: 'f', article: 'la', plural: 'façades', ipa: 'fa.sad', en: 'front (of a building), façade', vi: 'mặt tiền (của tòa nhà)',
    ex: { fr: 'La façade de l’Opéra est très belle.', en: 'The front of the Opera House is very beautiful.', vi: 'Mặt tiền Nhà hát Lớn rất đẹp.' }, note: L('The cedilla: ç = [s] before a.', 'Dấu móc dưới: ç = [s] trước a.') },
  { id: 'v-sinspirer', fr: 's’inspirer de', pos: 'verb', ipa: 'sɛ̃s.pi.ʁe', en: 'to be inspired by, to draw on', vi: 'lấy cảm hứng từ',
    ex: { fr: 'Les architectes se sont inspirés de l’Opéra Garnier.', en: 'The architects drew on the Opéra Garnier.', vi: 'Các kiến trúc sư đã lấy cảm hứng từ Nhà hát Garnier.' }, note: L('Reflexive, so être in the passé composé.', 'Động từ phản thân, nên dùng être ở passé composé.') },
  { id: 'v-attribuer', fr: 'attribuer', pos: 'verb', ipa: 'a.tʁi.bɥe', en: 'to attribute, to credit (something to someone)', vi: 'gán cho, quy cho',
    ex: { fr: 'On attribue souvent ce pont à Eiffel.', en: 'This bridge is often credited to Eiffel.', vi: 'Người ta thường gán cây cầu này cho Eiffel.' }, note: L('attribuer quelque chose à quelqu’un.', 'attribuer quelque chose à quelqu’un.') },
  { id: 'v-epoque', fr: 'époque', pos: 'noun', gender: 'f', article: 'l’', plural: 'époques', ipa: 'e.pɔk', en: 'period, time, era', vi: 'thời kỳ, thời đại',
    ex: { fr: 'À cette époque, il n’y avait pas de téléphone.', en: 'At that time, there was no telephone.', vi: 'Vào thời đó, chưa có điện thoại.' }, note: L('à l’époque = back then.', 'à l’époque = hồi đó.') },
];

const day = {
  ...meta(40, 4, 'b1', L('Writing like a B1: the toolbox and the essai', 'Viết như người B1: hộp công cụ và bài tiểu luận')),
  prerequisites: ['fr-b1-w40-d03'],
  outcomes: [
    { id: 'o-write-toolbox', ...L('Link ideas with the whole B1 toolbox: relatives, cause, consequence, purpose, concession, contrast, addition.', 'Liên kết ý bằng toàn bộ hộp công cụ B1: đại từ quan hệ, nguyên nhân, hệ quả, mục đích, nhượng bộ, đối lập, bổ sung.') },
    { id: 'o-essai', ...L('Write a four-paragraph text that takes stock of your year.', 'Viết một văn bản bốn đoạn tổng kết năm học của bạn.') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w40d04-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 5, 60: 7 }, outcomes: ['o-essai'],
      title: L('New words: buildings and ideas', 'Từ mới: công trình và ý tưởng'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w40d04-v-match', 'vocabulary', 'culture', L('Match each word with its meaning.', 'Nối mỗi từ với nghĩa của nó.'),
          [['l’essai', L('essay, attempt', 'tiểu luận, sự thử')], ['l’opéra', L('opera house', 'nhà hát lớn')], ['l’architecte', L('architect', 'kiến trúc sư')], ['la façade', L('front of a building', 'mặt tiền')],
           ['s’inspirer de', L('to draw on', 'lấy cảm hứng từ')], ['attribuer', L('to credit', 'gán cho')], ['l’époque', L('period, era', 'thời kỳ')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w40d04-v-e1', 'vocabulary', 'culture', L('« Un essai » comes from the verb…', '« Un essai » đến từ động từ…'), ['savoir', 'écrire', 'essayer (to try)'], 2, L('Montaigne « tried out » his ideas: essayer → un essai.', 'Montaigne « thử » các ý tưởng của mình: essayer → un essai.'), { optionsVi: ['savoir (biết)', 'écrire (viết)', 'essayer (thử)'] }),
      ],
    },
    {
      id: 'w40d04-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 13, 60: 17 }, outcomes: ['o-write-toolbox'],
      title: L('Grammar: the B1 writer’s toolbox', 'Ngữ pháp: hộp công cụ của người viết B1'),
      grammarTopic: { id: 'g-b1-writing-toolbox', level: 'b1', title: L('The B1 writer’s toolbox: qui / que / où / dont; cause, consequence, purpose, concession, contrast, addition; the remaining traps', 'Hộp công cụ của người viết B1: qui / que / où / dont; nguyên nhân, hệ quả, mục đích, nhượng bộ, đối lập, bổ sung; các bẫy còn lại') },
      steps: [
        info('w40d04-g-i1', L('Seven jobs, one table', 'Bảy chức năng, một bảng'), [
          { t: 'objective', text: L('From week 33 to week 39 you collected the tools that turn sentences into a text. Here they are on one card — with the traps that still catch B1 writers.', 'Từ tuần 33 đến tuần 39 bạn đã thu thập các công cụ biến câu thành văn bản. Đây là chúng trên một tấm thẻ — cùng những cái bẫy vẫn làm người viết B1 vấp.') },
          { t: 'table', head: [L('Job', 'Chức năng'), L('Tools', 'Công cụ'), L('Mood or form', 'Thức hoặc dạng')], rows: [
            [L('Describe, define', 'Mô tả, định nghĩa'), 'qui · que · où · dont', L('dont = de + noun (parler de, être fier de)', 'dont = de + danh từ (parler de, être fier de)')],
            [L('Cause', 'Nguyên nhân'), 'parce que · car · puisque · comme · grâce à · à cause de', L('indicative; grâce à / à cause de + noun', 'thức trần thuật; grâce à / à cause de + danh từ')],
            [L('Consequence', 'Hệ quả'), 'donc · c’est pourquoi · si bien que', L('indicative', 'thức trần thuật')],
            [L('Purpose', 'Mục đích'), 'pour · afin de + infinitive · pour que · afin que', L('pour que + subjunctive', 'pour que + giả định')],
            [L('Concession', 'Nhượng bộ'), 'même si · bien que · malgré', L('même si + indicative; bien que + subjunctive; malgré + noun', 'même si + trần thuật; bien que + giả định; malgré + danh từ')],
            [L('Contrast', 'Đối lập'), 'alors que · tandis que · pourtant · en revanche', L('indicative', 'thức trần thuật')],
            [L('Addition', 'Bổ sung'), 'de plus · en outre · non seulement… mais aussi', L('en outre: written', 'en outre: văn viết')]] },
          { t: 'p', text: L('Culture: in 1580 Michel de Montaigne, a nobleman from near Bordeaux who later became the city’s mayor, published his « Essais ». An essai was an attempt: he tried out his ideas on friendship, education, travel — and doubted a great deal, with his motto « Que sais-je ? » (What do I know?). The French essay, the dissertation and the habit of nuance all owe him something.', 'Văn hóa: năm 1580, Michel de Montaigne, một nhà quý tộc ở gần Bordeaux, sau này làm thị trưởng thành phố, xuất bản cuốn « Essais ». Essai là một sự thử: ông thử các ý tưởng của mình về tình bạn, giáo dục, du lịch — và hoài nghi rất nhiều điều, với châm ngôn « Que sais-je ? » (Tôi biết gì?). Bài tiểu luận kiểu Pháp, bài nghị luận và thói quen nói có sắc thái đều mang ơn ông phần nào.') },
          { t: 'mistakes', rows: [
            ['Bien qu’il fait chaud, je travaille.', 'Bien qu’il fasse chaud, je travaille.', L('bien que + subjunctive.', 'bien que + giả định.')],
            ['Malgré qu’il pleut, on sort.', 'Malgré la pluie, on sort. / Même s’il pleut, on sort.', L('malgré + noun; même si + indicative.', 'malgré + danh từ; même si + trần thuật.')],
            ['J’étudie pour que je réussisse.', 'J’étudie pour réussir.', L('Same subject → pour + infinitive.', 'Cùng chủ ngữ → pour + nguyên thể.')],
            ['C’est le livre que je parle.', 'C’est le livre dont je parle.', L('parler de → dont.', 'parler de → dont.')],
            ['Grâce à la pluie, on reste à la maison.', 'À cause de la pluie, on reste à la maison.', L('grâce à is for a good cause.', 'grâce à dùng cho nguyên nhân tốt.')]] },
        ]),
        mcq('w40d04-g-e1', 'grammar', 'purpose-concession', L('Bien que ce … difficile, j’adore écrire en français.', 'Mặc dù … khó, tôi rất thích viết bằng tiếng Pháp.'), ['est', 'soit', 'sera'], 1, L('bien que + subjunctive: ce soit (a star form).', 'bien que + giả định: ce soit (một dạng « ngôi sao »).')),
        mcq('w40d04-g-e2', 'grammar', 'purpose-concession', L('… la chaleur, Linh se promène le soir près du lac.', '… cái nóng, Linh đi dạo buổi tối gần hồ.'), ['Malgré', 'Même si', 'Bien que'], 0, L('la chaleur is a noun → malgré.', 'la chaleur là danh từ → malgré.')),
        mcq('w40d04-g-e3', 'grammar', 'purpose-concession', L('Je relis mes textes … faire moins de fautes.', 'Tôi đọc lại bài viết … mắc ít lỗi hơn.'), ['pour que', 'parce que', 'pour'], 2, L('Same subject (je… je) → pour + infinitive.', 'Cùng chủ ngữ (je… je) → pour + nguyên thể.')),
        mcq('w40d04-g-e4', 'grammar', 'purpose-concession', L('Bastien parle lentement pour que Linh … tout.', 'Bastien nói chậm để Linh … mọi thứ.'), ['comprend', 'comprenne', 'comprendre'], 1, L('Two subjects → pour que + subjunctive: comprenne (from ils comprennent).', 'Hai chủ ngữ → pour que + giả định: comprenne (từ ils comprennent).')),
        text('w40d04-g-e5', 'grammar', 'relatives', L('Complete with one relative pronoun: « C’est un paragraphe ___ je suis très fière. »', 'Hoàn thành với một đại từ quan hệ: « Đó là một đoạn văn mà tôi rất tự hào. »'), ['dont'], L('être fier de → dont.', 'être fier de → dont.'), { frame: 'C’est un paragraphe ___ je suis très fière.' }),
        mcq('w40d04-g-e6', 'grammar', 'cause-consequence', L('… à Montaigne, on écrit des essais dans beaucoup de pays.', '… à Montaigne, on écrit des essais dans beaucoup de pays. (Nhờ Montaigne, người ta viết tiểu luận ở nhiều nước.)'), ['À cause', 'Malgré', 'Grâce'], 2, L('A good cause → grâce à.', 'Nguyên nhân tốt → grâce à.')),
        mcq('w40d04-g-e7', 'grammar', 'contrast', L('À Lyon, il est 13 h, … à Hanoï, il est déjà 18 h.', 'Ở Lyon là 13 giờ, … ở Hà Nội đã là 18 giờ.'), ['alors qu’', 'parce qu’', 'pour qu’'], 0, L('Two facts side by side → alors que (contrast).', 'Hai sự việc đặt cạnh nhau → alors que (đối lập).')),
        order('w40d04-g-e8', 'grammar', 'cohesion', L('Put in order: “Not only is the building beautiful, but it is also old.”', 'Sắp xếp: “Tòa nhà không chỉ đẹp mà còn cổ.”'),
          ['Non', 'seulement', 'le', 'bâtiment', 'est', 'beau,', 'mais', 'il', 'est', 'aussi', 'ancien'], L('non seulement… mais aussi.', 'non seulement… mais aussi.'), ['mais', 'ancien', 'Non', 'est', 'le', 'aussi', 'beau,', 'seulement', 'il', 'bâtiment', 'est'], { alts: [['Le', 'bâtiment', 'est', 'non', 'seulement', 'beau,', 'mais', 'il', 'est', 'aussi', 'ancien']] }),
        match('w40d04-g-e9', 'grammar', 'b1-review', L('Match each connector with its job.', 'Nối mỗi từ nối với chức năng của nó.'),
          [['puisque', L('cause', 'nguyên nhân')], ['si bien que', L('consequence', 'hệ quả')], ['afin de', L('purpose', 'mục đích')], ['même si', L('concession', 'nhượng bộ')], ['en revanche', L('contrast', 'đối lập')], ['de plus', L('addition', 'bổ sung')]],
          L('One job each. Check the mood: in the whole toolbox, only bien que and pour que / afin que take the subjunctive.', 'Mỗi từ một chức năng. Kiểm tra thức: trong cả hộp công cụ, chỉ bien que và pour que / afin que đi với giả định.')),
      ],
    },
    {
      id: 'w40d04-listen', type: 'listening', skill: 'listening', minutes: { 45: 9, 60: 12 }, outcomes: ['o-write-toolbox', 'o-essai'],
      title: L('Listening: an essai, an opera and a bridge', 'Nghe: một bài tiểu luận, một nhà hát và một cây cầu'),
      steps: [
        { id: 'w40d04-l-d1', kind: 'dialogue', heading: L('« Comme Montaigne ! »', '« Như Montaigne! »'), context: L('Thursday 29 July, the weekly video exchange: 13 h in Lyon, 18 h in Hanoi. Bastien is at home in Lyon; Linh is in her family’s kitchen.', 'Thứ năm, ngày 29 tháng bảy, buổi trao đổi video hằng tuần: 13 giờ ở Lyon, 18 giờ ở Hà Nội. Bastien ở nhà tại Lyon; Linh ở trong bếp nhà mình.'), lines: [
          { sp: 'Bastien', fr: 'Salut Linh ! Il est 13 h ici, donc 18 h chez toi ?', en: 'Hi Linh! It’s 1 p.m. here, so 6 p.m. at yours?', vi: 'Chào Linh! Ở đây 13 giờ, vậy bên cậu 18 giờ hả?' },
          { sp: 'Linh', fr: 'Oui, et il fait encore trente-cinq degrés ! Écoute, pour ma Lettre n° 5, Mme Dubois nous demande un bilan. Alors je vais écrire un vrai essai, comme Montaigne !', en: 'Yes, and it’s still thirty-five degrees! Listen, for my Letter no. 5, Mme Dubois is asking us for a bilan. So I’m going to write a real essai, like Montaigne!', vi: 'Ừ, và vẫn còn ba mươi lăm độ! Nghe này, cho Lá thư số 5, cô Dubois yêu cầu tụi mình làm tổng kết. Vậy mình sẽ viết một bài tiểu luận thật sự, như Montaigne!' },
          { sp: 'Bastien', fr: 'Ses « Essais », en 1580 ? Tu sais qu’à l’époque, un essai, c’était une tentative ? Il essayait ses idées.', en: 'His “Essais”, in 1580? You know that back then an essai was an attempt? He was trying out his ideas.', vi: 'Cuốn « Essais » năm 1580 á? Cậu có biết thời đó, essai là một sự thử không? Ông ấy thử các ý tưởng của mình.' },
          { sp: 'Linh', fr: 'Justement ! Mon plan : d’abord, ce qui était difficile ; ensuite, ce qui m’a aidée ; enfin, la suite. Et j’ai un paragraphe sur Hanoï. Hier, je suis passée devant l’Opéra avec Nam : on dirait l’Opéra Garnier !', en: 'Exactly! My plan: first, what was hard; then, what helped me; finally, what comes next. And I have a paragraph on Hanoi. Yesterday I walked past the Opera House with Nam: it looks just like the Opéra Garnier!', vi: 'Đúng thế! Dàn ý của mình: trước hết, điều gì khó; tiếp theo, điều gì đã giúp mình; cuối cùng, chặng tiếp theo. Và mình có một đoạn về Hà Nội. Hôm qua mình đi ngang Nhà hát Lớn với Nam: trông y như Nhà hát Garnier!' },
          { sp: 'Bastien', fr: 'C’est normal : il a été construit par des architectes français, et inauguré en 1911. Ils se sont inspirés de l’Opéra Garnier, à Paris.', en: 'That makes sense: it was built by French architects and opened in 1911. They drew on the Opéra Garnier in Paris.', vi: 'Dễ hiểu thôi: nó được các kiến trúc sư Pháp xây, và khánh thành năm 1911. Họ lấy cảm hứng từ Nhà hát Garnier ở Paris.' },
          { sp: 'Linh', fr: 'Et le pont Long Biên ? Ici, beaucoup de gens disent qu’il est de Gustave Eiffel.', en: 'And the Long Biên bridge? Here a lot of people say it’s by Gustave Eiffel.', vi: 'Còn cầu Long Biên? Ở đây nhiều người nói là của Gustave Eiffel.' },
          { sp: 'Bastien', fr: 'C’est une idée reçue ! On l’attribue souvent à Eiffel, mais il a été construit par une autre entreprise française, Daydé et Pillé, entre 1899 et 1902. Je l’ai appris en cours d’histoire de l’architecture.', en: 'That’s a misconception! It’s often credited to Eiffel, but it was built by another French company, Daydé et Pillé, between 1899 and 1902. I learnt it in my history of architecture class.', vi: 'Đó là một quan niệm sai! Người ta hay gán nó cho Eiffel, nhưng nó được một công ty Pháp khác, Daydé et Pillé, xây từ năm 1899 đến 1902. Mình học điều đó trong giờ lịch sử kiến trúc.' },
          { sp: 'Linh', fr: 'Génial ! Voilà un paragraphe dont je suis fière. Mais j’ai un point faible : j’écris « mais… mais… mais ».', en: 'Great! That’s a paragraph I’m proud of. But I have a weak point: I write “but… but… but”.', vi: 'Tuyệt! Đó là một đoạn văn mình tự hào. Nhưng mình có một điểm yếu: mình viết « nhưng… nhưng… nhưng ».' },
          { sp: 'Bastien', fr: 'Alors change un peu : pourtant, alors que, en revanche… Bien que ce soit difficile, c’est possible !', en: 'Then vary it a little: pourtant, alors que, en revanche… Although it’s hard, it’s possible!', vi: 'Vậy đổi một chút: pourtant, alors que, en revanche… Mặc dù khó, nhưng có thể!' },
          { sp: 'Linh', fr: 'Merci, monsieur le professeur ! Et dimanche dernier, tu sais quoi ? Ma grand-mère a fait le gratin dauphinois de ta grand-mère, et elle le lui a montré en vidéo.', en: 'Thank you, professor! And last Sunday, guess what? My grandmother made your grandmother’s gratin dauphinois, and she showed it to her on video.', vi: 'Cảm ơn thầy giáo! Còn chủ nhật vừa rồi, cậu biết gì không? Bà mình đã làm món gratin dauphinois theo công thức của bà cậu, và cho bà cậu xem qua video.' },
          { sp: 'Bastien', fr: 'Je sais ! Ma grand-mère m’a appelé tout de suite : « Pas de fromage, c’est parfait ! »', en: 'I know! My grandmother called me straight away: “No cheese, it’s perfect!”', vi: 'Mình biết rồi! Bà mình gọi cho mình ngay: « Không phô mai, hoàn hảo! »' }],
          glossary: [['une tentative', L('an attempt', 'sự thử, nỗ lực')], ['justement', L('exactly, precisely (week 38)', 'đúng vậy, chính thế (tuần 38)')], ['la suite', L('what comes next', 'phần tiếp theo')], ['on dirait…', L('it looks like… (conditionnel of dire)', 'trông như là… (conditionnel của dire)')], ['inauguré', L('opened (officially)', 'được khánh thành')], ['elle le lui a montré', L('she showed it to her (le = the gratin, lui = Bastien’s grandmother)', 'bà cho bà ấy xem nó (le = món gratin, lui = bà của Bastien)')]] },
        mcq('w40d04-l-q1', 'listening', 'time', L('What time is it in Hanoi during the call?', 'Trong cuộc gọi, ở Hà Nội là mấy giờ?'), ['13 h', '18 h', '20 h'], 1, L('13 h in Lyon, 18 h in Hanoi: five hours ahead in summer.', '13 giờ ở Lyon, 18 giờ ở Hà Nội: nhanh hơn năm tiếng vào mùa hè.')),
        mcq('w40d04-l-q2', 'listening', 'culture', L('In Montaigne’s time, « un essai » meant…', 'Thời Montaigne, « un essai » nghĩa là…'), ['a test at school', 'a novel', 'an attempt: trying out ideas'], 2, L('un essai, c’était une tentative. Il essayait ses idées.', 'essai là một sự thử. Ông thử các ý tưởng của mình.'), { optionsVi: ['bài kiểm tra ở trường', 'một cuốn tiểu thuyết', 'một sự thử: thử các ý tưởng'] }),
        mcq('w40d04-l-q3', 'listening', 'culture', L('What does Bastien say about Hanoi’s Opera House?', 'Bastien nói gì về Nhà hát Lớn Hà Nội?'), ['It was built by French architects, opened in 1911, inspired by the Opéra Garnier', 'Eiffel built it', 'It is a copy of a Vietnamese temple'], 0, L('construit par des architectes français… inauguré en 1911… inspirés de l’Opéra Garnier.', 'được kiến trúc sư Pháp xây… khánh thành năm 1911… lấy cảm hứng từ Nhà hát Garnier.'), { optionsVi: ['Được kiến trúc sư Pháp xây, khánh thành năm 1911, lấy cảm hứng từ Nhà hát Garnier', 'Eiffel đã xây nó', 'Nó là bản sao của một ngôi đền Việt Nam'] }),
        mcq('w40d04-l-q4', 'listening', 'culture', L('Who built the Long Biên bridge, according to Bastien?', 'Theo Bastien, ai đã xây cầu Long Biên?'), ['Gustave Eiffel', 'Another French company, Daydé et Pillé (1899–1902)', 'Nobody knows'], 1, L('On l’attribue souvent à Eiffel — une idée reçue.', 'Người ta hay gán nó cho Eiffel — một quan niệm sai.'), { optionsVi: ['Gustave Eiffel', 'Một công ty Pháp khác, Daydé et Pillé (1899–1902)', 'Không ai biết'] }),
        mcq('w40d04-l-q5', 'listening', 'cohesion', L('What is Linh’s weak point in writing?', 'Điểm yếu của Linh khi viết là gì?'), ['Her spelling', 'She repeats « mais »', 'Her paragraphs are too short'], 1, L('j’écris « mais… mais… mais » → pourtant, alors que, en revanche.', 'mình viết « mais… mais… mais » → pourtant, alors que, en revanche.'), { optionsVi: ['Chính tả', 'Cô lặp lại « mais »', 'Các đoạn văn quá ngắn'] }),
        mcq('w40d04-l-q6', 'listening', 'culture', L('What happened on Sunday?', 'Chuyện gì đã xảy ra hôm chủ nhật?'), ['The grandmothers met in Grenoble', 'Bastien cooked phở', 'Linh’s grandmother made the gratin dauphinois and showed it on video — no cheese'], 2, L('Ma grand-mère a fait le gratin… « Pas de fromage, c’est parfait ! »', 'Bà mình đã làm món gratin… « Không phô mai, hoàn hảo! »'), { optionsVi: ['Hai bà gặp nhau ở Grenoble', 'Bastien nấu phở', 'Bà của Linh làm món gratin dauphinois và cho xem qua video — không phô mai'] }),
        dictation('w40d04-l-dict1', 'Bien que ce soit difficile, c’est possible.', L('bien que + soit [swa]: the subjunctive of être.', 'bien que + soit [swa]: giả định của être.')),
      ],
    },
    {
      id: 'w40d04-read', type: 'reading', skill: 'reading', minutes: { 45: 5, 60: 7 }, outcomes: ['o-write-toolbox'],
      title: L('Model: Linh’s Hanoi paragraph', 'Bài mẫu: đoạn văn về Hà Nội của Linh'),
      steps: [
        { id: 'w40d04-r-text1', kind: 'reading', heading: L('Linh’s draft — « Paris à Hanoï ? »', 'Bản nháp của Linh — « Paris ở Hà Nội? »'), words: 89, origin: 'original',
          intro: L('That evening, Linh writes the paragraph. Look at how each connector does one job.', 'Tối hôm đó, Linh viết đoạn văn. Hãy xem mỗi từ nối làm một chức năng thế nào.'),
          paras: [
            'À Hanoï, on trouve des bâtiments qui ressemblent à ceux de Paris. L’Opéra, dont la façade est célèbre, a été inauguré en 1911. Ses architectes se sont inspirés de l’Opéra Garnier, si bien que beaucoup de touristes français {{ont l’impression d’être|a-impression}} chez eux. Quant au pont Long Biên, on l’attribue souvent à Gustave Eiffel. Pourtant, c’est une idée reçue : il a été construit par une autre entreprise. Bien que ces bâtiments soient de l’{{époque coloniale|a-coloniale}}, aujourd’hui, ils {{font partie de|a-partie}} notre ville.'],
          annotations: { 'a-impression': { fr: 'avoir l’impression de', en: 'to feel as if', vi: 'có cảm giác như', note: null }, 'a-partie': { fr: 'faire partie de', en: 'to be part of', vi: 'là một phần của', note: null }, 'a-coloniale': { fr: 'l’époque coloniale', en: 'the colonial period (Vietnam was under French rule until 1954)', vi: 'thời kỳ thuộc địa (Việt Nam bị Pháp đô hộ đến năm 1954)', note: null } } },
        mcq('w40d04-r-q1', 'reading', 'relatives', L('« L’Opéra, dont la façade est célèbre… » — dont means…', '« L’Opéra, dont la façade est célèbre… » — dont nghĩa là…'), ['whose (the façade of the Opera)', 'where', 'that (direct object)'], 0, L('dont + la façade = whose façade (week 33).', 'dont + la façade = mà mặt tiền của nó (tuần 33).'), { optionsVi: ['mà… của nó (mặt tiền của Nhà hát)', 'nơi mà', 'mà (bổ ngữ trực tiếp)'] }),
        mcq('w40d04-r-q2', 'reading', 'cause-consequence', L('« si bien que beaucoup de touristes français ont l’impression d’être chez eux » expresses…', '« si bien que beaucoup de touristes français ont l’impression d’être chez eux » (đến nỗi nhiều du khách Pháp có cảm giác như ở nhà) diễn tả…'), ['a cause', 'a consequence', 'a purpose'], 1, L('si bien que = so that, with the result that.', 'si bien que = đến nỗi, kết quả là.'), { optionsVi: ['nguyên nhân', 'hệ quả', 'mục đích'] }),
        mcq('w40d04-r-q3', 'reading', 'purpose-concession', L('Why « soient » after bien que?', 'Vì sao dùng « soient » sau bien que?'), ['Because of « aujourd’hui »', 'It is the futur', 'bien que always takes the subjunctive'], 2, L('bien que + subjunctive: ils soient.', 'bien que + giả định: ils soient.'), { optionsVi: ['Vì có « aujourd’hui »', 'Đó là thì tương lai', 'bien que luôn đi với giả định'] }),
      ],
    },
    {
      id: 'w40d04-produce', type: 'production', skill: 'writing', minutes: { 45: 9, 60: 12 }, outcomes: ['o-essai', 'o-write-toolbox'],
      title: L('Writing: « Mon année de français » in four paragraphs', 'Viết: « Năm học tiếng Pháp của tôi » trong bốn đoạn'),
      steps: [
        info('w40d04-w-plan', L('Plan before you write', 'Lập dàn ý trước khi viết'), [
          { t: 'table', head: [L('Paragraph', 'Đoạn'), L('Content', 'Nội dung'), L('Tools', 'Công cụ')], rows: [
            [L('1. Introduction', '1. Mở bài'), L('the topic and the plan', 'chủ đề và dàn ý'), 'Dans ce texte, je vais…'],
            [L('2. What was hard', '2. Điều khó'), L('a past situation and a change', 'một tình trạng trong quá khứ và một thay đổi'), 'au début · pourtant · bien que'],
            [L('3. What helped', '3. Điều đã giúp'), L('people, habits, tools', 'con người, thói quen, công cụ'), 'grâce à · dont · de plus'],
            [L('4. Conclusion', '4. Kết bài'), L('what next, and one wish', 'tiếp theo, và một mong muốn'), 'à la rentrée + futur · si + imparfait → conditionnel']] },
        ]),
        { id: 'w40d04-w1', kind: 'write', skill: 'writing',
          prompt: L('Write « Mon année de français » (120–160 words) in four paragraphs, following the plan. Use at least one concession (bien que, même si or malgré), one cause with grâce à, one relative dont, and a si + imparfait sentence in the conclusion.', 'Viết « Năm học tiếng Pháp của tôi » (120–160 từ) trong bốn đoạn, theo dàn ý. Dùng ít nhất một câu nhượng bộ (bien que, même si hoặc malgré), một nguyên nhân với grâce à, một đại từ quan hệ dont, và một câu si + imparfait ở phần kết.'),
          model: 'Dans ce texte, je vais faire le bilan de mon année de français : d’abord ce qui était difficile, ensuite ce qui m’a aidé, enfin la suite.\n\nAu début, je ne comprenais pas les gens dans la rue, et j’avais peur de parler. Pourtant, je n’ai jamais arrêté. Bien que ce soit encore difficile au téléphone, je parle maintenant sans avoir peur.\n\nJ’ai progressé grâce à mon professeur et à mes amis. De plus, j’ai lu un roman dont je suis très fier, même s’il était court ! J’écoutais aussi la radio tous les matins.\n\nÀ la rentrée, je recommencerai les cours, et je préparerai le niveau B2. Si j’avais plus de temps, je lirais un livre par mois. Mais je ne regrette rien : quelle belle année !',
          hints: [{ re: "(?<![a-zà-ÿœ])(bien qu|même s[’']|même si(?![a-zà-ÿœ])|malgré(?![a-zà-ÿœ]))", label: L('A concession.', 'Một câu nhượng bộ.'), miss: L('Add a concession: bien que (+ subjunctive), même si or malgré.', 'Thêm một câu nhượng bộ: bien que (+ giả định), même si hoặc malgré.') },
            { re: "(?<![a-zà-ÿœ])grâce (à|au|aux)(?![a-zà-ÿœ])", label: L('grâce à', 'grâce à'), miss: L('Say what helped you with grâce à.', 'Nói điều gì đã giúp bạn với grâce à.') },
            { re: "(?<![a-zà-ÿœ])dont(?![a-zà-ÿœ])", label: L('dont', 'dont'), miss: L('Use dont once (être fier de, parler de, avoir besoin de).', 'Dùng dont một lần (être fier de, parler de, avoir besoin de).') },
            { re: "(?<![a-zà-ÿœ])(si (je|j[’']|tu|il|elle|on|nous|vous)|s[’']ils?)\\s?[a-zà-ÿœ]+(ais|ait|ions|iez|aient)(?![a-zà-ÿœ])", label: L('si + imparfait.', 'si + imparfait.'), miss: L('End with a wish: si + imparfait → conditionnel.', 'Kết thúc bằng một mong muốn: si + imparfait → conditionnel.') }],
          checklist: [L('Four paragraphs, one job each.', 'Bốn đoạn, mỗi đoạn một chức năng.'), L('bien que + subjunctive; malgré + noun; même si + indicative.', 'bien que + giả định; malgré + danh từ; même si + trần thuật.'), L('120–160 words.', '120–160 từ.')] },
      ],
    },
    {
      id: 'w40d04-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 4, 60: 5 }, outcomes: ['o-write-toolbox'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        mcq('w40d04-c1', 'grammar', 'cause-consequence', L('Review from week 35: … tu es fatigué, repose-toi !', 'Ôn tuần 35: … bạn mệt rồi, nghỉ đi!'), ['Puisque', 'Pour que', 'Malgré'], 0, L('puisque: a cause both people know.', 'puisque: nguyên nhân cả hai đều biết.')),
        mcq('w40d04-c2', 'grammar', 'passive', L('Review from week 36: Le pont … entre 1899 et 1902.', 'Ôn tuần 36: Cây cầu … từ năm 1899 đến 1902.'), ['a construit', 'a été construit', 'construisait'], 1, L('The bridge received the action → passive: a été construit.', 'Cây cầu chịu tác động → bị động: a été construit.')),
        text('w40d04-c3', 'vocabulary', 'culture', L('Complete: « Les architectes se sont ___ de l’Opéra Garnier. » (drew on)', 'Hoàn thành: « Các kiến trúc sư đã lấy cảm hứng từ Nhà hát Garnier. »'), ['inspirés'], L('s’inspirer de → ils se sont inspirés (agreement with ils).', 's’inspirer de → ils se sont inspirés (hợp với ils).'), { frame: 'Les architectes se sont ___ de l’Opéra Garnier.' }),
      ],
    },
  ],
};

day.provenance.created = '2026-12-01';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-12-01', by: 'Claude (AI acting as French teacher) + automated QA', notes: "Day 4: the B1 writer's toolbox (qui/que/où/dont; cause, consequence, purpose, concession, contrast, addition) with its remaining traps; Thursday 29 July video (13 h Lyon / 18 h Hanoi): Montaigne's Essais (1580, later mayor of Bordeaux, « Que sais-je ? »), the Hanoi Opera House (French architects, 1911, inspired by the Opéra Garnier), the Long Biên bridge (Daydé et Pillé, 1899–1902, often wrongly credited to Eiffel), the colonial period named plainly; the grandmothers' second Sunday call (the gratin, no cheese). Writing: « Mon année de français » in four paragraphs. Review: an invented distractor (« est construisant ») replaced; untaught annuler removed from a mistakes row; « bâtiments qui ressemblent à Paris » → à ceux de Paris; avoir l'impression / faire partie de annotated; the Montaigne item no longer claims he put the word into many languages; « doubted everything » softened; absolutes (tout le monde dit) softened; the façade colour claim removed; hint regexes fixed for bien qu'il / même s'il and s'il + imparfait." };

module.exports = day;
