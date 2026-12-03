// Week 3 · Day 4 — Irregular plurals and writing a description. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const n = (id, fr, gender, article, plural, ipa, en, vi, ex, note) => ({ id, fr, pos: 'noun', gender, article, plural, ipa, en, vi, ex, note: note || null });
const vocabulary = [
  n('v-journal', 'journal', 'm', 'le', 'journaux', 'ʒuʁ.nal', 'newspaper', 'tờ báo', { fr: 'Il y a des journaux sur la table.', en: 'There are newspapers on the table.', vi: 'Có mấy tờ báo trên bàn.' }, L('-al → -aux: un journal, des journaux [ʒuʁ.no].', '-al → -aux: un journal, des journaux [ʒuʁ.no].')),
  n('v-animal', 'animal', 'm', 'l’', 'animaux', 'a.ni.mal', 'animal', 'con vật', { fr: 'Tu as des animaux ?', en: 'Do you have pets? (literally: animals)', vi: 'Bạn có nuôi con vật nào không?' }, L('-al → -aux.', '-al → -aux.')),
  n('v-jeu', 'jeu', 'm', 'le', 'jeux', 'ʒø', 'game', 'trò chơi', { fr: 'J’ai des jeux vidéo.', en: 'I have video games.', vi: 'Tôi có trò chơi điện tử.' }, L('-eu → -eux.', '-eu → -eux.')),
  n('v-cadeau', 'cadeau', 'm', 'le', 'cadeaux', 'ka.do', 'present, gift', 'món quà', { fr: 'C’est un cadeau pour toi.', en: 'It’s a present for you.', vi: 'Đây là quà cho bạn.' }, L('-eau → -eaux.', '-eau → -eaux.')),
  n('v-prix', 'prix', 'm', 'le', 'prix', 'pʁi', 'price; prize', 'giá; giải thưởng', { fr: 'Les prix sont bas.', en: 'The prices are low.', vi: 'Giá cả thấp.' }, L('Ends in -x already: no change in the plural.', 'Đã kết thúc bằng -x: không đổi ở số nhiều.')),
  { id: 'v-lunettes', fr: 'lunettes', pos: 'noun', gender: 'f', article: 'les', plural: 'lunettes', ipa: 'ly.nɛt', en: 'glasses (spectacles)', vi: 'kính đeo mắt',
    ex: { fr: 'Où sont mes lunettes ?', en: 'Where are my glasses?', vi: 'Kính của tôi đâu?' }, note: L('Always plural, even for one pair: des lunettes.', 'Luôn ở số nhiều, kể cả một cặp kính: des lunettes.') },
  n('v-portefeuille', 'portefeuille', 'm', 'le', 'portefeuilles', 'pɔʁ.tə.fœj', 'wallet', 'cái ví', { fr: 'Mon portefeuille est dans mon sac.', en: 'My wallet is in my bag.', vi: 'Ví của tôi ở trong túi.' }),
  n('v-parapluie', 'parapluie', 'm', 'le', 'parapluies', 'pa.ʁa.plɥi', 'umbrella', 'cái ô, dù', { fr: 'Il pleut ! Tu as un parapluie ?', en: 'It’s raining! Do you have an umbrella?', vi: 'Trời mưa! Bạn có ô không?' }),
  n('v-carte', 'carte', 'f', 'la', 'cartes', 'kaʁt', 'card; map; menu', 'thẻ; bản đồ; thực đơn', { fr: 'J’ai une carte d’étudiant.', en: 'I have a student card.', vi: 'Tôi có thẻ sinh viên.' }),
];

const day = {
  ...meta(3, 4, 'a1', L('Irregular plurals and describing your things', 'Số nhiều bất quy tắc và miêu tả đồ đạc')),
  prerequisites: ['fr-a1-w03-d03'],
  outcomes: [
    { id: 'o-irreg', ...L('Form irregular plurals: -eau, -eu, -al, and nouns ending in -s, -x, -z.', 'Tạo số nhiều bất quy tắc: -eau, -eu, -al, và danh từ đuôi -s, -x, -z.') },
    { id: 'o-describe', ...L('Write a short description of your things or your room.', 'Viết đoạn miêu tả ngắn về đồ đạc hoặc phòng của bạn.') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w03d04-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 6, 60: 8 }, outcomes: ['o-irreg'],
      title: L('New words: personal things', 'Từ mới: đồ dùng cá nhân'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w03d04-v-match', 'vocabulary', 'objects', L('Match each word with its meaning.', 'Nối mỗi từ với nghĩa của nó.'),
          [['le portefeuille', L('the wallet', 'cái ví')], ['les lunettes', L('the glasses', 'kính')], ['le parapluie', L('the umbrella', 'cái ô')],
           ['le cadeau', L('the present', 'món quà')], ['le journal', L('the newspaper', 'tờ báo')], ['la carte', L('the card', 'cái thẻ')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
      ],
    },
    {
      id: 'w03d04-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 12, 60: 15 }, outcomes: ['o-irreg'],
      title: L('Grammar: irregular plurals', 'Ngữ pháp: số nhiều bất quy tắc'),
      grammarTopic: { id: 'g-plural-irregular', level: 'a1', title: L('Irregular plurals', 'Số nhiều bất quy tắc') },
      steps: [
        info('w03d04-g-i1', L('Plurals that don’t just add -s', 'Số nhiều không chỉ thêm -s'), [
          { t: 'objective', text: L('By the end of this lesson you can write the plural of most nouns you meet.', 'Cuối bài, bạn có thể viết số nhiều của phần lớn danh từ bạn gặp.') },
          { t: 'table', head: [L('Singular ends in', 'Số ít kết thúc bằng'), L('Plural', 'Số nhiều'), L('Examples', 'Ví dụ')], rows: [
            [L('-s, -x, -z', '-s, -x, -z'), L('no change', 'không đổi'), 'un prix → des prix, un nez → des nez'],
            [L('-eau', '-eau'), L('add -x', 'thêm -x'), 'un bureau → des bureaux, un cadeau → des cadeaux'],
            [L('-eu', '-eu'), L('add -x', 'thêm -x'), 'un jeu → des jeux, un cheveu → des cheveux'],
            [L('-al', '-al'), L('-aux', '-aux'), 'un journal → des journaux, un animal → des animaux']] },
          { t: 'tip', text: L('-al → -aux changes the sound: [al] → [o]. You can hear this plural. (A few words just add -s: des festivals, des pneus.)', '-al → -aux làm đổi âm: [al] → [o]. Số nhiều này nghe được. (Một vài từ chỉ thêm -s: des festivals, des pneus.)') },
          { t: 'p', text: L('A few words exist only in the plural: les lunettes (glasses), les gens (people), les vacances (holidays).', 'Một số từ chỉ có số nhiều: les lunettes (kính), les gens (mọi người), les vacances (kỳ nghỉ).') },
          { t: 'mistakes', rows: [
            ['des journals', 'des journaux', L('-al → -aux.', '-al → -aux.')],
            ['des cadeaus', 'des cadeaux', L('-eau → -eaux.', '-eau → -eaux.')],
            ['des prixs', 'des prix', L('No change after -x.', 'Không đổi khi đã có -x.')],
            ['une lunette (for glasses)', 'des lunettes', L('Glasses are always plural.', 'Kính luôn ở số nhiều.')]] },
        ]),
        text('w03d04-g-e1', 'grammar', 'plural', L('Plural: un animal → des ___', 'Số nhiều: un animal → des ___'), ['animaux'], L('-al → -aux.', '-al → -aux.'), { frame: 'des ___' }),
        text('w03d04-g-e2', 'grammar', 'plural', L('Plural: un jeu → des ___', 'Số nhiều: un jeu → des ___'), ['jeux'], L('-eu → -eux.', '-eu → -eux.'), { frame: 'des ___' }),
        text('w03d04-g-e3', 'grammar', 'plural', L('Plural: un cadeau → des ___', 'Số nhiều: un cadeau → des ___'), ['cadeaux'], L('-eau → -eaux.', '-eau → -eaux.'), { frame: 'des ___' }),
        text('w03d04-g-e4', 'grammar', 'plural', L('Plural: un prix → des ___', 'Số nhiều: un prix → des ___'), ['prix'], L('Already ends in -x: no change.', 'Đã có -x: không đổi.'), { frame: 'des ___' }),
        text('w03d04-g-e5', 'grammar', 'plural', L('Plural: un journal → des ___', 'Số nhiều: un journal → des ___'), ['journaux'], L('-al → -aux.', '-al → -aux.'), { frame: 'des ___' }),
        mcq('w03d04-g-e6', 'grammar', 'plural', L('Which plural is correct?', 'Số nhiều nào đúng?'), ['des bureaux', 'des bureaus', 'des bureauxs'], 0, L('des bureaux.', 'des bureaux.')),
        mcq('w03d04-g-e7', 'grammar', 'plural', L('How do you say “my glasses” (one pair)?', '“Kính của tôi” (một cặp) nói thế nào?'), ['mes lunettes', 'ma lunette'], 0, L('Always plural: mes lunettes.', 'Luôn số nhiều: mes lunettes.')),
        mcq('w03d04-g-e8', 'listening', 'plural', L('Listen. Singular or plural?', 'Nghe. Số ít hay số nhiều?'), ['singular', 'plural'], 1, L('[ʒuʁno]: des journaux — the -aux plural can be heard.', '[ʒuʁno]: des journaux — số nhiều -aux nghe được.'), { audio: 'des journaux', optionsVi: ['số ít', 'số nhiều'] }),
      ],
    },
    {
      id: 'w03d04-read', type: 'reading', skill: 'reading', minutes: { 45: 6, 60: 8 }, outcomes: ['o-describe'],
      title: L('Reading: a model email', 'Đọc: một email mẫu'),
      steps: [
        { id: 'w03d04-r-text', kind: 'reading', heading: L('Un e-mail de Linh', 'Un e-mail de Linh'), words: 72, origin: 'original',
          paras: [
            'Salut Chloé !',
            'Tout va bien à Lyon ! Mon studio est petit, mais il est {{lumineux|a-lumineux}}. Il y a un lit, un bureau, deux chaises et des étagères pour mes livres.',
            'Dans mon sac, j’ai toujours mon ordinateur, mes lunettes et un parapluie : il pleut souvent ici !',
            'Merci pour les cadeaux. Les jeux sont super. {{Bisous|a-bisous}},',
            'Linh'],
          annotations: {
            'a-lumineux': { fr: 'lumineux / lumineuse', en: 'bright, full of light', vi: 'sáng sủa, nhiều ánh sáng', note: null },
            'a-bisous': { fr: 'Bisous', en: 'Love, … (informal ending, literally “kisses”)', vi: 'Thương… (lời kết thân mật, nghĩa đen là “hôn”)', note: L('Only for friends and family. With a teacher, end with Cordialement.', 'Chỉ dùng với bạn bè và gia đình. Với giáo viên, kết thúc bằng Cordialement.') } } },
        mcq('w03d04-r-q1', 'reading', 'home', L('How is Linh’s studio?', 'Căn hộ của Linh thế nào?'), ['Big and dark', 'Big and bright', 'Small but bright'], 2, L('petit, mais il est lumineux.', 'petit, mais il est lumineux.'), { optionsVi: ['Rộng và tối', 'Rộng và sáng', 'Nhỏ nhưng sáng'] }),
        mcq('w03d04-r-q2', 'reading', 'objects', L('Why does Linh always carry an umbrella?', 'Tại sao Linh luôn mang ô?'), ['It rains often in Lyon', 'It’s a present', 'For the sun'], 0, L('il pleut souvent ici.', 'il pleut souvent ici.'), { optionsVi: ['Ở Lyon trời hay mưa', 'Đó là một món quà', 'Để che nắng'] }),
        mcq('w03d04-r-q3', 'reading', 'plural', L('Find the irregular plural in the email.', 'Tìm số nhiều bất quy tắc trong email.'), ['les étagères', 'mes livres', 'les cadeaux'], 2, L('cadeau → cadeaux (-eau → -eaux). Les jeux is another.', 'cadeau → cadeaux (-eau → -eaux). Les jeux cũng là một ví dụ.')),
      ],
    },
    {
      id: 'w03d04-write', type: 'production', skill: 'writing', minutes: { 45: 15, 60: 20 }, outcomes: ['o-describe'],
      title: L('Writing: describe your room and your bag', 'Viết: miêu tả phòng và túi của bạn'),
      steps: [
        info('w03d04-w-plan', L('Plan your email', 'Lên ý cho email'), [
          { t: 'table', head: [L('Part', 'Phần'), L('Useful French', 'Tiếng Pháp hữu ích')], rows: [
            [L('Greeting', 'Lời chào'), 'Salut Léa ! / Coucou !'], [L('Your room', 'Phòng của bạn'), 'Ma chambre est petite / grande. Il y a un lit, un bureau et des…'],
            [L('Your bag', 'Túi của bạn'), 'Dans mon sac, j’ai…'], [L('Ending', 'Kết thúc'), 'À bientôt ! / Bisous,']] },
          { t: 'tip', text: L('Check every noun: article, gender, and plural spelling (-s, -x, -aux).', 'Kiểm tra mọi danh từ: mạo từ, giống, và cách viết số nhiều (-s, -x, -aux).') },
        ]),
        { id: 'w03d04-w1', kind: 'write', skill: 'writing',
          prompt: L('Write an email of about 50 words to a friend: describe your room and what is in your bag. Use at least one irregular plural.', 'Viết một email khoảng 50 từ cho một người bạn: miêu tả phòng của bạn và những gì trong túi. Dùng ít nhất một danh từ số nhiều bất quy tắc.'),
          model: 'Salut Léa ! Ma chambre est petite, mais elle est jolie. Il y a un lit, un bureau, une lampe et des livres. Dans mon sac, j’ai mon portefeuille, mes lunettes, des stylos et deux jeux vidéo pour toi ! À bientôt, Minh',
          hints: [
            { re: '\\b(salut|bonjour|coucou)\\b', label: L('Greeting found.', 'Đã có lời chào.'), miss: L('Start with a greeting.', 'Bắt đầu bằng lời chào.') },
            { re: 'il y a', label: L('il y a found.', 'Đã có il y a.'), miss: L('Describe the room with il y a.', 'Miêu tả phòng với il y a.') },
            { re: "(dans mon sac|j['’]ai)", label: L('Your things listed.', 'Đã liệt kê đồ đạc.'), miss: L('Say what you have: Dans mon sac, j’ai…', 'Nói bạn có gì: Dans mon sac, j’ai…') },
            { re: '[a-zé]+(aux|eaux|eux)\\b|\\blunettes\\b|\\bprix\\b', label: L('Irregular plural found.', 'Đã có số nhiều bất quy tắc.'), miss: L('Add an irregular plural: jeux, cadeaux, journaux, lunettes…', 'Thêm một số nhiều bất quy tắc: jeux, cadeaux, journaux, lunettes…') }],
          checklist: [L('Each noun has an article that matches its gender.', 'Mỗi danh từ có mạo từ hợp giống.'), L('Plurals: -s, -x or -aux.', 'Số nhiều: -s, -x hoặc -aux.'), L('Greeting and ending fit a friend (informal).', 'Lời chào và lời kết hợp với bạn bè (thân mật).')] },
      ],
    },
    {
      id: 'w03d04-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 6, 60: 9 }, outcomes: ['o-irreg'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        match('w03d04-c1', 'grammar', 'plural', L('Match each singular with its plural.', 'Nối mỗi danh từ số ít với số nhiều của nó.'),
          [['un animal', L('des animaux', 'des animaux')], ['un jeu', L('des jeux', 'des jeux')], ['un prix', L('des prix', 'des prix')], ['un bureau', L('des bureaux', 'des bureaux')], ['une table', L('des tables', 'des tables')]],
          L('-al → -aux; -eu, -eau → +x; -x no change; most nouns +s.', '-al → -aux; -eu, -eau → +x; -x không đổi; phần lớn danh từ +s.')),
        mcq('w03d04-c2', 'grammar', 'cest-cesont', L('Review from day 3: … des cadeaux pour toi.', 'Ôn ngày 3: … des cadeaux pour toi.'), ['C’est', 'Ce sont'], 1, L('Plural: ce sont.', 'Số nhiều: ce sont.')),
        dictation('w03d04-c3', 'Où sont mes lunettes ?', L('sont (plural verb) because lunettes is plural.', 'sont (động từ số nhiều) vì lunettes là số nhiều.')),
      ],
    },
  ],
};

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-11-29', by: 'Claude (AI acting as French teacher) + automated QA', notes: 'Realism: the model email was from Linh to her Vietnamese mother in French; now to her friend Chloé, ending with Bisous and a register note; rebalanced answers (86% → 43%).' };

require('./_culture')(day);
module.exports = day;
