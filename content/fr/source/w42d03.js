// Week 42 · Day 3 — Reading: the past subjunctive (que j'aie fini, qu'elle soit venue) after doubt and possibility; reading a writer's stance through the mood (indicative = presented as fact, subjunctive after doubt = not vouched for). Texts: Mme Dubois's « Des nouvelles de Bretagne n° 4 » (Brocéliande, Merlin, the fontaine de Barenton, Wace), the Petit Journal on Yuki's talk, Thu's comment on the Hoàn Kiếm legend. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-fee', fr: 'fée', pos: 'noun', gender: 'f', article: 'la', plural: 'fées', ipa: 'fe', en: 'fairy', vi: 'nàng tiên',
    ex: { fr: 'Dans la légende, la fée Viviane vit dans la forêt.', en: 'In the legend, the fairy Viviane lives in the forest.', vi: 'Trong truyền thuyết, nàng tiên Viviane sống trong rừng.' }, note: L('un conte de fées = a fairy tale.', 'un conte de fées = truyện cổ tích.') },
  { id: 'v-chevalier', fr: 'chevalier', pos: 'noun', gender: 'm', article: 'le', plural: 'chevaliers', ipa: 'ʃə.va.lje', en: 'knight', vi: 'hiệp sĩ',
    ex: { fr: 'Les chevaliers du roi Arthur cherchent des aventures.', en: 'King Arthur’s knights look for adventures.', vi: 'Các hiệp sĩ của vua Arthur đi tìm phiêu lưu.' }, note: L('From cheval (horse): a knight fights on horseback.', 'Từ cheval (con ngựa): hiệp sĩ chiến đấu trên lưng ngựa.') },
  { id: 'v-enchanteur', fr: 'enchanteur', pos: 'noun', gender: 'm', article: 'l’', plural: 'enchanteurs', ipa: 'ɑ̃.ʃɑ̃.tœʁ', en: 'enchanter, wizard', vi: 'phù thủy, pháp sư',
    ex: { fr: 'Merlin l’Enchanteur aide le roi Arthur.', en: 'Merlin the Enchanter helps King Arthur.', vi: 'Pháp sư Merlin giúp vua Arthur.' }, note: L('As an adjective, enchanteur / enchanteresse means « magical, charming »: un lieu enchanteur.', 'Khi là tính từ, enchanteur / enchanteresse nghĩa là « huyền diệu, quyến rũ »: un lieu enchanteur.') },
  { id: 'v-merveille', fr: 'merveille', pos: 'noun', gender: 'f', article: 'la', plural: 'merveilles', ipa: 'mɛʁ.vɛj', en: 'marvel, wonder', vi: 'điều kỳ diệu',
    ex: { fr: 'Le jardin de Monet est une merveille.', en: 'Monet’s garden is a marvel.', vi: 'Khu vườn của Monet là một điều kỳ diệu.' }, note: L('Family: merveilleux (wonderful).', 'Cùng họ: merveilleux (tuyệt diệu).') },
  { id: 'v-mysterieux', fr: 'mystérieux / mystérieuse', pos: 'adjective', ipa: 'mis.te.ʁjø', en: 'mysterious', vi: 'bí ẩn',
    ex: { fr: 'La forêt est belle et un peu mystérieuse.', en: 'The forest is beautiful and a little mysterious.', vi: 'Khu rừng đẹp và hơi bí ẩn.' }, note: L('y = [i]: [mis.te.ʁjø]. The noun: un mystère.', 'y = [i]: [mis.te.ʁjø]. Danh từ: un mystère.') },
  { id: 'v-vraisemblable', fr: 'vraisemblable', pos: 'adjective', ipa: 'vʁɛ.sɑ̃.blabl', en: 'plausible, likely to be true', vi: 'có vẻ thật, hợp lý',
    ex: { fr: 'Cette histoire est belle, mais elle n’est pas très vraisemblable.', en: 'This story is beautiful, but it is not very plausible.', vi: 'Câu chuyện này hay, nhưng không đáng tin lắm.' }, note: L('vrai + semblable: « which seems true ». The opposite: invraisemblable.', 'vrai + semblable: « có vẻ là thật ». Trái nghĩa: invraisemblable.') },
  { id: 'v-croire-a', fr: 'croire à', pos: 'verb', ipa: 'kʁwaʁ a', en: 'to believe in (that something exists or is true)', vi: 'tin vào (điều gì có thật)',
    ex: { fr: 'Tu crois aux fées ? — Non, mais j’aime les légendes.', en: 'Do you believe in fairies? — No, but I love legends.', vi: 'Cậu có tin vào tiên không? — Không, nhưng mình thích truyền thuyết.' }, note: L('croire à + thing: croire aux fées, au hasard. y replaces it: Tu y crois ? — croire en is used for God and for people: croire en soi.', 'croire à + sự vật: croire aux fées, au hasard. y thay thế: Tu y crois ? — croire en dùng cho Chúa và con người: croire en soi.') },
];

const day = {
  ...meta(42, 3, 'b2', L('« Je doute que Merlin ait vécu ici » — legends and the past subjunctive', '« Je doute que Merlin ait vécu ici » — truyền thuyết và subjonctif quá khứ')),
  prerequisites: ['fr-b2-w42-d02'],
  outcomes: [
    { id: 'o-subj-passe', ...L('Form and use the past subjunctive (que + aie / sois… + past participle) for an earlier action that you doubt or call possible.', 'Chia và dùng subjonctif quá khứ (que + aie / sois… + phân từ quá khứ) cho một hành động đã xảy ra mà bạn nghi ngờ hoặc cho là có thể.') },
    { id: 'o-read-stance', ...L('Read a writer’s stance through the mood: what is presented as fact, what is doubted, what is only possible.', 'Đọc ra lập trường của người viết qua thức: điều gì được trình bày như sự thật, điều gì bị nghi ngờ, điều gì chỉ là có thể.') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w42d03-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 5, 60: 7 }, outcomes: ['o-read-stance'],
      title: L('New words: the forest of legends', 'Từ mới: khu rừng của những truyền thuyết'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w42d03-v-match', 'vocabulary', 'culture', L('Match each word with its meaning.', 'Nối mỗi từ với nghĩa của nó.'),
          [['la fée', L('fairy', 'nàng tiên')], ['le chevalier', L('knight', 'hiệp sĩ')], ['l’enchanteur', L('wizard', 'pháp sư')], ['la merveille', L('marvel', 'điều kỳ diệu')],
           ['mystérieux', L('mysterious', 'bí ẩn')], ['vraisemblable', L('plausible', 'có vẻ thật')], ['croire à', L('to believe in', 'tin vào')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w42d03-v-e1', 'vocabulary', 'culture', L('« Tu crois aux fées ? » — « Non, je n’… crois pas. »', '« Tu crois aux fées ? » — « Non, je n’… crois pas. » (Cậu có tin vào tiên không? — Không, mình không tin.)'), ['en', 'y', 'le'], 1, L('croire à quelque chose → y: je n’y crois pas.', 'croire à quelque chose → y: je n’y crois pas.')),
      ],
    },
    {
      id: 'w42d03-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 8, 60: 10 }, outcomes: ['o-subj-passe'],
      title: L('Grammar: doubting the past', 'Ngữ pháp: nghi ngờ về quá khứ'),
      grammarTopic: { id: 'g-subj-passe', level: 'b2', title: L('The past subjunctive: que + aie / sois + past participle; reading the mood as the writer’s stance', 'Subjonctif quá khứ: que + aie / sois + phân từ quá khứ; đọc thức như lập trường của người viết') },
      steps: [
        info('w42d03-g-i1', L('A passé composé in the subjunctive', 'Một passé composé ở subjonctif'), [
          { t: 'objective', text: L('« Je doute que Merlin vive ici » doubts the present. To doubt something that happened before, put the auxiliary in the subjunctive and keep the participle: « Je doute que Merlin ait vécu ici. » It is built exactly like the passé composé.', '« Je doute que Merlin vive ici » nghi ngờ hiện tại. Để nghi ngờ điều đã xảy ra trước đó, chia trợ động từ ở subjonctif và giữ nguyên phân từ: « Je doute que Merlin ait vécu ici. » Cấu tạo y hệt passé composé.') },
          { t: 'table', head: [L('Auxiliary', 'Trợ động từ'), L('Subjunctive', 'Subjonctif'), L('Example', 'Ví dụ')], rows: [
            ['avoir', 'que j’aie · tu aies · il ait · nous ayons · vous ayez · ils aient', 'Je ne crois pas que Voltaire ait écrit cette phrase.'],
            ['être', 'que je sois · tu sois · il soit · nous soyons · vous soyez · ils soient', 'Il est possible qu’elle soit déjà partie.']] },
          { t: 'p', text: L('Same verbs with être as in the passé composé (aller, venir, partir, naître…, and reflexive verbs), same agreement: « Je ne pense pas que Linh soit rentrée seule. » The past subjunctive says the action came before the moment you are talking about.', 'Những động từ đi với être giống như trong passé composé (aller, venir, partir, naître…, và động từ phản thân), hợp giống số cũng vậy: « Je ne pense pas que Linh soit rentrée seule. » Subjonctif quá khứ cho biết hành động xảy ra trước thời điểm bạn đang nói đến.') },
          { t: 'p', text: L('Reading tip: the mood shows the writer’s stance. « Il est vrai que Monet a été opéré » — presented as a fact. « Il est possible que la légende soit née ici » — only a possibility. « Je doute que Merlin ait existé » — the writer does not believe it.', 'Mẹo khi đọc: thức cho thấy lập trường của người viết. « Il est vrai que Monet a été opéré » — trình bày như sự thật. « Il est possible que la légende soit née ici » — chỉ là khả năng. « Je doute que Merlin ait existé » — người viết không tin.') },
          { t: 'mistakes', rows: [
            ['Je doute que Merlin a vécu ici.', 'Je doute que Merlin ait vécu ici.', L('douter que → subjunctive auxiliary: ait.', 'douter que → trợ động từ ở subjonctif: ait.')],
            ['Il est possible qu’elle ait parti.', 'Il est possible qu’elle soit partie.', L('partir takes être, as in the passé composé.', 'partir đi với être, như trong passé composé.')]] },
        ]),
        mcq('w42d03-g-e1', 'grammar', 'subjonctif', L('« Je ne crois pas que Voltaire … cette phrase. »', '« Je ne crois pas que Voltaire … cette phrase. » (Tôi không tin là Voltaire đã viết câu này.)'), ['a écrit', 'ait écrit', 'soit écrit'], 1, L('Doubt about the past → past subjunctive with avoir: ait écrit.', 'Nghi ngờ về quá khứ → subjonctif quá khứ với avoir: ait écrit.')),
        mcq('w42d03-g-e2', 'grammar', 'subjonctif', L('« Il est possible que Mme Dubois … à Brocéliande hier. »', '« Il est possible que Mme Dubois … à Brocéliande hier. » (Có thể hôm qua cô Dubois đã đến Brocéliande.)'), ['soit allée', 'soit allé', 'est allée'], 0, L('aller → être; feminine agreement: soit allée.', 'aller → être; hợp giống cái: soit allée.')),
        text('w42d03-g-e3', 'grammar', 'subjonctif', L('Complete with the auxiliary: « Je doute que Merlin ___ vraiment existé. »', 'Hoàn thành với trợ động từ: « Je doute que Merlin ___ vraiment existé. » (Tôi không tin là Merlin đã thật sự tồn tại.)'), ['ait'], L('exister → avoir; douter que → ait.', 'exister → avoir; douter que → ait.'), { frame: 'Je doute que Merlin ___ vraiment existé.' }),
        mcq('w42d03-g-e4', 'grammar', 'subjonctif', L('« Je suis sûre que Yuki … beaucoup travaillé. »', '« Je suis sûre que Yuki … beaucoup travaillé. » (Mình chắc là Yuki đã làm việc rất nhiều.)'), ['ait', 'a', 'soit'], 1, L('Certainty → indicative passé composé: a travaillé.', 'Chắc chắn → passé composé ở trần thuật: a travaillé.')),
        order('w42d03-g-e5', 'grammar', 'subjonctif', L('Put in order: “It is possible that the legend was born here.”', 'Sắp xếp: “Có thể truyền thuyết đã ra đời ở đây.”'),
          ['Il est possible', 'que la légende', 'soit née', 'ici.'], L('naître → être; feminine: née.', 'naître → être; giống cái: née.'), ['soit née', 'ici.', 'Il est possible', 'que la légende']),
      ],
    },
    {
      id: 'w42d03-read', type: 'reading', skill: 'reading', minutes: { 45: 20, 60: 27 }, outcomes: ['o-subj-passe', 'o-read-stance'],
      title: L('Reading: a forest of legends, a talk in the rain, a turtle in Hanoi', 'Đọc: khu rừng truyền thuyết, bài nói trong mưa, con rùa ở Hà Nội'),
      steps: [
        { id: 'w42d03-r-text1', kind: 'reading', heading: L('Le blog de la classe — « Des nouvelles de Bretagne n° 4 : la forêt des légendes »', 'Blog của lớp — « Tin từ Bretagne số 4: khu rừng của những truyền thuyết »'), words: 211, origin: 'original',
          intro: L('Wednesday 11 August. Mme Dubois writes from Brittany, where she is spending the summer.', 'Thứ tư, ngày 11 tháng tám. Cô Dubois viết từ Bretagne, nơi cô nghỉ hè.'),
          paras: [
            'Chers amis,',
            'Hier, je suis allée à Brocéliande, la forêt des {{chevaliers|a-chev}} du roi Arthur. Aujourd’hui, on dit souvent que c’est la forêt de Paimpont, près de Rennes. C’est là, dit la légende, que Merlin l’Enchanteur a rencontré la fée Viviane.',
            'J’ai vu le « {{tombeau|a-tombeau}} de Merlin » : quelques grosses pierres sous les arbres. Je doute que Merlin y soit vraiment {{enterré|a-enterre}} ! Je doute même qu’il ait existé. Pourtant, il y avait des fleurs et des petits mots sur les pierres : il semble que beaucoup de gens aiment encore croire aux légendes.',
            'Ensuite, la fontaine de Barenton. D’après la légende, si on verse de l’eau sur sa pierre, un orage {{éclate|a-eclater}}. Je n’ai pas essayé : il pleuvait déjà !',
            'Il est vrai que le doute n’est pas nouveau. Au XIIe siècle, le {{poète|a-poete}} Wace est venu ici chercher des merveilles. Il n’a rien vu, et il a écrit une phrase célèbre, que l’on traduit souvent ainsi : {{« Fou j’y allai, fou j’en revins. »|a-wace}}',
            'Minh m’a écrit hier soir : « La dernière page de Linh a mis les larmes aux yeux de Karim. » Je ne suis pas surprise qu’elle vous ait {{émus|a-emus}}. Bravo à Yuki, et à bientôt !',
            'Cô Dubois'],
          annotations: {
            'a-chev': { fr: 'les chevaliers de la Table ronde', en: 'the knights of the Round Table, in the legends of King Arthur', vi: 'các hiệp sĩ Bàn Tròn, trong truyền thuyết về vua Arthur', note: L('These stories were written down in French in the Middle Ages, notably by Chrétien de Troyes in the twelfth century.', 'Những câu chuyện này được viết bằng tiếng Pháp từ thời Trung cổ, nổi bật là Chrétien de Troyes ở thế kỷ XII.') },
            'a-enterre': { fr: 'enterré (enterrer)', en: 'buried', vi: 'được chôn', note: null },
            'a-tombeau': { fr: 'un tombeau', en: 'a tomb', vi: 'ngôi mộ', note: null },
            'a-emus': { fr: 'émouvoir (vous ait émus)', en: 'to move, to touch (emotionally)', vi: 'làm xúc động', note: L('The verb behind émouvant (Tuesday). émus agrees with vous (the group), because the direct object comes before.', 'Động từ gốc của émouvant (hôm thứ ba). émus hợp với vous (cả nhóm), vì bổ ngữ trực tiếp đứng trước.') },
            'a-poete': { fr: 'un poète', en: 'a poet', vi: 'nhà thơ', note: null },
            'a-wace': { fr: 'Fou j’y allai, fou j’en revins.', en: 'A fool I went there, a fool I came back.', vi: 'Dại dột ta đến, dại dột ta về.', note: L('allai and revins are the passé simple (the literary past) of aller and revenir. fou here = foolish.', 'allai và revins là passé simple (thì quá khứ văn chương) của aller và revenir. fou ở đây = dại dột.') },
            'a-eclater': { fr: 'éclater', en: 'to break out (a storm), to burst', vi: 'nổ ra (cơn giông), vỡ tung', note: L('verser = to pour.', 'verser = đổ, rót.') } } },
        mcq('w42d03-r-q1', 'reading', 'culture', L('Where is Brocéliande often located today?', 'Ngày nay, người ta thường cho rằng Brocéliande nằm ở đâu?'), ['In the forest of Paimpont, near Rennes', 'In Normandy, near Giverny', 'At the Mont-Saint-Michel'], 0, L('on dit souvent que c’est la forêt de Paimpont, près de Rennes — souvent: other places claim it too.', 'người ta thường nói đó là rừng Paimpont, gần Rennes — souvent: những nơi khác cũng nhận như vậy.'), { optionsVi: ['Ở rừng Paimpont, gần Rennes', 'Ở Normandie, gần Giverny', 'Ở Mont-Saint-Michel'] }),
        mcq('w42d03-r-q2', 'reading', 'subjonctif', L('« Je doute même qu’il ait existé. » What does Mme Dubois think?', '« Je doute même qu’il ait existé. » Cô Dubois nghĩ gì?'), ['Merlin probably never existed', 'Merlin certainly existed', 'Merlin still lives in the forest'], 0, L('douter que + past subjunctive: she does not believe Merlin was a real person.', 'douter que + subjonctif quá khứ: cô không tin Merlin là người có thật.'), { optionsVi: ['Có lẽ Merlin chưa bao giờ tồn tại', 'Merlin chắc chắn đã tồn tại', 'Merlin vẫn sống trong rừng'] }),
        mcq('w42d03-r-q3', 'reading', 'nuance', L('Why does she write « il semble que beaucoup de gens aiment encore croire aux légendes »?', 'Vì sao cô viết « il semble que beaucoup de gens aiment encore croire aux légendes » (có vẻ nhiều người vẫn thích tin vào truyền thuyết)?'), ['A guide told her', 'She saw flowers and little notes on the stones', 'She read it in a book'], 1, L('An appearance based on what she saw → il semble que + subjunctive (aiment).', 'Một vẻ bề ngoài dựa trên điều cô thấy → il semble que + subjonctif (aiment).'), { optionsVi: ['Một hướng dẫn viên nói với cô', 'Cô thấy hoa và những mảnh giấy nhỏ trên các phiến đá', 'Cô đọc trong một cuốn sách'] }),
        mcq('w42d03-r-q4', 'reading', 'culture', L('What does the legend say about the fontaine de Barenton?', 'Truyền thuyết nói gì về suối Barenton?'), ['Its water cures the eyes', 'If you pour water on its stone, a storm breaks out', 'Merlin is buried in it'], 1, L('si on verse de l’eau sur sa pierre, un orage éclate.', 'nếu đổ nước lên phiến đá của nó, một cơn giông sẽ nổ ra.'), { optionsVi: ['Nước của nó chữa bệnh mắt', 'Nếu đổ nước lên phiến đá của nó, một cơn giông nổ ra', 'Merlin được chôn trong đó'] }),
        mcq('w42d03-r-q5', 'reading', 'culture', L('What did the poet Wace find in Brocéliande in the twelfth century?', 'Nhà thơ Wace đã tìm thấy gì ở Brocéliande vào thế kỷ XII?'), ['Merlin’s tomb', 'A fairy', 'Nothing: he came for marvels and saw none'], 2, L('Il n’a rien vu… « Fou j’y allai, fou j’en revins. » — the first sceptic of Brocéliande.', 'Ông không thấy gì… « Dại dột ta đến, dại dột ta về. » — người hoài nghi đầu tiên của Brocéliande.'), { optionsVi: ['Mộ của Merlin', 'Một nàng tiên', 'Không gì cả: ông đến tìm điều kỳ diệu và chẳng thấy gì'] }),
        mcq('w42d03-r-q6', 'reading', 'subjonctif', L('« Je ne suis pas surprise qu’elle vous ait émus. » Why the subjunctive here?', '« Je ne suis pas surprise qu’elle vous ait émus. » Vì sao dùng subjonctif ở đây?'), ['A reaction, a feeling about an earlier event (week 31: emotion + que)', 'Mme Dubois doubts it happened', 'It is the future'], 0, L('être surpris que is a feeling → subjunctive; the event (the page moved them) came first → past subjunctive.', 'être surpris que là cảm xúc → subjonctif; sự việc (trang viết làm mọi người xúc động) xảy ra trước → subjonctif quá khứ.'), { optionsVi: ['Một phản ứng, một cảm xúc về sự việc đã xảy ra (tuần 31: cảm xúc + que)', 'Cô Dubois nghi ngờ chuyện đó đã xảy ra', 'Đó là thì tương lai'] }),
        { id: 'w42d03-r-text2', kind: 'reading', heading: L('Le Petit Journal — « Giverny sous la pluie »', 'Le Petit Journal — « Giverny dưới mưa »'), words: 102, origin: 'original',
          intro: L('The neighbourhood paper, Wednesday 11 August.', 'Tờ báo của khu phố, thứ tư ngày 11 tháng tám.'),
          paras: [
            'Mardi, malgré l’orage, la salle de la médiathèque était pleine pour le premier exposé de la série « Cinq minutes pour un joyau ». Il n’y avait pas assez de chaises !',
            'Yuki, une jeune Japonaise du quartier, a présenté le jardin de Claude Monet à Giverny. Elle a très bien répondu aux questions sur la maladie des yeux du peintre et sur les Nymphéas de l’Orangerie. Ensuite, un pianiste, Kenji, a joué « La Vie en rose ».',
            'Il semble que ces exposés courts {{aient plu|a-plu}} au public. Prochain joyau : le château de Versailles, présenté par Mei, mardi 17 août à 16 h. Entrée libre.'],
          annotations: {
            'a-plu': { fr: 'plaire (à) → qu’ils aient plu', en: 'to please: the talks pleased the audience', vi: 'làm hài lòng: các bài nói đã làm khán giả hài lòng', note: L('Past subjunctive of plaire, as in « s’il vous plaît ».', 'Subjonctif quá khứ của plaire, như trong « s’il vous plaît ».') } } },
        mcq('w42d03-r-q7', 'reading', 'culture', L('According to the paper, what happened in the room on Tuesday?', 'Theo tờ báo, chuyện gì đã xảy ra trong phòng hôm thứ ba?'), ['It was half empty because of the storm', 'It was full: there were not enough chairs', 'The talk was cancelled'], 1, L('la salle… était pleine… Il n’y avait pas assez de chaises ! — the librarian’s prediction came true.', 'phòng kín chỗ… Không đủ ghế! — lời dự đoán của cô thủ thư đã thành sự thật.'), { optionsVi: ['Phòng vắng một nửa vì cơn giông', 'Phòng kín chỗ: không đủ ghế', 'Bài nói bị hủy'] }),
        mcq('w42d03-r-q8', 'reading', 'nuance', L('« Il semble que ces exposés courts aient plu au public. » How sure is the journalist?', '« Il semble que ces exposés courts aient plu au public. » Nhà báo chắc chắn đến mức nào?'), ['Completely sure: it is a fact', 'Not at all: the public hated it', 'Fairly confident, from what he saw — but he does not claim to know'], 2, L('il semble que + past subjunctive (aient plu, from plaire): an impression, not a measured fact.', 'il semble que + subjonctif quá khứ (aient plu, từ plaire): một ấn tượng, không phải một sự thật đã đo đếm.'), { optionsVi: ['Hoàn toàn chắc chắn: đó là sự thật', 'Hoàn toàn không: khán giả ghét nó', 'Khá tin, dựa trên điều anh thấy — nhưng không khẳng định là biết chắc'] }),
        { id: 'w42d03-r-text3', kind: 'reading', heading: L('A comment under « Des nouvelles de Bretagne n° 4 »', 'Một bình luận dưới « Tin từ Bretagne số 4 »'), words: 89, origin: 'original',
          intro: L('Thursday 12 August, early morning in Hanoi. Thu, Linh’s cousin, is still on holiday there.', 'Sáng sớm thứ năm, ngày 12 tháng tám, ở Hà Nội. Thu, em họ của Linh, vẫn đang nghỉ hè ở đó.'),
          paras: [
            'Bonjour, Cô Dubois ! Chez nous aussi, il y a des légendes. Au centre de Hanoï, il y a le lac Hoàn Kiếm, le « lac de l’{{épée|a-epee}} rendue ». La légende dit qu’un roi, Lê Lợi, a reçu une épée magique pour {{libérer|a-liberer}} le pays ; après la victoire, une {{tortue|a-tortue}} d’or est sortie du lac et a repris l’épée. Je ne crois pas qu’une tortue ait parlé à un roi… mais je suis sûre que beaucoup d’enfants de Hanoï connaissent cette histoire par cœur. Thu'],
          annotations: {
            'a-liberer': { fr: 'libérer', en: 'to free, to liberate', vi: 'giải phóng', note: null },
            'a-tortue': { fr: 'une tortue', en: 'a turtle, a tortoise', vi: 'con rùa', note: null },
            'a-epee': { fr: 'une épée', en: 'a sword', vi: 'thanh gươm', note: L('rendre = to give back: l’épée rendue = the returned sword.', 'rendre = trả lại: l’épée rendue = thanh gươm đã được trả lại.') } } },
        mcq('w42d03-r-q9', 'reading', 'culture', L('What does the name Hoàn Kiếm mean, according to Thu?', 'Theo Thu, tên Hoàn Kiếm có nghĩa là gì?'), ['The lake of the returned sword', 'The lake of the golden fish', 'The king’s lake'], 0, L('le « lac de l’épée rendue ».', '« hồ trả gươm ».'), { optionsVi: ['Hồ trả gươm', 'Hồ cá vàng', 'Hồ của nhà vua'] }),
        mcq('w42d03-r-q10', 'reading', 'subjonctif', L('In Thu’s comment, which part does she present as a fact, in the indicative?', 'Trong bình luận của Thu, phần nào cô trình bày như sự thật, ở trần thuật?'), ['that a turtle spoke to a king', 'that many children in Hanoi know the story by heart', 'neither'], 1, L('je suis sûre que… connaissent (indicative) vs je ne crois pas qu’une tortue ait parlé (subjunctive: doubted).', 'je suis sûre que… connaissent (trần thuật) và je ne crois pas qu’une tortue ait parlé (subjonctif: bị nghi ngờ).'), { optionsVi: ['việc một con rùa nói chuyện với nhà vua', 'việc nhiều trẻ em Hà Nội thuộc lòng câu chuyện', 'không phần nào'] }),
      ],
    },
    {
      id: 'w42d03-produce', type: 'production', skill: 'writing', minutes: { 45: 7, 60: 9 }, outcomes: ['o-subj-passe', 'o-read-stance'],
      title: L('Writing: a legend you know', 'Viết: một truyền thuyết bạn biết'),
      steps: [
        { id: 'w42d03-w1', kind: 'write', skill: 'writing',
          prompt: L('Like Thu, add a comment under Mme Dubois’s post (60–90 words): tell a legend from your country or city in two or three sentences, say what you doubt with the past subjunctive (je doute que / je ne crois pas que + aie / sois + participle), and what you are sure of (je suis sûr(e) que + indicative).', 'Giống Thu, viết một bình luận dưới bài của cô Dubois (60–90 từ): kể một truyền thuyết của đất nước hay thành phố bạn trong hai hoặc ba câu, nói điều bạn nghi ngờ bằng subjonctif quá khứ (je doute que / je ne crois pas que + aie / sois + phân từ), và điều bạn chắc chắn (je suis sûr(e) que + trần thuật).'),
          model: 'Bonjour, Cô Dubois ! Chez moi, à Hanoï, on raconte que le roi Lý Thái Tổ a vu un dragon monter dans le ciel, en 1010 : il a donc appelé sa nouvelle capitale Thăng Long, « le dragon qui monte ». Je doute qu’un dragon soit vraiment monté dans le ciel ! Il est possible que le roi ait simplement voulu une belle histoire pour sa ville. En tout cas, je suis sûr que les Hanoïens aiment encore ce nom.',
          hints: [{ re: "(?<![a-zà-ÿœ])(doute qu|ne crois pas qu|ne pense pas qu|il est possible qu)[^.!?]*(?<![a-zà-ÿœ])(aie|aies|ait|ayons|ayez|aient|sois|soit|soyons|soyez|soient)(?![a-zà-ÿœ])", label: L('A past subjunctive after doubt or possibility.', 'Một subjonctif quá khứ sau nghi ngờ hoặc khả năng.'), miss: L('Doubt something with je doute que / je ne crois pas que + aie / sois + participle.', 'Nghi ngờ điều gì với je doute que / je ne crois pas que + aie / sois + phân từ.') },
            { re: "(?<![a-zà-ÿœ])(sûre?|certaine?|persuadée?) qu", label: L('A certainty.', 'Một điều chắc chắn.'), miss: L('Add what you are sure of: je suis sûr(e) que + indicative.', 'Thêm điều bạn chắc chắn: je suis sûr(e) que + trần thuật.') }],
          checklist: [L('Auxiliary in the subjunctive, participle unchanged: qu’il ait vu, qu’elle soit venue.', 'Trợ động từ ở subjonctif, phân từ giữ nguyên: qu’il ait vu, qu’elle soit venue.'), L('être verbs agree with the subject.', 'Động từ đi với être hợp giống số với chủ ngữ.'), L('60–90 words.', '60–90 từ.')] },
      ],
    },
    {
      id: 'w42d03-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 5, 60: 7 }, outcomes: ['o-subj-passe'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        mcq('w42d03-c1', 'grammar', 'subjonctif', L('« Il est peu probable que Kenji … toute la nuit. » (répéter = to rehearse; earlier action)', '« Il est peu probable que Kenji … toute la nuit. » (répéter = tập dượt; hành động đã xảy ra trước) (Ít có khả năng Kenji đã tập suốt đêm.)'), ['ait répété', 'a répété', 'soit répété'], 0, L('peu probable → subjunctive; répéter takes avoir: ait répété.', 'peu probable → subjonctif; répéter đi với avoir: ait répété.')),
        mcq('w42d03-c2', 'grammar', 'subjonctif', L('« Je ne pense pas que Linh et Thu … ensemble au lac. » (aller)', '« Je ne pense pas que Linh et Thu … ensemble au lac. » (aller) (Mình không nghĩ là Linh và Thu đã cùng đi ra hồ.)'), ['soient allés', 'soient allées', 'sont allées'], 1, L('aller → être; two women → allées.', 'aller → être; hai người nữ → allées.')),
        mcq('w42d03-c3', 'reading', 'nuance', L('« Il est vrai que Monet a été opéré. » The writer presents this as…', '« Il est vrai que Monet a été opéré. » Người viết trình bày điều này như…'), ['a fact', 'a doubt', 'a wish'], 0, L('il est vrai que + indicative: a fact.', 'il est vrai que + trần thuật: một sự thật.'), { optionsVi: ['một sự thật', 'một mối nghi', 'một mong muốn'] }),
        text('w42d03-c4', 'vocabulary', 'culture', L('Which poet wrote « Fou j’y allai, fou j’en revins » about Brocéliande? (one word)', 'Nhà thơ nào đã viết « Fou j’y allai, fou j’en revins » về Brocéliande? (một từ)'), ['Wace'], L('Wace, a twelfth-century poet.', 'Wace, nhà thơ thế kỷ XII.')),
      ],
    },
  ],
};

day.provenance.created = '2026-12-01';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-12-01', by: 'Claude (AI acting as French teacher) + automated QA', notes: "The past subjunctive (que + aie / sois + participle) and reading a writer's stance through the mood. Texts: Mme Dubois's « Des nouvelles de Bretagne n° 4 » (Brocéliande / Paimpont, Merlin and Viviane, the fontaine de Barenton, Wace's « Fou j'y allai, fou j'en revins », Chrétien de Troyes), the Petit Journal on Yuki's talk, Thu's comment on the Hoàn Kiếm legend; model on the Thăng Long dragon (1010). Review: invented distractors « ait allé » / « aient allé » (wrong auxiliary, non-existent forms) replaced by real forms (soit allé, sont allées); a Vietnamese prompt that translated the tested French now keeps it; untaught visiteurs, identifier, sceptiques, conférence, format, avec précision, il a fallu, magie, s'envoler replaced, and enterré, tombeau, poète, émus, libérer, tortue, épée, aient plu glossed; répéter glossed." };

module.exports = day;
