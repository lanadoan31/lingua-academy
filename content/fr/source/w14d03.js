// Week 14 · Day 3 — Life stories: naître, mourir, devenir; reading short biographies. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-naitre', fr: 'naître', pos: 'verb', ipa: 'nɛtʁ', en: 'to be born', vi: 'sinh ra',
    ex: { fr: 'Je suis née à Hanoï.', en: 'I was born in Hanoi.', vi: 'Tôi sinh ra ở Hà Nội.' }, note: L('Almost always in the passé composé with être: je suis né(e). English “I was born” = French je suis né(e).', 'Hầu như luôn dùng passé composé với être: je suis né(e). Tiếng Anh “I was born” = tiếng Pháp je suis né(e).') },
  { id: 'v-mourir', fr: 'mourir', pos: 'verb', ipa: 'mu.ʁiʁ', en: 'to die', vi: 'chết, mất',
    conj: L('je meurs, tu meurs, il/elle/on meurt, nous mourons, vous mourez, ils/elles meurent — passé composé: il est mort, elle est morte', 'je meurs, tu meurs, il/elle/on meurt, nous mourons, vous mourez, ils/elles meurent — passé composé: il est mort, elle est morte'),
    ex: { fr: 'Louis Lumière est mort en 1948.', en: 'Louis Lumière died in 1948.', vi: 'Louis Lumière mất năm 1948.' }, note: L('Here the agreement is heard: mort [mɔʁ], morte [mɔʁt].', 'Ở đây sự hòa hợp nghe được: mort [mɔʁ], morte [mɔʁt].') },
  { id: 'v-devenir', fr: 'devenir', pos: 'verb', ipa: 'də.və.niʁ', en: 'to become', vi: 'trở thành',
    conj: L('like venir: je deviens… ils deviennent — passé composé: je suis devenu(e)', 'giống venir: je deviens… ils deviennent — passé composé: je suis devenu(e)'),
    ex: { fr: 'Il est devenu pilote.', en: 'He became a pilot.', vi: 'Anh ấy đã trở thành phi công.' }, note: L('No article before a job: devenir pilote, devenir médecin (like être médecin, week 2).', 'Không có mạo từ trước nghề nghiệp: devenir pilote, devenir médecin (giống être médecin, tuần 2).') },
  { id: 'v-celebre', fr: 'célèbre', pos: 'adjective', ipa: 'se.lɛbʁ', en: 'famous', vi: 'nổi tiếng',
    ex: { fr: 'Un écrivain célèbre est né à Lyon.', en: 'A famous writer was born in Lyon.', vi: 'Một nhà văn nổi tiếng đã sinh ra ở Lyon.' }, note: L('Same form for masculine and feminine.', 'Giống đực và giống cái cùng một dạng.') },
  { id: 'v-ecrivain', fr: 'écrivain / écrivaine', pos: 'noun', gender: 'm', article: 'l’', plural: 'écrivains', ipa: 'e.kʁi.vɛ̃, e.kʁi.vɛn', en: 'writer', vi: 'nhà văn',
    ex: { fr: 'Saint-Exupéry est un écrivain français.', en: 'Saint-Exupéry is a French writer.', vi: 'Saint-Exupéry là một nhà văn Pháp.' }, note: L('The feminine écrivaine is now common; some people still say une femme écrivain.', 'Dạng giống cái écrivaine hiện nay đã phổ biến; một số người vẫn nói une femme écrivain.') },
  { id: 'v-pilote', fr: 'pilote', pos: 'noun', gender: 'mf', article: 'le', plural: 'pilotes', ipa: 'pi.lɔt', en: 'pilot (le pilote, la pilote)', vi: 'phi công (le pilote, la pilote)',
    ex: { fr: 'Elle est pilote chez Air France.', en: 'She is a pilot with Air France.', vi: 'Cô ấy là phi công của Air France.' }, note: L('le / la pilote: same form for a man or a woman.', 'le / la pilote: nam hay nữ cùng một dạng.') },
  { id: 'v-usine', fr: 'usine', pos: 'noun', gender: 'f', article: 'l’', plural: 'usines', ipa: 'y.zin', en: 'factory', vi: 'nhà máy',
    ex: { fr: 'Mon père travaille dans une usine.', en: 'My father works in a factory.', vi: 'Bố tôi làm việc trong một nhà máy.' }, note: null },
  { id: 'v-inventer', fr: 'inventer', pos: 'verb', ipa: 'ɛ̃.vɑ̃.te', en: 'to invent', vi: 'phát minh',
    ex: { fr: 'Qui a inventé le cinéma ?', en: 'Who invented the cinema?', vi: 'Ai đã phát minh ra điện ảnh?' }, note: L('With avoir: ils ont inventé.', 'Dùng avoir: ils ont inventé.') },
];

const day = {
  ...meta(14, 3, 'a2', L('Life stories: born in Lyon', 'Những cuộc đời: sinh ra ở Lyon')),
  prerequisites: ['fr-a2-w14-d02'],
  outcomes: [
    { id: 'o-bio-verbs', ...L('Use naître, mourir and devenir in the passé composé, with dates and years.', 'Dùng naître, mourir và devenir ở passé composé, với ngày tháng và năm.') },
    { id: 'o-read-bio', ...L('Read short biographies and find dates, places and key events.', 'Đọc tiểu sử ngắn và tìm ngày tháng, nơi chốn và sự kiện chính.') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w14d03-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 6, 60: 8 }, outcomes: ['o-read-bio'],
      title: L('New words: a life story', 'Từ mới: câu chuyện cuộc đời'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w14d03-v-match', 'vocabulary', 'biography', L('Match each word with its meaning.', 'Nối mỗi từ với nghĩa của nó.'),
          [['naître', L('to be born', 'sinh ra')], ['mourir', L('to die', 'chết, mất')], ['devenir', L('to become', 'trở thành')],
           ['célèbre', L('famous', 'nổi tiếng')], ['l’usine', L('the factory', 'nhà máy')], ['inventer', L('to invent', 'phát minh')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w14d03-v-e1', 'vocabulary', 'biography', L('“I was born in Hue.” (a man)', '“Tôi sinh ra ở Huế.” (nam)'), ['J’ai né à Hué.', 'Je suis né à Hué.', 'Je suis née à Hué.'], 1, L('naître uses être: je suis né (a man, no -e).', 'naître dùng être: je suis né (nam, không có -e).')),
      ],
    },
    {
      id: 'w14d03-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 8, 60: 10 }, outcomes: ['o-bio-verbs'],
      title: L('Grammar: life events and dates', 'Ngữ pháp: sự kiện cuộc đời và ngày tháng'),
      grammarTopic: { id: 'g-biography', level: 'a2', title: L('Biographies: naître, mourir, devenir; en + year', 'Tiểu sử: naître, mourir, devenir; en + năm') },
      steps: [
        info('w14d03-g-i1', L('Telling a life', 'Kể về một cuộc đời'), [
          { t: 'objective', text: L('By the end of this lesson you can read and write a short biography: birth, studies, work, important dates.', 'Cuối bài, bạn có thể đọc và viết một tiểu sử ngắn: năm sinh, học tập, công việc, những ngày quan trọng.') },
          { t: 'table', head: [L('Event', 'Sự kiện'), L('French', 'Tiếng Pháp')], rows: [
            [L('birth', 'năm sinh'), 'Il est né en 1900. / Elle est née le 3 mai 1995.'],
            [L('becoming', 'trở thành'), 'Elle est devenue médecin. / Il est devenu célèbre.'],
            [L('moving', 'chuyển đến'), 'En 1870, la famille est venue à Lyon.'],
            [L('actions (avoir)', 'hành động (avoir)'), 'Il a écrit un livre. Ils ont inventé le cinéma.'],
            [L('death', 'qua đời'), 'Il est mort en 1948. / Elle est morte en 2010.']] },
          { t: 'p', text: L('Years: en 1895 (in 1895). Say 1895 as mille huit cent quatre-vingt-quinze; for 2005, deux mille cinq. A full date: le 28 décembre 1895.', 'Năm: en 1895 (vào năm 1895). Đọc 1895 là mille huit cent quatre-vingt-quinze; năm 2005 là deux mille cinq. Ngày tháng đầy đủ: le 28 décembre 1895.') },
          { t: 'tip', text: L('Biographies in books and on websites often use the present (Il naît en 1900…) to make the story lively. In speech and in your own texts, use the passé composé.', 'Tiểu sử trong sách và trên mạng thường dùng thì hiện tại (Il naît en 1900…) để câu chuyện sinh động. Khi nói và khi tự viết, hãy dùng passé composé.') },
          { t: 'mistakes', rows: [
            ['J’ai né en 2001.', 'Je suis né(e) en 2001.', L('naître: être.', 'naître: être.')],
            ['Elle est devenue une médecin.', 'Elle est devenue médecin.', L('No article before a job.', 'Không có mạo từ trước nghề nghiệp.')],
            ['Il est mort dans 1948.', 'Il est mort en 1948.', L('en + year.', 'en + năm.')]] },
        ]),
        mcq('w14d03-g-e1', 'grammar', 'biography', L('Ma grand-mère … née en 1950.', 'Ma grand-mère … née en 1950.'), ['a', 'est', 'es'], 1, L('naître: être → elle est née.', 'naître: être → elle est née.')),
        text('w14d03-g-e2', 'grammar', 'biography', L('Complete with devenir: Sofia ___ infirmière en 2022.', 'Hoàn thành với devenir: Sofia ___ infirmière en 2022.'), ['est devenue'], L('être + devenu + e.', 'être + devenu + e.'), { frame: 'Sofia ___ infirmière en 2022.' }),
        mcq('w14d03-g-e3', 'grammar', 'biography', L('Ils … inventé le cinématographe en 1895.', 'Ils … inventé le cinématographe en 1895.'), ['sont', 'ont', 'est'], 1, L('inventer: avoir.', 'inventer: avoir.')),
        text('w14d03-g-e4', 'grammar', 'biography', L('Complete: Saint-Exupéry est né ___ 1900.', 'Hoàn thành: Saint-Exupéry est né ___ 1900.'), ['en'], L('en + year.', 'en + năm.'), { frame: 'Saint-Exupéry est né ___ 1900.' }),
        mcq('w14d03-g-e5', 'grammar', 'biography', L('Elle est … en 2010. (mourir)', 'Elle est … en 2010. (mourir)'), ['mort', 'morte', 'morts'], 1, L('mourir → mort; feminine: morte.', 'mourir → mort; giống cái: morte.')),
      ],
    },
    {
      id: 'w14d03-read', type: 'reading', skill: 'reading', minutes: { 45: 18, 60: 24 }, outcomes: ['o-read-bio', 'o-bio-verbs'],
      title: L('Reading: three lives', 'Đọc: ba cuộc đời'),
      steps: [
        info('w14d03-r-i1', L('Reading strategy: make a timeline', 'Chiến lược đọc: vẽ dòng thời gian'), [
          { t: 'p', text: L('In a biography, look for the years and dates first, then the verb next to each one. Write a little timeline in your head: 1862 → born, 1895 → invented…', 'Trong tiểu sử, hãy tìm năm và ngày tháng trước, rồi đến động từ đi kèm. Hình dung một dòng thời gian nhỏ: 1862 → sinh ra, 1895 → phát minh…') },
        ]),
        { id: 'w14d03-r-t1', kind: 'reading', heading: L('Les frères Lumière', 'Les frères Lumière'), words: 87, origin: 'original',
          paras: [
            'Auguste Lumière est né en 1862 et son frère Louis est né en 1864, à Besançon. En 1870, la famille est venue à Lyon. Les deux frères ont travaillé dans l’usine de photographie de leur père.',
            'En 1895, ils ont inventé le {{cinématographe|a-cinema}}. Leur premier film s’appelle « La Sortie de l’usine Lumière à Lyon ». Le 28 décembre 1895, à Paris, ils ont montré leurs films au public pour la première fois.',
            'Louis est mort en 1948 et Auguste en 1954. Aujourd’hui, à Lyon, l’Institut Lumière est un musée du cinéma.'],
          annotations: {
            'a-cinema': { fr: 'le cinématographe', en: 'a machine that films and projects moving pictures', vi: 'máy quay và chiếu phim', note: L('montrer = to show; le public = the audience.', 'montrer = cho xem; le public = khán giả.') } } },
        mcq('w14d03-r-q1', 'reading', 'biography', L('Where were the Lumière brothers born?', 'Anh em nhà Lumière sinh ra ở đâu?'), ['In Lyon', 'In Paris', 'In Besançon'], 2, L('à Besançon.', 'à Besançon.'), { optionsVi: ['Ở Lyon', 'Ở Paris', 'Ở Besançon'] }),
        mcq('w14d03-r-q2', 'reading', 'biography', L('What does their first film show?', 'Bộ phim đầu tiên của họ có nội dung gì?'), ['People leaving their factory in Lyon', 'A train in Paris', 'Their family'], 0, L('« La Sortie de l’usine Lumière à Lyon » (la sortie = the exit, the way out).', '« La Sortie de l’usine Lumière à Lyon » (la sortie = lối ra, lúc ra về).'), { optionsVi: ['Người ra khỏi nhà máy của họ ở Lyon', 'Một chuyến tàu ở Paris', 'Gia đình họ'] }),
        mcq('w14d03-r-q3', 'reading', 'dates', L('When did the public first see their films?', 'Công chúng lần đầu xem phim của họ khi nào?'), ['In 1870', 'On 28 December 1895', 'In 1948'], 1, L('Le 28 décembre 1895, à Paris.', 'Le 28 décembre 1895, à Paris.'), { optionsVi: ['Năm 1870', 'Ngày 28 tháng mười hai năm 1895', 'Năm 1948'] }),
        { id: 'w14d03-r-t2', kind: 'reading', heading: L('Antoine de Saint-Exupéry', 'Antoine de Saint-Exupéry'), words: 69, origin: 'original',
          paras: [
            'Antoine de Saint-Exupéry est né à Lyon en 1900. Il a adoré les avions et il est devenu pilote. Il a aussi écrit des livres sur ses voyages.',
            'En 1943, il a publié « Le Petit Prince », aujourd’hui un des livres {{les plus lus|a-pluslus}} du monde. En juillet 1944, il est parti en avion pour une mission et il n’est jamais rentré.',
            'Depuis 2000, l’aéroport de Lyon porte son nom : Lyon-Saint-Exupéry.'],
          annotations: {
            'a-pluslus': { fr: 'les plus lus', en: 'the most read (week 18: comparisons)', vi: 'được đọc nhiều nhất (tuần 18: so sánh)', note: L('porter son nom = to bear his name. une mission = a mission (here: a military flight).', 'porter son nom = mang tên ông. une mission = nhiệm vụ (ở đây: một chuyến bay quân sự).') } } },
        mcq('w14d03-r-q4', 'reading', 'biography', L('What did Saint-Exupéry become?', 'Saint-Exupéry đã trở thành gì?'), ['A pilot and a writer', 'A teacher', 'An engineer'], 0, L('il est devenu pilote… il a aussi écrit des livres.', 'il est devenu pilote… il a aussi écrit des livres.'), { optionsVi: ['Phi công và nhà văn', 'Giáo viên', 'Kỹ sư'] }),
        mcq('w14d03-r-q5', 'reading', 'biography', L('What happened in July 1944?', 'Chuyện gì đã xảy ra vào tháng bảy năm 1944?'), ['He published Le Petit Prince', 'He left on a flight and never came back', 'He came back to Lyon'], 1, L('il est parti en avion… et il n’est jamais rentré.', 'il est parti en avion… et il n’est jamais rentré.'), { optionsVi: ['Ông xuất bản Le Petit Prince', 'Ông bay đi làm nhiệm vụ và không bao giờ trở về', 'Ông trở về Lyon'] }),
        { id: 'w14d03-r-t3', kind: 'reading', heading: L('Le blog de la classe : votre professeure', 'Le blog de la classe : votre professeure'), words: 65, origin: 'original',
          paras: [
            'Je m’appelle Claire Dubois. Je suis née à Bordeaux. J’ai étudié l’anglais et l’espagnol à l’université, et ensuite, je suis partie un an à Séville. Là-bas, j’ai {{découvert le plaisir d’enseigner|a-enseigner}}.',
            'Je suis venue à Lyon il y a dix ans, et je suis devenue professeure de français pour adultes. Et vous, où est-ce que vous êtes nés ?'],
          annotations: {
            'a-enseigner': { fr: 'découvrir (découvert) le plaisir d’enseigner', en: 'to discover (discovered) the pleasure of teaching', vi: 'khám phá (đã khám phá) niềm vui dạy học', note: L('là-bas = over there.', 'là-bas = ở đó, ở bên ấy.') } } },
        mcq('w14d03-r-q6', 'reading', 'biography', L('Where did Mme Dubois spend a year?', 'Cô Dubois đã sống một năm ở đâu?'), ['In Bordeaux', 'In Lyon', 'In Seville'], 2, L('je suis partie un an à Séville.', 'je suis partie un an à Séville.'), { optionsVi: ['Ở Bordeaux', 'Ở Lyon', 'Ở Seville'] }),
        mcq('w14d03-r-q7', 'reading', 'past-time', L('When did she come to Lyon?', 'Cô ấy đến Lyon khi nào?'), ['Ten years ago', 'One year ago', 'In 2000'], 0, L('il y a dix ans = ten years ago.', 'il y a dix ans = cách đây mười năm.'), { optionsVi: ['Cách đây mười năm', 'Cách đây một năm', 'Năm 2000'] }),
      ],
    },
    {
      id: 'w14d03-write', type: 'production', skill: 'writing', minutes: { 45: 7, 60: 10 }, outcomes: ['o-bio-verbs'],
      title: L('Writing: a short biography', 'Viết: một tiểu sử ngắn'),
      steps: [
        { id: 'w14d03-w1', kind: 'write', skill: 'writing',
          prompt: L('Write a short biography (40–60 words) of someone in your family or a person you admire: birth (place, year), studies or work, a move, one important event.', 'Viết một tiểu sử ngắn (40–60 từ) về một người trong gia đình bạn hoặc một người bạn ngưỡng mộ: năm sinh, nơi sinh, học tập hoặc công việc, một lần chuyển chỗ ở, một sự kiện quan trọng.'),
          model: 'Ma mère est née à Hanoï en 1976. Elle a étudié les mathématiques à l’université et elle est devenue professeure. En 2003, elle est partie un an à Hô Chi Minh-Ville pour travailler. Elle est rentrée à Hanoï en 2004 et elle a rencontré mon père. Je suis née en 2007.',
          hints: [{ re: '(?<![a-zà-ÿœ])(né|née|nés|nées)(?![a-zà-ÿœ])', label: L('A birth with né(e).', 'Đã có năm sinh với né(e).'), miss: L('Say when and where they were born: il / elle est né(e)…', 'Nói người đó sinh ra khi nào và ở đâu: il / elle est né(e)…') },
            { re: '(?<![a-zà-ÿœ])en (1[0-9]{3}|20[0-9]{2})(?![0-9])', label: L('A year with en.', 'Đã có năm với en.'), miss: L('Add a year: en 1976…', 'Thêm năm: en 1976…') },
            { re: '(?<![a-zà-ÿœ])(ai|as|a|avons|avez|ont) [a-zéèêâîôç]+(é|i|u|t|s)(?![a-zà-ÿœ])', label: L('A verb with avoir.', 'Đã có động từ với avoir.'), miss: L('Add an action with avoir: elle a étudié…', 'Thêm một hành động với avoir: elle a étudié…') }],
          checklist: [L('être for né, devenu, parti, venu, rentré, mort — with agreement.', 'être cho né, devenu, parti, venu, rentré, mort — có hòa hợp.'), L('No article before a job: elle est devenue professeure.', 'Không có mạo từ trước nghề nghiệp: elle est devenue professeure.'), L('en + year.', 'en + năm.')] },
      ],
    },
    {
      id: 'w14d03-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 6, 60: 8 }, outcomes: ['o-bio-verbs'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        match('w14d03-c1', 'grammar', 'biography', L('Match each infinitive with its participle.', 'Nối mỗi động từ nguyên mẫu với phân từ của nó.'),
          [['naître', L('né', 'né')], ['mourir', L('mort', 'mort')], ['devenir', L('devenu', 'devenu')], ['écrire', L('écrit', 'écrit')], ['inventer', L('inventé', 'inventé')]],
          L('naître, mourir, devenir: être. écrire, inventer: avoir.', 'naître, mourir, devenir: être. écrire, inventer: avoir.')),
        text('w14d03-c2', 'grammar', 'biography', L('Translate (the speaker is a woman): “I was born in 2005.”', 'Dịch (người nói là nữ): “Tôi sinh năm 2005.”'), ['Je suis née en 2005.'], L('Je suis née en 2005.', 'Je suis née en 2005.')),
        mcq('w14d03-c3', 'grammar', 'biography', L('Ma mère est … professeure en 2000.', 'Ma mère est … professeure en 2000.'), ['devenue', 'devenu', 'devenus'], 0, L('ma mère (f): devenue.', 'ma mère (giống cái): devenue.')),
      ],
    },
  ],
};

day.provenance.created = '2026-11-30';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-11-30', by: 'Claude (AI acting as French teacher) + automated QA', notes: "A distractor was not a real word (mourie); replaced. A distractor in the imparfait (j’étais né) replaced by a gender error. An ambiguous item (devenu + article) replaced. Untaught words annotated (les plus lus, découvert, enseigner). A model biography sent Linh’s mother to Paris for a year (an unlikely new fact); now Hô Chi Minh-Ville. Facts checked: Auguste (1862) and Louis (1864) Lumière born in Besançon, family in Lyon from 1870, cinématographe 1895, first public screening in Paris on 28 December 1895, deaths 1948 and 1954, Institut Lumière; Saint-Exupéry born in Lyon in 1900, Le Petit Prince 1943, lost on a flight in July 1944, airport named after him in 2000." };

require('./_culture')(day);
module.exports = day;
