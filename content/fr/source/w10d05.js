// Week 10 · Day 5 — Speaking: in a clothes shop (sizes, trying on, paying). AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-taille', fr: 'taille', pos: 'noun', gender: 'f', article: 'la', plural: 'tailles', ipa: 'taj', en: 'size (clothes); height', vi: 'cỡ (quần áo); chiều cao',
    ex: { fr: 'Vous faites quelle taille ?', en: 'What size are you?', vi: 'Anh/chị mặc cỡ nào?' }, note: L('Je fais du 38. Je fais du M [ɛm].', 'Je fais du 38. Je fais du M [ɛm].') },
  { id: 'v-pointure', fr: 'pointure', pos: 'noun', gender: 'f', article: 'la', plural: 'pointures', ipa: 'pwɛ̃.tyʁ', en: 'shoe size', vi: 'cỡ giày',
    ex: { fr: 'Quelle est votre pointure ?', en: 'What is your shoe size?', vi: 'Anh/chị đi giày cỡ bao nhiêu?' }, note: L('Only for shoes. Je fais du 42.', 'Chỉ dùng cho giày. Je fais du 42.') },
  { id: 'v-cabine', fr: 'cabine d’essayage', pos: 'noun', gender: 'f', article: 'la', plural: 'cabines d’essayage', ipa: 'ka.bin de.sɛ.jaʒ', en: 'fitting room', vi: 'phòng thử đồ',
    ex: { fr: 'La cabine d’essayage est au fond du magasin.', en: 'The fitting room is at the back of the shop.', vi: 'Phòng thử đồ ở cuối cửa hàng.' }, note: L('People often just say la cabine.', 'Người ta thường chỉ nói la cabine.') },
  { id: 'v-payer', fr: 'payer', pos: 'verb', ipa: 'pe.je', en: 'to pay (for)', vi: 'trả tiền, thanh toán',
    ex: { fr: 'Je paie le pull.', en: 'I’m paying for the jumper.', vi: 'Tôi trả tiền cái áo len.' }, note: L('No “for” in French: payer le pull. y → i when the ending is silent: je paie, ils paient (je paye is also correct).', 'Tiếng Pháp không cần giới từ: payer le pull. y → i khi đuôi câm: je paie, ils paient (je paye cũng đúng).') },
  { id: 'v-parcarte', fr: 'par carte', pos: 'expression', ipa: 'paʁ kaʁt', en: 'by card', vi: 'bằng thẻ',
    ex: { fr: 'Je peux payer par carte ?', en: 'Can I pay by card?', vi: 'Tôi có thể trả bằng thẻ không?' }, note: L('une carte bancaire = a bank card.', 'une carte bancaire = thẻ ngân hàng.') },
  { id: 'v-enespeces', fr: 'en espèces', pos: 'expression', ipa: 'ɑ̃.n‿ɛs.pɛs', en: 'in cash', vi: 'bằng tiền mặt',
    ex: { fr: 'Vous payez en espèces ?', en: 'Are you paying in cash?', vi: 'Anh/chị trả bằng tiền mặt à?' }, note: L('In everyday speech: en liquide.', 'Trong văn nói: en liquide.') },
  { id: 'v-caisse', fr: 'caisse', pos: 'noun', gender: 'f', article: 'la', plural: 'caisses', ipa: 'kɛs', en: 'till, checkout', vi: 'quầy thu ngân',
    ex: { fr: 'La caisse est à droite.', en: 'The till is on the right.', vi: 'Quầy thu ngân ở bên phải.' }, note: L('Review from week 3: un sac = a bag. Vous voulez un sac ?', 'Ôn tuần 3: un sac = cái túi. Vous voulez un sac ?') },
  { id: 'v-ticketcaisse', fr: 'ticket de caisse', pos: 'noun', gender: 'm', article: 'le', plural: 'tickets de caisse', ipa: 'ti.kɛ də kɛs', en: 'receipt', vi: 'hóa đơn, phiếu thu',
    ex: { fr: 'Gardez le ticket de caisse.', en: 'Keep the receipt.', vi: 'Hãy giữ lại hóa đơn.' }, note: null },
];

const day = {
  ...meta(10, 5, 'a1', L('Can I try it on? In a clothes shop', 'Tôi thử được không? Trong cửa hàng quần áo')),
  prerequisites: ['fr-a1-w10-d04'],
  outcomes: [
    { id: 'o-shop-talk', ...L('Ask to try on clothes, give your size, and say if it fits.', 'Xin thử quần áo, nói cỡ của bạn, và nói có vừa không.') },
    { id: 'o-pay', ...L('Pay and answer the shop assistant’s questions.', 'Thanh toán và trả lời câu hỏi của nhân viên bán hàng.') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w10d05-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 6, 60: 8 }, outcomes: ['o-shop-talk', 'o-pay'],
      title: L('New words: in the shop', 'Từ mới: trong cửa hàng'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w10d05-v-match', 'vocabulary', 'shopping', L('Match each word with its meaning.', 'Nối mỗi từ với nghĩa của nó.'),
          [['la taille', L('the size', 'cỡ')], ['la pointure', L('the shoe size', 'cỡ giày')], ['la cabine', L('the fitting room', 'phòng thử đồ')], ['en espèces', L('in cash', 'bằng tiền mặt')], ['la caisse', L('the till', 'quầy thu ngân')], ['le ticket de caisse', L('the receipt', 'hóa đơn')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w10d05-v-e1', 'vocabulary', 'shopping', L('In a shoe shop, they ask for your…', 'Ở cửa hàng giày, người ta hỏi … của bạn'), ['taille', 'pointure', 'caisse'], 1, L('la pointure = shoe size.', 'la pointure = cỡ giày.')),
      ],
    },
    {
      id: 'w10d05-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 9, 60: 12 }, outcomes: ['o-shop-talk', 'o-pay'],
      title: L('Useful phrases: sizes, fitting, paying', 'Mẫu câu hữu ích: cỡ, vừa, thanh toán'),
      grammarTopic: { id: 'g-shop-phrases', level: 'a1', title: L('In a shop: faire du + size; trop + adjective; paying', 'Trong cửa hàng: faire du + cỡ; trop + tính từ; thanh toán') },
      steps: [
        info('w10d05-g-i1', L('Sizes and fitting', 'Cỡ và độ vừa'), [
          { t: 'objective', text: L('By the end of this lesson you can buy clothes in French from start to finish.', 'Cuối bài, bạn có thể mua quần áo bằng tiếng Pháp từ đầu đến cuối.') },
          { t: 'examples', rows: [
            ['Vous faites quelle taille ? — Je fais du 38 / du M.', L('What size are you? — I’m a 38 / an M.', 'Anh/chị mặc cỡ nào? — Tôi mặc cỡ 38 / cỡ M.')],
            ['Je peux essayer ce pantalon ?', L('Can I try on these trousers?', 'Tôi thử cái quần này được không?')],
            ['C’est trop grand. C’est trop petit.', L('It’s too big. It’s too small.', 'To quá. Nhỏ quá.')],
            ['Vous avez la taille au-dessus ? / en dessous ?', L('Do you have the next size up? / down?', 'Có cỡ lớn hơn không? / nhỏ hơn không?')],
            ['C’est parfait, je le prends.', L('It’s perfect, I’ll take it.', 'Vừa lắm, tôi lấy cái này.')]] },
          { t: 'p', text: L('faire du + size: the du (de + le) stays the same for all sizes: je fais du 40, du S, du 42. trop + adjective = too…: trop cher, trop long.', 'faire du + cỡ: du (de + le) giữ nguyên với mọi cỡ: je fais du 40, du S, du 42. trop + tính từ = quá…: trop cher, trop long.') },
          { t: 'tip', text: L('Je le prends / je la prends = I’ll take it (le, la = it: you will study these pronouns in A2). Learn them as set phrases for now.', 'Je le prends / je la prends = tôi lấy nó (le, la = nó: bạn sẽ học các đại từ này ở A2). Bây giờ hãy học thuộc như cụm cố định.') },
        ]),
        info('w10d05-g-i2', L('At the till', 'Ở quầy thu ngân'), [
          { t: 'examples', rows: [
            ['Vous payez comment ? — Par carte. / En espèces.', L('How are you paying? — By card. / In cash.', 'Anh/chị trả bằng gì? — Bằng thẻ. / Bằng tiền mặt.')],
            ['Vous voulez un sac ? — Non merci, ça va.', L('Would you like a bag? — No thanks, I’m fine.', 'Anh/chị có cần túi không? — Không, cảm ơn, không cần.')],
            ['Voici votre ticket de caisse. Bonne journée !', L('Here’s your receipt. Have a good day!', 'Đây là hóa đơn của anh/chị. Chúc một ngày tốt lành!')]] },
          { t: 'mistakes', rows: [
            ['Je fais 38.', 'Je fais du 38.', L('faire du + size.', 'faire du + cỡ.')],
            [L('C’est très grand. (it doesn’t fit)', 'C’est très grand. (không vừa)'), 'C’est trop grand.', L('trop = too (a problem); très = very.', 'trop = quá (có vấn đề); très = rất.')],
            ['Je paie pour le pull.', 'Je paie le pull.', L('payer + thing, no pour.', 'payer + đồ vật, không có pour.')]] },
        ]),
        mcq('w10d05-g-e1', 'grammar', 'shopping', L('Vous faites quelle taille ? — Je fais … 40.', 'Vous faites quelle taille ? — Je fais … 40.'), ['de la', 'le', 'du'], 2, L('faire du + size.', 'faire du + cỡ.')),
        mcq('w10d05-g-e2', 'grammar', 'shopping', L('The jacket is too big. You say:', 'Áo khoác to quá. Bạn nói:'), ['C’est trop grand.', 'C’est très petit.', 'C’est parfait.'], 0, L('trop grand = too big.', 'trop grand = to quá.')),
        text('w10d05-g-e3', 'grammar', 'vouloir-pouvoir', L('Translate: “Can I pay by card?”', 'Dịch: “Tôi có thể trả bằng thẻ không?”'), ['Je peux payer par carte ?', 'Est-ce que je peux payer par carte ?', 'Puis-je payer par carte ?'], L('Je peux payer par carte ?', 'Je peux payer par carte ?')),
        text('w10d05-g-e4', 'grammar', 'shopping', L('Complete: Vous avez la taille ___ ? (next size up)', 'Hoàn thành: Vous avez la taille ___ ? (cỡ lớn hơn)'), ['au-dessus'], L('la taille au-dessus.', 'la taille au-dessus.'), { frame: 'Vous avez la taille ___ ?' }),
        mcq('w10d05-g-e5', 'grammar', 'shopping', L('“Vous voulez un sac ?” You don’t need one:', '“Vous voulez un sac ?” Bạn không cần:'), ['Oui, je veux bien.', 'Non merci, ça va.', 'En espèces.'], 1, L('Non merci, ça va.', 'Non merci, ça va.')),
        order('w10d05-g-e6', 'grammar', 'shopping', L('Put the words in order: “Can I try on this dress?”', 'Sắp xếp các từ: “Tôi thử chiếc váy này được không?”'),
          ['Je', 'peux', 'essayer', 'cette', 'robe'], L('Je peux essayer cette robe ?', 'Je peux essayer cette robe ?'), ['robe', 'essayer', 'Je', 'cette', 'peux']),
      ],
    },
    {
      id: 'w10d05-listen', type: 'listening', skill: 'listening', minutes: { 45: 9, 60: 12 }, outcomes: ['o-shop-talk', 'o-pay'],
      title: L('Listening: buying shoes', 'Nghe: mua giày'),
      steps: [
        { id: 'w10d05-l-d1', kind: 'dialogue', heading: L('Minh needs shoes', 'Minh cần giày'), context: L('Minh is in a shoe shop in the city centre.', 'Minh đang ở một cửa hàng giày ở trung tâm thành phố.'), lines: [
          { sp: 'Vendeuse', fr: 'Bonjour, monsieur. Je peux vous aider ?', en: 'Hello, sir. Can I help you?', vi: 'Chào anh. Tôi có thể giúp gì cho anh?' },
          { sp: 'Minh', fr: 'Oui, je voudrais essayer ces chaussures noires, s’il vous plaît.', en: 'Yes, I’d like to try on these black shoes, please.', vi: 'Vâng, tôi muốn thử đôi giày đen này ạ.' },
          { sp: 'Vendeuse', fr: 'Bien sûr. Quelle est votre pointure ?', en: 'Of course. What’s your shoe size?', vi: 'Tất nhiên rồi. Anh đi giày cỡ bao nhiêu?' },
          { sp: 'Minh', fr: 'Je fais du 42.', en: 'I’m a 42.', vi: 'Tôi đi cỡ 42.' },
          { sp: 'Vendeuse', fr: 'Voilà. Alors ?', en: 'Here you are. So?', vi: 'Đây ạ. Thế nào ạ?' },
          { sp: 'Minh', fr: 'Elles sont un peu petites. Vous avez la pointure au-dessus ?', en: 'They’re a bit small. Do you have the next size up?', vi: 'Hơi chật một chút. Chị có cỡ lớn hơn không?' },
          { sp: 'Vendeuse', fr: 'Oui, voici du 43.', en: 'Yes, here’s a 43.', vi: 'Có, đây là cỡ 43.' },
          { sp: 'Minh', fr: 'C’est parfait ! Je peux payer par carte ?', en: 'That’s perfect! Can I pay by card?', vi: 'Vừa lắm! Tôi trả bằng thẻ được không?' },
          { sp: 'Vendeuse', fr: 'Oui, bien sûr. Vous voulez un sac ?', en: 'Yes, of course. Would you like a bag?', vi: 'Vâng, tất nhiên. Anh có cần túi không?' },
          { sp: 'Minh', fr: 'Non merci, ça va.', en: 'No thanks, I’m fine.', vi: 'Không, cảm ơn chị.' }],
          glossary: [['voilà', L('here you are, there', 'đây, đây ạ')], ['un peu', L('a bit', 'một chút')]] },
        mcq('w10d05-l-q1', 'listening', 'colours', L('Which shoes does Minh want to try?', 'Minh muốn thử đôi giày nào?'), ['The black ones', 'The white ones', 'The brown ones'], 0, L('ces chaussures noires.', 'ces chaussures noires.'), { optionsVi: ['Đôi đen', 'Đôi trắng', 'Đôi nâu'] }),
        mcq('w10d05-l-q2', 'listening', 'shopping', L('What size does he buy in the end?', 'Cuối cùng anh ấy mua cỡ nào?'), ['42', '43', '41'], 1, L('42 is a bit small; 43 is perfect.', '42 hơi chật; 43 vừa.')),
        mcq('w10d05-l-q3', 'listening', 'shopping', L('How does he pay?', 'Anh ấy trả bằng gì?'), ['By card', 'In cash', 'He doesn’t pay'], 0, L('Je peux payer par carte ?', 'Je peux payer par carte ?'), { optionsVi: ['Bằng thẻ', 'Bằng tiền mặt', 'Anh ấy không trả'] }),
        mcq('w10d05-l-q4', 'listening', 'shopping', L('Does he take a bag?', 'Anh ấy có lấy túi không?'), ['Yes', 'No'], 1, L('Non merci, ça va.', 'Non merci, ça va.'), { optionsVi: ['Có', 'Không'] }),
        { id: 'w10d05-l-rep', kind: 'repeat', heading: L('Listen and repeat', 'Nghe và nhắc lại'), items: [
          { fr: 'Je peux essayer ?', ipa: 'ʒə pø e.se.je' }, { fr: 'Je fais du 38.', ipa: 'ʒə fɛ dy tʁɑ̃t.ɥit' },
          { fr: 'C’est trop grand.', ipa: 'sɛ tʁo ɡʁɑ̃' }, { fr: 'Je peux payer par carte ?', ipa: 'ʒə pø pe.je paʁ kaʁt' }] },
      ],
    },
    {
      id: 'w10d05-speak', type: 'production', skill: 'speaking', minutes: { 45: 14, 60: 18 }, outcomes: ['o-shop-talk', 'o-pay'],
      title: L('Speaking: in a clothes shop', 'Nói: trong cửa hàng quần áo'),
      steps: [
        { id: 'w10d05-s1', kind: 'speak', skill: 'speaking', prompt: L('The shop assistant greets you. Say you would like to try on a jumper.', 'Nhân viên bán hàng chào bạn. Nói bạn muốn thử một cái áo len.'),
          question: 'Bonjour ! Je peux vous aider ?', reference: 'Bonjour ! Oui, je voudrais essayer ce pull, s’il vous plaît.' },
        { id: 'w10d05-s2', kind: 'speak', skill: 'speaking', prompt: L('The assistant asks your size. Answer (choose your size).', 'Nhân viên hỏi cỡ của bạn. Trả lời (chọn cỡ của bạn).'),
          question: 'Vous faites quelle taille ?', reference: 'Je fais du M. / Je fais du 38.' },
        { id: 'w10d05-s3', kind: 'speak', skill: 'speaking', prompt: L('The jumper is too big. Say so and ask for the next size down.', 'Cái áo len to quá. Hãy nói vậy và hỏi cỡ nhỏ hơn.'),
          question: 'Alors, ça va ?', reference: 'C’est trop grand. Vous avez la taille en dessous ?' },
        { id: 'w10d05-s4', kind: 'speak', skill: 'speaking', optional45: true, prompt: L('At the till: answer how you pay, and refuse the bag politely.', 'Ở quầy thu ngân: trả lời bạn trả bằng gì, và từ chối túi một cách lịch sự.'),
          question: 'Vous payez comment ? Vous voulez un sac ?', reference: 'Par carte, s’il vous plaît. Et non merci, ça va.' },
      ],
    },
    {
      id: 'w10d05-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 7, 60: 10 }, outcomes: ['o-shop-talk', 'o-pay'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        match('w10d05-c1', 'grammar', 'shopping', L('Match each question with its answer.', 'Nối mỗi câu hỏi với câu trả lời.'),
          [['Vous faites quelle taille ?', L('Du 40.', 'Du 40.')], ['Vous payez comment ?', L('En espèces.', 'En espèces.')], ['Vous voulez un sac ?', L('Non merci.', 'Non merci.')], ['Ça va ?', L('C’est trop petit.', 'C’est trop petit.')]],
          L('Learn these four questions: you will hear them in every shop.', 'Hãy học thuộc bốn câu hỏi này: bạn sẽ nghe ở mọi cửa hàng.')),
        mcq('w10d05-c2', 'vocabulary', 'shopping', L('Where do you try on clothes?', 'Bạn thử quần áo ở đâu?'), ['Dans la cabine d’essayage', 'À la caisse', 'Au marché'], 0, L('la cabine d’essayage = the fitting room.', 'la cabine d’essayage = phòng thử đồ.'), { optionsVi: ['Trong phòng thử đồ', 'Ở quầy thu ngân', 'Ở chợ'] }),
        text('w10d05-c3', 'grammar', 'vouloir-pouvoir', L('Review from day 4: Ils ___ des chaussures. (vouloir)', 'Ôn ngày 4: Ils ___ des chaussures. (vouloir)'), ['veulent'], L('ils veulent.', 'ils veulent.'), { frame: 'Ils ___ des chaussures.' }),
      ],
    },
  ],
};

day.provenance.created = '2026-11-30';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-11-30', by: 'Claude (AI acting as French teacher) + automated QA', notes: "A mistakes row (“C’est très grand pour moi, je ne peux pas”) was confusing; simplified. Answers rebalanced (78% → 44%). A vocabulary entry (sac) repeated a Week 3 word; replaced by caisse. Checked: faire du + size, la pointure for shoes, la taille au-dessus / en dessous, payer + object (no pour), je paie / je paye, par carte / en espèces, je le prends taught as a set phrase." };

require('./_culture')(day);
module.exports = day;
