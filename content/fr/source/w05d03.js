// Week 5 · Day 3 — Personality adjectives and their endings; reading about families. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-drole', fr: 'drôle', pos: 'adjective', ipa: 'dʁol', en: 'funny', vi: 'vui tính, hài hước',
    ex: { fr: 'Ma mère est très drôle.', en: 'My mother is very funny.', vi: 'Mẹ tôi rất vui tính.' }, note: L('Same form for men and women.', 'Nam và nữ cùng một dạng.') },
  { id: 'v-timide', fr: 'timide', pos: 'adjective', ipa: 'ti.mid', en: 'shy', vi: 'nhút nhát, rụt rè',
    ex: { fr: 'Nam est un peu timide.', en: 'Nam is a bit shy.', vi: 'Nam hơi nhút nhát.' }, note: null },
  { id: 'v-calme', fr: 'calme', pos: 'adjective', ipa: 'kalm', en: 'calm, quiet', vi: 'điềm tĩnh, trầm tính',
    ex: { fr: 'Mon père est calme.', en: 'My father is calm.', vi: 'Bố tôi điềm tĩnh.' }, note: null },
  { id: 'v-serieux', fr: 'sérieux / sérieuse', pos: 'adjective', ipa: 'se.ʁjø, se.ʁjøz', en: 'serious; reliable', vi: 'nghiêm túc; đáng tin cậy',
    ex: { fr: 'C’est une étudiante sérieuse.', en: 'She’s a hard-working student.', vi: 'Cô ấy là một sinh viên chăm chỉ.' },
    note: L('-eux → -euse. The masculine plural does not change: ils sont sérieux.', '-eux → -euse. Giống đực số nhiều không đổi: ils sont sérieux.') },
  { id: 'v-sportif', fr: 'sportif / sportive', pos: 'adjective', ipa: 'spɔʁ.tif, spɔʁ.tiv', en: 'sporty, athletic', vi: 'thích thể thao, năng vận động',
    ex: { fr: 'Ma sœur est très sportive.', en: 'My sister is very sporty.', vi: 'Em gái tôi rất mê thể thao.' }, note: L('-if → -ive.', '-if → -ive.') },
  { id: 'v-bavard', fr: 'bavard / bavarde', pos: 'adjective', ipa: 'ba.vaʁ, ba.vaʁd', en: 'chatty, talkative', vi: 'nói nhiều, hay chuyện',
    ex: { fr: 'Mon oncle est bavard.', en: 'My uncle is talkative.', vi: 'Chú tôi nói nhiều.' }, note: null },
  { id: 'v-intelligent', fr: 'intelligent / intelligente', pos: 'adjective', ipa: 'ɛ̃.te.li.ʒɑ̃, ɛ̃.te.li.ʒɑ̃t', en: 'intelligent, clever', vi: 'thông minh',
    ex: { fr: 'Tes sœurs sont intelligentes.', en: 'Your sisters are clever.', vi: 'Các chị em gái bạn thông minh.' }, note: null },
  { id: 'v-heureux', fr: 'heureux / heureuse', pos: 'adjective', ipa: 'œ.ʁø, œ.ʁøz', en: 'happy', vi: 'hạnh phúc, vui',
    ex: { fr: 'Ma grand-mère est heureuse.', en: 'My grandmother is happy.', vi: 'Bà tôi hạnh phúc.' }, note: L('The h is silent.', 'Chữ h không đọc.') },
];

const day = {
  ...meta(5, 3, 'a1', L('Personality: reading about families', 'Tính cách: đọc về các gia đình')),
  prerequisites: ['fr-a1-w05-d02'],
  outcomes: [
    { id: 'o-adj-patterns', ...L('Use the common feminine patterns: -eux / -euse, -if / -ive, and adjectives ending in -e.', 'Dùng các mẫu giống cái thường gặp: -eux / -euse, -if / -ive, và tính từ kết thúc bằng -e.') },
    { id: 'o-adj-position', ...L('Place adjectives after the noun, except a few short ones.', 'Đặt tính từ sau danh từ, trừ một vài tính từ ngắn.') },
    { id: 'o-read-family', ...L('Understand an email and a blog post describing a family.', 'Hiểu một email và một bài blog miêu tả gia đình.') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w05d03-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 6, 60: 8 }, outcomes: ['o-adj-patterns'],
      title: L('New words: personality', 'Từ mới: tính cách'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w05d03-v-match', 'vocabulary', 'personality', L('Match each adjective with its meaning.', 'Nối mỗi tính từ với nghĩa của nó.'),
          [['drôle', L('funny', 'vui tính')], ['timide', L('shy', 'nhút nhát')], ['bavard', L('chatty', 'nói nhiều')],
           ['sportif', L('sporty', 'mê thể thao')], ['heureux', L('happy', 'hạnh phúc')], ['calme', L('calm', 'điềm tĩnh')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w05d03-v-e1', 'vocabulary', 'personality', L('Someone who talks a lot is…', 'Người nói rất nhiều là người…'), ['timide', 'bavard', 'calme'], 1, L('bavard = chatty.', 'bavard = nói nhiều.')),
      ],
    },
    {
      id: 'w05d03-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 10, 60: 13 }, outcomes: ['o-adj-patterns', 'o-adj-position'],
      title: L('Grammar: adjective endings and position', 'Ngữ pháp: đuôi và vị trí của tính từ'),
      grammarTopic: { id: 'g-adj-patterns', level: 'a1', title: L('Adjective endings (-eux, -if) and position', 'Đuôi tính từ (-eux, -if) và vị trí') },
      steps: [
        info('w05d03-g-i1', L('Common feminine patterns', 'Các mẫu giống cái thường gặp'), [
          { t: 'objective', text: L('By the end of this lesson you can describe someone’s character with correctly agreed adjectives.', 'Cuối bài, bạn có thể miêu tả tính cách của một người với tính từ hòa hợp đúng.') },
          { t: 'table', head: [L('Ending', 'Đuôi'), L('Masculine', 'Giống đực'), L('Feminine', 'Giống cái'), L('Masculine plural', 'Giống đực số nhiều')], rows: [
            [L('-e: no change', '-e: không đổi'), 'drôle, timide, calme', 'drôle, timide, calme', 'drôles'],
            [L('-eux → -euse', '-eux → -euse'), 'sérieux, heureux', 'sérieuse, heureuse', L('sérieux (no change)', 'sérieux (không đổi)')],
            [L('-if → -ive', '-if → -ive'), 'sportif', 'sportive', 'sportifs'],
            [L('most others: + e', 'phần lớn còn lại: + e'), 'bavard, intelligent', 'bavarde, intelligente', 'bavards']] },
          { t: 'tip', text: L('A word that already ends in -s or -x does not add another -s in the masculine plural: un ami sérieux, des amis sérieux.', 'Từ đã kết thúc bằng -s hoặc -x thì không thêm -s nữa ở giống đực số nhiều: un ami sérieux, des amis sérieux.') },
        ]),
        info('w05d03-g-i2', L('Where does the adjective go?', 'Tính từ đặt ở đâu?'), [
          { t: 'p', text: L('Most adjectives come after the noun, as in Vietnamese: un ami drôle (một người bạn vui tính). A few short, very common adjectives come before it: un petit frère, une grande maison, une jeune femme, un joli studio.', 'Phần lớn tính từ đứng sau danh từ, giống tiếng Việt: un ami drôle (một người bạn vui tính). Một vài tính từ ngắn, rất thông dụng đứng trước: un petit frère, une grande maison, une jeune femme, un joli studio.') },
          { t: 'compare', text: L('English puts adjectives before the noun (a funny friend); French usually puts them after (un ami drôle).', 'Tiếng Anh đặt tính từ trước danh từ (a funny friend); tiếng Pháp thường đặt sau (un ami drôle).') },
          { t: 'mistakes', rows: [
            ['une fille sérieux', 'une fille sérieuse', L('-eux → -euse for a feminine noun.', '-eux → -euse với danh từ giống cái.')],
            ['des amis sérieuxs', 'des amis sérieux', L('Already ends in -x: no -s.', 'Đã kết thúc bằng -x: không thêm -s.')],
            ['une sportive fille', 'une fille sportive', L('Most adjectives go after the noun.', 'Phần lớn tính từ đứng sau danh từ.')]] },
        ]),
        text('w05d03-g-e1', 'grammar', 'adjectives', L('Complete with sérieux: Ma sœur est ___.', 'Hoàn thành với sérieux: Ma sœur est ___.'), ['sérieuse'], L('-eux → -euse.', '-eux → -euse.'), { frame: 'Ma sœur est ___.' }),
        text('w05d03-g-e2', 'grammar', 'adjectives', L('Complete with sportif: Ma mère est ___.', 'Hoàn thành với sportif: Ma mère est ___.'), ['sportive'], L('-if → -ive.', '-if → -ive.'), { frame: 'Ma mère est ___.' }),
        text('w05d03-g-e3', 'grammar', 'adjectives', L('Complete with heureux: Mes parents sont ___.', 'Hoàn thành với heureux: Mes parents sont ___.'), ['heureux'], L('Masculine plural of heureux: no change.', 'Giống đực số nhiều của heureux: không đổi.'), { frame: 'Mes parents sont ___.' }),
        text('w05d03-g-e4', 'grammar', 'adjectives', L('Complete with intelligent: Mes sœurs sont ___.', 'Hoàn thành với intelligent: Mes sœurs sont ___.'), ['intelligentes'], L('Feminine plural: intelligentes.', 'Giống cái số nhiều: intelligentes.'), { frame: 'Mes sœurs sont ___.' }),
        mcq('w05d03-g-e5', 'grammar', 'adjectives', L('Which adjective is the same for a man and a woman?', 'Tính từ nào giống nhau cho nam và nữ?'), ['bavard', 'drôle', 'sportif'], 1, L('drôle already ends in -e.', 'drôle đã kết thúc bằng -e.')),
        mcq('w05d03-g-e6', 'grammar', 'adjectives', L('Choose the correct phrase.', 'Chọn cụm từ đúng.'), ['une timide fille', 'une fille timide'], 1, L('timide goes after the noun.', 'timide đứng sau danh từ.')),
        mcq('w05d03-g-e7', 'grammar', 'adjectives', L('Choose the correct phrase.', 'Chọn cụm từ đúng.'), ['un petit frère', 'un frère petit'], 0, L('petit is one of the short adjectives that go before the noun.', 'petit là một trong những tính từ ngắn đứng trước danh từ.')),
        text('w05d03-g-e8', 'grammar', 'adjectives', L('Translate: “a chatty (female) friend”', 'Dịch: “một người bạn (nữ) nói nhiều”'), ['une amie bavarde'], L('une amie bavarde — feminine, adjective after the noun.', 'une amie bavarde — giống cái, tính từ sau danh từ.')),
        mcq('w05d03-g-e9', 'listening', 'adjectives', L('Listen. Is it about a man or a woman?', 'Nghe. Câu nói về một người nam hay nữ?'), ['a man', 'a woman'], 1,
          L('[se.ʁjøz] with a final [z]: sérieuse, a woman.', '[se.ʁjøz] có âm [z] cuối: sérieuse, một người nữ.'), { audio: 'Mon amie est sérieuse.', optionsVi: ['một người nam', 'một người nữ'] }),
      ],
    },
    {
      id: 'w05d03-read', type: 'reading', skill: 'reading', minutes: { 45: 17, 60: 22 }, outcomes: ['o-read-family', 'o-adj-patterns'],
      title: L('Reading: two families', 'Đọc: hai gia đình'),
      steps: [
        info('w05d03-r-i1', L('Reading strategy: who is who?', 'Chiến lược đọc: ai là ai?'), [
          { t: 'p', text: L('In a text about a family, first find the people (mon père, ma sœur…), then the adjectives that describe each one. The ending of the adjective often tells you who it belongs to.', 'Trong một bài viết về gia đình, trước hết hãy tìm các nhân vật (mon père, ma sœur…), rồi tìm tính từ miêu tả từng người. Đuôi của tính từ thường cho bạn biết nó thuộc về ai.') },
        ]),
        { id: 'w05d03-r-t1', kind: 'reading', heading: L('Un e-mail de Linh', 'Un e-mail de Linh'), words: 78, origin: 'original',
          paras: [
            'Salut Chloé !',
            'Voici ma famille à Hanoï. Mon père est ingénieur. Il est calme et un peu sérieux. Ma mère est {{professeure de mathématiques|a-maths}} : elle est drôle et très bavarde !',
            'Mon petit frère, Nam, a quinze ans. Il est sportif — il joue au football {{tous les jours|a-tlj}} — mais il est timide.',
            'Ma grand-mère habite avec nous. Elle est âgée, mais très {{active|a-active}} : elle cuisine {{le meilleur|a-meilleur}} phở de Hanoï !',
            'Le week-end, je {{téléphone à|a-tel}} ma famille. Bisous, Linh'],
          annotations: {
            'a-maths': { fr: 'professeure de mathématiques', en: 'maths teacher', vi: 'giáo viên toán', note: null },
            'a-tlj': { fr: 'tous les jours', en: 'every day', vi: 'mỗi ngày', note: null },
            'a-active': { fr: 'actif / active', en: 'active', vi: 'năng động', note: L('Same pattern as sportif / sportive.', 'Cùng mẫu với sportif / sportive.') },
            'a-meilleur': { fr: 'le meilleur', en: 'the best', vi: 'ngon nhất, tốt nhất', note: null },
            'a-tel': { fr: 'téléphoner à', en: 'to phone (someone)', vi: 'gọi điện cho (ai)', note: L('A regular -er verb.', 'Một động từ nhóm -er có quy tắc.') } } },
        mcq('w05d03-r-q1', 'reading', 'personality', L('What is Linh’s father like?', 'Bố của Linh là người thế nào?'), ['Funny and chatty', 'Calm and a bit serious', 'Sporty and shy'], 1,
          L('Il est calme et un peu sérieux.', 'Il est calme et un peu sérieux.'), { optionsVi: ['Vui tính và nói nhiều', 'Điềm tĩnh và hơi nghiêm túc', 'Mê thể thao và nhút nhát'] }),
        mcq('w05d03-r-q2', 'reading', 'personality', L('Who is chatty?', 'Ai nói nhiều?'), ['Linh’s mother', 'Nam', 'Linh’s grandmother'], 0,
          L('Ma mère … elle est drôle et très bavarde.', 'Ma mère … elle est drôle et très bavarde.'), { optionsVi: ['Mẹ của Linh', 'Nam', 'Bà của Linh'] }),
        mcq('w05d03-r-q3', 'reading', 'personality', L('What is Nam like?', 'Nam là người thế nào?'), ['Calm and serious', 'Chatty', 'Sporty but shy'], 2,
          L('Il est sportif … mais il est timide.', 'Il est sportif … mais il est timide.'), { optionsVi: ['Điềm tĩnh và nghiêm túc', 'Nói nhiều', 'Mê thể thao nhưng nhút nhát'] }),
        { id: 'w05d03-r-t2', kind: 'reading', heading: L('Le blog de Karim : ma famille', 'Le blog de Karim : ma famille'), words: 72, origin: 'original',
          paras: [
            'Ma famille habite à Marseille. Mes parents ont un petit restaurant {{près du port|a-port}}.',
            'Mon père est {{cuisinier|a-cuisinier}} : il est sérieux, mais très gentil. Ma mère est très {{sociable|a-sociable}} : elle parle avec {{tous les clients|a-clients}} !',
            'J’ai deux sœurs, Nadia et Samia. Ce sont des {{jumelles|a-jumelles}} : elles ont dix-huit ans. Elles sont intelligentes et drôles.',
            'Moi, je suis serveur dans un café à Lyon. Le restaurant, c’est une histoire de famille !'],
          annotations: {
            'a-port': { fr: 'près du port', en: 'near the harbour', vi: 'gần cảng', note: null },
            'a-cuisinier': { fr: 'cuisinier / cuisinière', en: 'cook, chef', vi: 'đầu bếp', note: null },
            'a-sociable': { fr: 'sociable', en: 'sociable, outgoing', vi: 'hòa đồng', note: null },
            'a-clients': { fr: 'tous les clients', en: 'all the customers', vi: 'tất cả khách hàng', note: null },
            'a-jumelles': { fr: 'des jumelles (f) / des jumeaux (m)', en: 'twins', vi: 'chị em sinh đôi', note: null } } },
        mcq('w05d03-r-q4', 'reading', 'family', L('What do Karim’s parents have?', 'Bố mẹ của Karim có gì?'), ['A café in Lyon', 'A small restaurant in Marseille', 'A shop'], 1,
          L('Mes parents ont un petit restaurant près du port.', 'Mes parents ont un petit restaurant près du port.'), { optionsVi: ['Một quán cà phê ở Lyon', 'Một nhà hàng nhỏ ở Marseille', 'Một cửa hàng'] }),
        mcq('w05d03-r-q5', 'reading', 'family', L('What is special about Nadia and Samia?', 'Nadia và Samia có gì đặc biệt?'), ['They are twins', 'They are cooks', 'They live in Lyon'], 0,
          L('Ce sont des jumelles : elles ont dix-huit ans.', 'Ce sont des jumelles : elles ont dix-huit ans.'), { optionsVi: ['Họ là chị em sinh đôi', 'Họ là đầu bếp', 'Họ sống ở Lyon'] }),
        mcq('w05d03-r-q6', 'reading', 'adjectives', L('In “Elles sont intelligentes et drôles”, why is there no extra -e on drôles?', 'Trong “Elles sont intelligentes et drôles”, tại sao drôles không thêm -e?'), ['It’s a mistake', 'drôle is only for men', 'drôle already ends in -e; only the plural -s is added'], 2,
          L('drôle → drôles: just the plural -s.', 'drôle → drôles: chỉ thêm -s số nhiều.'), { optionsVi: ['Đó là lỗi', 'drôle chỉ dùng cho nam', 'drôle đã kết thúc bằng -e; chỉ thêm -s số nhiều'] }),
      ],
    },
    {
      id: 'w05d03-produce', type: 'production', skill: 'writing', minutes: { 45: 6, 60: 8 }, outcomes: ['o-adj-patterns', 'o-adj-position'],
      title: L('Writing and speaking: their personality', 'Viết và nói: tính cách của họ'),
      steps: [
        { id: 'w05d03-w1', kind: 'write', skill: 'writing',
          prompt: L('Like Linh, describe the personality of two people in your family (3–4 sentences, at least three adjectives).', 'Giống Linh, miêu tả tính cách của hai người trong gia đình bạn (3–4 câu, ít nhất ba tính từ).'),
          model: 'Ma mère est sérieuse et très gentille. Mon frère a vingt ans. Il est drôle et bavard, mais il est un peu timide avec les gens.',
          hints: [
            { re: '\\b(mon|ma|mes)\\s+[a-zéèêç-]+', label: L('mon / ma / mes used.', 'Đã dùng mon / ma / mes.'), miss: L('Say who: ma mère, mon frère…', 'Nói là ai: ma mère, mon frère…') },
            { re: '\\b(drôles?|timides?|calmes?|sérieu(x|se|ses)|sporti(f|ve|fs|ves)|bavarde?s?|intelligente?s?|heureu(x|se|ses)|gentil(le)?s?|sympas?)\\b', label: L('Personality adjectives used.', 'Đã dùng tính từ chỉ tính cách.'), miss: L('Use adjectives from today: drôle, sérieux, sportif…', 'Dùng tính từ hôm nay: drôle, sérieux, sportif…') }],
          checklist: [L('Each adjective agrees: -euse, -ive, -e, plural -s.', 'Mỗi tính từ đều hòa hợp: -euse, -ive, -e, số nhiều -s.'),
            L('Adjectives after the noun, except petit, grand, jeune, joli.', 'Tính từ sau danh từ, trừ petit, grand, jeune, joli.')] },
        { id: 'w05d03-s1', kind: 'speak', skill: 'speaking', optional45: true,
          prompt: L('A friend asks about your best friend (meilleur ami / meilleure amie). Give two adjectives.', 'Một người bạn hỏi về bạn thân của bạn (meilleur ami / meilleure amie). Đưa ra hai tính từ.'),
          question: 'Et ta meilleure amie ? Ou ton meilleur ami ?', reference: 'Ma meilleure amie est drôle et très intelligente.' },
      ],
    },
    {
      id: 'w05d03-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 5, 60: 8 }, outcomes: ['o-adj-patterns'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        match('w05d03-c1', 'grammar', 'adjectives', L('Match each masculine form with its feminine.', 'Nối mỗi dạng giống đực với dạng giống cái.'),
          [['sérieux', L('sérieuse', 'sérieuse')], ['sportif', L('sportive', 'sportive')], ['gentil', L('gentille', 'gentille')], ['petit', L('petite', 'petite')], ['drôle', L('drôle', 'drôle')]],
          L('-eux → -euse, -if → -ive, -il → -ille, + e; -e stays.', '-eux → -euse, -if → -ive, -il → -ille, + e; -e giữ nguyên.')),
        mcq('w05d03-c2', 'grammar', 'adjectives', L('Mes cousins sont très …', 'Mes cousins sont très …'), ['heureuses', 'heureux', 'heureuse'], 1, L('Masculine plural: heureux.', 'Giống đực số nhiều: heureux.')),
        mcq('w05d03-c3', 'grammar', 'possessives', L('Review from day 1: Karim et … sœurs', 'Ôn ngày 1: Karim et … sœurs'), ['ses', 'sa', 'son'], 0, L('Plural: ses sœurs.', 'Số nhiều: ses sœurs.')),
      ],
    },
  ],
};

day.provenance.created = '2026-11-30';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-11-30', by: 'Claude (AI acting as French teacher) + automated QA', notes: "A non-word distractor (heureuxs) replaced by real forms; a convoluted speaking question simplified; reading word counts corrected (84 → 78, 74 → 72)." };

require('./_culture')(day);
module.exports = day;
