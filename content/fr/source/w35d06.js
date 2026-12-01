// Week 35 · Day 6 — Review and weekly check: cause, consequence, purpose, concession — the Grenoble day. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const day = {
  ...meta(35, 6, 'b1', L('Week 35 review: the Grenoble day', 'Ôn tập tuần 35: ngày ở Grenoble')),
  prerequisites: ['fr-b1-w35-d05'],
  outcomes: [
    { id: 'o-w35-grammar', ...L('Link ideas with confidence: cause, consequence, purpose and concession, each with its right mood and register.', 'Tự tin nối ý: nguyên nhân, hệ quả, mục đích và nhượng bộ, mỗi loại đúng thức và đúng mức trang trọng.') },
    { id: 'o-w35-skills', ...L('Read, write and speak about a French city and a society question with reasons and nuance.', 'Đọc, viết và nói về một thành phố Pháp và một vấn đề xã hội, có lý lẽ và sắc thái.') },
  ],
  vocabulary: [],
  activities: [
    {
      id: 'w35d06-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 10, 60: 13 }, outcomes: ['o-w35-grammar'],
      title: L('Grammar summary and mixed practice', 'Tổng kết ngữ pháp và luyện tập tổng hợp'),
      grammarTopic: { id: 'g-w35-review', level: 'b1', title: L('Week 35 summary: cause, consequence, purpose, concession', 'Tổng kết tuần 35: nguyên nhân, hệ quả, mục đích, nhượng bộ') },
      steps: [
        info('w35d06-g-i1', L('The week on one card', 'Cả tuần trên một tấm thẻ'), [
          { t: 'table', head: [L('Idea', 'Ý'), L('+ verb (indicative)', '+ động từ (trình bày)'), L('+ subjonctif', '+ subjonctif'), L('+ noun', '+ danh từ')], rows: [
            [L('cause', 'nguyên nhân'), 'parce que, car, puisque, comme', '—', 'grâce à, à cause de, en raison de'],
            [L('consequence', 'hệ quả'), 'donc, du coup, c’est pourquoi, si bien que', '—', '—'],
            [L('purpose', 'mục đích'), L('pour / afin de + infinitive', 'pour / afin de + nguyên thể'), 'pour que, afin que', 'pour + nom'],
            [L('concession', 'nhượng bộ'), 'même si, pourtant, certes… mais', 'bien que', 'malgré']] },
          { t: 'p', text: L('Three traps to remember: car never opens a sentence (comme does); même si never takes the subjonctif (bien que does); same person → pour + infinitive, someone else → pour que + subjonctif.', 'Ba cái bẫy cần nhớ: car không bao giờ mở đầu câu (comme thì có); même si không bao giờ đi với subjonctif (bien que thì có); cùng một người → pour + nguyên thể, người khác → pour que + subjonctif.') },
        ]),
        mcq('w35d06-g-e1', 'grammar', 'cause-consequence', L('… le train part à 9 h 15, rendez-vous à 8 h 45.', '… tàu chạy lúc 9 giờ 15, hẹn nhau lúc 8 giờ 45.'), ['Car', 'Malgré', 'Comme'], 2, L('Reason first → comme.', 'Lý do đứng đầu → comme.')),
        mcq('w35d06-g-e2', 'grammar', 'purpose-concession', L('Bastien arrive tôt pour que ses amis … contents.', 'Bastien đến sớm để bạn bè … vui.'), ['soient', 'sont', 'être'], 0, L('pour que + subjonctif.', 'pour que + subjonctif.')),
        mcq('w35d06-g-e3', 'grammar', 'purpose-concession', L('… la chaleur, on visite la vieille ville à pied.', '… trời nóng, chúng tôi vẫn đi bộ thăm phố cổ.'), ['Même si', 'Malgré', 'Bien que'], 1, L('+ noun → malgré.', '+ danh từ → malgré.')),
        text('w35d06-g-e4', 'grammar', 'purpose-concession', L('Complete: Même s’il ___ (faire) chaud, la grand-mère prépare un phở bien chaud !', 'Hoàn thành: Même s’il ___ (faire) chaud, la grand-mère prépare un phở bien chaud !'), ['fait'], L('même si + indicative.', 'même si + thức trình bày.'), { frame: 'Même s’il ___ chaud, la grand-mère prépare un phở bien chaud !' }),
        mcq('w35d06-g-e5', 'grammar', 'cause-consequence', L('Text to a friend: « Le tram était en panne, … j’ai couru ! »', 'Tin nhắn cho bạn: « Le tram était en panne, … j’ai couru ! »'), ['si bien que', 'du coup', 'en raison de'], 1, L('Informal → du coup.', 'Thân mật → du coup.')),
      ],
    },
    {
      id: 'w35d06-listen', type: 'listening', skill: 'listening', minutes: { 45: 9, 60: 12 }, outcomes: ['o-w35-skills'],
      title: L('Listening check: Saturday 26 June', 'Kiểm tra nghe: thứ bảy, ngày 26 tháng sáu'),
      steps: [
        { id: 'w35d06-l-d1', kind: 'dialogue', heading: L('Le premier sur le quai', 'Người đầu tiên trên sân ga'), context: L('8 h 40, Part-Dieu station, then Grenoble. The trip planned since April finally happens.', '8 giờ 40, ga Part-Dieu, rồi Grenoble. Chuyến đi được lên kế hoạch từ tháng tư cuối cùng cũng diễn ra.'), lines: [
          { sp: 'Linh', fr: 'Je n’y crois pas… Bastien est déjà sur le quai ! Avec des croissants pour tout le monde !', en: 'I don’t believe it… Bastien is already on the platform! With croissants for everyone!', vi: 'Không thể tin được… Bastien đã ở trên sân ga rồi! Với bánh sừng bò cho tất cả mọi người!' },
          { sp: 'Bastien', fr: 'Promis par écrit en mai, donc je suis là. Et je suis venu tôt pour que vous soyez fiers de moi… pour une fois !', en: 'Promised in writing in May, so here I am. And I came early so that you’d be proud of me… for once!', vi: 'Đã hứa bằng văn bản từ tháng năm, nên mình có mặt. Và mình đến sớm để mọi người tự hào về mình… một lần thôi!' },
          { sp: 'Omar', fr: 'Bonjour tout le monde ! Voici les cornes de gazelle de ma mère : amande et fleur d’oranger. Elle en a fait quarante, parce qu’elle dit qu’on ne va jamais chez quelqu’un les mains vides.', en: 'Morning, everyone! Here are my mother’s cornes de gazelle: almond and orange blossom. She made forty, because she says you never go to someone’s house empty-handed.', vi: 'Chào mọi người! Đây là bánh sừng linh dương của mẹ tôi: hạnh nhân và hoa cam. Mẹ làm bốn mươi cái, vì mẹ bảo không bao giờ đến nhà ai tay không.' },
          { sp: 'Minh', fr: '(à Grenoble, dans le téléphérique) Les bulles ! Malgré ma peur du vide, je regarde : les Alpes, l’Isère… c’est magnifique.', en: '(in Grenoble, in the cable car) The bubbles! Despite my fear of heights, I’m looking: the Alps, the Isère… it’s magnificent.', vi: '(ở Grenoble, trong cáp treo) Những quả bong bóng! Dù sợ độ cao, mình vẫn nhìn: dãy Alpes, sông Isère… đẹp tuyệt vời.' },
          { sp: 'La grand-mère de Bastien', fr: '(le soir) Mangez, mangez ! Le phở a cuit toute la nuit pour que le bouillon soit parfait. Et ces gâteaux d’Omar… Hanoï et Rabat sur la même table, à Grenoble. Voilà la France que j’aime.', en: '(in the evening) Eat, eat! The phở cooked all night so that the broth would be perfect. And Omar’s pastries… Hanoi and Rabat on the same table, in Grenoble. That’s the France I love.', vi: '(buổi tối) Ăn đi, ăn đi các cháu! Nồi phở đã ninh suốt đêm để nước dùng thật hoàn hảo. Còn những chiếc bánh của Omar… Hà Nội và Rabat trên cùng một bàn, ở Grenoble. Đó là nước Pháp mà bà yêu.' }],
          glossary: [['l’amande', L('almond', 'hạnh nhân')], ['la fleur d’oranger', L('orange blossom', 'hoa cam')], ['les mains vides', L('empty-handed', 'tay không')], ['la peur du vide', L('fear of heights', 'chứng sợ độ cao')], ['le bouillon', L('the broth', 'nước dùng')]] },
        mcq('w35d06-l-q1', 'listening', 'cause-consequence', L('Why is Bastien there first?', 'Vì sao Bastien đến đầu tiên?'), ['He slept at the station', 'The train was early', 'He promised in writing in May'], 2, L('Promis par écrit en mai, donc je suis là — the week-28 promise kept.', 'Đã hứa bằng văn bản từ tháng năm, nên có mặt — lời hứa tuần 28 được giữ.'), { optionsVi: ['Anh ngủ ở ga', 'Tàu đến sớm', 'Anh đã hứa bằng văn bản từ tháng năm'] }),
        mcq('w35d06-l-q2', 'listening', 'cause-consequence', L('Why did Omar’s mother make forty cornes de gazelle?', 'Vì sao mẹ Omar làm bốn mươi cái bánh sừng linh dương?'), ['You never visit someone empty-handed', 'She sells them', 'It is her birthday'], 0, L('on ne va jamais chez quelqu’un les mains vides — a rule shared by Moroccan and French manners.', 'không bao giờ đến nhà ai tay không — phép lịch sự chung của người Ma-rốc và người Pháp.'), { optionsVi: ['Không bao giờ đến nhà ai tay không', 'Bà bán bánh', 'Hôm đó là sinh nhật bà'] }),
        mcq('w35d06-l-q3', 'listening', 'purpose-concession', L('« Malgré ma peur du vide, je regarde » — Minh…', '« Malgré ma peur du vide, je regarde » — Minh…'), ['closes his eyes', 'looks, despite his fear', 'stays at the bottom'], 1, L('malgré + noun: the fear doesn’t stop him.', 'malgré + danh từ: nỗi sợ không cản được cậu.'), { optionsVi: ['nhắm mắt lại', 'vẫn nhìn, dù sợ', 'ở lại dưới chân núi'] }),
        mcq('w35d06-l-q4', 'listening', 'purpose-concession', L('Why did the phở cook all night?', 'Vì sao nồi phở ninh suốt đêm?'), ['So that the broth would be perfect', 'Because the oven was broken', 'Because Bastien was late'], 0, L('pour que le bouillon soit parfait.', 'để nước dùng thật hoàn hảo.'), { optionsVi: ['Để nước dùng hoàn hảo', 'Vì lò hỏng', 'Vì Bastien đến muộn'] }),
        dictation('w35d06-l-dict1', 'Malgré la chaleur, nous sommes montés jusqu’à la Bastille.', L('malgré + noun, a passé composé with être.', 'malgré + danh từ, passé composé với être.')),
      ],
    },
    {
      id: 'w35d06-read', type: 'reading', skill: 'reading', minutes: { 45: 8, 60: 10 }, outcomes: ['o-w35-skills'],
      title: L('Reading check: the leaflet from Grenoble station', 'Kiểm tra đọc: tờ rơi ở ga Grenoble'),
      steps: [
        { id: 'w35d06-r-text', kind: 'reading', heading: L('Grenoble, la capitale des Alpes', 'Grenoble, thủ phủ của dãy Alpes'), words: 114, origin: 'original',
          intro: L('Linh takes a leaflet at the tourist office near the station. Find the causes, consequences and concessions.', 'Linh lấy một tờ rơi ở văn phòng du lịch gần ga. Hãy tìm các nguyên nhân, hệ quả và nhượng bộ.'),
          paras: [
            'Comme elle est entourée de trois massifs — la Chartreuse, le Vercors et Belledonne — Grenoble est une vraie ville de montagne.',
            'Depuis 1934, un téléphérique monte de la ville jusqu’au fort de la Bastille. Ses cabines ont un surnom : « les bulles ».',
            'En 1968, Grenoble a accueilli les Jeux olympiques d’hiver. En 2022, elle était « capitale verte européenne », grâce à ses parcs, ses vélos et ses transports.',
            'À table, goûtez le gratin dauphinois : des pommes de terre, de la crème, de l’ail… mais pas de fromage, disent les puristes ! Et pour le dessert, la noix de Grenoble.',
            'Bien que la ville ne soit pas très grande, elle a donné un grand écrivain à la France : Stendhal, né ici en 1783.'],
          annotations: {
            'a-entoure': { fr: 'entouré / entourée de', en: 'surrounded by', vi: 'được bao quanh bởi', note: null },
            'a-puristes': { fr: 'les puristes', en: 'purists, sticklers for tradition', vi: 'những người khắt khe giữ truyền thống', note: null },
            'a-massif': { fr: 'le massif', en: 'mountain range, massif', vi: 'khối núi', note: null },
            'a-surnom': { fr: 'le surnom', en: 'nickname', vi: 'biệt danh', note: null },
            'a-accueillir': { fr: 'accueillir', en: 'to host, to welcome', vi: 'đón tiếp, đăng cai', note: null },
            'a-ail': { fr: 'l’ail', en: 'garlic', vi: 'tỏi', note: null },
            'a-noix': { fr: 'la noix', en: 'walnut', vi: 'quả óc chó', note: null } } },
        mcq('w35d06-r-q1', 'reading', 'cause-consequence', L('Why is Grenoble « une vraie ville de montagne »?', 'Vì sao Grenoble là « một thành phố núi thực thụ »?'), ['It is surrounded by three massifs', 'It hosted the Olympics', 'It has a fort'], 0, L('Comme elle est entourée de trois massifs…', 'Vì được bao quanh bởi ba khối núi…'), { optionsVi: ['Được bao quanh bởi ba khối núi', 'Đã đăng cai Thế vận hội', 'Có một pháo đài'] }),
        mcq('w35d06-r-q2', 'reading', 'environment', L('Thanks to what was Grenoble « capitale verte européenne » in 2022?', 'Nhờ đâu Grenoble là « thủ đô xanh châu Âu » năm 2022?'), ['Its cheese', 'Its cable car only', 'Its parks, bikes and transport'], 2, L('grâce à ses parcs, ses vélos et ses transports.', 'nhờ công viên, xe đạp và giao thông.'), { optionsVi: ['Phô mai', 'Chỉ nhờ cáp treo', 'Công viên, xe đạp và giao thông'] }),
        mcq('w35d06-r-q3', 'reading', 'environment', L('According to the purists, a real gratin dauphinois has…', 'Theo những người khắt khe, món gratin dauphinois đích thực có…'), ['cheese', 'no cheese', 'walnuts'], 1, L('pas de fromage, disent les puristes !', 'không có phô mai, những người khắt khe nói vậy!'), { optionsVi: ['phô mai', 'không có phô mai', 'quả óc chó'] }),
        mcq('w35d06-r-q4', 'reading', 'purpose-concession', L('« Bien que la ville ne soit pas très grande… » — soit is…', '« Bien que la ville ne soit pas très grande… » — soit là…'), ['subjonctif of être, after bien que', 'the future', 'an imperative'], 0, L('bien que + subjonctif.', 'bien que + subjonctif.'), { optionsVi: ['subjonctif của être, sau bien que', 'thì tương lai', 'thức mệnh lệnh'] }),
      ],
    },
    {
      id: 'w35d06-produce', type: 'production', skill: 'writing', minutes: { 45: 10, 60: 14 }, outcomes: ['o-w35-skills'],
      title: L('Writing and speaking check', 'Kiểm tra viết và nói'),
      steps: [
        { id: 'w35d06-w1', kind: 'write', skill: 'writing',
          prompt: L('A postcard from a French city you know or would love to visit (60–80 words): one cause, one consequence, one purpose, one concession — and one local speciality (a dish, a monument, a tradition).', 'Một tấm bưu thiếp từ một thành phố Pháp bạn biết hoặc muốn đến (60–80 từ): một nguyên nhân, một hệ quả, một mục đích, một nhượng bộ — và một đặc sản địa phương (món ăn, công trình, truyền thống).'),
          model: 'Chère Thu, je t’écris de Grenoble ! Comme la ville est entourée de montagnes, la vue est incroyable. Nous avons pris le téléphérique pour voir les Alpes, et Minh a regardé malgré sa peur du vide. Ce soir, le phở de la grand-mère de Bastien… donc je ne mange plus jusqu’à demain ! Même si la journée est courte, je n’oublierai jamais Grenoble. Bisous, Linh',
          hints: [{ re: "(?<![a-zà-ÿœ])(parce qu(e |[’'])|comme |puisqu(e |[’'])|car |grâce (à|au|aux)|à cause)", label: L('A cause.', 'Một nguyên nhân.'), miss: L('Add a cause: comme…, parce que…', 'Thêm nguyên nhân: comme…, parce que…') },
            { re: "(?<![a-zà-ÿœ])(donc|du coup|c[’']est pourquoi|si bien que)(?![a-zà-ÿœ])", label: L('A consequence.', 'Một hệ quả.'), miss: L('Add a consequence: donc…', 'Thêm hệ quả: donc…') },
            { re: "(?<![a-zà-ÿœ])(pour|afin de|afin qu(e |[’']))(?![a-zà-ÿœ])", label: L('A purpose.', 'Một mục đích.'), miss: L('Add a purpose: pour…', 'Thêm mục đích: pour…') },
            { re: "(?<![a-zà-ÿœ])(même si|même s[’']|malgré|bien qu(e |[’'])|pourtant|certes)", label: L('A concession.', 'Một nhượng bộ.'), miss: L('Add a concession: même si… / malgré…', 'Thêm nhượng bộ: même si… / malgré…') }],
          checklist: [L('Four links: cause, consequence, purpose, concession.', 'Bốn liên kết: nguyên nhân, hệ quả, mục đích, nhượng bộ.'), L('One real French speciality.', 'Một đặc sản Pháp có thật.'), L('60–80 words.', '60–80 từ.')] },
        { id: 'w35d06-s1', kind: 'speak', skill: 'speaking',
          prompt: L('Speaking check, oral-exam style: answer the examiner for about a minute — give your opinion, one reason, one concession.', 'Kiểm tra nói, kiểu thi nói: trả lời giám khảo khoảng một phút — nêu ý kiến, một lý do, một nhượng bộ.'),
          question: 'À votre avis, faut-il moins de voitures dans le centre des villes ?', reference: 'À mon avis, oui. Comme les voitures polluent beaucoup, l’air du centre-ville est souvent mauvais. Certes, des personnes ont besoin de leur voiture, par exemple pour le travail. Mais avec le tram, le métro et les vélos, comme à Lyon ou à Grenoble, on peut vivre sans voiture, si bien que la ville devient plus calme et plus belle.' },
        { id: 'w35d06-s2', kind: 'speak', skill: 'speaking', optional45: true,
          prompt: L('Tell a friend about a perfect day in a French city (real or dreamed): what you did and why.', 'Kể với một người bạn về một ngày hoàn hảo ở một thành phố Pháp (thật hoặc trong mơ): bạn đã làm gì và vì sao.'),
          question: 'Alors, ta journée parfaite en France ?', reference: 'Le matin, je suis allée au marché pour acheter des fruits de saison. Comme il faisait beau, on a mangé dehors, au bord de l’eau. Malgré la chaleur, on a marché tout l’après-midi, et le soir, on a dîné dans un petit restaurant lyonnais. Du coup, je ne mange plus jusqu’à demain !' },
      ],
    },
    {
      id: 'w35d06-check', type: 'consolidation', skill: 'review', minutes: { 45: 8, 60: 11 }, outcomes: ['o-w35-grammar', 'o-w35-skills'],
      title: L('Weekly check: 10 questions', 'Kiểm tra tuần: 10 câu hỏi'),
      steps: [
        info('w35d06-c-i1', L('Before you start', 'Trước khi bắt đầu'), [
          { t: 'p', text: L('Ten questions on cause, consequence, purpose and concession. This is a self-check to guide your revision — not a scored test, a certificate or a DELF result.', 'Mười câu hỏi về nguyên nhân, hệ quả, mục đích và nhượng bộ. Đây là bài tự kiểm tra để định hướng ôn tập — không phải bài thi có điểm, chứng chỉ hay kết quả DELF.') },
        ]),
        mcq('w35d06-c1', 'grammar', 'cause-consequence', L('1. Which answers « Pourquoi ? »', '1. Từ nào trả lời « Pourquoi ? »'), ['Comme…', 'Car…', 'Parce que…'], 2, L('Only parce que.', 'Chỉ parce que.')),
        mcq('w35d06-c2', 'grammar', 'cause-consequence', L('2. … tu connais Grenoble, tu fais le guide !', '2. … cậu biết Grenoble rồi, cậu làm hướng dẫn viên đi!'), ['Puisque', 'Malgré', 'Pour que'], 0, L('A reason we both know → puisque.', 'Lý do cả hai đều biết → puisque.')),
        mcq('w35d06-c3', 'grammar', 'cause-consequence', L('3. The SNCF says: « … d’un incident, le train a du retard. »', '3. SNCF nói: « … d’un incident, le train a du retard. »'), ['Grâce', 'En raison', 'Du coup'], 1, L('Neutral and official → en raison de.', 'Trung tính và chính thức → en raison de.')),
        mcq('w35d06-c4', 'grammar', 'cause-consequence', L('4. Which « so » is informal?', '4. « Vì thế » nào là thân mật?'), ['du coup', 'si bien que', 'c’est pourquoi'], 0, L('du coup — friends only.', 'du coup — chỉ với bạn bè.')),
        mcq('w35d06-c5', 'grammar', 'purpose-concession', L('5. Je fais du sport pour … en forme.', '5. Tôi chơi thể thao để … khỏe mạnh.'), ['être', 'que je sois', 'je suis'], 0, L('Same person → pour + infinitive.', 'Cùng chủ ngữ → pour + nguyên thể.')),
        mcq('w35d06-c6', 'grammar', 'purpose-concession', L('6. Je parle lentement pour que tu me … bien.', '6. Tôi nói chậm để bạn … rõ lời tôi.'), ['comprends', 'comprendre', 'comprennes'], 2, L('Someone else → pour que + subjonctif.', 'Người khác → pour que + subjonctif.')),
        mcq('w35d06-c7', 'grammar', 'purpose-concession', L('7. … la pluie, la fête de la musique continue.', '7. … trời mưa, lễ hội âm nhạc vẫn tiếp tục.'), ['Malgré', 'Bien que', 'Même si'], 0, L('+ noun → malgré.', '+ danh từ → malgré.')),
        mcq('w35d06-c8', 'grammar', 'purpose-concession', L('8. Bien que la tour Eiffel … vieille, tout le monde l’adore.', '8. Dù tháp Eiffel … cũ, ai cũng yêu nó.'), ['est', 'soit', 'sera'], 1, L('bien que + subjonctif.', 'bien que + subjonctif.')),
        mcq('w35d06-c9', 'vocabulary', 'environment', L('9. In 2022, UNESCO listed the craft of…', '9. Năm 2022, UNESCO ghi danh nghề làm…'), ['the croissant', 'the baguette', 'the crêpe'], 1, L('Le savoir-faire de la baguette — Marcel Roux’s pride.', 'Nghề làm bánh baguette — niềm tự hào của bác Marcel Roux.'), { optionsVi: ['bánh sừng bò', 'bánh baguette', 'bánh crêpe'] }),
        mcq('w35d06-c10', 'grammar', 'purpose-concession', L('10. The polite French way to disagree:', '10. Cách bất đồng lịch sự kiểu Pháp:'), ['Tu as tort.', 'C’est vrai que…, mais…', 'Non. C’est tout.'], 1, L('Concede, then counter — attack the idea, not the person.', 'Thừa nhận, rồi phản bác — phản bác ý tưởng, không phải con người.')),
      ],
    },
  ],
};

day.provenance.created = '2026-12-01';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-12-01', by: 'Claude (AI acting as French teacher) + automated QA', notes: "The Grenoble trip pays off canon exactly: Saturday 26 June, 9 h 15 train, Bastien first on the platform (his written May promise), Omar's mother's cornes de gazelle, the cable car, the grand phở in the evening. Culture checked: Bastille cable car since 1934 ('les bulles'), 1968 Winter Olympics, European Green Capital 2022, the three massifs, gratin dauphinois without cheese for purists, Stendhal born in Grenoble 1783. Fixed: puisse (untaught form) replaced by soyez; servir, attirer, visiteurs, rond, pique-niquer, bouchon removed; a contradiction between walking up and the cable car removed; Grenoble no longer called 'petite'. Answers rebalanced from 59%." };

module.exports = day;
