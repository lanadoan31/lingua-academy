// Week 15 · Day 4 — The imparfait in detail (mangeais, commençais; questions); seasons; then and now; writing “Mon enfance”. AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const season = (id, fr, art, gender, ipa, en, vi, exFr, exEn, exVi, note) =>
  ({ id, fr, pos: 'noun', gender, article: art, plural: fr + 's', ipa, en, vi, ex: { fr: exFr, en: exEn, vi: exVi }, note });

const vocabulary = [
  season('v-ete', 'été', 'l’', 'm', 'e.te', 'summer', 'mùa hè', 'En été, nous allions à la plage.', 'In summer we used to go to the beach.', 'Mùa hè, chúng tôi hay đi biển.', L('en été. Same spelling as the participle of être (week 13): context tells you.', 'en été. Viết giống phân từ của être (tuần 13): ngữ cảnh cho bạn biết.')),
  season('v-hiver', 'hiver', 'l’', 'm', 'i.vɛʁ', 'winter', 'mùa đông', 'En hiver, il faisait froid.', 'In winter it was cold.', 'Mùa đông, trời lạnh.', L('en hiver.', 'en hiver.')),
  { ...season('v-printemps', 'printemps', 'le', 'm', 'pʁɛ̃.tɑ̃', 'spring', 'mùa xuân', 'Au printemps, il y avait des fleurs partout.', 'In spring there were flowers everywhere.', 'Mùa xuân, khắp nơi có hoa.', L('au printemps (the only one with au). Same form in the plural.', 'au printemps (mùa duy nhất dùng au). Số nhiều giữ nguyên.')), plural: 'printemps' },
  season('v-automne', 'automne', 'l’', 'm', 'o.tɔn', 'autumn, fall', 'mùa thu', 'En automne, l’école recommençait.', 'In autumn school started again.', 'Mùa thu, trường học bắt đầu lại.', L('en automne; the m is silent: [o.tɔn].', 'en automne; chữ m câm: [o.tɔn].')),
  { id: 'v-chaque', fr: 'chaque', pos: 'determiner', ipa: 'ʃak', en: 'each, every', vi: 'mỗi',
    ex: { fr: 'Chaque été, nous allions chez ma grand-mère.', en: 'Every summer we went to my grandmother’s.', vi: 'Mỗi mùa hè, chúng tôi đến nhà bà.' }, note: L('Always singular: chaque jour = tous les jours.', 'Luôn ở số ít: chaque jour = tous les jours.') },
  { id: 'v-poupee', fr: 'poupée', pos: 'noun', gender: 'f', article: 'la', plural: 'poupées', ipa: 'pu.pe', en: 'doll', vi: 'búp bê',
    ex: { fr: 'Je jouais à l’infirmière avec mes poupées.', en: 'I played nurses with my dolls.', vi: 'Tôi chơi trò y tá với búp bê.' }, note: L('jouer à + a role or a game: jouer à l’infirmière, jouer au football.', 'jouer à + vai trò hoặc trò chơi: jouer à l’infirmière, jouer au football.') },
  { id: 'v-grandesvacances', fr: 'grandes vacances', pos: 'noun', gender: 'f', article: 'les', plural: 'grandes vacances', ipa: 'gʁɑ̃d va.kɑ̃s', en: 'summer holidays (from school)', vi: 'kỳ nghỉ hè',
    ex: { fr: 'Pendant les grandes vacances, je lisais beaucoup.', en: 'During the summer holidays I read a lot.', vi: 'Trong kỳ nghỉ hè, tôi đọc rất nhiều.' }, note: L('In France, about two months: July and August.', 'Ở Pháp, khoảng hai tháng: tháng bảy và tháng tám.') },
  { id: 'v-college', fr: 'collège', pos: 'noun', gender: 'm', article: 'le', plural: 'collèges', ipa: 'kɔ.lɛʒ', en: 'secondary school (ages 11–15)', vi: 'trường trung học cơ sở',
    ex: { fr: 'Au collège, j’étais timide.', en: 'At secondary school I was shy.', vi: 'Hồi học cấp hai, tôi nhút nhát.' }, note: L('False friend: a “college” (university) is une université or une école supérieure.', 'Từ dễ nhầm: “college” (đại học) là une université hoặc une école supérieure.') },
];

const day = {
  ...meta(15, 4, 'a2', L('My childhood: writing about the past', 'Tuổi thơ của tôi: viết về quá khứ')),
  prerequisites: ['fr-a2-w15-d03'],
  outcomes: [
    { id: 'o-imparfait-detail', ...L('Spell the imparfait correctly (je mangeais, je commençais) and ask questions with it (Tu habitais où ?).', 'Viết đúng chính tả thì imparfait (je mangeais, je commençais) và đặt câu hỏi với nó (Tu habitais où ?).') },
    { id: 'o-write-childhood', ...L('Write a short text about your childhood: places, people, habits, seasons, then and now.', 'Viết một đoạn văn ngắn về tuổi thơ: nơi chốn, con người, thói quen, các mùa, xưa và nay.') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w15d04-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 6, 60: 8 }, outcomes: ['o-write-childhood'],
      title: L('New words: seasons and school years', 'Từ mới: các mùa và những năm đi học'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w15d04-v-match', 'vocabulary', 'childhood', L('Match each word with its meaning.', 'Nối mỗi từ với nghĩa của nó.'),
          [['l’été', L('summer', 'mùa hè')], ['l’hiver', L('winter', 'mùa đông')], ['le printemps', L('spring', 'mùa xuân')],
           ['l’automne', L('autumn', 'mùa thu')], ['chaque', L('each, every', 'mỗi')], ['la poupée', L('the doll', 'búp bê')]],
          L('Review any pair you missed on its flashcard.', 'Hãy xem lại thẻ từ của những cặp bạn nối sai.')),
        mcq('w15d04-v-e1', 'vocabulary', 'childhood', L('Which season takes au?', 'Mùa nào đi với au?'), ['été', 'hiver', 'printemps'], 2, L('au printemps; en été, en automne, en hiver.', 'au printemps; en été, en automne, en hiver.')),
      ],
    },
    {
      id: 'w15d04-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 13, 60: 17 }, outcomes: ['o-imparfait-detail'],
      title: L('Grammar: spelling, questions, then and now', 'Ngữ pháp: chính tả, câu hỏi, xưa và nay'),
      grammarTopic: { id: 'g-imparfait-detail', level: 'a2', title: L('The imparfait: -ger / -cer spelling, questions, avant / maintenant', 'Imparfait: chính tả -ger / -cer, câu hỏi, avant / maintenant') },
      steps: [
        info('w15d04-g-i1', L('Small spelling rules, big confidence', 'Quy tắc chính tả nhỏ, tự tin lớn'), [
          { t: 'objective', text: L('By the end of this lesson you can write a correct paragraph about your childhood and ask others about theirs.', 'Cuối bài, bạn có thể viết một đoạn văn đúng về tuổi thơ và hỏi người khác về tuổi thơ của họ.') },
          { t: 'table', head: [L('Verb', 'Động từ'), L('nous (present)', 'nous (hiện tại)'), L('imparfait', 'imparfait'), L('Why', 'Tại sao')], rows: [
            ['manger', 'nous mangeons', 'je mangeais, ils mangeaient (but nous mangions)', L('g + e before a keeps the soft [ʒ]', 'g + e trước a để giữ âm [ʒ] mềm')],
            ['commencer', 'nous commençons', 'je commençais, il commençait (but vous commenciez)', L('ç before a keeps the [s]', 'ç trước a để giữ âm [s]')],
            ['être', L('(exception)', '(ngoại lệ)'), 'j’étais, nous étions', L('the only irregular stem', 'gốc bất quy tắc duy nhất')]] },
          { t: 'p', text: L('Questions work as usual (week 7): Tu habitais où ? Qu’est-ce que tu faisais le dimanche ? Est-ce que vous aviez un chien ?', 'Câu hỏi vẫn như thường lệ (tuần 7): Tu habitais où ? Qu’est-ce que tu faisais le dimanche ? Est-ce que vous aviez un chien ?') },
          { t: 'p', text: L('Then and now: avant + imparfait, maintenant + present. Avant, j’habitais à Madrid ; maintenant, j’habite à Lyon.', 'Xưa và nay: avant + imparfait, maintenant + hiện tại. Avant, j’habitais à Madrid ; maintenant, j’habite à Lyon.') },
          { t: 'mistakes', rows: [
            ['je mangais', 'je mangeais', L('Keep the e before a.', 'Giữ chữ e trước a.')],
            ['il commencait', 'il commençait', L('ç before a.', 'ç trước a.')],
            ['Au été', 'En été', L('en été, en automne, en hiver; only au printemps.', 'en été, en automne, en hiver; chỉ au printemps.')]] },
        ]),
        text('w15d04-g-e1', 'grammar', 'imparfait', L('Complete with manger: Nous ___ souvent des crêpes. Mes cousins ___ aussi avec nous. (write the two forms separated by “ / ”)', 'Hoàn thành với manger: Nous ___ souvent des crêpes. Mes cousins ___ aussi avec nous. (viết hai dạng, cách nhau bằng “ / ”)'),
          ['mangions / mangeaient', 'mangions/mangeaient'], L('nous mangions (no e before i); ils mangeaient (e before a).', 'nous mangions (không có e trước i); ils mangeaient (có e trước a).')),
        mcq('w15d04-g-e2', 'grammar', 'imparfait', L('Quand j’étais au collège, l’école … à 8 h 30. (commencer)', 'Quand j’étais au collège, l’école … à 8 h 30. (commencer)'), ['commence', 'commençait', 'commençons'], 1, L('A habit in the past: imparfait, with ç before a: commençait.', 'Thói quen trong quá khứ: imparfait, có ç trước a: commençait.')),
        text('w15d04-g-e3', 'grammar', 'imparfait', L('Ask (tu): “Where did you live when you were little?”', 'Hỏi (tu): “Hồi nhỏ bạn sống ở đâu?”'), ['Tu habitais où quand tu étais petit ?', 'Tu habitais où quand tu étais petite ?', 'Quand tu étais petit, tu habitais où ?', 'Quand tu étais petite, tu habitais où ?', 'Où est-ce que tu habitais quand tu étais petit ?', 'Où est-ce que tu habitais quand tu étais petite ?', 'Où habitais-tu quand tu étais petit ?', 'Quand tu étais petit, où habitais-tu ?', 'Où tu habitais quand tu étais petit ?', 'Quand tu étais petit, où tu habitais ?', 'Quand tu étais petit, où est-ce que tu habitais ?', 'Où habitais-tu quand tu étais petite ?', 'Quand tu étais petite, où habitais-tu ?', 'Où tu habitais quand tu étais petite ?', 'Quand tu étais petite, où tu habitais ?', 'Quand tu étais petite, où est-ce que tu habitais ?'], L('Tu habitais où quand tu étais petit(e) ?', 'Tu habitais où quand tu étais petit(e) ?')),
        mcq('w15d04-g-e4', 'grammar', 'then-now', L('Avant, je … beaucoup de sport ; maintenant, je … du yoga.', 'Avant, je … beaucoup de sport ; maintenant, je … du yoga.'), ['fais / faisais', 'faisais / fais', 'faisais / faisais'], 1, L('avant + imparfait; maintenant + present.', 'avant + imparfait; maintenant + hiện tại.')),
        text('w15d04-g-e5', 'grammar', 'childhood', L('Complete: ___ hiver, il neigeait beaucoup.', 'Hoàn thành: ___ hiver, il neigeait beaucoup.'), ['En'], L('en hiver.', 'en hiver.'), { frame: '___ hiver, il neigeait beaucoup.' }),
        order('w15d04-g-e6', 'grammar', 'imparfait', L('Put the words in order: “Every summer, we went to the seaside.”', 'Sắp xếp các từ: “Mỗi mùa hè, chúng tôi đi biển.”'),
          ['Chaque', 'été', 'nous', 'allions', 'à', 'la', 'mer'], L('Chaque été, nous allions à la mer.', 'Chaque été, nous allions à la mer.'), ['mer', 'allions', 'Chaque', 'la', 'nous', 'à', 'été'], { alts: [['Nous', 'allions', 'à', 'la', 'mer', 'chaque', 'été']] }),
      ],
    },
    {
      id: 'w15d04-model', type: 'reading', skill: 'reading', minutes: { 45: 6, 60: 8 }, outcomes: ['o-write-childhood'],
      title: L('Model text: Sofia’s childhood', 'Bài mẫu: tuổi thơ của Sofia'),
      steps: [
        { id: 'w15d04-r-text', kind: 'reading', heading: L('Mon enfance à Madrid', 'Mon enfance à Madrid'), words: 96, origin: 'original',
          paras: [
            'Quand j’étais petite, j’habitais à Madrid avec mes parents et ma sœur Carmen. Notre appartement était petit, mais très lumineux.',
            'Carmen avait {{six ans de plus que moi|a-plus}}, et je voulais tout faire comme elle ! Je jouais à l’infirmière avec mes poupées : déjà ! Chaque été, pendant les grandes vacances, nous allions chez ma grand-mère, {{au bord de la mer|a-bord}}. Il faisait très chaud et nous mangions {{des glaces|a-glaces}} tous les jours.',
            'Au collège, j’étais timide et je ne parlais pas beaucoup. Maintenant, je suis infirmière à Lyon et je parle trois langues !'],
          annotations: {
            'a-plus': { fr: 'six ans de plus que moi', en: 'six years older than me (comparisons: week 18)', vi: 'hơn tôi sáu tuổi (so sánh: tuần 18)', note: L('lumineux = bright, full of light.', 'lumineux = sáng sủa.') },
            'a-bord': { fr: 'au bord de la mer', en: 'by the sea, at the seaside', vi: 'bên bờ biển', note: null },
            'a-glaces': { fr: 'une glace', en: 'an ice cream (also: a mirror)', vi: 'kem (cũng có nghĩa: gương)', note: null } } },
        mcq('w15d04-r-q1', 'reading', 'imparfait', L('What did Sofia play as a child?', 'Hồi nhỏ Sofia chơi trò gì?'), ['Nurses, with her dolls', 'Football', 'Teachers'], 0, L('Je jouais à l’infirmière avec mes poupées.', 'Je jouais à l’infirmière avec mes poupées.'), { optionsVi: ['Trò y tá, với búp bê', 'Bóng đá', 'Trò cô giáo'] }),
        mcq('w15d04-r-q2', 'reading', 'imparfait', L('Where did the family go every summer?', 'Mỗi mùa hè gia đình đi đâu?'), ['To the mountains', 'To Lyon', 'To the grandmother’s, by the sea'], 2, L('chez ma grand-mère, au bord de la mer.', 'chez ma grand-mère, au bord de la mer.'), { optionsVi: ['Lên núi', 'Đến Lyon', 'Đến nhà bà, gần biển'] }),
        mcq('w15d04-r-q3', 'reading', 'then-now', L('What has changed since secondary school?', 'Điều gì đã thay đổi từ hồi cấp hai?'), ['She was shy and quiet; now she speaks three languages', 'She was a nurse; now she is a student', 'Nothing'], 0, L('Au collège, j’étais timide… Maintenant… je parle trois langues.', 'Au collège, j’étais timide… Maintenant… je parle trois langues.'), { optionsVi: ['Cô ấy từng nhút nhát và ít nói; bây giờ nói được ba thứ tiếng', 'Cô ấy từng là y tá; bây giờ là sinh viên', 'Không có gì'] }),
      ],
    },
    {
      id: 'w15d04-write', type: 'production', skill: 'writing', minutes: { 45: 14, 60: 18 }, outcomes: ['o-write-childhood'],
      title: L('Writing: my childhood', 'Viết: tuổi thơ của tôi'),
      steps: [
        info('w15d04-w-plan', L('Plan your text', 'Lên dàn ý cho bài viết'), [
          { t: 'table', head: [L('Part', 'Phần'), L('Useful French', 'Tiếng Pháp hữu ích')], rows: [
            [L('Where and with whom', 'Ở đâu và với ai'), 'Quand j’étais petit(e), j’habitais à… avec…'],
            [L('The place', 'Nơi chốn'), 'C’était… Il y avait… Ça sentait…'],
            [L('A person', 'Một người'), 'Ma grand-mère était… Elle avait…'],
            [L('Habits and seasons', 'Thói quen và các mùa'), 'Le dimanche… Chaque été… En hiver…'],
            [L('School', 'Trường học'), 'À l’école primaire / Au collège, j’étais… j’aimais…'],
            [L('Then and now', 'Xưa và nay'), 'Avant, je… ; maintenant, je…']] },
        ]),
        { id: 'w15d04-w1', kind: 'write', skill: 'writing',
          prompt: L('Write about your childhood (70–90 words): where you lived, a person who was important, your habits (one season), school, and one difference between then and now. Use the imparfait, and the present for “now”.', 'Viết về tuổi thơ của bạn (70–90 từ): bạn sống ở đâu, một người quan trọng, thói quen của bạn (một mùa), trường học, và một điều khác biệt giữa xưa và nay. Dùng imparfait, và thì hiện tại cho “bây giờ”.'),
          model: 'Quand j’étais petit, j’habitais à Hué avec mes parents et ma petite sœur Hoa. Notre maison était près de la rivière. Mon grand-père était très drôle : il racontait des histoires de fantômes ! Chaque été, nous allions à la plage, et le soir, nous mangions des fruits devant la maison. À l’école primaire, j’adorais le dessin, mais je n’aimais pas les maths. Avant, je jouais au football tous les jours ; maintenant, je préfère la musique.',
          hints: [{ re: '(?<![a-zà-ÿœ])(j[’\']?étais|c[’\']était|il y avait)(?![a-zà-ÿœ])', label: L('A description in the past.', 'Đã có miêu tả quá khứ.'), miss: L('Start with Quand j’étais petit(e)…', 'Bắt đầu bằng Quand j’étais petit(e)…') },
            { re: '(?<![a-zà-ÿœ])(chaque|en été|en hiver|en automne|au printemps|le dimanche|le samedi|tous les)(?![a-zà-ÿœ])', label: L('A habit word.', 'Đã có từ chỉ thói quen.'), miss: L('Add a habit: chaque été, le dimanche…', 'Thêm một thói quen: chaque été, le dimanche…') },
            { re: '(?<![a-zà-ÿœ])maintenant(?![a-zà-ÿœ])', label: L('Then and now.', 'Đã có xưa và nay.'), miss: L('Compare: Avant, je… ; maintenant, je…', 'So sánh: Avant, je… ; maintenant, je…') }],
          checklist: [L('imparfait for the past (-ais, -ait, -ions, -iez, -aient); present after maintenant.', 'imparfait cho quá khứ (-ais, -ait, -ions, -iez, -aient); hiện tại sau maintenant.'), L('je mangeais, je commençais (spelling).', 'je mangeais, je commençais (chính tả).'), L('70 to 90 words.', 'Từ 70 đến 90 từ.')] },
      ],
    },
    {
      id: 'w15d04-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 6, 60: 9 }, outcomes: ['o-imparfait-detail'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        match('w15d04-c1', 'vocabulary', 'childhood', L('Match each season with its preposition.', 'Nối mỗi mùa với giới từ của nó.'),
          [['été', L('en été', 'en été')], ['hiver', L('en hiver', 'en hiver')], ['automne', L('en automne', 'en automne')], ['printemps', L('au printemps', 'au printemps')]],
          L('Only printemps takes au.', 'Chỉ printemps đi với au.')),
        text('w15d04-c2', 'grammar', 'imparfait', L('Complete with commencer: Les cours ___ à 8 h.', 'Hoàn thành với commencer: Les cours ___ à 8 h.'), ['commençaient'], L('ç before a: commençaient.', 'ç trước a: commençaient.'), { frame: 'Les cours ___ à 8 h.' }),
        text('w15d04-c4', 'grammar', 'imparfait', L('Translate: “In winter it was cold.”', 'Dịch: “Mùa đông trời lạnh.”'), ['En hiver, il faisait froid.', 'Il faisait froid en hiver.'], L('en hiver + il faisait froid.', 'en hiver + il faisait froid.')),
        mcq('w15d04-c3', 'grammar', 'then-now', L('Avant, elle habitait à Madrid ; maintenant, elle … à Lyon.', 'Avant, elle habitait à Madrid ; maintenant, elle … à Lyon.'), ['habitait', 'habite', 'a habité'], 1, L('maintenant + present.', 'maintenant + hiện tại.')),
      ],
    },
  ],
};

day.provenance.created = '2026-11-30';

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-11-30', by: 'Claude (AI acting as French teacher) + automated QA', notes: "Two non-word distractors (commencait, commenceait) replaced; the item now has a past context. The plural of printemps was generated as “printempss”; fixed. Three untaught words annotated in the model. One exercise added (14 → 15). Checked: je mangeais / nous mangions, je commençais / vous commenciez, en été / en automne / en hiver / au printemps, collège as a false friend, French summer holidays." };

require('./_culture')(day);
module.exports = day;
