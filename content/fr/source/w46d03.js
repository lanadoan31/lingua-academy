// Week 46 · Day 3 — Reading: the author's intention — informer, dénoncer, défendre, faire l'éloge de, se moquer de; le texte vise à + infinitive; recognising irony. Texts (evening class, Wednesday 8 September): Mme Dubois's note on Gustave Eiffel's answer to the artists (1887); two readers' letters on the Centre Pompidou (opened 1977, Renzo Piano and Richard Rogers, the coloured pipes outside); Hugo's ironic blog post on Lyon's « Crayon » (the Tour Part-Dieu, 1977). AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-denoncer', fr: 'dénoncer', pos: 'verb', ipa: 'de.nɔ̃.se', en: 'to denounce, to condemn publicly', vi: 'lên án, tố cáo',
    ex: { fr: 'Les artistes dénoncent la tour Eiffel.', en: 'The artists denounce the Eiffel Tower.', vi: 'Các nghệ sĩ lên án tháp Eiffel.' }, note: L('nous dénonçons (ç before o).', 'nous dénonçons (ç trước o).') },
  { id: 'v-viser-a', fr: 'viser à', pos: 'verb', ipa: 'vi.ze a', en: 'to aim to', vi: 'nhằm mục đích',
    ex: { fr: 'Ce texte vise à convaincre le lecteur.', en: 'This text aims to convince the reader.', vi: 'Văn bản này nhằm thuyết phục người đọc.' }, note: L('viser à + infinitive. Near chercher à (Monday).', 'viser à + nguyên mẫu. Gần nghĩa với chercher à (thứ Hai).') },
  { id: 'v-eloge', fr: 'éloge', pos: 'noun', gender: 'm', article: 'l’', plural: 'éloges', ipa: 'e.lɔʒ', en: 'praise (faire l’éloge de = to praise)', vi: 'lời ca ngợi (faire l’éloge de = ca ngợi)',
    ex: { fr: 'Ce lecteur fait l’éloge du Centre Pompidou.', en: 'This reader praises the Centre Pompidou.', vi: 'Độc giả này ca ngợi Trung tâm Pompidou.' }, note: L('Masculine: un éloge.', 'Giống đực: un éloge.') },
  { id: 'v-audacieux', fr: 'audacieux', pos: 'adjective', ipa: 'o.da.sjø', en: 'bold, daring', vi: 'táo bạo',
    ex: { fr: 'Ce bâtiment est audacieux.', en: 'This building is bold.', vi: 'Công trình này thật táo bạo.' }, note: L('Feminine audacieuse. The noun: l’audace (f.).', 'Giống cái audacieuse. Danh từ: l’audace (giống cái).') },
  { id: 'v-ironique', fr: 'ironique', pos: 'adjective', ipa: 'i.ʁɔ.nik', en: 'ironic', vi: 'mỉa mai',
    ex: { fr: 'Son ton est ironique : il dit le contraire de ce qu’il pense.', en: 'His tone is ironic: he says the opposite of what he thinks.', vi: 'Giọng điệu của anh ấy mỉa mai: anh ấy nói ngược lại điều mình nghĩ.' }, note: L('The noun: l’ironie (f.).', 'Danh từ: l’ironie (giống cái).') },
];

const day = {
  ...meta(46, 3, 'b2', L('What does the author want? — intention and irony', 'Tác giả muốn gì? — ý đồ và sự mỉa mai')),
  prerequisites: ['fr-b2-w46-d02'],
  outcomes: [
    { id: 'o-intention', ...L('Say what a text aims to do: inform, denounce, defend, praise, make fun of.', 'Nói một văn bản nhằm làm gì: thông tin, lên án, bảo vệ, ca ngợi, chế giễu.') },
    { id: 'o-ironie', ...L('Recognise irony: saying the opposite of what one thinks.', 'Nhận ra sự mỉa mai: nói ngược lại điều mình nghĩ.') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w46d03-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 5, 60: 7 }, outcomes: ['o-intention'],
      title: L('New words: what a text does', 'Từ mới: văn bản làm gì'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w46d03-v-match', 'vocabulary', 'critical-reading', L('Match each word with its meaning.', 'Nối mỗi từ với nghĩa của nó.'),
          [['dénoncer', L('to denounce', 'lên án')], ['viser à', L('to aim to', 'nhằm')], ['faire l’éloge de', L('to praise', 'ca ngợi')], ['se moquer de', L('to make fun of', 'chế giễu')], ['ironique', L('ironic', 'mỉa mai')], ['audacieux', L('bold', 'táo bạo')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
      ],
    },
    {
      id: 'w46d03-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 8, 60: 10 }, outcomes: ['o-intention', 'o-ironie'],
      title: L('Grammar for reading: naming the intention', 'Ngữ pháp cho việc đọc: gọi tên ý đồ'),
      grammarTopic: { id: 'g-intention-auteur', level: 'b2', title: L('The author’s intention: le texte vise à / cherche à + infinitive; informer, dénoncer, défendre, faire l’éloge de, se moquer de; irony', 'Ý đồ của tác giả: le texte vise à / cherche à + nguyên mẫu; informer, dénoncer, défendre, faire l’éloge de, se moquer de; sự mỉa mai') },
      steps: [
        info('w46d03-g-i1', L('Four kinds of intention, and how to spot them', 'Bốn loại ý đồ, và cách nhận ra chúng'), [
          { t: 'table', head: [L('The text…', 'Văn bản…'), L('Clues', 'Dấu hiệu'), L('Example', 'Ví dụ')], rows: [
            ['vise à informer', L('dates, figures, few adjectives', 'ngày tháng, con số, ít tính từ'), 'Le Centre a ouvert en 1977.'],
            ['dénonce', L('strong negative words, il est scandaleux que…', 'từ ngữ tiêu cực mạnh, il est scandaleux que…'), 'une tour monstrueuse'],
            ['défend / fait l’éloge de', L('positive words, arguments for', 'từ ngữ tích cực, lý lẽ ủng hộ'), 'un bâtiment audacieux et joyeux'],
            ['se moque de', L('exaggeration, irony, a funny comparison', 'phóng đại, mỉa mai, so sánh buồn cười'), 'Quelle chance d’avoir un crayon géant !']] },
          { t: 'p', text: L('Irony says the opposite of what one thinks, and counts on the reader to understand: « Bravo, encore une belle idée ! » after a bad idea. In writing, look for praise that is too strong, an exclamation mark, or a detail that contradicts the praise.', 'Mỉa mai là nói ngược lại điều mình nghĩ, và tin rằng người đọc sẽ hiểu: « Bravo, encore une belle idée ! » sau một ý tưởng tồi. Khi đọc, hãy tìm lời khen quá mức, dấu chấm than, hoặc một chi tiết mâu thuẫn với lời khen.') },
        ]),
        mcq('w46d03-g-e1', 'grammar', 'critical-reading', L('« Le Centre Pompidou a ouvert en 1977. » The sentence…', '« Le Centre Pompidou a ouvert en 1977. » Câu này…'), ['makes fun', 'denounces', 'informs'], 2, L('A date, no judgement: it informs.', 'Một ngày tháng, không có nhận định: nó thông tin.'), { optionsVi: ['chế giễu', 'lên án', 'thông tin'] }),
        mcq('w46d03-g-e2', 'grammar', 'critical-reading', L('Complete: « Ce texte vise … dénoncer un projet. »', 'Hoàn thành: « Ce texte vise … dénoncer un projet. »'), ['de', 'à', '—'], 1, L('viser à + infinitive.', 'viser à + nguyên mẫu.'), { optionsVi: ['de', 'à', '— (không có giới từ)'] }),
        mcq('w46d03-g-e3', 'grammar', 'critical-reading', L('After a terrible concert: « Quelle soirée magnifique ! » This is…', 'Sau một buổi hòa nhạc tồi tệ: « Quelle soirée magnifique ! » Đây là…'), ['information', 'praise', 'irony'], 2, L('The opposite of what one thinks.', 'Ngược lại điều mình nghĩ.'), { optionsVi: ['thông tin', 'lời khen', 'mỉa mai'] }),
        text('w46d03-g-e4', 'grammar', 'critical-reading', L('One word: « Le lecteur fait l’___ du bâtiment : il le trouve magnifique. »', 'Một từ: « Le lecteur fait l’___ du bâtiment : il le trouve magnifique. »'), ['éloge'], L('faire l’éloge de = to praise.', 'faire l’éloge de = ca ngợi.'), { frame: 'Le lecteur fait l’___ du bâtiment : il le trouve magnifique.' }),
      ],
    },
    {
      id: 'w46d03-read', type: 'reading', skill: 'reading', minutes: { 45: 20, 60: 27 }, outcomes: ['o-intention', 'o-ironie'],
      title: L('Reading: three texts, three intentions', 'Đọc: ba văn bản, ba ý đồ'),
      steps: [
        { id: 'w46d03-r-text1', kind: 'reading', heading: L('Mme Dubois’s note — « Eiffel répond »', 'Ghi chú của cô Dubois — « Eiffel trả lời »'), words: 85, origin: 'original',
          intro: L('Wednesday 8 September, evening class. Mme Dubois hands out the second half of Monday’s story.', 'Thứ tư, ngày 8 tháng chín, buổi học tối. Cô Dubois phát phần thứ hai của câu chuyện hôm thứ hai.'),
          paras: [
            'Gustave Eiffel ne reste pas silencieux. Dans la presse, il répond aux artistes : il souligne que la tour sera la plus haute construction du monde, et il nie qu’elle soit inutile. Elle servira, dit-il, à la science.',
            'Surtout, il affirme que la tour « aura sa beauté propre ». Pour lui, une construction solide et bien calculée peut être belle.',
            'Il faut admettre qu’il a gagné : sa concession ne durait que vingt ans, et en 1909 la tour aurait pu être démontée. Elle est toujours là.'],
          annotations: {} },
        mcq('w46d03-r-q1', 'reading', 'critical-reading', L('What does Eiffel stress (souligne)?', 'Eiffel nhấn mạnh (souligne) điều gì?'), ['That the tower is useless', 'That the tower will be the tallest building in the world', 'That the artists are right'], 1, L('il souligne que la tour sera la plus haute construction du monde.', 'ông nhấn mạnh rằng tòa tháp sẽ là công trình cao nhất thế giới.'), { optionsVi: ['Rằng tòa tháp vô ích', 'Rằng tòa tháp sẽ là công trình cao nhất thế giới', 'Rằng các nghệ sĩ có lý'] }),
        mcq('w46d03-r-q2', 'reading', 'critical-reading', L('What is Eiffel’s intention?', 'Ý đồ của Eiffel là gì?'), ['He only gives information', 'He makes fun of Paris', 'He defends his tower'], 2, L('He answers point by point and defends his project.', 'Ông trả lời từng điểm và bảo vệ dự án của mình.'), { optionsVi: ['Ông chỉ đưa thông tin', 'Ông chế giễu Paris', 'Ông bảo vệ tòa tháp của mình'] }),
        mcq('w46d03-r-q3', 'reading', 'culture', L('How long did Eiffel’s concession last?', 'Quyền khai thác của Eiffel kéo dài bao lâu?'), ['Two years', 'Twenty years', 'For ever'], 1, L('« vingt ans » — in 1909 the tower could have been taken down; it is still there.', '« hai mươi năm » — năm 1909 tòa tháp đã có thể bị tháo dỡ; nó vẫn còn đó.'), { optionsVi: ['Hai năm', 'Hai mươi năm', 'Mãi mãi'] }),
        { id: 'w46d03-r-text2', kind: 'reading', heading: L('Le Petit Journal — « Courrier des lecteurs : le Centre Pompidou »', 'Le Petit Journal — « Thư bạn đọc: Trung tâm Pompidou »'), words: 100, origin: 'original',
          intro: L('Two letters printed side by side in the neighbourhood paper.', 'Hai lá thư được in cạnh nhau trên tờ báo khu phố.'),
          paras: [
            'Lettre 1 — « Je suis allée au Centre Pompidou pour la première fois en 1980, et je n’ai jamais oublié ce choc. Les architectes, Renzo Piano et Richard Rogers, ont mis les {{tuyaux|a-tuyaux}} à l’extérieur, en couleurs : bleu, vert, jaune, rouge. Ce bâtiment est audacieux et joyeux. C’est un musée qui n’a pas peur ! » — Mme Leroy',
            'Lettre 2 — « On l’a {{surnommé|a-surnomme}} « la {{raffinerie|a-raffinerie}} », et ce n’est pas un compliment. Depuis 1977, on nous explique que c’est génial. Moi, je pense toujours qu’une usine n’a rien à faire au milieu des vieilles rues de Paris. » — M. Petitjean'],
          annotations: {
            'a-tuyaux': { fr: 'un tuyau', en: 'a pipe', vi: 'một đường ống', note: null },
            'a-surnomme': { fr: 'surnommer', en: 'to nickname', vi: 'đặt biệt danh', note: null },
            'a-raffinerie': { fr: 'une raffinerie', en: 'an oil refinery', vi: 'nhà máy lọc dầu', note: null } } },
        mcq('w46d03-r-q4', 'reading', 'critical-reading', L('Letter 1 (Mme Leroy):', 'Thư 1 (bà Leroy):'), ['only informs', 'denounces the building', 'praises the building'], 2, L('audacieux et joyeux, un musée qui n’a pas peur: an éloge.', 'audacieux et joyeux, một bảo tàng không biết sợ: một lời ca ngợi.'), { optionsVi: ['chỉ đưa thông tin', 'lên án công trình', 'ca ngợi công trình'] }),
        mcq('w46d03-r-q5', 'reading', 'critical-reading', L('Letter 2 (M. Petitjean):', 'Thư 2 (ông Petitjean):'), ['praises the building', 'criticises the building', 'tells a funny story'], 1, L('« la raffinerie… ce n’est pas un compliment », « une usine ».', '« nhà máy lọc dầu… đó không phải lời khen », « một nhà máy ».'), { optionsVi: ['ca ngợi công trình', 'chỉ trích công trình', 'kể một câu chuyện vui'] }),
        mcq('w46d03-r-q6', 'reading', 'culture', L('What is unusual about the Centre Pompidou’s architecture?', 'Kiến trúc Trung tâm Pompidou có gì khác thường?'), ['The coloured pipes are on the outside', 'It is a pyramid of glass', 'It is underground'], 0, L('Piano and Rogers put the pipes outside, in colours.', 'Piano và Rogers đặt các đường ống ở bên ngoài, sơn màu.'), { optionsVi: ['Các đường ống màu nằm ở bên ngoài', 'Nó là một kim tự tháp bằng kính', 'Nó nằm dưới lòng đất'] }),
        { id: 'w46d03-r-text3', kind: 'reading', heading: L('Le blog de Hugo — « Merci, le Crayon ! »', 'Blog của Hugo — « Cảm ơn, Cây Bút Chì! »'), words: 70, origin: 'original',
          intro: L('Hugo’s new post, in his usual tone.', 'Bài viết mới của Hugo, với giọng điệu quen thuộc của anh.'),
          paras: [
            'À Lyon, nous avons une grande chance : le « Crayon », la tour de la Part-Dieu, construite en 1977. Grâce à lui, on ne se perd jamais : on le voit de partout !',
            'Certains ne l’aiment pas. Quelle idée ! Un crayon géant de 165 mètres, c’est exactement ce qui manquait au paysage, juste en face de Fourvière.',
            'Bon, j’avoue : je l’aime un peu, mon Crayon. Mais ne le dites à personne.'],
          annotations: {} },
        mcq('w46d03-r-q7', 'reading', 'critical-reading', L('« c’est exactement ce qui manquait au paysage » — Hugo is…', '« c’est exactement ce qui manquait au paysage » — Hugo đang…'), ['being ironic', 'giving a fact', 'denouncing Fourvière'], 0, L('Praise that is too strong: irony.', 'Lời khen quá mức: mỉa mai.'), { optionsVi: ['mỉa mai', 'đưa ra một sự thật', 'lên án Fourvière'] }),
        mcq('w46d03-r-q8', 'reading', 'critical-reading', L('And in the last paragraph?', 'Còn ở đoạn cuối?'), ['He admits he likes the tower a little', 'He wants the tower destroyed', 'He moves to Paris'], 0, L('« j’avoue : je l’aime un peu » — irony, then a sincere confession.', '« thú thật: tôi hơi thích nó » — mỉa mai, rồi một lời thú nhận chân thành.'), { optionsVi: ['Anh thừa nhận hơi thích tòa tháp', 'Anh muốn phá tòa tháp', 'Anh chuyển đến Paris'] }),
        match('w46d03-r-e1', 'reading', 'critical-reading', L('Match each text with its main intention.', 'Nối mỗi văn bản với ý đồ chính của nó.'),
          [['Eiffel répond', L('defends a project', 'bảo vệ một dự án')], ['Lettre de M. Petitjean', L('criticises a building', 'chỉ trích một công trình')], ['Merci, le Crayon !', L('makes fun, with affection', 'chế giễu, với sự trìu mến')]],
          L('Same city life, three intentions.', 'Cùng đời sống thành phố, ba ý đồ.')),
      ],
    },
    {
      id: 'w46d03-produce', type: 'production', skill: 'writing', minutes: { 45: 7, 60: 9 }, outcomes: ['o-intention'],
      title: L('Writing: name the intention', 'Viết: gọi tên ý đồ'),
      steps: [
        { id: 'w46d03-w1', kind: 'write', skill: 'writing',
          prompt: L('Write 50–70 words comparing the two readers’ letters: say what each one wants to do (fait l’éloge de / dénonce / vise à…) and give one clue from each text.', 'Viết 50–70 từ so sánh hai lá thư bạn đọc: nói mỗi người muốn làm gì (fait l’éloge de / dénonce / vise à…) và đưa ra một dấu hiệu từ mỗi văn bản.'),
          model: 'Les deux lettres parlent du Centre Pompidou, mais leurs intentions sont opposées. Mme Leroy fait l’éloge du bâtiment : elle le trouve « audacieux et joyeux ». En revanche, M. Petitjean le critique : il rappelle qu’on l’a surnommé « la raffinerie » et il pense qu’une usine n’a rien à faire à Paris. Sa lettre vise à dénoncer le bâtiment.',
          hints: [{ re: "(?<![a-zà-ÿœ])(éloge|dénonc|vise à|cherche à|critique|défend|se moque)", label: L('An intention verb.', 'Một động từ chỉ ý đồ.'), miss: L('Name the intention: fait l’éloge de, dénonce, vise à…', 'Gọi tên ý đồ: fait l’éloge de, dénonce, vise à…') },
            { re: "«", label: L('A quotation as a clue.', 'Một trích dẫn làm dấu hiệu.'), miss: L('Quote a word from the text « … ».', 'Trích một từ trong văn bản « … ».') },
            { re: "(?<![a-zà-ÿœ])(en revanche|alors que|tandis que|mais)", label: L('A contrast.', 'Một sự đối lập.'), miss: L('Contrast the two letters: en revanche, alors que…', 'Đối chiếu hai lá thư: en revanche, alors que…') }],
          checklist: [L('One clue from each letter.', 'Một dấu hiệu từ mỗi lá thư.'), L('50–70 words.', '50–70 từ.')] },
      ],
    },
    {
      id: 'w46d03-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 5, 60: 7 }, outcomes: ['o-intention', 'o-ironie'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        mcq('w46d03-c1', 'vocabulary', 'critical-reading', L('« Il dit le contraire de ce qu’il pense. » His tone is…', '« Il dit le contraire de ce qu’il pense. » Giọng điệu của anh ấy…'), ['ironique', 'fiable', 'objectif'], 0, L('ironique.', 'ironique (mỉa mai).')),
        mcq('w46d03-c2', 'grammar', 'critical-reading', L('« Eiffel nie que la tour … inutile. »', '« Eiffel nie que la tour … inutile. »'), ['soit', 'est', 'sera'], 0, L('nier que + subjunctive (Monday).', 'nier que + subjonctif (thứ Hai).')),
        mcq('w46d03-c3', 'vocabulary', 'culture', L('Who designed the Centre Pompidou?', 'Ai thiết kế Trung tâm Pompidou?'), ['Renzo Piano and Richard Rogers', 'I. M. Pei', 'Gustave Eiffel'], 0, L('Piano and Rogers; opened in 1977.', 'Piano và Rogers; mở cửa năm 1977.'), { optionsVi: ['Renzo Piano và Richard Rogers', 'I. M. Pei', 'Gustave Eiffel'] }),
        mcq('w46d03-c4', 'grammar', 'critical-reading', L('Review (Tuesday): « Il paraît que le Crayon va être repeint. » This is…', 'Ôn (thứ Ba): « Il paraît que le Crayon va être repeint. » Đây là…'), ['a rumour', 'a fact', 'an opinion'], 0, L('il paraît que = unverified.', 'il paraît que = chưa kiểm chứng.'), { optionsVi: ['một tin đồn', 'một sự thật', 'một ý kiến'] }),
      ],
    },
  ],
};

day.provenance.created = '2026-12-02';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-12-02', by: 'Claude (AI acting as French teacher) + automated QA', notes: "The author's intention: informer, dénoncer, défendre, faire l'éloge de, se moquer de; viser à + infinitive; irony. Texts: Eiffel's reply in the press (« la tour aura sa beauté propre », the twenty-year concession to 1909), two readers' letters on the Centre Pompidou (1977, Piano and Rogers, the coloured pipes, « la raffinerie »), Hugo's ironic post on Lyon's « Crayon » (Tour Part-Dieu, 1977, 165 m). Review: Eiffel did not concede the height, he boasted of it → « il souligne que la tour sera la plus haute construction du monde »; the Part-Dieu is not between Fourvière and the Croix-Rousse → « juste en face de Fourvière »; the concession wording made precise; « five intentions » with four rows → four; se moquer de (taught week 39) removed from new words; laid and immense replaced." };

module.exports = day;
