// Week 29 · Day 5 — Speaking: the little phrases of y and en (on y va, vas-y, ça y est, j’en ai assez). AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-on-y-va', fr: 'On y va ?', pos: 'phrase', ipa: 'ɔ̃.ni.va', en: 'shall we go?', vi: 'mình đi chứ?',
    ex: { fr: 'Tout le monde est prêt ? On y va !', en: 'Everyone ready? Let’s go!', vi: 'Mọi người sẵn sàng chưa? Đi thôi!' }, note: L('Question or decision — the voice decides: On y va ? / On y va !', 'Câu hỏi hay quyết định — giọng nói quyết định: On y va ? / On y va !') },
  { id: 'v-vas-y', fr: 'Vas-y ! / Allez-y !', pos: 'phrase', ipa: 'va.zi / a.le.zi', en: 'go ahead!', vi: 'cứ làm đi! / mời anh/chị!',
    ex: { fr: 'Tu veux parler ? Vas-y, on t’écoute !', en: 'You want to speak? Go ahead, we’re listening!', vi: 'Bạn muốn nói à? Cứ nói đi, mọi người đang nghe!' }, note: L('Hear the liaison z: [va.zi], [a.le.zi]. Also for encouragement: Vas-y, courage !', 'Nghe cú nối âm z: [va.zi], [a.le.zi]. Cũng dùng để cổ vũ: Vas-y, courage !') },
  { id: 'v-ca-y-est', fr: 'Ça y est !', pos: 'phrase', ipa: 'sa.jɛ', en: 'that’s it! done!', vi: 'xong rồi! được rồi!',
    ex: { fr: 'Ça y est : le concours est fermé, les histoires sont au jury !', en: 'That’s it: the contest is closed, the stories are with the jury!', vi: 'Xong rồi: cuộc thi đã đóng, các câu chuyện đã đến tay ban giám khảo!' }, note: L('Say [sa.jɛ]: y glides straight into est (said slowly: [sa.i.ɛ]).', 'Đọc [sa.jɛ]: y lướt liền vào est (khi đọc chậm: [sa.i.ɛ]).') },
  { id: 'v-jen-ai-assez', fr: 'J’en ai assez !', pos: 'phrase', ipa: 'ʒɑ̃.nɛ a.se', en: 'I’ve had enough!', vi: 'tôi chán lắm rồi!',
    ex: { fr: 'De la pluie en mai ? J’en ai assez !', en: 'Rain in May? I’ve had enough of it!', vi: 'Mưa giữa tháng năm à? Tôi chán lắm rồi!' }, note: L('Literally “I have enough of it” — the polite cousin of stronger words.', 'Nghĩa đen là “tôi đã đủ rồi” — người anh em lịch sự của những từ nặng hơn.') },
  { id: 'v-il-y-en-a', fr: 'Il y en a', pos: 'phrase', ipa: 'i.li.jɑ̃.na', en: 'there is / are (some)', vi: 'có (một ít)',
    ex: { fr: 'Des questions ? Il y en a toujours !', en: 'Questions? There are always some!', vi: 'Câu hỏi à? Lúc nào cũng có!' }, note: L('il y a + en: the two little words finally together.', 'il y a + en: hai từ nhỏ cuối cùng cũng về chung một câu.') },
];

const day = {
  ...meta(29, 5, 'b1', L('On y va ! The little phrases that run France', 'On y va ! Những cụm từ nhỏ vận hành nước Pháp')),
  prerequisites: ['fr-b1-w29-d04'],
  outcomes: [
    { id: 'o-little-phrases', ...L('Use the everyday phrases: On y va ?, Vas-y !, Allez-y !, Ça y est !, J’en ai assez, il y en a.', 'Dùng các cụm từ hằng ngày: On y va ?, Vas-y !, Allez-y !, Ça y est !, J’en ai assez, il y en a.') },
    { id: 'o-speak-y-en', ...L('Keep y and en flowing in real conversation, at speed.', 'Giữ cho y và en tuôn chảy trong hội thoại thật, ở tốc độ thật.') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w29d05-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 6, 60: 8 }, outcomes: ['o-little-phrases'],
      title: L('New words: five phrases, a thousand uses', 'Từ mới: năm cụm từ, nghìn cách dùng'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w29d05-v-match', 'vocabulary', 'conversation', L('Match each phrase with its meaning.', 'Nối mỗi cụm từ với nghĩa của nó.'),
          [['On y va ?', L('shall we go?', 'mình đi chứ?')], ['Vas-y !', L('go ahead!', 'cứ làm đi!')], ['Ça y est !', L('done! that’s it!', 'xong rồi!')],
           ['J’en ai assez !', L('I’ve had enough!', 'tôi chán lắm rồi!')], ['Il y en a', L('there are some', 'có một ít')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w29d05-v-e1', 'vocabulary', 'conversation', L('Ton ami n’ose pas commencer son histoire. Tu dis :', 'Bạn của bạn không dám bắt đầu câu chuyện. Bạn nói:'), ['J’en ai assez !', 'Vas-y, on t’écoute !', 'Ça y est !'], 1, L('Vas-y = go ahead, courage.', 'Vas-y = cứ làm đi, mạnh dạn lên.')),
      ],
    },
    {
      id: 'w29d05-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 8, 60: 11 }, outcomes: ['o-little-phrases'],
      title: L('Grammar: frozen but alive', 'Ngữ pháp: đóng băng mà vẫn sống'),
      grammarTopic: { id: 'g-y-en-phrases', level: 'b1', title: L('Fixed phrases with y and en', 'Cụm từ cố định với y và en') },
      steps: [
        info('w29d05-g-i1', L('Learn them as music', 'Học chúng như âm nhạc'), [
          { t: 'p', text: L('Some y / en sentences froze long ago into little tools. Don’t analyse them each time — keep them whole, like il y a: On y va ? (shall we?) · Vas-y / Allez-y (go ahead, after you, courage!) · Ça y est (done, finally!) · J’en ai assez (enough!) · Il y en a encore ? (any left?).', 'Một số câu với y / en đã đóng băng từ lâu thành những công cụ nhỏ. Đừng phân tích chúng mỗi lần — hãy giữ nguyên khối, như il y a: On y va ? (đi chứ?) · Vas-y / Allez-y (cứ làm đi, mời, cố lên!) · Ça y est (xong rồi!) · J’en ai assez (đủ rồi!) · Il y en a encore ? (còn không?).') },
          { t: 'tip', text: L('Register check: Vas-y to one friend, Allez-y to a group or to anyone you say vous to — including to invite them to speak first at a door or in a queue.', 'Kiểm tra sắc thái: Vas-y với một người bạn, Allez-y với một nhóm hoặc với người bạn xưng vous — kể cả để mời họ đi trước ở cửa hay nói trước trong hàng chờ.') },
        ]),
        mcq('w29d05-g-e1', 'grammar', 'conversation', L('À la porte, vous laissez passer une dame :', 'Ở cửa, bạn nhường một quý bà đi trước:'), ['Vas-y !', 'Allez-y !', 'On y va !'], 1, L('vous register → Allez-y.', 'xưng vous → Allez-y.')),
        mcq('w29d05-g-e2', 'grammar', 'conversation', L('Tu finis enfin ta dernière fiche de révision :', 'Bạn hoàn thành tấm thẻ ôn tập cuối cùng:'), ['On y va ?', 'Il y en a !', 'Ça y est !'], 2, L('Ça y est = done at last.', 'Ça y est = cuối cùng cũng xong.')),
        text('w29d05-g-e3', 'grammar', 'conversation', L('Complete: Des fiches ? Il y ___ a seize — courage !', 'Hoàn thành: Des fiches ? Il y ___ a seize — courage !'), ['en'], L('il y en a seize.', 'il y en a seize.'), { frame: 'Des fiches ? Il y ___ a seize — courage !' }),
        mcq('w29d05-g-e4', 'grammar', 'conversation', L('Troisième jour de pluie. Hugo dit :', 'Ngày mưa thứ ba. Hugo nói:'), ['J’en ai assez !', 'Allez-y !', 'Ça y est ?'], 0, L('Enough of it! — j’en ai assez.', 'Đủ lắm rồi! — j’en ai assez.')),
      ],
    },
    {
      id: 'w29d05-pron', type: 'pronunciation', skill: 'pronunciation', minutes: { 45: 7, 60: 9 }, outcomes: ['o-little-phrases'],
      title: L('Pronunciation: [zi], [jɑ̃], and three little beats', 'Phát âm: [zi], [jɑ̃], và ba nhịp nhỏ'),
      steps: [
        info('w29d05-p-i1', L('The sounds of the five phrases', 'Âm thanh của năm cụm từ'), [
          { t: 'p', text: L('Vas-y [va.zi] and allez-y [a.le.zi]: the liaison z is obligatory. On y va [ɔ̃.ni.va]: the n jumps — three little beats. Ça y est [sa.jɛ]: the y glides straight into est, no stop (said slowly: [sa.i.ɛ]). Il y en a [i.li.jɑ̃.na]: one wave — say it five times, faster each time.', 'Vas-y [va.zi] và allez-y [a.le.zi]: âm z nối là bắt buộc. On y va [ɔ̃.ni.va]: âm n nhảy — ba nhịp nhỏ. Ça y est [sa.jɛ]: y lướt liền vào est, không nghỉ (khi đọc chậm: [sa.i.ɛ]). Il y en a [i.li.jɑ̃.na]: một làn sóng — đọc năm lần, mỗi lần nhanh hơn.') },
        ]),
        mcq('w29d05-p-e1', 'pronunciation', 'conversation', L('Listen. What do you hear?', 'Nghe. Bạn nghe thấy gì?'), ['Vas-y !', 'Ça y est !'], 0, L('[va.zi]: the z liaison.', '[va.zi]: cú nối âm z.'), { audio: 'Vas-y, raconte ton histoire !' }),
        mcq('w29d05-p-e2', 'pronunciation', 'conversation', L('Listen. What is Karim doing?', 'Nghe. Karim đang làm gì?'), ['Encouraging someone to start', 'Saying goodbye'], 0, L('Vas-y, commence = go on, start.', 'Vas-y, commence = cứ bắt đầu đi.'), { audio: 'Vas-y, commence — on t’écoute tous !', optionsVi: ['Cổ vũ ai đó bắt đầu', 'Chào tạm biệt'] }),
        mcq('w29d05-p-e3', 'pronunciation', 'conversation', L('Listen. What happened?', 'Nghe. Chuyện gì vừa xảy ra?'), ['Something is finally done', 'Something is missing', 'Someone refuses'], 0, L('Ça y est — at last, done.', 'Ça y est — cuối cùng cũng xong.'), { audio: 'Ça y est ! La dernière fiche est finie !', optionsVi: ['Một việc cuối cùng đã xong', 'Thiếu một thứ gì đó', 'Ai đó từ chối'] }),
        dictation('w29d05-p-dict1', 'Allez-y, il y en a pour tout le monde !', L('The host’s sentence at every French table.', 'Câu của chủ nhà trên mọi bàn ăn Pháp.')),
      ],
    },
    {
      id: 'w29d05-speak', type: 'speaking', skill: 'speaking', minutes: { 45: 18, 60: 24 }, outcomes: ['o-little-phrases', 'o-speak-y-en'],
      title: L('Speaking: deadline eve', 'Nói: đêm trước hạn chót'),
      steps: [
        { id: 'w29d05-l-d1', kind: 'dialogue', heading: L('Vendredi soir, au café', 'Tối thứ sáu, ở quán cà phê'), context: L('Friday 14 May. Tomorrow the contest closes — and the librarian has posted a number.', 'Thứ sáu, ngày 14 tháng năm. Mai cuộc thi đóng — và cô thủ thư đã đăng một con số.'), lines: [
          { sp: 'Mei', fr: 'Regardez le site de la médiathèque : « Dernier jour demain ! Des histoires ? Il y en a déjà quarante ! »', en: 'Look at the library’s site: “Last day tomorrow! Stories? There are already forty!”', vi: 'Xem trang của thư viện này: « Mai là ngày cuối! Truyện à? Đã có bốn mươi bài rồi! »' },
          { sp: 'Karim', fr: 'Quarante ! Et nous, on y est, dans ces quarante. Mon histoire du portefeuille y est. Vas-y, le jury, lis bien !', en: 'Forty! And we are in there, in those forty. My wallet story is in there too. Go on, jury, read well!', vi: 'Bốn mươi! Và chúng ta ở trong đó, trong bốn mươi bài ấy. Chuyện chiếc ví của mình ở trong đó. Nào ban giám khảo, đọc kỹ nhé!' },
          { sp: 'Linh', fr: 'Trois semaines avant les résultats… J’y pense déjà trop. Parlons d’autre chose !', en: 'Three weeks before the results… I already think about it too much. Let’s talk about something else!', vi: 'Ba tuần nữa mới có kết quả… Mình đã nghĩ về nó nhiều quá rồi. Nói chuyện khác đi!' },
          { sp: 'Yuki', fr: 'D’accord : des cerises ! La marchande de Mei en avait deux paniers mardi. Il y en a encore ?', en: 'All right: cherries! Mei’s stallholder had two baskets on Tuesday. Are there any left?', vi: 'Được: anh đào! Cô bán hàng của Mei có hai giỏ hôm thứ ba. Còn không nhỉ?' },
          { sp: 'Mei', fr: 'Il n’y en a plus — j’y suis retournée jeudi. Mais samedi prochain, elle en aura dix paniers, c’est promis.', en: 'There are none left — I went back there on Thursday. But next Saturday she will have ten baskets, promised.', vi: 'Hết rồi — thứ năm mình đã quay lại đó. Nhưng thứ bảy tới cô ấy sẽ có mười giỏ, hứa rồi đấy.' },
          { sp: 'Linh', fr: 'Bon. Il est tard… On y va ?', en: 'Right. It’s late… Shall we go?', vi: 'Thôi. Muộn rồi… Đi chứ?' },
          { sp: 'Karim', fr: 'Allez-y, moi je ferme le café — et je travaille demain. Ça y est, les amis : bonne nuit !', en: 'Off you go, I’m closing the café — and I work tomorrow. There we are, friends: good night!', vi: 'Mọi người đi trước đi, mình đóng quán — mai mình còn làm việc. Xong xuôi, các bạn: ngủ ngon!' }],
          glossary: [['le site', L('the website (week 4: the Tandem Lyon site)', 'trang web (tuần 4: trang Tandem Lyon)')], ['d’autre chose', L('about something else', 'về chuyện khác')]] },
        mcq('w29d05-l-q1', 'listening', 'conversation', L('How many stories are in so far?', 'Đã có bao nhiêu bài dự thi?'), ['Fourteen', 'Forty', 'Four hundred'], 1, L('Il y en a déjà quarante !', 'Il y en a déjà quarante !'), { optionsVi: ['Mười bốn', 'Bốn mươi', 'Bốn trăm'] }),
        mcq('w29d05-l-q2', 'listening', 'conversation', L('« J’y pense déjà trop » — Linh thinks too much about…', '« J’y pense déjà trop » — Linh nghĩ quá nhiều về…'), ['the cherries', 'the results', 'the café'], 1, L('Trois semaines avant les résultats… j’y pense.', 'Trois semaines avant les résultats… j’y pense.'), { optionsVi: ['anh đào', 'kết quả', 'quán cà phê'] }),
        mcq('w29d05-l-q3', 'listening', 'quantities', L('Any cherries left?', 'Còn anh đào không?'), ['Yes, two baskets', 'No — but ten baskets next Saturday', 'Yes, ten baskets'], 1, L('Il n’y en a plus… mais elle en aura dix paniers.', 'Il n’y en a plus… mais elle en aura dix paniers.'), { optionsVi: ['Còn, hai giỏ', 'Hết — nhưng thứ bảy tới có mười giỏ', 'Còn, mười giỏ'] }),
        { id: 'w29d05-s1', kind: 'speak', skill: 'speaking',
          prompt: L('Hurry a friend aloud: suggest leaving (On y va ?), encourage them (Vas-y !), and celebrate when it’s done (Ça y est !).', 'Giục một người bạn: đề nghị đi (On y va ?), cổ vũ (Vas-y !), và ăn mừng khi xong (Ça y est !).'),
          question: 'Attends, je cherche mes clés…', reference: 'On y va ? Le film commence dans vingt minutes ! Tes clés ? Regarde dans ton sac… vas-y, cherche bien ! … Ça y est ? Super — on y va !' },
        { id: 'w29d05-s2', kind: 'speak', skill: 'speaking',
          prompt: L('At the table, be the host: offer more (Il y en a encore), insist politely (Allez-y !), accept a refusal with en (vous n’en voulez plus ?).', 'Ở bàn ăn, làm chủ nhà: mời thêm (Il y en a encore), mời khéo (Allez-y !), chấp nhận lời từ chối với en (vous n’en voulez plus ?).'),
          question: 'C’était délicieux, merci !', reference: 'Du gâteau ? Il y en a encore, allez-y ! Vous n’en voulez plus ? Vraiment ? Alors je vous en donne une tranche pour demain — pas de discussion !' },
        { id: 'w29d05-s3', kind: 'speak', skill: 'speaking',
          prompt: L('June oral practice: « Qu’est-ce qui vous aide à apprendre le français ? » Answer with y and en: des amis (j’en ai…), la classe (j’y vais…), des fiches (j’en fais…).', 'Luyện thi nói tháng sáu: « Qu’est-ce qui vous aide à apprendre le français ? » Trả lời với y và en: des amis (j’en ai…), la classe (j’y vais…), des fiches (j’en fais…).'),
          question: 'Qu’est-ce qui vous aide à apprendre le français ?', reference: 'D’abord, mes amis : j’en ai qui ne parlent que français avec moi. Ensuite, la classe du lundi — j’y vais toujours avec plaisir. Et les fiches de vocabulaire : j’en fais une par jour. Le secret ? On apprend mieux quand on rit !' },
        { id: 'w29d05-s4', kind: 'speak', skill: 'speaking', optional45: true,
          prompt: L('Complain gently about something (J’en ai assez de + noun), then propose a fix (Et si on… ?).', 'Than nhẹ về một điều gì đó (J’en ai assez de + danh từ), rồi đề xuất giải pháp (Et si on… ?).'),
          question: 'Ça va ? Tu as l’air fatigué…', reference: 'J’en ai assez du bruit de ma rue — les motos, toute la nuit ! Et si on étudiait à la médiathèque demain ? On y est tranquilles, et le café d’à côté fait des gâteaux…' },
      ],
    },
    {
      id: 'w29d05-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 6, 60: 8 }, outcomes: ['o-little-phrases'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        mcq('w29d05-c1', 'grammar', 'conversation', L('Le tram arrive. Tu dis :', 'Tàu điện đến. Bạn nói:'), ['On y va !', 'Il y en a !', 'J’en ai assez !'], 0, L('Time to go: on y va !', 'Đến giờ đi: on y va !')),
        text('w29d05-c2', 'grammar', 'conversation', L('Complete: Du gâteau ? Allez-y, il y ___ a pour tout le monde !', 'Hoàn thành: Du gâteau ? Allez-y, il y ___ a pour tout le monde !'), ['en'], L('il y en a pour tout le monde.', 'il y en a pour tout le monde.'), { frame: 'Du gâteau ? Allez-y, il y ___ a pour tout le monde !' }),
        mcq('w29d05-c3', 'grammar', 'obligation', L('Ton problème ? À ta place, j’… parlerais à Mme Dubois.', 'Vấn đề của bạn ư? À ta place, j’… parlerais à Mme Dubois.'), ['en', 'y', 'le'], 0, L('parler DE son problème → en: j’en parlerais (week 27’s advice tool, week 29’s pronoun).', 'parler DE vấn đề → en: j’en parlerais (công cụ khuyên tuần 27, đại từ tuần 29).')),
      ],
    },
  ],
};

day.provenance.created = '2026-12-01';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-12-01', by: 'Claude (AI acting as French teacher) + automated QA', notes: "An intonation-only TTS item (On y va ? vs On y va !) replaced with a content question, per the audio rule. Ça y est's IPA tie character simplified. The c3 review item rebuilt: its prompt never established what en referred to. Canon: the librarian's site counts forty entries on the eve; Karim's story is among them (he submitted in April, week 26)." };

require('./_culture')(day);
module.exports = day;
