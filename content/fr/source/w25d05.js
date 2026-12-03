// Week 25 · Day 5 — Speaking: the class debate; taking the floor politely. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-sucre-adj', fr: 'sucré / sucrée', pos: 'adjective', ipa: 'sy.kʁe', en: 'sweet', vi: 'ngọt',
    ex: { fr: 'Le petit déjeuner français est très sucré.', en: 'The French breakfast is very sweet.', vi: 'Bữa sáng kiểu Pháp rất ngọt.' }, note: L('From le sucre (week 8).', 'Từ le sucre (tuần 8).') },
  { id: 'v-sale', fr: 'salé / salée', pos: 'adjective', ipa: 'sa.le', en: 'savoury, salty', vi: 'mặn',
    ex: { fr: 'Au Vietnam, le matin, on mange salé.', en: 'In Vietnam, people eat savoury food in the morning.', vi: 'Ở Việt Nam, buổi sáng người ta ăn mặn.' }, note: null },
  { id: 'v-gout', fr: 'goût', pos: 'noun', gender: 'm', article: 'le', plural: 'goûts', ipa: 'ɡu', en: 'taste', vi: 'khẩu vị, vị',
    ex: { fr: 'Chacun ses goûts !', en: 'To each their own taste!', vi: 'Mỗi người một khẩu vị!' }, note: L('From goûter (week 13). Chacun ses goûts closes many French debates.', 'Từ goûter (tuần 13). Chacun ses goûts khép lại nhiều cuộc tranh luận kiểu Pháp.') },
  { id: 'v-tartine', fr: 'tartine', pos: 'noun', gender: 'f', article: 'la', plural: 'tartines', ipa: 'taʁ.tin', en: 'slice of bread with butter or jam', vi: 'lát bánh mì phết bơ hoặc mứt',
    ex: { fr: 'Une tartine, un chocolat chaud — le matin parfait de Léa.', en: 'A tartine and a hot chocolate — Léa’s perfect morning.', vi: 'Một lát bánh mì phết và một cốc sô-cô-la nóng — buổi sáng hoàn hảo của Léa.' }, note: null },
  { id: 'v-parole', fr: 'parole', pos: 'noun', gender: 'f', article: 'la', plural: 'paroles', ipa: 'pa.ʁɔl', en: 'the floor (speech); word', vi: 'lượt nói; lời nói',
    ex: { fr: 'Anna, vous avez la parole !', en: 'Anna, you have the floor!', vi: 'Anna, mời bạn phát biểu!' }, note: L('prendre la parole = to take the floor; donner la parole à = to give the floor to.', 'prendre la parole = giành lượt nói; donner la parole à = trao lượt nói cho.') },
  { id: 'v-poliment', fr: 'poliment', pos: 'adverb', ipa: 'pɔ.li.mɑ̃', en: 'politely', vi: 'một cách lịch sự',
    ex: { fr: 'On peut être contre — poliment.', en: 'You can be against — politely.', vi: 'Có thể phản đối — một cách lịch sự.' }, note: L('From poli (week 24).', 'Từ poli (tuần 24).') },
  { id: 'v-respecter', fr: 'respecter', pos: 'verb', ipa: 'ʁɛs.pɛk.te', en: 'to respect', vi: 'tôn trọng',
    ex: { fr: 'Je respecte ton opinion, mais je ne suis pas d’accord.', en: 'I respect your opinion, but I don’t agree.', vi: 'Tớ tôn trọng quan điểm của cậu, nhưng tớ không đồng ý.' }, note: null },
  { id: 'v-interrompre', fr: 'interrompre', pos: 'verb', ipa: 'ɛ̃.te.ʁɔ̃pʁ', en: 'to interrupt', vi: 'ngắt lời',
    ex: { fr: 'Ne m’interromps pas, s’il te plaît — je finis ma phrase !', en: 'Don’t interrupt me, please — I’m finishing my sentence!', vi: 'Đừng ngắt lời tớ — tớ nói nốt câu đã!' }, note: L('Close to attendre, but il interrompt keeps a t: j’interromps, il interrompt, nous interrompons.', 'Gần giống attendre, nhưng il interrompt giữ chữ t: j’interromps, il interrompt, nous interrompons.') },
];

const day = {
  ...meta(25, 5, 'b1', L('You have the floor: the class debate', 'Mời bạn phát biểu: cuộc tranh luận của lớp')),
  prerequisites: ['fr-b1-w25-d04'],
  outcomes: [
    { id: 'o-debate-manners', ...L('Take, give and keep the floor politely: vous avez la parole, je peux finir ?, je respecte ton opinion, mais…', 'Giành, trao và giữ lượt nói lịch sự: vous avez la parole, je peux finir ?, je respecte ton opinion, mais…') },
    { id: 'o-debate-aloud', ...L('Defend a position aloud with the week’s full toolbox: view, arguments, concession, conclusion.', 'Bảo vệ một lập trường thành tiếng với trọn bộ đồ nghề của tuần: quan điểm, lập luận, nhượng bộ, kết luận.') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w25d05-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 6, 60: 8 }, outcomes: ['o-debate-manners'],
      title: L('New words: at the debate table', 'Từ mới: bên bàn tranh luận'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w25d05-v-match', 'vocabulary', 'opinions', L('Match each word with its meaning.', 'Nối mỗi từ với nghĩa của nó.'),
          [['sucré', L('sweet', 'ngọt')], ['salé', L('savoury', 'mặn')], ['le goût', L('the taste', 'khẩu vị')],
           ['la parole', L('the floor (speech)', 'lượt nói')], ['respecter', L('to respect', 'tôn trọng')], ['interrompre', L('to interrupt', 'ngắt lời')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w25d05-v-e1', 'vocabulary', 'opinions', L('Le phở du matin est un petit déjeuner…', 'Phở buổi sáng là bữa sáng…'), ['sucré', 'salé', 'moyen'], 1, L('Soup in the morning → savoury.', 'Súp buổi sáng → mặn.')),
      ],
    },
    {
      id: 'w25d05-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 9, 60: 12 }, outcomes: ['o-debate-manners'],
      title: L('Grammar: the rules of the game', 'Ngữ pháp: luật chơi'),
      grammarTopic: { id: 'g-debate-manners', level: 'b1', title: L('Managing the floor in a debate', 'Điều phối lượt nói trong tranh luận') },
      steps: [
        info('w25d05-g-i1', L('Polite weapons only', 'Chỉ dùng vũ khí lịch sự'), [
          { t: 'table', head: [L('To…', 'Để…'), L('Say…', 'Hãy nói…')], rows: [
            [L('give the floor', 'trao lượt nói'), 'Anna, vous avez la parole. / À toi !'],
            [L('ask for the floor', 'xin lượt nói'), 'Je peux dire quelque chose ? / Un mot, s’il vous plaît !'],
            [L('keep the floor', 'giữ lượt nói'), 'Je peux finir ? / Laisse-moi finir ma phrase.'],
            [L('disagree with respect', 'phản đối có tôn trọng'), 'Je respecte ton opinion, mais… / Tu n’as pas tort, pourtant…'],
            [L('end in peace', 'kết thúc trong hòa bình'), 'Chacun ses goûts ! / On n’est pas d’accord — et c’est très bien.']] },
          { t: 'tip', text: L('Tu n’as pas tort (you’re not wrong) agrees a little before disagreeing — a very French move.', 'Tu n’as pas tort (cậu không sai) đồng ý một chút trước khi phản đối — một nước đi rất Pháp.') },
        ]),
        mcq('w25d05-g-e1', 'grammar', 'opinions', L('Quelqu’un parle depuis cinq minutes. Pour demander la parole :', 'Ai đó nói suốt năm phút. Để xin lượt nói:'), ['Stop !', 'Je peux dire quelque chose ?', 'Tu as tort.'], 1, L('Ask politely for the floor.', 'Xin lượt nói một cách lịch sự.')),
        mcq('w25d05-g-e2', 'grammar', 'opinions', L('On t’interrompt. Tu dis :', 'Bạn bị ngắt lời. Bạn nói:'), ['Laisse-moi finir ma phrase, s’il te plaît.', 'Au revoir !', 'Pas du tout !'], 0, L('Keep the floor, politely.', 'Giữ lượt nói, lịch sự.')),
        text('w25d05-g-e3', 'grammar', 'opinions', L('Complete: Je ___ ton opinion, mais je ne suis pas d’accord.', 'Hoàn thành: Je ___ ton opinion, mais je ne suis pas d’accord.'), ['respecte'], L('respecter + the opinion, then disagree.', 'respecter + quan điểm, rồi mới phản đối.'), { frame: 'Je ___ ton opinion, mais je ne suis pas d’accord.' }),
        mcq('w25d05-g-e4', 'grammar', 'opinions', L('« Tu n’as pas tort, pourtant… » — the speaker…', '« Tu n’as pas tort, pourtant… » — người nói…'), ['fully agrees', 'agrees a little, then disagrees', 'asks a question'], 1, L('A half-yes before the but.', 'Một nửa tiếng “có” trước chữ “nhưng”.'), { optionsVi: ['đồng ý hoàn toàn', 'đồng ý một chút, rồi phản đối', 'đặt một câu hỏi'] }),
        text('w25d05-g-e5', 'grammar', 'opinions', L('Complete the peaceful ending: Chacun ses ___ !', 'Hoàn thành câu kết hòa bình: Chacun ses ___ !'), ['goûts'], L('Chacun ses goûts = to each their own.', 'Chacun ses goûts = mỗi người một khẩu vị.'), { frame: 'Chacun ses ___ !' }),
      ],
    },
    {
      id: 'w25d05-pron', type: 'pronunciation', skill: 'pronunciation', minutes: { 45: 7, 60: 9 }, outcomes: ['o-debate-aloud'],
      title: L('Pronunciation: counting your arguments', 'Phát âm: đếm nhịp lập luận'),
      steps: [
        info('w25d05-p-i1', L('The rhythm of a list', 'Nhịp điệu của một danh sách'), [
          { t: 'p', text: L('A French list breathes: Premièrement ↗ (pause) … Deuxièmement ↗ (pause) … et enfin ↘. Rise on each step, land on the last — your listener hears the plan.', 'Một danh sách tiếng Pháp biết thở: Premièrement ↗ (ngừng) … Deuxièmement ↗ (ngừng) … et enfin ↘. Lên giọng ở mỗi bậc, hạ giọng ở bậc cuối — người nghe nghe thấy dàn ý của bạn.') },
          { t: 'tip', text: L('The liaison hides in tout à fait [tu.ta.fɛ]; pas du tout [pa.dy.tu] has no liaison — but say each one smoothly, like one word.', 'Nối âm ẩn trong tout à fait [tu.ta.fɛ]; pas du tout [pa.dy.tu] không có nối âm — nhưng hãy nói mỗi cụm thật liền, như một từ duy nhất.') },
        ]),
        mcq('w25d05-p-e1', 'pronunciation', 'opinions', L('Listen. Is the list finished?', 'Nghe. Danh sách đã kết thúc chưa?'), ['No — the voice rises, more is coming', 'Yes — the voice landed'], 0, L('Rising premièrement: the plan continues.', 'premièrement lên giọng: dàn ý còn tiếp.'), { audio: 'Premièrement, c’est bon pour la santé…', optionsVi: ['Chưa — giọng lên, còn nữa', 'Rồi — giọng đã hạ'] }),
        mcq('w25d05-p-e2', 'pronunciation', 'opinions', L('Listen. What do you hear?', 'Nghe. Bạn nghe thấy gì?'), ['tout à fait', 'pas du tout'], 0, L('[tu.ta.fɛ] — the t glides.', '[tu.ta.fɛ] — âm t lướt.'), { audio: 'Tout à fait d’accord avec toi !' }),
        mcq('w25d05-p-e3', 'pronunciation', 'opinions', L('Listen. Polite or angry?', 'Nghe. Lịch sự hay giận dữ?'), ['Polite — calm and low', 'Angry'], 0, L('Low, slow, with s’il te plaît: polite firmness.', 'Trầm, chậm, kèm s’il te plaît: kiên quyết lịch sự.'), { audio: 'Laisse-moi finir ma phrase, s’il te plaît.', optionsVi: ['Lịch sự — bình tĩnh và trầm', 'Giận dữ'] }),
        dictation('w25d05-p-dict1', 'Je respecte ton opinion, mais je ne suis pas d’accord.', L('The politest disagreement in French.', 'Lời phản đối lịch sự nhất trong tiếng Pháp.')),
      ],
    },
    {
      id: 'w25d05-speak', type: 'speaking', skill: 'speaking', minutes: { 45: 16, 60: 21 }, outcomes: ['o-debate-aloud', 'o-debate-manners'],
      title: L('Speaking: the breakfast debate', 'Nói: cuộc tranh luận bữa sáng'),
      steps: [
        { id: 'w25d05-s-model', kind: 'dialogue', heading: L('Sucré ou salé ?', 'Ngọt hay mặn?'), context: L('Wednesday 14 April. Mme Dubois’s debate of the week: sweet or savoury breakfast? Two teams, polite weapons only.', 'Thứ tư, ngày 14 tháng tư. Tranh luận trong tuần của cô Dubois: bữa sáng ngọt hay mặn? Hai đội, chỉ dùng vũ khí lịch sự.'), lines: [
          { sp: 'Mme Dubois', fr: 'Le débat du jour : sucré ou salé au petit déjeuner ? Équipe sucrée : Anna et Sofia. Équipe salée : Linh et Minh. Anna, vous avez la parole !', en: 'Today’s debate: sweet or savoury at breakfast? Sweet team: Anna and Sofia. Savoury team: Linh and Minh. Anna, you have the floor!', vi: 'Tranh luận hôm nay: bữa sáng ngọt hay mặn? Đội ngọt: Anna và Sofia. Đội mặn: Linh và Minh. Anna, mời bạn phát biểu!' },
          { sp: 'Anna', fr: 'Merci ! À mon avis, le matin veut de la douceur : une tartine, un chocolat chaud… Premièrement, c’est rapide ; en plus, ça sent bon dans toute la maison !', en: 'Thank you! In my opinion, the morning wants sweetness: a tartine, a hot chocolate… Firstly, it’s quick; moreover, it smells good through the whole house!', vi: 'Cảm ơn! Theo tôi, buổi sáng cần sự ngọt ngào: một lát bánh mì phết, một cốc sô-cô-la nóng… Thứ nhất, nhanh gọn; hơn nữa, thơm khắp cả nhà!' },
          { sp: 'Minh', fr: 'Je peux dire quelque chose ? Au Vietnam, le petit déjeuner est salé — et je crois que c’est le secret d’une bonne journée. Un phở à 7 h, et tu es fort jusqu’à midi !', en: 'May I say something? In Vietnam, breakfast is savoury — and I believe that’s the secret of a good day. A phở at 7, and you’re strong until noon!', vi: 'Tôi nói một chút được không? Ở Việt Nam, bữa sáng là đồ mặn — và tôi tin đó là bí quyết của một ngày tốt lành. Một bát phở lúc 7 giờ, và bạn khỏe đến tận trưa!' },
          { sp: 'Anna', fr: 'De la soupe le matin ? Pardon… je respecte ton goût, mais franchement, je suis contre.', en: 'Soup in the morning?! Sorry… I respect your taste, but frankly, I’m against it.', vi: 'Súp vào buổi sáng á?! Xin lỗi… tôi tôn trọng khẩu vị của bạn, nhưng thật lòng, tôi phản đối.' },
          { sp: 'Linh', fr: 'Tu n’as pas tort pour la douceur, Anna — pourtant, écoute mon argument : avec une tartine, j’ai faim à 10 h. Avec un phở… laisse-moi finir ! … avec un phở, jamais.', en: 'You’re not wrong about sweetness, Anna — yet listen to my argument: with a tartine, I’m hungry by 10. With a phở… let me finish! … with a phở, never.', vi: 'Về sự ngọt ngào thì cậu không sai, Anna — nhưng nghe lập luận của tớ: với một lát bánh mì phết, 10 giờ là tớ đói. Với một bát phở… để tớ nói hết! … với phở thì không bao giờ.' },
          { sp: 'Sofia', fr: 'Un mot, s’il vous plaît ! En Espagne, on mange les deux. C’est pourquoi je propose une conclusion : le week-end salé, la semaine sucrée !', en: 'One word, please! In Spain we eat both. That is why I propose a conclusion: savoury at weekends, sweet on weekdays!', vi: 'Cho tôi một câu! Ở Tây Ban Nha, chúng tôi ăn cả hai. Chính vì thế tôi đề xuất một kết luận: cuối tuần ăn mặn, ngày thường ăn ngọt!' },
          { sp: 'Mme Dubois', fr: 'Débat magnifique — et personne n’a interrompu… presque ! Conclusion de la classe : chacun ses goûts. Et moi, demain, j’essaierai le phở du matin !', en: 'A magnificent debate — and nobody interrupted… almost! The class’s conclusion: to each their own. And me, tomorrow, I will try morning phở!', vi: 'Tranh luận tuyệt vời — và không ai ngắt lời… gần như vậy! Kết luận của lớp: mỗi người một khẩu vị. Còn tôi, ngày mai tôi sẽ thử phở buổi sáng!' }],
          glossary: [['la douceur', L('sweetness, softness', 'sự ngọt ngào')], ['sentir bon', L('to smell good', 'thơm')], ['le secret', L('the secret (week 21)', 'bí quyết, bí mật (tuần 21)')], ['proposer', L('to propose (week 11)', 'đề xuất (tuần 11)')]] },
        mcq('w25d05-s-q1', 'listening', 'opinions', L('How does Minh ask for the floor?', 'Minh xin lượt nói như thế nào?'), ['Je peux dire quelque chose ?', 'Stop !', 'Pas du tout !'], 0, L('The polite request.', 'Lời xin lịch sự.'), { optionsVi: ['Je peux dire quelque chose ?', 'Stop !', 'Pas du tout !'] }),
        mcq('w25d05-s-q2', 'listening', 'opinions', L('Linh’s argument for savoury is…', 'Lập luận của Linh cho đồ mặn là…'), ['It is cheaper', 'With a tartine she is hungry by 10, with a phở never', 'It is faster'], 1, L('avec une tartine, j’ai faim à 10 h.', 'avec une tartine, j’ai faim à 10 h.'), { optionsVi: ['Rẻ hơn', 'Với bánh mì phết, 10 giờ là đói; với phở thì không bao giờ', 'Nhanh hơn'] }),
        mcq('w25d05-s-q3', 'listening', 'opinions', L('What is Sofia’s compromise?', 'Phương án dung hòa của Sofia là gì?'), ['Sweet only', 'Savoury at weekends, sweet on weekdays', 'No breakfast'], 1, L('le week-end salé, la semaine sucrée.', 'le week-end salé, la semaine sucrée.'), { optionsVi: ['Chỉ ăn ngọt', 'Cuối tuần mặn, ngày thường ngọt', 'Không ăn sáng'] }),
        { id: 'w25d05-s1', kind: 'speak', skill: 'speaking',
          prompt: L('Your turn in the debate: defend sweet OR savoury aloud — view, two arguments (premièrement / en plus), one concession (tu n’as pas tort, pourtant…).', 'Đến lượt bạn trong cuộc tranh luận: bảo vệ ngọt HOẶC mặn thành tiếng — quan điểm, hai lập luận (premièrement / en plus), một nhượng bộ (tu n’as pas tort, pourtant…).'),
          question: 'Et vous ? Sucré ou salé ? Vous avez la parole !', reference: 'Moi, je suis pour le salé ! Premièrement, on est fort jusqu’à midi. En plus, chez moi, le petit déjeuner est un vrai repas de famille. Tu n’as pas tort pour le chocolat chaud, pourtant — un bon bánh mì le matin, et la journée commence bien !' },
        { id: 'w25d05-s2', kind: 'speak', skill: 'speaking',
          prompt: L('Someone interrupts you mid-argument. Keep the floor politely, finish your point, then give the floor back.', 'Ai đó ngắt lời bạn giữa chừng. Hãy giữ lượt nói lịch sự, nói nốt ý, rồi trao lại lượt nói.'),
          question: 'Oui mais non, parce que…', reference: 'Attends — laisse-moi finir ma phrase, s’il te plaît ! Je disais : c’est une question de goût. Voilà. Et maintenant, à toi — je t’écoute !' },
        { id: 'w25d05-s3', kind: 'speak', skill: 'speaking', optional45: true,
          prompt: L('Close a debate in peace: name one good point from the other side, then the friendly ending.', 'Kết thúc tranh luận trong hòa bình: nêu một điểm hay của phía bên kia, rồi câu kết thân thiện.'),
          question: 'Alors, qui a gagné ?', reference: 'Personne — et tout le monde ! Ton argument sur le temps était excellent, je trouve. En conclusion : chacun ses goûts, et dimanche, on essaie les deux ?' },
      ],
    },
    {
      id: 'w25d05-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 7, 60: 10 }, outcomes: ['o-debate-manners'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        mcq('w25d05-c1', 'grammar', 'opinions', L('Pour donner la parole à Sofia :', 'Để trao lượt nói cho Sofia:'), ['Sofia, vous avez la parole.', 'Sofia, pas du tout.', 'Sofia, au contraire.'], 0, L('donner la parole = to give the floor.', 'donner la parole = trao lượt nói.')),
        text('w25d05-c2', 'grammar', 'opinions', L('Complete with interrompre: Ne m’___ pas, je finis ma phrase !', 'Hoàn thành với interrompre: Ne m’___ pas, je finis ma phrase !'), ['interromps', 'interrompez'], L('tu interromps (with vous: Ne m’interrompez pas).', 'tu interromps (với vous: Ne m’interrompez pas).'), { frame: 'Ne m’___ pas, je finis ma phrase !' }),
        mcq('w25d05-c3', 'grammar', 'future', L('Review from week 22: Demain, Mme Dubois … le phở du matin ! (essayer)', 'Ôn tuần 22: Demain, Mme Dubois … le phở du matin ! (essayer)'), ['essaie', 'essaiera', 'a essayé'], 1, L('demain → futur simple: elle essaiera.', 'demain → futur simple: elle essaiera.')),
      ],
    },
  ],
};

day.provenance.created = '2026-12-01';

day.provenance.created = '2026-12-01';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-12-01', by: 'Claude (AI acting as French teacher) + automated QA', notes: "énergie (annotated-only) removed from a reference; bánh mì added to the allow list; a ?! cleaned; le secret glossed. The debate teams use only the four established class members; Léa appears only in a vocabulary example." };

require('./_culture')(day);
module.exports = day;
