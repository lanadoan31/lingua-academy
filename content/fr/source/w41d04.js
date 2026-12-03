// Week 41 · Day 4 — Grammar and writing: building a nuanced argument — d'une part… d'autre part, il est vrai que / certes (concede), cependant / or (counter), d'ailleurs (add), par conséquent, en somme, il n'en reste pas moins que (conclude); Benjamin Constant and Kant on lying (1797); Linh's last Thursday video with Bastien; writing « Faut-il toujours dire la vérité ? » in three paragraphs. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-par-consequent', fr: 'par conséquent', pos: 'expression', ipa: 'paʁ kɔ̃.se.kɑ̃', en: 'consequently, therefore', vi: 'do đó, vì vậy',
    ex: { fr: 'La règle a des exceptions ; par conséquent, elle n’est pas absolue.', en: 'The rule has exceptions; therefore it is not absolute.', vi: 'Quy tắc có ngoại lệ; do đó, nó không tuyệt đối.' }, note: L('A careful « donc » (week 35: donc, c’est pourquoi, si bien que).', 'Một cách nói trang trọng của « donc » (tuần 35: donc, c’est pourquoi, si bien que).') },
  { id: 'v-en-somme', fr: 'en somme', pos: 'expression', ipa: 'ɑ̃ sɔm', en: 'in short, all in all', vi: 'tóm lại, nói chung',
    ex: { fr: 'En somme, la vérité est une règle, pas une loi.', en: 'In short, truth is a rule, not a law.', vi: 'Tóm lại, sự thật là một quy tắc, không phải một luật lệ.' }, note: L('Opens a conclusion, like bref (spoken) or pour conclure.', 'Mở đầu phần kết luận, giống bref (văn nói) hoặc pour conclure.') },
  { id: 'v-il-nen-reste', fr: 'il n’en reste pas moins que', pos: 'expression', ipa: 'il nɑ̃ ʁɛst pa mwɛ̃ kə', en: 'the fact remains that, even so', vi: 'dù sao thì vẫn, điều vẫn đúng là',
    ex: { fr: 'Il est vrai que c’est difficile. Il n’en reste pas moins que c’est nécessaire.', en: 'It is true that it is difficult. The fact remains that it is necessary.', vi: 'Đúng là điều đó khó. Dù sao thì nó vẫn cần thiết.' }, note: L('A strong, careful way to come back to your main point after a concession. Followed by the indicative.', 'Một cách mạnh và trang trọng để quay lại ý chính sau khi nhượng bộ. Theo sau là thức trần thuật.') },
  { id: 'v-objection', fr: 'objection', pos: 'noun', gender: 'f', article: 'l’', plural: 'objections', ipa: 'ɔb.ʒɛk.sjɔ̃', en: 'objection', vi: 'sự phản bác, ý phản đối',
    ex: { fr: 'On peut faire une objection à cet argument.', en: 'One can raise an objection to this argument.', vi: 'Có thể đưa ra một ý phản bác đối với lý lẽ này.' }, note: L('faire / répondre à une objection.', 'faire / répondre à une objection = đưa ra / trả lời một ý phản bác.') },
  { id: 'v-refuter', fr: 'réfuter', pos: 'verb', ipa: 'ʁe.fy.te', en: 'to refute, to argue against (and show it is wrong)', vi: 'bác bỏ',
    ex: { fr: 'Pour réfuter un argument, il faut des exemples.', en: 'To refute an argument, you need examples.', vi: 'Để bác bỏ một lý lẽ, cần có ví dụ.' }, note: null },
  { id: 'v-pieux-mensonge', fr: 'pieux mensonge', pos: 'noun', gender: 'm', article: 'le', plural: 'pieux mensonges', ipa: 'pjø mɑ̃.sɔ̃ʒ', en: 'a white lie (a lie told to be kind)', vi: 'lời nói dối vô hại (nói dối vì tốt bụng)',
    ex: { fr: 'Dire « c’est délicieux » à sa grand-mère, c’est un pieux mensonge.', en: 'Saying “it’s delicious” to your grandmother is a white lie.', vi: 'Nói « ngon lắm » với bà là một lời nói dối vô hại.' }, note: L('pieux = pious; here, a lie told with a good intention.', 'pieux = ngoan đạo; ở đây là lời nói dối với ý tốt.') },
  { id: 'v-absolu', fr: 'absolu / absolue', pos: 'adjective', ipa: 'ap.sɔ.ly', en: 'absolute', vi: 'tuyệt đối',
    ex: { fr: 'Pour Kant, l’interdiction de mentir est absolue.', en: 'For Kant, the ban on lying is absolute.', vi: 'Với Kant, việc cấm nói dối là tuyệt đối.' }, note: L('b before s is said [p]: [ap.sɔ.ly].', 'b đứng trước s đọc là [p]: [ap.sɔ.ly].') },
  { id: 'v-exception', fr: 'exception', pos: 'noun', gender: 'f', article: 'l’', plural: 'exceptions', ipa: 'ɛk.sɛp.sjɔ̃', en: 'exception', vi: 'ngoại lệ',
    ex: { fr: 'Mentir doit rester une exception.', en: 'Lying must remain an exception.', vi: 'Nói dối phải là ngoại lệ.' }, note: L('à quelques exceptions près = with a few exceptions.', 'à quelques exceptions près = trừ một vài ngoại lệ.') },
];

const day = {
  ...meta(41, 4, 'b2', L('« Il n’en reste pas moins que… » — writing a nuanced argument', '« Dù sao thì… » — viết một lập luận có sắc thái')),
  prerequisites: ['fr-b2-w41-d03'],
  outcomes: [
    { id: 'o-five-moves', ...L('Build an argument in five moves: give your reasons, concede, counter, add, conclude — with careful connectors.', 'Xây dựng lập luận theo năm bước: nêu lý do, nhượng bộ, phản bác, bổ sung, kết luận — với các từ nối trang trọng.') },
    { id: 'o-essay-truth', ...L('Write a three-paragraph argument on a debate question.', 'Viết một bài lập luận ba đoạn về một câu hỏi tranh luận.') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w41d04-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 6, 60: 8 }, outcomes: ['o-five-moves'],
      title: L('New words: the builder’s tools', 'Từ mới: đồ nghề của người xây dựng lập luận'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w41d04-v-match', 'vocabulary', 'argument', L('Match each word with its meaning.', 'Nối mỗi từ với nghĩa của nó.'),
          [['par conséquent', L('therefore', 'do đó')], ['en somme', L('in short', 'tóm lại')], ['il n’en reste pas moins que', L('the fact remains that', 'dù sao thì vẫn')], ['réfuter', L('to refute', 'bác bỏ')],
           ['une objection', L('an objection', 'ý phản bác')], ['un pieux mensonge', L('a white lie', 'lời nói dối vô hại')], ['une exception', L('an exception', 'ngoại lệ')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        text('w41d04-v-e1', 'vocabulary', 'argument', L('Feminine: une règle ___ (absolute)', 'Giống cái: une règle ___ (tuyệt đối)'), ['absolue'], L('absolu → absolue: add -e.', 'absolu → absolue: thêm -e.'), { frame: 'une règle ___' }),
      ],
    },
    {
      id: 'w41d04-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 13, 60: 17 }, outcomes: ['o-five-moves'],
      title: L('Grammar: an argument in five moves', 'Ngữ pháp: lập luận theo năm bước'),
      grammarTopic: { id: 'g-five-moves', level: 'b2', title: L('A nuanced argument in five moves: give reasons (d’une part… d’autre part), concede (il est vrai que, certes), counter (cependant, toutefois, or), add (d’ailleurs, de plus), conclude (par conséquent, en somme, il n’en reste pas moins que)', 'Lập luận có sắc thái theo năm bước: nêu lý do (d’une part… d’autre part), nhượng bộ (il est vrai que, certes), phản bác (cependant, toutefois, or), bổ sung (d’ailleurs, de plus), kết luận (par conséquent, en somme, il n’en reste pas moins que)') },
      steps: [
        info('w41d04-g-i1', L('Five moves, one paragraph', 'Năm bước, một đoạn văn'), [
          { t: 'objective', text: L('In week 38 you organised a problem and its solutions (with d’une part… d’autre part, de plus, en effet). A B2 argument goes further: you give your reasons, you accept the best objection, you answer it, and you come back to your point — stronger. Each move has its connectors.', 'Ở tuần 38 bạn đã tổ chức một vấn đề và các giải pháp (với d’une part… d’autre part, de plus, en effet). Một lập luận B2 đi xa hơn: bạn nêu lý do, chấp nhận ý phản bác mạnh nhất, trả lời nó, rồi quay lại quan điểm của mình — vững hơn. Mỗi bước có các từ nối riêng.') },
          { t: 'table', head: [L('Move', 'Bước'), L('Connectors', 'Từ nối'), L('Example', 'Ví dụ')], rows: [
            [L('1. give your reasons', '1. nêu lý do'), 'd’une part… d’autre part', 'D’une part, la vérité donne confiance ; d’autre part, un mensonge en appelle un autre.'],
            [L('2. concede the objection', '2. thừa nhận ý phản bác'), 'il est vrai que · certes', 'Il est vrai que la vérité peut blesser.'],
            [L('3. counter it', '3. phản bác lại'), 'cependant · toutefois · or', 'Cependant, un pieux mensonge reste un mensonge.'],
            [L('4. add support', '4. bổ sung'), 'd’ailleurs · de plus · en outre', 'D’ailleurs, on peut être franc sans blesser.'],
            [L('5. conclude', '5. kết luận'), 'par conséquent · en somme · il n’en reste pas moins que', 'Il n’en reste pas moins que mentir doit rester une exception.']] },
          { t: 'p', text: L('Il n’en reste pas moins que is the B2 signature: after a concession, it says « even so, my point stands ». Par conséquent draws a logical result; en somme sums up.', 'Il n’en reste pas moins que là dấu ấn của trình độ B2: sau khi nhượng bộ, nó nói « dù vậy, quan điểm của tôi vẫn đứng vững ». Par conséquent rút ra một kết quả logic; en somme tóm tắt lại.') },
          { t: 'mistakes', rows: [
            ['D’un côté, c’est utile ; d’autre part, c’est agréable.', 'D’une part…, d’autre part… / D’un côté…, de l’autre…', L('Keep the pairs together.', 'Giữ đúng các cặp với nhau.')],
            ['Il n’en reste pas moins que ce soit nécessaire.', 'Il n’en reste pas moins que c’est nécessaire.', L('Indicative after il n’en reste pas moins que.', 'Thức trần thuật sau il n’en reste pas moins que.')],
            ['Par conséquence, …', 'Par conséquent, … / En conséquence, …', L('par conséquent (with -ent).', 'par conséquent (với -ent).')]] },
        ]),
        mcq('w41d04-g-e1', 'grammar', 'argument', L('« D’une part, la vérité donne confiance ; …, un mensonge en appelle souvent un autre. »', '« D’une part, la vérité donne confiance ; …, un mensonge en appelle souvent un autre. » (Một mặt, sự thật tạo ra lòng tin; …, một lời nói dối thường kéo theo lời nói dối khác.)'), ['d’autre part', 'par conséquent', 'or'], 0, L('d’une part… d’autre part: two reasons.', 'd’une part… d’autre part: hai lý do.')),
        mcq('w41d04-g-e2', 'grammar', 'argument', L('Which move is « Il est vrai que la vérité peut blesser »?', '« Il est vrai que la vérité peut blesser » là bước nào?'), ['giving a reason', 'conceding the objection', 'concluding'], 1, L('il est vrai que = you accept a point of the other side.', 'il est vrai que = bạn chấp nhận một điểm của phía bên kia.'), { optionsVi: ['nêu lý do', 'thừa nhận ý phản bác', 'kết luận'] }),
        mcq('w41d04-g-e3', 'grammar', 'argument', L('« La règle a des exceptions ; …, elle n’est pas absolue. »', '« La règle a des exceptions ; …, elle n’est pas absolue. » (Quy tắc có ngoại lệ; …, nó không tuyệt đối.)'), ['d’ailleurs', 'cependant', 'par conséquent'], 2, L('A logical result → par conséquent.', 'Một kết quả logic → par conséquent.')),
        text('w41d04-g-e4', 'grammar', 'argument', L('Complete with four words: « C’est difficile. Il n’en ___ ___ ___ ___ c’est nécessaire. »', 'Hoàn thành bằng bốn từ: « C’est difficile. Il n’en ___ ___ ___ ___ c’est nécessaire. » (Nó khó. Dù sao thì nó vẫn cần thiết.)'), ['reste pas moins que'], L('il n’en reste pas moins que = the fact remains that.', 'il n’en reste pas moins que = dù sao thì vẫn.'), { frame: 'Il n’en ___ c’est nécessaire.' }),
        order('w41d04-g-e5', 'grammar', 'argument', L('Put the five moves in order.', 'Sắp xếp năm bước theo thứ tự.'),
          ['D’une part…', 'Il est vrai que…', 'Cependant…', 'D’ailleurs…', 'En somme…'], L('reasons → concession → counter → support → conclusion.', 'lý do → nhượng bộ → phản bác → bổ sung → kết luận.'), ['Cependant…', 'En somme…', 'D’une part…', 'D’ailleurs…', 'Il est vrai que…']),
        mcq('w41d04-g-e6', 'grammar', 'argument', L('Il n’en reste pas moins que mentir … une exception.', 'Il n’en reste pas moins que mentir … une exception. (Dù sao thì nói dối vẫn phải là ngoại lệ.)'), ['doive rester', 'doit rester', 'devoir rester'], 1, L('Indicative: doit.', 'Thức trần thuật: doit.')),
        match('w41d04-g-e7', 'grammar', 'argument', L('Match each connector with its move.', 'Nối mỗi từ nối với bước của nó.'),
          [['certes', L('concede', 'nhượng bộ')], ['or', L('counter with a new fact', 'phản bác bằng dữ kiện mới')], ['en outre', L('add', 'bổ sung')], ['en somme', L('conclude', 'kết luận')]],
          L('Each move has careful connectors.', 'Mỗi bước có các từ nối trang trọng.')),
        mcq('w41d04-g-e8', 'grammar', 'argument', L('Which conclusion is nuanced, not absolute?', 'Kết luận nào có sắc thái, không tuyệt đối?'), ['En somme, il ne faut jamais mentir, jamais.', 'En somme, il faut toujours mentir pour être poli.', 'En somme, la vérité est la règle ; le pieux mensonge, une exception.'], 2, L('A rule with an exception: that is nuance.', 'Một quy tắc với ngoại lệ: đó là sắc thái.')),
        mcq('w41d04-g-e9', 'grammar', 'argument', L('« Il est vrai que la vérité peut blesser. … on peut être franc sans blesser. » (counter)', '« Il est vrai que la vérité peut blesser. … on peut être franc sans blesser. » (Đúng là sự thật có thể làm tổn thương. … người ta có thể thẳng thắn mà không làm tổn thương. (phản bác))'), ['Toutefois,', 'D’une part,', 'Par conséquent,'], 0, L('After a concession, counter: toutefois.', 'Sau khi nhượng bộ, phản bác: toutefois.')),
      ],
    },
    {
      id: 'w41d04-read', type: 'reading', skill: 'reading', minutes: { 45: 8, 60: 10 }, outcomes: ['o-five-moves'],
      title: L('Reading: a last Thursday video, and Bastien’s paragraph', 'Đọc: cuộc gọi video thứ năm cuối cùng, và đoạn văn của Bastien'),
      steps: [
        { id: 'w41d04-r-d1', kind: 'dialogue', heading: L('« Tu la liras à Lyon »', '« Cậu sẽ đọc nó ở Lyon »'), context: L('Thursday 5 August, 13 h in Lyon — 18 h in Hanoi. Their last Thursday video before Linh flies back. Her suitcase is open behind her.', 'Thứ năm, ngày 5 tháng tám, 13 giờ ở Lyon — 18 giờ ở Hà Nội. Cuộc gọi video thứ năm cuối cùng trước khi Linh bay về. Chiếc vali để mở phía sau cô.'), lines: [
          { sp: 'Bastien', fr: 'Alors, la dernière page de l’album ?', en: 'So, the last page of the album?', vi: 'Thế, trang cuối của cuốn album sao rồi?' },
          { sp: 'Linh', fr: 'Écrite ce matin, en français. Mais je ne te la lis pas : tu la liras à Lyon, avec les autres !', en: 'Written this morning, in French. But I’m not reading it to you: you’ll read it in Lyon, with the others!', vi: 'Viết xong sáng nay, bằng tiếng Pháp. Nhưng mình không đọc cho cậu đâu: cậu sẽ đọc nó ở Lyon, cùng mọi người!' },
          { sp: 'Bastien', fr: 'D’accord. Alors écoute mon paragraphe pour le café philo de demain. Ma conclusion : « Donc, mentir, c’est parfois bien. »', en: 'OK. Then listen to my paragraph for tomorrow’s philosophy café. My conclusion: “So lying is sometimes good.”', vi: 'Được rồi. Vậy nghe đoạn văn của mình cho buổi cà phê triết học ngày mai nhé. Kết luận của mình: « Vậy nên, nói dối đôi khi là tốt. »' },
          { sp: 'Linh', fr: 'Ta conclusion est trop simple. Tu as fait une concession ; maintenant, reviens à ton idée : « Il n’en reste pas moins que mentir doit rester une exception. »', en: 'Your conclusion is too simple. You made a concession; now come back to your idea: “The fact remains that lying must remain an exception.”', vi: 'Kết luận của cậu đơn giản quá. Cậu đã nhượng bộ; giờ hãy quay lại ý của mình: « Dù sao thì nói dối vẫn phải là ngoại lệ. »' },
          { sp: 'Bastien', fr: 'C’est beaucoup mieux. Merci, professeur !', en: 'That’s much better. Thank you, teacher!', vi: 'Hay hơn nhiều. Cảm ơn cô giáo!' },
          { sp: 'Linh', fr: 'Attends, Grand-mère veut te dire quelque chose… Elle dit : « Bonjour, Bastien ! » Et, en vietnamien, que dimanche elle appelle ta grand-mère, comme d’habitude.', en: 'Wait, Grandmother wants to tell you something… She says: “Bonjour, Bastien!” And, in Vietnamese, that on Sunday she’s calling your grandmother, as usual.', vi: 'Chờ chút, Bà muốn nói với cậu điều gì đó… Bà nói: « Bonjour, Bastien! » Và, bằng tiếng Việt, rằng chủ nhật bà sẽ gọi cho bà cậu, như thường lệ.' }],
          glossary: [['une concession', L('a concession (in an argument)', 'sự nhượng bộ (trong lập luận)')], ['comme d’habitude', L('as usual', 'như thường lệ')]] },
        { id: 'w41d04-r-text1', kind: 'reading', heading: L('Bastien’s paragraph — « Faut-il toujours dire la vérité ? »', 'Đoạn văn của Bastien — « Có nên luôn nói thật không? »'), words: 102, origin: 'original',
          intro: L('Bastien’s final version, with Linh’s conclusion. He remembers the example from his philosophy class at the lycée.', 'Bản cuối của Bastien, với kết luận của Linh. Anh nhớ ví dụ từ giờ triết học ở trường trung học.'),
          paras: [
            'D’une part, la vérité donne confiance ; d’autre part, {{un mensonge en appelle souvent un autre|a-appelle}}. Il est vrai que la vérité peut blesser. Pour le philosophe allemand Kant, on ne doit jamais mentir. En 1797, l’écrivain Benjamin Constant {{a critiqué|a-critiquer}} cette règle avec un exemple célèbre : un {{assassin|a-assassin}} vous demande où se cache votre ami. Faut-il lui dire la vérité ? Kant a répondu oui, la même année. Or, dire la vérité à l’assassin, c’est l’aider. Par conséquent, la règle n’est sans doute pas absolue. Il n’en reste pas moins que mentir doit rester une exception.'],
          annotations: {
            'a-critiquer': { fr: 'critiquer', en: 'to criticise', vi: 'phê phán', note: null },
            'a-appelle': { fr: 'un mensonge en appelle un autre', en: 'one lie leads to another', vi: 'lời nói dối này kéo theo lời nói dối khác', note: null },
            'a-assassin': { fr: 'un assassin', en: 'a murderer', vi: 'kẻ sát nhân', note: null } } },
        mcq('w41d04-r-q1', 'reading', 'argument', L('What does Linh change in Bastien’s paragraph?', 'Linh thay đổi gì trong đoạn văn của Bastien?'), ['His conclusion: from « lying is sometimes good » to « lying must remain an exception »', 'His first sentence', 'Nothing'], 0, L('After the concession, come back to the main idea: il n’en reste pas moins que…', 'Sau khi nhượng bộ, quay lại ý chính: il n’en reste pas moins que…'), { optionsVi: ['Kết luận: từ « nói dối đôi khi là tốt » thành « nói dối vẫn phải là ngoại lệ »', 'Câu đầu tiên', 'Không gì cả'] }),
        mcq('w41d04-r-q2', 'reading', 'culture', L('In Constant’s example (1797), who asks the question?', 'Trong ví dụ của Constant (1797), ai đặt câu hỏi?'), ['A teacher', 'A murderer looking for your friend', 'Your grandmother'], 1, L('un assassin vous demande où se cache votre ami.', 'một kẻ sát nhân hỏi bạn của bạn trốn ở đâu.'), { optionsVi: ['Một giáo viên', 'Một kẻ sát nhân đang tìm bạn của bạn', 'Bà của bạn'] }),
        mcq('w41d04-r-q3', 'reading', 'culture', L('What was Kant’s answer?', 'Câu trả lời của Kant là gì?'), ['You may lie to save a friend', 'It depends on the friend', 'You must never lie, even then'], 2, L('pour lui, on ne doit jamais mentir.', 'với ông, không bao giờ được nói dối.'), { optionsVi: ['Được nói dối để cứu bạn', 'Còn tùy người bạn', 'Không bao giờ được nói dối, kể cả khi đó'] }),
        mcq('w41d04-r-q4', 'reading', 'argument', L('Which sentence is the concession in the paragraph?', 'Câu nào là câu nhượng bộ trong đoạn văn?'), ['Il est vrai que la vérité peut blesser.', 'D’une part, la vérité donne confiance.', 'Par conséquent, la règle n’est sans doute pas absolue.'], 0, L('il est vrai que: he accepts the objection before answering it.', 'il est vrai que: anh chấp nhận ý phản bác trước khi trả lời nó.')),
        mcq('w41d04-r-q5', 'reading', 'nuance', L('What will Linh’s grandmother do on Sunday?', 'Chủ nhật, bà của Linh sẽ làm gì?'), ['Fly to Lyon', 'Call Bastien’s grandmother, as usual', 'Read the album'], 1, L('dimanche elle appelle ta grand-mère, comme d’habitude.', 'chủ nhật bà sẽ gọi cho bà cậu, như thường lệ.'), { optionsVi: ['Bay sang Lyon', 'Gọi cho bà của Bastien, như thường lệ', 'Đọc cuốn album'] }),
      ],
    },
    {
      id: 'w41d04-produce', type: 'production', skill: 'writing', minutes: { 45: 12, 60: 16 }, outcomes: ['o-essay-truth', 'o-five-moves'],
      title: L('Writing: « Faut-il toujours dire la vérité ? » in three paragraphs', 'Viết: « Có nên luôn nói thật không? » trong ba đoạn'),
      steps: [
        info('w41d04-w-plan', L('Plan before you write', 'Lập dàn ý trước khi viết'), [
          { t: 'table', head: [L('Paragraph', 'Đoạn'), L('Content', 'Nội dung'), L('Tools', 'Công cụ')], rows: [
            [L('1. Your reasons', '1. Lý do của bạn'), L('two reasons for your position', 'hai lý do cho quan điểm của bạn'), 'd’une part… d’autre part'],
            [L('2. The objection and your answer', '2. Ý phản bác và câu trả lời'), L('the best objection, then your counter', 'ý phản bác mạnh nhất, rồi phản bác lại'), 'il est vrai que · certes · cependant · toutefois · or · d’ailleurs'],
            [L('3. Conclusion', '3. Kết luận'), L('a nuanced position', 'một quan điểm có sắc thái'), 'en somme · par conséquent · il n’en reste pas moins que']] },
        ]),
        { id: 'w41d04-w1', kind: 'write', skill: 'writing',
          prompt: L('Write your answer to « Faut-il toujours dire la vérité ? » (150–190 words) in three paragraphs, following the plan. Use d’une part… d’autre part, one concession (il est vrai que or certes), one careful counter (cependant, toutefois, néanmoins or or), and conclude with en somme, par conséquent or il n’en reste pas moins que.', 'Viết câu trả lời cho « Có nên luôn nói thật không? » (150–190 từ) trong ba đoạn, theo dàn ý. Dùng d’une part… d’autre part, một câu nhượng bộ (il est vrai que hoặc certes), một phản bác trang trọng (cependant, toutefois, néanmoins hoặc or), và kết luận với en somme, par conséquent hoặc il n’en reste pas moins que.'),
          model: 'À mon avis, il faut dire la vérité, mais pas à n’importe quel prix. D’une part, la vérité donne confiance : un ami qui ment une fois, on le croit moins ensuite. D’autre part, un mensonge en appelle souvent un autre, et il faut se souvenir de tout !\n\nIl est vrai que la vérité peut blesser. Si ma grand-mère me prépare un plat que je n’aime pas, je ne vais pas lui dire qu’il est mauvais : ce pieux mensonge ne cache rien de grave. Cependant, tous les mensonges ne sont pas pieux. Quand on cache un problème important à un ami, il ne peut pas le résoudre. D’ailleurs, il l’apprendra probablement un jour, et il sera très déçu.\n\nEn somme, être franc, ce n’est pas blesser : on peut toujours choisir ses mots et le bon moment. Il n’en reste pas moins que mentir doit rester une exception, et la vérité, la règle.',
          hints: [{ re: "(?<![a-zà-ÿœ])d[’']une part(?![a-zà-ÿœ])[\\s\\S]*d[’']autre part", label: L('d’une part… d’autre part', 'd’une part… d’autre part'), miss: L('Give two reasons with d’une part… d’autre part.', 'Nêu hai lý do với d’une part… d’autre part.') },
            { re: "(?<![a-zà-ÿœ])(il est vrai qu|certes(?![a-zà-ÿœ]))", label: L('A concession.', 'Một câu nhượng bộ.'), miss: L('Concede the objection: il est vrai que… / certes…', 'Thừa nhận ý phản bác: il est vrai que… / certes…') },
            { re: "(?<![a-zà-ÿœ])(cependant|toutefois|néanmoins|or,)(?![a-zà-ÿœ])", label: L('A careful counter.', 'Một phản bác trang trọng.'), miss: L('Counter with cependant, toutefois, néanmoins or « Or, ».', 'Phản bác với cependant, toutefois, néanmoins hoặc « Or, ».') },
            { re: "(?<![a-zà-ÿœ])(en somme|par conséquent|il n[’']en reste pas moins)(?![a-zà-ÿœ])", label: L('A careful conclusion.', 'Một kết luận trang trọng.'), miss: L('Conclude with en somme, par conséquent or il n’en reste pas moins que.', 'Kết luận với en somme, par conséquent hoặc il n’en reste pas moins que.') }],
          checklist: [L('Three paragraphs, one job each.', 'Ba đoạn, mỗi đoạn một chức năng.'), L('The objection is accepted before it is answered.', 'Ý phản bác được thừa nhận trước khi được trả lời.'), L('No absolute without nuance in the conclusion.', 'Không có khẳng định tuyệt đối thiếu sắc thái trong kết luận.'), L('150–190 words.', '150–190 từ.')] },
      ],
    },
    {
      id: 'w41d04-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 6, 60: 9 }, outcomes: ['o-five-moves'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        mcq('w41d04-c1', 'grammar', 'argument', L('Which connector concludes?', 'Từ nối nào dùng để kết luận?'), ['d’autre part', 'en somme', 'certes'], 1, L('en somme = in short.', 'en somme = tóm lại.')),
        mcq('w41d04-c2', 'grammar', 'nuance', L('Review from day 3: « Kant a … raison sur un point. » (probably)', 'Ôn ngày 3: « Kant a … raison sur un point. » (có lẽ)'), ['sans doute', 'sans aucun doute', 'à tort'], 0, L('sans doute = probably.', 'sans doute = có lẽ.')),
        mcq('w41d04-c3', 'grammar', 'nuance', L('Review from day 2: « Je suis … d’accord avec Bastien. » (partly)', 'Ôn ngày 2: « Je suis … d’accord avec Bastien. » (một phần)'), ['pas du tout', 'tout à fait', 'en partie'], 2, L('en partie = partly.', 'en partie = một phần.')),
        text('w41d04-c4', 'vocabulary', 'culture', L('Complete: « Pour Kant, on ne doit ___ mentir. » (never)', 'Hoàn thành: « Pour Kant, on ne doit ___ mentir. » (không bao giờ)'), ['jamais'], L('ne… jamais: for Kant, the rule has no exception.', 'ne… jamais: với Kant, quy tắc không có ngoại lệ.'), { frame: 'Pour Kant, on ne doit ___ mentir.' }),
        dictation('w41d04-c5', 'Il n’en reste pas moins que mentir doit rester une exception.', L('il n’en reste [il nɑ̃ ʁɛst]; exception [ɛk.sɛp.sjɔ̃].', 'il n’en reste [il nɑ̃ ʁɛst]; exception [ɛk.sɛp.sjɔ̃].')),
      ],
    },
  ],
};

day.provenance.created = '2026-12-01';

day.provenance.created = '2026-12-01';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-12-01', by: 'Claude (AI acting as French teacher) + automated QA', notes: "The five moves of a nuanced argument (reasons with d'une part… d'autre part — reviewed from week 38 —, concession, counter, addition, conclusion with par conséquent, en somme, il n'en reste pas moins que) through Linh's last Thursday video with Bastien (5 August, 13 h Lyon / 18 h Hanoi; the album's last page written that morning, to be read in Lyon) and Bastien's paragraph on Benjamin Constant and Kant (1797). Review: a false rule (« no et before d'autre part ») replaced; the duplicate vocabulary ID v-dune-part (taught in week 38) removed; the writing model lengthened to the asked 150–190 words and its second paragraph made to counter instead of supporting the concession; Bastien's ad-populum inference replaced (« dire la vérité à l'assassin, c'est l'aider »), Constant now criticises the rule; Philinte no longer misattributed; méchant, créer (untaught) replaced; critiquer and « un mensonge en appelle un autre » glossed; the plan aligned with the five moves; IPA of pieux mensonge fixed; Vietnamese prompts keep the French sentence." };

module.exports = day;
