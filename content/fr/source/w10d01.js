// Week 10 · Day 1 — Clothes; demonstrative adjectives ce, cet, cette, ces. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-pull', fr: 'pull', pos: 'noun', gender: 'm', article: 'le', plural: 'pulls', ipa: 'pyl', en: 'jumper, sweater', vi: 'áo len',
    ex: { fr: 'Ce pull est très chaud.', en: 'This jumper is very warm.', vi: 'Cái áo len này rất ấm.' }, note: L('Short for pull-over.', 'Viết tắt của pull-over.') },
  { id: 'v-chemise', fr: 'chemise', pos: 'noun', gender: 'f', article: 'la', plural: 'chemises', ipa: 'ʃə.miz', en: 'shirt', vi: 'áo sơ mi',
    ex: { fr: 'Il porte une chemise blanche.', en: 'He’s wearing a white shirt.', vi: 'Anh ấy mặc áo sơ mi trắng.' }, note: L('A woman’s blouse: un chemisier.', 'Áo sơ mi nữ: un chemisier.') },
  { id: 'v-pantalon', fr: 'pantalon', pos: 'noun', gender: 'm', article: 'le', plural: 'pantalons', ipa: 'pɑ̃.ta.lɔ̃', en: '(pair of) trousers', vi: 'quần dài',
    ex: { fr: 'Ce pantalon est trop long.', en: 'These trousers are too long.', vi: 'Cái quần này dài quá.' }, note: L('Singular in French: un pantalon = a pair of trousers.', 'Số ít trong tiếng Pháp: un pantalon = một cái quần.') },
  { id: 'v-robe', fr: 'robe', pos: 'noun', gender: 'f', article: 'la', plural: 'robes', ipa: 'ʁɔb', en: 'dress', vi: 'váy liền, đầm',
    ex: { fr: 'Cette robe est jolie.', en: 'This dress is pretty.', vi: 'Chiếc váy này đẹp.' }, note: null },
  { id: 'v-jupe', fr: 'jupe', pos: 'noun', gender: 'f', article: 'la', plural: 'jupes', ipa: 'ʒyp', en: 'skirt', vi: 'chân váy',
    ex: { fr: 'Elle porte une jupe noire.', en: 'She’s wearing a black skirt.', vi: 'Cô ấy mặc chân váy đen.' }, note: null },
  { id: 'v-veste', fr: 'veste', pos: 'noun', gender: 'f', article: 'la', plural: 'vestes', ipa: 'vɛst', en: 'jacket', vi: 'áo khoác',
    ex: { fr: 'Cette veste est chère.', en: 'This jacket is expensive.', vi: 'Cái áo khoác này đắt.' }, note: L('A false friend: a vest = un débardeur (UK) or un gilet (US).', 'Từ dễ nhầm: “vest” trong tiếng Anh là un débardeur (Anh) hoặc un gilet (Mỹ).') },
  { id: 'v-chaussures', fr: 'chaussures', pos: 'noun', gender: 'f', article: 'les', plural: 'chaussures', ipa: 'ʃo.syʁ', en: 'shoes', vi: 'giày',
    ex: { fr: 'Ces chaussures sont confortables.', en: 'These shoes are comfortable.', vi: 'Đôi giày này êm chân.' }, note: L('One shoe = une chaussure.', 'Một chiếc giày = une chaussure.') },
  { id: 'v-teeshirt', fr: 'tee-shirt', pos: 'noun', gender: 'm', article: 'le', plural: 'tee-shirts', ipa: 'ti.ʃœʁt', en: 'T-shirt', vi: 'áo phông, áo thun',
    ex: { fr: 'J’achète un tee-shirt pour l’été.', en: 'I’m buying a T-shirt for the summer.', vi: 'Tôi mua một cái áo phông cho mùa hè.' }, note: L('Also spelled t-shirt.', 'Cũng viết là t-shirt.') },
];

const day = {
  ...meta(10, 1, 'a1', L('This jumper, these shoes: clothes and ce, cette, ces', 'Áo len này, đôi giày này: quần áo và ce, cette, ces')),
  prerequisites: ['fr-a1-w09-d06'],
  outcomes: [
    { id: 'o-clothes', ...L('Name everyday clothes.', 'Gọi tên quần áo thường ngày.') },
    { id: 'o-demonstratives', ...L('Point things out with ce, cet, cette, ces.', 'Chỉ đồ vật với ce, cet, cette, ces.') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w10d01-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 6, 60: 8 }, outcomes: ['o-clothes'],
      title: L('New words: clothes', 'Từ mới: quần áo'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w10d01-v-match', 'vocabulary', 'clothes', L('Match each item with its meaning.', 'Nối mỗi món đồ với nghĩa của nó.'),
          [['le pull', L('the jumper', 'áo len')], ['la chemise', L('the shirt', 'áo sơ mi')], ['le pantalon', L('the trousers', 'quần dài')],
           ['la robe', L('the dress', 'váy liền')], ['la veste', L('the jacket', 'áo khoác')], ['les chaussures', L('the shoes', 'giày')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w10d01-v-e1', 'vocabulary', 'clothes', L('“Une veste” is…', '“Une veste” là…'), ['a vest', 'a jacket', 'a dress'], 1, L('une veste = a jacket (a false friend).', 'une veste = áo khoác (từ dễ nhầm).'), { optionsVi: ['áo ba lỗ', 'áo khoác', 'váy liền'] }),
      ],
    },
    {
      id: 'w10d01-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 15, 60: 19 }, outcomes: ['o-demonstratives'],
      title: L('Grammar: ce, cet, cette, ces', 'Ngữ pháp: ce, cet, cette, ces'),
      grammarTopic: { id: 'g-demonstratives', level: 'a1', title: L('Demonstrative adjectives: ce, cet, cette, ces', 'Tính từ chỉ định: ce, cet, cette, ces') },
      steps: [
        info('w10d01-g-i1', L('This, that, these, those', 'Này, kia, những… này'), [
          { t: 'objective', text: L('By the end of this lesson you can point out things in a shop: this jumper, these shoes.', 'Cuối bài, bạn có thể chỉ đồ vật trong cửa hàng: cái áo len này, đôi giày này.') },
          { t: 'p', text: L('ce, cet, cette, ces replace the article (le, la, les) when you point at something. They mean both “this” and “that”.', 'ce, cet, cette, ces thay cho mạo từ (le, la, les) khi bạn chỉ vào một vật. Chúng có nghĩa vừa là “này” vừa là “kia”.') },
          { t: 'table', head: [L('Noun', 'Danh từ'), L('Form', 'Dạng'), L('Example', 'Ví dụ')], rows: [
            [L('masculine', 'giống đực'), 'ce [sə]', 'ce pull, ce pantalon'],
            [L('masculine + vowel or silent h', 'giống đực + nguyên âm hoặc h câm'), 'cet [sɛt]', 'cet ami, cet immeuble, cet hôpital'],
            [L('feminine', 'giống cái'), 'cette [sɛt]', 'cette robe, cette veste'],
            [L('plural (m. and f.)', 'số nhiều (đực và cái)'), 'ces [se]', 'ces chaussures, ces pulls']] },
          { t: 'tip', text: L('cet and cette sound the same: [sɛt]. Like l’ before a vowel, cet avoids two vowels meeting: ce ami → cet ami.', 'cet và cette đọc giống nhau: [sɛt]. Giống l’ trước nguyên âm, cet giúp tránh hai nguyên âm đứng cạnh nhau: ce ami → cet ami.') },
          { t: 'p', text: L('To contrast two things, add -ci (here) and -là (there): ce pull-ci ou ce pull-là ? In everyday speech, -là is used much more.', 'Để so sánh hai vật, thêm -ci (đây) và -là (kia): ce pull-ci ou ce pull-là ? Trong văn nói hằng ngày, -là được dùng nhiều hơn.') },
          { t: 'mistakes', rows: [
            ['cette pantalon', 'ce pantalon', L('pantalon is masculine.', 'pantalon là giống đực.')],
            ['ce ami', 'cet ami', L('Masculine + vowel → cet.', 'Giống đực + nguyên âm → cet.')],
            ['cettes chaussures', 'ces chaussures', L('One plural form: ces.', 'Chỉ có một dạng số nhiều: ces.')]] },
        ]),
        mcq('w10d01-g-e1', 'grammar', 'demonstratives', L('… pull est chaud.', '… pull est chaud.'), ['Cette', 'Ce', 'Cet'], 1, L('pull (m.): ce pull.', 'pull (đ): ce pull.')),
        mcq('w10d01-g-e2', 'grammar', 'demonstratives', L('… chemise est petite.', '… chemise est petite.'), ['Cette', 'Ce', 'Ces'], 0, L('chemise (f.): cette chemise.', 'chemise (c): cette chemise.')),
        mcq('w10d01-g-e3', 'grammar', 'demonstratives', L('… ami s’appelle Hugo.', '… ami s’appelle Hugo.'), ['ce', 'cette', 'cet'], 2, L('Masculine + vowel: cet ami.', 'Giống đực + nguyên âm: cet ami.')),
        text('w10d01-g-e4', 'grammar', 'demonstratives', L('Complete: ___ chaussures sont confortables.', 'Hoàn thành: ___ chaussures sont confortables.'), ['Ces'], L('Plural: ces.', 'Số nhiều: ces.'), { frame: '___ chaussures sont confortables.' }),
        mcq('w10d01-g-e5', 'grammar', 'demonstratives', L('Which is correct?', 'Câu nào đúng?'), ['cette pantalon', 'cet pantalon', 'ce pantalon'], 2, L('pantalon (m.), consonant: ce.', 'pantalon (đ), phụ âm: ce.')),
        text('w10d01-g-e6', 'grammar', 'demonstratives', L('Make it plural: ce tee-shirt → ___ tee-shirts', 'Chuyển sang số nhiều: ce tee-shirt → ___ tee-shirts'), ['ces'], L('ce → ces.', 'ce → ces.'), { frame: '___ tee-shirts' }),
        text('w10d01-g-e7', 'grammar', 'demonstratives', L('Translate: “This skirt is too small.”', 'Dịch: “Cái chân váy này nhỏ quá.”'), ['Cette jupe est trop petite.'], L('cette jupe (f.) … petite (agreement).', 'cette jupe (c) … petite (hòa hợp).')),
        order('w10d01-g-e8', 'grammar', 'demonstratives', L('Put the words in order: “This jacket, how much is it?”', 'Sắp xếp các từ: “Cái áo khoác này, bao nhiêu tiền?”'),
          ['Cette', 'veste', 'c’est', 'combien'], L('Cette veste, c’est combien ? (also correct: C’est combien, cette veste ?)', 'Cette veste, c’est combien ? (cũng đúng: C’est combien, cette veste ?)'), ['combien', 'veste', 'c’est', 'Cette'], { alts: [['C’est', 'combien', 'cette', 'veste']] }),
      ],
    },
    {
      id: 'w10d01-listen', type: 'listening', skill: 'listening', minutes: { 45: 12, 60: 16 }, outcomes: ['o-clothes', 'o-demonstratives'],
      title: L('Listening: at Chloé’s shop', 'Nghe: ở cửa hàng của Chloé'),
      steps: [
        { id: 'w10d01-l-d1', kind: 'dialogue', heading: L('A jumper for the winter', 'Một chiếc áo len cho mùa đông'), context: L('December in Lyon. Linh goes to the clothes shop where Chloé works.', 'Tháng mười hai ở Lyon. Linh đến cửa hàng quần áo nơi Chloé làm việc.'), lines: [
          { sp: 'Chloé', fr: 'Salut Linh ! Tu cherches quelque chose ?', en: 'Hi Linh! Are you looking for something?', vi: 'Chào Linh! Bạn tìm gì à?' },
          { sp: 'Linh', fr: 'Oui, je cherche un pull. Il fait froid à Lyon !', en: 'Yes, I’m looking for a jumper. It’s cold in Lyon!', vi: 'Ừ, mình tìm một cái áo len. Ở Lyon lạnh quá!' },
          { sp: 'Chloé', fr: 'Regarde ce pull : il est très chaud. Et cette veste aussi.', en: 'Look at this jumper: it’s very warm. And this jacket too.', vi: 'Xem cái áo len này này: nó rất ấm. Cả cái áo khoác này nữa.' },
          { sp: 'Linh', fr: 'Ce pull, c’est combien ?', en: 'How much is this jumper?', vi: 'Cái áo len này bao nhiêu tiền?' },
          { sp: 'Chloé', fr: 'Trente-cinq euros. Et la veste, quatre-vingt-dix euros.', en: 'Thirty-five euros. And the jacket, ninety euros.', vi: 'Ba mươi lăm euro. Còn áo khoác, chín mươi euro.' },
          { sp: 'Linh', fr: 'Ah, la veste est chère… Et ces chaussures ?', en: 'Oh, the jacket is expensive… And these shoes?', vi: 'Ôi, áo khoác đắt quá… Còn đôi giày này?' },
          { sp: 'Chloé', fr: 'Soixante euros. Elles sont confortables !', en: 'Sixty euros. They’re comfortable!', vi: 'Sáu mươi euro. Đi êm chân lắm!' },
          { sp: 'Linh', fr: 'Aujourd’hui, je prends juste le pull. Merci, Chloé !', en: 'Today I’ll just take the jumper. Thanks, Chloé!', vi: 'Hôm nay mình chỉ lấy cái áo len thôi. Cảm ơn Chloé!' }],
          glossary: [['il fait froid', L('it’s cold (weather)', 'trời lạnh')], ['chaud / chaude', L('warm, hot', 'ấm, nóng')], ['cher / chère', L('expensive (day 3)', 'đắt (ngày 3)')], ['regarde', L('look (at)', 'xem này, nhìn này')], ['juste', L('just, only', 'chỉ')]] },
        mcq('w10d01-l-q1', 'listening', 'clothes', L('What is Linh looking for?', 'Linh đang tìm gì?'), ['A dress', 'A jumper', 'Shoes'], 1, L('je cherche un pull.', 'je cherche un pull.'), { optionsVi: ['Một chiếc váy', 'Một cái áo len', 'Giày'] }),
        mcq('w10d01-l-q2', 'listening', 'numbers', L('How much is the jumper?', 'Áo len giá bao nhiêu?'), ['25 €', '35 €', '90 €'], 1, L('Trente-cinq euros.', 'Trente-cinq euros.')),
        mcq('w10d01-l-q3', 'listening', 'numbers', L('How much is the jacket?', 'Áo khoác giá bao nhiêu?'), ['90 €', '60 €', '80 €'], 0, L('quatre-vingt-dix = 90.', 'quatre-vingt-dix = 90.')),
        mcq('w10d01-l-q4', 'listening', 'clothes', L('What does Linh buy?', 'Linh mua gì?'), ['The jacket and the jumper', 'The shoes', 'Only the jumper'], 2, L('je prends juste le pull.', 'je prends juste le pull.'), { optionsVi: ['Áo khoác và áo len', 'Đôi giày', 'Chỉ áo len'] }),
        mcq('w10d01-l-q5', 'listening', 'demonstratives', L('Listen. Which word do you hear?', 'Nghe. Bạn nghe thấy từ nào?'), ['ce', 'ces'], 1, L('[se] = ces (plural): ces chaussures.', '[se] = ces (số nhiều): ces chaussures.'), { audio: 'Ces chaussures sont confortables.' }),
        mcq('w10d01-l-q6', 'listening', 'demonstratives', L('Listen. Which word do you hear?', 'Nghe. Bạn nghe thấy từ nào?'), ['ce', 'ces'], 0, L('[sə] = ce: ce pantalon.', '[sə] = ce: ce pantalon.'), { audio: 'Ce pantalon est trop long.' }),
        dictation('w10d01-l-dict1', 'Cette veste est chère.', L('cette with double t; chère with è and -e (feminine).', 'cette có hai chữ t; chère có è và -e (giống cái).')),
      ],
    },
    {
      id: 'w10d01-produce', type: 'production', skill: 'writing', minutes: { 45: 7, 60: 9 }, outcomes: ['o-clothes', 'o-demonstratives'],
      title: L('Writing and speaking: in the shop window', 'Viết và nói: trong tủ kính cửa hàng'),
      steps: [
        { id: 'w10d01-w1', kind: 'write', skill: 'writing',
          prompt: L('You are looking at a shop window. Write 3 sentences about the clothes with ce, cet, cette or ces (what you like, what is too big, too small…).', 'Bạn đang xem tủ kính một cửa hàng. Viết 3 câu về quần áo với ce, cet, cette hoặc ces (bạn thích gì, cái gì to quá, nhỏ quá…).'),
          model: 'J’aime cette robe. Ce pantalon est trop grand. Ces chaussures sont jolies, mais elles sont petites.',
          hints: [{ re: '(?<![a-zà-ÿœ])(ce|cet|cette|ces) [a-zéèêâîôç-]+', label: L('ce / cet / cette / ces + noun.', 'Đã có ce / cet / cette / ces + danh từ.'), miss: L('Point at clothes: ce pull, cette robe, ces chaussures.', 'Chỉ vào quần áo: ce pull, cette robe, ces chaussures.') }],
          checklist: [L('ce (m.), cet (m. + vowel), cette (f.), ces (plural).', 'ce (đ), cet (đ + nguyên âm), cette (c), ces (số nhiều).'), L('Adjective agreement: cette robe est petite.', 'Hòa hợp tính từ: cette robe est petite.')] },
        { id: 'w10d01-s1', kind: 'speak', skill: 'speaking', optional45: true,
          prompt: L('In a shop, ask the price of a jacket and of some shoes.', 'Trong cửa hàng, hỏi giá một cái áo khoác và một đôi giày.'),
          question: 'Bonjour ! Je peux vous aider ?', reference: 'Bonjour ! Cette veste, c’est combien ? Et ces chaussures ?' },
      ],
    },
    {
      id: 'w10d01-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 5, 60: 8 }, outcomes: ['o-demonstratives'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        match('w10d01-c1', 'grammar', 'demonstratives', L('Match each noun with its demonstrative.', 'Nối mỗi danh từ với từ chỉ định của nó.'),
          [['pull', L('ce', 'ce')], ['immeuble', L('cet', 'cet')], ['robe', L('cette', 'cette')], ['chaussures', L('ces', 'ces')]],
          L('ce (m.), cet (m. + vowel), cette (f.), ces (pl.).', 'ce (đ), cet (đ + nguyên âm), cette (c), ces (số nhiều).')),
        mcq('w10d01-c2', 'vocabulary', 'clothes', L('“Un pantalon” is…', '“Un pantalon” là…'), ['a pair of trousers', 'a pair of shoes', 'a shirt'], 0, L('un pantalon = (a pair of) trousers.', 'un pantalon = một cái quần dài.'), { optionsVi: ['một cái quần dài', 'một đôi giày', 'một cái áo sơ mi'] }),
        mcq('w10d01-c3', 'grammar', 'prepositions', L('Review from week 9: Le magasin est en face … gare.', 'Ôn tuần 9: Le magasin est en face … gare.'), ['du', 'de la', 'des'], 1, L('la gare → en face de la gare.', 'la gare → en face de la gare.')),
      ],
    },
  ],
};

day.provenance.created = '2026-11-30';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-11-30', by: 'Claude (AI acting as French teacher) + automated QA', notes: "A grammar item used connaître (not taught); rewritten (… ami s’appelle Hugo). The veste false-friend note now covers both UK (débardeur) and US (gilet) “vest”. A dictation note with “-tte” rewritten. Checked: ce / cet / cette / ces and pronunciation ([sə], [sɛt], [se]); cet before a vowel or silent h; un pantalon singular; -ci / -là." };

require('./_culture')(day);
module.exports = day;
