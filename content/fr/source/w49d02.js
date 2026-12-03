// Week 49 · Day 2 — DELF B2 preparation, listening and pronunciation: listening for stance and certainty — apparemment, visiblement, sans doute, il semblerait que, d'après / selon; the candidate manual's listening tips (read the questions before listening; take notes during the first listening; listen to the speakers' positions and tone). Story: Tuesday 28 September, Yuki and Mei listen to a radio press review on Paris Fashion Week. Culture: the Paris women's ready-to-wear shows (late September – early October), « les petites mains » of the couture workshops, Hermès (a harness-maker founded in Paris in 1837; the silk carré, 1937). Pronunciation: homophones (cent / sans / sang; vert / verre / vers). DELF facts: docs/DELF_B2_FACTS.md. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-visiblement', fr: 'visiblement', pos: 'adverb', ipa: 'vi.zi.blə.mɑ̃', en: 'clearly, evidently', vi: 'rõ ràng là',
    ex: { fr: 'Visiblement, le public a adoré la collection.', en: 'Clearly the audience loved the collection.', vi: 'Rõ ràng là khán giả rất thích bộ sưu tập.' }, note: L('Stronger than apparemment: the speaker has seen signs.', 'Mạnh hơn apparemment: người nói đã thấy dấu hiệu.') },
  { id: 'v-collection', fr: 'collection', pos: 'noun', gender: 'f', article: 'la', plural: 'collections', ipa: 'kɔ.lɛk.sjɔ̃', en: 'collection (of a designer)', vi: 'bộ sưu tập',
    ex: { fr: 'La collection printemps-été est présentée en automne.', en: 'The spring-summer collection is shown in the autumn.', vi: 'Bộ sưu tập xuân-hè được giới thiệu vào mùa thu.' }, note: null },
  { id: 'v-petites-mains', fr: 'petites mains', pos: 'noun', gender: 'f', article: 'les', plural: 'petites mains', ipa: 'pə.tit mɛ̃', en: 'skilled seamstresses of the couture workshops', vi: 'những người thợ may lành nghề của các xưởng thời trang cao cấp',
    ex: { fr: 'Sans les petites mains, pas de haute couture.', en: 'Without the seamstresses, no haute couture.', vi: 'Không có những người thợ may lành nghề thì không có thời trang cao cấp.' }, note: L('Often plural; singular: une petite main (one of these seamstresses).', 'Thường ở số nhiều; số ít: une petite main (một người thợ may như vậy).') },
  { id: 'v-carre', fr: 'carré', pos: 'noun', gender: 'm', article: 'le', plural: 'carrés', ipa: 'ka.ʁe', en: 'square silk scarf', vi: 'khăn lụa vuông',
    ex: { fr: 'Le carré en soie est un classique.', en: 'The square silk scarf is a classic.', vi: 'Chiếc khăn lụa vuông là một món kinh điển.' }, note: L('Also the adjective carré (square).', 'Cũng là tính từ carré (vuông).') },
];

const day = {
  ...meta(49, 2, 'b2', L('Listening for stance — Paris Fashion Week on the radio', 'Nghe để nắm lập trường — Tuần lễ thời trang Paris trên radio')),
  prerequisites: ['fr-delf-b2-w49-d01'],
  outcomes: [
    { id: 'o-ecoute-certitude', ...L('Hear how sure a speaker is: apparemment, visiblement, sans doute, il semblerait que.', 'Nghe ra người nói chắc chắn đến đâu: apparemment, visiblement, sans doute, il semblerait que.') },
    { id: 'o-methode-ecoute', ...L('Apply the candidate manual’s listening method: questions first, notes, positions and tone.', 'Áp dụng phương pháp nghe trong sổ tay thí sinh: câu hỏi trước, ghi chú, lập trường và giọng điệu.') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w49d02-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 5, 60: 7 }, outcomes: ['o-ecoute-certitude'],
      title: L('New words: fashion on the air', 'Từ mới: thời trang trên sóng radio'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w49d02-v-match', 'vocabulary', 'media', L('Match each word with its meaning.', 'Nối mỗi từ với nghĩa của nó.'),
          [['apparemment', L('apparently', 'có vẻ như')], ['visiblement', L('clearly', 'rõ ràng là')], ['la collection', L('collection', 'bộ sưu tập')], ['les petites mains', L('couture seamstresses', 'thợ may lành nghề')], ['le carré', L('square silk scarf', 'khăn lụa vuông')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
      ],
    },
    {
      id: 'w49d02-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 7, 60: 9 }, outcomes: ['o-ecoute-certitude'],
      title: L('How sure is the speaker?', 'Người nói chắc chắn đến đâu?'),
      grammarTopic: { id: 'g-certitude-oral', level: 'b2', title: L('Degrees of certainty when listening: visiblement / sans aucun doute (sure) — sans doute / probablement (probable) — apparemment / il semblerait que + subjunctive / selon… (reported, unchecked)', 'Mức độ chắc chắn khi nghe: visiblement / sans aucun doute (chắc chắn) — sans doute / probablement (có lẽ) — apparemment / il semblerait que + subjonctif / selon… (thuật lại, chưa kiểm chứng)') },
      steps: [
        info('w49d02-g-i1', L('A scale of certainty', 'Thang đo mức độ chắc chắn'), [
          { t: 'table', head: [L('Level', 'Mức độ'), L('Words', 'Từ ngữ'), L('Example', 'Ví dụ')], rows: [
            [L('sure', 'chắc chắn'), 'visiblement · sans aucun doute · il est certain que', 'Visiblement, le public a adoré.'],
            [L('probable', 'có lẽ'), 'sans doute (week 41) · probablement · il est probable que', 'Ce sera sans doute la collection de l’année.'],
            [L('reported, unchecked', 'thuật lại, chưa kiểm chứng'), 'apparemment · il paraît que · il semblerait que + subjonctif · selon… + conditionnel', 'Il semblerait que la créatrice parte bientôt.']] },
          { t: 'p', text: L('Careful: « sans doute » means probably; to say « certainly », say « sans aucun doute ». The candidate manual also advises paying attention to the speakers’ positions and to the tone they use.', 'Chú ý: « sans doute » nghĩa là có lẽ; để nói « chắc chắn », hãy dùng « sans aucun doute ». Sổ tay thí sinh cũng khuyên chú ý đến lập trường của người nói và giọng điệu họ dùng.') },
        ]),
        mcq('w49d02-g-e1', 'grammar', 'certainty', L('« Apparemment, la créatrice va quitter sa maison. » The speaker…', '« Apparemment, la créatrice va quitter sa maison. » Người nói…'), ['is certain', 'reports something not confirmed', 'denies it'], 1, L('apparemment = it seems (from appearances or hearsay), not confirmed.', 'apparemment = có vẻ như (theo bề ngoài hoặc nghe nói), chưa xác nhận.'), { optionsVi: ['chắc chắn', 'thuật lại điều chưa được xác nhận', 'phủ nhận'] }),
        mcq('w49d02-g-e2', 'grammar', 'certainty', L('Which expression means « certainly »?', 'Cách nói nào có nghĩa « chắc chắn »?'), ['il paraît que', 'sans doute', 'sans aucun doute'], 2, L('sans doute = probably!', 'sans doute = có lẽ!')),
        mcq('w49d02-g-e3', 'grammar', 'subjonctif', L('« Il semblerait que le défilé … annulé. »', '« Il semblerait que le défilé … annulé. »'), ['est', 'soit', 'sera'], 1, L('il semblerait que + subjunctive (like il semble que, week 42).', 'il semblerait que + subjonctif (như il semble que, tuần 42).')),
        match('w49d02-g-e4', 'grammar', 'certainty', L('Match each sentence with the speaker’s certainty.', 'Nối mỗi câu với mức độ chắc chắn của người nói.'),
          [['Visiblement, tout le monde a aimé.', L('sure', 'chắc chắn')], ['Ce sera sans doute un succès.', L('probable', 'có lẽ')], ['Il paraît que les places coûtent cher.', L('reported, unchecked', 'thuật lại, chưa kiểm chứng')]],
          L('Three degrees.', 'Ba mức độ.')),
      ],
    },
    {
      id: 'w49d02-listen', type: 'listening', skill: 'listening', minutes: { 45: 16, 60: 21 }, outcomes: ['o-ecoute-certitude', 'o-methode-ecoute'],
      title: L('Listening: « La revue de presse mode »', 'Nghe: « Điểm báo thời trang »'),
      steps: [
        info('w49d02-l-i1', L('Before you listen: the manual’s method', 'Trước khi nghe: phương pháp trong sổ tay'), [
          { t: 'p', text: L('From the DELF B2 candidate manual: read the questions before listening and try to anticipate the answers; during the first listening, note the type of document, the theme, the main idea and the key words; stay attentive to the speakers’ positions and to their tone. Read the questions below first, then listen.', 'Theo sổ tay thí sinh DELF B2: đọc câu hỏi trước khi nghe và thử đoán trước câu trả lời; trong lần nghe đầu, ghi lại loại tài liệu, chủ đề, ý chính và từ khóa; chú ý đến lập trường và giọng điệu của người nói. Hãy đọc các câu hỏi bên dưới trước, rồi mới nghe.') },
        ]),
        { id: 'w49d02-l-d1', kind: 'dialogue', heading: L('On the radio: a press review', 'Trên radio: một bản điểm báo'), context: L('Tuesday 28 September, 19 h, at Yuki’s flat-share in the Croix-Rousse. Yuki and Mei listen to a culture programme. A presenter and a fashion journalist (vous).', 'Thứ ba, ngày 28 tháng chín, 19 giờ, ở căn hộ chung của Yuki tại Croix-Rousse. Yuki và Mei nghe một chương trình văn hóa. Một người dẫn chương trình và một nhà báo thời trang (xưng vous).'), lines: [
          { sp: 'Le présentateur', fr: 'Bonsoir. C’est la semaine de la mode à Paris : comme chaque fin septembre, les créateurs présentent leurs collections de prêt-à-porter pour le printemps prochain. Madame, qu’en dit la presse ?', en: 'Good evening. It’s fashion week in Paris: as at every end of September, designers show their ready-to-wear collections for next spring. Madam, what does the press say?', vi: 'Chào buổi tối. Đây là tuần lễ thời trang ở Paris: như mỗi cuối tháng chín, các nhà thiết kế giới thiệu bộ sưu tập may sẵn cho mùa xuân tới. Thưa bà, báo chí nói gì?' },
          { sp: 'La journaliste', fr: 'Visiblement, le public a adoré le premier défilé : dix minutes d’applaudissements. En revanche, il semblerait que plusieurs maisons aient réduit le nombre de leurs invités. Apparemment, les places sont plus rares que jamais.', en: 'Clearly the audience loved the first show: ten minutes of applause. On the other hand, it would seem that several houses have reduced the number of their guests. Apparently, seats are rarer than ever.', vi: 'Rõ ràng là khán giả rất thích buổi trình diễn đầu tiên: mười phút vỗ tay. Mặt khác, có vẻ như một số hãng đã giảm số khách mời. Nghe nói chỗ ngồi hiếm hơn bao giờ hết.' },
          { sp: 'Le présentateur', fr: 'Et derrière le podium ?', en: 'And behind the catwalk?', vi: 'Còn phía sau sàn diễn thì sao?' },
          { sp: 'La journaliste', fr: 'Les petites mains, ces couturières qui cousent pendant des centaines d’heures. On les voit rarement, et pourtant, sans elles, pas de défilé. Pour moi, ce sont les véritables stars de la semaine.', en: 'The petites mains, the seamstresses who sew for hundreds of hours. You rarely see them, and yet without them, no show. For me, they are the real stars of the week.', vi: 'Những « bàn tay nhỏ », những người thợ may khâu hàng trăm giờ. Ta hiếm khi thấy họ, vậy mà không có họ thì không có buổi trình diễn nào. Với tôi, họ mới là những ngôi sao thực sự của tuần lễ.' },
          { sp: 'Le présentateur', fr: 'Un mot sur Hermès, qui fêtera ses deux cents ans en 2037 ?', en: 'A word on Hermès, which will celebrate its two hundredth anniversary in 2037?', vi: 'Đôi lời về Hermès, hãng sẽ kỷ niệm hai trăm năm vào năm 2037?' },
          { sp: 'La journaliste', fr: 'Oui, dans dix ans ! N’oublions pas qu’Hermès était d’abord un atelier de harnais, fondé à Paris en 1837 pour les chevaux. Le célèbre carré de soie n’est arrivé qu’en 1937. Ce sera sans doute la fête de la décennie.', en: 'Yes, in ten years! Let’s not forget that Hermès was first a harness-maker, founded in Paris in 1837 for horses. The famous silk carré only arrived in 1937. It will probably be the party of the decade.', vi: 'Vâng, mười năm nữa! Đừng quên rằng Hermès lúc đầu là một xưởng làm yên cương, thành lập ở Paris năm 1837 cho ngựa. Chiếc khăn lụa vuông nổi tiếng mãi đến năm 1937 mới ra đời. Có lẽ đó sẽ là bữa tiệc của thập kỷ.' }],
          glossary: [['le prêt-à-porter', L('ready-to-wear', 'thời trang may sẵn')], ['un défilé', L('a fashion show (week 38: a parade)', 'buổi trình diễn thời trang (tuần 38: cuộc diễu hành)')], ['le podium', L('the catwalk', 'sàn diễn')], ['un atelier de harnais', L('a harness-maker’s workshop', 'xưởng làm yên cương')], ['une décennie', L('a decade', 'một thập kỷ')]] },
        mcq('w49d02-l-q1', 'listening', 'culture', L('What is shown in Paris at the end of September?', 'Cuối tháng chín, ở Paris người ta giới thiệu gì?'), ['Haute couture for the summer just ended', 'Winter coats only', 'Ready-to-wear collections for next spring'], 2, L('« leurs collections de prêt-à-porter pour le printemps prochain ».', '« leurs collections de prêt-à-porter pour le printemps prochain » (bộ sưu tập may sẵn cho mùa xuân tới).'), { optionsVi: ['Thời trang cao cấp cho mùa hè vừa qua', 'Chỉ có áo khoác mùa đông', 'Các bộ sưu tập may sẵn cho mùa xuân tới'] }),
        mcq('w49d02-l-q2', 'listening', 'certainty', L('« Visiblement, le public a adoré » — how sure is the journalist?', '« Visiblement, le public a adoré » — nhà báo chắc chắn đến đâu?'), ['not sure at all', 'sure: she saw ten minutes of applause', 'she reports a rumour'], 1, L('visiblement + a visible fact.', 'visiblement + một sự kiện thấy được.'), { optionsVi: ['hoàn toàn không chắc', 'chắc chắn: bà đã thấy mười phút vỗ tay', 'bà thuật lại một tin đồn'] }),
        mcq('w49d02-l-q3', 'listening', 'certainty', L('« il semblerait que plusieurs maisons aient réduit le nombre de leurs invités » — this information is…', '« il semblerait que plusieurs maisons aient réduit le nombre de leurs invités » — thông tin này…'), ['false', 'certain', 'not confirmed'], 2, L('il semblerait que + subjunctive: reported with caution.', 'il semblerait que + subjonctif: thuật lại thận trọng.'), { optionsVi: ['sai', 'chắc chắn', 'chưa được xác nhận'] }),
        mcq('w49d02-l-q4', 'listening', 'critical-reading', L('What is the journalist’s own opinion about « les petites mains »?', 'Ý kiến riêng của nhà báo về « les petites mains » là gì?'), ['They are not important', 'They are the real stars of the week', 'They should be on the catwalk'], 1, L('« Pour moi, ce sont les véritables stars » — an opinion, clearly marked.', '« Pour moi… » — một ý kiến được đánh dấu rõ.'), { optionsVi: ['Họ không quan trọng', 'Họ là những ngôi sao thực sự của tuần lễ', 'Họ nên bước lên sàn diễn'] }),
        mcq('w49d02-l-q5', 'listening', 'culture', L('What was Hermès at the beginning?', 'Ban đầu Hermès là gì?'), ['A fashion magazine', 'A perfume house founded in 1937', 'A harness-maker founded in Paris in 1837'], 2, L('Un atelier de harnais, 1837; the silk carré came in 1937.', 'Một xưởng làm yên cương, 1837; khăn lụa vuông ra đời năm 1937.'), { optionsVi: ['Một tạp chí thời trang', 'Một hãng nước hoa thành lập năm 1937', 'Một xưởng làm yên cương thành lập ở Paris năm 1837'] }),
        mcq('w49d02-l-q6', 'listening', 'certainty', L('« Ce sera sans doute la fête de la décennie. » — sans doute means…', '« Ce sera sans doute la fête de la décennie. » — sans doute nghĩa là…'), ['probably', 'certainly', 'without question'], 0, L('sans doute = probably (sans aucun doute = certainly).', 'sans doute = có lẽ (sans aucun doute = chắc chắn).'), { optionsVi: ['có lẽ', 'chắc chắn', 'không còn gì phải bàn'] }),
        dictation('w49d02-l-dict1', 'Apparemment, les places sont plus rares que jamais.', L('apparemment [a.pa.ʁa.mɑ̃].', 'apparemment [a.pa.ʁa.mɑ̃].')),
      ],
    },
    {
      id: 'w49d02-pron', type: 'pronunciation', skill: 'pronunciation', minutes: { 45: 7, 60: 9 }, outcomes: ['o-methode-ecoute'],
      title: L('Pronunciation: same sound, different words', 'Phát âm: cùng âm, khác từ'),
      steps: [
        info('w49d02-p-i1', L('Homophones: context decides', 'Từ đồng âm: ngữ cảnh quyết định'), [
          { t: 'table', head: [L('Sound', 'Âm'), L('Words', 'Các từ')], rows: [
            ['[sɑ̃]', L('cent (100) · sans (without) · sang (blood) · s’en (s’en aller)', 'cent (100) · sans (không có) · sang (máu) · s’en (s’en aller)')],
            ['[vɛʁ]', L('vert (green) · verre (glass) · vers (towards; a line of poetry) · ver (worm)', 'vert (xanh lá) · verre (cốc, thủy tinh) · vers (về phía; câu thơ) · ver (con sâu)')],
            ['[mɛ̃]', L('main (hand) · maint (many, formal)', 'main (bàn tay) · maint (nhiều, trang trọng)')]] },
          { t: 'p', text: L('In a listening test you cannot see the spelling: the grammar around the word decides (un, une, des; a verb or a noun).', 'Trong bài thi nghe, bạn không thấy chính tả: ngữ pháp xung quanh từ đó quyết định (un, une, des; động từ hay danh từ).') },
        ]),
        mcq('w49d02-p-e1', 'pronunciation', 'sounds', L('Listen. Which word is it?', 'Nghe. Đó là từ nào?'), ['cent', 'sans', 'sang'], 0, L('A number: cent heures (with liaison: [sɑ̃.tœʁ]).', 'Một con số: cent heures (có nối âm: [sɑ̃.tœʁ]).'), { audio: 'Elles ont cousu pendant cent heures.' }),
        mcq('w49d02-p-e2', 'pronunciation', 'sounds', L('Listen. Which word is it?', 'Nghe. Đó là từ nào?'), ['verre', 'vert', 'vers'], 0, L('un verre d’eau: a noun after un.', 'un verre d’eau: danh từ sau un.'), { audio: 'Elle a bu un verre d’eau.' }),
        mcq('w49d02-p-e3', 'pronunciation', 'sounds', L('Listen. Which word is it?', 'Nghe. Đó là từ nào?'), ['sans', 'cent', 'sang'], 0, L('« sans elles »: without them.', '« sans elles »: không có họ.'), { audio: 'Sans elles, pas de défilé.' }),
        dictation('w49d02-p-dict1', 'Elle porte un carré vert.', L('vert: the colour (adjective after a noun).', 'vert: màu sắc (tính từ sau danh từ).')),
      ],
    },
    {
      id: 'w49d02-produce', type: 'production', skill: 'speaking', minutes: { 45: 5, 60: 7 }, outcomes: ['o-ecoute-certitude'],
      title: L('Speaking: report with the right certainty', 'Nói: thuật lại với đúng mức độ chắc chắn'),
      steps: [
        { id: 'w49d02-s1', kind: 'speak', skill: 'speaking',
          prompt: L('Tell a friend what you heard on the radio, marking what is sure (visiblement), probable (sans doute) and unconfirmed (apparemment / il semblerait que).', 'Kể với một người bạn điều bạn nghe trên radio, đánh dấu điều chắc chắn (visiblement), có lẽ (sans doute) và chưa xác nhận (apparemment / il semblerait que).'),
          question: 'Alors, la Fashion Week ?', reference: 'Visiblement, le premier défilé a eu beaucoup de succès. Apparemment, il y a moins d’invités cette année. Et la fête d’Hermès sera sans doute énorme.' },
        { id: 'w49d02-s2', kind: 'speak', skill: 'speaking', optional45: true,
          prompt: L('Give your own opinion on fashion shows, with « pour moi » and a nuance.', 'Nêu ý kiến riêng của bạn về các buổi trình diễn thời trang, với « pour moi » và một sắc thái.'),
          question: 'Et toi, les défilés, ça t’intéresse ?', reference: 'Pour moi, c’est un spectacle magnifique. Il est vrai que c’est très cher ; cependant, ça fait vivre beaucoup d’artisans.' },
      ],
    },
    {
      id: 'w49d02-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 5, 60: 7 }, outcomes: ['o-ecoute-certitude', 'o-methode-ecoute'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        mcq('w49d02-c1', 'grammar', 'certainty', L('Which word expresses the strongest certainty, from clear visible signs?', 'Từ nào thể hiện mức chắc chắn cao nhất, dựa trên dấu hiệu thấy rõ?'), ['visiblement', 'apparemment', 'il paraît que'], 0, L('visiblement = clearly, from what one sees.', 'visiblement = rõ ràng, từ điều thấy được.')),
        mcq('w49d02-c2', 'grammar', 'exams', L('During the first listening, the candidate manual advises you to note…', 'Trong lần nghe đầu, sổ tay thí sinh khuyên bạn ghi lại…'), ['the type of document, the theme, the main idea and key words', 'every word you hear', 'nothing'], 0, L('Notes on type, theme, main idea, key words.', 'Ghi chú về loại tài liệu, chủ đề, ý chính, từ khóa.'), { optionsVi: ['loại tài liệu, chủ đề, ý chính và từ khóa', 'mọi từ bạn nghe', 'không gì cả'] }),
        mcq('w49d02-c3', 'vocabulary', 'culture', L('In what year did Hermès start making its silk carré?', 'Hermès bắt đầu làm khăn lụa vuông năm nào?'), ['1937', '1837', '1858'], 0, L('The house was founded in 1837; the carré dates from 1937.', 'Hãng thành lập năm 1837; khăn vuông có từ năm 1937.')),
        mcq('w49d02-c4', 'grammar', 'critical-reading', L('Review (Monday): « On peut … déduire que les places sont chères. »', 'Ôn (thứ Hai): « On peut … déduire que les places sont chères. »'), ['en', 'y', 'le'], 0, L('en déduire.', 'en déduire.')),
      ],
    },
  ],
};

day.provenance.created = '2026-12-02';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-12-02', by: 'Claude (AI acting as French teacher) + automated QA', notes: "Day 2: degrees of certainty when listening (visiblement, sans doute, apparemment, il semblerait que) and the manual's listening tips; homophones cent / sans / sang. Story: Tuesday 28 September, Yuki and Mei hear a radio review of Paris Fashion Week. Culture: the women's ready-to-wear shows, les petites mains, Hermès (1837, the carré 1937). Review: « petites mains » is not always plural; a ready-to-wear scene said « pas de haute couture » (now « pas de défilé »); « fête bientôt ses deux cents ans » spoken ten years early; « un sellier » → « un atelier de harnais »; apparemment glossed as hearsay only, which made a certainty item ambiguous (stem rewritten); an unidiomatic audio sentence; Yuki lives in a flat-share; English cells in French tables wrapped for translation." };

module.exports = day;
