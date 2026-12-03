// Week 32 · Day 5 — Speaking: the press review game; the eve of results day. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-citer', fr: 'citer', pos: 'verb', ipa: 'si.te', en: 'to quote', vi: 'trích dẫn',
    ex: { fr: 'Cite ta source, toujours !', en: 'Quote your source, always!', vi: 'Luôn trích nguồn của bạn!' }, note: null },
  { id: 'v-citation', fr: 'citation', pos: 'noun', gender: 'f', article: 'la', plural: 'citations', ipa: 'si.ta.sjɔ̃', en: 'quotation', vi: 'câu trích dẫn',
    ex: { fr: 'Une bonne citation réveille toute la classe.', en: 'A good quotation wakes up the whole class.', vi: 'Một câu trích hay đánh thức cả lớp.' }, note: null },
  { id: 'v-revue-de-presse', fr: 'la revue de presse', pos: 'phrase', ipa: 'la ʁə.vy də pʁɛs', en: 'the press review', vi: 'điểm báo',
    ex: { fr: 'Chaque matin, la radio fait sa revue de presse.', en: 'Every morning the radio does its press review.', vi: 'Mỗi sáng, đài làm mục điểm báo.' }, note: L('la presse = the press, the papers.', 'la presse = báo chí.') },
];

const day = {
  ...meta(32, 5, 'b1', L('Thirty seconds, one story: the press review', 'Ba mươi giây, một câu chuyện: điểm báo')),
  prerequisites: ['fr-b1-w32-d04'],
  outcomes: [
    { id: 'o-present-news', ...L('Present a piece of news aloud in thirty seconds: topic, facts, one quotation, the door.', 'Trình bày một tin tức trong ba mươi giây: chủ đề, sự kiện, một trích dẫn, cánh cửa mở.') },
    { id: 'o-oral-calm', ...L('Keep the week-26 speaking tools working under exam-style pressure.', 'Giữ các công cụ nói của tuần 26 hoạt động dưới áp lực kiểu thi cử.') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w32d05-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 5, 60: 7 }, outcomes: ['o-present-news'],
      title: L('New words: the presenter’s pocket', 'Từ mới: túi áo của người dẫn'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w32d05-v-match', 'vocabulary', 'media', L('Match each word with its meaning.', 'Nối mỗi từ với nghĩa của nó.'),
          [['citer', L('to quote', 'trích dẫn')], ['la citation', L('the quotation', 'câu trích')], ['la revue de presse', L('the press review', 'điểm báo')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w32d05-v-e1', 'vocabulary', 'media', L('« La musique ouvre la soirée, les histoires ouvrent les cœurs » est une…', '« La musique ouvre la soirée, les histoires ouvrent les cœurs » là một…'), ['citation', 'rubrique', 'source'], 0, L('A quotation — with its quotes.', 'Một câu trích — với ngoặc kép của nó.')),
      ],
    },
    {
      id: 'w32d05-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 8, 60: 11 }, outcomes: ['o-present-news'],
      title: L('Grammar: the thirty-second recipe', 'Ngữ pháp: công thức ba mươi giây'),
      grammarTopic: { id: 'g-press-review', level: 'b1', title: L('Presenting news orally: the press-review recipe', 'Trình bày tin tức bằng lời: công thức điểm báo') },
      steps: [
        info('w32d05-g-i1', L('Four sentences, out loud', 'Bốn câu, thành tiếng'), [
          { t: 'table', head: [L('Second', 'Giây'), L('Say', 'Hãy nói')], rows: [
            ['0–5', L('« Dans le journal aujourd’hui : … » — the topic', '« Dans le journal aujourd’hui : … » — chủ đề')],
            ['5–15', L('the facts: who, what, when, where', 'sự kiện: ai, gì, khi nào, ở đâu')],
            ['15–25', L('« Je cite : … » — one quotation, slowly', '« Je cite : … » — một câu trích, đọc chậm')],
            ['25–30', L('« En bref : … » — the door, then stop', '« En bref : … » — cánh cửa, rồi dừng lại')]] },
          { t: 'tip', text: L('Say the quotation SLOWER than the rest — quotes love air. And week 26 still protects you: a blank? « Comment dire… c’est une chose qui… » and carry on.', 'Đọc câu trích CHẬM hơn phần còn lại — trích dẫn thích khoảng thở. Và tuần 26 vẫn bảo vệ bạn: quên từ? « Comment dire… c’est une chose qui… » rồi nói tiếp.') },
        ]),
        mcq('w32d05-g-e1', 'grammar', 'media', L('Dans la recette, la citation arrive…', 'Trong công thức, câu trích xuất hiện…'), ['jamais', 'avant le sujet', 'après les faits, lentement'], 2, L('Facts first, then the voice of a source.', 'Sự kiện trước, rồi đến giọng nói của nguồn.'), { optionsVi: ['không bao giờ', 'trước chủ đề', 'sau phần sự kiện, đọc chậm'] }),
        mcq('w32d05-g-e2', 'grammar', 'media', L('Pour commencer une revue de presse :', 'Để mở đầu một mục điểm báo:'), ['En bref, au revoir !', 'Dans le journal aujourd’hui : …', 'Je ne sais pas.'], 1, L('Topic first.', 'Chủ đề trước.')),
        text('w32d05-g-e3', 'grammar', 'media', L('Complete: Je ___ la bibliothécaire : « Les histoires aiment les oreilles. »', 'Hoàn thành: Tôi ___ cô thủ thư: « Les histoires aiment les oreilles. »'), ['cite'], L('citer + the quotation.', 'citer + câu trích.'), { frame: 'Je ___ la bibliothécaire : « Les histoires aiment les oreilles. »' }),
        mcq('w32d05-g-e4', 'grammar', 'media', L('Le trou de mémoire pendant la revue de presse ? (semaine 26 !)', 'Quên từ giữa lúc điểm báo? (tuần 26!)'), ['« Comment dire… c’est une chose qui… »', 'On arrête tout.', 'On parle anglais.'], 0, L('Describe and carry on — the repair kit.', 'Miêu tả rồi nói tiếp — bộ đồ sửa chữa.')),
      ],
    },
    {
      id: 'w32d05-pron', type: 'pronunciation', skill: 'pronunciation', minutes: { 45: 7, 60: 9 }, outcomes: ['o-present-news'],
      title: L('Pronunciation: quotation air', 'Phát âm: khoảng thở của câu trích'),
      steps: [
        info('w32d05-p-i1', L('Open the quotes with your voice', 'Mở ngoặc kép bằng giọng nói'), [
          { t: 'p', text: L('Before a quotation, a tiny pause; during it, slower and a touch lower; after it, back to speed. Practise: D’après la mairie — les concerts commencent à 18 heures. Je cite : « … place aux musiciens. » Fin de citation, on continue !', 'Trước câu trích, một khoảng ngừng nhỏ; trong câu trích, chậm hơn và trầm hơn một chút; sau đó, trở lại tốc độ cũ. Luyện: D’après la mairie — les concerts commencent à 18 heures. Je cite : « … place aux musiciens. » Hết trích dẫn, nói tiếp!') },
        ]),
        mcq('w32d05-p-e1', 'pronunciation', 'media', L('Listen. Where is the quotation?', 'Nghe. Câu trích ở đâu?'), ['There is none', 'The fast beginning', 'The slow middle part'], 2, L('Slower + lower = the quotes.', 'Chậm hơn + trầm hơn = phần trong ngoặc kép.'), { audio: 'La bibliothécaire déclare… « les histoires aiment les oreilles »… et le journal confirme la date.', optionsVi: ['Không có', 'Đoạn đầu nhanh', 'Đoạn giữa chậm rãi'] }),
        mcq('w32d05-p-e2', 'pronunciation', 'media', L('Listen. Which closing do you hear?', 'Nghe. Bạn nghe thấy câu kết nào?'), ['En bref : c’est fini pour toujours.', 'En bref : rendez-vous samedi.'], 1, L('The door stays open: samedi.', 'Cánh cửa vẫn mở: thứ bảy.'), { audio: 'En bref : rendez-vous samedi, à onze heures.' }),
        mcq('w32d05-p-e3', 'pronunciation', 'media', L('Listen. Is the speaker rushing the quote?', 'Nghe. Người nói có đọc vội câu trích không?'), ['No — pause, then slow', 'Yes — same speed everywhere'], 0, L('Quotes love air.', 'Trích dẫn thích khoảng thở.'), { audio: 'Je cite… « La musique ouvre la soirée. »', optionsVi: ['Không — ngừng, rồi chậm rãi', 'Có — đều một tốc độ'] }),
        dictation('w32d05-p-dict1', 'Je cite la bibliothécaire : « Les histoires aiment les oreilles. »', L('A quotation inside a dictation — two voices, one line.', 'Một câu trích trong bài chính tả — hai giọng nói, một dòng.')),
      ],
    },
    {
      id: 'w32d05-speak', type: 'speaking', skill: 'speaking', minutes: { 45: 19, 60: 25 }, outcomes: ['o-present-news', 'o-oral-calm'],
      title: L('Speaking: the eve of the names', 'Nói: đêm trước ngày công bố'),
      steps: [
        { id: 'w32d05-l-d1', kind: 'dialogue', heading: L('La revue de presse du vendredi soir', 'Mục điểm báo tối thứ sáu'), context: L('Friday 4 June, at the café. To tame the nerves, Léa invents one more game: everyone presents one piece of news, press-review style.', 'Thứ sáu, ngày 4 tháng sáu, ở quán cà phê. Để thuần hóa nỗi bồn chồn, Léa nghĩ ra thêm một trò chơi: mỗi người trình bày một tin, theo kiểu điểm báo.'), lines: [
          { sp: 'Léa', fr: 'Jeu du soir : la revue de presse ! Trente secondes, une nouvelle, une citation. Et interdiction de parler des résultats — jusqu’à ma nouvelle à moi.', en: 'Tonight’s game: the press review! Thirty seconds, one piece of news, one quotation. And talking about the results is forbidden — until my own news item.', vi: 'Trò chơi tối nay: điểm báo! Ba mươi giây, một tin, một câu trích. Và cấm nói về kết quả — cho đến mục tin của chính mình.' },
          { sp: 'Minh', fr: 'Dans ma cuisine aujourd’hui : le premier bánh mì cent pour cent lyonnais. Je cite mon voisin : « Encore ! » En bref : il y en aura demain aussi.', en: 'In my kitchen today: the first one-hundred-percent Lyonnais bánh mì. I quote my neighbour: “More!” In short: there will be some tomorrow too.', vi: 'Trong bếp của tôi hôm nay: chiếc bánh mì trăm phần trăm kiểu Lyon đầu tiên. Tôi trích lời anh hàng xóm: « Nữa đi! » Nói ngắn gọn: mai cũng sẽ có.' },
          { sp: 'Omar', fr: 'Au restaurant ce midi : un client a commandé en français, avec mes mots à moi — je lui avais appris « l’essentiel » la semaine dernière. Je cite le patron : « Omar, tu es un vrai professeur ! » En bref : je garde mon travail… et mon rêve.', en: 'At the restaurant this noon: a customer ordered in French, with my own words — I had taught him “l’essentiel” last week. I quote the boss: “Omar, you are a real teacher!” In short: I keep my job… and my dream.', vi: 'Ở nhà hàng trưa nay: một vị khách gọi món bằng tiếng Pháp, với chính những từ của tôi — tuần trước tôi đã dạy anh ấy « l’essentiel ». Tôi trích lời ông chủ: « Omar, cậu đúng là một người thầy! » Nói ngắn gọn: tôi giữ công việc… và giấc mơ của mình.' },
          { sp: 'Yuki', fr: 'À la médiathèque cet après-midi : une étudiante japonaise a rendu douze livres… et elle en a pris douze autres. Je me cite moi-même : « Lire, c’est respirer. » En bref : la carte de bibliothèque est le plus beau des passeports.', en: 'At the library this afternoon: a Japanese student returned twelve books… and took twelve more. I quote myself: “Reading is breathing.” In short: a library card is the most beautiful of passports.', vi: 'Ở thư viện chiều nay: một cô sinh viên Nhật trả mười hai cuốn sách… và mượn mười hai cuốn khác. Tôi tự trích lời mình: « Đọc là thở. » Nói ngắn gọn: thẻ thư viện là tấm hộ chiếu đẹp nhất.' },
          { sp: 'Léa', fr: 'Et ma nouvelle : demain, onze heures, la médiathèque publie trois noms. Je cite la présentatrice de la radio : « Tout le quartier retient sa respiration. » En bref : dormez bien — et rendez-vous au café à dix heures et demie !', en: 'And my news: tomorrow at eleven, the library publishes three names. I quote the radio presenter: “The whole neighbourhood is holding its breath.” In short: sleep well — and see you at the café at half past ten!', vi: 'Và tin của tôi: ngày mai, mười một giờ, thư viện công bố ba cái tên. Tôi trích lời người dẫn của đài: « Cả khu phố đang nín thở. » Nói ngắn gọn: ngủ ngon nhé — và hẹn ở quán lúc mười giờ rưỡi!' }],
          glossary: [['interdiction de…', L('…is forbidden', 'cấm…')], ['retenir sa respiration', L('to hold one’s breath', 'nín thở')]] },
        mcq('w32d05-l-q1', 'listening', 'media', L('What are the game’s rules?', 'Luật của trò chơi là gì?'), ['Only results talk', 'One hour, three items', 'Thirty seconds, one news item, one quotation'], 2, L('Trente secondes, une nouvelle, une citation.', 'Ba mươi giây, một tin, một câu trích.'), { optionsVi: ['Chỉ nói về kết quả', 'Một giờ, ba tin', 'Ba mươi giây, một tin, một câu trích'] }),
        mcq('w32d05-l-q2', 'listening', 'media', L('What happened at Omar’s restaurant?', 'Chuyện gì xảy ra ở nhà hàng của Omar?'), ['The restaurant closed', 'A customer ordered with the French words Omar had taught him', 'Omar quit'], 1, L('je lui avais appris « l’essentiel » — the pluperfect at work.', 'tôi đã dạy anh ấy « l’essentiel » từ trước — plus-que-parfait đang làm việc.'), { optionsVi: ['Nhà hàng đóng cửa', 'Một vị khách gọi món bằng những từ tiếng Pháp Omar đã dạy', 'Omar nghỉ việc'] }),
        mcq('w32d05-l-q3', 'listening', 'media', L('What is Yuki’s self-quotation?', 'Câu tự trích của Yuki là gì?'), ['« Lire, c’est respirer. »', '« Dormir, c’est gagner. »', '« Écrire, c’est danser. »'], 0, L('Reading is breathing.', 'Đọc là thở.')),
        mcq('w32d05-l-q4', 'listening', 'media', L('What does Léa’s closing door say?', 'Cánh cửa khép lại của Léa nói gì?'), ['No café tomorrow', 'Party tonight', 'Sleep well; café at 10:30 tomorrow'], 2, L('dormez bien — rendez-vous à dix heures et demie.', 'ngủ ngon — hẹn lúc mười giờ rưỡi.'), { optionsVi: ['Mai không ra quán', 'Tiệc tối nay', 'Ngủ ngon; quán cà phê 10 giờ 30 ngày mai'] }),
        { id: 'w32d05-s1', kind: 'speak', skill: 'speaking',
          prompt: L('Your turn in the game: present one real piece of news from YOUR week in thirty seconds — topic, facts, one quotation (je cite…), the door (en bref…).', 'Đến lượt bạn: trình bày một tin có thật của tuần BẠN trong ba mươi giây — chủ đề, sự kiện, một câu trích (je cite…), cánh cửa (en bref…).'),
          question: 'Trente secondes — à toi la revue de presse !', reference: 'Dans ma semaine : samedi matin, trois gâteaux sont sortis de ma cuisine en deux heures. Je cite ma voisine : « On sent le chocolat depuis le couloir ! » En bref : il faut que ça recommence — rendez-vous dimanche.' },
        { id: 'w32d05-s2', kind: 'speak', skill: 'speaking',
          prompt: L('June oral practice: « Parlez-moi d’une nouvelle récente qui vous a intéressé(e). » Use the recipe: topic, facts with a source, one quotation, your closing.', 'Luyện thi nói tháng sáu: « Parlez-moi d’une nouvelle récente qui vous a intéressé(e). » Dùng công thức: chủ đề, sự kiện kèm nguồn, một câu trích, câu kết của bạn.'),
          question: 'Parlez-moi d’une nouvelle récente qui vous a intéressé(e).', reference: 'Une nouvelle de mon quartier : la médiathèque organise un concours d’histoires vraies. D’après le journal local, quarante-deux personnes ont écrit — beaucoup sont des étudiants en français, comme moi. Je cite la bibliothécaire : « Les histoires aiment les oreilles. » Les gagnants liront leurs textes à la fête de la musique — et moi, j’irai les écouter.' },
        { id: 'w32d05-s3', kind: 'speak', skill: 'speaking', optional45: true,
          prompt: L('Calm the eve: tell a nervous friend tomorrow’s plan — times, places, musts (il faut que) — in a warm newsreader voice.', 'Xoa dịu đêm trước: nói cho người bạn bồn chồn kế hoạch ngày mai — giờ giấc, địa điểm, những điều phải làm (il faut que) — bằng giọng phát thanh viên ấm áp.'),
          question: 'Redis-moi le plan de demain ?', reference: 'Le plan de demain, édition du soir : dix heures et demie, café de Karim — il faut que tu sois là. Onze heures : Mei lit la page de la médiathèque, en direct. Midi : grand déjeuner, gagnants ou pas. Et maintenant, dernière information : il faut que tu dormes. Bonne nuit !' },
      ],
    },
    {
      id: 'w32d05-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 6, 60: 8 }, outcomes: ['o-present-news'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        mcq('w32d05-c1', 'vocabulary', 'media', L('Donner les mots exacts de quelqu’un, entre « … », c’est le…', 'Đưa đúng nguyên văn lời ai đó, trong « … », là…'), ['résumer', 'citer', 'traduire'], 1, L('citer — with the quotes.', 'trích dẫn — với ngoặc kép.')),
        text('w32d05-c2', 'grammar', 'media', L('Complete: Chaque matin, la radio fait sa revue de ___.', 'Hoàn thành: Mỗi sáng, đài làm mục điểm ___.'), ['presse'], L('la revue de presse.', 'điểm báo.'), { frame: 'Chaque matin, la radio fait sa revue de ___.' }),
        mcq('w32d05-c3', 'grammar', 'narration', L('Review from week 26: « Je lui avais appris ces mots la semaine dernière » — the teaching happened…', 'Ôn tuần 26: « Je lui avais appris ces mots la semaine dernière » — việc dạy xảy ra…'), ['before the customer’s order', 'after it', 'tomorrow'], 0, L('avais appris: the earlier past.', 'avais appris: quá khứ xảy ra trước.'), { optionsVi: ['trước khi vị khách gọi món', 'sau đó', 'ngày mai'] }),
      ],
    },
  ],
};

day.provenance.created = '2026-12-01';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-12-01', by: 'Claude (AI acting as French teacher) + automated QA', notes: "exposé (untaught) replaced in a vocab example and a prompt; mon colocataire (untaught, and no flatmate in Minh's canon) → mon voisin; an untaught grand ménage reference rewritten from taught words (sortir, sentir, couloir, recommencer). Mixed-language table cells made properly bilingual. Omar's news item checked against his week-27 advice canon (keep the job, save). Answer positions rebalanced from 100%." };

require('./_culture')(day);
module.exports = day;
