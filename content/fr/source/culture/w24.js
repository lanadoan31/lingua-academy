// « Coin culture » for Week 24 (added after Week 52; owner-approved, TASKS.md). Additive. AI-authored; not reviewed by a qualified teacher.
const { L, mcq } = require('../_lib');
const p = (en, vi) => ({ t: 'p', text: L(en, vi) });

module.exports = {
  w24d01: { heading: L('Coin culture: rain and fine weather', 'Góc văn hóa: chuyện mưa nắng'),
    blocks: [p('To make small talk, French people « parlent de la pluie et du beau temps » (talk about the rain and the fine weather) — they chat about nothing important. At the table, food is a favourite topic: French people often talk about food… while eating!', 'Để chuyện trò xã giao, người Pháp « parlent de la pluie et du beau temps » (nói chuyện mưa nắng) — tán gẫu chuyện không quan trọng. Trên bàn ăn, đồ ăn là chủ đề được yêu thích: người Pháp thường nói về đồ ăn… ngay khi đang ăn!')],
    questions: x => [
      mcq(`${x}-cc-q1`, 'vocabulary', 'culture', L('« Parler de la pluie et du beau temps » means…', '« Parler de la pluie et du beau temps » nghĩa là…'), ['to make small talk', 'to give a weather forecast', 'to complain'], 0, L('To chat about nothing important.', 'Tán gẫu chuyện không quan trọng.'), { optionsVi: ['chuyện trò xã giao', 'dự báo thời tiết', 'phàn nàn'] }),
    ] },
  w24d02: { heading: L('Coin culture: an opera house in Hanoi', 'Góc văn hóa: nhà hát ở Hà Nội'),
    blocks: [p('The Hanoi Opera House (« l’Opéra de Hanoï »), finished in 1911, was built during the French colonial period on the model of the Palais Garnier in Paris. In August 1945, a great rally of the August Revolution took place in the square in front of it. Today it hosts concerts and shows.', 'Nhà hát Lớn Hà Nội (« l’Opéra de Hanoï »), hoàn thành năm 1911, được xây thời Pháp thuộc theo mô hình nhà hát Palais Garnier ở Paris. Tháng tám năm 1945, một cuộc mít tinh lớn của Cách mạng Tháng Tám đã diễn ra tại quảng trường trước nhà hát. Ngày nay nơi đây tổ chức hòa nhạc và biểu diễn.')],
    questions: x => [
      mcq(`${x}-cc-q1`, 'vocabulary', 'culture', L('The Hanoi Opera House was modelled on…', 'Nhà hát Lớn Hà Nội được xây theo mô hình…'), ['the Palais Garnier in Paris', 'the Eiffel Tower', 'the Louvre'], 0, L('Finished in 1911.', 'Hoàn thành năm 1911.'), { optionsVi: ['nhà hát Palais Garnier ở Paris', 'tháp Eiffel', 'bảo tàng Louvre'] }),
    ] },
  w24d03: { heading: L('Coin culture: Madame de Sévigné’s letters', 'Góc văn hóa: những lá thư của bà de Sévigné'),
    blocks: [p('In the seventeenth century, Madame de Sévigné wrote more than a thousand letters, many to her daughter, about life at the court of Louis XIV and in Paris. Published after her death, they became a classic of French literature. A letter can be a work of art!', 'Vào thế kỷ XVII, bà de Sévigné đã viết hơn một nghìn lá thư, nhiều lá gửi con gái, về cuộc sống ở triều đình Louis XIV và ở Paris. Được xuất bản sau khi bà mất, những lá thư trở thành tác phẩm kinh điển của văn học Pháp. Một lá thư cũng có thể là một tác phẩm nghệ thuật!')],
    questions: x => [
      mcq(`${x}-cc-q1`, 'vocabulary', 'culture', L('Madame de Sévigné is famous for her…', 'Bà de Sévigné nổi tiếng nhờ…'), ['letters', 'paintings', 'recipes'], 0, L('Many letters to her daughter.', 'Nhiều lá thư gửi con gái.'), { optionsVi: ['những lá thư', 'những bức tranh', 'những công thức nấu ăn'] }),
    ] },
  w24d04: { heading: L('Coin culture: the cover letter', 'Góc văn hóa: thư xin việc'),
    blocks: [p('To apply for a job in France, you usually send a CV and « une lettre de motivation » (a cover letter). It follows a formal model: your address, the date, « Objet : candidature au poste de… », « Madame, Monsieur, », three short paragraphs, then a polite closing formula.', 'Để xin việc ở Pháp, bạn thường gửi một bản CV và « une lettre de motivation » (thư xin việc). Thư theo một mẫu trang trọng: địa chỉ của bạn, ngày tháng, « Objet : candidature au poste de… » (Về việc: ứng tuyển vị trí…), « Madame, Monsieur, », ba đoạn ngắn, rồi một công thức kết thư lịch sự.')],
    questions: x => [
      mcq(`${x}-cc-q1`, 'vocabulary', 'culture', L('« Une lettre de motivation » is…', '« Une lettre de motivation » là…'), ['a cover letter for a job', 'a love letter', 'a postcard'], 0, L('Sent with a CV.', 'Gửi kèm CV.'), { optionsVi: ['thư xin việc', 'thư tình', 'bưu thiếp'] }),
    ] },
  w24d05: { heading: L('Coin culture: playing with words', 'Góc văn hóa: chơi chữ'),
    blocks: [p('French people love puns (« les jeux de mots »). Shops play with words in their names, and the comic Astérix is full of them. A classic joke: « Quel est le comble pour un boulanger ? — Être dans le pétrin ! » (« le pétrin » is the baker’s kneading trough, and « être dans le pétrin » means to be in trouble).', 'Người Pháp thích chơi chữ (« les jeux de mots »). Cửa hàng chơi chữ trong tên của mình, và truyện tranh Astérix đầy những câu như vậy. Một câu đùa kinh điển: « Quel est le comble pour un boulanger ? — Être dans le pétrin ! » (« le pétrin » là máng nhào bột của thợ làm bánh, còn « être dans le pétrin » nghĩa là gặp rắc rối).')],
    questions: x => [
      mcq(`${x}-cc-q1`, 'vocabulary', 'culture', L('« Être dans le pétrin » means…', '« Être dans le pétrin » nghĩa là…'), ['to be in trouble', 'to be hungry', 'to bake bread'], 0, L('Le pétrin: the kneading trough — and trouble.', 'Le pétrin: máng nhào bột — và cả rắc rối.'), { optionsVi: ['gặp rắc rối', 'bị đói', 'nướng bánh mì'] }),
    ] },
  w24d06: { heading: L('Coin culture: twenty-four weeks of France', 'Góc văn hóa: hai mươi bốn tuần về nước Pháp'),
    blocks: [p('At A2, France is no longer only greetings and baguettes: you have met Jules Verne and Saint-Exupéry, Napoléon and Joan of Arc, the TGV and the Paris métro, Cannes, Avignon and the beaches of Normandy. Next stage, B1: you will read and debate about France in French.', 'Ở trình độ A2, nước Pháp không còn chỉ là lời chào và bánh mì baguette: bạn đã gặp Jules Verne và Saint-Exupéry, Napoléon và Jeanne d’Arc, tàu TGV và tàu điện ngầm Paris, Cannes, Avignon và các bãi biển Normandie. Giai đoạn tiếp theo, B1: bạn sẽ đọc và tranh luận về nước Pháp bằng tiếng Pháp.')],
    questions: x => [
      mcq(`${x}-cc-q1`, 'vocabulary', 'culture', L('Where did the Allied landings of 6 June 1944 take place?', 'Cuộc đổ bộ của quân Đồng minh ngày 6 tháng sáu năm 1944 diễn ra ở đâu?'), ['in Normandy', 'in Provence', 'in Alsace'], 0, L('Week 23.', 'Tuần 23.'), { optionsVi: ['ở Normandie', 'ở Provence', 'ở Alsace'] }),
      mcq(`${x}-cc-q2`, 'vocabulary', 'culture', L('Who wrote « Le Tour du monde en quatre-vingts jours »?', 'Ai viết « Le Tour du monde en quatre-vingts jours »?'), ['Molière', 'Jules Verne', 'Charles Perrault'], 1, L('Week 13.', 'Tuần 13.')),
    ] },
};
