// Week 14 · Day 1 — The passé composé with être: verbs of movement; agreement with the subject. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-partir', fr: 'partir', pos: 'verb', ipa: 'paʁ.tiʁ', en: 'to leave, to go away', vi: 'đi, rời đi, khởi hành',
    conj: L('je pars, tu pars, il/elle/on part, nous partons, vous partez, ils/elles partent — passé composé: je suis parti(e)', 'je pars, tu pars, il/elle/on part, nous partons, vous partez, ils/elles partent — passé composé: je suis parti(e)'),
    ex: { fr: 'Le train part à 9 h 15.', en: 'The train leaves at 9:15.', vi: 'Tàu khởi hành lúc 9 giờ 15.' }, note: L('partir de Lyon = to leave Lyon; partir pour Grenoble = to leave for Grenoble.', 'partir de Lyon = rời Lyon; partir pour Grenoble = lên đường đi Grenoble.') },
  { id: 'v-sortir', fr: 'sortir', pos: 'verb', ipa: 'sɔʁ.tiʁ', en: 'to go out, to come out', vi: 'ra ngoài, đi chơi',
    conj: L('je sors, tu sors, il/elle/on sort, nous sortons, vous sortez, ils/elles sortent — passé composé: je suis sorti(e)', 'je sors, tu sors, il/elle/on sort, nous sortons, vous sortez, ils/elles sortent — passé composé: je suis sorti(e)'),
    ex: { fr: 'Samedi soir, je suis sorti avec Hugo.', en: 'On Saturday evening I went out with Hugo.', vi: 'Tối thứ bảy, tôi đã đi chơi với Hugo.' }, note: L('The opposite of entrer (week 11). la sortie = the exit (week 12).', 'Ngược với entrer (tuần 11). la sortie = cửa ra (tuần 12).') },
  { id: 'v-monter', fr: 'monter', pos: 'verb', ipa: 'mɔ̃.te', en: 'to go up, to get on (a bus, a train)', vi: 'đi lên, lên (xe, tàu)',
    ex: { fr: 'Nous sommes montés à la Bastille.', en: 'We went up to the Bastille.', vi: 'Chúng tôi đã lên pháo đài Bastille.' }, note: L('monter dans le train = to get on the train.', 'monter dans le train = lên tàu.') },
  { id: 'v-descendre', fr: 'descendre', pos: 'verb', ipa: 'de.sɑ̃dʁ', en: 'to go down, to get off', vi: 'đi xuống, xuống (xe, tàu)',
    conj: L('je descends, tu descends, il/elle/on descend, nous descendons, vous descendez, ils/elles descendent — passé composé: je suis descendu(e)', 'je descends, tu descends, il/elle/on descend, nous descendons, vous descendez, ils/elles descendent — passé composé: je suis descendu(e)'),
    ex: { fr: 'Je descends à la prochaine station.', en: 'I’m getting off at the next stop.', vi: 'Tôi xuống ở trạm tới.' }, note: null },
  { id: 'v-tomber', fr: 'tomber', pos: 'verb', ipa: 'tɔ̃.be', en: 'to fall', vi: 'ngã, rơi',
    ex: { fr: 'Minh est tombé dans l’escalier.', en: 'Minh fell on the stairs.', vi: 'Minh bị ngã ở cầu thang.' }, note: L('tomber malade = to fall ill.', 'tomber malade = bị ốm.') },
  { id: 'v-retourner', fr: 'retourner', pos: 'verb', ipa: 'ʁə.tuʁ.ne', en: 'to go back (to a place)', vi: 'quay lại (một nơi)',
    ex: { fr: 'Je vais retourner à Grenoble en mars.', en: 'I’m going to go back to Grenoble in March.', vi: 'Tôi sẽ quay lại Grenoble vào tháng ba.' }, note: L('rentrer (week 6) = to go back home; retourner = to go back to any place.', 'rentrer (tuần 6) = về nhà; retourner = quay lại bất kỳ nơi nào.') },
  { id: 'v-voyage', fr: 'voyage', pos: 'noun', gender: 'm', article: 'le', plural: 'voyages', ipa: 'vwa.jaʒ', en: 'journey, trip', vi: 'chuyến đi',
    ex: { fr: 'Bon voyage !', en: 'Have a good trip!', vi: 'Chúc thượng lộ bình an!' }, note: L('The verb: voyager (week 4).', 'Động từ: voyager (tuần 4).') },
  { id: 'v-escalier', fr: 'escalier', pos: 'noun', gender: 'm', article: 'l’', plural: 'escaliers', ipa: 'ɛs.ka.lje', en: 'stairs, staircase', vi: 'cầu thang',
    ex: { fr: 'Prenez l’escalier à droite.', en: 'Take the stairs on the right.', vi: 'Hãy đi cầu thang bên phải.' }, note: L('Singular in French: l’escalier = the stairs.', 'Số ít trong tiếng Pháp: l’escalier = cầu thang.') },
];

const day = {
  ...meta(14, 1, 'a2', L('Where did you go? The passé composé with être', 'Bạn đã đi đâu? Thì passé composé với être')),
  prerequisites: ['fr-a2-w13-d06'],
  outcomes: [
    { id: 'o-pc-etre', ...L('Use the passé composé with être for verbs of movement (aller, venir, partir, arriver, rester…).', 'Dùng passé composé với être cho các động từ chỉ sự di chuyển (aller, venir, partir, arriver, rester…).') },
    { id: 'o-pc-agree', ...L('Make the participle agree with the subject: elle est partie, ils sont arrivés.', 'Cho phân từ hòa hợp với chủ ngữ: elle est partie, ils sont arrivés.') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w14d01-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 6, 60: 8 }, outcomes: ['o-pc-etre'],
      title: L('New words: leaving, going up, falling', 'Từ mới: rời đi, đi lên, ngã'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w14d01-v-match', 'vocabulary', 'movement', L('Match each verb with its meaning.', 'Nối mỗi động từ với nghĩa của nó.'),
          [['partir', L('to leave', 'rời đi')], ['sortir', L('to go out', 'ra ngoài')], ['monter', L('to go up', 'đi lên')],
           ['descendre', L('to go down', 'đi xuống')], ['tomber', L('to fall', 'ngã')], ['retourner', L('to go back', 'quay lại')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w14d01-v-e1', 'vocabulary', 'movement', L('You get off the bus. You…', 'Bạn xuống xe buýt. Bạn…'), ['montez', 'descendez', 'tombez'], 1, L('descendre du bus = to get off the bus; monter = to get on.', 'descendre du bus = xuống xe buýt; monter = lên xe.')),
      ],
    },
    {
      id: 'w14d01-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 15, 60: 19 }, outcomes: ['o-pc-etre', 'o-pc-agree'],
      title: L('Grammar: the passé composé with être', 'Ngữ pháp: thì passé composé với être'),
      grammarTopic: { id: 'g-pc-etre', level: 'a2', title: L('The passé composé with être; agreement with the subject', 'Thì passé composé với être; sự hòa hợp với chủ ngữ') },
      steps: [
        info('w14d01-g-i1', L('Some verbs use être', 'Một số động từ dùng être'), [
          { t: 'objective', text: L('By the end of this lesson you can tell where you went, when you left and when you came back.', 'Cuối bài, bạn có thể kể bạn đã đi đâu, khi nào bạn đi và khi nào bạn về.') },
          { t: 'p', text: L('About fifteen verbs, mostly verbs of movement from one place to another, form the passé composé with être instead of avoir. Learn them in pairs:', 'Khoảng mười lăm động từ, phần lớn chỉ sự di chuyển từ nơi này đến nơi khác, chia passé composé với être thay vì avoir. Hãy học theo cặp:') },
          { t: 'table', head: [L('Pair', 'Cặp'), L('Participles', 'Phân từ')], rows: [
            ['aller / venir', 'allé / venu'], ['arriver / partir', 'arrivé / parti'], ['entrer / sortir', 'entré / sorti'],
            ['monter / descendre', 'monté / descendu'], ['rester / tomber', 'resté / tombé'], ['rentrer / retourner', 'rentré / retourné'],
            [L('naître / mourir (day 3)', 'naître / mourir (ngày 3)'), 'né / mort']] },
          { t: 'p', text: L('With être, the participle agrees with the subject, like an adjective: add -e for a woman, -s for a plural.', 'Với être, phân từ hòa hợp với chủ ngữ, giống như tính từ: thêm -e cho nữ, -s cho số nhiều.') },
          { t: 'table', head: [L('Subject', 'Chủ ngữ'), L('être + participle', 'être + phân từ')], rows: [
            [L('je (a man / a woman)', 'je (nam / nữ)'), 'je suis allé / je suis allée'], [L('tu', 'tu'), 'tu es allé(e)'],
            ['il / elle', 'il est allé / elle est allée'], [L('nous (men or mixed / only women)', 'nous (nam hoặc hỗn hợp / chỉ nữ)'), 'nous sommes allés / nous sommes allées'],
            [L('vous (one person / several)', 'vous (một người / nhiều người)'), 'vous êtes allé(e) / vous êtes allé(e)s'], ['ils / elles', 'ils sont allés / elles sont allées']] },
          { t: 'tip', text: L('A group of men and women is masculine plural: Linh et Bastien sont partis.', 'Một nhóm có cả nam và nữ dùng giống đực số nhiều: Linh et Bastien sont partis.') },
          { t: 'tip', text: L('Good news for listening: the agreement is usually silent. allé, allée, allés, allées all sound [a.le].', 'Tin vui khi nghe: sự hòa hợp thường không đọc ra. allé, allée, allés, allées đều đọc là [a.le].') },
          { t: 'mistakes', rows: [
            ['J’ai allé à Grenoble.', 'Je suis allé(e) à Grenoble.', L('aller uses être.', 'aller dùng être.')],
            ['Elle est parti.', 'Elle est partie.', L('With être: agreement with elle.', 'Với être: hòa hợp với elle.')],
            ['Ils sont arrivé.', 'Ils sont arrivés.', L('Plural subject: -s.', 'Chủ ngữ số nhiều: -s.')]] },
        ]),
        mcq('w14d01-g-e1', 'grammar', 'passe-compose-etre', L('Samedi, je … allé au cinéma.', 'Samedi, je … allé au cinéma.'), ['suis', 'ai', 'est'], 0, L('aller uses être: je suis allé.', 'aller dùng être: je suis allé.')),
        text('w14d01-g-e2', 'grammar', 'passe-compose-etre', L('Complete with partir: Elle ___ à 9 h.', 'Hoàn thành với partir: Elle ___ à 9 h.'), ['est partie'], L('être + parti + e: elle est partie.', 'être + parti + e: elle est partie.'), { frame: 'Elle ___ à 9 h.' }),
        mcq('w14d01-g-e3', 'grammar', 'passe-compose-etre', L('Mes parents sont … hier soir.', 'Mes parents sont … hier soir.'), ['arrivé', 'arrivés', 'arrivées'], 1, L('mes parents = masculine plural: arrivés.', 'mes parents = giống đực số nhiều: arrivés.')),
        text('w14d01-g-e4', 'grammar', 'passe-compose-etre', L('Make it negative: Je suis sorti. → Je ___ sorti.', 'Chuyển sang phủ định: Je suis sorti. → Je ___ sorti.'), ['ne suis pas'], L('ne… pas around être: je ne suis pas sorti.', 'ne… pas bao quanh être: je ne suis pas sorti.'), { frame: 'Je ___ sorti.' }),
        mcq('w14d01-g-e4b', 'grammar', 'passe-compose-etre', L('Nous … mangé, puis nous … partis.', 'Nous … mangé, puis nous … partis.'), ['sommes / avons', 'avons / avons', 'avons / sommes'], 2, L('manger → avoir; partir → être.', 'manger → avoir; partir → être.')),
        text('w14d01-g-e5', 'grammar', 'passe-compose-etre', L('Complete with être: Linh ___ rentrée tard.', 'Hoàn thành với être: Linh ___ rentrée tard.'), ['est'], L('elle est rentrée.', 'elle est rentrée.'), { frame: 'Linh ___ rentrée tard.' }),
        mcq('w14d01-g-e6', 'grammar', 'passe-compose-etre', L('Sofia et Mei sont … au marché.', 'Sofia et Mei sont … au marché.'), ['allés', 'allées', 'allé'], 1, L('Two women: feminine plural, allées.', 'Hai người nữ: giống cái số nhiều, allées.')),
        order('w14d01-g-e7', 'grammar', 'passe-compose-etre', L('Put the words in order: “We stayed in Lyon during the holidays.”', 'Sắp xếp các từ: “Chúng tôi đã ở lại Lyon trong kỳ nghỉ.”'),
          ['Nous', 'sommes', 'restés', 'à', 'Lyon', 'pendant', 'les', 'vacances'], L('Nous sommes restés à Lyon pendant les vacances.', 'Nous sommes restés à Lyon pendant les vacances.'), ['vacances', 'restés', 'Nous', 'les', 'à', 'pendant', 'sommes', 'Lyon'], { alts: [['Pendant', 'les', 'vacances', 'nous', 'sommes', 'restés', 'à', 'Lyon']] }),
        text('w14d01-g-e8', 'grammar', 'passe-compose-etre', L('Translate (the speaker is a woman): “I went to Grenoble on Sunday.”', 'Dịch (người nói là nữ): “Chủ nhật tôi đã đi Grenoble.”'),
          ['Je suis allée à Grenoble dimanche.', 'Dimanche, je suis allée à Grenoble.'], L('Je suis allée (woman: -e).', 'Je suis allée (nữ: -e).')),
      ],
    },
    {
      id: 'w14d01-listen', type: 'listening', skill: 'listening', minutes: { 45: 12, 60: 16 }, outcomes: ['o-pc-etre', 'o-pc-agree'],
      title: L('Listening: a Sunday in Grenoble', 'Nghe: một ngày chủ nhật ở Grenoble'),
      steps: [
        { id: 'w14d01-l-d1', kind: 'dialogue', heading: L('Lundi 18 janvier, en classe', 'Lundi 18 janvier, en classe'), context: L('Mme Dubois asks her students about their weekend.', 'Cô Dubois hỏi học viên về cuối tuần của họ.'), lines: [
          { sp: 'Mme Dubois', fr: 'Linh, vous êtes allée à Grenoble ce week-end, non ?', en: 'Linh, you went to Grenoble this weekend, didn’t you?', vi: 'Linh, cuối tuần này em đã đi Grenoble phải không?' },
          { sp: 'Linh', fr: 'Oui ! Je suis partie dimanche matin avec Bastien, à 9 h 15. Nous sommes arrivés à 10 h 37.', en: 'Yes! I left on Sunday morning with Bastien, at 9:15. We arrived at 10:37.', vi: 'Dạ vâng! Em đi sáng chủ nhật với Bastien, lúc 9 giờ 15. Chúng em đến lúc 10 giờ 37.' },
          { sp: 'Linh', fr: 'Sa grand-mère a fait un phở délicieux ! L’après-midi, nous sommes montés à la Bastille en téléphérique. Nous sommes restés une heure là-haut.', en: 'His grandmother made a delicious phở! In the afternoon we went up to the Bastille by cable car. We stayed up there for an hour.', vi: 'Bà của anh ấy nấu một nồi phở rất ngon! Buổi chiều, chúng em lên pháo đài Bastille bằng cáp treo. Chúng em ở trên đó một tiếng.' },
          { sp: 'Mme Dubois', fr: 'Et vous êtes rentrés quand ?', en: 'And when did you come back?', vi: 'Thế các em về lúc nào?' },
          { sp: 'Linh', fr: 'Le soir, par le train de 18 h 20.', en: 'In the evening, on the 18:20 train.', vi: 'Buổi tối, bằng chuyến tàu 18 giờ 20.' },
          { sp: 'Mme Dubois', fr: 'Super ! Et vous, Minh ?', en: 'Great! And you, Minh?', vi: 'Tuyệt! Còn em, Minh?' },
          { sp: 'Minh', fr: 'Samedi soir, je suis sorti avec Hugo : nous sommes allés au cinéma. Et dimanche… je suis tombé dans l’escalier !', en: 'On Saturday evening I went out with Hugo: we went to the cinema. And on Sunday… I fell on the stairs!', vi: 'Tối thứ bảy, em đi chơi với Hugo: chúng em đi xem phim. Còn chủ nhật… em bị ngã ở cầu thang!' },
          { sp: 'Mme Dubois', fr: 'Oh non ! Ça va ?', en: 'Oh no! Are you OK?', vi: 'Ôi không! Em có sao không?' },
          { sp: 'Minh', fr: 'Oui, ça va, merci. Je ne suis pas allé à l’hôpital !', en: 'Yes, I’m fine, thanks. I didn’t go to hospital!', vi: 'Dạ không sao ạ, cảm ơn cô. Em không phải đi bệnh viện!' }],
          glossary: [['la Bastille (Grenoble)', L('an old fort on a hill above Grenoble', 'một pháo đài cổ trên đồi phía trên Grenoble')], ['le téléphérique', L('the cable car', 'cáp treo')], ['là-haut', L('up there', 'ở trên đó')]] },
        mcq('w14d01-l-q1', 'listening', 'passe-compose-etre', L('When did Linh and Bastien arrive in Grenoble?', 'Linh và Bastien đến Grenoble lúc mấy giờ?'), ['10 h 37', '9 h 15', '18 h 20'], 0, L('Nous sommes arrivés à 10 h 37.', 'Nous sommes arrivés à 10 h 37.')),
        mcq('w14d01-l-q2', 'listening', 'passe-compose-etre', L('How did they go up to the Bastille?', 'Họ lên pháo đài Bastille bằng cách nào?'), ['On foot', 'By bus', 'By cable car'], 2, L('en téléphérique.', 'en téléphérique.'), { optionsVi: ['Đi bộ', 'Bằng xe buýt', 'Bằng cáp treo'] }),
        mcq('w14d01-l-q3', 'listening', 'passe-compose-etre', L('What did Minh do on Saturday evening?', 'Tối thứ bảy Minh đã làm gì?'), ['He went to the cinema with Hugo', 'He stayed at home', 'He went to hospital'], 0, L('je suis sorti avec Hugo : nous sommes allés au cinéma.', 'je suis sorti avec Hugo : nous sommes allés au cinéma.'), { optionsVi: ['Anh ấy đi xem phim với Hugo', 'Anh ấy ở nhà', 'Anh ấy đi bệnh viện'] }),
        mcq('w14d01-l-q4', 'listening', 'passe-compose-etre', L('What happened to Minh on Sunday?', 'Chủ nhật Minh gặp chuyện gì?'), ['He missed his train', 'He fell on the stairs', 'He lost his keys'], 1, L('je suis tombé dans l’escalier.', 'je suis tombé dans l’escalier.'), { optionsVi: ['Anh ấy lỡ tàu', 'Anh ấy bị ngã ở cầu thang', 'Anh ấy mất chìa khóa'] }),
        mcq('w14d01-l-q5', 'listening', 'passe-compose-etre', L('Listen. avoir or être?', 'Nghe. avoir hay être?'), ['avoir', 'être'], 1, L('[ɛ.l‿ɛ.t‿a.le]: elle est allée → être.', '[ɛ.l‿ɛ.t‿a.le]: elle est allée → être.'), { audio: 'Elle est allée à Paris.' }),
        mcq('w14d01-l-q6', 'listening', 'passe-compose-etre', L('Listen. avoir or être?', 'Nghe. avoir hay être?'), ['avoir', 'être'], 0, L('[ɛ.l‿a]: elle a mangé → avoir.', '[ɛ.l‿a]: elle a mangé → avoir.'), { audio: 'Elle a mangé à Paris.' }),
        dictation('w14d01-l-dict1', 'Nous sommes partis à neuf heures.', L('sommes (être) + partis (-s: plural).', 'sommes (être) + partis (-s: số nhiều).'), ['Nous sommes parties à neuf heures.', 'Nous sommes partis à 9 heures.', 'Nous sommes parties à 9 heures.']),
      ],
    },
    {
      id: 'w14d01-produce', type: 'production', skill: 'writing', minutes: { 45: 7, 60: 9 }, outcomes: ['o-pc-etre', 'o-pc-agree'],
      title: L('Writing and speaking: your last outing', 'Viết và nói: lần đi chơi gần nhất'),
      steps: [
        { id: 'w14d01-w1', kind: 'write', skill: 'writing',
          prompt: L('Write 4 sentences about your last day out: where you went, when you left, how long you stayed, when you came back. Check the agreement.', 'Viết 4 câu về lần đi chơi gần nhất: bạn đã đi đâu, đi lúc nào, ở lại bao lâu, về lúc nào. Kiểm tra sự hòa hợp.'),
          model: 'Dimanche, je suis allée au parc de la Tête d’Or avec Léa. Nous sommes parties à 14 h. Nous sommes restées deux heures au parc. Je suis rentrée à 17 h.',
          hints: [{ re: '(?<![a-zà-ÿœ])(suis|es|est|sommes|êtes|sont) (allé|venu|parti|arrivé|sorti|resté|rentré|monté|descendu|tombé|entré|retourné)e?s?(?![a-zà-ÿœ])', label: L('être + a participle.', 'Đã có être + phân từ.'), miss: L('Use être with a verb of movement: je suis allé(e)…', 'Dùng être với động từ chỉ sự di chuyển: je suis allé(e)…') },
            { re: '(?<![a-zà-ÿœ])(parti|partie|partis|parties|rentré|rentrée|rentrés|rentrées)(?![a-zà-ÿœ])', label: L('When you left or came back.', 'Đã có lúc bạn đi hoặc về.'), miss: L('Say when you left or came back: je suis parti(e) à…', 'Nói lúc bạn đi hoặc về: je suis parti(e) à…') }],
          checklist: [L('Verbs of movement: être; others: avoir.', 'Động từ chỉ sự di chuyển: être; các động từ khác: avoir.'), L('With être: -e for a woman, -s for a plural.', 'Với être: -e cho nữ, -s cho số nhiều.')] },
        { id: 'w14d01-s1', kind: 'speak', skill: 'speaking', optional45: true,
          prompt: L('Your teacher asks what you did on Saturday evening. Answer with être verbs.', 'Giáo viên hỏi tối thứ bảy bạn đã làm gì. Trả lời với các động từ dùng être.'),
          question: 'Qu’est-ce que vous avez fait samedi soir ?', reference: 'Je suis sorti avec des amis. Nous sommes allés au restaurant et je suis rentré à minuit.' },
      ],
    },
    {
      id: 'w14d01-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 5, 60: 8 }, outcomes: ['o-pc-etre'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        match('w14d01-c1', 'grammar', 'passe-compose-etre', L('Match each verb with its participle.', 'Nối mỗi động từ với phân từ của nó.'),
          [['aller', L('allé', 'allé')], ['venir', L('venu', 'venu')], ['partir', L('parti', 'parti')], ['descendre', L('descendu', 'descendu')], ['tomber', L('tombé', 'tombé')]],
          L('venir → venu, descendre → descendu (-u); the others follow -er → -é, -ir → -i.', 'venir → venu, descendre → descendu (-u); các động từ khác theo -er → -é, -ir → -i.')),
        mcq('w14d01-c2', 'grammar', 'passe-compose-etre', L('avoir or être? Hier, j’… travaillé.', 'avoir hay être? Hier, j’… travaillé.'), ['ai', 'suis'], 0, L('travailler is not a verb of movement: avoir.', 'travailler không phải động từ chỉ sự di chuyển: avoir.')),
        mcq('w14d01-c3', 'grammar', 'participles', L('Review from week 13: Qu’est-ce que tu as … hier ?', 'Ôn tuần 13: Qu’est-ce que tu as … hier ?'), ['fais', 'faire', 'fait'], 2, L('faire → fait.', 'faire → fait.')),
      ],
    },
  ],
};

day.provenance.created = '2026-11-30';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-11-30', by: 'Claude (AI acting as French teacher) + automated QA', notes: "A speaking reference began with “Oui” although the question was “Qu’est-ce que vous avez fait… ?”; fixed, and the question no longer assumes the learner’s gender. A table cell with English text was not translated; made bilingual. Answers rebalanced. Checked: the être verbs as pairs, agreement (mixed group masculine), negative around être, Grenoble’s Bastille cable car, 18 January 2027 is a Monday." };

require('./_culture')(day);
module.exports = day;
