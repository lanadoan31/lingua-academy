// Week 10 · Day 4 — vouloir, pouvoir, je voudrais; writing a message about Christmas shopping. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-vouloir', fr: 'vouloir', pos: 'verb', ipa: 'vu.lwaʁ', en: 'to want', vi: 'muốn',
    ex: { fr: 'Je veux un pull chaud.', en: 'I want a warm jumper.', vi: 'Tôi muốn một cái áo len ấm.' }, note: L('Irregular. To ask politely, say je voudrais.', 'Bất quy tắc. Để hỏi lịch sự, nói je voudrais.'),
    conj: L('je veux, tu veux, il/elle/on veut, nous voulons, vous voulez, ils/elles veulent', 'je veux, tu veux, il/elle/on veut, nous voulons, vous voulez, ils/elles veulent') },
  { id: 'v-pouvoir', fr: 'pouvoir', pos: 'verb', ipa: 'pu.vwaʁ', en: 'can, to be able to', vi: 'có thể',
    ex: { fr: 'Je peux essayer cette robe ?', en: 'Can I try on this dress?', vi: 'Tôi có thể thử chiếc váy này không?' }, note: L('Irregular, with the same pattern as vouloir.', 'Bất quy tắc, cùng mẫu với vouloir.'),
    conj: L('je peux, tu peux, il/elle/on peut, nous pouvons, vous pouvez, ils/elles peuvent', 'je peux, tu peux, il/elle/on peut, nous pouvons, vous pouvez, ils/elles peuvent') },
  { id: 'v-jevoudrais', fr: 'je voudrais', pos: 'expression', ipa: 'ʒə vu.dʁɛ', en: 'I would like', vi: 'tôi muốn (lịch sự)',
    ex: { fr: 'Je voudrais ce pull en bleu, s’il vous plaît.', en: 'I’d like this jumper in blue, please.', vi: 'Tôi muốn cái áo len này màu xanh dương ạ.' }, note: L('The polite form of je veux. Use it in shops, restaurants, on the phone.', 'Dạng lịch sự của je veux. Dùng ở cửa hàng, nhà hàng, khi gọi điện.') },
  { id: 'v-essayer', fr: 'essayer', pos: 'verb', ipa: 'e.se.je', en: 'to try; to try on (clothes)', vi: 'thử; thử (quần áo)',
    ex: { fr: 'J’essaie ce pantalon.', en: 'I’m trying on these trousers.', vi: 'Tôi đang thử cái quần này.' }, note: L('Like payer: y → i when the ending is silent: j’essaie, ils essaient (nous essayons). You will also see j’essaye.', 'Giống payer: y → i khi đuôi câm: j’essaie, ils essaient (nous essayons). Bạn cũng sẽ gặp j’essaye.') },
  { id: 'v-aider', fr: 'aider', pos: 'verb', ipa: 'e.de', en: 'to help', vi: 'giúp đỡ',
    ex: { fr: 'Je peux vous aider ?', en: 'Can I help you?', vi: 'Tôi có thể giúp gì cho anh/chị?' }, note: L('What shop assistants say when you come in.', 'Câu nhân viên bán hàng nói khi bạn bước vào.') },
  { id: 'v-porter', fr: 'porter', pos: 'verb', ipa: 'pɔʁ.te', en: 'to wear; to carry', vi: 'mặc, mang; xách',
    ex: { fr: 'Elle porte une robe verte.', en: 'She’s wearing a green dress.', vi: 'Cô ấy mặc một chiếc váy xanh lá.' }, note: null },
  { id: 'v-quelquechose', fr: 'quelque chose', pos: 'expression', ipa: 'kɛl.kə ʃoz', en: 'something', vi: 'cái gì đó, thứ gì đó',
    ex: { fr: 'Tu cherches quelque chose ?', en: 'Are you looking for something?', vi: 'Bạn đang tìm gì à?' }, note: L('Two words. Autre chose ? = Anything else?', 'Hai từ. Autre chose ? = Còn gì nữa không?') },
  { id: 'v-anoel', fr: 'à Noël', pos: 'expression', ipa: 'a nɔ.ɛl', en: 'at Christmas', vi: 'vào dịp Giáng sinh',
    ex: { fr: 'À Noël, on offre des cadeaux.', en: 'At Christmas, people give presents.', vi: 'Vào dịp Giáng sinh, người ta tặng quà.' }, note: L('Joyeux Noël ! = Merry Christmas! The ë is said separately: No-ël.', 'Joyeux Noël ! = Giáng sinh vui vẻ! Chữ ë đọc tách riêng: No-ël.') },
];

const day = {
  ...meta(10, 4, 'a1', L('I want, I can, I would like: vouloir and pouvoir', 'Tôi muốn, tôi có thể: vouloir và pouvoir')),
  prerequisites: ['fr-a1-w10-d03'],
  outcomes: [
    { id: 'o-vouloir-pouvoir', ...L('Use vouloir and pouvoir in the present, + noun or + infinitive.', 'Dùng vouloir và pouvoir ở thì hiện tại, + danh từ hoặc + động từ nguyên mẫu.') },
    { id: 'o-voudrais', ...L('Choose between je veux and the polite je voudrais.', 'Chọn giữa je veux và dạng lịch sự je voudrais.') },
    { id: 'o-write-plan', ...L('Write a message about a shopping plan (about 50 words).', 'Viết một tin nhắn về kế hoạch mua sắm (khoảng 50 từ).') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w10d04-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 6, 60: 8 }, outcomes: ['o-vouloir-pouvoir'],
      title: L('New words: wanting and trying', 'Từ mới: muốn và thử'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w10d04-v-match', 'vocabulary', 'vouloir-pouvoir', L('Match each word with its meaning.', 'Nối mỗi từ với nghĩa của nó.'),
          [['vouloir', L('to want', 'muốn')], ['pouvoir', L('can', 'có thể')], ['essayer', L('to try on', 'thử')], ['aider', L('to help', 'giúp đỡ')], ['porter', L('to wear', 'mặc')], ['quelque chose', L('something', 'thứ gì đó')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w10d04-v-e1', 'vocabulary', 'shopping', L('A shop assistant says “Je peux vous aider ?”. It means…', 'Nhân viên bán hàng nói “Je peux vous aider ?”. Nghĩa là…'), ['Can I help you?', 'Do you want to pay?', 'Can you help me?'], 0, L('aider = to help; je peux = I can.', 'aider = giúp; je peux = tôi có thể.'), { optionsVi: ['Tôi có thể giúp gì cho anh/chị?', 'Anh/chị muốn thanh toán không?', 'Anh/chị giúp tôi được không?'] }),
      ],
    },
    {
      id: 'w10d04-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 12, 60: 15 }, outcomes: ['o-vouloir-pouvoir', 'o-voudrais'],
      title: L('Grammar: vouloir, pouvoir, je voudrais', 'Ngữ pháp: vouloir, pouvoir, je voudrais'),
      grammarTopic: { id: 'g-vouloir-pouvoir', level: 'a1', title: L('vouloir and pouvoir in the present; je voudrais', 'vouloir và pouvoir ở thì hiện tại; je voudrais') },
      steps: [
        info('w10d04-g-i1', L('Two verbs, one pattern', 'Hai động từ, một mẫu'), [
          { t: 'objective', text: L('By the end of this lesson you can say what you want and what you can do, politely.', 'Cuối bài, bạn có thể nói bạn muốn gì và có thể làm gì, một cách lịch sự.') },
          { t: 'table', head: [L('Pronoun', 'Đại từ'), 'vouloir', 'pouvoir'], rows: [
            ['je', 'veux [vø]', 'peux [pø]'], ['tu', 'veux [vø]', 'peux [pø]'], ['il / elle / on', 'veut [vø]', 'peut [pø]'],
            ['nous', 'voulons', 'pouvons'], ['vous', 'voulez', 'pouvez'], ['ils / elles', 'veulent [vœl]', 'peuvent [pœv]']] },
          { t: 'p', text: L('je, tu, il all sound the same: [vø], [pø] (day 2: [ø] at the end of a syllable). In ils veulent, ils peuvent you hear the consonant, and the vowel opens: [œ].', 'je, tu, il đều đọc giống nhau: [vø], [pø] (ngày 2: [ø] ở cuối âm tiết). Trong ils veulent, ils peuvent bạn nghe thấy phụ âm, và nguyên âm mở ra: [œ].') },
          { t: 'examples', rows: [
            ['Je veux un pull. Je veux acheter un pull.', L('I want a jumper. I want to buy a jumper.', 'Tôi muốn một cái áo len. Tôi muốn mua một cái áo len.')],
            ['Est-ce que je peux essayer ce pantalon ?', L('Can I try on these trousers?', 'Tôi có thể thử cái quần này không?')],
            ['On peut payer par carte ?', L('Can we pay by card?', 'Có thể trả bằng thẻ không?')],
            ['Je ne peux pas travailler samedi.', L('I can’t work on Saturday.', 'Tôi không thể làm việc thứ bảy.')]] },
          { t: 'p', text: L('After vouloir and pouvoir, the next verb stays in the infinitive, like after aimer.', 'Sau vouloir và pouvoir, động từ tiếp theo giữ nguyên mẫu, giống sau aimer.') },
        ]),
        info('w10d04-g-i2', L('je veux or je voudrais?', 'je veux hay je voudrais?'), [
          { t: 'p', text: L('je veux is direct. To a shop assistant, a waiter or a stranger, it can sound rude. Use je voudrais (week 6), the polite form: Je voudrais ce pull, s’il vous plaît.', 'je veux rất trực tiếp. Nói với nhân viên bán hàng, người phục vụ hay người lạ, nó có thể nghe bất lịch sự. Hãy dùng je voudrais (tuần 6), dạng lịch sự: Je voudrais ce pull, s’il vous plaît.') },
          { t: 'tip', text: L('With friends, je veux is fine: Tu veux un café ? — Oui, je veux bien ! (je veux bien = yes, gladly).', 'Với bạn bè, je veux không sao: Tu veux un café ? — Oui, je veux bien ! (je veux bien = vâng, sẵn lòng).') },
          { t: 'mistakes', rows: [
            [L('Je veux un café. (to a waiter)', 'Je veux un café. (nói với người phục vụ)'), 'Je voudrais un café, s’il vous plaît.', L('To a waiter: je voudrais.', 'Với người phục vụ: je voudrais.')],
            ['Ils veut des chaussures.', 'Ils veulent des chaussures.', L('ils → veulent.', 'ils → veulent.')],
            ['Je peux achète.', 'Je peux acheter.', L('pouvoir + infinitive.', 'pouvoir + động từ nguyên mẫu.')]] },
        ]),
        mcq('w10d04-g-e1', 'grammar', 'vouloir-pouvoir', L('Tu … un café ?', 'Tu … un café ?'), ['veut', 'veux', 'voulez'], 1, L('tu veux.', 'tu veux.')),
        text('w10d04-g-e2', 'grammar', 'vouloir-pouvoir', L('Complete with pouvoir: Nous ___ payer par carte ?', 'Hoàn thành với pouvoir: Nous ___ payer par carte ?'), ['pouvons'], L('nous pouvons.', 'nous pouvons.'), { frame: 'Nous ___ payer par carte ?' }),
        text('w10d04-g-e3', 'grammar', 'vouloir-pouvoir', L('Complete with vouloir: Ils ___ des chaussures noires.', 'Hoàn thành với vouloir: Ils ___ des chaussures noires.'), ['veulent'], L('ils veulent [vœl].', 'ils veulent [vœl].'), { frame: 'Ils ___ des chaussures noires.' }),
        mcq('w10d04-g-e4', 'grammar', 'vouloir-pouvoir', L('In a shop, which is the most polite?', 'Trong cửa hàng, câu nào lịch sự nhất?'), ['Je veux ce pull.', 'Ce pull !', 'Je voudrais ce pull, s’il vous plaît.'], 2, L('je voudrais + s’il vous plaît.', 'je voudrais + s’il vous plaît.')),
        mcq('w10d04-g-e5', 'grammar', 'vouloir-pouvoir', L('Vous … essayer cette veste.', 'Vous … essayer cette veste.'), ['pouvez', 'peuvent', 'peut'], 0, L('vous pouvez.', 'vous pouvez.')),
        text('w10d04-g-e6', 'grammar', 'vouloir-pouvoir', L('Translate: “I can’t work on Saturday.”', 'Dịch: “Tôi không thể làm việc vào thứ bảy.”'), ['Je ne peux pas travailler samedi.', 'Je ne peux pas travailler le samedi.'], L('ne + peux + pas + infinitive.', 'ne + peux + pas + động từ nguyên mẫu.')),
        order('w10d04-g-e7', 'grammar', 'vouloir-pouvoir', L('Put the words in order: “Can I try on these trousers?”', 'Sắp xếp các từ: “Tôi có thể thử cái quần này không?”'),
          ['Est-ce que', 'je', 'peux', 'essayer', 'ce', 'pantalon'], L('Est-ce que je peux essayer ce pantalon ?', 'Est-ce que je peux essayer ce pantalon ?'), ['pantalon', 'peux', 'ce', 'Est-ce que', 'essayer', 'je']),
      ],
    },
    {
      id: 'w10d04-read', type: 'reading', skill: 'reading', minutes: { 45: 6, 60: 8 }, outcomes: ['o-write-plan', 'o-vouloir-pouvoir'],
      title: L('Reading: a model text', 'Đọc: một bài mẫu'),
      steps: [
        { id: 'w10d04-r-text', kind: 'reading', heading: L('Message de Linh à Léa', 'Message de Linh à Léa'), words: 76, origin: 'original',
          paras: [
            'Salut Léa ! Je voudrais acheter des cadeaux de Noël pour ma famille à Hanoï. Tu es libre samedi ? On peut aller au {{centre commercial|a-centre}} de la Part-Dieu ensemble.',
            'Ma mère veut un livre de cuisine française. Mon frère Nam adore le football : il veut un {{maillot|a-maillot}} de l’OL. Pour ma grand-mère, je voudrais un {{foulard en soie|a-foulard}} de Lyon.',
            'Mais je ne peux pas {{dépenser|a-depenser}} beaucoup : cent euros {{maximum|a-max}} ! Tu peux m’aider ? Bises, Linh'],
          annotations: {
            'a-centre': { fr: 'le centre commercial', en: 'the shopping centre, mall', vi: 'trung tâm thương mại', note: null },
            'a-maillot': { fr: 'le maillot de l’OL', en: 'the shirt of Olympique Lyonnais (Lyon’s football club)', vi: 'áo đấu của Olympique Lyonnais (câu lạc bộ bóng đá Lyon)', note: null },
            'a-foulard': { fr: 'un foulard en soie', en: 'a silk scarf', vi: 'một chiếc khăn lụa', note: L('Lyon has been a city of silk for centuries.', 'Lyon là thành phố của lụa từ nhiều thế kỷ.') },
            'a-depenser': { fr: 'dépenser', en: 'to spend (money)', vi: 'tiêu (tiền)', note: null },
            'a-max': { fr: 'maximum', en: 'maximum, at most', vi: 'tối đa', note: L('Tu peux m’aider ? = Can you help me? (m’ = me)', 'Tu peux m’aider ? = Bạn giúp mình được không? (m’ = tôi)') } } },
        mcq('w10d04-r-q1', 'reading', 'shopping', L('Why does Linh want to go shopping?', 'Tại sao Linh muốn đi mua sắm?'), ['To buy Christmas presents for her family', 'For the sales', 'To buy clothes for herself'], 0,
          L('des cadeaux de Noël pour ma famille à Hanoï.', 'des cadeaux de Noël pour ma famille à Hanoï.'), { optionsVi: ['Để mua quà Giáng sinh cho gia đình', 'Vì mùa giảm giá', 'Để mua quần áo cho mình'] }),
        mcq('w10d04-r-q2', 'reading', 'vouloir-pouvoir', L('What does Nam want?', 'Nam muốn gì?'), ['A cookbook', 'A silk scarf', 'A football shirt'], 2, L('il veut un maillot de l’OL.', 'il veut un maillot de l’OL.'), { optionsVi: ['Một cuốn sách nấu ăn', 'Một chiếc khăn lụa', 'Một chiếc áo đấu bóng đá'] }),
        mcq('w10d04-r-q3', 'reading', 'vouloir-pouvoir', L('How much can Linh spend?', 'Linh có thể tiêu bao nhiêu?'), ['50 € at most', '100 € at most', 'As much as she wants'], 1, L('je ne peux pas dépenser beaucoup : cent euros maximum.', 'je ne peux pas dépenser beaucoup : cent euros maximum.'), { optionsVi: ['Tối đa 50 €', 'Tối đa 100 €', 'Bao nhiêu cũng được'] }),
      ],
    },
    {
      id: 'w10d04-write', type: 'production', skill: 'writing', minutes: { 45: 15, 60: 20 }, outcomes: ['o-write-plan', 'o-vouloir-pouvoir'],
      title: L('Writing: a shopping plan', 'Viết: kế hoạch mua sắm'),
      steps: [
        info('w10d04-w-plan', L('Plan your text', 'Lên ý cho bài viết'), [
          { t: 'table', head: [L('Part', 'Phần'), L('Useful French', 'Tiếng Pháp hữu ích')], rows: [
            [L('What you want to buy', 'Bạn muốn mua gì'), 'Je voudrais acheter… / Je veux…'],
            [L('For whom', 'Cho ai'), 'pour ma sœur, pour mon ami…'],
            [L('Where and when', 'Ở đâu và khi nào'), 'On peut aller au marché / au centre-ville samedi ?'],
            [L('A limit or a problem', 'Giới hạn hoặc vấn đề'), 'Je ne peux pas dépenser beaucoup. Je ne peux pas dimanche.'],
            [L('A question', 'Một câu hỏi'), 'Tu es libre ? Tu veux aller au marché avec moi ?']] },
          { t: 'tip', text: L('Remember: vouloir / pouvoir + infinitive (acheter, aller, payer).', 'Nhớ: vouloir / pouvoir + động từ nguyên mẫu (acheter, aller, payer).') },
        ]),
        { id: 'w10d04-w1', kind: 'write', skill: 'writing',
          prompt: L('Write a message to a friend (about 50 words): you want to buy a present, say for whom and what, suggest where and when to go, and give one limit (money, time).', 'Viết tin nhắn cho một người bạn (khoảng 50 từ): bạn muốn mua quà, nói cho ai và mua gì, đề nghị đi đâu và khi nào, và nêu một giới hạn (tiền, thời gian).'),
          model: 'Salut Hugo ! Je voudrais acheter un cadeau pour ma sœur : elle veut une veste noire. Tu es libre samedi après-midi ? On peut aller au centre-ville ensemble. Je ne peux pas le matin : je travaille. Et je ne veux pas dépenser beaucoup ! Bises.',
          hints: [
            { re: '\\b(veux|veut|voulons|voulez|veulent|voudrais)\\b', label: L('vouloir / je voudrais.', 'Đã có vouloir / je voudrais.'), miss: L('Say what you want: je voudrais acheter…', 'Nói bạn muốn gì: je voudrais acheter…') },
            { re: '\\b(peux|peut|pouvons|pouvez|peuvent)\\b', label: L('pouvoir.', 'Đã có pouvoir.'), miss: L('Use pouvoir: on peut aller… / je ne peux pas…', 'Dùng pouvoir: on peut aller… / je ne peux pas…') },
            { re: '\\b(cadeau|cadeaux)\\b', label: L('The present.', 'Đã có món quà.'), miss: L('Mention the present: un cadeau pour…', 'Nhắc đến món quà: un cadeau pour…') }],
          checklist: [L('vouloir / pouvoir + infinitive.', 'vouloir / pouvoir + động từ nguyên mẫu.'), L('ils veulent, ils peuvent (not veut, peut).', 'ils veulent, ils peuvent (không phải veut, peut).'), L('ne… pas around the conjugated verb: je ne peux pas acheter.', 'ne… pas bao quanh động từ chia: je ne peux pas acheter.')] },
      ],
    },
    {
      id: 'w10d04-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 6, 60: 9 }, outcomes: ['o-vouloir-pouvoir'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        match('w10d04-c1', 'grammar', 'vouloir-pouvoir', L('Match each pronoun with its form of pouvoir.', 'Nối mỗi đại từ với dạng của pouvoir.'),
          [['je', L('peux', 'peux')], ['il', L('peut', 'peut')], ['vous', L('pouvez', 'pouvez')], ['elles', L('peuvent', 'peuvent')]],
          L('peux, peux, peut, pouvons, pouvez, peuvent.', 'peux, peux, peut, pouvons, pouvez, peuvent.')),
        mcq('w10d04-c2', 'grammar', 'vouloir-pouvoir', L('Elle veut … une robe.', 'Elle veut … une robe.'), ['acheter', 'achète', 'achètent'], 0, L('vouloir + infinitive.', 'vouloir + động từ nguyên mẫu.')),
        text('w10d04-c3', 'grammar', 'preferences', L('Review from day 3: Je ___ le bleu. (préférer)', 'Ôn ngày 3: Je ___ le bleu. (préférer)'), ['préfère'], L('je préfère — è.', 'je préfère — è.'), { frame: 'Je ___ le bleu.' }),
      ],
    },
  ],
};

day.provenance.created = '2026-11-30';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-11-30', by: 'Claude (AI acting as French teacher) + automated QA', notes: "Conjugation lines for vouloir and pouvoir made bilingual (same bug as day 3). The plan table used venir (later); replaced. A confusing mistakes row replaced (je veux to a waiter). The essayer note referred to “-yer verbs” in a way the spell-checker could not read; rewritten with payer. Word count corrected. Checked: vouloir / pouvoir forms and [vø] / [vœl], [pø] / [pœv]; + infinitive; je voudrais as the polite form; essayer j’essaie / j’essaye; Lyon silk." };

require('./_culture')(day);
module.exports = day;
