// Week 13 · Day 6 — Week 13 review and check (passé composé with avoir). AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const day = {
  ...meta(13, 6, 'a2', L('Week 13 review: what happened?', 'Ôn tập tuần 13: chuyện gì đã xảy ra?')),
  prerequisites: ['fr-a2-w13-d05'],
  outcomes: [
    { id: 'o-w13-pc', ...L('Use the passé composé with avoir: regular and irregular participles, negatives, adverbs.', 'Dùng passé composé với avoir: phân từ có quy tắc và bất quy tắc, phủ định, trạng từ.') },
    { id: 'o-w13-listen-read', ...L('Understand short spoken and written stories in the past.', 'Hiểu các câu chuyện ngắn ở quá khứ, dạng nói và viết.') },
    { id: 'o-w13-produce', ...L('Tell what you did, in order, in writing and speaking.', 'Kể lại những gì bạn đã làm, theo thứ tự, khi viết và nói.') },
  ],
  vocabulary: [],
  activities: [
    {
      id: 'w13d06-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 10, 60: 13 }, outcomes: ['o-w13-pc'],
      title: L('Review: the passé composé with avoir', 'Ôn tập: passé composé với avoir'),
      grammarTopic: { id: 'g-w13-review', level: 'a2', title: L('Week 13 grammar review', 'Ôn tập ngữ pháp tuần 13') },
      steps: [
        info('w13d06-g-sum', L('Week 13 at a glance', 'Tuần 13 tóm tắt'), [
          { t: 'list', items: [
            L('Form: avoir in the present + past participle: j’ai mangé, nous avons fini, ils ont attendu.', 'Cấu tạo: avoir ở hiện tại + phân từ quá khứ: j’ai mangé, nous avons fini, ils ont attendu.'),
            L('Patterns: -er → -é, -ir → -i, -re → -u. Irregular: fait, pris, eu, été, vu, lu, écrit, bu, pu, voulu, dit, plu.', 'Các mẫu: -er → -é, -ir → -i, -re → -u. Bất quy tắc: fait, pris, eu, été, vu, lu, écrit, bu, pu, voulu, dit, plu.'),
            L('Negative: ne… pas / ne… jamais / ne… pas encore around avoir: je n’ai pas fini; de after the negative: je n’ai pas fait de sport.', 'Phủ định: ne… pas / ne… jamais / ne… pas encore bao quanh avoir: je n’ai pas fini; de sau phủ định: je n’ai pas fait de sport.'),
            L('Short adverbs between avoir and the participle: j’ai bien dormi, tu as déjà mangé ?', 'Trạng từ ngắn giữa avoir và phân từ: j’ai bien dormi, tu as déjà mangé ?'),
            L('Time: hier, avant-hier, samedi dernier, la semaine dernière, il y a deux jours, pendant trois heures. Order: d’abord, ensuite, puis, enfin.', 'Thời gian: hier, avant-hier, samedi dernier, la semaine dernière, il y a deux jours, pendant trois heures. Thứ tự: d’abord, ensuite, puis, enfin.'),
            L('Next week: verbs that use être (aller, venir, arriver, rentrer…).', 'Tuần sau: các động từ dùng être (aller, venir, arriver, rentrer…).')] },
        ]),
        text('w13d06-g-e1', 'grammar', 'passe-compose', L('Put in the past: Nous regardons la télévision. → Nous ___ la télévision.', 'Chuyển sang quá khứ: Nous regardons la télévision. → Nous ___ la télévision.'), ['avons regardé'], L('nous avons regardé.', 'nous avons regardé.'), { frame: 'Nous ___ la télévision.' }),
        mcq('w13d06-g-e2', 'grammar', 'participles', L('Elle a … le métro.', 'Elle a … le métro.'), ['pris', 'prit', 'prendre'], 0, L('prendre → pris.', 'prendre → pris.')),
        mcq('w13d06-g-e3', 'grammar', 'participles', L('Ils ont … une heure devant le cinéma.', 'Ils ont … une heure devant le cinéma.'), ['attendre', 'attend', 'attendu'], 2, L('-re → -u: attendu.', '-re → -u: attendu.')),
        text('w13d06-g-e4', 'grammar', 'negation', L('Make it negative: J’ai fini mon livre. → Je ___ mon livre.', 'Chuyển sang phủ định: J’ai fini mon livre. → Je ___ mon livre.'), ['n’ai pas fini'], L('ne… pas around ai.', 'ne… pas bao quanh ai.'), { frame: 'Je ___ mon livre.' }),
        mcq('w13d06-g-e5', 'grammar', 'word-order', L('Where does beaucoup go? “Nous avons … travaillé … cette semaine.”', 'beaucoup đứng ở đâu? “Nous avons … travaillé … cette semaine.”'), ['Nous avons beaucoup travaillé cette semaine.', 'Nous avons travaillé beaucoup cette semaine.', 'Nous beaucoup avons travaillé cette semaine.'], 0, L('Between avoir and the participle.', 'Giữa avoir và phân từ.')),
        order('w13d06-g-e6', 'grammar', 'experiences', L('Put the words in order: “I have never seen this film.”', 'Sắp xếp các từ: “Tôi chưa bao giờ xem bộ phim này.”'),
          ['Je', 'n’ai', 'jamais', 'vu', 'ce', 'film'], L('Je n’ai jamais vu ce film.', 'Je n’ai jamais vu ce film.'), ['film', 'vu', 'Je', 'ce', 'jamais', 'n’ai']),
      ],
    },
    {
      id: 'w13d06-listen', type: 'listening', skill: 'listening', minutes: { 45: 9, 60: 12 }, outcomes: ['o-w13-listen-read'],
      title: L('Listening check', 'Kiểm tra nghe'),
      steps: [
        { id: 'w13d06-l-d1', kind: 'dialogue', heading: L('Le nouveau travail de Hugo', 'Le nouveau travail de Hugo'), context: L('Friday evening. Léa phones Hugo.', 'Tối thứ sáu. Léa gọi điện cho Hugo.'), lines: [
          { sp: 'Léa', fr: 'Salut Hugo ! Alors, cette semaine ?', en: 'Hi Hugo! So, how was this week?', vi: 'Chào Hugo! Tuần này thế nào?' },
          { sp: 'Hugo', fr: 'Super ! J’ai trouvé un petit travail dans un cinéma, le soir. J’ai vendu des billets, et j’ai vu trois films gratuitement !', en: 'Great! I found a little evening job in a cinema. I sold tickets, and I saw three films for free!', vi: 'Tuyệt lắm! Tớ tìm được một công việc nhỏ buổi tối ở rạp chiếu phim. Tớ bán vé, và tớ đã xem miễn phí ba bộ phim!' },
          { sp: 'Léa', fr: 'Génial ! Moi, j’ai beaucoup travaillé. Mais hier soir, j’ai fini mon roman et j’ai écrit à mes parents.', en: 'Brilliant! I worked a lot. But yesterday evening I finished my novel and wrote to my parents.', vi: 'Tuyệt! Tớ thì làm việc nhiều. Nhưng tối qua, tớ đã đọc xong cuốn tiểu thuyết và viết thư cho bố mẹ.' },
          { sp: 'Hugo', fr: 'Et Max ? Il a vu la neige à Annecy ?', en: 'And Max? Did he see the snow in Annecy?', vi: 'Còn Max? Nó có được thấy tuyết ở Annecy không?' },
          { sp: 'Léa', fr: 'Oui ! Il a adoré. Mais il a perdu son jouet dans la neige !', en: 'Yes! He loved it. But he lost his toy in the snow!', vi: 'Có! Nó thích lắm. Nhưng nó làm mất đồ chơi trong tuyết rồi!' }],
          glossary: [['un petit travail', L('a small job, a part-time job', 'một công việc nhỏ, việc làm thêm')], ['vendre (j’ai vendu)', L('to sell (I sold)', 'bán (tôi đã bán)')], ['gratuitement', L('for free', 'miễn phí')], ['un jouet', L('a toy', 'đồ chơi')]] },
        mcq('w13d06-l-q1', 'listening', 'passe-compose', L('What did Hugo find?', 'Hugo đã tìm được gì?'), ['A flat', 'An evening job in a cinema', 'A free ticket'], 1, L('J’ai trouvé un petit travail dans un cinéma, le soir.', 'J’ai trouvé un petit travail dans un cinéma, le soir.'), { optionsVi: ['Một căn hộ', 'Một việc làm buổi tối ở rạp chiếu phim', 'Một vé miễn phí'] }),
        mcq('w13d06-l-q2', 'listening', 'numbers', L('How many films has Hugo seen for free?', 'Hugo đã xem miễn phí bao nhiêu bộ phim?'), ['Two', 'Three', 'Four'], 1, L('j’ai vu trois films gratuitement.', 'j’ai vu trois films gratuitement.'), { optionsVi: ['Hai', 'Ba', 'Bốn'] }),
        mcq('w13d06-l-q3', 'listening', 'participles', L('What did Léa do yesterday evening?', 'Tối qua Léa đã làm gì?'), ['She finished her novel and wrote to her parents', 'She went to the cinema', 'She phoned her brothers'], 0, L('j’ai fini mon roman et j’ai écrit à mes parents.', 'j’ai fini mon roman et j’ai écrit à mes parents.'), { optionsVi: ['Cô ấy đọc xong tiểu thuyết và viết thư cho bố mẹ', 'Cô ấy đi xem phim', 'Cô ấy gọi điện cho các anh em trai'] }),
        mcq('w13d06-l-q4', 'listening', 'participles', L('What happened to Max in Annecy?', 'Chuyện gì đã xảy ra với Max ở Annecy?'), ['He lost his toy in the snow', 'He was ill', 'He didn’t see the snow'], 0, L('il a perdu son jouet dans la neige.', 'il a perdu son jouet dans la neige.'), { optionsVi: ['Nó làm mất đồ chơi trong tuyết', 'Nó bị ốm', 'Nó không thấy tuyết'] }),
        dictation('w13d06-l-dict1', 'Hier soir, j’ai fini mon roman.', L('j’ai + fini (-ir → -i); roman without e.', 'j’ai + fini (-ir → -i); roman không có e.')),
      ],
    },
    {
      id: 'w13d06-read', type: 'reading', skill: 'reading', minutes: { 45: 8, 60: 10 }, outcomes: ['o-w13-listen-read'],
      title: L('Reading check', 'Kiểm tra đọc'),
      steps: [
        { id: 'w13d06-r-text', kind: 'reading', heading: L('Le journal de Mei', 'Le journal de Mei'), words: 76, origin: 'original',
          paras: [
            'Samedi 16 janvier',
            'Ce matin, j’ai participé à l’atelier « Écrire en français » à la médiathèque. Il y a eu douze participants : dix femmes et deux hommes ! D’abord, nous avons lu un petit poème. Ensuite, j’ai écrit un texte sur mon chat. La bibliothécaire a lu mon texte et elle a dit : « Bravo ! »',
            'L’après-midi, j’ai emprunté deux livres faciles. Je n’ai pas encore commencé : ce soir, Kenji a fait des sushis !'],
          annotations: {} },
        mcq('w13d06-r-q1', 'reading', 'participles', L('Where did Mei go on Saturday morning?', 'Sáng thứ bảy Mei đã ở đâu?'), ['A writing workshop at the library', 'A French class at university', 'A concert'], 0, L('j’ai participé à l’atelier « Écrire en français » à la médiathèque.', 'j’ai participé à l’atelier « Écrire en français » à la médiathèque.'), { optionsVi: ['Một buổi thực hành viết ở thư viện', 'Một lớp tiếng Pháp ở trường đại học', 'Một buổi hòa nhạc'] }),
        mcq('w13d06-r-q2', 'reading', 'numbers', L('How many people were at the workshop?', 'Có bao nhiêu người ở buổi thực hành?'), ['Ten', 'Two', 'Twelve'], 2, L('Il y a eu douze participants (il y a → il y a eu).', 'Il y a eu douze participants (il y a → il y a eu).'), { optionsVi: ['Mười', 'Hai', 'Mười hai'] }),
        mcq('w13d06-r-q3', 'reading', 'participles', L('What did Mei write about?', 'Mei đã viết về điều gì?'), ['Her family', 'Her cat', 'The library'], 1, L('j’ai écrit un texte sur mon chat.', 'j’ai écrit un texte sur mon chat.'), { optionsVi: ['Gia đình cô ấy', 'Con mèo của cô ấy', 'Thư viện'] }),
        mcq('w13d06-r-q4', 'reading', 'experiences', L('Has Mei started her library books?', 'Mei đã bắt đầu đọc sách mượn ở thư viện chưa?'), ['Yes, both', 'Yes, one', 'Not yet'], 2, L('Je n’ai pas encore commencé.', 'Je n’ai pas encore commencé.'), { optionsVi: ['Rồi, cả hai cuốn', 'Rồi, một cuốn', 'Chưa'] }),
      ],
    },
    {
      id: 'w13d06-produce', type: 'production', skill: 'writing', minutes: { 45: 10, 60: 14 }, outcomes: ['o-w13-produce'],
      title: L('Writing and speaking check', 'Kiểm tra viết và nói'),
      steps: [
        { id: 'w13d06-w1', kind: 'write', skill: 'writing',
          prompt: L('Write a diary entry like Mei’s about one day this week (50–70 words): what you did in order, one thing you didn’t do, and how it was.', 'Viết một trang nhật ký giống của Mei về một ngày trong tuần này (50–70 từ): những gì bạn đã làm theo thứ tự, một việc bạn đã không làm, và ngày hôm đó thế nào.'),
          model: 'Jeudi 14 janvier. Ce matin, j’ai travaillé au bureau avec Mme Petit. D’abord, nous avons fini un projet. Ensuite, à midi, j’ai déjeuné avec Thomas. L’après-midi, j’ai eu un cours d’informatique. Le soir, j’ai retrouvé Bastien au café et nous avons parlé vietnamien et français. Je n’ai pas cuisiné : j’ai pris une soupe au café. C’était une bonne journée !',
          hints: [{ re: "(?<![a-zà-ÿœ])(d['’]abord|ensuite|puis|enfin|après)(?![a-zà-ÿœ])", label: L('Sequencing words.', 'Đã có từ nối thứ tự.'), miss: L('Order your day: d’abord, ensuite…', 'Sắp xếp ngày của bạn: d’abord, ensuite…') },
            { re: "(?<![a-zà-ÿœ])n['’](ai|as|a|avons|avez|ont) (pas|jamais)(?![a-zà-ÿœ])", label: L('A negative.', 'Đã có câu phủ định.'), miss: L('Say something you didn’t do: je n’ai pas…', 'Nói một việc bạn đã không làm: je n’ai pas…') },
            { re: '(?<![a-zà-ÿœ])(fait|pris|eu|été|vu|lu|écrit|bu|pu|voulu|dit)(?![a-zà-ÿœ])', label: L('An irregular participle.', 'Đã có phân từ bất quy tắc.'), miss: L('Use an irregular participle: j’ai pris, j’ai eu…', 'Dùng một phân từ bất quy tắc: j’ai pris, j’ai eu…') }],
          checklist: [L('Every verb in the passé composé has avoir + a participle.', 'Mỗi động từ ở passé composé có avoir + phân từ.'), L('Only avoir verbs (aller, venir, rentrer: next week).', 'Chỉ dùng động từ với avoir (aller, venir, rentrer: tuần sau).'), L('50 to 70 words.', 'Từ 50 đến 70 từ.')] },
        { id: 'w13d06-s1', kind: 'speak', skill: 'speaking',
          prompt: L('Tell a friend about your last weekend: three things you did and one you didn’t do.', 'Kể với bạn về cuối tuần trước: ba việc bạn đã làm và một việc bạn không làm.'),
          question: 'Alors, ton week-end ? Qu’est-ce que tu as fait ?', reference: 'Samedi, j’ai fait le marché, et l’après-midi, j’ai vu un film avec Léa. Dimanche, j’ai bien dormi et j’ai lu. Je n’ai pas travaillé !' },
        { id: 'w13d06-s2', kind: 'speak', skill: 'speaking', optional45: true,
          prompt: L('Answer a “Have you ever…?” question and react to your friend’s answer.', 'Trả lời một câu hỏi “Bạn đã bao giờ…?” và phản hồi câu trả lời của bạn mình.'),
          question: 'Tu as déjà vu la tour Eiffel ? Moi, oui, l’année dernière !', reference: 'Non, pas encore ! Quelle chance ! C’était comment ?' },
      ],
    },
    {
      id: 'w13d06-check', type: 'consolidation', skill: 'review', minutes: { 45: 8, 60: 11 }, outcomes: ['o-w13-pc'],
      title: L('Weekly check', 'Kiểm tra cuối tuần'),
      steps: [
        info('w13d06-c-intro', L('Your Week 13 check', 'Bài kiểm tra tuần 13'), [
          { t: 'p', text: L('Ten questions on this week. Aim for at least eight correct. This is a self-check for practice, not a scored test; if you miss several questions on one day, go back to that lesson.', 'Mười câu hỏi về tuần này. Hãy cố gắng đúng ít nhất tám câu. Đây là bài tự kiểm tra để luyện tập, không phải bài thi có chấm điểm; nếu bạn sai nhiều câu của cùng một ngày, hãy học lại bài đó.') },
        ]),
        mcq('w13d06-c1', 'grammar', 'passe-compose', L('Tu … parlé avec Mme Dubois ?', 'Tu … parlé avec Mme Dubois ?'), ['a', 'as', 'es'], 1, L('tu as.', 'tu as.')),
        text('w13d06-c2', 'grammar', 'participles', L('Complete with faire: Qu’est-ce que tu as ___ hier ?', 'Hoàn thành với faire: Qu’est-ce que tu as ___ hier ?'), ['fait'], L('faire → fait.', 'faire → fait.'), { frame: 'Qu’est-ce que tu as ___ hier ?' }),
        mcq('w13d06-c3', 'listening', 'passe-compose', L('Listen. Present or past?', 'Nghe. Hiện tại hay quá khứ?'), ['present', 'past (passé composé)'], 1, L('il a + gagné.', 'il a + gagné.'), { audio: 'Il a gagné le match.', optionsVi: ['hiện tại', 'quá khứ (passé composé)'] }),
        mcq('w13d06-c4', 'vocabulary', 'past-time', L('“Il y a trois jours” means…', '“Il y a trois jours” nghĩa là…'), ['three days ago', 'there are three days', 'for three days'], 0, L('il y a + time = ago.', 'il y a + thời gian = cách đây.'), { optionsVi: ['cách đây ba ngày', 'có ba ngày', 'trong ba ngày'] }),
        text('w13d06-c5', 'grammar', 'participles', L('Complete with lire: J’ai ___ ton e-mail.', 'Hoàn thành với lire: J’ai ___ ton e-mail.'), ['lu'], L('lire → lu.', 'lire → lu.'), { frame: 'J’ai ___ ton e-mail.' }),
        mcq('w13d06-c6', 'grammar', 'participles', L('Nous avons … le menu à 16,50 €. (choisir)', 'Nous avons … le menu à 16,50 €. (choisir)'), ['choisir', 'choisi', 'choisis'], 1, L('-ir → -i: choisi.', '-ir → -i: choisi.')),
        text('w13d06-c7', 'grammar', 'word-order', L('Translate: “I slept well.”', 'Dịch: “Tôi đã ngủ ngon.”'), ['J’ai bien dormi.'], L('bien between ai and dormi.', 'bien đứng giữa ai và dormi.')),
        mcq('w13d06-c8', 'grammar', 'sequencing', L('D’abord, j’ai fait le marché. …, j’ai cuisiné. Enfin, nous avons mangé.', 'D’abord, j’ai fait le marché. …, j’ai cuisiné. Enfin, nous avons mangé.'), ['D’abord', 'Enfin', 'Ensuite'], 2, L('d’abord → ensuite → enfin.', 'd’abord → ensuite → enfin.')),
        mcq('w13d06-c9', 'grammar', 'experiences', L('Tu as déjà mangé une raclette ? — Non, je n’ai jamais mangé … raclette.', 'Tu as déjà mangé une raclette ? — Non, je n’ai jamais mangé … raclette.'), ['de', 'une', 'la'], 0, L('After jamais: de.', 'Sau jamais: de.')),
        text('w13d06-c10', 'grammar', 'participles', L('Complete with dire: Qu’est-ce qu’il a ___ ?', 'Hoàn thành với dire: Qu’est-ce qu’il a ___ ?'), ['dit'], L('dire → dit.', 'dire → dit.'), { frame: 'Qu’est-ce qu’il a ___ ?' }),
      ],
    },
  ],
};

day.provenance.created = '2026-11-30';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-11-30', by: 'Claude (AI acting as French teacher) + automated QA', notes: "A distractor was not a real word (attendé); replaced. “Nous avons été douze” is unnatural (French says nous étions douze, a tense not yet taught); changed to “Il y a eu douze participants”. A speaking reference said “jamais, pas encore” together; fixed. Checked: Mei’s workshop matches the W12 library programme (Saturday 16 January), Linh’s Thursday routine and Max in Annecy." };

require('./_culture')(day);
module.exports = day;
