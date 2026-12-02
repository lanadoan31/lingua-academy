// Week 26 · Day 4 — Grammar and writing: shaping a whole narrative; the 150-word contest story. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-personnage', fr: 'personnage', pos: 'noun', gender: 'm', article: 'le', plural: 'personnages', ipa: 'pɛʁ.sɔ.naʒ', en: 'character (in a story)', vi: 'nhân vật',
    ex: { fr: 'Le personnage principal de mon histoire, c’est ma grand-mère.', en: 'The main character of my story is my grandmother.', vi: 'Nhân vật chính trong câu chuyện của tôi là bà tôi.' }, note: L('principal / principale = main.', 'principal / principale = chính.') },
  { id: 'v-lecteur', fr: 'lecteur / lectrice', pos: 'noun', gender: 'm', article: 'le', plural: 'lecteurs', ipa: 'lɛk.tœʁ', en: 'reader', vi: 'người đọc',
    ex: { fr: 'Pense à ton lecteur : il n’était pas là !', en: 'Think of your reader: they were not there!', vi: 'Hãy nghĩ đến người đọc: họ đâu có ở đó!' }, note: L('From lire, like écrivain from écrire.', 'Từ lire, như écrivain từ écrire.') },
  { id: 'v-phrase', fr: 'phrase', pos: 'noun', gender: 'f', article: 'la', plural: 'phrases', ipa: 'fʁaz', en: 'sentence', vi: 'câu (văn)',
    ex: { fr: 'La première phrase doit ouvrir une porte.', en: 'The first sentence must open a door.', vi: 'Câu đầu tiên phải mở ra một cánh cửa.' }, note: L('You have heard laisse-moi finir ma phrase since week 25.', 'Bạn đã nghe laisse-moi finir ma phrase từ tuần 25.') },
  { id: 'v-paragraphe', fr: 'paragraphe', pos: 'noun', gender: 'm', article: 'le', plural: 'paragraphes', ipa: 'pa.ʁa.ɡʁaf', en: 'paragraph', vi: 'đoạn văn',
    ex: { fr: 'Un paragraphe = une étape de l’histoire.', en: 'One paragraph = one step of the story.', vi: 'Một đoạn văn = một chặng của câu chuyện.' }, note: L('une étape = a step, a stage.', 'une étape = một chặng, một bước.') },
  { id: 'v-imaginer', fr: 'imaginer', pos: 'verb', ipa: 'i.ma.ʒi.ne', en: 'to imagine', vi: 'tưởng tượng',
    ex: { fr: 'Imagine la scène : minuit, un couloir noir…', en: 'Imagine the scene: midnight, a dark hallway…', vi: 'Hãy tưởng tượng cảnh này: nửa đêm, một hành lang tối…' }, note: null },
  { id: 'v-memoire', fr: 'mémoire', pos: 'noun', gender: 'f', article: 'la', plural: 'mémoires', ipa: 'me.mwaʁ', en: 'memory (the faculty)', vi: 'trí nhớ',
    ex: { fr: 'Ma mémoire garde les détails étranges.', en: 'My memory keeps the strange details.', vi: 'Trí nhớ của tôi giữ lại những chi tiết kỳ lạ.' }, note: L('le souvenir (week 14) is one memory; la mémoire is the whole library.', 'le souvenir (tuần 14) là một ký ức; la mémoire là cả thư viện.') },
  { id: 'v-milieu', fr: 'milieu', pos: 'noun', gender: 'm', article: 'le', plural: 'milieux', ipa: 'mi.ljø', en: 'middle', vi: 'phần giữa',
    ex: { fr: 'Au milieu de l’histoire, tout change.', en: 'In the middle of the story, everything changes.', vi: 'Ở giữa câu chuyện, mọi thứ thay đổi.' }, note: L('au milieu de = in the middle of.', 'au milieu de = ở giữa.') },
  { id: 'v-larme', fr: 'larme', pos: 'noun', gender: 'f', article: 'la', plural: 'larmes', ipa: 'laʁm', en: 'tear', vi: 'giọt nước mắt',
    ex: { fr: 'Une bonne histoire peut donner des larmes — ou un grand rire.', en: 'A good story can bring tears — or a big laugh.', vi: 'Một câu chuyện hay có thể mang đến nước mắt — hoặc một trận cười lớn.' }, note: null },
];

const day = {
  ...meta(26, 4, 'b1', L('150 words: write your story', '150 từ: viết câu chuyện của bạn')),
  prerequisites: ['fr-b1-w26-d03'],
  outcomes: [
    { id: 'o-shape-story', ...L('Shape a narrative: opening scene, backstory door, events, resolution, last line.', 'Tạo hình một truyện kể: cảnh mở đầu, cánh cửa tiền truyện, các sự việc, hồi kết, câu cuối.') },
    { id: 'o-write-story', ...L('Write a complete 150-word true story with all three pasts — your contest entry.', 'Viết một truyện có thật 150 từ hoàn chỉnh với cả ba thì quá khứ — bài dự thi của bạn.') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w26d04-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 6, 60: 8 }, outcomes: ['o-shape-story'],
      title: L('New words: the writer’s desk', 'Từ mới: bàn viết của nhà văn'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w26d04-v-match', 'vocabulary', 'narration', L('Match each word with its meaning.', 'Nối mỗi từ với nghĩa của nó.'),
          [['le personnage', L('the character', 'nhân vật')], ['le lecteur', L('the reader', 'người đọc')], ['la phrase', L('the sentence', 'câu văn')],
           ['le paragraphe', L('the paragraph', 'đoạn văn')], ['la mémoire', L('the memory (faculty)', 'trí nhớ')], ['la larme', L('the tear', 'giọt nước mắt')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w26d04-v-e1', 'vocabulary', 'narration', L('Un souvenir vit dans la…', 'Một ký ức sống trong…'), ['mémoire', 'larme', 'phrase'], 0, L('la mémoire = the whole library of memories.', 'la mémoire = cả thư viện ký ức.')),
      ],
    },
    {
      id: 'w26d04-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 12, 60: 15 }, outcomes: ['o-shape-story'],
      title: L('Grammar: the shape of a story', 'Ngữ pháp: hình dáng của một câu chuyện'),
      grammarTopic: { id: 'g-narrative-shape', level: 'b1', title: L('Narrative structure with the three pasts', 'Cấu trúc truyện kể với ba thì quá khứ') },
      steps: [
        info('w26d04-g-i1', L('Five sentences every story needs', 'Năm câu mọi truyện kể cần có'), [
          { t: 'table', head: [L('Step', 'Chặng'), L('Tense', 'Thì'), L('Example', 'Ví dụ')], rows: [
            [L('the scene', 'khung cảnh'), 'imparfait', 'Ce matin-là, il pleuvait sur Lyon.'],
            [L('the backstory door', 'cánh cửa tiền truyện'), 'plus-que-parfait', 'Je n’avais jamais quitté mon pays.'],
            [L('the events', 'các sự việc'), 'passé composé', 'Soudain, on a frappé à la porte. J’ai ouvert.'],
            [L('the resolution', 'hồi kết'), 'passé composé + imparfait', 'C’était mon frère : il avait fait une surprise !'],
            [L('the last line', 'câu cuối'), L('your choice — often the present', 'tùy bạn — thường là hiện tại'), 'Depuis, je ferme ma porte à clé… ou pas.']] },
          { t: 'p', text: L('Time markers steer the reader: la veille and déjà open the pluperfect; soudain and puis push the events; depuis lands the ending in today. And one paragraph per step keeps 150 words easy to follow.', 'Các từ chỉ thời gian dẫn dắt người đọc: la veille và déjà mở plus-que-parfait; soudain và puis đẩy sự việc; depuis đưa cái kết về hôm nay. Và mỗi chặng một đoạn văn giúp 150 từ dễ theo dõi.') },
          { t: 'mistakes', rows: [
            ['Hier, j’avais mangé une pizza. (simple event)', 'Hier, j’ai mangé une pizza.', L('One single past event → passé composé; the pluperfect needs a later past to lean on.', 'Một sự việc quá khứ đơn lẻ → passé composé; plus-que-parfait cần một quá khứ muộn hơn để tựa vào.')],
            ['Soudain, il pleuvait.', 'Soudain, il a plu. / Soudain, la pluie est arrivée.', L('soudain launches events, not backgrounds.', 'soudain khởi động sự việc, không phải bối cảnh.')],
            ['Je suis arrivé après que je préparais…', 'J’étais prêt parce que j’avais tout préparé.', L('For “before the past”, reach for the pluperfect.', 'Cho “trước quá khứ”, hãy dùng plus-que-parfait.')]] },
        ]),
        mcq('w26d04-g-e1', 'grammar', 'narration', L('Pick the opening-scene tense: « Ce soir-là, la maison … vide. »', 'Chọn thì cho cảnh mở đầu: « Ce soir-là, la maison … vide. »'), ['a été', 'était', 'avait été'], 1, L('The scene → imparfait.', 'Khung cảnh → imparfait.')),
        mcq('w26d04-g-e2', 'grammar', 'narration', L('« Hier, j’… une pizza. » (one simple event)', '« Hier, j’… une pizza. » (một sự việc đơn lẻ)'), ['avais mangé', 'mangeais', 'ai mangé'], 2, L('A single event with no later anchor → passé composé.', 'Sự việc đơn lẻ không có mốc muộn hơn → passé composé.')),
        text('w26d04-g-e3', 'grammar', 'narration', L('Complete with quitter: Je n’___ jamais ___ mon pays avant 2026. (plus-que-parfait)', 'Hoàn thành với quitter: Je n’___ jamais ___ mon pays avant 2026. (plus-que-parfait)'), ['avais, quitté', 'avais…quitté'], L('je n’avais jamais quitté — the backstory.', 'je n’avais jamais quitté — tiền truyện.'), { frame: 'Je n’___ jamais ___ mon pays avant 2026.' }),
        mcq('w26d04-g-e4', 'grammar', 'narration', L('« Soudain, … » — what can follow?', '« Soudain, … » — điều gì có thể theo sau?'), ['le téléphone sonnait', 'le téléphone a sonné', 'le téléphone avait sonné'], 1, L('soudain + event → passé composé.', 'soudain + sự việc → passé composé.')),
        order('w26d04-g-e5', 'grammar', 'narration', L('Put the story steps in order.', 'Sắp xếp các chặng truyện theo thứ tự.'),
          ['Ce matin-là, il faisait froid.', 'La veille, j’avais perdu mes clés.', 'Soudain, mon voisin a frappé à la porte.', 'Il avait trouvé mes clés dans l’escalier !', 'Depuis, je dis bonjour à ce voisin tous les jours.'], L('Scene → backstory → event → resolution → today.', 'Khung cảnh → tiền truyện → sự việc → hồi kết → hôm nay.'), ['Soudain, mon voisin a frappé à la porte.', 'Depuis, je dis bonjour à ce voisin tous les jours.', 'Ce matin-là, il faisait froid.', 'Il avait trouvé mes clés dans l’escalier !', 'La veille, j’avais perdu mes clés.']),
        text('w26d04-g-e6', 'grammar', 'narration', L('Complete the last line with depuis: ___, je vérifie deux fois la porte du piano !', 'Hoàn thành câu cuối với depuis: ___, je vérifie deux fois la porte du piano !'), ['Depuis'], L('depuis lands the story in today.', 'depuis đưa câu chuyện về hôm nay.'), { frame: '___, je vérifie deux fois la porte du piano !' }),
      ],
    },
    {
      id: 'w26d04-read', type: 'reading', skill: 'reading', minutes: { 45: 7, 60: 9 }, outcomes: ['o-write-story'],
      title: L('A model entry: Linh’s story', 'Bài dự thi mẫu: câu chuyện của Linh'),
      steps: [
        { id: 'w26d04-r-model', kind: 'reading', heading: L('La petite fille de l’aéroport (par Linh) — 150 mots', 'La petite fille de l’aéroport (của Linh) — 150 từ'), words: 135, origin: 'original',
          intro: L('Linh’s contest entry: her own arrival, the story you have followed since week 16 — now with its backstory.', 'Bài dự thi của Linh: chính ngày cô ấy đến, câu chuyện bạn đã theo dõi từ tuần 16 — giờ có thêm tiền truyện.'),
          paras: [
            'Ce matin-là, il pleuvait sur Lyon. Je n’avais jamais {{quitté|a-quitter}} le Vietnam, et je voyageais seule pour la première fois : douze heures d’avion, deux valises, trois mots de français.',
            'À l’aéroport, j’ai cherché le bus. Les gens parlaient tellement vite ! Avant le départ, ma grand-mère m’avait dit : « Si tu as peur, pense à mon phở. » Alors, dans le taxi, j’ai pensé au phở — et j’ai pleuré un peu quand même.',
            'Le soir, dans mon studio, j’ai téléphoné à ma mère. Puis j’ai regardé la pluie par la grande fenêtre, et la ville a allumé ses lumières, une par une.',
            'Six mois plus tard, la petite fille de l’aéroport écrit cette histoire en français. Le lendemain de mon arrivée, le soleil était revenu.',
            'Il est resté.'],
          annotations: {
            'a-quitter': { fr: 'quitter', en: 'to leave (a place, a person)', vi: 'rời khỏi', note: null },
            'a-quand-meme': { fr: 'quand même', en: 'all the same, anyway', vi: 'dù sao thì vẫn', note: null } } },
        mcq('w26d04-r-q1', 'reading', 'narration', L('« Je n’avais jamais quitté le Vietnam » — this tells the reader…', '« Je n’avais jamais quitté le Vietnam » — câu này cho người đọc biết…'), ['what happened at the airport', 'her backstory before the journey', 'the ending'], 1, L('The pluperfect door: her whole life before.', 'Cánh cửa plus-que-parfait: cả cuộc đời cô ấy trước đó.'), { optionsVi: ['điều xảy ra ở sân bay', 'tiền truyện trước chuyến đi', 'cái kết'] }),
        mcq('w26d04-r-q2', 'reading', 'narration', L('What had the grandmother said before the departure?', 'Bà đã nói gì trước chuyến đi?'), ['Write to me every day', 'Take two suitcases', 'If you are afraid, think of my phở'], 2, L('ma grand-mère m’avait dit : « … pense à mon phở. »', 'ma grand-mère m’avait dit : « … pense à mon phở. »'), { optionsVi: ['Viết thư cho bà mỗi ngày', 'Mang hai va li', 'Nếu sợ, hãy nghĩ đến phở của bà'] }),
        mcq('w26d04-r-q3', 'reading', 'narration', L('Why is the two-word last paragraph strong?', 'Vì sao đoạn cuối hai từ lại mạnh?'), ['It is a question', 'It rhymes', 'It lands the story in a lasting present'], 2, L('« Il est resté » — the sun, and she, stayed.', '« Il est resté » — mặt trời, và cô ấy, đã ở lại.'), { optionsVi: ['Nó là một câu hỏi', 'Nó có vần', 'Nó đưa câu chuyện về một hiện tại bền lâu'] }),
      ],
    },
    {
      id: 'w26d04-write', type: 'production', skill: 'writing', minutes: { 45: 14, 60: 20 }, outcomes: ['o-write-story', 'o-shape-story'],
      title: L('Writing: your contest entry', 'Viết: bài dự thi của bạn'),
      steps: [
        info('w26d04-w-plan', L('Plan your five steps', 'Lên dàn ý năm chặng'), [
          { t: 'table', head: [L('Step', 'Chặng'), L('Your notes', 'Ghi chú của bạn')], rows: [
            [L('Title + scene (imparfait)', 'Tựa đề + khung cảnh (imparfait)'), 'Ce jour-là, …'],
            [L('Backstory (plus-que-parfait)', 'Tiền truyện (plus-que-parfait)'), 'La veille, … / Je n’avais jamais…'],
            [L('Events (passé composé)', 'Sự việc (passé composé)'), 'Soudain, … Puis…'],
            [L('Resolution', 'Hồi kết'), 'C’était… ! Il avait…'],
            [L('Last line (often present)', 'Câu cuối (thường ở hiện tại)'), 'Depuis, …']] },
        ]),
        { id: 'w26d04-w1', kind: 'write', skill: 'writing',
          prompt: L('Finish your contest story (yesterday’s opening + the rest; 150 words maximum, as the rules say): all three pasts, one true surprising detail, and a last line that lands in today. Then reread with the week-24 five questions.', 'Hoàn thành truyện dự thi của bạn (phần mở đầu hôm qua + phần còn lại; tối đa 150 từ, theo thể lệ): đủ ba thì quá khứ, một chi tiết thật gây bất ngờ, và câu cuối đưa về hôm nay. Sau đó đọc lại với năm câu hỏi của tuần 24.'),
          model: 'Le gâteau du dimanche. Ce dimanche-là, la cuisine sentait le chocolat, et tout le monde attendait mon célèbre gâteau. La veille, j’avais tout préparé : le chocolat, le sucre, les œufs. Soudain, au milieu du repas, ma tante a demandé : « Et le sucre ? Tu as mis le sucre ? » Silence. J’ai goûté… puis mon oncle a goûté. Personne ne parlait. J’avais oublié le sucre — moi qui avais tout préparé la veille ! Alors ma grand-mère s’est levée, a apporté le miel, et a dit : « Le miel, c’est meilleur. » Elle avait raison, comme toujours. Finalement, tout le monde a mangé le gâteau — deux fois, et ma tante a demandé « le secret du gâteau ». Depuis, dans ma famille, on fait le gâteau au miel — et moi, je goûte toujours avant le repas. Ma mémoire garde ce dimanche : une petite histoire, des grands rires.',
          hints: [{ re: "(?<![a-zà-ÿœ])(était|étaient|faisait|sentait|attendait|pleuvait)(?![a-zà-ÿœ])", label: L('A scene in the imparfait.', 'Đã có khung cảnh ở imparfait.'), miss: L('Open with the scene: Ce jour-là, il faisait…', 'Mở đầu bằng khung cảnh: Ce jour-là, il faisait…') },
            { re: "(?<![a-zà-ÿœ])(avais|avait|avions|aviez|avaient) [a-zéèêâîôç]+(é|u|i|t|s)(?![a-zà-ÿœ])|(?<![a-zà-ÿœ])(étais|était|étions|étiez|étaient) [a-zà-ÿœ]+(é|ée|és|ées)(?![a-zà-ÿœ])", label: L('A plus-que-parfait.', 'Đã có plus-que-parfait.'), miss: L('Open the backstory: la veille, j’avais…', 'Mở tiền truyện: la veille, j’avais…') },
            { re: '(?<![a-zà-ÿœ])(soudain|tout à coup|puis)(?![a-zà-ÿœ])', label: L('Events on the move.', 'Đã có sự việc chuyển động.'), miss: L('Push the events: soudain…, puis…', 'Đẩy sự việc: soudain…, puis…') },
            { re: '(?<![a-zà-ÿœ])depuis(?![a-zà-ÿœ])', label: L('A landing in today.', 'Đã có cú đáp về hôm nay.'), miss: L('Land the ending: depuis, …', 'Đáp cái kết: depuis, …') }],
          checklist: [L('150 words maximum — the rules!', 'Tối đa 150 từ — theo thể lệ!'), L('Scene, backstory, events, resolution, last line.', 'Khung cảnh, tiền truyện, sự việc, hồi kết, câu cuối.'), L('True details only — the best ones are true.', 'Chỉ chi tiết có thật — những chi tiết hay nhất là chi tiết thật.')] },
      ],
    },
    {
      id: 'w26d04-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 6, 60: 8 }, outcomes: ['o-shape-story'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        mcq('w26d04-c1', 'grammar', 'narration', L('Le début, le …, la fin.', 'Mở đầu, phần …, kết thúc.'), ['paragraphe', 'milieu', 'personnage'], 1, L('le milieu = the middle.', 'le milieu = phần giữa.')),
        text('w26d04-c2', 'grammar', 'narration', L('Complete with imaginer: Cher lecteur, ___ la scène : minuit, un couloir noir…', 'Hoàn thành với imaginer: Cher lecteur, ___ la scène : minuit, un couloir noir…'), ['imagine', 'imaginez'], L('Talk to your reader: imagine / imaginez.', 'Nói với người đọc: imagine / imaginez.'), { frame: 'Cher lecteur, ___ la scène : minuit, un couloir noir…' }),
        mcq('w26d04-c3', 'grammar', 'opinions', L('Review from week 25: À mon avis, les meilleurs détails…', 'Ôn tuần 25: À mon avis, les meilleurs détails…'), ['sont vrais', 'que sont vrais', 'étant vrais'], 0, L('à mon avis + a plain sentence.', 'à mon avis + một câu bình thường.')),
      ],
    },
  ],
};

day.provenance.created = '2026-12-01';

day.provenance.created = '2026-12-01';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-12-01', by: 'Claude (AI acting as French teacher) + automated QA', notes: "gants, sel, recette, reprendre (untaught) replaced in the model; answers rebalanced from 78%. Linh's model entry is her week-16 arrival retold with a pluperfect backstory — every detail (rain, taxi, two suitcases, fast speech, tears, next-day sun) checked against her file; venir de + infinitive (untaught) avoided." };

require('./_culture')(day);
module.exports = day;
