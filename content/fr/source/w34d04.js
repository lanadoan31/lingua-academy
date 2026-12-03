// Week 34 · Day 4 — Grammar and writing: building the formal email; the leave request. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-formule', fr: 'formule', pos: 'noun', gender: 'f', article: 'la', plural: 'formules', ipa: 'fɔʁ.myl', en: 'formula, set phrase', vi: 'công thức, câu mẫu',
    ex: { fr: 'La formule de politesse ferme la lettre comme une porte.', en: 'The politeness formula closes the letter like a door.', vi: 'Câu mẫu lịch sự khép lá thư lại như một cánh cửa.' }, note: null },
  { id: 'v-salutation', fr: 'salutation', pos: 'noun', gender: 'f', article: 'la', plural: 'salutations', ipa: 'sa.ly.ta.sjɔ̃', en: 'greeting; (plural) regards', vi: 'lời chào; (số nhiều) lời chào trân trọng',
    ex: { fr: '« Salutations distinguées » — la formule la plus habillée.', en: '“Salutations distinguées” — the most dressed-up formula.', vi: '« Salutations distinguées » — câu mẫu trang trọng bậc nhất.' }, note: L('Cousin of saluer and salut (week 1).', 'Họ hàng của saluer và salut (tuần 1).') },
  { id: 'v-destinataire', fr: 'destinataire', pos: 'noun', gender: 'mf', article: 'le', plural: 'destinataires', ipa: 'dɛs.ti.na.tɛʁ', en: 'recipient, addressee (le destinataire, la destinataire)', vi: 'người nhận (le destinataire, la destinataire)',
    ex: { fr: 'Avant d’envoyer, vérifie le destinataire — bonne personne, bon registre !', en: 'Before sending, check the recipient — right person, right register!', vi: 'Trước khi gửi, hãy kiểm tra người nhận — đúng người, đúng mức trang trọng!' }, note: L('le or la destinataire — same form for both.', 'le hoặc la destinataire — cùng một dạng cho cả hai giống.') },
  { id: 'v-piecejointe', fr: 'pièce jointe', pos: 'noun', gender: 'f', article: 'la', plural: 'pièces jointes', ipa: 'pjɛs ʒwɛ̃t', en: 'attachment (email)', vi: 'tệp đính kèm',
    ex: { fr: 'Mon CV est en pièce jointe.', en: 'My CV is attached.', vi: 'CV của tôi ở trong tệp đính kèm.' }, note: L('pièce was the coin of week 16 — here, the “piece” joined to an email.', 'pièce từng là đồng xu của tuần 16 — ở đây là “mảnh” được đính vào email.') },
  { id: 'v-recevoir', fr: 'recevoir', pos: 'verb', ipa: 'ʁə.sə.vwaʁ', en: 'to receive', vi: 'nhận',
    ex: { fr: 'Vous recevrez notre réponse avant vendredi.', en: 'You will receive our answer before Friday.', vi: 'Ông/bà sẽ nhận được câu trả lời của chúng tôi trước thứ sáu.' }, note: L('Irregular: je reçois, nous recevons, ils reçoivent; past participle reçu.', 'Bất quy tắc: je reçois, nous recevons, ils reçoivent; quá khứ phân từ reçu.') },
];

const day = {
  ...meta(34, 4, 'b1', L('Writing the formal email: the leave request', 'Viết email trang trọng: thư xin nghỉ phép')),
  prerequisites: ['fr-b1-w34-d03'],
  outcomes: [
    { id: 'o-build-formal-mail', ...L('Build a formal email on the five floors: Objet, Madame/Monsieur, a clear request with vous, a formula, a signature.', 'Xây một email trang trọng trên năm tầng: Objet, Madame/Monsieur, lời đề nghị rõ ràng với vous, câu mẫu, chữ ký.') },
    { id: 'o-politeness-scale', ...L('Choose the right closing: Bises → À bientôt → Cordialement → Salutations distinguées.', 'Chọn đúng lời kết: Bises → À bientôt → Cordialement → Salutations distinguées.') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w34d04-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 5, 60: 7 }, outcomes: ['o-build-formal-mail'],
      title: L('New words: the email machine', 'Từ mới: cỗ máy email'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w34d04-v-match', 'vocabulary', 'correspondence', L('Match each word with its meaning.', 'Nối mỗi từ với nghĩa của nó.'),
          [['la formule', L('the set phrase', 'câu mẫu')], ['les salutations', L('regards', 'lời chào trân trọng')], ['le destinataire', L('the recipient', 'người nhận')],
           ['la pièce jointe', L('the attachment', 'tệp đính kèm')], ['recevoir', L('to receive', 'nhận')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w34d04-v-e1', 'vocabulary', 'correspondence', L('Mon CV est… — où ?', 'CV của tôi ở… — đâu?'), ['en pièce jointe', 'en salutation', 'en formule'], 0, L('en pièce jointe — attached.', 'en pièce jointe — đính kèm.')),
      ],
    },
    {
      id: 'w34d04-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 13, 60: 17 }, outcomes: ['o-build-formal-mail', 'o-politeness-scale'],
      title: L('Grammar: the five floors and the closing ladder', 'Ngữ pháp: năm tầng và chiếc thang lời kết'),
      grammarTopic: { id: 'g-formal-mail-build', level: 'b1', title: L('Writing professional correspondence', 'Viết thư tín công việc') },
      steps: [
        info('w34d04-g-i1', L('Build from floor one', 'Xây từ tầng một'), [
          { t: 'objective', text: L('Yesterday you read the five floors; today you build them. One floor at a time: Objet (three to six words, no verb needed) → Madame, / Monsieur, (with the comma) → the body: say WHY in one sentence, ASK in one sentence, THANK in one sentence → the closing formula → your full name.', 'Hôm qua bạn đã đọc năm tầng; hôm nay bạn xây chúng. Từng tầng một: Objet (ba đến sáu từ, không cần động từ) → Madame, / Monsieur, (kèm dấu phẩy) → phần thân: nói LÝ DO trong một câu, ĐỀ NGHỊ trong một câu, CẢM ƠN trong một câu → câu mẫu kết → họ tên đầy đủ.') },
          { t: 'table', head: [L('Closing', 'Lời kết'), L('Outfit', 'Trang phục'), L('For whom', 'Dành cho ai')], rows: [
            ['Bises / À plus !', L('jeans', 'quần jean'), L('friends and family', 'bạn bè và gia đình')],
            ['À bientôt,', L('a nice shirt', 'áo sơ mi đẹp'), L('people you know a little', 'người quen sơ')],
            ['Cordialement,', L('the work suit', 'bộ đồ công sở'), L('everyday professional emails', 'email công việc hằng ngày')],
            ['Je vous prie d’agréer, Madame, mes salutations distinguées.', L('the grand ceremony suit', 'bộ lễ phục'), L('official letters (recognise it; Cordialement is enough at B1)', 'thư chính thức (nhận ra là đủ; ở B1 dùng Cordialement)')]] },
          { t: 'mistakes', rows: [
            ['Objet : Bonjour !', 'Objet : demande de congé — juillet', L('The subject line names the content, it does not greet.', 'Dòng tiêu đề nêu nội dung, không chào hỏi.')],
            ['Madame Petit, je veux mes vacances.', 'Madame, je voudrais vous demander un congé.', L('No family name after Madame in a letter; and the conditional dresses the request.', 'Không ghi họ sau Madame trong thư; và thức điều kiện khoác áo cho lời đề nghị.')],
            ['Cordialement, à plus !', 'Cordialement,', L('One closing, one register — never both outfits at once.', 'Một lời kết, một mức trang trọng — không bao giờ mặc cả hai bộ cùng lúc.')]] },
        ]),
        mcq('w34d04-g-e1', 'grammar', 'correspondence', L('The best Objet for a leave request:', 'Objet hay nhất cho thư xin nghỉ phép:'), ['Objet : demande de congé — juillet', 'Objet : bonjour madame !', 'Objet : c’est moi, Linh'], 0, L('Content, not greeting: three to six words.', 'Nội dung, không phải lời chào: ba đến sáu từ.')),
        mcq('w34d04-g-e2', 'grammar', 'correspondence', L('In a letter, after « Madame, » comes…', 'Trong thư, sau « Madame, » là…'), ['her family name', 'your signature', 'the body of the letter'], 2, L('Madame, alone — then the body.', 'Chỉ Madame, — rồi đến phần thân.'), { optionsVi: ['họ của bà ấy', 'chữ ký của bạn', 'phần thân của thư'] }),
        mcq('w34d04-g-e3', 'grammar', 'correspondence', L('For an everyday work email, the right closing is…', 'Với email công việc hằng ngày, lời kết đúng là…'), ['Bises', 'Cordialement,', 'Je vous prie d’agréer, Madame, mes salutations distinguées.'], 1, L('The grand formula is for official letters; Cordialement does the daily work.', 'Công thức lễ phục dành cho thư chính thức; Cordialement lo việc hằng ngày.')),
        text('w34d04-g-e4', 'grammar', 'correspondence', L('Dress the request: « Je veux un congé » → « Je ___ vous demander un congé. »', 'Khoác áo cho lời đề nghị: « Je veux un congé » → « Je ___ vous demander un congé. »'), ['voudrais', 'aimerais', 'souhaiterais'], L('je voudrais + infinitive — the formal request.', 'je voudrais + nguyên mẫu — lời đề nghị trang trọng.'), { frame: 'Je ___ vous demander un congé.' }),
        order('w34d04-g-e5', 'grammar', 'correspondence', L('Put the floors in order (top to bottom).', 'Sắp xếp các tầng theo thứ tự (trên xuống dưới).'),
          ['Objet', 'Madame', 'la demande', 'Cordialement', 'la signature'], L('Subject → greeting → body → formula → name.', 'Tiêu đề → lời chào → thân → câu mẫu → tên.'), ['la demande', 'Cordialement', 'Objet', 'la signature', 'Madame']),
        mcq('w34d04-g-e6', 'grammar', 'correspondence', L('« Je reste à votre disposition » lives…', '« Je reste à votre disposition » nằm ở…'), ['in the subject line', 'at the end of the body, before the formula', 'after the signature'], 1, L('The body’s polite last word.', 'Lời cuối lịch sự của phần thân.'), { optionsVi: ['ở dòng tiêu đề', 'cuối phần thân, trước câu mẫu', 'sau chữ ký'] }),
      ],
    },
    {
      id: 'w34d04-read', type: 'reading', skill: 'reading', minutes: { 45: 8, 60: 10 }, outcomes: ['o-build-formal-mail'],
      title: L('A model to read: Linh’s request', 'Một bài mẫu để đọc: lá thư của Linh'),
      steps: [
        { id: 'w34d04-r-text', kind: 'reading', heading: L('Objet : demande de congé — du 5 juillet au 6 août', 'Objet : xin nghỉ phép — từ 5 tháng bảy đến 6 tháng tám'), words: 94, origin: 'original',
          intro: L('Thursday 17 June. The exam is behind her, and Mme Petit has known about the July trip for weeks — the interview for her cover ran on Tuesday. Now Linh puts the agreement in writing, the French way: her first formal leave request, five floors, no mistakes.', 'Thứ năm, ngày 17 tháng sáu. Kỳ thi viết đã ở sau lưng, và bà Petit đã biết về chuyến đi tháng bảy từ nhiều tuần — buổi phỏng vấn tìm người thay đã diễn ra hôm thứ ba. Giờ Linh viết lại thỏa thuận thành văn bản, theo kiểu Pháp: lá thư xin nghỉ phép trang trọng đầu tiên, năm tầng, không lỗi.'),
          paras: [
            'Madame,',
            'Comme vous le savez, ma famille habite à Hanoï et je ne l’ai pas vue depuis octobre. Je voudrais donc vous demander un congé du lundi 5 juillet au vendredi 6 août.',
            'Avant mon départ, je préparerai tout pour la nouvelle stagiaire : je lui apprendrai le téléphone, les e-mails et les dossiers pendant la dernière semaine de juin. Vous recevrez aussi, en pièce jointe, une petite liste de mes dossiers de l’été.',
            'Je vous remercie de votre réponse et je reste à votre disposition pour en parler quand vous le souhaitez.',
            'Cordialement,',
            'Linh Nguyen'],
          annotations: {
            'a-depart': { fr: 'le départ', en: 'the departure (week 12)', vi: 'sự khởi hành (tuần 12)', note: null } } },
        mcq('w34d04-r-q1', 'reading', 'correspondence', L('What does Linh ask for?', 'Linh xin điều gì?'), ['Leave from 5 July to 6 August', 'A salary', 'A new job'], 0, L('un congé du 5 juillet au 6 août — the Hanoi summer.', 'nghỉ phép từ 5 tháng bảy đến 6 tháng tám — mùa hè Hà Nội.'), { optionsVi: ['Nghỉ phép từ 5 tháng bảy đến 6 tháng tám', 'Tiền lương', 'Một công việc mới'] }),
        mcq('w34d04-r-q2', 'reading', 'correspondence', L('What does she promise before leaving?', 'Cô ấy hứa gì trước khi đi?'), ['Nothing', 'To train the new intern and leave a list of her files', 'To work in August'], 1, L('je lui apprendrai… vous recevrez une liste en pièce jointe.', 'em sẽ chỉ việc… bà sẽ nhận một danh sách trong tệp đính kèm.'), { optionsVi: ['Không gì cả', 'Chỉ việc cho thực tập sinh mới và để lại danh sách hồ sơ', 'Làm việc trong tháng tám'] }),
        mcq('w34d04-r-q3', 'reading', 'correspondence', L('Which floor is missing from her email?', 'Tầng nào thiếu trong email của cô ấy?'), ['The greeting', 'The signature', 'None — all five are there'], 2, L('Objet, Madame, body, Cordialement, signature: complete.', 'Objet, Madame, thân, Cordialement, chữ ký: đầy đủ.'), { optionsVi: ['Lời chào', 'Chữ ký', 'Không tầng nào — đủ cả năm'] }),
      ],
    },
    {
      id: 'w34d04-produce', type: 'production', skill: 'writing', minutes: { 45: 13, 60: 18 }, outcomes: ['o-build-formal-mail'],
      title: L('Writing: your own formal request', 'Viết: lá thư đề nghị trang trọng của bạn'),
      steps: [
        info('w34d04-w-plan', L('Plan your five floors', 'Lập kế hoạch năm tầng'), [
          { t: 'table', head: [L('Floor', 'Tầng'), L('Your line', 'Dòng của bạn')], rows: [
            ['Objet :', L('the request in 3–6 words', 'lời đề nghị trong 3–6 từ')],
            ['Madame, / Monsieur,', L('just the greeting and its comma', 'chỉ lời chào và dấu phẩy')],
            [L('Body: why → ask → thank', 'Thân: lý do → đề nghị → cảm ơn'), 'Comme…, je voudrais…, je vous remercie…'],
            ['Cordialement,', L('the work closing', 'lời kết công việc')],
            [L('Signature', 'Chữ ký'), L('your full name', 'họ tên đầy đủ')]] },
        ]),
        { id: 'w34d04-w1', kind: 'write', skill: 'writing',
          prompt: L('Write a formal email (60–80 words) asking YOUR boss or school for something real: a day of leave, a change of schedule, a document. All five floors, vous throughout, one je voudrais.', 'Viết một email trang trọng (60–80 từ) xin sếp hoặc trường của BẠN một điều có thật: một ngày nghỉ, đổi lịch, một giấy tờ. Đủ năm tầng, vous từ đầu đến cuối, một lần je voudrais.'),
          model: 'Objet : demande de congé — vendredi 2 juillet. Madame, Comme ma sœur se marie samedi 3 juillet, je voudrais vous demander un jour de congé le vendredi 2 juillet. Je préparerai mes dossiers avant jeudi soir, et ma collègue pourra répondre au téléphone. Je vous remercie de votre réponse et je reste à votre disposition. Cordialement, Marco Alvès',
          hints: [{ re: "(?<![a-zà-ÿœ])objet(?![a-zà-ÿœ])", label: L('Floor 1: the subject line.', 'Tầng 1: dòng tiêu đề.'), miss: L('Start with Objet : …', 'Bắt đầu bằng Objet : …') },
            { re: "(?<![a-zà-ÿœ])(madame|monsieur)(?![a-zà-ÿœ])", label: L('Floor 2: the greeting.', 'Tầng 2: lời chào.'), miss: L('Then Madame, or Monsieur,', 'Rồi Madame, hoặc Monsieur,') },
            { re: "(?<![a-zà-ÿœ])je voudrais(?![a-zà-ÿœ])", label: L('The dressed request.', 'Lời đề nghị đã khoác áo.'), miss: L('Ask with je voudrais…', 'Đề nghị với je voudrais…') },
            { re: "(?<![a-zà-ÿœ])(je vous remercie|merci de votre)(?![a-zà-ÿœ])", label: L('The thank-you.', 'Lời cảm ơn.'), miss: L('Thank them: je vous remercie…', 'Cảm ơn: je vous remercie…') },
            { re: "(?<![a-zà-ÿœ])cordialement(?![a-zà-ÿœ])", label: L('Floor 4: the closing.', 'Tầng 4: lời kết.'), miss: L('Close with Cordialement,', 'Kết bằng Cordialement,') }],
          checklist: [L('Five floors in order.', 'Năm tầng đúng thứ tự.'), L('vous from start to finish.', 'vous từ đầu đến cuối.'), L('60–80 words.', '60–80 từ.')] },
      ],
    },
    {
      id: 'w34d04-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 6, 60: 8 }, outcomes: ['o-politeness-scale'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        mcq('w34d04-c1', 'grammar', 'correspondence', L('À ta grand-mère, tu écris…', 'Với bà của bạn, bạn viết…'), ['Je t’embrasse', 'Cordialement', 'Salutations distinguées'], 0, L('Family gets the warm closing (week 21).', 'Gia đình nhận lời kết ấm áp (tuần 21).')),
        mcq('w34d04-c2', 'vocabulary', 'correspondence', L('La personne qui reçoit la lettre, c’est…', 'Người nhận lá thư là…'), ['la formule', 'la pièce jointe', 'le destinataire'], 2, L('le destinataire — check it before you send!', 'le destinataire — hãy kiểm tra trước khi gửi!')),
        mcq('w34d04-c3', 'grammar', 'conditionnel', L('Review from week 27: at work, the polite ask is…', 'Ôn tuần 27: ở nơi làm việc, lời đề nghị lịch sự là…'), ['Je veux', 'Je voudrais', 'Donne-moi'], 1, L('The conditional, the request’s suit.', 'Thức điều kiện, bộ com-lê của lời đề nghị.'), { optionsVi: ['Je veux', 'Je voudrais', 'Donne-moi'] }),
      ],
    },
  ],
};

day.provenance.created = '2026-12-01';

day.provenance.created = '2026-12-01';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-12-01', by: 'Claude (AI acting as French teacher) + automated QA', notes: "le poste taught as the gender twin of week 9's la poste with a distinct ID (v-poste-emploi) after the build caught the duplicate; carnet-style slips avoided; the grand formula (Je vous prie d'agréer…) is recognition-only with Cordialement stated as enough at B1; the leave dates (5 July–6 August) match Linh's canon flight and return; answers rebalanced from 91%, the week's worst." };

require('./_culture')(day);
module.exports = day;
