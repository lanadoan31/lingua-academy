// « Coin culture » for Week 33 (added after Week 52; owner-approved, TASKS.md). Additive. AI-authored; not reviewed by a qualified teacher.
const { L, mcq } = require('../_lib');
const p = (en, vi) => ({ t: 'p', text: L(en, vi) });

module.exports = {
  w33d01: { heading: L('Coin culture: the Collège de France', 'Góc văn hóa: Collège de France'),
    blocks: [p('Founded in 1530 under François Ier, the Collège de France in Paris offers lectures by great researchers that are free and open to everyone — no registration, no exam, no diploma. Its motto: « Docet omnia » (it teaches everything). C’est une institution dont les portes sont ouvertes à tous.', 'Được thành lập năm 1530 dưới thời François Ier, Collège de France ở Paris tổ chức những bài giảng của các nhà nghiên cứu lớn, miễn phí và mở cho tất cả mọi người — không đăng ký, không thi, không bằng cấp. Châm ngôn của nó: « Docet omnia » (dạy mọi điều). C’est une institution dont les portes sont ouvertes à tous. (Đó là một ngôi trường mà cửa luôn mở cho tất cả.)')],
    questions: x => [
      mcq(`${x}-cc-q1`, 'vocabulary', 'culture', L('The lectures of the Collège de France are…', 'Các bài giảng của Collège de France…'), ['free and open to everyone', 'only for doctors', 'very expensive'], 0, L('No registration, no diploma.', 'Không đăng ký, không bằng cấp.'), { optionsVi: ['miễn phí và mở cho mọi người', 'chỉ dành cho bác sĩ', 'rất đắt'] }),
    ] },
  w33d02: { heading: L('Coin culture: the Sorbonne', 'Góc văn hóa: Sorbonne'),
    blocks: [p('Around 1257, Robert de Sorbon founded a college for poor students of theology in Paris: the Sorbonne, whose name is now used for several Paris universities. It stands in the Latin Quarter, so called because students there once spoke Latin. Donc, quand on dit « la Sorbonne », on pense aux études.', 'Khoảng năm 1257, Robert de Sorbon lập ra một trường cho sinh viên thần học nghèo ở Paris: Sorbonne, cái tên ngày nay được dùng cho nhiều trường đại học ở Paris. Trường nằm trong Khu phố Latinh, được gọi như vậy vì sinh viên ở đó từng nói tiếng Latinh. Donc, quand on dit « la Sorbonne », on pense aux études. (Vì vậy, khi nói « Sorbonne », người ta nghĩ đến việc học.)')],
    questions: x => [
      mcq(`${x}-cc-q1`, 'vocabulary', 'culture', L('The Latin Quarter in Paris is so called because…', 'Khu phố Latinh ở Paris được gọi như vậy vì…'), ['students there once spoke Latin', 'Romans live there', 'it sells Latin books only'], 0, L('The language of medieval students.', 'Ngôn ngữ của sinh viên thời Trung Cổ.'), { optionsVi: ['sinh viên ở đó từng nói tiếng Latinh', 'người La Mã sống ở đó', 'nó chỉ bán sách tiếng Latinh'] }),
    ] },
  w33d03: { heading: L('Coin culture: the Alliance française', 'Góc văn hóa: Alliance française'),
    blocks: [p('The Alliance française was founded in Paris in 1883 to spread the French language around the world. Today there are hundreds of Alliances in many countries, where people of every age learn French and discover French-speaking culture.', 'Alliance française được thành lập ở Paris năm 1883 để truyền bá tiếng Pháp ra khắp thế giới. Ngày nay có hàng trăm Alliance française ở nhiều quốc gia, nơi người ở mọi lứa tuổi học tiếng Pháp và khám phá văn hóa Pháp ngữ.')],
    questions: x => [
      mcq(`${x}-cc-q1`, 'vocabulary', 'culture', L('The Alliance française was founded to…', 'Alliance française được thành lập để…'), ['spread the French language around the world', 'sell French wine', 'organise the Tour de France'], 0, L('In 1883.', 'Năm 1883.'), { optionsVi: ['truyền bá tiếng Pháp ra khắp thế giới', 'bán rượu vang Pháp', 'tổ chức Tour de France'] }),
    ] },
  w33d04: { heading: L('Coin culture: the Encyclopédie', 'Góc văn hóa: Bách khoa toàn thư'),
    blocks: [p('Between 1751 and 1772, Denis Diderot and Jean Le Rond d’Alembert published « l’Encyclopédie », a huge work explaining the sciences, arts and trades of their time, with many plates showing tools and workshops. It was a symbol of the Enlightenment (« les Lumières »), whose aim was to explain the world through reason.', 'Từ năm 1751 đến 1772, Denis Diderot và Jean Le Rond d’Alembert xuất bản « l’Encyclopédie » (Bách khoa toàn thư), một công trình đồ sộ giải thích khoa học, nghệ thuật và các nghề thủ công thời đó, với nhiều tranh minh họa dụng cụ và xưởng thợ. Đó là biểu tượng của thời Khai sáng (« les Lumières »), với mục tiêu giải thích thế giới bằng lý trí.')],
    questions: x => [
      mcq(`${x}-cc-q1`, 'vocabulary', 'culture', L('Who directed « l’Encyclopédie »?', 'Ai chủ biên « l’Encyclopédie »?'), ['Diderot and d’Alembert', 'Molière and Racine', 'Hugo and Zola'], 0, L('1751–1772, the Enlightenment.', '1751–1772, thời Khai sáng.'), { optionsVi: ['Diderot và d’Alembert', 'Molière và Racine', 'Hugo và Zola'] }),
    ] },
  w33d05: { heading: L('Coin culture: le verlan', 'Góc văn hóa: tiếng lóng đảo âm « verlan »'),
    blocks: [p('« Le verlan » is a kind of slang that reverses the syllables of words: « l’envers » (backwards) becomes « verlan ». A few words have entered everyday informal French: « une meuf » (une femme), « relou » (lourd: annoying), « chelou » (louche: weird). Use them only with friends!', '« Le verlan » là một kiểu tiếng lóng đảo ngược các âm tiết của từ: « l’envers » (ngược lại) thành « verlan ». Một vài từ đã đi vào tiếng Pháp thân mật hằng ngày: « une meuf » (une femme: phụ nữ), « relou » (lourd: phiền phức), « chelou » (louche: kỳ quặc). Chỉ dùng chúng với bạn bè!')],
    questions: x => [
      mcq(`${x}-cc-q1`, 'vocabulary', 'culture', L('In verlan, « chelou » comes from « louche ». It means…', 'Trong verlan, « chelou » đến từ « louche ». Nó nghĩa là…'), ['weird, shady', 'happy', 'expensive'], 0, L('Reversed syllables: lou-che → che-lou.', 'Đảo âm tiết: lou-che → che-lou.'), { optionsVi: ['kỳ quặc, mờ ám', 'vui vẻ', 'đắt đỏ'] }),
    ] },
  w33d06: { heading: L('Coin culture: the dictée', 'Góc văn hóa: bài chính tả'),
    blocks: [p('French spelling is famous for its difficulty, and the « dictée » is a national passion. From 1985, the journalist Bernard Pivot organised giant spelling competitions on television, with texts full of traps. La dictée dont tout le monde se souvient… et dont tout le monde a peur !', 'Chính tả tiếng Pháp nổi tiếng là khó, và « dictée » (bài chính tả) là một niềm đam mê của cả nước. Từ năm 1985, nhà báo Bernard Pivot tổ chức những cuộc thi chính tả khổng lồ trên truyền hình, với những bài viết đầy bẫy. La dictée dont tout le monde se souvient… et dont tout le monde a peur ! (Bài chính tả mà ai cũng nhớ… và ai cũng sợ!)')],
    questions: x => [
      mcq(`${x}-cc-q1`, 'vocabulary', 'culture', L('Bernard Pivot is famous for his televised…', 'Bernard Pivot nổi tiếng với những… trên truyền hình'), ['spelling competitions', 'cooking shows', 'football matches'], 0, L('From 1985.', 'Từ năm 1985.'), { optionsVi: ['cuộc thi chính tả', 'chương trình nấu ăn', 'trận bóng đá'] }),
    ] },
};
