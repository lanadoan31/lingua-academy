// Week 6 · Day 1 — Numbers 70–100; days of the week. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const day_ = (id, fr, ipa, en, vi, ex, exEn, exVi) => ({ id, fr, pos: 'noun', gender: 'm', article: 'le', plural: fr + 's', ipa, en, vi, ex: { fr: ex, en: exEn, vi: exVi }, note: null });
const vocabulary = [
  day_('v-lundi', 'lundi', 'lœ̃.di', 'Monday', 'thứ Hai', 'Le lundi, je travaille au bureau.', 'On Mondays, I work at the office.', 'Thứ Hai nào tôi cũng làm việc ở văn phòng.'),
  day_('v-mardi', 'mardi', 'maʁ.di', 'Tuesday', 'thứ Ba', 'Mardi, je travaille à la maison.', 'On Tuesday, I’m working at home.', 'Thứ Ba này, tôi làm việc ở nhà.'),
  day_('v-mercredi', 'mercredi', 'mɛʁ.kʁə.di', 'Wednesday', 'thứ Tư', 'Le cours de français est le mercredi.', 'The French class is on Wednesdays.', 'Lớp tiếng Pháp học vào thứ Tư.'),
  day_('v-jeudi', 'jeudi', 'ʒø.di', 'Thursday', 'thứ Năm', 'Jeudi, je regarde un film.', 'On Thursday, I’m watching a film.', 'Thứ Năm này, tôi xem phim.'),
  day_('v-vendredi', 'vendredi', 'vɑ̃.dʁə.di', 'Friday', 'thứ Sáu', 'Le vendredi soir, Karim travaille.', 'On Friday evenings, Karim works.', 'Tối thứ Sáu nào Karim cũng làm việc.'),
  day_('v-samedi', 'samedi', 'sam.di', 'Saturday', 'thứ Bảy', 'Samedi, Léa danse avec Sofia.', 'On Saturday, Léa is dancing with Sofia.', 'Thứ Bảy này, Léa đi nhảy với Sofia.'),
  day_('v-dimanche', 'dimanche', 'di.mɑ̃ʃ', 'Sunday', 'Chủ nhật', 'Le dimanche, je téléphone à ma famille.', 'On Sundays, I phone my family.', 'Chủ nhật nào tôi cũng gọi điện cho gia đình.'),
  { id: 'v-aujourdhui', fr: 'aujourd’hui', pos: 'adverb', ipa: 'o.ʒuʁ.dɥi', en: 'today', vi: 'hôm nay',
    ex: { fr: 'Aujourd’hui, c’est lundi.', en: 'Today is Monday.', vi: 'Hôm nay là thứ Hai.' }, note: L('Written with an apostrophe, as one word.', 'Viết có dấu lược, như một từ.') },
  { id: 'v-jour', fr: 'jour', pos: 'noun', gender: 'm', article: 'le', plural: 'jours', ipa: 'ʒuʁ', en: 'day', vi: 'ngày',
    ex: { fr: 'Il y a sept jours dans une semaine.', en: 'There are seven days in a week.', vi: 'Một tuần có bảy ngày.' },
    note: L('You know bonjour: “good day”. journée (week 1) is the day as a stretch of time.', 'Bạn đã biết bonjour: “ngày tốt lành”. journée (tuần 1) là ngày như một khoảng thời gian.') },
];
vocabulary.find(v => v.id === 'v-lundi').note = L('Days have no capital letter in French and are masculine: le lundi.', 'Trong tiếng Pháp, tên các ngày không viết hoa và là giống đực: le lundi.');

const day = {
  ...meta(6, 1, 'a1', L('Numbers 70–100 and the days of the week', 'Số từ 70 đến 100 và các ngày trong tuần')),
  prerequisites: ['fr-a1-w05-d06'],
  outcomes: [
    { id: 'o-num100', ...L('Say, write and understand numbers from 70 to 100.', 'Nói, viết và hiểu các số từ 70 đến 100.') },
    { id: 'o-days', ...L('Name the days of the week and say when you do things.', 'Gọi tên các ngày trong tuần và nói khi nào bạn làm việc gì.') },
    { id: 'o-le-lundi', ...L('Tell the difference between lundi (this Monday) and le lundi (every Monday).', 'Phân biệt lundi (thứ Hai này) và le lundi (mọi thứ Hai).') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w06d01-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 6, 60: 8 }, outcomes: ['o-days'],
      title: L('New words: the days of the week', 'Từ mới: các ngày trong tuần'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w06d01-v-match', 'vocabulary', 'days', L('Match each day with its meaning.', 'Nối mỗi ngày với nghĩa của nó.'),
          [['lundi', L('Monday', 'thứ Hai')], ['mardi', L('Tuesday', 'thứ Ba')], ['mercredi', L('Wednesday', 'thứ Tư')],
           ['jeudi', L('Thursday', 'thứ Năm')], ['vendredi', L('Friday', 'thứ Sáu')], ['dimanche', L('Sunday', 'Chủ nhật')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w06d01-v-e1', 'vocabulary', 'days', L('Which day comes after vendredi?', 'Ngày nào đứng sau vendredi?'), ['jeudi', 'samedi', 'dimanche'], 1, L('vendredi → samedi → dimanche.', 'vendredi → samedi → dimanche.')),
      ],
    },
    {
      id: 'w06d01-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 14, 60: 18 }, outcomes: ['o-num100', 'o-le-lundi'],
      title: L('Grammar: counting from 70 to 100', 'Ngữ pháp: đếm từ 70 đến 100'),
      grammarTopic: { id: 'g-numbers-100', level: 'a1', title: L('Numbers 70–100; lundi or le lundi', 'Số từ 70 đến 100; lundi hay le lundi') },
      steps: [
        info('w06d01-g-i1', L('French counts in twenties from 70', 'Từ 70, tiếng Pháp đếm theo hai mươi'), [
          { t: 'objective', text: L('By the end of this lesson you can understand prices, ages and phone numbers up to 100.', 'Cuối bài, bạn có thể hiểu giá tiền, tuổi và số điện thoại đến 100.') },
          { t: 'table', head: [L('Number', 'Số'), L('French', 'Tiếng Pháp'), L('Literally', 'Nghĩa đen')], rows: [
            ['70', 'soixante-dix', L('60 + 10', '60 + 10')], ['71', 'soixante et onze', L('60 and 11', '60 và 11')], ['75', 'soixante-quinze', L('60 + 15', '60 + 15')],
            ['80', 'quatre-vingts', L('4 × 20', '4 × 20')], ['81', 'quatre-vingt-un', L('4 × 20 + 1', '4 × 20 + 1')], ['90', 'quatre-vingt-dix', L('4 × 20 + 10', '4 × 20 + 10')],
            ['99', 'quatre-vingt-dix-neuf', L('4 × 20 + 19', '4 × 20 + 19')], ['100', 'cent', L('100', '100')]] },
          { t: 'tip', text: L('quatre-vingts takes an -s only when nothing follows: quatre-vingts (80) but quatre-vingt-trois (83). 71 has et (soixante et onze); 81 and 91 do not (quatre-vingt-un, quatre-vingt-onze).', 'quatre-vingts chỉ có -s khi không có gì đi sau: quatre-vingts (80) nhưng quatre-vingt-trois (83). 71 có et (soixante et onze); 81 và 91 thì không (quatre-vingt-un, quatre-vingt-onze).') },
          { t: 'p', text: L('Since a 1990 spelling reform, hyphens everywhere are also correct: soixante-et-onze. In Belgium and Switzerland, people say septante (70) and nonante (90); in parts of Switzerland, also huitante (80).', 'Từ cải cách chính tả năm 1990, viết gạch nối ở mọi chỗ cũng đúng: soixante-et-onze. Ở Bỉ và Thụy Sĩ, người ta nói septante (70) và nonante (90); ở một số vùng Thụy Sĩ, còn nói huitante (80).') },
        ]),
        info('w06d01-g-i2', L('lundi or le lundi?', 'lundi hay le lundi?'), [
          { t: 'examples', rows: [
            ['Lundi, je travaille.', L('On Monday (this coming Monday), I’m working.', 'Thứ Hai này, tôi làm việc.')],
            ['Le lundi, je travaille.', L('On Mondays (every Monday), I work.', 'Thứ Hai nào tôi cũng làm việc.')],
            ['Aujourd’hui, c’est jeudi.', L('Today is Thursday.', 'Hôm nay là thứ Năm.')]] },
          { t: 'compare', text: L('English says “on Monday”; French uses no preposition: lundi. Days have no capital letter.', 'Tiếng Anh nói “on Monday”; tiếng Pháp không dùng giới từ: lundi. Tên các ngày không viết hoa.') },
          { t: 'mistakes', rows: [
            ['quatre-vingt', 'quatre-vingts', L('80 on its own takes -s.', 'Số 80 đứng một mình có -s.')],
            ['quatre-vingts-cinq', 'quatre-vingt-cinq', L('No -s when another number follows.', 'Không có -s khi có số khác đi sau.')],
            ['Je travaille sur lundi.', 'Je travaille lundi.', L('No preposition before a day.', 'Không có giới từ trước tên ngày.')]] },
        ]),
        text('w06d01-g-e1', 'vocabulary', 'numbers', L('Write 70 in letters.', 'Viết số 70 bằng chữ.'), ['soixante-dix'], L('60 + 10: soixante-dix.', '60 + 10: soixante-dix.')),
        text('w06d01-g-e2', 'vocabulary', 'numbers', L('Write 80 in letters.', 'Viết số 80 bằng chữ.'), ['quatre-vingts'], L('4 × 20, with -s: quatre-vingts.', '4 × 20, có -s: quatre-vingts.')),
        text('w06d01-g-e3', 'vocabulary', 'numbers', L('Write 71 in letters.', 'Viết số 71 bằng chữ.'), ['soixante et onze', 'soixante-et-onze'], L('soixante et onze (or soixante-et-onze).', 'soixante et onze (hoặc soixante-et-onze).')),
        text('w06d01-g-e4', 'vocabulary', 'numbers', L('Write 92 in letters.', 'Viết số 92 bằng chữ.'), ['quatre-vingt-douze'], L('4 × 20 + 12: quatre-vingt-douze — no -s on vingt.', '4 × 20 + 12: quatre-vingt-douze — vingt không có -s.')),
        mcq('w06d01-g-e5', 'vocabulary', 'numbers', L('quatre-vingt-quinze = ?', 'quatre-vingt-quinze = ?'), ['95', '85', '75'], 0, L('4 × 20 + 15 = 95.', '4 × 20 + 15 = 95.')),
        mcq('w06d01-g-e6', 'vocabulary', 'numbers', L('soixante-dix-huit = ?', 'soixante-dix-huit = ?'), ['78', '68', '98'], 0, L('60 + 18 = 78.', '60 + 18 = 78.')),
        mcq('w06d01-g-e7', 'grammar', 'numbers', L('Which spelling is correct for 84?', 'Cách viết nào đúng cho số 84?'), ['quatre-vingts-quatre', 'quatre-vingt-quatre'], 1, L('No -s on vingt when a number follows.', 'vingt không có -s khi có số đi sau.')),
        mcq('w06d01-g-e8', 'grammar', 'days', L('“On Saturdays, I dance.”', '“Thứ Bảy nào tôi cũng đi nhảy.”'), ['Le samedi, je danse.', 'Samedi, je danse.', 'Sur samedi, je danse.'], 0, L('Every Saturday: le samedi.', 'Mọi thứ Bảy: le samedi.')),
        text('w06d01-g-e9', 'grammar', 'days', L('Translate: “Today is Wednesday.”', 'Dịch: “Hôm nay là thứ Tư.”'), ['Aujourd’hui, c’est mercredi.', 'Aujourd’hui c’est mercredi.', 'Aujourd’hui, nous sommes mercredi.', 'Nous sommes mercredi.', 'On est mercredi.', 'Aujourd’hui, on est mercredi.', 'On est mercredi aujourd’hui.', 'Nous sommes mercredi aujourd’hui.', 'C’est mercredi aujourd’hui.'], L('Aujourd’hui, c’est mercredi. (Also: Nous sommes mercredi.)', 'Aujourd’hui, c’est mercredi. (Cũng có thể: Nous sommes mercredi.)')),
      ],
    },
    {
      id: 'w06d01-numbers', type: 'pronunciation', skill: 'pronunciation', minutes: { 45: 10, 60: 13 }, outcomes: ['o-num100'],
      title: L('Numbers 70 to 100 by ear', 'Nghe số từ 70 đến 100'),
      steps: [
        info('w06d01-n-i1', L('Listen for the first word', 'Nghe từ đầu tiên'), [
          { t: 'p', text: L('soixante… starts every number from 60 to 79; quatre-vingt… starts every number from 80 to 99. Listen to the first word, then add.', 'soixante… mở đầu mọi số từ 60 đến 79; quatre-vingt… mở đầu mọi số từ 80 đến 99. Nghe từ đầu tiên, rồi cộng thêm.') },
          { t: 'say', items: [['soixante-dix', 'swa.sɑ̃t.dis'], ['soixante et onze', 'swa.sɑ̃.te.ɔ̃z'], ['quatre-vingts', 'ka.tʁə.vɛ̃'], ['quatre-vingt-un', 'ka.tʁə.vɛ̃.ɛ̃'], ['quatre-vingt-dix', 'ka.tʁə.vɛ̃.dis'], ['cent', 'sɑ̃']] },
          { t: 'tip', text: L('The t of vingt is silent in quatre-vingts and quatre-vingt-un: [ka.tʁə.vɛ̃.ɛ̃]. (From 21 to 29 it is pronounced: vingt et un [vɛ̃.te.ɛ̃], vingt-deux [vɛ̃t.dø].)', 'Chữ t của vingt không đọc trong quatre-vingts và quatre-vingt-un: [ka.tʁə.vɛ̃.ɛ̃]. (Từ 21 đến 29, chữ t được đọc: vingt et un [vɛ̃.te.ɛ̃], vingt-deux [vɛ̃t.dø].)') },
        ]),
        { id: 'w06d01-n-rep', kind: 'repeat', heading: L('Listen and repeat', 'Nghe và nhắc lại'), items: [
          { fr: 'soixante-dix, soixante et onze, soixante-douze', ipa: 'swa.sɑ̃t.dis swa.sɑ̃.te.ɔ̃z swa.sɑ̃t.duz' },
          { fr: 'quatre-vingts, quatre-vingt-un, quatre-vingt-deux', ipa: 'ka.tʁə.vɛ̃ ka.tʁə.vɛ̃.ɛ̃ ka.tʁə.vɛ̃.dø' },
          { fr: 'quatre-vingt-dix, quatre-vingt-onze, cent', ipa: 'ka.tʁə.vɛ̃.dis ka.tʁə.vɛ̃.ɔ̃z sɑ̃' },
          { fr: 'lundi, mardi, mercredi, jeudi, vendredi, samedi, dimanche', ipa: 'lœ̃.di maʁ.di mɛʁ.kʁə.di ʒø.di vɑ̃.dʁə.di sam.di di.mɑ̃ʃ' }] },
        mcq('w06d01-n-l1', 'listening', 'numbers', L('Listen. Which number do you hear?', 'Nghe. Bạn nghe thấy số nào?'), ['65', '75', '95'], 1, L('soixante-quinze = 75.', 'soixante-quinze = 75.'), { audio: 'soixante-quinze' }),
        mcq('w06d01-n-l2', 'listening', 'numbers', L('Listen. Which number do you hear?', 'Nghe. Bạn nghe thấy số nào?'), ['97', '87', '77'], 0, L('quatre-vingt-dix-sept = 97.', 'quatre-vingt-dix-sept = 97.'), { audio: 'quatre-vingt-dix-sept' }),
        mcq('w06d01-n-l3', 'listening', 'numbers', L('Listen. Which number do you hear?', 'Nghe. Bạn nghe thấy số nào?'), ['24', '64', '84'], 2, L('quatre-vingt-quatre = 84.', 'quatre-vingt-quatre = 84.'), { audio: 'quatre-vingt-quatre' }),
        mcq('w06d01-n-l4', 'listening', 'days', L('Listen. Which day do you hear?', 'Nghe. Bạn nghe thấy ngày nào?'), ['mardi', 'mercredi', 'vendredi'], 2, L('vendredi [vɑ̃.dʁə.di].', 'vendredi [vɑ̃.dʁə.di].'), { audio: 'Le vendredi, je travaille.' }),
        text('w06d01-n-w1', 'listening', 'numbers', L('Listen and write the number in digits.', 'Nghe và viết số bằng chữ số.'), ['91'], L('quatre-vingt-onze = 91.', 'quatre-vingt-onze = 91.'), { audio: 'quatre-vingt-onze' }),
      ],
    },
    {
      id: 'w06d01-listen', type: 'listening', skill: 'listening', minutes: { 45: 5, 60: 7 }, outcomes: ['o-num100', 'o-days'],
      title: L('Listening: a phone number', 'Nghe: một số điện thoại'),
      steps: [
        { id: 'w06d01-l-d1', kind: 'dialogue', heading: L('After class', 'Sau giờ học'), context: L('Anna, a classmate, asks Sofia for her phone number.', 'Anna, một bạn cùng lớp, hỏi số điện thoại của Sofia.'), lines: [
          { sp: 'Anna', fr: 'Sofia, c’est quoi, ton numéro de téléphone ?', en: 'Sofia, what’s your phone number?', vi: 'Sofia ơi, số điện thoại của bạn là gì?' },
          { sp: 'Sofia', fr: 'C’est le zéro six, soixante-douze, quatre-vingt-cinq, quatre-vingt-onze, quarante.', en: 'It’s zero six, seventy-two, eighty-five, ninety-one, forty.', vi: 'Số của mình là không sáu, bảy mươi hai, tám mươi lăm, chín mươi mốt, bốn mươi.' },
          { sp: 'Anna', fr: 'Merci ! Le cours est mercredi ?', en: 'Thanks! Is the class on Wednesday?', vi: 'Cảm ơn! Thứ Tư này có lớp phải không?' },
          { sp: 'Sofia', fr: 'Oui, le lundi et le mercredi. Moi, le jeudi, je travaille à l’hôpital.', en: 'Yes, on Mondays and Wednesdays. On Thursdays, I work at the hospital.', vi: 'Ừ, thứ Hai và thứ Tư hằng tuần. Còn mình thì thứ Năm nào cũng làm ở bệnh viện.' }],
          glossary: [['C’est quoi, ton numéro ?', L('What’s your number? (informal)', 'Số của bạn là gì? (thân mật)')], ['zéro six…', L('French phone numbers are read in pairs of digits.', 'Số điện thoại Pháp được đọc theo từng cặp chữ số.')]] },
        mcq('w06d01-l-q1', 'listening', 'numbers', L('What is Sofia’s number?', 'Số điện thoại của Sofia là gì?'), ['06 72 85 91 40', '06 62 75 81 40', '06 72 95 91 14'], 0, L('zéro six, soixante-douze, quatre-vingt-cinq, quatre-vingt-onze, quarante.', 'zéro six, soixante-douze, quatre-vingt-cinq, quatre-vingt-onze, quarante.')),
        mcq('w06d01-l-q2', 'listening', 'days', L('When is the French class?', 'Lớp tiếng Pháp học vào khi nào?'), ['On Thursdays', 'On Mondays and Wednesdays', 'On Saturdays'], 1,
          L('le lundi et le mercredi — every Monday and Wednesday.', 'le lundi et le mercredi — thứ Hai và thứ Tư hằng tuần.'), { optionsVi: ['Thứ Năm hằng tuần', 'Thứ Hai và thứ Tư hằng tuần', 'Thứ Bảy hằng tuần'] }),
        dictation('w06d01-l-dict1', 'Le cours est le lundi et le mercredi.', L('le lundi, le mercredi: every week; no capital letters.', 'le lundi, le mercredi: hằng tuần; không viết hoa.')),
      ],
    },
    {
      id: 'w06d01-produce', type: 'production', skill: 'writing', minutes: { 45: 5, 60: 7 }, outcomes: ['o-days', 'o-le-lundi'],
      title: L('Writing and speaking: your week', 'Viết và nói: tuần của bạn'),
      steps: [
        { id: 'w06d01-w1', kind: 'write', skill: 'writing',
          prompt: L('Write 3 sentences: what you do on three days of your usual week (le lundi…, le samedi…).', 'Viết 3 câu: bạn làm gì vào ba ngày trong tuần bình thường (le lundi…, le samedi…).'),
          model: 'Le lundi, je travaille au bureau. Le mercredi soir, j’étudie le français. Le dimanche, je reste à la maison et je cuisine.',
          hints: [
            { re: '\\ble (lundi|mardi|mercredi|jeudi|vendredi|samedi|dimanche)\\b', label: L('A habit with le + day.', 'Đã có thói quen với le + ngày.'), miss: L('Use le + day for habits: le lundi…', 'Dùng le + ngày để nói thói quen: le lundi…') },
            { re: '\\b(je|j[’\'])\\s?[a-zéèêç]+e\\b', label: L('A verb with je / j’.', 'Đã có động từ với je / j’.'), miss: L('Say what you do: je travaille, j’étudie…', 'Nói bạn làm gì: je travaille, j’étudie…') }],
          checklist: [L('Days without capital letters.', 'Tên ngày không viết hoa.'), L('le + day = every week.', 'le + ngày = hằng tuần.'), L('No preposition before the day.', 'Không có giới từ trước tên ngày.')] },
        { id: 'w06d01-s1', kind: 'speak', skill: 'speaking', optional45: true,
          prompt: L('Give your phone number in French, in pairs of digits (you can invent one).', 'Đọc số điện thoại của bạn bằng tiếng Pháp, theo từng cặp chữ số (có thể tự nghĩ ra).'),
          question: 'C’est quoi, ton numéro de téléphone ?', reference: 'C’est le zéro six, quatre-vingt-dix-huit, soixante-seize, trente et un, quinze.' },
      ],
    },
    {
      id: 'w06d01-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 5, 60: 7 }, outcomes: ['o-num100'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        match('w06d01-c1', 'vocabulary', 'numbers', L('Match each number with its French name.', 'Nối mỗi số với tên tiếng Pháp của nó.'),
          [['70', L('soixante-dix', 'soixante-dix')], ['80', L('quatre-vingts', 'quatre-vingts')], ['90', L('quatre-vingt-dix', 'quatre-vingt-dix')], ['100', L('cent', 'cent')], ['77', L('soixante-dix-sept', 'soixante-dix-sept')]],
          L('60 + 10, 4 × 20, 4 × 20 + 10, cent.', '60 + 10, 4 × 20, 4 × 20 + 10, cent.')),
        text('w06d01-c2', 'vocabulary', 'numbers', L('Write 99 in letters.', 'Viết số 99 bằng chữ.'), ['quatre-vingt-dix-neuf'], L('4 × 20 + 19: quatre-vingt-dix-neuf.', '4 × 20 + 19: quatre-vingt-dix-neuf.')),
        mcq('w06d01-c3', 'grammar', 'possessives', L('Review from week 5: Sofia et … numéro de téléphone', 'Ôn tuần 5: Sofia et … numéro de téléphone'), ['sa', 'son', 'ses'], 1, L('numéro is masculine: son numéro.', 'numéro là giống đực: son numéro.')),
      ],
    },
  ],
};

day.provenance.created = '2026-11-30';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-11-30', by: 'Claude (AI acting as French teacher) + automated QA', notes: "Sofia answered “what is your number?” with “Oui :”; now “C’est le zéro six…” (also in the speaking model). Answer positions rebalanced (67% → 42%). Checked: 71 soixante et onze vs 81 quatre-vingt-un, quatre-vingts / quatre-vingt-trois, Belgian and Swiss septante / nonante (huitante in parts of Switzerland), 1990 hyphen spelling accepted." };

require('./_culture')(day);
module.exports = day;
