// Week 25 · Day 1 — New grammar and vocabulary: giving opinions (penser / trouver / croire que); B1 begins. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-croire', fr: 'croire', pos: 'verb', ipa: 'kʁwaʁ', en: 'to believe', vi: 'tin, cho rằng',
    ex: { fr: 'Je crois que Minh a raison.', en: 'I believe Minh is right.', vi: 'Tôi tin là Minh nói đúng.' }, note: L('je crois, tu crois, il croit, nous croyons; participle cru.', 'je crois, tu crois, il croit, nous croyons; phân từ cru.') },
  { id: 'v-opinion', fr: 'opinion', pos: 'noun', gender: 'f', article: 'l’', plural: 'opinions', ipa: 'ɔ.pi.njɔ̃', en: 'opinion', vi: 'quan điểm, ý kiến',
    ex: { fr: 'Chacun a son opinion — et c’est très bien !', en: 'Everyone has their opinion — and that’s just fine!', vi: 'Mỗi người có quan điểm riêng — và thế là rất tốt!' }, note: L('A close cousin of l’avis (week 13): donner son opinion / son avis.', 'Gần nghĩa với l’avis (tuần 13): donner son opinion / son avis.') },
  { id: 'v-point-de-vue', fr: 'point de vue', pos: 'phrase', ipa: 'pwɛ̃ də vy', en: 'point of view', vi: 'góc nhìn, quan điểm',
    ex: { fr: 'De mon point de vue, le matin est le meilleur moment.', en: 'From my point of view, the morning is the best time.', vi: 'Theo góc nhìn của tôi, buổi sáng là thời điểm tốt nhất.' }, note: L('Literally “point of VIEW” — la vue from week 23.', 'Nghĩa đen là “điểm NHÌN” — la vue từ tuần 23.') },
  { id: 'v-debat', fr: 'débat', pos: 'noun', gender: 'm', article: 'le', plural: 'débats', ipa:'de.ba', en: 'debate', vi: 'cuộc tranh luận',
    ex: { fr: 'Le débat du jour : Lyon ou Paris ?', en: 'Today’s debate: Lyon or Paris?', vi: 'Cuộc tranh luận hôm nay: Lyon hay Paris?' }, note: null },
  { id: 'v-exprimer', fr: 'exprimer', pos: 'verb', ipa: 'ɛks.pʁi.me', en: 'to express', vi: 'bày tỏ, diễn đạt',
    ex: { fr: 'Exprimez votre opinion — poliment !', en: 'Express your opinion — politely!', vi: 'Hãy bày tỏ quan điểm của bạn — một cách lịch sự!' }, note: L('A cousin of expliquer (week 23): express the view, explain the reasons.', 'Họ hàng với expliquer (tuần 23): bày tỏ quan điểm, giải thích lý do.') },
  { id: 'v-verite', fr: 'vérité', pos: 'noun', gender: 'f', article: 'la', plural: 'vérités', ipa: 've.ʁi.te', en: 'truth', vi: 'sự thật',
    ex: { fr: 'Une opinion n’est pas la vérité.', en: 'An opinion is not the truth.', vi: 'Một quan điểm không phải là sự thật.' }, note: L('The key idea of this week: facts, truths and opinions are different things.', 'Ý cốt lõi của tuần này: sự thật, chân lý và quan điểm là những điều khác nhau.') },
  { id: 'v-franchement', fr: 'franchement', pos: 'adverb', ipa: 'fʁɑ̃ʃ.mɑ̃', en: 'frankly, honestly', vi: 'thẳng thắn, thật lòng mà nói',
    ex: { fr: 'Franchement, je préfère le thé.', en: 'Frankly, I prefer tea.', vi: 'Thật lòng mà nói, tôi thích trà hơn.' }, note: null },
  { id: 'v-completement', fr: 'complètement', pos: 'adverb', ipa: 'kɔ̃.plɛt.mɑ̃', en: 'completely', vi: 'hoàn toàn',
    ex: { fr: 'Je suis complètement d’accord avec toi.', en: 'I completely agree with you.', vi: 'Tôi hoàn toàn đồng ý với bạn.' }, note: null },
];

const day = {
  ...meta(25, 1, 'b1', L('In my opinion: saying what you think', 'Theo tôi: nói điều bạn nghĩ')),
  prerequisites: ['fr-a2-w24-d06'],
  outcomes: [
    { id: 'o-opinion-verbs', ...L('Give an opinion with penser que, trouver que, croire que — and à mon avis.', 'Nêu quan điểm với penser que, trouver que, croire que — và à mon avis.') },
    { id: 'o-ask-opinion', ...L('Ask for an opinion: Qu’est-ce que tu penses de… ? Tu trouves ? À ton avis… ?', 'Hỏi quan điểm: Qu’est-ce que tu penses de… ? Tu trouves ? À ton avis… ?') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w25d01-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 6, 60: 8 }, outcomes: ['o-opinion-verbs'],
      title: L('New words: speaking your mind', 'Từ mới: nói lên suy nghĩ'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w25d01-v-match', 'vocabulary', 'opinions', L('Match each word with its meaning.', 'Nối mỗi từ với nghĩa của nó.'),
          [['croire', L('to believe', 'tin')], ['l’opinion', L('the opinion', 'quan điểm')], ['le débat', L('the debate', 'cuộc tranh luận')],
           ['exprimer', L('to express', 'bày tỏ')], ['la vérité', L('the truth', 'sự thật')], ['franchement', L('frankly', 'thẳng thắn mà nói')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w25d01-v-e1', 'vocabulary', 'opinions', L('Le contraire d’avoir raison :', 'Trái nghĩa với avoir raison:'), ['avoir tort', 'avoir froid', 'avoir faim'], 0, L('avoir tort (week 18) ↔ avoir raison (week 23).', 'avoir tort (tuần 18) ↔ avoir raison (tuần 23).')),
      ],
    },
    {
      id: 'w25d01-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 15, 60: 19 }, outcomes: ['o-opinion-verbs', 'o-ask-opinion'],
      title: L('Grammar: three verbs, one que', 'Ngữ pháp: ba động từ, một chữ que'),
      grammarTopic: { id: 'g-opinion-verbs', level: 'b1', title: L('penser / trouver / croire que; à mon avis', 'penser / trouver / croire que; à mon avis') },
      steps: [
        info('w25d01-g-i1', L('Welcome to B1: your opinion matters', 'Chào mừng đến B1: quan điểm của bạn quan trọng'), [
          { t: 'objective', text: L('A new level begins. At A2 you told your life; at B1 you also say what you think of the world — starting today.', 'Một trình độ mới bắt đầu. Ở A2 bạn kể về cuộc sống mình; ở B1 bạn còn nói mình nghĩ gì về thế giới — bắt đầu từ hôm nay.') },
          { t: 'table', head: [L('Tool', 'Công cụ'), L('Nuance', 'Sắc thái'), L('Example', 'Ví dụ')], rows: [
            ['je pense que…', L('thought-out', 'đã suy nghĩ'), 'Je pense que le tram est la meilleure solution.'],
            ['je trouve que…', L('from experience', 'từ trải nghiệm'), 'Je trouve que ce café est trop sucré.'],
            ['je crois que…', L('belief, impression', 'niềm tin, cảm nhận'), 'Je crois que Minh a raison.'],
            ['à mon avis… / de mon point de vue…', L('openers, no que', 'mở đầu, không cần que'), 'À mon avis, le matin est le meilleur moment.']] },
          { t: 'p', text: L('After these verbs, que + a normal sentence — the tenses you already know: Je pense que tu réussiras. Je trouve que c’était trop long. Don’t forget the que: never « Je pense c’est bien ».', 'Sau các động từ này là que + một câu bình thường — với các thì bạn đã biết: Je pense que tu réussiras. Je trouve que c’était trop long. Đừng quên que: không bao giờ nói « Je pense c’est bien ».') },
          { t: 'tip', text: L('To disagree, keep it simple for now: Je ne suis pas d’accord, or Moi, je pense que… French keeps a special verb mood for je ne pense pas que… — it arrives in week 31.', 'Để phản đối, tạm thời hãy nói đơn giản: Je ne suis pas d’accord, hoặc Moi, je pense que… Tiếng Pháp có một thức động từ riêng cho je ne pense pas que… — sẽ đến ở tuần 31.') },
          { t: 'mistakes', rows: [
            ['Je pense c’est une bonne idée.', 'Je pense que c’est une bonne idée.', L('penser + que, always.', 'penser + que, luôn luôn.')],
            ['À mon avis que c’est cher.', 'À mon avis, c’est cher.', L('à mon avis opens the sentence — no que.', 'à mon avis mở đầu câu — không có que.')],
            ['Je pense à que tu as raison.', 'Je pense que tu as raison.', L('penser à + a thing (week 21); penser que + a sentence.', 'penser à + một vật (tuần 21); penser que + một mệnh đề.')]] },
        ]),
        mcq('w25d01-g-e1', 'grammar', 'opinions', L('Je pense … le vélo est la meilleure solution en ville.', 'Je pense … le vélo est la meilleure solution en ville.'), ['que', 'à', 'de'], 0, L('An opinion sentence follows → penser que.', 'Theo sau là một mệnh đề quan điểm → penser que.')),
        text('w25d01-g-e2', 'grammar', 'opinions', L('Complete with croire: Je ___ que Léa a raison.', 'Hoàn thành với croire: Je ___ que Léa a raison.'), ['crois'], L('croire: je crois.', 'croire: je crois.'), { frame: 'Je ___ que Léa a raison.' }),
        mcq('w25d01-g-e3', 'grammar', 'opinions', L('…, ce film est trop long.', '…, ce film est trop long.'), ['À mon avis', 'Je pense à', 'Que'], 0, L('The opener à mon avis takes no que.', 'Câu mở đầu à mon avis không cần que.')),
        mcq('w25d01-g-e4', 'grammar', 'opinions', L('From experience, after tasting: « Je … que ce phở est parfait. »', 'Từ trải nghiệm, sau khi nếm: « Je … que ce phở est parfait. »'), ['crois', 'trouve', 'sais'], 1, L('Tasted it yourself → je trouve que.', 'Tự mình nếm rồi → je trouve que.')),
        text('w25d01-g-e5', 'grammar', 'opinions', L('Ask for an opinion — complete: Qu’est-ce que tu ___ de ce café ?', 'Hỏi quan điểm — hoàn thành: Qu’est-ce que tu ___ de ce café ?'), ['penses', 'dis'], L('Qu’est-ce que tu penses de + a thing? (Qu’est-ce que tu dis de… ? is also correct.)', 'Qu’est-ce que tu penses de + một thứ? (Qu’est-ce que tu dis de… ? cũng đúng.)'), { frame: 'Qu’est-ce que tu ___ de ce café ?' }),
        mcq('w25d01-g-e6', 'grammar', 'opinions', L('penser à ou penser que ? « Je pense … mon examen jour et nuit ! »', 'penser à hay penser que? « Je pense … mon examen jour et nuit ! »'), ['que', 'à', 'de'], 1, L('A thing on your mind → penser à (week 21).', 'Một điều trong tâm trí → penser à (tuần 21).')),
        order('w25d01-g-e7', 'grammar', 'opinions', L('Put the words in order: “Frankly, I think you are right.”', 'Sắp xếp các từ: “Thẳng thắn mà nói, tôi nghĩ bạn đúng.”'),
          ['Franchement,', 'je', 'pense', 'que', 'tu', 'as', 'raison'], L('Opener + penser que + the sentence.', 'Mở đầu + penser que + mệnh đề.'), ['je', 'tu', 'Franchement,', 'raison', 'que', 'as', 'pense']),
        text('w25d01-g-e8', 'grammar', 'opinions', L('Complete with trouver: Nous ___ que ce quartier a beaucoup changé.', 'Hoàn thành với trouver: Nous ___ que ce quartier a beaucoup changé.'), ['trouvons'], L('nous trouvons que…', 'nous trouvons que…'), { frame: 'Nous ___ que ce quartier a beaucoup changé.' }),
      ],
    },
    {
      id: 'w25d01-listen', type: 'listening', skill: 'listening', minutes: { 45: 12, 60: 16 }, outcomes: ['o-ask-opinion'],
      title: L('Listening: the first debate', 'Nghe: cuộc tranh luận đầu tiên'),
      steps: [
        { id: 'w25d01-l-d1', kind: 'dialogue', heading: L('Lyon ou Paris ?', 'Lyon hay Paris?'), context: L('Monday 12 April. For the June conversation, Mme Dubois adds a new weapon: the opinion. First debate, an old favourite.', 'Thứ hai, ngày 12 tháng tư. Cho cuộc trò chuyện tháng sáu, cô Dubois thêm một vũ khí mới: quan điểm. Tranh luận đầu tiên, một chủ đề quen thuộc.'), lines: [
          { sp: 'Mme Dubois', fr: 'En juin, je vous demanderai votre opinion — alors exprimez-la dès aujourd’hui ! Le débat du jour : Lyon ou Paris ? Linh, vous connaissez les deux.', en: 'In June I will ask for your opinion — so express it starting today! Today’s debate: Lyon or Paris? Linh, you know both.', vi: 'Tháng sáu, tôi sẽ hỏi quan điểm của các bạn — vậy hãy bày tỏ nó ngay từ hôm nay! Tranh luận hôm nay: Lyon hay Paris? Linh, em biết cả hai.' },
          { sp: 'Linh', fr: 'Alors… j’ai adoré Paris : le métro arrive toutes les deux minutes ! Mais franchement, je trouve que Lyon est plus facile à vivre.', en: 'Well… I loved Paris: the metro comes every two minutes! But frankly, I find Lyon easier to live in.', vi: 'Vậy thì… em đã mê Paris: tàu điện ngầm hai phút một chuyến! Nhưng thật lòng, em thấy Lyon dễ sống hơn.' },
          { sp: 'Sofia', fr: 'Je suis complètement d’accord. À mon avis, une ville où on marche partout, c’est une meilleure vie.', en: 'I completely agree. In my opinion, a city where you can walk everywhere is a better life.', vi: 'Em hoàn toàn đồng ý. Theo em, một thành phố nơi có thể đi bộ khắp nơi là một cuộc sống tốt hơn.' },
          { sp: 'Minh', fr: 'Moi, je ne suis pas d’accord ! Je crois que Paris est plus vivant : les musées, les concerts… Désolé, Lyon !', en: 'Me, I disagree! I believe Paris is livelier: the museums, the concerts… Sorry, Lyon!', vi: 'Còn em thì không đồng ý! Em tin Paris sống động hơn: bảo tàng, hòa nhạc… Xin lỗi Lyon nhé!' },
          { sp: 'Anna', fr: 'Tu as tort, Minh. Un concert par mois, d’accord — mais le reste du temps ? De mon point de vue, Lyon gagne.', en: 'You’re wrong, Minh. One concert a month, fine — but the rest of the time? From my point of view, Lyon wins.', vi: 'Cậu sai rồi, Minh. Mỗi tháng một buổi hòa nhạc thì được — nhưng thời gian còn lại thì sao? Theo góc nhìn của tớ, Lyon thắng.' },
          { sp: 'Mme Dubois', fr: 'Magnifique débat ! Vous avez donné une opinion, une raison, un exemple. Et personne n’a crié — c’est ça, exprimer son point de vue !', en: 'A magnificent debate! You gave an opinion, a reason, an example. And nobody shouted — that is expressing your point of view!', vi: 'Một cuộc tranh luận tuyệt vời! Các em đã nêu quan điểm, lý do, ví dụ. Và không ai la hét — đó chính là bày tỏ góc nhìn của mình!' }],
          glossary: [['facile à vivre', L('easy to live in', 'dễ sống')], ['vivant / vivante', L('lively (week 17)', 'sống động (tuần 17)')], ['magnifique', L('magnificent', 'tuyệt đẹp, tuyệt vời')]] },
        mcq('w25d01-l-q1', 'listening', 'opinions', L('Why will opinions matter in June?', 'Vì sao quan điểm quan trọng vào tháng sáu?'), ['Mme Dubois will ask for them in the conversation', 'There will be a debate exam', 'The class votes on a trip'], 0, L('En juin, je vous demanderai votre opinion.', 'En juin, je vous demanderai votre opinion.'), { optionsVi: ['Cô Dubois sẽ hỏi trong cuộc trò chuyện', 'Sẽ có kỳ thi tranh luận', 'Lớp bỏ phiếu cho chuyến đi'] }),
        mcq('w25d01-l-q2', 'listening', 'opinions', L('Linh’s final opinion is that…', 'Quan điểm cuối cùng của Linh là…'), ['Paris is easier to live in', 'Lyon is easier to live in', 'The metro is too slow'], 1, L('je trouve que Lyon est plus facile à vivre.', 'je trouve que Lyon est plus facile à vivre.'), { optionsVi: ['Paris dễ sống hơn', 'Lyon dễ sống hơn', 'Tàu điện ngầm quá chậm'] }),
        mcq('w25d01-l-q3', 'listening', 'opinions', L('« Je crois que Paris est plus vivant » — who says it, and with which verb?', '« Je crois que Paris est plus vivant » — ai nói, và với động từ nào?'), ['Minh, with croire', 'Sofia, with trouver', 'Anna, with penser'], 0, L('Minh believes it: je crois que.', 'Minh tin như vậy: je crois que.'), { optionsVi: ['Minh, với croire', 'Sofia, với trouver', 'Anna, với penser'] }),
        mcq('w25d01-l-q4', 'listening', 'opinions', L('What three things does Mme Dubois praise?', 'Cô Dubois khen ba điều gì?'), ['A joke, a song, a story', 'Speed, grammar, accents', 'An opinion, a reason, an example'], 2, L('une opinion, une raison, un exemple.', 'une opinion, une raison, un exemple.'), { optionsVi: ['Một câu đùa, một bài hát, một câu chuyện', 'Tốc độ, ngữ pháp, dấu', 'Một quan điểm, một lý do, một ví dụ'] }),
        dictation('w25d01-l-dict1', 'Franchement, je trouve que cette ville est plus facile à vivre.', L('Opener + trouver que + comparison.', 'Mở đầu + trouver que + so sánh.')),
      ],
    },
    {
      id: 'w25d01-produce', type: 'production', skill: 'writing', minutes: { 45: 7, 60: 9 }, outcomes: ['o-opinion-verbs'],
      title: L('Writing and speaking: four opinions', 'Viết và nói: bốn quan điểm'),
      steps: [
        { id: 'w25d01-w1', kind: 'write', skill: 'writing',
          prompt: L('Write 4 opinion sentences about your town, a dish, a film and the French language: one penser que, one trouver que, one croire que, one à mon avis.', 'Viết 4 câu quan điểm về thành phố của bạn, một món ăn, một bộ phim và tiếng Pháp: một câu penser que, một trouver que, một croire que, một à mon avis.'),
          model: 'Je pense que ma ville est plus belle au printemps. Je trouve que le phở de ma grand-mère est le meilleur du monde — et j’ai mes raisons ! Je crois que ce film gagnera un prix. À mon avis, le français est difficile, mais chaque semaine, je fais des progrès.',
          hints: [{ re: '(?<![a-zà-ÿœ])(pense|trouve|crois) que(?![a-zà-ÿœ])', label: L('An opinion verb + que.', 'Đã có động từ quan điểm + que.'), miss: L('Use je pense que / je trouve que / je crois que.', 'Dùng je pense que / je trouve que / je crois que.') },
            { re: '(?<![a-zà-ÿœ])à mon avis(?![a-zà-ÿœ])', label: L('An à mon avis.', 'Đã có à mon avis.'), miss: L('Open one sentence with à mon avis, …', 'Mở một câu bằng à mon avis, …') }],
          checklist: [L('que after the verb — never je pense c’est…', 'que sau động từ — không bao giờ je pense c’est…'), L('No que after à mon avis.', 'Không có que sau à mon avis.')] },
        { id: 'w25d01-s1', kind: 'speak', skill: 'speaking', optional45: true,
          prompt: L('Answer aloud with a full opinion: an opinion verb, a reason (parce que), an example.', 'Trả lời to với một quan điểm đầy đủ: động từ quan điểm, lý do (parce que), ví dụ.'),
          question: 'Qu’est-ce que tu penses des grandes villes ?', reference: 'Franchement, je trouve que les grandes villes sont fatigantes, parce qu’il y a trop de bruit. Par exemple, chez moi, les motos passent jour et nuit ! Mais je crois que je ne peux pas vivre sans elles.' },
      ],
    },
    {
      id: 'w25d01-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 5, 60: 8 }, outcomes: ['o-opinion-verbs'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        mcq('w25d01-c1', 'grammar', 'opinions', L('Je … que tu réussiras en juin ! (croire)', 'Je … que tu réussiras en juin ! (croire)'), ['croit', 'crois', 'croyons'], 1, L('je crois.', 'je crois.')),
        text('w25d01-c2', 'grammar', 'opinions', L('Complete: En classe, tout le monde peut ___ son opinion. (exprimer)', 'Hoàn thành: En classe, tout le monde peut ___ son opinion. (exprimer)'), ['exprimer'], L('pouvoir + infinitive: peut exprimer.', 'pouvoir + nguyên mẫu: peut exprimer.'), { frame: 'En classe, tout le monde peut ___ son opinion.' }),
        mcq('w25d01-c3', 'grammar', 'relatives', L('Review from week 23: Une ville … on marche partout, c’est une meilleure vie.', 'Ôn tuần 23: Une ville … on marche partout, c’est une meilleure vie.'), ['qui', 'où', 'que'], 1, L('You walk IN it → où.', 'Bạn đi bộ TRONG đó → où.')),
      ],
    },
  ],
};

day.provenance.created = '2026-12-01';

day.provenance.created = '2026-12-01';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-12-01', by: 'Claude (AI acting as French teacher) + automated QA', notes: "avoir tort was planned as new vocabulary but vocabcheck found it taught in week 18 — replaced with la vérité (which anchors the fact/opinion theme); droit (untaught) replaced in an exercise; the subjunctive after je ne pense pas que is explicitly signposted to week 31 and every exercise keeps opinions affirmative." };

require('./_culture')(day);
module.exports = day;
