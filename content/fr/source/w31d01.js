// Week 31 · Day 1 — New grammar and vocabulary: the subjonctif after il faut que. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-emotion', fr: 'émotion', pos: 'noun', gender: 'f', article: 'l’', plural: 'émotions', ipa: 'e.mo.sjɔ̃', en: 'emotion', vi: 'cảm xúc',
    ex: { fr: 'Avant les résultats, les émotions montent.', en: 'Before the results, emotions rise.', vi: 'Trước ngày có kết quả, cảm xúc dâng lên.' }, note: null },
  { id: 'v-sentiment', fr: 'sentiment', pos: 'noun', gender: 'm', article: 'le', plural: 'sentiments', ipa: 'sɑ̃.ti.mɑ̃', en: 'feeling', vi: 'tình cảm, cảm giác',
    ex: { fr: 'Dire ses sentiments en français — c’est le but de la semaine.', en: 'Saying your feelings in French — that is this week’s goal.', vi: 'Nói cảm xúc của mình bằng tiếng Pháp — đó là mục tiêu của tuần này.' }, note: null },
  { id: 'v-coeur', fr: 'cœur', pos: 'noun', gender: 'm', article: 'le', plural: 'cœurs', ipa: 'kœʁ', en: 'heart', vi: 'trái tim',
    ex: { fr: 'Son cœur bat vite avant l’examen.', en: 'Her heart beats fast before the exam.', vi: 'Tim cô ấy đập nhanh trước kỳ thi.' }, note: L('You met it in par cœur (week 26) — now the heart itself.', 'Bạn đã gặp nó trong par cœur (tuần 26) — giờ là chính trái tim.') },
  { id: 'v-fier', fr: 'fier / fière', pos: 'adjective', ipa: 'fjɛʁ', en: 'proud', vi: 'tự hào',
    ex: { fr: 'Je suis fière que tu sois là.', en: 'I am proud that you are here.', vi: 'Tôi tự hào vì bạn ở đây.' }, note: L('Masculine and feminine sound the same: [fjɛʁ].', 'Giống đực và giống cái đọc như nhau: [fjɛʁ].') },
  { id: 'v-inquiet', fr: 'inquiet / inquiète', pos: 'adjective', ipa: 'ɛ̃.kjɛ', en: 'worried', vi: 'lo lắng',
    ex: { fr: 'Linh est inquiète — les résultats arrivent samedi prochain.', en: 'Linh is worried — the results come next Saturday.', vi: 'Linh đang lo — thứ bảy tới là có kết quả.' }, note: L('Feminine inquiète [ɛ̃.kjɛt] — the t wakes up.', 'Giống cái inquiète [ɛ̃.kjɛt] — âm t thức dậy.') },
  { id: 'v-joie', fr: 'joie', pos: 'noun', gender: 'f', article: 'la', plural: 'joies', ipa: 'ʒwa', en: 'joy', vi: 'niềm vui',
    ex: { fr: 'Quelle joie que vous soyez tous là !', en: 'What a joy that you are all here!', vi: 'Thật vui sướng vì mọi người đều ở đây!' }, note: L('Cousin of joyeux (week 27: joyeux 1er mai).', 'Họ hàng của joyeux (tuần 27: joyeux 1er mai).') },
];

const day = {
  ...meta(31, 1, 'b1', L('Il faut que: meet the subjonctif', 'Il faut que: gặp gỡ thức subjonctif')),
  prerequisites: ['fr-b1-w30-d06'],
  outcomes: [
    { id: 'o-subj-form', ...L('Form the present subjunctive: ils-stem + -e, -es, -e, -ions, -iez, -ent; know sois, aie, aille, fasse, vienne.', 'Chia subjonctif hiện tại: gốc ils + -e, -es, -e, -ions, -iez, -ent; thuộc sois, aie, aille, fasse, vienne.') },
    { id: 'o-il-faut-que', ...L('Use il faut que + subjunctive for personal necessity: Il faut que je dorme !', 'Dùng il faut que + subjonctif cho sự cần thiết cá nhân: Il faut que je dorme !') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w31d01-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 6, 60: 8 }, outcomes: ['o-il-faut-que'],
      title: L('New words: the heart’s weather', 'Từ mới: thời tiết của trái tim'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w31d01-v-match', 'vocabulary', 'emotions', L('Match each word with its meaning.', 'Nối mỗi từ với nghĩa của nó.'),
          [['l’émotion', L('the emotion', 'cảm xúc')], ['le sentiment', L('the feeling', 'tình cảm')], ['le cœur', L('the heart', 'trái tim')],
           ['fier', L('proud', 'tự hào')], ['inquiet', L('worried', 'lo lắng')], ['la joie', L('joy', 'niềm vui')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w31d01-v-e1', 'vocabulary', 'emotions', L('Avant un examen, on est souvent un peu…', 'Trước kỳ thi, người ta thường hơi…'), ['inquiet', 'fier', 'férié'], 0, L('inquiet — and that is normal.', 'lo lắng — và điều đó là bình thường.')),
      ],
    },
    {
      id: 'w31d01-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 15, 60: 19 }, outcomes: ['o-subj-form', 'o-il-faut-que'],
      title: L('Grammar: the mood of wishes and musts', 'Ngữ pháp: thức của mong muốn và điều phải làm'),
      grammarTopic: { id: 'g-subjonctif-intro', level: 'b1', title: L('The subjonctif présent: formation; il faut que', 'Subjonctif hiện tại: cấu tạo; il faut que') },
      steps: [
        info('w31d01-g-i1', L('A new mood, not a new tense', 'Một thức mới, không phải một thì mới'), [
          { t: 'objective', text: L('Until now, your verbs described reality (indicative) or dreams (conditionnel). The subjonctif is for what SHOULD or MUST happen — it lives after que, and its first trigger is il faut que.', 'Đến nay, động từ của bạn mô tả hiện thực (lối trần thuật) hoặc giấc mơ (conditionnel). Subjonctif dành cho điều NÊN hoặc PHẢI xảy ra — nó sống sau que, và công tắc đầu tiên của nó là il faut que.') },
          { t: 'table', head: [L('Build it', 'Cấu tạo'), L('Example', 'Ví dụ')], rows: [
            [L('stem = the ils-form without -ent', 'gốc = dạng ils bỏ -ent'), 'ils parlent → que je parle · ils finissent → que je finisse · ils dorment → que je dorme'],
            [L('endings: -e, -es, -e, -ions, -iez, -ent', 'đuôi: -e, -es, -e, -ions, -iez, -ent'), 'que je parle · que tu finisses · qu’il dorme · que nous parlions'],
            [L('five stars to learn by heart', 'năm ngôi sao học thuộc lòng'), 'être → que je sois · avoir → que j’aie · aller → que j’aille · faire → que je fasse · venir → que je vienne']] },
          { t: 'p', text: L('il faut + infinitive (week 20) is general: Il faut dormir (everyone, always). il faut que + subjunctive is personal: Il faut que JE dorme (me, tonight). For -er verbs the forms often look like the present — French gives you a discount on day one!', 'il faut + nguyên mẫu (tuần 20) là chung chung: Il faut dormir (ai cũng vậy). il faut que + subjonctif là cá nhân: Il faut que TÔI ngủ (tôi, tối nay). Với động từ -er, các dạng thường giống thì hiện tại — tiếng Pháp giảm giá cho bạn ngay ngày đầu!') },
          { t: 'mistakes', rows: [
            ['Il faut que je dors plus.', 'Il faut que je dorme plus.', L('After il faut que: the subjunctive — dorme.', 'Sau il faut que: subjonctif — dorme.')],
            ['Il faut que tu es à l’heure.', 'Il faut que tu sois à l’heure.', L('être → sois: star number one.', 'être → sois: ngôi sao số một.')],
            ['Il faut que nous allons au cours.', 'Il faut que nous allions au cours.', L('aller → que nous allions (like the imparfait).', 'aller → que nous allions (giống imparfait).')]] },
        ]),
        mcq('w31d01-g-e1', 'grammar', 'subjonctif', L('Il faut que je … huit heures cette nuit. (dormir)', 'Il faut que je … tám tiếng đêm nay. (dormir)'), ['dors', 'dorme', 'dormirai'], 1, L('ils dorment → dorm- + -e: que je dorme.', 'ils dorment → dorm- + -e: que je dorme.')),
        text('w31d01-g-e2', 'grammar', 'subjonctif', L('Complete with être: Il faut que tu ___ à l’heure le 16 juin !', 'Hoàn thành với être: Il faut que tu ___ à l’heure le 16 juin !'), ['sois'], L('être → que tu sois.', 'être → que tu sois.'), { frame: 'Il faut que tu ___ à l’heure le 16 juin !' }),
        mcq('w31d01-g-e3', 'grammar', 'subjonctif', L('Il faut que nous … nos fiches ce week-end. (finir)', 'Il faut que nous … nos fiches ce week-end. (finir)'), ['finissons', 'finissions', 'finirons'], 1, L('-ions for nous: que nous finissions.', '-ions cho nous: que nous finissions.')),
        mcq('w31d01-g-e4', 'grammar', 'subjonctif', L('« Il faut dormir » et « il faut que je dorme » :', '« Il faut dormir » và « il faut que je dorme »:'), ['the first is general, the second is personal', 'they are identical', 'the second is past'], 0, L('Infinitive = everyone; que + subjunctive = someone precise.', 'Nguyên mẫu = mọi người; que + subjonctif = một người cụ thể.'), { optionsVi: ['câu đầu chung chung, câu sau cá nhân', 'hai câu giống hệt nhau', 'câu sau là quá khứ'] }),
        text('w31d01-g-e5', 'grammar', 'subjonctif', L('Complete with avoir: Il faut que vous ___ vos papiers le jour de l’examen.', 'Hoàn thành với avoir: Il faut que vous ___ vos papiers le jour de l’examen.'), ['ayez'], L('avoir → que vous ayez.', 'avoir → que vous ayez.'), { frame: 'Il faut que vous ___ vos papiers le jour de l’examen.' }),
        mcq('w31d01-g-e6', 'grammar', 'subjonctif', L('Il faut qu’Omar … avec nous à Grenoble ! (venir)', 'Il faut qu’Omar … với chúng ta đến Grenoble! (venir)'), ['vient', 'viendra', 'vienne'], 2, L('venir → qu’il vienne: star number five.', 'venir → qu’il vienne: ngôi sao số năm.')),
        order('w31d01-g-e7', 'grammar', 'subjonctif', L('Put the words in order: “We must go to class on Monday.”', 'Sắp xếp các từ: “Chúng ta phải đến lớp vào thứ hai.”'),
          ['Il', 'faut', 'que', 'nous', 'allions', 'au', 'cours', 'lundi'], L('aller → que nous allions.', 'aller → que nous allions.'), ['allions', 'Il', 'cours', 'que', 'faut', 'lundi', 'au', 'nous']),
        text('w31d01-g-e8', 'grammar', 'subjonctif', L('Complete with faire: Il faut que je ___ une fiche par jour.', 'Hoàn thành với faire: Il faut que je ___ một thẻ mỗi ngày.'), ['fasse'], L('faire → que je fasse.', 'faire → que je fasse.'), { frame: 'Il faut que je ___ une fiche par jour.' }),
      ],
    },
    {
      id: 'w31d01-listen', type: 'listening', skill: 'listening', minutes: { 45: 12, 60: 16 }, outcomes: ['o-il-faut-que'],
      title: L('Listening: three weeks to go', 'Nghe: còn ba tuần'),
      steps: [
        { id: 'w31d01-l-d1', kind: 'dialogue', heading: L('Le compte à rebours', 'Đếm ngược'), context: L('Monday 24 May. Three weeks before the exam, Mme Dubois opens the last grammar door of the year.', 'Thứ hai, ngày 24 tháng năm. Ba tuần trước kỳ thi, cô Dubois mở cánh cửa ngữ pháp cuối cùng của năm.'), lines: [
          { sp: 'Mme Dubois', fr: 'Trois semaines avant l’examen ! Alors ce soir, le dernier grand outil de l’année : le subjonctif. Il vit après que, et il commence par une phrase que vous allez beaucoup utiliser : il faut que.', en: 'Three weeks before the exam! So tonight, the last big tool of the year: the subjunctive. It lives after que, and it starts with a sentence you are going to use a lot: il faut que.', vi: 'Ba tuần trước kỳ thi! Vậy tối nay là công cụ lớn cuối cùng của năm: subjonctif. Nó sống sau que, và bắt đầu bằng một câu các em sẽ dùng rất nhiều: il faut que.' },
          { sp: 'Minh', fr: 'Il faut que je dorme plus — huit heures, pas cinq ! Et il faut que je fasse mes seize fiches de grammaire…', en: 'I must sleep more — eight hours, not five! And I must do my sixteen grammar cards…', vi: 'Em phải ngủ nhiều hơn — tám tiếng, không phải năm! Và em phải làm mười sáu thẻ ngữ pháp…' },
          { sp: 'Sofia', fr: 'Moi, il faut que je sois calme le 16 juin. À l’hôpital, je suis calme — mais devant un examen, mon cœur bat comme un petit oiseau !', en: 'Me, I must be calm on 16 June. At the hospital I am calm — but in front of an exam, my heart beats like a little bird!', vi: 'Còn em, em phải thật bình tĩnh ngày 16 tháng sáu. Ở bệnh viện em bình tĩnh — nhưng trước kỳ thi, tim em đập như một chú chim nhỏ!' },
          { sp: 'Mme Dubois', fr: 'Vous entendez ? Que je dorme, que je fasse, que je sois : le subjonctif est déjà dans vos bouches. Anna, une nécessité pour vous ?', en: 'Do you hear? Que je dorme, que je fasse, que je sois: the subjunctive is already in your mouths. Anna, a necessity for you?', vi: 'Các em nghe thấy chứ? Que je dorme, que je fasse, que je sois: subjonctif đã ở trong miệng các em rồi. Anna, một điều cần thiết của em?' },
          { sp: 'Anna', fr: 'Il faut que l’examen ne soit pas un lundi… Ah, il est un mercredi ? Alors tout va bien !', en: 'The exam must not be on a Monday… Oh, it’s on a Wednesday? Then all is well!', vi: 'Kỳ thi không được rơi vào thứ hai… Ồ, nó vào thứ tư à? Vậy thì ổn cả!' },
          { sp: 'Mme Dubois', fr: 'Et moi ? Il faut que vous veniez tous le 16 juin, que vous ayez vos papiers, et que vous soyez fiers de vos neuf mois de travail. La fierté, c’est aussi une émotion de juin !', en: 'And me? You must all come on 16 June, you must have your papers, and you must be proud of your nine months of work. Pride is a June emotion too!', vi: 'Còn cô? Các em phải đến đủ ngày 16 tháng sáu, phải mang theo giấy tờ, và phải tự hào về chín tháng học tập của mình. Niềm tự hào cũng là một cảm xúc của tháng sáu!' }],
          glossary: [['le compte à rebours', L('the countdown', 'cuộc đếm ngược')], ['l’oiseau', L('the bird', 'con chim')], ['la fierté', L('pride — the noun of fier', 'niềm tự hào — danh từ của fier')]] },
        mcq('w31d01-l-q1', 'listening', 'subjonctif', L('What is the year’s last big tool?', 'Công cụ lớn cuối cùng của năm là gì?'), ['The subjunctive, after que', 'The future', 'A new dictionary'], 0, L('le dernier grand outil : le subjonctif.', 'le dernier grand outil : le subjonctif.'), { optionsVi: ['Subjonctif, sau que', 'Thì tương lai', 'Một cuốn từ điển mới'] }),
        mcq('w31d01-l-q2', 'listening', 'subjonctif', L('What must Minh do?', 'Minh phải làm gì?'), ['Sleep more and do his sixteen cards', 'Buy a bird', 'Change class'], 0, L('qu’il dorme plus, qu’il fasse ses fiches.', 'qu’il dorme plus, qu’il fasse ses fiches.'), { optionsVi: ['Ngủ nhiều hơn và làm mười sáu thẻ', 'Mua một chú chim', 'Đổi lớp'] }),
        mcq('w31d01-l-q3', 'listening', 'emotions', L('How does Sofia describe her exam heart?', 'Sofia mô tả trái tim trước kỳ thi thế nào?'), ['Calm as a hospital', 'Beating like a little bird', 'Cold as ice'], 1, L('mon cœur bat comme un petit oiseau.', 'mon cœur bat comme un petit oiseau.'), { optionsVi: ['Bình tĩnh như ở bệnh viện', 'Đập như một chú chim nhỏ', 'Lạnh như băng'] }),
        mcq('w31d01-l-q4', 'listening', 'subjonctif', L('Mme Dubois’s three musts for 16 June:', 'Ba điều phải làm của cô Dubois cho ngày 16 tháng sáu:'), ['Come, have your papers, be proud', 'Sleep, eat, run', 'Write, read, sing'], 0, L('que vous veniez, que vous ayez, que vous soyez fiers.', 'que vous veniez, que vous ayez, que vous soyez fiers.'), { optionsVi: ['Đến đủ, mang giấy tờ, tự hào', 'Ngủ, ăn, chạy', 'Viết, đọc, hát'] }),
        dictation('w31d01-l-dict1', 'Il faut que je dorme plus et que je sois calme.', L('June’s two necessities, in one line.', 'Hai điều cần thiết của tháng sáu, trong một dòng.')),
      ],
    },
    {
      id: 'w31d01-produce', type: 'production', skill: 'writing', minutes: { 45: 7, 60: 9 }, outcomes: ['o-il-faut-que'],
      title: L('Writing and speaking: your necessities', 'Viết và nói: những điều bạn phải làm'),
      steps: [
        { id: 'w31d01-w1', kind: 'write', skill: 'writing',
          prompt: L('Write your four necessities for the next three weeks with il faut que + subjunctive — use at least two of the five stars (sois, aie, aille, fasse, vienne).', 'Viết bốn điều bạn phải làm trong ba tuần tới với il faut que + subjonctif — dùng ít nhất hai trong năm ngôi sao (sois, aie, aille, fasse, vienne).'),
          model: 'Il faut que je dorme huit heures par nuit — mon cœur dit merci. Il faut que je fasse une fiche de vocabulaire par jour. Il faut que j’aille au cours tous les lundis et mercredis, sans exception. Et il faut que je sois gentil avec moi-même : neuf mois de travail, c’est déjà beaucoup !',
          hints: [{ re: "(?<![a-zà-ÿœ])il faut que(?![a-zà-ÿœ])|(?<![a-zà-ÿœ])il faut qu[’\\x27]", label: L('il faut que, the trigger.', 'Đã có il faut que, công tắc.'), miss: L('Start: il faut que je…', 'Bắt đầu: il faut que je…') },
            { re: "(?<![a-zà-ÿœ])(sois|soit|soyons|soyez|aie|ait|ayez|aille|allions|fasse|fassions|vienne|dorme|finisse)(?![a-zà-ÿœ])", label: L('Real subjunctive forms.', 'Đã có dạng subjonctif thật.'), miss: L('Use the stars: que je sois…, que je fasse…', 'Dùng các ngôi sao: que je sois…, que je fasse…') }],
          checklist: [L('Four necessities, all with que + subjunctive.', 'Bốn điều phải làm, đều với que + subjonctif.'), L('Two of the five stars.', 'Hai trong năm ngôi sao.')] },
        { id: 'w31d01-s1', kind: 'speak', skill: 'speaking', optional45: true,
          prompt: L('Say your week’s musts aloud — one for the body, one for the head, one for the heart.', 'Nói to những điều phải làm của tuần — một cho cơ thể, một cho cái đầu, một cho trái tim.'),
          question: 'Alors, qu’est-ce qu’il faut que tu fasses cette semaine ?', reference: 'Pour le corps : il faut que je dorme avant minuit. Pour la tête : il faut que je finisse mes fiches sur le futur — le futur m’attend ! Et pour le cœur : il faut que j’appelle ma mère dimanche. C’est sa fête, et sa voix me donne du courage.' },
      ],
    },
    {
      id: 'w31d01-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 5, 60: 8 }, outcomes: ['o-subj-form'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        mcq('w31d01-c1', 'grammar', 'subjonctif', L('Il faut que tout le monde … là samedi prochain ! (être)', 'Il faut que tout le monde … ở đó thứ bảy tới! (être)'), ['est', 'soit', 'sera'], 1, L('être → qu’il soit.', 'être → qu’il soit.')),
        text('w31d01-c2', 'grammar', 'subjonctif', L('Complete with aller: Il faut que j’___ à la médiathèque samedi — les résultats !', 'Hoàn thành với aller: Il faut que j’___ đến thư viện thứ bảy — kết quả!'), ['aille'], L('aller → que j’aille.', 'aller → que j’aille.'), { frame: 'Il faut que j’___ à la médiathèque samedi — les résultats !' }),
        mcq('w31d01-c3', 'grammar', 'reported-speech', L('Review from week 30: « Dormez huit heures ! » → Elle nous dit…', 'Ôn tuần 30: « Dormez huit heures ! » → Cô ấy bảo chúng tôi…'), ['que nous dormons huit heures.', 'de dormir huit heures.', 'si nous dormons huit heures.'], 1, L('An order → de + infinitive.', 'Mệnh lệnh → de + nguyên mẫu.')),
      ],
    },
  ],
};

day.provenance.created = '2026-12-01';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-12-01', by: 'Claude (AI acting as French teacher) + automated QA', notes: "Stem fragments in the formation table (parl-, finiss-, dorm-) caught by the spellcheckers again — rewritten as whole forms (ils parlent → que je parle), keeping the rule visible; an unverified week attribution on a gloss removed; a learner reference that cited a course week number in French speech rewritten. The five stars (sois, aie, aille, fasse, vienne) anchor the week." };

require('./_culture')(day);
module.exports = day;
