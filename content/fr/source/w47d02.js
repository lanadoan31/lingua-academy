// Week 47 · Day 2 — Listening and pronunciation: the rhetoric of a speech — l'anaphore (repeating the opening words), the rhetorical question, the rhythm in three (le rythme ternaire), the gradation. Story: Tuesday 14 September, Linh listens to the médiathèque's podcast « Un classique en trois minutes » on Robert Badinter's speech for the abolition of the death penalty (Assemblée nationale, 17 September 1981; law of 9 October 1981); Victor Hugo's Le Dernier Jour d'un condamné (1829). Pronunciation: rhythm groups and the stress on their last syllable. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-abolir', fr: 'abolir', pos: 'verb', ipa: 'a.bɔ.liʁ', en: 'to abolish', vi: 'bãi bỏ',
    ex: { fr: 'La France a aboli la peine de mort en 1981.', en: 'France abolished the death penalty in 1981.', vi: 'Pháp bãi bỏ án tử hình năm 1981.' }, note: L('Like finir: nous abolissons. The noun: l’abolition (f.).', 'Chia như finir: nous abolissons. Danh từ: l’abolition (giống cái).') },
  { id: 'v-peine-de-mort', fr: 'peine de mort', pos: 'noun', gender: 'f', article: 'la', plural: 'peines de mort', ipa: 'pɛn də mɔʁ', en: 'death penalty', vi: 'án tử hình',
    ex: { fr: 'Victor Hugo s’opposait déjà à la peine de mort.', en: 'Victor Hugo already opposed the death penalty.', vi: 'Victor Hugo đã phản đối án tử hình từ trước.' }, note: null },
  { id: 'v-anaphore', fr: 'anaphore', pos: 'noun', gender: 'f', article: 'l’', plural: 'anaphores', ipa: 'a.na.fɔʁ', en: 'anaphora (repeating the same words at the start of sentences)', vi: 'phép điệp đầu câu',
    ex: { fr: '« Demain, grâce à vous… Demain, grâce à vous… » : c’est une anaphore.', en: '“Tomorrow, thanks to you… Tomorrow, thanks to you…”: that is an anaphora.', vi: '« Ngày mai, nhờ các vị… Ngày mai, nhờ các vị… »: đó là phép điệp đầu câu.' }, note: null },
  { id: 'v-emouvoir', fr: 'émouvoir', pos: 'verb', ipa: 'e.mu.vwaʁ', en: 'to move (emotionally)', vi: 'làm xúc động',
    ex: { fr: 'Un bon discours veut convaincre et émouvoir.', en: 'A good speech aims to convince and to move.', vi: 'Một bài diễn văn hay muốn thuyết phục và làm xúc động.' }, note: L('Past participle ému: j’ai été ému(e) = I was moved.', 'Phân từ quá khứ ému: j’ai été ému(e) = tôi đã xúc động.') },
];

const day = {
  ...meta(47, 2, 'b2', L('« Demain, grâce à vous… » — the rhetoric of a speech', '« Ngày mai, nhờ các vị… » — nghệ thuật hùng biện của một bài diễn văn')),
  prerequisites: ['fr-b2-w47-d01'],
  outcomes: [
    { id: 'o-rhetorique', ...L('Recognise anaphora, rhetorical questions, the rhythm in three and gradation in a speech.', 'Nhận ra phép điệp đầu câu, câu hỏi tu từ, nhịp ba và phép tăng tiến trong một bài diễn văn.') },
    { id: 'o-rythme', ...L('Read a short persuasive passage aloud with clear rhythm groups.', 'Đọc to một đoạn văn thuyết phục ngắn với các nhóm nhịp rõ ràng.') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w47d02-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 5, 60: 7 }, outcomes: ['o-rhetorique'],
      title: L('New words: speeches', 'Từ mới: diễn văn'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w47d02-v-match', 'vocabulary', 'argument', L('Match each word with its meaning.', 'Nối mỗi từ với nghĩa của nó.'),
          [['le discours', L('speech', 'bài diễn văn')], ['abolir', L('to abolish', 'bãi bỏ')], ['la peine de mort', L('death penalty', 'án tử hình')], ['l’anaphore', L('anaphora', 'phép điệp đầu câu')], ['émouvoir', L('to move (emotionally)', 'làm xúc động')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w47d02-v-e1', 'vocabulary', 'argument', L('« J’ai été très … par ce discours. »', '« J’ai été très … par ce discours. » (Tôi rất xúc động vì bài diễn văn này.)'), ['émouvoir', 'ému', 'émouvant'], 1, L('émouvoir → past participle ému.', 'émouvoir → phân từ quá khứ ému.')),
      ],
    },
    {
      id: 'w47d02-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 7, 60: 9 }, outcomes: ['o-rhetorique'],
      title: L('Tools of rhetoric', 'Công cụ của thuật hùng biện'),
      grammarTopic: { id: 'g-rhetorique', level: 'b2', title: L('Rhetorical devices: l’anaphore, la question rhétorique, le rythme ternaire, la gradation', 'Các biện pháp tu từ: phép điệp đầu câu, câu hỏi tu từ, nhịp ba, phép tăng tiến') },
      steps: [
        info('w47d02-g-i1', L('Four devices', 'Bốn biện pháp'), [
          { t: 'table', head: [L('Device', 'Biện pháp'), L('What it does', 'Tác dụng'), L('Example', 'Ví dụ')], rows: [
            [L('l’anaphore', 'phép điệp đầu câu'), L('repeats the opening words: the idea hammers in', 'lặp lại những từ mở đầu: ý tưởng được nhấn mạnh dồn dập'), 'Demain, grâce à vous… Demain, grâce à vous…'],
            [L('la question rhétorique', 'câu hỏi tu từ'), L('a question that expects no answer: the answer is obvious', 'câu hỏi không chờ câu trả lời: câu trả lời đã hiển nhiên'), 'Qui peut accepter une telle injustice ?'],
            [L('le rythme ternaire', 'nhịp ba'), L('three words or groups: it sounds complete', 'ba từ hoặc ba nhóm: nghe trọn vẹn'), 'Liberté, Égalité, Fraternité'],
            [L('la gradation', 'phép tăng tiến'), L('words that grow stronger', 'các từ mạnh dần lên'), 'C’est injuste, c’est indigne, c’est inhumain !']] },
          { t: 'p', text: L('Speakers combine them: an anaphora in three steps that grow stronger is very common in French political speeches.', 'Người nói kết hợp chúng: một phép điệp ba lần, mạnh dần lên, rất phổ biến trong các bài diễn văn chính trị Pháp.') },
        ]),
        mcq('w47d02-g-e1', 'grammar', 'argument', L('« Qui oserait dire le contraire ? » — a…', '« Qui oserait dire le contraire ? » — một…'), ['anaphora', 'real question to the audience', 'rhetorical question'], 2, L('No answer is expected: nobody would dare.', 'Không chờ câu trả lời: không ai dám.'), { optionsVi: ['phép điệp đầu câu', 'câu hỏi thật dành cho khán giả', 'câu hỏi tu từ'] }),
        mcq('w47d02-g-e2', 'grammar', 'argument', L('« Liberté, Égalité, Fraternité » is an example of…', '« Liberté, Égalité, Fraternité » là ví dụ của…'), ['a rhetorical question', 'the rhythm in three', 'irony'], 1, L('Three words: the motto of the Republic.', 'Ba từ: khẩu hiệu của nền Cộng hòa.'), { optionsVi: ['câu hỏi tu từ', 'nhịp ba', 'sự mỉa mai'] }),
        mcq('w47d02-g-e3', 'grammar', 'argument', L('Which is a gradation?', 'Câu nào là phép tăng tiến?'), ['C’est difficile.', 'C’est impossible, c’est très difficile, c’est difficile !', 'C’est difficile, c’est très difficile, c’est impossible !'], 2, L('The words grow stronger.', 'Các từ mạnh dần lên.')),
        match('w47d02-g-e4', 'grammar', 'argument', L('Match each sentence with its device.', 'Nối mỗi câu với biện pháp của nó.'),
          [['Nous voulons la paix, nous voulons la justice, nous voulons la vérité.', L('anaphora', 'phép điệp đầu câu')], ['Peut-on rester silencieux ?', L('rhetorical question', 'câu hỏi tu từ')], ['Venez, regardez, décidez.', L('rhythm in three', 'nhịp ba')]],
          L('The first is also in three — devices combine.', 'Câu đầu cũng theo nhịp ba — các biện pháp kết hợp với nhau.')),
      ],
    },
    {
      id: 'w47d02-listen', type: 'listening', skill: 'listening', minutes: { 45: 16, 60: 21 }, outcomes: ['o-rhetorique'],
      title: L('Listening: « Un classique en trois minutes »', 'Nghe: « Một tác phẩm kinh điển trong ba phút »'),
      steps: [
        { id: 'w47d02-l-d1', kind: 'dialogue', heading: L('The médiathèque’s podcast: 17 September 1981', 'Podcast của thư viện: ngày 17 tháng chín năm 1981'), context: L('Tuesday 14 September, 12 h 30. At the office, Linh listens to the librarian’s podcast on her phone, at lunch. The librarian speaks to her listeners with vous.', 'Thứ ba, ngày 14 tháng chín, 12 giờ 30. Ở văn phòng, Linh nghe podcast của cô thủ thư trên điện thoại, vào giờ ăn trưa. Cô thủ thư xưng vous với thính giả.'), lines: [
          { sp: 'La bibliothécaire', fr: 'Bonjour à toutes et à tous. Vendredi, cela fera quarante-six ans : le 17 septembre 1981, à l’Assemblée nationale, le ministre de la Justice, Robert Badinter, défend l’abolition de la peine de mort.', en: 'Hello everyone. On Friday it will be forty-six years: on 17 September 1981, at the National Assembly, the Minister of Justice, Robert Badinter, argues for the abolition of the death penalty.', vi: 'Xin chào quý vị. Thứ sáu này là tròn bốn mươi sáu năm: ngày 17 tháng chín năm 1981, tại Quốc hội, Bộ trưởng Tư pháp Robert Badinter bảo vệ việc bãi bỏ án tử hình.' },
          { sp: 'La bibliothécaire', fr: 'Ce n’était pas une idée nouvelle. En 1829 déjà, Victor Hugo avait écrit Le Dernier Jour d’un condamné, un roman contre la peine de mort. Et en 1981, beaucoup de Français étaient encore pour.', en: 'It wasn’t a new idea. Already in 1829 Victor Hugo had written The Last Day of a Condemned Man, a novel against the death penalty. And in 1981 many French people were still in favour.', vi: 'Đó không phải là ý tưởng mới. Ngay từ năm 1829, Victor Hugo đã viết Ngày cuối cùng của một tử tù, một cuốn tiểu thuyết chống án tử hình. Và vào năm 1981, nhiều người Pháp vẫn còn ủng hộ.' },
          { sp: 'La bibliothécaire', fr: 'Écoutez la fin du discours, et surtout sa construction : « Demain, grâce à vous, la justice française ne sera plus une justice qui tue. » Puis Badinter répète : « Demain, grâce à vous… ». C’est une anaphore : chaque répétition frappe plus fort.', en: 'Listen to the end of the speech, and above all how it is built: “Tomorrow, thanks to you, French justice will no longer be a justice that kills.” Then Badinter repeats: “Tomorrow, thanks to you…”. It’s an anaphora: each repetition strikes harder.', vi: 'Hãy nghe phần kết của bài diễn văn, và nhất là cách nó được xây dựng: « Ngày mai, nhờ các vị, nền công lý Pháp sẽ không còn là một nền công lý giết người. » Rồi Badinter lặp lại: « Ngày mai, nhờ các vị… ». Đó là phép điệp đầu câu: mỗi lần lặp lại càng gây ấn tượng mạnh hơn.' },
          { sp: 'La bibliothécaire', fr: 'Badinter ne cherche pas seulement à convaincre ; il cherche aussi à émouvoir. Et il a gagné : la loi d’abolition a été promulguée le 9 octobre 1981.', en: 'Badinter is not only trying to convince; he is also trying to move. And he won: the abolition law was enacted on 9 October 1981.', vi: 'Badinter không chỉ tìm cách thuyết phục; ông còn tìm cách làm xúc động. Và ông đã thắng: đạo luật bãi bỏ được ban hành ngày 9 tháng mười năm 1981.' }],
          glossary: [['l’Assemblée nationale', L('the National Assembly (the French lower house)', 'Quốc hội (hạ viện Pháp)')], ['Le Dernier Jour d’un condamné', L('Victor Hugo’s short novel (1829), the last thoughts of a man sentenced to death', 'tiểu thuyết ngắn của Victor Hugo (1829), những suy nghĩ cuối cùng của một người bị kết án tử hình')], ['frapper', L('to strike', 'đánh, gây ấn tượng mạnh')], ['promulguer une loi', L('to enact a law officially', 'ban hành một đạo luật')]] },
        { id: 'w47d02-l-d2', kind: 'dialogue', heading: L('A message to Minh', 'Tin nhắn gửi Minh'), context: L('Linh sends a voice message to Minh (tu).', 'Linh gửi tin nhắn thoại cho Minh (xưng tu).'), lines: [
          { sp: 'Linh', fr: 'Minh, écoute le podcast de la médiathèque ! Pour ton argumentation de vendredi au conseil de quartier, fais comme Badinter : une anaphore, trois arguments, et une question qui n’attend pas de réponse.', en: 'Minh, listen to the médiathèque’s podcast! For your argument on Friday at the neighbourhood council, do as Badinter did: an anaphora, three arguments and a question that expects no answer.', vi: 'Minh ơi, nghe podcast của thư viện đi! Cho bài lập luận thứ sáu này ở hội đồng khu phố, làm như Badinter: một phép điệp, ba lý lẽ, và một câu hỏi không chờ câu trả lời.' },
          { sp: 'Linh', fr: 'Par exemple : « Qui veut encore un marché sans ombre et sans eau ? » Personne, évidemment !', en: 'For example: “Who still wants a market with no shade and no water?” Nobody, obviously!', vi: 'Ví dụ: « Ai còn muốn một khu chợ không bóng mát và không nước? » Chẳng ai cả, hiển nhiên rồi!' }],
          glossary: [['le conseil de quartier', L('the neighbourhood council (week 38: the market square, the vote in September)', 'hội đồng khu phố (tuần 38: quảng trường chợ, cuộc bỏ phiếu vào tháng chín)')]] },
        mcq('w47d02-l-q1', 'listening', 'culture', L('What did Robert Badinter defend on 17 September 1981?', 'Ngày 17 tháng chín năm 1981, Robert Badinter đã bảo vệ điều gì?'), ['A new constitution', 'The abolition of the death penalty', 'The Louvre pyramid'], 1, L('At the National Assembly, as Minister of Justice.', 'Tại Quốc hội, với tư cách Bộ trưởng Tư pháp.'), { optionsVi: ['Một hiến pháp mới', 'Việc bãi bỏ án tử hình', 'Kim tự tháp Louvre'] }),
        mcq('w47d02-l-q2', 'listening', 'culture', L('Who had already written against the death penalty in 1829?', 'Ai đã viết chống án tử hình từ năm 1829?'), ['Voltaire', 'Émile Zola', 'Victor Hugo'], 2, L('Le Dernier Jour d’un condamné (1829).', 'Le Dernier Jour d’un condamné (1829).')),
        mcq('w47d02-l-q3', 'listening', 'argument', L('« Demain, grâce à vous… Demain, grâce à vous… » is…', '« Demain, grâce à vous… Demain, grâce à vous… » là…'), ['a rhetorical question', 'an anaphora', 'irony'], 1, L('The opening words are repeated.', 'Những từ mở đầu được lặp lại.'), { optionsVi: ['câu hỏi tu từ', 'phép điệp đầu câu', 'sự mỉa mai'] }),
        mcq('w47d02-l-q4', 'listening', 'argument', L('According to the librarian, Badinter wants…', 'Theo cô thủ thư, Badinter muốn…'), ['to make fun of the deputies', 'only to inform', 'to convince and to move'], 2, L('« convaincre… émouvoir ».', '« convaincre… émouvoir » (thuyết phục… làm xúc động).'), { optionsVi: ['chế giễu các đại biểu', 'chỉ thông tin', 'thuyết phục và làm xúc động'] }),
        mcq('w47d02-l-q5', 'listening', 'culture', L('When was the abolition law enacted?', 'Đạo luật bãi bỏ được ban hành khi nào?'), ['9 October 1981', '17 September 1981', '13 January 1898'], 0, L('Promulguée le 9 octobre 1981.', 'Ban hành ngày 9 tháng mười năm 1981.'), { optionsVi: ['Ngày 9 tháng mười năm 1981', 'Ngày 17 tháng chín năm 1981', 'Ngày 13 tháng một năm 1898'] }),
        mcq('w47d02-l-q6', 'listening', 'argument', L('Linh’s example: « Qui veut encore un marché sans ombre et sans eau ? »', 'Ví dụ của Linh: « Qui veut encore un marché sans ombre et sans eau ? »'), ['a rhetorical question', 'a real survey question', 'a gradation'], 0, L('« Personne, évidemment ! » — the answer is obvious.', '« Personne, évidemment ! » (chẳng ai cả, hiển nhiên rồi) — câu trả lời đã rõ.'), { optionsVi: ['một câu hỏi tu từ', 'một câu hỏi khảo sát thật', 'một phép tăng tiến'] }),
        dictation('w47d02-l-dict1', 'Demain, grâce à vous, la justice française ne sera plus une justice qui tue.', L('grâce à [gʁa.sa]; justice [ʒys.tis].', 'grâce à [gʁa.sa]; justice [ʒys.tis].')),
      ],
    },
    {
      id: 'w47d02-pron', type: 'pronunciation', skill: 'pronunciation', minutes: { 45: 7, 60: 9 }, outcomes: ['o-rythme'],
      title: L('Pronunciation: rhythm groups', 'Phát âm: các nhóm nhịp'),
      steps: [
        info('w47d02-p-i1', L('French stresses the end of each group', 'Tiếng Pháp nhấn ở cuối mỗi nhóm'), [
          { t: 'p', text: L('A French sentence is cut into rhythm groups (a few words that belong together). The last syllable of each group is a little longer and stronger: « Demain, | grâce à vous, | la justice française | ne sera plus | une justice qui tue. » In a speech, the groups are shorter and the pauses longer — that is what makes an anaphora or a rhythm in three audible.', 'Một câu tiếng Pháp được chia thành các nhóm nhịp (vài từ đi liền nhau). Âm tiết cuối của mỗi nhóm dài hơn và mạnh hơn một chút: « Demain, | grâce à vous, | la justice française | ne sera plus | une justice qui tue. » Trong bài diễn văn, các nhóm ngắn hơn và các chỗ ngừng dài hơn — chính điều đó làm phép điệp hay nhịp ba nghe rõ.') },
        ]),
        mcq('w47d02-p-e1', 'pronunciation', 'intonation', L('In the group « la justice française », which syllable is stressed?', 'Trong nhóm « la justice française », âm tiết nào được nhấn?'), ['-çaise (the last one)', 'jus- (the first one)', 'la'], 0, L('The last syllable of the group.', 'Âm tiết cuối của nhóm.'), { optionsVi: ['-çaise (âm cuối)', 'jus- (âm đầu)', 'la'] }),
        mcq('w47d02-p-e2', 'pronunciation', 'intonation', L('How many rhythm groups in « Liberté, | Égalité, | Fraternité »?', '« Liberté, | Égalité, | Fraternité » có bao nhiêu nhóm nhịp?'), ['three', 'one', 'nine'], 0, L('Three groups, each stressed on its last syllable: -té.', 'Ba nhóm, mỗi nhóm nhấn ở âm tiết cuối: -té.'), { optionsVi: ['ba', 'một', 'chín'] }),
        dictation('w47d02-p-dict1', 'Liberté, Égalité, Fraternité.', L('The motto of the Republic: three groups.', 'Khẩu hiệu của nền Cộng hòa: ba nhóm.')),
      ],
    },
    {
      id: 'w47d02-produce', type: 'production', skill: 'speaking', minutes: { 45: 5, 60: 7 }, outcomes: ['o-rythme', 'o-rhetorique'],
      title: L('Speaking: your own anaphora', 'Nói: phép điệp của riêng bạn'),
      steps: [
        { id: 'w47d02-s1', kind: 'speak', skill: 'speaking',
          prompt: L('Help Minh: say three sentences for the market square, each starting with « Avec une fontaine, … ». Make the rhythm groups clear.', 'Giúp Minh: nói ba câu cho quảng trường chợ, mỗi câu bắt đầu bằng « Avec une fontaine, … ». Làm rõ các nhóm nhịp.'),
          question: 'Pourquoi une fontaine ?', reference: 'Avec une fontaine, les enfants pourront boire. Avec une fontaine, les personnes âgées pourront se reposer au frais. Avec une fontaine, le marché redeviendra un lieu de vie.' },
        { id: 'w47d02-s2', kind: 'speak', skill: 'speaking', optional45: true,
          prompt: L('End with a rhetorical question and a gradation.', 'Kết thúc bằng một câu hỏi tu từ và một phép tăng tiến.'),
          question: 'Et pour conclure ?', reference: 'Qui peut être contre ? C’est utile, c’est nécessaire, c’est indispensable !' },
      ],
    },
    {
      id: 'w47d02-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 5, 60: 7 }, outcomes: ['o-rhetorique'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        mcq('w47d02-c1', 'grammar', 'argument', L('A question that expects no answer is…', 'Một câu hỏi không chờ câu trả lời là…'), ['a rhetorical question', 'an anaphora', 'a gradation'], 0, L('la question rhétorique.', 'la question rhétorique (câu hỏi tu từ).'), { optionsVi: ['một câu hỏi tu từ', 'một phép điệp đầu câu', 'một phép tăng tiến'] }),
        mcq('w47d02-c2', 'vocabulary', 'argument', L('« La France … la peine de mort en 1981. »', '« La France … la peine de mort en 1981. »'), ['a aboli', 'abolira', 'abolisse'], 0, L('abolir → a aboli.', 'abolir → a aboli.')),
        mcq('w47d02-c3', 'grammar', 'argument', L('Review (Monday): « Ils … beau protester, la loi est passée. »', 'Ôn (thứ Hai): « Ils … beau protester, la loi est passée. »'), ['ont eu', 'sont', 'ont été'], 0, L('avoir beau in the passé composé: ils ont eu beau.', 'avoir beau ở passé composé: ils ont eu beau.')),
        mcq('w47d02-c4', 'pronunciation', 'intonation', L('In a French rhythm group, the stress falls on…', 'Trong một nhóm nhịp tiếng Pháp, trọng âm rơi vào…'), ['the last syllable', 'the first syllable', 'every syllable equally'], 0, L('The last syllable of the group.', 'Âm tiết cuối của nhóm.'), { optionsVi: ['âm tiết cuối', 'âm tiết đầu', 'mọi âm tiết như nhau'] }),
      ],
    },
  ],
};

day.provenance.created = '2026-12-02';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-12-02', by: 'Claude (AI acting as French teacher) + automated QA', notes: "Rhetoric: anaphora, rhetorical question, rhythm in three, gradation; rhythm groups and final stress. Story: the médiathèque's podcast on Robert Badinter's speech for the abolition of the death penalty (17 September 1981; law of 9 October 1981); Linh's advice to Minh for Friday. Culture: Badinter's anaphora « Demain, grâce à vous… », Victor Hugo's Le Dernier Jour d'un condamné (1829), the motto Liberté, Égalité, Fraternité. Review: **two « gradations » did not grow stronger** (difficile → dur; utile → simple) → très difficile → impossible, utile → nécessaire → indispensable; « à l'époque » read as 1829 → en 1981; the librarian is cô in Vietnamese (canon); a duplicate word (discours, week 21) removed; invented forms (a abolit, ont eus) replaced." };

module.exports = day;
