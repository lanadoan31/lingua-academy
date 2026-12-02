// Week 5 · Day 2 — Describing people: hearing masculine and feminine adjectives. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-grand', fr: 'grand / grande', pos: 'adjective', ipa: 'ɡʁɑ̃, ɡʁɑ̃d', en: 'tall; big', vi: 'cao; to, lớn',
    ex: { fr: 'Théo est grand et sa sœur est grande aussi.', en: 'Théo is tall and his sister is tall too.', vi: 'Théo cao và em gái anh ấy cũng cao.' },
    note: L('mon grand frère = my older brother (not necessarily tall).', 'mon grand frère = anh trai tôi (không nhất thiết là cao).') },
  { id: 'v-petit', fr: 'petit / petite', pos: 'adjective', ipa: 'pə.ti, pə.tit', en: 'short (person); small, little', vi: 'thấp (người); nhỏ, bé',
    ex: { fr: 'Ma grand-mère est petite.', en: 'My grandmother is short.', vi: 'Bà tôi thấp.' },
    note: L('mon petit frère = my younger brother.', 'mon petit frère = em trai tôi.') },
  { id: 'v-jeune', fr: 'jeune', pos: 'adjective', ipa: 'ʒœn', en: 'young', vi: 'trẻ',
    ex: { fr: 'Ta tante est jeune !', en: 'Your aunt is young!', vi: 'Cô của bạn trẻ thật!' },
    note: L('Already ends in -e: the same form for men and women.', 'Đã kết thúc bằng -e: nam và nữ dùng cùng một dạng.') },
  { id: 'v-agee', fr: 'âgé / âgée', pos: 'adjective', ipa: 'ɑ.ʒe', en: 'old, elderly (polite)', vi: 'lớn tuổi, cao tuổi (lịch sự)',
    ex: { fr: 'Mon grand-père est âgé, mais il est sportif.', en: 'My grandfather is elderly, but he is sporty.', vi: 'Ông tôi đã cao tuổi, nhưng ông rất năng vận động.' },
    note: L('More polite than vieux (old) for people. âgé and âgée sound the same.', 'Lịch sự hơn vieux (già) khi nói về người. âgé và âgée đọc giống nhau.') },
  { id: 'v-blond', fr: 'blond / blonde', pos: 'adjective', ipa: 'blɔ̃, blɔ̃d', en: 'blond, fair-haired', vi: 'tóc vàng',
    ex: { fr: 'Jules est blond.', en: 'Jules is blond.', vi: 'Jules tóc vàng.' }, note: null },
  { id: 'v-brun', fr: 'brun / brune', pos: 'adjective', ipa: 'bʁɛ̃, bʁyn', en: 'dark-haired', vi: 'tóc nâu sẫm, tóc đen',
    ex: { fr: 'Carmen est brune.', en: 'Carmen has dark hair.', vi: 'Carmen tóc sẫm màu.' },
    note: L('brun has a nasal vowel; in brune the vowel is [y] and the n is pronounced. (Some speakers say brun as [bʁœ̃].)', 'brun có nguyên âm mũi; trong brune nguyên âm là [y] và chữ n được đọc. (Một số người đọc brun là [bʁœ̃].)') },
  { id: 'v-gentil', fr: 'gentil / gentille', pos: 'adjective', ipa: 'ʒɑ̃.ti, ʒɑ̃.tij', en: 'kind, nice', vi: 'tốt bụng, dễ thương',
    ex: { fr: 'Ta mère est très gentille.', en: 'Your mother is very kind.', vi: 'Mẹ bạn rất tốt bụng.' },
    note: L('The feminine doubles the l: gentille [ʒɑ̃.tij].', 'Dạng giống cái gấp đôi chữ l: gentille [ʒɑ̃.tij].') },
  { id: 'v-sympa', fr: 'sympa', pos: 'adjective', ipa: 'sɛ̃.pa', en: 'nice, friendly (informal)', vi: 'dễ mến, thân thiện (thân mật)',
    ex: { fr: 'Ton frère est sympa.', en: 'Your brother is nice.', vi: 'Anh trai bạn dễ mến thật.' },
    note: L('Short for sympathique. Same form for men and women; plural sympas.', 'Viết tắt của sympathique. Nam và nữ cùng một dạng; số nhiều là sympas.') },
];

const day = {
  ...meta(5, 2, 'a1', L('Describing people: hearing he or she', 'Miêu tả người: nghe ra nam hay nữ')),
  prerequisites: ['fr-a1-w05-d01'],
  outcomes: [
    { id: 'o-adj-fem', ...L('Make adjectives feminine and plural.', 'Chuyển tính từ sang giống cái và số nhiều.') },
    { id: 'o-adj-hear', ...L('Hear when an adjective is feminine (a pronounced final consonant).', 'Nghe ra khi nào tính từ ở giống cái (phụ âm cuối được đọc).') },
    { id: 'o-describe-listen', ...L('Understand short descriptions of family members.', 'Hiểu các đoạn miêu tả ngắn về người trong gia đình.') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w05d02-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 6, 60: 8 }, outcomes: ['o-describe-listen'],
      title: L('New words: describing people', 'Từ mới: miêu tả người'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w05d02-v-match', 'vocabulary', 'appearance', L('Match each adjective with its meaning.', 'Nối mỗi tính từ với nghĩa của nó.'),
          [['grand', L('tall', 'cao')], ['petit', L('short, small', 'thấp, nhỏ')], ['jeune', L('young', 'trẻ')],
           ['blond', L('fair-haired', 'tóc vàng')], ['brun', L('dark-haired', 'tóc sẫm màu')], ['gentil', L('kind', 'tốt bụng')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w05d02-v-e1', 'vocabulary', 'family', L('Léa says “mon grand frère”. What does she mean?', 'Léa nói “mon grand frère”. Cô ấy muốn nói gì?'), ['my older brother', 'my tall father', 'my younger brother'], 0,
          L('grand frère = older brother; petit frère = younger brother.', 'grand frère = anh trai; petit frère = em trai.'), { optionsVi: ['anh trai tôi', 'bố tôi, người cao', 'em trai tôi'] }),
      ],
    },
    {
      id: 'w05d02-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 12, 60: 15 }, outcomes: ['o-adj-fem', 'o-adj-hear'],
      title: L('Grammar: feminine and plural adjectives', 'Ngữ pháp: tính từ giống cái và số nhiều'),
      grammarTopic: { id: 'g-adj-agreement', level: 'a1', title: L('Adjective agreement: feminine and plural', 'Hòa hợp tính từ: giống cái và số nhiều') },
      steps: [
        info('w05d02-g-i1', L('Add -e, and listen for the last consonant', 'Thêm -e, và nghe phụ âm cuối'), [
          { t: 'objective', text: L('By the end of this lesson you can describe a man or a woman and hear which one is being described.', 'Cuối bài, bạn có thể miêu tả một người nam hay nữ và nghe ra người được miêu tả là ai.') },
          { t: 'p', text: L('An adjective agrees with the person it describes. For a woman, add -e. You already know this from nationalities: français / française.', 'Tính từ hòa hợp với người được miêu tả. Với nữ, thêm -e. Bạn đã biết điều này qua quốc tịch: français / française.') },
          { t: 'table', head: [L('Man', 'Nam'), L('Woman', 'Nữ'), L('What you hear', 'Điều bạn nghe')], rows: [
            ['petit [pə.ti]', 'petite [pə.tit]', L('the t is pronounced', 'chữ t được đọc')],
            ['grand [ɡʁɑ̃]', 'grande [ɡʁɑ̃d]', L('the d is pronounced', 'chữ d được đọc')],
            ['blond [blɔ̃]', 'blonde [blɔ̃d]', L('the d is pronounced', 'chữ d được đọc')],
            ['brun [bʁɛ̃]', 'brune [bʁyn]', L('the nasal vowel becomes [y] + [n]', 'nguyên âm mũi thành [y] + [n]')],
            ['gentil [ʒɑ̃.ti]', 'gentille [ʒɑ̃.tij]', L('-ille: [ij]', '-ille: [ij]')],
            ['âgé, jeune, sympa', 'âgée, jeune, sympa', L('no difference', 'không khác nhau')]] },
          { t: 'tip', text: L('A consonant that is silent at the end of the masculine is often pronounced in the feminine, because the -e protects it.', 'Phụ âm cuối không đọc ở dạng giống đực thường được đọc ở dạng giống cái, vì có chữ -e “giữ” nó lại.') },
        ]),
        info('w05d02-g-i2', L('Plural: add a silent -s', 'Số nhiều: thêm -s không đọc'), [
          { t: 'examples', rows: [
            ['Mes frères sont grands.', L('My brothers are tall.', 'Các anh trai tôi cao.')],
            ['Mes sœurs sont petites.', L('My sisters are short.', 'Các chị em gái tôi thấp.')],
            ['Mes parents sont sympas.', L('My parents are nice.', 'Bố mẹ tôi dễ mến.')]] },
          { t: 'p', text: L('For a mixed group (men and women), use the masculine plural: Théo et Léa sont grands.', 'Với nhóm có cả nam và nữ, dùng giống đực số nhiều: Théo et Léa sont grands.') },
          { t: 'mistakes', rows: [
            ['Ma mère est petit.', 'Ma mère est petite.', L('A woman: add -e.', 'Người nữ: thêm -e.')],
            ['Elle est gentile.', 'Elle est gentille.', L('Double l: gentille.', 'Gấp đôi l: gentille.')],
            ['Mes frères sont grand.', 'Mes frères sont grands.', L('Plural: add -s (silent).', 'Số nhiều: thêm -s (không đọc).')]] },
        ]),
        text('w05d02-g-e1', 'grammar', 'adjectives', L('Complete with petit: Ma sœur est ___.', 'Hoàn thành với petit: Ma sœur est ___.'), ['petite'], L('A woman: petite.', 'Người nữ: petite.'), { frame: 'Ma sœur est ___.' }),
        text('w05d02-g-e2', 'grammar', 'adjectives', L('Complete with gentil: Ta tante est ___.', 'Hoàn thành với gentil: Ta tante est ___.'), ['gentille'], L('gentille — double l.', 'gentille — gấp đôi l.'), { frame: 'Ta tante est ___.' }),
        text('w05d02-g-e3', 'grammar', 'adjectives', L('Complete with grand: Mes frères sont ___.', 'Hoàn thành với grand: Mes frères sont ___.'), ['grands'], L('Masculine plural: grands.', 'Giống đực số nhiều: grands.'), { frame: 'Mes frères sont ___.' }),
        text('w05d02-g-e4', 'grammar', 'adjectives', L('Complete with blond: Mes cousines sont ___.', 'Hoàn thành với blond: Mes cousines sont ___.'), ['blondes'], L('Feminine plural: blondes. (une cousine = a female cousin)', 'Giống cái số nhiều: blondes. (une cousine = chị/em họ nữ)'), { frame: 'Mes cousines sont ___.' }),
        mcq('w05d02-g-e5', 'grammar', 'adjectives', L('Mon grand-père et ma grand-mère sont …', 'Mon grand-père et ma grand-mère sont …'), ['âgées', 'âgé', 'âgés'], 2, L('A man and a woman: masculine plural, âgés.', 'Một nam và một nữ: giống đực số nhiều, âgés.')),
        mcq('w05d02-g-e6', 'pronunciation', 'adjectives', L('In which pair do the two forms sound the same?', 'Cặp nào có hai dạng đọc giống nhau?'), ['petit / petite', 'âgé / âgée', 'brun / brune'], 1, L('âgé and âgée are both [ɑ.ʒe].', 'âgé và âgée đều đọc là [ɑ.ʒe].')),
        mcq('w05d02-g-e7', 'listening', 'adjectives', L('Listen. Is it about a man or a woman?', 'Nghe. Câu nói về một người nam hay nữ?'), ['a man', 'a woman', 'you can’t tell'], 1,
          L('mon ami and mon amie sound the same, but grande [ɡʁɑ̃d] tells you it is a woman.', 'mon ami và mon amie đọc giống nhau, nhưng grande [ɡʁɑ̃d] cho biết đó là một người nữ.'), { audio: 'Mon amie est grande.', optionsVi: ['một người nam', 'một người nữ', 'không biết được'] }),
        mcq('w05d02-g-e8', 'listening', 'adjectives', L('Listen. Is it about a man or a woman?', 'Nghe. Câu nói về một người nam hay nữ?'), ['a man', 'a woman', 'you can’t tell'], 0,
          L('petit [pə.ti] without [t]: a man.', 'petit [pə.ti] không có [t]: một người nam.'), { audio: 'Mon ami est petit.', optionsVi: ['một người nam', 'một người nữ', 'không biết được'] }),
        mcq('w05d02-g-e9', 'listening', 'adjectives', L('Listen. Is it about a man or a woman?', 'Nghe. Câu nói về một người nam hay nữ?'), ['a man', 'a woman', 'you can’t tell'], 2,
          L('mon ami / mon amie and jeune all sound the same: you can’t tell by ear.', 'mon ami / mon amie và jeune đều đọc giống nhau: không thể nghe ra.'), { audio: 'Mon ami est jeune.', optionsVi: ['một người nam', 'một người nữ', 'không biết được'] }),
      ],
    },
    {
      id: 'w05d02-listen', type: 'listening', skill: 'listening', minutes: { 45: 17, 60: 22 }, outcomes: ['o-describe-listen', 'o-adj-hear'],
      title: L('Listening: brothers and sisters', 'Nghe: anh chị em'),
      steps: [
        { id: 'w05d02-l-d1', kind: 'dialogue', heading: L('Léa’s brothers', 'Các anh em trai của Léa'), context: L('Léa shows Minh a photo of her brothers.', 'Léa cho Minh xem ảnh các anh em trai của cô.'), lines: [
          { sp: 'Léa', fr: 'Voici mes frères. Théo, c’est mon grand frère. Il a vingt-quatre ans.', en: 'Here are my brothers. Théo is my older brother. He’s twenty-four.', vi: 'Đây là các anh em trai mình. Théo là anh trai mình. Anh ấy hai mươi bốn tuổi.' },
          { sp: 'Minh', fr: 'Il est grand et brun, comme toi !', en: 'He’s tall and dark-haired, like you!', vi: 'Anh ấy cao và tóc sẫm, giống bạn!' },
          { sp: 'Léa', fr: 'Oui. Et le petit blond, c’est Jules, mon petit frère. Il a quatorze ans.', en: 'Yes. And the little blond one is Jules, my younger brother. He’s fourteen.', vi: 'Ừ. Còn cậu bé tóc vàng là Jules, em trai mình. Em ấy mười bốn tuổi.' },
          { sp: 'Minh', fr: 'Il est sympa ?', en: 'Is he nice?', vi: 'Em ấy có dễ thương không?' },
          { sp: 'Léa', fr: 'Très gentil ! Et voilà Max, notre chien. Il est petit, mais il adore jouer.', en: 'Very kind! And there’s Max, our dog. He’s small, but he loves playing.', vi: 'Rất ngoan! Còn đây là Max, con chó nhà mình. Nó nhỏ, nhưng rất thích chơi.' }],
          glossary: [['comme toi', L('like you', 'giống bạn')], ['notre chien', L('our dog (notre: day 4)', 'con chó của chúng tôi (notre: ngày 4)')]] },
        mcq('w05d02-l-q1', 'listening', 'age', L('How old is Théo?', 'Théo bao nhiêu tuổi?'), ['14', '24', '34'], 1, L('Il a vingt-quatre ans.', 'Il a vingt-quatre ans.')),
        mcq('w05d02-l-q2', 'listening', 'appearance', L('Who is blond?', 'Ai tóc vàng?'), ['Théo', 'Léa', 'Jules'], 2, L('le petit blond, c’est Jules.', 'le petit blond, c’est Jules.')),
        mcq('w05d02-l-q3', 'listening', 'family', L('Is Théo older or younger than Léa?', 'Théo lớn hay nhỏ tuổi hơn Léa?'), ['Older', 'Younger', 'The same age'], 0,
          L('mon grand frère = my older brother.', 'mon grand frère = anh trai tôi.'), { optionsVi: ['Lớn tuổi hơn', 'Nhỏ tuổi hơn', 'Bằng tuổi'] }),
        { id: 'w05d02-l-d2', kind: 'dialogue', heading: L('A visit from Madrid', 'Khách đến từ Madrid'), context: L('In the flat-share kitchen, Paul asks Sofia about her sister.', 'Trong bếp của căn hộ ở ghép, Paul hỏi Sofia về chị gái cô.'), lines: [
          { sp: 'Paul', fr: 'Ta sœur arrive ce week-end ?', en: 'Is your sister arriving this weekend?', vi: 'Chị bạn đến vào cuối tuần này à?' },
          { sp: 'Sofia', fr: 'Oui ! Carmen est petite et brune, et elle est très sympa.', en: 'Yes! Carmen is short and dark-haired, and she’s very nice.', vi: 'Ừ! Carmen thấp, tóc sẫm, và chị ấy dễ mến lắm.' },
          { sp: 'Paul', fr: 'Elle est jeune ?', en: 'Is she young?', vi: 'Chị ấy còn trẻ không?' },
          { sp: 'Sofia', fr: 'Elle a trente-deux ans. Son mari s’appelle Diego. Il est grand et blond.', en: 'She’s thirty-two. Her husband is called Diego. He’s tall and blond.', vi: 'Chị ấy ba mươi hai tuổi. Chồng chị ấy tên là Diego. Anh ấy cao và tóc vàng.' },
          { sp: 'Paul', fr: 'Ils ont des enfants ?', en: 'Do they have children?', vi: 'Họ có con chưa?' },
          { sp: 'Sofia', fr: 'Oui, une petite fille, Lucía. Elle a deux ans.', en: 'Yes, a little girl, Lucía. She’s two.', vi: 'Có, một bé gái, Lucía. Bé hai tuổi.' }],
          glossary: [['arriver', L('to arrive (a regular -er verb)', 'đến (động từ nhóm -er có quy tắc)')], ['une petite fille', L('a little girl (une petite-fille, with a hyphen, is a granddaughter)', 'một bé gái (une petite-fille, có gạch nối, là cháu gái của ông bà)')]] },
        mcq('w05d02-l-q4', 'listening', 'appearance', L('Who is tall and blond?', 'Ai cao và tóc vàng?'), ['Carmen', 'Diego', 'Paul'], 1, L('Son mari s’appelle Diego. Il est grand et blond.', 'Son mari s’appelle Diego. Il est grand et blond.')),
        mcq('w05d02-l-q5', 'listening', 'appearance', L('What is Carmen like?', 'Carmen là người thế nào?'), ['Tall and blond', 'Young and shy', 'Short, dark-haired and nice'], 2,
          L('petite et brune, et elle est très sympa.', 'petite et brune, et elle est très sympa.'), { optionsVi: ['Cao và tóc vàng', 'Trẻ và nhút nhát', 'Thấp, tóc sẫm và dễ mến'] }),
        mcq('w05d02-l-q6', 'listening', 'family', L('Who is Lucía?', 'Lucía là ai?'), ['Carmen and Diego’s daughter', 'Sofia’s grandmother', 'Paul’s sister'], 0,
          L('une petite fille, Lucía — Carmen and Diego’s child, so Sofia’s niece.', 'une petite fille, Lucía — con của Carmen và Diego, tức cháu gái của Sofia.'), { optionsVi: ['Con gái của Carmen và Diego', 'Bà của Sofia', 'Em gái của Paul'] }),
        dictation('w05d02-l-dict1', 'Elle est petite et brune.', L('Feminine: petite, brune — the t and the n are pronounced.', 'Giống cái: petite, brune — chữ t và chữ n được đọc.')),
        dictation('w05d02-l-dict2', 'Mes frères sont grands et blonds.', L('Masculine plural: the -s of grands and blonds is written but silent.', 'Giống đực số nhiều: chữ -s của grands và blonds được viết nhưng không đọc.')),
      ],
    },
    {
      id: 'w05d02-produce', type: 'production', skill: 'speaking', minutes: { 45: 5, 60: 7 }, outcomes: ['o-adj-fem'],
      title: L('Speaking and writing: describe someone', 'Nói và viết: miêu tả một người'),
      steps: [
        { id: 'w05d02-s1', kind: 'speak', skill: 'speaking',
          prompt: L('Describe a brother, sister or friend in two sentences: age and two adjectives.', 'Miêu tả anh chị em hoặc một người bạn trong hai câu: tuổi và hai tính từ.'),
          question: 'Et ta sœur ? Ou ton frère ?', reference: 'Ma sœur a vingt-deux ans. Elle est petite et très gentille.' },
        { id: 'w05d02-w1', kind: 'write', skill: 'writing', optional45: true,
          prompt: L('Write two sentences: one about a man and one about a woman in your family, with the same adjective.', 'Viết hai câu: một câu về một người nam và một câu về một người nữ trong gia đình bạn, với cùng một tính từ.'),
          model: 'Mon père est grand. Ma mère est grande aussi.',
          hints: [
            { re: '(?<![a-zà-ÿœ])(grand|petit|blond|brun|gentil|âgé)(?![a-zà-ÿœ])', label: L('A masculine adjective.', 'Đã có tính từ giống đực.'), miss: L('Describe a man: grand, petit, blond…', 'Miêu tả một người nam: grand, petit, blond…') },
            { re: '(?<![a-zà-ÿœ])(grande|petite|blonde|brune|gentille|âgée)(?![a-zà-ÿœ])', label: L('A feminine adjective.', 'Đã có tính từ giống cái.'), miss: L('Describe a woman: grande, petite, blonde…', 'Miêu tả một người nữ: grande, petite, blonde…') }],
          checklist: [L('-e for a woman; gentil → gentille.', '-e với người nữ; gentil → gentille.'), L('être, not avoir: il est grand.', 'Dùng être, không dùng avoir: il est grand.')] },
      ],
    },
    {
      id: 'w05d02-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 5, 60: 8 }, outcomes: ['o-adj-fem', 'o-adj-hear'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        mcq('w05d02-c1', 'grammar', 'adjectives', L('Choose the correct sentence.', 'Chọn câu đúng.'), ['Ma tante est blond.', 'Ma tante est blonde.', 'Ma tante est blondes.'], 1, L('One woman: blonde.', 'Một người nữ: blonde.')),
        text('w05d02-c2', 'grammar', 'adjectives', L('Complete with brun: Mes cousins sont ___.', 'Hoàn thành với brun: Mes cousins sont ___.'), ['bruns'], L('Masculine plural: bruns.', 'Giống đực số nhiều: bruns.'), { frame: 'Mes cousins sont ___.' }),
        mcq('w05d02-c3', 'grammar', 'possessives', L('Review from day 1: Sofia et … sœur', 'Ôn ngày 1: Sofia et … sœur'), ['son', 'sa', 'ses'], 1, L('sœur is feminine: sa sœur.', 'sœur là giống cái: sa sœur.')),
      ],
    },
  ],
};

day.provenance.created = '2026-11-30';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-11-30', by: 'Claude (AI acting as French teacher) + automated QA', notes: "No language corrections. Checked which feminine forms are audible (petit / petite, brun / brune) and which are not (âgé / âgée, jeune), the “you can’t tell” item (mon ami / mon amie + jeune), and grand frère = older brother." };

require('./_culture')(day);
module.exports = day;
