// Week 36 · Day 2 — Listening and pronunciation: hearing the passive (est ouvert / a ouvert, a été, audible feminine participles) at the Institut Lumière. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-invention', fr: 'invention', pos: 'noun', gender: 'f', article: 'l’', plural: 'inventions', ipa: 'ɛ̃.vɑ̃.sjɔ̃', en: 'invention', vi: 'phát minh',
    ex: { fr: 'Le cinématographe est une invention lyonnaise.', en: 'The cinématographe is a Lyon invention.', vi: 'Máy chiếu bóng cinématographe là một phát minh của Lyon.' }, note: L('From inventer (week 14).', 'Từ inventer (tuần 14).') },
  { id: 'v-inventeur', fr: 'inventeur / inventrice', pos: 'noun', gender: 'm', article: 'l’', plural: 'inventeurs / inventrices', ipa: 'ɛ̃.vɑ̃.tœʁ / ɛ̃.vɑ̃.tʁis', en: 'inventor', vi: 'nhà phát minh',
    ex: { fr: 'Les frères Lumière sont les inventeurs du cinématographe.', en: 'The Lumière brothers are the inventors of the cinématographe.', vi: 'Anh em nhà Lumière là những người phát minh ra máy cinématographe.' }, note: L('Like acteur / actrice: -teur → -trice.', 'Giống acteur / actrice: -teur → -trice.') },
  { id: 'v-camera', fr: 'caméra', pos: 'noun', gender: 'f', article: 'la', plural: 'caméras', ipa: 'ka.me.ʁa', en: 'film camera, video camera', vi: 'máy quay phim',
    ex: { fr: 'Le cinématographe était une caméra et aussi une machine pour projeter les films.', en: 'The cinématographe was a camera and also a machine to project the films.', vi: 'Máy cinématographe vừa là máy quay vừa là máy để chiếu phim.' }, note: L('A camera for photos is un appareil photo; la caméra films.', 'Máy chụp ảnh là un appareil photo; la caméra dùng để quay phim.') },
  { id: 'v-muet', fr: 'muet / muette', pos: 'adjective', ipa: 'mɥɛ / mɥɛt', en: 'silent (film); mute', vi: 'câm (phim câm)',
    ex: { fr: 'Les premiers films étaient muets et en noir et blanc.', en: 'The first films were silent and in black and white.', vi: 'Những bộ phim đầu tiên là phim câm và đen trắng.' }, note: L('un film muet = a silent film.', 'un film muet = một bộ phim câm.') },
  { id: 'v-spectateur', fr: 'spectateur / spectatrice', pos: 'noun', gender: 'm', article: 'le', plural: 'spectateurs / spectatrices', ipa: 'spɛk.ta.tœʁ / spɛk.ta.tʁis', en: 'spectator, member of the audience', vi: 'khán giả',
    ex: { fr: 'Devant les premiers films, les spectateurs ont eu peur d’un train sur l’écran — c’est la légende.', en: 'In front of the first films, the audience was afraid of a train on the screen — so the legend says.', vi: 'Trước những bộ phim đầu tiên, khán giả sợ một đoàn tàu trên màn ảnh — truyền thuyết kể vậy.' }, note: null },
  { id: 'v-tourner-film', fr: 'tourner (un film)', pos: 'verb', ipa: 'tuʁ.ne', en: 'to shoot (a film)', vi: 'quay (phim)',
    ex: { fr: 'Le premier film a été tourné à Lyon, devant l’usine.', en: 'The first film was shot in Lyon, in front of the factory.', vi: 'Bộ phim đầu tiên được quay ở Lyon, trước nhà máy.' }, note: L('A new meaning of tourner (to turn, week 9).', 'Một nghĩa mới của tourner (rẽ, quay, tuần 9).') },
  { id: 'v-projeter', fr: 'projeter', pos: 'verb', ipa: 'pʁɔʃ.te', en: 'to project, to screen (a film)', vi: 'chiếu (phim)',
    ex: { fr: 'Les vieux films sont projetés toutes les heures.', en: 'The old films are screened every hour.', vi: 'Những bộ phim cũ được chiếu mỗi giờ.' }, note: L('Like appeler: je projette, nous projetons.', 'Giống appeler: je projette, nous projetons.') },
];

const day = {
  ...meta(36, 2, 'b1', L('Hearing the passive at the Institut Lumière', 'Nghe thể bị động ở Viện Lumière')),
  prerequisites: ['fr-b1-w36-d01'],
  outcomes: [
    { id: 'o-hear-passive', ...L('Hear the difference between est ouvert and a ouvert, and catch a été.', 'Nghe ra sự khác nhau giữa est ouvert và a ouvert, và nhận ra a été.') },
    { id: 'o-hear-agreement', ...L('Hear feminine participles that end in a pronounced consonant (écrite, ouverte, construite).', 'Nghe ra những phân từ giống cái có phụ âm cuối được phát âm (écrite, ouverte, construite).') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w36d02-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 5, 60: 7 }, outcomes: ['o-hear-passive'],
      title: L('New words: the cinema is born', 'Từ mới: điện ảnh ra đời'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w36d02-v-match', 'vocabulary', 'technology', L('Match each word with its meaning.', 'Nối mỗi từ với nghĩa của nó.'),
          [['l’invention', L('invention', 'phát minh')], ['l’inventeur', L('inventor', 'nhà phát minh')], ['la caméra', L('film camera', 'máy quay phim')],
           ['muet', L('silent', 'câm')], ['le spectateur', L('member of the audience', 'khán giả')], ['tourner un film', L('to shoot a film', 'quay phim')], ['projeter', L('to screen', 'chiếu')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w36d02-v-e1', 'vocabulary', 'technology', L('Un film sans paroles et sans musique est un film…', 'Một bộ phim không lời và không nhạc là phim…'), ['muet', 'tourné', 'projeté'], 0, L('un film muet.', 'un film muet — phim câm.'), { optionsVi: ['câm', 'được quay', 'được chiếu'] }),
      ],
    },
    {
      id: 'w36d02-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 6, 60: 8 }, outcomes: ['o-hear-passive', 'o-hear-agreement'],
      title: L('Grammar by ear: est or a? été?', 'Ngữ pháp bằng tai: est hay a? été?'),
      grammarTopic: { id: 'g-passive-hear', level: 'b1', title: L('Hearing the passive: est + participle vs a + participle; a été; audible feminine participles', 'Nghe thể bị động: est + phân từ và a + phân từ; a été; phân từ giống cái nghe được') },
      steps: [
        info('w36d02-g-i1', L('One small vowel changes everything', 'Một nguyên âm nhỏ thay đổi tất cả'), [
          { t: 'table', head: [L('You hear', 'Bạn nghe'), L('It is', 'Đó là'), L('Meaning', 'Nghĩa')], rows: [
            ['il est ouvert [i.lɛ.tu.vɛʁ]', L('passive or state', 'bị động hoặc trạng thái'), L('it is open / it is opened', 'nó đang mở / nó được mở')],
            ['il a ouvert [i.la.u.vɛʁ]', L('active, passé composé', 'chủ động, passé composé'), L('he opened (something)', 'anh ấy đã mở (cái gì đó)')],
            ['il a été ouvert [i.la.e.te.u.vɛʁ]', L('passive, passé composé', 'bị động, passé composé'), L('it was opened', 'nó đã được mở')]] },
          { t: 'p', text: L('Listen for three things. 1) [ɛ] est or [a] a. 2) The liaison: est‿ouvert [ɛ.tu], sont‿ouverts [sɔ̃.tu] — the t wakes up. 3) The three vowels of a été [a.e.te]. Then the ending: écrit [e.kʁi] / écrite [e.kʁit], ouvert / ouverte, construit / construite, fait / faite, pris / prise — when you hear the final consonant, the subject is feminine. With -é participles (inventé / inventée) you hear nothing: look at the subject.', 'Hãy nghe ba điều. 1) [ɛ] est hay [a] a. 2) Nối âm: est‿ouvert [ɛ.tu], sont‿ouverts [sɔ̃.tu] — chữ t thức dậy. 3) Ba nguyên âm của a été [a.e.te]. Sau đó nghe đuôi: écrit [e.kʁi] / écrite [e.kʁit], ouvert / ouverte, construit / construite, fait / faite, pris / prise — khi nghe thấy phụ âm cuối, chủ ngữ là giống cái. Với phân từ -é (inventé / inventée) thì không nghe ra gì: hãy nhìn chủ ngữ.') },
        ]),
        mcq('w36d02-g-e1', 'grammar', 'passive', L('« Le musée est ouvert. » means…', '« Le musée est ouvert. » nghĩa là…'), ['the museum is open', 'he opened the museum', 'the museum opened something'], 0, L('est + participle: a state (or a passive).', 'est + phân từ: trạng thái (hoặc bị động).'), { optionsVi: ['bảo tàng đang mở cửa', 'anh ấy đã mở bảo tàng', 'bảo tàng đã mở cái gì đó'] }),
        mcq('w36d02-g-e2', 'grammar', 'passive', L('« La lettre a été écrite par Hugo. » — what do you hear at the end of écrite?', '« La lettre a été écrite par Hugo. » — bạn nghe gì ở cuối écrite?'), ['nothing: [e.kʁi]', 'a [t]: [e.kʁit]', 'an [s]'], 1, L('Feminine → the t is pronounced.', 'Giống cái → chữ t được phát âm.'), { optionsVi: ['không gì cả: [e.kʁi]', 'âm [t]: [e.kʁit]', 'âm [s]'] }),
        text('w36d02-g-e3', 'grammar', 'passive', L('Complete with construire: « La maison Lumière a été ___ vers 1900. »', 'Điền dạng đúng của construire: « La maison Lumière a été ___ vers 1900. »'), ['construite'], L('la maison (feminine) → construite, with a [t] you can hear.', 'la maison (giống cái) → construite, có âm [t] nghe được.'), { frame: 'La maison Lumière a été ___ vers 1900.' }),
      ],
    },
    {
      id: 'w36d02-pron', type: 'pronunciation', skill: 'pronunciation', minutes: { 45: 8, 60: 10 }, outcomes: ['o-hear-passive', 'o-hear-agreement'],
      title: L('Pronunciation: est‿ouvert, a été', 'Phát âm: est‿ouvert, a été'),
      steps: [
        info('w36d02-p-i1', L('Say them slowly, then fast', 'Đọc chậm, rồi đọc nhanh'), [
          { t: 'p', text: L('Le musée est‿ouvert [ɛ.tu.vɛʁ]. Les portes sont‿ouvertes [sɔ̃.tu.vɛʁt]. Le film a été tourné [a.e.te.tuʁ.ne]. Keep the three vowels of a été apart, like three small steps.', 'Le musée est‿ouvert [ɛ.tu.vɛʁ]. Les portes sont‿ouvertes [sɔ̃.tu.vɛʁt]. Le film a été tourné [a.e.te.tuʁ.ne]. Giữ ba nguyên âm của a été tách rời, như ba bước nhỏ.') },
        ]),
        mcq('w36d02-p-e1', 'pronunciation', 'passive', L('Listen. What do you hear?', 'Nghe. Bạn nghe thấy gì?'), ['est ouverte', 'a été ouverte', 'a ouvert'], 1, L('[a.e.te] — the passé composé passive.', '[a.e.te] — bị động ở passé composé.'), { audio: 'La salle a été ouverte en 1895.' }),
        mcq('w36d02-p-e2', 'pronunciation', 'passive', L('Listen. Active or passive?', 'Nghe. Chủ động hay bị động?'), ['Active: someone did it', 'Passive: it was done'], 0, L('« Hugo a ouvert la porte » — [a], no été: active.', '« Hugo a ouvert la porte » — [a], không có été: chủ động.'), { optionsVi: ['Chủ động: có người đã làm', 'Bị động: việc đã được làm'], audio: 'Hugo a ouvert la porte.' }),
        mcq('w36d02-p-e3', 'pronunciation', 'passive', L('Listen. Active or passive?', 'Nghe. Chủ động hay bị động?'), ['Active: someone did it', 'Passive: it was done'], 1, L('« La porte est ouverte par Hugo » — [ɛ] + participle + par.', '« La porte est ouverte par Hugo » — [ɛ] + phân từ + par.'), { optionsVi: ['Chủ động: có người đã làm', 'Bị động: việc đã được làm'], audio: 'La porte est ouverte par Hugo.' }),
        mcq('w36d02-p-e4', 'pronunciation', 'passive', L('Listen. Which subject goes with what you hear?', 'Nghe. Chủ ngữ nào hợp với điều bạn nghe?'), ['Le texte…', 'La lettre…'], 1, L('You hear [e.kʁit]: feminine — la lettre.', 'Bạn nghe [e.kʁit]: giống cái — la lettre.'), { audio: 'Elle a été écrite par Mei.' }),
        dictation('w36d02-p-dict1', 'Le premier film a été tourné à Lyon.', L('a été: three vowels, three small steps.', 'a été: ba nguyên âm, ba bước nhỏ.')),
      ],
    },
    {
      id: 'w36d02-listen', type: 'listening', skill: 'listening', minutes: { 45: 16, 60: 22 }, outcomes: ['o-hear-passive'],
      title: L('Listening: Hugo’s tour of the Institut Lumière', 'Nghe: Hugo dẫn tham quan Viện Lumière'),
      steps: [
        { id: 'w36d02-l-d1', kind: 'dialogue', heading: L('« Pour les Lyonnais, le cinéma est né ici »', '« Với người Lyon, điện ảnh ra đời ở đây »'), context: L('Tuesday 29 June, 15 h. After the office, Linh joins Mei, Yuki and Minh. Hugo, who works in a cinema, shows them the Institut Lumière in Monplaisir — the Lumière family house, now a cinema museum.', 'Thứ ba, ngày 29 tháng sáu, 15 giờ. Sau giờ làm, Linh gặp Mei, Yuki và Minh. Hugo, người làm việc ở một rạp chiếu phim, dẫn họ thăm Viện Lumière ở khu Monplaisir — ngôi nhà của gia đình Lumière, nay là bảo tàng điện ảnh.'), lines: [
          { sp: 'Hugo', fr: 'Voilà la maison de la famille Lumière. Elle a été construite par Antoine, le père d’Auguste et de Louis, vers 1900.', en: 'Here is the Lumière family house. It was built by Antoine, Auguste and Louis’s father, around 1900.', vi: 'Đây là ngôi nhà của gia đình Lumière. Nó được Antoine, cha của Auguste và Louis, xây vào khoảng năm 1900.' },
          { sp: 'Mei', fr: 'Et le cinématographe a été inventé ici ?', en: 'And the cinématographe was invented here?', vi: 'Thế máy cinématographe được phát minh ở đây à?' },
          { sp: 'Hugo', fr: 'Ici, à Lyon, en 1895. Et le premier film a été tourné juste là, devant l’usine de la famille. Aujourd’hui, la rue s’appelle « rue du Premier-Film ». Pour les Lyonnais, le cinéma est né ici !', en: 'Here, in Lyon, in 1895. And the first film was shot right there, in front of the family factory. Today the street is called “rue du Premier-Film”. For the people of Lyon, cinema was born here!', vi: 'Ở đây, tại Lyon, năm 1895. Và bộ phim đầu tiên được quay ngay chỗ kia, trước nhà máy của gia đình. Ngày nay, con phố mang tên « rue du Premier-Film ». Với người Lyon, điện ảnh ra đời ở đây!' },
          { sp: 'Minh', fr: 'Et la caméra, elle a été inventée par qui ?', en: 'And the camera, who invented it?', vi: 'Còn máy quay, ai phát minh ra nó?' },
          { sp: 'Hugo', fr: 'C’est ça, le secret : le cinématographe était une caméra et aussi une machine pour projeter les films. Tout en un ! Les films étaient muets, en noir et blanc, et ils duraient moins d’une minute.', en: 'That’s the secret: the cinématographe was a camera and also a machine to project the films. All in one! The films were silent, in black and white, and they lasted less than a minute.', vi: 'Bí mật là ở đó: máy cinématographe vừa là máy quay vừa là máy chiếu phim. Tất cả trong một! Phim thì câm, đen trắng, và dài chưa đến một phút.' },
          { sp: 'Yuki', fr: 'Et la fête des Lumières, le 8 décembre, c’est pour eux ?', en: 'And the Festival of Lights, on 8 December, is it for them?', vi: 'Còn lễ hội Ánh sáng, ngày 8 tháng mười hai, là để tưởng nhớ họ à?' },
          { sp: 'Hugo', fr: 'Non, rien à voir ! C’est une tradition lyonnaise depuis 1852 : le 8 décembre, on allume des bougies aux fenêtres. Les frères Lumière, eux, sont nés à Besançon !', en: 'No, nothing to do with them! It’s a Lyon tradition since 1852: on 8 December people light candles in their windows. The Lumière brothers themselves were born in Besançon!', vi: 'Không, chẳng liên quan gì! Đó là truyền thống của Lyon từ năm 1852: ngày 8 tháng mười hai, người ta thắp nến bên cửa sổ. Còn anh em nhà Lumière thì sinh ra ở Besançon!' },
          { sp: 'Linh', fr: 'Deux frères qui s’appellent « Lumière » et qui inventent le cinéma… c’est un nom parfait.', en: 'Two brothers called “Light” who invent the cinema… it’s a perfect name.', vi: 'Hai anh em tên là « Ánh sáng » và phát minh ra điện ảnh… đúng là cái tên hoàn hảo.' }],
          glossary: [['le cinématographe', L('the Lumière brothers’ machine (1895) — it gave us the word cinéma', 'cỗ máy của anh em Lumière (1895) — từ đó mà có chữ cinéma')], ['tout en un', L('all in one', 'tất cả trong một')], ['rien à voir', L('nothing to do with it', 'chẳng liên quan gì')]] },
        mcq('w36d02-l-q1', 'listening', 'passive', L('Who built the Lumière family house?', 'Ai đã xây ngôi nhà của gia đình Lumière?'), ['Auguste and Louis', 'Antoine, their father', 'The city of Lyon'], 1, L('Elle a été construite par Antoine, le père — par names the builder.', 'Elle a été construite par Antoine, le père — par cho biết người xây.'), { optionsVi: ['Auguste và Louis', 'Antoine, cha của họ', 'Thành phố Lyon'] }),
        mcq('w36d02-l-q2', 'listening', 'technology', L('Where was the first film shot?', 'Bộ phim đầu tiên được quay ở đâu?'), ['In Paris', 'In Besançon', 'In Lyon, in front of the family factory'], 2, L('devant l’usine de la famille — the street is now rue du Premier-Film.', 'trước nhà máy của gia đình — con phố nay là rue du Premier-Film.'), { optionsVi: ['Ở Paris', 'Ở Besançon', 'Ở Lyon, trước nhà máy của gia đình'] }),
        mcq('w36d02-l-q3', 'listening', 'technology', L('What was special about the cinématographe?', 'Máy cinématographe có gì đặc biệt?'), ['It filmed and it also projected the films', 'It had sound', 'It was in colour'], 0, L('une caméra et aussi une machine pour projeter les films — tout en un.', 'vừa quay vừa chiếu phim — tất cả trong một.'), { optionsVi: ['Nó quay phim và cũng chiếu phim', 'Nó có âm thanh', 'Nó có màu'] }),
        mcq('w36d02-l-q4', 'listening', 'technology', L('How long did the first films last?', 'Những bộ phim đầu tiên dài bao lâu?'), ['About an hour', 'Ten minutes', 'Less than a minute'], 2, L('moins d’une minute.', 'chưa đến một phút.'), { optionsVi: ['Khoảng một tiếng', 'Mười phút', 'Chưa đến một phút'] }),
        mcq('w36d02-l-q5', 'listening', 'technology', L('The fête des Lumières on 8 December…', 'Lễ hội Ánh sáng ngày 8 tháng mười hai…'), ['celebrates the Lumière brothers', 'is a Lyon tradition since 1852, with candles in the windows', 'started in 1895'], 1, L('Rien à voir with the brothers — candles in the windows since 1852.', 'Chẳng liên quan đến hai anh em — nến bên cửa sổ từ năm 1852.'), { optionsVi: ['tôn vinh anh em Lumière', 'là truyền thống của Lyon từ năm 1852, với nến bên cửa sổ', 'bắt đầu năm 1895'] }),
        { id: 'w36d02-l-d2', kind: 'dialogue', heading: L('Une annonce dans le musée', 'Một thông báo trong bảo tàng'), context: L('17 h 45. A recorded announcement. Notices and announcements love the passive: nobody needs to know who screens the films.', '17 giờ 45. Một thông báo được ghi âm. Thông báo và biển báo rất thích thể bị động: không ai cần biết ai chiếu phim.'), lines: [
          { sp: 'L’annonce', fr: 'Mesdames et messieurs, le musée ferme dans quinze minutes. Les films de 1895 sont projetés une dernière fois dans la grande salle. Les photos avec flash sont interdites. Merci de votre visite !', en: 'Ladies and gentlemen, the museum closes in fifteen minutes. The 1895 films are being screened one last time in the main room. Flash photography is not allowed. Thank you for your visit!', vi: 'Thưa quý vị, bảo tàng sẽ đóng cửa trong mười lăm phút nữa. Những bộ phim năm 1895 được chiếu lần cuối trong phòng lớn. Cấm chụp ảnh có đèn flash. Cảm ơn quý vị đã đến thăm!' }],
          glossary: [['le flash', L('camera flash', 'đèn flash')]] },
        mcq('w36d02-l-q6', 'listening', 'passive', L('Where are the 1895 films screened one last time?', 'Những bộ phim năm 1895 được chiếu lần cuối ở đâu?'), ['In the main room', 'In the street', 'In the garden'], 0, L('dans la grande salle.', 'trong phòng lớn.'), { optionsVi: ['Trong phòng lớn', 'Ngoài phố', 'Trong vườn'] }),
        mcq('w36d02-l-q7', 'listening', 'passive', L('What is not allowed?', 'Điều gì bị cấm?'), ['Flash photography', 'Talking', 'Eating'], 0, L('Les photos avec flash sont interdites.', 'Cấm chụp ảnh có đèn flash.'), { optionsVi: ['Chụp ảnh có đèn flash', 'Nói chuyện', 'Ăn uống'] }),
        dictation('w36d02-l-dict1', 'Les vieux films sont projetés dans la grande salle.', L('sont projetés: les films, masculine plural.', 'sont projetés: les films, giống đực số nhiều.')),
      ],
    },
    {
      id: 'w36d02-produce', type: 'production', skill: 'speaking', minutes: { 45: 5, 60: 7 }, outcomes: ['o-hear-passive'],
      title: L('Speaking and writing: a place and its story', 'Nói và viết: một nơi và câu chuyện của nó'),
      steps: [
        { id: 'w36d02-s1', kind: 'speak', skill: 'speaking',
          prompt: L('You are the guide. Present a famous place (in France or at home) in three sentences: when it was built or opened, by whom, and why people love it.', 'Bạn là hướng dẫn viên. Giới thiệu một địa điểm nổi tiếng (ở Pháp hoặc ở quê bạn) trong ba câu: được xây hoặc mở khi nào, bởi ai, và vì sao mọi người yêu thích nó.'),
          question: 'Alors, monsieur le guide, qu’est-ce qu’on visite ?', reference: 'On visite la tour Eiffel. Elle a été construite par l’entreprise de Gustave Eiffel pour l’Exposition universelle de 1889. Aujourd’hui, elle est visitée par des millions de personnes, parce que la vue sur Paris est magnifique.' },
        { id: 'w36d02-w1', kind: 'write', skill: 'writing', optional45: true,
          prompt: L('Write two sentences about an invention you use every day: what it is, and who it was invented by (or when).', 'Viết hai câu về một phát minh bạn dùng mỗi ngày: đó là gì, và nó được ai phát minh (hoặc khi nào).'),
          model: 'J’utilise mon téléphone tous les jours. Le premier téléphone a été inventé au XIXe siècle, et aujourd’hui il est utilisé par presque tout le monde.',
          hints: [{ re: "(?<![a-zà-ÿœ])(a|ont)\\s+été\\s+[a-zà-ÿœ]+", label: L('A passé composé passive: a été + participle.', 'Bị động passé composé: a été + phân từ.'), miss: L('Say when or by whom: … a été inventé…', 'Nói khi nào hoặc bởi ai: … a été inventé…') }],
          checklist: [L('a été + participle agreeing with the subject.', 'a été + phân từ hợp với chủ ngữ.')] },
      ],
    },
    {
      id: 'w36d02-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 5, 60: 6 }, outcomes: ['o-hear-agreement'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        mcq('w36d02-c1', 'grammar', 'passive', L('Which participle has a final sound you can HEAR in the feminine?', 'Phân từ nào có âm cuối NGHE ĐƯỢC ở giống cái?'), ['inventée', 'tournée', 'ouverte'], 2, L('ouvert / ouverte [u.vɛʁ / u.vɛʁt]. -é / -ée sound the same.', 'ouvert / ouverte [u.vɛʁ / u.vɛʁt]. -é / -ée đọc giống nhau.')),
        mcq('w36d02-c2', 'vocabulary', 'technology', L('Les frères Lumière sont les… du cinématographe.', 'Anh em Lumière là những… của máy cinématographe.'), ['spectateurs', 'inventeurs', 'caméras'], 1, L('les inventeurs.', 'những nhà phát minh.')),
        mcq('w36d02-c3', 'grammar', 'register', L('Review from week 34: in a museum, you ask a guard…', 'Ôn tuần 34: trong bảo tàng, bạn hỏi người bảo vệ…'), ['Salut, c’est où, la sortie ?', 'Hé, la sortie ?', 'Excusez-moi, monsieur, où est la sortie, s’il vous plaît ?'], 2, L('A stranger at work → vous, excusez-moi, s’il vous plaît.', 'Người lạ đang làm việc → vous, excusez-moi, s’il vous plaît.')),
      ],
    },
  ],
};

day.provenance.created = '2026-12-01';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-12-01', by: 'Claude (AI acting as French teacher) + automated QA', notes: "Hearing est/a/a été and audible feminine participles at the Institut Lumière (villa c. 1900 by Antoine Lumière, first film 1895 at the factory, rue du Premier-Film, cinématographe = camera + projector, fête des Lumières since 1852 unrelated to the brothers, born in Besançon — consistent with week 14). Review: an unnatural « le musée est fermé dans quinze minutes » made active; French-looking English options given optionsVi; IPA of projeter devoiced [pʁɔʃ.te]; answers rebalanced from 59%." };

module.exports = day;
