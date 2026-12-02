// Week 50 · Day 5 — DELF B2 preparation, speaking and listening: following a discussion with several speakers — who proposes what, who agrees, who objects, who changes their mind — and taking part in it. Tools: proposer (Et si on… ? Je propose que + subjunctive), agreeing and objecting (week 41), changing one's mind (Finalement, tu m'as convaincu). Story: Friday 8 October, 18 h, at Karim's café: the friends choose a destination for a weekend during the Toussaint holidays. Culture: the cliffs of Étretat — painted by Monet in the 1880s, the setting of Maurice Leblanc's L'Aiguille creuse (1909, Arsène Lupin) — and, from earlier this week, Chambord and Carcassonne. DELF facts: docs/DELF_B2_FACTS.md. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-falaise', fr: 'falaise', pos: 'noun', gender: 'f', article: 'la', plural: 'falaises', ipa: 'fa.lɛz', en: 'cliff', vi: 'vách đá',
    ex: { fr: 'Les falaises d’Étretat sont blanches.', en: 'The cliffs of Étretat are white.', vi: 'Những vách đá ở Étretat có màu trắng.' }, note: null },
  { id: 'v-convaincu', fr: 'convaincu', pos: 'adjective', ipa: 'kɔ̃.vɛ̃.ky', en: 'convinced', vi: 'bị thuyết phục, tin chắc',
    ex: { fr: 'Finalement, tu m’as convaincu.', en: 'In the end, you’ve convinced me.', vi: 'Cuối cùng, cậu đã thuyết phục được mình.' }, note: L('Past participle of convaincre (week 35); feminine convaincue.', 'Phân từ quá khứ của convaincre (tuần 35); giống cái convaincue.') },
  { id: 'v-toussaint', fr: 'Toussaint', pos: 'noun', gender: 'f', article: 'la', plural: 'Toussaint', ipa: 'tu.sɛ̃', en: 'All Saints’ Day (1 November); les vacances de la Toussaint = the autumn school holidays', vi: 'lễ Các Thánh (1 tháng mười một); les vacances de la Toussaint = kỳ nghỉ học mùa thu',
    ex: { fr: 'Pendant les vacances de la Toussaint, on part deux jours.', en: 'During the autumn holidays, we’re going away for two days.', vi: 'Trong kỳ nghỉ mùa thu, chúng tôi đi chơi hai ngày.' }, note: L('The holiday dates depend on the school calendar of each year.', 'Ngày nghỉ tùy thuộc lịch học của từng năm.') },
  { id: 'v-trancher', fr: 'trancher', pos: 'verb', ipa: 'tʁɑ̃.ʃe', en: 'to decide, to settle (a debate)', vi: 'phân xử, quyết định dứt khoát',
    ex: { fr: 'Il faut trancher : Chambord ou Étretat ?', en: 'We have to decide: Chambord or Étretat?', vi: 'Phải quyết định thôi: Chambord hay Étretat?' }, note: L('Literally: to slice.', 'Nghĩa đen: cắt lát.') },
  { id: 'v-se-rallier', fr: 'se rallier à', pos: 'verb', ipa: 'sə ʁa.lje a', en: 'to come round to (an idea)', vi: 'đi theo, ủng hộ (một ý kiến)',
    ex: { fr: 'Je me rallie à ton idée.', en: 'I’m coming round to your idea.', vi: 'Mình theo ý của cậu.' }, note: null },
];

const day = {
  ...meta(50, 5, 'b2', L('Who thinks what? — choosing a weekend', 'Ai nghĩ gì? — chọn một chuyến đi cuối tuần')),
  prerequisites: ['fr-delf-b2-w50-d04'],
  outcomes: [
    { id: 'o-suivre-discussion', ...L('Follow a discussion between several speakers and say who proposes, agrees, objects or changes their mind.', 'Theo dõi một cuộc thảo luận nhiều người và nói ai đề xuất, đồng ý, phản đối hay đổi ý.') },
    { id: 'o-participer', ...L('Propose, object and come round to an idea in a group discussion.', 'Đề xuất, phản đối và đi theo một ý kiến trong thảo luận nhóm.') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w50d05-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 5, 60: 7 }, outcomes: ['o-suivre-discussion'],
      title: L('New words: a weekend to decide', 'Từ mới: một chuyến đi cần quyết định'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w50d05-v-match', 'vocabulary', 'travel', L('Match each word with its meaning.', 'Nối mỗi từ với nghĩa của nó.'),
          [['la falaise', L('cliff', 'vách đá')], ['convaincu', L('convinced', 'bị thuyết phục')], ['la Toussaint', L('All Saints’ Day', 'lễ Các Thánh')], ['trancher', L('to decide', 'quyết định dứt khoát')], ['se rallier à', L('to come round to', 'đi theo, ủng hộ')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
      ],
    },
    {
      id: 'w50d05-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 9, 60: 12 }, outcomes: ['o-suivre-discussion', 'o-participer'],
      title: L('Positions in a discussion', 'Lập trường trong một cuộc thảo luận'),
      grammarTopic: { id: 'g-positions', level: 'b2', title: L('Following and taking positions: proposing (Et si on… ? Je propose que + subjunctive), objecting (Le problème, c’est que…), conceding (Je te l’accorde), coming round (Je me rallie à…, Finalement, tu m’as convaincu)', 'Theo dõi và nêu lập trường: đề xuất (Et si on… ? Je propose que + subjonctif), phản đối (Le problème, c’est que…), nhượng bộ (Je te l’accorde), đi theo (Je me rallie à…, Finalement, tu m’as convaincu)') },
      steps: [
        info('w50d05-g-i1', L('Four moves to listen for', 'Bốn nước đi cần nghe ra'), [
          { t: 'table', head: [L('Move', 'Nước đi'), L('Phrases', 'Cách nói')], rows: [
            [L('propose', 'đề xuất'), 'Et si on allait à… ? · Je propose qu’on aille à… · Pourquoi pas… ?'],
            [L('object', 'phản đối'), 'Le problème, c’est que… · Oui, mais… · Je ne suis pas sûr que + subjonctif'],
            [L('concede', 'nhượng bộ'), 'Je te l’accorde. · C’est vrai que…'],
            [L('come round', 'đi theo'), 'Je me rallie à ton idée. · Finalement, tu m’as convaincu(e).']] },
          { t: 'p', text: L('In a listening exercise with several speakers, draw a small table: one column per person, and write their position each time they speak. The candidate manual advises paying attention to the positions and opinions of the speakers.', 'Trong bài nghe có nhiều người nói, hãy vẽ một bảng nhỏ: mỗi người một cột, và ghi lập trường của họ mỗi lần họ nói. Sổ tay thí sinh khuyên chú ý đến lập trường và ý kiến của người nói.') },
        ]),
        mcq('w50d05-g-e1', 'grammar', 'subjonctif', L('« Je propose qu’on … à Étretat. » (aller)', '« Je propose qu’on … à Étretat. » (aller)'), ['va', 'aille', 'ira'], 1, L('proposer que + subjunctive.', 'proposer que + subjonctif.')),
        mcq('w50d05-g-e2', 'grammar', 'debate', L('Which sentence shows that someone has changed their mind?', 'Câu nào cho thấy ai đó đã đổi ý?'), ['Et si on allait à Chambord ?', 'Le problème, c’est le prix.', 'Finalement, tu m’as convaincue.'], 2, L('finalement + convaincu(e).', 'finalement + convaincu(e).')),
        mcq('w50d05-g-e3', 'grammar', 'subjonctif', L('« Je ne suis pas sûr qu’il … beau en Normandie. » (faire)', '« Je ne suis pas sûr qu’il … beau en Normandie. » (faire)'), ['fait', 'fasse', 'faire'], 1, L('Doubt → subjunctive.', 'Nghi ngờ → subjonctif.')),
        text('w50d05-g-e4', 'grammar', 'debate', L('One word: « Je me ___ à ton idée. » (I come round to)', 'Một từ: « Je me ___ à ton idée. » (mình theo ý cậu)'), ['rallie'], L('se rallier à: je me rallie.', 'se rallier à: je me rallie.'), { frame: 'Je me ___ à ton idée.' }),
      ],
    },
    {
      id: 'w50d05-pron', type: 'pronunciation', skill: 'pronunciation', minutes: { 45: 6, 60: 8 }, outcomes: ['o-suivre-discussion'],
      title: L('Pronunciation: the intonation of a proposal', 'Phát âm: ngữ điệu của một lời đề xuất'),
      steps: [
        info('w50d05-p-i1', L('A rising question', 'Một câu hỏi lên giọng'), [
          { t: 'p', text: L('« Et si on allait à Étretat ? » is a proposal, said with a rising voice at the end. Used as a suggestion, « Pourquoi pas ? » often rises too. An objection often starts with a stressed « Oui, mais… » and falls at the end.', '« Et si on allait à Étretat ? » là một lời đề xuất, nói với giọng lên ở cuối. Khi dùng để gợi ý, « Pourquoi pas ? » cũng thường lên giọng. Một lời phản đối thường bắt đầu bằng « Oui, mais… » được nhấn mạnh và hạ giọng ở cuối.') },
        ]),
        mcq('w50d05-p-e1', 'pronunciation', 'intonation', L('« Et si on allait à Étretat ? » — the imparfait after « si » here…', '« Et si on allait à Étretat ? » — imparfait sau « si » ở đây…'), ['expresses a regret', 'tells a past habit', 'makes a suggestion'], 2, L('Et si + imparfait = a suggestion.', 'Et si + imparfait = một lời gợi ý.'), { optionsVi: ['thể hiện sự tiếc nuối', 'kể một thói quen trong quá khứ', 'đưa ra một gợi ý'] }),
        mcq('w50d05-p-e2', 'pronunciation', 'intonation', L('Used as a suggestion, at the end of « Pourquoi pas ? » the voice often…', 'Khi dùng để gợi ý, ở cuối « Pourquoi pas ? » giọng nói thường…'), ['falls', 'rises', 'stops on « pour »'], 1, L('As a suggestion, it often rises.', 'Khi là lời gợi ý, nó thường lên giọng.'), { optionsVi: ['hạ xuống', 'lên cao', 'dừng ở « pour »'] }),
        dictation('w50d05-p-dict1', 'Et si on allait voir les falaises d’Étretat ?', L('Et si + imparfait: a suggestion.', 'Et si + imparfait: một lời gợi ý.')),
      ],
    },
    {
      id: 'w50d05-listen', type: 'listening', skill: 'listening', minutes: { 45: 10, 60: 13 }, outcomes: ['o-suivre-discussion'],
      title: L('Listening: four friends, three destinations', 'Nghe: bốn người bạn, ba điểm đến'),
      steps: [
        { id: 'w50d05-l-d1', kind: 'dialogue', heading: L('« Il faut trancher ! »', '« Phải quyết định thôi! »'), context: L('Friday 8 October, 18 h, at Karim’s café. Bastien, Linh, Minh and Hugo (tu) plan a two-day trip during the Toussaint holidays. Make a table: one column per person.', 'Thứ sáu, ngày 8 tháng mười, 18 giờ, ở quán cà phê của Karim. Bastien, Linh, Minh và Hugo (xưng tu) lên kế hoạch cho chuyến đi hai ngày trong kỳ nghỉ Toussaint. Hãy kẻ một bảng: mỗi người một cột.'), lines: [
          { sp: 'Bastien', fr: 'Je propose qu’on aille à Chambord. L’escalier à double vis, pour un étudiant en architecture, c’est un rêve !', en: 'I propose we go to Chambord. The double spiral staircase is a dream for an architecture student!', vi: 'Mình đề xuất chúng ta đi Chambord. Cầu thang xoắn ốc đôi là một giấc mơ đối với sinh viên kiến trúc!' },
          { sp: 'Hugo', fr: 'Oui, mais le problème, c’est que c’est encore un château, et moi, j’ai envie de voir la mer. Et si on allait plutôt à Étretat ? Les falaises, la mer… Monet les a peintes plusieurs fois dans les années 1880.', en: 'Yes, but the problem is it’s yet another château, and I feel like seeing the sea. What if we went to Étretat instead? The cliffs, the sea… Monet painted them several times in the 1880s.', vi: 'Ừ, nhưng vấn đề là lại một lâu đài nữa, mà mình thì muốn ngắm biển. Hay là chúng ta đi Étretat? Vách đá, biển… Monet đã vẽ chúng nhiều lần vào những năm 1880.' },
          { sp: 'Minh', fr: 'Étretat, c’est aussi l’Aiguille creuse, le roman d’Arsène Lupin ! Maurice Leblanc l’a publié en 1909. J’adore ce personnage.', en: 'Étretat is also The Hollow Needle, the Arsène Lupin novel! Maurice Leblanc published it in 1909. I love that character.', vi: 'Étretat còn là « Kim rỗng », cuốn tiểu thuyết về Arsène Lupin! Maurice Leblanc xuất bản nó năm 1909. Mình rất thích nhân vật này.' },
          { sp: 'Linh', fr: 'Moi, je pensais à Carcassonne, après le podcast de mardi. Mais je ne suis pas sûre qu’on puisse trouver un hôtel pas cher dans la Cité pendant les vacances.', en: 'I was thinking of Carcassonne, after Tuesday’s podcast. But I’m not sure we can find a cheap hotel in the Cité during the holidays.', vi: 'Mình thì nghĩ đến Carcassonne, sau podcast hôm thứ ba. Nhưng mình không chắc là tụi mình tìm được khách sạn rẻ trong khu thành cổ vào kỳ nghỉ.' },
          { sp: 'Bastien', fr: 'Je vous l’accorde, Chambord, c’est encore un château… Bon, Étretat, avec Monet et Lupin, finalement, vous m’avez convaincu.', en: 'I grant you, Chambord is yet another château… Well, Étretat, with Monet and Lupin — in the end, you’ve convinced me.', vi: 'Mình công nhận, Chambord lại là một lâu đài… Thôi được, Étretat, với Monet và Lupin, cuối cùng các cậu đã thuyết phục được mình.' },
          { sp: 'Linh', fr: 'Alors je me rallie à l’idée. Carcassonne, ce sera pour le printemps !', en: 'Then I’ll come round to the idea. Carcassonne will be for the spring!', vi: 'Vậy mình theo ý mọi người. Carcassonne sẽ để dành cho mùa xuân!' },
          { sp: 'Karim', fr: 'Et moi, je travaille pendant les vacances. Rapportez-moi au moins une photo des falaises !', en: 'And I’m working during the holidays. At least bring me back a photo of the cliffs!', vi: 'Còn mình phải làm việc trong kỳ nghỉ. Ít nhất hãy mang về cho mình một tấm ảnh vách đá nhé!' }],
          glossary: [['peindre', L('to paint (past participle peint)', 'vẽ tranh (phân từ quá khứ peint)')], ['L’Aiguille creuse', L('« The Hollow Needle », a novel by Maurice Leblanc (1909) set at Étretat', '« Kim rỗng », tiểu thuyết của Maurice Leblanc (1909) lấy bối cảnh ở Étretat')], ['Arsène Lupin', L('a famous gentleman burglar of French fiction', 'tên trộm lịch lãm nổi tiếng trong văn học Pháp')]] },
        mcq('w50d05-l-q1', 'listening', 'debate', L('1. Who first proposes Chambord?', '1. Ai đề xuất Chambord đầu tiên?'), ['Minh', 'Hugo', 'Bastien'], 2, L('« Je propose qu’on aille à Chambord. »', '« Je propose qu’on aille à Chambord. »')),
        mcq('w50d05-l-q2', 'listening', 'debate', L('2. What is Hugo’s objection to Chambord?', '2. Hugo phản đối Chambord vì lý do gì?'), ['It is closed', 'It is yet another château, and he wants to see the sea', 'It is too expensive'], 1, L('« le problème, c’est que c’est encore un château ».', '« le problème, c’est que c’est encore un château » (vấn đề là lại một lâu đài nữa).'), { optionsVi: ['Nó đóng cửa', 'Lại là một lâu đài nữa, và cậu ấy muốn ngắm biển', 'Nó quá đắt'] }),
        mcq('w50d05-l-q3', 'listening', 'culture', L('3. Who painted the cliffs of Étretat in the 1880s?', '3. Ai đã vẽ những vách đá Étretat vào những năm 1880?'), ['Maurice Leblanc', 'Viollet-le-Duc', 'Claude Monet'], 2, L('Monet, several times.', 'Monet, nhiều lần.')),
        mcq('w50d05-l-q4', 'listening', 'culture', L('4. What links Étretat to Arsène Lupin?', '4. Điều gì nối Étretat với Arsène Lupin?'), ['L’Aiguille creuse, a novel by Maurice Leblanc (1909)', 'A museum of thieves', 'A Monet painting'], 0, L('Minh: « Maurice Leblanc l’a publié en 1909. »', 'Minh: « Maurice Leblanc l’a publié en 1909. »'), { optionsVi: ['« L’Aiguille creuse », tiểu thuyết của Maurice Leblanc (1909)', 'Một bảo tàng về kẻ trộm', 'Một bức tranh của Monet'] }),
        mcq('w50d05-l-q5', 'listening', 'debate', L('5. Who changes their mind?', '5. Ai đổi ý?'), ['Bastien, then Linh', 'Hugo', 'Karim'], 0, L('Bastien: « finalement, vous m’avez convaincu »; Linh: « je me rallie à l’idée ».', 'Bastien: « finalement, vous m’avez convaincu »; Linh: « je me rallie à l’idée ».'), { optionsVi: ['Bastien, rồi đến Linh', 'Hugo', 'Karim'] }),
        mcq('w50d05-l-q6', 'listening', 'subjonctif', L('6. « je ne suis pas sûre qu’on puisse trouver un hôtel pas cher » — Linh expresses…', '6. « je ne suis pas sûre qu’on puisse trouver un hôtel pas cher » — Linh thể hiện…'), ['a doubt (subjunctive puisse)', 'a certainty', 'an order'], 0, L('ne pas être sûr que + subjunctive.', 'ne pas être sûr que + subjonctif.'), { optionsVi: ['một sự nghi ngờ (subjonctif puisse)', 'một sự chắc chắn', 'một mệnh lệnh'] }),
        dictation('w50d05-l-dict1', 'Finalement, vous m’avez convaincu.', L('convaincu(e) agrees with the speaker (me).', 'convaincu(e) hợp giống với người nói (me).'), ['Finalement, vous m’avez convaincue.']),
      ],
    },
    {
      id: 'w50d05-speak', type: 'speaking', skill: 'speaking', minutes: { 45: 10, 60: 13 }, outcomes: ['o-participer'],
      title: L('Speaking: your weekend debate', 'Nói: cuộc tranh luận chọn chuyến đi của bạn'),
      steps: [
        { id: 'w50d05-s1', kind: 'speak', skill: 'speaking',
          prompt: L('Propose a destination in France for a weekend, with two reasons and the subjunctive after « je propose que ».', 'Đề xuất một điểm đến ở Pháp cho cuối tuần, với hai lý do và subjonctif sau « je propose que ».'),
          question: 'On va où ?', reference: 'Je propose qu’on aille au pont du Gard. D’abord, c’est un chef-d’œuvre romain ; ensuite, on peut se baigner dans la rivière en été.' },
        { id: 'w50d05-s2', kind: 'speak', skill: 'speaking',
          prompt: L('A friend objects: « C’est trop loin. » Concede, then defend your idea — or come round to another one.', 'Một người bạn phản đối: « Xa quá. » Hãy nhượng bộ, rồi bảo vệ ý của bạn — hoặc đi theo ý khác.'),
          question: 'C’est trop loin !', reference: 'Je te l’accorde, c’est loin. Mais le train est rapide, et on peut partir tôt. Sinon, je me rallie à ton idée : Étretat, ce sera très bien aussi.' },
        { id: 'w50d05-s3', kind: 'speak', skill: 'speaking', optional45: true,
          prompt: L('Sum up the discussion in two sentences: who proposed what, and what you decided.', 'Tóm tắt cuộc thảo luận trong hai câu: ai đề xuất gì, và các bạn đã quyết định gì.'),
          question: 'Alors, c’est décidé ?', reference: 'Bastien voulait Chambord et Hugo proposait Étretat. Finalement, tout le monde s’est rallié à Étretat.' },
      ],
    },
    {
      id: 'w50d05-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 5, 60: 7 }, outcomes: ['o-suivre-discussion'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        mcq('w50d05-c1', 'grammar', 'subjonctif', L('« Je propose que nous … tôt. » (partir)', '« Je propose que nous … tôt. » (partir)'), ['partions', 'partons', 'partirons'], 0, L('Subjunctive nous: partions (same form as the imparfait).', 'Subjonctif nous: partions (cùng dạng với imparfait).')),
        mcq('w50d05-c2', 'grammar', 'exams', L('In a listening with several speakers, a good strategy is…', 'Trong bài nghe có nhiều người nói, một chiến lược tốt là…'), ['a table with one column per person and their position', 'writing every word', 'listening only to the last speaker'], 0, L('Track positions (candidate manual: positions and opinions).', 'Theo dõi lập trường (sổ tay: lập trường và ý kiến).'), { optionsVi: ['một bảng với mỗi người một cột và lập trường của họ', 'ghi lại mọi từ', 'chỉ nghe người nói cuối cùng'] }),
        mcq('w50d05-c3', 'vocabulary', 'culture', L('Maurice Leblanc’s hero who appears in L’Aiguille creuse is…', 'Nhân vật chính của Maurice Leblanc xuất hiện trong L’Aiguille creuse là…'), ['Arsène Lupin', 'Guignol', 'Gnafron'], 0, L('The gentleman burglar.', 'Tên trộm lịch lãm.')),
        mcq('w50d05-c4', 'grammar', 'exams', L('Review (Thursday): in notes, « = » means…', 'Ôn (thứ Năm): trong ghi chép, « = » nghĩa là…'), ['is, means', 'leads to', 'is different from'], 0, L('=', '='), { optionsVi: ['là, có nghĩa', 'dẫn đến', 'khác với'] }),
      ],
    },
  ],
};

day.provenance.created = '2026-12-02';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-12-02', by: 'Claude (AI acting as French teacher) + automated QA', notes: "Day 5: following and joining a discussion — proposing (Et si on… ? Je propose que + subjunctive), objecting, conceding, coming round (se rallier à). Story: Friday 8 October at Karim's café, the friends choose Étretat for a Toussaint weekend. Culture: Étretat's cliffs (Monet in the 1880s; Maurice Leblanc's L'Aiguille creuse, 1909). Review: **the trip made no geographic sense from Lyon** (Chambord rejected as « far » in favour of Étretat, which is farther) — the objections are now « yet another château / I want to see the sea » and « a cheap hotel in the Cité »; a dictation now accepts « convaincue »; « fera » removed as a second defensible answer after « ne pas être sûr que »; the rising « Pourquoi pas ? » limited to its use as a suggestion; vocabulary IDs renamed." };

module.exports = day;
