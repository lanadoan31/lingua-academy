// Week 47 · Day 5 — Speaking: persuading an audience and answering objections — Je comprends votre inquiétude, mais…; Vous avez raison de souligner que… ; cependant…; Si je vous ai bien compris, vous craignez que + subjunctive; Permettez-moi de vous rassurer. Story: Friday 17 September, 19 h, the neighbourhood council votes at the médiathèque on the market square (week 38: Minh and Hugo's proposal of a fountain and benches in the shade; Karim's compromise — fountain and benches first, trees later). Culture: the Wallace fountains of Paris (1872), the conseils de quartier (law of 2002 on local democracy), and the anniversary of Badinter's speech (17 September 1981). AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-inquietude', fr: 'inquiétude', pos: 'noun', gender: 'f', article: 'l’', plural: 'inquiétudes', ipa: 'ɛ̃.kje.tyd', en: 'worry, concern', vi: 'sự lo lắng',
    ex: { fr: 'Je comprends votre inquiétude.', en: 'I understand your concern.', vi: 'Tôi hiểu sự lo lắng của ông/bà.' }, note: L('From inquiet / inquiète (worried).', 'Từ inquiet / inquiète (lo lắng).') },
  { id: 'v-craindre', fr: 'craindre que', pos: 'verb', ipa: 'kʁɛ̃dʁ kə', en: 'to fear that', vi: 'sợ rằng, e rằng',
    ex: { fr: 'Les voisins craignent que la fontaine fasse du bruit.', en: 'The neighbours fear that the fountain will make noise.', vi: 'Hàng xóm sợ rằng đài nước sẽ gây ồn.' }, note: L('+ subjunctive, like avoir peur que (week 42). je crains, nous craignons; past participle craint. In formal writing you may see a « ne » that is not negative: je crains qu’il ne pleuve.', '+ subjonctif, giống avoir peur que (tuần 42). je crains, nous craignons; phân từ quá khứ craint. Trong văn viết trang trọng có thể gặp « ne » không mang nghĩa phủ định: je crains qu’il ne pleuve.') },
  { id: 'v-adopter', fr: 'adopter', pos: 'verb', ipa: 'a.dɔp.te', en: 'to adopt, to pass (a proposal)', vi: 'thông qua (một đề xuất)',
    ex: { fr: 'La proposition a été adoptée.', en: 'The proposal was passed.', vi: 'Đề xuất đã được thông qua.' }, note: L('Also to adopt a child or an animal.', 'Cũng có nghĩa nhận nuôi một đứa trẻ hay một con vật.') },
  { id: 'v-unanimite', fr: 'à l’unanimité', pos: 'expression', ipa: 'a ly.na.ni.mi.te', en: 'unanimously', vi: 'nhất trí hoàn toàn',
    ex: { fr: 'Les bancs ont été adoptés à l’unanimité.', en: 'The benches were passed unanimously.', vi: 'Các ghế băng đã được thông qua với sự nhất trí hoàn toàn.' }, note: L('Compare: à la majorité (week 25).', 'So sánh: à la majorité (theo đa số, tuần 25).') },
  { id: 'v-impot', fr: 'impôt', pos: 'noun', gender: 'm', article: 'l’', plural: 'impôts', ipa: 'ɛ̃.po', en: 'tax', vi: 'thuế',
    ex: { fr: 'Qui va payer ? Nos impôts !', en: 'Who will pay? Our taxes!', vi: 'Ai sẽ trả? Tiền thuế của chúng ta!' }, note: L('The t is silent: [ɛ̃.po].', 'Chữ t không đọc: [ɛ̃.po].') },
];

const day = {
  ...meta(47, 5, 'b2', L('« Je comprends votre inquiétude, mais… » — answering objections', '« Tôi hiểu sự lo lắng của ông/bà, nhưng… » — trả lời các ý kiến phản đối')),
  prerequisites: ['fr-b2-w47-d04'],
  outcomes: [
    { id: 'o-objections', ...L('Answer an objection politely: acknowledge, reformulate, reassure, refute.', 'Trả lời một ý kiến phản đối một cách lịch sự: ghi nhận, diễn đạt lại, trấn an, bác bỏ.') },
    { id: 'o-convaincre-public', ...L('Persuade an audience in a short, structured speech.', 'Thuyết phục khán giả bằng một bài nói ngắn, có cấu trúc.') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w47d05-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 5, 60: 7 }, outcomes: ['o-objections'],
      title: L('New words: a public meeting', 'Từ mới: một cuộc họp công khai'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w47d05-v-match', 'vocabulary', 'debate', L('Match each word with its meaning.', 'Nối mỗi từ với nghĩa của nó.'),
          [['l’inquiétude', L('worry', 'sự lo lắng')], ['craindre que', L('to fear that', 'sợ rằng')], ['adopter', L('to pass (a proposal)', 'thông qua')], ['à l’unanimité', L('unanimously', 'nhất trí hoàn toàn')], ['l’impôt', L('tax', 'thuế')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
      ],
    },
    {
      id: 'w47d05-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 9, 60: 12 }, outcomes: ['o-objections'],
      title: L('Grammar for interaction: four steps to answer an objection', 'Ngữ pháp giao tiếp: bốn bước trả lời ý kiến phản đối'),
      grammarTopic: { id: 'g-repondre-objection', level: 'b2', title: L('Answering an objection: Je comprends votre inquiétude; Si je vous ai bien compris, vous craignez que + subjunctive; Permettez-moi de vous rassurer; Vous avez raison de souligner que… ; cependant…', 'Trả lời ý kiến phản đối: Je comprends votre inquiétude; Si je vous ai bien compris, vous craignez que + subjonctif; Permettez-moi de vous rassurer; Vous avez raison de souligner que… ; cependant…') },
      steps: [
        info('w47d05-g-i1', L('Acknowledge → reformulate → reassure → refute', 'Ghi nhận → diễn đạt lại → trấn an → bác bỏ'), [
          { t: 'table', head: [L('Step', 'Bước'), L('Formula', 'Công thức')], rows: [
            [L('1. acknowledge', '1. ghi nhận'), 'Je comprends votre inquiétude. · Vous avez raison de souligner que…'],
            [L('2. reformulate', '2. diễn đạt lại'), 'Si je vous ai bien compris, vous craignez que la fontaine fasse du bruit.'],
            [L('3. reassure', '3. trấn an'), 'Permettez-moi de vous rassurer : …'],
            [L('4. refute with a fact', '4. bác bỏ bằng sự kiện'), 'Cependant, … · Or, … · En réalité, …']] },
          { t: 'p', text: L('Reformulating shows you have listened — and lets you choose the words of the debate. craindre que and avoir peur que take the subjunctive: vous craignez que la fontaine coûte trop cher.', 'Diễn đạt lại cho thấy bạn đã lắng nghe — và giúp bạn chọn từ ngữ cho cuộc tranh luận. craindre que và avoir peur que đi với subjonctif: vous craignez que la fontaine coûte trop cher.') },
          { t: 'mistakes', rows: [
            ['Vous craignez que la fontaine coûtera trop cher.', 'Vous craignez que la fontaine coûte trop cher.', L('craindre que + subjunctive.', 'craindre que + subjonctif.')],
            ['Vous avez raison, mais vous avez tort.', 'Vous avez raison de souligner le coût ; cependant…', L('Say exactly what is right, then add your point.', 'Nói rõ điều gì đúng, rồi thêm ý của bạn.')]] },
        ]),
        mcq('w47d05-g-e1', 'grammar', 'subjonctif', L('« Vous craignez que les bancs … des jeunes la nuit. » (attirer = to attract)', '« Vous craignez que les bancs … des jeunes la nuit. » (attirer = to attract) (Ông/bà sợ rằng các ghế băng sẽ thu hút người trẻ ban đêm.)'), ['attiraient', 'attireront', 'attirent'], 2, L('craindre que + subjunctive: attirent (same form as the indicative for -er verbs in ils).', 'craindre que + subjonctif: attirent (với động từ -er ở ils, cùng dạng với trần thuật).')),
        mcq('w47d05-g-e2', 'grammar', 'subjonctif', L('« Ils ont peur que la fontaine … trop cher. » (coûter)', '« Ils ont peur que la fontaine … trop cher. » (coûter)'), ['coûtera', 'coûte', 'a coûté'], 1, L('avoir peur que + subjunctive.', 'avoir peur que + subjonctif.')),
        order('w47d05-g-e3', 'grammar', 'debate', L('Put the answer in order.', 'Sắp xếp câu trả lời.'),
          ['Je comprends votre inquiétude.', 'Si je vous ai bien compris, vous craignez le bruit.', 'Permettez-moi de vous rassurer :', 'la fontaine ne fera pas de bruit.'], L('Acknowledge → reformulate → reassure → fact.', 'Ghi nhận → diễn đạt lại → trấn an → sự kiện.'), ['Permettez-moi de vous rassurer :', 'la fontaine ne fera pas de bruit.', 'Je comprends votre inquiétude.', 'Si je vous ai bien compris, vous craignez le bruit.']),
        mcq('w47d05-g-e4', 'grammar', 'debate', L('Which answer acknowledges the objection before refuting it?', 'Câu trả lời nào ghi nhận ý kiến phản đối trước khi bác bỏ?'), ['Le coût ? Peu importe !', 'C’est faux, le coût est bas.', 'Vous avez raison de souligner le coût ; cependant, la mairie paie la moitié.'], 2, L('Acknowledge, then cependant + a fact.', 'Ghi nhận, rồi cependant + một sự kiện.')),
        text('w47d05-g-e5', 'grammar', 'debate', L('Complete: « Permettez-moi de vous ___ : les travaux dureront une semaine. » (to reassure)', 'Hoàn thành: « Permettez-moi de vous ___ : les travaux dureront une semaine. » (trấn an)'), ['rassurer'], L('permettez-moi de + infinitive.', 'permettez-moi de + nguyên mẫu.'), { frame: 'Permettez-moi de vous ___ : les travaux dureront une semaine.' }),
      ],
    },
    {
      id: 'w47d05-pron', type: 'pronunciation', skill: 'pronunciation', minutes: { 45: 6, 60: 8 }, outcomes: ['o-convaincre-public'],
      title: L('Pronunciation: the silent letters of impôt and craint', 'Phát âm: những chữ câm trong impôt và craint'),
      steps: [
        info('w47d05-p-i1', L('Written, not heard', 'Viết mà không đọc'), [
          { t: 'p', text: L('Silent final letters: l’impôt [ɛ̃.po], il craint [kʁɛ̃], le banc [bɑ̃], vous craignez [kʁɛ.ɲe] (silent z; gn = [ɲ], week 46). il craint has no [ɲ]; ils craignent [kʁɛɲ] ends in a heard [ɲ]: that is how you hear the plural.', 'Các chữ cuối không đọc: l’impôt [ɛ̃.po], il craint [kʁɛ̃], le banc [bɑ̃], vous craignez [kʁɛ.ɲe] (chữ z không đọc; gn = [ɲ], tuần 46). il craint không có [ɲ]; ils craignent [kʁɛɲ] kết thúc bằng âm [ɲ] nghe rõ: đó là cách nhận ra số nhiều.') },
        ]),
        mcq('w47d05-p-e1', 'pronunciation', 'sounds', L('Listen. One person or several?', 'Nghe. Một người hay nhiều người?'), ['one (il craint)', 'several (ils craignent)'], 1, L('[kʁɛɲ]: the [ɲ] = plural.', '[kʁɛɲ]: âm [ɲ] = số nhiều.'), { audio: 'Ils craignent le bruit.', optionsVi: ['một (il craint)', 'nhiều (ils craignent)'] }),
        mcq('w47d05-p-e2', 'pronunciation', 'sounds', L('How is « impôt » pronounced?', '« impôt » đọc thế nào?'), ['[ɛ̃.pot]', '[ɛ̃.po]', '[im.pot]'], 1, L('im- = [ɛ̃]; the t is silent.', 'im- = [ɛ̃]; chữ t không đọc.')),
        dictation('w47d05-p-dict1', 'Je comprends votre inquiétude.', L('inquiétude [ɛ̃.kje.tyd].', 'inquiétude [ɛ̃.kje.tyd].')),
      ],
    },
    {
      id: 'w47d05-listen', type: 'listening', skill: 'listening', minutes: { 45: 10, 60: 13 }, outcomes: ['o-objections', 'o-convaincre-public'],
      title: L('Listening: the vote', 'Nghe: cuộc bỏ phiếu'),
      steps: [
        { id: 'w47d05-l-d1', kind: 'dialogue', heading: L('« Qui veut encore un marché sans ombre et sans eau ? »', '« Ai còn muốn một khu chợ không bóng mát và không nước? »'), context: L('Friday 17 September, 19 h, at the médiathèque. M. Lambert chairs the neighbourhood council (vous with everyone). Minh presents the proposal he wrote with Hugo in July. Hugo, Marcel Roux and a neighbour, Mme Fabre, are there. Karim is at work.', 'Thứ sáu, ngày 17 tháng chín, 19 giờ, ở thư viện. Ông Lambert chủ trì hội đồng khu phố (xưng vous với mọi người). Minh trình bày đề xuất mà cậu đã viết cùng Hugo hồi tháng bảy. Hugo, ông Marcel Roux và một người hàng xóm, bà Fabre, có mặt. Karim đang đi làm.'), lines: [
          { sp: 'M. Lambert', fr: 'Bonsoir à tous. Avant de voter sur la place du marché, je donne la parole à M. Tran.', en: 'Good evening, everyone. Before we vote on the market square, I give the floor to Mr Tran.', vi: 'Chào buổi tối mọi người. Trước khi bỏ phiếu về quảng trường chợ, tôi xin mời anh Tran phát biểu.' },
          { sp: 'Minh', fr: 'Merci, monsieur le président. En juillet, il a fait trente-six degrés. Qui veut encore un marché sans ombre et sans eau ? Avec une fontaine, les enfants pourront boire. Avec des bancs à l’ombre, les personnes âgées pourront se reposer. Avec des arbres, plus tard, la place redeviendra vivante.', en: 'Thank you, Mr Chairman. In July it was thirty-six degrees. Who still wants a market with no shade and no water? With a fountain, children will be able to drink. With benches in the shade, elderly people will be able to rest. With trees, later, the square will come back to life.', vi: 'Cảm ơn ông chủ tịch. Hồi tháng bảy, trời ba mươi sáu độ. Ai còn muốn một khu chợ không bóng mát và không nước? Có đài nước, trẻ em sẽ được uống nước. Có ghế băng dưới bóng mát, người cao tuổi sẽ được nghỉ ngơi. Có cây xanh, sau này, quảng trường sẽ sống động trở lại.' },
          { sp: 'Mme Fabre', fr: 'Moi, j’habite juste en face. Je crains que les bancs attirent du monde la nuit, et qu’on ne puisse plus dormir.', en: 'I live just opposite. I’m afraid the benches will attract people at night and that we won’t be able to sleep any more.', vi: 'Tôi sống ngay đối diện. Tôi sợ rằng các ghế băng sẽ thu hút người ta ban đêm, và chúng tôi sẽ không ngủ được nữa.' },
          { sp: 'Minh', fr: 'Je comprends votre inquiétude, madame. Si je vous ai bien compris, vous craignez le bruit le soir. Permettez-moi de vous rassurer : nous avons déplacé les bancs ; ils seront près des étals, pas sous vos fenêtres, et la fontaine s’arrêtera la nuit.', en: 'I understand your concern, madam. If I’ve understood you correctly, you fear noise in the evening. Allow me to reassure you: we have moved the benches; they will be near the stalls, not under your windows, and the fountain will stop at night.', vi: 'Tôi hiểu sự lo lắng của bà. Nếu tôi hiểu đúng, bà sợ tiếng ồn vào buổi tối. Cho phép tôi trấn an bà: chúng tôi đã dời các ghế băng; chúng sẽ ở gần các sạp hàng, không phải dưới cửa sổ nhà bà, và đài nước sẽ tắt vào ban đêm.' },
          { sp: 'Marcel Roux', fr: 'Et qui va payer ? Nos impôts, évidemment !', en: 'And who’s going to pay? Our taxes, obviously!', vi: 'Thế ai sẽ trả tiền? Tiền thuế của chúng ta, hiển nhiên rồi!' },
          { sp: 'Hugo', fr: 'Vous avez raison de souligner le coût, monsieur Roux. Cependant, une fontaine comme les fontaines Wallace de Paris coûte bien moins cher qu’un hôpital rempli en pleine canicule. Et ces fontaines-là, installées à partir de 1872, sont toujours là !', en: 'You are right to stress the cost, Mr Roux. However, a fountain like the Wallace fountains in Paris costs far less than a hospital full in the middle of a heatwave. And those fountains, put up from 1872 on, are still there!', vi: 'Ông có lý khi nhấn mạnh chi phí, ông Roux. Tuy nhiên, một đài nước như các đài nước Wallace ở Paris rẻ hơn nhiều so với một bệnh viện quá tải giữa đợt nắng nóng. Và những đài nước ấy, được lắp đặt từ năm 1872, đến nay vẫn còn!' },
          { sp: 'Marcel Roux', fr: 'Bon… Pour une fontaine, j’ai toujours dit oui. Le pain, c’est mieux avec de l’eau fraîche !', en: 'Well… For a fountain, I’ve always said yes. Bread is better with fresh water!', vi: 'Thôi được… Một đài nước thì tôi luôn đồng ý. Bánh mì thì ăn với nước mát vẫn ngon hơn!' },
          { sp: 'M. Lambert', fr: 'Passons au vote. Le projet de fontaine et de bancs est adopté à l’unanimité ; il sera transmis à la mairie d’arrondissement. Les arbres seront étudiés pour l’an prochain. Merci, et une pensée pour Robert Badinter : il y a quarante-six ans jour pour jour, il parlait lui aussi pour convaincre.', en: 'Let’s move to the vote. The fountain-and-benches proposal is passed unanimously; it will go to the district town hall. The trees will be studied for next year. Thank you — and a thought for Robert Badinter: forty-six years ago to the day, he too was speaking to convince.', vi: 'Chúng ta chuyển sang bỏ phiếu. Đề xuất đài nước và ghế băng được thông qua nhất trí; đề xuất sẽ được chuyển lên tòa thị chính quận. Cây xanh sẽ được xem xét cho năm sau. Cảm ơn mọi người, và xin nghĩ đến Robert Badinter: đúng bốn mươi sáu năm trước, ông cũng đã nói để thuyết phục.' }],
          glossary: [['les fontaines Wallace', L('green cast-iron drinking fountains, given to Paris by Richard Wallace from 1872', 'những đài nước uống bằng gang màu xanh lá, do Richard Wallace tặng Paris từ năm 1872')], ['la canicule', L('heatwave', 'đợt nắng nóng gay gắt')], ['jour pour jour', L('to the day', 'đúng ngày')], ['donner la parole à', L('to give the floor to', 'mời phát biểu')]] },
        mcq('w47d05-l-q1', 'listening', 'argument', L('Minh’s speech uses…', 'Bài nói của Minh dùng…'), ['irony', 'only figures', 'a rhetorical question and an anaphora in three'], 2, L('« Qui veut encore… ? » and « Avec… Avec… Avec… » (Tuesday).', '« Qui veut encore… ? » và « Avec… Avec… Avec… » (thứ Ba).'), { optionsVi: ['sự mỉa mai', 'chỉ có số liệu', 'một câu hỏi tu từ và một phép điệp ba lần'] }),
        mcq('w47d05-l-q2', 'listening', 'debate', L('What does Mme Fabre fear?', 'Bà Fabre sợ điều gì?'), ['The cost', 'Noise at night because of the benches', 'The trees'], 1, L('« Je crains que les bancs attirent du monde la nuit ».', '« Je crains que les bancs attirent du monde la nuit » (tôi sợ rằng các ghế băng sẽ thu hút người ta ban đêm).'), { optionsVi: ['Chi phí', 'Tiếng ồn ban đêm vì các ghế băng', 'Cây xanh'] }),
        mcq('w47d05-l-q3', 'listening', 'debate', L('How does Minh answer her?', 'Minh trả lời bà ấy thế nào?'), ['He does not answer', 'He says she is wrong', 'He acknowledges, reformulates, reassures and gives facts'], 2, L('The four steps of the day.', 'Bốn bước của bài hôm nay.'), { optionsVi: ['Cậu không trả lời', 'Cậu nói bà sai', 'Cậu ghi nhận, diễn đạt lại, trấn an và đưa ra sự kiện'] }),
        mcq('w47d05-l-q4', 'listening', 'culture', L('What are the Wallace fountains?', 'Đài nước Wallace là gì?'), ['Drinking fountains given to Paris from 1872', 'Fountains in Lyon’s place des Terreaux', 'Fountains destroyed in 1970'], 0, L('Richard Wallace’s gift to Paris, still there.', 'Món quà của Richard Wallace tặng Paris, vẫn còn đến nay.'), { optionsVi: ['Đài nước uống được tặng cho Paris từ năm 1872', 'Đài nước ở quảng trường Terreaux của Lyon', 'Đài nước bị phá năm 1970'] }),
        mcq('w47d05-l-q5', 'listening', 'debate', L('What is the result of the vote?', 'Kết quả cuộc bỏ phiếu là gì?'), ['The fountain-and-benches proposal passed unanimously, sent to the district town hall; trees studied for next year', 'Everything rejected', 'Trees first'], 0, L('Karim’s compromise of week 38 wins. (A conseil de quartier gives opinions; the mairie decides.)', 'Thỏa hiệp của Karim ở tuần 38 đã thắng. (Hội đồng khu phố đưa ý kiến; tòa thị chính quyết định.)'), { optionsVi: ['Đề xuất đài nước và ghế băng được thông qua nhất trí, chuyển lên tòa thị chính quận; cây xanh xem xét năm sau', 'Mọi thứ bị bác bỏ', 'Ưu tiên cây xanh'] }),
        mcq('w47d05-l-q6', 'listening', 'culture', L('Why does M. Lambert mention Robert Badinter?', 'Vì sao ông Lambert nhắc đến Robert Badinter?'), ['It is 17 September, the anniversary of his 1981 speech', 'Badinter lived in the neighbourhood', 'Badinter designed fountains'], 0, L('« il y a quarante-six ans jour pour jour ».', '« il y a quarante-six ans jour pour jour » (đúng bốn mươi sáu năm trước).'), { optionsVi: ['Hôm nay là 17 tháng chín, ngày kỷ niệm bài diễn văn năm 1981 của ông', 'Badinter sống ở khu phố này', 'Badinter thiết kế đài nước'] }),
        dictation('w47d05-l-dict1', 'Le projet est adopté à l’unanimité.', L('adopté agrees with le projet.', 'adopté hợp với le projet.')),
      ],
    },
    {
      id: 'w47d05-speak', type: 'speaking', skill: 'speaking', minutes: { 45: 10, 60: 13 }, outcomes: ['o-objections', 'o-convaincre-public'],
      title: L('Speaking: your turn at the council', 'Nói: đến lượt bạn ở hội đồng'),
      steps: [
        { id: 'w47d05-s1', kind: 'speak', skill: 'speaking',
          prompt: L('Propose one improvement for your street to the council in three sentences: a rhetorical question, then an anaphora.', 'Đề xuất một cải thiện cho con phố của bạn trước hội đồng trong ba câu: một câu hỏi tu từ, rồi một phép điệp.'),
          question: 'Vous avez la parole.', reference: 'Qui aime traverser une rue sans passage piéton ? Avec un passage, les enfants seront en sécurité. Avec un passage, les voitures ralentiront.' },
        { id: 'w47d05-s2', kind: 'speak', skill: 'speaking',
          prompt: L('A neighbour objects to the cost. Answer in four steps: acknowledge, reformulate (vous craignez que…), reassure, refute with a fact.', 'Một người hàng xóm phản đối vì chi phí. Trả lời theo bốn bước: ghi nhận, diễn đạt lại (vous craignez que…), trấn an, bác bỏ bằng một sự kiện.'),
          question: 'Ça va coûter une fortune !', reference: 'Je comprends votre inquiétude. Si je vous ai bien compris, vous craignez que les travaux coûtent trop cher. Permettez-moi de vous rassurer : un passage piéton coûte peu, et la mairie a déjà un budget pour la sécurité.' },
        { id: 'w47d05-s3', kind: 'speak', skill: 'speaking', optional45: true,
          prompt: L('Another neighbour is right on one point. Concede it with « Vous avez raison de souligner que… », then add your point with cependant.', 'Một người hàng xóm khác đúng ở một điểm. Nhượng bộ với « Vous avez raison de souligner que… », rồi thêm ý của bạn với cependant.'),
          question: 'Les travaux vont bloquer la rue pendant des semaines.', reference: 'Vous avez raison de souligner que les travaux vont gêner. Cependant, ils ne dureront que quelques jours, et la rue sera plus sûre pour toujours.' },
      ],
    },
    {
      id: 'w47d05-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 5, 60: 7 }, outcomes: ['o-objections'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        mcq('w47d05-c1', 'grammar', 'subjonctif', L('« Je crains qu’il … trop tard. » (être)', '« Je crains qu’il … trop tard. » (être)'), ['soit', 'est', 'sera'], 0, L('craindre que + subjunctive.', 'craindre que + subjonctif.')),
        mcq('w47d05-c2', 'grammar', 'debate', L('The first step to answer an objection is to…', 'Bước đầu tiên để trả lời một ý kiến phản đối là…'), ['acknowledge it', 'refute it immediately', 'ignore it'], 0, L('Je comprends votre inquiétude…', 'Je comprends votre inquiétude…'), { optionsVi: ['ghi nhận nó', 'bác bỏ nó ngay', 'phớt lờ nó'] }),
        mcq('w47d05-c3', 'vocabulary', 'debate', L('Everyone voted yes: the proposal was adopted…', 'Mọi người đều bỏ phiếu thuận: đề xuất được thông qua…'), ['à l’unanimité', 'à la majorité', 'à l’impôt'], 0, L('à l’unanimité = everyone.', 'à l’unanimité = tất cả mọi người.')),
        mcq('w47d05-c4', 'grammar', 'argument', L('Review (Thursday): the wider question at the end of an essay is…', 'Ôn (thứ Năm): câu hỏi mở rộng ở cuối bài luận là…'), ['l’ouverture', 'l’accroche', 'la thèse'], 0, L('l’ouverture.', 'l’ouverture.')),
      ],
    },
  ],
};

day.provenance.created = '2026-12-02';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-12-02', by: 'Claude (AI acting as French teacher) + automated QA', notes: "Answering objections: Je comprends votre inquiétude; Si je vous ai bien compris, vous craignez que + subjunctive; Permettez-moi de vous rassurer; Vous avez raison de souligner que… ; cependant. Story: the neighbourhood council (Friday 17 September, 19 h, médiathèque) — Minh's speech, Mme Fabre's worry about noise, Marcel Roux's taxes, Hugo's answer; the proposal (fountain and benches) passed unanimously and sent to the district town hall, trees next year. Culture: the Wallace fountains (from 1872), the anniversary of Badinter's speech. Review: **a conseil de quartier is consultative (law of 2002)** → the vote approves a proposal sent to the mairie; « depuis 1872, jamais démolies » overstated → toujours là; a misleading rule on [ɲ] in craignez/craignent; Hugo now listed in the scene; Minh has moved the benches (consistent with Saturday's letter); untaught words glossed." };

module.exports = day;
