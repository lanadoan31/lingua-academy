// Week 12 · Day 4 — The noun group (articles, agreement, possessives, beau / bel / belle); writing a postcard. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-beau', fr: 'beau / bel / belle', pos: 'adjective', ipa: 'bo, bɛl, bɛl', en: 'beautiful, handsome, fine', vi: 'đẹp',
    ex: { fr: 'Annecy est une belle ville.', en: 'Annecy is a beautiful town.', vi: 'Annecy là một thành phố đẹp.' }, note: L('Before the noun. bel before a masculine noun starting with a vowel: un bel appartement. Plural: beaux, belles.', 'Đứng trước danh từ. bel trước danh từ giống đực bắt đầu bằng nguyên âm: un bel appartement. Số nhiều: beaux, belles.') },
  { id: 'v-montagne', fr: 'montagne', pos: 'noun', gender: 'f', article: 'la', plural: 'montagnes', ipa: 'mɔ̃.taɲ', en: 'mountain; the mountains', vi: 'núi; vùng núi',
    ex: { fr: 'En hiver, on va à la montagne.', en: 'In winter, we go to the mountains.', vi: 'Mùa đông, chúng tôi đi lên núi.' }, note: L('à la montagne = in / to the mountains.', 'à la montagne = ở / lên vùng núi.') },
  { id: 'v-lac', fr: 'lac', pos: 'noun', gender: 'm', article: 'le', plural: 'lacs', ipa: 'lak', en: 'lake', vi: 'hồ',
    ex: { fr: 'Le lac d’Annecy est très beau.', en: 'Lake Annecy is very beautiful.', vi: 'Hồ Annecy rất đẹp.' }, note: null },
  { id: 'v-mer', fr: 'mer', pos: 'noun', gender: 'f', article: 'la', plural: 'mers', ipa: 'mɛʁ', en: 'sea; the seaside', vi: 'biển',
    ex: { fr: 'Karim adore la mer.', en: 'Karim loves the sea.', vi: 'Karim rất thích biển.' }, note: L('à la mer = at / to the seaside. Same sound as la mère (mother).', 'à la mer = ở / ra biển. Đọc giống la mère (mẹ).') },
  { id: 'v-neige', fr: 'neige', pos: 'noun', gender: 'f', article: 'la', plural: 'neiges', ipa: 'nɛʒ', en: 'snow', vi: 'tuyết',
    ex: { fr: 'Il y a de la neige sur les montagnes.', en: 'There is snow on the mountains.', vi: 'Có tuyết trên núi.' }, note: L('The verb: il neige (week 11).', 'Động từ: il neige (tuần 11).') },
  { id: 'v-ski', fr: 'ski', pos: 'noun', gender: 'm', article: 'le', plural: 'skis', ipa: 'ski', en: 'skiing; ski', vi: 'trượt tuyết; ván trượt',
    ex: { fr: 'Demain, nous allons faire du ski.', en: 'Tomorrow we are going skiing.', vi: 'Ngày mai chúng tôi sẽ đi trượt tuyết.' }, note: L('faire du ski, like faire du sport (week 11).', 'faire du ski, giống faire du sport (tuần 11).') },
  { id: 'v-cartepostale', fr: 'carte postale', pos: 'noun', gender: 'f', article: 'la', plural: 'cartes postales', ipa: 'kaʁt pɔs.tal', en: 'postcard', vi: 'bưu thiếp',
    ex: { fr: 'J’envoie une carte postale à Linh.', en: 'I’m sending a postcard to Linh.', vi: 'Tôi gửi một tấm bưu thiếp cho Linh.' }, note: L('envoyer = to send.', 'envoyer = gửi.') },
  { id: 'v-bises', fr: 'Bises !', pos: 'expression', ipa: 'biz', en: 'Love! (ending a message to a friend)', vi: 'Thân! (kết thư cho bạn bè)',
    ex: { fr: 'À bientôt ! Grosses bises, Léa', en: 'See you soon! Lots of love, Léa', vi: 'Hẹn sớm gặp lại! Thân thương, Léa' }, note: L('Also Bisous ! (very friendly). Never to a teacher or in a formal email: use Cordialement (week 7).', 'Cũng nói Bisous ! (rất thân mật). Không bao giờ dùng với giáo viên hoặc email trang trọng: dùng Cordialement (tuần 7).') },
];

const day = {
  ...meta(12, 4, 'a1', L('Getting the small words right: the noun group and a postcard', 'Dùng đúng những từ nhỏ: cụm danh từ và bưu thiếp')),
  prerequisites: ['fr-a1-w12-d03'],
  outcomes: [
    { id: 'o-w12-noun-group', ...L('Build correct noun groups: article, noun and adjective agreeing in gender and number; possessives and demonstratives.', 'Tạo cụm danh từ đúng: mạo từ, danh từ và tính từ hòa hợp về giống và số; tính từ sở hữu và chỉ định.') },
    { id: 'o-w12-postcard', ...L('Write a postcard to a friend (40–60 words): place, weather, activities, a plan.', 'Viết bưu thiếp cho bạn bè (40–60 từ): nơi chốn, thời tiết, hoạt động, dự định.') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w12d04-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 6, 60: 8 }, outcomes: ['o-w12-postcard'],
      title: L('New words: holidays and postcards', 'Từ mới: kỳ nghỉ và bưu thiếp'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w12d04-v-match', 'vocabulary', 'places', L('Match each word with its meaning.', 'Nối mỗi từ với nghĩa của nó.'),
          [['la montagne', L('the mountains', 'vùng núi')], ['le lac', L('the lake', 'hồ')], ['la mer', L('the sea', 'biển')],
           ['la neige', L('the snow', 'tuyết')], ['la carte postale', L('the postcard', 'bưu thiếp')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w12d04-v-e1', 'vocabulary', 'polite-phrases', L('How do you end a postcard to a close friend?', 'Bạn kết thúc bưu thiếp gửi bạn thân thế nào?'), ['Cordialement', 'Bises !', 'Madame, Monsieur,'], 1, L('Bises ! is friendly; Cordialement is for formal emails.', 'Bises ! thân mật; Cordialement dùng cho email trang trọng.')),
      ],
    },
    {
      id: 'w12d04-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 14, 60: 18 }, outcomes: ['o-w12-noun-group'],
      title: L('Grammar: the noun group from A to Z', 'Ngữ pháp: cụm danh từ từ A đến Z'),
      grammarTopic: { id: 'g-noun-group', level: 'a1', title: L('The noun group: articles, agreement, position, possessives, demonstratives', 'Cụm danh từ: mạo từ, sự hòa hợp, vị trí, tính từ sở hữu, tính từ chỉ định') },
      steps: [
        info('w12d04-g-i1', L('Every small word agrees', 'Mọi từ nhỏ đều hòa hợp'), [
          { t: 'objective', text: L('By the end of this lesson you can check every noun group in your writing: the right article, the right ending, the right place.', 'Cuối bài, bạn có thể kiểm tra mọi cụm danh từ trong bài viết: đúng mạo từ, đúng đuôi, đúng vị trí.') },
          { t: 'p', text: L('In French the noun decides everything around it. Find its gender and number first, then make the article, the possessive or demonstrative and the adjective agree.', 'Trong tiếng Pháp, danh từ quyết định mọi thứ xung quanh nó. Hãy xác định giống và số của nó trước, rồi cho mạo từ, tính từ sở hữu hoặc chỉ định và tính từ hòa hợp theo.') },
          { t: 'table', head: [L('Word', 'Từ'), L('masc. sing.', 'đực số ít'), L('fem. sing.', 'cái số ít'), L('plural', 'số nhiều')], rows: [
            [L('the (week 3)', 'mạo từ xác định (tuần 3)'), 'le / l’', 'la / l’', 'les'],
            [L('a, some (weeks 3, 8)', 'một, vài, một ít (tuần 3, 8)'), 'un / du', 'une / de la', 'des'],
            [L('my (week 5)', 'của tôi (tuần 5)'), 'mon', L('ma (mon before a vowel)', 'ma (mon trước nguyên âm)'), 'mes'],
            [L('this (week 10)', 'này (tuần 10)'), L('ce (cet before a vowel)', 'ce (cet trước nguyên âm)'), 'cette', 'ces'],
            [L('beautiful (new)', 'đẹp (mới)'), L('beau (bel before a vowel)', 'beau (bel trước nguyên âm)'), 'belle', 'beaux / belles']] },
          { t: 'tip', text: L('Most adjectives go after the noun: une ville calme, un pull noir. A few short, common ones go before: un beau lac, une petite maison, un grand appartement, une jeune femme.', 'Phần lớn tính từ đứng sau danh từ: une ville calme, un pull noir. Một số tính từ ngắn, thông dụng đứng trước: un beau lac, une petite maison, un grand appartement, une jeune femme.') },
          { t: 'mistakes', rows: [
            ['ma amie', 'mon amie', L('Before a vowel, mon even for a feminine noun.', 'Trước nguyên âm, dùng mon kể cả với danh từ giống cái.')],
            ['un beau appartement', 'un bel appartement', L('bel before a masculine vowel, like cet.', 'bel trước danh từ giống đực bắt đầu bằng nguyên âm, giống cet.')],
            ['Je n’ai pas une voiture.', 'Je n’ai pas de voiture.', L('un / une / du / des → de after a negative.', 'un / une / du / des → de sau phủ định.')],
            ['une ville belle', 'une belle ville', L('beau / belle goes before the noun.', 'beau / belle đứng trước danh từ.')]] },
        ]),
        mcq('w12d04-g-e1', 'grammar', 'adjectives', L('Annecy est une … ville.', 'Annecy est une … ville.'), ['beau', 'bel', 'belle'], 2, L('ville is feminine: une belle ville.', 'ville là giống cái: une belle ville.')),
        mcq('w12d04-g-e2', 'grammar', 'adjectives', L('Ils habitent dans un … appartement.', 'Ils habitent dans un … appartement.'), ['bel', 'beau', 'belle'], 0, L('Masculine + vowel: bel appartement.', 'Giống đực + nguyên âm: bel appartement.')),
        text('w12d04-g-e3', 'grammar', 'possessives', L('Complete with “my”: Je te présente ___ amie Chloé.', 'Hoàn thành với “của tôi”: Je te présente ___ amie Chloé.'), ['mon'], L('amie starts with a vowel: mon amie.', 'amie bắt đầu bằng nguyên âm: mon amie.'), { frame: 'Je te présente ___ amie Chloé.' }),
        mcq('w12d04-g-e4', 'grammar', 'demonstratives', L('Tu aimes … chaussures ?', 'Tu aimes … chaussures ?'), ['ce', 'cette', 'ces'], 2, L('Plural: ces chaussures.', 'Số nhiều: ces chaussures.')),
        mcq('w12d04-g-e5', 'grammar', 'partitive', L('Il y a … neige sur les montagnes.', 'Il y a … neige sur les montagnes.'), ['du', 'de la', 'des'], 1, L('neige is feminine and uncountable: de la neige.', 'neige là giống cái và không đếm được: de la neige.')),
        text('w12d04-g-e6', 'grammar', 'adjectives', L('Make it plural: une petite maison blanche → deux ___', 'Chuyển sang số nhiều: une petite maison blanche → deux ___'), ['petites maisons blanches'], L('Every word takes -s: deux petites maisons blanches.', 'Mọi từ đều thêm -s: deux petites maisons blanches.'), { frame: 'deux ___' }),
        text('w12d04-g-e7', 'grammar', 'negation', L('Make it negative: J’ai un vélo. → Je ___ vélo.', 'Chuyển sang phủ định: J’ai un vélo. → Je ___ vélo.'), ['n’ai pas de'], L('un → de after pas.', 'un → de sau pas.'), { frame: 'Je ___ vélo.' }),
        order('w12d04-g-e8', 'grammar', 'adjectives', L('Put the words in order: “a beautiful blue lake”', 'Sắp xếp các từ: “một hồ nước xanh đẹp”'),
          ['un', 'beau', 'lac', 'bleu'], L('beau before the noun, bleu after it.', 'beau trước danh từ, bleu sau danh từ.'), ['bleu', 'lac', 'un', 'beau']),
      ],
    },
    {
      id: 'w12d04-model', type: 'reading', skill: 'reading', minutes: { 45: 6, 60: 8 }, outcomes: ['o-w12-postcard'],
      title: L('Model text: Léa’s postcard', 'Bài mẫu: bưu thiếp của Léa'),
      steps: [
        { id: 'w12d04-r-text', kind: 'reading', heading: L('Une carte postale d’Annecy', 'Une carte postale d’Annecy'), words: 57, origin: 'original',
          paras: [
            'Chère Linh,',
            'Je suis à Annecy chez mes parents. Il fait très froid, mais il fait beau ! La ville est belle, avec son lac bleu et ses montagnes blanches.',
            'Mon petit frère Jules est là aussi, et notre chien Max adore la neige. Demain, nous allons faire du ski. Je rentre à Lyon dimanche.',
            'Grosses bises,',
            'Léa'],
          annotations: {} },
        mcq('w12d04-r-q1', 'reading', 'weather', L('What is the weather like in Annecy?', 'Thời tiết ở Annecy thế nào?'), ['Cold and sunny', 'Hot and sunny', 'Cold and rainy'], 0, L('Il fait très froid, mais il fait beau.', 'Il fait très froid, mais il fait beau.'), { optionsVi: ['Lạnh và nắng đẹp', 'Nóng và nắng', 'Lạnh và mưa'] }),
        mcq('w12d04-r-q2', 'reading', 'possessives', L('In “son lac” and “ses montagnes”, whose lake and mountains?', 'Trong “son lac” và “ses montagnes”, hồ và núi của ai?'), ['Léa’s', 'The town’s (Annecy’s)', 'Her parents’'], 1, L('La ville est belle, avec son lac: the town’s lake.', 'La ville est belle, avec son lac: hồ của thành phố.'), { optionsVi: ['Của Léa', 'Của thành phố (Annecy)', 'Của bố mẹ cô ấy'] }),
        mcq('w12d04-r-q3', 'reading', 'futur-proche', L('What are they going to do tomorrow?', 'Ngày mai họ sẽ làm gì?'), ['Go back to Lyon', 'Walk the dog', 'Go skiing'], 2, L('Demain, nous allons faire du ski.', 'Demain, nous allons faire du ski.'), { optionsVi: ['Về Lyon', 'Dắt chó đi dạo', 'Đi trượt tuyết'] }),
      ],
    },
    {
      id: 'w12d04-write', type: 'production', skill: 'writing', minutes: { 45: 13, 60: 17 }, outcomes: ['o-w12-postcard', 'o-w12-noun-group'],
      title: L('Writing: your postcard', 'Viết: bưu thiếp của bạn'),
      steps: [
        info('w12d04-w-plan', L('Plan your postcard', 'Lên dàn ý cho bưu thiếp'), [
          { t: 'table', head: [L('Part', 'Phần'), L('Useful French', 'Tiếng Pháp hữu ích')], rows: [
            [L('Greeting', 'Lời chào'), 'Cher Minh, / Chère Linh, / Salut Hugo !'],
            [L('Where you are', 'Bạn đang ở đâu'), 'Je suis à… chez… / Je suis à la montagne / à la mer.'],
            [L('Weather', 'Thời tiết'), 'Il fait beau / froid / chaud. Il pleut. Il y a de la neige.'],
            [L('Describe (adjectives)', 'Miêu tả (tính từ)'), 'C’est une belle ville. La maison est petite mais très calme.'],
            [L('What you do', 'Bạn làm gì'), 'Je mange…, je visite…, je fais du ski…'],
            [L('A plan', 'Một dự định'), 'Demain, je vais… / Je rentre lundi.'],
            [L('Ending', 'Lời kết'), 'Bises ! / Grosses bises, / À bientôt !']] },
        ]),
        { id: 'w12d04-w1', kind: 'write', skill: 'writing',
          prompt: L('You are on holiday (in the mountains, at the seaside or in a town). Write a postcard to a French friend (40–60 words): where you are and with whom, the weather, a description with two adjectives, what you do, and a plan for tomorrow.', 'Bạn đang đi nghỉ (ở vùng núi, biển hoặc một thành phố). Viết bưu thiếp cho một người bạn Pháp (40–60 từ): bạn ở đâu và với ai, thời tiết, một đoạn miêu tả có hai tính từ, bạn làm gì, và dự định cho ngày mai.'),
          model: 'Chère Linh, je suis à Madrid chez ma sœur Carmen. Il fait froid, mais il fait beau ! C’est une belle ville, avec un grand parc et des musées intéressants. Le matin, je joue avec ma nièce Lucía, et l’après-midi, nous visitons la ville. Demain, nous allons dîner chez les parents de Diego. Je rentre à Lyon vendredi. Bises, Sofia',
          hints: [{ re: '(?<![a-zà-ÿœ])(il fait|il pleut|il neige|il y a du soleil|il y a de la neige)(?![a-zà-ÿœ])', label: L('The weather.', 'Đã có thời tiết.'), miss: L('Say the weather: il fait beau…', 'Nói về thời tiết: il fait beau…') },
            { re: '\\b(vais|vas|va|allons|allez|vont) [a-zéèêâîôç]+(er|ir|re)\\b', label: L('A plan with aller + infinitive.', 'Đã có dự định với aller + nguyên mẫu.'), miss: L('Add a plan: Demain, je vais…', 'Thêm một dự định: Demain, je vais…') },
            { re: '(?<![a-zà-ÿœ])(cher|chère|salut)(?![a-zà-ÿœ])', label: L('A greeting.', 'Đã có lời chào.'), miss: L('Start with Cher… / Chère… / Salut…', 'Bắt đầu bằng Cher… / Chère… / Salut…') },
            { re: '(?<![a-zà-ÿœ])(bises|bisous|à bientôt)(?![a-zà-ÿœ])', label: L('A friendly ending.', 'Đã có lời kết thân mật.'), miss: L('End with Bises ! or À bientôt !', 'Kết thúc bằng Bises ! hoặc À bientôt !') }],
          checklist: [L('Each adjective agrees with its noun (une mer bleue, des montagnes blanches).', 'Mỗi tính từ hòa hợp với danh từ của nó (une mer bleue, des montagnes blanches).'), L('beau / belle / petit / grand before the noun; colours after it.', 'beau / belle / petit / grand trước danh từ; màu sắc sau danh từ.'),
            L('Cher for a man, Chère for a woman.', 'Cher cho nam, Chère cho nữ.'), L('Count your words: 40 to 60.', 'Đếm số từ: từ 40 đến 60.')] },
      ],
    },
    {
      id: 'w12d04-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 6, 60: 9 }, outcomes: ['o-w12-noun-group'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        match('w12d04-c1', 'grammar', 'adjectives', L('Match each noun with the right form of beau.', 'Nối mỗi danh từ với dạng đúng của beau.'),
          [['un … lac', L('beau', 'beau')], ['une … ville', L('belle', 'belle')], ['un … appartement', L('bel', 'bel')], ['de … montagnes', L('belles', 'belles')]],
          L('beau, bel (masculine + vowel), belle, beaux, belles.', 'beau, bel (giống đực + nguyên âm), belle, beaux, belles.')),
        text('w12d04-c2', 'grammar', 'adjectives', L('Feminine: un pull blanc → une robe ___', 'Giống cái: un pull blanc → une robe ___'), ['blanche'], L('blanc → blanche.', 'blanc → blanche.'), { frame: 'une robe ___' }),
        mcq('w12d04-c3', 'grammar', 'demonstratives', L('… appartement est très calme.', '… appartement est très calme.'), ['Ce', 'Cet', 'Cette'], 1, L('appartement is masculine and starts with a vowel: cet appartement.', 'appartement là giống đực và bắt đầu bằng nguyên âm: cet appartement.')),
      ],
    },
  ],
};


day.provenance.created = '2026-11-30';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-11-30', by: 'Claude (AI acting as French teacher) + automated QA', notes: "Writing model rewritten: it gave Linh a sister she does not have and used untaught words (plage, vieille, glaces); now Sofia writing from Madrid, consistent with her Christmas there. A plural item no longer depends on des → de before an adjective (not taught). A demonstrative item used an untaught word (hôtel); replaced. Two exercise topics relabelled. Checked: beau / bel / belle, mon amie, adjective position." };

require('./_culture')(day);
module.exports = day;
