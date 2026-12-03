// Week 36 · Day 6 — Review and four-week checkpoint (weeks 33–36): the passive and its alternatives; the goodbye picnic before Hanoi. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [];

const day = {
  ...meta(36, 6, 'b1', L('Review and checkpoint: a picnic before the plane', 'Ôn tập và kiểm tra: buổi dã ngoại trước chuyến bay')),
  prerequisites: ['fr-b1-w36-d05'],
  outcomes: [
    { id: 'o-w36-grammar', ...L('Use the passive in four tenses and choose on or se + verb when French prefers them.', 'Dùng thể bị động ở bốn thì và chọn on hoặc se + động từ khi tiếng Pháp ưu tiên chúng.') },
    { id: 'o-w36-checkpoint', ...L('Check weeks 33–36: dont, register, cause and concession, the passive.', 'Tự kiểm tra tuần 33–36: dont, mức trang trọng, nguyên nhân và nhượng bộ, thể bị động.') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w36d06-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 10, 60: 13 }, outcomes: ['o-w36-grammar'],
      title: L('Week summary: who did it — and do we need to say?', 'Tổng kết tuần: ai đã làm — và có cần nói ra không?'),
      grammarTopic: { id: 'g-w36-review', level: 'b1', title: L('Week 36 summary: the passive and its alternatives', 'Tổng kết tuần 36: thể bị động và các cách thay thế') },
      steps: [
        info('w36d06-g-i1', L('The week on one card', 'Cả tuần trên một tấm thẻ'), [
          { t: 'table', head: [L('Tool', 'Công cụ'), L('Example', 'Ví dụ'), L('Remember', 'Ghi nhớ')], rows: [
            [L('passive, present', 'bị động, hiện tại'), 'Le courrier est ouvert à 9 h.', L('participle agrees with the subject', 'phân từ hợp với chủ ngữ')],
            [L('passive, passé composé', 'bị động, passé composé'), 'Le parc de la Tête d’Or a été ouvert en 1857.', L('a été — été never changes', 'a été — été không bao giờ đổi')],
            [L('passive, future', 'bị động, tương lai'), 'L’attestation sera envoyée en septembre.', L('notices and letters', 'thông báo và thư từ')],
            [L('passive, imparfait', 'bị động, imparfait'), 'Le Minitel était utilisé partout.', L('recognise it', 'nhận ra là đủ')],
            ['on + ' + 'actif', 'On ouvre le courrier à 9 h.', L('the spoken choice', 'lựa chọn khi nói')],
            ['se + ' + 'verbe', 'Ça ne se fait pas.', L('how things are done; never with par', 'cách làm mọi việc; không bao giờ đi với par')]] },
          { t: 'p', text: L('And the trap: verbs with à (téléphoner à, répondre à) have no passive — On a répondu à Camille.', 'Và cái bẫy: động từ đi với à (téléphoner à, répondre à) không có bị động — On a répondu à Camille.') },
        ]),
        mcq('w36d06-g-e1', 'grammar', 'passive', L('Le parc de la Tête d’Or … en 1857.', 'Công viên Tête d’Or… năm 1857.'), ['a ouvert', 'a été ouvert', 'a été ouverte'], 1, L('History → passé composé passive: a été ouvert.', 'Lịch sử → bị động passé composé: a été ouvert.')),
        text('w36d06-g-e2', 'grammar', 'passive', L('Complete with construire: « La basilique de Fourvière a été ___ à la fin du XIXe siècle. »', 'Điền dạng đúng của construire: « La basilique de Fourvière a été ___ à la fin du XIXe siècle. »'), ['construite'], L('la basilique (feminine) → construite.', 'la basilique (giống cái) → construite.'), { frame: 'La basilique de Fourvière a été ___ à la fin du XIXe siècle.' }),
        mcq('w36d06-g-e3', 'grammar', 'passive', L('With friends, you say « Les photos sont postées par Mei » as…', 'Với bạn bè, câu « Les photos sont postées par Mei » sẽ được nói là…'), ['Mei poste les photos.', 'Les photos se postent par Mei.', 'On est posté les photos.'], 0, L('Speech prefers the active when you know the doer.', 'Khi nói, nếu biết người làm thì dùng câu chủ động.')),
        mcq('w36d06-g-e4', 'grammar', 'passive', L('Which sentence can become passive?', 'Câu nào chuyển sang bị động được?'), ['On a téléphoné à Linh.', 'On a envoyé la lettre.', 'On a parlé à Mme Petit.'], 1, L('envoyer + direct object → La lettre a été envoyée. Verbs with à have no passive.', 'envoyer + tân ngữ trực tiếp → La lettre a été envoyée. Động từ đi với à không có bị động.')),
        text('w36d06-g-e5', 'grammar', 'passive', L('Future passive of envoyer: « Les photos ___ à Linh lundi. »', 'Bị động tương lai của envoyer: « Les photos ___ à Linh lundi. »'), ['seront envoyées'], L('les photos (feminine plural) → seront envoyées.', 'les photos (giống cái số nhiều) → seront envoyées.'), { frame: 'Les photos ___ à Linh lundi.' }),
        order('w36d06-g-e6', 'grammar', 'passive', L('Put in order: “Phở is eaten very hot.”', 'Sắp xếp: “Phở được ăn khi còn rất nóng.”'),
          ['Le', 'phở', 'se', 'mange', 'très', 'chaud'], L('se + verb: how a dish is eaten.', 'se + động từ: cách một món được ăn.'), ['mange', 'chaud', 'Le', 'très', 'se', 'phở']),
      ],
    },
    {
      id: 'w36d06-listen', type: 'listening', skill: 'listening', minutes: { 45: 9, 60: 12 }, outcomes: ['o-w36-grammar'],
      title: L('Listening: the goodbye picnic', 'Nghe: buổi dã ngoại chia tay'),
      steps: [
        { id: 'w36d06-l-d1', kind: 'dialogue', heading: L('« Cet album a été fait pour toi »', '« Cuốn album này được làm cho cậu »'), context: L('Saturday 3 July, 17 h, parc de la Tête d’Or. Linh flies to Hanoi on Monday. The friends are on the grass by the lake; Max sleeps; Karim will come after work.', 'Thứ bảy, ngày 3 tháng bảy, 17 giờ, công viên Tête d’Or. Thứ hai Linh bay về Hà Nội. Nhóm bạn ngồi trên bãi cỏ bên hồ; Max ngủ; Karim sẽ đến sau giờ làm.'), lines: [
          { sp: 'Hugo', fr: 'Petite leçon d’histoire : ce parc a été ouvert en 1857. Il est plus vieux que la tour Eiffel !', en: 'Little history lesson: this park was opened in 1857. It’s older than the Eiffel Tower!', vi: 'Bài học lịch sử nhỏ: công viên này được mở năm 1857. Nó còn lâu đời hơn cả tháp Eiffel!' },
          { sp: 'Léa', fr: 'Et toi, Linh, tu vas rater le 14 juillet ! La fête nationale : on fête la prise de la Bastille, en 1789. Le matin, il y a un grand défilé à Paris, sur les Champs-Élysées, et le soir, des feux d’artifice partout.', en: 'And you, Linh, you’re going to miss 14 July! The national holiday: we celebrate the storming of the Bastille, in 1789. In the morning there’s a big parade in Paris, on the Champs-Élysées, and in the evening, fireworks everywhere.', vi: 'Còn cậu, Linh, cậu sẽ lỡ mất ngày 14 tháng bảy! Ngày quốc khánh: người ta kỷ niệm sự kiện chiếm ngục Bastille năm 1789. Buổi sáng có cuộc diễu hành lớn ở Paris, trên đại lộ Champs-Élysées, và buổi tối, pháo hoa khắp nơi.' },
          { sp: 'Linh', fr: 'Je regarderai les photos. Et à Hanoï, le grand phở du retour m’attend — ma grand-mère dit qu’il a un secret de plus cette année.', en: 'I’ll look at the photos. And in Hanoi, the big homecoming phở is waiting for me — my grandmother says it has one more secret this year.', vi: 'Mình sẽ xem ảnh. Còn ở Hà Nội, bát phở mừng ngày về đang chờ mình — bà mình bảo năm nay nó có thêm một bí mật.' },
          { sp: 'Mei', fr: 'Alors, avant le phở… ça. Cet album a été fait pour toi. Les photos ont été choisies par tout le monde, et chaque page a été écrite par un ami.', en: 'So, before the phở… this. This album was made for you. The photos were chosen by everyone, and each page was written by a friend.', vi: 'Vậy thì, trước bát phở… cái này. Cuốn album này được làm cho cậu. Ảnh do mọi người cùng chọn, và mỗi trang do một người bạn viết.' },
          { sp: 'Bastien', fr: 'Et la dernière page est vide. Elle sera écrite par toi, à Hanoï — en français !', en: 'And the last page is empty. It will be written by you, in Hanoi — in French!', vi: 'Và trang cuối còn trống. Nó sẽ được cậu viết, ở Hà Nội — bằng tiếng Pháp!' },
          { sp: 'Linh', fr: 'Je ne pleure pas… c’est le soleil. Merci. Une année entière dans un album. Promis : la dernière page sera écrite, et elle sera longue !', en: 'I’m not crying… it’s the sun. Thank you. A whole year in one album. Promise: the last page will be written, and it will be long!', vi: 'Mình không khóc đâu… tại nắng thôi. Cảm ơn mọi người. Cả một năm trong một cuốn album. Hứa đấy: trang cuối sẽ được viết, và sẽ dài lắm!' }],
          glossary: [['la prise de la Bastille', L('the storming of the Bastille (14 July 1789)', 'sự kiện chiếm ngục Bastille (14/7/1789)')], ['le défilé', L('the parade', 'cuộc diễu hành')], ['les feux d’artifice', L('fireworks', 'pháo hoa')], ['un album', L('a photo album', 'cuốn album ảnh')]] },
        mcq('w36d06-l-q1', 'listening', 'passive', L('When was the parc de la Tête d’Or opened?', 'Công viên Tête d’Or được mở khi nào?'), ['In 1789', 'In 1889', 'In 1857'], 2, L('ce parc a été ouvert en 1857 — older than the Eiffel Tower (1889).', 'công viên được mở năm 1857 — lâu đời hơn tháp Eiffel (1889).')),
        mcq('w36d06-l-q2', 'listening', 'culture', L('What do the French celebrate on 14 July?', 'Người Pháp kỷ niệm gì vào ngày 14 tháng bảy?'), ['The storming of the Bastille, in 1789', 'The end of the school year', 'The fête de la musique'], 0, L('la prise de la Bastille, en 1789 — parade in the morning, fireworks at night.', 'sự kiện chiếm ngục Bastille năm 1789 — diễu hành buổi sáng, pháo hoa buổi tối.'), { optionsVi: ['Sự kiện chiếm ngục Bastille năm 1789', 'Kết thúc năm học', 'Lễ hội âm nhạc'] }),
        mcq('w36d06-l-q3', 'listening', 'passive', L('Who chose the photos in the album?', 'Ai đã chọn ảnh trong album?'), ['Mei alone', 'Everyone', 'Linh'], 1, L('Les photos ont été choisies par tout le monde.', 'Ảnh do mọi người cùng chọn.'), { optionsVi: ['Một mình Mei', 'Mọi người', 'Linh'] }),
        mcq('w36d06-l-q4', 'listening', 'passive', L('« Elle sera écrite par toi » — the last page…', '« Elle sera écrite par toi » — trang cuối…'), ['was written by Bastien', 'is already finished', 'will be written by Linh, in Hanoi'], 2, L('Future passive: sera écrite — Linh’s homework for the summer.', 'Bị động tương lai: sera écrite — bài tập hè của Linh.'), { optionsVi: ['đã được Bastien viết', 'đã xong rồi', 'sẽ được Linh viết, ở Hà Nội'] }),
        dictation('w36d06-l-dict1', 'Chaque page a été écrite par un ami.', L('la page → écrite, with a [t] you can hear.', 'la page → écrite, có âm [t] nghe được.')),
      ],
    },
    {
      id: 'w36d06-read', type: 'reading', skill: 'reading', minutes: { 45: 8, 60: 10 }, outcomes: ['o-w36-grammar'],
      title: L('Reading: news from Brittany', 'Đọc: tin từ Bretagne'),
      steps: [
        { id: 'w36d06-r-text1', kind: 'reading', heading: L('Le blog de la classe — « Des nouvelles de Bretagne »', 'Blog của lớp — « Tin từ Bretagne »'), words: 95, origin: 'original',
          intro: L('Saturday morning. Mme Dubois has seen Friday night’s photo on the class blog and answers from her holiday.', 'Sáng thứ bảy. Cô Dubois đã xem tấm ảnh tối thứ sáu trên blog của lớp và trả lời từ kỳ nghỉ của cô.'),
          paras: [
            'Chers étudiants,',
            'Six sur six ! Votre photo a été vue ce matin, avec mon café et une crêpe. Je suis si fière de vous.',
            'Ici, en Bretagne, j’apprends beaucoup : la crêpe se mange sucrée, mais la {{galette|a-galette}}, elle, se mange salée. Et attention : le Mont-Saint-Michel est en Normandie, pas en Bretagne ! Ici, cette erreur ne se pardonne pas !',
            'J’étudie le vietnamien tous les matins, devant la mer. Alors : Chúc mừng các em !',
            'Linh, bon voyage — {{thượng lộ bình an|a-thuong}}. Et en septembre, une nouvelle année commence : je la prépare déjà avec plaisir.',
            'Claire Dubois'],
          annotations: {
            'a-galette': { fr: 'la galette (bretonne)', en: 'savoury buckwheat pancake from Brittany', vi: 'bánh galette mặn làm bằng bột kiều mạch của vùng Bretagne', note: null },
            'a-thuong': { fr: 'thượng lộ bình an', en: 'Vietnamese: “a safe journey” (a formal wish)', vi: 'lời chúc đi đường bình an (trang trọng)', note: null } } },
        mcq('w36d06-r-q1', 'reading', 'passive', L('« Votre photo a été vue ce matin » — who saw it?', '« Votre photo a été vue ce matin » — ai đã xem nó?'), ['Mme Dubois', 'Linh', 'Karim'], 0, L('Mme Dubois, with her coffee and a crêpe — the passive lets her start with the photo.', 'Cô Dubois, cùng ly cà phê và chiếc bánh crêpe — thể bị động giúp cô bắt đầu bằng tấm ảnh.'), { optionsVi: ['Cô Dubois', 'Linh', 'Karim'] }),
        mcq('w36d06-r-q2', 'reading', 'technology', L('In Brittany, how is the galette eaten?', 'Ở Bretagne, bánh galette được ăn thế nào?'), ['Sweet', 'Savoury', 'Only at Christmas'], 1, L('la galette se mange salée; the crêpe, sweet.', 'galette ăn mặn; crêpe ăn ngọt.'), { optionsVi: ['Ngọt', 'Mặn', 'Chỉ vào dịp Giáng sinh'] }),
        mcq('w36d06-r-q3', 'reading', 'technology', L('Where is the Mont-Saint-Michel?', 'Mont-Saint-Michel nằm ở đâu?'), ['In Brittany', 'In Paris', 'In Normandy'], 2, L('en Normandie — a classic mistake, and a sensitive one in Brittany.', 'ở Normandie — một lỗi kinh điển, và là chuyện nhạy cảm ở Bretagne.'), { optionsVi: ['Ở Bretagne', 'Ở Paris', 'Ở Normandie'] }),
        mcq('w36d06-r-q4', 'reading', 'register', L('Mme Dubois writes « Chers étudiants » and signs « Claire Dubois ». Her tone is…', 'Cô Dubois viết « Chers étudiants » và ký « Claire Dubois ». Giọng văn của cô…'), ['cold and administrative', 'warm but still a teacher’s', 'slang'], 1, L('Warm (fière, crêpe, Vietnamese) yet still a teacher’s letter: Chers étudiants, full signature.', 'Ấm áp (fière, crêpe, tiếng Việt) nhưng vẫn là thư của cô giáo: Chers étudiants, ký tên đầy đủ.'), { optionsVi: ['lạnh lùng, hành chính', 'ấm áp nhưng vẫn là giọng của cô giáo', 'tiếng lóng'] }),
      ],
    },
    {
      id: 'w36d06-produce', type: 'production', skill: 'writing', minutes: { 45: 10, 60: 14 }, outcomes: ['o-w36-grammar'],
      title: L('Writing and speaking check', 'Kiểm tra viết và nói'),
      steps: [
        { id: 'w36d06-w1', kind: 'write', skill: 'writing',
          prompt: L('Writing check: you have a page in Linh’s album. Write 50–70 words: one memory of the year with the passive, one cause or concession, and a wish for her trip.', 'Kiểm tra viết: bạn có một trang trong album của Linh. Viết 50–70 từ: một kỷ niệm trong năm có dùng thể bị động, một nguyên nhân hoặc nhượng bộ, và một lời chúc cho chuyến đi của cô.'),
          model: 'Chère Linh, mon souvenir préféré ? Le 21 juin, quand ton histoire a été lue sur la place du marché. Même si tu avais peur, ta voix était calme, et la place entière a applaudi. Comme tu pars lundi, Lyon sera un peu vide en juillet… Bon voyage, et embrasse ta grand-mère pour nous !',
          hints: [{ re: "(?<![a-zà-ÿœ])(a|ont|est|sont|sera|seront)\\s+(été\\s+)?[a-zà-ÿœ]+(é|ée|és|ées|t|te|tes|ts|is|ise|u|ue|us|ues)(?![a-zà-ÿœ])", label: L('A passive memory.', 'Một kỷ niệm ở thể bị động.'), miss: L('Tell the memory with the passive: … a été lue / choisie…', 'Kể kỷ niệm bằng thể bị động: … a été lue / choisie…') },
            { re: "(?<![a-zà-ÿœ])(comme|parce qu(e |[’'])|puisqu(e |[’'])|même si|même s[’']|malgré|bien qu(e |[’']))", label: L('A cause or a concession.', 'Một nguyên nhân hoặc nhượng bộ.'), miss: L('Add comme… / même si…', 'Thêm comme… / même si…') },
            { re: "(?<![a-zà-ÿœ])bon(ne)?s?\\s+(voyage|vacances|été)", label: L('A wish.', 'Một lời chúc.'), miss: L('End with a wish: Bon voyage !', 'Kết thúc bằng lời chúc: Bon voyage !') }],
          checklist: [L('The participle agrees (ton histoire → lue).', 'Phân từ hợp giống số (ton histoire → lue).'), L('tu to a friend.', 'Dùng tu với bạn.'), L('50–70 words.', '50–70 từ.')] },
        { id: 'w36d06-s1', kind: 'speak', skill: 'speaking',
          prompt: L('Speaking check: present one French invention or monument from this week in four sentences — when, by whom (passive), why it matters (cause), and how it is used or seen today.', 'Kiểm tra nói: giới thiệu một phát minh hoặc công trình của Pháp trong tuần này bằng bốn câu — khi nào, bởi ai (bị động), vì sao nó quan trọng (nguyên nhân), và ngày nay nó được dùng hoặc nhìn nhận ra sao.'),
          question: 'Alors, quelle invention française tu choisis ?', reference: 'Je choisis le braille. Il a été inventé au XIXe siècle par Louis Braille, qui était aveugle depuis son enfance. C’est important parce que les aveugles peuvent lire seuls. Aujourd’hui, il est utilisé partout dans le monde.' },
      ],
    },
    {
      id: 'w36d06-check', type: 'consolidation', skill: 'review', minutes: { 45: 8, 60: 11 }, outcomes: ['o-w36-checkpoint'],
      title: L('Four-week checkpoint (weeks 33–36): 12 questions', 'Kiểm tra bốn tuần (tuần 33–36): 12 câu hỏi'),
      steps: [
        info('w36d06-c-i1', L('Before you start', 'Trước khi bắt đầu'), [
          { t: 'p', text: L('Twelve questions, three per week: dont (33), register and correspondence (34), cause, purpose and concession (35), the passive (36). This is a self-check to guide your revision — not a scored test, a certificate or a DELF result.', 'Mười hai câu hỏi, ba câu cho mỗi tuần: dont (33), mức trang trọng và thư từ (34), nguyên nhân, mục đích và nhượng bộ (35), thể bị động (36). Đây là bài tự kiểm tra để định hướng ôn tập — không phải bài thi có điểm, chứng chỉ hay kết quả DELF.') },
        ]),
        mcq('w36d06-c1', 'grammar', 'relatives', L('1. C’est le voyage … je rêvais.', '1. Đó là chuyến đi mà tôi hằng mơ.'), ['que', 'dont', 'qui'], 1, L('rêver de → dont.', 'rêver de → dont.')),
        mcq('w36d06-c2', 'grammar', 'relatives', L('2. Voilà le collègue … Linh a besoin pour l’imprimante.', '2. Đây là đồng nghiệp mà Linh cần đến khi máy in hỏng.'), ['dont', 'que', 'où'], 0, L('avoir besoin de → dont.', 'avoir besoin de → dont.')),
        text('w36d06-c3', 'grammar', 'relatives', L('3. « Le phở est le plat ___ je suis le plus fière. » (être fière de)', '3. « Le phở est le plat ___ je suis le plus fière. » (être fière de)'), ['dont'], L('fière de → dont.', 'fière de → dont.'), { frame: 'Le phở est le plat ___ je suis le plus fière.' }),
        mcq('w36d06-c4', 'grammar', 'register', L('4. To Mme Petit, in a formal email, the best closing is…', '4. Gửi bà Petit, trong email trang trọng, lời kết phù hợp nhất là…'), ['Bisous !', 'Cordialement,', 'À plus !'], 1, L('Cordialement — the safe formal close.', 'Cordialement — lời kết trang trọng an toàn.')),
        mcq('w36d06-c5', 'grammar', 'register', L('5. Who may propose « On se tutoie ? » in an office?', '5. Ở văn phòng, ai có thể đề nghị « On se tutoie ? »'), ['The intern, to the boss', 'Anyone, at any time', 'The senior person — or two colleagues of the same age, like Linh and Camille'], 2, L('tu is offered, never taken — the boss opens that door.', 'tu là thứ được mời, không phải tự lấy — người cấp trên mở cánh cửa đó.'), { optionsVi: ['Thực tập sinh, với sếp', 'Ai cũng được, lúc nào cũng được', 'Người cấp trên — hoặc hai đồng nghiệp cùng tuổi, như Linh và Camille'] }),
        mcq('w36d06-c6', 'grammar', 'register', L('6. Which is informal?', '6. Câu nào là thân mật?'), ['T’as vu l’album ?', 'Avez-vous vu l’album ?', 'Je vous prie d’agréer…'], 0, L('t’as — spoken, informal; never in formal writing.', 't’as — văn nói, thân mật; không bao giờ dùng trong văn viết trang trọng.')),
        mcq('w36d06-c7', 'grammar', 'cause-consequence', L('7. … Linh part lundi, la fête est samedi.', '7. … Linh đi vào thứ hai, nên bữa tiệc tổ chức thứ bảy.'), ['Car', 'Comme', 'Donc'], 1, L('Reason first → comme.', 'Lý do đứng đầu → comme.')),
        mcq('w36d06-c8', 'grammar', 'purpose-concession', L('8. Mei a fait un album pour que Linh … ses amis.', '8. Mei làm một cuốn album để Linh… bạn bè.'), ['n’oubliera pas', 'n’oublie pas', 'n’a pas oublié'], 1, L('pour que + subjonctif (oublier → qu’elle oublie).', 'pour que + subjonctif (oublier → qu’elle oublie).')),
        mcq('w36d06-c9', 'grammar', 'purpose-concession', L('9. … la pluie, le pique-nique continue.', '9. … trời mưa, buổi dã ngoại vẫn tiếp tục.'), ['Même si', 'Malgré', 'Bien que'], 1, L('+ noun → malgré.', '+ danh từ → malgré.')),
        mcq('w36d06-c10', 'grammar', 'passive', L('10. Cette photo … par Mei.', '10. Tấm ảnh này… bởi Mei.'), ['a été prise', 'a pris', 'a été pris'], 0, L('la photo (feminine) → a été prise, with a [z] you can hear.', 'la photo (giống cái) → a été prise, có âm [z] nghe được.')),
        text('w36d06-c11', 'grammar', 'passive', L('11. se + verb: « Le café à l’œuf ___ lentement. » (boire)', '11. se + động từ: « Le café à l’œuf ___ lentement. » (boire)'), ['se boit'], L('se boit — how it is (usually) drunk.', 'se boit — cách nó (thường) được uống.'), { frame: 'Le café à l’œuf ___ lentement.' }),
        mcq('w36d06-c12', 'grammar', 'passive', L('12. “Someone answered Camille.” In French:', '12. “Có người đã trả lời Camille.” Tiếng Pháp là:'), ['Camille a répondu.', 'On a répondu Camille.', 'On a répondu à Camille.'], 2, L('répondre à → no passive: on + à.', 'répondre à → không có bị động: on + à.')),
      ],
    },
  ],
};

day.provenance.created = '2026-12-01';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-12-01', by: 'Claude (AI acting as French teacher) + automated QA', notes: "Review and checkpoint 33–36 (12 items) at the goodbye picnic: Tête d'Or opened 1857, Fourvière late 19th century, 14 July (Bastille 1789, parade, fireworks), the album; Mme Dubois's Brittany post (galette savoury / crêpe sweet, Mont-Saint-Michel in Normandy, « Chúc mừng các em », « thượng lộ bình an »). Review: herbes, continuer, album-in-exercises removed; an invented distractor (« est ouvrait ») and invented-form items (répondue, téléphonée) replaced; « cette erreur ne se fait pas » → « ne se pardonne pas »; a stilted agentless passive about her own work made active; hint regex fixed (bonnes vacances, -t participles)." };

module.exports = day;
