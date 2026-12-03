// Week 4 · Day 4 — Sentence structure, adverbs and time expressions; writing about your week. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-beaucoup', fr: 'beaucoup', pos: 'adverb', ipa: 'bo.ku', en: 'a lot, very much', vi: 'nhiều, rất',
    ex: { fr: 'Tu travailles beaucoup !', en: 'You work a lot!', vi: 'Bạn làm việc nhiều quá!' },
    note: L('Put it right after the verb: J’aime beaucoup la musique.', 'Đặt ngay sau động từ: J’aime beaucoup la musique.') },
  { id: 'v-souvent', fr: 'souvent', pos: 'adverb', ipa: 'su.vɑ̃', en: 'often', vi: 'thường, hay',
    ex: { fr: 'Nous mangeons souvent au restaurant.', en: 'We often eat at the restaurant.', vi: 'Chúng tôi hay ăn ở nhà hàng.' }, note: null },
  { id: 'v-ensemble', fr: 'ensemble', pos: 'adverb', ipa: 'ɑ̃.sɑ̃bl', en: 'together', vi: 'cùng nhau',
    ex: { fr: 'Le week-end, nous cuisinons ensemble.', en: 'At the weekend, we cook together.', vi: 'Cuối tuần, chúng tôi cùng nhau nấu ăn.' }, note: null },
  { id: 'v-matin', fr: 'matin', pos: 'noun', gender: 'm', article: 'le', plural: 'matins', ipa: 'ma.tɛ̃', en: 'morning', vi: 'buổi sáng',
    ex: { fr: 'Le matin, j’écoute la radio.', en: 'In the morning, I listen to the radio.', vi: 'Buổi sáng, tôi nghe đài.' },
    note: L('le matin with no preposition means “in the morning” or “every morning”.', 'le matin không cần giới từ, nghĩa là “vào buổi sáng” hoặc “mỗi sáng”.') },
  { id: 'v-soir', fr: 'soir', pos: 'noun', gender: 'm', article: 'le', plural: 'soirs', ipa: 'swaʁ', en: 'evening', vi: 'buổi tối',
    ex: { fr: 'Le soir, nous regardons un film.', en: 'In the evening, we watch a film.', vi: 'Buổi tối, chúng tôi xem phim.' },
    note: L('You know it from bonsoir (good evening).', 'Bạn đã biết từ này qua bonsoir (chào buổi tối).') },
  { id: 'v-semaine', fr: 'semaine', pos: 'noun', gender: 'f', article: 'la', plural: 'semaines', ipa: 'sə.mɛn', en: 'week', vi: 'tuần',
    ex: { fr: 'La semaine, je travaille beaucoup.', en: 'During the week, I work a lot.', vi: 'Trong tuần, tôi làm việc nhiều.' },
    note: L('la semaine can also mean “on weekdays”, as opposed to le week-end.', 'la semaine cũng có thể nghĩa là “các ngày trong tuần”, đối lập với le week-end.') },
  { id: 'v-preparer', fr: 'préparer', pos: 'verb', ipa: 'pʁe.pa.ʁe', en: 'to prepare, to make (food, a drink)', vi: 'chuẩn bị, pha, làm (món ăn, đồ uống)',
    ex: { fr: 'Je prépare un café.', en: 'I’m making a coffee.', vi: 'Tôi đang pha một tách cà phê.' }, note: null },
  { id: 'v-rester', fr: 'rester', pos: 'verb', ipa: 'ʁɛs.te', en: 'to stay', vi: 'ở lại',
    ex: { fr: 'Le soir, je reste à la maison.', en: 'In the evening, I stay at home.', vi: 'Buổi tối, tôi ở nhà.' },
    note: L('Not “to rest”! rester means to stay. à la maison = at home.', 'Không phải “nghỉ ngơi”! rester nghĩa là ở lại. à la maison = ở nhà.') },
];

const day = {
  ...meta(4, 4, 'a1', L('Building sentences: my week', 'Xây dựng câu: tuần của tôi')),
  prerequisites: ['fr-a1-w04-d03'],
  outcomes: [
    { id: 'o-svo', ...L('Build sentences in the order subject + verb + rest, always with a subject.', 'Đặt câu theo thứ tự chủ ngữ + động từ + phần còn lại, luôn có chủ ngữ.') },
    { id: 'o-adverbs', ...L('Place beaucoup, souvent and aussi after the verb, and time words at the start or end.', 'Đặt beaucoup, souvent và aussi sau động từ, và từ chỉ thời gian ở đầu hoặc cuối câu.') },
    { id: 'o-week-text', ...L('Write a short text about your week with linking words.', 'Viết một đoạn văn ngắn về tuần của bạn với các từ nối.') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w04d04-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 6, 60: 8 }, outcomes: ['o-adverbs'],
      title: L('New words: when and how often', 'Từ mới: khi nào và bao lâu một lần'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w04d04-v-match', 'vocabulary', 'activities', L('Match each word with its meaning.', 'Nối mỗi từ với nghĩa của nó.'),
          [['souvent', L('often', 'thường, hay')], ['beaucoup', L('a lot', 'nhiều')], ['ensemble', L('together', 'cùng nhau')],
           ['le matin', L('in the morning', 'buổi sáng')], ['le soir', L('in the evening', 'buổi tối')], ['rester', L('to stay', 'ở lại')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w04d04-v-e1', 'vocabulary', 'activities', L('What does Je reste à la maison mean?', 'Je reste à la maison nghĩa là gì?'), ['I’m resting in the house', 'I’m staying at home', 'I’m looking for a house'], 1,
          L('rester = to stay (a false friend: not “to rest”).', 'rester = ở lại (từ dễ nhầm: không phải “nghỉ ngơi”).'), { optionsVi: ['Tôi đang nghỉ ngơi trong nhà', 'Tôi ở nhà', 'Tôi đang tìm nhà'] }),
      ],
    },
    {
      id: 'w04d04-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 12, 60: 15 }, outcomes: ['o-svo', 'o-adverbs'],
      title: L('Grammar: the order of words in a sentence', 'Ngữ pháp: trật tự từ trong câu'),
      grammarTopic: { id: 'g-sentence-structure', level: 'a1', title: L('Basic sentence structure; adverbs and time expressions', 'Cấu trúc câu cơ bản; trạng từ và từ chỉ thời gian') },
      steps: [
        info('w04d04-g-i1', L('Subject + verb + the rest', 'Chủ ngữ + động từ + phần còn lại'), [
          { t: 'objective', text: L('By the end of this lesson you can build clear sentences about what you do and when.', 'Cuối bài, bạn có thể đặt câu rõ ràng về việc bạn làm và khi nào.') },
          { t: 'table', head: [L('Subject', 'Chủ ngữ'), L('Verb', 'Động từ'), L('The rest', 'Phần còn lại')], rows: [
            ['Linh', 'étudie', 'le français.'], ['Nous', 'mangeons', 'au restaurant.'], ['Kenji', 'joue', 'du piano.']] },
          { t: 'compare', text: L('Like English, French always needs a subject: “Travaille ici” is not a sentence — say Je travaille ici. Vietnamese often leaves the subject out (“Làm ở đây”); French doesn’t.', 'Giống tiếng Anh, tiếng Pháp luôn cần chủ ngữ: “Travaille ici” không phải là một câu — phải nói Je travaille ici. Tiếng Việt thường lược chủ ngữ (“Làm ở đây”); tiếng Pháp thì không.') },
        ]),
        info('w04d04-g-i2', L('Where do beaucoup, souvent and aussi go?', 'beaucoup, souvent và aussi đặt ở đâu?'), [
          { t: 'p', text: L('Short adverbs go right after the conjugated verb — not before it as in English (“I often eat”).', 'Trạng từ ngắn đặt ngay sau động từ đã chia — không đặt trước như tiếng Anh (“I often eat”).') },
          { t: 'examples', rows: [
            ['Je travaille beaucoup.', L('I work a lot.', 'Tôi làm việc nhiều.')],
            ['Nous mangeons souvent ensemble.', L('We often eat together.', 'Chúng tôi hay ăn cùng nhau.')],
            ['J’aime beaucoup la musique.', L('I really like music.', 'Tôi rất thích âm nhạc.')],
            ['Elle aime aussi danser.', L('She also likes dancing.', 'Cô ấy cũng thích nhảy.')]] },
          { t: 'p', text: L('Time expressions — le matin, le soir, la semaine, le week-end — go at the start (often with a comma) or at the end: Le soir, je regarde un film. = Je regarde un film le soir.', 'Từ chỉ thời gian — le matin, le soir, la semaine, le week-end — đặt ở đầu câu (thường có dấu phẩy) hoặc cuối câu: Le soir, je regarde un film. = Je regarde un film le soir.') },
          { t: 'tip', text: L('Link ideas with et (and), mais (but) and alors (so): Je travaille le soir, alors je reste à la maison le week-end.', 'Nối ý với et (và), mais (nhưng) và alors (vì vậy): Je travaille le soir, alors je reste à la maison le week-end.') },
          { t: 'mistakes', rows: [
            ['Je souvent mange au restaurant.', 'Je mange souvent au restaurant.', L('souvent after the verb.', 'souvent đứng sau động từ.')],
            ['J’aime la musique beaucoup.', 'J’aime beaucoup la musique.', L('beaucoup right after aime.', 'beaucoup ngay sau aime.')],
            ['Travaille dans un bureau.', 'Je travaille dans un bureau.', L('Always say the subject.', 'Luôn nói chủ ngữ.')]] },
        ]),
        order('w04d04-g-e1', 'grammar', 'word-order', L('Put the words in order: “I work a lot.”', 'Sắp xếp các từ: “Tôi làm việc nhiều.”'),
          ['Je', 'travaille', 'beaucoup'], L('Je travaille beaucoup. — beaucoup after the verb.', 'Je travaille beaucoup. — beaucoup sau động từ.'), ['beaucoup', 'Je', 'travaille']),
        order('w04d04-g-e2', 'grammar', 'word-order', L('Put the words in order: “We often eat at the restaurant.”', 'Sắp xếp các từ: “Chúng tôi hay ăn ở nhà hàng.”'),
          ['Nous', 'mangeons', 'souvent', 'au', 'restaurant'], L('Nous mangeons souvent au restaurant.', 'Nous mangeons souvent au restaurant.'), ['souvent', 'restaurant', 'Nous', 'au', 'mangeons']),
        order('w04d04-g-e3', 'grammar', 'word-order', L('Put the words in order: “She listens to the radio in the morning.”', 'Sắp xếp các từ: “Cô ấy nghe đài vào buổi sáng.”'),
          ['Elle', 'écoute', 'la', 'radio', 'le', 'matin'], L('Elle écoute la radio le matin. (Le matin, elle écoute la radio is also correct.)', 'Elle écoute la radio le matin. (Le matin, elle écoute la radio cũng đúng.)'), ['matin', 'radio', 'le', 'écoute', 'la', 'Elle'], { alts: [['Le', 'matin', 'elle', 'écoute', 'la', 'radio']] }),
        mcq('w04d04-g-e4', 'grammar', 'word-order', L('Choose the correct sentence.', 'Chọn câu đúng.'), ['Je souvent cuisine.', 'Cuisine souvent je.', 'Je cuisine souvent.'], 2, L('subject + verb + souvent.', 'chủ ngữ + động từ + souvent.')),
        mcq('w04d04-g-e5', 'grammar', 'word-order', L('Choose the natural sentence.', 'Chọn câu tự nhiên.'), ['J’aime beaucoup la musique.', 'J’aime la musique beaucoup.', 'Beaucoup j’aime la musique.'], 0, L('beaucoup goes right after aime.', 'beaucoup đứng ngay sau aime.')),
        mcq('w04d04-g-e6', 'grammar', 'word-order', L('Which one is a complete French sentence?', 'Câu nào là một câu tiếng Pháp hoàn chỉnh?'), ['Travaille dans un café.', 'Karim travaille dans un café.'], 1, L('French needs a subject: Karim travaille…', 'Tiếng Pháp cần chủ ngữ: Karim travaille…')),
        text('w04d04-g-e7', 'grammar', 'er-verbs', L('Complete with rester: Le soir, je ___ à la maison.', 'Hoàn thành với rester: Le soir, je ___ à la maison.'), ['reste'], L('je reste.', 'je reste.'), { frame: 'Le soir, je ___ à la maison.' }),
        text('w04d04-g-e8', 'grammar', 'er-verbs', L('Complete with préparer: Vous ___ un café ?', 'Hoàn thành với préparer: Vous ___ un café ?'), ['préparez'], L('vous préparez — keep the accent on é.', 'vous préparez — giữ dấu sắc trên é.'), { frame: 'Vous ___ un café ?' }),
        text('w04d04-g-e9', 'grammar', 'word-order', L('Translate: “We often eat together.”', 'Dịch: “Chúng tôi hay ăn cùng nhau.”'), ['Nous mangeons souvent ensemble.', 'On mange souvent ensemble.'], L('Nous mangeons souvent ensemble. — souvent after the verb.', 'Nous mangeons souvent ensemble. — souvent sau động từ.')),
        text('w04d04-g-e10', 'grammar', 'word-order', L('Translate: “In the morning, I listen to the radio.”', 'Dịch: “Buổi sáng, tôi nghe đài.”'), ['Le matin, j’écoute la radio.', 'J’écoute la radio le matin.'], L('Le matin, j’écoute la radio. — or with le matin at the end.', 'Le matin, j’écoute la radio. — hoặc đặt le matin ở cuối.')),
      ],
    },
    {
      id: 'w04d04-read', type: 'reading', skill: 'reading', minutes: { 45: 6, 60: 8 }, outcomes: ['o-week-text'],
      title: L('Reading: a model text', 'Đọc: một bài mẫu'),
      steps: [
        { id: 'w04d04-r-text', kind: 'reading', heading: L('Ma semaine, par Linh', 'Ma semaine, par Linh'), words: 66, origin: 'original',
          paras: [
            'La semaine, je suis très {{occupée|a-occupee}}.',
            'Le matin, je travaille au bureau avec Mme Petit et Thomas. L’{{après-midi|a-aprem}}, j’étudie l’informatique à l’université.',
            'Le soir, j’étudie le français avec Mme Dubois. Nous parlons beaucoup !',
            'Le week-end, je reste souvent à la maison : je cuisine, j’écoute la radio et je regarde un film. {{Parfois|a-parfois}}, je mange au restaurant avec Minh et Léa.'],
          annotations: {
            'a-occupee': { fr: 'occupé / occupée', en: 'busy', vi: 'bận', note: L('Linh is a woman, so occupée with -e.', 'Linh là nữ, nên occupée có -e.') },
            'a-aprem': { fr: 'l’après-midi (m)', en: 'the afternoon; in the afternoon', vi: 'buổi chiều', note: null },
            'a-parfois': { fr: 'parfois', en: 'sometimes', vi: 'thỉnh thoảng', note: null } } },
        mcq('w04d04-r-q1', 'reading', 'activities', L('What does Linh do in the morning?', 'Linh làm gì vào buổi sáng?'), ['She studies computer science', 'She works at the office', 'She stays at home'], 1,
          L('Le matin, je travaille au bureau.', 'Le matin, je travaille au bureau.'), { optionsVi: ['Cô ấy học tin học', 'Cô ấy làm việc ở văn phòng', 'Cô ấy ở nhà'] }),
        mcq('w04d04-r-q2', 'reading', 'activities', L('When does Linh study French?', 'Linh học tiếng Pháp khi nào?'), ['In the evening', 'In the afternoon', 'At the weekend'], 0,
          L('Le soir, j’étudie le français.', 'Le soir, j’étudie le français.'), { optionsVi: ['Buổi tối', 'Buổi chiều', 'Cuối tuần'] }),
        mcq('w04d04-r-q3', 'reading', 'word-order', L('In “je reste souvent à la maison”, where is souvent?', 'Trong “je reste souvent à la maison”, souvent đứng ở đâu?'), ['Before the subject', 'Right after the verb', 'At the end'], 1,
          L('Short adverbs go right after the verb.', 'Trạng từ ngắn đứng ngay sau động từ.'), { optionsVi: ['Trước chủ ngữ', 'Ngay sau động từ', 'Ở cuối câu'] }),
      ],
    },
    {
      id: 'w04d04-write', type: 'production', skill: 'writing', minutes: { 45: 15, 60: 20 }, outcomes: ['o-week-text', 'o-svo', 'o-adverbs'],
      title: L('Writing: my week', 'Viết: tuần của tôi'),
      steps: [
        info('w04d04-w-plan', L('Plan your text', 'Lên ý cho bài viết'), [
          { t: 'table', head: [L('Part', 'Phần'), L('Useful French', 'Tiếng Pháp hữu ích')], rows: [
            [L('During the week', 'Trong tuần'), 'La semaine, je travaille / j’étudie…'],
            [L('Morning and evening', 'Sáng và tối'), 'Le matin, je… Le soir, je…'],
            [L('The weekend', 'Cuối tuần'), 'Le week-end, je reste à la maison / je cuisine / je danse…'],
            [L('Linking words', 'Từ nối'), 'et, mais, alors, aussi']] },
          { t: 'tip', text: L('Check each verb: does its ending match its subject? Then check that souvent, beaucoup and aussi come after the verb.', 'Kiểm tra từng động từ: đuôi có khớp với chủ ngữ không? Rồi kiểm tra souvent, beaucoup và aussi có đứng sau động từ không.') },
        ]),
        { id: 'w04d04-w1', kind: 'write', skill: 'writing',
          prompt: L('Write about 50 words about your week: what you do during the week, in the morning or evening, and at the weekend. Use at least one adverb and one linking word.', 'Viết khoảng 50 từ về tuần của bạn: bạn làm gì trong tuần, buổi sáng hoặc buổi tối, và cuối tuần. Dùng ít nhất một trạng từ và một từ nối.'),
          model: 'La semaine, je travaille beaucoup. Le matin, j’étudie à l’université et le soir, je travaille dans un café. Le week-end, je reste souvent à la maison, mais j’aime aussi danser avec mes amis. Je cuisine et je regarde un film.',
          hints: [
            { re: '\\b(le matin|le soir|le week-end|la semaine)\\b', label: L('A time expression.', 'Đã có từ chỉ thời gian.'), miss: L('Say when: le matin, le soir, le week-end…', 'Nói khi nào: le matin, le soir, le week-end…') },
            { re: '\\b(beaucoup|souvent|aussi|ensemble)\\b', label: L('An adverb.', 'Đã có trạng từ.'), miss: L('Add beaucoup, souvent, aussi or ensemble after a verb.', 'Thêm beaucoup, souvent, aussi hoặc ensemble sau một động từ.') },
            { re: '\\b(et|mais|alors)\\b', label: L('A linking word.', 'Đã có từ nối.'), miss: L('Link two ideas with et, mais or alors.', 'Nối hai ý với et, mais hoặc alors.') }],
          checklist: [L('Every sentence has a subject and a conjugated verb.', 'Mỗi câu có chủ ngữ và động từ đã chia.'),
            L('Adverbs come right after the verb.', 'Trạng từ đứng ngay sau động từ.'),
            L('After aimer, a second verb stays in the infinitive.', 'Sau aimer, động từ thứ hai giữ nguyên mẫu.')] },
      ],
    },
    {
      id: 'w04d04-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 6, 60: 9 }, outcomes: ['o-svo', 'o-adverbs'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        mcq('w04d04-c1', 'grammar', 'er-verbs', L('Which subject goes with … habitez à Lyon ?', 'Chủ ngữ nào đi với … habitez à Lyon ?'), ['Tu', 'Nous', 'Vous'], 2, L('-ez goes with vous.', '-ez đi với vous.')),
        text('w04d04-c2', 'grammar', 'likes', L('Translate: “He likes dancing.”', 'Dịch: “Anh ấy thích nhảy.”'), ['Il aime danser.'], L('Il aime danser. — infinitive after aimer.', 'Il aime danser. — nguyên mẫu sau aimer.')),
        mcq('w04d04-c3', 'grammar', 'avoir', L('Review from week 2: Nous … un chat.', 'Ôn tuần 2: Nous … un chat.'), ['avons', 'sommes', 'aimons'], 0, L('avoir: nous avons.', 'avoir: nous avons.')),
      ],
    },
  ],
};

day.provenance.created = '2026-11-30';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-11-30', by: 'Claude (AI acting as French teacher) + automated QA', notes: 'Reading word count corrected (78 → 66); answer positions rebalanced (56% → 44%). No language corrections needed.' };

require('./_culture')(day);
module.exports = day;
