// Week 32 · Day 3 — Reading: a feature on the fête de la musique; sections of a paper. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-quotidien', fr: 'quotidien', pos: 'noun', gender: 'm', article: 'le', plural: 'quotidiens', ipa: 'kɔ.ti.djɛ̃', en: 'daily paper', vi: 'nhật báo',
    ex: { fr: 'Un quotidien sort tous les jours — c’est son nom !', en: 'A daily comes out every day — hence its name!', vi: 'Nhật báo ra hằng ngày — đúng như tên gọi!' }, note: L('Also an adjective: la vie quotidienne = daily life.', 'Cũng là tính từ: la vie quotidienne = đời sống hằng ngày.') },
  { id: 'v-rubrique', fr: 'rubrique', pos: 'noun', gender: 'f', article: 'la', plural: 'rubriques', ipa: 'ʁy.bʁik', en: 'section, column', vi: 'chuyên mục',
    ex: { fr: 'La rubrique culture est en page quatre.', en: 'The culture section is on page four.', vi: 'Chuyên mục văn hóa ở trang bốn.' }, note: null },
  { id: 'v-avoir-lieu', fr: 'avoir lieu', pos: 'phrase', ipa: 'a.vwaʁ ljø', en: 'to take place', vi: 'diễn ra',
    ex: { fr: 'La fête aura lieu le 21 juin, partout en ville.', en: 'The festival will take place on 21 June, all over town.', vi: 'Lễ hội sẽ diễn ra ngày 21 tháng sáu, khắp thành phố.' }, note: L('avoir + lieu (week 23: le lieu) — the events verb of every programme.', 'avoir + lieu (tuần 23: le lieu) — động từ sự kiện của mọi chương trình.') },
  { id: 'v-musicien', fr: 'musicien / musicienne', pos: 'noun', gender: 'm', article: 'le', plural: 'musiciens', ipa: 'my.zi.sjɛ̃', en: 'musician', vi: 'nhạc công',
    ex: { fr: 'Le 21 juin, tous les musiciens jouent dehors.', en: 'On 21 June, all the musicians play outside.', vi: 'Ngày 21 tháng sáu, mọi nhạc công chơi nhạc ngoài trời.' }, note: L('You met it in Mei’s story (week 26) — now it is yours.', 'Bạn đã gặp từ này trong truyện của Mei (tuần 26) — giờ nó là của bạn.') },
];

const day = {
  ...meta(32, 3, 'b1', L('Page four, culture: reading a feature', 'Trang bốn, mục văn hóa: đọc một bài phóng sự')),
  prerequisites: ['fr-b1-w32-d02'],
  outcomes: [
    { id: 'o-read-feature', ...L('Read a cultural feature from a daily: sections, facts, sources and quotes together.', 'Đọc một bài văn hóa trên nhật báo: chuyên mục, sự kiện, nguồn và trích dẫn cùng nhau.') },
    { id: 'o-navigate-paper', ...L('Find your way in a paper by its sections (rubriques).', 'Định vị trong một tờ báo theo các chuyên mục (rubriques).') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w32d03-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 6, 60: 8 }, outcomes: ['o-navigate-paper'],
      title: L('New words: inside the paper', 'Từ mới: bên trong tờ báo'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w32d03-v-match', 'vocabulary', 'media', L('Match each word with its meaning.', 'Nối mỗi từ với nghĩa của nó.'),
          [['le quotidien', L('the daily paper', 'nhật báo')], ['la rubrique', L('the section', 'chuyên mục')], ['avoir lieu', L('to take place', 'diễn ra')], ['le musicien', L('the musician', 'nhạc công')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w32d03-v-e1', 'vocabulary', 'media', L('Un journal qui sort tous les jours est un…', 'Tờ báo ra hằng ngày là một…'), ['bulletin', 'quotidien', 'reportage'], 1, L('le quotidien — daily by name.', 'nhật báo — hằng ngày như tên gọi.')),
      ],
    },
    {
      id: 'w32d03-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 8, 60: 10 }, outcomes: ['o-navigate-paper'],
      title: L('Grammar: a map of the paper', 'Ngữ pháp: bản đồ của tờ báo'),
      grammarTopic: { id: 'g-paper-map', level: 'b1', title: L('Sections and the feature’s anatomy', 'Các chuyên mục và cấu trúc một bài báo') },
      steps: [
        info('w32d03-g-i1', L('Rubriques, then anatomy', 'Chuyên mục, rồi đến cấu trúc'), [
          { t: 'p', text: L('A paper is a house with rooms: la une (front), actualité du quartier, culture, sports, le courrier des lecteurs (you lived there in week 27!). Inside a feature, the order is fixed: the title → the first paragraph answers who-what-when-where → then details and quotes → the last line opens a door (a date, a question).', 'Tờ báo là một ngôi nhà có nhiều phòng: la une (trang nhất), thời sự khu phố, văn hóa, thể thao, mục thư bạn đọc (bạn đã sống ở đó tuần 27!). Bên trong một bài báo, trật tự cố định: tít → đoạn đầu trả lời ai-gì-khi nào-ở đâu → rồi chi tiết và trích dẫn → câu cuối mở một cánh cửa (một ngày hẹn, một câu hỏi).') },
          { t: 'tip', text: L('Exam trick: the first paragraph of a feature is nearly a résumé already. Tomorrow we write them.', 'Mẹo thi: đoạn đầu của một bài báo gần như đã là một bản tóm tắt. Ngày mai chúng ta sẽ viết chúng.') },
        ]),
        mcq('w32d03-g-e1', 'grammar', 'media', L('Le courrier des lecteurs est…', 'Mục thư bạn đọc là…'), ['une rubrique', 'un quotidien', 'une source'], 0, L('A room in the paper’s house.', 'Một căn phòng trong ngôi nhà của tờ báo.')),
        mcq('w32d03-g-e2', 'grammar', 'media', L('Qui-quoi-quand-où : on trouve ces réponses…', 'Ai-gì-khi nào-ở đâu: ta tìm thấy các câu trả lời này…'), ['dans la une seulement', 'dans la météo', 'dans le premier paragraphe'], 2, L('The feature’s anatomy: facts first.', 'Cấu trúc bài báo: sự kiện trước.'), { optionsVi: ['chỉ trên trang nhất', 'trong mục thời tiết', 'trong đoạn đầu tiên'] }),
        text('w32d03-g-e3', 'grammar', 'media', L('Complete: Un article sur un concert est dans la rubrique ___.', 'Hoàn thành: Bài viết về một buổi hòa nhạc nằm trong chuyên mục ___.'), ['culture'], L('Culture: music, books, stories.', 'Văn hóa: âm nhạc, sách, những câu chuyện.'), { frame: 'Un article sur un concert est dans la rubrique ___.' }),
        mcq('w32d03-g-e4', 'grammar', 'media', L('La dernière ligne d’un bon article…', 'Dòng cuối của một bài báo hay…'), ['répète le titre', 'ouvre une porte : une date, une question', 'donne la météo'], 1, L('…like “rendez-vous le 21 juin”.', '…như “hẹn gặp ngày 21 tháng sáu”.'), { optionsVi: ['lặp lại tít', 'mở một cánh cửa: một ngày hẹn, một câu hỏi', 'đưa tin thời tiết'] }),
      ],
    },
    {
      id: 'w32d03-read', type: 'reading', skill: 'reading', minutes: { 45: 18, 60: 24 }, outcomes: ['o-read-feature'],
      title: L('Reading: the feature and the brief', 'Đọc: bài phóng sự và tin vắn'),
      steps: [
        { id: 'w32d03-r-text1', kind: 'reading', heading: L('« Le 21 juin, la musique descend dans la rue » — rubrique culture', '« Ngày 21 tháng sáu, âm nhạc xuống phố » — chuyên mục văn hóa'), words: 131, origin: 'original',
          intro: L('The Petit Journal explains the fête de la musique to its readers — facts, sources, quotes: the full anatomy.', 'Tờ Petit Journal giải thích lễ hội âm nhạc cho độc giả — sự kiện, nguồn, trích dẫn: cấu trúc đầy đủ.'),
          paras: [
            'Le lundi 21 juin, comme chaque année depuis 1982, la fête de la musique aura lieu dans toute la France. Le principe n’a pas changé : des concerts gratuits, partout, pour tous — et chacun peut jouer, du grand musicien au débutant.',
            'Créée en 1982 par le ministère de la Culture, la fête a choisi le 21 juin, le jour le plus long de l’année. Aujourd’hui, des dizaines de pays la célèbrent.',
            'Dans notre quartier, la place du marché sera la grande scène. D’après la mairie, les concerts commenceront à 18 heures. Et à 21 heures, moment très attendu : les trois histoires du concours de la médiathèque, lues par leurs auteurs.',
            '« La musique ouvre la soirée, les histoires ouvrent les cœurs », déclare la bibliothécaire. Rendez-vous le 21 juin — et d’ici là, samedi, les trois noms.'],
          annotations: {
            'a-principe': { fr: 'le principe', en: 'the principle, the idea', vi: 'nguyên tắc, ý tưởng', note: null },
            'a-dizaines': { fr: 'des dizaines de', en: 'dozens of (literally: tens of)', vi: 'hàng chục', note: null },
            'a-debutant': { fr: 'le débutant / la débutante', en: 'the beginner', vi: 'người mới bắt đầu', note: null },
            'a-ministere': { fr: 'le ministère de la Culture', en: 'the Ministry of Culture', vi: 'Bộ Văn hóa', note: null },
            'a-scene': { fr: 'la scène', en: 'the stage', vi: 'sân khấu', note: null },
            'a-auteur': { fr: 'l’auteur / l’autrice', en: 'the author', vi: 'tác giả', note: null },
            'a-celebrer': { fr: 'célébrer', en: 'to celebrate (like fêter)', vi: 'kỷ niệm, tổ chức mừng (như fêter)', note: null } } },
        mcq('w32d03-r-q1', 'reading', 'media', L('Since when has the fête de la musique existed?', 'Lễ hội âm nhạc có từ khi nào?'), ['1982', '1992', '2002'], 0, L('comme chaque année depuis 1982.', 'như mỗi năm từ 1982.'), { optionsVi: ['1982', '1992', '2002'] }),
        mcq('w32d03-r-q2', 'reading', 'media', L('What is the principle?', 'Nguyên tắc của lễ hội là gì?'), ['Only professionals', 'Paid concerts in theatres', 'Free concerts, everywhere, for everyone — anyone may play'], 2, L('des concerts gratuits, partout, pour tous.', 'hòa nhạc miễn phí, khắp nơi, cho tất cả.'), { optionsVi: ['Chỉ dành cho chuyên nghiệp', 'Hòa nhạc thu phí trong nhà hát', 'Hòa nhạc miễn phí, khắp nơi, cho mọi người — ai cũng được chơi'] }),
        mcq('w32d03-r-q3', 'reading', 'media', L('Why 21 June?', 'Vì sao lại là 21 tháng sáu?'), ['The librarian’s birthday', 'The longest day of the year', 'The school year ends'], 1, L('le jour le plus long de l’année.', 'ngày dài nhất trong năm.'), { optionsVi: ['Sinh nhật cô thủ thư', 'Ngày dài nhất trong năm', 'Năm học kết thúc'] }),
        mcq('w32d03-r-q4', 'reading', 'media', L('What happens at 21 h on the market square?', 'Lúc 21 giờ ở quảng trường chợ có gì?'), ['The three contest stories, read by their authors', 'The fireworks', 'The market opens'], 0, L('les trois histoires du concours, lues par leurs auteurs.', 'ba câu chuyện của cuộc thi, do chính tác giả đọc.'), { optionsVi: ['Ba câu chuyện của cuộc thi, do tác giả đọc', 'Pháo hoa', 'Chợ mở cửa'] }),
        mcq('w32d03-r-q5', 'reading', 'media', L('« La musique ouvre la soirée, les histoires ouvrent les cœurs » — whose exact words?', '« La musique ouvre la soirée, les histoires ouvrent les cœurs » — lời chính xác của ai?'), ['The mayor’s', 'The journalist’s', 'The librarian’s — quotes + déclare'], 2, L('…déclare la bibliothécaire.', '…déclare la bibliothécaire.'), { optionsVi: ['Của thị trưởng', 'Của nhà báo', 'Của cô thủ thư — ngoặc kép + déclare'] }),
        { id: 'w32d03-r-text2', kind: 'reading', heading: L('En bref — trois petites nouvelles du quartier', 'Tin vắn — ba mẩu tin của khu phố'), words: 62, origin: 'original',
          intro: L('The small-news column: one fact each. Find who-what-when in each.', 'Cột tin vắn: mỗi tin một sự kiện. Tìm ai-gì-khi nào trong từng tin.'),
          paras: [
            'Marché. D’après les marchands, la saison des fraises durera jusqu’à la fin juin. Les cerises, elles, arrivent par paniers entiers.',
            'Médiathèque. Samedi 5 juin, 11 heures : les trois noms du concours « Histoires vraies ». La radio du quartier sera en direct.',
            'Transports. La mairie annonce que la place du marché sera fermée aux voitures le 21 juin, de 17 heures à minuit — place aux musiciens !'],
          annotations: {
            'a-entiers': { fr: 'entier / entière', en: 'whole, entire', vi: 'nguyên cả, trọn', note: null } } },
        mcq('w32d03-r-q6', 'reading', 'media', L('How long will strawberry season last, according to the stallholders?', 'Mùa dâu kéo dài đến khi nào, theo những người bán hàng?'), ['Until Saturday', 'Until the end of June', 'All summer'], 1, L('jusqu’à la fin juin.', 'đến cuối tháng sáu.'), { optionsVi: ['Đến thứ bảy', 'Đến cuối tháng sáu', 'Cả mùa hè'] }),
        mcq('w32d03-r-q7', 'reading', 'media', L('What does the town announce for 21 June?', 'Tòa thị chính thông báo gì cho ngày 21 tháng sáu?'), ['The square closes to cars from 17 h to midnight', 'The market closes all day', 'Free parking'], 0, L('fermée aux voitures… place aux musiciens !', 'đóng với ô tô… nhường chỗ cho các nhạc công!'), { optionsVi: ['Quảng trường cấm ô tô từ 17 giờ đến nửa đêm', 'Chợ đóng cả ngày', 'Đỗ xe miễn phí'] }),
        mcq('w32d03-r-q8', 'reading', 'media', L('Which brief repeats a fact you already know by heart?', 'Tin vắn nào lặp lại một sự kiện bạn đã thuộc lòng?'), ['Marché', 'Transports', 'Médiathèque: Saturday 5 June, 11 h, three names'], 2, L('Your Saturday, confirmed by one more source.', 'Ngày thứ bảy của bạn, được một nguồn nữa xác nhận.'), { optionsVi: ['Chợ', 'Giao thông', 'Thư viện: thứ bảy 5 tháng sáu, 11 giờ, ba cái tên'] }),
      ],
    },
    {
      id: 'w32d03-produce', type: 'production', skill: 'writing', minutes: { 45: 7, 60: 10 }, outcomes: ['o-read-feature'],
      title: L('Writing: your “en bref” column', 'Viết: cột “tin vắn” của bạn'),
      steps: [
        { id: 'w32d03-w1', kind: 'write', skill: 'writing',
          prompt: L('Write three briefs about YOUR life this week (one line each): a topic word, then who-what-when, with one source (d’après…) and one avoir lieu.', 'Viết ba tin vắn về cuộc sống CỦA BẠN tuần này (mỗi tin một dòng): một từ chủ đề, rồi ai-gì-khi nào, với một nguồn (d’après…) và một avoir lieu.'),
          model: 'Cuisine. Dimanche, un grand phở aura lieu dans ma cuisine — invités : mes voisins. Études. D’après mon professeur, mes verbes vont mieux ; l’examen approche. Sport. Le vélo du matin a gagné : vingt minutes par jour, même sous la pluie.',
          hints: [{ re: "(?<![a-zà-ÿœ])(d[’\\x27]après|selon)(?![a-zà-ÿœ])", label: L('A source.', 'Đã có nguồn.'), miss: L('Add one: d’après…', 'Thêm một nguồn: d’après…') },
            { re: "(?<![a-zà-ÿœ])(aura|a|auront) lieu(?![a-zà-ÿœ])", label: L('An avoir lieu.', 'Đã có avoir lieu.'), miss: L('An event: X aura lieu…', 'Một sự kiện: X aura lieu…') }],
          checklist: [L('Three briefs, one fact each.', 'Ba tin vắn, mỗi tin một sự kiện.'), L('Topic word first, like the paper.', 'Từ chủ đề đứng đầu, như trên báo.')] },
      ],
    },
    {
      id: 'w32d03-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 6, 60: 8 }, outcomes: ['o-navigate-paper'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        mcq('w32d03-c1', 'vocabulary', 'media', L('Le 21 juin, du grand musicien au débutant,…', 'Ngày 21 tháng sáu, từ nhạc công lớn đến người mới học,…'), ['seuls les professionnels jouent', 'tout le monde peut jouer', 'on paie les concerts'], 1, L('The principle since 1982.', 'Nguyên tắc từ 1982.'), { optionsVi: ['chỉ dân chuyên nghiệp chơi', 'ai cũng được chơi nhạc', 'phải trả tiền xem'] }),
        text('w32d03-c2', 'grammar', 'media', L('Complete: Les concerts ___ lieu place du marché, à 18 heures.', 'Hoàn thành: Các buổi hòa nhạc ___ diễn ra ở quảng trường chợ, lúc 18 giờ.'), ['auront', 'ont'], L('avoir lieu, in the futur: auront lieu.', 'avoir lieu, ở futur: auront lieu.'), { frame: 'Les concerts ___ lieu place du marché, à 18 heures.' }),
        mcq('w32d03-c3', 'grammar', 'reported-speech', L('Review from week 30: La mairie annonce … la place sera fermée aux voitures.', 'Ôn tuần 30: Tòa thị chính thông báo … quảng trường sẽ cấm ô tô.'), ['que', 'si', 'de'], 0, L('annoncer que + statement.', 'annoncer que + câu kể.')),
      ],
    },
  ],
};

day.provenance.created = '2026-12-01';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-12-01', by: 'Claude (AI acting as French teacher) + automated QA', notes: "Fête de la musique facts verified: created 1982 by the ministère de la Culture, 21 June = longest day, free concerts open to all. des dizaines de annotated (was bare). lues par leurs auteurs kept as glossed participial exposure, not an exercise. Answer positions rebalanced from 100%." };

require('./_culture')(day);
module.exports = day;
