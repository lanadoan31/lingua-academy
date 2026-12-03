// Week 31 · Day 3 — Reading: emotions + que on the class blog (content que, peur que, dommage que). AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-dommage', fr: 'c’est dommage', pos: 'phrase', ipa: 'sɛ dɔ.maʒ', en: 'it’s a pity', vi: 'thật tiếc',
    ex: { fr: 'C’est dommage que tu ne sois pas là.', en: 'It’s a pity you aren’t here.', vi: 'Thật tiếc là bạn không ở đây.' }, note: L('Quel dommage ! works alone too.', 'Quel dommage ! cũng đứng được một mình.') },
  { id: 'v-soutien', fr: 'soutien', pos: 'noun', gender: 'm', article: 'le', plural: 'soutiens', ipa: 'su.tjɛ̃', en: 'support', vi: 'sự ủng hộ, chỗ dựa',
    ex: { fr: 'Le soutien du groupe change tout.', en: 'The group’s support changes everything.', vi: 'Sự ủng hộ của cả nhóm thay đổi tất cả.' }, note: null },
  { id: 'v-soutenir', fr: 'soutenir', pos: 'verb', ipa: 'sut.niʁ', en: 'to support', vi: 'ủng hộ, nâng đỡ',
    ex: { fr: 'On se soutient — c’est la règle du groupe.', en: 'We support one another — that is the group’s rule.', vi: 'Chúng tôi nâng đỡ nhau — đó là luật của nhóm.' }, note: L('Conjugated like venir: je soutiens, ils soutiennent.', 'Chia như venir: je soutiens, ils soutiennent.') },
  { id: 'v-encourager', fr: 'encourager', pos: 'verb', ipa: 'ɑ̃.ku.ʁa.ʒe', en: 'to encourage', vi: 'động viên',
    ex: { fr: 'Mme Dubois encourage toute la classe.', en: 'Mme Dubois encourages the whole class.', vi: 'Cô Dubois động viên cả lớp.' }, note: L('en + courage (week 27): to put courage in.', 'en + courage (tuần 27): truyền dũng khí vào.') },
];

const day = {
  ...meta(31, 3, 'b1', L('Glad that, afraid that: emotions meet que', 'Mừng vì, sợ rằng: cảm xúc gặp que')),
  prerequisites: ['fr-b1-w31-d02'],
  outcomes: [
    { id: 'o-emotion-que', ...L('Understand emotion + que + subjunctive: je suis content que…, j’ai peur que…, c’est dommage que…', 'Hiểu cảm xúc + que + subjonctif: je suis content que…, j’ai peur que…, c’est dommage que…') },
    { id: 'o-read-blog', ...L('Read personal posts about feelings and spot every subjunctive trigger.', 'Đọc các bài viết cá nhân về cảm xúc và nhận ra mọi công tắc subjonctif.') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w31d03-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 6, 60: 8 }, outcomes: ['o-read-blog'],
      title: L('New words: shoulders to lean on', 'Từ mới: những bờ vai để tựa'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w31d03-v-match', 'vocabulary', 'emotions', L('Match each word with its meaning.', 'Nối mỗi từ với nghĩa của nó.'),
          [['c’est dommage', L('it’s a pity', 'thật tiếc')], ['le soutien', L('support', 'sự ủng hộ')], ['soutenir', L('to support', 'nâng đỡ')], ['encourager', L('to encourage', 'động viên')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w31d03-v-e1', 'vocabulary', 'emotions', L('Donner du courage à quelqu’un, c’est l’…', 'Truyền dũng khí cho ai đó là…'), ['encourager', 'inquiéter', 'oublier'], 0, L('encourager = en + courage.', 'encourager = en + courage.')),
      ],
    },
    {
      id: 'w31d03-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 8, 60: 10 }, outcomes: ['o-emotion-que'],
      title: L('Grammar: feelings pull the subjunctive', 'Ngữ pháp: cảm xúc kéo theo subjonctif'),
      grammarTopic: { id: 'g-emotion-que', level: 'b1', title: L('Emotion + que + subjunctive', 'Cảm xúc + que + subjonctif') },
      steps: [
        info('w31d03-g-i1', L('The emotion triggers', 'Những công tắc cảm xúc'), [
          { t: 'table', head: [L('Trigger', 'Công tắc'), L('Example', 'Ví dụ')], rows: [
            ['je suis content(e) / fier (fière) que', 'Je suis fière que tu sois là.'],
            ['je suis triste que · c’est dommage que', 'C’est dommage que Chloé ne vienne pas.'],
            ['j’ai peur que', 'J’ai peur que les résultats soient durs.'],
            [L('BUT certainty → indicative!', 'NHƯNG sự chắc chắn → lối trần thuật!'), 'Je suis sûre que tu VAS réussir. · Je pense que tout VA bien.']] },
          { t: 'p', text: L('The rule of heart vs head: feelings (content, triste, peur, dommage) colour the que-world — subjunctive. Certainty and opinion (je suis sûr que, je pense que, je crois que — week 25) state facts — indicative (in affirmative sentences; after je ne pense pas que you will often meet the subjunctive later). That contrast is the week’s treasure.', 'Quy tắc tim và đầu: cảm xúc (content, triste, peur, dommage) nhuộm màu thế giới sau que — subjonctif. Sự chắc chắn và ý kiến (je suis sûr que, je pense que, je crois que — tuần 25) nêu sự thật — lối trần thuật (trong câu khẳng định; sau je ne pense pas que bạn sẽ thường gặp subjonctif về sau). Sự tương phản đó là kho báu của tuần.') },
        ]),
        mcq('w31d03-g-e1', 'grammar', 'subjonctif', L('Je suis si contente que tu … là ! (être)', 'Je suis si contente que tu … là ! (être)'), ['es', 'sois', 'seras'], 1, L('An emotion → subjunctive: sois.', 'Cảm xúc → subjonctif: sois.')),
        mcq('w31d03-g-e2', 'grammar', 'subjonctif', L('Je suis sûre que tu … réussir. (aller)', 'Je suis sûre que tu … réussir. (aller)'), ['ailles', 'vas', 'iras'], 1, L('Certainty → indicative: tu vas réussir.', 'Chắc chắn → trần thuật: tu vas réussir.')),
        text('w31d03-g-e3', 'grammar', 'subjonctif', L('Complete with venir: C’est dommage que Chloé ne ___ pas jeudi.', 'Hoàn thành với venir: C’est dommage que Chloé ne ___ pas jeudi.'), ['vienne'], L('dommage que → subjunctive: vienne.', 'dommage que → subjonctif: vienne.'), { frame: 'C’est dommage que Chloé ne ___ pas jeudi.' }),
        mcq('w31d03-g-e4', 'grammar', 'subjonctif', L('J’ai peur que l’examen … difficile. (être)', 'J’ai peur que l’examen … khó. (être)'), ['est', 'sera', 'soit'], 2, L('peur que → soit.', 'peur que → soit.')),
      ],
    },
    {
      id: 'w31d03-read', type: 'reading', skill: 'reading', minutes: { 45: 18, 60: 24 }, outcomes: ['o-emotion-que', 'o-read-blog'],
      title: L('Reading: the blog before June', 'Đọc: blog trước tháng sáu'),
      steps: [
        { id: 'w31d03-r-text1', kind: 'reading', heading: L('« Avant juin » — le billet de Yuki sur le blog de la classe', '« Trước tháng sáu » — bài viết của Yuki trên blog lớp'), words: 133, origin: 'original',
          intro: L('Yuki writes about the strange month ahead — count her emotions and their que.', 'Yuki viết về tháng kỳ lạ phía trước — hãy đếm những cảm xúc và chữ que của chúng.'),
          paras: [
            'Dans dix jours, les résultats du concours. Dans trois semaines, l’examen. Mon cœur fait du sport sans moi.',
            'J’ai peur que mon histoire soit trop simple — une valise, une machine, c’est tout. Et j’ai peur que ma mémoire dorme le jour de l’oral, comme au mois d’avril.',
            'Mais il y a les autres sentiments, les bons. Je suis contente que nous soyons un groupe : Minh me rassure, Mei me fait rire, Linh me comprend. Je suis fière que mon français ait neuf mois — et déjà tant d’histoires.',
            'C’est dommage que juin passe si vite. Mais une amie m’a dit une chose sage : « Tu n’as pas besoin de gagner. Il faut que tu sois fière. »',
            'Alors voilà mon plan : dormir, respirer, sourire. Et vous ?'],
          annotations: {
            'a-tant': { fr: 'tant de', en: 'so many', vi: 'nhiều đến thế', note: null },
            'a-sage': { fr: 'sage', en: 'wise (week 15: un enfant sage = well-behaved)', vi: 'khôn ngoan (tuần 15: un enfant sage = ngoan)', note: null } } },
        mcq('w31d03-r-q1', 'reading', 'emotions', L('What are Yuki’s two fears?', 'Hai nỗi sợ của Yuki là gì?'), ['Her story is too simple, and her memory may sleep at the oral', 'The train and the rain', 'Minh and Mei'], 0, L('peur que mon histoire soit trop simple… que ma mémoire dorme.', 'peur que mon histoire soit trop simple… que ma mémoire dorme.'), { optionsVi: ['Truyện quá đơn giản, và trí nhớ có thể ngủ quên ở bài thi nói', 'Tàu và mưa', 'Minh và Mei'] }),
        mcq('w31d03-r-q2', 'reading', 'subjonctif', L('« Je suis contente que nous soyons un groupe » — soyons because…', '« Je suis contente que nous soyons un groupe » — soyons vì…'), ['an emotion pulls the subjunctive', 'nous always takes soyons', 'it is the future'], 0, L('contente que → subjunctive.', 'contente que → subjonctif.'), { optionsVi: ['cảm xúc kéo theo subjonctif', 'nous luôn đi với soyons', 'đó là thì tương lai'] }),
        mcq('w31d03-r-q3', 'reading', 'emotions', L('What wise thing did a friend tell her?', 'Người bạn đã nói điều khôn ngoan gì?'), ['You must win', 'You don’t have to win — you have to be proud', 'Forget the contest'], 1, L('Tu n’as pas besoin de gagner. Il faut que tu sois fière. (Careful: il ne faut pas que tu gagnes would mean « you must NOT win ».)', 'Tu n’as pas besoin de gagner. Il faut que tu sois fière. (Chú ý: il ne faut pas que tu gagnes lại có nghĩa là « bạn KHÔNG ĐƯỢC thắng ».)'), { optionsVi: ['Bạn phải thắng', 'Bạn không cần thắng — bạn cần tự hào', 'Quên cuộc thi đi'] }),
        mcq('w31d03-r-q4', 'reading', 'emotions', L('Yuki’s three-word plan:', 'Kế hoạch ba từ của Yuki:'), ['Sleep, breathe, smile', 'Write, run, win', 'Call, cry, eat'], 0, L('dormir, respirer, sourire.', 'dormir, respirer, sourire.'), { optionsVi: ['Ngủ, thở, mỉm cười', 'Viết, chạy, thắng', 'Gọi, khóc, ăn'] }),
        { id: 'w31d03-r-text2', kind: 'reading', heading: L('La réponse de Mme Dubois, en commentaire', 'Phản hồi của cô Dubois, trong phần bình luận'), words: 102, origin: 'original',
          intro: L('The teacher replies under the post — support, with one golden indicative.', 'Cô giáo trả lời dưới bài viết — sự nâng đỡ, với một lối trần thuật vàng.'),
          paras: [
            'Chère Yuki, chers tous,',
            'Je lis vos billets depuis septembre, et ce soir je suis émue. Je suis fière que vous écriviez si bien, et heureuse que vous soyez une équipe qui se soutient.',
            'Un professeur a peur, lui aussi : j’ai peur que vous dormiez trop peu en juin ! Alors il faut que chacun garde ses soirées douces — une promenade, un thé, un rire.',
            'Et maintenant, le plus important. Je ne le « pense » pas, je ne l’« espère » pas : je suis SÛRE que vous êtes prêts. Le 16 juin, vous allez montrer neuf mois de courage.',
            'Avec tout mon soutien, Claire Dubois'],
          annotations: {
            'a-emue': { fr: 'ému / émue', en: 'moved, touched', vi: 'xúc động', note: L('From émotion.', 'Từ émotion.') } } },
        mcq('w31d03-r-q5', 'reading', 'subjonctif', L('What is the teacher proud of?', 'Cô giáo tự hào về điều gì?'), ['That they write so well and are a real team', 'That they sleep little', 'That June is fast'], 0, L('fière que vous écriviez… heureuse que vous soyez une équipe.', 'fière que vous écriviez… heureuse que vous soyez une équipe.'), { optionsVi: ['Họ viết giỏi và là một đội thật sự', 'Họ ngủ ít', 'Tháng sáu trôi nhanh'] }),
        mcq('w31d03-r-q6', 'reading', 'emotions', L('What is HER fear?', 'Nỗi sợ của CÔ là gì?'), ['That they sleep too little in June', 'That they fail', 'That the blog closes'], 0, L('j’ai peur que vous dormiez trop peu.', 'j’ai peur que vous dormiez trop peu.'), { optionsVi: ['Họ ngủ quá ít trong tháng sáu', 'Họ trượt', 'Blog đóng cửa'] }),
        mcq('w31d03-r-q7', 'reading', 'subjonctif', L('« Je suis SÛRE que vous êtes prêts » — êtes, not soyez, because…', '« Je suis SÛRE que vous êtes prêts » — êtes, không phải soyez, vì…'), ['certainty takes the indicative', 'sûre is not an emotion word', 'both answers are right'], 2, L('sûr que states a fact → indicative. The golden contrast.', 'sûr que nêu một sự thật → trần thuật. Sự tương phản vàng.'), { optionsVi: ['sự chắc chắn đi với lối trần thuật', 'sûre không phải từ cảm xúc', 'cả hai đáp án đều đúng'] }),
        mcq('w31d03-r-q8', 'reading', 'emotions', L('What must everyone keep, selon Mme Dubois?', 'Mỗi người phải giữ gì, theo cô Dubois?'), ['Soft evenings — a walk, a tea, a laugh', 'A strict planning', 'Silence'], 0, L('il faut que chacun garde ses soirées douces.', 'il faut que chacun garde ses soirées douces.'), { optionsVi: ['Những buổi tối dịu dàng — đi dạo, trà, tiếng cười', 'Một lịch trình nghiêm ngặt', 'Sự im lặng'] }),
      ],
    },
    {
      id: 'w31d03-produce', type: 'production', skill: 'writing', minutes: { 45: 7, 60: 10 }, outcomes: ['o-emotion-que'],
      title: L('Writing: your before-June post', 'Viết: bài viết trước-tháng-sáu của bạn'),
      steps: [
        { id: 'w31d03-w1', kind: 'write', skill: 'writing',
          prompt: L('Write YOUR blog post (50–70 words): one fear (j’ai peur que + subjonctif), one joy (je suis content/e que + subjonctif), and one certainty (je suis sûr/e que + INDICATIVE).', 'Viết bài blog CỦA BẠN (50–70 từ): một nỗi sợ (j’ai peur que + subjonctif), một niềm vui (je suis content/e que + subjonctif), và một điều chắc chắn (je suis sûr/e que + TRẦN THUẬT).'),
          model: 'Mon billet avant juin. J’ai peur que ma mémoire soit timide le jour de l’oral — elle aime dormir au mauvais moment. Mais je suis content que mes amis soient là : on se soutient, on rit, on révise ensemble. Et une chose est sûre — je suis sûr que ces neuf mois vont rester dans ma vie. Alors : dormir, respirer, sourire !',
          hints: [{ re: "(?<![a-zà-ÿœ])peur qu(e |[’\\x27])", label: L('A fear with peur que.', 'Đã có nỗi sợ với peur que.'), miss: L('Name the fear: j’ai peur que…', 'Gọi tên nỗi sợ: j’ai peur que…') },
            { re: "(?<![a-zà-ÿœ])(content|contente|fier|fière|heureux|heureuse) qu(e |[’\\x27])", label: L('A joy with an emotion + que.', 'Đã có niềm vui với cảm xúc + que.'), miss: L('Add the joy: je suis content(e) que…', 'Thêm niềm vui: je suis content(e) que…') },
            { re: "(?<![a-zà-ÿœ])(sûr|sûre) qu(e |[’\\x27])", label: L('A certainty — indicative!', 'Đã có điều chắc chắn — trần thuật!'), miss: L('Close with: je suis sûr(e) que… + indicative.', 'Kết bằng: je suis sûr(e) que… + trần thuật.') }],
          checklist: [L('Subjunctive after the emotions, indicative after sûr que.', 'Subjonctif sau cảm xúc, trần thuật sau sûr que.'), L('50 to 70 words.', 'Từ 50 đến 70 từ.')] },
      ],
    },
    {
      id: 'w31d03-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 6, 60: 8 }, outcomes: ['o-emotion-que'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        mcq('w31d03-c1', 'grammar', 'subjonctif', L('C’est dommage que Chloé ne … pas venir jeudi. (pouvoir — star bonus!)', 'C’est dommage que Chloé ne … pas venir jeudi. (pouvoir — ngôi sao thưởng!)'), ['peut', 'puisse', 'pourra'], 1, L('pouvoir → qu’elle puisse — a sixth star for your pocket.', 'pouvoir → qu’elle puisse — ngôi sao thứ sáu bỏ túi.')),
        text('w31d03-c2', 'grammar', 'subjonctif', L('Complete with être: Je suis fière que nous ___ une équipe.', 'Hoàn thành với être: Je suis fière que nous ___ une équipe.'), ['soyons'], L('être → que nous soyons.', 'être → que nous soyons.'), { frame: 'Je suis fière que nous ___ une équipe.' }),
        mcq('w31d03-c3', 'grammar', 'opinions', L('Review from week 25: Je pense que tout … bien se passer. (aller)', 'Ôn tuần 25: Je pense que tout … bien se passer. (aller)'), ['aille', 'va', 'irait'], 1, L('penser que (affirmative) → indicative.', 'penser que (khẳng định) → trần thuật.')),
      ],
    },
  ],
};

day.provenance.created = '2026-12-01';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-12-01', by: 'Claude (AI acting as French teacher) + automated QA', notes: "A past subjunctive (que vous soyez devenus) slipped into Mme Dubois's comment — simplified to the present (que vous soyez), since only the subjonctif présent is taught; savoir appears once, honestly annotated as not yet studied. The heart-vs-head contrast (emotion → subjunctive, sûr/penser que → indicative) is taught and tested in both texts." };

require('./_culture')(day);
module.exports = day;
