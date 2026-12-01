// Week 40 · Day 5 — B1 milestone week, integration day 5 (speaking): the B1 interaction toolbox — giving an opinion, agreeing and disagreeing, conceding and countering, proposing, checking, choosing the register — at a flat-share dinner that turns into a savoir-vivre debate (the quart d'heure de politesse, chrysanthemums, bread on the cloth, « bon appétit », trinquer, cheese before dessert). New: the verb mettre. Pronunciation: bon‿appétit [bɔ.na.pe.ti]. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-savoir-vivre', fr: 'savoir-vivre', pos: 'noun', gender: 'm', article: 'le', plural: 'savoir-vivre', ipa: 'sa.vwaʁ.vivʁ', en: 'good manners, etiquette', vi: 'phép lịch sự, phép xã giao',
    ex: { fr: 'Le savoir-vivre change d’un pays à l’autre.', en: 'Good manners change from one country to another.', vi: 'Phép xã giao thay đổi từ nước này sang nước khác.' }, note: L('Literally « knowing how to live ». Invariable: des règles de savoir-vivre.', 'Nghĩa đen « biết cách sống ». Không đổi: des règles de savoir-vivre.') },
  { id: 'v-mettre', fr: 'mettre', pos: 'verb', ipa: 'mɛtʁ', en: 'to put; to set (the table); to put on (clothes)', vi: 'đặt, để; dọn (bàn); mặc (quần áo)',
    ex: { fr: 'Je mets le pain sur la nappe.', en: 'I put the bread on the tablecloth.', vi: 'Tôi đặt bánh mì lên khăn trải bàn.' }, note: L('Irregular: je mets, tu mets, il met, nous mettons, vous mettez, ils mettent. Passé composé: j’ai mis. mettre la table = to set the table.', 'Bất quy tắc: je mets, tu mets, il met, nous mettons, vous mettez, ils mettent. Passé composé: j’ai mis. mettre la table = dọn bàn ăn.') },
  { id: 'v-nappe', fr: 'nappe', pos: 'noun', gender: 'f', article: 'la', plural: 'nappes', ipa: 'nap', en: 'tablecloth', vi: 'khăn trải bàn',
    ex: { fr: 'Une nappe blanche pour les grandes occasions.', en: 'A white tablecloth for special occasions.', vi: 'Một chiếc khăn trải bàn trắng cho những dịp quan trọng.' }, note: null },
  { id: 'v-servir', fr: 'servir', pos: 'verb', ipa: 'sɛʁ.viʁ', en: 'to serve', vi: 'phục vụ, dọn (món ăn)',
    ex: { fr: 'On sert le fromage avant le dessert.', en: 'Cheese is served before dessert.', vi: 'Pho mát được dọn trước món tráng miệng.' }, note: L('Like partir: je sers, tu sers, il sert, nous servons, vous servez, ils servent. se servir = to help yourself.', 'Giống partir: je sers, tu sers, il sert, nous servons, vous servez, ils servent. se servir = tự lấy (đồ ăn).') },
  { id: 'v-trinquer', fr: 'trinquer', pos: 'verb', ipa: 'tʁɛ̃.ke', en: 'to clink glasses, to toast', vi: 'chạm cốc, nâng ly',
    ex: { fr: 'Avant de boire, on trinque.', en: 'Before drinking, people clink glasses.', vi: 'Trước khi uống, người ta chạm cốc.' }, note: L('Tradition: look the other person in the eyes when you clink. Say « Santé ! » or « À la vôtre ! » (to vous), « À la tienne ! » (to tu).', 'Truyền thống: nhìn vào mắt người kia khi chạm cốc. Nói « Santé ! » hoặc « À la vôtre ! » (với vous), « À la tienne ! » (với tu).') },
  { id: 'v-invite', fr: 'invité', pos: 'noun', gender: 'm', article: 'l’', plural: 'invités', ipa: 'ɛ̃.vi.te', en: 'guest (f. invitée)', vi: 'khách mời (giống cái: invitée)',
    ex: { fr: 'Les invités arrivent à 19 h 15.', en: 'The guests arrive at 7.15 p.m.', vi: 'Khách mời đến lúc 19 giờ 15.' }, note: L('From inviter (week 11).', 'Từ inviter (tuần 11).') },
  { id: 'v-impoli', fr: 'impoli', pos: 'adjective', ipa: 'ɛ̃.pɔ.li', en: 'rude, impolite (f. impolie)', vi: 'bất lịch sự',
    ex: { fr: 'Ce n’est pas impoli, c’est différent.', en: 'It isn’t rude, it’s different.', vi: 'Đó không phải bất lịch sự, chỉ là khác thôi.' }, note: L('im- + poli (week 24), like impossible.', 'im- + poli (tuần 24), giống impossible.') },
  { id: 'v-ca-depend', fr: 'ça dépend (de)', pos: 'expression', ipa: 'sa de.pɑ̃', en: 'it depends (on)', vi: 'tùy (vào)',
    ex: { fr: 'Bon appétit ? Ça dépend de l’endroit.', en: 'Bon appétit? It depends on the place.', vi: 'Bon appétit à? Tùy nơi.' }, note: L('From dépendre de. The French love this answer: it adds nuance.', 'Từ dépendre de. Người Pháp rất thích câu trả lời có sắc thái này.') },
  { id: 'v-quart-heure-politesse', fr: 'quart d’heure de politesse', pos: 'expression', ipa: 'kaʁ dœʁ də pɔ.li.tɛs', en: 'the « polite quarter of an hour » (arriving a little late at a private dinner)', vi: '« mười lăm phút lịch sự » (đến muộn một chút khi được mời ăn tối ở nhà)',
    ex: { fr: 'Chez des amis, on respecte le quart d’heure de politesse.', en: 'At friends’ homes, people allow the polite quarter of an hour.', vi: 'Khi đến nhà bạn bè, người ta giữ « mười lăm phút lịch sự ».' }, note: L('At a private dinner, arriving early can be awkward: the host is still cooking. At work or at the doctor’s, be on time.', 'Ở bữa tối tại nhà riêng, đến sớm có thể gây khó xử: chủ nhà còn đang nấu. Ở chỗ làm hay phòng khám, hãy đến đúng giờ.') },
];

const day = {
  ...meta(40, 5, 'b1', L('Speaking like a B1: a savoir-vivre debate', 'Nói như người B1: một cuộc tranh luận về phép xã giao')),
  prerequisites: ['fr-b1-w40-d04'],
  outcomes: [
    { id: 'o-interact-b1', ...L('Take part in a lively discussion: give an opinion, agree or disagree, concede and counter, propose, check.', 'Tham gia một cuộc thảo luận sôi nổi: nêu ý kiến, đồng ý hay phản đối, nhượng bộ và phản bác, đề xuất, kiểm tra lại.') },
    { id: 'o-savoir-vivre', ...L('Know the main French table manners and talk about them without clichés.', 'Biết các phép lịch sự chính trên bàn ăn Pháp và nói về chúng không rập khuôn.') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w40d05-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 6, 60: 8 }, outcomes: ['o-savoir-vivre'],
      title: L('New words: at the table', 'Từ mới: trên bàn ăn'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w40d05-v-match', 'vocabulary', 'culture', L('Match each word with its meaning.', 'Nối mỗi từ với nghĩa của nó.'),
          [['le savoir-vivre', L('good manners', 'phép xã giao')], ['mettre', L('to put', 'đặt')], ['la nappe', L('tablecloth', 'khăn trải bàn')], ['servir', L('to serve', 'phục vụ')],
           ['trinquer', L('to clink glasses', 'chạm cốc')], ['l’invité', L('guest', 'khách mời')], ['impoli', L('rude', 'bất lịch sự')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        text('w40d05-v-e1', 'vocabulary', 'culture', L('Complete with mettre: « Ce soir, c’est moi qui ___ la table. » (je)', 'Hoàn thành với mettre: « Tối nay, chính tôi dọn bàn. » (je)'), ['mets'], L('je mets [mɛ] — the t and s are silent.', 'je mets [mɛ] — chữ t và s không đọc.'), { frame: 'Ce soir, c’est moi qui ___ la table.' }),
        mcq('w40d05-v-e2', 'vocabulary', 'culture', L('You are invited to dinner at 19 h at a French friend’s home. Traditionally, you arrive…', 'Bạn được mời ăn tối lúc 19 giờ ở nhà một người bạn Pháp. Theo truyền thống, bạn đến…'), ['at 18 h 45, to help', 'around 19 h 10 – 19 h 15', 'at 20 h'], 1, L('The quart d’heure de politesse: a little late, never early — but never very late.', 'Mười lăm phút lịch sự: muộn một chút, không bao giờ sớm — nhưng cũng không quá muộn.'), { optionsVi: ['lúc 18 giờ 45, để giúp', 'khoảng 19 giờ 10 – 19 giờ 15', 'lúc 20 giờ'] }),
      ],
    },
    {
      id: 'w40d05-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 10, 60: 13 }, outcomes: ['o-interact-b1'],
      title: L('Grammar for interaction: the B1 speaker’s toolbox', 'Ngữ pháp giao tiếp: hộp công cụ của người nói B1'),
      grammarTopic: { id: 'g-b1-interaction', level: 'b1', title: L('The B1 speaker’s toolbox: opinion, agreeing and disagreeing, conceding, proposing, checking, register; the verb mettre', 'Hộp công cụ của người nói B1: ý kiến, đồng ý và phản đối, nhượng bộ, đề xuất, kiểm tra lại, ngữ vực; động từ mettre') },
      steps: [
        info('w40d05-g-i1', L('Six moves in a conversation', 'Sáu nước đi trong một cuộc trò chuyện'), [
          { t: 'objective', text: L('A French dinner is also a debate. Here are the moves you learnt in B1, in the order a discussion usually needs them.', 'Một bữa tối kiểu Pháp cũng là một cuộc tranh luận. Đây là các nước đi bạn đã học ở B1, theo thứ tự một cuộc thảo luận thường cần đến.') },
          { t: 'table', head: [L('Move', 'Nước đi'), L('Tools', 'Công cụ'), L('Week', 'Tuần')], rows: [
            [L('Give an opinion', 'Nêu ý kiến'), 'à mon avis · je trouve que · pour moi', '25'],
            [L('Agree / disagree', 'Đồng ý / phản đối'), 'je suis tout à fait d’accord · je ne suis pas d’accord avec toi · pas du tout', '25'],
            [L('Concede, then counter', 'Nhượng bộ, rồi phản bác'), 'certes…, mais · je comprends, mais · c’est vrai, mais', '35'],
            [L('Propose', 'Đề xuất'), 'on pourrait · pourquoi ne pas + infinitive · il vaudrait mieux', '38'],
            [L('Imagine', 'Giả định'), 'et si on + imparfait ? · si…, on + conditionnel', '28'],
            [L('Check', 'Kiểm tra lại'), 'si je comprends bien · autrement dit', '39']] },
          { t: 'p', text: L('Register (week 34): with friends, tu and short answers; with your host’s parents or a colleague you don’t know well, vous and full sentences: « Merci, madame, c’était délicieux. »', 'Ngữ vực (tuần 34): với bạn bè, tu và câu trả lời ngắn; với bố mẹ chủ nhà hay đồng nghiệp chưa thân, vous và câu đầy đủ: « Merci, madame, c’était délicieux. »') },
          { t: 'table', head: [L('mettre (to put)', 'mettre (đặt)'), L('Present', 'Hiện tại'), L('Passé composé', 'Passé composé')], rows: [
            ['je / tu', 'mets', 'ai mis / as mis'],
            ['il / elle / on', 'met', 'a mis'],
            ['nous / vous', 'mettons / mettez', 'avons mis / avez mis'],
            ['ils / elles', 'mettent', 'ont mis']] },
          { t: 'mistakes', rows: [
            ['Je suis d’accord à toi.', 'Je suis d’accord avec toi.', L('d’accord avec quelqu’un.', 'd’accord avec quelqu’un.')],
            ['Dans mon avis, c’est impoli.', 'À mon avis, c’est impoli.', L('à mon avis.', 'à mon avis.')],
            ['Je trouve que ce soit impoli.', 'Je trouve que c’est impoli.', L('trouver que / penser que + indicative.', 'trouver que / penser que + trần thuật.')],
            ['J’ai mettu le pain sur la table.', 'J’ai mis le pain sur la table.', L('The participle of mettre is mis.', 'Phân từ của mettre là mis.')]] },
        ]),
        mcq('w40d05-g-e1', 'grammar', 'opinions', L('Je suis tout à fait d’accord … toi.', 'Tôi hoàn toàn đồng ý … bạn.'), ['à', 'avec', 'de'], 1, L('d’accord avec quelqu’un.', 'd’accord avec quelqu’un.')),
        mcq('w40d05-g-e2', 'grammar', 'argument', L('…, certains guides disent non, mais beaucoup de gens disent « bon appétit » !', '…, certains guides disent non, mais beaucoup de gens disent « bon appétit » ! (Đúng là một số sách nói không, nhưng nhiều người vẫn nói « bon appétit »!)'), ['Donc', 'Grâce à', 'Certes'], 2, L('certes…, mais: concede, then counter.', 'certes…, mais: nhượng bộ, rồi phản bác.')),
        mcq('w40d05-g-e3', 'grammar', 'solutions', L('Pourquoi ne pas … des fleurs ?', 'Sao không … hoa?'), ['apporter', 'apportons', 'apporte'], 0, L('pourquoi ne pas + infinitive.', 'pourquoi ne pas + nguyên thể.')),
        text('w40d05-g-e4', 'grammar', 'culture', L('Complete with mettre (passé composé, tu): « Tu ___ le pain sur la nappe ? Parfait ! »', 'Hoàn thành với mettre (passé composé, tu): « Bạn đã đặt bánh mì lên khăn trải bàn à? Hoàn hảo! »'), ['as mis'], L('avoir + mis: tu as mis.', 'avoir + mis: tu as mis.'), { frame: 'Tu ___ le pain sur la nappe ? Parfait !' }),
        mcq('w40d05-g-e5', 'grammar', 'register', L('You thank your host’s mother (you met her tonight). You say…', 'Bạn cảm ơn mẹ của chủ nhà (bạn mới gặp bà tối nay). Bạn nói…'), ['Merci, madame, c’était délicieux.', 'Salut, merci, c’était top !', 'Merci, tu cuisines bien.'], 0, L('Someone you just met, older: vous and a full sentence.', 'Người mới gặp, lớn tuổi hơn: vous và câu đầy đủ.')),
        order('w40d05-g-e6', 'grammar', 'argument', L('Put in order: “I understand, but I don’t agree.”', 'Sắp xếp: “Tôi hiểu, nhưng tôi không đồng ý.”'),
          ['Je', 'comprends,', 'mais', 'je', 'ne', 'suis', 'pas', 'd’accord'], L('je comprends, mais… — a polite way to disagree.', 'je comprends, mais… — cách lịch sự để không đồng ý.'), ['pas', 'je', 'Je', 'd’accord', 'mais', 'ne', 'comprends,', 'suis']),
        mcq('w40d05-g-e7', 'grammar', 'presentations', L('Someone says: « Bon appétit, ça dépend de l’endroit. » You check:', 'Ai đó nói: « Bon appétit, tùy nơi. » Bạn kiểm tra lại:'), ['Si je comprends bien, ce n’est pas toujours poli ?', 'Pour conclure, merci.', 'Passons à la deuxième partie.'], 0, L('si je comprends bien + your rephrasing.', 'si je comprends bien + cách bạn diễn đạt lại.')),
      ],
    },
    {
      id: 'w40d05-pron', type: 'pronunciation', skill: 'pronunciation', minutes: { 45: 5, 60: 7 }, outcomes: ['o-savoir-vivre'],
      title: L('Pronunciation: bon‿appétit', 'Phát âm: bon‿appétit'),
      steps: [
        info('w40d05-p-i1', L('When bon loses its nasal', 'Khi bon mất âm mũi'), [
          { t: 'table', head: [L('Before', 'Đứng trước'), L('Sound', 'Âm'), L('Example', 'Ví dụ')], rows: [
            [L('a consonant', 'phụ âm'), '[bɔ̃]', 'un bon gâteau [bɔ̃.ɡa.to]'],
            [L('a vowel (liaison)', 'nguyên âm (nối âm)'), '[bɔn]', 'bon‿appétit [bɔ.na.pe.ti] · un bon‿ami [bɔ.na.mi]']] },
          { t: 'p', text: L('Before a vowel, bon is said like bonne: the nasal opens and the n is heard. The same happens with ancien: un ancien‿ami [ɑ̃.sjɛ.na.mi].', 'Trước nguyên âm, bon được đọc như bonne: âm mũi mở ra và nghe thấy chữ n. Ancien cũng vậy: un ancien‿ami [ɑ̃.sjɛ.na.mi].') },
        ]),
        mcq('w40d05-p-e1', 'pronunciation', 'liaison', L('How do you say « bon appétit »?', 'Bạn đọc « bon appétit » thế nào?'), ['[bɔ̃.a.pe.ti]', '[bɔ.na.pe.ti]', '[bɔ̃.pe.ti]'], 1, L('Liaison: the nasal opens → [bɔ.na.pe.ti].', 'Nối âm: âm mũi mở ra → [bɔ.na.pe.ti].')),
        mcq('w40d05-p-e2', 'pronunciation', 'liaison', L('Listen. Do you hear [bɔ̃] or [bɔn]?', 'Nghe. Bạn nghe [bɔ̃] hay [bɔn]?'), ['[bɔ̃] — before a consonant', '[bɔn] — before a vowel'], 0, L('un bon gâteau: g is a consonant → [bɔ̃].', 'un bon gâteau: g là phụ âm → [bɔ̃].'), { audio: 'C’est un bon gâteau.', optionsVi: ['[bɔ̃] — trước phụ âm', '[bɔn] — trước nguyên âm'] }),
        dictation('w40d05-p-dict1', 'Bon appétit, mes amis !', L('bon‿appétit [bɔ.na.pe.ti]; mes‿amis [me.za.mi].', 'bon‿appétit [bɔ.na.pe.ti]; mes‿amis [me.za.mi].')),
      ],
    },
    {
      id: 'w40d05-listen', type: 'listening', skill: 'listening', minutes: { 45: 10, 60: 13 }, outcomes: ['o-interact-b1', 'o-savoir-vivre'],
      title: L('Listening: « Bon appétit » — or not?', 'Nghe: « Bon appétit » — hay không?'),
      steps: [
        { id: 'w40d05-l-d1', kind: 'dialogue', heading: L('Dinner at the flat-share', 'Bữa tối ở căn hộ chung'), context: L('Friday 30 July, 19 h 15, at the flat-share in the Croix-Rousse. Paul has cooked. Sofia sets the table before her night shift; Kenji, Mei, Minh and Hugo are there. The doorbell rings: Yuki.', 'Thứ sáu, ngày 30 tháng bảy, 19 giờ 15, ở căn hộ chung tại Croix-Rousse. Paul đã nấu ăn. Sofia dọn bàn trước ca đêm; Kenji, Mei, Minh và Hugo có mặt. Chuông cửa reo: Yuki.'), lines: [
          { sp: 'Paul', fr: 'Yuki ! Entre ! Le dîner était à 19 h, tu arrives à 19 h 15 : parfait !', en: 'Yuki! Come in! Dinner was at 7, you’re arriving at 7.15: perfect!', vi: 'Yuki! Vào đi! Bữa tối hẹn 19 giờ, cậu đến lúc 19 giờ 15: hoàn hảo!' },
          { sp: 'Yuki', fr: 'C’est voulu ! Tu m’as expliqué le quart d’heure de politesse. Et j’ai apporté des roses. J’avais pensé à des chrysanthèmes, mais Mei m’a dit : « Surtout pas ! »', en: 'On purpose! You explained the polite quarter of an hour to me. And I brought roses. I had thought of chrysanthemums, but Mei told me: “Definitely not!”', vi: 'Cố ý đấy! Cậu đã giải thích cho mình về « mười lăm phút lịch sự ». Và mình mang hoa hồng. Mình đã định mua hoa cúc, nhưng Mei bảo: « Tuyệt đối không! »' },
          { sp: 'Paul', fr: 'Heureusement ! En France, les chrysanthèmes, c’est pour les tombes, à la Toussaint.', en: 'Luckily! In France, chrysanthemums are for graves, on All Saints’ Day.', vi: 'May quá! Ở Pháp, hoa cúc là để đặt lên mộ, vào lễ Các Thánh.' },
          { sp: 'Sofia', fr: 'Paul, je mets le pain où ? Sur l’assiette ?', en: 'Paul, where do I put the bread? On the plate?', vi: 'Paul ơi, mình để bánh mì ở đâu? Trên đĩa à?' },
          { sp: 'Paul', fr: 'Non, sur la nappe, à côté de l’assiette : c’est la tradition. Et à table, on garde les mains sur la table, pas sur les genoux.', en: 'No, on the tablecloth, next to the plate: that’s the tradition. And at the table, you keep your hands on the table, not on your lap.', vi: 'Không, trên khăn trải bàn, cạnh đĩa: đó là truyền thống. Và khi ngồi ăn, để tay trên bàn, không để trên đùi.' },
          { sp: 'Kenji', fr: 'Au Japon, avant de manger, on dit « itadakimasu ». Et en France, « bon appétit », non ?', en: 'In Japan, before eating, we say “itadakimasu”. And in France, “bon appétit”, right?', vi: 'Ở Nhật, trước khi ăn, người ta nói « itadakimasu ». Còn ở Pháp là « bon appétit », phải không?' },
          { sp: 'Paul', fr: 'Ah, ça, c’est un vrai débat ! Certains guides de savoir-vivre disent qu’il ne faut pas le dire : pour eux, à table, on ne parle pas de son ventre !', en: 'Ah, now that’s a real debate! Some etiquette guides say you shouldn’t say it: for them, at the table, you don’t talk about your stomach!', vi: 'À, đó là cả một cuộc tranh luận! Một số sách dạy phép xã giao nói không nên nói câu đó: với họ, trên bàn ăn, không ai nói về cái bụng của mình!' },
          { sp: 'Hugo', fr: 'Je ne suis pas d’accord. Ma grand-mère dit « bon appétit » à chaque repas, et elle est très polie !', en: 'I don’t agree. My grandmother says “bon appétit” at every meal, and she’s very polite!', vi: 'Mình không đồng ý. Bà mình nói « bon appétit » mỗi bữa, mà bà rất lịch sự!' },
          { sp: 'Minh', fr: 'Chez nous, au Vietnam, on invite les plus âgés à commencer. C’est notre « bon appétit » à nous.', en: 'At home in Vietnam, we invite the eldest to start. That’s our own “bon appétit”.', vi: 'Ở nhà mình, ở Việt Nam, người ta mời người lớn tuổi nhất ăn trước. Đó là « bon appétit » của tụi mình.' },
          { sp: 'Mei', fr: 'Si je comprends bien, ça dépend de l’endroit ?', en: 'If I understand correctly, it depends on the place?', vi: 'Nếu mình hiểu đúng, thì tùy nơi phải không?' },
          { sp: 'Paul', fr: 'Exactement. Chez des amis, dites-le. À un dîner très chic, regardez d’abord ce que font les autres.', en: 'Exactly. At friends’ homes, say it. At a very smart dinner, first watch what the others do.', vi: 'Chính xác. Ở nhà bạn bè, cứ nói. Ở một bữa tối rất sang trọng, hãy xem người khác làm gì trước.' },
          { sp: 'Sofia', fr: 'D’accord, mais moi, je pars à l’hôpital dans une heure… Alors, bon appétit, tout le monde !', en: 'OK, but I’m leaving for the hospital in an hour… So, bon appétit, everyone!', vi: 'Ừ thì vậy, nhưng mình phải đi bệnh viện trong một tiếng nữa… Vậy thì, chúc mọi người ngon miệng!' },
          { sp: 'Kenji', fr: 'Attendez ! On trinque d’abord. Et on se regarde dans les yeux !', en: 'Wait! We clink glasses first. And we look each other in the eyes!', vi: 'Khoan đã! Chạm cốc trước đã. Và nhìn vào mắt nhau nhé!' },
          { sp: 'Yuki', fr: 'Et le fromage, on le sert avant ou après le dessert ?', en: 'And the cheese, do you serve it before or after dessert?', vi: 'Còn pho mát, dọn trước hay sau món tráng miệng?' },
          { sp: 'Paul', fr: 'Avant ! On attribue au général de Gaulle cette phrase : « Comment voulez-vous gouverner un pays où il existe 246 variétés de fromage ? »', en: 'Before! This line is credited to General de Gaulle: “How can you govern a country that has 246 kinds of cheese?”', vi: 'Trước! Người ta gán cho tướng de Gaulle câu này: « Làm sao các ông có thể cai trị một đất nước có tới 246 loại pho mát? »' }],
          glossary: [['c’est voulu', L('it’s on purpose', 'cố ý đấy')], ['surtout pas !', L('definitely not!', 'tuyệt đối không!')], ['les chrysanthèmes', L('chrysanthemums', 'hoa cúc')], ['les tombes', L('graves', 'các ngôi mộ')], ['la Toussaint', L('All Saints’ Day, 1 November, when families bring flowers to graves', 'lễ Các Thánh, ngày 1 tháng mười một, khi các gia đình mang hoa ra mộ')], ['les genoux', L('the knees; here, your lap', 'đầu gối; ở đây là trên đùi')], ['ça dépend de', L('it depends on', 'tùy vào')], ['chic', L('smart, elegant', 'sang trọng')], ['gouverner', L('to govern', 'cai trị, điều hành')], ['une variété', L('a kind, a variety', 'một loại')]] },
        mcq('w40d05-l-q1', 'listening', 'culture', L('Why does Yuki arrive at 19 h 15?', 'Vì sao Yuki đến lúc 19 giờ 15?'), ['Her tram was late', 'On purpose: the quart d’heure de politesse', 'She forgot the time'], 1, L('C’est voulu ! … le quart d’heure de politesse.', 'Cố ý đấy! … mười lăm phút lịch sự.'), { optionsVi: ['Tàu điện của cô bị trễ', 'Cố ý: mười lăm phút lịch sự', 'Cô quên giờ'] }),
        mcq('w40d05-l-q2', 'listening', 'culture', L('Why not chrysanthemums?', 'Vì sao không mang hoa cúc?'), ['They are too expensive', 'In France, they are for graves, at the Toussaint', 'Paul doesn’t like flowers'], 1, L('les chrysanthèmes, c’est pour les tombes, à la Toussaint.', 'hoa cúc là để đặt lên mộ, vào lễ Các Thánh.'), { optionsVi: ['Chúng quá đắt', 'Ở Pháp, hoa cúc dành cho mộ, vào lễ Các Thánh', 'Paul không thích hoa'] }),
        mcq('w40d05-l-q3', 'listening', 'culture', L('Where does the bread go, according to Paul?', 'Theo Paul, bánh mì để ở đâu?'), ['On the plate', 'In a basket in the kitchen', 'On the tablecloth, next to the plate'], 2, L('sur la nappe, à côté de l’assiette : c’est la tradition.', 'trên khăn trải bàn, cạnh đĩa: đó là truyền thống.'), { optionsVi: ['Trên đĩa', 'Trong rổ ở bếp', 'Trên khăn trải bàn, cạnh đĩa'] }),
        mcq('w40d05-l-q4', 'listening', 'argument', L('How does Hugo disagree?', 'Hugo phản đối thế nào?'), ['He gets angry', 'He says he disagrees and gives an example: his very polite grandmother', 'He leaves the table'], 1, L('Je ne suis pas d’accord + an example — a B1 move.', 'Je ne suis pas d’accord + một ví dụ — một nước đi B1.'), { optionsVi: ['Cậu ấy nổi giận', 'Cậu nói không đồng ý và đưa ví dụ: bà cậu rất lịch sự', 'Cậu rời bàn'] }),
        mcq('w40d05-l-q5', 'listening', 'culture', L('What is Paul’s conclusion?', 'Kết luận của Paul là gì?'), ['Never say « bon appétit »', 'It depends: say it with friends; at a very smart dinner, watch the others first', 'Always say it loudly'], 1, L('Chez des amis, dites-le. À un dîner très chic, regardez d’abord…', 'Ở nhà bạn bè, cứ nói. Ở bữa tối rất sang trọng, hãy xem trước…'), { optionsVi: ['Không bao giờ nói « bon appétit »', 'Tùy: nói với bạn bè; ở bữa tối rất sang trọng, xem người khác trước', 'Luôn nói thật to'] }),
        mcq('w40d05-l-q6', 'listening', 'culture', L('When is cheese served in a French meal?', 'Trong bữa ăn Pháp, pho mát được dọn khi nào?'), ['Before dessert', 'After dessert', 'With the bread, at the start'], 0, L('Avant ! — before dessert.', 'Trước! — trước món tráng miệng.'), { optionsVi: ['Trước món tráng miệng', 'Sau món tráng miệng', 'Cùng bánh mì, lúc đầu'] }),
        dictation('w40d05-l-dict1', 'Je mets le pain sur la nappe.', L('je mets [mɛ]: the t and s are silent.', 'je mets [mɛ]: chữ t và s không đọc.')),
      ],
    },
    {
      id: 'w40d05-speak', type: 'speaking', skill: 'speaking', minutes: { 45: 10, 60: 13 }, outcomes: ['o-interact-b1'],
      title: L('Speaking: four moves at the table', 'Nói: bốn nước đi trên bàn ăn'),
      steps: [
        { id: 'w40d05-s1', kind: 'speak', skill: 'speaking',
          prompt: L('Give your opinion on « bon appétit ». Concede one point (certes…) and counter it (mais…).', 'Nêu ý kiến của bạn về « bon appétit ». Nhượng bộ một ý (certes…) và phản bác (mais…).'),
          question: 'Alors, toi, tu dis « bon appétit » ou pas ?', reference: 'Certes, certains guides disent que ce n’est pas poli. Mais à mon avis, avec des amis, c’est gentil et ce n’est pas impoli. Je le dis, et je regarde ce que font les autres.' },
        { id: 'w40d05-s2', kind: 'speak', skill: 'speaking',
          prompt: L('A colleague invites you to dinner at her home. Thank her and ask what you could bring — vous and the conditionnel.', 'Một đồng nghiệp mời bạn ăn tối ở nhà cô ấy. Cảm ơn cô ấy và hỏi bạn có thể mang gì — dùng vous và conditionnel.'),
          question: 'Vous voulez venir dîner samedi soir, à 19 h 30 ?', reference: 'Avec plaisir, merci beaucoup ! Qu’est-ce que je pourrais vous apporter ? Un dessert, des fleurs ?' },
        { id: 'w40d05-s3', kind: 'speak', skill: 'speaking',
          prompt: L('Someone repeats a cliché: « Les Français sont toujours en retard. » Disagree politely and nuance it.', 'Ai đó nhắc lại một định kiến: « Người Pháp lúc nào cũng trễ. » Phản đối lịch sự và nói có sắc thái.'),
          question: 'Les Français sont toujours en retard, non ?', reference: 'Je comprends, mais je ne suis pas d’accord. Chez des amis, il y a le quart d’heure de politesse, c’est vrai. Mais au travail ou chez le médecin, on arrive à l’heure. Autrement dit, ça dépend de la situation.' },
        { id: 'w40d05-s4', kind: 'speak', skill: 'speaking', optional45: true,
          prompt: L('Your friends can’t agree: a restaurant or a picnic for Saturday? Propose a compromise with on pourrait or pourquoi ne pas.', 'Các bạn không thống nhất được: nhà hàng hay dã ngoại cho thứ bảy? Đề xuất một thỏa hiệp với on pourrait hoặc pourquoi ne pas.'),
          question: 'Moi, je veux un restaurant, et Mei veut un pique-nique… Qu’est-ce qu’on fait ?', reference: 'Coupons la poire en deux ! On pourrait faire un pique-nique au parc à midi, et pourquoi ne pas prendre un dessert au café après ? Comme ça, tout le monde est content.' },
      ],
    },
    {
      id: 'w40d05-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 4, 60: 6 }, outcomes: ['o-interact-b1'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        mcq('w40d05-c1', 'grammar', 'conditionnel', L('Review from week 27 — the polite conditionnel of pouvoir: … -vous me passer le pain, s’il vous plaît ?', 'Ôn tuần 27 — conditionnel lịch sự của pouvoir: … -vous me passer le pain, s’il vous plaît ? (Anh/chị có thể chuyển giúp tôi bánh mì được không?)'), ['Pourriez', 'Pourrais', 'Pourrait'], 0, L('vous → pourriez: pourriez-vous… ?', 'vous → pourriez: pourriez-vous… ?')),
        mcq('w40d05-c2', 'grammar', 'si-clauses', L('Review from week 28: Et si on … le dessert sur la terrasse ?', 'Ôn tuần 28: Hay là chúng ta … món tráng miệng ngoài sân hiên?'), ['prenait', 'prendra', 'prendrait'], 0, L('Et si on + imparfait ? = a suggestion.', 'Et si on + imparfait ? = một gợi ý.')),
        text('w40d05-c3', 'grammar', 'culture', L('Complete with mettre (ils): « Ils ___ la nappe blanche pour les invités. »', 'Hoàn thành với mettre (ils): « Họ trải khăn trắng cho khách mời. »'), ['mettent'], L('ils mettent [mɛt]: the t is heard.', 'ils mettent [mɛt]: nghe thấy chữ t.'), { frame: 'Ils ___ la nappe blanche pour les invités.' }),
      ],
    },
  ],
};

day.provenance.created = '2026-12-01';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-12-01', by: 'Claude (AI acting as French teacher) + automated QA', notes: "Day 5: the B1 interaction toolbox (opinion, agree/disagree, certes… mais, proposals, et si…, checking, register) and the verb mettre, finally taught; pronunciation bon‿appétit [bɔ.na.pe.ti]. Friday 30 July flat-share dinner: the quart d'heure de politesse, chrysanthemums for graves at the Toussaint, bread on the tablecloth, hands on the table, the « bon appétit » debate (some etiquette guides say no; it depends), Vietnamese mời (the eldest starts), itadakimasu, trinquer eye to eye, cheese before dessert, the de Gaulle cheese line given as attributed. Review: an absolute « tout le monde dit » in the nuance week softened; a colleague reference that asked for vous now uses it; « colleague → vous » qualified (colleagues often say tu); Sofia's stiff « Certes » → « D'accord »; Viêt Nam → Vietnam; ça dépend (de) added to the vocabulary because references require it; Vietnamese prompts now show the French stem; a « Pouvez » distractor that was also correct replaced." };

module.exports = day;
