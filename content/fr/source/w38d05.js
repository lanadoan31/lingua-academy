// Week 38 · Day 5 — Speaking: negotiating a solution — objecting politely, insisting, conceding a point and finding a compromise (couper la poire en deux); liaisons in tout‿à fait, c’est‿un, vous‿avez; refaire le monde au café. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-compromis', fr: 'compromis', pos: 'noun', gender: 'm', article: 'le', plural: 'compromis', ipa: 'kɔ̃.pʁɔ.mi', en: 'compromise', vi: 'sự thỏa hiệp',
    ex: { fr: 'Après une heure de discussion, ils ont trouvé un compromis.', en: 'After an hour of discussion, they found a compromise.', vi: 'Sau một giờ bàn bạc, họ đã tìm được sự thỏa hiệp.' }, note: L('Same form in the plural: des compromis.', 'Số nhiều giữ nguyên: des compromis.') },
  { id: 'v-couper-poire', fr: 'couper la poire en deux', pos: 'expression', ipa: 'ku.pe.la.pwaʁ.ɑ̃.dø', en: 'to split the difference, to meet halfway', vi: 'mỗi bên nhường một nửa',
    ex: { fr: 'Tu veux 20 €, je propose 10 € : coupons la poire en deux, 15 € !', en: 'You want €20, I offer €10: let’s split the difference — €15!', vi: 'Anh muốn 20 €, tôi đề nghị 10 €: mỗi bên nhường một nửa, 15 € nhé!' }, note: L('Literally “to cut the pear in two”.', 'Nghĩa đen: “cắt quả lê làm đôi”.') },
  { id: 'v-raisonnable', fr: 'raisonnable', pos: 'adjective', ipa: 'ʁɛ.zɔ.nabl', en: 'reasonable', vi: 'hợp lý',
    ex: { fr: 'C’est un compromis raisonnable.', en: 'It’s a reasonable compromise.', vi: 'Đó là một thỏa hiệp hợp lý.' }, note: L('From la raison (avoir raison).', 'Từ la raison (avoir raison).') },
  { id: 'v-insister', fr: 'insister', pos: 'verb', ipa: 'ɛ̃.sis.te', en: 'to insist', vi: 'nhấn mạnh, khăng khăng',
    ex: { fr: 'J’insiste : les arbres restent dans la lettre.', en: 'I insist: the trees stay in the letter.', vi: 'Tôi nhấn mạnh: cây cối vẫn phải có trong lá thư.' }, note: L('insister sur un point = to stress a point.', 'insister sur un point = nhấn mạnh một điểm.') },
  { id: 'v-paraitre', fr: 'paraître', pos: 'verb', ipa: 'pa.ʁɛtʁ', en: 'to seem, to appear', vi: 'có vẻ, dường như',
    ex: { fr: 'Ça me paraît difficile.', en: 'That seems difficult to me.', vi: 'Tôi thấy điều đó có vẻ khó.' }, note: L('ça me paraît + adjective: a soft way to disagree. il paraît que… = they say that…', 'ça me paraît + tính từ: cách phản đối nhẹ nhàng. il paraît que… = nghe nói là…') },
  { id: 'v-refaire-le-monde', fr: 'refaire le monde', pos: 'expression', ipa: 'ʁə.fɛʁ.lə.mɔ̃d', en: 'to put the world to rights (talking for hours)', vi: 'bàn chuyện thiên hạ, “sửa lại thế giới” bằng lời',
    ex: { fr: 'Au café, on refait le monde jusqu’à minuit.', en: 'At the café, we put the world to rights until midnight.', vi: 'Ở quán cà phê, người ta bàn chuyện thiên hạ đến nửa đêm.' }, note: L('Friendly and a little ironic: lots of ideas, few decisions.', 'Thân mật và hơi mỉa mai: nhiều ý tưởng, ít quyết định.') },
];

const day = {
  ...meta(38, 5, 'b1', L('« Coupons la poire en deux » — negotiating a solution', '« Mỗi bên nhường một nửa » — thương lượng một giải pháp')),
  prerequisites: ['fr-b1-w38-d04'],
  outcomes: [
    { id: 'o-object-politely', ...L('Disagree politely and insist without attacking: je vois ce que tu veux dire, mais… ; ça me paraît difficile ; j’insiste.', 'Phản đối lịch sự và nhấn mạnh mà không công kích: je vois ce que tu veux dire, mais… ; ça me paraît difficile ; j’insiste.') },
    { id: 'o-compromise', ...L('Propose and accept a compromise: et si on faisait les deux ? ; coupons la poire en deux ; d’accord, ça me va.', 'Đề xuất và chấp nhận thỏa hiệp: et si on faisait les deux ? ; coupons la poire en deux ; d’accord, ça me va.') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w38d05-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 5, 60: 7 }, outcomes: ['o-compromise'],
      title: L('New words: meeting halfway', 'Từ mới: gặp nhau ở giữa'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w38d05-v-match', 'vocabulary', 'solutions', L('Match each word with its meaning.', 'Nối mỗi từ với nghĩa của nó.'),
          [['le compromis', L('compromise', 'thỏa hiệp')], ['couper la poire en deux', L('to split the difference', 'mỗi bên nhường một nửa')], ['raisonnable', L('reasonable', 'hợp lý')],
           ['insister', L('to insist', 'nhấn mạnh')], ['paraître', L('to seem', 'có vẻ')], ['refaire le monde', L('to put the world to rights', 'bàn chuyện thiên hạ')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w38d05-v-e1', 'vocabulary', 'solutions', L('Lui veut la mer, elle veut la montagne : ils cherchent un…', 'Anh muốn biển, chị muốn núi: họ tìm một…'), ['compromis', 'canal', 'défilé'], 0, L('un compromis.', 'một sự thỏa hiệp.'), { optionsVi: ['thỏa hiệp', 'kênh đào', 'cuộc diễu hành'] }),
      ],
    },
    {
      id: 'w38d05-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 7, 60: 9 }, outcomes: ['o-object-politely', 'o-compromise'],
      title: L('Tools for a friendly negotiation', 'Công cụ cho một cuộc thương lượng thân thiện'),
      grammarTopic: { id: 'g-negotiate-solution', level: 'b1', title: L('Negotiating a solution: objecting politely, insisting, conceding, compromising, accepting', 'Thương lượng giải pháp: phản đối lịch sự, nhấn mạnh, nhượng bộ, thỏa hiệp, chấp nhận') },
      steps: [
        info('w38d05-g-i1', L('From « non » to « d’accord »', 'Từ « không » đến « đồng ý »'), [
          { t: 'table', head: [L('Move', 'Bước'), L('Tools', 'Công cụ')], rows: [
            [L('Object politely', 'Phản đối lịch sự'), 'Je vois ce que tu veux dire, mais… · Je ne suis pas tout à fait d’accord. · Ça me paraît difficile, parce que…'],
            [L('Give a point to the other', 'Công nhận một điểm của người kia'), 'Tu as raison sur un point. · C’est vrai que…'],
            [L('Insist', 'Nhấn mạnh'), 'J’insiste : … · Pour moi, c’est important.'],
            [L('Compromise', 'Thỏa hiệp'), 'Et si on faisait les deux ? · Coupons la poire en deux. · On pourrait trouver un compromis.'],
            [L('Accept', 'Chấp nhận'), 'D’accord, ça me va. · Je suis pour. · C’est raisonnable.']] },
          { t: 'p', text: L('In France, disagreeing is not rude — attacking the person is (week 35). The softeners do the work: ça me paraît instead of c’est, pas tout à fait instead of pas. And French cafés have a long history of debate: in Paris, Sartre and Simone de Beauvoir wrote and argued for hours at the Café de Flore in the 1940s. Today, friends still « refont le monde » over one coffee.', 'Ở Pháp, bất đồng không phải là bất lịch sự — công kích người khác mới là (tuần 35). Các từ làm mềm làm nên mọi chuyện: ça me paraît thay cho c’est, pas tout à fait thay cho pas. Và quán cà phê Pháp có truyền thống tranh luận lâu đời: ở Paris, Sartre và Simone de Beauvoir viết lách và tranh luận hàng giờ ở Café de Flore vào những năm 1940. Ngày nay, bạn bè vẫn « bàn chuyện thiên hạ » bên một tách cà phê.') },
        ]),
        mcq('w38d05-g-e1', 'grammar', 'solutions', L('Which is the politest way to disagree?', 'Cách phản đối nào lịch sự nhất?'), ['C’est nul, ton idée.', 'Je vois ce que tu veux dire, mais ça me paraît cher.', 'Non, non et non.'], 1, L('Recognise the idea, then soften: ça me paraît.', 'Ghi nhận ý kiến, rồi nói mềm: ça me paraît.')),
        mcq('w38d05-g-e2', 'grammar', 'si-clauses', L('« Et si on … les deux ? » (week 28: a suggestion)', '« Hay là mình… cả hai? » (tuần 28: một gợi ý)'), ['faisait', 'fait', 'fera'], 0, L('Et si on + imparfait = a suggestion.', 'Et si on + imparfait = một gợi ý.')),
        text('w38d05-g-e3', 'grammar', 'solutions', L('Complete: « Je ne suis pas tout à ___ d’accord. »', 'Hoàn thành: « Je ne suis pas tout à ___ d’accord. »'), ['fait'], L('pas tout à fait d’accord = not entirely in agreement.', 'pas tout à fait d’accord = không hoàn toàn đồng ý.'), { frame: 'Je ne suis pas tout à ___ d’accord.' }),
        mcq('w38d05-g-e4', 'vocabulary', 'solutions', L('« Coupons la poire en deux » means…', '« Coupons la poire en deux » nghĩa là…'), ['let’s eat a pear', 'let’s stop talking', 'let’s each give up half'], 2, L('Each side takes a step: a compromise.', 'Mỗi bên lùi một bước: thỏa hiệp.'), { optionsVi: ['ăn một quả lê nào', 'thôi đừng nói nữa', 'mỗi bên nhường một nửa'] }),
      ],
    },
    {
      id: 'w38d05-pron', type: 'pronunciation', skill: 'pronunciation', minutes: { 45: 6, 60: 8 }, outcomes: ['o-compromise'],
      title: L('Pronunciation: the liaisons of agreement', 'Phát âm: nối âm khi đồng tình'),
      steps: [
        info('w38d05-p-i1', L('Three liaisons of agreement', 'Ba nối âm khi đồng tình'), [
          { t: 'p', text: L('tout‿à fait [tu.ta.fɛ] — the t of tout links. c’est‿un compromis [sɛ.tœ̃.kɔ̃.pʁɔ.mi] (optional but usual; many speakers say [sɛ.tɛ̃]). vous‿avez raison [vu.za.ve.ʁɛ.zɔ̃] — s sounds [z]. Said smoothly, these phrases sound calm and sure: perfect for a negotiation.', 'tout‿à fait [tu.ta.fɛ] — chữ t của tout được nối. c’est‿un compromis [sɛ.tœ̃.kɔ̃.pʁɔ.mi] (không bắt buộc nhưng rất thường gặp; nhiều người nói [sɛ.tɛ̃]). vous‿avez raison [vu.za.ve.ʁɛ.zɔ̃] — s đọc thành [z]. Nói trôi chảy, những cụm này nghe điềm tĩnh và chắc chắn: rất hợp khi thương lượng.') },
        ]),
        mcq('w38d05-p-e1', 'pronunciation', 'liaison', L('How do you say tout à fait?', 'tout à fait đọc thế nào?'), ['[tu.a.fɛ]', '[tu.ta.fɛ]', '[tut.a.fɛt]'], 1, L('Liaison [t]; the final t of fait is silent.', 'Nối âm [t]; chữ t cuối của fait câm.')),
        mcq('w38d05-p-e2', 'pronunciation', 'liaison', L('In vous avez raison, the s of vous sounds…', 'Trong vous avez raison, chữ s của vous đọc là…'), ['[z]', '[s]', 'silent'], 0, L('Liaison in [z]: [vu.za.ve].', 'Nối âm [z]: [vu.za.ve].'), { optionsVi: ['[z]', '[s]', 'câm'] }),
        mcq('w38d05-p-e3', 'pronunciation', 'solutions', L('Listen. Does the speaker agree?', 'Nghe. Người nói có đồng ý không?'), ['Yes', 'No'], 1, L('Je ne suis pas tout à fait d’accord — a polite no.', 'Je ne suis pas tout à fait d’accord — một lời từ chối lịch sự.'), { optionsVi: ['Có', 'Không'], audio: 'Je ne suis pas tout à fait d’accord avec toi.' }),
        dictation('w38d05-p-dict1', 'Vous avez raison, c’est un compromis raisonnable.', L('vous‿avez, c’est‿un: two liaisons.', 'vous‿avez, c’est‿un: hai nối âm.')),
      ],
    },
    {
      id: 'w38d05-speak', type: 'speaking', skill: 'speaking', minutes: { 45: 21, 60: 28 }, outcomes: ['o-object-politely', 'o-compromise'],
      title: L('Speaking: the deadline at Karim’s café', 'Nói: hạn chót ở quán của Karim'),
      steps: [
        { id: 'w38d05-l-d1', kind: 'dialogue', heading: L('« Qu’est-ce qu’on met en premier ? »', '« Cái gì đưa lên đầu? »'), context: L('Friday 16 July, 16 h 30, on Karim’s terrace. Hugo reads the proposal aloud before taking it to the idea box (deadline 18 h). Sofia has come by before her night shift.', 'Thứ sáu, ngày 16 tháng bảy, 16 giờ 30, ngoài hiên quán Karim. Hugo đọc to bản đề xuất trước khi mang tới hộp ý kiến (hạn chót 18 giờ). Sofia ghé qua trước ca đêm.'), lines: [
          { sp: 'Hugo', fr: '« Premièrement, nous proposons de planter des arbres. » Alors, c’est bon ?', en: '“Firstly, we propose planting trees.” So, is it OK?', vi: '« Thứ nhất, chúng tôi đề xuất trồng cây. » Thế nào, được chưa?' },
          { sp: 'Léa', fr: 'Je vois ce que tu veux dire, mais les arbres en premier, ça me paraît difficile. Ils donneront de l’ombre dans dix ans ! Il faudrait commencer par la fontaine.', en: 'I see what you mean, but trees first seems difficult to me. They’ll give shade in ten years! We should start with the fountain.', vi: 'Mình hiểu ý cậu, nhưng để cây lên đầu thì mình thấy khó. Mười năm nữa chúng mới cho bóng râm! Nên bắt đầu bằng vòi nước.' },
          { sp: 'Minh', fr: 'Je ne suis pas tout à fait d’accord. Si on ne plante pas maintenant, dans dix ans, on n’aura toujours pas d’ombre.', en: 'I don’t entirely agree. If we don’t plant now, in ten years we still won’t have any shade.', vi: 'Mình không hoàn toàn đồng ý. Nếu không trồng bây giờ, mười năm nữa vẫn chẳng có bóng râm.' },
          { sp: 'Sofia', fr: 'Vous avez raison tous les deux. Mais à l’hôpital, pendant une canicule, on voit beaucoup de personnes âgées. L’eau, c’est urgent.', en: 'You’re both right. But at the hospital, during a heatwave, we see a lot of elderly people. Water is urgent.', vi: 'Hai cậu đều đúng. Nhưng ở bệnh viện, trong đợt nắng nóng, bọn mình gặp rất nhiều người già. Nước là việc cấp bách.' },
          { sp: 'Karim', fr: 'Bon, et si on faisait les deux ? Coupons la poire en deux : la fontaine et les bancs dès septembre, les arbres à la Sainte-Catherine.', en: 'Right, what if we did both? Let’s split the difference: the fountain and benches from September, the trees on Saint Catherine’s day.', vi: 'Thôi, hay là làm cả hai? Mỗi bên nhường một nửa: vòi nước và ghế băng từ tháng chín, cây thì trồng vào ngày Thánh Catherine.' },
          { sp: 'Minh', fr: 'D’accord, ça me va. Mais j’insiste : les arbres restent dans la lettre.', en: 'OK, that works for me. But I insist: the trees stay in the letter.', vi: 'Được, mình đồng ý. Nhưng mình nhấn mạnh: cây cối vẫn phải có trong thư.' },
          { sp: 'Léa', fr: 'Bien sûr ! C’est un compromis raisonnable.', en: 'Of course! It’s a reasonable compromise.', vi: 'Tất nhiên rồi! Đó là một thỏa hiệp hợp lý.' },
          { sp: 'Hugo', fr: 'Je change l’ordre : premièrement, la fontaine et les bancs ; deuxièmement, les arbres en novembre. Bref, tout le monde est content.', en: 'I’ll change the order: firstly the fountain and the benches; secondly the trees in November. In short, everyone’s happy.', vi: 'Mình đổi thứ tự: thứ nhất, vòi nước và ghế băng; thứ hai, trồng cây vào tháng mười một. Tóm lại, ai cũng vui.' },
          { sp: 'Karim', fr: 'Vous refaites le monde, comme Sartre et Beauvoir au Café de Flore !', en: 'You’re putting the world to rights, like Sartre and Beauvoir at the Café de Flore!', vi: 'Các cậu đang “sửa lại thế giới”, như Sartre và Beauvoir ở Café de Flore vậy!' },
          { sp: 'Léa', fr: 'Le monde, non. La place du marché, peut-être ! Allez, il est 17 h 15 : à la médiathèque !', en: 'The world, no. The market square, maybe! Come on, it’s 5:15: to the médiathèque!', vi: 'Thế giới thì không. Quảng trường chợ thì có lẽ! Nào, 17 giờ 15 rồi: đến thư viện thôi!' }],
          glossary: [['toujours pas', L('still not', 'vẫn chưa, vẫn không')], ['Allez !', L('Come on!', 'Nào!')]] },
        mcq('w38d05-l-q1', 'listening', 'solutions', L('Why does Léa object to the trees first?', 'Vì sao Léa phản đối việc để cây lên đầu?'), ['Trees are ugly', 'The council hates trees', 'They will only give shade in ten years'], 2, L('Ils donneront de l’ombre dans dix ans !', 'Mười năm nữa chúng mới cho bóng râm!'), { optionsVi: ['Cây xấu', 'Hội đồng ghét cây', 'Mười năm nữa chúng mới cho bóng râm'] }),
        mcq('w38d05-l-q2', 'listening', 'solutions', L('What is Karim’s compromise?', 'Thỏa hiệp của Karim là gì?'), ['Fountain and benches from September, trees on Saint Catherine’s day', 'Only trees', 'Parasols on the café terrace'], 0, L('coupons la poire en deux : la fontaine… dès septembre, les arbres à la Sainte-Catherine.', 'mỗi bên nhường một nửa: vòi nước… từ tháng chín, cây vào ngày Thánh Catherine.'), { optionsVi: ['Vòi nước và ghế băng từ tháng chín, cây vào ngày Thánh Catherine', 'Chỉ trồng cây', 'Dù che nắng ngoài hiên quán'] }),
        mcq('w38d05-l-q3', 'listening', 'solutions', L('What does Minh insist on?', 'Minh nhấn mạnh điều gì?'), ['The trees stay in the letter', 'Sending it tomorrow', 'Writing it in English'], 0, L('j’insiste : les arbres restent dans la lettre.', 'mình nhấn mạnh: cây vẫn có trong thư.'), { optionsVi: ['Cây vẫn có trong thư', 'Gửi vào ngày mai', 'Viết bằng tiếng Anh'] }),
        { id: 'w38d05-s1', kind: 'speak', skill: 'speaking',
          prompt: L('A friend proposes something you don’t like. Disagree politely: recognise the idea, soften (ça me paraît…), give your reason.', 'Một người bạn đề xuất điều bạn không thích. Hãy phản đối lịch sự: ghi nhận ý kiến, nói mềm (ça me paraît…), nêu lý do.'),
          question: 'Pour les vacances, je propose qu’on aille à Paris en août !', reference: 'Je vois ce que tu veux dire : Paris, c’est magique. Mais en août, ça me paraît difficile : il fait très chaud et certains restaurants sont fermés. Pourquoi ne pas y aller en septembre ?' },
        { id: 'w38d05-s2', kind: 'speak', skill: 'speaking',
          prompt: L('Two friends can’t agree: one wants the cinema, the other a restaurant. Propose a compromise.', 'Hai người bạn không thống nhất được: một người muốn đi xem phim, người kia muốn đi nhà hàng. Hãy đề xuất một thỏa hiệp.'),
          question: 'Elle veut le cinéma, moi, le restaurant. Qu’est-ce qu’on fait ?', reference: 'J’ai une idée : et si on faisait les deux ? On va au cinéma à 18 h, et après, on dîne au restaurant. C’est raisonnable, non ?' },
        { id: 'w38d05-s3', kind: 'speak', skill: 'speaking',
          prompt: L('Insist politely on one point that matters to you, after giving the other person a point.', 'Nhấn mạnh lịch sự một điểm quan trọng với bạn, sau khi công nhận một điểm của người kia.'),
          question: 'Alors, on ne prend pas le train, c’est trop cher ?', reference: 'Tu as raison sur un point : le train est cher. Mais j’insiste : c’est plus rapide et moins fatigant que la voiture. Pour moi, c’est important.' },
        { id: 'w38d05-s4', kind: 'speak', skill: 'speaking', optional45: true,
          prompt: L('Close a discussion: sum up the decision in two sentences with bref and tout le monde.', 'Khép lại cuộc thảo luận: tóm tắt quyết định trong hai câu với bref và tout le monde.'),
          question: 'Bon, alors, qu’est-ce qu’on a décidé ?', reference: 'Bref, la fontaine et les bancs dès septembre, et les arbres en novembre. Tout le monde est d’accord, on envoie la lettre !' },
      ],
    },
    {
      id: 'w38d05-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 6, 60: 8 }, outcomes: ['o-compromise'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        mcq('w38d05-c1', 'grammar', 'solutions', L('« Ça me … difficile. » (it seems)', '« Tôi thấy… khó. » (có vẻ)'), ['paraît', 'paraître', 'paru'], 0, L('ça me paraît + adjective.', 'ça me paraît + tính từ.')),
        text('w38d05-c2', 'vocabulary', 'solutions', L('Complete: C’est un ___ raisonnable. (compromise)', 'Hoàn thành: C’est un ___ raisonnable. (thỏa hiệp)'), ['compromis'], L('un compromis — no change in the plural.', 'un compromis — số nhiều không đổi.'), { frame: 'C’est un ___ raisonnable.' }),
        mcq('w38d05-c3', 'grammar', 'argument', L('Review from week 23: « Les arbres, c’est lent. …, c’est efficace. »', 'Ôn tuần 23: « Trồng cây thì chậm. …, lại hiệu quả. »'), ['Certes', 'Pourtant', 'En outre'], 1, L('An opposition after a weak point → pourtant (however). En outre would add in the same direction; certes concedes before a mais.', 'Đối lập sau một điểm yếu → pourtant (tuy nhiên). En outre thêm ý cùng chiều; certes nhượng bộ trước mais.')),
      ],
    },
  ],
};

day.provenance.created = '2026-12-01';

day.provenance.created = '2026-12-01';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-12-01', by: 'Claude (AI acting as French teacher) + automated QA', notes: "Negotiating a solution (objecting politely, insisting, conceding, compromise, couper la poire en deux) at the Friday 16 July deadline; liaisons tout‿à fait, vous‿avez (c'est‿un marked optional). Culture: refaire le monde; Sartre and Beauvoir at the Café de Flore (1940s). Review: Karim's line reordered (« et si on faisait les deux ? » before the split); a reference that misused couper la poire en deux fixed; « cet été » → « dès septembre » (the vote is in September); a review item re-labelled to week 23 and made natural; « beaucoup de restaurants fermés en août » hedged to « certains »; answers rebalanced from 75%." };

module.exports = day;
