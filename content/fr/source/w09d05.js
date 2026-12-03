// Week 9 · Day 5 — Speaking: asking the way and getting around (en bus, à pied). AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-apied', fr: 'à pied', pos: 'expression', ipa: 'a pje', en: 'on foot', vi: 'đi bộ',
    ex: { fr: 'Je vais au travail à pied.', en: 'I walk to work.', vi: 'Tôi đi bộ đi làm.' }, note: L('C’est à dix minutes à pied = It’s a ten-minute walk.', 'C’est à dix minutes à pied = Đi bộ mất mười phút.') },
  { id: 'v-metro', fr: 'métro', pos: 'noun', gender: 'm', article: 'le', plural: 'métros', ipa: 'me.tʁo', en: 'underground, metro, subway', vi: 'tàu điện ngầm',
    ex: { fr: 'Je prends le métro à la gare.', en: 'I take the metro at the station.', vi: 'Tôi đi tàu điện ngầm ở nhà ga.' }, note: L('une station de métro = a metro station.', 'une station de métro = một ga tàu điện ngầm.') },
  { id: 'v-bus', fr: 'bus', pos: 'noun', gender: 'm', article: 'le', plural: 'bus', ipa: 'bys', en: 'bus', vi: 'xe buýt',
    ex: { fr: 'Le bus passe toutes les dix minutes.', en: 'The bus comes every ten minutes.', vi: 'Cứ mười phút lại có một chuyến xe buýt.' }, note: L('The s is pronounced: [bys]. Plural: les bus (no change).', 'Chữ s được đọc: [bys]. Số nhiều: les bus (không đổi).') },
  { id: 'v-tramway', fr: 'tramway', pos: 'noun', gender: 'm', article: 'le', plural: 'tramways', ipa: 'tʁam.wɛ', en: 'tram', vi: 'tàu điện (trên mặt đất)',
    ex: { fr: 'Il y a un tramway devant l’université.', en: 'There is a tram in front of the university.', vi: 'Có tàu điện trước trường đại học.' }, note: L('People usually say le tram [tʁam].', 'Người ta thường nói le tram [tʁam].') },
  { id: 'v-arret', fr: 'arrêt', pos: 'noun', gender: 'm', article: 'l’', plural: 'arrêts', ipa: 'a.ʁɛ', en: 'stop (bus or tram stop)', vi: 'trạm dừng, bến (xe buýt, tàu điện)',
    ex: { fr: 'L’arrêt de bus est en face de la poste.', en: 'The bus stop is opposite the post office.', vi: 'Trạm xe buýt ở đối diện bưu điện.' }, note: L('un arrêt de bus, but une station de métro.', 'un arrêt de bus, nhưng une station de métro.') },
  { id: 'v-ticket', fr: 'ticket', pos: 'noun', gender: 'm', article: 'le', plural: 'tickets', ipa: 'ti.kɛ', en: 'ticket (bus, metro)', vi: 'vé (xe buýt, tàu điện)',
    ex: { fr: 'Un ticket, s’il vous plaît.', en: 'One ticket, please.', vi: 'Cho tôi một vé.' }, note: L('For a train, a concert or a plane: un billet. You will also hear un billet de métro.', 'Vé tàu hỏa, vé hòa nhạc, vé máy bay: un billet. Bạn cũng sẽ nghe un billet de métro.') },
  { id: 'v-perdu', fr: 'perdu', pos: 'adjective', ipa: 'pɛʁ.dy', en: 'lost', vi: 'bị lạc',
    ex: { fr: 'Excusez-moi, je suis perdue.', en: 'Excuse me, I’m lost.', vi: 'Xin lỗi, tôi bị lạc đường.' }, note: L('A woman says je suis perdue (-e, same sound).', 'Phụ nữ nói je suis perdue (thêm -e, đọc như nhau).') },
  { id: 'v-plan', fr: 'plan', pos: 'noun', gender: 'm', article: 'le', plural: 'plans', ipa: 'plɑ̃', en: 'map (of a town); plan', vi: 'bản đồ (thành phố); kế hoạch',
    ex: { fr: 'Vous avez un plan de la ville ?', en: 'Do you have a map of the town?', vi: 'Anh/chị có bản đồ thành phố không?' }, note: L('A map of a country = une carte.', 'Bản đồ một nước = une carte.') },
];

const day = {
  ...meta(9, 5, 'a1', L('Excuse me, how do I get to…? Asking the way', 'Xin lỗi, đi đến… thế nào? Hỏi đường')),
  prerequisites: ['fr-a1-w09-d04'],
  outcomes: [
    { id: 'o-ask-way', ...L('Ask the way politely and understand the answer.', 'Hỏi đường lịch sự và hiểu câu trả lời.') },
    { id: 'o-transport', ...L('Say how you travel: en bus, en métro, à pied, à vélo.', 'Nói bạn đi lại bằng gì: en bus, en métro, à pied, à vélo.') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w09d05-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 6, 60: 8 }, outcomes: ['o-transport'],
      title: L('New words: getting around', 'Từ mới: đi lại'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w09d05-v-match', 'vocabulary', 'transport', L('Match each word with its meaning.', 'Nối mỗi từ với nghĩa của nó.'),
          [['à pied', L('on foot', 'đi bộ')], ['le métro', L('the metro', 'tàu điện ngầm')], ['l’arrêt', L('the stop', 'trạm dừng')],
           ['le ticket', L('the ticket', 'vé')], ['perdu', L('lost', 'bị lạc')], ['le plan', L('the town map', 'bản đồ thành phố')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w09d05-v-e1', 'vocabulary', 'transport', L('How is “bus” pronounced in French?', '“bus” trong tiếng Pháp đọc thế nào?'), ['[bys], with the s', '[by], without the s', 'like English “bus”'], 0, L('[bys]: the final s is pronounced.', '[bys]: chữ s cuối được đọc.'), { optionsVi: ['[bys], có đọc s', '[by], không đọc s', 'như “bus” tiếng Anh'] }),
      ],
    },
    {
      id: 'w09d05-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 9, 60: 12 }, outcomes: ['o-ask-way', 'o-transport'],
      title: L('Grammar: en bus, à pied; asking the way', 'Ngữ pháp: en bus, à pied; hỏi đường'),
      grammarTopic: { id: 'g-transport-way', level: 'a1', title: L('Means of transport (en / à); asking the way', 'Phương tiện đi lại (en / à); hỏi đường') },
      steps: [
        info('w09d05-g-i1', L('en bus or à pied?', 'en bus hay à pied?'), [
          { t: 'objective', text: L('By the end of this lesson you can ask the way and say how you get around.', 'Cuối bài, bạn có thể hỏi đường và nói bạn đi lại bằng gì.') },
          { t: 'table', head: [L('Preposition', 'Giới từ'), L('Transport', 'Phương tiện'), L('Example', 'Ví dụ')], rows: [
            ['en', L('inside a vehicle: bus, métro, tram, voiture, train', 'ngồi bên trong xe: bus, métro, tram, voiture, train'), 'Je vais au travail en métro.'],
            ['à', L('on top of it, or your feet: vélo, pied', 'ngồi trên, hoặc đi bằng chân: vélo, pied'), 'Elle va à l’université à vélo. Je rentre à pied.']] },
          { t: 'p', text: L('With prendre, use le / la: Je prends le bus. Nous prenons le métro.', 'Với prendre, dùng le / la: Je prends le bus. Nous prenons le métro.') },
          { t: 'tip', text: L('You will also hear en vélo in everyday speech; à vélo is the form to learn.', 'Bạn cũng sẽ nghe en vélo trong văn nói hằng ngày; à vélo là dạng nên học.') },
        ]),
        info('w09d05-g-i2', L('Asking the way', 'Hỏi đường'), [
          { t: 'examples', rows: [
            ['Pardon, madame. Pour aller à la gare, s’il vous plaît ?', L('Excuse me. How do I get to the station, please?', 'Xin lỗi bà. Cho hỏi đường đến nhà ga ạ?')],
            ['Excusez-moi, où est l’arrêt de bus ?', L('Excuse me, where is the bus stop?', 'Xin lỗi, trạm xe buýt ở đâu?')],
            ['Est-ce qu’il y a une station de métro près d’ici ?', L('Is there a metro station near here?', 'Gần đây có ga tàu điện ngầm không?')],
            ['C’est loin ? — Non, c’est à cinq minutes à pied.', L('Is it far? — No, it’s a five-minute walk.', 'Có xa không? — Không, đi bộ năm phút.')],
            ['Je suis perdu. / Je suis perdue.', L('I’m lost. (man / woman)', 'Tôi bị lạc. (nam / nữ)')]] },
          { t: 'p', text: L('Pour aller à… ? (literally “to go to…?”) is the most common way to ask. Remember à + le = au: Pour aller au musée ?', 'Pour aller à… ? (nghĩa đen “để đi đến…?”) là cách hỏi phổ biến nhất. Nhớ à + le = au: Pour aller au musée ?') },
          { t: 'mistakes', rows: [
            ['Je vais en pied.', 'Je vais à pied.', L('à pied (on foot).', 'à pied (đi bộ).')],
            ['Je prends métro.', 'Je prends le métro.', L('prendre + le / la.', 'prendre + le / la.')],
            ['Pour aller à le musée ?', 'Pour aller au musée ?', L('à + le = au.', 'à + le = au.')]] },
        ]),
        mcq('w09d05-g-e1', 'grammar', 'transport', L('Je vais au travail … bus.', 'Je vais au travail … bus.'), ['en', 'à', 'au'], 0, L('Inside a vehicle: en bus.', 'Ngồi trong xe: en bus.')),
        mcq('w09d05-g-e2', 'grammar', 'transport', L('Elle rentre … pied.', 'Elle rentre … pied.'), ['en', 'au', 'à'], 2, L('à pied.', 'à pied.')),
        text('w09d05-g-e3', 'grammar', 'transport', L('Complete: Nous prenons ___ métro.', 'Hoàn thành: Nous prenons ___ métro.'), ['le'], L('prendre le métro.', 'prendre le métro.'), { frame: 'Nous prenons ___ métro.' }),
        text('w09d05-g-e4', 'grammar', 'aller', L('Complete: Pour aller ___ musée, s’il vous plaît ?', 'Hoàn thành: Pour aller ___ musée, s’il vous plaît ?'), ['au'], L('à + le musée = au musée.', 'à + le musée = au musée.'), { frame: 'Pour aller ___ musée, s’il vous plaît ?' }),
        text('w09d05-g-e5', 'grammar', 'transport', L('Translate: “Is it far?”', 'Dịch: “Có xa không?”'), ['C’est loin ?', 'Est-ce que c’est loin ?', 'Est-ce loin ?'], L('C’est loin ?', 'C’est loin ?')),
        order('w09d05-g-e6', 'grammar', 'transport', L('Put the words in order: “Excuse me, where is the bus stop?”', 'Sắp xếp các từ: “Xin lỗi, trạm xe buýt ở đâu?”'),
          ['Excusez-moi', 'où', 'est', 'l’arrêt', 'de', 'bus'], L('Excusez-moi, où est l’arrêt de bus ?', 'Excusez-moi, où est l’arrêt de bus ?'), ['bus', 'est', 'de', 'Excusez-moi', 'l’arrêt', 'où']),
      ],
    },
    {
      id: 'w09d05-listen', type: 'listening', skill: 'listening', minutes: { 45: 9, 60: 12 }, outcomes: ['o-ask-way', 'o-transport'],
      title: L('Listening: on the way to Mei’s', 'Nghe: trên đường đến nhà Mei'),
      steps: [
        { id: 'w09d05-l-d1', kind: 'dialogue', heading: L('At the Croix-Rousse metro station', 'Ở ga tàu điện ngầm Croix-Rousse'), context: L('On Saturday, Minh visits Mei. He comes out of the metro and asks an older woman the way.', 'Thứ bảy, Minh đến thăm Mei. Anh ra khỏi ga tàu điện ngầm và hỏi đường một bà lớn tuổi.'), lines: [
          { sp: 'Minh', fr: 'Pardon, madame. Je cherche la rue des Tisserands, s’il vous plaît.', en: 'Excuse me. I’m looking for rue des Tisserands, please.', vi: 'Xin lỗi bà. Cháu đang tìm phố Tisserands ạ.' },
          { sp: 'Femme', fr: 'La rue des Tisserands… Vous traversez le boulevard et vous prenez la deuxième rue à gauche.', en: 'Rue des Tisserands… You cross the boulevard and take the second street on the left.', vi: 'Phố Tisserands à… Cháu đi qua đại lộ rồi rẽ vào phố thứ hai bên trái.' },
          { sp: 'Minh', fr: 'C’est loin ?', en: 'Is it far?', vi: 'Có xa không ạ?' },
          { sp: 'Femme', fr: 'Non, c’est à cinq minutes à pied. Il y a une boulangerie au coin de la rue.', en: 'No, it’s a five-minute walk. There’s a bakery on the corner of the street.', vi: 'Không, đi bộ năm phút thôi. Có một tiệm bánh mì ở góc phố.' },
          { sp: 'Minh', fr: 'Merci beaucoup, madame !', en: 'Thank you very much!', vi: 'Cháu cảm ơn bà nhiều ạ!' },
          { sp: 'Femme', fr: 'De rien. Bonne journée !', en: 'You’re welcome. Have a good day!', vi: 'Không có gì. Chúc cháu một ngày tốt lành!' }],
          glossary: [['je cherche', L('I’m looking for (chercher)', 'tôi đang tìm (chercher)')], ['le boulevard', L('the boulevard, wide avenue', 'đại lộ')]] },
        mcq('w09d05-l-q1', 'listening', 'directions', L('Which way does Minh go?', 'Minh đi đường nào?'), ['Straight on, then the first on the right', 'Cross the boulevard, then the second on the left', 'Take the bus'], 1,
          L('Vous traversez le boulevard et vous prenez la deuxième rue à gauche.', 'Vous traversez le boulevard et vous prenez la deuxième rue à gauche.'), { optionsVi: ['Đi thẳng, rồi phố đầu tiên bên phải', 'Qua đại lộ, rồi phố thứ hai bên trái', 'Đi xe buýt'] }),
        mcq('w09d05-l-q2', 'listening', 'transport', L('Is it far?', 'Có xa không?'), ['Yes, take the metro', 'No, five minutes on foot', 'No, two minutes by bus'], 1, L('c’est à cinq minutes à pied.', 'c’est à cinq minutes à pied.'), { optionsVi: ['Có, phải đi tàu điện ngầm', 'Không, đi bộ năm phút', 'Không, hai phút đi xe buýt'] }),
        mcq('w09d05-l-q3', 'listening', 'prepositions', L('What is on the corner of the street?', 'Ở góc phố có gì?'), ['A pharmacy', 'A bakery', 'A bus stop'], 1, L('une boulangerie au coin de la rue.', 'une boulangerie au coin de la rue.'), { optionsVi: ['Một hiệu thuốc', 'Một tiệm bánh mì', 'Một trạm xe buýt'] }),
        { id: 'w09d05-l-d2', kind: 'dialogue', heading: L('How do you get to work?', 'Bạn đi làm bằng gì?'), context: L('After class, Anna asks Sofia how she gets to the hospital.', 'Sau giờ học, Anna hỏi Sofia đi đến bệnh viện bằng gì.'), lines: [
          { sp: 'Anna', fr: 'Sofia, tu vas à l’hôpital en voiture ?', en: 'Sofia, do you go to the hospital by car?', vi: 'Sofia, bạn đến bệnh viện bằng ô tô à?' },
          { sp: 'Sofia', fr: 'Non, je n’ai pas de voiture ! Je prends le métro, puis le bus.', en: 'No, I don’t have a car! I take the metro, then the bus.', vi: 'Không, mình không có ô tô! Mình đi tàu điện ngầm, rồi đi xe buýt.' },
          { sp: 'Anna', fr: 'C’est long ?', en: 'Is it long?', vi: 'Có lâu không?' },
          { sp: 'Sofia', fr: 'Trente minutes. Mais après le travail de nuit, à sept heures du matin, je rentre à vélo. C’est agréable !', en: 'Thirty minutes. But after the night shift, at seven in the morning, I cycle home. It’s nice!', vi: 'Ba mươi phút. Nhưng sau ca đêm, lúc bảy giờ sáng, mình đạp xe về nhà. Dễ chịu lắm!' }],
          glossary: [['puis', L('then', 'rồi, sau đó')], ['long', L('long', 'dài, lâu')]] },
        mcq('w09d05-l-q4', 'listening', 'transport', L('How does Sofia go to the hospital?', 'Sofia đến bệnh viện bằng gì?'), ['By car', 'By metro, then bus', 'On foot'], 1, L('Je prends le métro, puis le bus.', 'Je prends le métro, puis le bus.'), { optionsVi: ['Bằng ô tô', 'Bằng tàu điện ngầm, rồi xe buýt', 'Đi bộ'] }),
        mcq('w09d05-l-q5', 'listening', 'transport', L('How does she go home after a night shift?', 'Sau ca đêm cô ấy về nhà bằng gì?'), ['By bike', 'By tram', 'By bus'], 0, L('je rentre à vélo.', 'je rentre à vélo.'), { optionsVi: ['Bằng xe đạp', 'Bằng tàu điện', 'Bằng xe buýt'] }),
        { id: 'w09d05-l-rep', kind: 'repeat', heading: L('Listen and repeat', 'Nghe và nhắc lại'), items: [
          { fr: 'Pour aller à la gare, s’il vous plaît ?', ipa: 'puʁ a.le a la ɡaʁ sil vu plɛ' }, { fr: 'C’est loin ?', ipa: 'sɛ lwɛ̃' },
          { fr: 'Je suis perdu.', ipa: 'ʒə sɥi pɛʁ.dy' }, { fr: 'Je prends le bus.', ipa: 'ʒə pʁɑ̃ lə bys' }] },
      ],
    },
    {
      id: 'w09d05-speak', type: 'production', skill: 'speaking', minutes: { 45: 14, 60: 18 }, outcomes: ['o-ask-way', 'o-transport'],
      title: L('Speaking: asking the way', 'Nói: hỏi đường'),
      steps: [
        { id: 'w09d05-s1', kind: 'speak', skill: 'speaking', prompt: L('Stop a woman in the street. Ask her how to get to the station, and whether it is far.', 'Hỏi một người phụ nữ trên phố. Hỏi đường đến nhà ga, và có xa không.'),
          question: 'Oui, bonjour ?', reference: 'Pardon, madame. Pour aller à la gare, s’il vous plaît ? C’est loin ?' },
        { id: 'w09d05-s2', kind: 'speak', skill: 'speaking', prompt: L('You are lost. Say so and ask if there is a metro station near here.', 'Bạn bị lạc. Hãy nói vậy và hỏi gần đây có ga tàu điện ngầm không.'),
          question: 'Ça va ? Vous cherchez quelque chose ?', reference: 'Oui, je suis perdu. Est-ce qu’il y a une station de métro près d’ici ?' },
        { id: 'w09d05-s3', kind: 'speak', skill: 'speaking', prompt: L('A classmate asks how you go to class. Answer with two means of transport.', 'Một bạn cùng lớp hỏi bạn đi học bằng gì. Trả lời với hai phương tiện.'),
          question: 'Tu vas en cours comment ?', reference: 'Je vais en cours en bus. Le soir, je rentre à pied.' },
        { id: 'w09d05-s4', kind: 'speak', skill: 'speaking', optional45: true, prompt: L('At the ticket office, buy two metro tickets and ask the price.', 'Ở quầy bán vé, mua hai vé tàu điện ngầm và hỏi giá.'),
          question: 'Bonjour !', reference: 'Bonjour ! Deux tickets de métro, s’il vous plaît. C’est combien ?' },
      ],
    },
    {
      id: 'w09d05-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 7, 60: 10 }, outcomes: ['o-transport'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        match('w09d05-c1', 'grammar', 'transport', L('Match each transport with its preposition.', 'Nối mỗi phương tiện với giới từ của nó.'),
          [['le bus', L('en bus', 'en bus')], ['le vélo', L('à vélo', 'à vélo')], ['le pied', L('à pied', 'à pied')], ['la voiture', L('en voiture', 'en voiture')]],
          L('en for inside a vehicle; à for vélo and pied.', 'en khi ngồi trong xe; à với vélo và pied.')),
        mcq('w09d05-c2', 'vocabulary', 'transport', L('A metro ticket = un … de métro', 'Vé tàu điện ngầm = un … de métro'), ['ticket', 'plan', 'arrêt'], 0, L('un ticket de métro. (le plan = the map; l’arrêt = the stop)', 'un ticket de métro. (le plan = bản đồ; l’arrêt = trạm dừng)')),
        mcq('w09d05-c3', 'grammar', 'il-y-a', L('Review from day 4: … une station de métro près d’ici ?', 'Ôn ngày 4: … une station de métro près d’ici ?'), ['Est-ce qu’il y a', 'C’est', 'Il est'], 0, L('Asking if something exists: est-ce qu’il y a.', 'Hỏi có cái gì không: est-ce qu’il y a.')),
      ],
    },
  ],
};

day.provenance.created = '2026-11-30';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-11-30', by: 'Claude (AI acting as French teacher) + automated QA', notes: "“billet” removed as a wrong option for a metro ticket (un billet de métro is also heard); the vocabulary note now says so. The woman Minh asks the way is now described as older, to match the Vietnamese cháu / bà. Checked: en + vehicle, à pied / à vélo (en vélo heard in speech); prendre le / la; un arrêt de bus vs une station de métro; bus [bys]; tramway [tʁam.wɛ]; perdu / perdue." };

require('./_culture')(day);
module.exports = day;
