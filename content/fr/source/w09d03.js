// Week 9 · Day 3 — Prepositions of place; reading: Lyon and Mei’s new neighbourhood. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-devant', fr: 'devant', pos: 'preposition', ipa: 'də.vɑ̃', en: 'in front of', vi: 'phía trước, trước',
    ex: { fr: 'Le bus est devant la gare.', en: 'The bus is in front of the station.', vi: 'Xe buýt ở trước nhà ga.' }, note: null },
  { id: 'v-derriere', fr: 'derrière', pos: 'preposition', ipa: 'dɛ.ʁjɛʁ', en: 'behind', vi: 'phía sau, đằng sau',
    ex: { fr: 'Le jardin est derrière la maison.', en: 'The garden is behind the house.', vi: 'Khu vườn ở phía sau ngôi nhà.' }, note: null },
  { id: 'v-acotede', fr: 'à côté de', pos: 'preposition', ipa: 'a ko.te də', en: 'next to', vi: 'bên cạnh',
    ex: { fr: 'La pharmacie est à côté de la banque.', en: 'The pharmacy is next to the bank.', vi: 'Hiệu thuốc ở bên cạnh ngân hàng.' }, note: L('de + le = du: à côté du musée.', 'de + le = du: à côté du musée.') },
  { id: 'v-enfacede', fr: 'en face de', pos: 'preposition', ipa: 'ɑ̃ fas də', en: 'opposite, facing', vi: 'đối diện',
    ex: { fr: 'J’habite en face de la poste.', en: 'I live opposite the post office.', vi: 'Tôi sống đối diện bưu điện.' }, note: null },
  { id: 'v-presde', fr: 'près de', pos: 'preposition', ipa: 'pʁɛ də', en: 'near, close to', vi: 'gần',
    ex: { fr: 'La piscine est près de l’école.', en: 'The swimming pool is near the school.', vi: 'Bể bơi ở gần trường học.' }, note: null },
  { id: 'v-loinde', fr: 'loin de', pos: 'preposition', ipa: 'lwɛ̃ də', en: 'far from', vi: 'xa',
    ex: { fr: 'L’hôpital est loin du centre.', en: 'The hospital is far from the centre.', vi: 'Bệnh viện ở xa trung tâm.' }, note: L('C’est loin ? = Is it far?', 'C’est loin ? = Có xa không?') },
  { id: 'v-entre', fr: 'entre', pos: 'preposition', ipa: 'ɑ̃tʁ', en: 'between', vi: 'giữa (hai thứ)',
    ex: { fr: 'Le café est entre la banque et la poste.', en: 'The café is between the bank and the post office.', vi: 'Quán cà phê ở giữa ngân hàng và bưu điện.' }, note: L('No de after entre.', 'Sau entre không có de.') },
  { id: 'v-aucoinde', fr: 'au coin de', pos: 'preposition', ipa: 'o kwɛ̃ də', en: 'on the corner of', vi: 'ở góc',
    ex: { fr: 'La boulangerie est au coin de la rue.', en: 'The bakery is on the corner of the street.', vi: 'Tiệm bánh mì ở góc phố.' }, note: null },
];

const day = {
  ...meta(9, 3, 'a1', L('Next to, opposite, between: where things are', 'Bên cạnh, đối diện, ở giữa: vị trí của sự vật')),
  prerequisites: ['fr-a1-w09-d02'],
  outcomes: [
    { id: 'o-prep-place', ...L('Say where a place is: devant, derrière, à côté de, en face de, près de, loin de, entre.', 'Nói vị trí một nơi: devant, derrière, à côté de, en face de, près de, loin de, entre.') },
    { id: 'o-de-contract', ...L('Use du / de la / de l’ / des after à côté de, près de, loin de…', 'Dùng du / de la / de l’ / des sau à côté de, près de, loin de…') },
    { id: 'o-read-city', ...L('Understand a short text about a town and a neighbourhood.', 'Hiểu một đoạn văn ngắn về một thành phố và một khu phố.') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w09d03-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 6, 60: 8 }, outcomes: ['o-prep-place'],
      title: L('New words: where is it?', 'Từ mới: nó ở đâu?'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w09d03-v-match', 'vocabulary', 'prepositions', L('Match each preposition with its meaning.', 'Nối mỗi giới từ với nghĩa của nó.'),
          [['devant', L('in front of', 'phía trước')], ['derrière', L('behind', 'phía sau')], ['à côté de', L('next to', 'bên cạnh')],
           ['en face de', L('opposite', 'đối diện')], ['loin de', L('far from', 'xa')], ['entre', L('between', 'ở giữa')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w09d03-v-e1', 'vocabulary', 'prepositions', L('The opposite of “près de” is…', 'Từ trái nghĩa với “près de” là…'), ['à côté de', 'loin de', 'devant'], 1, L('près de (near) ≠ loin de (far from).', 'près de (gần) ≠ loin de (xa).')),
      ],
    },
    {
      id: 'w09d03-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 10, 60: 13 }, outcomes: ['o-prep-place', 'o-de-contract'],
      title: L('Grammar: prepositions of place; de + le = du', 'Ngữ pháp: giới từ chỉ vị trí; de + le = du'),
      grammarTopic: { id: 'g-prep-place', level: 'a1', title: L('Prepositions of place; de + article (du, de la, de l’, des)', 'Giới từ chỉ vị trí; de + mạo từ (du, de la, de l’, des)') },
      steps: [
        info('w09d03-g-i1', L('Two kinds of prepositions', 'Hai loại giới từ'), [
          { t: 'objective', text: L('By the end of this lesson you can say exactly where a place is.', 'Cuối bài, bạn có thể nói chính xác vị trí của một nơi.') },
          { t: 'p', text: L('Some prepositions are one word, followed directly by the noun: devant, derrière, entre, sur (on), sous (under), dans (in).', 'Một số giới từ là một từ, đứng ngay trước danh từ: devant, derrière, entre, sur (trên), sous (dưới), dans (trong).') },
          { t: 'examples', rows: [
            ['devant la gare', L('in front of the station', 'trước nhà ga')],
            ['derrière le musée', L('behind the museum', 'sau bảo tàng')],
            ['entre la poste et la banque', L('between the post office and the bank', 'giữa bưu điện và ngân hàng')]] },
          { t: 'p', text: L('Others end in de: à côté de, en face de, près de, loin de, au coin de. Like à (day 1), de joins with le and les.', 'Một số khác kết thúc bằng de: à côté de, en face de, près de, loin de, au coin de. Giống à (ngày 1), de kết hợp với le và les.') },
          { t: 'table', head: [L('de + article', 'de + mạo từ'), L('Form', 'Dạng'), L('Example', 'Ví dụ')], rows: [
            ['de + le', 'du', 'à côté du musée'], ['de + la', 'de la', 'en face de la gare'], ['de + l’', 'de l’', 'près de l’hôpital'], ['de + les', 'des', 'loin des magasins']] },
          { t: 'tip', text: L('You already know du, de la, des for food (du pain). Here they mean “of the”: à côté du musée = next to (of) the museum.', 'Bạn đã biết du, de la, des khi nói về thức ăn (du pain). Ở đây chúng có nghĩa là “của cái”: à côté du musée = bên cạnh (của) bảo tàng.') },
          { t: 'mistakes', rows: [
            ['à côté de le musée', 'à côté du musée', L('de + le → du.', 'de + le → du.')],
            ['près de les magasins', 'près des magasins', L('de + les → des.', 'de + les → des.')],
            ['entre de la banque et la poste', 'entre la banque et la poste', L('No de after entre.', 'Sau entre không có de.')]] },
        ]),
        mcq('w09d03-g-e1', 'grammar', 'prepositions', L('La pharmacie est à côté … supermarché.', 'La pharmacie est à côté … supermarché.'), ['de le', 'du', 'de la'], 1, L('le supermarché → à côté du supermarché.', 'le supermarché → à côté du supermarché.')),
        mcq('w09d03-g-e2', 'grammar', 'prepositions', L('J’habite en face … gare.', 'J’habite en face … gare.'), ['du', 'des', 'de la'], 2, L('la gare → en face de la gare.', 'la gare → en face de la gare.')),
        mcq('w09d03-g-e3', 'grammar', 'prepositions', L('C’est près … hôpital.', 'C’est près … hôpital.'), ['de l’', 'du', 'de la'], 0, L('l’hôpital → près de l’hôpital.', 'l’hôpital → près de l’hôpital.')),
        text('w09d03-g-e4', 'grammar', 'prepositions', L('Complete with du, de la, de l’ or des: Le parc est loin ___ magasins.', 'Điền du, de la, de l’ hoặc des: Le parc est loin ___ magasins.'), ['des'], L('les magasins → loin des magasins.', 'les magasins → loin des magasins.'), { frame: 'Le parc est loin ___ magasins.' }),
        text('w09d03-g-e5', 'grammar', 'prepositions', L('Complete: La banque est ___ la poste. (in front of)', 'Hoàn thành: La banque est ___ la poste. (phía trước)'), ['devant'], L('devant + noun, no de.', 'devant + danh từ, không có de.'), { frame: 'La banque est ___ la poste.' }),
        text('w09d03-g-e6', 'grammar', 'prepositions', L('Translate: “The café is next to the museum.”', 'Dịch: “Quán cà phê ở bên cạnh bảo tàng.”'), ['Le café est à côté du musée.'], L('à côté de + le musée → à côté du musée.', 'à côté de + le musée → à côté du musée.')),
        order('w09d03-g-e7', 'grammar', 'prepositions', L('Put the words in order: “The bakery is between the bank and the pharmacy.”', 'Sắp xếp các từ: “Tiệm bánh mì ở giữa ngân hàng và hiệu thuốc.”'),
          ['La', 'boulangerie', 'est', 'entre', 'la', 'banque', 'et', 'la', 'pharmacie'], L('La boulangerie est entre la banque et la pharmacie.', 'La boulangerie est entre la banque et la pharmacie.'), ['entre', 'pharmacie', 'la', 'est', 'banque', 'La', 'et', 'boulangerie', 'la'], { alts: [['La', 'boulangerie', 'est', 'entre', 'la', 'pharmacie', 'et', 'la', 'banque']] }),
      ],
    },
    {
      id: 'w09d03-read', type: 'reading', skill: 'reading', minutes: { 45: 17, 60: 22 }, outcomes: ['o-read-city', 'o-prep-place'],
      title: L('Reading: Lyon and a new neighbourhood', 'Đọc: Lyon và một khu phố mới'),
      steps: [
        info('w09d03-r-i1', L('Reading strategy: draw a map', 'Chiến lược đọc: vẽ bản đồ'), [
          { t: 'p', text: L('When a text describes places, draw a quick map as you read. Each preposition (devant, en face de, entre…) tells you where to put the next place.', 'Khi một đoạn văn miêu tả các địa điểm, hãy vẽ nhanh một bản đồ trong lúc đọc. Mỗi giới từ (devant, en face de, entre…) cho bạn biết đặt địa điểm tiếp theo ở đâu.') },
        ]),
        { id: 'w09d03-r-t1', kind: 'reading', heading: L('Lyon en une journée', 'Lyon en une journée'), words: 117, origin: 'original',
          paras: [
            'Lyon est une grande ville. Il y a deux {{cours d’eau|a-coursdeau}} : le Rhône et la Saône. Au centre, entre le Rhône et la Saône, il y a la {{Presqu’île|a-presquile}}, avec la place Bellecour. Au milieu de la place, il y a une statue du {{roi|a-roi}} Louis XIV.',
            'En face de la Presqu’île, de l’autre côté de la Saône, il y a le Vieux-Lyon, avec ses petites rues et ses {{bouchons|a-bouchons}}. Derrière le Vieux-Lyon, sur la {{colline|a-colline}}, il y a la basilique de Fourvière. Pour {{monter|a-monter}}, on prend le funiculaire.',
            'La gare de la Part-Dieu n’est pas près du Vieux-Lyon, mais il y a le métro : quatre lignes, A, B, C et D.'],
          annotations: {
            'a-coursdeau': { fr: 'un cours d’eau', en: 'a river (any flowing water)', vi: 'một dòng sông, con sông', note: L('The Rhône is a fleuve (it reaches the sea); the Saône is a rivière.', 'Sông Rhône là fleuve (chảy ra biển); sông Saône là rivière.') },
            'a-presquile': { fr: 'la Presqu’île', en: 'the Peninsula (Lyon’s city centre)', vi: 'bán đảo (trung tâm Lyon)', note: null },
            'a-roi': { fr: 'le roi', en: 'the king', vi: 'nhà vua', note: null },
            'a-bouchons': { fr: 'un bouchon', en: 'a traditional Lyon restaurant', vi: 'quán ăn truyền thống của Lyon', note: L('Un bouchon also means a cork or a traffic jam.', 'Un bouchon còn có nghĩa là nút chai hoặc tắc đường.') },
            'a-colline': { fr: 'la colline', en: 'the hill', vi: 'ngọn đồi', note: null },
            'a-monter': { fr: 'monter', en: 'to go up', vi: 'đi lên', note: L('le funiculaire = a small railway that goes up a hill.', 'le funiculaire = tàu leo núi, đường ray nhỏ đi lên đồi.') } } },
        mcq('w09d03-r-q1', 'reading', 'town', L('Where is Place Bellecour?', 'Quảng trường Bellecour ở đâu?'), ['In the Vieux-Lyon', 'On the Presqu’île, between the two rivers', 'Behind the basilica'], 1,
          L('Au centre, entre le Rhône et la Saône, il y a la Presqu’île, avec la place Bellecour.', 'Au centre, entre le Rhône et la Saône, il y a la Presqu’île, avec la place Bellecour.'), { optionsVi: ['Ở khu Vieux-Lyon', 'Trên bán đảo, giữa hai con sông', 'Phía sau vương cung thánh đường'] }),
        mcq('w09d03-r-q2', 'reading', 'town', L('What is in the middle of the square?', 'Ở giữa quảng trường có gì?'), ['A statue of a king', 'A metro station', 'A basilica'], 0, L('une statue du roi Louis XIV.', 'une statue du roi Louis XIV.'), { optionsVi: ['Tượng một vị vua', 'Một ga tàu điện ngầm', 'Một vương cung thánh đường'] }),
        mcq('w09d03-r-q3', 'reading', 'prepositions', L('Where is the basilica of Fourvière?', 'Vương cung thánh đường Fourvière ở đâu?'), ['In front of the station', 'Next to Place Bellecour', 'On the hill behind the Vieux-Lyon'], 2,
          L('Derrière le Vieux-Lyon, sur la colline.', 'Derrière le Vieux-Lyon, sur la colline.'), { optionsVi: ['Trước nhà ga', 'Bên cạnh quảng trường Bellecour', 'Trên đồi phía sau Vieux-Lyon'] }),
        mcq('w09d03-r-q4', 'reading', 'town', L('Is the Part-Dieu station near the Vieux-Lyon?', 'Ga Part-Dieu có gần Vieux-Lyon không?'), ['Yes, it’s next to it', 'No, but there is the metro', 'No, and there is no metro'], 1,
          L('n’est pas près du Vieux-Lyon, mais il y a le métro.', 'n’est pas près du Vieux-Lyon, mais il y a le métro.'), { optionsVi: ['Có, ngay bên cạnh', 'Không, nhưng có tàu điện ngầm', 'Không, và không có tàu điện ngầm'] }),
        { id: 'w09d03-r-t2', kind: 'reading', heading: L('Message de Mei à Minh', 'Message de Mei à Minh'), words: 90, origin: 'original',
          paras: [
            'Salut Minh !',
            'Ça y est, j’habite à la Croix-Rousse avec Sofia, Kenji et Paul ! L’appartement est au deuxième {{étage|a-etage}}, en face d’une boulangerie. À côté de l’{{immeuble|a-immeuble}}, il y a une pharmacie et un petit supermarché. Le marché est près de l’appartement, sur le boulevard. Le métro (ligne C) est à cinq minutes {{à pied|a-apied}}.',
            'Ma chambre est entre la chambre de Kenji et la salle de bains. Mon chat adore la chambre : il est toujours sous mon lit !',
            'Tu es libre samedi ? Bises, Mei'],
          annotations: {
            'a-etage': { fr: 'l’étage (m.)', en: 'floor, storey', vi: 'tầng (lầu)', note: L('au deuxième étage = on the second floor (the French ground floor is le rez-de-chaussée).', 'au deuxième étage = tầng thứ hai phía trên tầng trệt (le rez-de-chaussée); ở miền Bắc Việt Nam thường gọi là tầng 3.') },
            'a-immeuble': { fr: 'l’immeuble (m.)', en: 'the building, block of flats', vi: 'tòa nhà, chung cư', note: L('More on day 4.', 'Học thêm ở ngày 4.') },
            'a-apied': { fr: 'à pied', en: 'on foot', vi: 'đi bộ', note: L('à cinq minutes à pied = a five-minute walk away.', 'à cinq minutes à pied = cách năm phút đi bộ.') } } },
        mcq('w09d03-r-q5', 'reading', 'prepositions', L('What is opposite Mei’s building?', 'Đối diện tòa nhà của Mei là gì?'), ['A pharmacy', 'A bakery', 'The market'], 1, L('en face d’une boulangerie.', 'en face d’une boulangerie.'), { optionsVi: ['Một hiệu thuốc', 'Một tiệm bánh mì', 'Chợ'] }),
        mcq('w09d03-r-q6', 'reading', 'prepositions', L('Where is Mei’s room?', 'Phòng của Mei ở đâu?'), ['Between Kenji’s room and the bathroom', 'Next to the kitchen', 'Opposite Sofia’s room'], 0,
          L('entre la chambre de Kenji et la salle de bains.', 'entre la chambre de Kenji et la salle de bains.'), { optionsVi: ['Giữa phòng của Kenji và phòng tắm', 'Bên cạnh nhà bếp', 'Đối diện phòng của Sofia'] }),
        mcq('w09d03-r-q7', 'reading', 'prepositions', L('Where is Mei’s cat?', 'Con mèo của Mei ở đâu?'), ['On the bed', 'Under the bed', 'In the kitchen'], 1, L('sous mon lit = under my bed.', 'sous mon lit = dưới giường của tôi.'), { optionsVi: ['Trên giường', 'Dưới giường', 'Trong bếp'] }),
        text('w09d03-r-q8', 'reading', 'transport', L('Which metro line is near Mei’s flat? (one letter)', 'Tuyến tàu điện ngầm nào gần căn hộ của Mei? (một chữ cái)'), ['C', 'la ligne C', 'ligne C'], L('Le métro (ligne C).', 'Le métro (ligne C).')),
      ],
    },
    {
      id: 'w09d03-produce', type: 'production', skill: 'writing', minutes: { 45: 7, 60: 9 }, outcomes: ['o-prep-place', 'o-de-contract'],
      title: L('Writing and speaking: where is it?', 'Viết và nói: nó ở đâu?'),
      steps: [
        { id: 'w09d03-w1', kind: 'write', skill: 'writing',
          prompt: L('Describe your street: what is next to, opposite, near your home? (3 sentences)', 'Miêu tả con phố của bạn: cạnh, đối diện, gần nhà bạn có gì? (3 câu)'),
          model: 'J’habite en face d’un parc. À côté de mon immeuble, il y a une boulangerie. La gare est loin, mais le supermarché est près de la maison.',
          hints: [{ re: '(à côté|en face|près|loin|au coin) (du|de la|de l[’\']|des|de|d[’\'])', label: L('A preposition + de.', 'Đã có giới từ + de.'), miss: L('Use à côté de, en face de, près de or loin de.', 'Dùng à côté de, en face de, près de hoặc loin de.') }],
          checklist: [L('de + le = du, de + les = des.', 'de + le = du, de + les = des.'), L('No de after devant, derrière, entre.', 'Không có de sau devant, derrière, entre.')] },
        { id: 'w09d03-s1', kind: 'speak', skill: 'speaking', optional45: true,
          prompt: L('A friend asks where the pharmacy is. It is next to the bank, opposite the post office.', 'Một người bạn hỏi hiệu thuốc ở đâu. Nó ở cạnh ngân hàng, đối diện bưu điện.'),
          question: 'La pharmacie, c’est où ?', reference: 'C’est à côté de la banque, en face de la poste.' },
      ],
    },
    {
      id: 'w09d03-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 5, 60: 8 }, outcomes: ['o-prep-place', 'o-de-contract'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        mcq('w09d03-c1', 'grammar', 'prepositions', L('Le café est … la banque et la poste.', 'Le café est … la banque et la poste.'), ['entre', 'à côté', 'près'], 0, L('entre … et … = between … and …', 'entre … et … = giữa … và …')),
        mcq('w09d03-c2', 'grammar', 'prepositions', L('J’habite loin … centre.', 'J’habite loin … centre.'), ['du', 'de le', 'des'], 0, L('le centre → loin du centre.', 'le centre → loin du centre.')),
        text('w09d03-c3', 'grammar', 'directions', L('Review from day 2: “on the left” = à ___', 'Ôn ngày 2: “bên trái” = à ___'), ['gauche'], L('à gauche.', 'à gauche.'), { frame: 'à ___' }),
      ],
    },
  ],
};

day.provenance.created = '2026-11-30';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-11-30', by: 'Claude (AI acting as French teacher) + automated QA', notes: "Reading word counts corrected (102 → 117, 84 → 90). The bouchon note wrongly said “elsewhere” it means a cork or traffic jam; it means that everywhere. Checked: de + le = du, de + les = des after à côté de / près de / loin de / en face de; no de after devant, derrière, entre; Lyon facts (Presqu’île between Rhône and Saône, Louis XIV statue on Place Bellecour, Vieux-Lyon across the Saône, Fourvière basilica on the hill above it, funicular, four metro lines A–D; Rhône a fleuve, Saône a rivière)." };

require('./_culture')(day);
module.exports = day;
