// Week 9 · Day 2 — Directions by ear; ordinal numbers; the French r. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-agauche', fr: 'à gauche', pos: 'expression', ipa: 'a ɡoʃ', en: 'on the left, (to the) left', vi: 'bên trái, rẽ trái',
    ex: { fr: 'Vous tournez à gauche.', en: 'You turn left.', vi: 'Anh/chị rẽ trái.' }, note: null },
  { id: 'v-adroite', fr: 'à droite', pos: 'expression', ipa: 'a dʁwat', en: 'on the right, (to the) right', vi: 'bên phải, rẽ phải',
    ex: { fr: 'La banque est à droite.', en: 'The bank is on the right.', vi: 'Ngân hàng ở bên phải.' }, note: L('Don’t confuse with tout droit (straight on).', 'Đừng nhầm với tout droit (đi thẳng).') },
  { id: 'v-toutdroit', fr: 'tout droit', pos: 'expression', ipa: 'tu dʁwa', en: 'straight on, straight ahead', vi: 'đi thẳng',
    ex: { fr: 'Vous allez tout droit.', en: 'You go straight on.', vi: 'Anh/chị đi thẳng.' }, note: L('droit [dʁwa] (straight) vs droite [dʁwat] (right): listen for the final [t].', 'droit [dʁwa] (thẳng) và droite [dʁwat] (phải): hãy nghe âm [t] cuối.') },
  { id: 'v-tourner', fr: 'tourner', pos: 'verb', ipa: 'tuʁ.ne', en: 'to turn', vi: 'rẽ, quẹo',
    ex: { fr: 'Tournez à droite après la banque.', en: 'Turn right after the bank.', vi: 'Rẽ phải sau ngân hàng.' }, note: null },
  { id: 'v-traverser', fr: 'traverser', pos: 'verb', ipa: 'tʁa.vɛʁ.se', en: 'to cross', vi: 'băng qua, đi qua',
    ex: { fr: 'Vous traversez la place.', en: 'You cross the square.', vi: 'Anh/chị đi qua quảng trường.' }, note: null },
  { id: 'v-rue', fr: 'rue', pos: 'noun', gender: 'f', article: 'la', plural: 'rues', ipa: 'ʁy', en: 'street', vi: 'phố, đường phố',
    ex: { fr: 'Prenez la deuxième rue à gauche.', en: 'Take the second street on the left.', vi: 'Đi vào con phố thứ hai bên trái.' }, note: L('[ʁy]: the French r and the French u together.', '[ʁy]: âm r và âm u của tiếng Pháp cùng lúc.') },
  { id: 'v-place', fr: 'place', pos: 'noun', gender: 'f', article: 'la', plural: 'places', ipa: 'plas', en: 'square (in a town); seat, space', vi: 'quảng trường; chỗ ngồi',
    ex: { fr: 'La place Bellecour est très grande.', en: 'Place Bellecour is very big.', vi: 'Quảng trường Bellecour rất rộng.' }, note: null },
  { id: 'v-carrefour', fr: 'carrefour', pos: 'noun', gender: 'm', article: 'le', plural: 'carrefours', ipa: 'kaʁ.fuʁ', en: 'crossroads, junction', vi: 'ngã tư',
    ex: { fr: 'Au carrefour, tournez à gauche.', en: 'At the crossroads, turn left.', vi: 'Đến ngã tư, rẽ trái.' }, note: null },
];

const day = {
  ...meta(9, 2, 'a1', L('Left, right, straight on: understanding directions', 'Trái, phải, đi thẳng: hiểu lời chỉ đường')),
  prerequisites: ['fr-a1-w09-d01'],
  outcomes: [
    { id: 'o-directions', ...L('Understand directions: tout droit, à gauche, à droite, tourner, traverser.', 'Hiểu lời chỉ đường: tout droit, à gauche, à droite, tourner, traverser.') },
    { id: 'o-ordinals', ...L('Use premier / première, deuxième, troisième.', 'Dùng premier / première, deuxième, troisième.') },
    { id: 'o-french-r', ...L('Pronounce the French r [ʁ].', 'Phát âm âm r tiếng Pháp [ʁ].') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w09d02-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 6, 60: 8 }, outcomes: ['o-directions'],
      title: L('New words: directions', 'Từ mới: chỉ đường'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w09d02-v-match', 'vocabulary', 'directions', L('Match each expression with its meaning.', 'Nối mỗi cụm từ với nghĩa của nó.'),
          [['à gauche', L('left', 'bên trái')], ['à droite', L('right', 'bên phải')], ['tout droit', L('straight on', 'đi thẳng')],
           ['traverser', L('to cross', 'băng qua')], ['la rue', L('the street', 'đường phố')], ['le carrefour', L('the crossroads', 'ngã tư')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w09d02-v-e1', 'vocabulary', 'directions', L('“Tout droit” means…', '“Tout droit” nghĩa là…'), ['turn right', 'straight on', 'on the left'], 1, L('tout droit = straight on; à droite = right.', 'tout droit = đi thẳng; à droite = bên phải.'), { optionsVi: ['rẽ phải', 'đi thẳng', 'bên trái'] }),
      ],
    },
    {
      id: 'w09d02-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 12, 60: 15 }, outcomes: ['o-directions', 'o-ordinals'],
      title: L('Grammar: giving directions; first, second, third', 'Ngữ pháp: chỉ đường; thứ nhất, thứ hai, thứ ba'),
      grammarTopic: { id: 'g-directions', level: 'a1', title: L('Directions with vous + present; ordinal numbers', 'Chỉ đường với vous + hiện tại; số thứ tự') },
      steps: [
        info('w09d02-g-i1', L('Directions with vous', 'Chỉ đường với vous'), [
          { t: 'objective', text: L('By the end of this lesson you can follow directions in the street.', 'Cuối bài, bạn có thể làm theo lời chỉ đường trên phố.') },
          { t: 'p', text: L('People often give directions with vous + the present tense, as a description of the route.', 'Người ta thường chỉ đường bằng vous + thì hiện tại, như miêu tả lộ trình.') },
          { t: 'examples', rows: [
            ['Vous allez tout droit.', L('You go straight on.', 'Anh/chị đi thẳng.')],
            ['Vous tournez à gauche au carrefour.', L('You turn left at the crossroads.', 'Đến ngã tư anh/chị rẽ trái.')],
            ['Vous traversez la place.', L('You cross the square.', 'Anh/chị đi qua quảng trường.')],
            ['Vous prenez la deuxième rue à droite.', L('You take the second street on the right.', 'Anh/chị đi vào con phố thứ hai bên phải.')],
            ['C’est sur votre gauche.', L('It’s on your left.', 'Nó ở bên trái anh/chị.')]] },
          { t: 'tip', text: L('You will also hear the imperative (Tournez à gauche !) — the same form without vous. It comes in week 11.', 'Bạn cũng sẽ nghe thấy câu mệnh lệnh (Tournez à gauche !) — cùng dạng nhưng bỏ vous. Sẽ học ở tuần 11.') },
        ]),
        info('w09d02-g-i2', L('premier, deuxième, troisième', 'premier, deuxième, troisième'), [
          { t: 'table', head: [L('Number', 'Số'), L('Ordinal', 'Số thứ tự'), L('Example', 'Ví dụ')], rows: [
            ['1', 'premier / première', 'la première rue, le premier carrefour'], ['2', 'deuxième', 'la deuxième rue'], ['3', 'troisième', 'le troisième étage'], ['4', 'quatrième', 'la quatrième rue']] },
          { t: 'p', text: L('After first, add -ième to the number: deux → deuxième, trois → troisième. If the number ends in -e, drop it: quatre → quatrième. Two small changes to learn later: cinq → cinquième, neuf → neuvième.', 'Từ thứ hai trở đi, thêm -ième vào số: deux → deuxième, trois → troisième. Nếu số kết thúc bằng -e, bỏ -e: quatre → quatrième. Hai thay đổi nhỏ sẽ học sau: cinq → cinquième, neuf → neuvième.') },
          { t: 'mistakes', rows: [
            ['la unième rue', 'la première rue', L('First = premier / première.', 'Thứ nhất = premier / première.')],
            ['la quatreième rue', 'la quatrième rue', L('Drop the -e: quatrième.', 'Bỏ -e: quatrième.')],
            ['Vous tournez à droit.', 'Vous tournez à droite.', L('Right = à droite (with -e).', 'Phải = à droite (có -e).')]] },
        ]),
        mcq('w09d02-g-e1', 'grammar', 'directions', L('“Turn left” =', '“Rẽ trái” ='), ['Vous tournez à droite.', 'Vous allez tout droit.', 'Vous tournez à gauche.'], 2, L('à gauche = left.', 'à gauche = bên trái.')),
        text('w09d02-g-e2', 'grammar', 'directions', L('Complete: Vous allez ___ (straight on).', 'Hoàn thành: Vous allez ___ (đi thẳng).'), ['tout droit'], L('tout droit.', 'tout droit.'), { frame: 'Vous allez ___.' }),
        text('w09d02-g-e3', 'grammar', 'directions', L('Complete: Prenez la ___ rue à droite. (1st)', 'Hoàn thành: Prenez la ___ rue à droite. (thứ nhất)'), ['première'], L('rue is feminine: la première rue.', 'rue là giống cái: la première rue.'), { frame: 'Prenez la ___ rue à droite.' }),
        text('w09d02-g-e4', 'grammar', 'directions', L('Write the ordinal of trois.', 'Viết số thứ tự của trois.'), ['troisième'], L('trois → troisième.', 'trois → troisième.')),
        mcq('w09d02-g-e5', 'grammar', 'directions', L('The ordinal of quatre is…', 'Số thứ tự của quatre là…'), ['quatrième', 'quatorze', 'quarante'], 0, L('quatre − e + ième = quatrième. (quatorze = 14, quarante = 40)', 'quatre − e + ième = quatrième. (quatorze = 14, quarante = 40)')),
        text('w09d02-g-e6', 'grammar', 'directions', L('Translate: “You cross the square.” (vous)', 'Dịch: “Anh/chị đi qua quảng trường.” (vous)'), ['Vous traversez la place.'], L('Vous traversez la place.', 'Vous traversez la place.')),
        order('w09d02-g-e7', 'grammar', 'directions', L('Put the words in order: “You take the second street on the left.”', 'Sắp xếp các từ: “Anh/chị đi vào con phố thứ hai bên trái.”'),
          ['Vous', 'prenez', 'la', 'deuxième', 'rue', 'à', 'gauche'], L('Vous prenez la deuxième rue à gauche.', 'Vous prenez la deuxième rue à gauche.'), ['gauche', 'deuxième', 'Vous', 'à', 'rue', 'prenez', 'la']),
      ],
    },
    {
      id: 'w09d02-listen', type: 'listening', skill: 'listening', minutes: { 45: 17, 60: 22 }, outcomes: ['o-directions', 'o-french-r', 'o-ordinals'],
      title: L('Listening: finding the way', 'Nghe: tìm đường'),
      steps: [
        info('w09d02-l-i1', L('The French r', 'Âm r tiếng Pháp'), [
          { t: 'p', text: L('The French r [ʁ] is made at the back of the mouth, a little behind where you say [ɡ], with air rubbing softly. It is close to the Vietnamese g in “ga”, said a little further back — not the r of English or of Vietnamese “ra”.', 'Âm r tiếng Pháp [ʁ] được phát ra ở phía sau miệng, lùi vào trong một chút so với chỗ bạn phát âm [ɡ], với luồng hơi cọ xát nhẹ. Nó gần với âm g trong “ga” của tiếng Việt, phát ra lùi vào trong một chút — không giống âm r của tiếng Anh hay “ra” của tiếng Việt.') },
          { t: 'say', items: [['la rue', 'la ʁy'], ['à droite', 'a dʁwat'], ['traverser', 'tʁa.vɛʁ.se'], ['le carrefour', 'lə kaʁ.fuʁ'], ['tourner', 'tuʁ.ne']] },
          { t: 'tip', text: L('Listen for droite [dʁwat] (right) vs droit [dʁwa] (straight): the final [t] matters.', 'Hãy nghe droite [dʁwat] (phải) và droit [dʁwa] (thẳng): âm [t] cuối rất quan trọng.') },
        ]),
        { id: 'w09d02-l-rep', kind: 'repeat', heading: L('Listen and repeat', 'Nghe và nhắc lại'), items: [
          { fr: 'Vous tournez à droite.', ipa: 'vu tuʁ.ne a dʁwat' }, { fr: 'Vous allez tout droit.', ipa: 'vu.z‿a.le tu dʁwa' },
          { fr: 'Traversez la rue.', ipa: 'tʁa.vɛʁ.se la ʁy' }, { fr: 'Au carrefour, à gauche.', ipa: 'o kaʁ.fuʁ a ɡoʃ' }] },
        mcq('w09d02-l-q1', 'listening', 'directions', L('Listen. Right or straight on?', 'Nghe. Rẽ phải hay đi thẳng?'), ['right (à droite)', 'straight on (tout droit)'], 0, L('[a dʁwat] with a final [t]: à droite.', '[a dʁwat] có [t] cuối: à droite.'), { audio: 'Vous tournez à droite.', optionsVi: ['phải (à droite)', 'thẳng (tout droit)'] }),
        mcq('w09d02-l-q2', 'listening', 'directions', L('Listen. Right or straight on?', 'Nghe. Rẽ phải hay đi thẳng?'), ['right (à droite)', 'straight on (tout droit)'], 1, L('[tu dʁwa], no [t]: tout droit.', '[tu dʁwa], không có [t]: tout droit.'), { audio: 'Vous allez tout droit.', optionsVi: ['phải (à droite)', 'thẳng (tout droit)'] }),
        mcq('w09d02-l-q3', 'listening', 'directions', L('Listen. Which street?', 'Nghe. Con phố nào?'), ['the 1st on the left', 'the 3rd on the left', 'the 3rd on the right'], 2, L('la troisième rue à droite.', 'la troisième rue à droite.'), { audio: 'Vous prenez la troisième rue à droite.', optionsVi: ['phố thứ 1 bên trái', 'phố thứ 3 bên trái', 'phố thứ 3 bên phải'] }),
        { id: 'w09d02-l-d1', kind: 'dialogue', heading: L('A tourist in Lyon', 'Một du khách ở Lyon'), context: L('Near the Hôtel de Ville, an older tourist stops Linh.', 'Gần tòa thị chính, một du khách lớn tuổi hỏi đường Linh.'), lines: [
          { sp: 'Touriste', fr: 'Excusez-moi. La place Bellecour, s’il vous plaît ?', en: 'Excuse me. Place Bellecour, please?', vi: 'Xin lỗi cô. Cho hỏi quảng trường Bellecour ở đâu ạ?' },
          { sp: 'Linh', fr: 'Vous allez tout droit dans la rue de la République, pendant dix minutes.', en: 'You go straight down rue de la République, for ten minutes.', vi: 'Ông đi thẳng theo phố République, khoảng mười phút.' },
          { sp: 'Touriste', fr: 'Tout droit ? Je ne tourne pas ?', en: 'Straight on? I don’t turn?', vi: 'Đi thẳng à? Tôi không phải rẽ à?' },
          { sp: 'Linh', fr: 'Non. La place est au bout de la rue. C’est une très grande place, avec une statue au milieu.', en: 'No. The square is at the end of the street. It’s a very big square, with a statue in the middle.', vi: 'Không ạ. Quảng trường ở cuối phố. Đó là một quảng trường rất rộng, có một bức tượng ở giữa.' },
          { sp: 'Touriste', fr: 'Merci beaucoup !', en: 'Thank you very much!', vi: 'Cảm ơn cô nhiều!' }],
          glossary: [['pendant dix minutes', L('for ten minutes', 'trong mười phút')], ['au bout de', L('at the end of', 'ở cuối')], ['au milieu', L('in the middle', 'ở giữa')]] },
        mcq('w09d02-l-q4', 'listening', 'directions', L('How does the tourist get to Place Bellecour?', 'Du khách đến quảng trường Bellecour bằng cách nào?'), ['Straight on for ten minutes', 'Second street on the left', 'Cross the river'], 0,
          L('tout droit dans la rue de la République, pendant dix minutes.', 'tout droit dans la rue de la République, pendant dix minutes.'), { optionsVi: ['Đi thẳng khoảng mười phút', 'Phố thứ hai bên trái', 'Qua sông'] }),
        mcq('w09d02-l-q5', 'listening', 'directions', L('What is in the middle of the square?', 'Ở giữa quảng trường có gì?'), ['A fountain', 'A statue', 'A café'], 1, L('une statue au milieu.', 'une statue au milieu.'), { optionsVi: ['Một đài phun nước', 'Một bức tượng', 'Một quán cà phê'] }),
        { id: 'w09d02-l-d2', kind: 'dialogue', heading: L('On the phone', 'Qua điện thoại'), context: L('Minh can’t find the language café. He phones Linh.', 'Minh không tìm thấy quán cà phê ngôn ngữ. Anh gọi cho Linh.'), lines: [
          { sp: 'Minh', fr: 'Allô, Linh ? Je suis devant la pharmacie, rue de la République. Le café est où ?', en: 'Hello, Linh? I’m in front of the pharmacy, rue de la République. Where’s the café?', vi: 'Alô, Linh à? Mình đang đứng trước hiệu thuốc, phố République. Quán cà phê ở đâu?' },
          { sp: 'Linh', fr: 'Tu continues tout droit et tu prends la première rue à gauche.', en: 'You carry on straight and you take the first street on the left.', vi: 'Bạn cứ đi thẳng rồi rẽ vào phố đầu tiên bên trái.' },
          { sp: 'Minh', fr: 'La première à gauche… et après ?', en: 'The first on the left… and then?', vi: 'Phố đầu tiên bên trái… rồi sao nữa?' },
          { sp: 'Linh', fr: 'Le café est à droite, à côté de la banque. Le Café des Langues, numéro 12 !', en: 'The café is on the right, next to the bank. Le Café des Langues, number 12!', vi: 'Quán ở bên phải, cạnh ngân hàng. Quán Le Café des Langues, số 12!' }],
          glossary: [['devant', L('in front of (day 3)', 'phía trước (ngày 3)')], ['continuer', L('to carry on, continue', 'tiếp tục')], ['à côté de', L('next to (day 3)', 'bên cạnh (ngày 3)')]] },
        mcq('w09d02-l-q6', 'listening', 'directions', L('Which street does Minh take?', 'Minh rẽ vào phố nào?'), ['The second on the right', 'The first on the left', 'The first on the right'], 1, L('la première rue à gauche.', 'la première rue à gauche.'), { optionsVi: ['Phố thứ hai bên phải', 'Phố đầu tiên bên trái', 'Phố đầu tiên bên phải'] }),
        mcq('w09d02-l-q7', 'listening', 'directions', L('Where is the café?', 'Quán cà phê ở đâu?'), ['On the right, next to the bank', 'Opposite the pharmacy', 'At the end of the street'], 0, L('à droite, à côté de la banque.', 'à droite, à côté de la banque.'), { optionsVi: ['Bên phải, cạnh ngân hàng', 'Đối diện hiệu thuốc', 'Ở cuối phố'] }),
        dictation('w09d02-l-dict1', 'Vous tournez à gauche.', L('tournez: -ez with vous; gauche with -che.', 'tournez: -ez với vous; gauche có -che.')),
        dictation('w09d02-l-dict2', 'Prenez la deuxième rue à droite.', L('deuxième with -ième; droite with -e.', 'deuxième có -ième; droite có -e.')),
      ],
    },
    {
      id: 'w09d02-produce', type: 'production', skill: 'speaking', minutes: { 45: 5, 60: 7 }, outcomes: ['o-directions'],
      title: L('Speaking and writing: give simple directions', 'Nói và viết: chỉ đường đơn giản'),
      steps: [
        { id: 'w09d02-s1', kind: 'speak', skill: 'speaking',
          prompt: L('Someone asks the way to the station. Tell them: straight on, then the second street on the right.', 'Một người hỏi đường đến nhà ga. Hãy nói: đi thẳng, rồi rẽ vào phố thứ hai bên phải.'),
          question: 'Excusez-moi, la gare, s’il vous plaît ?', reference: 'Vous allez tout droit, puis vous prenez la deuxième rue à droite. La gare est au bout de la rue.' },
        { id: 'w09d02-w1', kind: 'write', skill: 'writing', optional45: true,
          prompt: L('Write the way from your home to a shop or café near you (2–3 sentences, with vous).', 'Viết đường đi từ nhà bạn đến một cửa hàng hoặc quán cà phê gần đó (2–3 câu, dùng vous).'),
          model: 'Vous tournez à gauche. Vous allez tout droit et vous traversez la place. Le café est à droite.',
          hints: [{ re: '\\b(gauche|droite|tout droit)\\b', label: L('Directions.', 'Đã có chỉ hướng.'), miss: L('Use à gauche, à droite or tout droit.', 'Dùng à gauche, à droite hoặc tout droit.') },
            { re: '\\bvous [a-zé]+ez\\b', label: L('vous + -ez.', 'Đã có vous + -ez.'), miss: L('Use vous + verb: vous tournez, vous allez…', 'Dùng vous + động từ: vous tournez, vous allez…') }],
          checklist: [L('à droite (right) has -e; tout droit (straight) doesn’t.', 'à droite (phải) có -e; tout droit (thẳng) thì không.'), L('vous allez (aller is irregular).', 'vous allez (aller bất quy tắc).')] },
      ],
    },
    {
      id: 'w09d02-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 5, 60: 8 }, outcomes: ['o-directions', 'o-ordinals'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        mcq('w09d02-c1', 'grammar', 'directions', L('“la … rue” (the second)', '“la … rue” (thứ hai)'), ['deuxième', 'deux', 'troisième'], 0, L('la deuxième rue.', 'la deuxième rue.')),
        text('w09d02-c2', 'grammar', 'directions', L('Translate: “Turn right.” (vous, present)', 'Dịch: “Anh/chị rẽ phải.” (vous, hiện tại)'), ['Vous tournez à droite.', 'Tournez à droite.'], L('Vous tournez à droite.', 'Vous tournez à droite.')),
        mcq('w09d02-c3', 'grammar', 'aller', L('Review from day 1: Nous … à la gare.', 'Ôn ngày 1: Nous … à la gare.'), ['allons', 'vont', 'allez'], 0, L('nous allons.', 'nous allons.')),
      ],
    },
  ],
};

day.provenance.created = '2026-11-30';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-11-30', by: 'Claude (AI acting as French teacher) + automated QA', notes: "Two non-word spelling distractors (quatreième, quatième) replaced with real numbers (quatorze, quarante); “second” removed as a distractor (la seconde rue would be correct). “Mademoiselle” removed from the tourist’s greeting (dated); the language café renamed (Le Café des Langues) so it is not confused with a Lyon bouchon. Checked: droit [dʁwa] vs droite [dʁwat]; ordinals (premier/première, -ième, quatre → quatrième); the French r description; the rue de la République leads to Place Bellecour." };

require('./_culture')(day);
module.exports = day;
