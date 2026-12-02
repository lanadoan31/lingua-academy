// Week 3 · Day 2 — Plurals: hearing one or many (listening). AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const n = (id, fr, gender, article, plural, ipa, en, vi, ex, note) => ({ id, fr, pos: 'noun', gender, article, plural, ipa, en, vi, ex, note: note || null });
const vocabulary = [
  n('v-homme', 'homme', 'm', 'l’', 'hommes', 'ɔm', 'man', 'người đàn ông', { fr: 'C’est un homme sympa.', en: 'He’s a nice man.', vi: 'Đó là một người đàn ông dễ mến.' }, L('The h is silent and allows elision: l’homme.', 'Chữ h không đọc và cho phép lược âm: l’homme.')),
  n('v-femme', 'femme', 'f', 'la', 'femmes', 'fam', 'woman; wife', 'người phụ nữ; vợ', { fr: 'La femme de Paul est infirmière.', en: 'Paul’s wife is a nurse.', vi: 'Vợ của Paul là y tá.' }, L('Spelled with e, pronounced [fam].', 'Viết với e, nhưng đọc là [fam].')),
  n('v-garcon', 'garçon', 'm', 'le', 'garçons', 'ɡaʁ.sɔ̃', 'boy', 'cậu bé, con trai', { fr: 'Ils ont un garçon et une fille.', en: 'They have a boy and a girl.', vi: 'Họ có một con trai và một con gái.' }),
  n('v-fille', 'fille', 'f', 'la', 'filles', 'fij', 'girl; daughter', 'cô bé; con gái', { fr: 'Leur fille a six ans.', en: 'Their daughter is six.', vi: 'Con gái họ sáu tuổi.' }, L('-ille sounds [ij]: [fij]. Compare ville [vil], an exception.', '-ille đọc là [ij]: [fij]. So sánh ville [vil], một ngoại lệ.')),
  n('v-personne', 'personne', 'f', 'la', 'personnes', 'pɛʁ.sɔn', 'person', 'người', { fr: 'Il y a dix personnes.', en: 'There are ten people.', vi: 'Có mười người.' }, L('Always feminine, even for a man: une personne.', 'Luôn là giống cái, kể cả khi nói về nam giới: une personne.')),
  { id: 'v-gens', fr: 'gens', pos: 'noun', gender: 'm', article: 'les', plural: 'gens', ipa: 'ʒɑ̃', en: 'people (in general)', vi: 'người ta, mọi người',
    ex: { fr: 'Les gens sont sympas ici.', en: 'People are nice here.', vi: 'Người ở đây dễ mến.' }, note: L('Only plural: les gens. For a number, use personnes: trois personnes.', 'Chỉ có số nhiều: les gens. Khi đếm, dùng personnes: trois personnes.') },
  n('v-voisin', 'voisin / voisine', 'm', 'le', 'voisins', 'vwa.zɛ̃ / vwa.zin', 'neighbour', 'hàng xóm', { fr: 'Les voisins sont étudiants.', en: 'The neighbours are students.', vi: 'Những người hàng xóm là sinh viên.' }),
  n('v-bebe', 'bébé', 'm', 'le', 'bébés', 'be.be', 'baby', 'em bé', { fr: 'Le bébé a un an.', en: 'The baby is one.', vi: 'Em bé một tuổi.' }, L('Always masculine, even for a girl.', 'Luôn là giống đực, kể cả bé gái.')),
];

const day = {
  ...meta(3, 2, 'a1', L('Listening: one or many? Plurals', 'Nghe: một hay nhiều? Số nhiều')),
  prerequisites: ['fr-a1-w03-d01'],
  outcomes: [
    { id: 'o-plural', ...L('Make nouns plural and use les and des.', 'Chuyển danh từ sang số nhiều và dùng les và des.') },
    { id: 'o-hearplural', ...L('Hear whether a noun is singular or plural from its article and liaison.', 'Nghe ra danh từ là số ít hay số nhiều nhờ mạo từ và nối âm.') },
    { id: 'o-people', ...L('Talk about people: men, women, children, neighbours.', 'Nói về con người: đàn ông, phụ nữ, trẻ em, hàng xóm.') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w03d02-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 6, 60: 8 }, outcomes: ['o-people'],
      title: L('New words: people', 'Từ mới: con người'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w03d02-v-match', 'vocabulary', 'family', L('Match each word with its meaning.', 'Nối mỗi từ với nghĩa của nó.'),
          [['la femme', L('the woman', 'người phụ nữ')], ['l’homme', L('the man', 'người đàn ông')], ['la fille', L('the girl', 'cô bé')],
           ['le garçon', L('the boy', 'cậu bé')], ['les gens', L('people', 'mọi người')], ['le bébé', L('the baby', 'em bé')]],
          L('Note: une personne is always feminine and un bébé always masculine.', 'Lưu ý: une personne luôn là giống cái và un bébé luôn là giống đực.')),
      ],
    },
    {
      id: 'w03d02-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 12, 60: 15 }, outcomes: ['o-plural', 'o-hearplural'],
      title: L('Grammar: plural nouns and articles', 'Ngữ pháp: danh từ và mạo từ số nhiều'),
      grammarTopic: { id: 'g-plural', level: 'a1', title: L('Plural of nouns; les and des', 'Số nhiều của danh từ; les và des') },
      steps: [
        info('w03d02-g-i1', L('Making a noun plural', 'Chuyển danh từ sang số nhiều'), [
          { t: 'objective', text: L('By the end of this lesson you can tell “one” from “many” by ear.', 'Cuối bài, bạn có thể nghe phân biệt “một” với “nhiều”.') },
          { t: 'p', text: L('Most nouns add -s in the plural: un livre → des livres. But the -s is silent: livre and livres sound exactly the same, [livʁ].', 'Phần lớn danh từ thêm -s ở số nhiều: un livre → des livres. Nhưng chữ -s không đọc: livre và livres đọc giống hệt nhau, [livʁ].') },
          { t: 'table', head: [L('Number', 'Số'), L('a / some', 'một / vài'), L('the', 'xác định')], rows: [
            [L('singular', 'số ít'), 'un livre, une table', 'le livre, la table, l’école'], [L('plural', 'số nhiều'), 'des livres, des tables', 'les livres, les tables, les écoles']] },
          { t: 'p', text: L('There is only one plural article for both genders: des (some) and les (the).', 'Chỉ có một mạo từ số nhiều cho cả hai giống: des (vài, những) và les (những… xác định).') },
          { t: 'tip', text: L('Because the -s is silent, you hear the plural in the article: le [lə] / les [le]; un, une / des [de].', 'Vì chữ -s không đọc, bạn nghe số nhiều qua mạo từ: le [lə] / les [le]; un, une / des [de].') },
        ]),
        info('w03d02-g-i2', L('Liaison: the plural you can hear', 'Nối âm: số nhiều nghe được'), [
          { t: 'p', text: L('Before a vowel, the s of les and des is pronounced [z] and linked: les amis [le.za.mi], des enfants [de.zɑ̃.fɑ̃]. This [z] is a strong signal of the plural.', 'Trước nguyên âm, chữ s của les và des được đọc là [z] và nối: les amis [le.za.mi], des enfants [de.zɑ̃.fɑ̃]. Âm [z] này là dấu hiệu rõ của số nhiều.') },
          { t: 'say', items: [['l’ami', 'la.mi'], ['les amis', 'le.z‿a.mi'], ['un enfant', 'ɛ̃.n‿ɑ̃.fɑ̃'], ['des enfants', 'de.z‿ɑ̃.fɑ̃'], ['l’homme', 'lɔm'], ['les hommes', 'le.z‿ɔm']] },
          { t: 'mistakes', rows: [
            ['les livre', 'les livres', L('Write the -s, even though you don’t hear it.', 'Viết chữ -s, dù không nghe thấy.')],
            ['des gens (counting: trois gens)', 'trois personnes', L('Count with personnes.', 'Khi đếm, dùng personnes.')],
            ['[le a.mi]', '[le.za.mi]', L('Make the liaison after les and des.', 'Nối âm sau les và des.')]] },
        ]),
        text('w03d02-g-e1', 'grammar', 'plural', L('Plural: un stylo → ___', 'Số nhiều: un stylo → ___'), ['des stylos'], L('des + noun + s.', 'des + danh từ + s.')),
        text('w03d02-g-e2', 'grammar', 'plural', L('Plural: la fenêtre → ___', 'Số nhiều: la fenêtre → ___'), ['les fenêtres'], L('les + noun + s.', 'les + danh từ + s.')),
        text('w03d02-g-e3', 'grammar', 'plural', L('Plural: l’enfant → ___', 'Số nhiều: l’enfant → ___'), ['les enfants'], L('les enfants [le.zɑ̃.fɑ̃].', 'les enfants [le.zɑ̃.fɑ̃].')),
        mcq('w03d02-g-e4', 'grammar', 'articles', L('J’ai … amis à Lyon. (some friends)', 'J’ai … amis à Lyon. (vài người bạn)'), ['les', 'des', 'un'], 1, L('Some, not specific: des.', 'Một vài, không xác định: des.')),
        mcq('w03d02-g-e5', 'grammar', 'articles', L('… voisins de Linh sont sympas. (Linh’s neighbours, specific)', '… voisins de Linh sont sympas. (hàng xóm của Linh, xác định)'), ['Des', 'Les', 'Le'], 1, L('Specific: les.', 'Xác định: les.')),
        mcq('w03d02-g-e6', 'grammar', 'plural', L('How do you count people?', 'Đếm người thế nào?'), ['cinq gens', 'cinq personnes'], 1, L('cinq personnes. gens is never counted.', 'cinq personnes. gens không dùng để đếm.')),
      ],
    },
    {
      id: 'w03d02-listen', type: 'listening', skill: 'listening', minutes: { 45: 17, 60: 22 }, outcomes: ['o-hearplural', 'o-people'],
      title: L('Listening: one or many?', 'Nghe: một hay nhiều?'),
      steps: [
        mcq('w03d02-l1', 'listening', 'plural', L('Listen. Singular or plural?', 'Nghe. Số ít hay số nhiều?'), ['singular', 'plural'], 1, L('[le livʁ]: les livres.', '[le livʁ]: les livres.'), { audio: 'les livres', optionsVi: ['số ít', 'số nhiều'] }),
        mcq('w03d02-l2', 'listening', 'plural', L('Listen. Singular or plural?', 'Nghe. Số ít hay số nhiều?'), ['singular', 'plural'], 0, L('[lə kaje]: le cahier.', '[lə kaje]: le cahier.'), { audio: 'le cahier', optionsVi: ['số ít', 'số nhiều'] }),
        mcq('w03d02-l3', 'listening', 'plural', L('Listen. Singular or plural?', 'Nghe. Số ít hay số nhiều?'), ['singular', 'plural'], 1, L('You heard the liaison [z]: les enfants.', 'Bạn nghe âm nối [z]: les enfants.'), { audio: 'les enfants', optionsVi: ['số ít', 'số nhiều'] }),
        mcq('w03d02-l4', 'listening', 'plural', L('Listen. Singular or plural?', 'Nghe. Số ít hay số nhiều?'), ['singular', 'plural'], 0, L('[yn fij]: une fille.', '[yn fij]: une fille.'), { audio: 'une fille', optionsVi: ['số ít', 'số nhiều'] }),
        mcq('w03d02-l5', 'listening', 'plural', L('Listen. Which do you hear?', 'Nghe. Bạn nghe thấy gì?'), ['l’ami', 'les amis'], 1, L('[le.za.mi]: les amis.', '[le.za.mi]: les amis.'), { audio: 'les amis' }),
        mcq('w03d02-l6', 'listening', 'plural', L('Listen. Which do you hear?', 'Nghe. Bạn nghe thấy gì?'), ['des hommes', 'un homme'], 0, L('[de.zɔm]: des hommes.', '[de.zɔm]: des hommes.'), { audio: 'des hommes' }),
        { id: 'w03d02-l-d1', kind: 'dialogue', heading: L('Party preparations', 'Chuẩn bị bữa tiệc'), context: L('Sofia and Kenji count the guests for Saturday.', 'Sofia và Kenji đếm khách cho thứ Bảy.'), lines: [
          { sp: 'Sofia', fr: 'Alors, samedi, il y a combien de personnes ?', en: 'So, how many people are there on Saturday?', vi: 'Vậy thứ Bảy có bao nhiêu người?' },
          { sp: 'Kenji', fr: 'Les voisins, Léa et Hugo, Linh et Minh… Douze personnes.', en: 'The neighbours, Léa and Hugo, Linh and Minh… Twelve people.', vi: 'Hàng xóm, Léa và Hugo, Linh và Minh… Mười hai người.' },
          { sp: 'Sofia', fr: 'Et les enfants des voisins ?', en: 'And the neighbours’ children?', vi: 'Còn con của hàng xóm thì sao?' },
          { sp: 'Kenji', fr: 'Ah oui ! Un garçon et deux filles. Quinze personnes, alors.', en: 'Oh yes! A boy and two girls. Fifteen people, then.', vi: 'À đúng! Một cậu bé và hai cô bé. Vậy là mười lăm người.' },
          { sp: 'Sofia', fr: 'On a assez de chaises ?', en: 'Do we have enough chairs?', vi: 'Mình có đủ ghế không?' },
          { sp: 'Kenji', fr: 'Non, on a huit chaises. Paul a des chaises dans la cave.', en: 'No, we have eight chairs. Paul has some chairs in the cellar.', vi: 'Không, mình có tám cái ghế. Paul có mấy cái ghế dưới tầng hầm.' }],
          glossary: [['il y a', L('there is / there are', 'có')], ['assez de', L('enough', 'đủ')], ['la cave', L('the cellar', 'tầng hầm')]] },
        mcq('w03d02-l-q1', 'listening', 'numbers', L('How many people in total?', 'Tổng cộng bao nhiêu người?'), ['12', '15', '8'], 1, L('Quinze personnes, alors.', 'Quinze personnes, alors.')),
        mcq('w03d02-l-q2', 'listening', 'family', L('Who are the three children?', 'Ba đứa trẻ là ai?'), ['The neighbours’ children', 'Léa’s brothers', 'Paul’s children'], 0, L('les enfants des voisins.', 'les enfants des voisins.'), { optionsVi: ['Con của hàng xóm', 'Anh em của Léa', 'Con của Paul'] }),
        mcq('w03d02-l-q3', 'listening', 'objects', L('How many chairs do they have?', 'Họ có bao nhiêu cái ghế?'), ['8', '15', '12'], 0, L('on a huit chaises.', 'on a huit chaises.')),
        dictation('w03d02-l-dict1', 'Les enfants des voisins.', L('Both plural: les enfants, des voisins (= de + les).', 'Cả hai đều số nhiều: les enfants, des voisins (= de + les).')),
        dictation('w03d02-l-dict2', 'On a huit chaises.', L('chaises with -s: you don’t hear it, but huit tells you it’s plural.', 'chaises có -s: bạn không nghe thấy, nhưng huit cho biết đó là số nhiều.')),
      ],
    },
    {
      id: 'w03d02-produce', type: 'production', skill: 'speaking', minutes: { 45: 5, 60: 7 }, outcomes: ['o-plural', 'o-people'],
      title: L('Speaking and writing: people around you', 'Nói và viết: những người quanh bạn'),
      steps: [
        { id: 'w03d02-s1', kind: 'speak', skill: 'speaking',
          prompt: L('Say how many people live in your home and who they are. Make the liaisons in les enfants, des amis.', 'Nói nhà bạn có bao nhiêu người và họ là ai. Nối âm trong les enfants, des amis.'),
          question: 'Il y a combien de personnes chez toi ?', reference: 'Il y a quatre personnes : mes parents, ma sœur et moi.' },
        { id: 'w03d02-w1', kind: 'write', skill: 'writing', optional45: true,
          prompt: L('Write 2 sentences about your neighbours or classmates. Use plurals.', 'Viết 2 câu về hàng xóm hoặc bạn cùng lớp. Dùng số nhiều.'),
          model: 'Mes voisins sont sympas. Ils ont deux enfants, un garçon et une fille.',
          hints: [{ re: '\\b(les|des|mes)\\s+[a-zéè]+s\\b', label: L('Plural noun with -s found.', 'Đã có danh từ số nhiều có -s.'), miss: L('Use les / des + a noun with -s.', 'Dùng les / des + danh từ có -s.') }],
          checklist: [L('Plural nouns end in -s.', 'Danh từ số nhiều kết thúc bằng -s.'), L('ils / elles with sont or ont.', 'ils / elles với sont hoặc ont.')] },
      ],
    },
    {
      id: 'w03d02-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 5, 60: 8 }, outcomes: ['o-plural'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        text('w03d02-c1', 'grammar', 'plural', L('Plural: une femme → ___', 'Số nhiều: une femme → ___'), ['des femmes'], L('des femmes', 'des femmes')),
        mcq('w03d02-c2', 'pronunciation', 'liaison', L('In les hommes, the s of les sounds…', 'Trong les hommes, chữ s của les đọc là…'), ['silent', '[s]', '[z]'], 2, L('Liaison: [le.zɔm].', 'Nối âm: [le.zɔm].'), { optionsVi: ['không đọc', '[s]', '[z]'] }),
        mcq('w03d02-c3', 'grammar', 'articles', L('Review from day 1: … ordinateur', 'Ôn ngày 1: … ordinateur'), ['le', 'la', 'l’'], 2, L('l’ordinateur.', 'l’ordinateur.')),
      ],
    },
  ],
};

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-11-29', by: 'Claude (AI acting as French teacher) + automated QA', notes: 'Fixed an empty table header; checked liaison transcriptions and gens/personnes usage.' };

require('./_culture')(day);
module.exports = day;
