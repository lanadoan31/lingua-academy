// Week 52 · Day 5 — DELF B2 preparation, final week: the last mock oral in the FEI format (two subjects drawn, one chosen, 30 minutes of preparation; monologue 5 to 7 minutes; débat 10 to 13 minutes) and a self-assessment checklist based on the criteria named in the manual — not a mark. Tools: nuancing a strong claim (Sans aller jusqu'à dire que…, … ; Il me semble excessif de dire que… ; Je dirais plutôt que…). Story: Friday 22 October, 18 h, at Karim's café: Yuki's mock oral, Minh as examiner, Linh keeping time. Culture: the theft of the Mona Lisa (La Joconde) from the Louvre on 21 August 1911 by Vincenzo Peruggia, an Italian who had worked at the museum, and its recovery in Florence in 1913 — the theft made the painting world-famous; free admission to the permanent collections of national museums for young EU residents under 26. DELF facts: docs/DELF_B2_FACTS.md. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-voler', fr: 'voler', pos: 'verb', ipa: 'vɔ.le', en: 'to steal (also: to fly)', vi: 'ăn trộm (cũng có nghĩa: bay)',
    ex: { fr: 'En 1911, on a volé la Joconde.', en: 'In 1911, the Mona Lisa was stolen.', vi: 'Năm 1911, bức Mona Lisa bị đánh cắp.' }, note: L('le vol = the theft (also: the flight); le voleur = the thief.', 'le vol = vụ trộm (cũng có nghĩa: chuyến bay); le voleur = kẻ trộm.') },
  { id: 'v-gardien', fr: 'gardien', pos: 'noun', gender: 'm', article: 'le', plural: 'gardiens', ipa: 'ɡaʁ.djɛ̃', en: 'guard, attendant (in a museum)', vi: 'người bảo vệ, nhân viên trông coi (bảo tàng)',
    ex: { fr: 'Le gardien a remarqué que le tableau avait disparu.', en: 'The guard noticed that the painting had disappeared.', vi: 'Người bảo vệ nhận ra bức tranh đã biến mất.' }, note: L('Feminine gardienne.', 'Giống cái gardienne.') },
  { id: 'v-file-attente', fr: 'file d’attente', pos: 'noun', gender: 'f', article: 'la', plural: 'files d’attente', ipa: 'fil da.tɑ̃t', en: 'queue, line', vi: 'hàng người xếp chờ',
    ex: { fr: 'La file d’attente devant le musée est très longue.', en: 'The queue outside the museum is very long.', vi: 'Hàng người chờ trước bảo tàng rất dài.' }, note: null },
  { id: 'v-excessif', fr: 'excessif', pos: 'adjective', ipa: 'ɛk.se.sif', en: 'excessive, going too far', vi: 'quá mức, thái quá',
    ex: { fr: 'Il me semble excessif de dire que l’art n’intéresse personne.', en: 'It seems to me going too far to say that art interests nobody.', vi: 'Tôi thấy thật quá đáng khi nói rằng nghệ thuật không ai quan tâm.' }, note: L('Feminine excessive.', 'Giống cái excessive.') },
];

const day = {
  ...meta(52, 5, 'b2', L('The last mock oral — the stolen Mona Lisa', 'Buổi thi nói thử cuối cùng — bức Mona Lisa bị đánh cắp')),
  prerequisites: ['fr-delf-b2-w52-d04'],
  outcomes: [
    { id: 'o-po-blanc', ...L('Go through a full mock oral and assess it with a checklist based on the manual’s criteria (not a mark).', 'Thực hiện một buổi thi nói thử trọn vẹn và tự đánh giá bằng bảng kiểm dựa trên tiêu chí của sổ tay (không phải điểm số).') },
    { id: 'o-nuancer-fort', ...L('Nuance a strong claim without giving up your view.', 'Làm dịu một nhận định mạnh mà không từ bỏ quan điểm.') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w52d05-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 5, 60: 7 }, outcomes: ['o-po-blanc'],
      title: L('New words: at the museum', 'Từ mới: ở bảo tàng'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w52d05-v-match', 'vocabulary', 'culture', L('Match each word with its meaning.', 'Nối mỗi từ với nghĩa của nó.'),
          [['voler', L('to steal', 'ăn trộm')], ['le gardien', L('museum guard', 'người bảo vệ')], ['la file d’attente', L('queue', 'hàng người chờ')], ['excessif', L('going too far', 'quá mức')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
      ],
    },
    {
      id: 'w52d05-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 9, 60: 12 }, outcomes: ['o-nuancer-fort'],
      title: L('Toning down a strong claim', 'Làm dịu một nhận định mạnh'),
      grammarTopic: { id: 'g-nuancer-fort', level: 'b2', title: L('Toning down a strong claim in the débat: Sans aller jusqu’à dire que…, je pense que… ; Il me semble excessif de dire que… ; Je dirais plutôt que… ; C’est vrai dans certains cas, mais…', 'Làm dịu một nhận định mạnh trong tranh luận: Sans aller jusqu’à dire que…, je pense que… ; Il me semble excessif de dire que… ; Je dirais plutôt que… ; C’est vrai dans certains cas, mais…') },
      steps: [
        info('w52d05-g-i1', L('Between yes and no', 'Giữa có và không'), [
          { t: 'table', head: [L('Phrase', 'Cách nói'), L('Use', 'Cách dùng'), L('Example', 'Ví dụ')], rows: [
            ['Sans aller jusqu’à dire que…, …', L('partly agree, but not completely', 'đồng ý một phần, không hoàn toàn'), 'Sans aller jusqu’à dire que les musées doivent être gratuits, je pense qu’ils doivent être abordables.'],
            ['Il me semble excessif de dire que…', L('reject an exaggeration politely', 'bác bỏ một sự phóng đại một cách lịch sự'), 'Il me semble excessif de dire que les jeunes n’aiment pas l’art.'],
            ['Je dirais plutôt que…', L('reformulate in your own terms', 'diễn đạt lại theo cách của mình'), 'Je dirais plutôt que les jeunes y vont autrement.'],
            ['C’est vrai dans certains cas, mais…', L('limit the claim', 'giới hạn nhận định'), 'C’est vrai dans certains cas, mais pas au Louvre.']] },
          { t: 'p', text: L('The manual’s débat criteria include nuance, conceding and defending your view. These phrases are the course’s additions to the manual’s own suggestions.', 'Các tiêu chí tranh luận của sổ tay gồm nói có sắc thái, nhượng bộ và bảo vệ quan điểm. Những cách nói này là phần bổ sung của khóa học cho các gợi ý của sổ tay.') },
        ]),
        mcq('w52d05-g-e1', 'grammar', 'debate', L('The examiner says: « Les jeunes ne vont jamais au musée. » You disagree politely:', 'Giám khảo nói: « Les jeunes ne vont jamais au musée. » Bạn phản đối lịch sự:'), ['C’est complètement idiot.', 'Il me semble excessif de dire qu’ils n’y vont jamais.', 'Oui, jamais.'], 1, L('Reject the exaggeration (« jamais ») politely.', 'Bác bỏ sự phóng đại (« jamais ») một cách lịch sự.')),
        mcq('w52d05-g-e2', 'grammar', 'debate', L('« Sans aller jusqu’à dire que tout … gratuit, je pense que… » (devoir, present)', '« Sans aller jusqu’à dire que tout … gratuit, je pense que… » (devoir, hiện tại)'), ['doit être', 'doivent être', 'devoir être'], 0, L('dire que + indicative is the usual choice here: tout doit être gratuit (tout is singular). After this negative idea you will sometimes read the subjunctive (doive), but the indicative is never wrong.', 'dire que + indicatif là lựa chọn thông thường: tout doit être gratuit (tout là số ít). Sau ý phủ định này đôi khi cũng gặp subjonctif (doive), nhưng indicatif không bao giờ sai.')),
        text('w52d05-g-e3', 'grammar', 'debate', L('Complete: « Je ___ plutôt que les jeunes visitent les musées autrement. » (dire, conditionnel)', 'Điền: « Je ___ plutôt que les jeunes visitent les musées autrement. » (dire, conditionnel)'), ['dirais'], L('Je dirais plutôt que… = I would rather say that…', 'Je dirais plutôt que… = tôi muốn nói đúng hơn là…'), { frame: 'Je ___ plutôt que…' }),
        mcq('w52d05-g-e4', 'grammar', 'debate', L('Which reaction keeps your view while limiting the claim?', 'Câu phản hồi nào giữ quan điểm trong khi giới hạn nhận định?'), ['C’est vrai dans certains cas, mais pas dans les grands musées.', 'Vous avez tout à fait raison.', 'Je ne sais pas.'], 0, L('A limited concession, then « mais ».', 'Một sự nhượng bộ có giới hạn, rồi « mais ».')),
      ],
    },
    {
      id: 'w52d05-pron', type: 'pronunciation', skill: 'pronunciation', minutes: { 45: 6, 60: 8 }, outcomes: ['o-po-blanc'],
      title: L('Pronunciation: the manual’s three points', 'Phát âm: ba điểm của sổ tay'),
      steps: [
        info('w52d05-p-i1', L('Clear, natural, varied', 'Rõ ràng, tự nhiên, đa dạng'), [
          { t: 'p', text: L('The manual’s grid for pronunciation says: « J’ai une prononciation plutôt claire. » « J’ai un débit de parole naturel, je ne parle ni trop vite ni trop lentement. » « Je peux varier mes intonations. » Today, record yourself and listen for these three points only.', 'Lưới chấm phát âm của sổ tay ghi: « J’ai une prononciation plutôt claire. » (phát âm khá rõ) « J’ai un débit de parole naturel, je ne parle ni trop vite ni trop lentement. » (tốc độ tự nhiên) « Je peux varier mes intonations. » (ngữ điệu đa dạng) Hôm nay, hãy ghi âm và chỉ nghe ba điểm này.') },
        ]),
        mcq('w52d05-p-e1', 'pronunciation', 'intonation', L('Which is NOT one of the manual’s three pronunciation points?', 'Điều nào KHÔNG thuộc ba điểm phát âm của sổ tay?'), ['clear pronunciation', 'a natural pace', 'a perfect Parisian accent'], 2, L('No accent is required: clarity, pace, varied intonation.', 'Không yêu cầu giọng nào cả: rõ ràng, tốc độ, ngữ điệu đa dạng.'), { optionsVi: ['phát âm rõ ràng', 'tốc độ tự nhiên', 'giọng Paris hoàn hảo'] }),
        mcq('w52d05-p-e2', 'pronunciation', 'intonation', L('« Il me semble excessif de dire ça. » — the voice at the end…', '« Il me semble excessif de dire ça. » — giọng ở cuối câu…'), ['rises, as in a question', 'falls: a statement', 'stays flat on every word'], 1, L('A statement ends with a fall.', 'Câu khẳng định kết thúc bằng giọng xuống.'), { optionsVi: ['lên giọng như câu hỏi', 'xuống giọng: câu khẳng định', 'đều đều trên mọi từ'] }),
        dictation('w52d05-p-dict1', 'Il me semble excessif de dire que les jeunes n’aiment pas l’art.', L('A polite nuance; falling voice at the end.', 'Một sắc thái lịch sự; xuống giọng ở cuối.')),
      ],
    },
    {
      id: 'w52d05-listen', type: 'listening', skill: 'listening', minutes: { 45: 10, 60: 13 }, outcomes: ['o-po-blanc', 'o-nuancer-fort'],
      title: L('Listening: Yuki’s mock oral', 'Nghe: buổi thi nói thử của Yuki'),
      steps: [
        { id: 'w52d05-l-d1', kind: 'dialogue', heading: L('« Les musées doivent-ils être gratuits ? »', '« Bảo tàng có nên miễn phí không? »'), context: L('Friday 22 October, 18 h, at Karim’s café. Yuki drew two subjects and chose this one. Minh plays the examiner (vous); Linh keeps time.', 'Thứ sáu, ngày 22 tháng mười, 18 giờ, ở quán cà phê của Karim. Yuki đã bốc hai đề và chọn đề này. Minh đóng vai giám khảo (xưng vous); Linh bấm giờ.'), lines: [
          { sp: 'Yuki', fr: 'Ce document traite du prix des musées. Il pose la question de l’accès de tous à l’art. Je commencerai par une histoire : le 21 août 1911, la Joconde a été volée au Louvre.', en: 'This document deals with the price of museums. It raises the question of everyone’s access to art. I will start with a story: on 21 August 1911, the Mona Lisa was stolen from the Louvre.', vi: 'Tài liệu này nói về giá vé bảo tàng. Nó đặt ra vấn đề mọi người được tiếp cận nghệ thuật. Tôi sẽ bắt đầu bằng một câu chuyện: ngày 21 tháng tám năm 1911, bức Mona Lisa bị đánh cắp ở bảo tàng Louvre.' },
          { sp: 'Yuki', fr: 'Le voleur, Vincenzo Peruggia, un Italien qui avait travaillé au musée, l’a cachée pendant plus de deux ans. On l’a retrouvée à Florence en 1913. Pendant ce temps, les journaux du monde entier en ont parlé, et des gens faisaient la queue pour voir… le mur vide !', en: 'The thief, Vincenzo Peruggia, an Italian who had worked at the museum, hid it for more than two years. It was found in Florence in 1913. Meanwhile newspapers all over the world talked about it, and people queued to see… the empty wall!', vi: 'Kẻ trộm, Vincenzo Peruggia, một người Ý từng làm việc ở bảo tàng, đã giấu nó hơn hai năm. Người ta tìm thấy nó ở Florence năm 1913. Trong thời gian đó, báo chí khắp thế giới nói về nó, và người ta xếp hàng để xem… bức tường trống!' },
          { sp: 'Yuki', fr: 'Ce vol a rendu le tableau célèbre dans le monde entier. Cela montre que l’art attire tout le monde, quand on en parle. Aujourd’hui, en France, les collections permanentes des musées nationaux sont déjà gratuites pour les jeunes de moins de vingt-six ans qui résident dans l’Union européenne. Pour conclure, je pense qu’il faut aller plus loin.', en: 'This theft made the painting famous all over the world. It shows that art attracts everyone when people talk about it. Today in France, the permanent collections of national museums are already free for young people under twenty-six who live in the European Union. To conclude, I think we should go further.', vi: 'Vụ trộm này đã làm bức tranh nổi tiếng khắp thế giới. Điều đó cho thấy nghệ thuật thu hút mọi người khi người ta nói về nó. Ngày nay ở Pháp, các bộ sưu tập thường trực của các bảo tàng quốc gia đã miễn phí cho người trẻ dưới hai mươi sáu tuổi cư trú trong Liên minh châu Âu. Để kết luận, tôi nghĩ cần đi xa hơn nữa.' },
          { sp: 'Linh', fr: 'Cinq minutes quarante. C’est bon !', en: 'Five minutes forty. That’s fine!', vi: 'Năm phút bốn mươi giây. Ổn rồi!' },
          { sp: 'Minh', fr: 'Merci. Mais si tout est gratuit, qui paiera les gardiens ? Les musées vont faire faillite !', en: 'Thank you. But if everything is free, who will pay the guards? Museums will go bankrupt!', vi: 'Cảm ơn. Nhưng nếu mọi thứ đều miễn phí, ai sẽ trả lương cho người bảo vệ? Các bảo tàng sẽ phá sản!' },
          { sp: 'Yuki', fr: 'Il me semble excessif de dire qu’ils vont faire faillite. Sans aller jusqu’à dire que tout doit être gratuit, je dirais plutôt qu’il faut des prix réduits pour ceux qui ont peu de moyens.', en: 'It seems to me going too far to say they will go bankrupt. Without going as far as saying that everything must be free, I would rather say that we need reduced prices for those who have little money.', vi: 'Tôi thấy thật quá đáng khi nói rằng các bảo tàng sẽ phá sản. Không đến mức nói rằng mọi thứ phải miễn phí, tôi muốn nói đúng hơn là cần giá vé giảm cho những người ít tiền.' }],
          glossary: [['la Joconde', L('the Mona Lisa (Leonardo da Vinci’s painting at the Louvre)', 'bức Mona Lisa (tranh của Leonardo da Vinci ở bảo tàng Louvre)')], ['faire la queue', L('to queue', 'xếp hàng')], ['faire faillite', L('to go bankrupt', 'phá sản')], ['avoir peu de moyens', L('to have little money', 'có ít tiền')]] },
        text('w52d05-l-q1', 'listening', 'culture', L('1. In which year was the Mona Lisa stolen? (number)', '1. Bức Mona Lisa bị đánh cắp năm nào? (số)'), ['1911', 'en 1911'], L('« le 21 août 1911 ».', '« le 21 août 1911 ».'), { frame: '___' }),
        mcq('w52d05-l-q2', 'listening', 'culture', L('2. Who was the thief?', '2. Kẻ trộm là ai?'), ['a French collector', 'Vincenzo Peruggia, an Italian who had worked at the museum', 'a museum guard from Florence'], 1, L('« un Italien qui avait travaillé au musée ».', '« un Italien qui avait travaillé au musée ».'), { optionsVi: ['một nhà sưu tập người Pháp', 'Vincenzo Peruggia, một người Ý từng làm việc ở bảo tàng', 'một người bảo vệ bảo tàng ở Florence'] }),
        mcq('w52d05-l-q3', 'listening', 'culture', L('3. Where and when was the painting found?', '3. Bức tranh được tìm thấy ở đâu và khi nào?'), ['in Florence, in 1913', 'in Paris, in 1911', 'in Rome, in 1920'], 0, L('« On l’a retrouvée à Florence en 1913. »', '« On l’a retrouvée à Florence en 1913. »'), { optionsVi: ['ở Florence, năm 1913', 'ở Paris, năm 1911', 'ở Rome, năm 1920'] }),
        mcq('w52d05-l-q4', 'listening', 'critical-reading', L('4. What does Yuki conclude from the story of the theft?', '4. Yuki rút ra điều gì từ câu chuyện vụ trộm?'), ['that museums need more guards', 'that art attracts everyone when people talk about it', 'that the painting is a copy'], 1, L('She uses the story as an example for her argument.', 'Cô dùng câu chuyện làm ví dụ cho lý lẽ của mình.'), { optionsVi: ['rằng bảo tàng cần thêm người bảo vệ', 'rằng nghệ thuật thu hút mọi người khi người ta nói về nó', 'rằng bức tranh là bản sao'] }),
        mcq('w52d05-l-q5', 'listening', 'culture', L('5. According to Yuki, who already has free access to the permanent collections of national museums in France?', '5. Theo Yuki, ai đã được vào miễn phí các bộ sưu tập thường trực của bảo tàng quốc gia ở Pháp?'), ['everyone', 'young people under 26 who live in the EU', 'only students of art'], 1, L('« les jeunes de moins de vingt-six ans qui résident dans l’Union européenne ».', '« les jeunes de moins de vingt-six ans qui résident dans l’Union européenne ».'), { optionsVi: ['tất cả mọi người', 'người trẻ dưới 26 tuổi cư trú trong EU', 'chỉ sinh viên mỹ thuật'] }),
        mcq('w52d05-l-q6', 'listening', 'debate', L('6. How does Yuki answer the examiner’s « Les musées vont faire faillite ! »?', '6. Yuki trả lời câu « Les musées vont faire faillite ! » của giám khảo thế nào?'), ['She gives up her view', 'She rejects the exaggeration, then nuances her own position', 'She asks for a rephrase'], 1, L('« Il me semble excessif… Sans aller jusqu’à dire… je dirais plutôt… »', '« Il me semble excessif… Sans aller jusqu’à dire… je dirais plutôt… »'), { optionsVi: ['Cô từ bỏ quan điểm', 'Cô bác bỏ sự phóng đại, rồi điều chỉnh lập trường của mình', 'Cô nhờ nói lại câu hỏi'] }),
        dictation('w52d05-l-dict1', 'Ce vol a rendu le tableau célèbre dans le monde entier.', L('rendre + noun + adjective: to make something famous.', 'rendre + danh từ + tính từ: làm cho cái gì trở nên nổi tiếng.')),
      ],
    },
    {
      id: 'w52d05-speak', type: 'speaking', skill: 'speaking', minutes: { 45: 10, 60: 13 }, outcomes: ['o-po-blanc', 'o-nuancer-fort'],
      title: L('Speaking: your last mock oral', 'Nói: buổi thi nói thử cuối cùng của bạn'),
      steps: [
        { id: 'w52d05-s1', kind: 'speak', skill: 'speaking',
          prompt: L('Part 1 (practise 3 minutes; 5 to 7 in the exam): « Les musées doivent-ils être gratuits ? » — theme, problématique, plan, two arguments with examples (the Mona Lisa, your own country), a conclusion.', 'Phần 1 (luyện 3 phút; trong kỳ thi là 5 đến 7 phút): « Bảo tàng có nên miễn phí không? » — chủ đề, vấn đề, dàn ý, hai lý lẽ có ví dụ (bức Mona Lisa, đất nước bạn), kết luận.'),
          question: 'Présentez votre point de vue.', reference: 'Ce document traite du prix des musées. Il pose la question de l’accès de tous à l’art. Je commencerai par les avantages des prix bas : par exemple, au Vietnam, beaucoup de musées sont bon marché et les familles y vont le week-end. J’en viens maintenant aux limites : un musée doit payer ses gardiens et protéger ses œuvres. Pour conclure, je pense que des prix réduits pour les jeunes sont un bon compromis.' },
        { id: 'w52d05-s2', kind: 'speak', skill: 'speaking',
          prompt: L('Part 2: the examiner says « Personne ne va au musée s’il n’y a pas une œuvre célèbre comme la Joconde. » Nuance this claim with two of today’s phrases, then defend your view.', 'Phần 2: giám khảo nói « Không ai đến bảo tàng nếu không có một tác phẩm nổi tiếng như Mona Lisa. » Hãy làm dịu nhận định này bằng hai cách nói hôm nay, rồi bảo vệ quan điểm của bạn.'),
          question: 'Personne ne va au musée s’il n’y a pas une œuvre célèbre.', reference: 'Il me semble excessif de dire que personne n’y va. C’est vrai dans certains cas, mais certains petits musées sont pleins le week-end : je dirais plutôt que les gens cherchent une histoire, pas seulement une œuvre célèbre.' },
        info('w52d05-s-i1', L('Your self-assessment checklist (not a mark)', 'Bảng tự đánh giá của bạn (không phải điểm số)'), [
          { t: 'table', head: [L('Ask yourself', 'Tự hỏi'), L('Yes / not yet', 'Có / chưa')], rows: [
            [L('Did I present the theme and a problématique, and announce a plan?', 'Mình đã giới thiệu chủ đề, vấn đề và dàn ý chưa?'), '☐ / ☐'],
            [L('Did I give arguments with examples, and a conclusion?', 'Mình đã đưa lý lẽ có ví dụ, và kết luận chưa?'), '☐ / ☐'],
            [L('In the débat, did I react, nuance, concede and defend my view?', 'Trong tranh luận, mình đã phản hồi, làm dịu, nhượng bộ và bảo vệ quan điểm chưa?'), '☐ / ☐'],
            [L('Was my pronunciation clear, my pace natural, my intonation varied?', 'Phát âm có rõ, tốc độ có tự nhiên, ngữ điệu có đa dạng không?'), '☐ / ☐']] },
          { t: 'p', text: L('These questions follow the criteria named in the candidate manual. Only the examiners of a real session can give an official mark.', 'Những câu hỏi này theo các tiêu chí nêu trong sổ tay thí sinh. Chỉ giám khảo của kỳ thi thật mới có thể cho điểm chính thức.') },
        ]),
      ],
    },
    {
      id: 'w52d05-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 5, 60: 7 }, outcomes: ['o-po-blanc'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        mcq('w52d05-c1', 'grammar', 'exams', L('The DELF B2 oral lasts…', 'Phần thi nói DELF B2 kéo dài…'), ['20 minutes, after 30 minutes of preparation', '1 hour, without preparation', '5 minutes'], 0, L('FEI: 20 minutes, 30 minutes of preparation.', 'FEI: 20 phút, 30 phút chuẩn bị.'), { optionsVi: ['20 phút, sau 30 phút chuẩn bị', '1 tiếng, không chuẩn bị', '5 phút'] }),
        mcq('w52d05-c2', 'vocabulary', 'culture', L('The Mona Lisa was found in 1913 in…', 'Năm 1913, bức Mona Lisa được tìm thấy ở…'), ['Florence', 'Londres', 'Lyon'], 0, L('In Florence.', 'Ở Florence.')),
        mcq('w52d05-c3', 'grammar', 'debate', L('« Il me semble excessif de dire que… » is used to…', '« Il me semble excessif de dire que… » dùng để…'), ['reject an exaggeration politely', 'agree completely', 'ask a question'], 0, L('A polite nuance.', 'Một sắc thái lịch sự.'), { optionsVi: ['bác bỏ sự phóng đại một cách lịch sự', 'hoàn toàn đồng ý', 'đặt câu hỏi'] }),
        mcq('w52d05-c4', 'grammar', 'argument', L('Review (Thursday): in the mock written test, 231 words is…', 'Ôn (thứ Năm): trong bài viết thử, 231 từ là…'), ['enough', 'not enough: 250 is a minimum', 'too many'], 1, L('« 250 mots minimum ».', '« 250 mots minimum ».'), { optionsVi: ['đủ', 'chưa đủ: 250 là tối thiểu', 'quá nhiều'] }),
      ],
    },
  ],
};

day.provenance.created = '2026-12-02';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-12-02', by: 'Claude (AI acting as French teacher) + automated QA', notes: "Day 5: the last mock oral and a self-assessment checklist (not a mark); nuancing a strong claim (Sans aller jusqu’à dire que… ; Il me semble excessif de dire que… ; Je dirais plutôt que…). Culture: the theft of the Mona Lisa (21 August 1911, Peruggia, found in Florence in 1913); free admission to national museums’ permanent collections for young EU residents. Review: **« doive » was a second defensible answer after « sans aller jusqu’à dire que »** (distractor replaced, the explanation mentions both moods); the reference answers no longer overstate (« certains petits musées », « prix bas »); Vietnamese prompts keep the French claim to answer." };

module.exports = day;
