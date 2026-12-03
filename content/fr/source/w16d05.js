// Week 16 · Day 5 — Speaking: telling an anecdote and reacting to one. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-deviner', fr: 'deviner', pos: 'verb', ipa: 'də.vi.ne', en: 'to guess', vi: 'đoán',
    ex: { fr: 'Devine quoi ! J’ai retrouvé mes clés !', en: 'Guess what! I found my keys!', vi: 'Đoán xem! Tớ tìm lại được chìa khóa rồi!' }, note: L('Devine quoi ! opens an anecdote between friends.', 'Devine quoi ! mở đầu một câu chuyện giữa bạn bè.') },
  { id: 'v-quelquun', fr: 'quelqu’un', pos: 'pronoun', ipa: 'kɛl.kœ̃', en: 'someone, somebody', vi: 'ai đó, một người nào đó',
    ex: { fr: 'Quelqu’un a laissé un sac dans le bus.', en: 'Someone left a bag on the bus.', vi: 'Ai đó để quên một chiếc túi trên xe buýt.' }, note: L('The pair of quelque chose (week 10): someone / something.', 'Cặp với quelque chose (tuần 10): ai đó / cái gì đó.') },
  { id: 'v-incroyable', fr: 'incroyable', pos: 'adjective', ipa: 'ɛ̃.kʁwa.jabl', en: 'incredible, unbelievable', vi: 'khó tin, không thể tin được',
    ex: { fr: 'Incroyable ! Raconte !', en: 'Incredible! Tell me!', vi: 'Không thể tin được! Kể đi!' }, note: null },
  { id: 'v-bref', fr: 'bref', pos: 'adverb', ipa: 'bʁɛf', en: 'in short, anyway', vi: 'tóm lại, nói chung',
    ex: { fr: 'Bref, une soirée inoubliable !', en: 'In short, an unforgettable evening!', vi: 'Tóm lại, một buổi tối không thể quên!' }, note: L('Closes an anecdote: bref, …', 'Khép lại câu chuyện: bref, …') },
  { id: 'v-blague', fr: 'blague', pos: 'noun', gender: 'f', article: 'la', plural: 'blagues', ipa: 'blag', en: 'joke', vi: 'chuyện đùa, trò đùa',
    ex: { fr: 'C’est une blague ? — Non, c’est vrai !', en: 'Is that a joke? — No, it’s true!', vi: 'Đùa đấy à? — Không, thật mà!' }, note: null },
  { id: 'v-cestpasvrai', fr: 'C’est pas vrai !', pos: 'expression', ipa: 'sɛ pa vʁɛ', en: 'No way! You’re kidding!', vi: 'Không thể nào! Thật á?',
    ex: { fr: 'Il a oublié son propre anniversaire ? C’est pas vrai !', en: 'He forgot his own birthday? No way!', vi: 'Anh ấy quên cả sinh nhật của chính mình? Không thể nào!' }, note: L('Spoken French often drops ne (week 7). In writing: Ce n’est pas vrai.', 'Tiếng Pháp nói thường bỏ ne (tuần 7). Khi viết: Ce n’est pas vrai.') },
  { id: 'v-sestpasse', fr: 'Qu’est-ce qui s’est passé ?', pos: 'expression', ipa: 'kɛs.ki sɛ pa.se', en: 'What happened?', vi: 'Đã xảy ra chuyện gì?',
    ex: { fr: 'Tu es tout rouge ! Qu’est-ce qui s’est passé ?', en: 'You’re bright red! What happened?', vi: 'Mặt cậu đỏ bừng kìa! Đã xảy ra chuyện gì thế?' }, note: L('Learn it as a chunk for now — the grammar behind s’est comes next week.', 'Hãy học thuộc cả cụm — ngữ pháp của s’est sẽ học vào tuần sau.') },
  { id: 'v-etalors', fr: 'Et alors ?', pos: 'expression', ipa: 'e a.lɔʁ', en: 'And then? So what happened?', vi: 'Rồi sao nữa?',
    ex: { fr: 'Le client est revenu. — Et alors ? — Il a laissé un bon pourboire !', en: 'The customer came back. — And then? — He left a good tip!', vi: 'Vị khách quay lại. — Rồi sao nữa? — Anh ấy để lại tiền boa hậu hĩnh!' }, note: L('Keeps the story going. You heard it at the café (day 2).', 'Giúp câu chuyện tiếp tục. Bạn đã nghe nó ở quán cà phê (ngày 2).') },
];

const day = {
  ...meta(16, 5, 'a2', L('Guess what! Telling an anecdote', 'Đoán xem! Kể một giai thoại')),
  prerequisites: ['fr-a2-w16-d04'],
  outcomes: [
    { id: 'o-tell-anecdote', ...L('Tell a short anecdote aloud: scene, events, ending.', 'Kể một giai thoại ngắn thành tiếng: khung cảnh, sự việc, kết thúc.') },
    { id: 'o-react-anecdote', ...L('React and keep a story going: C’est pas vrai ! Et alors ? Qu’est-ce qui s’est passé ?', 'Phản ứng và giữ mạch câu chuyện: C’est pas vrai ! Et alors ? Qu’est-ce qui s’est passé ?') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w16d05-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 6, 60: 8 }, outcomes: ['o-react-anecdote'],
      title: L('New words: reacting to a story', 'Từ mới: phản ứng khi nghe chuyện'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w16d05-v-match', 'vocabulary', 'anecdotes', L('Match each expression with its meaning.', 'Nối mỗi cách nói với nghĩa của nó.'),
          [['deviner', L('to guess', 'đoán')], ['quelqu’un', L('someone', 'ai đó')], ['bref', L('in short', 'tóm lại')],
           ['la blague', L('the joke', 'chuyện đùa')], ['C’est pas vrai !', L('No way!', 'Không thể nào!')], ['Et alors ?', L('And then?', 'Rồi sao nữa?')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w16d05-v-e1', 'vocabulary', 'anecdotes', L('quelqu’un ou quelque chose ? « J’ai entendu … dans l’escalier : c’était le voisin. »', 'quelqu’un hay quelque chose? « J’ai entendu … dans l’escalier : c’était le voisin. »'), ['quelque chose', 'quelqu’un'], 1, L('A person: quelqu’un.', 'Một người: quelqu’un.')),
      ],
    },
    {
      id: 'w16d05-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 9, 60: 12 }, outcomes: ['o-react-anecdote'],
      title: L('Grammar: keeping the story alive', 'Ngữ pháp: giữ cho câu chuyện sống động'),
      grammarTopic: { id: 'g-anecdote-reactions', level: 'a2', title: L('Opening, reacting to and closing an anecdote', 'Mở đầu, phản ứng và khép lại một giai thoại') },
      steps: [
        info('w16d05-g-i1', L('The listener works too', 'Người nghe cũng phải làm việc'), [
          { t: 'p', text: L('A French anecdote is a dialogue: the listener reacts, asks and relaunches. Opening: Devine quoi ! (informal). Reactions: Ah bon ? (week 13) · Vraiment ? · C’est pas vrai ! · Incroyable ! · Quelle histoire ! Relaunching: Et alors ? · Et après ? · Qu’est-ce qui s’est passé ? Closing: Bref… · Heureusement… / Malheureusement…', 'Một giai thoại kiểu Pháp là một cuộc đối thoại: người nghe phản ứng, hỏi và tiếp lời. Mở đầu: Devine quoi ! (thân mật). Phản ứng: Ah bon ? (tuần 13) · Vraiment ? · C’est pas vrai ! · Incroyable ! · Quelle histoire ! Tiếp lời: Et alors ? · Et après ? · Qu’est-ce qui s’est passé ? Khép lại: Bref… · Heureusement… / Malheureusement…') },
          { t: 'tip', text: L('Mind the register: Devine quoi ! and C’est pas vrai ! are for friends (tu). With your teacher or at work, prefer Vraiment ? and Qu’est-ce qui s’est passé ?', 'Chú ý sắc thái: Devine quoi ! và C’est pas vrai ! dùng với bạn bè (tu). Với giáo viên hoặc ở chỗ làm, nên dùng Vraiment ? và Qu’est-ce qui s’est passé ?') },
          { t: 'examples', rows: [
            ['— Devine quoi ! J’ai vu quelqu’un de célèbre ! — C’est pas vrai ! Qui ?', L('— Guess what! I saw someone famous! — No way! Who?', '— Đoán xem! Tớ nhìn thấy một người nổi tiếng! — Không thể nào! Ai thế?')],
            ['— Le chien est descendu du métro. — Et alors ? — Une dame est arrivée !', L('— The dog got off the metro. — And then? — A lady arrived!', '— Con chó xuống tàu điện ngầm. — Rồi sao nữa? — Một người phụ nữ đến!')]] },
        ]),
        mcq('w16d05-g-e1', 'grammar', 'anecdotes', L('Your friend says: « J’ai retrouvé mon portefeuille ! » You are surprised and happy:', 'Bạn của bạn nói: « J’ai retrouvé mon portefeuille ! » Bạn ngạc nhiên và mừng:'), ['C’est pas vrai ! Super !', 'Malheureusement…', 'Bref.'], 0, L('A happy surprise: C’est pas vrai ! Super !', 'Bất ngờ vui: C’est pas vrai ! Super !')),
        mcq('w16d05-g-e2', 'grammar', 'anecdotes', L('The story stops. You want to hear more:', 'Câu chuyện dừng lại. Bạn muốn nghe tiếp:'), ['Bref !', 'Et alors ?', 'Bonne nuit !'], 1, L('Et alors ? relaunches the story.', 'Et alors ? giúp câu chuyện tiếp tục.')),
        mcq('w16d05-g-e3', 'grammar', 'anecdotes', L('To your teacher, after « J’ai eu un petit problème hier »:', 'Với giáo viên, sau câu « J’ai eu un petit problème hier »:'), ['Devine quoi ?', 'C’est pas vrai !', 'Qu’est-ce qui s’est passé ?'], 2, L('Neutral register with a teacher: Qu’est-ce qui s’est passé ?', 'Sắc thái trung tính với giáo viên: Qu’est-ce qui s’est passé ?')),
        mcq('w16d05-g-e4', 'grammar', 'anecdotes', L('To close your anecdote:', 'Để khép lại giai thoại của bạn:'), ['Devine quoi !', 'Et après ?', 'Bref, une journée inoubliable !'], 2, L('bref + a short conclusion.', 'bref + một câu kết ngắn.')),
        order('w16d05-g-e5', 'grammar', 'anecdotes', L('Put the words in order: “What happened?”', 'Sắp xếp các từ: “Đã xảy ra chuyện gì?”'),
          ['Qu’est-ce', 'qui', 's’est', 'passé', '?'], L('Qu’est-ce qui s’est passé ? — learn it as one block.', 'Qu’est-ce qui s’est passé ? — học thuộc cả cụm.'), ['passé', 'Qu’est-ce', 's’est', '?', 'qui']),
      ],
    },
    {
      id: 'w16d05-pron', type: 'pronunciation', skill: 'pronunciation', minutes: { 45: 9, 60: 12 }, outcomes: ['o-tell-anecdote'],
      title: L('Pronunciation: tout à coup, tout de suite', 'Phát âm: tout à coup, tout de suite'),
      steps: [
        info('w16d05-p-i1', L('Little words, said as one', 'Những từ nhỏ, đọc liền thành một'), [
          { t: 'p', text: L('tout à coup is said with a liaison: [tu.ta.ku], like one word. tout de suite loses the e of de, and the d then sounds like [t]: [tut.sɥit] — two syllables. quelqu’un ends in the nasal [œ̃] of un.', 'tout à coup đọc nối âm: [tu.ta.ku], như một từ. tout de suite mất âm e của de, và d khi đó đọc thành [t]: [tut.sɥit] — hai âm tiết. quelqu’un kết thúc bằng âm mũi [œ̃] của un.') },
          { t: 'tip', text: L('Say the story skeleton aloud, fast: Tout à coup… tout de suite… quelqu’un a crié ! The rhythm carries the anecdote.', 'Hãy đọc to, nhanh bộ khung câu chuyện: Tout à coup… tout de suite… quelqu’un a crié ! Nhịp điệu dẫn dắt giai thoại.') },
        ]),
        mcq('w16d05-p-e1', 'pronunciation', 'anecdotes', L('Listen. Which do you hear?', 'Nghe. Bạn nghe thấy cụm nào?'), ['tout à coup', 'tout de suite'], 1, L('[tut.sɥit]: the [ɥi] of suite.', '[tut.sɥit]: âm [ɥi] của suite.'), { audio: 'Il est arrivé tout de suite.' }),
        mcq('w16d05-p-e2', 'pronunciation', 'anecdotes', L('Listen. Which do you hear?', 'Nghe. Bạn nghe thấy cụm nào?'), ['tout à coup', 'tout de suite'], 0, L('[tu.ta.ku]: the liaison t + a.', '[tu.ta.ku]: nối âm t + a.'), { audio: 'Tout à coup, quelqu’un a crié.' }),
        mcq('w16d05-p-e3', 'pronunciation', 'liaison', L('How many syllables in « tout à coup » ?', '« tout à coup » có mấy âm tiết?'), ['two', 'three', 'four'], 1, L('[tu] [ta] [ku]: three, thanks to the liaison.', '[tu] [ta] [ku]: ba, nhờ nối âm.'), { optionsVi: ['hai', 'ba', 'bốn'] }),
        dictation('w16d05-p-dict1', 'Tout à coup, quelqu’un a ouvert la porte.', L('tout à coup: three words. quelqu’un has an apostrophe.', 'tout à coup: ba từ. quelqu’un có dấu lược.')),
      ],
    },
    {
      id: 'w16d05-speak', type: 'speaking', skill: 'speaking', minutes: { 45: 14, 60: 18 }, outcomes: ['o-tell-anecdote', 'o-react-anecdote'],
      title: L('Speaking: your turn to tell', 'Nói: đến lượt bạn kể'),
      steps: [
        { id: 'w16d05-s-model', kind: 'dialogue', heading: L('Hugo’s evening at the cinema', 'Buổi tối của Hugo ở rạp phim'), context: L('Saturday. Hugo tells Léa about his evening shift at the cinema.', 'Thứ bảy. Hugo kể cho Léa nghe về ca tối của anh ấy ở rạp phim.'), lines: [
          { sp: 'Hugo', fr: 'Devine quoi ! Hier soir, au cinéma, quelqu’un de célèbre est venu !', en: 'Guess what! Last night someone famous came to the cinema!', vi: 'Đoán xem! Tối qua, có một người nổi tiếng đến rạp phim!' },
          { sp: 'Léa', fr: 'C’est pas vrai ! Qui ?', en: 'No way! Who?', vi: 'Không thể nào! Ai thế?' },
          { sp: 'Hugo', fr: 'L’acteur du film de la salle 2 ! Il faisait la queue comme tout le monde.', en: 'The actor from the film in screen 2! He was queueing like everyone else.', vi: 'Diễn viên của bộ phim ở phòng chiếu số 2! Anh ấy xếp hàng như mọi người.' },
          { sp: 'Léa', fr: 'Et alors ? Qu’est-ce qui s’est passé ?', en: 'And then? What happened?', vi: 'Rồi sao nữa? Đã xảy ra chuyện gì?' },
          { sp: 'Hugo', fr: 'Il a acheté un billet pour son film ! Moi, je voulais parler, mais j’étais trop surpris. À la fin, il a dit : « Bonne soirée ! »', en: 'He bought a ticket for his own film! I wanted to say something, but I was too surprised. At the end he said: “Have a good evening!”', vi: 'Anh ấy mua một vé xem chính bộ phim của mình! Tớ muốn nói gì đó, nhưng ngạc nhiên quá. Cuối cùng anh ấy nói: « Chúc buổi tối vui vẻ! »' },
          { sp: 'Léa', fr: 'Incroyable ! Tu as de la chance !', en: 'Incredible! You’re so lucky!', vi: 'Không thể tin được! Cậu may thật đấy!' },
          { sp: 'Hugo', fr: 'Bref, une soirée inoubliable !', en: 'In short, an unforgettable evening!', vi: 'Tóm lại, một buổi tối không thể quên!' }],
          glossary: [['célèbre', L('famous (week 13)', 'nổi tiếng (tuần 13)')], ['faire la queue', L('to queue, to stand in line', 'xếp hàng')], ['trop', L('too (much)', 'quá')]] },
        mcq('w16d05-s-q1', 'listening', 'anecdotes', L('Which line is the scene (background) of Hugo’s story?', 'Câu nào là khung cảnh (bối cảnh) trong chuyện của Hugo?'), ['Il a acheté un billet.', 'Il faisait la queue comme tout le monde.', 'Il a dit : « Bonne soirée ! »'], 1, L('faisait: what was going on when Hugo saw him.', 'faisait: việc đang diễn ra khi Hugo nhìn thấy anh ấy.')),
        { id: 'w16d05-s1', kind: 'speak', skill: 'speaking',
          prompt: L('Tell the crêpe-evening story (day 2) to a friend: the scene, Sofia’s two tries, the ending. Open with Devine quoi ! and close with Bref…', 'Kể chuyện buổi tối bánh crêpe (ngày 2) cho một người bạn: khung cảnh, hai lần thử của Sofia, kết thúc. Mở đầu bằng Devine quoi ! và khép lại bằng Bref…'),
          question: 'Alors, cette soirée crêpes, c’était comment ?', reference: 'Devine quoi ! Mardi, on a fait des crêpes à l’école. Sofia a fait sauter une crêpe avec une pièce dans la main — la crêpe est tombée à côté de la poêle ! Tout le monde a ri. La deuxième était très bonne. Bref, une super soirée !' },
        { id: 'w16d05-s2', kind: 'speak', skill: 'speaking',
          prompt: L('Your friend says: « Devine quoi ! J’ai retrouvé mon chat dans le placard ! » React, ask what happened, then close the chat.', 'Bạn của bạn nói: « Devine quoi ! J’ai retrouvé mon chat dans le placard ! » Hãy phản ứng, hỏi chuyện gì đã xảy ra, rồi kết thúc.'),
          question: 'Devine quoi ! J’ai retrouvé mon chat dans le placard !', reference: 'C’est pas vrai ! Qu’est-ce qui s’est passé ? … Incroyable ! Heureusement, il va bien. Bref, quelle histoire !' },
        { id: 'w16d05-s3', kind: 'speak', skill: 'speaking', optional45: true,
          prompt: L('Tell a small true anecdote of your own (the bus, the kitchen, your phone): scene, event, reaction.', 'Kể một giai thoại nhỏ có thật của bạn (xe buýt, nhà bếp, điện thoại): khung cảnh, sự việc, phản ứng.'),
          question: 'Et toi, raconte une petite histoire !', reference: 'La semaine dernière, j’attendais le bus et il pleuvait. Tout à coup, j’ai entendu mon nom : c’était un ami d’école ! Nous avons parlé pendant vingt minutes. Bref, j’ai oublié la pluie !' },
      ],
    },
    {
      id: 'w16d05-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 7, 60: 10 }, outcomes: ['o-react-anecdote'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        mcq('w16d05-c1', 'grammar', 'pc-imparfait', L('Review from week 15: Enfant, elle … devenir médecin.', 'Ôn tuần 15: Enfant, elle … devenir médecin.'), ['voulait', 'a voulu', 'veut'], 0, L('A childhood wish is a state: elle voulait devenir…', 'Ước mơ thuở nhỏ là một trạng thái: elle voulait devenir…')),
        text('w16d05-c2', 'vocabulary', 'anecdotes', L('Complete: « … quoi ! J’ai vu Mme Dubois au marché ! »', 'Hoàn thành: « … quoi ! J’ai vu Mme Dubois au marché ! »'), ['Devine'], L('Devine quoi ! opens an anecdote.', 'Devine quoi ! mở đầu một giai thoại.'), { frame: '___ quoi ! J’ai vu Mme Dubois au marché !' }),
        mcq('w16d05-c3', 'grammar', 'experiences', L('Review from week 13: Tu as … mangé des crêpes ? — Oui, une fois !', 'Ôn tuần 13: Tu as … mangé des crêpes ? — Oui, une fois !'), ['déjà', 'jamais', 'encore'], 0, L('déjà = ever / already.', 'déjà = đã từng.')),
      ],
    },
  ],
};

day.provenance.created = '2026-11-30';

day.provenance.created = '2026-11-30';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-11-30', by: 'Claude (AI acting as French teacher) + automated QA', notes: "Checked register notes (Devine quoi ! and C'est pas vrai ! marked tu-only), the chunk treatment of Qu'est-ce qui s'est passé ? before reflexives are taught, and Hugo's cinema job continuity (week 13). An ambiguous vouloir item (j'ai voulu parler is also correct) replaced with a week-15 childhood-wish review. A confusing dictation note rewritten." };

require('./_culture')(day);
module.exports = day;
