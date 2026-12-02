// Week 29 · Day 2 — Listening and pronunciation: hearing en and its liaisons; strawberry season at the market. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-panier', fr: 'panier', pos: 'noun', gender: 'm', article: 'le', plural: 'paniers', ipa: 'pa.nje', en: 'basket', vi: 'cái giỏ',
    ex: { fr: 'Un panier de cerises, s’il vous plaît !', en: 'A basket of cherries, please!', vi: 'Một giỏ anh đào, xin vui lòng!' }, note: null },
  { id: 'v-mur-adj', fr: 'mûr / mûre', pos: 'adjective', ipa: 'myʁ', en: 'ripe', vi: 'chín',
    ex: { fr: 'Goûtez : elles sont mûres !', en: 'Taste one: they are ripe!', vi: 'Nếm thử đi: chúng chín rồi đấy!' }, note: L('The little hat on the û separates it from mur, the wall (week 3).', 'Chiếc mũ trên û phân biệt nó với mur, bức tường (tuần 3).') },
  { id: 'v-cerise', fr: 'cerise', pos: 'noun', gender: 'f', article: 'la', plural: 'cerises', ipa: 'sə.ʁiz', en: 'cherry', vi: 'quả anh đào',
    ex: { fr: 'En mai, les premières cerises arrivent.', en: 'In May, the first cherries arrive.', vi: 'Tháng năm, những quả anh đào đầu mùa xuất hiện.' }, note: null },
  { id: 'v-fraise', fr: 'fraise', pos: 'noun', gender: 'f', article: 'la', plural: 'fraises', ipa: 'fʁɛz', en: 'strawberry', vi: 'quả dâu tây',
    ex: { fr: 'Des fraises ? J’en prends un kilo !', en: 'Strawberries? I’ll take a kilo!', vi: 'Dâu tây à? Tôi lấy một ký!' }, note: null },
  { id: 'v-saison', fr: 'saison', pos: 'noun', gender: 'f', article: 'la', plural: 'saisons', ipa: 'sɛ.zɔ̃', en: 'season', vi: 'mùa',
    ex: { fr: 'C’est la saison des fraises !', en: 'It’s strawberry season!', vi: 'Đang là mùa dâu tây!' }, note: L('un fruit de saison = a fruit at its best right now.', 'un fruit de saison = trái cây đang đúng mùa.') },
];

const day = {
  ...meta(29, 2, 'b1', L('Hearing en: the liaison that gives it away', 'Nghe en: cú nối âm làm nó lộ diện')),
  prerequisites: ['fr-b1-w29-d01'],
  outcomes: [
    { id: 'o-hear-en', ...L('Hear en through its liaisons: j’en ai [ʒɑ̃.nɛ], vous en avez [vu.zɑ̃.na.ve], il y en a [i.li.jɑ̃.na].', 'Nghe ra en nhờ các cú nối âm: j’en ai [ʒɑ̃.nɛ], vous en avez [vu.zɑ̃.na.ve], il y en a [i.li.jɑ̃.na].') },
    { id: 'o-market-en', ...L('Shop at the market with en: asking, tasting, buying quantities.', 'Mua sắm ở chợ với en: hỏi, nếm thử, mua theo số lượng.') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w29d02-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 5, 60: 7 }, outcomes: ['o-market-en'],
      title: L('New words: May at the market', 'Từ mới: tháng năm ở chợ'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w29d02-v-match', 'vocabulary', 'quantities', L('Match each word with its meaning.', 'Nối mỗi từ với nghĩa của nó.'),
          [['le panier', L('the basket', 'cái giỏ')], ['mûr', L('ripe', 'chín')], ['la cerise', L('the cherry', 'quả anh đào')],
           ['la fraise', L('the strawberry', 'quả dâu tây')], ['la saison', L('the season', 'mùa')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w29d02-v-e1', 'vocabulary', 'quantities', L('En mai, c’est la saison des…', 'Tháng năm là mùa của…'), ['fraises', 'oranges', 'pommes'], 0, L('May = strawberry (and first cherry) season in France.', 'Tháng năm = mùa dâu tây (và anh đào đầu mùa) ở Pháp.')),
      ],
    },
    {
      id: 'w29d02-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 8, 60: 10 }, outcomes: ['o-hear-en'],
      title: L('Grammar: en for your ear', 'Ngữ pháp: en cho đôi tai'),
      grammarTopic: { id: 'g-en-hearing', level: 'b1', title: L('Hearing en: liaisons and rhythm', 'Nghe en: nối âm và nhịp') },
      steps: [
        info('w29d02-g-i1', L('en loves liaison', 'en rất thích nối âm'), [
          { t: 'table', head: [L('Written', 'Viết'), L('Heard', 'Nghe'), L('Clue', 'Manh mối')], rows: [
            ['j’en ai', '[ʒɑ̃.nɛ]', L('a nasal [ɑ̃] + an n that jumps forward', '[ɑ̃] mũi + âm n nhảy về trước')],
            ['vous en avez', '[vu.zɑ̃.na.ve]', L('two liaisons in a row: [z] then [n]', 'hai cú nối âm liên tiếp: [z] rồi [n]')],
            ['il y en a', '[i.li.jɑ̃.na]', L('four little words, one smooth wave', 'bốn từ nhỏ, một làn sóng mượt')],
            ['j’ai / j’en ai', '[ʒɛ] / [ʒɑ̃.nɛ]', L('the nasal [ɑ̃] is the difference', '[ɑ̃] mũi là điểm khác biệt')]] },
          { t: 'tip', text: L('Your ear’s test: hear a nasal [ɑ̃] glued to the verb? That is en at work. J’ai deux sœurs (no [ɑ̃]) vs J’en ai deux ([ʒɑ̃.nɛ]).', 'Phép thử của đôi tai: nghe thấy [ɑ̃] mũi dính vào động từ? Đó là en đang làm việc. J’ai deux sœurs (không có [ɑ̃]) và J’en ai deux ([ʒɑ̃.nɛ]).') },
        ]),
        mcq('w29d02-g-e1', 'grammar', 'quantities', L('« Vous en avez ? » se prononce…', '« Vous en avez ? » được phát âm…'), ['[vu ɑ̃ a.ve]', '[vu.zɑ̃.na.ve]', '[vus ɑ̃ a.vez]'], 1, L('Two liaisons: [z] and [n].', 'Hai cú nối âm: [z] và [n].')),
        text('w29d02-g-e2', 'grammar', 'quantities', L('Complete: Il y ___ a encore, des cerises ?', 'Hoàn thành: Il y ___ a encore, des cerises ?'), ['en'], L('il y en a — the market’s favourite wave.', 'il y en a — làn sóng ưa thích của khu chợ.'), { frame: 'Il y ___ a encore, des cerises ?' }),
        mcq('w29d02-g-e3', 'grammar', 'quantities', L('Quelle phrase parle de quantité ?', 'Câu nào nói về số lượng?'), ['J’ai deux sœurs.', 'J’en ai deux.', 'Les deux phrases.'], 2, L('Both say “two” — the second avoids repeating the noun.', 'Cả hai đều nói “hai” — câu thứ hai tránh lặp danh từ.')),
        mcq('w29d02-g-e4', 'grammar', 'quantities', L('La marchande demande : « Et avec ça ? » Vous ne voulez rien d’autre :', 'Cô bán hàng hỏi: « Et avec ça ? » Bạn không muốn gì thêm:'), ['C’est tout, merci !', 'J’en veux !', 'Il y en a.'], 0, L('C’est tout = that’s all — the polite close.', 'C’est tout = đủ rồi — câu kết lịch sự.')),
      ],
    },
    {
      id: 'w29d02-listen', type: 'listening', skill: 'listening', minutes: { 45: 15, 60: 20 }, outcomes: ['o-hear-en', 'o-market-en'],
      title: L('Listening: strawberry season', 'Nghe: mùa dâu tây'),
      steps: [
        mcq('w29d02-l-a1', 'listening', 'quantities', L('Listen. Which do you hear?', 'Nghe. Bạn nghe thấy câu nào?'), ['J’ai deux billets.', 'J’en ai deux.'], 1, L('[ʒɑ̃.nɛ]: the nasal glued to ai — en.', '[ʒɑ̃.nɛ]: âm mũi dính vào ai — en.'), { audio: 'J’en ai deux.' }),
        mcq('w29d02-l-a2', 'listening', 'quantities', L('Listen. Is there any left?', 'Nghe. Còn hàng không?'), ['Yes — il y en a encore', 'No — il n’y en a plus'], 1, L('il n’y en a plus = all gone.', 'il n’y en a plus = hết sạch rồi.'), { audio: 'Désolée, il n’y en a plus — revenez samedi !', optionsVi: ['Còn — il y en a encore', 'Hết — il n’y en a plus'] }),
        mcq('w29d02-l-a3', 'listening', 'quantities', L('Listen. How many does she take?', 'Nghe. Cô ấy lấy bao nhiêu?'), ['A dozen', 'Half a dozen', 'Two dozen'], 0, L('J’en prends une douzaine.', 'J’en prends une douzaine.'), { audio: 'Elles sont belles, vos cerises — j’en prends une douzaine !', optionsVi: ['Một tá', 'Nửa tá', 'Hai tá'] }),
        { id: 'w29d02-l-d1', kind: 'dialogue', heading: L('Au marché de la Croix-Rousse', 'Ở chợ Croix-Rousse'), context: L('Tuesday 11 May, in the morning. Mei takes Linh to her favourite fruit stall — it is strawberry season.', 'Thứ ba, ngày 11 tháng năm, buổi sáng. Mei dẫn Linh đến sạp trái cây ưa thích — đang mùa dâu tây.'), lines: [
          { sp: 'La marchande', fr: 'Bonjour mes demoiselles ! Les premières fraises de la saison — goûtez, elles sont mûres !', en: 'Good morning, young ladies! The first strawberries of the season — taste one, they are ripe!', vi: 'Chào hai cô! Dâu tây đầu mùa đây — nếm thử đi, chín lắm!' },
          { sp: 'Mei', fr: 'Mmm… Linh, goûte ! Madame, j’en prends un kilo. Et des cerises, vous en avez ?', en: 'Mmm… Linh, taste one! Madame, I’ll take a kilo. And cherries, do you have any?', vi: 'Mmm… Linh, nếm thử đi! Cô ơi, cháu lấy một ký. Còn anh đào, cô có không?' },
          { sp: 'La marchande', fr: 'Des cerises ? Il y en a, mais pas beaucoup — c’est le début. J’en ai deux paniers, pas plus.', en: 'Cherries? There are some, but not many — it’s the start. I have two baskets of them, no more.', vi: 'Anh đào à? Có đấy, nhưng không nhiều — mới đầu mùa mà. Cô chỉ có hai giỏ thôi.' },
          { sp: 'Linh', fr: 'Alors j’en prends un panier ! Chez nous, à Hanoï, ma grand-mère en achetait pour les grandes fêtes.', en: 'Then I’ll take one basket! Back home in Hanoi, my grandmother used to buy some for the big celebrations.', vi: 'Vậy cháu lấy một giỏ! Ở Hà Nội, bà cháu từng mua anh đào cho những dịp lễ lớn.' },
          { sp: 'La marchande', fr: 'Et voilà. Je vous pèse tout ça… Sept euros vingt. Et avec ça ?', en: 'There you go. I’ll weigh all that for you… Seven euros twenty. Anything else?', vi: 'Đây ạ. Để cô cân hết cho… Bảy euro hai mươi. Còn gì nữa không?' },
          { sp: 'Mei', fr: 'C’est tout, merci ! Ah non — du basilic, vous en avez ? Mon colocataire Paul adore ça : il en demande toujours.', en: 'That’s all, thanks! Oh no, wait — basil, do you have any? My flatmate Paul loves it: he always asks for some.', vi: 'Đủ rồi, cảm ơn cô! À khoan — húng quế, cô có không? Anh bạn cùng nhà Paul của cháu mê lắm: lúc nào cũng xin thêm.' },
          { sp: 'La marchande', fr: 'Bien sûr qu’il y en a ! Tenez — et dites bonjour à Paul. Tout le quartier connaît sa cuisine !', en: 'Of course there is! Here — and say hello to Paul. The whole neighbourhood knows his cooking!', vi: 'Tất nhiên là có chứ! Đây — và cho cô gửi lời chào Paul. Cả khu phố biết tài nấu nướng của cậu ấy!' }],
          glossary: [['mes demoiselles', L('young ladies — warm market talk', 'các cô gái — cách nói thân mật ở chợ'), ], ['le basilic', L('basil', 'húng quế')], ['Tenez', L('here you are (vous form of Tiens, week 21)', 'của cô đây (dạng vous của Tiens, tuần 21)')]] },
        mcq('w29d02-l-q1', 'listening', 'quantities', L('Why does the stallholder say « goûtez » ?', 'Vì sao cô bán hàng nói « goûtez »?'), ['The strawberries are ripe — first of the season', 'The strawberries are cheap', 'She wants to close the stall'], 0, L('les premières fraises… elles sont mûres.', 'les premières fraises… elles sont mûres.'), { optionsVi: ['Dâu đã chín — đầu mùa', 'Dâu đang rẻ', 'Cô ấy muốn dọn sạp'] }),
        mcq('w29d02-l-q2', 'listening', 'quantities', L('« Des cerises ? Il y en a, mais pas beaucoup. » — how many baskets?', '« Des cerises ? Il y en a, mais pas beaucoup. » — mấy giỏ?'), ['None', 'Two', 'Ten'], 1, L('J’en ai deux paniers, pas plus.', 'J’en ai deux paniers, pas plus.'), { optionsVi: ['Không còn', 'Hai', 'Mười'] }),
        mcq('w29d02-l-q3', 'listening', 'quantities', L('« Ma grand-mère en achetait pour les grandes fêtes » — en replaces…', '« Ma grand-mère en achetait pour les grandes fêtes » — en thay cho…'), ['des cerises', 'des fraises', 'des paniers'], 0, L('The cherries she was just offered.', 'Những quả anh đào vừa được mời mua.')),
        mcq('w29d02-l-q4', 'listening', 'quantities', L('Who always asks for basil?', 'Ai lúc nào cũng xin húng quế?'), ['Mei', 'Kenji', 'Paul'], 2, L('Paul adore ça : il en demande toujours.', 'Paul adore ça : il en demande toujours.'), { optionsVi: ['Mei', 'Kenji', 'Paul'] }),
        dictation('w29d02-l-dict1', 'Des cerises ? Il y en a, mais pas beaucoup.', L('The market wave, written down.', 'Làn sóng của khu chợ, viết ra giấy.')),
      ],
    },
    {
      id: 'w29d02-pron', type: 'pronunciation', skill: 'pronunciation', minutes: { 45: 7, 60: 9 }, outcomes: ['o-hear-en'],
      title: L('Pronunciation: the [ɑ̃n] wave', 'Phát âm: làn sóng [ɑ̃n]'),
      steps: [
        info('w29d02-p-i1', L('Ride the wave', 'Cưỡi lên làn sóng'), [
          { t: 'p', text: L('Say the ladder, smoothly: j’en ai [ʒɑ̃.nɛ] · tu en as [ty.ɑ̃.na] · il en reste [i.lɑ̃.ʁɛst] · vous en avez [vu.zɑ̃.na.ve] · il y en a [i.li.jɑ̃.na]. The n of liaison belongs to the NEXT syllable: ʒɑ̃-nɛ, never ʒɑ̃n-ɛ.', 'Đọc chuỗi, thật mượt: j’en ai [ʒɑ̃.nɛ] · tu en as [ty.ɑ̃.na] · il en reste [i.lɑ̃.ʁɛst] · vous en avez [vu.zɑ̃.na.ve] · il y en a [i.li.jɑ̃.na]. Âm n nối thuộc về âm tiết SAU: ʒɑ̃-nɛ, không bao giờ là ʒɑ̃n-ɛ.') },
        ]),
        mcq('w29d02-p-e1', 'pronunciation', 'quantities', L('Listen. Which do you hear?', 'Nghe. Bạn nghe thấy câu nào?'), ['J’ai assez mangé.', 'J’en ai assez mangé.'], 1, L('[ʒɑ̃.nɛ]: the nasal wave of en.', '[ʒɑ̃.nɛ]: làn sóng mũi của en.'), { audio: 'J’en ai assez mangé.' }),
        mcq('w29d02-p-e2', 'pronunciation', 'quantities', L('Listen. Is there any left?', 'Nghe. Còn không?'), ['Il en reste.', 'Il n’en reste plus.'], 0, L('[i.lɑ̃.ʁɛst] — some is left.', '[i.lɑ̃.ʁɛst] — vẫn còn.'), { audio: 'Il en reste, mais la moitié seulement.' }),
        mcq('w29d02-p-e3', 'pronunciation', 'quantities', L('Listen. Which do you hear?', 'Nghe. Bạn nghe thấy câu nào?'), ['Vous avez des fraises ?', 'Vous en avez, des fraises ?'], 1, L('[vu.zɑ̃.na.ve]: the double liaison.', '[vu.zɑ̃.na.ve]: cú nối âm kép.'), { audio: 'Vous en avez, des fraises ?' }),
        dictation('w29d02-p-dict1', 'J’en prends un kilo, elles sont mûres.', L('Market music, in one line.', 'Âm nhạc của khu chợ, trong một dòng.')),
      ],
    },
    {
      id: 'w29d02-produce', type: 'production', skill: 'speaking', minutes: { 45: 5, 60: 7 }, outcomes: ['o-market-en'],
      title: L('Speaking: your turn at the stall', 'Nói: đến lượt bạn ở sạp hàng'),
      steps: [
        { id: 'w29d02-s1', kind: 'speak', skill: 'speaking',
          prompt: L('Buy fruit aloud: ask if they have some (vous en avez ?), ask to taste, take a quantity with en, refuse something politely with en, and close (c’est tout, merci).', 'Mua trái cây bằng lời: hỏi còn hàng không (vous en avez ?), xin nếm thử, lấy một lượng với en, từ chối lịch sự với en, và kết thúc (c’est tout, merci).'),
          question: 'Bonjour ! Qu’est-ce qu’il vous faut aujourd’hui ?', reference: 'Bonjour ! Des fraises, vous en avez ? Elles sont mûres ? … Alors j’en prends un kilo. Des cerises aussi ? Non merci, je n’en prends pas aujourd’hui — la semaine prochaine ! C’est tout, merci beaucoup.' },
      ],
    },
    {
      id: 'w29d02-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 5, 60: 7 }, outcomes: ['o-hear-en'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        mcq('w29d02-c1', 'vocabulary', 'quantities', L('Les fraises de mai sont…', 'Dâu tây tháng năm thì…'), ['mûres — c’est la saison', 'fermées', 'férié'], 0, L('de saison, et mûres.', 'đúng mùa, và chín.')),
        text('w29d02-c2', 'grammar', 'quantities', L('Complete: Du basilic ? Paul ___ demande toujours !', 'Hoàn thành: Du basilic ? Paul ___ demande toujours !'), ['en'], L('du basilic → en.', 'du basilic → en.'), { frame: 'Du basilic ? Paul ___ demande toujours !' }),
        mcq('w29d02-c3', 'grammar', 'conditionnel', L('Review from week 27: Sans la pluie, le marché … parfait.', 'Ôn tuần 27: Sans la pluie, le marché … parfait.'), ['sera', 'serait', 'était'], 1, L('An imagined judgement → serait.', 'Một nhận định tưởng tượng → serait.')),
      ],
    },
  ],
};

day.provenance.created = '2026-12-01';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-12-01', by: 'Claude (AI acting as French teacher) + automated QA', notes: "A decorative self-correction inside an AUDIO item (une douzaine… non, deux paniers) also contradicted the keyed answer — cut. Ear items contrast j'ai / j'en ai by the nasal [ɑ̃] plus liaison n, which TTS renders reliably. The Croix-Rousse market runs daily except Monday (real), and May strawberries/first cherries are seasonally right. cược (valid Vietnamese, missing from Hunspell) was allowed last week." };

require('./_culture')(day);
module.exports = day;
