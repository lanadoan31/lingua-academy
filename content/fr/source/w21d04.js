// Week 21 · Day 4 — Grammar and writing: le/la/les vs lui/leur; pronouns in the passé composé; the birthday card. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-joyeux', fr: 'joyeux / joyeuse', pos: 'adjective', ipa: 'ʒwa.jø', en: 'joyful, happy (greetings)', vi: 'vui vẻ (trong lời chúc)',
    ex: { fr: 'Joyeux anniversaire, Bastien !', en: 'Happy birthday, Bastien!', vi: 'Chúc mừng sinh nhật, Bastien!' }, note: L('-eux → -euse: joyeuse fête !', '-eux → -euse: joyeuse fête !') },
  { id: 'v-feter', fr: 'fêter', pos: 'verb', ipa: 'fɛ.te', en: 'to celebrate', vi: 'ăn mừng',
    ex: { fr: 'On fête ses vingt-trois ans samedi.', en: 'We’re celebrating his twenty-third birthday on Saturday.', vi: 'Thứ bảy chúng tôi mừng sinh nhật hai mươi ba tuổi của cậu ấy.' }, note: L('From la fête (week 11).', 'Từ la fête (tuần 11).') },
  { id: 'v-remercier', fr: 'remercier', pos: 'verb', ipa: 'ʁə.mɛʁ.sje', en: 'to thank', vi: 'cảm ơn',
    ex: { fr: 'Je te remercie pour le cadeau !', en: 'Thank you for the present!', vi: 'Cảm ơn cậu vì món quà!' }, note: L('remercier quelqu’un (no à): je le remercie.', 'remercier quelqu’un (không có à): je le remercie.') },
  { id: 'v-embrasser', fr: 'embrasser', pos: 'verb', ipa: 'ɑ̃.bʁa.se', en: 'to kiss; (letters) with love', vi: 'hôn; (cuối thư) thân ái',
    ex: { fr: 'Je t’embrasse — à dimanche !', en: 'Love — see you Sunday!', vi: 'Thân ái — hẹn chủ nhật!' }, note: L('Je t’embrasse closes a friendly letter, like Bises.', 'Je t’embrasse dùng để kết thư thân mật, như Bises.') },
  { id: 'v-sourire', fr: 'sourire', pos: 'noun', gender: 'm', article: 'le', plural: 'sourires', ipa: 'su.ʁiʁ', en: 'smile', vi: 'nụ cười',
    ex: { fr: 'Ton sourire sur la photo est génial !', en: 'Your smile in the photo is great!', vi: 'Nụ cười của cậu trong ảnh tuyệt lắm!' }, note: L('sous + rire (week 15): a little laugh under the surface.', 'sous + rire (tuần 15): một tiếng cười nhỏ ẩn bên dưới.') },
  { id: 'v-penser', fr: 'penser (à)', pos: 'verb', ipa: 'pɑ̃.se', en: 'to think (of)', vi: 'nghĩ (đến)',
    ex: { fr: 'On pense à toi — bon courage pour l’examen !', en: 'We’re thinking of you — good luck with the exam!', vi: 'Cả nhóm nghĩ đến cậu — cố lên với kỳ thi nhé!' }, note: L('You saw j’ai pensé à toi in week 16.', 'Bạn đã gặp j’ai pensé à toi ở tuần 16.') },
  { id: 'v-bonheur', fr: 'bonheur', pos: 'noun', gender: 'm', article: 'le', plural: 'bonheurs', ipa: 'bɔ.nœʁ', en: 'happiness', vi: 'hạnh phúc, niềm vui',
    ex: { fr: 'Beaucoup de bonheur pour ta nouvelle année !', en: 'Much happiness for your new year!', vi: 'Chúc nhiều niềm vui cho tuổi mới!' }, note: L('bon + heur, an old word for luck (not heure!): literally “good luck”.', 'bon + heur, một từ cổ nghĩa là vận may (không phải heure!): nghĩa đen “vận may tốt”.') },
  { id: 'v-bise', fr: 'bise', pos: 'noun', gender: 'f', article: 'la', plural: 'bises', ipa: 'biz', en: 'kiss on the cheek', vi: 'nụ hôn má (chào hỏi)',
    ex: { fr: 'En France, on fait la bise pour dire bonjour.', en: 'In France, people kiss on the cheek to say hello.', vi: 'Ở Pháp, người ta hôn má để chào nhau.' }, note: L('Bises ! closes friendly messages — you have seen it since week 8.', 'Bises ! dùng để kết tin nhắn thân mật — bạn đã thấy từ tuần 8.') },
];

const day = {
  ...meta(21, 4, 'a2', L('I thanked him: pronouns in the past', 'Tôi đã cảm ơn cậu ấy: đại từ ở thì quá khứ')),
  prerequisites: ['fr-a2-w21-d03'],
  outcomes: [
    { id: 'o-choose-pronoun', ...L('Choose between le / la / les and lui / leur by asking the verb: à or no à.', 'Chọn giữa le / la / les và lui / leur bằng cách hỏi động từ: có à hay không.') },
    { id: 'o-pronoun-pc', ...L('Place a pronoun in the passé composé: Je l’ai invité. Je ne lui ai pas dit.', 'Đặt đại từ trong passé composé: Je l’ai invité. Je ne lui ai pas dit.') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w21d04-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 6, 60: 8 }, outcomes: ['o-choose-pronoun'],
      title: L('New words: words for a card', 'Từ mới: ngôn từ cho tấm thiệp'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w21d04-v-match', 'vocabulary', 'object-pronouns', L('Match each word with its meaning.', 'Nối mỗi từ với nghĩa của nó.'),
          [['joyeux', L('joyful (greetings)', 'vui vẻ (lời chúc)')], ['fêter', L('to celebrate', 'ăn mừng')], ['remercier', L('to thank', 'cảm ơn')],
           ['embrasser', L('to kiss; with love', 'hôn; thân ái')], ['le sourire', L('the smile', 'nụ cười')], ['le bonheur', L('happiness', 'hạnh phúc')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w21d04-v-e1', 'vocabulary', 'object-pronouns', L('To close a friendly letter:', 'Để kết một bức thư thân mật:'), ['Je t’embrasse !', 'Je te remercie ?', 'Joyeux sourire !'], 0, L('Je t’embrasse = with love.', 'Je t’embrasse = thân ái.')),
      ],
    },
    {
      id: 'w21d04-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 13, 60: 17 }, outcomes: ['o-choose-pronoun', 'o-pronoun-pc'],
      title: L('Grammar: the pronoun machine', 'Ngữ pháp: cỗ máy đại từ'),
      grammarTopic: { id: 'g-pronoun-choice-pc', level: 'a2', title: L('le/la/les vs lui/leur; pronouns with the passé composé', 'le/la/les và lui/leur; đại từ với passé composé') },
      steps: [
        info('w21d04-g-i1', L('Two questions, one answer', 'Hai câu hỏi, một đáp án'), [
          { t: 'objective', text: L('By the end of this lesson you can tell the whole party story with pronouns: Je l’ai invité, je lui ai donné le cadeau…', 'Cuối bài, bạn có thể kể cả câu chuyện bữa tiệc bằng đại từ: Je l’ai invité, je lui ai donné le cadeau…') },
          { t: 'table', head: [L('Ask the verb', 'Hỏi động từ'), L('Pronoun', 'Đại từ'), L('Example', 'Ví dụ')], rows: [
            [L('verb + someone (no à): voir, inviter, remercier, aider, écouter', 'động từ + ai (không có à): voir, inviter, remercier, aider, écouter'), 'le / la / l’ / les', 'Bastien ? Je l’invite. Je les remercie.'],
            [L('verb + à + someone: téléphoner, dire, donner, écrire, offrir, souhaiter', 'động từ + à + ai: téléphoner, dire, donner, écrire, offrir, souhaiter'), 'lui / leur', 'Je lui téléphone. Je leur offre un café.']] },
          { t: 'p', text: L('In the passé composé, the pronoun comes before avoir or être: Je l’ai invité. Tu lui as téléphoné ? Negative: Je ne lui ai pas dit. One detail for your eyes: with le / la / les before avoir, written French agrees the participle — je l’ai invitée (her). Just recognise it when you read; we practise it later.', 'Ở passé composé, đại từ đứng trước avoir hoặc être: Je l’ai invité. Tu lui as téléphoné ? Phủ định: Je ne lui ai pas dit. Một chi tiết cho đôi mắt: với le / la / les trước avoir, văn viết hòa hợp phân từ — je l’ai invitée (cô ấy). Bây giờ chỉ cần nhận ra khi đọc; luyện sau.') },
          { t: 'examples', rows: [
            ['Bastien ? Linh l’a invité pour « un café tranquille ».', L('Bastien? Linh invited him for “a quiet coffee”.', 'Bastien á? Linh đã mời cậu ấy đi “uống cà phê yên tĩnh”.')],
            ['La carte ? Tout le monde l’a signée mercredi.', L('The card? Everyone signed it on Wednesday.', 'Tấm thiệp á? Mọi người đã ký hôm thứ tư.')],
            ['Je ne lui ai rien dit — promis !', L('I didn’t tell him anything — promise!', 'Tớ chưa nói gì với cậu ấy — hứa đấy!')]] },
          { t: 'mistakes', rows: [
            ['J’ai lui téléphoné.', 'Je lui ai téléphoné.', L('The pronoun comes before avoir.', 'Đại từ đứng trước avoir.')],
            ['Je lui invite.', 'Je l’invite.', L('inviter quelqu’un (no à) → l’.', 'inviter quelqu’un (không có à) → l’.')],
            ['Je le ai remercié.', 'Je l’ai remercié.', L('le + ai → l’ai.', 'le + ai → l’ai.')]] },
        ]),
        mcq('w21d04-g-e1', 'grammar', 'object-pronouns', L('Hier, je … ai téléphoné pour l’inviter. (to Bastien)', 'Hier, je … ai téléphoné pour l’inviter. (cho Bastien)'), ['l’', 'lui', 'leur'], 1, L('téléphoner à → lui, before ai.', 'téléphoner à → lui, trước ai.')),
        text('w21d04-g-e2', 'grammar', 'object-pronouns', L('Replace: J’ai invité Bastien. → Je ___ ai invité.', 'Thay thế: J’ai invité Bastien. → Je ___ ai invité.'), ['l’'], L('inviter (no à) → le → l’ before ai.', 'inviter (không có à) → le → l’ trước ai.'), { frame: 'Je ___ ai invité.' }),
        mcq('w21d04-g-e3', 'grammar', 'object-pronouns', L('Mes parents ? Je … ai envoyé les photos de la fête.', 'Bố mẹ tôi á? Je … ai envoyé les photos de la fête.'), ['leur', 'les', 'lui'], 0, L('envoyer à + them → leur.', 'envoyer à + họ → leur.')),
        mcq('w21d04-g-e4', 'grammar', 'object-pronouns', L('Sofia nous a aidés : nous … avons remerciée.', 'Sofia đã giúp chúng tôi: nous … avons remerciée.'), ['lui', 'l’', 'la'], 1, L('remercier (no à) → la → l’ before avons.', 'remercier (không có à) → la → l’ trước avons.')),
        text('w21d04-g-e5', 'grammar', 'object-pronouns', L('Make it negative: Je lui ai dit. → Je ___ ai pas dit.', 'Chuyển sang phủ định: Je lui ai dit. → Je ___ ai pas dit.'), ['ne lui'], L('ne + lui + ai + pas.', 'ne + lui + ai + pas.'), { frame: 'Je ___ ai pas dit.' }),
        mcq('w21d04-g-e6', 'grammar', 'object-pronouns', L('La carte ? Tout le monde … a signée.', 'Tấm thiệp á? Tout le monde … a signée.'), ['la', 'l’', 'lui'], 1, L('la + a → l’a (signée: the written agreement you just met).', 'la + a → l’a (signée: sự hòa hợp trong văn viết bạn vừa gặp).')),
        mcq('w21d04-g-e7', 'grammar', 'object-pronouns', L('le remercier ou lui remercier ?', 'le remercier hay lui remercier?'), ['le remercier', 'lui remercier'], 0, L('remercier quelqu’un, no à.', 'remercier quelqu’un, không có à.')),
        order('w21d04-g-e8', 'grammar', 'object-pronouns', L('Put the words in order: “I didn’t tell them anything.”', 'Sắp xếp các từ: “Tôi chưa nói gì với họ.”'),
          ['Je', 'ne', 'leur', 'ai', 'rien', 'dit'], L('ne + leur + ai + rien + dit.', 'ne + leur + ai + rien + dit.'), ['rien', 'leur', 'Je', 'dit', 'ai', 'ne']),
      ],
    },
    {
      id: 'w21d04-read', type: 'reading', skill: 'reading', minutes: { 45: 6, 60: 8 }, outcomes: ['o-choose-pronoun'],
      title: L('A model card: for Bastien', 'Thiệp mẫu: tặng Bastien'),
      steps: [
        { id: 'w21d04-r-model', kind: 'reading', heading: L('La carte des amis', 'La carte des amis'), words: 86, origin: 'original',
          intro: L('The card the friends wrote for Bastien — four hands, one message.', 'Tấm thiệp các bạn viết cho Bastien — bốn người, một lời nhắn.'),
          paras: [
            'Joyeux anniversaire, Bastien !',
            'Vingt-trois ans — et toujours en retard, mais on t’aime comme ça. (Linh)',
            'Merci pour les jeudis au café : tu nous aides beaucoup en français… et on corrige ton vietnamien avec plaisir ! (Minh)',
            'On te souhaite une année pleine de bonheur, de phở et de trams à l’heure. (Léa)',
            'Je te remercie pour tes plans de maisons — un jour, tu nous dessines un café ? (Hugo)',
            'On pense à toi aujourd’hui. Souffle les bougies et garde ton grand sourire !',
            'On t’embrasse tous. À samedi !'],
          annotations: {
            'a-corrige': { fr: 'corriger', en: 'to correct', vi: 'sửa (lỗi)', note: null },
            'a-pleine': { fr: 'plein / pleine de', en: 'full of', vi: 'đầy ắp', note: null } } },
        mcq('w21d04-r-q1', 'reading', 'object-pronouns', L('« On t’aime comme ça » — whom do they love?', '« On t’aime comme ça » — họ quý ai?'), ['Each other', 'The tram', 'Bastien'], 2, L('t’ = te = Bastien, the reader of the card.', 't’ = te = Bastien, người đọc thiệp.'), { optionsVi: ['Nhau', 'Tàu điện', 'Bastien'] }),
        mcq('w21d04-r-q2', 'reading', 'object-pronouns', L('« Tu nous aides beaucoup » — with what?', '« Tu nous aides beaucoup » — giúp việc gì?'), ['Their French', 'The homework', 'The cake'], 0, L('tu nous aides beaucoup en français.', 'tu nous aides beaucoup en français.'), { optionsVi: ['Tiếng Pháp của họ', 'Bài tập', 'Cái bánh'] }),
        mcq('w21d04-r-q3', 'reading', 'object-pronouns', L('« On te souhaite une année pleine de bonheur » — te is…', '« On te souhaite une année pleine de bonheur » — te là…'), ['a reflexive pronoun', 'an object pronoun (to you)', 'an article'], 1, L('souhaiter à quelqu’un → te (to you).', 'souhaiter à ai → te (cho cậu).'), { optionsVi: ['đại từ phản thân', 'đại từ tân ngữ (cho cậu)', 'mạo từ'] }),
      ],
    },
    {
      id: 'w21d04-write', type: 'production', skill: 'writing', minutes: { 45: 14, 60: 18 }, outcomes: ['o-choose-pronoun', 'o-pronoun-pc'],
      title: L('Writing: your card', 'Viết: tấm thiệp của bạn'),
      steps: [
        info('w21d04-w-plan', L('Plan your card', 'Lên dàn ý cho tấm thiệp'), [
          { t: 'table', head: [L('Part', 'Phần'), L('Useful French', 'Tiếng Pháp hữu ích')], rows: [
            [L('The greeting', 'Lời chúc mở đầu'), 'Joyeux anniversaire ! / Bonne fête !'],
            [L('A thank-you', 'Một lời cảm ơn'), 'Je te remercie pour… / Merci pour…'],
            [L('A memory', 'Một kỷ niệm'), 'Tu nous as aidés quand… / On a ri quand…'],
            [L('Wishes and the close', 'Lời chúc và kết thư'), 'On te souhaite… / Je t’embrasse !']] },
        ]),
        { id: 'w21d04-w1', kind: 'write', skill: 'writing',
          prompt: L('Write a card (60–80 words) for someone you like (a birthday or a thank-you): a greeting, one thank-you with a pronoun, one shared memory in the passé composé with a pronoun, wishes (on te souhaite…), and a warm close.', 'Viết một tấm thiệp (60–80 từ) cho một người bạn quý (sinh nhật hoặc cảm ơn): lời chúc mở đầu, một lời cảm ơn với đại từ, một kỷ niệm chung ở passé composé với đại từ, lời chúc (on te souhaite…), và lời kết ấm áp.'),
          model: 'Joyeuse fête, Camille ! Je te remercie pour cette année de mardis au café — nos « réunions très sérieuses » ! Tu m’as aidée en janvier, quand tout marchait mal, et je ne l’ai pas oublié. On te souhaite une année pleine de bonheur et de voyages — et moi, je te souhaite surtout du soleil. Garde ton grand sourire. Je t’embrasse ! Linh',
          hints: [{ re: "(?<![a-zà-ÿœ])(joyeux|joyeuse|bon) [a-zéèêâîôç]+", label: L('A greeting.', 'Đã có lời chúc mở đầu.'), miss: L('Open with Joyeux anniversaire !…', 'Mở đầu bằng Joyeux anniversaire !…') },
            { re: "(?<![a-zà-ÿœ])(te|t['’]|vous) remercie(?![a-zà-ÿœ])|(?<![a-zà-ÿœ])merci pour(?![a-zà-ÿœ])", label: L('A thank-you.', 'Đã có lời cảm ơn.'), miss: L('Thank them: je te remercie pour…', 'Cảm ơn họ: je te remercie pour…') },
            { re: "(?<![a-zà-ÿœ])(m['’]|t['’]|nous |lui )a(s|i)? [a-zà-ÿœ]+(é|u|i|t)(e|es|s)?(?![a-zà-ÿœ])", label: L('A memory with a pronoun in the passé composé.', 'Đã có kỷ niệm với đại từ ở passé composé.'), miss: L('A memory: tu m’as aidé(e) quand…', 'Một kỷ niệm: tu m’as aidé(e) quand…') },
            { re: '(?<![a-zà-ÿœ])(te|vous) souhaite(?![a-zà-ÿœ])', label: L('Wishes.', 'Đã có lời chúc.'), miss: L('Wish something: on te souhaite…', 'Chúc điều gì đó: on te souhaite…') }],
          checklist: [L('me, te, nous, vous work for both kinds of verbs; lui / leur only for à-verbs.', 'me, te, nous, vous dùng được cho cả hai loại động từ; lui / leur chỉ dùng cho động từ có à.'), L('Pronoun before avoir in the passé composé.', 'Đại từ trước avoir ở passé composé.'), L('60 to 80 words.', 'Từ 60 đến 80 từ.')] },
      ],
    },
    {
      id: 'w21d04-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 6, 60: 9 }, outcomes: ['o-pronoun-pc'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        mcq('w21d04-c1', 'grammar', 'object-pronouns', L('Tu … as dit, pour samedi ?! (to Bastien)', 'Tu … as dit, pour samedi ?! (với Bastien)'), ['le', 'lui', 'leur'], 1, L('dire à → lui.', 'dire à → lui.')),
        text('w21d04-c2', 'grammar', 'object-pronouns', L('Complete: Les photos ? Je ___ ai envoyées à tout le monde.', 'Hoàn thành: Les photos ? Je ___ ai envoyées à tout le monde.'), ['les'], L('les photos → les, before ai.', 'les photos → les, trước ai.'), { frame: 'Les photos ? Je ___ ai envoyées à tout le monde.' }),
        mcq('w21d04-c3', 'grammar', 'object-pronouns', L('Review from day 3: Ma grand-mère ? Je … écris une carte par mois.', 'Ôn ngày 3: Bà tôi á? Je … écris une carte par mois.'), ['lui', 'la', 'leur'], 0, L('écrire à → lui.', 'écrire à → lui.')),
      ],
    },
  ],
};

day.provenance.created = '2026-11-30';

day.provenance.created = '2026-11-30';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-11-30', by: 'Claude (AI acting as French teacher) + automated QA', notes: "dire proposed as new but taught in week 13; replaced with bise. The passé composé agreement with a preceding direct object is treated as recognition-only, with examples (signée) but no production exercises. A garbled checklist line rewritten. A quoting error in a hint regex fixed." };

require('./_culture')(day);
module.exports = day;
