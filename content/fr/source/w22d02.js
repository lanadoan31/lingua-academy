// Week 22 · Day 2 — Listening: irregular future stems; the weather forecast. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-nuage', fr: 'nuage', pos: 'noun', gender: 'm', article: 'le', plural: 'nuages', ipa: 'nɥaʒ', en: 'cloud', vi: 'đám mây',
    ex: { fr: 'Le matin, il y aura des nuages.', en: 'In the morning there will be clouds.', vi: 'Buổi sáng sẽ có mây.' }, note: null },
  { id: 'v-nuageux', fr: 'nuageux / nuageuse', pos: 'adjective', ipa: 'nɥa.ʒø', en: 'cloudy', vi: 'nhiều mây',
    ex: { fr: 'Le ciel sera nuageux demain matin.', en: 'The sky will be cloudy tomorrow morning.', vi: 'Sáng mai trời sẽ nhiều mây.' }, note: L('le ciel = the sky.', 'le ciel = bầu trời.') },
  { id: 'v-vent', fr: 'vent', pos: 'noun', gender: 'm', article: 'le', plural: 'vents', ipa: 'vɑ̃', en: 'wind', vi: 'gió',
    ex: { fr: 'Il y aura du vent sur les collines.', en: 'It will be windy on the hills.', vi: 'Trên các ngọn đồi sẽ có gió.' }, note: L('il y a du vent = it is windy.', 'il y a du vent = trời có gió.') },
  { id: 'v-degre', fr: 'degré', pos: 'noun', gender: 'm', article: 'le', plural: 'degrés', ipa: 'də.gʁe', en: 'degree', vi: 'độ',
    ex: { fr: 'Il fera dix-huit degrés samedi.', en: 'It will be eighteen degrees on Saturday.', vi: 'Thứ bảy trời sẽ 18 độ.' }, note: null },
  { id: 'v-orage', fr: 'orage', pos: 'noun', gender: 'm', article: 'l’', plural: 'orages', ipa: 'ɔ.ʁaʒ', en: 'thunderstorm', vi: 'cơn dông',
    ex: { fr: 'Attention, il y aura des orages ce soir !', en: 'Careful, there will be thunderstorms this evening!', vi: 'Cẩn thận, tối nay sẽ có dông!' }, note: null },
  { id: 'v-ensoleille', fr: 'ensoleillé / ensoleillée', pos: 'adjective', ipa: 'ɑ̃.sɔ.le.je', en: 'sunny', vi: 'nắng, nhiều nắng',
    ex: { fr: 'Un week-end ensoleillé — enfin !', en: 'A sunny weekend — at last!', vi: 'Một cuối tuần đầy nắng — cuối cùng thì!' }, note: L('From le soleil (week 11).', 'Từ le soleil (tuần 11).') },
  { id: 'v-nord', fr: 'nord', pos: 'noun', gender: 'm', article: 'le', plural: 'nords', ipa: 'nɔʁ', en: 'north', vi: 'phía bắc',
    ex: { fr: 'Dans le nord, il pleuvra.', en: 'In the north it will rain.', vi: 'Ở phía bắc trời sẽ mưa.' }, note: null },
  { id: 'v-sud', fr: 'sud', pos: 'noun', gender: 'm', article: 'le', plural: 'suds', ipa: 'syd', en: 'south', vi: 'phía nam',
    ex: { fr: 'Dans le sud, il fera très beau.', en: 'In the south the weather will be lovely.', vi: 'Ở phía nam trời sẽ rất đẹp.' }, note: L('Also l’est (east) and l’ouest (west).', 'Còn có l’est (phía đông) và l’ouest (phía tây).') },
];

const day = {
  ...meta(22, 2, 'a2', L('It will be sunny: the irregular stems', 'Trời sẽ nắng: các gốc bất quy tắc')),
  prerequisites: ['fr-a2-w22-d01'],
  outcomes: [
    { id: 'o-futur-irregular', ...L('Use the common irregular futures: je serai, j’aurai, j’irai, je ferai, je viendrai, je verrai, je pourrai, je devrai.', 'Dùng các dạng tương lai bất quy tắc thông dụng: je serai, j’aurai, j’irai, je ferai, je viendrai, je verrai, je pourrai, je devrai.') },
    { id: 'o-hear-forecast', ...L('Understand a weather forecast: regions, weather, temperatures.', 'Hiểu bản tin dự báo thời tiết: vùng miền, thời tiết, nhiệt độ.') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w22d02-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 5, 60: 7 }, outcomes: ['o-hear-forecast'],
      title: L('New words: the sky tomorrow', 'Từ mới: bầu trời ngày mai'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w22d02-v-match', 'vocabulary', 'weather', L('Match each word with its meaning.', 'Nối mỗi từ với nghĩa của nó.'),
          [['le nuage', L('the cloud', 'đám mây')], ['le vent', L('the wind', 'gió')], ['le degré', L('the degree', 'độ')],
           ['l’orage', L('the thunderstorm', 'cơn dông')], ['ensoleillé', L('sunny', 'nhiều nắng')], ['le nord', L('the north', 'phía bắc')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w22d02-v-e1', 'vocabulary', 'weather', L('Beaucoup de nuages : le ciel est…', 'Nhiều mây: bầu trời…'), ['ensoleillé', 'nuageux', 'nord'], 1, L('nuageux = cloudy.', 'nuageux = nhiều mây.')),
      ],
    },
    {
      id: 'w22d02-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 7, 60: 9 }, outcomes: ['o-futur-irregular'],
      title: L('Grammar: eight stems to learn by heart', 'Ngữ pháp: tám gốc từ cần thuộc lòng'),
      grammarTopic: { id: 'g-futur-irregular', level: 'a2', title: L('Irregular futures: être, avoir, aller, faire, venir, voir, pouvoir, devoir', 'Tương lai bất quy tắc: être, avoir, aller, faire, venir, voir, pouvoir, devoir') },
      steps: [
        info('w22d02-g-i1', L('New stems, same endings', 'Gốc mới, đuôi cũ'), [
          { t: 'p', text: L('The endings never change; only the stem does: être → je serai · avoir → j’aurai · aller → j’irai · faire → je ferai · venir → je viendrai · voir → je verrai · pouvoir → je pourrai · devoir → je devrai. The forecast loves them: il fera beau, il y aura du vent, vous pourrez sortir !', 'Đuôi không bao giờ đổi; chỉ gốc đổi: être → je serai · avoir → j’aurai · aller → j’irai · faire → je ferai · venir → je viendrai · voir → je verrai · pouvoir → je pourrai · devoir → je devrai. Bản tin thời tiết mê chúng: il fera beau, il y aura du vent, vous pourrez sortir !') },
          { t: 'tip', text: L('il y a → il y aura; il pleut → il pleuvra; il faut → il faudra. Three impersonal futures in one breath!', 'il y a → il y aura; il pleut → il pleuvra; il faut → il faudra. Ba dạng tương lai “vô nhân xưng” trong một hơi!') },
        ]),
        mcq('w22d02-g-e1', 'grammar', 'future', L('Demain, il … beau dans le sud. (faire, futur simple)', 'Demain, il … beau dans le sud. (faire, futur simple)'), ['fera', 'ferait', 'fait'], 0, L('faire → je ferai: il fera.', 'faire → je ferai: il fera.')),
        text('w22d02-g-e2', 'grammar', 'future', L('Complete with être in the futur simple: Nous ___ à Grenoble cet été.', 'Hoàn thành với être ở futur simple: Nous ___ à Grenoble cet été.'), ['serons'], L('être → je serai, nous serons.', 'être → je serai, nous serons.'), { frame: 'Nous ___ à Grenoble cet été.' }),
        mcq('w22d02-g-e3', 'grammar', 'future', L('Il y … des orages ce soir. (avoir)', 'Il y … des orages ce soir. (avoir)'), ['aura', 'sera', 'ira'], 0, L('il y a → il y aura.', 'il y a → il y aura.')),
        text('w22d02-g-e4', 'grammar', 'future', L('Complete with aller: Un jour, j’___ au Japon.', 'Hoàn thành với aller: Un jour, j’___ au Japon.'), ['irai'], L('aller → j’irai.', 'aller → j’irai.'), { frame: 'Un jour, j’___ au Japon.' }),
        mcq('w22d02-g-e5', 'grammar', 'future', L('L’année prochaine, tu … venir avec nous au Vietnam ? (pouvoir, futur simple)', 'L’année prochaine, tu … venir avec nous au Vietnam ? (pouvoir, futur simple)'), ['peux', 'pourras', 'pourra'], 1, L('pouvoir → je pourrai: tu pourras.', 'pouvoir → je pourrai: tu pourras.')),
      ],
    },
    {
      id: 'w22d02-listen', type: 'listening', skill: 'listening', minutes: { 45: 15, 60: 20 }, outcomes: ['o-hear-forecast', 'o-futur-irregular'],
      title: L('Listening: the forecast and the picnic', 'Nghe: dự báo thời tiết và buổi dã ngoại'),
      steps: [
        mcq('w22d02-l-a1', 'listening', 'weather', L('Forecast 1. Tomorrow morning in the north?', 'Bản tin 1. Sáng mai ở phía bắc?'), ['Sun', 'Snow', 'Rain'], 2, L('il pleuvra dans le nord.', 'il pleuvra dans le nord.'), { audio: 'Demain matin, il pleuvra dans le nord.', optionsVi: ['Nắng', 'Tuyết', 'Mưa'] }),
        mcq('w22d02-l-a2', 'listening', 'weather', L('Forecast 2. The temperature in the south?', 'Bản tin 2. Nhiệt độ ở phía nam?'), ['8 degrés', '18 degrés', '28 degrés'], 1, L('dix-huit degrés.', 'dix-huit degrés.'), { audio: 'Dans le sud, il fera beau : dix-huit degrés à Marseille.' }),
        mcq('w22d02-l-a3', 'listening', 'weather', L('Forecast 3. What about the evening?', 'Bản tin 3. Buổi tối thế nào?'), ['Wind', 'Clouds only', 'Thunderstorms'], 2, L('il y aura des orages.', 'il y aura des orages.'), { audio: 'Attention : le soir, il y aura des orages sur les montagnes.', optionsVi: ['Gió', 'Chỉ có mây', 'Dông'] }),
        { id: 'w22d02-l-d1', kind: 'dialogue', heading: L('Le pique-nique de dimanche', 'Le pique-nique de dimanche'), context: L('Thursday evening. The friends plan Sunday’s picnic at the Tête d’Or — if the sky agrees.', 'Tối thứ năm. Hội bạn lên kế hoạch dã ngoại chủ nhật ở Tête d’Or — nếu ông trời đồng ý.'), lines: [
          { sp: 'Léa', fr: 'Alors, la météo de dimanche ? Quelqu’un l’a regardée ?', en: 'So, Sunday’s forecast? Has anyone looked at it?', vi: 'Nào, dự báo chủ nhật thế nào? Có ai xem chưa?' },
          { sp: 'Hugo', fr: 'Oui ! Le matin, le ciel sera nuageux, mais l’après-midi, il fera beau : vingt degrés, pas de vent.', en: 'Yes! In the morning the sky will be cloudy, but in the afternoon it will be lovely: twenty degrees, no wind.', vi: 'Rồi! Buổi sáng trời sẽ nhiều mây, nhưng chiều sẽ đẹp: hai mươi độ, không gió.' },
          { sp: 'Mei', fr: 'Parfait ! Yuki viendra avec nous — elle verra enfin le grand parc.', en: 'Perfect! Yuki will come with us — she will finally see the big park.', vi: 'Tuyệt! Yuki sẽ đi cùng — cuối cùng cô ấy sẽ được thấy công viên lớn.' },
          { sp: 'Minh', fr: 'J’apporterai la musique, et Léa fera son gâteau — tu le feras, Léa ?', en: 'I’ll bring the music, and Léa will make her cake — you’ll make it, Léa?', vi: 'Tớ sẽ mang nhạc, còn Léa sẽ làm bánh — cậu làm chứ, Léa?' },
          { sp: 'Léa', fr: 'Je le ferai ! Et s’il pleut, on ira chez moi : il y aura de la place pour tout le monde.', en: 'I’ll make it! And if it rains, we’ll go to my place: there will be room for everyone.', vi: 'Làm chứ! Và nếu trời mưa, cả hội sẽ về nhà tớ: sẽ đủ chỗ cho tất cả.' },
          { sp: 'Hugo', fr: 'Il ne pleuvra pas. Mais le soir, il y aura peut-être un orage — nous devrons partir avant 19 h.', en: 'It won’t rain. But in the evening there may be a thunderstorm — we will have to leave before 7.', vi: 'Không mưa đâu. Nhưng tối có thể có dông — mình sẽ phải về trước 19 giờ.' }],
          glossary: [['le pique-nique', L('the picnic', 'buổi dã ngoại')], ['la place', L('room, space (week 9)', 'chỗ (tuần 9)')]] },
        mcq('w22d02-l-q1', 'listening', 'weather', L('Sunday afternoon will be…', 'Chiều chủ nhật trời sẽ…'), ['Cloudy and windy', 'Stormy', 'Lovely, twenty degrees'], 2, L('il fera beau : vingt degrés, pas de vent.', 'il fera beau : vingt degrés, pas de vent.'), { optionsVi: ['Nhiều mây và gió', 'Có dông', 'Đẹp, hai mươi độ'] }),
        mcq('w22d02-l-q2', 'listening', 'future', L('« Elle verra enfin le grand parc » — verra comes from…', '« Elle verra enfin le grand parc » — verra là của động từ…'), ['venir', 'vouloir', 'voir'], 2, L('voir → je verrai: elle verra.', 'voir → je verrai: elle verra.')),
        mcq('w22d02-l-q3', 'listening', 'future', L('What is plan B if it rains?', 'Kế hoạch B nếu trời mưa là gì?'), ['Léa’s place', 'The café', 'Another Sunday'], 0, L('on ira chez moi.', 'on ira chez moi.'), { optionsVi: ['Nhà Léa', 'Quán cà phê', 'Chủ nhật khác'] }),
        mcq('w22d02-l-q4', 'listening', 'future', L('Why will they have to leave before 7?', 'Vì sao họ sẽ phải về trước 19 giờ?'), ['The park closes', 'A possible evening thunderstorm', 'Yuki works'], 1, L('le soir, il y aura peut-être un orage.', 'le soir, il y aura peut-être un orage.'), { optionsVi: ['Công viên đóng cửa', 'Tối có thể có dông', 'Yuki đi làm'] }),
        dictation('w22d02-l-dict1', 'Demain, il fera beau et il y aura du soleil.', L('fera (faire) + il y aura (avoir).', 'fera (faire) + il y aura (avoir).')),
      ],
    },
    {
      id: 'w22d02-pron', type: 'pronunciation', skill: 'pronunciation', minutes: { 45: 8, 60: 10 }, outcomes: ['o-futur-irregular'],
      title: L('Pronunciation: the double r of the future', 'Phát âm: âm r đôi của thì tương lai'),
      steps: [
        info('w22d02-p-i1', L('verra, pourra: two r’s, one sound', 'verra, pourra: hai chữ r, một âm'), [
          { t: 'p', text: L('voir and pouvoir write a double r in the future, but you say a single [ʁ]: je verrai [vɛ.ʁe], je pourrai [pu.ʁe]. Don’t confuse je verrai (will see) with le verre (the glass)! And hear the pair: je ferai [fə.ʁe] (future) vs je fais [fɛ] (present).', 'voir và pouvoir viết hai chữ r ở tương lai, nhưng chỉ đọc một âm [ʁ]: je verrai [vɛ.ʁe], je pourrai [pu.ʁe]. Đừng nhầm je verrai (sẽ thấy) với verre (cái ly)! Và nghe cặp: je ferai [fə.ʁe] (tương lai) và je fais [fɛ] (hiện tại).') },
          { t: 'tip', text: L('Say the ladder aloud: je serai · j’aurai · j’irai · je ferai · je viendrai · je verrai · je pourrai · je devrai.', 'Hãy đọc to chuỗi: je serai · j’aurai · j’irai · je ferai · je viendrai · je verrai · je pourrai · je devrai.') },
        ]),
        mcq('w22d02-p-e1', 'pronunciation', 'future', L('Listen. Present or future?', 'Nghe. Hiện tại hay tương lai?'), ['je fais (present)', 'je ferai (future)'], 1, L('[fə.ʁe]: the future.', '[fə.ʁe]: thì tương lai.'), { audio: 'Je ferai le gâteau dimanche.', optionsVi: ['je fais (hiện tại)', 'je ferai (tương lai)'] }),
        mcq('w22d02-p-e2', 'pronunciation', 'future', L('Listen. voir or venir?', 'Nghe. voir hay venir?'), ['elle verra (voir)', 'elle viendra (venir)'], 1, L('[vjɛ̃.dʁa]: viendra.', '[vjɛ̃.dʁa]: viendra.'), { audio: 'Yuki viendra avec nous dimanche.' }),
        mcq('w22d02-p-e3', 'pronunciation', 'future', L('Listen. Which future?', 'Nghe. Dạng tương lai nào?'), ['il y aura', 'il ira', 'il sera'], 0, L('[i.li.jo.ʁa]: il y aura.', '[i.li.jo.ʁa]: il y aura.'), { audio: 'Ce soir, il y aura du vent.' }),
        dictation('w22d02-p-dict1', 'Nous pourrons sortir, mais nous devrons partir tôt.', L('nous pourrons, nous devrons: double r, then d-v-r.', 'nous pourrons, nous devrons: r đôi, rồi d-v-r.')),
      ],
    },
    {
      id: 'w22d02-produce', type: 'production', skill: 'speaking', minutes: { 45: 5, 60: 7 }, outcomes: ['o-hear-forecast'],
      title: L('Speaking and writing: your forecast', 'Nói và viết: bản tin của bạn'),
      steps: [
        { id: 'w22d02-s1', kind: 'speak', skill: 'speaking',
          prompt: L('Give tomorrow’s forecast for your region like a presenter: morning, afternoon, temperature, one warning.', 'Hãy đọc bản tin thời tiết ngày mai cho vùng của bạn như một phát thanh viên: sáng, chiều, nhiệt độ, một cảnh báo.'),
          question: 'Et maintenant, la météo de demain !', reference: 'Bonjour ! Demain matin, le ciel sera nuageux et il y aura du vent. L’après-midi, il fera beau : vingt-deux degrés. Mais attention : le soir, il y aura des orages dans le nord !' },
        { id: 'w22d02-w1', kind: 'write', skill: 'writing', optional45: true,
          prompt: L('Write two sentences to a friend about Sunday: the forecast, and your plan B with si + present.', 'Viết hai câu cho một người bạn về chủ nhật: dự báo, và kế hoạch B với si + hiện tại.'),
          model: 'Dimanche, il fera beau et nous pourrons manger au parc. S’il pleut, on ira chez moi !',
          hints: [{ re: '(?<![a-zà-ÿœ])(fera|sera|aura|pleuvra|pourrons|irons|ira)(?![a-zà-ÿœ])', label: L('An irregular future.', 'Đã có tương lai bất quy tắc.'), miss: L('Use il fera, il y aura…', 'Dùng il fera, il y aura…') },
            { re: "(?<![a-zà-ÿœ])[Ss]['’]il (pleut|fait)(?![a-zà-ÿœ])", label: L('si + present.', 'Đã có si + hiện tại.'), miss: L('A plan B: s’il pleut, on ira…', 'Kế hoạch B: s’il pleut, on ira…') }],
          checklist: [L('si + present, then the future.', 'si + hiện tại, rồi đến tương lai.'), L('si + il → s’il.', 'si + il → s’il.')] },
      ],
    },
    {
      id: 'w22d02-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 5, 60: 7 }, outcomes: ['o-futur-irregular'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        mcq('w22d02-c1', 'grammar', 'future', L('L’été prochain, Bastien nous … chez sa grand-mère. (inviter)', 'Hè tới, Bastien sẽ … chúng ta đến nhà bà cậu ấy. (inviter)'), ['invitera', 'viendra', 'ira'], 0, L('inviter → invitera.', 'inviter → invitera.')),
        text('w22d02-c2', 'grammar', 'future', L('Complete with devoir in the futur simple: Nous ___ partir avant l’orage.', 'Hoàn thành với devoir ở futur simple: Nous ___ partir avant l’orage.'), ['devrons'], L('devoir → je devrai: nous devrons.', 'devoir → je devrai: nous devrons.'), { frame: 'Nous ___ partir avant l’orage.' }),
        mcq('w22d02-c3', 'grammar', 'weather', L('Review from week 11: Aujourd’hui, il … beau. (present!)', 'Ôn tuần 11: Aujourd’hui, il … beau. (hiện tại!)'), ['fait', 'fera', 'faisait'], 0, L('Today, now: il fait beau.', 'Hôm nay, bây giờ: il fait beau.')),
      ],
    },
  ],
};

day.provenance.created = '2026-11-30';

day.provenance.created = '2026-11-30';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-11-30', by: 'Claude (AI acting as French teacher) + automated QA', notes: "Stem fragments (ser-, aur-, viendr-…) in explanations replaced with full conjugated forms; ferai transcribed [fə.ʁe] in the pronunciation note; a pouvoir gap-fill where the present was also correct re-anchored with L'année prochaine; joke options replaced with real forms; 'degrees' options rewritten in French." };

require('./_culture')(day);
module.exports = day;
