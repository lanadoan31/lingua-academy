// Week 31 · Day 6 — Week 31 review: the subjunctive’s first steps; weekly check; eve of Mothers’ Day. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const day = {
  ...meta(31, 6, 'b1', L('Week 31 review: hearts ready for June', 'Ôn tập tuần 31: những trái tim sẵn sàng cho tháng sáu')),
  prerequisites: ['fr-b1-w31-d05'],
  outcomes: [
    { id: 'o-w31-grammar', ...L('Choose subjunctive, indicative or infinitive after the week’s triggers.', 'Chọn đúng subjonctif, trần thuật hay nguyên mẫu sau các công tắc của tuần.') },
    { id: 'o-w31-skills', ...L('Express necessity, wishes and feelings across all four skills.', 'Diễn đạt điều cần làm, mong muốn và cảm xúc ở cả bốn kỹ năng.') },
  ],
  vocabulary: [],
  activities: [
    {
      id: 'w31d06-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 10, 60: 13 }, outcomes: ['o-w31-grammar'],
      title: L('Review: three roads after the verb', 'Ôn tập: ba con đường sau động từ'),
      grammarTopic: { id: 'g-w31-review', level: 'b1', title: L('Week 31 grammar review', 'Ôn tập ngữ pháp tuần 31') },
      steps: [
        info('w31d06-g-sum', L('The subjunctive’s little map', 'Tấm bản đồ nhỏ của subjonctif'), [
          { t: 'objective', text: L('One week, one new mood. Review the triggers, the stars, and the two traps — then check yourself.', 'Một tuần, một thức mới. Ôn các công tắc, các ngôi sao, và hai cái bẫy — rồi tự kiểm tra.') },
          { t: 'table', head: [L('After…', 'Sau…'), L('Comes…', 'Là…'), L('Example', 'Ví dụ')], rows: [
            ['il faut que · je veux que · content / peur / dommage que', L('SUBJUNCTIVE', 'SUBJONCTIF'), 'Il faut que tu sois là. · Je veux que tu viennes.'],
            ['je suis sûr que · je pense que · je crois que', L('INDICATIVE (facts)', 'TRẦN THUẬT (sự thật)'), 'Je suis sûre que tu vas réussir.'],
            [L('same subject', 'cùng chủ ngữ'), L('INFINITIVE', 'NGUYÊN MẪU'), 'Je veux dormir. · J’ai peur d’oublier.'],
            [L('the five stars', 'năm ngôi sao'), 'sois · aie · aille · fasse · vienne', 'Il faut que j’aille au cours.']] },
        ]),
        mcq('w31d06-g-e1', 'grammar', 'subjonctif', L('Il faut que vous … vos papiers le 16 juin. (avoir)', 'Il faut que vous … giấy tờ ngày 16 tháng sáu. (avoir)'), ['avez', 'ayez', 'aurez'], 1, L('avoir → que vous ayez.', 'avoir → que vous ayez.')),
        mcq('w31d06-g-e2', 'grammar', 'subjonctif', L('Je suis sûre que tout … bien se passer. (aller)', 'Je suis sûre que tout … bien se passer. (aller)'), ['aille', 'va', 'irait'], 1, L('sûr que → indicative.', 'sûr que → trần thuật.')),
        text('w31d06-g-e3', 'grammar', 'subjonctif', L('Complete with venir: Karim veut qu’Omar ___ samedi.', 'Hoàn thành với venir: Karim muốn Omar ___ thứ bảy.'), ['vienne'], L('veut que → qu’il vienne.', 'veut que → qu’il vienne.'), { frame: 'Karim veut qu’Omar ___ samedi.' }),
        mcq('w31d06-g-e4', 'grammar', 'subjonctif', L('Quelle phrase est correcte ?', 'Câu nào đúng?'), ['Je veux que je dorme.', 'Je veux dormir.', 'Je veux que dormir.'], 1, L('Same subject → infinitive.', 'Cùng chủ ngữ → nguyên mẫu.')),
        text('w31d06-g-e5', 'grammar', 'subjonctif', L('Complete with faire: C’est dommage qu’il ne ___ pas beau aujourd’hui.', 'Hoàn thành với faire: Thật tiếc trời hôm nay không đẹp. C’est dommage qu’il ne ___ pas beau.'), ['fasse'], L('dommage que → qu’il fasse.', 'dommage que → qu’il fasse.'), { frame: 'C’est dommage qu’il ne ___ pas beau aujourd’hui.' }),
        order('w31d06-g-e6', 'grammar', 'subjonctif', L('Put the words in order: “She is happy that we are here.”', 'Sắp xếp các từ: “Cô ấy vui vì chúng tôi ở đây.”'),
          ['Elle', 'est', 'contente', 'que', 'nous', 'soyons', 'là'], L('contente que → que nous soyons.', 'contente que → que nous soyons.'), ['soyons', 'Elle', 'là', 'que', 'contente', 'nous', 'est']),
        mcq('w31d06-g-e7', 'grammar', 'emotions', L('J’ai peur … arriver en retard. (same subject)', 'J’ai peur … đến trễ. (cùng chủ ngữ)'), ['que j’', 'd’', 'que je'], 1, L('Same subject → peur de + infinitive.', 'Cùng chủ ngữ → peur de + nguyên mẫu.')),
      ],
    },
    {
      id: 'w31d06-listen', type: 'listening', skill: 'listening', minutes: { 45: 9, 60: 12 }, outcomes: ['o-w31-skills'],
      title: L('Listening check', 'Kiểm tra nghe'),
      steps: [
        { id: 'w31d06-l-d1', kind: 'dialogue', heading: L('La veille de la fête des Mères', 'Đêm trước ngày của Mẹ'), context: L('Saturday 29 May, at the café. Flowers on the table, one week before the results — and plans for tomorrow’s calls.', 'Thứ bảy, ngày 29 tháng năm, ở quán cà phê. Hoa trên bàn, một tuần trước ngày kết quả — và kế hoạch cho những cuộc gọi ngày mai.'), lines: [
          { sp: 'Karim', fr: 'Demain, double mission : la fête des Mères, et moins sept jours avant les résultats. Il faut que tout le monde survive aux deux !', en: 'Tomorrow, double mission: Mothers’ Day, and minus seven days before the results. Everyone must survive both!', vi: 'Mai là nhiệm vụ kép: ngày của Mẹ, và còn bảy ngày trước khi có kết quả. Mọi người phải sống sót qua cả hai!' },
          { sp: 'Minh', fr: 'J’appelle Hué à neuf heures — maman sera contente que je me souvienne du bon horaire, pour une fois. Et Hoa veut que je lui raconte Lyon, encore.', en: 'I’m calling Hue at nine — mum will be glad that I remember the right time, for once. And Hoa wants me to tell her about Lyon, again.', vi: 'Mình gọi về Huế lúc chín giờ — mẹ sẽ vui vì mình nhớ đúng giờ, ít nhất một lần. Và Hoa muốn mình kể về Lyon, lần nữa.' },
          { sp: 'Léa', fr: 'Moi, je prends le train tôt pour Annecy — un bouquet dans une main, Max dans l’autre. Maman veut que Max vienne aussi : elle le gâte plus que moi !', en: 'Me, I’m taking an early train to Annecy — a bouquet in one hand, Max in the other. Mum wants Max to come too: she spoils him more than me!', vi: 'Mình bắt tàu sớm đi Annecy — một tay bó hoa, tay kia là Max. Mẹ muốn Max cũng về: mẹ chiều nó hơn cả mình!' },
          { sp: 'Karim', fr: 'Et moi, j’appelle Marseille avant le service de midi. Maman dira : « Il faut que tu manges plus ! » — elle le dit depuis vingt-sept ans.', en: 'And me, I’m calling Marseille before the noon service. Mum will say: “You must eat more!” — she has been saying it for twenty-seven years.', vi: 'Còn mình gọi về Marseille trước ca trưa. Mẹ sẽ nói: « Con phải ăn nhiều hơn! » — mẹ nói câu đó hai mươi bảy năm rồi.' },
          { sp: 'Linh', fr: 'Ma rose jaune est prête, ma photo aussi. Je suis contente que dimanche existe — et un peu inquiète que samedi arrive si vite !', en: 'My yellow rose is ready, my photo too. I’m glad Sunday exists — and a little worried that Saturday is coming so fast!', vi: 'Bông hồng vàng của mình đã sẵn sàng, tấm ảnh cũng vậy. Mình vui vì có ngày chủ nhật — và hơi lo vì thứ bảy đến nhanh quá!' },
          { sp: 'Léa', fr: 'Alors règle du week-end : demain, on gâte les mamans — et on ne pense pas au concours. Lundi, le compte à rebours peut recommencer !', en: 'So here’s the weekend rule: tomorrow we spoil the mums — and we don’t think about the contest. On Monday the countdown can start again!', vi: 'Vậy luật cuối tuần: mai chúng ta chiều các bà mẹ — và không nghĩ đến cuộc thi. Thứ hai, cuộc đếm ngược có thể bắt đầu lại!' }],
          glossary: [['survivre (à)', L('to survive', 'sống sót qua')], ['l’horaire', L('the time, the schedule (week 12)', 'giờ giấc, lịch (tuần 12)')]] },
        mcq('w31d06-l-q1', 'listening', 'traditions', L('What is tomorrow’s double mission?', 'Nhiệm vụ kép của ngày mai là gì?'), ['Mothers’ Day and surviving the countdown', 'The exam and the trip', 'Two birthdays'], 0, L('la fête des Mères, et moins sept jours avant les résultats.', 'ngày của Mẹ, và còn bảy ngày trước kết quả.'), { optionsVi: ['Ngày của Mẹ và sống sót qua cuộc đếm ngược', 'Kỳ thi và chuyến đi', 'Hai sinh nhật'] }),
        mcq('w31d06-l-q2', 'listening', 'subjonctif', L('What does Léa’s mother want?', 'Mẹ của Léa muốn gì?'), ['A phone call only', 'That Max comes too', 'A yellow rose'], 1, L('Maman veut que Max vienne aussi.', 'Maman veut que Max vienne aussi.'), { optionsVi: ['Chỉ một cuộc gọi', 'Max cũng về cùng', 'Một bông hồng vàng'] }),
        mcq('w31d06-l-q3', 'listening', 'emotions', L('Linh’s two feelings tonight:', 'Hai cảm xúc của Linh tối nay:'), ['Glad about Sunday, worried that Saturday comes fast', 'Angry and tired', 'Proud and hungry'], 0, L('contente que dimanche existe… inquiète que samedi arrive si vite.', 'vui vì có chủ nhật… lo vì thứ bảy đến nhanh.'), { optionsVi: ['Vui vì chủ nhật, lo vì thứ bảy đến nhanh', 'Giận và mệt', 'Tự hào và đói'] }),
        mcq('w31d06-l-q4', 'listening', 'traditions', L('What is the weekend rule?', 'Luật cuối tuần là gì?'), ['Spoil the mums, no contest-thinking until Monday', 'Revise all Sunday', 'Call the library'], 0, L('on gâte les mamans — et on ne pense pas au concours.', 'chiều các bà mẹ — và không nghĩ đến cuộc thi.'), { optionsVi: ['Chiều các bà mẹ, không nghĩ đến cuộc thi cho tới thứ hai', 'Ôn tập cả chủ nhật', 'Gọi cho thư viện'] }),
        dictation('w31d06-l-dict1', 'Je suis contente que dimanche existe, et je veux que maman se repose.', L('The week, in one caring line.', 'Cả tuần, trong một dòng quan tâm.')),
      ],
    },
    {
      id: 'w31d06-read', type: 'reading', skill: 'reading', minutes: { 45: 8, 60: 10 }, outcomes: ['o-w31-skills'],
      title: L('Reading check', 'Kiểm tra đọc'),
      steps: [
        { id: 'w31d06-r-text', kind: 'reading', heading: L('Linh’s email to Thu: hearts and musts', 'Email của Linh gửi Thu: những trái tim và những điều phải làm'), words: 131, origin: 'original',
          intro: L('Saturday evening: Linh closes the emotion week — subjunctives everywhere, and one golden indicative.', 'Tối thứ bảy: Linh khép lại tuần cảm xúc — subjonctif khắp nơi, và một lối trần thuật vàng.'),
          paras: [
            'Chère Thu,',
            'Cette semaine, le français m’a donné le subjonctif — la grammaire du cœur. Il faut que je dorme, je veux que tu viennes, je suis contente que nous soyons amies : tout est là.',
            'Demain, c’est la fête des Mères ici. J’ai une rose jaune et une photo pour maman — il faut que je l’appelle tôt, à cause des cinq heures. Appelle ta mère aussi ! Je veux que nos deux mamans soient gâtées le même jour.',
            'Samedi prochain, les résultats. J’ai un peu peur que mon histoire dorme dans la pile… Mais Mme Dubois nous a écrit une phrase que je garde : « Je suis sûre que vous êtes prêts. » Pas de subjonctif dans sa phrase — parce que c’est une certitude.',
            'Je t’embrasse fort, Linh'],
          annotations: {
            'a-pile': { fr: 'la pile', en: 'the pile, the stack', vi: 'chồng (giấy)', note: null },
            'a-certitude': { fr: 'la certitude', en: 'certainty — the noun of sûr', vi: 'sự chắc chắn — danh từ của sûr', note: null } } },
        mcq('w31d06-r-q1', 'reading', 'subjonctif', L('What does Linh call the subjunctive?', 'Linh gọi subjonctif là gì?'), ['The grammar of the heart', 'The hardest grammar', 'A useless mood'], 0, L('la grammaire du cœur.', 'ngữ pháp của trái tim.'), { optionsVi: ['Ngữ pháp của trái tim', 'Ngữ pháp khó nhất', 'Một thức vô dụng'] }),
        mcq('w31d06-r-q2', 'reading', 'subjonctif', L('« Je veux que nos deux mamans soient gâtées le même jour » — soient because…', '« Je veux que nos deux mamans soient gâtées le même jour » — soient vì…'), ['vouloir que pulls the subjunctive', 'mamans is plural', 'it is Sunday'], 0, L('je veux que → subjunctive (soient).', 'je veux que → subjonctif (soient).'), { optionsVi: ['vouloir que kéo theo subjonctif', 'mamans là số nhiều', 'vì là chủ nhật'] }),
        mcq('w31d06-r-q3', 'reading', 'emotions', L('What is Linh’s small fear?', 'Nỗi sợ nhỏ của Linh là gì?'), ['That her story sleeps in the pile', 'That the rose dies', 'That Thu forgets'], 0, L('peur que mon histoire dorme dans la pile.', 'sợ rằng câu chuyện của mình ngủ quên trong chồng giấy.'), { optionsVi: ['Câu chuyện ngủ quên trong chồng bài', 'Bông hồng héo', 'Thu quên mất'] }),
        mcq('w31d06-r-q4', 'reading', 'subjonctif', L('Why is there no subjunctive in Mme Dubois’s kept sentence?', 'Vì sao câu được giữ lại của cô Dubois không có subjonctif?'), ['Because it is a certainty — sûre que + indicative', 'Because she forgot it', 'Because it is a question'], 0, L('C’est une certitude.', 'Đó là một sự chắc chắn.'), { optionsVi: ['Vì đó là sự chắc chắn — sûre que + trần thuật', 'Vì cô ấy quên', 'Vì đó là câu hỏi'] }),
      ],
    },
    {
      id: 'w31d06-produce', type: 'production', skill: 'writing', minutes: { 45: 10, 60: 14 }, outcomes: ['o-w31-skills'],
      title: L('Writing and speaking check', 'Kiểm tra viết và nói'),
      steps: [
        { id: 'w31d06-w1', kind: 'write', skill: 'writing',
          prompt: L('Write your Mothers’ Day message (50–70 words) to your mother or someone motherly: the wish (bonne fête !), a feeling (que + subjonctif), a caring must (il faut que tu…), and a certainty (sûr/e que + indicative).', 'Viết lời nhắn ngày của Mẹ (50–70 từ) gửi mẹ hoặc một người như mẹ: lời chúc (bonne fête!), một cảm xúc (que + subjonctif), một điều-phải-làm quan tâm (il faut que tu…), và một điều chắc chắn (sûr/e que + trần thuật).'),
          model: 'Bonne fête, maman ! Je suis si heureuse que tu sois ma mère — même à neuf mille kilomètres. Aujourd’hui, il faut que tu te reposes : pas de cuisine, pas de travail, juste du thé et le soleil. Je suis sûre que tu ne vas pas écouter… alors je le répète : repose-toi ! Je t’embrasse très fort, et à très vite.',
          hints: [{ re: "(?<![a-zà-ÿœ])bonne fête(?![a-zà-ÿœ])", label: L('The wish.', 'Đã có lời chúc.'), miss: L('Open: bonne fête !', 'Mở đầu: bonne fête!') },
            { re: "(?<![a-zà-ÿœ])(heureuse|heureux|content|contente|fier|fière) que(?![a-zà-ÿœ])|(?<![a-zà-ÿœ])(heureuse|heureux|content|contente|fier|fière) qu[’\\x27]", label: L('A feeling + que + subjunctive.', 'Đã có cảm xúc + que + subjonctif.'), miss: L('The feeling: je suis heureuse que tu sois…', 'Cảm xúc: je suis heureuse que tu sois…') },
            { re: "(?<![a-zà-ÿœ])il faut que tu(?![a-zà-ÿœ])", label: L('A caring must.', 'Đã có điều-phải-làm quan tâm.'), miss: L('The must: il faut que tu te reposes…', 'Điều phải làm: il faut que tu te reposes…') },
            { re: "(?<![a-zà-ÿœ])(sûr|sûre) qu(e |[’\\x27])", label: L('A certainty — indicative.', 'Đã có điều chắc chắn — trần thuật.'), miss: L('A smile at the end: je suis sûre que tu…', 'Một nụ cười ở cuối: je suis sûre que tu…') }],
          checklist: [L('Subjunctive after the feeling, indicative after sûr que.', 'Subjonctif sau cảm xúc, trần thuật sau sûr que.'), L('50 to 70 words, warm.', 'Từ 50 đến 70 từ, ấm áp.')] },
        { id: 'w31d06-s1', kind: 'speak', skill: 'speaking',
          prompt: L('June oral practice: « Qu’est-ce qui est important pour vous dans la vie ? » Use il faut que, je veux que, and one je suis sûr/e que.', 'Luyện thi nói tháng sáu: « Qu’est-ce qui est important pour vous dans la vie ? » Dùng il faut que, je veux que, và một je suis sûr/e que.'),
          question: 'Qu’est-ce qui est important pour vous dans la vie ?', reference: 'Pour moi, trois choses. D’abord, la famille : il faut que je parle avec ma mère chaque semaine, même de loin. Ensuite, les amis : je veux que mes amis soient heureux, et qu’ils aient une place chez moi, toujours. Et le reste ? Je suis sûre qu’on peut apprendre le reste — comme le français !' },
        { id: 'w31d06-s2', kind: 'speak', skill: 'speaking', optional45: true,
          prompt: L('One-breath round: say the five stars inside il faut que — sois, aie, aille, fasse, vienne — each in a real sentence about next week.', 'Vòng một-hơi-thở: nói năm ngôi sao trong il faut que — sois, aie, aille, fasse, vienne — mỗi từ trong một câu thật về tuần tới.'),
          question: 'Les cinq étoiles, en cinq phrases — vas-y !', reference: 'Il faut que je sois au café samedi à dix heures et demie. Il faut que j’aie mon téléphone pour maman. Il faut que j’aille au cours lundi et mercredi. Il faut que je fasse mes dernières fiches. Et il faut que l’été vienne vite — avec de bonnes nouvelles !' },
      ],
    },
    {
      id: 'w31d06-check', type: 'consolidation', skill: 'review', minutes: { 45: 8, 60: 11 }, outcomes: ['o-w31-grammar', 'o-w31-skills'],
      title: L('Weekly check', 'Kiểm tra tuần'),
      steps: [
        info('w31d06-c-intro', L('Your week 31 self-check', 'Tự kiểm tra tuần 31'), [
          { t: 'p', text: L('Ten questions on this week. Aim for at least eight correct. This is a self-check for practice, not an official or scored test; review any lesson where you miss more than one question.', 'Mười câu hỏi về tuần này. Hãy cố gắng đúng ít nhất tám câu. Đây là bài tự kiểm tra để luyện tập, không phải bài thi chính thức hay có chấm điểm; hãy ôn lại bài học nào bạn sai nhiều hơn một câu.') },
        ]),
        mcq('w31d06-c1', 'grammar', 'subjonctif', L('Il faut que je … mes fiches ce soir. (faire)', 'Il faut que je … thẻ của mình tối nay. (faire)'), ['fais', 'fasse', 'ferai'], 1, L('faire → que je fasse.', 'faire → que je fasse.')),
        text('w31d06-c2', 'grammar', 'subjonctif', L('Complete with être: Je veux que tu ___ fier de toi.', 'Hoàn thành với être: Je veux que tu ___ tự hào về bản thân.'), ['sois'], L('veux que → que tu sois.', 'veux que → que tu sois.'), { frame: 'Je veux que tu ___ fier de toi.' }),
        mcq('w31d06-c3', 'grammar', 'subjonctif', L('C’est dommage que Chloé ne … pas là.', 'C’est dommage que Chloé ne … pas là.'), ['est', 'soit', 'sera'], 1, L('dommage que → soit.', 'dommage que → soit.')),
        mcq('w31d06-c4', 'grammar', 'subjonctif', L('Je suis sûre que vous … prêts.', 'Je suis sûre que vous … prêts.'), ['soyez', 'êtes', 'serez'], 1, L('Certainty → indicative: êtes.', 'Chắc chắn → trần thuật: êtes.')),
        mcq('w31d06-c5', 'listening', 'subjonctif', L('Listen. Fact or necessity?', 'Nghe. Sự thật hay điều phải làm?'), ['Fact — il vient', 'Necessity — qu’il vienne'], 1, L('[vjɛn]: qu’il vienne.', '[vjɛn]: qu’il vienne.'), { audio: 'Il faut vraiment qu’il vienne demain.', optionsVi: ['Sự thật — il vient', 'Điều phải làm — qu’il vienne'] }),
        mcq('w31d06-c6', 'grammar', 'subjonctif', L('Quelle phrase est correcte ?', 'Câu nào đúng?'), ['Je veux que je parte tôt.', 'Je veux partir tôt.', 'Je veux que partir tôt.'], 1, L('Same subject → infinitive.', 'Cùng chủ ngữ → nguyên mẫu.')),
        text('w31d06-c7', 'grammar', 'subjonctif', L('Complete with aller: Il faut que nous ___ au café samedi à dix heures et demie.', 'Hoàn thành với aller: Il faut que nous ___ đến quán lúc mười giờ rưỡi thứ bảy.'), ['allions'], L('aller → que nous allions.', 'aller → que nous allions.'), { frame: 'Il faut que nous ___ au café samedi à dix heures et demie.' }),
        mcq('w31d06-c8', 'vocabulary', 'emotions', L('Avant les résultats, Yuki est…; Minh doit la…', 'Trước kết quả, Yuki thấy…; Minh phải…'), ['nerveuse / rassurer', 'fière / féliciter', 'calme / encourager'], 0, L('nervous — and reassured every ten minutes.', 'bồn chồn — và được trấn an mười phút một lần.'), { optionsVi: ['bồn chồn / trấn an', 'tự hào / chúc mừng', 'bình tĩnh / động viên'] }),
        mcq('w31d06-c9', 'listening', 'emotions', L('Listen. What is she doing?', 'Nghe. Cô ấy đang làm gì?'), ['Reassuring someone', 'Ordering a bouquet', 'Taking a message'], 0, L('ne t’inquiète pas — the caring voice.', 'ne t’inquiète pas — giọng nói quan tâm.'), { audio: 'Ne t’inquiète pas, n’aie pas peur — je suis sûre que tout va bien se passer.', optionsVi: ['Trấn an ai đó', 'Đặt một bó hoa', 'Ghi lời nhắn'] }),
        mcq('w31d06-c10', 'vocabulary', 'traditions', L('Dimanche 30 mai, en France, c’est…', 'Chủ nhật 30 tháng năm, ở Pháp, là…'), ['la fête des Mères', 'la fête du Travail', 'la fête de la musique'], 0, L('Mothers’ Day — flowers ready!', 'Ngày của Mẹ — hoa đã sẵn sàng!'), { optionsVi: ['ngày của Mẹ', 'ngày Quốc tế Lao động', 'lễ hội âm nhạc'] }),
      ],
    },
  ],
};

day.provenance.created = '2026-12-01';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-12-01', by: 'Claude (AI acting as French teacher) + automated QA', notes: "A pronominal passive (ça s'apprend — week 36 material) rewritten with on peut apprendre; Léa's Annecy trip with Max for Mothers' Day fits her file (parents in Annecy, Max spoiled). Karim's « il faut que tu manges plus » depuis vingt-sept ans matches his age canon. The ten-item check covers formation, triggers, the indicative trap and the infinitive rule." };

require('./_culture')(day);
module.exports = day;
