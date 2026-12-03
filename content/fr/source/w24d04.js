// Week 24 · Day 4 — Grammar and writing: the full personal letter; draft, reread, correct. A2 integration. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-brouillon', fr: 'brouillon', pos: 'noun', gender: 'm', article: 'le', plural: 'brouillons', ipa: 'bʁu.jɔ̃', en: 'draft, rough copy', vi: 'bản nháp',
    ex: { fr: 'D’abord un brouillon, ensuite la lettre.', en: 'First a draft, then the letter.', vi: 'Trước tiên là bản nháp, sau đó mới là lá thư.' }, note: null },
  { id: 'v-relire', fr: 'relire', pos: 'verb', ipa: 'ʁə.liʁ', en: 'to reread', vi: 'đọc lại',
    ex: { fr: 'Relis ta lettre avant de la poster !', en: 'Reread your letter before posting it!', vi: 'Hãy đọc lại lá thư trước khi gửi!' }, note: L('re- + lire (week 13): je relis, nous relisons. You met nous relirons in week 22.', 're- + lire (tuần 13): je relis, nous relisons. Bạn đã gặp nous relirons ở tuần 22.') },
  { id: 'v-corriger', fr: 'corriger', pos: 'verb', ipa: 'kɔ.ʁi.ʒe', en: 'to correct', vi: 'sửa (lỗi)',
    ex: { fr: 'Mme Dubois corrige nos textes chaque semaine.', en: 'Mme Dubois corrects our texts every week.', vi: 'Cô Dubois sửa bài viết của chúng tôi mỗi tuần.' }, note: L('You met on corrige ton vietnamien in Bastien’s card (week 21).', 'Bạn đã gặp on corrige ton vietnamien trong tấm thiệp của Bastien (tuần 21).') },
  { id: 'v-faute', fr: 'faute', pos: 'noun', gender: 'f', article: 'la', plural: 'fautes', ipa: 'fot', en: 'mistake (in writing)', vi: 'lỗi (khi viết)',
    ex: { fr: 'Deux fautes d’accent — je les corrige !', en: 'Two accent mistakes — I’m correcting them!', vi: 'Hai lỗi dấu — tôi sửa ngay!' }, note: L('une faute d’accent, une faute de temps (tense).', 'une faute d’accent (lỗi dấu), une faute de temps (lỗi thì).') },
  { id: 'v-verifier', fr: 'vérifier', pos: 'verb', ipa: 've.ʁi.fje', en: 'to check', vi: 'kiểm tra',
    ex: { fr: 'Vérifie les temps : hier → passé composé !', en: 'Check the tenses: yesterday → passé composé!', vi: 'Kiểm tra các thì: hier → passé composé!' }, note: null },
  { id: 'v-dictionnaire', fr: 'dictionnaire', pos: 'noun', gender: 'm', article: 'le', plural: 'dictionnaires', ipa: 'dik.sjɔ.nɛʁ', en: 'dictionary', vi: 'từ điển',
    ex: { fr: 'Un mot inconnu ? Le dictionnaire est ton ami.', en: 'An unknown word? The dictionary is your friend.', vi: 'Một từ lạ? Từ điển là bạn của bạn.' }, note: null },
  { id: 'v-a-la-main', fr: 'à la main', pos: 'phrase', ipa: 'a la mɛ̃', en: 'by hand', vi: 'bằng tay, viết tay',
    ex: { fr: 'Une lettre à la main fait toujours plaisir.', en: 'A handwritten letter always brings joy.', vi: 'Một lá thư viết tay luôn làm người nhận vui.' }, note: L('faire plaisir = to please, to bring joy.', 'faire plaisir = làm vui lòng.') },
  { id: 'v-ameliorer', fr: 'améliorer', pos: 'verb', ipa: 'a.me.ljɔ.ʁe', en: 'to improve', vi: 'cải thiện',
    ex: { fr: 'Relire et corriger : c’est comme ça qu’on améliore son français.', en: 'Rereading and correcting: that’s how you improve your French.', vi: 'Đọc lại và sửa lỗi: đó là cách cải thiện tiếng Pháp của bạn.' }, note: null },
];

const day = {
  ...meta(24, 4, 'a2', L('Draft, reread, send: the whole letter', 'Nháp, đọc lại, gửi: trọn vẹn lá thư')),
  prerequisites: ['fr-a2-w24-d03'],
  outcomes: [
    { id: 'o-letter', ...L('Write a complete personal letter: opening, news in the past, plans in the future, a memory, a warm closing.', 'Viết một lá thư cá nhân hoàn chỉnh: mở đầu, tin mới ở quá khứ, dự định ở tương lai, một kỷ niệm, kết thư ấm áp.') },
    { id: 'o-self-correct', ...L('Reread your own text with a checklist: tenses, agreements, si and quand, qui / que / où, accents.', 'Tự đọc lại bài viết với danh sách kiểm tra: thì, hòa hợp, si và quand, qui / que / où, dấu.') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w24d04-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 6, 60: 8 }, outcomes: ['o-self-correct'],
      title: L('New words: the writer’s tools', 'Từ mới: đồ nghề của người viết'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w24d04-v-match', 'vocabulary', 'conversation', L('Match each word with its meaning.', 'Nối mỗi từ với nghĩa của nó.'),
          [['le brouillon', L('the draft', 'bản nháp')], ['relire', L('to reread', 'đọc lại')], ['corriger', L('to correct', 'sửa lỗi')],
           ['la faute', L('the mistake', 'lỗi')], ['vérifier', L('to check', 'kiểm tra')], ['améliorer', L('to improve', 'cải thiện')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w24d04-v-e1', 'vocabulary', 'conversation', L('Avant la lettre, on écrit un…', 'Trước lá thư, người ta viết một…'), ['dictionnaire', 'brouillon', 'timbre'], 1, L('First the draft, then the letter.', 'Nháp trước, thư sau.')),
      ],
    },
    {
      id: 'w24d04-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 12, 60: 15 }, outcomes: ['o-self-correct'],
      title: L('Grammar: the five-question reread', 'Ngữ pháp: đọc lại với năm câu hỏi'),
      grammarTopic: { id: 'g-self-correct', level: 'a2', title: L('Rereading and correcting your own French', 'Tự đọc lại và sửa tiếng Pháp của mình') },
      steps: [
        info('w24d04-g-i1', L('Be your own teacher', 'Hãy là giáo viên của chính mình'), [
          { t: 'objective', text: L('In June, nobody will correct your draft — you will. Five questions to ask every text you write.', 'Tháng sáu, sẽ không ai sửa bản nháp cho bạn — chính bạn sẽ làm. Năm câu hỏi để hỏi mọi bài viết của bạn.') },
          { t: 'table', head: [L('Question', 'Câu hỏi'), L('Example of the mistake → the fix', 'Ví dụ lỗi → cách sửa')], rows: [
            [L('1. The tenses match the time words?', '1. Các thì khớp với từ chỉ thời gian?'), 'Hier je mange → Hier j’ai mangé'],
            [L('2. Adjectives agree?', '2. Tính từ hòa hợp?'), 'une grande maison ✓ · une grand maison ✗'],
            [L('3. si + present? quand + future?', '3. si + hiện tại? quand + tương lai?'), 'Si j’aurai → Si j’ai'],
            [L('4. qui + verb, que + subject, où for places?', '4. qui + động từ, que + chủ ngữ, où cho nơi chốn?'), 'le quartier que je travaille → le quartier où je travaille'],
            [L('5. Accents and apostrophes?', '5. Dấu và dấu lược?'), 'ou / où · a / à · que on → qu’on']] },
          { t: 'tip', text: L('Read your text aloud, slowly. Your ear often finds the faute before your eyes do.', 'Đọc to bài viết, thật chậm. Đôi tai thường tìm ra lỗi trước đôi mắt.') },
        ]),
        mcq('w24d04-g-e1', 'grammar', 'pc-imparfait', L('Find the correct sentence:', 'Tìm câu đúng:'), ['La semaine dernière, je visite Paris.', 'La semaine dernière, j’ai visité Paris.'], 1, L('Question 1: la semaine dernière → passé composé.', 'Câu hỏi 1: la semaine dernière → passé composé.')),
        mcq('w24d04-g-e2', 'grammar', 'adjectives', L('Find the correct sentence:', 'Tìm câu đúng:'), ['J’habite dans une petite ville.', 'J’habite dans un petite ville.'], 0, L('Question 2: ville (f) → une petite ville.', 'Câu hỏi 2: ville (giống cái) → une petite ville.')),
        mcq('w24d04-g-e3', 'grammar', 'future', L('Correct the faute: « Si j’aurai le temps, je t’écrirai. »', 'Sửa lỗi: « Si j’aurai le temps, je t’écrirai. »'), ['Si j’ai le temps, je t’écrirai.', 'Si j’avais le temps, je t’écrirai.', 'Quand j’ai le temps, je t’écrirai.'], 0, L('Question 3: si + present.', 'Câu hỏi 3: si + hiện tại.')),
        text('w24d04-g-e4', 'grammar', 'relatives', L('Correct the faute — complete: le quartier ___ je travaille.', 'Sửa lỗi — hoàn thành: le quartier ___ je travaille.'), ['où'], L('Question 4: you work THERE → où.', 'Câu hỏi 4: bạn làm việc Ở ĐÓ → où.'), { frame: 'le quartier ___ je travaille' }),
        mcq('w24d04-g-e5', 'grammar', 'conversation', L('Which word needs its accent? « Le cafe ou je travaille »', 'Từ nào cần dấu? « Le cafe ou je travaille »'), ['les deux : café et où', 'seulement café', 'seulement ou'], 0, L('Question 5: le café où je travaille.', 'Câu hỏi 5: le café où je travaille.')),
        text('w24d04-g-e6', 'grammar', 'conversation', L('Complete with relire: Avant de poster, je ___ tout une dernière fois.', 'Hoàn thành với relire: Avant de poster, je ___ tout une dernière fois.'), ['relis'], L('relire, like lire: je relis.', 'relire, như lire: je relis.'), { frame: 'Avant de poster, je ___ tout une dernière fois.' }),
        mcq('w24d04-g-e7', 'grammar', 'pc-imparfait', L('One more faute to catch: « Quand j’étais petit, j’ai détesté le fromage tous les jours. »', 'Thêm một lỗi cần bắt: « Quand j’étais petit, j’ai détesté le fromage tous les jours. »'), ['j’ai détesté → je détestais', 'j’étais → j’ai été', 'pas de faute'], 0, L('A childhood habit → imparfait: je détestais.', 'Thói quen tuổi thơ → imparfait: je détestais.')),
      ],
    },
    {
      id: 'w24d04-read', type: 'reading', skill: 'reading', minutes: { 45: 7, 60: 9 }, outcomes: ['o-letter'],
      title: L('A model letter: to Hanoi, by air', 'Thư mẫu: gửi Hà Nội, bằng máy bay'),
      steps: [
        { id: 'w24d04-r-model', kind: 'reading', heading: L('La lettre de Linh à sa grand-mère', 'Lá thư Linh gửi bà'), words: 125, origin: 'original',
          intro: L('A real letter, by hand, with a stamp — read it before writing yours.', 'Một lá thư thật, viết tay, có dán tem — hãy đọc trước khi viết thư của bạn.'),
          paras: [
            'Chère grand-mère,',
            'Une lettre à la main, pour toi — avec un vrai timbre ! Grande nouvelle : j’ai acheté mon billet. J’arriverai à Hanoï le 5 juillet, après mon examen, et je resterai jusqu’au début août.',
            'Maman m’a dit que tu prépareras le grand phở du retour. Moi, j’apporterai du fromage — oui, j’aime le fromage maintenant ! La France m’a changée.',
            'Tu te souviens du jour où j’ai pleuré à l’aéroport ? La petite fille qui pleurait parle français aujourd’hui. Quand je serai à la maison, je te raconterai tout : la classe, mes amis, le café où on parle français et vietnamien.',
            'Garde mes cartes dans ta boîte — cette lettre arrive en avion !',
            'Je t’embrasse très fort,',
            'Ta Linh'],
          annotations: {} },
        mcq('w24d04-r-q1', 'reading', 'conversation', L('What is Linh’s big news?', 'Tin lớn của Linh là gì?'), ['She bought her ticket for 5 July', 'She passed the exam', 'She likes cheese'], 0, L('j’ai acheté mon billet. J’arriverai le 5 juillet.', 'j’ai acheté mon billet. J’arriverai le 5 juillet.'), { optionsVi: ['Cô ấy đã mua vé cho ngày 5 tháng bảy', 'Cô ấy đã thi đỗ', 'Cô ấy thích phô mai'] }),
        mcq('w24d04-r-q2', 'reading', 'relatives', L('« La petite fille qui pleurait parle français aujourd’hui » — the two tenses show…', '« La petite fille qui pleurait parle français aujourd’hui » — hai thì cho thấy…'), ['then vs now', 'two futures', 'two pasts'], 0, L('imparfait (then) against present (now).', 'imparfait (xưa) và hiện tại (nay).'), { optionsVi: ['xưa và nay', 'hai thì tương lai', 'hai thì quá khứ'] }),
        mcq('w24d04-r-q3', 'reading', 'conversation', L('How does the letter close?', 'Lá thư kết thúc thế nào?'), ['Cordialement', 'Je t’embrasse très fort', 'Au revoir madame'], 1, L('Family → an affectionate closing.', 'Gia đình → kết thư trìu mến.'), { optionsVi: ['Cordialement', 'Je t’embrasse très fort', 'Au revoir madame'] }),
      ],
    },
    {
      id: 'w24d04-write', type: 'production', skill: 'writing', minutes: { 45: 14, 60: 19 }, outcomes: ['o-letter', 'o-self-correct'],
      title: L('Writing: your letter home', 'Viết: lá thư về nhà của bạn'),
      steps: [
        info('w24d04-w-plan', L('Plan, then draft, then reread', 'Dàn ý, rồi nháp, rồi đọc lại'), [
          { t: 'table', head: [L('Part', 'Phần'), L('Useful French', 'Tiếng Pháp hữu ích')], rows: [
            [L('Opening', 'Mở đầu'), 'Chère… / Cher…'],
            [L('News (past)', 'Tin mới (quá khứ)'), 'Grande nouvelle : j’ai…'],
            [L('Plans (future)', 'Dự định (tương lai)'), 'J’arriverai… / Nous irons…'],
            [L('A memory', 'Một kỷ niệm'), 'Tu te souviens du jour où… ?'],
            [L('Closing + signature', 'Kết thư + chữ ký'), 'Je t’embrasse, / Bises, + ton prénom']] },
        ]),
        { id: 'w24d04-w1', kind: 'write', skill: 'writing',
          prompt: L('Write a letter (80–100 words) to someone you love far away: one piece of news in the passé composé, your summer plan in the futur simple, one memory with le jour où, and the full letter shape. Then reread it with the five questions!', 'Viết một lá thư (80–100 từ) cho một người thân ở xa: một tin mới ở passé composé, dự định mùa hè ở futur simple, một kỷ niệm với le jour où, và đầy đủ cấu trúc lá thư. Sau đó đọc lại với năm câu hỏi!'),
          model: 'Chère maman,\nGrande nouvelle : j’ai trouvé un petit travail pour l’été, dans un café près de chez moi. Je commencerai le 1er juillet, et avec cet argent, je viendrai te voir en septembre — c’est promis.\nTu te souviens du jour où j’ai cuisiné pour vingt personnes ? Le café cherche quelqu’un qui aime la cuisine, alors… c’est moi !\nIci, tout va bien. Il pleut souvent, pourtant la ville reste belle.\nÉcris-moi vite — une vraie lettre, à la main !\nJe t’embrasse très fort,\nMai',
          hints: [{ re: '(?<![a-zà-ÿœ])(chère|cher) [a-zà-ÿœ]+', label: L('An opening.', 'Đã có mở đầu.'), miss: L('Open: Chère maman, …', 'Mở đầu: Chère maman, …') },
            { re: "(?<![a-zà-ÿœ])(ai|as|a|avons|avez|ont) [a-zéèêâîôç]+(é|u|i|t|s)(?![a-zà-ÿœ])|(?<![a-zà-ÿœ])(suis|es|est|sommes|êtes|sont) [a-zà-ÿœ]+(é|ée|és|ées)(?![a-zà-ÿœ])", label: L('News in the past.', 'Đã có tin mới ở quá khứ.'), miss: L('Give news: j’ai trouvé…', 'Báo tin: j’ai trouvé…') },
            { re: "(?<![a-zà-ÿœ])[a-zà-ÿœ]+r(ai|as|a|ons|ez|ont)(?![a-zà-ÿœ])", label: L('A plan in the future.', 'Đã có dự định ở tương lai.'), miss: L('A plan: je viendrai…', 'Một dự định: je viendrai…') },
            { re: '(?<![a-zà-ÿœ])(jour|soir|année) où(?![a-zà-ÿœ])', label: L('A memory with où.', 'Đã có kỷ niệm với où.'), miss: L('A memory: tu te souviens du jour où… ?', 'Một kỷ niệm: tu te souviens du jour où… ?') },
            { re: "(?<![a-zà-ÿœ])(bises|amitiés|je t['’]embrasse)(?![a-zà-ÿœ])", label: L('A warm closing.', 'Đã có kết thư ấm áp.'), miss: L('Close: Je t’embrasse, …', 'Kết thư: Je t’embrasse, …') }],
          checklist: [L('The five reread questions: tenses, agreement, si/quand, qui/que/où, accents.', 'Năm câu hỏi đọc lại: thì, hòa hợp, si/quand, qui/que/où, dấu.'), L('80 to 100 words.', 'Từ 80 đến 100 từ.')] },
      ],
    },
    {
      id: 'w24d04-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 6, 60: 9 }, outcomes: ['o-self-correct'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        mcq('w24d04-c1', 'grammar', 'conversation', L('Relire ou corriger ? « J’ai trouvé trois fautes : maintenant, je les … »', 'Relire hay corriger? « J’ai trouvé trois fautes : maintenant, je les … »'), ['relis', 'corrige', 'vérifie'], 1, L('Found → now correct them.', 'Tìm thấy rồi → giờ sửa chúng.')),
        text('w24d04-c2', 'grammar', 'conversation', L('Complete with améliorer: Chaque lettre ___ ton français.', 'Hoàn thành với améliorer: Chaque lettre ___ ton français.'), ['améliore'], L('chaque lettre (singular) → améliore.', 'chaque lettre (số ít) → améliore.'), { frame: 'Chaque lettre ___ ton français.' }),
        mcq('w24d04-c3', 'grammar', 'object-pronouns', L('Review from week 21: Ta lettre ? Je … ai postée ce matin !', 'Ôn tuần 21: Ta lettre ? Je … ai postée ce matin !'), ['lui', 'la', 'l’'], 2, L('la lettre → la → l’ before ai.', 'la lettre → la → l’ trước ai.')),
      ],
    },
  ],
};

day.provenance.created = '2026-12-01';

day.provenance.created = '2026-12-01';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-12-01', by: 'Claude (AI acting as French teacher) + automated QA', notes: "Mixed-language options (Both:/No mistake) made French-only; j'ai couru avoided this time. The model letter checked against canon: ticket for 5 July and stay to early August matches day 3's reply to Thu; the airport tears are Linh's week-16 story; the grandmother's card box is week 21." };

require('./_culture')(day);
module.exports = day;
