// Week 43 · Day 5 — Speaking: imagining other histories — mixed si clauses (si + plus-que-parfait → conditionnel présent: a past cause, a present result; si + imparfait → conditionnel passé: a permanent trait, a past result); launching and answering a hypothesis in conversation (Et si… ?, Imaginons que… , Dans ce cas…, Ça aurait changé quoi ?). Culture: the word uchronie (Renouvier, 1876), the Eiffel Tower that was meant to come down (its permit ran to 1909; science and radio saved it), Waterloo (18 June 1815). AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-uchronie', fr: 'uchronie', pos: 'noun', gender: 'f', article: 'l’', plural: 'uchronies', ipa: 'y.kʁɔ.ni', en: 'alternate history (a story where history went differently)', vi: 'lịch sử giả tưởng (câu chuyện nơi lịch sử diễn ra khác đi)',
    ex: { fr: 'Une uchronie commence souvent par « et si… ? ».', en: 'An alternate history often begins with “what if…?”.', vi: 'Một câu chuyện lịch sử giả tưởng thường bắt đầu bằng « nếu như… ? ».' }, note: L('ch = [k] here. A word created by the philosopher Charles Renouvier (1876), from the Greek « no time », like utopie (« no place »).', 'ch đọc là [k]. Từ do triết gia Charles Renouvier tạo ra (1876), từ tiếng Hy Lạp « không thời gian », giống utopie (« không nơi chốn »).') },
  { id: 'v-demonter', fr: 'démonter', pos: 'verb', ipa: 'de.mɔ̃.te', en: 'to take down, to dismantle', vi: 'tháo dỡ',
    ex: { fr: 'On devait démonter la tour Eiffel après vingt ans.', en: 'The Eiffel Tower was supposed to be taken down after twenty years.', vi: 'Tháp Eiffel lẽ ra phải bị tháo dỡ sau hai mươi năm.' }, note: L('The opposite: monter (to put together), or construire.', 'Trái nghĩa: monter (lắp ráp), hoặc construire.') },
  { id: 'v-antenne', fr: 'antenne', pos: 'noun', gender: 'f', article: 'l’', plural: 'antennes', ipa: 'ɑ̃.tɛn', en: 'aerial, antenna', vi: 'ăng-ten',
    ex: { fr: 'Au sommet de la tour, il y a des antennes de radio et de télévision.', en: 'At the top of the tower there are radio and television aerials.', vi: 'Trên đỉnh tháp có các ăng-ten phát thanh và truyền hình.' }, note: null },
  { id: 'v-bataille', fr: 'bataille', pos: 'noun', gender: 'f', article: 'la', plural: 'batailles', ipa: 'ba.taj', en: 'battle', vi: 'trận đánh',
    ex: { fr: 'La bataille de Waterloo a eu lieu le 18 juin 1815.', en: 'The battle of Waterloo took place on 18 June 1815.', vi: 'Trận Waterloo diễn ra ngày 18 tháng sáu năm 1815.' }, note: L('In French, « Waterloo ! » also means a total defeat.', 'Trong tiếng Pháp, « Waterloo ! » còn có nghĩa là một thất bại hoàn toàn.') },
  { id: 'v-empereur', fr: 'empereur / impératrice', pos: 'noun', gender: 'm', article: 'l’', plural: 'empereurs', ipa: 'ɑ̃.pʁœʁ', en: 'emperor / empress', vi: 'hoàng đế / hoàng hậu',
    ex: { fr: 'Napoléon Ier est devenu empereur en 1804.', en: 'Napoleon I became emperor in 1804.', vi: 'Napoléon Đệ Nhất trở thành hoàng đế năm 1804.' }, note: null },
  { id: 'v-imaginons-que', fr: 'imaginons que', pos: 'expression', ipa: 'i.ma.ʒi.nɔ̃ kə', en: 'let’s imagine that', vi: 'hãy tưởng tượng rằng',
    ex: { fr: 'Imaginons que tu as gagné au Loto. Tu fais quoi ?', en: 'Let’s imagine you’ve won the lottery. What do you do?', vi: 'Hãy tưởng tượng là cậu trúng xổ số. Cậu làm gì?' }, note: L('In conversation, often followed by the indicative. Then continue with dans ce cas (in that case) + conditionnel or futur.', 'Khi trò chuyện, thường theo sau là trần thuật. Rồi tiếp tục với dans ce cas (trong trường hợp đó) + conditionnel hoặc futur.') },
  { id: 'v-dans-ce-cas', fr: 'dans ce cas', pos: 'expression', ipa: 'dɑ̃ sə ka', en: 'in that case', vi: 'trong trường hợp đó',
    ex: { fr: 'Il pleut ? Dans ce cas, on reste au café.', en: 'It’s raining? In that case, we stay at the café.', vi: 'Trời mưa à? Trong trường hợp đó, mình ở lại quán.' }, note: null },
];

const day = {
  ...meta(43, 5, 'b2', L('« Et si… ? » — playing with history', '« Et si… ? » — chơi với lịch sử')),
  prerequisites: ['fr-b2-w43-d04'],
  outcomes: [
    { id: 'o-si-mixte', ...L('Use mixed si clauses: si + plus-que-parfait → conditionnel présent (a past cause, a present result) and si + imparfait → conditionnel passé (a lasting trait, a past result).', 'Dùng câu si hỗn hợp: si + plus-que-parfait → conditionnel hiện tại (nguyên nhân quá khứ, kết quả hiện tại) và si + imparfait → conditionnel quá khứ (đặc điểm lâu dài, kết quả quá khứ).') },
    { id: 'o-speculate', ...L('Launch, develop and answer a hypothesis in conversation: Et si… ?, Imaginons que…, Dans ce cas…, Ça aurait changé quoi ?', 'Khởi xướng, phát triển và trả lời một giả định khi trò chuyện: Et si… ?, Imaginons que…, Dans ce cas…, Ça aurait changé quoi ?') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w43d05-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 5, 60: 7 }, outcomes: ['o-speculate'],
      title: L('New words: history, otherwise', 'Từ mới: lịch sử, theo một cách khác'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w43d05-v-match', 'vocabulary', 'culture', L('Match each word with its meaning.', 'Nối mỗi từ với nghĩa của nó.'),
          [['l’uchronie', L('alternate history', 'lịch sử giả tưởng')], ['démonter', L('to take down', 'tháo dỡ')], ['l’antenne', L('aerial', 'ăng-ten')], ['la bataille', L('battle', 'trận đánh')],
           ['l’empereur', L('emperor', 'hoàng đế')], ['dans ce cas', L('in that case', 'trong trường hợp đó')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w43d05-v-e1', 'vocabulary', 'culture', L('A French friend says after an exam: « C’était mon Waterloo. » He means…', 'Một người bạn Pháp nói sau kỳ thi: « C’était mon Waterloo. » Anh ấy muốn nói…'), ['it was a total defeat', 'it was a great victory', 'it was in Belgium'], 0, L('Waterloo = a crushing defeat, since Napoleon’s last battle.', 'Waterloo = thất bại nặng nề, từ trận đánh cuối cùng của Napoléon.'), { optionsVi: ['đó là một thất bại hoàn toàn', 'đó là một chiến thắng lớn', 'chuyện đó ở Bỉ'] }),
      ],
    },
    {
      id: 'w43d05-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 9, 60: 12 }, outcomes: ['o-si-mixte', 'o-speculate'],
      title: L('Grammar for interaction: mixing the times', 'Ngữ pháp giao tiếp: trộn các thời'),
      grammarTopic: { id: 'g-si-mixte', level: 'b2', title: L('Mixed si clauses (past cause → present result; lasting trait → past result); speculating in conversation', 'Câu si hỗn hợp (nguyên nhân quá khứ → kết quả hiện tại; đặc điểm lâu dài → kết quả quá khứ); giả định khi trò chuyện') },
      steps: [
        info('w43d05-g-i1', L('When the cause and the result are not in the same time', 'Khi nguyên nhân và kết quả không cùng thời'), [
          { t: 'table', head: [L('Pattern', 'Mẫu câu'), L('Meaning', 'Nghĩa'), L('Example', 'Ví dụ')], rows: [
            ['si + plus-que-parfait → conditionnel présent', L('a past cause, a result now', 'nguyên nhân quá khứ, kết quả hiện tại'), 'Si on avait démonté la tour en 1909, Paris serait différent aujourd’hui.'],
            ['si + imparfait → conditionnel passé', L('a lasting trait, a past result', 'đặc điểm lâu dài, kết quả quá khứ'), 'Si Minh n’avait pas peur du vide, il serait monté au sommet du Mont.']] },
          { t: 'p', text: L('Choose each verb for its own time: the si clause says WHEN the condition is (past event, or always true); the main clause says WHEN the result is (now, or then). Words like aujourd’hui, maintenant, hier, l’an dernier help you decide.', 'Chọn từng động từ theo thời của nó: mệnh đề si cho biết điều kiện ở THỜI nào (sự việc quá khứ, hay luôn đúng); mệnh đề chính cho biết kết quả ở THỜI nào (bây giờ, hay khi đó). Các từ như aujourd’hui, maintenant, hier, l’an dernier giúp bạn quyết định.') },
          { t: 'table', head: [L('In conversation', 'Khi trò chuyện'), L('Use', 'Cách dùng')], rows: [
            ['Et si… ? (+ imparfait / plus-que-parfait)', L('launch a hypothesis', 'khởi xướng một giả định')],
            ['Imaginons que… · Supposons que…', L('set a scene: imaginons que + indicative in speech; supposons que + subjunctive (supposons qu’il ait gagné)', 'dựng một tình huống: imaginons que + trần thuật khi nói; supposons que + subjonctif (supposons qu’il ait gagné)')],
            ['Dans ce cas… · À ce moment-là…', L('draw the consequence', 'rút ra hệ quả')],
            ['Ça aurait changé quoi ? · Et alors ?', L('push the other person further', 'đẩy người kia nghĩ xa hơn')]] },
          { t: 'mistakes', rows: [
            ['Si on avait démonté la tour, Paris aurait été différent aujourd’hui.', 'Si on avait démonté la tour, Paris serait différent aujourd’hui.', L('aujourd’hui → the result is now: conditionnel présent.', 'aujourd’hui → kết quả ở hiện tại: conditionnel hiện tại.')],
            ['Si Napoléon aurait gagné…', 'Si Napoléon avait gagné…', L('Never a conditionnel after si.', 'Không bao giờ dùng conditionnel sau si.')]] },
        ]),
        mcq('w43d05-g-e1', 'grammar', 'si-clauses', L('« Si Linh n’était pas venue à Lyon, elle ne … pas français aujourd’hui. » (parler)', '« Si Linh n’était pas venue à Lyon, elle ne … pas français aujourd’hui. » (parler) (Nếu Linh không đến Lyon, hôm nay cô sẽ không nói được tiếng Pháp.)'), ['parlerait', 'aurait parlé', 'parlera'], 0, L('Past cause, result now (aujourd’hui) → conditionnel présent.', 'Nguyên nhân quá khứ, kết quả hiện tại (aujourd’hui) → conditionnel hiện tại.')),
        mcq('w43d05-g-e2', 'grammar', 'si-clauses', L('« Si Minh n’avait pas peur du vide, il … au sommet du Mont l’été dernier. » (monter)', '« Si Minh n’avait pas peur du vide, il … au sommet du Mont l’été dernier. » (monter) (Nếu Minh không sợ độ cao, hè năm ngoái anh đã leo lên đỉnh núi Mont.)'), ['monterait', 'serait monté', 'était monté'], 1, L('A lasting trait (imparfait), a past result (l’été dernier) → conditionnel passé.', 'Đặc điểm lâu dài (imparfait), kết quả quá khứ (l’été dernier) → conditionnel quá khứ.')),
        text('w43d05-g-e3', 'grammar', 'si-clauses', L('Complete with être (conditionnel présent): « Si on avait démonté la tour Eiffel en 1909, Paris ___ différent aujourd’hui. »', 'Hoàn thành với être (conditionnel hiện tại): « Si on avait démonté la tour Eiffel en 1909, Paris ___ différent aujourd’hui. » (Nếu người ta tháo dỡ tháp Eiffel năm 1909, Paris hôm nay sẽ khác.)'), ['serait'], L('Result now → serait.', 'Kết quả hiện tại → serait.'), { frame: 'Si on avait démonté la tour Eiffel en 1909, Paris ___ différent aujourd’hui.' }),
        mcq('w43d05-g-e4', 'grammar', 'si-clauses', L('« Et si Napoléon … à Waterloo ? »', '« Et si Napoléon … à Waterloo ? » (Nếu Napoléon thắng ở Waterloo thì sao?)'), ['aurait gagné', 'avait gagné', 'gagnerait'], 1, L('Et si + plus-que-parfait: a past that did not happen.', 'Et si + plus-que-parfait: một quá khứ đã không xảy ra.')),
        order('w43d05-g-e5', 'grammar', 'si-clauses', L('Put in order: “In that case, we would speak another language today.”', 'Sắp xếp: “Trong trường hợp đó, ngày nay chúng ta sẽ nói một ngôn ngữ khác.”'),
          ['Dans ce cas,', 'nous parlerions', 'une autre langue', 'aujourd’hui.'], L('dans ce cas + conditionnel présent for a result now.', 'dans ce cas + conditionnel hiện tại cho kết quả hiện tại.'), ['une autre langue', 'aujourd’hui.', 'Dans ce cas,', 'nous parlerions']),
        match('w43d05-g-e6', 'grammar', 'si-clauses', L('Match each beginning with the right ending.', 'Nối mỗi phần đầu với phần kết đúng.'),
          [['Si j’avais pris le train de 8 h,', L('je serais à Paris maintenant.', 'je serais à Paris maintenant.')], ['Si j’étais plus courageux,', L('je serais monté hier.', 'je serais monté hier.')], ['Si j’ai le temps demain,', L('je viendrai.', 'je viendrai.')]],
          L('Look at the time words: maintenant, hier, demain.', 'Nhìn các từ chỉ thời gian: maintenant, hier, demain.')),
      ],
    },
    {
      id: 'w43d05-pron', type: 'pronunciation', skill: 'pronunciation', minutes: { 45: 6, 60: 8 }, outcomes: ['o-speculate'],
      title: L('Pronunciation: the rhythm of a long si sentence', 'Phát âm: nhịp của một câu si dài'),
      steps: [
        info('w43d05-p-i1', L('Two groups, one rise and one fall', 'Hai nhóm, một lên một xuống'), [
          { t: 'p', text: L('A si sentence is said in two rhythmic groups. The voice rises at the end of the si clause (the condition is not finished) and falls at the end of the main clause: « Si on avait démonté la tour ↗ | Paris serait différent ↘. » In fast speech, words join: « s’il avait » [si.la.vɛ], « on‿aurait » [ɔ̃.n‿ɔ.ʁɛ].', 'Câu si được nói thành hai nhóm nhịp. Giọng lên ở cuối mệnh đề si (điều kiện chưa xong) và xuống ở cuối mệnh đề chính: « Si on avait démonté la tour ↗ | Paris serait différent ↘. » Khi nói nhanh, các từ nối với nhau: « s’il avait » [si.la.vɛ], « on‿aurait » [ɔ̃.n‿ɔ.ʁɛ].') },
        ]),
        mcq('w43d05-p-e1', 'pronunciation', 'sounds', L('Listen. Is there a liaison between « on » and « aurait »?', 'Nghe. Có nối âm giữa « on » và « aurait » không?'), ['Yes: [ɔ̃.n‿ɔ.ʁɛ]', 'No: [ɔ̃ ɔ.ʁɛ]'], 0, L('on + vowel: compulsory liaison.', 'on + nguyên âm: bắt buộc nối âm.'), { audio: 'Dans ce cas, on aurait gagné.', optionsVi: ['Có: [ɔ̃.n‿ɔ.ʁɛ]', 'Không: [ɔ̃ ɔ.ʁɛ]'] }),
        mcq('w43d05-p-e2', 'pronunciation', 'si-clauses', L('Listen. Which form do you hear in the main clause?', 'Nghe. Bạn nghe thấy dạng nào ở mệnh đề chính?'), ['serait', 'serait allé'], 0, L('serait + an adjective: a present result.', 'serait + tính từ: kết quả hiện tại.'), { audio: 'Si on avait démonté la tour, Paris serait différent.' }),
        dictation('w43d05-p-dict1', 'Et si Napoléon avait gagné à Waterloo ?', L('Et si + plus-que-parfait; Waterloo [wa.tɛʁ.lo].', 'Et si + plus-que-parfait; Waterloo [wa.tɛʁ.lo].')),
      ],
    },
    {
      id: 'w43d05-listen', type: 'listening', skill: 'listening', minutes: { 45: 10, 60: 13 }, outcomes: ['o-si-mixte', 'o-speculate'],
      title: L('Listening: the uchronia game', 'Nghe: trò chơi lịch sử giả tưởng'),
      steps: [
        { id: 'w43d05-l-d1', kind: 'dialogue', heading: L('« Et si… ? » à la terrasse', '« Nếu như… ? » ở sân hiên'), context: L('Friday 20 August, 17 h 30, at Karim’s café. Karim’s evening shift starts at 19 h, so he sits with Hugo, Linh, Yuki, Minh and Bastien. Thu is flying back from Hanoi to Paris today.', 'Thứ sáu, ngày 20 tháng tám, 17 giờ 30, ở quán cà phê của Karim. Ca tối của Karim bắt đầu lúc 19 giờ, nên anh ngồi cùng Hugo, Linh, Yuki, Minh và Bastien. Hôm nay Thu bay từ Hà Nội về Paris.'), lines: [
          { sp: 'Hugo', fr: 'J’ai un jeu pour vous : l’uchronie. Un événement de l’histoire, et on imagine qu’il s’est passé autrement. Premier sujet : et si on avait démonté la tour Eiffel ?', en: 'I have a game for you: uchronia. An event in history, and we imagine it went differently. First topic: what if the Eiffel Tower had been taken down?', vi: 'Mình có một trò chơi: lịch sử giả tưởng. Một sự kiện lịch sử, và ta tưởng tượng nó đã diễn ra khác đi. Chủ đề đầu tiên: nếu người ta đã tháo dỡ tháp Eiffel thì sao?' },
          { sp: 'Yuki', fr: 'Démonter la tour Eiffel ? Pourquoi ?', en: 'Take down the Eiffel Tower? Why?', vi: 'Tháo dỡ tháp Eiffel á? Vì sao?' },
          { sp: 'Bastien', fr: 'Au début, elle n’était pas prévue pour toujours. Eiffel avait une autorisation de vingt ans, jusqu’en 1909. Pour la sauver, il a montré qu’elle était utile pour la science, surtout pour la TSF, la télégraphie sans fil, l’ancêtre de la radio : on a mis des antennes au sommet.', en: 'At first it wasn’t planned to last for ever. Eiffel had a twenty-year permit, until 1909. To save it, he showed it was useful for science, especially for wireless telegraphy, the ancestor of radio: aerials were put up at the top.', vi: 'Ban đầu, nó không được dự tính tồn tại mãi mãi. Eiffel có giấy phép hai mươi năm, đến năm 1909. Để cứu nó, ông chứng minh nó có ích cho khoa học, nhất là cho vô tuyến điện báo, tổ tiên của radio: người ta lắp ăng-ten trên đỉnh.' },
          { sp: 'Minh', fr: 'Donc, si on n’avait pas inventé la radio, Paris n’aurait peut-être plus de tour aujourd’hui !', en: 'So if radio hadn’t been invented, Paris might not have a tower today!', vi: 'Vậy nếu không phát minh ra radio, có lẽ hôm nay Paris không còn tháp nữa!' },
          { sp: 'Linh', fr: 'Et Thu n’aurait pas pris de photos du feu d’artifice du 14 Juillet depuis le quai !', en: 'And Thu wouldn’t have taken photos of the 14 July fireworks from the quay!', vi: 'Và Thu đã chẳng chụp được ảnh pháo hoa ngày 14 tháng bảy từ bờ kè!' },
          { sp: 'Karim', fr: 'Deuxième sujet, pour moi : et si Napoléon avait gagné à Waterloo ?', en: 'Second topic, for me: what if Napoleon had won at Waterloo?', vi: 'Chủ đề thứ hai, của mình: nếu Napoléon thắng ở Waterloo thì sao?' },
          { sp: 'Hugo', fr: 'Imaginons qu’il a gagné, le 18 juin 1815. Dans ce cas, il serait resté empereur… pour combien de temps ? Les grands pays d’Europe étaient contre lui.', en: 'Let’s imagine he won, on 18 June 1815. In that case he would have stayed emperor… for how long? The great powers of Europe were against him.', vi: 'Hãy tưởng tượng ông đã thắng, ngày 18 tháng sáu năm 1815. Trong trường hợp đó, ông sẽ vẫn là hoàng đế… nhưng được bao lâu? Các cường quốc châu Âu đều chống lại ông.' },
          { sp: 'Yuki', fr: 'Ça aurait changé quoi, pour nous, aujourd’hui ?', en: 'What would it have changed for us, today?', vi: 'Điều đó sẽ thay đổi gì với chúng ta, hôm nay?' },
          { sp: 'Bastien', fr: 'Honnêtement ? On ne peut pas savoir. Une uchronie, c’est un jeu, pas une preuve. Mais j’aime bien ce jeu : il oblige à connaître l’histoire vraie.', en: 'Honestly? We can’t know. An alternate history is a game, not a proof. But I like this game: it forces you to know the real history.', vi: 'Thật lòng mà nói? Không thể biết được. Lịch sử giả tưởng là một trò chơi, không phải bằng chứng. Nhưng mình thích trò này: nó buộc ta phải biết lịch sử thật.' },
          { sp: 'Linh', fr: 'Oh, un message de Thu : « Je suis à l’aéroport de Hanoï. Si l’avion n’avait pas eu de retard, je serais déjà dans le ciel ! »', en: 'Oh, a message from Thu: “I’m at Hanoi airport. If the plane hadn’t been delayed, I’d already be in the sky!”', vi: 'Ồ, tin nhắn của Thu: « Chị đang ở sân bay Hà Nội. Nếu máy bay không trễ, giờ này chị đã ở trên trời rồi! »' }],
          glossary: [['honnêtement', L('honestly', 'thật lòng mà nói')], ['obliger à', L('to force to, to make (someone do)', 'buộc phải')], ['prévu', L('planned (from prévoir)', 'được dự tính (từ prévoir)')], ['un événement', L('an event', 'một sự kiện')], ['une autorisation', L('a permit, an authorisation', 'giấy phép')], ['sauver', L('to save', 'cứu')], ['utile', L('useful', 'có ích')], ['le quai', L('the quay, the riverbank', 'bờ kè, bến')], ['avoir du retard', L('to be delayed', 'bị trễ')]] },
        mcq('w43d05-l-q1', 'listening', 'culture', L('Why was the Eiffel Tower at risk of being taken down?', 'Vì sao tháp Eiffel từng có nguy cơ bị tháo dỡ?'), ['It was too old', 'Eiffel’s permit only ran for twenty years, until 1909', 'Parisians voted against it'], 1, L('une autorisation de vingt ans, jusqu’en 1909.', 'giấy phép hai mươi năm, đến năm 1909.'), { optionsVi: ['Nó quá cũ', 'Giấy phép của Eiffel chỉ có hai mươi năm, đến năm 1909', 'Người Paris bỏ phiếu chống'] }),
        mcq('w43d05-l-q2', 'listening', 'culture', L('What helped to save it?', 'Điều gì giúp cứu nó?'), ['Its usefulness for science, especially radio', 'A famous song', 'The 14 July fireworks'], 0, L('il a montré qu’elle était utile pour la science, surtout pour la radio.', 'ông chứng minh nó có ích cho khoa học, nhất là phát thanh.'), { optionsVi: ['Sự hữu ích cho khoa học, nhất là phát thanh', 'Một bài hát nổi tiếng', 'Pháo hoa ngày 14 tháng bảy'] }),
        mcq('w43d05-l-q3', 'listening', 'si-clauses', L('Minh: « si on n’avait pas inventé la radio, Paris n’aurait peut-être plus de tour aujourd’hui. » Which pattern?', 'Minh: « si on n’avait pas inventé la radio, Paris n’aurait peut-être plus de tour aujourd’hui. » Mẫu câu nào?'), ['a past cause → a present result (conditionnel présent)', 'si + présent → futur', 'si + imparfait → conditionnel présent'], 0, L('plus-que-parfait + n’aurait (conditionnel présent) + aujourd’hui: mixed.', 'plus-que-parfait + n’aurait (conditionnel hiện tại) + aujourd’hui: hỗn hợp.'), { optionsVi: ['nguyên nhân quá khứ → kết quả hiện tại (conditionnel hiện tại)', 'si + hiện tại → futur', 'si + imparfait → conditionnel hiện tại'] }),
        mcq('w43d05-l-q4', 'listening', 'culture', L('When did the battle of Waterloo take place?', 'Trận Waterloo diễn ra khi nào?'), ['14 July 1789', '18 June 1815', '11 November 1918'], 1, L('le 18 juin 1815.', 'ngày 18 tháng sáu năm 1815.'), { optionsVi: ['ngày 14 tháng bảy năm 1789', 'ngày 18 tháng sáu năm 1815', 'ngày 11 tháng mười một năm 1918'] }),
        mcq('w43d05-l-q5', 'listening', 'debate', L('What is Bastien’s opinion of alternate history?', 'Bastien nghĩ gì về lịch sử giả tưởng?'), ['It proves what would have happened', 'It is a game, not a proof — but it makes you learn real history', 'It is a waste of time'], 1, L('c’est un jeu, pas une preuve… il oblige à connaître l’histoire vraie.', 'đó là trò chơi, không phải bằng chứng… nó buộc ta biết lịch sử thật.'), { optionsVi: ['Nó chứng minh điều lẽ ra đã xảy ra', 'Đó là trò chơi, không phải bằng chứng — nhưng nó giúp ta học lịch sử thật', 'Đó là phí thời gian'] }),
        mcq('w43d05-l-q6', 'listening', 'si-clauses', L('Thu: « Si l’avion n’avait pas eu de retard, je serais déjà dans le ciel. » Where is she now?', 'Thu: « Si l’avion n’avait pas eu de retard, je serais déjà dans le ciel. » Giờ cô đang ở đâu?'), ['In the plane', 'Still at Hanoi airport — the plane is delayed', 'In Paris'], 1, L('Past cause (the delay) → present result (she is not in the sky yet).', 'Nguyên nhân quá khứ (trễ chuyến) → kết quả hiện tại (cô chưa ở trên trời).'), { optionsVi: ['Trên máy bay', 'Vẫn ở sân bay Hà Nội — máy bay bị trễ', 'Ở Paris'] }),
        dictation('w43d05-l-dict1', 'Une uchronie, c’est un jeu, pas une preuve.', L('uchronie [y.kʁɔ.ni]: ch = [k].', 'uchronie [y.kʁɔ.ni]: ch = [k].')),
      ],
    },
    {
      id: 'w43d05-speak', type: 'speaking', skill: 'speaking', minutes: { 45: 10, 60: 13 }, outcomes: ['o-si-mixte', 'o-speculate'],
      title: L('Speaking: your turn to rewrite history', 'Nói: đến lượt bạn viết lại lịch sử'),
      steps: [
        { id: 'w43d05-s1', kind: 'speak', skill: 'speaking',
          prompt: L('Launch an uchronia about a famous French place. Use Et si… + plus-que-parfait, then draw a consequence for today.', 'Khởi xướng một câu chuyện lịch sử giả tưởng về một địa danh nổi tiếng của Pháp. Dùng Et si… + plus-que-parfait, rồi rút ra một hệ quả cho hôm nay.'),
          question: 'À toi ! Propose un sujet d’uchronie.', reference: 'Et si Louis XIV n’avait pas fait construire Versailles ? Dans ce cas, le château n’existerait pas, et Mei aurait choisi un autre joyau !' },
        { id: 'w43d05-s2', kind: 'speak', skill: 'speaking',
          prompt: L('Someone gives a hypothesis. Push them further with « Ça aurait changé quoi ? » and give your own answer with a conditionnel.', 'Ai đó đưa ra một giả định. Đẩy họ nghĩ xa hơn với « Ça aurait changé quoi ? » và nêu câu trả lời của bạn bằng conditionnel.'),
          question: 'Et si les sœurs Tatin n’avaient pas fait d’erreur ?', reference: 'Ça aurait changé quoi ? Eh bien, aujourd’hui, on mangerait une tarte aux pommes normale, et Lamotte-Beuvron serait moins célèbre !' },
        { id: 'w43d05-s3', kind: 'speak', skill: 'speaking',
          prompt: L('Talk about yourself with a mixed si clause: a lasting trait (si + imparfait) and a past result (conditionnel passé).', 'Nói về bản thân bằng câu si hỗn hợp: một đặc điểm lâu dài (si + imparfait) và một kết quả quá khứ (conditionnel quá khứ).'),
          question: 'Tu as une qualité ou un défaut qui a changé ta vie ?', reference: 'Si j’étais moins timide, j’aurais parlé plus tôt en classe. Mais si je n’étais pas venue à Lyon, je serais encore plus timide aujourd’hui !' },
        { id: 'w43d05-s4', kind: 'speak', skill: 'speaking', optional45: true,
          prompt: L('Close the game honestly: say what an uchronia can and cannot do, like Bastien.', 'Kết thúc trò chơi một cách trung thực: nói lịch sử giả tưởng có thể và không thể làm gì, giống Bastien.'),
          question: 'Alors, on peut vraiment savoir ce qui serait arrivé ?', reference: 'Non, on ne peut pas savoir : c’est un jeu, pas une preuve. Mais il nous fait apprendre l’histoire vraie, et ça, c’est utile.' },
      ],
    },
    {
      id: 'w43d05-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 5, 60: 7 }, outcomes: ['o-si-mixte'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        mcq('w43d05-c1', 'grammar', 'si-clauses', L('« Si j’avais dormi cette nuit, je … moins fatiguée maintenant. »', '« Si j’avais dormi cette nuit, je … moins fatiguée maintenant. » (Nếu đêm qua ngủ được, giờ mình sẽ đỡ mệt hơn.)'), ['serais', 'aurais été', 'étais'], 0, L('maintenant → a present result: serais.', 'maintenant → kết quả hiện tại: serais.')),
        mcq('w43d05-c2', 'vocabulary', 'culture', L('Who created the word « uchronie »?', 'Ai tạo ra từ « uchronie »?'), ['Pascal', 'Charles Renouvier, in 1876', 'Napoléon'], 1, L('The philosopher Charles Renouvier (1876), on the model of utopie.', 'Triết gia Charles Renouvier (1876), theo mẫu của utopie.'), { optionsVi: ['Pascal', 'Charles Renouvier, năm 1876', 'Napoléon'] }),
        mcq('w43d05-c3', 'grammar', 'si-clauses', L('« Si Karim n’était pas si gentil, il … pour les questions mardi dernier. » (ne pas venir)', '« Si Karim n’était pas si gentil, il … pour les questions mardi dernier. » (ne pas venir) (Nếu Karim không tốt bụng như thế, thứ ba tuần trước anh đã chẳng đến dự phần hỏi đáp.)'), ['ne viendrait pas', 'ne serait pas venu', 'n’était pas venu'], 1, L('A lasting trait (imparfait), a past result (mardi) → conditionnel passé.', 'Đặc điểm lâu dài (imparfait), kết quả quá khứ (thứ ba) → conditionnel quá khứ.')),
        text('w43d05-c4', 'vocabulary', 'culture', L('Until which year did Eiffel’s permit for the tower run? (digits)', 'Giấy phép của Eiffel cho tòa tháp có hiệu lực đến năm nào? (chữ số)'), ['1909'], L('Twenty years after the 1889 World’s Fair.', 'Hai mươi năm sau Triển lãm Thế giới 1889.')),
      ],
    },
  ],
};

day.provenance.created = '2026-12-02';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-12-02', by: 'Claude (AI acting as French teacher) + automated QA', notes: "Mixed si clauses and speculating in conversation (Et si… ?, imaginons que, dans ce cas, ça aurait changé quoi ?). Story: the uchronia game at Karim's café, Friday 20 August, 17 h 30 (before his 19 h shift); Thu's delayed flight. Culture: Renouvier's « uchronie » (1876), the Eiffel Tower's twenty-year permit (to 1909) and wireless telegraphy, Waterloo (18 June 1815), Napoleon emperor (1804). Review: an item with two correct answers (bare « mardi ») → mardi dernier; **supposons que takes the subjunctive** — rule corrected; Vietnamese glosses of present results used đã (past) → sẽ; « radio » for 1909 → la TSF, l'ancêtre de la radio; « toujours » → souvent; fait construire Versailles; installer (untaught) replaced; an absolute about Europe softened." };

module.exports = day;
