// Week 30 · Day 1 — New grammar and vocabulary: indirect speech (dire que, demander si); the telephone game. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-secret', fr: 'secret', pos: 'noun', gender: 'm', article: 'le', plural: 'secrets', ipa: 'sə.kʁɛ', en: 'secret', vi: 'bí mật',
    ex: { fr: 'Un secret voyage toujours trop vite.', en: 'A secret always travels too fast.', vi: 'Một bí mật luôn lan đi quá nhanh.' }, note: L('Also an adjective: un jardin secret.', 'Cũng là tính từ: un jardin secret.') },
  { id: 'v-chuchoter', fr: 'chuchoter', pos: 'verb', ipa: 'ʃy.ʃɔ.te', en: 'to whisper', vi: 'thì thầm',
    ex: { fr: 'Chuchotez la phrase à l’oreille du voisin !', en: 'Whisper the sentence into your neighbour’s ear!', vi: 'Hãy thì thầm câu đó vào tai người bên cạnh!' }, note: L('Listen to the word — it whispers by itself.', 'Hãy nghe từ này — nó tự thì thầm.') },
  { id: 'v-rumeur', fr: 'rumeur', pos: 'noun', gender: 'f', article: 'la', plural: 'rumeurs', ipa: 'ʁy.mœʁ', en: 'rumour', vi: 'tin đồn',
    ex: { fr: 'La rumeur dit que Karim a douze frères !', en: 'Rumour says Karim has twelve brothers!', vi: 'Tin đồn nói rằng Karim có mười hai anh em trai!' }, note: null },
  { id: 'v-exact', fr: 'exact / exacte', pos: 'adjective', ipa: 'ɛɡ.zakt', en: 'exact, accurate', vi: 'chính xác',
    ex: { fr: 'Rapporter un message, c’est rester exact.', en: 'Reporting a message means staying accurate.', vi: 'Truyền đạt một tin nhắn nghĩa là giữ cho chính xác.' }, note: L('You know its adverb: exactement (week 25).', 'Bạn đã biết trạng từ của nó: exactement (tuần 25).') },
  { id: 'v-mystere', fr: 'mystère', pos: 'noun', gender: 'm', article: 'le', plural: 'mystères', ipa: 'mis.tɛʁ', en: 'mystery', vi: 'điều bí ẩn',
    ex: { fr: 'Qui a changé la phrase ? Mystère !', en: 'Who changed the sentence? Mystery!', vi: 'Ai đã đổi câu nói? Bí ẩn!' }, note: null },
  { id: 'v-mot-a-mot', fr: 'mot à mot', pos: 'phrase', ipa: 'mo.t‿a.mo', en: 'word for word', vi: 'từng từ một',
    ex: { fr: 'Répétez le message mot à mot.', en: 'Repeat the message word for word.', vi: 'Hãy nhắc lại tin nhắn từng từ một.' }, note: null },
];

const day = {
  ...meta(30, 1, 'b1', L('He says that…: reporting words', 'Anh ấy nói rằng…: truyền đạt lời nói')),
  prerequisites: ['fr-b1-w29-d06'],
  outcomes: [
    { id: 'o-dire-que', ...L('Report statements with dire que: « Je suis fatigué » → Il dit qu’il est fatigué (watch the pronouns!).', 'Truyền đạt câu kể với dire que: « Je suis fatigué » → Il dit qu’il est fatigué (chú ý đại từ!).') },
    { id: 'o-demander-si', ...L('Report yes/no questions with demander si: « Tu viens ? » → Elle demande si tu viens.', 'Truyền đạt câu hỏi có/không với demander si: « Tu viens ? » → Elle demande si tu viens.') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w30d01-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 6, 60: 8 }, outcomes: ['o-dire-que'],
      title: L('New words: whispers and rumours', 'Từ mới: lời thì thầm và tin đồn'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w30d01-v-match', 'vocabulary', 'reported-speech', L('Match each word with its meaning.', 'Nối mỗi từ với nghĩa của nó.'),
          [['le secret', L('the secret', 'bí mật')], ['chuchoter', L('to whisper', 'thì thầm')], ['la rumeur', L('the rumour', 'tin đồn')],
           ['exact', L('accurate', 'chính xác')], ['le mystère', L('the mystery', 'điều bí ẩn')], ['mot à mot', L('word for word', 'từng từ một')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w30d01-v-e1', 'vocabulary', 'reported-speech', L('Parler très doucement, à l’oreille, c’est…', 'Nói rất khẽ, vào tai, là…'), ['chuchoter', 'annoncer', 'traduire'], 0, L('chuchoter — the game’s only rule.', 'chuchoter — luật duy nhất của trò chơi.')),
      ],
    },
    {
      id: 'w30d01-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 15, 60: 19 }, outcomes: ['o-dire-que', 'o-demander-si'],
      title: L('Grammar: carrying words without breaking them', 'Ngữ pháp: mang lời nói đi mà không làm vỡ'),
      grammarTopic: { id: 'g-discours-indirect', level: 'b1', title: L('Indirect speech: dire que, demander si', 'Câu gián tiếp: dire que, demander si') },
      steps: [
        info('w30d01-g-i1', L('From quotes to que', 'Từ ngoặc kép đến que'), [
          { t: 'objective', text: L('Until now you quoted people: Karim dit : « Je suis fatigué. » Today you carry their words inside your own sentence — no quotes, no colon, just que or si.', 'Đến nay bạn trích lời người khác: Karim dit : « Je suis fatigué. » Hôm nay bạn mang lời họ vào trong câu của chính mình — không ngoặc kép, không hai chấm, chỉ cần que hoặc si.') },
          { t: 'table', head: [L('Direct', 'Trực tiếp'), L('Reported', 'Gián tiếp'), L('Watch', 'Chú ý')], rows: [
            ['« Je suis fatigué. »', 'Il dit qu’il est fatigué.', L('je → il; que + il → qu’il', 'je → il; que + il → qu’il')],
            ['« Nous arrivons demain. »', 'Ils disent qu’ils arrivent demain.', L('nous → ils', 'nous → ils')],
            ['« Tu viens ce soir ? »', 'Elle demande si tu viens ce soir.', L('a yes/no question → si', 'câu hỏi có/không → si')],
            ['« Vous avez mon dossier ? »', 'Il demande si nous avons son dossier.', L('vous → nous; mon → son', 'vous → nous; mon → son')]] },
          { t: 'p', text: L('With a present reporting verb (dit, demande, répond), the inside tense does not change. The pronouns and possessives DO change: everyone is seen from the reporter’s side. And no question mark survives: Elle demande si tu viens.', 'Với động từ tường thuật ở hiện tại (dit, demande, répond), thì của câu bên trong không đổi. Đại từ và sở hữu thì ĐỔI: mọi người được nhìn từ phía người kể. Và dấu chấm hỏi không sống sót: Elle demande si tu viens.') },
          { t: 'mistakes', rows: [
            ['Il dit que « je suis fatigué ».', 'Il dit qu’il est fatigué.', L('que OR quotes — never both.', 'que HOẶC ngoặc kép — không bao giờ cả hai.')],
            ['Elle demande que tu viens.', 'Elle demande si tu viens.', L('A yes/no question is reported with si.', 'Câu hỏi có/không được tường thuật bằng si.')],
            ['Il demande si tu viens ?', 'Il demande si tu viens.', L('The question mark stays in the direct version.', 'Dấu chấm hỏi ở lại với câu trực tiếp.')]] },
        ]),
        mcq('w30d01-g-e1', 'grammar', 'reported-speech', L('« Je suis occupé. » → Karim dit …', '« Je suis occupé. » → Karim dit …'), ['qu’il est occupé.', 'que je suis occupé.', 'qu’il était occupé.'], 0, L('je → il; present reporting keeps the tense.', 'je → il; tường thuật ở hiện tại giữ nguyên thì.')),
        text('w30d01-g-e2', 'grammar', 'reported-speech', L('Complete: « Tu viens ce soir ? » → Léa demande ___ tu viens ce soir.', 'Hoàn thành: « Tu viens ce soir ? » → Léa demande ___ tu viens ce soir.'), ['si'], L('Yes/no question → si.', 'Câu hỏi có/không → si.'), { frame: '« Tu viens ce soir ? » → Léa demande ___ tu viens ce soir.' }),
        mcq('w30d01-g-e3', 'grammar', 'reported-speech', L('« Nous avons les résultats. » → Ils disent…', '« Nous avons les résultats. » → Ils disent…'), ['que nous avons les résultats.', 'qu’ils ont les résultats.', 'si ils ont les résultats.'], 1, L('nous → ils: the reporter’s point of view.', 'nous → ils: góc nhìn của người kể.')),
        mcq('w30d01-g-e4', 'grammar', 'reported-speech', L('« Il arrive ? » → Elle demande …', '« Il arrive ? » → Elle demande …'), ['si il arrive.', 's’il arrive.', 'qu’il arrive.'], 1, L('si + il → s’il (week 28’s rule, back again).', 'si + il → s’il (quy tắc tuần 28, quay lại).')),
        text('w30d01-g-e5', 'grammar', 'reported-speech', L('Complete with the right pronoun: « Mon chat joue du piano. » → Mei dit que ___ chat joue du piano.', 'Hoàn thành với từ đúng: « Mon chat joue du piano. » → Mei dit que ___ chat joue du piano.'), ['son'], L('mon → son: seen from outside.', 'mon → son: nhìn từ bên ngoài.'), { frame: '« Mon chat joue du piano. » → Mei dit que ___ chat joue du piano.' }),
        order('w30d01-g-e6', 'grammar', 'reported-speech', L('Put the words in order: “Hugo says that the film is excellent.”', 'Sắp xếp các từ: “Hugo nói rằng bộ phim rất xuất sắc.”'),
          ['Hugo', 'dit', 'que', 'le', 'film', 'est', 'excellent'], L('dit que + the sentence, unchanged tense.', 'dit que + câu nói, giữ nguyên thì.'), ['film', 'Hugo', 'est', 'que', 'le', 'dit', 'excellent']),
        mcq('w30d01-g-e7', 'grammar', 'reported-speech', L('Quelle phrase est correcte ?', 'Câu nào đúng?'), ['Sofia demande que tu es prêt.', 'Sofia demande si tu es prêt.', 'Sofia demande si tu es prêt ?'], 1, L('si, and no question mark.', 'si, và không có dấu chấm hỏi.')),
        text('w30d01-g-e8', 'grammar', 'reported-speech', L('Report it: « Je ne mange pas de viande. » → Paul dit qu’il ne ___ pas de viande.', 'Tường thuật: « Je ne mange pas de viande. » → Paul dit qu’il ne ___ pas de viande.'), ['mange'], L('The tense stays; only the person changes.', 'Thì giữ nguyên; chỉ ngôi thay đổi.'), { frame: '« Je ne mange pas de viande. » → Paul dit qu’il ne ___ pas de viande.' }),
      ],
    },
    {
      id: 'w30d01-listen', type: 'listening', skill: 'listening', minutes: { 45: 12, 60: 16 }, outcomes: ['o-dire-que'],
      title: L('Listening: the telephone game', 'Nghe: trò chơi điện thoại'),
      steps: [
        { id: 'w30d01-l-d1', kind: 'dialogue', heading: L('Le jeu du téléphone', 'Trò chơi điện thoại'), context: L('Tuesday 18 May — class moved from Monday, which was Pentecôte. Mme Dubois starts with a whispering game.', 'Thứ ba, ngày 18 tháng năm — buổi học dời từ thứ hai, vì đó là lễ Pentecôte. Cô Dubois mở đầu bằng một trò chơi thì thầm.'), lines: [
          { sp: 'Mme Dubois', fr: 'Pas de classe hier — c’était la Pentecôte. Alors ce soir, deux heures et un jeu : le jeu du téléphone ! Je chuchote une phrase à Sofia, elle la chuchote à Minh, et le message voyage. Règle unique : mot à mot !', en: 'No class yesterday — it was Pentecost. So tonight, two hours and a game: the telephone game! I whisper a sentence to Sofia, she whispers it to Minh, and the message travels. Only rule: word for word!', vi: 'Hôm qua không có lớp — là lễ Pentecôte. Nên tối nay, hai tiếng và một trò chơi: trò chơi điện thoại! Cô thì thầm một câu cho Sofia, Sofia thì thầm cho Minh, và tin nhắn du hành. Luật duy nhất: từng từ một!' },
          { sp: 'Sofia', fr: '(Elle écoute, puis chuchote à Minh.) À toi !', en: '(She listens, then whispers to Minh.) Your turn!', vi: '(Cô ấy nghe, rồi thì thầm cho Minh.) Đến lượt cậu!' },
          { sp: 'Anna', fr: 'Et moi, je suis la dernière. Alors : Minh dit que Karim a douze frères !', en: 'And I am last. So: Minh says that Karim has twelve brothers!', vi: 'Còn tôi là người cuối. Vậy: Minh nói rằng Karim có mười hai anh em trai!' },
          { sp: 'Mme Dubois', fr: 'Bravo, tout est faux ! Ma phrase était : « Karim adore les fraises. » La rumeur est née en trente secondes.', en: 'Bravo, everything is wrong! My sentence was: “Karim loves strawberries.” The rumour was born in thirty seconds.', vi: 'Hoan hô, sai hết cả rồi! Câu của cô là: « Karim adore les fraises. » Tin đồn ra đời trong ba mươi giây.', },
          { sp: 'Minh', fr: 'Ce n’est pas ma faute ! Sofia parle trop doucement. Elle demande toujours si je comprends — et je dis toujours oui…', en: 'It’s not my fault! Sofia speaks too softly. She always asks if I understand — and I always say yes…', vi: 'Không phải lỗi của em! Sofia nói khẽ quá. Cậu ấy luôn hỏi liệu em có hiểu không — và em luôn nói có…' },
          { sp: 'Mme Dubois', fr: 'Et voilà la leçon du jour. Pour rapporter les mots des autres, le français a deux outils : il dit QUE…, elle demande SI… Restez exacts — sinon, mystère et rumeurs !', en: 'And there is today’s lesson. To report other people’s words, French has two tools: il dit QUE…, elle demande SI… Stay accurate — otherwise, mystery and rumours!', vi: 'Và đó là bài học hôm nay. Để truyền đạt lời người khác, tiếng Pháp có hai công cụ: il dit QUE…, elle demande SI… Hãy chính xác — nếu không thì bí ẩn và tin đồn!' }],
          glossary: [['la Pentecôte', L('Pentecost — the Monday after is a public holiday in France', 'lễ Pentecôte — thứ hai sau đó là ngày nghỉ lễ ở Pháp')], ['la faute', L('the fault (week 24: c’est ma faute)', 'lỗi (tuần 24: c’est ma faute)')]] },
        mcq('w30d01-l-q1', 'listening', 'reported-speech', L('Why was there no class on Monday?', 'Vì sao thứ hai không có lớp?'), ['Mme Dubois was ill', 'It was Pentecost, a public holiday', 'The room was closed'], 1, L('c’était la Pentecôte.', 'c’était la Pentecôte.'), { optionsVi: ['Cô Dubois ốm', 'Đó là lễ Pentecôte, ngày nghỉ lễ', 'Phòng học đóng cửa'] }),
        mcq('w30d01-l-q2', 'listening', 'reported-speech', L('What was the original sentence?', 'Câu gốc là gì?'), ['Karim a douze frères', 'Karim adore les fraises', 'Karim arrive en retard'], 1, L('Ma phrase était : « Karim adore les fraises. »', 'Ma phrase était : « Karim adore les fraises. »'), { optionsVi: ['Karim có mười hai anh em trai', 'Karim mê dâu tây', 'Karim đến trễ'] }),
        mcq('w30d01-l-q3', 'listening', 'reported-speech', L('« Elle demande toujours si je comprends » — in direct words, Sofia says:', '« Elle demande toujours si je comprends » — nói trực tiếp, Sofia hỏi:'), ['« Tu comprends ? »', '« Je comprends ? »', '« Comprends ! »'], 0, L('demander si ← a yes/no question.', 'demander si ← một câu hỏi có/không.')),
        mcq('w30d01-l-q4', 'listening', 'reported-speech', L('What are the two tools of the day?', 'Hai công cụ của ngày hôm nay là gì?'), ['dire que and demander si', 'y and en', 'grâce à and à cause de'], 0, L('il dit QUE…, elle demande SI…', 'il dit QUE…, elle demande SI…'), { optionsVi: ['dire que và demander si', 'y và en', 'grâce à và à cause de'] }),
        dictation('w30d01-l-dict1', 'Minh dit que Karim adore les fraises.', L('The sentence, finally accurate.', 'Câu nói, cuối cùng cũng chính xác.')),
      ],
    },
    {
      id: 'w30d01-produce', type: 'production', skill: 'writing', minutes: { 45: 7, 60: 9 }, outcomes: ['o-dire-que', 'o-demander-si'],
      title: L('Writing and speaking: the accurate reporter', 'Viết và nói: người đưa tin chính xác'),
      steps: [
        { id: 'w30d01-w1', kind: 'write', skill: 'writing',
          prompt: L('Report these four lines in writing: « Je suis très contente. » (Linh) · « Nous avons un examen en juin. » (les étudiants) · « Tu dors assez ? » (ma mère) · « Vous aimez Lyon ? » (le journaliste → à moi).', 'Tường thuật bốn câu sau: « Je suis très contente. » (Linh) · « Nous avons un examen en juin. » (các học viên) · « Tu dors assez ? » (mẹ tôi) · « Vous aimez Lyon ? » (nhà báo → hỏi tôi).'),
          model: 'Linh dit qu’elle est très contente. Les étudiants disent qu’ils ont un examen en juin. Ma mère demande si je dors assez. Et le journaliste demande si j’aime Lyon.',
          hints: [{ re: "(?<![a-zà-ÿœ])(dit|disent) qu(e |[’\\x27])", label: L('dire que for statements.', 'Đã có dire que cho câu kể.'), miss: L('Report the statements: elle dit que…', 'Tường thuật câu kể: elle dit que…') },
            { re: "(?<![a-zà-ÿœ])demande (si|s[’\\x27])(?![a-zà-ÿœ])", label: L('demander si for questions.', 'Đã có demander si cho câu hỏi.'), miss: L('Report the questions: elle demande si…', 'Tường thuật câu hỏi: elle demande si…') }],
          checklist: [L('Pronouns and possessives shift to your point of view.', 'Đại từ và sở hữu đổi theo góc nhìn của bạn.'), L('No quotes, no question marks.', 'Không ngoặc kép, không dấu chấm hỏi.')] },
        { id: 'w30d01-s1', kind: 'speak', skill: 'speaking', optional45: true,
          prompt: L('Play reporter aloud: repeat the last three things people said to you today — il dit que…, elle demande si…', 'Làm phóng viên: nhắc lại to ba điều gần nhất người khác nói với bạn hôm nay — il dit que…, elle demande si…'),
          question: 'Alors, qu’est-ce qu’on t’a dit aujourd’hui ?', reference: 'Ma voisine dit que le printemps est très beau cette année. Mon ami demande si je suis libre samedi. Et ma mère demande si je mange bien — elle le demande tous les jours !' },
      ],
    },
    {
      id: 'w30d01-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 5, 60: 8 }, outcomes: ['o-demander-si'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        mcq('w30d01-c1', 'grammar', 'reported-speech', L('« Vous avez des cerises ? » → Elle demande…', '« Vous avez des cerises ? » → Elle demande…'), ['si nous avons des cerises.', 'que nous avons des cerises.', 'si vous avez des cerises ?'], 0, L('si + the pronoun shift, no question mark.', 'si + đổi ngôi, không dấu chấm hỏi.')),
        text('w30d01-c2', 'grammar', 'reported-speech', L('Complete: « Il est midi. » → Karim dit ___ est midi.', 'Hoàn thành: « Il est midi. » → Karim dit ___ est midi.'), ['qu’il', 'qu il'], L('que + il → qu’il.', 'que + il → qu’il.'), { frame: '« Il est midi. » → Karim dit ___ est midi.' }),
        mcq('w30d01-c3', 'grammar', 'quantities', L('Review from week 29: Des rumeurs ? Il y … a toujours trop !', 'Ôn tuần 29: Des rumeurs ? Il y … a toujours trop !'), ['en', 'y', 'les'], 0, L('il y en a trop.', 'il y en a trop.')),
      ],
    },
  ],
};

day.provenance.created = '2026-12-01';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-12-01', by: 'Claude (AI acting as French teacher) + automated QA', notes: "magnifique and catastrophe (both caught before as untaught) removed from the teacher's line and a reference; a broken hint regex (its lookahead rejected qu'elle) fixed — the QA model-passes-hints rule caught it. The game scene explains in-story why Monday's class moved (Pentecôte, a real 2027 holiday). Pronoun shift (je → il, mon → son) is the day's tested core; tenses stay with present frames." };

require('./_culture')(day);
module.exports = day;
