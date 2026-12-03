// Week 28 · Day 2 — Listening and pronunciation: hearing real vs imagined si; the « Et si… ? » café game. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-serieusement', fr: 'sérieusement', pos: 'adverb', ipa: 'se.ʁjøz.mɑ̃', en: 'seriously', vi: 'một cách nghiêm túc',
    ex: { fr: 'Non, mais sérieusement : qu’est-ce que tu ferais ?', en: 'No, but seriously: what would you do?', vi: 'Không, mà nghiêm túc đấy: bạn sẽ làm gì?' }, note: L('From sérieux / sérieuse (week 5).', 'Từ sérieux / sérieuse (tuần 5).') },
  { id: 'v-proposition', fr: 'proposition', pos: 'noun', gender: 'f', article: 'la', plural: 'propositions', ipa: 'pʁɔ.po.zi.sjɔ̃', en: 'suggestion, proposal', vi: 'lời đề nghị',
    ex: { fr: 'Quelle belle proposition !', en: 'What a lovely suggestion!', vi: 'Một lời đề nghị tuyệt vời!' }, note: L('The noun of proposer (week 27).', 'Danh từ của proposer (tuần 27).') },
  { id: 'v-champion', fr: 'champion / championne', pos: 'noun', gender: 'm', article: 'le', plural: 'champions', ipa: 'ʃɑ̃.pjɔ̃', en: 'champion', vi: 'nhà vô địch',
    ex: { fr: 'Le champion du jeu gagne un chocolat chaud.', en: 'The game’s champion wins a hot chocolate.', vi: 'Nhà vô địch của trò chơi thắng một cốc sô-cô-la nóng.' }, note: L('Feminine la championne [ʃɑ̃.pjɔn].', 'Giống cái la championne [ʃɑ̃.pjɔn].') },
  { id: 'v-compter', fr: 'compter', pos: 'verb', ipa: 'kɔ̃.te', en: 'to count', vi: 'đếm, tính',
    ex: { fr: 'On compte les points à la fin du jeu.', en: 'We count the points at the end of the game.', vi: 'Chúng ta đếm điểm vào cuối trò chơi.' }, note: L('Ça compte ! = it counts!', 'Ça compte ! = cái đó được tính!') },
  { id: 'v-parier', fr: 'parier', pos: 'verb', ipa: 'pa.ʁje', en: 'to bet', vi: 'cá cược',
    ex: { fr: 'Je parie un café que tu dirais oui !', en: 'I bet a coffee that you would say yes!', vi: 'Tôi cá một ly cà phê là bạn sẽ nói có!' }, note: L('parier que + a sentence; parier un café = the friendly French bet.', 'parier que + một câu; parier un café = kiểu cá cược thân mật của người Pháp.') },
  { id: 'v-et-si-on', fr: 'Et si on… ?', pos: 'phrase', ipa: 'e si ɔ̃', en: 'how about we…?', vi: 'hay là chúng ta…?',
    ex: { fr: 'Et si on partait tous à Marseille ?', en: 'How about we all left for Marseille?', vi: 'Hay là cả bọn đi Marseille nhỉ?' }, note: L('Et si + imparfait, and the question mark does the rest: a friendly suggestion.', 'Et si + imparfait, và dấu chấm hỏi lo phần còn lại: một lời gợi ý thân thiện.') },
];

const day = {
  ...meta(28, 2, 'b1', L('Real or imagined? The « Et si… ? » game', 'Thật hay tưởng tượng? Trò chơi « Et si… ? »')),
  prerequisites: ['fr-b1-w28-d01'],
  outcomes: [
    { id: 'o-hear-si', ...L('Hear whether a si sentence is real (si tu gagnes) or imagined (si tu gagnais).', 'Nghe ra một câu si là thật (si tu gagnes) hay tưởng tượng (si tu gagnais).') },
    { id: 'o-et-si', ...L('Make friendly suggestions with Et si on + imparfait… ? and answer them.', 'Đưa ra gợi ý thân thiện với Et si on + imparfait… ? và đáp lại.') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w28d02-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 5, 60: 7 }, outcomes: ['o-et-si'],
      title: L('New words: game night', 'Từ mới: đêm trò chơi'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w28d02-v-match', 'vocabulary', 'si-clauses', L('Match each word with its meaning.', 'Nối mỗi từ với nghĩa của nó.'),
          [['sérieusement', L('seriously', 'nghiêm túc')], ['la proposition', L('the suggestion', 'lời đề nghị')], ['le champion', L('the champion', 'nhà vô địch')],
           ['compter', L('to count', 'đếm')], ['parier', L('to bet', 'cá cược')], ['Et si on… ?', L('how about we…?', 'hay là chúng ta…?')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w28d02-v-e1', 'vocabulary', 'si-clauses', L('À la fin du jeu, on … les points.', 'Cuối trò chơi, người ta … điểm.'), ['parie', 'compte', 'propose'], 1, L('compter les points.', 'compter les points.')),
      ],
    },
    {
      id: 'w28d02-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 8, 60: 10 }, outcomes: ['o-hear-si', 'o-et-si'],
      title: L('Grammar: one extra syllable, another world', 'Ngữ pháp: thêm một âm tiết, sang thế giới khác'),
      grammarTopic: { id: 'g-si-hearing', level: 'b1', title: L('Hearing real vs imagined si; Et si on… ?', 'Nghe si thật và si tưởng tượng; Et si on… ?') },
      steps: [
        info('w28d02-g-i1', L('Your ear’s checklist', 'Danh sách kiểm tra của đôi tai'), [
          { t: 'table', head: [L('Real (présent)', 'Thật (présent)'), L('Imagined (imparfait)', 'Tưởng tượng (imparfait)'), L('What you hear', 'Bạn nghe thấy gì')], rows: [
            ['si tu gagnes [ɡaɲ]', 'si tu gagnais [ɡa.ɲɛ]', L('an extra [ɛ] syllable', 'thêm một âm tiết [ɛ]')],
            ['s’il fait beau [fɛ]', 's’il faisait beau [fə.zɛ]', L('one syllable → two', 'một âm tiết → hai')],
            ['si on part [paʁ]', 'si on partait [paʁ.tɛ]', L('the t wakes up: [tɛ]', 'âm t thức dậy: [tɛ]')],
            [L('result: on ira [i.ʁa]', 'kết quả: on ira [i.ʁa]'), 'on irait [i.ʁɛ]', L('week 27’s [a] vs [ɛ]', '[a] và [ɛ] của tuần 27')]] },
          { t: 'tip', text: L('Et si on… ? with the imparfait is not always a dream — between friends it is a warm suggestion: Et si on mangeait ? means “let’s eat?”. Answer with oui (Bonne idée !), with a condition (D’accord, s’il ne pleut pas) or with a dream of your own.', 'Et si on… ? với imparfait không phải lúc nào cũng là giấc mơ — giữa bạn bè, đó là lời gợi ý ấm áp: Et si on mangeait ? nghĩa là “mình ăn nhé?”. Hãy đáp bằng oui (Bonne idée !), bằng một điều kiện (D’accord, s’il ne pleut pas) hoặc bằng một giấc mơ của riêng bạn.') },
        ]),
        mcq('w28d02-g-e1', 'grammar', 'si-clauses', L('« Et si on invitait Omar ? » — c’est…', '« Et si on invitait Omar ? » — đây là…'), ['a question about the past', 'a friendly suggestion', 'an order'], 1, L('Et si + imparfait + ? = how about…?', 'Et si + imparfait + ? = hay là…?'), { optionsVi: ['một câu hỏi về quá khứ', 'một lời gợi ý thân thiện', 'một mệnh lệnh'] }),
        text('w28d02-g-e2', 'grammar', 'si-clauses', L('Suggest it: Et si on ___ au cinéma ce soir ? (aller, imparfait)', 'Gợi ý: Et si on ___ au cinéma ce soir ? (aller, imparfait)'), ['allait'], L('Et si on allait… ? — the friendly machine.', 'Et si on allait… ? — cỗ máy thân thiện.'), { frame: 'Et si on ___ au cinéma ce soir ?' }),
        mcq('w28d02-g-e3', 'grammar', 'si-clauses', L('Réponse avec condition : « D’accord, … il ne pleut pas ! »', 'Đáp kèm điều kiện: « D’accord, … il ne pleut pas ! »'), ['s’', 'si', 'se'], 0, L('si + il → s’il.', 'si + il → s’il.')),
        mcq('w28d02-g-e4', 'grammar', 'si-clauses', L('Which sentence is IMAGINED?', 'Câu nào là TƯỞNG TƯỢNG?'), ['Si Hoa vient cet été, Minh lui montrera Lyon.', 'Si Hoa venait cet été, Minh lui montrerait Lyon.'], 1, L('venait… montrerait: the imagined machine.', 'venait… montrerait: cỗ máy tưởng tượng.')),
      ],
    },
    {
      id: 'w28d02-listen', type: 'listening', skill: 'listening', minutes: { 45: 15, 60: 20 }, outcomes: ['o-hear-si', 'o-et-si'],
      title: L('Listening: game night at the café', 'Nghe: đêm trò chơi ở quán cà phê'),
      steps: [
        mcq('w28d02-l-a1', 'listening', 'si-clauses', L('Listen. Real or imagined?', 'Nghe. Thật hay tưởng tượng?'), ['Real — si tu gagnes', 'Imagined — si tu gagnais'], 1, L('[ɡa.ɲɛ]: gagnais, the extra syllable.', '[ɡa.ɲɛ]: gagnais, âm tiết thêm.'), { audio: 'Si tu gagnais, qu’est-ce que tu ferais ?', optionsVi: ['Thật — si tu gagnes', 'Tưởng tượng — si tu gagnais'] }),
        mcq('w28d02-l-a2', 'listening', 'si-clauses', L('Listen. Real or imagined?', 'Nghe. Thật hay tưởng tượng?'), ['Real — s’il fait beau', 'Imagined — s’il faisait beau'], 0, L('[fɛ]: fait, one syllable — the real machine.', '[fɛ]: fait, một âm tiết — cỗ máy thật.'), { audio: 'S’il fait beau samedi, nous mangerons au parc.', optionsVi: ['Thật — s’il fait beau', 'Tưởng tượng — s’il faisait beau'] }),
        mcq('w28d02-l-a3', 'listening', 'si-clauses', L('Listen. Which result do you hear?', 'Nghe. Bạn nghe thấy kết quả nào?'), ['on ira', 'on irait'], 1, L('[i.ʁɛ]: irait — the dream result.', '[i.ʁɛ]: irait — kết quả trong mơ.'), { audio: 'Si on avait le temps, on irait à la mer.' }),
        { id: 'w28d02-l-d1', kind: 'dialogue', heading: L('Le jeu du « Et si… ? »', 'Trò chơi « Et si… ? »'), context: L('Tuesday 4 May, in the evening at the café. Léa has invented a game — and the only rule is the imparfait.', 'Thứ ba, ngày 4 tháng năm, buổi tối ở quán cà phê. Léa đã nghĩ ra một trò chơi — và luật duy nhất là thì imparfait.'), lines: [
          { sp: 'Léa', fr: 'Ce soir, nouveau jeu : « Et si… ? ». La règle est facile : une personne fait une proposition avec « Et si on… ? », et tout le monde répond. Sérieusement ou non — un point par belle réponse !', en: 'Tonight, a new game: “Et si…?”. The rule is easy: one person makes a suggestion with “Et si on…?”, and everyone answers. Seriously or not — one point per good answer!', vi: 'Tối nay, trò chơi mới: « Et si… ? ». Luật rất dễ: một người đưa ra đề nghị với « Et si on… ? », và mọi người trả lời. Nghiêm túc hay không — mỗi câu trả lời hay được một điểm!' },
          { sp: 'Hugo', fr: 'Je commence. Et si on partait tous à Marseille demain ?', en: 'I’ll start. How about we all left for Marseille tomorrow?', vi: 'Mình bắt đầu nhé. Hay là mai cả bọn đi Marseille?' },
          { sp: 'Karim', fr: 'Si on partait demain, je présenterais mes parents à tout le monde — et ma mère ferait sa bouillabaisse !', en: 'If we left tomorrow, I would introduce my parents to everyone — and my mother would make her bouillabaisse!', vi: 'Nếu mai đi, mình sẽ giới thiệu bố mẹ với cả nhóm — và mẹ mình sẽ nấu món bouillabaisse!' },
          { sp: 'Yuki', fr: 'À moi ! Et si on parlait seulement français pendant une semaine ?', en: 'My turn! How about we spoke only French for a week?', vi: 'Đến lượt mình! Hay là cả tuần mình chỉ nói tiếng Pháp?' },
          { sp: 'Minh', fr: 'Si on faisait ça, Mme Dubois serait la femme la plus contente de Lyon !', en: 'If we did that, Mme Dubois would be the happiest woman in Lyon!', vi: 'Nếu làm vậy, cô Dubois sẽ là người phụ nữ hạnh phúc nhất Lyon!' },
          { sp: 'Léa', fr: 'Et si on invitait nos familles à Lyon cet été ?', en: 'How about we invited our families to Lyon this summer?', vi: 'Hay là hè này mình mời gia đình đến Lyon?' },
          { sp: 'Minh', fr: 'Si Hoa venait, je lui montrerais tout : le parc, le café, la médiathèque… Elle prendrait des photos de chaque rue !', en: 'If Hoa came, I would show her everything: the park, the café, the library… She would take photos of every street!', vi: 'Nếu Hoa đến, mình sẽ dẫn em ấy đi xem hết: công viên, quán cà phê, thư viện… Em ấy sẽ chụp ảnh từng con phố!' },
          { sp: 'Léa', fr: 'Fin du jeu ! Je compte les points… trois pour Karim, trois pour Minh. Pas de perdants ce soir.', en: 'End of the game! I’m counting the points… three for Karim, three for Minh. No losers tonight.', vi: 'Kết thúc trò chơi! Mình đếm điểm nào… Karim ba điểm, Minh ba điểm. Tối nay không có người thua.' },
          { sp: 'Karim', fr: 'Et le champion ?', en: 'And the champion?', vi: 'Thế nhà vô địch?' },
          { sp: 'Léa', fr: 'Le champion, c’est le français : une heure de jeu, zéro mot d’anglais. Je parie que Mme Dubois serait fière !', en: 'The champion is French: one hour of play, zero words of English. I bet Mme Dubois would be proud!', vi: 'Nhà vô địch là tiếng Pháp: một giờ chơi, không một từ tiếng Anh. Mình cá là cô Dubois sẽ tự hào!' }],
          glossary: [['la bouillabaisse', L('the Marseille fish dish (week 18: his mother’s unbeatable one)', 'món cá kiểu Marseille (tuần 18: món không ai nấu ngon bằng mẹ anh ấy)')], ['fier / fière', L('proud (you met it in week 26)', 'tự hào (bạn đã gặp ở tuần 26)')]] },
        mcq('w28d02-l-q1', 'listening', 'si-clauses', L('What is the game’s rule?', 'Luật của trò chơi là gì?'), ['Suggest with « Et si on… ? », everyone answers', 'Only speak English', 'Guess a famous person'], 0, L('une proposition avec « Et si on… ? », et tout le monde répond.', 'une proposition avec « Et si on… ? », et tout le monde répond.'), { optionsVi: ['Đề nghị với « Et si on… ? », mọi người trả lời', 'Chỉ nói tiếng Anh', 'Đoán người nổi tiếng'] }),
        mcq('w28d02-l-q2', 'listening', 'si-clauses', L('If they left for Marseille, Karim would…', 'Nếu cả nhóm đi Marseille, Karim sẽ…'), ['stay in Lyon', 'introduce his parents, and his mother would make bouillabaisse', 'open a café'], 1, L('je présenterais mes parents… ma mère ferait sa bouillabaisse.', 'je présenterais mes parents… ma mère ferait sa bouillabaisse.'), { optionsVi: ['ở lại Lyon', 'giới thiệu bố mẹ, và mẹ anh ấy sẽ nấu bouillabaisse', 'mở một quán cà phê'] }),
        mcq('w28d02-l-q3', 'listening', 'si-clauses', L('If Hoa came to Lyon, Minh would…', 'Nếu Hoa đến Lyon, Minh sẽ…'), ['show her everything', 'go back to Hue', 'be embarrassed'], 0, L('je lui montrerais tout : le parc, le café, la médiathèque…', 'je lui montrerais tout : le parc, le café, la médiathèque…'), { optionsVi: ['dẫn em ấy đi xem hết', 'về Huế', 'thấy ngại'] }),
        mcq('w28d02-l-q4', 'listening', 'si-clauses', L('Who is the evening’s champion?', 'Nhà vô địch của buổi tối là ai?'), ['Karim', 'Minh', 'The French language — one hour without English'], 2, L('Le champion, c’est le français.', 'Le champion, c’est le français.'), { optionsVi: ['Karim', 'Minh', 'Tiếng Pháp — một giờ không tiếng Anh'] }),
        dictation('w28d02-l-dict1', 'Et si on parlait seulement français pendant une semaine ?', L('Yuki’s suggestion — maybe the best one.', 'Lời gợi ý của Yuki — có lẽ là hay nhất.')),
      ],
    },
    {
      id: 'w28d02-pron', type: 'pronunciation', skill: 'pronunciation', minutes: { 45: 7, 60: 9 }, outcomes: ['o-hear-si'],
      title: L('Pronunciation: the syllable that dreams', 'Phát âm: âm tiết biết mơ'),
      steps: [
        info('w28d02-p-i1', L('Say both machines', 'Đọc cả hai cỗ máy'), [
          { t: 'p', text: L('Read each pair aloud, slowly: si tu gagnes / si tu gagnais · s’il fait / s’il faisait · si on part / si on partait · on ira / on irait. The imagined world always costs one extra syllable — or one [ɛ].', 'Đọc to từng cặp, chậm rãi: si tu gagnes / si tu gagnais · s’il fait / s’il faisait · si on part / si on partait · on ira / on irait. Thế giới tưởng tượng luôn tốn thêm một âm tiết — hoặc một âm [ɛ].') },
        ]),
        mcq('w28d02-p-e1', 'pronunciation', 'si-clauses', L('Listen. Which do you hear?', 'Nghe. Bạn nghe thấy dạng nào?'), ['si tu gagnes', 'si tu gagnais'], 0, L('[ɡaɲ]: one syllable — the real machine.', '[ɡaɲ]: một âm tiết — cỗ máy thật.'), { audio: 'Si tu gagnes, téléphone-moi tout de suite !' }),
        mcq('w28d02-p-e2', 'pronunciation', 'si-clauses', L('Listen. Which do you hear?', 'Nghe. Bạn nghe thấy dạng nào?'), ['s’il fait beau', 's’il faisait beau'], 1, L('[fə.zɛ]: faisait, two syllables.', '[fə.zɛ]: faisait, hai âm tiết.'), { audio: 'S’il faisait beau tous les jours, je marcherais partout.' }),
        mcq('w28d02-p-e3', 'pronunciation', 'si-clauses', L('Listen. Which do you hear?', 'Nghe. Bạn nghe thấy dạng nào?'), ['si on part', 'si on partait'], 1, L('[paʁ.tɛ]: the t wakes up — partait.', '[paʁ.tɛ]: âm t thức dậy — partait.'), { audio: 'Et si on partait ce week-end ?' }),
        mcq('w28d02-p-e4', 'pronunciation', 'si-clauses', L('Listen. Which result do you hear?', 'Nghe. Bạn nghe thấy kết quả nào?'), ['nous irons', 'nous irions'], 0, L('[i.ʁɔ̃]: irons — the real plan.', '[i.ʁɔ̃]: irons — kế hoạch thật.'), { audio: 'Si Bastien confirme, nous irons à Grenoble.' }),
      ],
    },
    {
      id: 'w28d02-produce', type: 'production', skill: 'speaking', minutes: { 45: 5, 60: 7 }, outcomes: ['o-et-si'],
      title: L('Speaking: your turn at the table', 'Nói: đến lượt bạn ở bàn chơi'),
      steps: [
        { id: 'w28d02-s1', kind: 'speak', skill: 'speaking',
          prompt: L('Play one round aloud: make two « Et si on… ? » suggestions (one realistic, one crazy), then answer one of them with si + imparfait → conditionnel.', 'Chơi to một vòng: đưa ra hai gợi ý « Et si on… ? » (một thực tế, một điên rồ), rồi trả lời một trong hai bằng si + imparfait → conditionnel.'),
          question: 'À toi ! Et si on… quoi ?', reference: 'Et si on faisait un pique-nique dimanche ? Et si on partait un an au Vietnam ? … Si on partait un an au Vietnam, nous parlerions deux langues, ma grand-mère cuisinerait pour tout le monde, et personne ne voudrait rentrer !' },
        { id: 'w28d02-w1', kind: 'write', skill: 'writing', optional45: true,
          prompt: L('Write your best round: one « Et si on… ? » suggestion and two answers in si + imparfait → conditionnel.', 'Viết vòng chơi hay nhất của bạn: một gợi ý « Et si on… ? » và hai câu trả lời với si + imparfait → conditionnel.'),
          model: 'Et si on ouvrait un petit café de quartier ? Si on ouvrait un café, Minh ferait les gâteaux et Omar ferait la cuisine de Rabat. Et si Karim venait avec nous, le service serait parfait dès le matin !',
          hints: [{ re: "(?<![a-zà-ÿœ])et si on [a-zà-ÿœ’ ]{0,24}(ait|ions)(?![a-zà-ÿœ])", label: L('An Et si on… ? suggestion.', 'Đã có gợi ý Et si on… ?'), miss: L('Open with: Et si on… ait… ?', 'Mở đầu bằng: Et si on… ait… ?') },
            { re: "(?<![a-zà-ÿœ])[a-zà-ÿœ]+r(ais|ait|ions|aient)(?![a-zà-ÿœ])", label: L('Dreamed results.', 'Đã có kết quả trong mơ.'), miss: L('Answer the dream: …ferait, …serait.', 'Trả lời giấc mơ: …ferait, …serait.') }],
          checklist: [L('Et si on + imparfait for the suggestion.', 'Et si on + imparfait cho lời gợi ý.'), L('Conditionnel in the answers.', 'Conditionnel trong các câu trả lời.')] },
      ],
    },
    {
      id: 'w28d02-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 5, 60: 7 }, outcomes: ['o-hear-si'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        mcq('w28d02-c1', 'vocabulary', 'si-clauses', L('« Une heure de jeu, zéro mot d’anglais » — le français est le…', '« Một giờ chơi, không một từ tiếng Anh » — tiếng Pháp là…'), ['perdant', 'champion', 'rêveur'], 1, L('le champion de la soirée.', 'nhà vô địch của buổi tối.')),
        text('w28d02-c2', 'grammar', 'si-clauses', L('Complete with faire: Si on ___ ça, Mme Dubois serait très contente ! (imparfait)', 'Hoàn thành với faire: Si on ___ ça, Mme Dubois serait très contente ! (imparfait)'), ['faisait'], L('si + imparfait: si on faisait.', 'si + imparfait: si on faisait.'), { frame: 'Si on ___ ça, Mme Dubois serait très contente !' }),
        mcq('w28d02-c3', 'grammar', 'narration', L('Review from week 26: Quand Léa a compté les points, le jeu … déjà fini.', 'Ôn tuần 26: Quand Léa a compté les points, le jeu … déjà fini.'), ['avait', 'a', 'est'], 0, L('The earlier past → avait déjà fini.', 'Quá khứ xảy ra trước → avait déjà fini.')),
      ],
    },
  ],
};

day.provenance.created = '2026-12-01';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-12-01', by: 'Claude (AI acting as French teacher) + automated QA', notes: "All ear items use contrasts an ear can really hear (gagnes/gagnais, fait/faisait, part/partait, ira/irait) — no je forms. Et si on + imparfait taught as a suggestion, not only a dream. Karim's Marseille answer reuses the bouillabaisse canon (week 18); Hoa's visit stays hypothetical (no new fact minted). cược added to the Vietnamese allow list (a real word missing from the dictionary)." };

require('./_culture')(day);
module.exports = day;
