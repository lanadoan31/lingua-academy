// Week 30 · Day 2 — Listening and pronunciation: taking and passing on phone messages at the office. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-repondeur', fr: 'répondeur', pos: 'noun', gender: 'm', article: 'le', plural: 'répondeurs', ipa: 'ʁe.pɔ̃.dœʁ', en: 'voicemail, answering machine', vi: 'hộp thư thoại',
    ex: { fr: 'Laissez un message sur le répondeur.', en: 'Leave a message on the voicemail.', vi: 'Hãy để lại lời nhắn trong hộp thư thoại.' }, note: L('From répondre (week 13): the machine that answers.', 'Từ répondre (tuần 13): chiếc máy biết trả lời.') },
  { id: 'v-urgent', fr: 'urgent / urgente', pos: 'adjective', ipa: 'yʁ.ʒɑ̃', en: 'urgent', vi: 'khẩn cấp',
    ex: { fr: 'C’est urgent ? — Non, ça peut attendre demain.', en: 'Is it urgent? — No, it can wait until tomorrow.', vi: 'Khẩn cấp không? — Không, để mai cũng được.' }, note: L('Feminine urgente [yʁ.ʒɑ̃t].', 'Giống cái urgente [yʁ.ʒɑ̃t].') },
  { id: 'v-occupe', fr: 'occupé / occupée', pos: 'adjective', ipa: 'ɔ.ky.pe', en: 'busy; engaged (line)', vi: 'bận; máy bận',
    ex: { fr: 'Mme Petit est occupée : elle est en réunion.', en: 'Mme Petit is busy: she is in a meeting.', vi: 'Bà Petit đang bận: bà ấy đang họp.' }, note: L('Also for the phone line: ça sonne occupé.', 'Cũng dùng cho đường dây: ça sonne occupé (máy bận).') },
  { id: 'v-reunion', fr: 'réunion', pos: 'noun', gender: 'f', article: 'la', plural: 'réunions', ipa: 'ʁe.y.njɔ̃', en: 'meeting', vi: 'cuộc họp',
    ex: { fr: 'La réunion commence à neuf heures.', en: 'The meeting starts at nine.', vi: 'Cuộc họp bắt đầu lúc chín giờ.' }, note: L('être en réunion = to be in a meeting.', 'être en réunion = đang họp.') },
  { id: 'v-dossier', fr: 'dossier', pos: 'noun', gender: 'm', article: 'le', plural: 'dossiers', ipa: 'do.sje', en: 'file, dossier', vi: 'hồ sơ',
    ex: { fr: 'Le dossier Garnier est prêt.', en: 'The Garnier file is ready.', vi: 'Hồ sơ Garnier đã sẵn sàng.' }, note: null },
];

const day = {
  ...meta(30, 2, 'b1', L('The message-taker: phones at the office', 'Người ghi lời nhắn: điện thoại ở văn phòng')),
  prerequisites: ['fr-b1-w30-d01'],
  outcomes: [
    { id: 'o-hear-reported', ...L('Hear the difference between someone’s words and someone reporting them (je suis en retard / il dit qu’il est en retard).', 'Nghe ra sự khác nhau giữa lời nói trực tiếp và lời được tường thuật (je suis en retard / il dit qu’il est en retard).') },
    { id: 'o-take-messages', ...L('Take a phone message and pass it on accurately with dire que / demander si.', 'Ghi một lời nhắn điện thoại và truyền đạt lại chính xác với dire que / demander si.') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w30d02-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 5, 60: 7 }, outcomes: ['o-take-messages'],
      title: L('New words: the office phone', 'Từ mới: điện thoại văn phòng'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w30d02-v-match', 'vocabulary', 'reported-speech', L('Match each word with its meaning.', 'Nối mỗi từ với nghĩa của nó.'),
          [['le répondeur', L('the voicemail', 'hộp thư thoại')], ['urgent', L('urgent', 'khẩn cấp')],
           ['occupé', L('busy', 'bận')], ['la réunion', L('the meeting', 'cuộc họp')], ['le dossier', L('the file', 'hồ sơ')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w30d02-v-e1', 'vocabulary', 'reported-speech', L('Personne ne répond ? Laissez un message sur le…', 'Không ai bắt máy? Hãy để lại lời nhắn trong…'), ['dossier', 'répondeur', 'réunion'], 1, L('le répondeur — the patient machine.', 'le répondeur — chiếc máy kiên nhẫn.')),
      ],
    },
    {
      id: 'w30d02-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 8, 60: 10 }, outcomes: ['o-hear-reported'],
      title: L('Grammar: whose voice is it?', 'Ngữ pháp: giọng nói của ai?'),
      grammarTopic: { id: 'g-indirect-ear', level: 'b1', title: L('Hearing direct vs reported speech', 'Nghe lời trực tiếp và lời tường thuật') },
      steps: [
        info('w30d02-g-i1', L('Two signals for your ear', 'Hai tín hiệu cho đôi tai'), [
          { t: 'p', text: L('Direct words sound like the speaker: « Je suis en retard ! » (je, and often emotion). Reported words sound like the messenger: Il dit qu’il est en retard (il…que, flat and tidy). Listen for the frame — dit que, demande si, répond que — it always comes FIRST.', 'Lời trực tiếp mang giọng người nói: « Je suis en retard ! » (je, và thường có cảm xúc). Lời tường thuật mang giọng người đưa tin: Il dit qu’il est en retard (il…que, phẳng và gọn). Hãy nghe khung tường thuật — dit que, demande si, répond que — nó luôn đứng TRƯỚC.') },
          { t: 'tip', text: L('On the phone, the message-taker’s four questions: C’est de la part de qui ? (who is calling) · C’est urgent ? · Il faut rappeler ? · J’ai bien tout noté ? — note them, you will use them all week.', 'Khi nghe điện thoại, bốn câu hỏi của người ghi lời nhắn: C’est de la part de qui ? (ai gọi) · C’est urgent ? · Il faut rappeler ? · J’ai bien tout noté ? — ghi lại, bạn sẽ dùng cả tuần.') },
        ]),
        mcq('w30d02-g-e1', 'grammar', 'reported-speech', L('Quelle phrase vient du messager ?', 'Câu nào là của người đưa tin?'), ['« Je suis en réunion ! »', 'Elle dit qu’elle est en réunion.', '« Vous pouvez rappeler ? »'], 1, L('The que frame = reported.', 'Khung que = tường thuật.')),
        text('w30d02-g-e2', 'grammar', 'reported-speech', L('Complete: « Le dossier est prêt ? » → Il demande ___ le dossier est prêt.', 'Hoàn thành: « Le dossier est prêt ? » → Il demande ___ le dossier est prêt.'), ['si'], L('Yes/no → si.', 'Có/không → si.'), { frame: '« Le dossier est prêt ? » → Il demande ___ le dossier est prêt.' }),
        mcq('w30d02-g-e3', 'grammar', 'reported-speech', L('« Je rappelle à midi. » (M. Bernard) → Linh rapporte :', '« Je rappelle à midi. » (ông Bernard) → Linh truyền đạt:'), ['M. Bernard dit qu’il rappelle à midi.', 'M. Bernard dit que je rappelle à midi.', 'M. Bernard demande s’il rappelle à midi.'], 0, L('je → il, dire que for a statement.', 'je → il, dire que cho câu kể.')),
        mcq('w30d02-g-e4', 'grammar', 'reported-speech', L('Au téléphone, pour demander qui appelle :', 'Trên điện thoại, để hỏi ai đang gọi:'), ['C’est de la part de qui ?', 'C’est urgent ?', 'Vous êtes occupé ?'], 0, L('de la part de = on behalf of — tomorrow’s phrase, meet it today.', 'de la part de = thay mặt ai — cụm từ của ngày mai, gặp trước hôm nay.')),
      ],
    },
    {
      id: 'w30d02-listen', type: 'listening', skill: 'listening', minutes: { 45: 15, 60: 20 }, outcomes: ['o-hear-reported', 'o-take-messages'],
      title: L('Listening: three calls, one report', 'Nghe: ba cuộc gọi, một bản báo cáo'),
      steps: [
        mcq('w30d02-l-a1', 'listening', 'reported-speech', L('Listen. Direct words or a report?', 'Nghe. Lời trực tiếp hay tường thuật?'), ['Direct — the speaker himself', 'Reported — a messenger'], 0, L('je suis… : the speaker himself.', 'je suis…: chính người nói.'), { audio: 'Bonjour, c’est M. Bernard — je suis en retard, j’arrive à dix heures !', optionsVi: ['Trực tiếp — chính người nói', 'Tường thuật — người đưa tin'] }),
        mcq('w30d02-l-a2', 'listening', 'reported-speech', L('Listen. Direct words or a report?', 'Nghe. Lời trực tiếp hay tường thuật?'), ['Direct — the speaker herself', 'Reported — a messenger'], 1, L('elle dit que…: the messenger’s frame.', 'elle dit que…: khung của người đưa tin.'), { audio: 'La cliente dit que le dossier est urgent et demande si vous pouvez la rappeler.', optionsVi: ['Trực tiếp — chính người nói', 'Tường thuật — người đưa tin'] }),
        mcq('w30d02-l-a3', 'listening', 'reported-speech', L('Listen. What does he ask?', 'Nghe. Anh ấy hỏi gì?'), ['If the meeting is at nine', 'If the file is ready', 'If Mme Petit is there'], 1, L('il demande si le dossier est prêt.', 'il demande si le dossier est prêt.'), { audio: 'Il demande si le dossier Garnier est prêt pour la réunion.', optionsVi: ['Liệu cuộc họp có lúc chín giờ', 'Liệu hồ sơ đã sẵn sàng', 'Liệu bà Petit có ở đó'] }),
        { id: 'w30d02-l-d1', kind: 'dialogue', heading: L('Le mercredi matin de Linh', 'Sáng thứ tư của Linh'), context: L('Wednesday 19 May, at the office. Mme Petit is in a meeting — Linh answers the phone and takes notes.', 'Thứ tư, ngày 19 tháng năm, ở văn phòng. Bà Petit đang họp — Linh nghe điện thoại và ghi chú.'), lines: [
          { sp: 'Linh', fr: 'Bureau de Mme Petit, bonjour ! … Elle est en réunion ce matin. Je peux prendre un message ?', en: 'Mme Petit’s office, good morning! … She is in a meeting this morning. Can I take a message?', vi: 'Văn phòng bà Petit, xin chào! … Sáng nay bà ấy đang họp. Tôi ghi lời nhắn được không ạ?' },
          { sp: 'M. Bernard', fr: 'C’est M. Bernard. Dites-lui que j’arrive à dix heures, pas à neuf heures — mon train a trente minutes de retard. Ce n’est pas urgent, mais j’apporte le dossier Garnier.', en: 'This is M. Bernard. Tell her I’m arriving at ten, not nine — my train is thirty minutes late. It’s not urgent, but I’m bringing the Garnier file.', vi: 'Tôi là ông Bernard. Nhắn với bà ấy là tôi đến lúc mười giờ, không phải chín giờ — tàu của tôi trễ ba mươi phút. Không gấp, nhưng tôi mang theo hồ sơ Garnier.' },
          { sp: 'Linh', fr: 'C’est noté, monsieur : dix heures, avec le dossier. … (Deuxième appel.) Bureau de Mme Petit ? … Oui… oui… je lui demande et on vous rappelle avant midi. Merci !', en: 'Noted, sir: ten o’clock, with the file. … (Second call.) Mme Petit’s office? … Yes… yes… I’ll ask her and we’ll call you back before noon. Thank you!', vi: 'Ghi rồi ạ: mười giờ, kèm hồ sơ. … (Cuộc gọi thứ hai.) Văn phòng bà Petit? … Vâng… vâng… tôi sẽ hỏi bà ấy và chúng tôi gọi lại trước trưa. Cảm ơn ạ!' },
          { sp: 'Mme Petit', fr: '(Après la réunion.) Alors, Linh, le téléphone a chanté ?', en: '(After the meeting.) So, Linh, did the phone sing?', vi: '(Sau cuộc họp.) Sao rồi Linh, điện thoại có “hót” không?' },
          { sp: 'Linh', fr: 'Deux appels ! M. Bernard dit qu’il arrive à dix heures, pas à neuf — son train a du retard. Il dit que ce n’est pas urgent et qu’il apporte le dossier Garnier.', en: 'Two calls! M. Bernard says he’s arriving at ten, not nine — his train is late. He says it’s not urgent and that he’s bringing the Garnier file.', vi: 'Hai cuộc ạ! Ông Bernard nói ông ấy đến lúc mười giờ, không phải chín giờ — tàu bị trễ. Ông ấy nói không gấp và ông ấy mang theo hồ sơ Garnier.' },
          { sp: 'Linh', fr: 'Et une cliente, Mme Royer, demande si son dossier est prêt. Elle demande aussi si vous pouvez la rappeler avant midi. J’ai dit que oui !', en: 'And a client, Mme Royer, asks if her file is ready. She also asks if you can call her back before noon. I said yes!', vi: 'Và một khách hàng, bà Royer, hỏi liệu hồ sơ của bà ấy đã xong chưa. Bà ấy cũng hỏi liệu chị có thể gọi lại trước trưa không. Em đã nói là có!' },
          { sp: 'Mme Petit', fr: 'Rapport parfait — exact, complet, mot à mot ou presque. Linh, vous êtes la meilleure messagère du bureau !', en: 'A perfect report — accurate, complete, word for word or almost. Linh, you are the best messenger in the office!', vi: 'Báo cáo hoàn hảo — chính xác, đầy đủ, gần như từng từ một. Linh, em là người đưa tin giỏi nhất văn phòng!' }],
          glossary: [['prendre un message', L('to take a message', 'ghi lời nhắn')], ['l’appel', L('the (phone) call (week 24)', 'cuộc gọi (tuần 24)')], ['le messager / la messagère', L('the messenger', 'người đưa tin')]] },
        mcq('w30d02-l-q1', 'listening', 'reported-speech', L('Why will M. Bernard arrive at ten?', 'Vì sao ông Bernard sẽ đến lúc mười giờ?'), ['His train is thirty minutes late', 'His meeting ran long', 'He forgot the file'], 0, L('mon train a trente minutes de retard.', 'mon train a trente minutes de retard.'), { optionsVi: ['Tàu của ông ấy trễ ba mươi phút', 'Cuộc họp kéo dài', 'Ông ấy quên hồ sơ'] }),
        mcq('w30d02-l-q2', 'listening', 'reported-speech', L('How does Linh report it?', 'Linh truyền đạt thế nào?'), ['« J’arrive à dix heures »', 'Il dit qu’il arrive à dix heures', 'Il demande s’il arrive à dix heures'], 1, L('The messenger’s frame: il dit que.', 'Khung của người đưa tin: il dit que.')),
        mcq('w30d02-l-q3', 'listening', 'reported-speech', L('What does Mme Royer ask?', 'Bà Royer hỏi gì?'), ['If her file is ready, and for a call back before noon', 'If the meeting is over', 'If Linh is new'], 0, L('elle demande si son dossier est prêt… si vous pouvez la rappeler.', 'elle demande si son dossier est prêt… si vous pouvez la rappeler.'), { optionsVi: ['Hồ sơ xong chưa, và xin gọi lại trước trưa', 'Cuộc họp xong chưa', 'Linh có phải người mới không'] }),
        mcq('w30d02-l-q4', 'listening', 'reported-speech', L('Why is Mme Petit pleased?', 'Vì sao bà Petit hài lòng?'), ['The report was accurate and complete', 'There were no calls', 'The train was on time'], 0, L('exact, complet, mot à mot ou presque.', 'exact, complet, mot à mot ou presque.'), { optionsVi: ['Bản báo cáo chính xác và đầy đủ', 'Không có cuộc gọi nào', 'Tàu đến đúng giờ'] }),
        dictation('w30d02-l-dict1', 'Il dit qu’il arrive à dix heures et que ce n’est pas urgent.', L('Two que in one report — welcome to B1.', 'Hai que trong một câu tường thuật — chào mừng đến B1.')),
      ],
    },
    {
      id: 'w30d02-pron', type: 'pronunciation', skill: 'pronunciation', minutes: { 45: 7, 60: 9 }, outcomes: ['o-hear-reported'],
      title: L('Pronunciation: qu’il, qu’elle, s’il at speed', 'Phát âm: qu’il, qu’elle, s’il ở tốc độ thật'),
      steps: [
        info('w30d02-p-i1', L('The fast little frames', 'Những khung nhỏ tốc độ cao'), [
          { t: 'p', text: L('In fast speech, the frames shrink: il dit qu’il [kil], elle dit qu’elle [kɛl], il demande s’il [sil]. You met [kil] and [kɛl] with the relatives in week 23 — the same sounds now open reported speech. Drill: dit qu’il vient · demande s’il vient · dit qu’elle dort · demande si elle dort.', 'Trong lời nói nhanh, các khung co lại: il dit qu’il [kil], elle dit qu’elle [kɛl], il demande s’il [sil]. Bạn đã gặp [kil] và [kɛl] với đại từ quan hệ ở tuần 23 — giờ chính các âm đó mở đầu câu gián tiếp. Luyện: dit qu’il vient · demande s’il vient · dit qu’elle dort · demande si elle dort.') },
        ]),
        mcq('w30d02-p-e1', 'pronunciation', 'reported-speech', L('Listen. que or si?', 'Nghe. que hay si?'), ['Il dit qu’il vient.', 'Il demande s’il vient.'], 1, L('[sil]: demande s’il.', '[sil]: demande s’il.'), { audio: 'Il demande s’il vient ce soir.' }),
        mcq('w30d02-p-e2', 'pronunciation', 'reported-speech', L('Listen. qu’il or qu’elle?', 'Nghe. qu’il hay qu’elle?'), ['Elle dit qu’il est prêt.', 'Elle dit qu’elle est prête.'], 1, L('[kɛl]… prête: the feminine pair.', '[kɛl]… prête: cặp giống cái.'), { audio: 'Elle dit qu’elle est prête.' }),
        mcq('w30d02-p-e3', 'pronunciation', 'reported-speech', L('Listen. Statement or question inside?', 'Nghe. Bên trong là câu kể hay câu hỏi?'), ['A reported statement (que)', 'A reported question (si)'], 0, L('dit que — a statement travels.', 'dit que — một câu kể đang du hành.'), { audio: 'La marchande dit que les cerises arrivent samedi.', optionsVi: ['Câu kể được tường thuật (que)', 'Câu hỏi được tường thuật (si)'] }),
        dictation('w30d02-p-dict1', 'Elle demande si vous pouvez la rappeler avant midi.', L('The message-taker’s classic.', 'Câu kinh điển của người ghi lời nhắn.')),
      ],
    },
    {
      id: 'w30d02-produce', type: 'production', skill: 'speaking', minutes: { 45: 5, 60: 7 }, outcomes: ['o-take-messages'],
      title: L('Speaking: your first message relay', 'Nói: lần chuyển lời nhắn đầu tiên'),
      steps: [
        { id: 'w30d02-s1', kind: 'speak', skill: 'speaking',
          prompt: L('A voicemail says: « C’est Nora. Je suis malade, je ne viens pas ce soir. Le film est bon ? » Relay it aloud to a friend: elle dit que…, elle demande si…', 'Hộp thư thoại: « C’est Nora. Je suis malade, je ne viens pas ce soir. Le film est bon ? » Hãy truyền đạt to cho một người bạn: elle dit que…, elle demande si…'),
          question: 'C’était qui, au téléphone ?', reference: 'C’était Nora. Elle dit qu’elle est malade et qu’elle ne vient pas ce soir. Et elle demande si le film est bon — je crois qu’elle est triste de rester chez elle !' },
      ],
    },
    {
      id: 'w30d02-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 5, 60: 7 }, outcomes: ['o-take-messages'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        mcq('w30d02-c1', 'vocabulary', 'reported-speech', L('Mme Petit ne peut pas répondre : elle est en…', 'Bà Petit không nghe máy được: bà ấy đang…'), ['réunion', 'rumeur', 'saison'], 0, L('en réunion = in a meeting.', 'en réunion = đang họp.')),
        text('w30d02-c2', 'grammar', 'reported-speech', L('Complete: Elle demande si vous pouvez la ___ avant midi.', 'Hoàn thành: Elle demande si vous pouvez la ___ avant midi.'), ['rappeler'], L('rappeler = to call back.', 'rappeler = gọi lại.'), { frame: 'Elle demande si vous pouvez la ___ avant midi.' }),
        mcq('w30d02-c3', 'grammar', 'exams', L('Review from week 29: Les résultats ? On n’… parle plus le soir !', 'Ôn tuần 29: Les résultats ? On n’… parle plus le soir !'), ['y', 'en', 'les'], 1, L('parler de → en (Karim’s rule).', 'parler de → en (luật của Karim).')),
      ],
    },
  ],
};

day.provenance.created = '2026-12-01';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-12-01', by: 'Claude (AI acting as French teacher) + automated QA', notes: "rappeler proposed as new but taught in week 12 — vocabcheck caught it; the entry was removed and the word recycled as known. Mme Royer (one-scene caller) added to the allow list. Ear items contrast the speaker's je with the messenger's frame, never intonation. Linh's message-taking matches her internship canon (Mme Petit's office, Thomas's floor)." };

require('./_culture')(day);
module.exports = day;
