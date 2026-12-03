// Week 43 · Day 1 — New grammar and vocabulary: the conditionnel passé (aurais / serais + participle) and the « irréel du passé » — si + plus-que-parfait → conditionnel passé; the three si patterns side by side. Culture: Pascal's « nez de Cléopâtre », « Si j'avais su, je ne serais pas venu » (La Guerre des boutons, 1962), the tarte Tatin legend. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-regret', fr: 'regret', pos: 'noun', gender: 'm', article: 'le', plural: 'regrets', ipa: 'ʁə.ɡʁɛ', en: 'regret', vi: 'sự hối tiếc',
    ex: { fr: 'Je n’ai qu’un regret : ne pas être venue plus tôt.', en: 'I have only one regret: not coming earlier.', vi: 'Mình chỉ tiếc một điều: không đến sớm hơn.' }, note: L('The noun of regretter (week 40). The final t is silent.', 'Danh từ của regretter (tuần 40). Chữ t cuối câm.') },
  { id: 'v-hypothese', fr: 'hypothèse', pos: 'noun', gender: 'f', article: 'l’', plural: 'hypothèses', ipa: 'i.pɔ.tɛz', en: 'hypothesis, supposition', vi: 'giả thuyết, giả định',
    ex: { fr: 'C’est une hypothèse : on ne saura jamais.', en: 'It’s a supposition: we’ll never know.', vi: 'Đó là một giả định: sẽ không bao giờ biết được.' }, note: L('Feminine; h and th are not pronounced as in English: [i.pɔ.tɛz].', 'Giống cái; h và th không đọc như tiếng Anh: [i.pɔ.tɛz].') },
  { id: 'v-si-seulement', fr: 'si seulement', pos: 'expression', ipa: 'si sœl.mɑ̃', en: 'if only', vi: 'giá mà',
    ex: { fr: 'Si seulement j’avais su !', en: 'If only I had known!', vi: 'Giá mà mình biết trước!' }, note: L('With the imparfait for a present wish (si seulement j’avais le temps), with the plus-que-parfait for a past regret.', 'Với imparfait cho mong ước hiện tại (si seulement j’avais le temps), với plus-que-parfait cho tiếc nuối quá khứ.') },
  { id: 'v-occasion', fr: 'occasion', pos: 'noun', gender: 'f', article: 'l’', plural: 'occasions', ipa: 'ɔ.ka.zjɔ̃', en: 'opportunity, chance; occasion', vi: 'cơ hội; dịp',
    ex: { fr: 'J’ai raté une belle occasion.', en: 'I missed a great opportunity.', vi: 'Mình đã bỏ lỡ một cơ hội tốt.' }, note: L('d’occasion = second-hand: une voiture d’occasion.', 'd’occasion = đồ cũ: une voiture d’occasion.') },
  { id: 'v-nez', fr: 'nez', pos: 'noun', gender: 'm', article: 'le', plural: 'nez', ipa: 'ne', en: 'nose', vi: 'cái mũi',
    ex: { fr: 'Pascal parle du nez de Cléopâtre.', en: 'Pascal talks about Cleopatra’s nose.', vi: 'Pascal nói về cái mũi của Cléopâtre.' }, note: L('Same form in the plural; z is silent: [ne].', 'Số nhiều giữ nguyên; chữ z câm: [ne].') },
  { id: 'v-a-lenvers', fr: 'à l’envers', pos: 'expression', ipa: 'a lɑ̃.vɛʁ', en: 'upside down; inside out; the wrong way round', vi: 'lộn ngược, trái chiều',
    ex: { fr: 'Une tarte Tatin se cuit à l’envers.', en: 'A tarte Tatin is baked upside down.', vi: 'Bánh tarte Tatin được nướng lộn ngược.' }, note: null },
  { id: 'v-tarte-tatin', fr: 'tarte Tatin', pos: 'noun', gender: 'f', article: 'la', plural: 'tartes Tatin', ipa: 'taʁt ta.tɛ̃', en: 'tarte Tatin (upside-down caramelised apple tart)', vi: 'bánh tarte Tatin (bánh táo phủ caramel nướng lộn ngược)',
    ex: { fr: 'On sert la tarte Tatin chaude, avec de la crème.', en: 'Tarte Tatin is served warm, with cream.', vi: 'Bánh tarte Tatin được dùng khi còn ấm, với kem.' }, note: L('Named after the Tatin sisters, who ran a hotel in Lamotte-Beuvron, south of Orléans.', 'Mang tên hai chị em Tatin, chủ một khách sạn ở Lamotte-Beuvron, phía nam Orléans.') },
  { id: 'v-destin', fr: 'destin', pos: 'noun', gender: 'm', article: 'le', plural: 'destins', ipa: 'dɛs.tɛ̃', en: 'fate, destiny', vi: 'số phận',
    ex: { fr: 'Un petit détail peut changer un destin.', en: 'A small detail can change a destiny.', vi: 'Một chi tiết nhỏ có thể thay đổi cả một số phận.' }, note: null },
];

const day = {
  ...meta(43, 1, 'b2', L('« Si j’avais su… » — the conditionnel passé', '« Si j’avais su… » — conditionnel quá khứ')),
  prerequisites: ['fr-b2-w42-d06'],
  outcomes: [
    { id: 'o-cond-passe', ...L('Form the conditionnel passé (aurais / serais + past participle) and use it for what would have happened.', 'Chia conditionnel quá khứ (aurais / serais + phân từ quá khứ) và dùng nó cho điều lẽ ra đã xảy ra.') },
    { id: 'o-si-irreel', ...L('Imagine a different past with si + plus-que-parfait → conditionnel passé, and choose among the three si patterns.', 'Hình dung một quá khứ khác với si + plus-que-parfait → conditionnel quá khứ, và chọn đúng giữa ba mẫu câu si.') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w43d01-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 6, 60: 8 }, outcomes: ['o-si-irreel'],
      title: L('New words: if only…', 'Từ mới: giá mà…'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w43d01-v-match', 'vocabulary', 'hypothesis', L('Match each word with its meaning.', 'Nối mỗi từ với nghĩa của nó.'),
          [['le regret', L('regret', 'sự hối tiếc')], ['l’hypothèse', L('supposition', 'giả định')], ['si seulement', L('if only', 'giá mà')], ['l’occasion', L('opportunity', 'cơ hội')],
           ['à l’envers', L('upside down', 'lộn ngược')], ['le destin', L('fate', 'số phận')], ['le nez', L('nose', 'cái mũi')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w43d01-v-e1', 'vocabulary', 'hypothesis', L('« Une voiture d’occasion » is…', '« Une voiture d’occasion » là…'), ['a second-hand car', 'a car for special occasions', 'a lucky car'], 0, L('d’occasion = second-hand.', 'd’occasion = đồ cũ.'), { optionsVi: ['một chiếc xe cũ', 'một chiếc xe cho dịp đặc biệt', 'một chiếc xe may mắn'] }),
      ],
    },
    {
      id: 'w43d01-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 14, 60: 18 }, outcomes: ['o-cond-passe', 'o-si-irreel'],
      title: L('Grammar: rewriting the past', 'Ngữ pháp: viết lại quá khứ'),
      grammarTopic: { id: 'g-cond-passe', level: 'b2', title: L('The conditionnel passé (aurais / serais + participle); si + plus-que-parfait → conditionnel passé; the three si patterns', 'Conditionnel quá khứ (aurais / serais + phân từ); si + plus-que-parfait → conditionnel quá khứ; ba mẫu câu si') },
      steps: [
        info('w43d01-g-i1', L('What would have happened', 'Điều lẽ ra đã xảy ra'), [
          { t: 'objective', text: L('In week 28 you imagined the present: « Si j’avais le temps, je viendrais. » Now you imagine a past that did not happen: « Si j’avais eu le temps, je serais venu(e). » The French call it l’irréel du passé.', 'Ở tuần 28 bạn đã hình dung hiện tại: « Si j’avais le temps, je viendrais. » Giờ bạn hình dung một quá khứ đã không xảy ra: « Si j’avais eu le temps, je serais venu(e). » Người Pháp gọi là l’irréel du passé (giả định trái với quá khứ).') },
          { t: 'table', head: [L('Build it', 'Cấu tạo'), L('Example', 'Ví dụ')], rows: [
            [L('avoir in the conditionnel présent + participle', 'avoir ở conditionnel hiện tại + phân từ'), 'j’aurais aimé · tu aurais vu · il aurait pu · nous aurions su · vous auriez dû · ils auraient fait'],
            [L('être in the conditionnel présent + participle (same verbs as the passé composé)', 'être ở conditionnel hiện tại + phân từ (cùng các động từ như passé composé)'), 'je serais venu(e) · elle serait partie · nous serions restés · ils se seraient perdus']] },
          { t: 'table', head: [L('si + …', 'si + …'), L('main clause', 'mệnh đề chính'), L('Meaning', 'Nghĩa')], rows: [
            ['si + présent', L('futur (or présent, impératif)', 'futur (hoặc hiện tại, mệnh lệnh)'), L('real, possible: Si tu viens, je serai content.', 'có thật, có thể: Si tu viens, je serai content.')],
            ['si + imparfait', L('conditionnel présent', 'conditionnel hiện tại'), L('imagined now: Si tu venais, je serais content.', 'tưởng tượng ở hiện tại: Si tu venais, je serais content.')],
            ['si + plus-que-parfait', L('conditionnel passé', 'conditionnel quá khứ'), L('imagined past, too late: Si tu étais venu, j’aurais été content.', 'quá khứ tưởng tượng, đã muộn: Si tu étais venu, j’aurais été content.')]] },
          { t: 'p', text: L('The golden rule does not change: never a conditionnel right after si. « Si j’aurais su » is a famous mistake — French children make it, and teachers correct it.', 'Quy tắc vàng không đổi: không bao giờ dùng conditionnel ngay sau si. « Si j’aurais su » là lỗi nổi tiếng — trẻ em Pháp hay mắc, và thầy cô luôn sửa.') },
          { t: 'p', text: L('Culture inside the grammar: the French love to rewrite history. Pascal (Pensées, seventeenth century) wrote that if Cleopatra’s nose had been shorter, the whole face of the earth would have changed. And a whole generation laughs at a line from the film La Guerre des boutons (1962), where little Gibus says: « Si j’aurais su, j’aurais pas venu ! » — two children’s mistakes in one line (correct French: « Si j’avais su, je ne serais pas venu »), and it became a proverb.', 'Văn hóa trong ngữ pháp: người Pháp thích viết lại lịch sử. Pascal (Pensées, thế kỷ XVII) viết rằng nếu mũi của Cléopâtre ngắn hơn, cả bộ mặt trái đất đã thay đổi. Và cả một thế hệ bật cười với câu thoại trong phim La Guerre des boutons (Cuộc chiến cúc áo, 1962), khi cậu bé Gibus nói: « Si j’aurais su, j’aurais pas venu ! » — hai lỗi trẻ con trong một câu (tiếng Pháp đúng: « Si j’avais su, je ne serais pas venu »), và câu này đã trở thành câu cửa miệng.') },
          { t: 'mistakes', rows: [
            ['Si j’aurais su, je serais venu.', 'Si j’avais su, je serais venu.', L('After si: the plus-que-parfait, never the conditionnel.', 'Sau si: plus-que-parfait, không bao giờ dùng conditionnel.')],
            ['Si j’avais su, j’aurais venu.', 'Si j’avais su, je serais venu.', L('venir takes être.', 'venir đi với être.')],
            ['Si elle était partie plus tôt, elle aurait arrivé à l’heure.', 'Si elle était partie plus tôt, elle serait arrivée à l’heure.', L('arriver takes être, and the participle agrees.', 'arriver đi với être, và phân từ hợp giống số.')]] },
        ]),
        mcq('w43d01-g-e1', 'grammar', 'si-clauses', L('« Si j’avais su, je … plus tôt. » (venir)', '« Si j’avais su, je … plus tôt. » (venir) (Nếu biết trước, mình đã đến sớm hơn.)'), ['serais venu', 'aurais venu', 'viendrai'], 0, L('venir → être: je serais venu(e).', 'venir → être: je serais venu(e).')),
        mcq('w43d01-g-e2', 'grammar', 'si-clauses', L('« Si la boulangerie … ouverte, Minh aurait acheté des croissants. »', '« Si la boulangerie … ouverte, Minh aurait acheté des croissants. » (Nếu tiệm bánh mở cửa, Minh đã mua bánh sừng bò.)'), ['aurait été', 'avait été', 'serait'], 1, L('After si: the plus-que-parfait — avait été.', 'Sau si: plus-que-parfait — avait été.')),
        text('w43d01-g-e3', 'grammar', 'si-clauses', L('Complete with the auxiliary: « Si Mei avait choisi un petit sujet, elle ___ mieux dormi. »', 'Hoàn thành với trợ động từ: « Si Mei avait choisi un petit sujet, elle ___ mieux dormi. » (Nếu Mei chọn một chủ đề nhỏ, cô đã ngủ ngon hơn.)'), ['aurait'], L('dormir → avoir: elle aurait dormi.', 'dormir → avoir: elle aurait dormi.'), { frame: 'Si Mei avait choisi un petit sujet, elle ___ mieux dormi.' }),
        mcq('w43d01-g-e4', 'grammar', 'si-clauses', L('Which si pattern speaks about a past that did not happen?', 'Mẫu câu si nào nói về một quá khứ đã không xảy ra?'), ['si + présent → futur', 'si + plus-que-parfait → conditionnel passé', 'si + imparfait → conditionnel présent'], 1, L('Too late to change it: plus-que-parfait + conditionnel passé.', 'Đã muộn để thay đổi: plus-que-parfait + conditionnel quá khứ.')),
        mcq('w43d01-g-e5', 'grammar', 'si-clauses', L('« Si tu viens demain, je te … la tarte Tatin. » (garder)', '« Si tu viens demain, je te … la tarte Tatin. » (garder) (Nếu mai cậu đến, mình sẽ để dành bánh tarte Tatin cho cậu.)'), ['garderais', 'aurais gardé', 'garderai'], 2, L('Real and possible: si + présent → futur.', 'Có thật và có thể: si + hiện tại → futur.')),
        order('w43d01-g-e6', 'grammar', 'si-clauses', L('Put in order: “If you had come, you would have seen Kenji.”', 'Sắp xếp: “Nếu cậu đã đến, cậu đã gặp Kenji.”'),
          ['Si tu', 'étais venu,', 'tu aurais', 'vu Kenji.'], L('si + plus-que-parfait, conditionnel passé.', 'si + plus-que-parfait, conditionnel quá khứ.'), ['tu aurais', 'vu Kenji.', 'Si tu', 'étais venu,']),
        text('w43d01-g-e7', 'grammar', 'si-clauses', L('Complete with the auxiliary: « Si nous étions partis à 7 h, nous ___ arrivés avant la pluie. »', 'Hoàn thành với trợ động từ: « Si nous étions partis à 7 h, nous ___ arrivés avant la pluie. » (Nếu chúng ta đi lúc 7 giờ, chúng ta đã đến trước cơn mưa.)'), ['serions'], L('arriver → être: nous serions arrivés.', 'arriver → être: nous serions arrivés.'), { frame: 'Si nous étions partis à 7 h, nous ___ arrivés avant la pluie.' }),
        match('w43d01-g-e8', 'grammar', 'si-clauses', L('Match each si clause with its main clause.', 'Nối mỗi mệnh đề si với mệnh đề chính của nó.'),
          [['Si j’ai le temps,', L('je viendrai.', 'je viendrai.')], ['Si j’avais le temps,', L('je viendrais.', 'je viendrais.')], ['Si j’avais eu le temps,', L('je serais venu.', 'je serais venu.')]],
          L('présent → futur; imparfait → conditionnel; plus-que-parfait → conditionnel passé.', 'hiện tại → futur; imparfait → conditionnel; plus-que-parfait → conditionnel quá khứ.')),
        mcq('w43d01-g-e9', 'grammar', 'si-clauses', L('« Si Linh était restée deux semaines de plus à Hanoï, elle … dire au revoir à Thu à l’aéroport. »', '« Si Linh était restée deux semaines de plus à Hanoï, elle … dire au revoir à Thu à l’aéroport. » (Nếu Linh ở Hà Nội thêm hai tuần, cô đã có thể tiễn Thu ở sân bay.)'), ['aurait pu', 'pourra', 'avait pu'], 0, L('Past imagined → conditionnel passé of pouvoir: aurait pu.', 'Quá khứ tưởng tượng → conditionnel quá khứ của pouvoir: aurait pu.')),
        text('w43d01-g-e10', 'grammar', 'si-clauses', L('Correct the famous mistake: « Si j’aurais su… » → « Si j’___ su… »', 'Sửa lỗi nổi tiếng: « Si j’aurais su… » → « Si j’___ su… »'), ['avais'], L('si + plus-que-parfait: si j’avais su.', 'si + plus-que-parfait: si j’avais su.'), { frame: 'Si j’___ su…' }),
      ],
    },
    {
      id: 'w43d01-pron', type: 'pronunciation', skill: 'pronunciation', minutes: { 45: 5, 60: 7 }, outcomes: ['o-cond-passe'],
      title: L('Pronunciation: aurais, serais, avais', 'Phát âm: aurais, serais, avais'),
      steps: [
        info('w43d01-p-i1', L('Three auxiliaries that sound alike', 'Ba trợ động từ nghe giống nhau'), [
          { t: 'table', head: [L('Form', 'Dạng'), L('Sound', 'Âm'), L('Listen for', 'Nghe gì')], rows: [
            ['j’avais', '[ʒa.vɛ]', L('[v]: plus-que-parfait, after si', '[v]: plus-que-parfait, sau si')],
            ['j’aurais', '[ʒɔ.ʁɛ]', L('[ʁ]: conditionnel passé', '[ʁ]: conditionnel quá khứ')],
            ['je serais', '[ʒə.sʁɛ] / [ʃsə.ʁɛ]', L('one of the two e’s may fall, never both', 'một trong hai chữ e có thể rơi, không bao giờ cả hai')]] },
          { t: 'p', text: L('In si sentences, the [v] of avais/avait comes first, the [ʁ] of aurais/aurait comes second: « Si j’avais su, j’aurais… ».', 'Trong câu si, âm [v] của avais/avait đứng trước, âm [ʁ] của aurais/aurait đứng sau: « Si j’avais su, j’aurais… ».') },
        ]),
        mcq('w43d01-p-e1', 'pronunciation', 'si-clauses', L('Listen. Which form do you hear?', 'Nghe. Bạn nghe thấy dạng nào?'), ['il avait vu', 'il aurait vu'], 1, L('[ɔ.ʁɛ]: the conditionnel passé.', '[ɔ.ʁɛ]: conditionnel quá khứ.'), { audio: 'Il aurait vu la mer.' }),
        mcq('w43d01-p-e2', 'pronunciation', 'si-clauses', L('Listen. Which form do you hear?', 'Nghe. Bạn nghe thấy dạng nào?'), ['elle avait su', 'elle aurait su'], 0, L('[a.vɛ]: the plus-que-parfait, after si.', '[a.vɛ]: plus-que-parfait, sau si.'), { audio: 'Si elle avait su, elle serait venue.' }),
        dictation('w43d01-p-dict1', 'Si j’avais su, je serais venue plus tôt.', L('avais [a.vɛ] after si; serais venue: être + agreement.', 'avais [a.vɛ] sau si; serais venue: être + hợp giống.'), ['Si j’avais su, je serais venu plus tôt.']),
      ],
    },
    {
      id: 'w43d01-listen', type: 'listening', skill: 'listening', minutes: { 45: 10, 60: 13 }, outcomes: ['o-cond-passe', 'o-si-irreel'],
      title: L('Listening: « Avec des si… », again', 'Nghe: lại « Avec des si… »'),
      steps: [
        { id: 'w43d01-l-d1', kind: 'dialogue', heading: L('« Si j’avais su… »', '« Nếu biết trước… »'), context: L('Monday 16 August, 7 h 30, on the terrace of Karim’s café. Mei gives her talk on Versailles tomorrow at 16 h. Linh starts work at 9 h; Hugo is there too. Minh brings a cake box; Karim is working.', 'Thứ hai, ngày 16 tháng tám, 7 giờ 30, trên sân hiên quán cà phê của Karim. Chiều mai lúc 16 giờ Mei có bài nói về Versailles. Linh vào làm lúc 9 giờ; Hugo cũng có mặt. Minh mang theo một hộp bánh; Karim đang làm việc.'), lines: [
          { sp: 'Mei', fr: 'Je n’ai pas dormi. Si j’avais choisi un petit sujet, comme un pont ou une fontaine, j’aurais mieux dormi ! Versailles, c’est trop grand.', en: 'I haven’t slept. If I had chosen a small topic, like a bridge or a fountain, I would have slept better! Versailles is too big.', vi: 'Mình không ngủ được. Nếu mình chọn một chủ đề nhỏ, như một cây cầu hay một đài phun nước, mình đã ngủ ngon hơn! Versailles to quá.' },
          { sp: 'Karim', fr: 'Comme dit le petit Gibus dans La Guerre des boutons : « Si j’aurais su, j’aurais pas venu ! »', en: 'As little Gibus says in La Guerre des boutons: “If I’d have known, I wouldn’t have came!”', vi: 'Như cậu bé Gibus nói trong phim La Guerre des boutons: « Biết thế, tớ đã chẳng thèm đến! »' },
          { sp: 'Linh', fr: 'Karim, on dit : « Si j’avais su, je ne serais pas venu » !', en: 'Karim, you say: “Si j’avais su, je ne serais pas venu”!', vi: 'Karim, phải nói là: « Si j’avais su, je ne serais pas venu » chứ!' },
          { sp: 'Karim', fr: 'Je sais, je sais. C’est une réplique de film ; tous les Français la connaissent… enfin, beaucoup !', en: 'I know, I know. It’s a film line; all the French know it… well, many!', vi: 'Biết rồi, biết rồi. Đó là câu thoại trong phim; người Pháp ai cũng biết… à, nhiều người biết!' },
          { sp: 'Minh', fr: 'La boulangerie est encore fermée. Si elle avait été ouverte, j’aurais acheté des croissants. Alors j’ai fait une tarte Tatin hier soir.', en: 'The bakery is still closed. If it had been open, I would have bought croissants. So I made a tarte Tatin last night.', vi: 'Tiệm bánh vẫn đóng cửa. Nếu nó mở, mình đã mua bánh sừng bò. Thế nên tối qua mình làm một cái bánh tarte Tatin.' },
          { sp: 'Hugo', fr: 'Tu connais l’histoire ? On raconte que les sœurs Tatin ont fait une erreur : elles ont mis les pommes dans le moule sans la pâte. Si elles n’avaient pas fait cette erreur, nous n’aurions jamais mangé de tarte Tatin !', en: 'Do you know the story? People say the Tatin sisters made a mistake: they put the apples in the tin without the pastry. If they hadn’t made that mistake, we would never have eaten tarte Tatin!', vi: 'Cậu biết chuyện chưa? Người ta kể rằng chị em nhà Tatin đã nhầm: họ cho táo vào khuôn mà quên lớp bột. Nếu họ không nhầm, chúng ta đã chẳng bao giờ được ăn bánh tarte Tatin!' },
          { sp: 'Mei', fr: 'Une erreur qui change l’histoire… comme le nez de Cléopâtre !', en: 'A mistake that changes history… like Cleopatra’s nose!', vi: 'Một sai lầm làm thay đổi lịch sử… như cái mũi của Cléopâtre!' },
          { sp: 'Hugo', fr: 'Exactement. Pascal a écrit que si son nez avait été plus court, toute la face de la terre aurait changé.', en: 'Exactly. Pascal wrote that if her nose had been shorter, the whole face of the earth would have changed.', vi: 'Chính xác. Pascal viết rằng nếu mũi bà ngắn hơn, cả bộ mặt trái đất đã thay đổi.' },
          { sp: 'Linh', fr: 'Moi, si j’étais restée deux semaines de plus à Hanoï, j’aurais pu dire au revoir à Thu à l’aéroport, vendredi. Mais je n’ai pas de regret : je suis là pour Mei !', en: 'As for me, if I had stayed two more weeks in Hanoi, I could have said goodbye to Thu at the airport on Friday. But I have no regret: I’m here for Mei!', vi: 'Còn mình, nếu ở Hà Nội thêm hai tuần, mình đã có thể tiễn Thu ở sân bay hôm thứ sáu. Nhưng mình không tiếc: mình ở đây vì Mei!' },
          { sp: 'Karim', fr: 'Et moi, je finis à seize heures… Si j’avais pris ma journée, j’aurais tout entendu. Mais j’arriverai pour les questions !', en: 'And I finish at four… If I had taken the day off, I would have heard everything. But I’ll arrive for the questions!', vi: 'Còn mình bốn giờ mới hết ca… Nếu xin nghỉ cả ngày, mình đã nghe được hết. Nhưng mình sẽ đến kịp phần hỏi đáp!' }],
          glossary: [['La Guerre des boutons', L('a 1962 French film (Yves Robert) about two village gangs of children', 'phim Pháp năm 1962 (Yves Robert) về hai băng trẻ con trong làng')], ['une réplique', L('a line (in a film or play)', 'một câu thoại')], ['le moule', L('the baking tin', 'cái khuôn bánh')], ['la pâte', L('the pastry, the dough', 'lớp bột bánh')], ['prendre sa journée', L('to take the day off', 'xin nghỉ cả ngày')]] },
        mcq('w43d01-l-q1', 'listening', 'si-clauses', L('Why didn’t Mei sleep?', 'Vì sao Mei không ngủ được?'), ['The café was noisy', 'Her topic, Versailles, feels too big', 'She was ill'], 1, L('Si j’avais choisi un petit sujet… j’aurais mieux dormi ! Versailles, c’est trop grand.', 'Nếu mình chọn chủ đề nhỏ… mình đã ngủ ngon hơn! Versailles to quá.'), { optionsVi: ['Quán cà phê ồn', 'Chủ đề Versailles có vẻ quá lớn', 'Cô bị ốm'] }),
        mcq('w43d01-l-q2', 'listening', 'culture', L('What is « Si j’aurais su, j’aurais pas venu » ?', '« Si j’aurais su, j’aurais pas venu » là gì?'), ['A famous film line, said by a child, with a mistake', 'A line from Pascal', 'A rule in a grammar book'], 0, L('Little Gibus in La Guerre des boutons (1962). Correct French: si j’avais su, je ne serais pas venu.', 'Cậu bé Gibus trong La Guerre des boutons (1962). Tiếng Pháp đúng: si j’avais su, je ne serais pas venu.'), { optionsVi: ['Một câu thoại phim nổi tiếng, do một đứa trẻ nói, có lỗi sai', 'Một câu của Pascal', 'Một quy tắc trong sách ngữ pháp'] }),
        mcq('w43d01-l-q3', 'listening', 'culture', L('According to the story Hugo tells, how was the tarte Tatin born?', 'Theo câu chuyện Hugo kể, bánh tarte Tatin ra đời thế nào?'), ['A chef invented it for a king', 'The Tatin sisters put the apples in the tin without the pastry — a mistake', 'Minh invented it last night'], 1, L('On raconte que… — it is a story, told as a legend.', 'Người ta kể rằng… — đó là một câu chuyện, kể như truyền thuyết.'), { optionsVi: ['Một đầu bếp làm cho nhà vua', 'Chị em nhà Tatin cho táo vào khuôn mà quên lớp bột — một sự nhầm lẫn', 'Minh nghĩ ra tối qua'] }),
        mcq('w43d01-l-q4', 'listening', 'culture', L('What did Pascal write about Cleopatra’s nose?', 'Pascal đã viết gì về cái mũi của Cléopâtre?'), ['That it was beautiful', 'That if it had been shorter, the face of the earth would have changed', 'That nobody knows its size'], 1, L('A small detail, an immense consequence: the irréel du passé.', 'Một chi tiết nhỏ, một hệ quả lớn: giả định trái với quá khứ.'), { optionsVi: ['Rằng nó đẹp', 'Rằng nếu nó ngắn hơn, bộ mặt trái đất đã thay đổi', 'Rằng không ai biết kích thước của nó'] }),
        mcq('w43d01-l-q5', 'listening', 'si-clauses', L('Linh: « Si j’étais restée deux semaines de plus à Hanoï, j’aurais pu dire au revoir à Thu. » Did she stay?', 'Linh: « Si j’étais restée deux semaines de plus à Hanoï, j’aurais pu dire au revoir à Thu. » Cô có ở lại không?'), ['Yes, she stayed', 'No — it is an imagined past', 'She will stay next year'], 1, L('si + plus-que-parfait → the past did not happen. And she has no regret.', 'si + plus-que-parfait → quá khứ đã không xảy ra. Và cô không hối tiếc.'), { optionsVi: ['Có, cô ở lại', 'Không — đó là một quá khứ tưởng tượng', 'Cô sẽ ở lại vào năm sau'] }),
        mcq('w43d01-l-q6', 'listening', 'si-clauses', L('When will Karim arrive at the médiathèque tomorrow?', 'Mai Karim sẽ đến thư viện lúc nào?'), ['At 15 h 30', 'For the questions, after his shift ends at 16 h', 'He will not come'], 1, L('je finis à seize heures… j’arriverai pour les questions.', 'bốn giờ mình hết ca… mình sẽ đến kịp phần hỏi đáp.'), { optionsVi: ['Lúc 15 giờ 30', 'Kịp phần hỏi đáp, sau khi hết ca lúc 16 giờ', 'Anh sẽ không đến'] }),
        dictation('w43d01-l-dict1', 'Si elle avait été ouverte, j’aurais acheté des croissants.', L('avait été after si; aurais acheté in the main clause.', 'avait été sau si; aurais acheté ở mệnh đề chính.')),
      ],
    },
    {
      id: 'w43d01-produce', type: 'production', skill: 'writing', minutes: { 45: 6, 60: 8 }, outcomes: ['o-cond-passe', 'o-si-irreel'],
      title: L('Writing and speaking: if things had been different', 'Viết và nói: nếu mọi chuyện đã khác'),
      steps: [
        { id: 'w43d01-w1', kind: 'write', skill: 'writing',
          prompt: L('Write 4–5 sentences about one small event in your life that changed many things. Use at least two sentences with si + plus-que-parfait → conditionnel passé, one with être (venir, partir, rester, arriver…) and one with avoir.', 'Viết 4–5 câu về một sự việc nhỏ trong đời bạn đã làm thay đổi nhiều điều. Dùng ít nhất hai câu với si + plus-que-parfait → conditionnel quá khứ, một câu với être (venir, partir, rester, arriver…) và một câu với avoir.'),
          model: 'Il y a deux ans, j’ai vu une affiche pour un cours de français. Si je n’avais pas lu cette affiche, je ne serais pas venue à Lyon. Si j’étais restée chez moi, je n’aurais pas rencontré mes amis. Et si je n’avais pas goûté la tarte Tatin de Minh, je n’aurais jamais aimé les pommes cuites ! Un petit détail, et le destin change.',
          hints: [{ re: "(?<![a-zà-ÿœ])si (j[’']|tu |il |elle |on |nous |vous |ils |elles |je )?(n[’'])?(avais|avait|avions|aviez|avaient|étais|était|étions|étiez|étaient) [a-zà-ÿœ]+[\\s\\S]*(?<![a-zà-ÿœ])si [\\s\\S]*(avais|avait|avions|aviez|avaient|étais|était|étions|étiez|étaient)", label: L('Two si + plus-que-parfait.', 'Hai câu si + plus-que-parfait.'), miss: L('Use si + plus-que-parfait twice.', 'Dùng si + plus-que-parfait hai lần.') },
            { re: "(?<![a-zà-ÿœ])(serais|serait|serions|seriez|seraient) [a-zà-ÿœ]+", label: L('A conditionnel passé with être.', 'Một conditionnel quá khứ với être.'), miss: L('Add one with être: je serais venu(e), elle serait restée…', 'Thêm một câu với être: je serais venu(e), elle serait restée…') },
            { re: "(?<![a-zà-ÿœ])(aurais|aurait|aurions|auriez|auraient) [a-zà-ÿœ]+", label: L('A conditionnel passé with avoir.', 'Một conditionnel quá khứ với avoir.'), miss: L('Add one with avoir: j’aurais vu, il aurait pu…', 'Thêm một câu với avoir: j’aurais vu, il aurait pu…') }],
          checklist: [L('No conditionnel right after si.', 'Không dùng conditionnel ngay sau si.'), L('être verbs agree with the subject.', 'Động từ đi với être hợp giống số với chủ ngữ.')] },
        { id: 'w43d01-s1', kind: 'speak', skill: 'speaking', optional45: true,
          prompt: L('A friend complains about a missed opportunity. Answer with a sentence in si + plus-que-parfait → conditionnel passé, then cheer them up.', 'Một người bạn than phiền về một cơ hội đã bỏ lỡ. Trả lời bằng một câu si + plus-que-parfait → conditionnel quá khứ, rồi động viên bạn.'),
          question: 'J’ai raté le train de 8 h, et j’ai manqué le début du concert.', reference: 'Si tu étais parti un peu plus tôt, tu ne l’aurais pas raté… Mais tu as vu la fin, et c’était la meilleure partie !' },
      ],
    },
    {
      id: 'w43d01-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 4, 60: 6 }, outcomes: ['o-cond-passe', 'o-si-irreel'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        mcq('w43d01-c1', 'grammar', 'si-clauses', L('« Si vous étiez venus hier, vous … Kenji au piano. » (entendre)', '« Si vous étiez venus hier, vous … Kenji au piano. » (entendre) (Nếu hôm qua các bạn đến, các bạn đã được nghe Kenji chơi piano.)'), ['entendriez', 'auriez entendu', 'aviez entendu'], 1, L('Imagined past → conditionnel passé: auriez entendu.', 'Quá khứ tưởng tượng → conditionnel quá khứ: auriez entendu.')),
        mcq('w43d01-c2', 'grammar', 'si-clauses', L('Review from week 28: « Si j’avais plus de temps, je … le piano. » (apprendre)', 'Ôn tuần 28: « Si j’avais plus de temps, je … le piano. » (apprendre) (Nếu có nhiều thời gian hơn, mình sẽ học piano.)'), ['apprendrai', 'aurais appris', 'apprendrais'], 2, L('Imagined now: si + imparfait → conditionnel présent.', 'Tưởng tượng ở hiện tại: si + imparfait → conditionnel hiện tại.')),
        mcq('w43d01-c3', 'vocabulary', 'culture', L('A tarte Tatin is cooked…', 'Bánh tarte Tatin được nướng…'), ['upside down, then turned over', 'without apples', 'in a frying pan with cheese'], 0, L('à l’envers: the pastry on top, then you turn it over.', 'lộn ngược: lớp bột ở trên, rồi úp ngược lại.'), { optionsVi: ['lộn ngược, rồi úp lại', 'không có táo', 'trong chảo với phô mai'] }),
        text('w43d01-c4', 'vocabulary', 'culture', L('In which year did the film La Guerre des boutons come out? (digits)', 'Phim La Guerre des boutons ra mắt năm nào? (chữ số)'), ['1962'], L('1962, directed by Yves Robert.', 'Năm 1962, đạo diễn Yves Robert.')),
      ],
    },
  ],
};

day.provenance.created = '2026-12-02';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-12-02', by: 'Claude (AI acting as French teacher) + automated QA', notes: "The conditionnel passé and the irréel du passé (si + plus-que-parfait → conditionnel passé), the three si patterns. Story: Monday 16 August at Karim's café, Mei's nerves before Versailles, Minh's tarte Tatin. Culture: Pascal's Cleopatra's nose, « Si j'avais su, j'aurais pas venu » (La Guerre des boutons, 1962), the tarte Tatin legend (Lamotte-Beuvron). Review (incl. an independent second AI reader): Linh's « one more week » could not have reached Thu's 20 August departure (she left Hanoi on 6 August) → deux semaines; a distractor (pourrait) was also correct for a future farewell → pourra; a plus-que-parfait after « on raconte que » → passé composé; IPA of je serais (both schwas dropped) corrected; Hugo added to the scene; tiède (untaught) replaced; answers balanced." };

module.exports = day;
