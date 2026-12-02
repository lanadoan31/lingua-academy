// Week 5 · Day 1 — Family words; possessive adjectives mon / ton / son. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-famille', fr: 'famille', pos: 'noun', gender: 'f', article: 'la', plural: 'familles', ipa: 'fa.mij', en: 'family', vi: 'gia đình',
    ex: { fr: 'Ma famille habite à Hanoï.', en: 'My family lives in Hanoi.', vi: 'Gia đình tôi sống ở Hà Nội.' },
    note: L('-ille sounds [ij], as in fille.', '-ille đọc là [ij], như trong fille.') },
  { id: 'v-pere', fr: 'père', pos: 'noun', gender: 'm', article: 'le', plural: 'pères', ipa: 'pɛʁ', en: 'father', vi: 'bố, cha',
    ex: { fr: 'Mon père est ingénieur.', en: 'My father is an engineer.', vi: 'Bố tôi là kỹ sư.' }, note: null },
  { id: 'v-mere', fr: 'mère', pos: 'noun', gender: 'f', article: 'la', plural: 'mères', ipa: 'mɛʁ', en: 'mother', vi: 'mẹ',
    ex: { fr: 'Ma mère est professeure.', en: 'My mother is a teacher.', vi: 'Mẹ tôi là giáo viên.' }, note: null },
  { id: 'v-parent', fr: 'parent', pos: 'noun', gender: 'm', article: 'le', plural: 'parents', ipa: 'pa.ʁɑ̃', en: 'parent; (plural) parents', vi: 'bố hoặc mẹ; (số nhiều) bố mẹ',
    ex: { fr: 'Mes parents habitent à Hué.', en: 'My parents live in Hue.', vi: 'Bố mẹ tôi sống ở Huế.' },
    note: L('Mostly used in the plural: mes parents = my mother and father.', 'Thường dùng ở số nhiều: mes parents = bố mẹ tôi.') },
  { id: 'v-fils', fr: 'fils', pos: 'noun', gender: 'm', article: 'le', plural: 'fils', ipa: 'fis', en: 'son', vi: 'con trai',
    ex: { fr: 'Ils ont un fils et une fille.', en: 'They have a son and a daughter.', vi: 'Họ có một con trai và một con gái.' },
    note: L('The l is silent and the s is pronounced: [fis]. Same form in the plural.', 'Chữ l không đọc và chữ s được đọc: [fis]. Số nhiều giữ nguyên.') },
  { id: 'v-mari', fr: 'mari', pos: 'noun', gender: 'm', article: 'le', plural: 'maris', ipa: 'ma.ʁi', en: 'husband', vi: 'chồng',
    ex: { fr: 'Son mari est médecin.', en: 'Her husband is a doctor.', vi: 'Chồng cô ấy là bác sĩ.' },
    note: L('For “wife”, French uses femme (also “woman”): sa femme.', 'Để nói “vợ”, tiếng Pháp dùng femme (cũng có nghĩa “người phụ nữ”): sa femme.') },
  { id: 'v-grandpere', fr: 'grand-père', pos: 'noun', gender: 'm', article: 'le', plural: 'grands-pères', ipa: 'ɡʁɑ̃.pɛʁ', en: 'grandfather', vi: 'ông',
    ex: { fr: 'Mon grand-père a quatre-vingts ans.', en: 'My grandfather is eighty.', vi: 'Ông tôi tám mươi tuổi.' },
    note: L('Plural: grands-pères — both parts change. (quatre-vingts = 80: numbers above 69 come in week 6.)', 'Số nhiều: grands-pères — cả hai phần đều đổi. (quatre-vingts = 80: các số trên 69 sẽ học ở tuần 6.)') },
  { id: 'v-grandmere', fr: 'grand-mère', pos: 'noun', gender: 'f', article: 'la', plural: 'grands-mères', ipa: 'ɡʁɑ̃.mɛʁ', en: 'grandmother', vi: 'bà',
    ex: { fr: 'Ma grand-mère cuisine très bien.', en: 'My grandmother cooks very well.', vi: 'Bà tôi nấu ăn rất ngon.' },
    note: L('grand stays without -e here: la grand-mère.', 'Ở đây grand không thêm -e: la grand-mère.') },
  { id: 'v-oncle', fr: 'oncle', pos: 'noun', gender: 'm', article: 'l’', plural: 'oncles', ipa: 'ɔ̃kl', en: 'uncle', vi: 'chú, bác, cậu, dượng',
    ex: { fr: 'Mon oncle habite à Paris.', en: 'My uncle lives in Paris.', vi: 'Chú tôi sống ở Paris.' },
    note: L('One French word for all of Vietnamese chú, bác, cậu, dượng.', 'Một từ tiếng Pháp cho tất cả chú, bác, cậu, dượng trong tiếng Việt.') },
  { id: 'v-tante', fr: 'tante', pos: 'noun', gender: 'f', article: 'la', plural: 'tantes', ipa: 'tɑ̃t', en: 'aunt', vi: 'cô, dì, thím, mợ, bác gái',
    ex: { fr: 'Ma tante a deux enfants.', en: 'My aunt has two children.', vi: 'Cô tôi có hai người con.' }, note: null },
];

const day = {
  ...meta(5, 1, 'a1', L('My family: mon, ma, mes', 'Gia đình tôi: mon, ma, mes')),
  prerequisites: ['fr-a1-w04-d06'],
  outcomes: [
    { id: 'o-fam-words', ...L('Name the members of a family.', 'Gọi tên các thành viên trong gia đình.') },
    { id: 'o-poss-sing', ...L('Use mon / ma / mes, ton / ta / tes and son / sa / ses correctly.', 'Dùng đúng mon / ma / mes, ton / ta / tes và son / sa / ses.') },
    { id: 'o-son-sa', ...L('Know that son / sa agree with the thing owned, not with the owner.', 'Biết rằng son / sa hòa hợp với vật được sở hữu, không phải với người sở hữu.') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w05d01-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 6, 60: 8 }, outcomes: ['o-fam-words'],
      title: L('New words: the family', 'Từ mới: gia đình'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w05d01-v-match', 'vocabulary', 'family', L('Match each word with its meaning.', 'Nối mỗi từ với nghĩa của nó.'),
          [['le père', L('the father', 'bố')], ['la mère', L('the mother', 'mẹ')], ['le fils', L('the son', 'con trai')],
           ['le mari', L('the husband', 'chồng')], ['la grand-mère', L('the grandmother', 'bà')], ['l’oncle', L('the uncle', 'chú, bác, cậu')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w05d01-v-e1', 'vocabulary', 'family', L('Your father’s sister is your…', 'Chị hoặc em gái của bố bạn là…'), ['tante', 'mère', 'grand-mère'], 0,
          L('la tante — the aunt.', 'la tante — cô.')),
      ],
    },
    {
      id: 'w05d01-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 15, 60: 19 }, outcomes: ['o-poss-sing', 'o-son-sa'],
      title: L('Grammar: my, your, his and her', 'Ngữ pháp: của tôi, của bạn, của anh ấy, của cô ấy'),
      grammarTopic: { id: 'g-possessives-1', level: 'a1', title: L('Possessive adjectives: mon, ton, son', 'Tính từ sở hữu: mon, ton, son') },
      steps: [
        info('w05d01-g-i1', L('Three forms for each person', 'Ba dạng cho mỗi ngôi'), [
          { t: 'objective', text: L('By the end of this lesson you can talk about your family and other people’s families.', 'Cuối bài, bạn có thể nói về gia đình mình và gia đình người khác.') },
          { t: 'p', text: L('A possessive adjective comes before the noun, like an article, and agrees with that noun: masculine, feminine or plural.', 'Tính từ sở hữu đứng trước danh từ, giống như mạo từ, và hòa hợp với danh từ đó: giống đực, giống cái hay số nhiều.') },
          { t: 'table', head: [L('Owner', 'Người sở hữu'), L('Masculine', 'Giống đực'), L('Feminine', 'Giống cái'), L('Plural', 'Số nhiều')], rows: [
            [L('je (my)', 'je (của tôi)'), 'mon père', 'ma mère', 'mes parents'],
            [L('tu (your)', 'tu (của bạn)'), 'ton père', 'ta mère', 'tes parents'],
            [L('il / elle (his / her)', 'il / elle (của anh ấy / cô ấy)'), 'son père', 'sa mère', 'ses parents']] },
          { t: 'tip', text: L('Before a feminine noun starting with a vowel or silent h, use mon / ton / son so the words link: mon amie [mɔ̃.n‿a.mi], ton école, son adresse.', 'Trước danh từ giống cái bắt đầu bằng nguyên âm hoặc h câm, dùng mon / ton / son để nối âm: mon amie [mɔ̃.n‿a.mi], ton école, son adresse.') },
        ]),
        info('w05d01-g-i2', L('His or her? Look at the noun, not the person', 'Của anh ấy hay của cô ấy? Nhìn danh từ, không nhìn người'), [
          { t: 'p', text: L('son, sa and ses agree with the thing or person owned. They do not show whether the owner is a man or a woman.', 'son, sa và ses hòa hợp với vật hoặc người được sở hữu. Chúng không cho biết người sở hữu là nam hay nữ.') },
          { t: 'examples', rows: [
            ['Minh et sa sœur', L('Minh and his sister (sœur is feminine)', 'Minh và em gái của anh ấy (sœur là giống cái)')],
            ['Léa et son père', L('Léa and her father (père is masculine)', 'Léa và bố của cô ấy (père là giống đực)')],
            ['Linh et ses parents', L('Linh and her parents (plural)', 'Linh và bố mẹ của cô ấy (số nhiều)')]] },
          { t: 'compare', text: L('English chooses his or her by the owner. French chooses son or sa by the noun that follows. Vietnamese says của anh ấy / của cô ấy after the noun — French puts son / sa before it.', 'Tiếng Anh chọn his hay her theo người sở hữu. Tiếng Pháp chọn son hay sa theo danh từ đi sau. Tiếng Việt nói của anh ấy / của cô ấy sau danh từ — tiếng Pháp đặt son / sa trước danh từ.') },
          { t: 'mistakes', rows: [
            ['Léa et sa père', 'Léa et son père', L('père is masculine → son, even though Léa is a woman.', 'père là giống đực → son, dù Léa là nữ.')],
            ['ma amie', 'mon amie', L('Before a vowel: mon, ton, son.', 'Trước nguyên âm: mon, ton, son.')],
            ['mes frère', 'mes frères', L('After mes / tes / ses, the noun is plural too.', 'Sau mes / tes / ses, danh từ cũng ở số nhiều.')]] },
        ]),
        text('w05d01-g-e1', 'grammar', 'possessives', L('my: ___ mère', 'của tôi: ___ mère'), ['ma'], L('mère is feminine: ma mère.', 'mère là giống cái: ma mère.'), { frame: '___ mère' }),
        text('w05d01-g-e2', 'grammar', 'possessives', L('my: ___ parents', 'của tôi: ___ parents'), ['mes'], L('Plural: mes parents.', 'Số nhiều: mes parents.'), { frame: '___ parents' }),
        text('w05d01-g-e3', 'grammar', 'possessives', L('your (tu): ___ oncle', 'của bạn (tu): ___ oncle'), ['ton'], L('oncle is masculine: ton oncle.', 'oncle là giống đực: ton oncle.'), { frame: '___ oncle' }),
        text('w05d01-g-e4', 'grammar', 'possessives', L('my: ___ amie Chloé', 'của tôi: ___ amie Chloé'), ['mon'], L('amie is feminine but starts with a vowel: mon amie.', 'amie là giống cái nhưng bắt đầu bằng nguyên âm: mon amie.'), { frame: '___ amie Chloé' }),
        mcq('w05d01-g-e5', 'grammar', 'possessives', L('Minh and his sister: Minh et … sœur', 'Minh và em gái của anh ấy: Minh et … sœur'), ['son', 'sa', 'ses'], 1, L('sœur is feminine: sa sœur — even though Minh is a man.', 'sœur là giống cái: sa sœur — dù Minh là nam.')),
        mcq('w05d01-g-e6', 'grammar', 'possessives', L('Léa and her father: Léa et … père', 'Léa và bố của cô ấy: Léa et … père'), ['sa', 'ses', 'son'], 2, L('père is masculine: son père — even though Léa is a woman.', 'père là giống đực: son père — dù Léa là nữ.')),
        mcq('w05d01-g-e7', 'grammar', 'possessives', L('Sofia and her parents: Sofia et … parents', 'Sofia và bố mẹ của cô ấy: Sofia et … parents'), ['ses', 'son', 'sa'], 0, L('Plural: ses parents.', 'Số nhiều: ses parents.')),
        text('w05d01-g-e8', 'grammar', 'possessives', L('Translate: “his mother”', 'Dịch: “mẹ của anh ấy”'), ['sa mère'], L('sa mère — mère is feminine.', 'sa mère — mère là giống cái.')),
        text('w05d01-g-e9', 'grammar', 'possessives', L('Translate: “her husband”', 'Dịch: “chồng của cô ấy”'), ['son mari'], L('son mari — mari is masculine.', 'son mari — mari là giống đực.')),
        order('w05d01-g-e10', 'grammar', 'possessives', L('Put the words in order: “My parents live in Hanoi.”', 'Sắp xếp các từ: “Bố mẹ tôi sống ở Hà Nội.”'),
          ['Mes', 'parents', 'habitent', 'à', 'Hanoï'], L('Mes parents habitent à Hanoï. — plural subject, so -ent.', 'Mes parents habitent à Hanoï. — chủ ngữ số nhiều, nên đuôi -ent.'), ['habitent', 'Hanoï', 'Mes', 'à', 'parents']),
      ],
    },
    {
      id: 'w05d01-pron', type: 'pronunciation', skill: 'pronunciation', minutes: { 45: 9, 60: 12 }, outcomes: ['o-poss-sing'],
      title: L('Pronunciation: mon, ma, mes and liaison', 'Phát âm: mon, ma, mes và nối âm'),
      steps: [
        info('w05d01-p-i1', L('Hear the difference', 'Nghe sự khác nhau'), [
          { t: 'p', text: L('The vowel tells you which form you hear: mon [ɔ̃] (nasal), ma [a], mes [e]. Before a vowel, mon / ton / son link with [n], and mes / tes / ses link with [z].', 'Nguyên âm cho bạn biết đó là dạng nào: mon [ɔ̃] (âm mũi), ma [a], mes [e]. Trước nguyên âm, mon / ton / son nối âm bằng [n], còn mes / tes / ses nối âm bằng [z].') },
          { t: 'say', items: [['mon père', 'mɔ̃ pɛʁ'], ['ma mère', 'ma mɛʁ'], ['mes parents', 'me pa.ʁɑ̃'], ['mon oncle', 'mɔ̃.n‿ɔ̃kl'], ['mes enfants', 'me.z‿ɑ̃.fɑ̃']] },
          { t: 'tip', text: L('fils [fis] and fille [fij] sound different: the s of fils is pronounced, its l is silent.', 'fils [fis] và fille [fij] nghe khác nhau: chữ s của fils được đọc, chữ l thì không.') },
        ]),
        { id: 'w05d01-p-rep', kind: 'repeat', heading: L('Listen and repeat', 'Nghe và nhắc lại'), items: [
          { fr: 'mon père, ma mère, mes parents', ipa: 'mɔ̃ pɛʁ ma mɛʁ me pa.ʁɑ̃' },
          { fr: 'mon oncle et ma tante', ipa: 'mɔ̃.n‿ɔ̃kl e ma tɑ̃t' },
          { fr: 'son fils et sa fille', ipa: 'sɔ̃ fis e sa fij' },
          { fr: 'Mes enfants habitent à Lyon.', ipa: 'me.z‿ɑ̃.fɑ̃ a.bit a ljɔ̃' }] },
        mcq('w05d01-p-e1', 'listening', 'possessives', L('Listen. Which do you hear?', 'Nghe. Bạn nghe thấy gì?'), ['ton oncle', 'son oncle', 'mon oncle'], 2,
          L('[mɔ̃.n‿ɔ̃kl]: mon oncle.', '[mɔ̃.n‿ɔ̃kl]: mon oncle.'), { audio: 'C’est mon oncle.' }),
        mcq('w05d01-p-e2', 'listening', 'possessives', L('Listen. One child or several?', 'Nghe. Một người con hay nhiều người con?'), ['one', 'several'], 1,
          L('[se.z‿ɑ̃.fɑ̃]: ses enfants, with liaison [z].', '[se.z‿ɑ̃.fɑ̃]: ses enfants, có nối âm [z].'), { audio: 'Ses enfants habitent à Paris.', optionsVi: ['một', 'nhiều'] }),
        mcq('w05d01-p-e3', 'listening', 'family', L('Listen. Son or daughter?', 'Nghe. Con trai hay con gái?'), ['son (fils)', 'daughter (fille)'], 0,
          L('[fis]: le fils, with a pronounced s.', '[fis]: le fils, chữ s được đọc.'), { audio: 'C’est son fils.', optionsVi: ['con trai (fils)', 'con gái (fille)'] }),
        mcq('w05d01-p-e4', 'pronunciation', 'liaison', L('How is mon amie pronounced?', 'mon amie được đọc thế nào?'), ['[mɔ̃ a.mi]', '[mɔ̃.n‿a.mi]', '[ma a.mi]'], 1,
          L('Liaison with [n]: [mɔ̃.n‿a.mi].', 'Nối âm với [n]: [mɔ̃.n‿a.mi].')),
      ],
    },
    {
      id: 'w05d01-listen', type: 'listening', skill: 'listening', minutes: { 45: 5, 60: 7 }, outcomes: ['o-fam-words', 'o-poss-sing'],
      title: L('Listening: a family photo', 'Nghe: một tấm ảnh gia đình'),
      steps: [
        { id: 'w05d01-l-d1', kind: 'dialogue', heading: L('Linh’s photo', 'Tấm ảnh của Linh'), context: L('After class, Sofia sees a photo on Linh’s phone.', 'Sau giờ học, Sofia nhìn thấy một tấm ảnh trên điện thoại của Linh.'), lines: [
          { sp: 'Sofia', fr: 'C’est ta famille ?', en: 'Is that your family?', vi: 'Đây là gia đình bạn à?' },
          { sp: 'Linh', fr: 'Oui ! Voici mon père et ma mère. Mon père est ingénieur et ma mère est professeure.', en: 'Yes! Here are my father and my mother. My father is an engineer and my mother is a teacher.', vi: 'Ừ! Đây là bố và mẹ mình. Bố mình là kỹ sư còn mẹ mình là giáo viên.' },
          { sp: 'Sofia', fr: 'Et le garçon, c’est ton frère ?', en: 'And the boy, is he your brother?', vi: 'Còn cậu bé, là em trai bạn à?' },
          { sp: 'Linh', fr: 'Oui, c’est mon frère, Nam. Il a quinze ans.', en: 'Yes, that’s my brother, Nam. He’s fifteen.', vi: 'Ừ, đó là em trai mình, Nam. Em ấy mười lăm tuổi.' },
          { sp: 'Sofia', fr: 'Tes parents habitent à Hanoï ?', en: 'Do your parents live in Hanoi?', vi: 'Bố mẹ bạn sống ở Hà Nội à?' },
          { sp: 'Linh', fr: 'Oui, avec mon frère et ma grand-mère.', en: 'Yes, with my brother and my grandmother.', vi: 'Ừ, cùng với em trai và bà mình.' }] },
        mcq('w05d01-l-q1', 'listening', 'professions', L('What does Linh’s mother do?', 'Mẹ của Linh làm nghề gì?'), ['She is an engineer', 'She is a teacher', 'She is a doctor'], 1,
          L('ma mère est professeure.', 'ma mère est professeure.'), { optionsVi: ['Bà là kỹ sư', 'Bà là giáo viên', 'Bà là bác sĩ'] }),
        mcq('w05d01-l-q2', 'listening', 'family', L('Who lives with Linh’s parents?', 'Ai sống cùng bố mẹ của Linh?'), ['Her brother and her grandmother', 'Her uncle and her aunt', 'Her sister'], 0,
          L('avec mon frère et ma grand-mère.', 'avec mon frère et ma grand-mère.'), { optionsVi: ['Em trai và bà của cô ấy', 'Chú và cô của cô ấy', 'Chị gái của cô ấy'] }),
        dictation('w05d01-l-dict1', 'Mes parents habitent à Hanoï.', L('mes parents (plural) → habitent. Hanoï has a diaeresis on the i in French.', 'mes parents (số nhiều) → habitent. Trong tiếng Pháp, Hanoï có dấu hai chấm trên chữ i.'), ['Mes parents habitent à Hanoi.']),
      ],
    },
    {
      id: 'w05d01-produce', type: 'production', skill: 'writing', minutes: { 45: 5, 60: 7 }, outcomes: ['o-fam-words', 'o-poss-sing'],
      title: L('Writing and speaking: your family', 'Viết và nói: gia đình bạn'),
      steps: [
        { id: 'w05d01-w1', kind: 'write', skill: 'writing',
          prompt: L('Write 3–4 sentences about your family: who they are, where they live, what they do.', 'Viết 3–4 câu về gia đình bạn: họ là ai, sống ở đâu, làm nghề gì.'),
          model: 'Ma famille habite à Hué. Mon père est médecin et ma mère est vendeuse. J’ai une sœur. Ma sœur a seize ans et elle étudie l’anglais.',
          hints: [
            { re: '\\b(mon|ma|mes)\\s+[a-zéèêç-]+', label: L('mon / ma / mes used.', 'Đã dùng mon / ma / mes.'), miss: L('Use mon, ma or mes: ma mère, mon père, mes parents…', 'Dùng mon, ma hoặc mes: ma mère, mon père, mes parents…') },
            { re: '\\b(père|mère|parents|frère|sœur|soeur|grand-mère|grand-père|oncle|tante|fils|fille|mari|femme)\\b', label: L('Family words used.', 'Đã dùng từ chỉ gia đình.'), miss: L('Name family members: père, mère, frère…', 'Gọi tên người trong gia đình: père, mère, frère…') }],
          checklist: [L('ma before a feminine noun, mon before a masculine noun or a vowel, mes before a plural.', 'ma trước danh từ giống cái, mon trước danh từ giống đực hoặc nguyên âm, mes trước số nhiều.'),
            L('Jobs after est have no article: Mon père est médecin.', 'Nghề nghiệp sau est không có mạo từ: Mon père est médecin.'),
            L('Plural subjects take -ent: mes parents habitent.', 'Chủ ngữ số nhiều đi với -ent: mes parents habitent.')] },
        { id: 'w05d01-s1', kind: 'speak', skill: 'speaking', optional45: true,
          prompt: L('A classmate asks where your parents live. Answer and add one more fact.', 'Một bạn cùng lớp hỏi bố mẹ bạn sống ở đâu. Trả lời và thêm một thông tin.'),
          question: 'Tes parents habitent où ?', reference: 'Mes parents habitent à Hanoï. Mon père est ingénieur.' },
      ],
    },
    {
      id: 'w05d01-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 5, 60: 7 }, outcomes: ['o-poss-sing', 'o-son-sa'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        match('w05d01-c1', 'grammar', 'possessives', L('Match each phrase with its meaning.', 'Nối mỗi cụm từ với nghĩa của nó.'),
          [['ma tante', L('my aunt', 'cô của tôi')], ['ton père', L('your father', 'bố của bạn')], ['ses enfants', L('his / her children', 'các con của anh ấy / cô ấy')], ['mon amie', L('my (female) friend', 'bạn (nữ) của tôi')]],
          L('ma + feminine, mon + masculine or vowel, ses + plural.', 'ma + giống cái, mon + giống đực hoặc nguyên âm, ses + số nhiều.')),
        mcq('w05d01-c2', 'grammar', 'er-verbs', L('Review from week 4: Mon oncle et ma tante … à Paris.', 'Ôn tuần 4: Mon oncle et ma tante … à Paris.'), ['habite', 'habitent', 'habitons'], 1, L('Two people = ils: habitent.', 'Hai người = ils: habitent.')),
        text('w05d01-c3', 'grammar', 'possessives', L('Translate: “her son”', 'Dịch: “con trai của cô ấy”'), ['son fils'], L('son fils — fils is masculine.', 'son fils — fils là giống đực.')),
      ],
    },
  ],
};

day.provenance.created = '2026-11-30';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-11-30', by: 'Claude (AI acting as French teacher) + automated QA', notes: "No language corrections after re-reading. Checked the son / sa rule (examples where the owner’s sex and the noun’s gender differ), liaison with mon / mes, and the Vietnamese kinship terms for oncle / tante. Hanoi without diaeresis accepted in the dictation." };

require('./_culture')(day);
module.exports = day;
