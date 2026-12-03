// Week 5 · Day 5 — Speaking: describing appearance; asking about family. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-estcomment', fr: 'Il est comment ? / Elle est comment ?', pos: 'expression', ipa: 'i.l‿ɛ kɔ.mɑ̃, ɛ.l‿ɛ kɔ.mɑ̃', en: 'What is he / she like? What does he / she look like?', vi: 'Anh ấy / Cô ấy trông thế nào? Là người thế nào?',
    ex: { fr: '— Elle est comment, ta sœur ? — Elle est grande et drôle.', en: '— What’s your sister like? — She’s tall and funny.', vi: '— Chị bạn trông thế nào? — Chị ấy cao và vui tính.' },
    note: L('Also: Comment est ton frère ? Answer with appearance or personality.', 'Cũng có thể nói: Comment est ton frère ? Trả lời về ngoại hình hoặc tính cách.') },
  { id: 'v-cheveu', fr: 'cheveu', pos: 'noun', gender: 'm', article: 'le', plural: 'cheveux', ipa: 'ʃə.vø', en: 'a hair; (plural) hair', vi: 'sợi tóc; (số nhiều) tóc',
    ex: { fr: 'Elle a les cheveux longs.', en: 'She has long hair.', vi: 'Cô ấy để tóc dài.' },
    note: L('For the hair on your head, French uses the plural: les cheveux.', 'Để nói tóc trên đầu, tiếng Pháp dùng số nhiều: les cheveux.') },
  { id: 'v-oeil', fr: 'œil', pos: 'noun', gender: 'm', article: 'l’', plural: 'yeux', ipa: 'œj', en: 'eye', vi: 'mắt',
    ex: { fr: 'Il a les yeux bleus.', en: 'He has blue eyes.', vi: 'Anh ấy có đôi mắt xanh.' },
    note: L('A very irregular plural: un œil, des yeux [de.zjø].', 'Số nhiều rất bất quy tắc: un œil, des yeux [de.zjø].') },
  { id: 'v-bleu', fr: 'bleu / bleue', pos: 'adjective', ipa: 'blø', en: 'blue', vi: 'xanh lam, xanh dương',
    ex: { fr: 'Jules a les yeux bleus.', en: 'Jules has blue eyes.', vi: 'Jules có mắt xanh.' }, note: L('bleu and bleue sound the same.', 'bleu và bleue đọc giống nhau.') },
  { id: 'v-vert', fr: 'vert / verte', pos: 'adjective', ipa: 'vɛʁ, vɛʁt', en: 'green', vi: 'xanh lá',
    ex: { fr: 'Ma cousine a les yeux verts.', en: 'My cousin has green eyes.', vi: 'Em họ tôi có đôi mắt xanh lục.' }, note: null },
  { id: 'v-marron', fr: 'marron', pos: 'adjective', ipa: 'ma.ʁɔ̃', en: 'brown (eyes, objects)', vi: 'nâu',
    ex: { fr: 'Elle a les yeux marron.', en: 'She has brown eyes.', vi: 'Cô ấy có đôi mắt nâu.' },
    note: L('Never changes: les yeux marron, not “marrons”. For hair, say brun / châtain.', 'Không bao giờ đổi: les yeux marron, không viết “marrons”. Với tóc, nói brun / châtain.') },
  { id: 'v-noir', fr: 'noir / noire', pos: 'adjective', ipa: 'nwaʁ', en: 'black', vi: 'đen',
    ex: { fr: 'Nam a les cheveux noirs.', en: 'Nam has black hair.', vi: 'Nam có tóc đen.' }, note: L('noir and noire sound the same.', 'noir và noire đọc giống nhau.') },
  { id: 'v-long', fr: 'long / longue', pos: 'adjective', ipa: 'lɔ̃, lɔ̃ɡ', en: 'long', vi: 'dài',
    ex: { fr: 'Sofia a les cheveux longs.', en: 'Sofia has long hair.', vi: 'Sofia để tóc dài.' },
    note: L('Feminine: longue [lɔ̃ɡ]. The opposite is court / courte (short).', 'Giống cái: longue [lɔ̃ɡ]. Trái nghĩa là court / courte (ngắn).') },
];

const day = {
  ...meta(5, 5, 'a1', L('What do they look like? Speaking about people', 'Họ trông thế nào? Nói về người khác')),
  prerequisites: ['fr-a1-w05-d04'],
  outcomes: [
    { id: 'o-appearance', ...L('Describe hair and eyes with avoir: Elle a les yeux verts.', 'Miêu tả tóc và mắt với avoir: Elle a les yeux verts.') },
    { id: 'o-ask-family', ...L('Ask and answer questions about someone’s family and what people look like.', 'Hỏi và trả lời về gia đình ai đó và ngoại hình của mọi người.') },
    { id: 'o-describe-talk', ...L('Describe a person aloud in three or four sentences.', 'Miêu tả một người bằng lời trong ba hoặc bốn câu.') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w05d05-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 6, 60: 8 }, outcomes: ['o-appearance'],
      title: L('New words: hair, eyes and colours', 'Từ mới: tóc, mắt và màu sắc'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w05d05-v-match', 'vocabulary', 'appearance', L('Match each word with its meaning.', 'Nối mỗi từ với nghĩa của nó.'),
          [['les yeux', L('the eyes', 'đôi mắt')], ['les cheveux', L('the hair', 'tóc')], ['bleu', L('blue', 'xanh lam')],
           ['vert', L('green', 'xanh lá')], ['noir', L('black', 'đen')], ['long', L('long', 'dài')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w05d05-v-e1', 'vocabulary', 'appearance', L('Complete: un œil, deux …', 'Hoàn thành: un œil, deux …'), ['cheveux', 'yeux', 'œil'], 1, L('un œil, des yeux — a very irregular plural.', 'un œil, des yeux — số nhiều rất bất quy tắc.')),
      ],
    },
    {
      id: 'w05d05-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 9, 60: 12 }, outcomes: ['o-appearance', 'o-ask-family'],
      title: L('Grammar: describing with être and avoir', 'Ngữ pháp: miêu tả với être và avoir'),
      grammarTopic: { id: 'g-describe-appearance', level: 'a1', title: L('Describing appearance: être + adjective, avoir les yeux / les cheveux', 'Miêu tả ngoại hình: être + tính từ, avoir les yeux / les cheveux') },
      steps: [
        info('w05d05-g-i1', L('être or avoir?', 'être hay avoir?'), [
          { t: 'objective', text: L('By the end of this lesson you can describe what someone looks like and ask about a person’s family.', 'Cuối bài, bạn có thể miêu tả ngoại hình của một người và hỏi về gia đình của ai đó.') },
          { t: 'patterns', rows: [
            ['Il est grand et brun.', L('être + adjective', 'être + tính từ'), L('He is tall and dark-haired.', 'Anh ấy cao và tóc sẫm.')],
            ['Elle a les yeux verts.', L('avoir + les yeux + colour', 'avoir + les yeux + màu'), L('She has green eyes.', 'Cô ấy có mắt xanh lục.')],
            ['Il a les cheveux courts et noirs.', L('avoir + les cheveux + adjectives', 'avoir + les cheveux + tính từ'), L('He has short black hair.', 'Anh ấy có tóc đen ngắn.')],
            ['Elle est comment, ta sœur ?', L('asking for a description', 'hỏi để được miêu tả'), L('What is your sister like?', 'Chị bạn trông thế nào?')]] },
          { t: 'p', text: L('yeux and cheveux are masculine plural, so their adjectives take -s: les yeux bleus, les cheveux longs. Exception: marron never changes.', 'yeux và cheveux là giống đực số nhiều, nên tính từ đi kèm thêm -s: les yeux bleus, les cheveux longs. Ngoại lệ: marron không bao giờ đổi.') },
          { t: 'compare', text: L('French uses les (the) for body parts: Elle a les yeux verts, literally “she has the eyes green”.', 'Tiếng Pháp dùng les (mạo từ xác định) cho bộ phận cơ thể: Elle a les yeux verts, nghĩa đen là “cô ấy có các mắt xanh lục” (dùng les, không phải des).') },
        ]),
        info('w05d05-g-i2', L('Asking about family', 'Hỏi về gia đình'), [
          { t: 'examples', rows: [
            ['Tu as des frères et sœurs ?', L('Do you have brothers and sisters?', 'Bạn có anh chị em không?')],
            ['Oui, j’ai un frère et une sœur.', L('Yes, I have a brother and a sister.', 'Có, mình có một anh trai và một em gái.')],
            ['Je suis fils unique. / Je suis fille unique.', L('I’m an only child (man / woman).', 'Mình là con một (nam / nữ).')],
            ['Il est comment, ton frère ?', L('What’s your brother like?', 'Anh trai bạn trông thế nào?')]] },
          { t: 'mistakes', rows: [
            ['Elle est les yeux bleus.', 'Elle a les yeux bleus.', L('Eyes and hair: avoir.', 'Mắt và tóc: dùng avoir.')],
            ['Il a les yeux bleu.', 'Il a les yeux bleus.', L('yeux is plural: bleus.', 'yeux là số nhiều: bleus.')],
            ['Elle a les yeux marrons.', 'Elle a les yeux marron.', L('marron never changes.', 'marron không bao giờ đổi.')]] },
        ]),
        mcq('w05d05-g-e1', 'grammar', 'appearance', L('Elle … les yeux verts.', 'Elle … les yeux verts.'), ['est', 'a'], 1, L('Eyes: avoir. Elle a les yeux verts.', 'Mắt: avoir. Elle a les yeux verts.')),
        text('w05d05-g-e2', 'grammar', 'appearance', L('Complete with bleu: Il a les yeux ___.', 'Hoàn thành với bleu: Il a les yeux ___.'), ['bleus'], L('Masculine plural: bleus.', 'Giống đực số nhiều: bleus.'), { frame: 'Il a les yeux ___.' }),
        text('w05d05-g-e3', 'grammar', 'appearance', L('Complete with long: Elle a les cheveux ___.', 'Hoàn thành với long: Elle a les cheveux ___.'), ['longs'], L('cheveux is masculine plural: longs (even for a woman).', 'cheveux là giống đực số nhiều: longs (kể cả với người nữ).'), { frame: 'Elle a les cheveux ___.' }),
        mcq('w05d05-g-e4', 'grammar', 'appearance', L('Choose the correct sentence.', 'Chọn câu đúng.'), ['Il a les yeux marrons.', 'Il a les yeux marron.'], 1, L('marron is invariable.', 'marron không biến đổi.')),
        mcq('w05d05-g-e5', 'grammar', 'appearance', L('How do you ask “What’s your sister like?”', 'Hỏi “Chị bạn trông thế nào?” ra sao?'), ['Elle est comment, ta sœur ?', 'Comment tu t’appelles ?', 'Ta sœur a quel âge ?'], 0, L('Elle est comment, ta sœur ?', 'Elle est comment, ta sœur ?')),
        text('w05d05-g-e6', 'grammar', 'appearance', L('Translate: “She has black hair.”', 'Dịch: “Cô ấy có tóc đen.”'), ['Elle a les cheveux noirs.'], L('avoir + les cheveux + noirs.', 'avoir + les cheveux + noirs.')),
        order('w05d05-g-e7', 'grammar', 'appearance', L('Put the words in order: “He has short hair.”', 'Sắp xếp các từ: “Anh ấy để tóc ngắn.”'),
          ['Il', 'a', 'les', 'cheveux', 'courts'], L('Il a les cheveux courts.', 'Il a les cheveux courts.'), ['courts', 'les', 'Il', 'cheveux', 'a']),
        mcq('w05d05-g-e8', 'grammar', 'family', L('A woman with no brothers or sisters says:', 'Một người nữ không có anh chị em nói:'), ['Je suis fils unique.', 'Je suis une sœur.', 'Je suis fille unique.'], 2,
          L('fille unique = only child (woman).', 'fille unique = con một (nữ).')),
      ],
    },
    {
      id: 'w05d05-listen', type: 'listening', skill: 'listening', minutes: { 45: 9, 60: 12 }, outcomes: ['o-ask-family', 'o-appearance'],
      title: L('Listening: Bastien’s grandmother', 'Nghe: bà của Bastien'),
      steps: [
        { id: 'w05d05-l-d1', kind: 'dialogue', heading: L('A Vietnamese grandmother', 'Một người bà gốc Việt'), context: L('At their language exchange, Linh asks Bastien about his grandmother.', 'Trong buổi trao đổi ngôn ngữ, Linh hỏi Bastien về bà của anh.'), lines: [
          { sp: 'Linh', fr: 'Elle est comment, ta grand-mère ?', en: 'What’s your grandmother like?', vi: 'Bà của bạn trông thế nào?' },
          { sp: 'Bastien', fr: 'Elle est petite. Elle a les cheveux blancs et les yeux noirs. Elle est très drôle !', en: 'She’s short. She has white hair and dark eyes. She’s very funny!', vi: 'Bà thấp. Bà có tóc bạc và mắt đen. Bà vui tính lắm!' },
          { sp: 'Linh', fr: 'Elle habite à Lyon ?', en: 'Does she live in Lyon?', vi: 'Bà sống ở Lyon à?' },
          { sp: 'Bastien', fr: 'Non, à Grenoble, avec mon grand-père. Ils sont âgés, mais très actifs.', en: 'No, in Grenoble, with my grandfather. They’re elderly, but very active.', vi: 'Không, ở Grenoble, cùng với ông mình. Ông bà đã cao tuổi, nhưng rất năng động.' },
          { sp: 'Linh', fr: 'Et toi, tu ressembles à ta grand-mère ?', en: 'And you, do you look like your grandmother?', vi: 'Còn bạn, bạn có giống bà không?' },
          { sp: 'Bastien', fr: 'Un peu. J’ai les yeux noirs, comme elle !', en: 'A little. I have dark eyes, like her!', vi: 'Một chút. Mình có mắt đen, giống bà!' }],
          glossary: [['blanc / blanche', L('white (for hair: white, grey)', 'trắng (với tóc: bạc)')], ['comme elle', L('like her', 'giống bà')]] },
        mcq('w05d05-l-q1', 'listening', 'appearance', L('What is Bastien’s grandmother’s hair like?', 'Tóc của bà Bastien thế nào?'), ['Long and black', 'White', 'Blond'], 1, L('Elle a les cheveux blancs.', 'Elle a les cheveux blancs.'), { optionsVi: ['Dài và đen', 'Bạc trắng', 'Vàng'] }),
        mcq('w05d05-l-q2', 'listening', 'family', L('Where do his grandparents live?', 'Ông bà của anh ấy sống ở đâu?'), ['In Grenoble', 'In Lyon', 'In Hanoi'], 0, L('à Grenoble, avec mon grand-père.', 'à Grenoble, avec mon grand-père.'), { optionsVi: ['Ở Grenoble', 'Ở Lyon', 'Ở Hà Nội'] }),
        mcq('w05d05-l-q3', 'listening', 'appearance', L('In what way does Bastien look like his grandmother?', 'Bastien giống bà ở điểm nào?'), ['He is short', 'He has white hair', 'He has dark eyes'], 2, L('J’ai les yeux noirs, comme elle !', 'J’ai les yeux noirs, comme elle !'), { optionsVi: ['Anh ấy thấp', 'Anh ấy tóc bạc', 'Anh ấy có mắt đen'] }),
        mcq('w05d05-l-q4', 'listening', 'appearance', L('Listen. What colour are her eyes?', 'Nghe. Mắt cô ấy màu gì?'), ['blue', 'brown', 'green'], 2, L('les yeux verts [vɛʁ].', 'les yeux verts [vɛʁ].'), { audio: 'Elle a les yeux verts.', optionsVi: ['xanh lam', 'nâu', 'xanh lá'] }),
        { id: 'w05d05-l-rep', kind: 'repeat', heading: L('Listen and repeat', 'Nghe và nhắc lại'), items: [
          { fr: 'les yeux bleus', ipa: 'le.z‿jø blø' }, { fr: 'Elle a les cheveux longs.', ipa: 'ɛ.l‿a le ʃə.vø lɔ̃' },
          { fr: 'Il est comment, ton frère ?', ipa: 'i.l‿ɛ kɔ.mɑ̃ tɔ̃ fʁɛʁ' }, { fr: 'Je suis fille unique.', ipa: 'ʒə sɥi fi.j‿y.nik' }] },
        dictation('w05d05-l-dict1', 'Elle a les yeux bleus.', L('les yeux with liaison [le.zjø]; bleus with a silent plural -s.', 'les yeux nối âm [le.zjø]; bleus có -s số nhiều không đọc.')),
      ],
    },
    {
      id: 'w05d05-speak', type: 'production', skill: 'speaking', minutes: { 45: 14, 60: 18 }, outcomes: ['o-describe-talk', 'o-ask-family'],
      title: L('Speaking: role-plays', 'Nói: đóng vai'),
      steps: [
        { id: 'w05d05-s1', kind: 'speak', skill: 'speaking', prompt: L('A new friend asks about your brothers and sisters. Answer (if you have none: Je suis fils unique / fille unique).', 'Một người bạn mới hỏi về anh chị em của bạn. Trả lời (nếu không có: Je suis fils unique / fille unique).'),
          question: 'Tu as des frères et sœurs ?', reference: 'Oui, j’ai une sœur. Elle a dix-huit ans.' },
        { id: 'w05d05-s2', kind: 'speak', skill: 'speaking', prompt: L('Your friend wants to know what your brother (or another relative) looks like. Describe him: height, hair, eyes.', 'Bạn của bạn muốn biết anh trai bạn (hoặc một người thân khác) trông thế nào. Miêu tả: chiều cao, tóc, mắt.'),
          question: 'Il est comment, ton frère ?', reference: 'Il est grand et brun. Il a les yeux noirs et les cheveux courts.' },
        { id: 'w05d05-s3', kind: 'speak', skill: 'speaking', prompt: L('A friend of a friend will meet you at the station and asks what you look like. Describe yourself.', 'Một người bạn của bạn bè sẽ đón bạn ở nhà ga và hỏi bạn trông thế nào. Hãy tự miêu tả.'),
          question: 'Rendez-vous à la gare ! Tu es comment ?', reference: 'Je suis petite et brune. J’ai les cheveux longs et des lunettes.' },
        { id: 'w05d05-s4', kind: 'speak', skill: 'speaking', optional45: true, prompt: L('Mme Dubois asks about your mother. Answer politely in 2–3 sentences.', 'Bà Dubois hỏi về mẹ bạn. Trả lời lịch sự trong 2–3 câu.'),
          question: 'Et votre mère, elle est comment ?', reference: 'Ma mère est petite. Elle a les cheveux noirs et les yeux marron. Elle est très gentille.' },
      ],
    },
    {
      id: 'w05d05-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 7, 60: 10 }, outcomes: ['o-appearance'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        mcq('w05d05-c1', 'grammar', 'appearance', L('Mes cousines ont les cheveux …', 'Mes cousines ont les cheveux …'), ['blonds', 'blondes', 'blond'], 0, L('The adjective agrees with cheveux (masculine plural): blonds.', 'Tính từ hòa hợp với cheveux (giống đực số nhiều): blonds.')),
        text('w05d05-c2', 'grammar', 'appearance', L('Translate: “He has green eyes.”', 'Dịch: “Anh ấy có mắt xanh lá.”'), ['Il a les yeux verts.'], L('Il a les yeux verts.', 'Il a les yeux verts.')),
        mcq('w05d05-c3', 'grammar', 'possessives', L('Review from day 4: Les jumelles ressemblent à … mère.', 'Ôn ngày 4: Les jumelles ressemblent à … mère.'), ['leurs', 'leur', 'ses'], 1, L('One mother: leur mère.', 'Một người mẹ: leur mère.')),
      ],
    },
  ],
};

day.provenance.created = '2026-11-30';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-11-30', by: 'Claude (AI acting as French teacher) + automated QA', notes: "Non-word distractor (œux) replaced; a model answer that mixed English into the French moved its alternative into the prompt; Vietnamese literal gloss of les yeux verts corrected. App display fix found here: the vocabulary notebook and flashcards showed l’ âge / l’ œil with a stray space." };

require('./_culture')(day);
module.exports = day;
