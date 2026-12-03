// Week 23 · Day 1 — New grammar and vocabulary: the relative pronouns qui and que; Easter Monday riddles. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-connaitre', fr: 'connaître', pos: 'verb', ipa: 'kɔ.nɛtʁ', en: 'to know (people, places)', vi: 'biết, quen (người, nơi chốn)',
    ex: { fr: 'Tu connais la sœur de Sofia ? — Oui, je la connais !', en: 'Do you know Sofia’s sister? — Yes, I know her!', vi: 'Cậu có quen chị của Sofia không? — Có, tớ quen!' }, note: L('je connais, il connaît, nous connaissons; participle connu. For facts, French uses savoir (je sais).', 'je connais, il connaît, nous connaissons; phân từ connu. Với sự việc, tiếng Pháp dùng savoir (je sais).') },
  { id: 'v-devinette', fr: 'devinette', pos: 'noun', gender: 'f', article: 'la', plural: 'devinettes', ipa: 'də.vi.nɛt', en: 'riddle', vi: 'câu đố',
    ex: { fr: 'Une devinette : c’est une chose qui tombe du ciel…', en: 'A riddle: it’s a thing that falls from the sky…', vi: 'Một câu đố: đó là thứ rơi từ trên trời xuống…' }, note: L('From deviner (week 16).', 'Từ deviner (tuần 16).') },
  { id: 'v-chocolat', fr: 'chocolat', pos: 'noun', gender: 'm', article: 'le', plural: 'chocolats', ipa: 'ʃɔ.kɔ.la', en: 'chocolate', vi: 'sô-cô-la',
    ex: { fr: 'À Pâques, les enfants cherchent des œufs en chocolat.', en: 'At Easter, children look for chocolate eggs.', vi: 'Vào lễ Phục sinh, trẻ em đi tìm trứng sô-cô-la.' }, note: L('un chocolat chaud = a hot chocolate.', 'un chocolat chaud = một cốc sô-cô-la nóng.') },
  { id: 'v-paques', fr: 'Joyeuses Pâques !', pos: 'expression', ipa: 'ʒwa.jøz pɑk', en: 'Happy Easter!', vi: 'Chúc mừng lễ Phục sinh!',
    ex: { fr: 'Joyeuses Pâques ! Tu as trouvé des œufs ?', en: 'Happy Easter! Did you find any eggs?', vi: 'Chúc mừng lễ Phục sinh! Cậu tìm thấy trứng chưa?' }, note: L('Pâques = Easter. In France, chocolate eggs are hidden in gardens on Easter Sunday.', 'Pâques = lễ Phục sinh. Ở Pháp, trứng sô-cô-la được giấu trong vườn vào Chủ nhật Phục sinh.') },
  { id: 'v-ferie', fr: 'férié / fériée', pos: 'adjective', ipa: 'fe.ʁje', en: 'public-holiday (day off work)', vi: '(ngày) nghỉ lễ',
    ex: { fr: 'Le lundi de Pâques est férié en France.', en: 'Easter Monday is a public holiday in France.', vi: 'Thứ hai sau lễ Phục sinh là ngày nghỉ lễ ở Pháp.' }, note: L('un jour férié = a public holiday: shops close, there is no class.', 'un jour férié = ngày nghỉ lễ: cửa hàng đóng cửa, không có lớp học.') },
  { id: 'v-artiste', fr: 'artiste', pos: 'noun', gender: 'mf', article: 'l’', plural: 'artistes', ipa: 'aʁ.tist', en: 'artist (un artiste, une artiste)', vi: 'nghệ sĩ (un artiste, une artiste)',
    ex: { fr: 'C’est un artiste que j’aime beaucoup.', en: 'He’s an artist I like a lot.', vi: 'Đó là một nghệ sĩ mà tôi rất thích.' }, note: L('un / une artiste — the same word for both.', 'un / une artiste — một từ cho cả hai giống.') },
  { id: 'v-titre', fr: 'titre', pos: 'noun', gender: 'm', article: 'le', plural: 'titres', ipa: 'titʁ', en: 'title', vi: 'tựa đề, nhan đề',
    ex: { fr: 'J’ai oublié le titre de la chanson !', en: 'I’ve forgotten the title of the song!', vi: 'Tôi quên mất tựa đề bài hát rồi!' }, note: null },
  { id: 'v-se-souvenir', fr: 'se souvenir (de)', pos: 'verb', ipa: 'sə suv.niʁ', en: 'to remember', vi: 'nhớ (về)',
    ex: { fr: 'Tu te souviens du titre ? — Non, je ne me souviens pas !', en: 'Do you remember the title? — No, I don’t remember!', vi: 'Cậu có nhớ tựa đề không? — Không, tớ không nhớ!' }, note: L('Reflexive, and like venir: je me souviens, il se souvient. The noun souvenir you met in week 14.', 'Phản thân, và chia như venir: je me souviens, il se souvient. Danh từ souvenir bạn đã gặp ở tuần 14.') },
];

const day = {
  ...meta(23, 1, 'a2', L('The person who, the thing that: qui and que', 'Người mà, thứ mà: qui và que')),
  prerequisites: ['fr-a2-w22-d06'],
  outcomes: [
    { id: 'o-qui', ...L('Describe people and things with qui (subject): une amie qui travaille la nuit.', 'Miêu tả người và vật với qui (chủ ngữ): une amie qui travaille la nuit.') },
    { id: 'o-que', ...L('Describe people and things with que (object): un plat que j’adore; que → qu’ before a vowel.', 'Miêu tả người và vật với que (tân ngữ): un plat que j’adore; que → qu’ trước nguyên âm.') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w23d01-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 6, 60: 8 }, outcomes: ['o-qui'],
      title: L('New words: a holiday Monday', 'Từ mới: một ngày thứ hai nghỉ lễ'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w23d01-v-match', 'vocabulary', 'relatives', L('Match each word with its meaning.', 'Nối mỗi từ với nghĩa của nó.'),
          [['connaître', L('to know (people, places)', 'biết, quen')], ['la devinette', L('the riddle', 'câu đố')], ['le chocolat', L('chocolate', 'sô-cô-la')],
           ['férié', L('public-holiday (off work)', 'nghỉ lễ')], ['le titre', L('the title', 'tựa đề')], ['se souvenir', L('to remember', 'nhớ')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w23d01-v-e1', 'vocabulary', 'relatives', L('People and places → connaître; facts → savoir. « Je … bien le quartier. »', 'Người và nơi chốn → connaître; sự việc → savoir. « Je … bien le quartier. »'), ['sais', 'connais'], 1, L('A place → je connais le quartier.', 'Một nơi chốn → je connais le quartier.')),
      ],
    },
    {
      id: 'w23d01-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 15, 60: 19 }, outcomes: ['o-qui', 'o-que'],
      title: L('Grammar: two sentences become one', 'Ngữ pháp: hai câu thành một'),
      grammarTopic: { id: 'g-qui-que', level: 'a2', title: L('The relative pronouns qui and que', 'Đại từ quan hệ qui và que') },
      steps: [
        info('w23d01-g-i1', L('qui does, que is done to', 'qui làm, que được làm'), [
          { t: 'objective', text: L('By the end of this lesson you can glue two sentences together: J’ai une amie. Elle travaille la nuit. → J’ai une amie qui travaille la nuit.', 'Cuối bài, bạn có thể ghép hai câu làm một: J’ai une amie. Elle travaille la nuit. → J’ai une amie qui travaille la nuit.') },
          { t: 'table', head: [L('Pronoun', 'Đại từ'), L('It replaces…', 'Nó thay thế…'), L('What follows it', 'Theo sau nó'), L('Example', 'Ví dụ')], rows: [
            ['qui', L('the subject', 'chủ ngữ'), L('its verb (only ne or an object pronoun can come in between)', 'động từ của nó (chỉ ne hoặc đại từ tân ngữ có thể chen vào giữa)'), 'une personne qui travaille la nuit'],
            ['que', L('the object', 'tân ngữ'), L('a subject + its verb', 'một chủ ngữ + động từ của nó'), 'un gâteau que Léa fait']] },
          { t: 'p', text: L('Before a vowel, que becomes qu’: un film qu’on adore, un artiste qu’elle aime. qui never changes: une amie qui arrive. Quick test: is the next word the verb (or ne / me, te, le… before it: une amie qui m’aide)? Then qui. Is it someone or something doing the action? Then que.', 'Trước nguyên âm, que thành qu’: un film qu’on adore, un artiste qu’elle aime. qui không bao giờ đổi: une amie qui arrive. Mẹo nhanh: từ tiếp theo là động từ (hoặc ne / me, te, le… đứng trước nó: une amie qui m’aide)? Dùng qui. Là người hoặc vật thực hiện hành động? Dùng que.') },
          { t: 'examples', rows: [
            ['Sofia est une amie qui travaille à l’hôpital.', L('Sofia is a friend who works at the hospital.', 'Sofia là người bạn làm việc ở bệnh viện.')],
            ['Le phở est un plat que la grand-mère de Bastien fait très bien.', L('Phở is a dish that Bastien’s grandmother makes very well.', 'Phở là món ăn mà bà của Bastien nấu rất ngon.')],
            ['C’est une chanson que tout le monde connaît.', L('It’s a song everyone knows.', 'Đó là bài hát mà ai cũng biết.')]] },
          { t: 'mistakes', rows: [
            ['C’est un ami que habite à Lyon.', 'C’est un ami qui habite à Lyon.', L('The next word is a verb → qui.', 'Từ tiếp theo là động từ → qui.')],
            ['C’est le gâteau qui j’adore.', 'C’est le gâteau que j’adore.', L('j’ (a subject) follows → que.', 'Theo sau là j’ (chủ ngữ) → que.')],
            ['un film que on regarde', 'un film qu’on regarde', L('que + on → qu’on.', 'que + on → qu’on.')]] },
        ]),
        mcq('w23d01-g-e1', 'grammar', 'relatives', L('C’est une personne … travaille la nuit.', 'C’est une personne … travaille la nuit.'), ['qui', 'que', 'qu’'], 0, L('A verb follows → qui.', 'Theo sau là động từ → qui.')),
        mcq('w23d01-g-e2', 'grammar', 'relatives', L('Le chocolat est une chose … Léa adore.', 'Le chocolat est une chose … Léa adore.'), ['qui', 'que', 'quoi'], 1, L('Léa (a subject) follows → que.', 'Theo sau là Léa (chủ ngữ) → que.')),
        text('w23d01-g-e3', 'grammar', 'relatives', L('Complete: C’est un film ___ on regarde chaque année.', 'Hoàn thành: C’est un film ___ on regarde chaque année.'), ['qu’'], L('que + on → qu’on.', 'que + on → qu’on.'), { frame: 'C’est un film ___ on regarde chaque année.' }),
        mcq('w23d01-g-e4', 'grammar', 'relatives', L('J’ai une amie … arrive demain de Tokyo.', 'J’ai une amie … arrive demain de Tokyo.'), ['qu’', 'qui', 'que'], 1, L('qui never loses its i, even before a vowel.', 'qui không bao giờ mất chữ i, kể cả trước nguyên âm.')),
        text('w23d01-g-e5', 'grammar', 'relatives', L('Complete: C’est le titre ___ j’ai oublié.', 'Hoàn thành: C’est le titre ___ j’ai oublié.'), ['que'], L('j’ (a subject) follows → que.', 'Theo sau là j’ (chủ ngữ) → que.'), { frame: 'C’est le titre ___ j’ai oublié.' }),
        order('w23d01-g-e6', 'grammar', 'relatives', L('Put the words in order: “It’s a riddle that I know.”', 'Sắp xếp các từ: “Đó là một câu đố mà tôi biết.”'),
          ['C’est', 'une', 'devinette', 'que', 'je', 'connais'], L('que + je connais.', 'que + je connais.'), ['je', 'devinette', 'C’est', 'connais', 'que', 'une']),
        mcq('w23d01-g-e7', 'grammar', 'relatives', L('Karim est quelqu’un … fait un très bon café.', 'Karim est quelqu’un … fait un très bon café.'), ['que', 'qu’', 'qui'], 2, L('A verb follows → qui.', 'Theo sau là động từ → qui.')),
        text('w23d01-g-e8', 'grammar', 'relatives', L('Complete: Le lundi de Pâques est un jour ___ les Français aiment beaucoup.', 'Hoàn thành: Le lundi de Pâques est un jour ___ les Français aiment beaucoup.'), ['que'], L('les Français (a subject) follows → que.', 'Theo sau là les Français (chủ ngữ) → que.'), { frame: 'Le lundi de Pâques est un jour ___ les Français aiment beaucoup.' }),
      ],
    },
    {
      id: 'w23d01-listen', type: 'listening', skill: 'listening', minutes: { 45: 12, 60: 16 }, outcomes: ['o-qui', 'o-que'],
      title: L('Listening: the riddle game', 'Nghe: trò chơi câu đố'),
      steps: [
        { id: 'w23d01-l-d1', kind: 'dialogue', heading: L('Lundi de Pâques au café', 'Thứ hai Phục sinh ở quán cà phê'), context: L('Monday 29 March — a public holiday, no class. The friends meet at Karim’s quiet café; Léa brought chocolate eggs.', 'Thứ hai, ngày 29 tháng ba — ngày nghỉ lễ, không có lớp. Cả nhóm gặp nhau ở quán vắng của Karim; Léa mang trứng sô-cô-la.'), lines: [
          { sp: 'Léa', fr: 'Joyeuses Pâques ! C’est férié, pas de classe — alors, un jeu. Je dis une devinette, vous devinez. La bonne réponse gagne un œuf en chocolat !', en: 'Happy Easter! It’s a holiday, no class — so, a game. I say a riddle, you guess. The right answer wins a chocolate egg!', vi: 'Chúc mừng lễ Phục sinh! Hôm nay nghỉ lễ, không có lớp — vậy chơi một trò nhé. Tớ đọc câu đố, mọi người đoán. Ai trả lời đúng được một quả trứng sô-cô-la!' },
          { sp: 'Léa', fr: 'Numéro un : c’est une personne qui arrive toujours en retard… et qui a eu vingt-trois ans en mars.', en: 'Number one: it’s a person who always arrives late… and who turned twenty-three in March.', vi: 'Câu số một: đó là người luôn đến muộn… và vừa tròn hai mươi ba tuổi hồi tháng ba.' },
          { sp: 'Minh', fr: 'Bastien ! Facile.', en: 'Bastien! Easy.', vi: 'Bastien! Dễ ợt.' },
          { sp: 'Bastien', fr: 'Hé ! Bon… d’accord. À moi : c’est une chose que Karim fait cent fois par jour.', en: 'Hey! Fine… OK. My turn: it’s a thing that Karim makes a hundred times a day.', vi: 'Ê! Thôi được… Đến lượt tớ: đó là thứ mà Karim làm một trăm lần mỗi ngày.' },
          { sp: 'Linh', fr: 'Le café ! Et moi, j’en ai une : c’est un plat que tout le monde attend pour cet été…', en: 'Coffee! And I have one: it’s a dish that everyone is waiting for this summer…', vi: 'Cà phê! Tớ cũng có một câu: đó là món ăn mà cả nhóm đang chờ cho mùa hè này…' },
          { sp: 'Tous', fr: 'Le phở de Grenoble !', en: 'The Grenoble phở!', vi: 'Phở Grenoble!' },
          { sp: 'Karim', fr: 'Dernière devinette : c’est une journée fériée que j’aime beaucoup, parce que le café est plein d’amis.', en: 'Last riddle: it’s a public-holiday day that I love, because the café is full of friends.', vi: 'Câu đố cuối: đó là một ngày nghỉ lễ mà tôi rất thích, vì quán đầy bạn bè.' },
          { sp: 'Léa', fr: 'Aujourd’hui ! Tiens, Karim — le dernier œuf, c’est pour toi.', en: 'Today! Here, Karim — the last egg is for you.', vi: 'Hôm nay! Này Karim — quả trứng cuối cùng dành cho cậu.' }],
          glossary: [['facile', L('easy (week 13)', 'dễ (tuần 13)')], ['cent fois', L('a hundred times', 'một trăm lần')], ['plein de', L('full of (week 21)', 'đầy (tuần 21)')]] },
        mcq('w23d01-l-q1', 'listening', 'relatives', L('Why is there no class today?', 'Vì sao hôm nay không có lớp?'), ['It is a public holiday', 'Mme Dubois is ill', 'It is the summer'], 0, L('C’est férié — Easter Monday.', 'C’est férié — thứ hai Phục sinh.'), { optionsVi: ['Hôm nay là ngày nghỉ lễ', 'Cô Dubois bị ốm', 'Đang là mùa hè'] }),
        mcq('w23d01-l-q2', 'listening', 'relatives', L('« Une personne qui arrive toujours en retard » — who is it?', '« Une personne qui arrive toujours en retard » — là ai?'), ['Minh', 'Bastien', 'Karim'], 1, L('…et qui a eu vingt-trois ans en mars: Bastien.', '…et qui a eu vingt-trois ans en mars: Bastien.'), { optionsVi: ['Minh', 'Bastien', 'Karim'] }),
        mcq('w23d01-l-q3', 'listening', 'relatives', L('« Une chose que Karim fait cent fois par jour » — the answer is…', '« Une chose que Karim fait cent fois par jour » — đáp án là…'), ['The washing-up', 'The bread', 'The coffee'], 2, L('Le café !', 'Le café !'), { optionsVi: ['Rửa bát', 'Bánh mì', 'Cà phê'] }),
        mcq('w23d01-l-q4', 'listening', 'relatives', L('Who gets the last chocolate egg?', 'Ai nhận quả trứng sô-cô-la cuối cùng?'), ['Karim', 'Linh', 'Minh'], 0, L('le dernier œuf, c’est pour toi — Karim.', 'le dernier œuf, c’est pour toi — Karim.'), { optionsVi: ['Karim', 'Linh', 'Minh'] }),
        mcq('w23d01-l-q5', 'listening', 'relatives', L('Listen. qui or qu’il?', 'Nghe. qui hay qu’il?'), ['un ami qui arrive', 'un ami qu’il attend'], 0, L('[ki a.ʁiv]: qui + verb.', '[ki a.ʁiv]: qui + động từ.'), { audio: 'C’est un ami qui arrive ce soir.' }),
        dictation('w23d01-l-dict1', 'C’est une chanson que tout le monde connaît.', L('que + tout le monde (subject) + connaît.', 'que + tout le monde (chủ ngữ) + connaît.')),
      ],
    },
    {
      id: 'w23d01-produce', type: 'production', skill: 'writing', minutes: { 45: 7, 60: 9 }, outcomes: ['o-qui', 'o-que'],
      title: L('Writing and speaking: your riddles', 'Viết và nói: câu đố của bạn'),
      steps: [
        { id: 'w23d01-w1', kind: 'write', skill: 'writing',
          prompt: L('Write 4 sentences about people and things you like: two with qui (a person who…, a place that…) and two with que (a dish that…, a song that…).', 'Viết 4 câu về người và vật bạn thích: hai câu với qui (một người mà…, một nơi mà…) và hai câu với que (một món ăn mà…, một bài hát mà…).'),
          model: 'Ma mère est une personne qui parle beaucoup et qui rit tout le temps. J’habite dans un quartier qui est très calme. Le phở est un plat que je fais le dimanche. Et « La Vie en rose » est une chanson que j’adore.',
          hints: [{ re: '(?<![a-zà-ÿœ])qui [a-zéèêâîôç]+', label: L('A qui.', 'Đã có qui.'), miss: L('Describe with qui + verb: une personne qui parle…', 'Miêu tả với qui + động từ: une personne qui parle…') },
            { re: "(?<![a-zà-ÿœ])(que |qu['’])[a-zà-ÿœ]+", label: L('A que.', 'Đã có que.'), miss: L('Describe with que + subject: un plat que je fais…', 'Miêu tả với que + chủ ngữ: un plat que je fais…') }],
          checklist: [L('qui + verb; que + subject + verb.', 'qui + động từ; que + chủ ngữ + động từ.'), L('que → qu’ before a vowel; qui never changes.', 'que → qu’ trước nguyên âm; qui không bao giờ đổi.')] },
        { id: 'w23d01-s1', kind: 'speak', skill: 'speaking', optional45: true,
          prompt: L('Say a riddle aloud for a friend: C’est une personne qui… / C’est une chose que…', 'Nói to một câu đố cho bạn: C’est une personne qui… / C’est une chose que…'),
          question: 'À toi ! Une devinette !', reference: 'C’est une chose que tu prends le matin, qui est chaude, et que les Français adorent… Oui : le café !' },
      ],
    },
    {
      id: 'w23d01-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 5, 60: 8 }, outcomes: ['o-que'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        mcq('w23d01-c1', 'grammar', 'future', L('Review from week 22: Quand je … du titre, je te téléphonerai ! (se souvenir)', 'Ôn tuần 22: Quand je … du titre, je te téléphonerai ! (se souvenir)'), ['me souviens', 'me souviendrai', 'me suis souvenu'], 1, L('quand + future (se souvenir is like venir: souviendrai).', 'quand + tương lai (se souvenir chia như venir: souviendrai).')),
        text('w23d01-c2', 'grammar', 'relatives', L('Complete: C’est un artiste ___ chante en français et en vietnamien.', 'Hoàn thành: C’est un artiste ___ chante en français et en vietnamien.'), ['qui'], L('A verb follows → qui.', 'Theo sau là động từ → qui.'), { frame: 'C’est un artiste ___ chante en français et en vietnamien.' }),
        mcq('w23d01-c3', 'grammar', 'object-pronouns', L('Review from week 21: Ces devinettes ? Je … adore !', 'Ôn tuần 21: Ces devinettes ? Je … adore !'), ['les', 'leur', 'la'], 0, L('les devinettes → les.', 'les devinettes → les.')),
      ],
    },
  ],
};

day.provenance.created = '2026-11-30';

day.provenance.created = '2026-11-30';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-11-30', by: 'Claude (AI acting as French teacher) + automated QA', notes: "Karim's férié/fériée self-correction simplified to the correct form (une journée fériée). The Easter facts verified: Easter Sunday 2027 is 28 March, so Monday 29 March is the lundi de Pâques holiday — no class, consistent with the Monday/Wednesday schedule. un œuf and poisson were already taught (week 8); only the expression and traditions are new." };

require('./_culture')(day);
module.exports = day;
