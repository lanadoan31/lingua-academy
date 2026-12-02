// Week 34 · Day 3 — Reading: professional correspondence vs the group chat; exam day. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-candidature', fr: 'candidature', pos: 'noun', gender: 'f', article: 'la', plural: 'candidatures', ipa: 'kɑ̃.di.da.tyʁ', en: 'application (for a job)', vi: 'hồ sơ ứng tuyển',
    ex: { fr: 'Elle envoie sa candidature pour le poste d’été.', en: 'She sends her application for the summer position.', vi: 'Cô ấy gửi hồ sơ ứng tuyển cho vị trí mùa hè.' }, note: L('From candidat (week 23).', 'Từ candidat (tuần 23).') },
  { id: 'v-cv', fr: 'CV', pos: 'noun', gender: 'm', article: 'le', plural: 'CV', ipa: 'se.ve', en: 'CV, résumé', vi: 'sơ yếu lý lịch (CV)',
    ex: { fr: 'Un bon CV tient sur une page.', en: 'A good CV fits on one page.', vi: 'Một CV tốt gói gọn trong một trang.' }, note: L('Say the letters: [se.ve]. Short for curriculum vitae.', 'Đọc từng chữ cái: [se.ve]. Viết tắt của curriculum vitae.') },
  { id: 'v-experience', fr: 'expérience', pos: 'noun', gender: 'f', article: 'l’', plural: 'expériences', ipa: 'ɛks.pe.ʁjɑ̃s', en: 'experience', vi: 'kinh nghiệm',
    ex: { fr: 'Six mois de bureau : une vraie expérience de travail.', en: 'Six months in an office: real work experience.', vi: 'Sáu tháng ở văn phòng: một kinh nghiệm làm việc thực sự.' }, note: null },
  { id: 'v-motivation', fr: 'motivation', pos: 'noun', gender: 'f', article: 'la', plural: 'motivations', ipa: 'mo.ti.va.sjɔ̃', en: 'motivation', vi: 'động lực',
    ex: { fr: 'En France, on envoie un CV et une lettre de motivation.', en: 'In France, you send a CV and a cover letter.', vi: 'Ở Pháp, người ta gửi CV và một thư trình bày động lực (lettre de motivation).' }, note: null },
];

const day = {
  ...meta(34, 3, 'b1', L('Reading: two letters, two worlds', 'Đọc: hai lá thư, hai thế giới')),
  prerequisites: ['fr-b1-w34-d02'],
  outcomes: [
    { id: 'o-read-formal-mail', ...L('Read a professional email: Objet, Madame/Monsieur, the body, Cordialement, the signature.', 'Đọc một email công việc: Objet, Madame/Monsieur, phần thân, Cordialement, chữ ký.') },
    { id: 'o-spot-register', ...L('Tell a text’s register from its first line — and read fast informal messages.', 'Nhận ra mức trang trọng của văn bản từ dòng đầu — và đọc nhanh tin nhắn thân mật.') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w34d03-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 5, 60: 7 }, outcomes: ['o-read-formal-mail'],
      title: L('New words: the application kit', 'Từ mới: bộ hồ sơ ứng tuyển'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w34d03-v-match', 'vocabulary', 'work', L('Match each word with its meaning.', 'Nối mỗi từ với nghĩa của nó.'),
          [['la candidature', L('the job application', 'hồ sơ ứng tuyển')], ['le CV', L('the CV', 'sơ yếu lý lịch')], ['l’expérience', L('experience', 'kinh nghiệm')],
           ['la motivation', L('motivation', 'động lực')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w34d03-v-e1', 'vocabulary', 'work', L('En France, une candidature = un CV + …', 'Ở Pháp, một hồ sơ ứng tuyển = một CV + …'), ['une photo de chat', 'une lettre de motivation', 'un diplôme de cuisine'], 1, L('CV + lettre de motivation — the classic pair.', 'CV + lettre de motivation — cặp đôi kinh điển.')),
      ],
    },
    {
      id: 'w34d03-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 7, 60: 9 }, outcomes: ['o-read-formal-mail'],
      title: L('Grammar for reading: the five floors of a formal email', 'Ngữ pháp để đọc: năm tầng của một email trang trọng'),
      grammarTopic: { id: 'g-formal-mail-shape', level: 'b1', title: L('The architecture of professional correspondence', 'Kiến trúc của thư tín công việc') },
      steps: [
        info('w34d03-g-i1', L('Read it like a building', 'Đọc nó như một tòa nhà'), [
          { t: 'table', head: [L('Floor', 'Tầng'), L('What lives there', 'Có gì ở đó'), L('Example', 'Ví dụ')], rows: [
            [L('5. Signature', '5. Chữ ký'), L('full name', 'họ tên đầy đủ'), 'Camille Roche'],
            [L('4. Closing formula', '4. Công thức kết'), 'Cordialement,', 'Cordialement,'],
            [L('3. Body — vous throughout', '3. Thân — vous từ đầu đến cuối'), L('the request, the thanks', 'lời đề nghị, lời cảm ơn'), 'Je vous remercie de votre accueil…'],
            [L('2. Greeting', '2. Lời chào'), 'Madame, / Monsieur,', 'Madame,'],
            [L('1. Subject line', '1. Dòng tiêu đề'), 'Objet : …', 'Objet : candidature — poste d’été']] },
          { t: 'tip', text: L('Reading order for speed: Objet first (what is this?), signature second (who writes?), then the body. The same five floors will carry YOUR formal email tomorrow.', 'Thứ tự đọc nhanh: Objet trước (thư về gì?), chữ ký sau (ai viết?), rồi mới đến phần thân. Chính năm tầng này sẽ nâng email trang trọng CỦA BẠN ngày mai.') },
        ]),
        mcq('w34d03-g-e1', 'grammar', 'register', L('A formal email to a stranger opens with…', 'Email trang trọng gửi người lạ mở đầu bằng…'), ['Salut !', 'Madame, / Monsieur,', 'Coucou !'], 1, L('Madame, or Monsieur, — nothing else before the body.', 'Madame, hoặc Monsieur, — không gì khác trước phần thân.')),
        mcq('w34d03-g-e2', 'grammar', 'register', L('Where does « Objet : » live?', '« Objet : » nằm ở đâu?'), ['At the very top — the subject line', 'After the signature', 'In the middle'], 0, L('Floor 1: the subject line (week 24).', 'Tầng 1: dòng tiêu đề (tuần 24).'), { optionsVi: ['Trên cùng — dòng tiêu đề', 'Sau chữ ký', 'Ở giữa thư'] }),
      ],
    },
    {
      id: 'w34d03-read', type: 'reading', skill: 'reading', minutes: { 45: 19, 60: 26 }, outcomes: ['o-read-formal-mail', 'o-spot-register'],
      title: L('Reading: the inbox and the group chat', 'Đọc: hộp thư và nhóm chat'),
      steps: [
        { id: 'w34d03-r-text1', kind: 'reading', heading: L('L’e-mail de candidature — reçu au bureau mercredi matin', 'Email ứng tuyển — văn phòng nhận sáng thứ tư'), words: 91, origin: 'original',
          intro: L('Wednesday 16 June, 9 h. Linh opens the office inbox: the candidate from Tuesday writes. Find the five floors.', 'Thứ tư, ngày 16 tháng sáu, 9 giờ. Linh mở hộp thư văn phòng: ứng viên hôm thứ ba viết thư. Hãy tìm năm tầng.'),
          paras: [
            'Objet : candidature — poste d’été',
            'Madame,',
            'Je vous remercie de votre accueil d’hier matin. Notre entretien a confirmé ma motivation : votre bureau est exactement l’endroit où je voudrais travailler cet été.',
            'Avec cet e-mail, je vous envoie mon CV. Vous y trouverez mon expérience : deux étés dans une entreprise espagnole et un an d’anglais à l’université. Je suis libre du 28 juin au 31 août, et je peux commencer la dernière semaine de juin, comme vous le proposez.',
            'Je reste à votre disposition pour toute question.',
            'Cordialement,',
            'Camille Roche'],
          annotations: {
            'a-disposition': { fr: 'Je reste à votre disposition', en: '“I remain at your disposal” — the formal way to say “ask me anything”', vi: '“Tôi luôn sẵn sàng” — cách trang trọng để nói “cứ hỏi tôi bất cứ điều gì”', note: null } } },
        mcq('w34d03-r-q1', 'reading', 'work', L('What is in the email, besides the text?', 'Ngoài phần chữ, email còn có gì?'), ['Her CV', 'A photo', 'A contract'], 0, L('je vous envoie mon CV.', 'je vous envoie mon CV.'), { optionsVi: ['CV của cô ấy', 'Một tấm ảnh', 'Một hợp đồng'] }),
        mcq('w34d03-r-q2', 'reading', 'work', L('When can Camille start?', 'Camille có thể bắt đầu khi nào?'), ['Today', 'The last week of June', 'In August'], 1, L('je peux commencer la dernière semaine de juin — when Linh will train her.', 'em có thể bắt đầu tuần cuối tháng sáu — khi Linh sẽ chỉ việc.'), { optionsVi: ['Hôm nay', 'Tuần cuối tháng sáu', 'Trong tháng tám'] }),
        mcq('w34d03-r-q3', 'reading', 'register', L('Which floor is « Je reste à votre disposition » on?', '« Je reste à votre disposition » ở tầng nào?'), ['The subject line', 'The signature', 'The body — formal politeness'], 2, L('The body’s last, most formal sentence.', 'Câu cuối, trang trọng nhất của phần thân.'), { optionsVi: ['Dòng tiêu đề', 'Chữ ký', 'Phần thân — phép lịch sự trang trọng'] }),
        mcq('w34d03-r-q4', 'reading', 'relatives', L('« l’endroit où je voudrais travailler » — où because…', '« l’endroit où je voudrais travailler » — où vì…'), ['endroit is a place', 'travailler takes de', 'it is a question'], 0, L('A place → où, not dont.', 'Một nơi → où, không phải dont.'), { optionsVi: ['endroit là một nơi', 'travailler đi với de', 'đó là câu hỏi'] }),
        { id: 'w34d03-r-text2', kind: 'reading', heading: L('Le groupe « Classe de Mme D » — mercredi, 20 h 15', 'Nhóm « Classe de Mme D » — thứ tư, 20 giờ 15'), words: 125, origin: 'original',
          intro: L('The written exam ended at 8 p.m. The phones wake up — jeans register, full speed. (You will see t’es and t’as: hear them, don’t write them in exams.)', 'Bài thi viết kết thúc lúc 20 giờ. Những chiếc điện thoại thức dậy — mức quần jean, tốc độ tối đa. (Bạn sẽ thấy t’es và t’as: nghe thì hiểu, nhưng đừng viết trong bài thi.)'),
          paras: [
            'Minh : Ça y est ! Une heure trente, et je suis VIVANT.',
            'Anna : La question sur le subjonctif… il fallait que je sois calme, et je l’étais ! Merci les fiches.',
            'Sofia : Sortie de la salle 15, direction la maison. Fatiguée mais contente. Et vous ?',
            'Linh : T’es où, Minh ? Bastien nous attend au parc avec les glaces — le contrat du 16 juin, tu te souviens ? Il fait super beau !',
            'Minh : J’arrive ! Garde-moi une glace au chocolat. Après l’écrit, c’est le plus beau mot du monde : vacances… euh non, l’ORAL la semaine prochaine.',
            'Anna : Minh ! On a dit « pas ce soir » ! Ce soir : les glaces, le parc, les amis. Le boulot de juin peut attendre demain.',
            'Linh : Rendez-vous au grand arbre. Salut les champions !'],
          annotations: {
            'a-vivant': { fr: 'vivant / vivante', en: 'alive', vi: 'còn sống', note: null },
            'a-tes': { fr: 't’es où ?', en: 'informal “where are you?” — spoken register in writing', vi: '“cậu ở đâu?” thân mật — văn nói viết ra', note: null } } },
        mcq('w34d03-r-q5', 'reading', 'register', L('The group chat’s register is…', 'Mức trang trọng của nhóm chat là…'), ['Formal — vous and Cordialement', 'Mixed', 'Informal — tu, t’es, salut, boulot'], 2, L('Jeans from the first line.', 'Quần jean ngay từ dòng đầu.'), { optionsVi: ['Trang trọng — vous và Cordialement', 'Lẫn lộn', 'Thân mật — tu, t’es, salut, boulot'] }),
        mcq('w34d03-r-q6', 'reading', 'exams', L('What happens at the park?', 'Có gì ở công viên?'), ['The oral exam', 'Ice creams with Bastien — the 16 June deal', 'A concert'], 1, L('le contrat du 16 juin — the week-29 pact, paid in full, sunny evening included.', 'giao kèo ngày 16 tháng sáu — hiệp ước tuần 29, được thực hiện trọn vẹn, kèm buổi tối đầy nắng.'), { optionsVi: ['Bài thi nói', 'Kem với Bastien — giao kèo 16 tháng sáu', 'Một buổi hòa nhạc'] }),
        mcq('w34d03-r-q7', 'reading', 'register', L('« T’es où ? » is…', '« T’es où ? » là…'), ['spoken informal French written down', 'a formal question', 'a spelling mistake by Linh'], 0, L('Heard everywhere, written only between friends.', 'Nghe khắp nơi, chỉ viết giữa bạn bè.'), { optionsVi: ['tiếng Pháp thân mật dạng nói được viết ra', 'câu hỏi trang trọng', 'lỗi chính tả của Linh'] }),
        mcq('w34d03-r-q8', 'reading', 'exams', L('What is Anna’s rule for the evening?', 'Quy tắc buổi tối của Anna là gì?'), ['Revise for the oral', 'No exam talk — ice creams, park, friends', 'Go to bed at nine'], 1, L('Le boulot de juin peut attendre demain.', 'Việc của tháng sáu có thể đợi đến mai.'), { optionsVi: ['Ôn cho bài thi nói', 'Không nói chuyện thi — kem, công viên, bạn bè', 'Đi ngủ lúc chín giờ'] }),
      ],
    },
    {
      id: 'w34d03-produce', type: 'production', skill: 'writing', minutes: { 45: 8, 60: 10 }, outcomes: ['o-spot-register'],
      title: L('Writing: answer both messages', 'Viết: trả lời cả hai tin'),
      steps: [
        { id: 'w34d03-w1', kind: 'write', skill: 'writing',
          prompt: L('Two short replies (25–35 words each): 1. You are Mme Petit — answer Camille formally (thank her, confirm the start date, Cordialement). 2. You are in the group chat — answer Linh informally (you are coming, what ice cream you want).', 'Hai câu trả lời ngắn (mỗi câu 25–35 từ): 1. Bạn là bà Petit — trả lời Camille trang trọng (cảm ơn, xác nhận ngày bắt đầu, Cordialement). 2. Bạn ở trong nhóm chat — trả lời Linh thân mật (bạn đang đến, bạn muốn kem gì).'),
          model: 'Madame, Je vous remercie de votre message et de votre CV. Nous vous attendons le lundi 28 juin à 9 h au bureau. Bonne fin de semaine. Cordialement, A. Petit — Salut Linh ! J’arrive dans dix minutes, garde-moi une glace à la fraise ! T’es la meilleure. À tout de suite !',
          hints: [{ re: "(?<![a-zà-ÿœ])(madame|monsieur)(?![a-zà-ÿœ])", label: L('The formal greeting.', 'Đã có lời chào trang trọng.'), miss: L('Open the formal reply: Madame, …', 'Mở đầu thư trang trọng: Madame, …') },
            { re: "(?<![a-zà-ÿœ])cordialement(?![a-zà-ÿœ])", label: L('The formal closing.', 'Đã có lời kết trang trọng.'), miss: L('Close with Cordialement.', 'Kết bằng Cordialement.') },
            { re: "(?<![a-zà-ÿœ])(salut|t[’\\x27]es|j[’\\x27]arrive)(?![a-zà-ÿœ])", label: L('The informal reply.', 'Đã có câu trả lời thân mật.'), miss: L('Then the jeans: Salut… j’arrive…', 'Rồi đến quần jean: Salut… j’arrive…') }],
          checklist: [L('Formal reply: Madame, vous, Cordialement.', 'Thư trang trọng: Madame, vous, Cordialement.'), L('Informal reply: tu, salut.', 'Tin nhắn thân mật: tu, salut.'), L('25–35 words each.', 'Mỗi phần 25–35 từ.')] },
      ],
    },
    {
      id: 'w34d03-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 6, 60: 8 }, outcomes: ['o-read-formal-mail'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        mcq('w34d03-c1', 'grammar', 'register', L('Which closing belongs in a professional email?', 'Lời kết nào thuộc về email công việc?'), ['Bises !', 'À plus !', 'Cordialement,'], 2, L('Cordialement — the work closing.', 'Cordialement — lời kết công việc.')),
        text('w34d03-c2', 'vocabulary', 'work', L('Complete: Pour le poste, envoyez un CV et une lettre de ___.', 'Hoàn thành: Pour le poste, envoyez un CV et une lettre de ___.'), ['motivation'], L('la lettre de motivation.', 'la lettre de motivation.'), { frame: 'Pour le poste, envoyez un CV et une lettre de ___.' }),
        mcq('w34d03-c3', 'grammar', 'relatives', L('Review from week 33: Le 16 juin est un jour … toute la classe se souviendra.', 'Ôn tuần 33: Ngày 16 tháng sáu là một ngày … cả lớp sẽ nhớ mãi.'), ['que', 'dont', 'où'], 1, L('se souvenir de → dont.', 'se souvenir de → dont.')),
      ],
    },
  ],
};

day.provenance.created = '2026-12-01';

day.provenance.created = '2026-12-01';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-12-01', by: 'Claude (AI acting as French teacher) + automated QA', notes: "Ça y est !!! trimmed to one exclamation mark (typography rule); an annotation that misdated confirmer removed (taught week 28, not 19); cordialement caught by the build as already taught in week 7 — removed from the new-words list and used as known; answers rebalanced from 69%. The pact's ice creams pay off to the letter: Bastien, the park, 16 June, fine weather; no exam results are invented — the chat celebrates finishing, not passing." };

require('./_culture')(day);
module.exports = day;
