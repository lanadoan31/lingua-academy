// « Coin culture » for Week 9 (added after Week 52; owner-approved, TASKS.md). Additive. AI-authored; not reviewed by a qualified teacher.
const { L, mcq } = require('../_lib');
const p = (en, vi) => ({ t: 'p', text: L(en, vi) });

module.exports = {
  w09d01: { heading: L('Coin culture: the Paris métro', 'Góc văn hóa: tàu điện ngầm Paris'),
    blocks: [p('The first line of the Paris métro opened in July 1900, during the Exposition universelle. Some stations still have the green Art nouveau entrances designed by Hector Guimard. Today the métro has many lines, numbered and coloured on the map.', 'Tuyến đầu tiên của tàu điện ngầm Paris mở cửa vào tháng bảy năm 1900, trong dịp Hội chợ Thế giới. Một số ga vẫn còn những lối vào màu xanh theo phong cách Art nouveau do Hector Guimard thiết kế. Ngày nay tàu điện ngầm có nhiều tuyến, được đánh số và tô màu trên bản đồ.')],
    questions: x => [
      mcq(`${x}-cc-q1`, 'vocabulary', 'culture', L('The first Paris métro line opened in…', 'Tuyến tàu điện ngầm đầu tiên của Paris mở cửa năm…'), ['1900', '1950', '1789'], 0, L('July 1900.', 'Tháng bảy năm 1900.')),
    ] },
  w09d02: { heading: L('Coin culture: kilometre zero', 'Góc văn hóa: cây số không'),
    blocks: [p('On the square in front of Notre-Dame de Paris, a bronze star in the ground marks « le point zéro des routes de France »: road distances from Paris are measured from there. A popular superstition says that if you step on it, you will come back to Paris.', 'Trên quảng trường trước nhà thờ Đức Bà Paris, một ngôi sao bằng đồng trên mặt đất đánh dấu « le point zéro des routes de France » (điểm số không của các con đường nước Pháp): khoảng cách đường bộ từ Paris được tính từ đó. Một niềm tin dân gian nói rằng nếu bạn bước lên đó, bạn sẽ quay lại Paris.')],
    questions: x => [
      mcq(`${x}-cc-q1`, 'vocabulary', 'culture', L('Where is « le point zéro des routes de France »?', '« Le point zéro des routes de France » ở đâu?'), ['in front of Notre-Dame de Paris', 'at the Eiffel Tower', 'in Lyon'], 0, L('On the square in front of Notre-Dame.', 'Trên quảng trường trước nhà thờ Đức Bà.'), { optionsVi: ['trước nhà thờ Đức Bà Paris', 'ở tháp Eiffel', 'ở Lyon'] }),
    ] },
  w09d03: { heading: L('Coin culture: a town hall everywhere', 'Góc văn hóa: đâu cũng có tòa thị chính'),
    blocks: [p('France has nearly 35,000 « communes » — from big cities to tiny villages — and each one has a mayor (« le maire ») and a town hall (« la mairie »). In a village, the mairie is often on the main square, next to the church and the war memorial.', 'Nước Pháp có gần 35.000 « communes » (xã) — từ thành phố lớn đến làng rất nhỏ — và mỗi xã có một thị trưởng (« le maire ») và một tòa thị chính (« la mairie »). Ở làng quê, mairie thường nằm trên quảng trường chính, cạnh nhà thờ và đài tưởng niệm chiến tranh.')],
    questions: x => [
      mcq(`${x}-cc-q1`, 'vocabulary', 'culture', L('Every French commune has…', 'Mọi xã ở Pháp đều có…'), ['a mayor and a town hall', 'a métro', 'a castle'], 0, L('le maire, la mairie.', 'thị trưởng, tòa thị chính.'), { optionsVi: ['một thị trưởng và một tòa thị chính', 'một tuyến tàu điện ngầm', 'một lâu đài'] }),
    ] },
  w09d04: { heading: L('Coin culture: famous street names', 'Góc văn hóa: những tên phố quen thuộc'),
    blocks: [p('In many French towns you find the same street names: « place de la République », « rue Victor-Hugo », « avenue Jean-Jaurès », « rue Pasteur ». They honour the Republic and great French figures — a writer, a politician, a scientist.', 'Ở nhiều thị trấn Pháp, bạn gặp những tên phố giống nhau: « place de la République », « rue Victor-Hugo », « avenue Jean-Jaurès », « rue Pasteur ». Chúng tôn vinh nền Cộng hòa và các vĩ nhân Pháp — một nhà văn, một chính khách, một nhà khoa học.')],
    questions: x => [
      mcq(`${x}-cc-q1`, 'vocabulary', 'culture', L('Victor Hugo, who gives his name to many streets, was…', 'Victor Hugo, người được đặt tên cho nhiều con phố, là…'), ['a writer', 'a footballer', 'a king'], 0, L('The author of Les Misérables.', 'Tác giả của Những người khốn khổ.'), { optionsVi: ['một nhà văn', 'một cầu thủ bóng đá', 'một vị vua'] }),
    ] },
  w09d05: { heading: L('Coin culture: city bikes', 'Góc văn hóa: xe đạp thành phố'),
    blocks: [p('Many French cities have self-service bikes: Lyon launched Vélo’v in 2005, and Paris launched Vélib’ in 2007. You take a bike at one station and leave it at another. Cycle lanes (« les pistes cyclables ») have multiplied in recent years.', 'Nhiều thành phố Pháp có xe đạp tự phục vụ: Lyon ra mắt Vélo’v năm 2005, và Paris ra mắt Vélib’ năm 2007. Bạn lấy xe ở một trạm và trả ở trạm khác. Làn đường dành cho xe đạp (« les pistes cyclables ») đã tăng nhanh trong những năm gần đây.')],
    questions: x => [
      mcq(`${x}-cc-q1`, 'vocabulary', 'culture', L('Vélo’v is the self-service bike system of…', 'Vélo’v là hệ thống xe đạp tự phục vụ của…'), ['Paris', 'Lyon', 'Nice'], 1, L('Lyon, 2005; Paris has Vélib’ (2007).', 'Lyon, 2005; Paris có Vélib’ (2007).')),
    ] },
  w09d06: { heading: L('Coin culture: Bordeaux, the Port of the Moon', 'Góc văn hóa: Bordeaux, Cảng Mặt Trăng'),
    blocks: [p('Bordeaux, in the south-west, is built along a curve of the river Garonne shaped like a crescent moon — hence its nickname « le port de la Lune ». Its eighteenth-century centre is on UNESCO’s World Heritage list (2007), and the region is famous for its wines.', 'Bordeaux, ở miền tây nam, được xây dọc theo một khúc quanh của sông Garonne có hình trăng lưỡi liềm — vì thế có biệt danh « le port de la Lune » (cảng Mặt Trăng). Khu trung tâm thế kỷ XVIII của thành phố nằm trong danh sách di sản thế giới UNESCO (2007), và vùng này nổi tiếng với rượu vang.')],
    questions: x => [
      mcq(`${x}-cc-q1`, 'vocabulary', 'culture', L('Bordeaux is nicknamed « le port de la Lune » because…', 'Bordeaux có biệt danh « le port de la Lune » vì…'), ['the river makes a curve like a crescent moon', 'it is open only at night', 'astronauts live there'], 0, L('The curve of the Garonne.', 'Khúc quanh của sông Garonne.'), { optionsVi: ['dòng sông uốn cong như trăng lưỡi liềm', 'nó chỉ mở cửa ban đêm', 'các phi hành gia sống ở đó'] }),
    ] },
};
