// Week 3 · Day 1 — Gender and articles. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const n = (id, fr, gender, article, plural, ipa, en, vi, ex, note) => ({ id, fr, pos: 'noun', gender, article, plural, ipa, en, vi, ex, note: note || null });
const vocabulary = [
  n('v-livre', 'livre', 'm', 'le', 'livres', 'livʁ', 'book', 'quyển sách', { fr: 'C’est un livre de français.', en: 'It’s a French book.', vi: 'Đó là một quyển sách tiếng Pháp.' },
    L('la livre (feminine) is a pound (weight or money). Gender can change meaning.', 'la livre (giống cái) là đồng bảng hoặc pao. Giống có thể làm đổi nghĩa.')),
  n('v-stylo', 'stylo', 'm', 'le', 'stylos', 'sti.lo', 'pen', 'cây bút', { fr: 'Tu as un stylo ?', en: 'Do you have a pen?', vi: 'Bạn có bút không?' }),
  n('v-cahier', 'cahier', 'm', 'le', 'cahiers', 'ka.je', 'notebook, exercise book', 'quyển vở', { fr: 'Le cahier de Linh est sur la table.', en: 'Linh’s notebook is on the table.', vi: 'Vở của Linh ở trên bàn.' }, L('The h and the r are silent: [kaje].', 'Chữ h và r không đọc: [kaje].')),
  n('v-sac', 'sac', 'm', 'le', 'sacs', 'sak', 'bag', 'cái túi, cái cặp', { fr: 'J’ai un sac noir.', en: 'I have a black bag.', vi: 'Tôi có một cái túi màu đen.' }, L('Final c is pronounced.', 'Chữ c cuối được đọc.')),
  n('v-telephone', 'téléphone', 'm', 'le', 'téléphones', 'te.le.fɔn', 'telephone, phone', 'điện thoại', { fr: 'Où est mon téléphone ?', en: 'Where is my phone?', vi: 'Điện thoại của tôi đâu?' }, L('Masculine, although it ends in -e.', 'Giống đực, dù kết thúc bằng -e.')),
  n('v-ordinateur', 'ordinateur', 'm', 'l’', 'ordinateurs', 'ɔʁ.di.na.tœʁ', 'computer', 'máy tính', { fr: 'L’ordinateur est neuf.', en: 'The computer is new.', vi: 'Máy tính này mới.' }),
  n('v-table', 'table', 'f', 'la', 'tables', 'tabl', 'table', 'cái bàn', { fr: 'La table est grande.', en: 'The table is big.', vi: 'Cái bàn lớn.' }),
  n('v-chaise', 'chaise', 'f', 'la', 'chaises', 'ʃɛz', 'chair', 'cái ghế', { fr: 'Il y a une chaise ici.', en: 'There’s a chair here.', vi: 'Ở đây có một cái ghế.' }),
  n('v-cle', 'clé', 'f', 'la', 'clés', 'kle', 'key', 'chìa khóa', { fr: 'Voici la clé de l’appartement.', en: 'Here is the key to the flat.', vi: 'Đây là chìa khóa căn hộ.' }, L('Also spelled clef, same pronunciation.', 'Cũng viết là clef, đọc giống nhau.')),
  n('v-fenetre', 'fenêtre', 'f', 'la', 'fenêtres', 'fə.nɛtʁ', 'window', 'cửa sổ', { fr: 'La fenêtre est ouverte.', en: 'The window is open.', vi: 'Cửa sổ đang mở.' }),
  n('v-porte', 'porte', 'f', 'la', 'portes', 'pɔʁt', 'door', 'cửa ra vào', { fr: 'Fermez la porte, s’il vous plaît.', en: 'Close the door, please.', vi: 'Xin hãy đóng cửa lại.' }),
  n('v-ecole', 'école', 'f', 'l’', 'écoles', 'e.kɔl', 'school', 'trường học', { fr: 'L’école est près d’ici.', en: 'The school is near here.', vi: 'Trường học ở gần đây.' }),
];

const day = {
  ...meta(3, 1, 'a1', L('Gender and articles: un, une, le, la', 'Giống và mạo từ: un, une, le, la')),
  prerequisites: ['fr-a1-w02-d06'],
  outcomes: [
    { id: 'o-gender', ...L('Know that every French noun is masculine or feminine, and learn nouns with their article.', 'Biết rằng mọi danh từ tiếng Pháp đều là giống đực hoặc giống cái, và học danh từ kèm mạo từ.') },
    { id: 'o-indef', ...L('Use un and une (a, an).', 'Dùng un và une (một).') },
    { id: 'o-def', ...L('Use le, la and l’ (the).', 'Dùng le, la và l’ (cái, con… xác định).') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w03d01-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 7, 60: 9 }, outcomes: ['o-gender'],
      title: L('New words: objects around you', 'Từ mới: đồ vật quanh bạn'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w03d01-v-match', 'vocabulary', 'objects', L('Match each French noun with its meaning.', 'Nối mỗi danh từ tiếng Pháp với nghĩa của nó.'),
          [['le livre', L('the book', 'quyển sách')], ['la chaise', L('the chair', 'cái ghế')], ['la clé', L('the key', 'chìa khóa')],
           ['le cahier', L('the notebook', 'quyển vở')], ['la fenêtre', L('the window', 'cửa sổ')], ['l’ordinateur', L('the computer', 'máy tính')]],
          L('Learn each noun together with its article: le livre, la chaise.', 'Học mỗi danh từ cùng với mạo từ: le livre, la chaise.')),
      ],
    },
    {
      id: 'w03d01-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 15, 60: 19 }, outcomes: ['o-gender', 'o-indef', 'o-def'],
      title: L('Grammar: gender and articles', 'Ngữ pháp: giống và mạo từ'),
      grammarTopic: { id: 'g-gender-articles', level: 'a1', title: L('Noun gender; un / une; le / la / l’', 'Giống của danh từ; un / une; le / la / l’') },
      steps: [
        info('w03d01-g-i1', L('Every noun has a gender', 'Danh từ nào cũng có giống'), [
          { t: 'objective', text: L('By the end of this lesson you can say “a” and “the” with any noun you know.', 'Cuối bài, bạn có thể nói “một” và “cái… đó” với mọi danh từ bạn biết.') },
          { t: 'p', text: L('In French every noun is masculine or feminine — even objects. A table is feminine (la table), a book is masculine (le livre). The gender is grammatical: a chair is not “female”.', 'Trong tiếng Pháp, mọi danh từ đều là giống đực hoặc giống cái — kể cả đồ vật. Cái bàn là giống cái (la table), quyển sách là giống đực (le livre). Đây là giống ngữ pháp: cái ghế không phải là “nữ”.') },
          { t: 'compare', text: L('English and Vietnamese have no grammatical gender, so this is new for you. The best habit: never learn livre alone, always le livre or un livre.', 'Tiếng Anh và tiếng Việt không có giống ngữ pháp, nên điều này là mới với bạn. Thói quen tốt nhất: đừng bao giờ học livre một mình, luôn học le livre hoặc un livre.') },
        ]),
        info('w03d01-g-i2', L('The articles', 'Các mạo từ'), [
          { t: 'table', head: [L('Meaning', 'Nghĩa'), L('Masculine', 'Giống đực'), L('Feminine', 'Giống cái')], rows: [
            [L('a / an (indefinite)', 'một (không xác định)'), 'un livre [ɛ̃]', 'une table [yn]'],
            [L('the (definite)', 'xác định'), 'le livre [lə]', 'la table [la]'],
            [L('the, before a vowel or mute h', 'xác định, trước nguyên âm hoặc h câm'), 'l’ordinateur', 'l’école']] },
          { t: 'p', text: L('Use un / une for something new or not specific: J’ai un stylo (a pen, any pen). Use le / la for something specific or already known: Le stylo de Minh est bleu (Minh’s pen).', 'Dùng un / une cho thứ mới nhắc đến hoặc không cụ thể: J’ai un stylo (một cây bút, bút nào cũng được). Dùng le / la cho thứ cụ thể hoặc đã biết: Le stylo de Minh est bleu (cây bút của Minh).') },
          { t: 'tip', text: L('l’ hides the gender. When you meet a word with l’, check its gender in the flashcard: l’ordinateur (m), l’école (f).', 'l’ che mất giống. Khi gặp từ có l’, hãy xem giống trên thẻ từ: l’ordinateur (đ), l’école (c).') },
          { t: 'mistakes', rows: [
            ['le ordinateur', 'l’ordinateur', L('le / la → l’ before a vowel.', 'le / la → l’ trước nguyên âm.')],
            ['un table', 'une table', L('table is feminine.', 'table là giống cái.')],
            ['la livre (meaning a book)', 'le livre', L('la livre is a pound.', 'la livre là đồng bảng.')],
            ['J’ai stylo.', 'J’ai un stylo.', L('French nouns almost always need an article.', 'Danh từ tiếng Pháp hầu như luôn cần mạo từ.')]] },
        ]),
        mcq('w03d01-g-e1', 'grammar', 'articles', L('… chaise', '… chaise'), ['un', 'une'], 1, L('chaise is feminine: une chaise.', 'chaise là giống cái: une chaise.')),
        mcq('w03d01-g-e2', 'grammar', 'articles', L('… sac', '… sac'), ['un', 'une'], 0, L('sac is masculine: un sac.', 'sac là giống đực: un sac.')),
        mcq('w03d01-g-e3', 'grammar', 'articles', L('… téléphone', '… téléphone'), ['la', 'le', 'l’'], 1, L('téléphone is masculine (despite the -e): le téléphone.', 'téléphone là giống đực (dù có -e): le téléphone.')),
        mcq('w03d01-g-e4', 'grammar', 'articles', L('… école', '… école'), ['le', 'la', 'l’'], 2, L('Before a vowel: l’école.', 'Trước nguyên âm: l’école.')),
        text('w03d01-g-e5', 'grammar', 'articles', L('Write “the window” in French.', 'Viết “cái cửa sổ” bằng tiếng Pháp.'), ['la fenêtre'], L('la fenêtre — feminine, with ê.', 'la fenêtre — giống cái, có ê.')),
        text('w03d01-g-e6', 'grammar', 'articles', L('Write “a computer” in French.', 'Viết “một cái máy tính” bằng tiếng Pháp.'), ['un ordinateur'], L('un ordinateur, with liaison: [ɛ̃.nɔʁ.di.na.tœʁ].', 'un ordinateur, có nối âm: [ɛ̃.nɔʁ.di.na.tœʁ].')),
        text('w03d01-g-e7', 'grammar', 'articles', L('Complete: J’ai ___ clé. (a key)', 'Hoàn thành: J’ai ___ clé. (một chìa khóa)'), ['une'], L('clé is feminine: une clé.', 'clé là giống cái: une clé.'), { frame: 'J’ai ___ clé.' }),
        mcq('w03d01-g-e8', 'grammar', 'articles', L('You point at one specific door: “Close … door, please.”', 'Bạn chỉ vào một cánh cửa cụ thể: “Đóng … cửa lại.”'), ['une porte', 'la porte'], 1, L('A specific, known door: la porte.', 'Một cánh cửa cụ thể, đã biết: la porte.')),
        mcq('w03d01-g-e9', 'grammar', 'gender', L('What does la livre mean?', 'la livre nghĩa là gì?'), ['the book', 'the pound', 'the notebook'], 1, L('le livre = the book; la livre = the pound.', 'le livre = quyển sách; la livre = đồng bảng.'), { optionsVi: ['quyển sách', 'đồng bảng', 'quyển vở'] }),
        text('w03d01-g-e10', 'grammar', 'articles', L('Correct the mistake: le ordinateur', 'Sửa lỗi: le ordinateur'), ['l’ordinateur'], L('Elision before a vowel: l’ordinateur.', 'Lược âm trước nguyên âm: l’ordinateur.')),
        mcq('w03d01-g-l1', 'listening', 'articles', L('Listen. un or une?', 'Nghe. un hay une?'), ['un', 'une'], 1, L('[yn]: une chaise.', '[yn]: une chaise.'), { audio: 'une chaise' }),
        mcq('w03d01-g-l2', 'listening', 'articles', L('Listen. le or la?', 'Nghe. le hay la?'), ['le', 'la'], 0, L('[lə]: le cahier.', '[lə]: le cahier.'), { audio: 'le cahier' }),
      ],
    },
    {
      id: 'w03d01-listen', type: 'listening', skill: 'listening', minutes: { 45: 7, 60: 9 }, outcomes: ['o-indef', 'o-def'],
      title: L('Listening: in class', 'Nghe: trong lớp học'),
      steps: [
        { id: 'w03d01-l-d1', kind: 'dialogue', heading: L('Do you have a pen?', 'Bạn có bút không?'), context: L('Minh and Sofia in Mme Dubois’s class.', 'Minh và Sofia trong lớp của cô Dubois.'), lines: [
          { sp: 'Minh', fr: 'Sofia, tu as un stylo, s’il te plaît ?', en: 'Sofia, do you have a pen, please?', vi: 'Sofia, bạn có bút không?' },
          { sp: 'Sofia', fr: 'Oui, voilà. Et tu as un cahier ?', en: 'Yes, here you go. And do you have a notebook?', vi: 'Có, đây. Bạn có vở không?' },
          { sp: 'Minh', fr: 'Non… J’ai l’ordinateur, mais pas le cahier.', en: 'No… I have the computer, but not the notebook.', vi: 'Không… Mình có máy tính, nhưng không có vở.' },
          { sp: 'Mme Dubois', fr: 'Minh, la fenêtre, s’il vous plaît. Il fait froid !', en: 'Minh, the window, please. It’s cold!', vi: 'Minh, đóng cửa sổ giúp cô. Lạnh quá!' },
          { sp: 'Minh', fr: 'Oui, madame !', en: 'Yes, madam!', vi: 'Vâng, thưa cô!' }],
          glossary: [['voilà', L('here you go; there it is', 'đây này; đó')], ['Il fait froid.', L('It’s cold.', 'Trời lạnh.')]] },
        mcq('w03d01-l-q1', 'listening', 'objects', L('What does Minh ask for?', 'Minh xin cái gì?'), ['A notebook', 'A pen', 'A key'], 1, L('tu as un stylo ?', 'tu as un stylo ?'), { optionsVi: ['Một quyển vở', 'Một cây bút', 'Một chìa khóa'] }),
        mcq('w03d01-l-q2', 'listening', 'objects', L('What does Mme Dubois want Minh to close?', 'Cô Dubois muốn Minh đóng cái gì?'), ['The door', 'The computer', 'The window'], 2, L('la fenêtre, s’il vous plaît.', 'la fenêtre, s’il vous plaît.'), { optionsVi: ['Cửa ra vào', 'Máy tính', 'Cửa sổ'] }),
        dictation('w03d01-l-dict1', 'Tu as un stylo ?', L('un stylo — masculine.', 'un stylo — giống đực.')),
      ],
    },
    {
      id: 'w03d01-read', type: 'reading', skill: 'reading', minutes: { 45: 5, 60: 7 }, outcomes: ['o-indef', 'o-def'],
      title: L('Reading: a note from a flatmate', 'Đọc: lời nhắn của bạn cùng nhà'),
      steps: [
        { id: 'w03d01-r-text', kind: 'reading', heading: L('Un message de Paul', 'Un message de Paul'), words: 40, origin: 'original',
          paras: ['Sofia,', 'La clé de l’appartement est sur la table de la cuisine. Le livre de Kenji est {{dans|a-dans}} ton sac. Et ton téléphone ? Il est {{sous|a-sous}} la chaise ! À ce soir,', 'Paul'],
          annotations: {
            'a-dans': { fr: 'dans', en: 'in, inside', vi: 'trong', note: null },
            'a-sous': { fr: 'sous', en: 'under', vi: 'dưới', note: null } } },
        mcq('w03d01-r-q1', 'reading', 'objects', L('Where is the key?', 'Chìa khóa ở đâu?'), ['In Sofia’s bag', 'On the kitchen table', 'Under the chair'], 1, L('La clé … est sur la table de la cuisine.', 'La clé … est sur la table de la cuisine.'), { optionsVi: ['Trong túi của Sofia', 'Trên bàn bếp', 'Dưới ghế'] }),
        mcq('w03d01-r-q2', 'reading', 'objects', L('Where is Sofia’s phone?', 'Điện thoại của Sofia ở đâu?'), ['Under the chair', 'On the table', 'In the bag'], 0, L('Il est sous la chaise.', 'Il est sous la chaise.'), { optionsVi: ['Dưới ghế', 'Trên bàn', 'Trong túi'] }),
        mcq('w03d01-r-q3', 'reading', 'gender', L('Paul writes Il est sous la chaise about the phone. Why il?', 'Paul viết Il est sous la chaise về cái điện thoại. Tại sao dùng il?'), ['Because téléphone is masculine', 'Because Paul is a man', 'Because Sofia is a woman'], 0,
          L('il / elle replace nouns by gender: le téléphone → il.', 'il / elle thay cho danh từ theo giống: le téléphone → il.'), { optionsVi: ['Vì téléphone là giống đực', 'Vì Paul là nam', 'Vì Sofia là nữ'] }),
      ],
    },
    {
      id: 'w03d01-produce', type: 'production', skill: 'writing', minutes: { 45: 6, 60: 8 }, outcomes: ['o-indef', 'o-def'],
      title: L('Writing and speaking: what’s in your bag?', 'Viết và nói: trong túi bạn có gì?'),
      steps: [
        { id: 'w03d01-w1', kind: 'write', skill: 'writing',
          prompt: L('Write 2–3 sentences: what you have in your bag today. Use un / une.', 'Viết 2–3 câu: hôm nay trong túi bạn có gì. Dùng un / une.'),
          model: 'Dans mon sac, j’ai un livre, un cahier et un stylo. J’ai aussi une clé et mon téléphone.',
          hints: [
            { re: "j['’]ai", label: L('j’ai found.', 'Đã có j’ai.'), miss: L('Use j’ai.', 'Dùng j’ai.') },
            { re: '\\bun [a-zéè]+', label: L('un + noun found.', 'Đã có un + danh từ.'), miss: L('Add a masculine noun with un.', 'Thêm một danh từ giống đực với un.') },
            { re: '\\bune [a-zéè]+', label: L('une + noun found.', 'Đã có une + danh từ.'), miss: L('Add a feminine noun with une.', 'Thêm một danh từ giống cái với une.') }],
          checklist: [L('Every noun has an article.', 'Mỗi danh từ đều có mạo từ.'), L('I checked each gender on its flashcard.', 'Tôi đã kiểm tra giống của từng từ trên thẻ từ.')] },
        { id: 'w03d01-s1', kind: 'speak', skill: 'speaking', optional45: true,
          prompt: L('A classmate asks for something. Answer, then ask for something else.', 'Một bạn cùng lớp hỏi mượn đồ. Trả lời, rồi hỏi mượn thứ khác.'), question: 'Tu as un stylo ?', reference: 'Oui, voilà. Et toi, tu as une clé USB ?' },
      ],
    },
    {
      id: 'w03d01-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 5, 60: 8 }, outcomes: ['o-gender', 'o-def'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        match('w03d01-c1', 'grammar', 'articles', L('Match each noun with “the”.', 'Nối mỗi danh từ với mạo từ xác định.'),
          [['porte', L('la', 'la')], ['sac', L('le', 'le')], ['école', L('l’', 'l’')], ['table', L('la', 'la')], ['stylo', L('le', 'le')]],
          L('la porte, le sac, l’école, la table, le stylo.', 'la porte, le sac, l’école, la table, le stylo.')),
        mcq('w03d01-c2', 'grammar', 'professions', L('Review from week 2: Elle est … (a doctor).', 'Ôn tuần 2: Elle est … (bác sĩ).'), ['médecin', 'une médecin', 'la médecin'], 0, L('No article after être + job.', 'Không mạo từ sau être + nghề.')),
      ],
    },
  ],
};

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-11-29', by: 'Claude (AI acting as French teacher) + automated QA', notes: 'Register continuity: Mme Dubois uses vous with adult students (as in week 1); fixed an empty table header and a mislabelled vocabulary ID.' };

require('./_culture')(day);
module.exports = day;
