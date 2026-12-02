// Week 10 · Day 6 — Week 10 review and check. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const day = {
  ...meta(10, 6, 'a1', L('Week 10 review and check', 'Ôn tập và kiểm tra tuần 10')),
  prerequisites: ['fr-a1-w10-d05'],
  outcomes: [
    { id: 'o-w10-describe', ...L('Point out and describe clothes (ce, cette, ces; colours).', 'Chỉ và miêu tả quần áo (ce, cette, ces; màu sắc).') },
    { id: 'o-w10-verbs', ...L('Use préférer, vouloir and pouvoir, and je voudrais politely.', 'Dùng préférer, vouloir và pouvoir, và je voudrais một cách lịch sự.') },
    { id: 'o-w10-shop', ...L('Understand and take part in a shopping exchange.', 'Hiểu và tham gia một cuộc trao đổi khi mua sắm.') },
  ],
  vocabulary: [],
  activities: [
    {
      id: 'w10d06-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 10, 60: 13 }, outcomes: ['o-w10-describe', 'o-w10-verbs'],
      title: L('Review: demonstratives, colours, préférer, vouloir, pouvoir', 'Ôn tập: từ chỉ định, màu sắc, préférer, vouloir, pouvoir'),
      grammarTopic: { id: 'g-w10-review', level: 'a1', title: L('Week 10 grammar review', 'Ôn tập ngữ pháp tuần 10') },
      steps: [
        info('w10d06-g-sum', L('Week 10 at a glance', 'Tuần 10 tóm tắt'), [
          { t: 'list', items: [
            L('ce (m.), cet (m. + vowel or silent h), cette (f.), ces (plural): ce pull, cet immeuble, cette robe, ces chaussures.', 'ce (đ), cet (đ + nguyên âm hoặc h câm), cette (c), ces (số nhiều): ce pull, cet immeuble, cette robe, ces chaussures.'),
            L('Colours go after the noun and agree: une robe verte, une chemise blanche; marron and orange never change. Another colour: Vous avez ce pull en bleu ? Elle existe en bleu ?', 'Màu đứng sau danh từ và hòa hợp: une robe verte, une chemise blanche; marron và orange không đổi. Hỏi màu khác: Vous avez ce pull en bleu ? Elle existe en bleu ?'),
            L('préférer: je préfère, nous préférons (è when the ending is silent). Combien coûte… ? / Combien coûtent… ?', 'préférer: je préfère, nous préférons (è khi đuôi câm). Combien coûte… ? / Combien coûtent… ?'),
            L('vouloir: je veux… ils veulent; pouvoir: je peux… ils peuvent; + infinitive. In shops: je voudrais.', 'vouloir: je veux… ils veulent; pouvoir: je peux… ils peuvent; + động từ nguyên mẫu. Trong cửa hàng: je voudrais.'),
            L('In a shop: Je fais du 38. C’est trop grand. Vous avez la taille au-dessus ? Par carte / en espèces.', 'Trong cửa hàng: Je fais du 38. C’est trop grand. Vous avez la taille au-dessus ? Par carte / en espèces.')] },
        ]),
        mcq('w10d06-g-e1', 'grammar', 'demonstratives', L('… ami est très sympa.', '… ami est très sympa.'), ['Ce', 'Cette', 'Cet'], 2, L('Masculine + vowel: cet ami.', 'Giống đực + nguyên âm: cet ami.')),
        text('w10d06-g-e2', 'grammar', 'colours', L('Complete with vert: une veste ___', 'Hoàn thành với vert: une veste ___'), ['verte'], L('veste (f.): verte.', 'veste (c): verte.'), { frame: 'une veste ___' }),
        text('w10d06-g-e3', 'grammar', 'preferences', L('Complete with préférer: Tu ___ le thé ou le café ?', 'Hoàn thành với préférer: Tu ___ le thé ou le café ?'), ['préfères'], L('tu préfères — è.', 'tu préfères — è.'), { frame: 'Tu ___ le thé ou le café ?' }),
        mcq('w10d06-g-e4', 'grammar', 'vouloir-pouvoir', L('Elles … payer en espèces.', 'Elles … payer en espèces.'), ['peut', 'peuvent', 'pouvez'], 1, L('elles peuvent.', 'elles peuvent.')),
        order('w10d06-g-e5', 'grammar', 'vouloir-pouvoir', L('Put the words in order: “I would like to try on these shoes.”', 'Sắp xếp các từ: “Tôi muốn thử đôi giày này.”'),
          ['Je', 'voudrais', 'essayer', 'ces', 'chaussures'], L('Je voudrais essayer ces chaussures.', 'Je voudrais essayer ces chaussures.'), ['chaussures', 'essayer', 'Je', 'ces', 'voudrais']),
      ],
    },
    {
      id: 'w10d06-listen', type: 'listening', skill: 'listening', minutes: { 45: 8, 60: 11 }, outcomes: ['o-w10-shop', 'o-w10-verbs'],
      title: L('Listening check', 'Kiểm tra nghe'),
      steps: [
        { id: 'w10d06-l-d1', kind: 'dialogue', heading: L('Christmas shopping at the Part-Dieu', 'Mua sắm Giáng sinh ở Part-Dieu'), context: L('On Saturday, Linh and Léa look for presents for Linh’s family.', 'Thứ bảy, Linh và Léa đi tìm quà cho gia đình Linh.'), lines: [
          { sp: 'Léa', fr: 'Regarde, le maillot de l’OL ! Il coûte quatre-vingt-dix euros.', en: 'Look, the OL shirt! It costs ninety euros.', vi: 'Xem này, áo đấu của OL! Giá chín mươi euro.' },
          { sp: 'Linh', fr: 'Quatre-vingt-dix ? C’est trop cher, je ne peux pas !', en: 'Ninety? It’s too expensive, I can’t!', vi: 'Chín mươi á? Đắt quá, mình không mua được!' },
          { sp: 'Léa', fr: 'Et ce tee-shirt de l’OL ? Il coûte vingt-cinq euros.', en: 'And this OL T-shirt? It costs twenty-five euros.', vi: 'Thế còn cái áo phông OL này? Giá hai mươi lăm euro.' },
          { sp: 'Linh', fr: 'Parfait, Nam peut porter ça au foot. Et pour ma grand-mère, ce foulard bleu ou ce foulard rouge ?', en: 'Perfect, Nam can wear that for football. And for my grandmother, this blue scarf or this red scarf?', vi: 'Tuyệt, Nam có thể mặc cái này khi đá bóng. Còn cho bà mình, chiếc khăn xanh này hay chiếc khăn đỏ này?' },
          { sp: 'Léa', fr: 'Je préfère le bleu. Il est très joli.', en: 'I prefer the blue one. It’s very pretty.', vi: 'Mình thích chiếc xanh hơn. Đẹp lắm.' },
          { sp: 'Linh', fr: 'Moi aussi. Il coûte trente-cinq euros. Bon, je prends le tee-shirt et le foulard !', en: 'Me too. It costs thirty-five euros. Right, I’ll take the T-shirt and the scarf!', vi: 'Mình cũng vậy. Giá ba mươi lăm euro. Được rồi, mình lấy cái áo phông và chiếc khăn!' }],
          glossary: [['au foot', L('for / at football (foot = football)', 'khi đá bóng (foot = bóng đá)')], ['ça', L('that', 'cái đó')]] },
        mcq('w10d06-l-q1', 'listening', 'numbers', L('How much is the official OL shirt?', 'Áo đấu chính thức của OL giá bao nhiêu?'), ['25 €', '90 €', '35 €'], 1, L('quatre-vingt-dix euros.', 'quatre-vingt-dix euros.')),
        mcq('w10d06-l-q2', 'listening', 'clothes', L('What does Linh buy for Nam?', 'Linh mua gì cho Nam?'), ['An OL T-shirt', 'The official shirt', 'A scarf'], 0, L('ce tee-shirt de l’OL.', 'ce tee-shirt de l’OL.'), { optionsVi: ['Một áo phông OL', 'Áo đấu chính thức', 'Một chiếc khăn'] }),
        mcq('w10d06-l-q3', 'listening', 'colours', L('Which scarf does she choose for her grandmother?', 'Cô ấy chọn chiếc khăn nào cho bà?'), ['The red one', 'The green one', 'The blue one'], 2, L('Je préfère le bleu. — Moi aussi.', 'Je préfère le bleu. — Moi aussi.'), { optionsVi: ['Chiếc đỏ', 'Chiếc xanh lá', 'Chiếc xanh dương'] }),
        mcq('w10d06-l-q4', 'listening', 'numbers', L('How much does Linh spend in total?', 'Linh tiêu tổng cộng bao nhiêu?'), ['60 €', '115 €', '35 €'], 0, L('25 € + 35 € = 60 €.', '25 € + 35 € = 60 €.')),
        dictation('w10d06-l-dict1', 'Je préfère ce foulard bleu.', L('préfère with é then è; ce (m.); bleu with no -e.', 'préfère có é rồi è; ce (đ); bleu không có -e.')),
      ],
    },
    {
      id: 'w10d06-read', type: 'reading', skill: 'reading', minutes: { 45: 7, 60: 9 }, outcomes: ['o-w10-shop'],
      title: L('Reading check', 'Kiểm tra đọc'),
      steps: [
        { id: 'w10d06-r-text', kind: 'reading', heading: L('Boutique Lila : questions fréquentes', 'Boutique Lila : questions fréquentes'), words: 58, origin: 'original',
          paras: [
            'Je peux essayer les vêtements ? Oui, les cabines d’essayage sont au fond du magasin.',
            'Je peux payer par carte ? Oui, par carte ou en espèces.',
            'Je peux {{échanger|a-echanger}} un {{article|a-article}} ? Oui, pendant trente jours, avec le ticket de caisse.',
            'Vous êtes {{ouverts|a-ouvert}} le dimanche ? Non. Le magasin est ouvert du mardi au samedi, de 10 h à 19 h.'],
          annotations: {
            'a-echanger': { fr: 'échanger', en: 'to exchange', vi: 'đổi (hàng)', note: null },
            'a-article': { fr: 'un article', en: 'an item (in a shop)', vi: 'một món hàng', note: null },
            'a-ouvert': { fr: 'ouvert / ouverte', en: 'open', vi: 'mở cửa', note: L('The opposite: fermé / fermée (closed).', 'Từ trái nghĩa: fermé / fermée (đóng cửa).') } } },
        mcq('w10d06-r-q1', 'reading', 'shopping', L('Where are the fitting rooms?', 'Phòng thử đồ ở đâu?'), ['At the back of the shop', 'Next to the till', 'Upstairs'], 0, L('au fond du magasin.', 'au fond du magasin.'), { optionsVi: ['Ở cuối cửa hàng', 'Cạnh quầy thu ngân', 'Ở tầng trên'] }),
        mcq('w10d06-r-q2', 'reading', 'shopping', L('What do you need to exchange an item?', 'Bạn cần gì để đổi một món hàng?'), ['A bank card', 'The receipt, within 30 days', 'Nothing'], 1, L('pendant trente jours, avec le ticket de caisse.', 'pendant trente jours, avec le ticket de caisse.'), { optionsVi: ['Một thẻ ngân hàng', 'Hóa đơn, trong vòng 30 ngày', 'Không cần gì'] }),
        mcq('w10d06-r-q3', 'reading', 'days', L('Can you go to the shop on Monday?', 'Bạn có thể đến cửa hàng vào thứ hai không?'), ['Yes, 10 a.m.–7 p.m.', 'Yes, in the morning', 'No: it’s open Tuesday to Saturday'], 2, L('du mardi au samedi.', 'du mardi au samedi.'), { optionsVi: ['Có, 10 giờ–19 giờ', 'Có, buổi sáng', 'Không: mở từ thứ ba đến thứ bảy'] }),
      ],
    },
    {
      id: 'w10d06-produce', type: 'production', skill: 'writing', minutes: { 45: 10, 60: 14 }, outcomes: ['o-w10-verbs', 'o-w10-describe'],
      title: L('Writing and speaking check', 'Kiểm tra viết và nói'),
      steps: [
        { id: 'w10d06-w1', kind: 'write', skill: 'writing',
          prompt: L('Write to the Boutique Lila (40–50 words): you would like an item from their website (colour, size) and you ask two questions (price, exchange, opening days…).', 'Viết cho Boutique Lila (40–50 từ): bạn muốn một món hàng trên trang web của họ (màu, cỡ) và hỏi hai câu (giá, đổi hàng, ngày mở cửa…).'),
          model: 'Bonjour, je voudrais la robe verte du site, en taille 38. Elle coûte combien ? Est-ce que je peux échanger la robe ? Et vous êtes ouverts le samedi ? Merci et bonne journée. Mei Chen',
          hints: [
            { re: '\\b(voudrais|veux)\\b', label: L('je voudrais.', 'Đã có je voudrais.'), miss: L('Say what you would like: je voudrais…', 'Nói bạn muốn gì: je voudrais…') },
            { re: '(?<![a-zà-ÿœ])(rouges?|blanc|blancs|blanches?|jaunes?|gris|grises?|roses?|orange|violets?|violettes?|bleus?|bleues?|verts?|vertes?|noirs?|noires?|marron)(?![a-zà-ÿœ])', label: L('A colour.', 'Đã có màu sắc.'), miss: L('Give the colour: la robe verte…', 'Nêu màu: la robe verte…') },
            { re: '\\b(taille|pointure)\\b|\\b(du|en) [0-9]+\\b', label: L('A size.', 'Đã có cỡ.'), miss: L('Give the size: en taille 38, du M…', 'Nêu cỡ: en taille 38, du M…') }],
          checklist: [L('je voudrais (polite) to a shop.', 'je voudrais (lịch sự) khi viết cho cửa hàng.'), L('Colour agreement: la robe verte.', 'Hòa hợp màu: la robe verte.'), L('Two questions with ?, a space before it.', 'Hai câu hỏi có dấu ?, có khoảng trắng trước nó.')] },
        { id: 'w10d06-s1', kind: 'speak', skill: 'speaking',
          prompt: L('In a shop: ask to try on some trousers in your size, and ask if they come in black.', 'Trong cửa hàng: xin thử một cái quần đúng cỡ của bạn, và hỏi có màu đen không.'),
          question: 'Bonjour ! Je peux vous aider ?', reference: 'Bonjour ! Je voudrais essayer ce pantalon en 40, s’il vous plaît. Il existe en noir ?' },
        { id: 'w10d06-s2', kind: 'speak', skill: 'speaking', optional45: true,
          prompt: L('A friend asks which of two jackets you prefer. Answer and give a reason.', 'Một người bạn hỏi bạn thích cái áo khoác nào hơn trong hai cái. Trả lời và nêu lý do.'),
          question: 'Tu préfères cette veste grise ou cette veste noire ?', reference: 'Je préfère la veste grise. La noire est trop chère !' },
      ],
    },
    {
      id: 'w10d06-check', type: 'consolidation', skill: 'review', minutes: { 45: 10, 60: 13 }, outcomes: ['o-w10-describe', 'o-w10-verbs', 'o-w10-shop'],
      title: L('Week 10 check', 'Kiểm tra tuần 10'),
      steps: [
        info('w10d06-c-intro', L('Your week 10 check', 'Bài kiểm tra tuần 10'), [
          { t: 'p', text: L('Ten questions. Aim for at least seven correct. This is a self-check for practice, not an official test.', 'Mười câu hỏi. Hãy cố gắng đúng ít nhất bảy câu. Đây là bài tự kiểm tra để luyện tập, không phải bài thi chính thức.') },
        ]),
        mcq('w10d06-c1', 'grammar', 'demonstratives', L('… immeuble est vieux.', '… immeuble est vieux.'), ['Cet', 'Ce', 'Cette'], 0, L('immeuble (m.) + vowel: cet.', 'immeuble (đ) + nguyên âm: cet.')),
        text('w10d06-c2', 'grammar', 'demonstratives', L('Complete: ___ chaussures sont chères.', 'Hoàn thành: ___ chaussures sont chères.'), ['Ces'], L('Plural: ces.', 'Số nhiều: ces.'), { frame: '___ chaussures sont chères.' }),
        mcq('w10d06-c3', 'grammar', 'colours', L('une veste …', 'une veste …'), ['blanc', 'blanche', 'blancs'], 1, L('blanc → blanche.', 'blanc → blanche.')),
        mcq('w10d06-c4', 'grammar', 'colours', L('des pulls …', 'des pulls …'), ['oranges', 'orange'], 1, L('orange never changes.', 'orange không bao giờ thay đổi.')),
        text('w10d06-c5', 'grammar', 'preferences', L('Complete with préférer: Nous ___ le bus.', 'Hoàn thành với préférer: Nous ___ le bus.'), ['préférons'], L('nous préférons — é.', 'nous préférons — é.'), { frame: 'Nous ___ le bus.' }),
        mcq('w10d06-c6', 'listening', 'vouloir-pouvoir', L('Listen. One person or several?', 'Nghe. Một người hay nhiều người?'), ['one (il veut)', 'several (ils veulent)'], 1, L('[vœl] with the l: ils veulent.', '[vœl] có âm l: ils veulent.'), { audio: 'Ils veulent un café.', optionsVi: ['một người (il veut)', 'nhiều người (ils veulent)'] }),
        text('w10d06-c7', 'grammar', 'vouloir-pouvoir', L('Translate: “Can I try on this jacket?”', 'Dịch: “Tôi thử cái áo khoác này được không?”'), ['Je peux essayer cette veste ?', 'Est-ce que je peux essayer cette veste ?', 'Puis-je essayer cette veste ?'], L('Je peux essayer cette veste ?', 'Je peux essayer cette veste ?')),
        mcq('w10d06-c8', 'grammar', 'vouloir-pouvoir', L('To a waiter, the polite way is:', 'Với người phục vụ, cách lịch sự là:'), ['Je voudrais un thé, s’il vous plaît.', 'Je veux un thé.', 'Un thé !'], 0, L('je voudrais + s’il vous plaît.', 'je voudrais + s’il vous plaît.')),
        mcq('w10d06-c9', 'grammar', 'shopping', L('Quelle est votre pointure ? — Je fais … 39.', 'Quelle est votre pointure ? — Je fais … 39.'), ['le', 'du', 'de la'], 1, L('faire du + size.', 'faire du + cỡ.')),
        mcq('w10d06-c10', 'grammar', 'shopping', L('Combien … ce pull ?', 'Combien … ce pull ?'), ['coûtent', 'coûtez', 'coûte'], 2, L('ce pull (singular): coûte.', 'ce pull (số ít): coûte.')),
      ],
    },
  ],
};

day.provenance.created = '2026-11-30';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-11-30', by: 'Claude (AI acting as French teacher) + automated QA', notes: "The writing model used a si-clause; simplified. A size hint matched any one-letter word (l’); tightened. The summary line about asking for another colour rewritten. Word count corrected. Checked: the review summary, the official OL shirt price (about 90 €) as plausible, the shop FAQ (exchange with receipt within 30 days is the shop’s own policy, not a legal right)." };

require('./_culture')(day);
module.exports = day;
