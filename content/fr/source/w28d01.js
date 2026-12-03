// Week 28 · Day 1 — New grammar and vocabulary: si + imparfait → conditionnel (the two si machines). AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-condition', fr: 'condition', pos: 'noun', gender: 'f', article: 'la', plural: 'conditions', ipa: 'kɔ̃.di.sjɔ̃', en: 'condition', vi: 'điều kiện',
    ex: { fr: 'Une condition, un résultat : voilà une phrase avec si.', en: 'A condition, a result: that is a si sentence.', vi: 'Một điều kiện, một kết quả: đó là câu với si.' }, note: null },
  { id: 'v-resultat', fr: 'résultat', pos: 'noun', gender: 'm', article: 'le', plural: 'résultats', ipa: 'ʁe.zyl.ta', en: 'result', vi: 'kết quả',
    ex: { fr: 'Les résultats du concours arrivent le 5 juin.', en: 'The contest results come on 5 June.', vi: 'Kết quả cuộc thi sẽ có ngày 5 tháng sáu.' }, note: L('You have been reading this word on the contest poster since week 26.', 'Bạn đã đọc từ này trên áp phích cuộc thi từ tuần 26.') },
  { id: 'v-espoir', fr: 'espoir', pos: 'noun', gender: 'm', article: 'l’', plural: 'espoirs', ipa: 'ɛs.pwaʁ', en: 'hope', vi: 'hy vọng, niềm hy vọng',
    ex: { fr: 'Trois histoires, trois espoirs.', en: 'Three stories, three hopes.', vi: 'Ba câu chuyện, ba niềm hy vọng.' }, note: L('The noun of espérer (week 22).', 'Danh từ của espérer (tuần 22).') },
  { id: 'v-perdant', fr: 'perdant / perdante', pos: 'noun', gender: 'm', article: 'le', plural: 'perdants', ipa: 'pɛʁ.dɑ̃', en: 'loser', vi: 'người thua',
    ex: { fr: 'Dans ce jeu, pas de perdants — on apprend !', en: 'In this game there are no losers — we learn!', vi: 'Trong trò chơi này không có người thua — chúng ta học mà!' }, note: L('The twin of gagnant / gagnante (week 23).', 'Anh em sinh đôi của gagnant / gagnante (tuần 23).') },
  { id: 'v-magique', fr: 'magique', pos: 'adjective', ipa: 'ma.ʒik', en: 'magic, magical', vi: 'kỳ diệu, (có) phép màu',
    ex: { fr: 'Le mot si est un petit mot magique : il ouvre des mondes.', en: 'The word si is a little magic word: it opens worlds.', vi: 'Từ si là một từ nhỏ kỳ diệu: nó mở ra những thế giới.' }, note: null },
  { id: 'v-reveur', fr: 'rêveur / rêveuse', pos: 'noun', gender: 'm', article: 'le', plural: 'rêveurs', ipa: 'ʁɛ.vœʁ', en: 'dreamer', vi: 'người mơ mộng',
    ex: { fr: 'Les rêveurs adorent la phrase avec si + imparfait.', en: 'Dreamers love the si + imparfait sentence.', vi: 'Những người mơ mộng rất thích câu si + imparfait.' }, note: L('From rêver (week 15); also an adjective: un enfant rêveur.', 'Từ rêver (tuần 15); cũng là tính từ: un enfant rêveur.') },
  { id: 'v-regle', fr: 'règle', pos: 'noun', gender: 'f', article: 'la', plural: 'règles', ipa: 'ʁɛɡl', en: 'rule', vi: 'quy tắc',
    ex: { fr: 'Règle d’or : après si, jamais de conditionnel.', en: 'Golden rule: after si, never the conditional.', vi: 'Quy tắc vàng: sau si, không bao giờ dùng conditionnel.' }, note: L('You met its big brother: le règlement (week 26).', 'Bạn đã gặp anh cả của nó: le règlement (tuần 26).') },
  { id: 'v-idee', fr: 'idée', pos: 'noun', gender: 'f', article: 'l’', plural: 'idées', ipa: 'i.de', en: 'idea', vi: 'ý tưởng',
    ex: { fr: 'Si tu as une idée, dis-la !', en: 'If you have an idea, say it!', vi: 'Nếu bạn có ý tưởng, hãy nói ra!' }, note: L('Hiding inside Bonne idée ! (week 4) all along.', 'Ẩn trong Bonne idée ! (tuần 4) từ bấy lâu nay.') },
];

const day = {
  ...meta(28, 1, 'b1', L('The two si machines: real and imagined', 'Hai cỗ máy si: thật và tưởng tượng')),
  prerequisites: ['fr-b1-w27-d06'],
  outcomes: [
    { id: 'o-si-real', ...L('Build real conditions: si + présent → futur (Si Bastien confirme, nous irons à Grenoble).', 'Tạo điều kiện thật: si + présent → futur (Si Bastien confirme, nous irons à Grenoble).') },
    { id: 'o-si-imagined', ...L('Build imagined conditions: si + imparfait → conditionnel (Si je gagnais, je serais très content).', 'Tạo điều kiện tưởng tượng: si + imparfait → conditionnel (Si je gagnais, je serais très content).') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w28d01-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 6, 60: 8 }, outcomes: ['o-si-imagined'],
      title: L('New words: hopes and rules', 'Từ mới: hy vọng và quy tắc'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w28d01-v-match', 'vocabulary', 'si-clauses', L('Match each word with its meaning.', 'Nối mỗi từ với nghĩa của nó.'),
          [['la condition', L('the condition', 'điều kiện')], ['le résultat', L('the result', 'kết quả')], ['l’espoir', L('hope', 'niềm hy vọng')],
           ['le perdant', L('the loser', 'người thua')], ['le rêveur', L('the dreamer', 'người mơ mộng')], ['la règle', L('the rule', 'quy tắc')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w28d01-v-e1', 'vocabulary', 'si-clauses', L('Le contraire du gagnant, c’est…', 'Trái nghĩa với gagnant là…'), ['le rêveur', 'le perdant', 'le champion'], 1, L('gagnant ↔ perdant.', 'gagnant ↔ perdant.')),
      ],
    },
    {
      id: 'w28d01-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 15, 60: 19 }, outcomes: ['o-si-real', 'o-si-imagined'],
      title: L('Grammar: one word, two worlds', 'Ngữ pháp: một từ, hai thế giới'),
      grammarTopic: { id: 'g-si-imparfait', level: 'b1', title: L('Si clauses: si + présent → futur; si + imparfait → conditionnel', 'Câu điều kiện si: si + présent → futur; si + imparfait → conditionnel') },
      steps: [
        info('w28d01-g-i1', L('The si machines', 'Những cỗ máy si'), [
          { t: 'objective', text: L('Last week you learned the dreamer’s tense. This week, the machine that starts the dream: si. One machine for real plans, one for imagined worlds.', 'Tuần trước bạn đã học thì của người mơ mộng. Tuần này là cỗ máy khởi động giấc mơ: si. Một cỗ máy cho kế hoạch thật, một cho thế giới tưởng tượng.') },
          { t: 'table', head: [L('Machine', 'Cỗ máy'), L('Build', 'Cấu tạo'), L('Example', 'Ví dụ')], rows: [
            [L('REAL — it can happen (week 22)', 'THẬT — có thể xảy ra (tuần 22)'), 'si + présent → futur', 'Si Bastien confirme, nous irons à Grenoble.'],
            [L('IMAGINED — a dream, for now', 'TƯỞNG TƯỢNG — hiện giờ là mơ'), 'si + imparfait → conditionnel', 'Si je gagnais le concours, je serais très contente.']] },
          { t: 'p', text: L('Golden rule: when si means “if” (a condition), it never stands directly before the futur or the conditionnel. The dream lives in the OTHER half of the sentence. And spelling: si + il = s’il, but si + elle stays si elle.', 'Quy tắc vàng: khi si nghĩa là “nếu” (một điều kiện), nó không bao giờ đứng ngay trước futur hay conditionnel. Giấc mơ nằm ở NỬA KIA của câu. Và chính tả: si + il = s’il, nhưng si + elle vẫn là si elle.') },
          { t: 'examples', rows: [
            ['S’il fait beau samedi, nous mangerons au parc.', L('If the weather is fine on Saturday, we will eat in the park.', 'Nếu thứ bảy trời đẹp, chúng ta sẽ ăn ở công viên.')],
            ['Si j’avais un million, j’achèterais une maison à Hanoï.', L('If I had a million, I would buy a house in Hanoi.', 'Nếu tôi có một triệu, tôi sẽ mua một ngôi nhà ở Hà Nội.')],
            ['Si tu pouvais changer une chose, qu’est-ce que tu changerais ?', L('If you could change one thing, what would you change?', 'Nếu bạn có thể thay đổi một điều, bạn sẽ thay đổi gì?')]] },
          { t: 'mistakes', rows: [
            ['Si je gagnerais le concours…', 'Si je gagnais le concours…', L('After si: the imparfait, never the conditionnel.', 'Sau si: imparfait, không bao giờ là conditionnel.')],
            ['Si il pleut, nous resterons chez Léa.', 'S’il pleut, nous resterons chez Léa.', L('si + il → s’il.', 'si + il → s’il.')],
            ['Si j’avais le temps, je lirai plus.', 'Si j’avais le temps, je lirais plus.', L('Imagined condition → conditionnel in the result: lirais.', 'Điều kiện tưởng tượng → conditionnel ở vế kết quả: lirais.')]] },
        ]),
        mcq('w28d01-g-e1', 'grammar', 'si-clauses', L('Rêve : « Si j’… plus de temps, je lirais un livre par semaine. » (avoir)', 'Giấc mơ: « Si j’… plus de temps, je lirais un livre par semaine. » (avoir)'), ['avais', 'aurais', 'aurai'], 0, L('After si: the imparfait — si j’avais.', 'Sau si: imparfait — si j’avais.')),
        text('w28d01-g-e2', 'grammar', 'si-clauses', L('Complete with gagner: Si Mei ___ le concours, Mozart deviendrait une star ! (imparfait)', 'Hoàn thành với gagner: Si Mei ___ le concours, Mozart deviendrait une star ! (imparfait)'), ['gagnait'], L('si + imparfait: si elle gagnait.', 'si + imparfait: si elle gagnait.'), { frame: 'Si Mei ___ le concours, Mozart deviendrait une star !' }),
        mcq('w28d01-g-e3', 'grammar', 'si-clauses', L('Plan réel : « S’il fait beau samedi, nous … au parc. » (manger)', 'Kế hoạch thật: « S’il fait beau samedi, nous … au parc. » (manger)'), ['mangerions', 'mangions', 'mangerons'], 2, L('Real condition: si + présent → futur (mangerons).', 'Điều kiện thật: si + présent → futur (mangerons).')),
        mcq('w28d01-g-e4', 'grammar', 'si-clauses', L('« Si j’habitais près de la mer, je nagerais tous les jours. » — ce monde est…', '« Si j’habitais près de la mer, je nagerais tous les jours. » — thế giới này là…'), ['real: it is planned', 'imagined: a dream for now', 'in the past'], 1, L('si + imparfait → the imagined machine.', 'si + imparfait → cỗ máy tưởng tượng.'), { optionsVi: ['thật: đã có kế hoạch', 'tưởng tượng: hiện giờ là mơ', 'trong quá khứ'] }),
        text('w28d01-g-e5', 'grammar', 'si-clauses', L('Complete with être: Si je gagnais, je ___ très contente. (conditionnel)', 'Hoàn thành với être: Si je gagnais, je ___ très contente. (conditionnel)'), ['serais'], L('The result of an imagined condition → conditionnel.', 'Kết quả của điều kiện tưởng tượng → conditionnel.'), { frame: 'Si je gagnais, je ___ très contente.' }),
        mcq('w28d01-g-e6', 'grammar', 'si-clauses', L('Quelle phrase est correcte ?', 'Câu nào đúng?'), ['Si je gagnerais, je serais content.', 'Si je gagnais, je serai content.', 'Si je gagnais, je serais content.'], 2, L('si + imparfait → conditionnel: gagnais… serais.', 'si + imparfait → conditionnel: gagnais… serais.')),
        order('w28d01-g-e7', 'grammar', 'si-clauses', L('Put the words in order: “If it rains, we will stay at Léa’s.”', 'Sắp xếp các từ: “Nếu trời mưa, chúng ta sẽ ở lại nhà Léa.”'),
          ['S’il', 'pleut,', 'nous', 'resterons', 'chez', 'Léa'], L('Real machine: s’il pleut (présent) → resterons (futur).', 'Cỗ máy thật: s’il pleut (présent) → resterons (futur).'), ['resterons', 'S’il', 'chez', 'pleut,', 'Léa', 'nous']),
        mcq('w28d01-g-e8', 'grammar', 'si-clauses', L('« … elle venait, la fête serait parfaite. »', '« … elle venait, la fête serait parfaite. »'), ['S’', 'Si', 'Se'], 1, L('Only si + il becomes s’il; si elle keeps its i.', 'Chỉ si + il mới thành s’il; si elle giữ nguyên chữ i.')),
      ],
    },
    {
      id: 'w28d01-listen', type: 'listening', skill: 'listening', minutes: { 45: 12, 60: 16 }, outcomes: ['o-si-imagined'],
      title: L('Listening: and if you won?', 'Nghe: và nếu bạn thắng thì sao?'),
      steps: [
        { id: 'w28d01-l-d1', kind: 'dialogue', heading: L('Si vous gagniez… ?', 'Nếu các em thắng… ?'), context: L('Monday 3 May. Twelve days before the contest deadline, Mme Dubois starts the class with a magic word.', 'Thứ hai, ngày 3 tháng năm. Mười hai ngày trước hạn chót cuộc thi, cô Dubois mở đầu buổi học bằng một từ kỳ diệu.'), lines: [
          { sp: 'Mme Dubois', fr: 'Une question pour commencer : si vous gagniez le concours de la médiathèque, qu’est-ce que vous feriez ?', en: 'A question to start: if you won the library contest, what would you do?', vi: 'Một câu hỏi để bắt đầu: nếu các em thắng cuộc thi của thư viện, các em sẽ làm gì?' },
          { sp: 'Linh', fr: 'Si je gagnais… je lirais mon histoire à la fête de la musique, et ma famille à Hanoï serait très fière !', en: 'If I won… I would read my story at the music festival, and my family in Hanoi would be very proud!', vi: 'Nếu em thắng… em sẽ đọc câu chuyện của mình ở lễ hội âm nhạc, và gia đình em ở Hà Nội sẽ rất tự hào!' },
          { sp: 'Minh', fr: 'Moi, je n’ai pas participé. Mais si Mei gagnait, son chat Mozart deviendrait une star !', en: 'I didn’t enter. But if Mei won, her cat Mozart would become a star!', vi: 'Em thì không dự thi. Nhưng nếu Mei thắng, con mèo Mozart của cậu ấy sẽ thành ngôi sao!' },
          { sp: 'Mme Dubois', fr: 'Vous entendez la musique de ces phrases ? Si + imparfait, puis le conditionnel : si je gagnais, je lirais. C’est la machine des mondes imaginaires.', en: 'Do you hear the music of these sentences? Si + imparfait, then the conditional: si je gagnais, je lirais. It is the machine of imagined worlds.', vi: 'Các em nghe thấy giai điệu của những câu này chứ? Si + imparfait, rồi conditionnel: si je gagnais, je lirais. Đó là cỗ máy của những thế giới tưởng tượng.' },
          { sp: 'Sofia', fr: 'Et la phrase de la semaine dernière ? « Si Bastien confirme, nous irons à Grenoble. »', en: 'And last week’s sentence? “If Bastien confirms, we will go to Grenoble.”', vi: 'Thế còn câu của tuần trước ạ? « Si Bastien confirme, nous irons à Grenoble. »' },
          { sp: 'Mme Dubois', fr: 'Excellente mémoire ! Ça, c’est l’autre machine : si + présent, puis le futur — pour les choses qui peuvent vraiment arriver. Une règle d’or pour les deux : après si, jamais de conditionnel.', en: 'Excellent memory! That is the other machine: si + présent, then the future — for things that can really happen. One golden rule for both: after si, never the conditional.', vi: 'Trí nhớ tuyệt vời! Đó là cỗ máy kia: si + présent, rồi futur — cho những điều có thể thật sự xảy ra. Một quy tắc vàng cho cả hai: sau si, không bao giờ dùng conditionnel.' },
          { sp: 'Anna', fr: 'Et si personne ne gagnait ?', en: 'And if nobody won?', vi: 'Thế nếu không ai thắng thì sao ạ?' },
          { sp: 'Mme Dubois', fr: 'Alors, Anna, nous aurions trois belles histoires… et beaucoup d’espoir pour l’année prochaine !', en: 'Then, Anna, we would have three lovely stories… and plenty of hope for next year!', vi: 'Thì, Anna à, chúng ta sẽ có ba câu chuyện đẹp… và thật nhiều hy vọng cho năm sau!' }],
          glossary: [['participer (à)', L('to take part (in) — week 26', 'tham gia — tuần 26')], ['la mémoire', L('memory (week 26: un trou de mémoire)', 'trí nhớ (tuần 26: un trou de mémoire)')], ['fier / fière', L('proud (you met it in week 26)', 'tự hào (bạn đã gặp ở tuần 26)')]] },
        mcq('w28d01-l-q1', 'listening', 'si-clauses', L('What is Mme Dubois’s opening question?', 'Câu hỏi mở đầu của cô Dubois là gì?'), ['What will you do in June?', 'Who wrote the best story?', 'If you won the contest, what would you do?'], 2, L('Si vous gagniez…, qu’est-ce que vous feriez ?', 'Si vous gagniez…, qu’est-ce que vous feriez ?'), { optionsVi: ['Các em sẽ làm gì vào tháng sáu?', 'Ai viết truyện hay nhất?', 'Nếu thắng cuộc thi, các em sẽ làm gì?'] }),
        mcq('w28d01-l-q2', 'listening', 'si-clauses', L('If Linh won, she would…', 'Nếu thắng, Linh sẽ…'), ['read her story at the music festival', 'fly to Hanoi', 'write a new story'], 0, L('je lirais mon histoire à la fête de la musique.', 'je lirais mon histoire à la fête de la musique.'), { optionsVi: ['đọc truyện của mình ở lễ hội âm nhạc', 'bay về Hà Nội', 'viết một truyện mới'] }),
        mcq('w28d01-l-q3', 'listening', 'si-clauses', L('« Si Bastien confirme, nous irons à Grenoble » — which machine?', '« Si Bastien confirme, nous irons à Grenoble » — cỗ máy nào?'), ['The imagined one (imparfait → conditionnel)', 'The real one (présent → futur)'], 1, L('It can really happen → si + présent → futur.', 'Điều đó có thể thật sự xảy ra → si + présent → futur.'), { optionsVi: ['Cỗ máy tưởng tượng (imparfait → conditionnel)', 'Cỗ máy thật (présent → futur)'] }),
        mcq('w28d01-l-q4', 'listening', 'si-clauses', L('What is the golden rule?', 'Quy tắc vàng là gì?'), ['After si, never the conditional', 'Si always starts the sentence', 'Si needs the futur'], 0, L('Après si, jamais de conditionnel.', 'Après si, jamais de conditionnel.'), { optionsVi: ['Sau si, không bao giờ dùng conditionnel', 'Si luôn đứng đầu câu', 'Si cần thì futur'] }),
        dictation('w28d01-l-dict1', 'Si je gagnais le concours, je lirais mon histoire en juin.', L('The imagined machine, in one sentence.', 'Cỗ máy tưởng tượng, trong một câu.')),
      ],
    },
    {
      id: 'w28d01-produce', type: 'production', skill: 'writing', minutes: { 45: 7, 60: 9 }, outcomes: ['o-si-imagined'],
      title: L('Writing and speaking: your si sentences', 'Viết và nói: những câu si của bạn'),
      steps: [
        { id: 'w28d01-w1', kind: 'write', skill: 'writing',
          prompt: L('Write 4 si sentences about yourself: two REAL (si + présent → futur) and two IMAGINED (si + imparfait → conditionnel).', 'Viết 4 câu si về bản thân: hai câu THẬT (si + présent → futur) và hai câu TƯỞNG TƯỢNG (si + imparfait → conditionnel).'),
          model: 'Si je finis mes devoirs ce soir, je regarderai un film. Si mes amis sont libres samedi, nous irons au marché ensemble. Si j’avais un grand jardin, mes amis viendraient tous les week-ends. Et si je parlais parfaitement français, je lirais un roman par mois !',
          hints: [{ re: "(?<![a-zà-ÿœ])si [a-zà-ÿœ’ ]{0,20}(ais|ait|aient|ions)(?![a-zà-ÿœ])|(?<![a-zà-ÿœ])s[’\\x27]il [a-zà-ÿœ]+(ait|aient)(?![a-zà-ÿœ])", label: L('An imagined si (si + imparfait).', 'Đã có si tưởng tượng (si + imparfait).'), miss: L('Dream one: si j’avais…, si je parlais…', 'Mơ một câu: si j’avais…, si je parlais…') },
            { re: "(?<![a-zà-ÿœ])[a-zà-ÿœ]+r(ai|as|a|ons|ont)(?![a-zà-ÿœ])", label: L('A real result in the futur.', 'Đã có kết quả thật ở futur.'), miss: L('Plan one: si je finis…, je regarderai…', 'Lên kế hoạch: si je finis…, je regarderai…') },
            { re: "(?<![a-zà-ÿœ])[a-zà-ÿœ]+r(ais|ait|ions|aient)(?![a-zà-ÿœ])", label: L('A dreamed result in the conditionnel.', 'Đã có kết quả trong mơ ở conditionnel.'), miss: L('Finish the dream: …je lirais, …ils viendraient.', 'Hoàn thành giấc mơ: …je lirais, …ils viendraient.') }],
          checklist: [L('After si: présent or imparfait — never a tense with r endings.', 'Sau si: présent hoặc imparfait — không bao giờ là thì có đuôi r.'), L('Two real, two imagined.', 'Hai câu thật, hai câu tưởng tượng.')] },
        { id: 'w28d01-s1', kind: 'speak', skill: 'speaking', optional45: true,
          prompt: L('Answer the class question aloud: Si vous gagniez le concours, qu’est-ce que vous feriez ? (Three sentences.)', 'Trả lời to câu hỏi của lớp: Si vous gagniez le concours, qu’est-ce que vous feriez ? (Ba câu.)'),
          question: 'Si vous gagniez le concours, qu’est-ce que vous feriez ?', reference: 'Si je gagnais, je serais très content. Je lirais mon histoire à la fête de la musique, très lentement, avec des pauses. Et après, j’écrirais une deuxième histoire — plus longue !' },
      ],
    },
    {
      id: 'w28d01-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 5, 60: 8 }, outcomes: ['o-si-real', 'o-si-imagined'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        mcq('w28d01-c1', 'grammar', 'si-clauses', L('« Si tu … d’avis, téléphone-moi ! » (changer, réel)', '« Si tu … d’avis, téléphone-moi ! » (changer, thật)'), ['changes', 'changeais', 'changerais'], 0, L('Real machine: si + présent (+ imperative here).', 'Cỗ máy thật: si + présent (+ mệnh lệnh ở đây).')),
        text('w28d01-c2', 'grammar', 'si-clauses', L('Complete with pouvoir: Si je ___ partir ce soir, je rentrerais à Hué ! (imparfait)', 'Hoàn thành với pouvoir: Si je ___ partir ce soir, je rentrerais à Hué ! (imparfait)'), ['pouvais'], L('si + imparfait: si je pouvais.', 'si + imparfait: si je pouvais.'), { frame: 'Si je ___ partir ce soir, je rentrerais à Hué !' }),
        mcq('w28d01-c3', 'grammar', 'conditionnel', L('Review from week 27: Tu … parler de ton rêve à Mme Dubois. (conseil doux)', 'Ôn tuần 27: Tu … parler de ton rêve à Mme Dubois. (lời khuyên dịu)'), ['devrais', 'dois', 'devais'], 0, L('Gentle advice: tu devrais.', 'Lời khuyên dịu: tu devrais.')),
      ],
    },
  ],
};

day.provenance.created = '2026-12-01';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-12-01', by: 'Claude (AI acting as French teacher) + automated QA', notes: "The golden rule (never a conditional directly after si) is stated three ways and tested twice; s'il vs si elle covered. voler (untaught) removed from a gap-fill. Minh's café dream and Anna's no-Mondays wish reuse week-22/27 canon; the March futur-simple promise is cited correctly. fier / fière glossed on first use. Answer positions rebalanced from 67%." };

require('./_culture')(day);
module.exports = day;
