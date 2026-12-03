// Week 15 · Day 6 — Week 15 review and check (the imparfait: habits, descriptions, then and now). AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const day = {
  ...meta(15, 6, 'a2', L('Week 15 review: when we were young', 'Ôn tập tuần 15: khi chúng ta còn nhỏ')),
  prerequisites: ['fr-a2-w15-d05'],
  outcomes: [
    { id: 'o-w15-imparfait', ...L('Form and use the imparfait for habits and descriptions; ne… plus; avant / maintenant.', 'Chia và dùng imparfait cho thói quen và miêu tả; ne… plus; avant / maintenant.') },
    { id: 'o-w15-listen-read', ...L('Understand spoken and written childhood memories.', 'Hiểu những kỷ niệm tuổi thơ dạng nói và viết.') },
    { id: 'o-w15-produce', ...L('Describe a person or a place from your past, in writing and speaking.', 'Miêu tả một người hay một nơi trong quá khứ của bạn, khi viết và khi nói.') },
  ],
  vocabulary: [],
  activities: [
    {
      id: 'w15d06-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 10, 60: 13 }, outcomes: ['o-w15-imparfait'],
      title: L('Review: the imparfait', 'Ôn tập: thì imparfait'),
      grammarTopic: { id: 'g-w15-review', level: 'a2', title: L('Week 15 grammar review', 'Ôn tập ngữ pháp tuần 15') },
      steps: [
        info('w15d06-g-sum', L('Week 15 at a glance', 'Tuần 15 tóm tắt'), [
          { t: 'list', items: [
            L('Form: nous form of the present minus -ons + -ais, -ais, -ait, -ions, -iez, -aient. être → ét-. je mangeais, je commençais.', 'Cách chia: dạng nous ở hiện tại bỏ -ons + -ais, -ais, -ait, -ions, -iez, -aient. être → ét-. je mangeais, je commençais.'),
            L('Use: habits (Le dimanche, nous allions…), descriptions (C’était… Il y avait… Il faisait…), age (J’avais dix ans).', 'Cách dùng: thói quen (Le dimanche, nous allions…), miêu tả (C’était… Il y avait… Il faisait…), tuổi (J’avais dix ans).'),
            L('Hearing: je parle / je parlais / j’ai parlé — listen for the auxiliary at the start.', 'Nghe: je parle / je parlais / j’ai parlé — hãy nghe trợ động từ ở đầu.'),
            L('Then and now: Avant + imparfait; maintenant + present. ne… plus (de): je n’ai plus de moto. toujours / encore = still.', 'Xưa và nay: Avant + imparfait; maintenant + hiện tại. ne… plus (de): je n’ai plus de moto. toujours / encore = vẫn.'),
            L('Seasons: en été, en automne, en hiver, au printemps.', 'Các mùa: en été, en automne, en hiver, au printemps.'),
            L('Next week: imparfait or passé composé in the same story.', 'Tuần sau: imparfait hay passé composé trong cùng một câu chuyện.')] },
        ]),
        text('w15d06-g-e1', 'grammar', 'imparfait', L('Complete with habiter: Quand j’étais petit, nous ___ à la campagne.', 'Hoàn thành với habiter: Quand j’étais petit, nous ___ à la campagne.'), ['habitions'], L('nous habit- + -ions.', 'nous habit- + -ions.'), { frame: 'Quand j’étais petit, nous ___ à la campagne.' }),
        mcq('w15d06-g-e2', 'grammar', 'imparfait', L('Quand j’étais enfant, à Hué, il … très chaud en été.', 'Quand j’étais enfant, à Hué, il … très chaud en été.'), ['faisait', 'fait', 'faisais'], 0, L('il faisait.', 'il faisait.')),
        mcq('w15d06-g-e3', 'grammar', 'imparfait', L('Mes grands-parents … un grand jardin.', 'Mes grands-parents … un grand jardin.'), ['avait', 'avions', 'avaient'], 2, L('ils → -aient: avaient.', 'ils → -aient: avaient.')),
        text('w15d06-g-e4', 'grammar', 'imparfait', L('Complete with manger: Je ___ chez ma grand-mère le dimanche.', 'Hoàn thành với manger: Je ___ chez ma grand-mère le dimanche.'), ['mangeais'], L('je mangeais (keep the e).', 'je mangeais (giữ chữ e).'), { frame: 'Je ___ chez ma grand-mère le dimanche.' }),
        mcq('w15d06-g-e5', 'grammar', 'then-now', L('Avant, je jouais au tennis. Maintenant, je ne joue … au tennis.', 'Avant, je jouais au tennis. Maintenant, je ne joue … au tennis.'), ['jamais', 'plus', 'pas encore'], 1, L('ne… plus = not any more.', 'ne… plus = không… nữa.')),
        order('w15d06-g-e6', 'grammar', 'imparfait', L('Put the words in order: “When I was ten, I lived in Hue.”', 'Sắp xếp các từ: “Khi tôi mười tuổi, tôi sống ở Huế.”'),
          ['Quand', 'j’avais', 'dix', 'ans', 'j’habitais', 'à', 'Hué'], L('Quand j’avais dix ans, j’habitais à Hué.', 'Quand j’avais dix ans, j’habitais à Hué.'), ['Hué', 'j’habitais', 'Quand', 'ans', 'à', 'dix', 'j’avais'], { alts: [['J’habitais', 'à', 'Hué', 'quand', 'j’avais', 'dix', 'ans']] }),
      ],
    },
    {
      id: 'w15d06-listen', type: 'listening', skill: 'listening', minutes: { 45: 9, 60: 12 }, outcomes: ['o-w15-listen-read'],
      title: L('Listening check', 'Kiểm tra nghe'),
      steps: [
        { id: 'w15d06-l-d1', kind: 'dialogue', heading: L('Le cinéma de mon grand-père', 'Le cinéma de mon grand-père'), context: L('Léa and Hugo talk after a film at the cinema where Hugo works.', 'Léa và Hugo nói chuyện sau một bộ phim ở rạp chiếu phim nơi Hugo làm việc.'), lines: [
          { sp: 'Léa', fr: 'Tu adores le cinéma depuis quand ?', en: 'Since when have you loved the cinema?', vi: 'Cậu mê điện ảnh từ khi nào thế?' },
          { sp: 'Hugo', fr: 'Depuis toujours ! Quand j’étais petit, le samedi après-midi, j’allais au cinéma avec mon grand-père. Il connaissait tous les acteurs.', en: 'Forever! When I was little, on Saturday afternoons, I went to the cinema with my grandfather. He knew all the actors.', vi: 'Từ xưa đến giờ! Hồi nhỏ, chiều thứ bảy nào tớ cũng đi xem phim với ông. Ông biết hết các diễn viên.' },
          { sp: 'Léa', fr: 'C’était où ?', en: 'Where was it?', vi: 'Ở đâu thế?' },
          { sp: 'Hugo', fr: 'Dans un petit cinéma de quartier. Il n’y avait pas beaucoup de places, et ça sentait le pop-corn. Aujourd’hui, ce cinéma n’existe plus.', en: 'In a small neighbourhood cinema. There weren’t many seats, and it smelled of popcorn. Today that cinema doesn’t exist any more.', vi: 'Một rạp nhỏ trong khu phố. Không có nhiều ghế, và có mùi bỏng ngô. Bây giờ rạp đó không còn nữa.' },
          { sp: 'Léa', fr: 'Et tu voulais devenir acteur ?', en: 'And did you want to be an actor?', vi: 'Thế cậu có muốn làm diễn viên không?' },
          { sp: 'Hugo', fr: 'Non, réalisateur ! Je faisais des petits films avec le téléphone de ma mère.', en: 'No, a director! I made little films with my mother’s phone.', vi: 'Không, đạo diễn cơ! Tớ làm những bộ phim nhỏ bằng điện thoại của mẹ.' }],
          glossary: [['depuis toujours', L('forever, as long as I can remember', 'từ xưa đến giờ')], ['connaître (il connaissait)', L('to know (a person, a place) (he knew)', 'biết, quen (người, nơi chốn) (ông ấy biết)')], ['exister', L('to exist', 'tồn tại')], ['un réalisateur', L('a film director', 'đạo diễn')]] },
        mcq('w15d06-l-q1', 'listening', 'imparfait', L('Who did Hugo go to the cinema with as a child?', 'Hồi nhỏ Hugo đi xem phim với ai?'), ['His father', 'His grandfather', 'Léa'], 1, L('avec mon grand-père.', 'avec mon grand-père.'), { optionsVi: ['Bố', 'Ông', 'Léa'] }),
        mcq('w15d06-l-q2', 'listening', 'imparfait', L('What was the cinema like?', 'Rạp chiếu phim đó thế nào?'), ['Big and modern', 'Small, with few seats, smelling of popcorn', 'Far from his home'], 1, L('un petit cinéma… pas beaucoup de places… ça sentait le pop-corn.', 'un petit cinéma… pas beaucoup de places… ça sentait le pop-corn.'), { optionsVi: ['Lớn và hiện đại', 'Nhỏ, ít ghế, có mùi bỏng ngô', 'Xa nhà anh ấy'] }),
        mcq('w15d06-l-q3', 'listening', 'then-now', L('Does the cinema still exist?', 'Rạp chiếu phim đó còn không?'), ['Yes', 'No'], 1, L('ce cinéma n’existe plus.', 'ce cinéma n’existe plus.'), { optionsVi: ['Còn', 'Không'] }),
        mcq('w15d06-l-q4', 'listening', 'imparfait', L('What did Hugo want to be?', 'Hugo từng muốn làm nghề gì?'), ['A film director', 'An actor', 'A cinema employee'], 0, L('réalisateur !', 'réalisateur !'), { optionsVi: ['Đạo diễn', 'Diễn viên', 'Nhân viên rạp chiếu phim'] }),
        dictation('w15d06-l-dict1', 'Le samedi, j’allais au cinéma avec mon grand-père.', L('j’allais: all- + -ais; grand-père with a hyphen.', 'j’allais: all- + -ais; grand-père có gạch nối.')),
      ],
    },
    {
      id: 'w15d06-read', type: 'reading', skill: 'reading', minutes: { 45: 8, 60: 10 }, outcomes: ['o-w15-listen-read'],
      title: L('Reading check', 'Kiểm tra đọc'),
      steps: [
        { id: 'w15d06-r-text', kind: 'reading', heading: L('Kenji : mon enfance en musique', 'Kenji : mon enfance en musique'), words: 101, origin: 'original',
          paras: [
            'Quand j’étais petit, j’habitais à Yokohama, près de Tokyo. Ma mère était professeure de piano, alors il y avait toujours de la musique à la maison. Chaque matin, avant l’école, je jouais du piano pendant une heure.',
            'Je n’aimais pas beaucoup le sport, et à l’école, j’étais assez timide. Le dimanche, nous allions chez mes grands-parents, à la campagne : c’était calme, et ça sentait le riz et le thé.',
            'Aujourd’hui, je joue toujours du piano tous les jours, mais je ne joue plus seulement de la musique classique : j’adore les chansons françaises !'],
          annotations: {} },
        mcq('w15d06-r-q1', 'reading', 'imparfait', L('What was Kenji’s mother’s job?', 'Mẹ Kenji làm nghề gì?'), ['A piano teacher', 'A singer', 'A nurse'], 0, L('Ma mère était professeure de piano.', 'Ma mère était professeure de piano.'), { optionsVi: ['Giáo viên piano', 'Ca sĩ', 'Y tá'] }),
        mcq('w15d06-r-q2', 'reading', 'imparfait', L('When did he play the piano as a child?', 'Hồi nhỏ anh ấy chơi piano lúc nào?'), ['Every evening', 'Every morning before school', 'On Sundays'], 1, L('Chaque matin, avant l’école.', 'Chaque matin, avant l’école.'), { optionsVi: ['Mỗi tối', 'Mỗi sáng trước giờ học', 'Vào chủ nhật'] }),
        mcq('w15d06-r-q3', 'reading', 'imparfait', L('How was Kenji at school?', 'Ở trường Kenji thế nào?'), ['Quite shy', 'Very sporty', 'Very chatty'], 0, L('j’étais assez timide.', 'j’étais assez timide.'), { optionsVi: ['Khá nhút nhát', 'Rất thích thể thao', 'Rất nói nhiều'] }),
        mcq('w15d06-r-q4', 'reading', 'then-now', L('What has changed in his music?', 'Âm nhạc của anh ấy đã thay đổi thế nào?'), ['He doesn’t play the piano any more', 'He doesn’t play only classical music any more', 'He plays less'], 1, L('je ne joue plus seulement de la musique classique.', 'je ne joue plus seulement de la musique classique.'), { optionsVi: ['Anh ấy không chơi piano nữa', 'Anh ấy không chỉ chơi nhạc cổ điển nữa', 'Anh ấy chơi ít hơn'] }),
      ],
    },
    {
      id: 'w15d06-produce', type: 'production', skill: 'writing', minutes: { 45: 10, 60: 14 }, outcomes: ['o-w15-produce'],
      title: L('Writing and speaking check', 'Kiểm tra viết và nói'),
      steps: [
        { id: 'w15d06-w1', kind: 'write', skill: 'writing',
          prompt: L('Describe an important person from your childhood (60–80 words): who, what they were like, what you did together, and what is different now.', 'Miêu tả một người quan trọng trong tuổi thơ của bạn (60–80 từ): là ai, người đó thế nào, hai người thường làm gì cùng nhau, và bây giờ có gì khác.'),
          model: 'Quand j’étais petite, ma grand-mère habitait avec nous. Elle était petite, avec des cheveux blancs, et elle riait tout le temps. Le matin, elle préparait le phở, et le soir, elle racontait des histoires de son village. Le dimanche, nous allions au marché ensemble. Maintenant, j’habite en France et je ne vois plus ma grand-mère tous les jours, mais je téléphone à ma famille chaque week-end.',
          hints: [{ re: '(?<![a-zà-ÿœ])(?!(mais|jamais|français|anglais|vrais|frais)(?![a-zà-ÿœ]))[a-zéèêâîôç]+(ais|ait|ions|iez|aient)(?![a-zà-ÿœ])', label: L('The imparfait.', 'Đã có imparfait.'), miss: L('Use the imparfait: elle était, nous allions…', 'Dùng imparfait: elle était, nous allions…') },
            { re: '(?<![a-zà-ÿœ])(maintenant|aujourd[’\']hui)(?![a-zà-ÿœ])', label: L('Then and now.', 'Đã có xưa và nay.'), miss: L('Add what is different now: Maintenant…', 'Thêm điều khác biệt bây giờ: Maintenant…') }],
          checklist: [L('imparfait for description and habits; present for now.', 'imparfait cho miêu tả và thói quen; hiện tại cho bây giờ.'), L('Adjectives agree with the person (elle était petite).', 'Tính từ hòa hợp với người (elle était petite).'), L('60 to 80 words.', 'Từ 60 đến 80 từ.')] },
        { id: 'w15d06-s1', kind: 'speak', skill: 'speaking',
          prompt: L('Describe your house or flat when you were a child (three sentences).', 'Miêu tả ngôi nhà hoặc căn hộ của bạn khi bạn còn nhỏ (ba câu).'),
          question: 'C’était comment, ta maison, quand tu étais petit ?', reference: 'C’était une petite maison dans une rue calme. Il y avait un jardin avec un grand arbre. En été, nous mangions dehors.' },
        { id: 'w15d06-s2', kind: 'speak', skill: 'speaking', optional45: true,
          prompt: L('Say one thing you still do and one thing you don’t do any more since you were a child.', 'Nói một việc bạn vẫn làm và một việc bạn không làm nữa so với hồi nhỏ.'),
          question: 'Et maintenant, qu’est-ce que tu fais toujours ?', reference: 'Je lis toujours des bandes dessinées, mais je ne grimpe plus aux arbres !' },
      ],
    },
    {
      id: 'w15d06-check', type: 'consolidation', skill: 'review', minutes: { 45: 8, 60: 11 }, outcomes: ['o-w15-imparfait'],
      title: L('Weekly check', 'Kiểm tra cuối tuần'),
      steps: [
        info('w15d06-c-intro', L('Your Week 15 check', 'Bài kiểm tra tuần 15'), [
          { t: 'p', text: L('Ten questions on this week. Aim for at least eight correct. This is a self-check for practice, not a scored test; if you miss several questions on one day, go back to that lesson.', 'Mười câu hỏi về tuần này. Hãy cố gắng đúng ít nhất tám câu. Đây là bài tự kiểm tra để luyện tập, không phải bài thi có chấm điểm; nếu bạn sai nhiều câu của cùng một ngày, hãy học lại bài đó.') },
        ]),
        mcq('w15d06-c1', 'grammar', 'imparfait', L('Quand nous … petits, nous jouions dans la rue.', 'Quand nous … petits, nous jouions dans la rue.'), ['étions', 'sommes', 'étaient'], 0, L('être → nous étions.', 'être → nous étions.')),
        text('w15d06-c2', 'grammar', 'imparfait', L('Complete with faire: Qu’est-ce que tu ___ le dimanche ?', 'Hoàn thành với faire: Qu’est-ce que tu ___ le dimanche ?'), ['faisais'], L('tu fais- + -ais.', 'tu fais- + -ais.'), { frame: 'Qu’est-ce que tu ___ le dimanche ?' }),
        mcq('w15d06-c3', 'listening', 'imparfait', L('Listen. Which tense?', 'Nghe. Thì nào?'), ['imparfait', 'passé composé', 'present'], 0, L('No auxiliary, [ɛ] at the end: elle chantait.', 'Không có trợ động từ, [ɛ] ở cuối: elle chantait.'), { audio: 'Elle chantait tous les soirs.', optionsVi: ['imparfait', 'passé composé', 'hiện tại'] }),
        mcq('w15d06-c4', 'grammar', 'imparfait', L('À dix ans, j’… un chien.', 'À dix ans, j’… un chien.'), ['étais', 'avais', 'ai'], 1, L('avoir → j’avais.', 'avoir → j’avais.')),
        text('w15d06-c5', 'grammar', 'imparfait', L('Put in the past (description): Il y a beaucoup de motos. → Il ___ beaucoup de motos.', 'Chuyển sang quá khứ (miêu tả): Il y a beaucoup de motos. → Il ___ beaucoup de motos.'), ['y avait'], L('il y avait.', 'il y avait.'), { frame: 'Il ___ beaucoup de motos.' }),
        mcq('w15d06-c6', 'grammar', 'imparfait', L('Quand nous étions petits, nous … souvent des crêpes. (manger)', 'Quand nous étions petits, nous … souvent des crêpes. (manger)'), ['mangeons', 'mangions', 'mangeaient'], 1, L('nous mangions (no e before i).', 'nous mangions (không có e trước i).')),
        text('w15d06-c7', 'grammar', 'then-now', L('Translate: “I don’t have a car any more.”', 'Dịch: “Tôi không còn ô tô nữa.”'), ['Je n’ai plus de voiture.'], L('ne… plus + de.', 'ne… plus + de.')),
        mcq('w15d06-c8', 'vocabulary', 'childhood', L('“Au printemps” means…', '“Au printemps” nghĩa là…'), ['in spring', 'in summer', 'in autumn'], 0, L('le printemps = spring.', 'le printemps = mùa xuân.'), { optionsVi: ['vào mùa xuân', 'vào mùa hè', 'vào mùa thu'] }),
        mcq('w15d06-c9', 'grammar', 'then-now', L('Avant, elle … à Madrid ; maintenant, elle … à Lyon.', 'Avant, elle … à Madrid ; maintenant, elle … à Lyon.'), ['habite / habitait', 'habitait / habite', 'habitait / habitait'], 1, L('avant + imparfait; maintenant + present.', 'avant + imparfait; maintenant + hiện tại.')),
        text('w15d06-c10', 'grammar', 'imparfait', L('Complete with vouloir: Quand il était petit, il ___ devenir pilote.', 'Hoàn thành với vouloir: Quand il était petit, il ___ devenir pilote.'), ['voulait'], L('il voul- + -ait.', 'il voul- + -ait.'), { frame: 'Quand il était petit, il ___ devenir pilote.' }),
      ],
    },
  ],
};

day.provenance.created = '2026-11-30';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-11-30', by: 'Claude (AI acting as French teacher) + automated QA', notes: "Two non-word distractors (fait été, mangeions) replaced. Two items accepted only the imparfait although the present was also correct without a past context; context added. Object pronouns (la, lui) removed from the writing model. Checked: Kenji’s childhood near Tokyo, Hugo’s age fits filming with a phone, Linh phones her family at weekends." };

require('./_culture')(day);
module.exports = day;
