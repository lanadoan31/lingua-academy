// Week 25 · Day 2 — Listening: agreeing and disagreeing by ear; the radio phone-in « Pour ou contre ». AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-contre', fr: 'contre', pos: 'preposition', ipa: 'kɔ̃tʁ', en: 'against', vi: 'chống lại, phản đối',
    ex: { fr: 'Le débat du soir : pour ou contre le téléphone en classe ?', en: 'Tonight’s debate: for or against phones in class?', vi: 'Tranh luận tối nay: ủng hộ hay phản đối điện thoại trong lớp?' }, note: L('être pour / être contre = to be for / against something.', 'être pour / être contre = ủng hộ / phản đối điều gì.') },
  { id: 'v-absolument', fr: 'absolument', pos: 'adverb', ipa: 'ap.sɔ.ly.mɑ̃', en: 'absolutely', vi: 'tuyệt đối, hoàn toàn',
    ex: { fr: '— Tu es d’accord ? — Absolument !', en: '“Do you agree?” “Absolutely!”', vi: '— Cậu đồng ý chứ? — Hoàn toàn!' }, note: L('You met it in Thu’s email (week 24).', 'Bạn đã gặp từ này trong email của Thu (tuần 24).') },
  { id: 'v-exactement', fr: 'exactement', pos: 'adverb', ipa: 'ɛɡ.zak.tə.mɑ̃', en: 'exactly', vi: 'chính xác',
    ex: { fr: 'Exactement ! C’est ce que je pense aussi.', en: 'Exactly! That’s what I think too.', vi: 'Chính xác! Tớ cũng nghĩ đúng như vậy.' }, note: null },
  { id: 'v-tout-a-fait', fr: 'tout à fait', pos: 'phrase', ipa: 'tu.ta.fɛ', en: 'quite, entirely (strong yes)', vi: 'hoàn toàn (đồng ý mạnh)',
    ex: { fr: '— C’est une bonne idée ? — Tout à fait.', en: '“Is it a good idea?” “Entirely.”', vi: '— Đó là ý hay chứ? — Hoàn toàn.' }, note: L('A polite, strong yes — very common on the radio.', 'Một tiếng “có” mạnh và lịch sự — rất hay nghe trên đài.') },
  { id: 'v-argument', fr: 'argument', pos: 'noun', gender: 'm', article: 'l’', plural: 'arguments', ipa: 'aʁ.ɡy.mɑ̃', en: 'argument (a reason)', vi: 'lập luận, lý lẽ',
    ex: { fr: 'Donne un argument, pas seulement une opinion !', en: 'Give an argument, not just an opinion!', vi: 'Hãy đưa ra lập luận, không chỉ quan điểm!' }, note: L('A reason in a debate — not a dispute.', 'Một lý lẽ trong tranh luận — không phải cãi nhau.') },
  { id: 'v-defendre', fr: 'défendre', pos: 'verb', ipa: 'de.fɑ̃dʁ', en: 'to defend', vi: 'bảo vệ (quan điểm)',
    ex: { fr: 'Sofia défend son point de vue avec de bons arguments.', en: 'Sofia defends her point of view with good arguments.', vi: 'Sofia bảo vệ quan điểm của mình bằng những lập luận tốt.' }, note: L('Like attendre: je défends, nous défendons.', 'Chia như attendre: je défends, nous défendons.') },
  { id: 'v-majorite', fr: 'majorité', pos: 'noun', gender: 'f', article: 'la', plural: 'majorités', ipa: 'ma.ʒɔ.ʁi.te', en: 'majority', vi: 'đa số',
    ex: { fr: 'La majorité des auditeurs est pour.', en: 'The majority of listeners are for it.', vi: 'Đa số thính giả ủng hộ.' }, note: null },
  { id: 'v-voter', fr: 'voter', pos: 'verb', ipa: 'vɔ.te', en: 'to vote', vi: 'bỏ phiếu, bình chọn',
    ex: { fr: 'À la fin, les auditeurs votent par téléphone.', en: 'At the end, the listeners vote by phone.', vi: 'Cuối chương trình, thính giả bình chọn qua điện thoại.' }, note: null },
];

const day = {
  ...meta(25, 2, 'b1', L('For or against: hearing who agrees', 'Ủng hộ hay phản đối: nghe ra ai đồng tình')),
  prerequisites: ['fr-b1-w25-d01'],
  outcomes: [
    { id: 'o-hear-stance', ...L('Hear whether a speaker agrees, disagrees or hesitates — from the first words.', 'Nghe ra người nói đồng tình, phản đối hay lưỡng lự — từ những từ đầu tiên.') },
    { id: 'o-agree-disagree', ...L('Agree and disagree with nuance: absolument, tout à fait, pas du tout, je ne suis pas d’accord.', 'Đồng tình và phản đối có sắc thái: absolument, tout à fait, pas du tout, je ne suis pas d’accord.') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w25d02-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 5, 60: 7 }, outcomes: ['o-agree-disagree'],
      title: L('New words: the debater’s kit', 'Từ mới: đồ nghề của người tranh luận'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w25d02-v-match', 'vocabulary', 'opinions', L('Match each word with its meaning.', 'Nối mỗi từ với nghĩa của nó.'),
          [['contre', L('against', 'phản đối')], ['absolument', L('absolutely', 'tuyệt đối')], ['l’argument', L('the argument (reason)', 'lập luận')],
           ['défendre', L('to defend', 'bảo vệ')], ['la majorité', L('the majority', 'đa số')], ['voter', L('to vote', 'bỏ phiếu')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w25d02-v-e1', 'vocabulary', 'opinions', L('Le contraire d’être pour :', 'Trái nghĩa với être pour:'), ['être contre', 'être d’accord', 'voter'], 0, L('pour ↔ contre.', 'pour ↔ contre.')),
      ],
    },
    {
      id: 'w25d02-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 8, 60: 10 }, outcomes: ['o-agree-disagree'],
      title: L('Grammar: the agreement thermometer', 'Ngữ pháp: nhiệt kế đồng tình'),
      grammarTopic: { id: 'g-agree-scale', level: 'b1', title: L('Agreeing and disagreeing, from hot to cold', 'Đồng tình và phản đối, từ nóng đến lạnh') },
      steps: [
        info('w25d02-g-i1', L('From absolument to pas du tout', 'Từ absolument đến pas du tout'), [
          { t: 'table', head: [L('Heat', 'Nhiệt độ'), L('Say…', 'Hãy nói…')], rows: [
            [L('100% yes', '100% đồng ý'), 'Absolument ! / Tout à fait. / Exactement !'],
            [L('yes, but…', 'đồng ý, nhưng…'), 'Oui, mais… / C’est vrai, pourtant…'],
            [L('unsure, or a plain no', 'chưa chắc, hoặc không đồng ý'), 'Je ne suis pas sûr(e)… / Je ne suis pas d’accord.'],
            [L('100% no', '100% phản đối'), 'Pas du tout ! / Absolument pas !']] },
          { t: 'tip', text: L('In a French debate, you attack the idea, never the person: Je ne suis pas d’accord avec cette idée — and then your argument.', 'Trong tranh luận kiểu Pháp, bạn phản bác ý tưởng, không bao giờ công kích con người: Je ne suis pas d’accord avec cette idée — rồi đưa ra lập luận của bạn.') },
        ]),
        mcq('w25d02-g-e1', 'grammar', 'opinions', L('Tu es 100 % d’accord. Tu dis :', 'Bạn đồng ý 100%. Bạn nói:'), ['Pas du tout !', 'Tout à fait !', 'Je ne suis pas sûr…'], 1, L('Strong yes → tout à fait.', 'Đồng ý mạnh → tout à fait.')),
        mcq('w25d02-g-e2', 'grammar', 'opinions', L('Tu es 100 % contre. Tu dis :', 'Bạn phản đối 100%. Bạn nói:'), ['Absolument !', 'Oui, mais…', 'Absolument pas !'], 2, L('Strong no → absolument pas / pas du tout.', 'Phản đối mạnh → absolument pas / pas du tout.')),
        text('w25d02-g-e3', 'grammar', 'opinions', L('Complete with défendre: Dans un débat, chaque équipe ___ une idée.', 'Hoàn thành với défendre: Dans un débat, chaque équipe ___ une idée.'), ['défend'], L('Like attendre: elle défend.', 'Như attendre: elle défend.'), { frame: 'Dans un débat, chaque équipe ___ une idée.' }),
        mcq('w25d02-g-e4', 'grammar', 'opinions', L('Dans un débat à la française, on n’est jamais contre…', 'Trong tranh luận kiểu Pháp, không bao giờ phản đối…'), ['l’idée', 'la personne', 'l’argument'], 1, L('Attack ideas, never people.', 'Phản bác ý tưởng, không bao giờ công kích con người.')),
        text('w25d02-g-e5', 'grammar', 'opinions', L('Complete: Oui, mais… donne-moi un ___, pas seulement une opinion !', 'Hoàn thành: Oui, mais… donne-moi un ___, pas seulement une opinion !'), ['argument', 'exemple'], L('An argument = a reason that supports the view. (un exemple also works here.)', 'Một lập luận = một lý lẽ chống đỡ quan điểm. (un exemple cũng đúng ở đây.)'), { frame: 'Donne-moi un ___, pas seulement une opinion !' }),
      ],
    },
    {
      id: 'w25d02-listen', type: 'listening', skill: 'listening', minutes: { 45: 16, 60: 21 }, outcomes: ['o-hear-stance'],
      title: L('Listening: « Pour ou contre » on the radio', 'Nghe: « Pour ou contre » trên đài'),
      steps: [
        mcq('w25d02-l-a1', 'listening', 'opinions', L('Caller 1 — for or against?', 'Người gọi 1 — ủng hộ hay phản đối?'), ['For', 'Against', 'Hesitating'], 1, L('pas du tout d’accord — strongly against.', 'pas du tout d’accord — phản đối mạnh.'), { audio: 'Moi, je ne suis pas du tout d’accord avec cette idée. Pas du tout !', optionsVi: ['Ủng hộ', 'Phản đối', 'Lưỡng lự'] }),
        mcq('w25d02-l-a2', 'listening', 'opinions', L('Caller 2 — for or against?', 'Người gọi 2 — ủng hộ hay phản đối?'), ['For', 'Against', 'Hesitating'], 0, L('absolument pour.', 'absolument pour.'), { audio: 'Excellente idée ! Je suis absolument pour — et la majorité de mes amis aussi.', optionsVi: ['Ủng hộ', 'Phản đối', 'Lưỡng lự'] }),
        mcq('w25d02-l-a3', 'listening', 'opinions', L('Caller 3 — for or against?', 'Người gọi 3 — ủng hộ hay phản đối?'), ['For', 'Against', 'Hesitating'], 2, L('je ne suis pas sûre… oui, mais… — hesitation.', 'je ne suis pas sûre… oui, mais… — lưỡng lự.'), { audio: 'Euh… je ne suis pas sûre. Oui, mais… il y a aussi un problème, non ?', optionsVi: ['Ủng hộ', 'Phản đối', 'Lưỡng lự'] }),
        { id: 'w25d02-l-d1', kind: 'dialogue', heading: L('Le grand débat du mardi', 'Cuộc tranh luận lớn ngày thứ ba'), context: L('Tuesday evening. The radio show debates: for or against cars in the city centre? Hugo and Sofia both call in.', 'Tối thứ ba. Chương trình phát thanh tranh luận: ủng hộ hay phản đối ô tô trong trung tâm thành phố? Hugo và Sofia đều gọi đến.'), lines: [
          { sp: 'L’animateur', fr: 'Bonsoir ! Le débat du mardi : pour ou contre les voitures au centre-ville ? Premier auditeur… Hugo, de Lyon — encore vous !', en: 'Good evening! Tuesday’s debate: for or against cars in the city centre? First listener… Hugo, from Lyon — you again!', vi: 'Xin chào! Tranh luận ngày thứ ba: ủng hộ hay phản đối ô tô trong trung tâm? Thính giả đầu tiên… Hugo, đến từ Lyon — lại là bạn!' },
          { sp: 'Hugo', fr: 'Bonsoir ! Moi, je suis contre les voitures au centre. Mon argument : un centre sans voitures est plus agréable — on marche, on respire, on entend la ville.', en: 'Good evening! Me, I am against cars in the centre. My argument: a centre without cars is more pleasant — you walk, you breathe, you hear the city.', vi: 'Xin chào! Tôi phản đối ô tô trong trung tâm. Lập luận của tôi: trung tâm không ô tô dễ chịu hơn — ta đi bộ, ta hít thở, ta nghe thấy thành phố.' },
          { sp: 'L’animateur', fr: 'Merci ! Deuxième appel : Sofia, infirmière. Vous êtes d’accord avec Hugo ?', en: 'Thank you! Second call: Sofia, a nurse. Do you agree with Hugo?', vi: 'Cảm ơn! Cuộc gọi thứ hai: Sofia, y tá. Bạn có đồng ý với Hugo không?' },
          { sp: 'Sofia', fr: 'Oui, mais pas complètement. Je suis d’accord pour moins de voitures — tout à fait. Pourtant, je travaille la nuit à l’hôpital : sans le bus de nuit, je ne peux pas rentrer. Il faut penser à nous !', en: 'Yes, but not completely. I agree with fewer cars — entirely. Yet I work nights at the hospital: without the night bus, I can’t get home. You have to think of us!', vi: 'Có, nhưng không hoàn toàn. Tôi đồng ý giảm bớt ô tô — hoàn toàn. Tuy nhiên, tôi làm đêm ở bệnh viện: không có xe buýt đêm, tôi không về nhà được. Phải nghĩ đến chúng tôi chứ!' },
          { sp: 'L’animateur', fr: 'Un argument contre, un argument « oui, mais »… Votez, chers auditeurs ! Et à la fin de l’émission, la majorité décidera.', en: 'One argument against, one “yes, but”… Vote, dear listeners! At the end of the show, the majority will decide.', vi: 'Một lập luận phản đối, một “đồng ý nhưng”… Hãy bình chọn, quý thính giả! Cuối chương trình, đa số sẽ quyết định.' },
          { sp: 'L’animateur', fr: 'Les votes sont là : soixante-deux pour cent sont contre les voitures au centre. La majorité a parlé — bonne soirée à tous !', en: 'The votes are in: sixty-two percent are against cars in the centre. The majority has spoken — good evening everyone!', vi: 'Kết quả bình chọn đây: sáu mươi hai phần trăm phản đối ô tô trong trung tâm. Đa số đã lên tiếng — chúc mọi người buổi tối tốt lành!' }],
          glossary: [['respirer', L('to breathe', 'hít thở')], ['pour cent', L('percent', 'phần trăm')]] },
        mcq('w25d02-l-q1', 'listening', 'opinions', L('Hugo is…', 'Hugo…'), ['for cars in the centre', 'against cars in the centre', 'hesitating'], 1, L('je suis contre les voitures au centre.', 'je suis contre les voitures au centre.'), { optionsVi: ['ủng hộ ô tô trong trung tâm', 'phản đối ô tô trong trung tâm', 'lưỡng lự'] }),
        mcq('w25d02-l-q2', 'listening', 'opinions', L('Sofia’s position is…', 'Lập trường của Sofia là…'), ['yes, but — she needs a way home at night', 'completely against', 'no opinion'], 0, L('Oui, mais… je travaille la nuit.', 'Oui, mais… je travaille la nuit.'), { optionsVi: ['đồng ý, nhưng — cô ấy cần đường về nhà ban đêm', 'hoàn toàn phản đối', 'không có ý kiến'] }),
        mcq('w25d02-l-q3', 'listening', 'opinions', L('What was the final vote?', 'Kết quả bình chọn cuối cùng?'), ['62% against cars', '62% for cars', '26% against cars'], 0, L('soixante-deux pour cent sont contre.', 'soixante-deux pour cent sont contre.'), { optionsVi: ['62% phản đối ô tô', '62% ủng hộ ô tô', '26% phản đối ô tô'] }),
        mcq('w25d02-l-q4', 'listening', 'opinions', L('« Je suis d’accord pour moins de voitures — tout à fait. Pourtant… » — pourtant announces…', '« Je suis d’accord pour moins de voitures — tout à fait. Pourtant… » — pourtant báo hiệu…'), ['a stronger yes', 'her “but” side', 'the end of the call'], 1, L('Agreement first, then the objection (week 23).', 'Đồng ý trước, rồi đến điều phản bác (tuần 23).'), { optionsVi: ['một tiếng “có” mạnh hơn', 'vế “nhưng” của cô ấy', 'kết thúc cuộc gọi'] }),
        dictation('w25d02-l-dict1', 'Je suis d’accord avec toi, mais donne-moi un argument !', L('Agreement + the demand for a reason.', 'Đồng tình + yêu cầu một lý lẽ.')),
      ],
    },
    {
      id: 'w25d02-pron', type: 'pronunciation', skill: 'pronunciation', minutes: { 45: 7, 60: 9 }, outcomes: ['o-hear-stance'],
      title: L('Pronunciation: the sound of yes and no', 'Phát âm: âm thanh của đồng ý và phản đối'),
      steps: [
        info('w25d02-p-i1', L('Tone tells the truth', 'Ngữ điệu nói lên sự thật'), [
          { t: 'p', text: L('The same oui can agree or hesitate. A flat, quick oui agrees. A long, rising ou-i-i… hesitates. And Oui, mais… prepares a no. Listen to the melody, not only the words.', 'Cùng một tiếng oui có thể là đồng ý hoặc lưỡng lự. oui nhanh, phẳng là đồng ý. ou-i-i… kéo dài, lên giọng là lưỡng lự. Và Oui, mais… chuẩn bị cho một lời từ chối. Hãy nghe giai điệu, không chỉ từ ngữ.') },
          { t: 'tip', text: L('Say the ladder: pour · je suis pour · je suis absolument pour ! — louder and warmer each step.', 'Đọc chuỗi: pour · je suis pour · je suis absolument pour ! — mỗi bậc to hơn và ấm hơn.') },
        ]),
        mcq('w25d02-p-e1', 'pronunciation', 'opinions', L('Listen to the oui. Agreement or hesitation?', 'Nghe tiếng oui. Đồng ý hay lưỡng lự?'), ['Agreement', 'Hesitation'], 1, L('Long and rising, then mais: a no is coming.', 'Kéo dài và lên giọng, rồi mais: một lời từ chối đang đến.'), { audio: 'Oui… mais je ne suis pas sûre, franchement.', optionsVi: ['Đồng ý', 'Lưỡng lự'] }),
        mcq('w25d02-p-e2', 'pronunciation', 'opinions', L('Listen. Which word carries the stress?', 'Nghe. Từ nào được nhấn mạnh?'), ['absolument', 'je', 'suis'], 0, L('The adverb carries the heat.', 'Trạng từ mang sức nóng.'), { audio: 'Je suis absolument contre !', optionsVi: ['absolument', 'je', 'suis'] }),
        mcq('w25d02-p-e3', 'pronunciation', 'opinions', L('Listen. pour or contre?', 'Nghe. pour hay contre?'), ['pour', 'contre'], 0, L('[puʁ] — one clean syllable.', '[puʁ] — một âm tiết gọn.'), { audio: 'Nous, on est pour — tout à fait pour !' }),
        dictation('w25d02-p-dict1', 'La majorité des auditeurs est contre cette idée.', L('Here the verb agrees with la majorité: est (singular). With la majorité des + a plural noun, the plural (sont) is also correct.', 'Ở đây động từ hợp với la majorité: est (số ít). Với la majorité des + danh từ số nhiều, dạng số nhiều (sont) cũng đúng.')),
      ],
    },
    {
      id: 'w25d02-produce', type: 'production', skill: 'speaking', minutes: { 45: 5, 60: 7 }, outcomes: ['o-agree-disagree'],
      title: L('Speaking: call the show', 'Nói: gọi đến chương trình'),
      steps: [
        { id: 'w25d02-s1', kind: 'speak', skill: 'speaking',
          prompt: L('Call the radio debate (for or against homework every day): your position, one argument, one example.', 'Gọi đến tranh luận trên đài (ủng hộ hay phản đối bài tập về nhà mỗi ngày): lập trường của bạn, một lập luận, một ví dụ.'),
          question: 'Et notre prochain auditeur… c’est vous ! Pour ou contre les devoirs tous les jours ?', reference: 'Bonsoir ! Moi, je suis pour — mais des petits devoirs ! Mon argument : dix minutes par jour, c’est mieux que deux heures le dimanche. Par exemple, moi, je révise mon français un peu chaque matin, et ça marche !' },
        { id: 'w25d02-s2', kind: 'speak', skill: 'speaking', optional45: true,
          prompt: L('Disagree politely with a friend’s strong opinion: soften, give your argument, find one shared point.', 'Phản đối lịch sự một quan điểm mạnh của bạn mình: làm dịu, đưa lập luận, tìm một điểm chung.'),
          question: 'Les films au cinéma, c’est fini ! Tout le monde regarde à la maison maintenant.', reference: 'Je ne suis pas d’accord… enfin, pas complètement ! C’est vrai qu’on regarde beaucoup à la maison. Pourtant, un film sur grand écran, avec cent personnes qui rient ensemble — c’est différent ! Mais tout à fait d’accord sur le prix : c’est trop cher !' },
      ],
    },
    {
      id: 'w25d02-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 4, 60: 6 }, outcomes: ['o-agree-disagree'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        mcq('w25d02-c1', 'grammar', 'opinions', L('La … des auditeurs a voté contre.', 'La … des auditeurs a voté contre.'), ['majorité', 'voix', 'raison'], 0, L('la majorité = the majority.', 'la majorité = đa số.')),
        text('w25d02-c2', 'grammar', 'opinions', L('Complete with voter: À la fin, les auditeurs ___ par téléphone.', 'Hoàn thành với voter: À la fin, les auditeurs ___ par téléphone.'), ['votent'], L('ils votent.', 'ils votent.'), { frame: 'À la fin, les auditeurs ___ par téléphone.' }),
        mcq('w25d02-c3', 'grammar', 'opinions', L('Review from day 1: Je … que ce débat était très intéressant. (trouver)', 'Ôn ngày 1: Je … que ce débat était très intéressant. (trouver)'), ['trouve', 'trouvez', 'pense à'], 0, L('je trouve que + the sentence.', 'je trouve que + mệnh đề.')),
      ],
    },
  ],
};

day.provenance.created = '2026-12-01';

day.provenance.created = '2026-12-01';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-12-01', by: 'Claude (AI acting as French teacher) + automated QA', notes: "Canon fix: Sofia has no car (established week 1) — her radio call now argues from the night bus alone; an on n'attaque pas prompt (attaquer untaught) and an invented pour-mais compound rephrased; a stretched Ouiii spelling flagged by both spellcheckers rewritten as ou-i-i; minutes budget trimmed from 46/61 to 45/60." };

require('./_culture')(day);
module.exports = day;
