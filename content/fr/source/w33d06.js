// Week 33 · Day 6 — Review and weekly check: dont, the explainer’s toolbox. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const day = {
  ...meta(33, 6, 'b1', L('Week 33 review: the key ring', 'Ôn tập tuần 33: chùm chìa khóa')),
  prerequisites: ['fr-b1-w33-d05'],
  outcomes: [
    { id: 'o-w33-grammar', ...L('Choose confidently between qui, que, où, dont and donc; use dont + article and ce dont.', 'Chọn tự tin giữa qui, que, où, dont và donc; dùng dont + mạo từ và ce dont.') },
    { id: 'o-w33-skills', ...L('Explain step by step, define a missing word, and talk about learning.', 'Giải thích từng bước, định nghĩa một từ bị quên, và nói về việc học.') },
  ],
  vocabulary: [],
  activities: [
    {
      id: 'w33d06-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 10, 60: 13 }, outcomes: ['o-w33-grammar'],
      title: L('Grammar summary: the whole key ring', 'Tổng kết ngữ pháp: cả chùm chìa khóa'),
      grammarTopic: { id: 'g-w33-review', level: 'b1', title: L('Week 33 summary: dont in the relative family', 'Tổng kết tuần 33: dont trong gia đình đại từ quan hệ') },
      steps: [
        info('w33d06-g-i1', L('Four keys and an arrow', 'Bốn chìa khóa và một mũi tên'), [
          { t: 'table', head: [L('Word', 'Từ'), L('Opens', 'Mở'), L('Example', 'Ví dụ')], rows: [
            ['qui', L('the subject', 'chủ ngữ'), 'une prof qui explique bien'],
            ['que', L('the direct object', 'bổ ngữ trực tiếp'), 'la fiche que je relis'],
            ['où', L('a place or a time', 'nơi chốn hoặc thời gian'), 'la salle où nous avons cours'],
            ['dont', L('everything with de', 'mọi thứ đi với de'), 'l’examen dont on parle · l’ami dont la grand-mère cuisine'],
            ['donc', L('a consequence — the arrow, not a key', 'một hệ quả — mũi tên, không phải chìa khóa'), 'je révise, donc je suis prêt']] },
          { t: 'p', text: L('Remember the three dont jobs: 1. verbs with de (parler de, avoir besoin de, rêver de, se souvenir de, avoir peur de) ; 2. adjectives with de (fier de, content de) ; 3. “whose”: dont + le/la/les, never a possessive. And with no noun to hold on to: ce dont (Dormir, c’est ce dont j’ai besoin).', 'Hãy nhớ ba việc của dont: 1. động từ đi với de (parler de, avoir besoin de, rêver de, se souvenir de, avoir peur de); 2. tính từ đi với de (fier de, content de); 3. “mà… của nó”: dont + le/la/les, không bao giờ dùng từ sở hữu. Và khi không có danh từ để bám: ce dont (Dormir, c’est ce dont j’ai besoin).') },
        ]),
        mcq('w33d06-g-e1', 'grammar', 'relatives', L('La médiathèque est l’endroit … toute la classe révise ce samedi.', 'Thư viện là nơi … cả lớp ôn tập thứ bảy này.'), ['dont', 'où', 'que'], 1, L('A place → où.', 'Một nơi → où.')),
        mcq('w33d06-g-e2', 'grammar', 'relatives', L('Le sommeil est la chose … tout le monde a besoin cette semaine.', 'Giấc ngủ là thứ … mọi người đều cần tuần này.'), ['que', 'qui', 'dont'], 2, L('avoir besoin de → dont.', 'avoir besoin de → dont.')),
        mcq('w33d06-g-e3', 'grammar', 'relatives', L('Mme Dubois est une prof … les élèves font des progrès.', 'Cô Dubois là một giáo viên … học viên của cô tiến bộ.'), ['dont', 'que', 'qui'], 0, L('the pupils OF the teacher → dont les élèves.', 'học viên CỦA cô giáo → dont les élèves.')),
        text('w33d06-g-e4', 'grammar', 'relatives', L('Complete with dont or donc: Nous avons dix-sept fiches, ___ nous sommes prêts.', 'Hoàn thành với dont hoặc donc: Nous avons dix-sept fiches, ___ nous sommes prêts.'), ['donc'], L('A consequence → donc, with its [k].', 'Một hệ quả → donc, với âm [k].'), { frame: 'Nous avons dix-sept fiches, ___ nous sommes prêts.' }),
        mcq('w33d06-g-e5', 'grammar', 'relatives', L('Which is correct?', 'Câu nào đúng?'), ['Mei est l’amie dont son chat est célèbre.', 'Mei est l’amie dont le chat est célèbre.', 'Mei est l’amie que le chat est célèbre.'], 1, L('dont + LE chat: the article stays, the possessive goes.', 'dont + LE chat: giữ mạo từ, bỏ từ sở hữu.')),
        order('w33d06-g-e6', 'grammar', 'relatives', L('Put the words in order: “The calm is what we all need.”', 'Sắp xếp các từ: “Sự bình tĩnh là điều tất cả chúng ta cần.”'),
          ['Le', 'calme', 'est', 'ce', 'dont', 'nous', 'avons', 'tous', 'besoin'], L('avoir besoin de → ce dont.', 'avoir besoin de → ce dont.'), ['dont', 'avons', 'Le', 'nous', 'ce', 'besoin', 'est', 'tous', 'calme'], { alts: [['Ce', 'dont', 'nous', 'avons', 'tous', 'besoin', 'est', 'le', 'calme']] }),
      ],
    },
    {
      id: 'w33d06-listen', type: 'listening', skill: 'listening', minutes: { 45: 9, 60: 12 }, outcomes: ['o-w33-skills'],
      title: L('Listening check: Saturday at the médiathèque', 'Kiểm tra nghe: thứ bảy ở thư viện'),
      steps: [
        { id: 'w33d06-l-d1', kind: 'dialogue', heading: L('La salle du fond', 'Căn phòng phía trong'), context: L('Saturday morning, 12 June. Four days before the written exam, the group revises at the médiathèque — the quietest place in the neighbourhood.', 'Sáng thứ bảy, ngày 12 tháng sáu. Bốn ngày trước bài thi viết, cả nhóm ôn tập ở thư viện — nơi yên tĩnh nhất khu phố.'), lines: [
          { sp: 'La bibliothécaire', fr: 'Bonjour, les écrivains ! Alors, on ne vient plus pour les histoires ?', en: 'Hello, writers! So, you no longer come for the stories?', vi: 'Chào các nhà văn! Sao, không còn đến vì những câu chuyện nữa à?' },
          { sp: 'Linh', fr: 'Bonjour ! Cette semaine, on vient pour la grammaire. Mercredi, c’est l’écrit — l’examen dont je rêve la nuit, malheureusement !', en: 'Hello! This week we come for grammar. Wednesday is the written exam — the exam I dream about at night, unfortunately!', vi: 'Chào chị! Tuần này chúng em đến vì ngữ pháp. Thứ tư là bài thi viết — kỳ thi mà em mơ thấy hằng đêm, tiếc là vậy!' },
          { sp: 'La bibliothécaire', fr: 'Alors la salle du fond est pour vous : c’est la salle dont les murs n’entendent rien. Et bon courage pour mercredi — les lecteurs du quartier pensent à vous.', en: 'Then the back room is for you: it is the room whose walls hear nothing. And good luck for Wednesday — the neighbourhood’s readers are thinking of you.', vi: 'Vậy căn phòng phía trong là của các em: đó là căn phòng mà những bức tường của nó không nghe thấy gì. Và chúc may mắn cho thứ tư — độc giả của khu phố đang nghĩ đến các em.' },
          { sp: 'Minh', fr: 'Merci ! Ce matin : deux heures de fiches, c’est-à-dire dix-sept petites leçons. Ensuite, on se promène — c’est le contrat. Les soirées douces, c’est ce dont Mme Dubois parle depuis deux semaines.', en: 'Thank you! This morning: two hours of cards, that is, seventeen little lessons. Then we go for a walk — that’s the deal. Soft evenings are what Mme Dubois has been talking about for two weeks.', vi: 'Cảm ơn chị! Sáng nay: hai tiếng với các tấm thẻ, tức là mười bảy bài học nhỏ. Sau đó cả nhóm đi dạo — giao kèo là vậy. Những buổi tối dịu dàng là điều cô Dubois nói đến từ hai tuần nay.' },
          { sp: 'Yuki', fr: 'Et moi, je garde la méthode du jeu : si un mot dort, je le décris. Simple, non ? C’est la chose dont je suis la plus fière cette semaine.', en: 'And me, I keep the game’s method: if a word sleeps, I describe it. Simple, isn’t it? It’s the thing I am proudest of this week.', vi: 'Còn em, em giữ phương pháp của trò chơi: nếu một từ ngủ quên, em mô tả nó. Đơn giản phải không? Đó là điều em tự hào nhất tuần này.' }],
          glossary: [['le fond', L('the back, the far end', 'phía trong cùng')], ['le lecteur / la lectrice', L('the reader', 'độc giả')]] },
        mcq('w33d06-l-q1', 'listening', 'relatives', L('« la salle dont les murs n’entendent rien » — whose walls?', '« la salle dont les murs n’entendent rien » — những bức tường của cái gì?'), ['The room’s', 'The library’s garden’s', 'The exam’s'], 0, L('dont les murs = the walls OF the room.', 'dont les murs = những bức tường CỦA căn phòng.'), { optionsVi: ['Của căn phòng', 'Của khu vườn thư viện', 'Của kỳ thi'] }),
        mcq('w33d06-l-q2', 'listening', 'exams', L('What is the group’s plan for Saturday?', 'Kế hoạch thứ bảy của nhóm là gì?'), ['Two hours of cards, then a walk', 'Revision all day and all night', 'No revision at all'], 0, L('deux heures de fiches, ensuite on se promène — c’est le contrat.', 'hai tiếng với thẻ, sau đó đi dạo — giao kèo là vậy.'), { optionsVi: ['Hai tiếng ôn thẻ, rồi đi dạo', 'Ôn cả ngày lẫn đêm', 'Không ôn gì cả'] }),
        mcq('w33d06-l-q3', 'listening', 'explaining', L('Yuki’s method when a word “sleeps”:', 'Phương pháp của Yuki khi một từ “ngủ quên”:'), ['She stops talking', 'She describes it', 'She says it in Japanese'], 1, L('si un mot dort, je le décris — the week-33 skill.', 'nếu một từ ngủ quên, em mô tả nó — kỹ năng của tuần 33.'), { optionsVi: ['Cô ấy ngừng nói', 'Cô ấy mô tả từ đó', 'Cô ấy nói bằng tiếng Nhật'] }),
        dictation('w33d06-l-dict1', 'Le calme, c’est ce dont nous avons besoin avant mercredi.', L('The Saturday sentence.', 'Câu của ngày thứ bảy.')),
      ],
    },
    {
      id: 'w33d06-read', type: 'reading', skill: 'reading', minutes: { 45: 8, 60: 10 }, outcomes: ['o-w33-skills'],
      title: L('Reading check: Linh’s email to Thu', 'Kiểm tra đọc: email của Linh gửi Thu'),
      steps: [
        { id: 'w33d06-r-text', kind: 'reading', heading: L('« Quatre jours » — l’email du samedi soir', '« Bốn ngày » — email tối thứ bảy'), words: 137, origin: 'original',
          intro: L('Saturday evening, 12 June. Linh writes to Thu in Paris — count the dont.', 'Tối thứ bảy, ngày 12 tháng sáu. Linh viết cho Thu ở Paris — hãy đếm những chữ dont.'),
          paras: [
            'Chère Thu,',
            'Quatre jours avant l’écrit ! Cette semaine, j’ai appris un petit mot dont je suis déjà amoureuse : dont. Oui, on peut aimer un mot de quatre lettres.',
            'Lundi, Mme Dubois nous a donné cette « petite clé ». Jeudi, Bastien et moi avons écrit la fiche dix-sept — la fiche dont je suis la plus fière, parce qu’elle raconte notre vie : « le concours dont on parle », « l’ami dont la grand-mère habite à Grenoble ».',
            'Et vendredi, un jeu au café : décrire un mot sans le dire. Yuki a oublié un mot et a gagné — c’est une méthode dont tout le monde parle encore !',
            'Ce soir : une heure au parc, un thé, et au lit. Mercredi, à 18 h 30, pense à moi. La semaine prochaine, je te raconte tout — c’est une promesse.',
            'Je t’embrasse, Linh'],
          annotations: {
            'a-amoureuse': { fr: 'amoureux / amoureuse (de)', en: 'in love (with)', vi: 'phải lòng, yêu', note: null } } },
        mcq('w33d06-r-q1', 'reading', 'relatives', L('Which card is Linh proudest of?', 'Linh tự hào nhất về tấm thẻ nào?'), ['Card seventeen — the dont card about their life', 'Card one', 'The vocabulary card'], 0, L('la fiche dix-sept, la fiche dont je suis la plus fière.', 'tấm thẻ mười bảy, tấm thẻ mà cô ấy tự hào nhất.'), { optionsVi: ['Thẻ mười bảy — thẻ dont về cuộc sống của họ', 'Thẻ số một', 'Thẻ từ vựng'] }),
        mcq('w33d06-r-q2', 'reading', 'exams', L('What is Linh’s plan for Saturday evening?', 'Kế hoạch tối thứ bảy của Linh là gì?'), ['A walk, a tea, and bed', 'Revision until midnight', 'A party'], 0, L('une heure au parc, un thé, et au lit — the soft evening.', 'một giờ ở công viên, uống trà, rồi đi ngủ — buổi tối dịu dàng.'), { optionsVi: ['Đi dạo, uống trà, rồi đi ngủ', 'Ôn bài đến nửa đêm', 'Một bữa tiệc'] }),
        mcq('w33d06-r-q3', 'reading', 'relatives', L('« un petit mot dont je suis déjà amoureuse » — dont works here because…', '« un petit mot dont je suis déjà amoureuse » — dont đúng ở đây vì…'), ['amoureux takes de', 'mot is masculine', 'it is a question'], 0, L('amoureuse DE ce mot → dont.', 'amoureuse DE từ ấy → dont.'), { optionsVi: ['amoureux đi với de', 'mot là giống đực', 'đây là câu hỏi'] }),
      ],
    },
    {
      id: 'w33d06-produce', type: 'production', skill: 'writing', minutes: { 45: 10, 60: 14 }, outcomes: ['o-w33-skills'],
      title: L('Writing and speaking check', 'Kiểm tra viết và nói'),
      steps: [
        { id: 'w33d06-w1', kind: 'write', skill: 'writing',
          prompt: L('Your week in review (50–70 words): the thing you are proudest of (dont), the thing you still need (ce dont or dont), and your plan for the next three days — d’abord, ensuite, enfin.', 'Tuần của bạn nhìn lại (50–70 từ): điều bạn tự hào nhất (dont), điều bạn còn cần (ce dont hoặc dont), và kế hoạch cho ba ngày tới — d’abord, ensuite, enfin.'),
          model: 'Cette semaine, la chose dont je suis le plus fier, c’est ma nouvelle clé : dont ! La chose dont j’ai encore besoin, c’est le calme. Alors voilà mon plan. D’abord, dimanche, je relis mes fiches le matin. Ensuite, lundi et mardi, je dors huit heures par nuit. Enfin, mercredi, j’arrive tôt, je respire — et j’écris.',
          hints: [{ re: "(?<![a-zà-ÿœ])dont(?![a-zà-ÿœ])", label: L('A dont sentence.', 'Đã có câu dont.'), miss: L('Use dont: la chose dont je suis fier…', 'Dùng dont: la chose dont je suis fier…') },
            { re: "(?<![a-zà-ÿœ])d[’\\x27]abord(?![a-zà-ÿœ])", label: L('The steps begin.', 'Các bước đã bắt đầu.'), miss: L('Plan with d’abord…', 'Lập kế hoạch với d’abord…') },
            { re: "(?<![a-zà-ÿœ])enfin(?![a-zà-ÿœ])", label: L('The steps close.', 'Các bước đã khép lại.'), miss: L('Close with enfin…', 'Khép lại với enfin…') }],
          checklist: [L('One dont and one ce dont (or two dont).', 'Một dont và một ce dont (hoặc hai dont).'), L('Three ordered steps.', 'Ba bước theo thứ tự.'), L('50–70 words.', '50–70 từ.')] },
        { id: 'w33d06-s1', kind: 'speak', skill: 'speaking',
          prompt: L('Speaking check: define « un examen » without saying the word — qui or que, then dont, then ça veut dire.', 'Kiểm tra nói: định nghĩa « un examen » mà không nói ra từ đó — qui hoặc que, rồi dont, rồi ça veut dire.'),
          question: 'Dernier tour du jeu des définitions : à toi !', reference: 'C’est un rendez-vous qu’on prépare pendant des semaines. C’est le jour dont toute la classe parle depuis un mois. Ça veut dire : des questions, du silence, et après — une glace, si tout va bien !' },
        { id: 'w33d06-s2', kind: 'speak', skill: 'speaking', optional45: true,
          prompt: L('Say your Sunday plan aloud with one donc and one dont.', 'Nói to kế hoạch chủ nhật của bạn với một donc và một dont.'),
          question: 'Et demain dimanche, tu fais quoi ?', reference: 'Demain, je révise seulement le matin, donc l’après-midi est libre. Je vais me promener au parc — c’est le calme dont j’ai besoin, sans fiches, sans téléphone. Le soir, un bon repas et au lit avant onze heures !' },
      ],
    },
    {
      id: 'w33d06-check', type: 'consolidation', skill: 'review', minutes: { 45: 8, 60: 11 }, outcomes: ['o-w33-grammar', 'o-w33-skills'],
      title: L('Weekly check: 10 questions', 'Kiểm tra tuần: 10 câu hỏi'),
      steps: [
        info('w33d06-c-i1', L('Before you start', 'Trước khi bắt đầu'), [
          { t: 'p', text: L('Ten questions on the week: dont in all three jobs, dont vs donc, the explainer’s toolbox and the education words. This is a self-check to guide your revision — not a scored test, a certificate or a DELF result.', 'Mười câu hỏi về tuần học: dont trong cả ba vai trò, dont và donc, hộp dụng cụ giải thích và từ vựng giáo dục. Đây là bài tự kiểm tra để định hướng ôn tập — không phải bài thi có điểm, chứng chỉ hay kết quả DELF.') },
        ]),
        mcq('w33d06-c1', 'grammar', 'relatives', L('1. Voilà le dictionnaire … j’ai besoin.', '1. Đây là cuốn từ điển … tôi cần.'), ['que', 'dont', 'qui'], 1, L('avoir besoin de → dont.', 'avoir besoin de → dont.')),
        mcq('w33d06-c2', 'grammar', 'relatives', L('2. C’est un ami … la famille habite à Hué.', '2. Đó là một người bạn … gia đình của cậu ấy sống ở Huế.'), ['dont', 'que', 'où'], 0, L('the family OF the friend → dont la famille.', 'gia đình CỦA người bạn → dont la famille.')),
        mcq('w33d06-c3', 'grammar', 'relatives', L('3. Il a bien dormi, … il n’est pas fatigué.', '3. Cậu ấy ngủ ngon, … cậu ấy không mệt.'), ['dont', 'donc', 'que'], 1, L('A consequence → donc [dɔ̃k].', 'Một hệ quả → donc [dɔ̃k].')),
        mcq('w33d06-c4', 'grammar', 'relatives', L('4. La chose … me souviens le mieux, c’est le premier cours.', '4. Điều mà tôi nhớ rõ nhất là buổi học đầu tiên.'), ['que je', 'dont je me', 'qui je me'], 1, L('se souvenir de → dont je me souviens.', 'se souvenir de → dont je me souviens.')),
        mcq('w33d06-c5', 'grammar', 'relatives', L('5. Which is wrong?', '5. Câu nào SAI?'), ['la salle où nous avons cours', 'le mot dont sa définition est simple', 'l’exercice que je préfère'], 1, L('After dont: the article — dont LA définition.', 'Sau dont: mạo từ — dont LA définition.'), { optionsVi: ['la salle où nous avons cours', 'le mot dont sa définition est simple', 'l’exercice que je préfère'] }),
        mcq('w33d06-c6', 'grammar', 'explaining', L('6. « L’écrit dure 1 h 30, … quatre-vingt-dix minutes. »', '6. « L’écrit dure 1 h 30, … chín mươi phút. »'), ['par exemple', 'c’est-à-dire', 'd’abord'], 1, L('c’est-à-dire — the same thing, clearer.', 'c’est-à-dire — cùng một điều, rõ hơn.')),
        mcq('w33d06-c7', 'vocabulary', 'education', L('7. Le professeur…, l’élève apprend.', '7. Giáo viên…, học viên học.'), ['enseigne', 's’inscrit', 'comprend'], 0, L('enseigner — to teach.', 'enseigner — dạy.')),
        mcq('w33d06-c8', 'vocabulary', 'exams', L('8. Mercredi 16 juin à 18 h 30, la classe passe…', '8. Thứ tư 16 tháng sáu lúc 18 giờ 30, cả lớp thi…'), ['l’oral', 'l’écrit', 'le concours'], 1, L('l’écrit — salle 15, 1 h 30. The orals come the week of 21 June.', 'l’écrit — phòng 15, 1 giờ 30 phút. Thi nói vào tuần của ngày 21 tháng sáu.')),
        mcq('w33d06-c9', 'grammar', 'explaining', L('9. You forgot a word in the oral. The best tool:', '9. Bạn quên một từ khi thi nói. Công cụ tốt nhất:'), ['Silence', 'C’est une chose qui… / dont…', 'Changing the subject'], 1, L('Describe it — say it another way. The examiner hears your grammar working.', 'Hãy mô tả nó — lối nói vòng. Giám khảo nghe thấy ngữ pháp của bạn đang hoạt động.'), { optionsVi: ['Im lặng', 'C’est une chose qui… / dont…', 'Đổi chủ đề'] }),
        mcq('w33d06-c10', 'grammar', 'relatives', L('10. Du courage et du sommeil : voilà … nous avons besoin !', '10. Can đảm và giấc ngủ: đó là … chúng ta cần!'), ['ce que', 'ce qui', 'ce dont'], 2, L('avoir besoin de → ce dont.', 'avoir besoin de → ce dont.')),
      ],
    },
  ],
};

day.provenance.created = '2026-12-01';

day.provenance.created = '2026-12-01';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-12-01', by: 'Claude (AI acting as French teacher) + automated QA', notes: "Two explanation quotes updated after their dialogue lines changed (on se promène; une heure au parc); promenade (untaught noun) rewritten around se promener; en forme removed from the check; la salle silencieuse heading simplified; Minh quotes Mme Dubois’s week-31 soirées douces verbatim as canon. The 10-item check covers all three dont jobs, dont vs donc, c’est-à-dire and the education words, with the standard self-check honesty wording." };

require('./_culture')(day);
module.exports = day;
