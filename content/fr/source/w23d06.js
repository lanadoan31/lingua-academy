// Week 23 · Day 6 — Week 23 review: qui, que, où and the linking words; weekly check. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const day = {
  ...meta(23, 6, 'a2', L('Week 23 review: ideas, connected', 'Ôn tập tuần 23: những ý tưởng được kết nối')),
  prerequisites: ['fr-a2-w23-d05'],
  outcomes: [
    { id: 'o-w23-grammar', ...L('Choose qui, que / qu’ or où, and link sentences with parce que / car, donc / alors, pourtant.', 'Chọn qui, que / qu’ hoặc où, và nối câu với parce que / car, donc / alors, pourtant.') },
    { id: 'o-w23-skills', ...L('Understand and produce connected descriptions and stories.', 'Hiểu và tạo ra những miêu tả, câu chuyện có kết nối.') },
  ],
  vocabulary: [],
  activities: [
    {
      id: 'w23d06-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 10, 60: 13 }, outcomes: ['o-w23-grammar'],
      title: L('Review: the connection kit', 'Ôn tập: bộ đồ nghề kết nối'),
      grammarTopic: { id: 'g-w23-review', level: 'a2', title: L('Week 23 grammar review', 'Ôn tập ngữ pháp tuần 23') },
      steps: [
        info('w23d06-g-sum', L('One minute, the whole week', 'Một phút, cả tuần'), [
          { t: 'objective', text: L('Today you review qui, que, où and the linking words — and this week’s words.', 'Hôm nay bạn ôn lại qui, que, où và các từ nối — cùng từ vựng tuần này.') },
          { t: 'table', head: [L('Tool', 'Công cụ'), L('Rule', 'Quy tắc'), L('Example', 'Ví dụ')], rows: [
            ['qui', L('subject — a verb follows', 'chủ ngữ — động từ theo sau'), 'une église qui a huit siècles'],
            ['que / qu’', L('object — a subject follows; qu’ before a vowel', 'tân ngữ — chủ ngữ theo sau; qu’ trước nguyên âm'), 'un plat que j’adore · un jeu qu’on aime'],
            ['où', L('place, or time after jour / soir / moment…', 'nơi chốn, hoặc thời gian sau jour / soir / moment…'), 'le café où il travaille · le jour où je suis arrivé'],
            ['parce que · car', L('the cause', 'nguyên nhân'), 'Je ris parce que c’est drôle.'],
            ['donc · alors', L('the result', 'kết quả'), 'C’était férié, donc pas de classe.'],
            ['pourtant', L('the surprise', 'sự ngạc nhiên'), 'Il a 90 ans ; pourtant, il fait du vélo.']] },
        ]),
        mcq('w23d06-g-e1', 'grammar', 'relatives', L('C’est un chanteur … tout le monde connaît.', 'Đó là ca sĩ … ai cũng biết.'), ['qui', 'que', 'où'], 1, L('tout le monde (a subject) follows → que.', 'Theo sau là tout le monde (chủ ngữ) → que.')),
        mcq('w23d06-g-e2', 'grammar', 'relatives', L('Le marché est l’endroit … Sofia va le samedi.', 'Chợ là nơi … Sofia đến vào thứ bảy.'), ['que', 'qui', 'où'], 2, L('She goes THERE → où.', 'Cô ấy đến ĐÓ → où.')),
        text('w23d06-g-e3', 'grammar', 'relatives', L('Complete: C’est une émission ___ on écoute à la radio.', 'Hoàn thành: C’est une émission ___ on écoute à la radio.'), ['qu’'], L('que + on → qu’on.', 'que + on → qu’on.'), { frame: 'C’est une émission ___ on écoute à la radio.' }),
        mcq('w23d06-g-e4', 'grammar', 'connectors', L('Il pleuvait, … nous avons pris la traboule.', 'Trời mưa, … chúng tôi đi qua traboule.'), ['parce que', 'alors', 'pourtant'], 1, L('Taking the traboule is the result → alors.', 'Đi qua traboule là kết quả → alors.')),
        text('w23d06-g-e5', 'grammar', 'relatives', L('Complete: Je me souviens du soir ___ l’acteur est venu au cinéma.', 'Hoàn thành: Je me souviens du soir ___ l’acteur est venu au cinéma.'), ['où'], L('After le soir → où.', 'Sau le soir → où.'), { frame: 'Je me souviens du soir ___ l’acteur est venu au cinéma.' }),
        order('w23d06-g-e6', 'grammar', 'relatives', L('Put the words in order: “The café where I work is old.”', 'Sắp xếp các từ: “Quán cà phê nơi tôi làm việc thì cũ.”'),
          ['Le', 'café', 'où', 'je', 'travaille', 'est', 'vieux'], L('le café où je travaille…', 'le café où je travaille…'), ['je', 'où', 'Le', 'vieux', 'café', 'est', 'travaille']),
        mcq('w23d06-g-e7', 'grammar', 'connectors', L('Pourquoi tu aimes ce quartier ? — … il est calme.', 'Pourquoi tu aimes ce quartier ? — … il est calme.'), ['Car', 'Donc', 'Parce qu’'], 2, L('Answering pourquoi → parce que (+ il → parce qu’il).', 'Trả lời pourquoi → parce que (+ il → parce qu’il).')),
      ],
    },
    {
      id: 'w23d06-listen', type: 'listening', skill: 'listening', minutes: { 45: 9, 60: 12 }, outcomes: ['o-w23-skills'],
      title: L('Listening check', 'Kiểm tra nghe'),
      steps: [
        { id: 'w23d06-l-d1', kind: 'dialogue', heading: L('Le soir de la visite', 'Buổi tối sau chuyến thăm'), context: L('Sunday 4 April, evening, at the flat-share. Yuki and Mei tell Kenji about the Vieux-Lyon tour.', 'Chủ nhật, ngày 4 tháng tư, buổi tối, ở căn hộ chung. Yuki và Mei kể cho Kenji về chuyến thăm Vieux-Lyon.'), lines: [
          { sp: 'Kenji', fr: 'Alors, cette visite ? Racontez !', en: 'So, that tour? Tell me!', vi: 'Sao rồi, chuyến thăm ấy? Kể đi!' },
          { sp: 'Yuki', fr: 'C’était le plus beau quartier que je connais à Lyon ! Hugo est un guide qui explique très bien.', en: 'It was the most beautiful neighbourhood I know in Lyon! Hugo is a guide who explains very well.', vi: 'Đó là khu phố đẹp nhất mà tớ biết ở Lyon! Hugo là một hướng dẫn viên giải thích rất hay.' },
          { sp: 'Mei', fr: 'On a pris une traboule — un petit chemin qui passe sous les maisons. Yuki a adoré.', en: 'We took a traboule — a little path that goes under the houses. Yuki loved it.', vi: 'Bọn tớ đi qua một traboule — lối đi nhỏ xuyên dưới các ngôi nhà. Yuki mê lắm.' },
          { sp: 'Yuki', fr: 'Et il y a une église qui a huit siècles ! Au Japon, les bâtiments que je connais sont plus jeunes.', en: 'And there’s a church that is eight centuries old! In Japan, the buildings I know are younger.', vi: 'Và có một nhà thờ đã tám thế kỷ! Ở Nhật, những tòa nhà tớ biết trẻ hơn nhiều.' },
          { sp: 'Kenji', fr: 'Et le moment que vous avez préféré ?', en: 'And the moment you liked best?', vi: 'Thế khoảnh khắc mọi người thích nhất?' },
          { sp: 'Mei', fr: 'La fin ! Linh nous a montré un café où on boit le meilleur chocolat chaud du quartier. C’était plein, pourtant on a trouvé une table.', en: 'The end! Linh showed us a café where you drink the best hot chocolate in the neighbourhood. It was full, yet we found a table.', vi: 'Đoạn cuối! Linh chỉ cho bọn tớ quán cà phê nơi có sô-cô-la nóng ngon nhất khu. Quán đông kín, vậy mà vẫn tìm được bàn.' },
          { sp: 'Kenji', fr: 'Donc, dimanche prochain… vous m’emmenez ?', en: 'So, next Sunday… you’re taking me?', vi: 'Vậy thì chủ nhật tới… cho tớ đi cùng nhé?' }],
          glossary: [['plein', L('full (week 21)', 'đầy, đông kín (tuần 21)')]] },
        mcq('w23d06-l-q1', 'listening', 'relatives', L('What does Yuki say about Hugo?', 'Yuki nói gì về Hugo?'), ['He is a guide who explains very well', 'He talks too much', 'He knows Japan'], 0, L('un guide qui explique très bien.', 'un guide qui explique très bien.'), { optionsVi: ['Cậu ấy là hướng dẫn viên giải thích rất hay', 'Cậu ấy nói nhiều quá', 'Cậu ấy biết nước Nhật'] }),
        mcq('w23d06-l-q2', 'listening', 'relatives', L('« Un petit chemin qui passe sous les maisons » — what is it?', '« Un petit chemin qui passe sous les maisons » — đó là gì?'), ['A metro line', 'A traboule', 'A river'], 1, L('The traboule from day 5.', 'Traboule từ ngày 5.'), { optionsVi: ['Một tuyến tàu điện ngầm', 'Một traboule', 'Một con sông'] }),
        mcq('w23d06-l-q3', 'listening', 'relatives', L('« C’était plein, pourtant on a trouvé une table » — pourtant signals…', '« C’était plein, pourtant on a trouvé une table » — pourtant báo hiệu…'), ['a cause', 'a result', 'a surprise'], 2, L('Full café, yet a table: surprising but true.', 'Quán kín chỗ, vậy mà có bàn: ngạc nhiên nhưng có thật.'), { optionsVi: ['nguyên nhân', 'kết quả', 'sự ngạc nhiên'] }),
        mcq('w23d06-l-q4', 'listening', 'relatives', L('What does Kenji want?', 'Kenji muốn gì?'), ['To visit Japan', 'To come along next Sunday', 'To drink hot chocolate at home'], 1, L('Donc, dimanche prochain… vous m’emmenez ?', 'Donc, dimanche prochain… vous m’emmenez ?'), { optionsVi: ['Thăm Nhật Bản', 'Đi cùng vào chủ nhật tới', 'Uống sô-cô-la nóng ở nhà'] }),
        dictation('w23d06-l-dict1', 'C’est un café où on boit un très bon chocolat chaud.', L('où + on boit (place).', 'où + on boit (nơi chốn).')),
      ],
    },
    {
      id: 'w23d06-read', type: 'reading', skill: 'reading', minutes: { 45: 8, 60: 10 }, outcomes: ['o-w23-skills'],
      title: L('Reading check', 'Kiểm tra đọc'),
      steps: [
        { id: 'w23d06-r-text', kind: 'reading', heading: L('Linh’s email to Chloé', 'Email của Linh gửi Chloé'), words: 123, origin: 'original',
          intro: L('Sunday evening: Linh sums up a very full week for Chloé.', 'Tối chủ nhật: Linh tóm tắt một tuần dày đặc cho Chloé.'),
          paras: [
            'Chère Chloé,',
            'Quelle semaine ! Lundi, c’était férié, donc pas de classe : on a joué aux devinettes au café — des devinettes que Léa a préparées, avec des œufs en chocolat.',
            'Mercredi soir, Hugo a participé à un jeu à la radio. Il a gagné, car il connaissait l’écrivain qui a écrit « Le Petit Prince » ! Son cadeau : deux places pour le cinéma… où il travaille. On a beaucoup ri.',
            'Jeudi, Bastien m’a fait un poisson d’avril — je t’expliquerai, c’est une histoire que tu vas adorer.',
            'Et aujourd’hui, Hugo nous a montré le Vieux-Lyon, le quartier où chaque pierre raconte le passé. Viens à Lyon ! C’est une ville qu’on ne peut pas oublier.',
            'Je t’embrasse, Linh'],
          annotations: {} },
        mcq('w23d06-r-q1', 'reading', 'connectors', L('« C’était férié, donc pas de classe » — donc introduces…', '« C’était férié, donc pas de classe » — donc dẫn vào…'), ['the result', 'the cause', 'a surprise'], 0, L('No class is the result of the holiday.', 'Không có lớp là kết quả của ngày nghỉ lễ.'), { optionsVi: ['kết quả', 'nguyên nhân', 'sự ngạc nhiên'] }),
        mcq('w23d06-r-q2', 'reading', 'relatives', L('Why did Hugo win the radio game?', 'Vì sao Hugo thắng trò chơi trên đài?'), ['He knew the writer of Le Petit Prince', 'He phoned first', 'He works at the radio'], 0, L('car il connaissait l’écrivain qui a écrit « Le Petit Prince ».', 'car il connaissait l’écrivain qui a écrit « Le Petit Prince ».'), { optionsVi: ['Cậu ấy biết tác giả Hoàng tử bé', 'Cậu ấy gọi điện đầu tiên', 'Cậu ấy làm ở đài'] }),
        mcq('w23d06-r-q3', 'reading', 'relatives', L('« Le cinéma… où il travaille » — why is the prize funny?', '« Le cinéma… où il travaille » — vì sao giải thưởng buồn cười?'), ['The cinema is closed', 'The tickets are for the cinema where he works', 'He hates films'], 1, L('Two tickets for his own workplace.', 'Hai vé cho chính nơi cậu ấy làm việc.'), { optionsVi: ['Rạp phim đóng cửa', 'Vé dành cho rạp nơi cậu ấy làm việc', 'Cậu ấy ghét phim'] }),
        mcq('w23d06-r-q4', 'reading', 'relatives', L('« Une ville qu’on ne peut pas oublier » — qu’ is…', '« Une ville qu’on ne peut pas oublier » — qu’ là…'), ['qui before a vowel', 'que before a vowel', 'où before a vowel'], 1, L('que + on → qu’on; qui never elides.', 'que + on → qu’on; qui không bao giờ mất i.'), { optionsVi: ['qui trước nguyên âm', 'que trước nguyên âm', 'où trước nguyên âm'] }),
      ],
    },
    {
      id: 'w23d06-produce', type: 'production', skill: 'writing', minutes: { 45: 10, 60: 14 }, outcomes: ['o-w23-skills'],
      title: L('Writing and speaking check', 'Kiểm tra viết và nói'),
      steps: [
        { id: 'w23d06-w1', kind: 'write', skill: 'writing',
          prompt: L('Write your own week-recap message (50–70 words) to a friend: one qui, one que (or qu’), one où, and one donc or alors.', 'Viết tin nhắn tóm tắt tuần của bạn (50–70 từ) gửi một người bạn: một qui, một que (hoặc qu’), một où, và một donc hoặc alors.'),
          model: 'Quelle semaine ! Lundi, j’ai trouvé un petit café qui fait des gâteaux incroyables. Mercredi, j’ai écouté une émission que j’aime beaucoup. Et samedi, je suis retournée au parc où on fait nos pique-niques — il pleuvait, alors on a bu un chocolat chaud. Une semaine simple, mais une semaine que je n’oublierai pas !',
          hints: [{ re: '(?<![a-zà-ÿœ])qui [a-zéèêâîôç]+', label: L('A qui.', 'Đã có qui.'), miss: L('Add a qui: un café qui fait…', 'Thêm qui: un café qui fait…') },
            { re: "(?<![a-zà-ÿœ])(que |qu['’])[a-zà-ÿœ]+", label: L('A que.', 'Đã có que.'), miss: L('Add a que: une émission que j’aime…', 'Thêm que: une émission que j’aime…') },
            { re: '(?<![a-zà-ÿœ])où [a-zà-ÿœ’ ]+', label: L('An où.', 'Đã có où.'), miss: L('Add an où: le parc où…', 'Thêm où: le parc où…') },
            { re: '(?<![a-zà-ÿœ])(donc|alors)(?![a-zà-ÿœ])', label: L('A donc or alors.', 'Đã có donc hoặc alors.'), miss: L('Link a result: donc / alors…', 'Nối một kết quả: donc / alors…') }],
          checklist: [L('qui + verb; que + subject; où after places and time words.', 'qui + động từ; que + chủ ngữ; où sau nơi chốn và từ chỉ thời gian.'), L('50 to 70 words.', 'Từ 50 đến 70 từ.')] },
        { id: 'w23d06-s1', kind: 'speak', skill: 'speaking',
          prompt: L('Answer aloud with full sentences: What is a dish you love? A place where you feel good? A person who makes you laugh?', 'Trả lời to bằng câu đầy đủ: Món ăn bạn yêu thích? Nơi bạn thấy dễ chịu? Người làm bạn cười?'),
          question: 'Un plat, un endroit, une personne — avec qui, que, où !', reference: 'Le phở est un plat que je mange le dimanche. Mon endroit, c’est la cuisine, où tout le monde parle en même temps. Et la personne qui me fait rire… c’est mon petit frère, bien sûr !' },
        { id: 'w23d06-s2', kind: 'speak', skill: 'speaking', optional45: true,
          prompt: L('In two sentences, explain aloud why you are learning French — with parce que, and a result with donc.', 'Trong hai câu, nói to vì sao bạn học tiếng Pháp — với parce que, và một kết quả với donc.'),
          question: 'Pourquoi le français ?', reference: 'J’apprends le français parce que je rêve de travailler à Lyon. C’est difficile, donc je révise un peu chaque jour — et ça marche !' },
      ],
    },
    {
      id: 'w23d06-check', type: 'consolidation', skill: 'review', minutes: { 45: 8, 60: 11 }, outcomes: ['o-w23-grammar', 'o-w23-skills'],
      title: L('Weekly check', 'Kiểm tra tuần'),
      steps: [
        info('w23d06-c-intro', L('Your week 23 self-check', 'Tự kiểm tra tuần 23'), [
          { t: 'p', text: L('Ten questions on this week. Aim for at least eight correct. This is a self-check for practice, not an official or scored test; review any lesson where you miss more than one question.', 'Mười câu hỏi về tuần này. Hãy cố gắng đúng ít nhất tám câu. Đây là bài tự kiểm tra để luyện tập, không phải bài thi chính thức hay có chấm điểm; hãy ôn lại bài học nào bạn sai nhiều hơn một câu.') },
        ]),
        mcq('w23d06-c1', 'grammar', 'relatives', L('C’est une personne … travaille la nuit.', 'Đó là người … làm việc ban đêm.'), ['qui', 'que', 'où'], 0, L('A verb follows → qui.', 'Theo sau là động từ → qui.')),
        mcq('w23d06-c2', 'grammar', 'relatives', L('C’est le gâteau … Léa fait pour les fêtes.', 'Đó là cái bánh … Léa làm cho các dịp lễ.'), ['qui', 'où', 'que'], 2, L('Léa (a subject) follows → que.', 'Theo sau là Léa (chủ ngữ) → que.')),
        text('w23d06-c3', 'grammar', 'relatives', L('Complete: Lyon est la ville ___ je travaille.', 'Hoàn thành: Lyon est la ville ___ je travaille.'), ['où'], L('I work THERE → où.', 'Tôi làm việc Ở ĐÓ → où.'), { frame: 'Lyon est la ville ___ je travaille.' }),
        mcq('w23d06-c4', 'grammar', 'relatives', L('Je me souviens du jour … nous avons visité le Vieux-Lyon.', 'Tôi nhớ cái ngày … chúng tôi thăm Vieux-Lyon.'), ['quand', 'où', 'que'], 1, L('After le jour → où, never quand.', 'Sau le jour → où, không bao giờ dùng quand.')),
        text('w23d06-c5', 'grammar', 'relatives', L('Complete: C’est un jeu ___ on adore.', 'Hoàn thành: C’est un jeu ___ on adore.'), ['qu’'], L('que + on → qu’on.', 'que + on → qu’on.'), { frame: 'C’est un jeu ___ on adore.' }),
        mcq('w23d06-c6', 'listening', 'relatives', L('Listen. What do you hear?', 'Nghe. Bạn nghe thấy gì?'), ['qui chante', 'qu’elle chante'], 1, L('[kɛl]: qu’elle.', '[kɛl]: qu’elle.'), { audio: 'C’est la chanson qu’elle chante le matin.' }),
        mcq('w23d06-c7', 'grammar', 'connectors', L('Je prends la traboule … il pleut.', 'Tôi đi qua traboule … trời mưa.'), ['donc', 'parce qu’', 'pourtant'], 1, L('The rain is the cause → parce qu’il pleut.', 'Mưa là nguyên nhân → parce qu’il pleut.')),
        mcq('w23d06-c8', 'grammar', 'connectors', L('C’est férié, … les magasins sont fermés.', 'Hôm nay nghỉ lễ, … các cửa hàng đóng cửa.'), ['donc', 'parce que', 'car'], 0, L('Closed shops are the result → donc.', 'Cửa hàng đóng cửa là kết quả → donc.')),
        mcq('w23d06-c9', 'listening', 'connectors', L('Listen. Why does she revise every day?', 'Nghe. Vì sao cô ấy ôn bài mỗi ngày?'), ['The exam is in June', 'She has nothing else to do', 'Her friend asks her to'], 0, L('parce que l’examen est en juin.', 'parce que l’examen est en juin.'), { audio: 'Je révise un peu chaque jour parce que l’examen est en juin.', optionsVi: ['Kỳ thi vào tháng sáu', 'Cô ấy không có việc gì khác', 'Bạn cô ấy nhờ'] }),
        mcq('w23d06-c10', 'grammar', 'relatives', L('Which sentence is correct?', 'Câu nào đúng?'), ['C’est un ami que habite à Lyon.', 'C’est un ami qui habite à Lyon.', 'C’est un ami où habite à Lyon.'], 1, L('A verb follows → qui (and qui never elides).', 'Theo sau là động từ → qui (và qui không bao giờ mất i).')),
      ],
    },
  ],
};

day.provenance.created = '2026-11-30';

day.provenance.created = '2026-11-30';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-11-30', by: 'Claude (AI acting as French teacher) + automated QA', notes: "Yuki's le plus beau quartier que je connais kept in the indicative (the subjunctive after superlatives is B1; colloquial indicative is realistic for a learner speaking). The preceding-object agreement in que Léa a préparées stays recognition-only, consistent with week 21. retourner (week 14) verified before use in the model." };

require('./_culture')(day);
module.exports = day;
