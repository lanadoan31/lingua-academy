// Week 31 · Day 2 — Listening and pronunciation: hearing the subjunctive; Karim plans results day. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-nerveux', fr: 'nerveux / nerveuse', pos: 'adjective', ipa: 'nɛʁ.vø', en: 'nervous', vi: 'bồn chồn, căng thẳng',
    ex: { fr: 'Avant les résultats, tout le monde est un peu nerveux.', en: 'Before the results, everyone is a bit nervous.', vi: 'Trước ngày có kết quả, ai cũng hơi bồn chồn.' }, note: L('Feminine nerveuse [nɛʁ.vøz], like sérieux / sérieuse.', 'Giống cái nerveuse [nɛʁ.vøz], như sérieux / sérieuse.') },
  { id: 'v-sinquieter', fr: 's’inquiéter', pos: 'verb', ipa: 'sɛ̃.kje.te', en: 'to worry', vi: 'lo lắng',
    ex: { fr: 'Ne t’inquiète pas : tout va bien se passer.', en: 'Don’t worry: everything will go fine.', vi: 'Đừng lo: mọi chuyện sẽ ổn thôi.' }, note: L('The verb of inquiet. Ne t’inquiète pas — France’s favourite reassurance.', 'Động từ của inquiet. Ne t’inquiète pas — câu trấn an ưa thích của nước Pháp.') },
  { id: 'v-rassurer', fr: 'rassurer', pos: 'verb', ipa: 'ʁa.sy.ʁe', en: 'to reassure', vi: 'trấn an',
    ex: { fr: 'Sa voix calme rassure toute la classe.', en: 'Her calm voice reassures the whole class.', vi: 'Giọng nói điềm tĩnh của cô trấn an cả lớp.' }, note: L('re- + assurer: to make sure again.', 're- + assurer: làm cho yên tâm trở lại.') },
  { id: 'v-battre', fr: 'battre', pos: 'verb', ipa: 'batʁ', en: 'to beat', vi: 'đập (tim), đánh',
    ex: { fr: 'Mon cœur bat trop vite !', en: 'My heart is beating too fast!', vi: 'Tim tôi đập nhanh quá!' }, note: L('je bats, tu bats, il bat — one t in the singular.', 'je bats, tu bats, il bat — một chữ t ở số ít.') },
  { id: 'v-profond', fr: 'profond / profonde', pos: 'adjective', ipa: 'pʁɔ.fɔ̃', en: 'deep', vi: 'sâu',
    ex: { fr: 'Une respiration profonde, et ça va mieux.', en: 'One deep breath, and it gets better.', vi: 'Một hơi thở sâu, và mọi thứ dễ chịu hơn.' }, note: L('la respiration — the noun of respirer (week 26).', 'la respiration — danh từ của respirer (tuần 26).') },
];

const day = {
  ...meta(31, 2, 'b1', L('Hearing the subjunctive: vienne, fasse, soit', 'Nghe subjonctif: vienne, fasse, soit')),
  prerequisites: ['fr-b1-w31-d01'],
  outcomes: [
    { id: 'o-hear-subj', ...L('Hear the subjunctive on the star verbs: il vient / qu’il vienne, il fait / qu’il fasse, il est / qu’il soit, il va / qu’il aille.', 'Nghe ra subjonctif ở các động từ ngôi sao: il vient / qu’il vienne, il fait / qu’il fasse, il est / qu’il soit, il va / qu’il aille.') },
    { id: 'o-plan-necessities', ...L('Follow a plan built from necessities (il faut que…) and reassure a nervous friend.', 'Theo dõi một kế hoạch xây từ những điều phải làm (il faut que…) và trấn an một người bạn đang lo.') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w31d02-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 5, 60: 7 }, outcomes: ['o-plan-necessities'],
      title: L('New words: nerves and deep breaths', 'Từ mới: nỗi bồn chồn và hơi thở sâu'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w31d02-v-match', 'vocabulary', 'emotions', L('Match each word with its meaning.', 'Nối mỗi từ với nghĩa của nó.'),
          [['nerveux', L('nervous', 'bồn chồn')], ['s’inquiéter', L('to worry', 'lo lắng')], ['rassurer', L('to reassure', 'trấn an')],
           ['battre', L('to beat', 'đập')], ['profond', L('deep', 'sâu')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w31d02-v-e1', 'vocabulary', 'emotions', L('Ton ami est nerveux. Tu veux le…', 'Bạn của bạn đang bồn chồn. Bạn muốn…'), ['rassurer', 'battre', 'peser'], 0, L('rassurer — with calm words.', 'trấn an — bằng những lời điềm tĩnh.')),
      ],
    },
    {
      id: 'w31d02-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 8, 60: 10 }, outcomes: ['o-hear-subj'],
      title: L('Grammar: the subjunctive for your ear', 'Ngữ pháp: subjonctif cho đôi tai'),
      grammarTopic: { id: 'g-subj-hearing', level: 'b1', title: L('Hearing indicative vs subjunctive on the star verbs', 'Nghe lối trần thuật và subjonctif ở các động từ ngôi sao') },
      steps: [
        info('w31d02-g-i1', L('Where the change is loud', 'Nơi sự thay đổi vang to'), [
          { t: 'table', head: [L('Indicative', 'Trần thuật'), L('Subjunctive', 'Subjonctif'), L('What you hear', 'Bạn nghe thấy gì')], rows: [
            ['il vient [vjɛ̃]', 'qu’il vienne [vjɛn]', L('the nasal opens into [ɛn]', 'âm mũi mở thành [ɛn]')],
            ['il fait [fɛ]', 'qu’il fasse [fas]', L('a brand-new [as]', 'một âm [as] mới tinh')],
            ['il est [ɛ]', 'qu’il soit [swa]', L('a completely new word', 'một từ hoàn toàn mới')],
            ['il va [va]', 'qu’il aille [aj]', L('[va] becomes [aj]', '[va] biến thành [aj]')]] },
          { t: 'tip', text: L('Honest note: for -er verbs, il parle and qu’il parle sound identical — only nous/vous change (parlions, parliez). Your ear should hunt the stars: vienne, fasse, soit, aille, aie.', 'Ghi chú thật lòng: với động từ -er, il parle và qu’il parle nghe y hệt — chỉ nous/vous thay đổi (parlions, parliez). Đôi tai của bạn nên săn các ngôi sao: vienne, fasse, soit, aille, aie.') },
        ]),
        mcq('w31d02-g-e1', 'grammar', 'subjonctif', L('« Il faut qu’il … là à onze heures. » (être)', '« Il faut qu’il … ở đó lúc mười một giờ. » (être)'), ['est', 'soit', 'sera'], 1, L('qu’il soit [swa].', 'qu’il soit [swa].')),
        text('w31d02-g-e2', 'grammar', 'subjonctif', L('Complete with venir: Il faut que tout le monde ___ samedi !', 'Hoàn thành với venir: Il faut que tout le monde ___ thứ bảy!'), ['vienne'], L('[vjɛn]: the nasal opens.', '[vjɛn]: âm mũi mở ra.'), { frame: 'Il faut que tout le monde ___ samedi !' }),
        mcq('w31d02-g-e3', 'grammar', 'subjonctif', L('Quelle paire change de son ?', 'Cặp nào đổi âm?'), ['il va / qu’il aille', 'il parle / qu’il parle', 'il mange / qu’il mange'], 0, L('[va] → [aj]: loud and clear.', '[va] → [aj]: to và rõ.')),
        mcq('w31d02-g-e4', 'grammar', 'subjonctif', L('« Il faut que nous … calmes. » (rester)', '« Il faut que nous … bình tĩnh. » (rester)'), ['restons', 'restions', 'resterons'], 1, L('nous → -ions: que nous restions.', 'nous → -ions: que nous restions.')),
      ],
    },
    {
      id: 'w31d02-listen', type: 'listening', skill: 'listening', minutes: { 45: 15, 60: 20 }, outcomes: ['o-hear-subj', 'o-plan-necessities'],
      title: L('Listening: operation results day', 'Nghe: chiến dịch ngày kết quả'),
      steps: [
        mcq('w31d02-l-a1', 'listening', 'subjonctif', L('Listen. Fact or necessity?', 'Nghe. Sự thật hay điều phải làm?'), ['Fact — il vient', 'Necessity — qu’il vienne'], 1, L('[vjɛn]: qu’il vienne.', '[vjɛn]: qu’il vienne.'), { audio: 'Il faut absolument qu’Omar vienne avec nous.', optionsVi: ['Sự thật — il vient', 'Điều phải làm — qu’il vienne'] }),
        mcq('w31d02-l-a2', 'listening', 'subjonctif', L('Listen. Which do you hear?', 'Nghe. Bạn nghe thấy dạng nào?'), ['il fait beau', 'qu’il fasse beau'], 1, L('[fas]: fasse.', '[fas]: fasse.'), { audio: 'Pour le pique-nique, il faut qu’il fasse beau.' }),
        mcq('w31d02-l-a3', 'listening', 'subjonctif', L('Listen. Fact or necessity?', 'Nghe. Sự thật hay điều phải làm?'), ['Fact — elle est calme', 'Necessity — qu’elle soit calme'], 0, L('[ɛ]: elle est — a fact.', '[ɛ]: elle est — một sự thật.'), { audio: 'Sofia est très calme à l’hôpital.', optionsVi: ['Sự thật — elle est calme', 'Điều phải làm — qu’elle soit calme'] }),
        { id: 'w31d02-l-d1', kind: 'dialogue', heading: L('Opération samedi 5 juin', 'Chiến dịch thứ bảy 5 tháng sáu'), context: L('Tuesday 25 May, at the café. Karim has a plan for results day — a plan made entirely of necessities.', 'Thứ ba, ngày 25 tháng năm, ở quán cà phê. Karim có một kế hoạch cho ngày kết quả — một kế hoạch làm hoàn toàn từ những điều phải làm.'), lines: [
          { sp: 'Karim', fr: 'Samedi 5 juin, onze heures : la médiathèque publie les résultats. Alors voilà le plan. D’abord, il faut que tout le monde soit au café à dix heures et demie.', en: 'Saturday 5 June, eleven o’clock: the library publishes the results. So here is the plan. First, everyone must be at the café at half past ten.', vi: 'Thứ bảy 5 tháng sáu, mười một giờ: thư viện công bố kết quả. Vậy kế hoạch đây. Trước hết, mọi người phải có mặt ở quán lúc mười giờ rưỡi.' },
          { sp: 'Mei', fr: 'Il faut que j’apporte mon ordinateur pour lire le site ?', en: 'I must bring my computer to read the site?', vi: 'Em phải mang máy tính để đọc trang web à?' },
          { sp: 'Karim', fr: 'Exactement. Et il faut que la connexion marche…', en: 'Exactly. And the connection must work…', vi: 'Chính xác. Và mạng phải chạy…' },
          { sp: 'Mei', fr: 'Je m’en occupe !', en: 'I’ll take care of it!', vi: 'Em lo vụ đó!' },
          { sp: 'Linh', fr: 'Et moi ?', en: 'And me?', vi: 'Còn em?' },
          { sp: 'Karim', fr: 'Toi, Linh, il faut que tu sois là, c’est tout. Et il faut que ton cœur batte doucement : respiration profonde, thé vert, amis autour.', en: 'You, Linh, you just have to be there. And your heart must beat gently: deep breathing, green tea, friends around.', vi: 'Em, Linh, em chỉ cần có mặt. Và tim em phải đập thật nhẹ: thở sâu, trà xanh, bạn bè xung quanh.' },
          { sp: 'Yuki', fr: 'Je suis déjà nerveuse… Il faut que quelqu’un me rassure toutes les dix minutes !', en: 'I’m already nervous… Someone must reassure me every ten minutes!', vi: 'Em đã bồn chồn rồi… Phải có ai trấn an em mười phút một lần!' },
          { sp: 'Karim', fr: 'Ne t’inquiète pas, Yuki : c’est le travail de Minh. Et une dernière chose — il faut qu’Omar vienne aussi. Gagnants ou pas, à midi : grand déjeuner. Quarante-deux histoires, quatre amis, une table !', en: 'Don’t worry, Yuki: that’s Minh’s job. And one last thing — Omar must come too. Winners or not, at noon: big lunch. Forty-two stories, four friends, one table!', vi: 'Đừng lo, Yuki: đó là việc của Minh. Và điều cuối — Omar cũng phải đến. Thắng hay không, giữa trưa: bữa trưa lớn. Bốn mươi hai câu chuyện, bốn người bạn, một chiếc bàn!' }],
          glossary: [['la connexion', L('the (internet) connection', 'kết nối mạng')], ['la respiration', L('breathing — the noun of respirer (week 26)', 'hơi thở — danh từ của respirer (tuần 26)')]] },
        mcq('w31d02-l-q1', 'listening', 'subjonctif', L('When must everyone be at the café?', 'Mọi người phải có mặt ở quán lúc mấy giờ?'), ['At 10:30 on Saturday 5 June', 'At 11:00 on Sunday', 'At noon on Friday'], 0, L('il faut que tout le monde soit au café à dix heures et demie.', 'il faut que tout le monde soit au café à dix heures et demie.'), { optionsVi: ['10 giờ 30 thứ bảy 5 tháng sáu', '11 giờ chủ nhật', 'Giữa trưa thứ sáu'] }),
        mcq('w31d02-l-q2', 'listening', 'subjonctif', L('What is Mei’s mission?', 'Nhiệm vụ của Mei là gì?'), ['Bring the computer and make the connection work', 'Bring tea', 'Call the library'], 0, L('son ordinateur, et la connexion — je m’en occupe !', 'máy tính, và mạng — je m’en occupe !'), { optionsVi: ['Mang máy tính và lo kết nối mạng', 'Mang trà', 'Gọi cho thư viện'] }),
        mcq('w31d02-l-q3', 'listening', 'emotions', L('What is Minh’s job on the day?', 'Việc của Minh hôm đó là gì?'), ['Reading the results', 'Reassuring Yuki every ten minutes', 'Making lunch'], 1, L('il faut que quelqu’un me rassure… c’est le travail de Minh.', 'phải có ai trấn an em… đó là việc của Minh.'), { optionsVi: ['Đọc kết quả', 'Trấn an Yuki mười phút một lần', 'Nấu bữa trưa'] }),
        mcq('w31d02-l-q4', 'listening', 'subjonctif', L('What happens at noon, winners or not?', 'Giữa trưa có gì, thắng hay không?'), ['A big lunch together', 'Everyone goes home', 'A new contest'], 0, L('Gagnants ou pas, à midi : grand déjeuner.', 'Thắng hay không, giữa trưa: bữa trưa lớn.'), { optionsVi: ['Một bữa trưa lớn cùng nhau', 'Ai về nhà nấy', 'Một cuộc thi mới'] }),
        dictation('w31d02-l-dict1', 'Il faut que tout le monde soit au café à dix heures et demie.', L('The plan’s first necessity.', 'Điều phải làm đầu tiên của kế hoạch.')),
      ],
    },
    {
      id: 'w31d02-pron', type: 'pronunciation', skill: 'pronunciation', minutes: { 45: 7, 60: 9 }, outcomes: ['o-hear-subj'],
      title: L('Pronunciation: the star ladder', 'Phát âm: chiếc thang ngôi sao'),
      steps: [
        info('w31d02-p-i1', L('Five pairs, five stars', 'Năm cặp, năm ngôi sao'), [
          { t: 'p', text: L('Say each pair aloud, three times: il est / qu’il soit · il a / qu’il ait · il va / qu’il aille · il fait / qu’il fasse · il vient / qu’il vienne. The subjunctive star always sounds DIFFERENT — that is why they are stars.', 'Đọc to từng cặp, ba lần: il est / qu’il soit · il a / qu’il ait · il va / qu’il aille · il fait / qu’il fasse · il vient / qu’il vienne. Ngôi sao subjonctif luôn nghe KHÁC — vì thế chúng mới là ngôi sao.') },
        ]),
        mcq('w31d02-p-e1', 'pronunciation', 'subjonctif', L('Listen. Which do you hear?', 'Nghe. Bạn nghe thấy dạng nào?'), ['il est', 'qu’il soit'], 1, L('[swa]: soit.', '[swa]: soit.'), { audio: 'Il faut qu’il soit patient.' }),
        mcq('w31d02-p-e2', 'pronunciation', 'subjonctif', L('Listen. Which do you hear?', 'Nghe. Bạn nghe thấy dạng nào?'), ['elle va', 'qu’elle aille'], 1, L('[aj]: aille.', '[aj]: aille.'), { audio: 'Il faut qu’elle aille à la médiathèque.' }),
        mcq('w31d02-p-e3', 'pronunciation', 'subjonctif', L('Listen. Which do you hear?', 'Nghe. Bạn nghe thấy dạng nào?'), ['il vient', 'qu’il vienne'], 0, L('[vjɛ̃]: the closed nasal — il vient.', '[vjɛ̃]: âm mũi đóng — il vient.'), { audio: 'Omar vient souvent au café maintenant.' }),
        dictation('w31d02-p-dict1', 'Respire profondément, et que ton cœur batte doucement.', L('The calm-down line — subjunctive included.', 'Câu hạ hỏa — kèm cả subjonctif.')),
      ],
    },
    {
      id: 'w31d02-produce', type: 'production', skill: 'speaking', minutes: { 45: 5, 60: 7 }, outcomes: ['o-plan-necessities'],
      title: L('Speaking: your own operation plan', 'Nói: kế hoạch chiến dịch của bạn'),
      steps: [
        { id: 'w31d02-s1', kind: 'speak', skill: 'speaking',
          prompt: L('Plan an important day aloud with three il faut que (people, things, feelings) — and one reassurance for a nervous friend.', 'Lên kế hoạch to cho một ngày quan trọng với ba il faut que (người, vật, cảm xúc) — và một câu trấn an cho người bạn đang lo.'),
          question: 'Alors, ce grand jour — quel est le plan ?', reference: 'Le plan ! Il faut que tout le monde soit là à dix heures. Il faut que j’apporte le gâteau et les photos. Et il faut que nous restions calmes — surtout moi. Toi, ne t’inquiète pas : respire profondément, je suis là.' },
      ],
    },
    {
      id: 'w31d02-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 5, 60: 7 }, outcomes: ['o-hear-subj'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        mcq('w31d02-c1', 'vocabulary', 'emotions', L('Avant les résultats, le cœur de Yuki… vite.', 'Trước ngày kết quả, tim của Yuki… nhanh.'), ['bat', 'rassure', 'pèse'], 0, L('battre: son cœur bat.', 'battre: tim cô ấy đập.')),
        text('w31d02-c2', 'grammar', 'subjonctif', L('Complete with faire: Pour le déjeuner au parc, il faut qu’il ___ beau !', 'Hoàn thành với faire: Để ăn trưa ở công viên, il faut qu’il ___ beau !'), ['fasse'], L('faire → qu’il fasse.', 'faire → qu’il fasse.'), { frame: 'Pour le déjeuner au parc, il faut qu’il ___ beau !' }),
        mcq('w31d02-c3', 'grammar', 'quantities', L('Review from week 29: La connexion ? Mei s’… occupe !', 'Ôn tuần 29: Mạng ư? Mei s’… occupe !'), ['y', 'en', 'les'], 1, L('s’occuper de → s’en occuper.', 's’occuper de → s’en occuper.')),
      ],
    },
  ],
};

day.provenance.created = '2026-12-01';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-12-01', by: 'Claude (AI acting as French teacher) + automated QA', notes: "All graded ear items use audible star contrasts (vient/vienne, fait/fasse, est/soit, va/aille); the -er-verbs-sound-identical fact is stated honestly, as in weeks 27–28. Karim's results-day plan sets next Saturday's canon: café at 10:30, Mei's computer, Minh reassures Yuki, lunch at noon whatever happens." };

require('./_culture')(day);
module.exports = day;
