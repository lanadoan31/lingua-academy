// Week 43 · Day 3 — Reading: hypothesis without si — sans / avec / à ta place + noun → conditionnel; au cas où + conditionnel; en cas de (usually + futur); telling apart, while reading, the conditionnel of hypothesis and the conditionnel of caution. Texts: Mme Dubois's « Des nouvelles de Bretagne n° 5 » (Cancale: the oysters, the view of the Mont-Saint-Michel across the bay), the Petit Journal on Mei's Versailles talk, Thu's farewell message from Hanoi. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-huitre', fr: 'huître', pos: 'noun', gender: 'f', article: 'l’', plural: 'huîtres', ipa: 'ɥitʁ', en: 'oyster', vi: 'con hàu',
    ex: { fr: 'À Cancale, on mange les huîtres sur le port.', en: 'In Cancale, people eat oysters on the harbour.', vi: 'Ở Cancale, người ta ăn hàu ngay trên bến cảng.' }, note: L('The h is mute: l’huître, les‿huîtres [le.z‿ɥitʁ].', 'Chữ h câm: l’huître, les‿huîtres [le.z‿ɥitʁ].') },
  { id: 'v-brouillard', fr: 'brouillard', pos: 'noun', gender: 'm', article: 'le', plural: 'brouillards', ipa: 'bʁu.jaʁ', en: 'fog', vi: 'sương mù',
    ex: { fr: 'Ce matin, il y avait du brouillard sur la baie.', en: 'This morning there was fog over the bay.', vi: 'Sáng nay, có sương mù trên vịnh.' }, note: null },
  { id: 'v-echalote', fr: 'échalote', pos: 'noun', gender: 'f', article: 'l’', plural: 'échalotes', ipa: 'e.ʃa.lɔt', en: 'shallot', vi: 'hành tím',
    ex: { fr: 'On sert les huîtres avec du citron ou du vinaigre à l’échalote.', en: 'Oysters are served with lemon or shallot vinegar.', vi: 'Hàu được dùng với chanh hoặc giấm hành tím.' }, note: L('le vinaigre = vinegar.', 'le vinaigre = giấm.') },
  { id: 'v-jumelles-optique', fr: 'jumelles', pos: 'noun', gender: 'f', article: 'les', plural: 'jumelles', ipa: 'ʒy.mɛl', en: 'binoculars', vi: 'ống nhòm',
    ex: { fr: 'Avec des jumelles, on voit le Mont depuis Cancale.', en: 'With binoculars, you can see the Mont from Cancale.', vi: 'Với ống nhòm, có thể thấy núi Mont từ Cancale.' }, note: L('Always plural in this sense: des jumelles. You met jumeaux / jumelles (twins) in week 5 — same word!', 'Luôn ở số nhiều với nghĩa này: des jumelles. Bạn đã gặp jumeaux / jumelles (sinh đôi) ở tuần 5 — cùng một từ!') },
  { id: 'v-au-cas-ou', fr: 'au cas où', pos: 'conjunction', ipa: 'o ka u', en: 'in case', vi: 'phòng khi',
    ex: { fr: 'Prends un parapluie, au cas où il pleuvrait.', en: 'Take an umbrella, in case it rains.', vi: 'Mang ô theo phòng khi trời mưa.' }, note: L('Followed by the conditionnel (not the subjunctive): au cas où il pleuvrait.', 'Theo sau là conditionnel (không phải subjonctif): au cas où il pleuvrait.') },
  { id: 'v-coucher-soleil', fr: 'coucher de soleil', pos: 'noun', gender: 'm', article: 'le', plural: 'couchers de soleil', ipa: 'ku.ʃe də sɔ.lɛj', en: 'sunset', vi: 'hoàng hôn',
    ex: { fr: 'Le coucher de soleil sur la baie est magnifique.', en: 'The sunset over the bay is magnificent.', vi: 'Hoàng hôn trên vịnh thật tuyệt đẹp.' }, note: L('From se coucher (to go to bed, to set).', 'Từ se coucher (đi ngủ, lặn).') },
];

const day = {
  ...meta(43, 3, 'b2', L('« Sans le brouillard… » — hypotheses in what you read', '« Sans le brouillard… » — giả định trong bài đọc')),
  prerequisites: ['fr-b2-w43-d02'],
  outcomes: [
    { id: 'o-hyp-sans-si', ...L('Express and understand a hypothesis without si: sans / avec / à ta place + noun → conditionnel; au cas où + conditionnel; en cas de + noun.', 'Diễn đạt và hiểu giả định không dùng si: sans / avec / à ta place + danh từ → conditionnel; au cas où + conditionnel; en cas de + danh từ.') },
    { id: 'o-read-cond', ...L('While reading, tell the conditionnel of hypothesis from the conditionnel of caution (unconfirmed information).', 'Khi đọc, phân biệt conditionnel giả định với conditionnel thận trọng (thông tin chưa xác nhận).') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w43d03-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 5, 60: 7 }, outcomes: ['o-hyp-sans-si'],
      title: L('New words: a bay, a fog, an oyster', 'Từ mới: vịnh, sương mù, con hàu'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w43d03-v-match', 'vocabulary', 'culture', L('Match each word with its meaning.', 'Nối mỗi từ với nghĩa của nó.'),
          [['l’huître', L('oyster', 'con hàu')], ['le brouillard', L('fog', 'sương mù')], ['l’échalote', L('shallot', 'hành tím')], ['les jumelles', L('binoculars', 'ống nhòm')],
           ['au cas où', L('in case', 'phòng khi')], ['le coucher de soleil', L('sunset', 'hoàng hôn')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w43d03-v-e1', 'vocabulary', 'culture', L('« Des jumelles » can mean…', '« Des jumelles » có thể nghĩa là…'), ['only twin sisters', 'only binoculars', 'twin sisters, or binoculars'], 2, L('Same word, two meanings: context decides.', 'Cùng một từ, hai nghĩa: ngữ cảnh quyết định.'), { optionsVi: ['chỉ chị em sinh đôi', 'chỉ ống nhòm', 'chị em sinh đôi, hoặc ống nhòm'] }),
      ],
    },
    {
      id: 'w43d03-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 8, 60: 10 }, outcomes: ['o-hyp-sans-si', 'o-read-cond'],
      title: L('Grammar: hypotheses without si', 'Ngữ pháp: giả định không dùng si'),
      grammarTopic: { id: 'g-hyp-sans-si', level: 'b2', title: L('Hypothesis without si: sans / avec / à ta place + noun → conditionnel; au cas où + conditionnel; en cas de (usually + futur); two conditionnels in a text', 'Giả định không dùng si: sans / avec / à ta place + danh từ → conditionnel; au cas où + conditionnel; en cas de (thường + futur); hai loại conditionnel trong văn bản') },
      steps: [
        info('w43d03-g-i1', L('A noun can do the work of a si clause', 'Một danh từ có thể thay cho mệnh đề si'), [
          { t: 'table', head: [L('Without si', 'Không có si'), L('= with si', '= với si')], rows: [
            ['Sans le brouillard, j’aurais vu le Mont.', 'S’il n’y avait pas eu de brouillard, j’aurais vu le Mont.'],
            ['Avec des jumelles, je l’aurais vu.', 'Si j’avais eu des jumelles, je l’aurais vu.'],
            ['À ta place, je mangerais des huîtres.', 'Si j’étais toi, je mangerais des huîtres.'],
            ['En cas de pluie, la visite sera annulée.', 'S’il pleut, la visite sera annulée.']] },
          { t: 'p', text: L('en cas de usually announces a real possibility (+ futur or présent); the conditionnel appears only if you present the case as unlikely. au cas où (in case) is followed by the conditionnel: « Prends des jumelles, au cas où le brouillard partirait. » — not the subjunctive, not the indicative.', 'en cas de thường nêu một khả năng có thật (+ futur hoặc hiện tại); chỉ dùng conditionnel khi bạn coi trường hợp đó là khó xảy ra. au cas où (phòng khi) đi với conditionnel: « Prends des jumelles, au cas où le brouillard partirait. » — không phải subjonctif, không phải trần thuật.') },
          { t: 'p', text: L('Reading tip: a conditionnel in a text does one of two jobs. If there is a condition (si, sans, avec, à ma place), it imagines. If there is a source (selon, d’après, on dit que), it reports without vouching: « Selon la bibliothécaire, soixante personnes seraient venues. »', 'Mẹo khi đọc: conditionnel trong văn bản làm một trong hai việc. Nếu có điều kiện (si, sans, avec, à ma place), nó tưởng tượng. Nếu có nguồn (selon, d’après, on dit que), nó thuật lại mà không đảm bảo: « Selon la bibliothécaire, soixante personnes seraient venues. »') },
          { t: 'mistakes', rows: [
            ['Au cas où il pleuve, prends un parapluie.', 'Au cas où il pleuvrait, prends un parapluie.', L('au cas où + conditionnel.', 'au cas où + conditionnel.')],
            ['Sans le brouillard, j’ai vu le Mont.', 'Sans le brouillard, j’aurais vu le Mont.', L('sans + noun = a hidden condition → conditionnel.', 'sans + danh từ = điều kiện ẩn → conditionnel.')]] },
        ]),
        mcq('w43d03-g-e1', 'grammar', 'si-clauses', L('« Sans ton aide, je … jamais fini mon exposé. »', '« Sans ton aide, je … jamais fini mon exposé. » (Không có cậu giúp, mình đã chẳng bao giờ xong bài nói.)'), ['n’ai', 'n’avais', 'n’aurais'], 2, L('sans + noun → conditionnel passé: je n’aurais jamais fini.', 'sans + danh từ → conditionnel quá khứ: je n’aurais jamais fini.')),
        mcq('w43d03-g-e2', 'grammar', 'si-clauses', L('« À ta place, je … le train : la route est longue. » (prendre)', '« À ta place, je … le train : la route est longue. » (prendre) (Ở vị trí cậu, mình sẽ đi tàu: đường dài lắm.)'), ['prends', 'prendrais', 'prendrai'], 1, L('à ta place = si j’étais toi → conditionnel présent.', 'à ta place = si j’étais toi → conditionnel hiện tại.')),
        text('w43d03-g-e3', 'grammar', 'conditionnel', L('Complete with pleuvoir: « Prends ton parapluie, au cas où il ___. »', 'Hoàn thành với pleuvoir: « Prends ton parapluie, au cas où il ___. » (Mang ô theo phòng khi trời mưa.)'), ['pleuvrait'], L('au cas où + conditionnel: il pleuvrait.', 'au cas où + conditionnel: il pleuvrait.'), { frame: 'Prends ton parapluie, au cas où il ___.' }),
        mcq('w43d03-g-e4', 'grammar', 'conditionnel', L('« Selon le guide, le phare serait fermé. » This conditionnel…', '« Selon le guide, le phare serait fermé. » Conditionnel này…'), ['imagines a hypothesis', 'reports without vouching', 'gives an order'], 1, L('A source (selon) → caution. (le phare = the lighthouse)', 'Có nguồn (selon) → thận trọng. (le phare = ngọn hải đăng)'), { optionsVi: ['tưởng tượng một giả định', 'thuật lại không đảm bảo', 'ra lệnh'] }),
        order('w43d03-g-e5', 'grammar', 'si-clauses', L('Put in order: “With binoculars, I would have seen the Mont.”', 'Sắp xếp: “Nếu có ống nhòm, tôi đã thấy được núi Mont rồi.”'),
          ['Avec des jumelles,', 'j’aurais vu', 'le Mont.'], L('avec + noun → conditionnel passé.', 'avec + danh từ → conditionnel quá khứ.'), ['le Mont.', 'Avec des jumelles,', 'j’aurais vu']),
      ],
    },
    {
      id: 'w43d03-read', type: 'reading', skill: 'reading', minutes: { 45: 20, 60: 27 }, outcomes: ['o-hyp-sans-si', 'o-read-cond'],
      title: L('Reading: oysters and fog, a queen’s hamlet, a goodbye to Hanoi', 'Đọc: hàu và sương mù, ngôi làng của hoàng hậu, lời tạm biệt Hà Nội'),
      steps: [
        { id: 'w43d03-r-text1', kind: 'reading', heading: L('Le blog de la classe — « Des nouvelles de Bretagne n° 5 : Cancale »', 'Blog của lớp — « Tin từ Bretagne số 5: Cancale »'), words: 160, origin: 'original',
          intro: L('Wednesday 18 August. Mme Dubois writes from Cancale, a small port on the bay of the Mont-Saint-Michel.', 'Thứ tư, ngày 18 tháng tám. Cô Dubois viết từ Cancale, một cảng nhỏ bên vịnh Mont-Saint-Michel.'),
          paras: [
            'Chers amis,',
            'Je suis à Cancale, la ville des huîtres. Sur le port, des marchands vendent les huîtres de la baie, et on les mange tout de suite, sur les {{marches|a-marches}} du port, avec du citron ou du vinaigre à l’échalote. Autrefois, la règle était simple : on mangeait des huîtres seulement pendant les mois en « r », de septembre à avril. Aujourd’hui, on en trouve presque toute l’année.',
            'Mais je vous écris surtout pour Minh. Depuis la {{pointe|a-pointe}} de Cancale, on voit le Mont-Saint-Michel, de l’autre côté de la baie. Enfin… on le voit quand il fait beau ! Ce matin, il y avait du brouillard. Sans ce brouillard, j’aurais pris une belle photo pour votre exposé, Minh. Avec des jumelles, je l’aurais peut-être vu. J’y retournerai demain soir, au cas où le ciel serait dégagé au coucher du soleil.',
            'Mardi prochain, je penserai à vous à 16 h. Bon courage pour le Mont !',
            'Cô Dubois'],
          annotations: {
            'a-marches': { fr: 'une marche', en: 'a step (of a staircase)', vi: 'bậc thềm, bậc thang', note: null },
            'a-pointe': { fr: 'une pointe', en: 'a point, a headland (land going into the sea)', vi: 'mũi đất', note: null } } },
        mcq('w43d03-r-q1', 'reading', 'culture', L('How do people eat oysters on the harbour in Cancale, according to Mme Dubois?', 'Theo cô Dubois, người ta ăn hàu trên bến cảng Cancale thế nào?'), ['Cooked, with cheese', 'At once, on the harbour steps, with lemon or shallot vinegar', 'Only in restaurants'], 1, L('on les mange tout de suite, sur les marches du port, avec du citron ou du vinaigre à l’échalote.', 'người ta ăn ngay, trên bậc thềm của cảng, với chanh hoặc giấm hành tím.'), { optionsVi: ['Nấu chín, với phô mai', 'Ngay lập tức, trên bậc thềm của cảng, với chanh hoặc giấm hành tím', 'Chỉ trong nhà hàng'] }),
        mcq('w43d03-r-q2', 'reading', 'culture', L('What was the old rule about the months with an « r » ?', 'Quy tắc cũ về những tháng có chữ « r » là gì?'), ['Eat oysters only from September to April', 'Never eat oysters in winter', 'Eat oysters only in August'], 0, L('les mois en « r », de septembre à avril — today, almost all year.', 'những tháng có chữ « r », từ tháng chín đến tháng tư — ngày nay gần như quanh năm.'), { optionsVi: ['Chỉ ăn hàu từ tháng chín đến tháng tư', 'Không bao giờ ăn hàu vào mùa đông', 'Chỉ ăn hàu vào tháng tám'] }),
        mcq('w43d03-r-q3', 'reading', 'si-clauses', L('« Sans ce brouillard, j’aurais pris une belle photo. » Did she take the photo?', '« Sans ce brouillard, j’aurais pris une belle photo. » Cô có chụp được ảnh không?'), ['Yes', 'No — the fog was there', 'We don’t know'], 1, L('sans + noun = a condition that was not met: no photo.', 'sans + danh từ = một điều kiện không xảy ra: không có ảnh.'), { optionsVi: ['Có', 'Không — vì có sương mù', 'Không biết'] }),
        mcq('w43d03-r-q4', 'reading', 'conditionnel', L('« J’y retournerai demain soir, au cas où le ciel serait dégagé au coucher du soleil. » What is her plan?', '« J’y retournerai demain soir, au cas où le ciel serait dégagé au coucher du soleil. » Kế hoạch của cô là gì?'), ['To go back tomorrow evening in case the sky is clear at sunset', 'To leave Cancale', 'To stay at home if it rains'], 0, L('au cas où + conditionnel = in case.', 'au cas où + conditionnel = phòng khi.'), { optionsVi: ['Quay lại vào tối mai phòng khi trời quang lúc hoàng hôn', 'Rời Cancale', 'Ở nhà nếu trời mưa'] }),
        mcq('w43d03-r-q5', 'reading', 'culture', L('What can you see from the pointe de Cancale on a clear day?', 'Từ mũi Cancale, vào ngày trời quang, có thể thấy gì?'), ['The Eiffel Tower', 'The Mont-Saint-Michel, across the bay', 'Versailles'], 1, L('on voit le Mont-Saint-Michel, de l’autre côté de la baie.', 'thấy Mont-Saint-Michel, ở phía bên kia vịnh.'), { optionsVi: ['Tháp Eiffel', 'Mont-Saint-Michel, ở bên kia vịnh', 'Versailles'] }),
        { id: 'w43d03-r-text2', kind: 'reading', heading: L('Le Petit Journal — « Versailles, côté hameau »', 'Le Petit Journal — « Versailles, phía ngôi làng »'), words: 88, origin: 'original',
          intro: L('The neighbourhood paper, Wednesday 18 August.', 'Tờ báo của khu phố, thứ tư ngày 18 tháng tám.'),
          paras: [
            'Deuxième succès pour la série « Cinq minutes pour un joyau ». Selon la bibliothécaire, plus de soixante personnes seraient venues mardi écouter Mei présenter Versailles. L’étudiante n’a pas choisi la galerie des Glaces, mais le Hameau de la Reine, le petit village que Marie-Antoinette avait fait construire pour fuir la cour.',
            'Un boulanger à la retraite a fait rire la salle : « Une brioche, c’est plus cher que le pain ! » Sans cette remarque, le public aurait moins ri.',
            'Mardi 24 août, à 16 h : le Mont-Saint-Michel, présenté par Minh.'],
          annotations: {} },
        mcq('w43d03-r-q6', 'reading', 'conditionnel', L('« Plus de soixante personnes seraient venues. » Why the conditionnel?', '« Plus de soixante personnes seraient venues. » Vì sao dùng conditionnel?'), ['The journalist imagines it', 'The number comes from the librarian: not checked by the journalist', 'It is the future'], 1, L('Selon la bibliothécaire → conditionnel of caution.', 'Selon la bibliothécaire → conditionnel thận trọng.'), { optionsVi: ['Nhà báo tưởng tượng ra', 'Con số do cô thủ thư đưa ra: nhà báo chưa kiểm chứng', 'Đó là thì tương lai'] }),
        mcq('w43d03-r-q7', 'reading', 'si-clauses', L('« Sans cette remarque, le public aurait moins ri. » This conditionnel…', '« Sans cette remarque, le public aurait moins ri. » Conditionnel này…'), ['reports a rumour', 'imagines what would have happened without Marcel’s remark', 'is a mistake'], 1, L('sans + noun = hypothesis.', 'sans + danh từ = giả định.'), { optionsVi: ['thuật lại một tin đồn', 'tưởng tượng điều gì lẽ ra xảy ra nếu không có lời nhận xét của Marcel', 'là một lỗi'] }),
        { id: 'w43d03-r-text3', kind: 'reading', heading: L('A message from Hanoi', 'Một tin nhắn từ Hà Nội'), words: 82, origin: 'original',
          intro: L('Wednesday 18 August, 22 h in Hanoi (17 h in Lyon). Thu writes to Linh two days before flying back to Paris.', 'Thứ tư, ngày 18 tháng tám, 22 giờ ở Hà Nội (17 giờ ở Lyon). Thu nhắn cho Linh hai ngày trước khi bay về Paris.'),
          paras: [
            'Linh, je pars vendredi. Si j’avais eu une semaine de plus, j’aurais appris à faire le phở avec Grand-mère. Elle m’a donné la recette… mais sans elle à côté de moi, je ne réussirais jamais le bouillon ! Hier soir, elle m’a demandé : « Et à Paris, il y a de bons phở ? » Je lui ai répondu : « Oui, mais pas les tiens. » Elle a ri. À ta place, je l’appellerais dimanche avec Bastien : elle adore vos appels. Bisous, Thu'],
          annotations: {} },
        mcq('w43d03-r-q8', 'reading', 'si-clauses', L('What would Thu have done with one more week?', 'Nếu có thêm một tuần, Thu đã làm gì?'), ['Visited Lyon', 'Learnt to make phở with Grandmother', 'Gone to Brittany'], 1, L('Si j’avais eu une semaine de plus, j’aurais appris à faire le phở avec Grand-mère.', 'Nếu có thêm một tuần, chị đã học nấu phở với Bà.'), { optionsVi: ['Đến thăm Lyon', 'Học nấu phở với Bà', 'Đi Bretagne'] }),
        mcq('w43d03-r-q9', 'reading', 'si-clauses', L('« À ta place, je l’appellerais dimanche. » Thu…', '« À ta place, je l’appellerais dimanche. » Thu…'), ['gives Linh advice', 'tells a rumour', 'describes the past'], 0, L('à ta place + conditionnel = advice.', 'à ta place + conditionnel = lời khuyên.'), { optionsVi: ['khuyên Linh', 'kể một tin đồn', 'mô tả quá khứ'] }),
      ],
    },
    {
      id: 'w43d03-produce', type: 'production', skill: 'writing', minutes: { 45: 7, 60: 9 }, outcomes: ['o-hyp-sans-si'],
      title: L('Writing: a missed view', 'Viết: một cảnh đẹp đã bỏ lỡ'),
      steps: [
        { id: 'w43d03-w1', kind: 'write', skill: 'writing',
          prompt: L('Like Mme Dubois, write a short message (60–90 words) about a place you visited where something went wrong (weather, time, a closed door…). Use one hypothesis without si (sans / avec + noun → conditionnel passé), one piece of advice with à ta place / à votre place, and au cas où + conditionnel.', 'Giống cô Dubois, viết một tin nhắn ngắn (60–90 từ) về một nơi bạn đã đến mà có trục trặc (thời tiết, giờ giấc, cửa đóng…). Dùng một giả định không có si (sans / avec + danh từ → conditionnel quá khứ), một lời khuyên với à ta place / à votre place, và au cas où + conditionnel.'),
          model: 'L’été dernier, je suis allée voir le Mont-Saint-Michel depuis la plage de Genêts. Il pleuvait, et je n’avais pas de parapluie. Sans cette pluie, j’aurais marché dans la baie avec un guide. Avec un bon manteau, je serais restée plus longtemps ! À ta place, je regarderais la météo et les heures des marées avant de partir. Et je prendrais un parapluie, au cas où le ciel changerait.',
          hints: [{ re: "(?<![a-zà-ÿœ])(sans|avec) [^.!?]*(aurais|aurait|aurions|auriez|auraient|serais|serait|serions|seriez|seraient) [a-zà-ÿœ]+", label: L('A hypothesis without si.', 'Một giả định không có si.'), miss: L('Use sans / avec + noun → conditionnel passé.', 'Dùng sans / avec + danh từ → conditionnel quá khứ.') },
            { re: "(?<![a-zà-ÿœ])à (ta|votre) place", label: L('Advice.', 'Một lời khuyên.'), miss: L('Give advice with à ta place / à votre place + conditionnel.', 'Khuyên với à ta place / à votre place + conditionnel.') },
            { re: "(?<![a-zà-ÿœ])au cas où [^.!?]*(rais|rait|rions|riez|raient)(?![a-zà-ÿœ])", label: L('au cas où + conditionnel.', 'au cas où + conditionnel.'), miss: L('Add au cas où + conditionnel.', 'Thêm au cas où + conditionnel.') }],
          checklist: [L('au cas où + conditionnel, never the subjunctive.', 'au cas où + conditionnel, không bao giờ subjonctif.'), L('60–90 words.', '60–90 từ.')] },
      ],
    },
    {
      id: 'w43d03-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 5, 60: 7 }, outcomes: ['o-hyp-sans-si', 'o-read-cond'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        mcq('w43d03-c1', 'grammar', 'si-clauses', L('« En cas de brouillard, le bateau … pas. » (partir)', '« En cas de brouillard, le bateau … pas. » (partir) (Trong trường hợp có sương mù, tàu sẽ không khởi hành.)'), ['ne partira', 'ne parte', 'n’est parti'], 0, L('en cas de + noun usually announces a real possibility → futur: ne partira pas. (ne partirait is possible only if you present the case as unlikely.)', 'en cas de + danh từ thường nêu một khả năng có thật → futur: ne partira pas. (ne partirait chỉ dùng khi bạn coi trường hợp đó là khó xảy ra.)')),
        mcq('w43d03-c2', 'reading', 'conditionnel', L('« D’après Thu, le phở de Paris serait moins bon. » This is…', '« D’après Thu, le phở de Paris serait moins bon. » Đây là…'), ['Thu’s opinion, reported without vouching for it', 'a fact', 'a hypothesis with si'], 0, L('d’après + conditionnel = reported, not guaranteed.', 'd’après + conditionnel = thuật lại, không đảm bảo.'), { optionsVi: ['ý kiến của Thu, được thuật lại không đảm bảo', 'một sự thật', 'một giả định với si'] }),
        mcq('w43d03-c3', 'vocabulary', 'culture', L('Cancale, in Brittany, is famous for…', 'Cancale, ở Bretagne, nổi tiếng với…'), ['its oysters', 'its castle', 'its cheese'], 0, L('la ville des huîtres, on the bay of the Mont-Saint-Michel.', 'thành phố của hàu, bên vịnh Mont-Saint-Michel.'), { optionsVi: ['hàu', 'lâu đài', 'phô mai'] }),
        text('w43d03-c4', 'grammar', 'conditionnel', L('Complete: « Prends des jumelles, au cas où le brouillard ___. » (partir)', 'Hoàn thành: « Prends des jumelles, au cas où le brouillard ___. » (partir) (Mang ống nhòm theo phòng khi sương mù tan.)'), ['partirait'], L('au cas où + conditionnel.', 'au cas où + conditionnel.'), { frame: 'Prends des jumelles, au cas où le brouillard ___.' }),
      ],
    },
  ],
};

day.provenance.created = '2026-12-02';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-12-02', by: 'Claude (AI acting as French teacher) + automated QA', notes: "Hypothesis without si (sans / avec / à ta place + noun → conditionnel; au cas où + conditionnel) and the two conditionnels in a text. Texts: Mme Dubois's « Des nouvelles de Bretagne n° 5 » (Cancale oysters, the months with an r, the Mont seen across the bay), the Petit Journal on Mei's talk, Thu's farewell message from Hanoi. Review: **a false rule — en cas de usually takes the futur/présent**, the conditionnel only for an unlikely case — table, objective and explanation corrected; a Vietnamese prompt stated a fact instead of a hypothesis; a backshift (« on disait qu'il fallait ») rewritten; an odd collocation (coucher de soleil clair) rewritten; a Mme Petit cameo with backshift removed; assis, apercevoir, rappeler, cacher (untaught) replaced; marches, pointe glossed." };

module.exports = day;
