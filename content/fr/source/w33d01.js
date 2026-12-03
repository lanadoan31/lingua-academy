// Week 33 · Day 1 — New grammar and vocabulary: the relative pronoun dont (verbs and adjectives with de). AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-apprendre', fr: 'apprendre', pos: 'verb', ipa: 'a.pʁɑ̃dʁ', en: 'to learn', vi: 'học',
    ex: { fr: 'On apprend une langue tous les jours, pas la veille de l’examen.', en: 'You learn a language every day, not the night before the exam.', vi: 'Người ta học một ngôn ngữ mỗi ngày, chứ không phải vào đêm trước kỳ thi.' }, note: L('Conjugated like prendre (week 8): j’apprends, nous apprenons, ils apprennent; past participle appris.', 'Chia như prendre (tuần 8): j’apprends, nous apprenons, ils apprennent; quá khứ phân từ appris.') },
  { id: 'v-comprendre', fr: 'comprendre', pos: 'verb', ipa: 'kɔ̃.pʁɑ̃dʁ', en: 'to understand', vi: 'hiểu',
    ex: { fr: 'Je comprends enfin la différence entre qui et que !', en: 'I finally understand the difference between qui and que!', vi: 'Cuối cùng tôi đã hiểu sự khác nhau giữa qui và que!' }, note: L('You have said « Je ne comprends pas » since week 1 — here is the whole verb, a brother of prendre and apprendre.', 'Bạn đã nói « Je ne comprends pas » từ tuần 1 — đây là cả động từ, anh em của prendre và apprendre.') },
  { id: 'v-universite', fr: 'université', pos: 'noun', gender: 'f', article: 'l’', plural: 'universités', ipa: 'y.ni.vɛʁ.si.te', en: 'university', vi: 'trường đại học',
    ex: { fr: 'Linh étudie l’informatique à l’université.', en: 'Linh studies computer science at university.', vi: 'Linh học ngành tin học ở trường đại học.' }, note: null },
  { id: 'v-matiere', fr: 'matière', pos: 'noun', gender: 'f', article: 'la', plural: 'matières', ipa: 'ma.tjɛʁ', en: 'school subject', vi: 'môn học',
    ex: { fr: 'Ma matière préférée ? Le français, bien sûr !', en: 'My favourite subject? French, of course!', vi: 'Môn học yêu thích của tôi ư? Tiếng Pháp, tất nhiên rồi!' }, note: null },
  { id: 'v-lecon', fr: 'leçon', pos: 'noun', gender: 'f', article: 'la', plural: 'leçons', ipa: 'lə.sɔ̃', en: 'lesson', vi: 'bài học',
    ex: { fr: 'La leçon de ce soir est une petite clé, pas une grande porte.', en: 'Tonight’s lesson is a little key, not a big door.', vi: 'Bài học tối nay là một chiếc chìa khóa nhỏ, không phải một cánh cửa lớn.' }, note: null },
  { id: 'v-eleve', fr: 'élève', pos: 'noun', gender: 'mf', article: 'l’', plural: 'élèves', ipa: 'e.lɛv', en: 'pupil, student (any age, school) (un élève, une élève)', vi: 'học sinh, học viên (un élève, une élève)',
    ex: { fr: 'Un bon élève pose des questions.', en: 'A good pupil asks questions.', vi: 'Một học viên giỏi thì hay đặt câu hỏi.' }, note: L('Masculine or feminine with the same form: un élève, une élève. étudiant (week 1) is for university; élève works for any class — yours too.', 'Giống đực hoặc giống cái cùng một dạng: un élève, une élève. étudiant (tuần 1) dành cho đại học; élève dùng cho mọi lớp học — kể cả lớp của bạn.') },
  { id: 'v-grammaire', fr: 'grammaire', pos: 'noun', gender: 'f', article: 'la', plural: 'grammaires', ipa: 'ɡʁa.mɛʁ', en: 'grammar', vi: 'ngữ pháp',
    ex: { fr: 'Pour l’examen, nous révisons la grammaire avec des fiches.', en: 'For the exam, we revise grammar with cards.', vi: 'Để chuẩn bị cho kỳ thi, chúng tôi ôn ngữ pháp bằng các tấm thẻ.' }, note: null },
];

const day = {
  ...meta(33, 1, 'b1', L('Dont: the little key', 'Dont: chiếc chìa khóa nhỏ')),
  prerequisites: ['fr-b1-w32-d06'],
  outcomes: [
    { id: 'o-dont-verbs', ...L('Use dont for de-complements: le concours dont on parle, les fiches dont j’ai besoin.', 'Dùng dont cho bổ ngữ với de: le concours dont on parle, les fiches dont j’ai besoin.') },
    { id: 'o-dont-choose', ...L('Choose between qui, que, où and dont by asking which word the verb needs.', 'Chọn giữa qui, que, où và dont bằng cách hỏi động từ cần từ nào.') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w33d01-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 6, 60: 8 }, outcomes: ['o-dont-verbs'],
      title: L('New words: the classroom family', 'Từ mới: gia đình lớp học'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w33d01-v-match', 'vocabulary', 'education', L('Match each word with its meaning.', 'Nối mỗi từ với nghĩa của nó.'),
          [['apprendre', L('to learn', 'học')], ['comprendre', L('to understand', 'hiểu')], ['la matière', L('the school subject', 'môn học')],
           ['la leçon', L('the lesson', 'bài học')], ['l’élève', L('the pupil', 'học sinh, học viên')], ['la grammaire', L('grammar', 'ngữ pháp')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w33d01-v-e1', 'vocabulary', 'education', L('Linh étudie l’informatique à…', 'Linh học tin học ở…'), ['l’université', 'la matière', 'la leçon'], 0, L('à l’université — the place where students study.', 'à l’université — nơi sinh viên học.')),
        mcq('w33d01-v-e2', 'vocabulary', 'education', L('J’écoute, je lis, je répète… bref, j’… le français.', 'Tôi nghe, tôi đọc, tôi nhắc lại… tóm lại, tôi… tiếng Pháp.'), ['comprends', 'apprends', 'oublie'], 1, L('apprendre — to learn. comprendre is to understand.', 'apprendre — học. comprendre là hiểu.')),
      ],
    },
    {
      id: 'w33d01-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 15, 60: 19 }, outcomes: ['o-dont-verbs', 'o-dont-choose'],
      title: L('Grammar: dont, the key for de', 'Ngữ pháp: dont, chìa khóa cho de'),
      grammarTopic: { id: 'g-dont-intro', level: 'b1', title: L('The relative pronoun dont: verbs and adjectives with de', 'Đại từ quan hệ dont: động từ và tính từ đi với de') },
      steps: [
        info('w33d01-g-i1', L('Not a new door — a little key', 'Không phải cửa mới — một chiếc chìa khóa nhỏ'), [
          { t: 'objective', text: L('In week 23 you learned to glue two sentences with qui, que and où. But some verbs carry de with them: parler DE, avoir besoin DE, se souvenir DE, rêver DE, avoir peur DE. For those, French has a fourth little word: dont.', 'Ở tuần 23, bạn đã học cách dán hai câu bằng qui, que và où. Nhưng một số động từ mang theo de: parler DE, avoir besoin DE, se souvenir DE, rêver DE, avoir peur DE. Với chúng, tiếng Pháp có từ nhỏ thứ tư: dont.') },
          { t: 'table', head: [L('Two sentences', 'Hai câu'), L('One sentence with dont', 'Một câu với dont')], rows: [
            ['Voilà le concours. Tout le monde parle DE ce concours.', 'Voilà le concours dont tout le monde parle.'],
            ['Voilà les fiches. J’ai besoin DE ces fiches.', 'Voilà les fiches dont j’ai besoin.'],
            ['C’est un voyage. Linh rêve DE ce voyage.', 'C’est le voyage dont Linh rêve.'],
            ['C’est une histoire. Mei est fière DE cette histoire.', 'C’est l’histoire dont Mei est fière.']] },
          { t: 'p', text: L('The test: say the small sentence alone. « Tout le monde parle… de quoi ? » If the verb asks de quoi or de qui, the key is dont. Adjectives play too: fier de, content de → dont. And the good news for your ears: dont never changes — no agreement, one form.', 'Phép thử: nói riêng câu nhỏ. « Tout le monde parle… de quoi ? » Nếu động từ hỏi de quoi hay de qui, chìa khóa là dont. Tính từ cũng tham gia: fier de, content de → dont. Và tin vui cho đôi tai của bạn: dont không bao giờ đổi dạng — không hợp giống, chỉ một dạng.') },
          { t: 'mistakes', rows: [
            ['le livre que j’ai besoin', 'le livre dont j’ai besoin', L('avoir besoin DE → dont, not que.', 'avoir besoin DE → dont, không phải que.')],
            ['la ville dont j’habite', 'la ville où j’habite', L('habiter asks où, not de quoi — no de, no dont.', 'habiter hỏi où, không hỏi de quoi — không có de thì không dùng dont.')],
            ['le film dont j’ai vu', 'le film que j’ai vu', L('voir takes a direct object → que.', 'voir có bổ ngữ trực tiếp → que.')]] },
        ]),
        mcq('w33d01-g-e1', 'grammar', 'relatives', L('Voilà l’examen … tout le monde parle.', 'Đây là kỳ thi … mọi người đều nói đến.'), ['que', 'dont', 'qui'], 1, L('parler DE → dont.', 'parler DE → dont.')),
        mcq('w33d01-g-e2', 'grammar', 'relatives', L('Les fiches … j’ai besoin sont sur la table.', 'Những tấm thẻ … tôi cần đang ở trên bàn.'), ['dont', 'que', 'où'], 0, L('avoir besoin DE → dont.', 'avoir besoin DE → dont.')),
        text('w33d01-g-e3', 'grammar', 'relatives', L('Join with dont: « Voilà la grand-mère. Bastien parle souvent de cette grand-mère. » → Voilà la grand-mère ___ Bastien parle souvent.', 'Nối bằng dont: « Voilà la grand-mère. Bastien parle souvent de cette grand-mère. » → Voilà la grand-mère ___ Bastien parle souvent.'), ['dont'], L('parler de quelqu’un → dont.', 'parler de ai đó → dont.'), { frame: 'Voilà la grand-mère ___ Bastien parle souvent.' }),
        mcq('w33d01-g-e4', 'grammar', 'relatives', L('C’est l’histoire … Mei est si fière.', 'Đó là câu chuyện … Mei rất tự hào.'), ['qui', 'où', 'dont'], 2, L('être fier DE → dont.', 'être fier DE → dont.')),
        mcq('w33d01-g-e5', 'grammar', 'relatives', L('Which sentence is correct?', 'Câu nào đúng?'), ['le café dont je vais le jeudi', 'le café où je vais le jeudi', 'le café que je vais le jeudi'], 1, L('aller asks où — no de, so no dont.', 'aller hỏi où — không có de nên không dùng dont.')),
        order('w33d01-g-e6', 'grammar', 'relatives', L('Put the words in order: “Here is the trip Linh dreams about.”', 'Sắp xếp các từ: “Đây là chuyến đi mà Linh mơ đến.”'),
          ['Voilà', 'le', 'voyage', 'dont', 'Linh', 'rêve'], L('rêver DE → dont.', 'rêver DE → dont.'), ['dont', 'voyage', 'Voilà', 'rêve', 'le', 'Linh'], { alts: [['Voilà', 'le', 'voyage', 'dont', 'rêve', 'Linh']] }),
        mcq('w33d01-g-e7', 'grammar', 'relatives', L('Le 5 juin est un jour … on se souviendra longtemps.', 'Ngày 5 tháng sáu là một ngày … người ta sẽ nhớ mãi.'), ['dont', 'qui', 'que'], 0, L('se souvenir DE → dont — even for a day.', 'se souvenir DE → dont — kể cả với một ngày.')),
        text('w33d01-g-e8', 'grammar', 'relatives', L('Complete with qui, que or dont: La grammaire est une matière ___ j’apprends avec plaisir.', 'Hoàn thành với qui, que hoặc dont: La grammaire est une matière ___ j’apprends avec plaisir.'), ['que'], L('apprendre takes a direct object → que. No de here!', 'apprendre có bổ ngữ trực tiếp → que. Không có de ở đây!'), { frame: 'La grammaire est une matière ___ j’apprends avec plaisir.' }),
      ],
    },
    {
      id: 'w33d01-listen', type: 'listening', skill: 'listening', minutes: { 45: 12, 60: 16 }, outcomes: ['o-dont-verbs'],
      title: L('Listening: back to work', 'Nghe: trở lại với việc học'),
      steps: [
        { id: 'w33d01-l-d1', kind: 'dialogue', heading: L('La petite clé du lundi', 'Chiếc chìa khóa nhỏ của thứ hai'), context: L('Monday 7 June, in class. Two days after the results, nine days before the exam — Mme Dubois brings the class back to earth, gently.', 'Thứ hai, ngày 7 tháng sáu, trong lớp. Hai ngày sau khi có kết quả, chín ngày trước kỳ thi — cô Dubois nhẹ nhàng đưa cả lớp trở lại mặt đất.'), lines: [
          { sp: 'Mme Dubois', fr: 'Bonsoir, les champions ! Oui, parlons une minute du concours dont toute la ville parle… et puis au travail : l’examen est dans neuf jours.', en: 'Good evening, champions! Yes, let’s talk for one minute about the contest the whole town is talking about… and then to work: the exam is in nine days.', vi: 'Chào buổi tối, các nhà vô địch! Được, chúng ta nói một phút về cuộc thi mà cả thành phố đang bàn tán… rồi bắt tay vào việc: còn chín ngày nữa là thi.' },
          { sp: 'Minh', fr: 'Madame, le subjonctif était la dernière grande porte, non ? Alors ce soir, pas de grammaire ?', en: 'Madam, the subjunctive was the last big door, wasn’t it? So tonight, no grammar?', vi: 'Thưa cô, subjonctif là cánh cửa lớn cuối cùng rồi mà? Vậy tối nay không học ngữ pháp ạ?' },
          { sp: 'Mme Dubois', fr: 'Bien essayé, Minh ! La dernière porte, oui. Mais ce soir je vous donne une petite clé : dont. Ce n’est pas une porte nouvelle — elle ouvre des phrases que vous connaissez déjà.', en: 'Nice try, Minh! The last door, yes. But tonight I am giving you a little key: dont. It is not a new door — it opens sentences you already know.', vi: 'Cố gắng tốt lắm, Minh! Cánh cửa cuối cùng, đúng vậy. Nhưng tối nay cô tặng các em một chiếc chìa khóa nhỏ: dont. Nó không phải cửa mới — nó mở những câu các em đã biết.' },
          { sp: 'Sofia', fr: 'Une clé ? Montrez, madame !', en: 'A key? Show us, madam!', vi: 'Một chiếc chìa khóa ư? Cô cho xem đi ạ!' },
          { sp: 'Mme Dubois', fr: 'Vous dites : « J’ai besoin de mes fiches. » Et aussi : « Mes fiches sont à la maison. » Avec la clé : « Les fiches dont j’ai besoin sont à la maison. » Parler de, rêver de, avoir besoin de — tous les verbes avec de prennent dont.', en: 'You say: “I need my cards.” And also: “My cards are at home.” With the key: “The cards I need are at home.” Parler de, rêver de, avoir besoin de — all the verbs with de take dont.', vi: 'Các em nói: « J’ai besoin de mes fiches. » Và: « Mes fiches sont à la maison. » Với chiếc chìa khóa: « Les fiches dont j’ai besoin sont à la maison. » Parler de, rêver de, avoir besoin de — mọi động từ đi với de đều dùng dont.' },
          { sp: 'Anna', fr: 'Alors je peux dire : le lundi est un jour dont j’ai peur ?', en: 'So I can say: Monday is a day I am afraid of?', vi: 'Vậy em có thể nói: thứ hai là một ngày mà em sợ?' },
          { sp: 'Mme Dubois', fr: 'Parfait, Anna — avoir peur de ! Mais cette semaine, courage : même le lundi travaille pour vous.', en: 'Perfect, Anna — avoir peur de! But this week, courage: even Monday is working for you.', vi: 'Hoàn hảo, Anna — avoir peur de! Nhưng tuần này, can đảm lên: ngay cả thứ hai cũng đang làm việc cho các em.' }],
          glossary: [['la clé', L('the key (week 3) — tonight, a grammar key', 'chìa khóa (tuần 3) — tối nay là chìa khóa ngữ pháp')], ['le champion / la championne', L('the champion', 'nhà vô địch')]] },
        mcq('w33d01-l-q1', 'listening', 'relatives', L('How does Mme Dubois present dont?', 'Cô Dubois giới thiệu dont như thế nào?'), ['A little key, not a new door', 'The last big door', 'A new exam'], 0, L('une petite clé — pas une porte nouvelle.', 'une petite clé — không phải cửa mới.'), { optionsVi: ['Một chiếc chìa khóa nhỏ, không phải cửa mới', 'Cánh cửa lớn cuối cùng', 'Một kỳ thi mới'] }),
        mcq('w33d01-l-q2', 'listening', 'relatives', L('Which verbs take the key dont?', 'Những động từ nào dùng chìa khóa dont?'), ['Verbs with à', 'Verbs with de', 'All verbs'], 1, L('tous les verbes avec de prennent dont.', 'mọi động từ đi với de đều dùng dont.'), { optionsVi: ['Động từ đi với à', 'Động từ đi với de', 'Mọi động từ'] }),
        mcq('w33d01-l-q3', 'listening', 'exams', L('When is the exam, selon Mme Dubois?', 'Kỳ thi khi nào, theo cô Dubois?'), ['In nine days', 'Tomorrow', 'In a month'], 0, L('l’examen est dans neuf jours — Wednesday 16 June.', 'l’examen est dans neuf jours — thứ tư 16 tháng sáu.'), { optionsVi: ['Chín ngày nữa', 'Ngày mai', 'Một tháng nữa'] }),
        mcq('w33d01-l-q4', 'listening', 'relatives', L('Anna’s sentence « le lundi est un jour dont j’ai peur » works because…', 'Câu của Anna « le lundi est un jour dont j’ai peur » đúng vì…'), ['avoir peur de → dont', 'lundi is masculine', 'peur is a verb'], 0, L('avoir peur DE quelque chose → dont.', 'avoir peur DE điều gì đó → dont.'), { optionsVi: ['avoir peur de → dont', 'lundi là giống đực', 'peur là động từ'] }),
        dictation('w33d01-l-dict1', 'Les fiches dont j’ai besoin sont à la maison.', L('The key sentence of the evening.', 'Câu chìa khóa của buổi tối.')),
      ],
    },
    {
      id: 'w33d01-produce', type: 'production', skill: 'writing', minutes: { 45: 7, 60: 9 }, outcomes: ['o-dont-verbs'],
      title: L('Writing and speaking: your dont sentences', 'Viết và nói: những câu dont của bạn'),
      steps: [
        { id: 'w33d01-w1', kind: 'write', skill: 'writing',
          prompt: L('Write four sentences about your learning with dont — one with parler de, one with avoir besoin de, one with être fier/fière de, one with rêver de.', 'Viết bốn câu về việc học của bạn với dont — một câu với parler de, một với avoir besoin de, một với être fier/fière de, một với rêver de.'),
          model: 'Le français est la matière dont je parle tout le temps. Le dictionnaire est l’ami dont j’ai besoin chaque soir. Parler sans peur, c’est la chose dont je suis le plus fier. Et le voyage dont je rêve ? Lire un vrai livre en français !',
          hints: [{ re: "(?<![a-zà-ÿœ])dont(?![a-zà-ÿœ])", label: L('dont, the key.', 'Đã có dont, chiếc chìa khóa.'), miss: L('Use dont: la matière dont je parle…', 'Dùng dont: la matière dont je parle…') },
            { re: "(?<![a-zà-ÿœ])(parle|besoin|fier|fière|rêve)(?![a-zà-ÿœ])", label: L('A de-verb or de-adjective.', 'Đã có động từ hoặc tính từ đi với de.'), miss: L('parler de, avoir besoin de, fier de, rêver de…', 'parler de, avoir besoin de, fier de, rêver de…') }],
          checklist: [L('Four sentences, each with dont.', 'Bốn câu, câu nào cũng có dont.'), L('Four different de-expressions.', 'Bốn cách diễn đạt khác nhau với de.')] },
        { id: 'w33d01-s1', kind: 'speak', skill: 'speaking', optional45: true,
          prompt: L('Say aloud: the thing you need most this week, with dont.', 'Nói to: điều bạn cần nhất tuần này, với dont.'),
          question: 'Qu’est-ce qu’il te faut pour bien réviser cette semaine ?', reference: 'La chose dont j’ai besoin cette semaine, c’est le calme. Et mes fiches, bien sûr — les fiches dont je suis très fier. Le soir, il faut que je dorme — c’est le conseil dont tout le monde parle !' },
      ],
    },
    {
      id: 'w33d01-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 5, 60: 8 }, outcomes: ['o-dont-choose'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        mcq('w33d01-c1', 'grammar', 'relatives', L('Grenoble est la ville … habitent les grands-parents de Bastien.', 'Grenoble là thành phố … ông bà của Bastien sinh sống.'), ['dont', 'où', 'que'], 1, L('habiter → où. The key dont only opens de.', 'habiter → où. Chìa khóa dont chỉ mở de.')),
        text('w33d01-c2', 'grammar', 'relatives', L('Complete: Le concours ___ on parle encore a trois gagnants.', 'Hoàn thành: Le concours ___ on parle encore a trois gagnants.'), ['dont'], L('parler DE → dont.', 'parler DE → dont.'), { frame: 'Le concours ___ on parle encore a trois gagnants.' }),
        mcq('w33d01-c3', 'grammar', 'subjonctif', L('Review from week 31: Il faut que je … ma dernière fiche. (faire)', 'Ôn tuần 31: Il faut que je … tấm thẻ cuối cùng của mình. (faire)'), ['fais', 'fasse', 'ferai'], 1, L('il faut que → subjunctive: fasse.', 'il faut que → subjonctif: fasse.')),
      ],
    },
  ],
};

day.provenance.created = '2026-12-01';

day.provenance.created = '2026-12-01';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-12-01', by: 'Claude (AI acting as French teacher) + automated QA', notes: "An accepted answer that elided que before j’ (qu’) removed — que does not elide before a consonant sound; a vocab example that miscounted the canon grammar cards made generic; the model’s untaught entier and a bare noun progrès rewritten (lire un vrai livre; parler sans peur). Dont framed in-story as « une petite clé », explicitly honouring week 31’s canon that the subjonctif was the last big door. The de-test (de quoi ? de qui ?) stated and drilled on parler/besoin/peur/souvenir/rêver/fier, all taught de-expressions." };

require('./_culture')(day);
module.exports = day;
