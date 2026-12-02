// Week 30 · Day 4 — Grammar and writing: reported commands (dire de) and questions (ce que); the invitation relay. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-traduire', fr: 'traduire', pos: 'verb', ipa: 'tʁa.dɥiʁ', en: 'to translate', vi: 'dịch',
    ex: { fr: 'Linh traduit le message en vietnamien pour sa mère.', en: 'Linh translates the message into Vietnamese for her mother.', vi: 'Linh dịch tin nhắn sang tiếng Việt cho mẹ.' }, note: L('je traduis, nous traduisons, participle traduit.', 'Chia: je traduis, nous traduisons, phân từ traduit.') },
  { id: 'v-demande', fr: 'demande', pos: 'noun', gender: 'f', article: 'la', plural: 'demandes', ipa: 'də.mɑ̃d', en: 'request', vi: 'lời đề nghị, yêu cầu',
    ex: { fr: 'Une demande polie ouvre les portes.', en: 'A polite request opens doors.', vi: 'Một lời đề nghị lịch sự mở ra những cánh cửa.' }, note: L('The noun of demander — faire une demande.', 'Danh từ của demander — faire une demande.') },
  { id: 'v-ordre', fr: 'ordre', pos: 'noun', gender: 'm', article: 'l’', plural: 'ordres', ipa: 'ɔʁdʁ', en: 'order, command', vi: 'mệnh lệnh',
    ex: { fr: '« Viens ! », c’est un ordre ; « Tu peux venir ? », c’est une demande.', en: '“Come!” is an order; “Can you come?” is a request.', vi: '« Viens ! » là mệnh lệnh; « Tu peux venir ? » là lời đề nghị.' }, note: L('Also “order” as in tidiness: en ordre.', 'Cũng có nghĩa “trật tự”: en ordre.') },
  { id: 'v-de-la-part-de', fr: 'de la part de', pos: 'phrase', ipa: 'də la paʁ də', en: 'from, on behalf of', vi: 'thay mặt, từ (ai gửi)',
    ex: { fr: 'Un message pour toi, de la part de Bastien !', en: 'A message for you, from Bastien!', vi: 'Một tin nhắn cho bạn, từ Bastien!' }, note: L('On the phone: C’est de la part de qui ? = who is calling?', 'Trên điện thoại: C’est de la part de qui ? = ai đang gọi vậy ạ?') },
];

const day = {
  ...meta(30, 4, 'b1', L('Tell him to come: reported requests', 'Nhắn anh ấy đến nhé: truyền đạt lời đề nghị')),
  prerequisites: ['fr-b1-w30-d03'],
  outcomes: [
    { id: 'o-dire-de', ...L('Report commands and requests with dire / demander à quelqu’un DE + infinitive: Dis-lui de venir !', 'Truyền đạt mệnh lệnh và lời đề nghị với dire / demander à ai đó DE + nguyên mẫu: Dis-lui de venir !') },
    { id: 'o-ce-que', ...L('Report what-questions with ce que: « Qu’est-ce que tu fais ? » → Il demande ce que je fais.', 'Truyền đạt câu hỏi “cái gì” với ce que: « Qu’est-ce que tu fais ? » → Il demande ce que je fais.') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w30d04-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 6, 60: 8 }, outcomes: ['o-dire-de'],
      title: L('New words: requests in transit', 'Từ mới: những lời đề nghị đang trên đường'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w30d04-v-match', 'vocabulary', 'reported-speech', L('Match each word with its meaning.', 'Nối mỗi từ với nghĩa của nó.'),
          [['traduire', L('to translate', 'dịch')], ['la demande', L('the request', 'lời đề nghị')], ['l’ordre', L('the order', 'mệnh lệnh')], ['de la part de', L('on behalf of', 'thay mặt')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w30d04-v-e1', 'vocabulary', 'reported-speech', L('Au téléphone : « C’est de la … de qui ? »', 'Trên điện thoại: « C’est de la … de qui ? »'), ['part', 'demande', 'lecture'], 0, L('C’est de la part de qui ? = who is calling?', 'C’est de la part de qui ? = ai gọi đấy ạ?')),
      ],
    },
    {
      id: 'w30d04-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 13, 60: 17 }, outcomes: ['o-dire-de', 'o-ce-que'],
      title: L('Grammar: carrying orders and what-questions', 'Ngữ pháp: mang mệnh lệnh và câu hỏi “cái gì”'),
      grammarTopic: { id: 'g-indirect-commands', level: 'b1', title: L('Reported commands (dire de) and questions (ce que, où, quand)', 'Truyền đạt mệnh lệnh (dire de) và câu hỏi (ce que, où, quand)') },
      steps: [
        info('w30d04-g-i1', L('Three more pieces for the messenger', 'Ba mảnh ghép nữa cho người đưa tin'), [
          { t: 'table', head: [L('Direct', 'Trực tiếp'), L('Reported', 'Gián tiếp'), L('Tool', 'Công cụ')], rows: [
            ['« Viens samedi ! »', 'Il me dit de venir samedi.', 'dire à quelqu’un DE + infinitif'],
            ['« Répondez vite, s’il vous plaît. »', 'Elle nous demande de répondre vite.', 'demander à quelqu’un DE + infinitif'],
            ['« Qu’est-ce que tu fais ? »', 'Il demande ce que je fais.', 'qu’est-ce que → CE QUE'],
            ['« Où es-tu ? Quand arrives-tu ? »', 'Elle demande où je suis et quand j’arrive.', L('où, quand, pourquoi, comment stay', 'où, quand, pourquoi, comment giữ nguyên')]] },
          { t: 'p', text: L('An order loses its imperative and becomes an infinitive: Viens ! → de venir. A what-question loses its est-ce: qu’est-ce que → ce que. The other question words travel unchanged — but the question mark never survives.', 'Mệnh lệnh mất dạng mệnh lệnh thức và thành nguyên mẫu: Viens ! → de venir. Câu hỏi “cái gì” mất est-ce: qu’est-ce que → ce que. Các từ để hỏi khác đi nguyên vẹn — nhưng dấu chấm hỏi thì không bao giờ sống sót.') },
          { t: 'mistakes', rows: [
            ['Il me dit que viens samedi.', 'Il me dit de venir samedi.', L('An order → de + infinitive, never que + imperative.', 'Mệnh lệnh → de + nguyên mẫu, không bao giờ là que + mệnh lệnh thức.')],
            ['Elle demande qu’est-ce que je fais.', 'Elle demande ce que je fais.', L('est-ce disappears: ce que.', 'est-ce biến mất: ce que.')],
            ['Il demande où je suis ?', 'Il demande où je suis.', L('No question mark in a report.', 'Không có dấu chấm hỏi trong câu tường thuật.')]] },
        ]),
        mcq('w30d04-g-e1', 'grammar', 'reported-speech', L('« Rappelle-moi ce soir ! » → Elle me demande…', '« Rappelle-moi ce soir ! » → Elle me demande…'), ['que je la rappelle ce soir.', 'si je la rappelle ce soir.', 'de la rappeler ce soir.'], 2, L('An order → de + infinitive.', 'Mệnh lệnh → de + nguyên mẫu.')),
        text('w30d04-g-e2', 'grammar', 'reported-speech', L('Complete: « Qu’est-ce que tu manges ? » → Nam demande ___ ___ je mange.', 'Hoàn thành: « Qu’est-ce que tu manges ? » → Nam demande ___ ___ je mange.'), ['ce que'], L('qu’est-ce que → ce que.', 'qu’est-ce que → ce que.'), { frame: '« Qu’est-ce que tu manges ? » → Nam demande ___ ___ je mange.' }),
        mcq('w30d04-g-e3', 'grammar', 'reported-speech', L('« Où est le dossier ? » → Il demande…', '« Où est le dossier ? » → Il demande…'), ['où est le dossier.', 'ce que le dossier est.', 'si où est le dossier.'], 0, L('où travels unchanged.', 'où đi nguyên vẹn.')),
        mcq('w30d04-g-e4', 'grammar', 'reported-speech', L('« Apportez un dessert ! » → La grand-mère nous dit…', '« Apportez un dessert ! » → Bà bảo chúng tôi…'), ['que nous apportons un dessert.', 'd’apporter un dessert.', 'si nous apportons un dessert.'], 1, L('dire de + infinitive: d’apporter.', 'dire de + nguyên mẫu: d’apporter.')),
        order('w30d04-g-e5', 'grammar', 'reported-speech', L('Put the words in order: “Bastien asks Omar to reply quickly.”', 'Sắp xếp các từ: “Bastien nhờ Omar trả lời nhanh.”'),
          ['Bastien', 'demande', 'à', 'Omar', 'de', 'répondre', 'vite'], L('demander à quelqu’un de + infinitive.', 'demander à ai đó de + nguyên mẫu.'), ['répondre', 'Bastien', 'de', 'à', 'demande', 'vite', 'Omar']),
        mcq('w30d04-g-e6', 'grammar', 'reported-speech', L('Quelle phrase est correcte ?', 'Câu nào đúng?'), ['Elle demande qu’est-ce que tu fais.', 'Elle demande ce que tu fais.', 'Elle demande ce que fais-tu.'], 1, L('ce que + normal word order.', 'ce que + trật tự câu thường.')),
      ],
    },
    {
      id: 'w30d04-read', type: 'reading', skill: 'reading', minutes: { 45: 8, 60: 10 }, outcomes: ['o-dire-de'],
      title: L('Reading: the voicemail to relay', 'Đọc: tin nhắn thoại cần chuyển'),
      steps: [
        { id: 'w30d04-r-text1', kind: 'reading', heading: L('Le message de Bastien (vendredi 21 mai)', 'Tin nhắn của Bastien (thứ sáu, 21 tháng năm)'), words: 102, origin: 'original',
          intro: L('Bastien leaves Linh a voicemail — mission: relay it to Omar, who has no number for Bastien yet.', 'Bastien để lại cho Linh một tin nhắn thoại — nhiệm vụ: chuyển cho Omar, người chưa có số của Bastien.'),
          paras: [
            'Salut Linh, c’est Bastien ! Un service, s’il te plaît — c’est pour Grenoble.',
            'Tu peux parler à Omar ? Dis-lui que le voyage est le samedi 26 juin, train de 9 h 15, et que ma grand-mère invite tout le groupe — lui aussi, bien sûr !',
            'Demande-lui s’il est libre ce jour-là, et ce qu’il aime manger — ma grand-mère pose toujours cette question.',
            'Ah, et dis-lui de ne pas apporter d’argent : c’est la maison qui invite. Mais demande-lui d’apporter sa bonne humeur… et son numéro de téléphone pour moi !',
            'Merci Linh — tu es la meilleure messagère de Lyon. À jeudi !'],
          annotations: {
            'a-service': { fr: 'un service', en: 'a favour (rendre service)', vi: 'một việc nhờ vả', note: null },
            'a-bonne-humeur': { fr: 'la bonne humeur', en: 'good mood, good spirits', vi: 'tâm trạng vui vẻ', note: null } } },
        mcq('w30d04-r-q1', 'reading', 'reported-speech', L('What must Linh TELL Omar (dis-lui que…)?', 'Linh phải NÓI gì với Omar (dis-lui que…)?'), ['The trip date, the train, and that he is invited', 'That the trip is cancelled', 'That Bastien is ill'], 0, L('le 26 juin, train de 9 h 15, ma grand-mère invite tout le groupe.', 'le 26 juin, train de 9 h 15, ma grand-mère invite tout le groupe.'), { optionsVi: ['Ngày đi, chuyến tàu, và anh ấy được mời', 'Chuyến đi bị bỏ', 'Bastien bị ốm'] }),
        mcq('w30d04-r-q2', 'reading', 'reported-speech', L('What must Linh ASK Omar?', 'Linh phải HỎI gì Omar?'), ['If he has a car', 'What he thinks of Lyon', 'If he is free that day, and what he likes to eat'], 2, L('demande-lui s’il est libre… et ce qu’il aime manger.', 'demande-lui s’il est libre… et ce qu’il aime manger.'), { optionsVi: ['Anh ấy có ô tô không', 'Anh ấy nghĩ gì về Lyon', 'Anh ấy có rảnh hôm đó không, và thích ăn gì'] }),
        mcq('w30d04-r-q3', 'reading', 'reported-speech', L('« Dis-lui de ne pas apporter d’argent » — the reported negative order is…', '« Dis-lui de ne pas apporter d’argent » — mệnh lệnh phủ định được truyền đạt là…'), ['que ne pas apporter', 'de ne pas + infinitive', 'si pas d’argent'], 1, L('de NE PAS apporter: both parts before the infinitive.', 'de NE PAS apporter: cả hai phần đứng trước nguyên mẫu.'), { optionsVi: ['que ne pas apporter', 'de ne pas + nguyên mẫu', 'si pas d’argent'] }),
      ],
    },
    {
      id: 'w30d04-produce', type: 'production', skill: 'writing', minutes: { 45: 12, 60: 17 }, outcomes: ['o-dire-de', 'o-ce-que'],
      title: L('Writing: the relay email to Omar', 'Viết: email chuyển lời cho Omar'),
      steps: [
        info('w30d04-w-plan', L('Plan the relay', 'Lập dàn ý chuyển lời'), [
          { t: 'table', head: [L('Step', 'Bước'), L('Language', 'Ngôn ngữ')], rows: [
            [L('1. Who it is from', '1. Tin từ ai'), 'J’ai un message pour toi, de la part de Bastien.'],
            [L('2. The facts', '2. Các thông tin'), 'Il dit que… (date, train, invitation)'],
            [L('3. The questions', '3. Các câu hỏi'), 'Il demande si… et ce que…'],
            [L('4. The requests', '4. Các lời nhờ'), 'Il te demande de… et de ne pas…']] },
        ]),
        { id: 'w30d04-w1', kind: 'write', skill: 'writing',
          prompt: L('Write Linh’s email to Omar (60–80 words), relaying the whole voicemail: de la part de, il dit que…, il demande si…, ce que…, il te demande de… (and the negative one!).', 'Viết email của Linh gửi Omar (60–80 từ), chuyển toàn bộ tin nhắn thoại: de la part de, il dit que…, il demande si…, ce que…, il te demande de… (và cả lời nhờ phủ định!).'),
          model: 'Salut Omar ! Un message pour toi, de la part de Bastien. Il dit que le voyage à Grenoble est le samedi 26 juin, train de 9 h 15, et que sa grand-mère t’invite aussi. Il demande si tu es libre ce jour-là, et ce que tu aimes manger. Il te demande d’apporter ta bonne humeur et ton numéro — et de ne pas apporter d’argent : la maison invite ! Réponds vite — bisous, Linh.',
          hints: [{ re: "(?<![a-zà-ÿœ])de la part de(?![a-zà-ÿœ])", label: L('Who it is from.', 'Đã nói tin từ ai.'), miss: L('Open with: de la part de Bastien.', 'Mở đầu: de la part de Bastien.') },
            { re: "(?<![a-zà-ÿœ])(dit|disent) qu(e |[’\\x27])", label: L('The facts with dit que.', 'Đã có thông tin với dit que.'), miss: L('The facts: il dit que…', 'Thông tin: il dit que…') },
            { re: "(?<![a-zà-ÿœ])demande (si|s[’\\x27])|(?<![a-zà-ÿœ])ce que(?![a-zà-ÿœ])", label: L('The questions with si / ce que.', 'Đã có câu hỏi với si / ce que.'), miss: L('The questions: il demande si…, ce que…', 'Câu hỏi: il demande si…, ce que…') },
            { re: "(?<![a-zà-ÿœ])demande (de|d[’\\x27])|(?<![a-zà-ÿœ])de ne pas [a-zà-ÿœ]+", label: L('A request with de + infinitive.', 'Đã có lời nhờ với de + nguyên mẫu.'), miss: L('The requests: il te demande de… / de ne pas…', 'Lời nhờ: il te demande de… / de ne pas…') }],
          checklist: [L('All four tools: que, si, ce que, de + infinitive.', 'Cả bốn công cụ: que, si, ce que, de + nguyên mẫu.'), L('60 to 80 words.', 'Từ 60 đến 80 từ.')] },
      ],
    },
    {
      id: 'w30d04-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 6, 60: 8 }, outcomes: ['o-ce-que'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        mcq('w30d04-c1', 'grammar', 'reported-speech', L('« Qu’est-ce que vous faites dimanche ? » → Elle demande … nous faisons dimanche.', '« Qu’est-ce que vous faites dimanche ? » → Elle demande … nous faisons dimanche.'), ['ce que', 'qu’est-ce que', 'si'], 0, L('qu’est-ce que → ce que.', 'qu’est-ce que → ce que.')),
        text('w30d04-c2', 'grammar', 'reported-speech', L('Complete: « Ne sois pas en retard ! » → Linh dit à Bastien de ne pas ___ en retard.', 'Hoàn thành: « Ne sois pas en retard ! » → Linh dit à Bastien de ne pas ___ en retard.'), ['être'], L('The order becomes an infinitive: de ne pas être.', 'Mệnh lệnh thành nguyên mẫu: de ne pas être.'), { frame: '« Ne sois pas en retard ! » → Linh dit à Bastien de ne pas ___ en retard.' }),
        mcq('w30d04-c3', 'grammar', 'conditionnel', L('Review from week 27: Vous … traduire cette phrase, s’il vous plaît ? (poli)', 'Ôn tuần 27: Vous … traduire cette phrase, s’il vous plaît ? (lịch sự)'), ['pouvez', 'pourriez', 'pouviez'], 1, L('The polite conditional: pourriez.', 'Conditionnel lịch sự: pourriez.')),
      ],
    },
  ],
};

day.provenance.created = '2026-12-01';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-12-01', by: 'Claude (AI acting as French teacher) + automated QA', notes: "A Vietnamese fragment (-uire) in a conjugation note rewritten with whole forms; Réponds-vite lost its wrong hyphen; hủy caught again in an option. The negative reported order (de ne pas + infinitive) is taught and tested. The relay task pays off week 28's wish: Omar's invitation travels through Linh." };

require('./_culture')(day);
module.exports = day;
