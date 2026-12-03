// Week 15 · Day 1 — The imparfait: formation; past habits (Quand j’étais petit(e)…). AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-enfance', fr: 'enfance', pos: 'noun', gender: 'f', article: 'l’', plural: 'enfances', ipa: 'ɑ̃.fɑ̃s', en: 'childhood', vi: 'tuổi thơ',
    ex: { fr: 'J’ai passé mon enfance à Hanoï.', en: 'I spent my childhood in Hanoi.', vi: 'Tôi đã trải qua tuổi thơ ở Hà Nội.' }, note: L('From enfant (week 2).', 'Từ enfant (tuần 2).') },
  { id: 'v-autrefois', fr: 'autrefois', pos: 'adverb', ipa: 'o.tʁə.fwa', en: 'in the past, in the old days', vi: 'ngày xưa',
    ex: { fr: 'Autrefois, il n’y avait pas de métro ici.', en: 'In the old days there was no metro here.', vi: 'Ngày xưa ở đây không có tàu điện ngầm.' }, note: null },
  { id: 'v-avant', fr: 'avant', pos: 'adverb', ipa: 'a.vɑ̃', en: 'before; in the past', vi: 'trước đây, trước',
    ex: { fr: 'Avant, je jouais au football ; maintenant, je cours.', en: 'I used to play football; now I run.', vi: 'Trước đây tôi chơi bóng đá; bây giờ tôi chạy bộ.' }, note: L('avant + noun = before: avant le dîner. The opposite of après (week 14).', 'avant + danh từ = trước: avant le dîner. Ngược với après (tuần 14).') },
  { id: 'v-village', fr: 'village', pos: 'noun', gender: 'm', article: 'le', plural: 'villages', ipa: 'vi.laʒ', en: 'village', vi: 'làng',
    ex: { fr: 'Mes grands-parents habitaient dans un petit village.', en: 'My grandparents lived in a small village.', vi: 'Ông bà tôi sống ở một ngôi làng nhỏ.' }, note: null },
  { id: 'v-jouet', fr: 'jouet', pos: 'noun', gender: 'm', article: 'le', plural: 'jouets', ipa: 'ʒwɛ', en: 'toy', vi: 'đồ chơi',
    ex: { fr: 'Je n’avais pas beaucoup de jouets.', en: 'I didn’t have many toys.', vi: 'Tôi không có nhiều đồ chơi.' }, note: L('From jouer (week 4).', 'Từ jouer (tuần 4).') },
  { id: 'v-ecoleprimaire', fr: 'école primaire', pos: 'noun', gender: 'f', article: 'l’', plural: 'écoles primaires', ipa: 'e.kɔl pʁi.mɛʁ', en: 'primary school, elementary school', vi: 'trường tiểu học',
    ex: { fr: 'À l’école primaire, j’adorais le dessin.', en: 'At primary school I loved drawing.', vi: 'Ở trường tiểu học, tôi rất thích vẽ.' }, note: L('Then le collège (11–15) and le lycée (15–18).', 'Sau đó là le collège (11–15 tuổi) và le lycée (15–18 tuổi).') },
  { id: 'v-grimper', fr: 'grimper', pos: 'verb', ipa: 'gʁɛ̃.pe', en: 'to climb', vi: 'leo, trèo',
    ex: { fr: 'Nous grimpions aux arbres.', en: 'We used to climb trees.', vi: 'Chúng tôi hay trèo cây.' }, note: L('un arbre = a tree.', 'un arbre = cái cây.') },
  { id: 'v-maintenant', fr: 'maintenant', pos: 'adverb', ipa: 'mɛ̃t.nɑ̃', en: 'now', vi: 'bây giờ',
    ex: { fr: 'Avant, j’habitais à Hué ; maintenant, j’habite à Lyon.', en: 'I used to live in Hue; now I live in Lyon.', vi: 'Trước đây tôi sống ở Huế; bây giờ tôi sống ở Lyon.' }, note: L('Pairs well with avant to compare then and now.', 'Thường đi cùng avant để so sánh xưa và nay.') },
];

const day = {
  ...meta(15, 1, 'a2', L('When I was little: the imparfait', 'Khi tôi còn nhỏ: thì imparfait')),
  prerequisites: ['fr-a2-w14-d06'],
  outcomes: [
    { id: 'o-imparfait-form', ...L('Form the imparfait from the nous form of the present (nous parlons → je parlais); être → j’étais.', 'Tạo thì imparfait từ dạng nous ở hiện tại (nous parlons → je parlais); être → j’étais.') },
    { id: 'o-past-habits', ...L('Talk about past habits: Quand j’étais petit(e), je jouais… tous les dimanches.', 'Nói về thói quen trong quá khứ: Quand j’étais petit(e), je jouais… tous les dimanches.') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w15d01-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 6, 60: 8 }, outcomes: ['o-past-habits'],
      title: L('New words: childhood', 'Từ mới: tuổi thơ'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w15d01-v-match', 'vocabulary', 'childhood', L('Match each word with its meaning.', 'Nối mỗi từ với nghĩa của nó.'),
          [['l’enfance', L('childhood', 'tuổi thơ')], ['autrefois', L('in the old days', 'ngày xưa')], ['le village', L('the village', 'làng')],
           ['le jouet', L('the toy', 'đồ chơi')], ['grimper', L('to climb', 'trèo')], ['maintenant', L('now', 'bây giờ')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w15d01-v-e1', 'vocabulary', 'childhood', L('Children aged 6 to 11 in France go to…', 'Trẻ em từ 6 đến 11 tuổi ở Pháp học ở…'), ['le lycée', 'l’école primaire', 'l’université'], 1, L('école primaire (6–11), collège (11–15), lycée (15–18).', 'école primaire (6–11), collège (11–15), lycée (15–18).')),
      ],
    },
    {
      id: 'w15d01-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 15, 60: 19 }, outcomes: ['o-imparfait-form', 'o-past-habits'],
      title: L('Grammar: the imparfait', 'Ngữ pháp: thì imparfait'),
      grammarTopic: { id: 'g-imparfait-intro', level: 'a2', title: L('The imparfait: formation; past habits', 'Thì imparfait: cách chia; thói quen trong quá khứ') },
      steps: [
        info('w15d01-g-i1', L('A second past tense', 'Thì quá khứ thứ hai'), [
          { t: 'objective', text: L('By the end of this lesson you can say what you used to do when you were a child.', 'Cuối bài, bạn có thể nói những gì bạn thường làm khi còn nhỏ.') },
          { t: 'p', text: L('The passé composé (weeks 13–14) tells what happened. The imparfait describes how things were and what used to happen again and again: habits, routines, descriptions.', 'Passé composé (tuần 13–14) kể điều gì đã xảy ra. Imparfait miêu tả mọi thứ đã như thế nào và những việc thường lặp đi lặp lại: thói quen, nếp sinh hoạt, miêu tả.') },
          { t: 'p', text: L('How to form it: take the nous form of the present, remove -ons, add the endings. It works for almost every verb.', 'Cách chia: lấy dạng nous ở hiện tại, bỏ -ons, thêm đuôi. Cách này đúng với hầu hết mọi động từ.') },
          { t: 'table', head: [L('Subject', 'Chủ ngữ'), L('Ending', 'Đuôi'), 'parler (nous parl-ons)', 'faire (nous fais-ons)'], rows: [
            ['je', '-ais', 'je parlais', 'je faisais'], ['tu', '-ais', 'tu parlais', 'tu faisais'], ['il / elle / on', '-ait', 'il parlait', 'il faisait'],
            ['nous', '-ions', 'nous parlions', 'nous faisions'], ['vous', '-iez', 'vous parliez', 'vous faisiez'], ['ils / elles', '-aient', 'ils parlaient', 'ils faisaient']] },
          { t: 'tip', text: L('Four of the six forms sound the same [ɛ]: je parlais, tu parlais, il parlait, ils parlaient. Only nous [jɔ̃] and vous [je] sound different.', 'Bốn trong sáu dạng đọc giống nhau [ɛ]: je parlais, tu parlais, il parlait, ils parlaient. Chỉ nous [jɔ̃] và vous [je] đọc khác.') },
          { t: 'p', text: L('One exception: être → ét-: j’étais, tu étais, il était, nous étions, vous étiez, ils étaient. You already know c’était (week 13).', 'Một ngoại lệ: être → ét-: j’étais, tu étais, il était, nous étions, vous étiez, ils étaient. Bạn đã biết c’était (tuần 13).') },
          { t: 'examples', rows: [
            ['Quand j’étais petite, j’habitais à Hanoï.', L('When I was little, I lived in Hanoi.', 'Khi tôi còn nhỏ, tôi sống ở Hà Nội.')],
            ['Le dimanche, nous mangions chez ma grand-mère.', L('On Sundays we used to eat at my grandmother’s.', 'Chủ nhật, chúng tôi thường ăn ở nhà bà.')],
            ['Il ne regardait pas la télévision.', L('He didn’t (use to) watch television.', 'Anh ấy không (hay) xem ti vi.')]] },
          { t: 'compare', text: L('English often uses “used to” or “would” for habits: I used to play / I would play. Vietnamese uses hồi đó, ngày xưa, hay, thường. French uses the imparfait.', 'Tiếng Anh thường dùng “used to” hoặc “would” cho thói quen. Tiếng Việt dùng hồi đó, ngày xưa, hay, thường. Tiếng Pháp dùng imparfait.') },
          { t: 'mistakes', rows: [
            ['Quand j’ai été petit…', 'Quand j’étais petit…', L('Childhood description: imparfait.', 'Miêu tả tuổi thơ: imparfait.')],
            ['je mangais', 'je mangeais', L('Keep the e of nous mangeons: je mangeais, il mangeait.', 'Giữ chữ e của nous mangeons: je mangeais, il mangeait.')],
            ['ils jouaient [ʒu.ɛnt]', 'ils jouaient [ʒu.ɛ]', L('-aient is said [ɛ]: the -nt is silent.', '-aient đọc là [ɛ]: -nt câm.')]] },
        ]),
        mcq('w15d01-g-e1', 'grammar', 'imparfait', L('Quand j’… petit, j’habitais à Hué.', 'Quand j’… petit, j’habitais à Hué.'), ['étais', 'ai été', 'suis'], 0, L('être in the imparfait: j’étais.', 'être ở imparfait: j’étais.')),
        text('w15d01-g-e2', 'grammar', 'imparfait', L('Complete with jouer: Le samedi, nous ___ au football.', 'Hoàn thành với jouer: Le samedi, nous ___ au football.'), ['jouions'], L('nous jou- + -ions.', 'nous jou- + -ions.'), { frame: 'Le samedi, nous ___ au football.' }),
        mcq('w15d01-g-e3', 'grammar', 'imparfait', L('Ma grand-mère … très bien.', 'Ma grand-mère … très bien.'), ['cuisinait', 'cuisinais', 'cuisinaient'], 0, L('elle → -ait: elle cuisinait.', 'elle → -ait: elle cuisinait.')),
        text('w15d01-g-e4', 'grammar', 'imparfait', L('Complete with faire: Mes parents ___ les courses le samedi.', 'Hoàn thành với faire: Mes parents ___ les courses le samedi.'), ['faisaient'], L('nous faisons → fais- + -aient.', 'nous faisons → fais- + -aient.'), { frame: 'Mes parents ___ les courses le samedi.' }),
        mcq('w15d01-g-e5', 'grammar', 'imparfait', L('Tu … beaucoup de jouets ? (avoir)', 'Tu … beaucoup de jouets ? (avoir)'), ['avait', 'avais', 'aviez'], 1, L('nous avons → av- + -ais: tu avais.', 'nous avons → av- + -ais: tu avais.')),
        text('w15d01-g-e6', 'grammar', 'imparfait', L('Complete with manger: Je ___ du riz tous les jours.', 'Hoàn thành với manger: Je ___ du riz tous les jours.'), ['mangeais'], L('nous mangeons → mange- + -ais: je mangeais (keep the e).', 'nous mangeons → mange- + -ais: je mangeais (giữ chữ e).'), { frame: 'Je ___ du riz tous les jours.' }),
        mcq('w15d01-g-e7', 'grammar', 'imparfait', L('Which sentence describes a habit in the past?', 'Câu nào miêu tả một thói quen trong quá khứ?'), ['Samedi, j’ai joué au tennis.', 'Le samedi, je jouais au tennis.', 'Samedi, je vais jouer au tennis.'], 1, L('le samedi (every Saturday) + imparfait = a habit.', 'le samedi (mỗi thứ bảy) + imparfait = thói quen.')),
        text('w15d01-g-e8', 'grammar', 'imparfait', L('Make it negative: Il regardait la télévision. → Il ___ la télévision.', 'Chuyển sang phủ định: Il regardait la télévision. → Il ___ la télévision.'), ['ne regardait pas'], L('ne… pas around the verb.', 'ne… pas bao quanh động từ.'), { frame: 'Il ___ la télévision.' }),
        order('w15d01-g-e9', 'grammar', 'imparfait', L('Put the words in order: “When I was little, I lived in a village.”', 'Sắp xếp các từ: “Khi tôi còn nhỏ, tôi sống ở một ngôi làng.”'),
          ['Quand', 'j’étais', 'petit', 'j’habitais', 'dans', 'un', 'village'], L('Quand j’étais petit, j’habitais dans un village.', 'Quand j’étais petit, j’habitais dans un village.'), ['village', 'j’habitais', 'Quand', 'un', 'petit', 'dans', 'j’étais'], { alts: [['J’habitais', 'dans', 'un', 'village', 'quand', 'j’étais', 'petit']] }),
      ],
    },
    {
      id: 'w15d01-listen', type: 'listening', skill: 'listening', minutes: { 45: 12, 60: 16 }, outcomes: ['o-past-habits'],
      title: L('Listening: childhoods in class', 'Nghe: tuổi thơ trong lớp học'),
      steps: [
        { id: 'w15d01-l-d1', kind: 'dialogue', heading: L('Quand vous étiez petits…', 'Quand vous étiez petits…'), context: L('Monday 25 January. Mme Dubois starts the lesson on the imparfait.', 'Thứ hai, ngày 25 tháng một. Cô Dubois bắt đầu bài về thì imparfait.'), lines: [
          { sp: 'Mme Dubois', fr: 'Aujourd’hui, on parle de votre enfance. Linh, vous habitiez où, quand vous étiez petite ?', en: 'Today we’re talking about your childhood. Linh, where did you live when you were little?', vi: 'Hôm nay chúng ta nói về tuổi thơ. Linh, hồi nhỏ em sống ở đâu?' },
          { sp: 'Linh', fr: 'J’habitais à Hanoï, avec mes parents, mon frère et ma grand-mère. Le matin, ma grand-mère préparait le petit-déjeuner, et le soir, elle racontait des histoires.', en: 'I lived in Hanoi, with my parents, my brother and my grandmother. In the morning my grandmother made breakfast, and in the evening she told stories.', vi: 'Em sống ở Hà Nội, với bố mẹ, em trai và bà. Buổi sáng, bà làm bữa sáng, còn buổi tối, bà kể chuyện.' },
          { sp: 'Mme Dubois', fr: 'C’est joli. Et vous, Minh ?', en: 'That’s lovely. And you, Minh?', vi: 'Hay quá. Còn em, Minh?' },
          { sp: 'Minh', fr: 'Moi, à Hué, je jouais au football dans la rue avec mes copains. Ma sœur Hoa et moi, nous allions à l’école à vélo.', en: 'Me, in Hue, I played football in the street with my friends. My sister Hoa and I went to school by bike.', vi: 'Em thì ở Huế, em chơi bóng đá ngoài đường với bạn bè. Em gái Hoa và em đi học bằng xe đạp.' },
          { sp: 'Anna', fr: 'Moi, je n’aimais pas l’école ! Je préférais grimper aux arbres dans le jardin.', en: 'I didn’t like school! I preferred climbing trees in the garden.', vi: 'Em thì không thích đi học! Em thích trèo cây trong vườn hơn.' },
          { sp: 'Mme Dubois', fr: 'Ha ha ! Et moi, à Bordeaux, je lisais tout le temps. J’étais très sérieuse !', en: 'Ha ha! And I, in Bordeaux, read all the time. I was very serious!', vi: 'Ha ha! Còn cô, ở Bordeaux, cô đọc sách suốt. Cô rất nghiêm túc!' }],
          glossary: [['raconter des histoires', L('to tell stories', 'kể chuyện')], ['les copains', L('friends, mates (informal)', 'bạn bè (thân mật)')], ['tout le temps', L('all the time', 'suốt, lúc nào cũng')]] },
        mcq('w15d01-l-q1', 'listening', 'imparfait', L('What did Linh’s grandmother do in the evening?', 'Buổi tối bà của Linh làm gì?'), ['She cooked', 'She told stories', 'She watched TV'], 1, L('le soir, elle racontait des histoires.', 'le soir, elle racontait des histoires.'), { optionsVi: ['Bà nấu ăn', 'Bà kể chuyện', 'Bà xem ti vi'] }),
        mcq('w15d01-l-q2', 'listening', 'imparfait', L('How did Minh and Hoa go to school?', 'Minh và Hoa đi học bằng gì?'), ['By bike', 'On foot', 'By bus'], 0, L('nous allions à l’école à vélo.', 'nous allions à l’école à vélo.'), { optionsVi: ['Bằng xe đạp', 'Đi bộ', 'Bằng xe buýt'] }),
        mcq('w15d01-l-q3', 'listening', 'imparfait', L('What did Anna prefer as a child?', 'Hồi nhỏ Anna thích gì hơn?'), ['Reading', 'Playing football', 'Climbing trees'], 2, L('Je préférais grimper aux arbres.', 'Je préférais grimper aux arbres.'), { optionsVi: ['Đọc sách', 'Chơi bóng đá', 'Trèo cây'] }),
        mcq('w15d01-l-q4', 'listening', 'imparfait', L('How does Mme Dubois describe herself as a child?', 'Cô Dubois miêu tả mình hồi nhỏ thế nào?'), ['Very serious; she read all the time', 'Very sporty', 'Very shy'], 0, L('je lisais tout le temps. J’étais très sérieuse !', 'je lisais tout le temps. J’étais très sérieuse !'), { optionsVi: ['Rất nghiêm túc; cô đọc sách suốt', 'Rất thích thể thao', 'Rất nhút nhát'] }),
        mcq('w15d01-l-q5', 'listening', 'imparfait', L('Listen. Habit (imparfait) or one event (passé composé)?', 'Nghe. Thói quen (imparfait) hay một sự việc (passé composé)?'), ['habit (imparfait)', 'one event (passé composé)'], 0, L('je jouais [ʒu.ɛ] + tous les jours = a habit.', 'je jouais [ʒu.ɛ] + tous les jours = thói quen.'), { audio: 'Je jouais au tennis tous les jours.', optionsVi: ['thói quen (imparfait)', 'một sự việc (passé composé)'] }),
        mcq('w15d01-l-q6', 'listening', 'imparfait', L('Listen. Habit (imparfait) or one event (passé composé)?', 'Nghe. Thói quen (imparfait) hay một sự việc (passé composé)?'), ['habit (imparfait)', 'one event (passé composé)'], 1, L('j’ai joué + samedi dernier = one event.', 'j’ai joué + samedi dernier = một sự việc.'), { audio: 'J’ai joué au tennis samedi dernier.', optionsVi: ['thói quen (imparfait)', 'một sự việc (passé composé)'] }),
        dictation('w15d01-l-dict1', 'Quand j’étais petit, je jouais dans la rue.', L('j’étais and jouais: -ais.', 'j’étais và jouais: -ais.'), ['Quand j’étais petite, je jouais dans la rue.']),
      ],
    },
    {
      id: 'w15d01-produce', type: 'production', skill: 'writing', minutes: { 45: 7, 60: 9 }, outcomes: ['o-past-habits'],
      title: L('Writing and speaking: your childhood', 'Viết và nói: tuổi thơ của bạn'),
      steps: [
        { id: 'w15d01-w1', kind: 'write', skill: 'writing',
          prompt: L('Write 4 sentences about your childhood: where you lived, what you did on Sundays, what you liked, and one thing you didn’t do.', 'Viết 4 câu về tuổi thơ của bạn: bạn sống ở đâu, chủ nhật bạn làm gì, bạn thích gì, và một việc bạn không làm.'),
          model: 'Quand j’étais petit, j’habitais à Marseille, près du port. Le dimanche, je jouais au football avec mon père. J’adorais la mer. Je n’aimais pas beaucoup l’école !',
          hints: [{ re: '(?<![a-zà-ÿœ])(j[’\']?étais|étions)(?![a-zà-ÿœ])', label: L('être in the imparfait.', 'Đã có être ở imparfait.'), miss: L('Start with Quand j’étais petit(e)…', 'Bắt đầu bằng Quand j’étais petit(e)…') },
            { re: '(?<![a-zà-ÿœ])(?!(mais|jamais|français|anglais|vrais|frais)(?![a-zà-ÿœ]))[a-zéèêâîôç]+(ais|ait|ions|iez|aient)(?![a-zà-ÿœ])', label: L('A verb in the imparfait.', 'Đã có động từ ở imparfait.'), miss: L('Use the imparfait: je jouais, j’habitais…', 'Dùng imparfait: je jouais, j’habitais…') },
            { re: "(?<![a-zà-ÿœ])(ne|n['’])\\s?[a-zéèêâîôç]+(ais|ait|ions|iez|aient) pas(?![a-zà-ÿœ])", label: L('A negative.', 'Đã có câu phủ định.'), miss: L('Add a negative: je n’aimais pas…', 'Thêm câu phủ định: je n’aimais pas…') }],
          checklist: [L('Imparfait endings: -ais, -ais, -ait, -ions, -iez, -aient.', 'Đuôi imparfait: -ais, -ais, -ait, -ions, -iez, -aient.'), L('être → j’étais.', 'être → j’étais.'), L('manger → je mangeais (keep the e).', 'manger → je mangeais (giữ chữ e).')] },
        { id: 'w15d01-s1', kind: 'speak', skill: 'speaking', optional45: true,
          prompt: L('A friend asks what you used to do on Sundays when you were a child. Answer with two habits.', 'Một người bạn hỏi hồi nhỏ chủ nhật bạn thường làm gì. Trả lời với hai thói quen.'),
          question: 'Quand tu étais petit, qu’est-ce que tu faisais le dimanche ?', reference: 'Le dimanche, je mangeais chez mes grands-parents, et l’après-midi, je jouais avec mes cousins.' },
      ],
    },
    {
      id: 'w15d01-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 5, 60: 8 }, outcomes: ['o-imparfait-form'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        match('w15d01-c1', 'grammar', 'imparfait', L('Match each subject with the right form of habiter.', 'Nối mỗi chủ ngữ với dạng đúng của habiter.'),
          [['j’', L('habitais', 'habitais')], ['il', L('habitait', 'habitait')], ['nous', L('habitions', 'habitions')], ['vous', L('habitiez', 'habitiez')], ['ils', L('habitaient', 'habitaient')]],
          L('Stem habit- + -ais, -ait, -ions, -iez, -aient.', 'Gốc habit- + -ais, -ait, -ions, -iez, -aient.')),
        text('w15d01-c2', 'grammar', 'imparfait', L('Complete with être: Nous ___ très contents.', 'Hoàn thành với être: Nous ___ très contents.'), ['étions'], L('être → ét- + -ions.', 'être → ét- + -ions.'), { frame: 'Nous ___ très contents.' }),
        mcq('w15d01-c3', 'grammar', 'passe-compose-etre', L('Review from week 14: Linh … partie à 9 h 15.', 'Ôn tuần 14: Linh … partie à 9 h 15.'), ['a', 'es', 'est'], 2, L('partir: être (passé composé).', 'partir: être (passé composé).')),
      ],
    },
  ],
};

day.provenance.created = '2026-11-30';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-11-30', by: 'Claude (AI acting as French teacher) + automated QA', notes: "A mistakes row mixed two forms and an explanation of -aient was unclear; both rewritten. A writing hint for imparfait endings also matched mais / jamais / français; excluded. Checked: formation from the nous stem, être → ét-, -ais / -ait / -aient all [ɛ], je mangeais, habit vs single event, 25 January 2027 is a Monday." };

require('./_culture')(day);
module.exports = day;
