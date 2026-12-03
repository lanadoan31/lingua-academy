// Week 32 · Day 4 — Grammar and writing: the résumé — shorten, keep the facts, name the source. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-resume', fr: 'résumé', pos: 'noun', gender: 'm', article: 'le', plural: 'résumés', ipa: 'ʁe.zy.me', en: 'summary', vi: 'bản tóm tắt',
    ex: { fr: 'Un bon résumé tient en quatre phrases.', en: 'A good summary fits in four sentences.', vi: 'Một bản tóm tắt tốt gói gọn trong bốn câu.' }, note: null },
  { id: 'v-resumer', fr: 'résumer', pos: 'verb', ipa: 'ʁe.zy.me', en: 'to summarise', vi: 'tóm tắt',
    ex: { fr: 'Résume l’article en trois lignes.', en: 'Summarise the article in three lines.', vi: 'Hãy tóm tắt bài báo trong ba dòng.' }, note: null },
  { id: 'v-essentiel', fr: 'essentiel', pos: 'noun', gender: 'm', article: 'l’', plural: 'essentiels', ipa: 'e.sɑ̃.sjɛl', en: 'the essential, the main point', vi: 'điều cốt yếu',
    ex: { fr: 'Garde l’essentiel, coupe le reste.', en: 'Keep the essential, cut the rest.', vi: 'Giữ điều cốt yếu, cắt phần còn lại.' }, note: L('Also an adjective: une information essentielle.', 'Cũng là tính từ: une information essentielle.') },
  { id: 'v-en-bref', fr: 'en bref', pos: 'phrase', ipa: 'ɑ̃ bʁɛf', en: 'in short', vi: 'nói ngắn gọn',
    ex: { fr: 'En bref : trois noms samedi, une fête le 21 juin.', en: 'In short: three names on Saturday, a festival on 21 June.', vi: 'Nói ngắn gọn: ba cái tên vào thứ bảy, một lễ hội ngày 21 tháng sáu.' }, note: L('The summariser’s opening word.', 'Từ mở đầu của người tóm tắt.') },
];

const day = {
  ...meta(32, 4, 'b1', L('Keep the essential: the art of the résumé', 'Giữ điều cốt yếu: nghệ thuật tóm tắt')),
  prerequisites: ['fr-b1-w32-d03'],
  outcomes: [
    { id: 'o-resume-method', ...L('Summarise a text in four moves: topic, who-what-when, the key fact with its source, the open door.', 'Tóm tắt một văn bản theo bốn bước: chủ đề, ai-gì-khi nào, sự kiện chính kèm nguồn, cánh cửa mở.') },
    { id: 'o-resume-write', ...L('Write a four-sentence résumé of a real article, in your own words.', 'Viết một bản tóm tắt bốn câu cho một bài báo thật, bằng lời của chính bạn.') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w32d04-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 6, 60: 8 }, outcomes: ['o-resume-method'],
      title: L('New words: the summariser’s knife', 'Từ mới: con dao của người tóm tắt'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w32d04-v-match', 'vocabulary', 'media', L('Match each word with its meaning.', 'Nối mỗi từ với nghĩa của nó.'),
          [['le résumé', L('the summary', 'bản tóm tắt')], ['résumer', L('to summarise', 'tóm tắt')], ['l’essentiel', L('the main point', 'điều cốt yếu')], ['en bref', L('in short', 'nói ngắn gọn')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w32d04-v-e1', 'vocabulary', 'media', L('Pour résumer, on garde…', 'Để tóm tắt, ta giữ lại…'), ['l’essentiel', 'les détails', 'la météo'], 0, L('Garde l’essentiel, coupe le reste.', 'Giữ điều cốt yếu, cắt phần còn lại.')),
      ],
    },
    {
      id: 'w32d04-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 13, 60: 17 }, outcomes: ['o-resume-method'],
      title: L('Grammar: four moves, no opinions', 'Ngữ pháp: bốn bước, không ý kiến'),
      grammarTopic: { id: 'g-resume-method', level: 'b1', title: L('The résumé method', 'Phương pháp tóm tắt') },
      steps: [
        info('w32d04-g-i1', L('The summariser’s contract', 'Bản giao kèo của người tóm tắt'), [
          { t: 'table', head: [L('Move', 'Bước'), L('Tool', 'Công cụ'), L('Example', 'Ví dụ')], rows: [
            [L('1. the topic, in one line', '1. chủ đề, một dòng'), 'L’article parle de… · Il s’agit de…', 'L’article parle de la fête de la musique.'],
            [L('2. who-what-when-where', '2. ai-gì-khi nào-ở đâu'), L('the first paragraph’s facts', 'các sự kiện của đoạn đầu'), 'Elle aura lieu le 21 juin, partout en France.'],
            [L('3. the key fact + its source', '3. sự kiện chính + nguồn'), 'd’après… · X déclare que…', 'D’après la mairie, les concerts commenceront à 18 h.'],
            [L('4. the open door', '4. cánh cửa mở'), 'en bref… · rendez-vous le…', 'En bref : rendez-vous le 21 juin.']] },
          { t: 'p', text: L('Three contract rules: your own words (no copying whole sentences); no opinions (a résumé reports, week 25 taught you the difference); and shorter — a quarter of the original is a good size.', 'Ba điều khoản: lời của chính bạn (không chép nguyên câu); không ý kiến (một bản tóm tắt chỉ tường thuật, tuần 25 đã dạy bạn sự khác biệt); và ngắn hơn — bằng một phần tư bản gốc là đẹp.') },
          { t: 'mistakes', rows: [
            ['Créée en 1982 par le ministère de la Culture, la fête a choisi le 21 juin, le jour le plus long de l’année.', 'La fête existe depuis 1982 ; elle a lieu le 21 juin.', L('Copying the article’s sentence: a résumé is a retelling in your own words, shorter — not a photocopy.', 'Chép nguyên câu của bài báo: tóm tắt là kể lại bằng lời của bạn, ngắn hơn — không phải bản photo.')],
            ['Je trouve cette fête magnifique !', 'La fête est gratuite et ouverte à tous.', L('No opinions in a résumé.', 'Không ý kiến trong bản tóm tắt.')],
            ['Les concerts commenceront à 18 heures, la place sera fermée aux voitures de 17 heures à minuit, et les cerises arrivent par paniers entiers.', 'Les concerts commenceront à 18 heures, place du marché.', L('Keeping every detail: keep the essential only and cut the rest — bravely.', 'Giữ mọi chi tiết: chỉ giữ điều cốt yếu và cắt phần còn lại — một cách dũng cảm.')]] },
        ]),
        mcq('w32d04-g-e1', 'grammar', 'media', L('La première phrase d’un résumé :', 'Câu đầu của một bản tóm tắt:'), ['La météo sera belle.', 'Je trouve la fête super.', 'L’article parle de la fête de la musique.'], 2, L('Move 1: the topic.', 'Bước 1: chủ đề.')),
        mcq('w32d04-g-e2', 'grammar', 'media', L('Dans un résumé, « Je pense que c’est une bonne idée » est…', 'Trong bản tóm tắt, « Je pense que c’est une bonne idée » là…'), ['obligatoire', 'interdit : c’est une opinion', 'le titre'], 1, L('A résumé reports; it does not judge.', 'Bản tóm tắt tường thuật; nó không phán xét.'), { optionsVi: ['bắt buộc', 'bị cấm: đó là ý kiến', 'là cái tít'] }),
        text('w32d04-g-e3', 'grammar', 'media', L('Complete: Il s’___ d’un article sur le concours de la médiathèque.', 'Hoàn thành: Il s’___ d’un article sur cuộc thi của thư viện.'), ['agit'], L('il s’agit de = it is about — the résumé’s opener.', 'il s’agit de = nói về — câu mở của bản tóm tắt.'), { frame: 'Il s’___ d’un article sur le concours de la médiathèque.' }),
        mcq('w32d04-g-e4', 'grammar', 'media', L('Un article de 200 mots → un résumé d’environ…', 'Một bài 200 từ → bản tóm tắt khoảng…'), ['50 mots', '150 mots', '200 mots'], 0, L('A quarter of the original.', 'Một phần tư bản gốc.')),
        order('w32d04-g-e5', 'grammar', 'media', L('Put the words in order: “In short: three names on Saturday.”', 'Sắp xếp các từ: “Nói ngắn gọn: ba cái tên vào thứ bảy.”'),
          ['En', 'bref', ':', 'trois', 'noms', 'samedi'], L('en bref opens the last move.', 'en bref mở bước cuối.'), ['noms', 'En', 'samedi', 'bref', 'trois', ':']),
        mcq('w32d04-g-e6', 'grammar', 'media', L('Quelle phrase garde la source ?', 'Câu nào giữ được nguồn?'), ['Les concerts commencent à 18 h.', 'Les concerts, c’est bien.', 'D’après la mairie, les concerts commencent à 18 h.'], 2, L('Move 3: fact + source.', 'Bước 3: sự kiện + nguồn.')),
      ],
    },
    {
      id: 'w32d04-read', type: 'reading', skill: 'reading', minutes: { 45: 8, 60: 10 }, outcomes: ['o-resume-method'],
      title: L('Reading: a résumé done right', 'Đọc: một bản tóm tắt chuẩn'),
      steps: [
        { id: 'w32d04-r-text1', kind: 'reading', heading: L('Le résumé de Linh (devoir du jeudi)', 'Bản tóm tắt của Linh (bài tập thứ năm)'), words: 67, origin: 'original',
          intro: L('Mme Dubois asked for a résumé of yesterday’s feature. Here is Linh’s — four moves, sixty-some words.', 'Cô Dubois yêu cầu tóm tắt bài báo hôm qua. Đây là bài của Linh — bốn bước, hơn sáu mươi từ.'),
          paras: [
            'L’article de la rubrique culture parle de la fête de la musique.',
            'Créée en 1982, elle aura lieu le lundi 21 juin, avec des concerts gratuits partout en France, ouverts à tous.',
            'D’après la mairie, les concerts du quartier commenceront à 18 heures, place du marché ; la bibliothécaire déclare que les trois histoires du concours seront lues à 21 heures.',
            'En bref : une grande soirée gratuite — rendez-vous le 21 juin.'],
          annotations: {} },
        mcq('w32d04-r-q1', 'reading', 'media', L('Which move is the first sentence?', 'Câu đầu là bước nào?'), ['The source', 'The topic', 'The open door'], 1, L('L’article parle de… — move 1.', 'L’article parle de… — bước 1.'), { optionsVi: ['Nguồn', 'Chủ đề', 'Cánh cửa mở'] }),
        mcq('w32d04-r-q2', 'reading', 'media', L('How many sources does Linh keep?', 'Linh giữ mấy nguồn?'), ['Two: the town and the librarian', 'None', 'Five'], 0, L('d’après la mairie… la bibliothécaire déclare que…', 'd’après la mairie… la bibliothécaire déclare que…'), { optionsVi: ['Hai: tòa thị chính và cô thủ thư', 'Không nguồn nào', 'Năm'] }),
        mcq('w32d04-r-q3', 'reading', 'media', L('What is missing — correctly! — from this résumé?', 'Điều gì vắng mặt — một cách đúng đắn! — trong bản tóm tắt này?'), ['The place', 'The date', 'Linh’s opinion'], 2, L('No opinions: the contract respected.', 'Không ý kiến: bản giao kèo được tôn trọng.'), { optionsVi: ['Địa điểm', 'Ngày', 'Ý kiến của Linh'] }),
      ],
    },
    {
      id: 'w32d04-produce', type: 'production', skill: 'writing', minutes: { 45: 12, 60: 17 }, outcomes: ['o-resume-write'],
      title: L('Writing: now you', 'Viết: đến lượt bạn'),
      steps: [
        info('w32d04-w-plan', L('Your article to summarise', 'Bài báo để bạn tóm tắt'), [
          { t: 'p', text: L('Summarise the week-30 article « Quarante-deux histoires vraies » (you read it in week 30, day 3): the jury of three readers and a bookseller reads every story twice; the level is very good; results in the paper on 5 June; the three best stories read at the fête de la musique; the librarian asks the neighbourhood to come.', 'Hãy tóm tắt bài báo của tuần 30 « Quarante-deux histoires vraies » (bạn đã đọc ở tuần 30, ngày 3): ban giám khảo gồm ba độc giả và một người bán sách đọc mỗi truyện hai lần; trình độ rất tốt; kết quả đăng báo ngày 5 tháng sáu; ba truyện hay nhất được đọc ở lễ hội âm nhạc; cô thủ thư mời khu phố đến dự.') },
        ]),
        { id: 'w32d04-w1', kind: 'write', skill: 'writing',
          prompt: L('Write the résumé (45–60 words): the four moves, your own words, at least one source, no opinions.', 'Viết bản tóm tắt (45–60 từ): bốn bước, lời của bạn, ít nhất một nguồn, không ý kiến.'),
          model: 'L’article parle du concours « Histoires vraies » de la médiathèque. Quarante-deux textes sont arrivés, et le jury — trois lecteurs et une libraire — lit chaque histoire deux fois. D’après la bibliothécaire, le niveau est très bon cette année. Les résultats arrivent le 5 juin ; les trois meilleures histoires seront lues à la fête de la musique. En bref : rendez-vous le 21 juin.',
          hints: [{ re: "(?<![a-zà-ÿœ])(parle (du|de la|de l[’\\x27]|des)|il s[’\\x27]agit)(?![a-zà-ÿœ])", label: L('Move 1: the topic.', 'Bước 1: chủ đề.'), miss: L('Open: L’article parle de…', 'Mở đầu: L’article parle de…') },
            { re: "(?<![a-zà-ÿœ])(d[’\\x27]après|selon)(?![a-zà-ÿœ])|(?<![a-zà-ÿœ])(déclare|annonce) qu(e |[’\\x27])", label: L('A fact with its source.', 'Đã có sự kiện kèm nguồn.'), miss: L('Keep a source: d’après…', 'Giữ một nguồn: d’après…') },
            { re: "(?<![a-zà-ÿœ])en bref(?![a-zà-ÿœ])|(?<![a-zà-ÿœ])rendez-vous(?![a-zà-ÿœ])", label: L('Move 4: the open door.', 'Bước 4: cánh cửa mở.'), miss: L('Close: en bref…, rendez-vous le…', 'Kết: en bref…, rendez-vous le…') }],
          checklist: [L('45 to 60 words — cut bravely.', 'Từ 45 đến 60 từ — cắt một cách dũng cảm.'), L('No opinions, no copied sentences.', 'Không ý kiến, không chép nguyên câu.')] },
      ],
    },
    {
      id: 'w32d04-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 6, 60: 8 }, outcomes: ['o-resume-method'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        mcq('w32d04-c1', 'grammar', 'media', L('Un résumé est…', 'Một bản tóm tắt là…'), ['plus long, avec des opinions', 'plus court que l’article, sans opinion', 'une copie de l’article'], 1, L('Shorter, factual, yours.', 'Ngắn hơn, đúng sự kiện, bằng lời của bạn.'), { optionsVi: ['dài hơn, có ý kiến', 'ngắn hơn bài báo, không ý kiến', 'một bản sao của bài báo'] }),
        text('w32d04-c2', 'grammar', 'media', L('Complete: Garde l’___, coupe le reste !', 'Hoàn thành: Giữ điều ___, cắt phần còn lại!'), ['essentiel'], L('l’essentiel — the summariser’s law.', 'l’essentiel — luật của người tóm tắt.'), { frame: 'Garde l’___, coupe le reste !' }),
        mcq('w32d04-c3', 'grammar', 'quantities', L('Review from week 29: Des détails ? Coupe — il y … a toujours trop !', 'Ôn tuần 29: Chi tiết ư? Cắt đi — lúc nào cũng thừa! Il y … a toujours trop !'), ['en', 'y', 'les'], 0, L('il y en a trop.', 'il y en a trop.')),
      ],
    },
  ],
};

day.provenance.created = '2026-12-01';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-12-01', by: 'Claude (AI acting as French teacher) + automated QA', notes: "Résumé contract (own words, no opinions, a quarter length) checked against the model, which satisfies all three hint regexes. The summarised article is week 30 day 3's own text — facts re-checked against it (42 texts, jury of three readers + a bookseller, each story read twice, results 5 June). Answer positions rebalanced from 80%." };

require('./_culture')(day);
module.exports = day;
