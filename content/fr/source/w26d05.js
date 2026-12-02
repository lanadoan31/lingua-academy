// Week 26 · Day 5 — Speaking: telling your story aloud; pauses, breath and stage fright. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-pause', fr: 'pause', pos: 'noun', gender: 'f', article: 'la', plural: 'pauses', ipa: 'poz', en: 'pause, break', vi: 'khoảng ngừng, giờ nghỉ',
    ex: { fr: 'Avant le mot important : une petite pause.', en: 'Before the important word: a little pause.', vi: 'Trước từ quan trọng: một khoảng ngừng nhỏ.' }, note: L('faire une pause = to take a break.', 'faire une pause = nghỉ một chút.') },
  { id: 'v-respirer', fr: 'respirer', pos: 'verb', ipa: 'ʁɛs.pi.ʁe', en: 'to breathe', vi: 'hít thở',
    ex: { fr: 'Respire, souris, commence.', en: 'Breathe, smile, begin.', vi: 'Hít thở, mỉm cười, bắt đầu.' }, note: L('You met it in Hugo’s radio call (week 25).', 'Bạn đã gặp từ này trong cuộc gọi của Hugo (tuần 25).') },
  { id: 'v-baisser', fr: 'baisser', pos: 'verb', ipa: 'be.se', en: 'to lower', vi: 'hạ xuống, hạ thấp',
    ex: { fr: 'Baisse la voix pour le moment mystérieux…', en: 'Lower your voice for the mysterious moment…', vi: 'Hạ giọng ở khoảnh khắc bí ẩn…' }, note: L('baisser ↔ lever (week 21: lever son verre).', 'baisser ↔ lever (tuần 21: lever son verre).') },
  { id: 'v-geste', fr: 'geste', pos: 'noun', gender: 'm', article: 'le', plural: 'gestes', ipa: 'ʒɛst', en: 'gesture', vi: 'cử chỉ',
    ex: { fr: 'Un geste des mains, et le public voit la scène.', en: 'A hand gesture, and the audience sees the scene.', vi: 'Một cử chỉ tay, và khán giả thấy được khung cảnh.' }, note: null },
  { id: 'v-trou', fr: 'trou', pos: 'noun', gender: 'm', article: 'le', plural: 'trous', ipa: 'tʁu', en: 'hole; blank', vi: 'cái lỗ; khoảng trống',
    ex: { fr: 'Un trou de mémoire ? Respire et continue.', en: 'A memory blank? Breathe and carry on.', vi: 'Quên mất lời? Hít thở và nói tiếp.' }, note: L('un trou de mémoire = a memory blank — every speaker’s little monster.', 'un trou de mémoire = quên lời đột ngột — con quái vật nhỏ của mọi người nói.') },
  { id: 'v-par-coeur', fr: 'par cœur', pos: 'phrase', ipa: 'paʁ kœʁ', en: 'by heart', vi: 'thuộc lòng',
    ex: { fr: 'N’apprends pas ton histoire par cœur — raconte-la !', en: 'Don’t learn your story by heart — tell it!', vi: 'Đừng học thuộc lòng câu chuyện — hãy kể nó!' }, note: L('le cœur = the heart (you met it in Mei’s story).', 'le cœur = trái tim (bạn đã gặp trong truyện của Mei).') },
  { id: 'v-recommencer', fr: 'recommencer', pos: 'verb', ipa: 'ʁə.kɔ.mɑ̃.se', en: 'to start again', vi: 'bắt đầu lại',
    ex: { fr: 'Tu t’es trompé ? Recommence la phrase, c’est tout.', en: 'You slipped? Start the sentence again, that’s all.', vi: 'Bạn nói nhầm? Bắt đầu lại câu đó, thế thôi.' }, note: L('re- + commencer, like relire and refermer.', 're- + commencer, như relire và refermer.') },
  { id: 'v-trac', fr: 'trac', pos: 'noun', gender: 'm', article: 'le', plural: 'tracs', ipa: 'tʁak', en: 'stage fright', vi: 'nỗi hồi hộp trước đám đông',
    ex: { fr: 'Avoir le trac, c’est normal — même les acteurs l’ont.', en: 'Having stage fright is normal — even actors get it.', vi: 'Hồi hộp là bình thường — diễn viên cũng vậy.' }, note: L('avoir le trac = to have stage fright.', 'avoir le trac = bị hồi hộp trước đám đông.') },
];

const day = {
  ...meta(26, 5, 'b1', L('Tell it out loud: the story evening', 'Kể thành tiếng: buổi tối kể chuyện')),
  prerequisites: ['fr-b1-w26-d04'],
  outcomes: [
    { id: 'o-tell-aloud', ...L('Tell a two-minute story aloud with pauses, voice changes and gestures.', 'Kể một câu chuyện hai phút thành tiếng với khoảng ngừng, thay đổi giọng và cử chỉ.') },
    { id: 'o-handle-trac', ...L('Handle stage fright, slips and memory blanks: breathe, restart the sentence, carry on.', 'Xử lý hồi hộp, nói nhầm và quên lời: hít thở, nói lại câu, tiếp tục.') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w26d05-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 6, 60: 8 }, outcomes: ['o-tell-aloud'],
      title: L('New words: on stage', 'Từ mới: trên sân khấu'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w26d05-v-match', 'vocabulary', 'narration', L('Match each word with its meaning.', 'Nối mỗi từ với nghĩa của nó.'),
          [['la pause', L('the pause', 'khoảng ngừng')], ['respirer', L('to breathe', 'hít thở')], ['baisser', L('to lower', 'hạ xuống')],
           ['le geste', L('the gesture', 'cử chỉ')], ['par cœur', L('by heart', 'thuộc lòng')], ['le trac', L('stage fright', 'nỗi hồi hộp')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w26d05-v-e1', 'vocabulary', 'narration', L('Tu oublies la suite de ton histoire : c’est un…', 'Bạn quên mất đoạn tiếp theo của câu chuyện: đó là một…'), ['geste', 'trou de mémoire', 'trac'], 1, L('un trou de mémoire = a memory blank.', 'un trou de mémoire = quên lời đột ngột.')),
      ],
    },
    {
      id: 'w26d05-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 8, 60: 11 }, outcomes: ['o-handle-trac'],
      title: L('Grammar: first aid for speakers', 'Ngữ pháp: sơ cứu cho người nói'),
      grammarTopic: { id: 'g-speaking-repair', level: 'b1', title: L('Repairing your speech: restarts and fillers', 'Sửa chữa lời nói: nói lại và từ đệm') },
      steps: [
        info('w26d05-g-i1', L('Everyone slips — pros repair', 'Ai cũng vấp — người giỏi biết sửa'), [
          { t: 'table', head: [L('Problem', 'Vấn đề'), L('Repair kit', 'Bộ sửa chữa')], rows: [
            [L('a slip', 'nói nhầm'), 'Pardon — je recommence : …'],
            [L('a memory blank', 'quên lời'), 'Attendez… (on respire) … Voilà : …'],
            [L('a missing word', 'thiếu từ'), 'Comment dire… c’est une chose qui… (décris-la !)'],
            [L('too fast', 'nói quá nhanh'), L('a pause before the important word', 'một khoảng ngừng trước từ quan trọng')]] },
          { t: 'p', text: L('The week-23 relatives are your best friends when a word hides: c’est une chose qui coupe le papier (= des ciseaux). Describe, and the conversation never stops.', 'Đại từ quan hệ tuần 23 là bạn thân nhất khi một từ trốn mất: c’est une chose qui coupe le papier (= cái kéo). Miêu tả, và cuộc trò chuyện không bao giờ dừng.') },
          { t: 'tip', text: L('Don’t learn your story par cœur: keep the five steps in your head, and tell it a little differently each time — that is real speaking.', 'Đừng học thuộc lòng câu chuyện: giữ năm chặng trong đầu, và mỗi lần kể hơi khác một chút — đó mới là nói thật sự.') },
        ]),
        mcq('w26d05-g-e1', 'grammar', 'narration', L('Tu te trompes au milieu d’une phrase. Tu dis :', 'Bạn nói nhầm giữa câu. Bạn nói:'), ['Au revoir.', 'C’est fini.', 'Pardon — je recommence.'], 2, L('Restart calmly.', 'Bình tĩnh nói lại.')),
        mcq('w26d05-g-e2', 'grammar', 'narration', L('Le mot « ciseaux » a disparu de ta mémoire. Tu dis :', 'Từ « ciseaux » biến mất khỏi trí nhớ. Bạn nói:'), ['Je ne peux pas continuer.', 'C’est une chose qui coupe le papier…', 'Silence.'], 1, L('Describe with qui / que — week 23 to the rescue.', 'Miêu tả với qui / que — tuần 23 đến cứu.')),
        text('w26d05-g-e3', 'grammar', 'narration', L('Complete with respirer: Avant de commencer, ___ doucement.', 'Hoàn thành với respirer: Avant de commencer, ___ doucement.'), ['respire', 'respirez'], L('Breathe — the first repair tool.', 'Hít thở — công cụ sửa chữa đầu tiên.'), { frame: 'Avant de commencer, ___ doucement.' }),
        mcq('w26d05-g-e4', 'grammar', 'narration', L('Pour le moment mystérieux de ton histoire, tu…', 'Ở khoảnh khắc bí ẩn của câu chuyện, bạn…'), ['parles plus vite', 'ris très fort', 'baisses la voix et fais une pause'], 2, L('Lower voice + pause = suspense.', 'Hạ giọng + ngừng = hồi hộp.')),
      ],
    },
    {
      id: 'w26d05-pron', type: 'pronunciation', skill: 'pronunciation', minutes: { 45: 8, 60: 10 }, outcomes: ['o-tell-aloud'],
      title: L('Pronunciation: the music of suspense', 'Phát âm: giai điệu của sự hồi hộp'),
      steps: [
        info('w26d05-p-i1', L('Slow is strong', 'Chậm là mạnh'), [
          { t: 'p', text: L('Storytellers play with speed: fast for the events (puis… puis… puis…), slow and low for the mystery (la porte… était… ouverte). A pause right before the reveal makes the audience hold its breath.', 'Người kể chuyện chơi với tốc độ: nhanh cho các sự việc (puis… puis… puis…), chậm và trầm cho điều bí ẩn (la porte… était… ouverte). Một khoảng ngừng ngay trước khi hé lộ khiến khán giả nín thở.') },
          { t: 'tip', text: L('Say the ladder, slower each time: la porte était ouverte · la porte… était ouverte · la porte… était… ouverte.', 'Đọc chuỗi, mỗi lần chậm hơn: la porte était ouverte · la porte… était ouverte · la porte… était… ouverte.') },
        ]),
        mcq('w26d05-p-e1', 'pronunciation', 'narration', L('Listen. Fast or slow — and why?', 'Nghe. Nhanh hay chậm — và vì sao?'), ['Slow — the mysterious moment', 'Fast — the events'], 0, L('Low and slow: the suspense.', 'Trầm và chậm: sự hồi hộp.'), { audio: 'La porte… était… ouverte.', optionsVi: ['Chậm — khoảnh khắc bí ẩn', 'Nhanh — các sự việc'] }),
        mcq('w26d05-p-e2', 'pronunciation', 'narration', L('Listen. Where is the pause?', 'Nghe. Khoảng ngừng ở đâu?'), ['After « mon chat »', 'Before « mon chat »', 'No pause'], 1, L('The pause makes the reveal.', 'Khoảng ngừng tạo nên màn hé lộ.'), { audio: 'Au piano, il y avait… mon chat.', optionsVi: ['Sau « mon chat »', 'Trước « mon chat »', 'Không có khoảng ngừng'] }),
        mcq('w26d05-p-e3', 'pronunciation', 'narration', L('Listen. Is the speaker repairing a slip?', 'Nghe. Người nói có đang sửa một chỗ nhầm không?'), ['Yes — pardon, je recommence', 'No'], 0, L('A calm restart — perfectly natural.', 'Nói lại bình tĩnh — hoàn toàn tự nhiên.'), { audio: 'Le client avait payé… pardon, je recommence : le client avait bu son café, puis il avait payé.', optionsVi: ['Có — pardon, je recommence', 'Không'] }),
        dictation('w26d05-p-dict1', 'Respire, fais une pause, et continue ton histoire.', L('The speaker’s first-aid kit.', 'Bộ sơ cứu của người nói.')),
      ],
    },
    {
      id: 'w26d05-speak', type: 'speaking', skill: 'speaking', minutes: { 45: 16, 60: 21 }, outcomes: ['o-tell-aloud', 'o-handle-trac'],
      title: L('Speaking: the story evening', 'Nói: buổi tối kể chuyện'),
      steps: [
        { id: 'w26d05-s-model', kind: 'dialogue', heading: L('La soirée des histoires', 'Buổi tối kể chuyện'), context: L('Friday 23 April, at Karim’s café. Everyone rehearses their contest story aloud before the 15 May deadline. Yuki goes first — in French.', 'Thứ sáu, ngày 23 tháng tư, ở quán của Karim. Mọi người tập kể truyện dự thi thành tiếng trước hạn 15 tháng năm. Yuki kể đầu tiên — bằng tiếng Pháp.'), lines: [
          { sp: 'Léa', fr: 'Bienvenue à la soirée des histoires ! Une règle : on écoute, on ne corrige pas pendant l’histoire. Yuki, à toi !', en: 'Welcome to story evening! One rule: we listen, we don’t correct during the story. Yuki, your turn!', vi: 'Chào mừng đến buổi tối kể chuyện! Một luật: lắng nghe, không sửa lỗi trong lúc kể. Yuki, đến lượt cậu!' },
          { sp: 'Yuki', fr: 'J’ai le trac… Bon. Je respire. « C’était mon premier jour à Lyon. La veille, j’avais dit à ma mère : tout ira bien. Mais à l’aéroport… euh… comment dire… la machine qui garde les valises… »', en: 'I have stage fright… OK. Breathing. “It was my first day in Lyon. The day before, I had told my mother: everything will be fine. But at the airport… er… how to say… the machine that keeps the suitcases…”', vi: 'Tớ hồi hộp quá… Rồi. Hít thở. « Đó là ngày đầu tiên của tớ ở Lyon. Hôm trước, tớ đã nói với mẹ: mọi chuyện sẽ ổn. Nhưng ở sân bay… ơ… nói thế nào nhỉ… cái máy giữ va li… »' },
          { sp: 'Minh', fr: '(doucement) Continue — on comprend !', en: '(softly) Keep going — we understand!', vi: '(khe khẽ) Kể tiếp đi — bọn tớ hiểu mà!' },
          { sp: 'Yuki', fr: '« …cette machine avait mangé ma valise ! J’ai attendu, j’ai frappé sur la machine, j’ai parlé anglais, japonais, français… Finalement, un monsieur est venu : il avait la clé. Dans ma valise, tout était là — mais mon cœur, lui, était resté devant cette machine ! »', en: '“…that machine had eaten my suitcase! I waited, I banged on the machine, I spoke English, Japanese, French… Finally a man came: he had the key. In my suitcase everything was there — but my heart had stayed in front of that machine!”', vi: '« …cái máy đó đã nuốt va li của tớ! Tớ chờ, tớ đập vào máy, tớ nói tiếng Anh, tiếng Nhật, tiếng Pháp… Cuối cùng, một bác đến: bác ấy có chìa khóa. Trong va li, mọi thứ còn nguyên — nhưng trái tim tớ thì vẫn đứng lại trước cái máy ấy! »' },
          { sp: 'Léa', fr: 'Bravo ! Tu as eu un trou, tu as décrit la chose — et l’histoire a continué. C’est exactement ça !', en: 'Bravo! You had a blank, you described the thing — and the story went on. That is exactly it!', vi: 'Hoan hô! Cậu quên từ, cậu miêu tả đồ vật — và câu chuyện vẫn tiếp tục. Chính xác là như vậy!' },
          { sp: 'Karim', fr: 'Et la pause avant « mon cœur »… Le public était avec toi, Yuki. À qui le tour ?', en: 'And the pause before “my heart”… The audience was with you, Yuki. Whose turn next?', vi: 'Và khoảng ngừng trước « trái tim tớ »… Khán giả đã ở bên cậu, Yuki. Đến lượt ai nào?' }],
          glossary: [['Bravo !', L('Bravo! (week 21)', 'Hoan hô! (tuần 21)')], ['la consigne', L('(left-luggage) locker — the word Yuki was missing!', 'tủ giữ hành lý — từ mà Yuki quên!')]] },
        mcq('w26d05-s-q1', 'listening', 'narration', L('What is the rule of the story evening?', 'Luật của buổi tối kể chuyện là gì?'), ['Speak only French', 'Listen, don’t correct during the story', 'Two minutes maximum'], 1, L('on écoute, on ne corrige pas pendant l’histoire.', 'on écoute, on ne corrige pas pendant l’histoire.'), { optionsVi: ['Chỉ nói tiếng Pháp', 'Lắng nghe, không sửa lỗi trong lúc kể', 'Tối đa hai phút'] }),
        mcq('w26d05-s-q2', 'listening', 'narration', L('How does Yuki survive her missing word?', 'Yuki vượt qua từ bị quên bằng cách nào?'), ['She stops the story', 'She describes it: la machine qui garde les valises', 'She says it in Japanese'], 1, L('Describing with qui — the week-23 rescue.', 'Miêu tả với qui — cú giải cứu của tuần 23.'), { optionsVi: ['Cô ấy dừng câu chuyện', 'Cô ấy miêu tả: la machine qui garde les valises', 'Cô ấy nói bằng tiếng Nhật'] }),
        mcq('w26d05-s-q3', 'listening', 'narration', L('« Cette machine avait mangé ma valise » — the pluperfect here is…', '« Cette machine avait mangé ma valise » — plus-que-parfait ở đây là…'), ['a mistake', 'the backstory of her airport events', 'the ending'], 1, L('The eating had happened before her waiting and banging.', 'Việc « nuốt » xảy ra trước việc chờ và đập máy.'), { optionsVi: ['một lỗi sai', 'tiền truyện cho các sự việc ở sân bay', 'cái kết'] }),
        { id: 'w26d05-s1', kind: 'speak', skill: 'speaking',
          prompt: L('Tell your contest story aloud (two minutes): five steps, one pause before the reveal, one voice change. No par cœur — tell it!', 'Kể to truyện dự thi của bạn (hai phút): năm chặng, một khoảng ngừng trước màn hé lộ, một lần đổi giọng. Không học thuộc lòng — hãy kể!'),
          question: 'À toi ! On écoute, on ne corrige pas.', reference: 'C’était un dimanche de janvier, et la maison sentait le café. La veille, nous avions fêté l’anniversaire de ma mère… Soudain, on a frappé à la porte : trois petits coups. J’ai ouvert très doucement, et il y avait… (pause) … personne. Mais sur la porte, quelqu’un avait collé un petit mot : « Merci pour la fête d’hier — vos voisins. » Depuis, on invite les voisins !' },
        { id: 'w26d05-s2', kind: 'speak', skill: 'speaking',
          prompt: L('Mid-story, you forget a word (for example « parapluie »). Repair aloud: describe it with qui / que, then carry on.', 'Giữa chuyện, bạn quên một từ (ví dụ « parapluie »). Hãy sửa chữa thành tiếng: miêu tả nó với qui / que, rồi kể tiếp.'),
          question: 'Et alors ? La suite !', reference: 'Et alors, il pleuvait très fort, et j’avais oublié mon… euh… comment dire… la chose qu’on ouvre quand il pleut… — mon parapluie, voilà ! Donc j’ai marché très, très vite jusqu’au bus !' },
        { id: 'w26d05-s3', kind: 'speak', skill: 'speaking', optional45: true,
          prompt: L('Encourage a friend with stage fright, aloud: normalise it, give two tips (breathe, pause), and the week-24 magic word: oser.', 'Động viên một người bạn đang hồi hộp, thành tiếng: nói rằng điều đó bình thường, cho hai lời khuyên (hít thở, ngừng nghỉ), và từ màu nhiệm của tuần 24: oser.'),
          question: 'Je ne peux pas… j’ai trop le trac !', reference: 'Le trac, c’est normal — même les acteurs l’ont ! Respire doucement, fais des pauses, et regarde-nous : on est tes amis, pas un jury. Ose ! Ton histoire est excellente, et tu la connais — c’est ta vie.' },
      ],
    },
    {
      id: 'w26d05-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 7, 60: 10 }, outcomes: ['o-handle-trac'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        mcq('w26d05-c1', 'grammar', 'narration', L('Par cœur ou avec le cœur ? Pour la soirée, raconte ton histoire…', 'Thuộc lòng hay bằng trái tim? Cho buổi tối kể chuyện, hãy kể câu chuyện…'), ['par cœur, mot pour mot', 'en anglais', 'avec le cœur, pas par cœur'], 2, L('Keep the five steps, not the exact words.', 'Giữ năm chặng, không phải từng từ một.')),
        text('w26d05-c2', 'grammar', 'narration', L('Complete with recommencer: Pardon, je me suis trompé — je ___.', 'Hoàn thành với recommencer: Pardon, je me suis trompé — je ___.'), ['recommence'], L('je recommence = I’ll start again.', 'je recommence = tôi nói lại.'), { frame: 'Pardon, je me suis trompé — je ___.' }),
        mcq('w26d05-c3', 'grammar', 'narration', L('Review from day 1: Quand le monsieur est venu, la machine … déjà … ma valise depuis une heure ! (garder)', 'Ôn ngày 1: Quand le monsieur est venu, la machine … déjà … ma valise depuis une heure ! (garder)'), ['avait / gardé', 'a / gardé', 'était / gardé'], 0, L('The keeping had started earlier → avait gardé.', 'Việc giữ đã bắt đầu từ trước → avait gardé.')),
      ],
    },
  ],
};

day.provenance.created = '2026-12-01';

day.provenance.created = '2026-12-01';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-12-01', by: 'Claude (AI acting as French teacher) + automated QA', notes: "couru nearly returned inside a reference (third catch overall) — removed; dessus, ronde, profondément replaced; English parentheticals inside French table cells fixed; answers rebalanced from 83%. The repair-skill exercises (pardon, je recommence; describing a missing word with qui/que) are the day's topic, distinct from the retired decorative self-corrections." };

require('./_culture')(day);
module.exports = day;
