// Week 45 · Day 2 — Listening and pronunciation: the three registers of vocabulary — familier (la bouffe, le fric, la bagnole), courant (la nourriture, l'argent, la voiture), soutenu (se restaurer, se rendre, demeurer, effectuer); hearing them and choosing. Bastien's gratin dauphinois talk at the médiathèque (Tuesday 31 August, 16 h) — the last of the series; the « repas gastronomique des Français » on UNESCO's list (2010), Brillat-Savarin. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-soutenu', fr: 'soutenu / soutenue', pos: 'adjective', ipa: 'su.tə.ny', en: 'formal, elevated (register)', vi: 'trang trọng (văn phong)',
    ex: { fr: '« Se rendre » est plus soutenu que « aller ».', en: '“Se rendre” is more formal than “aller”.', vi: '« Se rendre » trang trọng hơn « aller ».' }, note: L('The three registers: familier, courant, soutenu.', 'Ba văn phong: familier (thân mật), courant (thông thường), soutenu (trang trọng).') },
  { id: 'v-se-rendre', fr: 'se rendre (à)', pos: 'verb', ipa: 'sə ʁɑ̃dʁ', en: 'to go (formal)', vi: 'đi đến (trang trọng)',
    ex: { fr: 'Les visiteurs sont priés de se rendre à l’accueil.', en: 'Visitors are asked to go to reception.', vi: 'Quý khách vui lòng đến quầy tiếp tân.' }, note: L('Conjugated like rendre (week 21): je me rends.', 'Chia như rendre (tuần 21): je me rends.') },
  { id: 'v-effectuer', fr: 'effectuer', pos: 'verb', ipa: 'e.fɛk.tɥe', en: 'to carry out (formal for faire)', vi: 'thực hiện (trang trọng của faire)',
    ex: { fr: 'Des travaux seront effectués en septembre.', en: 'Work will be carried out in September.', vi: 'Các công trình sẽ được thực hiện vào tháng chín.' }, note: null },
  { id: 'v-demeurer', fr: 'demeurer', pos: 'verb', ipa: 'də.mœ.ʁe', en: 'to live, to remain (formal)', vi: 'cư ngụ; vẫn còn (trang trọng)',
    ex: { fr: 'Ma grand-mère demeure à Grenoble.', en: 'My grandmother lives in Grenoble.', vi: 'Bà tôi cư ngụ ở Grenoble.' }, note: L('Formal for habiter or rester. In speech it can sound old-fashioned.', 'Cách nói trang trọng của habiter hoặc rester. Khi nói có thể nghe cổ.') },
  { id: 'v-la-bouffe', fr: 'bouffe', pos: 'noun', gender: 'f', article: 'la', plural: 'bouffes', ipa: 'buf', en: 'grub, food (familiar)', vi: 'đồ ăn (thân mật, suồng sã)',
    ex: { fr: 'Entre amis : « La bouffe était super ! »', en: 'Among friends: “The grub was great!”', vi: 'Giữa bạn bè: « Đồ ăn ngon tuyệt! »' }, note: L('Never in a formal letter or an exam essay.', 'Không bao giờ dùng trong thư trang trọng hay bài thi.') },
  { id: 'v-le-fric', fr: 'fric', pos: 'noun', gender: 'm', article: 'le', plural: 'frics', ipa: 'fʁik', en: 'cash, dough (familiar for l’argent)', vi: 'tiền (thân mật, suồng sã)',
    ex: { fr: 'Je n’ai plus de fric ! (familier)', en: 'I’m out of cash! (familiar)', vi: 'Mình hết tiền rồi! (suồng sã)' }, note: null },
  { id: 'v-gastronomie', fr: 'gastronomie', pos: 'noun', gender: 'f', article: 'la', plural: 'gastronomies', ipa: 'ɡas.tʁɔ.nɔ.mi', en: 'gastronomy, the art of good food', vi: 'nghệ thuật ẩm thực',
    ex: { fr: 'Lyon est souvent appelée la capitale de la gastronomie.', en: 'Lyon is often called the capital of gastronomy.', vi: 'Lyon thường được gọi là thủ đô ẩm thực.' }, note: L('Adjective: gastronomique.', 'Tính từ: gastronomique.') },
];

const day = {
  ...meta(45, 2, 'b2', L('« Mesdames et Messieurs… » — hearing the three registers', '« Thưa quý vị… » — nghe ba văn phong')),
  prerequisites: ['fr-b2-w45-d01'],
  outcomes: [
    { id: 'o-registres', ...L('Recognise familiar, everyday and formal words for the same idea (la bouffe / la nourriture; aller / se rendre; faire / effectuer) and choose the right one for the situation.', 'Nhận ra từ thân mật, thông thường và trang trọng cho cùng một ý (la bouffe / la nourriture; aller / se rendre; faire / effectuer) và chọn đúng từ cho tình huống.') },
    { id: 'o-hear-formal', ...L('Follow a formal talk and its questions; notice the markers of formal speech (Mesdames et Messieurs, inversion, vous).', 'Theo dõi một bài nói trang trọng và phần hỏi đáp; nhận ra dấu hiệu của lời nói trang trọng (Mesdames et Messieurs, đảo ngữ, vous).') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w45d02-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 5, 60: 7 }, outcomes: ['o-registres'],
      title: L('New words: three ways to say it', 'Từ mới: ba cách nói'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w45d02-v-match', 'vocabulary', 'register', L('Match each word with its meaning.', 'Nối mỗi từ với nghĩa của nó.'),
          [['soutenu', L('formal', 'trang trọng')], ['se rendre', L('to go (formal)', 'đi đến (trang trọng)')], ['effectuer', L('to carry out', 'thực hiện')], ['demeurer', L('to live (formal)', 'cư ngụ (trang trọng)')],
           ['la bouffe', L('grub (familiar)', 'đồ ăn (suồng sã)')], ['le fric', L('cash (familiar)', 'tiền (suồng sã)')], ['la gastronomie', L('gastronomy', 'nghệ thuật ẩm thực')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w45d02-v-e1', 'vocabulary', 'register', L('In a letter to the mairie, you write…', 'Trong thư gửi tòa thị chính, bạn viết…'), ['Je n’ai plus de fric.', 'Je vais à la mairie, d’accord ?', 'Je souhaiterais me rendre à la mairie mardi.'], 2, L('se rendre + souhaiter in the conditionnel: formal.', 'se rendre + souhaiter ở conditionnel: trang trọng.')),
      ],
    },
    {
      id: 'w45d02-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 7, 60: 9 }, outcomes: ['o-registres'],
      title: L('Grammar: the register ladder', 'Ngữ pháp: thang văn phong'),
      grammarTopic: { id: 'g-registres-lexique', level: 'b2', title: L('Familiar, everyday and formal vocabulary: la bouffe / la nourriture; aller / se rendre; faire / effectuer; habiter / demeurer; commencer / débuter', 'Từ vựng thân mật, thông thường và trang trọng: la bouffe / la nourriture; aller / se rendre; faire / effectuer; habiter / demeurer; commencer / débuter') },
      steps: [
        info('w45d02-g-i1', L('Same idea, three suits of clothes', 'Cùng một ý, ba bộ trang phục'), [
          { t: 'table', head: [L('familier (friends)', 'familier (bạn bè)'), L('courant (everyday)', 'courant (thông thường)'), L('soutenu (letters, speeches)', 'soutenu (thư từ, diễn văn)')], rows: [
            ['la bouffe', 'la nourriture, le repas', L('les aliments (m. pl.)', 'les aliments (giống đực, số nhiều)')],
            ['le fric', 'l’argent', L('les fonds (m. pl.)', 'les fonds (giống đực số nhiều)')],
            ['la bagnole', 'la voiture', L('le véhicule', 'le véhicule')],
            ['le boulot', 'le travail', L('l’emploi, le poste', 'l’emploi, le poste')],
            ['—', 'aller', 'se rendre'],
            ['—', 'faire', 'effectuer, réaliser'],
            ['—', 'habiter, rester', 'demeurer']] },
          { t: 'p', text: L('Register is not « good » or « bad » French: it is the right clothes for the place. « La bouffe était super » is perfect with friends and wrong in a letter to the médiathèque; « je me rends à la boulangerie » is correct but sounds stiff among friends. In week 34 you learnt the register of greetings and letters; now you choose the words.', 'Văn phong không phải tiếng Pháp « tốt » hay « xấu »: đó là trang phục phù hợp với nơi chốn. « La bouffe était super » hoàn hảo giữa bạn bè và sai trong thư gửi thư viện; « je me rends à la boulangerie » đúng nhưng nghe cứng nhắc giữa bạn bè. Ở tuần 34 bạn đã học văn phong của lời chào và thư từ; giờ bạn chọn từ ngữ.') },
          { t: 'mistakes', rows: [
            ['Madame, je n’ai pas le fric pour l’inscription.', 'Madame, je n’ai pas les moyens de payer l’inscription.', L('Familiar word in a formal letter.', 'Từ suồng sã trong thư trang trọng.')],
            ['Salut ! Je me rends au ciné, tu viens ?', 'Salut ! Je vais au ciné, tu viens ?', L('Too formal among friends: aller.', 'Quá trang trọng giữa bạn bè: aller.')]] },
        ]),
        mcq('w45d02-g-e1', 'grammar', 'register', L('The formal equivalent of « faire des travaux » is…', 'Cách nói trang trọng của « faire des travaux » là…'), ['effectuer des travaux', 'bosser', 'aller aux travaux'], 0, L('effectuer = formal for faire.', 'effectuer = cách nói trang trọng của faire.')),
        mcq('w45d02-g-e2', 'grammar', 'register', L('Which word is familiar?', 'Từ nào là thân mật?'), ['la voiture', 'le véhicule', 'la bagnole'], 2, L('la bagnole (familiar) — la voiture (everyday) — le véhicule (formal).', 'la bagnole (thân mật) — la voiture (thông thường) — le véhicule (trang trọng).')),
        match('w45d02-g-e3', 'grammar', 'register', L('Match each familiar word with its everyday equivalent.', 'Nối mỗi từ thân mật với từ thông thường tương ứng.'),
          [['la bouffe', L('la nourriture', 'la nourriture')], ['le fric', L('l’argent', 'l’argent')], ['le boulot', L('le travail', 'le travail')], ['la bagnole', L('la voiture', 'la voiture')]],
          L('Use the left column only with friends.', 'Chỉ dùng cột bên trái với bạn bè.')),
        mcq('w45d02-g-e4', 'grammar', 'register', L('A notice at the médiathèque: « Les lecteurs sont priés de … à l’accueil. »', 'Một thông báo ở thư viện: « Les lecteurs sont priés de … à l’accueil. » (Bạn đọc vui lòng đến quầy tiếp tân.)'), ['se rendre', 'filer', 'débarquer'], 0, L('A formal notice → se rendre.', 'Thông báo trang trọng → se rendre.')),
      ],
    },
    {
      id: 'w45d02-listen', type: 'listening', skill: 'listening', minutes: { 45: 16, 60: 21 }, outcomes: ['o-registres', 'o-hear-formal'],
      title: L('Listening: the last jewel — the gratin dauphinois', 'Nghe: báu vật cuối cùng — gratin dauphinois'),
      steps: [
        { id: 'w45d02-l-d1', kind: 'dialogue', heading: L('16 h 02: « Mesdames et Messieurs… »', '16 giờ 02: « Thưa quý vị… »'), context: L('Tuesday 31 August, at the médiathèque. The last talk of the series. On the screen: a golden gratin in an earthenware dish. Mme Dubois, back from Brittany, is in the second row, next to Marcel Roux. Linh is at the office (Camille’s leaving drinks are at 17 h).', 'Thứ ba, ngày 31 tháng tám, ở thư viện. Bài nói cuối cùng của loạt chương trình. Trên màn hình: một đĩa gratin vàng ruộm trong khay gốm. Cô Dubois, vừa từ Bretagne về, ngồi hàng thứ hai, cạnh Marcel Roux. Linh ở văn phòng (tiệc chia tay Camille lúc 17 giờ).'), lines: [
          { sp: 'Bastien', fr: 'Mesdames et Messieurs, bonjour. C’est ma grand-mère, qui demeure à Grenoble, qui m’a donné l’idée de cet exposé. Je vais vous présenter un plat très simple : le gratin dauphinois.', en: 'Ladies and gentlemen, good afternoon. It was my grandmother, who lives in Grenoble, who gave me the idea for this talk. I am going to present a very simple dish: gratin dauphinois.', vi: 'Thưa quý vị, xin chào. Chính bà tôi, hiện cư ngụ ở Grenoble, đã cho tôi ý tưởng cho bài nói này. Tôi xin giới thiệu một món ăn rất đơn giản: gratin dauphinois.' },
          { sp: 'Bastien', fr: 'Des pommes de terre coupées en fines tranches, du lait, de la crème, une gousse d’ail… et pas de fromage. Ce qui compte, c’est la patience : il faut une heure et demie au four.', en: 'Potatoes cut into thin slices, milk, cream, a clove of garlic… and no cheese. What counts is patience: it needs an hour and a half in the oven.', vi: 'Khoai tây thái lát mỏng, sữa, kem, một tép tỏi… và không có phô mai. Điều quan trọng là sự kiên nhẫn: cần một tiếng rưỡi trong lò.' },
          { sp: 'Bastien', fr: 'En France, la cuisine n’est pas seulement de la nourriture : en 2010, l’UNESCO a inscrit le « repas gastronomique des Français » au patrimoine immatériel de l’humanité. Le repas, c’est un moment qu’on partage. Merci de votre attention.', en: 'In France, cooking is not only food: in 2010 UNESCO added “the gastronomic meal of the French” to the intangible heritage of humanity. The meal is a moment we share. Thank you for your attention.', vi: 'Ở Pháp, nấu ăn không chỉ là thức ăn: năm 2010, UNESCO đã ghi danh « bữa ăn ẩm thực của người Pháp » vào danh sách di sản phi vật thể của nhân loại. Bữa ăn là một khoảnh khắc để sẻ chia. Cảm ơn quý vị đã lắng nghe.' }],
          glossary: [['une tranche', L('a slice', 'lát')], ['une gousse d’ail', L('a clove of garlic', 'tép tỏi')], ['inscrire', L('to enter, to register (on a list)', 'ghi danh, ghi vào (danh sách)')], ['immatériel', L('intangible', 'phi vật thể')], ['l’humanité', L('humanity', 'nhân loại')]] },
        mcq('w45d02-l-q1', 'listening', 'register', L('Which marks of formal speech does Bastien use?', 'Bastien dùng những dấu hiệu nào của lời nói trang trọng?'), ['Salut tout le monde, tu vois…', 'Familiar words like la bouffe', 'Mesdames et Messieurs; demeure; vous'], 2, L('Mesdames et Messieurs, demeurer (formal for habiter), vous.', 'Mesdames et Messieurs, demeurer (trang trọng của habiter), vous.'), { optionsVi: ['Salut tout le monde, tu vois…', 'Từ suồng sã như la bouffe', 'Mesdames et Messieurs; demeure; vous'] }),
        mcq('w45d02-l-q2', 'listening', 'culture', L('How long must the gratin stay in the oven, according to Bastien?', 'Theo Bastien, gratin phải ở trong lò bao lâu?'), ['ten minutes', 'an hour and a half', 'a whole night'], 1, L('il faut une heure et demie au four.', 'cần một tiếng rưỡi trong lò.'), { optionsVi: ['mười phút', 'một tiếng rưỡi', 'cả đêm'] }),
        mcq('w45d02-l-q3', 'listening', 'culture', L('What did UNESCO add to its list in 2010?', 'Năm 2010, UNESCO đã ghi danh gì?'), ['The gratin dauphinois', 'The gastronomic meal of the French', 'The city of Lyon'], 1, L('le « repas gastronomique des Français », intangible heritage.', '« bữa ăn ẩm thực của người Pháp », di sản phi vật thể.'), { optionsVi: ['Món gratin dauphinois', 'Bữa ăn ẩm thực của người Pháp', 'Thành phố Lyon'] }),
        { id: 'w45d02-l-d2', kind: 'dialogue', heading: L('16 h 08: questions — and a famous sentence', '16 giờ 08: câu hỏi — và một câu nói nổi tiếng'), context: L('Marcel Roux raises his hand first. Karim has just arrived from work.', 'Marcel Roux giơ tay đầu tiên. Karim vừa đi làm về tới.'), lines: [
          { sp: 'Marcel Roux', fr: 'Jeune homme, une seule question, mais une question sérieuse : vous êtes certain qu’il n’y a pas de fromage ?', en: 'Young man, just one question, but a serious one: are you certain there is no cheese?', vi: 'Chàng trai, chỉ một câu hỏi thôi, nhưng nghiêm túc đấy: cậu chắc chắn là không có phô mai chứ?' },
          { sp: 'Bastien', fr: 'Certain, monsieur. Le fromage, c’est pour le gratin savoyard. Ma grand-mère serait très fâchée !', en: 'Certain, sir. Cheese is for the gratin savoyard. My grandmother would be very cross!', vi: 'Chắc chắn, thưa bác. Phô mai là cho món gratin savoyard. Bà cháu sẽ giận lắm!' },
          { sp: 'Mme Dubois', fr: 'Bravo, Bastien. Puis-je ajouter une phrase célèbre ? Brillat-Savarin a écrit en 1825 : « Dis-moi ce que tu manges, je te dirai ce que tu es. »', en: 'Well done, Bastien. May I add a famous sentence? Brillat-Savarin wrote in 1825: “Tell me what you eat, and I will tell you what you are.”', vi: 'Giỏi lắm, Bastien. Tôi có thể thêm một câu nói nổi tiếng không? Brillat-Savarin đã viết năm 1825: « Hãy cho tôi biết bạn ăn gì, tôi sẽ nói bạn là người thế nào. »' },
          { sp: 'Bastien', fr: 'Alors je suis un gratin : simple et patient !', en: 'Then I’m a gratin: simple and patient!', vi: 'Vậy cháu là một món gratin: đơn giản và kiên nhẫn!' },
          { sp: 'Karim', fr: 'Moi, j’ai raté le début, mais j’ai compris l’essentiel : la bouffe, c’est sacré !', en: 'I missed the beginning, but I got the main point: grub is sacred!', vi: 'Mình lỡ phần đầu, nhưng hiểu ý chính rồi: đồ ăn là thiêng liêng!' },
          { sp: 'Mme Dubois', fr: 'Disons plutôt, Karim : « la gastronomie est sacrée ». Nous sommes à la médiathèque !', en: 'Let’s rather say, Karim: “gastronomy is sacred”. We’re at the médiathèque!', vi: 'Nói đúng hơn, Karim: « nghệ thuật ẩm thực là thiêng liêng ». Chúng ta đang ở thư viện mà!' }],
          glossary: [['le gratin savoyard', L('a gratin from Savoie, made with cheese', 'món gratin vùng Savoie, có phô mai')], ['fâché', L('cross, angry', 'giận')], ['Puis-je… ?', L('May I…? (formal inversion of pouvoir)', 'Tôi có thể… không? (đảo ngữ trang trọng của pouvoir)')], ['sacré', L('sacred', 'thiêng liêng')]] },
        mcq('w45d02-l-q4', 'listening', 'culture', L('Where does cheese belong, according to Bastien?', 'Theo Bastien, phô mai thuộc về món nào?'), ['in the gratin dauphinois', 'in the gratin savoyard', 'in no gratin'], 1, L('Le fromage, c’est pour le gratin savoyard.', 'Phô mai là cho món gratin savoyard.'), { optionsVi: ['gratin dauphinois', 'gratin savoyard', 'không món gratin nào'] }),
        mcq('w45d02-l-q5', 'listening', 'culture', L('Who wrote « Dis-moi ce que tu manges, je te dirai ce que tu es », and when?', 'Ai đã viết « Dis-moi ce que tu manges, je te dirai ce que tu es », và khi nào?'), ['Brillat-Savarin, in 1825', 'Bastien’s grandmother', 'Molière, in 1666'], 0, L('Jean Anthelme Brillat-Savarin, Physiologie du goût (1825).', 'Jean Anthelme Brillat-Savarin, Physiologie du goût (1825).'), { optionsVi: ['Brillat-Savarin, năm 1825', 'Bà của Bastien', 'Molière, năm 1666'] }),
        mcq('w45d02-l-q6', 'listening', 'register', L('Why does Mme Dubois correct Karim?', 'Vì sao cô Dubois sửa lời Karim?'), ['His grammar is wrong', '« la bouffe » is familiar, out of place in a formal setting', 'He is late'], 1, L('Register: la bouffe → la gastronomie, in a public talk.', 'Văn phong: la bouffe → la gastronomie, trong một buổi nói chuyện công cộng.'), { optionsVi: ['Ngữ pháp của anh sai', '« la bouffe » là từ suồng sã, không hợp hoàn cảnh trang trọng', 'Anh đến muộn'] }),
        mcq('w45d02-l-q7', 'listening', 'register', L('« Puis-je ajouter une phrase ? » is…', '« Puis-je ajouter une phrase ? » là…'), ['a familiar question', 'a formal question with inversion (pouvoir → puis-je)', 'a mistake'], 1, L('Puis-je… ? = Est-ce que je peux… ? in a formal style.', 'Puis-je… ? = Est-ce que je peux… ? ở văn phong trang trọng.'), { optionsVi: ['một câu hỏi thân mật', 'một câu hỏi trang trọng có đảo ngữ (pouvoir → puis-je)', 'một lỗi'] }),
        { id: 'w45d02-l-d3', kind: 'dialogue', heading: L('17 h 15: two messages to Linh', '17 giờ 15: hai tin nhắn gửi Linh'), context: L('Linh is at Camille’s leaving drinks at the office. Two messages arrive.', 'Linh đang dự tiệc chia tay Camille ở văn phòng. Hai tin nhắn đến.'), lines: [
          { sp: 'Minh (texto)', fr: 'Trop bien l’exposé de Bastien ! M. Roux a posé sa question sur le fromage, évidemment. T’aurais dû voir ça !', en: 'Bastien’s talk was awesome! M. Roux asked his cheese question, of course. You should’ve seen it!', vi: 'Bài nói của Bastien đỉnh quá! Bác Roux hỏi câu về phô mai, dĩ nhiên rồi. Lẽ ra cậu phải xem!' },
          { sp: 'Mme Dubois (e-mail)', fr: 'Chère Linh, l’exposé de Bastien s’est très bien déroulé. Vous auriez été fière de lui. Je vous souhaite une excellente fin de journée. Cô Dubois', en: 'Dear Linh, Bastien’s talk went very well. You would have been proud of him. I wish you a pleasant end of the day. Cô Dubois', vi: 'Linh thân mến, bài nói của Bastien đã diễn ra rất tốt đẹp. Nếu có mặt, chắc em đã rất tự hào về bạn ấy. Chúc em cuối ngày vui vẻ. Cô Dubois' }],
          glossary: [['trop bien', L('awesome (familiar)', 'đỉnh quá (thân mật)')], ['t’aurais dû', L('tu aurais dû (familiar elision in speech and texts)', 'tu aurais dû (lược âm thân mật khi nói và nhắn tin)')], ['se dérouler', L('to take place, to go (formal)', 'diễn ra (trang trọng)')]] },
        mcq('w45d02-l-q8', 'listening', 'register', L('Same news, two registers. Which phrase belongs to Mme Dubois’s formal message?', 'Cùng một tin, hai văn phong. Cụm nào thuộc tin nhắn trang trọng của cô Dubois?'), ['Trop bien !', 's’est très bien déroulé', 'T’aurais dû voir ça !'], 1, L('se dérouler = formal for « se passer ».', 'se dérouler = cách nói trang trọng của « se passer ».')),
        dictation('w45d02-l-dict1', 'Dis-moi ce que tu manges, je te dirai ce que tu es.', L('Brillat-Savarin (1825).', 'Brillat-Savarin (1825).')),
      ],
    },
    {
      id: 'w45d02-pron', type: 'pronunciation', skill: 'pronunciation', minutes: { 45: 7, 60: 9 }, outcomes: ['o-hear-formal'],
      title: L('Pronunciation: formal speech keeps the sounds', 'Phát âm: lời nói trang trọng giữ đủ âm'),
      steps: [
        info('w45d02-p-i1', L('Careful vs relaxed pronunciation', 'Phát âm cẩn thận và thả lỏng'), [
          { t: 'table', head: [L('Relaxed (friends)', 'Thả lỏng (bạn bè)'), L('Careful (a talk, an interview)', 'Cẩn thận (bài nói, phỏng vấn)')], rows: [
            ['t’aurais dû [tɔ.ʁɛ dy]', 'tu aurais dû [ty ɔ.ʁɛ dy]'], ['j’sais pas [ʃe pa]', 'je ne sais pas [ʒə nə sɛ pa]'], ['y a [ja]', 'il y a [i.li.ja]'], ['vous‿avez été', L('vous‿avez‿été — vous‿avez is always linked; avez‿été is an optional liaison, more frequent in careful speech', 'vous‿avez‿été — vous‿avez luôn nối âm; avez‿été là nối âm tùy chọn, thường gặp hơn khi nói cẩn thận')]] },
          { t: 'p', text: L('In a formal talk, speakers keep the ne, keep the e of je and make more liaisons. Among friends, the same people drop them. Both are « real French ».', 'Trong một bài nói trang trọng, người nói giữ ne, giữ chữ e của je và nối âm nhiều hơn. Giữa bạn bè, chính những người đó lại bỏ chúng. Cả hai đều là « tiếng Pháp thật ».') },
        ]),
        mcq('w45d02-p-e1', 'pronunciation', 'register', L('Listen. Is this relaxed or careful?', 'Nghe. Đây là cách nói thả lỏng hay cẩn thận?'), ['relaxed', 'careful'], 1, L('Je ne sais pas, with ne and the e of je.', 'Je ne sais pas, có ne và chữ e của je.'), { audio: 'Je ne sais pas, madame.', optionsVi: ['thả lỏng', 'cẩn thận'] }),
        mcq('w45d02-p-e2', 'pronunciation', 'register', L('« T’aurais dû voir ça ! » is the relaxed form of…', '« T’aurais dû voir ça ! » là dạng thả lỏng của…'), ['Tu aurais dû voir ça !', 'Tu avais dû voir ça !', 'Tu auras vu ça !'], 0, L('t’ = tu, elided in speech.', 't’ = tu, bị lược khi nói.')),
        mcq('w45d02-p-e3', 'pronunciation', 'sounds', L('Listen. Which verb do you hear?', 'Nghe. Bạn nghe thấy động từ nào?'), ['je me rends', 'je rentre'], 0, L('se rendre [ʁɑ̃] — formal for aller; rentrer [ʁɑ̃tʁ] = to go home.', 'se rendre [ʁɑ̃] — trang trọng của aller; rentrer [ʁɑ̃tʁ] = về nhà.'), { audio: 'Je me rends à la mairie.' }),
        dictation('w45d02-p-dict1', 'L’exposé de Bastien s’est très bien déroulé.', L('se dérouler: formal for se passer.', 'se dérouler: trang trọng của se passer.')),
      ],
    },
    {
      id: 'w45d02-produce', type: 'production', skill: 'speaking', minutes: { 45: 5, 60: 7 }, outcomes: ['o-registres'],
      title: L('Speaking: the same news, two registers', 'Nói: cùng một tin, hai văn phong'),
      steps: [
        { id: 'w45d02-s1', kind: 'speak', skill: 'speaking',
          prompt: L('Tell a friend about a talk you heard, in a relaxed register (familiar words are allowed).', 'Kể với một người bạn về một bài nói bạn đã nghe, bằng văn phong thoải mái (được dùng từ thân mật).'),
          question: 'Alors, c’était comment, l’exposé ?', reference: 'Trop bien ! Bastien a parlé de son gratin, et M. Roux a posé sa question sur le fromage. T’aurais dû voir ça !' },
        { id: 'w45d02-s2', kind: 'speak', skill: 'speaking', optional45: true,
          prompt: L('Now tell the same news to the librarian, in a formal register.', 'Giờ kể cùng tin đó với cô thủ thư, bằng văn phong trang trọng.'),
          question: 'L’exposé s’est-il bien passé, selon vous ?', reference: 'Oui, madame, il s’est très bien déroulé. Bastien a présenté le gratin dauphinois, et le public a posé des questions intéressantes.' },
      ],
    },
    {
      id: 'w45d02-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 5, 60: 7 }, outcomes: ['o-registres', 'o-hear-formal'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        mcq('w45d02-c1', 'grammar', 'register', L('The formal equivalent of « habiter » is…', 'Cách nói trang trọng của « habiter » là…'), ['crécher', 'demeurer', 'squatter'], 1, L('demeurer (formal); crécher is slang.', 'demeurer (trang trọng); crécher là tiếng lóng.')),
        mcq('w45d02-c2', 'vocabulary', 'culture', L('Which dish has cheese?', 'Món nào có phô mai?'), ['le gratin dauphinois', 'le gratin savoyard'], 1, L('The savoyard has cheese; the dauphinois has none.', 'Món savoyard có phô mai; món dauphinois thì không.')),
        text('w45d02-c3', 'vocabulary', 'culture', L('In which year did UNESCO list the « repas gastronomique des Français »? (digits)', 'UNESCO ghi danh « bữa ăn ẩm thực của người Pháp » năm nào? (chữ số)'), ['2010'], L('2010, intangible heritage of humanity.', 'Năm 2010, di sản phi vật thể của nhân loại.')),
        mcq('w45d02-c4', 'grammar', 'nominalisation', L('Review (Monday): « Fin de la série : mardi 31 août. » — the verb behind « fin » is…', 'Ôn (thứ hai): « Fin de la série : mardi 31 août. » — động từ gốc của « fin » là…'), ['finir', 'finaliser', 'fixer'], 0, L('finir → la fin (no ending).', 'finir → la fin (không đuôi).')),
      ],
    },
  ],
};

day.provenance.created = '2026-12-02';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-12-02', by: 'Claude (AI acting as French teacher) + automated QA', notes: "Three registers of vocabulary (familier / courant / soutenu: la bouffe, le fric, la bagnole; se rendre, effectuer, demeurer). Story: Bastien's gratin dauphinois talk (Tuesday 31 August, 16 h), Marcel Roux's cheese question. Culture: the « repas gastronomique des Français » on UNESCO's list (2010), Brillat-Savarin (1825), gratin dauphinois (no cheese) vs gratin savoyard. Review: a liaison row mixed obligatory and optional liaisons (vous‿avez is always linked); a syllable-count item on effectuer had two defensible answers (3 or 4) → a listening item on se rendre; « le repas » in two columns → les aliments; a doubled « = » in a gloss; Vietnamese sẽ for a past unreal (« auriez été fière ») corrected; « ok » → d'accord; nouns given plurals." };

module.exports = day;
