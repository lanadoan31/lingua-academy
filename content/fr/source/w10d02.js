// Week 10 · Day 2 — Colours and their agreement; the sounds [ø] and [œ]. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-couleur', fr: 'couleur', pos: 'noun', gender: 'f', article: 'la', plural: 'couleurs', ipa: 'ku.lœʁ', en: 'colour', vi: 'màu sắc',
    ex: { fr: 'Tu aimes cette couleur ?', en: 'Do you like this colour?', vi: 'Bạn có thích màu này không?' }, note: L('Feminine: la couleur. But -eur nouns for people are masculine forms, with their own feminine: le vendeur / la vendeuse, le professeur / la professeure.', 'Giống cái: la couleur. Nhưng danh từ đuôi -eur chỉ người là dạng giống đực, có dạng giống cái riêng: le vendeur / la vendeuse, le professeur / la professeure.') },
  { id: 'v-rouge', fr: 'rouge', pos: 'adjective', ipa: 'ʁuʒ', en: 'red', vi: 'đỏ',
    ex: { fr: 'Elle porte une robe rouge.', en: 'She’s wearing a red dress.', vi: 'Cô ấy mặc váy đỏ.' }, note: L('Ends in -e: same form for masculine and feminine.', 'Kết thúc bằng -e: giống đực và giống cái như nhau.') },
  { id: 'v-blanc', fr: 'blanc / blanche', pos: 'adjective', ipa: 'blɑ̃, blɑ̃ʃ', en: 'white', vi: 'trắng',
    ex: { fr: 'un pull blanc, une chemise blanche', en: 'a white jumper, a white shirt', vi: 'một cái áo len trắng, một cái áo sơ mi trắng' }, note: L('Irregular feminine: blanche [blɑ̃ʃ].', 'Giống cái bất quy tắc: blanche [blɑ̃ʃ].') },
  { id: 'v-jaune', fr: 'jaune', pos: 'adjective', ipa: 'ʒon', en: 'yellow', vi: 'vàng',
    ex: { fr: 'Les bananes sont jaunes.', en: 'Bananas are yellow.', vi: 'Chuối có màu vàng.' }, note: null },
  { id: 'v-gris', fr: 'gris / grise', pos: 'adjective', ipa: 'ɡʁi, ɡʁiz', en: 'grey', vi: 'xám',
    ex: { fr: 'J’ai une veste grise.', en: 'I have a grey jacket.', vi: 'Tôi có một cái áo khoác xám.' }, note: L('The s is silent in gris, heard in grise [ɡʁiz].', 'Chữ s câm trong gris, được đọc trong grise [ɡʁiz].') },
  { id: 'v-rose', fr: 'rose', pos: 'adjective', ipa: 'ʁoz', en: 'pink', vi: 'hồng',
    ex: { fr: 'Ces chaussures roses sont jolies.', en: 'These pink shoes are pretty.', vi: 'Đôi giày hồng này đẹp.' }, note: L('une rose = a rose (the flower).', 'une rose = hoa hồng.') },
  { id: 'v-orange', fr: 'orange', pos: 'adjective', ipa: 'ɔ.ʁɑ̃ʒ', en: 'orange', vi: 'cam',
    ex: { fr: 'des tee-shirts orange', en: 'orange T-shirts', vi: 'những cái áo phông màu cam' }, note: L('Never changes: orange, like marron, comes from a fruit.', 'Không bao giờ thay đổi: orange, giống marron, có nguồn gốc từ tên một loại quả.') },
  { id: 'v-violet', fr: 'violet / violette', pos: 'adjective', ipa: 'vjɔ.lɛ, vjɔ.lɛt', en: 'purple', vi: 'tím',
    ex: { fr: 'une jupe violette', en: 'a purple skirt', vi: 'một cái chân váy tím' }, note: L('-et → -ette in the feminine.', '-et → -ette ở giống cái.') },
];

const day = {
  ...meta(10, 2, 'a1', L('Red, white, grey: colours by ear', 'Đỏ, trắng, xám: nghe màu sắc')),
  prerequisites: ['fr-a1-w10-d01'],
  outcomes: [
    { id: 'o-colours', ...L('Name colours and make them agree with the noun.', 'Gọi tên màu sắc và hòa hợp chúng với danh từ.') },
    { id: 'o-eu-sounds', ...L('Hear and say [ø] (bleu, deux) and [œ] (sœur, heure).', 'Nghe và nói [ø] (bleu, deux) và [œ] (sœur, heure).') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w10d02-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 6, 60: 8 }, outcomes: ['o-colours'],
      title: L('New words: colours', 'Từ mới: màu sắc'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w10d02-v-match', 'vocabulary', 'colours', L('Match each colour with its meaning.', 'Nối mỗi màu với nghĩa của nó.'),
          [['rouge', L('red', 'đỏ')], ['blanc', L('white', 'trắng')], ['jaune', L('yellow', 'vàng')], ['gris', L('grey', 'xám')], ['rose', L('pink', 'hồng')], ['violet', L('purple', 'tím')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w10d02-v-e1', 'vocabulary', 'colours', L('Review from week 5: “noir” is…', 'Ôn tuần 5: “noir” là…'), ['brown', 'black', 'blue'], 1, L('noir = black; marron = brown; bleu = blue.', 'noir = đen; marron = nâu; bleu = xanh dương.'), { optionsVi: ['nâu', 'đen', 'xanh dương'] }),
      ],
    },
    {
      id: 'w10d02-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 9, 60: 12 }, outcomes: ['o-colours'],
      title: L('Grammar: colour adjectives', 'Ngữ pháp: tính từ chỉ màu'),
      grammarTopic: { id: 'g-colours', level: 'a1', title: L('Colour adjectives: position and agreement; en + colour', 'Tính từ chỉ màu: vị trí và hòa hợp; en + màu') },
      steps: [
        info('w10d02-g-i1', L('After the noun, and they agree', 'Đứng sau danh từ, và phải hòa hợp'), [
          { t: 'objective', text: L('By the end of this lesson you can describe clothes with their colour.', 'Cuối bài, bạn có thể miêu tả quần áo cùng màu sắc của chúng.') },
          { t: 'p', text: L('Colours come after the noun and agree like other adjectives (week 5): -e for feminine, -s for plural.', 'Màu sắc đứng sau danh từ và hòa hợp như các tính từ khác (tuần 5): thêm -e cho giống cái, -s cho số nhiều.') },
          { t: 'table', head: [L('Type', 'Loại'), L('Masculine', 'Giống đực'), L('Feminine', 'Giống cái'), L('Plural', 'Số nhiều')], rows: [
            [L('regular', 'quy tắc'), 'un pull vert', 'une robe verte', 'des chaussures vertes'],
            [L('ends in -e', 'kết thúc bằng -e'), 'un pull rouge', 'une robe rouge', 'des pulls rouges'],
            [L('irregular', 'bất quy tắc'), 'un pull blanc', 'une robe blanche', 'des robes blanches'],
            [L('never changes', 'không đổi'), 'un pull marron', 'une veste orange', 'des chaussures marron']] },
          { t: 'p', text: L('porter = to wear (a regular -er verb): Je porte un pull bleu. Elle porte une robe rouge.', 'porter = mặc, mang (động từ -er có quy tắc): Je porte un pull bleu. Elle porte une robe rouge.') },
          { t: 'p', text: L('To ask about other colours, use en + colour: Vous avez cette robe en bleu ? — Oui, en bleu et en noir.', 'Để hỏi màu khác, dùng en + màu: Vous avez cette robe en bleu ? — Oui, en bleu et en noir.') },
          { t: 'mistakes', rows: [
            ['une rouge robe', 'une robe rouge', L('Colours go after the noun.', 'Màu sắc đứng sau danh từ.')],
            ['une chemise blanc', 'une chemise blanche', L('Feminine of blanc: blanche.', 'Giống cái của blanc: blanche.')],
            ['des chaussures marrons', 'des chaussures marron', L('marron and orange never change.', 'marron và orange không bao giờ thay đổi.')]] },
        ]),
        mcq('w10d02-g-e1', 'grammar', 'colours', L('une jupe …', 'une jupe …'), ['noire', 'noir', 'noirs'], 0, L('jupe (f.): noire.', 'jupe (c): noire.')),
        mcq('w10d02-g-e2', 'grammar', 'colours', L('une chemise …', 'une chemise …'), ['blanche', 'blanc', 'blancs'], 0, L('blanc → blanche.', 'blanc → blanche.')),
        text('w10d02-g-e3', 'grammar', 'colours', L('Complete with gris: des pantalons ___', 'Hoàn thành với gris: des pantalons ___'), ['gris'], L('gris already ends in -s: des pantalons gris.', 'gris đã kết thúc bằng -s: des pantalons gris.'), { frame: 'des pantalons ___' }),
        text('w10d02-g-e4', 'grammar', 'colours', L('Complete with vert: des chaussures ___', 'Hoàn thành với vert: des chaussures ___'), ['vertes'], L('chaussures (f. pl.): vertes.', 'chaussures (c, số nhiều): vertes.'), { frame: 'des chaussures ___' }),
        mcq('w10d02-g-e5', 'grammar', 'colours', L('des vestes …', 'des vestes …'), ['oranges', 'orange', 'orangés'], 1, L('orange never changes.', 'orange không bao giờ thay đổi.')),
        text('w10d02-g-e6', 'grammar', 'colours', L('Translate: “a purple dress”', 'Dịch: “một chiếc váy tím”'), ['une robe violette'], L('une robe violette (-ette).', 'une robe violette (-ette).')),
        order('w10d02-g-e7', 'grammar', 'colours', L('Put the words in order: “Do you have this jumper in red?”', 'Sắp xếp các từ: “Anh/chị có cái áo len này màu đỏ không?”'),
          ['Vous', 'avez', 'ce', 'pull', 'en', 'rouge'], L('Vous avez ce pull en rouge ?', 'Vous avez ce pull en rouge ?'), ['rouge', 'pull', 'Vous', 'en', 'ce', 'avez']),
      ],
    },
    {
      id: 'w10d02-listen', type: 'listening', skill: 'listening', minutes: { 45: 18, 60: 24 }, outcomes: ['o-colours', 'o-eu-sounds'],
      title: L('Listening and pronunciation: bleu or sœur?', 'Nghe và phát âm: bleu hay sœur?'),
      steps: [
        info('w10d02-l-i1', L('Two sounds for eu', 'Hai cách đọc eu'), [
          { t: 'p', text: L('eu and œu have two sounds. [ø] is closed: round your lips as for [o] and say [e]. [œ] is more open: lips rounded, mouth a little wider.', 'eu và œu có hai cách đọc. [ø] là âm đóng: tròn môi như khi nói [o] và phát âm [e]. [œ] mở hơn: môi tròn, miệng mở rộng hơn một chút.') },
          { t: 'table', head: [L('Sound', 'Âm'), L('When', 'Khi nào'), L('Examples', 'Ví dụ')], rows: [
            ['[ø]', L('at the end of a syllable (nothing pronounced after it)', 'ở cuối âm tiết (không có âm nào được đọc sau nó)'), 'bleu, deux, je veux, il peut'],
            ['[œ]', L('before a pronounced consonant', 'trước một phụ âm được đọc'), 'sœur, heure, couleur, jeune, ils veulent']] },
          { t: 'say', items: [['bleu', 'blø'], ['deux', 'dø'], ['sœur', 'sœʁ'], ['la couleur', 'la ku.lœʁ'], ['jeune', 'ʒœn']] },
          { t: 'tip', text: L('Exception to remember: -euse is [øz]: vendeuse [vɑ̃.døz], sérieuse.', 'Ngoại lệ cần nhớ: -euse đọc là [øz]: vendeuse [vɑ̃.døz], sérieuse.') },
        ]),
        { id: 'w10d02-l-rep', kind: 'repeat', heading: L('Listen and repeat', 'Nghe và nhắc lại'), items: [
          { fr: 'un pull bleu', ipa: 'œ̃ pyl blø' }, { fr: 'deux chemises', ipa: 'dø ʃə.miz' },
          { fr: 'Quelle couleur ?', ipa: 'kɛl ku.lœʁ' }, { fr: 'Ma sœur est jeune.', ipa: 'ma sœʁ ɛ ʒœn' }] },
        mcq('w10d02-l-q1', 'pronunciation', 'colours', L('Listen. [ø] or [œ]?', 'Nghe. [ø] hay [œ]?'), ['[ø] as in bleu', '[œ] as in sœur'], 0, L('deux [dø]: nothing after eu.', 'deux [dø]: sau eu không có âm nào.'), { audio: 'deux', optionsVi: ['[ø] như trong bleu', '[œ] như trong sœur'] }),
        mcq('w10d02-l-q2', 'pronunciation', 'colours', L('Listen. [ø] or [œ]?', 'Nghe. [ø] hay [œ]?'), ['[ø] as in bleu', '[œ] as in sœur'], 1, L('couleur [ku.lœʁ]: a pronounced r after eu.', 'couleur [ku.lœʁ]: có r được đọc sau eu.'), { audio: 'couleur', optionsVi: ['[ø] như trong bleu', '[œ] như trong sœur'] }),
        mcq('w10d02-l-q3', 'listening', 'colours', L('Listen. Masculine or feminine?', 'Nghe. Giống đực hay giống cái?'), ['masculine (blanc)', 'feminine (blanche)'], 1, L('[blɑ̃ʃ]: blanche.', '[blɑ̃ʃ]: blanche.'), { audio: 'Elle est blanche.', optionsVi: ['giống đực (blanc)', 'giống cái (blanche)'] }),
        mcq('w10d02-l-q4', 'listening', 'colours', L('Listen. Masculine or feminine?', 'Nghe. Giống đực hay giống cái?'), ['masculine (gris)', 'feminine (grise)'], 0, L('[ɡʁi], no [z]: gris.', '[ɡʁi], không có [z]: gris.'), { audio: 'Il est gris.', optionsVi: ['giống đực (gris)', 'giống cái (grise)'] }),
        { id: 'w10d02-l-d1', kind: 'dialogue', heading: L('A dress for the concert', 'Một chiếc váy cho buổi hòa nhạc'), context: L('Sofia wants a dress for Kenji’s piano concert. She goes to Chloé’s shop.', 'Sofia muốn một chiếc váy cho buổi hòa nhạc piano của Kenji. Cô ấy đến cửa hàng của Chloé.'), lines: [
          { sp: 'Sofia', fr: 'Bonjour Chloé ! Je cherche une robe pour le concert de Kenji.', en: 'Hello Chloé! I’m looking for a dress for Kenji’s concert.', vi: 'Chào Chloé! Mình tìm một chiếc váy cho buổi hòa nhạc của Kenji.' },
          { sp: 'Chloé', fr: 'Regarde cette robe noire. Elle est très jolie !', en: 'Look at this black dress. It’s very pretty!', vi: 'Xem chiếc váy đen này này. Đẹp lắm!' },
          { sp: 'Sofia', fr: 'Oui, mais je n’aime pas beaucoup le noir. Elle existe en rouge ?', en: 'Yes, but I don’t really like black. Does it come in red?', vi: 'Ừ, nhưng mình không thích màu đen lắm. Có màu đỏ không?' },
          { sp: 'Chloé', fr: 'Non, en bleu ou en vert.', en: 'No, in blue or green.', vi: 'Không, có màu xanh dương hoặc xanh lá.' },
          { sp: 'Sofia', fr: 'En vert, c’est parfait ! Et ces chaussures blanches, c’est combien ?', en: 'Green is perfect! And these white shoes, how much are they?', vi: 'Màu xanh lá thì tuyệt! Còn đôi giày trắng này bao nhiêu tiền?' },
          { sp: 'Chloé', fr: 'Quarante-neuf euros.', en: 'Forty-nine euros.', vi: 'Bốn mươi chín euro.' }],
          glossary: [['Elle existe en rouge ?', L('Does it come in red? (exister = to exist)', 'Có màu đỏ không? (exister = tồn tại, có)')], ['parfait', L('perfect', 'hoàn hảo')]] },
        mcq('w10d02-l-q5', 'listening', 'colours', L('Which colour does Sofia not like much?', 'Sofia không thích màu nào lắm?'), ['Red', 'Black', 'Green'], 1, L('je n’aime pas beaucoup le noir.', 'je n’aime pas beaucoup le noir.'), { optionsVi: ['Đỏ', 'Đen', 'Xanh lá'] }),
        mcq('w10d02-l-q6', 'listening', 'colours', L('Which colour does she choose?', 'Cô ấy chọn màu nào?'), ['Green', 'Blue', 'Red'], 0, L('En vert, c’est parfait !', 'En vert, c’est parfait !'), { optionsVi: ['Xanh lá', 'Xanh dương', 'Đỏ'] }),
        mcq('w10d02-l-q7', 'listening', 'numbers', L('How much are the white shoes?', 'Đôi giày trắng giá bao nhiêu?'), ['49 €', '59 €', '45 €'], 0, L('Quarante-neuf euros.', 'Quarante-neuf euros.')),
        dictation('w10d02-l-dict1', 'Une chemise blanche et un pull bleu.', L('blanche (f.) with -che; bleu (m.) with no -e.', 'blanche (c) có -che; bleu (đ) không có -e.')),
      ],
    },
    {
      id: 'w10d02-produce', type: 'production', skill: 'speaking', minutes: { 45: 6, 60: 8 }, outcomes: ['o-colours'],
      title: L('Speaking and writing: what are you wearing?', 'Nói và viết: bạn đang mặc gì?'),
      steps: [
        { id: 'w10d02-s1', kind: 'speak', skill: 'speaking',
          prompt: L('A friend asks what you are wearing today. Describe two or three items with their colours.', 'Một người bạn hỏi hôm nay bạn mặc gì. Miêu tả hai hoặc ba món đồ cùng màu sắc.'),
          question: 'Tu portes quoi aujourd’hui ?', reference: 'Aujourd’hui, je porte un pantalon noir, une chemise blanche et des chaussures marron.' },
        { id: 'w10d02-w1', kind: 'write', skill: 'writing', optional45: true,
          prompt: L('Write what you are wearing today (two or three items with colours). Start with: Aujourd’hui, je porte…', 'Viết hôm nay bạn mặc gì (hai hoặc ba món đồ kèm màu sắc). Bắt đầu bằng: Aujourd’hui, je porte…'),
          model: 'Aujourd’hui, je porte un pull gris, un pantalon bleu et des chaussures blanches.',
          hints: [{ re: '(?<![a-zà-ÿœ])(rouges?|blanc|blancs|blanches?|jaunes?|gris|grises?|roses?|orange|violets?|violettes?|bleus?|bleues?|verts?|vertes?|noirs?|noires?|marron)(?![a-zà-ÿœ])', label: L('A colour.', 'Đã có màu sắc.'), miss: L('Add colours: un pull gris, une jupe noire…', 'Thêm màu sắc: un pull gris, une jupe noire…') }],
          checklist: [L('Colour after the noun.', 'Màu đứng sau danh từ.'), L('Agreement: une chemise blanche, des chaussures noires; marron and orange never change.', 'Hòa hợp: une chemise blanche, des chaussures noires; marron và orange không đổi.')] },
      ],
    },
    {
      id: 'w10d02-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 6, 60: 8 }, outcomes: ['o-colours', 'o-eu-sounds'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        mcq('w10d02-c1', 'grammar', 'colours', L('des chaussures …', 'des chaussures …'), ['marron', 'marrons', 'noir'], 0, L('marron never changes.', 'marron không bao giờ thay đổi.')),
        mcq('w10d02-c2', 'pronunciation', 'colours', L('Which word has the sound [œ] (as in sœur)?', 'Từ nào có âm [œ] (như trong sœur)?'), ['bleu', 'deux', 'heure'], 2, L('heure [œʁ]: a pronounced r after eu.', 'heure [œʁ]: có r được đọc sau eu.')),
        text('w10d02-c3', 'grammar', 'demonstratives', L('Review from day 1: ___ robe est jolie.', 'Ôn ngày 1: ___ robe est jolie.'), ['Cette'], L('robe (f.): cette.', 'robe (c): cette.'), { frame: '___ robe est jolie.' }),
      ],
    },
  ],
};

day.provenance.created = '2026-11-30';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-11-30', by: 'Claude (AI acting as French teacher) + automated QA', notes: "A non-word distractor (blance) and a doubtful one (marronnes) replaced. A Sofia line used an object pronoun (Vous l’avez en rouge ?); now “Elle existe en rouge ?”. The couleur note wrongly implied most -eur nouns are masculine; rewritten. porter introduced explicitly. Answers rebalanced (62% → 54%). Checked: colour agreement (blanc/blanche, violet/violette, gris/grise; marron and orange invariable), en + colour, the [ø] / [œ] rule and the -euse exception, IPA." };

require('./_culture')(day);
module.exports = day;
