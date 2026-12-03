// Week 33 · Day 2 — Listening and pronunciation: hearing dont; dont vs donc; the dont liaison. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-prononciation', fr: 'prononciation', pos: 'noun', gender: 'f', article: 'la', plural: 'prononciations', ipa: 'pʁo.nɔ̃.sja.sjɔ̃', en: 'pronunciation', vi: 'cách phát âm',
    ex: { fr: 'La prononciation de dont et de donc — voilà le sujet du soir.', en: 'The pronunciation of dont and donc — that is tonight’s topic.', vi: 'Cách phát âm dont và donc — đó là chủ đề của tối nay.' }, note: null },
  { id: 'v-son', fr: 'son', pos: 'noun', gender: 'm', article: 'le', plural: 'sons', ipa: 'sɔ̃', en: 'sound', vi: 'âm, âm thanh',
    ex: { fr: 'Le son [k] à la fin — c’est donc, pas dont.', en: 'The [k] sound at the end — that is donc, not dont.', vi: 'Âm [k] ở cuối — đó là donc, không phải dont.' }, note: L('Same spelling as son/sa/ses (week 5), different word: le son = the sound.', 'Viết giống son/sa/ses (tuần 5), nhưng là từ khác: le son = âm thanh.') },
  { id: 'v-oral', fr: 'oral', pos: 'noun', gender: 'm', article: 'l’', plural: 'oraux', ipa: 'ɔ.ʁal', en: 'the oral (exam); speaking', vi: 'bài thi nói; phần nói',
    ex: { fr: 'L’oral est la semaine du 21 juin.', en: 'The oral is the week of 21 June.', vi: 'Bài thi nói vào tuần của ngày 21 tháng sáu.' }, note: null },
  { id: 'v-ecrit', fr: 'écrit', pos: 'noun', gender: 'm', article: 'l’', plural: 'écrits', ipa: 'e.kʁi', en: 'the written (exam); writing', vi: 'bài thi viết; phần viết',
    ex: { fr: 'L’écrit est mercredi prochain, à 18 h 30.', en: 'The written exam is next Wednesday, at 6:30 p.m.', vi: 'Bài thi viết vào thứ tư tuần sau, lúc 18 giờ 30.' }, note: L('Cousin of écrire (week 7): what you write.', 'Họ hàng của écrire (tuần 7): cái mà bạn viết ra.') },
  { id: 'v-exercice', fr: 'exercice', pos: 'noun', gender: 'm', article: 'l’', plural: 'exercices', ipa: 'ɛɡ.zɛʁ.sis', en: 'exercise', vi: 'bài tập',
    ex: { fr: 'Encore un exercice, et on prend un thé !', en: 'One more exercise, and we have a tea!', vi: 'Thêm một bài tập nữa, rồi mình uống trà!' }, note: null },
  { id: 'v-repeter', fr: 'répéter', pos: 'verb', ipa: 'ʁe.pe.te', en: 'to repeat', vi: 'nhắc lại, lặp lại',
    ex: { fr: 'Tu peux répéter la phrase, plus lentement ?', en: 'Can you repeat the sentence, more slowly?', vi: 'Bạn nhắc lại câu đó chậm hơn được không?' }, note: L('You have said « Répétez, s’il vous plaît » since week 1 — here is the verb itself: je répète, nous répétons (é → è before a silent ending).', 'Bạn đã nói « Répétez, s’il vous plaît » từ tuần 1 — đây chính là động từ: je répète, nous répétons (é → è trước đuôi câm).') },
  { id: 'v-sommeil', fr: 'sommeil', pos: 'noun', gender: 'm', article: 'le', plural: 'sommeils', ipa: 'sɔ.mɛj', en: 'sleep', vi: 'giấc ngủ',
    ex: { fr: 'Avant un examen, le sommeil est le meilleur ami de la mémoire.', en: 'Before an exam, sleep is memory’s best friend.', vi: 'Trước kỳ thi, giấc ngủ là người bạn tốt nhất của trí nhớ.' }, note: L('avoir sommeil = to be sleepy: J’ai sommeil, donc je vais dormir.', 'avoir sommeil = buồn ngủ: J’ai sommeil, donc je vais dormir.') },
];

const day = {
  ...meta(33, 2, 'b1', L('Dont or donc: train your ear', 'Dont hay donc: luyện đôi tai')),
  prerequisites: ['fr-b1-w33-d01'],
  outcomes: [
    { id: 'o-hear-dont', ...L('Hear the difference between dont [dɔ̃] and donc [dɔ̃k], and catch qui, que and dont in running speech.', 'Nghe được sự khác nhau giữa dont [dɔ̃] và donc [dɔ̃k], và bắt được qui, que, dont trong lời nói tự nhiên.') },
    { id: 'o-dont-liaison', ...L('Pronounce the dont liaison: dont on parle [dɔ̃.tɔ̃], dont il rêve [dɔ̃.til].', 'Phát âm nối âm của dont: dont on parle [dɔ̃.tɔ̃], dont il rêve [dɔ̃.til].') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w33d02-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 5, 60: 7 }, outcomes: ['o-hear-dont'],
      title: L('New words: the exam toolbox', 'Từ mới: hộp dụng cụ thi cử'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w33d02-v-match', 'vocabulary', 'exams', L('Match each word with its meaning.', 'Nối mỗi từ với nghĩa của nó.'),
          [['la prononciation', L('pronunciation', 'cách phát âm')], ['le son', L('the sound', 'âm')], ['l’oral', L('the oral exam', 'bài thi nói')],
           ['l’écrit', L('the written exam', 'bài thi viết')], ['l’exercice', L('the exercise', 'bài tập')], ['répéter', L('to repeat', 'nhắc lại')], ['le sommeil', L('sleep', 'giấc ngủ')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w33d02-v-e1', 'vocabulary', 'exams', L('Mercredi 16 juin, c’est…', 'Thứ tư 16 tháng sáu là…'), ['l’oral', 'l’écrit', 'la fête'], 1, L('l’écrit — the written exam, salle 15, 18 h 30.', 'l’écrit — bài thi viết, phòng 15, 18 giờ 30.')),
      ],
    },
    {
      id: 'w33d02-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 8, 60: 10 }, outcomes: ['o-hear-dont'],
      title: L('Grammar: two little words, one letter apart', 'Ngữ pháp: hai từ nhỏ, khác nhau một chữ cái'),
      grammarTopic: { id: 'g-dont-vs-donc', level: 'b1', title: L('dont vs donc: grammar and sound', 'dont và donc: ngữ pháp và âm thanh') },
      steps: [
        info('w33d02-g-i1', L('The key and the arrow', 'Chiếc chìa khóa và mũi tên'), [
          { t: 'table', head: [L('Word', 'Từ'), L('Job', 'Vai trò'), L('Sound', 'Âm')], rows: [
            ['dont', L('the key: joins two sentences (de)', 'chìa khóa: nối hai câu (de)'), '[dɔ̃]' ],
            ['donc', L('the arrow: gives a consequence (week 23)', 'mũi tên: nêu hệ quả (tuần 23)'), '[dɔ̃k]'],
          ] },
          { t: 'p', text: L('Compare: « Le livre dont je parle est super. » (the book I am talking about) and « Je révise, donc je suis fatigué. » (so, therefore). Your ear’s rule: donc meaning « so » at the start of a clause sounds its [k] (in set phrases like « dis donc », often not); dont never does. But dont has a secret: before a vowel, its silent t wakes up — dont on parle [dɔ̃.tɔ̃], dont il rêve [dɔ̃.til].', 'So sánh: « Le livre dont je parle est super. » (cuốn sách mà tôi đang nói đến) và « Je révise, donc je suis fatigué. » (vì vậy). Quy tắc cho đôi tai: donc mang nghĩa « vì vậy » ở đầu mệnh đề thì phát âm [k] (trong các cụm cố định như « dis donc » thường không); dont thì không bao giờ. Nhưng dont có một bí mật: trước nguyên âm, chữ t câm thức dậy — dont on parle [dɔ̃.tɔ̃], dont il rêve [dɔ̃.til].') },
          { t: 'mistakes', rows: [
            ['Je suis fatigué, dont je vais dormir.', 'Je suis fatigué, donc je vais dormir.', L('A consequence needs the arrow donc.', 'Hệ quả cần mũi tên donc.')],
            ['le voyage donc je rêve', 'le voyage dont je rêve', L('rêver de → the key dont.', 'rêver de → chìa khóa dont.')]] },
        ]),
        mcq('w33d02-g-e1', 'grammar', 'relatives', L('Il pleut, … on reste à la maison.', 'Trời mưa, … chúng ta ở nhà.'), ['dont', 'donc', 'que'], 1, L('A consequence: donc, the arrow.', 'Một hệ quả: donc, mũi tên.')),
        mcq('w33d02-g-e2', 'grammar', 'relatives', L('Voilà l’exercice … j’avais besoin.', 'Đây là bài tập … tôi đã cần.'), ['donc', 'que', 'dont'], 2, L('avoir besoin de → dont, the key.', 'avoir besoin de → dont, chìa khóa.')),
        text('w33d02-g-e3', 'grammar', 'relatives', L('Complete with dont or donc: Je pense, ___ je suis.', 'Hoàn thành với dont hoặc donc: Je pense, ___ je suis.'), ['donc'], L('Descartes’s famous arrow: therefore.', 'Mũi tên nổi tiếng của Descartes: vì vậy.'), { frame: 'Je pense, ___ je suis.' }),
        mcq('w33d02-g-e4', 'grammar', 'relatives', L('C’est un son … je me souviens très bien.', 'Đó là một âm thanh … tôi nhớ rất rõ.'), ['dont', 'donc', 'où'], 0, L('se souvenir de → dont.', 'se souvenir de → dont.')),
      ],
    },
    {
      id: 'w33d02-listen', type: 'listening', skill: 'listening', minutes: { 45: 15, 60: 20 }, outcomes: ['o-hear-dont'],
      title: L('Listening: the Tuesday revision table', 'Nghe: bàn ôn tập ngày thứ ba'),
      steps: [
        mcq('w33d02-l-a1', 'listening', 'relatives', L('Listen. Key or arrow?', 'Nghe. Chìa khóa hay mũi tên?'), ['dont — the key', 'donc — the arrow'], 0, L('[dɔ̃], no [k]: dont.', '[dɔ̃], không có [k]: dont.'), { audio: 'Voilà la leçon dont je parlais hier.', optionsVi: ['dont — chìa khóa', 'donc — mũi tên'] }),
        mcq('w33d02-l-a2', 'listening', 'relatives', L('Listen. Key or arrow?', 'Nghe. Chìa khóa hay mũi tên?'), ['dont — the key', 'donc — the arrow'], 1, L('[dɔ̃k], with the [k]: donc.', '[dɔ̃k], có âm [k]: donc.'), { audio: 'L’examen arrive, donc nous révisons tous les soirs.', optionsVi: ['dont — chìa khóa', 'donc — mũi tên'] }),
        mcq('w33d02-l-a3', 'listening', 'relatives', L('Listen. Which relative do you hear?', 'Nghe. Bạn nghe thấy đại từ quan hệ nào?'), ['qui', 'que', 'dont'], 2, L('la matière dont tu parles.', 'la matière dont tu parles.'), { audio: 'C’est la matière dont tu parles tout le temps !' }),
        { id: 'w33d02-l-d1', kind: 'dialogue', heading: L('La table du mardi soir', 'Chiếc bàn tối thứ ba'), context: L('Tuesday 8 June, at Karim’s café. The evenings stay for revision — eight days before the written exam, the group drills grammar cards, and Karim invents a game.', 'Thứ ba, ngày 8 tháng sáu, ở quán của Karim. Các buổi tối vẫn dành cho ôn tập — tám ngày trước bài thi viết, cả nhóm luyện thẻ ngữ pháp, và Karim bày ra một trò chơi.'), lines: [
          { sp: 'Karim', fr: 'Mesdames et messieurs, le grand jeu du soir : dont ou donc ! Moi d’abord : le café est la chose DONT je parle le mieux. Vous entendez un [k] à la fin ? Non ? Alors c’est la clé !', en: 'Ladies and gentlemen, tonight’s big game: dont or donc! Me first: coffee is the thing I talk about best. Do you hear a [k] at the end? No? Then it’s the key!', vi: 'Thưa quý vị, trò chơi lớn của buổi tối: dont hay donc! Tôi trước: cà phê là thứ mà tôi nói về nó giỏi nhất. Các bạn có nghe thấy âm [k] ở cuối không? Không à? Vậy thì đó là chiếc chìa khóa!' },
          { sp: 'Linh', fr: 'Facile ! À moi : je révise tous les soirs, donc je connais mes seize fiches. Avec le [k] — la flèche !', en: 'Easy! My turn: I revise every evening, so I know my sixteen cards. With the [k] — the arrow!', vi: 'Dễ mà! Đến lượt em: em ôn mỗi tối, vì vậy em thuộc mười sáu tấm thẻ. Có âm [k] — mũi tên!' },
          { sp: 'Mei', fr: 'Attendez, j’en ai une belle : le 21 juin est la soirée dont on parle déjà partout. Dont-on — vous entendez le petit t qui se réveille ?', en: 'Wait, I have a nice one: 21 June is the evening everyone is already talking about. Dont-on — do you hear the little t waking up?', vi: 'Khoan đã, em có một câu hay: ngày 21 tháng sáu là buổi tối mà người ta đã nhắc đến khắp nơi. Dont-on — các bạn có nghe chữ t nhỏ thức dậy không?' },
          { sp: 'Yuki', fr: 'Moi, j’ai une question. « L’oral, c’est l’exercice dont j’ai peur. » C’est correct ?', en: 'Me, I have a question. “The oral is the exercise I am afraid of.” Is that correct?', vi: 'Còn em, em có một câu hỏi. « L’oral, c’est l’exercice dont j’ai peur. » Đúng không ạ?' },
          { sp: 'Mei', fr: 'Oui, Yuki. Mais répète après moi : c’est aussi l’exercice dont tu es capable !', en: 'Yes, Yuki. But repeat after me: it is also the exercise you are capable of!', vi: 'Đúng, Yuki. Nhưng nhắc lại theo chị: đó cũng là bài tập mà em đủ sức làm!' },
          { sp: 'Minh', fr: 'Et la phrase du champion : nous avons bien travaillé, donc ce soir, le dernier exercice est… une glace ?', en: 'And the champion’s sentence: we have worked well, so tonight, the last exercise is… an ice cream?', vi: 'Và câu của nhà vô địch: chúng ta đã học chăm, vì vậy tối nay, bài tập cuối cùng là… một cây kem?' },
          { sp: 'Karim', fr: 'Non, Minh — la glace, c’est le 16 juin, après l’écrit. C’est le contrat dont tout le monde se souvient ! Ce soir : un thé, et au lit avant minuit.', en: 'No, Minh — the ice cream is on 16 June, after the written exam. That’s the deal everyone remembers! Tonight: a tea, and in bed before midnight.', vi: 'Không, Minh — kem là ngày 16 tháng sáu, sau bài thi viết. Đó là giao kèo mà ai cũng nhớ! Tối nay: một tách trà, và lên giường trước nửa đêm.' }],
          glossary: [['capable (de)', L('capable (of)', 'có khả năng, đủ sức')], ['le contrat', L('the contract, the deal', 'hợp đồng, giao kèo')], ['la flèche', L('the arrow', 'mũi tên')]] },
        mcq('w33d02-l-q1', 'listening', 'relatives', L('Karim’s game trains the ear to hear…', 'Trò chơi của Karim luyện tai nghe…'), ['dont vs donc', 'qui vs que', 'le vs la'], 0, L('dont ou donc — the key or the arrow.', 'dont hay donc — chìa khóa hay mũi tên.'), { optionsVi: ['dont và donc', 'qui và que', 'le và la'] }),
        mcq('w33d02-l-q2', 'listening', 'relatives', L('Mei’s sentence shows that before a vowel, dont…', 'Câu của Mei cho thấy trước nguyên âm, dont…'), ['wakes up its t: dont-on', 'loses its n', 'becomes donc'], 0, L('dont on parle [dɔ̃.tɔ̃] — the liaison t.', 'dont on parle [dɔ̃.tɔ̃] — âm t nối.'), { optionsVi: ['đánh thức chữ t: dont-on', 'mất âm n', 'biến thành donc'] }),
        mcq('w33d02-l-q3', 'listening', 'exams', L('What is the exercise Yuki is afraid of?', 'Bài tập mà Yuki sợ là gì?'), ['The written exam', 'The oral', 'The ice cream'], 1, L('l’oral, c’est l’exercice dont j’ai peur.', 'l’oral, c’est l’exercice dont j’ai peur.'), { optionsVi: ['Bài thi viết', 'Bài thi nói', 'Cây kem'] }),
        mcq('w33d02-l-q4', 'listening', 'exams', L('When is the promised ice cream?', 'Cây kem đã hứa là khi nào?'), ['Tonight', 'On 21 June', 'On 16 June, after the written exam'], 2, L('la glace, c’est le 16 juin, après l’écrit — the week-29 pact.', 'kem là ngày 16 tháng sáu, sau bài thi viết — giao kèo tuần 29.'), { optionsVi: ['Tối nay', 'Ngày 21 tháng sáu', 'Ngày 16 tháng sáu, sau bài thi viết'] }),
        dictation('w33d02-l-dict1', 'Le 21 juin est la soirée dont on parle déjà partout.', L('Mei’s liaison sentence — listen for dont-on.', 'Câu nối âm của Mei — hãy nghe dont-on.'), ['Le vingt et un juin est la soirée dont on parle déjà partout.', 'Le vingt-et-un juin est la soirée dont on parle déjà partout.']),
      ],
    },
    {
      id: 'w33d02-pron', type: 'pronunciation', skill: 'pronunciation', minutes: { 45: 7, 60: 9 }, outcomes: ['o-dont-liaison'],
      title: L('Pronunciation: the sleeping t', 'Phát âm: chữ t đang ngủ'),
      steps: [
        info('w33d02-p-i1', L('Three steps for your mouth', 'Ba bước cho khẩu hình'), [
          { t: 'p', text: L('Say aloud, three times each: 1. dont [dɔ̃] / donc [dɔ̃k] — feel the [k] appear. 2. le livre dont je parle — no liaison before a consonant. 3. la soirée dont on parle [dɔ̃.tɔ̃] · l’ami dont il parle [dɔ̃.til] — the t wakes up before a vowel.', 'Đọc to, mỗi câu ba lần: 1. dont [dɔ̃] / donc [dɔ̃k] — cảm nhận âm [k] xuất hiện. 2. le livre dont je parle — không nối âm trước phụ âm. 3. la soirée dont on parle [dɔ̃.tɔ̃] · l’ami dont il parle [dɔ̃.til] — chữ t thức dậy trước nguyên âm.') },
        ]),
        mcq('w33d02-p-e1', 'pronunciation', 'relatives', L('Listen. Do you hear a liaison t?', 'Nghe. Bạn có nghe thấy âm t nối không?'), ['Yes — dont-il', 'No — dont je'], 0, L('dont il rêve [dɔ̃.til].', 'dont il rêve [dɔ̃.til].'), { audio: 'Voilà le restaurant dont il rêve depuis avril.', optionsVi: ['Có — dont-il', 'Không — dont je'] }),
        mcq('w33d02-p-e2', 'pronunciation', 'relatives', L('Listen. Key [dɔ̃] or arrow [dɔ̃k]?', 'Nghe. Chìa khóa [dɔ̃] hay mũi tên [dɔ̃k]?'), ['dont', 'donc'], 1, L('[dɔ̃k]: donc, the arrow.', '[dɔ̃k]: donc, mũi tên.'), { audio: 'Nous avons bien révisé, donc nous sommes prêts.' }),
        dictation('w33d02-p-dict1', 'C’est l’exercice dont on a besoin avant l’oral.', L('Listen for dont-on [dɔ̃.tɔ̃].', 'Hãy nghe dont-on [dɔ̃.tɔ̃].')),
      ],
    },
    {
      id: 'w33d02-produce', type: 'production', skill: 'speaking', minutes: { 45: 5, 60: 7 }, outcomes: ['o-hear-dont'],
      title: L('Speaking: your revision evening', 'Nói: buổi tối ôn tập của bạn'),
      steps: [
        { id: 'w33d02-s1', kind: 'speak', skill: 'speaking',
          prompt: L('Describe your revision evening aloud: one sentence with dont (the thing you talk about or need) and one with donc (a consequence).', 'Nói về buổi tối ôn tập của bạn: một câu với dont (điều bạn nói đến hoặc cần) và một câu với donc (một hệ quả).'),
          question: 'Comment révises-tu le soir, en ce moment ?', reference: 'Le soir, je relis la fiche dont j’ai besoin pour l’écrit — une fiche par soir. Après, je répète les phrases à voix haute, donc ma prononciation fait des progrès. Et à minuit, au lit : c’est la règle dont tout le monde parle au café !' },
      ],
    },
    {
      id: 'w33d02-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 5, 60: 7 }, outcomes: ['o-hear-dont'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        mcq('w33d02-c1', 'grammar', 'relatives', L('J’ai sommeil, … je vais dormir.', 'Tôi buồn ngủ, … tôi đi ngủ đây.'), ['dont', 'donc', 'que'], 1, L('A consequence → donc.', 'Một hệ quả → donc.')),
        mcq('w33d02-c2', 'grammar', 'relatives', L('La chose … j’ai le plus besoin, c’est le sommeil !', 'Thứ mà tôi cần nhất là giấc ngủ!'), ['que', 'où', 'dont'], 2, L('avoir besoin de → dont.', 'avoir besoin de → dont.')),
        mcq('w33d02-c3', 'grammar', 'exams', L('Review from week 30: Mme Dubois nous demande … nous dormons assez.', 'Ôn tuần 30: Mme Dubois nous demande … nous dormons assez.'), ['que', 'de', 'si'], 2, L('A yes/no question reported → demander si.', 'Câu hỏi có/không được thuật lại → demander si.')),
      ],
    },
  ],
};

day.provenance.created = '2026-12-01';

day.provenance.created = '2026-12-01';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-12-01', by: 'Claude (AI acting as French teacher) + automated QA', notes: "Canon guard: Omar-style flattery almost made Karim the café’s owner and an invented coffee-contest fact — both rewritten (he is a waiter, week 1); the liaison comparison to petit ami (boyfriend connotation, untaught) dropped; l’examen approche (untaught verb) → arrive; sommeil added as a seventh word after it kept arriving on its own; dont/donc table tails cleaned; answers rebalanced from 56%. The dont-on liaison and the donc [k] rule stated honestly (almost always)." };

require('./_culture')(day);
module.exports = day;
