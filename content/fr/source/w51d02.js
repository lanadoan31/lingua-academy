// Week 51 · Day 2 — DELF B2 preparation, listening and pronunciation: a radio debate as a model for the oral débat — reacting, conceding and nuancing (the manual's phrases « Je comprends ce que vous dites mais… », « Oui, c'est vrai. Toutefois… »; il n'empêche que; pas tout à fait). Pronunciation: the accent d'insistance (stressing the first syllable for emphasis: « c'est ab-so-lument faux »). Story: Tuesday 12 October, 8 h, at the boulangerie Garnier: Linh buys her baguette while the radio plays a debate in which Marcel Roux, the retired baker, takes part. Culture: the « savoir-faire artisanaux et la culture de la baguette de pain », inscribed by UNESCO in 2022; the « pain de tradition française » defined by a decree of 1993 (essentially flour, water, salt, yeast or leaven; no additives, never frozen). DELF facts: docs/DELF_B2_FACTS.md. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-levain', fr: 'levain', pos: 'noun', gender: 'm', article: 'le', plural: 'levains', ipa: 'lə.vɛ̃', en: 'sourdough starter, leaven', vi: 'men tự nhiên (bột chua)',
    ex: { fr: 'Ce pain est fait au levain.', en: 'This bread is made with sourdough.', vi: 'Bánh mì này được làm bằng men tự nhiên.' }, note: L('la levure = yeast.', 'la levure = men nở (men công nghiệp).') },
  { id: 'v-surgele', fr: 'surgelé', pos: 'adjective', ipa: 'syʁ.ʒə.le', en: 'frozen (food)', vi: 'đông lạnh',
    ex: { fr: 'Une baguette de tradition n’est jamais surgelée.', en: 'A traditional baguette is never frozen.', vi: 'Bánh mì baguette truyền thống không bao giờ được đông lạnh.' }, note: L('Feminine surgelée; les surgelés = frozen food.', 'Giống cái surgelée; les surgelés = thực phẩm đông lạnh.') },
  { id: 'v-industriel', fr: 'industriel', pos: 'adjective', ipa: 'ɛ̃.dys.tʁi.jɛl', en: 'industrial, factory-made', vi: 'công nghiệp, sản xuất hàng loạt',
    ex: { fr: 'Le pain industriel est moins cher.', en: 'Factory-made bread is cheaper.', vi: 'Bánh mì công nghiệp rẻ hơn.' }, note: L('Feminine industrielle.', 'Giống cái industrielle.') },
  { id: 'v-croustillant', fr: 'croustillant', pos: 'adjective', ipa: 'kʁus.ti.jɑ̃', en: 'crusty, crispy', vi: 'giòn',
    ex: { fr: 'J’aime la croûte croustillante.', en: 'I like a crispy crust.', vi: 'Tôi thích lớp vỏ giòn.' }, note: L('Feminine croustillante; la croûte = the crust, la mie = the soft inside.', 'Giống cái croustillante; la croûte = vỏ bánh, la mie = ruột bánh.') },
  { id: 'v-il-nempeche', fr: 'il n’empêche que', pos: 'expression', ipa: 'il nɑ̃.pɛʃ kə', en: 'all the same, nevertheless', vi: 'dù sao thì vẫn',
    ex: { fr: 'C’est cher. Il n’empêche que c’est meilleur.', en: 'It’s expensive. All the same, it’s better.', vi: 'Nó đắt. Dù sao thì nó vẫn ngon hơn.' }, note: L('Spoken and written; followed by the indicative. Close to il n’en reste pas moins que (week 41).', 'Dùng cả khi nói và viết; theo sau là indicatif. Gần nghĩa với il n’en reste pas moins que (tuần 41).') },
];

const day = {
  ...meta(51, 2, 'b2', L('Debating on the radio — the baguette', 'Tranh luận trên radio — bánh mì baguette')),
  prerequisites: ['fr-delf-b2-w51-d01'],
  outcomes: [
    { id: 'o-reagir', ...L('Follow a debate and react: concede, nuance, disagree.', 'Theo dõi một cuộc tranh luận và phản hồi: nhượng bộ, nói có sắc thái, không đồng ý.') },
    { id: 'o-insistance', ...L('Use the accent d’insistance to stress a word.', 'Dùng trọng âm nhấn mạnh để làm nổi bật một từ.') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w51d02-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 5, 60: 7 }, outcomes: ['o-reagir'],
      title: L('New words: at the baker’s', 'Từ mới: ở tiệm bánh mì'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w51d02-v-match', 'vocabulary', 'food', L('Match each word with its meaning.', 'Nối mỗi từ với nghĩa của nó.'),
          [['le levain', L('sourdough starter', 'men tự nhiên')], ['surgelé', L('frozen', 'đông lạnh')], ['industriel', L('factory-made', 'công nghiệp')], ['croustillant', L('crispy', 'giòn')], ['il n’empêche que', L('all the same', 'dù sao thì vẫn')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
      ],
    },
    {
      id: 'w51d02-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 7, 60: 9 }, outcomes: ['o-reagir'],
      title: L('Reacting in a debate', 'Phản hồi trong tranh luận'),
      grammarTopic: { id: 'g-reagir-debat', level: 'b2', title: L('Reacting in a debate: concede then object (Je comprends ce que vous dites mais… ; Oui, c’est vrai. Toutefois… ; Je vous l’accorde, mais…), nuance (pas tout à fait ; dans une certaine mesure), maintain your view (il n’empêche que + indicative)', 'Phản hồi trong tranh luận: nhượng bộ rồi phản bác (Je comprends ce que vous dites mais… ; Oui, c’est vrai. Toutefois… ; Je vous l’accorde, mais…), nói có sắc thái (pas tout à fait ; dans une certaine mesure), giữ quan điểm (il n’empêche que + indicatif)') },
      steps: [
        info('w51d02-g-i1', L('Three ways to react', 'Ba cách phản hồi'), [
          { t: 'table', head: [L('Move', 'Nước đi'), L('Phrases', 'Cách nói')], rows: [
            [L('concede, then object', 'nhượng bộ, rồi phản bác'), '« Je comprends ce que vous dites mais… » · « Oui, c’est vrai. Toutefois… » · Je vous l’accorde, mais…'],
            [L('nuance', 'nói có sắc thái'), 'Pas tout à fait. · Dans une certaine mesure. · C’est vrai en partie.'],
            [L('maintain your view', 'giữ quan điểm'), 'Il n’empêche que… · Je maintiens que…']] },
          { t: 'p', text: L('The phrases in guillemets are suggested by the DELF B2 candidate manual for the débat; the others are the course’s additions.', 'Những câu trong ngoặc kép « » là gợi ý của sổ tay thí sinh DELF B2 cho phần tranh luận; các câu khác do khóa học bổ sung.') },
        ]),
        mcq('w51d02-g-e1', 'grammar', 'debate', L('Someone says: « Le pain industriel, c’est la même chose. » You partly agree. You say…', 'Ai đó nói: « Bánh mì công nghiệp cũng như nhau thôi. » Bạn đồng ý một phần. Bạn nói…'), ['Absolument, vous avez raison.', 'Je ne veux pas en parler.', 'Pas tout à fait : le goût n’est pas le même.'], 2, L('pas tout à fait = not quite: a nuance.', 'pas tout à fait = không hẳn: một sắc thái.')),
        mcq('w51d02-g-e2', 'grammar', 'debate', L('« C’est plus cher. Il n’empêche que ce pain … meilleur. » (être)', '« C’est plus cher. Il n’empêche que ce pain … meilleur. » (être)'), ['soit', 'est', 'être'], 1, L('il n’empêche que + indicative: ce pain est meilleur.', 'il n’empêche que + indicatif: ce pain est meilleur.')),
        mcq('w51d02-g-e3', 'grammar', 'debate', L('Which reaction concedes first, then objects?', 'Câu phản hồi nào nhượng bộ trước, rồi mới phản bác?'), ['Oui, c’est vrai. Toutefois, il faut penser aux prix.', 'Non, c’est faux.', 'Je suis tout à fait d’accord.'], 0, L('« Oui, c’est vrai. Toutefois… » (candidate manual).', '« Oui, c’est vrai. Toutefois… » (sổ tay thí sinh).')),
      ],
    },
    {
      id: 'w51d02-listen', type: 'listening', skill: 'listening', minutes: { 45: 16, 60: 21 }, outcomes: ['o-reagir'],
      title: L('Listening: « La baguette, patrimoine ou produit ? »', 'Nghe: « Bánh mì baguette, di sản hay sản phẩm? »'),
      steps: [
        info('w51d02-l-i1', L('Before you listen', 'Trước khi nghe'), [
          { t: 'p', text: L('Read the questions first. As in the format with one recording heard twice, listen once, answer, then listen again and complete. Note each speaker’s position.', 'Hãy đọc câu hỏi trước. Như ở hình thức có một bản ghi nghe hai lần, hãy nghe một lần, trả lời, rồi nghe lại và hoàn thành. Ghi lại lập trường của từng người nói.') },
        ]),
        { id: 'w51d02-l-d1', kind: 'dialogue', heading: L('On the radio at the boulangerie', 'Trên radio ở tiệm bánh mì'), context: L('Tuesday 12 October, 8 h, boulangerie Garnier. Linh buys her baguette; the radio plays a local debate (vous). The speakers: the presenter, Marcel Roux (a retired baker) and the manager of a chain of bakeries.', 'Thứ ba, ngày 12 tháng mười, 8 giờ, tiệm bánh Garnier. Linh mua bánh mì baguette; radio đang phát một cuộc tranh luận địa phương (xưng vous). Người nói: người dẫn chương trình, ông Marcel Roux (thợ làm bánh đã nghỉ hưu) và giám đốc một chuỗi tiệm bánh.'), lines: [
          { sp: 'La présentatrice', fr: 'Depuis 2022, les savoir-faire artisanaux et la culture de la baguette sont inscrits au patrimoine culturel immatériel de l’UNESCO. Monsieur Roux, c’est une victoire ?', en: 'Since 2022, the artisan know-how and culture of the baguette have been on UNESCO’s intangible cultural heritage list. Mr Roux, is it a victory?', vi: 'Từ năm 2022, tay nghề thủ công và văn hóa bánh mì baguette đã được UNESCO ghi danh là di sản văn hóa phi vật thể. Thưa ông Roux, đó có phải là một chiến thắng không?' },
          { sp: 'Marcel Roux', fr: 'C’est une reconnaissance. Mais une vraie baguette, c’est du travail : la tradition, depuis un décret de 1993, c’est pour l’essentiel de la farine, de l’eau, du sel, de la levure ou du levain. Pas d’additifs, et jamais surgelée.', en: 'It’s recognition. But a real baguette is work: the tradition, since a decree of 1993, is essentially flour, water, salt, yeast or leaven. No additives, and never frozen.', vi: 'Đó là một sự công nhận. Nhưng một chiếc baguette thật là cả một công sức: bánh truyền thống, theo một nghị định năm 1993, về cơ bản gồm bột mì, nước, muối, men nở hoặc men tự nhiên. Không phụ gia, và không bao giờ đông lạnh.' },
          { sp: 'Le directeur', fr: 'Je comprends ce que vous dites, mais nos clients veulent du pain à toute heure et à bon prix. Le pain industriel, c’est aussi du pain.', en: 'I understand what you are saying, but our customers want bread at any time and at a good price. Factory-made bread is bread too.', vi: 'Tôi hiểu điều ông nói, nhưng khách hàng của chúng tôi muốn có bánh mì vào bất cứ giờ nào và với giá tốt. Bánh mì công nghiệp cũng là bánh mì.' },
          { sp: 'Marcel Roux', fr: 'Pas tout à fait ! Oui, c’est vrai, il est moins cher. Toutefois, il n’a ni le même goût, ni la même croûte croustillante. Et il n’empêche que, dans les villages, quand la boulangerie ferme, c’est la vie qui part.', en: 'Not quite! Yes, it’s true, it is cheaper. However, it has neither the same taste nor the same crispy crust. And all the same, in villages, when the bakery closes, life goes with it.', vi: 'Không hẳn! Đúng vậy, nó rẻ hơn. Tuy nhiên, nó không có cùng hương vị, cũng không có lớp vỏ giòn như thế. Và dù sao thì ở các làng quê, khi tiệm bánh đóng cửa, cuộc sống cũng ra đi.' },
          { sp: 'Le directeur', fr: 'Dans une certaine mesure, je vous l’accorde. Mais beaucoup de nos magasins sont justement dans des petites villes.', en: 'To a certain extent, I grant you that. But many of our shops are precisely in small towns.', vi: 'Ở một mức độ nào đó, tôi đồng ý với ông. Nhưng nhiều cửa hàng của chúng tôi lại chính là ở các thị trấn nhỏ.' },
          { sp: 'Mme Garnier', fr: '(à Linh) Vous entendez ? Marcel a raison. Votre baguette, je l’ai pétrie cette nuit !', en: '(to Linh) Do you hear that? Marcel is right. Your baguette, I kneaded it last night!', vi: '(nói với Linh) Cháu nghe thấy không? Marcel nói đúng đấy. Chiếc baguette của cháu, cô đã nhào bột từ đêm qua!' }],
          glossary: [['un décret', L('a decree (a government regulation)', 'một nghị định')], ['un additif', L('an additive', 'một chất phụ gia')], ['à toute heure', L('at any time', 'vào bất cứ giờ nào')], ['une reconnaissance', L('a recognition', 'một sự công nhận')]] },
        mcq('w51d02-l-q1', 'listening', 'culture', L('1. Since when has the culture of the baguette been on UNESCO’s list?', '1. Văn hóa bánh mì baguette được UNESCO ghi danh từ năm nào?'), ['1993', '2022', '2005'], 1, L('« Depuis 2022… »', '« Depuis 2022… »')),
        mcq('w51d02-l-q2', 'listening', 'culture', L('2. According to Marcel Roux, what does the decree of 1993 say about the traditional baguette?', '2. Theo ông Marcel Roux, nghị định năm 1993 nói gì về baguette truyền thống?'), ['It may be frozen once', 'Essentially flour, water, salt, yeast or leaven; no additives; never frozen', 'It must weigh one kilo'], 1, L('« Pas d’additifs, et jamais surgelée. »', '« Pas d’additifs, et jamais surgelée. » (không phụ gia, không bao giờ đông lạnh)'), { optionsVi: ['Có thể đông lạnh một lần', 'Về cơ bản là bột, nước, muối, men nở hoặc men tự nhiên; không phụ gia; không bao giờ đông lạnh', 'Phải nặng một ký'] }),
        mcq('w51d02-l-q3', 'listening', 'debate', L('3. How does the manager start his objection?', '3. Ông giám đốc bắt đầu phản bác thế nào?'), ['He insults Marcel Roux', 'He concedes first: « Je comprends ce que vous dites, mais… »', 'He agrees completely'], 1, L('A concession, then « mais ».', 'Một sự nhượng bộ, rồi « mais ».'), { optionsVi: ['Ông ấy xúc phạm ông Roux', 'Ông ấy nhượng bộ trước: « Je comprends ce que vous dites, mais… »', 'Ông ấy hoàn toàn đồng ý'] }),
        mcq('w51d02-l-q4', 'listening', 'debate', L('4. What does Marcel Roux concede?', '4. Ông Marcel Roux nhượng bộ điều gì?'), ['that factory-made bread is cheaper', 'that it tastes the same', 'that villages do not need bakeries'], 0, L('« Oui, c’est vrai, il est moins cher. Toutefois… »', '« Oui, c’est vrai, il est moins cher. Toutefois… »'), { optionsVi: ['rằng bánh mì công nghiệp rẻ hơn', 'rằng nó có cùng hương vị', 'rằng các làng không cần tiệm bánh'] }),
        mcq('w51d02-l-q5', 'listening', 'debate', L('5. « il n’empêche que, dans les villages, quand la boulangerie ferme, c’est la vie qui part » — Marcel Roux…', '5. « il n’empêche que, dans les villages, quand la boulangerie ferme, c’est la vie qui part » — ông Roux…'), ['maintains his view with a new argument', 'changes his mind', 'asks a question'], 0, L('il n’empêche que = all the same: he maintains his view.', 'il n’empêche que = dù sao thì vẫn: ông giữ quan điểm.'), { optionsVi: ['giữ quan điểm với một lý lẽ mới', 'đổi ý', 'đặt một câu hỏi'] }),
        mcq('w51d02-l-q6', 'listening', 'debate', L('6. « Dans une certaine mesure, je vous l’accorde. » — the manager…', '6. « Dans une certaine mesure, je vous l’accorde. » — ông giám đốc…'), ['agrees partly', 'disagrees totally', 'does not understand'], 0, L('A partial concession.', 'Một sự nhượng bộ một phần.'), { optionsVi: ['đồng ý một phần', 'hoàn toàn không đồng ý', 'không hiểu'] }),
        text('w51d02-l-q7', 'listening', 'food', L('7. What did Mme Garnier do last night? (« je l’ai … ») — one word', '7. Đêm qua cô Garnier đã làm gì? (« je l’ai … ») — một từ'), ['pétrie'], L('pétrir: elle l’a pétrie (la baguette: feminine agreement with l’).', 'pétrir: elle l’a pétrie (la baguette: hợp giống cái với l’).'), { frame: 'je l’ai ___' }),
        dictation('w51d02-l-dict1', 'Je comprends ce que vous dites, mais le goût n’est pas le même.', L('A concession, then mais.', 'Một sự nhượng bộ, rồi mais.')),
      ],
    },
    {
      id: 'w51d02-pron', type: 'pronunciation', skill: 'pronunciation', minutes: { 45: 7, 60: 9 }, outcomes: ['o-insistance'],
      title: L('Pronunciation: the accent d’insistance', 'Phát âm: trọng âm nhấn mạnh'),
      steps: [
        info('w51d02-p-i1', L('Stress for emphasis', 'Nhấn để làm nổi bật'), [
          { t: 'p', text: L('Normally French stresses the last syllable of a group. To insist, a speaker can also stress the first syllable of a word, lengthening its first consonant: « c’est FOR-midable », « c’est TO-talement faux », « JA-mais surgelée ». In a word that starts with a vowel, it usually falls on the first syllable that starts with a consonant: « c’est in-CROY-able ». In a debate, use it sparingly: it shows conviction.', 'Bình thường tiếng Pháp nhấn âm tiết cuối của một nhóm từ. Để nhấn mạnh, người nói cũng có thể nhấn âm tiết đầu của một từ, kéo dài phụ âm đầu: « c’est FOR-midable », « c’est TO-talement faux », « JA-mais surgelée ». Với từ bắt đầu bằng nguyên âm, trọng âm thường rơi vào âm tiết đầu tiên bắt đầu bằng phụ âm: « c’est in-CROY-able ». Trong tranh luận, hãy dùng vừa phải: nó thể hiện sự tin chắc.') },
        ]),
        mcq('w51d02-p-e1', 'pronunciation', 'intonation', L('In « C’est totalement faux ! » said with insistence, the extra stress falls on…', 'Trong « C’est totalement faux ! » nói với giọng nhấn mạnh, trọng âm thêm rơi vào…'), ['the first syllable of « totalement »', 'the last syllable of « totalement »', 'the word « c’est »'], 0, L('The first syllable: TO-talement.', 'Âm tiết đầu: TO-talement.'), { optionsVi: ['âm tiết đầu của « totalement »', 'âm tiết cuối của « totalement »', 'từ « c’est »'] }),
        mcq('w51d02-p-e2', 'pronunciation', 'intonation', L('The accent d’insistance expresses…', 'Trọng âm nhấn mạnh thể hiện…'), ['a question', 'emotion or conviction', 'the plural'], 1, L('Conviction, surprise, emotion.', 'Sự tin chắc, ngạc nhiên, cảm xúc.'), { optionsVi: ['một câu hỏi', 'cảm xúc hoặc sự tin chắc', 'số nhiều'] }),
        mcq('w51d02-p-e3', 'pronunciation', 'intonation', L('In a normal, neutral sentence, French stresses…', 'Trong một câu bình thường, trung tính, tiếng Pháp nhấn…'), ['the first syllable of each word', 'the last syllable of each group', 'no syllable at all'], 1, L('Final stress in each rhythm group (week 47).', 'Trọng âm cuối mỗi nhóm nhịp (tuần 47).'), { optionsVi: ['âm tiết đầu của mỗi từ', 'âm tiết cuối của mỗi nhóm', 'không âm tiết nào'] }),
        dictation('w51d02-p-dict1', 'Une vraie baguette n’est jamais surgelée.', L('JA-mais: stress for insistence.', 'JA-mais: nhấn để nhấn mạnh.')),
      ],
    },
    {
      id: 'w51d02-produce', type: 'production', skill: 'speaking', minutes: { 45: 5, 60: 7 }, outcomes: ['o-reagir', 'o-insistance'],
      title: L('Speaking: answer the manager', 'Nói: trả lời ông giám đốc'),
      steps: [
        { id: 'w51d02-s1', kind: 'speak', skill: 'speaking',
          prompt: L('The manager says: « Le pain industriel, c’est aussi du pain. » Concede one point, object with an example, then maintain your view with « il n’empêche que ».', 'Ông giám đốc nói: « Bánh mì công nghiệp cũng là bánh mì. » Hãy nhượng bộ một điểm, phản bác với một ví dụ, rồi giữ quan điểm với « il n’empêche que ».'),
          question: 'Le pain industriel, c’est aussi du pain.', reference: 'Oui, c’est vrai, il est pratique et moins cher. Toutefois, il n’a pas le même goût : par exemple, la baguette de Mme Garnier est encore croustillante le soir. Il n’empêche que, pour moi, le pain artisanal fait partie de la vie du quartier.' },
        { id: 'w51d02-s2', kind: 'speak', skill: 'speaking', optional45: true,
          prompt: L('Say one sentence with an accent d’insistance to show strong conviction.', 'Nói một câu có trọng âm nhấn mạnh để thể hiện sự tin chắc mạnh mẽ.'),
          question: 'Vous êtes sûr ?', reference: 'J’en suis CER-tain : une baguette de tradition n’est JA-mais surgelée.' },
      ],
    },
    {
      id: 'w51d02-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 5, 60: 7 }, outcomes: ['o-reagir'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        mcq('w51d02-c1', 'grammar', 'debate', L('« Pas tout à fait » means…', '« Pas tout à fait » nghĩa là…'), ['not at all', 'not quite', 'absolutely'], 1, L('A nuance, not a refusal.', 'Một sắc thái, không phải sự phủ nhận.'), { optionsVi: ['hoàn toàn không', 'không hẳn', 'hoàn toàn đúng'] }),
        mcq('w51d02-c2', 'vocabulary', 'food', L('A traditional baguette is never…', 'Bánh mì baguette truyền thống không bao giờ…'), ['crusty', 'frozen', 'made with flour'], 1, L('jamais surgelée.', 'jamais surgelée (không bao giờ đông lạnh).'), { optionsVi: ['giòn', 'đông lạnh', 'làm từ bột mì'] }),
        mcq('w51d02-c3', 'grammar', 'exams', L('In the DELF B2 oral, the débat (part 2) lasts…', 'Ở phần thi nói DELF B2, phần tranh luận (phần 2) kéo dài…'), ['10 to 13 minutes', '1 hour', '2 minutes'], 0, L('Débat: 10 à 13 minutes, without preparation (FEI).', 'Tranh luận: 10 đến 13 phút, không có thời gian chuẩn bị (FEI).'), { optionsVi: ['10 đến 13 phút', '1 tiếng', '2 phút'] }),
        mcq('w51d02-c4', 'grammar', 'argument', L('Review (Monday): « Force est de constater que… » belongs to…', 'Ôn (thứ Hai): « Force est de constater que… » thuộc văn phong…'), ['formal, mostly written French', 'slang', 'children’s language'], 0, L('Formal; + indicative.', 'Trang trọng; + indicatif.'), { optionsVi: ['trang trọng, chủ yếu văn viết', 'tiếng lóng', 'ngôn ngữ trẻ em'] }),
      ],
    },
  ],
};

day.provenance.created = '2026-12-02';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-12-02', by: 'Claude (AI acting as French teacher) + automated QA', notes: "Day 2: a radio debate as a model for the débat — conceding, nuancing, maintaining (the manual's phrases; il n'empêche que; pas tout à fait); the accent d'insistance. Story: Tuesday 12 October at the boulangerie Garnier; Marcel Roux on the radio. Culture: the baguette's know-how and culture (UNESCO 2022); the « pain de tradition française » of the 1993 decree (« pour l'essentiel » flour, water, salt, yeast or leaven; no additives; never frozen — checked against the decree). Review: an elided cloze (« c'… ») made one distractor impossible (stem rewritten); **the accent d'insistance rule spoke of a « first consonant » with vowel-initial examples** (now FOR-midable, TO-talement, JA-mais, CER-tain); the leaven restored in a Vietnamese option." };

module.exports = day;
