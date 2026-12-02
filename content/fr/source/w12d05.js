// Week 12 · Day 5 — Speaking at A1: answering personal questions, asking questions, a role-play at the ticket office. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-billet', fr: 'billet', pos: 'noun', gender: 'm', article: 'le', plural: 'billets', ipa: 'bi.jɛ', en: 'ticket (train, plane, concert); banknote', vi: 'vé (tàu, máy bay, hòa nhạc); tờ tiền',
    ex: { fr: 'Un billet pour Grenoble, s’il vous plaît.', en: 'A ticket to Grenoble, please.', vi: 'Cho tôi một vé đi Grenoble.' }, note: L('un ticket (week 9) is for the bus or metro; un billet for a train, a plane or a show.', 'un ticket (tuần 9) dùng cho xe buýt hoặc tàu điện ngầm; un billet cho tàu hỏa, máy bay hoặc buổi biểu diễn.') },
  { id: 'v-allersimple', fr: 'aller simple', pos: 'noun', gender: 'm', article: 'l’', plural: 'allers simples', ipa: 'a.le sɛ̃pl', en: 'single (one-way) ticket', vi: 'vé một chiều',
    ex: { fr: 'Un aller simple pour Paris, s’il vous plaît.', en: 'A single to Paris, please.', vi: 'Cho tôi một vé một chiều đi Paris.' }, note: null },
  { id: 'v-allerretour', fr: 'aller-retour', pos: 'noun', gender: 'm', article: 'l’', plural: 'allers-retours', ipa: 'a.le ʁə.tuʁ', en: 'return (round-trip) ticket', vi: 'vé khứ hồi',
    ex: { fr: 'Un aller-retour coûte 42 euros.', en: 'A return ticket costs 42 euros.', vi: 'Một vé khứ hồi giá 42 euro.' }, note: L('le retour = the return (journey).', 'le retour = chuyến về.') },
  { id: 'v-guichet', fr: 'guichet', pos: 'noun', gender: 'm', article: 'le', plural: 'guichets', ipa: 'gi.ʃɛ', en: 'ticket office, counter', vi: 'quầy bán vé, quầy giao dịch',
    ex: { fr: 'Les guichets sont à gauche.', en: 'The ticket office is on the left.', vi: 'Quầy bán vé ở bên trái.' }, note: L('gu before i or e: the u is silent, the g is hard [g].', 'gu trước i hoặc e: chữ u câm, chữ g đọc là [g].') },
  { id: 'v-reserver', fr: 'réserver', pos: 'verb', ipa: 'ʁe.zɛʁ.ve', en: 'to book, to reserve', vi: 'đặt trước',
    ex: { fr: 'Je voudrais réserver une table pour deux.', en: 'I’d like to book a table for two.', vi: 'Tôi muốn đặt một bàn cho hai người.' }, note: L('A regular -er verb.', 'Động từ -er có quy tắc.') },
  { id: 'v-depart', fr: 'départ', pos: 'noun', gender: 'm', article: 'le', plural: 'départs', ipa: 'de.paʁ', en: 'departure', vi: 'giờ đi, sự khởi hành',
    ex: { fr: 'Départ à 9 h 15, voie C.', en: 'Departure at 9:15, platform C.', vi: 'Khởi hành lúc 9 giờ 15, đường ray C.' }, note: null },
  { id: 'v-arrivee', fr: 'arrivée', pos: 'noun', gender: 'f', article: 'l’', plural: 'arrivées', ipa: 'a.ʁi.ve', en: 'arrival', vi: 'giờ đến, sự đến nơi',
    ex: { fr: 'Arrivée à Grenoble à 10 h 37.', en: 'Arrival in Grenoble at 10:37.', vi: 'Đến Grenoble lúc 10 giờ 37.' }, note: L('From arriver (week 6).', 'Từ động từ arriver (tuần 6).') },
  { id: 'v-poserquestion', fr: 'poser une question', pos: 'expression', ipa: 'po.ze yn kɛs.tjɔ̃', en: 'to ask a question', vi: 'đặt câu hỏi',
    ex: { fr: 'Je peux poser une question ?', en: 'Can I ask a question?', vi: 'Tôi có thể hỏi một câu được không?' }, note: L('Not demander une question.', 'Không nói demander une question.') },
];

const day = {
  ...meta(12, 5, 'a1', L('Speaking at A1: answer, ask, solve a situation', 'Nói ở trình độ A1: trả lời, đặt câu hỏi, xử lý tình huống')),
  prerequisites: ['fr-a1-w12-d04'],
  outcomes: [
    { id: 'o-w12-interview', ...L('Answer simple personal questions and ask your own questions.', 'Trả lời câu hỏi cá nhân đơn giản và tự đặt câu hỏi.') },
    { id: 'o-w12-ticket', ...L('Buy a train ticket: destination, day, time, single or return, price.', 'Mua vé tàu: nơi đến, ngày, giờ, một chiều hay khứ hồi, giá.') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w12d05-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 6, 60: 8 }, outcomes: ['o-w12-ticket'],
      title: L('New words: at the ticket office', 'Từ mới: ở quầy bán vé'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w12d05-v-match', 'vocabulary', 'transport', L('Match each word with its meaning.', 'Nối mỗi từ với nghĩa của nó.'),
          [['un aller simple', L('a single ticket', 'vé một chiều')], ['un aller-retour', L('a return ticket', 'vé khứ hồi')], ['le guichet', L('the ticket office', 'quầy bán vé')],
           ['le départ', L('the departure', 'giờ đi')], ['l’arrivée', L('the arrival', 'giờ đến')], ['réserver', L('to book', 'đặt trước')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w12d05-v-e1', 'vocabulary', 'transport', L('For the train to Grenoble you buy…', 'Để đi tàu đến Grenoble, bạn mua…'), ['un ticket', 'un billet', 'une carte'], 1, L('un billet for a train; un ticket for the bus or metro.', 'un billet cho tàu hỏa; un ticket cho xe buýt hoặc tàu điện ngầm.')),
      ],
    },
    {
      id: 'w12d05-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 9, 60: 12 }, outcomes: ['o-w12-interview', 'o-w12-ticket'],
      title: L('Grammar for speaking: asking for things and asking questions', 'Ngữ pháp để nói: yêu cầu và đặt câu hỏi'),
      grammarTopic: { id: 'g-a1-interaction', level: 'a1', title: L('A1 interaction: polite requests and question patterns', 'Giao tiếp A1: yêu cầu lịch sự và các mẫu câu hỏi') },
      steps: [
        info('w12d05-g-i1', L('Your A1 toolkit for speaking', 'Bộ công cụ nói của bạn ở A1'), [
          { t: 'objective', text: L('By the end of this lesson you can talk about yourself, ask someone questions and get what you need at a counter.', 'Cuối bài, bạn có thể nói về bản thân, hỏi người khác và có được điều mình cần ở quầy giao dịch.') },
          { t: 'table', head: [L('To…', 'Để…'), L('Say', 'Nói'), L('Week', 'Tuần')], rows: [
            [L('ask for something', 'yêu cầu điều gì'), 'Je voudrais un billet. / Un billet, s’il vous plaît.', L('10', '10')],
            [L('ask if you can', 'hỏi xem mình có được làm không'), 'Est-ce que je peux payer par carte ?', L('7, 10', '7, 10')],
            [L('ask if there is', 'hỏi xem có… không'), 'Est-ce qu’il y a un train à 9 h ?', L('7, 9', '7, 9')],
            [L('ask when / how much / where', 'hỏi khi nào / bao nhiêu / ở đâu'), 'À quelle heure… ? Ça coûte combien ? C’est où ?', L('6, 7, 10', '6, 7, 10')],
            [L('ask which', 'hỏi cái nào'), 'Quel train ? Quelle voie ?', L('2', '2')],
            [L('ask someone to repeat', 'nhờ nhắc lại'), 'Pardon ? Vous pouvez répéter, s’il vous plaît ?', L('1, 10', '1, 10')]] },
          { t: 'tip', text: L('In a speaking test, it is fine to ask the examiner to repeat or to speak more slowly. Saying “Plus lentement, s’il vous plaît” is better than silence.', 'Trong bài thi nói, bạn hoàn toàn có thể nhờ giám khảo nhắc lại hoặc nói chậm hơn. Nói “Plus lentement, s’il vous plaît” tốt hơn là im lặng.') },
          { t: 'mistakes', rows: [
            ['Je veux un billet.', 'Je voudrais un billet.', L('Je veux sounds rude to staff; use je voudrais.', 'Je veux nghe thiếu lịch sự với nhân viên; hãy dùng je voudrais.')],
            ['Quelle heure le train ?', 'Le train est à quelle heure ?', L('A question needs a verb.', 'Câu hỏi cần có động từ.')],
            ['Je peux demander une question ?', 'Je peux poser une question ?', L('poser une question.', 'poser une question.')]] },
        ]),
        mcq('w12d05-g-e1', 'grammar', 'questions', L('At the ticket office, politely:', 'Ở quầy bán vé, một cách lịch sự:'), ['Je veux un aller-retour.', 'Je voudrais un aller-retour, s’il vous plaît.', 'Donne un aller-retour.'], 1, L('Je voudrais… s’il vous plaît.', 'Je voudrais… s’il vous plaît.')),
        text('w12d05-g-e2', 'grammar', 'questions', L('Complete: ___ qu’il y a un train le matin ?', 'Hoàn thành: ___ qu’il y a un train le matin ?'), ['Est-ce'], L('Est-ce qu’il y a… ?', 'Est-ce qu’il y a… ?'), { frame: '___ qu’il y a un train le matin ?' }),
        mcq('w12d05-g-e3', 'grammar', 'question-words', L('… voie, s’il vous plaît ?', '… voie, s’il vous plaît ?'), ['Quel', 'Quelle', 'Quels'], 1, L('voie is feminine: quelle voie.', 'voie là giống cái: quelle voie.')),
        text('w12d05-g-e4', 'grammar', 'questions', L('Translate: “Can I pay by card?” (je, with est-ce que)', 'Dịch: “Tôi có thể trả bằng thẻ không?” (je, dùng est-ce que)'), ['Est-ce que je peux payer par carte ?'], L('Est-ce que je peux + infinitive ?', 'Est-ce que je peux + nguyên mẫu ?')),
        mcq('w12d05-g-e5', 'grammar', 'question-words', L('The answer is “Le samedi, je fais du sport.” What was the question?', 'Câu trả lời là “Le samedi, je fais du sport.” Câu hỏi là gì?'), ['Qu’est-ce que vous faites le samedi ?', 'Où est-ce que vous habitez ?', 'Vous faites du sport depuis quand ?'], 0, L('Qu’est-ce que… faites → je fais…', 'Qu’est-ce que… faites → je fais…')),
        order('w12d05-g-e6', 'grammar', 'questions', L('Put the words in order: “Can I ask a question?”', 'Sắp xếp các từ: “Tôi có thể hỏi một câu được không?”'),
          ['Je', 'peux', 'poser', 'une', 'question'], L('Je peux poser une question ?', 'Je peux poser une question ?'), ['question', 'poser', 'Je', 'une', 'peux']),
      ],
    },
    {
      id: 'w12d05-listen', type: 'listening', skill: 'listening', minutes: { 45: 9, 60: 12 }, outcomes: ['o-w12-ticket'],
      title: L('Listening: a ticket to Grenoble', 'Nghe: vé đi Grenoble'),
      steps: [
        { id: 'w12d05-l-d1', kind: 'dialogue', heading: L('Au guichet', 'Au guichet'), context: L('Bastien invites Linh to visit his grandparents in Grenoble. Linh buys her ticket at Lyon Part-Dieu station.', 'Bastien mời Linh đến thăm ông bà của anh ở Grenoble. Linh mua vé ở ga Lyon Part-Dieu.'), lines: [
          { sp: 'Agent', fr: 'Bonjour madame !', en: 'Hello!', vi: 'Chào chị!' },
          { sp: 'Linh', fr: 'Bonjour monsieur. Je voudrais un billet pour Grenoble, pour dimanche 17 janvier, s’il vous plaît.', en: 'Hello. I’d like a ticket to Grenoble for Sunday 17 January, please.', vi: 'Chào anh. Tôi muốn mua một vé đi Grenoble, cho chủ nhật ngày 17 tháng một.' },
          { sp: 'Agent', fr: 'Un aller simple ou un aller-retour ?', en: 'A single or a return?', vi: 'Một chiều hay khứ hồi?' },
          { sp: 'Linh', fr: 'Un aller-retour. Est-ce qu’il y a un train le matin ?', en: 'A return. Is there a train in the morning?', vi: 'Khứ hồi. Có chuyến tàu nào buổi sáng không?' },
          { sp: 'Agent', fr: 'Oui, départ à 9 h 15, arrivée à Grenoble à 10 h 37. Et pour le retour ?', en: 'Yes, departure at 9:15, arrival in Grenoble at 10:37. And for the return?', vi: 'Có, khởi hành lúc 9 giờ 15, đến Grenoble lúc 10 giờ 37. Còn chuyến về?' },
          { sp: 'Linh', fr: 'Le soir, vers 18 h, c’est possible ?', en: 'In the evening, around 18:00, is that possible?', vi: 'Buổi tối, khoảng 18 giờ, được không anh?' },
          { sp: 'Agent', fr: 'Il y a un train à 18 h 20. Ça fait 42 euros, s’il vous plaît.', en: 'There’s a train at 18:20. That’s 42 euros, please.', vi: 'Có một chuyến lúc 18 giờ 20. Tổng cộng 42 euro.' },
          { sp: 'Linh', fr: 'Est-ce que je peux payer par carte ?', en: 'Can I pay by card?', vi: 'Tôi trả bằng thẻ được không?' },
          { sp: 'Agent', fr: 'Bien sûr. Voilà votre billet. Bon voyage !', en: 'Of course. Here is your ticket. Have a good trip!', vi: 'Tất nhiên. Vé của chị đây. Chúc chị thượng lộ bình an!' }],
          glossary: [['l’agent', L('the (station) employee', 'nhân viên (nhà ga)')], ['c’est possible ?', L('is it possible?', 'có được không?')], ['Ça fait 42 euros.', L('That comes to 42 euros.', 'Tổng cộng 42 euro.')], ['Bon voyage !', L('Have a good trip!', 'Chúc đi đường bình an!')]] },
        mcq('w12d05-l-q1', 'listening', 'transport', L('What kind of ticket does Linh buy?', 'Linh mua loại vé nào?'), ['A single', 'A return', 'Two singles'], 1, L('Un aller-retour.', 'Un aller-retour.'), { optionsVi: ['Một chiều', 'Khứ hồi', 'Hai vé một chiều'] }),
        mcq('w12d05-l-q2', 'listening', 'time', L('When does the morning train arrive in Grenoble?', 'Chuyến tàu buổi sáng đến Grenoble lúc mấy giờ?'), ['9 h 15', '10 h 37', '10 h 17'], 1, L('arrivée à Grenoble à 10 h 37 (dix heures trente-sept).', 'arrivée à Grenoble à 10 h 37 (dix heures trente-sept).')),
        mcq('w12d05-l-q3', 'listening', 'numbers', L('How much is the ticket?', 'Vé giá bao nhiêu?'), ['€42', '€52', '€18.20'], 0, L('Ça fait 42 euros.', 'Ça fait 42 euros.'), { optionsVi: ['42 €', '52 €', '18,20 €'] }),
        mcq('w12d05-l-q4', 'listening', 'intonation', L('Listen. Is it a question or a statement?', 'Nghe. Đây là câu hỏi hay câu kể?'), ['a question', 'a statement'], 0, L('Est-ce que… = always a question.', 'Est-ce que… = luôn là câu hỏi.'), { audio: 'Est-ce qu’il y a un train le matin ?', optionsVi: ['câu hỏi', 'câu kể'] }),
        { id: 'w12d05-l-rep', kind: 'repeat', heading: L('Listen and repeat', 'Nghe và nhắc lại'), items: [
          { fr: 'Je voudrais un aller-retour, s’il vous plaît.', ipa: 'ʒə vu.dʁɛ ɛ̃.n‿a.le ʁə.tuʁ sil vu plɛ' }, { fr: 'Est-ce qu’il y a un train le matin ?', ipa: 'ɛs kil ja ɛ̃ tʁɛ̃ lə ma.tɛ̃' },
          { fr: 'Vous pouvez répéter, s’il vous plaît ?', ipa: 'vu pu.ve ʁe.pe.te sil vu plɛ' }, { fr: 'Je peux poser une question ?', ipa: 'ʒə pø po.ze yn kɛs.tjɔ̃' }] },
      ],
    },
    {
      id: 'w12d05-speak', type: 'production', skill: 'speaking', minutes: { 45: 14, 60: 18 }, outcomes: ['o-w12-interview', 'o-w12-ticket'],
      title: L('Speaking: three kinds of task', 'Nói: ba dạng bài'),
      steps: [
        info('w12d05-s-i1', L('Three kinds of speaking task', 'Ba dạng bài nói'), [
          { t: 'p', text: L('A1 speaking practice usually has three parts: (1) answer questions about yourself; (2) ask someone questions using cue words; (3) act out an everyday situation (buying, booking, asking). Speak in full sentences, and keep going even with mistakes.', 'Luyện nói ở A1 thường có ba phần: (1) trả lời câu hỏi về bản thân; (2) đặt câu hỏi cho người khác dựa trên từ gợi ý; (3) đóng vai một tình huống hằng ngày (mua, đặt chỗ, hỏi). Hãy nói thành câu đầy đủ, và cứ tiếp tục nói dù có lỗi.') },
        ]),
        { id: 'w12d05-s1', kind: 'speak', skill: 'speaking', prompt: L('Part 1. The examiner asks about you. Answer in two or three sentences.', 'Phần 1. Giám khảo hỏi về bạn. Trả lời bằng hai hoặc ba câu.'),
          question: 'Bonjour. Vous pouvez vous présenter ? Comment vous vous appelez, vous habitez où, et depuis quand ?', reference: 'Je m’appelle Linh Nguyen. Je suis vietnamienne et j’habite à Lyon depuis octobre. Je suis étudiante en informatique.' },
        { id: 'w12d05-s2', kind: 'speak', skill: 'speaking', prompt: L('Part 1. Talk about your family and your free time.', 'Phần 1. Nói về gia đình và thời gian rảnh của bạn.'),
          question: 'Et votre famille ? Vous avez des frères et sœurs ? Et qu’est-ce que vous aimez faire le week-end ?', reference: 'Ma famille habite à Hanoï. J’ai un petit frère, Nam ; il a quinze ans. Le week-end, j’aime cuisiner et regarder des films.' },
        { id: 'w12d05-s3', kind: 'speak', skill: 'speaking', prompt: L('Part 2. Ask the examiner two questions with the cue cards “travail ?” and “vacances ?”.', 'Phần 2. Đặt cho giám khảo hai câu hỏi với thẻ gợi ý “travail ?” và “vacances ?”.'),
          question: 'À vous de poser des questions. Vous avez deux cartes : « travail ? » et « vacances ? ».', reference: 'Qu’est-ce que vous faites dans la vie ? Et qu’est-ce que vous allez faire pendant les vacances ?' },
        { id: 'w12d05-s4', kind: 'speak', skill: 'speaking', prompt: L('Part 3. At the ticket office: buy a single ticket to Paris for Friday morning and ask the price.', 'Phần 3. Ở quầy bán vé: mua vé một chiều đi Paris cho sáng thứ sáu và hỏi giá.'),
          question: 'Bonjour ! Je peux vous aider ?', reference: 'Bonjour monsieur. Je voudrais un aller simple pour Paris, vendredi matin, s’il vous plaît. Ça coûte combien ?' },
        { id: 'w12d05-s5', kind: 'speak', skill: 'speaking', optional45: true, prompt: L('Part 3. You don’t understand the time the agent says. Ask him to repeat.', 'Phần 3. Bạn không hiểu giờ nhân viên vừa nói. Nhờ anh ấy nhắc lại.'),
          question: 'Départ à neuf heures quarante-sept, voie D.', reference: 'Pardon, vous pouvez répéter, s’il vous plaît ? Plus lentement ?' },
      ],
    },
    {
      id: 'w12d05-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 7, 60: 10 }, outcomes: ['o-w12-interview', 'o-w12-ticket'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        mcq('w12d05-c1', 'vocabulary', 'transport', L('You go to Grenoble and come back the same day. You buy…', 'Bạn đi Grenoble và về trong ngày. Bạn mua…'), ['un aller simple', 'deux billets de bus', 'un aller-retour'], 2, L('aller-retour = there and back.', 'aller-retour = đi và về.')),
        text('w12d05-c2', 'grammar', 'questions', L('Ask politely for “a table for two” (je voudrais réserver…).', 'Hỏi lịch sự để đặt “một bàn cho hai người” (je voudrais réserver…).'), ['Je voudrais réserver une table pour deux, s’il vous plaît.', 'Je voudrais réserver une table pour deux.', 'Je voudrais réserver une table pour deux personnes, s’il vous plaît.', 'Je voudrais réserver une table pour deux personnes.'], L('Je voudrais réserver une table pour deux (personnes), s’il vous plaît.', 'Je voudrais réserver une table pour deux (personnes), s’il vous plaît.')),
        mcq('w12d05-c3', 'grammar', 'questions', L('You didn’t understand. You say:', 'Bạn không hiểu. Bạn nói:'), ['Vous pouvez répéter, s’il vous plaît ?', 'Je ne sais pas.', 'Pas de problème.'], 0, L('Ask for a repeat: Vous pouvez répéter ?', 'Nhờ nhắc lại: Vous pouvez répéter ?')),
      ],
    },
  ],
};


day.provenance.created = '2026-11-30';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-11-30', by: 'Claude (AI acting as French teacher) + automated QA', notes: "partir (not taught) removed from a mistakes row and a speaking prompt; an imperative with a pronoun (Parlez-moi) replaced. Vietnamese options added to a price question. Checked: billet vs ticket, aller simple / aller-retour, 17 January 2027 is a Sunday, a plausible Lyon–Grenoble time and price." };

require('./_culture')(day);
module.exports = day;
