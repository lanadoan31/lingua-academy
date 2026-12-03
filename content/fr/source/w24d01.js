// Week 24 · Day 1 — New: managing a conversation (reacting, keeping it going, choosing the tense). A2 integration week. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-conversation', fr: 'conversation', pos: 'noun', gender: 'f', article: 'la', plural: 'conversations', ipa: 'kɔ̃.vɛʁ.sa.sjɔ̃', en: 'conversation', vi: 'cuộc trò chuyện',
    ex: { fr: 'Une bonne conversation, c’est comme un match : on envoie, on reçoit.', en: 'A good conversation is like a match: you send, you receive.', vi: 'Một cuộc trò chuyện hay giống như trận đấu: bạn đưa, bạn nhận.' }, note: null },
  { id: 'v-sujet', fr: 'sujet', pos: 'noun', gender: 'm', article: 'le', plural: 'sujets', ipa: 'sy.ʒɛ', en: 'subject, topic', vi: 'chủ đề',
    ex: { fr: 'Changeons de sujet !', en: 'Let’s change the subject!', vi: 'Đổi chủ đề nào!' }, note: L('Also the grammar subject — the one qui replaces.', 'Cũng là chủ ngữ trong ngữ pháp — cái mà qui thay thế.') },
  { id: 'v-discuter', fr: 'discuter (de)', pos: 'verb', ipa: 'dis.ky.te', en: 'to discuss, to chat (about)', vi: 'thảo luận, trò chuyện (về)',
    ex: { fr: 'On a discuté de l’examen pendant une heure.', en: 'We discussed the exam for an hour.', vi: 'Chúng tôi đã trò chuyện về kỳ thi suốt một tiếng.' }, note: null },
  { id: 'v-reagir', fr: 'réagir', pos: 'verb', ipa: 'ʁe.a.ʒiʁ', en: 'to react', vi: 'phản ứng, hưởng ứng',
    ex: { fr: 'Réagis : « Ah bon ? Vraiment ? Génial ! »', en: 'React: “Oh really? Truly? Great!”', vi: 'Hãy hưởng ứng: « Ah bon ? Vraiment ? Génial ! »' }, note: L('Like finir: je réagis, nous réagissons.', 'Chia như finir: je réagis, nous réagissons.') },
  { id: 'v-bavarder', fr: 'bavarder', pos: 'verb', ipa: 'ba.vaʁ.de', en: 'to chat, to natter', vi: 'tán gẫu',
    ex: { fr: 'On a bavardé au café jusqu’à 20 h.', en: 'We chatted at the café until 8 p.m.', vi: 'Chúng tôi tán gẫu ở quán cà phê đến 20 giờ.' }, note: null },
  { id: 'v-quoi-de-neuf', fr: 'Quoi de neuf ?', pos: 'expression', ipa: 'kwa də nœf', en: 'What’s new?', vi: 'Có gì mới không?',
    ex: { fr: 'Salut ! Quoi de neuf ?', en: 'Hi! What’s new?', vi: 'Chào! Có gì mới không?' }, note: L('The perfect conversation opener between friends.', 'Câu mở đầu trò chuyện hoàn hảo giữa bạn bè.') },
  { id: 'v-ah-bon', fr: 'Ah bon ?', pos: 'expression', ipa: 'a bɔ̃', en: 'Oh really? Is that so?', vi: 'Ồ, vậy à?',
    ex: { fr: '— Je pars au Vietnam cet été. — Ah bon ? Raconte !', en: '“I’m going to Vietnam this summer.” “Oh really? Tell me!”', vi: '— Hè này tớ đi Việt Nam. — Ồ, vậy à? Kể đi!' }, note: L('Shows you are listening; add a question to keep the ball moving.', 'Cho thấy bạn đang lắng nghe; thêm một câu hỏi để giữ nhịp trò chuyện.') },
  { id: 'v-felicitations', fr: 'Félicitations !', pos: 'expression', ipa: 'fe.li.si.ta.sjɔ̃', en: 'Congratulations!', vi: 'Chúc mừng!',
    ex: { fr: 'Tu as réussi ? Félicitations !', en: 'You passed? Congratulations!', vi: 'Cậu đỗ rồi à? Chúc mừng!' }, note: null },
];

const day = {
  ...meta(24, 1, 'a2', L('Keep the ball in the air: real conversation', 'Giữ nhịp bóng: trò chuyện thực thụ')),
  prerequisites: ['fr-a2-w23-d06'],
  outcomes: [
    { id: 'o-react', ...L('React naturally: Ah bon ? Vraiment ? Félicitations ! Oh non… Et toi ?', 'Hưởng ứng tự nhiên: Ah bon ? Vraiment ? Félicitations ! Oh non… Et toi ?') },
    { id: 'o-tense-choice', ...L('Choose the tense the moment needs: past for stories, present for now, future for plans.', 'Chọn đúng thì theo khoảnh khắc: quá khứ cho chuyện kể, hiện tại cho bây giờ, tương lai cho dự định.') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w24d01-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 6, 60: 8 }, outcomes: ['o-react'],
      title: L('New words: the art of chatting', 'Từ mới: nghệ thuật trò chuyện'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w24d01-v-match', 'vocabulary', 'conversation', L('Match each word with its meaning.', 'Nối mỗi từ với nghĩa của nó.'),
          [['la conversation', L('the conversation', 'cuộc trò chuyện')], ['le sujet', L('the topic', 'chủ đề')], ['discuter', L('to discuss', 'thảo luận')],
           ['réagir', L('to react', 'phản ứng')], ['bavarder', L('to chat', 'tán gẫu')], ['Félicitations !', L('Congratulations!', 'Chúc mừng!')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w24d01-v-e1', 'vocabulary', 'conversation', L('Pour commencer avec un ami :', 'Để mở đầu với một người bạn:'), ['Quoi de neuf ?', 'Félicitations !', 'Changeons de sujet !'], 0, L('Quoi de neuf ? opens; the others answer or redirect.', 'Quoi de neuf ? để mở đầu; hai câu kia để đáp hoặc chuyển hướng.')),
      ],
    },
    {
      id: 'w24d01-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 14, 60: 18 }, outcomes: ['o-react', 'o-tense-choice'],
      title: L('Grammar: all your tenses, one conversation', 'Ngữ pháp: mọi thì bạn có, trong một cuộc trò chuyện'),
      grammarTopic: { id: 'g-conversation', level: 'a2', title: L('Managing a conversation: reactions and tense choice', 'Điều khiển cuộc trò chuyện: phản ứng và chọn thì') },
      steps: [
        info('w24d01-g-i1', L('Send, receive, return', 'Đưa, nhận, trả'), [
          { t: 'objective', text: L('This week is integration week: no big new rule, but everything from A2 working together. Today: how a real conversation moves.', 'Tuần này là tuần tích hợp: không có quy tắc lớn nào mới, nhưng mọi thứ của A2 cùng vận hành. Hôm nay: cách một cuộc trò chuyện thực sự chuyển động.') },
          { t: 'table', head: [L('Your friend says…', 'Bạn của bạn nói…'), L('You react…', 'Bạn hưởng ứng…'), L('You return the ball…', 'Bạn trả bóng…')], rows: [
            [L('news', 'tin mới'), 'Ah bon ? Vraiment ?', 'Raconte ! / C’était quand ?'],
            [L('good news', 'tin vui'), 'Félicitations ! Génial !', 'Tu es content ? / On fête ça ?'],
            [L('bad news', 'tin buồn'), 'Oh non… Je suis désolé(e).', 'Ça va aller ? / Je peux aider ?'],
            [L('a question for you', 'một câu hỏi cho bạn'), L('answer…', 'trả lời…'), '… Et toi ?']] },
          { t: 'p', text: L('And watch the clock inside the sentences: a story that happened → passé composé and imparfait (weeks 13–16); how things are → present; what comes next → futur simple (week 22). One conversation often uses all three: Hier, j’ai raté le bus… maintenant je prends le vélo… et demain, j’achèterai un réveil !', 'Và hãy nhìn chiếc đồng hồ trong câu: chuyện đã xảy ra → passé composé và imparfait (tuần 13–16); mọi thứ hiện giờ → hiện tại; điều sắp tới → futur simple (tuần 22). Một cuộc trò chuyện thường dùng cả ba: Hier, j’ai raté le bus… maintenant je prends le vélo… et demain, j’achèterai un réveil !') },
          { t: 'mistakes', rows: [
            ['— J’ai réussi mon examen ! — D’accord.', '— J’ai réussi mon examen ! — Félicitations !', L('React to good news; d’accord just says “OK”.', 'Hưởng ứng tin vui; d’accord chỉ có nghĩa “được, ừ”.')],
            ['Hier, je mange au restaurant.', 'Hier, j’ai mangé au restaurant.', L('hier → passé composé.', 'hier → passé composé.')],
            ['L’année prochaine, j’ai visité le Japon.', 'L’année prochaine, je visiterai le Japon.', L('A plan for next year → the future, not the past.', 'Dự định cho năm sau → tương lai, không phải quá khứ.')]] },
        ]),
        mcq('w24d01-g-e1', 'grammar', 'conversation', L('— Grande nouvelle : je vais me marier en juin ! — …', '— Grande nouvelle : je vais me marier en juin ! — …'), ['Oh non…', 'Félicitations !', 'Changeons de sujet.'], 1, L('Good news → Félicitations !', 'Tin vui → Félicitations !')),
        mcq('w24d01-g-e2', 'grammar', 'conversation', L('— Mon chat est malade… — …', '— Mon chat est malade… — …'), ['Génial !', 'Quoi de neuf ?', 'Oh non… Ça va aller ?'], 2, L('Bad news → sympathy + a caring question.', 'Tin buồn → chia sẻ + một câu hỏi quan tâm.')),
        mcq('w24d01-g-e3', 'grammar', 'pc-imparfait', L('Pick the tense: « Quand j’… petit, je détestais le fromage. »', 'Chọn thì: « Quand j’… petit, je détestais le fromage. »'), ['étais', 'ai été', 'serai'], 0, L('A childhood background → imparfait.', 'Bối cảnh tuổi thơ → imparfait.')),
        mcq('w24d01-g-e4', 'grammar', 'future', L('Pick the tense: « L’été prochain, nous … tous à Grenoble. »', 'Chọn thì: « L’été prochain, nous … tous à Grenoble. »'), ['allions', 'sommes allés', 'irons'], 2, L('Next summer → futur simple.', 'Hè tới → futur simple.')),
        text('w24d01-g-e5', 'grammar', 'conversation', L('Complete the return: Moi, ça va très bien. ___ toi ?', 'Hoàn thành câu trả bóng: Moi, ça va très bien. ___ toi ?'), ['Et'], L('Return the ball: Et toi ?', 'Trả bóng: Et toi ?'), { frame: 'Moi, ça va très bien. ___ toi ?' }),
        mcq('w24d01-g-e6', 'grammar', 'conversation', L('Your friend tells a long story. To show you listen:', 'Bạn của bạn kể một câu chuyện dài. Để cho thấy bạn đang nghe:'), ['Ah bon ? Et ensuite ?', 'Au revoir !', 'Je ne sais pas.'], 0, L('React and ask for the next step.', 'Hưởng ứng và hỏi diễn biến tiếp theo.')),
        text('w24d01-g-e7', 'grammar', 'pc-imparfait', L('Pick the tense — complete with rater: Ce matin, j’___ le bus !', 'Chọn thì — hoàn thành với rater: Ce matin, j’___ le bus !'), ['ai raté'], L('A finished event this morning → passé composé.', 'Sự việc đã xong sáng nay → passé composé.'), { frame: 'Ce matin, j’___ le bus !' }),
        order('w24d01-g-e8', 'grammar', 'conversation', L('Put the mini-conversation in order.', 'Sắp xếp đoạn hội thoại nhỏ theo thứ tự.'),
          ['— Quoi de neuf ?', '— J’ai trouvé un travail !', '— Félicitations !', '— Merci. Et toi ?'], L('Opener → news → reaction → return.', 'Mở đầu → tin mới → hưởng ứng → trả bóng.'), ['— Félicitations !', '— Quoi de neuf ?', '— Merci. Et toi ?', '— J’ai trouvé un travail !']),
      ],
    },
    {
      id: 'w24d01-listen', type: 'listening', skill: 'listening', minutes: { 45: 12, 60: 16 }, outcomes: ['o-react', 'o-tense-choice'],
      title: L('Listening: the conversation match', 'Nghe: trận đấu trò chuyện'),
      steps: [
        { id: 'w24d01-l-d1', kind: 'dialogue', heading: L('Le jeu de Mme Dubois', 'Trò chơi của cô Dubois'), context: L('Monday 5 April. Mme Dubois opens the last A2 chapter: integration — and announces what June will look like.', 'Thứ hai, ngày 5 tháng tư. Cô Dubois mở chương cuối của A2: tích hợp — và thông báo tháng sáu sẽ thế nào.'), lines: [
          { sp: 'Mme Dubois', fr: 'Chers amis, en juin, il y aura un test écrit… et une petite conversation avec moi. Alors ce mois-ci, nous ferons une chose : parler, parler, parler !', en: 'Dear friends, in June there will be a written test… and a little conversation with me. So this month we will do one thing: talk, talk, talk!', vi: 'Các bạn thân mến, tháng sáu sẽ có một bài kiểm tra viết… và một cuộc trò chuyện nhỏ với tôi. Vậy nên tháng này, chúng ta sẽ làm một việc: nói, nói và nói!' },
          { sp: 'Mme Dubois', fr: 'Le jeu d’aujourd’hui : la conversation est un match. Sofia envoie, Minh reçoit. Sujet libre. Allez !', en: 'Today’s game: a conversation is a match. Sofia serves, Minh receives. Any topic. Go!', vi: 'Trò chơi hôm nay: cuộc trò chuyện là một trận đấu. Sofia giao bóng, Minh đỡ. Chủ đề tự do. Bắt đầu!' },
          { sp: 'Sofia', fr: 'Alors, Minh… quoi de neuf ?', en: 'So, Minh… what’s new?', vi: 'Nào, Minh… có gì mới không?' },
          { sp: 'Minh', fr: 'Euh… samedi, j’ai bavardé avec ma sœur Hoa. Elle a réussi un examen important !', en: 'Er… on Saturday I chatted with my sister Hoa. She passed an important exam!', vi: 'Ờ… thứ bảy, tớ tán gẫu với em gái Hoa. Con bé vừa đỗ một kỳ thi quan trọng!' },
          { sp: 'Sofia', fr: 'Ah bon ? Félicitations à Hoa ! Et elle fera quoi, après ?', en: 'Oh really? Congratulations to Hoa! And what will she do afterwards?', vi: 'Ồ, vậy à? Chúc mừng Hoa! Thế sau đó con bé sẽ làm gì?' },
          { sp: 'Minh', fr: 'Elle étudiera peut-être à Lyon, comme moi. Quand elle viendra, je lui montrerai la ville… Et toi, Sofia, quoi de neuf ?', en: 'Maybe she’ll study in Lyon, like me. When she comes, I’ll show her the city… And you, Sofia, what’s new?', vi: 'Có thể con bé sẽ học ở Lyon, như tớ. Khi nào con bé sang, tớ sẽ dẫn đi xem thành phố… Còn cậu, Sofia, có gì mới không?' },
          { sp: 'Mme Dubois', fr: 'Stop ! Parfait : une bonne nouvelle, une réaction, une question — et trois temps dans une seule conversation. Voilà votre examen de juin !', en: 'Stop! Perfect: good news, a reaction, a question — and three tenses in a single conversation. That is your June exam!', vi: 'Dừng! Hoàn hảo: một tin vui, một lời hưởng ứng, một câu hỏi — và ba thì trong một cuộc trò chuyện. Đó chính là kỳ thi tháng sáu của các bạn!' }],
          glossary: [['sujet libre', L('any topic you like', 'chủ đề tự do')], ['envoyer / recevoir', L('to serve / to receive (like in a match)', 'giao bóng / đỡ bóng (như trong trận đấu)')]] },
        mcq('w24d01-l-q1', 'listening', 'conversation', L('What will the June exam include?', 'Kỳ thi tháng sáu gồm những gì?'), ['Only a written test', 'A written test and a conversation', 'A song'], 1, L('un test écrit… et une petite conversation.', 'un test écrit… et une petite conversation.'), { optionsVi: ['Chỉ một bài viết', 'Một bài viết và một cuộc trò chuyện', 'Một bài hát'] }),
        mcq('w24d01-l-q2', 'listening', 'conversation', L('What is Minh’s news?', 'Tin mới của Minh là gì?'), ['He found a job', 'He is moving house', 'Hoa passed an important exam'], 2, L('Elle a réussi un examen important.', 'Elle a réussi un examen important.'), { optionsVi: ['Cậu ấy tìm được việc', 'Cậu ấy chuyển nhà', 'Hoa đỗ một kỳ thi quan trọng'] }),
        mcq('w24d01-l-q3', 'listening', 'future', L('« Quand elle viendra, je lui montrerai la ville » — which rule is this?', '« Quand elle viendra, je lui montrerai la ville » — đây là quy tắc nào?'), ['si + present', 'quand + future, future', 'passé composé'], 1, L('Week 22, day 4: quand + futur in both halves.', 'Tuần 22, ngày 4: quand + futur ở cả hai vế.'), { optionsVi: ['si + hiện tại', 'quand + tương lai, tương lai', 'passé composé'] }),
        mcq('w24d01-l-q4', 'listening', 'conversation', L('Which three things does Mme Dubois praise?', 'Cô Dubois khen ba điều gì?'), ['News, a reaction, a question', 'Grammar, spelling, speed', 'Three jokes'], 0, L('une bonne nouvelle, une réaction, une question.', 'une bonne nouvelle, une réaction, une question.'), { optionsVi: ['Tin mới, lời hưởng ứng, câu hỏi', 'Ngữ pháp, chính tả, tốc độ', 'Ba câu đùa'] }),
        dictation('w24d01-l-dict1', 'Ah bon ? Félicitations ! Et tu feras quoi, après ?', L('A reaction, congratulations, and a future question.', 'Một lời hưởng ứng, chúc mừng, và một câu hỏi ở thì tương lai.')),
      ],
    },
    {
      id: 'w24d01-produce', type: 'production', skill: 'writing', minutes: { 45: 8, 60: 10 }, outcomes: ['o-react', 'o-tense-choice'],
      title: L('Writing and speaking: your match', 'Viết và nói: trận đấu của bạn'),
      steps: [
        { id: 'w24d01-w1', kind: 'write', skill: 'writing',
          prompt: L('Write a mini-dialogue (6 lines) between you and a friend: an opener (Quoi de neuf ?), one piece of news in the passé composé, one reaction, one question about the future, one answer in the futur simple, one return (Et toi ?).', 'Viết một đoạn hội thoại nhỏ (6 dòng) giữa bạn và một người bạn: câu mở đầu (Quoi de neuf ?), một tin mới ở passé composé, một lời hưởng ứng, một câu hỏi về tương lai, một câu trả lời ở futur simple, một câu trả bóng (Et toi ?).'),
          model: '— Salut ! Quoi de neuf ?\n— J’ai trouvé un nouvel appartement, avec un petit jardin !\n— Ah bon ? Félicitations ! Tu déménageras quand ?\n— Je déménagerai en mai, je pense.\n— Super. Tu feras une fête ?\n— Bien sûr ! Et toi, quoi de neuf ?',
          hints: [{ re: '(?<![a-zà-ÿœ])quoi de neuf(?![a-zà-ÿœ])', label: L('An opener.', 'Đã có câu mở đầu.'), miss: L('Open with Quoi de neuf ?', 'Mở đầu bằng Quoi de neuf ?') },
            { re: "(?<![a-zà-ÿœ])(ai|as|a|avons|avez|ont) [a-zéèêâîôç]+(é|u|i|t|s)(?![a-zà-ÿœ])|(?<![a-zà-ÿœ])(suis|es|est|sommes|êtes|sont) [a-zà-ÿœ]+(é|ée|és|ées)(?![a-zà-ÿœ])", label: L('News in the passé composé.', 'Đã có tin mới ở passé composé.'), miss: L('Tell news in the past: j’ai trouvé…', 'Kể tin mới ở quá khứ: j’ai trouvé…') },
            { re: "(?<![a-zà-ÿœ])(ah bon|vraiment|félicitations|génial|oh non)(?![a-zà-ÿœ])", label: L('A reaction.', 'Đã có lời hưởng ứng.'), miss: L('React: Ah bon ? Félicitations !…', 'Hưởng ứng: Ah bon ? Félicitations !…') },
            { re: "(?<![a-zà-ÿœ])[a-zà-ÿœ]+r(ai|as|a|ons|ez|ont)(?![a-zà-ÿœ])", label: L('A futur simple.', 'Đã có futur simple.'), miss: L('Answer about the future: je déménagerai…', 'Trả lời về tương lai: je déménagerai…') }],
          checklist: [L('Three tenses in one conversation.', 'Ba thì trong một cuộc hội thoại.'), L('Every line reacts to the line before.', 'Mỗi dòng hưởng ứng dòng phía trước.')] },
        { id: 'w24d01-s1', kind: 'speak', skill: 'speaking', optional45: true,
          prompt: L('A friend says: « J’ai une grande nouvelle : je pars habiter au Canada ! » React aloud: a reaction, a question about the past (pourquoi/quand), a question about the future.', 'Một người bạn nói: « J’ai une grande nouvelle : je pars habiter au Canada ! » Hãy đáp to: một lời hưởng ứng, một câu hỏi về quá khứ (pourquoi/quand), một câu hỏi về tương lai.'),
          question: 'J’ai une grande nouvelle : je pars habiter au Canada !', reference: 'Ah bon ? C’est une grande nouvelle, oui ! Tu as décidé ça quand ? Et tu habiteras où — dans une grande ville ? On se verra avant ton départ, c’est promis ?' },
      ],
    },
    {
      id: 'w24d01-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 5, 60: 8 }, outcomes: ['o-tense-choice'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        mcq('w24d01-c1', 'grammar', 'relatives', L('Review from week 23: La conversation est un jeu … tout le monde peut gagner.', 'Ôn tuần 23: La conversation est un jeu … tout le monde peut gagner.'), ['qui', 'que', 'où'], 2, L('Everyone can win IN it → où.', 'Ai cũng có thể thắng TRONG đó → où.')),
        text('w24d01-c2', 'grammar', 'conversation', L('Complete with réagir: Quand un ami parle, je ___ : « Ah bon ? »', 'Hoàn thành với réagir: Quand un ami parle, je ___ : « Ah bon ? »'), ['réagis'], L('réagir, like finir: je réagis.', 'réagir, như finir: je réagis.'), { frame: 'Quand un ami parle, je ___ : « Ah bon ? »' }),
        mcq('w24d01-c3', 'grammar', 'object-pronouns', L('Review from week 21: Cette bonne nouvelle, tu … racontes à Léa ce soir ?', 'Ôn tuần 21: Cette bonne nouvelle, tu … racontes à Léa ce soir ?'), ['la', 'lui', 'leur'], 0, L('la nouvelle → la.', 'la nouvelle → la.')),
      ],
    },
  ],
};

day.provenance.created = '2026-12-01';

day.provenance.created = '2026-12-01';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-12-01', by: 'Claude (AI acting as French teacher) + automated QA', notes: "A marriage line that borrowed Linh's name (inventing a canon fact) made anonymous; a ?! typography error fixed. The June exam format announced here (written test + conversation) is deliberately vague and matches the school letter of day 3." };

require('./_culture')(day);
module.exports = day;
