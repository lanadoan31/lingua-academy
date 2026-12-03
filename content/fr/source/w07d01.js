// Week 7 · Day 1 — Negation with ne… pas; pas de. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-nepas', fr: 'ne… pas', pos: 'adverb', ipa: 'nə… pa', en: 'not (around the verb)', vi: 'không (bao quanh động từ)',
    ex: { fr: 'Je ne parle pas allemand.', en: 'I don’t speak German.', vi: 'Tôi không nói tiếng Đức.' },
    note: L('ne goes before the verb and pas after it. ne → n’ before a vowel: je n’aime pas.', 'ne đứng trước động từ và pas đứng sau. ne → n’ trước nguyên âm: je n’aime pas.') },
  { id: 'v-pasde', fr: 'pas de', pos: 'expression', ipa: 'pa də', en: 'no, not any (after a negative verb)', vi: 'không có (sau động từ phủ định)',
    ex: { fr: 'Je n’ai pas de voiture.', en: 'I don’t have a car.', vi: 'Tôi không có ô tô.' },
    note: L('un, une, des become de (d’) after a negative verb.', 'un, une, des thành de (d’) sau động từ phủ định.') },
  { id: 'v-pasdutout', fr: 'pas du tout', pos: 'expression', ipa: 'pa dy tu', en: 'not at all', vi: 'hoàn toàn không, chẳng chút nào',
    ex: { fr: 'Je n’aime pas du tout le football.', en: 'I don’t like football at all.', vi: 'Tôi chẳng thích bóng đá chút nào.' }, note: null },
  { id: 'v-moinonplus', fr: 'moi non plus', pos: 'expression', ipa: 'mwa nɔ̃ ply', en: 'me neither', vi: 'tôi cũng không',
    ex: { fr: '— Je ne parle pas allemand. — Moi non plus.', en: '— I don’t speak German. — Me neither.', vi: '— Tôi không nói tiếng Đức. — Tôi cũng không.' },
    note: L('Answer to a negative sentence. To a positive one, say moi aussi.', 'Đáp lại câu phủ định. Với câu khẳng định, nói moi aussi.') },
  { id: 'v-aimerbien', fr: 'aimer bien', pos: 'verb', ipa: 'e.me bjɛ̃', en: 'to like, to quite like', vi: 'khá thích, thích',
    ex: { fr: 'J’aime bien le cinéma.', en: 'I quite like the cinema.', vi: 'Tôi khá thích điện ảnh.' },
    note: L('Softer than aimer for things; with people, j’aime bien = I like (not love).', 'Nhẹ hơn aimer khi nói về đồ vật; với người, j’aime bien = tôi quý (không phải yêu).') },
  { id: 'v-voiture', fr: 'voiture', pos: 'noun', gender: 'f', article: 'la', plural: 'voitures', ipa: 'vwa.tyʁ', en: 'car', vi: 'ô tô, xe hơi',
    ex: { fr: 'Mes parents ont une voiture.', en: 'My parents have a car.', vi: 'Bố mẹ tôi có một chiếc ô tô.' }, note: null },
  { id: 'v-velo', fr: 'vélo', pos: 'noun', gender: 'm', article: 'le', plural: 'vélos', ipa: 've.lo', en: 'bike, bicycle', vi: 'xe đạp',
    ex: { fr: 'À Lyon, Linh a un vélo.', en: 'In Lyon, Linh has a bike.', vi: 'Ở Lyon, Linh có một chiếc xe đạp.' }, note: null },
  { id: 'v-temps', fr: 'temps', pos: 'noun', gender: 'm', article: 'le', plural: 'temps', ipa: 'tɑ̃', en: 'time; weather', vi: 'thời gian; thời tiết',
    ex: { fr: 'Désolé, je n’ai pas le temps.', en: 'Sorry, I don’t have time.', vi: 'Xin lỗi, tôi không có thời gian.' },
    note: L('“Time on the clock” is l’heure; temps is time in general (and the weather). Je n’ai pas le temps keeps le.', '“Giờ trên đồng hồ” là l’heure; temps là thời gian nói chung (và thời tiết). Je n’ai pas le temps giữ nguyên le.') },
];

const day = {
  ...meta(7, 1, 'a1', L('Saying no: ne… pas', 'Nói “không”: ne… pas')),
  prerequisites: ['fr-a1-w06-d06'],
  outcomes: [
    { id: 'o-nepas', ...L('Make sentences negative with ne… pas (n’ before a vowel).', 'Đặt câu phủ định với ne… pas (n’ trước nguyên âm).') },
    { id: 'o-pasde', ...L('Use pas de instead of un / une / des after a negative verb.', 'Dùng pas de thay cho un / une / des sau động từ phủ định.') },
    { id: 'o-neg-reply', ...L('Reply with moi aussi, moi non plus, pas du tout.', 'Đáp lại với moi aussi, moi non plus, pas du tout.') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w07d01-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 6, 60: 8 }, outcomes: ['o-neg-reply'],
      title: L('New words: saying no', 'Từ mới: nói không'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w07d01-v-match', 'vocabulary', 'negation', L('Match each expression with its meaning.', 'Nối mỗi cụm từ với nghĩa của nó.'),
          [['pas du tout', L('not at all', 'hoàn toàn không')], ['moi non plus', L('me neither', 'tôi cũng không')], ['moi aussi', L('me too', 'tôi cũng vậy')],
           ['la voiture', L('the car', 'ô tô')], ['le vélo', L('the bike', 'xe đạp')], ['le temps', L('time', 'thời gian')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w07d01-v-e1', 'vocabulary', 'negation', L('Your friend says: “Je n’aime pas le café.” You don’t like it either. You say:', 'Bạn của bạn nói: “Je n’aime pas le café.” Bạn cũng không thích. Bạn nói:'), ['Moi non plus.', 'Moi aussi.', 'Bien sûr.'], 0,
          L('After a negative sentence: moi non plus.', 'Sau câu phủ định: moi non plus.')),
      ],
    },
    {
      id: 'w07d01-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 15, 60: 19 }, outcomes: ['o-nepas', 'o-pasde'],
      title: L('Grammar: negative sentences', 'Ngữ pháp: câu phủ định'),
      grammarTopic: { id: 'g-negation', level: 'a1', title: L('Negation: ne… pas; pas de', 'Câu phủ định: ne… pas; pas de') },
      steps: [
        info('w07d01-g-i1', L('ne + verb + pas', 'ne + động từ + pas'), [
          { t: 'objective', text: L('By the end of this lesson you can say what you don’t do, don’t have and don’t like.', 'Cuối bài, bạn có thể nói điều mình không làm, không có và không thích.') },
          { t: 'p', text: L('French negation has two parts that go around the conjugated verb: ne before it, pas after it.', 'Câu phủ định tiếng Pháp có hai phần bao quanh động từ đã chia: ne đứng trước, pas đứng sau.') },
          { t: 'examples', rows: [
            ['Je parle allemand. → Je ne parle pas allemand.', L('I don’t speak German.', 'Tôi không nói tiếng Đức.')],
            ['Il est français. → Il n’est pas français.', L('He isn’t French.', 'Anh ấy không phải người Pháp.')],
            ['J’habite ici. → Je n’habite pas ici.', L('I don’t live here.', 'Tôi không sống ở đây.')],
            ['J’aime danser. → Je n’aime pas danser.', L('I don’t like dancing.', 'Tôi không thích nhảy.')]] },
          { t: 'tip', text: L('ne becomes n’ before a vowel or silent h: je n’aime pas, il n’habite pas. With two verbs, ne… pas goes around the first (conjugated) one: Je n’aime pas danser.', 'ne thành n’ trước nguyên âm hoặc h câm: je n’aime pas, il n’habite pas. Với hai động từ, ne… pas bao quanh động từ thứ nhất (đã chia): Je n’aime pas danser.') },
          { t: 'compare', text: L('Vietnamese and English use one word (không, not). French needs both ne and pas in writing.', 'Tiếng Việt và tiếng Anh dùng một từ (không, not). Văn viết tiếng Pháp cần cả ne và pas.') },
        ]),
        info('w07d01-g-i2', L('pas de: no articles un, une, des', 'pas de: không dùng un, une, des'), [
          { t: 'p', text: L('After a negative verb, un, une and des become de (d’ before a vowel). le, la, les do not change.', 'Sau động từ phủ định, un, une và des thành de (d’ trước nguyên âm). le, la, les không đổi.') },
          { t: 'table', head: [L('Positive', 'Khẳng định'), L('Negative', 'Phủ định')], rows: [
            ['J’ai une voiture.', 'Je n’ai pas de voiture.'], ['Il y a des cafés.', 'Il n’y a pas de café.'], ['J’ai un ami ici.', 'Je n’ai pas d’ami ici.'],
            ['J’aime le sport.', 'Je n’aime pas le sport.'], ['C’est un chat.', 'Ce n’est pas un chat.']] },
          { t: 'tip', text: L('Exception: after être, keep un / une / des: Ce n’est pas un chat, c’est un chien.', 'Ngoại lệ: sau être, giữ nguyên un / une / des: Ce n’est pas un chat, c’est un chien.') },
          { t: 'mistakes', rows: [
            ['Je pas parle anglais.', 'Je ne parle pas anglais.', L('ne before the verb, pas after.', 'ne trước động từ, pas sau.')],
            ['Je ne ai pas de vélo.', 'Je n’ai pas de vélo.', L('ne → n’ before a vowel.', 'ne → n’ trước nguyên âm.')],
            ['Je n’ai pas une voiture.', 'Je n’ai pas de voiture.', L('une → de after a negative verb.', 'une → de sau động từ phủ định.')],
            ['Je ne pas aime danser.', 'Je n’aime pas danser.', L('pas goes after the conjugated verb.', 'pas đứng sau động từ đã chia.')]] },
        ]),
        text('w07d01-g-e1', 'grammar', 'negation', L('Make it negative: Je travaille le samedi. → Je ___ le samedi.', 'Chuyển sang phủ định: Je travaille le samedi. → Je ___ le samedi.'), ['ne travaille pas'], L('ne + verb + pas.', 'ne + động từ + pas.'), { frame: 'Je ___ le samedi.' }),
        text('w07d01-g-e2', 'grammar', 'negation', L('Make it negative: Elle aime le café. → Elle ___ le café.', 'Chuyển sang phủ định: Elle aime le café. → Elle ___ le café.'), ['n’aime pas'], L('n’ before a vowel: elle n’aime pas.', 'n’ trước nguyên âm: elle n’aime pas.'), { frame: 'Elle ___ le café.' }),
        text('w07d01-g-e3', 'grammar', 'negation', L('Make it negative: Nous sommes français. → Nous ___ français.', 'Chuyển sang phủ định: Nous sommes français. → Nous ___ français.'), ['ne sommes pas'], L('nous ne sommes pas.', 'nous ne sommes pas.'), { frame: 'Nous ___ français.' }),
        mcq('w07d01-g-e4', 'grammar', 'negation', L('J’ai un vélo. → Je n’ai pas … vélo.', 'J’ai un vélo. → Je n’ai pas … vélo.'), ['un', 'le', 'de'], 2, L('un → de after a negative verb.', 'un → de sau động từ phủ định.')),
        mcq('w07d01-g-e5', 'grammar', 'negation', L('J’aime le sport. → Je n’aime pas … sport.', 'J’aime le sport. → Je n’aime pas … sport.'), ['le', 'de', 'un'], 0, L('le does not change.', 'le không đổi.')),
        mcq('w07d01-g-e6', 'grammar', 'negation', L('C’est un chien ? — Non, ce n’est pas … chien, c’est un chat.', 'C’est un chien ? — Non, ce n’est pas … chien, c’est un chat.'), ['de', 'un', 'd’'], 1, L('After être, un stays: ce n’est pas un chien.', 'Sau être, un giữ nguyên: ce n’est pas un chien.')),
        text('w07d01-g-e7', 'grammar', 'negation', L('Translate: “I don’t have a car.”', 'Dịch: “Tôi không có ô tô.”'), ['Je n’ai pas de voiture.'], L('Je n’ai pas de voiture.', 'Je n’ai pas de voiture.')),
        text('w07d01-g-e8', 'grammar', 'negation', L('Translate: “There isn’t a café here.”', 'Dịch: “Ở đây không có quán cà phê.”'), ['Il n’y a pas de café ici.', 'Ici, il n’y a pas de café.'], L('il y a → il n’y a pas de.', 'il y a → il n’y a pas de.')),
        order('w07d01-g-e9', 'grammar', 'negation', L('Put the words in order: “I don’t like dancing.”', 'Sắp xếp các từ: “Tôi không thích nhảy.”'),
          ['Je', 'n’aime', 'pas', 'danser'], L('Je n’aime pas danser. — ne… pas around aime.', 'Je n’aime pas danser. — ne… pas bao quanh aime.'), ['danser', 'pas', 'Je', 'n’aime']),
        mcq('w07d01-g-e10', 'grammar', 'negation', L('Choose the correct sentence.', 'Chọn câu đúng.'), ['Je ne pas habite à Paris.', 'Je ne habite pas à Paris.', 'Je n’habite pas à Paris.'], 2, L('n’ before the silent h, pas after the verb.', 'n’ trước h câm, pas sau động từ.')),
      ],
    },
    {
      id: 'w07d01-pron', type: 'pronunciation', skill: 'pronunciation', minutes: { 45: 9, 60: 12 }, outcomes: ['o-nepas'],
      title: L('Pronunciation: hearing yes or no', 'Phát âm: nghe khẳng định hay phủ định'),
      steps: [
        info('w07d01-p-i1', L('Listen for pas', 'Hãy nghe chữ pas'), [
          { t: 'p', text: L('n’ is very short and easy to miss: il aime [i.l‿ɛm] / il n’aime pas [il nɛm pa]. The clearest sign of a negative sentence is pas after the verb.', 'n’ rất ngắn và dễ nghe sót: il aime [i.l‿ɛm] / il n’aime pas [il nɛm pa]. Dấu hiệu rõ nhất của câu phủ định là chữ pas sau động từ.') },
          { t: 'say', items: [['Il aime le café.', 'i.l‿ɛm lə ka.fe'], ['Il n’aime pas le café.', 'il nɛm pa lə ka.fe'], ['Je ne sais pas.', 'ʒə nə sɛ pa'], ['Je n’ai pas le temps.', 'ʒə ne pa lə tɑ̃']] },
          { t: 'tip', text: L('In careful speech you hear ne [nə]; in quick speech it is often dropped — more about that on day 2.', 'Khi nói cẩn thận bạn nghe thấy ne [nə]; khi nói nhanh nó thường bị lược — sẽ học thêm ở ngày 2.') },
        ]),
        { id: 'w07d01-p-rep', kind: 'repeat', heading: L('Listen and repeat', 'Nghe và nhắc lại'), items: [
          { fr: 'Je ne parle pas allemand.', ipa: 'ʒə nə paʁl pa.z‿al.mɑ̃' }, { fr: 'Elle n’habite pas ici.', ipa: 'ɛl na.bit pa.z‿i.si' },
          { fr: 'Je n’ai pas de voiture.', ipa: 'ʒə ne pa də vwa.tyʁ' }, { fr: 'Moi non plus.', ipa: 'mwa nɔ̃ ply' }] },
        mcq('w07d01-p-e1', 'listening', 'negation', L('Listen. Positive or negative?', 'Nghe. Khẳng định hay phủ định?'), ['positive', 'negative'], 1, L('pas: Il n’aime pas le football.', 'pas: Il n’aime pas le football.'), { audio: 'Il n’aime pas le football.', optionsVi: ['khẳng định', 'phủ định'] }),
        mcq('w07d01-p-e2', 'listening', 'negation', L('Listen. Positive or negative?', 'Nghe. Khẳng định hay phủ định?'), ['positive', 'negative'], 0, L('No pas: Elle habite à Lyon.', 'Không có pas: Elle habite à Lyon.'), { audio: 'Elle habite à Lyon.', optionsVi: ['khẳng định', 'phủ định'] }),
        mcq('w07d01-p-e3', 'listening', 'negation', L('Listen. Does he have a car?', 'Nghe. Anh ấy có ô tô không?'), ['yes', 'no'], 1, L('Il n’a pas de voiture.', 'Il n’a pas de voiture.'), { audio: 'Il n’a pas de voiture, il a un vélo.', optionsVi: ['có', 'không'] }),
        mcq('w07d01-p-e4', 'pronunciation', 'negation', L('How is il n’aime pas pronounced?', 'il n’aime pas được đọc thế nào?'), ['[il nɛm pa]', '[i.l‿ɛm pa]', '[il nə ɛm pa]'], 0, L('[il nɛm pa]: the n’ joins aime.', '[il nɛm pa]: n’ dính vào aime.')),
      ],
    },
    {
      id: 'w07d01-listen', type: 'listening', skill: 'listening', minutes: { 45: 5, 60: 7 }, outcomes: ['o-nepas', 'o-pasde', 'o-neg-reply'],
      title: L('Listening: no car, no problem', 'Nghe: không có ô tô cũng không sao'),
      steps: [
        { id: 'w07d01-l-d1', kind: 'dialogue', heading: L('Getting around Lyon', 'Đi lại ở Lyon'), context: L('Sofia and Linh talk after class.', 'Sofia và Linh trò chuyện sau giờ học.'), lines: [
          { sp: 'Sofia', fr: 'Tu as une voiture, Linh ?', en: 'Do you have a car, Linh?', vi: 'Linh có ô tô không?' },
          { sp: 'Linh', fr: 'Non, je n’ai pas de voiture. J’ai un vélo. Et toi ?', en: 'No, I don’t have a car. I have a bike. And you?', vi: 'Không, mình không có ô tô. Mình có xe đạp. Còn bạn?' },
          { sp: 'Sofia', fr: 'Moi non plus. Je n’aime pas du tout conduire !', en: 'Me neither. I don’t like driving at all!', vi: 'Mình cũng không. Mình chẳng thích lái xe chút nào!' },
          { sp: 'Linh', fr: 'À Hanoï, j’ai une moto. Ici, ce n’est pas nécessaire.', en: 'In Hanoi, I have a motorbike. Here, it isn’t necessary.', vi: 'Ở Hà Nội, mình có xe máy. Ở đây thì không cần.' }],
          glossary: [['conduire', L('to drive', 'lái xe')], ['une moto', L('a motorbike', 'xe máy')], ['nécessaire', L('necessary', 'cần thiết')]] },
        mcq('w07d01-l-q1', 'listening', 'negation', L('How does Linh get around in Lyon?', 'Ở Lyon, Linh đi lại bằng gì?'), ['By car', 'By bike', 'By motorbike'], 1, L('Je n’ai pas de voiture. J’ai un vélo.', 'Je n’ai pas de voiture. J’ai un vélo.'), { optionsVi: ['Bằng ô tô', 'Bằng xe đạp', 'Bằng xe máy'] }),
        mcq('w07d01-l-q2', 'listening', 'negation', L('What does Sofia think of driving?', 'Sofia nghĩ gì về việc lái xe?'), ['She loves it', 'She likes it quite a lot', 'She doesn’t like it at all'], 2, L('Je n’aime pas du tout conduire !', 'Je n’aime pas du tout conduire !'), { optionsVi: ['Cô ấy rất thích', 'Cô ấy khá thích', 'Cô ấy chẳng thích chút nào'] }),
        dictation('w07d01-l-dict1', 'Je n’ai pas de voiture.', L('n’ai (elision) and pas de: no article une.', 'n’ai (lược âm) và pas de: không có mạo từ une.')),
      ],
    },
    {
      id: 'w07d01-produce', type: 'production', skill: 'writing', minutes: { 45: 5, 60: 7 }, outcomes: ['o-nepas', 'o-pasde'],
      title: L('Writing and speaking: what you don’t do', 'Viết và nói: những điều bạn không làm'),
      steps: [
        { id: 'w07d01-w1', kind: 'write', skill: 'writing',
          prompt: L('Write 3 negative sentences about yourself: something you don’t have, something you don’t like, something you don’t do.', 'Viết 3 câu phủ định về bản thân: một thứ bạn không có, một điều bạn không thích, một việc bạn không làm.'),
          model: 'Je n’ai pas de voiture. Je n’aime pas du tout le football. Je ne travaille pas le dimanche.',
          hints: [
            { re: "\\b(ne|n['’])\\s?(y a|[a-zéèêâîôç]+)\\s+pas\\b", label: L('ne… pas around a verb.', 'Đã có ne… pas bao quanh động từ.'), miss: L('Put ne before the verb and pas after it.', 'Đặt ne trước động từ và pas sau động từ.') },
            { re: '\\bpas d(e|[’\'])', label: L('pas de / pas d’.', 'Đã có pas de / pas d’.'), miss: L('Say what you don’t have: je n’ai pas de…', 'Nói thứ bạn không có: je n’ai pas de…') }],
          checklist: [L('n’ before a vowel: je n’aime, je n’ai.', 'n’ trước nguyên âm: je n’aime, je n’ai.'), L('pas de, not pas un / une / des (except after être).', 'pas de, không dùng pas un / une / des (trừ sau être).')] },
        { id: 'w07d01-s1', kind: 'speak', skill: 'speaking', optional45: true,
          prompt: L('A friend says something negative. Agree with moi non plus, then add something about you.', 'Một người bạn nói một câu phủ định. Đồng ý với moi non plus, rồi nói thêm về bạn.'),
          question: 'Je n’aime pas le football.', reference: 'Moi non plus ! Je n’aime pas du tout le sport à la télévision.' },
      ],
    },
    {
      id: 'w07d01-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 5, 60: 7 }, outcomes: ['o-nepas', 'o-pasde'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        match('w07d01-c1', 'grammar', 'negation', L('Match each positive sentence with its negative.', 'Nối mỗi câu khẳng định với câu phủ định.'),
          [['J’ai un chat.', L('Je n’ai pas de chat.', 'Je n’ai pas de chat.')], ['J’aime le thé.', L('Je n’aime pas le thé.', 'Je n’aime pas le thé.')], ['Il y a des voitures.', L('Il n’y a pas de voitures.', 'Il n’y a pas de voitures.')], ['C’est un vélo.', L('Ce n’est pas un vélo.', 'Ce n’est pas un vélo.')]],
          L('un / des → de; le stays; after être, un stays.', 'un / des → de; le giữ nguyên; sau être, un giữ nguyên.')),
        text('w07d01-c2', 'grammar', 'negation', L('Translate: “Sorry, I don’t have time.”', 'Dịch: “Xin lỗi, tôi không có thời gian.”'), ['Désolé, je n’ai pas le temps.', 'Désolée, je n’ai pas le temps.', 'Pardon, je n’ai pas le temps.', 'Je suis désolé, je n’ai pas le temps.', 'Je suis désolée, je n’ai pas le temps.'], L('Je n’ai pas le temps — this set phrase keeps le.', 'Je n’ai pas le temps — cụm cố định này giữ nguyên le.')),
        mcq('w07d01-c3', 'grammar', 'frequency', L('Review from week 6: Il … arrive … à l’heure. (always)', 'Ôn tuần 6: Il … arrive … à l’heure. (luôn luôn)'), ['Il toujours arrive à l’heure.', 'Il arrive toujours à l’heure.'], 1, L('toujours after the verb.', 'toujours sau động từ.')),
      ],
    },
  ],
};

day.provenance.created = '2026-11-30';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-11-30', by: 'Claude (AI acting as French teacher) + automated QA', notes: "No language corrections on re-reading. Answer positions rebalanced (75% → 42%). Checked: un / une / des → de after negation but not after être; le / la / les unchanged; n’ before a vowel or silent h; Je n’ai pas le temps keeps le." };

require('./_culture')(day);
module.exports = day;
