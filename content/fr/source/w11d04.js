// Week 11 · Day 4 — venir; chez; inviting, accepting and refusing; writing a reply to an invitation. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-venir', fr: 'venir', pos: 'verb', ipa: 'və.niʁ', en: 'to come', vi: 'đến',
    ex: { fr: 'Tu viens à la fête samedi ?', en: 'Are you coming to the party on Saturday?', vi: 'Thứ bảy bạn có đến bữa tiệc không?' }, note: L('Irregular. venir de = to come from: Je viens de Hanoï.', 'Bất quy tắc. venir de = đến từ: Je viens de Hanoï.'),
    conj: L('je viens, tu viens, il/elle/on vient, nous venons, vous venez, ils/elles viennent', 'je viens, tu viens, il/elle/on vient, nous venons, vous venez, ils/elles viennent') },
  { id: 'v-chez', fr: 'chez', pos: 'preposition', ipa: 'ʃe', en: 'at / to (someone’s home or shop)', vi: 'ở nhà (ai), đến nhà (ai)',
    ex: { fr: 'On mange chez moi ce soir.', en: 'We’re eating at my place tonight.', vi: 'Tối nay mình ăn ở nhà mình.' }, note: L('chez moi, chez toi, chez Sofia, chez le médecin.', 'chez moi, chez toi, chez Sofia, chez le médecin.') },
  { id: 'v-fete', fr: 'fête', pos: 'noun', gender: 'f', article: 'la', plural: 'fêtes', ipa: 'fɛt', en: 'party; celebration', vi: 'bữa tiệc; lễ hội',
    ex: { fr: 'On fait une fête pour le Nouvel An.', en: 'We’re having a party for New Year.', vi: 'Chúng mình tổ chức tiệc mừng năm mới.' }, note: L('Bonnes fêtes ! = Happy holidays! (in December)', 'Bonnes fêtes ! = Chúc mừng ngày lễ! (vào tháng mười hai)') },
  { id: 'v-soiree', fr: 'soirée', pos: 'noun', gender: 'f', article: 'la', plural: 'soirées', ipa: 'swa.ʁe', en: 'evening; evening party', vi: 'buổi tối; buổi tiệc tối',
    ex: { fr: 'Merci pour cette belle soirée !', en: 'Thank you for this lovely evening!', vi: 'Cảm ơn vì buổi tối tuyệt vời này!' }, note: L('le soir = the evening (time); la soirée = the whole evening, or an evening event.', 'le soir = buổi tối (thời điểm); la soirée = cả buổi tối, hoặc một sự kiện buổi tối.') },
  { id: 'v-invitation', fr: 'invitation', pos: 'noun', gender: 'f', article: 'l’', plural: 'invitations', ipa: 'ɛ̃.vi.ta.sjɔ̃', en: 'invitation', vi: 'lời mời, thiệp mời',
    ex: { fr: 'Merci pour l’invitation !', en: 'Thanks for the invitation!', vi: 'Cảm ơn lời mời nhé!' }, note: L('inviter = to invite (week 4).', 'inviter = mời (tuần 4).') },
  { id: 'v-accepter', fr: 'accepter', pos: 'verb', ipa: 'ak.sɛp.te', en: 'to accept', vi: 'nhận lời, chấp nhận',
    ex: { fr: 'J’accepte avec plaisir.', en: 'I accept with pleasure.', vi: 'Tôi vui lòng nhận lời.' }, note: L('The opposite: refuser (to refuse).', 'Ngược lại: refuser (từ chối).') },
  { id: 'v-malheureusement', fr: 'malheureusement', pos: 'adverb', ipa: 'ma.lø.ʁøz.mɑ̃', en: 'unfortunately', vi: 'tiếc là, thật không may',
    ex: { fr: 'Malheureusement, je ne suis pas libre.', en: 'Unfortunately, I’m not free.', vi: 'Tiếc là tôi không rảnh.' }, note: L('From malheureux (unhappy) + -ment. heureusement = fortunately.', 'Từ malheureux (bất hạnh) + -ment. heureusement = may mắn thay.') },
  { id: 'v-apporter', fr: 'apporter', pos: 'verb', ipa: 'a.pɔʁ.te', en: 'to bring', vi: 'mang đến',
    ex: { fr: 'J’apporte un dessert ?', en: 'Shall I bring a dessert?', vi: 'Mình mang món tráng miệng đến nhé?' }, note: null },
];

const day = {
  ...meta(11, 4, 'a1', L('Are you coming? venir and invitations', 'Bạn có đến không? venir và lời mời')),
  prerequisites: ['fr-a1-w11-d03'],
  outcomes: [
    { id: 'o-venir', ...L('Conjugate venir and use chez.', 'Chia động từ venir và dùng chez.') },
    { id: 'o-invite', ...L('Invite someone, accept, or refuse politely with a reason.', 'Mời ai đó, nhận lời, hoặc từ chối lịch sự kèm lý do.') },
    { id: 'o-write-reply', ...L('Write a reply to an invitation (about 40 words).', 'Viết thư trả lời một lời mời (khoảng 40 từ).') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w11d04-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 6, 60: 8 }, outcomes: ['o-invite'],
      title: L('New words: invitations', 'Từ mới: lời mời'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w11d04-v-match', 'vocabulary', 'invitations', L('Match each word with its meaning.', 'Nối mỗi từ với nghĩa của nó.'),
          [['venir', L('to come', 'đến')], ['la fête', L('the party', 'bữa tiệc')], ['accepter', L('to accept', 'nhận lời')],
           ['malheureusement', L('unfortunately', 'tiếc là')], ['apporter', L('to bring', 'mang đến')], ['chez moi', L('at my place', 'ở nhà tôi')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w11d04-v-e1', 'vocabulary', 'invitations', L('“Chez Sofia” means…', '“Chez Sofia” nghĩa là…'), ['with Sofia', 'at Sofia’s place', 'for Sofia'], 1, L('chez + person = at / to that person’s home.', 'chez + người = ở / đến nhà người đó.'), { optionsVi: ['cùng Sofia', 'ở nhà Sofia', 'cho Sofia'] }),
      ],
    },
    {
      id: 'w11d04-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 12, 60: 15 }, outcomes: ['o-venir', 'o-invite'],
      title: L('Grammar: venir; inviting and answering', 'Ngữ pháp: venir; mời và trả lời'),
      grammarTopic: { id: 'g-venir-invitations', level: 'a1', title: L('venir in the present; chez; inviting, accepting, refusing', 'venir ở thì hiện tại; chez; mời, nhận lời, từ chối') },
      steps: [
        info('w11d04-g-i1', L('venir: to come', 'venir: đến'), [
          { t: 'objective', text: L('By the end of this lesson you can invite friends and answer an invitation.', 'Cuối bài, bạn có thể mời bạn bè và trả lời một lời mời.') },
          { t: 'conj', verb: 'venir', rows: [
            ['je viens', 'ʒə vjɛ̃', L('I come', 'tôi đến')], ['tu viens', 'ty vjɛ̃', L('you come', 'bạn đến')], ['il / elle / on vient', 'il vjɛ̃', L('he / she comes', 'anh ấy / cô ấy đến')],
            ['nous venons', 'nu və.nɔ̃', L('we come', 'chúng tôi đến')], ['vous venez', 'vu və.ne', L('you come', 'các bạn đến')], ['ils / elles viennent', 'il vjɛn', L('they come', 'họ đến')]] },
          { t: 'tip', text: L('je viens, tu viens, il vient sound the same [vjɛ̃]. In ils viennent, the n is heard: [vjɛn].', 'je viens, tu viens, il vient đọc giống nhau [vjɛ̃]. Trong ils viennent, nghe thấy âm n: [vjɛn].') },
          { t: 'examples', rows: [
            ['Tu viens au cinéma avec nous ?', L('Are you coming to the cinema with us?', 'Bạn đi xem phim với bọn mình không?')],
            ['Je viens de Hanoï.', L('I come from Hanoi.', 'Tôi đến từ Hà Nội.')],
            ['Venez chez moi samedi !', L('Come to my place on Saturday!', 'Thứ bảy đến nhà tôi nhé!')]] },
          { t: 'p', text: L('chez + person or pronoun = at / to someone’s home: chez moi, chez toi, chez nous, chez Linh. No article: chez moi, not à la maison de moi.', 'chez + người hoặc đại từ = ở / đến nhà ai: chez moi, chez toi, chez nous, chez Linh. Không có mạo từ: chez moi, không nói à la maison de moi.') },
        ]),
        info('w11d04-g-i2', L('Invite, accept, refuse', 'Mời, nhận lời, từ chối'), [
          { t: 'table', head: [L('To…', 'Để…'), L('Useful French', 'Tiếng Pháp hữu ích')], rows: [
            [L('invite', 'mời'), 'Tu veux venir… ? Tu es libre samedi ? Ça te dit de venir… ? Je t’invite !'],
            [L('accept', 'nhận lời'), 'Oui, avec plaisir ! Volontiers ! D’accord, super ! Je viens !'],
            [L('refuse politely', 'từ chối lịch sự'), 'Désolé(e), je ne peux pas. Malheureusement, je ne suis pas libre : je travaille. Merci quand même !']] },
          { t: 'p', text: L('Je t’invite ! = I’m inviting you! (it’s my treat). t’ = you: object pronouns come in A2; learn it as a phrase.', 'Je t’invite ! = Mình mời bạn! (mình trả tiền). t’ = bạn: đại từ tân ngữ học ở A2; hãy học như một cụm từ.') },
          { t: 'tip', text: L('A polite refusal has three parts: thanks or sorry, a reason, and a kind word (Une autre fois ? = Another time? Merci quand même = thanks anyway).', 'Một lời từ chối lịch sự có ba phần: cảm ơn hoặc xin lỗi, lý do, và một lời tốt đẹp (Une autre fois ? = Lần khác nhé? Merci quand même = dù sao cũng cảm ơn).') },
          { t: 'mistakes', rows: [
            ['Ils vienent.', 'Ils viennent.', L('Double n: viennent.', 'Hai chữ n: viennent.')],
            ['Je viens à chez toi.', 'Je viens chez toi.', L('No à before chez.', 'Không có à trước chez.')],
            ['Non.', 'Désolé, je ne peux pas : je travaille. Merci quand même !', L('Always give a reason and thank the person.', 'Luôn nêu lý do và cảm ơn người mời.')]] },
        ]),
        mcq('w11d04-g-e1', 'grammar', 'venir', L('Tu … à la fête ?', 'Tu … à la fête ?'), ['viens', 'vient', 'venez'], 0, L('tu viens.', 'tu viens.')),
        text('w11d04-g-e2', 'grammar', 'venir', L('Complete with venir: Ils ___ de Marseille.', 'Hoàn thành với venir: Ils ___ de Marseille.'), ['viennent'], L('ils viennent (double n).', 'ils viennent (hai chữ n).'), { frame: 'Ils ___ de Marseille.' }),
        text('w11d04-g-e3', 'grammar', 'venir', L('Complete with venir: Nous ___ à 20 heures.', 'Hoàn thành với venir: Nous ___ à 20 heures.'), ['venons'], L('nous venons.', 'nous venons.'), { frame: 'Nous ___ à 20 heures.' }),
        mcq('w11d04-g-e4', 'grammar', 'invitations', L('On mange … moi ce soir ?', 'On mange … moi ce soir ?'), ['à', 'chez', 'de'], 1, L('chez moi = at my place.', 'chez moi = ở nhà tôi.')),
        mcq('w11d04-g-e5', 'grammar', 'invitations', L('Which is a polite refusal?', 'Câu nào là lời từ chối lịch sự?'), ['Non, je ne veux pas.', 'Avec plaisir !', 'Désolée, je ne peux pas : je travaille. Une autre fois ?'], 2, L('Sorry + reason + kind word.', 'Xin lỗi + lý do + lời tốt đẹp.')),
        text('w11d04-g-e6', 'grammar', 'invitations', L('Translate: “Do you want to come to my place on Saturday?” (tu)', 'Dịch: “Thứ bảy bạn muốn đến nhà mình không?” (tu)'), ['Tu veux venir chez moi samedi ?', 'Est-ce que tu veux venir chez moi samedi ?', 'Samedi, tu veux venir chez moi ?', 'Veux-tu venir chez moi samedi ?'], L('Tu veux venir chez moi samedi ?', 'Tu veux venir chez moi samedi ?')),
        order('w11d04-g-e7', 'grammar', 'invitations', L('Put the words in order: “Unfortunately, I’m not free on Friday.”', 'Sắp xếp các từ: “Tiếc là thứ sáu mình không rảnh.”'),
          ['Malheureusement', 'je', 'ne', 'suis', 'pas', 'libre', 'vendredi'], L('Malheureusement, je ne suis pas libre vendredi.', 'Malheureusement, je ne suis pas libre vendredi.'), ['libre', 'suis', 'Malheureusement', 'pas', 'vendredi', 'je', 'ne'], { alts: [['Je', 'ne', 'suis', 'pas', 'libre', 'vendredi', 'malheureusement']] }),
      ],
    },
    {
      id: 'w11d04-read', type: 'reading', skill: 'reading', minutes: { 45: 6, 60: 8 }, outcomes: ['o-invite', 'o-write-reply'],
      title: L('Reading: an invitation and two replies', 'Đọc: một lời mời và hai thư trả lời'),
      steps: [
        { id: 'w11d04-r-text', kind: 'reading', heading: L('Une fête pour le Nouvel An', 'Une fête pour le Nouvel An'), words: 102, origin: 'original',
          paras: [
            'Salut tout le monde ! Le jeudi 31 décembre, Kenji et moi, nous faisons une petite fête chez nous pour le Nouvel An. Venez à partir de 20 heures ! Paul va préparer un grand repas végétarien et Kenji va jouer du piano. Apportez un dessert ou une boisson, {{si vous voulez|a-si}}. Sofia est à Madrid, mais elle va appeler à minuit ! Adresse : 8, rue des Tisserands, deuxième étage. Vous venez ? Mei',
            'Linh : Oui, avec plaisir ! Je viens avec Minh. J’apporte des nems !',
            'Léa : Merci pour l’invitation ! Malheureusement, je ne suis pas libre : je vais chez mes parents à Annecy. Bonne fête et bonne année !'],
          annotations: {
            'a-si': { fr: 'si vous voulez', en: 'if you like', vi: 'nếu các bạn muốn', note: L('A fixed phrase: si tu veux, si vous voulez.', 'Cụm cố định: si tu veux, si vous voulez.') } } },
        mcq('w11d04-r-q1', 'reading', 'invitations', L('When does the party start?', 'Bữa tiệc bắt đầu lúc nào?'), ['31 December, from 8 p.m.', '1 January, at midnight', '31 December, at 10 p.m.'], 0, L('Le jeudi 31 décembre… à partir de 20 heures.', 'Le jeudi 31 décembre… à partir de 20 heures.'), { optionsVi: ['31 tháng mười hai, từ 20 giờ', '1 tháng một, lúc nửa đêm', '31 tháng mười hai, lúc 22 giờ'] }),
        mcq('w11d04-r-q2', 'reading', 'invitations', L('What can guests bring?', 'Khách có thể mang gì?'), ['Music', 'A dessert or a drink', 'Nothing'], 1, L('Apportez un dessert ou une boisson.', 'Apportez un dessert ou une boisson.'), { optionsVi: ['Nhạc', 'Món tráng miệng hoặc đồ uống', 'Không gì cả'] }),
        mcq('w11d04-r-q3', 'reading', 'invitations', L('Why can’t Léa come?', 'Tại sao Léa không đến được?'), ['She works', 'She is ill', 'She is going to her parents’ in Annecy'], 2, L('je vais chez mes parents à Annecy.', 'je vais chez mes parents à Annecy.'), { optionsVi: ['Cô ấy đi làm', 'Cô ấy bị ốm', 'Cô ấy về nhà bố mẹ ở Annecy'] }),
        mcq('w11d04-r-q4', 'reading', 'futur-proche', L('What is Sofia going to do?', 'Sofia sẽ làm gì?'), ['Phone at midnight from Madrid', 'Come at 8 p.m.', 'Cook the meal'], 0, L('elle va appeler à minuit.', 'elle va appeler à minuit.'), { optionsVi: ['Gọi điện lúc nửa đêm từ Madrid', 'Đến lúc 20 giờ', 'Nấu bữa ăn'] }),
      ],
    },
    {
      id: 'w11d04-write', type: 'production', skill: 'writing', minutes: { 45: 15, 60: 20 }, outcomes: ['o-write-reply', 'o-invite'],
      title: L('Writing: answer an invitation', 'Viết: trả lời một lời mời'),
      steps: [
        info('w11d04-w-plan', L('Plan your reply', 'Lên ý cho thư trả lời'), [
          { t: 'table', head: [L('Part', 'Phần'), L('Useful French', 'Tiếng Pháp hữu ích')], rows: [
            [L('Thanks', 'Cảm ơn'), 'Merci pour l’invitation !'],
            [L('Yes or no', 'Có hay không'), 'Oui, avec plaisir, je viens ! / Malheureusement, je ne peux pas…'],
            [L('Details or reason', 'Chi tiết hoặc lý do'), 'J’apporte un dessert. / Je travaille ce soir-là. / Je vais chez ma sœur.'],
            [L('A question', 'Một câu hỏi'), 'Je peux venir avec un ami ? On fait une autre fête en janvier ?'],
            [L('Ending', 'Kết thư'), 'À jeudi ! / Bonne fête ! Bises.']] },
          { t: 'tip', text: L('Use the near future for plans: je vais apporter…, je vais être à Paris.', 'Dùng tương lai gần cho dự định: je vais apporter…, je vais être à Paris.') },
        ]),
        { id: 'w11d04-w1', kind: 'write', skill: 'writing',
          prompt: L('Reply to Mei’s invitation (about 40 words): thank her, accept or refuse (with a reason), say what you will bring or do, and ask one question.', 'Trả lời lời mời của Mei (khoảng 40 từ): cảm ơn, nhận lời hoặc từ chối (kèm lý do), nói bạn sẽ mang gì hoặc làm gì, và hỏi một câu.'),
          model: 'Salut Mei ! Merci pour l’invitation ! Oui, avec plaisir, je viens. Je vais apporter une tarte aux pommes et du jus de fruits. Est-ce que je peux venir avec mon amie Anna ? Elle est très sympa. À jeudi ! Bises.',
          hints: [
            { re: '\\b(merci)\\b', label: L('Thanks.', 'Đã có lời cảm ơn.'), miss: L('Thank Mei: Merci pour l’invitation !', 'Cảm ơn Mei: Merci pour l’invitation !') },
            { re: '(?<![a-zà-ÿœ])(viens|vient|venons|venez|viennent|venir|plaisir|volontiers|malheureusement|désolée?)(?![a-zà-ÿœ])', label: L('Yes or no.', 'Đã nhận lời hoặc từ chối.'), miss: L('Say yes or no: je viens / malheureusement, je ne peux pas.', 'Nói có hoặc không: je viens / malheureusement, je ne peux pas.') },
            { re: '\\?', label: L('A question.', 'Đã có câu hỏi.'), miss: L('Ask one question.', 'Hỏi một câu.') }],
          checklist: [L('venir: je viens, nous venons, ils viennent.', 'venir: je viens, nous venons, ils viennent.'), L('A refusal needs a reason.', 'Lời từ chối cần có lý do.'), L('A space before ? and !', 'Có khoảng trắng trước ? và !')] },
      ],
    },
    {
      id: 'w11d04-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 6, 60: 9 }, outcomes: ['o-venir'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        match('w11d04-c1', 'grammar', 'venir', L('Match each pronoun with its form of venir.', 'Nối mỗi đại từ với dạng của venir.'),
          [['je', L('viens', 'viens')], ['il', L('vient', 'vient')], ['vous', L('venez', 'venez')], ['elles', L('viennent', 'viennent')]],
          L('viens, viens, vient, venons, venez, viennent.', 'viens, viens, vient, venons, venez, viennent.')),
        mcq('w11d04-c2', 'grammar', 'invitations', L('Someone invites you and you accept:', 'Ai đó mời bạn và bạn nhận lời:'), ['Volontiers !', 'Malheureusement…', 'Désolé.'], 0, L('Volontiers ! = Gladly!', 'Volontiers ! = Rất sẵn lòng!')),
        text('w11d04-c3', 'grammar', 'imperative', L('Review from day 3: Imperative (vous): venir → ___ chez nous !', 'Ôn ngày 3: Mệnh lệnh (vous): venir → ___ chez nous !'), ['Venez'], L('vous venez → Venez !', 'vous venez → Venez !'), { frame: '___ chez nous !' }),
      ],
    },
  ],
};

day.provenance.created = '2026-11-30';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-11-30', by: 'Claude (AI acting as French teacher) + automated QA', notes: "A hint used \\b next to an accented letter (désolé); fixed. An English gloss inside a French table cell moved to its own bilingual line (Je t’invite). A distractor (“avec la maison de”) replaced. Word count corrected. Checked: venir forms and [vjɛ̃] / [vjɛn]; chez + person; polite refusals; 31 December 2026 is a Thursday." };

require('./_culture')(day);
module.exports = day;
