// Week 26 · Day 2 — Listening: hearing the three pasts; Karim rehearses the wallet story (don’t exaggerate!). AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-detail', fr: 'détail', pos: 'noun', gender: 'm', article: 'le', plural: 'détails', ipa: 'de.taj', en: 'detail', vi: 'chi tiết',
    ex: { fr: 'Les meilleurs détails sont les détails vrais.', en: 'The best details are the true ones.', vi: 'Những chi tiết hay nhất là những chi tiết có thật.' }, note: null },
  { id: 'v-exagerer', fr: 'exagérer', pos: 'verb', ipa: 'ɛɡ.za.ʒe.ʁe', en: 'to exaggerate', vi: 'phóng đại, nói quá',
    ex: { fr: 'Trois heures d’attente ? Tu exagères !', en: 'A three-hour wait? You’re exaggerating!', vi: 'Đợi ba tiếng á? Cậu nói quá rồi!' }, note: L('é → è like espérer: j’exagère, nous exagérons.', 'é → è như espérer: j’exagère, nous exagérons.') },
  { id: 'v-mentir', fr: 'mentir', pos: 'verb', ipa: 'mɑ̃.tiʁ', en: 'to lie', vi: 'nói dối',
    ex: { fr: 'Je ne mens pas — j’exagère un petit peu.', en: 'I’m not lying — I’m exaggerating a tiny bit.', vi: 'Tôi không nói dối — tôi chỉ nói quá một chút.' }, note: L('Like dormir: je mens, tu mens, il ment. You met menti in Bastien’s card (week 21).', 'Chia như dormir: je mens, tu mens, il ment. Bạn đã gặp menti trong tấm thiệp của Bastien (tuần 21).') },
  { id: 'v-mensonge', fr: 'mensonge', pos: 'noun', gender: 'm', article: 'le', plural: 'mensonges', ipa: 'mɑ̃.sɔ̃ʒ', en: 'lie', vi: 'lời nói dối',
    ex: { fr: 'Un bon conteur n’a pas besoin de mensonges.', en: 'A good storyteller needs no lies.', vi: 'Người kể chuyện giỏi không cần những lời nói dối.' }, note: L('le conteur = the storyteller.', 'le conteur = người kể chuyện.') },
  { id: 'v-avouer', fr: 'avouer', pos: 'verb', ipa: 'a.vwe', en: 'to admit, to confess', vi: 'thú nhận',
    ex: { fr: 'Bon, j’avoue : j’ai exagéré.', en: 'OK, I admit it: I exaggerated.', vi: 'Thôi được, tôi thú nhận: tôi đã nói quá.' }, note: null },
  { id: 'v-se-rappeler', fr: 'se rappeler', pos: 'verb', ipa: 'sə ʁa.ple', en: 'to remember, to recall', vi: 'nhớ lại',
    ex: { fr: 'Je me rappelle chaque détail de ce jour-là.', en: 'I remember every detail of that day.', vi: 'Tôi nhớ từng chi tiết của ngày hôm đó.' }, note: L('A twin of se souvenir de (week 23): je me rappelle quelque chose, je me souviens de quelque chose.', 'Anh em sinh đôi với se souvenir de (tuần 23): je me rappelle quelque chose, je me souviens de quelque chose.') },
  { id: 'v-heros', fr: 'héros / héroïne', pos: 'noun', gender: 'm', article: 'le', plural: 'héros', ipa: 'e.ʁo', en: 'hero / heroine', vi: 'người hùng / nữ anh hùng',
    ex: { fr: 'Dans cette histoire, le héros, c’est… un portefeuille.', en: 'In this story the hero is… a wallet.', vi: 'Trong câu chuyện này, người hùng là… một chiếc ví.' }, note: L('le héros — no elision, no liaison: les héros [le e.ʁo]. But l’héroïne [e.ʁɔ.in], with elision.', 'le héros — không lược âm, không nối âm: les héros [le e.ʁo]. Nhưng l’héroïne [e.ʁɔ.in], có lược âm.') },
  { id: 'v-public', fr: 'public', pos: 'noun', gender: 'm', article: 'le', plural: 'publics', ipa: 'py.blik', en: 'audience, the public', vi: 'khán giả, công chúng',
    ex: { fr: 'Un bon conteur regarde son public.', en: 'A good storyteller looks at the audience.', vi: 'Người kể chuyện giỏi nhìn khán giả của mình.' }, note: null },
];

const day = {
  ...meta(26, 2, 'b1', L('Three pasts, one ear: the wallet, again', 'Ba thì quá khứ, một đôi tai: chiếc ví, lần nữa')),
  prerequisites: ['fr-b1-w26-d01'],
  outcomes: [
    { id: 'o-hear-pasts', ...L('Hear which past you are in: j’ai mangé (event), je mangeais (background), j’avais mangé (earlier past).', 'Nghe ra bạn đang ở thì quá khứ nào: j’ai mangé (sự việc), je mangeais (bối cảnh), j’avais mangé (quá khứ trước).') },
    { id: 'o-story-truth', ...L('Follow a told story — and notice when the teller exaggerates.', 'Theo dõi một câu chuyện được kể — và nhận ra khi người kể nói quá.') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w26d02-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 5, 60: 7 }, outcomes: ['o-story-truth'],
      title: L('New words: the storyteller’s honesty', 'Từ mới: sự trung thực của người kể chuyện'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w26d02-v-match', 'vocabulary', 'narration', L('Match each word with its meaning.', 'Nối mỗi từ với nghĩa của nó.'),
          [['le détail', L('the detail', 'chi tiết')], ['exagérer', L('to exaggerate', 'nói quá')], ['mentir', L('to lie', 'nói dối')],
           ['avouer', L('to admit', 'thú nhận')], ['le héros', L('the hero', 'người hùng')], ['le public', L('the audience', 'khán giả')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w26d02-v-e1', 'vocabulary', 'narration', L('Exagérer un peu, ce n’est pas encore…', 'Nói quá một chút thì chưa phải là…'), ['mentir', 'raconter', 'se rappeler'], 0, L('Exaggerating stretches the truth; lying breaks it.', 'Nói quá là kéo giãn sự thật; nói dối là bẻ gãy nó.')),
      ],
    },
    {
      id: 'w26d02-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 8, 60: 10 }, outcomes: ['o-hear-pasts'],
      title: L('Grammar: the three pasts, side by side', 'Ngữ pháp: ba thì quá khứ, cạnh nhau'),
      grammarTopic: { id: 'g-three-pasts', level: 'b1', title: L('passé composé, imparfait, plus-que-parfait together', 'passé composé, imparfait, plus-que-parfait cùng nhau') },
      steps: [
        info('w26d02-g-i1', L('One story, three clocks', 'Một câu chuyện, ba chiếc đồng hồ'), [
          { t: 'table', head: [L('Tense', 'Thì'), L('Job', 'Nhiệm vụ'), L('In the wallet story', 'Trong chuyện chiếc ví')], rows: [
            ['passé composé', L('the events, one after another', 'các sự việc, nối tiếp nhau'), 'J’ai trouvé un portefeuille. Le client est revenu.'],
            ['imparfait', L('the scene around them', 'khung cảnh xung quanh'), 'C’était un jeudi. Le café était plein.'],
            ['plus-que-parfait', L('what had happened before', 'điều đã xảy ra trước đó'), 'Il avait payé… mais il avait laissé son portefeuille.']] },
          { t: 'p', text: L('Your ear can tell them apart: il a payé [a pe.je] — one helper, present; il avait payé [a.vɛ pe.je] — the helper stretches into avait. When you hear avait / était + a participle, the story just jumped one step further back.', 'Đôi tai bạn phân biệt được chúng: il a payé [a pe.je] — trợ động từ ngắn, ở hiện tại; il avait payé [a.vɛ pe.je] — trợ động từ kéo dài thành avait. Khi nghe avait / était + phân từ, câu chuyện vừa lùi thêm một bước.') },
        ]),
        mcq('w26d02-g-e1', 'grammar', 'narration', L('Which tense tells the EVENTS of a story?', 'Thì nào kể các SỰ VIỆC của câu chuyện?'), ['passé composé', 'imparfait', 'plus-que-parfait'], 0, L('Events, in order → passé composé.', 'Sự việc, theo thứ tự → passé composé.')),
        mcq('w26d02-g-e2', 'grammar', 'narration', L('« Le café était plein » — this is…', '« Le café était plein » — đây là…'), ['an event', 'the scene (imparfait)', 'the earlier past'], 1, L('Background → imparfait.', 'Bối cảnh → imparfait.'), { optionsVi: ['một sự việc', 'khung cảnh (imparfait)', 'quá khứ xảy ra trước'] }),
        text('w26d02-g-e3', 'grammar', 'narration', L('Complete with payer: Le client ___ déjà ___ quand il est parti. (plus-que-parfait)', 'Hoàn thành với payer: Le client ___ déjà ___ quand il est parti. (plus-que-parfait)'), ['avait, payé', 'avait…payé'], L('il avait déjà payé — before leaving.', 'il avait déjà payé — trước khi rời đi.'), { frame: 'Le client ___ déjà ___ quand il est parti.' }),
        mcq('w26d02-g-e4', 'grammar', 'narration', L('Pick the earlier past: « Quand Karim a regardé la table, le client … »', 'Chọn quá khứ xảy ra trước: « Quand Karim a regardé la table, le client … »'), ['partait', 'était déjà parti', 'est parti'], 1, L('The leaving came first → était déjà parti.', 'Việc rời đi xảy ra trước → était déjà parti.')),
      ],
    },
    {
      id: 'w26d02-listen', type: 'listening', skill: 'listening', minutes: { 45: 16, 60: 21 }, outcomes: ['o-hear-pasts', 'o-story-truth'],
      title: L('Listening: the rehearsal', 'Nghe: buổi tập dượt'),
      steps: [
        mcq('w26d02-l-a1', 'listening', 'narration', L('Listen. Which past do you hear?', 'Nghe. Bạn nghe thấy thì quá khứ nào?'), ['Event — elle a fermé', 'Earlier past — elle avait fermé'], 1, L('[a.vɛ]: avait fermé, the earlier past.', '[a.vɛ]: avait fermé, quá khứ xảy ra trước.'), { audio: 'Quand je suis arrivé, elle avait fermé le café.', optionsVi: ['Sự việc — elle a fermé', 'Quá khứ trước — elle avait fermé'] }),
        mcq('w26d02-l-a2', 'listening', 'narration', L('Listen. Which past do you hear?', 'Nghe. Bạn nghe thấy thì quá khứ nào?'), ['Event — il a plu', 'Background — il pleuvait'], 1, L('[plø.vɛ]: the imparfait paints the scene.', '[plø.vɛ]: imparfait vẽ khung cảnh.'), { audio: 'Ce soir-là, il pleuvait sur tout Lyon.', optionsVi: ['Sự việc — il a plu', 'Bối cảnh — il pleuvait'] }),
        mcq('w26d02-l-a3', 'listening', 'narration', L('Listen. In which order did it happen?', 'Nghe. Thứ tự xảy ra thế nào?'), ['He ate, then arrived', 'He arrived, then ate', 'At the same time'], 0, L('il avait déjà mangé — the eating came first.', 'il avait déjà mangé — việc ăn xảy ra trước.'), { audio: 'Quand il est arrivé chez nous, il avait déjà mangé.', optionsVi: ['Anh ấy ăn trước, rồi mới đến', 'Anh ấy đến, rồi mới ăn', 'Cùng lúc'] }),
        { id: 'w26d02-l-d1', kind: 'dialogue', heading: L('La répétition de Karim', 'Buổi tập của Karim'), context: L('Thursday 22 April, at the café. Karim rehearses his wallet story (the real one from February) for the contest — with his new tense, and a little too much imagination.', 'Thứ năm, ngày 22 tháng tư, ở quán cà phê. Karim tập kể chuyện chiếc ví (chuyện thật hồi tháng hai) cho cuộc thi — với thì mới, và hơi nhiều trí tưởng tượng.'), lines: [
          { sp: 'Karim', fr: 'Écoutez la nouvelle version ! C’était un jeudi de février. Le client avait bu son café, il avait payé… mais il avait laissé son portefeuille sur la table.', en: 'Listen to the new version! It was a Thursday in February. The customer had drunk his coffee, he had paid… but he had left his wallet on the table.', vi: 'Nghe phiên bản mới này! Đó là một ngày thứ năm tháng hai. Vị khách đã uống cà phê, đã trả tiền… nhưng để quên chiếc ví trên bàn.' },
          { sp: 'Linh', fr: 'Très bien, le plus-que-parfait ! Et la suite ?', en: 'Very good, the plus-que-parfait! And what came next?', vi: 'Hay lắm, plus-que-parfait! Rồi sao nữa?' },
          { sp: 'Karim', fr: 'Dans le portefeuille, il y avait… dix mille euros ! Et la carte d’un ministre !', en: 'In the wallet there was… ten thousand euros! And a minister’s card!', vi: 'Trong ví có… mười nghìn euro! Và danh thiếp của một bộ trưởng!' },
          { sp: 'Bastien', fr: 'Karim… Tu exagères. En février, tu as dit : « un portefeuille normal, un client normal ».', en: 'Karim… you’re exaggerating. In February you said: “a normal wallet, a normal customer”.', vi: 'Karim… Cậu nói quá rồi. Hồi tháng hai cậu kể: « một chiếc ví bình thường, một vị khách bình thường ».' },
          { sp: 'Karim', fr: 'Bon, j’avoue : pas de ministre. Mais un mensonge rend l’histoire plus belle, non ?', en: 'Fine, I admit it: no minister. But a lie makes the story prettier, doesn’t it?', vi: 'Thôi được, tôi thú nhận: không có bộ trưởng nào. Nhưng một lời nói dối làm câu chuyện đẹp hơn, đúng không?' },
          { sp: 'Linh', fr: 'Non — les meilleurs détails sont vrais ! Le vrai détail, c’est que tu as attendu jusqu’à midi, et que le portefeuille était toujours là.', en: 'No — the best details are true! The real detail is that you waited until noon, and the wallet was still there.', vi: 'Không — những chi tiết hay nhất là chi tiết thật! Chi tiết thật là cậu đã chờ đến trưa, và chiếc ví vẫn còn đó.' },
          { sp: 'Bastien', fr: 'Exactement. Le héros de ton histoire, ce n’est pas le ministre — c’est toi, l’homme qui avait gardé le portefeuille d’un inconnu.', en: 'Exactly. The hero of your story isn’t the minister — it’s you, the man who had kept a stranger’s wallet.', vi: 'Chính xác. Người hùng của câu chuyện không phải bộ trưởng — mà là cậu, người đã giữ chiếc ví của một người lạ.' },
          { sp: 'Karim', fr: 'D’accord, d’accord… la vérité, rien que la vérité. Mais je garde le jeudi de février — ça, c’est vrai !', en: 'All right, all right… the truth, nothing but the truth. But I’m keeping the February Thursday — that part is true!', vi: 'Được rồi, được rồi… sự thật, chỉ sự thật thôi. Nhưng tôi giữ lại ngày thứ năm tháng hai — cái đó là thật!' }],
          glossary: [['la répétition', L('the rehearsal', 'buổi tập dượt')], ['le/la ministre', L('the minister', 'bộ trưởng')], ['un inconnu / une inconnue', L('a stranger (from connaître, week 24)', 'người lạ (từ connaître, tuần 24)')], ['rien que', L('nothing but', 'chỉ, không gì ngoài')]] },
        mcq('w26d02-l-q1', 'listening', 'narration', L('« Il avait payé… mais il avait laissé son portefeuille » — when, relative to the story?', '« Il avait payé… mais il avait laissé son portefeuille » — khi nào, so với câu chuyện?'), ['Before Karim found it', 'After Karim found it', 'At the end'], 0, L('The pluperfect sets the backstory.', 'Plus-que-parfait dựng tiền truyện.'), { optionsVi: ['Trước khi Karim tìm thấy', 'Sau khi Karim tìm thấy', 'Ở cuối chuyện'] }),
        mcq('w26d02-l-q2', 'listening', 'narration', L('What is Karim’s exaggeration?', 'Karim nói quá điều gì?'), ['The February date', 'Ten thousand euros and a minister’s card', 'The wait until noon'], 1, L('dix mille euros… la carte d’un ministre !', 'dix mille euros… la carte d’un ministre !'), { optionsVi: ['Ngày tháng hai', 'Mười nghìn euro và danh thiếp bộ trưởng', 'Việc chờ đến trưa'] }),
        mcq('w26d02-l-q3', 'listening', 'narration', L('How does Bastien catch him?', 'Bastien bắt lỗi cậu ấy bằng cách nào?'), ['He checked the reviews', 'He remembers the February version', 'He phoned the customer'], 1, L('En février, tu as dit : « un portefeuille normal ».', 'En février, tu as dit : « un portefeuille normal ».'), { optionsVi: ['Cậu ấy xem các đánh giá', 'Cậu ấy nhớ phiên bản hồi tháng hai', 'Cậu ấy gọi cho vị khách'] }),
        mcq('w26d02-l-q4', 'listening', 'narration', L('Who is the real hero, according to Bastien?', 'Người hùng thật sự, theo Bastien, là ai?'), ['The minister', 'The customer', 'Karim, who had kept a stranger’s wallet'], 2, L('c’est toi, l’homme qui avait gardé le portefeuille d’un inconnu.', 'c’est toi, l’homme qui avait gardé le portefeuille d’un inconnu.'), { optionsVi: ['Bộ trưởng', 'Vị khách', 'Karim, người đã giữ ví của một người lạ'] }),
        dictation('w26d02-l-dict1', 'Il avait payé, mais il avait laissé son portefeuille.', L('Two pluperfects: the whole backstory.', 'Hai plus-que-parfait: trọn tiền truyện.')),
      ],
    },
    {
      id: 'w26d02-pron', type: 'pronunciation', skill: 'pronunciation', minutes: { 45: 7, 60: 9 }, outcomes: ['o-hear-pasts'],
      title: L('Pronunciation: a, avait, était', 'Phát âm: a, avait, était'),
      steps: [
        info('w26d02-p-i1', L('The stretch that changes time', 'Âm kéo dài làm đổi thời gian'), [
          { t: 'p', text: L('il a payé [il a] — short helper, the event. il avait payé [il a.vɛ] — stretched helper, earlier past. Same with être: elle est partie [ɛ] vs elle était partie [e.tɛ]. One extra syllable, one extra step back in time.', 'il a payé [il a] — trợ động từ ngắn, sự việc. il avait payé [il a.vɛ] — trợ động từ kéo dài, quá khứ trước. Với être cũng vậy: elle est partie [ɛ] và elle était partie [e.tɛ]. Thêm một âm tiết, lùi thêm một bước thời gian.') },
          { t: 'tip', text: L('Say the ladder: il a payé · il avait payé · elle est partie · elle était partie.', 'Đọc chuỗi: il a payé · il avait payé · elle est partie · elle était partie.') },
        ]),
        mcq('w26d02-p-e1', 'pronunciation', 'narration', L('Listen. a or avait?', 'Nghe. a hay avait?'), ['il a fermé', 'il avait fermé'], 1, L('[a.vɛ] — the stretched helper.', '[a.vɛ] — trợ động từ kéo dài.'), { audio: 'Il avait fermé la porte du café.' }),
        mcq('w26d02-p-e2', 'pronunciation', 'narration', L('Listen. est or était?', 'Nghe. est hay était?'), ['elle est revenue', 'elle était revenue'], 0, L('[ɛ ʁə.və.ny] — short: the event.', '[ɛ ʁə.və.ny] — ngắn: sự việc.'), { audio: 'À midi, elle est revenue au café.' }),
        mcq('w26d02-p-e3', 'pronunciation', 'narration', L('Listen. How many steps back in time?', 'Nghe. Lùi mấy bước thời gian?'), ['One — j’ai oublié', 'Two — j’avais oublié'], 1, L('[a.vɛ.zu.bli.je]: the earlier past.', '[a.vɛ.zu.bli.je]: quá khứ xảy ra trước.'), { audio: 'J’avais oublié mes clés au bureau.', optionsVi: ['Một — j’ai oublié', 'Hai — j’avais oublié'] }),
        dictation('w26d02-p-dict1', 'Quand elle est revenue, il avait tout préparé.', L('est revenue (event) + avait préparé (earlier).', 'est revenue (sự việc) + avait préparé (trước đó).')),
      ],
    },
    {
      id: 'w26d02-produce', type: 'production', skill: 'speaking', minutes: { 45: 5, 60: 7 }, outcomes: ['o-story-truth'],
      title: L('Speaking: rehearse honestly', 'Nói: tập kể trung thực'),
      steps: [
        { id: 'w26d02-s1', kind: 'speak', skill: 'speaking',
          prompt: L('Rehearse a one-minute true story aloud: the scene (imparfait), one backstory sentence (plus-que-parfait), the events (passé composé) — no exaggeration!', 'Tập kể to một câu chuyện có thật dài một phút: khung cảnh (imparfait), một câu tiền truyện (plus-que-parfait), các sự việc (passé composé) — không nói quá!'),
          question: 'À toi ! La vérité, rien que la vérité !', reference: 'C’était un matin d’hiver, et j’étais déjà en retard. La veille, j’avais préparé mon sac… mais j’avais oublié mes clés dans le sac — et le sac était resté au bureau ! Alors j’ai téléphoné à ma voisine, et j’ai attendu deux heures devant ma porte. Depuis, je vérifie mes clés chaque soir.', },
        { id: 'w26d02-s2', kind: 'speak', skill: 'speaking', optional45: true,
          prompt: L('A friend exaggerates a story. Catch it kindly: name the exaggeration, ask for the true detail.', 'Một người bạn kể chuyện nói quá. Hãy bắt lỗi một cách nhẹ nhàng: gọi tên chỗ nói quá, hỏi chi tiết thật.'),
          question: 'Et là, j’ai couru plus vite qu’un TGV !', reference: 'Plus vite qu’un TGV ? Tu exagères un petit peu, non ? Allez, avoue… Et raconte-moi le vrai détail : qu’est-ce qui s’était vraiment passé avant ?' },
      ],
    },
    {
      id: 'w26d02-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 4, 60: 6 }, outcomes: ['o-hear-pasts'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        mcq('w26d02-c1', 'grammar', 'narration', L('Mentir ou exagérer ? Dire « cent clients » pour dix clients, c’est…', 'Mentir hay exagérer? Nói « một trăm khách » thay vì mười khách là…'), ['exagérer', 'mentir', 'avouer'], 0, L('Stretching a true number = exaggerating.', 'Kéo giãn một con số có thật = nói quá.')),
        text('w26d02-c2', 'grammar', 'narration', L('Complete with garder: Karim ___ le portefeuille jusqu’à midi. (plus-que-parfait)', 'Hoàn thành với garder: Karim ___ le portefeuille jusqu’à midi. (plus-que-parfait)'), ['avait gardé'], L('il avait gardé — before the customer returned.', 'il avait gardé — trước khi vị khách quay lại.'), { frame: 'Karim ___ le portefeuille jusqu’à midi.' }),
        mcq('w26d02-c3', 'grammar', 'opinions', L('Review from week 25: Je … que la version vraie est plus belle. (trouver)', 'Ôn tuần 25: Je … que la version vraie est plus belle. (trouver)'), ['trouve', 'trouvons', 'pense à'], 0, L('je trouve que.', 'je trouve que.')),
      ],
    },
  ],
};

day.provenance.created = '2026-12-01';

day.provenance.created = '2026-12-01';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-12-01', by: 'Claude (AI acting as French teacher) + automated QA', notes: "pressée and dedans (untaught) replaced in a reference. The wallet-story retelling checked line by line against week 16: Thursday in February, found ten minutes later, waited until noon, good tip — Karim's exaggerations (ten thousand euros, a minister) are explicitly called out and withdrawn in-scene, which also teaches exagérer/avouer." };

require('./_culture')(day);
module.exports = day;
