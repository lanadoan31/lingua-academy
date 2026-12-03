// Week 34 · Day 5 — Speaking: register in person — greetings, the tu offer, the mock oral. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-serrer', fr: 'serrer (la main)', pos: 'verb', ipa: 'se.ʁe', en: 'to shake (hands); to squeeze', vi: 'bắt (tay); siết',
    ex: { fr: 'Au travail, on serre la main ; entre amis, on fait la bise.', en: 'At work you shake hands; between friends you kiss cheeks.', vi: 'Ở nơi làm việc, người ta bắt tay; giữa bạn bè thì hôn má chào.' }, note: null },
  { id: 'v-respect', fr: 'respect', pos: 'noun', gender: 'm', article: 'le', plural: 'respects', ipa: 'ʁɛs.pɛ', en: 'respect', vi: 'sự tôn trọng',
    ex: { fr: 'Le vous n’est pas froid — c’est une forme de respect.', en: 'Vous is not cold — it is a form of respect.', vi: 'Vous không lạnh lùng — đó là một hình thức tôn trọng.' }, note: L('The noun of respecter (week 25). The final c and t are silent: [ʁɛs.pɛ].', 'Danh từ của respecter (tuần 25). Hai chữ c và t cuối đều câm: [ʁɛs.pɛ].') },
];

const day = {
  ...meta(34, 5, 'b1', L('Speaking: the right hello', 'Nói: lời chào đúng')),
  prerequisites: ['fr-b1-w34-d04'],
  outcomes: [
    { id: 'o-greet-register', ...L('Greet correctly in person: la bise or the handshake, salut or bonjour madame — and accept the gift of tu.', 'Chào đúng khi gặp mặt: hôn má hay bắt tay, salut hay bonjour madame — và đón nhận món quà tu.') },
    { id: 'o-mock-oral', ...L('Open and close an oral exam conversation in full formal register.', 'Mở đầu và kết thúc cuộc hội thoại thi nói trong mức trang trọng đầy đủ.') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w34d05-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 4, 60: 6 }, outcomes: ['o-greet-register'],
      title: L('New words: hands and hearts', 'Từ mới: bàn tay và trái tim'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w34d05-v-match', 'vocabulary', 'register', L('Match each phrase with its world.', 'Nối mỗi cụm với thế giới của nó.'),
          [['serrer la main', L('work, first meetings', 'công việc, lần gặp đầu')], ['faire la bise', L('friends and family', 'bạn bè và gia đình')],
           ['le respect', L('what vous expresses', 'điều mà vous thể hiện')], ['le tutoiement offert', L('the gift of tu', 'món quà tu')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w34d05-v-e1', 'vocabulary', 'register', L('Premier entretien : on…', 'Buổi phỏng vấn đầu tiên: người ta…'), ['fait la bise', 'serre la main', 'dit coucou'], 1, L('The handshake — the formal hello of the hands.', 'Bắt tay — lời chào trang trọng của đôi bàn tay.')),
      ],
    },
    {
      id: 'w34d05-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 8, 60: 11 }, outcomes: ['o-greet-register'],
      title: L('Grammar for interaction: hello, body and words together', 'Ngữ pháp để giao tiếp: lời chào, cơ thể và từ ngữ cùng nhau'),
      grammarTopic: { id: 'g-greeting-register', level: 'b1', title: L('Greetings by register; accepting tu', 'Lời chào theo mức trang trọng; đón nhận tu') },
      steps: [
        info('w34d05-g-i1', L('Three hellos, three worlds', 'Ba lời chào, ba thế giới'), [
          { t: 'table', head: [L('World', 'Thế giới'), L('Body', 'Cơ thể'), L('Words', 'Từ ngữ')], rows: [
            [L('friends', 'bạn bè'), 'la bise', 'Salut ! Ça va ?'],
            [L('work, strangers', 'công việc, người lạ'), 'serrer la main', 'Bonjour madame. / Bonjour monsieur.'],
            [L('the oral exam', 'bài thi nói'), L('a smile, no hands needed', 'một nụ cười, không cần bắt tay'), 'Bonjour madame. Merci. (et vous, toujours)']] },
          { t: 'p', text: L('When someone offers « On se tutoie ? », the music of the answer is: accept warmly, switch at once. « Avec plaisir ! Alors, tu… » Switching back to vous afterwards would be cold. If YOU want to offer it to a colleague of your own age: « On peut se tutoyer, si tu veux ? » — but never offer it upwards to the boss.', 'Khi ai đó đề nghị « On se tutoie ? », giai điệu của câu trả lời là: nhận lời ấm áp, chuyển ngay lập tức. « Avec plaisir ! Alors, tu… » Quay lại vous sau đó sẽ rất lạnh lùng. Nếu BẠN muốn đề nghị với đồng nghiệp cùng tuổi: « On peut se tutoyer, si tu veux ? » — nhưng không bao giờ đề nghị ngược lên với sếp.') },
          { t: 'mistakes', rows: [
            ['(au chef) On se tutoie ?', '(attendre l’offre du chef)', L('The gift of tu travels downwards or sideways, never upwards.', 'Món quà tu đi xuống hoặc đi ngang, không bao giờ đi ngược lên.')],
            ['Salut, monsieur !', 'Bonjour, monsieur.', L('salut belongs to the tu world; monsieur and madame call for bonjour.', 'salut thuộc thế giới tu; monsieur và madame đi với bonjour.')]] },
        ]),
        mcq('w34d05-g-e1', 'grammar', 'register', L('Un collègue de ton âge propose : « On se tutoie ? » Tu réponds :', 'Một đồng nghiệp cùng tuổi đề nghị: « On se tutoie ? » Bạn trả lời:'), ['« Non. »', '« Avec plaisir ! Alors, tu travailles ici depuis quand ? »', '« Peut-être, madame. »'], 1, L('Accept warmly and switch at once.', 'Nhận lời ấm áp và chuyển ngay.')),
        mcq('w34d05-g-e2', 'grammar', 'register', L('À l’oral, on serre la main de l’examinateur ?', 'Ở bài thi nói, có bắt tay giám khảo không?'), ['Toujours', 'On fait la bise', 'Un sourire et « bonjour madame/monsieur » suffisent'], 2, L('A smile and the formal hello — simple and right.', 'Một nụ cười và lời chào trang trọng — đơn giản và đúng.'), { optionsVi: ['Luôn luôn', 'Hôn má chào', 'Một nụ cười và « bonjour madame/monsieur » là đủ'] }),
        text('w34d05-g-e3', 'grammar', 'register', L('Complete the offer to a same-age colleague: « On peut se ___, si tu veux ? »', 'Hoàn thành lời đề nghị với đồng nghiệp cùng tuổi: « On peut se ___, si tu veux ? »'), ['tutoyer'], L('tutoyer — offering the friendly pronoun.', 'tutoyer — trao tặng đại từ thân mật.'), { frame: 'On peut se ___, si tu veux ?' }),
      ],
    },
    {
      id: 'w34d05-pron', type: 'pronunciation', skill: 'pronunciation', minutes: { 45: 7, 60: 9 }, outcomes: ['o-greet-register'],
      title: L('Pronunciation: monsieur, the trickiest hello', 'Phát âm: monsieur, lời chào khó nhất'),
      steps: [
        info('w34d05-p-i1', L('Say what is written? Not here!', 'Đọc như viết? Không phải ở đây!'), [
          { t: 'p', text: L('Three formal words refuse their spelling. Say each three times: monsieur [mə.sjø] — no on, no r! · messieurs [me.sjø] · madame [ma.dam], plural mesdames [me.dam]. Then the full openings: « Bonjour monsieur » [bɔ̃.ʒuʁ mə.sjø] · « Merci beaucoup, madame ».', 'Ba từ trang trọng từ chối cách viết của chúng. Đọc mỗi từ ba lần: monsieur [mə.sjø] — không có on, không có r! · messieurs [me.sjø] · madame [ma.dam], số nhiều mesdames [me.dam]. Rồi các câu mở đầu đầy đủ: « Bonjour monsieur » [bɔ̃.ʒuʁ mə.sjø] · « Merci beaucoup, madame ».') },
        ]),
        mcq('w34d05-p-e1', 'pronunciation', 'register', L('« Monsieur » sounds like…', '« Monsieur » nghe như…'), ['[mɔ̃.sjœʁ]', '[mə.sjø]', '[mon.si.œʁ]'], 1, L('[mə.sjø] — the on and the final r are silent.', '[mə.sjø] — âm on và r cuối đều câm.')),
        mcq('w34d05-p-e2', 'pronunciation', 'register', L('Listen. Who is greeted?', 'Nghe. Ai được chào?'), ['One man', 'Several men', 'One woman'], 1, L('messieurs [me.sjø] — the plural.', 'messieurs [me.sjø] — số nhiều.'), { audio: 'Bonjour messieurs, merci d’être venus.', optionsVi: ['Một người đàn ông', 'Nhiều người đàn ông', 'Một người phụ nữ'] }),
        dictation('w34d05-p-dict1', 'Bonjour monsieur, merci beaucoup pour votre temps.', L('The oral’s first and last sentence, almost.', 'Gần như là câu đầu và câu cuối của bài thi nói.')),
      ],
    },
    {
      id: 'w34d05-speak', type: 'speaking', skill: 'speaking', minutes: { 45: 20, 60: 26 }, outcomes: ['o-mock-oral', 'o-greet-register'],
      title: L('Speaking: the mock oral at the café', 'Nói: buổi thi nói thử ở quán cà phê'),
      steps: [
        { id: 'w34d05-l-d1', kind: 'dialogue', heading: L('Monsieur l’examinateur Bastien', 'Ngài giám khảo Bastien'), context: L('Friday 18 June, at the café. The orals start Monday, so Bastien plays examiner — with Karim’s most serious apron as a costume.', 'Thứ sáu, ngày 18 tháng sáu, ở quán cà phê. Thứ hai bắt đầu thi nói, nên Bastien đóng vai giám khảo — với chiếc tạp dề nghiêm túc nhất của Karim làm trang phục.'), lines: [
          { sp: 'Bastien', fr: 'Mesdames, messieurs, bonsoir. Ce soir, je ne suis pas Bastien : je suis Monsieur l’Examinateur. Yuki, entrez, je vous en prie. Asseyez-vous.', en: 'Ladies and gentlemen, good evening. Tonight I am not Bastien: I am Mister Examiner. Yuki, come in, please. Have a seat.', vi: 'Thưa quý bà, quý ông, chào buổi tối. Tối nay tôi không phải Bastien: tôi là Ngài Giám Khảo. Yuki, mời vào. Mời ngồi.' },
          { sp: 'Yuki', fr: 'Bonjour monsieur… euh, bonsoir monsieur ! Merci. Je suis prête pour votre question.', en: 'Good morning sir… er, good evening sir! Thank you. I am ready for your question.', vi: 'Chào buổi sáng… à, chào buổi tối, thưa ông! Cảm ơn ông. Em đã sẵn sàng cho câu hỏi của ông.' },
          { sp: 'Bastien', fr: 'Très bien, madame. Parlez-moi de votre quartier. — Et Yuki parle : la Croix-Rousse, le marché, la médiathèque… trois minutes, vous du début à la fin, pas un seul salut !', en: 'Very well, madam. Tell me about your neighbourhood. — And Yuki speaks: the Croix-Rousse, the market, the library… three minutes, vous from start to finish, not a single salut!', vi: 'Rất tốt, thưa cô. Hãy nói về khu phố của cô. — Và Yuki nói: Croix-Rousse, khu chợ, thư viện… ba phút, vous từ đầu đến cuối, không một tiếng salut nào!' },
          { sp: 'Karim', fr: 'Et à la fin, Yuki, tu dis quoi ?', en: 'And at the end, Yuki, what do you say?', vi: 'Và lúc kết thúc, Yuki, em nói gì?' },
          { sp: 'Yuki', fr: '« Merci beaucoup, monsieur. Bonne soirée. »', en: '“Thank you very much, sir. Have a good evening.”', vi: '« Merci beaucoup, monsieur. Bonne soirée. »' },
          { sp: 'Karim', fr: 'Parfait ! Et après, seulement après, tu peux crier avec tes amis !', en: 'Perfect! And after, only after, you can shout with your friends!', vi: 'Hoàn hảo! Và sau đó, chỉ sau đó thôi, em mới được hét lên với bạn bè!' },
          { sp: 'Linh', fr: 'Mon tour ! Mais Bastien, il y a un grand sourire sous le tablier…', en: 'My turn! But Bastien, there is a big smile under the apron…', vi: 'Đến lượt em! Nhưng Bastien, có một nụ cười rất tươi dưới chiếc tạp dề kìa…' },
          { sp: 'Bastien', fr: 'Silence, madame. Monsieur l’Examinateur n’a jamais de sourire. Bon… presque jamais.', en: 'Silence, madam. Mister Examiner never has a smile. Well… almost never.', vi: 'Im lặng nào, thưa cô. Ngài Giám Khảo không bao giờ có nụ cười. Thôi được… gần như không bao giờ.' }],
          glossary: [['le tablier', L('the apron', 'cái tạp dề')], ['crier', L('to shout', 'hét lên')]] },
        mcq('w34d05-s-q1', 'listening', 'register', L('What does « Monsieur l’Examinateur » Bastien practise with the group?', '« Ngài Giám Khảo » Bastien luyện gì với cả nhóm?'), ['The oral’s formal opening and closing', 'Grammar cards', 'Songs'], 0, L('Enter, vous, speak, thank — the full ceremony.', 'Bước vào, vous, nói, cảm ơn — đủ nghi thức.'), { optionsVi: ['Phần mở đầu và kết thúc trang trọng của bài thi nói', 'Thẻ ngữ pháp', 'Bài hát'] }),
        mcq('w34d05-s-q2', 'listening', 'register', L('Yuki’s exam exit line:', 'Câu chào ra về của Yuki:'), ['Merci beaucoup, monsieur. Bonne soirée.', 'Salut, à plus !', 'Ciao !'], 0, L('Formal to the last word — then the shouting outside.', 'Trang trọng đến từ cuối cùng — rồi mới hét lên bên ngoài.'), { optionsVi: ['Merci beaucoup, monsieur. Bonne soirée.', 'Salut, à plus !', 'Ciao !'] }),
        { id: 'w34d05-s1', kind: 'speak', skill: 'speaking',
          prompt: L('Greet three people aloud, one after the other: your best friend (informal), your boss on Monday morning (formal), the examiner (formal + thanks).', 'Chào to ba người, lần lượt: bạn thân (thân mật), sếp vào sáng thứ hai (trang trọng), giám khảo (trang trọng + cảm ơn).'),
          question: 'Trois bonjours, trois mondes — à toi !', reference: 'Salut ! Ça va, toi ? — Bonjour, madame. Bon week-end ? Le dossier est prêt. — Bonjour, monsieur. Merci de me recevoir. Je suis prêt à commencer.' },
        { id: 'w34d05-s2', kind: 'speak', skill: 'speaking',
          prompt: L('A colleague your age offers: « On se tutoie ? » Accept aloud, switch to tu at once, and ask them one friendly question.', 'Một đồng nghiệp cùng tuổi đề nghị: « On se tutoie ? » Hãy nhận lời, chuyển ngay sang tu, và hỏi họ một câu thân thiện.'),
          question: 'On se tutoie ? C’est plus simple !', reference: 'Avec plaisir ! Alors… tu travailles ici depuis longtemps ? Moi, je suis arrivé en janvier — et franchement, tu vas aimer l’équipe.' },
        { id: 'w34d05-s3', kind: 'speak', skill: 'speaking',
          prompt: L('Your mock oral: enter, greet the examiner, answer « Parlez-moi de votre travail ou de vos études » for thirty seconds, close formally.', 'Bài thi nói thử của bạn: bước vào, chào giám khảo, trả lời « Parlez-moi de votre travail ou de vos études » trong ba mươi giây, kết thúc trang trọng.'),
          question: 'Entrez, je vous en prie. Parlez-moi de votre travail ou de vos études.', reference: 'Bonjour, madame. Merci de me recevoir. J’étudie le français depuis neuf mois, et je travaille aussi dans un bureau. J’y réponds au téléphone et j’écris des e-mails — c’est une expérience dont je suis très content, parce que j’apprends le français formel. Merci beaucoup, madame. Bonne journée.' },
        { id: 'w34d05-s4', kind: 'speak', skill: 'speaking', optional45: true,
          prompt: L('Explain to a friend from home, in French, when the French shake hands and when they kiss cheeks.', 'Giải thích cho một người bạn ở quê nhà, bằng tiếng Pháp, khi nào người Pháp bắt tay và khi nào hôn má chào.'),
          question: 'La bise ou la main — comment ça marche, en France ?', reference: 'C’est simple : au travail et avec les personnes qu’on ne connaît pas, on serre la main. Entre amis et en famille, on fait la bise — une, deux, parfois quatre ! Et si tu ne sais pas ? Un sourire et un bonjour — ça marche partout.' },
      ],
    },
    {
      id: 'w34d05-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 6, 60: 8 }, outcomes: ['o-greet-register'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        mcq('w34d05-c1', 'pronunciation', 'register', L('« Monsieur » se prononce…', '« Monsieur » được phát âm là…'), ['[mə.sjø]', '[mɔ̃.sjœʁ]'], 0, L('[mə.sjø] — spelling is not pronunciation.', '[mə.sjø] — chữ viết không phải là cách đọc.')),
        mcq('w34d05-c2', 'grammar', 'register', L('Qui peut proposer le tutoiement au bureau ?', 'Ai có thể đề nghị xưng tu ở văn phòng?'), ['Le chef, ou un collègue du même âge entre eux', 'Le plus jeune au chef', 'Personne'], 0, L('Downwards or sideways — never upwards.', 'Đi xuống hoặc đi ngang — không bao giờ đi ngược lên.'), { optionsVi: ['Sếp, hoặc các đồng nghiệp cùng tuổi với nhau', 'Người trẻ nhất với sếp', 'Không ai cả'] }),
        mcq('w34d05-c3', 'grammar', 'explaining', L('Review from week 33: Le vous est une forme … tout le monde comprend le sens.', 'Ôn tuần 33: Le vous là một hình thức … mọi người đều hiểu ý nghĩa.'), ['que', 'qui', 'dont'], 2, L('comprendre le sens DE cette forme → dont.', 'hiểu ý nghĩa CỦA hình thức ấy → dont.')),
      ],
    },
  ],
};

day.provenance.created = '2026-12-01';

day.provenance.created = '2026-12-01';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-12-01', by: 'Claude (AI acting as French teacher) + automated QA', notes: "sourire used as a verb (untaught — only the noun is taught) rewritten twice in the Bastien scene; costume reused from a day-1 gloss replaced with the locally glossed tablier; bienvenue (untaught) removed from an audio item; monsieur's pronunciation [mə.sjø] drilled against its spelling. Yuki's « Bonjour monsieur… euh, bonsoir monsieur ! » kept as a sanctioned self-correction: it demonstrates the drilled greeting-register skill (week 26/30 exception); answers rebalanced from 70%." };

require('./_culture')(day);
module.exports = day;
