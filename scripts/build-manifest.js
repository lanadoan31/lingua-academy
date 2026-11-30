// Generates content/fr/curriculum.json — the 52-week manifest (outline only, not lesson content).
const fs = require('fs');
const path = require('path');

const W = [
  // week, en title, vi title, en focus, vi focus, tag
  [1, 'First contact with French', 'Làm quen với tiếng Pháp', 'Alphabet, essential sounds, greetings, introductions; je, tu, vous, être, s’appeler', 'Bảng chữ cái, âm cơ bản, chào hỏi, giới thiệu; je, tu, vous, être, s’appeler'],
  [2, 'Personal identity', 'Danh tính cá nhân', 'Subject pronouns, être, avoir, nationality, age, professions', 'Đại từ nhân xưng, être, avoir, quốc tịch, tuổi, nghề nghiệp'],
  [3, 'Objects and surroundings', 'Đồ vật và môi trường xung quanh', 'Grammatical gender, definite and indefinite articles, singular and plural', 'Giống ngữ pháp, mạo từ xác định và không xác định, số ít và số nhiều'],
  [4, 'Everyday activities', 'Hoạt động hằng ngày', 'Regular -er verbs in the present, common actions, basic sentence structure', 'Động từ đuôi -er ở thì hiện tại, hành động thường ngày, cấu trúc câu cơ bản', 'checkpoint'],
  [5, 'Family and people', 'Gia đình và con người', 'Possessive adjectives, adjective agreement, descriptions, relationships', 'Tính từ sở hữu, hòa hợp tính từ, miêu tả, các mối quan hệ'],
  [6, 'Numbers, time and schedules', 'Số, giờ và lịch trình', 'Numbers, dates, telling the time, frequency, daily routines', 'Số đếm, ngày tháng, xem giờ, tần suất, sinh hoạt hằng ngày'],
  [7, 'Questions and negation', 'Câu hỏi và phủ định', 'ne…pas, question words, est-ce que, question patterns', 'ne…pas, từ để hỏi, est-ce que, các kiểu câu hỏi'],
  [8, 'Food and restaurants', 'Ẩm thực và nhà hàng', 'Partitive articles, quantities, food vocabulary, ordering', 'Mạo từ bộ phận, số lượng, từ vựng ẩm thực, gọi món', 'checkpoint'],
  [9, 'Places and directions', 'Địa điểm và chỉ đường', 'Prepositions of place, il y a, aller, directions', 'Giới từ chỉ nơi chốn, il y a, aller, chỉ đường'],
  [10, 'Shopping and preferences', 'Mua sắm và sở thích', 'Demonstrative adjectives, prices, vouloir, pouvoir, preferences', 'Tính từ chỉ định, giá cả, vouloir, pouvoir, sở thích'],
  [11, 'Plans and simple instructions', 'Kế hoạch và chỉ dẫn đơn giản', 'Futur proche, imperative basics, invitations, arrangements', 'Tương lai gần, mệnh lệnh cơ bản, lời mời, sắp xếp lịch hẹn'],
  [12, 'A1 integration and assessment', 'Tổng hợp và đánh giá A1', 'Core review, four-skill tasks, A1 milestone assessment', 'Ôn tập trọng tâm, bài tập bốn kỹ năng, bài đánh giá mốc A1', 'milestone'],
  [13, 'Past experiences', 'Trải nghiệm trong quá khứ', 'Passé composé with avoir, common past participles', 'Passé composé với avoir, các quá khứ phân từ thông dụng'],
  [14, 'Movement and personal events', 'Di chuyển và sự kiện cá nhân', 'Passé composé with être, introductory agreement', 'Passé composé với être, hòa hợp cơ bản'],
  [15, 'Habits and childhood', 'Thói quen và tuổi thơ', 'Introduction to the imparfait, describing the past', 'Nhập môn imparfait, miêu tả quá khứ'],
  [16, 'Narrating events', 'Kể lại sự việc', 'Passé composé versus imparfait', 'Passé composé và imparfait', 'checkpoint'],
  [17, 'Daily responsibilities', 'Công việc hằng ngày', 'Reflexive verbs and constructions', 'Động từ và cấu trúc phản thân'],
  [18, 'People and comparisons', 'Con người và so sánh', 'Comparatives, superlatives, descriptive language', 'So sánh hơn, so sánh nhất, ngôn ngữ miêu tả'],
  [19, 'Travel and transport', 'Du lịch và giao thông', 'Prepositions, transport expressions, bookings', 'Giới từ, cách nói về phương tiện, đặt chỗ'],
  [20, 'Health and everyday problems', 'Sức khỏe và vấn đề thường ngày', 'Modal expressions, advice, obligation', 'Cách diễn đạt tình thái, lời khuyên, nghĩa vụ', 'checkpoint'],
  [21, 'Objects and recipients', 'Tân ngữ và người nhận', 'Direct and indirect object pronouns', 'Đại từ tân ngữ trực tiếp và gián tiếp'],
  [22, 'Future plans', 'Kế hoạch tương lai', 'Futur simple, common irregular forms', 'Tương lai đơn, các dạng bất quy tắc thông dụng'],
  [23, 'Connecting ideas', 'Liên kết ý tưởng', 'Relative pronouns qui, que, où; conjunctions and sequencing', 'Đại từ quan hệ qui, que, où; liên từ và từ chỉ trình tự'],
  [24, 'A2 integration and assessment', 'Tổng hợp và đánh giá A2', 'Integrated conversations, informal correspondence, A2 milestone assessment', 'Hội thoại tổng hợp, thư từ thân mật, bài đánh giá mốc A2', 'milestone'],
  [25, 'Opinions and preferences', 'Ý kiến và sở thích', 'Agreement, disagreement, reasons, personal opinions', 'Đồng ý, phản đối, lý do, ý kiến cá nhân'],
  [26, 'Past narratives', 'Kể chuyện quá khứ', 'Consolidating past tenses; introduction to the plus-que-parfait', 'Củng cố các thì quá khứ; nhập môn plus-que-parfait'],
  [27, 'Advice and hypothetical situations', 'Lời khuyên và tình huống giả định', 'Conditionnel présent, politeness, recommendations', 'Conditionnel présent, phép lịch sự, lời khuyến nghị'],
  [28, 'Conditions and consequences', 'Điều kiện và hệ quả', 'Basic si clauses, cause and effect', 'Mệnh đề si cơ bản, nguyên nhân và kết quả', 'checkpoint'],
  [29, 'Pronoun development', 'Phát triển đại từ', 'Y, en and object-pronoun combinations', 'Y, en và kết hợp đại từ tân ngữ'],
  [30, 'Reporting information', 'Tường thuật thông tin', 'Introduction to indirect speech', 'Nhập môn câu gián tiếp'],
  [31, 'Relationships and emotions', 'Các mối quan hệ và cảm xúc', 'Introductory subjonctif after frequent expressions', 'Nhập môn subjonctif sau các cách diễn đạt thông dụng'],
  [32, 'Media and information', 'Truyền thông và thông tin', 'News comprehension, summaries, reported statements', 'Hiểu tin tức, tóm tắt, thuật lại phát ngôn', 'checkpoint'],
  [33, 'Education and learning', 'Giáo dục và học tập', 'Relative pronoun dont, structured explanations', 'Đại từ quan hệ dont, giải thích có cấu trúc'],
  [34, 'Work and professional life', 'Công việc và đời sống nghề nghiệp', 'Formal and informal register, professional correspondence', 'Văn phong trang trọng và thân mật, thư tín công việc'],
  [35, 'Environment and society', 'Môi trường và xã hội', 'Cause, consequence, purpose, introductory concession', 'Nguyên nhân, hệ quả, mục đích, nhượng bộ cơ bản'],
  [36, 'Technology and daily life', 'Công nghệ và đời sống hằng ngày', 'Passive voice and active alternatives', 'Thể bị động và cách thay thế chủ động', 'checkpoint'],
  [37, 'Culture and travel', 'Văn hóa và du lịch', 'Narration, cultural comparisons, extended descriptions', 'Tường thuật, so sánh văn hóa, miêu tả mở rộng'],
  [38, 'Problems and solutions', 'Vấn đề và giải pháp', 'Organising arguments, proposing and justifying solutions', 'Tổ chức lập luận, đề xuất và biện minh giải pháp'],
  [39, 'Independent expression', 'Diễn đạt độc lập', 'Connected essays, summaries, short presentations', 'Bài luận liên kết, tóm tắt, thuyết trình ngắn'],
  [40, 'B1 integration and assessment', 'Tổng hợp và đánh giá B1', 'Four-skill B1 assessment, remaining weaknesses', 'Đánh giá B1 bốn kỹ năng, điểm yếu còn lại', 'milestone'],
  [41, 'Complex opinions and debate', 'Ý kiến phức tạp và tranh luận', 'Advanced argumentation, logical connectors, nuance', 'Lập luận nâng cao, từ nối logic, sắc thái'],
  [42, 'Advanced modality', 'Tình thái nâng cao', 'Subjonctif versus indicatif; certainty, doubt, judgement', 'Subjonctif và indicatif; chắc chắn, nghi ngờ, đánh giá'],
  [43, 'Hypothetical reasoning', 'Lập luận giả định', 'Conditionnel passé, advanced si clauses', 'Conditionnel passé, mệnh đề si nâng cao'],
  [44, 'Complex sentence construction', 'Xây dựng câu phức', 'Lequel forms, participial structures, cohesion', 'Các dạng lequel, cấu trúc phân từ, tính liên kết', 'checkpoint'],
  [45, 'Formal French', 'Tiếng Pháp trang trọng', 'Nominalisation, passive constructions, formal register', 'Danh từ hóa, cấu trúc bị động, văn phong trang trọng'],
  [46, 'Critical reading and synthesis', 'Đọc phản biện và tổng hợp', 'Arguments, author intention, bias, synthesis', 'Lập luận, ý đồ tác giả, thiên kiến, tổng hợp quan điểm'],
  [47, 'Persuasive speaking and writing', 'Nói và viết thuyết phục', 'Concession, counter-arguments, structured debate', 'Nhượng bộ, phản biện, tranh luận có cấu trúc'],
  [48, 'B2 integration and assessment', 'Tổng hợp và đánh giá B2', 'Comprehensive B2 assessment, gap analysis', 'Đánh giá B2 toàn diện, phân tích lỗ hổng', 'milestone'],
  [49, 'Reading examination preparation', 'Luyện thi Đọc hiểu', 'Timed reading, inference, argument structure', 'Đọc tính giờ, suy luận, cấu trúc lập luận'],
  [50, 'Listening examination preparation', 'Luyện thi Nghe hiểu', 'Interviews, discussions, natural-speed audio', 'Phỏng vấn, thảo luận, âm thanh tốc độ tự nhiên'],
  [51, 'Writing and speaking examination preparation', 'Luyện thi Viết và Nói', 'Formal letters, 250+ word essays, oral presentation and defence', 'Thư trang trọng, bài luận từ 250 từ, thuyết trình và bảo vệ quan điểm'],
  [52, 'Examination readiness', 'Sẵn sàng dự thi', 'Mock examination, skill analysis, readiness report', 'Thi thử, phân tích kỹ năng, báo cáo mức sẵn sàng'],
];

const stages = [
  { id: 'a1', level: 'a1', from: 1, to: 12, en: 'A1 Foundations', vi: 'Nền tảng A1' },
  { id: 'a2', level: 'a2', from: 13, to: 24, en: 'A2 Everyday communication', vi: 'A2 Giao tiếp hằng ngày' },
  { id: 'b1', level: 'b1', from: 25, to: 40, en: 'B1 Independent communication', vi: 'B1 Giao tiếp độc lập' },
  { id: 'b2', level: 'b2', from: 41, to: 48, en: 'B2 Advanced independent communication', vi: 'B2 Giao tiếp độc lập nâng cao' },
  { id: 'delf-b2', level: 'b2', from: 49, to: 52, en: 'DELF B2 examination preparation', vi: 'Luyện thi DELF B2' },
];

const week1Days = [
  ['Bonjour ! Greetings and introductions', 'Bonjour ! Chào hỏi và giới thiệu'],
  ['Sounds of French: the alphabet', 'Âm tiếng Pháp: bảng chữ cái'],
  ['Reading: first dialogues', 'Đọc: những đoạn hội thoại đầu tiên'],
  ['Être and writing a short introduction', 'Être và viết đoạn giới thiệu ngắn'],
  ['Speaking: meeting people', 'Nói: gặp gỡ mọi người'],
  ['Week 1 review and assessment', 'Ôn tập và đánh giá tuần 1'],
];
const focusNames = ['new', 'listening', 'reading', 'writing', 'speaking', 'review'];

const pad = n => String(n).padStart(2, '0');
const manifest = {
  id: 'fr-cefr-core-2026', language: 'fr', framework: 'CEFR', version: '0.1.0',
  note: 'Proposed pedagogical sequence aligned with CEFR descriptors; not an official CEFR or DELF syllabus.',
  stages,
  weeks: W.map(([week, en, vi, fen, fvi, tag]) => {
    const stage = stages.find(s => week >= s.from && week <= s.to);
    return {
      id: `fr-${stage.id}-w${pad(week)}`, week, stage: stage.id, level: stage.level,
      title: { en, vi }, focus: { en: fen, vi: fvi }, tag: tag || null,
      days: Array.from({ length: 6 }, (_, i) => ({
        id: `fr-${stage.id}-w${pad(week)}-d${pad(i + 1)}`, day: i + 1, focus: focusNames[i],
        title: week === 1 ? { en: week1Days[i][0], vi: week1Days[i][1] } : null,
      })),
    };
  }),
};
const out = path.join(__dirname, '..', 'content', 'fr', 'curriculum.json');
fs.writeFileSync(out, JSON.stringify(manifest, null, 2));
console.log('weeks:', manifest.weeks.length, 'planned sessions:', manifest.weeks.length * 6);
