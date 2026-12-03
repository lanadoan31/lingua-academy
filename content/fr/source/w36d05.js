// Week 36 · Day 5 — Speaking: the results arrive (personal passive: j’ai été reçue), announcing and reacting; technology at the table and the right to disconnect. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-etre-recu', fr: 'être reçu(e) (à un examen)', pos: 'phrase', ipa: 'ɛtʁ ʁə.sy', en: 'to pass (an exam)', vi: 'thi đỗ, đậu (một kỳ thi)',
    ex: { fr: 'Linh a été reçue à l’examen de fin d’année.', en: 'Linh passed the end-of-year exam.', vi: 'Linh đã thi đỗ kỳ thi cuối năm.' }, note: L('A passive of recevoir. Same meaning as réussir un examen.', 'Một dạng bị động của recevoir. Cùng nghĩa với réussir un examen.') },
  { id: 'v-attestation', fr: 'attestation', pos: 'noun', gender: 'f', article: 'l’', plural: 'attestations', ipa: 'a.tɛs.ta.sjɔ̃', en: 'certificate (official paper that confirms something)', vi: 'giấy chứng nhận, giấy xác nhận',
    ex: { fr: 'L’attestation sera envoyée par courrier en septembre.', en: 'The certificate will be sent by post in September.', vi: 'Giấy chứng nhận sẽ được gửi qua bưu điện vào tháng chín.' }, note: null },
  { id: 'v-batterie', fr: 'batterie', pos: 'noun', gender: 'f', article: 'la', plural: 'batteries', ipa: 'bat.ʁi', en: 'battery (phone, car)', vi: 'pin, ắc quy',
    ex: { fr: 'Mon téléphone n’a plus de batterie !', en: 'My phone is out of battery!', vi: 'Điện thoại của mình hết pin rồi!' }, note: L('Also the drums in a band: jouer de la batterie.', 'Cũng có nghĩa là bộ trống: jouer de la batterie.') },
  { id: 'v-recharger', fr: 'recharger', pos: 'verb', ipa: 'ʁə.ʃaʁ.ʒe', en: 'to recharge', vi: 'sạc lại',
    ex: { fr: 'Je peux recharger mon téléphone ici ?', en: 'Can I charge my phone here?', vi: 'Tôi có thể sạc điện thoại ở đây không?' }, note: L('Like manger: nous rechargeons.', 'Giống manger: nous rechargeons.') },
  { id: 'v-connecte', fr: 'connecté / connectée', pos: 'adjective', ipa: 'kɔ.nɛk.te', en: 'connected, online', vi: 'được kết nối, trực tuyến',
    ex: { fr: 'On est connectés toute la journée — même à table.', en: 'We’re connected all day — even at the table.', vi: 'Chúng ta kết nối cả ngày — kể cả lúc ngồi ăn.' }, note: null },
  { id: 'v-deconnexion', fr: 'déconnexion', pos: 'noun', gender: 'f', article: 'la', plural: 'déconnexions', ipa: 'de.kɔ.nɛk.sjɔ̃', en: 'disconnection, switching off', vi: 'sự ngắt kết nối',
    ex: { fr: 'En France, on parle du « droit à la déconnexion ».', en: 'In France people talk about “the right to disconnect”.', vi: 'Ở Pháp người ta nói về « quyền được ngắt kết nối ».' }, note: L('Spelled with x: connexion, déconnexion (English spells it differently).', 'Viết với x: connexion, déconnexion (khác với cách viết trong tiếng Anh).') },
  { id: 'v-reseaux-sociaux', fr: 'réseaux sociaux', pos: 'noun', gender: 'm', article: 'les', plural: 'réseaux sociaux', ipa: 'ʁe.zo so.sjo', en: 'social media', vi: 'mạng xã hội',
    ex: { fr: 'Les résultats ne sont pas postés sur les réseaux sociaux.', en: 'The results are not posted on social media.', vi: 'Kết quả không được đăng lên mạng xã hội.' }, note: L('Almost always plural: les réseaux sociaux.', 'Gần như luôn ở số nhiều: les réseaux sociaux.') },
  { id: 'v-appel-video', fr: 'appel vidéo', pos: 'noun', gender: 'm', article: 'l’', plural: 'appels vidéo', ipa: 'a.pɛl vi.de.o', en: 'video call', vi: 'cuộc gọi video',
    ex: { fr: 'Le jeudi, Linh et Bastien feront un appel vidéo.', en: 'On Thursdays Linh and Bastien will do a video call.', vi: 'Các thứ năm, Linh và Bastien sẽ gọi video.' }, note: L('vidéo does not change in the plural here: des appels vidéo.', 'vidéo không đổi ở số nhiều trong cụm này: des appels vidéo.') },
];

const day = {
  ...meta(36, 5, 'b1', L('« Reçue ! » — the results, and the phone at the table', '« Đỗ rồi! » — kết quả thi, và chiếc điện thoại trên bàn ăn')),
  prerequisites: ['fr-b1-w36-d04'],
  outcomes: [
    { id: 'o-personal-passive', ...L('Announce news about yourself with the passive (j’ai été reçue, nous avons été invités) and react warmly.', 'Báo tin về bản thân bằng thể bị động (j’ai été reçue, nous avons été invités) và đáp lại nồng nhiệt.') },
    { id: 'o-debate-tech', ...L('Discuss technology in daily life the French way: the phone at the table, the right to disconnect.', 'Thảo luận về công nghệ trong đời sống kiểu Pháp: điện thoại trên bàn ăn, quyền được ngắt kết nối.') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w36d05-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 5, 60: 7 }, outcomes: ['o-personal-passive'],
      title: L('New words: results and screens', 'Từ mới: kết quả và màn hình'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w36d05-v-match', 'vocabulary', 'technology', L('Match each word with its meaning.', 'Nối mỗi từ với nghĩa của nó.'),
          [['être reçu', L('to pass an exam', 'thi đỗ')], ['l’attestation', L('certificate', 'giấy chứng nhận')], ['la batterie', L('battery', 'pin')], ['recharger', L('to recharge', 'sạc lại')],
           ['connecté', L('connected', 'được kết nối')], ['la déconnexion', L('switching off', 'ngắt kết nối')], ['les réseaux sociaux', L('social media', 'mạng xã hội')], ['l’appel vidéo', L('video call', 'cuộc gọi video')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w36d05-v-e1', 'vocabulary', 'exams', L('« J’ai été reçu ! » means…', '« J’ai été reçu ! » nghĩa là…'), ['I failed!', 'I got a letter!', 'I passed!'], 2, L('être reçu à un examen = to pass it.', 'être reçu à un examen = thi đỗ.'), { optionsVi: ['Tôi trượt rồi!', 'Tôi nhận được thư!', 'Tôi đỗ rồi!'] }),
      ],
    },
    {
      id: 'w36d05-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 7, 60: 9 }, outcomes: ['o-personal-passive'],
      title: L('Grammar for interaction: news about me, in the passive', 'Ngữ pháp giao tiếp: tin về tôi, ở thể bị động'),
      grammarTopic: { id: 'g-personal-passive', level: 'b1', title: L('The personal passive for news (j’ai été reçue, nous avons été invités) and reactions', 'Thể bị động cá nhân để báo tin (j’ai été reçue, nous avons été invités) và cách đáp lại') },
      steps: [
        info('w36d05-g-i1', L('When the news happens TO you', 'Khi tin vui xảy đến VỚI bạn'), [
          { t: 'table', head: [L('News', 'Tin'), L('Passive', 'Bị động'), L('Reaction', 'Đáp lại')], rows: [
            [L('the exam', 'kỳ thi'), 'J’ai été reçue !', 'Félicitations ! Bravo !'],
            [L('a choice', 'một lựa chọn'), 'Mon histoire a été choisie.', 'C’est génial, je suis tellement content pour toi !'],
            [L('an invitation', 'một lời mời'), 'Nous avons été invités à Grenoble.', 'Quelle chance !'],
            [L('everyone', 'tất cả'), 'Nous avons tous été reçus.', 'On fête ça !']] },
          { t: 'p', text: L('Agreement is the speaker’s: a woman says j’ai été reçue, a man j’ai été reçu — they sound the same [ʁə.sy]; a mixed group, nous avons été reçus. In nous avons tous été reçus, tous is a pronoun: say the s [tus].', 'Sự hợp giống số theo người nói: phụ nữ nói j’ai été reçue, nam giới j’ai été reçu — đọc giống nhau [ʁə.sy]; một nhóm có cả nam và nữ: nous avons été reçus. Trong nous avons tous été reçus, tous là đại từ: đọc cả chữ s [tus].') },
        ]),
        mcq('w36d05-g-e1', 'grammar', 'passive', L('Yuki writes: « J’ai été … ! »', 'Yuki viết: « J’ai été … ! »'), ['reçu', 'reçue', 'reçus'], 1, L('Yuki is a woman → reçue.', 'Yuki là nữ → reçue.')),
        text('w36d05-g-e2', 'grammar', 'passive', L('Minh, Linh and Mei: « Nous avons tous été ___ ! » (recevoir)', 'Minh, Linh và Mei: « Nous avons tous été ___ ! » (recevoir)'), ['reçus'], L('A mixed group → masculine plural: reçus.', 'Nhóm có cả nam và nữ → giống đực số nhiều: reçus.'), { frame: 'Nous avons tous été ___ !' }),
        mcq('w36d05-g-e3', 'grammar', 'passive', L('A friend says: « Mon histoire a été choisie ! » The best reaction:', 'Một người bạn nói: « Mon histoire a été choisie ! » Cách đáp lại hay nhất:'), ['Ah bon. Et alors ?', 'Félicitations, je suis tellement content pour toi !', 'Tu as été choisie par qui ?'], 1, L('Warmth first — the questions can wait.', 'Nồng nhiệt trước — câu hỏi để sau.')),
      ],
    },
    {
      id: 'w36d05-pron', type: 'pronunciation', skill: 'pronunciation', minutes: { 45: 6, 60: 8 }, outcomes: ['o-personal-passive'],
      title: L('Pronunciation: one person or several?', 'Phát âm: một người hay nhiều người?'),
      steps: [
        info('w36d05-p-i1', L('Listen to the verb, not the participle', 'Nghe động từ, đừng nghe phân từ'), [
          { t: 'p', text: L('reçu, reçue, reçus sound the same. To hear how many people, listen to avoir: il a été [i.la.e.te] — one; ils‿ont été [il.zɔ̃.te.te] — several (liaison [z], then an optional [t]). Nous‿avons été [nu.za.vɔ̃.e.te]; in careful speech also avons‿été [nu.za.vɔ̃.ze.te] (optional liaison).', 'reçu, reçue, reçus đọc giống nhau. Để biết có mấy người, hãy nghe avoir: il a été [i.la.e.te] — một người; ils‿ont été [il.zɔ̃.te.te] — nhiều người (nối âm [z], rồi [t] không bắt buộc). Nous‿avons été [nu.za.vɔ̃.e.te]; khi nói cẩn thận còn có avons‿été [nu.za.vɔ̃.ze.te] (nối âm không bắt buộc).') },
        ]),
        mcq('w36d05-p-e1', 'pronunciation', 'passive', L('Listen. One person or several?', 'Nghe. Một người hay nhiều người?'), ['One person', 'Several people'], 1, L('[il.zɔ̃.te.te] — ils ont été: several.', '[il.zɔ̃.te.te] — ils ont été: nhiều người.'), { optionsVi: ['Một người', 'Nhiều người'], audio: 'Ils ont été reçus.' }),
        mcq('w36d05-p-e2', 'pronunciation', 'passive', L('Listen. One person or several?', 'Nghe. Một người hay nhiều người?'), ['One person', 'Several people'], 0, L('[i.la.e.te] — il a été: one.', '[i.la.e.te] — il a été: một người.'), { optionsVi: ['Một người', 'Nhiều người'], audio: 'Il a été reçu.' }),
        dictation('w36d05-p-dict1', 'Nous avons tous été reçus.', L('nous‿avons: liaison [z]; tous with its s pronounced, linked to été [tu.se.te].', 'nous‿avons: nối âm [z]; tous đọc cả s, nối với été [tu.se.te].')),
      ],
    },
    {
      id: 'w36d05-speak', type: 'speaking', skill: 'speaking', minutes: { 45: 21, 60: 28 }, outcomes: ['o-personal-passive', 'o-debate-tech'],
      title: L('Speaking: results day', 'Nói: ngày có kết quả'),
      steps: [
        { id: 'w36d05-l-d1', kind: 'dialogue', heading: L('L’e-mail de 11 h', 'Email lúc 11 giờ'), context: L('Friday 2 July, 11 h, the office. Linh’s phone vibrates: an email from the language school. She reads it aloud to Camille.', 'Thứ sáu, ngày 2 tháng bảy, 11 giờ, văn phòng. Điện thoại của Linh rung: một email từ trường ngôn ngữ. Cô đọc to cho Camille nghe.'), lines: [
          { sp: 'Linh', fr: '« Madame, nous avons le plaisir de vous annoncer que vous avez été reçue à l’examen de fin d’année. Vos copies ont été corrigées par deux examinateurs. Votre attestation vous sera envoyée par courrier en septembre. Cordialement. »', en: '“Madam, we are pleased to inform you that you have passed the end-of-year exam. Your papers were marked by two examiners. Your certificate will be sent to you by post in September. Kind regards.”', vi: '« Thưa chị, chúng tôi vui mừng thông báo chị đã thi đỗ kỳ thi cuối năm. Bài thi của chị đã được hai giám khảo chấm. Giấy chứng nhận sẽ được gửi đến chị qua bưu điện vào tháng chín. Trân trọng. »' },
          { sp: 'Camille', fr: 'Reçue ! Félicitations, Linh !', en: 'Passed! Congratulations, Linh!', vi: 'Đỗ rồi! Chúc mừng cậu, Linh!' },
          { sp: 'Linh', fr: 'Merci ! Et il y a un petit mot pour l’oral : « Bonnes réponses, bons exemples. » Le vélo en ville m’a porté chance ! Je dois appeler ma mère… ah non, la batterie est à deux pour cent.', en: 'Thanks! And there’s a little comment on the oral: “Good answers, good examples.” Bikes in the city brought me luck! I must call my mother… oh no, the battery is at two percent.', vi: 'Cảm ơn! Còn có một lời nhận xét nhỏ về bài thi nói: « Câu trả lời tốt, ví dụ tốt. » Chủ đề xe đạp trong thành phố đã mang lại may mắn cho mình! Mình phải gọi cho mẹ… ôi không, pin chỉ còn hai phần trăm.' },
          { sp: 'Camille', fr: 'Tiens, recharge ton téléphone ici. Et à Hanoï, il est quelle heure ?', en: 'Here, charge it here. And what time is it in Hanoi?', vi: 'Đây, sạc ở đây này. Mà ở Hà Nội bây giờ là mấy giờ?' },
          { sp: 'Linh', fr: '16 h. Maman est encore occupée… Je lui écris, et tout à l’heure, à 17 h — 22 h chez eux —, appel vidéo avec toute la famille !', en: '4 p.m. Mum is still busy… I’ll write to her, and later, at 5 p.m. — 10 p.m. for them — a video call with the whole family!', vi: '16 giờ. Mẹ vẫn còn bận… Mình nhắn cho mẹ, lát nữa, lúc 17 giờ — 22 giờ bên đó — gọi video với cả nhà!' }],
          glossary: [['avoir le plaisir de vous annoncer', L('to be pleased to tell you (formal letters)', 'vui mừng thông báo (thư trang trọng)')], ['les copies', L('exam papers', 'bài thi')], ['porter chance', L('to bring luck', 'mang lại may mắn')]] },
        mcq('w36d05-s-q1', 'listening', 'exams', L('Who marked the papers?', 'Ai đã chấm bài thi?'), ['Mme Dubois alone', 'Two examiners', 'The computer'], 1, L('Vos copies ont été corrigées par deux examinateurs.', 'Bài thi đã được hai giám khảo chấm.'), { optionsVi: ['Một mình cô Dubois', 'Hai giám khảo', 'Máy tính'] }),
        mcq('w36d05-s-q2', 'listening', 'passive', L('How and when will the certificate arrive?', 'Giấy chứng nhận sẽ đến bằng cách nào và khi nào?'), ['By post, in September', 'By email, today', 'In class, on Monday'], 0, L('Votre attestation vous sera envoyée par courrier en septembre — a future passive.', 'Giấy chứng nhận sẽ được gửi qua bưu điện vào tháng chín — bị động tương lai.'), { optionsVi: ['Qua bưu điện, vào tháng chín', 'Qua email, hôm nay', 'Trên lớp, vào thứ hai'] }),
        mcq('w36d05-s-q3', 'listening', 'technology', L('Why can’t Linh call her mother right away?', 'Vì sao Linh không gọi ngay cho mẹ được?'), ['Her battery is almost empty — and her mother is still busy', 'The office forbids phones', 'Her mother is asleep'], 0, L('la batterie est à deux pour cent… Maman est encore occupée (16 h in Hanoi — five hours ahead in summer).', 'pin còn hai phần trăm… mẹ vẫn còn ở trường (16 giờ ở Hà Nội — mùa hè Hà Nội đi trước năm tiếng).'), { optionsVi: ['Pin gần hết — và mẹ cô vẫn đang bận', 'Văn phòng cấm dùng điện thoại', 'Mẹ cô đang ngủ'] }),
        { id: 'w36d05-l-d2', kind: 'dialogue', heading: L('Six sur six', 'Sáu trên sáu'), context: L('Friday 19 h 30, Karim’s café (he works on Friday evenings). The class shares its emails; Sofia is on a night shift and sends a message.', 'Thứ sáu, 19 giờ 30, quán cà phê của Karim (anh làm ca tối thứ sáu). Cả lớp chia sẻ email của mình; Sofia trực đêm và gửi tin nhắn.'), lines: [
          { sp: 'Minh', fr: 'Reçu ! Bon, l’écrit, c’était juste… mais pour l’oral : « Très bonne conversation ». Le gaspillage, c’est mon sujet !', en: 'Passed! OK, the written part was a close thing… but for the oral: “Very good conversation”. Food waste is my topic!', vi: 'Đỗ rồi! Ừ thì, bài viết thì sát nút… nhưng bài nói: « Hội thoại rất tốt ». Lãng phí thực phẩm là chủ đề của mình mà!' },
          { sp: 'Yuki', fr: 'Moi aussi, reçue ! L’oral dont j’avais tellement peur… et j’ai dit « Bonsoir, monsieur » du premier coup.', en: 'Me too, passed! The oral I was so afraid of… and I said “Bonsoir, monsieur” the first time.', vi: 'Mình cũng đỗ! Bài thi nói mà mình sợ đến thế… và mình đã nói « Bonsoir, monsieur » ngay từ lần đầu.' },
          { sp: 'Mei', fr: 'Reçue ! Anna aussi — elle vient d’écrire. Et Sofia, avant sa garde de nuit : « Reçue, reçue ! Je fête ça demain. »', en: 'Passed! Anna too — she’s just written. And Sofia, before her night shift: “Passed, passed! I’ll celebrate tomorrow.”', vi: 'Đỗ rồi! Anna cũng vậy — bạn ấy vừa nhắn. Còn Sofia, trước ca trực đêm: « Đỗ rồi, đỗ rồi! Mai mình ăn mừng. »' },
          { sp: 'Karim', fr: 'Six sur six ! Le patron a dit oui : ce soir, le café est offert par la maison. Mais une règle : les téléphones dans le sac. On fête ça ensemble, pas sur les réseaux sociaux !', en: 'Six out of six! The boss said yes: tonight the coffee is on the house. But one rule: phones in your bags. We celebrate together, not on social media!', vi: 'Sáu trên sáu! Ông chủ đồng ý rồi: tối nay cà phê do quán mời. Nhưng có một quy tắc: điện thoại cất vào túi. Chúng ta ăn mừng cùng nhau, không phải trên mạng xã hội!' },
          { sp: 'Linh', fr: 'D’accord… juste une photo pour le blog de la classe : Mme Dubois la verra en Bretagne. Après, déconnexion. Promis !', en: 'OK… just one photo for the class blog: Mme Dubois will see it in Brittany. Then, switch-off. Promise!', vi: 'Được thôi… chỉ một tấm ảnh cho blog của lớp: cô Dubois sẽ xem ở Bretagne. Sau đó, ngắt kết nối. Hứa đấy!' }],
          glossary: [['c’était juste', L('it was a close thing (just enough)', 'sát nút, vừa đủ')], ['du premier coup', L('at the first try', 'ngay lần đầu')], ['offert par la maison', L('on the house', 'quán mời, miễn phí')]] },
        mcq('w36d05-s-q4', 'listening', 'exams', L('How did Minh do?', 'Minh làm bài thế nào?'), ['He failed the written part', 'The written part was a close thing, the oral was very good', 'Both were perfect'], 1, L('l’écrit, c’était juste… l’oral : « Très bonne conversation ».', 'bài viết sát nút… bài nói: « Hội thoại rất tốt ».'), { optionsVi: ['Cậu ấy trượt bài viết', 'Bài viết sát nút, bài nói rất tốt', 'Cả hai đều hoàn hảo'] }),
        mcq('w36d05-s-q5', 'listening', 'technology', L('What is Karim’s rule for the evening?', 'Quy tắc của Karim cho buổi tối là gì?'), ['Phones in the bags — celebrate together', 'Everyone posts a photo', 'No coffee'], 0, L('les téléphones dans le sac — on fête ça ensemble.', 'điện thoại cất vào túi — cùng nhau ăn mừng.'), { optionsVi: ['Điện thoại cất vào túi — cùng nhau ăn mừng', 'Ai cũng đăng một tấm ảnh', 'Không có cà phê'] }),
        { id: 'w36d05-s1', kind: 'speak', skill: 'speaking',
          prompt: L('Announce a piece of good news about yourself with the passive (an exam, a job, an invitation), then react to your partner’s news.', 'Báo một tin vui về bản thân bằng thể bị động (một kỳ thi, một công việc, một lời mời), rồi đáp lại tin của bạn mình.'),
          question: 'Alors, quoi de neuf ? Tu as l’air très content !', reference: 'Oui ! J’ai été reçu à mon examen de français, et en plus, j’ai été invité à la fête de mon cousin à Lyon. Et toi ? Félicitations pour ton nouveau travail — je suis tellement content pour toi !' },
        { id: 'w36d05-s2', kind: 'speak', skill: 'speaking',
          prompt: L('Savoir-vivre debate: « Le téléphone sur la table pendant le repas ». Give your opinion: concede one point (certes… / c’est vrai que…), then counter with a reason. Use « ça ne se fait pas » or « ça se fait » once.', 'Tranh luận về phép lịch sự: « Điện thoại trên bàn trong bữa ăn ». Nêu ý kiến của bạn: thừa nhận một ý (certes… / c’est vrai que…), rồi phản bác kèm lý do. Dùng « ça ne se fait pas » hoặc « ça se fait » một lần.'),
          question: 'Le téléphone à table, pour toi, c’est grave ?', reference: 'Certes, c’est pratique pour montrer une photo. Mais pendant un repas en France, ça ne se fait pas vraiment : on est là pour parler, goûter et partager. Le repas à la française est même sur une liste de l’UNESCO depuis 2010 ! Donc pour moi, le téléphone reste dans le sac.' },
        { id: 'w36d05-s3', kind: 'speak', skill: 'speaking',
          prompt: L('Since 2017 French law speaks of a « droit à la déconnexion »: outside working hours, employees should be able to switch off. Is it a good idea? Answer with a cause and a consequence.', 'Từ năm 2017, luật Pháp nói đến « quyền được ngắt kết nối »: ngoài giờ làm việc, người lao động phải được tắt máy. Đó có phải ý hay không? Trả lời với một nguyên nhân và một hệ quả.'),
          question: 'Répondre aux e-mails du travail le soir, c’est normal ?', reference: 'Pour moi, non. Comme on est connectés toute la journée, le soir, on a besoin de se reposer. Si on répond aux e-mails à 23 h, on dort mal, donc on travaille moins bien le lendemain. Le droit à la déconnexion, c’est une très bonne idée.' },
        { id: 'w36d05-s4', kind: 'speak', skill: 'speaking', optional45: true,
          prompt: L('A visitor asks how the Vélo’v bikes work in Lyon. Explain in three steps, with the passive or on.', 'Một du khách hỏi xe Vélo’v ở Lyon hoạt động thế nào. Giải thích trong ba bước, dùng thể bị động hoặc on.'),
          question: 'Excusez-moi, ces vélos, ça marche comment ?', reference: 'C’est simple : d’abord, on paie avec une carte ou avec l’application. Ensuite, on prend un vélo à une station. Enfin, on le rend à une autre station de la ville.' },
      ],
    },
    {
      id: 'w36d05-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 6, 60: 8 }, outcomes: ['o-personal-passive'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        mcq('w36d05-c1', 'grammar', 'passive', L('« Votre attestation vous … par courrier. »', '« Giấy chứng nhận… đến chị qua bưu điện. »'), ['sera envoyée', 'a envoyé', 'sera envoyé'], 0, L('l’attestation (feminine), future passive → sera envoyée.', 'l’attestation (giống cái), bị động tương lai → sera envoyée.')),
        text('w36d05-c2', 'vocabulary', 'technology', L('Complete: Mon téléphone n’a plus de ___ ! (battery)', 'Hoàn thành: Mon téléphone n’a plus de ___ ! (pin)'), ['batterie'], L('la batterie.', 'la batterie.'), { frame: 'Mon téléphone n’a plus de ___ !' }),
        mcq('w36d05-c3', 'grammar', 'purpose-concession', L('Review from week 35: … ce soit difficile, Yuki a réussi l’oral.', 'Ôn tuần 35: … khó khăn, Yuki đã làm tốt bài thi nói.'), ['Bien que', 'Parce que', 'Malgré'], 0, L('bien que + subjonctif (soit).', 'bien que + subjonctif (soit).')),
      ],
    },
  ],
};

day.provenance.created = '2026-12-01';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-12-01', by: 'Claude (AI acting as French teacher) + automated QA', notes: "Results day: the personal passive (j'ai été reçue) in a formal email (future passive: sera envoyée) and at Karim's café, six out of six — decided honestly with comments only, no invented grades (Minh's written « juste »). Speaking: phone at the table (ça ne se fait pas; French meal on UNESCO's list since 2010), the 2017 right to disconnect, Vélo'v. Review: « m'a portée chance » corrected to « porté » (no agreement with an indirect object); a dictation note claimed a non-existent avons‿été liaison — fixed; a Vietnamese time-difference gloss said behind instead of ahead — fixed; timeline fixes: family video call moved to 17 h (22 h in Hanoi) and Sofia's message sent before her night shift (canon 21 h); Linh's mother no longer placed at school in July; « !!! » removed; mariage, au fait, patrimoine, claires removed; email Vietnamese uses chị, not bà." };

module.exports = day;
