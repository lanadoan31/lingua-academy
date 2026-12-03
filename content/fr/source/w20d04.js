// Week 20 · Day 4 — Grammar and writing: everyday problems; excusing yourself. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-enpanne', fr: 'en panne', pos: 'phrase', ipa: 'ɑ̃ pan', en: 'broken down, out of order', vi: 'bị hỏng, chết máy',
    ex: { fr: 'L’ascenseur est en panne.', en: 'The lift is out of order.', vi: 'Thang máy bị hỏng.' }, note: L('une panne = a breakdown.', 'une panne = sự cố hỏng hóc.') },
  { id: 'v-marcher2', fr: 'marcher', pos: 'verb', ipa: 'maʁ.ʃe', en: 'to walk; to work (a machine)', vi: 'đi bộ; chạy, hoạt động (máy móc)',
    ex: { fr: 'Mon téléphone ne marche plus !', en: 'My phone doesn’t work any more!', vi: 'Điện thoại của tôi không chạy nữa rồi!' }, note: L('People walk, machines “walk” too: ça marche ! = it works / OK!', 'Người thì đi bộ, máy móc cũng “đi”: ça marche ! = chạy tốt / OK luôn!') },
  { id: 'v-reparer', fr: 'réparer', pos: 'verb', ipa: 'ʁe.pa.ʁe', en: 'to repair, to fix', vi: 'sửa chữa',
    ex: { fr: 'Le voisin peut réparer le vélo.', en: 'The neighbour can fix the bike.', vi: 'Bác hàng xóm có thể sửa xe đạp.' }, note: null },
  { id: 'v-sexcuser', fr: 's’excuser', pos: 'verb', ipa: 'sɛk.sky.ze', en: 'to apologise', vi: 'xin lỗi',
    ex: { fr: 'Je m’excuse pour hier.', en: 'I apologise for yesterday.', vi: 'Tôi xin lỗi về chuyện hôm qua.' }, note: L('A week-17 reflexive. You know Excusez-moi (week 1).', 'Động từ phản thân như tuần 17. Bạn đã biết Excusez-moi (tuần 1).') },
  { id: 'v-absent', fr: 'absent / absente', pos: 'adjective', ipa: 'ap.sɑ̃', en: 'absent, away', vi: 'vắng mặt',
    ex: { fr: 'Anna est absente depuis lundi.', en: 'Anna has been away since Monday.', vi: 'Anna vắng mặt từ thứ hai.' }, note: L('Feminine absente [ap.sɑ̃t].', 'Giống cái absente [ap.sɑ̃t].') },
  { id: 'v-excuse', fr: 'excuse', pos: 'noun', gender: 'f', article: 'l’', plural: 'excuses', ipa: 'ɛk.skyz', en: 'excuse; apology', vi: 'lý do; lời xin lỗi',
    ex: { fr: 'Toutes mes excuses pour ce retard.', en: 'My apologies for this delay.', vi: 'Thành thật xin lỗi vì sự chậm trễ này.' }, note: L('Toutes mes excuses = a polite written apology.', 'Toutes mes excuses = lời xin lỗi lịch sự khi viết.') },
  { id: 'v-machine', fr: 'machine', pos: 'noun', gender: 'f', article: 'la', plural: 'machines', ipa: 'ma.ʃin', en: 'machine', vi: 'máy, máy móc',
    ex: { fr: 'La machine à café est encore en panne !', en: 'The coffee machine is broken again!', vi: 'Máy pha cà phê lại hỏng rồi!' }, note: L('la machine à laver = the washing machine.', 'la machine à laver = máy giặt.') },
  { id: 'v-prevenir', fr: 'prévenir', pos: 'verb', ipa: 'pʁev.niʁ', en: 'to let someone know, to warn', vi: 'báo trước, báo cho biết',
    ex: { fr: 'Si tu es malade, préviens le professeur !', en: 'If you are ill, let the teacher know!', vi: 'Nếu ốm thì báo cho giáo viên nhé!' }, note: L('Conjugates like venir (week 11): je préviens, il prévient.', 'Chia như venir (tuần 11): je préviens, il prévient.') },
];

const day = {
  ...meta(20, 4, 'a2', L('Sorry, I can’t come: everyday problems', 'Xin lỗi, tôi không đến được: những sự cố thường ngày')),
  prerequisites: ['fr-a2-w20-d03'],
  outcomes: [
    { id: 'o-modals', ...L('Choose between the modal tools: je dois, il faut, je peux, je veux — and their negatives.', 'Chọn đúng công cụ khuyết thiếu: je dois, il faut, je peux, je veux — và dạng phủ định của chúng.') },
    { id: 'o-write-excuse', ...L('Write a polite message to excuse an absence: the problem, the apology, the solution.', 'Viết tin nhắn lịch sự xin phép vắng mặt: vấn đề, lời xin lỗi, giải pháp.') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w20d04-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 6, 60: 8 }, outcomes: ['o-write-excuse'],
      title: L('New words: when things break', 'Từ mới: khi mọi thứ trục trặc'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w20d04-v-match', 'vocabulary', 'problems', L('Match each word with its meaning.', 'Nối mỗi từ với nghĩa của nó.'),
          [['en panne', L('broken down', 'bị hỏng')], ['réparer', L('to repair', 'sửa chữa')], ['s’excuser', L('to apologise', 'xin lỗi')],
           ['absent', L('absent, away', 'vắng mặt')], ['la machine', L('the machine', 'máy móc')], ['prévenir', L('to let someone know', 'báo trước')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w20d04-v-e1', 'vocabulary', 'problems', L('Mon vélo ne … plus : il est en panne.', 'Mon vélo ne … plus: il est en panne.'), ['marche', 'répare', 'prévient'], 0, L('A machine that works marche.', 'Máy chạy tốt thì marche.')),
      ],
    },
    {
      id: 'w20d04-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 13, 60: 17 }, outcomes: ['o-modals'],
      title: L('Grammar: the modal toolbox', 'Ngữ pháp: hộp công cụ khuyết thiếu'),
      grammarTopic: { id: 'g-modal-summary', level: 'a2', title: L('devoir, il faut, pouvoir, vouloir together', 'devoir, il faut, pouvoir, vouloir cùng nhau') },
      steps: [
        info('w20d04-g-i1', L('Four tools, four jobs', 'Bốn công cụ, bốn việc'), [
          { t: 'objective', text: L('By the end of this lesson you can explain any small crisis: Je veux venir, mais je ne peux pas — je dois garder le lit, et il faut prévenir le professeur.', 'Cuối bài, bạn có thể giải thích mọi khủng hoảng nho nhỏ: Je veux venir, mais je ne peux pas — je dois garder le lit, et il faut prévenir le professeur.') },
          { t: 'table', head: [L('Tool', 'Công cụ'), L('Job', 'Việc'), L('Example', 'Ví dụ')], rows: [
            [L('vouloir (week 10)', 'vouloir (tuần 10)'), L('a wish', 'mong muốn'), 'Je veux venir en cours.'],
            [L('pouvoir (week 10)', 'pouvoir (tuần 10)'), L('possible or not', 'có thể hay không'), 'Je ne peux pas venir ce soir.'],
            [L('devoir (day 2)', 'devoir (ngày 2)'), L('a personal obligation', 'bắt buộc cá nhân'), 'Je dois rester au lit.'],
            [L('il faut (day 3)', 'il faut (ngày 3)'), L('a general rule', 'quy tắc chung'), 'Il faut prévenir le professeur.']] },
          { t: 'p', text: L('All four take an infinitive, never a second conjugated verb. The negatives shift the meaning: je ne peux pas (impossible), je ne dois pas (forbidden for me), il ne faut pas (forbidden in general), je ne veux pas (refusal!).', 'Cả bốn đều đi với động từ nguyên mẫu, không bao giờ chia động từ thứ hai. Dạng phủ định đổi nghĩa: je ne peux pas (không thể), je ne dois pas (tôi không được), il ne faut pas (không được nói chung), je ne veux pas (từ chối!).') },
          { t: 'examples', rows: [
            ['L’ascenseur est en panne : il faut monter à pied !', L('The lift is out of order: we have to walk up!', 'Thang máy hỏng: phải leo bộ thôi!')],
            ['Je veux bien t’aider, mais je ne peux pas réparer une machine à laver.', L('I’m happy to help, but I can’t fix a washing machine.', 'Mình sẵn lòng giúp, nhưng mình không sửa được máy giặt.')],
            ['Tu dois prévenir Mme Dubois avant le cours.', L('You must let Mme Dubois know before the class.', 'Bạn phải báo cô Dubois trước giờ học.')]] },
          { t: 'mistakes', rows: [
            ['Je dois reste au lit.', 'Je dois rester au lit.', L('Modal + infinitive.', 'Động từ khuyết thiếu + nguyên mẫu.')],
            ['Il faut je dors.', 'Il faut dormir.', L('il faut + infinitive, no subject after it.', 'il faut + nguyên mẫu, không có chủ ngữ sau nó.')]] },
        ]),
        mcq('w20d04-g-e1', 'grammar', 'obligation', L('L’ascenseur est en panne : nous … monter à pied. (obligation)', 'L’ascenseur est en panne: nous … monter à pied. (bắt buộc)'), ['voulons', 'devons', 'pouvons'], 1, L('An obligation: nous devons.', 'Bắt buộc: nous devons.')),
        mcq('w20d04-g-e2', 'grammar', 'obligation', L('Je suis malade : je ne … pas venir ce soir. (impossible)', 'Je suis malade: je ne … pas venir ce soir. (không thể)'), ['peux', 'veux', 'faut'], 0, L('Impossible for me: je ne peux pas.', 'Tôi không thể: je ne peux pas.')),
        text('w20d04-g-e3', 'grammar', 'obligation', L('Complete: Quand on est absent, il ___ prévenir le professeur.', 'Hoàn thành: Quand on est absent, il ___ prévenir le professeur.'), ['faut'], L('General rule: il faut.', 'Quy tắc chung: il faut.'), { frame: 'Quand on est absent, il ___ prévenir le professeur.' }),
        mcq('w20d04-g-e4', 'grammar', 'obligation', L('« Je ne veux pas venir » et « je ne peux pas venir » :', '« Je ne veux pas venir » và « je ne peux pas venir »:'), ['mean the same', 'refusal vs impossibility', 'are both polite'], 1, L('ne pas vouloir = refusal; ne pas pouvoir = impossibility.', 'ne pas vouloir = từ chối; ne pas pouvoir = không thể.'), { optionsVi: ['giống nghĩa nhau', 'từ chối và không thể', 'đều lịch sự'] }),
        text('w20d04-g-e5', 'grammar', 'obligation', L('Complete with devoir: Minh ___ garder le lit deux jours.', 'Hoàn thành với devoir: Minh ___ garder le lit deux jours.'), ['doit'], L('il doit + infinitive.', 'il doit + động từ nguyên mẫu.'), { frame: 'Minh ___ garder le lit deux jours.' }),
        mcq('w20d04-g-e6', 'grammar', 'problems', L('La machine à café ne … plus.', 'La machine à café ne … plus.'), ['part', 'dort', 'marche'], 2, L('Machines marchent — or not!', 'Máy móc thì marche — hoặc không!')),
        order('w20d04-g-e7', 'grammar', 'obligation', L('Put the words in order: “I want to come but I cannot.”', 'Sắp xếp các từ: “Tôi muốn đến nhưng không thể.”'),
          ['Je', 'veux', 'venir', 'mais', 'je', 'ne', 'peux', 'pas'], L('vouloir + infinitive; ne… pas around peux.', 'vouloir + nguyên mẫu; ne… pas bao quanh peux.'), ['pas', 'venir', 'Je', 'ne', 'mais', 'peux', 'veux', 'je']),
        mcq('w20d04-g-e8', 'grammar', 'obligation', L('Avec de la fièvre, il ne … pas sortir.', 'Avec de la fièvre, il ne … pas sortir.'), ['faut', 'veut', 'doit à'], 0, L('General advice: il ne faut pas.', 'Lời khuyên chung: il ne faut pas.')),
      ],
    },
    {
      id: 'w20d04-read', type: 'reading', skill: 'reading', minutes: { 45: 6, 60: 8 }, outcomes: ['o-write-excuse'],
      title: L('A model message: Minh excuses himself', 'Tin nhắn mẫu: Minh xin phép nghỉ'),
      steps: [
        { id: 'w20d04-r-model', kind: 'reading', heading: L('Le message de Minh à Mme Dubois', 'Tin nhắn của Minh gửi cô Dubois'), words: 67, origin: 'original',
          intro: L('Tuesday evening. Minh follows the doctor’s orders — and the polite rules of an excuse message.', 'Tối thứ ba. Minh làm theo lời dặn của bác sĩ — và các quy tắc lịch sự của một tin nhắn xin phép.'),
          paras: [
            'Bonjour Madame,',
            'Je m’excuse : je ne peux pas venir en cours mercredi. Je suis malade — une petite grippe — et je dois rester au lit deux jours.',
            'Est-ce que je peux envoyer mes devoirs par e-mail ? Et est-ce qu’un ami peut prendre les documents du cours pour moi ?',
            'Toutes mes excuses pour cette absence. À lundi : je vais aller mieux, c’est sûr !',
            'Merci beaucoup, Minh'],
          annotations: {
            'a-absence': { fr: 'l’absence', en: 'the absence', vi: 'sự vắng mặt', note: L('From absent (today).', 'Từ absent (hôm nay).') } } },
        mcq('w20d04-r-q1', 'reading', 'problems', L('Why can’t Minh come?', 'Vì sao Minh không đến được?'), ['His tram broke down', 'He must stay in bed with flu', 'He is travelling'], 1, L('je dois rester au lit deux jours.', 'je dois rester au lit deux jours.'), { optionsVi: ['Tàu điện của cậu ấy hỏng', 'Cậu ấy phải nằm nghỉ vì cúm', 'Cậu ấy đi xa'] }),
        mcq('w20d04-r-q2', 'reading', 'problems', L('What two solutions does Minh propose?', 'Minh đề xuất hai giải pháp nào?'), ['Nothing', 'Coming anyway', 'Sending homework by email and a friend taking the documents'], 2, L('envoyer mes devoirs par e-mail… un ami peut prendre les documents.', 'envoyer mes devoirs par e-mail… un ami peut prendre les documents.'), { optionsVi: ['Không gì cả', 'Vẫn cứ đến lớp', 'Gửi bài tập qua email và nhờ bạn lấy tài liệu'] }),
        mcq('w20d04-r-q3', 'reading', 'problems', L('Which phrase makes the message polite?', 'Cụm nào làm tin nhắn lịch sự?'), ['Devine quoi', 'Toutes mes excuses', 'Pas de panique'], 1, L('Toutes mes excuses pour cette absence.', 'Toutes mes excuses pour cette absence.')),
      ],
    },
    {
      id: 'w20d04-write', type: 'production', skill: 'writing', minutes: { 45: 14, 60: 18 }, outcomes: ['o-write-excuse'],
      title: L('Writing: your excuse message', 'Viết: tin nhắn xin phép của bạn'),
      steps: [
        info('w20d04-w-plan', L('Plan your message', 'Lên dàn ý cho tin nhắn'), [
          { t: 'table', head: [L('Part', 'Phần'), L('Useful French', 'Tiếng Pháp hữu ích')], rows: [
            [L('The apology', 'Lời xin lỗi'), 'Je m’excuse… / Toutes mes excuses…'],
            [L('The problem', 'Vấn đề'), 'Je suis malade… / Ma machine est en panne… / Je dois…'],
            [L('What you cannot do', 'Điều bạn không làm được'), 'Je ne peux pas venir / finir…'],
            [L('The solution', 'Giải pháp'), 'Est-ce que je peux… ? / Il faut… / Je vais…']] },
        ]),
        { id: 'w20d04-w1', kind: 'write', skill: 'writing',
          prompt: L('You cannot keep an appointment (class, work, a dinner). Write the message (60–80 words): apologise, explain the problem (health or a breakdown), say what you cannot do (pouvoir), what you must do (devoir), and propose a solution.', 'Bạn không thể giữ một cuộc hẹn (lớp học, công việc, bữa tối). Viết tin nhắn (60–80 từ): xin lỗi, giải thích vấn đề (sức khỏe hoặc hỏng hóc), nói điều bạn không làm được (pouvoir), điều bạn phải làm (devoir), và đề xuất giải pháp.'),
          model: 'Bonjour Madame Petit, je m’excuse : je ne peux pas venir au bureau ce matin. Ma voiture est en panne, et je dois attendre à la maison jusqu’à 11 h. Est-ce que je peux travailler de la maison ce matin, et venir l’après-midi ? Toutes mes excuses pour ce problème. Je préviens aussi Thomas. Merci beaucoup, Linh',
          hints: [{ re: "(?<![a-zà-ÿœ])(je m['’]excuse|toutes mes excuses)(?![a-zà-ÿœ])", label: L('An apology.', 'Đã có lời xin lỗi.'), miss: L('Apologise: je m’excuse… / toutes mes excuses…', 'Xin lỗi: je m’excuse… / toutes mes excuses…') },
            { re: '(?<![a-zà-ÿœ])ne (peux|peut) pas(?![a-zà-ÿœ])', label: L('What is impossible.', 'Đã có điều không thể.'), miss: L('Say what you cannot do: je ne peux pas…', 'Nói điều bạn không làm được: je ne peux pas…') },
            { re: '(?<![a-zà-ÿœ])(dois|doit|il faut)(?![a-zà-ÿœ])', label: L('The obligation.', 'Đã có điều bắt buộc.'), miss: L('Say what you must do: je dois…', 'Nói điều bạn phải làm: je dois…') },
            { re: "(?<![a-zà-ÿœ])(est-ce que je peux|je vais)(?![a-zà-ÿœ])", label: L('A solution.', 'Đã có giải pháp.'), miss: L('Propose a solution: est-ce que je peux… ?', 'Đề xuất giải pháp: est-ce que je peux… ?') }],
          checklist: [L('Modal + infinitive, every time.', 'Động từ khuyết thiếu + nguyên mẫu, luôn luôn.'), L('vous and polite forms with a teacher or boss.', 'vous và cách nói lịch sự với giáo viên hoặc sếp.'), L('60 to 80 words.', 'Từ 60 đến 80 từ.')] },
      ],
    },
    {
      id: 'w20d04-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 6, 60: 9 }, outcomes: ['o-modals'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        mcq('w20d04-c1', 'grammar', 'problems', L('Le voisin peut … la machine à laver.', 'Le voisin peut … la machine à laver.'), ['répare', 'réparer', 'réparez'], 1, L('pouvoir + infinitive.', 'pouvoir + động từ nguyên mẫu.')),
        text('w20d04-c2', 'grammar', 'problems', L('Complete with prévenir: Si tu es en retard, ___ -moi !', 'Hoàn thành với prévenir: Si tu es en retard, ___ -moi !'), ['préviens'], L('Imperative like venir: préviens.', 'Mệnh lệnh như venir: préviens.'), { frame: 'Si tu es en retard, ___ -moi !' }),
        mcq('w20d04-c3', 'grammar', 'obligation', L('Review from day 3 — a rule for everyone: … se laver les mains souvent.', 'Ôn ngày 3 — quy tắc cho mọi người: … se laver les mains souvent.'), ['Il faut', 'Il doit', 'On faut'], 0, L('General rule: il faut.', 'Quy tắc chung: il faut.')),
      ],
    },
  ],
};

day.provenance.created = '2026-11-30';

day.provenance.created = '2026-11-30';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-11-30', by: 'Claude (AI acting as French teacher) + automated QA', notes: "Timeline fix: the class meets Monday and Wednesday, so Minh (writing on Tuesday) only misses Wednesday — the model said ce soir et mercredi. dire que (indirect speech, week 30) removed from the model; an emoji distractor and a joke option replaced with real forms; garage and réunion (untaught) removed; two ambiguous modal items got meaning cues. Answers rebalanced." };

require('./_culture')(day);
module.exports = day;
