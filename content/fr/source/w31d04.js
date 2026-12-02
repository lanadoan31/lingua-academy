// Week 31 · Day 4 — Grammar and writing: vouloir que; same subject → infinitive; the encouragement card. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-sincere', fr: 'sincère', pos: 'adjective', ipa: 'sɛ̃.sɛʁ', en: 'sincere', vi: 'chân thành',
    ex: { fr: 'Un mot sincère vaut mieux que dix phrases polies.', en: 'One sincere word is worth more than ten polite sentences.', vi: 'Một lời chân thành đáng giá hơn mười câu khách sáo.' }, note: L('Same form for masculine and feminine.', 'Giống đực và giống cái viết như nhau.') },
  { id: 'v-feliciter', fr: 'féliciter', pos: 'verb', ipa: 'fe.li.si.te', en: 'to congratulate', vi: 'chúc mừng',
    ex: { fr: 'On vous félicite d’avance !', en: 'We congratulate you in advance!', vi: 'Chúng tôi chúc mừng bạn trước!' }, note: L('Félicitations ! = congratulations — keep it ready for 5 June.', 'Félicitations ! = chúc mừng — hãy chuẩn bị sẵn cho ngày 5 tháng sáu.') },
  { id: 'v-reussite', fr: 'réussite', pos: 'noun', gender: 'f', article: 'la', plural: 'réussites', ipa: 'ʁe.y.sit', en: 'success', vi: 'sự thành công',
    ex: { fr: 'Neuf mois de travail : la réussite est déjà là.', en: 'Nine months of work: the success is already there.', vi: 'Chín tháng học tập: thành công đã ở đó rồi.' }, note: L('The noun of réussir (week 14).', 'Danh từ của réussir (tuần 14).') },
];

const day = {
  ...meta(31, 4, 'b1', L('I want you to…: wishes for other people', 'Tôi muốn bạn…: mong muốn dành cho người khác')),
  prerequisites: ['fr-b1-w31-d03'],
  outcomes: [
    { id: 'o-vouloir-que', ...L('Use vouloir / aimer que + subjunctive for wishes about OTHER people: Je veux que tu réussisses.', 'Dùng vouloir / aimer que + subjonctif cho mong muốn về NGƯỜI KHÁC: Je veux que tu réussisses.') },
    { id: 'o-infinitive-rule', ...L('Keep the infinitive when the subject stays the same: Je veux réussir (NOT que je réussisse).', 'Giữ nguyên mẫu khi chủ ngữ không đổi: Je veux réussir (KHÔNG PHẢI que je réussisse).') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w31d04-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 6, 60: 8 }, outcomes: ['o-vouloir-que'],
      title: L('New words: words that lift', 'Từ mới: những từ nâng người khác lên'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w31d04-v-match', 'vocabulary', 'emotions', L('Match each word with its meaning.', 'Nối mỗi từ với nghĩa của nó.'),
          [['sincère', L('sincere', 'chân thành')], ['féliciter', L('to congratulate', 'chúc mừng')], ['la réussite', L('success', 'sự thành công')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w31d04-v-e1', 'vocabulary', 'emotions', L('Ton amie réussit son examen. Tu veux la…', 'Bạn của bạn thi đỗ. Bạn muốn…'), ['féliciter', 'rassurer', 'traduire'], 0, L('Félicitations ! — féliciter.', 'Félicitations ! — chúc mừng.')),
      ],
    },
    {
      id: 'w31d04-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 13, 60: 17 }, outcomes: ['o-vouloir-que', 'o-infinitive-rule'],
      title: L('Grammar: one wish, two grammars', 'Ngữ pháp: một mong muốn, hai ngữ pháp'),
      grammarTopic: { id: 'g-vouloir-que', level: 'b1', title: L('vouloir que + subjunctive; the same-subject infinitive rule', 'vouloir que + subjonctif; quy tắc nguyên mẫu khi cùng chủ ngữ') },
      steps: [
        info('w31d04-g-i1', L('Whose action is it?', 'Hành động đó của ai?'), [
          { t: 'table', head: [L('Same subject → infinitive', 'Cùng chủ ngữ → nguyên mẫu'), L('Different subjects → que + subjunctive', 'Khác chủ ngữ → que + subjonctif')], rows: [
            ['Je veux réussir.', 'Je veux que TU réussisses.'],
            ['Elle aimerait venir.', 'Elle aimerait que NOUS venions.'],
            ['Nous voulons être prêts.', 'Mme Dubois veut que nous SOYONS prêts.'],
            ['J’ai peur d’oublier.', 'J’ai peur que ma mémoire DORME.']] },
          { t: 'p', text: L('One question decides everything: who does the action? Me too → infinitive (je veux dormir). Someone else → que + subjunctive (je veux que tu dormes). French never says « je veux que je dorme » — the mirror sentence is forbidden.', 'Một câu hỏi quyết định tất cả: ai làm hành động đó? Cũng là tôi → nguyên mẫu (je veux dormir). Người khác → que + subjonctif (je veux que tu dormes). Tiếng Pháp không bao giờ nói « je veux que je dorme » — câu soi gương bị cấm.') },
          { t: 'mistakes', rows: [
            ['Je veux que je réussisse.', 'Je veux réussir.', L('Same subject → infinitive.', 'Cùng chủ ngữ → nguyên mẫu.')],
            ['Je veux que tu viens.', 'Je veux que tu viennes.', L('vouloir que → subjunctive.', 'vouloir que → subjonctif.')],
            ['Elle veut nous venions.', 'Elle veut que nous venions.', L('Never drop the que.', 'Không bao giờ bỏ que.')]] },
        ]),
        mcq('w31d04-g-e1', 'grammar', 'subjonctif', L('Je veux que tu … huit heures cette nuit ! (dormir)', 'Je veux que tu … tám tiếng đêm nay! (dormir)'), ['dors', 'dormes', 'dormiras'], 1, L('vouloir que → que tu dormes.', 'vouloir que → que tu dormes.')),
        mcq('w31d04-g-e2', 'grammar', 'subjonctif', L('Quelle phrase est correcte ?', 'Câu nào đúng?'), ['Je veux réussir.', 'Je veux que je réussisse.', 'Je veux que réussir.'], 0, L('Same subject → infinitive.', 'Cùng chủ ngữ → nguyên mẫu.')),
        text('w31d04-g-e3', 'grammar', 'subjonctif', L('Complete with être: Mme Dubois veut que nous ___ prêts le 16 juin.', 'Hoàn thành với être: Mme Dubois veut que nous ___ sẵn sàng ngày 16 tháng sáu.'), ['soyons'], L('veut que → que nous soyons.', 'veut que → que nous soyons.'), { frame: 'Mme Dubois veut que nous ___ prêts le 16 juin.' }),
        mcq('w31d04-g-e4', 'grammar', 'subjonctif', L('Linh aimerait que sa grand-mère … sa voix dimanche. (entendre)', 'Linh muốn bà nghe thấy giọng mình chủ nhật. (entendre)'), ['entend', 'entendra', 'entende'], 2, L('aimer que → qu’elle entende (ils entendent → entend- + -e).', 'aimer que → qu’elle entende (ils entendent → entend- + -e).')),
        order('w31d04-g-e5', 'grammar', 'subjonctif', L('Put the words in order: “I want you (tu) to come with us.”', 'Sắp xếp các từ: “Tôi muốn bạn đi cùng chúng tôi.”'),
          ['Je', 'veux', 'que', 'tu', 'viennes', 'avec', 'nous'], L('que tu viennes — the star venir.', 'que tu viennes — ngôi sao venir.'), ['viennes', 'Je', 'avec', 'que', 'veux', 'nous', 'tu']),
        mcq('w31d04-g-e6', 'grammar', 'subjonctif', L('J’ai peur … oublier mes papiers. (same subject!)', 'J’ai peur … quên giấy tờ. (cùng chủ ngữ!)'), ['que j’', 'd’', 'que je'], 1, L('Same subject → avoir peur DE + infinitive.', 'Cùng chủ ngữ → avoir peur DE + nguyên mẫu.')),
      ],
    },
    {
      id: 'w31d04-read', type: 'reading', skill: 'reading', minutes: { 45: 8, 60: 10 }, outcomes: ['o-vouloir-que'],
      title: L('Reading: the card the group is signing', 'Đọc: tấm thiệp cả nhóm đang ký'),
      steps: [
        { id: 'w31d04-r-text1', kind: 'reading', heading: L('La carte pour Mme Dubois (en secret !)', 'Tấm thiệp cho cô Dubois (bí mật nhé!)'), words: 96, origin: 'original',
          intro: L('Thursday 27 May. Léa starts a secret card for the last class of the year — to give after the exam.', 'Thứ năm, ngày 27 tháng năm. Léa khởi xướng một tấm thiệp bí mật cho buổi học cuối năm — sẽ tặng sau kỳ thi.'),
          paras: [
            'Chère Madame Dubois,',
            'Neuf mois — cent mots nouveaux par semaine, mille rires, et une classe qui est devenue une famille.',
            'Nous voulons que vous sachiez une chose : votre « bonjour » du lundi soir est, pour beaucoup, le meilleur moment de la semaine.',
            'Nous sommes fiers que vous soyez notre professeure. Nous sommes contents que vous croyiez en nous, même quand nos participes dansent un peu.',
            'Alors merci — sincèrement. Et après le 16 juin, nous voulons que vous vous reposiez ! (C’est un ordre… enfin, une demande polie.)',
            'Avec toute notre joie, vos étudiants du lundi et du mercredi'],
          annotations: {
            'a-sachiez': { fr: 'que vous sachiez', en: 'that you (should) know — from savoir, a verb you will study soon; here, just read it', vi: 'rằng cô biết — từ savoir, động từ bạn sẽ học sau; ở đây chỉ cần hiểu', note: null },
            'a-croyiez': { fr: 'que vous croyiez', en: 'that you believe (croire, week 25)', vi: 'rằng cô tin (croire, tuần 25)', note: null } } },
        mcq('w31d04-r-q1', 'reading', 'emotions', L('What is the class’s best moment of the week, for many?', 'Khoảnh khắc đẹp nhất tuần của nhiều người là gì?'), ['The Monday-evening « bonjour »', 'The exams', 'The homework'], 0, L('votre « bonjour » du lundi soir.', 'votre « bonjour » du lundi soir.'), { optionsVi: ['Tiếng « bonjour » tối thứ hai', 'Các kỳ thi', 'Bài tập về nhà'] }),
        mcq('w31d04-r-q2', 'reading', 'subjonctif', L('« Nous voulons que vous vous reposiez » — this wish is about…', '« Nous voulons que vous vous reposiez » — mong muốn này dành cho…'), ['the students themselves', 'Mme Dubois — a different subject, so subjunctive', 'the exam'], 1, L('nous → vous: different subjects → que + subjunctive.', 'nous → vous: khác chủ ngữ → que + subjonctif.'), { optionsVi: ['chính các học viên', 'Cô Dubois — khác chủ ngữ, nên dùng subjonctif', 'kỳ thi'] }),
        mcq('w31d04-r-q3', 'reading', 'emotions', L('« Même quand nos participes dansent un peu » means…', '« Même quand nos participes dansent un peu » nghĩa là…'), ['They love dancing', 'The participles are music', 'Even when they make grammar mistakes'], 2, L('A gentle image for their little errors.', 'Một hình ảnh dịu dàng cho những lỗi nhỏ của họ.'), { optionsVi: ['Họ thích khiêu vũ', 'Phân từ là âm nhạc', 'Ngay cả khi họ mắc lỗi ngữ pháp'] }),
      ],
    },
    {
      id: 'w31d04-produce', type: 'production', skill: 'writing', minutes: { 45: 12, 60: 17 }, outcomes: ['o-vouloir-que', 'o-infinitive-rule'],
      title: L('Writing: your encouragement note', 'Viết: lời động viên của bạn'),
      steps: [
        info('w31d04-w-plan', L('Plan the note', 'Lập dàn ý'), [
          { t: 'table', head: [L('Step', 'Bước'), L('Language', 'Ngôn ngữ')], rows: [
            [L('1. The feeling', '1. Cảm xúc'), 'Je suis content(e) que tu… (+ subjonctif)'],
            [L('2. The wish for THEM', '2. Mong muốn cho HỌ'), 'Je veux que tu… · J’aimerais que tu… (+ subjonctif)'],
            [L('3. Your own goal', '3. Mục tiêu của chính bạn'), 'Moi, je veux… (+ infinitive !)'],
            [L('4. The certainty', '4. Điều chắc chắn'), 'Je suis sûr(e) que tu vas… (+ indicative)']] },
        ]),
        { id: 'w31d04-w1', kind: 'write', skill: 'writing',
          prompt: L('Write a sincere note to a friend before their big day (60–80 words): a feeling (que + subjonctif), a wish for them (je veux que + subjonctif), your own goal (infinitive!), and a certainty (sûr que + indicative).', 'Viết một lời nhắn chân thành cho một người bạn trước ngày trọng đại (60–80 từ): một cảm xúc (que + subjonctif), một mong muốn cho họ (je veux que + subjonctif), mục tiêu của chính bạn (nguyên mẫu!), và một điều chắc chắn (sûr que + trần thuật).'),
          model: 'Chère Yuki, je suis très contente que nous soyons amies — neuf mois déjà ! Avant samedi, je veux que tu dormes bien et que tu fasses des promenades, pas des fiches. Moi aussi, je veux rester calme : nous sommes deux ! Et je suis sûre que le jury va aimer ton histoire — la machine, la valise, ton courage. À samedi — et félicitations d’avance, gagnante ou pas ! Linh',
          hints: [{ re: "(?<![a-zà-ÿœ])(content|contente|fier|fière|heureux|heureuse) que(?![a-zà-ÿœ])|(?<![a-zà-ÿœ])(content|contente|fier|fière|heureux|heureuse) qu[’\\x27]", label: L('A feeling + que.', 'Đã có cảm xúc + que.'), miss: L('Open with the feeling: je suis content(e) que…', 'Mở đầu bằng cảm xúc: je suis content(e) que…') },
            { re: "(?<![a-zà-ÿœ])(veux|voudrais|aimerais) que(?![a-zà-ÿœ])|(?<![a-zà-ÿœ])(veux|voudrais|aimerais) qu[’\\x27]", label: L('A wish for them.', 'Đã có mong muốn cho họ.'), miss: L('Wish for THEM: je veux que tu…', 'Mong cho HỌ: je veux que tu…') },
            { re: "(?<![a-zà-ÿœ])(veux|voudrais|aimerais) [a-zà-ÿœ]+er(?![a-zà-ÿœ])|(?<![a-zà-ÿœ])(veux|voudrais) (rester|dormir|réussir|partir|finir)(?![a-zà-ÿœ])", label: L('Your own goal — infinitive.', 'Đã có mục tiêu của bạn — nguyên mẫu.'), miss: L('Your goal: moi, je veux rester calme…', 'Mục tiêu của bạn: moi, je veux rester calme…') },
            { re: "(?<![a-zà-ÿœ])(sûr|sûre) qu(e |[’\\x27])", label: L('The certainty — indicative.', 'Đã có điều chắc chắn — trần thuật.'), miss: L('Close: je suis sûr(e) que tu vas…', 'Kết: je suis sûr(e) que tu vas…') }],
          checklist: [L('Subjunctive for others, infinitive for yourself, indicative for certainty.', 'Subjonctif cho người khác, nguyên mẫu cho chính mình, trần thuật cho điều chắc chắn.'), L('60 to 80 words, and sincere.', 'Từ 60 đến 80 từ, và chân thành.')] },
      ],
    },
    {
      id: 'w31d04-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 6, 60: 8 }, outcomes: ['o-infinitive-rule'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        mcq('w31d04-c1', 'grammar', 'subjonctif', L('Karim veut que le déjeuner de samedi … une fête. (être)', 'Karim muốn bữa trưa thứ bảy … một bữa tiệc. (être)'), ['est', 'soit', 'sera'], 1, L('veut que → soit.', 'veut que → soit.')),
        text('w31d04-c2', 'grammar', 'subjonctif', L('Complete: Moi, je veux ___ fier de mes neuf mois. (one infinitive)', 'Hoàn thành: Moi, je veux ___ tự hào về chín tháng của mình. (một nguyên mẫu)'), ['être'], L('Same subject → infinitive: je veux être fier.', 'Cùng chủ ngữ → nguyên mẫu: je veux être fier.'), { frame: 'Moi, je veux ___ fier de mes neuf mois.' }),
        mcq('w31d04-c3', 'grammar', 'si-clauses', L('Review from week 28: Si le groupe gagnait samedi, la fête … énorme ! (être)', 'Ôn tuần 28: Nếu nhóm thắng thứ bảy, bữa tiệc sẽ… to lắm! (être)'), ['est', 'sera', 'serait'], 2, L('gagnait → serait: the imagined machine.', 'gagnait → serait: cỗ máy tưởng tượng.')),
      ],
    },
  ],
};

day.provenance.created = '2026-12-01';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-12-01', by: 'Claude (AI acting as French teacher) + automated QA', notes: "quoi qu'il arrive and toucher (untaught) removed from the model; the same-subject infinitive rule gets its own mistakes row (je veux que je réussisse banned). The secret card for Mme Dubois is set up for after the exam — a quiet arc for week 33. The subj abbreviation in prompts spelled out after the spellcheckers flagged it." };

require('./_culture')(day);
module.exports = day;
