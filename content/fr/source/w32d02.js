// Week 32 · Day 2 — Listening and pronunciation: the local radio bulletin. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-bulletin', fr: 'bulletin', pos: 'noun', gender: 'm', article: 'le', plural: 'bulletins', ipa: 'byl.tɛ̃', en: 'bulletin, news report', vi: 'bản tin',
    ex: { fr: 'Le bulletin de huit heures dure cinq minutes.', en: 'The eight-o’clock bulletin lasts five minutes.', vi: 'Bản tin tám giờ kéo dài năm phút.' }, note: L('le bulletin météo = the weather report.', 'le bulletin météo = bản tin thời tiết.') },
  { id: 'v-en-direct', fr: 'en direct', pos: 'phrase', ipa: 'ɑ̃ di.ʁɛkt', en: 'live (broadcast)', vi: 'trực tiếp',
    ex: { fr: 'Samedi, nous serons en direct de la médiathèque !', en: 'On Saturday we will be live from the library!', vi: 'Thứ bảy, chúng tôi sẽ phát trực tiếp từ thư viện!' }, note: null },
  { id: 'v-presentateur', fr: 'présentateur / présentatrice', pos: 'noun', gender: 'm', article: 'le', plural: 'présentateurs', ipa: 'pʁe.zɑ̃.ta.tœʁ', en: 'presenter, newsreader', vi: 'người dẫn bản tin',
    ex: { fr: 'La présentatrice lit les titres très vite !', en: 'The presenter reads the headlines very fast!', vi: 'Người dẫn đọc các tít rất nhanh!' }, note: L('From présenter (week 1).', 'Từ présenter (tuần 1).') },
  { id: 'v-reportage', fr: 'reportage', pos: 'noun', gender: 'm', article: 'le', plural: 'reportages', ipa: 'ʁə.pɔʁ.taʒ', en: 'news report, feature', vi: 'phóng sự',
    ex: { fr: 'Un reportage de trois minutes sur le marché.', en: 'A three-minute feature on the market.', vi: 'Một phóng sự ba phút về khu chợ.' }, note: L('Cousin of rapporter: the reporter brings the story back.', 'Họ hàng của rapporter: phóng viên mang câu chuyện trở về.') },
];

const day = {
  ...meta(32, 2, 'b1', L('Five minutes of news: the radio bulletin', 'Năm phút tin tức: bản tin phát thanh')),
  prerequisites: ['fr-b1-w32-d01'],
  outcomes: [
    { id: 'o-bulletin-structure', ...L('Follow a radio bulletin: headlines, reports, weather — and catch the numbers at speed.', 'Theo dõi một bản tin phát thanh: tít, phóng sự, thời tiết — và bắt kịp các con số ở tốc độ thật.') },
    { id: 'o-hear-sources', ...L('Hear the sources inside spoken news: selon, d’après, déclare.', 'Nghe ra nguồn tin trong bản tin nói: selon, d’après, déclare.') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w32d02-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 5, 60: 7 }, outcomes: ['o-bulletin-structure'],
      title: L('New words: on air', 'Từ mới: trên sóng'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w32d02-v-match', 'vocabulary', 'media', L('Match each word with its meaning.', 'Nối mỗi từ với nghĩa của nó.'),
          [['le bulletin', L('the bulletin', 'bản tin')], ['en direct', L('live', 'trực tiếp')], ['le présentateur', L('the presenter', 'người dẫn')], ['le reportage', L('the feature', 'phóng sự')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w32d02-v-e1', 'vocabulary', 'media', L('Samedi, la radio sera … de la médiathèque.', 'Thứ bảy, đài sẽ … từ thư viện.'), ['en direct', 'en retard', 'en réunion'], 0, L('en direct = live.', 'en direct = trực tiếp.')),
      ],
    },
    {
      id: 'w32d02-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 8, 60: 10 }, outcomes: ['o-bulletin-structure'],
      title: L('Grammar: the bulletin’s skeleton', 'Ngữ pháp: bộ khung của bản tin'),
      grammarTopic: { id: 'g-bulletin-structure', level: 'b1', title: L('The shape of a news bulletin', 'Hình dáng của một bản tin') },
      steps: [
        info('w32d02-g-i1', L('Always the same train', 'Luôn là một đoàn tàu'), [
          { t: 'table', head: [L('Wagon', 'Toa tàu'), L('You hear', 'Bạn nghe thấy'), L('Your job', 'Việc của bạn')], rows: [
            [L('1. the headlines', '1. các tít'), 'Les titres : …', L('catch the topics, not the details', 'bắt chủ đề, chưa cần chi tiết')],
            [L('2. the reports', '2. các phóng sự'), 'D’abord… · Notre reportage : …', L('now the details: who, where, when', 'giờ mới đến chi tiết: ai, ở đâu, khi nào')],
            [L('3. the small news', '3. tin vắn'), 'Et aussi : …', L('one fact each, very fast', 'mỗi tin một sự kiện, rất nhanh')],
            [L('4. the weather', '4. thời tiết'), 'La météo : …', L('numbers! (degrees, days)', 'những con số! (độ, ngày)')]] },
          { t: 'tip', text: L('Radio numbers fly. Anchor them to something: onze heures → results time; vingt-six → Grenoble day; quarante-deux → the stories. A number with a story is a number you keep.', 'Những con số trên đài bay rất nhanh. Hãy neo chúng vào một điều gì đó: onze heures → giờ công bố kết quả; vingt-six → ngày đi Grenoble; quarante-deux → các câu chuyện. Một con số có câu chuyện là một con số bạn giữ được.') },
        ]),
        mcq('w32d02-g-e1', 'grammar', 'media', L('« Les titres de ce matin : … » — on est dans quel wagon ?', '« Les titres de ce matin : … » — ta đang ở toa nào?'), ['La météo', 'Le reportage', 'Les titres'], 2, L('Wagon one: topics only.', 'Toa một: chỉ có chủ đề.')),
        mcq('w32d02-g-e2', 'grammar', 'media', L('« Notre reportage, au marché de la Croix-Rousse… » — maintenant, on écoute…', '« Notre reportage, au marché de la Croix-Rousse… » — giờ ta nghe…'), ['seulement la météo', 'les détails : qui, où, quand', 'les titres'], 1, L('The report carries the details.', 'Phóng sự mang các chi tiết.'), { optionsVi: ['chỉ thời tiết', 'chi tiết: ai, ở đâu, khi nào', 'các tít'] }),
        text('w32d02-g-e3', 'grammar', 'media', L('Complete: Samedi, la radio sera en ___ de la médiathèque pour les résultats.', 'Hoàn thành: Thứ bảy, đài sẽ phát trực ___ từ thư viện cho kết quả.'), ['direct'], L('en direct — live from the spot.', 'en direct — trực tiếp từ hiện trường.'), { frame: 'Samedi, la radio sera en ___ de la médiathèque pour les résultats.' }),
        mcq('w32d02-g-e4', 'grammar', 'media', L('Dans un bulletin, « Et aussi : le cinéma du centre rouvre vendredi » est…', 'Trong bản tin, « Et aussi : le cinéma du centre rouvre vendredi » là…'), ['une petite nouvelle rapide', 'un long reportage', 'une rumeur'], 0, L('The small-news wagon: one fact, fast.', 'Toa tin vắn: một sự kiện, nhanh gọn.'), { optionsVi: ['một tin vắn nhanh', 'một phóng sự dài', 'một tin đồn'] }),
      ],
    },
    {
      id: 'w32d02-listen', type: 'listening', skill: 'listening', minutes: { 45: 15, 60: 20 }, outcomes: ['o-bulletin-structure', 'o-hear-sources'],
      title: L('Listening: Tuesday’s bulletin', 'Nghe: bản tin thứ ba'),
      steps: [
        mcq('w32d02-l-a1', 'listening', 'media', L('Listen. Which wagon is this?', 'Nghe. Đây là toa nào?'), ['The weather', 'A report', 'The headlines'], 2, L('Les titres : topics in one breath.', 'Les titres: các chủ đề trong một hơi.'), { audio: 'Les titres de ce matin : les fraises du marché, les résultats de samedi, et la fête de la musique.', optionsVi: ['Thời tiết', 'Một phóng sự', 'Các tít'] }),
        mcq('w32d02-l-a2', 'listening', 'media', L('Listen. What is the source?', 'Nghe. Nguồn tin là gì?'), ['A rumour', 'The town (la mairie)', 'The café'], 1, L('d’après la mairie.', 'd’après la mairie.'), { audio: 'D’après la mairie, la fête de la musique commencera à dix-huit heures, place du marché.', optionsVi: ['Một tin đồn', 'Tòa thị chính (la mairie)', 'Quán cà phê'] }),
        mcq('w32d02-l-a3', 'listening', 'media', L('Listen. Catch the number: how many degrees on Saturday?', 'Nghe. Bắt con số: thứ bảy bao nhiêu độ?'), ['Twenty-four', 'Twenty-eight', 'Fourteen'], 0, L('vingt-quatre degrés.', 'vingt-quatre degrés.'), { audio: 'La météo du week-end : grand soleil samedi, vingt-quatre degrés — parfait pour attendre des résultats !', optionsVi: ['Hai mươi tư', 'Hai mươi tám', 'Mười bốn'] }),
        { id: 'w32d02-l-d1', kind: 'dialogue', heading: L('Le bulletin du quartier', 'Bản tin của khu phố'), context: L('Tuesday 1 June, 8 a.m. The local radio runs its five-minute bulletin — listen like a B1 reader: wagons and sources.', 'Thứ ba, ngày 1 tháng sáu, 8 giờ sáng. Đài địa phương chạy bản tin năm phút — hãy nghe như một người đọc B1: các toa tàu và nguồn tin.'), lines: [
          { sp: 'La présentatrice', fr: 'Il est huit heures, voici les titres : le concours d’histoires vraies, le marché aux fraises, et votre météo du week-end.', en: 'It is eight o’clock, here are the headlines: the true-stories contest, the strawberry market, and your weekend weather.', vi: 'Tám giờ, đây là các tít: cuộc thi chuyện có thật, chợ dâu tây, và thời tiết cuối tuần của bạn.' },
          { sp: 'La présentatrice', fr: 'D’abord, le concours. D’après la médiathèque, le jury lit ses dernières histoires cette semaine. La bibliothécaire déclare : « Samedi, onze heures, tout le quartier connaîtra les trois noms. » Notre radio sera en direct.', en: 'First, the contest. According to the library, the jury is reading its last stories this week. The librarian declares: “Saturday, eleven o’clock, the whole neighbourhood will know the three names.” Our radio will be live.', vi: 'Trước hết, cuộc thi. Theo thư viện, ban giám khảo đang đọc những truyện cuối trong tuần này. Cô thủ thư tuyên bố: « Thứ bảy, mười một giờ, cả khu phố sẽ biết ba cái tên. » Đài chúng tôi sẽ phát trực tiếp.' },
          { sp: 'La présentatrice', fr: 'Notre reportage, maintenant. Au marché, c’est la grande semaine des fraises : dix paniers de cerises aussi, annonce une marchande — « et elles sont mûres, goûtez ! »', en: 'Our report now. At the market, it is the big strawberry week: ten baskets of cherries too, a stallholder announces — “and they are ripe, taste them!”', vi: 'Phóng sự của chúng tôi. Ở chợ, đây là tuần lớn của dâu tây: cũng có mười giỏ anh đào, một cô bán hàng thông báo — « và chúng chín rồi, nếm thử đi! »' },
          { sp: 'La présentatrice', fr: 'Et aussi : la fête de la musique aura lieu le lundi 21 juin — des concerts gratuits partout, et, cette année, trois histoires lues place du marché.', en: 'And also: the music festival will take place on Monday 21 June — free concerts everywhere, and this year three stories read on the market square.', vi: 'Và tin thêm: lễ hội âm nhạc sẽ diễn ra thứ hai 21 tháng sáu — các buổi hòa nhạc miễn phí khắp nơi, và năm nay, ba câu chuyện được đọc tại quảng trường chợ.' },
          { sp: 'La présentatrice', fr: 'La météo, pour finir : grand soleil samedi, vingt-quatre degrés. Bonne journée — et rendez-vous samedi, en direct, à onze heures !', en: 'The weather, to finish: bright sun on Saturday, twenty-four degrees. Have a good day — and see you Saturday, live, at eleven!', vi: 'Cuối cùng là thời tiết: nắng to thứ bảy, hai mươi tư độ. Chúc một ngày tốt lành — và hẹn gặp thứ bảy, trực tiếp, lúc mười một giờ!' }],
          glossary: [['la mairie', L('the town hall', 'tòa thị chính')], ['rouvrir', L('to reopen (re- + ouvrir)', 'mở cửa lại (re- + ouvrir)')]] },
        mcq('w32d02-l-q1', 'listening', 'media', L('How many headlines open the bulletin?', 'Bao nhiêu tít mở đầu bản tin?'), ['Two', 'Five', 'Three'], 2, L('contest, market, weather.', 'cuộc thi, khu chợ, thời tiết.'), { optionsVi: ['Hai', 'Năm', 'Ba'] }),
        mcq('w32d02-l-q2', 'listening', 'media', L('What does the librarian declare?', 'Cô thủ thư tuyên bố gì?'), ['The jury quit', 'Saturday at eleven the whole neighbourhood will know the three names', 'The contest moves to July'], 1, L('« Samedi, onze heures, tout le quartier connaîtra les trois noms. »', '« Thứ bảy, mười một giờ, cả khu phố sẽ biết ba cái tên. »'), { optionsVi: ['Ban giám khảo bỏ việc', 'Thứ bảy mười một giờ cả khu phố sẽ biết ba cái tên', 'Cuộc thi dời sang tháng bảy'] }),
        mcq('w32d02-l-q3', 'listening', 'media', L('In the market report, who speaks?', 'Trong phóng sự về chợ, ai nói?'), ['A stallholder, quoted', 'The mayor', 'Nobody'], 0, L('annonce une marchande — « goûtez ! »', 'một cô bán hàng thông báo — « nếm thử đi! »'), { optionsVi: ['Một cô bán hàng, được trích lời', 'Thị trưởng', 'Không ai'] }),
        mcq('w32d02-l-q4', 'listening', 'media', L('When will the music festival take place?', 'Lễ hội âm nhạc diễn ra khi nào?'), ['In July', 'Saturday 5 June', 'Monday 21 June — free concerts everywhere'], 2, L('aura lieu le lundi 21 juin — gratuits, partout.', 'diễn ra thứ hai 21 tháng sáu — miễn phí, khắp nơi.'), { optionsVi: ['Tháng bảy', 'Thứ bảy 5 tháng sáu', 'Thứ hai 21 tháng sáu — hòa nhạc miễn phí khắp nơi'] }),
        dictation('w32d02-l-dict1', 'Notre radio sera en direct samedi, à onze heures.', L('The date your heart already knows.', 'Cái hẹn mà trái tim bạn đã thuộc lòng.')),
      ],
    },
    {
      id: 'w32d02-pron', type: 'pronunciation', skill: 'pronunciation', minutes: { 45: 7, 60: 9 }, outcomes: ['o-bulletin-structure'],
      title: L('Pronunciation: numbers at radio speed', 'Phát âm: những con số ở tốc độ phát thanh'),
      steps: [
        info('w32d02-p-i1', L('Anchor the numbers', 'Neo những con số'), [
          { t: 'p', text: L('Radio French compresses numbers: vingt-quatre [vɛ̃t.katʁ], quarante-deux [ka.ʁɑ̃t.dø], dix-huit heures [di.zɥi.tœʁ]. Say today’s four anchors aloud, fast then slow: onze heures · vingt et un juin · vingt-quatre degrés · quarante-deux histoires.', 'Tiếng Pháp trên đài nén các con số: vingt-quatre [vɛ̃t.katʁ], quarante-deux [ka.ʁɑ̃t.dø], dix-huit heures [di.zɥi.tœʁ]. Đọc to bốn mỏ neo của hôm nay, nhanh rồi chậm: onze heures · vingt et un juin · vingt-quatre degrés · quarante-deux histoires.') },
        ]),
        mcq('w32d02-p-e1', 'pronunciation', 'media', L('Listen. Which time?', 'Nghe. Mấy giờ?'), ['8 h', '18 h', '28 h'], 1, L('dix-huit heures [di.zɥi.tœʁ]: the x of dix sounds [z], and the t of huit links to heures.', 'dix-huit heures [di.zɥi.tœʁ]: chữ x của dix đọc là [z], và t của huit nối sang heures.'), { audio: 'La fête commencera à dix-huit heures.', optionsVi: ['8 giờ', '18 giờ', '28 giờ'] }),
        mcq('w32d02-p-e2', 'pronunciation', 'media', L('Listen. Which date?', 'Nghe. Ngày nào?'), ['21 June', '1 June', '11 June'], 0, L('le vingt et un juin.', 'ngày hai mươi mốt tháng sáu.'), { audio: 'Rendez-vous le vingt et un juin, place du marché.', optionsVi: ['21 tháng sáu', '1 tháng sáu', '11 tháng sáu'] }),
        mcq('w32d02-p-e3', 'pronunciation', 'media', L('Listen. How many stories?', 'Nghe. Bao nhiêu câu chuyện?'), ['Thirty-two', 'Fifty-two', 'Forty-two'], 2, L('quarante-deux.', 'bốn mươi hai.'), { audio: 'Le jury a lu les quarante-deux histoires deux fois.', optionsVi: ['Ba mươi hai', 'Năm mươi hai', 'Bốn mươi hai'] }),
        dictation('w32d02-p-dict1', 'Samedi, grand soleil et vingt-quatre degrés.', L('The weather wagon, written down.', 'Toa thời tiết, viết ra giấy.')),
      ],
    },
    {
      id: 'w32d02-produce', type: 'production', skill: 'speaking', minutes: { 45: 5, 60: 7 }, outcomes: ['o-bulletin-structure'],
      title: L('Speaking: your thirty-second bulletin', 'Nói: bản tin ba mươi giây của bạn'),
      steps: [
        { id: 'w32d02-s1', kind: 'speak', skill: 'speaking',
          prompt: L('Read your own mini-bulletin aloud: headlines (three topics), one report with a source, the weather. Thirty seconds, newsreader voice!', 'Đọc to bản tin mini của bạn: các tít (ba chủ đề), một phóng sự có nguồn, thời tiết. Ba mươi giây, giọng phát thanh viên!'),
          question: 'Il est huit heures — à vous les titres !', reference: 'Il est huit heures, voici les titres : l’examen de juin, le voyage à Grenoble, et la météo. D’abord, l’examen : d’après notre professeure, la classe est prête. Ensuite, Grenoble : le groupe part le vingt-six juin, train de neuf heures quinze. Et la météo : du soleil dans tous les cœurs. C’était le bulletin !' },
      ],
    },
    {
      id: 'w32d02-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 5, 60: 7 }, outcomes: ['o-hear-sources'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        mcq('w32d02-c1', 'vocabulary', 'media', L('La personne qui lit les informations à la radio est…', 'Người đọc bản tin trên đài là…'), ['le marchand', 'le présentateur', 'l’interprète'], 1, L('le présentateur / la présentatrice.', 'le présentateur / la présentatrice.')),
        text('w32d02-c2', 'grammar', 'media', L('Complete: La fête de la musique aura ___ le 21 juin.', 'Hoàn thành: Lễ hội âm nhạc sẽ diễn ___ ngày 21 tháng sáu.'), ['lieu'], L('avoir lieu = to take place — tomorrow’s word, met today.', 'avoir lieu = diễn ra — từ của ngày mai, gặp trước hôm nay.'), { frame: 'La fête de la musique aura ___ le 21 juin.' }),
        mcq('w32d02-c3', 'grammar', 'subjonctif', L('Review from week 31: Yuki veut que samedi … vite ! (venir)', 'Ôn tuần 31: Yuki muốn thứ bảy đến nhanh! (venir)'), ['vienne', 'viendra', 'vient'], 0, L('veut que → vienne.', 'veut que → vienne.')),
      ],
    },
  ],
};

day.provenance.created = '2026-12-01';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-12-01', by: 'Claude (AI acting as French teacher) + automated QA', notes: "Radio-speed number items checked TTS-safe (dix-huit/huit/vingt-huit all distinct words). la mairie glossed in the bulletin dialogue. Festival facts in the bulletin match day 3's feature (21 June, free, 18 h concerts). Answer positions rebalanced from 88%." };

require('./_culture')(day);
module.exports = day;
