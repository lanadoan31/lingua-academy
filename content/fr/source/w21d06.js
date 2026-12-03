// Week 21 · Day 6 — Week 21 review: object pronouns; weekly check. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const day = {
  ...meta(21, 6, 'a2', L('Week 21 review: thank them all', 'Ôn tập tuần 21: cảm ơn tất cả'),),
  prerequisites: ['fr-a2-w21-d05'],
  outcomes: [
    { id: 'o-w21-grammar', ...L('Choose and place object pronouns: le, la, l’, les, lui, leur, me, te, nous, vous.', 'Chọn và đặt đúng đại từ tân ngữ: le, la, l’, les, lui, leur, me, te, nous, vous.') },
    { id: 'o-w21-skills', ...L('Understand and produce conversations and messages full of pronouns.', 'Hiểu và tạo ra hội thoại, tin nhắn đầy đại từ.') },
  ],
  vocabulary: [],
  activities: [
    {
      id: 'w21d06-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 10, 60: 13 }, outcomes: ['o-w21-grammar'],
      title: L('Review: the pronoun map', 'Ôn tập: bản đồ đại từ'),
      grammarTopic: { id: 'g-w21-review', level: 'a2', title: L('Week 21 grammar review', 'Ôn tập ngữ pháp tuần 21') },
      steps: [
        info('w21d06-g-sum', L('One table to rule them all', 'Một bảng cho tất cả'), [
          { t: 'objective', text: L('Today you review the whole pronoun system — and this week’s words.', 'Hôm nay bạn ôn lại cả hệ thống đại từ — cùng từ vựng tuần này.') },
          { t: 'table', head: [L('The verb works…', 'Động từ hoạt động…'), L('Pronouns', 'Đại từ'), L('Example', 'Ví dụ')], rows: [
            [L('directly (no à): voir, inviter, remercier, aimer', 'trực tiếp (không có à): voir, inviter, remercier, aimer'), 'le · la · l’ · les', 'Je l’invite. Je les remercie.'],
            [L('through à: téléphoner, écrire, donner, offrir, dire, souhaiter', 'qua à: téléphoner, écrire, donner, offrir, dire, souhaiter'), 'lui · leur', 'Je lui écris. Je leur offre un café.'],
            [L('towards me / you / us', 'hướng về tôi / bạn / chúng ta'), 'me · te · nous · vous', 'Tu m’aides ? Je vous remercie !'],
            [L('position', 'vị trí'), L('before the verb (or the infinitive); before avoir in the passé composé', 'trước động từ (hoặc nguyên mẫu); trước avoir ở passé composé'), 'Je ne le vois pas. Je vais lui dire. Je l’ai invité.']] },
        ]),
        mcq('w21d06-g-e1', 'grammar', 'object-pronouns', L('Ce gâteau est super : je … adore !', 'Cái bánh này tuyệt quá: je … adore !'), ['l’', 'lui', 'le'], 0, L('le gâteau → l’ before adore.', 'le gâteau → l’ trước adore.')),
        mcq('w21d06-g-e2', 'grammar', 'object-pronouns', L('Mes parents ? Je … téléphone le dimanche.', 'Bố mẹ tôi á? Je … téléphone le dimanche.'), ['les', 'leur', 'lui'], 1, L('téléphoner à + them → leur.', 'téléphoner à + họ → leur.')),
        text('w21d06-g-e3', 'grammar', 'object-pronouns', L('Replace: Linh a invité Bastien. → Linh ___ a invité.', 'Thay thế: Linh a invité Bastien. → Linh ___ a invité.'), ['l’'], L('inviter (no à) → l’ before a.', 'inviter (không có à) → l’ trước a.'), { frame: 'Linh ___ a invité.' }),
        mcq('w21d06-g-e4', 'grammar', 'object-pronouns', L('La carte ? Je ne … ai pas encore signée.', 'Tấm thiệp á? Je ne … ai pas encore signée.'), ['lui', 'lu', 'l’'], 2, L('la carte → l’, before ai.', 'la carte → l’, trước ai.')),
        text('w21d06-g-e5', 'grammar', 'object-pronouns', L('Complete: Ma grand-mère ? Je vais ___ envoyer un colis.', 'Hoàn thành: Bà tôi á? Je vais ___ envoyer un colis.'), ['lui'], L('envoyer à + her → lui, before the infinitive.', 'envoyer à + bà → lui, trước động từ nguyên mẫu.'), { frame: 'Je vais ___ envoyer un colis.' }),
        mcq('w21d06-g-e6', 'grammar', 'object-pronouns', L('Tu … aides avec la valise ? (me)', 'Tu … aides avec la valise ? (giúp tôi)'), ['me', 'm’', 'moi'], 1, L('me + aides → m’aides.', 'me + aides → m’aides.')),
        order('w21d06-g-e7', 'grammar', 'object-pronouns', L('Put the words in order: “I thanked them yesterday.”', 'Sắp xếp các từ: “Hôm qua tôi đã cảm ơn họ.”'),
          ['Je', 'les', 'ai', 'remerciés', 'hier'], L('remercier (no à) → les, before ai.', 'remercier (không có à) → les, trước ai.'), ['remerciés', 'ai', 'Je', 'hier', 'les'], { alts: [['hier', 'Je', 'les', 'ai', 'remerciés']] }),
      ],
    },
    {
      id: 'w21d06-listen', type: 'listening', skill: 'listening', minutes: { 45: 9, 60: 12 }, outcomes: ['o-w21-skills'],
      title: L('Listening check', 'Kiểm tra nghe'),
      steps: [
        { id: 'w21d06-l-d1', kind: 'dialogue', heading: L('Allô, grand-mère ?', 'Allô, grand-mère ?'), context: L('Sunday 21 March. Bastien phones his grandmother in Grenoble to tell her about the party.', 'Chủ nhật, ngày 21 tháng ba. Bastien gọi cho bà ở Grenoble để kể về bữa tiệc.'), lines: [
          { sp: 'La grand-mère', fr: 'Alors, cet anniversaire ? Raconte !', en: 'So, that birthday? Tell me!', vi: 'Nào, sinh nhật thế nào? Kể bà nghe!' },
          { sp: 'Bastien', fr: 'Une surprise au café ! Linh m’a invité pour « un café tranquille »… et tous mes amis étaient cachés. Je ne le sais toujours pas, comment ils ont gardé le secret !', en: 'A surprise at the café! Linh invited me for “a quiet coffee”… and all my friends were hidden. I still don’t know how they kept the secret!', vi: 'Một màn bất ngờ ở quán cà phê! Linh mời cháu đi “uống cà phê yên tĩnh”… và tất cả bạn bè nấp sẵn. Đến giờ cháu vẫn không hiểu họ giữ bí mật kiểu gì!' },
          { sp: 'La grand-mère', fr: 'Et le cadeau ?', en: 'And the present?', vi: 'Thế quà thì sao?' },
          { sp: 'Bastien', fr: 'Un livre sur l’architecture de Lyon — je l’adore, je le lis déjà ! Et une carte : tout le monde l’a signée.', en: 'A book on Lyon’s architecture — I love it, I’m already reading it! And a card: everyone signed it.', vi: 'Một quyển sách về kiến trúc Lyon — cháu mê lắm, đang đọc luôn rồi! Và một tấm thiệp: ai cũng ký.' },
          { sp: 'La grand-mère', fr: 'Tu les as remerciés, au moins ?', en: 'You thanked them, at least?', vi: 'Cháu đã cảm ơn mọi người chưa đấy?' },
          { sp: 'Bastien', fr: 'Oui ! Et aujourd’hui, je leur écris un message — je veux les inviter tous chez vous cet été, pour un phở !', en: 'Yes! And today I’m writing them a message — I want to invite them all to your place this summer, for a phở!', vi: 'Rồi ạ! Hôm nay cháu còn nhắn cho mọi người — cháu muốn mời cả nhóm đến nhà bà hè này, ăn phở!' },
          { sp: 'La grand-mère', fr: 'Alors je leur prépare le meilleur phở de Grenoble. Et toi — tu m’appelles plus souvent !', en: 'Then I’ll make them the best phở in Grenoble. And you — call me more often!', vi: 'Vậy bà sẽ nấu cho các cháu nồi phở ngon nhất Grenoble. Còn cháu — gọi cho bà thường xuyên hơn đấy nhé!' }],
          glossary: [['le secret', L('the secret', 'bí mật')], ['au moins', L('at least', 'ít nhất thì')]] },
        mcq('w21d06-l-q1', 'listening', 'object-pronouns', L('« Linh m’a invité » — whom did Linh invite?', '« Linh m’a invité » — Linh đã mời ai?'), ['Bastien (the speaker)', 'The grandmother', 'Karim'], 0, L('m’ = me = Bastien speaking.', 'm’ = me = Bastien đang nói.'), { optionsVi: ['Bastien (người đang nói)', 'Bà', 'Karim'] }),
        mcq('w21d06-l-q2', 'listening', 'object-pronouns', L('« Je le lis déjà » — what is he reading?', '« Je le lis déjà » — cậu ấy đang đọc gì?'), ['The book', 'The card', 'The message'], 0, L('le livre → le.', 'le livre → le.'), { optionsVi: ['Quyển sách', 'Tấm thiệp', 'Tin nhắn'] }),
        mcq('w21d06-l-q3', 'listening', 'object-pronouns', L('« Je leur écris un message » — to whom?', '« Je leur écris un message » — viết cho ai?'), ['To his grandmother', 'To his friends', 'To Linh only'], 1, L('leur = to them, his friends.', 'leur = cho họ, các bạn của cậu ấy.'), { optionsVi: ['Cho bà', 'Cho các bạn', 'Chỉ cho Linh'] }),
        mcq('w21d06-l-q4', 'listening', 'object-pronouns', L('What does the grandmother ask at the end?', 'Cuối cùng bà yêu cầu gì?'), ['A photo of the party', 'More phone calls from Bastien', 'A book'], 1, L('tu m’appelles plus souvent !', 'tu m’appelles plus souvent !'), { optionsVi: ['Một tấm ảnh bữa tiệc', 'Bastien gọi điện thường xuyên hơn', 'Một quyển sách'] }),
        dictation('w21d06-l-dict1', 'Je les ai remerciés et je leur écris un message.', L('les before ai; leur before écris.', 'les trước ai; leur trước écris.')),
      ],
    },
    {
      id: 'w21d06-read', type: 'reading', skill: 'reading', minutes: { 45: 8, 60: 10 }, outcomes: ['o-w21-skills'],
      title: L('Reading check', 'Kiểm tra đọc'),
      steps: [
        { id: 'w21d06-r-text', kind: 'reading', heading: L('Bastien’s message in the group chat', 'Tin nhắn của Bastien trong nhóm chat'), words: 105, origin: 'original',
          intro: L('Sunday evening, in the friends’ group chat.', 'Tối chủ nhật, trong nhóm chat của hội bạn.'),
          paras: [
            'Mes amis,',
            'Hier soir… je ne trouve pas les mots. Alors je vous écris simplement : merci.',
            'Le gâteau de Léa ? Je le finis ce matin ! Le livre : je l’ai commencé cette nuit — il est formidable. La carte, je la garde dans mon sac, et je la montre à tout le monde.',
            'Karim, tu nous as donné ton café pour la soirée : je te remercie mille fois. Linh, tu m’as menti pour la bonne cause — « un café tranquille » !',
            'Cet été, je vous invite tous à Grenoble. Ma grand-mère vous prépare déjà son phở.',
            'Je vous embrasse. Bastien (à l’heure, pour une fois)'],
          annotations: {
            'a-mentir': { fr: 'mentir (menti)', en: 'to lie (lied)', vi: 'nói dối (đã nói dối)', note: L('Like dormir: je mens, tu mens.', 'Chia như dormir: je mens, tu mens.') },
            'a-cause': { fr: 'pour la bonne cause', en: 'for a good cause', vi: 'vì mục đích tốt', note: null } } },
        mcq('w21d06-r-q1', 'reading', 'object-pronouns', L('« Je la garde dans mon sac » — what does he keep?', '« Je la garde dans mon sac » — cậu ấy giữ gì?'), ['The cake', 'The photo', 'The card'], 2, L('la carte → la.', 'la carte → la.'), { optionsVi: ['Cái bánh', 'Tấm ảnh', 'Tấm thiệp'] }),
        mcq('w21d06-r-q2', 'reading', 'object-pronouns', L('« Tu nous as donné ton café » — who is tu?', '« Tu nous as donné ton café » — tu là ai?'), ['Karim', 'Léa', 'Linh'], 0, L('Karim lent the café for the evening.', 'Karim đã cho mượn quán cho buổi tối.'), { optionsVi: ['Karim', 'Léa', 'Linh'] }),
        mcq('w21d06-r-q3', 'reading', 'object-pronouns', L('« Tu m’as menti pour la bonne cause » — who lied, and to whom?', '« Tu m’as menti pour la bonne cause » — ai nói dối, với ai?'), ['Bastien to Linh', 'Linh to Bastien', 'Karim to everyone'], 1, L('tu = Linh; m’ = Bastien.', 'tu = Linh; m’ = Bastien.'), { optionsVi: ['Bastien với Linh', 'Linh với Bastien', 'Karim với mọi người'] }),
        mcq('w21d06-r-q4', 'reading', 'object-pronouns', L('What does Bastien propose for the summer?', 'Bastien đề xuất gì cho mùa hè?'), ['Inviting everyone to Grenoble for phở', 'A party at the café', 'A trip to Paris'], 0, L('je vous invite tous à Grenoble… son phở.', 'je vous invite tous à Grenoble… son phở.'), { optionsVi: ['Mời cả nhóm đến Grenoble ăn phở', 'Một bữa tiệc ở quán', 'Một chuyến đi Paris'] }),
      ],
    },
    {
      id: 'w21d06-produce', type: 'production', skill: 'writing', minutes: { 45: 10, 60: 14 }, outcomes: ['o-w21-skills'],
      title: L('Writing and speaking check', 'Kiểm tra viết và nói'),
      steps: [
        { id: 'w21d06-w1', kind: 'write', skill: 'writing',
          prompt: L('Write a thank-you message (50–70 words) after an evening with friends: thank them (je vous remercie), name two things with le / la / les (the meal, the photos…), one person with lui or leur, and invite them back.', 'Viết tin nhắn cảm ơn (50–70 từ) sau một buổi tối với bạn bè: cảm ơn họ (je vous remercie), nhắc hai thứ với le / la / les (bữa ăn, những tấm ảnh…), một người với lui hoặc leur, và mời lại họ.'),
          model: 'Merci pour hier soir, je vous remercie tous ! Le dîner ? Je ne l’oublie pas — surtout le gâteau. Les photos, je les regarde encore ce matin. Dites merci à votre mère : je lui envoie une carte cette semaine. Le mois prochain, je vous invite chez moi !',
          hints: [{ re: '(?<![a-zà-ÿœ])(vous|te) remercie(?![a-zà-ÿœ])', label: L('A thank-you.', 'Đã có lời cảm ơn.'), miss: L('Thank them: je vous remercie…', 'Cảm ơn họ: je vous remercie…') },
            { re: "(?<![a-zà-ÿœ])(le|la|les|l['’])\\s?[a-zéèêâîôç]+", label: L('le / la / les.', 'Đã có le / la / les.'), miss: L('Replace a thing: je les regarde…', 'Thay một món đồ: je les regarde…') },
            { re: '(?<![a-zà-ÿœ])(lui|leur) [a-zéèêâîôç]+', label: L('lui or leur.', 'Đã có lui hoặc leur.'), miss: L('A person with an à-verb: je lui envoie…', 'Một người với động từ có à: je lui envoie…') },
            { re: "(?<![a-zà-ÿœ])(vous |t['’]|te )invite(?![a-zà-ÿœ])", label: L('An invitation back.', 'Đã có lời mời lại.'), miss: L('Invite them: je vous invite…', 'Mời họ: je vous invite…') }],
          checklist: [L('Direct verbs → le/la/les; à-verbs → lui/leur.', 'Động từ trực tiếp → le/la/les; động từ có à → lui/leur.'), L('Pronoun before the verb, and before avoir in the past.', 'Đại từ trước động từ, và trước avoir ở quá khứ.'), L('50 to 70 words.', 'Từ 50 đến 70 từ.')] },
        { id: 'w21d06-s1', kind: 'speak', skill: 'speaking',
          prompt: L('Answer aloud with pronouns: How often do you phone your parents? Do you send them photos? And your best friend — when do you see him or her?', 'Trả lời thành tiếng với đại từ: Bạn gọi cho bố mẹ bao lâu một lần? Bạn có gửi ảnh cho họ không? Còn bạn thân — bạn gặp cậu ấy / cô ấy khi nào?'),
          question: 'Tu téléphones souvent à tes parents ?', reference: 'Je leur téléphone le week-end, et je leur envoie des photos de ma semaine. Ma meilleure amie ? Je la vois le jeudi — et je lui raconte tout !' },
        { id: 'w21d06-s2', kind: 'speak', skill: 'speaking', optional45: true,
          prompt: L('A friend gives you a present. React with three pronoun sentences.', 'Một người bạn tặng quà cho bạn. Hãy phản ứng bằng ba câu có đại từ.'),
          question: 'Tiens, c’est pour toi !', reference: 'Pour moi ? Merci ! Je l’ouvre maintenant ?… Je l’adore ! Je te remercie — tu me connais bien… euh, tu penses à tout !' },
      ],
    },
    {
      id: 'w21d06-check', type: 'consolidation', skill: 'review', minutes: { 45: 8, 60: 11 }, outcomes: ['o-w21-grammar', 'o-w21-skills'],
      title: L('Weekly check', 'Kiểm tra tuần'),
      steps: [
        info('w21d06-c-intro', L('Your week 21 self-check', 'Tự kiểm tra tuần 21'), [
          { t: 'p', text: L('Ten questions on this week. Aim for at least eight correct. This is a self-check for practice, not an official or scored test; review any lesson where you miss more than one question.', 'Mười câu hỏi về tuần này. Hãy cố gắng đúng ít nhất tám câu. Đây là bài tự kiểm tra để luyện tập, không phải bài thi chính thức hay có chấm điểm; hãy ôn lại bài học nào bạn sai nhiều hơn một câu.') },
        ]),
        mcq('w21d06-c1', 'grammar', 'object-pronouns', L('Le film ? Je … regarde ce soir.', 'Bộ phim á? Je … regarde ce soir.'), ['le', 'lui', 'la'], 0, L('le film → le.', 'le film → le.')),
        mcq('w21d06-c2', 'grammar', 'object-pronouns', L('Ma sœur ? Je … téléphone demain.', 'Chị tôi á? Je … téléphone demain.'), ['lui', 'la', 'leur'], 0, L('téléphoner à + her → lui.', 'téléphoner à + chị ấy → lui.')),
        text('w21d06-c3', 'grammar', 'object-pronouns', L('Complete: Tes photos ? Je ___ adore !', 'Hoàn thành: Ảnh của cậu á? Je ___ adore !'), ['les'], L('les photos → les.', 'les photos → les.'), { frame: 'Tes photos ? Je ___ adore !' }),
        mcq('w21d06-c4', 'grammar', 'object-pronouns', L('Mes grands-parents ? Je … envoie un colis.', 'Ông bà tôi á? Je … envoie un colis.'), ['leur', 'les', 'lui'], 0, L('envoyer à + them → leur.', 'envoyer à + họ → leur.')),
        mcq('w21d06-c5', 'grammar', 'object-pronouns', L('Hier, je … ai invitée au cinéma. (Léa)', 'Hier, je … ai invitée au cinéma. (Léa)'), ['lui', 'l’', 'la'], 1, L('inviter (no à) → la → l’ before ai.', 'inviter (không có à) → la → l’ trước ai.')),
        mcq('w21d06-c6', 'listening', 'object-pronouns', L('Listen. One friend or several?', 'Nghe. Một người bạn hay nhiều người?'), ['One — je l’attends', 'Several — je les attends'], 0, L('[la.tɑ̃], no z: l’.', '[la.tɑ̃], không có z: l’.'), { audio: 'Mon ami arrive : je l’attends devant le cinéma.', optionsVi: ['Một — je l’attends', 'Nhiều — je les attends'] }),
        text('w21d06-c7', 'grammar', 'object-pronouns', L('Complete: Je ne ___ ai pas encore répondu. (to them)', 'Hoàn thành: Je ne ___ ai pas encore répondu. (cho họ)'), ['leur'], L('répondre à + them → leur.', 'répondre à + họ → leur.'), { frame: 'Je ne ___ ai pas encore répondu.' }),
        mcq('w21d06-c8', 'grammar', 'object-pronouns', L('Tiens, c’est pour … ! (you, friendly)', 'Tiens, c’est pour … ! (cậu)'), ['te', 'tu', 'toi'], 2, L('After pour: toi.', 'Sau pour: toi.')),
        mcq('w21d06-c9', 'listening', 'object-pronouns', L('Listen. Whom does she thank?', 'Nghe. Cô ấy cảm ơn ai?'), ['One person (te)', 'Several people (vous)'], 1, L('je vous remercie tous.', 'je vous remercie tous.'), { audio: 'Je vous remercie tous pour cette soirée !', optionsVi: ['Một người (te)', 'Nhiều người (vous)'] }),
        mcq('w21d06-c10', 'grammar', 'object-pronouns', L('La date de la fête ? Bastien ne … savait pas !', 'Ngày của bữa tiệc á? Bastien ne … savait pas !'), ['le', 'la', 'lui'], 1, L('la date → la.', 'la date → la.')),
      ],
    },
  ],
};

day.provenance.created = '2026-11-30';

day.provenance.created = '2026-11-30';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-11-30', by: 'Claude (AI acting as French teacher) + automated QA', notes: "A hint regex failed its own model (missing space after vous); fixed. en souriant (gerund, untaught) removed; savoir + la with surprise replaced by la date. Bastien's grandmother's French matches her story (in France since 1975). Answers rebalanced (70% in one slot)." };

require('./_culture')(day);
module.exports = day;
