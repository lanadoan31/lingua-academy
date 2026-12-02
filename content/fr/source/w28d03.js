// Week 28 · Day 3 — Reading: the personality quiz « Prudent ou aventurier ? » — si questions and their profiles. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-caractere', fr: 'caractère', pos: 'noun', gender: 'm', article: 'le', plural: 'caractères', ipa: 'ka.ʁak.tɛʁ', en: 'character, personality', vi: 'tính cách',
    ex: { fr: 'Chaque réponse montre un peu de votre caractère.', en: 'Each answer shows a little of your character.', vi: 'Mỗi câu trả lời cho thấy một chút tính cách của bạn.' }, note: L('avoir bon caractère = to be easy-going.', 'avoir bon caractère = dễ tính.') },
  { id: 'v-aventurier', fr: 'aventurier / aventurière', pos: 'noun', gender: 'm', article: 'l’', plural: 'aventuriers', ipa: 'a.vɑ̃.ty.ʁje', en: 'adventurer', vi: 'người ưa phiêu lưu',
    ex: { fr: 'Une aventurière dirait oui tout de suite.', en: 'An adventurer would say yes at once.', vi: 'Một người ưa phiêu lưu sẽ nói có ngay lập tức.' }, note: L('From l’aventure (week 27).', 'Từ l’aventure (tuần 27).') },
  { id: 'v-curieux', fr: 'curieux / curieuse', pos: 'adjective', ipa: 'ky.ʁjø', en: 'curious', vi: 'tò mò, ham tìm hiểu',
    ex: { fr: 'Prudent mais curieux : le meilleur des caractères ?', en: 'Careful but curious: the best of characters?', vi: 'Thận trọng nhưng tò mò: tính cách tuyệt nhất chăng?' }, note: L('Feminine curieuse [ky.ʁjøz], like sérieux / sérieuse.', 'Giống cái curieuse [ky.ʁjøz], như sérieux / sérieuse.') },
  { id: 'v-risque', fr: 'risque', pos: 'noun', gender: 'm', article: 'le', plural: 'risques', ipa: 'ʁisk', en: 'risk', vi: 'rủi ro',
    ex: { fr: 'Sans petit risque, pas de grande histoire.', en: 'No small risk, no great story.', vi: 'Không có chút rủi ro thì chẳng có câu chuyện lớn nào.' }, note: null },
  { id: 'v-risquer', fr: 'risquer', pos: 'verb', ipa: 'ʁis.ke', en: 'to risk', vi: 'liều, mạo hiểm',
    ex: { fr: 'Pourquoi risquer un bon dîner ? — Pour l’aventure !', en: 'Why risk a good dinner? — For the adventure!', vi: 'Sao lại liều một bữa tối ngon? — Vì sự phiêu lưu!' }, note: L('risquer de + infinitive = to risk doing.', 'risquer de + nguyên mẫu = có nguy cơ làm gì.') },
  { id: 'v-securite', fr: 'sécurité', pos: 'noun', gender: 'f', article: 'la', plural: 'sécurités', ipa: 'se.ky.ʁi.te', en: 'safety, security', vi: 'sự an toàn',
    ex: { fr: 'Vous préférez la sécurité ou l’aventure ?', en: 'Do you prefer safety or adventure?', vi: 'Bạn thích sự an toàn hay sự phiêu lưu?' }, note: null },
  { id: 'v-test', fr: 'test', pos: 'noun', gender: 'm', article: 'le', plural: 'tests', ipa: 'tɛst', en: 'test, quiz', vi: 'bài trắc nghiệm',
    ex: { fr: 'Faites le test — trois questions, trois minutes.', en: 'Take the quiz — three questions, three minutes.', vi: 'Hãy làm bài trắc nghiệm — ba câu hỏi, ba phút.' }, note: null },
  { id: 'v-selon', fr: 'selon', pos: 'preposition', ipa: 'sə.lɔ̃', en: 'according to', vi: 'theo, dựa theo',
    ex: { fr: 'Selon le test, Léa est une aventurière.', en: 'According to the quiz, Léa is an adventurer.', vi: 'Theo bài trắc nghiệm, Léa là người ưa phiêu lưu.' }, note: L('selon moi = in my view — a cousin of à mon avis (week 25).', 'selon moi = theo tôi — họ hàng của à mon avis (tuần 25).') },
];

const day = {
  ...meta(28, 3, 'b1', L('Careful or adventurous? Reading the quiz', 'Thận trọng hay ưa phiêu lưu? Đọc bài trắc nghiệm')),
  prerequisites: ['fr-b1-w28-d02'],
  outcomes: [
    { id: 'o-read-quiz', ...L('Read a magazine quiz built on si questions and conditional answers, and follow its scoring.', 'Đọc một bài trắc nghiệm tạp chí xây trên câu hỏi si và câu trả lời ở conditionnel, và hiểu cách tính điểm.') },
    { id: 'o-apply-profiles', ...L('Match answers and people to the right profile (selon le test…).', 'Nối câu trả lời và con người với đúng hồ sơ tính cách (selon le test…).') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w28d03-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 6, 60: 8 }, outcomes: ['o-read-quiz'],
      title: L('New words: the quiz kit', 'Từ mới: bộ đồ nghề trắc nghiệm'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w28d03-v-match', 'vocabulary', 'personality', L('Match each word with its meaning.', 'Nối mỗi từ với nghĩa của nó.'),
          [['le caractère', L('the character', 'tính cách')], ['l’aventurier', L('the adventurer', 'người ưa phiêu lưu')], ['curieux', L('curious', 'tò mò')],
           ['le risque', L('the risk', 'rủi ro')], ['la sécurité', L('safety', 'sự an toàn')], ['selon', L('according to', 'theo')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w28d03-v-e1', 'vocabulary', 'personality', L('Le contraire du risque, c’est…', 'Trái nghĩa với rủi ro là…'), ['la sécurité', 'le caractère', 'le test'], 0, L('le risque ↔ la sécurité.', 'le risque ↔ la sécurité.')),
      ],
    },
    {
      id: 'w28d03-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 8, 60: 10 }, outcomes: ['o-read-quiz'],
      title: L('Grammar: how a quiz talks to you', 'Ngữ pháp: bài trắc nghiệm nói với bạn thế nào'),
      grammarTopic: { id: 'g-si-reading', level: 'b1', title: L('Reading si questions and conditional answers', 'Đọc câu hỏi si và câu trả lời ở conditionnel') },
      steps: [
        info('w28d03-g-i1', L('The quiz formula', 'Công thức của bài trắc nghiệm'), [
          { t: 'p', text: L('Magazine quizzes love the imagined machine: Si un ami proposait…, qu’est-ce que vous feriez ? Every answer is a conditionnel (je dirais, je demanderais), because nothing has really happened — you are only trying on a situation, like a jacket. The profiles then use selon: selon le test, vous êtes…', 'Trắc nghiệm tạp chí rất thích cỗ máy tưởng tượng: Si un ami proposait…, qu’est-ce que vous feriez ? Mọi câu trả lời đều ở conditionnel (je dirais, je demanderais), vì chưa có gì thật sự xảy ra — bạn chỉ đang ướm thử một tình huống, như thử một chiếc áo. Phần hồ sơ sau đó dùng selon: selon le test, vous êtes…') },
          { t: 'tip', text: L('Reader’s reflex: when you see si + imparfait at the start of a question, expect -rais / -rait answers below it.', 'Phản xạ của người đọc: thấy si + imparfait ở đầu câu hỏi, hãy chờ các câu trả lời -rais / -rait bên dưới.') },
        ]),
        mcq('w28d03-g-e1', 'grammar', 'si-clauses', L('« Si un ami proposait un voyage demain… » — the situation is…', '« Si un ami proposait un voyage demain… » — tình huống này…'), ['really planned', 'imagined, to test your character', 'in the past'], 1, L('proposait: the imagined machine — a fitting room for situations.', 'proposait: cỗ máy tưởng tượng — phòng thử tình huống.'), { optionsVi: ['đã được lên kế hoạch thật', 'tưởng tượng, để thử tính cách bạn', 'trong quá khứ'] }),
        text('w28d03-g-e2', 'grammar', 'si-clauses', L('Complete with dire: Une aventurière ___ oui tout de suite. (conditionnel)', 'Hoàn thành với dire: Une aventurière ___ oui tout de suite. (conditionnel)'), ['dirait'], L('dire → je dirai (futur) → elle dirait.', 'dire → je dirai (futur) → elle dirait.'), { frame: 'Une aventurière ___ oui tout de suite.' }),
        mcq('w28d03-g-e3', 'grammar', 'si-clauses', L('Pourquoi le quiz n’écrit-il PAS « Si un ami propose un voyage, qu’est-ce que vous ferez ? »', 'Vì sao bài trắc nghiệm KHÔNG viết « Si un ami propose un voyage, qu’est-ce que vous ferez ? »'), ['That sentence is wrong French', 'The real machine would make it a real plan, not a thought game', 'ferez does not exist'], 1, L('Both machines are correct French — but the quiz plays with imagined worlds.', 'Cả hai cỗ máy đều đúng ngữ pháp — nhưng trắc nghiệm chơi với thế giới tưởng tượng.'), { optionsVi: ['Câu đó sai tiếng Pháp', 'Cỗ máy thật sẽ biến nó thành kế hoạch thật, không còn là trò chơi tư duy', 'Không có dạng ferez'] }),
        mcq('w28d03-g-e4', 'grammar', 'personality', L('« Selon le test, vous êtes prudent. » — selon veut dire…', '« Selon le test, vous êtes prudent. » — selon nghĩa là…'), ['according to', 'against', 'without'], 0, L('selon = according to.', 'selon = theo.'), { optionsVi: ['theo', 'chống lại', 'không có'] }),
      ],
    },
    {
      id: 'w28d03-read', type: 'reading', skill: 'reading', minutes: { 45: 18, 60: 24 }, outcomes: ['o-read-quiz', 'o-apply-profiles'],
      title: L('Reading: the quiz and the profiles', 'Đọc: bài trắc nghiệm và các hồ sơ'),
      steps: [
        { id: 'w28d03-r-text1', kind: 'reading', heading: L('« Prudent ou aventurier ? » — le test de Bonjour Matin', '« Thận trọng hay ưa phiêu lưu? » — bài trắc nghiệm của Bonjour Matin'), words: 135, origin: 'original',
          intro: L('Léa cut this quiz out of Bonjour Matin for the group. Three questions — count your points.', 'Léa cắt bài trắc nghiệm này từ Bonjour Matin cho cả nhóm. Ba câu hỏi — hãy đếm điểm của bạn.'),
          paras: [
            'Prudent ou aventurier ? Faites le test — et comptez vos points : a = 3, b = 2, c = 1.',
            '1. Un ami vous téléphone : « Et si on partait demain à la mer ? » — a) Je dirais oui tout de suite ! b) Je demanderais d’abord le prix et la météo. c) Je dirais non, poliment : j’aime mes week-ends tranquilles.',
            '2. Au restaurant, quel plat est-ce que vous choisiriez ? — a) Le plat que je ne connais pas : quelle aventure ! b) Un plat nouveau, mais pas trop étrange. c) Mon plat préféré, comme toujours. Pourquoi risquer un bon dîner ?',
            '3. Si vous gagniez un billet d’avion pour demain matin… — a) Je ferais ma valise ce soir ! b) Je regarderais d’abord la destination. c) Je donnerais le billet à un ami plus courageux.',
            'Vos points sont prêts ? Les trois caractères sont à la page suivante.'],
          annotations: {
            'a-destination': { fr: 'la destination', en: 'the destination (week 12: à destination de)', vi: 'điểm đến (tuần 12: à destination de)', note: null },
            'a-courageux': { fr: 'courageux / courageuse', en: 'brave — from le courage (week 27)', vi: 'can đảm — từ le courage (tuần 27)', note: null } } },
        mcq('w28d03-r-q1', 'reading', 'personality', L('How do you count the points?', 'Tính điểm thế nào?'), ['a = 1, b = 2, c = 3', 'a = 3, b = 2, c = 1', 'Every answer = 1 point'], 1, L('a = 3, b = 2, c = 1.', 'a = 3, b = 2, c = 1.'), { optionsVi: ['a = 1, b = 2, c = 3', 'a = 3, b = 2, c = 1', 'Mỗi câu trả lời = 1 điểm'] }),
        mcq('w28d03-r-q2', 'reading', 'si-clauses', L('« Quel plat est-ce que vous choisiriez ? » — choisiriez, because…', '« Quel plat est-ce que vous choisiriez ? » — choisiriez, vì…'), ['the dinner is imagined, not real', 'the quiz is impolite', 'it happened yesterday'], 0, L('The whole quiz lives in the imagined machine.', 'Cả bài trắc nghiệm sống trong cỗ máy tưởng tượng.'), { optionsVi: ['bữa tối là tưởng tượng, không có thật', 'bài trắc nghiệm bất lịch sự', 'việc đó xảy ra hôm qua'] }),
        mcq('w28d03-r-q3', 'reading', 'personality', L('Which answer in question 2 avoids ALL risk?', 'Câu trả lời nào ở câu 2 tránh MỌI rủi ro?'), ['a — the unknown dish', 'b — new but not too strange', 'c — the usual favourite'], 2, L('Mon plat préféré, comme toujours.', 'Mon plat préféré, comme toujours.'), { optionsVi: ['a — món chưa biết', 'b — món mới nhưng không quá lạ', 'c — món ưa thích như mọi khi'] }),
        { id: 'w28d03-r-text2', kind: 'reading', heading: L('Vos résultats : trois caractères', 'Kết quả của bạn: ba kiểu tính cách'), words: 105, origin: 'original',
          intro: L('The profiles page. Which one are you — and which one is Bastien?', 'Trang hồ sơ tính cách. Bạn là kiểu nào — và Bastien là kiểu nào?'),
          paras: [
            '7 à 9 points — L’aventurier, l’aventurière. Si la vie proposait un voyage par jour, vous diriez toujours oui. Vous adorez le risque et les plats inconnus. Petit conseil : la météo existe, regardez-la de temps en temps !',
            '5 à 6 points — Curieux, mais prudent. Vous aimeriez tout essayer — après une ou deux questions. Avec vous, les voyages sont beaux ET bien organisés. Le groupe idéal ? Un aventurier, et vous.',
            '3 à 4 points — L’ami de la sécurité. Pour vous, le bonheur est une chose tranquille : une maison chaude, un plat préféré, des amis connus. Petit conseil : une fois par mois, dites oui à une petite aventure. Vous seriez surpris !'],
          annotations: {
            'a-essayer': { fr: 'essayer', en: 'to try (week 10: trying on clothes)', vi: 'thử (tuần 10: thử quần áo)', note: null },
            'a-organise': { fr: 'organisé / organisée', en: 'organised — from organiser (week 11)', vi: 'có tổ chức — từ organiser (tuần 11)', note: null } } },
        mcq('w28d03-r-q4', 'reading', 'personality', L('With 8 points, selon le test, you are…', 'Với 8 điểm, selon le test, bạn là…'), ['the safety friend', 'curious but careful', 'the adventurer'], 2, L('7 à 9 points — l’aventurier.', '7 à 9 points — l’aventurier.'), { optionsVi: ['người bạn của sự an toàn', 'tò mò nhưng thận trọng', 'người ưa phiêu lưu'] }),
        mcq('w28d03-r-q5', 'reading', 'personality', L('What advice does the quiz give the safety friend?', 'Bài trắc nghiệm khuyên gì người bạn của sự an toàn?'), ['Stay home more', 'Say yes to a small adventure once a month', 'Buy a plane ticket'], 1, L('une fois par mois, dites oui à une petite aventure.', 'une fois par mois, dites oui à une petite aventure.'), { optionsVi: ['Ở nhà nhiều hơn', 'Mỗi tháng một lần nói có với một cuộc phiêu lưu nhỏ', 'Mua vé máy bay'] }),
        mcq('w28d03-r-q6', 'reading', 'personality', L('« Vous aimeriez tout essayer — après une ou deux questions » describes…', '« Vous aimeriez tout essayer — après une ou deux questions » mô tả…'), ['curious but careful', 'the adventurer', 'the safety friend'], 0, L('The 5–6 point profile: questions first, then yes.', 'Hồ sơ 5–6 điểm: hỏi trước, rồi mới đồng ý.'), { optionsVi: ['tò mò nhưng thận trọng', 'người ưa phiêu lưu', 'người bạn của sự an toàn'] }),
        mcq('w28d03-r-q7', 'reading', 'personality', L('Think of week 19: Linh compared prices and refused the 6:30 train. Selon le test, elle est plutôt…', 'Nhớ lại tuần 19: Linh so sánh giá và từ chối chuyến tàu 6 h 30. Selon le test, cô ấy thiên về kiểu…'), ['aventurière', 'curieuse mais prudente', 'amie de la sécurité'], 1, L('Questions first, then a well-organised trip — the middle profile.', 'Hỏi trước, rồi một chuyến đi được tổ chức tốt — hồ sơ ở giữa.'), { optionsVi: ['ưa phiêu lưu', 'tò mò nhưng thận trọng', 'bạn của sự an toàn'] }),
        mcq('w28d03-r-q8', 'reading', 'si-clauses', L('« Si la vie proposait un voyage par jour, vous diriez toujours oui. » — which machine?', '« Si la vie proposait un voyage par jour, vous diriez toujours oui. » — cỗ máy nào?'), ['Real (présent → futur)', 'Imagined (imparfait → conditionnel)'], 1, L('proposait… diriez: fully imagined.', 'proposait… diriez: hoàn toàn tưởng tượng.'), { optionsVi: ['Thật (présent → futur)', 'Tưởng tượng (imparfait → conditionnel)'] }),
      ],
    },
    {
      id: 'w28d03-produce', type: 'production', skill: 'writing', minutes: { 45: 7, 60: 10 }, outcomes: ['o-read-quiz'],
      title: L('Writing: your own quiz question', 'Viết: câu trắc nghiệm của riêng bạn'),
      steps: [
        { id: 'w28d03-w1', kind: 'write', skill: 'writing',
          prompt: L('Write ONE quiz question of your own: a si + imparfait situation, then three answers a) b) c) in the conditionnel, from adventurous to careful.', 'Viết MỘT câu trắc nghiệm của riêng bạn: một tình huống si + imparfait, rồi ba câu trả lời a) b) c) ở conditionnel, từ liều lĩnh đến thận trọng.'),
          model: 'Si un ami vous proposait de chanter avec lui à la fête de la musique… — a) Je dirais oui et je commencerais ce soir ! b) Je demanderais d’abord la chanson — et le nombre de personnes dans le public. c) Je resterais dans le public, avec un grand sourire.',
          hints: [{ re: "(?<![a-zà-ÿœ])si [a-zà-ÿœ’ ]{0,28}(ait|aient|iez)(?![a-zà-ÿœ])", label: L('A si + imparfait situation.', 'Đã có tình huống si + imparfait.'), miss: L('Open with: Si un ami vous proposait…', 'Mở đầu: Si un ami vous proposait…') },
            { re: "(?<![a-zà-ÿœ])[a-zà-ÿœ]+r(ais|ait|ions|aient)(?![a-zà-ÿœ])", label: L('Conditional answers.', 'Đã có câu trả lời ở conditionnel.'), miss: L('Answer in the conditionnel: je dirais…, je resterais…', 'Trả lời ở conditionnel: je dirais…, je resterais…') }],
          checklist: [L('Three answers, three temperatures: adventurous → careful.', 'Ba câu trả lời, ba nhiệt độ: liều lĩnh → thận trọng.'), L('Conditionnel in every answer.', 'Conditionnel trong mọi câu trả lời.')] },
      ],
    },
    {
      id: 'w28d03-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 6, 60: 8 }, outcomes: ['o-apply-profiles'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        mcq('w28d03-c1', 'vocabulary', 'personality', L('Il demande toujours le programme avant de dire oui : il est…', 'Anh ấy luôn hỏi lịch trình trước khi đồng ý: anh ấy…'), ['curieux mais prudent', 'aventurier', 'perdant'], 0, L('Questions first — the middle profile.', 'Hỏi trước — hồ sơ ở giữa.')),
        text('w28d03-c2', 'grammar', 'si-clauses', L('Complete with choisir: Au restaurant, qu’est-ce que tu ___ ? (conditionnel)', 'Hoàn thành với choisir: Au restaurant, qu’est-ce que tu ___ ? (conditionnel)'), ['choisirais'], L('choisir → je choisirai → tu choisirais.', 'choisir → je choisirai → tu choisirais.'), { frame: 'Au restaurant, qu’est-ce que tu ___ ?' }),
        mcq('w28d03-c3', 'grammar', 'opinions', L('Review from week 25: …, cette ville est plus belle au printemps. (in my view)', 'Ôn tuần 25: …, cette ville est plus belle au printemps. (theo tôi)'), ['Selon moi', 'Chez moi', 'Sans moi'], 0, L('selon moi = à mon avis.', 'selon moi = à mon avis.')),
      ],
    },
  ],
};

day.provenance.created = '2026-12-01';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-12-01', by: 'Claude (AI acting as French teacher) + automated QA', notes: "découverte and spectateurs (untaught) replaced; refuser kept out of day 3 (it is taught day 5) by using je dirais non. Scoring and profiles are internally consistent (a=3…c=1; 7–9 / 5–6 / 3–4 covers all results of three questions). The week-19 callback (Linh refused the 6:30 train) matches her file. Answer positions rebalanced from 57%." };

require('./_culture')(day);
module.exports = day;
