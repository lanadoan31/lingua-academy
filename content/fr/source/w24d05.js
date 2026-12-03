// Week 24 · Day 5 — Speaking: a whole conversation with a stranger; tu or vous; the language café. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-se-presenter', fr: 'se présenter', pos: 'verb', ipa: 'sə pʁe.zɑ̃.te', en: 'to introduce oneself', vi: 'tự giới thiệu',
    ex: { fr: 'Je me présente : Linh, de Hanoï.', en: 'Let me introduce myself: Linh, from Hanoi.', vi: 'Tôi xin tự giới thiệu: Linh, đến từ Hà Nội.' }, note: L('Reflexive — you met présenter (someone) in week 1.', 'Phản thân — bạn đã gặp présenter (ai đó) ở tuần 1.') },
  { id: 'v-faire-connaissance', fr: 'faire connaissance', pos: 'phrase', ipa: 'fɛʁ kɔ.nɛ.sɑ̃s', en: 'to get to know each other', vi: 'làm quen',
    ex: { fr: 'On a fait connaissance au café des langues.', en: 'We got to know each other at the language café.', vi: 'Chúng tôi làm quen ở quán cà phê ngôn ngữ.' }, note: L('From connaître (this unit’s week 23).', 'Từ connaître (tuần 23).') },
  { id: 'v-tutoyer', fr: 'tutoyer', pos: 'verb', ipa: 'ty.twa.je', en: 'to say tu (to someone)', vi: 'xưng hô thân mật (dùng tu)',
    ex: { fr: 'On peut se tutoyer ?', en: 'Shall we say tu to each other?', vi: 'Mình xưng hô thân mật nhé?' }, note: L('The magic question that turns vous into tu.', 'Câu hỏi màu nhiệm biến vous thành tu.') },
  { id: 'v-vouvoyer', fr: 'vouvoyer', pos: 'verb', ipa: 'vu.vwa.je', en: 'to say vous (to someone)', vi: 'xưng hô trang trọng (dùng vous)',
    ex: { fr: 'Je vouvoie toujours Mme Dubois.', en: 'I always say vous to Mme Dubois.', vi: 'Tôi luôn dùng vous với cô Dubois.' }, note: null },
  { id: 'v-oser', fr: 'oser', pos: 'verb', ipa: 'o.ze', en: 'to dare', vi: 'dám',
    ex: { fr: 'Ose parler ! Les fautes ne sont pas graves.', en: 'Dare to speak! Mistakes are not serious.', vi: 'Hãy mạnh dạn nói! Lỗi sai không nghiêm trọng đâu.' }, note: L('oser + infinitive: j’ose demander.', 'oser + nguyên mẫu: j’ose demander.') },
  { id: 'v-hesiter', fr: 'hésiter', pos: 'verb', ipa: 'e.zi.te', en: 'to hesitate', vi: 'ngập ngừng, do dự',
    ex: { fr: 'N’hésite pas à poser des questions.', en: 'Don’t hesitate to ask questions.', vi: 'Đừng ngại đặt câu hỏi.' }, note: L('hésiter à + infinitive.', 'hésiter à + nguyên mẫu.') },
  { id: 'v-poli', fr: 'poli / polie', pos: 'adjective', ipa: 'pɔ.li', en: 'polite', vi: 'lịch sự',
    ex: { fr: 'Avec un adulte inconnu, vous est plus poli.', en: 'With an unknown adult, vous is more polite.', vi: 'Với người lớn chưa quen, dùng vous lịch sự hơn.' }, note: L('inconnu = unknown; the opposite of connu (connaître).', 'inconnu = chưa quen biết; trái nghĩa với connu (connaître).') },
  { id: 'v-progres', fr: 'faire des progrès', pos: 'phrase', ipa: 'fɛʁ de pʁɔ.ɡʁɛ', en: 'to make progress', vi: 'tiến bộ',
    ex: { fr: 'Tu as fait des progrès incroyables cette année !', en: 'You have made incredible progress this year!', vi: 'Năm nay bạn đã tiến bộ vượt bậc!' }, note: L('le progrès — with the accent and the silent s.', 'le progrès — có dấu sắc và chữ s câm.') },
];

const day = {
  ...meta(24, 5, 'a2', L('Two minutes with a stranger: the full conversation', 'Hai phút với người lạ: cuộc trò chuyện trọn vẹn')),
  prerequisites: ['fr-a2-w24-d04'],
  outcomes: [
    { id: 'o-full-conversation', ...L('Hold a whole first conversation: introduce yourself, ask, react, tell, plan, close.', 'Giữ trọn một cuộc trò chuyện đầu tiên: tự giới thiệu, hỏi, hưởng ứng, kể, lên kế hoạch, kết thúc.') },
    { id: 'o-tu-vous', ...L('Choose tu or vous — and switch politely with On peut se tutoyer ?', 'Chọn tu hay vous — và chuyển đổi lịch sự với On peut se tutoyer ?') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w24d05-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 6, 60: 8 }, outcomes: ['o-tu-vous'],
      title: L('New words: daring to speak', 'Từ mới: mạnh dạn cất lời'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w24d05-v-match', 'vocabulary', 'conversation', L('Match each word with its meaning.', 'Nối mỗi từ với nghĩa của nó.'),
          [['se présenter', L('to introduce oneself', 'tự giới thiệu')], ['faire connaissance', L('to get to know each other', 'làm quen')], ['tutoyer', L('to say tu', 'dùng tu')],
           ['oser', L('to dare', 'dám')], ['hésiter', L('to hesitate', 'ngập ngừng')], ['faire des progrès', L('to make progress', 'tiến bộ')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w24d05-v-e1', 'vocabulary', 'conversation', L('Avec Mme Dubois, les étudiants…', 'Với cô Dubois, các học viên…'), ['la tutoient', 'hésitent', 'la vouvoient'], 2, L('A teacher → vous: ils la vouvoient.', 'Giáo viên → vous: ils la vouvoient.')),
      ],
    },
    {
      id: 'w24d05-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 9, 60: 12 }, outcomes: ['o-tu-vous', 'o-full-conversation'],
      title: L('Grammar: tu, vous, and the bridge between them', 'Ngữ pháp: tu, vous, và cây cầu giữa chúng'),
      grammarTopic: { id: 'g-tu-vous-switch', level: 'a2', title: L('Choosing and switching between tu and vous', 'Chọn và chuyển giữa tu và vous') },
      steps: [
        info('w24d05-g-i1', L('The oldest question in French', 'Câu hỏi lâu đời nhất của tiếng Pháp'), [
          { t: 'table', head: [L('Situation', 'Tình huống'), L('Say…', 'Dùng…')], rows: [
            [L('an unknown adult, a teacher, a shop, an office', 'người lớn chưa quen, giáo viên, cửa hàng, văn phòng'), 'vous — Vous êtes d’ici ?'],
            [L('a friend, a child, family', 'bạn bè, trẻ em, gia đình'), 'tu — Tu es d’ici ?'],
            [L('a person your age at a party or a language café', 'người cùng tuổi ở buổi tiệc hoặc quán cà phê ngôn ngữ'), L('start with vous or tu — then ask!', 'bắt đầu với vous hoặc tu — rồi hỏi!')]] },
          { t: 'p', text: L('The bridge: On peut se tutoyer ? — Oui, bien sûr ! After the yes, everything changes: Vous habitez où ? → Tu habites où ? If someone your age says tu to you first, you can answer with tu. (A teacher or an older person may say tu to you while you still say vous.)', 'Cây cầu: On peut se tutoyer ? — Oui, bien sûr ! Sau tiếng « có », mọi thứ đổi: Vous habitez où ? → Tu habites où ? Nếu một người cùng tuổi dùng tu với bạn trước, bạn có thể đáp lại bằng tu. (Giáo viên hoặc người lớn tuổi có thể dùng tu với bạn trong khi bạn vẫn dùng vous.)') },
          { t: 'tip', text: L('In doubt, vous. People are rarely upset by too much politeness — they will offer the tu themselves.', 'Khi phân vân, hãy dùng vous. Hiếm ai phật lòng vì quá lịch sự — họ sẽ tự mời bạn dùng tu.') },
        ]),
        mcq('w24d05-g-e1', 'grammar', 'conversation', L('Au café des langues, tu rencontres un étudiant de ton âge. Tu commences :', 'Ở quán cà phê ngôn ngữ, bạn gặp một sinh viên cùng tuổi. Bạn mở đầu:'), ['Cordialement, Linh.', 'Salut ! Moi, c’est Linh. Et toi ?', 'Allô ?'], 1, L('Same age, relaxed place → tu works from the start.', 'Cùng tuổi, nơi thoải mái → có thể dùng tu ngay.')),
        mcq('w24d05-g-e2', 'grammar', 'conversation', L('La conversation est agréable. Pour passer de vous à tu :', 'Cuộc trò chuyện dễ chịu. Để chuyển từ vous sang tu:'), ['On peut se tutoyer ?', 'Tu ! Tu ! Tu !', 'Au revoir.'], 0, L('Ask the bridge question.', 'Hỏi câu bắc cầu.')),
        text('w24d05-g-e3', 'grammar', 'conversation', L('After the switch, transform: « Vous habitez où ? » → « Tu ___ où ? »', 'Sau khi chuyển, biến đổi: « Vous habitez où ? » → « Tu ___ où ? »'), ['habites'], L('tu + -es: tu habites.', 'tu + -es: tu habites.'), { frame: 'Tu ___ où ?' }),
        mcq('w24d05-g-e4', 'grammar', 'conversation', L('Tu rencontres le directeur de l’école. Tu dis :', 'Bạn gặp giám đốc của trường. Bạn nói:'), ['Salut ! Quoi de neuf ?', 'On se tutoie ?', 'Bonjour monsieur. Enchanté de faire votre connaissance.'], 2, L('A director → vous and the polite formula.', 'Giám đốc → vous và câu chào lịch sự.')),
        order('w24d05-g-e5', 'grammar', 'conversation', L('Put the first conversation in order.', 'Sắp xếp cuộc trò chuyện đầu tiên theo thứ tự.'),
          ['— Bonsoir ! Je me présente : Omar.', '— Enchantée ! Moi, c’est Linh.', '— Vous êtes étudiante ?', '— Oui… on peut se tutoyer ?', '— Bien sûr ! Tu étudies quoi ?'], L('Introduce → react → ask → bridge → tu.', 'Giới thiệu → đáp → hỏi → bắc cầu → tu.'), ['— Vous êtes étudiante ?', '— Bonsoir ! Je me présente : Omar.', '— Bien sûr ! Tu étudies quoi ?', '— Enchantée ! Moi, c’est Linh.', '— Oui… on peut se tutoyer ?']),
      ],
    },
    {
      id: 'w24d05-pron', type: 'pronunciation', skill: 'pronunciation', minutes: { 45: 7, 60: 9 }, outcomes: ['o-full-conversation'],
      title: L('Pronunciation: sound confident', 'Phát âm: nghe thật tự tin'),
      steps: [
        info('w24d05-p-i1', L('The music of a question', 'Giai điệu của câu hỏi'), [
          { t: 'p', text: L('A friendly question rises at the end: Tu habites où ↗ ? A statement lands: J’habite à Lyon ↘. And the fillers buy you time without silence: Euh… / Alors… / Attends… — every French speaker uses them.', 'Câu hỏi thân thiện lên giọng ở cuối: Tu habites où ↗ ? Câu kể hạ giọng: J’habite à Lyon ↘. Và các từ đệm giúp bạn có thời gian mà không im lặng: Euh… / Alors… / Attends… — người Pháp nào cũng dùng.') },
          { t: 'tip', text: L('Say the ladder, rising: où ? · habites où ? · tu habites où ?', 'Đọc chuỗi, lên giọng: où ? · habites où ? · tu habites où ?') },
        ]),
        mcq('w24d05-p-e1', 'pronunciation', 'conversation', L('Listen. Question or statement?', 'Nghe. Câu hỏi hay câu kể?'), ['A question — it rises', 'A statement — it lands'], 0, L('The voice rises at the end.', 'Giọng lên ở cuối câu.'), { audio: 'Tu viens souvent ici ?', optionsVi: ['Câu hỏi — lên giọng', 'Câu kể — hạ giọng'] }),
        mcq('w24d05-p-e2', 'pronunciation', 'conversation', L('Listen. Question or statement?', 'Nghe. Câu hỏi hay câu kể?'), ['A question — it rises', 'A statement — it lands'], 1, L('The voice lands: a statement.', 'Giọng hạ xuống: câu kể.'), { audio: 'Je viens ici tous les vendredis.', optionsVi: ['Câu hỏi — lên giọng', 'Câu kể — hạ giọng'] }),
        mcq('w24d05-p-e3', 'pronunciation', 'conversation', L('Listen. What buys the speaker time?', 'Nghe. Điều gì giúp người nói có thêm thời gian?'), ['Alors… euh…', 'Silence', 'Speaking faster'], 0, L('Fillers keep the conversation alive.', 'Từ đệm giữ cuộc trò chuyện sống động.'), { audio: 'Alors… euh… le phở, bien sûr !', optionsVi: ['Alors… euh…', 'Im lặng', 'Nói nhanh hơn'] }),
        dictation('w24d05-p-dict1', 'On peut se tutoyer ? — Oui, bien sûr !', L('The bridge question and its answer.', 'Câu hỏi bắc cầu và câu trả lời.')),
      ],
    },
    {
      id: 'w24d05-speak', type: 'speaking', skill: 'speaking', minutes: { 45: 16, 60: 21 }, outcomes: ['o-full-conversation', 'o-tu-vous'],
      title: L('Speaking: the language café', 'Nói: quán cà phê ngôn ngữ'),
      steps: [
        { id: 'w24d05-s-model', kind: 'dialogue', heading: L('Vendredi soir, Café des Langues', 'Tối thứ sáu, Café des Langues'), context: L('Friday 9 April. Mme Dubois sent the class to the language café: “two minutes per person — dare!” Linh sits down opposite a new face.', 'Thứ sáu, ngày 9 tháng tư. Cô Dubois cử cả lớp đến quán cà phê ngôn ngữ: “mỗi người hai phút — mạnh dạn lên!” Linh ngồi xuống đối diện một gương mặt mới.'), lines: [
          { sp: 'Omar', fr: 'Bonsoir ! Je me présente : Omar. C’est ma première fois ici.', en: 'Good evening! Let me introduce myself: Omar. It’s my first time here.', vi: 'Chào buổi tối! Tôi xin tự giới thiệu: Omar. Đây là lần đầu tôi đến đây.' },
          { sp: 'Linh', fr: 'Enchantée ! Moi, c’est Linh. Vous êtes… euh… on peut se tutoyer ?', en: 'Nice to meet you! I’m Linh. You are… er… shall we say tu?', vi: 'Rất vui được gặp! Tôi là Linh. Bạn là… ơ… mình xưng hô thân mật nhé?' },
          { sp: 'Omar', fr: 'Bien sûr ! Alors… tu es d’où, Linh ?', en: 'Of course! So… where are you from, Linh?', vi: 'Tất nhiên! Vậy… cậu đến từ đâu, Linh?' },
          { sp: 'Linh', fr: 'De Hanoï. Je suis arrivée en octobre — le jour où il pleuvait tellement ! Et toi ?', en: 'From Hanoi. I arrived in October — the day it rained so much! And you?', vi: 'Từ Hà Nội. Tớ đến vào tháng mười — cái ngày trời mưa tầm tã! Còn cậu?' },
          { sp: 'Omar', fr: 'De Rabat. Je travaille dans un restaurant qui est juste à côté. Un jour, j’ouvrirai mon propre restaurant — c’est mon rêve.', en: 'From Rabat. I work in a restaurant that is right next door. One day I’ll open my own restaurant — it’s my dream.', vi: 'Từ Rabat. Tớ làm ở một nhà hàng ngay bên cạnh. Một ngày nào đó, tớ sẽ mở nhà hàng của riêng mình — đó là ước mơ của tớ.' },
          { sp: 'Linh', fr: 'Ah bon ? Mon ami Minh a le même rêve — un café près de la mer ! Vous… tu devrais lui parler !', en: 'Oh really? My friend Minh has the same dream — a café by the sea! You… you should talk to him!', vi: 'Ồ, vậy à? Bạn tớ, Minh, cũng có ước mơ y hệt — một quán cà phê gần biển! Cậu… cậu nên nói chuyện với cậu ấy!' },
          { sp: 'Omar', fr: 'Avec plaisir ! Tu vois, je n’osais pas venir… pourtant, en deux minutes, j’ai déjà deux amis.', en: 'With pleasure! You see, I didn’t dare come… and yet in two minutes I already have two friends.', vi: 'Rất sẵn lòng! Cậu thấy không, tớ đã không dám đến… vậy mà trong hai phút, tớ đã có hai người bạn.' },
          { sp: 'Mme Dubois', fr: 'On change de table ! Et n’oubliez pas : en juin, la conversation durera dix minutes — mais vous parlerez couramment !', en: 'Change tables! And don’t forget: in June the conversation will last ten minutes — but you will be speaking fluently!', vi: 'Đổi bàn nào! Và đừng quên: tháng sáu, cuộc trò chuyện sẽ kéo dài mười phút — nhưng các bạn sẽ nói trôi chảy!' }],
          glossary: [['juste à côté', L('right next door (week 9)', 'ngay bên cạnh (tuần 9)')], ['tu devrais', L('you should (week 20)', 'cậu nên (tuần 20)')]] },
        mcq('w24d05-s-q1', 'listening', 'conversation', L('How does Linh move from vous to tu?', 'Linh chuyển từ vous sang tu bằng cách nào?'), ['She asks: on peut se tutoyer ?', 'She just starts saying tu', 'Omar asks first'], 0, L('The bridge question, mid-sentence!', 'Câu hỏi bắc cầu, ngay giữa câu!'), { optionsVi: ['Cô ấy hỏi: on peut se tutoyer ?', 'Cô ấy tự nhiên dùng tu', 'Omar hỏi trước'] }),
        mcq('w24d05-s-q2', 'listening', 'conversation', L('What do Omar and Minh have in common?', 'Omar và Minh có điểm gì chung?'), ['The same city', 'The same class', 'The same dream of their own place'], 2, L('Un restaurant / un café à soi — the same dream.', 'Một nhà hàng / quán cà phê của riêng mình — cùng một ước mơ.'), { optionsVi: ['Cùng thành phố', 'Cùng lớp học', 'Cùng ước mơ có quán của riêng mình'] }),
        mcq('w24d05-s-q3', 'listening', 'connectors', L('« Je n’osais pas venir… pourtant j’ai déjà deux amis » — pourtant marks…', '« Je n’osais pas venir… pourtant j’ai déjà deux amis » — pourtant đánh dấu…'), ['a cause', 'a happy surprise-contrast', 'a plan'], 1, L('He was afraid, yet it went wonderfully.', 'Anh ấy đã sợ, vậy mà mọi thứ tuyệt vời.'), { optionsVi: ['nguyên nhân', 'sự tương phản vui bất ngờ', 'một kế hoạch'] }),
        { id: 'w24d05-s1', kind: 'speak', skill: 'speaking',
          prompt: L('Your two minutes: introduce yourself to a stranger — name, where you are from, one past fact (j’ai… / je suis arrivé…), one dream (futur simple), and a question back.', 'Hai phút của bạn: tự giới thiệu với một người lạ — tên, quê quán, một sự việc quá khứ (j’ai… / je suis arrivé…), một ước mơ (futur simple), và một câu hỏi lại.'),
          question: 'Bonsoir ! C’est votre première fois ici ?', reference: 'Bonsoir ! Oui — je me présente : Mai. Je suis arrivée en France il y a deux ans, pour mes études. Un jour, je travaillerai dans la musique… c’est mon rêve ! Et vous — euh, on peut se tutoyer ? Tu viens souvent ici ?' },
        { id: 'w24d05-s2', kind: 'speak', skill: 'speaking',
          prompt: L('Keep it going: your partner says something interesting. React (Ah bon ?), ask a past question, then connect it to a plan.', 'Giữ nhịp: người đối diện nói điều thú vị. Hãy hưởng ứng (Ah bon ?), hỏi một câu về quá khứ, rồi nối nó với một kế hoạch.'),
          question: 'Moi, j’ai habité trois ans au Japon.', reference: 'Ah bon ? Trois ans ! Tu habitais où, exactement ? … Un jour, je visiterai le Japon — alors tu me donneras tes bonnes adresses !' },
        { id: 'w24d05-s3', kind: 'speak', skill: 'speaking', optional45: true,
          prompt: L('Close the conversation warmly: say it was a pleasure, propose a next time, say goodbye.', 'Kết thúc cuộc trò chuyện ấm áp: nói rằng rất vui, đề xuất lần sau, chào tạm biệt.'),
          question: 'On change de table, désolé !', reference: 'C’était un plaisir ! On continuera vendredi prochain, d’accord ? Je serai là. Bonne soirée — et bon courage pour le français !' },
      ],
    },
    {
      id: 'w24d05-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 7, 60: 10 }, outcomes: ['o-tu-vous'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        mcq('w24d05-c1', 'grammar', 'conversation', L('Oser ou hésiter ? « N’… pas : parle ! »', 'Oser hay hésiter? « N’… pas : parle ! »'), ['ose', 'hésite', 'tutoie'], 1, L('n’hésite pas = don’t hesitate.', 'n’hésite pas = đừng ngần ngại.')),
        text('w24d05-c2', 'grammar', 'future', L('Review from week 22: Un jour, vous ___ couramment français ! (parler)', 'Ôn tuần 22: Un jour, vous ___ couramment français ! (parler)'), ['parlerez'], L('un jour → futur simple: vous parlerez.', 'un jour → futur simple: vous parlerez.'), { frame: 'Un jour, vous ___ couramment français !' }),
        mcq('w24d05-c3', 'grammar', 'relatives', L('Review from week 23: Omar travaille dans un restaurant … est juste à côté.', 'Ôn tuần 23: Omar travaille dans un restaurant … est juste à côté.'), ['que', 'où', 'qui'], 2, L('A verb follows → qui.', 'Theo sau là động từ → qui.')),
      ],
    },
  ],
};

day.provenance.created = '2026-12-01';

day.provenance.created = '2026-12-01';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-12-01', by: 'Claude (AI acting as French teacher) + automated QA', notes: "couramment was already taught in week 2 — the build's duplicate-ID check caught it; replaced with faire des progrès. Omar (one-scene character, from Rabat) added to the allow list; answers rebalanced from 67%." };

require('./_culture')(day);
module.exports = day;
