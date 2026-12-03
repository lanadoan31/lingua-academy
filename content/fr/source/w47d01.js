// Week 47 · Day 1 — New grammar and vocabulary: persuading by conceding and refuting — avoir beau + infinitive (concession: « they may well… »), loin de + infinitive / loin d'être (refutation), on pourrait objecter que… ; or… / il n'en reste pas moins que… (week 41). Story: Monday 13 September, document presentations in class (Mei on the Fête des Lumières), then Mme Dubois's text of the evening. Culture: Émile Zola's « J'accuse… ! » (L'Aurore, 13 January 1898), an open letter to the President of the Republic in the Dreyfus affair; Clemenceau gave it its title. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-accuser', fr: 'accuser', pos: 'verb', ipa: 'a.ky.ze', en: 'to accuse', vi: 'buộc tội, tố cáo',
    ex: { fr: 'Zola accuse des officiers de l’armée.', en: 'Zola accuses officers of the army.', vi: 'Zola buộc tội các sĩ quan quân đội.' }, note: L('accuser quelqu’un de + noun / infinitive: on l’accuse de trahison.', 'accuser quelqu’un de + danh từ / nguyên mẫu: người ta buộc tội anh ấy phản quốc.') },
  { id: 'v-innocent', fr: 'innocent', pos: 'adjective', ipa: 'i.nɔ.sɑ̃', en: 'innocent', vi: 'vô tội',
    ex: { fr: 'Dreyfus était innocent.', en: 'Dreyfus was innocent.', vi: 'Dreyfus vô tội.' }, note: L('Feminine innocente. The opposite: coupable.', 'Giống cái innocente. Trái nghĩa: coupable.') },
  { id: 'v-coupable', fr: 'coupable', pos: 'adjective', ipa: 'ku.pabl', en: 'guilty', vi: 'có tội',
    ex: { fr: 'Il a été déclaré coupable sur de fausses preuves.', en: 'He was declared guilty on false evidence.', vi: 'Ông bị tuyên là có tội dựa trên bằng chứng giả.' }, note: L('Same form in the masculine and feminine; also a noun: le coupable.', 'Giống đực và giống cái cùng dạng; cũng là danh từ: le coupable (thủ phạm).') },
  { id: 'v-injustice', fr: 'injustice', pos: 'noun', gender: 'f', article: 'l’', plural: 'injustices', ipa: 'ɛ̃.ʒys.tis', en: 'injustice', vi: 'sự bất công',
    ex: { fr: 'Zola dénonce une injustice.', en: 'Zola denounces an injustice.', vi: 'Zola lên án một sự bất công.' }, note: L('in- + justice (la justice = justice).', 'in- + justice (la justice = công lý).') },
  { id: 'v-objecter', fr: 'objecter que', pos: 'verb', ipa: 'ɔb.ʒɛk.te kə', en: 'to object that, to answer back that', vi: 'phản bác rằng',
    ex: { fr: 'On pourrait objecter que la lettre était trop violente.', en: 'One could object that the letter was too violent.', vi: 'Người ta có thể phản bác rằng lá thư quá gay gắt.' }, note: L('The noun: une objection.', 'Danh từ: une objection (lời phản bác).') },
  { id: 'v-avoir-beau', fr: 'avoir beau', pos: 'expression', ipa: 'a.vwaʁ bo', en: 'to do something in vain, however much…', vi: 'dù có… cũng vô ích',
    ex: { fr: 'Ils ont beau protester, la vérité finira par éclater.', en: 'However much they protest, the truth will come out in the end.', vi: 'Dù họ có phản đối thế nào, sự thật rồi cũng sẽ sáng tỏ.' }, note: L('avoir beau + infinitive. beau never changes: elles ont beau.', 'avoir beau + nguyên mẫu. beau không bao giờ đổi dạng: elles ont beau.') },
];

const day = {
  ...meta(47, 1, 'b2', L('« Ils ont beau protester… » — conceding to persuade', '« Dù họ có phản đối… » — nhượng bộ để thuyết phục')),
  prerequisites: ['fr-b2-w46-d06'],
  outcomes: [
    { id: 'o-concession-refutation', ...L('Concede a point and refute it: avoir beau, loin de, on pourrait objecter que… or…', 'Nhượng bộ một điểm rồi bác bỏ nó: avoir beau, loin de, on pourrait objecter que… or…') },
    { id: 'o-texte-engage', ...L('Understand how a committed text persuades.', 'Hiểu một văn bản dấn thân thuyết phục như thế nào.') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w47d01-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 6, 60: 8 }, outcomes: ['o-concession-refutation'],
      title: L('New words: accusing and defending', 'Từ mới: buộc tội và bảo vệ'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w47d01-v-match', 'vocabulary', 'argument', L('Match each word with its meaning.', 'Nối mỗi từ với nghĩa của nó.'),
          [['accuser', L('to accuse', 'buộc tội')], ['innocent', L('innocent', 'vô tội')], ['coupable', L('guilty', 'có tội')], ['l’injustice', L('injustice', 'sự bất công')], ['objecter que', L('to object that', 'phản bác rằng')], ['avoir beau', L('however much…', 'dù có… cũng vô ích')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w47d01-v-e1', 'vocabulary', 'argument', L('The opposite of « coupable » is…', 'Trái nghĩa của « coupable » là…'), ['accusé', 'injuste', 'innocent'], 2, L('coupable ≠ innocent.', 'coupable ≠ innocent.')),
      ],
    },
    {
      id: 'w47d01-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 14, 60: 18 }, outcomes: ['o-concession-refutation'],
      title: L('Grammar: give a little, to win the rest', 'Ngữ pháp: nhường một chút, để giành phần còn lại'),
      grammarTopic: { id: 'g-concession-refutation', level: 'b2', title: L('Concession and refutation: avoir beau + infinitive; loin de + infinitive / loin d’être; on pourrait objecter que… ; or… ; il n’en reste pas moins que…', 'Nhượng bộ và bác bỏ: avoir beau + nguyên mẫu; loin de + nguyên mẫu / loin d’être; on pourrait objecter que… ; or… ; il n’en reste pas moins que…') },
      steps: [
        info('w47d01-g-i1', L('Two new tools, two old friends', 'Hai công cụ mới, hai người bạn cũ'), [
          { t: 'objective', text: L('Accept what is true in the other side’s view — then show why it does not change your conclusion.', 'Chấp nhận phần đúng trong quan điểm của phía bên kia — rồi chỉ ra vì sao điều đó không thay đổi kết luận của bạn.') },
          { t: 'table', head: [L('Tool', 'Công cụ'), L('Meaning', 'Nghĩa'), L('Example', 'Ví dụ')], rows: [
            ['avoir beau + infinitif', L('even if / however much (the action changes nothing)', 'dù có… (hành động không thay đổi được gì)'), 'Ils ont beau nier, Dreyfus est innocent.'],
            ['loin de + infinitif · loin d’être + adjectif', L('far from (doing / being) — the opposite is true', 'không hề, còn lâu mới — điều ngược lại mới đúng'), 'Loin d’être inutile, cette lettre a changé l’histoire.'],
            ['on pourrait objecter que… ; or…', L('one could object that… ; but in fact (week 41: or)', 'người ta có thể phản bác rằng… ; thế nhưng (tuần 41: or)'), 'On pourrait objecter que Zola exagère ; or, les faits lui donnent raison.'],
            ['il n’en reste pas moins que…', L('the fact remains that (week 41)', 'dù sao thì vẫn là (tuần 41)'), 'Il n’en reste pas moins que la lettre était courageuse.']] },
          { t: 'p', text: L('With avoir beau, only avoir is conjugated, in any tense: j’ai beau chercher, il avait beau crier, nous aurons beau insister. The second clause has no connector: « Ils ont beau protester, la vérité éclatera. »', 'Với avoir beau, chỉ chia avoir, ở bất kỳ thì nào: j’ai beau chercher, il avait beau crier, nous aurons beau insister. Mệnh đề thứ hai không có từ nối: « Ils ont beau protester, la vérité éclatera. »') },
          { t: 'mistakes', rows: [
            ['Ils ont beaux protester.', 'Ils ont beau protester.', L('beau is invariable here.', 'beau ở đây không đổi dạng.')],
            ['Ils ont beau protester, mais la vérité éclatera.', 'Ils ont beau protester, la vérité éclatera.', L('No mais: avoir beau already contains the opposition.', 'Không có mais: avoir beau đã chứa sự đối lập.')]] },
        ]),
        mcq('w47d01-g-e1', 'grammar', 'argument', L('« J’… chercher, je ne trouve pas mes clés. »', '« J’… chercher, je ne trouve pas mes clés. » (Mình tìm mãi mà không thấy chìa khóa.)'), ['suis beau', 'ai beaux', 'ai beau'], 2, L('avoir beau + infinitive; beau is invariable.', 'avoir beau + nguyên mẫu; beau không đổi dạng.')),
        mcq('w47d01-g-e2', 'grammar', 'argument', L('Which sentence is correct?', 'Câu nào đúng?'), ['Elles ont beau insister, mais il refuse.', 'Elles ont beau insister, il refuse.', 'Elles sont beau insister, il refuse.'], 1, L('No mais after avoir beau.', 'Không có mais sau avoir beau.')),
        text('w47d01-g-e3', 'grammar', 'argument', L('One word: « ___ d’être inutile, cette lettre a aidé à sauver un innocent. »', 'Một từ: « ___ d’être inutile, cette lettre a aidé à sauver un innocent. » (Không hề vô ích, lá thư này đã góp phần cứu một người vô tội.)'), ['Loin', 'loin'], L('loin d’être + adjective: the opposite is true.', 'loin d’être + tính từ: điều ngược lại mới đúng.'), { frame: '___ d’être inutile, cette lettre a aidé à sauver un innocent.' }),
        order('w47d01-g-e4', 'grammar', 'argument', L('Put in order: “One could object that Zola exaggerates; but the facts prove him right.”', 'Sắp xếp: “Người ta có thể phản bác rằng Zola cường điệu; thế nhưng các sự kiện đã chứng minh ông đúng.”'),
          ['On pourrait objecter', 'que Zola exagère ;', 'or, les faits', 'lui donnent raison.'], L('Objection, then or + the decisive fact.', 'Lời phản bác, rồi or + sự kiện quyết định.'), ['or, les faits', 'lui donnent raison.', 'On pourrait objecter', 'que Zola exagère ;']),
        mcq('w47d01-g-e5', 'grammar', 'argument', L('« Il … beau crier, personne ne l’écoutait. » (past)', '« Il … beau crier, personne ne l’écoutait. » (quá khứ)'), ['était', 'avait', 'est'], 1, L('Only avoir is conjugated: il avait beau crier.', 'Chỉ chia avoir: il avait beau crier.')),
        mcq('w47d01-g-e6', 'grammar', 'argument', L('« Loin de … Zola, le procès a rendu sa lettre célèbre. » (faire taire = to silence)', '« Loin de … Zola, le procès a rendu sa lettre célèbre. » (faire taire = bịt miệng) (Không hề bịt miệng được Zola, vụ xử còn làm lá thư của ông nổi tiếng.)'), ['faisant taire', 'fait taire', 'faire taire'], 2, L('loin de + infinitive.', 'loin de + nguyên mẫu.')),
        mcq('w47d01-g-e7', 'grammar', 'connectors', L('Review (week 41): « Il est vrai que la lettre est violente ; il n’en reste pas moins qu’elle … juste. »', 'Ôn (tuần 41): « Il est vrai que la lettre est violente ; il n’en reste pas moins qu’elle … juste. »'), ['soit', 'est', 'serait'], 1, L('il n’en reste pas moins que + indicative: it is a fact.', 'il n’en reste pas moins que + trần thuật: đó là một sự thật.')),
      ],
    },
    {
      id: 'w47d01-pron', type: 'pronunciation', skill: 'pronunciation', minutes: { 45: 5, 60: 7 }, outcomes: ['o-concession-refutation'],
      title: L('Pronunciation: « J’accuse… ! »', 'Phát âm: « J’accuse… ! »'),
      steps: [
        info('w47d01-p-i1', L('[y] and [u]', '[y] và [u]'), [
          { t: 'p', text: L('Accuser has the vowel [y]: tongue as for « i », lips rounded tightly — it is not Vietnamese « ư ». Coupable has [u] (like Vietnamese « u »). J’accuse [ʒa.kyz] · coupable [ku.pabl] · injustice [ɛ̃.ʒys.tis] · nous [nu].', 'Accuser có nguyên âm [y]: lưỡi đặt như khi nói « i », môi tròn — không phải « ư » tiếng Việt. Coupable có [u] (giống « u » tiếng Việt). J’accuse [ʒa.kyz] · coupable [ku.pabl] · injustice [ɛ̃.ʒys.tis] · nous [nu].') },
        ]),
        mcq('w47d01-p-e1', 'pronunciation', 'sounds', L('Listen. Which word do you hear?', 'Nghe. Bạn nghe thấy từ nào?'), ['vous', 'vu'], 1, L('[vy]: the [y] of accuser.', '[vy]: âm [y] của accuser.'), { audio: 'vu' }),
        mcq('w47d01-p-e2', 'pronunciation', 'sounds', L('Listen. Which word do you hear?', 'Nghe. Bạn nghe thấy từ nào?'), ['dessus', 'dessous'], 1, L('[də.su]: [u].', '[də.su]: âm [u].'), { audio: 'dessous' }),
        dictation('w47d01-p-dict1', 'Zola accuse les coupables.', L('accuse [a.kyz] — coupables [ku.pabl].', 'accuse [a.kyz] — coupables [ku.pabl].')),
      ],
    },
    {
      id: 'w47d01-listen', type: 'listening', skill: 'listening', minutes: { 45: 10, 60: 13 }, outcomes: ['o-texte-engage', 'o-concession-refutation'],
      title: L('Listening: « J’accuse… ! »', 'Nghe: « Tôi buộc tội… ! »'),
      steps: [
        { id: 'w47d01-l-d1', kind: 'dialogue', heading: L('The most famous front page in France', 'Trang nhất nổi tiếng nhất nước Pháp'), context: L('Monday 13 September, evening class, salle 12, after the document presentations (Mei’s Fête des Lumières went well). Mme Dubois shows a copy of a newspaper front page. Linh, Minh, Mei and Yuki are there.', 'Thứ hai, ngày 13 tháng chín, buổi học tối, phòng 12, sau các bài trình bày tài liệu (bài về Lễ hội Ánh sáng của Mei diễn ra tốt đẹp). Cô Dubois cho xem bản sao một trang nhất báo. Linh, Minh, Mei và Yuki có mặt.'), lines: [
          { sp: 'Mme Dubois', fr: 'Bravo pour vos présentations. Mei, c’était clair et bien construit ! Maintenant, regardez cette page : le journal L’Aurore, le 13 janvier 1898. Le titre, en énorme : « J’accuse… ! ».', en: 'Well done on your presentations. Mei, that was clear and well built! Now look at this page: the newspaper L’Aurore, 13 January 1898. The headline, huge: “J’accuse…!”.', vi: 'Các em trình bày giỏi lắm. Mei, bài của em rõ ràng và chặt chẽ! Giờ hãy nhìn trang này: báo L’Aurore, ngày 13 tháng một năm 1898. Tiêu đề, chữ rất to: « Tôi buộc tội… ! ».' },
          { sp: 'Yuki', fr: 'Qui accuse qui ?', en: 'Who is accusing whom?', vi: 'Ai buộc tội ai ạ?' },
          { sp: 'Mme Dubois', fr: 'Émile Zola écrit une lettre ouverte au président de la République. Un officier juif, Alfred Dreyfus, a été condamné pour trahison, alors qu’il était innocent. Zola accuse les officiers qui ont caché la vérité.', en: 'Émile Zola writes an open letter to the President of the Republic. A Jewish officer, Alfred Dreyfus, had been convicted of treason although he was innocent. Zola accuses the officers who hid the truth.', vi: 'Émile Zola viết một bức thư ngỏ gửi Tổng thống Cộng hòa. Một sĩ quan gốc Do Thái, Alfred Dreyfus, đã bị kết án phản quốc dù ông vô tội. Zola buộc tội những sĩ quan đã che giấu sự thật.' },
          { sp: 'Minh', fr: 'Il n’avait pas peur ?', en: 'Wasn’t he afraid?', vi: 'Ông ấy không sợ sao ạ?' },
          { sp: 'Mme Dubois', fr: 'Il connaissait le risque : il a été condamné lui-même et il a dû partir en Angleterre. On pourrait objecter que sa lettre était très violente ; or, c’est justement cette violence qui a relancé l’affaire. Dreyfus a été réhabilité en 1906.', en: 'He knew the risk: he was convicted himself and had to leave for England. One could object that his letter was very violent; but it is precisely that violence that reopened the case. Dreyfus was cleared in 1906.', vi: 'Ông biết rủi ro: chính ông cũng bị kết án và phải sang Anh. Người ta có thể phản bác rằng lá thư của ông quá gay gắt; thế nhưng chính sự gay gắt đó đã khơi lại vụ án. Dreyfus được phục hồi danh dự năm 1906.' },
          { sp: 'Linh', fr: 'Donc ses adversaires ont eu beau l’attaquer, la vérité a fini par gagner.', en: 'So however much his opponents attacked him, the truth won in the end.', vi: 'Vậy là dù các đối thủ có tấn công ông thế nào, sự thật cuối cùng vẫn thắng.' },
          { sp: 'Mme Dubois', fr: 'Exactement, Linh — et avec « avoir beau » ! Une dernière chose : c’est Clemenceau, l’éditorialiste du journal, qui a choisi le titre. Deux mots, et le journal s’est vendu partout dans Paris.', en: 'Exactly, Linh — and with “avoir beau”! One last thing: it was Clemenceau, the paper’s leading columnist, who chose the headline. Two words, and the paper sold out all over Paris.', vi: 'Chính xác, Linh — và còn dùng « avoir beau » nữa! Một điều cuối: chính Clemenceau, cây bút xã luận của tờ báo, đã chọn tiêu đề. Chỉ hai chữ, và tờ báo bán chạy khắp Paris.' }],
          glossary: [['une lettre ouverte', L('an open letter (published in the press)', 'thư ngỏ (đăng trên báo)')], ['la trahison', L('treason, betrayal', 'tội phản quốc, sự phản bội')], ['condamner', L('to convict, to sentence', 'kết án')], ['réhabiliter', L('to clear (someone’s name)', 'phục hồi danh dự')], ['relancer', L('to revive, to reopen', 'khơi lại, làm sống lại')]] },
        mcq('w47d01-l-q1', 'listening', 'culture', L('When and where was « J’accuse… ! » published?', '« J’accuse… ! » được đăng khi nào và ở đâu?'), ['In Le Monde, 1906', 'In Le Temps, 14 February 1887', 'In L’Aurore, 13 January 1898'], 2, L('L’Aurore, 13 janvier 1898.', 'L’Aurore, ngày 13 tháng một năm 1898.'), { optionsVi: ['Trên báo Le Monde, năm 1906', 'Trên báo Le Temps, ngày 14 tháng hai năm 1887', 'Trên báo L’Aurore, ngày 13 tháng một năm 1898'] }),
        mcq('w47d01-l-q2', 'listening', 'culture', L('To whom did Zola write his open letter?', 'Zola viết thư ngỏ gửi ai?'), ['To the President of the Republic', 'To Dreyfus', 'To the King'], 0, L('« une lettre ouverte au président de la République ».', '« une lettre ouverte au président de la République » (một bức thư ngỏ gửi Tổng thống Cộng hòa).'), { optionsVi: ['Gửi Tổng thống Cộng hòa', 'Gửi Dreyfus', 'Gửi nhà vua'] }),
        mcq('w47d01-l-q3', 'listening', 'argument', L('« On pourrait objecter que sa lettre était très violente ; or… » — Mme Dubois…', '« On pourrait objecter que sa lettre était très violente ; or… » — cô Dubois…'), ['concedes an objection, then refutes it', 'agrees that the letter was a mistake', 'changes the subject'], 0, L('Objection + or + the decisive fact.', 'Lời phản bác + or + sự kiện quyết định.'), { optionsVi: ['nhượng bộ một lời phản bác, rồi bác bỏ nó', 'đồng ý rằng lá thư là một sai lầm', 'đổi chủ đề'] }),
        mcq('w47d01-l-q4', 'listening', 'culture', L('What happened to Zola after the letter?', 'Điều gì xảy ra với Zola sau lá thư?'), ['He was convicted and had to leave for England', 'He became President', 'Nothing'], 0, L('« il a été condamné lui-même et il a dû partir en Angleterre ».', '« il a été condamné lui-même et il a dû partir en Angleterre » (chính ông cũng bị kết án và phải sang Anh).'), { optionsVi: ['Ông bị kết án và phải sang Anh', 'Ông trở thành Tổng thống', 'Không có gì'] }),
        mcq('w47d01-l-q5', 'listening', 'culture', L('Who chose the headline « J’accuse… ! »?', 'Ai đã chọn tiêu đề « J’accuse… ! »?'), ['Clemenceau', 'Dreyfus', 'Mme Dubois'], 0, L('Georges Clemenceau, the paper’s leading columnist (later Prime Minister).', 'Georges Clemenceau, cây bút xã luận của tờ báo (sau này là Thủ tướng).')),
        dictation('w47d01-l-dict1', 'Ils ont eu beau l’attaquer, la vérité a gagné.', L('avoir beau in the passé composé: ils ont eu beau.', 'avoir beau ở passé composé: ils ont eu beau.')),
      ],
    },
    {
      id: 'w47d01-produce', type: 'production', skill: 'writing', minutes: { 45: 6, 60: 8 }, outcomes: ['o-concession-refutation'],
      title: L('Writing: concede, then refute', 'Viết: nhượng bộ, rồi bác bỏ'),
      steps: [
        { id: 'w47d01-w1', kind: 'write', skill: 'writing',
          prompt: L('Someone says: « Les lettres ouvertes ne servent à rien. » Answer in 50–70 words: concede a point, then refute it. Use avoir beau, loin de / loin d’être, and on pourrait objecter que… ; or…', 'Có người nói: « Thư ngỏ chẳng có ích gì. » Trả lời trong 50–70 từ: nhượng bộ một điểm, rồi bác bỏ nó. Dùng avoir beau, loin de / loin d’être, và on pourrait objecter que… ; or…'),
          model: 'On pourrait objecter que la plupart des lettres ouvertes sont oubliées en une semaine ; or, certaines ont changé l’histoire. Loin d’être inutile, « J’accuse… ! » a relancé l’affaire Dreyfus. Les adversaires de Zola ont eu beau l’attaquer, la vérité a fini par gagner. Une lettre ne suffit pas toujours, mais elle peut réveiller tout un pays.',
          hints: [{ re: "(?<![a-zà-ÿœ])(ai|as|a|avons|avez|ont|avais|avait|avions|aviez|avaient|aura|auras|aurons|aurez|auront|eu) beau ", label: L('avoir beau.', 'avoir beau.'), miss: L('Add avoir beau + infinitive.', 'Thêm avoir beau + nguyên mẫu.') },
            { re: "(?<![a-zà-ÿœ])loin d", label: L('loin de / loin d’être.', 'loin de / loin d’être.'), miss: L('Refute with loin d’être…', 'Bác bỏ bằng loin d’être…') },
            { re: "(?<![a-zà-ÿœ])objecter[\\s\\S]*(?<![a-zà-ÿœ])or(?![a-zà-ÿœ])", label: L('Objection + or.', 'Phản bác + or.'), miss: L('On pourrait objecter que… ; or…', 'On pourrait objecter que… ; or…') }],
          checklist: [L('Concede first, then refute.', 'Nhượng bộ trước, rồi bác bỏ.'), L('50–70 words.', '50–70 từ.')] },
        { id: 'w47d01-s1', kind: 'speak', skill: 'speaking', optional45: true,
          prompt: L('A friend is discouraged: nobody answers his complaint to the mairie. Encourage him with avoir beau and loin de.', 'Một người bạn nản lòng: không ai trả lời đơn khiếu nại của cậu gửi tòa thị chính. Động viên cậu với avoir beau và loin de.'),
          question: 'J’ai beau écrire, personne ne me répond !', reference: 'Ne t’inquiète pas : loin d’être inutile, ta lettre est maintenant dans leur dossier. Ils ont beau être lents, ils devront te répondre.' },
      ],
    },
    {
      id: 'w47d01-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 4, 60: 6 }, outcomes: ['o-concession-refutation'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        mcq('w47d01-c1', 'grammar', 'argument', L('« Nous … beau expliquer, il ne comprend pas. »', '« Nous … beau expliquer, il ne comprend pas. »'), ['avons', 'sommes', 'avions eu'], 0, L('nous avons beau + infinitive.', 'nous avons beau + nguyên mẫu.')),
        mcq('w47d01-c2', 'grammar', 'argument', L('« … d’être fini, le débat ne fait que commencer. »', '« … d’être fini, le débat ne fait que commencer. »'), ['Loin', 'Près', 'Malgré'], 0, L('loin d’être = far from being.', 'loin d’être = còn lâu mới.')),
        mcq('w47d01-c3', 'vocabulary', 'culture', L('In the Dreyfus affair, Alfred Dreyfus was…', 'Trong vụ Dreyfus, Alfred Dreyfus…'), ['innocent, wrongly convicted of treason', 'guilty', 'the author of « J’accuse… ! »'], 0, L('Convicted although innocent; cleared in 1906.', 'Bị kết án dù vô tội; được phục hồi danh dự năm 1906.'), { optionsVi: ['vô tội, bị kết án oan tội phản quốc', 'có tội', 'tác giả của « J’accuse… ! »'] }),
        mcq('w47d01-c4', 'grammar', 'critical-reading', L('Review (week 46): « Zola … que Dreyfus est innocent. » (he states it firmly)', 'Ôn (tuần 46): « Zola … que Dreyfus est innocent. » (ông khẳng định chắc chắn)'), ['affirme', 'prétend', 'nie'], 0, L('affirmer que = to state firmly.', 'affirmer que = khẳng định chắc chắn.')),
      ],
    },
  ],
};

day.provenance.created = '2026-12-02';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-12-02', by: 'Claude (AI acting as French teacher) + automated QA', notes: "Concession and refutation: avoir beau + infinitive, loin de / loin d'être, on pourrait objecter que… ; or…, il n'en reste pas moins que. Story: document presentations in class (Monday 13 September). Culture: Zola's « J'accuse… ! » (L'Aurore, 13 January 1898), the Dreyfus affair (rehabilitation 1906), Clemenceau chose the title. Review (incl. an independent second AI reader with web checks): **the [y] rule compared it to Vietnamese « ư » (that produces [u])** → « i » with rounded lips, as earlier weeks teach; a past item had two defensible answers (il a eu beau) → distractor est; an unidiomatic answer (« fermer le procès ») → faire taire; overstatements (« toute la France a lu la lettre », « a sauvé un innocent », « sans preuve ») toned down; a tautological check item; Mme Dubois no longer quotes a remark from a café scene she did not attend; Clemenceau was the paper's éditorialiste, not its director." };

module.exports = day;
