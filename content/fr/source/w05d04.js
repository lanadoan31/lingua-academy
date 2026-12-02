// Week 5 · Day 4 — notre / votre / leur; writing a portrait. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-cousin', fr: 'cousin', pos: 'noun', gender: 'm', article: 'le', plural: 'cousins', ipa: 'ku.zɛ̃', en: 'cousin (male)', vi: 'anh/em họ (nam)',
    ex: { fr: 'Mon cousin habite à Paris.', en: 'My cousin lives in Paris.', vi: 'Anh họ tôi sống ở Paris.' },
    note: L('Female cousin: la cousine [ku.zin].', 'Chị/em họ nữ: la cousine [ku.zin].') },
  { id: 'v-grandsparents', fr: 'grands-parents', pos: 'noun', gender: 'm', article: 'les', plural: 'grands-parents', ipa: 'ɡʁɑ̃.pa.ʁɑ̃', en: 'grandparents', vi: 'ông bà',
    ex: { fr: 'Nos grands-parents sont âgés.', en: 'Our grandparents are elderly.', vi: 'Ông bà chúng tôi đã cao tuổi.' }, note: L('Almost always plural.', 'Hầu như luôn ở số nhiều.') },
  { id: 'v-neveu', fr: 'neveu', pos: 'noun', gender: 'm', article: 'le', plural: 'neveux', ipa: 'nə.vø', en: 'nephew', vi: 'cháu trai (con của anh chị em)',
    ex: { fr: 'Mon neveu a trois ans.', en: 'My nephew is three.', vi: 'Cháu trai tôi ba tuổi.' }, note: L('Plural with -x: neveux.', 'Số nhiều với -x: neveux.') },
  { id: 'v-niece', fr: 'nièce', pos: 'noun', gender: 'f', article: 'la', plural: 'nièces', ipa: 'njɛs', en: 'niece', vi: 'cháu gái (con của anh chị em)',
    ex: { fr: 'Lucía est la nièce de Sofia.', en: 'Lucía is Sofia’s niece.', vi: 'Lucía là cháu gái của Sofia.' },
    note: L('French says “the niece of Sofia”: la nièce de Sofia. There is no ’s.', 'Tiếng Pháp nói “cháu gái của Sofia”: la nièce de Sofia. Không có ’s.') },
  { id: 'v-jumeau', fr: 'jumeau', pos: 'noun', gender: 'm', article: 'le', plural: 'jumeaux', ipa: 'ʒy.mo', en: 'twin (male)', vi: 'anh/em sinh đôi (nam)',
    ex: { fr: 'Ils sont jumeaux.', en: 'They are twins.', vi: 'Họ là anh em sinh đôi.' }, note: L('Female twin: la jumelle; plural jumeaux / jumelles.', 'Nữ: la jumelle; số nhiều jumeaux / jumelles.') },
  { id: 'v-aine', fr: 'aîné / aînée', pos: 'adjective', ipa: 'e.ne', en: 'older, eldest (sibling)', vi: 'lớn nhất, cả (trong anh chị em)',
    ex: { fr: 'C’est ma sœur aînée.', en: 'She’s my older sister.', vi: 'Đó là chị cả của tôi.' }, note: L('A more formal way to say grand frère / grande sœur.', 'Cách nói trang trọng hơn của grand frère / grande sœur.') },
  { id: 'v-ressembler', fr: 'ressembler à', pos: 'verb', ipa: 'ʁə.sɑ̃.ble a', en: 'to look like, to resemble', vi: 'giống (ai)',
    ex: { fr: 'Elle ressemble à sa mère.', en: 'She looks like her mother.', vi: 'Cô ấy giống mẹ.' },
    note: L('A regular -er verb, always followed by à: je ressemble à mon père.', 'Động từ nhóm -er có quy tắc, luôn đi với à: je ressemble à mon père.') },
  { id: 'v-divorce', fr: 'divorcé / divorcée', pos: 'adjective', ipa: 'di.vɔʁ.se', en: 'divorced', vi: 'đã ly hôn',
    ex: { fr: 'Mes parents sont divorcés.', en: 'My parents are divorced.', vi: 'Bố mẹ tôi đã ly hôn.' }, note: null },
];

const day = {
  ...meta(5, 4, 'a1', L('Our family: a written portrait', 'Gia đình chúng tôi: viết chân dung')),
  prerequisites: ['fr-a1-w05-d03'],
  outcomes: [
    { id: 'o-poss-plur', ...L('Use notre / nos, votre / vos and leur / leurs.', 'Dùng notre / nos, votre / vos và leur / leurs.') },
    { id: 'o-ressembler', ...L('Say who someone looks like with ressembler à.', 'Nói một người giống ai với ressembler à.') },
    { id: 'o-portrait', ...L('Write a short portrait of a family member.', 'Viết một đoạn chân dung ngắn về một người trong gia đình.') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w05d04-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 6, 60: 8 }, outcomes: ['o-portrait'],
      title: L('New words: the wider family', 'Từ mới: họ hàng'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w05d04-v-match', 'vocabulary', 'family', L('Match each word with its meaning.', 'Nối mỗi từ với nghĩa của nó.'),
          [['le cousin', L('the (male) cousin', 'anh/em họ (nam)')], ['les grands-parents', L('the grandparents', 'ông bà')], ['le neveu', L('the nephew', 'cháu trai')],
           ['la nièce', L('the niece', 'cháu gái')], ['les jumeaux', L('the twins', 'anh em sinh đôi')], ['ressembler à', L('to look like', 'giống')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w05d04-v-e1', 'vocabulary', 'family', L('Your sister’s son is your…', 'Con trai của chị/em gái bạn là … của bạn'), ['cousin', 'neveu', 'oncle'], 1, L('le neveu — the nephew.', 'le neveu — cháu trai.')),
      ],
    },
    {
      id: 'w05d04-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 12, 60: 15 }, outcomes: ['o-poss-plur', 'o-ressembler'],
      title: L('Grammar: our, your, their', 'Ngữ pháp: của chúng tôi, của các bạn, của họ'),
      grammarTopic: { id: 'g-possessives-2', level: 'a1', title: L('Possessive adjectives: notre, votre, leur', 'Tính từ sở hữu: notre, votre, leur') },
      steps: [
        info('w05d04-g-i1', L('The full set', 'Bảng đầy đủ'), [
          { t: 'objective', text: L('By the end of this lesson you can use every possessive adjective and write a portrait of a relative.', 'Cuối bài, bạn có thể dùng mọi tính từ sở hữu và viết chân dung một người thân.') },
          { t: 'table', head: [L('Owner', 'Người sở hữu'), L('One thing (m / f)', 'Một vật (đ / c)'), L('Several things', 'Nhiều vật')], rows: [
            ['je', 'mon / ma', 'mes'], ['tu', 'ton / ta', 'tes'], ['il / elle', 'son / sa', 'ses'],
            ['nous', 'notre', 'nos'], ['vous', 'votre', 'vos'], ['ils / elles', 'leur', 'leurs']] },
          { t: 'p', text: L('notre, votre and leur are the same for masculine and feminine: notre père, notre mère. Only singular and plural matter.', 'notre, votre và leur giống nhau cho giống đực và giống cái: notre père, notre mère. Chỉ cần phân biệt số ít và số nhiều.') },
          { t: 'examples', rows: [
            ['Nous habitons avec nos grands-parents.', L('We live with our grandparents.', 'Chúng tôi sống với ông bà.')],
            ['Madame, votre fils est très sérieux.', L('Madam, your son is very hard-working.', 'Thưa bà, con trai bà rất chăm chỉ.')],
            ['Mes voisins et leurs enfants sont sympas.', L('My neighbours and their children are nice.', 'Hàng xóm của tôi và các con họ rất dễ mến.')]] },
        ]),
        info('w05d04-g-i2', L('leur or leurs?', 'leur hay leurs?'), [
          { t: 'p', text: L('leur = one thing that belongs to them; leurs = several things. Karim’s parents have one restaurant: leur restaurant. They have three children: leurs enfants.', 'leur = một vật thuộc về họ; leurs = nhiều vật. Bố mẹ Karim có một nhà hàng: leur restaurant. Họ có ba người con: leurs enfants.') },
          { t: 'tip', text: L('Look like someone: ressembler à + person. Elle ressemble à notre mère. Ils ressemblent à leur père.', 'Giống ai đó: ressembler à + người. Elle ressemble à notre mère. Ils ressemblent à leur père.') },
          { t: 'mistakes', rows: [
            ['notres parents', 'nos parents', L('Plural of notre is nos.', 'Số nhiều của notre là nos.')],
            ['leurs père', 'leur père', L('One father: leur.', 'Một người bố: leur.')],
            ['Il ressemble son père.', 'Il ressemble à son père.', L('ressembler needs à.', 'ressembler cần có à.')]] },
        ]),
        text('w05d04-g-e1', 'grammar', 'possessives', L('our: ___ parents', 'của chúng tôi: ___ parents'), ['nos'], L('Plural: nos parents.', 'Số nhiều: nos parents.'), { frame: '___ parents' }),
        text('w05d04-g-e2', 'grammar', 'possessives', L('our: ___ maison', 'của chúng tôi: ___ maison'), ['notre'], L('One thing: notre maison.', 'Một vật: notre maison.'), { frame: '___ maison' }),
        text('w05d04-g-e3', 'grammar', 'possessives', L('their (one daughter): ___ fille', 'của họ (một con gái): ___ fille'), ['leur'], L('One daughter: leur fille.', 'Một con gái: leur fille.'), { frame: '___ fille' }),
        text('w05d04-g-e4', 'grammar', 'possessives', L('their: ___ enfants', 'của họ: ___ enfants'), ['leurs'], L('Plural: leurs enfants.', 'Số nhiều: leurs enfants.'), { frame: '___ enfants' }),
        mcq('w05d04-g-e5', 'grammar', 'possessives', L('To your teacher: Madame, … enfants sont sportifs ?', 'Với cô giáo: Madame, … enfants sont sportifs ?'), ['votre', 'vos', 'tes'], 1, L('Polite and plural: vos enfants.', 'Lịch sự và số nhiều: vos enfants.')),
        mcq('w05d04-g-e6', 'grammar', 'possessives', L('Karim’s parents and … restaurant', 'Bố mẹ Karim và … nhà hàng'), ['leur', 'leurs', 'ses'], 0, L('One restaurant, two owners: leur restaurant.', 'Một nhà hàng, hai người chủ: leur restaurant.')),
        mcq('w05d04-g-e7', 'grammar', 'possessives', L('Nous habitons avec … grands-parents.', 'Nous habitons avec … grands-parents.'), ['nos', 'notre', 'leurs'], 0, L('nous + plural: nos.', 'nous + số nhiều: nos.')),
        text('w05d04-g-e8', 'grammar', 'possessives', L('Translate: “our grandparents”', 'Dịch: “ông bà của chúng tôi”'), ['nos grands-parents'], L('nos grands-parents.', 'nos grands-parents.')),
        text('w05d04-g-e9', 'grammar', 'er-verbs', L('Complete with ressembler: Ils ___ à leur père.', 'Hoàn thành với ressembler: Ils ___ à leur père.'), ['ressemblent'], L('ils ressemblent — silent -ent.', 'ils ressemblent — đuôi -ent không đọc.'), { frame: 'Ils ___ à leur père.' }),
        order('w05d04-g-e10', 'grammar', 'possessives', L('Put the words in order: “She looks like our mother.”', 'Sắp xếp các từ: “Cô ấy giống mẹ chúng tôi.”'),
          ['Elle', 'ressemble', 'à', 'notre', 'mère'], L('Elle ressemble à notre mère.', 'Elle ressemble à notre mère.'), ['notre', 'Elle', 'mère', 'ressemble', 'à']),
      ],
    },
    {
      id: 'w05d04-read', type: 'reading', skill: 'reading', minutes: { 45: 6, 60: 8 }, outcomes: ['o-portrait'],
      title: L('Reading: a model portrait', 'Đọc: một bài chân dung mẫu'),
      steps: [
        { id: 'w05d04-r-text', kind: 'reading', heading: L('Portrait : ma sœur Hoa, par Minh', 'Portrait : ma sœur Hoa, par Minh'), words: 67, origin: 'original',
          paras: [
            'Ma sœur s’appelle Hoa. Elle a seize ans et elle habite à Hué avec nos parents.',
            'Elle est grande et brune. Elle ressemble beaucoup à notre mère.',
            'Hoa est sportive et très drôle, mais elle est aussi sérieuse : elle étudie beaucoup. Nos parents sont heureux : leur fille est une {{excellente élève|a-eleve}} !',
            'Elle aime la musique et elle adore danser. Elle est un peu bavarde… comme moi !'],
          annotations: {
            'a-eleve': { fr: 'un / une élève ; excellent / excellente', en: 'a pupil (at school); excellent', vi: 'học sinh; xuất sắc', note: L('élève is for school pupils; étudiant(e) is for university students.', 'élève dùng cho học sinh phổ thông; étudiant(e) dùng cho sinh viên đại học.') } } },
        mcq('w05d04-r-q1', 'reading', 'family', L('Who does Hoa look like?', 'Hoa giống ai?'), ['Minh', 'Their mother', 'Their father'], 1,
          L('Elle ressemble beaucoup à notre mère.', 'Elle ressemble beaucoup à notre mère.'), { optionsVi: ['Minh', 'Mẹ của họ', 'Bố của họ'] }),
        mcq('w05d04-r-q2', 'reading', 'personality', L('Why are their parents happy?', 'Vì sao bố mẹ họ vui?'), ['Hoa is an excellent pupil', 'Hoa dances well', 'Hoa lives in Lyon'], 0,
          L('leur fille est une excellente élève.', 'leur fille est une excellente élève.'), { optionsVi: ['Hoa là học sinh xuất sắc', 'Hoa nhảy giỏi', 'Hoa sống ở Lyon'] }),
        mcq('w05d04-r-q3', 'reading', 'possessives', L('Why does Minh write leur fille and not leurs fille?', 'Tại sao Minh viết leur fille mà không phải leurs fille?'), ['fille is feminine', 'Leurs is only for people', 'It is one daughter'], 2,
          L('One daughter: leur. Several: leurs filles.', 'Một con gái: leur. Nhiều con gái: leurs filles.'), { optionsVi: ['fille là giống cái', 'Leurs chỉ dùng cho người', 'Chỉ có một con gái'] }),
      ],
    },
    {
      id: 'w05d04-write', type: 'production', skill: 'writing', minutes: { 45: 15, 60: 20 }, outcomes: ['o-portrait', 'o-poss-plur'],
      title: L('Writing: a family portrait', 'Viết: chân dung một người thân'),
      steps: [
        info('w05d04-w-plan', L('Plan your portrait', 'Lên ý cho bài chân dung'), [
          { t: 'table', head: [L('Part', 'Phần'), L('Useful French', 'Tiếng Pháp hữu ích')], rows: [
            [L('Who and where', 'Ai và ở đâu'), 'Mon cousin s’appelle… Il a … ans. Il habite à…'],
            [L('Appearance', 'Ngoại hình'), 'Il est grand / petit, blond / brun. Il ressemble à…'],
            [L('Personality', 'Tính cách'), 'Il est drôle, sérieux, sportif, un peu timide…'],
            [L('What he or she does', 'Người đó làm gì'), 'Il travaille… Il aime… Le week-end, nous…']] },
          { t: 'tip', text: L('Check every adjective against the person: -e for a woman, -s for several people. Check every possessive against the noun.', 'Kiểm tra từng tính từ với người được miêu tả: -e cho người nữ, -s cho nhiều người. Kiểm tra từng tính từ sở hữu với danh từ.') },
        ]),
        { id: 'w05d04-w1', kind: 'write', skill: 'writing',
          prompt: L('Write a portrait of someone in your family (about 60 words): name, age, where they live, appearance, personality, and what they like.', 'Viết chân dung một người trong gia đình bạn (khoảng 60 từ): tên, tuổi, nơi sống, ngoại hình, tính cách và sở thích.'),
          model: 'Ma cousine s’appelle Mai. Elle a vingt-trois ans et elle habite à Da Nang avec ses parents. Elle est petite et brune, et elle ressemble à sa mère. Elle est intelligente et très gentille, mais un peu timide. Elle adore la musique. Le week-end, nous parlons au téléphone et nous regardons des films ensemble.',
          hints: [
            { re: "(s[’']appelle|a [a-zé0-9-]+ ans)", label: L('Name or age given.', 'Đã có tên hoặc tuổi.'), miss: L('Give a name and an age: Il s’appelle… Il a … ans.', 'Cho biết tên và tuổi: Il s’appelle… Il a … ans.') },
            { re: '(?<![a-zà-ÿœ])(grande?s?|petite?s?|blonde?s?|brune?s?|jeunes?|âgée?s?)(?![a-zà-ÿœ])', label: L('Appearance described.', 'Đã miêu tả ngoại hình.'), miss: L('Describe their appearance: grand, petite, brune…', 'Miêu tả ngoại hình: grand, petite, brune…') },
            { re: '\\b(drôles?|timides?|calmes?|sérieu(x|se|ses)|sporti(f|ve|fs|ves)|bavarde?s?|intelligente?s?|heureu(x|se|ses)|gentil(le)?s?|sympas?)\\b', label: L('Personality described.', 'Đã miêu tả tính cách.'), miss: L('Describe their personality: drôle, sérieuse, sportif…', 'Miêu tả tính cách: drôle, sérieuse, sportif…') },
            { re: '\\b(son|sa|ses|notre|nos|leur|leurs|mon|ma|mes)\\b', label: L('A possessive adjective.', 'Đã có tính từ sở hữu.'), miss: L('Use a possessive: ses parents, sa mère, notre…', 'Dùng một tính từ sở hữu: ses parents, sa mère, notre…') }],
          checklist: [L('Adjectives agree with the person (-e, -euse, -ive, -s).', 'Tính từ hòa hợp với người (-e, -euse, -ive, -s).'),
            L('Possessives agree with the noun (son père, sa mère, leurs enfants).', 'Tính từ sở hữu hòa hợp với danh từ (son père, sa mère, leurs enfants).'),
            L('ressembler à, with à.', 'ressembler à, có à.'),
            L('Verb endings match their subjects.', 'Đuôi động từ khớp với chủ ngữ.')] },
      ],
    },
    {
      id: 'w05d04-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 6, 60: 9 }, outcomes: ['o-poss-plur'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        match('w05d04-c1', 'grammar', 'possessives', L('Match each subject with the possessive for several things.', 'Nối mỗi chủ ngữ với tính từ sở hữu dùng cho nhiều vật.'),
          [['je', L('mes', 'mes')], ['tu', L('tes', 'tes')], ['nous', L('nos', 'nos')], ['vous', L('vos', 'vos')], ['ils', L('leurs', 'leurs')]],
          L('mes, tes, ses, nos, vos, leurs.', 'mes, tes, ses, nos, vos, leurs.')),
        mcq('w05d04-c2', 'grammar', 'adjectives', L('Review from day 3: Ma grand-mère est très …', 'Ôn ngày 3: Ma grand-mère est très …'), ['actif', 'actives', 'active'], 2, L('One woman: active (-if → -ive).', 'Một người nữ: active (-if → -ive).')),
        text('w05d04-c3', 'grammar', 'possessives', L('Translate: “their parents”', 'Dịch: “bố mẹ của họ”'), ['leurs parents'], L('leurs parents — plural.', 'leurs parents — số nhiều.')),
      ],
    },
  ],
};

day.provenance.created = '2026-11-30';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-11-30', by: 'Claude (AI acting as French teacher) + automated QA', notes: "A Vietnamese place name spelt Đà Nẵng inside French changed to the course spelling Da Nang; answer positions rebalanced (63% → 38%); word count corrected. Continuity checked: Karim’s parents have three children (Karim and the twins)." };

require('./_culture')(day);
module.exports = day;
