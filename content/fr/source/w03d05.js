// Week 3 · Day 5 — Speaking: at the flea market. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const n = (id, fr, gender, article, plural, ipa, en, vi, ex, note) => ({ id, fr, pos: 'noun', gender, article, plural, ipa, en, vi, ex, note: note || null });
const vocabulary = [
  { id: 'v-commentditon', fr: 'Comment dit-on… en français ?', pos: 'expression', ipa: 'kɔ.mɑ̃ di.t‿ɔ̃ ɑ̃ fʁɑ̃.sɛ', en: 'How do you say… in French?', vi: '… nói thế nào bằng tiếng Pháp?',
    ex: { fr: 'Comment dit-on « cup » en français ?', en: 'How do you say “cup” in French?', vi: '“cup” nói thế nào bằng tiếng Pháp?' }, note: L('The final t of dit, normally silent, is pronounced and linked to on: dit-on [ditɔ̃].', 'Chữ t cuối của dit, bình thường không đọc, ở đây được đọc và nối với on: dit-on [ditɔ̃].') },
  { id: 'v-cestcombien', fr: 'C’est combien ?', pos: 'expression', ipa: 'sɛ kɔ̃.bjɛ̃', en: 'How much is it?', vi: 'Bao nhiêu tiền?',
    ex: { fr: 'La lampe, c’est combien ?', en: 'How much is the lamp?', vi: 'Cái đèn bao nhiêu tiền?' }, note: L('More formal: Combien coûte… ?', 'Trang trọng hơn: Combien coûte… ?') },
  { id: 'v-jecherche', fr: 'je cherche…', pos: 'expression', ipa: 'ʒə ʃɛʁʃ', en: 'I’m looking for…', vi: 'tôi đang tìm…',
    ex: { fr: 'Je cherche une table pour ma cuisine.', en: 'I’m looking for a table for my kitchen.', vi: 'Tôi đang tìm một cái bàn cho nhà bếp.' }, note: null },
  { id: 'v-euro', fr: 'euro', pos: 'noun', gender: 'm', article: 'l’', plural: 'euros', ipa: 'ø.ʁo', en: 'euro', vi: 'đồng euro',
    ex: { fr: 'Ça fait dix euros.', en: 'That comes to ten euros.', vi: 'Tổng cộng mười euro.' }, note: L('Liaison: dix euros [di.zø.ʁo], un euro [ɛ̃.nø.ʁo].', 'Nối âm: dix euros [di.zø.ʁo], un euro [ɛ̃.nø.ʁo].') },
  n('v-verre', 'verre', 'm', 'le', 'verres', 'vɛʁ', 'glass (for drinking; also the material)', 'cái ly, cốc thủy tinh; thủy tinh', { fr: 'Un verre d’eau, s’il vous plaît.', en: 'A glass of water, please.', vi: 'Cho tôi một ly nước.' }),
  n('v-tasse', 'tasse', 'f', 'la', 'tasses', 'tas', 'cup', 'cái tách', { fr: 'Une tasse de thé ?', en: 'A cup of tea?', vi: 'Một tách trà nhé?' }),
  n('v-assiette', 'assiette', 'f', 'l’', 'assiettes', 'a.sjɛt', 'plate', 'cái đĩa', { fr: 'Les assiettes sont dans la cuisine.', en: 'The plates are in the kitchen.', vi: 'Đĩa ở trong bếp.' }),
  n('v-bouteille', 'bouteille', 'f', 'la', 'bouteilles', 'bu.tɛj', 'bottle', 'cái chai', { fr: 'Une bouteille d’eau', en: 'A bottle of water', vi: 'Một chai nước' }),
  n('v-truc', 'truc', 'm', 'le', 'trucs', 'tʁyk', 'thing, thingy (informal)', 'cái đồ, cái thứ (thân mật)', { fr: 'C’est quoi, ce truc ?', en: 'What’s this thing?', vi: 'Cái thứ này là gì vậy?' }, L('Very useful when you don’t know a word, but informal. Neutral: la chose.', 'Rất hữu ích khi bạn không biết từ, nhưng thân mật. Trung tính: la chose.')),
];

const day = {
  ...meta(3, 5, 'a1', L('Speaking: at the flea market', 'Nói: ở chợ đồ cũ')),
  prerequisites: ['fr-a1-w03-d04'],
  outcomes: [
    { id: 'o-ask', ...L('Ask what something is, and how to say a word in French.', 'Hỏi một vật là gì và một từ nói thế nào bằng tiếng Pháp.') },
    { id: 'o-price', ...L('Ask and understand prices up to 69 euros.', 'Hỏi và hiểu giá đến 69 euro.') },
    { id: 'o-shop', ...L('Say what you are looking for with the right article.', 'Nói bạn đang tìm gì với mạo từ đúng.') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w03d05-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 6, 60: 8 }, outcomes: ['o-ask', 'o-shop'],
      title: L('New words: shopping for things', 'Từ mới: mua đồ'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w03d05-v-match', 'vocabulary', 'objects', L('Match each word with its meaning.', 'Nối mỗi từ với nghĩa của nó.'),
          [['la tasse', L('the cup', 'cái tách')], ['le verre', L('the glass', 'cái ly')], ['l’assiette', L('the plate', 'cái đĩa')],
           ['la bouteille', L('the bottle', 'cái chai')], ['le truc', L('the thing (informal)', 'cái đồ (thân mật)')], ['je cherche', L('I’m looking for', 'tôi đang tìm')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
      ],
    },
    {
      id: 'w03d05-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 9, 60: 12 }, outcomes: ['o-ask', 'o-shop', 'o-price'],
      title: L('Grammar: asking about things and prices', 'Ngữ pháp: hỏi về đồ vật và giá cả'),
      grammarTopic: { id: 'g-shopping-articles', level: 'a1', title: L('Choosing articles when shopping; asking prices', 'Chọn mạo từ khi mua sắm; hỏi giá') },
      steps: [
        info('w03d05-g-i1', L('Which article?', 'Dùng mạo từ nào?'), [
          { t: 'objective', text: L('By the end of this lesson you can buy something at a market, even if you don’t know its name.', 'Cuối bài, bạn có thể mua đồ ở chợ, kể cả khi không biết tên món đồ.') },
          { t: 'patterns', rows: [
            ['Je cherche une lampe.', L('any lamp: un / une', 'một cái đèn bất kỳ: un / une'), L('I’m looking for a lamp.', 'Tôi đang tìm một cái đèn.')],
            ['Vous avez des tasses ?', L('some, plural: des', 'vài, số nhiều: des'), L('Do you have (any) cups?', 'Anh/chị có tách không?')],
            ['La lampe, c’est combien ?', L('this specific lamp: le / la', 'cái đèn cụ thể này: le / la'), L('How much is the lamp?', 'Cái đèn bao nhiêu tiền?')],
            ['Ça fait quinze euros.', L('the seller’s answer', 'câu trả lời của người bán'), L('That’s fifteen euros.', 'Mười lăm euro.')]] },
          { t: 'tip', text: L('Don’t know the word? Point and say: C’est quoi, ça ? or Comment dit-on… en français ? Then repeat the word with its article.', 'Không biết từ? Chỉ tay và nói: C’est quoi, ça ? hoặc Comment dit-on… en français ? Rồi nhắc lại từ đó kèm mạo từ.') },
          { t: 'compare', text: L('Bargaining is not common in French shops, but at a brocante (flea market) you can politely ask: C’est possible à dix euros ?', 'Ở cửa hàng Pháp thường không mặc cả, nhưng ở brocante (chợ đồ cũ) bạn có thể hỏi lịch sự: C’est possible à dix euros ?') },
        ]),
        mcq('w03d05-g-e1', 'grammar', 'articles', L('You want any cup: Je cherche … tasse.', 'Bạn muốn một cái tách bất kỳ: Je cherche … tasse.'), ['la', 'une', 'des'], 1, L('Any cup, feminine: une tasse.', 'Một cái tách bất kỳ, giống cái: une tasse.')),
        mcq('w03d05-g-e2', 'grammar', 'articles', L('You point at a specific glass: … verre, c’est combien ?', 'Bạn chỉ vào một cái ly cụ thể: … verre, c’est combien ?'), ['Le', 'Un', 'Des'], 0, L('Specific: le verre.', 'Cụ thể: le verre.')),
        mcq('w03d05-g-e3', 'grammar', 'articles', L('Vous avez … assiettes ?', 'Vous avez … assiettes ?'), ['une', 'la', 'des'], 2, L('Some plates, plural: des assiettes.', 'Vài cái đĩa, số nhiều: des assiettes.')),
        text('w03d05-g-e4', 'grammar', 'objects', L('Write the question: “How much is it?”', 'Viết câu hỏi: “Bao nhiêu tiền?”'), ['C’est combien ?', 'Ça coûte combien ?', 'Combien ça coûte ?', 'Ça fait combien ?', 'Combien ça fait ?'], L('C’est combien ? (Also right: Ça coûte combien ?, and for a total, Ça fait combien ?)', 'C’est combien ? (Cũng đúng: Ça coûte combien ?, và khi hỏi tổng tiền: Ça fait combien ?)')),
        text('w03d05-g-e5', 'grammar', 'objects', L('Translate: “I’m looking for a lamp.”', 'Dịch: “Tôi đang tìm một cái đèn.”'), ['Je cherche une lampe.'], L('Je cherche une lampe.', 'Je cherche une lampe.')),
        order('w03d05-g-e6', 'grammar', 'objects', L('Put the words in order: “How do you say ‘cup’ in French?”', 'Sắp xếp các từ: “‘cup’ nói thế nào bằng tiếng Pháp?”'),
          ['Comment', 'dit-on', '« cup »', 'en', 'français', '?'], L('Comment dit-on « cup » en français ?', 'Comment dit-on « cup » en français ?'), ['en', '?', 'dit-on', 'Comment', 'français', '« cup »']),
      ],
    },
    {
      id: 'w03d05-listen', type: 'listening', skill: 'listening', minutes: { 45: 9, 60: 12 }, outcomes: ['o-price', 'o-ask'],
      title: L('Listening: at the brocante', 'Nghe: ở chợ đồ cũ'),
      steps: [
        { id: 'w03d05-l-d1', kind: 'dialogue', heading: L('Linh furnishes her studio', 'Linh sắm đồ cho căn hộ'), context: L('Linh and Minh at a Sunday flea market.', 'Linh và Minh ở chợ đồ cũ ngày Chủ nhật.'), lines: [
          { sp: 'Linh', fr: 'Bonjour, monsieur ! Je cherche une lampe pour mon bureau.', en: 'Hello! I’m looking for a lamp for my desk.', vi: 'Chào chú! Cháu đang tìm một cái đèn cho bàn học.' },
          { sp: 'Vendeur', fr: 'J’ai une lampe ici, regardez. Elle est très jolie.', en: 'I have a lamp here, look. It’s very pretty.', vi: 'Có một cái đèn đây, cháu xem này. Đẹp lắm.' },
          { sp: 'Linh', fr: 'Elle est combien ?', en: 'How much is it?', vi: 'Cái này bao nhiêu ạ?' },
          { sp: 'Vendeur', fr: 'Vingt-cinq euros.', en: 'Twenty-five euros.', vi: 'Hai mươi lăm euro.' },
          { sp: 'Linh', fr: 'C’est possible à vingt euros ?', en: 'Is twenty euros possible?', vi: 'Hai mươi euro được không ạ?' },
          { sp: 'Vendeur', fr: 'D’accord, vingt euros.', en: 'OK, twenty euros.', vi: 'Được, hai mươi euro.' },
          { sp: 'Minh', fr: 'Pardon, monsieur, c’est quoi, ce truc ?', en: 'Excuse me, what’s this thing?', vi: 'Xin lỗi chú, cái này là cái gì ạ?' },
          { sp: 'Vendeur', fr: 'C’est un moulin à café ! Dix euros.', en: 'It’s a coffee grinder! Ten euros.', vi: 'Đó là cái cối xay cà phê! Mười euro.' }],
          glossary: [['regardez', L('look (polite instruction)', 'xem này (lịch sự)')], ['d’accord', L('OK, agreed', 'được, đồng ý')], ['un moulin à café', L('a coffee grinder', 'cối xay cà phê')]] },
        mcq('w03d05-l-q1', 'listening', 'objects', L('What is Linh looking for?', 'Linh đang tìm gì?'), ['A table', 'A lamp', 'A cup'], 1, L('Je cherche une lampe.', 'Je cherche une lampe.'), { optionsVi: ['Một cái bàn', 'Một cái đèn', 'Một cái tách'] }),
        mcq('w03d05-l-q2', 'listening', 'numbers', L('How much does Linh pay for the lamp?', 'Linh trả bao nhiêu cho cái đèn?'), ['25 €', '10 €', '20 €'], 2, L('D’accord, vingt euros.', 'D’accord, vingt euros.')),
        mcq('w03d05-l-q3', 'listening', 'objects', L('How does Minh ask about the unknown object?', 'Minh hỏi về món đồ lạ thế nào?'), ['C’est quoi, ce truc ?', 'Comment ça s’écrit ?', 'C’est combien ?'], 0, L('C’est quoi, ce truc ? — informal but very common.', 'C’est quoi, ce truc ? — thân mật nhưng rất phổ biến.')),
        mcq('w03d05-l-q4', 'listening', 'gender', L('The seller says Elle est très jolie. Elle refers to…', 'Người bán nói Elle est très jolie. Elle chỉ…'), ['Linh', 'the lamp', 'the coffee grinder'], 1, L('la lampe → elle.', 'la lampe → elle.'), { optionsVi: ['Linh', 'cái đèn', 'cái cối xay cà phê'] }),
        dictation('w03d05-l-dict1', 'Ça fait quinze euros.', L('quinze euros: liaison [kɛ̃.zø.ʁo].', 'quinze euros: nối âm [kɛ̃.zø.ʁo].')),
      ],
    },
    {
      id: 'w03d05-speak', type: 'production', skill: 'speaking', minutes: { 45: 14, 60: 18 }, outcomes: ['o-ask', 'o-price', 'o-shop'],
      title: L('Speaking: role-plays at the market', 'Nói: đóng vai ở chợ'),
      steps: [
        { id: 'w03d05-s1', kind: 'speak', skill: 'speaking', prompt: L('Greet the seller and say you are looking for two cups.', 'Chào người bán và nói bạn đang tìm hai cái tách.'),
          question: 'Bonjour ! Je peux vous aider ?', reference: 'Bonjour, monsieur ! Je cherche deux tasses, s’il vous plaît.' },
        { id: 'w03d05-s2', kind: 'speak', skill: 'speaking', prompt: L('Ask the price of the specific plates in front of you.', 'Hỏi giá những cái đĩa ngay trước mặt bạn.'),
          question: 'Ce sont de belles assiettes, non ?', reference: 'Oui ! Les assiettes, c’est combien ?' },
        { id: 'w03d05-s3', kind: 'speak', skill: 'speaking', prompt: L('You don’t know the word for an object. Ask what it is, politely.', 'Bạn không biết tên một món đồ. Hỏi lịch sự xem đó là gì.'),
          question: 'Et ça, c’est très ancien.', reference: 'Pardon, qu’est-ce que c’est ?' },
        { id: 'w03d05-s4', kind: 'speak', skill: 'speaking', optional45: true, prompt: L('The seller says 30 euros. Politely offer 25 euros.', 'Người bán nói 30 euro. Đề nghị lịch sự 25 euro.'),
          question: 'Ça fait trente euros.', reference: 'C’est possible à vingt-cinq euros ?' },
      ],
    },
    {
      id: 'w03d05-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 7, 60: 10 }, outcomes: ['o-shop', 'o-price'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        mcq('w03d05-c1', 'listening', 'numbers', L('Listen. How much?', 'Nghe. Bao nhiêu tiền?'), ['36 €', '46 €', '26 €'], 0, L('trente-six euros.', 'trente-six euros.'), { audio: 'Ça fait trente-six euros.' }),
        text('w03d05-c2', 'grammar', 'plural', L('Review from day 4: plural of un journal → des ___', 'Ôn ngày 4: số nhiều của un journal → des ___'), ['journaux'], L('-al → -aux.', '-al → -aux.'), { frame: 'des ___' }),
        mcq('w03d05-c3', 'vocabulary', 'objects', L('Le truc is…', 'Le truc là…'), ['formal', 'informal'], 1, L('Informal; neutral: la chose.', 'Thân mật; trung tính: la chose.'), { optionsVi: ['trang trọng', 'thân mật'] }),
      ],
    },
  ],
};

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-11-29', by: 'Claude (AI acting as French teacher) + automated QA', notes: 'Checked prices, liaison with euros and brocante bargaining note; no corrections needed.' };

require('./_culture')(day);
module.exports = day;
