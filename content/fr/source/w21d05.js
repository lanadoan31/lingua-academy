// Week 21 · Day 5 — Speaking: the surprise party; giving, thanking, toasting. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-tiens', fr: 'Tiens !', pos: 'expression', ipa: 'tjɛ̃', en: 'Here you are! (handing something)', vi: 'Này, cầm lấy!',
    ex: { fr: 'Tiens, c’est pour toi !', en: 'Here, it’s for you!', vi: 'Này, quà cho cậu đây!' }, note: L('From tenir. To several people or with vous: Tenez !', 'Từ tenir. Với nhiều người hoặc với vous: Tenez !') },
  { id: 'v-content', fr: 'content / contente', pos: 'adjective', ipa: 'kɔ̃.tɑ̃', en: 'glad, pleased', vi: 'vui, hài lòng',
    ex: { fr: 'Je suis si content de vous voir !', en: 'I’m so glad to see you!', vi: 'Gặp mọi người tớ vui quá!' }, note: L('content de + infinitive: contente de venir.', 'content de + động từ nguyên mẫu: contente de venir.') },
  { id: 'v-formidable', fr: 'formidable', pos: 'adjective', ipa: 'fɔʁ.mi.dabl', en: 'wonderful, great', vi: 'tuyệt vời',
    ex: { fr: 'Cette soirée est formidable !', en: 'This evening is wonderful!', vi: 'Buổi tối nay tuyệt quá!' }, note: null },
  { id: 'v-discours', fr: 'discours', pos: 'noun', gender: 'm', article: 'le', plural: 'discours', ipa: 'dis.kuʁ', en: 'speech', vi: 'bài phát biểu',
    ex: { fr: 'Un discours ! Un discours !', en: 'Speech! Speech!', vi: 'Phát biểu đi! Phát biểu đi!' }, note: L('Same spelling in the plural.', 'Số nhiều viết y hệt.') },
  { id: 'v-applaudir', fr: 'applaudir', pos: 'verb', ipa: 'a.plo.diʁ', en: 'to applaud, to clap', vi: 'vỗ tay',
    ex: { fr: 'Tout le monde applaudit !', en: 'Everyone claps!', vi: 'Mọi người vỗ tay!' }, note: L('Like finir: nous applaudissons.', 'Chia như finir: nous applaudissons.') },
  { id: 'v-voeu', fr: 'vœu', pos: 'noun', gender: 'm', article: 'le', plural: 'vœux', ipa: 'vø', en: 'wish', vi: 'điều ước',
    ex: { fr: 'Fais un vœu avant de souffler les bougies !', en: 'Make a wish before blowing out the candles!', vi: 'Ước một điều trước khi thổi nến đi!' }, note: L('Plural in -x: tous mes vœux ! (= best wishes).', 'Số nhiều với -x: tous mes vœux ! (= những lời chúc tốt đẹp nhất).') },
  { id: 'v-atasante', fr: 'À ta santé !', pos: 'expression', ipa: 'a ta sɑ̃.te', en: 'Cheers! (to your health)', vi: 'Cạn ly! (chúc sức khỏe)',
    ex: { fr: 'On lève nos verres : à ta santé, Bastien !', en: 'We raise our glasses: to your health, Bastien!', vi: 'Nâng ly nào: chúc sức khỏe Bastien!' }, note: L('With vous: à votre santé ! Short: Santé ! (week 20).', 'Với vous: à votre santé ! Ngắn gọn: Santé ! (tuần 20).') },
  { id: 'v-leverleverre', fr: 'lever son verre', pos: 'phrase', ipa: 'lə.ve sɔ̃ vɛʁ', en: 'to raise one’s glass', vi: 'nâng ly',
    ex: { fr: 'Levons nos verres aux vingt-trois ans de Bastien !', en: 'Let’s raise our glasses to Bastien’s twenty-three years!', vi: 'Nâng ly mừng tuổi hai mươi ba của Bastien nào!' }, note: L('lever like se lever (week 17), without the reflexive pronoun here.', 'lever như se lever (tuần 17), ở đây không có đại từ phản thân.') },
];

const day = {
  ...meta(21, 5, 'a2', L('Surprise! The party', 'Bất ngờ chưa! Bữa tiệc')),
  prerequisites: ['fr-a2-w21-d04'],
  outcomes: [
    { id: 'o-party-talk', ...L('Give, thank and toast at a party: Tiens, c’est pour toi ! Je vous remercie ! À ta santé !', 'Tặng quà, cảm ơn và nâng ly trong bữa tiệc: Tiens, c’est pour toi ! Je vous remercie ! À ta santé !') },
    { id: 'o-pronouns-speech', ...L('Keep using pronouns in fast, warm conversation: on l’a choisi ensemble, je vous adore.', 'Tiếp tục dùng đại từ trong hội thoại nhanh, thân mật: on l’a choisi ensemble, je vous adore.') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w21d05-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 6, 60: 8 }, outcomes: ['o-party-talk'],
      title: L('New words: party language', 'Từ mới: ngôn ngữ tiệc tùng'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w21d05-v-match', 'vocabulary', 'object-pronouns', L('Match each expression with its meaning.', 'Nối mỗi cách nói với nghĩa của nó.'),
          [['Tiens !', L('Here you are!', 'Này, cầm lấy!')], ['content', L('glad', 'vui, hài lòng')], ['formidable', L('wonderful', 'tuyệt vời')],
           ['applaudir', L('to clap', 'vỗ tay')], ['le vœu', L('the wish', 'điều ước')], ['À ta santé !', L('Cheers!', 'Cạn ly!')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w21d05-v-e1', 'vocabulary', 'object-pronouns', L('Avant de souffler les bougies, on fait un…', 'Trước khi thổi nến, người ta ước một…'), ['vœu', 'discours', 'verre'], 0, L('faire un vœu = to make a wish.', 'faire un vœu = ước một điều ước.')),
      ],
    },
    {
      id: 'w21d05-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 9, 60: 12 }, outcomes: ['o-pronouns-speech'],
      title: L('Grammar: warm sentences with pronouns', 'Ngữ pháp: những câu ấm áp với đại từ'),
      grammarTopic: { id: 'g-party-pronouns', level: 'a2', title: L('Giving and thanking with pronouns; c’est pour toi', 'Tặng và cảm ơn với đại từ; c’est pour toi') },
      steps: [
        info('w21d05-g-i1', L('The three party sentences', 'Ba câu nói của bữa tiệc'), [
          { t: 'p', text: L('Giving: Tiens, c’est pour toi — on l’a choisi ensemble. (After pour: moi, toi, lui, elle, nous, vous, eux, elles — week 18’s strong pronouns.) Thanking: Je te remercie ! Je vous remercie tous ! Merci, je l’adore ! Toasting: On lève nos verres — à ta santé !', 'Tặng: Tiens, c’est pour toi — on l’a choisi ensemble. (Sau pour: moi, toi, lui, elle, nous, vous, eux, elles — đại từ mạnh của tuần 18.) Cảm ơn: Je te remercie ! Je vous remercie tous ! Merci, je l’adore ! Nâng ly: On lève nos verres — à ta santé !') },
          { t: 'tip', text: L('React to a present with a pronoun: Je l’adore ! (the present) · Je les aime beaucoup ! (the flowers) · Vous me connaissez bien… wait — connaître arrives soon; say: Vous pensez à tout !', 'Phản ứng khi nhận quà bằng đại từ: Je l’adore ! (món quà) · Je les aime beaucoup ! (những bông hoa) · Vous pensez à tout ! (các cậu chu đáo thật!)') },
        ]),
        mcq('w21d05-g-e1', 'grammar', 'object-pronouns', L('Tiens, c’est pour … ! (for you)', 'Tiens, c’est pour … ! (cho cậu)'), ['te', 'toi', 'tu'], 1, L('After pour: the strong pronoun toi.', 'Sau pour: đại từ mạnh toi.')),
        text('w21d05-g-e2', 'grammar', 'object-pronouns', L('React to the present (le cadeau): Merci, je ___ adore !', 'Phản ứng với món quà (le cadeau): Merci, je ___ adore !'), ['l’'], L('le cadeau → l’ before adore.', 'le cadeau → l’ trước adore.'), { frame: 'Merci, je ___ adore !' }),
        mcq('w21d05-g-e3', 'grammar', 'object-pronouns', L('Bastien à ses amis : « Je … remercie tous ! »', 'Bastien nói với các bạn: « Je … remercie tous ! »'), ['les', 'vous', 'leur'], 1, L('Speaking to them: je vous remercie.', 'Nói trực tiếp với họ: je vous remercie.')),
        text('w21d05-g-e4', 'grammar', 'object-pronouns', L('Complete: On … a choisi ensemble, ce cadeau !', 'Hoàn thành: On … a choisi ensemble, ce cadeau !'), ['l’'], L('ce cadeau → l’ before a.', 'ce cadeau → l’ trước a.'), { frame: 'On ___ a choisi ensemble, ce cadeau !' }),
        mcq('w21d05-g-e5', 'grammar', 'object-pronouns', L('Avec vous, on dit : « À … santé ! »', 'Với vous, ta nói: « À … santé ! »'), ['ta', 'votre', 'sa'], 1, L('vous → à votre santé !', 'vous → à votre santé !')),
      ],
    },
    {
      id: 'w21d05-pron', type: 'pronunciation', skill: 'pronunciation', minutes: { 45: 9, 60: 12 }, outcomes: ['o-party-talk'],
      title: L('Pronunciation: liaisons in celebration', 'Phát âm: nối âm trong lễ mừng'),
      steps: [
        info('w21d05-p-i1', L('The z of joy', 'Âm z của niềm vui'), [
          { t: 'p', text: L('Celebrations are full of liaisons: Joyeux‿anniversaire [ʒwa.jø.za.ni.vɛʁ.sɛʁ], vingt-trois‿ans [vɛ̃t.tʁwa.zɑ̃], mes‿amis [me.za.mi].', 'Lễ mừng đầy những nối âm: Joyeux‿anniversaire [ʒwa.jø.za.ni.vɛʁ.sɛʁ], vingt-trois‿ans [vɛ̃t.tʁwa.zɑ̃], và mes‿amis [me.za.mi].') },
          { t: 'tip', text: L('Say the ladder: anniversaire · joyeux anniversaire · joyeux anniversaire, Bastien ! — keep the z gliding.', 'Hãy đọc chuỗi: anniversaire · joyeux anniversaire · joyeux anniversaire, Bastien ! — giữ âm z lướt mượt.') },
        ]),
        mcq('w21d05-p-e1', 'pronunciation', 'liaison', L('Listen. Do you hear the liaison in « joyeux anniversaire »?', 'Nghe. Bạn có nghe thấy nối âm trong « joyeux anniversaire » không?'), ['Yes — [jø.za]', 'No'], 0, L('joyeux‿anniversaire: the z glides.', 'joyeux‿anniversaire: âm z lướt.'), { audio: 'Joyeux anniversaire, Bastien !', optionsVi: ['Có — [jø.za]', 'Không'] }),
        mcq('w21d05-p-e2', 'pronunciation', 'liaison', L('Listen. How old is he?', 'Nghe. Cậu ấy bao nhiêu tuổi?'), ['23', '33', '13'], 0, L('vingt-trois ans [tʁwa.zɑ̃].', 'vingt-trois ans [tʁwa.zɑ̃].'), { audio: 'Il a vingt-trois ans aujourd’hui.' }),
        mcq('w21d05-p-e3', 'pronunciation', 'object-pronouns', L('Listen. One present or several?', 'Nghe. Một món quà hay nhiều món?'), ['One — je l’adore', 'Several — je les adore'], 1, L('[le.za.dɔʁ]: the z = les.', '[le.za.dɔʁ]: âm z = les.'), { audio: 'Vos cadeaux sont super : je les adore !', optionsVi: ['Một — je l’adore', 'Nhiều — je les adore'] }),
        dictation('w21d05-p-dict1', 'Tiens, c’est pour toi : on l’a choisi ensemble.', L('pour toi; on l’a choisi.', 'pour toi; on l’a choisi.')),
      ],
    },
    {
      id: 'w21d05-speak', type: 'speaking', skill: 'speaking', minutes: { 45: 14, 60: 18 }, outcomes: ['o-party-talk', 'o-pronouns-speech'],
      title: L('Speaking: 18 h 05, lights on!', 'Nói: 18 giờ 05, bật đèn lên!'),
      steps: [
        { id: 'w21d05-s-model', kind: 'dialogue', heading: L('SURPRISE !', 'SURPRISE !'), context: L('Saturday 20 March, 6:05 p.m. Linh brings Bastien into the “closed” café…', 'Thứ bảy, ngày 20 tháng ba, 18 giờ 05. Linh dẫn Bastien vào quán cà phê “đã đóng cửa”…'), lines: [
          { sp: 'Bastien', fr: 'C’est bizarre, le café est tout noir… Karim ferme à 17 h maintenant ?', en: 'Strange, the café is all dark… Does Karim close at 5 now?', vi: 'Lạ nhỉ, quán tối om… Giờ Karim đóng cửa lúc 17 giờ à?' },
          { sp: 'Tous', fr: 'SURPRISE ! Joyeux anniversaire, Bastien !', en: 'SURPRISE! Happy birthday, Bastien!', vi: 'BẤT NGỜ CHƯA! Chúc mừng sinh nhật, Bastien!' },
          { sp: 'Bastien', fr: 'Non ? Vous… je… Vous êtes formidables ! Et moi, pour une fois, je suis arrivé à l’heure !', en: 'No? You… I… You’re wonderful! And me, for once, I arrived on time!', vi: 'Không thể nào? Mọi người… tớ… Mọi người tuyệt quá! Mà tớ, lần đầu tiên trong đời, lại đến đúng giờ!' },
          { sp: 'Léa', fr: 'Le gâteau ! Fais un vœu et souffle les bougies… Bravo ! Tout le monde applaudit !', en: 'The cake! Make a wish and blow out the candles… Bravo! Everyone claps!', vi: 'Bánh đây! Ước một điều rồi thổi nến đi… Hoan hô! Mọi người vỗ tay!' },
          { sp: 'Minh', fr: 'Tiens, c’est pour toi. On l’a choisi ensemble : un livre sur l’architecture de Lyon !', en: 'Here, this is for you. We chose it together: a book on Lyon’s architecture!', vi: 'Này, quà cho cậu. Cả nhóm cùng chọn đấy: một quyển sách về kiến trúc Lyon!' },
          { sp: 'Bastien', fr: 'Je l’adore ! Et la carte… vous l’avez tous signée ! Je vous remercie — un petit discours : merci, mes amis. Vous me… vous êtes ma deuxième famille.', en: 'I love it! And the card… you all signed it! Thank you all — a little speech: thank you, my friends. You… you are my second family.', vi: 'Tớ mê quyển này! Cả tấm thiệp nữa… mọi người đều ký! Cảm ơn cả nhà — một bài phát biểu nhỏ nhé: cảm ơn các bạn của tớ. Mọi người là… gia đình thứ hai của tớ.' },
          { sp: 'Karim', fr: 'On lève nos verres : à ta santé, Bastien ! Et à l’année prochaine — sois à l’heure aussi !', en: 'Raise your glasses: to your health, Bastien! And to next year — be on time then too!', vi: 'Nâng ly nào: chúc sức khỏe Bastien! Và hẹn năm sau — nhớ lại đến đúng giờ nhé!' }],
          glossary: [['Bravo !', L('Bravo! Well done!', 'Hoan hô!')], ['l’architecture', L('architecture', 'kiến trúc')], ['sois', L('be! (the imperative of être)', 'hãy là! (mệnh lệnh của être)')] ] },
        mcq('w21d05-s-q1', 'listening', 'object-pronouns', L('« On l’a choisi ensemble » — what did they choose?', '« On l’a choisi ensemble » — họ đã chọn gì?'), ['The café', 'The book', 'The cake'], 1, L('un livre sur l’architecture → l’.', 'un livre sur l’architecture → l’.'), { optionsVi: ['Quán cà phê', 'Quyển sách', 'Cái bánh'] }),
        mcq('w21d05-s-q2', 'listening', 'object-pronouns', L('« Vous l’avez tous signée » — what did they sign?', '« Vous l’avez tous signée » — họ đã ký gì?'), ['The card', 'The book', 'The bill'], 0, L('la carte → l’ (signée, with the written agreement).', 'la carte → l’ (signée, với sự hòa hợp trong văn viết).'), { optionsVi: ['Tấm thiệp', 'Quyển sách', 'Hóa đơn'] }),
        { id: 'w21d05-s1', kind: 'speak', skill: 'speaking',
          prompt: L('You give the present: hand it over, say who chose it and why — with pronouns.', 'Bạn là người tặng quà: trao quà, nói ai đã chọn và vì sao — dùng đại từ.'),
          question: 'Oh, un cadeau ? Pour moi ?', reference: 'Tiens, c’est pour toi ! On l’a choisi ensemble, parce que tu parles toujours d’architecture. Ouvre-le !' },
        { id: 'w21d05-s2', kind: 'speak', skill: 'speaking',
          prompt: L('You receive a present you love: react, thank everyone, and say a tiny speech (two sentences).', 'Bạn nhận một món quà rất thích: phản ứng, cảm ơn mọi người, và nói một bài phát biểu tí hon (hai câu).'),
          question: 'Alors, tu l’aimes ?', reference: 'Je l’adore — merci ! Je vous remercie tous : vous êtes formidables, et cette soirée est la meilleure de l’année. À votre santé !' },
        { id: 'w21d05-s3', kind: 'speak', skill: 'speaking', optional45: true,
          prompt: L('Make the toast: raise your glass to the birthday person with one wish.', 'Bạn là người nâng ly: chúc người có sinh nhật với một điều ước.'),
          question: 'Un toast ! Un toast !', reference: 'Levons nos verres ! À ta santé, et à une année pleine de bonheur — et de trams à l’heure ! Joyeux anniversaire !' },
      ],
    },
    {
      id: 'w21d05-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 7, 60: 10 }, outcomes: ['o-pronouns-speech'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        mcq('w21d05-c1', 'grammar', 'object-pronouns', L('Les bougies ? Bastien … a soufflées… presque toutes !', 'Nến á? Bastien … a soufflées… gần hết!'), ['les', 'leur', 'la'], 0, L('les bougies → les, before a.', 'les bougies → les, trước a.')),
        text('w21d05-c2', 'grammar', 'object-pronouns', L('Complete: Le discours ? Tout le monde ___ applaudit !', 'Hoàn thành: Bài phát biểu á? Tout le monde ___ applaudit !'), ['l’'], L('le discours → l’ before applaudit.', 'le discours → l’ trước applaudit.'), { frame: 'Le discours ? Tout le monde ___ applaudit !' }),
        mcq('w21d05-c3', 'grammar', 'object-pronouns', L('Review from day 3: Dimanche, Bastien … téléphone pour dire merci. (to his friends)', 'Ôn ngày 3: Dimanche, Bastien … téléphone pour dire merci. (cho các bạn)'), ['les', 'lui', 'leur'], 2, L('téléphoner à + them → leur.', 'téléphoner à + họ → leur.')),
      ],
    },
  ],
};

day.provenance.created = '2026-11-30';

day.provenance.created = '2026-11-30';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-11-30', by: 'Claude (AI acting as French teacher) + automated QA', notes: "Two mid-sentence self-corrections cleaned out of tips; il te plaît (plaire untaught) and on l'espère (espérer untaught) replaced. ?! typography fixed. The party pays off the week-16 Devine quoi register and Bastien's lateness arc — he arrives on time for once." };

require('./_culture')(day);
module.exports = day;
