// Week 27 · Day 4 — Grammar and writing: the advice toolbox; answering Omar’s message. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-patron', fr: 'patron / patronne', pos: 'noun', gender: 'm', article: 'le', plural: 'patrons', ipa: 'pa.tʁɔ̃', en: 'boss, owner', vi: 'ông chủ / bà chủ',
    ex: { fr: 'Omar voudrait parler avec son patron.', en: 'Omar would like to talk with his boss.', vi: 'Omar muốn nói chuyện với ông chủ của mình.' }, note: L('Feminine: la patronne [pa.tʁɔn].', 'Giống cái: la patronne [pa.tʁɔn].') },
  { id: 'v-economiser', fr: 'économiser', pos: 'verb', ipa: 'e.kɔ.nɔ.mi.ze', en: 'to save (money)', vi: 'tiết kiệm (tiền)',
    ex: { fr: 'Il économise cinquante euros chaque mois.', en: 'He saves fifty euros every month.', vi: 'Anh ấy tiết kiệm năm mươi euro mỗi tháng.' }, note: null },
  { id: 'v-prudent', fr: 'prudent / prudente', pos: 'adjective', ipa: 'pʁy.dɑ̃', en: 'careful, cautious', vi: 'thận trọng',
    ex: { fr: 'Sois prudent : garde ton travail pour le moment.', en: 'Be careful: keep your job for now.', vi: 'Hãy thận trọng: tạm thời cứ giữ công việc của bạn.' }, note: L('Feminine prudente [pʁy.dɑ̃t].', 'Giống cái prudente [pʁy.dɑ̃t].') },
  { id: 'v-etape', fr: 'étape', pos: 'noun', gender: 'f', article: 'l’', plural: 'étapes', ipa: 'e.tap', en: 'step, stage', vi: 'bước, chặng',
    ex: { fr: 'La première étape ? Parler avec son patron.', en: 'The first step? Talking with his boss.', vi: 'Bước đầu tiên ư? Nói chuyện với ông chủ.' }, note: L('une étape après l’autre = one step at a time.', 'une étape après l’autre = từng bước một.') },
  { id: 'v-courage', fr: 'courage', pos: 'noun', gender: 'm', article: 'le', plural: 'courages', ipa: 'ku.ʁaʒ', en: 'courage', vi: 'can đảm, dũng khí',
    ex: { fr: 'Bon courage pour ton projet !', en: 'Good luck with your project!', vi: 'Chúc bạn vững vàng với dự định của mình!' }, note: L('Bon courage ! = the French cheer for any hard task.', 'Bon courage ! = lời cổ vũ kiểu Pháp cho mọi việc khó.') },
  { id: 'v-decision', fr: 'décision', pos: 'noun', gender: 'f', article: 'la', plural: 'décisions', ipa: 'de.si.zjɔ̃', en: 'decision', vi: 'quyết định',
    ex: { fr: 'C’est une grande décision — prends ton temps.', en: 'It’s a big decision — take your time.', vi: 'Đó là một quyết định lớn — cứ từ từ.' }, note: L('prendre une décision = to make a decision (from décider, week 22).', 'prendre une décision = đưa ra quyết định (từ décider, tuần 22).') },
  { id: 'v-louer', fr: 'louer', pos: 'verb', ipa: 'lwe', en: 'to rent', vi: 'thuê',
    ex: { fr: 'Louer un restaurant coûte cher à Lyon.', en: 'Renting a restaurant is expensive in Lyon.', vi: 'Thuê một nhà hàng ở Lyon thì đắt đỏ.' }, note: L('What you pay is le loyer (week 18).', 'Số tiền phải trả là le loyer (tuần 18).') },
  { id: 'v-sinon', fr: 'sinon', pos: 'conjunction', ipa: 'si.nɔ̃', en: 'otherwise, or else', vi: 'nếu không thì',
    ex: { fr: 'Pars maintenant, sinon tu vas être en retard !', en: 'Leave now, or else you’ll be late!', vi: 'Đi ngay đi, nếu không bạn sẽ trễ đấy!' }, note: null },
];

const day = {
  ...meta(27, 4, 'b1', L('The advice toolbox: Omar’s big dream', 'Hộp công cụ lời khuyên: giấc mơ lớn của Omar')),
  prerequisites: ['fr-b1-w27-d03'],
  outcomes: [
    { id: 'o-advice-tools', ...L('Give advice five ways: tu devrais, tu pourrais, il faudrait, je te conseille de, à ta place je + conditionnel.', 'Khuyên theo năm cách: tu devrais, tu pourrais, il faudrait, je te conseille de, à ta place je + conditionnel.') },
    { id: 'o-advice-reply', ...L('Write a warm reply to a friend asking for advice: react, advise, warn (sinon), encourage.', 'Viết thư trả lời ấm áp cho một người bạn xin lời khuyên: phản hồi, khuyên, cảnh báo (sinon), động viên.') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w27d04-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 6, 60: 8 }, outcomes: ['o-advice-tools'],
      title: L('New words: the project kit', 'Từ mới: bộ đồ nghề cho dự định'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w27d04-v-match', 'vocabulary', 'obligation', L('Match each word with its meaning.', 'Nối mỗi từ với nghĩa của nó.'),
          [['le patron', L('the boss', 'ông chủ')], ['économiser', L('to save money', 'tiết kiệm')], ['prudent', L('careful', 'thận trọng')],
           ['l’étape', L('the step', 'bước, chặng')], ['la décision', L('the decision', 'quyết định')], ['louer', L('to rent', 'thuê')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w27d04-v-e1', 'vocabulary', 'obligation', L('Avant un grand projet, il est… de garder son travail.', 'Trước một dự định lớn, giữ công việc hiện tại là điều…'), ['prudent', 'imaginaire', 'gêné'], 0, L('prudent = careful — the friend of big dreams.', 'prudent = thận trọng — người bạn của những giấc mơ lớn.')),
      ],
    },
    {
      id: 'w27d04-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 13, 60: 17 }, outcomes: ['o-advice-tools'],
      title: L('Grammar: five ways to say “you should”', 'Ngữ pháp: năm cách nói “bạn nên”'),
      grammarTopic: { id: 'g-advice-toolbox', level: 'b1', title: L('The advice toolbox in the conditionnel', 'Hộp công cụ lời khuyên với conditionnel') },
      steps: [
        info('w27d04-g-i1', L('Pick your tool', 'Chọn công cụ của bạn'), [
          { t: 'objective', text: L('In week 20 you learned strong advice: il faut, tu dois, the imperative. Today, the gentle versions — the ones friends actually use.', 'Ở tuần 20 bạn đã học lời khuyên mạnh: il faut, tu dois, mệnh lệnh thức. Hôm nay là các phiên bản dịu dàng — thứ bạn bè thật sự dùng.') },
          { t: 'table', head: [L('Tool', 'Công cụ'), L('Example', 'Ví dụ'), L('Feel', 'Cảm giác')], rows: [
            ['tu devrais / vous devriez + infinitif', 'Tu devrais parler avec ton patron.', L('gentle advice', 'lời khuyên dịu')],
            ['tu pourrais / vous pourriez + infinitif', 'Tu pourrais économiser un peu chaque mois.', L('a possibility, an idea', 'một khả năng, một ý tưởng')],
            ['il faudrait + infinitif', 'Il faudrait être prudent.', L('general, soft il faut', 'il faut phiên bản mềm, chung chung')],
            ['je te conseille de + infinitif (week 20)', 'Je te conseille de prendre ton temps.', L('direct but kind', 'thẳng mà vẫn tử tế')],
            ['à ta place, je + conditionnel', 'À ta place, je demanderais les prix.', L('“if I were you”', '“nếu tôi là bạn”')]] },
          { t: 'mistakes', rows: [
            ['Tu devrais vas voir ton patron.', 'Tu devrais aller voir ton patron.', L('After devrais: the infinitive, always.', 'Sau devrais: luôn là động từ nguyên mẫu.')],
            ['À ta place, je prends mon temps.', 'À ta place, je prendrais mon temps.', L('à ta place opens an imagined world → conditionnel.', 'à ta place mở ra một thế giới tưởng tượng → conditionnel.')],
            ['Tu devais parler avec elle. (advice)', 'Tu devrais parler avec elle.', L('devais = imparfait (past); the advice form keeps the r: devrais.', 'devais = imparfait (quá khứ); dạng lời khuyên giữ chữ r: devrais.')]] },
        ]),
        mcq('w27d04-g-e1', 'grammar', 'obligation', L('Conseil doux : « Tu … parler avec ta patronne. »', 'Lời khuyên dịu: « Tu … parler avec ta patronne. »'), ['devais', 'devrais', 'dois'], 1, L('devrais — the r makes it advice, not past.', 'devrais — chữ r biến nó thành lời khuyên, không phải quá khứ.')),
        text('w27d04-g-e2', 'grammar', 'obligation', L('Complete with demander: À ta place, je ___ d’abord les prix. (conditionnel)', 'Hoàn thành với demander: À ta place, je ___ d’abord les prix. (conditionnel)'), ['demanderais'], L('à ta place + je + conditionnel.', 'à ta place + je + conditionnel.'), { frame: 'À ta place, je ___ d’abord les prix.' }),
        mcq('w27d04-g-e3', 'grammar', 'obligation', L('Quelle phrase est correcte ?', 'Câu nào đúng?'), ['Tu devrais vas au marché.', 'Tu devrais allé au marché.', 'Tu devrais aller au marché.'], 2, L('devrais + infinitive: aller.', 'devrais + nguyên mẫu: aller.')),
        text('w27d04-g-e4', 'grammar', 'obligation', L('Complete with falloir: Il ___ être prudent avec ce loyer. (conditionnel)', 'Hoàn thành với falloir: Il ___ être prudent avec ce loyer. (conditionnel)'), ['faudrait'], L('il faut → il faudrait: the soft version.', 'il faut → il faudrait: phiên bản mềm.'), { frame: 'Il ___ être prudent avec ce loyer.' }),
        mcq('w27d04-g-e5', 'grammar', 'obligation', L('« Je te conseille … prendre ton temps. »', '« Je te conseille … prendre ton temps. »'), ['à', 'de', 'pour'], 1, L('conseiller DE + infinitive (week 20).', 'conseiller DE + nguyên mẫu (tuần 20).')),
        order('w27d04-g-e6', 'grammar', 'obligation', L('Put the words in order: “You could save a little every month.”', 'Sắp xếp các từ: “Bạn có thể tiết kiệm một chút mỗi tháng.”'),
          ['Tu', 'pourrais', 'économiser', 'un', 'peu', 'chaque', 'mois'], L('pourrais + infinitive: the idea tool.', 'pourrais + nguyên mẫu: công cụ gợi ý.'), ['économiser', 'Tu', 'chaque', 'un', 'pourrais', 'mois', 'peu'], { alts: [['chaque', 'mois', 'Tu', 'pourrais', 'économiser', 'un', 'peu']] }),
      ],
    },
    {
      id: 'w27d04-read', type: 'reading', skill: 'reading', minutes: { 45: 8, 60: 10 }, outcomes: ['o-advice-reply'],
      title: L('Reading: Omar’s message', 'Đọc: tin nhắn của Omar'),
      steps: [
        { id: 'w27d04-r-text1', kind: 'reading', heading: L('Le message d’Omar (jeudi soir)', 'Tin nhắn của Omar (tối thứ năm)'), words: 107, origin: 'original',
          intro: L('Thursday 29 April. At the exchange evening, Linh finally introduced Omar to Minh — two restaurant dreams at one table. Later that night, Omar writes to them both.', 'Thứ năm, ngày 29 tháng tư. Ở buổi trao đổi ngôn ngữ, Linh cuối cùng đã giới thiệu Omar với Minh — hai giấc mơ nhà hàng ở cùng một bàn. Đêm đó, Omar nhắn cho cả hai.'),
          paras: [
            'Chers Linh et Minh, merci pour cette soirée !',
            'Minh, ton rêve de café près de la mer est très beau — et tu as compris le mien. Voilà ma question. Mon patron veut me donner plus d’heures au restaurant : plus de travail, plus d’argent. Mais mon rêve, c’est MA cuisine : les plats de ma mère, comme à Rabat.',
            'Un petit restaurant est à louer dans mon quartier, pas cher. Alors, qu’est-ce que vous feriez ? Est-ce que je devrais dire non à mon patron ? Est-ce que je devrais louer tout de suite ?',
            'J’ai besoin de vos conseils — et d’un peu de courage.',
            'Omar'],
          annotations: {
            'a-le-mien': { fr: 'le mien', en: 'mine (= my dream)', vi: 'cái của tôi (= giấc mơ của tôi)', note: L('A possessive pronoun — you will study these later; here, just read it.', 'Đại từ sở hữu — bạn sẽ học sau; ở đây chỉ cần hiểu khi đọc.') },
            'a-a-louer': { fr: 'à louer', en: 'for rent', vi: 'cho thuê', note: L('The little ad formula: à louer, à vendre.', 'Công thức rao vặt: à louer (cho thuê), à vendre (cần bán).') } } },
        mcq('w27d04-r-q1', 'reading', 'obligation', L('What does Omar’s boss offer?', 'Ông chủ của Omar đề nghị gì?'), ['A holiday', 'More hours and more money', 'A new restaurant'], 1, L('plus d’heures… plus de travail, plus d’argent.', 'plus d’heures… plus de travail, plus d’argent.'), { optionsVi: ['Một kỳ nghỉ', 'Thêm giờ làm và thêm tiền', 'Một nhà hàng mới'] }),
        mcq('w27d04-r-q2', 'reading', 'obligation', L('What makes the decision urgent?', 'Điều gì khiến quyết định trở nên gấp?'), ['A small restaurant is for rent in his neighbourhood', 'His boss is angry', 'His mother is arriving'], 0, L('Un petit restaurant est à louer dans son quartier.', 'Un petit restaurant est à louer dans son quartier.'), { optionsVi: ['Một nhà hàng nhỏ đang cho thuê trong khu phố', 'Ông chủ đang giận', 'Mẹ anh ấy sắp đến'] }),
        mcq('w27d04-r-q3', 'reading', 'obligation', L('« Qu’est-ce que vous feriez ? » — Omar asks…', '« Qu’est-ce que vous feriez ? » — Omar hỏi…'), ['what they did yesterday', 'what they will do in June', 'what they would do in his place'], 2, L('feriez: the conditionnel invites them into his situation.', 'feriez: conditionnel mời họ bước vào tình huống của anh ấy.'), { optionsVi: ['họ đã làm gì hôm qua', 'họ sẽ làm gì vào tháng sáu', 'họ sẽ làm gì nếu ở vị trí anh ấy'] }),
      ],
    },
    {
      id: 'w27d04-produce', type: 'production', skill: 'writing', minutes: { 45: 12, 60: 17 }, outcomes: ['o-advice-reply'],
      title: L('Writing: your reply to Omar', 'Viết: thư trả lời Omar của bạn'),
      steps: [
        info('w27d04-w-plan', L('Plan your reply', 'Lập dàn ý thư trả lời'), [
          { t: 'table', head: [L('Step', 'Bước'), L('Language', 'Ngôn ngữ')], rows: [
            [L('1. React to the dream', '1. Phản hồi về giấc mơ'), 'Quelle belle idée ! · Ton rêve est très beau.'],
            [L('2. Three pieces of advice, three different tools', '2. Ba lời khuyên, ba công cụ khác nhau'), 'tu devrais… · tu pourrais… · il faudrait… · à ta place, je…'],
            [L('3. One warning', '3. Một lời cảnh báo'), 'sinon, …'],
            [L('4. Encourage', '4. Động viên'), 'Bon courage ! · Une étape après l’autre.']] },
        ]),
        { id: 'w27d04-w1', kind: 'write', skill: 'writing',
          prompt: L('Answer Omar (60–80 words): react to his dream, give three pieces of advice using three DIFFERENT tools, add one warning with sinon, and encourage him.', 'Trả lời Omar (60–80 từ): phản hồi về giấc mơ, cho ba lời khuyên bằng ba công cụ KHÁC NHAU, thêm một cảnh báo với sinon, và động viên anh ấy.'),
          model: 'Cher Omar, quelle belle idée — et quelle grande décision ! D’abord, tu ne devrais pas dire non à ton patron tout de suite : ce travail paie le loyer. Ensuite, tu pourrais économiser pendant six mois et visiter ce petit restaurant avec nous. À ta place, je demanderais aussi tous les prix ; sinon, les premiers mois seraient trop difficiles. Une étape après l’autre — bon courage, Omar !',
          hints: [{ re: "(?<![a-zà-ÿœ])(devrais|devriez|pourrais|pourriez|faudrait)(?![a-zà-ÿœ])", label: L('An advice tool in the conditionnel.', 'Đã có công cụ khuyên ở conditionnel.'), miss: L('Use: tu devrais…, tu pourrais…, il faudrait…', 'Dùng: tu devrais…, tu pourrais…, il faudrait…') },
            { re: "(?<![a-zà-ÿœ])(à ta place|à votre place|je te conseille|je vous conseille)(?![a-zà-ÿœ])", label: L('A friend’s tool.', 'Đã có công cụ của bạn bè.'), miss: L('Add: à ta place, je… or je te conseille de…', 'Thêm: à ta place, je… hoặc je te conseille de…') },
            { re: "(?<![a-zà-ÿœ])sinon(?![a-zà-ÿœ])", label: L('A warning with sinon.', 'Đã có cảnh báo với sinon.'), miss: L('Warn him: …, sinon les premiers mois seraient difficiles.', 'Cảnh báo: …, sinon les premiers mois seraient difficiles.') },
            { re: "(?<![a-zà-ÿœ])(courage|étape)(?![a-zà-ÿœ])", label: L('Encouragement.', 'Đã có lời động viên.'), miss: L('Close warmly: bon courage ! Une étape après l’autre.', 'Kết thúc ấm áp: bon courage! Une étape après l’autre.') }],
          checklist: [L('Three different advice tools.', 'Ba công cụ khuyên khác nhau.'), L('One sinon warning, one encouragement.', 'Một cảnh báo sinon, một lời động viên.'), L('60 to 80 words.', 'Từ 60 đến 80 từ.')] },
      ],
    },
    {
      id: 'w27d04-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 6, 60: 8 }, outcomes: ['o-advice-tools'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        mcq('w27d04-c1', 'grammar', 'obligation', L('Note le rendez-vous, … tu vas l’oublier !', 'Note le rendez-vous, … tu vas l’oublier !'), ['sinon', 'pourtant', 'ensuite'], 0, L('sinon = otherwise.', 'sinon = nếu không thì.')),
        text('w27d04-c2', 'grammar', 'obligation', L('Complete with pouvoir: Tu ___ parler de ton projet à Karim — il connaît les cafés ! (conditionnel)', 'Hoàn thành với pouvoir: Tu ___ parler de ton projet à Karim — il connaît les cafés ! (conditionnel)'), ['pourrais'], L('tu pourras → tu pourrais: the idea tool.', 'tu pourras → tu pourrais: công cụ gợi ý.'), { frame: 'Tu ___ parler de ton projet à Karim — il connaît les cafés !' }),
        mcq('w27d04-c3', 'grammar', 'conditionnel', L('Review from day 1: Dans un monde idéal, mon patron, ce … moi !', 'Ôn ngày 1: Dans un monde idéal, mon patron, ce … moi !'), ['sera', 'serait', 'était'], 1, L('The dream ending — like Karim at the radio.', 'Cái đuôi giấc mơ — như Karim trên đài.')),
      ],
    },
  ],
};

day.provenance.created = '2026-12-01';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-12-01', by: 'Claude (AI acting as French teacher) + automated QA', notes: "son offre (offre untaught) → ce travail in the model reply. Answer positions rebalanced from 67%. à louer / à vendre glossed as the small-ad formula; le mien annotated as not-yet-taught. Omar–Minh meeting pays off the week-24 promise; Omar's facts (restaurant job, Rabat, the dream) match his file." };

require('./_culture')(day);
module.exports = day;
