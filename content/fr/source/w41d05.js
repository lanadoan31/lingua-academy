// Week 41 · Day 5 — Speaking: running and joining a debate at B2 — conceding (je te l'accorde), reformulating (si je te suis bien), asking for reasons (qu'est-ce qui te fait dire ça ?), interrupting politely, refocusing (revenons à nos moutons — la Farce de maître Pathelin), objecting to word games, closing; the group's first café philo at Karim's café; the 1974 TV debate line; the dropped e in fast speech. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-accorder', fr: 'je te l’accorde / je vous l’accorde', pos: 'expression', ipa: 'ʒə tə la.kɔʁd', en: 'I grant you that, I’ll give you that', vi: 'tôi công nhận điều đó',
    ex: { fr: 'C’est difficile, je te l’accorde. Mais c’est possible.', en: 'It is difficult, I grant you. But it is possible.', vi: 'Khó thật, mình công nhận. Nhưng có thể làm được.' }, note: L('From accorder (to grant). te / vous before l’: the usual pronoun order.', 'Từ accorder (công nhận, cho). te / vous đứng trước l’: thứ tự đại từ thông thường.') },
  { id: 'v-si-je-te-suis', fr: 'si je te suis bien / si je vous suis bien', pos: 'expression', ipa: 'si ʒə tə sɥi bjɛ̃', en: 'if I follow you, if I understand you correctly', vi: 'nếu tôi hiểu đúng ý bạn',
    ex: { fr: 'Si je te suis bien, tu es contre les pieux mensonges ?', en: 'If I follow you, you are against white lies?', vi: 'Nếu mình hiểu đúng, cậu phản đối những lời nói dối vô hại à?' }, note: L('suis is from suivre (to follow), not être! « Je ne te suis plus » = I’m lost.', 'suis ở đây là của suivre (theo), không phải être! « Je ne te suis plus » = mình không theo kịp nữa.') },
  { id: 'v-couper-la-parole', fr: 'couper la parole (à)', pos: 'expression', ipa: 'ku.pe la pa.ʁɔl', en: 'to interrupt (someone)', vi: 'ngắt lời (ai)',
    ex: { fr: 'Pardon de te couper la parole, mais c’est important.', en: 'Sorry to interrupt you, but it’s important.', vi: 'Xin lỗi đã ngắt lời cậu, nhưng điều này quan trọng.' }, note: L('Elle m’a coupé la parole = she interrupted me.', 'Elle m’a coupé la parole = cô ấy đã ngắt lời tôi.') },
  { id: 'v-jouer-sur-les-mots', fr: 'jouer sur les mots', pos: 'expression', ipa: 'ʒwe syʁ le mo', en: 'to quibble over words, to twist the meaning of words (to win an argument)', vi: 'bắt bẻ câu chữ, đánh tráo khái niệm (để thắng tranh luận)',
    ex: { fr: 'Un « petit » mensonge ? Tu joues sur les mots !', en: 'A “little” lie? You’re twisting words!', vi: 'Một lời nói dối « nhỏ »? Cậu đang bắt bẻ câu chữ đấy!' }, note: null },
  { id: 'v-revenons-moutons', fr: 'revenons à nos moutons', pos: 'expression', ipa: 'ʁə.və.nɔ̃ a no mu.tɔ̃', en: 'let’s get back to the point (literally: to our sheep)', vi: 'quay lại vấn đề chính (nghĩa đen: quay lại với đàn cừu)',
    ex: { fr: 'Le phở, c’est passionnant, mais revenons à nos moutons.', en: 'Phở is fascinating, but let’s get back to the point.', vi: 'Phở thì thú vị thật, nhưng hãy quay lại vấn đề chính.' }, note: L('Friendly and a little humorous. Neutral: revenons au sujet.', 'Thân thiện và hơi hài hước. Trung tính: revenons au sujet.') },
  { id: 'v-animateur', fr: 'animateur / animatrice', pos: 'noun', gender: 'm', article: 'l’', plural: 'animateurs', ipa: 'a.ni.ma.tœʁ / a.ni.ma.tʁis', en: 'host, facilitator (of a debate, a show)', vi: 'người dẫn, người điều phối (tranh luận, chương trình)',
    ex: { fr: 'L’animateur donne la parole à chacun.', en: 'The host gives everyone the floor.', vi: 'Người điều phối mời từng người phát biểu.' }, note: L('animer un débat = to lead a debate.', 'animer un débat = điều phối một cuộc tranh luận.') },
  { id: 'v-dernier-mot', fr: 'avoir le dernier mot', pos: 'expression', ipa: 'a.vwaʁ lə dɛʁ.nje mo', en: 'to have the last word', vi: 'nói câu cuối cùng, thắng trong tranh luận',
    ex: { fr: 'Ma grand-mère a toujours le dernier mot.', en: 'My grandmother always has the last word.', vi: 'Bà tôi lúc nào cũng là người nói câu cuối.' }, note: null },
  { id: 'v-qui-te-fait-dire', fr: 'qu’est-ce qui te fait dire ça ?', pos: 'expression', ipa: 'kɛs.ki tə fɛ diʁ sa', en: 'what makes you say that?', vi: 'điều gì khiến cậu nói vậy?',
    ex: { fr: 'Les Français adorent débattre ? Qu’est-ce qui te fait dire ça ?', en: 'The French love debating? What makes you say that?', vi: 'Người Pháp mê tranh luận à? Điều gì khiến cậu nói vậy?' }, note: L('Polite with vous: qu’est-ce qui vous fait dire cela ? Asks for reasons, not for a fight.', 'Lịch sự với vous: qu’est-ce qui vous fait dire cela ? Hỏi lý do, không phải để gây gổ.') },
];

const day = {
  ...meta(41, 5, 'b2', L('« Revenons à nos moutons ! » — the café philo', '« Quay lại vấn đề chính! » — buổi cà phê triết học')),
  prerequisites: ['fr-b2-w41-d04'],
  outcomes: [
    { id: 'o-debate-moves', ...L('Take part in a debate at B2: concede, reformulate, ask for reasons, interrupt politely, refocus and close.', 'Tham gia tranh luận ở trình độ B2: nhượng bộ, diễn đạt lại, hỏi lý do, ngắt lời lịch sự, kéo về chủ đề và kết thúc.') },
    { id: 'o-debate-culture', ...L('Recognise famous French debate references: revenons à nos moutons, the 1974 TV debate.', 'Nhận ra các tham chiếu tranh luận nổi tiếng của Pháp: revenons à nos moutons, cuộc tranh luận truyền hình năm 1974.') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w41d05-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 5, 60: 7 }, outcomes: ['o-debate-moves'],
      title: L('New words: the debater’s phrases', 'Từ mới: những cách nói của người tranh luận'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w41d05-v-match', 'vocabulary', 'debate', L('Match each phrase with its meaning.', 'Nối mỗi cụm từ với nghĩa của nó.'),
          [['je te l’accorde', L('I grant you that', 'mình công nhận')], ['si je te suis bien', L('if I follow you', 'nếu mình hiểu đúng')], ['couper la parole', L('to interrupt', 'ngắt lời')], ['jouer sur les mots', L('to twist words', 'bắt bẻ câu chữ')],
           ['revenons à nos moutons', L('back to the point', 'quay lại vấn đề')], ['avoir le dernier mot', L('to have the last word', 'nói câu cuối')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w41d05-v-e1', 'vocabulary', 'debate', L('In « si je te suis bien », suis comes from…', 'Trong « si je te suis bien », suis là của động từ…'), ['être', 'suivre', 'savoir'], 1, L('suivre = to follow: if I follow your idea.', 'suivre = theo: nếu mình theo kịp ý cậu.')),
      ],
    },
    {
      id: 'w41d05-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 9, 60: 12 }, outcomes: ['o-debate-moves'],
      title: L('Grammar for interaction: the debater’s toolbox', 'Ngữ pháp giao tiếp: hộp đồ nghề của người tranh luận'),
      grammarTopic: { id: 'g-debate-b2', level: 'b2', title: L('Debating at B2: conceding (je te l’accorde, tu n’as pas tort), reformulating (si je te suis bien, tu veux dire que…), asking for reasons, interrupting politely, refocusing, objecting to word games, closing', 'Tranh luận ở B2: nhượng bộ (je te l’accorde, tu n’as pas tort), diễn đạt lại (si je te suis bien, tu veux dire que…), hỏi lý do, ngắt lời lịch sự, kéo về chủ đề, phản đối bắt bẻ câu chữ, kết thúc') },
      steps: [
        info('w41d05-g-i1', L('From « Je ne suis pas d’accord » to a real exchange', 'Từ « Tôi không đồng ý » đến một cuộc trao đổi thực sự'), [
          { t: 'objective', text: L('In week 25 you learnt to take and keep the floor; in week 38, to negotiate. At B2 you listen to the other person’s argument, show you understood it, and answer the argument — not the person.', 'Ở tuần 25 bạn đã học giành và giữ lượt nói; ở tuần 38, học thương lượng. Ở B2, bạn lắng nghe lý lẽ của người kia, cho thấy bạn đã hiểu, và trả lời lý lẽ — không phải con người.') },
          { t: 'table', head: [L('Move', 'Động tác'), L('Friends (tu)', 'Bạn bè (tu)'), L('Formal (vous)', 'Trang trọng (vous)')], rows: [
            [L('concede', 'nhượng bộ'), 'Je te l’accorde. · Tu n’as pas tort.', 'Je vous l’accorde. · Vous n’avez pas tort.'],
            [L('reformulate', 'diễn đạt lại'), 'Si je te suis bien, tu veux dire que… ?', 'Si je vous suis bien, vous voulez dire que… ?'],
            [L('ask for reasons', 'hỏi lý do'), 'Qu’est-ce qui te fait dire ça ?', 'Qu’est-ce qui vous fait dire cela ?'],
            [L('interrupt politely', 'ngắt lời lịch sự'), 'Pardon de te couper, mais…', 'Excusez-moi de vous couper la parole, mais…'],
            [L('refocus', 'kéo về chủ đề'), 'Revenons à nos moutons !', 'Revenons au sujet, si vous le voulez bien.'],
            [L('object to a word game', 'phản đối bắt bẻ câu chữ'), 'Tu joues sur les mots !', 'Vous jouez sur les mots.'],
            [L('close', 'kết thúc'), 'Je crois qu’on a fait le tour.', 'Je crois que nous avons fait le tour de la question.']] },
          { t: 'p', text: L('Culture: « Revenons à nos moutons » comes from a fifteenth-century comedy, La Farce de maître Pathelin. In a trial, a cloth merchant keeps mixing up two complaints — the cloth that the lawyer Pathelin took without paying and the sheep his shepherd killed — and the judge says: « Revenons à ces moutons ! » Five centuries later, the French still bring a debate back on track with sheep.', 'Văn hóa: « Revenons à nos moutons » xuất phát từ một vở hài kịch thế kỷ XV, La Farce de maître Pathelin. Trong một phiên xử, một người bán vải cứ lẫn lộn hai chuyện kiện — tấm vải mà luật sư Pathelin lấy không trả tiền và đàn cừu bị người chăn cừu của ông giết — và quan tòa nói: « Hãy quay lại chuyện mấy con cừu này! » Năm thế kỷ sau, người Pháp vẫn dùng đàn cừu để kéo cuộc tranh luận về đúng hướng.') },
          { t: 'mistakes', rows: [
            ['Je le t’accorde.', 'Je te l’accorde.', L('te before le / l’.', 'te đứng trước le / l’.')],
            ['Qu’est-ce que te fait dire ça ?', 'Qu’est-ce qui te fait dire ça ?', L('qui: it is the subject of fait.', 'qui: đây là chủ ngữ của fait.')],
            ['Tu as tort, tu es bête.', 'Je ne suis pas d’accord avec ton argument, parce que…', L('Answer the argument, not the person.', 'Trả lời lý lẽ, không phải con người.')]] },
        ]),
        mcq('w41d05-g-e1', 'grammar', 'debate', L('Your friend’s point is partly right. You concede:', 'Ý của bạn bạn đúng một phần. Bạn nhượng bộ:'), ['Je te l’accorde, mais…', 'Tu joues sur les mots !', 'Revenons à nos moutons.'], 0, L('je te l’accorde = I grant you that.', 'je te l’accorde = mình công nhận điều đó.')),
        mcq('w41d05-g-e2', 'grammar', 'debate', L('You want to check that you understood. You say:', 'Bạn muốn kiểm tra xem mình hiểu đúng chưa. Bạn nói:'), ['Je crois qu’on a fait le tour.', 'Si je te suis bien, tu veux dire que…', 'Tu n’as pas tort.'], 1, L('si je te suis bien = if I follow you.', 'si je te suis bien = nếu mình hiểu đúng ý cậu.')),
        mcq('w41d05-g-e3', 'grammar', 'debate', L('A stranger at the café philo makes a big claim. You ask for reasons (vous):', 'Một người lạ ở buổi cà phê triết học khẳng định một điều lớn. Bạn hỏi lý do (vous):'), ['Qu’est-ce qui te fait dire ça ?', 'Tu as tort.', 'Qu’est-ce qui vous fait dire cela ?'], 2, L('vous to a stranger: qu’est-ce qui vous fait dire cela ?', 'vous với người lạ: qu’est-ce qui vous fait dire cela ?')),
        text('w41d05-g-e4', 'grammar', 'debate', L('Complete: « Qu’est-ce ___ te fait dire ça ? »', 'Hoàn thành: « Qu’est-ce ___ te fait dire ça ? »'), ['qui'], L('qu’est-ce qui: subject of fait.', 'qu’est-ce qui: chủ ngữ của fait.'), { frame: 'Qu’est-ce ___ te fait dire ça ?' }),
        order('w41d05-g-e5', 'grammar', 'debate', L('Put in order: “Sorry to interrupt you, but it’s important.”', 'Sắp xếp: “Xin lỗi đã ngắt lời cậu, nhưng điều này quan trọng.”'),
          ['Pardon de', 'te couper', 'la parole,', 'mais c’est important.'], L('pardon de + infinitive.', 'pardon de + nguyên thể.'), ['la parole,', 'mais c’est important.', 'te couper', 'Pardon de']),
        mcq('w41d05-g-e6', 'grammar', 'debate', L('The debate has drifted to phở recipes. The host says:', 'Cuộc tranh luận đã trôi sang công thức phở. Người điều phối nói:'), ['Revenons à nos moutons !', 'Je te l’accorde.', 'Tu n’as pas tort.'], 0, L('Back to the point — with a smile.', 'Quay lại vấn đề — với một nụ cười.')),
        match('w41d05-g-e7', 'grammar', 'debate', L('Match each phrase with its move.', 'Nối mỗi câu với động tác của nó.'),
          [['Tu n’as pas tort.', L('concede', 'nhượng bộ')], ['Tu joues sur les mots !', L('object to a word game', 'phản đối bắt bẻ câu chữ')], ['Je crois qu’on a fait le tour.', L('close', 'kết thúc')], ['Si je te suis bien…', L('reformulate', 'diễn đạt lại')]],
          L('Each move keeps the debate polite and precise.', 'Mỗi động tác giữ cho cuộc tranh luận lịch sự và chính xác.')),
      ],
    },
    {
      id: 'w41d05-pron', type: 'pronunciation', skill: 'pronunciation', minutes: { 45: 6, 60: 8 }, outcomes: ['o-debate-moves'],
      title: L('Pronunciation: the e that disappears in fast speech', 'Phát âm: chữ e biến mất khi nói nhanh'),
      steps: [
        info('w41d05-p-i1', L('Debates are fast', 'Tranh luận diễn ra nhanh'), [
          { t: 'table', head: [L('Written', 'Viết'), L('Careful', 'Đọc chậm'), L('Fast', 'Nói nhanh')], rows: [
            ['je te l’accorde', '[ʒə tə la.kɔʁd]', '[ʃtə la.kɔʁd]'],
            ['si je te suis bien', '[si ʒə tə sɥi bjɛ̃]', '[si ʃtə sɥi bjɛ̃]'],
            ['qu’est-ce que tu veux dire ?', '[kɛs.kə ty vø diʁ]', '[kɛsk ty vø diʁ]'],
            ['revenons', '[ʁə.və.nɔ̃]', '[ʁəv.nɔ̃]']] },
          { t: 'p', text: L('In fast speech the « e » of je, te, que, re- often disappears. When je meets a voiceless consonant, [ʒ] even becomes [ʃ]: je te → [ʃtə]. Recognise it when you listen; speaking slowly and clearly is always fine.', 'Khi nói nhanh, âm « e » của je, te, que, re- thường biến mất. Khi je gặp một phụ âm vô thanh, [ʒ] còn biến thành [ʃ]: je te → [ʃtə]. Hãy nhận ra nó khi nghe; nói chậm và rõ thì luôn ổn.') },
        ]),
        mcq('w41d05-p-e1', 'pronunciation', 'sounds', L('In fast speech, « je te l’accorde » often sounds like…', 'Khi nói nhanh, « je te l’accorde » thường nghe như…'), ['[ʒə.tə.lə.a.kɔʁd]', '[ʃtə.la.kɔʁd]', '[ʒy.la.kɔʁd]'], 1, L('The e of je drops, and [ʒ] becomes [ʃ] before t; te keeps its e: [ʃtə].', 'Âm e của je rơi mất, và [ʒ] thành [ʃ] trước t; te vẫn giữ âm e: [ʃtə].')),
        mcq('w41d05-p-e2', 'pronunciation', 'sounds', L('How many syllables in fast « revenons »?', '« revenons » nói nhanh có bao nhiêu âm tiết?'), ['two', 'three', 'four'], 0, L('[ʁəv.nɔ̃]: the middle e disappears.', '[ʁəv.nɔ̃]: âm e ở giữa biến mất.'), { optionsVi: ['hai', 'ba', 'bốn'] }),
        dictation('w41d05-p-dict1', 'Si je te suis bien, tu es contre ?', L('si je te suis bien — often [si ʃtə sɥi bjɛ̃].', 'si je te suis bien — thường đọc [si ʃtə sɥi bjɛ̃].'), ['Si je te suis bien tu es contre ?']),
      ],
    },
    {
      id: 'w41d05-listen', type: 'listening', skill: 'listening', minutes: { 45: 10, 60: 13 }, outcomes: ['o-debate-moves', 'o-debate-culture'],
      title: L('Listening: the first café philo', 'Nghe: buổi cà phê triết học đầu tiên'),
      steps: [
        { id: 'w41d05-l-d1', kind: 'dialogue', heading: L('« Faut-il toujours dire la vérité ? »', '« Có nên luôn nói thật không? »'), context: L('Friday 6 August, 18 h, on the terrace of Karim’s café. Hugo leads the debate. Mei, Minh, Yuki, Kenji, Sofia and Bastien each have a drink — the boss’s condition. Karim, whose shift starts at 19 h, has come early and listens from the next table.', 'Thứ sáu, ngày 6 tháng tám, 18 giờ, trên sân hiên quán cà phê của Karim. Hugo điều phối cuộc tranh luận. Mei, Minh, Yuki, Kenji, Sofia và Bastien mỗi người có một đồ uống — điều kiện của ông chủ. Karim, 19 giờ mới vào ca, đến sớm và ngồi nghe ở bàn bên cạnh.'), lines: [
          { sp: 'Hugo', fr: 'Bienvenue au premier café philo du quartier ! Une règle : on lève la main, et on répond aux arguments, pas aux personnes. Sofia, tu commences ?', en: 'Welcome to the neighbourhood’s first philosophy café! One rule: raise your hand, and answer the arguments, not the people. Sofia, will you start?', vi: 'Chào mừng đến buổi cà phê triết học đầu tiên của khu phố! Một quy tắc: giơ tay, và trả lời lý lẽ, không trả lời con người. Sofia, cậu mở đầu nhé?' },
          { sp: 'Sofia', fr: 'À l’hôpital, je dis la vérité aux patients. En France, depuis 2002, la loi dit que le patient a le droit d’être informé sur sa santé. Toutefois, on choisit les mots… et le moment.', en: 'At the hospital I tell patients the truth. In France, since 2002, the law has said that patients have the right to be informed about their health. However, we choose the words… and the moment.', vi: 'Ở bệnh viện, mình nói thật với bệnh nhân. Ở Pháp, từ năm 2002, luật quy định bệnh nhân có quyền được thông tin về sức khỏe của mình. Tuy nhiên, người ta chọn lời… và chọn thời điểm.' },
          { sp: 'Minh', fr: 'Je te l’accorde. Mais avec ma grand-mère, à Hué, je mens : son plat est toujours « délicieux » !', en: 'I grant you that. But with my grandmother, in Hue, I lie: her dish is always “delicious”!', vi: 'Mình công nhận. Nhưng với bà mình ở Huế, mình nói dối: món của bà lúc nào cũng « ngon lắm »!' },
          { sp: 'Bastien', fr: 'Un pieux mensonge, ce n’est pas vraiment un mensonge.', en: 'A white lie isn’t really a lie.', vi: 'Một lời nói dối vô hại thì không hẳn là nói dối.' },
          { sp: 'Mei', fr: 'Qu’est-ce qui te fait dire ça ? Pour moi, tu joues sur les mots : un mensonge reste un mensonge.', en: 'What makes you say that? For me, you’re twisting words: a lie is still a lie.', vi: 'Điều gì khiến cậu nói vậy? Với mình, cậu đang bắt bẻ câu chữ: nói dối vẫn là nói dối.' },
          { sp: 'Bastien', fr: 'L’intention. Si je te suis bien, pour toi, l’intention ne compte pas ?', en: 'The intention. If I follow you, for you the intention doesn’t count?', vi: 'Ý định. Nếu mình hiểu đúng, với cậu ý định không quan trọng à?' },
          { sp: 'Minh', fr: 'D’ailleurs, le phở de ma grand-mère, il est vraiment délicieux, avec du bouillon de bœuf qui cuit toute la nuit…', en: 'Besides, my grandmother’s phở really is delicious, with beef broth that cooks all night…', vi: 'Vả lại, phở của bà mình ngon thật đấy, với nước dùng bò ninh cả đêm…' },
          { sp: 'Hugo', fr: 'Minh, revenons à nos moutons !', en: 'Minh, let’s get back to the point!', vi: 'Minh, quay lại vấn đề chính đi!' },
          { sp: 'Kenji', fr: 'Pardon de te couper, Hugo, mais Minh a donné un bon exemple : il ne ment pas toujours !', en: 'Sorry to interrupt, Hugo, but Minh gave a good example: he doesn’t always lie!', vi: 'Xin lỗi ngắt lời cậu, Hugo, nhưng Minh vừa đưa ra một ví dụ hay: cậu ấy đâu phải lúc nào cũng nói dối!' },
          { sp: 'Karim', fr: 'Moi, je ne participe pas : mon service commence à 19 h. Mais mon père répète toujours une phrase d’un débat à la télévision, en 1974 : « Vous n’avez pas le monopole du cœur. »', en: 'I’m not taking part: my shift starts at 7 p.m. But my father always repeats a line from a TV debate in 1974: “You do not have a monopoly on the heart.”', vi: 'Mình không tham gia đâu: 19 giờ mình mới vào ca. Nhưng bố mình luôn nhắc một câu trong một cuộc tranh luận trên truyền hình năm 1974: « Ông không độc quyền trái tim. »' },
          { sp: 'Yuki', fr: 'Alors notre conclusion ? La vérité, oui, mais avec du cœur ?', en: 'So our conclusion? Truth, yes, but with heart?', vi: 'Vậy kết luận của chúng ta? Sự thật, có, nhưng bằng tấm lòng?' },
          { sp: 'Hugo', fr: 'Je crois qu’on a fait le tour. Et c’est Yuki qui a le dernier mot !', en: 'I think we’ve covered it. And Yuki has the last word!', vi: 'Mình nghĩ chúng ta đã bàn hết rồi. Và Yuki là người nói câu cuối!' },
          { sp: 'Hugo (lit un message de Linh reçu à 17 h 45)', fr: 'Je suis à l’aéroport de Hanoï. Bon débat ! Et Minh, pas de phở pendant le café philo…', en: '(Linh’s message, 5.45 p.m.) I’m at Hanoi airport. Have a good debate! And Minh, no phở during the philosophy café…', vi: '(Tin nhắn của Linh, 17 giờ 45) Mình đang ở sân bay Hà Nội. Tranh luận vui nhé! Còn Minh, không được nói về phở trong buổi cà phê triết học đâu…' }],
          glossary: [['lever la main', L('to raise one’s hand', 'giơ tay')], ['un patient', L('a patient (in hospital)', 'bệnh nhân')], ['la loi', L('the law', 'luật pháp')], ['informé', L('informed', 'được thông tin')], ['l’intention', L('the intention', 'ý định')], ['le bouillon de bœuf', L('beef broth', 'nước dùng bò')], ['le monopole du cœur', L('the monopoly on the heart — a famous line from the 1974 presidential TV debate (Valéry Giscard d’Estaing to François Mitterrand)', 'độc quyền trái tim — một câu nổi tiếng trong cuộc tranh luận tổng thống trên truyền hình năm 1974 (Valéry Giscard d’Estaing nói với François Mitterrand)')], ['faire le tour (de la question)', L('to cover all sides (of a question)', 'bàn hết mọi khía cạnh (của vấn đề)')]] },
        mcq('w41d05-l-q1', 'listening', 'debate', L('What is the rule of the café philo?', 'Quy tắc của buổi cà phê triết học là gì?'), ['Speak as fast as possible', 'Raise your hand; answer arguments, not people', 'Only Hugo speaks'], 1, L('on lève la main, et on répond aux arguments, pas aux personnes.', 'giơ tay, và trả lời lý lẽ, không trả lời con người.'), { optionsVi: ['Nói càng nhanh càng tốt', 'Giơ tay; trả lời lý lẽ, không trả lời con người', 'Chỉ Hugo được nói'] }),
        mcq('w41d05-l-q2', 'listening', 'culture', L('What does Sofia say about French law since 2002?', 'Sofia nói gì về luật của Pháp từ năm 2002?'), ['Patients have the right to be informed about their health', 'Nurses must not speak to patients', 'Doctors may always lie'], 0, L('le patient a le droit d’être informé sur sa santé — toutefois, on choisit les mots.', 'bệnh nhân có quyền được thông tin về sức khỏe — tuy nhiên, người ta chọn lời.'), { optionsVi: ['Bệnh nhân có quyền được thông tin về sức khỏe của mình', 'Y tá không được nói chuyện với bệnh nhân', 'Bác sĩ luôn được phép nói dối'] }),
        mcq('w41d05-l-q3', 'listening', 'debate', L('Mei says « Tu joues sur les mots ! » Why?', 'Mei nói « Tu joues sur les mots ! » (Cậu đang bắt bẻ câu chữ) Vì sao?'), ['Bastien made a pun', 'Bastien says a white lie is not really a lie', 'Bastien spoke Vietnamese'], 1, L('For Mei, calling it « pieux » does not change what it is.', 'Với Mei, gọi nó là « vô hại » không thay đổi bản chất của nó.'), { optionsVi: ['Bastien vừa chơi chữ', 'Bastien nói lời nói dối vô hại không hẳn là nói dối', 'Bastien nói tiếng Việt'] }),
        mcq('w41d05-l-q4', 'listening', 'debate', L('Why does Hugo say « revenons à nos moutons »?', 'Vì sao Hugo nói « revenons à nos moutons »?'), ['Minh is talking about phở broth instead of the question', 'Somebody ordered lamb', 'It is time to go home'], 0, L('Minh drifts to the recipe: back to the point!', 'Minh lạc sang công thức nấu ăn: quay lại vấn đề!'), { optionsVi: ['Minh nói về nước dùng phở thay vì câu hỏi', 'Có người gọi món thịt cừu', 'Đã đến giờ về'] }),
        mcq('w41d05-l-q5', 'listening', 'culture', L('Where does Karim’s line « Vous n’avez pas le monopole du cœur » come from?', 'Câu « Vous n’avez pas le monopole du cœur » của Karim đến từ đâu?'), ['A song by Piaf', 'A TV debate in 1974', 'A play by Molière'], 1, L('d’un débat à la télévision, en 1974 — the presidential debate.', 'từ một cuộc tranh luận trên truyền hình năm 1974 — cuộc tranh luận tổng thống.'), { optionsVi: ['Một bài hát của Piaf', 'Một cuộc tranh luận truyền hình năm 1974', 'Một vở kịch của Molière'] }),
        mcq('w41d05-l-q6', 'listening', 'debate', L('Who has the last word?', 'Ai là người nói câu cuối?'), ['Hugo', 'Linh', 'Yuki'], 2, L('Yuki’s conclusion: la vérité, oui, mais avec du cœur.', 'Kết luận của Yuki: sự thật, có, nhưng bằng tấm lòng.')),
      ],
    },
    {
      id: 'w41d05-speak', type: 'speaking', skill: 'speaking', minutes: { 45: 10, 60: 13 }, outcomes: ['o-debate-moves'],
      title: L('Speaking: your turn at the café philo', 'Nói: đến lượt bạn ở buổi cà phê triết học'),
      steps: [
        { id: 'w41d05-s1', kind: 'speak', skill: 'speaking',
          prompt: L('Someone makes a point you partly accept. Concede with « je te l’accorde », then counter with an argument.', 'Ai đó nêu một ý mà bạn chấp nhận một phần. Nhượng bộ với « je te l’accorde », rồi phản bác bằng một lý lẽ.'),
          question: 'La vérité, ça blesse. Donc il vaut mieux se taire.', reference: 'La vérité peut blesser, je te l’accorde. Cependant, se taire, ce n’est pas toujours mieux : un ami a besoin de savoir.' },
        { id: 'w41d05-s2', kind: 'speak', skill: 'speaking',
          prompt: L('A stranger at the café philo says something vague. Reformulate it with « Si je vous suis bien » to check, then ask for reasons.', 'Một người lạ ở buổi cà phê triết học nói một điều mơ hồ. Diễn đạt lại với « Si je vous suis bien » để kiểm tra, rồi hỏi lý do.'),
          question: 'Moi, je pense que la politesse, c’est un mensonge.', reference: 'Si je vous suis bien, vous voulez dire que les gens polis ne sont pas sincères ? Qu’est-ce qui vous fait dire cela ?' },
        { id: 'w41d05-s3', kind: 'speak', skill: 'speaking',
          prompt: L('You are the host. A participant talks about cooking for two minutes. Interrupt politely and bring the debate back to the question.', 'Bạn là người điều phối. Một người tham gia nói về nấu ăn suốt hai phút. Ngắt lời lịch sự và kéo cuộc tranh luận về câu hỏi.'),
          question: 'Et pour le bouillon, il faut cuire le bœuf toute la nuit, avec des oignons…', reference: 'Pardon de te couper, Minh, c’est passionnant, mais revenons à nos moutons : faut-il toujours dire la vérité ?' },
        { id: 'w41d05-s4', kind: 'speak', skill: 'speaking', optional45: true,
          prompt: L('Close the debate as the host: say you have covered the question, sum up in one nuanced sentence, and thank everyone.', 'Kết thúc cuộc tranh luận với vai trò người điều phối: nói rằng đã bàn hết vấn đề, tóm tắt bằng một câu có sắc thái, và cảm ơn mọi người.'),
          question: 'Il est 19 h. On s’arrête ?', reference: 'Je crois qu’on a fait le tour. En somme, la vérité reste la règle, mais il faut choisir les mots et le moment. Merci à tous, et merci à Karim !' },
      ],
    },
    {
      id: 'w41d05-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 5, 60: 7 }, outcomes: ['o-debate-moves'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        mcq('w41d05-c1', 'grammar', 'debate', L('Which phrase is polite to a stranger?', 'Câu nào lịch sự với người lạ?'), ['Tu joues sur les mots !', 'Qu’est-ce qui te fait dire ça ?', 'Je vous l’accorde, mais…'], 2, L('vous to a stranger: je vous l’accorde.', 'vous với người lạ: je vous l’accorde.')),
        mcq('w41d05-c2', 'vocabulary', 'culture', L('« Revenons à nos moutons » comes from…', '« Revenons à nos moutons » xuất phát từ…'), ['a fifteenth-century comedy, La Farce de maître Pathelin', 'a song by Brel', 'a 1974 TV debate'], 0, L('The judge in the sheep trial: « Revenons à ces moutons ! »', 'Quan tòa trong vụ xử trộm cừu: « Revenons à ces moutons ! »'), { optionsVi: ['một vở hài kịch thế kỷ XV, La Farce de maître Pathelin', 'một bài hát của Brel', 'một cuộc tranh luận truyền hình năm 1974'] }),
        mcq('w41d05-c3', 'grammar', 'argument', L('Review from day 4: « La règle a des exceptions ; …, elle n’est pas absolue. »', 'Ôn ngày 4: « La règle a des exceptions ; …, elle n’est pas absolue. » (Quy tắc có ngoại lệ; …, nó không tuyệt đối.)'), ['d’autre part', 'certes', 'par conséquent'], 2, L('A logical result: par conséquent.', 'Một kết quả logic: par conséquent.')),
        text('w41d05-c4', 'grammar', 'debate', L('Complete: « Pardon de te ___ la parole. » (to interrupt)', 'Hoàn thành: « Pardon de te ___ la parole. » (ngắt lời)'), ['couper'], L('couper la parole à quelqu’un = to interrupt.', 'couper la parole à quelqu’un = ngắt lời ai đó.'), { frame: 'Pardon de te ___ la parole.' }),
      ],
    },
  ],
};

day.provenance.created = '2026-12-01';

day.provenance.created = '2026-12-01';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-12-01', by: 'Claude (AI acting as French teacher) + automated QA', notes: "Debating at B2 (je te l'accorde, si je te suis bien, qu'est-ce qui te fait dire ça ?, pardon de te couper, revenons à nos moutons, tu joues sur les mots, on a fait le tour) and the dropped e in fast speech, through the group's first café philo at Karim's café (Friday 6 August, 18 h). Culture: La Farce de maître Pathelin, the 1974 TV debate line (Giscard d'Estaing to Mitterrand), the 2002 patients' rights law. Review: jouer sur les mots glossed as 'twist words' and Vietnamese « bắt bẻ câu chữ » so it no longer collides with the pun distractor; « avec du cœur » no longer « bằng cả trái tim »; the Pathelin story told precisely (two complaints mixed up); an unrealistic error row replaced (« Je le t'accorde »); Mei asks for reasons before judging; Karim's shift starts at 19 h, so he listens before work; Linh's 17 h 45 message is read out by Hugo; cannelle/anis/gingembre and épices removed from a speaking prompt." };

module.exports = day;
