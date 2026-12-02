// Week 21 · Day 2 — Listening: planning a surprise party; hearing the object pronouns. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-anniversaire', fr: 'anniversaire', pos: 'noun', gender: 'm', article: 'l’', plural: 'anniversaires', ipa: 'a.ni.vɛʁ.sɛʁ', en: 'birthday', vi: 'sinh nhật',
    ex: { fr: 'Samedi, c’est l’anniversaire de Bastien !', en: 'Saturday is Bastien’s birthday!', vi: 'Thứ bảy là sinh nhật Bastien!' }, note: L('Bon anniversaire ! or Joyeux anniversaire ! = happy birthday!', 'Bon anniversaire ! hoặc Joyeux anniversaire ! = chúc mừng sinh nhật!') },
  { id: 'v-gateau', fr: 'gâteau', pos: 'noun', gender: 'm', article: 'le', plural: 'gâteaux', ipa: 'ga.to', en: 'cake', vi: 'bánh ngọt, bánh kem',
    ex: { fr: 'Léa fait le gâteau — au chocolat !', en: 'Léa is making the cake — chocolate!', vi: 'Léa làm bánh — vị sô-cô-la!' }, note: L('Plural in -x: des gâteaux.', 'Số nhiều với -x: des gâteaux.') },
  { id: 'v-surprise', fr: 'surprise', pos: 'noun', gender: 'f', article: 'la', plural: 'surprises', ipa: 'syʁ.pʁiz', en: 'surprise', vi: 'điều bất ngờ',
    ex: { fr: 'C’est une surprise : ne dis rien !', en: 'It’s a surprise: don’t say anything!', vi: 'Là bất ngờ đấy: đừng nói gì nhé!' }, note: L('You know the adjective surpris(e) (week 16).', 'Bạn đã biết tính từ surpris(e) (tuần 16).') },
  { id: 'v-bougie', fr: 'bougie', pos: 'noun', gender: 'f', article: 'la', plural: 'bougies', ipa: 'bu.ʒi', en: 'candle', vi: 'cây nến',
    ex: { fr: 'Vingt-trois bougies sur le gâteau !', en: 'Twenty-three candles on the cake!', vi: 'Hai mươi ba cây nến trên bánh!' }, note: null },
  { id: 'v-ballon', fr: 'ballon', pos: 'noun', gender: 'm', article: 'le', plural: 'ballons', ipa: 'ba.lɔ̃', en: 'balloon; ball', vi: 'bóng bay; quả bóng',
    ex: { fr: 'On décore le café avec des ballons.', en: 'We’re decorating the café with balloons.', vi: 'Chúng tôi trang trí quán cà phê bằng bóng bay.' }, note: L('Also the football — Nam’s favourite ballon!', 'Cũng là quả bóng đá — ballon yêu thích của Nam!') },
  { id: 'v-decorer', fr: 'décorer', pos: 'verb', ipa: 'de.kɔ.ʁe', en: 'to decorate', vi: 'trang trí',
    ex: { fr: 'Qui décore la salle ? — Hugo la décore.', en: 'Who’s decorating the room? — Hugo is.', vi: 'Ai trang trí phòng? — Hugo trang trí.' }, note: null },
  { id: 'v-cacher', fr: 'cacher', pos: 'verb', ipa: 'ka.ʃe', en: 'to hide', vi: 'giấu',
    ex: { fr: 'Le gâteau ? On le cache dans la cuisine.', en: 'The cake? We’re hiding it in the kitchen.', vi: 'Cái bánh á? Bọn tớ giấu trong bếp.' }, note: null },
  { id: 'v-boisson', fr: 'boisson', pos: 'noun', gender: 'f', article: 'la', plural: 'boissons', ipa: 'bwa.sɔ̃', en: 'drink', vi: 'đồ uống',
    ex: { fr: 'Minh apporte les boissons.', en: 'Minh is bringing the drinks.', vi: 'Minh mang đồ uống.' }, note: L('From boire (week 8).', 'Từ boire (tuần 8).') },
  { id: 'v-souffler', fr: 'souffler', pos: 'verb', ipa: 'su.fle', en: 'to blow (out)', vi: 'thổi (tắt)',
    ex: { fr: 'Bastien souffle les bougies… et rate la moitié !', en: 'Bastien blows out the candles… and misses half!', vi: 'Bastien thổi nến… và trượt mất một nửa!' }, note: L('la moitié = half.', 'la moitié = một nửa.') },
];

const day = {
  ...meta(21, 2, 'a2', L('The surprise: who does what?', 'Bất ngờ: ai làm gì?')),
  prerequisites: ['fr-a2-w21-d01'],
  outcomes: [
    { id: 'o-hear-cod', ...L('Hear the object pronouns in fast speech: je le fais, on la cache, je les apporte, je t’invite.', 'Nghe ra đại từ tân ngữ trong lời nói nhanh: je le fais, on la cache, je les apporte, je t’invite.') },
    { id: 'o-plan-party', ...L('Follow a group plan: who makes, brings, hides and signs what.', 'Theo dõi một kế hoạch nhóm: ai làm, mang, giấu và ký cái gì.') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w21d02-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 5, 60: 7 }, outcomes: ['o-plan-party'],
      title: L('New words: the party kit', 'Từ mới: bộ đồ nghề tiệc tùng'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w21d02-v-match', 'vocabulary', 'object-pronouns', L('Match each word with its meaning.', 'Nối mỗi từ với nghĩa của nó.'),
          [['l’anniversaire', L('the birthday', 'sinh nhật')], ['le gâteau', L('the cake', 'bánh ngọt')], ['la bougie', L('the candle', 'cây nến')],
           ['le ballon', L('the balloon', 'bóng bay')], ['décorer', L('to decorate', 'trang trí')], ['cacher', L('to hide', 'giấu')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w21d02-v-e1', 'vocabulary', 'object-pronouns', L('Sur le gâteau, on met des…', 'Trên bánh, người ta cắm…'), ['bougies', 'ballons', 'cartes'], 0, L('les bougies — one per year!', 'les bougies — mỗi tuổi một cây!')),
      ],
    },
    {
      id: 'w21d02-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 7, 60: 9 }, outcomes: ['o-hear-cod'],
      title: L('Grammar: hearing le, la, les before the verb', 'Ngữ pháp: nghe le, la, les trước động từ'),
      grammarTopic: { id: 'g-cod-hearing', level: 'a2', title: L('Pronoun or article? Hearing the difference', 'Đại từ hay mạo từ? Nghe ra sự khác biệt') },
      steps: [
        info('w21d02-g-i1', L('Same words, new position', 'Từ cũ, vị trí mới'), [
          { t: 'p', text: L('le, la, les before a NOUN are articles (week 3): je fais le gâteau. Before a VERB, they are pronouns (day 1): je le fais. Your ear decides by what follows!', 'le, la, les đứng trước DANH TỪ là mạo từ (tuần 3): je fais le gâteau. Đứng trước ĐỘNG TỪ là đại từ (ngày 1): je le fais. Tai bạn phân biệt bằng từ đứng sau!') },
          { t: 'tip', text: L('Fast speech glues them: je le fais [ʒəl.fɛ], on la cache [ɔ̃.la.kaʃ], je t’invite [ʒə.tɛ̃.vit]. And the famous pair: je l’aime [ʒə.lɛm] / je les aime [ʒə.le.zɛm] — the liaison z marks the plural!', 'Nói nhanh thì dính liền: je le fais [ʒəl.fɛ], on la cache [ɔ̃.la.kaʃ], je t’invite [ʒə.tɛ̃.vit]. Và cặp nổi tiếng: je l’aime [ʒə.lɛm] / je les aime [ʒə.le.zɛm] — nối âm z đánh dấu số nhiều!') },
        ]),
        mcq('w21d02-g-e1', 'grammar', 'object-pronouns', L('« Je le fais » — le is…', '« Je le fais » — le là…'), ['an article', 'a pronoun', 'a mistake'], 1, L('Before the verb fais: a pronoun.', 'Trước động từ fais: đại từ.'), { optionsVi: ['mạo từ', 'đại từ', 'một lỗi sai'] }),
        mcq('w21d02-g-e2', 'grammar', 'object-pronouns', L('« Je fais le gâteau » — le is…', '« Je fais le gâteau » — le là…'), ['an article', 'a pronoun', 'a mistake'], 0, L('Before the noun gâteau: an article.', 'Trước danh từ gâteau: mạo từ.'), { optionsVi: ['mạo từ', 'đại từ', 'một lỗi sai'] }),
        text('w21d02-g-e3', 'grammar', 'object-pronouns', L('Answer with a pronoun: Qui apporte les boissons ? — Minh ___ apporte.', 'Trả lời với đại từ: Qui apporte les boissons ? — Minh ___ apporte.'), ['les'], L('les boissons → les.', 'les boissons → les.'), { frame: 'Minh ___ apporte.' }),
        mcq('w21d02-g-e4', 'grammar', 'object-pronouns', L('Listen with your eyes: « je les aime » sounds different from « je l’aime » because of…', 'Nghe bằng mắt: « je les aime » khác « je l’aime » nhờ…'), ['the liaison [z]', 'the accent', 'nothing'], 0, L('[ʒə.le.zɛm]: the z marks les.', '[ʒə.le.zɛm]: âm z đánh dấu les.'), { optionsVi: ['nối âm [z]', 'trọng âm', 'không gì cả'] }),
      ],
    },
    {
      id: 'w21d02-listen', type: 'listening', skill: 'listening', minutes: { 45: 15, 60: 20 }, outcomes: ['o-plan-party', 'o-hear-cod'],
      title: L('Listening: operation Bastien', 'Nghe: chiến dịch Bastien'),
      steps: [
        { id: 'w21d02-l-d1', kind: 'dialogue', heading: L('Samedi, 18 h, chez Karim', 'Samedi, 18 h, chez Karim'), context: L('Tuesday 16 March. Linh, Léa, Minh and Hugo plan a surprise for Bastien’s birthday on Saturday the 20th — at Karim’s café.', 'Thứ ba, ngày 16 tháng ba. Linh, Léa, Minh và Hugo lên kế hoạch bất ngờ cho sinh nhật Bastien thứ bảy ngày 20 — ở quán cà phê của Karim.'), lines: [
          { sp: 'Linh', fr: 'Samedi, c’est l’anniversaire de Bastien : vingt-trois ans ! On organise une surprise au café ?', en: 'Saturday is Bastien’s birthday: twenty-three! Shall we organise a surprise at the café?', vi: 'Thứ bảy là sinh nhật Bastien: hai mươi ba tuổi! Mình làm một màn bất ngờ ở quán cà phê nhé?' },
          { sp: 'Léa', fr: 'Oui ! Le gâteau, je le fais — au chocolat, évidemment.', en: 'Yes! The cake, I’ll make it — chocolate, obviously.', vi: 'Nhất trí! Bánh thì để tớ làm — sô-cô-la, đương nhiên rồi.' },
          { sp: 'Minh', fr: 'Les boissons, je les apporte. Et les ballons ? Qui les achète ?', en: 'The drinks, I’ll bring them. And the balloons? Who’s buying them?', vi: 'Đồ uống tớ mang. Thế bóng bay? Ai mua?' },
          { sp: 'Hugo', fr: 'Moi. Et je décore la salle avec Karim samedi après-midi — il ferme le café à 17 h pour nous !', en: 'Me. And I’ll decorate the room with Karim on Saturday afternoon — he’s closing the café at 5 p.m. for us!', vi: 'Tớ. Và tớ với Karim trang trí phòng chiều thứ bảy — anh ấy đóng quán lúc 17 giờ vì bọn mình đấy!' },
          { sp: 'Léa', fr: 'Et la carte ? Tout le monde la signe avant samedi. Je l’apporte en cours mercredi.', en: 'And the card? Everyone signs it before Saturday. I’ll bring it to class on Wednesday.', vi: 'Còn tấm thiệp? Mọi người ký trước thứ bảy nhé. Thứ tư tớ mang đến lớp.' },
          { sp: 'Linh', fr: 'Et Bastien ? Je l’invite pour « un café tranquille » à 18 h… Il ne sait rien !', en: 'And Bastien? I’m inviting him for “a quiet coffee” at 6 p.m.… He knows nothing!', vi: 'Còn Bastien? Tớ mời cậu ấy đi “uống cà phê yên tĩnh” lúc 18 giờ… Cậu ấy không biết gì đâu!' },
          { sp: 'Minh', fr: 'Et le gâteau, on le cache où ? — Dans la cuisine de Karim. Chut !', en: 'And the cake, where do we hide it? — In Karim’s kitchen. Quiet!', vi: 'Thế cái bánh giấu ở đâu? — Trong bếp của Karim. Suỵt!' }],
          glossary: [['évidemment', L('obviously', 'đương nhiên')], ['Il ne sait rien !', L('He knows nothing!', 'Cậu ấy không biết gì đâu!')], ['organiser', L('to organise', 'tổ chức')]] },
        mcq('w21d02-l-q1', 'listening', 'object-pronouns', L('« Je le fais » (Léa) — what is she making?', '« Je le fais » (Léa) — cô ấy làm gì?'), ['The cake', 'The card', 'The balloons'], 0, L('le gâteau → le.', 'le gâteau → le.'), { optionsVi: ['Cái bánh', 'Tấm thiệp', 'Bóng bay'] }),
        mcq('w21d02-l-q2', 'listening', 'object-pronouns', L('« Je les apporte » (Minh) — what is he bringing?', '« Je les apporte » (Minh) — cậu ấy mang gì?'), ['The candles', 'The drinks', 'The glasses'], 1, L('les boissons → les.', 'les boissons → les.'), { optionsVi: ['Nến', 'Đồ uống', 'Ly cốc'] }),
        mcq('w21d02-l-q3', 'listening', 'object-pronouns', L('« Tout le monde la signe » — what do they sign?', '« Tout le monde la signe » — họ ký cái gì?'), ['The cake', 'The bill', 'The card'], 2, L('la carte → la.', 'la carte → la.'), { optionsVi: ['Cái bánh', 'Hóa đơn', 'Tấm thiệp'] }),
        mcq('w21d02-l-q4', 'listening', 'object-pronouns', L('« Je l’invite à 18 h » — whom does Linh invite?', '« Je l’invite à 18 h » — Linh mời ai?'), ['Karim', 'Bastien', 'Hugo'], 1, L('Bastien → l’.', 'Bastien → l’.'), { optionsVi: ['Karim', 'Bastien', 'Hugo'] }),
        mcq('w21d02-l-q5', 'listening', 'object-pronouns', L('Where do they hide the cake?', 'Họ giấu bánh ở đâu?'), ['In Karim’s kitchen', 'At Léa’s place', 'Under the table'], 0, L('on le cache dans la cuisine de Karim.', 'on le cache dans la cuisine de Karim.'), { optionsVi: ['Trong bếp của Karim', 'Ở nhà Léa', 'Dưới gầm bàn'] }),
        mcq('w21d02-l-q6', 'listening', 'object-pronouns', L('Listen. One cat or several?', 'Nghe. Một con mèo hay nhiều con?'), ['One — je l’aime', 'Several — je les aime'], 1, L('[le.zɛm]: the z liaison = les.', '[le.zɛm]: nối âm z = les.'), { audio: 'Les chats de la rue ? Je les aime beaucoup.', optionsVi: ['Một — je l’aime', 'Nhiều — je les aime'] }),
        dictation('w21d02-l-dict1', 'Le gâteau, je le fais, et la carte, tu la signes.', L('Pronoun before each verb.', 'Đại từ trước mỗi động từ.')),
      ],
    },
    {
      id: 'w21d02-pron', type: 'pronunciation', skill: 'pronunciation', minutes: { 45: 8, 60: 10 }, outcomes: ['o-hear-cod'],
      title: L('Pronunciation: glued pronouns', 'Phát âm: đại từ dính liền'),
      steps: [
        info('w21d02-p-i1', L('Small, fast, glued', 'Nhỏ, nhanh, dính liền'), [
          { t: 'p', text: L('In real speech the pronoun glues to the verb: je le fais [ʒəl.fɛ] — the e of le almost disappears. je t’invite [ʒə.tɛ̃.vit]; on l’a [ɔ̃.la]. Practise the ladder: fais · le fais · je le fais !', 'Khi nói thật, đại từ dính vào động từ: je le fais [ʒəl.fɛ] — âm e của le gần như biến mất. je t’invite [ʒə.tɛ̃.vit]; on l’a [ɔ̃.la]. Luyện chuỗi: fais · le fais · je le fais !') },
          { t: 'tip', text: L('je l’aime [lɛm] vs je les aime [le.zɛm]: the [z] is your plural detector.', 'je l’aime [lɛm] và je les aime [le.zɛm]: âm [z] là máy dò số nhiều của bạn.') },
        ]),
        mcq('w21d02-p-e1', 'pronunciation', 'object-pronouns', L('Listen. Which do you hear?', 'Nghe. Bạn nghe thấy câu nào?'), ['Je l’attends.', 'Je les attends.'], 1, L('[le.za.tɑ̃]: the z = les.', '[le.za.tɑ̃]: âm z = les.'), { audio: 'Je les attends devant le café.' }),
        mcq('w21d02-p-e2', 'pronunciation', 'object-pronouns', L('Listen. Which do you hear?', 'Nghe. Bạn nghe thấy câu nào?'), ['Je l’invite.', 'Je les invite.'], 0, L('[lɛ̃.vit], no z: l’.', '[lɛ̃.vit], không có z: l’.'), { audio: 'C’est son anniversaire : je l’invite au café.' }),
        mcq('w21d02-p-e3', 'pronunciation', 'object-pronouns', L('Listen. Article or pronoun?', 'Nghe. Mạo từ hay đại từ?'), ['Article — je fais le gâteau', 'Pronoun — je le fais'], 1, L('le before the verb fais: pronoun.', 'le trước động từ fais: đại từ.'), { audio: 'Ne cherche pas le gâteau : je le fais ce soir.', optionsVi: ['Mạo từ — je fais le gâteau', 'Đại từ — je le fais'] }),
        dictation('w21d02-p-dict1', 'Je t’invite samedi pour ton anniversaire.', L('t’invite: te + invite.', 't’invite: te + invite.')),
      ],
    },
    {
      id: 'w21d02-produce', type: 'production', skill: 'speaking', minutes: { 45: 5, 60: 7 }, outcomes: ['o-plan-party'],
      title: L('Speaking and writing: divide the jobs', 'Nói và viết: chia việc'),
      steps: [
        { id: 'w21d02-s1', kind: 'speak', skill: 'speaking',
          prompt: L('You organise a small party. Assign four jobs aloud with pronouns: the cake, the drinks, the music, the photos.', 'Bạn tổ chức một bữa tiệc nhỏ. Phân bốn việc thành tiếng với đại từ: bánh, đồ uống, nhạc, ảnh.'),
          question: 'Alors, on organise ça comment ?', reference: 'Le gâteau, je le fais. Les boissons, tu les apportes ? La musique, Kenji la choisit — et les photos, Sofia les prend, comme toujours !' },
        { id: 'w21d02-w1', kind: 'write', skill: 'writing', optional45: true,
          prompt: L('Write the secret group message for a surprise: what you hide, whom you invite, what everyone signs — with pronouns.', 'Viết tin nhắn bí mật của nhóm cho màn bất ngờ: giấu gì, mời ai, mọi người ký gì — dùng đại từ.'),
          model: 'Opération surprise ! Le gâteau : on le cache chez Karim. Bastien : Linh l’invite à 18 h. La carte : tout le monde la signe mercredi. Chut — il ne sait rien !',
          hints: [{ re: "(?<![a-zà-ÿœ])(le|la|les|l['’])\\s?[a-zéèêâîôç]+e(nt)?s?(?![a-zà-ÿœ])", label: L('A pronoun before a verb.', 'Đã có đại từ trước động từ.'), miss: L('Use pronouns: on le cache, elle la signe…', 'Dùng đại từ: on le cache, elle la signe…') }],
          checklist: [L('The pronoun matches gender and number.', 'Đại từ hòa hợp giống và số.'), L('One pronoun per verb this week!', 'Tuần này, mỗi động từ một đại từ thôi!')] },
      ],
    },
    {
      id: 'w21d02-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 5, 60: 7 }, outcomes: ['o-hear-cod'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        mcq('w21d02-c1', 'grammar', 'object-pronouns', L('Les ballons ? Hugo … achète demain.', 'Bóng bay á? Hugo … achète demain.'), ['l’', 'les', 'la'], 1, L('les ballons (plural) → les; les never becomes l’.', 'les ballons (số nhiều) → les; les không bao giờ rút gọn thành l’.')),
        text('w21d02-c2', 'grammar', 'object-pronouns', L('Complete: La carte ? Bastien ne ___ voit pas avant samedi !', 'Hoàn thành: La carte ? Bastien ne ___ voit pas avant samedi !'), ['la'], L('la carte → la.', 'la carte → la.'), { frame: 'La carte ? Bastien ne ___ voit pas avant samedi !' }),
        mcq('w21d02-c3', 'grammar', 'reflexives', L('Review from week 17: Avant la fête, nous … préparons tous ensemble.', 'Ôn tuần 17: Avant la fête, nous … préparons tous ensemble.'), ['se', 'nous', 'vous'], 1, L('nous nous préparons.', 'nous nous préparons.')),
      ],
    },
  ],
};

day.provenance.created = '2026-11-30';

day.provenance.created = '2026-11-30';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-11-30', by: 'Claude (AI acting as French teacher) + automated QA', notes: "A confusing explanation about les and elision rewritten; ne la sait pas (odd with savoir) replaced; boisson was being used without ever having been taught — added as a word. The article-vs-pronoun contrast (je fais le gâteau / je le fais) is the day's listening backbone; all audio contrasts are segmental (the liaison z), never intonation." };

require('./_culture')(day);
module.exports = day;
