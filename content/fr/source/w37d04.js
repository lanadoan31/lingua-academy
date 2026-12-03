// Week 37 · Day 4 — Grammar and writing: extended descriptions — adjectives that change meaning with their position; describing a place (Karim’s Marseille). AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-calanque', fr: 'calanque', pos: 'noun', gender: 'f', article: 'la', plural: 'calanques', ipa: 'ka.lɑ̃k', en: 'calanque (a narrow rocky inlet of the Mediterranean)', vi: 'vịnh hẹp đá vôi (ven Địa Trung Hải)',
    ex: { fr: 'Entre Marseille et Cassis, les calanques sont un parc national depuis 2012.', en: 'Between Marseille and Cassis, the calanques have been a national park since 2012.', vi: 'Giữa Marseille và Cassis, các vịnh calanque là vườn quốc gia từ năm 2012.' }, note: null },
  { id: 'v-savon', fr: 'savon', pos: 'noun', gender: 'm', article: 'le', plural: 'savons', ipa: 'sa.vɔ̃', en: 'soap', vi: 'xà phòng',
    ex: { fr: 'Le savon de Marseille est traditionnellement fait avec de l’huile d’olive.', en: 'Marseille soap is traditionally made with olive oil.', vi: 'Theo truyền thống, xà phòng Marseille được làm từ dầu ô liu.' }, note: null },
  { id: 'v-lavande', fr: 'lavande', pos: 'noun', gender: 'f', article: 'la', plural: 'lavandes', ipa: 'la.vɑ̃d', en: 'lavender', vi: 'hoa oải hương',
    ex: { fr: 'En juillet, la Provence est violette de lavande.', en: 'In July, Provence is purple with lavender.', vi: 'Vào tháng bảy, Provence tím ngắt màu oải hương.' }, note: null },
  { id: 'v-champ', fr: 'champ', pos: 'noun', gender: 'm', article: 'le', plural: 'champs', ipa: 'ʃɑ̃', en: 'field', vi: 'cánh đồng',
    ex: { fr: 'Les champs de lavande sont violets en juillet.', en: 'The lavender fields are purple in July.', vi: 'Những cánh đồng oải hương tím ngắt vào tháng bảy.' }, note: L('The p is silent: [ʃɑ̃]. Same sound as chant (song).', 'Chữ p câm: [ʃɑ̃]. Đọc giống chant (bài hát).') },
  { id: 'v-anime', fr: 'animé / animée', pos: 'adjective', ipa: 'a.ni.me', en: 'lively, busy (place)', vi: 'nhộn nhịp, sôi động',
    ex: { fr: 'Le Vieux-Port est très animé le soir.', en: 'The Old Port is very lively in the evening.', vi: 'Cảng Cũ rất nhộn nhịp vào buổi tối.' }, note: null },
  { id: 'v-etroit', fr: 'étroit / étroite', pos: 'adjective', ipa: 'e.tʁwa / e.tʁwat', en: 'narrow', vi: 'hẹp',
    ex: { fr: 'Dans le Panier, les rues sont étroites et pleines de couleurs.', en: 'In the Panier the streets are narrow and colourful.', vi: 'Ở khu Panier, những con phố hẹp và rực rỡ sắc màu.' }, note: null },
  { id: 'v-pittoresque', fr: 'pittoresque', pos: 'adjective', ipa: 'pi.tɔ.ʁɛsk', en: 'picturesque', vi: 'đẹp như tranh',
    ex: { fr: 'C’est un petit port pittoresque.', en: 'It’s a picturesque little harbour.', vi: 'Đó là một bến cảng nhỏ đẹp như tranh.' }, note: L('After the noun, like most long adjectives.', 'Đứng sau danh từ, như phần lớn tính từ dài.') },
  { id: 'v-ruelle', fr: 'ruelle', pos: 'noun', gender: 'f', article: 'la', plural: 'ruelles', ipa: 'ʁɥɛl', en: 'alley, narrow street', vi: 'ngõ nhỏ, hẻm',
    ex: { fr: 'On se perd dans les ruelles du Panier.', en: 'You get lost in the alleys of the Panier.', vi: 'Người ta dễ lạc trong những con hẻm của khu Panier.' }, note: L('A little rue: rue + -elle.', 'Một con phố nhỏ: rue + -elle.') },
];

const day = {
  ...meta(37, 4, 'b1', L('Describing a place: where the adjective goes', 'Miêu tả một nơi: tính từ đứng ở đâu')),
  prerequisites: ['fr-b1-w37-d03'],
  outcomes: [
    { id: 'o-adj-meaning', ...L('Know the adjectives that change meaning with their place: ancien, cher, grand, propre, dernier, pauvre.', 'Biết những tính từ đổi nghĩa theo vị trí: ancien, cher, grand, propre, dernier, pauvre.') },
    { id: 'o-describe-place', ...L('Write a rich description of a place: adjectives before and after, a relative clause, a contrast.', 'Viết một đoạn miêu tả phong phú về một nơi: tính từ trước và sau, một mệnh đề quan hệ, một phép đối lập.') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w37d04-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 6, 60: 8 }, outcomes: ['o-describe-place'],
      title: L('New words: Marseille and Provence', 'Từ mới: Marseille và Provence'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w37d04-v-match', 'vocabulary', 'description', L('Match each word with its meaning.', 'Nối mỗi từ với nghĩa của nó.'),
          [['la calanque', L('rocky sea inlet', 'vịnh đá hẹp')], ['le savon', L('soap', 'xà phòng')], ['la lavande', L('lavender', 'oải hương')], ['le champ', L('field', 'cánh đồng')],
           ['animé', L('lively', 'nhộn nhịp')], ['étroit', L('narrow', 'hẹp')], ['pittoresque', L('picturesque', 'đẹp như tranh')], ['la ruelle', L('alley', 'hẻm')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w37d04-v-e1', 'vocabulary', 'description', L('Un endroit plein de gens et de bruit, le soir, est…', 'Một nơi đầy người và tiếng ồn vào buổi tối thì…'), ['étroit', 'animé', 'propre'], 1, L('animé = lively.', 'animé = nhộn nhịp.'), { optionsVi: ['hẹp', 'nhộn nhịp', 'sạch'] }),
      ],
    },
    {
      id: 'w37d04-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 14, 60: 18 }, outcomes: ['o-adj-meaning'],
      title: L('Grammar: adjectives that change meaning', 'Ngữ pháp: những tính từ đổi nghĩa'),
      grammarTopic: { id: 'g-adj-position-meaning', level: 'b1', title: L('Adjectives that change meaning with position (ancien, cher, grand, propre, dernier, pauvre); building a rich description', 'Tính từ đổi nghĩa theo vị trí (ancien, cher, grand, propre, dernier, pauvre); xây dựng đoạn miêu tả phong phú') },
      steps: [
        info('w37d04-g-i1', L('Before = a feeling or a status; after = a plain fact', 'Đứng trước = cảm xúc hoặc vị thế; đứng sau = sự thật đơn thuần'), [
          { t: 'objective', text: L('You know the rule from week 5: most adjectives go after the noun, a few short ones before (beau, petit, grand, vieux…). A handful change meaning when they move.', 'Bạn đã biết quy tắc từ tuần 5: phần lớn tính từ đứng sau danh từ, một vài tính từ ngắn đứng trước (beau, petit, grand, vieux…). Một số ít đổi nghĩa khi đổi chỗ.') },
          { t: 'table', head: [L('Before the noun', 'Đứng trước danh từ'), L('After the noun', 'Đứng sau danh từ')], rows: [
            [L('mon ancien collègue — my former colleague', 'mon ancien collègue — đồng nghiệp cũ (trước đây)'), L('une maison ancienne — an old house', 'une maison ancienne — ngôi nhà cổ')],
            [L('mon cher Karim — dear Karim', 'mon cher Karim — Karim thân mến'), L('un restaurant cher — an expensive restaurant', 'un restaurant cher — nhà hàng đắt')],
            [L('un grand homme — a great man (mainly with homme: une grande femme is usually tall)', 'un grand homme — một vĩ nhân (chủ yếu với homme: une grande femme thường là người phụ nữ cao)'), L('un homme grand — a tall man', 'un homme grand — một người đàn ông cao')],
            [L('ma propre chambre — my own room', 'ma propre chambre — phòng riêng của tôi'), L('une chambre propre — a clean room', 'une chambre propre — căn phòng sạch')],
            [L('la dernière semaine — the final week', 'la dernière semaine — tuần cuối cùng'), L('la semaine dernière — last week', 'la semaine dernière — tuần trước')],
            [L('le pauvre Minh ! — poor Minh (I feel sorry)', 'le pauvre Minh ! — tội nghiệp Minh'), L('une famille pauvre — a poor family (no money)', 'une famille pauvre — một gia đình nghèo')]] },
          { t: 'p', text: L('A rich description stacks tools: Marseille est une ville ancienne et animée, que les Marseillais appellent « la plus belle du monde », alors que beaucoup de touristes ne la connaissent pas. Adjective + relative clause + contrast. Culture inside the grammar: Marseille was founded by Greek sailors about 2,600 years ago, which makes it one of the oldest cities in France; its basilica on the hill, Notre-Dame-de-la-Garde, is called « la Bonne Mère ».', 'Một đoạn miêu tả phong phú xếp chồng nhiều công cụ: Marseille est une ville ancienne et animée, que les Marseillais appellent « la plus belle du monde », alors que beaucoup de touristes ne la connaissent pas. Tính từ + mệnh đề quan hệ + đối lập. Văn hóa trong ngữ pháp: Marseille được những thủy thủ Hy Lạp lập nên khoảng 2.600 năm trước, nên là một trong những thành phố lâu đời nhất nước Pháp; vương cung thánh đường trên đồi, Notre-Dame-de-la-Garde, được gọi là « la Bonne Mère ».') },
          { t: 'mistakes', rows: [
            ['un cher restaurant', 'un restaurant cher', L('For things, cher after the noun = expensive. (With people, un ami cher can still mean a dear friend.)', 'Với đồ vật, cher đứng sau danh từ = đắt. (Với người, un ami cher vẫn có thể là một người bạn thân thiết.)')],
            ['J’ai vu Karim la dernière semaine.', 'J’ai vu Karim la semaine dernière.', L('Last week (just past) = la semaine dernière.', 'Tuần trước = la semaine dernière.')],
            [L('une ancienne maison (for a very old house)', 'une ancienne maison (để nói ngôi nhà rất cổ)'), 'une maison ancienne', L('ancienne before the noun = former.', 'ancienne đứng trước danh từ = trước đây, cũ.')]] },
        ]),
        mcq('w37d04-g-e1', 'grammar', 'description', L('« Mon … collègue » = my former colleague.', '« Mon … collègue » = đồng nghiệp cũ của tôi.'), ['ancien', 'cher', 'pauvre'], 0, L('ancien before the noun = former.', 'ancien đứng trước danh từ = trước đây, cũ.')),
        mcq('w37d04-g-e2', 'grammar', 'description', L('« Un restaurant … » = an expensive restaurant.', '« Un restaurant … » = một nhà hàng đắt.'), ['cher restaurant', 'restaurant cher'], 1, L('After the noun: expensive.', 'Sau danh từ: đắt.'), { optionsVi: ['cher restaurant', 'restaurant cher'] }),
        mcq('w37d04-g-e3', 'grammar', 'description', L('« J’ai enfin … ! » = I finally have my own room!', '« J’ai enfin … ! » = Cuối cùng tôi đã có phòng riêng!'), ['ma propre chambre', 'ma chambre propre', 'ma chambre ancienne'], 0, L('propre before = own.', 'propre đứng trước = riêng.')),
        text('w37d04-g-e4', 'grammar', 'description', L('“last week” = « la semaine ___ »', '“tuần trước” = « la semaine ___ »'), ['dernière'], L('la semaine dernière (after) = just past.', 'la semaine dernière (đứng sau) = vừa qua.'), { frame: 'la semaine ___' }),
        mcq('w37d04-g-e5', 'grammar', 'description', L('Victor Hugo was « un grand homme ». This means he was…', 'Victor Hugo là « un grand homme ». Nghĩa là ông…'), ['tall', 'old', 'great, important'], 2, L('grand before homme = great.', 'grand đứng trước homme = vĩ đại.'), { optionsVi: ['cao', 'già', 'vĩ đại, quan trọng'] }),
        mcq('w37d04-g-e6', 'grammar', 'description', L('« Le … Minh ! Il a perdu son téléphone. »', '« … Minh! Cậu ấy mất điện thoại rồi. »'), ['pauvre', 'propre', 'ancien'], 0, L('pauvre before = poor thing (sympathy).', 'pauvre đứng trước = tội nghiệp (cảm thông).')),
        order('w37d04-g-e7', 'grammar', 'description', L('Put in order: “It’s a lively little town.”', 'Sắp xếp: “Đó là một thị trấn nhỏ nhộn nhịp.”'),
          ['C’est', 'une', 'petite', 'ville', 'animée'], L('petit before, animé after.', 'petit đứng trước, animé đứng sau.'), ['animée', 'ville', 'C’est', 'petite', 'une']),
        { id: 'w37d04-l-d1', kind: 'dialogue', heading: L('Premier jeudi par vidéo', 'Thứ năm đầu tiên qua video'), context: L('Thursday 8 July, 13 h in Lyon, 18 h in Hanoi: the first Thursday exchange by video. Bastien is in Grenoble at his grandmother’s.', 'Thứ năm, ngày 8 tháng bảy, 13 giờ ở Lyon, 18 giờ ở Hà Nội: buổi trao đổi thứ năm đầu tiên qua video. Bastien đang ở nhà bà tại Grenoble.'), lines: [
          { sp: 'Bastien', fr: 'Ma grand-mère est là. Elle dit : « Montre-moi la cuisine de ta grand-mère ! »', en: 'My grandmother is here. She says: “Show me your grandmother’s kitchen!”', vi: 'Bà mình ở đây. Bà bảo: « Cho bà xem bếp của bà cháu nào! »' },
          { sp: 'Linh', fr: 'Voilà : une petite cuisine étroite, une vieille marmite énorme… et ma propre grand-mère, qui ne veut pas sortir de l’image !', en: 'Here: a narrow little kitchen, a huge old pot… and my very own grandmother, who won’t get out of the picture!', vi: 'Đây: một gian bếp nhỏ hẹp, một cái nồi to tướng cũ kỹ… và chính bà của mình, người nhất định không chịu ra khỏi khung hình!' },
          { sp: 'Bastien', fr: 'Deux grands-mères, deux phở, une vidéo… C’est un grand moment !', en: 'Two grandmothers, two phở, one video… It’s a great moment!', vi: 'Hai bà, hai nồi phở, một cuộc gọi video… Đúng là một khoảnh khắc đáng nhớ!' }],
          glossary: [['une marmite', L('a big cooking pot', 'cái nồi lớn')], ['énorme', L('huge', 'khổng lồ')]] },
        mcq('w37d04-g-e8', 'grammar', 'description', L('« C’est un grand moment ! » — grand here means…', '« C’est un grand moment ! » — grand ở đây nghĩa là…'), ['long', 'important, memorable', 'tall'], 1, L('grand before the noun = great, memorable.', 'grand đứng trước danh từ = lớn lao, đáng nhớ.'), { optionsVi: ['dài', 'quan trọng, đáng nhớ', 'cao'] }),
      ],
    },
    {
      id: 'w37d04-read', type: 'reading', skill: 'reading', minutes: { 45: 7, 60: 10 }, outcomes: ['o-describe-place'],
      title: L('Model text: « Ma ville, Marseille »', 'Văn bản mẫu: « Thành phố của tôi, Marseille »'),
      steps: [
        { id: 'w37d04-r-text1', kind: 'reading', heading: L('Le blog de la classe — Karim : « Ma ville, Marseille »', 'Blog của lớp — Karim: « Thành phố của tôi, Marseille »'), words: 125, origin: 'original',
          intro: L('Karim is on holiday at his parents’ in Marseille this week. For the class blog, he describes his city. Spot the adjectives, before and after the noun.', 'Tuần này Karim về nghỉ ở nhà bố mẹ tại Marseille. Anh miêu tả thành phố của mình cho blog của lớp. Hãy tìm các tính từ, trước và sau danh từ.'),
          paras: [
            'Mes chers amis,',
            'Marseille est une ville ancienne : elle a été {{fondée|a-fondee}} par des {{marins grecs|a-marins}} il y a environ 2 600 ans. Au centre, il y a le Vieux-Port, très animé le soir, où mon père cuisine depuis trente ans dans le petit restaurant de mes parents.',
            'Derrière le port, le Panier, le plus vieux quartier de la ville, a des ruelles étroites et pleines de couleurs. Et sur la colline, la {{Bonne Mère|a-bonnemere}} regarde la mer.',
            'Contrairement à Lyon, ici, on vit dehors : on joue à la {{pétanque|a-petanque}}, on se baigne dans les calanques, on mange une {{bouillabaisse|a-bouill}}… qui n’est pas un plat bon marché !',
            'Lyon, c’est ma ville de cœur. Mais Marseille, c’est ma ville à moi, ma propre ville.',
            'Karim'],
          annotations: {
            'a-fondee': { fr: 'fonder', en: 'to found (a city)', vi: 'thành lập, lập nên', note: null },
            'a-marins': { fr: 'des marins grecs', en: 'Greek sailors', vi: 'các thủy thủ Hy Lạp', note: null },
            'a-bonnemere': { fr: 'la Bonne Mère', en: 'Notre-Dame-de-la-Garde, the basilica above the city', vi: 'Vương cung thánh đường Notre-Dame-de-la-Garde trên đồi', note: null },
            'a-petanque': { fr: 'la pétanque', en: 'pétanque, the Provençal game of boules', vi: 'trò chơi ném bi sắt của vùng Provence', note: null },
            'a-bouill': { fr: 'la bouillabaisse', en: 'Marseille’s famous fish soup', vi: 'súp cá nổi tiếng của Marseille', note: null } } },
        mcq('w37d04-r-q1', 'reading', 'description', L('How old is Marseille, according to Karim?', 'Theo Karim, Marseille bao nhiêu tuổi?'), ['About 2,600 years', 'About 260 years', 'About 1,000 years'], 0, L('fondée par des marins grecs il y a environ 2 600 ans.', 'được các thủy thủ Hy Lạp lập nên khoảng 2.600 năm trước.'), { optionsVi: ['Khoảng 2.600 năm', 'Khoảng 260 năm', 'Khoảng 1.000 năm'] }),
        mcq('w37d04-r-q2', 'reading', 'description', L('What is the Panier?', 'Panier là gì?'), ['A restaurant', 'A beach', 'The oldest neighbourhood, with narrow streets'], 2, L('le plus vieux quartier de la ville, a des ruelles étroites.', 'khu phố lâu đời nhất thành phố, có những con hẻm hẹp.'), { optionsVi: ['Một nhà hàng', 'Một bãi biển', 'Khu phố lâu đời nhất, với những con phố hẹp'] }),
        mcq('w37d04-r-q3', 'reading', 'description', L('« Marseille, c’est ma propre ville. » propre means…', '« Marseille, c’est ma propre ville. » propre nghĩa là…'), ['clean', 'own', 'new'], 1, L('Before the noun: my own city — where he comes from.', 'Đứng trước danh từ: thành phố của chính tôi — nơi anh sinh ra.'), { optionsVi: ['sạch', 'của riêng mình', 'mới'] }),
      ],
    },
    {
      id: 'w37d04-produce', type: 'production', skill: 'writing', minutes: { 45: 12, 60: 16 }, outcomes: ['o-describe-place'],
      title: L('Writing: a place you love', 'Viết: một nơi bạn yêu'),
      steps: [
        info('w37d04-w-plan', L('Plan your description', 'Lập dàn ý đoạn miêu tả'), [
          { t: 'table', head: [L('Part', 'Phần'), L('Tool', 'Công cụ'), L('Example', 'Ví dụ')], rows: [
            [L('1. The place in one line', '1. Nơi đó trong một dòng'), L('two adjectives', 'hai tính từ'), 'Hội An est une petite ville ancienne.'],
            [L('2. A detail', '2. Một chi tiết'), L('a relative clause (qui, que, où, dont)', 'mệnh đề quan hệ (qui, que, où, dont)'), 'Il y a un vieux pont où les touristes prennent des photos.'],
            [L('3. A contrast', '3. Một phép đối lập'), 'alors que / contrairement à', 'Le jour, c’est calme, alors que le soir, c’est très animé.'],
            [L('4. Your feeling', '4. Cảm xúc của bạn'), L('an adjective that changes meaning', 'một tính từ đổi nghĩa'), 'Pour moi, c’est un grand souvenir.']] },
        ]),
        { id: 'w37d04-w1', kind: 'write', skill: 'writing',
          prompt: L('For the class blog, describe a place you love (70–90 words): at least four adjectives (some before, some after the noun), one relative clause and one contrast.', 'Cho blog của lớp, miêu tả một nơi bạn yêu (70–90 từ): ít nhất bốn tính từ (có cái trước, có cái sau danh từ), một mệnh đề quan hệ và một phép đối lập.'),
          model: 'Mon endroit préféré, c’est Hội An, une petite ville ancienne au centre du Vietnam. Il y a un vieux pont japonais où tous les touristes prennent des photos, et des ruelles étroites pleines de lumières jaunes. Le jour, c’est calme, alors que le soir, la ville est très animée. On y mange des plats délicieux qui ne sont pas chers. C’est un endroit pittoresque, et pour moi, c’est un grand souvenir.',
          hints: [{ re: "(?<![a-zà-ÿœ])(qui|que|qu[’']|où|dont)(?![a-zà-ÿœ])", label: L('A relative clause.', 'Một mệnh đề quan hệ.'), miss: L('Add a detail with qui, que, où or dont.', 'Thêm một chi tiết với qui, que, où hoặc dont.') },
            { re: "(?<![a-zà-ÿœ])(alors qu(e |[’'])|tandis qu(e |[’'])|contrairement (à|aux?)|par rapport (à|aux?))", label: L('A contrast.', 'Một phép đối lập.'), miss: L('Add a contrast: alors que… / contrairement à…', 'Thêm phép đối lập: alors que… / contrairement à…') }],
          checklist: [L('Adjectives agree with their nouns.', 'Tính từ hợp giống số với danh từ.'), L('One adjective whose place matters (ancien, propre, grand, cher…).', 'Một tính từ mà vị trí quan trọng (ancien, propre, grand, cher…).'), L('70–90 words.', '70–90 từ.')] },
      ],
    },
    {
      id: 'w37d04-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 6, 60: 8 }, outcomes: ['o-adj-meaning'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        mcq('w37d04-c1', 'grammar', 'description', L('« Une maison ancienne » is…', '« Une maison ancienne » là…'), ['an old house', 'a former house', 'an expensive house'], 0, L('ancienne after = old.', 'ancienne đứng sau = cổ, cũ.'), { optionsVi: ['ngôi nhà cổ', 'ngôi nhà trước đây', 'ngôi nhà đắt'] }),
        text('w37d04-c2', 'vocabulary', 'description', L('Complete: En juillet, les champs de ___ sont violets en Provence. (lavender)', 'Hoàn thành: En juillet, les champs de ___ sont violets en Provence. (oải hương)'), ['lavande'], L('la lavande.', 'la lavande.'), { frame: 'En juillet, les champs de ___ sont violets en Provence.' }),
        mcq('w37d04-c3', 'grammar', 'contrast', L('Review from day 3: … Lyon, ici, on vit dehors.', 'Ôn ngày 3: … Lyon, ở đây người ta sống ngoài trời.'), ['Alors que', 'Tandis que', 'Contrairement à'], 2, L('+ noun → contrairement à.', '+ danh từ → contrairement à.')),
      ],
    },
  ],
};

day.provenance.created = '2026-12-01';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-12-01', by: 'Claude (AI acting as French teacher) + automated QA', notes: "Adjectives that change meaning with position (ancien, cher, grand, propre, dernier, pauvre) and rich description: Karim's « Ma ville, Marseille » (Greek foundation c. 2,600 years ago, Vieux-Port, le Panier, la Bonne Mère, calanques national park 2012, pétanque, bouillabaisse, savon de Marseille); Provence lavender; first Thursday exchange by video with both grandmothers. Review: fleurir, à peine, visiteurs, lanternes, colorées removed; fondée, marins grecs, pétanque, bouillabaisse annotated; a convoluted item replaced; an implausible mistakes row (« un restaurant très cher ami ») replaced; an ambiguous ordering item made unique; canon: the restaurant is Karim's parents'; « ma propre ville de cœur » removed; the grand homme rule nuanced (une grande femme = tall)." };

module.exports = day;
