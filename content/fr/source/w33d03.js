// Week 33 · Day 3 — Reading: learning at every age; the teacher who also learns. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-education', fr: 'éducation', pos: 'noun', gender: 'f', article: 'l’', plural: 'éducations', ipa: 'e.dy.ka.sjɔ̃', en: 'education', vi: 'giáo dục',
    ex: { fr: 'En France, l’éducation est gratuite pour tous les enfants.', en: 'In France, education is free for all children.', vi: 'Ở Pháp, giáo dục miễn phí cho mọi trẻ em.' }, note: null },
  { id: 'v-formation', fr: 'formation', pos: 'noun', gender: 'f', article: 'la', plural: 'formations', ipa: 'fɔʁ.ma.sjɔ̃', en: 'training, course of study', vi: 'khóa đào tạo',
    ex: { fr: 'La médiathèque propose une formation d’informatique pour adultes.', en: 'The library offers a computer course for adults.', vi: 'Thư viện mở một khóa đào tạo tin học cho người lớn.' }, note: null },
  { id: 'v-enseigner', fr: 'enseigner', pos: 'verb', ipa: 'ɑ̃.sɛ.ɲe', en: 'to teach', vi: 'dạy, giảng dạy',
    ex: { fr: 'Mme Dubois enseigne le français depuis dix ans à Lyon.', en: 'Mme Dubois has been teaching French in Lyon for ten years.', vi: 'Cô Dubois đã dạy tiếng Pháp ở Lyon được mười năm.' }, note: null },
  { id: 'v-lycee', fr: 'lycée', pos: 'noun', gender: 'm', article: 'le', plural: 'lycées', ipa: 'li.se', en: 'secondary school (15–18)', vi: 'trường trung học phổ thông',
    ex: { fr: 'En France, après le collège, on va au lycée.', en: 'In France, after middle school you go to the lycée.', vi: 'Ở Pháp, sau trung học cơ sở, người ta vào trường trung học phổ thông.' }, note: L('The French ladder: l’école primaire (week 15) → le collège → le lycée → l’université.', 'Nấc thang trường học Pháp: l’école primaire (tuần 15) → le collège → le lycée → l’université.') },
  { id: 'v-connaissance', fr: 'connaissance', pos: 'noun', gender: 'f', article: 'la', plural: 'connaissances', ipa: 'kɔ.nɛ.sɑ̃s', en: 'knowledge (often plural: des connaissances)', vi: 'kiến thức (thường ở số nhiều: des connaissances)',
    ex: { fr: 'Une langue, ce sont des connaissances dont on a besoin toute la vie.', en: 'A language is knowledge you need all your life.', vi: 'Một ngôn ngữ là kiến thức mà ta cần suốt đời.' }, note: L('In the singular, une connaissance also means an acquaintance (a person you know).', 'Ở số ít, une connaissance còn có nghĩa là một người quen.') },
  { id: 'v-sinscrire', fr: 's’inscrire', pos: 'verb', ipa: 'sɛ̃s.kʁiʁ', en: 'to register, to enrol', vi: 'đăng ký, ghi danh',
    ex: { fr: 'On peut s’inscrire aux cours du soir à partir de septembre.', en: 'You can enrol in the evening classes from September.', vi: 'Có thể đăng ký các lớp buổi tối từ tháng chín.' }, note: L('The verb of l’inscription (week 7): je m’inscris, tu t’inscris, ils s’inscrivent.', 'Động từ của l’inscription (tuần 7): je m’inscris, tu t’inscris, ils s’inscrivent.') },
];

const day = {
  ...meta(33, 3, 'b1', L('Reading: learning at every age', 'Đọc: học ở mọi lứa tuổi')),
  prerequisites: ['fr-b1-w33-d02'],
  outcomes: [
    { id: 'o-read-education', ...L('Read practical texts about courses and learning, and find what each dont points back to.', 'Đọc các văn bản thực tế về khóa học và việc học, và tìm xem mỗi dont chỉ về từ nào.') },
    { id: 'o-education-ladder', ...L('Know the French school ladder and the words for courses, training and enrolment.', 'Biết nấc thang trường học Pháp và các từ về khóa học, đào tạo, ghi danh.') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w33d03-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 5, 60: 7 }, outcomes: ['o-education-ladder'],
      title: L('New words: the world of learning', 'Từ mới: thế giới của việc học'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w33d03-v-match', 'vocabulary', 'education', L('Match each word with its meaning.', 'Nối mỗi từ với nghĩa của nó.'),
          [['l’éducation', L('education', 'giáo dục')], ['la formation', L('training, a course', 'khóa đào tạo')], ['enseigner', L('to teach', 'dạy')],
           ['le lycée', L('secondary school', 'trường trung học phổ thông')], ['la connaissance', L('knowledge', 'kiến thức')], ['s’inscrire', L('to enrol', 'đăng ký')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w33d03-v-e1', 'vocabulary', 'education', L('Apprendre, c’est pour l’élève ; …, c’est pour le professeur.', 'Apprendre là của học viên; … là của giáo viên.'), ['s’inscrire', 'enseigner', 'comprendre'], 1, L('enseigner — to teach.', 'enseigner — dạy.')),
        mcq('w33d03-v-e2', 'vocabulary', 'education', L('En France : l’école primaire, le collège, …, l’université.', 'Ở Pháp: l’école primaire, le collège, …, l’université.'), ['le lycée', 'la formation', 'la leçon'], 0, L('le lycée, between middle school and university.', 'le lycée, giữa trung học cơ sở và đại học.')),
      ],
    },
    {
      id: 'w33d03-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 7, 60: 9 }, outcomes: ['o-read-education'],
      title: L('Grammar for reading: what does dont point to?', 'Ngữ pháp để đọc: dont chỉ về đâu?'),
      grammarTopic: { id: 'g-dont-reading', level: 'b1', title: L('Finding the antecedent of dont while reading', 'Tìm từ đứng trước của dont khi đọc') },
      steps: [
        info('w33d03-g-i1', L('Read backwards one step', 'Đọc lùi một bước'), [
          { t: 'p', text: L('When you meet dont in a text, look one step back: the word just before it is what the de belongs to. « Les cours dont nous parlons » → we talk about THE COURSES. « Une prof dont les élèves sont contents » → the pupils OF THE TEACHER. Then read on — the sentence opens by itself.', 'Khi gặp dont trong văn bản, hãy nhìn lùi một bước: từ ngay trước nó chính là thứ mà de thuộc về. « Les cours dont nous parlons » → chúng ta nói về CÁC KHÓA HỌC. « Une prof dont les élèves sont contents » → học viên CỦA CÔ GIÁO. Rồi đọc tiếp — câu sẽ tự mở ra.') },
          { t: 'tip', text: L('New pattern in today’s second text: dont + le/la/les + noun means “whose”: une langue dont la musique est douce = a language WHOSE music is soft. Tomorrow we practise building it; today, just recognise it.', 'Mẫu câu mới trong văn bản thứ hai hôm nay: dont + le/la/les + danh từ nghĩa là “mà… của nó”: une langue dont la musique est douce = một ngôn ngữ MÀ âm nhạc CỦA NÓ dịu dàng. Ngày mai chúng ta tập đặt câu; hôm nay chỉ cần nhận ra.') },
        ]),
        mcq('w33d03-g-e1', 'grammar', 'relatives', L('« Les cours dont tout le monde parle sont gratuits. » Dont points to…', '« Les cours dont tout le monde parle sont gratuits. » Dont chỉ về…'), ['les cours', 'tout le monde', 'gratuits'], 0, L('One step back: les cours — people talk about the courses.', 'Lùi một bước: les cours — người ta nói về các khóa học.')),
        mcq('w33d03-g-e2', 'grammar', 'relatives', L('« Une prof dont les élèves font des progrès » — whose pupils?', '« Une prof dont les élèves font des progrès » — học viên của ai?'), ['The teacher’s', 'The school’s', 'The parents’'], 0, L('dont = de la prof: her pupils.', 'dont = de la prof: học viên của cô ấy.'), { optionsVi: ['Của cô giáo', 'Của trường', 'Của phụ huynh'] }),
      ],
    },
    {
      id: 'w33d03-read', type: 'reading', skill: 'reading', minutes: { 45: 19, 60: 26 }, outcomes: ['o-read-education', 'o-education-ladder'],
      title: L('Reading: two texts about learning', 'Đọc: hai văn bản về việc học'),
      steps: [
        info('w33d03-r-i1', L('Strategy: read the practical text twice', 'Chiến lược: đọc văn bản thực tế hai lần'), [
          { t: 'p', text: L('First pass: what is it, who is it for, how much, when? Second pass: the details — and every dont. A flyer answers questions; make the questions first.', 'Lượt một: đây là gì, dành cho ai, giá bao nhiêu, khi nào? Lượt hai: các chi tiết — và mọi chữ dont. Một tờ quảng cáo trả lời các câu hỏi; hãy đặt câu hỏi trước.') },
        ]),
        { id: 'w33d03-r-text1', kind: 'reading', heading: L('« Apprendre à tout âge » — le dépliant de la médiathèque', '« Học ở mọi lứa tuổi » — tờ quảng cáo của thư viện'), words: 120, origin: 'original',
          intro: L('A flyer on the médiathèque’s notice board, next to the contest results.', 'Một tờ quảng cáo trên bảng tin của thư viện, cạnh kết quả cuộc thi.'),
          paras: [
            'APPRENDRE À TOUT ÂGE — Les cours du soir de la médiathèque',
            'On n’arrête jamais d’apprendre ! En septembre, la médiathèque ouvre ses cours du soir pour adultes. Nos professeurs enseignent avec le sourire, et les groupes restent petits : douze élèves, pas plus.',
            'Au programme : français pour adultes (trois niveaux), informatique (débutants), piano, et un atelier d’écriture — l’atelier dont une gagnante du concours est sortie cette année !',
            'Les cours ont lieu le mardi ou le jeudi, de 19 h à 20 h 30. La formation d’informatique est gratuite ; les autres cours coûtent 40 € par an.',
            'On s’inscrit à l’accueil à partir du 1er septembre. Attention : l’atelier d’écriture est le cours dont tout le quartier parle — inscrivez-vous tôt !'],
          annotations: {
            'a-depliant': { fr: 'le dépliant', en: 'the flyer, the leaflet', vi: 'tờ quảng cáo, tờ gấp', note: null },
            'a-atelier': { fr: 'l’atelier', en: 'the workshop (week 13: Mei’s writing workshop)', vi: 'xưởng, lớp thực hành (tuần 13: lớp viết của Mei)', note: null },
            'a-accueil': { fr: 'l’accueil', en: 'the reception desk', vi: 'quầy tiếp đón', note: null } } },
        mcq('w33d03-r-q1', 'reading', 'education', L('Who are the evening classes for?', 'Các lớp buổi tối dành cho ai?'), ['Children', 'Adults', 'Teachers'], 1, L('les cours du soir pour adultes.', 'các lớp buổi tối cho người lớn.'), { optionsVi: ['Trẻ em', 'Người lớn', 'Giáo viên'] }),
        mcq('w33d03-r-q2', 'reading', 'education', L('Which course is free?', 'Khóa học nào miễn phí?'), ['French', 'Guitar', 'The computer course'], 2, L('La formation d’informatique est gratuite.', 'La formation d’informatique est gratuite.'), { optionsVi: ['Tiếng Pháp', 'Ghi-ta', 'Khóa tin học'] }),
        mcq('w33d03-r-q3', 'reading', 'relatives', L('« l’atelier dont une gagnante est sortie » — dont points to…', '« l’atelier dont une gagnante est sortie » — dont chỉ về…'), ['the winner', 'the writing workshop', 'the library'], 1, L('One step back: l’atelier — the winner came out OF the workshop.', 'Lùi một bước: l’atelier — người thắng cuộc bước ra TỪ xưởng viết.'), { optionsVi: ['người thắng cuộc', 'lớp viết', 'thư viện'] }),
        mcq('w33d03-r-q4', 'reading', 'education', L('How do you enrol?', 'Đăng ký thế nào?'), ['At the reception desk, from 1 September', 'By phone, in June', 'Online, in August'], 0, L('On s’inscrit à l’accueil à partir du 1er septembre.', 'On s’inscrit à l’accueil à partir du 1er septembre.'), { optionsVi: ['Ở quầy tiếp đón, từ ngày 1 tháng chín', 'Qua điện thoại, trong tháng sáu', 'Trên mạng, trong tháng tám'] }),
        { id: 'w33d03-r-text2', kind: 'reading', heading: L('« La prof qui apprend aussi » — le billet de Mme Dubois', '« Cô giáo cũng đi học » — bài viết của cô Dubois'), words: 144, origin: 'original',
          intro: L('On the class blog, Wednesday 9 June — the teacher keeps a promise from March.', 'Trên blog lớp, thứ tư ngày 9 tháng sáu — cô giáo giữ một lời hứa từ tháng ba.'),
          paras: [
            'En mars, pendant la leçon des rêves, j’ai fait une promesse : apprendre le vietnamien. En avril, j’ai commencé. Ce soir, votre professeure vous écrit… comme élève.',
            'J’apprends avec un petit livre, trente minutes par jour, et j’écoute des chansons dont je ne comprends pas encore toutes les paroles. Le vietnamien est une langue dont la musique me surprend chaque matin : six tons, comme six notes !',
            'Être élève, c’est une leçon dont un professeur a besoin. Maintenant, quand vous cherchez un mot, je me souviens de mes propres silences. Lundi, Minh m’a appris à dire « xin chào » — et il était patient, comme un vrai prof.',
            'Alors, avant votre examen, un secret : moi aussi, j’ai peur de me tromper. Et c’est normal. On apprend avec des erreurs — c’est le chemin dont personne ne se souvient sans sourire.'],
          annotations: {
            'a-paroles': { fr: 'les paroles', en: 'the words, the lyrics (of a song)', vi: 'lời (bài hát)', note: null },
            'a-ton': { fr: 'le ton', en: 'the tone (of a language or a voice)', vi: 'thanh điệu; giọng', note: null },
            'a-surprendre': { fr: 'surprendre', en: 'to surprise', vi: 'làm ngạc nhiên', note: L('Conjugated like prendre.', 'Chia như prendre.') },
            'a-patient': { fr: 'patient / patiente', en: 'patient (adjective — not the hospital noun from week 17)', vi: 'kiên nhẫn (tính từ — không phải “bệnh nhân” của tuần 17)', note: null },
            'a-se-tromper': { fr: 'se tromper', en: 'to make a mistake, to get it wrong', vi: 'nhầm lẫn, làm sai', note: null } } },
        mcq('w33d03-r-q5', 'reading', 'education', L('What promise did Mme Dubois keep?', 'Cô Dubois giữ lời hứa gì?'), ['To learn Vietnamese', 'To visit Hanoi', 'To stop teaching'], 0, L('The March promise from the dream round — j’ai commencé en avril.', 'Lời hứa tháng ba từ vòng chia sẻ ước mơ — cô đã bắt đầu từ tháng tư.'), { optionsVi: ['Học tiếng Việt', 'Thăm Hà Nội', 'Nghỉ dạy'] }),
        mcq('w33d03-r-q6', 'reading', 'relatives', L('« une langue dont la musique me surprend » — whose music?', '« une langue dont la musique me surprend » — âm nhạc của cái gì?'), ['The language’s', 'The radio’s', 'The class’s'], 0, L('dont la musique = the music OF the language — the “whose” pattern.', 'dont la musique = âm nhạc CỦA ngôn ngữ ấy — mẫu “mà… của nó”.'), { optionsVi: ['Của ngôn ngữ ấy', 'Của đài phát thanh', 'Của lớp học'] }),
        mcq('w33d03-r-q7', 'reading', 'education', L('Who taught her to say « xin chào »?', 'Ai dạy cô nói « xin chào »?'), ['Linh', 'Minh', 'A book'], 1, L('Minh m’a appris à dire « xin chào » — patient, comme un vrai prof.', 'Minh đã dạy cô nói « xin chào » — kiên nhẫn như một thầy giáo thật sự.'), { optionsVi: ['Linh', 'Minh', 'Một cuốn sách'] }),
        mcq('w33d03-r-q8', 'reading', 'education', L('Her secret for the class before the exam:', 'Bí mật cô dành cho lớp trước kỳ thi:'), ['She never makes mistakes', 'She too is afraid of getting it wrong — and that is normal', 'The exam is cancelled'], 1, L('moi aussi, j’ai peur de me tromper. Et c’est normal.', 'cô cũng sợ làm sai. Và điều đó là bình thường.'), { optionsVi: ['Cô không bao giờ sai', 'Cô cũng sợ làm sai — và điều đó là bình thường', 'Kỳ thi bị hủy'] }),
      ],
    },
    {
      id: 'w33d03-produce', type: 'production', skill: 'writing', minutes: { 45: 8, 60: 10 }, outcomes: ['o-read-education'],
      title: L('Writing: a comment under the post', 'Viết: một bình luận dưới bài viết'),
      steps: [
        { id: 'w33d03-w1', kind: 'write', skill: 'writing',
          prompt: L('Write a comment (40–60 words) under Mme Dubois’s post: react to her secret, tell her one thing YOU learned this year with dont (la chose dont je suis fier/fière…), and wish her luck with Vietnamese.', 'Viết một bình luận (40–60 từ) dưới bài của cô Dubois: phản hồi bí mật của cô, kể một điều BẠN đã học năm nay với dont (la chose dont je suis fier/fière…), và chúc cô may mắn với tiếng Việt.'),
          model: 'Merci pour ce billet, madame ! Votre secret me donne du courage : alors, les erreurs sont nos amies. Cette année, la chose dont je suis le plus fier, c’est ma première histoire en français. Bon courage avec le vietnamien — c’est une langue dont vous aimerez la musique !',
          hints: [{ re: "(?<![a-zà-ÿœ])dont(?![a-zà-ÿœ])", label: L('A dont sentence.', 'Đã có câu với dont.'), miss: L('Use dont: la chose dont je suis fier…', 'Dùng dont: la chose dont je suis fier…') },
            { re: "(?<![a-zà-ÿœ])(courage|bonne chance)(?![a-zà-ÿœ])", label: L('A wish for the teacher.', 'Đã có lời chúc cho cô giáo.'), miss: L('Wish her luck: bon courage, bonne chance…', 'Chúc cô may mắn: bon courage, bonne chance…') }],
          checklist: [L('A reaction to her secret.', 'Một phản hồi về bí mật của cô.'), L('One dont sentence about your year.', 'Một câu dont về năm học của bạn.'), L('A wish.', 'Một lời chúc.')] },
      ],
    },
    {
      id: 'w33d03-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 6, 60: 8 }, outcomes: ['o-education-ladder'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        mcq('w33d03-c1', 'vocabulary', 'education', L('Avant l’université, les Français de 15 à 18 ans vont…', 'Trước đại học, người Pháp từ 15 đến 18 tuổi học ở…'), ['au lycée', 'à l’école primaire', 'à la formation'], 0, L('le lycée — the last step before university.', 'le lycée — nấc cuối trước đại học.')),
        text('w33d03-c2', 'grammar', 'relatives', L('Complete: L’atelier d’écriture est le cours ___ tout le quartier parle.', 'Hoàn thành: L’atelier d’écriture est le cours ___ tout le quartier parle.'), ['dont'], L('parler de → dont.', 'parler de → dont.'), { frame: 'L’atelier d’écriture est le cours ___ tout le quartier parle.' }),
        mcq('w33d03-c3', 'grammar', 'si-clauses', L('Review from week 28: Si je … plus de temps, j’apprendrais le piano.', 'Ôn tuần 28: Si je … nhiều thời gian hơn, tôi sẽ học đàn piano.'), ['ai', 'avais', 'aurais'], 1, L('si + imparfait → conditionnel: after si, never the conditional.', 'si + imparfait → conditionnel: sau si, không bao giờ dùng conditionnel.')),
      ],
    },
  ],
};

day.provenance.created = '2026-12-01';

day.provenance.created = '2026-12-01';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-12-01', by: 'Claude (AI acting as French teacher) + automated QA', notes: "Canon guard: the flyer claimed three contest winners came out of the médiathèque workshop — only Mei is canon (week 13), rewritten as une gagnante; Mme Dubois’s text pays off her verified week-22 promise to learn Vietnamese (started April, new canon); patient glossed as adjective to avoid clashing with the week-17 hospital noun; untaught patience, maximum, guitare, tour (round), échelle, publique, se servir rewritten from taught words; surprendre and se tromper glossed as reading exposure." };

require('./_culture')(day);
module.exports = day;
