// Week 52 · Day 2 — DELF B2 preparation, final week: a mock listening test in the style of the format with one recording of about five minutes heard twice (FEI: 1 minute to read the questions, first listening, 3 minutes to answer, second listening, 5 more minutes) — here a shorter practice recording written for this course. Self-scoring of correct answers only (not an official mark). Pronunciation: numbers and dates heard quickly (1940, 1963, 2016). Story: Tuesday 19 October, evening, the class in salle 12. Culture: the cave of Lascaux (Dordogne) — discovered in September 1940 by teenagers, opened to visitors after the war and closed in 1963 to protect the paintings; the replicas Lascaux II (1983) and Lascaux IV (2016); the decorated caves of the Vézère valley on UNESCO's list since 1979. DELF facts: docs/DELF_B2_FACTS.md. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-prehistorique', fr: 'préhistorique', pos: 'adjective', ipa: 'pʁe.is.tɔ.ʁik', en: 'prehistoric', vi: 'tiền sử',
    ex: { fr: 'Les peintures préhistoriques de Lascaux sont célèbres.', en: 'The prehistoric paintings of Lascaux are famous.', vi: 'Những bức vẽ tiền sử ở Lascaux rất nổi tiếng.' }, note: L('la préhistoire = prehistory.', 'la préhistoire = thời tiền sử.') },
  { id: 'v-paroi', fr: 'paroi', pos: 'noun', gender: 'f', article: 'la', plural: 'parois', ipa: 'pa.ʁwa', en: 'wall (of a cave, of a rock)', vi: 'vách (hang, đá)',
    ex: { fr: 'Les animaux sont peints sur les parois de la grotte.', en: 'The animals are painted on the walls of the cave.', vi: 'Các con vật được vẽ trên vách hang.' }, note: L('For a building, say le mur.', 'Với tòa nhà, dùng le mur.') },
  { id: 'v-fac-simile', fr: 'fac-similé', pos: 'noun', gender: 'm', article: 'le', plural: 'fac-similés', ipa: 'fak.si.mi.le', en: 'exact replica, facsimile', vi: 'bản sao y hệt',
    ex: { fr: 'Les visiteurs voient un fac-similé de la grotte.', en: 'Visitors see a replica of the cave.', vi: 'Du khách xem một bản sao y hệt của hang.' }, note: null },
  { id: 'v-abimer', fr: 'abîmer', pos: 'verb', ipa: 'a.bi.me', en: 'to damage', vi: 'làm hư hại',
    ex: { fr: 'La respiration des visiteurs abîmait les peintures.', en: 'Visitors’ breath was damaging the paintings.', vi: 'Hơi thở của du khách làm hư hại các bức vẽ.' }, note: L('s’abîmer = to get damaged.', 's’abîmer = bị hư hại.') },
];

const day = {
  ...meta(52, 2, 'b2', L('Mock listening test — Lascaux', 'Thi thử phần nghe — Lascaux')),
  prerequisites: ['fr-delf-b2-w52-d01'],
  outcomes: [
    { id: 'o-co-blanc', ...L('Take a mock listening test following the steps of the format heard twice, and count your correct answers.', 'Làm bài thi thử phần nghe theo các bước của hình thức nghe hai lần, và đếm số câu đúng.') },
    { id: 'o-chiffres', ...L('Catch dates and numbers said quickly.', 'Nghe được ngày tháng và con số nói nhanh.') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w52d02-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 5, 60: 7 }, outcomes: ['o-co-blanc'],
      title: L('New words: the painted cave', 'Từ mới: hang động có tranh vẽ'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w52d02-v-match', 'vocabulary', 'culture', L('Match each word with its meaning.', 'Nối mỗi từ với nghĩa của nó.'),
          [['préhistorique', L('prehistoric', 'tiền sử')], ['la paroi', L('wall (of a cave)', 'vách hang')], ['le fac-similé', L('exact replica', 'bản sao y hệt')], ['abîmer', L('to damage', 'làm hư hại')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
      ],
    },
    {
      id: 'w52d02-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 7, 60: 9 }, outcomes: ['o-co-blanc'],
      title: L('The procedure, step by step', 'Quy trình, từng bước'),
      grammarTopic: { id: 'g-co-procedure', level: 'b2', title: L('Mock listening procedure: read the questions first, note type of document, theme and key words during the first listening, answer, check during the second listening; passive and causative forms often heard in reports (a été découverte, a fait fermer)', 'Quy trình thi thử nghe: đọc câu hỏi trước, ghi loại tài liệu, chủ đề và từ khóa trong lần nghe đầu, trả lời, kiểm tra trong lần nghe thứ hai; thể bị động và cấu trúc sai khiến thường gặp trong phóng sự (a été découverte, a fait fermer)') },
      steps: [
        info('w52d02-g-i1', L('Your timetable for today', 'Thời gian biểu hôm nay'), [
          { t: 'table', head: [L('Step', 'Bước'), L('What to do', 'Việc cần làm')], rows: [
            [L('1 minute', '1 phút'), L('read the questions; underline the key words', 'đọc câu hỏi; gạch dưới từ khóa')],
            [L('first listening', 'nghe lần một'), L('note the type of document, the theme, the main idea, names, dates', 'ghi loại tài liệu, chủ đề, ý chính, tên, ngày tháng')],
            [L('3 minutes', '3 phút'), L('answer what you can', 'trả lời những gì bạn có thể')],
            [L('second listening', 'nghe lần hai'), L('check and complete', 'kiểm tra và bổ sung')],
            [L('5 minutes', '5 phút'), L('finish your answers', 'hoàn thành câu trả lời')]] },
          { t: 'p', text: L('These are the steps FEI describes for the format with one recording of about five minutes heard twice. Today’s recording is shorter and written for this course: play the dialogue twice and keep the same steps.', 'Đây là các bước FEI mô tả cho hình thức có một bản ghi khoảng năm phút nghe hai lần. Bản ghi hôm nay ngắn hơn và được viết cho khóa học này: hãy nghe đoạn hội thoại hai lần và giữ nguyên các bước.') },
        ]),
        mcq('w52d02-g-e1', 'grammar', 'exams', L('During the first listening, the manual advises noting…', 'Trong lần nghe đầu, sổ tay khuyên ghi lại…'), ['every word', 'nothing', 'the type of document, the theme, the main idea and key words'], 2, L('Manual, listening tips.', 'Sổ tay, lời khuyên phần nghe.'), { optionsVi: ['mọi từ', 'không gì cả', 'loại tài liệu, chủ đề, ý chính và từ khóa'] }),
        mcq('w52d02-g-e2', 'grammar', 'passive', L('« La grotte a été découverte en 1940. » This sentence is…', '« La grotte a été découverte en 1940. » Câu này ở…'), ['active', 'conditional', 'passive'], 2, L('être + past participle: passive; découverte agrees with la grotte.', 'être + phân từ quá khứ: bị động; découverte hợp với la grotte.'), { optionsVi: ['thể chủ động', 'thức điều kiện', 'thể bị động'] }),
        mcq('w52d02-g-e3', 'grammar', 'passive', L('« Le ministre a fait fermer la grotte. » means…', '« Le ministre a fait fermer la grotte. » nghĩa là…'), ['the minister closed the cave himself, with a key', 'the minister visited the cave', 'the minister had the cave closed'], 2, L('faire + infinitive: to have something done.', 'faire + động từ nguyên mẫu: khiến cho việc gì được làm.'), { optionsVi: ['ông bộ trưởng tự tay khóa hang', 'ông bộ trưởng tham quan hang', 'ông bộ trưởng ra lệnh đóng cửa hang'] }),
      ],
    },
    {
      id: 'w52d02-listen', type: 'listening', skill: 'listening', minutes: { 45: 16, 60: 21 }, outcomes: ['o-co-blanc'],
      title: L('Mock listening test: « Lascaux, la grotte qu’on ne visite plus »', 'Thi thử nghe: « Lascaux, hang động không còn được tham quan »'),
      steps: [
        info('w52d02-l-i1', L('Instructions', 'Hướng dẫn'), [
          { t: 'p', text: L('Tuesday 19 October: exceptionally, Mme Dubois opens salle 12 on a Tuesday evening for the mock test. « Vous allez entendre deux fois un enregistrement. » Read the eight questions first (1 minute). A practice recording written for this course, not an official paper.', 'Thứ ba, ngày 19 tháng mười: đặc biệt, cô Dubois mở phòng 12 vào tối thứ ba cho bài thi thử. « Vous allez entendre deux fois un enregistrement. » (Các em sẽ nghe một bản ghi hai lần.) Hãy đọc tám câu hỏi trước (1 phút). Bản ghi luyện tập viết cho khóa học này, không phải đề thi chính thức.') },
        ]),
        { id: 'w52d02-l-d1', kind: 'dialogue', heading: L('A radio interview', 'Một cuộc phỏng vấn trên radio'), context: L('A journalist interviews a guide from the Dordogne (vous).', 'Một nhà báo phỏng vấn một hướng dẫn viên vùng Dordogne (xưng vous).'), lines: [
          { sp: 'La journaliste', fr: 'Vous travaillez depuis vingt ans autour de Lascaux. Rappelez-nous comment la grotte a été découverte.', en: 'You have worked around Lascaux for twenty years. Remind us how the cave was discovered.', vi: 'Ông đã làm việc quanh Lascaux suốt hai mươi năm. Xin nhắc lại cho chúng tôi hang đã được phát hiện thế nào.' },
          { sp: 'Le guide', fr: 'En septembre 1940, quatre adolescents se promènent près de Montignac. Ils entrent dans un trou… et découvrent des parois couvertes d’animaux : des chevaux, des taureaux, des cerfs. Des peintures préhistoriques, vieilles de plus de quinze mille ans.', en: 'In September 1940, four teenagers are walking near Montignac. They go into a hole… and discover walls covered with animals: horses, bulls, deer. Prehistoric paintings, more than fifteen thousand years old.', vi: 'Tháng chín năm 1940, bốn thiếu niên đi dạo gần Montignac. Họ chui vào một cái hố… và phát hiện những vách hang phủ đầy hình động vật: ngựa, bò đực, hươu. Những bức vẽ tiền sử, có tuổi hơn mười lăm nghìn năm.' },
          { sp: 'La journaliste', fr: 'Et pourtant, aujourd’hui, on ne la visite plus.', en: 'And yet today, people no longer visit it.', vi: 'Thế nhưng ngày nay người ta không còn tham quan nó nữa.' },
          { sp: 'Le guide', fr: 'Non. Après la guerre, la grotte a été ouverte au public et le succès a été énorme. Mais la respiration de milliers de visiteurs abîmait les peintures. En 1963, on a fait fermer la grotte. C’était une décision difficile, mais nécessaire.', en: 'No. After the war the cave was opened to the public and it was a huge success. But the breath of thousands of visitors was damaging the paintings. In 1963 the cave was closed. It was a difficult decision, but a necessary one.', vi: 'Không. Sau chiến tranh, hang được mở cửa cho công chúng và thành công vang dội. Nhưng hơi thở của hàng nghìn du khách làm hư hại các bức vẽ. Năm 1963, người ta cho đóng cửa hang. Đó là một quyết định khó khăn, nhưng cần thiết.' },
          { sp: 'La journaliste', fr: 'Alors, que voient les visiteurs ?', en: 'So what do visitors see?', vi: 'Vậy du khách xem gì?' },
          { sp: 'Le guide', fr: 'Des fac-similés. Lascaux II a ouvert en 1983, et Lascaux IV en 2016 : c’est une reproduction presque complète de la grotte. Certains disent que ce n’est « qu’une copie ». Moi, je pense que c’est la seule façon de protéger l’original.', en: 'Replicas. Lascaux II opened in 1983, and Lascaux IV in 2016: it is an almost complete reproduction of the cave. Some say it is “only a copy”. I think it is the only way to protect the original.', vi: 'Các bản sao. Lascaux II mở cửa năm 1983, và Lascaux IV năm 2016: đó là một bản tái tạo gần như hoàn chỉnh của hang. Có người nói đó « chỉ là một bản sao ». Tôi thì nghĩ đó là cách duy nhất để bảo vệ bản gốc.' },
          { sp: 'La journaliste', fr: 'Et l’UNESCO ?', en: 'And UNESCO?', vi: 'Còn UNESCO thì sao?' },
          { sp: 'Le guide', fr: 'Les grottes ornées de la vallée de la Vézère sont inscrites au patrimoine mondial depuis 1979. Lascaux en fait partie.', en: 'The decorated caves of the Vézère valley have been on the World Heritage list since 1979. Lascaux is one of them.', vi: 'Các hang động có tranh vẽ ở thung lũng Vézère được ghi danh di sản thế giới từ năm 1979. Lascaux là một trong số đó.' }],
          glossary: [['un trou', L('a hole', 'một cái hố')], ['un taureau, un cerf', L('a bull, a stag (deer)', 'một con bò đực, một con hươu')], ['une grotte ornée', L('a decorated (painted) cave', 'hang động có tranh vẽ')], ['en faire partie', L('to be one of them', 'là một phần trong đó')]] },
        mcq('w52d02-l-q1', 'listening', 'exams', L('1. This document is…', '1. Tài liệu này là…'), ['a radio interview', 'an advertisement', 'a lecture'], 0, L('A journalist and a guide.', 'Một nhà báo và một hướng dẫn viên.'), { optionsVi: ['một cuộc phỏng vấn trên radio', 'một quảng cáo', 'một bài giảng'] }),
        text('w52d02-l-q2', 'listening', 'culture', L('2. In which year was Lascaux discovered? (number)', '2. Lascaux được phát hiện năm nào? (số)'), ['1940', 'en 1940', 'septembre 1940', 'en septembre 1940'], L('« En septembre 1940 ».', '« En septembre 1940 ».'), { frame: '___' }),
        mcq('w52d02-l-q3', 'listening', 'culture', L('3. Who discovered it?', '3. Ai đã phát hiện ra nó?'), ['four teenagers', 'a team of archaeologists', 'a farmer and his dog'], 0, L('« quatre adolescents ».', '« quatre adolescents » (bốn thiếu niên).'), { optionsVi: ['bốn thiếu niên', 'một nhóm nhà khảo cổ', 'một nông dân và con chó'] }),
        mcq('w52d02-l-q4', 'listening', 'culture', L('4. Why was the cave closed?', '4. Vì sao hang bị đóng cửa?'), ['because of the war', 'because it was too far', 'because visitors’ breath was damaging the paintings'], 2, L('« la respiration de milliers de visiteurs abîmait les peintures ».', '« la respiration de milliers de visiteurs abîmait les peintures ».'), { optionsVi: ['vì chiến tranh', 'vì quá xa', 'vì hơi thở của du khách làm hư hại các bức vẽ'] }),
        text('w52d02-l-q5', 'listening', 'culture', L('5. In which year was it closed? (number)', '5. Nó bị đóng cửa năm nào? (số)'), ['1963', 'en 1963'], L('« En 1963, on a fait fermer la grotte. »', '« En 1963, on a fait fermer la grotte. »'), { frame: '___' }),
        mcq('w52d02-l-q6', 'listening', 'culture', L('6. What opened in 2016?', '6. Cái gì mở cửa năm 2016?'), ['Lascaux II', 'Lascaux IV, an almost complete reproduction', 'the original cave'], 1, L('« Lascaux IV en 2016 ».', '« Lascaux IV en 2016 ».'), { optionsVi: ['Lascaux II', 'Lascaux IV, một bản tái tạo gần như hoàn chỉnh', 'hang gốc'] }),
        mcq('w52d02-l-q7', 'listening', 'debate', L('7. What is the guide’s opinion of the replicas?', '7. Ý kiến của hướng dẫn viên về các bản sao là gì?'), ['They are « only a copy »', 'They are the only way to protect the original', 'He has no opinion'], 1, L('« Moi, je pense que… »: his own position, against « certains disent ».', '« Moi, je pense que… »: lập trường riêng của ông, đối lập với « certains disent ».'), { optionsVi: ['Chúng « chỉ là bản sao »', 'Chúng là cách duy nhất để bảo vệ bản gốc', 'Ông không có ý kiến'] }),
        text('w52d02-l-q8', 'listening', 'culture', L('8. Since which year have the decorated caves of the Vézère valley been on the World Heritage list? (number)', '8. Các hang có tranh vẽ ở thung lũng Vézère được ghi danh di sản thế giới từ năm nào? (số)'), ['1979', 'depuis 1979', 'en 1979'], L('« depuis 1979 ».', '« depuis 1979 ».'), { frame: '___' }),
        info('w52d02-l-i2', L('Count your answers', 'Đếm câu trả lời của bạn'), [
          { t: 'p', text: L('Count your correct answers out of 8. This count only tells you how you did on this practice recording. It is not a DELF score out of 25 and it does not predict your result: the real test has different documents and an official marking.', 'Đếm số câu đúng trên 8. Con số này chỉ cho biết bạn làm bài luyện nghe này thế nào. Đó không phải là điểm DELF trên 25 và không dự đoán kết quả của bạn: bài thi thật có tài liệu khác và cách chấm chính thức.') },
        ]),
      ],
    },
    {
      id: 'w52d02-pron', type: 'pronunciation', skill: 'pronunciation', minutes: { 45: 7, 60: 9 }, outcomes: ['o-chiffres'],
      title: L('Pronunciation: dates said quickly', 'Phát âm: ngày tháng nói nhanh'),
      steps: [
        info('w52d02-p-i1', L('Hearing years', 'Nghe năm'), [
          { t: 'p', text: L('French usually says years as one number: 1940 = mille neuf cent quarante (dix-neuf cent quarante is also heard), 1963 = mille neuf cent soixante-trois, 2016 = deux mille seize. Watch the 60s–90s: soixante-trois (63) ≠ soixante-treize (73); quatre-vingt-trois (83) ≠ quatre-vingt-treize (93).', 'Tiếng Pháp thường đọc năm như một con số: 1940 = mille neuf cent quarante (cũng hay nghe dix-neuf cent quarante), 1963 = mille neuf cent soixante-trois, 2016 = deux mille seize. Chú ý các thập niên 60–90: soixante-trois (63) ≠ soixante-treize (73); quatre-vingt-trois (83) ≠ quatre-vingt-treize (93).') },
        ]),
        mcq('w52d02-p-e1', 'pronunciation', 'numbers', L('Listen. Which year?', 'Nghe. Năm nào?'), ['1973', '1963', '1983'], 1, L('soixante-trois.', 'soixante-trois.'), { audio: 'mille neuf cent soixante-trois' }),
        mcq('w52d02-p-e2', 'pronunciation', 'numbers', L('Listen. Which year?', 'Nghe. Năm nào?'), ['1983', '1993', '1973'], 0, L('quatre-vingt-trois.', 'quatre-vingt-trois.'), { audio: 'mille neuf cent quatre-vingt-trois' }),
        mcq('w52d02-p-e3', 'pronunciation', 'numbers', L('Listen. Which year?', 'Nghe. Năm nào?'), ['2006', '2016', '2060'], 1, L('deux mille seize.', 'deux mille seize.'), { audio: 'deux mille seize' }),
        dictation('w52d02-p-dict1', 'La grotte a été fermée en 1963.', L('fermée agrees with la grotte; write the year in figures.', 'fermée hợp với la grotte; viết năm bằng số.'), ['La grotte a été fermée en mille neuf cent soixante-trois.', 'La grotte a été fermée en dix-neuf cent soixante-trois.']),
      ],
    },
    {
      id: 'w52d02-produce', type: 'production', skill: 'speaking', minutes: { 45: 5, 60: 7 }, outcomes: ['o-co-blanc'],
      title: L('Speaking: your view on replicas', 'Nói: ý kiến của bạn về bản sao'),
      steps: [
        { id: 'w52d02-s1', kind: 'speak', skill: 'speaking',
          prompt: L('Visiting a replica rather than the original: for or against? Give your view in three or four sentences, with a concession and an example.', 'Tham quan bản sao thay vì bản gốc: đồng ý hay phản đối? Nêu ý kiến trong ba hoặc bốn câu, có nhượng bộ và ví dụ.'),
          question: 'Une copie, ça vaut le voyage ?', reference: 'Certes, voir l’original serait plus émouvant. Toutefois, à Lascaux, les visiteurs abîmaient les peintures. Une copie très fidèle, comme Lascaux IV, permet de comprendre la grotte sans la détruire. À mon sens, c’est un bon compromis.' },
      ],
    },
    {
      id: 'w52d02-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 5, 60: 7 }, outcomes: ['o-co-blanc', 'o-chiffres'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        mcq('w52d02-c1', 'grammar', 'exams', L('In the format with one recording heard twice, after the first listening you have…', 'Ở hình thức một bản ghi nghe hai lần, sau lần nghe đầu bạn có…'), ['3 minutes to answer', 'no time', '30 minutes'], 0, L('1 min, listening, 3 min, listening, 5 min (FEI).', '1 phút, nghe, 3 phút, nghe, 5 phút (FEI).'), { optionsVi: ['3 phút để trả lời', 'không có thời gian', '30 phút'] }),
        mcq('w52d02-c2', 'vocabulary', 'culture', L('Lascaux IV is…', 'Lascaux IV là…'), ['the original cave', 'an almost complete replica, opened in 2016', 'a museum of modern art'], 1, L('A fac-similé.', 'Một bản sao y hệt.'), { optionsVi: ['hang gốc', 'một bản sao gần như hoàn chỉnh, mở cửa năm 2016', 'một bảo tàng nghệ thuật hiện đại'] }),
        mcq('w52d02-c3', 'grammar', 'subjonctif', L('Review (Monday): « Bien que la copie … fidèle, certains préfèrent l’original. » (être)', 'Ôn (thứ Hai): « Bien que la copie … fidèle, certains préfèrent l’original. » (être)'), ['est', 'soit', 'sera'], 1, L('bien que + subjunctive.', 'bien que + subjonctif.')),
        mcq('w52d02-c4', 'pronunciation', 'numbers', L('« quatre-vingt-treize » is…', '« quatre-vingt-treize » là…'), ['83', '93', '73'], 1, L('4 × 20 + 13 = 93.', '4 × 20 + 13 = 93.')),
      ],
    },
  ],
};

day.provenance.created = '2026-12-02';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-12-02', by: 'Claude (AI acting as French teacher) + automated QA', notes: "Day 2: a mock listening test following the steps of the format heard twice (a shorter course recording, labelled as such); self-count of correct answers only; dates said quickly. Culture: Lascaux (discovered September 1940 by four teenagers; closed in 1963; Lascaux II 1983, Lascaux IV 2016; UNESCO 1979). Review: a tense clash in the guide’s answer; « dix-neuf cent quarante » is also correct (rule softened); Vietnamese « bò đực » (bull), not « bò tót » (gaur); the Tuesday session is now presented as exceptional (the class meets on Monday and Wednesday)." };

module.exports = day;
