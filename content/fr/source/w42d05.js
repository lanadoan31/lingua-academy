// Week 42 · Day 5 — Speaking: doubt and certainty in conversation — ça m'étonnerait que + subjonctif, j'en doute, je n'en suis pas si sûr(e), tu crois ?, ça se peut, sans aucun doute, je n'y crois pas; everyday questions (Tu crois que… ? + indicatif) vs careful inversion (Crois-tu que… ? + subjonctif possible); superstitions on Friday 13 August at the Croix-Rousse flat-share (French, Japanese, Chinese and Vietnamese). AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-superstition', fr: 'superstition', pos: 'noun', gender: 'f', article: 'la', plural: 'superstitions', ipa: 'sy.pɛʁ.sti.sjɔ̃', en: 'superstition', vi: 'sự mê tín',
    ex: { fr: 'Chaque pays a ses superstitions.', en: 'Every country has its superstitions.', vi: 'Nước nào cũng có những điều mê tín của mình.' }, note: null },
  { id: 'v-superstitieux', fr: 'superstitieux / superstitieuse', pos: 'adjective', ipa: 'sy.pɛʁ.sti.sjø', en: 'superstitious', vi: 'mê tín',
    ex: { fr: 'Je ne suis pas superstitieuse… mais je touche du bois.', en: 'I’m not superstitious… but I knock on wood.', vi: 'Mình không mê tín đâu… nhưng mình vẫn gõ vào gỗ.' }, note: L('In superstitieux, the t sounds like s: [sjø].', 'Trong superstitieux, chữ t đọc như s: [sjø].') },
  { id: 'v-porter-malheur', fr: 'porter malheur', pos: 'expression', ipa: 'pɔʁ.te ma.lœʁ', en: 'to bring bad luck', vi: 'mang lại xui xẻo',
    ex: { fr: 'On dit que passer sous une échelle porte malheur.', en: 'They say walking under a ladder brings bad luck.', vi: 'Người ta bảo đi dưới cái thang thì xui.' }, note: L('The opposite of porter bonheur (week 27). le malheur = misfortune.', 'Trái nghĩa với porter bonheur (tuần 27). le malheur = điều bất hạnh.') },
  { id: 'v-echelle', fr: 'échelle', pos: 'noun', gender: 'f', article: 'l’', plural: 'échelles', ipa: 'e.ʃɛl', en: 'ladder', vi: 'cái thang',
    ex: { fr: 'Le peintre travaille sur une échelle.', en: 'The painter is working on a ladder.', vi: 'Người thợ sơn đang làm việc trên thang.' }, note: null },
  { id: 'v-toucher-du-bois', fr: 'toucher du bois', pos: 'expression', ipa: 'tu.ʃe dy bwa', en: 'to knock on wood, touch wood', vi: 'gõ vào gỗ (cầu may)',
    ex: { fr: 'Je n’ai jamais été malade cette année — je touche du bois !', en: 'I haven’t been ill once this year — touch wood!', vi: 'Năm nay mình chưa ốm lần nào — gõ gỗ cầu may!' }, note: L('You touch a wooden object so that your good luck continues.', 'Người ta chạm vào một vật bằng gỗ để vận may tiếp tục.') },
  { id: 'v-croiser-les-doigts', fr: 'croiser les doigts', pos: 'expression', ipa: 'kʁwa.ze le dwa', en: 'to cross your fingers', vi: 'bắt chéo ngón tay (cầu may)',
    ex: { fr: 'Je croise les doigts pour ton exposé !', en: 'I’m keeping my fingers crossed for your talk!', vi: 'Mình bắt chéo ngón tay cầu may cho bài nói của cậu!' }, note: L('le doigt [dwa]: the g and t are silent.', 'le doigt [dwa]: chữ g và t câm.') },
  { id: 'v-ca-metonnerait', fr: 'ça m’étonnerait (que)', pos: 'expression', ipa: 'sa me.tɔn.ʁɛ', en: 'I’d be surprised (if), I doubt it', vi: 'mình sẽ ngạc nhiên lắm (nếu), mình nghi lắm',
    ex: { fr: 'Ça m’étonnerait qu’il pleuve ce soir.', en: 'I’d be surprised if it rained tonight.', vi: 'Tối nay mà mưa thì mình ngạc nhiên lắm.' }, note: L('The conditionnel of étonner (to surprise). Alone, it means « I doubt it ». With que: + subjunctive.', 'Conditionnel của étonner (làm ngạc nhiên). Đứng một mình, nghĩa là « mình nghi lắm ». Với que: + subjonctif.') },
  { id: 'v-trefle', fr: 'trèfle à quatre feuilles', pos: 'noun', gender: 'm', article: 'le', plural: 'trèfles à quatre feuilles', ipa: 'tʁɛfl a katʁ fœj', en: 'four-leaf clover', vi: 'cỏ bốn lá',
    ex: { fr: 'Un trèfle à quatre feuilles porte bonheur.', en: 'A four-leaf clover brings good luck.', vi: 'Cỏ bốn lá mang lại may mắn.' }, note: null },
];

const day = {
  ...meta(42, 5, 'b2', L('« Ça m’étonnerait ! » — doubting and being sure in conversation', '« Ça m’étonnerait ! » — nghi ngờ và chắc chắn khi trò chuyện')),
  prerequisites: ['fr-b2-w42-d04'],
  outcomes: [
    { id: 'o-react-doubt', ...L('React in conversation with the right strength of doubt or certainty: sans aucun doute, sûrement, ça se peut, tu crois ?, je n’en suis pas si sûr(e), j’en doute, ça m’étonnerait (que + subjunctive), je n’y crois pas.', 'Phản ứng khi trò chuyện với mức độ nghi ngờ hay chắc chắn phù hợp: sans aucun doute, sûrement, ça se peut, tu crois ?, je n’en suis pas si sûr(e), j’en doute, ça m’étonnerait (que + subjonctif), je n’y crois pas.') },
    { id: 'o-superstitions', ...L('Talk about superstitions in France and elsewhere, and say how much you believe in them.', 'Nói về những điều mê tín ở Pháp và nơi khác, và nói bạn tin vào chúng đến mức nào.') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w42d05-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 5, 60: 7 }, outcomes: ['o-superstitions'],
      title: L('New words: luck and bad luck', 'Từ mới: may và xui'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w42d05-v-match', 'vocabulary', 'culture', L('Match each expression with its meaning.', 'Nối mỗi cách nói với nghĩa của nó.'),
          [['porter malheur', L('to bring bad luck', 'mang lại xui xẻo')], ['toucher du bois', L('to knock on wood', 'gõ vào gỗ')], ['croiser les doigts', L('to cross your fingers', 'bắt chéo ngón tay')], ['l’échelle', L('the ladder', 'cái thang')],
           ['ça m’étonnerait', L('I doubt it', 'mình nghi lắm')], ['le trèfle à quatre feuilles', L('the four-leaf clover', 'cỏ bốn lá')], ['superstitieux', L('superstitious', 'mê tín')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w42d05-v-e1', 'vocabulary', 'culture', L('Before an exam, a French friend says « Je croise les doigts pour toi ! » She…', 'Trước kỳ thi, một người bạn Pháp nói « Je croise les doigts pour toi ! » Cô ấy…'), ['is wishing you luck', 'thinks you will fail', 'is angry'], 0, L('croiser les doigts = to wish for luck.', 'croiser les doigts = cầu chúc may mắn.'), { optionsVi: ['đang chúc bạn may mắn', 'nghĩ bạn sẽ trượt', 'đang giận'] }),
      ],
    },
    {
      id: 'w42d05-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 9, 60: 12 }, outcomes: ['o-react-doubt'],
      title: L('Grammar for interaction: the doubt thermometer', 'Ngữ pháp giao tiếp: nhiệt kế của sự nghi ngờ'),
      grammarTopic: { id: 'g-react-doubt', level: 'b2', title: L('Reacting with doubt or certainty: sans aucun doute → ça se peut → j’en doute → ça m’étonnerait (que + subjunctive) → je n’y crois pas; Tu crois que… ? vs Crois-tu que… ?', 'Phản ứng bằng nghi ngờ hay chắc chắn: sans aucun doute → ça se peut → j’en doute → ça m’étonnerait (que + subjonctif) → je n’y crois pas; Tu crois que… ? và Crois-tu que… ?') },
      steps: [
        info('w42d05-g-i1', L('From « sure » to « not at all »', 'Từ « chắc chắn » đến « không hề »'), [
          { t: 'table', head: [L('Strength', 'Mức độ'), L('Short answer', 'Trả lời ngắn'), L('With a sentence', 'Với cả câu')], rows: [
            [L('sure', 'chắc chắn'), 'Sans aucun doute ! · Évidemment !', 'Je suis sûr(e) que c’est vrai.'],
            [L('probably', 'có lẽ'), 'Sûrement. · Sans doute.', 'Il est probable que c’est vrai.'],
            [L('maybe', 'có thể'), 'Ça se peut. · C’est possible.', 'Il se peut que ce soit vrai.'],
            [L('not convinced', 'chưa tin'), 'Tu crois ? · Je n’en suis pas si sûr(e).', 'Je ne suis pas sûr(e) que ce soit vrai.'],
            [L('doubtful', 'nghi ngờ'), 'J’en doute. · Ça m’étonnerait !', 'Ça m’étonnerait que ce soit vrai.'],
            [L('no', 'không'), 'Je n’y crois pas du tout.', 'Je ne crois pas du tout que ce soit vrai.']] },
          { t: 'p', text: L('Small words do big work: j’en doute (en = de cela: douter de), je n’y crois pas (y = à cela: croire à). Ça m’étonnerait is a polite, very French way to say « no »: it sounds like surprise, not attack.', 'Từ nhỏ làm việc lớn: j’en doute (en = de cela: douter de), je n’y crois pas (y = à cela: croire à). Ça m’étonnerait là cách nói « không » lịch sự, rất Pháp: nghe như ngạc nhiên, không như tấn công.') },
          { t: 'p', text: L('Asking: in everyday speech, « Tu crois que c’est vrai ? » takes the indicative. In a careful question with inversion, the subjunctive is possible: « Croyez-vous que ce soit vrai ? » — you will hear and read both; use the first in conversation.', 'Khi hỏi: trong lời nói hằng ngày, « Tu crois que c’est vrai ? » đi với trần thuật. Trong câu hỏi trang trọng có đảo ngữ, có thể dùng subjonctif: « Croyez-vous que ce soit vrai ? » — bạn sẽ nghe và đọc cả hai; khi trò chuyện hãy dùng cách thứ nhất.') },
          { t: 'mistakes', rows: [
            ['Ça m’étonnerait qu’il vient.', 'Ça m’étonnerait qu’il vienne.', L('ça m’étonnerait que + subjunctive.', 'ça m’étonnerait que + subjonctif.')],
            ['J’y doute.', 'J’en doute.', L('douter DE → en.', 'douter DE → en.')],
            ['Je n’en crois pas.', 'Je n’y crois pas.', L('croire À → y.', 'croire À → y.')]] },
        ]),
        mcq('w42d05-g-e1', 'grammar', 'subjonctif', L('« Ça m’étonnerait que Minh … superstitieux. »', '« Ça m’étonnerait que Minh … superstitieux. » (Minh mà mê tín thì mình ngạc nhiên lắm.)'), ['est', 'soit', 'sera'], 1, L('ça m’étonnerait que + subjunctive: soit.', 'ça m’étonnerait que + subjonctif: soit.')),
        mcq('w42d05-g-e2', 'grammar', 'pronouns', L('« Un chat noir porte malheur ? » — « J’… doute ! »', '« Un chat noir porte malheur ? » (Mèo đen mang lại xui xẻo à?) — « J’… doute ! »'), ['y', 'en', 'le'], 1, L('douter de cela → j’en doute.', 'douter de cela → j’en doute.')),
        mcq('w42d05-g-e3', 'grammar', 'pronouns', L('« Tu crois aux fantômes ? » (fantôme = ghost) — « Non, je n’… crois pas. »', '« Tu crois aux fantômes ? » (Cậu tin vào ma à?) — « Non, je n’… crois pas. »'), ['y', 'en', 'les'], 0, L('croire à cela → je n’y crois pas.', 'croire à cela → je n’y crois pas.')),
        mcq('w42d05-g-e4', 'grammar', 'nuance', L('Which answer is the most doubtful?', 'Câu trả lời nào nghi ngờ nhiều nhất?'), ['Ça se peut.', 'Sûrement.', 'Ça m’étonnerait.'], 2, L('Ça m’étonnerait = I doubt it, politely. Ça se peut = maybe; sûrement = probably.', 'Ça m’étonnerait = mình nghi lắm, nói lịch sự. Ça se peut = có thể; sûrement = có lẽ.')),
        text('w42d05-g-e5', 'grammar', 'subjonctif', L('Complete with aller: « Ça m’étonnerait que Kenji ___ au Japon cet été. »', 'Hoàn thành với aller: « Ça m’étonnerait que Kenji ___ au Japon cet été. » (Kenji mà về Nhật hè này thì mình ngạc nhiên lắm.)'), ['aille'], L('aller → qu’il aille (star of week 31).', 'aller → qu’il aille (ngôi sao của tuần 31).'), { frame: 'Ça m’étonnerait que Kenji ___ au Japon cet été.' }),
        order('w42d05-g-e6', 'grammar', 'nuance', L('Put in order: “I’m not so sure.”', 'Sắp xếp: “Mình không chắc đến thế đâu.”'),
          ['Je', 'n’en suis', 'pas', 'si sûre.'], L('en = de cela (sûr de); si = so.', 'en = de cela (sûr de); si = đến thế.'), ['si sûre.', 'pas', 'n’en suis', 'Je']),
        match('w42d05-g-e7', 'grammar', 'nuance', L('Match each reaction with its strength.', 'Nối mỗi phản ứng với mức độ của nó.'),
          [['Sans aucun doute !', L('sure', 'chắc chắn')], ['Ça se peut.', L('maybe', 'có thể')], ['J’en doute.', L('doubtful', 'nghi ngờ')], ['Je n’y crois pas du tout.', L('no', 'không')]],
          L('Use the thermometer: say exactly how sure you are.', 'Dùng nhiệt kế: nói chính xác bạn chắc chắn đến đâu.')),
      ],
    },
    {
      id: 'w42d05-pron', type: 'pronunciation', skill: 'pronunciation', minutes: { 45: 6, 60: 8 }, outcomes: ['o-react-doubt'],
      title: L('Pronunciation: the short words of doubt', 'Phát âm: những từ ngắn của sự nghi ngờ'),
      steps: [
        info('w42d05-p-i1', L('Fast and natural', 'Nhanh và tự nhiên'), [
          { t: 'table', head: [L('Written', 'Viết'), L('Said', 'Đọc'), L('Watch out', 'Chú ý')], rows: [
            ['J’en doute.', '[ʒɑ̃ dut]', L('two syllables; final t pronounced: [dut]', 'hai âm tiết; t cuối được đọc: [dut]')],
            ['Ça m’étonnerait.', '[sa me.tɔn.ʁɛ]', L('the e of -ne- falls: four syllables', 'chữ e của -ne- rơi: bốn âm tiết')],
            ['Je n’y crois pas.', '[ʒə ni kʁwa pa] → [ʒni kʁwa pa]', L('in fast speech the e falls; in casual speech you also hear J’y crois pas [ʒi kʁwa pa], without ne', 'khi nói nhanh, chữ e rơi; trong lời nói thân mật còn nghe J’y crois pas [ʒi kʁwa pa], không có ne')],
            ['Ça se peut.', '[sas pø]', L('the e of se falls', 'chữ e của se rơi')]] },
        ]),
        mcq('w42d05-p-e1', 'pronunciation', 'sounds', L('How many syllables do you hear in « Ça m’étonnerait »?', 'Bạn nghe thấy bao nhiêu âm tiết trong « Ça m’étonnerait »?'), ['four', 'five', 'six'], 0, L('[sa me.tɔn.ʁɛ]: the e of -ne- is silent.', '[sa me.tɔn.ʁɛ]: chữ e của -ne- câm.'), { audio: 'Ça m’étonnerait.', optionsVi: ['bốn', 'năm', 'sáu'] }),
        mcq('w42d05-p-e2', 'pronunciation', 'sounds', L('Listen. Which reaction do you hear?', 'Nghe. Bạn nghe thấy phản ứng nào?'), ['J’en doute.', 'Sans doute.'], 0, L('[ʒɑ̃ dut] = I doubt it. Sans doute [sɑ̃ dut] = probably — careful, they sound close!', '[ʒɑ̃ dut] = mình nghi lắm. Sans doute [sɑ̃ dut] = có lẽ — cẩn thận, hai cụm nghe gần giống nhau!'), { audio: 'J’en doute.' }),
        mcq('w42d05-p-e3', 'pronunciation', 'sounds', L('Listen. Which reaction do you hear?', 'Nghe. Bạn nghe thấy phản ứng nào?'), ['J’en doute.', 'Sans doute.'], 1, L('[sɑ̃ dut] = probably: the opposite direction!', '[sɑ̃ dut] = có lẽ: theo hướng ngược lại!'), { audio: 'Sans doute.' }),
        dictation('w42d05-p-dict1', 'Ça m’étonnerait qu’il pleuve ce soir.', L('ça m’étonnerait que + subjunctive: pleuve.', 'ça m’étonnerait que + subjonctif: pleuve.')),
      ],
    },
    {
      id: 'w42d05-listen', type: 'listening', skill: 'listening', minutes: { 45: 10, 60: 13 }, outcomes: ['o-react-doubt', 'o-superstitions'],
      title: L('Listening: Friday the 13th at the flat-share', 'Nghe: thứ sáu ngày 13 ở căn hộ chung'),
      steps: [
        { id: 'w42d05-l-d1', kind: 'dialogue', heading: L('« Vendredi 13 ! »', '« Thứ sáu ngày 13! »'), context: L('Friday 13 August, 18 h, in the Croix-Rousse flat-share. Kenji and Mei have invited Yuki, Linh and Minh for an apéro. Paul is working at the restaurant; Sofia is in Madrid.', 'Thứ sáu, ngày 13 tháng tám, 18 giờ, ở căn hộ chung khu Croix-Rousse. Kenji và Mei mời Yuki, Linh và Minh đến uống khai vị. Paul đang làm ở nhà hàng; Sofia đang ở Madrid.'), lines: [
          { sp: 'Minh', fr: 'Vous savez quoi ? En venant, je suis passé sous une échelle. Un peintre travaillait sur la façade.', en: 'You know what? On the way here, I walked under a ladder. A painter was working on the front of the building.', vi: 'Các cậu biết gì không? Trên đường đến đây, mình đi dưới một cái thang. Có một thợ sơn đang làm ở mặt tiền.' },
          { sp: 'Mei', fr: 'Un vendredi 13 ! Il paraît que ça porte malheur.', en: 'On a Friday the 13th! They say it brings bad luck.', vi: 'Vào thứ sáu ngày 13! Nghe nói thế là xui đấy.' },
          { sp: 'Minh', fr: 'Ça m’étonnerait que ce soit scientifique !', en: 'I’d be surprised if that was scientific!', vi: 'Chuyện đó mà khoa học thì mình ngạc nhiên lắm!' },
          { sp: 'Kenji', fr: 'En France, le vendredi 13, c’est bizarre : pour certains, il porte malheur ; pour d’autres, il porte bonheur. Certains jouent même au Loto ce jour-là !', en: 'In France, Friday the 13th is strange: for some people it brings bad luck; for others, good luck. Some people even play the lottery that day!', vi: 'Ở Pháp, thứ sáu ngày 13 lạ lắm: với một số người, nó mang lại xui xẻo; với người khác, nó mang lại may mắn. Có người còn chơi xổ số vào ngày đó!' },
          { sp: 'Yuki', fr: 'Chez nous, au Japon, c’est le chiffre 4 : il se prononce parfois comme le mot « mort ». Dans certains hôtels, il n’y a pas de chambre 4.', en: 'In Japan, it’s the number 4: it is sometimes pronounced like the word “death”. In some hotels there is no room 4.', vi: 'Ở Nhật chúng mình, đó là số 4: đôi khi nó được đọc giống chữ « chết ». Ở một số khách sạn không có phòng số 4.' },
          { sp: 'Mei', fr: 'En chinois aussi ! Le 4 ressemble au mot « mort ». Mais le 8 porte bonheur. D’ailleurs, les Jeux olympiques de Pékin ont commencé le 8 août 2008, à 20 h 08.', en: 'In Chinese too! 4 sounds like the word “death”. But 8 brings good luck. In fact, the Beijing Olympic Games began on 8 August 2008, at 8.08 p.m.', vi: 'Tiếng Trung cũng vậy! Số 4 nghe giống chữ « chết ». Nhưng số 8 mang lại may mắn. Mà Thế vận hội Bắc Kinh khai mạc ngày 8 tháng 8 năm 2008, lúc 20 giờ 08 đấy.' },
          { sp: 'Linh', fr: 'Chez nous, au Têt, on fait attention à la première personne qui entre dans la maison après minuit : il paraît qu’elle apporte la chance… ou pas, pour toute l’année.', en: 'In Vietnam, at Tết, we pay attention to the first person who comes into the house after midnight: they say that person brings luck… or not, for the whole year.', vi: 'Ở nước mình, dịp Tết, người ta để ý người đầu tiên bước vào nhà sau giao thừa: nghe nói người đó mang lại may mắn… hoặc không, cho cả năm.' },
          { sp: 'Minh', fr: 'Le xông đất ! Ma mère choisit toujours quelqu’un de gentil et qui a de la chance.', en: 'The xông đất! My mother always chooses someone kind and lucky.', vi: 'Xông đất! Mẹ mình lúc nào cũng chọn một người tốt tính và may mắn.' },
          { sp: 'Kenji', fr: 'Et toi, Minh, tu y crois ?', en: 'And you, Minh, do you believe in it?', vi: 'Còn cậu, Minh, cậu có tin không?' },
          { sp: 'Minh', fr: 'Je n’en suis pas si sûr… Mais je ne passerai plus sous une échelle. On ne sait jamais !', en: 'I’m not so sure… But I won’t walk under a ladder again. You never know!', vi: 'Mình không chắc lắm… Nhưng mình sẽ không đi dưới thang nữa. Ai mà biết được!' },
          { sp: 'Mei', fr: 'Je croise les doigts pour mon exposé mardi. Et je touche du bois : la table est en bois ! J’ai même un trèfle à quatre feuilles dans mon sac.', en: 'I’m crossing my fingers for my talk on Tuesday. And I’m touching wood: the table is wooden! I even have a four-leaf clover in my bag.', vi: 'Mình bắt chéo ngón tay cầu may cho bài nói thứ ba. Và mình gõ gỗ: bàn này bằng gỗ mà! Mình còn có cỏ bốn lá trong túi nữa.' },
          { sp: 'Kenji', fr: 'Ça m’étonnerait que tu en aies besoin : il est évident que tu connais Versailles par cœur.', en: 'I doubt you’ll need it: it’s obvious you know Versailles by heart.', vi: 'Cậu mà cần may mắn thì mình ngạc nhiên lắm: rõ ràng là cậu thuộc lòng Versailles rồi.' }],
          glossary: [['en venant', L('on the way here (gérondif, week 37)', 'trên đường đến (gérondif, tuần 37)')], ['le Loto', L('the national lottery game', 'trò xổ số quốc gia')], ['le chiffre', L('the number, the digit', 'chữ số, con số')], ['Pékin', L('Beijing', 'Bắc Kinh')], ['le Têt', L('the Vietnamese New Year (Tết)', 'Tết Nguyên đán')], ['le xông đất', L('the custom of the first visitor at Tết', 'tục xông đất ngày Tết')], ['on ne sait jamais', L('you never know', 'ai mà biết được')]] },
        mcq('w42d05-l-q1', 'listening', 'culture', L('What did Minh do on the way?', 'Minh đã làm gì trên đường đến?'), ['He broke a mirror', 'He walked under a ladder', 'He saw a black cat'], 1, L('je suis passé sous une échelle.', 'mình đi dưới một cái thang.'), { optionsVi: ['Anh làm vỡ gương', 'Anh đi dưới một cái thang', 'Anh thấy một con mèo đen'] }),
        mcq('w42d05-l-q2', 'listening', 'culture', L('According to Kenji, what is strange about Friday the 13th in France?', 'Theo Kenji, thứ sáu ngày 13 ở Pháp có gì lạ?'), ['Shops close', 'Nobody knows the date', 'For some it brings bad luck, for others good luck'], 2, L('pour certains, il porte malheur ; pour d’autres, il porte bonheur — some even play the Loto.', 'với một số người, nó mang lại xui xẻo; với người khác, may mắn — có người còn chơi xổ số.'), { optionsVi: ['Các cửa hàng đóng cửa', 'Không ai biết ngày', 'Với người này nó xui, với người kia nó may'] }),
        mcq('w42d05-l-q3', 'listening', 'culture', L('What do Japanese and Chinese have in common, according to Yuki and Mei?', 'Theo Yuki và Mei, tiếng Nhật và tiếng Trung có điểm gì chung?'), ['The number 4 can sound like the word for « death »', 'The number 13 brings bad luck', 'The number 8 brings bad luck'], 0, L('The 4 sounds like « mort » in both languages; in Chinese, 8 brings luck.', 'Số 4 nghe giống « chết » trong cả hai ngôn ngữ; trong tiếng Trung, số 8 mang lại may mắn.'), { optionsVi: ['Số 4 có thể nghe giống chữ « chết »', 'Số 13 mang lại xui xẻo', 'Số 8 mang lại xui xẻo'] }),
        text('w42d05-l-q4', 'listening', 'culture', L('At what time did the Beijing Olympic Games open on 8 August 2008? (write it the French way, e.g. 9 h 15)', 'Thế vận hội Bắc Kinh khai mạc lúc mấy giờ ngày 8 tháng 8 năm 2008? (viết kiểu Pháp, ví dụ 9 h 15)'), ['20 h 08', '20h08', '20 h 8', '20h8', '20 heures 08', '20 heures 8'], L('à 20 h 08 — four eights.', 'lúc 20 giờ 08 — bốn số tám.')),
        mcq('w42d05-l-q5', 'listening', 'culture', L('What is the xông đất that Linh and Minh describe?', 'Tục xông đất mà Linh và Minh kể là gì?'), ['A New Year dish', 'The first person who enters the house after midnight at Tết, said to bring luck or not', 'A game for children'], 1, L('la première personne qui entre dans la maison après minuit… pour toute l’année.', 'người đầu tiên bước vào nhà sau giao thừa… cho cả năm.'), { optionsVi: ['Một món ăn ngày Tết', 'Người đầu tiên vào nhà sau giao thừa ngày Tết, được cho là mang may mắn hoặc không', 'Một trò chơi trẻ em'] }),
        mcq('w42d05-l-q6', 'listening', 'nuance', L('Minh: « Je n’en suis pas si sûr… Mais je ne passerai plus sous une échelle. » What does he mean?', 'Minh: « Mình không chắc lắm… Nhưng mình sẽ không đi dưới thang nữa. » Anh muốn nói gì?'), ['He is sure it brings bad luck', 'He doubts it, but prefers to be careful', 'He will become a painter'], 1, L('A doubt, then prudence: « On ne sait jamais ! »', 'Một mối nghi, rồi sự thận trọng: « Ai mà biết được! »'), { optionsVi: ['Anh chắc là nó mang lại xui xẻo', 'Anh nghi ngờ, nhưng thích cẩn thận hơn', 'Anh sẽ trở thành thợ sơn'] }),
        mcq('w42d05-l-q7', 'listening', 'subjonctif', L('Kenji: « Ça m’étonnerait que tu en aies besoin. » Mei…', 'Kenji: « Ça m’étonnerait que tu en aies besoin. » Mei…'), ['probably doesn’t need luck: she knows her topic', 'needs a lot of luck', 'should cancel her talk'], 0, L('ça m’étonnerait que + subjunctive (aies) = I doubt it; then a certainty: il est évident que tu connais (indicative).', 'ça m’étonnerait que + subjonctif (aies) = mình nghi lắm; rồi một điều chắc chắn: il est évident que tu connais (trần thuật).'), { optionsVi: ['có lẽ không cần may mắn: cô nắm vững chủ đề', 'cần rất nhiều may mắn', 'nên hủy bài nói'] }),
        dictation('w42d05-l-dict1', 'Je n’en suis pas si sûr.', L('en = de cela; si sûr = so sure.', 'en = de cela; si sûr = chắc đến thế.'), ['Je n’en suis pas si sûre.']),
      ],
    },
    {
      id: 'w42d05-speak', type: 'speaking', skill: 'speaking', minutes: { 45: 10, 60: 13 }, outcomes: ['o-react-doubt', 'o-superstitions'],
      title: L('Speaking: how sure are you?', 'Nói: bạn chắc chắn đến đâu?'),
      steps: [
        { id: 'w42d05-s1', kind: 'speak', skill: 'speaking',
          prompt: L('A friend states a superstition as a fact. React politely with ça m’étonnerait que + subjunctive, then give a reason.', 'Một người bạn nói một điều mê tín như sự thật. Phản ứng lịch sự với ça m’étonnerait que + subjonctif, rồi nêu lý do.'),
          question: 'Casser un miroir, ça donne sept ans de malheur. C’est connu !', reference: 'Ça m’étonnerait que ce soit vrai : j’ai cassé un miroir l’année dernière, et cette année a été très bonne !' },
        { id: 'w42d05-s2', kind: 'speak', skill: 'speaking',
          prompt: L('Someone tells you a rumour. Say you are not so sure, then ask a question to check the source.', 'Ai đó kể cho bạn một tin đồn. Nói rằng bạn không chắc đến thế, rồi đặt câu hỏi để kiểm tra nguồn.'),
          question: 'Il paraît que la boulangerie ne va jamais rouvrir !', reference: 'Je n’en suis pas si sûre. Sur la porte, c’est écrit « Fermeture annuelle du 2 au 22 août ». Qui t’a dit ça ?' },
        { id: 'w42d05-s3', kind: 'speak', skill: 'speaking',
          prompt: L('A friend is nervous before a talk. Be sure for her: one certainty in the indicative, one doubt about her fear in the subjunctive, and a gesture of luck.', 'Một người bạn lo lắng trước bài nói. Hãy tự tin thay cô ấy: một điều chắc chắn ở trần thuật, một mối nghi về nỗi sợ của cô ở subjonctif, và một cử chỉ cầu may.'),
          question: 'Mardi, c’est mon exposé sur Versailles. Et si j’oubliais tout ?', reference: 'Je suis sûr que tu connais ton sujet. Ça m’étonnerait que tu oublies ton plan ! Et je croise les doigts pour toi.' },
        { id: 'w42d05-s4', kind: 'speak', skill: 'speaking', optional45: true,
          prompt: L('Tell your group about a superstition from your country, then say how much you believe in it, with the doubt thermometer.', 'Kể cho nhóm về một điều mê tín ở nước bạn, rồi nói bạn tin vào nó đến đâu, dùng nhiệt kế nghi ngờ.'),
          question: 'Et chez toi, quelles sont les superstitions ?', reference: 'Chez nous, au Têt, on fait attention à la première personne qui entre dans la maison. Moi, je n’y crois pas vraiment… mais ma grand-mère, sans aucun doute !' },
      ],
    },
    {
      id: 'w42d05-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 5, 60: 7 }, outcomes: ['o-react-doubt'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        mcq('w42d05-c1', 'grammar', 'subjonctif', L('« Ça m’étonnerait que Paul … venir ce soir : il travaille. » (pouvoir)', '« Ça m’étonnerait que Paul … venir ce soir : il travaille. » (pouvoir) (Paul mà đến được tối nay thì mình ngạc nhiên lắm: anh ấy đi làm.)'), ['peut', 'puisse', 'pourra'], 1, L('ça m’étonnerait que → subjunctive: qu’il puisse.', 'ça m’étonnerait que → subjonctif: qu’il puisse.')),
        mcq('w42d05-c2', 'vocabulary', 'culture', L('« Je touche du bois » means…', '« Je touche du bois » nghĩa là…'), ['I hope my good luck continues', 'I am a carpenter', 'I am sure I will fail'], 0, L('toucher du bois = knock on wood.', 'toucher du bois = gõ gỗ cầu may.'), { optionsVi: ['Mình mong vận may tiếp tục', 'Mình là thợ mộc', 'Mình chắc là sẽ thất bại'] }),
        mcq('w42d05-c3', 'grammar', 'nuance', L('« Sans doute » and « J’en doute » are…', '« Sans doute » và « J’en doute » là…'), ['synonyms', 'almost opposites: probably vs I doubt it', 'both rude'], 1, L('Sans doute = probably; j’en doute = I doubt it.', 'Sans doute = có lẽ; j’en doute = mình nghi lắm.'), { optionsVi: ['từ đồng nghĩa', 'gần như trái nghĩa: có lẽ và mình nghi lắm', 'đều bất lịch sự'] }),
        mcq('w42d05-c4', 'grammar', 'subjonctif', L('Review (Monday): « Je suis sûre qu’il … beau demain. »', 'Ôn (thứ hai): « Je suis sûre qu’il … beau demain. » (Mình chắc mai trời đẹp.)'), ['fasse', 'fera', 'faire'], 1, L('Certainty → indicative: il fera.', 'Chắc chắn → trần thuật: il fera.')),
      ],
    },
  ],
};

day.provenance.created = '2026-12-01';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-12-01', by: 'Claude (AI acting as French teacher) + automated QA', notes: "Reacting with doubt or certainty (sans aucun doute → ça se peut → j'en doute → ça m'étonnerait que + subjunctive → je n'y crois pas; Tu crois que… ? vs Crois-tu que… ?). Story: Friday 13 August apéro at the Croix-Rousse flat-share (Paul at work, Sofia in Madrid). Culture: French superstitions (ladder, Friday 13th lucky or unlucky, the Loto), the number 4 in Japanese and Chinese, the Beijing Olympics opening (8 August 2008, 20 h 08), the Vietnamese xông đất. Review: IPA [ʃni] for « je n'y » was wrong (no devoicing before [n]) → [ʒni], plus casual « J'y crois pas »; Vietnamese prompts now keep the French cue (croire aux / un chat noir) the answer depends on; fantôme glossed; Kenji's Vietnamese line no longer means the opposite (« nghi là »); Mei's four-leaf clover now appears in the dialogue (day 6 quotes it); « quoi que ce soit » (untaught) removed; more time formats accepted." };

module.exports = day;
