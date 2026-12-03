// Week 31 · Day 5 — Speaking: reassuring, wishing well; Mothers’ Day preparations. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-bouquet', fr: 'bouquet', pos: 'noun', gender: 'm', article: 'le', plural: 'bouquets', ipa: 'bu.kɛ', en: 'bouquet', vi: 'bó hoa',
    ex: { fr: 'Un bouquet pour la fête des Mères, s’il vous plaît !', en: 'A bouquet for Mothers’ Day, please!', vi: 'Một bó hoa cho ngày của Mẹ, xin vui lòng!' }, note: null },
  { id: 'v-maman', fr: 'maman', pos: 'noun', gender: 'f', article: 'la', plural: 'mamans', ipa: 'ma.mɑ̃', en: 'mum', vi: 'mẹ (thân mật)',
    ex: { fr: 'Bonne fête, maman !', en: 'Happy Mothers’ Day, mum!', vi: 'Chúc mừng ngày của Mẹ, mẹ ơi!' }, note: L('The warm word for mère; its twin is papa.', 'Từ thân mật của mère; anh em sinh đôi của nó là papa.') },
  { id: 'v-gater', fr: 'gâter', pos: 'verb', ipa: 'ɡɑ.te', en: 'to spoil (someone)', vi: 'chiều chuộng',
    ex: { fr: 'Dimanche, on gâte les mamans !', en: 'On Sunday, we spoil the mums!', vi: 'Chủ nhật, chúng ta chiều các bà mẹ!' }, note: null },
  { id: 'v-fete-des-meres', fr: 'la fête des Mères', pos: 'phrase', ipa: 'la fɛt de mɛʁ', en: 'Mothers’ Day', vi: 'ngày của Mẹ',
    ex: { fr: 'En France, la fête des Mères est fin mai ou début juin.', en: 'In France, Mothers’ Day is in late May or early June.', vi: 'Ở Pháp, ngày của Mẹ vào cuối tháng năm hoặc đầu tháng sáu.' }, note: L('This year in the story: Sunday 30 May.', 'Năm nay trong câu chuyện: chủ nhật 30 tháng năm.') },
];

const day = {
  ...meta(31, 5, 'b1', L('Don’t worry, I want you to rest: caring out loud', 'Đừng lo, mình muốn bạn nghỉ ngơi: quan tâm thành lời')),
  prerequisites: ['fr-b1-w31-d04'],
  outcomes: [
    { id: 'o-reassure', ...L('Reassure someone: ne t’inquiète pas, n’aie pas peur, il faut que tu respires.', 'Trấn an ai đó: ne t’inquiète pas, n’aie pas peur, il faut que tu respires.') },
    { id: 'o-care-wishes', ...L('Express care and wishes aloud: je veux que tu te reposes; je suis content que tu sois là.', 'Bày tỏ sự quan tâm và mong muốn thành lời: je veux que tu te reposes; je suis content que tu sois là.') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w31d05-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 5, 60: 7 }, outcomes: ['o-care-wishes'],
      title: L('New words: Sunday is for mums', 'Từ mới: chủ nhật dành cho mẹ'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w31d05-v-match', 'vocabulary', 'traditions', L('Match each word with its meaning.', 'Nối mỗi từ với nghĩa của nó.'),
          [['le bouquet', L('the bouquet', 'bó hoa')], ['maman', L('mum', 'mẹ')], ['gâter', L('to spoil', 'chiều chuộng')], ['la fête des Mères', L('Mothers’ Day', 'ngày của Mẹ')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w31d05-v-e1', 'vocabulary', 'traditions', L('Dimanche 30 mai, en France, on…', 'Chủ nhật 30 tháng năm, ở Pháp, người ta…'), ['vend du muguet', 'gâte les mamans', 'fête la victoire'], 1, L('la fête des Mères — flowers, calls, and cake.', 'ngày của Mẹ — hoa, những cuộc gọi, và bánh ngọt.')),
      ],
    },
    {
      id: 'w31d05-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 8, 60: 11 }, outcomes: ['o-reassure'],
      title: L('Grammar: the caring toolbox', 'Ngữ pháp: hộp công cụ quan tâm'),
      grammarTopic: { id: 'g-caring-toolbox', level: 'b1', title: L('Reassuring and caring: imperatives and subjunctives together', 'Trấn an và quan tâm: mệnh lệnh và subjonctif cùng nhau') },
      steps: [
        info('w31d05-g-i1', L('Four caring moves', 'Bốn nước đi quan tâm'), [
          { t: 'table', head: [L('Move', 'Nước đi'), L('Say', 'Hãy nói')], rows: [
            [L('calm the fear', 'xoa dịu nỗi sợ'), 'Ne t’inquiète pas. · N’aie pas peur. · Respire profondément.'],
            [L('give the necessity', 'nêu điều cần làm'), 'Il faut que tu dormes. · Il faut que tu manges quelque chose.'],
            [L('say the wish', 'nói mong muốn'), 'Je veux que tu te reposes. · J’aimerais que tu souries.'],
            [L('say the feeling', 'nói cảm xúc'), 'Je suis content(e) que tu sois là. · On est fiers de toi !']] },
          { t: 'tip', text: L('N’aie pas peur uses the imperative of avoir (aie — it borrows the subjunctive form). Two gifts in one: learn it as a block.', 'N’aie pas peur dùng mệnh lệnh của avoir (aie — mượn dạng subjonctif). Hai món quà trong một: học nguyên khối.') },
        ]),
        mcq('w31d05-g-e1', 'grammar', 'emotions', L('Ton ami tremble avant l’oral. Tu dis :', 'Bạn của bạn run trước bài thi nói. Bạn nói:'), ['Dépêche-toi !', 'C’est de la part de qui ?', 'N’aie pas peur, respire.'], 2, L('Calm first.', 'Xoa dịu trước.')),
        text('w31d05-g-e2', 'grammar', 'subjonctif', L('Complete with se reposer: Je veux que tu te ___ ce week-end.', 'Hoàn thành với se reposer: Je veux que tu te ___ cuối tuần này.'), ['reposes'], L('que tu te reposes — a reflexive in the subjunctive.', 'que tu te reposes — phản thân ở subjonctif.'), { frame: 'Je veux que tu te ___ ce week-end.' }),
        mcq('w31d05-g-e3', 'grammar', 'subjonctif', L('Il faut que maman … un vrai dimanche sans cuisine ! (avoir)', 'Il faut que maman … một chủ nhật đúng nghĩa không bếp núc! (avoir)'), ['a', 'ait', 'aura'], 1, L('avoir → qu’elle ait.', 'avoir → qu’elle ait.')),
        mcq('w31d05-g-e4', 'grammar', 'emotions', L('Pour dire ta joie :', 'Để nói niềm vui của bạn:'), ['Il faut que tu partes.', 'Je suis content que tu sois là.', 'Je veux que tu travailles plus.'], 1, L('The feeling move.', 'Nước đi cảm xúc.')),
      ],
    },
    {
      id: 'w31d05-pron', type: 'pronunciation', skill: 'pronunciation', minutes: { 45: 7, 60: 9 }, outcomes: ['o-reassure'],
      title: L('Pronunciation: the voice that calms', 'Phát âm: giọng nói biết xoa dịu'),
      steps: [
        info('w31d05-p-i1', L('Low, slow, warm', 'Trầm, chậm, ấm'), [
          { t: 'p', text: L('Reassurance has its own music: low and slow, like week 26’s mystery voice — but warm. Say the ladder, softer each time: Ne t’inquiète pas. · N’aie pas peur. · Je suis là. · Respire… voilà. The [ɛ] of n’aie [nɛ] is short and gentle.', 'Lời trấn an có âm nhạc riêng: trầm và chậm, như giọng bí ẩn của tuần 26 — nhưng ấm. Đọc chuỗi, mỗi lần dịu hơn: Ne t’inquiète pas. · N’aie pas peur. · Je suis là. · Respire… voilà. Âm [ɛ] của n’aie [nɛ] ngắn và nhẹ.') },
        ]),
        mcq('w31d05-p-e1', 'pronunciation', 'emotions', L('Listen. What is the speaker doing?', 'Nghe. Người nói đang làm gì?'), ['Reassuring someone', 'Giving an order angrily', 'Asking a question'], 0, L('Low, slow, warm: reassurance.', 'Trầm, chậm, ấm: trấn an.'), { audio: 'Ne t’inquiète pas… respire… je suis là.', optionsVi: ['Trấn an ai đó', 'Ra lệnh giận dữ', 'Đặt câu hỏi'] }),
        mcq('w31d05-p-e2', 'pronunciation', 'subjonctif', L('Listen. aies and es both sound [ɛ] — which form is it here?', 'Nghe. aies và es đều đọc là [ɛ] — ở đây là dạng nào?'), ['que tu aies', 'que tu es'], 0, L('Same sound [ɛ]: the ear cannot decide, the grammar can — il faut que + subjunctive, and avoir confiance: que tu aies.', 'Cùng một âm [ɛ]: tai không phân biệt được, ngữ pháp thì được — il faut que + giả định, và avoir confiance: que tu aies.'), { audio: 'Il faut que tu aies confiance en toi.' }),
        mcq('w31d05-p-e3', 'pronunciation', 'emotions', L('Listen. Is the wish for the speaker or for someone else?', 'Nghe. Mong muốn dành cho người nói hay người khác?'), ['For someone else — que tu te reposes', 'For the speaker — se reposer'], 0, L('que tu…: the wish crosses to another person.', 'que tu…: mong muốn hướng sang người khác.'), { audio: 'Dimanche, je veux que tu te reposes vraiment.', optionsVi: ['Cho người khác — que tu te reposes', 'Cho người nói — se reposer'] }),
        dictation('w31d05-p-dict1', 'N’aie pas peur : je suis là, et je veux que tu respires.', L('The caring voice, written down.', 'Giọng nói quan tâm, viết ra giấy.')),
      ],
    },
    {
      id: 'w31d05-speak', type: 'speaking', skill: 'speaking', minutes: { 45: 19, 60: 25 }, outcomes: ['o-reassure', 'o-care-wishes'],
      title: L('Speaking: flowers near and far', 'Nói: những bó hoa gần và xa'),
      steps: [
        { id: 'w31d05-l-d1', kind: 'dialogue', heading: L('Vendredi, chez la fleuriste', 'Thứ sáu, ở tiệm hoa'), context: L('Friday 28 May. The muguet florist again — this time for Sunday’s bouquets, near and far.', 'Thứ sáu, ngày 28 tháng năm. Lại là tiệm hoa hồi tháng năm — lần này cho những bó hoa của chủ nhật, gần và xa.'), lines: [
          { sp: 'Chloé', fr: 'Un bouquet pour dimanche, s’il vous plaît — c’est pour ma mère, elle habite à côté. Elle adore les fleurs jaunes !', en: 'A bouquet for Sunday, please — it’s for my mother, she lives nearby. She loves yellow flowers!', vi: 'Một bó hoa cho chủ nhật ạ — tặng mẹ tôi, mẹ sống ngay gần đây. Mẹ mê hoa vàng!' },
          { sp: 'La fleuriste', fr: 'Très bon choix. Et pour vous, mademoiselle ?', en: 'Very good choice. And for you, miss?', vi: 'Lựa chọn rất hay. Còn cô?' },
          { sp: 'Linh', fr: 'Moi, ma maman est à Hanoï… Un bouquet ne peut pas voyager si loin.', en: 'Me, my mum is in Hanoi… A bouquet cannot travel that far.', vi: 'Tôi thì mẹ ở Hà Nội… Một bó hoa không thể đi xa đến thế.' },
          { sp: 'La fleuriste', fr: 'Alors faites comme beaucoup de mes clients : une seule fleur, une photo, et un appel. La fleur reste chez vous, mais le message voyage, lui.', en: 'Then do what many of my customers do: a single flower, a photo, and a call. The flower stays with you, but the message travels.', vi: 'Vậy hãy làm như nhiều khách của tôi: một bông hoa, một tấm ảnh, và một cuộc gọi. Bông hoa ở lại với cô, nhưng lời nhắn thì du hành.' },
          { sp: 'Linh', fr: 'Une rose jaune, alors — maman adore le jaune aussi. Dimanche, il faut que je l’appelle tôt : avec les cinq heures de différence, le matin ici, c’est déjà l’après-midi là-bas.', en: 'A yellow rose, then — mum loves yellow too. On Sunday I must call her early: with the five-hour difference, morning here is already afternoon over there.', vi: 'Vậy một bông hồng vàng — mẹ tôi cũng mê màu vàng. Chủ nhật tôi phải gọi sớm: lệch năm tiếng, sáng ở đây đã là chiều bên đó.' },
          { sp: 'Chloé', fr: 'Et il faut que tu lui dises une chose importante : « Maman, je veux que tu te reposes dimanche. » Les mamans n’écoutent jamais — mais elles sont contentes qu’on le dise !', en: 'And you must tell her one important thing: “Mum, I want you to rest on Sunday.” Mums never listen — but they are glad we say it!', vi: 'Và cậu phải nói với mẹ một điều quan trọng: « Mẹ, con muốn mẹ nghỉ ngơi chủ nhật. » Các bà mẹ chẳng bao giờ nghe — nhưng họ vui vì ta nói ra!' }],
          glossary: [['la rose', L('the rose', 'bông hồng')], ['la différence', L('the difference (here: time difference)', 'sự chênh lệch (ở đây: lệch múi giờ)')]] },
        mcq('w31d05-l-q1', 'listening', 'traditions', L('Who gets Chloé’s bouquet?', 'Bó hoa của Chloé dành cho ai?'), ['Mme Dubois', 'Her father in Paris', 'Her mother, who lives nearby'], 2, L('ma mère, elle habite à côté — her week-5 canon.', 'mẹ cô ấy, sống ngay gần — đúng hồ sơ tuần 5.'), { optionsVi: ['Cô Dubois', 'Bố cô ấy ở Paris', 'Mẹ cô ấy, sống gần đó'] }),
        mcq('w31d05-l-q2', 'listening', 'traditions', L('What is the florist’s idea for faraway mums?', 'Ý tưởng của cô bán hoa cho những người mẹ ở xa?'), ['A plane ticket', 'A single flower, a photo, and a call', 'Nothing'], 1, L('la fleur reste, le message voyage.', 'bông hoa ở lại, lời nhắn du hành.'), { optionsVi: ['Một vé máy bay', 'Một bông hoa, một tấm ảnh, và một cuộc gọi', 'Không gì cả'] }),
        mcq('w31d05-l-q3', 'listening', 'subjonctif', L('Why must Linh call early on Sunday?', 'Vì sao Linh phải gọi sớm vào chủ nhật?'), ['The five-hour time difference with Hanoi', 'The shop closes', 'Her mother works'], 0, L('le matin ici, c’est déjà l’après-midi là-bas (summer time: +5, as in week 24).', 'sáng ở đây đã là chiều bên đó (giờ mùa hè: +5, như tuần 24).'), { optionsVi: ['Lệch năm tiếng với Hà Nội', 'Cửa hàng đóng cửa', 'Mẹ cô ấy đi làm'] }),
        { id: 'w31d05-s1', kind: 'speak', skill: 'speaking',
          prompt: L('Rehearse your Sunday call aloud: the wish (bonne fête !), a feeling (je suis content/e que…), a caring order (je veux que tu te reposes), and one piece of news.', 'Tập to cuộc gọi chủ nhật: lời chúc (bonne fête!), một cảm xúc (je suis content/e que…), một mệnh lệnh quan tâm (je veux que tu te reposes), và một tin mới.'),
          question: 'Allô ? Oh, c’est toi !', reference: 'Bonne fête, maman ! Je suis si contente que tu sois à la maison — je voulais entendre ta voix. Écoute : aujourd’hui, je veux que tu te reposes, et que papa fasse la cuisine ! Moi ? Tout va bien. Samedi prochain, j’ai une grande nouvelle à te raconter… non, tu attendras dimanche !' },
        { id: 'w31d05-s2', kind: 'speak', skill: 'speaking',
          prompt: L('Reassure a nervous friend before results day: calm (ne t’inquiète pas), necessity (il faut que), feeling (je suis sûr/e que + indicative!).', 'Trấn an một người bạn bồn chồn trước ngày kết quả: xoa dịu (ne t’inquiète pas), điều cần làm (il faut que), cảm xúc (je suis sûr/e que + trần thuật!).'),
          question: 'Et si mon histoire est la plus mauvaise des quarante-deux ?', reference: 'Ne t’inquiète pas — et n’aie pas peur des quarante et une autres ! Il faut que tu dormes bien vendredi, et que tu viennes au café avec nous. Gagnante ou pas, je suis sûr que ton histoire a déjà réussi : elle t’a fait écrire en français !' },
        { id: 'w31d05-s3', kind: 'speak', skill: 'speaking',
          prompt: L('At the florist’s: order a bouquet for Sunday, say who it is for and what she loves, ask for advice politely.', 'Ở tiệm hoa: đặt một bó cho chủ nhật, nói tặng ai và bà ấy thích gì, hỏi xin lời khuyên lịch sự.'),
          question: 'Bonjour ! Qu’est-ce qu’il vous faut ?', reference: 'Bonjour ! Je voudrais un bouquet pour dimanche — c’est la fête des Mères. C’est pour ma grand-mère : elle adore les fleurs douces, pas trop grandes. Qu’est-ce que vous me conseillez ? … Parfait, je le prends. Et une petite carte, s’il vous plaît !' },
        { id: 'w31d05-s4', kind: 'speak', skill: 'speaking', optional45: true,
          prompt: L('The group round: say one wish for each friend before June — je veux que + a different star verb each time.', 'Vòng của nhóm: nói một mong muốn cho mỗi người bạn trước tháng sáu — je veux que + mỗi lần một động từ ngôi sao khác.'),
          question: 'Un vœu pour chaque ami — vas-y !', reference: 'Je veux que Yuki soit fière de son histoire. Je veux que Minh fasse ses seize fiches — et qu’il dorme ! Je veux qu’Omar vienne à Grenoble avec ses gâteaux. Et je veux que nous ayons un très bel été, tous ensemble.' },
      ],
    },
    {
      id: 'w31d05-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 6, 60: 8 }, outcomes: ['o-care-wishes'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        mcq('w31d05-c1', 'vocabulary', 'traditions', L('Pour la fête des Mères, Chloé achète un…', 'Cho ngày của Mẹ, Chloé mua một…'), ['dossier', 'brin de muguet', 'bouquet'], 2, L('un bouquet de fleurs jaunes.', 'một bó hoa vàng.')),
        text('w31d05-c2', 'grammar', 'subjonctif', L('Complete with se reposer: « Maman, je veux que tu te ___ dimanche ! »', 'Hoàn thành với se reposer: « Mẹ, con muốn mẹ ___ chủ nhật! »'), ['reposes'], L('que tu te reposes.', 'que tu te reposes.'), { frame: '« Maman, je veux que tu te ___ dimanche ! »' }),
        mcq('w31d05-c3', 'grammar', 'reported-speech', L('Review from week 30: Chloé dit à Linh … appeler sa mère tôt.', 'Ôn tuần 30: Chloé bảo Linh … gọi mẹ sớm.'), ['qu’', 'd’', 'si'], 1, L('An advice-order → dire de + infinitive.', 'Một lời khuyên-mệnh lệnh → dire de + nguyên mẫu.')),
      ],
    },
  ],
};

day.provenance.created = '2026-12-01';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-12-01', by: 'Claude (AI acting as French teacher) + automated QA', notes: "Chloé returns after ten weeks, consistent with her file (mother nearby, loves flowers — now yellow ones, a new harmless fact); the Hanoi time difference (+5 in summer) matches week 24's check. The florist's single-flower-photo-call idea keeps the story offline. Answers rebalanced from 83%." };

require('./_culture')(day);
module.exports = day;
