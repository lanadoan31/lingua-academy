// Week 29 · Day 1 — New grammar and vocabulary: the pronoun en (quantities and de). AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-quantite', fr: 'quantité', pos: 'noun', gender: 'f', article: 'la', plural: 'quantités', ipa: 'kɑ̃.ti.te', en: 'quantity, amount', vi: 'số lượng',
    ex: { fr: 'Quelle quantité ? — Un kilo, s’il vous plaît.', en: 'What quantity? — A kilo, please.', vi: 'Số lượng bao nhiêu? — Một ký, xin vui lòng.' }, note: null },
  { id: 'v-tranche', fr: 'tranche', pos: 'noun', gender: 'f', article: 'la', plural: 'tranches', ipa: 'tʁɑ̃ʃ', en: 'slice', vi: 'lát, khoanh',
    ex: { fr: 'Six tranches de jambon — j’en voudrais six.', en: 'Six slices of ham — I would like six of them.', vi: 'Sáu lát giăm bông — tôi muốn sáu lát.' }, note: null },
  { id: 'v-douzaine', fr: 'douzaine', pos: 'noun', gender: 'f', article: 'la', plural: 'douzaines', ipa: 'du.zɛn', en: 'dozen', vi: 'tá (mười hai)',
    ex: { fr: 'Des œufs ? J’en prends une douzaine.', en: 'Eggs? I’ll take a dozen.', vi: 'Trứng à? Tôi lấy một tá.' }, note: L('une douzaine d’œufs — the classic market quantity.', 'une douzaine d’œufs — số lượng kinh điển ở chợ.') },
  { id: 'v-peser', fr: 'peser', pos: 'verb', ipa: 'pə.ze', en: 'to weigh', vi: 'cân',
    ex: { fr: 'Le marchand pèse les fraises.', en: 'The stallholder weighs the strawberries.', vi: 'Người bán hàng cân những quả dâu.' }, note: L('e → è like acheter: je pèse, nous pesons.', 'e → è như acheter: je pèse, nous pesons.') },
  { id: 'v-moitie', fr: 'moitié', pos: 'noun', gender: 'f', article: 'la', plural: 'moitiés', ipa: 'mwa.tje', en: 'half', vi: 'một nửa',
    ex: { fr: 'Il reste la moitié du gâteau.', en: 'Half of the cake is left.', vi: 'Còn lại một nửa cái bánh.' }, note: L('la moitié de + noun.', 'la moitié de + danh từ.') },
  { id: 'v-reste', fr: 'reste', pos: 'noun', gender: 'm', article: 'le', plural: 'restes', ipa: 'ʁɛst', en: 'the rest, what is left', vi: 'phần còn lại',
    ex: { fr: 'Gardez le reste pour demain.', en: 'Keep the rest for tomorrow.', vi: 'Hãy giữ phần còn lại cho ngày mai.' }, note: L('From rester (week 4): what stays.', 'Từ rester (tuần 4): cái còn ở lại.') },
  { id: 'v-marchand', fr: 'marchand / marchande', pos: 'noun', gender: 'm', article: 'le', plural: 'marchands', ipa: 'maʁ.ʃɑ̃', en: 'stallholder, trader', vi: 'người bán hàng',
    ex: { fr: 'La marchande de fruits connaît Mei.', en: 'The fruit seller knows Mei.', vi: 'Cô bán trái cây quen Mei.' }, note: L('Feminine la marchande [maʁ.ʃɑ̃d].', 'Giống cái la marchande [maʁ.ʃɑ̃d].') },
];

const day = {
  ...meta(29, 1, 'b1', L('The little word en: quantities without repeats', 'Từ nhỏ en: nói số lượng mà không lặp lại')),
  prerequisites: ['fr-b1-w28-d06'],
  outcomes: [
    { id: 'o-en-form', ...L('Replace du / de la / des + noun with en, in the right position: Tu veux du café ? — J’en veux bien.', 'Thay du / de la / des + danh từ bằng en, đúng vị trí: Tu veux du café ? — J’en veux bien.') },
    { id: 'o-en-quantity', ...L('Use en with numbers and quantities: J’en ai deux; j’en voudrais un kilo; je n’en veux pas.', 'Dùng en với số và lượng: J’en ai deux; j’en voudrais un kilo; je n’en veux pas.') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w29d01-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 6, 60: 8 }, outcomes: ['o-en-quantity'],
      title: L('New words: at the scales', 'Từ mới: bên chiếc cân'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w29d01-v-match', 'vocabulary', 'quantities', L('Match each word with its meaning.', 'Nối mỗi từ với nghĩa của nó.'),
          [['la quantité', L('the quantity', 'số lượng')], ['la tranche', L('the slice', 'lát')], ['la douzaine', L('the dozen', 'tá')],
           ['peser', L('to weigh', 'cân')], ['la moitié', L('half', 'một nửa')], ['le marchand', L('the stallholder', 'người bán hàng')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w29d01-v-e1', 'vocabulary', 'quantities', L('Douze œufs = une…', 'Mười hai quả trứng = một…'), ['moitié', 'douzaine', 'tranche'], 1, L('une douzaine = twelve.', 'une douzaine = mười hai.')),
      ],
    },
    {
      id: 'w29d01-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 15, 60: 19 }, outcomes: ['o-en-form', 'o-en-quantity'],
      title: L('Grammar: en, the quantity pronoun', 'Ngữ pháp: en, đại từ chỉ lượng'),
      grammarTopic: { id: 'g-pronoun-en', level: 'b1', title: L('The pronoun en: du / de la / des and quantities', 'Đại từ en: du / de la / des và số lượng') },
      steps: [
        info('w29d01-g-i1', L('The word the French say all day', 'Từ mà người Pháp nói cả ngày'), [
          { t: 'objective', text: L('Du café ? Des fraises ? To avoid repeating them, French uses one tiny pronoun: en. It replaces du / de la / de l’ / des + noun, and it sits BEFORE the verb — like le, la, les (week 21).', 'Du café ? Des fraises ? Để khỏi lặp lại, tiếng Pháp dùng một đại từ tí hon: en. Nó thay du / de la / de l’ / des + danh từ, và đứng TRƯỚC động từ — như le, la, les (tuần 21).') },
          { t: 'table', head: [L('Question', 'Câu hỏi'), L('Answer with en', 'Trả lời với en')], rows: [
            ['Tu veux du café ?', 'Oui, j’en veux bien.'],
            ['Vous avez des fraises ?', 'Oui, nous en avons.'],
            ['Combien de tranches ?', 'J’en voudrais six.'],
            ['Tu as des sœurs ?', 'J’en ai deux. / Non, je n’en ai pas.']] },
          { t: 'p', text: L('With a number or a quantity, say the number again after the verb: j’en ai deux, j’en prends un kilo, il en reste la moitié. In the passé composé, en goes before the helper: j’en ai acheté trois.', 'Với số hoặc lượng, hãy nhắc lại con số sau động từ: j’en ai deux, j’en prends un kilo, il en reste la moitié. Ở passé composé, en đứng trước trợ động từ: j’en ai acheté trois.') },
          { t: 'mistakes', rows: [
            ['Tu veux du pain ? — Oui, je veux.', 'Oui, j’en veux.', L('French cannot drop the object: en is obligatory.', 'Tiếng Pháp không được bỏ tân ngữ: en là bắt buộc.')],
            ['Des frères ? J’ai deux.', 'J’en ai deux.', L('A number without its noun needs en.', 'Số đếm không có danh từ thì cần en.')],
            ['Je en prends un kilo.', 'J’en prends un kilo.', L('je + en → j’en, always.', 'je + en → j’en, luôn luôn.')]] },
        ]),
        mcq('w29d01-g-e1', 'grammar', 'quantities', L('Tu veux du thé ? — Oui, j’… veux bien.', 'Tu veux du thé ? — Oui, j’… veux bien.'), ['en', 'le', 'y'], 0, L('du thé → en.', 'du thé → en.')),
        text('w29d01-g-e2', 'grammar', 'quantities', L('Complete: Combien de cerises ? — J’___ voudrais une douzaine.', 'Hoàn thành: Combien de cerises ? — J’___ voudrais une douzaine.'), ['en'], L('combien de… → en + the quantity.', 'combien de… → en + số lượng.'), { frame: 'Combien de cerises ? — J’___ voudrais une douzaine.' }),
        mcq('w29d01-g-e3', 'grammar', 'quantities', L('Des fraises ? Elle … achète un kilo chaque samedi.', 'Des fraises ? Elle … achète un kilo chaque samedi.'), ['en', 'les', 'la'], 0, L('des fraises (quantity) → en… un kilo.', 'des fraises (số lượng) → en… un kilo.')),
        text('w29d01-g-e4', 'grammar', 'quantities', L('Complete: Tu as des frères ? — Oui, j’___ ai un, Nam !', 'Hoàn thành: Tu as des frères ? — Oui, j’___ ai un, Nam !'), ['en'], L('j’en ai un — the number comes back after the verb.', 'j’en ai un — con số quay lại sau động từ.'), { frame: 'Tu as des frères ? — Oui, j’___ ai un, Nam !' }),
        mcq('w29d01-g-e5', 'grammar', 'quantities', L('Du sucre dans ton café ?', 'Du sucre dans ton café ?'), ['Non, je ne prends pas.', 'Non, je n’en prends pas.', 'Non, je n’y prends pas.'], 1, L('Negative: je n’en prends pas.', 'Phủ định: je n’en prends pas.')),
        order('w29d01-g-e6', 'grammar', 'quantities', L('Put the words in order: “I bought three (of them).”', 'Sắp xếp các từ: “Tôi đã mua ba cái.”'),
          ['J’en', 'ai', 'acheté', 'trois'], L('en before the helper: j’en ai acheté trois.', 'en đứng trước trợ động từ: j’en ai acheté trois.'), ['acheté', 'J’en', 'trois', 'ai']),
        mcq('w29d01-g-e7', 'grammar', 'quantities', L('« Du fromage ? J’en ai envoyé cinq cents grammes dans le colis. » — en remplace…', '« Du fromage ? J’en ai envoyé cinq cents grammes dans le colis. » — en thay cho…'), ['le colis', 'du fromage', 'cinq cents grammes'], 1, L('en = du fromage.', 'en = du fromage.'), { optionsVi: ['le colis', 'du fromage', 'cinq cents grammes'] }),
        text('w29d01-g-e8', 'grammar', 'quantities', L('Complete: Il reste du gâteau ? — Oui, il ___ reste la moitié !', 'Hoàn thành: Il reste du gâteau ? — Oui, il ___ reste la moitié !'), ['en'], L('il en reste la moitié.', 'il en reste la moitié.'), { frame: 'Il reste du gâteau ? — Oui, il ___ reste la moitié !' }),
      ],
    },
    {
      id: 'w29d01-listen', type: 'listening', skill: 'listening', minutes: { 45: 12, 60: 16 }, outcomes: ['o-en-form'],
      title: L('Listening: the word is unlocked', 'Nghe: từ nhỏ được mở khóa'),
      steps: [
        { id: 'w29d01-l-d1', kind: 'dialogue', heading: L('Le petit mot des cafés', 'Từ nhỏ của những quán cà phê'), context: L('Monday 10 May. Minh arrives in class with a question he has been carrying for months.', 'Thứ hai, ngày 10 tháng năm. Minh đến lớp với một câu hỏi cậu đã mang theo suốt nhiều tháng.'), lines: [
          { sp: 'Minh', fr: 'Madame, au café, les clients disent tout le temps : « Vous en avez ? », « J’en prends deux »… C’est quoi, ce petit mot en ?', en: 'Madame, at the café the customers say all the time: “Vous en avez?”, “J’en prends deux”… What is this little word en?', vi: 'Thưa cô, ở quán cà phê khách cứ nói suốt: « Vous en avez ? », « J’en prends deux »… Từ nhỏ en này là gì ạ?' },
          { sp: 'Mme Dubois', fr: 'Ah, enfin ! Je vous attendais. En, c’est le pronom de du, de la, des : il évite la répétition. Du café ? J’en veux. Des fraises ? J’en achète un kilo.', en: 'Ah, at last! I was waiting for you. En is the pronoun of du, de la, des: it avoids repetition. Some coffee? J’en veux. Strawberries? J’en achète un kilo.', vi: 'A, cuối cùng! Cô đã chờ câu hỏi này. En là đại từ của du, de la, des: nó tránh việc lặp lại. Cà phê à? J’en veux. Dâu tây à? J’en achète un kilo.' },
          { sp: 'Sofia', fr: 'Alors à l’hôpital, quand une collègue demande « Il reste du café ? », je peux répondre : « Il en reste la moitié » ?', en: 'So at the hospital, when a colleague asks “Is there coffee left?”, I can answer: “Il en reste la moitié”?', vi: 'Vậy ở bệnh viện, khi đồng nghiệp hỏi « Il reste du café ? », em có thể trả lời: « Il en reste la moitié » ạ?' },
          { sp: 'Mme Dubois', fr: 'Parfait ! Et avec un nombre, on répète le nombre : Tu as des frères ? — J’en ai un. Linh, à vous : des cadeaux pour Hanoï ?', en: 'Perfect! And with a number, you repeat the number: Do you have brothers? — J’en ai un. Linh, your turn: presents for Hanoi?', vi: 'Hoàn hảo! Và với số đếm, ta nhắc lại con số: Có anh em trai không? — J’en ai un. Linh, đến em: quà cho Hà Nội?' },
          { sp: 'Linh', fr: 'Des cadeaux ? J’en ai déjà trois dans ma valise ! Et du fromage pour ma mère — j’en ai envoyé cinq cents grammes dans le colis d’avril.', en: 'Presents? I already have three in my suitcase! And cheese for my mother — I sent five hundred grams in the April parcel.', vi: 'Quà ấy ạ? Em đã có ba món trong va li rồi! Và phô mai cho mẹ — em đã gửi năm trăm gam trong gói hàng hồi tháng tư.' },
          { sp: 'Anna', fr: 'Et si je ne veux pas de sucre ?', en: 'And if I don’t want sugar?', vi: 'Thế nếu em không muốn đường thì sao ạ?' },
          { sp: 'Mme Dubois', fr: 'Vous dites : je n’en veux pas. Même tout petit, ce mot est obligatoire !', en: 'You say: je n’en veux pas. Even tiny, this word is compulsory!', vi: 'Em nói: je n’en veux pas. Dù bé xíu, từ này là bắt buộc!' }],
          glossary: [['la répétition', L('repetition', 'sự lặp lại')], ['obligatoire', L('compulsory (week 20: the medicine label)', 'bắt buộc (tuần 20: nhãn thuốc)')]] },
        mcq('w29d01-l-q1', 'listening', 'quantities', L('What does en replace?', 'en thay cho cái gì?'), ['le, la, les + noun', 'du, de la, des + noun', 'à + place'], 1, L('le pronom de du, de la, des.', 'đại từ của du, de la, des.'), { optionsVi: ['le, la, les + danh từ', 'du, de la, des + danh từ', 'à + nơi chốn'] }),
        mcq('w29d01-l-q2', 'listening', 'quantities', L('« Il en reste la moitié » — half of what?', '« Il en reste la moitié » — một nửa của cái gì?'), ['The coffee', 'The hospital', 'The milk'], 0, L('Il reste du café ? → il EN reste la moitié.', 'Il reste du café ? → il EN reste la moitié.'), { optionsVi: ['Cà phê', 'Bệnh viện', 'Sữa'] }),
        mcq('w29d01-l-q3', 'listening', 'quantities', L('How many presents does Linh already have?', 'Linh đã có mấy món quà?'), ['One', 'Two', 'Three'], 2, L('J’en ai déjà trois dans ma valise.', 'J’en ai déjà trois dans ma valise.'), { optionsVi: ['Một', 'Hai', 'Ba'] }),
        mcq('w29d01-l-q4', 'listening', 'quantities', L('How do you refuse sugar with en?', 'Từ chối đường với en thế nào?'), ['Je ne veux pas.', 'Je ne le veux pas.', 'Je n’en veux pas.'], 2, L('Même tout petit, ce mot est obligatoire.', 'Dù bé xíu, từ này là bắt buộc.')),
        dictation('w29d01-l-dict1', 'Tu veux du café ? — Oui, j’en veux bien, merci.', L('The café classic, now yours.', 'Câu kinh điển ở quán cà phê, giờ là của bạn.')),
      ],
    },
    {
      id: 'w29d01-produce', type: 'production', skill: 'writing', minutes: { 45: 7, 60: 9 }, outcomes: ['o-en-quantity'],
      title: L('Writing and speaking: your quantities', 'Viết và nói: những số lượng của bạn'),
      steps: [
        { id: 'w29d01-w1', kind: 'write', skill: 'writing',
          prompt: L('Write 4 question-and-answer pairs with en: about food, family, books… (Tu as des… ? — J’en ai…) Use a number twice, a quantity once, one negative.', 'Viết 4 cặp hỏi–đáp với en: về đồ ăn, gia đình, sách… (Tu as des… ? — J’en ai…) Dùng số đếm hai lần, một lượng, một câu phủ định.'),
          model: 'Tu as des frères ? — J’en ai un, il a seize ans. Tu veux du thé ? — Oui, j’en veux bien une tasse. Tu as acheté des fraises ? — J’en ai acheté un kilo, c’est la saison ! Et du chocolat ? — Non merci, je n’en mange pas le soir.',
          hints: [{ re: "(?<![a-zà-ÿœ])(en ai|en veux|en prends|en mange|en achète|en voudrais|en reste)(?![a-zà-ÿœ])|j[’\\x27]en [a-zà-ÿœ]+", label: L('en before the verb.', 'Đã có en trước động từ.'), miss: L('Answer with en: j’en ai…, j’en veux…', 'Trả lời với en: j’en ai…, j’en veux…') },
            { re: "(?<![a-zà-ÿœ])n[’\\x27]en [a-zà-ÿœ]+ pas(?![a-zà-ÿœ])", label: L('A negative with en.', 'Đã có phủ định với en.'), miss: L('Refuse one: je n’en veux pas.', 'Từ chối một lần: je n’en veux pas.') }],
          checklist: [L('en in every answer — never a bare number.', 'en trong mọi câu trả lời — không bao giờ để số đếm trơ trọi.'), L('Four pairs.', 'Bốn cặp.')] },
        { id: 'w29d01-s1', kind: 'speak', skill: 'speaking', optional45: true,
          prompt: L('Answer aloud with en: Des amis à Lyon ? Des livres en français ? Du café le matin ?', 'Trả lời to với en: Des amis à Lyon ? Des livres en français ? Du café le matin ?'),
          question: 'Tu as des amis à Lyon ? Des livres en français ? Tu bois du café le matin ?', reference: 'Des amis ? J’en ai beaucoup maintenant ! Des livres en français, j’en ai cinq — et j’en lis un en ce moment. Du café le matin ? Non, je n’en bois pas : je préfère le thé, et j’en bois deux tasses !' },
      ],
    },
    {
      id: 'w29d01-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 5, 60: 8 }, outcomes: ['o-en-form'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        mcq('w29d01-c1', 'grammar', 'quantities', L('La marchande pèse les fraises : « Vous … voulez combien ? »', 'La marchande cân dâu: « Vous … voulez combien ? »'), ['en', 'les', 'la'], 0, L('Quantity question → en.', 'Câu hỏi về lượng → en.')),
        text('w29d01-c2', 'grammar', 'quantities', L('Complete: Des histoires pour le concours ? Il y ___ a plus de quarante !', 'Hoàn thành: Des histoires pour le concours ? Il y ___ a plus de quarante !'), ['en'], L('il y en a = there are (some) — your new favourite phrase.', 'il y en a = có (một số) — cụm từ ưa thích mới của bạn.'), { frame: 'Des histoires pour le concours ? Il y ___ a plus de quarante !' }),
        mcq('w29d01-c3', 'grammar', 'si-clauses', L('Review from week 28: Si tu … des fraises au marché, j’en veux bien un kilo ! (voir, réel)', 'Ôn tuần 28: Si tu … des fraises au marché, j’en veux bien un kilo ! (voir, thật)'), ['voyais', 'vois', 'verrais'], 1, L('Real machine: si + présent.', 'Cỗ máy thật: si + présent.')),
      ],
    },
  ],
};

day.provenance.created = '2026-12-01';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-12-01', by: 'Claude (AI acting as French teacher) + automated QA', notes: "mettre tried to enter twice (j'en ai mis; Paul en met partout) — replaced with envoyer / demander, its fifth catch. An imperative with a double pronoun (achète-m'en) removed from a review item as too advanced for day 1. The people-vs-things rule deferred to day 4. Answer positions rebalanced from 64%. Linh's parcel line pays off the week-21 April-parcel canon." };

require('./_culture')(day);
module.exports = day;
