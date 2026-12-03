// Week 35 · Day 3 — Reading: cause with a noun (grâce à, à cause de, en raison de); the anti-waste document, the fête in the paper, the thank-you card. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-gaspiller', fr: 'gaspiller', pos: 'verb', ipa: 'ɡas.pi.je', en: 'to waste', vi: 'lãng phí',
    ex: { fr: 'Ne gaspille pas le pain : demain, on fera du pain perdu !', en: 'Don’t waste the bread: tomorrow we’ll make French toast!', vi: 'Đừng lãng phí bánh mì: ngày mai mình làm món pain perdu!' }, note: null },
  { id: 'v-gaspillage', fr: 'gaspillage', pos: 'noun', gender: 'm', article: 'le', plural: 'gaspillages', ipa: 'ɡas.pi.jaʒ', en: 'waste, wasting', vi: 'sự lãng phí',
    ex: { fr: 'Le gaspillage alimentaire : un grand sujet en France.', en: 'Food waste: a big topic in France.', vi: 'Lãng phí thực phẩm: một chủ đề lớn ở Pháp.' }, note: L('Verbs in -er often give nouns in -age: gaspiller → le gaspillage, nettoyer → le nettoyage.', 'Động từ đuôi -er thường cho danh từ đuôi -age: gaspiller → le gaspillage.') },
  { id: 'v-nourriture', fr: 'nourriture', pos: 'noun', gender: 'f', article: 'la', plural: 'nourritures', ipa: 'nu.ʁi.tyʁ', en: 'food', vi: 'thức ăn, thực phẩm',
    ex: { fr: 'Les grands supermarchés ne jettent plus la nourriture : ils la donnent.', en: 'Big supermarkets no longer throw food away: they give it.', vi: 'Các siêu thị lớn không còn vứt thức ăn nữa: họ đem cho.' }, note: L('Uncountable in everyday use: de la nourriture.', 'Thường là danh từ không đếm được: de la nourriture.') },
  { id: 'v-consommer', fr: 'consommer', pos: 'verb', ipa: 'kɔ̃.sɔ.me', en: 'to consume; to have (a drink, in a café)', vi: 'tiêu thụ; gọi đồ (ở quán)',
    ex: { fr: 'Consommer moins, c’est souvent vivre mieux.', en: 'Consuming less often means living better.', vi: 'Tiêu thụ ít hơn thường là sống tốt hơn.' }, note: L('In a French café, « une consommation » is your drink.', 'Ở quán cà phê Pháp, « une consommation » là đồ uống của bạn.') },
  { id: 'v-reduire', fr: 'réduire', pos: 'verb', ipa: 'ʁe.dɥiʁ', en: 'to reduce', vi: 'giảm',
    ex: { fr: 'Au marché, on réduit les déchets : on apporte son panier.', en: 'At the market you reduce waste: you bring your basket.', vi: 'Ở chợ, người ta giảm rác thải: ai cũng mang giỏ của mình.' }, note: L('Like conduire: je réduis, nous réduisons; past participle réduit.', 'Giống conduire: je réduis, nous réduisons; quá khứ phân từ réduit.') },
  { id: 'v-en-raison-de', fr: 'en raison de', pos: 'phrase', ipa: 'ɑ̃ ʁɛ.zɔ̃ də', en: 'because of, owing to (formal)', vi: 'do, vì lý do (trang trọng)',
    ex: { fr: 'En raison de la pluie, le concert commence à 22 h.', en: 'Owing to the rain, the concert starts at 10 p.m.', vi: 'Do trời mưa, buổi hòa nhạc bắt đầu lúc 22 giờ.' }, note: L('The neutral, official cause: notices, news, the SNCF announcements.', 'Nguyên nhân trung tính, chính thức: thông báo, tin tức, loa của SNCF.') },
  { id: 'v-association', fr: 'association', pos: 'noun', gender: 'f', article: 'l’', plural: 'associations', ipa: 'a.sɔ.sja.sjɔ̃', en: 'association, charity, club', vi: 'hội, tổ chức từ thiện',
    ex: { fr: 'En France, beaucoup de gens donnent leur temps à une association.', en: 'In France, many people give their time to an association.', vi: 'Ở Pháp, nhiều người dành thời gian cho một hội nhóm.' }, note: L('The « loi 1901 » association is a French institution: sport clubs, charities, neighbourhood groups.', '« Hội theo luật 1901 » là một thể chế của Pháp: câu lạc bộ thể thao, tổ chức từ thiện, hội khu phố.') },
];

const day = {
  ...meta(35, 3, 'b1', L('Reading: the oral, the paper and the card', 'Đọc: bài thi nói, tờ báo và tấm thiệp')),
  prerequisites: ['fr-b1-w35-d02'],
  outcomes: [
    { id: 'o-cause-noun', ...L('Give a cause with a noun: grâce à (good), à cause de (bad), en raison de (neutral, formal).', 'Nêu nguyên nhân bằng danh từ: grâce à (tốt), à cause de (xấu), en raison de (trung tính, trang trọng).') },
    { id: 'o-read-argument', ...L('Find the causes and consequences in an argued text and a press article.', 'Tìm nguyên nhân và hệ quả trong một văn bản nghị luận và một bài báo.') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w35d03-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 5, 60: 7 }, outcomes: ['o-cause-noun'],
      title: L('New words: waste not, want not', 'Từ mới: không lãng phí'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w35d03-v-match', 'vocabulary', 'environment', L('Match each word with its meaning.', 'Nối mỗi từ với nghĩa của nó.'),
          [['gaspiller', L('to waste', 'lãng phí')], ['le gaspillage', L('waste (the act)', 'sự lãng phí')], ['la nourriture', L('food', 'thức ăn')],
           ['consommer', L('to consume', 'tiêu thụ')], ['réduire', L('to reduce', 'giảm')], ['en raison de', L('owing to', 'do')], ['l’association', L('the charity, club', 'hội, tổ chức')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w35d03-v-e1', 'vocabulary', 'environment', L('Avec le pain d’hier, les Français font du pain perdu : ils ne veulent pas…', 'Với bánh mì hôm qua, người Pháp làm món pain perdu: họ không muốn…'), ['le gaspiller', 'le consommer', 'le réduire'], 0, L('pain perdu (“lost bread”, French toast) — the classic anti-waste recipe.', 'pain perdu (“bánh mì bị bỏ đi”, bánh mì nướng trứng sữa) — món chống lãng phí kinh điển.')),
      ],
    },
    {
      id: 'w35d03-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 6, 60: 8 }, outcomes: ['o-cause-noun'],
      title: L('Grammar: a cause in one noun', 'Ngữ pháp: nguyên nhân trong một danh từ'),
      grammarTopic: { id: 'g-cause-noun', level: 'b1', title: L('Cause + noun: grâce à, à cause de, en raison de', 'Nguyên nhân + danh từ: grâce à, à cause de, en raison de') },
      steps: [
        info('w35d03-g-i1', L('Verb or noun after the cause?', 'Động từ hay danh từ sau từ chỉ nguyên nhân?'), [
          { t: 'table', head: [L('+ a whole clause (verb)', '+ cả một mệnh đề (động từ)'), L('+ a noun', '+ một danh từ')], rows: [
            ['parce qu’il pleut / comme il pleut', L('à cause de la pluie (bad result)', 'à cause de la pluie (kết quả xấu)')],
            ['parce que les gobelets sont réutilisables', L('grâce aux gobelets (good result)', 'grâce aux gobelets (kết quả tốt)')],
            ['parce que le temps est mauvais', L('en raison du mauvais temps (neutral, official)', 'en raison du mauvais temps (trung tính, chính thức)')]] },
          { t: 'p', text: L('Listen at any French station: « En raison d’un incident technique, le train de 9 h 15 partira avec dix minutes de retard. » The SNCF normally avoids grâce à and à cause de — it stays neutral. And remember the contractions: à + le = au, de + les = des.', 'Hãy nghe ở bất kỳ nhà ga Pháp nào: « En raison d’un incident technique, le train de 9 h 15 partira avec dix minutes de retard. » SNCF thường tránh nói grâce à hay à cause de — họ giữ giọng trung tính. Và nhớ dạng rút gọn: à + le = au, de + les = des.') },
          { t: 'mistakes', rows: [
            ['à cause de il pleut', 'à cause de la pluie / parce qu’il pleut', L('à cause de takes a noun, parce que takes a verb.', 'à cause de đi với danh từ, parce que đi với động từ.')],
            ['à cause de les orages', 'à cause des orages', L('de + les = des.', 'de + les = des.')]] },
        ]),
        mcq('w35d03-g-e1', 'grammar', 'cause-consequence', L('La place est restée propre … gobelets réutilisables.', 'Quảng trường vẫn sạch sẽ … những chiếc cốc tái sử dụng.'), ['à cause des', 'grâce aux', 'parce que les'], 1, L('A good result + noun → grâce à (à + les = aux).', 'Kết quả tốt + danh từ → grâce à (à + les = aux).')),
        mcq('w35d03-g-e2', 'grammar', 'cause-consequence', L('SNCF announcement: « … d’un problème technique, le train a du retard. »', 'Thông báo SNCF: « … d’un problème technique, le train a du retard. »'), ['Grâce', 'Parce que', 'En raison'], 2, L('Neutral, official → en raison de.', 'Trung tính, chính thức → en raison de.')),
        text('w35d03-g-e3', 'grammar', 'cause-consequence', L('Complete: On reste à la maison à cause ___ orage. (de + l’)', 'Hoàn thành: On reste à la maison à cause ___ orage. (de + l’)'), ['de l’'], L('de + l’ stays de l’ (no contraction).', 'de + l’ giữ nguyên de l’ (không rút gọn).'), { frame: 'On reste à la maison à cause ___ orage.' }),
      ],
    },
    {
      id: 'w35d03-read', type: 'reading', skill: 'reading', minutes: { 45: 19, 60: 26 }, outcomes: ['o-read-argument', 'o-cause-noun'],
      title: L('Reading: three texts from Wednesday', 'Đọc: ba văn bản của ngày thứ tư'),
      steps: [
        { id: 'w35d03-r-text1', kind: 'reading', heading: L('Sujet n° 7 — « La France contre le gaspillage »', 'Đề số 7 — « Nước Pháp chống lãng phí »'), words: 96, origin: 'original',
          intro: L('Wednesday 23 June, 18 h 40. Minh draws his oral topic: a short document to read in five minutes, then ten minutes of conversation. Find every cause and consequence.', 'Thứ tư, ngày 23 tháng sáu, 18 giờ 40. Minh bốc đề thi nói của mình: một văn bản ngắn để đọc trong năm phút, rồi mười phút hội thoại. Hãy tìm mọi nguyên nhân và hệ quả.'),
          paras: [
            'En France, on dit souvent que « le pain, c’est sacré ». Avec le pain d’hier, les grands-mères font du pain perdu, car on ne jette pas la nourriture.',
            'Depuis 2016, une loi va plus loin : les grands supermarchés n’ont plus le droit de jeter la nourriture qu’ils ne vendent pas. Ils la donnent à des associations, si bien que beaucoup de familles mangent mieux.',
            'Pourtant, le gaspillage continue à la maison, en raison de nos mauvaises habitudes : on achète trop, on oublie le frigo.',
            'Question pour l’oral : et vous, comment réduisez-vous le gaspillage ?'],
          annotations: {
            'a-sacre': { fr: 'sacré', en: 'sacred', vi: 'thiêng liêng', note: null },
            'a-loi': { fr: 'la loi', en: 'the law', vi: 'luật', note: null },
            'a-droit': { fr: 'avoir le droit de', en: 'to be allowed to', vi: 'được phép', note: null } } },
        mcq('w35d03-r-q1', 'reading', 'environment', L('What do French grandmothers do with yesterday’s bread?', 'Các bà người Pháp làm gì với bánh mì hôm qua?'), ['They throw it away', 'They make pain perdu', 'They sell it'], 1, L('du pain perdu, car on ne jette pas la nourriture.', 'làm pain perdu, vì người ta không vứt thức ăn.'), { optionsVi: ['Vứt đi', 'Làm món pain perdu', 'Đem bán'] }),
        mcq('w35d03-r-q2', 'reading', 'environment', L('Since 2016, big supermarkets…', 'Từ năm 2016, các siêu thị lớn…'), ['close on Sundays', 'sell bread at half price', 'give unsold food to associations'], 2, L('Ils la donnent à des associations — the French anti-waste law of 2016.', 'Họ đem cho các hội từ thiện — luật chống lãng phí năm 2016 của Pháp.'), { optionsVi: ['đóng cửa vào chủ nhật', 'bán bánh mì nửa giá', 'đem thực phẩm không bán hết cho các hội'] }),
        mcq('w35d03-r-q3', 'reading', 'cause-consequence', L('« si bien que beaucoup de familles mangent mieux » is…', '« si bien que beaucoup de familles mangent mieux » là…'), ['a cause', 'a consequence', 'a question'], 1, L('si bien que → the result of the law.', 'si bien que → kết quả của luật.'), { optionsVi: ['một nguyên nhân', 'một hệ quả', 'một câu hỏi'] }),
        mcq('w35d03-r-q4', 'reading', 'cause-consequence', L('Why does waste continue at home?', 'Vì sao lãng phí vẫn tiếp diễn ở nhà?'), ['Because of our bad habits', 'Because of the law', 'Because bread is expensive'], 0, L('en raison de nos mauvaises habitudes.', 'do những thói quen xấu của chúng ta.'), { optionsVi: ['Do thói quen xấu của chúng ta', 'Do luật', 'Do bánh mì đắt'] }),
        { id: 'w35d03-r-text2', kind: 'reading', heading: L('Le Petit Journal de la Croix-Rousse — « Une fête propre, grâce à un euro »', 'Le Petit Journal de la Croix-Rousse — « Một lễ hội sạch sẽ, nhờ một euro »'), words: 104, origin: 'original',
          intro: L('Wednesday’s local paper (fictional) reports Monday night. All active sentences — the passive waits for next week.', 'Tờ báo khu phố hôm thứ tư (hư cấu) đưa tin về tối thứ hai. Toàn câu chủ động — thể bị động chờ đến tuần sau.'),
          paras: [
            'Lundi soir, plus de cinq cents personnes ont rempli la place du marché pour la fête de la musique.',
            'Grâce aux gobelets réutilisables (un euro, rendu au retour du gobelet), la place est restée propre : les bénévoles de la médiathèque ont trouvé seulement deux sacs de déchets à minuit.',
            'Les trois gagnants du concours « Histoires vraies » ont lu leurs textes. M. Marcel Roux, boulanger à la retraite, a fait rire la foule : « Soixante ans de pain, et c’est ma première fête de la musique ! »',
            'La bibliothécaire est ravie : « La musique ouvre la soirée, les histoires ouvrent les cœurs. Et la place reste propre ! »'],
          annotations: {
            'a-remplir': { fr: 'remplir', en: 'to fill', vi: 'lấp đầy', note: null },
            'a-benevole': { fr: 'le / la bénévole', en: 'the volunteer', vi: 'tình nguyện viên', note: null },
            'a-ravie': { fr: 'ravi / ravie', en: 'delighted', vi: 'rất vui', note: null } } },
        mcq('w35d03-r-q5', 'reading', 'cause-consequence', L('Why did the square stay clean?', 'Vì sao quảng trường vẫn sạch?'), ['Thanks to the reusable cups', 'Because of the rain', 'Because nobody came'], 0, L('Grâce aux gobelets réutilisables.', 'Nhờ những chiếc cốc tái sử dụng.'), { optionsVi: ['Nhờ cốc tái sử dụng', 'Vì trời mưa', 'Vì không ai đến'] }),
        mcq('w35d03-r-q6', 'reading', 'media', L('How many bags of rubbish did the volunteers find at midnight?', 'Lúc nửa đêm các tình nguyện viên tìm thấy bao nhiêu túi rác?'), ['Five hundred', 'Only two', 'None'], 1, L('seulement deux sacs de déchets.', 'chỉ hai túi rác.'), { optionsVi: ['Năm trăm', 'Chỉ hai', 'Không túi nào'] }),
        { id: 'w35d03-r-text3', kind: 'reading', heading: L('Le blog de la classe — « Cảm ơn » (mercredi, 22 h 30)', 'Blog của lớp — « Cảm ơn » (thứ tư, 22 giờ 30)'), words: 99, origin: 'original',
          intro: L('After the last oral, the class finally gives Mme Dubois the secret card they started on 27 May. She writes on the class blog the same night.', 'Sau bài thi nói cuối cùng, cả lớp cuối cùng cũng tặng cô Dubois tấm thiệp bí mật bắt đầu từ ngày 27 tháng năm. Cô viết trên blog của lớp ngay tối hôm đó.'),
          paras: [
            'Chers étudiants,',
            'Ce soir, après le dernier oral, Minh m’a donné une enveloppe. Comme c’était une surprise totale, je l’ai ouverte devant vous… et j’ai pleuré. Pas à cause de la tristesse : grâce à vous.',
            'Vous m’avez demandé de me reposer. Promis : cet été, je pars en Bretagne, sans copies à corriger ! Mais je continue le vietnamien, donc préparez-vous : en septembre, je vous dirai bonjour avec six tons.',
            'Merci pour ces neuf mois. Et pour la dernière ligne, j’ai demandé à Linh, puisqu’elle est la spécialiste : cảm ơn các em.',
            'Claire Dubois'],
          annotations: {
            'a-tristesse': { fr: 'la tristesse', en: 'sadness', vi: 'nỗi buồn', note: null },
            'a-bretagne': { fr: 'la Bretagne', en: 'Brittany — the Atlantic peninsula of crêpes, lighthouses and wild coasts', vi: 'vùng Bretagne — bán đảo bên Đại Tây Dương nổi tiếng với bánh crêpe, hải đăng và bờ biển hoang sơ', note: null },
            'a-copies': { fr: 'les copies à corriger', en: 'papers to mark', vi: 'bài cần chấm', note: null } } },
        mcq('w35d03-r-q7', 'reading', 'emotions', L('Why did Mme Dubois cry?', 'Vì sao cô Dubois khóc?'), ['Because of sadness', 'Because of the oral results', 'Thanks to her students — it was a happy surprise'], 2, L('Pas à cause de la tristesse : grâce à vous.', 'Không phải vì buồn: mà là nhờ các em.'), { optionsVi: ['Vì buồn', 'Vì kết quả thi nói', 'Nhờ các học viên — một bất ngờ hạnh phúc'] }),
        mcq('w35d03-r-q8', 'reading', 'emotions', L('Where is Mme Dubois going this summer?', 'Hè này cô Dubois đi đâu?'), ['To Hanoi', 'To Brittany', 'Nowhere — she has papers to mark'], 1, L('en Bretagne, sans copies à corriger — the rest the card asked for.', 'đến Bretagne, không có bài phải chấm — đúng sự nghỉ ngơi mà tấm thiệp mong muốn.'), { optionsVi: ['Đến Hà Nội', 'Đến Bretagne', 'Không đi đâu — cô phải chấm bài'] }),
        mcq('w35d03-r-q9', 'reading', 'cause-consequence', L('« puisqu’elle est la spécialiste » — why puisque?', '« puisqu’elle est la spécialiste » — vì sao dùng puisque?'), ['Everyone knows Linh speaks Vietnamese', 'It is a question', 'It is a consequence'], 0, L('A reason the whole class already knows.', 'Một lý do cả lớp đều đã biết.'), { optionsVi: ['Ai cũng biết Linh nói tiếng Việt', 'Đó là câu hỏi', 'Đó là hệ quả'] }),
      ],
    },
    {
      id: 'w35d03-produce', type: 'production', skill: 'writing', minutes: { 45: 8, 60: 10 }, outcomes: ['o-read-argument'],
      title: L('Writing: answer the oral question', 'Viết: trả lời câu hỏi thi nói'),
      steps: [
        { id: 'w35d03-w1', kind: 'write', skill: 'writing',
          prompt: L('Answer Minh’s oral question in writing (50–70 words): « Et vous, comment réduisez-vous le gaspillage ? » Use one cause with a noun (grâce à / à cause de) and one consequence (donc / c’est pourquoi). A French habit (pain perdu, the market, leftovers) is welcome.', 'Trả lời câu hỏi thi nói của Minh bằng văn viết (50–70 từ): « Et vous, comment réduisez-vous le gaspillage ? » Dùng một nguyên nhân với danh từ (grâce à / à cause de) và một hệ quả (donc / c’est pourquoi). Một thói quen kiểu Pháp (pain perdu, chợ, đồ ăn thừa) sẽ được hoan nghênh.'),
          model: 'Chez moi, j’achète au marché, en petites quantités, donc je jette très peu. À cause de mon travail, je rentre tard : c’est pourquoi je cuisine le dimanche pour toute la semaine. Et grâce à ma voisine française, j’ai appris le pain perdu — le pain d’hier devient un dessert !',
          hints: [{ re: "(?<![a-zà-ÿœ])(grâce (à|au|aux)|à cause (de|du|des|d[’']))(?![a-zà-ÿœ])", label: L('A cause with a noun.', 'Nguyên nhân với danh từ.'), miss: L('Add grâce à… or à cause de…', 'Thêm grâce à… hoặc à cause de…') },
            { re: "(?<![a-zà-ÿœ])(donc|c[’']est pourquoi|si bien que)(?![a-zà-ÿœ])", label: L('A consequence.', 'Một hệ quả.'), miss: L('Add donc… or c’est pourquoi…', 'Thêm donc… hoặc c’est pourquoi…') }],
          checklist: [L('à cause de / grâce à + noun, not + verb.', 'à cause de / grâce à + danh từ, không + động từ.'), L('50–70 words.', '50–70 từ.')] },
      ],
    },
    {
      id: 'w35d03-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 7, 60: 9 }, outcomes: ['o-cause-noun'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        mcq('w35d03-c1', 'grammar', 'cause-consequence', L('Which one takes a NOUN?', 'Từ nào đi với DANH TỪ?'), ['à cause de', 'parce que', 'puisque'], 0, L('à cause de + noun.', 'à cause de + danh từ.')),
        text('w35d03-c2', 'vocabulary', 'environment', L('Complete: Le ___ alimentaire est un grand sujet en France.', 'Hoàn thành: Le ___ alimentaire est un grand sujet en France.'), ['gaspillage'], L('gaspiller → le gaspillage.', 'gaspiller → le gaspillage.'), { frame: 'Le ___ alimentaire est un grand sujet en France.' }),
        mcq('w35d03-c3', 'grammar', 'cause-consequence', L('Train announcement style:', 'Phong cách thông báo trên tàu:'), ['Grâce à la neige, le train a du retard.', 'En raison de la neige, le train a du retard.', 'Puisque la neige, le train a du retard.'], 1, L('Neutral and official: en raison de.', 'Trung tính và chính thức: en raison de.')),
        order('w35d03-c4', 'grammar', 'cause-consequence', L('Put in order: “Thanks to the cups, the square stayed clean.”', 'Sắp xếp: “Nhờ những chiếc cốc, quảng trường vẫn sạch.”'),
          ['Grâce', 'aux', 'gobelets', 'la', 'place', 'est', 'restée', 'propre'], L('Grâce aux + noun, then the result.', 'Grâce aux + danh từ, rồi kết quả.'), ['place', 'gobelets', 'est', 'Grâce', 'propre', 'la', 'restée', 'aux'], { alts: [['La', 'place', 'est', 'restée', 'propre', 'grâce', 'aux', 'gobelets']] }),
      ],
    },
  ],
};

day.provenance.created = '2026-12-01';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-12-01', by: 'Claude (AI acting as French teacher) + automated QA', notes: "« puisque il » in a grammar table corrected to parce qu'il / comme il; travaux, milliers and emballages (untaught) rewritten; a passive (le pique-nique est annulé) replaced by an active sentence; an unverifiable 'one in five volunteers' statistic removed. The 2016 French anti-food-waste law stated only as far as it is well established (large supermarkets may not throw away unsold food and give it to associations). Payoff: the secret card (planted week 31, 27 May) is given after the last oral on Wednesday 23 June; Mme Dubois answers in Vietnamese (her week-33 learning) and goes to Brittany. Answers rebalanced from 64%." };

module.exports = day;
