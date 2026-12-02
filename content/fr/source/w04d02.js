// Week 4 · Day 2 — Hearing -er verbs: liaison, singular or plural. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-chanter', fr: 'chanter', pos: 'verb', ipa: 'ʃɑ̃.te', en: 'to sing', vi: 'hát',
    ex: { fr: 'Elle chante très bien.', en: 'She sings very well.', vi: 'Cô ấy hát rất hay.' }, note: null },
  { id: 'v-danser', fr: 'danser', pos: 'verb', ipa: 'dɑ̃.se', en: 'to dance', vi: 'nhảy, khiêu vũ',
    ex: { fr: 'Nous dansons le week-end.', en: 'We dance at the weekend.', vi: 'Chúng tôi nhảy vào cuối tuần.' }, note: null },
  { id: 'v-jouer', fr: 'jouer', pos: 'verb', ipa: 'ʒwe', en: 'to play', vi: 'chơi',
    ex: { fr: 'Kenji joue du piano.', en: 'Kenji plays the piano.', vi: 'Kenji chơi đàn piano.' },
    note: L('For now, learn these as set phrases: jouer du piano (an instrument), jouer au football (a sport).', 'Tạm thời hãy học như cụm cố định: jouer du piano (nhạc cụ), jouer au football (môn thể thao).') },
  { id: 'v-sport', fr: 'sport', pos: 'noun', gender: 'm', article: 'le', plural: 'sports', ipa: 'spɔʁ', en: 'sport', vi: 'thể thao',
    ex: { fr: 'Tu aimes le sport ?', en: 'Do you like sport?', vi: 'Bạn có thích thể thao không?' }, note: null },
  { id: 'v-football', fr: 'football', pos: 'noun', gender: 'm', article: 'le', plural: 'footballs', ipa: 'fut.bol', en: 'football, soccer', vi: 'bóng đá',
    ex: { fr: 'Karim regarde le football.', en: 'Karim watches football.', vi: 'Karim xem bóng đá.' },
    note: L('In everyday French: le foot.', 'Trong tiếng Pháp hằng ngày: le foot.') },
  { id: 'v-cinema', fr: 'cinéma', pos: 'noun', gender: 'm', article: 'le', plural: 'cinémas', ipa: 'si.ne.ma', en: 'cinema', vi: 'rạp chiếu phim; điện ảnh',
    ex: { fr: 'J’aime le cinéma.', en: 'I like the cinema.', vi: 'Tôi thích điện ảnh.' },
    note: L('Everyday short form: le ciné.', 'Dạng rút gọn thường dùng: le ciné.') },
  { id: 'v-chanson', fr: 'chanson', pos: 'noun', gender: 'f', article: 'la', plural: 'chansons', ipa: 'ʃɑ̃.sɔ̃', en: 'song', vi: 'bài hát',
    ex: { fr: 'C’est une chanson française.', en: 'It’s a French song.', vi: 'Đó là một bài hát tiếng Pháp.' }, note: null },
  { id: 'v-piano', fr: 'piano', pos: 'noun', gender: 'm', article: 'le', plural: 'pianos', ipa: 'pja.no', en: 'piano', vi: 'đàn piano',
    ex: { fr: 'Il y a un piano dans le salon.', en: 'There is a piano in the living room.', vi: 'Có một cây đàn piano trong phòng khách.' }, note: null },
];

const day = {
  ...meta(4, 2, 'a1', L('Hearing -er verbs: one or many?', 'Nghe động từ nhóm -er: một người hay nhiều người?')),
  prerequisites: ['fr-a1-w04-d01'],
  outcomes: [
    { id: 'o-liaison-pl', ...L('Hear the difference between il aime and ils aiment thanks to liaison.', 'Nghe ra sự khác nhau giữa il aime và ils aiment nhờ nối âm.') },
    { id: 'o-same-sound', ...L('Know when singular and plural verb forms sound the same, and use the context.', 'Biết khi nào dạng số ít và số nhiều nghe giống nhau, và dựa vào ngữ cảnh.') },
    { id: 'o-hobby-talk', ...L('Understand short conversations about music, sport and the cinema.', 'Hiểu các đoạn hội thoại ngắn về âm nhạc, thể thao và điện ảnh.') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w04d02-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 6, 60: 8 }, outcomes: ['o-hobby-talk'],
      title: L('New words: music, sport, cinema', 'Từ mới: âm nhạc, thể thao, điện ảnh'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w04d02-v-match', 'vocabulary', 'hobbies', L('Match each word with its meaning.', 'Nối mỗi từ với nghĩa của nó.'),
          [['chanter', L('to sing', 'hát')], ['danser', L('to dance', 'nhảy')], ['jouer', L('to play', 'chơi')],
           ['la chanson', L('the song', 'bài hát')], ['le football', L('football', 'bóng đá')], ['le cinéma', L('the cinema', 'rạp chiếu phim; điện ảnh')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w04d02-v-e1', 'vocabulary', 'hobbies', L('Kenji is a music student. What does he do?', 'Kenji là sinh viên âm nhạc. Anh ấy làm gì?'), ['Il joue du piano.', 'Il regarde le football.', 'Il travaille dans un café.'], 0,
          L('jouer du piano — to play the piano.', 'jouer du piano — chơi đàn piano.')),
      ],
    },
    {
      id: 'w04d02-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 12, 60: 15 }, outcomes: ['o-liaison-pl', 'o-same-sound'],
      title: L('Grammar: hearing who does the action', 'Ngữ pháp: nghe ra ai làm hành động'),
      grammarTopic: { id: 'g-er-sounds', level: 'a1', title: L('Il aime or ils aiment? Liaison and silent endings', 'Il aime hay ils aiment? Nối âm và đuôi câm') },
      steps: [
        info('w04d02-g-i1', L('Verbs starting with a vowel: liaison tells you the number', 'Động từ bắt đầu bằng nguyên âm: nối âm cho biết số ít hay số nhiều'), [
          { t: 'objective', text: L('By the end of this lesson you can hear whether one person or several people do the action.', 'Cuối bài, bạn có thể nghe ra một người hay nhiều người làm hành động.') },
          { t: 'p', text: L('When the verb starts with a vowel sound (aimer, écouter, habiter, étudier), the s of ils and elles is pronounced [z] and links to the verb. That [z] is how you hear the plural.', 'Khi động từ bắt đầu bằng âm nguyên âm (aimer, écouter, habiter, étudier), chữ s của ils và elles được đọc thành [z] và nối vào động từ. Chính âm [z] đó cho bạn biết là số nhiều.') },
          { t: 'table', head: [L('Singular', 'Số ít'), L('Plural', 'Số nhiều')], rows: [
            ['il aime [i.l‿ɛm]', 'ils aiment [il.z‿ɛm]'],
            ['elle écoute [ɛ.l‿e.kut]', 'elles écoutent [ɛl.z‿e.kut]'],
            ['il habite [i.l‿a.bit]', 'ils habitent [il.z‿a.bit]']] },
          { t: 'say', items: [['il aime', 'i.l‿ɛm'], ['ils aiment', 'il.z‿ɛm'], ['elle écoute', 'ɛ.l‿e.kut'], ['elles écoutent', 'ɛl.z‿e.kut']] },
        ]),
        info('w04d02-g-i2', L('Verbs starting with a consonant: same sound, use the context', 'Động từ bắt đầu bằng phụ âm: nghe giống nhau, dựa vào ngữ cảnh'), [
          { t: 'p', text: L('Before a consonant there is no liaison: il chante and ils chantent sound exactly the same, [il ʃɑ̃t]. The sentence around them tells you who sings.', 'Trước phụ âm thì không có nối âm: il chante và ils chantent nghe giống hệt nhau, [il ʃɑ̃t]. Ngữ cảnh của câu cho bạn biết ai hát.') },
          { t: 'tip', text: L('on also links to a vowel: on aime [ɔ̃.n‿ɛm] — the sound [n], not [z], so you know it is on, not ils.', 'on cũng nối âm với nguyên âm: on aime [ɔ̃.n‿ɛm] — âm [n], không phải [z], nên bạn biết đó là on, không phải ils.') },
          { t: 'mistakes', rows: [
            ['ils aiment [il ɛm]', 'ils aiment [il.z‿ɛm]', L('Don’t skip the liaison: without the [z], French ears hear il aime (one person).', 'Đừng bỏ nối âm: thiếu âm [z], người Pháp sẽ nghe thành il aime (một người).')],
            ['il chante [il ʃɑ̃.tə]', 'il chante [il ʃɑ̃t]', L('The final -e is silent; don’t add a vowel after the [t].', 'Đuôi -e không đọc; đừng thêm nguyên âm sau âm [t].')]] },
        ]),
        text('w04d02-g-e1', 'grammar', 'er-verbs', L('Complete with chanter: Elles ___ une chanson.', 'Hoàn thành với chanter: Elles ___ une chanson.'), ['chantent'], L('elles chantent — silent -ent.', 'elles chantent — đuôi -ent không đọc.'), { frame: 'Elles ___ une chanson.' }),
        text('w04d02-g-e2', 'grammar', 'er-verbs', L('Complete with jouer: Ils ___ au football.', 'Hoàn thành với jouer: Ils ___ au football.'), ['jouent'], L('ils jouent.', 'ils jouent.'), { frame: 'Ils ___ au football.' }),
        mcq('w04d02-g-e3', 'pronunciation', 'liaison', L('Which pair sounds different?', 'Cặp nào nghe khác nhau?'), ['il danse / ils dansent', 'il écoute / ils écoutent', 'elle chante / elles chantent'], 1,
          L('écouter starts with a vowel, so the plural has liaison: [il.z‿e.kut].', 'écouter bắt đầu bằng nguyên âm, nên số nhiều có nối âm: [il.z‿e.kut].')),
        mcq('w04d02-g-e4', 'pronunciation', 'liaison', L('How is ils habitent pronounced?', 'ils habitent được đọc thế nào?'), ['[il a.bit]', '[il a.bi.tɑ̃]', '[il.za.bit]'], 2,
          L('Liaison [z] onto the silent h: [il.za.bit].', 'Nối âm [z] vào h câm: [il.za.bit].')),
        mcq('w04d02-g-e5', 'listening', 'liaison', L('Listen. One person or several?', 'Nghe. Một người hay nhiều người?'), ['one (elle)', 'several (elles)'], 1,
          L('You heard [ɛl.z‿ɛm]: the [z] means elles aiment.', 'Bạn nghe [ɛl.z‿ɛm]: âm [z] cho biết elles aiment.'), { audio: 'Elles aiment la musique.', optionsVi: ['một người (elle)', 'nhiều người (elles)'] }),
        mcq('w04d02-g-e6', 'listening', 'liaison', L('Listen. One person or several?', 'Nghe. Một người hay nhiều người?'), ['one (il)', 'several (ils)'], 0,
          L('You heard [i.l‿e.kut], no [z]: il écoute.', 'Bạn nghe [i.l‿e.kut], không có [z]: il écoute.'), { audio: 'Il écoute la radio.', optionsVi: ['một người (il)', 'nhiều người (ils)'] }),
      ],
    },
    {
      id: 'w04d02-listen', type: 'listening', skill: 'listening', minutes: { 45: 17, 60: 22 }, outcomes: ['o-hobby-talk', 'o-liaison-pl', 'o-same-sound'],
      title: L('Listening: what my friends do', 'Nghe: bạn bè tôi làm gì'),
      steps: [
        { id: 'w04d02-l-d1', kind: 'dialogue', heading: L('Music at the flat-share', 'Âm nhạc ở căn hộ ở ghép'), context: L('Léa visits Sofia’s flat-share and meets Kenji.', 'Léa đến thăm căn hộ ở ghép của Sofia và gặp Kenji.'), lines: [
          { sp: 'Léa', fr: 'Il y a un piano dans le salon !', en: 'There’s a piano in the living room!', vi: 'Có một cây đàn piano trong phòng khách này!' },
          { sp: 'Kenji', fr: 'Oui, je joue du piano. J’étudie la musique.', en: 'Yes, I play the piano. I study music.', vi: 'Ừ, mình chơi piano. Mình học âm nhạc.' },
          { sp: 'Léa', fr: 'Tu aimes la chanson française ?', en: 'Do you like French songs?', vi: 'Bạn có thích nhạc Pháp không?' },
          { sp: 'Kenji', fr: 'Oui, beaucoup. Et toi, tu chantes ?', en: 'Yes, a lot. And you, do you sing?', vi: 'Có, rất thích. Còn bạn, bạn có hát không?' },
          { sp: 'Léa', fr: 'Je chante et je danse ! Sofia et moi, nous dansons le week-end.', en: 'I sing and I dance! Sofia and I dance at the weekend.', vi: 'Mình hát và mình nhảy! Sofia và mình nhảy vào cuối tuần.' }],
          glossary: [['la chanson française', L('French song (the tradition of songs in French)', 'nhạc Pháp (dòng nhạc hát bằng tiếng Pháp)')], ['le week-end', L('the weekend', 'cuối tuần')]] },
        mcq('w04d02-l-q1', 'listening', 'hobbies', L('What does Kenji study?', 'Kenji học gì?'), ['French', 'Music', 'Computer science'], 1,
          L('J’étudie la musique.', 'J’étudie la musique.'), { optionsVi: ['Tiếng Pháp', 'Âm nhạc', 'Tin học'] }),
        mcq('w04d02-l-q2', 'listening', 'hobbies', L('What do Léa and Sofia do at the weekend?', 'Léa và Sofia làm gì vào cuối tuần?'), ['They sing', 'They play football', 'They dance'], 2,
          L('Sofia et moi, nous dansons le week-end.', 'Sofia et moi, nous dansons le week-end.'), { optionsVi: ['Họ hát', 'Họ chơi bóng đá', 'Họ nhảy'] }),
        { id: 'w04d02-l-d2', kind: 'dialogue', heading: L('At the café', 'Ở quán cà phê'), context: L('Hugo chats with Karim after his shift.', 'Hugo trò chuyện với Karim sau giờ làm.'), lines: [
          { sp: 'Hugo', fr: 'Tu travailles beaucoup, Karim !', en: 'You work a lot, Karim!', vi: 'Cậu làm việc nhiều thật đấy, Karim!' },
          { sp: 'Karim', fr: 'Oui, mais j’aime le café. Les gens parlent, j’écoute !', en: 'Yes, but I like the café. People talk, I listen!', vi: 'Ừ, nhưng mình thích quán cà phê này. Mọi người trò chuyện, mình lắng nghe!' },
          { sp: 'Hugo', fr: 'Tu regardes le football ?', en: 'Do you watch football?', vi: 'Cậu có xem bóng đá không?' },
          { sp: 'Karim', fr: 'Oui ! À Marseille, on aime le foot. Et toi ?', en: 'Yes! In Marseille, we love football. And you?', vi: 'Có chứ! Ở Marseille, người ta mê bóng đá lắm. Còn cậu?' },
          { sp: 'Hugo', fr: 'Moi, j’aime le cinéma. Léa et moi, nous regardons un film le week-end.', en: 'Me, I like the cinema. Léa and I watch a film at the weekend.', vi: 'Mình thì thích điện ảnh. Léa và mình xem phim vào cuối tuần.' }],
          glossary: [['le foot', L('football (everyday short form)', 'bóng đá (cách nói rút gọn hằng ngày)')], ['on aime', L('people love, we love (on = people in general)', 'người ta mê, chúng ta mê (on = mọi người nói chung)')]] },
        mcq('w04d02-l-q3', 'listening', 'hobbies', L('Why does Karim like the café?', 'Vì sao Karim thích quán cà phê?'), ['He plays the piano there', 'People talk and he listens', 'He watches films there'], 1,
          L('Les gens parlent, j’écoute !', 'Les gens parlent, j’écoute !'), { optionsVi: ['Anh ấy chơi piano ở đó', 'Mọi người trò chuyện và anh ấy lắng nghe', 'Anh ấy xem phim ở đó'] }),
        mcq('w04d02-l-q4', 'listening', 'hobbies', L('What do Hugo and Léa do at the weekend?', 'Hugo và Léa làm gì vào cuối tuần?'), ['They watch a film', 'They play football', 'They listen to the radio'], 0,
          L('nous regardons un film le week-end.', 'nous regardons un film le week-end.'), { optionsVi: ['Họ xem phim', 'Họ chơi bóng đá', 'Họ nghe đài'] }),
        mcq('w04d02-l-q5', 'listening', 'liaison', L('Listen. One person or several?', 'Nghe. Một người hay nhiều người?'), ['one (elle)', 'several (elles)'], 0,
          L('[ɛ.l‿a.bit], no [z]: elle habite.', '[ɛ.l‿a.bit], không có [z]: elle habite.'), { audio: 'Elle habite à Marseille.', optionsVi: ['một người (elle)', 'nhiều người (elles)'] }),
        mcq('w04d02-l-q6', 'listening', 'liaison', L('Listen. One person or several?', 'Nghe. Một người hay nhiều người?'), ['one (il)', 'several (ils)'], 1,
          L('[il.z‿e.tyd]: the [z] means ils étudient.', '[il.z‿e.tyd]: âm [z] cho biết ils étudient.'), { audio: 'Ils étudient le français.', optionsVi: ['một người (il)', 'nhiều người (ils)'] }),
        dictation('w04d02-l-dict1', 'Nous dansons le week-end.', L('nous dansons: -ons is pronounced; week-end has a hyphen.', 'nous dansons: đuôi -ons được đọc; week-end có gạch nối.')),
        dictation('w04d02-l-dict2', 'Elle chante une chanson.', L('elle chante — the singular: no liaison before a consonant.', 'elle chante — số ít: không nối âm trước phụ âm.')),
      ],
    },
    {
      id: 'w04d02-produce', type: 'production', skill: 'speaking', minutes: { 45: 5, 60: 7 }, outcomes: ['o-hobby-talk'],
      title: L('Speaking and writing: music and sport', 'Nói và viết: âm nhạc và thể thao'),
      steps: [
        { id: 'w04d02-s1', kind: 'speak', skill: 'speaking',
          prompt: L('Answer the question about music. Say what you like and what you do: je chante, je danse, j’écoute la radio…', 'Trả lời câu hỏi về âm nhạc. Nói bạn thích gì và bạn làm gì: je chante, je danse, j’écoute la radio…'),
          question: 'Tu aimes la musique ?', reference: 'Oui, j’aime beaucoup la musique. Je chante et je danse. J’écoute la radio dans la cuisine.' },
        { id: 'w04d02-w1', kind: 'write', skill: 'writing', optional45: true,
          prompt: L('Write 2 sentences: one thing your friends or family do (ils/elles…), and one thing you do together (nous…).', 'Viết 2 câu: một việc bạn bè hoặc gia đình bạn làm (ils/elles…), và một việc các bạn làm cùng nhau (nous…).'),
          model: 'Ils regardent le football. Nous écoutons la radio et nous chantons.',
          hints: [
            { re: '\\b(ils|elles) [a-zéè]+ent\\b', label: L('A plural subject with -ent.', 'Đã có chủ ngữ số nhiều với đuôi -ent.'), miss: L('Use ils or elles + verb ending in -ent.', 'Dùng ils hoặc elles + động từ đuôi -ent.') },
            { re: '\\bnous [a-zéè]+ons\\b', label: L('nous + -ons found.', 'Đã có nous + đuôi -ons.'), miss: L('Use nous + verb ending in -ons.', 'Dùng nous + động từ đuôi -ons.') }],
          checklist: [L('-ent for ils/elles, -ons for nous.', '-ent cho ils/elles, -ons cho nous.'), L('The -ent ending is written but never pronounced.', 'Đuôi -ent viết ra nhưng không bao giờ đọc.')] },
      ],
    },
    {
      id: 'w04d02-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 5, 60: 8 }, outcomes: ['o-same-sound', 'o-liaison-pl'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        mcq('w04d02-c1', 'pronunciation', 'liaison', L('Which is pronounced with a [z] sound?', 'Câu nào được đọc với âm [z]?'), ['ils chantent', 'ils dansent', 'ils aiment'], 2,
          L('Liaison only before a vowel: ils aiment [il.z‿ɛm].', 'Chỉ nối âm trước nguyên âm: ils aiment [il.z‿ɛm].')),
        text('w04d02-c2', 'grammar', 'er-verbs', L('Complete with danser: Vous ___ bien !', 'Hoàn thành với danser: Vous ___ bien !'), ['dansez'], L('vous dansez.', 'vous dansez.'), { frame: 'Vous ___ bien !' }),
        mcq('w04d02-c3', 'grammar', 'plural', L('Review from week 3: how do you write “the songs”?', 'Ôn tuần 3: viết “những bài hát” thế nào?'), ['les chanson', 'les chansons', 'la chansons'], 1,
          L('Regular plural: les chansons — les and the noun both take the plural.', 'Số nhiều có quy tắc: les chansons — cả les và danh từ đều ở số nhiều.')),
      ],
    },
  ],
};

day.provenance.created = '2026-11-30';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-11-30', by: 'Claude (AI acting as French teacher) + automated QA', notes: 'English text removed from the French column of the mistakes table; invented misspelling (chansones) replaced by article/plural choices; checked against docs/CHARACTERS.md (Kenji music student, Karim from Marseille).' };

require('./_culture')(day);
module.exports = day;
