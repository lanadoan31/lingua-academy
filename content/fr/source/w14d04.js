// Week 14 · Day 4 — Avoir or être in one story; agreement with nous / on; le lendemain, plus tard; writing about a visit. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-revenir', fr: 'revenir', pos: 'verb', ipa: 'ʁə.və.niʁ', en: 'to come back', vi: 'quay lại, trở lại',
    conj: L('like venir: je reviens… ils reviennent — passé composé: je suis revenu(e)', 'giống venir: je reviens… ils reviennent — passé composé: je suis revenu(e)'),
    ex: { fr: 'Elle est revenue chercher son téléphone.', en: 'She came back to get her phone.', vi: 'Cô ấy quay lại lấy điện thoại.' }, note: null },
  { id: 'v-repartir', fr: 'repartir', pos: 'verb', ipa: 'ʁə.paʁ.tiʁ', en: 'to leave again, to set off again', vi: 'lại đi, lên đường trở về',
    ex: { fr: 'Mes parents sont repartis lundi.', en: 'My parents left again on Monday.', vi: 'Bố mẹ tôi đã về vào thứ hai.' }, note: L('re- = again: revenir, repartir, recommencer.', 're- = lại: revenir, repartir, recommencer.') },
  { id: 'v-puis', fr: 'puis', pos: 'adverb', ipa: 'pɥi', en: 'then', vi: 'rồi, sau đó',
    ex: { fr: 'Nous avons mangé, puis nous sommes sortis.', en: 'We ate, then we went out.', vi: 'Chúng tôi ăn, rồi chúng tôi đi chơi.' }, note: L('Like ensuite (week 13), but shorter; avoid starting every sentence with it.', 'Giống ensuite (tuần 13), nhưng ngắn hơn; đừng bắt đầu mọi câu bằng nó.') },
  { id: 'v-apres', fr: 'après', pos: 'preposition', ipa: 'a.pʁɛ', en: 'after; afterwards', vi: 'sau, sau đó',
    ex: { fr: 'Après le dîner, nous avons regardé un film.', en: 'After dinner we watched a film.', vi: 'Sau bữa tối, chúng tôi xem một bộ phim.' }, note: L('après + noun (après le dîner) or alone at the start: Après, … The opposite: avant (before).', 'après + danh từ (après le dîner) hoặc đứng một mình ở đầu câu: Après, … Từ trái nghĩa: avant (trước).') },
  { id: 'v-lendemain', fr: 'lendemain', pos: 'noun', gender: 'm', article: 'le', plural: 'lendemains', ipa: 'lɑ̃d.mɛ̃', en: 'the next day, the day after', vi: 'ngày hôm sau',
    ex: { fr: 'Le lendemain, ils sont montés à Fourvière.', en: 'The next day they went up to Fourvière.', vi: 'Ngày hôm sau, họ lên đồi Fourvière.' }, note: L('In a story told in the past, say le lendemain, not demain.', 'Khi kể chuyện ở quá khứ, nói le lendemain, không nói demain.') },
  { id: 'v-veille', fr: 'veille', pos: 'noun', gender: 'f', article: 'la', plural: 'veilles', ipa: 'vɛj', en: 'the day before, the eve', vi: 'ngày hôm trước',
    ex: { fr: 'La veille, j’ai fait le ménage.', en: 'The day before, I cleaned the house.', vi: 'Hôm trước, tôi đã dọn dẹp nhà.' }, note: L('In a story: la veille, not hier. la veille de Noël = Christmas Eve.', 'Khi kể chuyện: la veille, không nói hier. la veille de Noël = đêm Giáng sinh.') },
  { id: 'v-plustard', fr: 'plus tard', pos: 'expression', ipa: 'ply taʁ', en: 'later', vi: 'sau đó, muộn hơn',
    ex: { fr: 'Deux heures plus tard, le train est arrivé.', en: 'Two hours later, the train arrived.', vi: 'Hai tiếng sau, tàu đã đến.' }, note: L('À plus tard ! = See you later!', 'À plus tard ! = Hẹn gặp lại sau!') },
  { id: 'v-allerchercher', fr: 'aller chercher', pos: 'expression', ipa: 'a.le ʃɛʁ.ʃe', en: 'to go and get, to pick up (someone)', vi: 'đi đón (ai), đi lấy (cái gì)',
    ex: { fr: 'Je suis allé chercher mes parents à la gare.', en: 'I went to pick up my parents at the station.', vi: 'Tôi đã đi đón bố mẹ ở nhà ga.' }, note: L('chercher alone = to look for (week 3: je cherche…).', 'chercher đứng một mình = tìm (tuần 3: je cherche…).') },
];

const day = {
  ...meta(14, 4, 'a2', L('A visit to tell: avoir and être together', 'Kể về một chuyến thăm: avoir và être cùng nhau')),
  prerequisites: ['fr-a2-w14-d03'],
  outcomes: [
    { id: 'o-aux-choice', ...L('Choose avoir or être in a story and make être participles agree (nous sommes allés, on est partis).', 'Chọn avoir hay être trong một câu chuyện và cho phân từ đi với être hòa hợp (nous sommes allés, on est partis).') },
    { id: 'o-narrate-visit', ...L('Write the story of a visit or a short trip with le lendemain, la veille, plus tard.', 'Viết câu chuyện về một chuyến thăm hay chuyến đi ngắn với le lendemain, la veille, plus tard.') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w14d04-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 6, 60: 8 }, outcomes: ['o-narrate-visit'],
      title: L('New words: telling a story in order', 'Từ mới: kể chuyện theo thứ tự'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w14d04-v-match', 'vocabulary', 'sequencing', L('Match each word with its meaning.', 'Nối mỗi từ với nghĩa của nó.'),
          [['le lendemain', L('the next day', 'ngày hôm sau')], ['la veille', L('the day before', 'ngày hôm trước')], ['plus tard', L('later', 'sau đó')],
           ['puis', L('then', 'rồi')], ['revenir', L('to come back', 'quay lại')], ['aller chercher', L('to pick up', 'đi đón')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w14d04-v-e1', 'vocabulary', 'sequencing', L('In a story in the past: “They arrived on Friday. … they visited the museum.” (the next day)', 'Trong câu chuyện ở quá khứ: “Họ đến vào thứ sáu. … họ đi thăm bảo tàng.” (ngày hôm sau)'), ['Demain', 'Le lendemain', 'Hier'], 1, L('le lendemain = the next day (in the past).', 'le lendemain = ngày hôm sau (trong quá khứ).')),
      ],
    },
    {
      id: 'w14d04-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 13, 60: 17 }, outcomes: ['o-aux-choice'],
      title: L('Grammar: avoir or être? Agreement with nous and on', 'Ngữ pháp: avoir hay être? Hòa hợp với nous và on'),
      grammarTopic: { id: 'g-pc-aux-choice', level: 'a2', title: L('Choosing avoir or être; agreement with nous, vous, on', 'Chọn avoir hay être; hòa hợp với nous, vous, on') },
      steps: [
        info('w14d04-g-i1', L('One story, two auxiliaries', 'Một câu chuyện, hai trợ động từ'), [
          { t: 'objective', text: L('By the end of this lesson you can write a story that mixes avoir and être correctly.', 'Cuối bài, bạn có thể viết một câu chuyện kết hợp đúng avoir và être.') },
          { t: 'p', text: L('Ask yourself: is it one of the être verbs (movement or change: aller, venir, arriver, partir, entrer, sortir, monter, descendre, rester, tomber, rentrer, retourner, naître, mourir, devenir, revenir, repartir)? → être. Everything else → avoir.', 'Hãy tự hỏi: đó có phải là một động từ dùng être không (di chuyển hoặc thay đổi trạng thái: aller, venir, arriver, partir, entrer, sortir, monter, descendre, rester, tomber, rentrer, retourner, naître, mourir, devenir, revenir, repartir)? → être. Tất cả các động từ khác → avoir.') },
          { t: 'examples', rows: [
            ['Ils sont arrivés à 11 h et ils ont déjeuné chez moi.', L('They arrived at 11 and had lunch at my place.', 'Họ đến lúc 11 giờ và ăn trưa ở nhà tôi.')],
            ['Nous sommes sortis, puis nous avons pris le métro.', L('We went out, then we took the metro.', 'Chúng tôi ra ngoài, rồi đi tàu điện ngầm.')],
            ['Elle est restée deux jours et elle a visité le Vieux-Lyon.', L('She stayed two days and visited Vieux-Lyon.', 'Cô ấy ở lại hai ngày và đi thăm khu Vieux-Lyon.')]] },
          { t: 'table', head: [L('Subject', 'Chủ ngữ'), L('Agreement with être', 'Hòa hợp với être')], rows: [
            [L('nous = Karim + his parents', 'nous = Karim + bố mẹ'), 'nous sommes allés'], [L('nous = Nadia + Samia', 'nous = Nadia + Samia'), 'nous sommes allées'],
            [L('vous (polite, to one woman)', 'vous (lịch sự, với một phụ nữ)'), 'vous êtes allée'], [L('on = we (informal)', 'on = chúng tôi (thân mật)'), 'on est allés / on est allées']] },
          { t: 'tip', text: L('With avoir there is no agreement with the subject: elle a mangé, ils ont mangé.', 'Với avoir, phân từ không hòa hợp với chủ ngữ: elle a mangé, ils ont mangé.') },
          { t: 'mistakes', rows: [
            ['Elle a restée deux jours.', 'Elle est restée deux jours.', L('rester uses être.', 'rester dùng être.')],
            ['Ils sont visité Lyon.', 'Ils ont visité Lyon.', L('visiter is not an être verb.', 'visiter không phải động từ dùng être.')],
            ['Elles ont mangées.', 'Elles ont mangé.', L('No agreement with avoir.', 'Không hòa hợp với avoir.')]] },
        ]),
        mcq('w14d04-g-e1', 'grammar', 'passe-compose-etre', L('Elle … visité le musée.', 'Elle … visité le musée.'), ['est', 'a', 'es'], 1, L('visiter: avoir.', 'visiter: avoir.')),
        mcq('w14d04-g-e2', 'grammar', 'passe-compose-etre', L('Mes parents … restés deux jours.', 'Mes parents … restés deux jours.'), ['ont', 'avons', 'sont'], 2, L('rester: être.', 'rester: être.')),
        text('w14d04-g-e3', 'grammar', 'passe-compose-etre', L('Complete with aller (Nadia and Samia speaking): Nous sommes ___ à Fourvière.', 'Hoàn thành với aller (Nadia và Samia nói): Nous sommes ___ à Fourvière.'), ['allées'], L('Two women: allées.', 'Hai người nữ: allées.'), { frame: 'Nous sommes ___ à Fourvière.' }),
        mcq('w14d04-g-e4', 'grammar', 'passe-compose-etre', L('Elles ont … une crêpe.', 'Elles ont … une crêpe.'), ['mangé', 'mangées', 'mangés'], 0, L('avoir: no agreement with the subject.', 'avoir: không hòa hợp với chủ ngữ.')),
        text('w14d04-g-e5', 'grammar', 'passe-compose-etre', L('Put in the past: Ils arrivent à 11 h et ils déjeunent chez moi. → Ils ___ à 11 h et ils ___ chez moi. (write the two verbs separated by “ / ”)', 'Chuyển sang quá khứ: Ils arrivent à 11 h et ils déjeunent chez moi. → Ils ___ à 11 h et ils ___ chez moi. (viết hai động từ, cách nhau bằng “ / ”)'),
          ['sont arrivés / ont déjeuné', 'sont arrivés/ont déjeuné'], L('arriver → être (+ -s); déjeuner → avoir.', 'arriver → être (+ -s); déjeuner → avoir.')),
        order('w14d04-g-e6', 'grammar', 'passe-compose-etre', L('Put the words in order: “The next day, we went up to Fourvière.”', 'Sắp xếp các từ: “Ngày hôm sau, chúng tôi lên đồi Fourvière.”'),
          ['Le', 'lendemain', 'nous', 'sommes', 'montés', 'à', 'Fourvière'], L('Le lendemain, nous sommes montés à Fourvière.', 'Le lendemain, nous sommes montés à Fourvière.'), ['Fourvière', 'montés', 'Le', 'à', 'nous', 'lendemain', 'sommes'], { alts: [['Nous', 'sommes', 'montés', 'à', 'Fourvière', 'le', 'lendemain']] }),
        mcq('w14d04-g-e7', 'grammar', 'passe-compose-etre', L('(Léa, informal) Samedi, on … allés au cinéma.', '(Léa, thân mật) Samedi, on … allés au cinéma.'), ['est', 'a', 'sont'], 0, L('on + est (like il); the participle often agrees with the real people: allés.', 'on + est (giống il); phân từ thường hòa hợp với những người thật: allés.')),
      ],
    },
    {
      id: 'w14d04-model', type: 'reading', skill: 'reading', minutes: { 45: 6, 60: 8 }, outcomes: ['o-narrate-visit'],
      title: L('Model text: Karim’s parents in Lyon', 'Bài mẫu: bố mẹ Karim ở Lyon'),
      steps: [
        { id: 'w14d04-r-text', kind: 'reading', heading: L('La visite de mes parents', 'La visite de mes parents'), words: 97, origin: 'original',
          paras: [
            'En novembre, mes parents sont venus de Marseille pour un week-end. La veille, j’ai fait le ménage et j’ai acheté du poisson au marché.',
            'Ils sont arrivés le samedi à 11 h 15 et je suis allé chercher mes parents à la gare. À midi, j’ai cuisiné le poisson avec des légumes : mon père, un vrai cuisinier, a dit « Pas mal ! ».',
            'Le lendemain, nous sommes montés à Fourvière, puis nous sommes descendus dans le Vieux-Lyon. Ils sont repartis le lundi matin. Deux heures plus tard, ma mère a téléphoné : « Quand est-ce que tu reviens à Marseille ? »'],
          annotations: {} },
        mcq('w14d04-r-q1', 'reading', 'sequencing', L('What did Karim do the day before?', 'Ngày hôm trước Karim đã làm gì?'), ['He cleaned and bought fish', 'He went to Marseille', 'He went up to Fourvière'], 0, L('La veille, j’ai fait le ménage et j’ai acheté du poisson.', 'La veille, j’ai fait le ménage et j’ai acheté du poisson.'), { optionsVi: ['Anh ấy dọn nhà và mua cá', 'Anh ấy đi Marseille', 'Anh ấy lên đồi Fourvière'] }),
        mcq('w14d04-r-q2', 'reading', 'passe-compose-etre', L('Find a verb with être in the text.', 'Tìm một động từ dùng être trong bài.'), ['j’ai cuisiné', 'ils sont repartis', 'ma mère a téléphoné'], 1, L('repartir → être: ils sont repartis.', 'repartir → être: ils sont repartis.')),
        mcq('w14d04-r-q3', 'reading', 'sequencing', L('What did his mother ask two hours after leaving?', 'Hai tiếng sau khi về, mẹ anh ấy hỏi gì?'), ['When he is coming back to Marseille', 'Where her phone is', 'If he liked the fish'], 0, L('Quand est-ce que tu reviens à Marseille ?', 'Quand est-ce que tu reviens à Marseille ?'), { optionsVi: ['Khi nào anh ấy về Marseille', 'Điện thoại của bà ở đâu', 'Anh ấy có thích món cá không'] }),
      ],
    },
    {
      id: 'w14d04-write', type: 'production', skill: 'writing', minutes: { 45: 14, 60: 18 }, outcomes: ['o-narrate-visit', 'o-aux-choice'],
      title: L('Writing: tell a visit or a short trip', 'Viết: kể về một chuyến thăm hay chuyến đi ngắn'),
      steps: [
        info('w14d04-w-plan', L('Plan your story', 'Lên dàn ý cho câu chuyện'), [
          { t: 'table', head: [L('Part', 'Phần'), L('Useful French', 'Tiếng Pháp hữu ích')], rows: [
            [L('When and who', 'Khi nào và ai'), 'En décembre, mon amie est venue… / Le mois dernier, je suis allé(e) à…'],
            [L('Before', 'Trước đó'), 'La veille, j’ai…'],
            [L('Arrival', 'Đến nơi'), 'Elle est arrivée à… Je suis allé(e) chercher mon amie à la gare.'],
            [L('Activities', 'Hoạt động'), 'Nous avons visité… Nous sommes montés / sortis…'],
            [L('Next day, later', 'Hôm sau, sau đó'), 'Le lendemain… Puis… Deux jours plus tard…'],
            [L('Departure and a last detail', 'Lúc đi và một chi tiết cuối'), 'Elle est repartie le… C’était super !']] },
        ]),
        { id: 'w14d04-w1', kind: 'write', skill: 'writing',
          prompt: L('Tell the story of a visit (someone came to see you) or a short trip (70–90 words). Use at least three être verbs and three avoir verbs, and two of: la veille, le lendemain, puis, plus tard.', 'Kể câu chuyện về một chuyến thăm (ai đó đến thăm bạn) hoặc một chuyến đi ngắn (70–90 từ). Dùng ít nhất ba động từ với être và ba động từ với avoir, và hai trong số: la veille, le lendemain, puis, plus tard.'),
          model: 'Le mois dernier, ma cousine Thu est venue de Paris pour trois jours. La veille, j’ai fait le ménage dans mon studio. Elle est arrivée le vendredi soir et nous avons dîné dans un restaurant vietnamien. Le lendemain, nous sommes allées au parc de la Tête d’Or, puis nous sommes montées à Fourvière. Nous avons pris beaucoup de photos. Elle est repartie le lundi. Deux jours plus tard, elle a envoyé un message : « Merci, Lyon est magnifique ! »',
          hints: [{ re: '(?<![a-zà-ÿœ])(suis|es|est|sommes|êtes|sont) (allé|venu|parti|reparti|arrivé|sorti|resté|rentré|monté|descendu|tombé|revenu|retourné|entré)e?s?(?![a-zà-ÿœ])', label: L('être + a verb of movement.', 'Đã có être + động từ chỉ sự di chuyển.'), miss: L('Use être verbs: elle est arrivée, nous sommes allés…', 'Dùng động từ với être: elle est arrivée, nous sommes allés…') },
            { re: '(?<![a-zà-ÿœ])(ai|as|a|avons|avez|ont) [a-zéèêâîôç]+(é|i|u|t|s)(?![a-zà-ÿœ])', label: L('avoir + a participle.', 'Đã có avoir + phân từ.'), miss: L('Use avoir verbs too: nous avons visité…', 'Dùng cả động từ với avoir: nous avons visité…') },
            { re: '(?<![a-zà-ÿœ])(la veille|le lendemain|puis|plus tard)(?![a-zà-ÿœ])', label: L('A story time word.', 'Đã có từ chỉ thời gian khi kể chuyện.'), miss: L('Add la veille, le lendemain, puis or plus tard.', 'Thêm la veille, le lendemain, puis hoặc plus tard.') }],
          checklist: [L('être verbs agree (elle est arrivée, nous sommes allé(e)s); avoir verbs don’t.', 'Động từ với être hòa hợp (elle est arrivée, nous sommes allé(e)s); động từ với avoir thì không.'),
            L('In a past story: la veille / le lendemain, not hier / demain.', 'Trong câu chuyện quá khứ: la veille / le lendemain, không dùng hier / demain.'), L('70 to 90 words.', 'Từ 70 đến 90 từ.')] },
      ],
    },
    {
      id: 'w14d04-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 6, 60: 9 }, outcomes: ['o-aux-choice'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        match('w14d04-c1', 'grammar', 'passe-compose-etre', L('avoir or être? Match each verb with its auxiliary in the passé composé.', 'avoir hay être? Nối mỗi động từ với trợ động từ của nó ở passé composé.'),
          [['rester', L('être', 'être')], ['visiter', L('avoir', 'avoir')], ['revenir', L('être', 'être')], ['prendre', L('avoir', 'avoir')], ['tomber', L('être', 'être')]],
          L('Movement or change of state → être; the rest → avoir.', 'Di chuyển hoặc thay đổi trạng thái → être; còn lại → avoir.')),
        text('w14d04-c2', 'grammar', 'passe-compose-etre', L('Complete with rester: Ma cousine ___ trois jours.', 'Hoàn thành với rester: Ma cousine ___ trois jours.'), ['est restée'], L('être + resté + e.', 'être + resté + e.'), { frame: 'Ma cousine ___ trois jours.' }),
        mcq('w14d04-c3', 'vocabulary', 'sequencing', L('In a story in the past, “the day before” is…', 'Trong câu chuyện ở quá khứ, “ngày hôm trước” là…'), ['hier', 'la veille', 'avant-hier'], 1, L('la veille (hier = the day before today).', 'la veille (hier = hôm qua, tính từ hôm nay).')),
      ],
    },
  ],
};

day.provenance.created = '2026-11-30';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-11-30', by: 'Claude (AI acting as French teacher) + automated QA', notes: "An object pronoun (je suis allé les chercher, week 21) removed from the model and the plan table. An untaught verb (ranger) simplified. Answers rebalanced. Checked: the être list (movement or change of state), agreement with nous / vous / on, no agreement with avoir, la veille / le lendemain in past stories." };

require('./_culture')(day);
module.exports = day;
