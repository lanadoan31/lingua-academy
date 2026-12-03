// Week 7 · Day 5 — Speaking: getting to know someone; saying no politely. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-pasgrave', fr: 'Ce n’est pas grave.', pos: 'expression', ipa: 'sə nɛ pa ɡʁav', en: 'It doesn’t matter. / Never mind.', vi: 'Không sao đâu.',
    ex: { fr: '— Pardon, je suis en retard ! — Ce n’est pas grave.', en: '— Sorry, I’m late! — It doesn’t matter.', vi: '— Xin lỗi, mình đến muộn! — Không sao đâu.' }, note: L('Spoken: C’est pas grave.', 'Khẩu ngữ: C’est pas grave.') },
  { id: 'v-pasdeprobleme', fr: 'Pas de problème.', pos: 'expression', ipa: 'pa də pʁɔ.blɛm', en: 'No problem.', vi: 'Không vấn đề gì.',
    ex: { fr: '— Dimanche, c’est possible ? — Pas de problème !', en: '— Is Sunday possible? — No problem!', vi: '— Chủ nhật được không? — Không vấn đề gì!' }, note: null },
  { id: 'v-pasvraiment', fr: 'Pas vraiment.', pos: 'expression', ipa: 'pa vʁɛ.mɑ̃', en: 'Not really.', vi: 'Không hẳn.',
    ex: { fr: '— Tu aimes le football ? — Pas vraiment.', en: '— Do you like football? — Not really.', vi: '— Bạn thích bóng đá không? — Không hẳn.' }, note: L('Softer than Non or Pas du tout.', 'Nhẹ nhàng hơn Non hay Pas du tout.') },
  { id: 'v-passur', fr: 'Je ne suis pas sûr / sûre.', pos: 'expression', ipa: 'ʒə nə sɥi pa syʁ', en: 'I’m not sure.', vi: 'Tôi không chắc.',
    ex: { fr: 'Le cours est à 18 h ? Je ne suis pas sûre.', en: 'Is the class at 6 p.m.? I’m not sure.', vi: 'Lớp học lúc 18 giờ à? Tôi không chắc.' }, note: L('A woman writes sûre; it sounds the same.', 'Người nữ viết sûre; đọc giống nhau.') },
  { id: 'v-catedit', fr: 'Ça te dit ?', pos: 'expression', ipa: 'sa tə di', en: 'Do you fancy it? How about it? (informal)', vi: 'Bạn thấy sao? Có muốn không? (thân mật)',
    ex: { fr: 'Un café samedi, ça te dit ?', en: 'A coffee on Saturday, how about it?', vi: 'Cà phê thứ Bảy nhé, bạn thấy sao?' }, note: L('Polite: Ça vous dit ? Learn it as a set phrase.', 'Lịch sự: Ça vous dit ? Hãy học như một cụm cố định.') },
  { id: 'v-tantpis', fr: 'Tant pis.', pos: 'expression', ipa: 'tɑ̃ pi', en: 'Never mind. / Too bad.', vi: 'Thôi đành vậy.',
    ex: { fr: '— Le café est fermé. — Tant pis !', en: '— The café is closed. — Too bad!', vi: '— Quán cà phê đóng cửa rồi. — Thôi đành vậy!' }, note: null },
  { id: 'v-volontiers', fr: 'volontiers', pos: 'adverb', ipa: 'vɔ.lɔ̃.tje', en: 'gladly, with pleasure', vi: 'sẵn lòng',
    ex: { fr: '— Un thé ? — Volontiers, merci !', en: '— Some tea? — Yes please, thank you!', vi: '— Một tách trà nhé? — Rất sẵn lòng, cảm ơn!' }, note: L('A warm yes, a little formal. Like Avec plaisir.', 'Một lời đồng ý ấm áp, hơi trang trọng. Giống Avec plaisir.') },
  { id: 'v-bienvenue', fr: 'Bienvenue !', pos: 'expression', ipa: 'bjɛ̃v.ny', en: 'Welcome!', vi: 'Chào mừng!',
    ex: { fr: 'Bienvenue à Lyon !', en: 'Welcome to Lyon!', vi: 'Chào mừng đến Lyon!' }, note: null },
];

const day = {
  ...meta(7, 5, 'a1', L('Getting to know someone: questions and polite no’s', 'Làm quen: câu hỏi và cách từ chối lịch sự')),
  prerequisites: ['fr-a1-w07-d04'],
  outcomes: [
    { id: 'o-short-answers', ...L('Answer with short phrases: pas vraiment, pas encore, pas du tout, moi non plus.', 'Trả lời bằng cụm ngắn: pas vraiment, pas encore, pas du tout, moi non plus.') },
    { id: 'o-polite-no', ...L('Say no politely, give a reason and suggest something else.', 'Từ chối lịch sự, nêu lý do và đề nghị việc khác.') },
    { id: 'o-ask-follow', ...L('Keep a conversation going with follow-up questions.', 'Duy trì cuộc trò chuyện bằng câu hỏi tiếp nối.') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w07d05-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 6, 60: 8 }, outcomes: ['o-short-answers', 'o-polite-no'],
      title: L('New words: reacting in conversation', 'Từ mới: phản hồi khi trò chuyện'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w07d05-v-match', 'vocabulary', 'negation', L('Match each phrase with its meaning.', 'Nối mỗi cụm từ với nghĩa của nó.'),
          [['Ce n’est pas grave.', L('It doesn’t matter.', 'Không sao đâu.')], ['Pas vraiment.', L('Not really.', 'Không hẳn.')], ['Tant pis.', L('Too bad.', 'Thôi đành vậy.')],
           ['Volontiers !', L('Gladly!', 'Sẵn lòng!')], ['Bienvenue !', L('Welcome!', 'Chào mừng!')], ['Ça te dit ?', L('How about it?', 'Bạn thấy sao?')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w07d05-v-e1', 'vocabulary', 'negation', L('Your friend apologises: “Pardon, je suis en retard !” You say:', 'Bạn của bạn xin lỗi: “Pardon, je suis en retard !” Bạn nói:'), ['Volontiers !', 'Ce n’est pas grave.', 'Bienvenue !'], 1, L('Ce n’est pas grave — it doesn’t matter.', 'Ce n’est pas grave — không sao đâu.')),
      ],
    },
    {
      id: 'w07d05-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 9, 60: 12 }, outcomes: ['o-short-answers', 'o-polite-no', 'o-ask-follow'],
      title: L('Grammar: short answers and saying no politely', 'Ngữ pháp: câu trả lời ngắn và từ chối lịch sự'),
      grammarTopic: { id: 'g-interaction-negation', level: 'a1', title: L('Short negative answers; refusing politely; follow-up questions', 'Câu trả lời phủ định ngắn; từ chối lịch sự; câu hỏi tiếp nối') },
      steps: [
        info('w07d05-g-i1', L('Short answers', 'Câu trả lời ngắn'), [
          { t: 'objective', text: L('By the end of this lesson you can chat with a new person and say no without being rude.', 'Cuối bài, bạn có thể trò chuyện với người mới quen và từ chối mà không bất lịch sự.') },
          { t: 'patterns', rows: [
            ['Tu aimes le sport ? — Pas vraiment.', L('soft no', 'từ chối nhẹ nhàng'), L('Not really.', 'Không hẳn.')],
            ['Tu travailles ? — Pas encore.', L('not yet', 'chưa'), L('Not yet.', 'Chưa.')],
            ['Tu aimes le jazz ? — Pas du tout !', L('strong no', 'phủ định mạnh'), L('Not at all!', 'Chẳng chút nào!')],
            ['Je ne fume pas. — Moi non plus.', L('agreeing with a negative', 'đồng ý với câu phủ định'), L('Me neither.', 'Tôi cũng không.')]] },
        ]),
        info('w07d05-g-i2', L('Saying no politely', 'Từ chối lịch sự'), [
          { t: 'p', text: L('A polite no has three parts: an apology, a reason with ne… pas, and another suggestion.', 'Một lời từ chối lịch sự gồm ba phần: lời xin lỗi, lý do với ne… pas, và một đề nghị khác.') },
          { t: 'examples', rows: [
            ['Désolé(e), je ne suis pas libre samedi. Dimanche, ça te dit ?', L('Sorry, I’m not free on Saturday. How about Sunday?', 'Xin lỗi, thứ Bảy mình không rảnh. Chủ nhật thì sao?')],
            ['Merci, mais je n’aime pas beaucoup le jazz. On regarde un film ?', L('Thanks, but I don’t really like jazz. Shall we watch a film?', 'Cảm ơn, nhưng mình không thích jazz lắm. Mình xem phim nhé?')],
            ['Je suis désolé, je n’ai pas le temps aujourd’hui.', L('I’m sorry, I don’t have time today.', 'Tôi xin lỗi, hôm nay tôi không có thời gian.')]] },
          { t: 'tip', text: L('Keep the conversation going with a question: Et toi ? Tu es d’où ? Pourquoi ? Qu’est-ce que tu aimes ?', 'Duy trì cuộc trò chuyện bằng một câu hỏi: Et toi ? Tu es d’où ? Pourquoi ? Qu’est-ce que tu aimes ?') },
          { t: 'mistakes', rows: [
            ['Non.', 'Non, pas vraiment. / Désolé, je ne suis pas libre.', L('A bare non can sound rude; add a little more.', 'Chỉ nói non có thể nghe bất lịch sự; hãy nói thêm một chút.')],
            ['— Je n’aime pas le café. — Moi aussi.', '— Je n’aime pas le café. — Moi non plus.', L('After a negative: moi non plus.', 'Sau câu phủ định: moi non plus.')]] },
        ]),
        mcq('w07d05-g-e1', 'grammar', 'negation', L('“Tu travailles ?” You are still looking for a job. You answer:', '“Tu travailles ?” Bạn vẫn đang tìm việc. Bạn trả lời:'), ['Pas du tout !', 'Pas encore.', 'Moi non plus.'], 1, L('Pas encore — not yet.', 'Pas encore — chưa.')),
        mcq('w07d05-g-e2', 'grammar', 'negation', L('“Je ne parle pas allemand.” You don’t either. You answer:', '“Je ne parle pas allemand.” Bạn cũng vậy. Bạn trả lời:'), ['Moi aussi.', 'Si.', 'Moi non plus.'], 2, L('Agreeing with a negative: moi non plus.', 'Đồng ý với câu phủ định: moi non plus.')),
        mcq('w07d05-g-e3', 'grammar', 'negation', L('Which refusal is the most polite?', 'Lời từ chối nào lịch sự nhất?'), ['Désolée, je ne suis pas libre samedi. Dimanche, ça te dit ?', 'Non.', 'Samedi ? Pas question.'], 0, L('Apology + reason + new suggestion.', 'Xin lỗi + lý do + đề nghị mới.')),
        text('w07d05-g-e4', 'grammar', 'negation', L('Translate: “Sorry, I’m not free this evening.” (a man speaking)', 'Dịch: “Xin lỗi, tối nay tôi không rảnh.” (người nói là nam)'), ['Désolé, je ne suis pas libre ce soir.', 'Désolé, ce soir, je ne suis pas libre.', 'Pardon, je ne suis pas libre ce soir.', 'Pardon, ce soir, je ne suis pas libre.', 'Je suis désolé, je ne suis pas libre ce soir.', 'Je suis désolé, ce soir, je ne suis pas libre.'], L('Désolé, je ne suis pas libre ce soir.', 'Désolé, je ne suis pas libre ce soir.')),
        text('w07d05-g-e5', 'grammar', 'negation', L('Complete the reply: “Le café est fermé !” — “___ !” (Too bad!)', 'Hoàn thành câu đáp: “Le café est fermé !” — “___ !” (Thôi đành vậy!)'), ['Tant pis'], L('Tant pis !', 'Tant pis !'), { frame: '___ !' }),
        order('w07d05-g-e6', 'grammar', 'negation', L('Put the words in order: “I don’t have time today.”', 'Sắp xếp các từ: “Hôm nay tôi không có thời gian.”'),
          ['Je', 'n’ai', 'pas', 'le', 'temps', 'aujourd’hui'], L('Je n’ai pas le temps aujourd’hui.', 'Je n’ai pas le temps aujourd’hui.'), ['temps', 'aujourd’hui', 'pas', 'Je', 'le', 'n’ai'], { alts: [['Aujourd’hui', 'je', 'n’ai', 'pas', 'le', 'temps']] }),
        mcq('w07d05-g-e7', 'grammar', 'question-words', L('A new classmate says “Je suis de Madrid.” A good follow-up question:', 'Một bạn cùng lớp mới nói “Je suis de Madrid.” Một câu hỏi tiếp nối hay:'), ['Tu habites à Lyon depuis quand ?', 'Quelle heure est-il ?', 'Ça coûte combien ?'], 0, L('A question about them keeps the conversation going. (depuis quand = since when)', 'Một câu hỏi về họ giúp duy trì cuộc trò chuyện. (depuis quand = từ khi nào)')),
      ],
    },
    {
      id: 'w07d05-listen', type: 'listening', skill: 'listening', minutes: { 45: 9, 60: 12 }, outcomes: ['o-short-answers', 'o-polite-no'],
      title: L('Listening: at the language café', 'Nghe: ở quán cà phê ngôn ngữ'),
      steps: [
        { id: 'w07d05-l-d1', kind: 'dialogue', heading: L('A first time', 'Lần đầu tiên'), context: L('At the Tuesday language café, Chloé meets John.', 'Ở buổi cà phê ngôn ngữ tối thứ Ba, Chloé gặp John.'), lines: [
          { sp: 'Chloé', fr: 'Bonsoir ! C’est ta première fois ici ?', en: 'Good evening! Is it your first time here?', vi: 'Chào buổi tối! Đây là lần đầu bạn đến à?' },
          { sp: 'John', fr: 'Oui. Je ne parle pas très bien français…', en: 'Yes. I don’t speak French very well…', vi: 'Ừ. Mình nói tiếng Pháp chưa giỏi lắm…' },
          { sp: 'Chloé', fr: 'Ce n’est pas grave ! Bienvenue ! Tu es anglais ?', en: 'It doesn’t matter! Welcome! Are you English?', vi: 'Không sao đâu! Chào mừng bạn! Bạn là người Anh à?' },
          { sp: 'John', fr: 'Non, je ne suis pas anglais, je suis américain, de Boston. Je cherche du travail à Lyon.', en: 'No, I’m not English, I’m American, from Boston. I’m looking for work in Lyon.', vi: 'Không, mình không phải người Anh, mình là người Mỹ, ở Boston. Mình đang tìm việc ở Lyon.' },
          { sp: 'Chloé', fr: 'Moi, je cherche un partenaire pour parler anglais. Un café le samedi, une heure en français, une heure en anglais… ça te dit ?', en: 'I’m looking for a partner to speak English with. A coffee on Saturdays, an hour in French, an hour in English… how about it?', vi: 'Mình thì đang tìm bạn để luyện tiếng Anh. Cà phê vào thứ Bảy, một tiếng tiếng Pháp, một tiếng tiếng Anh… bạn thấy sao?' },
          { sp: 'John', fr: 'Volontiers ! Mais samedi, je ne suis pas libre. Dimanche ?', en: 'Gladly! But I’m not free on Saturday. Sunday?', vi: 'Rất sẵn lòng! Nhưng thứ Bảy mình không rảnh. Chủ nhật nhé?' },
          { sp: 'Chloé', fr: 'Pas de problème !', en: 'No problem!', vi: 'Không vấn đề gì!' }],
          glossary: [['ta première fois', L('your first time', 'lần đầu tiên của bạn')], ['du travail', L('work (a job)', 'việc làm')]] },
        mcq('w07d05-l-q1', 'listening', 'nationalities', L('Is John English?', 'John có phải người Anh không?'), ['Yes', 'No, he is American', 'No, he is French'], 1, L('je ne suis pas anglais, je suis américain.', 'je ne suis pas anglais, je suis américain.'), { optionsVi: ['Có', 'Không, anh ấy là người Mỹ', 'Không, anh ấy là người Pháp'] }),
        mcq('w07d05-l-q2', 'listening', 'negation', L('Does John have a job in Lyon?', 'John có việc làm ở Lyon không?'), ['Yes, in a café', 'Not yet: he is looking for work', 'Yes, he is a teacher'], 1, L('Je cherche du travail à Lyon.', 'Je cherche du travail à Lyon.'), { optionsVi: ['Có, ở một quán cà phê', 'Chưa: anh ấy đang tìm việc', 'Có, anh ấy là giáo viên'] }),
        mcq('w07d05-l-q3', 'listening', 'days', L('When will Chloé and John meet?', 'Chloé và John sẽ gặp nhau khi nào?'), ['On Saturday', 'On Tuesday', 'On Sunday'], 2, L('samedi, je ne suis pas libre. Dimanche ? — Pas de problème !', 'samedi, je ne suis pas libre. Dimanche ? — Pas de problème !'), { optionsVi: ['Thứ Bảy', 'Thứ Ba', 'Chủ nhật'] }),
        { id: 'w07d05-l-rep', kind: 'repeat', heading: L('Listen and repeat', 'Nghe và nhắc lại'), items: [
          { fr: 'Ce n’est pas grave.', ipa: 'sə nɛ pa ɡʁav' }, { fr: 'Pas vraiment.', ipa: 'pa vʁɛ.mɑ̃' },
          { fr: 'Désolée, je ne suis pas libre.', ipa: 'de.zɔ.le ʒə nə sɥi pa libʁ' }, { fr: 'Un café dimanche, ça te dit ?', ipa: 'ɛ̃ ka.fe di.mɑ̃ʃ sa tə di' }] },
        dictation('w07d05-l-dict1', 'Je ne suis pas libre samedi.', L('ne… pas around suis.', 'ne… pas bao quanh suis.')),
      ],
    },
    {
      id: 'w07d05-speak', type: 'production', skill: 'speaking', minutes: { 45: 14, 60: 18 }, outcomes: ['o-polite-no', 'o-ask-follow', 'o-short-answers'],
      title: L('Speaking: role-plays', 'Nói: đóng vai'),
      steps: [
        { id: 'w07d05-s1', kind: 'speak', skill: 'speaking', prompt: L('Someone guesses your nationality wrongly. Correct them politely and ask a question back.', 'Một người đoán sai quốc tịch của bạn. Sửa lại lịch sự và hỏi lại họ một câu.'),
          question: 'Tu es chinois ?', reference: 'Non, je ne suis pas chinois, je suis vietnamien. Et toi, tu es d’où ?' },
        { id: 'w07d05-s2', kind: 'speak', skill: 'speaking', prompt: L('A friend suggests a film tonight. You aren’t free: apologise, give a reason and suggest another day.', 'Một người bạn rủ xem phim tối nay. Bạn không rảnh: xin lỗi, nêu lý do và đề nghị ngày khác.'),
          question: 'On regarde un film ce soir ?', reference: 'Désolé, ce soir, je ne suis pas libre : je travaille. Demain soir, ça te dit ?' },
        { id: 'w07d05-s3', kind: 'speak', skill: 'speaking', prompt: L('A new student joins your class. Welcome them and ask three questions.', 'Một học viên mới vào lớp. Chào mừng và hỏi họ ba câu.'),
          question: 'Bonjour ! Je suis nouvelle dans la classe.', reference: 'Bienvenue ! Tu t’appelles comment ? Tu es d’où ? Pourquoi est-ce que tu étudies le français ?' },
        { id: 'w07d05-s4', kind: 'speak', skill: 'speaking', optional45: true, prompt: L('A friend asks if you like jazz. You don’t, really. Answer softly and say what you prefer.', 'Một người bạn hỏi bạn có thích nhạc jazz không. Bạn không thích lắm. Trả lời nhẹ nhàng và nói bạn thích gì hơn.'),
          question: 'Tu aimes le jazz ?', reference: 'Pas vraiment. J’aime bien la musique pop et j’adore la chanson française.' },
      ],
    },
    {
      id: 'w07d05-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 7, 60: 10 }, outcomes: ['o-short-answers'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        mcq('w07d05-c1', 'grammar', 'negation', L('“Tu aimes le football ?” You like it a little, not much. You say:', '“Tu aimes le football ?” Bạn thích một chút, không nhiều. Bạn nói:'), ['Pas vraiment.', 'Si !', 'Bienvenue !'], 0, L('Pas vraiment — not really.', 'Pas vraiment — không hẳn.')),
        text('w07d05-c2', 'grammar', 'negation', L('Translate: “No problem!”', 'Dịch: “Không vấn đề gì!”'), ['Pas de problème !', 'Pas de problème'], L('Pas de problème !', 'Pas de problème !')),
        mcq('w07d05-c3', 'grammar', 'questions', L('Review from day 4: the formal question is…', 'Ôn ngày 4: câu hỏi trang trọng là…'), ['Tu es libre ?', 'Êtes-vous libre ?', 'T’es libre ?'], 1, L('Inversion with vous: Êtes-vous libre ?', 'Đảo ngữ với vous: Êtes-vous libre ?')),
      ],
    },
  ],
};

day.provenance.created = '2026-11-30';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-11-30', by: 'Claude (AI acting as French teacher) + automated QA', notes: "No language corrections. Checked: polite refusal pattern (apology + reason with ne… pas + suggestion), moi non plus after a negative, and that pouvoir / venir are not used in exercises." };

require('./_culture')(day);
module.exports = day;
