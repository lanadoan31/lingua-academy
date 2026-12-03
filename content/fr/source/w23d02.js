// Week 23 · Day 2 — Listening and pronunciation: qui, qu’il, qu’elle by ear; the radio quiz « Qui suis-je ? ». AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-emission', fr: 'émission', pos: 'noun', gender: 'f', article: 'l’', plural: 'émissions', ipa: 'e.mi.sjɔ̃', en: 'programme, show (radio, TV)', vi: 'chương trình (phát thanh, truyền hình)',
    ex: { fr: 'C’est une émission que j’écoute tous les matins.', en: 'It’s a programme I listen to every morning.', vi: 'Đó là chương trình tôi nghe mỗi sáng.' }, note: null },
  { id: 'v-chanteur', fr: 'chanteur / chanteuse', pos: 'noun', gender: 'm', article: 'le', plural: 'chanteurs', ipa: 'ʃɑ̃.tœʁ', en: 'singer', vi: 'ca sĩ',
    ex: { fr: 'C’est un chanteur que tout le monde connaît.', en: 'He’s a singer everyone knows.', vi: 'Đó là ca sĩ mà ai cũng biết.' }, note: L('From chanter (week 4); -eur → -euse.', 'Từ chanter (tuần 4); -eur → -euse.') },
  { id: 'v-peintre', fr: 'peintre', pos: 'noun', gender: 'mf', article: 'le', plural: 'peintres', ipa: 'pɛ̃tʁ', en: 'painter (le peintre, la peintre)', vi: 'họa sĩ (le peintre, la peintre)',
    ex: { fr: 'C’est un peintre qui aimait les jardins.', en: 'He’s a painter who loved gardens.', vi: 'Đó là họa sĩ yêu những khu vườn.' }, note: L('un / une peintre.', 'un / une peintre.') },
  { id: 'v-gagnant', fr: 'gagnant / gagnante', pos: 'noun', gender: 'm', article: 'le', plural: 'gagnants', ipa: 'ɡa.ɲɑ̃', en: 'winner', vi: 'người thắng cuộc',
    ex: { fr: 'Le gagnant aura un petit cadeau.', en: 'The winner will get a little present.', vi: 'Người thắng sẽ có một món quà nhỏ.' }, note: L('From gagner (week 13).', 'Từ gagner (tuần 13).') },
  { id: 'v-auditeur', fr: 'auditeur / auditrice', pos: 'noun', gender: 'm', article: 'l’', plural: 'auditeurs', ipa: 'o.di.tœʁ', en: '(radio) listener', vi: 'thính giả',
    ex: { fr: 'Un auditeur téléphone et donne la réponse.', en: 'A listener phones in and gives the answer.', vi: 'Một thính giả gọi điện và đưa ra câu trả lời.' }, note: null },
  { id: 'v-indice', fr: 'indice', pos: 'noun', gender: 'm', article: 'l’', plural: 'indices', ipa: 'ɛ̃.dis', en: 'clue', vi: 'gợi ý, manh mối',
    ex: { fr: 'Un indice : c’est une tour qui est à Paris.', en: 'A clue: it’s a tower that is in Paris.', vi: 'Một gợi ý: đó là tòa tháp ở Paris.' }, note: null },
  { id: 'v-participer', fr: 'participer (à)', pos: 'verb', ipa: 'paʁ.ti.si.pe', en: 'to take part (in)', vi: 'tham gia',
    ex: { fr: 'Vous voulez participer au jeu ? Téléphonez-nous !', en: 'You want to take part in the game? Call us!', vi: 'Bạn muốn tham gia trò chơi? Hãy gọi cho chúng tôi!' }, note: L('participer à + the thing.', 'participer à + sự việc.') },
  { id: 'v-candidat', fr: 'candidat / candidate', pos: 'noun', gender: 'm', article: 'le', plural: 'candidats', ipa: 'kɑ̃.di.da', en: 'contestant, candidate', vi: 'thí sinh, ứng viên',
    ex: { fr: 'Les candidats ont une minute pour répondre.', en: 'The contestants have one minute to answer.', vi: 'Các thí sinh có một phút để trả lời.' }, note: null },
];

const day = {
  ...meta(23, 2, 'a2', L('Who am I? qui and que by ear', 'Tôi là ai? Nghe ra qui và que')),
  prerequisites: ['fr-a2-w23-d01'],
  outcomes: [
    { id: 'o-hear-relatives', ...L('Hear the difference between qui [ki], qu’il [kil], qu’elle [kɛl] and qu’on [kɔ̃].', 'Nghe ra sự khác biệt giữa qui [ki], qu’il [kil], qu’elle [kɛl] và qu’on [kɔ̃].') },
    { id: 'o-quiz', ...L('Follow a radio quiz: clues built with qui and que.', 'Theo dõi trò chơi trên đài: các gợi ý dùng qui và que.') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w23d02-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 5, 60: 7 }, outcomes: ['o-quiz'],
      title: L('New words: on the air', 'Từ mới: trên sóng'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w23d02-v-match', 'vocabulary', 'relatives', L('Match each word with its meaning.', 'Nối mỗi từ với nghĩa của nó.'),
          [['l’émission', L('the programme', 'chương trình')], ['le chanteur', L('the singer', 'ca sĩ')], ['le peintre', L('the painter', 'họa sĩ')],
           ['le gagnant', L('the winner', 'người thắng cuộc')], ['l’indice', L('the clue', 'gợi ý')], ['participer', L('to take part', 'tham gia')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w23d02-v-e1', 'vocabulary', 'relatives', L('À la radio, les personnes qui écoutent sont…', 'Trên đài, những người nghe là…'), ['les auditeurs', 'les candidats', 'les gagnants'], 0, L('un auditeur = the person who listens.', 'un auditeur = người nghe đài.')),
      ],
    },
    {
      id: 'w23d02-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 8, 60: 10 }, outcomes: ['o-hear-relatives'],
      title: L('Grammar: four little sounds', 'Ngữ pháp: bốn âm nho nhỏ'),
      grammarTopic: { id: 'g-relatives-ear', level: 'a2', title: L('qui, qu’il, qu’elle, qu’on in fast speech', 'qui, qu’il, qu’elle, qu’on trong lời nói nhanh') },
      steps: [
        info('w23d02-g-i1', L('[ki], [kil], [kɛl], [kɔ̃]', '[ki], [kil], [kɛl], [kɔ̃]'), [
          { t: 'table', head: [L('You hear', 'Bạn nghe'), L('It is', 'Đó là'), L('Example', 'Ví dụ')], rows: [
            ['[ki]', 'qui', 'un ami qui chante'],
            ['[kil]', 'qu’il', 'la chanson qu’il préfère'],
            ['[kɛl]', 'qu’elle', 'le livre qu’elle lit'],
            ['[kɔ̃]', 'qu’on', 'le café qu’on aime']] },
          { t: 'p', text: L('qu’il, qu’elle and qu’on are just que + a subject, glued by the apostrophe. So [kil] tells you two things at once: the pronoun is que, and the subject is il.', 'qu’il, qu’elle và qu’on chỉ là que + chủ ngữ, dính nhau bằng dấu lược. Vậy [kil] cho bạn biết hai điều cùng lúc: đại từ là que, và chủ ngữ là il.') },
        ]),
        mcq('w23d02-g-e1', 'grammar', 'relatives', L('La chanson … il préfère :', 'Bài hát … cậu ấy thích:'), ['qui', 'qu’', 'que'], 1, L('que + il → qu’il.', 'que + il → qu’il.')),
        text('w23d02-g-e2', 'grammar', 'relatives', L('Complete: C’est le jeu ___ on écoute à 18 h.', 'Hoàn thành: C’est le jeu ___ on écoute à 18 h.'), ['qu’'], L('que + on → qu’on.', 'que + on → qu’on.'), { frame: 'C’est le jeu ___ on écoute à 18 h.' }),
        mcq('w23d02-g-e3', 'grammar', 'relatives', L('C’est une auditrice … téléphone tous les jours.', 'Đó là một thính giả … gọi điện mỗi ngày.'), ['qu’elle', 'que', 'qui'], 2, L('A verb follows → qui.', 'Theo sau là động từ → qui.')),
        mcq('w23d02-g-e4', 'grammar', 'relatives', L('Le cadeau … elle gagnera :', 'Món quà … cô ấy sẽ thắng:'), ['qu’', 'qui', 'quoi'], 0, L('que + elle → qu’elle.', 'que + elle → qu’elle.')),
      ],
    },
    {
      id: 'w23d02-listen', type: 'listening', skill: 'listening', minutes: { 45: 15, 60: 20 }, outcomes: ['o-quiz', 'o-hear-relatives'],
      title: L('Listening: « Qui suis-je ? »', 'Nghe: « Qui suis-je ? »'),
      steps: [
        mcq('w23d02-l-a1', 'listening', 'relatives', L('Quiz 1. Listen to the clue. The answer is…', 'Câu đố 1. Nghe gợi ý. Đáp án là…'), ['La tour Eiffel', 'Le métro', 'Un café'], 0, L('un monument qui est à Paris… que tout le monde connaît.', 'un monument qui est à Paris… que tout le monde connaît.'), { audio: 'Première question : c’est un monument qui est à Paris et que tout le monde connaît. Qui suis-je ?', optionsVi: ['Tháp Eiffel', 'Tàu điện ngầm', 'Một quán cà phê'] }),
        mcq('w23d02-l-a2', 'listening', 'relatives', L('Quiz 2. Listen to the clue. The answer is…', 'Câu đố 2. Nghe gợi ý. Đáp án là…'), ['Le croissant', 'La baguette', 'Le fromage'], 1, L('une chose qu’on mange… longue… de la boulangerie.', 'une chose qu’on mange… dài… từ tiệm bánh.'), { audio: 'Deuxième question : c’est une chose qu’on mange, qui est longue, et qui vient de la boulangerie. Qui suis-je ?', optionsVi: ['Bánh sừng bò', 'Bánh mì baguette', 'Phô mai'] }),
        mcq('w23d02-l-a3', 'listening', 'relatives', L('Quiz 3. Listen to the clue. The answer is…', 'Câu đố 3. Nghe gợi ý. Đáp án là…'), ['Un professeur', 'Un boulanger', 'Une infirmière'], 2, L('une personne qui travaille la nuit dans un hôpital.', 'une personne qui travaille la nuit dans un hôpital.'), { audio: 'Troisième question : c’est une personne qui travaille la nuit dans un hôpital. Qui suis-je ?', optionsVi: ['Một giáo viên', 'Một người làm bánh', 'Một y tá'] }),
        { id: 'w23d02-l-d1', kind: 'dialogue', heading: L('À la radio : le grand jeu', 'Trên đài: trò chơi lớn'), context: L('Wednesday evening. Hugo phones in to the radio quiz — Linh and Minh listen live at the café.', 'Tối thứ tư. Hugo gọi đến trò chơi trên đài — Linh và Minh nghe trực tiếp ở quán cà phê.'), lines: [
          { sp: 'L’animateur', fr: 'Bonsoir ! C’est « Qui suis-je ? », le jeu des auditeurs. Ce soir, le gagnant aura deux places de cinéma ! Notre candidat : Hugo, de Lyon.', en: 'Good evening! This is “Who am I?”, the listeners’ game. Tonight the winner will get two cinema tickets! Our contestant: Hugo, from Lyon.', vi: 'Xin chào! Đây là « Qui suis-je ? », trò chơi của thính giả. Tối nay người thắng sẽ có hai vé xem phim! Thí sinh của chúng ta: Hugo, đến từ Lyon.' },
          { sp: 'L’animateur', fr: 'Premier indice : je suis un écrivain qui est né à Lyon en 1900.', en: 'First clue: I am a writer who was born in Lyon in 1900.', vi: 'Gợi ý thứ nhất: tôi là nhà văn sinh ra ở Lyon năm 1900.' },
          { sp: 'Hugo', fr: 'Un écrivain de Lyon… Je réfléchis… Un deuxième indice, s’il vous plaît !', en: 'A writer from Lyon… I’m thinking… A second clue, please!', vi: 'Một nhà văn ở Lyon… Để tôi nghĩ… Xin gợi ý thứ hai ạ!' },
          { sp: 'L’animateur', fr: 'Deuxième indice : j’ai écrit un petit livre que les enfants et les adultes adorent — l’histoire d’un petit garçon qui vient des étoiles.', en: 'Second clue: I wrote a little book that children and adults love — the story of a little boy who comes from the stars.', vi: 'Gợi ý thứ hai: tôi đã viết một cuốn sách nhỏ mà trẻ em và người lớn đều yêu thích — câu chuyện về một cậu bé đến từ những vì sao.' },
          { sp: 'Hugo', fr: 'Je sais ! C’est Saint-Exupéry ! Et le livre, c’est « Le Petit Prince » — un livre que je connais bien !', en: 'I know! It’s Saint-Exupéry! And the book is “The Little Prince” — a book I know well!', vi: 'Tôi biết rồi! Là Saint-Exupéry! Và cuốn sách là « Hoàng tử bé » — cuốn sách tôi biết rõ!' },
          { sp: 'L’animateur', fr: 'Bonne réponse ! Hugo, vous êtes notre gagnant : deux places de cinéma !', en: 'Right answer! Hugo, you are our winner: two cinema tickets!', vi: 'Chính xác! Hugo, bạn là người thắng cuộc: hai vé xem phim!' },
          { sp: 'Hugo', fr: 'Merci ! Deux places… pour mon propre cinéma, peut-être ?', en: 'Thank you! Two tickets… for my own cinema, maybe?', vi: 'Cảm ơn! Hai vé… cho chính rạp của tôi, biết đâu đấy?' }],
          glossary: [['réfléchir', L('to think it over (like finir)', 'suy nghĩ (chia như finir)')], ['être né', L('to be born (week 14)', 'sinh ra (tuần 14)')], ['Saint-Exupéry', L('Antoine de Saint-Exupéry (1900–1944), author of Le Petit Prince', 'Antoine de Saint-Exupéry (1900–1944), tác giả Hoàng tử bé')]] },
        mcq('w23d02-l-q1', 'listening', 'relatives', L('What will tonight’s winner get?', 'Người thắng tối nay sẽ nhận gì?'), ['Two cinema tickets', 'A book', 'A chocolate egg'], 0, L('le gagnant aura deux places de cinéma.', 'le gagnant aura deux places de cinéma.'), { optionsVi: ['Hai vé xem phim', 'Một cuốn sách', 'Một quả trứng sô-cô-la'] }),
        mcq('w23d02-l-q2', 'listening', 'relatives', L('« Un écrivain qui est né à Lyon en 1900 » — who is it?', '« Un écrivain qui est né à Lyon en 1900 » — là ai?'), ['Hugo', 'Saint-Exupéry', 'The host'], 1, L('Saint-Exupéry, author of Le Petit Prince.', 'Saint-Exupéry, tác giả Hoàng tử bé.'), { optionsVi: ['Hugo', 'Saint-Exupéry', 'Người dẫn chương trình'] }),
        mcq('w23d02-l-q3', 'listening', 'relatives', L('« Un petit livre que les enfants adorent » — que replaces…', '« Un petit livre que les enfants adorent » — que thay thế…'), ['the children', 'the writer', 'the book'], 2, L('The children adore the book → que = the book (object).', 'Trẻ em yêu thích cuốn sách → que = cuốn sách (tân ngữ).'), { optionsVi: ['trẻ em', 'nhà văn', 'cuốn sách'] }),
        mcq('w23d02-l-q4', 'listening', 'relatives', L('Why does Hugo laugh about the prize?', 'Vì sao Hugo buồn cười về giải thưởng?'), ['He never goes to the cinema', 'He works in a cinema', 'He wanted a book'], 1, L('Two tickets… for the cinema where he sells tickets himself!', 'Hai vé… cho chính rạp phim nơi cậu ấy bán vé!'), { optionsVi: ['Cậu ấy không bao giờ đi xem phim', 'Cậu ấy làm việc ở rạp phim', 'Cậu ấy muốn một cuốn sách'] }),
        dictation('w23d02-l-dict1', 'C’est un livre que tout le monde connaît.', L('que + tout le monde + connaît.', 'que + tout le monde + connaît.')),
      ],
    },
    {
      id: 'w23d02-pron', type: 'pronunciation', skill: 'pronunciation', minutes: { 45: 7, 60: 9 }, outcomes: ['o-hear-relatives'],
      title: L('Pronunciation: qui, qu’il, qu’elle', 'Phát âm: qui, qu’il, qu’elle'),
      steps: [
        info('w23d02-p-i1', L('One k, four doors', 'Một âm k, bốn cánh cửa'), [
          { t: 'p', text: L('Say the ladder: qui chante [ki] · qu’il chante [kil] · qu’elle chante [kɛl] · qu’on chante [kɔ̃]. Keep the k crisp; the vowel after it tells your listener everything.', 'Đọc chuỗi: qui chante [ki] · qu’il chante [kil] · qu’elle chante [kɛl] · qu’on chante [kɔ̃]. Giữ âm k gọn; nguyên âm phía sau nói cho người nghe tất cả.') },
          { t: 'tip', text: L('Before a vowel, qui keeps its i but links smoothly: qui‿aime [ki.ɛm] — do not say [kɛm] !', 'Trước nguyên âm, qui giữ chữ i và nối mượt: qui‿aime [ki.ɛm] — đừng đọc thành [kɛm]!') },
        ]),
        mcq('w23d02-p-e1', 'pronunciation', 'relatives', L('Listen. What do you hear?', 'Nghe. Bạn nghe thấy gì?'), ['qu’elle adore', 'qui adore'], 0, L('[kɛl]: qu’elle.', '[kɛl]: qu’elle.'), { audio: 'C’est une chanson qu’elle adore.' }),
        mcq('w23d02-p-e2', 'pronunciation', 'relatives', L('Listen. What do you hear?', 'Nghe. Bạn nghe thấy gì?'), ['qui aime', 'qu’on aime'], 1, L('[kɔ̃]: qu’on.', '[kɔ̃]: qu’on.'), { audio: 'Voici le café qu’on aime.' }),
        mcq('w23d02-p-e3', 'pronunciation', 'relatives', L('Listen. What do you hear?', 'Nghe. Bạn nghe thấy gì?'), ['qui préfère', 'qu’il préfère'], 1, L('[kil]: qu’il.', '[kil]: qu’il.'), { audio: 'C’est le gâteau qu’il préfère.' }),
        dictation('w23d02-p-dict1', 'C’est une émission que les auditeurs adorent.', L('que + les auditeurs + adorent.', 'que + les auditeurs + adorent.')),
      ],
    },
    {
      id: 'w23d02-produce', type: 'production', skill: 'speaking', minutes: { 45: 5, 60: 7 }, outcomes: ['o-quiz'],
      title: L('Speaking: you are the host', 'Nói: bạn là người dẫn chương trình'),
      steps: [
        { id: 'w23d02-s1', kind: 'speak', skill: 'speaking',
          prompt: L('Be the radio host: give two clues for a famous person or thing — one with qui, one with que — then reveal the answer.', 'Hãy làm người dẫn chương trình: đưa hai gợi ý về một người hoặc vật nổi tiếng — một với qui, một với que — rồi công bố đáp án.'),
          question: 'À vous ! Premier indice ?', reference: 'Premier indice : c’est une chose qui monte et qui descend toute la journée. Deuxième indice : c’est une chose que les touristes de Paris adorent… C’est l’ascenseur de la tour Eiffel !' },
        { id: 'w23d02-s2', kind: 'speak', skill: 'speaking', optional45: true,
          prompt: L('Answer the host’s riddle aloud, in a full sentence with que.', 'Trả lời to câu đố của người dẫn, bằng câu đầy đủ với que.'),
          question: 'C’est un plat vietnamien qu’on mange très chaud, le matin ou le soir… Qui suis-je ?', reference: 'C’est le phở ! Un plat que j’adore et que je fais le dimanche — enfin… un plat que ma grand-mère fait mieux que moi.' },
      ],
    },
    {
      id: 'w23d02-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 5, 60: 7 }, outcomes: ['o-hear-relatives'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        mcq('w23d02-c1', 'grammar', 'future', L('Review from week 22: Le gagnant … deux places de cinéma. (avoir, futur simple)', 'Ôn tuần 22: Le gagnant … deux places de cinéma. (avoir, futur simple)'), ['a', 'aura', 'avait'], 1, L('The prize is still to come: il aura.', 'Giải thưởng còn ở phía trước: il aura.')),
        text('w23d02-c2', 'grammar', 'relatives', L('Complete: C’est une émission ___ pose des questions aux auditeurs.', 'Hoàn thành: C’est une émission ___ pose des questions aux auditeurs.'), ['qui'], L('A verb follows → qui.', 'Theo sau là động từ → qui.'), { frame: 'C’est une émission ___ pose des questions aux auditeurs.' }),
        mcq('w23d02-c3', 'grammar', 'comparisons', L('Review from week 18: C’est l’écrivain le … célèbre de Lyon.', 'Ôn tuần 18: C’est l’écrivain le … célèbre de Lyon.'), ['plus', 'moins', 'aussi'], 0, L('le plus célèbre = the most famous.', 'le plus célèbre = nổi tiếng nhất.')),
      ],
    },
  ],
};

day.provenance.created = '2026-11-30';

day.provenance.created = '2026-11-30';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-11-30', by: 'Claude (AI acting as French teacher) + automated QA', notes: "Saint-Exupéry facts verified (born Lyon, 29 June 1900; Le Petit Prince). herbes (untaught) removed from a riddle; a tour-Eiffel self-correction cleaned from a reference answer; the auditeur explanation rewritten. Exupéry was already in the allow list; họa (họa sĩ) added for the Vietnamese spellchecker." };

require('./_culture')(day);
module.exports = day;
