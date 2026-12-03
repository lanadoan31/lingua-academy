// Week 2 · Day 1 — Avoir, numbers 0–20 and age. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-avoir', fr: 'avoir', pos: 'verb', ipa: 'a.vwaʁ', en: 'to have', vi: 'có',
    ex: { fr: 'J’ai un frère.', en: 'I have a brother.', vi: 'Tôi có một anh/em trai.' },
    conj: L('j’ai, tu as, il/elle/on a, nous avons, vous avez, ils/elles ont', 'j’ai, tu as, il/elle/on a, nous avons, vous avez, ils/elles ont'), note: null },
  { id: 'v-an', fr: 'an', pos: 'noun', gender: 'm', article: 'l’', plural: 'ans', ipa: 'ɑ̃', en: 'year (in ages and counting)', vi: 'năm (khi nói tuổi, đếm năm)',
    ex: { fr: 'Il a vingt ans.', en: 'He is twenty (years old).', vi: 'Anh ấy hai mươi tuổi.' },
    note: L('Always say ans after the number: j’ai 20 ans, never just j’ai 20.', 'Luôn nói ans sau con số: j’ai 20 ans, không bao giờ chỉ nói j’ai 20.') },
  { id: 'v-age', fr: 'âge', pos: 'noun', gender: 'm', article: 'l’', plural: 'âges', ipa: 'ɑʒ', en: 'age', vi: 'tuổi',
    ex: { fr: 'Quel est ton âge ?', en: 'What is your age?', vi: 'Bạn bao nhiêu tuổi?' }, note: null },
  { id: 'v-quelage', fr: 'Tu as quel âge ?', pos: 'expression', ipa: 'ty a kɛ.l‿ɑʒ', en: 'How old are you? (informal)', vi: 'Bạn bao nhiêu tuổi? (thân mật)',
    ex: { fr: '— Tu as quel âge ? — J’ai dix-neuf ans.', en: '— How old are you? — I’m nineteen.', vi: '— Bạn bao nhiêu tuổi? — Mình mười chín tuổi.' },
    note: L('Polite: Vous avez quel âge ? or Quel âge avez-vous ? Asking an adult’s age can be impolite in France outside forms and friends.', 'Lịch sự: Vous avez quel âge ? hoặc Quel âge avez-vous ? Ở Pháp, hỏi tuổi người lớn có thể bị coi là bất lịch sự, trừ khi điền biểu mẫu hoặc giữa bạn bè.') },
  { id: 'v-frere', fr: 'frère', pos: 'noun', gender: 'm', article: 'le', plural: 'frères', ipa: 'fʁɛʁ', en: 'brother', vi: 'anh trai, em trai',
    ex: { fr: 'Mon frère a quinze ans.', en: 'My brother is fifteen.', vi: 'Em trai tôi mười lăm tuổi.' },
    note: L('French doesn’t mark older or younger: say grand frère (older) or petit frère (younger) if needed.', 'Tiếng Pháp không phân biệt anh hay em: nói grand frère (anh) hoặc petit frère (em) khi cần.') },
  { id: 'v-soeur', fr: 'sœur', pos: 'noun', gender: 'f', article: 'la', plural: 'sœurs', ipa: 'sœʁ', en: 'sister', vi: 'chị gái, em gái',
    ex: { fr: 'J’ai deux sœurs.', en: 'I have two sisters.', vi: 'Tôi có hai chị/em gái.' },
    note: L('œ is one letter: o and e joined together.', 'œ là một chữ: o và e viết dính liền.') },
  { id: 'v-enfant', fr: 'enfant', pos: 'noun', gender: 'mf', article: 'l’', plural: 'enfants', ipa: 'ɑ̃.fɑ̃', en: 'child (un enfant, une enfant)', vi: 'con, đứa trẻ (un enfant, une enfant)',
    ex: { fr: 'Ils ont trois enfants.', en: 'They have three children.', vi: 'Họ có ba người con.' },
    note: L('un enfant (boy) or une enfant (girl); the word doesn’t change.', 'un enfant (bé trai) hoặc une enfant (bé gái); từ không đổi.') },
  { id: 'v-chat', fr: 'chat', pos: 'noun', gender: 'm', article: 'le', plural: 'chats', ipa: 'ʃa', en: 'cat', vi: 'con mèo',
    ex: { fr: 'Elle a un chat.', en: 'She has a cat.', vi: 'Cô ấy có một con mèo.' }, note: L('The t is silent.', 'Chữ t không đọc.') },
  { id: 'v-chien', fr: 'chien', pos: 'noun', gender: 'm', article: 'le', plural: 'chiens', ipa: 'ʃjɛ̃', en: 'dog', vi: 'con chó',
    ex: { fr: 'Nous avons un chien.', en: 'We have a dog.', vi: 'Chúng tôi có một con chó.' }, note: null },
  { id: 'v-combien', fr: 'combien', pos: 'adverb', ipa: 'kɔ̃.bjɛ̃', en: 'how many, how much', vi: 'bao nhiêu',
    ex: { fr: 'Tu as combien de frères ?', en: 'How many brothers do you have?', vi: 'Bạn có bao nhiêu anh em trai?' },
    note: L('combien de + noun: combien de sœurs ?', 'combien de + danh từ: combien de sœurs ?') },
];

const day = {
  ...meta(2, 1, 'a1', L('Avoir, numbers 0–20 and age', 'Avoir, số từ 0 đến 20 và tuổi')),
  prerequisites: ['fr-a1-w01-d06'],
  outcomes: [
    { id: 'o-avoir', ...L('Conjugate avoir in the present and tell it apart from être.', 'Chia động từ avoir ở thì hiện tại và phân biệt với être.') },
    { id: 'o-num20', ...L('Count from 0 to 20 and understand these numbers when you hear them.', 'Đếm từ 0 đến 20 và hiểu các số này khi nghe.') },
    { id: 'o-age', ...L('Say your age and ask someone’s age with avoir.', 'Nói tuổi của mình và hỏi tuổi người khác với avoir.') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w02d01-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 6, 60: 8 }, outcomes: ['o-avoir', 'o-age'],
      title: L('New words: having, age and family', 'Từ mới: có, tuổi và gia đình'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w02d01-v-match', 'vocabulary', 'family', L('Match each French word with its meaning.', 'Nối mỗi từ tiếng Pháp với nghĩa của nó.'),
          [['le frère', L('the brother', 'anh/em trai')], ['la sœur', L('the sister', 'chị/em gái')], ['l’enfant', L('the child', 'đứa trẻ, người con')],
           ['le chien', L('the dog', 'con chó')], ['le chat', L('the cat', 'con mèo')], ['combien', L('how many', 'bao nhiêu')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w02d01-v-e1', 'vocabulary', 'age', L('Which question asks a friend’s age?', 'Câu hỏi nào hỏi tuổi một người bạn?'), ['Tu es d’où ?', 'Comment ça s’écrit ?', 'Tu as quel âge ?'], 2,
          L('Tu as quel âge ? — literally “you have what age?”', 'Tu as quel âge ? — nghĩa đen “bạn có tuổi nào?”')),
      ],
    },
    {
      id: 'w02d01-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 15, 60: 19 }, outcomes: ['o-avoir', 'o-age'],
      title: L('Grammar: avoir, and age with avoir', 'Ngữ pháp: avoir, và nói tuổi với avoir'),
      grammarTopic: { id: 'g-avoir-present', level: 'a1', title: L('Avoir in the present; age', 'Avoir ở thì hiện tại; tuổi') },
      steps: [
        info('w02d01-g-i1', L('Avoir: to have', 'Avoir: có'), [
          { t: 'objective', text: L('By the end of this lesson you can use every form of avoir and say how old you are.', 'Cuối bài, bạn có thể dùng mọi dạng của avoir và nói mình bao nhiêu tuổi.') },
          { t: 'p', text: L('Avoir is the second key verb of French, with être. It is irregular, so learn the forms by heart.', 'Avoir là động từ quan trọng thứ hai của tiếng Pháp, cùng với être. Đây là động từ bất quy tắc, nên hãy học thuộc các dạng.') },
          { t: 'conj', verb: 'avoir', rows: [
            ['j’ai', 'ʒe', L('I have', 'tôi có')], ['tu as', 'ty a', L('you have (informal)', 'bạn có (thân mật)')],
            ['il / elle / on a', 'i.l‿a', L('he / she has; we have', 'anh ấy / cô ấy có; chúng ta có')], ['nous avons', 'nu.z‿a.vɔ̃', L('we have', 'chúng tôi có')],
            ['vous avez', 'vu.z‿a.ve', L('you have (polite / plural)', 'ông/bà/các bạn có')], ['ils / elles ont', 'il.z‿ɔ̃', L('they have', 'họ có')]] },
          { t: 'tip', text: L('je becomes j’ before ai: j’ai. Never write je ai.', 'je thành j’ trước ai: j’ai. Không bao giờ viết je ai.') },
        ]),
        info('w02d01-g-i2', L('Ils sont or ils ont?', 'Ils sont hay ils ont?'), [
          { t: 'p', text: L('These two look and sound similar, but they are different verbs. Listen for the sound linking ils to the verb.', 'Hai dạng này trông và nghe giống nhau, nhưng là hai động từ khác nhau. Hãy nghe âm nối giữa ils và động từ.') },
          { t: 'table', head: [L('Form', 'Dạng'), L('Sound', 'Âm'), L('Meaning', 'Nghĩa')], rows: [
            ['ils sont', L('[il sɔ̃] — a hissing [s]', '[il sɔ̃] — âm [s] gió'), L('they are (être)', 'họ là (être)')],
            ['ils ont', L('[il zɔ̃] — a buzzing [z] from liaison', '[il zɔ̃] — âm [z] rung do nối âm'), L('they have (avoir)', 'họ có (avoir)')]] },
          { t: 'say', items: [['ils sont', 'il sɔ̃'], ['ils ont', 'il.z‿ɔ̃'], ['elles sont', 'ɛl sɔ̃'], ['elles ont', 'ɛl.z‿ɔ̃']] },
        ]),
        info('w02d01-g-i3', L('Age: French uses avoir', 'Tuổi: tiếng Pháp dùng avoir'), [
          { t: 'p', text: L('In French you “have” your years: avoir + number + ans.', 'Trong tiếng Pháp, bạn “có” số năm: avoir + số + ans.') },
          { t: 'examples', rows: [
            ['J’ai vingt ans.', L('I am twenty.', 'Tôi hai mươi tuổi.')],
            ['Tu as quel âge ?', L('How old are you?', 'Bạn bao nhiêu tuổi?')],
            ['Mon fils a un an.', L('My son is one.', 'Con trai tôi một tuổi.')]] },
          { t: 'compare', text: L('English says “I am 20” and Vietnamese says “Tôi 20 tuổi” without a verb. French needs avoir and the word ans.', 'Tiếng Anh nói “I am 20”, tiếng Việt nói “Tôi 20 tuổi” không cần động từ. Tiếng Pháp cần avoir và từ ans.') },
          { t: 'mistakes', rows: [
            ['Je suis vingt ans.', 'J’ai vingt ans.', L('Age takes avoir, not être.', 'Tuổi dùng avoir, không dùng être.')],
            ['J’ai vingt.', 'J’ai vingt ans.', L('Don’t forget ans.', 'Đừng quên ans.')],
            ['Je ai un frère.', 'J’ai un frère.', L('je → j’ before a vowel.', 'je → j’ trước nguyên âm.')],
            ['Ils sont deux enfants.', 'Ils ont deux enfants.', L('“to have children” is avoir.', '“có con” dùng avoir.')]] },
        ]),
        text('w02d01-g-e1', 'grammar', 'avoir', L('Complete with avoir: Nous ___ un chien.', 'Hoàn thành với avoir: Nous ___ un chien.'), ['avons'], L('nous avons', 'nous avons'), { frame: 'Nous ___ un chien.' }),
        text('w02d01-g-e2', 'grammar', 'avoir', L('Complete with avoir: Tu ___ quel âge ?', 'Hoàn thành với avoir: Tu ___ quel âge ?'), ['as'], L('tu as — with an s.', 'tu as — có chữ s.'), { frame: 'Tu ___ quel âge ?' }),
        text('w02d01-g-e3', 'grammar', 'avoir', L('Complete with avoir: Elles ___ deux enfants.', 'Hoàn thành với avoir: Elles ___ deux enfants.'), ['ont'], L('elles ont [ɛlzɔ̃]', 'elles ont [ɛlzɔ̃]'), { frame: 'Elles ___ deux enfants.' }),
        text('w02d01-g-e4', 'grammar', 'avoir', L('Complete with avoir: Vous ___ des frères ?', 'Hoàn thành với avoir: Vous ___ des frères ?'), ['avez'], L('vous avez', 'vous avez'), { frame: 'Vous ___ des frères ?' }),
        text('w02d01-g-e5', 'grammar', 'avoir', L('Complete with avoir: Il ___ un chat.', 'Hoàn thành với avoir: Il ___ un chat.'), ['a'], L('il a — one letter, no accent (à with an accent means “to/at”).', 'il a — một chữ, không dấu (à có dấu nghĩa là “ở/đến”).'), { frame: 'Il ___ un chat.' }),
        mcq('w02d01-g-e6', 'grammar', 'avoir', L('Which sentence means “They are students”?', 'Câu nào nghĩa là “Họ là sinh viên”?'), ['Ils ont étudiants.', 'Ils sont étudiants.'], 1, L('être: ils sont.', 'être: ils sont.')),
        mcq('w02d01-g-e7', 'grammar', 'age', L('Choose the correct sentence.', 'Chọn câu đúng.'), ['Je suis dix-huit ans.', 'J’ai dix-huit.', 'J’ai dix-huit ans.'], 2, L('avoir + number + ans.', 'avoir + số + ans.')),
        text('w02d01-g-e8', 'grammar', 'age', L('Translate: “I am nineteen.” (write the number in letters)', 'Dịch: “Tôi mười chín tuổi.” (viết số bằng chữ)'), ['J’ai dix-neuf ans.'], L('J’ai dix-neuf ans.', 'J’ai dix-neuf ans.')),
        order('w02d01-g-e9', 'grammar', 'age', L('Put the words in order: “How old are you?” (polite)', 'Sắp xếp các từ: “Ông/bà bao nhiêu tuổi?” (lịch sự)'),
          ['Vous', 'avez', 'quel', 'âge', '?'], L('Vous avez quel âge ? (or, more formal: Quel âge avez-vous ?)', 'Vous avez quel âge ? (hoặc trang trọng hơn: Quel âge avez-vous ?)'), ['âge', 'Vous', '?', 'quel', 'avez']),
        mcq('w02d01-g-e10', 'listening', 'avoir', L('Listen. Which do you hear?', 'Nghe. Bạn nghe thấy gì?'), ['ils sont', 'ils ont'], 1, L('You heard [ilzɔ̃]: the [z] of liaison means ils ont.', 'Bạn nghe [ilzɔ̃]: âm [z] nối âm cho biết đó là ils ont.'), { audio: 'Ils ont deux chats.' }),
        mcq('w02d01-g-e11', 'listening', 'avoir', L('Listen. Which do you hear?', 'Nghe. Bạn nghe thấy gì?'), ['elles sont', 'elles ont'], 0, L('You heard [ɛlsɔ̃] with [s]: elles sont.', 'Bạn nghe [ɛlsɔ̃] với âm [s]: elles sont.'), { audio: 'Elles sont à Paris.' }),
      ],
    },
    {
      id: 'w02d01-numbers', type: 'pronunciation', skill: 'pronunciation', minutes: { 45: 11, 60: 14 }, outcomes: ['o-num20'],
      title: L('Numbers 0 to 20', 'Số từ 0 đến 20'),
      steps: [
        info('w02d01-n-i1', L('Counting from 0 to 20', 'Đếm từ 0 đến 20'), [
          { t: 'table', head: [L('Number', 'Số'), L('French and pronunciation', 'Tiếng Pháp và cách đọc')], rows: [
            [L('0–5', '0–5'), L('zéro [ze.ʁo], un [ɛ̃], deux [dø], trois [tʁwa], quatre [katʁ], cinq [sɛ̃k]', 'zéro [ze.ʁo], un [ɛ̃], deux [dø], trois [tʁwa], quatre [katʁ], cinq [sɛ̃k]')],
            [L('6–10', '6–10'), L('six [sis], sept [sɛt], huit [ɥit], neuf [nœf], dix [dis]', 'six [sis], sept [sɛt], huit [ɥit], neuf [nœf], dix [dis]')],
            [L('11–16', '11–16'), L('onze [ɔ̃z], douze [duz], treize [tʁɛz], quatorze [ka.tɔʁz], quinze [kɛ̃z], seize [sɛz]', 'onze [ɔ̃z], douze [duz], treize [tʁɛz], quatorze [ka.tɔʁz], quinze [kɛ̃z], seize [sɛz]')],
            [L('17–20', '17–20'), L('dix-sept [di.sɛt], dix-huit [di.zɥit], dix-neuf [diz.nœf], vingt [vɛ̃]', 'dix-sept [di.sɛt], dix-huit [di.zɥit], dix-neuf [diz.nœf], vingt [vɛ̃]')]] },
          { t: 'tip', text: L('11 to 16 have their own names. From 17, French says “ten-seven”, “ten-eight”, “ten-nine”, with a hyphen.', 'Từ 11 đến 16 có tên riêng. Từ 17, tiếng Pháp nói “mười-bảy”, “mười-tám”, “mười-chín”, có dấu gạch nối.') },
          { t: 'p', text: L('The p of sept is silent. In vingt, both g and t are silent: [vɛ̃]. Un becomes une before a feminine noun: une sœur. (Some speakers say un as [œ̃]; most say [ɛ̃].)', 'Chữ p trong sept không đọc. Trong vingt, cả g và t đều không đọc: [vɛ̃]. Un thành une trước danh từ giống cái: une sœur. (Một số người đọc un là [œ̃]; đa số đọc [ɛ̃].)') },
        ]),
        info('w02d01-n-i2', L('Numbers before ans: liaison', 'Số đứng trước ans: nối âm'), [
          { t: 'p', text: L('Because ans starts with a vowel, the final consonant of the number is pronounced and linked to it. Some letters change sound.', 'Vì ans bắt đầu bằng nguyên âm, phụ âm cuối của số được đọc và nối vào. Một số chữ đổi âm.') },
          { t: 'say', items: [['un an', 'ɛ̃.n‿ɑ̃'], ['deux ans', 'dø.z‿ɑ̃'], ['trois ans', 'tʁwa.z‿ɑ̃'], ['six ans', 'si.z‿ɑ̃'], ['neuf ans', 'nœ.v‿ɑ̃'], ['dix ans', 'di.z‿ɑ̃'], ['vingt ans', 'vɛ̃.t‿ɑ̃']] },
          { t: 'tip', text: L('Two changes to remember: s and x sound [z] (deux ans, six ans, dix ans), and the f of neuf sounds [v] (neuf ans).', 'Hai thay đổi cần nhớ: s và x đọc là [z] (deux ans, six ans, dix ans), và f của neuf đọc là [v] (neuf ans).') },
        ]),
        { id: 'w02d01-n-rep', kind: 'repeat', heading: L('Listen and repeat', 'Nghe và nhắc lại'), items: [
          { fr: 'un, deux, trois, quatre, cinq', ipa: 'ɛ̃ dø tʁwa katʁ sɛ̃k' }, { fr: 'six, sept, huit, neuf, dix', ipa: 'sis sɛt ɥit nœf dis' },
          { fr: 'onze, douze, treize, quatorze, quinze, seize', ipa: 'ɔ̃z duz tʁɛz ka.tɔʁz kɛ̃z sɛz' }, { fr: 'dix-sept, dix-huit, dix-neuf, vingt', ipa: 'di.sɛt di.zɥit diz.nœf vɛ̃' },
          { fr: 'J’ai neuf ans.', ipa: 'ʒe nœ.v‿ɑ̃' }, { fr: 'Il a vingt ans.', ipa: 'i.l‿a vɛ̃.t‿ɑ̃' }] },
        mcq('w02d01-n-l1', 'listening', 'numbers', L('Listen. Which number do you hear?', 'Nghe. Bạn nghe thấy số nào?'), ['12', '2', '13'], 0, L('douze [duz] = 12. deux [dø] = 2.', 'douze [duz] = 12. deux [dø] = 2.'), { audio: 'douze' }),
        mcq('w02d01-n-l2', 'listening', 'numbers', L('Listen. Which number do you hear?', 'Nghe. Bạn nghe thấy số nào?'), ['14', '4', '15'], 2, L('quinze [kɛ̃z] = 15. quatorze = 14.', 'quinze [kɛ̃z] = 15. quatorze = 14.'), { audio: 'quinze' }),
        mcq('w02d01-n-l3', 'listening', 'numbers', L('Listen. Which number do you hear?', 'Nghe. Bạn nghe thấy số nào?'), ['16', '6', '7'], 1, L('six [sis] = 6. seize [sɛz] = 16.', 'six [sis] = 6. seize [sɛz] = 16.'), { audio: 'six' }),
        mcq('w02d01-n-l4', 'listening', 'age', L('Listen. How old is she?', 'Nghe. Cô ấy bao nhiêu tuổi?'), ['9', '19', '10'], 1, L('Elle a dix-neuf ans — 19.', 'Elle a dix-neuf ans — 19.'), { audio: 'Elle a dix-neuf ans.' }),
        text('w02d01-n-w1', 'vocabulary', 'numbers', L('Write 13 in letters.', 'Viết số 13 bằng chữ.'), ['treize'], L('treize', 'treize')),
        text('w02d01-n-w2', 'vocabulary', 'numbers', L('Write 18 in letters.', 'Viết số 18 bằng chữ.'), ['dix-huit'], L('dix-huit — with a hyphen.', 'dix-huit — có gạch nối.')),
        mcq('w02d01-n-p1', 'pronunciation', 'liaison', L('How is neuf ans pronounced?', 'neuf ans được đọc thế nào?'), ['[nœf ɑ̃]', '[nœvɑ̃]', '[nø ɑ̃]'], 1, L('Before ans, the f of neuf sounds [v]: [nœvɑ̃].', 'Trước ans, f của neuf đọc là [v]: [nœvɑ̃].')),
      ],
    },
    {
      id: 'w02d01-listen', type: 'listening', skill: 'listening', minutes: { 45: 5, 60: 7 }, outcomes: ['o-age'],
      title: L('Listening: family and age', 'Nghe: gia đình và tuổi'),
      steps: [
        { id: 'w02d01-l-d1', kind: 'dialogue', heading: L('On the bus', 'Trên xe buýt'), context: L('Two students chat.', 'Hai sinh viên trò chuyện.'), lines: [
          { sp: 'Léa', fr: 'Tu as des frères et sœurs, Minh ?', en: 'Do you have brothers and sisters, Minh?', vi: 'Minh có anh chị em không?' },
          { sp: 'Minh', fr: 'Oui, j’ai une sœur. Elle a seize ans.', en: 'Yes, I have a sister. She is sixteen.', vi: 'Có, mình có một em gái. Em ấy mười sáu tuổi.' },
          { sp: 'Léa', fr: 'Et toi, tu as quel âge ?', en: 'And you, how old are you?', vi: 'Còn bạn, bạn bao nhiêu tuổi?' },
          { sp: 'Minh', fr: 'J’ai vingt ans. Et toi ?', en: 'I’m twenty. And you?', vi: 'Mình hai mươi tuổi. Còn bạn?' },
          { sp: 'Léa', fr: 'Dix-neuf. Et j’ai deux frères et un chien !', en: 'Nineteen. And I have two brothers and a dog!', vi: 'Mười chín. Và mình có hai anh em trai và một con chó!' }],
          glossary: [['des frères et sœurs', L('brothers and sisters, siblings', 'anh chị em')]] },
        mcq('w02d01-l-q1', 'listening', 'age', L('How old is Minh’s sister?', 'Em gái của Minh bao nhiêu tuổi?'), ['6', '16', '20'], 1, L('Elle a seize ans.', 'Elle a seize ans.')),
        mcq('w02d01-l-q2', 'listening', 'family', L('What does Léa have?', 'Léa có gì?'), ['Two brothers and a dog', 'A sister and a cat', 'Two sisters'], 0,
          L('J’ai deux frères et un chien.', 'J’ai deux frères et un chien.'), { optionsVi: ['Hai anh em trai và một con chó', 'Một chị gái và một con mèo', 'Hai chị em gái'] }),
        dictation('w02d01-l-dict1', 'J’ai vingt ans.', L('J’ai vingt ans. — vingt with a silent gt.', 'J’ai vingt ans. — vingt có gt không đọc.')),
      ],
    },
    {
      id: 'w02d01-produce', type: 'production', skill: 'writing', minutes: { 45: 4, 60: 6 }, outcomes: ['o-age'],
      title: L('Writing and speaking: you and your family', 'Viết và nói: bạn và gia đình'),
      steps: [
        { id: 'w02d01-w1', kind: 'write', skill: 'writing',
          prompt: L('Write 2–3 sentences: your age, and brothers, sisters or pets you have (or say you have none: je n’ai pas de…).', 'Viết 2–3 câu: tuổi của bạn, và anh chị em hoặc thú cưng bạn có (hoặc nói bạn không có: je n’ai pas de…).'),
          model: 'J’ai vingt ans. J’ai un frère et une sœur. Mon frère a quinze ans.',
          hints: [
            { re: "j['’]ai [a-zé0-9-]+ ans", label: L('Your age with j’ai … ans.', 'Đã có tuổi với j’ai … ans.'), miss: L('Say your age: J’ai … ans.', 'Nói tuổi: J’ai … ans.') },
            { re: "(frère|sœur|soeur|chien|chat|enfant|n['’]ai pas)", label: L('Family or pets mentioned.', 'Đã nói về gia đình hoặc thú cưng.'), miss: L('Mention brothers, sisters or a pet.', 'Nói về anh chị em hoặc thú cưng.') }],
          checklist: [L('I used avoir for age, not être.', 'Tôi dùng avoir cho tuổi, không dùng être.'), L('I wrote ans after the number.', 'Tôi viết ans sau con số.'), L('un before masculine words, une before feminine words.', 'un trước từ giống đực, une trước từ giống cái.')] },
        { id: 'w02d01-s1', kind: 'speak', skill: 'speaking', optional45: true,
          prompt: L('Answer the question about your age.', 'Trả lời câu hỏi về tuổi của bạn.'), question: 'Tu as quel âge ?', reference: 'J’ai vingt ans. Et toi ?' },
      ],
    },
    {
      id: 'w02d01-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 4, 60: 6 }, outcomes: ['o-avoir', 'o-num20'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        match('w02d01-c1', 'grammar', 'avoir', L('Match each pronoun with its form of avoir.', 'Nối mỗi đại từ với dạng của avoir.'),
          [['nous', L('avons', 'avons')], ['ils', L('ont', 'ont')], ['tu', L('as', 'as')], ['vous', L('avez', 'avez')], ['je', L('ai (j’ai)', 'ai (j’ai)')], ['elle', L('a', 'a')]],
          L('j’ai, tu as, elle a, nous avons, vous avez, ils ont.', 'j’ai, tu as, elle a, nous avons, vous avez, ils ont.')),
        mcq('w02d01-c2', 'grammar', 'etre', L('Review from week 1: Nous … étudiants.', 'Ôn tuần 1: Nous … étudiants.'), ['avons', 'sommes', 'êtes'], 1, L('Being a student is être: nous sommes.', 'Là sinh viên dùng être: nous sommes.')),
        text('w02d01-c3', 'vocabulary', 'numbers', L('What is 10 + 7? Write it in letters.', '10 + 7 bằng bao nhiêu? Viết bằng chữ.'), ['dix-sept'], L('dix-sept = 17.', 'dix-sept = 17.')),
      ],
    },
  ],
};

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-11-29', by: 'Claude (AI acting as French teacher) + automated QA', notes: 'Changed IPA of un from conservative [œ̃] to the usual [ɛ̃], with a note; allowed digits in the age hint.' };

require('./_culture')(day);
module.exports = day;
