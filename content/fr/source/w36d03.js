// Week 36 · Day 3 — Reading: the passive in history, notices and the press (« Inventé en France », the office IT note, phones at school). AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-aveugle', fr: 'aveugle', pos: 'adjective', ipa: 'a.vœɡl', en: 'blind; (noun) a blind person', vi: 'mù; người khiếm thị',
    ex: { fr: 'Louis Braille était aveugle depuis son enfance.', en: 'Louis Braille had been blind since childhood.', vi: 'Louis Braille bị mù từ khi còn nhỏ.' }, note: L('Same form for masculine and feminine; also a noun: un / une aveugle.', 'Giống đực và giống cái cùng một dạng; cũng là danh từ: un / une aveugle.') },
  { id: 'v-decouvrir', fr: 'découvrir', pos: 'verb', ipa: 'de.ku.vʁiʁ', en: 'to discover', vi: 'khám phá, phát hiện',
    ex: { fr: 'Cet été, les lecteurs découvrent des inventions françaises.', en: 'This summer, readers discover French inventions.', vi: 'Mùa hè này, độc giả khám phá các phát minh của Pháp.' }, note: L('Like ouvrir: je découvre, nous découvrons; past participle découvert.', 'Giống ouvrir: je découvre, nous découvrons; phân từ quá khứ découvert.') },
  { id: 'v-decouverte', fr: 'découverte', pos: 'noun', gender: 'f', article: 'la', plural: 'découvertes', ipa: 'de.ku.vɛʁt', en: 'discovery', vi: 'sự khám phá, phát hiện',
    ex: { fr: 'Pour Mei, le musée Lumière a été une belle découverte.', en: 'For Mei, the Lumière museum was a lovely discovery.', vi: 'Với Mei, bảo tàng Lumière là một khám phá thú vị.' }, note: null },
  { id: 'v-calculatrice', fr: 'calculatrice', pos: 'noun', gender: 'f', article: 'la', plural: 'calculatrices', ipa: 'kal.ky.la.tʁis', en: 'calculator', vi: 'máy tính bỏ túi',
    ex: { fr: 'La machine de Pascal est l’ancêtre de la calculatrice.', en: 'Pascal’s machine is the ancestor of the calculator.', vi: 'Cỗ máy của Pascal là tổ tiên của máy tính bỏ túi.' }, note: null },
  { id: 'v-puce', fr: 'puce', pos: 'noun', gender: 'f', article: 'la', plural: 'puces', ipa: 'pys', en: 'chip (electronic); also: flea', vi: 'con chip (điện tử); cũng là: con bọ chét',
    ex: { fr: 'Les cartes bancaires françaises ont une puce.', en: 'French bank cards have a chip.', vi: 'Thẻ ngân hàng của Pháp có gắn chip.' }, note: L('Fun fact: the flea market is le marché aux puces — the same word.', 'Chuyện vui: chợ trời là le marché aux puces — cùng một từ.') },
  { id: 'v-scientifique', fr: 'scientifique', pos: 'adjective', ipa: 'sjɑ̃.ti.fik', en: 'scientific; (noun) a scientist', vi: 'khoa học; nhà khoa học',
    ex: { fr: 'Blaise Pascal était un grand scientifique et un écrivain.', en: 'Blaise Pascal was a great scientist and a writer.', vi: 'Blaise Pascal là một nhà khoa học lớn và là nhà văn.' }, note: L('Same form for both genders: un / une scientifique.', 'Hai giống cùng một dạng: un / une scientifique.') },
  { id: 'v-ancetre', fr: 'ancêtre', pos: 'noun', gender: 'mf', article: 'l’', plural: 'ancêtres', ipa: 'ɑ̃.sɛtʁ', en: 'ancestor (un ancêtre, une ancêtre); forerunner (un ancêtre)', vi: 'tổ tiên (un ancêtre, une ancêtre); tiền thân (un ancêtre)',
    ex: { fr: 'Le métier Jacquard est un ancêtre de l’ordinateur.', en: 'The Jacquard loom is a forerunner of the computer.', vi: 'Khung dệt Jacquard là một tiền thân của máy tính.' }, note: L('Also feminine for a woman: une ancêtre.', 'Cũng dùng giống cái cho phụ nữ: une ancêtre.') },
];

const day = {
  ...meta(36, 3, 'b1', L('Made in France: reading the passive', 'Sản xuất tại Pháp: đọc thể bị động')),
  prerequisites: ['fr-b1-w36-d02'],
  outcomes: [
    { id: 'o-passive-tenses', ...L('Recognise the passive in the present, passé composé, imparfait and future (est, a été, était, sera + participle).', 'Nhận ra thể bị động ở hiện tại, passé composé, imparfait và tương lai (est, a été, était, sera + phân từ).') },
    { id: 'o-read-passive', ...L('Read history, notices and news that use the passive, and find who did what.', 'Đọc văn bản lịch sử, thông báo và tin tức có thể bị động, và tìm ra ai làm gì.') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w36d03-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 5, 60: 7 }, outcomes: ['o-read-passive'],
      title: L('New words: great discoveries', 'Từ mới: những khám phá lớn'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w36d03-v-match', 'vocabulary', 'technology', L('Match each word with its meaning.', 'Nối mỗi từ với nghĩa của nó.'),
          [['aveugle', L('blind', 'mù')], ['découvrir', L('to discover', 'khám phá')], ['la découverte', L('discovery', 'sự khám phá')],
           ['la calculatrice', L('calculator', 'máy tính bỏ túi')], ['la puce', L('chip', 'con chip')], ['scientifique', L('scientific; scientist', 'khoa học; nhà khoa học')], ['l’ancêtre', L('ancestor, forerunner', 'tổ tiên, tiền thân')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w36d03-v-e1', 'vocabulary', 'technology', L('Quand on paie par carte, la… est lue par la machine.', 'Khi thanh toán bằng thẻ, … được máy đọc.'), ['découverte', 'calculatrice', 'puce'], 2, L('la puce de la carte bancaire.', 'con chip của thẻ ngân hàng.'), { optionsVi: ['khám phá', 'máy tính bỏ túi', 'con chip'] }),
      ],
    },
    {
      id: 'w36d03-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 6, 60: 8 }, outcomes: ['o-passive-tenses'],
      title: L('Grammar: the passive in every tense', 'Ngữ pháp: thể bị động ở mọi thì'),
      grammarTopic: { id: 'g-passive-tenses', level: 'b1', title: L('The passive in other tenses: était, sera + participle; par and de', 'Thể bị động ở các thì khác: était, sera + phân từ; par và de') },
      steps: [
        info('w36d03-g-i1', L('Only être moves', 'Chỉ có être thay đổi'), [
          { t: 'table', head: [L('Tense', 'Thì'), L('Passive', 'Bị động'), L('Where you meet it', 'Gặp ở đâu')], rows: [
            [L('present', 'hiện tại'), 'Le logiciel est utilisé.', L('rules, habits', 'quy tắc, thói quen')],
            [L('passé composé', 'passé composé'), 'Le logiciel a été installé.', L('history, news', 'lịch sử, tin tức')],
            [L('imparfait', 'imparfait'), 'Le Minitel était utilisé partout.', L('descriptions of the past', 'mô tả quá khứ')],
            [L('future', 'tương lai'), 'Le logiciel sera installé lundi.', L('notices, announcements', 'thông báo')]] },
          { t: 'p', text: L('The participle never changes tense — only être does, and the participle keeps agreeing with the subject: les mots de passe seront changés. Reading tip: find the subject, then être, then the participle — and look for par to learn who did it. With a few verbs of feeling, French uses de instead of par: Il est aimé de tous (he is loved by everyone). Just recognise it for now.', 'Phân từ không bao giờ đổi thì — chỉ có être đổi, và phân từ vẫn hợp với chủ ngữ: les mots de passe seront changés. Mẹo đọc: tìm chủ ngữ, rồi être, rồi phân từ — và tìm par để biết ai làm. Với một vài động từ chỉ cảm xúc, tiếng Pháp dùng de thay cho par: Il est aimé de tous (anh ấy được mọi người yêu quý). Bây giờ chỉ cần nhận ra nó.') },
        ]),
        mcq('w36d03-g-e1', 'grammar', 'passive', L('A notice: « Les mots de passe … le 5 juillet. »', 'Một thông báo: « Mật khẩu… ngày 5 tháng bảy. »'), ['seront changés', 'seront changé', 'sont changé'], 0, L('Future passive: seront + changés (plural).', 'Bị động tương lai: seront + changés (số nhiều).')),
        mcq('w36d03-g-e2', 'grammar', 'passive', L('« Dans les années 1980, le Minitel était utilisé par des millions de Français. » The tense of the passive is…', '« Dans les années 1980, le Minitel était utilisé par des millions de Français. » Thì của câu bị động là…'), ['the present', 'the imparfait', 'the future'], 1, L('était + participle: a description of the past.', 'était + phân từ: mô tả quá khứ.'), { optionsVi: ['hiện tại', 'imparfait', 'tương lai'] }),
        text('w36d03-g-e3', 'grammar', 'passive', L('Future passive of envoyer: « Les nouveaux mots de passe ___ par e-mail. »', 'Bị động tương lai của envoyer: « Les nouveaux mots de passe ___ par e-mail. »'), ['seront envoyés'], L('seront + envoyés (masculine plural).', 'seront + envoyés (giống đực số nhiều).'), { frame: 'Les nouveaux mots de passe ___ par e-mail.' }),
      ],
    },
    {
      id: 'w36d03-read', type: 'reading', skill: 'reading', minutes: { 45: 19, 60: 26 }, outcomes: ['o-read-passive'],
      title: L('Reading: three texts from Wednesday', 'Đọc: ba văn bản của ngày thứ tư'),
      steps: [
        { id: 'w36d03-r-text1', kind: 'reading', heading: L('Le Petit Journal de la Croix-Rousse — « Inventé en France »', 'Le Petit Journal de la Croix-Rousse — « Phát minh tại Pháp »'), words: 136, origin: 'original',
          intro: L('Wednesday 30 June. The local paper (fictional) starts a summer series. Mei reads it on her balcony — two of the inventions were born near Lyon.', 'Thứ tư, ngày 30 tháng sáu. Tờ báo khu phố (hư cấu) bắt đầu một loạt bài mùa hè. Mei đọc trên ban công — hai trong số các phát minh ra đời gần Lyon.'),
          paras: [
            'Cet été, découvrez avec nous des inventions françaises. Cette semaine : quatre trésors.',
            'En 1642, une des premières {{machines à calculer|a-calc}} a été construite par Blaise Pascal. Il avait moins de vingt ans et il voulait aider son père, qui comptait les {{impôts|a-impots}} à Rouen.',
            'En 1783, à Annonay, pas loin de Lyon, le premier ballon à air chaud a été présenté au public par les frères Montgolfier : la {{montgolfière|a-montgolfiere}}.',
            'Au début du XIXe siècle, à Lyon, un {{métier à tisser|a-metier}} avec des {{cartes à trous|a-trous}} a été inventé par Joseph Marie Jacquard. Il a été utilisé par les {{canuts|a-canuts}} de la Croix-Rousse. Ses cartes sont un ancêtre des {{programmes d’ordinateur|a-prog}} !',
            'Enfin, au XIXe siècle, une écriture pour les aveugles a été inventée par Louis Braille. Il était aveugle depuis son enfance… et il avait seulement quinze ans.'],
          annotations: {
            'a-impots': { fr: 'les impôts', en: 'taxes', vi: 'thuế', note: null },
            'a-calc': { fr: 'une machine à calculer', en: 'a calculating machine', vi: 'máy tính toán', note: null },
            'a-montgolfiere': { fr: 'la montgolfière', en: 'the hot-air balloon, named after the brothers', vi: 'khinh khí cầu, mang tên hai anh em', note: null },
            'a-metier': { fr: 'le métier à tisser', en: 'the loom (a machine that weaves cloth)', vi: 'khung cửi, máy dệt', note: null },
            'a-trous': { fr: 'des cartes à trous', en: 'punched cards (cards with holes)', vi: 'thẻ đục lỗ', note: null },
            'a-prog': { fr: 'un programme d’ordinateur', en: 'a computer program', vi: 'chương trình máy tính', note: null },
            'a-canuts': { fr: 'les canuts', en: 'the silk weavers of Lyon’s Croix-Rousse', vi: 'thợ dệt lụa ở khu Croix-Rousse của Lyon', note: null } } },
        mcq('w36d03-r-q1', 'reading', 'passive', L('Who built one of the first calculating machines?', 'Ai đã chế tạo một trong những cỗ máy tính toán đầu tiên?'), ['Jacquard', 'Blaise Pascal', 'The Montgolfier brothers'], 1, L('a été construite par Blaise Pascal — par names the builder.', 'a été construite par Blaise Pascal — par cho biết người chế tạo.'), { optionsVi: ['Jacquard', 'Blaise Pascal', 'Anh em Montgolfier'] }),
        mcq('w36d03-r-q2', 'reading', 'technology', L('Why did Pascal build his machine?', 'Vì sao Pascal chế tạo cỗ máy của mình?'), ['To help his father, who counted taxes', 'To win a prize', 'For his university'], 0, L('il voulait aider son père, qui comptait les impôts.', 'ông muốn giúp cha mình, người tính thuế.'), { optionsVi: ['Để giúp cha, người tính thuế', 'Để giành giải thưởng', 'Cho trường đại học của ông'] }),
        mcq('w36d03-r-q3', 'reading', 'technology', L('Who used the Jacquard loom?', 'Ai đã sử dụng khung dệt Jacquard?'), ['The silk weavers of the Croix-Rousse', 'Pascal', 'Blind readers'], 0, L('Il a été utilisé par les canuts de la Croix-Rousse — Mei’s and Sofia’s neighbourhood.', 'Nó được thợ dệt lụa Croix-Rousse sử dụng — khu phố của Mei và Sofia.'), { optionsVi: ['Thợ dệt lụa ở Croix-Rousse', 'Pascal', 'Người đọc khiếm thị'] }),
        mcq('w36d03-r-q4', 'reading', 'technology', L('Why does the paper call Jacquard’s cards « un ancêtre des programmes d’ordinateur »?', 'Vì sao tờ báo gọi những tấm thẻ của Jacquard là « tiền thân của chương trình máy tính »?'), ['Because they were made of chips', 'Because cards with holes gave the machine its instructions', 'Because Jacquard was a computer scientist'], 1, L('Cards with holes told the loom what to weave — like a program.', 'Những tấm thẻ đục lỗ chỉ cho khung dệt phải dệt gì — giống một chương trình.'), { optionsVi: ['Vì chúng làm bằng chip', 'Vì những tấm thẻ đục lỗ ra lệnh cho cỗ máy', 'Vì Jacquard là nhà tin học'] }),
        mcq('w36d03-r-q5', 'reading', 'technology', L('How old was Louis Braille when he invented his writing?', 'Louis Braille bao nhiêu tuổi khi phát minh ra chữ viết của mình?'), ['Fifteen', 'Twenty', 'Nineteen'], 0, L('il avait seulement quinze ans.', 'ông chỉ mới mười lăm tuổi.'), { optionsVi: ['Mười lăm', 'Hai mươi', 'Mười chín'] }),
        { id: 'w36d03-r-text2', kind: 'reading', heading: L('Une note de service — « Nouveau logiciel »', 'Một thông báo nội bộ — « Phần mềm mới »'), words: 82, origin: 'original',
          intro: L('Wednesday morning, the office. A note from the IT service arrives — in the future passive, as notices often are. Linh sticks a note on it for Camille.', 'Sáng thứ tư, văn phòng. Một thông báo của bộ phận tin học được gửi đến — viết ở thể bị động tương lai, như các thông báo thường thấy. Linh dán một mẩu giấy nhắn lên đó cho Camille.'),
          paras: [
            'À toute l’équipe — Objet : nouveau logiciel',
            'Le nouveau logiciel sera {{installé|a-installe}} le lundi 5 juillet, à 8 h. Les mots de passe seront changés le même jour : ils seront envoyés à chacun par e-mail.',
            'Merci d’enregistrer vos fichiers avant le vendredi 2 juillet, 18 h. Les anciens fichiers ne seront pas perdus : ils seront gardés pendant un an.',
            'Le service informatique',
            'Petit mot de Linh : « Camille, tu seras la première à l’utiliser ! Moi, lundi à 8 h, je serai à l’aéroport. Bon courage ! »'],
          annotations: {
            'a-installe': { fr: 'installer', en: 'to install', vi: 'cài đặt', note: null } } },
        mcq('w36d03-r-q6', 'reading', 'passive', L('When will the new software be installed?', 'Khi nào phần mềm mới được cài đặt?'), ['Friday 2 July, 18 h', 'Monday 5 July, 8 h', 'Today'], 1, L('sera installé le lundi 5 juillet, à 8 h.', 'sẽ được cài vào thứ hai, ngày 5 tháng bảy, lúc 8 giờ.'), { optionsVi: ['Thứ sáu 2 tháng bảy, 18 giờ', 'Thứ hai 5 tháng bảy, 8 giờ', 'Hôm nay'] }),
        mcq('w36d03-r-q7', 'reading', 'passive', L('What will happen to the old files?', 'Những tệp cũ sẽ ra sao?'), ['They will be lost', 'They will be printed', 'They will be kept for a year'], 2, L('ils seront gardés pendant un an.', 'chúng sẽ được giữ lại trong một năm.'), { optionsVi: ['Sẽ bị mất', 'Sẽ được in ra', 'Sẽ được giữ trong một năm'] }),
        mcq('w36d03-r-q8', 'reading', 'work', L('Why won’t Linh use the new software first?', 'Vì sao Linh không phải là người đầu tiên dùng phần mềm mới?'), ['She will be at the airport, leaving for Hanoi', 'She doesn’t like computers', 'She is ill'], 0, L('lundi à 8 h, je serai à l’aéroport — her leave starts on 5 July.', 'thứ hai lúc 8 giờ, mình sẽ ở sân bay — kỳ nghỉ của cô bắt đầu ngày 5 tháng bảy.'), { optionsVi: ['Cô sẽ ở sân bay, đi Hà Nội', 'Cô không thích máy tính', 'Cô bị ốm'] }),
        { id: 'w36d03-r-text3', kind: 'reading', heading: L('Le Petit Journal — « À l’école, le portable reste dans le sac »', 'Le Petit Journal — « Ở trường, điện thoại nằm yên trong cặp »'), words: 77, origin: 'original',
          intro: L('A short article on the same page. Two quoted neighbours (fictional) give their opinion.', 'Một bài báo ngắn trên cùng trang. Hai người hàng xóm (hư cấu) được trích lời nêu ý kiến.'),
          paras: [
            'Depuis la rentrée 2018, en France, le téléphone portable est interdit à l’école et au collège. Pendant la journée, les téléphones restent éteints, dans les sacs.',
            'Un père du quartier : « Au début, mon fils râlait. Maintenant, à la {{récréation|a-recre}}, il joue au foot avec ses amis. »',
            'Une élève de quatorze ans : « C’est vrai qu’on parle plus. Mais le soir, je regarde tout sur mon téléphone ! »',
            'Et vous ? Écrivez-nous : vos lettres seront publiées la semaine prochaine.'],
          annotations: {
            'a-recre': { fr: 'la récréation (la récré)', en: 'break time at school', vi: 'giờ ra chơi', note: null } } },
        mcq('w36d03-r-q9', 'reading', 'technology', L('Since 2018, phones are not allowed…', 'Từ năm 2018, điện thoại bị cấm…'), ['at university', 'in cafés', 'at primary school and at collège'], 2, L('à l’école et au collège — a real French law (2018).', 'ở trường tiểu học và trường trung học cơ sở — một đạo luật có thật của Pháp (2018).'), { optionsVi: ['ở đại học', 'ở quán cà phê', 'ở trường tiểu học và trung học cơ sở'] }),
        mcq('w36d03-r-q10', 'reading', 'passive', L('« vos lettres seront publiées » — this is…', '« vos lettres seront publiées » — đây là…'), ['a future passive', 'a passé composé', 'an imperative'], 0, L('seront + publiées: future passive, feminine plural.', 'seront + publiées: bị động tương lai, giống cái số nhiều.'), { optionsVi: ['bị động tương lai', 'passé composé', 'mệnh lệnh'] }),
      ],
    },
    {
      id: 'w36d03-produce', type: 'production', skill: 'writing', minutes: { 45: 8, 60: 10 }, outcomes: ['o-read-passive'],
      title: L('Writing: made in my country', 'Viết: sản xuất tại đất nước tôi'),
      steps: [
        { id: 'w36d03-w1', kind: 'write', skill: 'writing',
          prompt: L('The Petit Journal asks foreign readers for one « trésor » from their country. Write three or four sentences about a monument, a dish or an invention: when it was built or created, by whom, and how it is used or loved today.', 'Tờ Petit Journal mời độc giả nước ngoài kể về một « báu vật » của đất nước họ. Viết ba hoặc bốn câu về một công trình, một món ăn hoặc một phát minh: được xây hoặc làm ra khi nào, bởi ai, và ngày nay được dùng hoặc yêu thích ra sao.'),
          model: 'Mon trésor, c’est le temple de la Littérature, à Hanoï. Il a été construit en 1070, et en 1076, la première université du Vietnam y a été ouverte. Aujourd’hui, il est visité par beaucoup d’étudiants avant leurs examens. Ma grand-mère y allait aussi, avant ses examens !',
          hints: [{ re: "(?<![a-zà-ÿœ])(a|ont)\\s+été\\s+[a-zà-ÿœ]+", label: L('A passé composé passive.', 'Một câu bị động passé composé.'), miss: L('Say when it was built or made: … a été construit…', 'Nói khi nào nó được xây hoặc làm ra: … a été construit…') },
            { re: "(?<![a-zà-ÿœ])(est|sont)\\s+(souvent\\s+|toujours\\s+)?[a-zà-ÿœ]+(é|ée|és|ées|t|te|tes|ts|is|ise|u|ue|us|ues)(?![a-zà-ÿœ])", label: L('A present passive for today.', 'Một câu bị động hiện tại cho ngày nay.'), miss: L('Say how it is used or loved today: … est visité / aimé…', 'Nói ngày nay nó được dùng hoặc yêu thích thế nào: … est visité / aimé…') }],
          checklist: [L('Participles agree with their subjects.', 'Phân từ hợp với chủ ngữ.'), L('A date or par for the history.', 'Có ngày tháng hoặc par cho phần lịch sử.')] },
      ],
    },
    {
      id: 'w36d03-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 7, 60: 9 }, outcomes: ['o-passive-tenses'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        mcq('w36d03-c1', 'grammar', 'passive', L('« Il est aimé de tous. » de here means…', '« Il est aimé de tous. » de ở đây có nghĩa là…'), ['by', 'from', 'of the'], 0, L('With verbs of feeling, de = par: loved by everyone.', 'Với động từ cảm xúc, de = par: được mọi người yêu quý.'), { optionsVi: ['bởi', 'từ', 'của'] }),
        text('w36d03-c2', 'grammar', 'passive', L('Passé composé passive of inventer: « La carte à puce ___ en 1974 par Roland Moreno. »', 'Bị động passé composé của inventer: « La carte à puce ___ en 1974 par Roland Moreno. »'), ['a été inventée'], L('la carte (feminine) → a été inventée.', 'la carte (giống cái) → a été inventée.'), { frame: 'La carte à puce ___ en 1974 par Roland Moreno.' }),
        mcq('w36d03-c3', 'grammar', 'relatives', L('Review from week 33: Voilà l’invention … tout le monde parle.', 'Ôn tuần 33: Đây là phát minh mà mọi người đang nói đến.'), ['que', 'dont', 'qui'], 1, L('parler de → dont.', 'parler de → dont.')),
      ],
    },
  ],
};

day.provenance.created = '2026-12-01';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-12-01', by: 'Claude (AI acting as French teacher) + automated QA', notes: "Passive tenses (était, sera) and par/de in three readings: « Inventé en France » (Pascal 1642, Montgolfier 1783 Annonay, Jacquard loom and the canuts, Braille at 15, smart card 1974), an IT notice in the future passive, the 2018 phone ban at school. Review: mettre removed (« on met sa carte »); rattraper, copains, porter bonheur removed; machines à calculer and programmes d'ordinateur annotated; a distractor that was also grammatical (ont changé) replaced; hint regex fixed." };

module.exports = day;
