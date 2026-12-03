// Week 11 · Day 1 — The near future (aller + infinitive); time expressions. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-demain', fr: 'demain', pos: 'adverb', ipa: 'də.mɛ̃', en: 'tomorrow', vi: 'ngày mai',
    ex: { fr: 'Demain, je vais travailler.', en: 'Tomorrow I’m going to work.', vi: 'Ngày mai tôi sẽ đi làm.' }, note: L('À demain ! = See you tomorrow! (week 1)', 'À demain ! = Hẹn gặp ngày mai! (tuần 1)') },
  { id: 'v-apresdemain', fr: 'après-demain', pos: 'adverb', ipa: 'a.pʁɛ də.mɛ̃', en: 'the day after tomorrow', vi: 'ngày kia',
    ex: { fr: 'Après-demain, c’est samedi.', en: 'The day after tomorrow is Saturday.', vi: 'Ngày kia là thứ bảy.' }, note: null },
  { id: 'v-cesoir', fr: 'ce soir', pos: 'expression', ipa: 'sə swaʁ', en: 'this evening, tonight', vi: 'tối nay',
    ex: { fr: 'Ce soir, on va regarder un film.', en: 'This evening we’re going to watch a film.', vi: 'Tối nay chúng mình sẽ xem phim.' }, note: L('Also: ce matin, cet après-midi (cet before a vowel!).', 'Cũng vậy: ce matin, cet après-midi (cet trước nguyên âm!).') },
  { id: 'v-prochain', fr: 'prochain / prochaine', pos: 'adjective', ipa: 'pʁɔ.ʃɛ̃, pʁɔ.ʃɛn', en: 'next', vi: 'tới, sau',
    ex: { fr: 'la semaine prochaine, le mois prochain', en: 'next week, next month', vi: 'tuần tới, tháng tới' }, note: L('For the next week, month, year or day counted from now, it goes after the noun: la semaine prochaine, lundi prochain. No article in English (“next week”), but one in French. (Before the noun it means “the next one in a series”: la prochaine fois = next time.)', 'Khi nói tuần, tháng, năm hay ngày tới tính từ bây giờ, nó đứng sau danh từ: la semaine prochaine, lundi prochain. Tiếng Anh không có mạo từ (“next week”), nhưng tiếng Pháp thì có. (Đứng trước danh từ thì nghĩa là “lần / cái tiếp theo”: la prochaine fois = lần sau.)') },
  { id: 'v-bientot', fr: 'bientôt', pos: 'adverb', ipa: 'bjɛ̃.to', en: 'soon', vi: 'sắp, sớm',
    ex: { fr: 'Les vacances vont bientôt commencer.', en: 'The holidays are going to start soon.', vi: 'Kỳ nghỉ sắp bắt đầu.' }, note: L('À bientôt ! = See you soon! (week 1)', 'À bientôt ! = Hẹn sớm gặp lại! (tuần 1)') },
  { id: 'v-vacances', fr: 'vacances', pos: 'noun', gender: 'f', article: 'les', plural: 'vacances', ipa: 'va.kɑ̃s', en: 'holidays, vacation', vi: 'kỳ nghỉ',
    ex: { fr: 'Bonnes vacances !', en: 'Have a good holiday!', vi: 'Chúc kỳ nghỉ vui vẻ!' }, note: L('Always plural: les vacances, en vacances (on holiday).', 'Luôn ở số nhiều: les vacances, en vacances (đang nghỉ).') },
  { id: 'v-projet', fr: 'projet', pos: 'noun', gender: 'm', article: 'le', plural: 'projets', ipa: 'pʁɔ.ʒɛ', en: 'plan, project', vi: 'dự định, dự án',
    ex: { fr: 'Tu as des projets pour le week-end ?', en: 'Do you have any plans for the weekend?', vi: 'Bạn có dự định gì cho cuối tuần không?' }, note: null },
  { id: 'v-nouvelan', fr: 'Nouvel An', pos: 'noun', gender: 'm', article: 'le', plural: '—', ipa: 'nu.vɛ.l‿ɑ̃', en: 'New Year', vi: 'năm mới (dương lịch)',
    ex: { fr: 'Bonne année ! Le Nouvel An, c’est le 1er janvier.', en: 'Happy New Year! New Year’s Day is the 1st of January.', vi: 'Chúc mừng năm mới! Năm mới là ngày 1 tháng một.' }, note: L('Bonne année ! = Happy New Year! The evening (and dinner) of 31 December = le réveillon du Nouvel An; on 24 December it is le réveillon de Noël.', 'Bonne année ! = Chúc mừng năm mới! Tối (và bữa tiệc) 31 tháng mười hai = le réveillon du Nouvel An; tối 24 tháng mười hai là le réveillon de Noël.') },
];

const day = {
  ...meta(11, 1, 'a1', L('What are you going to do? The near future', 'Bạn sẽ làm gì? Tương lai gần')),
  prerequisites: ['fr-a1-w10-d06'],
  outcomes: [
    { id: 'o-futur-proche', ...L('Talk about plans with aller + infinitive (le futur proche).', 'Nói về dự định với aller + động từ nguyên mẫu (thì tương lai gần).') },
    { id: 'o-time-future', ...L('Use time expressions: demain, ce soir, la semaine prochaine, bientôt.', 'Dùng các cụm chỉ thời gian: demain, ce soir, la semaine prochaine, bientôt.') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w11d01-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 6, 60: 8 }, outcomes: ['o-time-future'],
      title: L('New words: soon, tomorrow, next week', 'Từ mới: sắp tới, ngày mai, tuần tới'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w11d01-v-match', 'vocabulary', 'plans', L('Match each expression with its meaning.', 'Nối mỗi cụm từ với nghĩa của nó.'),
          [['demain', L('tomorrow', 'ngày mai')], ['après-demain', L('the day after tomorrow', 'ngày kia')], ['ce soir', L('this evening', 'tối nay')],
           ['bientôt', L('soon', 'sắp, sớm')], ['les vacances', L('the holidays', 'kỳ nghỉ')], ['le projet', L('the plan', 'dự định')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w11d01-v-e1', 'vocabulary', 'plans', L('“Next week” is…', '“Tuần tới” là…'), ['la semaine prochaine', 'ce soir', 'après-demain'], 0, L('la semaine prochaine (prochaine after the noun).', 'la semaine prochaine (prochaine đứng sau danh từ).')),
      ],
    },
    {
      id: 'w11d01-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 15, 60: 19 }, outcomes: ['o-futur-proche'],
      title: L('Grammar: aller + infinitive', 'Ngữ pháp: aller + động từ nguyên mẫu'),
      grammarTopic: { id: 'g-futur-proche', level: 'a1', title: L('Le futur proche: aller + infinitive', 'Thì tương lai gần: aller + động từ nguyên mẫu') },
      steps: [
        info('w11d01-g-i1', L('Going to…', 'Sẽ…, sắp…'), [
          { t: 'objective', text: L('By the end of this lesson you can talk about your plans for tonight, the weekend and the holidays.', 'Cuối bài, bạn có thể nói về dự định tối nay, cuối tuần và kỳ nghỉ.') },
          { t: 'p', text: L('To talk about the future, French often uses aller (week 9) + an infinitive, like English “going to”.', 'Để nói về tương lai, tiếng Pháp thường dùng aller (tuần 9) + động từ nguyên mẫu, giống “going to” trong tiếng Anh.') },
          { t: 'table', head: [L('aller', 'aller'), L('+ infinitive', '+ nguyên mẫu'), L('Meaning', 'Nghĩa')], rows: [
            ['je vais', 'travailler', L('I’m going to work', 'tôi sẽ làm việc')], ['tu vas', 'manger', L('you’re going to eat', 'bạn sẽ ăn')],
            ['il / elle / on va', 'regarder un film', L('he / she / we’re going to watch a film', 'anh ấy / cô ấy / chúng ta sẽ xem phim')],
            ['nous allons', 'voyager', L('we’re going to travel', 'chúng tôi sẽ đi du lịch')], ['vous allez', 'rester', L('you’re going to stay', 'các bạn sẽ ở lại')],
            ['ils / elles vont', 'arriver', L('they’re going to arrive', 'họ sẽ đến')]] },
          { t: 'p', text: L('Negative: ne… pas goes around aller, not around the infinitive: Je ne vais pas travailler.', 'Phủ định: ne… pas bao quanh aller, không bao quanh động từ nguyên mẫu: Je ne vais pas travailler.') },
          { t: 'examples', rows: [
            ['Qu’est-ce que tu vas faire ce week-end ?', L('What are you going to do this weekend?', 'Cuối tuần này bạn sẽ làm gì?')],
            ['Demain, nous allons visiter le musée.', L('Tomorrow we’re going to visit the museum.', 'Ngày mai chúng tôi sẽ đi thăm bảo tàng.')],
            ['Il va pleuvoir.', L('It’s going to rain.', 'Trời sắp mưa.')],
            ['Je ne vais pas sortir ce soir.', L('I’m not going to go out tonight.', 'Tối nay tôi sẽ không đi chơi.')]] },
          { t: 'tip', text: L('Je vais aller à Madrid (I’m going to go to Madrid) is correct and common: aller + aller.', 'Je vais aller à Madrid (tôi sẽ đi Madrid) đúng và phổ biến: aller + aller.') },
          { t: 'mistakes', rows: [
            ['Je vais travaille.', 'Je vais travailler.', L('The second verb stays in the infinitive.', 'Động từ thứ hai giữ nguyên mẫu.')],
            ['Je vais ne pas travailler.', 'Je ne vais pas travailler.', L('ne… pas around aller.', 'ne… pas bao quanh aller.')],
            ['Nous allons à voyager.', 'Nous allons voyager.', L('No à before the infinitive.', 'Không có à trước động từ nguyên mẫu.')]] },
        ]),
        mcq('w11d01-g-e1', 'grammar', 'futur-proche', L('Ce soir, je … regarder un film.', 'Ce soir, je … regarder un film.'), ['vais', 'va', 'vont'], 0, L('je vais + infinitive.', 'je vais + động từ nguyên mẫu.')),
        text('w11d01-g-e2', 'grammar', 'futur-proche', L('Complete: Nous ___ voyager en juillet. (aller)', 'Hoàn thành: Nous ___ voyager en juillet. (aller)'), ['allons'], L('nous allons + infinitive.', 'nous allons + động từ nguyên mẫu.'), { frame: 'Nous ___ voyager en juillet.' }),
        mcq('w11d01-g-e3', 'grammar', 'futur-proche', L('Elle va … ses parents.', 'Elle va … ses parents.'), ['téléphone à', 'téléphoner à', 'téléphonent à'], 1, L('aller + infinitive: téléphoner.', 'aller + động từ nguyên mẫu: téléphoner.')),
        text('w11d01-g-e4', 'grammar', 'futur-proche', L('Make it negative: Je vais travailler demain.', 'Chuyển sang phủ định: Je vais travailler demain.'), ['Je ne vais pas travailler demain.'], L('ne… pas around vais.', 'ne… pas bao quanh vais.')),
        text('w11d01-g-e5', 'grammar', 'futur-proche', L('Put in the near future: Ils mangent au restaurant. → Ils ___ au restaurant.', 'Chuyển sang tương lai gần: Ils mangent au restaurant. → Ils ___ au restaurant.'), ['vont manger'], L('ils vont manger.', 'ils vont manger.'), { frame: 'Ils ___ au restaurant.' }),
        mcq('w11d01-g-e6', 'grammar', 'futur-proche', L('Which sentence is about the future?', 'Câu nào nói về tương lai?'), ['Je vais au cinéma.', 'Je vais aller au cinéma.', 'Je suis au cinéma.'], 1, L('vais + aller (infinitive) = future. “Je vais au cinéma” is the present (I’m going / I go).', 'vais + aller (nguyên mẫu) = tương lai. “Je vais au cinéma” là hiện tại (tôi đang đi / tôi đi).')),
        text('w11d01-g-e7', 'grammar', 'futur-proche', L('Translate: “What are you going to do tomorrow?” (tu)', 'Dịch: “Ngày mai bạn sẽ làm gì?” (tu)'), ['Qu’est-ce que tu vas faire demain ?', 'Tu vas faire quoi demain ?', 'Demain, qu’est-ce que tu vas faire ?', 'Demain, tu vas faire quoi ?', 'Que vas-tu faire demain ?'], L('Qu’est-ce que tu vas faire demain ?', 'Qu’est-ce que tu vas faire demain ?')),
        order('w11d01-g-e8', 'grammar', 'futur-proche', L('Put the words in order: “We are not going to stay in Lyon.”', 'Sắp xếp các từ: “Chúng tôi sẽ không ở lại Lyon.”'),
          ['Nous', 'n’allons', 'pas', 'rester', 'à', 'Lyon'], L('Nous n’allons pas rester à Lyon.', 'Nous n’allons pas rester à Lyon.'), ['rester', 'pas', 'Lyon', 'Nous', 'à', 'n’allons']),
      ],
    },
    {
      id: 'w11d01-listen', type: 'listening', skill: 'listening', minutes: { 45: 12, 60: 16 }, outcomes: ['o-futur-proche', 'o-time-future'],
      title: L('Listening: holiday plans', 'Nghe: dự định nghỉ lễ'),
      steps: [
        { id: 'w11d01-l-d1', kind: 'dialogue', heading: L('After the last class of the year', 'Sau buổi học cuối năm'), context: L('Wednesday evening, after Mme Dubois’s class. The Christmas holidays are coming.', 'Tối thứ tư, sau buổi học của cô Dubois. Kỳ nghỉ Giáng sinh sắp đến.'), lines: [
          { sp: 'Mme Dubois', fr: 'Alors, qu’est-ce que vous allez faire pendant les vacances ?', en: 'So, what are you going to do during the holidays?', vi: 'Nào, trong kỳ nghỉ các em sẽ làm gì?' },
          { sp: 'Sofia', fr: 'Moi, je vais aller à Madrid. Je vais passer Noël avec ma sœur et sa famille.', en: 'I’m going to go to Madrid. I’m going to spend Christmas with my sister and her family.', vi: 'Em sẽ đi Madrid. Em sẽ đón Giáng sinh với chị gái và gia đình chị ấy.' },
          { sp: 'Minh', fr: 'Moi, je ne vais pas voyager. Je vais rester à Lyon et travailler un peu.', en: 'I’m not going to travel. I’m going to stay in Lyon and work a bit.', vi: 'Em sẽ không đi đâu. Em sẽ ở lại Lyon và làm việc một chút.' },
          { sp: 'Linh', fr: 'Moi aussi, je vais rester ici. Le 25, je vais téléphoner à ma famille à Hanoï.', en: 'Me too, I’m going to stay here. On the 25th I’m going to call my family in Hanoi.', vi: 'Em cũng ở lại đây. Ngày 25, em sẽ gọi điện cho gia đình ở Hà Nội.' },
          { sp: 'Mme Dubois', fr: 'Très bien. Et le cours recommence le lundi 4 janvier. Bonnes vacances à tous !', en: 'Very good. And class starts again on Monday 4 January. Have a good holiday, everyone!', vi: 'Tốt lắm. Lớp học lại vào thứ hai ngày 4 tháng một. Chúc cả lớp kỳ nghỉ vui vẻ!' }],
          glossary: [['passer Noël', L('to spend Christmas', 'đón Giáng sinh')], ['recommencer', L('to start again', 'bắt đầu lại')], ['à tous', L('to everyone', 'cả lớp, mọi người')]] },
        mcq('w11d01-l-q1', 'listening', 'futur-proche', L('What is Sofia going to do?', 'Sofia sẽ làm gì?'), ['Stay in Lyon', 'Go to Madrid to see her sister', 'Work at the hospital'], 1, L('je vais aller à Madrid… avec ma sœur.', 'je vais aller à Madrid… avec ma sœur.'), { optionsVi: ['Ở lại Lyon', 'Đi Madrid thăm chị gái', 'Làm việc ở bệnh viện'] }),
        mcq('w11d01-l-q2', 'listening', 'futur-proche', L('Is Minh going to travel?', 'Minh có đi du lịch không?'), ['Yes, to Hue', 'No, he’s going to stay in Lyon and work', 'Yes, to Madrid'], 1, L('je ne vais pas voyager… rester à Lyon et travailler.', 'je ne vais pas voyager… rester à Lyon et travailler.'), { optionsVi: ['Có, về Huế', 'Không, anh ấy sẽ ở lại Lyon và làm việc', 'Có, đi Madrid'] }),
        mcq('w11d01-l-q3', 'listening', 'futur-proche', L('What is Linh going to do on the 25th?', 'Linh sẽ làm gì vào ngày 25?'), ['Phone her family in Hanoi', 'Go to Hanoi', 'Work'], 0, L('je vais téléphoner à ma famille à Hanoï.', 'je vais téléphoner à ma famille à Hanoï.'), { optionsVi: ['Gọi điện cho gia đình ở Hà Nội', 'Về Hà Nội', 'Làm việc'] }),
        mcq('w11d01-l-q4', 'listening', 'dates', L('When does the class start again?', 'Khi nào lớp học lại?'), ['Monday 4 January', 'Wednesday 6 January', 'Monday 14 January'], 0, L('le lundi 4 janvier.', 'le lundi 4 janvier.'), { optionsVi: ['Thứ hai 4 tháng một', 'Thứ tư 6 tháng một', 'Thứ hai 14 tháng một'] }),
        mcq('w11d01-l-q5', 'listening', 'futur-proche', L('Listen. Present or near future?', 'Nghe. Hiện tại hay tương lai gần?'), ['present', 'near future'], 1, L('vais + manger: near future.', 'vais + manger: tương lai gần.'), { audio: 'Je vais manger au restaurant.', optionsVi: ['hiện tại', 'tương lai gần'] }),
        mcq('w11d01-l-q6', 'listening', 'futur-proche', L('Listen. Present or near future?', 'Nghe. Hiện tại hay tương lai gần?'), ['present', 'near future'], 0, L('Only one verb: je mange (present).', 'Chỉ có một động từ: je mange (hiện tại).'), { audio: 'Je mange au restaurant.', optionsVi: ['hiện tại', 'tương lai gần'] }),
        dictation('w11d01-l-dict1', 'Demain, nous allons visiter le musée.', L('allons with two l; visiter in the infinitive (-er).', 'allons có hai chữ l; visiter ở dạng nguyên mẫu (-er).')),
      ],
    },
    {
      id: 'w11d01-produce', type: 'production', skill: 'writing', minutes: { 45: 7, 60: 9 }, outcomes: ['o-futur-proche', 'o-time-future'],
      title: L('Writing and speaking: your plans', 'Viết và nói: dự định của bạn'),
      steps: [
        { id: 'w11d01-w1', kind: 'write', skill: 'writing',
          prompt: L('Write 3 sentences about your plans: this evening, this weekend, and the next holidays (one sentence negative).', 'Viết 3 câu về dự định của bạn: tối nay, cuối tuần này, và kỳ nghỉ tới (một câu ở dạng phủ định).'),
          model: 'Ce soir, je vais cuisiner avec ma sœur. Ce week-end, je ne vais pas travailler : je vais aller au cinéma. Pendant les vacances, nous allons visiter Paris.',
          hints: [{ re: '\\b(vais|vas|va|allons|allez|vont) (ne |n[’\'])?[a-zéèêâîôç]+(er|ir|re)\\b', label: L('aller + infinitive.', 'Đã có aller + động từ nguyên mẫu.'), miss: L('Use aller + infinitive: je vais visiter…', 'Dùng aller + động từ nguyên mẫu: je vais visiter…') },
            { re: "\\b(ne|n['’])\\s?(vais|vas|va|allons|allez|vont)\\s+pas\\b", label: L('A negative.', 'Đã có câu phủ định.'), miss: L('Add a negative: je ne vais pas travailler.', 'Thêm câu phủ định: je ne vais pas travailler.') }],
          checklist: [L('aller in the present + an infinitive (visiter, faire, prendre).', 'aller ở hiện tại + động từ nguyên mẫu (visiter, faire, prendre).'), L('ne… pas around aller.', 'ne… pas bao quanh aller.')] },
        { id: 'w11d01-s1', kind: 'speak', skill: 'speaking', optional45: true,
          prompt: L('A friend asks about your weekend plans. Answer with two plans.', 'Một người bạn hỏi dự định cuối tuần của bạn. Trả lời với hai dự định.'),
          question: 'Qu’est-ce que tu vas faire ce week-end ?', reference: 'Samedi, je vais faire du sport, et dimanche, je vais cuisiner avec des amis.' },
      ],
    },
    {
      id: 'w11d01-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 5, 60: 8 }, outcomes: ['o-futur-proche'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        match('w11d01-c1', 'grammar', 'futur-proche', L('Match each subject with the right form of aller.', 'Nối mỗi chủ ngữ với dạng đúng của aller.'),
          [['je', L('vais manger', 'vais manger')], ['tu', L('vas manger', 'vas manger')], ['nous', L('allons manger', 'allons manger')], ['ils', L('vont manger', 'vont manger')]],
          L('Only aller changes; the infinitive stays.', 'Chỉ aller thay đổi; động từ nguyên mẫu giữ nguyên.')),
        mcq('w11d01-c2', 'vocabulary', 'plans', L('“The day after tomorrow” is…', '“Ngày kia” là…'), ['après-demain', 'demain', 'ce soir'], 0, L('après-demain.', 'après-demain.')),
        mcq('w11d01-c3', 'grammar', 'vouloir-pouvoir', L('Review from week 10: Tu … payer par carte ? (pouvoir)', 'Ôn tuần 10: Tu … payer par carte ? (pouvoir)'), ['peut', 'peux', 'pouvez'], 1, L('tu peux.', 'tu peux.')),
      ],
    },
  ],
};

day.provenance.created = '2026-11-30';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-11-30', by: 'Claude (AI acting as French teacher) + automated QA', notes: "Two items used verbs not yet taught (partir in a match, venir in a review item); replaced. A distractor (“la prochaine semaine dernière”) was not a real phrase; replaced. A checklist line that the spell-checker could not read rewritten. Checked: aller + infinitive, ne… pas around aller, je vais aller, present vs near future; Monday 4 January 2027 is a Monday." };

require('./_culture')(day);
module.exports = day;
