// Week 15 · Day 3 — Describing the past: c’était, il y avait, il faisait; reading childhood memories. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-port', fr: 'port', pos: 'noun', gender: 'm', article: 'le', plural: 'ports', ipa: 'pɔʁ', en: 'harbour, port', vi: 'cảng',
    ex: { fr: 'Le Vieux-Port est au cœur de Marseille.', en: 'The Old Port is at the heart of Marseille.', vi: 'Cảng Cũ nằm ở trung tâm Marseille.' }, note: L('The final t is silent: [pɔʁ].', 'Chữ t cuối câm: [pɔʁ].') },
  { id: 'v-quai', fr: 'quai', pos: 'noun', gender: 'm', article: 'le', plural: 'quais', ipa: 'kɛ', en: 'quay, waterfront; platform', vi: 'bến, kè; sân ga',
    ex: { fr: 'Les pêcheurs vendaient le poisson sur le quai.', en: 'The fishermen sold fish on the quay.', vi: 'Những người đánh cá bán cá trên bến.' }, note: L('In a station, le quai is the platform you stand on; la voie (week 12) is the track.', 'Ở nhà ga, le quai là sân ga nơi bạn đứng; la voie (tuần 12) là đường ray.') },
  { id: 'v-moto', fr: 'moto', pos: 'noun', gender: 'f', article: 'la', plural: 'motos', ipa: 'mɔ.to', en: 'motorbike', vi: 'xe máy',
    ex: { fr: 'À Hanoï, il y a beaucoup de motos.', en: 'In Hanoi there are a lot of motorbikes.', vi: 'Ở Hà Nội có rất nhiều xe máy.' }, note: L('Short for motocyclette; feminine. à moto or en moto.', 'Dạng ngắn của motocyclette; giống cái. à moto hoặc en moto.') },
  { id: 'v-sentir', fr: 'sentir', pos: 'verb', ipa: 'sɑ̃.tiʁ', en: 'to smell; to feel', vi: 'ngửi thấy; có mùi; cảm thấy',
    conj: L('je sens, tu sens, il/elle/on sent, nous sentons, vous sentez, ils/elles sentent — imparfait: ça sentait', 'je sens, tu sens, il/elle/on sent, nous sentons, vous sentez, ils/elles sentent — imparfait: ça sentait'),
    ex: { fr: 'Ça sentait la mer et le poisson.', en: 'It smelled of the sea and fish.', vi: 'Có mùi biển và mùi cá.' }, note: L('ça sent bon = it smells good; ça sent + le / la… = it smells of…', 'ça sent bon = thơm; ça sent + le / la… = có mùi…') },
  { id: 'v-odeur', fr: 'odeur', pos: 'noun', gender: 'f', article: 'l’', plural: 'odeurs', ipa: 'ɔ.dœʁ', en: 'smell', vi: 'mùi',
    ex: { fr: 'J’adore l’odeur du pain chaud.', en: 'I love the smell of warm bread.', vi: 'Tôi rất thích mùi bánh mì nóng.' }, note: L('Feminine, although many nouns in -eur are masculine (le bonheur).', 'Giống cái, dù nhiều danh từ đuôi -eur là giống đực (le bonheur).') },
  { id: 'v-bruit', fr: 'bruit', pos: 'noun', gender: 'm', article: 'le', plural: 'bruits', ipa: 'bʁɥi', en: 'noise', vi: 'tiếng ồn',
    ex: { fr: 'Il y avait beaucoup de bruit dans la rue.', en: 'There was a lot of noise in the street.', vi: 'Ngoài đường rất ồn.' }, note: L('The adjective: bruyant (week 9).', 'Tính từ: bruyant (tuần 9).') },
  { id: 'v-audessus', fr: 'au-dessus de', pos: 'preposition', ipa: 'o.d(ə).sy də', en: 'above, over', vi: 'phía trên',
    ex: { fr: 'Nous habitions au-dessus du restaurant.', en: 'We lived above the restaurant.', vi: 'Chúng tôi sống ở tầng trên nhà hàng.' }, note: L('The opposite: au-dessous de (below). de + le = du (week 9).', 'Ngược lại: au-dessous de (phía dưới). de + le = du (tuần 9).') },
  { id: 'v-chaleur', fr: 'chaleur', pos: 'noun', gender: 'f', article: 'la', plural: 'chaleurs', ipa: 'ʃa.lœʁ', en: 'heat', vi: 'cái nóng',
    ex: { fr: 'En été, la chaleur était terrible.', en: 'In summer the heat was terrible.', vi: 'Mùa hè, trời nóng khủng khiếp.' }, note: L('From chaud (week 11): il fait chaud.', 'Từ chaud (tuần 11): il fait chaud.') },
];

const day = {
  ...meta(15, 3, 'a2', L('How it was: describing the past', 'Ngày ấy thế nào: miêu tả quá khứ')),
  prerequisites: ['fr-a2-w15-d02'],
  outcomes: [
    { id: 'o-describe-past', ...L('Describe places and people in the past: c’était, il y avait, il faisait, ça sentait.', 'Miêu tả nơi chốn và con người trong quá khứ: c’était, il y avait, il faisait, ça sentait.') },
    { id: 'o-read-memories', ...L('Read a personal text about childhood and find the descriptions and the habits.', 'Đọc một văn bản cá nhân về tuổi thơ và tìm các đoạn miêu tả và thói quen.') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w15d03-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 6, 60: 8 }, outcomes: ['o-describe-past'],
      title: L('New words: places, smells and sounds', 'Từ mới: nơi chốn, mùi và âm thanh'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w15d03-v-match', 'vocabulary', 'childhood', L('Match each word with its meaning.', 'Nối mỗi từ với nghĩa của nó.'),
          [['le port', L('the harbour', 'cảng')], ['la moto', L('the motorbike', 'xe máy')], ['l’odeur', L('the smell', 'mùi')],
           ['le bruit', L('the noise', 'tiếng ồn')], ['la chaleur', L('the heat', 'cái nóng')], ['au-dessus de', L('above', 'phía trên')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w15d03-v-e1', 'vocabulary', 'childhood', L('At the station, you wait for the train on…', 'Ở nhà ga, bạn đợi tàu trên…'), ['la voie', 'le quai', 'le port'], 1, L('le quai = the platform; la voie = the track.', 'le quai = sân ga; la voie = đường ray.')),
      ],
    },
    {
      id: 'w15d03-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 8, 60: 10 }, outcomes: ['o-describe-past'],
      title: L('Grammar: the imparfait for descriptions', 'Ngữ pháp: imparfait để miêu tả'),
      grammarTopic: { id: 'g-imparfait-description', level: 'a2', title: L('The imparfait for description: c’était, il y avait, il faisait', 'Imparfait để miêu tả: c’était, il y avait, il faisait') },
      steps: [
        info('w15d03-g-i1', L('Painting a picture of the past', 'Vẽ lại bức tranh quá khứ'), [
          { t: 'objective', text: L('By the end of this lesson you can describe a place you knew as a child: what it looked like, smelled like, sounded like.', 'Cuối bài, bạn có thể miêu tả một nơi bạn biết hồi nhỏ: trông thế nào, có mùi gì, có âm thanh gì.') },
          { t: 'table', head: [L('Present (description)', 'Hiện tại (miêu tả)'), L('Imparfait', 'Imparfait'), L('Meaning', 'Nghĩa')], rows: [
            ['c’est', 'c’était', L('it was', 'đó là, (nó) thì')], ['il y a', 'il y avait', L('there was / there were', 'có')],
            ['il fait chaud', 'il faisait chaud', L('it was hot', 'trời nóng')], ['ça sent bon', 'ça sentait bon', L('it smelled good', 'thơm')],
            ['j’ai dix ans', 'j’avais dix ans', L('I was ten', 'tôi mười tuổi')]] },
          { t: 'tip', text: L('These five phrases do most of the work in any description of the past. Notice age: “I was ten” = j’avais dix ans (avoir, not être).', 'Năm cụm này đảm nhận phần lớn việc miêu tả quá khứ. Chú ý tuổi: “I was ten” = j’avais dix ans (avoir, không phải être).') },
          { t: 'mistakes', rows: [
            ['Il y a eu beaucoup de motos à Hanoï.', 'Il y avait beaucoup de motos à Hanoï.', L('A description of how it was: imparfait.', 'Miêu tả ngày ấy như thế nào: imparfait.')],
            ['J’étais dix ans.', 'J’avais dix ans.', L('Age: avoir.', 'Tuổi: avoir.')]] },
        ]),
        mcq('w15d03-g-e1', 'grammar', 'imparfait', L('Autrefois, … un cinéma dans notre rue.', 'Autrefois, … un cinéma dans notre rue.'), ['il y avait', 'il y a eu', 'il y a'], 0, L('Description of the past: il y avait.', 'Miêu tả quá khứ: il y avait.')),
        text('w15d03-g-e2', 'grammar', 'imparfait', L('Put in the past: Il fait très chaud. → Il ___ très chaud.', 'Chuyển sang quá khứ: Il fait très chaud. → Il ___ très chaud.'), ['faisait'], L('faire → faisait.', 'faire → faisait.'), { frame: 'Il ___ très chaud.' }),
        mcq('w15d03-g-e3', 'grammar', 'imparfait', L('Quand j’… dix ans, j’habitais à Hué.', 'Quand j’… dix ans, j’habitais à Hué.'), ['étais', 'avais', 'ai eu'], 1, L('Age: avoir → j’avais dix ans.', 'Tuổi: avoir → j’avais dix ans.')),
        text('w15d03-g-e3b', 'grammar', 'imparfait', L('Translate: “It smelled of bread.”', 'Dịch: “Có mùi bánh mì.”'), ['Ça sentait le pain.', 'Ça sentait le pain'], L('ça sentait + le / la…', 'ça sentait + le / la…')),
        mcq('w15d03-g-e4', 'grammar', 'imparfait', L('Describing your childhood home: C’… une petite maison, au-dessus du restaurant.', 'Miêu tả ngôi nhà thời thơ ấu của bạn: C’… une petite maison, au-dessus du restaurant.'), ['est', 'a été', 'était'], 2, L('Description: c’était.', 'Miêu tả: c’était.')),
      ],
    },
    {
      id: 'w15d03-read', type: 'reading', skill: 'reading', minutes: { 45: 18, 60: 24 }, outcomes: ['o-read-memories', 'o-describe-past'],
      title: L('Reading: two childhoods, two cities', 'Đọc: hai tuổi thơ, hai thành phố'),
      steps: [
        info('w15d03-r-i1', L('Reading strategy: sort the sentences', 'Chiến lược đọc: phân loại các câu'), [
          { t: 'p', text: L('In a memory text, sentences with c’était, il y avait, il faisait describe the scene; verbs with time words (le dimanche, le matin, tous les étés) give habits. Find both, and you have the picture.', 'Trong văn bản kể kỷ niệm, các câu có c’était, il y avait, il faisait miêu tả khung cảnh; động từ đi với từ chỉ thời gian (le dimanche, le matin, tous les étés) nói về thói quen. Tìm được cả hai, bạn sẽ có bức tranh toàn cảnh.') },
        ]),
        { id: 'w15d03-r-t1', kind: 'reading', heading: L('Le blog de Karim : mon Marseille', 'Le blog de Karim : mon Marseille'), words: 87, origin: 'original',
          paras: [
            'Quand j’étais petit, nous habitions au-dessus du restaurant de mes parents, près du Vieux-Port. C’était un appartement bruyant, mais j’adorais ça.',
            'Le matin, il y avait {{le marché aux poissons|a-marche}} sur le quai, et ça sentait la mer. Mon père cuisinait toute la journée, et ma mère parlait avec tous les clients.',
            'Quand j’avais dix ans, mes sœurs étaient des bébés. Le dimanche, nous allions à la plage, et l’été, il faisait très chaud. Aujourd’hui, à Lyon, la mer me manque !'],
          annotations: {
            'a-marche': { fr: 'le marché aux poissons', en: 'the fish market', vi: 'chợ cá', note: L('bruyant = noisy (week 9).', 'bruyant = ồn ào (tuần 9).') } } },
        mcq('w15d03-r-q1', 'reading', 'imparfait', L('Where did Karim live as a child?', 'Hồi nhỏ Karim sống ở đâu?'), ['Above his parents’ restaurant', 'Near the beach, in a house', 'In Lyon'], 0, L('nous habitions au-dessus du restaurant de mes parents.', 'nous habitions au-dessus du restaurant de mes parents.'), { optionsVi: ['Ở tầng trên nhà hàng của bố mẹ', 'Gần bãi biển, trong một ngôi nhà', 'Ở Lyon'] }),
        mcq('w15d03-r-q2', 'reading', 'imparfait', L('What was there on the quay in the morning?', 'Buổi sáng trên bến có gì?'), ['A fish market', 'A train', 'A flower market'], 0, L('il y avait le marché aux poissons sur le quai.', 'il y avait le marché aux poissons sur le quai.'), { optionsVi: ['Một chợ cá', 'Một chuyến tàu', 'Một chợ hoa'] }),
        mcq('w15d03-r-q3', 'reading', 'imparfait', L('How old were his sisters when Karim was ten?', 'Khi Karim mười tuổi, các em gái anh ấy bao nhiêu tuổi?'), ['Ten', 'They were babies', 'Eighteen'], 1, L('mes sœurs étaient des bébés.', 'mes sœurs étaient des bébés.'), { optionsVi: ['Mười tuổi', 'Còn là em bé', 'Mười tám tuổi'] }),
        mcq('w15d03-r-q4', 'reading', 'childhood', L('“La mer me manque” means…', '“La mer me manque” nghĩa là…'), ['He misses the sea.', 'He doesn’t like the sea.', 'He is going to the sea.'], 0, L('manquer à quelqu’un = to be missed by someone: la mer me manque = I miss the sea.', 'manquer à quelqu’un = ai đó nhớ (cái gì): la mer me manque = tôi nhớ biển.'), { optionsVi: ['Anh ấy nhớ biển.', 'Anh ấy không thích biển.', 'Anh ấy sắp đi biển.'] }),
        { id: 'w15d03-r-t2', kind: 'reading', heading: L('Hanoï, quand j’étais enfant', 'Hanoï, quand j’étais enfant'), words: 80, origin: 'original',
          paras: [
            'Notre maison était {{étroite et haute|a-etroite}}, dans une petite rue du vieux quartier. Il y avait toujours du bruit : les motos, {{les marchands|a-marchands}}, les voisins.',
            'En été, la chaleur était terrible, alors le soir, toute la famille mangeait devant la maison. Ma grand-mère préparait des nems et ça sentait bon dans toute la rue.',
            'Mon petit frère Nam était un bébé. Je jouais avec lui tous les jours. Je ne regardais pas beaucoup la télévision : je lisais des {{bandes dessinées|a-bd}}.'],
          annotations: {
            'a-etroite': { fr: 'étroit(e) et haut(e)', en: 'narrow and tall', vi: 'hẹp và cao', note: L('le vieux quartier = the old quarter (vieux = old).', 'le vieux quartier = khu phố cổ (vieux = cũ, cổ).') },
            'a-marchands': { fr: 'un marchand / une marchande', en: 'a street seller, a trader', vi: 'người bán hàng', note: null },
            'a-bd': { fr: 'une bande dessinée (une BD)', en: 'a comic, a comic book', vi: 'truyện tranh', note: L('avec lui = with him.', 'avec lui = với em ấy.') } } },
        mcq('w15d03-r-q5', 'reading', 'imparfait', L('What was Linh’s house like?', 'Nhà của Linh trông thế nào?'), ['Big and quiet', 'Narrow and tall', 'Small and modern'], 1, L('Notre maison était étroite et haute.', 'Notre maison était étroite et haute.'), { optionsVi: ['To và yên tĩnh', 'Hẹp và cao', 'Nhỏ và hiện đại'] }),
        mcq('w15d03-r-q6', 'reading', 'imparfait', L('Why did the family eat outside in summer?', 'Tại sao mùa hè cả nhà ăn ở ngoài?'), ['Because of the heat', 'Because the house was too small', 'Because of the noise'], 0, L('la chaleur était terrible, alors… toute la famille mangeait devant la maison.', 'la chaleur était terrible, alors… toute la famille mangeait devant la maison.'), { optionsVi: ['Vì trời nóng', 'Vì nhà quá nhỏ', 'Vì tiếng ồn'] }),
        mcq('w15d03-r-q7', 'reading', 'imparfait', L('What did Linh read as a child?', 'Hồi nhỏ Linh đọc gì?'), ['Novels', 'Comics', 'Newspapers'], 1, L('je lisais des bandes dessinées.', 'je lisais des bandes dessinées.'), { optionsVi: ['Tiểu thuyết', 'Truyện tranh', 'Báo'] }),
      ],
    },
    {
      id: 'w15d03-write', type: 'production', skill: 'writing', minutes: { 45: 7, 60: 10 }, outcomes: ['o-describe-past'],
      title: L('Writing: a place from your childhood', 'Viết: một nơi trong tuổi thơ của bạn'),
      steps: [
        { id: 'w15d03-w1', kind: 'write', skill: 'writing',
          prompt: L('Describe a place from your childhood (40–60 words): your house, your street, your school or your grandparents’ home. Say what it was like, what there was, the weather, a smell or a sound.', 'Miêu tả một nơi trong tuổi thơ của bạn (40–60 từ): ngôi nhà, con phố, trường học hoặc nhà ông bà. Nói nơi đó thế nào, có gì, thời tiết, một mùi hay một âm thanh.'),
          model: 'Mes grands-parents habitaient à la campagne, dans un petit village près de Hué. C’était une vieille maison avec un grand jardin. Il y avait des poules et un chien. En été, il faisait très chaud, mais le soir, ça sentait les fleurs. J’adorais les vacances chez mes grands-parents !',
          hints: [{ re: '(?<![a-zà-ÿœ])(c[’\']était|il y avait|il faisait)(?![a-zà-ÿœ])', label: L('A description phrase.', 'Đã có cụm miêu tả.'), miss: L('Use c’était, il y avait or il faisait.', 'Dùng c’était, il y avait hoặc il faisait.') },
            { re: '(?<![a-zà-ÿœ])(?!(mais|jamais|français|anglais|vrais|frais)(?![a-zà-ÿœ]))[a-zéèêâîôç]+(ais|ait|ions|iez|aient)(?![a-zà-ÿœ])', label: L('The imparfait.', 'Đã có imparfait.'), miss: L('Use the imparfait throughout.', 'Dùng imparfait xuyên suốt.') }],
          checklist: [L('Description in the imparfait (not the passé composé).', 'Miêu tả bằng imparfait (không dùng passé composé).'), L('Age: j’avais… ans.', 'Tuổi: j’avais… ans.'), L('40 to 60 words.', 'Từ 40 đến 60 từ.')] },
      ],
    },
    {
      id: 'w15d03-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 6, 60: 8 }, outcomes: ['o-describe-past'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        match('w15d03-c1', 'grammar', 'imparfait', L('Match the present with the imparfait.', 'Nối thì hiện tại với imparfait.'),
          [['c’est', L('c’était', 'c’était')], ['il y a', L('il y avait', 'il y avait')], ['il fait', L('il faisait', 'il faisait')], ['ça sent', L('ça sentait', 'ça sentait')]],
          L('These four describe a scene in the past.', 'Bốn cụm này miêu tả khung cảnh trong quá khứ.')),
        text('w15d03-c2', 'grammar', 'imparfait', L('Complete with avoir: Quand elle ___ cinq ans, elle habitait à Madrid.', 'Hoàn thành với avoir: Quand elle ___ cinq ans, elle habitait à Madrid.'), ['avait'], L('Age: elle avait.', 'Tuổi: elle avait.'), { frame: 'Quand elle ___ cinq ans, elle habitait à Madrid.' }),
        mcq('w15d03-c3', 'vocabulary', 'childhood', L('“Il y avait beaucoup de bruit” means…', '“Il y avait beaucoup de bruit” nghĩa là…'), ['It was very noisy.', 'There were a lot of people.', 'It was very hot.'], 0, L('le bruit = noise.', 'le bruit = tiếng ồn.'), { optionsVi: ['Rất ồn ào.', 'Có rất nhiều người.', 'Trời rất nóng.'] }),
      ],
    },
  ],
};

day.provenance.created = '2026-11-30';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-11-30', by: 'Claude (AI acting as French teacher) + automated QA', notes: "A non-word distractor combination (est été) replaced. An object pronoun (je l’aidais, week 21) and chez eux replaced. Seven words annotated. Word counts corrected; answers rebalanced. Checked: c’était / il y avait / il faisait / ça sentait / j’avais … ans, the Vieux-Port fish market, Hanoi’s narrow tall houses in the old quarter." };

require('./_culture')(day);
module.exports = day;
