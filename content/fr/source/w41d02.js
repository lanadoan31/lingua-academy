// Week 41 · Day 2 — Listening and pronunciation: hearing and using the degrees of agreement (tout à fait, plutôt, en partie, dans une certaine mesure, pas forcément, pas tout à fait, pas du tout) and il me semble que; Molière's Le Misanthrope (Alceste and Philinte); the flat-share prepares Friday's café philo; franc / franche, certain / certaine. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-franchise', fr: 'franchise', pos: 'noun', gender: 'f', article: 'la', plural: 'franchises', ipa: 'fʁɑ̃.ʃiz', en: 'frankness, honesty (in speech)', vi: 'sự thẳng thắn',
    ex: { fr: 'J’aime sa franchise : il dit ce qu’il pense.', en: 'I like his frankness: he says what he thinks.', vi: 'Tôi thích sự thẳng thắn của anh ấy: anh ấy nói điều mình nghĩ.' }, note: L('en toute franchise = to be completely honest.', 'en toute franchise = thành thật mà nói.') },
  { id: 'v-franc', fr: 'franc / franche', pos: 'adjective', ipa: 'fʁɑ̃ / fʁɑ̃ʃ', en: 'frank, straightforward', vi: 'thẳng thắn',
    ex: { fr: 'Sois franche : tu n’aimes pas mon gâteau ?', en: 'Be frank: you don’t like my cake?', vi: 'Nói thẳng đi: cậu không thích bánh của mình à?' }, note: L('The c of franc is silent: [fʁɑ̃]. Feminine franche [fʁɑ̃ʃ], like blanc → blanche.', 'Chữ c của franc câm: [fʁɑ̃]. Giống cái franche [fʁɑ̃ʃ], như blanc → blanche.') },
  { id: 'v-flatter', fr: 'flatter', pos: 'verb', ipa: 'fla.te', en: 'to flatter', vi: 'nịnh, tâng bốc',
    ex: { fr: 'Il flatte tout le monde pour être aimé.', en: 'He flatters everyone to be liked.', vi: 'Anh ta nịnh mọi người để được yêu mến.' }, note: L('la flatterie = flattery.', 'la flatterie = lời nịnh.') },
  { id: 'v-blesser', fr: 'blesser', pos: 'verb', ipa: 'ble.se', en: 'to hurt (someone’s feelings; also: to injure)', vi: 'làm tổn thương (tình cảm; cũng: làm bị thương)',
    ex: { fr: 'La vérité peut blesser.', en: 'The truth can hurt.', vi: 'Sự thật có thể làm tổn thương.' }, note: L('Not « to bless » (bénir)! un blessé = an injured person.', 'Không phải « ban phước » (bénir)! un blessé = người bị thương.') },
  { id: 'v-hypocrite', fr: 'hypocrite', pos: 'adjective', ipa: 'i.pɔ.kʁit', en: 'hypocritical; a hypocrite', vi: 'đạo đức giả; kẻ đạo đức giả',
    ex: { fr: 'Être poli, ce n’est pas forcément être hypocrite.', en: 'Being polite is not necessarily being hypocritical.', vi: 'Lịch sự không nhất thiết là đạo đức giả.' }, note: L('Same form in the masculine and the feminine. The h is silent: l’hypocrite.', 'Giống đực và giống cái cùng một dạng. Chữ h câm: l’hypocrite.') },
  { id: 'v-pas-forcement', fr: 'pas forcément', pos: 'expression', ipa: 'pa fɔʁ.se.mɑ̃', en: 'not necessarily', vi: 'không nhất thiết, chưa chắc',
    ex: { fr: 'Un plat cher n’est pas forcément bon.', en: 'An expensive dish is not necessarily good.', vi: 'Một món đắt chưa chắc đã ngon.' }, note: L('A polite way to disagree: instead of « non », you say « not necessarily ».', 'Một cách lịch sự để không đồng ý: thay vì nói « không », bạn nói « chưa chắc ».') },
  { id: 'v-en-partie', fr: 'en partie', pos: 'expression', ipa: 'ɑ̃ paʁ.ti', en: 'partly', vi: 'một phần',
    ex: { fr: 'Je suis en partie d’accord avec toi.', en: 'I partly agree with you.', vi: 'Mình đồng ý với cậu một phần.' }, note: null },
  { id: 'v-certaine-mesure', fr: 'dans une certaine mesure', pos: 'expression', ipa: 'dɑ̃.zyn sɛʁ.tɛn mə.zyʁ', en: 'to a certain extent', vi: 'ở một mức độ nào đó',
    ex: { fr: 'Dans une certaine mesure, Alceste a raison.', en: 'To a certain extent, Alceste is right.', vi: 'Ở một mức độ nào đó, Alceste có lý.' }, note: L('Careful register. une mesure = a measure.', 'Văn phong trang trọng. une mesure = mức độ, thước đo.') },
  { id: 'v-il-me-semble', fr: 'il me semble que', pos: 'expression', ipa: 'il mə sɑ̃bl kə', en: 'it seems to me that, I think that', vi: 'tôi thấy rằng, theo tôi thì',
    ex: { fr: 'Il me semble que Kenji a raison.', en: 'It seems to me that Kenji is right.', vi: 'Tôi thấy là Kenji nói đúng.' }, note: L('Followed by the indicative — a softer « je pense que ». (Without me, il semble que is different: week 42.)', 'Theo sau là thức trần thuật — một cách nói nhẹ hơn của « je pense que ». (Không có me, il semble que thì khác: tuần 42.)') },
];

const day = {
  ...meta(41, 2, 'b2', L('« Pas forcément… » — hearing the shades of an opinion', '« Chưa chắc… » — nghe các sắc thái của một ý kiến')),
  prerequisites: ['fr-b2-w41-d01'],
  outcomes: [
    { id: 'o-degrees', ...L('Hear and use the degrees of agreement, from tout à fait to pas du tout, and soften an opinion with il me semble que.', 'Nghe và dùng các mức độ đồng ý, từ tout à fait đến pas du tout, và làm mềm ý kiến với il me semble que.') },
    { id: 'o-franc', ...L('Talk about frankness and politeness, with Molière’s Le Misanthrope as a reference.', 'Nói về sự thẳng thắn và phép lịch sự, với vở Le Misanthrope của Molière làm ví dụ.') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w41d02-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 5, 60: 7 }, outcomes: ['o-franc'],
      title: L('New words: frankness and shades', 'Từ mới: sự thẳng thắn và các sắc thái'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w41d02-v-match', 'vocabulary', 'nuance', L('Match each word with its meaning.', 'Nối mỗi từ với nghĩa của nó.'),
          [['la franchise', L('frankness', 'sự thẳng thắn')], ['flatter', L('to flatter', 'nịnh')], ['blesser', L('to hurt', 'làm tổn thương')], ['hypocrite', L('hypocritical', 'đạo đức giả')],
           ['pas forcément', L('not necessarily', 'chưa chắc')], ['en partie', L('partly', 'một phần')], ['il me semble que', L('it seems to me that', 'tôi thấy rằng')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w41d02-v-e1', 'vocabulary', 'nuance', L('« La vérité peut blesser. » blesser means…', '« La vérité peut blesser. » blesser nghĩa là…'), ['to bless', 'to hurt', 'to hide'], 1, L('A false friend: blesser = to hurt; to bless = bénir.', 'Từ dễ nhầm: blesser = làm tổn thương; ban phước = bénir.'), { optionsVi: ['ban phước', 'làm tổn thương', 'che giấu'] }),
      ],
    },
    {
      id: 'w41d02-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 7, 60: 9 }, outcomes: ['o-degrees'],
      title: L('Grammar: the ladder of agreement', 'Ngữ pháp: nấc thang đồng ý'),
      grammarTopic: { id: 'g-agree-degrees', level: 'b2', title: L('Degrees of agreement: tout à fait, plutôt, en partie, dans une certaine mesure, pas forcément, pas tout à fait, pas du tout; il me semble que + indicative', 'Mức độ đồng ý: tout à fait, plutôt, en partie, dans une certaine mesure, pas forcément, pas tout à fait, pas du tout; il me semble que + thức trần thuật') },
      steps: [
        info('w41d02-g-i1', L('Between « oui » and « non »', 'Giữa « có » và « không »'), [
          { t: 'objective', text: L('In week 25 you learnt to agree and disagree « from hot to cold ». At B2 you place yourself exactly — and you often say « oui, en partie » rather than « non ».', 'Ở tuần 25 bạn đã học đồng ý và phản đối « từ nóng đến lạnh ». Ở B2 bạn đặt mình đúng chỗ — và thường nói « có, một phần » hơn là « không ».') },
          { t: 'table', head: [L('Degree', 'Mức độ'), L('French', 'Tiếng Pháp'), L('Meaning', 'Nghĩa')], rows: [
            ['100 %', 'Je suis tout à fait d’accord.', L('I completely agree.', 'Tôi hoàn toàn đồng ý.')],
            ['75 %', 'Je suis plutôt d’accord.', L('I rather agree.', 'Tôi khá đồng ý.')],
            ['50 %', 'Je suis en partie d’accord. · Dans une certaine mesure, oui.', L('Partly. · To a certain extent, yes.', 'Một phần. · Ở một mức độ nào đó, có.')],
            [L('polite disagreement', 'phản đối lịch sự'), 'Pas forcément. · Je ne suis pas tout à fait d’accord.', L('Not necessarily. · I don’t entirely agree.', 'Chưa chắc. · Tôi không hoàn toàn đồng ý.')],
            ['0 %', 'Je ne suis pas du tout d’accord.', L('I don’t agree at all.', 'Tôi hoàn toàn không đồng ý.')]] },
          { t: 'p', text: L('Listen for the small words: « tout à fait d’accord » (100 %) and « pas tout à fait d’accord » (not entirely — a polite disagreement) differ only by pas. Il me semble que + indicative softens an opinion: « Il me semble que tu as raison. »', 'Hãy nghe kỹ các từ nhỏ: « tout à fait d’accord » (100 %) và « pas tout à fait d’accord » (không hoàn toàn — một cách phản đối lịch sự) chỉ khác nhau ở chữ pas. Il me semble que + thức trần thuật làm mềm một ý kiến: « Il me semble que tu as raison. »') },
          { t: 'mistakes', rows: [
            ['Je suis pas forcément d’accord.', 'Je ne suis pas forcément d’accord. / Pas forcément.', L('In careful speech keep ne; alone, « Pas forcément. » is fine.', 'Khi nói trang trọng, giữ ne; đứng một mình, « Pas forcément. » là được.')],
            ['Il me semble que tu aies raison.', 'Il me semble que tu as raison.', L('il me semble que + indicative.', 'il me semble que + thức trần thuật.')]] },
        ]),
        mcq('w41d02-g-e1', 'grammar', 'nuance', L('« Je ne suis pas tout à fait d’accord. » This person agrees…', '« Je ne suis pas tout à fait d’accord. » Người này đồng ý…'), ['completely', 'not at all', 'not entirely: a polite disagreement'], 2, L('pas tout à fait = not completely: a soft, polite disagreement.', 'pas tout à fait = không hoàn toàn: một sự phản đối nhẹ nhàng, lịch sự.'), { optionsVi: ['hoàn toàn', 'hoàn toàn không', 'không hoàn toàn: một cách phản đối lịch sự'] }),
        mcq('w41d02-g-e2', 'grammar', 'nuance', L('« Un plat cher est toujours bon ! » You disagree politely: « … »', '« Món đắt lúc nào cũng ngon! » Bạn phản đối một cách lịch sự: « … »'), ['Pas forcément.', 'Pas du tout, c’est idiot.', 'Tout à fait.'], 0, L('pas forcément = not necessarily: polite and precise.', 'pas forcément = chưa chắc: lịch sự và chính xác.')),
        mcq('w41d02-g-e3', 'grammar', 'nuance', L('Which sentence means “I partly agree with you”?', 'Câu nào có nghĩa “Mình đồng ý với cậu một phần”?'), ['Je suis en partie d’accord avec toi.', 'Je suis tout à fait d’accord avec toi.', 'Je ne suis pas du tout d’accord avec toi.'], 0, L('en partie = partly. (« d’accord en partie » is also possible; « en partie d’accord » is the most usual.)', 'en partie = một phần. (« d’accord en partie » cũng được; « en partie d’accord » thông dụng nhất.)')),
        mcq('w41d02-g-e4', 'grammar', 'nuance', L('Il me semble que Kenji … raison.', 'Il me semble que Kenji … raison. (Tôi thấy là Kenji có lý.)'), ['a', 'ait', 'avoir'], 0, L('il me semble que + indicative: il a raison.', 'il me semble que + thức trần thuật: il a raison.')),
        match('w41d02-g-e5', 'grammar', 'nuance', L('Put each answer on the ladder.', 'Đặt mỗi câu trả lời lên nấc thang.'),
          [['Tout à fait.', L('100 %', '100 %')], ['Plutôt, oui.', L('75 %', '75 %')], ['En partie.', L('50 %', '50 %')], ['Pas du tout.', L('0 %', '0 %')]],
          L('From full agreement to full disagreement.', 'Từ đồng ý hoàn toàn đến phản đối hoàn toàn.')),
      ],
    },
    {
      id: 'w41d02-listen', type: 'listening', skill: 'listening', minutes: { 45: 16, 60: 21 }, outcomes: ['o-degrees', 'o-franc'],
      title: L('Listening: at the flat-share, a classic in three minutes, a message from Hanoi', 'Nghe: ở nhà chung, một tác phẩm kinh điển trong ba phút, một tin nhắn từ Hà Nội'),
      steps: [
        { id: 'w41d02-l-d1', kind: 'dialogue', heading: L('« Ce n’est pas forcément hypocrite »', '« Không nhất thiết là đạo đức giả »'), context: L('Tuesday 3 August, 19 h, in the kitchen of the flat-share. Sofia has a night shift at 21 h. Kenji and Paul are there; Hugo has sent them Friday’s topic.', 'Thứ ba, ngày 3 tháng tám, 19 giờ, trong bếp nhà chung. Sofia có ca đêm lúc 21 giờ. Kenji và Paul đang ở nhà; Hugo đã gửi cho họ chủ đề của thứ sáu.'), lines: [
          { sp: 'Sofia', fr: '« Faut-il toujours dire la vérité ? » Moi, je dis oui. Je suis infirmière : à l’hôpital, la franchise, c’est important.', en: '“Should you always tell the truth?” I say yes. I’m a nurse: at the hospital, frankness matters.', vi: '« Có nên luôn nói thật không? » Mình nói có. Mình là y tá: ở bệnh viện, sự thẳng thắn rất quan trọng.' },
          { sp: 'Kenji', fr: 'Je suis en partie d’accord. Cependant, au Japon, on fait une différence entre ce qu’on pense et ce qu’on montre aux autres. On a même deux mots pour ça : honne et tatemae.', en: 'I partly agree. However, in Japan we make a difference between what you think and what you show to others. We even have two words for it: honne and tatemae.', vi: 'Mình đồng ý một phần. Tuy nhiên, ở Nhật, người ta phân biệt điều mình nghĩ và điều mình thể hiện cho người khác. Thậm chí có hai từ cho chuyện đó: honne và tatemae.' },
          { sp: 'Paul', fr: 'Moi, je suis serveur. Je suis poli avec tous les clients, même avec ceux qui ne sont pas sympas. Ce n’est pas forcément hypocrite : c’est mon travail.', en: 'I’m a waiter. I’m polite to all the customers, even the ones who aren’t nice. It’s not necessarily hypocritical: it’s my job.', vi: 'Mình làm nhân viên phục vụ. Mình lịch sự với mọi khách, kể cả những người không dễ chịu. Không nhất thiết là đạo đức giả: đó là công việc của mình.' },
          { sp: 'Sofia', fr: 'Dans une certaine mesure, tu as raison. Néanmoins, avec mes amis, je préfère la franchise. En Espagne, il me semble qu’on est plus directs.', en: 'To a certain extent, you’re right. Nevertheless, with my friends I prefer frankness. In Spain, it seems to me, people are more direct.', vi: 'Ở một mức độ nào đó, cậu nói đúng. Dù vậy, với bạn bè, mình thích sự thẳng thắn hơn. Ở Tây Ban Nha, mình thấy người ta thẳng thắn hơn.' },
          { sp: 'Kenji', fr: 'Pas forcément avec tout le monde ! Tu seras à Madrid vendredi ?', en: 'Not necessarily with everyone! Will you be in Madrid on Friday?', vi: 'Chưa chắc với tất cả mọi người đâu! Thứ sáu cậu có ở Madrid không?' },
          { sp: 'Sofia', fr: 'Non, je pars dimanche. Vendredi, je viens au café philo, et ensuite je travaille de nuit.', en: 'No, I’m leaving on Sunday. On Friday I’m coming to the philosophy café, and then I’m working the night shift.', vi: 'Không, chủ nhật mình mới đi. Thứ sáu mình đến buổi cà phê triết học, sau đó làm ca đêm.' },
          { sp: 'Paul', fr: 'Moi, vendredi soir, je travaille au restaurant. Alors ce soir, je vous écoute… et je ne dis rien. C’est plus prudent !', en: 'I’m working at the restaurant on Friday evening. So tonight I’ll listen to you… and say nothing. It’s safer!', vi: 'Tối thứ sáu mình làm ở nhà hàng. Nên tối nay mình nghe các cậu… và không nói gì. Như thế an toàn hơn!' }],
          glossary: [['une infirmière', L('a nurse', 'y tá')], ['honne / tatemae', L('Japanese: one’s true feelings / the face one shows in public', 'tiếng Nhật: cảm xúc thật / bộ mặt thể hiện trước người khác')], ['un serveur', L('a waiter', 'nhân viên phục vụ')], ['sympa', L('nice (informal)', 'dễ chịu, dễ mến (thân mật)')], ['direct', L('direct, straightforward', 'thẳng thắn, trực tiếp')], ['travailler de nuit', L('to work nights', 'làm ca đêm')], ['prudent', L('careful, safe', 'thận trọng, an toàn')]] },
        mcq('w41d02-l-q1', 'listening', 'nuance', L('How much does Kenji agree with Sofia at first?', 'Lúc đầu Kenji đồng ý với Sofia đến mức nào?'), ['Completely', 'Partly', 'Not at all'], 1, L('« Je suis en partie d’accord. Cependant… »', '« Mình đồng ý một phần. Tuy nhiên… »'), { optionsVi: ['Hoàn toàn', 'Một phần', 'Hoàn toàn không'] }),
        mcq('w41d02-l-q2', 'listening', 'culture', L('What do the Japanese words honne and tatemae describe?', 'Hai từ tiếng Nhật honne và tatemae mô tả điều gì?'), ['What you really think vs what you show to others', 'Two kinds of tea', 'Two Japanese cities'], 0, L('ce qu’on pense et ce qu’on montre aux autres.', 'điều mình nghĩ và điều mình thể hiện cho người khác.'), { optionsVi: ['Điều mình thật sự nghĩ và điều mình thể hiện ra', 'Hai loại trà', 'Hai thành phố Nhật'] }),
        mcq('w41d02-l-q3', 'listening', 'nuance', L('Paul is polite to rude customers. What is his argument?', 'Paul lịch sự với cả khách khó chịu. Lý lẽ của anh là gì?'), ['It is hypocritical, and he says so', 'It is his job, so it is not necessarily hypocritical', 'He likes everyone'], 1, L('Ce n’est pas forcément hypocrite : c’est mon travail.', 'Không nhất thiết là đạo đức giả: đó là công việc của mình.'), { optionsVi: ['Đó là đạo đức giả, và anh nói thẳng ra', 'Đó là công việc, nên không nhất thiết là đạo đức giả', 'Anh thích tất cả mọi người'] }),
        mcq('w41d02-l-q4', 'listening', 'debate', L('When does Sofia leave for Madrid?', 'Khi nào Sofia đi Madrid?'), ['On Friday', 'In September', 'On Sunday'], 2, L('Je pars dimanche — after the café philo on Friday.', 'Chủ nhật mình mới đi — sau buổi cà phê triết học thứ sáu.'), { optionsVi: ['Thứ sáu', 'Tháng chín', 'Chủ nhật'] }),
        { id: 'w41d02-l-d2', kind: 'dialogue', heading: L('Le podcast de la médiathèque — « Un classique en trois minutes : Le Misanthrope »', 'Podcast của thư viện — « Một tác phẩm kinh điển trong ba phút: Le Misanthrope »'), context: L('Mei found this episode, recorded by the librarian, on the médiathèque’s website, and sent it to the group.', 'Mei tìm thấy tập này, do cô thủ thư thu âm, trên trang web của thư viện, và gửi cho cả nhóm.'), lines: [
          { sp: 'La bibliothécaire', fr: 'Bonjour à tous ! Aujourd’hui, une comédie de Molière, jouée pour la première fois en 1666 : Le Misanthrope.', en: 'Hello everyone! Today, a comedy by Molière, first performed in 1666: The Misanthrope.', vi: 'Xin chào mọi người! Hôm nay là một vở hài kịch của Molière, công diễn lần đầu năm 1666: Le Misanthrope (Kẻ ghét đời).' },
          { sp: 'La bibliothécaire', fr: 'Le héros, Alceste, déteste la flatterie et les petits mensonges de la politesse. Pour lui, il faut toujours dire ce qu’on pense.', en: 'The hero, Alceste, hates flattery and the little lies of politeness. For him, you must always say what you think.', vi: 'Nhân vật chính, Alceste, ghét lời nịnh và những lời nói dối nhỏ của phép lịch sự. Với anh, phải luôn nói điều mình nghĩ.' },
          { sp: 'La bibliothécaire', fr: 'Son ami Philinte n’est pas d’accord : en société, dit-il, on doit être poli, même avec les gens qu’on n’aime pas.', en: 'His friend Philinte disagrees: in society, he says, you must be polite, even to people you don’t like.', vi: 'Bạn anh, Philinte, không đồng ý: trong xã hội, anh nói, phải lịch sự, kể cả với những người mình không thích.' },
          { sp: 'La bibliothécaire', fr: 'Un jour, un homme, Oronte, lit un poème à Alceste et lui demande son avis. Alceste est franc : le poème est mauvais. Oronte est blessé… et furieux.', en: 'One day a man, Oronte, reads a poem to Alceste and asks for his opinion. Alceste is frank: the poem is bad. Oronte is hurt… and furious.', vi: 'Một hôm, một người đàn ông, Oronte, đọc một bài thơ cho Alceste nghe và hỏi ý kiến anh. Alceste nói thẳng: bài thơ dở. Oronte bị tổn thương… và nổi giận.' },
          { sp: 'La bibliothécaire', fr: 'Alceste a-t-il raison ? Dans une certaine mesure, oui. Toutefois, Molière nous fait rire de lui : sa franchise le rend seul. À la fin, il veut partir loin des hommes.', en: 'Is Alceste right? To a certain extent, yes. However, Molière makes us laugh at him: his frankness leaves him alone. At the end, he wants to go far away from people.', vi: 'Alceste có đúng không? Ở một mức độ nào đó, có. Tuy nhiên, Molière khiến ta cười anh: sự thẳng thắn làm anh cô độc. Cuối cùng, anh muốn tránh xa mọi người.' },
          { sp: 'La bibliothécaire', fr: 'Plus de trois cent soixante ans plus tard, la question est toujours là. Et vous : Alceste ou Philinte ?', en: 'More than three hundred and sixty years later, the question is still here. And you: Alceste or Philinte?', vi: 'Hơn ba trăm sáu mươi năm sau, câu hỏi vẫn còn đó. Còn bạn: Alceste hay Philinte?' }],
          glossary: [['une comédie', L('a comedy (a play)', 'vở hài kịch')], ['jouée', L('performed (a play)', 'được diễn')], ['le misanthrope', L('a person who dislikes other people', 'người ghét đời, ghét người')], ['le héros', L('the hero, the main character (the h is aspirated: le héros)', 'nhân vật chính (h bật hơi: le héros)')], ['détester', L('to hate', 'ghét')], ['en société', L('in society, with other people', 'trong xã hội, với người khác')], ['furieux', L('furious', 'giận dữ')], ['rendre seul', L('to make (someone) alone', 'làm cho (ai) cô độc')]] },
        mcq('w41d02-l-q5', 'listening', 'culture', L('Who wrote Le Misanthrope, and when was it first performed?', 'Ai viết Le Misanthrope, và vở kịch được diễn lần đầu khi nào?'), ['Molière, in 1666', 'Voltaire, in 1789', 'Pascal, in 1656'], 0, L('une comédie de Molière, jouée pour la première fois en 1666.', 'một vở hài kịch của Molière, công diễn lần đầu năm 1666.'), { optionsVi: ['Molière, năm 1666', 'Voltaire, năm 1789', 'Pascal, năm 1656'] }),
        mcq('w41d02-l-q6', 'listening', 'culture', L('What does Alceste think?', 'Alceste nghĩ gì?'), ['You must always say what you think', 'You must always be polite', 'Poems are always bad'], 0, L('il faut toujours dire ce qu’on pense — Philinte defends politeness.', 'phải luôn nói điều mình nghĩ — Philinte bảo vệ phép lịch sự.'), { optionsVi: ['Phải luôn nói điều mình nghĩ', 'Phải luôn lịch sự', 'Thơ lúc nào cũng dở'] }),
        mcq('w41d02-l-q7', 'listening', 'nuance', L('Is Alceste right, according to the librarian?', 'Theo cô thủ thư, Alceste có đúng không?'), ['Completely', 'Not at all', 'To a certain extent — but Molière makes us laugh at him'], 2, L('Dans une certaine mesure, oui. Toutefois… sa franchise le rend seul.', 'Ở một mức độ nào đó, có. Tuy nhiên… sự thẳng thắn làm anh cô độc.'), { optionsVi: ['Hoàn toàn đúng', 'Hoàn toàn sai', 'Ở một mức độ nào đó — nhưng Molière khiến ta cười anh'] }),
        { id: 'w41d02-l-d3', kind: 'dialogue', heading: L('A voice message from Hanoi', 'Một tin nhắn thoại từ Hà Nội'), context: L('Tuesday 3 August, 9 h in Lyon — 14 h in Hanoi. Linh sends a voice message to the group.', 'Thứ ba, ngày 3 tháng tám, 9 giờ ở Lyon — 14 giờ ở Hà Nội. Linh gửi một tin nhắn thoại cho cả nhóm.'), lines: [
          { sp: 'Linh', fr: 'Coucou ! Hier soir, grand débat sur le Panthéon. Thu était tout à fait pour une nouvelle phrase, Nam pas du tout. Et Grand-mère… a mis tout le monde d’accord ! Je vous raconte tout demain sur le blog. Et vendredi soir, je prends l’avion : je ne serai pas au café philo… mais je pense à vous !', en: 'Hi! Last night, a big debate on the Panthéon. Thu was completely for a new sentence, Nam not at all. And Grandmother… got everyone to agree! I’ll tell you everything tomorrow on the blog. And on Friday evening I fly: I won’t be at the philosophy café… but I’m thinking of you!', vi: 'Chào cả nhà! Tối qua, đại tranh luận về điện Panthéon. Thu hoàn toàn ủng hộ một câu mới, Nam thì hoàn toàn không. Còn Bà… đã làm mọi người đồng ý với nhau! Mai mình kể hết trên blog. Tối thứ sáu mình bay: mình sẽ không có mặt ở buổi cà phê triết học… nhưng mình nghĩ đến mọi người!' }],
          glossary: [['coucou', L('hi (very informal)', 'chào (rất thân mật)')], ['être pour', L('to be in favour of', 'ủng hộ')], ['mettre tout le monde d’accord', L('to get everyone to agree', 'làm mọi người đồng ý với nhau')]] },
        mcq('w41d02-l-q8', 'listening', 'nuance', L('During the Panthéon debate, who was « pas du tout » for a new sentence?', 'Trong cuộc tranh luận về Panthéon, ai « hoàn toàn không » ủng hộ một câu mới?'), ['Thu', 'Nam', 'Grandmother'], 1, L('Thu était tout à fait pour, Nam pas du tout.', 'Thu hoàn toàn ủng hộ, Nam thì hoàn toàn không.'), { optionsVi: ['Thu', 'Nam', 'Bà'] }),
        mcq('w41d02-l-e1', 'listening', 'nuance', L('Listen. Does the speaker agree?', 'Nghe. Người nói có đồng ý không?'), ['Yes, completely', 'Not quite'], 1, L('« pas tout à fait » — listen for pas.', '« pas tout à fait » — hãy nghe chữ pas.'), { audio: 'Je ne suis pas tout à fait d’accord avec toi.', optionsVi: ['Có, hoàn toàn', 'Không hẳn'] }),
        mcq('w41d02-l-e2', 'listening', 'nuance', L('Listen. Does the speaker agree?', 'Nghe. Người nói có đồng ý không?'), ['Yes, completely', 'Not quite'], 0, L('« tout à fait d’accord » — no pas: full agreement.', '« tout à fait d’accord » — không có pas: đồng ý hoàn toàn.'), { audio: 'Je suis tout à fait d’accord avec toi.', optionsVi: ['Có, hoàn toàn', 'Không hẳn'] }),
        dictation('w41d02-l-dict1', 'Ce n’est pas forcément hypocrite.', L('forcément [fɔʁ.se.mɑ̃]; hypocrite: silent h, y = [i].', 'forcément [fɔʁ.se.mɑ̃]; hypocrite: h câm, y = [i].')),
        dictation('w41d02-l-dict2', 'Dans une certaine mesure, tu as raison.', L('dans‿une: liaison [dɑ̃.zyn]; certaine [sɛʁ.tɛn] — not nasal.', 'dans‿une: nối âm [dɑ̃.zyn]; certaine [sɛʁ.tɛn] — không phải âm mũi.'), ['Dans une certaine mesure tu as raison.']),
      ],
    },
    {
      id: 'w41d02-pron', type: 'pronunciation', skill: 'pronunciation', minutes: { 45: 7, 60: 9 }, outcomes: ['o-franc'],
      title: L('Pronunciation: franc / franche, certain / certaine', 'Phát âm: franc / franche, certain / certaine'),
      steps: [
        info('w41d02-p-i1', L('The feminine you can hear', 'Giống cái nghe được'), [
          { t: 'table', head: [L('Masculine', 'Giống đực'), L('Feminine', 'Giống cái'), L('What changes', 'Điều thay đổi')], rows: [
            ['franc [fʁɑ̃]', 'franche [fʁɑ̃ʃ]', L('the c is silent; a [ʃ] appears', 'chữ c câm; xuất hiện âm [ʃ]')],
            ['certain [sɛʁ.tɛ̃]', 'certaine [sɛʁ.tɛn]', L('the nasal [ɛ̃] opens into [ɛn]', 'âm mũi [ɛ̃] mở thành [ɛn]')],
            ['prudent [pʁy.dɑ̃]', 'prudente [pʁy.dɑ̃t]', L('a [t] appears', 'xuất hiện âm [t]')],
            ['hypocrite [i.pɔ.kʁit]', 'hypocrite [i.pɔ.kʁit]', L('no change', 'không đổi')]] },
          { t: 'p', text: L('In French, the feminine is often heard by a final consonant that the masculine keeps silent. With -ain → -aine, the nasal vowel opens: certain [ɛ̃], certaine [ɛn] — like américain, américaine.', 'Trong tiếng Pháp, giống cái thường được nhận ra nhờ một phụ âm cuối mà giống đực để câm. Với -ain → -aine, nguyên âm mũi mở ra: certain [ɛ̃], certaine [ɛn] — giống américain, américaine.') },
        ]),
        mcq('w41d02-p-e1', 'pronunciation', 'sounds', L('Listen. Masculine or feminine?', 'Nghe. Giống đực hay giống cái?'), ['franc — masculine', 'franche — feminine'], 1, L('You hear [ʃ] at the end: franche.', 'Bạn nghe âm [ʃ] ở cuối: franche.'), { audio: 'franche', optionsVi: ['franc — giống đực', 'franche — giống cái'] }),
        mcq('w41d02-p-e2', 'pronunciation', 'sounds', L('Listen. Masculine or feminine?', 'Nghe. Giống đực hay giống cái?'), ['certain — masculine', 'certaine — feminine'], 0, L('A nasal [ɛ̃] at the end of certain: un certain temps.', 'Âm mũi [ɛ̃] ở cuối từ certain: un certain temps.'), { audio: 'Il faut un certain temps.', optionsVi: ['certain — giống đực', 'certaine — giống cái'] }),
        mcq('w41d02-p-e3', 'pronunciation', 'sounds', L('How do you say « franc »?', 'Bạn đọc « franc » thế nào?'), ['[fʁɑ̃k]', '[fʁɑ̃]', '[fʁɑ̃ʃ]'], 1, L('The final c is silent, as in blanc.', 'Chữ c cuối câm, như trong blanc.')),
        mcq('w41d02-p-e4', 'pronunciation', 'sounds', L('Listen. Which word do you hear?', 'Nghe. Bạn nghe từ nào?'), ['prudent', 'prudente'], 1, L('[pʁy.dɑ̃t]: the t is heard, so it is feminine.', '[pʁy.dɑ̃t]: nghe thấy âm t, vậy là giống cái.'), { audio: 'Sofia est prudente.' }),
        dictation('w41d02-p-dict1', 'Sois franche avec moi.', L('franche [fʁɑ̃ʃ]: the feminine ends in [ʃ]. Sois: imperative of être.', 'franche [fʁɑ̃ʃ]: giống cái kết thúc bằng [ʃ]. Sois: mệnh lệnh của être.'), ['Sois franche avec moi !']),
      ],
    },
    {
      id: 'w41d02-produce', type: 'production', skill: 'speaking', minutes: { 45: 5, 60: 7 }, outcomes: ['o-degrees', 'o-franc'],
      title: L('Speaking: place yourself on the ladder', 'Nói: đặt mình lên nấc thang'),
      steps: [
        { id: 'w41d02-s1', kind: 'speak', skill: 'speaking',
          prompt: L('Answer the librarian’s question: Alceste or Philinte? Place yourself on the ladder (en partie, dans une certaine mesure, pas forcément…) and give one reason.', 'Trả lời câu hỏi của cô thủ thư: Alceste hay Philinte? Đặt mình lên nấc thang (en partie, dans une certaine mesure, pas forcément…) và nêu một lý do.'),
          question: 'Et vous : Alceste ou Philinte ?', reference: 'Je suis en partie d’accord avec Alceste : la flatterie, je n’aime pas ça. Néanmoins, il me semble que Philinte a raison en société : la politesse n’est pas forcément un mensonge.' },
        { id: 'w41d02-s2', kind: 'speak', skill: 'speaking', optional45: true,
          prompt: L('A friend makes a sweeping claim. Disagree politely with pas forcément, then give an example.', 'Một người bạn khẳng định chung chung. Phản đối lịch sự với pas forcément, rồi đưa ví dụ.'),
          question: 'Les gens polis sont toujours hypocrites.', reference: 'Pas forcément ! Paul, par exemple, est poli avec tous ses clients, et il n’est pas hypocrite : c’est son travail.' },
      ],
    },
    {
      id: 'w41d02-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 5, 60: 7 }, outcomes: ['o-degrees'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        mcq('w41d02-c1', 'grammar', 'nuance', L('Which answer is closest to 50 %?', 'Câu trả lời nào gần 50 % nhất?'), ['Tout à fait.', 'Pas du tout.', 'En partie.'], 2, L('en partie = partly.', 'en partie = một phần.')),
        text('w41d02-c2', 'vocabulary', 'nuance', L('Feminine of franc: une amie ___', 'Giống cái của franc: une amie ___'), ['franche'], L('franc → franche, like blanc → blanche.', 'franc → franche, giống blanc → blanche.'), { frame: 'une amie ___' }),
        mcq('w41d02-c3', 'grammar', 'connectors', L('Review from day 1: « Paul est poli avec tout le monde. Il n’est … pas hypocrite. »', 'Ôn ngày 1: « Paul est poli avec tout le monde. Il n’est … pas hypocrite. » (Paul lịch sự với mọi người. Anh … không đạo đức giả.)'), ['toutefois', 'mais', 'd’ailleurs'], 0, L('toutefois can come after the verb; mais cannot. (d’ailleurs would add, not oppose.)', 'toutefois có thể đứng sau động từ; mais thì không. (d’ailleurs là thêm, không đối lập.)')),
        mcq('w41d02-c4', 'vocabulary', 'culture', L('In Molière’s play, who defends politeness?', 'Trong vở kịch của Molière, ai bảo vệ phép lịch sự?'), ['Alceste', 'Philinte', 'Oronte'], 1, L('Philinte: in society, be polite. Alceste: always say what you think.', 'Philinte: trong xã hội, hãy lịch sự. Alceste: luôn nói điều mình nghĩ.')),
      ],
    },
  ],
};

day.provenance.created = '2026-12-01';

day.provenance.created = '2026-12-01';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-12-01', by: 'Claude (AI acting as French teacher) + automated QA', notes: "Degrees of agreement (tout à fait → pas du tout, en partie, dans une certaine mesure, pas forcément, il me semble que + indicative), franc / franche and certain / certaine, through the flat-share (honne and tatemae, Paul's job) and the médiathèque podcast on Molière's Le Misanthrope (1666; Alceste, Philinte, Oronte's poem). Review: pas forcément glossed as 'not necessarily' (was 'pas toujours'); 'pas tout à fait d'accord' no longer placed at 25 % — a polite, partial disagreement; a false 'error' (d'accord en partie) removed and the order item that rejected correct variants turned into a multiple choice; an 'aie' distractor (wrong person) → ait; Philinte no longer credited with 'tactful frankness' (he defends politeness); « a nuancé tout le monde » (unidiomatic) → a mis tout le monde d'accord; Paul now works on Friday (he is not at the café philo); an audio item that gave the feminine away through « Elle »; Vietnamese: bồi bàn → nhân viên phục vụ, Alceste « tránh xa mọi người »." };

module.exports = day;
