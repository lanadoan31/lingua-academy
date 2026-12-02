// « Coin culture » for Week 5 (added after Week 52; owner-approved, TASKS.md). Additive. AI-authored; not reviewed by a qualified teacher.
const { L, mcq } = require('../_lib');
const p = (en, vi) => ({ t: 'p', text: L(en, vi) });

module.exports = {
  w05d01: { heading: L('Coin culture: la fête des Mères', 'Góc văn hóa: Ngày của Mẹ'),
    blocks: [p('In France, Mother’s Day (« la fête des Mères ») is usually the last Sunday of May — not the same date as in the United Kingdom or Vietnam. Children make drawings or small gifts at school. Father’s Day (« la fête des Pères ») is the third Sunday of June.', 'Ở Pháp, Ngày của Mẹ (« la fête des Mères ») thường là Chủ nhật cuối cùng của tháng năm — không trùng ngày với Anh hay Việt Nam. Trẻ em vẽ tranh hoặc làm quà nhỏ ở trường. Ngày của Cha (« la fête des Pères ») là Chủ nhật thứ ba của tháng sáu.')],
    questions: x => [
      mcq(`${x}-cc-q1`, 'vocabulary', 'culture', L('In France, Mother’s Day is usually…', 'Ở Pháp, Ngày của Mẹ thường là…'), ['the last Sunday of May', '8 March', '1 January'], 0, L('La fête des Mères: the last Sunday of May (usually).', 'Chủ nhật cuối tháng năm (thường lệ).'), { optionsVi: ['Chủ nhật cuối cùng của tháng năm', 'ngày 8 tháng ba', 'ngày 1 tháng một'] }),
    ] },
  w05d02: { heading: L('Coin culture: Marie Curie', 'Góc văn hóa: Marie Curie'),
    blocks: [p('Marie Curie, born in Warsaw in 1867, became a French scientist. She was the first woman to win a Nobel Prize (physics, 1903) and the first person to win two (chemistry, 1911). She rests in the Panthéon in Paris, the monument to great figures of France.', 'Marie Curie, sinh năm 1867 ở Warszawa, đã trở thành một nhà khoa học Pháp. Bà là người phụ nữ đầu tiên đoạt giải Nobel (vật lý, 1903) và là người đầu tiên đoạt hai giải Nobel (hóa học, 1911). Bà an nghỉ ở điện Panthéon tại Paris, nơi tưởng niệm các vĩ nhân của nước Pháp.')],
    questions: x => [
      mcq(`${x}-cc-q1`, 'vocabulary', 'culture', L('Marie Curie was the first person to win…', 'Marie Curie là người đầu tiên đoạt…'), ['two Nobel Prizes', 'the Tour de France', 'an Oscar'], 0, L('Physics 1903, chemistry 1911.', 'Vật lý 1903, hóa học 1911.'), { optionsVi: ['hai giải Nobel', 'giải Tour de France', 'một giải Oscar'] }),
    ] },
  w05d03: { heading: L('Coin culture: the Sunday family lunch', 'Góc văn hóa: bữa trưa gia đình ngày Chủ nhật'),
    blocks: [p('For many French families, Sunday lunch (« le déjeuner du dimanche ») is a long meal with grandparents, parents and children: a starter, a main course, cheese, then dessert. It can last two or three hours — the conversation matters as much as the food.', 'Với nhiều gia đình Pháp, bữa trưa Chủ nhật (« le déjeuner du dimanche ») là một bữa ăn dài có ông bà, cha mẹ và con cái: món khai vị, món chính, phô mai, rồi tráng miệng. Bữa ăn có thể kéo dài hai hoặc ba tiếng — cuộc trò chuyện cũng quan trọng như món ăn.')],
    questions: x => [
      mcq(`${x}-cc-q1`, 'vocabulary', 'culture', L('In a traditional French meal, the cheese comes…', 'Trong một bữa ăn Pháp truyền thống, phô mai được dọn…'), ['before the starter', 'after the main course, before dessert', 'with the coffee only'], 1, L('Main course → cheese → dessert.', 'Món chính → phô mai → tráng miệng.'), { optionsVi: ['trước món khai vị', 'sau món chính, trước tráng miệng', 'chỉ cùng cà phê'] }),
    ] },
  w05d04: { heading: L('Coin culture: the most common surname', 'Góc văn hóa: họ phổ biến nhất'),
    blocks: [p('Martin is the most common surname in France, followed by names such as Bernard, Thomas, Petit and Robert. Many French surnames come from first names, jobs (Boulanger — the baker, Lefèvre — the smith) or places. Since 2005, parents can give their child the father’s name, the mother’s name, or both.', 'Martin là họ phổ biến nhất ở Pháp, tiếp theo là những họ như Bernard, Thomas, Petit và Robert. Nhiều họ của người Pháp bắt nguồn từ tên riêng, nghề nghiệp (Boulanger — thợ làm bánh, Lefèvre — thợ rèn) hoặc địa danh. Từ năm 2005, cha mẹ có thể đặt cho con họ của cha, họ của mẹ, hoặc cả hai.')],
    questions: x => [
      mcq(`${x}-cc-q1`, 'vocabulary', 'culture', L('The most common surname in France is…', 'Họ phổ biến nhất ở Pháp là…'), ['Dupont', 'Martin', 'Durand'], 1, L('Martin.', 'Martin.')),
    ] },
  w05d05: { heading: L('Coin culture: godparents', 'Góc văn hóa: cha mẹ đỡ đầu'),
    blocks: [p('Many French children have a « parrain » (godfather) and a « marraine » (godmother), chosen by the parents among close friends or family. They are often present at birthdays and important moments, even in families that are not religious.', 'Nhiều trẻ em Pháp có « parrain » (cha đỡ đầu) và « marraine » (mẹ đỡ đầu), do cha mẹ chọn trong số bạn thân hoặc người thân. Họ thường có mặt trong các dịp sinh nhật và những khoảnh khắc quan trọng, kể cả trong những gia đình không theo đạo.')],
    questions: x => [
      mcq(`${x}-cc-q1`, 'vocabulary', 'culture', L('« ma marraine » is…', '« ma marraine » là…'), ['my godmother', 'my grandmother', 'my neighbour'], 0, L('parrain / marraine = godfather / godmother.', 'parrain / marraine = cha / mẹ đỡ đầu.'), { optionsVi: ['mẹ đỡ đầu của tôi', 'bà của tôi', 'hàng xóm của tôi'] }),
    ] },
  w05d06: { heading: L('Coin culture: the livret de famille', 'Góc văn hóa: sổ gia đình'),
    blocks: [p('When a couple marries in France, or has a first child, the town hall gives them a « livret de famille », an official family booklet. The births of the children are added to it. French people often keep it carefully: it is used for many administrative procedures.', 'Khi một cặp đôi kết hôn ở Pháp, hoặc có con đầu lòng, tòa thị chính cấp cho họ một « livret de famille », cuốn sổ gia đình chính thức. Việc khai sinh của các con được ghi vào sổ. Người Pháp thường giữ sổ này cẩn thận: nó được dùng cho nhiều thủ tục hành chính.')],
    questions: x => [
      mcq(`${x}-cc-q1`, 'vocabulary', 'culture', L('Who gives the « livret de famille »?', 'Ai cấp « livret de famille »?'), ['the town hall', 'the school', 'the bank'], 0, L('La mairie.', 'Tòa thị chính.'), { optionsVi: ['tòa thị chính', 'trường học', 'ngân hàng'] }),
    ] },
};
