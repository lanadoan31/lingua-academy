// Week 34 · Day 6 — Review and weekly check: register and professional correspondence. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const day = {
  ...meta(34, 6, 'b1', L('Week 34 review: the two wardrobes', 'Ôn tập tuần 34: hai tủ trang phục')),
  prerequisites: ['fr-b1-w34-d05'],
  outcomes: [
    { id: 'o-w34-grammar', ...L('Choose the right register with confidence: pronouns, words, greetings, closings.', 'Chọn đúng mức trang trọng một cách tự tin: đại từ, từ ngữ, lời chào, lời kết.') },
    { id: 'o-w34-skills', ...L('Write a five-floor formal email and switch registers in speech.', 'Viết email trang trọng năm tầng và chuyển mức trang trọng khi nói.') },
  ],
  vocabulary: [],
  activities: [
    {
      id: 'w34d06-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 10, 60: 13 }, outcomes: ['o-w34-grammar'],
      title: L('Grammar summary: one life, two outfits', 'Tổng kết ngữ pháp: một cuộc sống, hai bộ trang phục'),
      grammarTopic: { id: 'g-w34-review', level: 'b1', title: L('Week 34 summary: the register system', 'Tổng kết tuần 34: hệ thống mức trang trọng') },
      steps: [
        info('w34d06-g-i1', L('The whole wardrobe on one card', 'Cả tủ trang phục trên một tấm thẻ'), [
          { t: 'table', head: [L('Situation', 'Tình huống'), L('Informal', 'Thân mật'), L('Formal', 'Trang trọng')], rows: [
            [L('hello (words)', 'chào (lời)'), 'Salut !', 'Bonjour madame / monsieur.'],
            [L('hello (body)', 'chào (cử chỉ)'), 'la bise', 'serrer la main'],
            [L('asking', 'đề nghị'), 'Tu peux… ?', 'Est-ce que vous pourriez… ? / Je voudrais…'],
            [L('work words', 'từ công việc'), 'le boulot', 'le travail, le poste, l’emploi'],
            [L('email closing', 'kết email'), 'Bises / À plus !', 'Cordialement, (grand costume : Je vous prie d’agréer…)']] },
          { t: 'p', text: L('And the five floors of the formal email: Objet → Madame, / Monsieur, → the body (why, ask, thank — vous throughout) → Cordialement, → the signature. The gift of tu travels downwards or sideways, never upwards — and at the oral, vous from the first word to the last.', 'Và năm tầng của email trang trọng: Objet → Madame, / Monsieur, → phần thân (lý do, đề nghị, cảm ơn — vous từ đầu đến cuối) → Cordialement, → chữ ký. Món quà tu đi xuống hoặc đi ngang, không bao giờ đi ngược lên — và ở bài thi nói, vous từ từ đầu tiên đến từ cuối cùng.') },
        ]),
        mcq('w34d06-g-e1', 'grammar', 'register', L('« J’ai trouvé un nouveau boulot ! » — à qui ?', '« J’ai trouvé un nouveau boulot ! » — nói với ai?'), ['À un ami', 'À l’examinateur', 'Dans une lettre de motivation'], 0, L('boulot is jeans vocabulary.', 'boulot là từ vựng quần jean.')),
        mcq('w34d06-g-e2', 'grammar', 'register', L('The formal version of « Tu peux m’aider ? »:', 'Phiên bản trang trọng của « Tu peux m’aider ? »:'), ['Aide-moi !', 'Est-ce que vous pouvez m’aider, s’il vous plaît ?', 'T’as deux minutes ?'], 1, L('vous + the full question + s’il vous plaît.', 'vous + câu hỏi đầy đủ + s’il vous plaît.')),
        text('w34d06-g-e3', 'grammar', 'register', L('Complete the work email closing: « Je vous remercie de votre réponse. ___, Linh Nguyen »', 'Hoàn thành lời kết email công việc: « Je vous remercie de votre réponse. ___, Linh Nguyen »'), ['Cordialement'], L('The everyday professional closing.', 'Lời kết công sở thường ngày.'), { frame: 'Je vous remercie de votre réponse. ___, Linh Nguyen' }),
        mcq('w34d06-g-e4', 'grammar', 'register', L('Un nouveau collègue de ton âge arrive. Qui peut proposer le tutoiement ?', 'Một đồng nghiệp mới cùng tuổi đến. Ai có thể đề nghị xưng tu?'), ['Vous deux — c’est entre collègues du même âge', 'Seulement le plus grand', 'Personne avant un an'], 0, L('Sideways is fine; upwards never.', 'Đi ngang thì được; đi ngược lên thì không bao giờ.'), { optionsVi: ['Cả hai người — giữa đồng nghiệp cùng tuổi', 'Chỉ người cao hơn', 'Không ai trước một năm'] }),
        order('w34d06-g-e5', 'grammar', 'correspondence', L('Order the email floors, top to bottom.', 'Sắp xếp các tầng email, trên xuống dưới.'),
          ['Objet', 'Monsieur', 'la demande', 'Cordialement', 'la signature'], L('Subject → greeting → body → closing → name.', 'Tiêu đề → lời chào → thân → lời kết → tên.'), ['la signature', 'Monsieur', 'Objet', 'Cordialement', 'la demande']),
        mcq('w34d06-g-e6', 'grammar', 'register', L('Which mix is a register MISTAKE?', 'Cách trộn nào là LỖI mức trang trọng?'), ['Madame, … je voudrais… Cordialement', 'Salut Hugo ! Tu viens ? Bises', 'Madame, … salut, à plus !'], 2, L('One letter, one outfit — never both.', 'Một lá thư, một bộ trang phục — không bao giờ cả hai.')),
      ],
    },
    {
      id: 'w34d06-listen', type: 'listening', skill: 'listening', minutes: { 45: 9, 60: 12 }, outcomes: ['o-w34-skills'],
      title: L('Listening check: Saturday at the café', 'Kiểm tra nghe: thứ bảy ở quán cà phê'),
      steps: [
        { id: 'w34d06-l-d1', kind: 'dialogue', heading: L('Entre l’écrit et l’oral', 'Giữa bài thi viết và bài thi nói'), context: L('Saturday 19 June, at the café. The written exam is behind them, the orals start Monday — and Lyon prepares the fête de la musique.', 'Thứ bảy, ngày 19 tháng sáu, ở quán cà phê. Bài thi viết đã ở sau lưng, thứ hai bắt đầu thi nói — và Lyon chuẩn bị cho fête de la musique.'), lines: [
          { sp: 'Karim', fr: 'Alors, les champions de l’écrit ! Un café formel ou un café familier ? — Les deux, chef !', en: 'So, champions of the written exam! A formal coffee or an informal coffee? — Both, chef!', vi: 'Nào, các nhà vô địch bài thi viết! Một ly cà phê trang trọng hay thân mật? — Cả hai, thưa sếp!' },
          { sp: 'Linh', fr: 'Cette semaine, j’ai tout fait : une demande de congé en costume formel pour Mme Petit, et cent messages en jean pour vous. Ma main change de registre toute seule maintenant !', en: 'This week I did everything: a leave request in a formal suit for Mme Petit, and a hundred messages in jeans for you. My hand changes register by itself now!', vi: 'Tuần này em đã làm đủ cả: một lá thư xin nghỉ phép mặc lễ phục cho bà Petit, và một trăm tin nhắn mặc quần jean cho mọi người. Bàn tay em giờ tự đổi mức trang trọng!' },
          { sp: 'Minh', fr: 'Et lundi, l’oral. Il faut que je sois en vous du premier au dernier mot. Bonjour madame… merci monsieur… Je répète devant mon miroir — mon miroir me vouvoie aussi !', en: 'And Monday, the oral. I must be in vous from the first word to the last. Bonjour madame… merci monsieur… I practise in front of my mirror — my mirror says vous to me too!', vi: 'Và thứ hai là thi nói. Em phải ở trong vous từ từ đầu đến từ cuối. Bonjour madame… merci monsieur… Em tập trước gương — cái gương cũng xưng vous với em!' },
          { sp: 'Linh', fr: 'Et j’ai une bonne nouvelle formelle : Mme Petit a écrit à Camille — le bureau l’embauche pour juillet ! Ma remplaçante arrive lundi 28, et c’est moi qui lui apprendrai tout.', en: 'And I have a formal piece of good news: Mme Petit wrote to Camille — the office is hiring her for July! My replacement arrives Monday the 28th, and I am the one who will teach her everything.', vi: 'Và em có một tin vui trang trọng: bà Petit đã viết thư cho Camille — văn phòng tuyển cô ấy cho tháng bảy! Người thay em đến thứ hai ngày 28, và chính em sẽ chỉ việc cho cô ấy.' },
          { sp: 'Karim', fr: 'Et moi, une nouvelle familière : lundi soir, c’est la fête de la musique ! Toute la ville chante — et à 21 h, place du marché, on écoute les trois histoires du concours — et deux sont de notre table ! Mais d’abord, vos oraux !', en: 'And me, an informal piece of news: Monday evening is the fête de la musique! The whole town sings — and at 9 p.m., place du marché, we listen to the contest’s three stories — and two are from our table! But first, your orals!', vi: 'Còn tôi có một tin thân mật: tối thứ hai là fête de la musique! Cả thành phố ca hát — và lúc 21 giờ, ở place du marché, chúng ta nghe ba câu chuyện của cuộc thi — và hai trong số đó là của bàn chúng ta! Nhưng trước hết là bài thi nói của các bạn!' }],
          glossary: [['le miroir', L('the mirror', 'cái gương')], ['le remplaçant / la remplaçante', L('the replacement (person)', 'người thay thế')]] },
        mcq('w34d06-l-q1', 'listening', 'register', L('What did Linh write in each register this week?', 'Tuần này Linh đã viết gì ở mỗi mức trang trọng?'), ['A formal leave request and informal messages', 'Two formal letters', 'Nothing'], 0, L('la demande de congé en costume, les messages en jean.', 'thư xin nghỉ phép mặc lễ phục, tin nhắn mặc quần jean.'), { optionsVi: ['Một thư xin nghỉ phép trang trọng và các tin nhắn thân mật', 'Hai lá thư trang trọng', 'Không gì cả'] }),
        mcq('w34d06-l-q2', 'listening', 'work', L('What is the formal good news?', 'Tin vui trang trọng là gì?'), ['Karim sells the café', 'The oral is cancelled', 'The office hires Camille for July'], 2, L('le bureau l’embauche pour juillet — Linh’s replacement.', 'văn phòng tuyển cô ấy cho tháng bảy — người thay Linh.'), { optionsVi: ['Karim bán quán cà phê', 'Bài thi nói bị hủy', 'Văn phòng tuyển Camille cho tháng bảy'] }),
        mcq('w34d06-l-q3', 'listening', 'exams', L('What begins Monday — twice?', 'Thứ hai có gì bắt đầu — hai việc?'), ['The orals, and in the evening the fête de la musique', 'The written exam and a trip', 'Nothing'], 0, L('les oraux le jour, la fête de la musique le soir.', 'thi nói ban ngày, fête de la musique buổi tối.'), { optionsVi: ['Thi nói, và buổi tối là fête de la musique', 'Thi viết và một chuyến đi', 'Không gì cả'] }),
        dictation('w34d06-l-dict1', 'À l’oral, il faut que je sois en vous du premier au dernier mot.', L('Minh’s Monday rule.', 'Quy tắc ngày thứ hai của Minh.')),
      ],
    },
    {
      id: 'w34d06-read', type: 'reading', skill: 'reading', minutes: { 45: 8, 60: 10 }, outcomes: ['o-w34-skills'],
      title: L('Reading check: Mme Petit’s answer', 'Kiểm tra đọc: thư trả lời của bà Petit'),
      steps: [
        { id: 'w34d06-r-text', kind: 'reading', heading: L('Objet : RE : demande de congé — accord', 'Objet : RE : xin nghỉ phép — đồng ý'), words: 92, origin: 'original',
          intro: L('Mme Petit replies to Thursday’s request — a model formal YES, five floors again.', 'Bà Petit trả lời lá thư hôm thứ năm — một lời ĐỒNG Ý trang trọng mẫu mực, lại đủ năm tầng.'),
          paras: [
            'Madame,',
            'J’ai bien reçu votre demande de congé du lundi 5 juillet au vendredi 6 août, et j’ai le plaisir de vous donner mon accord.',
            'Je vous remercie pour votre organisation : la liste de vos dossiers est très claire, et Mme Roche commencera le lundi 28 juin, comme vous le proposez. Vous lui apprendrez le téléphone et les e-mails pendant cette semaine.',
            'Votre travail de cette année est sérieux et vos messages sont les plus clairs du bureau. Bon voyage, et embrassez votre famille à Hanoï — vous l’avez mérité.',
            'Cordialement,',
            'A. Petit'],
          annotations: {
            'a-accord': { fr: 'l’accord', en: 'the agreement, the yes', vi: 'sự đồng ý', note: null },
            'a-meriter': { fr: 'mériter', en: 'to deserve', vi: 'xứng đáng', note: null } } },
        mcq('w34d06-r-q1', 'reading', 'correspondence', L('Mme Petit’s answer to the leave request:', 'Câu trả lời của bà Petit cho thư xin nghỉ phép:'), ['Yes — with her agreement', 'No', 'Maybe in August'], 0, L('j’ai le plaisir de vous donner mon accord.', 'tôi vui mừng đồng ý.'), { optionsVi: ['Đồng ý — với sự chấp thuận', 'Từ chối', 'Có thể vào tháng tám'] }),
        mcq('w34d06-r-q2', 'reading', 'work', L('What happens the week of 28 June?', 'Tuần của ngày 28 tháng sáu có gì?'), ['Linh flies to Hanoi', 'The office closes', 'Linh trains Mme Roche on the phone and emails'], 2, L('vous lui apprendrez le téléphone et les e-mails.', 'chị sẽ chỉ cho cô ấy điện thoại và email.'), { optionsVi: ['Linh bay về Hà Nội', 'Văn phòng đóng cửa', 'Linh chỉ việc điện thoại và email cho cô Roche'] }),
        mcq('w34d06-r-q3', 'reading', 'register', L('The email stays formal even though the news is warm. How?', 'Email vẫn trang trọng dù tin tức ấm áp. Bằng cách nào?'), ['vous throughout, Madame, Cordialement', 'With tu and bises', 'With no greeting'], 0, L('Warm content, formal outfit — very French at work.', 'Nội dung ấm áp, trang phục trang trọng — rất Pháp nơi công sở.'), { optionsVi: ['vous từ đầu đến cuối, Madame, Cordialement', 'Với tu và bises', 'Không có lời chào'] }),
      ],
    },
    {
      id: 'w34d06-produce', type: 'production', skill: 'writing', minutes: { 45: 10, 60: 14 }, outcomes: ['o-w34-skills'],
      title: L('Writing and speaking check', 'Kiểm tra viết và nói'),
      steps: [
        { id: 'w34d06-w1', kind: 'write', skill: 'writing',
          prompt: L('Week in review, both outfits (50–70 words): two sentences to a friend about your week (informal), then a two-sentence formal note to your teacher asking one question about the oral — five floors not needed, but vous, one je voudrais, and a closing.', 'Tuần nhìn lại, cả hai bộ trang phục (50–70 từ): hai câu cho một người bạn về tuần của bạn (thân mật), rồi một ghi chú trang trọng hai câu gửi giáo viên hỏi một điều về bài thi nói — không cần đủ năm tầng, nhưng phải có vous, một je voudrais, và lời kết.'),
          model: 'Salut ! Quelle semaine — l’écrit mercredi, les glaces au parc après, et maintenant je parle à mon miroir en vous. — Madame, je voudrais vous poser une question : à l’oral, est-ce que nous pouvons demander de répéter la question ? Je vous remercie. Cordialement, Minh Tran',
          hints: [{ re: "(?<![a-zà-ÿœ])salut(?![a-zà-ÿœ])", label: L('The informal half.', 'Nửa thân mật.'), miss: L('Start informal: Salut !…', 'Bắt đầu thân mật: Salut !…') },
            { re: "(?<![a-zà-ÿœ])je voudrais(?![a-zà-ÿœ])", label: L('The formal request.', 'Lời đề nghị trang trọng.'), miss: L('Ask formally: je voudrais…', 'Hỏi trang trọng: je voudrais…') },
            { re: "(?<![a-zà-ÿœ])(cordialement|je vous remercie)(?![a-zà-ÿœ])", label: L('The formal close.', 'Lời kết trang trọng.'), miss: L('Close formally: je vous remercie… Cordialement.', 'Kết trang trọng: je vous remercie… Cordialement.') }],
          checklist: [L('Two registers, clearly separated.', 'Hai mức trang trọng, tách bạch rõ.'), L('vous in the formal note.', 'vous trong ghi chú trang trọng.'), L('50–70 words.', '50–70 từ.')] },
        { id: 'w34d06-s1', kind: 'speak', skill: 'speaking',
          prompt: L('Speaking check: your oral starts in ten seconds. Say your entrance aloud — greeting, thanks, one sentence about yourself — then the exit line.', 'Kiểm tra nói: bài thi nói của bạn bắt đầu sau mười giây. Nói to phần nhập cuộc — lời chào, cảm ơn, một câu về bản thân — rồi câu chào ra về.'),
          question: 'Entrez, je vous en prie. Asseyez-vous.', reference: 'Bonjour, madame. Merci beaucoup. Je m’appelle Linh, j’étudie le français depuis neuf mois et je travaille dans un bureau à Lyon. … Merci beaucoup pour votre temps, madame. Bonne journée !' },
        { id: 'w34d06-s2', kind: 'speak', skill: 'speaking', optional45: true,
          prompt: L('Say the same news twice: you got your July leave — once to a friend, once to a colleague you say vous to.', 'Nói cùng một tin hai lần: bạn được nghỉ phép tháng bảy — một lần với bạn thân, một lần với đồng nghiệp mà bạn xưng vous.'),
          question: 'Alors, ce congé de juillet ?', reference: 'Version amis : C’est bon, j’ai mon congé ! Hanoï, me voilà ! — Version bureau : Bonjour, madame. Mme Petit a donné son accord pour mon congé de juillet. Je préparerai tout avant mon départ, bien sûr.' },
      ],
    },
    {
      id: 'w34d06-check', type: 'consolidation', skill: 'review', minutes: { 45: 8, 60: 11 }, outcomes: ['o-w34-grammar', 'o-w34-skills'],
      title: L('Weekly check: 10 questions', 'Kiểm tra tuần: 10 câu hỏi'),
      steps: [
        info('w34d06-c-i1', L('Before you start', 'Trước khi bắt đầu'), [
          { t: 'p', text: L('Ten questions on register and correspondence. This is a self-check to guide your revision — not a scored test, a certificate or a DELF result.', 'Mười câu hỏi về mức trang trọng và thư tín. Đây là bài tự kiểm tra để định hướng ôn tập — không phải bài thi có điểm, chứng chỉ hay kết quả DELF.') },
        ]),
        mcq('w34d06-c1', 'grammar', 'register', L('1. À l’examinateur, on dit…', '1. Với giám khảo, ta xưng…'), ['tu', 'vous', 'tu après cinq minutes'], 1, L('vous, from the first word to the last.', 'vous, từ từ đầu đến từ cuối.')),
        mcq('w34d06-c2', 'vocabulary', 'register', L('2. Le mot familier pour « le travail » :', '2. Từ thân mật cho « le travail »:'), ['le poste', 'le boulot', 'l’emploi'], 1, L('le boulot — friends only.', 'le boulot — chỉ với bạn bè.')),
        mcq('w34d06-c3', 'grammar', 'correspondence', L('3. La première ligne d’un e-mail formel :', '3. Dòng đầu của một email trang trọng:'), ['Objet : …', 'Cordialement,', 'Salut !'], 0, L('Floor 1: the subject line.', 'Tầng 1: dòng tiêu đề.')),
        mcq('w34d06-c4', 'grammar', 'correspondence', L('4. Après « Monsieur, » on écrit…', '4. Sau « Monsieur, » ta viết…'), ['son nom de famille', 'la demande — le corps de la lettre', 'sa propre signature'], 1, L('The greeting stands alone; then the body.', 'Lời chào đứng một mình; rồi đến phần thân.'), { optionsVi: ['họ của ông ấy', 'lời đề nghị — phần thân của thư', 'chữ ký của chính mình'] }),
        mcq('w34d06-c5', 'grammar', 'register', L('5. « Je veux un congé » au chef — on corrige en :', '5. « Je veux un congé » với sếp — sửa thành:'), ['Je voudrais vous demander un congé.', 'Donnez-moi un congé.', 'Un congé, vite !'], 0, L('The conditional dresses the request.', 'Thức điều kiện khoác áo cho lời đề nghị.')),
        mcq('w34d06-c6', 'vocabulary', 'work', L('6. Avant d’embaucher, l’entreprise organise…', '6. Trước khi tuyển, công ty tổ chức…'), ['une fête', 'un congé', 'un entretien'], 2, L('un entretien — the formal conversation.', 'un entretien — cuộc trò chuyện trang trọng.')),
        mcq('w34d06-c7', 'grammar', 'register', L('7. Qui offre le tu au bureau ?', '7. Ai trao tặng tu ở văn phòng?'), ['Le nouveau stagiaire au chef', 'Le chef, ou des collègues du même âge entre eux', 'Tout le monde, tout de suite'], 1, L('Downwards or sideways, never upwards.', 'Đi xuống hoặc đi ngang, không bao giờ đi ngược lên.'), { optionsVi: ['Thực tập sinh mới với sếp', 'Sếp, hoặc đồng nghiệp cùng tuổi với nhau', 'Mọi người, ngay lập tức'] }),
        mcq('w34d06-c8', 'pronunciation', 'register', L('8. « Monsieur » se prononce…', '8. « Monsieur » được phát âm…'), ['[mɔ̃.sjœʁ]', '[mə.sjø]'], 1, L('[mə.sjø] — no on, no final r.', '[mə.sjø] — không có on, không có r cuối.')),
        mcq('w34d06-c9', 'vocabulary', 'correspondence', L('9. Mon CV est…', '9. CV của tôi ở…'), ['en formule', 'en pièce jointe', 'en salutation'], 1, L('en pièce jointe — attached.', 'en pièce jointe — đính kèm.')),
        mcq('w34d06-c10', 'grammar', 'register', L('10. Which sentence could END an oral exam?', '10. Câu nào có thể KẾT THÚC bài thi nói?'), ['Salut, à plus !', 'Merci beaucoup, madame. Bonne journée.', 'Ciao ciao !'], 1, L('Formal to the last word.', 'Trang trọng đến từ cuối cùng.'), { optionsVi: ['Salut, à plus !', 'Merci beaucoup, madame. Bonne journée.', 'Ciao ciao !'] }),
      ],
    },
  ],
};

day.provenance.created = '2026-12-01';

day.provenance.created = '2026-12-01';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-12-01', by: 'Claude (AI acting as French teacher) + automated QA', notes: "Canon logic fix: the office news (Camille hired) moved from Yuki to Linh — only Linh has the office connection; jumeau (untaught) rewritten; capitaine, doigt and profiter (untaught) replaced with chef, main and a bon-voyage line; Karim's fête-de-la-musique line names the canon facts exactly (Monday 21 June, 21 h, place du marché, three stories, two from their table). The 10-item check covers register choice, the five floors and the pronunciation trap." };

require('./_culture')(day);
module.exports = day;
