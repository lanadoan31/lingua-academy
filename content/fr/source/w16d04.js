// Week 16 · Day 4 — Grammar and writing: states vs changes; writing a memorable day. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-inoubliable', fr: 'inoubliable', pos: 'adjective', ipa: 'i.nu.bli.jabl', en: 'unforgettable', vi: 'không thể quên',
    ex: { fr: 'C’était une journée inoubliable.', en: 'It was an unforgettable day.', vi: 'Đó là một ngày không thể quên.' }, note: L('in- + oublier (week 11) + -able.', 'in- + oublier (tuần 11) + -able.') },
  { id: 'v-debut', fr: 'début', pos: 'noun', gender: 'm', article: 'le', plural: 'débuts', ipa: 'de.by', en: 'beginning, start', vi: 'lúc bắt đầu, phần đầu',
    ex: { fr: 'Au début, je ne parlais pas français.', en: 'At the beginning I didn’t speak French.', vi: 'Lúc đầu, tôi không nói được tiếng Pháp.' }, note: L('au début = at the beginning.', 'au début = lúc đầu.') },
  { id: 'v-fin', fr: 'fin', pos: 'noun', gender: 'f', article: 'la', plural: 'fins', ipa: 'fɛ̃', en: 'end', vi: 'kết thúc, phần cuối',
    ex: { fr: 'À la fin de la journée, j’étais très fatigué.', en: 'At the end of the day I was very tired.', vi: 'Cuối ngày, tôi rất mệt.' }, note: L('à la fin = at the end. You know finir (week 13).', 'à la fin = vào lúc cuối. Bạn đã biết finir (tuần 13).') },
  { id: 'v-triste', fr: 'triste', pos: 'adjective', ipa: 'tʁist', en: 'sad', vi: 'buồn',
    ex: { fr: 'J’étais un peu triste : ma famille était loin.', en: 'I was a little sad: my family was far away.', vi: 'Tôi hơi buồn: gia đình tôi ở xa.' }, note: L('Same form for a man or a woman.', 'Cùng một dạng cho nam và nữ.') },
  { id: 'v-surpris', fr: 'surpris / surprise', pos: 'adjective', ipa: 'syʁ.pʁi, syʁ.pʁiz', en: 'surprised', vi: 'ngạc nhiên',
    ex: { fr: 'J’ai été surpris : tout le monde parlait très vite !', en: 'I was surprised: everyone spoke very fast!', vi: 'Tôi đã rất ngạc nhiên: ai cũng nói rất nhanh!' }, note: L('Feminine: surprise [syʁ.pʁiz].', 'Giống cái: surprise [syʁ.pʁiz].') },
  { id: 'v-taxi', fr: 'taxi', pos: 'noun', gender: 'm', article: 'le', plural: 'taxis', ipa: 'tak.si', en: 'taxi', vi: 'tắc xi',
    ex: { fr: 'J’ai pris un taxi avec mes deux valises.', en: 'I took a taxi with my two suitcases.', vi: 'Tôi bắt tắc xi với hai chiếc va li.' }, note: null },
  { id: 'v-pleurer', fr: 'pleurer', pos: 'verb', ipa: 'plœ.ʁe', en: 'to cry', vi: 'khóc',
    ex: { fr: 'Le soir, j’ai téléphoné à ma mère et j’ai pleuré un peu.', en: 'In the evening I phoned my mother and cried a little.', vi: 'Buổi tối, tôi gọi điện cho mẹ và khóc một chút.' }, note: L('Don’t mix it up with crier (to shout, day 3).', 'Đừng nhầm với crier (hét lên, ngày 3).') },
  { id: 'v-toutdesuite', fr: 'tout de suite', pos: 'phrase', ipa: 'tut.sɥit', en: 'right away, immediately', vi: 'ngay lập tức',
    ex: { fr: 'J’ai tout de suite aimé la ville.', en: 'I liked the city right away.', vi: 'Tôi thích thành phố ấy ngay lập tức.' }, note: null },
];

const day = {
  ...meta(16, 4, 'a2', L('An unforgettable day: writing a story', 'Một ngày không thể quên: viết một câu chuyện')),
  prerequisites: ['fr-a2-w16-d03'],
  outcomes: [
    { id: 'o-states-changes', ...L('Use the imparfait for states (j’avais peur) and the passé composé for changes and reactions (j’ai eu peur).', 'Dùng imparfait cho trạng thái (j’avais peur) và passé composé cho thay đổi, phản ứng (j’ai eu peur).') },
    { id: 'o-write-story', ...L('Write a short story about a memorable day, with a beginning, events and an end.', 'Viết một câu chuyện ngắn về một ngày đáng nhớ, có mở đầu, sự việc và kết thúc.') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w16d04-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 6, 60: 8 }, outcomes: ['o-write-story'],
      title: L('New words: feelings and story parts', 'Từ mới: cảm xúc và các phần của câu chuyện'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w16d04-v-match', 'vocabulary', 'narration', L('Match each word with its meaning.', 'Nối mỗi từ với nghĩa của nó.'),
          [['inoubliable', L('unforgettable', 'không thể quên')], ['le début', L('the beginning', 'lúc bắt đầu')], ['la fin', L('the end', 'kết thúc')],
           ['triste', L('sad', 'buồn')], ['pleurer', L('to cry', 'khóc')], ['tout de suite', L('right away', 'ngay lập tức')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w16d04-v-e1', 'vocabulary', 'narration', L('pleurer ou crier ? Le bébé … parce qu’il avait faim.', 'pleurer hay crier? Le bébé … parce qu’il avait faim.'), ['criait', 'pleurait'], 1, L('pleurer = to cry (tears); crier = to shout.', 'pleurer = khóc (nước mắt); crier = hét lên.')),
      ],
    },
    {
      id: 'w16d04-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 13, 60: 17 }, outcomes: ['o-states-changes'],
      title: L('Grammar: j’avais peur or j’ai eu peur?', 'Ngữ pháp: j’avais peur hay j’ai eu peur?'),
      grammarTopic: { id: 'g-states-changes', level: 'a2', title: L('States in the imparfait, changes in the passé composé', 'Trạng thái ở imparfait, thay đổi ở passé composé') },
      steps: [
        info('w16d04-g-i1', L('States and changes', 'Trạng thái và thay đổi'), [
          { t: 'objective', text: L('By the end of this lesson you can choose the tense for feelings, weather and thoughts in a story — and build the story with au début, à ce moment-là, à la fin.', 'Cuối bài, bạn biết chọn thì cho cảm xúc, thời tiết và suy nghĩ trong một câu chuyện — và dựng câu chuyện với au début, à ce moment-là, à la fin.') },
          { t: 'p', text: L('Verbs of state — être, avoir, feelings, weather, age — usually describe the background, so they are usually in the imparfait: j’étais triste, j’avais peur, il pleuvait, elle avait dix ans.', 'Các động từ chỉ trạng thái — être, avoir, cảm xúc, thời tiết, tuổi — thường miêu tả bối cảnh, nên thường ở imparfait: j’étais triste, j’avais peur, il pleuvait, elle avait dix ans.') },
          { t: 'p', text: L('In the passé composé, the same verbs tell a change at one moment — a reaction: J’ai eu peur ! (I got a fright.) J’ai été surpris. (I was suddenly surprised.) Compare: J’avais peur = fear was already there, in the background.', 'Ở passé composé, chính các động từ đó kể một thay đổi tại một thời điểm — một phản ứng: J’ai eu peur ! (Tôi hết hồn.) J’ai été surpris. (Tôi chợt ngạc nhiên.) So sánh: J’avais peur = nỗi sợ đã có sẵn, ở phông nền.') },
          { t: 'examples', rows: [
            ['J’avais froid, alors je suis resté à la maison.', L('I was cold (state), so I stayed at home.', 'Tôi thấy lạnh (trạng thái), nên tôi ở nhà.')],
            ['Quand j’ai entendu le bruit, j’ai eu peur.', L('When I heard the noise, I got scared (reaction).', 'Khi nghe tiếng động, tôi hết hồn (phản ứng).')],
            ['Au début, je ne parlais pas français. À la fin de l’année, j’ai eu une bonne surprise : j’ai lu tout un article en français !',L('At the beginning I didn’t speak French. At the end of the year I had a nice surprise: I read a whole article in French!', 'Lúc đầu, tôi không nói được tiếng Pháp. Cuối năm, tôi có một bất ngờ thú vị: tôi đọc được cả một bài báo tiếng Pháp!')]] },
          { t: 'tip', text: L('Words that build a story: au début…, à ce moment-là…, puis / ensuite…, le lendemain (week 14)…, à la fin… They work like d’abord / ensuite / enfin (week 13).', 'Những từ dựng câu chuyện: au début…, à ce moment-là…, puis / ensuite…, le lendemain (tuần 14)…, à la fin… Chúng hoạt động như d’abord / ensuite / enfin (tuần 13).') },
          { t: 'mistakes', rows: [
            ['Hier, il faisait beau toute la journée, et soudain il faisait froid.', 'Hier, il faisait beau toute la journée, et soudain il a fait froid.', L('soudain = a change: passé composé.', 'soudain = một thay đổi: passé composé.')],
            ['Quand j’ai été petit, j’avais un chien.', 'Quand j’étais petit, j’avais un chien.', L('Childhood and age: states, imparfait (week 15).', 'Tuổi thơ và tuổi tác: trạng thái, imparfait (tuần 15).')]] },
        ]),
        mcq('w16d04-g-e1', 'grammar', 'pc-imparfait', L('Quand le téléphone a sonné à 3 h du matin, j’… peur.', 'Quand le téléphone a sonné à 3 h du matin, j’… peur.'), ['ai eu', 'avais', 'ai'], 0, L('A reaction at one moment: j’ai eu peur.', 'Phản ứng tại một thời điểm: j’ai eu peur.')),
        mcq('w16d04-g-e2', 'grammar', 'pc-imparfait', L('Petite, elle … peur des chiens.', 'Hồi nhỏ, cô ấy … peur des chiens.'), ['avait', 'a eu', 'a'], 0, L('A lasting childhood state: elle avait peur.', 'Trạng thái kéo dài thời thơ ấu: elle avait peur.')),
        text('w16d04-g-e3', 'grammar', 'pc-imparfait', L('Complete with être in the imparfait: Au début, j’___ un peu triste.', 'Hoàn thành với être ở imparfait: Au début, j’___ un peu triste.'), ['étais'], L('A state at the beginning: j’étais triste.', 'Trạng thái lúc đầu: j’étais triste.'), { frame: 'Au début, j’___ un peu triste.' }),
        mcq('w16d04-g-e4', 'grammar', 'pc-imparfait', L('Il pleuvait. Soudain, le soleil …', 'Il pleuvait. Soudain, le soleil …'), ['revenait', 'revient', 'est revenu'], 2, L('soudain + a change: le soleil est revenu.', 'soudain + một thay đổi: le soleil est revenu.')),
        text('w16d04-g-e5', 'grammar', 'pc-imparfait', L('Complete with être in the imparfait: Mes valises ___ très lourdes.', 'Hoàn thành với être ở imparfait: Mes valises ___ très lourdes.'), ['étaient'], L('Description: elles étaient lourdes.', 'Miêu tả: elles étaient lourdes.'), { frame: 'Mes valises ___ très lourdes.' }),
        mcq('w16d04-g-e6', 'grammar', 'narration', L('Which word starts the end of a story?', 'Từ nào mở đầu phần kết của câu chuyện?'), ['À la fin', 'Au début', 'Pendant que'], 0, L('à la fin = at the end.', 'à la fin = vào lúc cuối.')),
        order('w16d04-g-e7', 'grammar', 'pc-imparfait', L('Put the words in order: “When I heard the noise, I got scared.”', 'Sắp xếp các từ: “Khi nghe tiếng động, tôi hết hồn.”'),
          ['Quand', 'j’ai', 'entendu', 'le', 'bruit', 'j’ai', 'eu', 'peur'], L('Two events, one after the other: both in the passé composé.', 'Hai sự việc nối tiếp nhau: cả hai ở passé composé.'), ['peur', 'j’ai', 'le', 'entendu', 'Quand', 'eu', 'bruit', 'j’ai'], { alts: [['J’ai', 'eu', 'peur', 'quand', 'j’ai', 'entendu', 'le', 'bruit']] }),
        mcq('w16d04-g-e8', 'grammar', 'pc-imparfait', L('J’… été très surprise quand j’ai ouvert la porte. (a sudden reaction)', 'J’… été très surprise quand j’ai ouvert la porte. (một phản ứng đột ngột)'), ['suis', 'ai', 'es'], 1, L('être forms its passé composé with avoir: j’ai été.', 'être tạo passé composé với avoir: j’ai été.')),
      ],
    },
    {
      id: 'w16d04-read', type: 'reading', skill: 'reading', minutes: { 45: 6, 60: 8 }, outcomes: ['o-write-story'],
      title: L('A model story: Linh’s first day in Lyon', 'Bài mẫu: ngày đầu tiên của Linh ở Lyon'),
      steps: [
        { id: 'w16d04-r-model', kind: 'reading', heading: L('Mon premier jour à Lyon', 'Mon premier jour à Lyon'), words: 118, origin: 'original',
          intro: L('For homework, Mme Dubois asked for “an unforgettable day”. Linh wrote about her arrival in October.', 'Bài tập về nhà của cô Dubois là “một ngày không thể quên”. Linh viết về ngày cô đến Lyon hồi tháng mười.'),
          paras: [
            'Je suis arrivée à l’aéroport de Lyon un matin d’octobre. Il pleuvait, il faisait gris, et j’étais très fatiguée après le long voyage. J’étais un peu triste aussi : ma famille était loin.',
            'J’ai pris un taxi avec mes deux valises. Dans la rue, tout le monde parlait très vite — j’ai été surprise ! À ce moment-là, je parlais très peu français.',
            'Mais quand j’ai ouvert la porte, j’ai tout de suite aimé mon petit studio et sa grande fenêtre. Le soir, j’ai téléphoné à ma mère et j’ai pleuré un peu.',
            'Le lendemain, le soleil est revenu. C’était le début de ma vie à Lyon — une journée inoubliable.'],
          annotations: {} },
        mcq('w16d04-r-q1', 'reading', 'pc-imparfait', L('« Il pleuvait, il faisait gris » — why the imparfait?', '« Il pleuvait, il faisait gris » — vì sao dùng imparfait?'), ['It is the scene of the story', 'It is a sudden event', 'It is a habit'], 0, L('The weather: the background of the day.', 'Thời tiết: bối cảnh của ngày hôm đó.'), { optionsVi: ['Đó là khung cảnh của câu chuyện', 'Đó là một sự việc đột ngột', 'Đó là một thói quen'] }),
        mcq('w16d04-r-q2', 'reading', 'pc-imparfait', L('« J’ai été surprise » tells us…', '« J’ai été surprise » cho ta biết…'), ['a lasting state', 'a reaction at that moment', 'a habit'], 1, L('Hearing fast French surprised her at that moment.', 'Tiếng Pháp nói nhanh làm cô ấy ngạc nhiên vào lúc đó.'), { optionsVi: ['một trạng thái kéo dài', 'một phản ứng vào lúc đó', 'một thói quen'] }),
        mcq('w16d04-r-q3', 'reading', 'narration', L('How does the story end?', 'Câu chuyện kết thúc thế nào?'), ['Linh went back to Hanoi', 'Linh lost her suitcases', 'The sun came back the next day'], 2, L('Le lendemain, le soleil est revenu.', 'Le lendemain, le soleil est revenu.'), { optionsVi: ['Linh quay về Hà Nội', 'Linh mất va li', 'Hôm sau mặt trời trở lại'] }),
      ],
    },
    {
      id: 'w16d04-write', type: 'production', skill: 'writing', minutes: { 45: 14, 60: 18 }, outcomes: ['o-write-story'],
      title: L('Writing: an unforgettable day', 'Viết: một ngày không thể quên'),
      steps: [
        info('w16d04-w-plan', L('Plan your story', 'Lên dàn ý cho câu chuyện'), [
          { t: 'table', head: [L('Part', 'Phần'), L('Useful French', 'Tiếng Pháp hữu ích')], rows: [
            [L('The scene: when, where, how you felt', 'Khung cảnh: khi nào, ở đâu, cảm xúc'), 'C’était en… Il faisait… J’étais… J’avais…'],
            [L('The events, in order', 'Các sự việc, theo thứ tự'), 'D’abord… Puis… À ce moment-là… Soudain…'],
            [L('A reaction', 'Một phản ứng'), 'J’ai eu peur… / J’ai été surpris(e)…'],
            [L('The end', 'Kết thúc'), 'À la fin… / Le lendemain… Heureusement…']] },
        ]),
        { id: 'w16d04-w1', kind: 'write', skill: 'writing',
          prompt: L('Write about an unforgettable day (70–90 words): a first day somewhere, a trip, a party. Set the scene in the imparfait, tell two or three events in the passé composé, give one reaction (j’ai eu peur / j’ai été surpris(e)), and end the story.', 'Viết về một ngày không thể quên (70–90 từ): ngày đầu tiên ở một nơi, một chuyến đi, một bữa tiệc. Dựng khung cảnh ở imparfait, kể hai ba sự việc ở passé composé, nêu một phản ứng (j’ai eu peur / j’ai été surpris(e)), và kết thúc câu chuyện.'),
          model: 'C’était en septembre : mon premier jour de travail. Il faisait très chaud et j’avais un peu peur. D’abord, je n’ai pas trouvé le bureau ! Un collègue très gentil a cherché avec moi. À ce moment-là, j’ai été surpris : tout le monde attendait avec un café pour moi. À la fin de la journée, j’étais fatigué mais très content. Le soir, j’ai téléphoné à mes parents pour tout raconter.',
          hints: [{ re: '(?<![a-zà-ÿœ])(c[’\']était|il faisait|j[’\']?étais|j[’\']avais)(?![a-zà-ÿœ])', label: L('The scene in the imparfait.', 'Đã có khung cảnh ở imparfait.'), miss: L('Set the scene: C’était en… Il faisait… J’étais…', 'Dựng khung cảnh: C’était en… Il faisait… J’étais…') },
            { re: "(?<![a-zà-ÿœ])(ai|as|a|avons|avez|ont|suis|es|est|sommes|êtes|sont) [a-zà-ÿœ]+(é|u|i|t)(e|es|s)?(?![a-zà-ÿœ])", label: L('Events in the passé composé.', 'Đã có sự việc ở passé composé.'), miss: L('Tell the events: d’abord, j’ai…', 'Kể các sự việc: d’abord, j’ai…') },
            { re: "(?<![a-zà-ÿœ])(j[’\']ai eu|j[’\']ai été)(?![a-zà-ÿœ])", label: L('A reaction (j’ai eu / j’ai été).', 'Đã có phản ứng (j’ai eu / j’ai été).'), miss: L('Add a reaction: j’ai eu peur, j’ai été surpris(e)…', 'Thêm một phản ứng: j’ai eu peur, j’ai été surpris(e)…') },
            { re: '(?<![a-zà-ÿœ])(à la fin|le lendemain|heureusement|enfin)(?![a-zà-ÿœ])', label: L('An ending.', 'Đã có kết thúc.'), miss: L('End the story: à la fin…, le lendemain…', 'Kết thúc câu chuyện: à la fin…, le lendemain…') }],
          checklist: [L('Scene: imparfait. Events: passé composé.', 'Khung cảnh: imparfait. Sự việc: passé composé.'), L('One reaction: j’ai eu peur / j’ai été surpris(e).', 'Một phản ứng: j’ai eu peur / j’ai été surpris(e).'), L('70 to 90 words.', 'Từ 70 đến 90 từ.')] },
      ],
    },
    {
      id: 'w16d04-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 6, 60: 9 }, outcomes: ['o-states-changes'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        mcq('w16d04-c1', 'grammar', 'pc-imparfait', L('Pendant le film, j’… peur tout le temps. (a lasting state, in the background)', 'Pendant le film, j’… peur tout le temps. (trạng thái kéo dài, làm bối cảnh)'), ['ai eu', 'avais'], 1, L('tout le temps = the whole time: a state, imparfait.', 'tout le temps = suốt thời gian đó: trạng thái, imparfait.')),
        text('w16d04-c2', 'grammar', 'pc-imparfait', L('Complete with pleurer in the passé composé: Le soir, j’___ un peu.', 'Hoàn thành với pleurer ở passé composé: Le soir, j’___ un peu.'), ['ai pleuré'], L('One event that evening: j’ai pleuré.', 'Một sự việc tối hôm đó: j’ai pleuré.'), { frame: 'Le soir, j’___ un peu.' }),
        mcq('w16d04-c3', 'grammar', 'imparfait', L('Review from week 15: Quand j’étais petite, tous les étés, nous … à la mer.', 'Ôn tuần 15: Quand j’étais petite, tous les étés, nous … à la mer.'), ['allions', 'sommes allés', 'allons'], 0, L('A yearly habit: imparfait, nous allions.', 'Thói quen hằng năm: imparfait, nous allions.')),
      ],
    },
  ],
};

day.provenance.created = '2026-11-30';

day.provenance.created = '2026-11-30';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-11-30', by: 'Claude (AI acting as French teacher) + automated QA', notes: "A reading question quoted le ciel était gris although the text says il faisait gris; aligned. The model repeated studio/chambre oddly; rewritten (a studio is one room). The j'ai été surprise exercise accepted j'étais as correct French, so it now tests the auxiliary (j'ai été, not je suis été). Linh's arrival story matches her established October arrival and bright studio." };

require('./_culture')(day);
module.exports = day;
