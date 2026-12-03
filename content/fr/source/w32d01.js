// Week 32 · Day 1 — New grammar and vocabulary: reading the news — sources, frames, headlines. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-medias', fr: 'médias', pos: 'noun', gender: 'm', article: 'les', plural: 'médias', ipa: 'me.dja', en: 'the media', vi: 'truyền thông',
    ex: { fr: 'Radio, journaux, sites : les médias racontent le monde.', en: 'Radio, papers, websites: the media tell the world.', vi: 'Đài, báo, trang web: truyền thông kể về thế giới.' }, note: L('Usually plural: les médias.', 'Thường ở số nhiều: les médias.') },
  { id: 'v-information', fr: 'information', pos: 'noun', gender: 'f', article: 'l’', plural: 'informations', ipa: 'ɛ̃.fɔʁ.ma.sjɔ̃', en: 'piece of news, information', vi: 'tin tức, thông tin',
    ex: { fr: 'Les informations de huit heures — les infos, pour les amis.', en: 'The eight-o’clock news — les infos, among friends.', vi: 'Bản tin tám giờ — les infos, theo cách gọi thân mật.' }, note: null },
  { id: 'v-actualite', fr: 'actualité', pos: 'noun', gender: 'f', article: 'l’', plural: 'actualités', ipa: 'ak.tɥa.li.te', en: 'current events, the news', vi: 'thời sự',
    ex: { fr: 'L’actualité du quartier tient en une page.', en: 'The neighbourhood’s news fits on one page.', vi: 'Thời sự của khu phố gói gọn trong một trang.' }, note: null },
  { id: 'v-source', fr: 'source', pos: 'noun', gender: 'f', article: 'la', plural: 'sources', ipa: 'suʁs', en: 'source', vi: 'nguồn (tin)',
    ex: { fr: 'Pas de source, pas de confiance !', en: 'No source, no trust!', vi: 'Không có nguồn thì không có lòng tin!' }, note: L('Also a water spring — news flows too.', 'Cũng có nghĩa là mạch nước — tin tức cũng chảy như nước.') },
  { id: 'v-declarer', fr: 'déclarer', pos: 'verb', ipa: 'de.kla.ʁe', en: 'to declare, to state', vi: 'tuyên bố',
    ex: { fr: '« Le niveau est très bon », déclare la bibliothécaire.', en: '“The level is very good,” the librarian declares.', vi: '« Trình độ rất tốt », cô thủ thư tuyên bố.' }, note: L('The press’s formal cousin of dire.', 'Người anh trang trọng của dire trong báo chí.') },
  { id: 'v-dapres', fr: 'd’après', pos: 'phrase', ipa: 'da.pʁɛ', en: 'according to', vi: 'theo (nguồn)',
    ex: { fr: 'D’après le journal, les résultats arrivent samedi.', en: 'According to the paper, the results come on Saturday.', vi: 'Theo tờ báo, kết quả sẽ có vào thứ bảy.' }, note: L('A twin of selon (week 28).', 'Anh em sinh đôi của selon (tuần 28).') },
  { id: 'v-la-une', fr: 'la une', pos: 'expression', gender: 'f', article: null, plural: 'les unes', ipa: 'la yn', en: 'the front page', vi: 'trang nhất',
    ex: { fr: 'Le concours est à la une du journal du quartier !', en: 'The contest is on the neighbourhood paper’s front page!', vi: 'Cuộc thi lên trang nhất của tờ báo khu phố!' }, note: L('From page une — no elision: la une.', 'Từ page une — không nuốt âm: la une.') },
];

const day = {
  ...meta(32, 1, 'b1', L('Who says so? Reading the news', 'Ai nói vậy? Đọc tin tức')),
  prerequisites: ['fr-b1-w31-d06'],
  outcomes: [
    { id: 'o-news-sources', ...L('Spot the source of every piece of news: selon, d’après, déclare, annonce que.', 'Nhận ra nguồn của mỗi tin: selon, d’après, déclare, annonce que.') },
    { id: 'o-headline-style', ...L('Decode headline style: short, no small words, big nouns.', 'Giải mã phong cách tít báo: ngắn, bỏ từ nhỏ, danh từ lớn.') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w32d01-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 6, 60: 8 }, outcomes: ['o-news-sources'],
      title: L('New words: the newsroom', 'Từ mới: phòng tin tức'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w32d01-v-match', 'vocabulary', 'media', L('Match each word with its meaning.', 'Nối mỗi từ với nghĩa của nó.'),
          [['les médias', L('the media', 'truyền thông')], ['l’information', L('the news item', 'tin tức')], ['l’actualité', L('current events', 'thời sự')],
           ['la source', L('the source', 'nguồn tin')], ['déclarer', L('to declare', 'tuyên bố')], ['la une', L('the front page', 'trang nhất')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w32d01-v-e1', 'vocabulary', 'media', L('Une information sans … ne vaut rien.', 'Một tin tức không có … thì vô giá trị.'), ['rubrique', 'une', 'source'], 2, L('Pas de source, pas de confiance.', 'Không nguồn, không lòng tin.')),
      ],
    },
    {
      id: 'w32d01-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 15, 60: 19 }, outcomes: ['o-news-sources', 'o-headline-style'],
      title: L('Grammar: the reader’s two reflexes', 'Ngữ pháp: hai phản xạ của người đọc'),
      grammarTopic: { id: 'g-news-reading', level: 'b1', title: L('News language: sources and headline style', 'Ngôn ngữ báo chí: nguồn tin và phong cách tít') },
      steps: [
        info('w32d01-g-i1', L('Reflex 1: find the source', 'Phản xạ 1: tìm nguồn'), [
          { t: 'objective', text: L('A B1 reader asks two questions of every news item: WHO says this, and WHAT really happened? Week 30 gave you the frames — the press adds its own.', 'Người đọc trình độ B1 hỏi hai câu với mỗi tin: AI nói điều này, và điều gì THẬT SỰ xảy ra? Tuần 30 cho bạn các khung — báo chí thêm khung của riêng nó.') },
          { t: 'table', head: [L('Source tool', 'Công cụ nguồn'), L('Example', 'Ví dụ')], rows: [
            ['selon / d’après + source', 'D’après la médiathèque, il y a 42 textes.'],
            ['X déclare / annonce / explique que…', 'La bibliothécaire déclare que le niveau est très bon.'],
            ['« … », dit / déclare X', '« Venez nombreux ! », déclare-t-elle.'],
            [L('no source at all', 'không có nguồn nào'), L('⚠ a rumour, not news (week 30!)', '⚠ một tin đồn, không phải tin tức (tuần 30!)')]] },
          { t: 'p', text: L('Reflex 2: headlines are French on a diet — no articles, no small verbs: « Quarante-deux histoires pour un concours » · « Résultats samedi ». Your job: put the fat back to understand (Il y a quarante-deux histoires…; les résultats arrivent samedi).', 'Phản xạ 2: tít báo là tiếng Pháp ăn kiêng — bỏ mạo từ, bỏ động từ nhỏ: « Quarante-deux histoires pour un concours » · « Résultats samedi ». Việc của bạn: thêm “mỡ” trở lại để hiểu (Il y a quarante-deux histoires…; les résultats arrivent samedi).') },
          { t: 'mistakes', rows: [
            ['« On dit que le café va fermer. »', 'D’après le patron, le café reste ouvert.', L('on dit que = no source — rumour fuel.', 'on dit que = không nguồn — nhiên liệu của tin đồn.')],
            ['Fête samedi.', 'La fête a lieu samedi.', L('Headlines drop the small words — when you retell the news in a sentence, put them back.', 'Tít báo bỏ từ nhỏ — khi kể lại tin bằng một câu, hãy thêm chúng vào.')]] },
        ]),
        mcq('w32d01-g-e1', 'grammar', 'media', L('La phrase la plus sûre :', 'Câu đáng tin nhất:'), ['On dit que le marché ferme.', 'D’après la mairie, le marché ferme en août.', 'Le marché ferme, c’est sûr.'], 1, L('A named source beats on dit que.', 'Nguồn được nêu tên thắng on dit que.')),
        text('w32d01-g-e2', 'grammar', 'media', L('Complete: ___ le journal, les résultats arrivent samedi à onze heures.', 'Hoàn thành: ___ tờ báo, kết quả sẽ có thứ bảy lúc mười một giờ.'), ['D’après', 'Selon', 'd’après', 'selon'], L('d’après / selon + the source.', 'd’après / selon + nguồn tin.'), { frame: '___ le journal, les résultats arrivent samedi à onze heures.' }),
        mcq('w32d01-g-e3', 'grammar', 'media', L('« Le niveau est très bon », … la bibliothécaire.', '« Le niveau est très bon », … cô thủ thư.'), ['déclare', 'demande', 'traduit'], 0, L('A statement to the press → déclarer.', 'Một phát biểu với báo chí → déclarer.')),
        mcq('w32d01-g-e4', 'grammar', 'media', L('Titre : « Résultats samedi à la médiathèque ». La phrase complète :', 'Tít: « Résultats samedi à la médiathèque ». Câu đầy đủ:'), ['La médiathèque a des samedis.', 'Samedi est un résultat.', 'Les résultats arrivent samedi à la médiathèque.'], 2, L('Put the small words back.', 'Thêm các từ nhỏ trở lại.')),
        mcq('w32d01-g-e5', 'grammar', 'media', L('Quelle phrase est une RUMEUR ?', 'Câu nào là TIN ĐỒN?'), ['Selon Mme Petit, le bureau ferme en août.', 'On dit que le professeur part à Paris.', 'D’après le site, le concert commence à 19 h.'], 1, L('on dit que — no source.', 'on dit que — không có nguồn.')),
        order('w32d01-g-e6', 'grammar', 'media', L('Put the words in order: “According to the paper, the contest is on the front page.”', 'Sắp xếp các từ: “Theo tờ báo, cuộc thi lên trang nhất.”'),
          ['D’après', 'le', 'journal,', 'le', 'concours', 'est', 'à', 'la', 'une'], L('d’après + source, then the fact.', 'd’après + nguồn, rồi đến sự kiện.'), ['concours', 'D’après', 'la', 'le', 'est', 'journal,', 'à', 'une', 'le']),
        text('w32d01-g-e7', 'grammar', 'media', L('Complete with annoncer: La médiathèque ___ que les résultats arrivent samedi. (présent)', 'Hoàn thành với annoncer: Thư viện ___ rằng kết quả sẽ có thứ bảy. (hiện tại)'), ['annonce'], L('annoncer que — a week-19 verb with its week-30 frame.', 'annoncer que — động từ tuần 19 với khung tuần 30.'), { frame: 'La médiathèque ___ que les résultats arrivent samedi.' }),
        mcq('w32d01-g-e8', 'grammar', 'media', L('Titre : « Fraises : une très bonne saison ». Il s’agit…', 'Tít: « Fraises : une très bonne saison ». Bài nói về…'), ['du marché et des fruits', 'd’un concours', 'd’un match'], 0, L('Headlines name the topic first.', 'Tít báo nêu chủ đề trước.'), { optionsVi: ['chợ và trái cây', 'một cuộc thi', 'một trận đấu'] }),
      ],
    },
    {
      id: 'w32d01-listen', type: 'listening', skill: 'listening', minutes: { 45: 12, 60: 16 }, outcomes: ['o-news-sources'],
      title: L('Listening: the front page', 'Nghe: trang nhất'),
      steps: [
        { id: 'w32d01-l-d1', kind: 'dialogue', heading: L('À la une du quartier', 'Trang nhất của khu phố'), context: L('Monday 31 May. Mei arrives in class waving the neighbourhood paper — the contest is front-page news.', 'Thứ hai, ngày 31 tháng năm. Mei đến lớp, vẫy tờ báo khu phố — cuộc thi lên trang nhất.'), lines: [
          { sp: 'Mei', fr: 'Regardez la une du Petit Journal : « Quarante-deux histoires vraies : le quartier attend samedi » ! Nous sommes dans le journal !', en: 'Look at the Petit Journal’s front page: “Forty-two true stories: the neighbourhood awaits Saturday”! We are in the paper!', vi: 'Nhìn trang nhất của Petit Journal này: « Bốn mươi hai câu chuyện có thật: khu phố chờ thứ bảy »! Chúng ta lên báo rồi!' },
          { sp: 'Mme Dubois', fr: 'Parfaite entrée en matière ! Cette semaine, nous lisons les médias. Première question de lecteur : qui parle, dans cet article ?', en: 'A perfect way in! This week we read the media. First reader’s question: who speaks in this article?', vi: 'Mở đề hoàn hảo! Tuần này chúng ta đọc truyền thông. Câu hỏi đầu tiên của người đọc: ai đang nói trong bài báo này?' },
          { sp: 'Linh', fr: 'D’après l’article… la bibliothécaire. Elle déclare que le jury lit la dernière pile cette semaine, et qu’il choisira les trois histoires vendredi soir — mais elle ne donnera aucun nom avant samedi !', en: 'According to the article… the librarian. She declares that the jury is reading the last pile this week, and that it will choose the three stories on Friday evening — but she will give no names before Saturday!', vi: 'Theo bài báo… là cô thủ thư. Cô ấy tuyên bố ban giám khảo đang đọc chồng bài cuối trong tuần này, và sẽ chọn ba câu chuyện vào tối thứ sáu — nhưng cô ấy sẽ không nêu tên nào trước thứ bảy!' },
          { sp: 'Minh', fr: 'Et là, en bas : « On dit que deux gagnants habitent le quartier… » On dit que ? C’est qui, « on » ?', en: 'And there, at the bottom: “It is said that two winners live in the neighbourhood…” It is said? Who is “on”?', vi: 'Và kia, ở cuối: « Nghe nói hai người thắng sống trong khu phố… » Nghe nói? « On » là ai?' },
          { sp: 'Mme Dubois', fr: 'Excellente question, Minh ! « On dit que » n’a pas de source : c’est le parfum de la rumeur. La semaine du téléphone vous a appris ça. Samedi, la seule source sûre sera la page de la médiathèque — à onze heures.', en: 'Excellent question, Minh! “On dit que” has no source: it is the perfume of rumour. The telephone week taught you that. On Saturday, the only safe source will be the library’s page — at eleven.', vi: 'Câu hỏi xuất sắc, Minh! « On dit que » không có nguồn: đó là mùi hương của tin đồn. Tuần trò chơi điện thoại đã dạy các em điều đó. Thứ bảy, nguồn chắc chắn duy nhất sẽ là trang của thư viện — lúc mười một giờ.' },
          { sp: 'Yuki', fr: 'Alors d’après moi, il faut que samedi arrive très vite. Source : mon cœur.', en: 'Then according to me, Saturday must come very fast. Source: my heart.', vi: 'Vậy theo tôi, thứ bảy phải đến thật nhanh. Nguồn: trái tim tôi.' }],
          glossary: [['l’entrée en matière', L('the way into a topic, the opener', 'phần dẫn nhập')], ['le parfum', L('the scent, perfume (week 10)', 'mùi hương (tuần 10)')]] },
        mcq('w32d01-l-q1', 'listening', 'media', L('What is on the front page?', 'Trang nhất có gì?'), ['The June exam', 'The weather', 'The contest: the neighbourhood awaits Saturday'], 2, L('« Quarante-deux histoires vraies : le quartier attend samedi ».', '« Quarante-deux histoires vraies : le quartier attend samedi ».'), { optionsVi: ['Kỳ thi tháng sáu', 'Thời tiết', 'Cuộc thi: khu phố chờ thứ bảy'] }),
        mcq('w32d01-l-q2', 'listening', 'media', L('What does the librarian declare?', 'Cô thủ thư tuyên bố gì?'), ['The contest is cancelled', 'The jury reads its last pile and will choose the three stories Friday — no names yet', 'There are new entries'], 1, L('le jury lit la dernière pile… il choisira les trois histoires vendredi.', 'ban giám khảo đọc chồng cuối… sẽ chọn ba truyện vào thứ sáu.'), { optionsVi: ['Cuộc thi bị hủy', 'Ban giám khảo đọc chồng bài cuối và sẽ chọn ba truyện vào thứ sáu — chưa có tên', 'Có bài dự thi mới'] }),
        mcq('w32d01-l-q3', 'listening', 'media', L('Why is « On dit que deux gagnants habitent le quartier » suspicious?', 'Vì sao « On dit que… » đáng ngờ?'), ['It has no source — the perfume of rumour', 'It is too short', 'It is in the wrong rubric'], 0, L('« On dit que » n’a pas de source.', '« On dit que » không có nguồn.'), { optionsVi: ['Không có nguồn — mùi hương của tin đồn', 'Quá ngắn', 'Sai chuyên mục'] }),
        mcq('w32d01-l-q4', 'listening', 'media', L('What will be the only safe source on Saturday?', 'Nguồn chắc chắn duy nhất vào thứ bảy là gì?'), ['The radio', 'The café', 'The library’s page at eleven'], 2, L('la page de la médiathèque — à onze heures.', 'trang của thư viện — lúc mười một giờ.'), { optionsVi: ['Đài phát thanh', 'Quán cà phê', 'Trang của thư viện lúc mười một giờ'] }),
        dictation('w32d01-l-dict1', 'D’après le journal, le jury choisira les trois histoires vendredi soir.', L('The week’s first front page, dictated.', 'Trang nhất đầu tiên của tuần, qua chính tả.')),
      ],
    },
    {
      id: 'w32d01-produce', type: 'production', skill: 'writing', minutes: { 45: 7, 60: 9 }, outcomes: ['o-news-sources', 'o-headline-style'],
      title: L('Writing and speaking: your mini front page', 'Viết và nói: trang nhất mini của bạn'),
      steps: [
        { id: 'w32d01-w1', kind: 'write', skill: 'writing',
          prompt: L('Write your week as a mini front page: one headline (no small words!), then two news lines with sources (d’après…, X déclare que…).', 'Viết tuần của bạn như một trang nhất mini: một tít (bỏ từ nhỏ!), rồi hai dòng tin có nguồn (d’après…, X déclare que…).'),
          model: 'EXAMEN DANS DEUX SEMAINES : QUARTIER TRÈS CALME. D’après mes voisins, on entend seulement des verbes au subjonctif derrière ma porte. Mon professeur déclare que je suis prête — et ma grand-mère annonce que le grand phở attend déjà, source très sûre.',
          hints: [{ re: "(?<![a-zà-ÿœ])(d[’\\x27]après|selon)(?![a-zà-ÿœ])", label: L('A source with d’après / selon.', 'Đã có nguồn với d’après / selon.'), miss: L('Name a source: d’après…', 'Nêu một nguồn: d’après…') },
            { re: "(?<![a-zà-ÿœ])(déclare|annonce) qu(e |[’\\x27])", label: L('A declaring frame.', 'Đã có khung tuyên bố.'), miss: L('Add: X déclare que…', 'Thêm: X déclare que…') }],
          checklist: [L('A headline without small words.', 'Một tít không có từ nhỏ.'), L('Every fact has a source.', 'Mọi sự kiện đều có nguồn.')] },
        { id: 'w32d01-s1', kind: 'speak', skill: 'speaking', optional45: true,
          prompt: L('Read your front page aloud like a newsreader: headline first, slowly; then the news, with sources.', 'Đọc to trang nhất của bạn như phát thanh viên: tít trước, chậm rãi; rồi đến tin, kèm nguồn.'),
          question: 'Les titres de ce soir ?', reference: 'Les titres de ce soir. Grande nouvelle au marché : d’après la marchande, les cerises arrivent par dix paniers samedi. Et à la médiathèque, la bibliothécaire déclare que tout est prêt pour les résultats. C’était les infos — bonne soirée !' },
      ],
    },
    {
      id: 'w32d01-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 5, 60: 8 }, outcomes: ['o-news-sources'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        mcq('w32d01-c1', 'grammar', 'media', L('Le contraire d’une rumeur : une information avec…', 'Trái với tin đồn: một tin tức có…'), ['un titre', 'une source', 'une photo'], 1, L('A source makes the difference.', 'Nguồn tin tạo nên khác biệt.')),
        text('w32d01-c2', 'grammar', 'media', L('Complete: « Venez nombreux le 21 juin ! », ___ la bibliothécaire.', 'Hoàn thành: « Hãy đến thật đông ngày 21 tháng sáu! », ___ cô thủ thư.'), ['déclare', 'dit', 'annonce', 'demande'], L('The quote + déclare X: press style (dit, annonce or demande X are also correct).', 'Trích dẫn + déclare X: phong cách báo chí (dit, annonce hay demande X cũng đúng).'), { frame: '« Venez nombreux le 21 juin ! », ___ la bibliothécaire.' }),
        mcq('w32d01-c3', 'grammar', 'subjonctif', L('Review from week 31: Il faut que samedi … vite ! (venir)', 'Ôn tuần 31: Il faut que samedi … vite ! (venir)'), ['vienne', 'vient', 'viendra'], 0, L('il faut que → vienne.', 'il faut que → vienne.')),
      ],
    },
  ],
};

day.provenance.created = '2026-12-01';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-12-01', by: 'Claude (AI acting as French teacher) + automated QA', notes: "An untaught passive (les trois histoires seront choisies) removed from the dialogue, an explanation and a dictation — rewritten active (le jury choisira). hủy (correct Vietnamese, Hunspell gap) allow-listed. la pile reused from its week-31 annotation; la mairie glossed on first use. Answer positions rebalanced from 75%." };

require('./_culture')(day);
module.exports = day;
