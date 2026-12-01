// Week 36 · Day 4 — Grammar and writing: active alternatives to the passive (on + active, se + verb), verbs that cannot be passive; Linh’s handover guide for Camille. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-ranger', fr: 'ranger', pos: 'verb', ipa: 'ʁɑ̃.ʒe', en: 'to tidy, to put away', vi: 'dọn dẹp, cất gọn',
    ex: { fr: 'Les dossiers sont rangés dans le bureau de Mme Petit.', en: 'The files are put away in Mme Petit’s office.', vi: 'Hồ sơ được cất trong phòng làm việc của bà Petit.' }, note: L('Like manger: nous rangeons.', 'Giống manger: nous rangeons.') },
  { id: 'v-supprimer', fr: 'supprimer', pos: 'verb', ipa: 'sy.pʁi.me', en: 'to delete, to remove', vi: 'xóa, bỏ',
    ex: { fr: 'On ne supprime jamais un fichier sans demander.', en: 'You never delete a file without asking.', vi: 'Không bao giờ xóa một tệp mà không hỏi trước.' }, note: null },
  { id: 'v-lien', fr: 'lien', pos: 'noun', gender: 'm', article: 'le', plural: 'liens', ipa: 'ljɛ̃', en: 'link', vi: 'đường dẫn, liên kết',
    ex: { fr: 'Le lien est dans l’e-mail du service informatique.', en: 'The link is in the IT service’s email.', vi: 'Đường dẫn nằm trong email của bộ phận tin học.' }, note: L('Also a bond between people: un lien d’amitié.', 'Cũng là sợi dây gắn bó giữa người với người: un lien d’amitié.') },
  { id: 'v-cliquer', fr: 'cliquer', pos: 'verb', ipa: 'kli.ke', en: 'to click', vi: 'nhấp chuột, bấm',
    ex: { fr: 'Clique sur le lien, puis attends deux minutes.', en: 'Click on the link, then wait two minutes.', vi: 'Bấm vào đường dẫn, rồi đợi hai phút.' }, note: L('cliquer sur quelque chose.', 'cliquer sur + cái gì đó.') },
  { id: 'v-telecharger', fr: 'télécharger', pos: 'verb', ipa: 'te.le.ʃaʁ.ʒe', en: 'to download', vi: 'tải xuống',
    ex: { fr: 'Le fichier se télécharge en deux minutes.', en: 'The file downloads in two minutes.', vi: 'Tệp tải xuống trong hai phút.' }, note: L('Like manger: nous téléchargeons.', 'Giống manger: nous téléchargeons.') },
  { id: 'v-mise-a-jour', fr: 'mise à jour', pos: 'noun', gender: 'f', article: 'la', plural: 'mises à jour', ipa: 'mi.za.ʒuʁ', en: 'update', vi: 'bản cập nhật',
    ex: { fr: 'Une mise à jour est faite chaque mois.', en: 'An update is done every month.', vi: 'Mỗi tháng có một bản cập nhật.' }, note: null },
  { id: 'v-reseau', fr: 'réseau', pos: 'noun', gender: 'm', article: 'le', plural: 'réseaux', ipa: 'ʁe.zo', en: 'network', vi: 'mạng, mạng lưới',
    ex: { fr: 'Le réseau du bureau est lent ce matin.', en: 'The office network is slow this morning.', vi: 'Mạng của văn phòng sáng nay chậm.' }, note: L('-eau → -eaux in the plural, like le bureau → les bureaux.', '-eau → -eaux ở số nhiều, giống le bureau → les bureaux.') },
  { id: 'v-transferer', fr: 'transférer', pos: 'verb', ipa: 'tʁɑ̃s.fe.ʁe', en: 'to transfer, to forward', vi: 'chuyển (cuộc gọi, email)',
    ex: { fr: 'Les appels urgents sont transférés à Mme Petit.', en: 'Urgent calls are transferred to Mme Petit.', vi: 'Các cuộc gọi khẩn được chuyển cho bà Petit.' }, note: L('Like préférer: je transfère, nous transférons.', 'Giống préférer: je transfère, nous transférons.') },
];

const day = {
  ...meta(36, 4, 'b1', L('On, se, or the passive? Linh’s guide for Camille', 'On, se, hay thể bị động? Cẩm nang Linh viết cho Camille')),
  prerequisites: ['fr-b1-w36-d03'],
  outcomes: [
    { id: 'o-passive-alternatives', ...L('Choose between the passive, on + active and se + verb, as a French speaker would.', 'Chọn giữa thể bị động, on + chủ động và se + động từ, như người Pháp.') },
    { id: 'o-write-guide', ...L('Write a short practical guide for someone who replaces you.', 'Viết một cẩm nang ngắn, thiết thực cho người thay thế bạn.') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w36d04-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 6, 60: 8 }, outcomes: ['o-write-guide'],
      title: L('New words: click, download, put away', 'Từ mới: bấm, tải xuống, cất gọn'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w36d04-v-match', 'vocabulary', 'technology', L('Match each word with its meaning.', 'Nối mỗi từ với nghĩa của nó.'),
          [['ranger', L('to put away', 'cất gọn')], ['supprimer', L('to delete', 'xóa')], ['le lien', L('link', 'đường dẫn')], ['cliquer', L('to click', 'bấm')],
           ['télécharger', L('to download', 'tải xuống')], ['la mise à jour', L('update', 'bản cập nhật')], ['le réseau', L('network', 'mạng')], ['transférer', L('to forward', 'chuyển')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w36d04-v-e1', 'vocabulary', 'technology', L('Pour télécharger la mise à jour, on clique sur le… dans l’e-mail.', 'Để tải bản cập nhật, ta bấm vào… trong email.'), ['réseau', 'lien', 'fichier'], 1, L('cliquer sur le lien.', 'bấm vào đường dẫn.'), { optionsVi: ['mạng', 'đường dẫn', 'tệp'] }),
      ],
    },
    {
      id: 'w36d04-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 14, 60: 18 }, outcomes: ['o-passive-alternatives'],
      title: L('Grammar: three ways not to say who', 'Ngữ pháp: ba cách không nói ai làm'),
      grammarTopic: { id: 'g-passive-alternatives', level: 'b1', title: L('Alternatives to the passive: on + active, se + verb (ça se dit); verbs with à cannot be passive', 'Cách thay thế thể bị động: on + chủ động, se + động từ (ça se dit); động từ đi với à không thể bị động') },
      steps: [
        info('w36d04-g-i1', L('French speakers prefer on', 'Người Pháp thích dùng on'), [
          { t: 'table', head: [L('Tool', 'Công cụ'), L('Example', 'Ví dụ'), L('Where', 'Dùng ở đâu')], rows: [
            [L('passive', 'bị động'), 'Le courrier est ouvert à 9 h.', L('notices, history, news', 'thông báo, lịch sử, tin tức')],
            ['on + ' + 'actif', 'On ouvre le courrier à 9 h.', L('everyday speech — the most frequent', 'lời nói hằng ngày — phổ biến nhất')],
            ['se + ' + 'verbe', 'Le mot de passe se change chaque mois.', L('habits, rules, how things are done', 'thói quen, quy tắc, cách làm mọi việc')]] },
          { t: 'p', text: L('You already know se + verb from week 1: Comment ça s’écrit ? It works with things, for what is usually done: Ça se dit (people say that) · Le saint-marcellin se mange avec du pain · Ce mot ne s’écrit pas comme ça. And one precious phrase of French savoir-vivre: Ça ne se fait pas — “that isn’t done”. Le téléphone sur la table pendant le dîner ? En France, ça ne se fait pas.', 'Bạn đã biết se + động từ từ tuần 1: Comment ça s’écrit ? Cấu trúc này dùng với đồ vật, cho những gì người ta thường làm: Ça se dit (người ta nói thế) · Le saint-marcellin se mange avec du pain · Ce mot ne s’écrit pas comme ça. Và một câu quý giá của phép lịch sự Pháp: Ça ne se fait pas — “không ai làm thế đâu”. Le téléphone sur la table pendant le dîner ? En France, ça ne se fait pas.') },
          { t: 'p', text: L('A trap: only verbs with a direct object can be passive (rare exceptions such as pardonner à: vous êtes pardonné). téléphoner à, répondre à, parler à take à — so no passive: On a téléphoné à Camille (never « Camille a été téléphonée »). Use on.', 'Một cái bẫy: chỉ động từ có tân ngữ trực tiếp mới chuyển được sang bị động (trừ vài ngoại lệ hiếm như pardonner à: vous êtes pardonné). téléphoner à, répondre à, parler à đi với à — nên không có bị động: On a téléphoné à Camille (không bao giờ « Camille a été téléphonée »). Hãy dùng on.') },
          { t: 'mistakes', rows: [
            ['Camille a été téléphonée.', 'On a téléphoné à Camille.', L('téléphoner à: no passive — use on.', 'téléphoner à: không có bị động — dùng on.')],
            ['Le fromage se mange par les Français.', 'Les Français mangent le fromage avec du pain.', L('se + verb never takes par: if you name the doer, use the active.', 'se + động từ không bao giờ đi với par: nếu nêu người làm, hãy dùng câu chủ động.')],
            ['On est ouvert le courrier.', 'On ouvre le courrier.', L('on + an ordinary active verb, no être.', 'on + động từ chủ động bình thường, không có être.')]] },
        ]),
        mcq('w36d04-g-e1', 'grammar', 'passive', L('Speaking to a friend, the most natural way to say « Le courrier est ouvert à 9 h » is…', 'Khi nói với bạn bè, cách tự nhiên nhất để nói « Le courrier est ouvert à 9 h » là…'), ['On ouvre le courrier à 9 h.', 'Le courrier a ouvert à 9 h.', 'On est ouvert le courrier.'], 0, L('In speech, on + active.', 'Trong lời nói, on + chủ động.')),
        text('w36d04-g-e2', 'grammar', 'passive', L('Rewrite with on: « Les fichiers sont enregistrés le soir. » → « ___ les fichiers le soir. »', 'Viết lại với on: « Les fichiers sont enregistrés le soir. » → « ___ les fichiers le soir. »'), ['On enregistre'], L('on + enregistre (third person singular).', 'on + enregistre (ngôi thứ ba số ít).'), { frame: '___ les fichiers le soir.' }),
        mcq('w36d04-g-e3', 'grammar', 'passive', L('« Le mot de passe … chaque mois. » (a habit, se + verb)', '« Le mot de passe … chaque mois. » (thói quen, se + động từ)'), ['se change', 'se changent', 'se changer'], 0, L('se + verb in the present: se change.', 'se + động từ ở hiện tại: se change.')),
        mcq('w36d04-g-e4', 'grammar', 'passive', L('« On a répondu à Camille. » Can this sentence become passive?', '« On a répondu à Camille. » Câu này có chuyển sang bị động được không?'), ['Yes, like any verb', 'Only in the future', 'No: répondre à has no direct object'], 2, L('répondre à → no passive; keep on.', 'répondre à → không có bị động; giữ on.'), { optionsVi: ['Được, như mọi động từ', 'Chỉ ở thì tương lai', 'Không: répondre à không có tân ngữ trực tiếp'] }),
        mcq('w36d04-g-e5', 'grammar', 'passive', L('Le téléphone sur la table au restaurant ? En France, ça ne se … pas.', 'Điện thoại trên bàn ở nhà hàng ư? Ở Pháp, không ai… thế.'), ['dit', 'fait', 'mange'], 1, L('Ça ne se fait pas = that isn’t done.', 'Ça ne se fait pas = không ai làm thế.')),
        text('w36d04-g-e6', 'grammar', 'passive', L('se + verb: « Ce mot ne ___ pas comme ça ! » (écrire)', 'se + động từ: « Ce mot ne ___ pas comme ça ! » (écrire)'), ['s’écrit'], L('ne s’écrit pas — like Comment ça s’écrit ?', 'ne s’écrit pas — giống Comment ça s’écrit ?'), { frame: 'Ce mot ne ___ pas comme ça !' }),
        order('w36d04-g-e7', 'grammar', 'passive', L('Put in order: “Someone phoned Camille.”', 'Sắp xếp: “Có người đã gọi điện cho Camille.”'),
          ['On', 'a', 'téléphoné', 'à', 'Camille'], L('téléphoner à → on, never the passive.', 'téléphoner à → on, không bao giờ bị động.'), ['à', 'Camille', 'téléphoné', 'On', 'a']),
        { id: 'w36d04-l-d1', kind: 'dialogue', heading: L('« Comment ça se dit en vietnamien ? »', '« Cái đó tiếng Việt nói thế nào? »'), context: L('Thursday 1 July, 18 h, Karim’s café: the last Thursday exchange before Hanoi. Bastien has a plan for July.', 'Thứ năm, ngày 1 tháng bảy, 18 giờ, quán cà phê của Karim: buổi trao đổi thứ năm cuối cùng trước chuyến đi Hà Nội. Bastien có một kế hoạch cho tháng bảy.'), lines: [
          { sp: 'Bastien', fr: 'Bon. Le jeudi, on garde notre rendez-vous, par vidéo. Ici, 18 h, ça fait 23 h chez toi : trop tard. Alors 13 h ici, 18 h à Hanoï ?', en: 'Right. On Thursdays we carry on by video. Here, 6 p.m. is 11 p.m. for you: too late. So 1 p.m. here, 6 p.m. in Hanoi?', vi: 'Được rồi. Các thứ năm, mình tiếp tục qua video. Ở đây 18 giờ là 23 giờ chỗ cậu: muộn quá. Vậy 13 giờ ở đây, 18 giờ ở Hà Nội nhé?' },
          { sp: 'Linh', fr: 'Parfait. En été, il y a cinq heures de décalage, pas six. Et toi, tu prépares quoi ?', en: 'Perfect. In summer there are five hours’ difference, not six. And you, what are you preparing?', vi: 'Hoàn hảo. Mùa hè chênh nhau năm tiếng, không phải sáu. Còn cậu, cậu chuẩn bị gì?' },
          { sp: 'Bastien', fr: 'Une liste ! « Ce qui se mange à Hanoï ». Bún chả, phở, café à l’œuf… Ça se dit comment, « café à l’œuf », en vietnamien ?', en: 'A list! “What gets eaten in Hanoi”. Bún chả, phở, egg coffee… How do you say “egg coffee” in Vietnamese?', vi: 'Một danh sách! « Những món ăn ở Hà Nội ». Bún chả, phở, cà phê trứng… « Café à l’œuf » tiếng Việt nói thế nào?' },
          { sp: 'Linh', fr: 'Cà phê trứng. Et ça ne se boit pas vite : ça se boit lentement, avec une petite cuillère !', en: 'Cà phê trứng. And it isn’t drunk fast: it’s drunk slowly, with a little spoon!', vi: 'Cà phê trứng. Và nó không uống vội được: phải uống từ từ, bằng thìa nhỏ!' }],
          glossary: [['par vidéo', L('by video call', 'qua cuộc gọi video')], ['une petite cuillère', L('a teaspoon', 'thìa nhỏ, thìa cà phê')], ['le décalage horaire', L('time difference (week 24)', 'chênh lệch múi giờ (tuần 24)')], ['ce qui se mange', L('what gets eaten', 'những gì người ta ăn')]] },
        mcq('w36d04-g-e8', 'listening', 'technology', L('How will Linh and Bastien keep their Thursday exchange in July?', 'Linh và Bastien sẽ giữ buổi trao đổi thứ năm trong tháng bảy thế nào?'), ['By letter', 'By video, at 13 h in Lyon (18 h in Hanoi)', 'They stop until August'], 1, L('par vidéo, 13 h ici, 18 h à Hanoï — five hours’ difference in summer.', 'qua video, 13 giờ ở Lyon, 18 giờ ở Hà Nội — mùa hè chênh năm tiếng.'), { optionsVi: ['Bằng thư', 'Qua video, 13 giờ ở Lyon (18 giờ ở Hà Nội)', 'Họ dừng đến tháng tám'] }),
      ],
    },
    {
      id: 'w36d04-read', type: 'reading', skill: 'reading', minutes: { 45: 7, 60: 10 }, outcomes: ['o-write-guide'],
      title: L('Model text: « Le petit guide de Camille »', 'Văn bản mẫu: « Cẩm nang nhỏ cho Camille »'),
      steps: [
        { id: 'w36d04-r-text1', kind: 'reading', heading: L('Le petit guide de Camille', 'Cẩm nang nhỏ cho Camille'), words: 127, origin: 'original',
          intro: L('Thursday afternoon, before the exchange. Linh writes a one-page guide for July. Spot each tool: passive, on, se + verb.', 'Chiều thứ năm, trước buổi trao đổi. Linh viết một cẩm nang một trang cho tháng bảy. Hãy tìm từng công cụ: bị động, on, se + động từ.'),
          paras: [
            'Camille, voici ton petit guide pour juillet.',
            'Le matin : on dit bonjour à tout le monde — règle n° 1 ! Le courrier est ouvert à 9 h, et les lettres importantes sont données à Mme Petit.',
            'Les appels : si c’est urgent, l’appel est transféré à Mme Petit. Sinon, on prend un message.',
            'Le logiciel : le mot de passe se change chaque mois. Lundi, clique sur le lien dans l’e-mail du service informatique et télécharge la mise à jour.',
            'L’imprimante : si elle est en panne, on appelle Thomas.',
            'Le soir : tous les fichiers sont enregistrés deux fois. On ne supprime rien sans demander !',
            'Et à midi, on déjeune loin de l’écran. Ici, manger devant son ordinateur, ça ne se fait pas.',
            'Bon mois de juillet ! Linh'],
          annotations: {} },
        mcq('w36d04-r-q1', 'reading', 'passive', L('Which line uses se + verb?', 'Dòng nào dùng se + động từ?'), ['le mot de passe se change chaque mois', 'le courrier est ouvert à 9 h', 'on appelle Thomas'], 0, L('se change — a rule, how things are done.', 'se change — một quy tắc, cách làm mọi việc.')),
        mcq('w36d04-r-q2', 'reading', 'work', L('What does Camille do if a call is not urgent?', 'Camille làm gì nếu cuộc gọi không khẩn?'), ['She transfers it to Mme Petit', 'She takes a message', 'She phones Thomas'], 1, L('Sinon, on prend un message.', 'Nếu không, ta ghi lại lời nhắn.'), { optionsVi: ['Chuyển cho bà Petit', 'Ghi lại lời nhắn', 'Gọi cho Thomas'] }),
        mcq('w36d04-r-q3', 'reading', 'technology', L('What must Camille do on Monday?', 'Thứ hai Camille phải làm gì?'), ['Delete the old files', 'Repair the printer', 'Click the link and download the update'], 2, L('clique sur le lien… et télécharge la mise à jour.', 'bấm vào đường dẫn… và tải bản cập nhật.'), { optionsVi: ['Xóa các tệp cũ', 'Sửa máy in', 'Bấm vào đường dẫn và tải bản cập nhật'] }),
      ],
    },
    {
      id: 'w36d04-produce', type: 'production', skill: 'writing', minutes: { 45: 12, 60: 16 }, outcomes: ['o-write-guide', 'o-passive-alternatives'],
      title: L('Writing: your own « petit guide »', 'Viết: « cẩm nang nhỏ » của riêng bạn'),
      steps: [
        info('w36d04-w-plan', L('Plan your guide', 'Lập dàn ý cẩm nang'), [
          { t: 'table', head: [L('Part', 'Phần'), L('Tool', 'Công cụ'), L('Example', 'Ví dụ')], rows: [
            [L('1. Who it is for', '1. Viết cho ai'), L('voici…', 'voici…'), 'Léa, voici ton petit guide pour le week-end.'],
            [L('2. Rules and habits', '2. Quy tắc và thói quen'), 'on + actif', 'Le matin, on ouvre les fenêtres.'],
            [L('3. How it is done', '3. Mọi việc được làm thế nào'), L('passive or se + verb', 'bị động hoặc se + động từ'), 'Les clés sont rangées dans la boîte. Le pain se garde dans le placard.'],
            [L('4. Warm close', '4. Lời kết ấm áp'), L('a wish', 'một lời chúc'), 'Bon week-end, et merci !']] },
        ]),
        { id: 'w36d04-w1', kind: 'write', skill: 'writing',
          prompt: L('Someone replaces you for a while — at work, or at home to look after your plants or your cat. Write a short guide (60–80 words) with at least one passive, one on + active and one se + verb.', 'Có người thay bạn một thời gian — ở chỗ làm, hoặc ở nhà để trông cây hay con mèo của bạn. Viết một cẩm nang ngắn (60–80 từ) có ít nhất một câu bị động, một câu on + chủ động và một câu se + động từ.'),
          model: 'Léa, voici ton petit guide pour le week-end. Le matin, on ouvre les fenêtres, parce que le chat aime l’air du matin. Son repas est préparé à 8 h et à 19 h. Attention : le pain se garde dans le placard, sinon le chat le mange ! Les clés sont rangées dans la petite boîte, à côté de la porte. Le soir, on ferme bien les fenêtres. Merci mille fois, et bon week-end !',
          hints: [{ re: "(?<![a-zà-ÿœ])(est|sont|été)\\s+(souvent\\s+|toujours\\s+|bien\\s+)?[a-zà-ÿœ]+(é|ée|és|ées|t|te|tes|ts|is|ise|ises|u|ue|us|ues)(?![a-zà-ÿœ])", label: L('A passive.', 'Một câu bị động.'), miss: L('Add a passive: … est / sont + participle.', 'Thêm câu bị động: … est / sont + phân từ.') },
            { re: "(?<![a-zà-ÿœ])on\\s+(ne\\s+|n[’']\\s*)?[a-zà-ÿœ]+", label: L('on + active.', 'on + chủ động.'), miss: L('Add a rule with on: On ferme…', 'Thêm quy tắc với on: On ferme…') },
            { re: "(?<![a-zà-ÿœ])(se|s[’'])\\s*[a-zà-ÿœ]+", label: L('se + verb.', 'se + động từ.'), miss: L('Add how it is done: … se garde / se mange…', 'Thêm cách làm: … se garde / se mange…') }],
          checklist: [L('Passive participles agree.', 'Phân từ bị động hợp giống số.'), L('No par after se + verb.', 'Không dùng par sau se + động từ.'), L('60–80 words.', '60–80 từ.')] },
      ],
    },
    {
      id: 'w36d04-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 6, 60: 8 }, outcomes: ['o-passive-alternatives'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        mcq('w36d04-c1', 'grammar', 'passive', L('« On a choisi Camille. » In a formal letter, this becomes…', '« On a choisi Camille. » Trong thư trang trọng, câu này thành…'), ['Camille a choisi.', 'Camille se choisit.', 'Camille a été choisie.'], 2, L('Formal writing likes the passive: a été choisie.', 'Văn viết trang trọng thích thể bị động: a été choisie.')),
        text('w36d04-c2', 'vocabulary', 'technology', L('Complete: Les appels urgents sont ___ à Mme Petit. (forwarded)', 'Hoàn thành: Les appels urgents sont ___ à Mme Petit. (được chuyển)'), ['transférés'], L('transférer → transférés (les appels, masculine plural).', 'transférer → transférés (les appels, giống đực số nhiều).'), { frame: 'Les appels urgents sont ___ à Mme Petit.' }),
        mcq('w36d04-c3', 'grammar', 'correspondence', L('Review from week 34: Linh’s guide is for a colleague she says tu to. The best closing is…', 'Ôn tuần 34: cẩm nang của Linh viết cho đồng nghiệp xưng tu. Lời kết phù hợp nhất là…'), ['Je vous prie d’agréer…', 'Bon mois de juillet ! Linh', 'Cordialement, Mme Nguyen'], 1, L('A friendly colleague → a warm, simple close.', 'Đồng nghiệp thân thiện → lời kết đơn giản, ấm áp.')),
      ],
    },
  ],
};

day.provenance.created = '2026-12-01';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-12-01', by: 'Claude (AI acting as French teacher) + automated QA', notes: "Alternatives to the passive: on + active, se + verb (ça se dit, ça ne se fait pas), verbs with à have no passive (with the rare pardonner à exception noted). Linh's handover guide; Bastien's video plan (5 h difference in summer); droit à la déconnexion context. Review: untaught words removed from the model and plan (nourrir, croquettes, balcon, plantes, frais, continuer); vidéo and cuillère glossed; installer removed from a prompt; an invented-form 'which is wrong' item (répondue) replaced by a real-form question; a typo-like distractor (est change) replaced; straight-apostrophe variant removed." };

module.exports = day;
