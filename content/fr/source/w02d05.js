// Week 2 · Day 5 — Speaking: getting to know someone. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-quel', fr: 'quel / quelle', pos: 'determiner', ipa: 'kɛl', en: 'what, which (before a noun)', vi: 'nào, gì (đứng trước danh từ)',
    ex: { fr: 'Quelle est votre profession ?', en: 'What is your job?', vi: 'Nghề của ông/bà là gì?' },
    note: L('Four spellings, one sound [kɛl]: quel, quelle, quels, quelles.', 'Bốn cách viết, một âm [kɛl]: quel, quelle, quels, quelles.') },
  { id: 'v-langue', fr: 'langue', pos: 'noun', gender: 'f', article: 'la', plural: 'langues', ipa: 'lɑ̃ɡ', en: 'language; tongue', vi: 'ngôn ngữ; cái lưỡi',
    ex: { fr: 'Tu parles quelles langues ?', en: 'Which languages do you speak?', vi: 'Bạn nói những thứ tiếng nào?' },
    note: L('The u is silent: [lɑ̃ɡ].', 'Chữ u không đọc: [lɑ̃ɡ].') },
  { id: 'v-unpeu', fr: 'un peu', pos: 'expression', ipa: 'ɛ̃ pø', en: 'a little', vi: 'một chút',
    ex: { fr: 'Je parle un peu français.', en: 'I speak a little French.', vi: 'Tôi nói được một chút tiếng Pháp.' }, note: null },
  { id: 'v-couramment', fr: 'couramment', pos: 'adverb', ipa: 'ku.ʁa.mɑ̃', en: 'fluently', vi: 'trôi chảy, thành thạo',
    ex: { fr: 'Elle parle couramment anglais.', en: 'She speaks English fluently.', vi: 'Cô ấy nói tiếng Anh trôi chảy.' },
    note: L('-amment sounds [amɑ̃].', '-amment đọc là [amɑ̃].') },
  { id: 'v-vraiment', fr: 'Vraiment ?', pos: 'expression', ipa: 'vʁɛ.mɑ̃', en: 'Really?', vi: 'Thật à?',
    ex: { fr: '— Je parle cinq langues. — Vraiment ?', en: '— I speak five languages. — Really?', vi: '— Tôi nói năm thứ tiếng. — Thật à?' }, note: null },
  { id: 'v-interessant', fr: 'C’est intéressant !', pos: 'expression', ipa: 'sɛ.t‿ɛ̃.te.ʁɛ.sɑ̃', en: 'That’s interesting!', vi: 'Thú vị quá!',
    ex: { fr: 'Vous êtes architecte ? C’est intéressant !', en: 'You’re an architect? That’s interesting!', vi: 'Anh là kiến trúc sư à? Thú vị quá!' }, note: null },
  { id: 'v-tufaisquoi', fr: 'Tu fais quoi ?', pos: 'expression', ipa: 'ty fɛ kwa', en: 'What do you do? (informal)', vi: 'Bạn làm gì? (thân mật)',
    ex: { fr: 'Tu fais quoi dans la vie ?', en: 'What do you do for a living?', vi: 'Bạn làm nghề gì?' }, note: L('Very common in speech; avoid it in formal writing.', 'Rất phổ biến khi nói; tránh dùng trong văn viết trang trọng.') },
  { id: 'v-jenesaispas', fr: 'Je ne sais pas.', pos: 'expression', ipa: 'ʒə nə sɛ pa', en: 'I don’t know.', vi: 'Tôi không biết.',
    ex: { fr: 'Son âge ? Je ne sais pas.', en: 'His age? I don’t know.', vi: 'Tuổi anh ấy à? Tôi không biết.' },
    note: L('In fast speech: j’sais pas [ʃɛpa]. Write the full form.', 'Khi nói nhanh: j’sais pas [ʃɛpa]. Khi viết, dùng dạng đầy đủ.') },
];

const day = {
  ...meta(2, 5, 'a1', L('Speaking: getting to know someone', 'Nói: làm quen với ai đó')),
  prerequisites: ['fr-a1-w02-d04'],
  outcomes: [
    { id: 'o-quel', ...L('Ask for personal information with quel / quelle.', 'Hỏi thông tin cá nhân với quel / quelle.') },
    { id: 'o-converse', ...L('Hold a short getting-to-know-you conversation and react to answers.', 'Thực hiện một cuộc trò chuyện làm quen ngắn và phản hồi câu trả lời.') },
    { id: 'o-langs', ...L('Say which languages you speak and how well.', 'Nói bạn biết những thứ tiếng nào và giỏi đến đâu.') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w02d05-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 5, 60: 7 }, outcomes: ['o-converse', 'o-langs'],
      title: L('New words: questions and reactions', 'Từ mới: câu hỏi và cách phản hồi'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w02d05-v-match', 'vocabulary', 'languages', L('Match each expression with its meaning.', 'Nối mỗi cách diễn đạt với nghĩa của nó.'),
          [['un peu', L('a little', 'một chút')], ['couramment', L('fluently', 'trôi chảy')], ['Vraiment ?', L('Really?', 'Thật à?')],
           ['Je ne sais pas.', L('I don’t know.', 'Tôi không biết.')], ['la langue', L('the language', 'ngôn ngữ')], ['C’est intéressant !', L('That’s interesting!', 'Thú vị quá!')]],
          L('Reactions like Vraiment ? and C’est intéressant ! keep a conversation alive.', 'Những câu phản hồi như Vraiment ? và C’est intéressant ! giúp cuộc trò chuyện tiếp diễn.')),
      ],
    },
    {
      id: 'w02d05-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 10, 60: 13 }, outcomes: ['o-quel'],
      title: L('Grammar: questions with quel', 'Ngữ pháp: câu hỏi với quel'),
      grammarTopic: { id: 'g-quel', level: 'a1', title: L('Quel / quelle / quels / quelles', 'Quel / quelle / quels / quelles') },
      steps: [
        info('w02d05-g-i1', L('Quel agrees with the noun', 'Quel hòa hợp với danh từ'), [
          { t: 'objective', text: L('By the end of this lesson you can ask someone’s age, nationality, job, phone number and languages.', 'Cuối bài, bạn có thể hỏi tuổi, quốc tịch, nghề, số điện thoại và ngôn ngữ của người khác.') },
          { t: 'table', head: [L('Form', 'Dạng'), L('Use', 'Cách dùng'), L('Example', 'Ví dụ')], rows: [
            ['quel', L('masculine singular', 'giống đực số ít'), 'Quel âge avez-vous ?'],
            ['quelle', L('feminine singular', 'giống cái số ít'), 'Quelle est votre nationalité ?'],
            ['quels', L('masculine plural', 'giống đực số nhiều'), 'Quels sports aimez-vous ?'],
            ['quelles', L('feminine plural', 'giống cái số nhiều'), 'Quelles langues parlez-vous ?']] },
          { t: 'p', text: L('All four sound the same: [kɛl]. In writing, look at the noun: âge is masculine → quel; nationalité is feminine → quelle.', 'Cả bốn dạng đọc giống nhau: [kɛl]. Khi viết, hãy nhìn danh từ: âge là giống đực → quel; nationalité là giống cái → quelle.') },
        ]),
        info('w02d05-g-i2', L('Three ways to ask', 'Ba cách hỏi'), [
          { t: 'patterns', rows: [
            ['Vous avez quel âge ?', L('everyday speech: question word at the end', 'khẩu ngữ hằng ngày: từ để hỏi ở cuối'), L('How old are you?', 'Ông/bà bao nhiêu tuổi?')],
            ['Quel âge avez-vous ?', L('careful speech and writing: verb before subject, hyphen', 'lời nói cẩn trọng và văn viết: động từ trước chủ ngữ, có gạch nối'), L('How old are you?', 'Ông/bà bao nhiêu tuổi?')],
            ['Quelle est votre profession ?', L('quel + être + noun', 'quel + être + danh từ'), L('What is your job?', 'Nghề của ông/bà là gì?')]] },
          { t: 'tip', text: L('With être, quel is separated from its noun but still agrees: Quelle est votre adresse ? (adresse is feminine).', 'Với être, quel tách khỏi danh từ nhưng vẫn hòa hợp: Quelle est votre adresse ? (adresse là giống cái).') },
          { t: 'mistakes', rows: [
            ['Quel est votre nationalité ?', 'Quelle est votre nationalité ?', L('nationalité is feminine.', 'nationalité là giống cái.')],
            ['Quel âge vous êtes ?', 'Vous avez quel âge ?', L('Age uses avoir.', 'Tuổi dùng avoir.')],
            ['Quelle langues parlez-vous ?', 'Quelles langues parlez-vous ?', L('Plural noun → quelles.', 'Danh từ số nhiều → quelles.')]] },
        ]),
        mcq('w02d05-g-e1', 'grammar', 'questions-quel', L('… est votre adresse ?', '… est votre adresse ?'), ['Quel', 'Quelle', 'Quels'], 1, L('adresse is feminine: quelle.', 'adresse là giống cái: quelle.')),
        mcq('w02d05-g-e2', 'grammar', 'questions-quel', L('… est votre numéro de téléphone ?', '… est votre numéro de téléphone ?'), ['Quel', 'Quelle', 'Quelles'], 0, L('numéro is masculine: quel.', 'numéro là giống đực: quel.')),
        mcq('w02d05-g-e3', 'grammar', 'questions-quel', L('Tu parles … langues ?', 'Tu parles … langues ?'), ['quel', 'quelle', 'quelles'], 2, L('langues: feminine plural → quelles.', 'langues: giống cái số nhiều → quelles.')),
        text('w02d05-g-e4', 'grammar', 'questions-quel', L('Complete: ___ est votre profession ?', 'Hoàn thành: ___ est votre profession ?'), ['Quelle'], L('profession is feminine: Quelle.', 'profession là giống cái: Quelle.'), { frame: '___ est votre profession ?' }),
        text('w02d05-g-e5', 'grammar', 'questions-quel', L('Write the formal question: “How old are you?” (inversion)', 'Viết câu hỏi trang trọng: “Ông/bà bao nhiêu tuổi?” (đảo ngữ)'), ['Quel âge avez-vous ?'], L('Quel âge avez-vous ? — hyphen between verb and subject.', 'Quel âge avez-vous ? — gạch nối giữa động từ và chủ ngữ.')),
        order('w02d05-g-e6', 'grammar', 'questions-quel', L('Put the words in order: “What is your nationality?”', 'Sắp xếp các từ: “Quốc tịch của ông/bà là gì?”'),
          ['Quelle', 'est', 'votre', 'nationalité', '?'], L('Quelle est votre nationalité ?', 'Quelle est votre nationalité ?'), ['votre', '?', 'est', 'nationalité', 'Quelle']),
        text('w02d05-g-e7', 'grammar', 'questions-quel', L('Correct the mistake: Quel âge vous êtes ?', 'Sửa lỗi: Quel âge vous êtes ?'), ['Vous avez quel âge ?', 'Quel âge avez-vous ?', 'Quel âge est-ce que vous avez ?'], L('Age takes avoir.', 'Tuổi dùng avoir.')),
      ],
    },
    {
      id: 'w02d05-pron', type: 'pronunciation', skill: 'pronunciation', minutes: { 45: 5, 60: 7 }, outcomes: ['o-quel'],
      title: L('Pronunciation: linking in questions', 'Phát âm: nối âm trong câu hỏi'),
      steps: [
        info('w02d05-p-i1', L('Linking sounds', 'Nối âm'), [
          { t: 'p', text: L('French links words into one smooth group. In quel âge, the l of quel joins the next vowel: [kɛ.lɑʒ]. In vous avez and avez-vous, liaison adds a [z].', 'Tiếng Pháp nối các từ thành một cụm liền mạch. Trong quel âge, chữ l của quel nối với nguyên âm sau: [kɛ.lɑʒ]. Trong vous avez và avez-vous, nối âm thêm âm [z].') },
          { t: 'say', items: [['Quel âge avez-vous ?', 'kɛ.l‿ɑ.ʒ‿a.ve vu'], ['Vous avez quel âge ?', 'vu.z‿a.ve kɛ.l‿ɑʒ'], ['Quelle est votre adresse ?', 'kɛ.l‿ɛ vɔ.tʁ‿a.dʁɛs'], ['Vous êtes ingénieur ?', 'vu.z‿ɛt ɛ̃.ʒe.njœʁ ↗']] },
        ]),
        { id: 'w02d05-p-rep', kind: 'repeat', heading: L('Listen and repeat', 'Nghe và nhắc lại'), items: [
          { fr: 'Quel âge avez-vous ?', ipa: 'kɛ.l‿ɑ.ʒ‿a.ve vu' }, { fr: 'Quelle est votre profession ?', ipa: 'kɛ.l‿ɛ vɔtʁ pʁɔ.fɛ.sjɔ̃' }, { fr: 'Vous parlez quelles langues ?', ipa: 'vu paʁ.le kɛl lɑ̃ɡ' }] },
        mcq('w02d05-p-e1', 'pronunciation', 'liaison', L('In vous avez, what sound links the two words?', 'Trong vous avez, âm nào nối hai từ?'), ['[s]', '[z]', 'none'], 1, L('Liaison: [vuzave].', 'Nối âm: [vuzave].'), { optionsVi: ['[s]', '[z]', 'không có'] }),
      ],
    },
    {
      id: 'w02d05-listen', type: 'listening', skill: 'listening', minutes: { 45: 8, 60: 10 }, outcomes: ['o-converse', 'o-langs'],
      title: L('Listening: a language-exchange meeting', 'Nghe: buổi gặp trao đổi ngôn ngữ'),
      steps: [
        { id: 'w02d05-l-d1', kind: 'dialogue', heading: L('Tandem — first meeting', 'Tandem — buổi gặp đầu tiên'), context: L('Linh meets Bastien, a French student who wants to learn Vietnamese.', 'Linh gặp Bastien, một sinh viên Pháp muốn học tiếng Việt.'), lines: [
          { sp: 'Bastien', fr: 'Salut ! Tu es Linh ? Moi, c’est Bastien.', en: 'Hi! Are you Linh? I’m Bastien.', vi: 'Chào! Bạn là Linh à? Mình là Bastien.' },
          { sp: 'Linh', fr: 'Oui, enchantée ! Tu fais quoi dans la vie, Bastien ?', en: 'Yes, nice to meet you! What do you do, Bastien?', vi: 'Ừ, rất vui được gặp bạn! Bastien làm nghề gì?' },
          { sp: 'Bastien', fr: 'Je suis étudiant en architecture. J’ai vingt-deux ans. Et toi ?', en: 'I’m an architecture student. I’m twenty-two. And you?', vi: 'Mình là sinh viên kiến trúc. Mình hai mươi hai tuổi. Còn bạn?' },
          { sp: 'Linh', fr: 'Je suis étudiante aussi, en informatique. Tu parles quelles langues ?', en: 'I’m a student too, in computer science. Which languages do you speak?', vi: 'Mình cũng là sinh viên, ngành công nghệ thông tin. Bạn nói những thứ tiếng nào?' },
          { sp: 'Bastien', fr: 'Français, anglais couramment, et un peu vietnamien. Ma grand-mère est vietnamienne !', en: 'French, fluent English, and a little Vietnamese. My grandmother is Vietnamese!', vi: 'Tiếng Pháp, tiếng Anh trôi chảy, và một chút tiếng Việt. Bà mình là người Việt!' },
          { sp: 'Linh', fr: 'Vraiment ? C’est intéressant !', en: 'Really? That’s interesting!', vi: 'Thật à? Thú vị quá!' }],
          glossary: [['en architecture / en informatique', L('in architecture / in computer science (subject of study)', 'ngành kiến trúc / ngành công nghệ thông tin')], ['la grand-mère', L('the grandmother', 'bà')]] },
        mcq('w02d05-l-q1', 'listening', 'professions', L('What does Bastien study?', 'Bastien học ngành gì?'), ['Computer science', 'Architecture', 'Medicine'], 1, L('Je suis étudiant en architecture.', 'Je suis étudiant en architecture.'), { optionsVi: ['Công nghệ thông tin', 'Kiến trúc', 'Y khoa'] }),
        mcq('w02d05-l-q2', 'listening', 'age', L('How old is Bastien?', 'Bastien bao nhiêu tuổi?'), ['22', '32', '20'], 0, L('J’ai vingt-deux ans.', 'J’ai vingt-deux ans.')),
        mcq('w02d05-l-q3', 'listening', 'languages', L('Why does Bastien speak a little Vietnamese?', 'Tại sao Bastien nói được một chút tiếng Việt?'), ['He lives in Vietnam', 'His grandmother is Vietnamese', 'He studies it at university'], 1,
          L('Ma grand-mère est vietnamienne.', 'Ma grand-mère est vietnamienne.'), { optionsVi: ['Anh ấy sống ở Việt Nam', 'Bà của anh ấy là người Việt', 'Anh ấy học tiếng Việt ở đại học'] }),
        mcq('w02d05-l-q4', 'listening', 'questions-quel', L('How does Linh ask about languages?', 'Linh hỏi về ngôn ngữ thế nào?'), ['Quelle langue tu es ?', 'Tu parles quelles langues ?', 'Tu as quelles langues ?'], 1, L('Tu parles quelles langues ?', 'Tu parles quelles langues ?')),
        dictation('w02d05-l-dict1', 'Quelle est votre nationalité ?', L('Quelle with -le because nationalité is feminine.', 'Quelle có -le vì nationalité là giống cái.')),
      ],
    },
    {
      id: 'w02d05-speak', type: 'production', skill: 'speaking', minutes: { 45: 12, 60: 16 }, outcomes: ['o-converse', 'o-quel', 'o-langs'],
      title: L('Speaking: role-plays', 'Nói: đóng vai'),
      steps: [
        { id: 'w02d05-s1', kind: 'speak', skill: 'speaking',
          prompt: L('A language partner asks about your languages. Answer and say how well you speak each.', 'Một bạn trao đổi ngôn ngữ hỏi về các thứ tiếng bạn nói. Trả lời và nói bạn giỏi mỗi thứ tiếng đến đâu.'),
          question: 'Tu parles quelles langues ?', reference: 'Je parle vietnamien, anglais couramment et un peu français.' },
        { id: 'w02d05-s2', kind: 'speak', skill: 'speaking',
          prompt: L('At a job fair, a recruiter asks about your job or studies. Answer politely and ask back.', 'Ở hội chợ việc làm, nhà tuyển dụng hỏi về công việc hoặc việc học của bạn. Trả lời lịch sự và hỏi lại.'),
          question: 'Quelle est votre profession ?', reference: 'Je suis étudiante en informatique. Et vous, quelle est votre profession ?' },
        { id: 'w02d05-s3', kind: 'speak', skill: 'speaking',
          prompt: L('React to what your partner says, then ask their age (informal).', 'Phản hồi lời bạn mình nói, rồi hỏi tuổi họ (thân mật).'),
          question: 'Je parle cinq langues !', reference: 'Vraiment ? C’est intéressant ! Tu as quel âge ?' },
        { id: 'w02d05-s4', kind: 'speak', skill: 'speaking', optional45: true,
          prompt: L('You are filling in a welcome form for a new colleague. Ask three polite questions: nationality, job, phone number. (Outside a form, asking all this at once would feel abrupt.)', 'Bạn đang điền phiếu chào đón cho một đồng nghiệp mới. Hỏi ba câu lịch sự: quốc tịch, nghề nghiệp, số điện thoại. (Ngoài việc điền phiếu, hỏi dồn như vậy sẽ hơi đường đột.)'),
          question: 'Bonjour, je suis la nouvelle collègue.', reference: 'Enchanté ! Quelle est votre nationalité ? Quelle est votre profession ? Et quel est votre numéro de téléphone ?' },
      ],
    },
    {
      id: 'w02d05-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 5, 60: 7 }, outcomes: ['o-quel', 'o-converse'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        mcq('w02d05-c1', 'grammar', 'questions-quel', L('Which question is correct?', 'Câu hỏi nào đúng?'), ['Quel est votre adresse ?', 'Quelles est votre adresse ?', 'Quelle est votre adresse ?'], 2, L('adresse: feminine singular → quelle.', 'adresse: giống cái số ít → quelle.')),
        text('w02d05-c2', 'vocabulary', 'languages', L('Translate: “I speak a little French.”', 'Dịch: “Tôi nói được một chút tiếng Pháp.”'), ['Je parle un peu français.', 'Je parle un peu le français.'], L('Je parle un peu français.', 'Je parle un peu français.')),
        mcq('w02d05-c3', 'vocabulary', 'numbers', L('Review from day 4: quarante-six = ?', 'Ôn ngày 4: quarante-six = ?'), ['46', '36', '56'], 0, L('quarante (40) + six (6).', 'quarante (40) + six (6).')),
      ],
    },
  ],
};

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-11-29', by: 'Claude (AI acting as French teacher) + automated QA', notes: 'Cultural realism: rapid personal questions set in a form-filling context; continuity: tandem partner renamed Bastien.' };

require('./_culture')(day);
module.exports = day;
