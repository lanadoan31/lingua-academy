// Week 32 · Day 6 — Four-week checkpoint (weeks 29–32): y/en, reported speech, subjonctif, media — and the contest results. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const day = {
  ...meta(32, 6, 'b1', L('Checkpoint: the day of the three names', 'Kiểm tra định kỳ: ngày của ba cái tên')),
  prerequisites: ['fr-b1-w32-d05'],
  outcomes: [
    { id: 'o-cp8-grammar', ...L('Use together everything from weeks 29–32: y and en, reported speech, the subjonctif and the news toolkit.', 'Dùng kết hợp mọi thứ của tuần 29–32: y và en, lời nói gián tiếp, subjonctif và bộ công cụ tin tức.') },
    { id: 'o-cp8-skills', ...L('Report real news in French: tell it, quote it, summarise it — and live it.', 'Đưa tin thật bằng tiếng Pháp: kể, trích, tóm tắt — và sống cùng nó.') },
  ],
  vocabulary: [],
  activities: [
    {
      id: 'w32d06-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 10, 60: 13 }, outcomes: ['o-cp8-grammar'],
      title: L('Review: four weeks on one table', 'Ôn tập: bốn tuần trên một chiếc bàn'),
      grammarTopic: { id: 'g-w32-checkpoint', level: 'b1', title: L('Weeks 29–32 grammar review', 'Ôn tập ngữ pháp tuần 29–32') },
      steps: [
        info('w32d06-g-sum', L('The toolbox, side by side', 'Hộp đồ nghề, xếp cạnh nhau'), [
          { t: 'objective', text: L('Four more weeks of B1: review the tools together, then check yourself with twelve questions — three per week.', 'Thêm bốn tuần B1: ôn các công cụ cùng nhau, rồi tự kiểm tra với mười hai câu hỏi — ba câu mỗi tuần.') },
          { t: 'table', head: [L('Week', 'Tuần'), L('Tool', 'Công cụ'), L('Example', 'Ví dụ')], rows: [
            [L('29 — y and en', '29 — y và en'), 'y = là-bas · en = de cela', 'Tu vas au café ? — J’y vais. Des idées ? — J’en ai deux.'],
            [L('30 — reported speech', '30 — lời nói gián tiếp'), 'dire que · demander si · demander de', 'Léa dit qu’elle arrive. Karim demande si tout le monde est là.'],
            [L('31 — the subjonctif', '31 — subjonctif'), 'il faut que · je veux que · content(e) que', 'Il faut que tu sois au café à dix heures et demie.'],
            [L('32 — the news toolkit', '32 — bộ công cụ tin tức'), 'd’après · déclarer · citer · en bref', 'D’après la médiathèque, les résultats arrivent à onze heures.']] },
          { t: 'tip', text: L('Watch them work together today: a real piece of news arrives, someone reports it, everyone has feelings about it — and y and en keep the sentences light.', 'Hãy xem chúng làm việc cùng nhau hôm nay: một tin thật ập đến, có người thuật lại, ai cũng đầy cảm xúc — còn y và en giữ cho câu nhẹ nhõm.') },
        ]),
        mcq('w32d06-g-e1', 'grammar', 'quantities', L('« Tu penses au concours ? — Oui, j’… pense jour et nuit ! »', '« Tu penses au concours ? — Oui, j’… pense jour et nuit ! »'), ['en', 'y', 'le'], 1, L('penser à quelque chose → y.', 'penser à điều gì → y.')),
        text('w32d06-g-e2', 'grammar', 'reported-speech', L('Report it — Mei : « Je suis prête. » → Mei dit qu’elle ___ prête.', 'Thuật lại — Mei: « Je suis prête. » → Mei dit qu’elle ___ prête.'), ['est'], L('Je suis → elle est: the person changes, the tense stays.', 'Je suis → elle est: ngôi thay đổi, thì giữ nguyên.'), { frame: 'Mei dit qu’elle ___ prête.' }),
        mcq('w32d06-g-e3', 'grammar', 'subjonctif', L('« Je veux que vous … tous là à onze heures. » (être)', '« Je veux que vous … tous là à onze heures. » (être)'), ['soyez', 'êtes', 'serez'], 0, L('vouloir que + subjonctif: que vous soyez.', 'vouloir que + subjonctif: que vous soyez.')),
        mcq('w32d06-g-e4', 'grammar', 'media', L('« … la présentatrice de la radio, tout le quartier attend les résultats. »', '« … la présentatrice de la radio, tout le quartier attend les résultats. »'), ['En bref', 'Il faut que', 'D’après'], 2, L('d’après + the source.', 'd’après + nguồn tin.')),
        text('w32d06-g-e5', 'grammar', 'quantities', L('Answer with en: Des histoires gagnantes ? Il y ___ a trois.', 'Trả lời với en: Những câu chuyện thắng giải à? Có ___ ba.'), ['en'], L('il y en a trois: en carries « of them ».', 'il y en a trois: en mang nghĩa « trong số đó ».'), { frame: 'Des histoires gagnantes ? Il y ___ a trois.' }),
        order('w32d06-g-e6', 'grammar', 'reported-speech', L('Put the words in order: “Karim asks if the connection is working.”', 'Sắp xếp các từ: “Karim hỏi liệu kết nối có chạy không.”'),
          ['Karim', 'demande', 'si', 'la', 'connexion', 'marche'], L('demande si: a reported yes/no question.', 'demande si: câu hỏi có/không được thuật lại.'), ['si', 'Karim', 'marche', 'demande', 'la', 'connexion']),
        mcq('w32d06-g-e7', 'grammar', 'media', L('Les règles du résumé (semaine 32) :', 'Luật của bài tóm tắt (tuần 32):'), ['les phrases de l’article, copiées', 'tes mots à toi, sans opinion, un quart de la longueur', 'ton opinion, longue et belle'], 1, L('Own words, no opinions, a quarter of the length.', 'Lời của bạn, không ý kiến, một phần tư độ dài.'), { optionsVi: ['các câu của bài báo, chép lại', 'lời của chính bạn, không ý kiến, một phần tư độ dài', 'ý kiến của bạn, dài và đẹp'] }),
      ],
    },
    {
      id: 'w32d06-listen', type: 'listening', skill: 'listening', minutes: { 45: 9, 60: 12 }, outcomes: ['o-cp8-skills'],
      title: L('Listening check: eleven o’clock', 'Kiểm tra nghe: mười một giờ'),
      steps: [
        { id: 'w32d06-l-d1', kind: 'dialogue', heading: L('Samedi 5 juin, onze heures', 'Thứ bảy 5 tháng sáu, mười một giờ'), context: L('Karim’s café, Saturday 5 June. Operation 5 June runs like clockwork: everyone — Omar included — arrived at 10:30, Mei’s computer is open, the connection works, and Minh has already reassured Yuki twice, as planned. At eleven, the library publishes three names.', 'Quán của Karim, thứ bảy ngày 5 tháng sáu. Chiến dịch 5 tháng sáu chạy như đồng hồ: mọi người — cả Omar — có mặt lúc 10 giờ 30, máy tính của Mei đã mở, mạng chạy tốt, và Minh đã trấn an Yuki hai lần, đúng kế hoạch. Mười một giờ, thư viện công bố ba cái tên.'), lines: [
          { sp: 'Karim', fr: 'Onze heures ! Mei, la page !', en: 'Eleven o’clock! Mei, the page!', vi: 'Mười một giờ! Mei, trang web!' },
          { sp: 'Mei', fr: 'J’y suis, j’y suis… Voilà : « Concours Histoires vraies — résultats. Le jury a choisi trois textes gagnants parmi quarante-deux histoires. » Premier texte : « La petite fille de l’aéroport »… de Linh !', en: 'I’m on it, I’m on it… Here: “True Stories contest — results. The jury has chosen three winning texts from forty-two stories.” First text: “The Little Girl from the Airport”… by Linh!', vi: 'Vào rồi, vào rồi… Đây: « Cuộc thi Chuyện có thật — kết quả. Ban giám khảo đã chọn ba bài thắng giải trong bốn mươi hai câu chuyện. » Bài thứ nhất: « Cô bé ở sân bay »… của Linh!' },
          { sp: 'Linh', fr: 'Moi ? Moi ? Lis encore, s’il te plaît — il faut que je l’entende deux fois !', en: 'Me? Me? Read it again, please — I need to hear it twice!', vi: 'Mình á? Mình á? Đọc lại đi — mình phải nghe hai lần mới tin!' },
          { sp: 'Mei', fr: 'Deuxième texte : « Le piano de minuit », de Mei Chen… Attends. C’est moi. C’EST MOI ! Et le troisième : « Soixante ans de pain », de Marcel Roux, boulanger à la retraite.', en: 'Second text: “The Midnight Piano,” by Mei Chen… Wait. That’s me. THAT’S ME! And the third: “Sixty Years of Bread,” by Marcel Roux, a retired baker.', vi: 'Bài thứ hai: « Cây dương cầm lúc nửa đêm », của Mei Chen… Khoan đã. Là mình. LÀ MÌNH! Và bài thứ ba: « Sáu mươi năm bánh mì », của Marcel Roux, một bác thợ làm bánh đã nghỉ hưu.' },
          { sp: 'Yuki', fr: 'Ma machine à valises n’a pas gagné. Mais une amie sage m’a dit un jour : « Il ne faut pas que tu gagnes. Il faut que tu sois fière. » Alors voilà : je suis fière. De mon histoire — et de vous deux !', en: 'My suitcase machine didn’t win. But a wise friend once told me: “You don’t have to win. You have to be proud.” So here it is: I am proud. Of my story — and of you two!', vi: 'Cái máy nuốt va li của mình không thắng. Nhưng một người bạn khôn ngoan từng bảo: « Bạn không cần thắng. Bạn cần tự hào. » Vậy thì đây: mình tự hào. Về câu chuyện của mình — và về hai cậu!' },
          { sp: 'Karim', fr: 'Et mon portefeuille perd aussi ! Le client était revenu… le jury, non. En bref : à midi, grand déjeuner pour tout le monde — gagnants ou pas, c’est mon café !', en: 'And my wallet loses too! The customer had come back… the jury didn’t. In short: at noon, a big lunch for everyone — winners or not, it’s my café!', vi: 'Và chiếc ví của tôi cũng thua! Vị khách thì đã quay lại… ban giám khảo thì không. Nói ngắn gọn: giữa trưa, một bữa trưa lớn cho tất cả — thắng hay không, đây là quán của tôi!' },
          { sp: 'Minh', fr: 'Dernière ligne de la page : « Les gagnants liront leurs textes le lundi 21 juin, à vingt et une heures, place du marché, pendant la fête de la musique. » Linh, Mei — tout le quartier va vous écouter !', en: 'Last line of the page: “The winners will read their texts on Monday 21 June, at 9 p.m., on the market square, during the music festival.” Linh, Mei — the whole neighbourhood is going to listen to you!', vi: 'Dòng cuối của trang: « Những người thắng giải sẽ đọc bài của mình vào thứ hai 21 tháng sáu, lúc 21 giờ, tại quảng trường chợ, trong lễ hội âm nhạc. » Linh, Mei — cả khu phố sẽ lắng nghe hai bạn!' }],
          glossary: [['parmi', L('among', 'trong số')], ['à la retraite', L('retired', 'đã nghỉ hưu')]] },
        mcq('w32d06-l-q1', 'listening', 'media', L('Who are the three winners?', 'Ba người thắng giải là ai?'), ['Linh, Mei and Marcel Roux', 'Linh, Yuki and Karim', 'Mei, Minh and Léa'], 0, L('La petite fille de l’aéroport, Le piano de minuit, Soixante ans de pain.', 'Cô bé ở sân bay, Cây dương cầm lúc nửa đêm, Sáu mươi năm bánh mì.'), { optionsVi: ['Linh, Mei và Marcel Roux', 'Linh, Yuki và Karim', 'Mei, Minh và Léa'] }),
        mcq('w32d06-l-q2', 'listening', 'subjonctif', L('How does Yuki take the news?', 'Yuki đón tin ấy thế nào?'), ['She leaves the café', 'Angry at the jury', 'Proud, not winning: « Il faut que tu sois fière. »'], 2, L('Her week-31 wisdom, paid back on the real day.', 'Lời khôn ngoan của tuần 31, được trả lại đúng ngày thật.'), { optionsVi: ['Cô ấy rời quán', 'Giận ban giám khảo', 'Tự hào dù không thắng: « Il faut que tu sois fière. »'] }),
        mcq('w32d06-l-q3', 'listening', 'media', L('What happens at noon?', 'Giữa trưa có gì?'), ['The café closes', 'A big lunch at Karim’s for everyone, winners or not', 'A second jury meets'], 1, L('gagnants ou pas, c’est mon café ! — the plan from week 31, kept.', 'thắng hay không, đây là quán của tôi! — kế hoạch từ tuần 31, được giữ đúng.'), { optionsVi: ['Quán đóng cửa', 'Bữa trưa lớn ở quán Karim cho mọi người, thắng hay không', 'Một ban giám khảo thứ hai họp'] }),
        mcq('w32d06-l-q4', 'listening', 'media', L('Where and when will the winners read?', 'Người thắng sẽ đọc ở đâu, khi nào?'), ['21 June, 9 p.m., on the market square', '16 June, at school', '5 July, at the airport'], 0, L('le 21 juin, à 21 heures, place du marché — pendant la fête de la musique.', 'ngày 21 tháng sáu, 21 giờ, quảng trường chợ — trong lễ hội âm nhạc.'), { optionsVi: ['21 tháng sáu, 21 giờ, quảng trường chợ', '16 tháng sáu, ở trường', '5 tháng bảy, ở sân bay'] }),
        dictation('w32d06-l-dict1', 'Le jury a choisi trois textes gagnants parmi quarante-deux histoires.', L('The sentence that changed the morning.', 'Câu nói đã thay đổi cả buổi sáng.')),
      ],
    },
    {
      id: 'w32d06-read', type: 'reading', skill: 'reading', minutes: { 45: 8, 60: 10 }, outcomes: ['o-cp8-skills'],
      title: L('Reading check', 'Kiểm tra đọc'),
      steps: [
        { id: 'w32d06-r-text', kind: 'reading', heading: L('Linh’s email to Thu: the front page of my life', 'Email của Linh gửi Thu: trang nhất của đời mình'), words: 136, origin: 'original',
          intro: L('Saturday evening. Linh writes to her cousin in Hanoi — and uses every news tool from this week without noticing.', 'Tối thứ bảy. Linh viết cho chị họ ở Hà Nội — và dùng mọi công cụ tin tức của tuần này mà không nhận ra.'),
          paras: [
            'Chère Thu,',
            'La une de ma vie, ce samedi : « Deux étudiantes de Lyon gagnent le concours d’histoires vraies ».',
            'Les faits : samedi 5 juin, onze heures, au café de Karim. D’après le site de la médiathèque, les trois textes choisis sont mon histoire, « La petite fille de l’aéroport », « Le piano de minuit » de Mei, et « Soixante ans de pain » de Marcel Roux, un boulanger à la retraite.',
            'Je cite la bibliothécaire : « Les histoires aiment les oreilles. » Le lundi 21 juin, à la fête de la musique, nous lirons nos textes place du marché, à neuf heures du soir.',
            'Yuki n’a pas gagné, mais elle nous a dit : « Je suis fière. » Moi, je suis fière d’elle.',
            'En bref : le 5 juillet, j’arrive à Hanoï avec une histoire gagnante dans la valise.',
            'Je t’embrasse,',
            'Linh'],
          annotations: {
            'a-gagnante': { fr: 'gagnante', en: 'winning (adjective, feminine)', vi: 'thắng giải (tính từ, giống cái)', note: null } } },
        mcq('w32d06-r-q1', 'reading', 'media', L('Linh opens with « La une de ma vie » — she is using…', 'Linh mở đầu bằng « La une de ma vie » — cô ấy đang dùng…'), ['a résumé of an article', 'a quotation', 'headline style from day 1, for her own news'], 2, L('The front page (la une), borrowed for a life event.', 'Trang nhất (la une), mượn cho một sự kiện đời mình.'), { optionsVi: ['một bài tóm tắt báo', 'một câu trích', 'kiểu rút tít của ngày 1, cho tin của chính mình'] }),
        mcq('w32d06-r-q2', 'reading', 'media', L('« D’après le site de la médiathèque… » — why does Linh write this?', '« D’après le site de la médiathèque… » — vì sao Linh viết vậy?'), ['She doubts the results', 'She names her source, like a journalist', 'She copies the article'], 1, L('Facts travel with their source — the week’s rule.', 'Sự kiện đi cùng nguồn của nó — luật của tuần này.'), { optionsVi: ['Cô nghi ngờ kết quả', 'Cô nêu nguồn tin, như một nhà báo', 'Cô chép lại bài báo'] }),
        mcq('w32d06-r-q3', 'reading', 'subjonctif', L('« Je suis fière d’elle » — Linh is proud of…', '« Je suis fière d’elle » — Linh tự hào về…'), ['Yuki, who lost with grace', 'the jury', 'her suitcase'], 0, L('Pride travels in every direction today.', 'Hôm nay niềm tự hào đi mọi hướng.'), { optionsVi: ['Yuki, người thua mà vẫn đẹp', 'ban giám khảo', 'chiếc va li của cô'] }),
        mcq('w32d06-r-q4', 'reading', 'media', L('What does the « En bref » door open?', 'Cánh cửa « En bref » mở ra điều gì?'), ['A new contest', 'The end of French classes', '5 July: Linh lands in Hanoi with a winning story'], 2, L('The next chapter: Hanoï, on 5 July.', 'Chương tiếp theo: Hà Nội, ngày 5 tháng bảy.'), { optionsVi: ['Một cuộc thi mới', 'Kết thúc các lớp tiếng Pháp', '5 tháng bảy: Linh đến Hà Nội với một câu chuyện thắng giải'] }),
      ],
    },
    {
      id: 'w32d06-produce', type: 'production', skill: 'writing', minutes: { 45: 10, 60: 14 }, outcomes: ['o-cp8-skills'],
      title: L('Writing and speaking check', 'Kiểm tra viết và nói'),
      steps: [
        { id: 'w32d06-w1', kind: 'write', skill: 'writing',
          prompt: L('Write the news item (45–65 words) about results day, as the Petit Journal would print it: the topic in one line, the facts (who, what, when, where), one fact with its source (d’après… / … déclare que…), and an « En bref » door.', 'Viết mẩu tin (45–65 từ) về ngày công bố kết quả, như tờ Petit Journal sẽ đăng: chủ đề trong một dòng, sự kiện (ai, gì, khi nào, ở đâu), một sự kiện kèm nguồn (d’après… / … déclare que…), và một cánh cửa « En bref ».'),
          model: 'Trois histoires vraies gagnent le concours de la médiathèque. Samedi 5 juin, à onze heures, le jury a choisi trois textes parmi quarante-deux. D’après la médiathèque, les gagnants sont deux étudiantes de Lyon et un boulanger à la retraite. En bref : rendez-vous le 21 juin, place du marché, pour les écouter.',
          hints: [{ re: "(?<![a-zà-ÿœ])(d(’|\\x27)après|déclare que|déclarent que)(?![a-zà-ÿœ])", label: L('A fact with its source.', 'Đã có sự kiện kèm nguồn.'), miss: L('Name the source: d’après la médiathèque…', 'Nêu nguồn: d’après la médiathèque…') },
            { re: "(?<![a-zà-ÿœ])(samedi|5 juin|onze heures)(?![a-zà-ÿœ])", label: L('The when.', 'Đã có thời gian.'), miss: L('When did it happen? samedi 5 juin, à onze heures…', 'Chuyện xảy ra khi nào? samedi 5 juin, à onze heures…') },
            { re: "(?<![a-zà-ÿœ])en bref(?![a-zà-ÿœ])", label: L('The « En bref » door.', 'Đã có cánh cửa « En bref ».'), miss: L('Close with the door: En bref : rendez-vous le 21 juin…', 'Khép lại bằng cánh cửa: En bref : rendez-vous le 21 juin…') }],
          checklist: [L('Topic first, then who-what-when-where.', 'Chủ đề trước, rồi ai-gì-khi nào-ở đâu.'), L('One fact carries its source.', 'Một sự kiện mang theo nguồn của nó.'), L('45 to 65 words, no opinions.', 'Từ 45 đến 65 từ, không ý kiến.')] },
        { id: 'w32d06-s1', kind: 'speak', skill: 'speaking',
          prompt: L('Radio voice: read your news item aloud as the 8 a.m. bulletin would — fast facts, a slow quotation, a clear door.', 'Giọng phát thanh: đọc to mẩu tin của bạn như bản tin 8 giờ sáng — sự kiện nhanh, câu trích chậm, cánh cửa rõ ràng.'),
          question: 'Il est huit heures — les informations !', reference: 'Il est huit heures, voici les informations. Trois histoires vraies gagnent le concours de la médiathèque du quartier. Je cite le jury : « Trois textes choisis parmi quarante-deux. » Les gagnants liront leurs textes le 21 juin, place du marché. En bref : le quartier a trois nouvelles voix.' },
        { id: 'w32d06-s2', kind: 'speak', skill: 'speaking', optional45: true,
          prompt: L('The toast at noon: raise a glass with one subjonctif joy (je suis content(e) que… / fier (fière) que…), one en, and one promise for 21 June.', 'Lời chúc giữa trưa: nâng ly với một niềm vui subjonctif (je suis content(e) que… / fier (fière) que…), một chữ en, và một lời hứa cho ngày 21 tháng sáu.'),
          question: 'À midi, au grand déjeuner — ton toast ?', reference: 'Je suis fière que nous soyons ensemble aujourd’hui — gagnants ou pas. Des histoires, nous en avons écrit quatre, et les quatre sont vraies. Le 21 juin, j’y serai, place du marché, tout près de vous. À nous !' },
      ],
    },
    {
      id: 'w32d06-check', type: 'consolidation', skill: 'review', minutes: { 45: 8, 60: 11 }, outcomes: ['o-cp8-grammar', 'o-cp8-skills'],
      title: L('Checkpoint: weeks 29–32', 'Kiểm tra định kỳ: tuần 29–32'),
      steps: [
        info('w32d06-c-intro', L('Your checkpoint for weeks 29–32', 'Bài kiểm tra định kỳ tuần 29–32'), [
          { t: 'p', text: L('Twelve questions — three per week. Aim for at least ten correct. This is a self-check for practice, not an official or scored test; review any week where you miss more than one question.', 'Mười hai câu hỏi — ba câu mỗi tuần. Hãy cố gắng đúng ít nhất mười câu. Đây là bài tự kiểm tra để luyện tập, không phải bài thi chính thức hay có chấm điểm; hãy ôn lại tuần nào bạn sai nhiều hơn một câu.') },
        ]),
        mcq('w32d06-c1', 'grammar', 'quantities', L('Week 29: « Tu vas place du marché le 21 juin ? — Bien sûr, j’… vais ! »', 'Tuần 29: « Tu vas place du marché le 21 juin ? — Bien sûr, j’… vais ! »'), ['en', 'y', 'la'], 1, L('A place → y.', 'Một nơi chốn → y.')),
        text('w32d06-c2', 'grammar', 'quantities', L('Week 29: answer with en — Des textes gagnants ? Le jury ___ a choisi trois.', 'Tuần 29: trả lời với en — Những bài thắng giải à? Ban giám khảo đã chọn ___ ba.'), ['en'], L('en + a number: il en a choisi trois.', 'en + con số: il en a choisi trois.'), { frame: 'Des textes gagnants ? Le jury ___ a choisi trois.' }),
        mcq('w32d06-c3', 'listening', 'quantities', L('Week 29: listen. What does en replace?', 'Tuần 29: nghe. en thay cho gì?'), ['The stories — they wrote four of them', 'The café', 'The jury'], 0, L('Des histoires, nous en avons écrit quatre.', 'Des histoires, nous en avons écrit quatre.'), { audio: 'Des histoires, nous en avons écrit quatre.', optionsVi: ['Những câu chuyện — họ đã viết bốn', 'Quán cà phê', 'Ban giám khảo'] }),
        mcq('w32d06-c4', 'grammar', 'reported-speech', L('Week 30: Linh : « Je suis la première gagnante. » → Linh dit…', 'Tuần 30: Linh: « Je suis la première gagnante. » → Linh dit…'), ['si elle est la première gagnante', 'que je suis la première gagnante', 'qu’elle est la première gagnante'], 2, L('dire que + the person changes: elle est.', 'dire que + đổi ngôi: elle est.')),
        text('w32d06-c5', 'grammar', 'reported-speech', L('Week 30: report the question — « La connexion marche ? » → Karim demande ___ la connexion marche.', 'Tuần 30: thuật lại câu hỏi — « La connexion marche ? » → Karim demande ___ la connexion marche.'), ['si'], L('A yes/no question → demander si.', 'Câu hỏi có/không → demander si.'), { frame: 'Karim demande ___ la connexion marche.' }),
        mcq('w32d06-c6', 'grammar', 'reported-speech', L('Week 30: La bibliothécaire nous demande … venir le 21 juin.', 'Tuần 30: La bibliothécaire nous demande … venir le 21 juin.'), ['que', 'de', 'si'], 1, L('demander de + infinitive: a reported request.', 'demander de + động từ nguyên mẫu: lời đề nghị được thuật lại.')),
        text('w32d06-c7', 'grammar', 'subjonctif', L('Week 31: complete with être — Il faut que tu ___ fière, pas gagnante.', 'Tuần 31: hoàn thành với être — Il faut que tu ___ fière, pas gagnante.'), ['sois'], L('il faut que tu sois: Yuki’s sentence, twice true.', 'il faut que tu sois: câu của Yuki, đúng hai lần.'), { frame: 'Il faut que tu ___ fière, pas gagnante.' }),
        mcq('w32d06-c8', 'grammar', 'subjonctif', L('Week 31: « Je suis contente que vous … là tous les six. » (être)', 'Tuần 31: « Je suis contente que vous … là tous les six. » (être)'), ['soyez', 'êtes', 'serez'], 0, L('Emotion + que → subjonctif: soyez.', 'Cảm xúc + que → subjonctif: soyez.')),
        mcq('w32d06-c9', 'listening', 'subjonctif', L('Week 31: listen. Necessity or simple fact?', 'Tuần 31: nghe. Điều phải làm hay sự kiện thường?'), ['Necessity — il faut que tu viennes', 'Fact — tu viens'], 0, L('[vjɛn] after il faut que: the subjonctif.', '[vjɛn] sau il faut que: subjonctif.'), { audio: 'Il faut que tu viennes au café samedi matin.', optionsVi: ['Điều phải làm — il faut que tu viennes', 'Sự kiện — tu viens'] }),
        mcq('w32d06-c10', 'grammar', 'media', L('Week 32: Donner les mots exacts du jury, entre « … », c’est…', 'Tuần 32: Đưa nguyên văn lời ban giám khảo, trong « … », là…'), ['résumer', 'citer', 'déclarer'], 1, L('citer — with the quotes.', 'trích dẫn — với ngoặc kép.')),
        text('w32d06-c11', 'grammar', 'media', L('Week 32: complete — En ___ : trois gagnants, rendez-vous le 21 juin.', 'Tuần 32: hoàn thành — En ___ : trois gagnants, rendez-vous le 21 juin.'), ['bref'], L('En bref: the door at the end of the news.', 'En bref: cánh cửa ở cuối bản tin.'), { frame: 'En ___ : trois gagnants, rendez-vous le 21 juin.' }),
        mcq('w32d06-c12', 'reading', 'media', L('Week 32: « Le jury a choisi trois textes parmi quarante-deux » — fait ou opinion ?', 'Tuần 32: « Le jury a choisi trois textes parmi quarante-deux » — sự kiện hay ý kiến?'), ['Un fait', 'Une opinion'], 0, L('Countable, checkable — a fact. Facts carry the news.', 'Đếm được, kiểm chứng được — một sự kiện. Sự kiện gánh bản tin.')),
      ],
    },
  ],
};

day.provenance.created = '2026-12-01';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-12-01', by: 'Claude (AI acting as French teacher) + automated QA', notes: "Moi ?! fixed to « Moi ? Moi ? » (typography) with en/vi matched. The results line simplified from an inverted participial construction to active (le jury a choisi trois textes gagnants), also in the dictation. au premier rang (rang untaught) → tout près de vous. Context line now honours week-31 canon: Omar present (Karim had insisted), Minh reassuring Yuki as planned. Yuki's payoff quotes her week-31 line verbatim. Winners' titles verified against week 26. Answer positions rebalanced from 100%." };

require('./_culture')(day);
module.exports = day;
