// Week 21 · Day 1 — Direct object pronouns: le, la, l’, les; me, te, nous, vous. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-donner', fr: 'donner', pos: 'verb', ipa: 'dɔ.ne', en: 'to give', vi: 'cho, đưa',
    ex: { fr: 'Je donne mes vieux livres à la médiathèque.', en: 'I’m giving my old books to the library.', vi: 'Tôi tặng sách cũ cho thư viện.' }, note: L('donner quelque chose à quelqu’un.', 'donner cái gì à cho ai.') },
  { id: 'v-preter', fr: 'prêter', pos: 'verb', ipa: 'pʁɛ.te', en: 'to lend', vi: 'cho mượn',
    ex: { fr: 'Tu me prêtes ton parapluie ?', en: 'Will you lend me your umbrella?', vi: 'Cậu cho tớ mượn ô nhé?' }, note: L('The pair of emprunter, to borrow (week 12).', 'Cặp với emprunter, mượn (tuần 12).') },
  { id: 'v-rendre', fr: 'rendre', pos: 'verb', ipa: 'ʁɑ̃dʁ', en: 'to give back', vi: 'trả lại',
    ex: { fr: 'Je te rends ton livre demain, promis !', en: 'I’ll give your book back tomorrow, promise!', vi: 'Mai tớ trả sách cậu, hứa đấy!' }, note: L('Like attendre. You know rendre visite à (week 19) — same verb, special phrase.', 'Chia như attendre. Bạn đã biết rendre visite à (tuần 19) — cùng động từ, cụm đặc biệt.') },
  { id: 'v-montrer', fr: 'montrer', pos: 'verb', ipa: 'mɔ̃.tʁe', en: 'to show', vi: 'cho xem, chỉ',
    ex: { fr: 'Montre les photos de Paris !', en: 'Show the Paris photos!', vi: 'Cho xem ảnh Paris đi!' }, note: null },
  { id: 'v-chose', fr: 'chose', pos: 'noun', gender: 'f', article: 'la', plural: 'choses', ipa: 'ʃoz', en: 'thing', vi: 'thứ, đồ vật, điều',
    ex: { fr: 'Où sont mes choses ? Mon casque, mes lunettes…', en: 'Where are my things? My headphones, my glasses…', vi: 'Đồ của tôi đâu rồi? Tai nghe, kính…' }, note: L('You know quelque chose (week 10).', 'Bạn đã biết quelque chose (tuần 10).') },
  { id: 'v-portable', fr: 'portable', pos: 'noun', gender: 'm', article: 'le', plural: 'portables', ipa: 'pɔʁ.tabl', en: 'mobile phone', vi: 'điện thoại di động',
    ex: { fr: 'Mon portable est à 3 % — où est le chargeur ?', en: 'My mobile is at 3% — where is the charger?', vi: 'Di động của tôi còn 3% — củ sạc đâu rồi?' }, note: L('Short for le téléphone portable; from porter (week 10).', 'Viết tắt của le téléphone portable; từ porter (tuần 10).') },
  { id: 'v-casque', fr: 'casque', pos: 'noun', gender: 'm', article: 'le', plural: 'casques', ipa: 'kask', en: 'headphones; helmet', vi: 'tai nghe (chụp); mũ bảo hiểm',
    ex: { fr: 'Kenji écoute du piano avec son casque.', en: 'Kenji listens to piano with his headphones.', vi: 'Kenji nghe piano bằng tai nghe.' }, note: L('Also the bike helmet — à vélo, il le faut !', 'Cũng là mũ bảo hiểm xe đạp — đi xe đạp thì phải đội!') },
  { id: 'v-chargeur', fr: 'chargeur', pos: 'noun', gender: 'm', article: 'le', plural: 'chargeurs', ipa: 'ʃaʁ.ʒœʁ', en: 'charger', vi: 'củ sạc, dây sạc',
    ex: { fr: 'Qui a mon chargeur ? Mon téléphone est à 3 % !', en: 'Who has my charger? My phone is at 3%!', vi: 'Ai cầm củ sạc của tôi thế? Điện thoại còn 3%!' }, note: null },
];

const day = {
  ...meta(21, 1, 'a2', L('I see it, I take it: le, la, les', 'Tôi thấy nó, tôi lấy nó: le, la, les')),
  prerequisites: ['fr-a2-w20-d06'],
  outcomes: [
    { id: 'o-cod', ...L('Replace a direct object with le, la, l’, les: Tu as mon livre ? — Oui, je le rends demain.', 'Thay tân ngữ trực tiếp bằng le, la, l’, les: Tu as mon livre ? — Oui, je le rends demain.') },
    { id: 'o-me-te', ...L('Use me, te, nous, vous as objects: Je t’invite ! Tu m’entends ?', 'Dùng me, te, nous, vous làm tân ngữ: Je t’invite ! Tu m’entends ?') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w21d01-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 6, 60: 8 }, outcomes: ['o-cod'],
      title: L('New words: things that travel', 'Từ mới: những món đồ hay “đi lạc”'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w21d01-v-match', 'vocabulary', 'object-pronouns', L('Match each word with its meaning.', 'Nối mỗi từ với nghĩa của nó.'),
          [['donner', L('to give', 'cho, đưa')], ['prêter', L('to lend', 'cho mượn')], ['rendre', L('to give back', 'trả lại')],
           ['montrer', L('to show', 'cho xem')], ['le portable', L('the mobile phone', 'điện thoại di động')], ['le chargeur', L('the charger', 'củ sạc')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w21d01-v-e1', 'vocabulary', 'object-pronouns', L('prêter ou emprunter ? « Tu me … ton vélo ? »', 'prêter hay emprunter? « Tu me … ton vélo ? »'), ['prêtes', 'empruntes'], 0, L('You lend your bike; I borrow it.', 'Bạn cho mượn xe của bạn; tôi mượn nó.')),
      ],
    },
    {
      id: 'w21d01-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 15, 60: 19 }, outcomes: ['o-cod', 'o-me-te'],
      title: L('Grammar: the word that saves words', 'Ngữ pháp: từ nhỏ tiết kiệm lời'),
      grammarTopic: { id: 'g-cod-pronouns', level: 'a2', title: L('Direct object pronouns: le, la, l’, les; me, te, nous, vous', 'Đại từ tân ngữ trực tiếp: le, la, l’, les; me, te, nous, vous') },
      steps: [
        info('w21d01-g-i1', L('Stop repeating the noun', 'Đừng lặp lại danh từ nữa'), [
          { t: 'objective', text: L('By the end of this lesson you can answer without repeating: Tu as mon chargeur ? — Oui, je le rends ce soir !', 'Cuối bài, bạn có thể trả lời mà không lặp lại: Tu as mon chargeur ? — Oui, je le rends ce soir !') },
          { t: 'p', text: L('When everyone knows what you are talking about, replace the thing (or person) with a little pronoun before the verb: le (masculine), la (feminine), l’ (before a vowel), les (plural). Tu vois le bus ? — Je le vois. Tu as la clé ? — Je l’ai. Tu aimes les crêpes ? — Je les adore !', 'Khi ai cũng biết bạn đang nói về cái gì, hãy thay món đồ (hoặc người) bằng một đại từ nhỏ trước động từ: le (giống đực), la (giống cái), l’ (trước nguyên âm), les (số nhiều). Tu vois le bus ? — Je le vois. Tu as la clé ? — Je l’ai. Tu aimes les crêpes ? — Je les adore !') },
          { t: 'p', text: L('For people, you already know some of them: me / m’, te / t’, nous, vous — the same little words as the reflexives (week 17), now pointing at someone else: Je t’invite ! Tu m’entends ? Le professeur nous regarde.', 'Với người, bạn đã biết vài từ: me / m’, te / t’, nous, vous — chính những từ nhỏ của động từ phản thân (tuần 17), giờ hướng về người khác: Je t’invite ! Tu m’entends ? Le professeur nous regarde.') },
          { t: 'p', text: L('Position: right before the verb, even in the negative: Je ne le vois pas. With aller + infinitive, before the infinitive: Je vais le rendre demain.', 'Vị trí: ngay trước động từ, kể cả ở phủ định: Je ne le vois pas. Với aller + nguyên mẫu, đứng trước nguyên mẫu: Je vais le rendre demain.') },
          { t: 'examples', rows: [
            ['Ton casque ? Kenji l’emprunte pour le tram.', L('Your headphones? Kenji is borrowing them for the tram.', 'Tai nghe của cậu á? Kenji mượn để đi tàu điện.')],
            ['Ces photos ! Tu me les montres ?… pardon : Montre-moi ces photos !', L('Those photos! Will you… — one pronoun at a time this week: Show me those photos!', 'Mấy tấm ảnh kia! Tuần này mỗi câu một đại từ thôi: Montre-moi ces photos !')],
            ['Je ne trouve pas mes lunettes. — Je les vois : sur ta tête !', L('I can’t find my glasses. — I see them: on your head!', 'Tớ không thấy kính đâu. — Tớ thấy nó này: ngay trên đầu cậu!')]] },
          { t: 'compare', text: L('English puts it after the verb (I see it); French puts it before (Je le vois). Vietnamese often just drops it!', 'Tiếng Anh đặt sau động từ (I see it); tiếng Pháp đặt trước (Je le vois). Tiếng Việt thì thường… bỏ luôn!') },
          { t: 'mistakes', rows: [
            ['Je vois le.', 'Je le vois.', L('The pronoun comes before the verb.', 'Đại từ đứng trước động từ.')],
            ['Je le ne vois pas.', 'Je ne le vois pas.', L('ne comes first: ne + pronoun + verb + pas.', 'ne đứng trước: ne + đại từ + động từ + pas.')],
            ['Tu la aimes ?', 'Tu l’aimes ?', L('la + vowel → l’.', 'la + nguyên âm → l’.')]] },
        ]),
        mcq('w21d01-g-e1', 'grammar', 'object-pronouns', L('Tu vois le tram ? — Oui, je … vois.', 'Tu vois le tram ? — Oui, je … vois.'), ['le', 'la', 'les'], 0, L('le tram → le.', 'le tram → le.')),
        text('w21d01-g-e2', 'grammar', 'object-pronouns', L('Answer with a pronoun: Tu as la clé ? — Oui, je ___ ai.', 'Trả lời với đại từ: Tu as la clé ? — Oui, je ___ ai.'), ['l’'], L('la + ai → l’ai.', 'la + ai → l’ai.'), { frame: 'Oui, je ___ ai.' }),
        mcq('w21d01-g-e3', 'grammar', 'object-pronouns', L('Tu aimes les crêpes ? — Je … adore !', 'Tu aimes les crêpes ? — Je … adore !'), ['l’', 'les', 'la'], 1, L('les crêpes → les.', 'les crêpes → les.')),
        text('w21d01-g-e4', 'grammar', 'object-pronouns', L('Replace with a pronoun: Je rends ton livre demain. → Je ___ rends demain.', 'Thay bằng đại từ: Je rends ton livre demain. → Je ___ rends demain.'), ['le'], L('ton livre (m) → le.', 'ton livre (giống đực) → le.'), { frame: 'Je ___ rends demain.' }),
        mcq('w21d01-g-e5', 'grammar', 'object-pronouns', L('Je ne trouve pas mes lunettes. Tu … vois ?', 'Je ne trouve pas mes lunettes. Tu … vois ?'), ['la', 'le', 'les'], 2, L('mes lunettes (plural) → les.', 'mes lunettes (số nhiều) → les.')),
        mcq('w21d01-g-e6', 'grammar', 'object-pronouns', L('Samedi, c’est mon anniversaire : je … invite !', 'Thứ bảy là sinh nhật tớ: je … invite !'), ['te', 't’', 'tu'], 1, L('te + invite → t’invite.', 'te + invite → t’invite.')),
        text('w21d01-g-e7', 'grammar', 'object-pronouns', L('Make it negative: Je le vois. → Je ___ vois pas.', 'Chuyển sang phủ định: Je le vois. → Je ___ vois pas.'), ['ne le'], L('ne + le + verb + pas.', 'ne + le + động từ + pas.'), { frame: 'Je ___ vois pas.' }),
        mcq('w21d01-g-e8', 'grammar', 'object-pronouns', L('Ton chargeur ? Je vais … rendre ce soir.', 'Củ sạc của cậu á? Je vais … rendre ce soir.'), ['le', 'la', 'les'], 0, L('Before the infinitive: je vais le rendre.', 'Trước động từ nguyên mẫu: je vais le rendre.')),
        order('w21d01-g-e9', 'grammar', 'object-pronouns', L('Put the words in order: “I don’t see them.”', 'Sắp xếp các từ: “Tôi không thấy chúng.”'),
          ['Je', 'ne', 'les', 'vois', 'pas'], L('ne + les + verb + pas.', 'ne + les + động từ + pas.'), ['vois', 'les', 'Je', 'pas', 'ne']),
      ],
    },
    {
      id: 'w21d01-listen', type: 'listening', skill: 'listening', minutes: { 45: 12, 60: 16 }, outcomes: ['o-cod'],
      title: L('Listening: where are my things?', 'Nghe: đồ của tôi đâu rồi?'),
      steps: [
        { id: 'w21d01-l-d1', kind: 'dialogue', heading: L('La chasse aux objets', 'La chasse aux objets'), context: L('Saturday morning at the flat-share. Paul is late for work — and everything has disappeared.', 'Sáng thứ bảy ở căn hộ chung. Paul sắp muộn làm — mà đồ đạc thì biến đâu hết.'), lines: [
          { sp: 'Paul', fr: 'Mes lunettes ! Je ne les trouve pas. Quelqu’un les voit ?', en: 'My glasses! I can’t find them. Does anyone see them?', vi: 'Kính của tôi! Tôi không tìm thấy nó. Có ai thấy không?' },
          { sp: 'Mei', fr: 'Je les vois… elles sont sur ta tête, Paul.', en: 'I see them… they’re on your head, Paul.', vi: 'Em thấy này… nó ở ngay trên đầu anh kìa, Paul.' },
          { sp: 'Paul', fr: 'Ah. Merci. Et mon casque de vélo ? Je ne le vois pas non plus.', en: 'Ah. Thanks. And my bike helmet? I don’t see it either.', vi: 'À. Cảm ơn. Thế mũ bảo hiểm xe đạp của anh? Cũng không thấy đâu.' },
          { sp: 'Kenji', fr: 'Désolé, je l’emprunte ce matin — mon vélo est réparé ! Je te le… euh, je le rends à midi !', en: 'Sorry, I’m borrowing it this morning — my bike is fixed! I’ll… er, I’ll give it back at midday!', vi: 'Xin lỗi, sáng nay em mượn — xe đạp của em sửa xong rồi! Em… à, trưa em trả!' },
          { sp: 'Paul', fr: 'D’accord, d’accord. Et le chargeur de la cuisine ? Mon téléphone est à 3 % !', en: 'Fine, fine. And the kitchen charger? My phone is at 3%!', vi: 'Được rồi, được rồi. Thế củ sạc trong bếp? Điện thoại tôi còn 3%!' },
          { sp: 'Sofia', fr: 'Je l’ai ! Tiens. Et ta montre, elle est dans la salle de bains — je la vois tous les matins.', en: 'I have it! Here. And your watch is in the bathroom — I see it every morning.', vi: 'Em cầm đây! Này anh. Còn đồng hồ của anh ở trong phòng tắm — sáng nào em cũng thấy nó.' },
          { sp: 'Paul', fr: 'Vous êtes géniaux. Moka, toi aussi, je t’aime — mais rends-moi mon stylo !', en: 'You’re all great. Moka, I love you too — but give me back my pen!', vi: 'Cả nhà tuyệt thật. Moka, tao cũng thương mày — nhưng trả cái bút đây!' }],
          glossary: [['Tiens.', L('Here you are. (holding something out)', 'Này, cầm lấy.')], ['la chasse', L('the hunt', 'cuộc săn lùng')], ['le stylo', L('the pen (week 3)', 'cái bút (tuần 3)')]] },
        mcq('w21d01-l-q1', 'listening', 'object-pronouns', L('Where are Paul’s glasses?', 'Kính của Paul ở đâu?'), ['On his head', 'In the kitchen', 'In the bathroom'], 0, L('elles sont sur ta tête.', 'elles sont sur ta tête.'), { optionsVi: ['Trên đầu anh ấy', 'Trong bếp', 'Trong phòng tắm'] }),
        mcq('w21d01-l-q2', 'listening', 'object-pronouns', L('« Je l’emprunte ce matin » — what is Kenji borrowing?', '« Je l’emprunte ce matin » — Kenji mượn gì?'), ['The charger', 'The bike helmet', 'The watch'], 1, L('le casque de vélo → l’.', 'le casque de vélo → l’.'), { optionsVi: ['Củ sạc', 'Mũ bảo hiểm xe đạp', 'Đồng hồ'] }),
        mcq('w21d01-l-q3', 'listening', 'object-pronouns', L('When will Kenji give it back?', 'Khi nào Kenji trả?'), ['This evening', 'Tomorrow', 'At midday'], 2, L('je le rends à midi !', 'je le rends à midi !'), { optionsVi: ['Tối nay', 'Ngày mai', 'Buổi trưa'] }),
        mcq('w21d01-l-q4', 'listening', 'object-pronouns', L('« Je la vois tous les matins » — what does Sofia see?', '« Je la vois tous les matins » — Sofia thấy gì?'), ['The watch', 'The charger', 'The pen'], 0, L('ta montre (f) → la.', 'ta montre (giống cái) → la.'), { optionsVi: ['Đồng hồ', 'Củ sạc', 'Cái bút'] }),
        mcq('w21d01-l-q5', 'listening', 'object-pronouns', L('Listen. What does she take?', 'Nghe. Cô ấy lấy gì?'), ['The keys', 'The books', 'The bag'], 1, L('les prends → plural: les livres.', 'les prends → số nhiều: les livres.'), { audio: 'Les livres ? Je les prends pour le voyage.', optionsVi: ['Chìa khóa', 'Những quyển sách', 'Cái túi'] }),
        dictation('w21d01-l-dict1', 'Je ne le vois pas, mais je vais le chercher.', L('le before vois and before chercher.', 'le đứng trước vois và trước chercher.')),
      ],
    },
    {
      id: 'w21d01-produce', type: 'production', skill: 'writing', minutes: { 45: 7, 60: 9 }, outcomes: ['o-cod', 'o-me-te'],
      title: L('Writing and speaking: without repeating', 'Viết và nói: không lặp lại'),
      steps: [
        { id: 'w21d01-w1', kind: 'write', skill: 'writing',
          prompt: L('Answer four messages in one or two sentences each, replacing the thing with le, la, l’ or les: 1) Tu as mon chargeur ? 2) Tu regardes la série ce soir ? 3) Tu aimes mes photos de Paris ? 4) Tu m’invites samedi ?', 'Trả lời bốn tin nhắn, mỗi tin một hai câu, thay món đồ bằng le, la, l’ hoặc les: 1) Tu as mon chargeur ? 2) Tu regardes la série ce soir ? 3) Tu aimes mes photos de Paris ? 4) Tu m’invites samedi ?'),
          model: 'Oui, je l’ai — je le rends ce soir ! La série ? Je la regarde avec Léa. Tes photos, je les adore, surtout la tour Eiffel. Et samedi, bien sûr : je t’invite !',
          hints: [{ re: "(?<![a-zà-ÿœ])je (le|la|les) [a-zéèêâîôç]+|(?<![a-zà-ÿœ])je l['’][a-zéèêâîôç]+", label: L('le / la / l’ / les before a verb.', 'Đã có le / la / l’ / les trước động từ.'), miss: L('Replace the noun: je le rends, je la regarde…', 'Thay danh từ: je le rends, je la regarde…') },
            { re: "(?<![a-zà-ÿœ])(je t['’]|je te )[a-zéèêâîôç]+", label: L('te / t’ as an object.', 'Đã có te / t’ làm tân ngữ.'), miss: L('Answer the invitation: je t’invite !', 'Trả lời lời mời: je t’invite !') }],
          checklist: [L('The pronoun matches the gender and number of the noun.', 'Đại từ hòa hợp giống và số với danh từ.'), L('Pronoun before the verb, after ne.', 'Đại từ trước động từ, sau ne.')] },
        { id: 'w21d01-s1', kind: 'speak', skill: 'speaking', optional45: true,
          prompt: L('A friend asks for three of your things. Lend two, refuse one — always with a pronoun.', 'Một người bạn hỏi mượn ba món đồ của bạn. Cho mượn hai, từ chối một — luôn dùng đại từ.'),
          question: 'Tu me prêtes ton vélo, ton casque et ta montre ?', reference: 'Le vélo ? Oui, je te le… euh — oui, prends-le ! Le casque aussi, je ne l’utilise pas aujourd’hui. Mais ma montre, non : je la garde, désolé !' },
      ],
    },
    {
      id: 'w21d01-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 5, 60: 8 }, outcomes: ['o-cod'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        match('w21d01-c1', 'grammar', 'object-pronouns', L('Match each noun with its pronoun.', 'Nối mỗi danh từ với đại từ của nó.'),
          [['le casque', L('le', 'le')], ['la montre', L('la', 'la')], ['l’ordinateur (+ voyelle)', L('l’', 'l’')], ['les lunettes', L('les', 'les')]],
          L('Gender and number decide: le, la, l’, les.', 'Giống và số quyết định: le, la, l’, les.')),
        text('w21d01-c2', 'grammar', 'object-pronouns', L('Complete: Ce film est génial — tu ___ regardes avec moi ?', 'Hoàn thành: Ce film est génial — tu ___ regardes avec moi ?'), ['le'], L('ce film → le.', 'ce film → le.'), { frame: 'Ce film est génial — tu ___ regardes avec moi ?' }),
        mcq('w21d01-c3', 'grammar', 'obligation', L('Review from week 20: Tu es malade : tu … rester au lit.', 'Ôn tuần 20: Tu es malade: tu … rester au lit.'), ['dois', 'peux', 'faut'], 0, L('tu dois.', 'tu dois.')),
      ],
    },
  ],
};

day.provenance.created = '2026-11-30';

day.provenance.created = '2026-11-30';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-11-30', by: 'Claude (AI acting as French teacher) + automated QA', notes: "lunettes proposed as new but taught in week 3; replaced with portable. Checked the pronoun position rules (before the verb, after ne, before an infinitive) and kept every sentence to a single pronoun — double pronouns are explicitly out of scope, and the dialogue even plays with the limit (je te le… euh, je le rends)." };

require('./_culture')(day);
module.exports = day;
