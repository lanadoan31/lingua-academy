// Week 14 · Day 5 — Speaking about trips and holidays: questions in the past with être; reacting. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-hotel', fr: 'hôtel', pos: 'noun', gender: 'm', article: 'l’', plural: 'hôtels', ipa: 'o.tɛl', en: 'hotel', vi: 'khách sạn',
    ex: { fr: 'Nous sommes restés trois nuits à l’hôtel.', en: 'We stayed three nights at the hotel.', vi: 'Chúng tôi đã ở khách sạn ba đêm.' }, note: L('Mute h: l’hôtel, cet hôtel.', 'h câm: l’hôtel, cet hôtel.') },
  { id: 'v-sejour', fr: 'séjour', pos: 'noun', gender: 'm', article: 'le', plural: 'séjours', ipa: 'se.ʒuʁ', en: 'stay (a period away)', vi: 'kỳ lưu trú, chuyến ở lại',
    ex: { fr: 'Bon séjour à Paris !', en: 'Enjoy your stay in Paris!', vi: 'Chúc bạn có kỳ lưu trú vui vẻ ở Paris!' }, note: null },
  { id: 'v-plage', fr: 'plage', pos: 'noun', gender: 'f', article: 'la', plural: 'plages', ipa: 'plaʒ', en: 'beach', vi: 'bãi biển',
    ex: { fr: 'Nous sommes allés à la plage tous les jours.', en: 'We went to the beach every day.', vi: 'Ngày nào chúng tôi cũng ra bãi biển.' }, note: L('Feminine, although it ends in -age (week 12).', 'Giống cái, dù kết thúc bằng -age (tuần 12).') },
  { id: 'v-campagne', fr: 'campagne', pos: 'noun', gender: 'f', article: 'la', plural: 'campagnes', ipa: 'kɑ̃.paɲ', en: 'countryside', vi: 'nông thôn, vùng quê',
    ex: { fr: 'Mes grands-parents habitent à la campagne.', en: 'My grandparents live in the countryside.', vi: 'Ông bà tôi sống ở vùng quê.' }, note: L('à la campagne, à la mer, à la montagne (week 12).', 'à la campagne, à la mer, à la montagne (tuần 12).') },
  { id: 'v-paysage', fr: 'paysage', pos: 'noun', gender: 'm', article: 'le', plural: 'paysages', ipa: 'pe.i.zaʒ', en: 'landscape, scenery', vi: 'phong cảnh',
    ex: { fr: 'Les paysages sont magnifiques.', en: 'The scenery is magnificent.', vi: 'Phong cảnh tuyệt đẹp.' }, note: L('From pays (country, week 12).', 'Từ pays (đất nước, tuần 12).') },
  { id: 'v-souvenir', fr: 'souvenir', pos: 'noun', gender: 'm', article: 'le', plural: 'souvenirs', ipa: 'suv.niʁ', en: 'memory; souvenir', vi: 'kỷ niệm; quà lưu niệm',
    ex: { fr: 'C’est un très bon souvenir.', en: 'It’s a very good memory.', vi: 'Đó là một kỷ niệm rất đẹp.' }, note: L('In French, mostly a memory; a souvenir you buy is also un souvenir.', 'Trong tiếng Pháp, chủ yếu nghĩa là kỷ niệm; món quà lưu niệm cũng gọi là un souvenir.') },
  { id: 'v-etranger', fr: 'à l’étranger', pos: 'expression', ipa: 'a le.tʁɑ̃.ʒe', en: 'abroad', vi: 'ở nước ngoài',
    ex: { fr: 'Tu es déjà parti à l’étranger ?', en: 'Have you ever been abroad?', vi: 'Bạn đã từng ra nước ngoài chưa?' }, note: L('un étranger / une étrangère = a foreigner.', 'un étranger / une étrangère = người nước ngoài.') },
  { id: 'v-photo', fr: 'photo', pos: 'noun', gender: 'f', article: 'la', plural: 'photos', ipa: 'fɔ.to', en: 'photo', vi: 'ảnh, bức ảnh',
    ex: { fr: 'J’ai pris beaucoup de photos.', en: 'I took a lot of photos.', vi: 'Tôi đã chụp rất nhiều ảnh.' }, note: L('prendre une photo = to take a photo; also faire des photos.', 'prendre une photo = chụp ảnh; cũng nói faire des photos.') },
];

const day = {
  ...meta(14, 5, 'a2', L('Where did you go on holiday? Talking about trips', 'Bạn đã đi nghỉ ở đâu? Nói về chuyến đi')),
  prerequisites: ['fr-a2-w14-d04'],
  outcomes: [
    { id: 'o-ask-trip', ...L('Ask about someone’s trip: Tu es allé(e) où ? Tu es parti(e) quand ? Tu es resté(e) combien de temps ?', 'Hỏi về chuyến đi của người khác: Tu es allé(e) où ? Tu es parti(e) quand ? Tu es resté(e) combien de temps ?') },
    { id: 'o-tell-trip', ...L('Tell about a trip in a conversation: where, when, how long, with whom, how it was.', 'Kể về một chuyến đi trong cuộc trò chuyện: ở đâu, khi nào, bao lâu, với ai, như thế nào.') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w14d05-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 6, 60: 8 }, outcomes: ['o-tell-trip'],
      title: L('New words: holidays', 'Từ mới: kỳ nghỉ'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w14d05-v-match', 'vocabulary', 'travel', L('Match each word with its meaning.', 'Nối mỗi từ với nghĩa của nó.'),
          [['l’hôtel', L('the hotel', 'khách sạn')], ['la plage', L('the beach', 'bãi biển')], ['la campagne', L('the countryside', 'vùng quê')],
           ['le paysage', L('the scenery', 'phong cảnh')], ['le souvenir', L('the memory', 'kỷ niệm')], ['à l’étranger', L('abroad', 'ở nước ngoài')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w14d05-v-e1', 'vocabulary', 'travel', L('Your friend is leaving for a week in Paris. You say:', 'Bạn của bạn sắp đi Paris một tuần. Bạn nói:'), ['Bon séjour !', 'Bon appétit !', 'Bonne nuit !'], 0, L('Bon séjour ! = Enjoy your stay!', 'Bon séjour ! = Chúc kỳ lưu trú vui vẻ!')),
      ],
    },
    {
      id: 'w14d05-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 9, 60: 12 }, outcomes: ['o-ask-trip'],
      title: L('Grammar for talking: questions about a trip', 'Ngữ pháp để nói: câu hỏi về một chuyến đi'),
      grammarTopic: { id: 'g-trip-questions', level: 'a2', title: L('Asking about a trip in the passé composé', 'Hỏi về một chuyến đi ở thì passé composé') },
      steps: [
        info('w14d05-g-i1', L('Six questions for any trip', 'Sáu câu hỏi cho mọi chuyến đi'), [
          { t: 'objective', text: L('By the end of this lesson you can have a real conversation about holidays and trips.', 'Cuối bài, bạn có thể trò chuyện thật sự về kỳ nghỉ và chuyến đi.') },
          { t: 'patterns', rows: [
            ['Tu es allé(e) où ?', L('where', 'ở đâu'), L('Where did you go?', 'Bạn đã đi đâu?')],
            ['Tu es parti(e) quand ?', L('when', 'khi nào'), L('When did you leave?', 'Bạn đi khi nào?')],
            ['Tu es resté(e) combien de temps ?', L('how long', 'bao lâu'), L('How long did you stay?', 'Bạn ở lại bao lâu?')],
            ['Tu es parti(e) avec qui ?', L('with whom', 'với ai'), L('Who did you go with?', 'Bạn đi với ai?')],
            ['Qu’est-ce que tu as fait / visité ?', L('activities (avoir)', 'hoạt động (avoir)'), L('What did you do / visit?', 'Bạn đã làm / thăm gì?')],
            ['C’était comment ?', L('opinion', 'ý kiến'), L('How was it?', 'Thế nào?')]] },
          { t: 'p', text: L('Polite version with inversion (week 7): Où êtes-vous allé(e) ? Combien de temps êtes-vous resté(e) ? Duration: je suis resté(e) une semaine / trois jours (no preposition needed; pendant is possible).', 'Dạng lịch sự với đảo ngữ (tuần 7): Où êtes-vous allé(e) ? Combien de temps êtes-vous resté(e) ? Thời lượng: je suis resté(e) une semaine / trois jours (không cần giới từ; có thể dùng pendant).') },
          { t: 'mistakes', rows: [
            ['Tu as resté combien de temps ?', 'Tu es resté(e) combien de temps ?', L('rester: être.', 'rester: être.')],
            ['Je suis resté pour une semaine.', 'Je suis resté une semaine.', L('No pour for a duration in the past.', 'Không dùng pour cho thời lượng trong quá khứ.')]] },
        ]),
        mcq('w14d05-g-e1', 'grammar', 'trip-questions', L('Tu … partie quand ?', 'Tu … partie quand ?'), ['as', 'es', 'est'], 1, L('tu es partie.', 'tu es partie.')),
        text('w14d05-g-e2', 'grammar', 'trip-questions', L('Ask Léa (informal): “How long did you stay?”', 'Hỏi Léa (thân mật): “Bạn đã ở lại bao lâu?”'), ['Tu es restée combien de temps ?', 'Combien de temps est-ce que tu es restée ?', 'Combien de temps es-tu restée ?', 'Combien de temps tu es restée ?', 'Tu es restée pendant combien de temps ?', 'Pendant combien de temps es-tu restée ?', 'Pendant combien de temps est-ce que tu es restée ?'], L('rester: être + -e (Léa).', 'rester: être + -e (Léa).')),
        mcq('w14d05-g-e3', 'grammar', 'trip-questions', L('The answer is “Avec ma sœur.” The question was:', 'Câu trả lời là “Avec ma sœur.” Câu hỏi là:'), ['Tu es partie quand ?', 'Tu es partie avec qui ?', 'Tu es allée où ?'], 1, L('avec qui → avec ma sœur.', 'avec qui → avec ma sœur.')),
        order('w14d05-g-e4', 'grammar', 'trip-questions', L('Put the words in order (polite): “Where did you go, sir?”', 'Sắp xếp các từ (lịch sự): “Ông đã đi đâu ạ?”'),
          ['Où', 'êtes-vous', 'allé', 'monsieur'], L('Où êtes-vous allé, monsieur ?', 'Où êtes-vous allé, monsieur ?'), ['allé', 'monsieur', 'êtes-vous', 'Où'], { alts: [['Monsieur', 'où', 'êtes-vous', 'allé']] }),
        mcq('w14d05-g-e5', 'grammar', 'trip-questions', L('Je suis resté … à Madrid.', 'Je suis resté … à Madrid.'), ['pour une semaine', 'une semaine', 'depuis une semaine'], 1, L('Past duration: je suis resté une semaine (or pendant une semaine).', 'Thời lượng trong quá khứ: je suis resté une semaine (hoặc pendant une semaine).')),
      ],
    },
    {
      id: 'w14d05-listen', type: 'listening', skill: 'listening', minutes: { 45: 9, 60: 12 }, outcomes: ['o-ask-trip', 'o-tell-trip'],
      title: L('Listening: Christmas in Paris', 'Nghe: Giáng sinh ở Paris'),
      steps: [
        { id: 'w14d05-l-d1', kind: 'dialogue', heading: L('Noël chez mon père', 'Noël chez mon père'), context: L('Saturday afternoon, at the Boutique Lila. Sofia comes in to see Chloé.', 'Chiều thứ bảy, ở cửa hàng Lila. Sofia ghé vào gặp Chloé.'), lines: [
          { sp: 'Sofia', fr: 'Salut Chloé ! Tu es allée à Paris pour Noël, non ?', en: 'Hi Chloé! You went to Paris for Christmas, didn’t you?', vi: 'Chào Chloé! Cậu đi Paris dịp Giáng sinh phải không?' },
          { sp: 'Chloé', fr: 'Oui, chez mon père. Je suis partie le 25 au matin, en train.', en: 'Yes, to my father’s. I left on the morning of the 25th, by train.', vi: 'Ừ, về nhà bố tớ. Tớ đi sáng ngày 25, bằng tàu.' },
          { sp: 'Sofia', fr: 'Tu es restée combien de temps ?', en: 'How long did you stay?', vi: 'Cậu ở lại bao lâu?' },
          { sp: 'Chloé', fr: 'Trois jours seulement : le magasin a rouvert le mardi. Mais nous sommes montés à Montmartre, et j’ai joué avec les enfants de mon père. Ils sont très drôles !', en: 'Only three days: the shop reopened on Tuesday. But we went up to Montmartre, and I played with my father’s children. They’re very funny!', vi: 'Chỉ ba ngày thôi: cửa hàng mở lại vào thứ ba. Nhưng bọn tớ đã lên đồi Montmartre, và tớ chơi với các con của bố tớ. Bọn trẻ vui tính lắm!' },
          { sp: 'Sofia', fr: 'C’était comment, avec sa femme ?', en: 'How was it with his wife?', vi: 'Với vợ của bố cậu thì thế nào?' },
          { sp: 'Chloé', fr: 'Très bien ! Elle a cuisiné un repas magnifique. Je suis rentrée le dimanche soir, fatiguée mais contente.', en: 'Very good! She cooked a magnificent meal. I came back on Sunday evening, tired but happy.', vi: 'Rất ổn! Cô ấy nấu một bữa ăn tuyệt vời. Tớ về vào tối chủ nhật, mệt nhưng vui.' }],
          glossary: [['seulement', L('only', 'chỉ')], ['rouvrir (a rouvert)', L('to reopen (reopened)', 'mở lại (đã mở lại)')], ['Montmartre', L('a hill in the north of Paris', 'một ngọn đồi ở phía bắc Paris')], ['content / contente', L('happy, pleased', 'vui, hài lòng')]] },
        mcq('w14d05-l-q1', 'listening', 'trip-questions', L('When did Chloé leave for Paris?', 'Chloé đi Paris khi nào?'), ['On the 24th in the evening', 'On the 25th in the morning', 'On the 27th'], 1, L('Je suis partie le 25 au matin.', 'Je suis partie le 25 au matin.'), { optionsVi: ['Tối ngày 24', 'Sáng ngày 25', 'Ngày 27'] }),
        mcq('w14d05-l-q2', 'listening', 'trip-questions', L('Why did she stay only three days?', 'Tại sao cô ấy chỉ ở lại ba ngày?'), ['The shop reopened on Tuesday', 'Her father was ill', 'The train was expensive'], 0, L('le magasin a rouvert le mardi.', 'le magasin a rouvert le mardi.'), { optionsVi: ['Cửa hàng mở lại vào thứ ba', 'Bố cô ấy bị ốm', 'Vé tàu đắt'] }),
        mcq('w14d05-l-q3', 'listening', 'passe-compose-etre', L('Where did they go in Paris?', 'Họ đã đi đâu ở Paris?'), ['To the Eiffel Tower', 'To a museum', 'Up to Montmartre'], 2, L('nous sommes montés à Montmartre.', 'nous sommes montés à Montmartre.'), { optionsVi: ['Tháp Eiffel', 'Một bảo tàng', 'Lên đồi Montmartre'] }),
        mcq('w14d05-l-q4', 'listening', 'adjectives', L('How did Chloé feel when she came back?', 'Khi trở về Chloé cảm thấy thế nào?'), ['Tired but happy', 'Sad', 'Ill'], 0, L('fatiguée mais contente.', 'fatiguée mais contente.'), { optionsVi: ['Mệt nhưng vui', 'Buồn', 'Bị ốm'] }),
        { id: 'w14d05-l-rep', kind: 'repeat', heading: L('Listen and repeat: questions about a trip', 'Nghe và nhắc lại: câu hỏi về một chuyến đi'), items: [
          { fr: 'Tu es allée où ?', ipa: 'ty ɛ.z‿a.le u' }, { fr: 'Tu es restée combien de temps ?', ipa: 'ty ɛ ʁɛs.te kɔ̃.bjɛ̃ d(ə) tɑ̃' },
          { fr: 'Tu es partie avec qui ?', ipa: 'ty ɛ paʁ.ti a.vɛk ki' }, { fr: 'C’était comment ?', ipa: 'se.tɛ kɔ.mɑ̃' }] },
      ],
    },
    {
      id: 'w14d05-speak', type: 'production', skill: 'speaking', minutes: { 45: 14, 60: 18 }, outcomes: ['o-ask-trip', 'o-tell-trip'],
      title: L('Speaking: holiday conversations', 'Nói: trò chuyện về kỳ nghỉ'),
      steps: [
        { id: 'w14d05-s1', kind: 'speak', skill: 'speaking', prompt: L('A colleague asks about your last holidays. Say where you went, when, how long and with whom.', 'Một đồng nghiệp hỏi về kỳ nghỉ gần nhất của bạn. Nói bạn đã đi đâu, khi nào, bao lâu và với ai.'),
          question: 'Vous êtes parti en vacances cet été ?', reference: 'Oui, je suis allé à Da Nang avec ma famille en juillet. Nous sommes restés dix jours. Nous sommes allés à la plage tous les jours.' },
        { id: 'w14d05-s2', kind: 'speak', skill: 'speaking', prompt: L('Your friend just came back from a trip. Ask three questions (where, how long, how it was).', 'Bạn của bạn vừa đi du lịch về. Hỏi ba câu (ở đâu, bao lâu, thế nào).'),
          question: 'Je suis rentrée hier soir ! Je suis fatiguée mais contente.', reference: 'Ah, super ! Tu es allée où ? Tu es restée combien de temps ? Et c’était comment ?' },
        { id: 'w14d05-s3', kind: 'speak', skill: 'speaking', prompt: L('Show a holiday photo and describe it: where, who, what you did.', 'Cho xem một bức ảnh kỳ nghỉ và mô tả: ở đâu, với ai, bạn đã làm gì.'),
          question: 'Oh, c’est où, cette photo ?', reference: 'C’est à la campagne, chez mes grands-parents. Nous avons fait une promenade et j’ai pris cette photo du paysage. C’est un très bon souvenir !' },
        { id: 'w14d05-s4', kind: 'speak', skill: 'speaking', optional45: true, prompt: L('Answer: have you ever been abroad? Where and when?', 'Trả lời: bạn đã từng ra nước ngoài chưa? Ở đâu và khi nào?'),
          question: 'Tu es déjà parti à l’étranger ?', reference: 'Oui, je suis allé en Thaïlande il y a deux ans, et maintenant j’habite en France !' },
      ],
    },
    {
      id: 'w14d05-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 7, 60: 10 }, outcomes: ['o-ask-trip'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        mcq('w14d05-c1', 'grammar', 'trip-questions', L('The answer is “Trois jours.” The question was:', 'Câu trả lời là “Trois jours.” Câu hỏi là:'), ['Tu es parti quand ?', 'Tu es allé où ?', 'Tu es resté combien de temps ?'], 2, L('combien de temps → trois jours.', 'combien de temps → trois jours.')),
        text('w14d05-c2', 'grammar', 'trip-questions', L('Translate (to a male friend): “Where did you go?”', 'Dịch (nói với bạn nam): “Bạn đã đi đâu?”'), ['Tu es allé où ?', 'Où es-tu allé ?', 'Où est-ce que tu es allé ?', 'Où tu es allé ?'], L('aller: être; tu es allé.', 'aller: être; tu es allé.')),
        text('w14d05-c4', 'grammar', 'passe-compose-etre', L('Complete with partir (Linh speaking about herself and Léa): Nous ___ le 3 août.', 'Hoàn thành với partir (Linh nói về mình và Léa): Nous ___ le 3 août.'), ['sommes parties'], L('Two women: sommes parties.', 'Hai người nữ: sommes parties.'), { frame: 'Nous ___ le 3 août.' }),
        mcq('w14d05-c3', 'vocabulary', 'travel', L('“J’ai pris beaucoup de photos” means…', '“J’ai pris beaucoup de photos” nghĩa là…'), ['I took a lot of photos.', 'I bought a lot of photos.', 'I saw a lot of photos.'], 0, L('prendre une photo = to take a photo.', 'prendre une photo = chụp ảnh.'), { optionsVi: ['Tôi đã chụp rất nhiều ảnh.', 'Tôi đã mua rất nhiều ảnh.', 'Tôi đã xem rất nhiều ảnh.'] }),
      ],
    },
  ],
};

day.provenance.created = '2026-11-30';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-11-30', by: 'Claude (AI acting as French teacher) + automated QA', notes: "One exercise added (14 → 15). Checked: trip questions with être, je suis resté une semaine (no pour), Christmas 2026 dates (25 December a Friday, back on Sunday 27, shop reopening on Tuesday 29), Montmartre, en Thaïlande." };

require('./_culture')(day);
module.exports = day;
