// Week 24 · Day 3 — Reading: informal and formal correspondence; Thu’s email and the school’s letter. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-courrier', fr: 'courrier', pos: 'noun', gender: 'm', article: 'le', plural: 'courriers', ipa: 'ku.ʁje', en: 'mail, post', vi: 'thư từ, bưu phẩm',
    ex: { fr: 'Tu as regardé le courrier ce matin ?', en: 'Did you check the mail this morning?', vi: 'Sáng nay cậu xem thư chưa?' }, note: L('Paper or electronic: un courrier can be either.', 'Giấy hoặc điện tử: un courrier có thể là cả hai.') },
  { id: 'v-enveloppe', fr: 'enveloppe', pos: 'noun', gender: 'f', article: 'l’', plural: 'enveloppes', ipa: 'ɑ̃.vlɔp', en: 'envelope', vi: 'phong bì',
    ex: { fr: 'Une vraie lettre, dans une vraie enveloppe !', en: 'A real letter, in a real envelope!', vi: 'Một lá thư thật, trong một phong bì thật!' }, note: null },
  { id: 'v-timbre', fr: 'timbre', pos: 'noun', gender: 'm', article: 'le', plural: 'timbres', ipa: 'tɛ̃bʁ', en: 'stamp', vi: 'tem thư',
    ex: { fr: 'Linh colle un timbre sur chaque carte pour sa grand-mère.', en: 'Linh sticks a stamp on every card for her grandmother.', vi: 'Linh dán tem lên mỗi tấm thiệp gửi bà.' }, note: L('coller un timbre — coller from week 23!', 'coller un timbre — coller từ tuần 23!') },
  { id: 'v-poster', fr: 'poster', pos: 'verb', ipa: 'pɔs.te', en: 'to post, to mail', vi: 'gửi (thư), bỏ thư',
    ex: { fr: 'Je posterai ta lettre demain matin.', en: 'I’ll post your letter tomorrow morning.', vi: 'Sáng mai tôi sẽ gửi thư của bạn.' }, note: null },
  { id: 'v-amities', fr: 'Amitiés', pos: 'expression', ipa: 'a.mi.tje', en: 'Best wishes (friendly closing)', vi: 'Thân mến (kết thư thân mật)',
    ex: { fr: 'Amitiés, Sofia.', en: 'Best wishes, Sofia.', vi: 'Thân mến, Sofia.' }, note: L('Warmer than Cordialement, calmer than Bises.', 'Ấm áp hơn Cordialement, nhẹ nhàng hơn Bises.') },
  { id: 'v-signature', fr: 'signature', pos: 'noun', gender: 'f', article: 'la', plural: 'signatures', ipa: 'si.ɲa.tyʁ', en: 'signature', vi: 'chữ ký',
    ex: { fr: 'Une lettre finit avec une signature.', en: 'A letter ends with a signature.', vi: 'Một lá thư kết thúc bằng chữ ký.' }, note: L('From signer (week 12).', 'Từ signer (tuần 12).') },
  { id: 'v-objet', fr: 'objet (d’un e-mail)', pos: 'noun', gender: 'm', article: 'l’', plural: 'objets', ipa: 'ɔb.ʒɛ', en: 'subject line (of an email)', vi: 'tiêu đề (của email)',
    ex: { fr: 'Objet : Août à Hanoï !', en: 'Subject: August in Hanoi!', vi: 'Tiêu đề: Tháng tám ở Hà Nội!' }, note: L('The same word as “object” (week 3) — here it names what the email is about.', 'Cùng từ với “đồ vật” (tuần 3) — ở đây nó nêu nội dung email.') },
  { id: 'v-facteur', fr: 'facteur / factrice', pos: 'noun', gender: 'm', article: 'le', plural: 'facteurs', ipa: 'fak.tœʁ', en: 'postman / postwoman', vi: 'người đưa thư',
    ex: { fr: 'Le facteur passe vers 10 h dans notre rue.', en: 'The postman comes by around 10 in our street.', vi: 'Người đưa thư đi qua phố chúng tôi khoảng 10 giờ.' }, note: null },
];

const day = {
  ...meta(24, 3, 'a2', L('Dear…, Kind regards: reading letters', 'Thân gửi…, Trân trọng: đọc thư')),
  prerequisites: ['fr-a2-w24-d02'],
  outcomes: [
    { id: 'o-register', ...L('Tell an informal letter from a formal one: openings, tu / vous, closings.', 'Phân biệt thư thân mật và thư trang trọng: mở đầu, tu / vous, kết thư.') },
    { id: 'o-read-letters', ...L('Read real correspondence from start to signature, including dates and practical details.', 'Đọc thư từ thực tế từ đầu đến chữ ký, gồm ngày tháng và chi tiết thực tế.') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w24d03-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 6, 60: 8 }, outcomes: ['o-register'],
      title: L('New words: the post', 'Từ mới: bưu chính'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w24d03-v-match', 'vocabulary', 'conversation', L('Match each word with its meaning.', 'Nối mỗi từ với nghĩa của nó.'),
          [['le courrier', L('the mail', 'thư từ')], ['l’enveloppe', L('the envelope', 'phong bì')], ['le timbre', L('the stamp', 'tem thư')],
           ['poster', L('to post', 'gửi thư')], ['la signature', L('the signature', 'chữ ký')], ['le facteur', L('the postman', 'người đưa thư')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w24d03-v-e1', 'vocabulary', 'conversation', L('Sur l’enveloppe, il faut un…', 'Trên phong bì, cần có một…'), ['timbre', 'objet', 'facteur'], 0, L('No stamp, no journey!', 'Không tem, thư không đi được!')),
      ],
    },
    {
      id: 'w24d03-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 9, 60: 11 }, outcomes: ['o-register'],
      title: L('Grammar: two letters, two voices', 'Ngữ pháp: hai lá thư, hai giọng điệu'),
      grammarTopic: { id: 'g-letter-register', level: 'a2', title: L('Informal vs formal correspondence', 'Thư thân mật và thư trang trọng') },
      steps: [
        info('w24d03-g-i1', L('The clothes of a letter', 'Bộ trang phục của lá thư'), [
          { t: 'table', head: [L('Part', 'Phần'), L('To a friend (tu)', 'Gửi bạn bè (tu)'), L('Formal (vous)', 'Trang trọng (vous)')], rows: [
            [L('opening', 'mở đầu'), 'Salut Linh ! / Chère Chloé,', 'Madame, / Monsieur, / Chère Madame,'],
            [L('first line', 'câu đầu'), 'Quoi de neuf ? / Merci pour ton message !', 'Nous avons le plaisir de… / Merci pour votre message.'],
            [L('closing', 'kết thư'), 'Bises ! / Je t’embrasse. / Amitiés,', 'Cordialement, / Bien à vous,'],
            [L('signature', 'chữ ký'), 'Linh', 'Mme Claire Dubois · École des Langues']] },
          { t: 'p', text: L('One quick test: find the closing. Bises = friends; Amitiés = friendly but calm; Cordialement = work, school, strangers. Never mix: no Bises to your school!', 'Một phép thử nhanh: tìm câu kết. Bises = bạn bè; Amitiés = thân thiện nhưng chừng mực; Cordialement = công việc, trường học, người lạ. Đừng trộn lẫn: không gửi Bises cho trường của bạn!') },
        ]),
        mcq('w24d03-g-e1', 'grammar', 'conversation', L('A letter to the language school ends with:', 'Thư gửi trường ngoại ngữ kết thúc bằng:'), ['Bises !', 'Cordialement,', 'À plus !'], 1, L('Formal → Cordialement.', 'Trang trọng → Cordialement.')),
        mcq('w24d03-g-e2', 'grammar', 'conversation', L('« Chère Madame, … » — the letter continues with:', '« Chère Madame, … » — lá thư tiếp tục với:'), ['tu', 'vous', 'on'], 1, L('Formal opening → vous throughout.', 'Mở đầu trang trọng → vous xuyên suốt.')),
        text('w24d03-g-e3', 'grammar', 'conversation', L('Complete the friendly closing: ___ — Sofia.', 'Hoàn thành câu kết thân mật: ___ — Sofia.'), ['Amitiés', 'Bises', 'Bisous', 'Grosses bises', 'Je t’embrasse'], L('Amitiés = best wishes (Bises and Je t’embrasse are friendly too).', 'Amitiés = thân mến (Bises và Je t’embrasse cũng thân mật).'), { frame: '___ — Sofia.' }),
        order('w24d03-g-e4', 'grammar', 'conversation', L('Put the email in order.', 'Sắp xếp email theo thứ tự.'),
          ['Objet : merci !', 'Chère Léa,', 'Merci pour samedi — c’était génial.', 'Bises,', 'Linh'], L('Subject → opening → body → closing → signature.', 'Tiêu đề → mở đầu → nội dung → kết thư → chữ ký.'), ['Bises,', 'Chère Léa,', 'Linh', 'Objet : merci !', 'Merci pour samedi — c’était génial.']),
        mcq('w24d03-g-e5', 'grammar', 'conversation', L('Which opening is wrong for a message to your teacher?', 'Mở đầu nào KHÔNG hợp khi nhắn cho giáo viên của bạn?'), ['Bonjour Madame,', 'Chère Madame Dubois,', 'Salut ! Quoi de neuf ?'], 2, L('Salut + Quoi de neuf ? is for friends.', 'Salut + Quoi de neuf ? dành cho bạn bè.')),
      ],
    },
    {
      id: 'w24d03-read', type: 'reading', skill: 'reading', minutes: { 45: 17, 60: 23 }, outcomes: ['o-read-letters', 'o-register'],
      title: L('Reading: two letters, side by side', 'Đọc: hai lá thư, cạnh nhau'),
      steps: [
        { id: 'w24d03-r-text1', kind: 'reading', heading: L('Objet : Août à Hanoï !', 'Objet : Août à Hanoï !'), words: 89, origin: 'original',
          intro: L('An email from Thu, Linh’s cousin in Paris.', 'Email từ Thu, chị họ của Linh ở Paris.'),
          paras: [
            'Chère Linh,',
            'Grande nouvelle : je viendrai à Hanoï en août, du 2 au 20 ! J’ai déjà mes billets. Et toi ? Ta mère m’a dit que tu viendras en juillet, après ton examen. Tu seras encore là début août ? Dis-moi tes dates — je veux absolument te voir là-bas, pas seulement au téléphone !',
            'Ici, tout va bien. Je travaille beaucoup, pourtant je sors le week-end : dimanche, j’ai vu des amies au parc, près de chez moi.',
            'Bon courage pour les révisions ! Tu réussiras, c’est sûr !',
            'Je t’embrasse,',
            'Thu'],
          annotations: {
            'a-absolument': { fr: 'absolument', en: 'absolutely', vi: 'nhất định, tuyệt đối', note: null },
            'a-la-bas': { fr: 'là-bas', en: 'over there', vi: 'ở đó, đằng đó', note: null } } },
        mcq('w24d03-r-q1', 'reading', 'conversation', L('When will Thu be in Hanoi?', 'Thu sẽ ở Hà Nội khi nào?'), ['From 2 to 20 August', 'All of July', 'In June'], 0, L('du 2 au 20 août.', 'du 2 au 20 août.'), { optionsVi: ['Từ ngày 2 đến 20 tháng tám', 'Cả tháng bảy', 'Vào tháng sáu'] }),
        mcq('w24d03-r-q2', 'reading', 'conversation', L('What does Thu want to know?', 'Thu muốn biết điều gì?'), ['Linh’s exam results', 'The grandmother’s phở recipe', 'Whether Linh will still be there in early August'], 2, L('Tu seras encore là début août ? Dis-moi tes dates.', 'Tu seras encore là début août ? Dis-moi tes dates.'), { optionsVi: ['Kết quả thi của Linh', 'Công thức phở của bà', 'Linh còn ở đó đầu tháng tám không'] }),
        mcq('w24d03-r-q3', 'reading', 'connectors', L('« Je travaille beaucoup, pourtant je sors le week-end » — pourtant marks…', '« Je travaille beaucoup, pourtant je sors le week-end » — pourtant đánh dấu…'), ['a cause', 'a surprise-contrast', 'a result'], 1, L('Lots of work, yet she still goes out.', 'Nhiều việc, vậy mà vẫn đi chơi.'), { optionsVi: ['nguyên nhân', 'sự tương phản bất ngờ', 'kết quả'] }),
        mcq('w24d03-r-q4', 'reading', 'conversation', L('The closing « Je t’embrasse » tells you the letter is…', 'Câu kết « Je t’embrasse » cho biết lá thư…'), ['formal', 'from the school', 'between close people'], 2, L('An affectionate closing — family and close friends.', 'Kết thư trìu mến — gia đình và bạn thân.'), { optionsVi: ['trang trọng', 'từ nhà trường', 'giữa những người thân thiết'] }),
        { id: 'w24d03-r-text2', kind: 'reading', heading: L('Objet : votre examen de fin de niveau A2', 'Objet : votre examen de fin de niveau A2'), words: 94, origin: 'original',
          intro: L('The language school writes to the whole class — a formal email.', 'Trường ngoại ngữ viết cho cả lớp — một email trang trọng.'),
          paras: [
            'Chère Madame, cher Monsieur,',
            'Votre examen de fin de niveau A2 {{aura lieu|a-avoir-lieu}} le mercredi 16 juin à 18 h 30, salle 15 (deuxième étage). Il durera une heure trente : compréhension, puis une partie écrite.',
            'La semaine du 21 juin, chaque étudiant aura aussi une petite conversation de dix minutes avec Mme Dubois. Vous pourrez choisir votre heure sur la liste qui sera à l’entrée de la salle.',
            'Attention : les téléphones ne sont pas acceptés pendant l’examen. Si vous ne pouvez pas venir le 16 juin, écrivez-nous avant le 1er juin.',
            'Cordialement,',
            'L’École des Langues de Lyon'],
          annotations: {
            'a-avoir-lieu': { fr: 'avoir lieu', en: 'to take place', vi: 'diễn ra', note: L('lieu (place) — you met it in week 23.', 'lieu (nơi chốn) — bạn đã gặp ở tuần 23.') } } },
        mcq('w24d03-r-q5', 'reading', 'conversation', L('When is the written exam?', 'Bài thi viết diễn ra khi nào?'), ['Monday 21 June', 'Wednesday 16 June at 6:30 p.m.', 'Tuesday 1 June'], 1, L('le mercredi 16 juin à 18 h 30, salle 15.', 'le mercredi 16 juin à 18 h 30, salle 15.'), { optionsVi: ['Thứ hai 21 tháng sáu', 'Thứ tư 16 tháng sáu lúc 18 giờ 30', 'Thứ ba 1 tháng sáu'] }),
        mcq('w24d03-r-q6', 'reading', 'conversation', L('What happens in the week of 21 June?', 'Tuần ngày 21 tháng sáu có gì?'), ['A ten-minute conversation with Mme Dubois', 'A second written test', 'A class party'], 0, L('une petite conversation de dix minutes avec Mme Dubois.', 'une petite conversation de dix minutes avec Mme Dubois.'), { optionsVi: ['Cuộc trò chuyện mười phút với cô Dubois', 'Một bài viết thứ hai', 'Một bữa tiệc của lớp'] }),
        mcq('w24d03-r-q7', 'reading', 'relatives', L('« La liste qui sera à l’entrée » — qui replaces…', '« La liste qui sera à l’entrée » — qui thay thế…'), ['the students', 'the list', 'the entrance'], 1, L('The list will be at the entrance → qui = la liste (subject).', 'Danh sách sẽ ở lối vào → qui = la liste (chủ ngữ).'), { optionsVi: ['các học viên', 'danh sách', 'lối vào'] }),
        mcq('w24d03-r-q8', 'reading', 'conversation', L('If you cannot come on 16 June, you must…', 'Nếu không thể đến ngày 16 tháng sáu, bạn phải…'), ['phone Mme Dubois', 'come on 21 June', 'write to the school before 1 June'], 2, L('écrivez-nous avant le 1er juin.', 'écrivez-nous avant le 1er juin.'), { optionsVi: ['gọi cho cô Dubois', 'đến vào ngày 21 tháng sáu', 'viết thư cho trường trước ngày 1 tháng sáu'] }),
      ],
    },
    {
      id: 'w24d03-produce', type: 'production', skill: 'writing', minutes: { 45: 7, 60: 10 }, outcomes: ['o-register'],
      title: L('Writing: answer Thu', 'Viết: trả lời Thu'),
      steps: [
        { id: 'w24d03-w1', kind: 'write', skill: 'writing',
          prompt: L('Answer Thu’s email (50–70 words), with the full informal shape: an opening, your July dates (futur simple), one question back, a friendly closing and your name.', 'Trả lời email của Thu (50–70 từ), đủ cấu trúc thư thân mật: mở đầu, ngày tháng bảy của bạn (futur simple), một câu hỏi lại, kết thư thân mật và tên bạn.'),
          model: 'Chère Thu,\nQuelle bonne nouvelle ! Moi, j’arriverai à Hanoï le 5 juillet, après l’examen, et je resterai jusqu’au 8 août : on se verra donc une semaine là-bas ! On ira manger le phở de grand-mère ensemble, d’accord ? Et ton travail, ça va ? Raconte-moi tout dans ta prochaine lettre.\nJe t’embrasse,\nLinh',
          hints: [{ re: '(?<![a-zà-ÿœ])(chère|cher|salut)(?![a-zà-ÿœ])', label: L('An opening.', 'Đã có mở đầu.'), miss: L('Open the letter: Chère Thu, …', 'Mở đầu thư: Chère Thu, …') },
            { re: "(?<![a-zà-ÿœ])(je |j['’])[a-zà-ÿœ]+rai(?![a-zà-ÿœ])", label: L('Your dates in the future.', 'Đã có ngày tháng ở thì tương lai.'), miss: L('Give your dates: j’arriverai le…', 'Nêu ngày của bạn: j’arriverai le…') },
            { re: '\\?', label: L('A question back.', 'Đã có câu hỏi lại.'), miss: L('Ask something back: Et ton travail ?', 'Hỏi lại điều gì đó: Et ton travail ?') },
            { re: "(?<![a-zà-ÿœ])(bises|amitiés|je t['’]embrasse)(?![a-zà-ÿœ])", label: L('A friendly closing.', 'Đã có kết thư thân mật.'), miss: L('Close warmly: Bises / Amitiés / Je t’embrasse.', 'Kết thư ấm áp: Bises / Amitiés / Je t’embrasse.') }],
          checklist: [L('tu throughout — it’s your cousin.', 'Dùng tu xuyên suốt — là chị họ của bạn.'), L('Opening, body, closing, signature.', 'Mở đầu, nội dung, kết thư, chữ ký.'), L('50 to 70 words.', 'Từ 50 đến 70 từ.')] },
      ],
    },
    {
      id: 'w24d03-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 6, 60: 8 }, outcomes: ['o-register'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        mcq('w24d03-c1', 'grammar', 'conversation', L('Bises, Amitiés ou Cordialement ? Une lettre à ta cousine finit avec :', 'Bises, Amitiés hay Cordialement? Thư gửi chị họ kết thúc bằng:'), ['Cordialement,', 'Bises !', 'Madame,'], 1, L('Family → Bises (or Je t’embrasse).', 'Gia đình → Bises (hoặc Je t’embrasse).')),
        text('w24d03-c2', 'grammar', 'future', L('Review from week 22: Si tu ne peux pas venir, tu ___ à l’école avant le 1er juin. (écrire, futur simple)', 'Ôn tuần 22: Si tu ne peux pas venir, tu ___ à l’école avant le 1er juin. (écrire, futur simple)'), ['écriras'], L('si + present → the result in the future: tu écriras.', 'si + hiện tại → kết quả ở tương lai: tu écriras.'), { frame: 'Si tu ne peux pas venir, tu ___ à l’école avant le 1er juin.' }),
        mcq('w24d03-c3', 'grammar', 'relatives', L('Review from week 23: La salle … l’examen aura lieu est au deuxième étage.', 'Ôn tuần 23: La salle … l’examen aura lieu est au deuxième étage.'), ['que', 'qui', 'où'], 2, L('The exam takes place THERE → où.', 'Kỳ thi diễn ra Ở ĐÓ → où.')),
      ],
    },
  ],
};

day.provenance.created = '2026-12-01';

day.provenance.created = '2026-12-01';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-12-01', by: 'Claude (AI acting as French teacher) + automated QA', notes: "A j'en suis sûre self-correction (en is B1) removed from Thu's email; retrouvé simplified to vu; email spelled e-mail in the French; a blank-before-comma frame fixed; answers rebalanced from 57%. The exam dates checked: Wednesday 16 June 2027 is a real Wednesday (a class day), oral the week of 21 June, written before the orals." };

require('./_culture')(day);
module.exports = day;
