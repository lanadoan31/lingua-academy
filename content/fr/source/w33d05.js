// Week 33 · Day 5 — Speaking: explaining a word you don’t have; the definitions game. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-vouloirdire', fr: 'vouloir dire', pos: 'expression', ipa: 'vu.lwaʁ diʁ', en: 'to mean', vi: 'có nghĩa là',
    ex: { fr: '« Dépliant » ? Qu’est-ce que ça veut dire ?', en: '“Dépliant”? What does that mean?', vi: '« Dépliant » ư? Từ đó nghĩa là gì?' }, note: L('The everyday way to ask for and give meaning: ça veut dire…', 'Cách thông dụng để hỏi và nói nghĩa: ça veut dire…') },
  { id: 'v-autrement', fr: 'autrement', pos: 'adverb', ipa: 'o.tʁə.mɑ̃', en: 'differently, in another way', vi: 'theo cách khác',
    ex: { fr: 'Tu ne comprends pas ? Je vais le dire autrement.', en: 'You don’t understand? I’ll say it differently.', vi: 'Bạn chưa hiểu à? Tôi sẽ nói theo cách khác.' }, note: null },
  { id: 'v-expression', fr: 'expression', pos: 'noun', gender: 'f', article: 'l’', plural: 'expressions', ipa: 'ɛks.pʁɛ.sjɔ̃', en: 'expression, phrase', vi: 'cách diễn đạt, thành ngữ',
    ex: { fr: '« Ça y est ! » est une expression que les Français disent tous les jours.', en: '“Ça y est!” is an expression the French say every day.', vi: '« Ça y est ! » là một cách diễn đạt mà người Pháp nói hằng ngày.' }, note: null },
  { id: 'v-simple', fr: 'simple', pos: 'adjective', ipa: 'sɛ̃pl', en: 'simple', vi: 'đơn giản',
    ex: { fr: 'Une explication simple est souvent la meilleure.', en: 'A simple explanation is often the best one.', vi: 'Một lời giải thích đơn giản thường là lời giải thích hay nhất.' }, note: L('You met it in aller simple (week 12, the one-way ticket) — here is the everyday adjective.', 'Bạn đã gặp nó trong aller simple (tuần 12, vé một chiều) — đây là tính từ thông dụng.') },
];

const day = {
  ...meta(33, 5, 'b1', L('Speaking: say it another way', 'Nói: diễn đạt theo cách khác')),
  prerequisites: ['fr-b1-w33-d04'],
  outcomes: [
    { id: 'o-periphrase', ...L('Explain a word you don’t have: c’est une chose qui…, c’est quelqu’un dont…, ça veut dire…', 'Giải thích một từ bạn chưa có: c’est une chose qui…, c’est quelqu’un dont…, ça veut dire…') },
    { id: 'o-ask-explain', ...L('Ask for and give explanations politely: Qu’est-ce que ça veut dire ? Comment dit-on… ? Je vais le dire autrement.', 'Hỏi và đưa ra lời giải thích một cách lịch sự: Qu’est-ce que ça veut dire ? Comment dit-on… ? Je vais le dire autrement.') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w33d05-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 5, 60: 7 }, outcomes: ['o-ask-explain'],
      title: L('New words: the unlocking phrases', 'Từ mới: những câu mở khóa'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w33d05-v-match', 'vocabulary', 'explaining', L('Match each phrase with its job.', 'Nối mỗi câu với vai trò của nó.'),
          [['Qu’est-ce que ça veut dire ?', L('asking for a meaning', 'hỏi nghĩa')],
           ['autrement', L('differently', 'theo cách khác')], ['l’expression', L('the phrase, the expression', 'cách diễn đạt')], ['simple', L('simple', 'đơn giản')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w33d05-v-e1', 'vocabulary', 'explaining', L('You forgot the word « clé » in the oral. Best move:', 'Bạn quên từ « clé » trong bài thi nói. Nước đi hay nhất:'), ['Stop and say nothing', 'Explain it: c’est une petite chose dont on a besoin pour ouvrir la porte', 'Say it in English'], 1, L('Describing it — today’s skill. The examiner smiles at this.', 'Lối nói vòng — kỹ năng của hôm nay. Giám khảo sẽ mỉm cười với cách này.'), { optionsVi: ['Dừng lại và im lặng', 'Giải thích: c’est une petite chose dont on a besoin pour ouvrir la porte', 'Nói bằng tiếng Anh'] }),
      ],
    },
    {
      id: 'w33d05-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 8, 60: 11 }, outcomes: ['o-periphrase'],
      title: L('Grammar for interaction: the three-door description', 'Ngữ pháp để giao tiếp: lối nói vòng ba cánh cửa'),
      grammarTopic: { id: 'g-periphrase', level: 'b1', title: L('Describing a missing word with qui, que, dont and ça veut dire', 'Mô tả một từ bị quên bằng qui, que, dont và ça veut dire') },
      steps: [
        info('w33d05-g-i1', L('When a word hides, describe it', 'Khi một từ trốn mất, hãy mô tả nó'), [
          { t: 'objective', text: L('In the oral, a missing word is not a wall — it is a door you open with this week’s grammar. Choose the right relative: c’est une chose QUI ouvre les portes (it does something) · c’est une chose QU’on achète à la boulangerie (you do something to it) · c’est une chose DONT on a besoin le matin (a de-verb) — and close with ça veut dire or autrement.', 'Trong bài thi nói, một từ bị quên không phải bức tường — nó là cánh cửa mà bạn mở bằng ngữ pháp tuần này. Chọn đúng đại từ quan hệ: c’est une chose QUI ouvre les portes (nó làm gì đó) · c’est une chose QU’on achète à la boulangerie (bạn làm gì đó với nó) · c’est une chose DONT on a besoin le matin (động từ đi với de) — và khép lại bằng ça veut dire hoặc autrement.') },
          { t: 'table', head: [L('Pattern', 'Mẫu câu'), L('Example (word: le réveil, week 17)', 'Ví dụ (từ: le réveil, tuần 17)')], rows: [
            ['c’est une chose qui…', 'C’est une chose qui sonne le matin.'],
            ['c’est une chose qu’on…', 'C’est une chose qu’on déteste à sept heures !'],
            ['c’est une chose dont…', 'C’est une chose dont tout le monde a besoin pour être à l’heure.'],
            ['pour les personnes : quelqu’un qui / dont', 'Un boulanger ? C’est quelqu’un dont le travail commence à cinq heures.']] },
          { t: 'mistakes', rows: [
            ['C’est une chose que ouvre la porte.', 'C’est une chose qui ouvre la porte.', L('The thing DOES the action → qui.', 'Vật đó LÀM hành động → qui.')],
            ['C’est une chose qu’on a besoin.', 'C’est une chose dont on a besoin.', L('avoir besoin DE → dont.', 'avoir besoin DE → dont.')]] },
        ]),
        mcq('w33d05-g-e1', 'grammar', 'explaining', L('Une médiathèque ? C’est un endroit … on peut lire et apprendre.', 'Une médiathèque ư? Đó là nơi … người ta có thể đọc và học.'), ['dont', 'où', 'que'], 1, L('A place where → où.', 'Một nơi mà → où.')),
        mcq('w33d05-g-e2', 'grammar', 'explaining', L('Un dictionnaire ? C’est un livre … on a besoin pour trouver le sens des mots.', 'Un dictionnaire ư? Đó là cuốn sách … người ta cần để tìm nghĩa của từ.'), ['qui', 'que', 'dont'], 2, L('avoir besoin DE → dont.', 'avoir besoin DE → dont.')),
        text('w33d05-g-e3', 'grammar', 'explaining', L('Complete: Un professeur ? C’est quelqu’un ___ enseigne.', 'Hoàn thành: Un professeur ư? C’est quelqu’un ___ enseigne.'), ['qui'], L('The person does the action → qui.', 'Người đó làm hành động → qui.'), { frame: 'Un professeur ? C’est quelqu’un ___ enseigne.' }),
        mcq('w33d05-g-e4', 'grammar', 'explaining', L('« Gagner », qu’est-ce que ça … ?', '« Gagner », từ đó … gì?'), ['veut dire', 'va dire', 'peut dire'], 0, L('ça veut dire — the meaning question.', 'ça veut dire — câu hỏi về nghĩa.')),
      ],
    },
    {
      id: 'w33d05-pron', type: 'pronunciation', skill: 'pronunciation', minutes: { 45: 6, 60: 8 }, outcomes: ['o-ask-explain'],
      title: L('Pronunciation: the helpful melody', 'Phát âm: giai điệu thân thiện'),
      steps: [
        info('w33d05-p-i1', L('Explaining has a rhythm', 'Giải thích có nhịp điệu'), [
          { t: 'p', text: L('Say these aloud, slowly, three times: « Qu’est-ce que ça veut dire ? » [kɛs.kə.sa.vø.diʁ] · « Comment dit-on réveil en vietnamien ? » — hear the liaison dit-on [di.tɔ̃], the same waking t as dont-on. Then the explainer’s calm start: « C’est une chose… » [sɛ.tyn.ʃoz] — small pause — « …dont on a besoin. »', 'Đọc to, chậm rãi, ba lần: « Qu’est-ce que ça veut dire ? » [kɛs.kə.sa.vø.diʁ] · « Comment dit-on réveil en vietnamien ? » — nghe âm nối dit-on [di.tɔ̃], cùng chữ t thức dậy như dont-on. Rồi câu mở đầu bình tĩnh của người giải thích: « C’est une chose… » [sɛ.tyn.ʃoz] — ngừng một nhịp — « …dont on a besoin. »') },
        ]),
        mcq('w33d05-p-e1', 'pronunciation', 'explaining', L('Listen. Which liaison do you hear?', 'Nghe. Bạn nghe thấy âm nối nào?'), ['dit-on [di.tɔ̃]', 'dit je [di.ʒə]'], 0, L('Comment dit-on — the t wakes up.', 'Comment dit-on — chữ t thức dậy.'), { audio: 'Comment dit-on « merci » en japonais ?' }),
        dictation('w33d05-p-dict1', 'Je vais le dire autrement, c’est plus simple.', L('The explainer’s favourite sentence.', 'Câu cửa miệng của người giải thích.')),
      ],
    },
    {
      id: 'w33d05-speak', type: 'speaking', skill: 'speaking', minutes: { 45: 20, 60: 26 }, outcomes: ['o-periphrase', 'o-ask-explain'],
      title: L('Speaking: the definitions game', 'Nói: trò chơi định nghĩa'),
      steps: [
        { id: 'w33d05-l-d1', kind: 'dialogue', heading: L('Le jeu des définitions', 'Trò chơi định nghĩa'), context: L('Friday 11 June, at the café. Five days before the written exam, Karim turns revision into a game: describe a word without saying it — the others guess.', 'Thứ sáu, ngày 11 tháng sáu, ở quán cà phê. Năm ngày trước bài thi viết, Karim biến buổi ôn thành trò chơi: mô tả một từ mà không nói ra từ đó — những người khác đoán.'), lines: [
          { sp: 'Karim', fr: 'Le jeu des définitions ! Une minute, un mot, zéro dictionnaire. Moi d’abord : c’est une chose qu’on boit le matin, et sans elle, mon matin est impossible…', en: 'The definitions game! One minute, one word, zero dictionary. Me first: it’s a thing you drink in the morning, and without it, my morning is impossible…', vi: 'Trò chơi định nghĩa! Một phút, một từ, không từ điển. Tôi trước: đó là thứ người ta uống buổi sáng, và không có nó, buổi sáng của tôi là bất khả thi…' },
          { sp: 'Omar', fr: 'Le café ! Trop facile — tu travailles dans un café, Karim. À moi : c’est un dessert dont ma mère a le secret, et personne ne le refuse.', en: 'Coffee! Too easy — you work in a café, Karim. My turn: it’s a dessert my mother has the secret of, and nobody refuses it.', vi: 'Cà phê! Quá dễ — anh làm việc ở quán cà phê mà, Karim. Đến lượt tôi: đó là món tráng miệng mà mẹ tôi giữ bí quyết, và không ai từ chối nó.' },
          { sp: 'Linh', fr: 'Les cornes de gazelle ! Bastien, à toi.', en: 'The cornes de gazelle! Bastien, your turn.', vi: 'Cornes de gazelle! Bastien, đến cậu.' },
          { sp: 'Bastien', fr: 'D’accord : c’est une personne dont le travail est d’expliquer. Quand tu ne comprends pas, elle le dit autrement, avec des exemples.', en: 'All right: it’s a person whose job is to explain. When you don’t understand, she says it differently, with examples.', vi: 'Được: đó là một người mà công việc của họ là giải thích. Khi bạn chưa hiểu, cô ấy nói theo cách khác, với các ví dụ.' },
          { sp: 'Yuki', fr: 'Une professeure ! Comme Mme Dubois. Bon, j’essaie : c’est une expression qu’on dit avant un examen… Attendez, comment dit-on… ah oui : ça veut dire « bon courage », mais avec un mot un peu bizarre.', en: 'A teacher! Like Mme Dubois. OK, my try: it’s an expression you say before an exam… Wait, how do you say… ah yes: it means “good luck”, but with a slightly strange word.', vi: 'Một cô giáo! Như cô Dubois. Được, em thử: đó là một câu người ta nói trước kỳ thi… Khoan, nói thế nào nhỉ… à phải: nó nghĩa là « bon courage », nhưng với một từ hơi kỳ lạ.' },
          { sp: 'Minh', fr: '« Merde » ! Pardon pour le mot — c’est la tradition française ! Et bravo, Yuki : tu as oublié le mot, mais tu as gagné. C’est exactement l’exercice dont on a besoin pour l’oral.', en: '“Merde”! Sorry for the word — it’s the French tradition! And well done, Yuki: you forgot the word, but you won. It’s exactly the exercise we need for the oral.', vi: '« Merde »! Xin lỗi vì từ này — đó là truyền thống Pháp mà! Và hoan hô Yuki: em quên từ, nhưng em đã thắng. Đó đúng là bài tập mà chúng ta cần cho bài thi nói.' }],
          glossary: [['bizarre', L('strange, odd', 'kỳ lạ')], ['Merde !', L('the French “break a leg” before an exam — informal, friends only', 'câu chúc may mắn kiểu Pháp trước kỳ thi — suồng sã, chỉ dùng với bạn bè')]] },
        mcq('w33d05-s-q1', 'listening', 'explaining', L('The rule of Karim’s game:', 'Luật chơi của Karim:'), ['Translate as fast as possible', 'One minute, one word, no dictionary — describe, don’t say it', 'Write definitions'], 1, L('Une minute, un mot, zéro dictionnaire.', 'Một phút, một từ, không từ điển.'), { optionsVi: ['Dịch càng nhanh càng tốt', 'Một phút, một từ, không từ điển — mô tả, không nói ra từ', 'Viết các định nghĩa'] }),
        mcq('w33d05-s-q2', 'listening', 'explaining', L('Why did Yuki win although she forgot the word?', 'Vì sao Yuki thắng dù quên mất từ?'), ['She explained her way through — the oral skill', 'She knew every word', 'She used a dictionary'], 0, L('tu as oublié le mot, mais tu as gagné.', 'em quên từ, nhưng em đã thắng.'), { optionsVi: ['Cô ấy đã giải thích để đi tiếp — kỹ năng của bài thi nói', 'Cô ấy biết mọi từ', 'Cô ấy dùng từ điển'] }),
        { id: 'w33d05-s1', kind: 'speak', skill: 'speaking',
          prompt: L('Your turn in the game. Describe « la bibliothèque » without saying it: one qui sentence, one où or que sentence, one dont sentence.', 'Đến lượt bạn. Mô tả « la bibliothèque » mà không nói ra từ đó: một câu qui, một câu où hoặc que, một câu dont.'),
          question: 'Alors, ton mot secret — décris-le !', reference: 'C’est un endroit qui est très calme. C’est un endroit où on peut lire, étudier et prendre des livres — c’est gratuit. Et cette semaine, c’est l’endroit dont toute la classe a besoin pour réviser !' },
        { id: 'w33d05-s2', kind: 'speak', skill: 'speaking',
          prompt: L('Now a person: describe « le boulanger / la boulangère » with quelqu’un qui… and quelqu’un dont…', 'Giờ là một người: mô tả « le boulanger / la boulangère » với quelqu’un qui… và quelqu’un dont…'),
          question: 'Et ton deuxième mot ? C’est une personne, cette fois.', reference: 'C’est quelqu’un qui travaille très tôt le matin. C’est quelqu’un dont le magasin sent toujours bon. On achète son pain tous les jours — et à Lyon, Marcel, le gagnant du concours, a fait ce travail pendant soixante ans !' },
        { id: 'w33d05-s3', kind: 'speak', skill: 'speaking',
          prompt: L('You are in the oral and the word « réveil » hides. Don’t stop: ask or explain your way through (Comment dit-on… ? / C’est une chose qui…), then finish your sentence.', 'Bạn đang thi nói và từ « réveil » trốn mất. Đừng dừng: hỏi hoặc giải thích để đi tiếp (Comment dit-on… ? / C’est une chose qui…), rồi hoàn thành câu của bạn.'),
          question: 'Décrivez votre matin, s’il vous plaît.', reference: 'Le matin, je me lève à sept heures avec… pardon, j’ai oublié le mot — c’est la petite machine qui sonne le matin… le réveil, merci ! Donc, mon réveil sonne à sept heures, et je me prépare pour le travail.' },
        { id: 'w33d05-s4', kind: 'speak', skill: 'speaking', optional45: true,
          prompt: L('Teach a friend one word of YOUR language: say it, then explain it in French with ça veut dire and autrement.', 'Dạy một người bạn một từ trong ngôn ngữ CỦA BẠN: nói từ đó, rồi giải thích bằng tiếng Pháp với ça veut dire và autrement.'),
          question: 'Apprends-moi un mot de ta langue !', reference: 'Voilà un mot que j’aime : « thương ». Ça veut dire « aimer », mais autrement : c’est l’amour dont on ne parle pas beaucoup — on le montre. Répète après moi : thương !' },
      ],
    },
    {
      id: 'w33d05-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 6, 60: 8 }, outcomes: ['o-periphrase'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        mcq('w33d05-c1', 'grammar', 'explaining', L('Un réveil ? C’est une chose … sonne le matin.', 'Un réveil ư? Đó là thứ … reo vào buổi sáng.'), ['qui', 'que', 'dont'], 0, L('The thing does the action → qui.', 'Vật đó làm hành động → qui.')),
        mcq('w33d05-c2', 'grammar', 'explaining', L('Le courage, c’est la chose … on a tous besoin mercredi !', 'Can đảm là thứ … tất cả chúng ta đều cần vào thứ tư!'), ['que', 'dont', 'qui'], 1, L('avoir besoin de → dont.', 'avoir besoin de → dont.')),
        mcq('w33d05-c3', 'vocabulary', 'explaining', L('« Qu’est-ce que ça veut dire ? » — you are asking for…', '« Qu’est-ce que ça veut dire ? » — bạn đang hỏi về…'), ['the price', 'the time', 'the meaning'], 2, L('ça veut dire = the meaning.', 'ça veut dire = nghĩa.'), { optionsVi: ['giá', 'giờ', 'nghĩa'] }),
      ],
    },
  ],
};

day.provenance.created = '2026-12-01';

day.provenance.created = '2026-12-01';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-12-01', by: 'Claude (AI acting as French teacher) + automated QA', notes: "The patron slip caught here too (tu es le patron → tu travailles dans un café); se servir replaced with avoir besoin in the dictionary definition; quand même, doux, mystère, gratuitement (untaught) rewritten; « Merde ! » kept as the real pre-exam tradition with an explicit informal-register gloss; the s3 reference uses the sanctioned self-correction — it demonstrates the taught repair skill itself (week 26/30 exception); answers rebalanced from 70%." };

require('./_culture')(day);
module.exports = day;
