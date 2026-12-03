// Week 34 · Day 2 — Listening and pronunciation: hearing register; the interview at the office. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-entretien', fr: 'entretien', pos: 'noun', gender: 'm', article: 'l’', plural: 'entretiens', ipa: 'ɑ̃.tʁə.tjɛ̃', en: 'interview (for a job); formal talk', vi: 'cuộc phỏng vấn; buổi trao đổi',
    ex: { fr: 'Ce matin, Mme Petit a un entretien avec une candidate.', en: 'This morning, Mme Petit has an interview with a candidate.', vi: 'Sáng nay, bà Petit có một cuộc phỏng vấn với một ứng viên.' }, note: null },
  { id: 'v-conge', fr: 'congé', pos: 'noun', gender: 'm', article: 'le', plural: 'congés', ipa: 'kɔ̃.ʒe', en: 'leave, time off', vi: 'kỳ nghỉ phép',
    ex: { fr: 'Linh voudrait un congé en juillet pour aller à Hanoï.', en: 'Linh would like leave in July to go to Hanoi.', vi: 'Linh muốn xin nghỉ phép tháng bảy để về Hà Nội.' }, note: L('un jour de congé = a day off; les congés d’été = the summer holidays (work).', 'un jour de congé = một ngày nghỉ; les congés d’été = kỳ nghỉ hè (của người đi làm).') },
  { id: 'v-offre', fr: 'offre', pos: 'noun', gender: 'f', article: 'l’', plural: 'offres', ipa: 'ɔfʁ', en: 'offer', vi: 'lời đề nghị, tin tuyển dụng',
    ex: { fr: 'L’offre d’emploi demande deux langues — le français et l’anglais.', en: 'The job offer asks for two languages — French and English.', vi: 'Tin tuyển dụng yêu cầu hai ngôn ngữ — tiếng Pháp và tiếng Anh.' }, note: L('The noun of offrir (week 21).', 'Danh từ của offrir (tuần 21).') },
  { id: 'v-embaucher', fr: 'embaucher', pos: 'verb', ipa: 'ɑ̃.bo.ʃe', en: 'to hire', vi: 'tuyển dụng',
    ex: { fr: 'Le bureau embauche une stagiaire pour l’été.', en: 'The office is hiring an intern for the summer.', vi: 'Văn phòng tuyển một thực tập sinh cho mùa hè.' }, note: null },
  { id: 'v-poste-emploi', fr: 'poste', pos: 'noun', gender: 'm', article: 'le', plural: 'postes', ipa: 'pɔst', en: 'position, post (job)', vi: 'vị trí (công việc)',
    ex: { fr: 'LE poste est un travail ; LA poste vend des timbres (semaine 9) !', en: 'LE poste is a job; LA poste sells stamps (week 9)!', vi: 'LE poste là một công việc; còn LA poste thì bán tem (tuần 9)!' }, note: L('Gender twins: le poste (job) vs la poste (post office).', 'Cặp sinh đôi khác giống: le poste (công việc) và la poste (bưu điện).') },
];

const day = {
  ...meta(34, 2, 'b1', L('Hearing the outfit: tu or vous?', 'Nghe ra bộ trang phục: tu hay vous?')),
  prerequisites: ['fr-b1-w34-d01'],
  outcomes: [
    { id: 'o-hear-register', ...L('Hear in two seconds whether speech is formal or informal: tu/vous forms, salut/bonjour, word choice.', 'Nghe trong hai giây xem lời nói trang trọng hay thân mật: dạng tu/vous, salut/bonjour, cách chọn từ.') },
    { id: 'o-vous-liaisons', ...L('Pronounce the formal liaisons cleanly: vous êtes [vu.zɛt], vous avez [vu.za.ve], vous attendez.', 'Phát âm sạch các âm nối trang trọng: vous êtes [vu.zɛt], vous avez [vu.za.ve], vous attendez.') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w34d02-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 5, 60: 7 }, outcomes: ['o-hear-register'],
      title: L('New words: hiring season', 'Từ mới: mùa tuyển dụng'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w34d02-v-match', 'vocabulary', 'work', L('Match each word with its meaning.', 'Nối mỗi từ với nghĩa của nó.'),
          [['l’entretien', L('the job interview', 'cuộc phỏng vấn')], ['le congé', L('leave, time off', 'kỳ nghỉ phép')], ['l’offre', L('the offer', 'lời đề nghị')],
           ['embaucher', L('to hire', 'tuyển dụng')], ['le poste', L('the position', 'vị trí công việc')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w34d02-v-e1', 'vocabulary', 'work', L('Avant d’embaucher quelqu’un, une entreprise organise…', 'Trước khi tuyển ai đó, công ty tổ chức…'), ['un congé', 'un entretien', 'une fête'], 1, L('un entretien — the formal conversation.', 'un entretien — cuộc trò chuyện trang trọng.')),
        mcq('w34d02-v-e2', 'vocabulary', 'work', L('« Je cherche un travail » — je lis les … d’emploi.', '« Tôi tìm việc » — tôi đọc các … việc làm.'), ['offres', 'postes', 'congés'], 0, L('les offres d’emploi — the job ads.', 'les offres d’emploi — tin tuyển dụng.')),
      ],
    },
    {
      id: 'w34d02-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 8, 60: 10 }, outcomes: ['o-hear-register'],
      title: L('Grammar for the ear: the register signals', 'Ngữ pháp cho đôi tai: tín hiệu mức trang trọng'),
      grammarTopic: { id: 'g-hear-register', level: 'b1', title: L('Hearing formal vs informal French', 'Nghe tiếng Pháp trang trọng và thân mật') },
      steps: [
        info('w34d02-g-i1', L('Three signals in the first two seconds', 'Ba tín hiệu trong hai giây đầu'), [
          { t: 'table', head: [L('Signal', 'Tín hiệu'), L('Informal', 'Thân mật'), L('Formal', 'Trang trọng')], rows: [
            [L('the greeting', 'lời chào'), 'Salut ! Coucou !', 'Bonjour madame / monsieur.'],
            [L('the pronoun and its verb', 'đại từ và động từ của nó'), 'tu peux, tu es, t’as*', 'vous pouvez, vous êtes'],
            [L('the words', 'từ ngữ'), 'le boulot, un truc, super', 'le travail, une chose, très bien']] },
          { t: 'tip', text: L('*In fast informal speech, tu as often becomes t’as [ta] and tu es becomes t’es [tɛ] — hear it, understand it, but don’t write it in the exam. Formal French keeps every syllable: vous êtes [vu.zɛt], with its liaison z.', '*Trong lời nói thân mật nhanh, tu as thường thành t’as [ta] và tu es thành t’es [tɛ] — hãy nghe và hiểu, nhưng đừng viết vậy trong bài thi. Tiếng Pháp trang trọng giữ đủ mọi âm tiết: vous êtes [vu.zɛt], với âm nối z.') },
        ]),
        mcq('w34d02-g-e1', 'grammar', 'register', L('« T’as cinq minutes ? » — this is…', '« T’as cinq minutes ? » — đây là…'), ['formal', 'fast informal speech for tu as', 'a mistake, never said'], 1, L('t’as [ta] — heard everywhere between friends, written nowhere formal.', 't’as [ta] — nghe khắp nơi giữa bạn bè, không viết ở chỗ trang trọng.'), { optionsVi: ['trang trọng', 'lời nói thân mật nhanh của tu as', 'một lỗi sai, không ai nói vậy'] }),
        mcq('w34d02-g-e2', 'grammar', 'register', L('Which opening fits a job interview?', 'Lời mở đầu nào hợp với cuộc phỏng vấn?'), ['Coucou ! C’est moi !', 'Salut, ça roule ?', 'Bonjour madame, merci pour votre temps.'], 2, L('Formal greeting + vous + a full sentence.', 'Lời chào trang trọng + vous + một câu đầy đủ.')),
        text('w34d02-g-e3', 'grammar', 'register', L('Formal twin: « T’es libre demain ? » → « Est-ce que vous ___ libre demain ? »', 'Cặp trang trọng: « T’es libre demain ? » → « Est-ce que vous ___ libre demain ? »'), ['êtes'], L('vous êtes [vu.zɛt] — the liaison z is part of the outfit.', 'vous êtes [vu.zɛt] — âm nối z là một phần của bộ trang phục.'), { frame: 'Est-ce que vous ___ libre demain ?' }),
        mcq('w34d02-g-e4', 'grammar', 'register', L('In « vous attendez », the liaison sounds like…', 'Trong « vous attendez », âm nối nghe như…'), ['[vu.a.tɑ̃.de]', '[vu.za.tɑ̃.de]', '[vus.a.tɑ̃.de]'], 1, L('vous + vowel → [z] liaison.', 'vous + nguyên âm → âm nối [z].')),
      ],
    },
    {
      id: 'w34d02-listen', type: 'listening', skill: 'listening', minutes: { 45: 15, 60: 20 }, outcomes: ['o-hear-register'],
      title: L('Listening: the interview next door', 'Nghe: cuộc phỏng vấn ở phòng bên'),
      steps: [
        mcq('w34d02-l-a1', 'listening', 'register', L('Listen. Formal or informal?', 'Nghe. Trang trọng hay thân mật?'), ['Formal', 'Informal'], 0, L('Bonjour madame + vous: the formal outfit.', 'Bonjour madame + vous: bộ trang phục trang trọng.'), { audio: 'Bonjour madame, est-ce que vous avez un moment pour moi ?', optionsVi: ['Trang trọng', 'Thân mật'] }),
        mcq('w34d02-l-a2', 'listening', 'register', L('Listen. Formal or informal?', 'Nghe. Trang trọng hay thân mật?'), ['Formal', 'Informal'], 1, L('Salut + tu + boulot: jeans.', 'Salut + tu + boulot: quần jean.'), { audio: 'Salut ! Alors, ce nouveau boulot, ça va ?', optionsVi: ['Trang trọng', 'Thân mật'] }),
        mcq('w34d02-l-a3', 'listening', 'register', L('Listen. Which form do you hear?', 'Nghe. Bạn nghe thấy dạng nào?'), ['tu es', 't’es', 'vous êtes'], 2, L('[vu.zɛt] — the z liaison gives it away.', '[vu.zɛt] — âm nối z tiết lộ tất cả.'), { audio: 'Vous êtes la candidate pour le poste d’été ?' }),
        { id: 'w34d02-l-d1', kind: 'dialogue', heading: L('L’entretien du mardi matin', 'Cuộc phỏng vấn sáng thứ ba'), context: L('Tuesday 15 June, at the office. The office is hiring a summer intern to cover July, and Linh — the eve of her exam — listens to formal French at work.', 'Thứ ba, ngày 15 tháng sáu, ở văn phòng. Văn phòng tuyển một thực tập sinh mùa hè cho tháng bảy, và Linh — trước ngày thi — lắng nghe tiếng Pháp trang trọng trong công việc.'), lines: [
          { sp: 'Mme Petit', fr: 'Bonjour madame, merci d’être venue. Vous êtes étudiante en informatique, c’est bien ça ? Asseyez-vous, je vous en prie.', en: 'Good morning, thank you for coming. You are a computer-science student, is that right? Please, have a seat.', vi: 'Chào chị, cảm ơn chị đã đến. Chị là sinh viên tin học, đúng không ạ? Mời chị ngồi.' },
          { sp: 'La candidate', fr: 'Bonjour madame, merci pour votre temps. Oui, et je cherche un poste pour l’été — votre offre demande l’anglais, et je parle aussi l’espagnol.', en: 'Good morning, thank you for your time. Yes, and I am looking for a summer position — your offer asks for English, and I also speak Spanish.', vi: 'Chào bà, cảm ơn bà đã dành thời gian. Vâng, em đang tìm một vị trí cho mùa hè — tin tuyển dụng của bà yêu cầu tiếng Anh, và em còn nói được tiếng Tây Ban Nha.' },
          { sp: 'Mme Petit', fr: 'Très bien. Notre stagiaire, Linh, prend ses congés en juillet. Nous embauchons donc pour un mois : les e-mails, le téléphone, les dossiers. Est-ce que vous avez des questions ?', en: 'Very good. Our intern, Linh, takes her leave in July. So we are hiring for one month: emails, the phone, the files. Do you have any questions?', vi: 'Rất tốt. Thực tập sinh của chúng tôi, Linh, nghỉ phép tháng bảy. Vì vậy chúng tôi tuyển trong một tháng: email, điện thoại, hồ sơ. Chị có câu hỏi nào không?' },
          { sp: 'La candidate', fr: 'Une seule : qui va m’expliquer le travail ?', en: 'Just one: who will explain the work to me?', vi: 'Chỉ một câu: ai sẽ giải thích công việc cho em ạ?' },
          { sp: 'Mme Petit', fr: 'Linh, justement. C’est la personne dont les messages sont les plus clairs du bureau. Elle vous apprendra tout la dernière semaine de juin.', en: 'Linh, as it happens. She is the person whose messages are the clearest in the office. She will teach you everything in the last week of June.', vi: 'Chính là Linh. Đó là người mà tin nhắn của cô ấy rõ ràng nhất văn phòng. Cô ấy sẽ chỉ cho chị mọi thứ trong tuần cuối tháng sáu.' },
          { sp: 'Mme Petit', fr: 'Nous vous écrirons cette semaine. Merci beaucoup, madame — bonne journée !', en: 'We will write to you this week. Thank you very much — have a good day!', vi: 'Chúng tôi sẽ viết thư cho chị trong tuần này. Cảm ơn chị rất nhiều — chúc một ngày tốt lành!' }],
          glossary: [['Asseyez-vous, je vous en prie.', L('Please, have a seat — very formal politeness.', 'Mời ngồi — phép lịch sự rất trang trọng.')], ['justement', L('as it happens, precisely', 'vừa hay, chính là')], ['clair / claire', L('clear', 'rõ ràng')]] },
        mcq('w34d02-l-q1', 'listening', 'work', L('Why is the office hiring?', 'Vì sao văn phòng tuyển người?'), ['Linh takes her July leave — one month to cover', 'Mme Petit is leaving', 'The office is growing'], 0, L('notre stagiaire prend ses congés en juillet.', 'thực tập sinh của chúng tôi nghỉ phép tháng bảy.'), { optionsVi: ['Linh nghỉ phép tháng bảy — cần người thay một tháng', 'Bà Petit sắp nghỉ', 'Văn phòng mở rộng'] }),
        mcq('w34d02-l-q2', 'listening', 'register', L('Both women use…', 'Cả hai người phụ nữ dùng…'), ['tu', 'vous', 'first names'], 1, L('An interview is a vous ceremony, both ways.', 'Phỏng vấn là một nghi thức vous, cả hai chiều.'), { optionsVi: ['tu', 'vous', 'tên riêng'] }),
        mcq('w34d02-l-q3', 'listening', 'work', L('Who will teach the new intern the job?', 'Ai sẽ chỉ việc cho thực tập sinh mới?'), ['Mme Petit', 'Thomas', 'Linh, in the last week of June'], 2, L('Elle vous apprendra tout la dernière semaine de juin.', 'Cô ấy sẽ chỉ mọi thứ trong tuần cuối tháng sáu.'), { optionsVi: ['Bà Petit', 'Thomas', 'Linh, trong tuần cuối tháng sáu'] }),
        mcq('w34d02-l-q4', 'listening', 'relatives', L('« la personne dont les messages sont les plus clairs » — whose messages?', '« la personne dont les messages sont les plus clairs » — tin nhắn của ai?'), ['Linh’s', 'The candidate’s', 'Thomas’s'], 0, L('dont les messages = Linh’s messages — her week-30 title lives on.', 'dont les messages = tin nhắn của Linh — danh hiệu tuần 30 của cô ấy vẫn sống.'), { optionsVi: ['Của Linh', 'Của ứng viên', 'Của Thomas'] }),
        dictation('w34d02-l-dict1', 'Bonjour madame, merci pour votre temps.', L('The interview’s first sentence — learn it by heart.', 'Câu đầu tiên của buổi phỏng vấn — hãy học thuộc lòng.')),
      ],
    },
    {
      id: 'w34d02-pron', type: 'pronunciation', skill: 'pronunciation', minutes: { 45: 7, 60: 9 }, outcomes: ['o-vous-liaisons'],
      title: L('Pronunciation: the formal liaisons', 'Phát âm: những âm nối trang trọng'),
      steps: [
        info('w34d02-p-i1', L('The z of respect', 'Âm z của sự tôn trọng'), [
          { t: 'p', text: L('Formal French loves its liaisons. Say each one three times, slowly: vous êtes [vu.zɛt] · vous avez [vu.za.ve] · vous attendez [vu.za.tɑ̃.de] · je vous en prie [ʒə.vu.zɑ̃.pʁi]. Then the pair: t’es là ? [tɛ.la] (jeans) vs vous êtes là ? [vu.zɛt.la] (the Sunday shirt).', 'Tiếng Pháp trang trọng rất yêu các âm nối. Đọc mỗi câu ba lần, chậm rãi: vous êtes [vu.zɛt] · vous avez [vu.za.ve] · vous attendez [vu.za.tɑ̃.de] · je vous en prie [ʒə.vu.zɑ̃.pʁi]. Rồi đến cặp: t’es là ? [tɛ.la] (quần jean) và vous êtes là ? [vu.zɛt.la] (áo ngày chủ nhật).') },
        ]),
        mcq('w34d02-p-e1', 'pronunciation', 'register', L('Listen. Do you hear the liaison z?', 'Nghe. Bạn có nghe thấy âm nối z không?'), ['Yes — vous avez', 'No — tu as'], 0, L('[vu.za.ve].', '[vu.za.ve].'), { audio: 'Est-ce que vous avez des questions ?' }),
        mcq('w34d02-p-e2', 'pronunciation', 'register', L('Listen. Jeans or Sunday shirt?', 'Nghe. Quần jean hay áo ngày chủ nhật?'), ['Jeans — informal', 'Sunday shirt — formal'], 1, L('je vous en prie — the most formal of welcomes.', 'je vous en prie — lời mời trang trọng bậc nhất.'), { audio: 'Asseyez-vous, je vous en prie.', optionsVi: ['Quần jean — thân mật', 'Áo chủ nhật — trang trọng'] }),
        dictation('w34d02-p-dict1', 'Vous êtes la candidate pour le poste d’été.', L('Listen for [vu.zɛt].', 'Hãy nghe [vu.zɛt].')),
      ],
    },
    {
      id: 'w34d02-produce', type: 'production', skill: 'speaking', minutes: { 45: 5, 60: 7 }, outcomes: ['o-hear-register'],
      title: L('Speaking: your interview opening', 'Nói: lời mở đầu phỏng vấn của bạn'),
      steps: [
        { id: 'w34d02-s1', kind: 'speak', skill: 'speaking',
          prompt: L('You arrive at an interview for a summer job. Say your opening: a formal greeting, who you are, which position you want — all in the formal outfit.', 'Bạn đến phỏng vấn cho một công việc mùa hè. Nói lời mở đầu: lời chào trang trọng, bạn là ai, bạn muốn vị trí nào — tất cả trong bộ trang phục trang trọng.'),
          question: 'Entrez, je vous en prie. Vous êtes… ?', reference: 'Bonjour madame, merci pour votre temps. Je suis étudiant en français et je cherche un poste pour l’été. J’ai lu votre offre, et ce poste est exactement ce que je cherche — est-ce que je peux vous poser deux questions sur le travail ?' },
      ],
    },
    {
      id: 'w34d02-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 5, 60: 7 }, outcomes: ['o-hear-register'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        mcq('w34d02-c1', 'vocabulary', 'work', L('LE poste ou LA poste ? « J’ai trouvé un ___ pour l’été. »', 'LE poste hay LA poste? « J’ai trouvé un ___ pour l’été. »'), ['le poste — un travail', 'la poste — les timbres'], 0, L('un poste = a job; la poste sells stamps.', 'un poste = công việc; la poste bán tem.')),
        mcq('w34d02-c2', 'grammar', 'register', L('« Coucou, t’as deux minutes ? » au chef — bonne idée ?', '« Coucou, t’as deux minutes ? » với sếp — ý hay chứ?'), ['Oui, c’est sympa', 'Non — bonjour madame/monsieur + vous', 'Oui, le vendredi'], 1, L('The boss gets the formal outfit until they offer tu.', 'Sếp nhận bộ trang phục trang trọng cho đến khi họ đề nghị tu.'), { optionsVi: ['Có, thân thiện mà', 'Không — bonjour madame/monsieur + vous', 'Có, vào thứ sáu'] }),
        mcq('w34d02-c3', 'grammar', 'subjonctif', L('Review from week 31: Il faut que je … à l’heure demain. (être)', 'Ôn tuần 31: Il faut que je … đúng giờ ngày mai. (être)'), ['suis', 'serai', 'sois'], 2, L('il faut que → que je sois — tomorrow is the written exam.', 'il faut que → que je sois — ngày mai là bài thi viết.')),
      ],
    },
  ],
};

day.provenance.created = '2026-12-01';

day.provenance.created = '2026-12-01';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-12-01', by: 'Claude (AI acting as French teacher) + automated QA', notes: "intérêt and amical (untaught) rewritten; the t'as/t'es reduction taught as hear-it-don't-write-it with an explicit exam warning. Timeline kept honest: the interview for Linh's July cover runs Tuesday because the leave was agreed verbally weeks before — the written request follows Thursday (day 4), the French order of things. New one-scene character Camille Roche (allow-listed)." };

require('./_culture')(day);
module.exports = day;
