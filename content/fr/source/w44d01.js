// Week 44 · Day 1 — New grammar and vocabulary: the relative pronoun lequel after a preposition — avec lequel, dans laquelle, pour lesquels, sur lesquelles; à + lequel = auquel (auxquels, auxquelles; but à laquelle), de + lequel = duquel after a compound preposition (près duquel, à côté de laquelle); qui for people after a preposition. Culture: the bakery reopens — the 1998 law on the word « boulangerie », viennoiseries and the Vienna connection, the pain au chocolat / chocolatine quarrel. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-viennoiserie', fr: 'viennoiserie', pos: 'noun', gender: 'f', article: 'la', plural: 'viennoiseries', ipa: 'vjɛ.nwaz.ʁi', en: 'pastry made with a rich dough (croissant, pain au chocolat, brioche)', vi: 'bánh viennoiserie (bánh sừng bò, bánh sô-cô-la, brioche…)',
    ex: { fr: 'Le dimanche, on achète des viennoiseries pour le petit déjeuner.', en: 'On Sundays people buy pastries for breakfast.', vi: 'Chủ nhật, người ta mua bánh viennoiserie cho bữa sáng.' }, note: L('From Vienne (Vienna), the capital of Austria.', 'Từ Vienne (Viên), thủ đô nước Áo.') },
  { id: 'v-pain-au-chocolat', fr: 'pain au chocolat', pos: 'noun', gender: 'm', article: 'le', plural: 'pains au chocolat', ipa: 'pɛ̃ o ʃɔ.kɔ.la', en: 'pain au chocolat (pastry with chocolate inside)', vi: 'bánh pain au chocolat (bánh ngàn lớp nhân sô-cô-la)',
    ex: { fr: 'Un pain au chocolat, s’il vous plaît !', en: 'A pain au chocolat, please!', vi: 'Cho tôi một cái pain au chocolat!' }, note: L('In the south-west of France, many people call it une chocolatine.', 'Ở tây nam nước Pháp, nhiều người gọi là une chocolatine.') },
  { id: 'v-farine', fr: 'farine', pos: 'noun', gender: 'f', article: 'la', plural: 'farines', ipa: 'fa.ʁin', en: 'flour', vi: 'bột mì',
    ex: { fr: 'Le pain, c’est de la farine, de l’eau, du sel et du temps.', en: 'Bread is flour, water, salt and time.', vi: 'Bánh mì là bột mì, nước, muối và thời gian.' }, note: null },
  { id: 'v-four', fr: 'four', pos: 'noun', gender: 'm', article: 'le', plural: 'fours', ipa: 'fuʁ', en: 'oven', vi: 'lò nướng',
    ex: { fr: 'Les baguettes sortent du four à six heures.', en: 'The baguettes come out of the oven at six.', vi: 'Bánh mì que ra lò lúc sáu giờ.' }, note: null },
  { id: 'v-petrir', fr: 'pétrir', pos: 'verb', ipa: 'pe.tʁiʁ', en: 'to knead', vi: 'nhào (bột)',
    ex: { fr: 'Le boulanger pétrit la pâte la nuit.', en: 'The baker kneads the dough at night.', vi: 'Thợ làm bánh nhào bột vào ban đêm.' }, note: L('Conjugated like finir: nous pétrissons.', 'Chia như finir: nous pétrissons.') },
  { id: 'v-lequel', fr: 'lequel / laquelle / lesquels / lesquelles', pos: 'pronoun', ipa: 'lə.kɛl', en: 'which (relative pronoun after a preposition)', vi: 'cái mà (đại từ quan hệ sau giới từ)',
    ex: { fr: 'Voici le four dans lequel on cuit le pain.', en: 'Here is the oven in which the bread is baked.', vi: 'Đây là cái lò mà người ta nướng bánh mì trong đó.' }, note: L('It agrees with the noun it replaces: le four → lequel, la place → laquelle.', 'Nó hợp giống số với danh từ nó thay thế: le four → lequel, la place → laquelle.') },
  { id: 'v-auquel', fr: 'auquel / auxquels / auxquelles', pos: 'pronoun', ipa: 'o.kɛl', en: 'to which (à + lequel)', vi: 'mà… vào / tới (à + lequel)',
    ex: { fr: 'C’est un détail auquel je n’avais pas pensé.', en: 'It’s a detail I hadn’t thought of.', vi: 'Đó là một chi tiết mà mình chưa nghĩ tới.' }, note: L('à + lequel → auquel, à + lesquels → auxquels. But à laquelle stays in two words.', 'à + lequel → auquel, à + lesquels → auxquels. Nhưng à laquelle vẫn tách hai từ.') },
];

const day = {
  ...meta(44, 1, 'b2', L('« Le four dans lequel… » — lequel and the bakery’s return', '« Le four dans lequel… » — lequel và ngày tiệm bánh mở lại')),
  prerequisites: ['fr-b2-w43-d06'],
  outcomes: [
    { id: 'o-lequel', ...L('Use lequel, laquelle, lesquels, lesquelles after a preposition, with the contractions auquel / auxquels and duquel / desquels.', 'Dùng lequel, laquelle, lesquels, lesquelles sau giới từ, với các dạng rút gọn auquel / auxquels và duquel / desquels.') },
    { id: 'o-prep-qui', ...L('Choose qui for people after a preposition (l’amie avec qui) and lequel for things (la table sur laquelle).', 'Chọn qui cho người sau giới từ (l’amie avec qui) và lequel cho vật (la table sur laquelle).') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w44d01-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 6, 60: 8 }, outcomes: ['o-lequel'],
      title: L('New words: the bakery', 'Từ mới: tiệm bánh'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w44d01-v-match', 'vocabulary', 'food', L('Match each word with its meaning.', 'Nối mỗi từ với nghĩa của nó.'),
          [['la viennoiserie', L('rich pastry', 'bánh viennoiserie')], ['la farine', L('flour', 'bột mì')], ['le four', L('oven', 'lò nướng')], ['pétrir', L('to knead', 'nhào bột')],
           ['le pain au chocolat', L('chocolate pastry', 'bánh nhân sô-cô-la')], ['auquel', L('to which', 'mà… tới')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w44d01-v-e1', 'vocabulary', 'culture', L('In Toulouse or Bordeaux, many people ask for…', 'Ở Toulouse hay Bordeaux, nhiều người gọi món…'), ['une chocolatine', 'une baguette au chocolat', 'un croissant noir'], 0, L('Pain au chocolat in most of France, chocolatine in much of the south-west — a famous friendly quarrel.', 'Pain au chocolat ở phần lớn nước Pháp, chocolatine ở nhiều vùng tây nam — một cuộc cãi nhau vui nổi tiếng.')),
      ],
    },
    {
      id: 'w44d01-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 14, 60: 18 }, outcomes: ['o-lequel', 'o-prep-qui'],
      title: L('Grammar: the relative pronoun after a preposition', 'Ngữ pháp: đại từ quan hệ sau giới từ'),
      grammarTopic: { id: 'g-lequel', level: 'b2', title: L('Preposition + lequel / laquelle / lesquels / lesquelles; auquel, duquel; qui for people', 'Giới từ + lequel / laquelle / lesquels / lesquelles; auquel, duquel; qui cho người') },
      steps: [
        info('w44d01-g-i1', L('When qui, que, où and dont are not enough', 'Khi qui, que, où và dont không đủ'), [
          { t: 'objective', text: L('You know qui, que, où and dont. After a preposition (avec, dans, sur, pour, sans, chez, grâce à, près de…), French needs lequel for things — and it agrees with the noun.', 'Bạn đã biết qui, que, où và dont. Sau giới từ (avec, dans, sur, pour, sans, chez, grâce à, près de…), tiếng Pháp cần lequel cho vật — và nó hợp giống số với danh từ.') },
          { t: 'table', head: [L('Noun', 'Danh từ'), L('+ preposition', '+ giới từ'), L('à + …', 'à + …'), L('de + … (after près de, à côté de, au milieu de…)', 'de + … (sau près de, à côté de, au milieu de…)')], rows: [
            [L('masculine singular', 'giống đực số ít'), 'avec lequel', 'auquel', 'près duquel'],
            [L('feminine singular', 'giống cái số ít'), 'avec laquelle', 'à laquelle', 'près de laquelle'],
            [L('masculine plural', 'giống đực số nhiều'), 'avec lesquels', 'auxquels', 'près desquels'],
            [L('feminine plural', 'giống cái số nhiều'), 'avec lesquelles', 'auxquelles', 'près desquelles']] },
          { t: 'p', text: L('Examples: « le four dans lequel on cuit le pain » — « la place sur laquelle se trouve la boulangerie » — « les clients pour lesquels elle se lève à quatre heures » — « un détail auquel je n’avais pas pensé » (penser à) — « la fontaine près de laquelle on se retrouve ».', 'Ví dụ: « le four dans lequel on cuit le pain » — « la place sur laquelle se trouve la boulangerie » — « les clients pour lesquels elle se lève à quatre heures » — « un détail auquel je n’avais pas pensé » (penser à) — « la fontaine près de laquelle on se retrouve ».') },
          { t: 'p', text: L('For people, qui after a preposition is the usual choice: « l’amie avec qui je déjeune », « la boulangère à qui j’ai parlé ». (lequel for people exists but sounds formal.) And with de alone (parler de, avoir besoin de), use dont (week 33): « le livre dont je parle ».', 'Với người, qui sau giới từ là lựa chọn thông thường: « l’amie avec qui je déjeune », « la boulangère à qui j’ai parlé ». (lequel cho người vẫn có nhưng nghe trang trọng.) Còn với de đứng một mình (parler de, avoir besoin de), dùng dont (tuần 33): « le livre dont je parle ».') },
          { t: 'p', text: L('Culture inside the grammar: in France, since a law of 1998, only a baker who kneads and bakes the bread on the spot may call the shop a « boulangerie ». And the croissants and pains au chocolat are called viennoiseries because, in the nineteenth century, a Viennese bakery in Paris made Austrian-style breads fashionable. As for « pain au chocolat » or « chocolatine »: it is a question on which French people love to argue!', 'Văn hóa trong ngữ pháp: ở Pháp, từ một đạo luật năm 1998, chỉ người thợ tự nhào và nướng bánh tại chỗ mới được gọi cửa hàng của mình là « boulangerie ». Còn bánh sừng bò và pain au chocolat được gọi là viennoiseries vì vào thế kỷ XIX, một tiệm bánh kiểu Viên ở Paris đã làm các loại bánh kiểu Áo trở nên thịnh hành. Còn « pain au chocolat » hay « chocolatine »: đó là câu hỏi mà người Pháp rất thích tranh cãi!') },
          { t: 'mistakes', rows: [
            ['le four dans que on cuit le pain', 'le four dans lequel on cuit le pain', L('After a preposition: lequel, never que.', 'Sau giới từ: lequel, không bao giờ que.')],
            ['la place sur lequel…', 'la place sur laquelle…', L('lequel agrees: la place → laquelle.', 'lequel hợp giống: la place → laquelle.')],
            ['un détail à lequel je pense', 'un détail auquel je pense', L('à + lequel → auquel.', 'à + lequel → auquel.')]] },
        ]),
        mcq('w44d01-g-e1', 'grammar', 'relatives', L('« Voici le four dans … on cuit les baguettes. »', '« Voici le four dans … on cuit les baguettes. » (Đây là cái lò mà người ta nướng bánh mì que trong đó.)'), ['que', 'lequel', 'laquelle'], 1, L('le four (masculine singular) after dans → lequel.', 'le four (giống đực số ít) sau dans → lequel.')),
        mcq('w44d01-g-e2', 'grammar', 'relatives', L('« La place sur … se trouve la boulangerie est très calme le matin. »', '« La place sur … se trouve la boulangerie est très calme le matin. » (Quảng trường nơi có tiệm bánh rất yên tĩnh vào buổi sáng.)'), ['lequel', 'laquelle', 'lesquelles'], 1, L('la place (feminine singular) → laquelle.', 'la place (giống cái số ít) → laquelle.')),
        text('w44d01-g-e3', 'grammar', 'relatives', L('Complete: « C’est une question à ___ je n’ai pas de réponse. » (one word, la question)', 'Hoàn thành: « C’est une question à ___ je n’ai pas de réponse. » (một từ, la question) (Đó là một câu hỏi mà mình không có câu trả lời.)'), ['laquelle'], L('à + laquelle stays in two words.', 'à + laquelle vẫn tách hai từ.'), { frame: 'C’est une question à ___ je n’ai pas de réponse.' }),
        mcq('w44d01-g-e4', 'grammar', 'relatives', L('« Ce sont des détails … je n’avais pas pensé. » (penser à)', '« Ce sont des détails … je n’avais pas pensé. » (penser à) (Đó là những chi tiết mà mình chưa nghĩ tới.)'), ['auxquels', 'auquel', 'auxquelles'], 0, L('à + lesquels → auxquels (masculine plural).', 'à + lesquels → auxquels (giống đực số nhiều).')),
        mcq('w44d01-g-e5', 'grammar', 'relatives', L('« Mme Garnier est la boulangère … j’ai parlé ce matin. »', '« Mme Garnier est la boulangère … j’ai parlé ce matin. » (Bà Garnier là người thợ làm bánh mà sáng nay mình đã nói chuyện.)'), ['à qui', 'à quoi', 'auquel'], 0, L('A person after a preposition → à qui (à laquelle is also possible, more formal). à quoi is for ce / rien; auquel is masculine.', 'Người sau giới từ → à qui (à laquelle cũng được, trang trọng hơn). à quoi dùng cho ce / rien; auquel là giống đực.')),
        text('w44d01-g-e6', 'grammar', 'relatives', L('Complete with two words: « La fontaine près ___ on se retrouve est très ancienne. » (la fontaine)', 'Hoàn thành bằng hai từ: « La fontaine près ___ on se retrouve est très ancienne. » (la fontaine) (Đài phun nước nơi chúng ta gặp nhau rất cổ.)'), ['de laquelle'], L('près de + laquelle: de laquelle (feminine: no contraction).', 'près de + laquelle: de laquelle (giống cái: không rút gọn).'), { frame: 'La fontaine près ___ on se retrouve est très ancienne.' }),
        mcq('w44d01-g-e7', 'grammar', 'relatives', L('« Le parc au milieu … il y a un lac s’appelle la Tête d’Or. »', '« Le parc au milieu … il y a un lac s’appelle la Tête d’Or. » (Công viên có một cái hồ ở giữa tên là Tête d’Or.)'), ['duquel', 'dont', 'desquels'], 0, L('au milieu de + lequel → duquel. dont is not used after a compound preposition.', 'au milieu de + lequel → duquel. Không dùng dont sau giới từ ghép.')),
        mcq('w44d01-g-e8', 'grammar', 'relatives', L('« C’est le livre … je t’ai parlé. » (parler de)', '« C’est le livre … je t’ai parlé. » (parler de) (Đó là cuốn sách mà mình đã kể với cậu.)'), ['que', 'dont', 'lequel'], 1, L('de alone → dont (week 33).', 'de đứng một mình → dont (tuần 33).')),
        order('w44d01-g-e9', 'grammar', 'relatives', L('Put in order: “These are the customers for whom she gets up at four.”', 'Sắp xếp: “Đó là những khách hàng mà vì họ, bà dậy lúc bốn giờ.”'),
          ['Ce sont les clients', 'pour qui', 'elle se lève', 'à quatre heures.'], L('People after a preposition → qui (pour lesquels is also possible, more formal).', 'Người sau giới từ → qui (pour lesquels cũng được, trang trọng hơn).'), ['à quatre heures.', 'elle se lève', 'Ce sont les clients', 'pour qui']),
        match('w44d01-g-e10', 'grammar', 'relatives', L('Match each noun with its pronoun after « avec ».', 'Nối mỗi danh từ với đại từ của nó sau « avec ».'),
          [['le couteau', L('avec lequel', 'avec lequel')], ['la farine', L('avec laquelle', 'avec laquelle')], ['les œufs', L('avec lesquels', 'avec lesquels')], ['les pommes', L('avec lesquelles', 'avec lesquelles')]],
          L('Gender and number of the noun decide.', 'Giống và số của danh từ quyết định.')),
      ],
    },
    {
      id: 'w44d01-pron', type: 'pronunciation', skill: 'pronunciation', minutes: { 45: 5, 60: 7 }, outcomes: ['o-lequel'],
      title: L('Pronunciation: lequel, auquel, duquel', 'Phát âm: lequel, auquel, duquel'),
      steps: [
        info('w44d01-p-i1', L('All the forms sound [kɛl]', 'Mọi dạng đều có âm [kɛl]'), [
          { t: 'table', head: [L('Written', 'Viết'), L('Said', 'Đọc')], rows: [
            ['lequel · laquelle', '[lə.kɛl] · [la.kɛl]'], ['lesquels · lesquelles', L('[le.kɛl] (same sound)', '[le.kɛl] (cùng âm)')], ['auquel · auxquels · auxquelles', L('[o.kɛl] (same sound)', '[o.kɛl] (cùng âm)')], ['duquel · desquels', '[dy.kɛl] · [de.kɛl]']] },
          { t: 'p', text: L('Masculine and feminine plural sound the same: you see the difference only in writing. So listen to the noun.', 'Số nhiều giống đực và giống cái đọc như nhau: chỉ thấy khác khi viết. Vì vậy hãy nghe danh từ.') },
        ]),
        mcq('w44d01-p-e1', 'pronunciation', 'relatives', L('Listen. Which word do you hear?', 'Nghe. Bạn nghe thấy từ nào?'), ['auquel', 'duquel', 'lequel'], 2, L('[lə.kɛl].', '[lə.kɛl].'), { audio: 'Voici le four dans lequel on cuit le pain.' }),
        mcq('w44d01-p-e2', 'pronunciation', 'relatives', L('« auxquels » and « auxquelles »: do they sound different?', '« auxquels » và « auxquelles »: chúng có đọc khác nhau không?'), ['Yes', 'No: both [o.kɛl]'], 1, L('Same sound; only the spelling changes.', 'Cùng âm; chỉ khác chính tả.'), { optionsVi: ['Có', 'Không: đều là [o.kɛl]'] }),
        dictation('w44d01-p-dict1', 'C’est un détail auquel je n’avais pas pensé.', L('auquel [o.kɛl] = à + lequel.', 'auquel [o.kɛl] = à + lequel.')),
      ],
    },
    {
      id: 'w44d01-listen', type: 'listening', skill: 'listening', minutes: { 45: 10, 60: 13 }, outcomes: ['o-lequel', 'o-prep-qui'],
      title: L('Listening: the bakery reopens', 'Nghe: tiệm bánh mở cửa lại'),
      steps: [
        { id: 'w44d01-l-d1', kind: 'dialogue', heading: L('« La machine dans laquelle je pétris… »', '« Cái máy mà bà nhào bột trong đó… »'), context: L('Monday 23 August, 7 h 15, at the boulangerie Garnier on the square, after three weeks of annual closure. Mme Garnier, the baker, is serving. Minh and Linh are in the queue; Minh’s talk is tomorrow.', 'Thứ hai, ngày 23 tháng tám, 7 giờ 15, ở tiệm bánh Garnier trên quảng trường, sau ba tuần nghỉ hằng năm. Bà Garnier, chủ tiệm, đang bán hàng. Minh và Linh xếp hàng; ngày mai là bài nói của Minh.'), lines: [
          { sp: 'Mme Garnier', fr: 'Bonjour ! Ça fait plaisir de vous revoir. Trois semaines sans pain, vous avez survécu ?', en: 'Hello! It’s nice to see you again. Three weeks without bread — did you survive?', vi: 'Chào các cháu! Gặp lại thật vui. Ba tuần không có bánh mì, các cháu sống sót được chứ?' },
          { sp: 'Minh', fr: 'De justesse ! J’ai même fait une tarte Tatin. Madame, je peux vous poser une question pour un exposé ? Pourquoi votre affiche dit « artisan boulanger » ?', en: 'Only just! I even made a tarte Tatin. Madame, may I ask you a question for a talk? Why does your sign say “artisan boulanger”?', vi: 'Suýt soát ạ! Cháu còn làm cả bánh tarte Tatin. Thưa bà, cháu hỏi bà một câu cho bài nói được không ạ? Sao tấm biển của bà ghi « artisan boulanger »?' },
          { sp: 'Mme Garnier', fr: 'Parce que je fais tout ici. Voyez-vous le pétrin derrière moi ? C’est la machine dans laquelle je pétris la pâte, la nuit. Et le four dans lequel je cuis le pain est juste à côté. Depuis une loi de 1998, seuls les boulangers qui pétrissent et cuisent sur place ont le droit d’écrire « boulangerie ».', en: 'Because I make everything here. Do you see the kneading machine behind me? It’s the machine in which I knead the dough at night. And the oven in which I bake the bread is right next to it. Since a 1998 law, only bakers who knead and bake on site have the right to write “boulangerie”.', vi: 'Vì bà làm mọi thứ ở đây. Các cháu thấy cái máy nhào sau lưng bà không? Đó là cái máy bà nhào bột trong đó, vào ban đêm. Còn cái lò bà nướng bánh ở ngay bên cạnh. Từ một đạo luật năm 1998, chỉ những người thợ nhào và nướng bánh tại chỗ mới có quyền ghi « boulangerie ».' },
          { sp: 'Linh', fr: 'Et les croissants, pourquoi on les appelle des viennoiseries ?', en: 'And croissants — why are they called viennoiseries?', vi: 'Còn bánh sừng bò, sao lại gọi là viennoiseries ạ?' },
          { sp: 'Mme Garnier', fr: 'À cause de Vienne, en Autriche. Au XIXe siècle, une boulangerie viennoise s’est installée à Paris, et ses pains ont eu beaucoup de succès. C’est une histoire à laquelle les Français pensent rarement en mangeant leur croissant !', en: 'Because of Vienna, in Austria. In the nineteenth century a Viennese bakery opened in Paris, and its breads were very successful. It’s a story the French rarely think of while eating their croissant!', vi: 'Vì thành Viên, ở Áo. Thế kỷ XIX, một tiệm bánh kiểu Viên mở ở Paris, và bánh của họ rất thành công. Đó là câu chuyện mà người Pháp hiếm khi nghĩ tới khi ăn bánh sừng bò!' },
          { sp: 'Minh', fr: 'Alors, deux croissants et… deux chocolatines !', en: 'So, two croissants and… two chocolatines!', vi: 'Vậy cho cháu hai bánh sừng bò và… hai chocolatine ạ!' },
          { sp: 'Mme Garnier', fr: 'Ici, jeune homme, on dit « pain au chocolat » ! « Chocolatine », c’est pour Toulouse et Bordeaux. C’est un débat dans lequel je ne veux pas entrer à sept heures du matin !', en: 'Here, young man, we say “pain au chocolat”! “Chocolatine” is for Toulouse and Bordeaux. It’s a debate I don’t want to get into at seven in the morning!', vi: 'Ở đây, chàng trai, người ta nói « pain au chocolat »! « Chocolatine » là của Toulouse và Bordeaux. Đó là cuộc tranh luận mà bà không muốn dính vào lúc bảy giờ sáng!' },
          { sp: 'Linh', fr: 'Il a appris le mot avec une amie de Bordeaux, avec qui il fait un échange de langues.', en: 'He learnt the word from a friend from Bordeaux, with whom he does a language exchange.', vi: 'Cậu ấy học từ đó từ một người bạn ở Bordeaux, người mà cậu ấy trao đổi ngôn ngữ cùng.' },
          { sp: 'Minh', fr: 'Pas du tout ! Je l’ai lu sur Internet. Mais j’aime bien les débats auxquels on ne trouve jamais de fin !', en: 'Not at all! I read it on the internet. But I like debates that never end!', vi: 'Không phải đâu! Mình đọc trên mạng. Nhưng mình thích những cuộc tranh luận không bao giờ có hồi kết!' }],
          glossary: [['survivre (survécu)', L('to survive', 'sống sót')], ['de justesse', L('only just', 'suýt soát')], ['un artisan', L('a craftsman who makes things by hand', 'người thợ thủ công')], ['le pétrin', L('the kneading trough / machine', 'máng / máy nhào bột')], ['sur place', L('on the spot, on site', 'tại chỗ')], ['s’installer', L('to set up (a business)', 'mở (cửa hàng), định cư')]] },
        mcq('w44d01-l-q1', 'listening', 'culture', L('Why can Mme Garnier call her shop a « boulangerie »?', 'Vì sao bà Garnier được gọi cửa hàng của mình là « boulangerie »?'), ['She kneads and bakes the bread on site', 'She sells the cheapest bread', 'Her family has a famous name'], 0, L('Since a 1998 law, only bakers who knead and bake on site may use the word.', 'Từ đạo luật năm 1998, chỉ thợ nhào và nướng tại chỗ mới được dùng từ này.'), { optionsVi: ['Bà nhào và nướng bánh tại chỗ', 'Bà bán bánh mì rẻ nhất', 'Gia đình bà có tên tuổi'] }),
        mcq('w44d01-l-q2', 'listening', 'relatives', L('« le four dans lequel je cuis le pain » — lequel replaces…', '« le four dans lequel je cuis le pain » — lequel thay cho…'), ['le pain', 'le four', 'la pâte'], 1, L('dans le four → dans lequel (masculine singular).', 'dans le four → dans lequel (giống đực số ít).')),
        mcq('w44d01-l-q3', 'listening', 'culture', L('Where does the word « viennoiserie » come from, according to Mme Garnier?', 'Theo bà Garnier, từ « viennoiserie » bắt nguồn từ đâu?'), ['From a Viennese bakery that opened in Paris in the nineteenth century', 'From a village called Vienne in Lyon', 'From a king of France'], 0, L('À cause de Vienne, en Autriche… une boulangerie viennoise s’est installée à Paris.', 'Vì thành Viên, ở Áo… một tiệm bánh kiểu Viên mở ở Paris.'), { optionsVi: ['Từ một tiệm bánh kiểu Viên mở ở Paris vào thế kỷ XIX', 'Từ một ngôi làng tên Vienne ở Lyon', 'Từ một vị vua Pháp'] }),
        mcq('w44d01-l-q4', 'listening', 'culture', L('Where do people say « chocolatine », according to Mme Garnier?', 'Theo bà Garnier, người ta nói « chocolatine » ở đâu?'), ['In Lyon', 'In Paris', 'In Toulouse and Bordeaux'], 2, L('« Chocolatine », c’est pour Toulouse et Bordeaux — the south-west.', '« Chocolatine » là của Toulouse và Bordeaux — vùng tây nam.'), { optionsVi: ['Ở Lyon', 'Ở Paris', 'Ở Toulouse và Bordeaux'] }),
        mcq('w44d01-l-q5', 'listening', 'relatives', L('Linh: « une amie de Bordeaux, avec qui il fait un échange » — why qui and not laquelle?', 'Linh: « une amie de Bordeaux, avec qui il fait un échange » — vì sao dùng qui chứ không dùng laquelle?'), ['qui is usual for people after a preposition', 'laquelle is masculine', 'qui is the only correct form for things'], 0, L('A person → avec qui (avec laquelle is possible but formal).', 'Người → avec qui (avec laquelle vẫn được nhưng trang trọng).'), { optionsVi: ['qui là lựa chọn thông thường cho người sau giới từ', 'laquelle là giống đực', 'qui là dạng đúng duy nhất cho vật'] }),
        mcq('w44d01-l-q6', 'listening', 'nuance', L('Is Linh right about where Minh learnt « chocolatine »?', 'Linh có đúng về việc Minh học từ « chocolatine » ở đâu không?'), ['Yes', 'No — he read it on the internet'], 1, L('Pas du tout ! Je l’ai lu sur Internet.', 'Không phải đâu! Mình đọc trên mạng.'), { optionsVi: ['Có', 'Không — anh đọc trên mạng'] }),
        dictation('w44d01-l-dict1', 'C’est un débat dans lequel je ne veux pas entrer.', L('dans + le débat → dans lequel.', 'dans + le débat → dans lequel.')),
      ],
    },
    {
      id: 'w44d01-produce', type: 'production', skill: 'writing', minutes: { 45: 6, 60: 8 }, outcomes: ['o-lequel', 'o-prep-qui'],
      title: L('Writing and speaking: a place you love', 'Viết và nói: một nơi bạn yêu thích'),
      steps: [
        { id: 'w44d01-w1', kind: 'write', skill: 'writing',
          prompt: L('Describe a small shop or café you love (4–5 sentences). Use at least three relative pronouns after a preposition: one form of lequel (dans lequel, sur laquelle…), one with à (auquel / à laquelle / auxquels) or de (près duquel, à côté de laquelle), and qui for a person (avec qui, à qui).', 'Mô tả một cửa hàng nhỏ hay quán cà phê bạn yêu thích (4–5 câu). Dùng ít nhất ba đại từ quan hệ sau giới từ: một dạng của lequel (dans lequel, sur laquelle…), một dạng với à (auquel / à laquelle / auxquels) hoặc de (près duquel, à côté de laquelle), và qui cho người (avec qui, à qui).'),
          model: 'J’aime beaucoup la boulangerie de ma rue, à côté de laquelle il y a une petite fontaine. Le panier dans lequel la boulangère met les baguettes est très ancien. Cette dame, à qui je dis bonjour tous les matins, connaît mon prénom. C’est un détail auquel je pense souvent. Et le samedi, j’y vais avec une amie avec qui je partage toujours un pain au chocolat.',
          hints: [{ re: "(?<![a-zà-ÿœ])(dans|sur|pour|avec|sans|par|sous|chez|entre|vers|contre) (lequel|laquelle|lesquels|lesquelles)(?![a-zà-ÿœ])", label: L('A preposition + lequel.', 'Giới từ + lequel.'), miss: L('Use dans lequel, sur laquelle, avec lesquels…', 'Dùng dans lequel, sur laquelle, avec lesquels…') },
            { re: "(?<![a-zà-ÿœ])(auquel|auxquels|auxquelles|à laquelle|duquel|desquels|desquelles|de laquelle)(?![a-zà-ÿœ])", label: L('A form with à or de.', 'Một dạng với à hoặc de.'), miss: L('Add auquel / à laquelle or près duquel / à côté de laquelle.', 'Thêm auquel / à laquelle hoặc près duquel / à côté de laquelle.') },
            { re: "(?<![a-zà-ÿœ])(avec|à|pour|chez|sans) qui(?![a-zà-ÿœ])", label: L('qui for a person.', 'qui cho người.'), miss: L('Add a person with avec qui / à qui.', 'Thêm một người với avec qui / à qui.') }],
          checklist: [L('lequel agrees with the noun.', 'lequel hợp giống số với danh từ.'), L('à + lequel = auquel; à laquelle stays in two words.', 'à + lequel = auquel; à laquelle tách hai từ.')] },
        { id: 'w44d01-s1', kind: 'speak', skill: 'speaking', optional45: true,
          prompt: L('A friend asks: pain au chocolat or chocolatine? Answer with a sentence using lequel or auquel, and say which word you use.', 'Một người bạn hỏi: pain au chocolat hay chocolatine? Trả lời bằng một câu dùng lequel hoặc auquel, và nói bạn dùng từ nào.'),
          question: 'Alors, pain au chocolat ou chocolatine ?', reference: 'C’est une question à laquelle je ne veux pas répondre ! Mais dans la boulangerie où j’achète mon pain, on dit « pain au chocolat ».' },
      ],
    },
    {
      id: 'w44d01-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 4, 60: 6 }, outcomes: ['o-lequel'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        mcq('w44d01-c1', 'grammar', 'relatives', L('« Les raisons pour … je suis venu sont simples. »', '« Les raisons pour … je suis venu sont simples. » (Những lý do mà mình đến rất đơn giản.)'), ['lesquels', 'lesquelles', 'laquelle'], 1, L('les raisons (feminine plural) → lesquelles.', 'les raisons (giống cái số nhiều) → lesquelles.')),
        mcq('w44d01-c2', 'grammar', 'relatives', L('Review (week 43): « Si la boulangerie avait été ouverte, Minh … des croissants. »', 'Ôn (tuần 43): « Si la boulangerie avait été ouverte, Minh … des croissants. » (Nếu tiệm bánh mở cửa, Minh đã mua bánh sừng bò.)'), ['achèterait', 'aurait acheté', 'avait acheté'], 1, L('si + plus-que-parfait → conditionnel passé.', 'si + plus-que-parfait → conditionnel quá khứ.')),
        mcq('w44d01-c3', 'vocabulary', 'culture', L('Since 1998, who may call a shop a « boulangerie »?', 'Từ năm 1998, ai được gọi cửa hàng là « boulangerie »?'), ['Any shop selling bread', 'Only bakers who knead and bake on site', 'Only shops in Paris'], 1, L('The law protects the craft.', 'Đạo luật bảo vệ nghề thủ công.'), { optionsVi: ['Bất kỳ cửa hàng nào bán bánh mì', 'Chỉ những thợ nhào và nướng tại chỗ', 'Chỉ các cửa hàng ở Paris'] }),
        text('w44d01-c4', 'grammar', 'relatives', L('Complete with one word: « C’est le parc au milieu ___ il y a un lac. »', 'Hoàn thành bằng một từ: « C’est le parc au milieu ___ il y a un lac. »'), ['duquel'], L('au milieu de + lequel → duquel.', 'au milieu de + lequel → duquel.'), { frame: 'C’est le parc au milieu ___ il y a un lac.' }),
      ],
    },
  ],
};

day.provenance.created = '2026-12-02';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-12-02', by: 'Claude (AI acting as French teacher) + automated QA', notes: "Preposition + lequel / laquelle / lesquels / lesquelles, auquel, duquel; qui for people. Story: the boulangerie Garnier reopens (Monday 23 August). Culture: the 1998 law on the word « boulangerie », viennoiseries and the Viennese bakery in nineteenth-century Paris, pain au chocolat vs chocolatine. Review (incl. an independent second AI reader): à laquelle for a person was also correct → distractor à quoi; « one word » for de laquelle → two words; invented distractors (à lesquels, de lequel) replaced by real forms; duquel for parler de replaced as a distractor; « un débat auquel je ne veux pas répondre » → une question à laquelle; an ambiguous « elle » in the model fixed (the lesson of day 4); s'asseoir, installer, sensible, vitrine (untaught) replaced; Mme Garnier's Vietnamese register (bà); answers balanced." };

module.exports = day;
