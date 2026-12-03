// Week 15 · Day 2 — Hearing the imparfait (je parlais / j’ai parlé / je parle); school memories. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-cour', fr: 'cour', pos: 'noun', gender: 'f', article: 'la', plural: 'cours', ipa: 'kuʁ', en: 'courtyard; school playground', vi: 'sân (trường)',
    ex: { fr: 'Les enfants jouaient dans la cour.', en: 'The children played in the playground.', vi: 'Bọn trẻ chơi trong sân trường.' }, note: L('Same sound as le cours (the class, week 7), but feminine.', 'Đọc giống le cours (buổi học, tuần 7), nhưng là giống cái.') },
  { id: 'v-recreation', fr: 'récréation', pos: 'noun', gender: 'f', article: 'la', plural: 'récréations', ipa: 'ʁe.kʁe.a.sjɔ̃', en: 'break, playtime (at school)', vi: 'giờ ra chơi',
    ex: { fr: 'À la récréation, on jouait au ballon.', en: 'At break time we played ball.', vi: 'Giờ ra chơi, chúng tôi chơi bóng.' }, note: L('Everyday short form: la récré.', 'Dạng ngắn hằng ngày: la récré.') },
  { id: 'v-maitre', fr: 'maître / maîtresse', pos: 'noun', gender: 'm', article: 'le', plural: 'maîtres', ipa: 'mɛtʁ, mɛ.tʁɛs', en: 'primary-school teacher (as children say)', vi: 'thầy / cô giáo tiểu học (cách trẻ em gọi)',
    ex: { fr: 'La maîtresse était très gentille.', en: 'The teacher was very kind.', vi: 'Cô giáo rất hiền.' }, note: L('The official word is professeur des écoles.', 'Từ chính thức là professeur des écoles.') },
  { id: 'v-cartable', fr: 'cartable', pos: 'noun', gender: 'm', article: 'le', plural: 'cartables', ipa: 'kaʁ.tabl', en: 'school bag, satchel', vi: 'cặp sách',
    ex: { fr: 'Mon cartable était très lourd.', en: 'My school bag was very heavy.', vi: 'Cặp sách của tôi rất nặng.' }, note: null },
  { id: 'v-sage', fr: 'sage', pos: 'adjective', ipa: 'saʒ', en: 'well-behaved (child); wise', vi: 'ngoan; khôn ngoan',
    ex: { fr: 'Tu étais un enfant sage ?', en: 'Were you a well-behaved child?', vi: 'Hồi nhỏ bạn có ngoan không?' }, note: L('Sois sage ! = Be good! (to a child).', 'Sois sage ! = Ngoan nhé! (nói với trẻ con).') },
  { id: 'v-dessin', fr: 'dessin', pos: 'noun', gender: 'm', article: 'le', plural: 'dessins', ipa: 'de.sɛ̃', en: 'drawing', vi: 'tranh vẽ, môn vẽ',
    ex: { fr: 'J’adorais le dessin.', en: 'I loved drawing.', vi: 'Tôi rất thích vẽ.' }, note: L('The verb: dessiner (week 13).', 'Động từ: dessiner (tuần 13).') },
  { id: 'v-rire', fr: 'rire', pos: 'verb', ipa: 'ʁiʁ', en: 'to laugh', vi: 'cười',
    conj: L('je ris, tu ris, il/elle/on rit, nous rions, vous riez, ils/elles rient — imparfait: je riais — passé composé: j’ai ri', 'je ris, tu ris, il/elle/on rit, nous rions, vous riez, ils/elles rient — imparfait: je riais — passé composé: j’ai ri'),
    ex: { fr: 'On riait beaucoup en classe.', en: 'We used to laugh a lot in class.', vi: 'Chúng tôi hay cười trong lớp.' }, note: null },
  { id: 'v-betise', fr: 'bêtise', pos: 'noun', gender: 'f', article: 'la', plural: 'bêtises', ipa: 'be.tiz', en: 'silly thing, mischief', vi: 'trò nghịch dại, điều ngớ ngẩn',
    ex: { fr: 'Mon frère faisait toujours des bêtises.', en: 'My brother was always up to mischief.', vi: 'Em trai tôi lúc nào cũng nghịch ngợm.' }, note: L('faire des bêtises = to be naughty, to do silly things.', 'faire des bêtises = nghịch ngợm, làm điều dại dột.') },
];

const day = {
  ...meta(15, 2, 'a2', L('School memories: hearing the imparfait', 'Kỷ niệm thời đi học: nghe thì imparfait')),
  prerequisites: ['fr-a2-w15-d01'],
  outcomes: [
    { id: 'o-hear-imparfait', ...L('Hear the difference between je parle, je parlais and j’ai parlé.', 'Nghe phân biệt je parle, je parlais và j’ai parlé.') },
    { id: 'o-understand-memories', ...L('Understand someone describing their childhood and school days.', 'Hiểu người khác kể về tuổi thơ và thời đi học.') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w15d02-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 5, 60: 7 }, outcomes: ['o-understand-memories'],
      title: L('New words: at school', 'Từ mới: ở trường'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w15d02-v-match', 'vocabulary', 'childhood', L('Match each word with its meaning.', 'Nối mỗi từ với nghĩa của nó.'),
          [['la cour', L('the playground', 'sân trường')], ['la récréation', L('break time', 'giờ ra chơi')], ['le cartable', L('the school bag', 'cặp sách')],
           ['sage', L('well-behaved', 'ngoan')], ['le dessin', L('drawing', 'môn vẽ')], ['rire', L('to laugh', 'cười')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w15d02-v-e1', 'vocabulary', 'childhood', L('A child who always does silly things “fait des…”', 'Một đứa trẻ lúc nào cũng nghịch dại thì “fait des…”'), ['bêtises', 'dessins', 'devoirs'], 0, L('faire des bêtises = to be naughty.', 'faire des bêtises = nghịch ngợm.')),
      ],
    },
    {
      id: 'w15d02-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 7, 60: 9 }, outcomes: ['o-hear-imparfait'],
      title: L('Grammar by ear: present, imparfait or passé composé?', 'Ngữ pháp qua tai nghe: hiện tại, imparfait hay passé composé?'),
      grammarTopic: { id: 'g-imparfait-hearing', level: 'a2', title: L('Hearing the imparfait: je parle / je parlais / j’ai parlé', 'Nghe thì imparfait: je parle / je parlais / j’ai parlé') },
      steps: [
        info('w15d02-g-i1', L('Listen to the beginning and the end', 'Nghe phần đầu và phần cuối'), [
          { t: 'objective', text: L('By the end of this lesson you can tell which tense a speaker is using, even at normal speed.', 'Cuối bài, bạn có thể nhận ra người nói đang dùng thì nào, kể cả khi nói ở tốc độ bình thường.') },
          { t: 'table', head: [L('Tense', 'Thì'), L('Example', 'Ví dụ'), L('Clue', 'Dấu hiệu')], rows: [
            [L('present', 'hiện tại'), 'je parle [ʒə paʁl]', L('[ʒə], no vowel at the end', '[ʒə], không có nguyên âm ở cuối')],
            [L('imparfait', 'imparfait'), 'je parlais [ʒə paʁ.lɛ]', L('[ʒə] at the start, [ɛ] at the end', '[ʒə] ở đầu, [ɛ] ở cuối')],
            [L('passé composé', 'passé composé'), 'j’ai parlé [ʒe paʁ.le]', L('[ʒe] at the start (avoir)', '[ʒe] ở đầu (avoir)')]] },
          { t: 'tip', text: L('Many speakers say the final [ɛ] of parlais and the [e] of parlé almost the same. So listen to the start: is there an auxiliary (j’ai, il a, ils ont)? Then it is the passé composé.', 'Nhiều người đọc [ɛ] cuối của parlais và [e] của parlé gần như giống nhau. Vì vậy hãy nghe phần đầu: có trợ động từ không (j’ai, il a, ils ont)? Nếu có thì đó là passé composé.') },
          { t: 'tip', text: L('nous and vous are easy: nous parlions [paʁ.ljɔ̃], vous parliez [paʁ.lje] — listen for the [j].', 'nous và vous thì dễ: nous parlions [paʁ.ljɔ̃], vous parliez [paʁ.lje] — hãy nghe âm [j].') },
        ]),
        mcq('w15d02-g-e1', 'grammar', 'imparfait', L('Which one is the imparfait?', 'Câu nào ở imparfait?'), ['il chante', 'il chantait', 'il a chanté'], 1, L('-ait: imparfait.', '-ait: imparfait.')),
        text('w15d02-g-e2', 'grammar', 'imparfait', L('Complete with rire: À la récré, nous ___ beaucoup.', 'Hoàn thành với rire: À la récré, nous ___ beaucoup.'), ['riions'], L('nous rions → ri- + -ions: nous riions (two i’s!).', 'nous rions → ri- + -ions: nous riions (hai chữ i!).'), { frame: 'À la récré, nous ___ beaucoup.' }),
        mcq('w15d02-g-e3', 'grammar', 'imparfait', L('Quand vous étiez petit, vous … à quelle école ? (aller, imparfait)', 'Quand vous étiez petit, vous … à quelle école ? (aller, imparfait)'), ['alliez', 'allez', 'êtes allé'], 0, L('vous all- + -iez: vous alliez.', 'vous all- + -iez: vous alliez.')),
        text('w15d02-g-e4', 'grammar', 'imparfait', L('Complete with être: Ma maîtresse ___ très gentille.', 'Hoàn thành với être: Ma maîtresse ___ très gentille.'), ['était'], L('être → ét- + -ait.', 'être → ét- + -ait.'), { frame: 'Ma maîtresse ___ très gentille.' }),
      ],
    },
    {
      id: 'w15d02-listen', type: 'listening', skill: 'listening', minutes: { 45: 15, 60: 20 }, outcomes: ['o-understand-memories', 'o-hear-imparfait'],
      title: L('Listening: two childhoods', 'Nghe: hai tuổi thơ'),
      steps: [
        { id: 'w15d02-l-d1', kind: 'dialogue', heading: L('Radio : souvenirs d’école', 'Radio : souvenirs d’école'), context: L('A local radio programme. The journalist interviews M. Garnier, the baker of the bakery where Linh buys her bread.', 'Một chương trình phát thanh địa phương. Nhà báo phỏng vấn ông Garnier, chủ tiệm bánh nơi Linh mua bánh mì.'), lines: [
          { sp: 'Journaliste', fr: 'Monsieur Garnier, vous étiez à l’école primaire dans les années 70. Comment c’était ?', en: 'Mr Garnier, you were at primary school in the 1970s. What was it like?', vi: 'Ông Garnier, ông học tiểu học vào những năm 70. Hồi đó thế nào ạ?' },
          { sp: 'M. Garnier', fr: 'C’était une petite école de village. Nous étions vingt dans la classe. La maîtresse était sévère, mais très gentille.', en: 'It was a small village school. There were twenty of us in the class. The teacher was strict but very kind.', vi: 'Đó là một trường làng nhỏ. Lớp chúng tôi có hai mươi đứa. Cô giáo nghiêm khắc, nhưng rất hiền.' },
          { sp: 'Journaliste', fr: 'Et à la récréation ?', en: 'And at break time?', vi: 'Còn giờ ra chơi thì sao ạ?' },
          { sp: 'M. Garnier', fr: 'On jouait aux billes dans la cour. Et le mercredi, il n’y avait pas d’école : j’aidais mon père à la boulangerie. Je commençais à cinq heures du matin !', en: 'We played marbles in the playground. And on Wednesdays there was no school: I helped my father at the bakery. I started at five in the morning!', vi: 'Chúng tôi chơi bi trong sân. Thứ tư thì không phải đi học: tôi giúp bố ở tiệm bánh. Tôi bắt đầu từ năm giờ sáng!' },
          { sp: 'Journaliste', fr: 'Vous étiez un enfant sage ?', en: 'Were you a well-behaved child?', vi: 'Hồi nhỏ ông có ngoan không ạ?' },
          { sp: 'M. Garnier', fr: 'Pas toujours ! Je faisais des bêtises avec mon frère, et on riait beaucoup.', en: 'Not always! I got up to mischief with my brother, and we laughed a lot.', vi: 'Không phải lúc nào cũng ngoan đâu! Tôi hay nghịch dại với anh trai, và chúng tôi cười rất nhiều.' }],
          glossary: [['dans les années 70', L('in the 1970s', 'vào những năm 70')], ['sévère', L('strict', 'nghiêm khắc')], ['jouer aux billes', L('to play marbles', 'chơi bi')]] },
        mcq('w15d02-l-q1', 'listening', 'imparfait', L('How many pupils were in M. Garnier’s class?', 'Lớp của ông Garnier có bao nhiêu học sinh?'), ['Twenty', 'Twelve', 'Thirty'], 0, L('Nous étions vingt dans la classe.', 'Nous étions vingt dans la classe.'), { optionsVi: ['Hai mươi', 'Mười hai', 'Ba mươi'] }),
        mcq('w15d02-l-q2', 'listening', 'imparfait', L('What did he do on Wednesdays?', 'Thứ tư ông ấy làm gì?'), ['He went to school', 'He helped his father at the bakery', 'He played marbles all day'], 1, L('le mercredi… j’aidais mon père à la boulangerie.', 'le mercredi… j’aidais mon père à la boulangerie.'), { optionsVi: ['Ông đi học', 'Ông giúp bố ở tiệm bánh', 'Ông chơi bi cả ngày'] }),
        mcq('w15d02-l-q3', 'listening', 'imparfait', L('What time did he start work on those days?', 'Những ngày đó ông bắt đầu làm việc lúc mấy giờ?'), ['5 a.m.', '7 a.m.', '8 a.m.'], 0, L('Je commençais à cinq heures du matin !', 'Je commençais à cinq heures du matin !'), { optionsVi: ['5 giờ sáng', '7 giờ sáng', '8 giờ sáng'] }),
        mcq('w15d02-l-q4', 'listening', 'childhood', L('Was he always well-behaved?', 'Ông ấy có luôn ngoan không?'), ['Yes, always', 'He doesn’t remember', 'No: he did silly things with his brother'], 2, L('Pas toujours ! Je faisais des bêtises avec mon frère.', 'Pas toujours ! Je faisais des bêtises avec mon frère.'), { optionsVi: ['Có, luôn luôn', 'Ông không nhớ', 'Không: ông nghịch dại với anh trai'] }),
        { id: 'w15d02-l-d2', kind: 'dialogue', heading: L('La grand-mère de Bastien', 'La grand-mère de Bastien'), context: L('Thursday, at the language exchange. Linh asks Bastien about his grandmother.', 'Thứ năm, ở buổi trao đổi ngôn ngữ. Linh hỏi Bastien về bà của anh.'), lines: [
          { sp: 'Linh', fr: 'Ta grand-mère, elle habitait où, quand elle était petite ?', en: 'Your grandmother, where did she live when she was little?', vi: 'Bà của cậu, hồi nhỏ bà sống ở đâu?' },
          { sp: 'Bastien', fr: 'Près de Saïgon. Elle n’allait pas à l’école le dimanche, bien sûr : elle aidait sa mère au marché. Elles vendaient des fruits et des fleurs.', en: 'Near Saigon. She didn’t go to school on Sundays, of course: she helped her mother at the market. They sold fruit and flowers.', vi: 'Gần Sài Gòn. Chủ nhật thì bà không đi học, tất nhiên rồi: bà giúp mẹ ở chợ. Hai mẹ con bán trái cây và hoa.' },
          { sp: 'Linh', fr: 'Et elle est arrivée en France quand ?', en: 'And when did she arrive in France?', vi: 'Thế bà đến Pháp khi nào?' },
          { sp: 'Bastien', fr: 'En 1975. Elle avait vingt ans. Au début, elle ne parlait pas français, mais elle travaillait beaucoup !', en: 'In 1975. She was twenty. At first she didn’t speak French, but she worked very hard!', vi: 'Năm 1975. Lúc đó bà hai mươi tuổi. Ban đầu bà không nói được tiếng Pháp, nhưng bà làm việc rất chăm chỉ!' }],
          glossary: [['Saïgon', L('the old name of Hô Chi Minh-Ville', 'tên cũ của Thành phố Hồ Chí Minh')], ['au début', L('at first', 'ban đầu')]] },
        mcq('w15d02-l-q5', 'listening', 'imparfait', L('What did Bastien’s grandmother do on Sundays as a child?', 'Hồi nhỏ, chủ nhật bà của Bastien làm gì?'), ['She went to school', 'She helped her mother at the market', 'She played in the street'], 1, L('elle aidait sa mère au marché.', 'elle aidait sa mère au marché.'), { optionsVi: ['Bà đi học', 'Bà giúp mẹ ở chợ', 'Bà chơi ngoài đường'] }),
        mcq('w15d02-l-q6', 'listening', 'imparfait', L('How old was she when she arrived in France?', 'Bà bao nhiêu tuổi khi đến Pháp?'), ['Fifteen', 'Twenty-five', 'Twenty'], 2, L('Elle avait vingt ans (avoir in the imparfait for age in the past).', 'Elle avait vingt ans (avoir ở imparfait để nói tuổi trong quá khứ).'), { optionsVi: ['Mười lăm', 'Hai mươi lăm', 'Hai mươi'] }),
        dictation('w15d02-l-dict1', 'Nous étions vingt dans la classe.', L('étions: ét- + -ions; vingt with a silent gt.', 'étions: ét- + -ions; vingt có gt câm.')),
      ],
    },
    {
      id: 'w15d02-pron', type: 'pronunciation', skill: 'pronunciation', minutes: { 45: 8, 60: 10 }, outcomes: ['o-hear-imparfait'],
      title: L('Pronunciation: three tenses, three sounds', 'Phát âm: ba thì, ba âm'),
      steps: [
        info('w15d02-p-i1', L('je parle, je parlais, j’ai parlé', 'je parle, je parlais, j’ai parlé'), [
          { t: 'p', text: L('Say them slowly, then faster. Open the mouth a little more for [ɛ] (parlais) than for [e] (parlé).', 'Đọc chậm, rồi nhanh dần. Mở miệng rộng hơn một chút cho [ɛ] (parlais) so với [e] (parlé).') },
          { t: 'say', items: [['je parle', 'ʒə paʁl'], ['je parlais', 'ʒə paʁ.lɛ'], ['j’ai parlé', 'ʒe paʁ.le'], ['nous parlions', 'nu paʁ.ljɔ̃'], ['vous parliez', 'vu paʁ.lje']] },
        ]),
        mcq('w15d02-p-q1', 'pronunciation', 'imparfait', L('Listen. Which tense?', 'Nghe. Thì nào?'), ['present', 'imparfait', 'passé composé'], 1, L('[ʒə]… [ɛ]: je jouais.', '[ʒə]… [ɛ]: je jouais.'), { audio: 'Je jouais dans la cour.', optionsVi: ['hiện tại', 'imparfait', 'passé composé'] }),
        mcq('w15d02-p-q2', 'pronunciation', 'imparfait', L('Listen. Which tense?', 'Nghe. Thì nào?'), ['present', 'imparfait', 'passé composé'], 2, L('[ʒe] at the start: j’ai joué.', '[ʒe] ở đầu: j’ai joué.'), { audio: 'J’ai joué dans la cour.', optionsVi: ['hiện tại', 'imparfait', 'passé composé'] }),
        mcq('w15d02-p-q3', 'pronunciation', 'imparfait', L('Listen. Which tense?', 'Nghe. Thì nào?'), ['present', 'imparfait', 'passé composé'], 0, L('No auxiliary, no final vowel: je joue.', 'Không có trợ động từ, không có nguyên âm cuối: je joue.'), { audio: 'Je joue dans la cour.', optionsVi: ['hiện tại', 'imparfait', 'passé composé'] }),
        mcq('w15d02-p-q4', 'pronunciation', 'imparfait', L('Listen. nous jouons (present) or nous jouions (imparfait)?', 'Nghe. nous jouons (hiện tại) hay nous jouions (imparfait)?'), ['nous jouons', 'nous jouions'], 1, L('[ʒu.jɔ̃]: the [j] = imparfait.', '[ʒu.jɔ̃]: âm [j] = imparfait.'), { audio: 'Nous jouions au ballon.' }),
        { id: 'w15d02-p-rep', kind: 'repeat', heading: L('Listen and repeat', 'Nghe và nhắc lại'), items: [
          { fr: 'Quand j’étais petite, je lisais beaucoup.', ipa: 'kɑ̃ ʒe.tɛ pə.tit ʒə li.zɛ bo.ku' }, { fr: 'Nous jouions dans la cour.', ipa: 'nu ʒu.jɔ̃ dɑ̃ la kuʁ' },
          { fr: 'Vous étiez sage ?', ipa: 'vu.z‿e.tje saʒ' }, { fr: 'Ils riaient tout le temps.', ipa: 'il ʁi.jɛ tu l(ə) tɑ̃' }] },
      ],
    },
    {
      id: 'w15d02-produce', type: 'production', skill: 'speaking', minutes: { 45: 5, 60: 7 }, outcomes: ['o-understand-memories'],
      title: L('Speaking and writing: your school days', 'Nói và viết: thời đi học của bạn'),
      steps: [
        { id: 'w15d02-s1', kind: 'speak', skill: 'speaking',
          prompt: L('A journalist asks about your primary school. Describe it in two or three sentences (size, teacher, break time).', 'Một nhà báo hỏi về trường tiểu học của bạn. Miêu tả trong hai hoặc ba câu (lớn nhỏ, thầy cô, giờ ra chơi).'),
          question: 'Et vous, votre école primaire, comment c’était ?', reference: 'C’était une grande école en ville. Nous étions quarante dans la classe ! À la récré, nous jouions au badminton.' },
        { id: 'w15d02-w1', kind: 'write', skill: 'writing', optional45: true,
          prompt: L('Write two sentences: were you a well-behaved child? What silly things did you do?', 'Viết hai câu: hồi nhỏ bạn có ngoan không? Bạn đã hay nghịch dại những gì?'),
          model: 'Je n’étais pas toujours sage. Je mangeais les bonbons de ma sœur et je dessinais sur les murs !',
          hints: [{ re: '(?<![a-zà-ÿœ])(?!(mais|jamais|français|anglais|vrais|frais)(?![a-zà-ÿœ]))[a-zéèêâîôç]+(ais|ait|ions|iez|aient)(?![a-zà-ÿœ])', label: L('The imparfait.', 'Đã có imparfait.'), miss: L('Use the imparfait for habits: je faisais…', 'Dùng imparfait cho thói quen: je faisais…') }],
          checklist: [L('Imparfait for habits and descriptions.', 'Imparfait cho thói quen và miêu tả.'), L('sage agrees? No: sage is the same for a boy or a girl.', 'sage có hòa hợp không? Không: sage giống nhau cho nam và nữ.')] },
      ],
    },
    {
      id: 'w15d02-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 5, 60: 7 }, outcomes: ['o-hear-imparfait'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        mcq('w15d02-c1', 'listening', 'imparfait', L('Listen. Which tense?', 'Nghe. Thì nào?'), ['imparfait', 'passé composé'], 0, L('il aidait: no auxiliary → imparfait.', 'il aidait: không có trợ động từ → imparfait.'), { audio: 'Il aidait son père.', optionsVi: ['imparfait', 'passé composé'] }),
        text('w15d02-c2', 'grammar', 'imparfait', L('Translate: “She was twenty.” (in the past)', 'Dịch: “Lúc đó cô ấy hai mươi tuổi.”'), ['Elle avait vingt ans.', 'Elle avait 20 ans.'], L('Age in the past: avoir in the imparfait.', 'Tuổi trong quá khứ: avoir ở imparfait.')),
        order('w15d02-c3', 'grammar', 'imparfait', L('Put the words in order: “We used to play marbles in the playground.”', 'Sắp xếp các từ: “Chúng tôi hay chơi bi trong sân.”'),
          ['Nous', 'jouions', 'aux', 'billes', 'dans', 'la', 'cour'], L('Nous jouions aux billes dans la cour.', 'Nous jouions aux billes dans la cour.'), ['cour', 'jouions', 'Nous', 'la', 'aux', 'dans', 'billes'], { alts: [['Dans', 'la', 'cour', 'nous', 'jouions', 'aux', 'billes']] }),
      ],
    },
  ],
};

day.provenance.created = '2026-11-30';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-11-30', by: 'Claude (AI acting as French teacher) + automated QA', notes: "Answers rebalanced (64% in one slot). Checked: nous riions (double i), [ʒə]…[ɛ] vs [ʒe] for imparfait vs passé composé, the advice to rely on the auxiliary because many speakers merge [e] / [ɛ], Wednesday off school in France from 1972 (M. Garnier’s 1970s schooling), Bastien’s grandmother’s age (20 in 1975) fits “elderly, active”." };

require('./_culture')(day);
module.exports = day;
