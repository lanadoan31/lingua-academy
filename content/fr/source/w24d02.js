// Week 24 · Day 2 — Listening: a long real conversation on the phone (all tenses together); phone French. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-allo', fr: 'Allô ?', pos: 'expression', ipa: 'a.lo', en: 'Hello? (on the phone only)', vi: 'Alô?',
    ex: { fr: 'Allô ? Maman ? Je t’entends très bien !', en: 'Hello? Mum? I can hear you very well!', vi: 'Alô? Mẹ à? Con nghe rất rõ!' }, note: L('Only on the phone — never in the street.', 'Chỉ dùng trên điện thoại — không bao giờ dùng ngoài đường.') },
  { id: 'v-voix', fr: 'voix', pos: 'noun', gender: 'f', article: 'la', plural: 'voix', ipa: 'vwa', en: 'voice', vi: 'giọng nói',
    ex: { fr: 'Ça fait du bien d’entendre ta voix !', en: 'It feels good to hear your voice!', vi: 'Nghe giọng con thật dễ chịu!' }, note: L('Same spelling in the plural: les voix.', 'Số nhiều viết y hệt: les voix.') },
  { id: 'v-grandir', fr: 'grandir', pos: 'verb', ipa: 'ɡʁɑ̃.diʁ', en: 'to grow (up)', vi: 'lớn lên, cao lên',
    ex: { fr: 'Nam a encore grandi : un mètre quatre-vingts !', en: 'Nam has grown again: one metre eighty!', vi: 'Nam lại cao thêm: một mét tám!' }, note: L('Like finir: il grandit, ils grandissent.', 'Chia như finir: il grandit, ils grandissent.') },
  { id: 'v-tellement', fr: 'tellement', pos: 'adverb', ipa: 'tɛl.mɑ̃', en: 'so, so much', vi: 'quá, đến thế',
    ex: { fr: 'Tu nous manques tellement !', en: 'We miss you so much!', vi: 'Cả nhà nhớ con quá!' }, note: L('tellement + adjective or after a verb: il parle tellement vite !', 'tellement + tính từ hoặc sau động từ: il parle tellement vite !') },
  { id: 'v-nouvelles-de', fr: 'avoir des nouvelles (de)', pos: 'phrase', ipa: 'a.vwaʁ de nu.vɛl', en: 'to hear from (someone)', vi: 'có tin tức (của ai)',
    ex: { fr: 'Tu as des nouvelles de Thu ?', en: 'Have you heard from Thu?', vi: 'Con có tin tức gì của Thu không?' }, note: L('From la nouvelle (week 21): news of a person this time.', 'Từ la nouvelle (tuần 21): lần này là tin tức về một người.') },
  { id: 'v-de-temps-en-temps', fr: 'de temps en temps', pos: 'phrase', ipa: 'də tɑ̃.zɑ̃ tɑ̃', en: 'from time to time', vi: 'thỉnh thoảng',
    ex: { fr: 'De temps en temps, Linh écrit de vraies lettres.', en: 'From time to time, Linh writes real letters.', vi: 'Thỉnh thoảng, Linh viết những lá thư thật.' }, note: L('Between parfois and souvent on the frequency ladder (week 6).', 'Nằm giữa parfois và souvent trên thang tần suất (tuần 6).') },
  { id: 'v-raccrocher', fr: 'raccrocher', pos: 'verb', ipa: 'ʁa.kʁɔ.ʃe', en: 'to hang up', vi: 'cúp máy',
    ex: { fr: 'Ne raccroche pas, ta grand-mère veut te parler !', en: 'Don’t hang up, your grandmother wants to talk to you!', vi: 'Đừng cúp máy, bà muốn nói chuyện với con!' }, note: L('The opposite of rappeler (week 12) is easy to confuse — rappeler = to call back.', 'Dễ nhầm với rappeler (tuần 12) — rappeler = gọi lại.') },
  { id: 'v-decalage', fr: 'décalage horaire', pos: 'phrase', ipa: 'de.ka.laʒ ɔ.ʁɛʁ', en: 'time difference, jet lag', vi: 'chênh lệch múi giờ',
    ex: { fr: 'Avec le décalage horaire, il est déjà 16 h à Hanoï.', en: 'With the time difference, it is already 4 p.m. in Hanoi.', vi: 'Với chênh lệch múi giờ, ở Hà Nội đã 16 giờ.' }, note: null },
];

const day = {
  ...meta(24, 2, 'a2', L('Hello Hanoi: one call, every tense', 'Alô Hà Nội: một cuộc gọi, đủ mọi thì')),
  prerequisites: ['fr-a2-w24-d01'],
  outcomes: [
    { id: 'o-phone', ...L('Handle a phone call: Allô ?, c’est…, je t’entends mal, ne raccroche pas, je te rappelle.', 'Xử lý một cuộc gọi: Allô ?, c’est…, je t’entends mal, ne raccroche pas, je te rappelle.') },
    { id: 'o-follow-long', ...L('Follow a long, real conversation that moves between past, present and future.', 'Theo dõi một cuộc trò chuyện dài, thực tế, chuyển giữa quá khứ, hiện tại và tương lai.') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w24d02-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 5, 60: 7 }, outcomes: ['o-phone'],
      title: L('New words: on the line', 'Từ mới: trên đường dây'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w24d02-v-match', 'vocabulary', 'conversation', L('Match each word with its meaning.', 'Nối mỗi từ với nghĩa của nó.'),
          [['Allô ?', L('Hello? (phone)', 'Alô?')], ['la voix', L('the voice', 'giọng nói')], ['grandir', L('to grow', 'lớn lên')],
           ['tellement', L('so much', 'quá, đến thế')], ['raccrocher', L('to hang up', 'cúp máy')], ['le décalage horaire', L('the time difference', 'chênh lệch múi giờ')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w24d02-v-e1', 'vocabulary', 'conversation', L('À la fin d’un appel, on…', 'Cuối cuộc gọi, người ta…'), ['raccroche', 'rappelle', 'grandit'], 0, L('raccrocher = to hang up; rappeler = to call back.', 'raccrocher = cúp máy; rappeler = gọi lại.')),
      ],
    },
    {
      id: 'w24d02-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 7, 60: 9 }, outcomes: ['o-phone'],
      title: L('Grammar: the phone toolbox', 'Ngữ pháp: bộ đồ nghề điện thoại'),
      grammarTopic: { id: 'g-phone', level: 'a2', title: L('Telephone French', 'Tiếng Pháp trên điện thoại') },
      steps: [
        info('w24d02-g-i1', L('From allô to bisous', 'Từ allô đến bisous'), [
          { t: 'table', head: [L('Moment', 'Thời điểm'), L('Say…', 'Hãy nói…')], rows: [
            [L('opening', 'mở đầu'), 'Allô ? — Allô, c’est Linh !'],
            [L('checking the line', 'kiểm tra đường truyền'), 'Je t’entends mal. / Tu m’entends ?'],
            [L('keeping someone on', 'giữ máy'), 'Ne raccroche pas ! / Attends, je te passe Nam.'],
            [L('closing', 'kết thúc'), 'Je dois raccrocher. Je te rappelle dimanche. Bises !']] },
          { t: 'tip', text: L('je te passe X = I’m handing the phone to X. And the week-21 pronouns shine on the phone: je t’entends, tu me manques, je te rappelle.', 'je te passe X = mẹ/tớ chuyển máy cho X. Và đại từ tuần 21 rất hữu ích trên điện thoại: je t’entends, tu me manques, je te rappelle.') },
        ]),
        mcq('w24d02-g-e1', 'grammar', 'conversation', L('Le téléphone sonne. Tu réponds :', 'Điện thoại reo. Bạn trả lời:'), ['Allô ?', 'Bonjour madame !', 'Quoi de neuf ?'], 0, L('On the phone: Allô ?', 'Trên điện thoại: Allô ?')),
        text('w24d02-g-e2', 'grammar', 'conversation', L('Complete: Attends, je te ___ ta grand-mère !', 'Hoàn thành: Attends, je te ___ ta grand-mère !'), ['passe'], L('je te passe X = I hand the phone to X.', 'je te passe X = chuyển máy cho X.'), { frame: 'Attends, je te ___ ta grand-mère !' }),
        mcq('w24d02-g-e3', 'grammar', 'object-pronouns', L('La ligne est mauvaise : « Je … entends mal ! »', 'Đường truyền kém: « Je … entends mal ! »'), ['te', 't’', 'toi'], 1, L('te + entends → t’entends.', 'te + entends → t’entends.')),
        mcq('w24d02-g-e4', 'grammar', 'conversation', L('Tu dois partir. Tu dis :', 'Bạn phải đi. Bạn nói:'), ['Je raccroche sans parler.', 'Je dois raccrocher — je te rappelle demain !', 'Ne m’appelle pas.'], 1, L('Close warmly and promise the next call.', 'Kết thúc ấm áp và hứa cuộc gọi sau.')),
      ],
    },
    {
      id: 'w24d02-listen', type: 'listening', skill: 'listening', minutes: { 45: 16, 60: 21 }, outcomes: ['o-follow-long'],
      title: L('Listening: Saturday morning, Hanoi calling', 'Nghe: sáng thứ bảy, Hà Nội gọi đến'),
      steps: [
        mcq('w24d02-l-a1', 'listening', 'conversation', L('Voicemail 1. When did Thu call?', 'Tin nhắn thoại 1. Thu đã gọi khi nào?'), ['This morning', 'Last week', 'Yesterday evening'], 2, L('je t’ai appelée hier soir.', 'je t’ai appelée hier soir.'), { audio: 'Salut Linh, c’est Thu ! Je t’ai appelée hier soir, mais tu ne réponds pas. Rappelle-moi !', optionsVi: ['Sáng nay', 'Tuần trước', 'Tối hôm qua'] }),
        mcq('w24d02-l-a2', 'listening', 'future', L('Voicemail 2. What will Bastien send tonight?', 'Tin nhắn thoại 2. Tối nay Bastien sẽ gửi gì?'), ['The Grenoble plan', 'A photo', 'His homework'], 0, L('je t’enverrai le plan de Grenoble ce soir.', 'je t’enverrai le plan de Grenoble ce soir.'), { audio: 'C’est Bastien ! Pour cet été : je t’enverrai le plan de Grenoble ce soir. Dis-moi si juillet marche pour toi !', optionsVi: ['Kế hoạch Grenoble', 'Một tấm ảnh', 'Bài tập của cậu ấy'] }),
        { id: 'w24d02-l-d1', kind: 'dialogue', heading: L('Allô, ma fille !', 'Alô, con gái!'), context: L('Saturday 10 April, 9 a.m. in Lyon — 2 p.m. in Hanoi. Linh’s mother calls; the whole family is home.', 'Thứ bảy, ngày 10 tháng tư, 9 giờ sáng ở Lyon — 14 giờ ở Hà Nội. Mẹ của Linh gọi; cả nhà đang ở nhà.'), lines: [
          { sp: 'Linh', fr: 'Allô ? Maman ! Ça fait du bien d’entendre ta voix.', en: 'Hello? Mum! It feels good to hear your voice.', vi: 'Alô? Mẹ! Nghe giọng mẹ thật dễ chịu.' },
          { sp: 'La mère', fr: 'Ma fille ! Ici, il est déjà deux heures de l’après-midi — ce décalage horaire ! Alors, quoi de neuf à Lyon ?', en: 'My girl! Here it’s already two in the afternoon — this time difference! So, what’s new in Lyon?', vi: 'Con gái! Ở đây đã hai giờ chiều rồi — cái chênh lệch múi giờ này! Nào, ở Lyon có gì mới?' },
          { sp: 'Linh', fr: 'Dimanche dernier, on a visité le Vieux-Lyon avec un guide : Hugo ! C’était le plus beau quartier que je connais. Et toi, maman ? Tu as des nouvelles de Thu ?', en: 'Last Sunday we visited Old Lyon with a guide: Hugo! It was the most beautiful neighbourhood I know. And you, mum? Have you heard from Thu?', vi: 'Chủ nhật tuần trước, bọn con thăm Vieux-Lyon với một hướng dẫn viên: Hugo! Đó là khu phố đẹp nhất con biết. Còn mẹ? Mẹ có tin gì của Thu không?' },
          { sp: 'La mère', fr: 'Oui ! Elle viendra à Hanoï en août. Et Nam a encore grandi — un mètre quatre-vingts ! Il joue tellement bien au football maintenant…', en: 'Yes! She’ll come to Hanoi in August. And Nam has grown again — one metre eighty! He plays football so well now…', vi: 'Có! Tháng tám con bé sẽ về Hà Nội. Còn Nam lại cao thêm — một mét tám! Giờ nó đá bóng giỏi lắm…' },
          { sp: 'Linh', fr: 'Un mètre quatre-vingts ? Quand je suis partie, il était plus petit que moi !', en: 'One metre eighty?! When I left, he was smaller than me!', vi: 'Một mét tám á?! Hồi con đi, nó còn thấp hơn con mà!' },
          { sp: 'La mère', fr: 'Les enfants grandissent, ma fille. Et ton examen ? Tu seras prête en juin ?', en: 'Children grow, my girl. And your exam? Will you be ready in June?', vi: 'Trẻ con lớn mà, con gái. Thế kỳ thi của con? Tháng sáu con sẽ sẵn sàng chứ?' },
          { sp: 'Linh', fr: 'Je révise de temps en temps… bon, d’accord : je réviserai tous les jours ! Et après l’examen, je viendrai trois semaines. Promis.', en: 'I revise from time to time… OK, fine: I will revise every day! And after the exam, I’ll come for three weeks. Promise.', vi: 'Con thỉnh thoảng ôn bài… thôi được: con sẽ ôn mỗi ngày! Và sau kỳ thi, con sẽ về ba tuần. Hứa đấy.' },
          { sp: 'La mère', fr: 'Ne raccroche pas ! Je te passe ta grand-mère — elle a fait du phở et elle veut te raconter.', en: 'Don’t hang up! I’m handing you to your grandmother — she made phở and she wants to tell you about it.', vi: 'Đừng cúp máy! Mẹ chuyển máy cho bà — bà vừa nấu phở và muốn kể cho con.' },
          { sp: 'La grand-mère', fr: 'Ma petite Linh ! Tu nous manques tellement. En juillet, je ferai le grand phở du retour — et tu me raconteras tout, en français !', en: 'My little Linh! We miss you so much. In July I’ll make the great homecoming phở — and you’ll tell me everything, in French!', vi: 'Linh bé của bà! Cả nhà nhớ con quá. Tháng bảy bà sẽ nấu nồi phở mừng con về — và con sẽ kể bà nghe mọi chuyện, bằng tiếng Pháp nhé!' }],
          glossary: [['Ça fait du bien', L('it feels good', 'thật dễ chịu')], ['prêt / prête', L('ready (week 17)', 'sẵn sàng (tuần 17)')]] },
        mcq('w24d02-l-q1', 'listening', 'conversation', L('What time is it in Hanoi during the call?', 'Lúc gọi, ở Hà Nội là mấy giờ?'), ['9 a.m.', '8 p.m.', '2 p.m.'], 2, L('il est déjà deux heures de l’après-midi.', 'il est déjà deux heures de l’après-midi.'), { optionsVi: ['9 giờ sáng', '20 giờ', '14 giờ'] }),
        mcq('w24d02-l-q2', 'listening', 'conversation', L('What is the news about Nam?', 'Tin mới về Nam là gì?'), ['He has grown to 1 m 80', 'He passed an exam', 'He is coming to Lyon'], 0, L('Nam a encore grandi — un mètre quatre-vingts.', 'Nam a encore grandi — un mètre quatre-vingts.'), { optionsVi: ['Cậu bé đã cao 1 m 80', 'Cậu bé đỗ một kỳ thi', 'Cậu bé sắp sang Lyon'] }),
        mcq('w24d02-l-q3', 'listening', 'future', L('What does Linh promise?', 'Linh hứa gì?'), ['To call Thu', 'To make phở', 'To revise every day and come for three weeks'], 2, L('je réviserai tous les jours… je viendrai trois semaines.', 'je réviserai tous les jours… je viendrai trois semaines.'), { optionsVi: ['Gọi cho Thu', 'Nấu phở', 'Ôn bài mỗi ngày và về ba tuần'] }),
        mcq('w24d02-l-q4', 'listening', 'pc-imparfait', L('« Quand je suis partie, il était plus petit que moi » — the two tenses are…', '« Quand je suis partie, il était plus petit que moi » — hai thì là…'), ['passé composé + imparfait', 'futur + présent', 'two futures'], 0, L('An event (je suis partie) against a background (il était).', 'Một sự việc (je suis partie) trên một bối cảnh (il était).'), { optionsVi: ['passé composé + imparfait', 'tương lai + hiện tại', 'hai thì tương lai'] }),
        dictation('w24d02-l-dict1', 'Ne raccroche pas, je te passe ta grand-mère !', L('Phone commands with pronouns.', 'Mệnh lệnh trên điện thoại với đại từ.')),
      ],
    },
    {
      id: 'w24d02-pron', type: 'pronunciation', skill: 'pronunciation', minutes: { 45: 7, 60: 9 }, outcomes: ['o-follow-long'],
      title: L('Pronunciation: hear the tense in one syllable', 'Phát âm: nghe ra thì trong một âm tiết'),
      steps: [
        info('w24d02-p-i1', L('[ʒə], [ʒe], [ʒi.ʁe]', '[ʒə], [ʒe], [ʒi.ʁe]'), [
          { t: 'p', text: L('The first beat often tells the tense: je mange [ʒə] (present) · j’ai mangé [ʒe] (past) · je mangerai […ʁe at the end] (future). Train your ear on the first and last syllables.', 'Nhịp đầu tiên thường cho biết thì: je mange [ʒə] (hiện tại) · j’ai mangé [ʒe] (quá khứ) · je mangerai ([…ʁe] ở cuối) (tương lai). Hãy luyện tai với âm tiết đầu và cuối.') },
        ]),
        mcq('w24d02-p-e1', 'pronunciation', 'pc-imparfait', L('Listen. Present or past?', 'Nghe. Hiện tại hay quá khứ?'), ['je téléphone (present)', 'j’ai téléphoné (past)'], 1, L('[ʒe] + [te.le.fɔ.ne]: the past.', '[ʒe] + [te.le.fɔ.ne]: quá khứ.'), { audio: 'J’ai téléphoné à ma mère ce matin.', optionsVi: ['je téléphone (hiện tại)', 'j’ai téléphoné (quá khứ)'] }),
        mcq('w24d02-p-e2', 'pronunciation', 'future', L('Listen. Present or future?', 'Nghe. Hiện tại hay tương lai?'), ['je viens (present)', 'je viendrai (future)'], 1, L('[vjɛ̃.dʁe]: the future of venir.', '[vjɛ̃.dʁe]: tương lai của venir.'), { audio: 'Après l’examen, je viendrai trois semaines.', optionsVi: ['je viens (hiện tại)', 'je viendrai (tương lai)'] }),
        mcq('w24d02-p-e3', 'pronunciation', 'pc-imparfait', L('Listen. One event or a background?', 'Nghe. Một sự việc hay một bối cảnh?'), ['An event — il a grandi', 'A background — il grandissait'], 0, L('[a ɡʁɑ̃.di]: passé composé, a completed change.', '[a ɡʁɑ̃.di]: passé composé, một thay đổi đã hoàn thành.'), { audio: 'Nam a beaucoup grandi cette année !', optionsVi: ['Một sự việc — il a grandi', 'Một bối cảnh — il grandissait'] }),
        dictation('w24d02-p-dict1', 'Tu nous manques tellement !', L('manquer works backwards: YOU are missed BY us.', 'manquer hoạt động ngược: CON được CẢ NHÀ nhớ.')),
      ],
    },
    {
      id: 'w24d02-produce', type: 'production', skill: 'speaking', minutes: { 45: 5, 60: 7 }, outcomes: ['o-phone'],
      title: L('Speaking: leave a voicemail', 'Nói: để lại tin nhắn thoại'),
      steps: [
        { id: 'w24d02-s1', kind: 'speak', skill: 'speaking',
          prompt: L('Leave a voicemail for a friend: who you are, why you called (past), one plan (future), and ask them to call back.', 'Để lại tin nhắn thoại cho một người bạn: bạn là ai, vì sao bạn gọi (quá khứ), một dự định (tương lai), và nhờ họ gọi lại.'),
          question: 'Léa ne répond pas. Laissez votre message !', reference: 'Allô Léa, c’est moi ! Je t’ai appelée parce que j’ai deux places de cinéma pour samedi. On ira à la séance de 20 h, et après, on mangera quelque part. Rappelle-moi ce soir — bises !' },
        { id: 'w24d02-s2', kind: 'speak', skill: 'speaking', optional45: true,
          prompt: L('The line is bad. Say aloud: you can’t hear well, don’t hang up, you will call back in five minutes.', 'Đường truyền kém. Hãy nói to: bạn nghe không rõ, đừng cúp máy, bạn sẽ gọi lại sau năm phút.'),
          question: 'Allô ? Allô ? Tu es là ?', reference: 'Allô ? Je t’entends très mal… Ne raccroche pas ! Bon — je te rappelle dans cinq minutes, d’accord ?' },
      ],
    },
    {
      id: 'w24d02-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 5, 60: 7 }, outcomes: ['o-follow-long'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        mcq('w24d02-c1', 'grammar', 'conversation', L('Rappeler ou raccrocher ? « Je suis au travail, je te … dans une heure. »', 'Rappeler hay raccrocher? « Je suis au travail, je te … dans une heure. »'), ['raccroche', 'passe', 'rappelle'], 2, L('Calling back later → rappeler.', 'Gọi lại sau → rappeler.')),
        text('w24d02-c2', 'grammar', 'conversation', L('Complete with grandir: Les enfants ___ tellement vite !', 'Hoàn thành với grandir: Les enfants ___ tellement vite !'), ['grandissent'], L('Like finir: ils grandissent.', 'Như finir: ils grandissent.'), { frame: 'Les enfants ___ tellement vite !' }),
        mcq('w24d02-c3', 'grammar', 'future', L('Review from week 22: Quand Linh … à Hanoï, sa grand-mère fera le grand phở. (arriver)', 'Ôn tuần 22: Quand Linh … à Hanoï, sa grand-mère fera le grand phở. (arriver)'), ['arrive', 'est arrivée', 'arrivera'], 2, L('quand + future in both halves.', 'quand + tương lai ở cả hai vế.')),
      ],
    },
  ],
};

day.provenance.created = '2026-12-01';

day.provenance.created = '2026-12-01';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-12-01', by: 'Claude (AI acting as French teacher) + automated QA', notes: "Bisous (untaught) → Bises; répondeur/bip, occupé, centimètres and an invented Nam-writes-French fact replaced; a tỏa sáng metaphor dropped from the Vietnamese; answers rebalanced from 60%. Time check: April = summer time, Hanoi is five hours ahead of Lyon, so 9 a.m. / 2 p.m. is right and consistent with the week-5 'six hours in winter' fact. je t'enverrai (envoyer's irregular future, untaught) kept in a voicemail as comprehension-only exposure." };

require('./_culture')(day);
module.exports = day;
