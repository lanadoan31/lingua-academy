// Week 7 · Day 6 — Week 7 review and check. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const day = {
  ...meta(7, 6, 'a1', L('Week 7 review and check', 'Ôn tập và kiểm tra tuần 7')),
  prerequisites: ['fr-a1-w07-d05'],
  outcomes: [
    { id: 'o-w7-neg', ...L('Make negative sentences with ne… pas and pas de.', 'Đặt câu phủ định với ne… pas và pas de.') },
    { id: 'o-w7-questions', ...L('Ask yes/no and open questions in different registers, and answer oui / non / si.', 'Đặt câu hỏi có/không và câu hỏi mở ở các mức độ khác nhau, và trả lời oui / non / si.') },
    { id: 'o-w7-interact', ...L('Understand and take part in short exchanges with questions and refusals.', 'Hiểu và tham gia các trao đổi ngắn có câu hỏi và lời từ chối.') },
  ],
  vocabulary: [],
  activities: [
    {
      id: 'w07d06-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 10, 60: 13 }, outcomes: ['o-w7-neg', 'o-w7-questions'],
      title: L('Review: negation and questions', 'Ôn tập: phủ định và câu hỏi'),
      grammarTopic: { id: 'g-w07-review', level: 'a1', title: L('Week 7 grammar review', 'Ôn tập ngữ pháp tuần 7') },
      steps: [
        info('w07d06-g-sum', L('Week 7 at a glance', 'Tuần 7 tóm tắt'), [
          { t: 'list', items: [
            L('ne + verb + pas (n’ before a vowel). un / une / des → de after a negative verb, except after être. le / la / les stay.', 'ne + động từ + pas (n’ trước nguyên âm). un / une / des → de sau động từ phủ định, trừ sau être. le / la / les giữ nguyên.'),
            L('Yes/no questions: Tu es libre ? / Est-ce que tu es libre ? / Êtes-vous libre ? Answer a negative question with si to disagree.', 'Câu hỏi có/không: Tu es libre ? / Est-ce que tu es libre ? / Êtes-vous libre ? Trả lời câu hỏi phủ định bằng si khi không đồng ý.'),
            L('Question words: où, quand, comment, pourquoi (— parce que), qui, combien; quoi at the end, qu’est-ce que at the start.', 'Từ để hỏi: où, quand, comment, pourquoi (— parce que), qui, combien; quoi ở cuối, qu’est-ce que ở đầu.'),
            L('Spoken French often drops ne (je sais pas); written French keeps it.', 'Tiếng Pháp nói thường bỏ ne (je sais pas); tiếng Pháp viết thì giữ ne.')] },
        ]),
        text('w07d06-g-e1', 'grammar', 'negation', L('Make it negative: Il parle chinois. → Il ___ chinois.', 'Chuyển sang phủ định: Il parle chinois. → Il ___ chinois.'), ['ne parle pas'], L('ne… pas around the verb.', 'ne… pas bao quanh động từ.'), { frame: 'Il ___ chinois.' }),
        mcq('w07d06-g-e2', 'grammar', 'negation', L('J’ai des frères. → Je n’ai pas … frères.', 'J’ai des frères. → Je n’ai pas … frères.'), ['des', 'de', 'les'], 1, L('des → de after a negative verb.', 'des → de sau động từ phủ định.')),
        mcq('w07d06-g-e3', 'grammar', 'negation', L('Choose the correct sentence.', 'Chọn câu đúng.'), ['Elle n’aime pas le thé.', 'Elle ne aime pas le thé.', 'Elle n’aime le thé pas.'], 0, L('n’ before a vowel; pas after the verb.', 'n’ trước nguyên âm; pas sau động từ.')),
        mcq('w07d06-g-e4', 'grammar', 'questions', L('“Tu n’aimes pas le chocolat ?” You love it. You answer:', '“Tu n’aimes pas le chocolat ?” Bạn rất thích. Bạn trả lời:'), ['Oui, j’adore le chocolat.', 'Si, j’adore le chocolat !', 'Non, j’adore le chocolat.'], 1, L('Contradicting a negative question: si.', 'Phản bác câu hỏi phủ định: si.')),
        text('w07d06-g-e5', 'grammar', 'questions', L('Make a question: Il habite ici. → ___ il habite ici ?', 'Đặt câu hỏi: Il habite ici. → ___ il habite ici ?'), ['Est-ce qu’'], L('Est-ce qu’ before il.', 'Est-ce qu’ trước il.'), { frame: '___ il habite ici ?' }),
        mcq('w07d06-g-e6', 'grammar', 'question-words', L('… est-ce que tu n’es pas libre ? — Parce que je travaille.', '… est-ce que tu n’es pas libre ? — Parce que je travaille.'), ['Quand', 'Pourquoi', 'Où'], 1, L('Answer with parce que → pourquoi.', 'Trả lời bằng parce que → pourquoi.')),
        text('w07d06-g-e7', 'grammar', 'questions', L('Formal: ___-vous un cours le soir ? (avoir)', 'Trang trọng: ___-vous un cours le soir ? (avoir)'), ['Avez'], L('Avez-vous… ?', 'Avez-vous… ?'), { frame: '___-vous un cours le soir ?' }),
        mcq('w07d06-g-e8', 'grammar', 'question-words', L('Which question is correct?', 'Câu hỏi nào đúng?'), ['Qu’est-ce que tu fais ?', 'Quoi tu fais ?'], 0, L('qu’est-ce que at the start; quoi only at the end.', 'qu’est-ce que ở đầu; quoi chỉ ở cuối.')),
      ],
    },
    {
      id: 'w07d06-listen', type: 'listening', skill: 'listening', minutes: { 45: 8, 60: 11 }, outcomes: ['o-w7-interact'],
      title: L('Listening check', 'Kiểm tra nghe'),
      steps: [
        { id: 'w07d06-l-d1', kind: 'dialogue', heading: L('Is the room still free?', 'Phòng vẫn còn trống chứ?'), context: L('Mei phones the flat-share about the free room. Paul answers.', 'Mei gọi điện đến căn hộ ở ghép hỏi về phòng trống. Paul nghe máy.'), lines: [
          { sp: 'Mei', fr: 'Bonjour, c’est Mei. Est-ce que la chambre est toujours libre ?', en: 'Hello, it’s Mei. Is the room still free?', vi: 'Chào anh, em là Mei. Phòng vẫn còn trống chứ ạ?' },
          { sp: 'Paul', fr: 'Oui, elle est toujours libre !', en: 'Yes, it’s still free!', vi: 'Ừ, vẫn còn trống!' },
          { sp: 'Mei', fr: 'Le loyer, c’est combien ?', en: 'How much is the rent?', vi: 'Tiền thuê bao nhiêu ạ?' },
          { sp: 'Paul', fr: 'Quatre cent cinquante euros par mois.', en: 'Four hundred and fifty euros a month.', vi: 'Bốn trăm năm mươi euro một tháng.' },
          { sp: 'Mei', fr: 'Est-ce qu’il y a une machine à laver ?', en: 'Is there a washing machine?', vi: 'Có máy giặt không ạ?' },
          { sp: 'Paul', fr: 'Non, il n’y a pas de machine, mais il y a une laverie à côté.', en: 'No, there isn’t a machine, but there’s a launderette next door.', vi: 'Không, không có máy giặt, nhưng có tiệm giặt ngay bên cạnh.' },
          { sp: 'Mei', fr: 'D’accord. Je ne sais pas encore… Je téléphone demain !', en: 'OK. I don’t know yet… I’ll phone tomorrow!', vi: 'Vâng. Em chưa quyết định được… Mai em gọi lại nhé!' }],
          glossary: [['le loyer', L('the rent', 'tiền thuê nhà')], ['une machine à laver', L('a washing machine', 'máy giặt')], ['une laverie', L('a launderette', 'tiệm giặt tự động')], ['à côté', L('next door, nearby', 'ngay bên cạnh')]] },
        mcq('w07d06-l-q1', 'listening', 'numbers', L('How much is the rent?', 'Tiền thuê bao nhiêu?'), ['540 € a month', '450 € a month', '415 € a month'], 1, L('Quatre cent cinquante euros par mois.', 'Quatre cent cinquante euros par mois.'), { optionsVi: ['540 € một tháng', '450 € một tháng', '415 € một tháng'] }),
        mcq('w07d06-l-q2', 'listening', 'negation', L('Is there a washing machine in the flat?', 'Trong căn hộ có máy giặt không?'), ['No, but there’s a launderette next door', 'Yes', 'Yes, two'], 0, L('il n’y a pas de machine, mais il y a une laverie à côté.', 'il n’y a pas de machine, mais il y a une laverie à côté.'), { optionsVi: ['Không, nhưng có tiệm giặt bên cạnh', 'Có', 'Có, hai cái'] }),
        mcq('w07d06-l-q3', 'listening', 'negation', L('Does Mei take the room now?', 'Mei có nhận phòng ngay không?'), ['Yes, today', 'No, never', 'She doesn’t know yet; she will phone tomorrow'], 2, L('Je ne sais pas encore… Je téléphone demain !', 'Je ne sais pas encore… Je téléphone demain !'), { optionsVi: ['Có, hôm nay', 'Không bao giờ', 'Cô ấy chưa quyết định; mai cô ấy sẽ gọi lại'] }),
        dictation('w07d06-l-dict1', 'Il n’y a pas de machine à laver.', L('il n’y a pas de: no article une after the negative.', 'il n’y a pas de: không có mạo từ une sau phủ định.')),
      ],
    },
    {
      id: 'w07d06-read', type: 'reading', skill: 'reading', minutes: { 45: 7, 60: 9 }, outcomes: ['o-w7-interact'],
      title: L('Reading check', 'Kiểm tra đọc'),
      steps: [
        { id: 'w07d06-r-text', kind: 'reading', heading: L('Le coin des questions', 'Le coin des questions'), words: 88, origin: 'original',
          paras: [
            'Question de Tuan, Nantes : « Au travail, mes collègues {{disent|a-disent}} “je sais pas” et “c’est pas grave”. Est-ce que c’est correct ? »',
            'Réponse : Bonjour Tuan ! Oui et non. À l’oral, beaucoup de Français ne disent pas “ne”. Ce n’est pas une {{faute|a-faute}} : c’est le français {{familier|a-familier}}.',
            'Mais à l’écrit, et dans une situation {{formelle|a-formel}} — un {{entretien|a-entretien}}, un e-mail à un client —, on dit et on écrit “ne… pas” : “je ne sais pas”, “ce n’est pas grave”.',
            'Alors, écoutez vos collègues… mais {{écrivez|a-ecrivez}} “ne” !'],
          annotations: {
            'a-disent': { fr: 'ils disent (dire)', en: 'they say (from dire, an irregular verb)', vi: 'họ nói (từ dire, động từ bất quy tắc)', note: null },
            'a-faute': { fr: 'une faute', en: 'a mistake', vi: 'một lỗi', note: null },
            'a-entretien': { fr: 'un entretien', en: 'a (job) interview', vi: 'một buổi phỏng vấn', note: null },
            'a-ecrivez': { fr: 'écrivez (écrire)', en: 'write! (an instruction, from écrire)', vi: 'hãy viết! (lời khuyên, từ écrire)', note: null },
            'a-familier': { fr: 'familier / familière', en: 'informal, colloquial', vi: 'thân mật, khẩu ngữ', note: null },
            'a-formel': { fr: 'formel / formelle', en: 'formal', vi: 'trang trọng', note: null } } },
        mcq('w07d06-r-q1', 'reading', 'negation', L('What does Tuan hear at work?', 'Ở chỗ làm, Tuan nghe thấy gì?'), ['Questions without est-ce que', 'Negative sentences without ne', 'Vietnamese'], 1, L('“je sais pas”, “c’est pas grave” — no ne.', '“je sais pas”, “c’est pas grave” — không có ne.'), { optionsVi: ['Câu hỏi không có est-ce que', 'Câu phủ định không có ne', 'Tiếng Việt'] }),
        mcq('w07d06-r-q2', 'reading', 'negation', L('Is dropping ne a mistake, according to the answer?', 'Theo câu trả lời, bỏ ne có phải là lỗi không?'), ['No, it’s informal spoken French', 'Yes, always', 'Only in Nantes'], 0, L('Ce n’est pas une faute : c’est le français familier.', 'Ce n’est pas une faute : c’est le français familier.'), { optionsVi: ['Không, đó là tiếng Pháp nói thân mật', 'Có, luôn luôn', 'Chỉ ở Nantes'] }),
        mcq('w07d06-r-q3', 'reading', 'negation', L('When should Tuan use ne… pas?', 'Khi nào Tuan nên dùng ne… pas?'), ['Never', 'With his friends', 'In writing and formal situations'], 2, L('à l’écrit, et dans une situation formelle.', 'à l’écrit, et dans une situation formelle.'), { optionsVi: ['Không bao giờ', 'Với bạn bè', 'Khi viết và trong tình huống trang trọng'] }),
      ],
    },
    {
      id: 'w07d06-produce', type: 'production', skill: 'writing', minutes: { 45: 10, 60: 14 }, outcomes: ['o-w7-interact'],
      title: L('Writing and speaking check', 'Kiểm tra viết và nói'),
      steps: [
        { id: 'w07d06-w1', kind: 'write', skill: 'writing',
          prompt: L('A friend writes: “Samedi, on dîne au restaurant vietnamien ? Ça te dit ?” Reply (40–50 words): say no politely with a reason, suggest another day, and ask two questions (where? what time?).', 'Một người bạn viết: “Samedi, on dîne au restaurant vietnamien ? Ça te dit ?” Trả lời (40–50 từ): từ chối lịch sự kèm lý do, đề nghị ngày khác, và hỏi hai câu (ở đâu? mấy giờ?).'),
          model: 'Salut Hugo ! Merci pour l’invitation, mais samedi, je ne suis pas libre : je travaille le soir. Dimanche, ça te dit ? Le restaurant, c’est où ? Et on dîne à quelle heure ? Je n’aime pas beaucoup dîner tard ! À bientôt !',
          hints: [
            { re: "\\b(ne|n['’])\\s?(y a|[a-zéèêâîôç]+)\\s+pas\\b", label: L('A reason with ne… pas.', 'Đã có lý do với ne… pas.'), miss: L('Give a reason with ne… pas: je ne suis pas libre…', 'Nêu lý do với ne… pas: je ne suis pas libre…') },
            { re: '(lundi|mardi|mercredi|jeudi|vendredi|dimanche|demain)', label: L('Another day suggested.', 'Đã đề nghị ngày khác.'), miss: L('Suggest another day: Dimanche, ça te dit ?', 'Đề nghị ngày khác: Dimanche, ça te dit ?') },
            { re: '(?<![a-zà-ÿœ])(où|quand|quelle heure|comment|pourquoi)(?![a-zà-ÿœ])', label: L('A question word.', 'Đã có từ để hỏi.'), miss: L('Ask where or at what time: C’est où ? À quelle heure ?', 'Hỏi ở đâu hoặc mấy giờ: C’est où ? À quelle heure ?') }],
          checklist: [L('Apology or thanks, reason, new suggestion.', 'Có lời xin lỗi hoặc cảm ơn, lý do, đề nghị mới.'), L('ne… pas in writing (not just pas).', 'Viết ne… pas (không chỉ pas).'), L('A space before ? and !', 'Có khoảng trắng trước ? và !')] },
        { id: 'w07d06-s1', kind: 'speak', skill: 'speaking',
          prompt: L('Answer three questions about you: two answers must be negative.', 'Trả lời ba câu hỏi về bạn: hai câu trả lời phải ở dạng phủ định.'),
          question: 'Tu as une voiture ? Tu parles allemand ? Tu aimes le café ?', reference: 'Non, je n’ai pas de voiture. Non, je ne parle pas allemand. Mais oui, j’adore le café !' },
        { id: 'w07d06-s2', kind: 'speak', skill: 'speaking', optional45: true,
          prompt: L('Phone a sports club and ask two formal questions (days, prices).', 'Gọi điện đến một câu lạc bộ thể thao và hỏi hai câu trang trọng (ngày, giá).'),
          question: 'Club de sport, bonjour !', reference: 'Bonjour, madame. Avez-vous des cours le samedi ? Et quels sont vos tarifs, s’il vous plaît ?' },
      ],
    },
    {
      id: 'w07d06-check', type: 'consolidation', skill: 'review', minutes: { 45: 10, 60: 13 }, outcomes: ['o-w7-neg', 'o-w7-questions'],
      title: L('Week 7 check', 'Kiểm tra tuần 7'),
      steps: [
        info('w07d06-c-intro', L('Your week 7 check', 'Bài kiểm tra tuần 7'), [
          { t: 'p', text: L('Ten questions. Aim for at least seven correct. This is a self-check for practice, not an official test.', 'Mười câu hỏi. Hãy cố gắng đúng ít nhất bảy câu. Đây là bài tự kiểm tra để luyện tập, không phải bài thi chính thức.') },
        ]),
        text('w07d06-c1', 'grammar', 'negation', L('Translate: “I don’t speak German.”', 'Dịch: “Tôi không nói tiếng Đức.”'), ['Je ne parle pas allemand.'], L('Je ne parle pas allemand.', 'Je ne parle pas allemand.')),
        mcq('w07d06-c2', 'grammar', 'negation', L('Il y a une banque ici ? — Non, il n’y a pas … banque.', 'Il y a une banque ici ? — Non, il n’y a pas … banque.'), ['une', 'la', 'de'], 2, L('une → de after a negative verb.', 'une → de sau động từ phủ định.')),
        mcq('w07d06-c3', 'grammar', 'negation', L('C’est un stylo ? — Non, ce n’est pas … stylo.', 'C’est un stylo ? — Non, ce n’est pas … stylo.'), ['un', 'de', 'd’'], 0, L('After être, un stays.', 'Sau être, un giữ nguyên.')),
        mcq('w07d06-c4', 'listening', 'negation', L('Listen. Positive or negative?', 'Nghe. Khẳng định hay phủ định?'), ['positive', 'negative'], 1, L('C’est pas possible: ne dropped, but pas tells you.', 'C’est pas possible: bỏ ne, nhưng pas cho bạn biết.'), { audio: 'C’est pas possible !', optionsVi: ['khẳng định', 'phủ định'] }),
        mcq('w07d06-c5', 'grammar', 'questions', L('“Tu n’es pas fatigué ?” You are tired. You answer:', '“Tu n’es pas fatigué ?” Bạn đang mệt. Bạn trả lời:'), ['Si, je suis fatigué.', 'Non, je suis fatigué.'], 0, L('si to contradict the negative question.', 'si để phản bác câu hỏi phủ định.')),
        text('w07d06-c6', 'grammar', 'questions', L('Translate with est-ce que: “Do you live in Lyon?” (tu)', 'Dịch với est-ce que: “Bạn có sống ở Lyon không?” (tu)'), ['Est-ce que tu habites à Lyon ?'], L('Est-ce que tu habites à Lyon ?', 'Est-ce que tu habites à Lyon ?')),
        mcq('w07d06-c7', 'grammar', 'question-words', L('… est-ce que le cours commence ? — À 18 h 30.', '… est-ce que le cours commence ? — À 18 h 30.'), ['Où', 'Quand', 'Qui'], 1, L('Answer = a time: quand.', 'Câu trả lời là thời gian: quand.')),
        mcq('w07d06-c8', 'grammar', 'questions', L('Which inversion is written correctly?', 'Câu đảo ngữ nào viết đúng?'), ['Parlez-vous anglais ?', 'Parlez vous anglais ?'], 0, L('A hyphen joins the verb and the pronoun.', 'Gạch nối nối động từ và đại từ.')),
        mcq('w07d06-c9', 'grammar', 'negation', L('“Je n’aime pas le jazz.” You don’t either:', '“Je n’aime pas le jazz.” Bạn cũng không:'), ['Moi aussi.', 'Moi non plus.'], 1, L('moi non plus after a negative.', 'moi non plus sau câu phủ định.')),
        mcq('w07d06-c10', 'vocabulary', 'time', L('Review from week 6: 15 h 45 in everyday speech is…', 'Ôn tuần 6: 15 h 45 trong giao tiếp hằng ngày là…'), ['quatre heures moins le quart', 'trois heures et quart', 'trois heures moins le quart'], 0, L('Count down to four: quatre heures moins le quart.', 'Đếm lùi về bốn giờ: quatre heures moins le quart.')),
      ],
    },
  ],
};

day.provenance.created = '2026-11-30';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-11-30', by: 'Claude (AI acting as French teacher) + automated QA', notes: "Two exercises used structures not yet taught (venir; avoir faim); replaced with taught material. An unannotated noun (entretien) and an imperative (écrivez) annotated. Answers rebalanced (63% → 42%); word count corrected. Continuity: rent 450 € and the cat-friendly flat-share match week 3." };

require('./_culture')(day);
module.exports = day;
