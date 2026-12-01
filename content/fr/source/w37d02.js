// Week 37 · Day 2 — Listening and pronunciation: hearing the gérondif (en‿arrivant, -ant vs silent -ent); Linh lands in Hanoi and compares. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-klaxon', fr: 'klaxon', pos: 'noun', gender: 'm', article: 'le', plural: 'klaxons', ipa: 'klak.sɔn', en: 'horn (of a car or motorbike)', vi: 'còi xe',
    ex: { fr: 'À Hanoï, on entend des klaxons partout.', en: 'In Hanoi you hear horns everywhere.', vi: 'Ở Hà Nội, đâu đâu cũng nghe tiếng còi xe.' }, note: null },
  { id: 'v-klaxonner', fr: 'klaxonner', pos: 'verb', ipa: 'klak.sɔ.ne', en: 'to honk (the horn)', vi: 'bấm còi',
    ex: { fr: 'En France, en ville, on klaxonne seulement en cas de danger.', en: 'In France, in town, you honk only in case of danger.', vi: 'Ở Pháp, trong thành phố, người ta chỉ bấm còi khi có nguy hiểm.' }, note: null },
  { id: 'v-climatisation', fr: 'climatisation', pos: 'noun', gender: 'f', article: 'la', plural: 'climatisations', ipa: 'kli.ma.ti.za.sjɔ̃', en: 'air conditioning', vi: 'điều hòa (không khí)',
    ex: { fr: 'Il fait trente-six degrés : vive la climatisation !', en: 'It’s thirty-six degrees: long live air conditioning!', vi: 'Trời ba mươi sáu độ: điều hòa muôn năm!' }, note: L('Everyday: la clim.', 'Cách nói hằng ngày: la clim.') },
  { id: 'v-trottoir', fr: 'trottoir', pos: 'noun', gender: 'm', article: 'le', plural: 'trottoirs', ipa: 'tʁɔ.twaʁ', en: 'pavement, sidewalk', vi: 'vỉa hè',
    ex: { fr: 'À Hanoï, on mange sur le trottoir, sur de petits tabourets.', en: 'In Hanoi people eat on the pavement, on little stools.', vi: 'Ở Hà Nội, người ta ăn trên vỉa hè, ngồi ghế đẩu nhỏ.' }, note: null },
  { id: 'v-s-habituer', fr: 's’habituer (à)', pos: 'verb', ipa: 'sa.bi.tɥe', en: 'to get used (to)', vi: 'quen (với)',
    ex: { fr: 'Je me suis habituée au calme de Lyon.', en: 'I got used to the calm of Lyon.', vi: 'Mình đã quen với sự yên tĩnh của Lyon.' }, note: L('From l’habitude. Passé composé with être: elle s’est habituée.', 'Từ l’habitude. Passé composé với être: elle s’est habituée.') },
  { id: 'v-etonnant', fr: 'étonnant / étonnante', pos: 'adjective', ipa: 'e.tɔ.nɑ̃ / e.tɔ.nɑ̃t', en: 'surprising, amazing', vi: 'đáng ngạc nhiên',
    ex: { fr: 'C’est étonnant : dans ma propre ville, je suis une touriste !', en: 'It’s amazing: in my own city, I’m a tourist!', vi: 'Thật lạ: ở chính thành phố của mình, mình lại thành khách du lịch!' }, note: null },
  { id: 'v-choc-culturel', fr: 'choc culturel', pos: 'noun', gender: 'm', article: 'le', plural: 'chocs culturels', ipa: 'ʃɔk kyl.ty.ʁɛl', en: 'culture shock', vi: 'sốc văn hóa',
    ex: { fr: 'Le choc culturel, parfois, c’est en rentrant chez soi.', en: 'Culture shock sometimes happens when you go back home.', vi: 'Sốc văn hóa, đôi khi, lại xảy ra khi trở về nhà.' }, note: null },
];

const day = {
  ...meta(37, 2, 'b1', L('Back in Hanoi: hearing en + -ant', 'Về đến Hà Nội: nghe en + -ant')),
  prerequisites: ['fr-b1-w37-d01'],
  outcomes: [
    { id: 'o-hear-gerondif', ...L('Hear the gérondif: the liaison en‿arrivant, and -ant [ɑ̃] versus the silent -ent of ils arrivent.', 'Nghe ra gérondif: nối âm en‿arrivant, và -ant [ɑ̃] khác với -ent câm của ils arrivent.') },
    { id: 'o-compare-places', ...L('Understand a spoken comparison of two cities.', 'Hiểu một đoạn so sánh hai thành phố bằng lời nói.') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w37d02-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 5, 60: 7 }, outcomes: ['o-compare-places'],
      title: L('New words: the city, loud and hot', 'Từ mới: thành phố ồn ào và nóng bức'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w37d02-v-match', 'vocabulary', 'travel', L('Match each word with its meaning.', 'Nối mỗi từ với nghĩa của nó.'),
          [['le klaxon', L('horn', 'còi xe')], ['klaxonner', L('to honk', 'bấm còi')], ['la climatisation', L('air conditioning', 'điều hòa')],
           ['le trottoir', L('pavement', 'vỉa hè')], ['s’habituer à', L('to get used to', 'quen với')], ['étonnant', L('surprising', 'đáng ngạc nhiên')], ['le choc culturel', L('culture shock', 'sốc văn hóa')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w37d02-v-e1', 'vocabulary', 'travel', L('À Lyon, Linh marchait sur le…, loin des voitures.', 'Ở Lyon, Linh đi bộ trên…, xa xe cộ.'), ['klaxon', 'trottoir', 'choc'], 1, L('le trottoir.', 'vỉa hè.'), { optionsVi: ['còi xe', 'vỉa hè', 'cú sốc'] }),
      ],
    },
    {
      id: 'w37d02-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 6, 60: 8 }, outcomes: ['o-hear-gerondif'],
      title: L('Grammar by ear: -ant or -ent?', 'Ngữ pháp bằng tai: -ant hay -ent?'),
      grammarTopic: { id: 'g-gerondif-hear', level: 'b1', title: L('Hearing the gérondif: en‿ + vowel liaison; -ant [ɑ̃] vs silent -ent', 'Nghe gérondif: nối âm en‿ + nguyên âm; -ant [ɑ̃] khác -ent câm') },
      steps: [
        info('w37d02-g-i1', L('Same letters, different sounds', 'Cùng chữ cái, khác âm'), [
          { t: 'table', head: [L('Written', 'Viết'), L('Sounds like', 'Đọc là'), L('What it is', 'Đó là gì')], rows: [
            ['ils arrivent', '[il.za.ʁiv]', L('verb, ils: -ent is SILENT', 'động từ, ils: -ent CÂM')],
            ['en arrivant', '[ɑ̃.na.ʁi.vɑ̃]', L('gérondif: liaison [n] + final [ɑ̃]', 'gérondif: nối âm [n] + [ɑ̃] cuối')],
            ['ils parlent / en parlant', '[il.paʁl] / [ɑ̃.paʁ.lɑ̃]', L('the gérondif ends on a nasal vowel', 'gérondif kết thúc bằng nguyên âm mũi')]] },
          { t: 'p', text: L('Two clues: the gérondif starts with en (with a liaison [n] before a vowel: en‿attendant, en‿écoutant) and ends with [ɑ̃]. The verb ending -ent of ils/elles is never pronounced. To compare, you already have plus… que, moins… que, aussi… que, autant de… que (week 18), and c’est comme… for a likeness.', 'Hai manh mối: gérondif bắt đầu bằng en (có nối âm [n] trước nguyên âm: en‿attendant, en‿écoutant) và kết thúc bằng [ɑ̃]. Đuôi động từ -ent của ils/elles không bao giờ được đọc. Để so sánh, bạn đã có plus… que, moins… que, aussi… que, autant de… que (tuần 18), và c’est comme… để nói sự giống nhau.') },
        ]),
        mcq('w37d02-g-e1', 'grammar', 'gerondif', L('How do you say en arrivant?', 'en arrivant đọc thế nào?'), ['[ɑ̃.a.ʁi.vɑ̃]', '[ɑ̃.na.ʁi.vɑ̃]', '[ɑ̃.na.ʁiv]'], 1, L('Liaison [n] and a final nasal [ɑ̃].', 'Nối âm [n] và âm mũi [ɑ̃] ở cuối.')),
        mcq('w37d02-g-e2', 'grammar', 'comparisons', L('Hanoï a … motos que Lyon.', 'Hà Nội có… xe máy hơn Lyon.'), ['plus de', 'plus', 'aussi de'], 0, L('plus de + noun… que.', 'plus de + danh từ… que.')),
        text('w37d02-g-e3', 'grammar', 'comparisons', L('Complete: « En juillet, Hanoï est ___ chaude que Lyon. » (more)', 'Hoàn thành: « En juillet, Hanoï est ___ chaude que Lyon. » (hơn)'), ['plus'], L('plus + adjective + que.', 'plus + tính từ + que.'), { frame: 'En juillet, Hanoï est ___ chaude que Lyon.' }),
      ],
    },
    {
      id: 'w37d02-pron', type: 'pronunciation', skill: 'pronunciation', minutes: { 45: 8, 60: 10 }, outcomes: ['o-hear-gerondif'],
      title: L('Pronunciation: en‿attendant', 'Phát âm: en‿attendant'),
      steps: [
        info('w37d02-p-i1', L('Two nasals, one liaison', 'Hai âm mũi, một nối âm'), [
          { t: 'p', text: L('en‿attendant [ɑ̃.na.tɑ̃.dɑ̃] — three nasal [ɑ̃]. en‿écoutant [ɑ̃.ne.ku.tɑ̃]. en traversant [ɑ̃.tʁa.vɛʁ.sɑ̃] — no liaison before a consonant. Keep the [ɑ̃] open and nasal; don’t add a [ŋ] at the end.', 'en‿attendant [ɑ̃.na.tɑ̃.dɑ̃] — ba âm mũi [ɑ̃]. en‿écoutant [ɑ̃.ne.ku.tɑ̃]. en traversant [ɑ̃.tʁa.vɛʁ.sɑ̃] — không nối âm trước phụ âm. Giữ [ɑ̃] mở và mũi; đừng thêm âm [ŋ] ở cuối.') },
        ]),
        mcq('w37d02-p-e1', 'pronunciation', 'gerondif', L('Listen. What do you hear?', 'Nghe. Bạn nghe thấy gì?'), ['ils arrivent', 'en arrivant'], 1, L('[ɑ̃.na.ʁi.vɑ̃] — en + final nasal.', '[ɑ̃.na.ʁi.vɑ̃] — en + âm mũi cuối.'), { audio: 'En arrivant à Hanoï, Linh a vu sa famille.' }),
        mcq('w37d02-p-e2', 'pronunciation', 'gerondif', L('Listen. What do you hear?', 'Nghe. Bạn nghe thấy gì?'), ['ils arrivent', 'en arrivant'], 0, L('[il.za.ʁiv] — silent -ent.', '[il.za.ʁiv] — -ent câm.'), { audio: 'Ils arrivent à Hanoï à huit heures.' }),
        mcq('w37d02-p-e3', 'pronunciation', 'gerondif', L('Listen. How many nasal [ɑ̃] do you hear in the gérondif?', 'Nghe. Bạn nghe bao nhiêu âm mũi [ɑ̃] trong gérondif?'), ['One', 'Two', 'Three'], 2, L('en‿attendant: [ɑ̃.na.tɑ̃.dɑ̃].', 'en‿attendant: [ɑ̃.na.tɑ̃.dɑ̃].'), { optionsVi: ['Một', 'Hai', 'Ba'], audio: 'En attendant le taxi, elle a appelé sa mère.' }),
        dictation('w37d02-p-dict1', 'En traversant la rue, j’ai eu peur des motos.', L('en traversant: no liaison before t.', 'en traversant: không nối âm trước t.')),
      ],
    },
    {
      id: 'w37d02-listen', type: 'listening', skill: 'listening', minutes: { 45: 16, 60: 22 }, outcomes: ['o-compare-places'],
      title: L('Listening: a video call from Hanoi', 'Nghe: cuộc gọi video từ Hà Nội'),
      steps: [
        { id: 'w37d02-l-d1', kind: 'dialogue', heading: L('« Trente-six degrés et mille klaxons »', '« Ba mươi sáu độ và nghìn tiếng còi »'), context: L('Tuesday 6 July: 13 h in Lyon, 18 h in Hanoi. Linh landed this morning. Mei and Yuki call her from Mei’s kitchen in the Croix-Rousse.', 'Thứ ba, ngày 6 tháng bảy: 13 giờ ở Lyon, 18 giờ ở Hà Nội. Linh hạ cánh sáng nay. Mei và Yuki gọi cho cô từ bếp nhà Mei ở khu Croix-Rousse.'), lines: [
          { sp: 'Mei', fr: 'Linh ! Alors, ce retour ?', en: 'Linh! So, how’s the homecoming?', vi: 'Linh! Thế nào, chuyến về nhà?' },
          { sp: 'Linh', fr: 'Épuisée, mais heureuse ! En sortant de l’avion, j’ai vu mes parents et Nam. Il est plus grand que mon père maintenant ! Ma grand-mère m’attendait à la maison, en préparant le dîner.', en: 'Exhausted, but happy! Coming off the plane, I saw my parents and Nam. He’s taller than my father now! My grandmother was waiting for me at home, cooking dinner.', vi: 'Kiệt sức, nhưng hạnh phúc! Vừa ra khỏi máy bay, mình đã thấy bố mẹ và Nam. Giờ nó cao hơn cả bố mình! Bà thì đợi mình ở nhà, vừa đợi vừa nấu bữa tối.' },
          { sp: 'Yuki', fr: 'Et Hanoï, c’est comment, après neuf mois à Lyon ?', en: 'And Hanoi, what’s it like after nine months in Lyon?', vi: 'Còn Hà Nội thì sao, sau chín tháng ở Lyon?' },
          { sp: 'Linh', fr: 'C’est étonnant : j’ai un petit choc culturel… chez moi ! Il fait trente-six degrés, il y a dix fois plus de motos qu’à Lyon, et des klaxons partout. En traversant la rue, j’ai eu peur !', en: 'It’s surprising: I have a little culture shock… at home! It’s thirty-six degrees, there are ten times more motorbikes than in Lyon, and horns everywhere. Crossing the street, I was scared!', vi: 'Lạ lắm: mình bị sốc văn hóa nhẹ… ngay tại nhà mình! Trời ba mươi sáu độ, xe máy nhiều gấp mười lần ở Lyon, và còi xe khắp nơi. Lúc băng qua đường, mình sợ luôn!' },
          { sp: 'Mei', fr: 'Ici, on klaxonne très peu. En France, en ville, on klaxonne seulement en cas de danger — c’est même dans le code de la route.', en: 'Here people honk very little. In France, in town, you honk only in case of danger — it’s even in the highway code.', vi: 'Ở đây người ta rất ít bấm còi. Ở Pháp, trong thành phố, người ta chỉ bấm còi khi có nguy hiểm — luật giao thông còn ghi rõ điều đó.' },
          { sp: 'Linh', fr: 'Je m’étais habituée au calme de Lyon… Mais ce soir, on mange sur le trottoir, sur de petits tabourets, avec tout le quartier. Ça, ça ne se trouve pas à Lyon !', en: 'I’d got used to the calm of Lyon… But tonight we eat on the pavement, on little stools, with the whole neighbourhood. That, you don’t find in Lyon!', vi: 'Mình đã quen với sự yên tĩnh của Lyon… Nhưng tối nay, cả nhà ăn trên vỉa hè, ngồi ghế đẩu nhỏ, với cả khu phố. Cái đó, ở Lyon không có đâu!' },
          { sp: 'Yuki', fr: 'Et la climatisation ? Chez Mei, il fait trente degrés, et pas de clim !', en: 'And air conditioning? At Mei’s it’s thirty degrees, and no AC!', vi: 'Còn điều hòa? Nhà Mei ba mươi độ mà không có điều hòa!' },
          { sp: 'Linh', fr: 'Ici, la clim marche jour et nuit. Mais le grand phở, c’est samedi : ma grand-mère garde son secret jusqu’au bout !', en: 'Here the AC runs day and night. But the big phở is on Saturday: my grandmother is keeping her secret to the very end!', vi: 'Ở đây điều hòa chạy cả ngày lẫn đêm. Nhưng bát phở lớn là vào thứ bảy: bà mình giữ bí mật đến phút cuối!' }],
          glossary: [['en cas de danger', L('in case of danger', 'khi có nguy hiểm')], ['le code de la route', L('the highway code', 'luật giao thông đường bộ')], ['un tabouret', L('a stool', 'ghế đẩu')], ['jusqu’au bout', L('to the very end', 'đến cùng')]] },
        mcq('w37d02-l-q1', 'listening', 'gerondif', L('What was Linh’s grandmother doing while she waited?', 'Bà của Linh làm gì trong lúc đợi?'), ['Sleeping', 'Cooking dinner', 'Watching TV'], 1, L('en préparant le dîner — two actions at once.', 'vừa đợi vừa nấu bữa tối — hai việc cùng lúc.'), { optionsVi: ['Ngủ', 'Nấu bữa tối', 'Xem ti vi'] }),
        mcq('w37d02-l-q2', 'listening', 'comparisons', L('Who is taller now, according to Linh?', 'Theo Linh, giờ ai cao hơn?'), ['Nam', 'Her father', 'They are the same'], 0, L('Il est plus grand que mon père — Nam.', 'Nó cao hơn bố mình — Nam.'), { optionsVi: ['Nam', 'Bố cô', 'Bằng nhau'] }),
        mcq('w37d02-l-q3', 'listening', 'travel', L('Why does Linh speak of a culture shock?', 'Vì sao Linh nói đến sốc văn hóa?'), ['Because Hanoi has changed completely', 'Because after Lyon’s calm, her own city surprises her', 'Because she forgot Vietnamese'], 1, L('Je m’étais habituée au calme de Lyon — a culture shock at home.', 'Mình đã quen với sự yên tĩnh của Lyon — sốc văn hóa ngay ở nhà.'), { optionsVi: ['Vì Hà Nội đã thay đổi hoàn toàn', 'Vì sau sự yên tĩnh của Lyon, chính thành phố của cô làm cô ngạc nhiên', 'Vì cô quên tiếng Việt'] }),
        mcq('w37d02-l-q4', 'listening', 'culture', L('In French towns, when may drivers honk?', 'Ở các thành phố Pháp, khi nào được bấm còi?'), ['Whenever they want', 'To say hello', 'Only in case of danger'], 2, L('seulement en cas de danger — the highway code says so.', 'chỉ khi có nguy hiểm — luật giao thông quy định vậy.'), { optionsVi: ['Bất cứ khi nào', 'Để chào nhau', 'Chỉ khi có nguy hiểm'] }),
        mcq('w37d02-l-q5', 'listening', 'travel', L('Where will Linh’s family eat tonight?', 'Tối nay gia đình Linh ăn ở đâu?'), ['On the pavement, with the neighbourhood', 'In a restaurant', 'At the airport'], 0, L('sur le trottoir, sur de petits tabourets, avec tout le quartier.', 'trên vỉa hè, ngồi ghế đẩu nhỏ, với cả khu phố.'), { optionsVi: ['Trên vỉa hè, với cả khu phố', 'Ở nhà hàng', 'Ở sân bay'] }),
        mcq('w37d02-l-q6', 'listening', 'travel', L('When is the big phở?', 'Bát phở lớn là khi nào?'), ['Tonight', 'In August', 'On Saturday'], 2, L('le grand phở, c’est samedi — and the secret waits until then.', 'bát phở lớn là thứ bảy — và bí mật chờ đến lúc đó.'), { optionsVi: ['Tối nay', 'Tháng tám', 'Thứ bảy'] }),
        dictation('w37d02-l-dict1', 'Il y a dix fois plus de motos qu’à Lyon.', L('plus de + noun; qu’à: que + à.', 'plus de + danh từ; qu’à: que + à.')),
      ],
    },
    {
      id: 'w37d02-produce', type: 'production', skill: 'speaking', minutes: { 45: 5, 60: 7 }, outcomes: ['o-compare-places'],
      title: L('Speaking and writing: two cities', 'Nói và viết: hai thành phố'),
      steps: [
        { id: 'w37d02-s1', kind: 'speak', skill: 'speaking',
          prompt: L('Compare your city with a French city you know (or Lyon) in three sentences: one plus / moins… que, one plus de… que, and one gérondif.', 'So sánh thành phố của bạn với một thành phố Pháp bạn biết (hoặc Lyon) trong ba câu: một câu plus / moins… que, một câu plus de… que, và một gérondif.'),
          question: 'Alors, ta ville et Lyon, c’est pareil ?', reference: 'Non ! Ma ville est plus grande et plus bruyante que Lyon. Il y a plus de motos et moins de vélos. Mais en marchant le soir, on trouve à manger partout, comme dans le Vieux-Lyon.' },
        { id: 'w37d02-w1', kind: 'write', skill: 'writing', optional45: true,
          prompt: L('Write two sentences about a « petit choc culturel » you had (abroad or back home), with one gérondif.', 'Viết hai câu về một « cú sốc văn hóa nhỏ » bạn từng gặp (ở nước ngoài hoặc khi về nhà), có một gérondif.'),
          model: 'En arrivant en France, j’ai été étonnée : beaucoup de magasins étaient fermés le dimanche ! Maintenant, je m’y suis habituée.',
          hints: [{ re: "(?<![a-zà-ÿœ])en\\s+(s[’']|me\\s+|m[’']|se\\s+)?[a-zà-ÿœ]+ant(?![a-zà-ÿœ])", label: L('A gérondif.', 'Một gérondif.'), miss: L('Add en + -ant: en arrivant…', 'Thêm en + -ant: en arrivant…') }],
          checklist: [L('Same subject for the gérondif and the verb.', 'Gérondif và động từ cùng chủ ngữ.')] },
      ],
    },
    {
      id: 'w37d02-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 5, 60: 6 }, outcomes: ['o-hear-gerondif'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        mcq('w37d02-c1', 'grammar', 'gerondif', L('Which ending is pronounced?', 'Đuôi nào được phát âm?'), ['-ent in ils parlent', '-ant in en parlant'], 1, L('-ant = [ɑ̃]; -ent of ils is silent.', '-ant = [ɑ̃]; -ent của ils câm.'), { optionsVi: ['-ent trong ils parlent', '-ant trong en parlant'] }),
        text('w37d02-c2', 'vocabulary', 'travel', L('Complete: Il fait chaud, heureusement il y a la ___. (AC, short form)', 'Hoàn thành: Il fait chaud, heureusement il y a la ___. (điều hòa, dạng ngắn)'), ['clim', 'climatisation'], L('la clim / la climatisation.', 'la clim / la climatisation.'), { frame: 'Il fait chaud, heureusement il y a la ___.' }),
        mcq('w37d02-c3', 'grammar', 'passive', L('Review from week 36: « Le phở … très chaud. » Which tool says how a dish is usually eaten?', 'Ôn tuần 36: « Le phở … très chaud. » Cách nào nói một món thường được ăn ra sao?'), ['se mange', 'a été mangé', 'mangeant'], 0, L('se + verb: how things are usually done.', 'se + động từ: cách mọi việc thường được làm.')),
      ],
    },
  ],
};

day.provenance.created = '2026-12-01';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-12-01', by: 'Claude (AI acting as French teacher) + automated QA', notes: "Hearing the gérondif (en‿arrivant, -ant vs silent -ent) on Linh's first video call from Hanoi: reverse culture shock — heat, motorbikes, horns, eating on the pavement. Culture: the French code de la route limits the horn in towns to danger. Review: surprendre and herbes removed; nine (not ten) months in Lyon since October; « personne ne klaxonne » softened to « on klaxonne très peu » (the week teaches nuance); « en cas de » glossed; answers rebalanced." };

module.exports = day;
