// Week 44 · Day 5 — Speaking: highlighting in speech — C'est… qui / C'est… que, Ce qui…, c'est…, Ce que…, c'est…, Ce qui m'a frappé, c'est…; reformulating with en d'autres termes, c'est-à-dire. Bastien rehearses his gratin talk at Karim's café (Friday 27 August). Culture: Champollion, who grew up in Grenoble and deciphered the hieroglyphs (1822, the Rosetta Stone), and Grenoble's university town. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-mise-en-relief', fr: 'mettre en relief', pos: 'expression', ipa: 'mɛtʁ ɑ̃ ʁə.ljɛf', en: 'to highlight, to emphasise', vi: 'làm nổi bật, nhấn mạnh',
    ex: { fr: '« C’est moi qui l’ai fait » met en relief la personne.', en: '“It was me who did it” highlights the person.', vi: '« C’est moi qui l’ai fait » làm nổi bật con người.' }, note: L('The noun: la mise en relief.', 'Danh từ: la mise en relief.') },
  { id: 'v-en-dautres-termes', fr: 'en d’autres termes', pos: 'expression', ipa: 'ɑ̃ do.tʁə tɛʁm', en: 'in other words', vi: 'nói cách khác',
    ex: { fr: 'Pas de fromage. En d’autres termes, un gratin pur.', en: 'No cheese. In other words, a pure gratin.', vi: 'Không phô mai. Nói cách khác, một món gratin nguyên bản.' }, note: L('More careful than autrement dit (week 39).', 'Trang trọng hơn autrement dit (tuần 39).') },
  { id: 'v-dechiffrer', fr: 'déchiffrer', pos: 'verb', ipa: 'de.ʃi.fʁe', en: 'to decipher, to decode', vi: 'giải mã',
    ex: { fr: 'Champollion a déchiffré les hiéroglyphes.', en: 'Champollion deciphered the hieroglyphs.', vi: 'Champollion đã giải mã chữ tượng hình.' }, note: L('From un chiffre (a code, a digit).', 'Từ un chiffre (mật mã, chữ số).') },
  { id: 'v-hieroglyphe', fr: 'hiéroglyphe', pos: 'noun', gender: 'm', article: 'l’', plural: 'hiéroglyphes', ipa: 'je.ʁɔ.ɡlif', en: 'hieroglyph', vi: 'chữ tượng hình',
    ex: { fr: 'Les hiéroglyphes sont l’écriture de l’Égypte ancienne.', en: 'Hieroglyphs are the writing of ancient Egypt.', vi: 'Chữ tượng hình là chữ viết của Ai Cập cổ đại.' }, note: L('Masculine. The h can be treated as mute or aspirated: l’hiéroglyphe and le hiéroglyphe are both found.', 'Giống đực. Chữ h có thể coi là câm hoặc bật hơi: người ta viết cả l’hiéroglyphe và le hiéroglyphe.') },
  { id: 'v-frappant', fr: 'ce qui m’a frappé', pos: 'expression', ipa: 'sə ki ma fʁa.pe', en: 'what struck me', vi: 'điều làm mình ấn tượng',
    ex: { fr: 'Ce qui m’a frappé, c’est la simplicité de la recette.', en: 'What struck me was the simplicity of the recipe.', vi: 'Điều làm mình ấn tượng là sự đơn giản của công thức.' }, note: L('frapper (week 26) = to strike, to knock.', 'frapper (tuần 26) = đánh, gõ; ở đây: gây ấn tượng.') },
];

const day = {
  ...meta(44, 5, 'b2', L('« Ce qui compte, c’est… » — highlighting when you speak', '« Ce qui compte, c’est… » — làm nổi bật khi nói')),
  prerequisites: ['fr-b2-w44-d04'],
  outcomes: [
    { id: 'o-mise-relief', ...L('Highlight a person, a thing or an idea with C’est… qui / que and Ce qui… / Ce que…, c’est…', 'Làm nổi bật một người, một vật hay một ý với C’est… qui / que và Ce qui… / Ce que…, c’est…') },
    { id: 'o-reformuler', ...L('Reformulate in a talk or a discussion: en d’autres termes, c’est-à-dire, autrement dit.', 'Diễn đạt lại trong bài nói hay cuộc thảo luận: en d’autres termes, c’est-à-dire, autrement dit.') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w44d05-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 5, 60: 7 }, outcomes: ['o-mise-relief'],
      title: L('New words: highlighting and decoding', 'Từ mới: làm nổi bật và giải mã'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w44d05-v-match', 'vocabulary', 'presentations', L('Match each expression with its meaning.', 'Nối mỗi cách nói với nghĩa của nó.'),
          [['mettre en relief', L('to highlight', 'làm nổi bật')], ['en d’autres termes', L('in other words', 'nói cách khác')], ['déchiffrer', L('to decipher', 'giải mã')], ['l’hiéroglyphe', L('hieroglyph', 'chữ tượng hình')], ['ce qui m’a frappé', L('what struck me', 'điều làm mình ấn tượng')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w44d05-v-e1', 'vocabulary', 'presentations', L('Which phrase reformulates?', 'Cụm nào dùng để diễn đạt lại?'), ['en d’autres termes', 'ce qui m’a frappé', 'mettre en relief'], 0, L('en d’autres termes = in other words.', 'en d’autres termes = nói cách khác.')),
      ],
    },
    {
      id: 'w44d05-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 9, 60: 12 }, outcomes: ['o-mise-relief', 'o-reformuler'],
      title: L('Grammar for interaction: putting the spotlight on', 'Ngữ pháp giao tiếp: chiếu đèn vào ý chính'),
      grammarTopic: { id: 'g-mise-en-relief', level: 'b2', title: L('Highlighting: C’est… qui / C’est… que; Ce qui…, c’est… / Ce que…, c’est…; reformulating', 'Làm nổi bật: C’est… qui / C’est… que; Ce qui…, c’est… / Ce que…, c’est…; diễn đạt lại') },
      steps: [
        info('w44d05-g-i1', L('French puts the important part in a frame', 'Tiếng Pháp đặt phần quan trọng vào một khung'), [
          { t: 'table', head: [L('Neutral', 'Trung tính'), L('Highlighted', 'Nhấn mạnh'), L('What is highlighted', 'Phần được nhấn')], rows: [
            ['Ma grand-mère m’a donné l’idée.', 'C’est ma grand-mère qui m’a donné l’idée.', L('the subject (C’est… qui)', 'chủ ngữ (C’est… qui)')],
            ['J’aime la simplicité du gratin.', 'C’est la simplicité du gratin que j’aime.', L('the object (C’est… que)', 'tân ngữ (C’est… que)')],
            ['La crème compte.', 'Ce qui compte, c’est la crème.', L('an idea, as subject (Ce qui…, c’est)', 'một ý, làm chủ ngữ (Ce qui…, c’est)')],
            ['Je veux montrer la tradition.', 'Ce que je veux montrer, c’est la tradition.', L('an idea, as object (Ce que…, c’est)', 'một ý, làm tân ngữ (Ce que…, c’est)')]] },
          { t: 'p', text: L('After C’est… qui, the verb agrees with the highlighted word: « C’est moi qui ai raison », « C’est nous qui avons fait le gâteau ». C’est… que also highlights a time or a place, in speech and in writing: « C’est en 1822 que Champollion a déchiffré les hiéroglyphes. »', 'Sau C’est… qui, động từ hợp với từ được nhấn mạnh: « C’est moi qui ai raison », « C’est nous qui avons fait le gâteau ». C’est… que còn nhấn mạnh thời gian và nơi chốn, cả khi nói lẫn khi viết: « C’est en 1822 que Champollion a déchiffré les hiéroglyphes. »') },
          { t: 'mistakes', rows: [
            ['C’est moi qui a raison.', 'C’est moi qui ai raison.', L('qui takes the person of moi: j’ai → qui ai.', 'qui theo ngôi của moi: j’ai → qui ai.')],
            ['Ce que compte, c’est la crème.', 'Ce qui compte, c’est la crème.', L('The idea is the subject of compter → ce qui.', 'Ý đó là chủ ngữ của compter → ce qui.')]] },
        ]),
        mcq('w44d05-g-e1', 'grammar', 'cohesion', L('« C’est ma grand-mère … m’a donné l’idée. »', '« C’est ma grand-mère … m’a donné l’idée. » (Chính bà mình là người đã cho mình ý tưởng.)'), ['que', 'dont', 'qui'], 2, L('The subject is highlighted → qui.', 'Chủ ngữ được nhấn mạnh → qui.')),
        mcq('w44d05-g-e2', 'grammar', 'cohesion', L('« C’est la simplicité … j’aime dans ce plat. »', '« C’est la simplicité … j’aime dans ce plat. » (Chính sự đơn giản là điều mình thích ở món này.)'), ['qui', 'ce que', 'que'], 2, L('The object is highlighted → que.', 'Tân ngữ được nhấn mạnh → que.')),
        text('w44d05-g-e3', 'grammar', 'cohesion', L('Complete with avoir: « C’est nous qui ___ apporté le gâteau. »', 'Hoàn thành với avoir: « C’est nous qui ___ apporté le gâteau. » (Chính chúng mình đã mang bánh đến.)'), ['avons'], L('qui agrees with nous → avons.', 'qui hợp với nous → avons.'), { frame: 'C’est nous qui ___ apporté le gâteau.' }),
        mcq('w44d05-g-e4', 'grammar', 'cohesion', L('« … m’intéresse, c’est l’histoire de la recette. »', '« … m’intéresse, c’est l’histoire de la recette. » (Điều mình quan tâm là lịch sử của công thức.)'), ['Ce que', 'Ce dont', 'Ce qui'], 2, L('The idea is the subject of intéresser → ce qui.', 'Ý đó là chủ ngữ của intéresser → ce qui.')),
        order('w44d05-g-e5', 'grammar', 'cohesion', L('Put in order: “It was in 1822 that Champollion deciphered the hieroglyphs.”', 'Sắp xếp: “Chính vào năm 1822 Champollion đã giải mã chữ tượng hình.”'),
          ['C’est en 1822', 'que Champollion', 'a déchiffré', 'les hiéroglyphes.'], L('C’est… que highlights the date.', 'C’est… que nhấn mạnh thời gian.'), ['a déchiffré', 'les hiéroglyphes.', 'C’est en 1822', 'que Champollion']),
        match('w44d05-g-e6', 'grammar', 'cohesion', L('Match each frame with what it highlights.', 'Nối mỗi khung với phần nó nhấn mạnh.'),
          [['C’est… qui', L('a subject', 'chủ ngữ')], ['C’est… que', L('an object, a time, a place', 'tân ngữ, thời gian, nơi chốn')], ['Ce qui…, c’est', L('an idea as subject', 'một ý làm chủ ngữ')], ['Ce que…, c’est', L('an idea as object', 'một ý làm tân ngữ')]],
          L('Choose the frame by the role of the highlighted part.', 'Chọn khung theo vai trò của phần được nhấn mạnh.')),
      ],
    },
    {
      id: 'w44d05-pron', type: 'pronunciation', skill: 'pronunciation', minutes: { 45: 6, 60: 8 }, outcomes: ['o-mise-relief'],
      title: L('Pronunciation: the stress of a highlighted word', 'Phát âm: trọng âm của từ được nhấn mạnh'),
      steps: [
        info('w44d05-p-i1', L('A pause after « c’est »', 'Một nhịp nghỉ sau « c’est »'), [
          { t: 'p', text: L('In C’est… qui / que, the highlighted word carries the stress and the voice rises on it; the rest is said quickly: « C’est MA GRAND-MÈRE | qui m’a donné l’idée. » With Ce qui…, c’est…, pause before c’est: « Ce qui compte | c’est la crème. »', 'Trong C’est… qui / que, từ được nhấn mạnh mang trọng âm và giọng lên ở đó; phần còn lại nói nhanh: « C’est MA GRAND-MÈRE | qui m’a donné l’idée. » Với Ce qui…, c’est…, ngừng trước c’est: « Ce qui compte | c’est la crème. »') },
        ]),
        mcq('w44d05-p-e1', 'pronunciation', 'sounds', L('How many syllables in « hiéroglyphe »?', '« hiéroglyphe » có bao nhiêu âm tiết?'), ['four', 'three', 'five'], 1, L('[je.ʁɔ.ɡlif]: three — the first syllable [je] is one sound group; the final e is silent.', '[je.ʁɔ.ɡlif]: ba — âm tiết đầu [je] là một nhóm âm; chữ e cuối câm.'), { audio: 'hiéroglyphe', optionsVi: ['bốn', 'ba', 'năm'] }),
        mcq('w44d05-p-e2', 'pronunciation', 'cohesion', L('Listen. Which frame do you hear?', 'Nghe. Bạn nghe thấy khung nào?'), ['Ce qui…, c’est', 'C’est… qui'], 0, L('Ce qui compte, c’est la crème.', 'Ce qui compte, c’est la crème.'), { audio: 'Ce qui compte, c’est la crème.' }),
        dictation('w44d05-p-dict1', 'C’est ma grand-mère qui m’a donné l’idée.', L('C’est… qui: the subject is highlighted.', 'C’est… qui: chủ ngữ được nhấn mạnh.')),
      ],
    },
    {
      id: 'w44d05-listen', type: 'listening', skill: 'listening', minutes: { 45: 10, 60: 13 }, outcomes: ['o-mise-relief', 'o-reformuler'],
      title: L('Listening: Bastien’s rehearsal', 'Nghe: buổi tập của Bastien'),
      steps: [
        { id: 'w44d05-l-d1', kind: 'dialogue', heading: L('« Ce qui compte, c’est la crème »', '« Điều quan trọng là kem »'), context: L('Friday 27 August, 18 h, at Karim’s café. Bastien rehearses his talk for Tuesday; Mei times him; Karim listens before his 19 h shift; Minh and Yuki are there.', 'Thứ sáu, ngày 27 tháng tám, 18 giờ, ở quán cà phê của Karim. Bastien tập bài nói cho thứ ba; Mei bấm giờ; Karim nghe trước ca 19 giờ; Minh và Yuki cũng có mặt.'), lines: [
          { sp: 'Bastien', fr: 'Pour commencer : c’est ma grand-mère qui m’a donné l’idée de cet exposé. Et ce que je veux vous montrer, c’est qu’un plat très simple peut raconter toute une région.', en: 'To begin: it was my grandmother who gave me the idea for this talk. And what I want to show you is that a very simple dish can tell the story of a whole region.', vi: 'Để bắt đầu: chính bà tôi đã cho tôi ý tưởng cho bài nói này. Và điều tôi muốn cho các bạn thấy là một món ăn rất đơn giản có thể kể lại cả một vùng đất.' },
          { sp: 'Bastien', fr: 'Ce qui compte, dans un gratin dauphinois, c’est la crème, l’ail… et la patience. En d’autres termes : pas de fromage, et beaucoup de temps.', en: 'What counts, in a gratin dauphinois, is the cream, the garlic… and patience. In other words: no cheese, and plenty of time.', vi: 'Điều quan trọng trong món gratin dauphinois là kem, tỏi… và sự kiên nhẫn. Nói cách khác: không phô mai, và nhiều thời gian.' },
          { sp: 'Mei', fr: 'Quatre minutes trente. Parfait ! Une question du public : pourquoi Grenoble ?', en: 'Four thirty. Perfect! A question from the audience: why Grenoble?', vi: 'Bốn phút ba mươi. Hoàn hảo! Một câu hỏi từ khán giả: tại sao lại là Grenoble?' },
          { sp: 'Bastien', fr: 'Parce que c’est la ville de ma grand-mère, et la capitale du Dauphiné. C’est aussi à Grenoble que le jeune Champollion a fait ses études. C’est lui qui a déchiffré les hiéroglyphes, en 1822, grâce à la pierre de Rosette.', en: 'Because it’s my grandmother’s town, and the capital of the Dauphiné. It’s also in Grenoble that the young Champollion studied. He’s the one who deciphered the hieroglyphs, in 1822, thanks to the Rosetta Stone.', vi: 'Vì đó là thành phố của bà tôi, và là thủ phủ của Dauphiné. Cũng chính ở Grenoble mà cậu bé Champollion đã đi học. Chính ông là người đã giải mã chữ tượng hình, năm 1822, nhờ phiến đá Rosette.' },
          { sp: 'Yuki', fr: 'Ce qui m’a frappée, c’est le lien entre le gratin et Champollion ! Il y en a un ?', en: 'What struck me is the link between the gratin and Champollion! Is there one?', vi: 'Điều làm mình ấn tượng là mối liên hệ giữa gratin và Champollion! Có mối liên hệ nào không?' },
          { sp: 'Bastien', fr: 'Aucun ! C’est-à-dire… sauf moi. On dit qu’en découvrant la solution, il aurait crié : « Je tiens l’affaire ! » Moi, c’est quand ma grand-mère a goûté mon gratin que j’ai crié la même chose.', en: 'None! That is… except me. They say that when he found the solution he shouted: “I’ve got it!” For me, it was when my grandmother tasted my gratin that I shouted the same thing.', vi: 'Chẳng có! Nghĩa là… trừ tôi ra. Người ta kể rằng khi tìm ra lời giải, ông đã kêu lên: « Tôi nắm được rồi! » Còn tôi, chính khi bà tôi nếm món gratin của tôi, tôi cũng kêu lên như thế.' },
          { sp: 'Karim', fr: 'C’est ça qu’il faut garder pour la fin ! Les gens adorent rire.', en: 'That’s what you must keep for the end! People love to laugh.', vi: 'Đó chính là điều phải để dành cho phần kết! Mọi người rất thích cười.' }],
          glossary: [['la patience', L('patience', 'sự kiên nhẫn')], ['faire ses études', L('to study (at school, university)', 'đi học')], ['la pierre de Rosette', L('the Rosetta Stone, a stone with the same text in three scripts', 'phiến đá Rosette, khắc cùng một văn bản bằng ba loại chữ')], ['un lien', L('a link', 'mối liên hệ')], ['Je tiens l’affaire !', L('I’ve got it! (literally: I hold the business)', 'Tôi nắm được rồi!')]] },
        mcq('w44d05-l-q1', 'listening', 'cohesion', L('« c’est ma grand-mère qui m’a donné l’idée » — what does Bastien highlight?', '« c’est ma grand-mère qui m’a donné l’idée » — Bastien nhấn mạnh điều gì?'), ['the idea', 'his grandmother', 'the talk'], 1, L('C’est… qui highlights the subject: ma grand-mère.', 'C’est… qui nhấn mạnh chủ ngữ: bà của anh.'), { optionsVi: ['ý tưởng', 'bà của anh', 'bài nói'] }),
        mcq('w44d05-l-q2', 'listening', 'culture', L('What counts in a gratin dauphinois, according to Bastien?', 'Theo Bastien, điều gì quan trọng trong món gratin dauphinois?'), ['cheese and butter', 'cream, garlic and patience', 'speed'], 1, L('Ce qui compte… c’est la crème, l’ail… et la patience.', 'Điều quan trọng… là kem, tỏi… và sự kiên nhẫn.'), { optionsVi: ['phô mai và bơ', 'kem, tỏi và sự kiên nhẫn', 'tốc độ'] }),
        mcq('w44d05-l-q3', 'listening', 'culture', L('What did Champollion do in 1822?', 'Năm 1822 Champollion đã làm gì?'), ['He founded Grenoble', 'He deciphered the hieroglyphs, thanks to the Rosetta Stone', 'He invented the gratin'], 1, L('C’est lui qui a déchiffré les hiéroglyphes, en 1822.', 'Chính ông là người giải mã chữ tượng hình, năm 1822.'), { optionsVi: ['Ông thành lập Grenoble', 'Ông giải mã chữ tượng hình, nhờ phiến đá Rosette', 'Ông nghĩ ra món gratin'] }),
        mcq('w44d05-l-q4', 'listening', 'conditionnel', L('« il aurait crié : « Je tiens l’affaire ! » » — Bastien…', '« il aurait crié : « Je tiens l’affaire ! » » — Bastien…'), ['vouches for it', 'reports a famous story without vouching for it', 'invents it'], 1, L('On dit que… il aurait crié: the conditionnel of caution (week 43).', 'On dit que… il aurait crié: conditionnel thận trọng (tuần 43).'), { optionsVi: ['đảm bảo điều đó', 'thuật lại một câu chuyện nổi tiếng mà không đảm bảo', 'bịa ra'] }),
        mcq('w44d05-l-q5', 'listening', 'presentations', L('What is Karim’s advice?', 'Karim khuyên gì?'), ['Cut the joke', 'Keep the joke for the end', 'Speak faster'], 1, L('C’est ça qu’il faut garder pour la fin !', 'Đó chính là điều phải để dành cho phần kết!'), { optionsVi: ['Bỏ câu đùa', 'Để câu đùa cho phần kết', 'Nói nhanh hơn'] }),
        dictation('w44d05-l-dict1', 'Ce qui compte, c’est la patience.', L('Ce qui…, c’est…: the idea is highlighted.', 'Ce qui…, c’est…: ý được nhấn mạnh.')),
      ],
    },
    {
      id: 'w44d05-speak', type: 'speaking', skill: 'speaking', minutes: { 45: 10, 60: 13 }, outcomes: ['o-mise-relief', 'o-reformuler'],
      title: L('Speaking: present with highlights', 'Nói: trình bày có điểm nhấn'),
      steps: [
        { id: 'w44d05-s1', kind: 'speak', skill: 'speaking',
          prompt: L('Open a short talk about a dish or a place: say who gave you the idea (C’est… qui) and what you want to show (Ce que je veux montrer, c’est…).', 'Mở đầu một bài nói ngắn về một món ăn hay một nơi chốn: nói ai cho bạn ý tưởng (C’est… qui) và điều bạn muốn cho thấy (Ce que je veux montrer, c’est…).'),
          question: 'Alors, de quoi vas-tu parler ?', reference: 'C’est ma mère qui m’a donné l’idée : je vais parler du phở. Ce que je veux montrer, c’est qu’un bol de soupe peut raconter toute une ville.' },
        { id: 'w44d05-s2', kind: 'speak', skill: 'speaking',
          prompt: L('Someone asks you to clarify. Reformulate with « en d’autres termes » or « c’est-à-dire ».', 'Ai đó yêu cầu bạn nói rõ hơn. Diễn đạt lại với « en d’autres termes » hoặc « c’est-à-dire ».'),
          question: 'Pardon, qu’est-ce que tu veux dire par « un plat de patience » ?', reference: 'C’est-à-dire qu’il faut du temps : en d’autres termes, on ne peut pas le faire en dix minutes.' },
        { id: 'w44d05-s3', kind: 'speak', skill: 'speaking',
          prompt: L('React to a talk you heard this month: say what struck you, with « Ce qui m’a frappé(e), c’est… ».', 'Phản hồi một bài nói bạn đã nghe trong tháng: nói điều làm bạn ấn tượng, với « Ce qui m’a frappé(e), c’est… ».'),
          question: 'Tu as aimé les exposés de la médiathèque ?', reference: 'Oui ! Ce qui m’a frappée, c’est l’exposé de Minh : c’est lui qui a le vertige, et c’est lui qui nous a fait aimer le Mont.' },
        { id: 'w44d05-s4', kind: 'speak', skill: 'speaking', optional45: true,
          prompt: L('Correct a mistaken idea politely, highlighting the right person with C’est… qui.', 'Sửa một ý sai một cách lịch sự, nhấn mạnh đúng người với C’est… qui.'),
          question: 'C’est Napoléon qui a déchiffré les hiéroglyphes, non ?', reference: 'Non, ce n’est pas lui : c’est Champollion qui les a déchiffrés, en 1822.' },
      ],
    },
    {
      id: 'w44d05-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 5, 60: 7 }, outcomes: ['o-mise-relief'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        mcq('w44d05-c1', 'grammar', 'cohesion', L('Which sentence is correct?', 'Câu nào đúng?'), ['C’est moi qui a fait le gratin.', 'C’est moi qui ai fait le gratin.', 'C’est moi que j’ai fait le gratin.'], 1, L('qui + the person of moi: ai.', 'qui + ngôi của moi: ai.')),
        mcq('w44d05-c2', 'grammar', 'cohesion', L('« … je préfère, c’est le gratin sans fromage. »', '« … je préfère, c’est le gratin sans fromage. » (Điều mình thích hơn là gratin không phô mai.)'), ['Ce qui', 'Ce que', 'Ce dont'], 1, L('Object of préférer → ce que.', 'Tân ngữ của préférer → ce que.')),
        mcq('w44d05-c3', 'vocabulary', 'culture', L('Where did the young Champollion study?', 'Cậu bé Champollion học ở đâu?'), ['In Grenoble', 'In Lyon', 'In Paris only'], 0, L('C’est à Grenoble que le jeune Champollion a fait ses études.', 'Chính ở Grenoble mà cậu bé Champollion đi học.'), { optionsVi: ['Ở Grenoble', 'Ở Lyon', 'Chỉ ở Paris'] }),
        mcq('w44d05-c4', 'grammar', 'cohesion', L('Review from day 4: « Bastien a appelé Marcel ; … viendra mardi. » (Marcel)', 'Ôn ngày 4: « Bastien a appelé Marcel ; … viendra mardi. » (Marcel)'), ['ce dernier', 'le premier', 'celui-là'], 0, L('The last one mentioned → ce dernier.', 'Người được nhắc sau cùng → ce dernier.')),
      ],
    },
  ],
};

day.provenance.created = '2026-12-02';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-12-02', by: 'Claude (AI acting as French teacher) + automated QA', notes: "Highlighting (C'est… qui / que, Ce qui… / Ce que…, c'est…) and reformulating (en d'autres termes, c'est-à-dire). Story: Bastien's rehearsal at Karim's café (Friday 27 August, before Karim's 19 h shift). Culture: Champollion (studied in Grenoble, deciphered the hieroglyphs in 1822 with the Rosetta Stone; « Je tiens l'affaire ! » reported). Review: **hiéroglyphe has three syllables, not four** — key corrected; a self-contradicting note on the h of hiéroglyphe rewritten; an example stated as fact what day 4 hedges (1788) → Champollion 1822; answers balanced." };

module.exports = day;
