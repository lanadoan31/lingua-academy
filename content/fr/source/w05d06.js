// Week 5 · Day 6 — Week 5 review and check. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const day = {
  ...meta(5, 6, 'a1', L('Week 5 review and check', 'Ôn tập và kiểm tra tuần 5')),
  prerequisites: ['fr-a1-w05-d05'],
  outcomes: [
    { id: 'o-w5-poss', ...L('Choose the right possessive adjective for any owner and noun.', 'Chọn đúng tính từ sở hữu cho mọi người sở hữu và danh từ.') },
    { id: 'o-w5-adj', ...L('Make adjectives agree and place them correctly.', 'Cho tính từ hòa hợp và đặt đúng vị trí.') },
    { id: 'o-w5-describe', ...L('Understand and give descriptions of family members.', 'Hiểu và đưa ra lời miêu tả về người trong gia đình.') },
  ],
  vocabulary: [],
  activities: [
    {
      id: 'w05d06-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 10, 60: 13 }, outcomes: ['o-w5-poss', 'o-w5-adj'],
      title: L('Review: possessives and adjectives', 'Ôn tập: tính từ sở hữu và tính từ'),
      grammarTopic: { id: 'g-w05-review', level: 'a1', title: L('Week 5 grammar review', 'Ôn tập ngữ pháp tuần 5') },
      steps: [
        info('w05d06-g-sum', L('Week 5 at a glance', 'Tuần 5 tóm tắt'), [
          { t: 'table', head: [L('Owner', 'Người sở hữu'), L('One (m / f)', 'Một (đ / c)'), L('Several', 'Nhiều')], rows: [
            ['je / tu / il, elle', 'mon, ton, son / ma, ta, sa', 'mes, tes, ses'], ['nous / vous / ils, elles', 'notre, votre, leur', 'nos, vos, leurs']] },
          { t: 'list', items: [
            L('son / sa / ses agree with the noun owned: Léa et son père, Minh et sa sœur. Before a vowel: mon amie.', 'son / sa / ses hòa hợp với danh từ được sở hữu: Léa et son père, Minh et sa sœur. Trước nguyên âm: mon amie.'),
            L('Adjectives agree: petit / petite, sérieux / sérieuse, sportif / sportive, gentil / gentille; -e stays; plural + s (-x stays).', 'Tính từ hòa hợp: petit / petite, sérieux / sérieuse, sportif / sportive, gentil / gentille; -e giữ nguyên; số nhiều + s (-x giữ nguyên).'),
            L('Most adjectives go after the noun; petit, grand, jeune, joli go before.', 'Phần lớn tính từ đứng sau danh từ; petit, grand, jeune, joli đứng trước.'),
            L('être + adjective (Il est grand); avoir + les yeux / les cheveux (Il a les yeux bleus). marron never changes.', 'être + tính từ (Il est grand); avoir + les yeux / les cheveux (Il a les yeux bleus). marron không bao giờ đổi.')] },
        ]),
        mcq('w05d06-g-e1', 'grammar', 'possessives', L('Léa et … frères', 'Léa et … frères'), ['sa', 'ses', 'son'], 1, L('Plural: ses frères.', 'Số nhiều: ses frères.')),
        text('w05d06-g-e2', 'grammar', 'possessives', L('our: ___ grands-parents', 'của chúng tôi: ___ grands-parents'), ['nos'], L('Plural: nos.', 'Số nhiều: nos.'), { frame: '___ grands-parents' }),
        mcq('w05d06-g-e3', 'grammar', 'adjectives', L('Ma sœur est …', 'Ma sœur est …'), ['sérieuse', 'sérieux', 'sérieuses'], 0, L('One woman: sérieuse.', 'Một người nữ: sérieuse.')),
        text('w05d06-g-e4', 'grammar', 'adjectives', L('Complete with gentil: Mes parents sont ___.', 'Hoàn thành với gentil: Mes parents sont ___.'), ['gentils'], L('Masculine plural: gentils.', 'Giống đực số nhiều: gentils.'), { frame: 'Mes parents sont ___.' }),
        mcq('w05d06-g-e5', 'grammar', 'appearance', L('Il … les cheveux courts.', 'Il … les cheveux courts.'), ['est', 'a'], 1, L('Hair: avoir.', 'Tóc: avoir.')),
        text('w05d06-g-e6', 'grammar', 'possessives', L('Translate: “their son”', 'Dịch: “con trai của họ”'), ['leur fils'], L('One son: leur fils.', 'Một con trai: leur fils.')),
        mcq('w05d06-g-e7', 'grammar', 'possessives', L('Choose the correct phrase.', 'Chọn cụm từ đúng.'), ['ma amie', 'mon amie'], 1, L('Before a vowel: mon amie.', 'Trước nguyên âm: mon amie.')),
        mcq('w05d06-g-e8', 'grammar', 'adjectives', L('Choose the correct phrase.', 'Chọn cụm từ đúng.'), ['une femme drôle', 'une drôle femme'], 0, L('drôle goes after the noun.', 'drôle đứng sau danh từ.')),
      ],
    },
    {
      id: 'w05d06-listen', type: 'listening', skill: 'listening', minutes: { 45: 8, 60: 11 }, outcomes: ['o-w5-describe'],
      title: L('Listening check', 'Kiểm tra nghe'),
      steps: [
        { id: 'w05d06-l-d1', kind: 'dialogue', heading: L('Chloé’s family', 'Gia đình của Chloé'), context: L('Linh and Chloé chat in a café.', 'Linh và Chloé trò chuyện ở quán cà phê.'), lines: [
          { sp: 'Linh', fr: 'Ta famille habite à Lyon ?', en: 'Does your family live in Lyon?', vi: 'Gia đình bạn sống ở Lyon à?' },
          { sp: 'Chloé', fr: 'Mes parents sont divorcés. Ma mère habite à Lyon, près de chez moi.', en: 'My parents are divorced. My mother lives in Lyon, near my place.', vi: 'Bố mẹ mình đã ly hôn. Mẹ mình sống ở Lyon, gần nhà mình.' },
          { sp: 'Linh', fr: 'Et ton père ?', en: 'And your father?', vi: 'Còn bố bạn?' },
          { sp: 'Chloé', fr: 'Il habite à Paris avec sa femme et leurs deux enfants.', en: 'He lives in Paris with his wife and their two children.', vi: 'Bố sống ở Paris cùng vợ và hai đứa con của họ.' },
          { sp: 'Linh', fr: 'Tu ressembles à ta mère ?', en: 'Do you look like your mother?', vi: 'Bạn có giống mẹ không?' },
          { sp: 'Chloé', fr: 'Oui ! Elle est petite et blonde, et elle est très bavarde… comme moi !', en: 'Yes! She’s short and blonde, and she’s very chatty… like me!', vi: 'Có! Mẹ thấp, tóc vàng, và rất nói nhiều… giống mình!' }],
          glossary: [['près de chez moi', L('near my place', 'gần nhà mình')]] },
        mcq('w05d06-l-q1', 'listening', 'family', L('Where does Chloé’s father live?', 'Bố của Chloé sống ở đâu?'), ['In Lyon', 'In Marseille', 'In Paris'], 2, L('Il habite à Paris.', 'Il habite à Paris.'), { optionsVi: ['Ở Lyon', 'Ở Marseille', 'Ở Paris'] }),
        mcq('w05d06-l-q2', 'listening', 'possessives', L('Who lives with him?', 'Ai sống cùng ông ấy?'), ['His wife and their two children', 'Chloé and her mother', 'His parents'], 0,
          L('avec sa femme et leurs deux enfants.', 'avec sa femme et leurs deux enfants.'), { optionsVi: ['Vợ ông và hai đứa con của họ', 'Chloé và mẹ cô', 'Bố mẹ ông'] }),
        mcq('w05d06-l-q3', 'listening', 'appearance', L('What is Chloé’s mother like?', 'Mẹ của Chloé là người thế nào?'), ['Tall and calm', 'Short, blonde and chatty', 'Dark-haired and shy'], 1,
          L('Elle est petite et blonde, et elle est très bavarde.', 'Elle est petite et blonde, et elle est très bavarde.'), { optionsVi: ['Cao và điềm tĩnh', 'Thấp, tóc vàng và nói nhiều', 'Tóc sẫm và nhút nhát'] }),
        dictation('w05d06-l-dict1', 'Mes parents sont divorcés.', L('divorcés: masculine plural (a mixed couple), so -s.', 'divorcés: giống đực số nhiều (một cặp nam nữ), nên có -s.')),
      ],
    },
    {
      id: 'w05d06-read', type: 'reading', skill: 'reading', minutes: { 45: 7, 60: 9 }, outcomes: ['o-w5-describe'],
      title: L('Reading check', 'Kiểm tra đọc'),
      steps: [
        { id: 'w05d06-r-text', kind: 'reading', heading: L('Un week-end en famille', 'Un week-end en famille'), words: 65, origin: 'original',
          paras: [
            'Ma sœur aînée, Carmen, son mari Diego et leur fille Lucía sont à Lyon ce week-end !',
            'Lucía a deux ans. Elle ressemble à son père : elle est blonde et elle a les yeux bleus. Elle est très drôle et un peu bavarde… comme sa tante !',
            'Kenji joue du piano pour Lucía : elle adore la musique. Le soir, nous mangeons tous ensemble à la coloc. — Sofia'],
          annotations: {} },
        mcq('w05d06-r-q1', 'reading', 'family', L('Who is Carmen?', 'Carmen là ai?'), ['Sofia’s older sister', 'Sofia’s niece', 'Diego’s sister'], 0,
          L('Ma sœur aînée, Carmen.', 'Ma sœur aînée, Carmen.'), { optionsVi: ['Chị gái của Sofia', 'Cháu gái của Sofia', 'Em gái của Diego'] }),
        mcq('w05d06-r-q2', 'reading', 'appearance', L('Who does Lucía look like?', 'Lucía giống ai?'), ['Her mother', 'Kenji', 'Her father'], 2,
          L('Elle ressemble à son père : elle est blonde.', 'Elle ressemble à son père : elle est blonde.'), { optionsVi: ['Mẹ bé', 'Kenji', 'Bố bé'] }),
        mcq('w05d06-r-q3', 'reading', 'family', L('“comme sa tante”: who is Lucía’s aunt here?', '“comme sa tante”: ở đây cô (dì) của Lucía là ai?'), ['Carmen', 'Sofia', 'Mei'], 1,
          L('Sofia is Carmen’s sister, so she is Lucía’s aunt.', 'Sofia là em gái của Carmen, nên là dì của Lucía.')),
      ],
    },
    {
      id: 'w05d06-produce', type: 'production', skill: 'writing', minutes: { 45: 10, 60: 14 }, outcomes: ['o-w5-describe'],
      title: L('Writing and speaking check', 'Kiểm tra viết và nói'),
      steps: [
        { id: 'w05d06-w1', kind: 'write', skill: 'writing',
          prompt: L('Your cousin arrives at the station this evening, and a friend is going to meet him or her. Write a message (40–50 words) so your friend can recognise your cousin: appearance and personality.', 'Tối nay anh/chị/em họ của bạn đến nhà ga, và một người bạn sẽ đi đón. Viết tin nhắn (40–50 từ) để bạn của bạn nhận ra người đó: ngoại hình và tính cách.'),
          model: 'Salut Hugo ! Ma cousine s’appelle Mai. Elle est petite et brune. Elle a les cheveux longs et les yeux noirs, et elle a des lunettes. Elle est un peu timide, mais très gentille. Elle ressemble à ma mère. Merci beaucoup !',
          hints: [
            { re: '\\ba les (yeux|cheveux)\\b', label: L('Eyes or hair with avoir.', 'Đã tả mắt hoặc tóc với avoir.'), miss: L('Describe eyes or hair: Il / Elle a les yeux…, les cheveux…', 'Tả mắt hoặc tóc: Il / Elle a les yeux…, les cheveux…') },
            { re: '\\best (très |un peu )?(grande?|petite?|blonde?|brune?|jeune|drôle|timide|calme|gentil(le)?|sympa|sérieu(x|se)|bavarde?|sporti(f|ve))\\b', label: L('être + adjective.', 'Đã có être + tính từ.'), miss: L('Use il / elle est + adjective.', 'Dùng il / elle est + tính từ.') },
            { re: '\\b(mon|ma|mes|son|sa|ses)\\b', label: L('A possessive adjective.', 'Đã có tính từ sở hữu.'), miss: L('Use a possessive: ma cousine, mon cousin…', 'Dùng tính từ sở hữu: ma cousine, mon cousin…') }],
          checklist: [L('être for size and character, avoir for eyes and hair.', 'être cho vóc dáng và tính cách, avoir cho mắt và tóc.'),
            L('Every adjective agrees (cheveux and yeux are masculine plural).', 'Mỗi tính từ đều hòa hợp (cheveux và yeux là giống đực số nhiều).'),
            L('A friendly greeting and thanks.', 'Có lời chào thân mật và lời cảm ơn.')] },
        { id: 'w05d06-s1', kind: 'speak', skill: 'speaking',
          prompt: L('Present your family in 3–4 sentences: who they are, where they live, one description.', 'Giới thiệu gia đình bạn trong 3–4 câu: họ là ai, sống ở đâu, một lời miêu tả.'),
          question: 'Tu as une grande famille ?', reference: 'Dans ma famille, il y a quatre personnes : mes parents, mon frère et moi. Mes parents habitent à Hanoï. Mon frère est grand et sportif.' },
        { id: 'w05d06-s2', kind: 'speak', skill: 'speaking', optional45: true,
          prompt: L('Describe your best friend: appearance and personality.', 'Miêu tả bạn thân của bạn: ngoại hình và tính cách.'),
          question: 'Et ton meilleur ami ou ta meilleure amie ?', reference: 'Ma meilleure amie est grande. Elle a les cheveux courts et les yeux verts. Elle est drôle et intelligente.' },
      ],
    },
    {
      id: 'w05d06-check', type: 'consolidation', skill: 'review', minutes: { 45: 10, 60: 13 }, outcomes: ['o-w5-poss', 'o-w5-adj'],
      title: L('Week 5 check', 'Kiểm tra tuần 5'),
      steps: [
        info('w05d06-c-intro', L('Your week 5 check', 'Bài kiểm tra tuần 5'), [
          { t: 'p', text: L('Ten questions. Aim for at least seven correct. This is a self-check for practice, not an official test.', 'Mười câu hỏi. Hãy cố gắng đúng ít nhất bảy câu. Đây là bài tự kiểm tra để luyện tập, không phải bài thi chính thức.') },
        ]),
        mcq('w05d06-c1', 'grammar', 'possessives', L('Tu habites avec … parents ?', 'Tu habites avec … parents ?'), ['ta', 'tes', 'ton'], 1, L('tu + plural: tes.', 'tu + số nhiều: tes.')),
        mcq('w05d06-c2', 'grammar', 'possessives', L('Karim and his sisters: Karim et … sœurs', 'Karim và các em gái: Karim et … sœurs'), ['leurs', 'sa', 'ses'], 2, L('One owner, several sisters: ses.', 'Một người sở hữu, nhiều em gái: ses.')),
        text('w05d06-c3', 'grammar', 'possessives', L('Polite: Madame, ___ fils est très sérieux.', 'Lịch sự: Madame, ___ fils est très sérieux.'), ['votre'], L('vous + one thing: votre.', 'vous + một vật: votre.'), { frame: 'Madame, ___ fils est très sérieux.' }),
        mcq('w05d06-c4', 'grammar', 'adjectives', L('Ma grand-mère est …', 'Ma grand-mère est …'), ['sportif', 'sportives', 'sportive'], 2, L('-if → -ive.', '-if → -ive.')),
        text('w05d06-c5', 'grammar', 'adjectives', L('Complete with heureux: Ils sont ___.', 'Hoàn thành với heureux: Ils sont ___.'), ['heureux'], L('-x stays in the masculine plural.', '-x giữ nguyên ở giống đực số nhiều.'), { frame: 'Ils sont ___.' }),
        mcq('w05d06-c6', 'listening', 'adjectives', L('Listen. Is it about a man or a woman?', 'Nghe. Câu nói về một người nam hay nữ?'), ['a man', 'a woman'], 1,
          L('petite [pə.tit]: a woman.', 'petite [pə.tit]: một người nữ.'), { audio: 'Mon amie est petite.', optionsVi: ['một người nam', 'một người nữ'] }),
        mcq('w05d06-c7', 'grammar', 'appearance', L('Elle a les yeux …', 'Elle a les yeux …'), ['marron', 'marrons'], 0, L('marron never changes.', 'marron không bao giờ đổi.')),
        text('w05d06-c8', 'grammar', 'possessives', L('Translate: “She looks like her father.”', 'Dịch: “Cô ấy giống bố.”'), ['Elle ressemble à son père.'], L('ressembler à + son père (père is masculine).', 'ressembler à + son père (père là giống đực).')),
        mcq('w05d06-c9', 'grammar', 'adjectives', L('Choose the correct phrase.', 'Chọn cụm từ đúng.'), ['un bavard ami', 'un ami bavard'], 1, L('bavard goes after the noun.', 'bavard đứng sau danh từ.')),
        mcq('w05d06-c10', 'grammar', 'er-verbs', L('Review from week 4: Mes grands-parents … à Grenoble.', 'Ôn tuần 4: Mes grands-parents … à Grenoble.'), ['habite', 'habitons', 'habitent'], 2, L('Plural subject: habitent.', 'Chủ ngữ số nhiều: habitent.')),
      ],
    },
  ],
};

day.provenance.created = '2026-11-30';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-11-30', by: 'Claude (AI acting as French teacher) + automated QA', notes: "A speaking question using the imperative with an object pronoun (Parle-moi de…, not yet taught) replaced by Tu as une grande famille ?; repeated thanks removed from the writing model; word count corrected." };

require('./_culture')(day);
module.exports = day;
