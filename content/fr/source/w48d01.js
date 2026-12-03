// Week 48 · Day 1 — B2 milestone week, integration day 1: the B2 sentence in one picture — modality (je pense que + indicative / je ne pense pas que + subjunctive; il semble que; nier que), hypothesis (si + plus-que-parfait → conditionnel passé; the conditionnel of caution), complex sentences (lequel, ce à quoi, participles), concession (bien que, avoir beau) — and the traps that remain. Story: Monday 20 September, evening class; Mme Dubois returns the essays and launches « le défi du bilan B2 ». Culture: the revolt of the canuts of the Croix-Rousse (November 1831, « Vivre en travaillant ou mourir en combattant »). AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-canut', fr: 'canut', pos: 'noun', gender: 'm', article: 'le', plural: 'canuts', ipa: 'ka.ny', en: 'silk weaver of Lyon (nineteenth century)', vi: 'thợ dệt lụa ở Lyon (thế kỷ XIX)',
    ex: { fr: 'Les canuts travaillaient sur les pentes de la Croix-Rousse.', en: 'The silk weavers worked on the slopes of the Croix-Rousse.', vi: 'Những người thợ dệt lụa làm việc trên các sườn đồi Croix-Rousse.' }, note: L('Feminine: une canuse. You met the word in week 38.', 'Giống cái: une canuse. Bạn đã gặp từ này ở tuần 38.') },
  { id: 'v-metier-a-tisser', fr: 'métier à tisser', pos: 'noun', gender: 'm', article: 'le', plural: 'métiers à tisser', ipa: 'me.tje a ti.se', en: 'loom', vi: 'khung cửi',
    ex: { fr: 'Le métier Jacquard a changé le travail des canuts.', en: 'The Jacquard loom changed the silk weavers’ work.', vi: 'Khung cửi Jacquard đã thay đổi công việc của thợ dệt.' }, note: L('un métier = a trade, a job — and here a machine; tisser = to weave.', 'un métier = nghề — và ở đây là một cỗ máy; tisser = dệt.') },
  { id: 'v-revolte', fr: 'révolte', pos: 'noun', gender: 'f', article: 'la', plural: 'révoltes', ipa: 'ʁe.vɔlt', en: 'revolt, uprising', vi: 'cuộc nổi dậy',
    ex: { fr: 'La révolte des canuts a éclaté en 1831.', en: 'The silk weavers’ revolt broke out in 1831.', vi: 'Cuộc nổi dậy của thợ dệt bùng nổ năm 1831.' }, note: L('se révolter = to rise up.', 'se révolter = nổi dậy.') },
  { id: 'v-ouvrier', fr: 'ouvrier', pos: 'noun', gender: 'm', article: 'l’', plural: 'ouvriers', ipa: 'u.vʁi.je', en: 'worker (manual, factory)', vi: 'công nhân',
    ex: { fr: 'Les ouvriers demandaient un salaire minimum.', en: 'The workers were asking for a minimum wage.', vi: 'Công nhân đòi một mức lương tối thiểu.' }, note: L('Feminine ouvrière. Also an adjective: la classe ouvrière.', 'Giống cái ouvrière. Cũng là tính từ: la classe ouvrière (giai cấp công nhân).') },
];

const day = {
  ...meta(48, 1, 'b2', L('The B2 sentence in one picture', 'Câu B2 trong một bức tranh')),
  prerequisites: ['fr-b2-w47-d06'],
  outcomes: [
    { id: 'o-b2-phrase', ...L('Combine modality, hypothesis, complex sentences and concession in one B2 sentence.', 'Kết hợp thức, giả định, câu phức và nhượng bộ trong một câu B2.') },
    { id: 'o-b2-pieges', ...L('Avoid the remaining B2 traps (subjunctive or indicative, si + conditionnel, lequel, avoir beau).', 'Tránh các bẫy B2 còn lại (subjonctif hay trần thuật, si + conditionnel, lequel, avoir beau).') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w48d01-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 6, 60: 8 }, outcomes: ['o-b2-phrase'],
      title: L('New words: the canuts of the Croix-Rousse', 'Từ mới: thợ dệt lụa vùng Croix-Rousse'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w48d01-v-match', 'vocabulary', 'culture', L('Match each word with its meaning.', 'Nối mỗi từ với nghĩa của nó.'),
          [['le canut', L('silk weaver of Lyon', 'thợ dệt lụa ở Lyon')], ['le métier à tisser', L('loom', 'khung cửi')], ['la révolte', L('uprising', 'cuộc nổi dậy')], ['l’ouvrier', L('worker', 'công nhân')], ['le défi', L('challenge', 'thử thách')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
      ],
    },
    {
      id: 'w48d01-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 13, 60: 17 }, outcomes: ['o-b2-phrase', 'o-b2-pieges'],
      title: L('B2 grammar in one table, and its traps', 'Ngữ pháp B2 trong một bảng, và các bẫy của nó'),
      grammarTopic: { id: 'g-b2-milestone', level: 'b2', title: L('B2 summary: modality, hypothesis, complex sentences, concession — weeks 41–47 in one table', 'Tóm tắt B2: thức, giả định, câu phức, nhượng bộ — tuần 41–47 trong một bảng') },
      steps: [
        info('w48d01-g-i1', L('Four families of B2 tools', 'Bốn nhóm công cụ B2'), [
          { t: 'table', head: [L('Family', 'Nhóm'), L('Tools (weeks)', 'Công cụ (tuần)'), L('Example', 'Ví dụ')], rows: [
            [L('how sure am I?', 'tôi chắc chắn đến đâu?'), L('je pense que + indicative · je ne pense pas que / je doute que / il semble que + subjunctive (42) · selon… + conditionnel (43)', 'je pense que + trần thuật · je ne pense pas que / je doute que / il semble que + subjonctif (42) · selon… + conditionnel (43)'), 'Il semble que la révolte ait commencé le 21 novembre.'],
            [L('what if?', 'nếu như?'), L('si + plus-que-parfait → conditionnel passé · j’aurais dû (43)', 'si + plus-que-parfait → conditionnel quá khứ · j’aurais dû (43)'), 'Si on les avait mieux payés, ils ne se seraient pas révoltés.'],
            [L('how do ideas connect?', 'các ý nối với nhau thế nào?'), L('lequel / auquel · ce à quoi · ayant + participle · ce dernier (44)', 'lequel / auquel · ce à quoi · ayant + phân từ · ce dernier (44)'), 'Le métier sur lequel ils travaillaient était énorme.'],
            [L('how do I persuade?', 'tôi thuyết phục thế nào?'), L('il est vrai que… cependant (41) · avoir beau · loin de · on pourrait objecter que… ; or (47)', 'il est vrai que… cependant (41) · avoir beau · loin de · on pourrait objecter que… ; or (47)'), 'Ils avaient beau travailler quinze heures par jour, ils restaient pauvres.']] },
          { t: 'p', text: L('A B2 sentence does several things at once: it says how sure you are, imagines what could have been, links ideas precisely and anticipates the objection.', 'Một câu B2 làm nhiều việc cùng lúc: nói bạn chắc chắn đến đâu, hình dung điều lẽ ra đã có thể xảy ra, nối các ý chính xác và đón trước lời phản bác.') },
          { t: 'mistakes', rows: [
            ['Si on les aurait payés…', 'Si on les avait payés…', L('Never the conditionnel after si (hypothesis).', 'Không bao giờ dùng conditionnel sau si (giả định).')],
            ['Je ne pense pas qu’ils ont raison.', 'Je ne pense pas qu’ils aient raison.', L('Negative opinion → subjunctive.', 'Ý kiến phủ định → subjonctif.')],
            ['Le métier sur que ils travaillaient…', 'Le métier sur lequel ils travaillaient…', L('Preposition + lequel.', 'Giới từ + lequel.')],
            ['Ils avaient beau travailler, mais…', 'Ils avaient beau travailler, ils…', L('No mais after avoir beau.', 'Không có mais sau avoir beau.')]] },
        ]),
        mcq('w48d01-g-e1', 'grammar', 'subjonctif', L('« Je doute que les canuts … contents de leur salaire. »', '« Je doute que les canuts … contents de leur salaire. »'), ['étaient', 'aient été', 'ont été'], 1, L('douter que → subjunctive; past → past subjunctive.', 'douter que → subjonctif; quá khứ → subjonctif quá khứ.')),
        mcq('w48d01-g-e2', 'grammar', 'si-clauses', L('« Si les patrons … le tarif, il n’y aurait pas eu de révolte. » (respecter)', '« Si les patrons … le tarif, il n’y aurait pas eu de révolte. » (respecter)'), ['respectaient', 'auraient respecté', 'avaient respecté'], 2, L('si + plus-que-parfait → conditionnel passé.', 'si + plus-que-parfait → conditionnel quá khứ.')),
        text('w48d01-g-e3', 'grammar', 'relatives', L('One word: « La colline sur ___ vivaient les canuts s’appelle la Croix-Rousse. »', 'Một từ: « La colline sur ___ vivaient les canuts s’appelle la Croix-Rousse. »'), ['laquelle'], L('la colline (f.) → sur laquelle.', 'la colline (giống cái) → sur laquelle.'), { frame: 'La colline sur ___ vivaient les canuts s’appelle la Croix-Rousse.' }),
        mcq('w48d01-g-e4', 'grammar', 'argument', L('« Ils … beau protester, les prix ne montaient pas. »', '« Ils … beau protester, les prix ne montaient pas. »'), ['ont', 'étaient', 'avaient'], 2, L('avoir beau in the imparfait, to match the second clause.', 'avoir beau ở imparfait, hợp với mệnh đề thứ hai.')),
        mcq('w48d01-g-e5', 'grammar', 'conditionnel', L('Not confirmed: « Selon certains historiens, Mourguet … le personnage de Guignol vers 1808. »', 'Chưa được xác nhận: « Selon certains historiens, Mourguet … le personnage de Guignol vers 1808. »'), ['a créé', 'aurait créé', 'avait créé'], 1, L('The conditionnel passé of caution.', 'Conditionnel quá khứ thận trọng.')),
        mcq('w48d01-g-e6', 'grammar', 'participles', L('« … perdu leur travail, beaucoup de canuts ont quitté Lyon. »', '« … perdu leur travail, beaucoup de canuts ont quitté Lyon. »'), ['En', 'Étant', 'Ayant'], 2, L('perdre → avoir → ayant perdu.', 'perdre → avoir → ayant perdu.')),
        mcq('w48d01-g-e7', 'grammar', 'subjonctif', L('« Je pense que leur colère … juste. »', '« Je pense que leur colère … juste. »'), ['soit', 'était', 'ait été'], 1, L('Positive opinion → indicative.', 'Ý kiến khẳng định → trần thuật.')),
      ],
    },
    {
      id: 'w48d01-listen', type: 'listening', skill: 'listening', minutes: { 45: 11, 60: 14 }, outcomes: ['o-b2-phrase'],
      title: L('Listening: « Vivre en travaillant ou mourir en combattant »', 'Nghe: « Sống bằng lao động hoặc chết trong chiến đấu »'),
      steps: [
        { id: 'w48d01-l-d1', kind: 'dialogue', heading: L('Le défi du bilan B2', 'Thử thách tổng kết B2'), context: L('Monday 20 September, evening class, salle 12. Mme Dubois (vous) has returned the essays. Linh, Minh, Mei and Yuki are there.', 'Thứ hai, ngày 20 tháng chín, buổi học tối, phòng 12. Cô Dubois (xưng vous) đã trả bài luận. Linh, Minh, Mei và Yuki có mặt.'), lines: [
          { sp: 'Mme Dubois', fr: 'Vos essais étaient très bons. Linh, votre ouverture m’a émue. Cette semaine, c’est le bilan B2 : chaque jour, un défi, et samedi, votre auto-évaluation.', en: 'Your essays were very good. Linh, your ouverture moved me. This week is the B2 review: a challenge every day, and on Saturday your self-assessment.', vi: 'Bài luận của các em rất tốt. Linh, câu mở rộng của em làm cô xúc động. Tuần này là tổng kết B2: mỗi ngày một thử thách, và thứ bảy là bài tự đánh giá của các em.' },
          { sp: 'Mme Dubois', fr: 'Premier défi : notre quartier. Plusieurs d’entre vous habitent à la Croix-Rousse, la colline des canuts. En novembre 1831, ces ouvriers de la soie se sont révoltés. Sur leur drapeau, on pouvait lire : « Vivre en travaillant ou mourir en combattant ».', en: 'First challenge: our neighbourhood. Several of you live in the Croix-Rousse, the hill of the canuts. In November 1831 these silk workers rose up. On their flag you could read: “Live working or die fighting”.', vi: 'Thử thách đầu tiên: khu phố của chúng ta. Nhiều em đang sống ở Croix-Rousse, ngọn đồi của thợ dệt lụa. Tháng mười một năm 1831, những công nhân ngành lụa này đã nổi dậy. Trên lá cờ của họ có dòng chữ: « Sống bằng lao động hoặc chết trong chiến đấu ».' },
          { sp: 'Minh', fr: 'Pourquoi ils se sont révoltés ?', en: 'Why did they rise up?', vi: 'Vì sao họ nổi dậy ạ?' },
          { sp: 'Mme Dubois', fr: 'Ils avaient beau travailler quinze heures par jour, ils ne gagnaient presque rien. Ils demandaient un tarif minimum pour leur travail, et les fabricants ne l’ont pas respecté. Si on avait écouté les canuts, il n’y aurait peut-être pas eu de révolte.', en: 'However much they worked fifteen hours a day, they earned almost nothing. They were asking for a minimum rate for their work, and the manufacturers did not respect it. If people had listened to the canuts, there might not have been a revolt.', vi: 'Dù làm việc mười lăm tiếng mỗi ngày, họ gần như không kiếm được gì. Họ đòi một mức giá tối thiểu cho công dệt của họ, và các nhà buôn lụa đã không tôn trọng nó. Nếu người ta lắng nghe thợ dệt, có lẽ đã không có cuộc nổi dậy.' },
          { sp: 'Mei', fr: 'Dans ma rue, il y a encore des immeubles avec de très hautes fenêtres. Il paraît que c’était pour les métiers à tisser.', en: 'In my street there are still buildings with very tall windows. Apparently it was for the looms.', vi: 'Ở phố em, vẫn còn những tòa nhà có cửa sổ rất cao. Nghe nói đó là để đặt khung cửi.' },
          { sp: 'Mme Dubois', fr: 'Ce n’est pas une rumeur, Mei, c’est un fait : les métiers Jacquard étaient si hauts qu’il fallait des plafonds de près de quatre mètres et beaucoup de lumière. Voilà votre défi : écrivez une phrase B2 sur les canuts, avec au moins trois outils de l’année.', en: 'It’s not a rumour, Mei, it’s a fact: Jacquard looms were so tall that you needed ceilings of nearly four metres and a lot of light. Here is your challenge: write one B2 sentence about the canuts, with at least three tools from this year.', vi: 'Đó không phải tin đồn, Mei, đó là sự thật: khung cửi Jacquard cao đến mức cần trần nhà gần bốn mét và nhiều ánh sáng. Đây là thử thách của các em: viết một câu B2 về thợ dệt, dùng ít nhất ba công cụ của năm nay.' }],
          glossary: [['se révolter', L('to rise up', 'nổi dậy')], ['le drapeau', L('flag', 'lá cờ')], ['un tarif', L('a fixed rate, a price list', 'mức giá quy định')], ['un fabricant', L('a manufacturer (here: the silk merchants)', 'nhà sản xuất (ở đây: các thương nhân lụa)')], ['le plafond', L('ceiling', 'trần nhà')]] },
        mcq('w48d01-l-q1', 'listening', 'culture', L('When did the canuts first rise up?', 'Thợ dệt lụa nổi dậy lần đầu khi nào?'), ['December 1852', 'July 1789', 'November 1831'], 2, L('« En novembre 1831 ».', '« En novembre 1831 » (tháng mười một năm 1831).'), { optionsVi: ['Tháng mười hai năm 1852', 'Tháng bảy năm 1789', 'Tháng mười một năm 1831'] }),
        mcq('w48d01-l-q2', 'listening', 'culture', L('What did they want?', 'Họ muốn gì?'), ['A minimum rate for their weaving', 'A new king', 'Shorter windows'], 0, L('« un tarif minimum pour leur travail ».', '« un tarif minimum pour leur travail » (mức giá tối thiểu cho công dệt).'), { optionsVi: ['Một mức giá tối thiểu cho công dệt của họ', 'Một vị vua mới', 'Cửa sổ thấp hơn'] }),
        mcq('w48d01-l-q3', 'listening', 'argument', L('« Ils avaient beau travailler quinze heures par jour, ils ne gagnaient presque rien. » — the structure is…', '« Ils avaient beau travailler quinze heures par jour, ils ne gagnaient presque rien. » — cấu trúc là…'), ['a concession (avoir beau)', 'a hypothesis', 'a relative clause'], 0, L('Week 47.', 'Tuần 47.'), { optionsVi: ['một sự nhượng bộ (avoir beau)', 'một giả định', 'một mệnh đề quan hệ'] }),
        mcq('w48d01-l-q4', 'listening', 'critical-reading', L('Mei says « Il paraît que… ». How does Mme Dubois answer?', 'Mei nói « Il paraît que… ». Cô Dubois trả lời thế nào?'), ['It is a fact, not a rumour: the looms needed very high ceilings', 'It is a false rumour', 'She does not know'], 0, L('« Ce n’est pas une rumeur, c’est un fait » (week 46).', '« Ce n’est pas une rumeur, c’est un fait » (tuần 46).'), { optionsVi: ['Đó là sự thật, không phải tin đồn: khung cửi cần trần nhà rất cao', 'Đó là tin đồn sai', 'Cô không biết'] }),
        mcq('w48d01-l-q5', 'listening', 'si-clauses', L('« Si on avait écouté les canuts, il n’y aurait peut-être pas eu de révolte. » — this imagines…', '« Si on avait écouté les canuts, il n’y aurait peut-être pas eu de révolte. » — câu này hình dung…'), ['a different past', 'the future', 'a present habit'], 0, L('si + plus-que-parfait → conditionnel passé (week 43).', 'si + plus-que-parfait → conditionnel quá khứ (tuần 43).'), { optionsVi: ['một quá khứ khác', 'tương lai', 'một thói quen hiện tại'] }),
        dictation('w48d01-l-dict1', 'Vivre en travaillant ou mourir en combattant.', L('Two gérondifs: en travaillant, en combattant.', 'Hai gérondif: en travaillant, en combattant.')),
      ],
    },
    {
      id: 'w48d01-produce', type: 'production', skill: 'writing', minutes: { 45: 8, 60: 12 }, outcomes: ['o-b2-phrase'],
      title: L('Writing: the challenge — one B2 paragraph', 'Viết: thử thách — một đoạn văn B2'),
      steps: [
        { id: 'w48d01-w1', kind: 'write', skill: 'writing',
          prompt: L('Mme Dubois’s challenge, extended: write 50–70 words about the canuts using at least four B2 tools: a subjunctive after doubt or a negative opinion, si + plus-que-parfait → conditionnel passé, a relative with a preposition (sur lequel, dans laquelle…), and avoir beau or loin de.', 'Thử thách của cô Dubois, mở rộng: viết 50–70 từ về thợ dệt lụa, dùng ít nhất bốn công cụ B2: một subjonctif sau sự nghi ngờ hoặc ý kiến phủ định, si + plus-que-parfait → conditionnel quá khứ, một mệnh đề quan hệ có giới từ (sur lequel, dans laquelle…), và avoir beau hoặc loin de.'),
          model: 'Les canuts travaillaient dans des ateliers dans lesquels les métiers à tisser occupaient presque toute la place. Ils avaient beau travailler quinze heures par jour, ils restaient pauvres. Je ne pense pas que leur révolte ait été inutile : si les fabricants avaient respecté le tarif, les ouvriers ne seraient pas descendus dans la rue. Loin d’être oubliés, ils sont aujourd’hui le symbole du quartier.',
          hints: [{ re: "(?<![a-zà-ÿœ])(ne pens[a-zà-ÿ]* pas qu|ne cro[a-zà-ÿ]* pas qu|dout[a-zà-ÿ]* qu|semble qu|possible qu|nie qu|craign)", label: L('A subjunctive trigger.', 'Một yếu tố kích hoạt subjonctif.'), miss: L('Add a doubt or a negative opinion + subjunctive.', 'Thêm sự nghi ngờ hoặc ý kiến phủ định + subjonctif.') },
            { re: "(?<![a-zà-ÿœ])(si |s[’']ils? )[^.;]*(avais|avait|avions|aviez|avaient|étais|était|étions|étiez|étaient)", label: L('si + plus-que-parfait.', 'si + plus-que-parfait.'), miss: L('Imagine another past: si + plus-que-parfait…', 'Hình dung một quá khứ khác: si + plus-que-parfait…') },
            { re: "(?<![a-zà-ÿœ])(lequel|laquelle|lesquels|lesquelles|auquel|auxquels|duquel)", label: L('A relative with a preposition.', 'Quan hệ có giới từ.'), miss: L('Add sur lequel, dans laquelle…', 'Thêm sur lequel, dans laquelle…') },
            { re: "(?<![a-zà-ÿœ])(beau |loin d)", label: L('Concession.', 'Nhượng bộ.'), miss: L('Add avoir beau or loin de.', 'Thêm avoir beau hoặc loin de.') }],
          checklist: [L('Four B2 tools, naturally.', 'Bốn công cụ B2, tự nhiên.'), L('50–70 words.', '50–70 từ.')] },
        { id: 'w48d01-s1', kind: 'speak', skill: 'speaking', optional45: true,
          prompt: L('Say what you would have done in the canuts’ place, with si + plus-que-parfait and a conditionnel passé.', 'Nói bạn sẽ làm gì nếu ở vị trí của thợ dệt, với si + plus-que-parfait và conditionnel quá khứ.'),
          question: 'Et vous, à leur place ?', reference: 'Si j’avais été canut en 1831, je serais descendu dans la rue avec eux, mais j’aurais d’abord essayé de négocier.' },
      ],
    },
    {
      id: 'w48d01-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 7, 60: 9 }, outcomes: ['o-b2-pieges'],
      title: L('Consolidation: the four traps', 'Củng cố: bốn cái bẫy'),
      steps: [
        mcq('w48d01-c1', 'grammar', 'si-clauses', L('Which is correct?', 'Câu nào đúng?'), ['Si j’avais su, je serais venu.', 'Si j’aurais su, je serais venu.', 'Si j’avais su, je venais.'], 0, L('si + plus-que-parfait → conditionnel passé.', 'si + plus-que-parfait → conditionnel quá khứ.')),
        mcq('w48d01-c2', 'grammar', 'subjonctif', L('« Il ne croit pas que nous … raison. »', '« Il ne croit pas que nous … raison. »'), ['avons', 'ayons', 'aurons'], 1, L('Negative opinion → subjunctive.', 'Ý kiến phủ định → subjonctif.')),
        mcq('w48d01-c3', 'grammar', 'relatives', L('« La question à … je pense depuis lundi… »', '« La question à … je pense depuis lundi… »'), ['laquelle', 'lequel', 'que'], 0, L('penser à + la question → à laquelle.', 'penser à + la question → à laquelle.')),
        mcq('w48d01-c4', 'vocabulary', 'culture', L('The canuts’ motto in 1831:', 'Khẩu hiệu của thợ dệt năm 1831:'), ['« Vivre en travaillant ou mourir en combattant »', '« Liberté, Égalité, Fraternité »', '« J’accuse… ! »'], 0, L('Written on their flag in November 1831.', 'Viết trên lá cờ của họ tháng mười một năm 1831.')),
      ],
    },
  ],
};

day.provenance.created = '2026-12-02';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-12-02', by: 'Claude (AI acting as French teacher) + automated QA', notes: "B2 milestone week, integration day 1: the B2 sentence in one table (modality, hypothesis, complex sentences, concession) and its traps. Story: Monday 20 September, Mme Dubois returns the essays and launches « le défi du bilan B2 ». Culture: the canuts' revolt (November 1831, « Vivre en travaillant ou mourir en combattant »), the tarif, the high ceilings of the canut workshops for Jacquard looms. Review (incl. an independent second AI reader with web checks): **the tarif was a minimum price for the canuts' weaving, not for « their silk »** (the silk belonged to the merchants) → fixed in the dialogue, question and Vietnamese (nhà buôn lụa, not chủ xưởng); a hedge on a settled fact (the revolt's victims) replaced by Guignol's creation date; the si-clause hint rejected « S'ils avaient… »; Mme Dubois no longer says almost everyone lives in the Croix-Rousse; duplicate word défi (week 40) removed." };

module.exports = day;
