// Week 49 · Day 1 — DELF B2 preparation (reading), new grammar and vocabulary: reading the implicit — laisser entendre que, sous-entendre, on peut en déduire que, sans le dire, implicite / explicite — and the reader's method from the official candidate manual (read the questions first; the questions follow the order of the text). Story: Monday 27 September, evening class: the lieux de mémoire presentations, then Mme Dubois starts the DELF preparation. Culture: the birth of haute couture — Charles Frederick Worth in Paris (1858), Paul Poiret and the end of the corset (early twentieth century). DELF facts: see docs/DELF_B2_FACTS.md (checked 2 December 2026). AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-laisser-entendre', fr: 'laisser entendre', pos: 'expression', ipa: 'le.se ɑ̃.tɑ̃dʁ', en: 'to imply, to hint', vi: 'ngụ ý, ám chỉ',
    ex: { fr: 'L’auteur laisse entendre que la mode était une prison.', en: 'The author implies that fashion was a prison.', vi: 'Tác giả ngụ ý rằng thời trang từng là một nhà tù.' }, note: L('laisser entendre que + indicative.', 'laisser entendre que + thức trần thuật.') },
  { id: 'v-implicite', fr: 'implicite', pos: 'adjective', ipa: 'ɛ̃.pli.sit', en: 'implicit, unstated', vi: 'ngầm, không nói ra',
    ex: { fr: 'Le message est implicite : il faut lire entre les lignes.', en: 'The message is implicit: you have to read between the lines.', vi: 'Thông điệp được ngầm hiểu: phải đọc giữa các dòng chữ.' }, note: L('The opposite: explicite. The noun: l’implicite (m.).', 'Trái nghĩa: explicite. Danh từ: l’implicite (giống đực).') },
  { id: 'v-deduire', fr: 'déduire', pos: 'verb', ipa: 'de.dɥiʁ', en: 'to deduce, to infer', vi: 'suy ra',
    ex: { fr: 'On peut en déduire que Worth était très riche.', en: 'We can infer from it that Worth was very rich.', vi: 'Ta có thể suy ra rằng Worth rất giàu.' }, note: L('Like conduire: je déduis, j’ai déduit. en déduire = to infer from it.', 'Chia như conduire: je déduis, j’ai déduit. en déduire = suy ra từ đó.') },
  { id: 'v-couturier', fr: 'couturier', pos: 'noun', gender: 'm', article: 'le', plural: 'couturiers', ipa: 'ku.ty.ʁje', en: 'fashion designer (haute couture)', vi: 'nhà thiết kế thời trang cao cấp',
    ex: { fr: 'Worth est souvent présenté comme le premier grand couturier.', en: 'Worth is often presented as the first great couturier.', vi: 'Worth thường được xem là nhà thiết kế thời trang cao cấp lớn đầu tiên.' }, note: L('A couturière is a dressmaker; une grande couturière (Chanel, Lanvin) is a designer.', 'Une couturière là thợ may; une grande couturière (Chanel, Lanvin) là nhà thiết kế.') },
  { id: 'v-corset', fr: 'corset', pos: 'noun', gender: 'm', article: 'le', plural: 'corsets', ipa: 'kɔʁ.sɛ', en: 'corset', vi: 'áo nịt ngực (corset)',
    ex: { fr: 'On présente souvent Poiret comme celui qui a libéré les femmes du corset.', en: 'Poiret is often presented as the man who freed women from the corset.', vi: 'Poiret thường được xem là người đã giải phóng phụ nữ khỏi áo nịt ngực.' }, note: null },
  { id: 'v-consigne', fr: 'consigne', pos: 'noun', gender: 'f', article: 'la', plural: 'consignes', ipa: 'kɔ̃.siɲ', en: 'instructions (of an exam task)', vi: 'đề bài, hướng dẫn làm bài',
    ex: { fr: 'Lisez bien la consigne avant de répondre.', en: 'Read the instructions carefully before answering.', vi: 'Hãy đọc kỹ đề bài trước khi trả lời.' }, note: L('Also: a left-luggage office (la consigne d’une gare).', 'Cũng có nghĩa: nơi gửi hành lý (la consigne d’une gare).') },
];

const day = {
  ...meta(49, 1, 'b2', L('Reading between the lines — the birth of haute couture', 'Đọc giữa các dòng chữ — sự ra đời của thời trang cao cấp')),
  prerequisites: ['fr-b2-w48-d06'],
  outcomes: [
    { id: 'o-implicite', ...L('Infer what a text implies without saying it: laisser entendre, sous-entendre, on peut en déduire.', 'Suy ra điều văn bản ngụ ý mà không nói ra: laisser entendre, sous-entendre, on peut en déduire.') },
    { id: 'o-methode-lecture', ...L('Use the reader’s method of the DELF candidate manual: questions first, then the text, in order.', 'Dùng phương pháp đọc trong sổ tay thí sinh DELF: câu hỏi trước, rồi văn bản, theo thứ tự.') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w49d01-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 6, 60: 8 }, outcomes: ['o-implicite'],
      title: L('New words: reading the unsaid', 'Từ mới: đọc điều không nói ra'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w49d01-v-match', 'vocabulary', 'critical-reading', L('Match each word with its meaning.', 'Nối mỗi từ với nghĩa của nó.'),
          [['laisser entendre', L('to imply', 'ngụ ý')], ['implicite', L('implicit', 'ngầm')], ['déduire', L('to infer', 'suy ra')], ['le couturier', L('fashion designer', 'nhà thiết kế thời trang')], ['le corset', L('corset', 'áo nịt ngực')], ['la consigne', L('instructions', 'đề bài')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w49d01-v-e1', 'vocabulary', 'critical-reading', L('The opposite of « implicite » is…', 'Trái nghĩa của « implicite » là…'), ['impliqué', 'explicite', 'compliqué'], 1, L('implicite ≠ explicite.', 'implicite ≠ explicite.')),
      ],
    },
    {
      id: 'w49d01-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 14, 60: 18 }, outcomes: ['o-implicite', 'o-methode-lecture'],
      title: L('Grammar for reading: saying what a text does not say', 'Ngữ pháp cho việc đọc: nói điều văn bản không nói'),
      grammarTopic: { id: 'g-implicite', level: 'b2', title: L('The implicit: laisser entendre que, sous-entendre que, on peut en déduire que, sans le dire; clues — a detail, a contrast, an adjective, a figure', 'Điều ngầm hiểu: laisser entendre que, sous-entendre que, on peut en déduire que, sans le dire; dấu hiệu — một chi tiết, một sự đối lập, một tính từ, một con số') },
      steps: [
        info('w49d01-g-i1', L('Explicit, implicit — and how to say it', 'Hiển ngôn, hàm ngôn — và cách nói ra'), [
          { t: 'objective', text: L('Answer « what does the author suggest? » by combining two clues of the text.', 'Trả lời câu hỏi « tác giả gợi ý điều gì? » bằng cách kết hợp hai dấu hiệu trong văn bản.') },
          { t: 'table', head: [L('Tool', 'Công cụ'), L('Use', 'Cách dùng'), L('Example', 'Ví dụ')], rows: [
            ['laisser entendre que', L('the author suggests it', 'tác giả gợi ý'), 'Le texte laisse entendre que Worth était un homme d’affaires.'],
            ['sous-entendre que', L('it is hidden under the words', 'ẩn dưới lời nói'), 'Ce « enfin » sous-entend que l’attente a été longue.'],
            ['on peut en déduire que', L('you, the reader, infer it', 'bạn, người đọc, suy ra'), 'On peut en déduire que les clientes étaient riches.'],
            ['sans le dire', L('it is never stated', 'không bao giờ nói thẳng'), 'Sans le dire, l’auteur critique le corset.']] },
          { t: 'p', text: L('An inference needs a clue: a detail (« des clientes venues de toute l’Europe »), a contrast (« pourtant »), an adjective (« enfin libres »), a figure. The DELF candidate manual gives two tips that we will use all week: read the questions before the text, and know that the questions follow the order of the text.', 'Một suy luận cần một dấu hiệu: một chi tiết (« khách hàng đến từ khắp châu Âu »), một sự đối lập (« pourtant »), một tính từ (« enfin libres »), một con số. Sổ tay thí sinh DELF đưa ra hai lời khuyên mà chúng ta sẽ dùng suốt tuần: đọc câu hỏi trước văn bản, và biết rằng các câu hỏi đi theo thứ tự của văn bản.') },
          { t: 'mistakes', rows: [
            ['Le texte laisse entendre que Worth soit riche.', 'Le texte laisse entendre que Worth était riche.', L('laisser entendre que + indicative.', 'laisser entendre que + trần thuật.')],
            ['On peut déduire que… (about a detail just quoted)', 'On peut en déduire que…', L('When you infer from something just mentioned (the text, this detail), French normally adds en = « from it ». Without en, name the source: on peut déduire de ce détail que…', 'Khi suy ra từ điều vừa nhắc đến (văn bản, chi tiết này), tiếng Pháp thường thêm en = « từ đó ». Nếu không có en, hãy nêu nguồn: on peut déduire de ce détail que…')]] },
        ]),
        mcq('w49d01-g-e1', 'grammar', 'critical-reading', L('« Les femmes, enfin libres, pouvaient respirer. » This sentence…', '« Les femmes, enfin libres, pouvaient respirer. » Câu này…'), ['gives a figure', 'says explicitly that the corset was banned', 'implies that the corset was a constraint'], 2, L('« enfin libres » + « respirer »: the clue.', '« enfin libres » + « respirer »: dấu hiệu.'), { optionsVi: ['đưa ra một con số', 'nói thẳng rằng áo nịt ngực bị cấm', 'ngụ ý rằng áo nịt ngực từng là một sự gò bó'] }),
        mcq('w49d01-g-e2', 'grammar', 'critical-reading', L('« L’article … que le couturier était aussi un homme d’affaires. »', '« L’article … que le couturier était aussi un homme d’affaires. »'), ['laisse entende', 'laisse entendre', 'entend laisser'], 1, L('laisser (conjugated) + entendre (infinitive).', 'laisser (chia) + entendre (nguyên mẫu).')),
        text('w49d01-g-e3', 'grammar', 'critical-reading', L('One word: « On peut ___ déduire que les clientes étaient très riches. »', 'Một từ: « On peut ___ déduire que les clientes étaient très riches. »'), ['en'], L('en déduire = to infer from it.', 'en déduire = suy ra từ đó.'), { frame: 'On peut ___ déduire que les clientes étaient très riches.' }),
        mcq('w49d01-g-e4', 'grammar', 'critical-reading', L('According to the DELF candidate manual, in the reading test you should…', 'Theo sổ tay thí sinh DELF, trong bài thi đọc bạn nên…'), ['answer the last question first', 'read the text three times before the questions', 'read the questions first, then the text'], 2, L('« Pour chaque exercice, je lis d’abord les questions, puis le texte. »', '« Pour chaque exercice, je lis d’abord les questions, puis le texte. » (với mỗi bài, đọc câu hỏi trước rồi đến văn bản)'), { optionsVi: ['trả lời câu hỏi cuối trước', 'đọc văn bản ba lần trước khi xem câu hỏi', 'đọc câu hỏi trước, rồi đến văn bản'] }),
        mcq('w49d01-g-e5', 'grammar', 'critical-reading', L('« Ce “enfin” … que l’attente avait été longue. »', '« Ce “enfin” … que l’attente avait été longue. »'), ['souligne explicitement', 'sous-entend', 'nie'], 1, L('sous-entendre = to imply without saying.', 'sous-entendre = ngụ ý mà không nói ra.')),
        order('w49d01-g-e6', 'grammar', 'critical-reading', L('Put in order: “Without saying it, the author criticises the corset.”', 'Sắp xếp: “Không nói thẳng ra, tác giả chỉ trích áo nịt ngực.”'),
          ['Sans le dire,', 'l’auteur', 'critique', 'le corset.'], L('sans le dire, + the main clause.', 'sans le dire, + mệnh đề chính.'), ['critique', 'le corset.', 'Sans le dire,', 'l’auteur']),
        mcq('w49d01-g-e7', 'grammar', 'subjonctif', L('Review (week 42): « Je ne pense pas que l’auteur … objectif. »', 'Ôn (tuần 42): « Je ne pense pas que l’auteur … objectif. »'), ['sera', 'est', 'soit'], 2, L('Negative opinion → subjunctive.', 'Ý kiến phủ định → subjonctif.')),
      ],
    },
    {
      id: 'w49d01-pron', type: 'pronunciation', skill: 'pronunciation', minutes: { 45: 5, 60: 7 }, outcomes: ['o-implicite'],
      title: L('Pronunciation: -tion, -sion and -ssion in exam words', 'Phát âm: -tion, -sion và -ssion trong từ ngữ thi cử'),
      steps: [
        info('w49d01-p-i1', L('Words you will read and hear all week', 'Những từ bạn sẽ đọc và nghe cả tuần'), [
          { t: 'p', text: L('Exam instructions are full of these endings: la consigne [kɔ̃.siɲ], la compréhension [kɔ̃.pʁe.ɑ̃.sjɔ̃], la production [pʁɔ.dyk.sjɔ̃], l’expression [ɛks.pʁɛ.sjɔ̃]. -sion after a consonant and -ssion are [sjɔ̃]; -sion after a vowel is [zjɔ̃] (la décision). -tion is normally [sjɔ̃], but after s it is [tjɔ̃]: la question [kɛs.tjɔ̃].', 'Đề thi đầy những đuôi này: la consigne [kɔ̃.siɲ], la compréhension [kɔ̃.pʁe.ɑ̃.sjɔ̃], la production [pʁɔ.dyk.sjɔ̃], l’expression [ɛks.pʁɛ.sjɔ̃]. -sion sau phụ âm và -ssion đọc là [sjɔ̃]; -sion sau nguyên âm đọc là [zjɔ̃] (la décision). -tion thường đọc là [sjɔ̃], nhưng sau s thì đọc là [tjɔ̃]: la question [kɛs.tjɔ̃].') },
        ]),
        mcq('w49d01-p-e1', 'pronunciation', 'sounds', L('How is -sion pronounced in « compréhension »?', '-sion trong « compréhension » đọc thế nào?'), ['[zjɔ̃]', '[sjɔ̃]'], 1, L('After the consonant n: [sjɔ̃].', 'Sau phụ âm n: [sjɔ̃].'), { audio: 'la compréhension des écrits' }),
        mcq('w49d01-p-e2', 'pronunciation', 'sounds', L('How is « consigne » pronounced?', '« consigne » đọc thế nào?'), ['[kɔ̃.sin]', '[kɔ̃.sig.ne]', '[kɔ̃.siɲ]'], 2, L('gn = [ɲ] (week 46); the final e is silent.', 'gn = [ɲ] (tuần 46); chữ e cuối không đọc.')),
        dictation('w49d01-p-dict1', 'Lisez la consigne avant de répondre.', L('consigne [kɔ̃.siɲ].', 'consigne [kɔ̃.siɲ].')),
      ],
    },
    {
      id: 'w49d01-listen', type: 'listening', skill: 'listening', minutes: { 45: 10, 60: 13 }, outcomes: ['o-methode-lecture', 'o-implicite'],
      title: L('Listening: « On commence le DELF ! »', 'Nghe: « Bắt đầu ôn DELF! »'),
      steps: [
        { id: 'w49d01-l-d1', kind: 'dialogue', heading: L('The first DELF lesson', 'Buổi học DELF đầu tiên'), context: L('Monday 27 September, evening class, salle 12, after the presentations of the lieux de mémoire (Linh chose the CHRD). Mme Dubois (vous) hands out a short article. Linh, Minh, Mei and Yuki are there.', 'Thứ hai, ngày 27 tháng chín, buổi học tối, phòng 12, sau các bài trình bày về địa điểm tưởng niệm (Linh chọn CHRD). Cô Dubois (xưng vous) phát một bài báo ngắn. Linh, Minh, Mei và Yuki có mặt.'), lines: [
          { sp: 'Mme Dubois', fr: 'Merci pour vos présentations. À partir d’aujourd’hui, nous préparons le format du DELF B2. Attention : ce cours vous prépare, mais il ne délivre pas le diplôme. Le DELF est un diplôme officiel du ministère de l’Éducation nationale, et il est valable à vie.', en: 'Thank you for your presentations. From today we are preparing the format of the DELF B2. Careful: this course prepares you, but it does not award the diploma. The DELF is an official diploma of the Ministry of Education, and it is valid for life.', vi: 'Cảm ơn các em về các bài trình bày. Từ hôm nay, chúng ta chuẩn bị cho hình thức của DELF B2. Lưu ý: khóa học này chuẩn bị cho các em, nhưng không cấp văn bằng. DELF là văn bằng chính thức của Bộ Giáo dục Quốc gia Pháp, và có giá trị trọn đời.' },
          { sp: 'Mei', fr: 'Combien de temps dure la compréhension des écrits ?', en: 'How long does the reading test last?', vi: 'Phần đọc hiểu kéo dài bao lâu ạ?' },
          { sp: 'Mme Dubois', fr: 'Une heure, selon le manuel du candidat. Et un conseil de ce manuel : lisez d’abord les questions, puis le texte. Les questions suivent l’ordre du document. Essayons avec cet article sur Charles Frederick Worth.', en: 'One hour, according to the candidate manual. And a tip from that manual: read the questions first, then the text. The questions follow the order of the document. Let’s try with this article on Charles Frederick Worth.', vi: 'Một tiếng, theo sổ tay thí sinh. Và một lời khuyên từ sổ tay đó: hãy đọc câu hỏi trước, rồi đến văn bản. Các câu hỏi đi theo thứ tự của tài liệu. Hãy thử với bài báo này về Charles Frederick Worth.' },
          { sp: 'Linh', fr: 'Ici, on lit : « Ses clientes venaient de toutes les cours d’Europe. » On peut en déduire qu’elles étaient très riches, non ?', en: 'Here it says: “His clients came from all the courts of Europe.” We can infer they were very rich, can’t we?', vi: 'Ở đây có viết: « Khách hàng của ông đến từ mọi triều đình châu Âu. » Ta có thể suy ra họ rất giàu, phải không ạ?' },
          { sp: 'Mme Dubois', fr: 'Exactement. Le texte ne le dit pas, il le laisse entendre. Worth, un Anglais installé à Paris, ouvre sa maison en 1858 et signe ses robes, comme un artiste signe un tableau. C’est pour cela qu’on le présente souvent comme le père de la haute couture.', en: 'Exactly. The text doesn’t say it, it implies it. Worth, an Englishman settled in Paris, opens his house in 1858 and signs his dresses, as an artist signs a painting. That’s why he is often presented as the father of haute couture.', vi: 'Chính xác. Văn bản không nói ra, nó ngụ ý điều đó. Worth, một người Anh sống ở Paris, mở hãng thời trang năm 1858 và ký tên lên những chiếc váy của mình, như một họa sĩ ký tên lên bức tranh. Vì thế ông thường được xem là cha đẻ của thời trang cao cấp.' },
          { sp: 'Yuki', fr: 'Et le corset ? Le texte dit que, grâce à Paul Poiret, « les femmes, enfin libres, pouvaient respirer ».', en: 'And the corset? The text says that thanks to Paul Poiret “women, at last free, could breathe”.', vi: 'Còn áo nịt ngực thì sao ạ? Văn bản nói rằng nhờ Paul Poiret « phụ nữ, cuối cùng được tự do, đã có thể thở ».' },
          { sp: 'Mme Dubois', fr: 'Voilà de l’implicite : « enfin » sous-entend que le corset était une prison. Au début du XXe siècle, Poiret dessine des robes sans corset. Sans le dire, l’auteur prend parti.', en: 'There’s the implicit: “at last” implies that the corset was a prison. At the beginning of the twentieth century Poiret designs dresses without a corset. Without saying so, the author takes sides.', vi: 'Đó chính là hàm ý: « cuối cùng » ngụ ý rằng áo nịt ngực từng là một nhà tù. Đầu thế kỷ XX, Poiret thiết kế những chiếc váy không cần áo nịt ngực. Không nói thẳng ra, tác giả đã đứng về một phía.' }],
          glossary: [['délivrer un diplôme', L('to award a diploma', 'cấp văn bằng')], ['la cour', L('the (royal) court', 'triều đình')], ['une maison (de couture)', L('a fashion house', 'một hãng thời trang')], ['prendre parti', L('to take sides', 'đứng về một phía')]] },
        mcq('w49d01-l-q1', 'listening', 'exams', L('What does Mme Dubois say about the course and the DELF?', 'Cô Dubois nói gì về khóa học và kỳ thi DELF?'), ['The course awards the DELF B2', 'The course prepares the format, but it does not award the diploma', 'The DELF is not official'], 1, L('« ce cours vous prépare, mais il ne délivre pas le diplôme ».', '« ce cours vous prépare, mais il ne délivre pas le diplôme » (khóa học chuẩn bị, nhưng không cấp văn bằng).'), { optionsVi: ['Khóa học cấp văn bằng DELF B2', 'Khóa học chuẩn bị cho hình thức thi, nhưng không cấp văn bằng', 'DELF không phải là văn bằng chính thức'] }),
        mcq('w49d01-l-q2', 'listening', 'exams', L('How long is the DELF B2 reading test, according to the manual?', 'Theo sổ tay, phần thi đọc DELF B2 kéo dài bao lâu?'), ['one hour', 'thirty minutes', 'two hours'], 0, L('Compréhension des écrits: 1 heure (FEI, candidate manual).', 'Compréhension des écrits: 1 tiếng (FEI, sổ tay thí sinh).'), { optionsVi: ['một tiếng', 'ba mươi phút', 'hai tiếng'] }),
        mcq('w49d01-l-q3', 'listening', 'critical-reading', L('« Ses clientes venaient de toutes les cours d’Europe. » What can we infer?', '« Ses clientes venaient de toutes les cours d’Europe. » Ta có thể suy ra điều gì?'), ['His clients were very rich', 'He travelled to every court', 'He was a king'], 0, L('The text implies it without saying it.', 'Văn bản ngụ ý mà không nói ra.'), { optionsVi: ['Khách hàng của ông rất giàu', 'Ông đi đến mọi triều đình', 'Ông là một vị vua'] }),
        mcq('w49d01-l-q4', 'listening', 'culture', L('Why is Worth often called the father of haute couture?', 'Vì sao Worth thường được gọi là cha đẻ của thời trang cao cấp?'), ['He opened his Paris house in 1858 and signed his dresses like works of art', 'He invented the corset', 'He was French'], 0, L('An Englishman in Paris, 1858.', 'Một người Anh ở Paris, năm 1858.'), { optionsVi: ['Ông mở hãng ở Paris năm 1858 và ký tên lên váy như tác phẩm nghệ thuật', 'Ông phát minh ra áo nịt ngực', 'Ông là người Pháp'] }),
        mcq('w49d01-l-q5', 'listening', 'critical-reading', L('« les femmes, enfin libres » — « enfin » implies…', '« les femmes, enfin libres » — « enfin » ngụ ý…'), ['that the corset was felt as a prison', 'that Poiret was late', 'nothing'], 0, L('An adverb as a clue: the author takes sides.', 'Một trạng từ làm dấu hiệu: tác giả đứng về một phía.'), { optionsVi: ['rằng áo nịt ngực bị xem như một nhà tù', 'rằng Poiret đến muộn', 'không gì cả'] }),
        dictation('w49d01-l-dict1', 'Le texte ne le dit pas, il le laisse entendre.', L('le = it (the idea).', 'le = điều đó (ý tưởng).')),
      ],
    },
    {
      id: 'w49d01-produce', type: 'production', skill: 'writing', minutes: { 45: 6, 60: 8 }, outcomes: ['o-implicite'],
      title: L('Writing: make the implicit explicit', 'Viết: nói rõ điều được ngầm hiểu'),
      steps: [
        { id: 'w49d01-w1', kind: 'write', skill: 'writing',
          prompt: L('A shop sign says: « Nos robes : coupées à Paris, cousues à la main, portées par des reines. » In 40–60 words, say what the sign says explicitly and what it implies. Use laisser entendre, on peut en déduire and sans le dire.', 'Một tấm biển của cửa hàng ghi: « Váy của chúng tôi: cắt ở Paris, khâu tay, được các nữ hoàng mặc. » Trong 40–60 từ, hãy nói tấm biển nói rõ điều gì và ngụ ý điều gì. Dùng laisser entendre, on peut en déduire và sans le dire.'),
          model: 'Explicitement, la boutique dit que ses robes sont coupées à Paris et cousues à la main. Mais elle laisse entendre qu’elles sont chères : on peut en déduire qu’elles ne sont pas faites pour tout le monde. Sans le dire, elle promet aussi à la cliente qu’elle se sentira comme une reine.',
          hints: [{ re: "(?<![a-zà-ÿœ])laiss[a-zà-ÿ]* entendre", label: L('laisser entendre.', 'laisser entendre.'), miss: L('Use laisser entendre que…', 'Dùng laisser entendre que…') },
            { re: "(?<![a-zà-ÿœ])en déduire", label: L('en déduire.', 'en déduire.'), miss: L('Use on peut en déduire que…', 'Dùng on peut en déduire que…') },
            { re: "(?<![a-zà-ÿœ])sans le dire", label: L('sans le dire.', 'sans le dire.'), miss: L('Use sans le dire…', 'Dùng sans le dire…') }],
          checklist: [L('Separate what is said and what is implied.', 'Tách điều được nói ra và điều được ngụ ý.'), L('40–60 words.', '40–60 từ.')] },
        { id: 'w49d01-s1', kind: 'speak', skill: 'speaking', optional45: true,
          prompt: L('Tell a friend one thing your favourite brand’s advertising implies without saying it.', 'Kể với một người bạn một điều mà quảng cáo của thương hiệu bạn thích ngụ ý mà không nói ra.'),
          question: 'Elle dit quoi, cette pub ?', reference: 'Elle ne dit rien sur le prix, mais elle laisse entendre que si tu achètes ce sac, tu seras élégante comme une Parisienne.' },
      ],
    },
    {
      id: 'w49d01-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 4, 60: 6 }, outcomes: ['o-implicite', 'o-methode-lecture'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        mcq('w49d01-c1', 'grammar', 'critical-reading', L('« Le texte … que Worth était ambitieux. » (it suggests it)', '« Le texte … que Worth était ambitieux. » (nó gợi ý điều đó)'), ['laisse entendre', 'nie', 'interdit'], 0, L('laisser entendre que.', 'laisser entendre que.')),
        mcq('w49d01-c2', 'grammar', 'exams', L('In the DELF reading test, the questions…', 'Trong bài thi đọc DELF, các câu hỏi…'), ['follow the order of the text', 'are in random order', 'come after a summary'], 0, L('« Les questions sont dans l’ordre des documents » (candidate manual).', '« Les questions sont dans l’ordre des documents » (sổ tay thí sinh).'), { optionsVi: ['đi theo thứ tự của văn bản', 'xếp ngẫu nhiên', 'đến sau một bản tóm tắt'] }),
        mcq('w49d01-c3', 'vocabulary', 'culture', L('Which couturier is often credited with freeing women from the corset in the early twentieth century?', 'Nhà thiết kế nào thường được cho là đã giải phóng phụ nữ khỏi áo nịt ngực đầu thế kỷ XX?'), ['Paul Poiret', 'Charles Frederick Worth', 'Victor Hugo'], 0, L('Poiret designed dresses without a corset (others, such as Madeleine Vionnet, went the same way).', 'Poiret thiết kế váy không cần áo nịt ngực (những người khác, như Madeleine Vionnet, cũng đi theo hướng đó).')),
        mcq('w49d01-c4', 'grammar', 'critical-reading', L('Review (week 46): « Il paraît que… » marks…', 'Ôn (tuần 46): « Il paraît que… » đánh dấu…'), ['a rumour', 'a fact', 'an inference'], 0, L('Unverified.', 'Chưa kiểm chứng.'), { optionsVi: ['một tin đồn', 'một sự thật', 'một suy luận'] }),
      ],
    },
  ],
};

day.provenance.created = '2026-12-02';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-12-02', by: 'Claude (AI acting as French teacher) + automated QA', notes: "DELF B2 preparation (reading), day 1: reading the implicit (laisser entendre, sous-entendre, en déduire, sans le dire) and the reader's method quoted from the July 2026 candidate manual (questions first, then the text; questions in the order of the documents). Story: Monday 27 September, Linh presents the CHRD; Mme Dubois starts the DELF preparation and says the course does not award the diploma. Culture: Worth (Paris house 1858) and Poiret. Review (incl. an independent second AI reader with web checks): Poiret no longer presented as the only couturier who ended the corset (Vionnet named, « on présente souvent »); a hint regex rejected « laissé entendre »; the listening title promised a discussion that does not happen; prerequisites used the wrong stage prefix; every answer was in first position (rebalanced). The reviewer flagged the manual's advice as unverifiable; it is printed in the manual and is now quoted in docs/DELF_B2_FACTS.md." };

module.exports = day;
