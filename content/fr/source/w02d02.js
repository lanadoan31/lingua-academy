// Week 2 · Day 2 — Nationalities and countries (listening). AI-authored; not reviewed by a qualified teacher.
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');

const vocabulary = [
  { id: 'v-francais', fr: 'français / française', pos: 'adjective', ipa: 'fʁɑ̃.sɛ / fʁɑ̃.sɛz', en: 'French', vi: 'người Pháp; (thuộc) Pháp',
    ex: { fr: 'Claire est française.', en: 'Claire is French.', vi: 'Claire là người Pháp.' },
    note: L('The language is le français. Adjectives of nationality take no capital letter.', 'Tiếng Pháp là le français. Tính từ chỉ quốc tịch không viết hoa.') },
  { id: 'v-vietnamien', fr: 'vietnamien / vietnamienne', pos: 'adjective', ipa: 'vjɛt.na.mjɛ̃ / vjɛt.na.mjɛn', en: 'Vietnamese', vi: 'người Việt; (thuộc) Việt Nam',
    ex: { fr: 'Linh est vietnamienne.', en: 'Linh is Vietnamese.', vi: 'Linh là người Việt Nam.' },
    note: L('Feminine: -ienne, with a clear [n] and no nasal vowel.', 'Giống cái: -ienne, có âm [n] rõ và không còn nguyên âm mũi.') },
  { id: 'v-anglais', fr: 'anglais / anglaise', pos: 'adjective', ipa: 'ɑ̃.ɡlɛ / ɑ̃.ɡlɛz', en: 'English', vi: 'người Anh; (thuộc) Anh',
    ex: { fr: 'Je parle anglais.', en: 'I speak English.', vi: 'Tôi nói tiếng Anh.' }, note: null },
  { id: 'v-americain', fr: 'américain / américaine', pos: 'adjective', ipa: 'a.me.ʁi.kɛ̃ / a.me.ʁi.kɛn', en: 'American', vi: 'người Mỹ; (thuộc) Mỹ',
    ex: { fr: 'John est américain.', en: 'John is American.', vi: 'John là người Mỹ.' }, note: null },
  { id: 'v-chinois', fr: 'chinois / chinoise', pos: 'adjective', ipa: 'ʃi.nwa / ʃi.nwaz', en: 'Chinese', vi: 'người Trung Quốc; (thuộc) Trung Quốc',
    ex: { fr: 'Mei est chinoise.', en: 'Mei is Chinese.', vi: 'Mei là người Trung Quốc.' }, note: null },
  { id: 'v-espagnol', fr: 'espagnol / espagnole', pos: 'adjective', ipa: 'ɛs.pa.ɲɔl', en: 'Spanish', vi: 'người Tây Ban Nha; (thuộc) Tây Ban Nha',
    ex: { fr: 'Sofia est espagnole.', en: 'Sofia is Spanish.', vi: 'Sofia là người Tây Ban Nha.' },
    note: L('Masculine and feminine sound the same: [ɛs.pa.ɲɔl].', 'Giống đực và giống cái đọc giống nhau: [ɛs.pa.ɲɔl].') },
  { id: 'v-france', fr: 'France', pos: 'proper noun', gender: 'f', article: 'la', ipa: 'fʁɑ̃s', en: 'France', vi: 'nước Pháp',
    ex: { fr: 'J’habite en France.', en: 'I live in France.', vi: 'Tôi sống ở Pháp.' }, note: L('Country names take an article: la France.', 'Tên nước có mạo từ: la France.') },
  { id: 'v-vietnam', fr: 'Vietnam', pos: 'proper noun', gender: 'm', article: 'le', ipa: 'vjɛt.nam', en: 'Vietnam', vi: 'Việt Nam',
    ex: { fr: 'Ma famille habite au Vietnam.', en: 'My family lives in Vietnam.', vi: 'Gia đình tôi sống ở Việt Nam.' }, note: L('Also written Viêt Nam.', 'Cũng được viết là Viêt Nam.') },
  { id: 'v-nationalite', fr: 'nationalité', pos: 'noun', gender: 'f', article: 'la', plural: 'nationalités', ipa: 'na.sjɔ.na.li.te', en: 'nationality', vi: 'quốc tịch',
    ex: { fr: 'Tu es de quelle nationalité ?', en: 'What nationality are you?', vi: 'Bạn mang quốc tịch nào?' }, note: L('-tion and -té nouns are usually feminine.', 'Danh từ đuôi -tion và -té thường là giống cái.') },
  { id: 'v-jeparle', fr: 'je parle…', pos: 'expression', ipa: 'ʒə paʁl', en: 'I speak…', vi: 'tôi nói (tiếng)…',
    ex: { fr: 'Je parle vietnamien et un peu français.', en: 'I speak Vietnamese and a little French.', vi: 'Tôi nói tiếng Việt và một chút tiếng Pháp.' },
    note: L('Languages are masculine and lowercase: le vietnamien. After parler, the article is usually left out: je parle anglais (je parle l’anglais is also correct).', 'Tên ngôn ngữ là giống đực và viết thường: le vietnamien. Sau parler thường bỏ mạo từ: je parle anglais (je parle l’anglais cũng đúng).') },
];

const day = {
  ...meta(2, 2, 'a1', L('Nationalities and countries', 'Quốc tịch và quốc gia')),
  prerequisites: ['fr-a1-w02-d01'],
  outcomes: [
    { id: 'o-nat', ...L('Say your nationality and other people’s, with the right masculine or feminine form.', 'Nói quốc tịch của bạn và của người khác, đúng dạng giống đực hoặc giống cái.') },
    { id: 'o-country', ...L('Say which country you live in with en, au or aux.', 'Nói bạn sống ở nước nào với en, au hoặc aux.') },
    { id: 'o-hearfem', ...L('Hear the difference between masculine and feminine forms.', 'Nghe ra sự khác nhau giữa dạng giống đực và giống cái.') },
  ],
  vocabulary,
  activities: [
    {
      id: 'w02d02-vocab', type: 'vocab', skill: 'vocabulary', minutes: { 45: 6, 60: 8 }, outcomes: ['o-nat'],
      title: L('New words: nationalities and languages', 'Từ mới: quốc tịch và ngôn ngữ'),
      words: vocabulary.map(v => v.id),
      steps: [
        match('w02d02-v-match', 'vocabulary', 'nationalities', L('Match each nationality with its meaning.', 'Nối mỗi quốc tịch với nghĩa của nó.'),
          [['chinois', L('Chinese', 'người Trung Quốc')], ['anglaise', L('English (woman)', 'người Anh (nữ)')], ['vietnamien', L('Vietnamese (man)', 'người Việt (nam)')],
           ['américaine', L('American (woman)', 'người Mỹ (nữ)')], ['espagnol', L('Spanish', 'người Tây Ban Nha')], ['française', L('French (woman)', 'người Pháp (nữ)')]],
          L('An -e at the end usually shows the feminine form.', 'Chữ -e ở cuối thường cho biết dạng giống cái.')),
      ],
    },
    {
      id: 'w02d02-grammar', type: 'grammar', skill: 'grammar', minutes: { 45: 12, 60: 15 }, outcomes: ['o-nat', 'o-country'],
      title: L('Grammar: nationality adjectives and countries', 'Ngữ pháp: tính từ quốc tịch và tên nước'),
      grammarTopic: { id: 'g-nationality-countries', level: 'a1', title: L('Nationality adjectives; en / au / aux + country', 'Tính từ quốc tịch; en / au / aux + tên nước') },
      steps: [
        info('w02d02-g-i1', L('Masculine and feminine nationalities', 'Quốc tịch giống đực và giống cái'), [
          { t: 'objective', text: L('By the end of this lesson you can say Je suis vietnamien / vietnamienne and J’habite en France.', 'Cuối bài, bạn có thể nói Je suis vietnamien / vietnamienne và J’habite en France.') },
          { t: 'p', text: L('A nationality adjective agrees with the person: a woman takes the feminine form. Often you just add -e, but the sound may change.', 'Tính từ quốc tịch hòa hợp với người được nói đến: phụ nữ dùng dạng giống cái. Thường chỉ cần thêm -e, nhưng âm có thể thay đổi.') },
          { t: 'table', head: [L('Pattern', 'Mẫu'), L('Masculine → feminine', 'Giống đực → giống cái'), L('What you hear', 'Âm nghe được')], rows: [
            [L('-s → -se', '-s → -se'), 'français → française', L('a [z] appears: [fʁɑ̃sɛ] → [fʁɑ̃sɛz]', 'xuất hiện âm [z]: [fʁɑ̃sɛ] → [fʁɑ̃sɛz]')],
            [L('-ien → -ienne', '-ien → -ienne'), 'vietnamien → vietnamienne', L('nasal [ɛ̃] → [ɛn]', 'âm mũi [ɛ̃] → [ɛn]')],
            [L('-ain → -aine', '-ain → -aine'), 'américain → américaine', L('nasal [ɛ̃] → [ɛn]', 'âm mũi [ɛ̃] → [ɛn]')],
            [L('-ol → -ole', '-ol → -ole'), 'espagnol → espagnole', L('no change in sound', 'âm không đổi')],
            [L('-e → -e', '-e → -e'), 'belge → belge', L('same form', 'giống hệt')]] },
          { t: 'tip', text: L('No capital letter for the adjective: je suis français. A capital is used only for the noun “a French person”: un Français.', 'Tính từ không viết hoa: je suis français. Chỉ viết hoa khi là danh từ “một người Pháp”: un Français.') },
        ]),
        info('w02d02-g-i2', L('In or to a country: en, au, aux', 'Ở hoặc đến một nước: en, au, aux'), [
          { t: 'p', text: L('Countries have a gender. Most countries ending in -e are feminine; the others are masculine. The preposition depends on it.', 'Tên nước có giống. Phần lớn nước có đuôi -e là giống cái; còn lại là giống đực. Giới từ phụ thuộc vào giống.') },
          { t: 'patterns', rows: [
            ['en France, en Chine, en Espagne', L('feminine country (and any singular country starting with a vowel)', 'nước giống cái (và mọi nước số ít bắt đầu bằng nguyên âm)'), L('in France, China, Spain', 'ở Pháp, Trung Quốc, Tây Ban Nha')],
            ['au Vietnam, au Japon, au Canada', L('masculine country', 'nước giống đực'), L('in Vietnam, Japan, Canada', 'ở Việt Nam, Nhật Bản, Canada')],
            ['aux États-Unis', L('plural country', 'tên nước số nhiều'), L('in the United States', 'ở Mỹ')],
            ['à Paris, à Hanoï', L('a city', 'thành phố'), L('in Paris, in Hanoi', 'ở Paris, ở Hà Nội')]] },
          { t: 'tip', text: L('Exceptions to the -e rule: le Mexique, le Cambodge. You will meet more later; learn each country with its article.', 'Ngoại lệ của quy tắc -e: le Mexique, le Cambodge. Bạn sẽ gặp thêm sau; hãy học mỗi tên nước kèm mạo từ.') },
          { t: 'mistakes', rows: [
            ['Je suis Française.', 'Je suis française.', L('No capital on the adjective.', 'Tính từ không viết hoa.')],
            ['Elle est vietnamien.', 'Elle est vietnamienne.', L('A woman: feminine form.', 'Người nữ: dạng giống cái.')],
            ['J’habite à France.', 'J’habite en France.', L('à is for cities; en for feminine countries.', 'à dùng cho thành phố; en cho nước giống cái.')],
            ['J’habite en Vietnam.', 'J’habite au Vietnam.', L('Le Vietnam is masculine: au.', 'Le Vietnam là giống đực: au.')]] },
        ]),
        mcq('w02d02-g-e1', 'grammar', 'nationalities', L('Linh is a woman from Vietnam. Linh est…', 'Linh là phụ nữ Việt Nam. Linh est…'), ['vietnamien', 'Vietnamienne', 'vietnamienne'], 2, L('Feminine, and no capital: vietnamienne.', 'Giống cái, không viết hoa: vietnamienne.')),
        text('w02d02-g-e2', 'grammar', 'nationalities', L('Feminine form: Paul est français. Claire est ___.', 'Dạng giống cái: Paul est français. Claire est ___.'), ['française'], L('français → française.', 'français → française.'), { frame: 'Claire est ___.' }),
        text('w02d02-g-e3', 'grammar', 'nationalities', L('Feminine form: Tom est américain. Kate est ___.', 'Dạng giống cái: Tom est américain. Kate est ___.'), ['américaine'], L('américain → américaine.', 'américain → américaine.'), { frame: 'Kate est ___.' }),
        mcq('w02d02-g-e4', 'grammar', 'countries', L('J’habite … France.', 'J’habite … France.'), ['à', 'en', 'au'], 1, L('La France is feminine: en France.', 'La France là giống cái: en France.')),
        mcq('w02d02-g-e5', 'grammar', 'countries', L('Mes parents habitent … Vietnam.', 'Mes parents habitent … Vietnam.'), ['au', 'en', 'à'], 0, L('Le Vietnam is masculine: au Vietnam.', 'Le Vietnam là giống đực: au Vietnam.')),
        mcq('w02d02-g-e6', 'grammar', 'countries', L('John habite … États-Unis.', 'John habite … États-Unis.'), ['en', 'au', 'aux'], 2, L('Plural country: aux États-Unis.', 'Tên nước số nhiều: aux États-Unis.')),
        text('w02d02-g-e7', 'grammar', 'countries', L('Translate: “I live in Lyon, in France.”', 'Dịch: “Tôi sống ở Lyon, ở Pháp.”'), ['J’habite à Lyon, en France.'], L('à + city, en + feminine country.', 'à + thành phố, en + nước giống cái.')),
        text('w02d02-g-e8', 'grammar', 'languages', L('Translate: “I speak French.”', 'Dịch: “Tôi nói tiếng Pháp.”'), ['Je parle français.', 'Je parle le français.'], L('After parler the article is usually left out, and there is no capital: je parle français. (Je parle le français is also correct.)', 'Sau parler thường bỏ mạo từ, và không viết hoa: je parle français. (Je parle le français cũng đúng.)')),
      ],
    },
    {
      id: 'w02d02-listen', type: 'listening', skill: 'listening', minutes: { 45: 17, 60: 22 }, outcomes: ['o-hearfem', 'o-nat', 'o-country'],
      title: L('Listening: at an international student party', 'Nghe: ở bữa tiệc sinh viên quốc tế'),
      steps: [
        info('w02d02-l-i1', L('Listening for masculine and feminine', 'Nghe phân biệt giống đực và giống cái'), [
          { t: 'p', text: L('In speech you often can’t see the -e, but you can hear it: a final consonant appears in the feminine. français [fʁɑ̃sɛ] / française [fʁɑ̃sɛz]; chinois [ʃinwa] / chinoise [ʃinwaz].', 'Khi nghe, bạn không thấy chữ -e, nhưng có thể nghe ra: một phụ âm cuối xuất hiện ở dạng giống cái. français [fʁɑ̃sɛ] / française [fʁɑ̃sɛz]; chinois [ʃinwa] / chinoise [ʃinwaz].') },
          { t: 'say', items: [['français', 'fʁɑ̃.sɛ'], ['française', 'fʁɑ̃.sɛz'], ['vietnamien', 'vjɛt.na.mjɛ̃'], ['vietnamienne', 'vjɛt.na.mjɛn'], ['américain', 'a.me.ʁi.kɛ̃'], ['américaine', 'a.me.ʁi.kɛn']] },
        ]),
        mcq('w02d02-l-f1', 'listening', 'nationalities', L('Listen. Masculine or feminine?', 'Nghe. Giống đực hay giống cái?'), ['masculine: français', 'feminine: française'], 1, L('You heard the final [z]: française.', 'Bạn nghe âm [z] cuối: française.'), { audio: 'française', optionsVi: ['giống đực: français', 'giống cái: française'] }),
        mcq('w02d02-l-f2', 'listening', 'nationalities', L('Listen. Masculine or feminine?', 'Nghe. Giống đực hay giống cái?'), ['masculine: vietnamien', 'feminine: vietnamienne'], 0, L('You heard the nasal ending [ɛ̃]: vietnamien.', 'Bạn nghe âm mũi cuối [ɛ̃]: vietnamien.'), { audio: 'vietnamien', optionsVi: ['giống đực: vietnamien', 'giống cái: vietnamienne'] }),
        mcq('w02d02-l-f3', 'listening', 'nationalities', L('Listen. Masculine or feminine?', 'Nghe. Giống đực hay giống cái?'), ['masculine: chinois', 'feminine: chinoise'], 1, L('You heard [ʃinwaz] with [z]: chinoise.', 'Bạn nghe [ʃinwaz] có âm [z]: chinoise.'), { audio: 'chinoise', optionsVi: ['giống đực: chinois', 'giống cái: chinoise'] }),
        mcq('w02d02-l-f4', 'listening', 'nationalities', L('Listen. Masculine or feminine?', 'Nghe. Giống đực hay giống cái?'), ['masculine: américain', 'feminine: américaine'], 0, L('You heard the nasal [ɛ̃]: américain.', 'Bạn nghe âm mũi [ɛ̃]: américain.'), { audio: 'américain', optionsVi: ['giống đực: américain', 'giống cái: américaine'] }),
        { id: 'w02d02-l-d1', kind: 'dialogue', heading: L('Dialogue 1 — Getting to know each other', 'Hội thoại 1 — Làm quen'), context: L('Students meet at a party.', 'Các sinh viên gặp nhau ở bữa tiệc.'), lines: [
          { sp: 'Hugo', fr: 'Salut ! Tu es de quelle nationalité ?', en: 'Hi! What nationality are you?', vi: 'Chào! Bạn quốc tịch gì?' },
          { sp: 'Mei', fr: 'Je suis chinoise, de Shanghai. Et toi ?', en: 'I’m Chinese, from Shanghai. And you?', vi: 'Mình là người Trung Quốc, đến từ Thượng Hải. Còn bạn?' },
          { sp: 'Hugo', fr: 'Moi, je suis français. Et voici Minh, il est vietnamien.', en: 'I’m French. And this is Minh, he’s Vietnamese.', vi: 'Mình là người Pháp. Còn đây là Minh, cậu ấy là người Việt.' },
          { sp: 'Minh', fr: 'Salut, Mei ! Tu parles français ?', en: 'Hi, Mei! Do you speak French?', vi: 'Chào Mei! Bạn nói được tiếng Pháp không?' },
          { sp: 'Mei', fr: 'Un peu. Je parle chinois et anglais.', en: 'A little. I speak Chinese and English.', vi: 'Một chút. Mình nói tiếng Trung và tiếng Anh.' }],
          glossary: [['un peu', L('a little', 'một chút')]] },
        mcq('w02d02-l-q1', 'listening', 'nationalities', L('What nationality is Mei?', 'Mei quốc tịch gì?'), ['Vietnamese', 'Chinese', 'French'], 1, L('Je suis chinoise.', 'Je suis chinoise.'), { optionsVi: ['Việt Nam', 'Trung Quốc', 'Pháp'] }),
        mcq('w02d02-l-q2', 'listening', 'languages', L('Which languages does Mei speak well?', 'Mei nói giỏi những thứ tiếng nào?'), ['Chinese and English', 'French and English', 'Chinese and Vietnamese'], 0,
          L('Je parle chinois et anglais — and French only un peu.', 'Je parle chinois et anglais — còn tiếng Pháp thì chỉ un peu.'), { optionsVi: ['Tiếng Trung và tiếng Anh', 'Tiếng Pháp và tiếng Anh', 'Tiếng Trung và tiếng Việt'] }),
        { id: 'w02d02-l-d2', kind: 'dialogue', heading: L('Dialogue 2 — Where do your families live?', 'Hội thoại 2 — Gia đình các bạn sống ở đâu?'), context: L('Two students talk about home.', 'Hai sinh viên nói về quê nhà.'), lines: [
          { sp: 'Sofia', fr: 'Ta famille habite en Espagne, John ?', en: 'Does your family live in Spain, John?', vi: 'Gia đình John sống ở Tây Ban Nha à?' },
          { sp: 'John', fr: 'Non, je suis américain ! Ma famille habite aux États-Unis, à Boston.', en: 'No, I’m American! My family lives in the United States, in Boston.', vi: 'Không, mình là người Mỹ! Gia đình mình sống ở Mỹ, ở Boston.' },
          { sp: 'Sofia', fr: 'Ah, pardon ! Moi, je suis espagnole. Ma famille habite à Madrid.', en: 'Oh, sorry! I’m Spanish. My family lives in Madrid.', vi: 'À, xin lỗi! Mình là người Tây Ban Nha. Gia đình mình sống ở Madrid.' },
          { sp: 'John', fr: 'Et Minh ? Sa famille habite au Vietnam ?', en: 'And Minh? Does his family live in Vietnam?', vi: 'Còn Minh? Gia đình cậu ấy sống ở Việt Nam à?' },
          { sp: 'Sofia', fr: 'Oui, à Hué.', en: 'Yes, in Hue.', vi: 'Đúng, ở Huế.' }],
          glossary: [['ta / ma / sa famille', L('your / my / his or her family', 'gia đình bạn / của tôi / của anh ấy hoặc cô ấy')]] },
        mcq('w02d02-l-q3', 'listening', 'countries', L('Where does John’s family live?', 'Gia đình John sống ở đâu?'), ['In Spain', 'In the United States', 'In France'], 1,
          L('aux États-Unis, à Boston.', 'aux États-Unis, à Boston.'), { optionsVi: ['Ở Tây Ban Nha', 'Ở Mỹ', 'Ở Pháp'] }),
        mcq('w02d02-l-q4', 'listening', 'countries', L('Which preposition is used before Vietnam?', 'Giới từ nào đứng trước Vietnam?'), ['en', 'à', 'au'], 2, L('au Vietnam — masculine country.', 'au Vietnam — nước giống đực.')),
        dictation('w02d02-l-dict1', 'Je suis vietnamienne.', L('Feminine: -ienne with a double n, and no capital letter.', 'Giống cái: -ienne với hai chữ n, và không viết hoa.')),
        dictation('w02d02-l-dict2', 'J’habite en France.', L('en before a feminine country; France takes a capital.', 'en trước nước giống cái; France viết hoa.')),
      ],
    },
    {
      id: 'w02d02-produce', type: 'production', skill: 'speaking', minutes: { 45: 5, 60: 8 }, outcomes: ['o-nat', 'o-country'],
      title: L('Speaking and writing: your nationality', 'Nói và viết: quốc tịch của bạn'),
      steps: [
        { id: 'w02d02-s1', kind: 'speak', skill: 'speaking',
          prompt: L('Answer: say your nationality, where your family lives and which languages you speak.', 'Trả lời: nói quốc tịch, nơi gia đình bạn sống và những thứ tiếng bạn nói.'),
          question: 'Tu es de quelle nationalité ?', reference: 'Je suis vietnamienne. Ma famille habite au Vietnam, à Hanoï. Je parle vietnamien, anglais et un peu français.' },
        { id: 'w02d02-w1', kind: 'write', skill: 'writing', optional45: true,
          prompt: L('Write 2 sentences about a friend: their nationality and the languages they speak.', 'Viết 2 câu về một người bạn: quốc tịch và những thứ tiếng họ nói.'),
          model: 'Sofia est espagnole. Elle parle espagnol, anglais et français.',
          hints: [
            { re: '(français|française|vietnamien|vietnamienne|anglais|anglaise|américain|américaine|chinois|chinoise|espagnol|espagnole|[a-z]+(ien|ienne|ais|aise|ain|aine))', label: L('Nationality found.', 'Đã có quốc tịch.'), miss: L('Give a nationality.', 'Nêu quốc tịch.') },
            { re: '\\bparle', label: L('parler found.', 'Đã có parler.'), miss: L('Say which languages: elle/il parle…', 'Nói những thứ tiếng: elle/il parle…') }],
          checklist: [L('Feminine form for a woman.', 'Dạng giống cái cho người nữ.'), L('No capital on nationality adjectives or languages.', 'Không viết hoa tính từ quốc tịch và tên ngôn ngữ.')] },
      ],
    },
    {
      id: 'w02d02-consolidate', type: 'consolidation', skill: 'review', minutes: { 45: 5, 60: 7 }, outcomes: ['o-nat', 'o-country'],
      title: L('Consolidation and review', 'Củng cố và ôn tập'),
      steps: [
        mcq('w02d02-c1', 'grammar', 'nationalities', L('Which sentence is correct?', 'Câu nào đúng?'), ['Sofia est Espagnole.', 'Sofia est espagnole.', 'Sofia est espagnol.'], 1, L('Feminine, lowercase: espagnole.', 'Giống cái, viết thường: espagnole.')),
        text('w02d02-c2', 'grammar', 'countries', L('Complete: Ma famille habite ___ Vietnam.', 'Hoàn thành: Ma famille habite ___ Vietnam.'), ['au'], L('au + masculine country.', 'au + nước giống đực.'), { frame: 'Ma famille habite ___ Vietnam.' }),
        mcq('w02d02-c3', 'grammar', 'age', L('Review from day 1: Elle … dix-sept ans.', 'Ôn ngày 1: Elle … dix-sept ans.'), ['est', 'a', 'ont'], 1, L('Age: avoir. elle a.', 'Tuổi: avoir. elle a.')),
      ],
    },
  ],
};

// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: '2026-11-29', by: 'Claude (AI acting as French teacher) + automated QA', notes: 'Country names as proper nouns (flashcards showed “les —” as a plural); removed a passé composé example; review question no longer uses a number above 20.' };

require('./_culture')(day);
module.exports = day;
