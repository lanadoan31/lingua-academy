// Week 48 · Day 2 — B2 milestone week, integration day 2 (listening and pronunciation): hearing the B2 forms — audible subjunctives (fasse / fait, soit / est, aille / va, puisse / peut), conditionnel passé vs plus-que-parfait (aurait été / avait été), and the register of the speaker (familiar, everyday, formal). Story: Tuesday 21 September, lunch at Mme Petit's office: Thomas took his nephew to see Guignol. Culture: Guignol, the Lyon puppet created by Laurent Mourguet at the beginning of the nineteenth century — a canut who mocks the powerful — with his wife Madelon and his friend Gnafron; the Lyon word « gone » (kid). AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-marionnette', fr: 'marionnette', pos: 'noun', gender: 'f', article: 'la', plural: 'marionnettes', ipa: 'ma.ʁjɔ.nɛt', en: 'puppet', vi: 'con rối',
    ex: { fr: 'Guignol est une marionnette lyonnaise.', en: 'Guignol is a puppet from Lyon.', vi: 'Guignol là một con rối của Lyon.' }, note: null },
  { id: 'v-se-moquer-des-puissants', fr: 'les puissants', pos: 'noun', gender: 'm', article: 'les', plural: 'puissants', ipa: 'le pɥi.sɑ̃', en: 'the powerful (people in power)', vi: 'những kẻ quyền thế',
    ex: { fr: 'Guignol se moque des puissants.', en: 'Guignol makes fun of the powerful.', vi: 'Guignol chế giễu những kẻ quyền thế.' }, note: L('From the adjective puissant (powerful).', 'Từ tính từ puissant (mạnh, có quyền lực).') },
  { id: 'v-gone', fr: 'gone', pos: 'noun', gender: 'm', article: 'le', plural: 'gones', ipa: 'ɡɔn', en: 'kid (Lyon slang)', vi: 'đứa trẻ (tiếng lóng Lyon)',
    ex: { fr: 'Les gones adorent Guignol.', en: 'Kids love Guignol.', vi: 'Bọn trẻ mê Guignol.' }, note: L('A word of the Lyon region, familiar. In the rest of France: un gamin, un môme (familiar), un enfant.', 'Một từ của vùng Lyon, thân mật. Ở nơi khác của Pháp: un gamin, un môme (thân mật), un enfant.') },
  { id: 'v-spectacle', fr: 'spectacle', pos: 'noun', gender: 'm', article: 'le', plural: 'spectacles', ipa: 'spɛk.takl', en: 'show, performance', vi: 'buổi biểu diễn',
    ex: { fr: 'Le spectacle commence à 15 h.', en: 'The show starts at 3 p.m.', vi: 'Buổi biểu diễn bắt đầu lúc 15 giờ.' }, note: null },
];

const day = {
  ...meta(48, 2, 'b2', L('Hearing B2: Guignol and the subjunctive', 'Nghe B2: Guignol và subjonctif')),
  prerequisites: ['fr-b2-w48-d01'],
  outcomes: [
    { id: 'o-entendre-b2', ...L('Hear the audible subjunctives and tell conditionnel passé from plus-que-parfait.', 'Nghe ra các dạng subjonctif có âm khác và phân biệt conditionnel quá khứ với plus-que-parfait.') },
    { id: 'o-registre-oral', ...L('Recognise the register of a speaker in a mixed conversation.', 'Nhận ra văn phong của người nói trong một cuộc trò chuyện hỗn hợp.') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w48d02-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 5, 60: 7 }, outcomes: ['o-registre-oral'],
      title: L('New words: a puppet show', 'Từ mới: một buổi diễn rối'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w48d02-v-match', 'vocabulary', 'culture', L('Match each word with its meaning.', 'Nối mỗi từ với nghĩa của nó.'),
          [['la marionnette', L('puppet', 'con rối')], ['les puissants', L('the powerful', 'những kẻ quyền thế')], ['le neveu', L('nephew', 'cháu trai')], ['le gone', L('kid (Lyon)', 'đứa trẻ (Lyon)')], ['le spectacle', L('show', 'buổi biểu diễn')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
      ],
    },
    {
      id: 'w48d02-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 7, 60: 9 }, outcomes: ['o-entendre-b2'],
      title: L('What the ear can tell', 'Điều mà tai có thể nghe ra'),
      grammarTopic: { id: 'g-entendre-b2', level: 'b2', title: L('Hearing B2 forms: audible subjunctives (fasse, soit, aille, puisse, ait), conditionnel passé (aurait été) vs plus-que-parfait (avait été)', 'Nghe các dạng B2: subjonctif có âm khác (fasse, soit, aille, puisse, ait), conditionnel quá khứ (aurait été) và plus-que-parfait (avait été)') },
      steps: [
        info('w48d02-g-i1', L('Some forms you can hear, some you cannot', 'Có dạng nghe ra, có dạng không'), [
          { t: 'table', head: [L('Indicative', 'Trần thuật'), L('Subjunctive', 'Subjonctif'), L('Can you hear it?', 'Có nghe ra không?')], rows: [
            ['il fait [fɛ]', 'il fasse [fas]', L('yes', 'có')],
            ['il est [ɛ]', 'il soit [swa]', L('yes', 'có')],
            ['il va [va]', 'il aille [aj]', L('yes', 'có')],
            ['il peut [pø]', 'il puisse [pɥis]', L('yes', 'có')],
            ['il parle [paʁl]', 'il parle [paʁl]', L('no: same sound', 'không: cùng âm')]] },
          { t: 'p', text: L('Past forms: « il avait été » [a.vɛ] (plus-que-parfait: an earlier past) and « il aurait été » [o.ʁɛ] (conditionnel passé: imagined or unconfirmed) sound different from the very start — listen for [a.vɛ] or [o.ʁɛ].', 'Các dạng quá khứ: « il avait été » [a.vɛ] (plus-que-parfait: quá khứ xảy ra trước) và « il aurait été » [o.ʁɛ] (conditionnel quá khứ: tưởng tượng hoặc chưa xác nhận) khác nhau ngay từ đầu — hãy nghe [a.vɛ] hay [o.ʁɛ].') },
        ]),
        mcq('w48d02-g-e1', 'grammar', 'subjonctif', L('Which pair sounds different?', 'Cặp nào có âm khác nhau?'), ['il chante / il chante (subjonctif)', 'il parle / il parle (subjonctif)', 'il fait / il fasse'], 2, L('[fɛ] / [fas].', '[fɛ] / [fas].')),
        mcq('w48d02-g-e2', 'grammar', 'conditionnel', L('« Selon Thomas, le spectacle … complet. » (unconfirmed, past)', '« Selon Thomas, le spectacle … complet. » (chưa xác nhận, quá khứ)'), ['avait été', 'aurait été', 'a été'], 1, L('Conditionnel passé of caution.', 'Conditionnel quá khứ thận trọng.')),
        mcq('w48d02-g-e3', 'grammar', 'subjonctif', L('« Il faut que tu … voir Guignol ! » (aller)', '« Il faut que tu … voir Guignol ! » (aller)'), ['iras', 'vas', 'ailles'], 2, L('il faut que + subjunctive: tu ailles [aj].', 'il faut que + subjonctif: tu ailles [aj].')),
        mcq('w48d02-g-e4', 'grammar', 'subjonctif', L('« Je ne crois pas que ce spectacle … pour les adultes. » (être)', '« Je ne crois pas que ce spectacle … pour les adultes. » (être)'), ['est', 'soit', 'sera'], 1, L('Negative opinion → subjunctive: soit [swa].', 'Ý kiến phủ định → subjonctif: soit [swa].')),
      ],
    },
    {
      id: 'w48d02-listen', type: 'listening', skill: 'listening', minutes: { 45: 16, 60: 21 }, outcomes: ['o-entendre-b2', 'o-registre-oral'],
      title: L('Listening: « T’aurais vu les gones ! »', 'Nghe: « Cậu mà thấy bọn trẻ! »'),
      steps: [
        { id: 'w48d02-l-d1', kind: 'dialogue', heading: L('Lunch at the office', 'Bữa trưa ở văn phòng'), context: L('Tuesday 21 September, 12 h 30, at Mme Petit’s office. Thomas tells Linh (tu, familiar) about Sunday; Mme Petit joins in (vous with Linh, tu with Thomas, her colleague of many years).', 'Thứ ba, ngày 21 tháng chín, 12 giờ 30, ở văn phòng của bà Petit. Thomas kể với Linh (xưng tu, thân mật) về hôm chủ nhật; bà Petit tham gia (xưng vous với Linh, tu với Thomas, đồng nghiệp lâu năm).'), lines: [
          { sp: 'Thomas', fr: 'Dimanche, j’ai emmené mon neveu voir Guignol. T’aurais vu les gones ! Ils criaient tous : « Attention, le gendarme ! »', en: 'On Sunday I took my nephew to see Guignol. You should have seen the kids! They were all shouting: “Watch out, the policeman!”', vi: 'Chủ nhật mình đưa cháu trai đi xem Guignol. Cậu mà thấy bọn trẻ! Chúng đều hét lên: « Coi chừng, ông cảnh sát kìa! »' },
          { sp: 'Linh', fr: 'Les gones ? Je ne connais pas ce mot.', en: 'The gones? I don’t know that word.', vi: 'Les gones? Mình không biết từ này.' },
          { sp: 'Thomas', fr: 'C’est lyonnais : les gamins. Guignol aussi, c’est lyonnais. Il paraît qu’il a été inventé par un ancien canut.', en: 'It’s Lyon slang: kids. Guignol is from Lyon too. Apparently he was invented by a former silk weaver.', vi: 'Đó là từ của Lyon: bọn nhóc. Guignol cũng là của Lyon. Nghe nói nó được một người từng làm thợ dệt lụa sáng tạo ra.' },
          { sp: 'Mme Petit', fr: 'Ce n’est pas une rumeur, Thomas. Laurent Mourguet, le créateur de Guignol, avait été canut avant de devenir marionnettiste, au début du XIXe siècle. Et Guignol lui-même est un canut : il parle comme les ouvriers de la Croix-Rousse et il se moque des puissants.', en: 'It isn’t a rumour, Thomas. Laurent Mourguet, Guignol’s creator, had been a silk weaver before becoming a puppeteer, at the beginning of the nineteenth century. And Guignol himself is a canut: he talks like the workers of the Croix-Rousse and he makes fun of the powerful.', vi: 'Đó không phải tin đồn đâu, Thomas. Laurent Mourguet, người tạo ra Guignol, từng là thợ dệt lụa trước khi thành nghệ nhân múa rối, vào đầu thế kỷ XIX. Và chính Guignol cũng là một thợ dệt: anh ta nói như công nhân vùng Croix-Rousse và chế giễu những kẻ quyền thế.' },
          { sp: 'Linh', fr: 'Comme les canuts de 1831 ! Madame Dubois nous en a parlé hier.', en: 'Like the canuts of 1831! Mme Dubois told us about them yesterday.', vi: 'Giống như thợ dệt năm 1831! Hôm qua cô Dubois đã kể cho chúng em nghe.' },
          { sp: 'Mme Petit', fr: 'Exactement. Il faut que vous alliez voir un spectacle, Linh : Guignol, sa femme Madelon et son ami Gnafron, qui aime un peu trop le beaujolais. Les enfants rient, et les adultes comprennent les allusions.', en: 'Exactly. You must go and see a show, Linh: Guignol, his wife Madelon and his friend Gnafron, who likes Beaujolais a little too much. The children laugh, and the adults understand the hints.', vi: 'Đúng vậy. Em phải đi xem một buổi diễn, Linh: Guignol, vợ anh là Madelon và bạn anh là Gnafron, người hơi quá thích rượu beaujolais. Trẻ con thì cười, còn người lớn thì hiểu những ẩn ý.' },
          { sp: 'Thomas', fr: 'Si j’avais su que tu t’intéressais aux canuts, je t’aurais invitée dimanche !', en: 'If I’d known you were interested in the canuts, I’d have invited you on Sunday!', vi: 'Nếu mình biết cậu quan tâm đến thợ dệt lụa, mình đã mời cậu hôm chủ nhật rồi!' }],
          glossary: [['le gendarme', L('the policeman (a classic character Guignol beats with his stick)', 'ông cảnh sát (nhân vật kinh điển bị Guignol đánh bằng gậy)')], ['un gamin', L('a kid (familiar)', 'đứa nhóc (thân mật)')], ['un marionnettiste', L('a puppeteer', 'nghệ nhân múa rối')], ['une allusion', L('a hint, an indirect reference', 'ẩn ý, sự ám chỉ')], ['le beaujolais', L('the wine of the Beaujolais, north of Lyon', 'rượu vang vùng Beaujolais, phía bắc Lyon')]] },
        mcq('w48d02-l-q1', 'listening', 'register', L('Thomas: « T’aurais vu les gones ! » — the register is…', 'Thomas: « T’aurais vu les gones ! » — văn phong là…'), ['administrative', 'formal', 'familiar (t’ for tu, a Lyon slang word)'], 2, L('t’aurais = tu aurais (week 34); gone = Lyon slang.', 't’aurais = tu aurais (tuần 34); gone = tiếng lóng Lyon.'), { optionsVi: ['hành chính', 'trang trọng', 'thân mật (t’ thay cho tu, một từ lóng Lyon)'] }),
        mcq('w48d02-l-q2', 'listening', 'culture', L('Who created Guignol, and what had he been before?', 'Ai tạo ra Guignol, và trước đó ông làm gì?'), ['Victor Hugo, a writer', 'Laurent Mourguet, a former silk weaver', 'Gnafron, a cobbler'], 1, L('« avait été canut avant de devenir marionnettiste ».', '« avait été canut avant de devenir marionnettiste » (từng là thợ dệt trước khi thành nghệ nhân múa rối).'), { optionsVi: ['Victor Hugo, một nhà văn', 'Laurent Mourguet, từng là thợ dệt lụa', 'Gnafron, một thợ giày'] }),
        mcq('w48d02-l-q3', 'listening', 'critical-reading', L('Thomas says « Il paraît que… ». Mme Petit…', 'Thomas nói « Il paraît que… ». Bà Petit…'), ['changes the subject', 'says it is false', 'confirms it is not a rumour, with names and dates'], 2, L('A rumour checked becomes a fact (week 46).', 'Một tin đồn được kiểm chứng trở thành sự thật (tuần 46).'), { optionsVi: ['đổi chủ đề', 'nói rằng điều đó sai', 'xác nhận đó không phải tin đồn, có tên và thời gian'] }),
        mcq('w48d02-l-q4', 'listening', 'subjonctif', L('« Il faut que vous alliez voir un spectacle. » — alliez is…', '« Il faut que vous alliez voir un spectacle. » — alliez là…'), ['the imparfait', 'the subjunctive of aller (after il faut que)', 'the conditionnel'], 1, L('il faut que + subjunctive: vous alliez.', 'il faut que + subjonctif: vous alliez.'), { optionsVi: ['imparfait', 'subjonctif của aller (sau il faut que)', 'conditionnel'] }),
        mcq('w48d02-l-q5', 'listening', 'culture', L('Who is Gnafron?', 'Gnafron là ai?'), ['Guignol’s friend, who likes Beaujolais a little too much', 'Guignol’s wife', 'the policeman'], 0, L('Madelon is his wife; the gendarme is the policeman.', 'Madelon là vợ anh; le gendarme là ông cảnh sát.'), { optionsVi: ['Bạn của Guignol, hơi quá thích rượu beaujolais', 'Vợ của Guignol', 'Ông cảnh sát'] }),
        mcq('w48d02-l-q6', 'listening', 'si-clauses', L('« Si j’avais su…, je t’aurais invitée » — Thomas expresses…', '« Si j’avais su…, je t’aurais invitée » — Thomas thể hiện…'), ['a regret about the past', 'a plan for next Sunday', 'an order'], 0, L('si + plus-que-parfait → conditionnel passé; invitée agrees with Linh (t’ = te, feminine).', 'si + plus-que-parfait → conditionnel quá khứ; invitée hợp với Linh (t’ = te, giống cái).'), { optionsVi: ['một sự tiếc nuối về quá khứ', 'một kế hoạch cho chủ nhật tới', 'một mệnh lệnh'] }),
        mcq('w48d02-l-q7', 'listening', 'register', L('Mme Petit uses vous with Linh but tu with Thomas. Why?', 'Bà Petit xưng vous với Linh nhưng tu với Thomas. Vì sao?'), ['Thomas is a colleague of many years; Linh is newer and younger', 'It is a mistake', 'Thomas is her son'], 0, L('Register follows the relationship.', 'Văn phong đi theo mối quan hệ.'), { optionsVi: ['Thomas là đồng nghiệp lâu năm; Linh mới hơn và trẻ hơn', 'Đó là một lỗi', 'Thomas là con trai bà'] }),
        dictation('w48d02-l-dict1', 'Il faut que vous alliez voir Guignol.', L('alliez [a.lje]: subjunctive after il faut que.', 'alliez [a.lje]: subjonctif sau il faut que.')),
      ],
    },
    {
      id: 'w48d02-pron', type: 'pronunciation', skill: 'pronunciation', minutes: { 45: 7, 60: 9 }, outcomes: ['o-entendre-b2'],
      title: L('Pronunciation: hear the difference', 'Phát âm: nghe sự khác biệt'),
      steps: [
        info('w48d02-p-i1', L('Listen for one sound', 'Nghe một âm'), [
          { t: 'p', text: L('One sound changes the meaning: [fɛ] / [fas], [ɛ] / [swa], [a.vɛ] / [o.ʁɛ]. In each item, listen to the sentence and choose the form you hear.', 'Một âm thay đổi cả nghĩa: [fɛ] / [fas], [ɛ] / [swa], [a.vɛ] / [o.ʁɛ]. Ở mỗi câu, hãy nghe và chọn dạng bạn nghe thấy.') },
        ]),
        mcq('w48d02-p-e1', 'pronunciation', 'sounds', L('Listen. Which form do you hear?', 'Nghe. Bạn nghe thấy dạng nào?'), ['fasse', 'fait'], 0, L('[fas]: subjunctive after il faut que.', '[fas]: subjonctif sau il faut que.'), { audio: 'Il faut qu’il fasse attention.' }),
        mcq('w48d02-p-e2', 'pronunciation', 'sounds', L('Listen. Which form do you hear?', 'Nghe. Bạn nghe thấy dạng nào?'), ['avait été', 'aurait été'], 1, L('[o.ʁɛ]: conditionnel passé.', '[o.ʁɛ]: conditionnel quá khứ.'), { audio: 'Le spectacle aurait été complet.' }),
        mcq('w48d02-p-e3', 'pronunciation', 'sounds', L('Listen. Which form do you hear?', 'Nghe. Bạn nghe thấy dạng nào?'), ['puisse', 'peut'], 0, L('[pɥis]: subjunctive.', '[pɥis]: subjonctif.'), { audio: 'Je ne pense pas qu’il puisse venir.' }),
        dictation('w48d02-p-dict1', 'Je ne crois pas que ce soit une rumeur.', L('soit [swa] after a negative opinion.', 'soit [swa] sau ý kiến phủ định.')),
      ],
    },
    {
      id: 'w48d02-produce', type: 'production', skill: 'speaking', minutes: { 45: 5, 60: 7 }, outcomes: ['o-registre-oral'],
      title: L('Speaking: two registers, one story', 'Nói: hai văn phong, một câu chuyện'),
      steps: [
        { id: 'w48d02-s1', kind: 'speak', skill: 'speaking',
          prompt: L('Tell a friend (tu, familiar) about a show you saw, with one regret (j’aurais dû / si j’avais su…).', 'Kể với một người bạn (tu, thân mật) về một buổi diễn bạn đã xem, kèm một lời tiếc nuối (j’aurais dû / si j’avais su…).'),
          question: 'C’était bien, ton spectacle ?', reference: 'Génial ! T’aurais dû venir. Si j’avais su que c’était si drôle, j’aurais pris des places pour toi.' },
        { id: 'w48d02-s2', kind: 'speak', skill: 'speaking', optional45: true,
          prompt: L('Now tell your manager (vous, formal) about the same show in two sentences.', 'Bây giờ kể với cấp trên (vous, trang trọng) về cùng buổi diễn đó trong hai câu.'),
          question: 'Vous avez passé un bon week-end ?', reference: 'Excellent, merci. Je suis allée voir un spectacle de Guignol, et je vous le recommande vivement.' },
      ],
    },
    {
      id: 'w48d02-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 5, 60: 7 }, outcomes: ['o-entendre-b2'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        mcq('w48d02-c1', 'grammar', 'subjonctif', L('The subjunctive of « il peut » is…', 'Subjonctif của « il peut » là…'), ['qu’il puisse', 'qu’il peut', 'qu’il pourrait'], 0, L('pouvoir → puisse.', 'pouvoir → puisse.')),
        mcq('w48d02-c2', 'vocabulary', 'culture', L('In Lyon, « un gone » is…', 'Ở Lyon, « un gone » là…'), ['a kid', 'a policeman', 'a puppet'], 0, L('Lyon slang for un enfant.', 'Tiếng lóng Lyon chỉ un enfant.'), { optionsVi: ['một đứa trẻ', 'một ông cảnh sát', 'một con rối'] }),
        mcq('w48d02-c3', 'grammar', 'conditionnel', L('« Il … déjà parti quand je suis arrivé. » (an earlier past)', '« Il … déjà parti quand je suis arrivé. » (quá khứ xảy ra trước)'), ['était', 'serait', 'soit'], 0, L('plus-que-parfait: il était parti.', 'plus-que-parfait: il était parti.')),
        mcq('w48d02-c4', 'grammar', 'register', L('Which sentence is familiar?', 'Câu nào thân mật?'), ['T’aurais vu ça !', 'Vous auriez dû voir cela.', 'Il convient de voir cela.'], 0, L('t’ for tu + aurais.', 't’ thay cho tu + aurais.')),
      ],
    },
  ],
};

day.provenance.created = '2026-12-02';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-12-02', by: 'Claude (AI acting as French teacher) + automated QA', notes: "Integration day 2: hearing B2 forms (fasse / fait, soit / est, aille / va, puisse / peut; aurait été / avait été) and registers. Story: Tuesday 21 September, lunch at the office: Thomas took his nephew to see Guignol. Culture: Guignol (Laurent Mourguet, a former canut, around 1808), Madelon, Gnafron and the gendarme; the Lyon word « gone ». Review: **an invented distractor (« qu'il peuve »)** replaced; t' for tu dated to week 34; duplicate word neveu (week 5) removed." };

module.exports = day;
