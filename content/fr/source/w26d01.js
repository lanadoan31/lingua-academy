// Week 26 · Day 1 — New grammar and vocabulary: the plus-que-parfait (the past before the past); the story contest. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-evenement', fr: 'événement', pos: 'noun', gender: 'm', article: 'l’', plural: 'événements', ipa: 'e.vɛn.mɑ̃', en: 'event', vi: 'sự kiện',
    ex: { fr: 'Racontez un événement vrai de votre vie.', en: 'Tell a true event from your life.', vi: 'Hãy kể một sự kiện có thật trong đời bạn.' }, note: null },
  { id: 'v-disparaitre', fr: 'disparaître', pos: 'verb', ipa: 'dis.pa.ʁɛtʁ', en: 'to disappear', vi: 'biến mất',
    ex: { fr: 'Mes clés avaient disparu !', en: 'My keys had disappeared!', vi: 'Chìa khóa của tôi đã biến mất!' }, note: L('Like connaître (week 23): il disparaît; participle disparu — Mei’s cat in week 16!', 'Chia như connaître (tuần 23): il disparaît; phân từ disparu — con mèo của Mei ở tuần 16!') },
  { id: 'v-suite', fr: 'suite', pos: 'noun', gender: 'f', article: 'la', plural: 'suites', ipa: 'sɥit', en: 'the rest, what came next', vi: 'phần tiếp theo',
    ex: { fr: 'Et la suite ? Raconte !', en: 'And what came next? Tell!', vi: 'Rồi sao nữa? Kể đi!' }, note: L('tout de suite (week 16) hides inside it.', 'tout de suite (tuần 16) ẩn bên trong từ này.') },
  { id: 'v-concours', fr: 'concours', pos: 'noun', gender: 'm', article: 'le', plural: 'concours', ipa: 'kɔ̃.kuʁ', en: 'contest, competition', vi: 'cuộc thi',
    ex: { fr: 'La médiathèque organise un concours d’histoires vraies.', en: 'The library is organising a true-stories contest.', vi: 'Thư viện tổ chức cuộc thi kể chuyện có thật.' }, note: L('Same spelling in the plural.', 'Số nhiều viết y hệt.') },
  { id: 'v-remarquer', fr: 'remarquer', pos: 'verb', ipa: 'ʁə.maʁ.ke', en: 'to notice', vi: 'nhận ra, để ý thấy',
    ex: { fr: 'J’ai remarqué que la porte était ouverte.', en: 'I noticed that the door was open.', vi: 'Tôi nhận ra cánh cửa đang mở.' }, note: null },
  { id: 'v-etrange', fr: 'étrange', pos: 'adjective', ipa: 'e.tʁɑ̃ʒ', en: 'strange', vi: 'kỳ lạ',
    ex: { fr: 'Quelque chose d’étrange s’était passé.', en: 'Something strange had happened.', vi: 'Một điều kỳ lạ đã xảy ra.' }, note: L('quelque chose de + adjective: quelque chose d’étrange.', 'quelque chose de + tính từ: quelque chose d’étrange.') },
  { id: 'v-lumiere', fr: 'lumière', pos: 'noun', gender: 'f', article: 'la', plural: 'lumières', ipa: 'ly.mjɛʁ', en: 'light', vi: 'ánh sáng, đèn',
    ex: { fr: 'La lumière était restée allumée toute la nuit.', en: 'The light had stayed on all night.', vi: 'Đèn đã sáng suốt cả đêm.' }, note: L('allumé(e) = switched on.', 'allumé(e) = đang bật.') },
  { id: 'v-silence', fr: 'silence', pos: 'noun', gender: 'm', article: 'le', plural: 'silences', ipa: 'si.lɑ̃s', en: 'silence', vi: 'sự im lặng',
    ex: { fr: 'Dans la maison, le silence était total.', en: 'In the house, the silence was total.', vi: 'Trong nhà, sự im lặng là tuyệt đối.' }, note: null },
];

const day = {
  ...meta(26, 1, 'b1', L('The past before the past: the plus-que-parfait', 'Quá khứ trước quá khứ: plus-que-parfait')),
  prerequisites: ['fr-b1-w25-d06'],
  outcomes: [
    { id: 'o-pqp-form', ...L('Form the plus-que-parfait: imparfait of avoir or être + past participle (j’avais fini, elle était partie).', 'Chia plus-que-parfait: imparfait của avoir hoặc être + phân từ quá khứ (j’avais fini, elle était partie).') },
    { id: 'o-pqp-use', ...L('Use it for the earlier past: Quand je suis arrivé, le train était déjà parti.', 'Dùng nó cho quá khứ xảy ra trước: Quand je suis arrivé, le train était déjà parti.') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w26d01-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 6, 60: 8 }, outcomes: ['o-pqp-use'],
      title: L('New words: the storyteller’s box', 'Từ mới: chiếc hộp của người kể chuyện'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w26d01-v-match', 'vocabulary', 'narration', L('Match each word with its meaning.', 'Nối mỗi từ với nghĩa của nó.'),
          [['l’événement', L('the event', 'sự kiện')], ['disparaître', L('to disappear', 'biến mất')], ['la suite', L('what came next', 'phần tiếp theo')],
           ['le concours', L('the contest', 'cuộc thi')], ['remarquer', L('to notice', 'nhận ra')], ['étrange', L('strange', 'kỳ lạ')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w26d01-v-e1', 'vocabulary', 'narration', L('Une bonne histoire finit souvent par… « Et la … ? »', 'Một câu chuyện hay thường kết thúc bằng… « Et la … ? »'), ['suite', 'lumière', 'vérité'], 0, L('Et la suite ? = and then what?', 'Et la suite ? = rồi sao nữa?')),
      ],
    },
    {
      id: 'w26d01-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 15, 60: 19 }, outcomes: ['o-pqp-form', 'o-pqp-use'],
      title: L('Grammar: one step further back', 'Ngữ pháp: lùi thêm một bước'),
      grammarTopic: { id: 'g-plus-que-parfait', level: 'b1', title: L('The plus-que-parfait', 'Thì plus-que-parfait') },
      steps: [
        info('w26d01-g-i1', L('Your third past tense — and it’s free', 'Thì quá khứ thứ ba của bạn — và nó miễn phí'), [
          { t: 'objective', text: L('You know the event tense (passé composé) and the background tense (imparfait). Today: the backstory tense — what had already happened before your story began.', 'Bạn đã biết thì sự việc (passé composé) và thì bối cảnh (imparfait). Hôm nay: thì tiền truyện — điều đã xảy ra TRƯỚC khi câu chuyện của bạn bắt đầu.') },
          { t: 'table', head: [L('Build it', 'Cấu tạo'), L('Example', 'Ví dụ')], rows: [
            [L('imparfait of avoir + participle', 'imparfait của avoir + phân từ'), 'j’avais fini · tu avais oublié · ils avaient mangé'],
            [L('imparfait of être + participle (same être verbs as the passé composé)', 'imparfait của être + phân từ (cùng các động từ đi với être như passé composé)'), 'elle était partie · nous étions arrivés'],
            [L('reflexives with être', 'phản thân với être'), 'je m’étais levé(e) trop tard']] },
          { t: 'p', text: L('It is free because you already own all the parts: the imparfait (week 15) and every participle (weeks 13–14). The signal word déjà loves it: Quand je suis arrivé au café, mes amis étaient déjà partis — their leaving happened BEFORE my arriving.', 'Nó miễn phí vì bạn đã có đủ linh kiện: imparfait (tuần 15) và mọi phân từ (tuần 13–14). Từ tín hiệu déjà rất hợp với nó: Quand je suis arrivé au café, mes amis étaient déjà partis — việc họ rời đi xảy ra TRƯỚC việc tôi đến.') },
          { t: 'examples', rows: [
            ['Elle était fatiguée parce qu’elle avait travaillé toute la nuit.', L('She was tired because she had worked all night.', 'Cô ấy mệt vì đã làm việc suốt đêm.')],
            ['Le train était déjà parti quand nous sommes arrivés.', L('The train had already left when we arrived.', 'Tàu đã rời đi khi chúng tôi đến.')],
            ['J’ai remarqué que la lumière était restée allumée.', L('I noticed that the light had stayed on.', 'Tôi nhận ra đèn đã sáng suốt.')]] },
          { t: 'mistakes', rows: [
            ['Quand je suis arrivé, mes amis sont déjà partis.', 'Quand je suis arrivé, mes amis étaient déjà partis.', L('The earlier past → plus-que-parfait.', 'Quá khứ xảy ra trước → plus-que-parfait.')],
            ['J’ai avais fini.', 'J’avais fini.', L('One helper only: avais, in the imparfait.', 'Chỉ một trợ động từ: avais, ở imparfait.')],
            ['Elle avait allée au marché.', 'Elle était allée au marché.', L('aller keeps être, in every past.', 'aller luôn đi với être, ở mọi thì quá khứ.')]] },
        ]),
        mcq('w26d01-g-e1', 'grammar', 'narration', L('Quand je suis rentré, le film … déjà commencé.', 'Quand je suis rentré, le film … déjà commencé.'), ['a', 'avait', 'est'], 1, L('Earlier than your return → avait commencé.', 'Xảy ra trước khi bạn về → avait commencé.')),
        text('w26d01-g-e2', 'grammar', 'narration', L('Complete with partir: Le bus ___ déjà ___. (plus-que-parfait)', 'Hoàn thành với partir: Le bus ___ déjà ___. (plus-que-parfait)'), ['était, parti', 'était…parti'], L('partir takes être: il était déjà parti.', 'partir đi với être: il était déjà parti.'), { frame: 'Le bus ___ déjà ___.' }),
        mcq('w26d01-g-e3', 'grammar', 'narration', L('Elle était contente parce qu’elle … son examen.', 'Elle était contente parce qu’elle … son examen.'), ['avait réussi', 'a réussi', 'réussissait'], 0, L('The success came before the joy → plus-que-parfait.', 'Thành công đến trước niềm vui → plus-que-parfait.')),
        text('w26d01-g-e4', 'grammar', 'narration', L('Complete with oublier: J’ai ouvert mon sac : j’___ mes clés ! (plus-que-parfait)', 'Hoàn thành với oublier: J’ai ouvert mon sac : j’___ mes clés ! (plus-que-parfait)'), ['avais oublié'], L('The forgetting happened earlier: j’avais oublié.', 'Việc quên xảy ra trước: j’avais oublié.'), { frame: 'J’ai ouvert mon sac : j’___ mes clés !' }),
        mcq('w26d01-g-e5', 'grammar', 'narration', L('Reflexive: Minh était en retard parce qu’il … trop tard.', 'Phản thân: Minh était en retard parce qu’il … trop tard.'), ['s’était levé', 's’est levé', 'se levait'], 0, L('The late rising came first → il s’était levé.', 'Việc dậy muộn xảy ra trước → il s’était levé.')),
        mcq('w26d01-g-e6', 'grammar', 'narration', L('Which event happened FIRST? « Quand Léa est arrivée, Max avait mangé le gâteau. »', 'Sự việc nào xảy ra TRƯỚC? « Quand Léa est arrivée, Max avait mangé le gâteau. »'), ['Léa arrived', 'Max ate the cake', 'They happened together'], 1, L('avait mangé (pluperfect) = before her arrival. Bad dog, Max.', 'avait mangé (plus-que-parfait) = trước khi cô ấy đến. Max hư quá.'), { optionsVi: ['Léa đến', 'Max ăn cái bánh', 'Cùng lúc'] }),
        order('w26d01-g-e7', 'grammar', 'narration', L('Put the words in order: “The light had stayed on.”', 'Sắp xếp các từ: “Đèn đã sáng suốt.”'),
          ['La', 'lumière', 'était', 'restée', 'allumée'], L('rester takes être: était restée.', 'rester đi với être: était restée.'), ['restée', 'La', 'allumée', 'était', 'lumière']),
        text('w26d01-g-e8', 'grammar', 'narration', L('Complete with finir: Quand vous êtes arrivés, nous ___ de manger. (plus-que-parfait)', 'Hoàn thành với finir: Quand vous êtes arrivés, nous ___ de manger. (plus-que-parfait)'), ['avions fini'], L('nous avions fini — the meal was over first.', 'nous avions fini — bữa ăn đã xong trước.'), { frame: 'Quand vous êtes arrivés, nous ___ de manger.' }),
      ],
    },
    {
      id: 'w26d01-listen', type: 'listening', skill: 'listening', minutes: { 45: 12, 60: 16 }, outcomes: ['o-pqp-use'],
      title: L('Listening: the contest', 'Nghe: cuộc thi'),
      steps: [
        { id: 'w26d01-l-d1', kind: 'dialogue', heading: L('Le concours de la médiathèque', 'Cuộc thi của thư viện'), context: L('Monday 19 April. Mme Dubois arrives with a poster — and a new tense for telling stories.', 'Thứ hai, ngày 19 tháng tư. Cô Dubois đến với một tấm áp phích — và một thì mới để kể chuyện.'), lines: [
          { sp: 'Mme Dubois', fr: 'Grande nouvelle : la médiathèque organise un concours d’histoires vraies — 150 mots, en français. Les meilleures histoires seront lues à la fête de la musique, en juin !', en: 'Big news: the library is organising a true-stories contest — 150 words, in French. The best stories will be read at the music festival in June!', vi: 'Tin lớn: thư viện tổ chức cuộc thi chuyện có thật — 150 từ, bằng tiếng Pháp. Những câu chuyện hay nhất sẽ được đọc tại lễ hội âm nhạc vào tháng sáu!' },
          { sp: 'Linh', fr: 'Un concours ? Mei a déjà participé à un atelier là-bas — je lui enverrai l’information ce soir !', en: 'A contest? Mei already took part in a workshop there — I’ll send her the information tonight!', vi: 'Một cuộc thi á? Mei từng tham gia một buổi thực hành ở đó — tối nay em sẽ gửi thông tin cho cậu ấy!' },
          { sp: 'Mme Dubois', fr: 'Parfait. Et pour raconter, il vous faut un outil de plus. Écoutez : « Quand je suis arrivée au café, mes amis étaient déjà partis. » Qu’est-ce qui s’est passé en premier ?', en: 'Perfect. And to tell stories, you need one more tool. Listen: “When I arrived at the café, my friends had already left.” What happened first?', vi: 'Tuyệt. Và để kể chuyện, các em cần thêm một công cụ. Nghe này: « Quand je suis arrivée au café, mes amis étaient déjà partis. » Điều gì xảy ra trước?' },
          { sp: 'Sofia', fr: 'Les amis sont partis… avant votre arrivée. Donc « étaient partis », c’est le passé… du passé ?', en: 'The friends left… before your arrival. So “étaient partis” is the past… of the past?', vi: 'Các bạn rời đi… trước khi cô đến. Vậy « étaient partis » là quá khứ… của quá khứ ạ?' },
          { sp: 'Mme Dubois', fr: 'Exactement ! Le plus-que-parfait : l’imparfait d’avoir ou être, plus le participe. Vous avez déjà toutes les pièces — comme un meuble suédois, mais en mieux.', en: 'Exactly! The plus-que-parfait: the imparfait of avoir or être, plus the participle. You already have all the parts — like Swedish furniture, but better.', vi: 'Chính xác! Plus-que-parfait: imparfait của avoir hoặc être, cộng phân từ. Các em đã có đủ linh kiện — như đồ nội thất Thụy Điển, nhưng tốt hơn.' },
          { sp: 'Minh', fr: 'Alors je peux dire : « Je voulais réviser hier soir, mais quelqu’un avait caché mes cahiers » ?', en: 'So I can say: “I wanted to revise last night, but someone had hidden my notebooks”?', vi: 'Vậy em có thể nói: « Je voulais réviser hier soir, mais quelqu’un avait caché mes cahiers » ạ?' },
          { sp: 'Mme Dubois', fr: 'Grammaticalement parfait, Minh. Mais « quelqu’un »… c’était vous, non ?', en: 'Grammatically perfect, Minh. But “someone”… that was you, wasn’t it?', vi: 'Về ngữ pháp thì hoàn hảo, Minh. Nhưng « ai đó »… chính là em, đúng không?' }],
          glossary: [['l’atelier', L('the workshop (week 13: Mei’s writing workshop)', 'buổi thực hành (tuần 13: lớp viết của Mei)')], ['l’outil', L('the tool', 'công cụ')], ['la pièce', L('the part, the piece', 'linh kiện, mảnh')]] },
        mcq('w26d01-l-q1', 'listening', 'narration', L('What is the contest?', 'Cuộc thi là gì?'), ['True stories, 150 words, in French', 'A song contest', 'A grammar test'], 0, L('un concours d’histoires vraies — 150 mots.', 'un concours d’histoires vraies — 150 mots.'), { optionsVi: ['Chuyện có thật, 150 từ, bằng tiếng Pháp', 'Cuộc thi hát', 'Bài kiểm tra ngữ pháp'] }),
        mcq('w26d01-l-q2', 'listening', 'narration', L('Where will the best stories be read?', 'Những câu chuyện hay nhất sẽ được đọc ở đâu?'), ['On the radio', 'At the June music festival', 'In class'], 1, L('à la fête de la musique, en juin.', 'à la fête de la musique, en juin.'), { optionsVi: ['Trên đài', 'Tại lễ hội âm nhạc tháng sáu', 'Trong lớp'] }),
        mcq('w26d01-l-q3', 'listening', 'narration', L('« Mes amis étaient déjà partis » — what happened first?', '« Mes amis étaient déjà partis » — điều gì xảy ra trước?'), ['Her arrival', 'The friends’ leaving', 'The coffee'], 1, L('The pluperfect marks the earlier event.', 'Plus-que-parfait đánh dấu sự việc xảy ra trước.'), { optionsVi: ['Việc cô ấy đến', 'Việc các bạn rời đi', 'Cà phê'] }),
        mcq('w26d01-l-q4', 'listening', 'narration', L('Why does Mme Dubois tease Minh?', 'Vì sao cô Dubois trêu Minh?'), ['His sentence was wrong', 'The “someone” who hid his notebooks was probably Minh himself', 'He forgot the contest'], 1, L('« Quelqu’un »… c’était vous, non ?', '« Quelqu’un »… c’était vous, non ?'), { optionsVi: ['Câu của cậu ấy sai', '“Ai đó” giấu vở có lẽ chính là Minh', 'Cậu ấy quên cuộc thi'] }),
        dictation('w26d01-l-dict1', 'Quand je suis arrivée, mes amis étaient déjà partis.', L('The sentence of the day: both pasts.', 'Câu của ngày hôm nay: cả hai quá khứ.')),
      ],
    },
    {
      id: 'w26d01-produce', type: 'production', skill: 'writing', minutes: { 45: 7, 60: 9 }, outcomes: ['o-pqp-form', 'o-pqp-use'],
      title: L('Writing and speaking: the backstory', 'Viết và nói: tiền truyện'),
      steps: [
        { id: 'w26d01-w1', kind: 'write', skill: 'writing',
          prompt: L('Write 4 sentences with a surprise and its backstory: two with avoir (j’avais oublié…, il avait caché…) and two with être (elle était partie…, je m’étais trompé…).', 'Viết 4 câu có một bất ngờ và tiền truyện của nó: hai câu với avoir (j’avais oublié…, il avait caché…) và hai câu với être (elle était partie…, je m’étais trompé…).'),
          model: 'J’ai ouvert la porte : la lumière était restée allumée toute la nuit. Mon frère était désolé — il avait oublié le gâteau dans la cuisine. Quand nous sommes arrivés à la gare, le train était déjà parti. Et moi ? Je m’étais trompée d’heure, comme d’habitude !',
          hints: [{ re: "(?<![a-zà-ÿœ])(avais|avait|avions|aviez|avaient) [a-zéèêâîôç]+(é|u|i|t|s)(?![a-zà-ÿœ])", label: L('A pluperfect with avoir.', 'Đã có plus-que-parfait với avoir.'), miss: L('Use avoir: il avait oublié…', 'Dùng avoir: il avait oublié…') },
            { re: "(?<![a-zà-ÿœ])(étais|était|étions|étiez|étaient) [a-zà-ÿœ]+(é|ée|és|ées)(?![a-zà-ÿœ])", label: L('A pluperfect with être.', 'Đã có plus-que-parfait với être.'), miss: L('Use être: elle était partie…', 'Dùng être: elle était partie…') }],
          checklist: [L('Imparfait helper + participle.', 'Trợ động từ ở imparfait + phân từ.'), L('être verbs and reflexives keep être.', 'Động từ đi với être và phản thân giữ être.')] },
        { id: 'w26d01-s1', kind: 'speak', skill: 'speaking', optional45: true,
          prompt: L('Tell aloud a small disaster and its backstory: what you found, and what had happened before.', 'Kể to một sự cố nhỏ và tiền truyện của nó: bạn phát hiện điều gì, và điều gì đã xảy ra trước đó.'),
          question: 'Raconte-moi un petit désastre de cuisine !', reference: 'Samedi, j’ai voulu faire un gâteau… mais quelqu’un avait mangé tout le chocolat. Le silence dans la cuisine était étrange. Et puis j’ai remarqué mon petit frère : il avait du chocolat sur les mains !' },
      ],
    },
    {
      id: 'w26d01-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 5, 60: 8 }, outcomes: ['o-pqp-use'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        mcq('w26d01-c1', 'grammar', 'narration', L('The earlier past: La veille, il … la nouvelle à tout le monde. (annoncer)', 'Quá khứ xảy ra trước: La veille, il … la nouvelle à tout le monde. (annoncer)'), ['avait annoncé', 'a annoncé', 'annonçait'], 0, L('la veille (the day before, week 14) → the earlier past.', 'la veille (hôm trước, tuần 14) → quá khứ xảy ra trước.')),
        text('w26d01-c2', 'grammar', 'narration', L('Complete with disparaître: Quand Mei est rentrée, son chat ___. (plus-que-parfait)', 'Hoàn thành với disparaître: Quand Mei est rentrée, son chat ___. (plus-que-parfait)'), ['avait disparu'], L('The week-16 story, retold with your new tense!', 'Câu chuyện tuần 16, kể lại bằng thì mới của bạn!'), { frame: 'Quand Mei est rentrée, son chat ___.' }),
        mcq('w26d01-c3', 'grammar', 'opinions', L('Review from week 25: Je … que ton histoire gagnera le concours ! (croire)', 'Ôn tuần 25: Je … que ton histoire gagnera le concours ! (croire)'), ['croit', 'crois', 'croyez'], 1, L('je crois que + futur.', 'je crois que + futur.')),
      ],
    },
  ],
};

day.provenance.created = '2026-12-01';

day.provenance.created = '2026-12-01';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-12-01', by: 'Claude (AI acting as French teacher) + automated QA', notes: "four and catastrophe (untaught) replaced before QA; a slangy Vietnamese xịn rewritten. The contest canon established here: true stories, 150 words, read at the fête de la musique — details locked by the day-3 rules text." };

require('./_culture')(day);
module.exports = day;
