// Week 30 · Day 3 — Reading: reported speech in print (the neighbourhood paper) and in Thu’s family relay. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-journaliste', fr: 'journaliste', pos: 'noun', gender: 'mf', article: 'le', plural: 'journalistes', ipa: 'ʒuʁ.na.list', en: 'journalist (le journaliste, la journaliste)', vi: 'nhà báo (le journaliste, la journaliste)',
    ex: { fr: 'La journaliste pose trois questions à la bibliothécaire.', en: 'The journalist asks the librarian three questions.', vi: 'Nhà báo đặt ba câu hỏi cho cô thủ thư.' }, note: L('Same word for men and women: le / la journaliste.', 'Nam nữ dùng cùng một từ: le / la journaliste.') },
  { id: 'v-lecture', fr: 'lecture', pos: 'noun', gender: 'f', article: 'la', plural: 'lectures', ipa: 'lɛk.tyʁ', en: 'reading', vi: 'việc đọc',
    ex: { fr: 'Trois semaines de lecture pour le jury.', en: 'Three weeks of reading for the jury.', vi: 'Ba tuần đọc cho ban giám khảo.' }, note: L('From lire — the thing, not the action verb.', 'Từ lire — danh từ, không phải động từ.') },
  { id: 'v-publier', fr: 'publier', pos: 'verb', ipa: 'py.bli.je', en: 'to publish', vi: 'đăng, xuất bản',
    ex: { fr: 'Le journal publie les résultats le 5 juin.', en: 'The paper publishes the results on 5 June.', vi: 'Tờ báo đăng kết quả ngày 5 tháng sáu.' }, note: null },
];

const day = {
  ...meta(30, 3, 'b1', L('They say that…: reported speech in print', 'Người ta nói rằng…: câu gián tiếp trên mặt báo')),
  prerequisites: ['fr-b1-w30-d02'],
  outcomes: [
    { id: 'o-read-reported', ...L('Read texts that mix quotes and reported speech, and tell who really said what.', 'Đọc văn bản trộn trích dẫn và câu gián tiếp, và nhận ra ai thật sự nói gì.') },
    { id: 'o-family-relay', ...L('Follow a relayed family conversation (Maman demande si…, Grand-mère dit que…).', 'Theo dõi một cuộc trò chuyện gia đình được truyền đạt lại (Maman demande si…, Grand-mère dit que…).') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w30d03-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 6, 60: 8 }, outcomes: ['o-read-reported'],
      title: L('New words: ink and voices', 'Từ mới: mực in và những giọng nói'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w30d03-v-match', 'vocabulary', 'reported-speech', L('Match each word with its meaning.', 'Nối mỗi từ với nghĩa của nó.'),
          [['le journaliste', L('the journalist', 'nhà báo')], ['la lecture', L('reading', 'việc đọc')], ['publier', L('to publish', 'đăng báo')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w30d03-v-e1', 'vocabulary', 'reported-speech', L('Une personne qui écrit des articles est un…', 'Người viết các bài báo là một…'), ['journaliste', 'messager', 'perdant'], 0, L('le / la journaliste.', 'le / la journaliste.')),
      ],
    },
    {
      id: 'w30d03-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 8, 60: 10 }, outcomes: ['o-read-reported'],
      title: L('Grammar: quotes and frames on the page', 'Ngữ pháp: trích dẫn và khung trên trang giấy'),
      grammarTopic: { id: 'g-indirect-reading', level: 'b1', title: L('Reading reported speech: who said what?', 'Đọc câu gián tiếp: ai nói gì?') },
      steps: [
        info('w30d03-g-i1', L('A reader’s two questions', 'Hai câu hỏi của người đọc'), [
          { t: 'p', text: L('Journalists mix two voices: the quote « … » (the person’s exact words) and the frame — elle dit que, il explique que, elle annonce que (the journalist’s retelling). When you read, ask: whose words am I reading, and who carried them to me? A good article answers both; a rumour answers neither.', 'Nhà báo trộn hai giọng: trích dẫn « … » (lời chính xác của nhân vật) và khung — elle dit que, il explique que, elle annonce que (lời kể lại của nhà báo). Khi đọc, hãy hỏi: tôi đang đọc lời của ai, và ai mang chúng đến cho tôi? Một bài báo tốt trả lời cả hai; một tin đồn không trả lời câu nào.') },
          { t: 'tip', text: L('More frames you will meet: répondre que, annoncer que, expliquer que, demander si — all old verbs, new job.', 'Những khung bạn sẽ gặp: répondre que, annoncer que, expliquer que, demander si — toàn động từ cũ, nhiệm vụ mới.') },
        ]),
        mcq('w30d03-g-e1', 'grammar', 'reported-speech', L('« La bibliothécaire explique que le jury lit chaque histoire deux fois. » — whose exact words?', '« La bibliothécaire explique que le jury lit chaque histoire deux fois. » — lời chính xác của ai?'), ['The librarian’s exact words', 'The journalist’s retelling of her words', 'The jury’s words'], 1, L('explique que = the frame: a retelling.', 'explique que = khung: một lời kể lại.'), { optionsVi: ['Lời chính xác của thủ thư', 'Lời kể lại của nhà báo', 'Lời của ban giám khảo'] }),
        mcq('w30d03-g-e2', 'grammar', 'reported-speech', L('« Le niveau est très bon », dit-elle. — whose exact words?', '« Le niveau est très bon », dit-elle. — lời chính xác của ai?'), ['Hers — the quotes keep them exact', 'The journalist’s', 'Nobody’s'], 0, L('Quotes « … » = the person’s own words.', 'Ngoặc kép « … » = lời của chính nhân vật.'), { optionsVi: ['Của bà ấy — ngoặc kép giữ nguyên lời', 'Của nhà báo', 'Không của ai'] }),
        text('w30d03-g-e3', 'grammar', 'reported-speech', L('Complete: La journaliste demande ___ les résultats arrivent bien le 5 juin.', 'Hoàn thành: La journaliste demande ___ les résultats arrivent bien le 5 juin.'), ['si'], L('A yes/no check → si.', 'Kiểm tra có/không → si.'), { frame: 'La journaliste demande ___ les résultats arrivent bien le 5 juin.' }),
        mcq('w30d03-g-e4', 'grammar', 'reported-speech', L('« Nam dit que tu lui manques. » Qui manque à qui ?', '« Nam dit que tu lui manques. » Ai nhớ ai?'), ['You miss Nam', 'Nam misses you', 'Nobody misses anybody'], 1, L('tu lui manques = he misses you (week 21’s backwards manquer, inside a frame).', 'tu lui manques = cậu ấy nhớ bạn (manquer ngược của tuần 21, trong một khung).'), { optionsVi: ['Bạn nhớ Nam', 'Nam nhớ bạn', 'Không ai nhớ ai'] }),
      ],
    },
    {
      id: 'w30d03-read', type: 'reading', skill: 'reading', minutes: { 45: 18, 60: 24 }, outcomes: ['o-read-reported', 'o-family-relay'],
      title: L('Reading: the article and the family relay', 'Đọc: bài báo và lời nhắn gia đình'),
      steps: [
        { id: 'w30d03-r-text1', kind: 'reading', heading: L('« Quarante-deux histoires vraies » — Le Petit Journal de la Croix-Rousse', '« Bốn mươi hai câu chuyện có thật » — Le Petit Journal de la Croix-Rousse'), words: 126, origin: 'original',
          intro: L('The neighbourhood paper covers the contest. Watch the two voices: quotes and frames.', 'Tờ báo khu phố đưa tin về cuộc thi. Hãy quan sát hai giọng: trích dẫn và khung.'),
          paras: [
            'La médiathèque du quartier a fermé samedi son concours « Histoires vraies » : quarante-deux textes, cent cinquante mots au maximum.',
            'La bibliothécaire explique que le jury — trois lecteurs et une libraire — lit chaque histoire deux fois. Elle dit que le niveau est très bon cette année, et que beaucoup de textes viennent d’étudiants en français.',
            '« Il y a des histoires drôles, des histoires douces, et deux ou trois mystères », dit-elle avec un sourire. Elle ne donne aucun nom : « Le jury travaille, moi je me tais ! »',
            'Le journal publiera les résultats le samedi 5 juin. Les trois meilleures histoires seront lues le 21 juin, à la fête de la musique, place du marché.',
            'La bibliothécaire demande une seule chose aux habitants : venir nombreux ce soir-là — « les histoires aiment les oreilles ».'],
          annotations: {
            'a-libraire': { fr: 'le / la libraire', en: 'the bookseller — not the library!', vi: 'người bán sách — không phải thư viện!', note: null },
            'a-se-taire': { fr: 'se taire (je me tais)', en: 'to keep quiet', vi: 'giữ im lặng', note: null },
            'a-nombreux': { fr: 'venir nombreux', en: 'to come in large numbers', vi: 'đến thật đông', note: null } } },
        mcq('w30d03-r-q1', 'reading', 'reported-speech', L('Who is on the jury?', 'Ban giám khảo gồm những ai?'), ['The journalists', 'The students', 'Three readers and a bookseller'], 2, L('trois lecteurs et une libraire.', 'trois lecteurs et une libraire.'), { optionsVi: ['Các nhà báo', 'Các học viên', 'Ba độc giả và một người bán sách'] }),
        mcq('w30d03-r-q2', 'reading', 'reported-speech', L('« Elle dit que le niveau est très bon » — this is…', '« Elle dit que le niveau est très bon » — đây là…'), ['her exact words in quotes', 'the journalist’s frame around her words', 'the jury speaking'], 1, L('A frame: dit que.', 'Một khung: dit que.'), { optionsVi: ['lời chính xác trong ngoặc kép', 'khung của nhà báo quanh lời bà ấy', 'ban giám khảo đang nói'] }),
        mcq('w30d03-r-q3', 'reading', 'reported-speech', L('Why does she give no names?', 'Vì sao bà ấy không nêu tên ai?'), ['She forgot them', 'The jury is working — she keeps quiet', 'There are no names'], 1, L('« Le jury travaille, moi je me tais ! »', '« Le jury travaille, moi je me tais ! »'), { optionsVi: ['Bà ấy quên', 'Ban giám khảo đang làm việc — bà ấy giữ im lặng', 'Không có tên nào'] }),
        mcq('w30d03-r-q4', 'reading', 'reported-speech', L('What does she ask the neighbourhood?', 'Bà ấy đề nghị gì với khu phố?'), ['To write more stories', 'To come in large numbers on 21 June', 'To call the paper'], 1, L('venir nombreux ce soir-là.', 'venir nombreux ce soir-là.'), { optionsVi: ['Viết thêm truyện', 'Đến thật đông ngày 21 tháng sáu', 'Gọi cho tòa báo'] }),
        { id: 'w30d03-r-text2', kind: 'reading', heading: L('L’email de Thu : des nouvelles de Hanoï', 'Email của Thu: tin tức từ Hà Nội'), words: 126, origin: 'original',
          intro: L('Thu phoned the family in Hanoi — and relays everything to Linh, voice by voice.', 'Thu đã gọi cho gia đình ở Hà Nội — và truyền đạt lại tất cả cho Linh, từng giọng một.'),
          paras: [
            'Chère Linh,',
            'J’ai téléphoné à Hanoï hier soir — trente minutes, quatre voix ! Je rapporte tout, mot à mot ou presque.',
            'Ta mère demande si tu manges bien et si tu dors assez. (J’ai répondu que oui — j’espère que c’est vrai !)',
            'Ton père dit que le jardin est magnifique en ce moment et que les mangues arrivent.',
            'Nam dit que tu lui manques, mais chut — il dit aussi que ce n’est pas vrai. À cet âge-là, le cœur chuchote et la bouche dit le contraire.',
            'Et ta grand-mère ? Elle annonce que le grand phở du retour aura un secret de plus cette année. Elle demande si tu arrives bien le 5 juillet. Je lui ai dit que oui — et moi, le 2 août !',
            'Bisous, Thu'],
          annotations: {
            'a-chut': { fr: 'chut !', en: 'shh!', vi: 'suỵt!', note: null },
            'a-contraire': { fr: 'le contraire', en: 'the opposite', vi: 'điều ngược lại', note: null },
            'a-magnifique': { fr: 'magnifique', en: 'magnificent, beautiful', vi: 'tuyệt đẹp', note: null } } },
        mcq('w30d03-r-q5', 'reading', 'reported-speech', L('What does Linh’s mother ask?', 'Mẹ của Linh hỏi gì?'), ['If Linh won the contest', 'If Linh eats well and sleeps enough', 'If Thu is coming'], 1, L('demande si tu manges bien et si tu dors assez.', 'demande si tu manges bien et si tu dors assez.'), { optionsVi: ['Linh có thắng cuộc thi không', 'Linh có ăn ngon ngủ đủ không', 'Thu có về không'] }),
        mcq('w30d03-r-q6', 'reading', 'reported-speech', L('« Nam dit que tu lui manques, mais il dit aussi que ce n’est pas vrai » — Nam…', '« Nam dit que tu lui manques, mais il dit aussi que ce n’est pas vrai » — Nam…'), ['misses her but won’t admit it', 'does not miss her', 'is angry'], 0, L('At that age, the heart whispers and the mouth says the opposite.', 'Ở tuổi ấy, trái tim thì thầm còn cái miệng nói ngược lại.'), { optionsVi: ['nhớ chị nhưng không chịu nhận', 'không nhớ chị', 'đang giận'] }),
        mcq('w30d03-r-q7', 'reading', 'reported-speech', L('What does the grandmother announce?', 'Bà thông báo điều gì?'), ['She is coming to Lyon', 'The garden is beautiful', 'The phở will have one more secret this year'], 2, L('le grand phở du retour aura un secret de plus.', 'le grand phở du retour aura un secret de plus.'), { optionsVi: ['Bà sẽ sang Lyon', 'Khu vườn đang đẹp', 'Nồi phở sẽ có thêm một bí mật năm nay'] }),
        mcq('w30d03-r-q8', 'reading', 'reported-speech', L('Count the frames in Thu’s email: demande si, dit que, annonce que… Why so many?', 'Đếm các khung trong email của Thu: demande si, dit que, annonce que… Vì sao nhiều vậy?'), ['Thu is relaying four voices from one phone call', 'Thu likes grammar', 'It is a news article'], 0, L('Quatre voix, un seul email — the family relay.', 'Bốn giọng nói, một email — cuộc chuyển lời gia đình.'), { optionsVi: ['Thu truyền đạt bốn giọng nói từ một cuộc gọi', 'Thu thích ngữ pháp', 'Đây là bài báo'] }),
      ],
    },
    {
      id: 'w30d03-produce', type: 'production', skill: 'writing', minutes: { 45: 7, 60: 10 }, outcomes: ['o-family-relay'],
      title: L('Writing: your family relay', 'Viết: lời nhắn gia đình của bạn'),
      steps: [
        { id: 'w30d03-w1', kind: 'write', skill: 'writing',
          prompt: L('Imagine you phoned home yesterday. Relay THREE voices to a friend (50–70 words): one dit que…, one demande si…, one annonce que… — different people, different news.', 'Hình dung hôm qua bạn gọi về nhà. Truyền đạt BA giọng nói cho một người bạn (50–70 từ): một dit que…, một demande si…, một annonce que… — người khác nhau, tin khác nhau.'),
          model: 'J’ai téléphoné chez moi hier ! Ma mère demande si je porte assez de vêtements chauds — en mai ! Mon père dit que le chat dort maintenant dans ma chambre, sur mon lit. Et ma petite sœur annonce qu’elle a gagné son match de football, trois à zéro. Une famille, trois nouvelles !',
          hints: [{ re: "(?<![a-zà-ÿœ])(dit|disent) qu(e |[’\\x27])", label: L('A dit que voice.', 'Đã có giọng dit que.'), miss: L('Report one: il dit que…', 'Truyền đạt một giọng: il dit que…') },
            { re: "(?<![a-zà-ÿœ])demande (si|s[’\\x27])", label: L('A demande si voice.', 'Đã có giọng demande si.'), miss: L('Report a question: elle demande si…', 'Truyền đạt một câu hỏi: elle demande si…') },
            { re: "(?<![a-zà-ÿœ])annonce qu(e |[’\\x27])", label: L('An annonce que voice.', 'Đã có giọng annonce que.'), miss: L('A piece of news: il annonce que…', 'Một tin mới: il annonce que…') }],
          checklist: [L('Three people, three frames.', 'Ba người, ba khung.'), L('50 to 70 words.', 'Từ 50 đến 70 từ.')] },
      ],
    },
    {
      id: 'w30d03-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 6, 60: 8 }, outcomes: ['o-read-reported'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        mcq('w30d03-c1', 'grammar', 'reported-speech', L('Le journal … les résultats le 5 juin.', 'Tờ báo … kết quả ngày 5 tháng sáu.'), ['publiera', 'chuchotera', 'pèsera'], 0, L('publier, in the futur: publiera.', 'publier, ở futur: publiera.')),
        text('w30d03-c2', 'grammar', 'reported-speech', L('Complete: La bibliothécaire dit ___ le niveau est très bon.', 'Hoàn thành: La bibliothécaire dit ___ le niveau est très bon.'), ['que'], L('dit que + statement.', 'dit que + câu kể.'), { frame: 'La bibliothécaire dit ___ le niveau est très bon.' }),
        mcq('w30d03-c3', 'grammar', 'travel', L('Review from week 29: Hanoï ? Les mangues ___ arrivent en ce moment, dit le père de Linh.', 'Ôn tuần 29: Hà Nội ư? Xoài đang về, bố của Linh nói vậy. Les mangues ___ arrivent…'), ['y', 'en', 'les'], 0, L('arriver à Hanoï → y arriver: the mangoes arrive there.', 'arriver à Hà Nội → y arriver: xoài về đến đó.')),
      ],
    },
  ],
};

day.provenance.created = '2026-12-01';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-12-01', by: 'Claude (AI acting as French teacher) + automated QA', notes: "article proposed as new but taught in week 16 — removed. A canon slip caught: Thu's email made Nam seventeen, but he was fifteen in week 5 — rewritten age-neutral (à cet âge-là). The paper's facts recap the contest canon exactly (42 texts, 150 words, 5 June, three winners on 21 June). magnifique now properly annotated instead of used raw." };

require('./_culture')(day);
module.exports = day;
