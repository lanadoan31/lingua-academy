// Week 23 · Day 5 — Speaking: describing and recommending with qui, que, où; the Vieux-Lyon tour for Yuki. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-recommander', fr: 'recommander', pos: 'verb', ipa: 'ʁə.kɔ.mɑ̃.de', en: 'to recommend', vi: 'giới thiệu, gợi ý',
    ex: { fr: 'Je te recommande ce petit café.', en: 'I recommend this little café to you.', vi: 'Tớ gợi ý cho cậu quán cà phê nhỏ này.' }, note: L('recommander quelque chose à quelqu’un — like conseiller (week 20).', 'recommander quelque chose à quelqu’un — như conseiller (tuần 20).') },
  { id: 'v-decrire', fr: 'décrire', pos: 'verb', ipa: 'de.kʁiʁ', en: 'to describe', vi: 'miêu tả',
    ex: { fr: 'Décris-moi le quartier où tu habites !', en: 'Describe the neighbourhood where you live!', vi: 'Hãy miêu tả cho tớ khu phố nơi cậu sống!' }, note: L('Like écrire (week 13): je décris, nous décrivons.', 'Chia như écrire (tuần 13): je décris, nous décrivons.') },
  { id: 'v-eglise', fr: 'église', pos: 'noun', gender: 'f', article: 'l’', plural: 'églises', ipa: 'e.ɡliz', en: 'church', vi: 'nhà thờ',
    ex: { fr: 'C’est une église qui a huit cents ans.', en: 'It’s a church that is eight hundred years old.', vi: 'Đó là nhà thờ đã tám trăm năm tuổi.' }, note: null },
  { id: 'v-batiment', fr: 'bâtiment', pos: 'noun', gender: 'm', article: 'le', plural: 'bâtiments', ipa: 'bɑ.ti.mɑ̃', en: 'building', vi: 'tòa nhà',
    ex: { fr: 'Bastien dessine des bâtiments — c’est son métier.', en: 'Bastien draws buildings — it’s his job.', vi: 'Bastien vẽ các tòa nhà — đó là nghề của cậu ấy.' }, note: null },
  { id: 'v-siecle', fr: 'siècle', pos: 'noun', gender: 'm', article: 'le', plural: 'siècles', ipa: 'sjɛkl', en: 'century', vi: 'thế kỷ',
    ex: { fr: 'Ces maisons ont cinq siècles.', en: 'These houses are five centuries old.', vi: 'Những ngôi nhà này đã năm thế kỷ tuổi.' }, note: null },
  { id: 'v-mur', fr: 'mur', pos: 'noun', gender: 'm', article: 'le', plural: 'murs', ipa: 'myʁ', en: 'wall', vi: 'bức tường',
    ex: { fr: 'Les murs du Vieux-Lyon sont roses et jaunes.', en: 'The walls of Old Lyon are pink and yellow.', vi: 'Những bức tường của khu Lyon cổ màu hồng và vàng.' }, note: null },
  { id: 'v-pierre', fr: 'pierre', pos: 'noun', gender: 'f', article: 'la', plural: 'pierres', ipa: 'pjɛʁ', en: 'stone', vi: 'đá, viên đá',
    ex: { fr: 'Chaque pierre raconte le passé.', en: 'Every stone tells the past.', vi: 'Mỗi viên đá kể về quá khứ.' }, note: null },
  { id: 'v-passe', fr: 'passé', pos: 'noun', gender: 'm', article: 'le', plural: 'passés', ipa: 'pɑ.se', en: 'the past', vi: 'quá khứ',
    ex: { fr: 'Ce quartier aime son passé.', en: 'This neighbourhood loves its past.', vi: 'Khu phố này yêu quá khứ của mình.' }, note: L('The same word as the tense: le passé composé.', 'Cùng từ với tên thì: le passé composé.') },
];

const day = {
  ...meta(23, 5, 'a2', L('The guide: show someone your city', 'Hướng dẫn viên: dẫn ai đó thăm thành phố của bạn')),
  prerequisites: ['fr-a2-w23-d04'],
  outcomes: [
    { id: 'o-guide', ...L('Guide and describe out loud: Voici le quartier où…, un bâtiment qui…, l’endroit que je préfère.', 'Hướng dẫn và miêu tả thành tiếng: Voici le quartier où…, un bâtiment qui…, l’endroit que je préfère.') },
    { id: 'o-recommend', ...L('Recommend with relatives: je te recommande un café qui…, un plat que…', 'Gợi ý với đại từ quan hệ: je te recommande un café qui…, un plat que…') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w23d05-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 6, 60: 8 }, outcomes: ['o-guide'],
      title: L('New words: old stones', 'Từ mới: những viên đá cổ'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w23d05-v-match', 'vocabulary', 'relatives', L('Match each word with its meaning.', 'Nối mỗi từ với nghĩa của nó.'),
          [['recommander', L('to recommend', 'gợi ý')], ['décrire', L('to describe', 'miêu tả')], ['l’église', L('the church', 'nhà thờ')],
           ['le bâtiment', L('the building', 'tòa nhà')], ['le siècle', L('the century', 'thế kỷ')], ['le mur', L('the wall', 'bức tường')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w23d05-v-e1', 'vocabulary', 'relatives', L('Cent ans = un…', 'Một trăm năm = một…'), ['siècle', 'passé', 'moment'], 0, L('un siècle = a hundred years.', 'un siècle = một trăm năm.')),
      ],
    },
    {
      id: 'w23d05-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 9, 60: 12 }, outcomes: ['o-recommend'],
      title: L('Grammar: the recommending machine', 'Ngữ pháp: cỗ máy gợi ý'),
      grammarTopic: { id: 'g-recommend-relatives', level: 'a2', title: L('Recommending with qui, que, où', 'Gợi ý với qui, que, où') },
      steps: [
        info('w23d05-g-i1', L('Three sentences every guide needs', 'Ba câu mọi hướng dẫn viên cần'), [
          { t: 'table', head: [L('To…', 'Để…'), L('Say…', 'Hãy nói…')], rows: [
            [L('present', 'giới thiệu'), 'Voici le quartier où je suis né. / C’est une église qui a huit siècles.'],
            [L('recommend', 'gợi ý'), 'Je te recommande un café qui fait le meilleur chocolat chaud. / un plat que tout le monde aime.'],
            [L('give your favourite', 'nêu món ruột'), 'L’endroit que je préfère, c’est… / C’est ici que je viens le dimanche.']] },
          { t: 'tip', text: L('Mix week 18 in: le quartier le plus ancien de la ville, l’église la plus célèbre… superlative + relative = a real guide’s sentence.', 'Trộn thêm tuần 18: le quartier le plus ancien de la ville, l’église la plus célèbre… so sánh nhất + đại từ quan hệ = câu nói của hướng dẫn viên thực thụ.') },
        ]),
        mcq('w23d05-g-e1', 'grammar', 'relatives', L('Je vous recommande le café … est au coin de la rue.', 'Tôi gợi ý quán cà phê … ở góc phố.'), ['que', 'qui', 'où'], 1, L('A verb follows → qui.', 'Theo sau là động từ → qui.')),
        text('w23d05-g-e2', 'grammar', 'relatives', L('Complete: Voici la place ___ les enfants jouent le dimanche.', 'Hoàn thành: Voici la place ___ les enfants jouent le dimanche.'), ['où'], L('They play THERE → où.', 'Họ chơi Ở ĐÓ → où.'), { frame: 'Voici la place ___ les enfants jouent le dimanche.' }),
        mcq('w23d05-g-e3', 'grammar', 'relatives', L('L’endroit … je préfère, c’est le pont la nuit.', 'Nơi … tôi thích nhất là cây cầu lúc đêm.'), ['qui', 'où', 'que'], 2, L('je (a subject) follows → que.', 'Theo sau là je (chủ ngữ) → que.')),
        text('w23d05-g-e4', 'grammar', 'relatives', L('Complete with décrire: Yuki ___ son quartier de Tokyo à Mei.', 'Hoàn thành với décrire: Yuki ___ son quartier de Tokyo à Mei.'), ['décrit'], L('décrire, like écrire: elle décrit.', 'décrire, như écrire: elle décrit.'), { frame: 'Yuki ___ son quartier de Tokyo à Mei.' }),
        mcq('w23d05-g-e5', 'grammar', 'comparisons', L('Le Vieux-Lyon est le quartier le … ancien de la ville.', 'Vieux-Lyon là khu phố … cổ nhất thành phố.'), ['très', 'plus', 'aussi'], 1, L('le plus ancien = the oldest (week 18).', 'le plus ancien = cổ nhất (tuần 18).')),
      ],
    },
    {
      id: 'w23d05-pron', type: 'pronunciation', skill: 'pronunciation', minutes: { 45: 8, 60: 10 }, outcomes: ['o-guide'],
      title: L('Pronunciation: one long ribbon', 'Phát âm: một dải lụa dài'),
      steps: [
        info('w23d05-p-i1', L('C’est‿un‿endroit où…', 'C’est‿un‿endroit où…'), [
          { t: 'p', text: L('Guides speak in ribbons: C’est‿un‿endroit [sɛ.tœ̃.nɑ̃.dʁwa], les‿habitants [le.za.bi.tɑ̃]; but huit siècles [ɥi.sjɛkl] — no liaison before a consonant, the t goes quiet. Link the words; the sentence walks like a visitor, without stopping.', 'Hướng dẫn viên nói thành dải: C’est‿un‿endroit [sɛ.tœ̃.nɑ̃.dʁwa], les‿habitants [le.za.bi.tɑ̃]; nhưng huit siècles [ɥi.sjɛkl] — không nối âm trước phụ âm, âm t im lặng. Hãy nối các từ; câu văn bước đi như một du khách, không dừng lại.') },
          { t: 'tip', text: L('Say the ladder: un endroit · c’est un endroit · c’est un endroit où on mange bien !', 'Đọc chuỗi: un endroit · c’est un endroit · c’est un endroit où on mange bien !') },
        ]),
        mcq('w23d05-p-e1', 'pronunciation', 'liaison', L('Listen. Do you hear the liaison in « les habitants »?', 'Nghe. Bạn có nghe nối âm trong « les habitants » không?'), ['Yes — [le.za]', 'No — [le a]'], 0, L('les‿habitants: the z glides in.', 'les‿habitants: âm z lướt vào.'), { audio: 'Les habitants du quartier se connaissent tous.', optionsVi: ['Có — [le.za]', 'Không — [le a]'] }),
        mcq('w23d05-p-e2', 'pronunciation', 'liaison', L('Listen. How many centuries?', 'Nghe. Bao nhiêu thế kỷ?'), ['Eight', 'Two', 'Ten'], 0, L('huit siècles [ɥi.sjɛkl].', 'huit siècles [ɥi.sjɛkl].'), { audio: 'Cette église a huit siècles.', optionsVi: ['Tám', 'Hai', 'Mười'] }),
        mcq('w23d05-p-e3', 'pronunciation', 'relatives', L('Listen. qui or qu’il?', 'Nghe. qui hay qu’il?'), ['un mur qui a cinq siècles', 'un mur qu’il a vu'], 0, L('[ki a]: qui + a (verb).', '[ki a]: qui + a (động từ).'), { audio: 'Regardez : un mur qui a cinq siècles !' }),
        dictation('w23d05-p-dict1', 'C’est un endroit où on mange très bien.', L('c’est‿un‿endroit où: one ribbon.', 'c’est‿un‿endroit où: một dải liền.')),
      ],
    },
    {
      id: 'w23d05-speak', type: 'speaking', skill: 'speaking', minutes: { 45: 15, 60: 20 }, outcomes: ['o-guide', 'o-recommend'],
      title: L('Speaking: the Vieux-Lyon tour', 'Nói: chuyến thăm Vieux-Lyon'),
      steps: [
        { id: 'w23d05-s-model', kind: 'dialogue', heading: L('Guide : Hugo', 'Hướng dẫn viên: Hugo'), context: L('Sunday 4 April. The Vieux-Lyon visit Mei proposed in week 20 finally happens — Hugo guides Yuki, Mei and Linh.', 'Chủ nhật, ngày 4 tháng tư. Chuyến thăm Vieux-Lyon mà Mei đề xuất ở tuần 20 cuối cùng cũng diễn ra — Hugo dẫn Yuki, Mei và Linh.'), lines: [
          { sp: 'Hugo', fr: 'Bienvenue dans le Vieux-Lyon ! C’est le quartier le plus ancien de la ville — un quartier que les touristes adorent, mais que les habitants connaissent mieux.', en: 'Welcome to Old Lyon! It’s the oldest neighbourhood in the city — a neighbourhood tourists love, but locals know better.', vi: 'Chào mừng đến Vieux-Lyon! Đây là khu phố cổ nhất thành phố — khu phố mà khách du lịch yêu thích, nhưng cư dân còn hiểu rõ hơn.' },
          { sp: 'Yuki', fr: 'Ces bâtiments sont très beaux ! Ils ont quel âge ?', en: 'These buildings are very beautiful! How old are they?', vi: 'Những tòa nhà này đẹp quá! Chúng bao nhiêu tuổi rồi?' },
          { sp: 'Hugo', fr: 'Beaucoup ont cinq siècles. Regardez ces murs roses et jaunes : chaque pierre raconte le passé.', en: 'Many are five centuries old. Look at these pink and yellow walls: every stone tells the past.', vi: 'Nhiều tòa đã năm thế kỷ tuổi. Nhìn những bức tường hồng và vàng này: mỗi viên đá kể về quá khứ.' },
          { sp: 'Hugo', fr: 'Et voici une {{traboule|a-traboule}} — un petit chemin qui passe sous les maisons. Avant, c’était le chemin que les habitants prenaient pour aller vite à la rivière.', en: 'And here is a traboule — a little path that passes under the houses. In the old days, it was the way locals took to get quickly to the river.', vi: 'Và đây là một traboule — lối đi nhỏ xuyên dưới những ngôi nhà. Ngày xưa, đó là con đường cư dân đi để ra sông cho nhanh.' },
          { sp: 'Yuki', fr: 'Au Japon aussi, il y a des petites rues qu’on ne trouve pas sur les cartes !', en: 'In Japan too, there are little streets you can’t find on the maps!', vi: 'Ở Nhật cũng có những con phố nhỏ không tìm thấy trên bản đồ!' },
          { sp: 'Hugo', fr: 'Dernière chose : l’église Saint-Jean, une église où Lyon fête ses grands moments depuis huit siècles.', en: 'Last thing: Saint-Jean, a church where Lyon has celebrated its big moments for eight centuries.', vi: 'Điều cuối cùng: nhà thờ Saint-Jean, nơi Lyon tổ chức những khoảnh khắc lớn suốt tám thế kỷ.' },
          { sp: 'Linh', fr: 'Et maintenant, je vous recommande l’endroit que je préfère ici : le petit café qui fait le meilleur chocolat chaud du quartier !', en: 'And now I recommend my favourite place here: the little café that makes the best hot chocolate in the neighbourhood!', vi: 'Và bây giờ tớ gợi ý nơi tớ thích nhất ở đây: quán cà phê nhỏ pha sô-cô-la nóng ngon nhất khu!' },
          { sp: 'Mei', fr: 'Tu vois, Yuki : à Lyon, chaque visite finit avec quelque chose à manger.', en: 'You see, Yuki: in Lyon, every visit ends with something to eat.', vi: 'Thấy chưa Yuki: ở Lyon, chuyến thăm nào cũng kết thúc bằng một món ăn.' }],
          glossary: [['une traboule', L('a covered passageway through buildings, typical of Lyon', 'lối đi có mái che xuyên qua các tòa nhà, đặc trưng của Lyon')], ['Saint-Jean', L('Lyon’s medieval cathedral', 'nhà thờ chính tòa thời trung cổ của Lyon')]] },
        mcq('w23d05-s-q1', 'listening', 'relatives', L('« Un quartier que les touristes adorent » — que replaces…', '« Un quartier que les touristes adorent » — que thay thế…'), ['the tourists', 'the neighbourhood', 'the locals'], 1, L('The tourists adore IT, the neighbourhood.', 'Khách du lịch yêu thích NÓ, khu phố.'), { optionsVi: ['khách du lịch', 'khu phố', 'cư dân'] }),
        mcq('w23d05-s-q2', 'listening', 'relatives', L('What was a traboule for, in the old days?', 'Ngày xưa traboule dùng để làm gì?'), ['Hiding from tourists', 'Getting quickly to the river', 'Selling stones'], 1, L('le chemin que les habitants prenaient pour aller vite à la rivière.', 'le chemin que les habitants prenaient pour aller vite à la rivière.'), { optionsVi: ['Trốn khách du lịch', 'Ra sông cho nhanh', 'Bán đá'] }),
        mcq('w23d05-s-q3', 'listening', 'relatives', L('What does Linh recommend?', 'Linh gợi ý gì?'), ['A view of the river', 'A bookshop', 'A café with the best hot chocolate'], 2, L('le petit café qui fait le meilleur chocolat chaud du quartier.', 'le petit café qui fait le meilleur chocolat chaud du quartier.'), { optionsVi: ['Một góc ngắm sông', 'Một hiệu sách', 'Quán cà phê có sô-cô-la nóng ngon nhất'] }),
        { id: 'w23d05-s1', kind: 'speak', skill: 'speaking',
          prompt: L('You are the guide: present your own town or neighbourhood in three sentences — one qui, one que, one où.', 'Bạn là hướng dẫn viên: giới thiệu thành phố hoặc khu phố của bạn trong ba câu — một qui, một que, một où.'),
          question: 'Alors, cette visite ? On commence où ?', reference: 'Bienvenue ! Voici la rue où je suis née, un marché qui est là depuis cent ans, et le plat que tout le monde mange ici : le phở du coin !' },
        { id: 'w23d05-s2', kind: 'speak', skill: 'speaking',
          prompt: L('A visitor has one free day in your city. Recommend three things aloud: je vous recommande… (a place qui…, a dish que…, an endroit où…).', 'Một du khách có một ngày rảnh ở thành phố của bạn. Hãy gợi ý to ba điều: je vous recommande… (một nơi qui…, một món que…, một endroit où…).'),
          question: 'J’ai une journée ici — qu’est-ce que vous me recommandez ?', reference: 'Je vous recommande d’abord le vieux quartier, qui est très beau le matin. À midi, mangez le plat que les habitants préfèrent. Et le soir, montez sur la colline, un endroit où la vue est très, très belle !' },
        { id: 'w23d05-s3', kind: 'speak', skill: 'speaking', optional45: true,
          prompt: L('Describe aloud a building you love — its age, its walls, one memory (le jour où…).', 'Miêu tả to một tòa nhà bạn yêu thích — tuổi của nó, những bức tường, một kỷ niệm (le jour où…).'),
          question: 'Décris-moi un bâtiment que tu aimes.', reference: 'C’est une vieille maison qui a peut-être un siècle. Ses murs sont jaunes, et il y a un petit jardin. Je me souviens du jour où je l’ai vue : il pleuvait, pourtant elle était belle.' },
      ],
    },
    {
      id: 'w23d05-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 7, 60: 10 }, outcomes: ['o-recommend'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        mcq('w23d05-c1', 'grammar', 'relatives', L('Saint-Jean est une église … a huit siècles.', 'Saint-Jean là nhà thờ … đã tám thế kỷ.'), ['que', 'qui', 'où'], 1, L('A verb follows → qui.', 'Theo sau là động từ → qui.')),
        text('w23d05-c2', 'grammar', 'relatives', L('Complete: Je te recommande le marché ___ Sofia achète ses légumes.', 'Hoàn thành: Je te recommande le marché ___ Sofia achète ses légumes.'), ['où'], L('She buys them THERE → où.', 'Cô ấy mua Ở ĐÓ → où.'), { frame: 'Je te recommande le marché ___ Sofia achète ses légumes.' }),
        mcq('w23d05-c3', 'grammar', 'connectors', L('Review from day 4: Il pleuvait, … la traboule était parfaite !', 'Ôn ngày 4: Il pleuvait, … la traboule était parfaite !'), ['donc', 'parce que', 'pourtant'], 0, L('The rain is the cause; the traboule is the result → donc.', 'Mưa là nguyên nhân; traboule là kết quả → donc.')),
      ],
    },
  ],
};

day.provenance.created = '2026-11-30';

day.provenance.created = '2026-11-30';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-11-30', by: 'Claude (AI acting as French teacher) + automated QA', notes: "pétanque (untaught, culture-heavy) removed from a gap-fill; two playful self-corrections cleaned from reference answers; the Saint-Jean glossary now says cathedral, not quarter. The tour pays off Mei's week-20 Vieux-Lyon proposal; traboules and the cathedral's eight centuries are real Lyon facts." };

require('./_culture')(day);
module.exports = day;
