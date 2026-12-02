// « Coin culture » for Week 4 (added after Week 52; owner-approved, TASKS.md). Additive. AI-authored; not reviewed by a qualified teacher.
const { L, mcq } = require('../_lib');
const p = (en, vi) => ({ t: 'p', text: L(en, vi) });

module.exports = {
  w04d01: { heading: L('Coin culture: la pétanque', 'Góc văn hóa: môn pétanque'),
    blocks: [p('In village squares and parks, people play « la pétanque »: you throw metal balls (« les boules ») as close as possible to a small wooden ball, « le cochonnet ». The game comes from Provence, in the south of France. On joue à la pétanque !', 'Ở quảng trường làng và công viên, người ta chơi « la pétanque »: ném những quả bóng kim loại (« les boules ») sao cho thật gần một quả bóng gỗ nhỏ, « le cochonnet ». Trò chơi này bắt nguồn từ vùng Provence, miền nam nước Pháp. On joue à la pétanque !')],
    questions: x => [
      mcq(`${x}-cc-q1`, 'vocabulary', 'culture', L('Pétanque comes from…', 'Môn pétanque bắt nguồn từ…'), ['Brittany', 'Provence', 'Alsace'], 1, L('The south of France: Provence.', 'Miền nam nước Pháp: Provence.')),
    ] },
  w04d02: { heading: L('Coin culture: le Tour de France', 'Góc văn hóa: Tour de France'),
    blocks: [p('Almost every summer since 1903 (except during the two world wars), mostly in July, the Tour de France cycling race has crossed the country for about three weeks. The leader wears the yellow jersey, « le maillot jaune ». Traditionally the race ends on the Champs-Élysées in Paris. Millions of people watch it by the roads.', 'Gần như mỗi mùa hè từ năm 1903 (trừ hai thời kỳ thế chiến), chủ yếu vào tháng bảy, cuộc đua xe đạp Tour de France đi qua khắp đất nước trong khoảng ba tuần. Người dẫn đầu mặc áo vàng, « le maillot jaune ». Theo truyền thống, cuộc đua kết thúc trên đại lộ Champs-Élysées ở Paris. Hàng triệu người xem dọc đường.')],
    questions: x => [
      mcq(`${x}-cc-q1`, 'vocabulary', 'culture', L('In the Tour de France, the leader wears…', 'Ở Tour de France, người dẫn đầu mặc…'), ['a yellow jersey', 'a blue jersey', 'a red cap'], 0, L('Le maillot jaune.', 'Áo vàng.'), { optionsVi: ['áo vàng', 'áo xanh', 'mũ đỏ'] }),
      mcq(`${x}-cc-q2`, 'vocabulary', 'culture', L('The Tour de France takes place in…', 'Tour de France diễn ra vào…'), ['January', 'July', 'October'], 1, L('Every July.', 'Mỗi tháng bảy.'), { optionsVi: ['tháng một', 'tháng bảy', 'tháng mười'] }),
    ] },
  w04d03: { heading: L('Coin culture: la Fête de la musique', 'Góc văn hóa: Ngày hội âm nhạc'),
    blocks: [p('Every 21 June, the first day of summer, France celebrates « la Fête de la musique », created in 1982. Amateur and professional musicians play for free in streets, squares and cafés until late at night. The idea has spread to many countries.', 'Mỗi ngày 21 tháng sáu, ngày đầu tiên của mùa hè, nước Pháp tổ chức « la Fête de la musique » (Ngày hội âm nhạc), ra đời năm 1982. Các nhạc công nghiệp dư và chuyên nghiệp chơi nhạc miễn phí trên phố, quảng trường và quán cà phê đến khuya. Ý tưởng này đã lan ra nhiều nước.')],
    questions: x => [
      mcq(`${x}-cc-q1`, 'vocabulary', 'culture', L('The Fête de la musique takes place on…', 'Ngày hội âm nhạc diễn ra vào…'), ['14 July', '21 June', '1 May'], 1, L('21 June, the first day of summer.', '21 tháng sáu, ngày đầu mùa hè.'), { optionsVi: ['14 tháng bảy', '21 tháng sáu', '1 tháng năm'] }),
    ] },
  w04d04: { heading: L('Coin culture: the 35-hour week', 'Góc văn hóa: tuần làm việc 35 giờ'),
    blocks: [p('In France, the legal working week is 35 hours, a rule introduced in 1998–2000 (the Aubry laws). Hours above it are paid as overtime or compensated with days off (« les RTT »). Employees also have at least five weeks of paid holiday a year (« les congés payés »).', 'Ở Pháp, thời gian làm việc theo luật là 35 giờ một tuần, quy định ra đời năm 1998–2000 (các luật Aubry). Số giờ vượt quá được trả như giờ làm thêm hoặc bù bằng ngày nghỉ (« les RTT »). Người lao động cũng có ít nhất năm tuần nghỉ phép có lương mỗi năm (« les congés payés »).')],
    questions: x => [
      mcq(`${x}-cc-q1`, 'vocabulary', 'culture', L('The legal working week in France is…', 'Thời gian làm việc theo luật ở Pháp là…'), ['35 hours', '40 hours', '30 hours'], 0, L('35 heures.', '35 giờ.'), { optionsVi: ['35 giờ', '40 giờ', '30 giờ'] }),
      mcq(`${x}-cc-q2`, 'vocabulary', 'culture', L('« Les congés payés » are…', '« Les congés payés » là…'), ['paid holidays', 'unpaid work', 'school exams'], 0, L('At least five weeks a year.', 'Ít nhất năm tuần mỗi năm.'), { optionsVi: ['kỳ nghỉ có lương', 'việc làm không lương', 'kỳ thi ở trường'] }),
    ] },
  w04d05: { heading: L('Coin culture: Sunday', 'Góc văn hóa: ngày Chủ nhật'),
    blocks: [p('In France, many shops are closed on Sunday, or open only in the morning — especially outside big cities. Bakeries and markets are often open on Sunday morning. Sunday is traditionally a day for family, walks and a long lunch.', 'Ở Pháp, nhiều cửa hàng đóng cửa vào Chủ nhật, hoặc chỉ mở buổi sáng — nhất là ngoài các thành phố lớn. Tiệm bánh và chợ thường mở sáng Chủ nhật. Theo truyền thống, Chủ nhật là ngày dành cho gia đình, đi dạo và bữa trưa kéo dài.')],
    questions: x => [
      mcq(`${x}-cc-q1`, 'vocabulary', 'culture', L('On Sunday afternoon in a small French town, many shops are…', 'Chiều Chủ nhật ở một thị trấn nhỏ của Pháp, nhiều cửa hàng…'), ['open all night', 'closed', 'free'], 1, L('Sunday: a day of rest for many shops.', 'Chủ nhật: ngày nghỉ của nhiều cửa hàng.'), { optionsVi: ['mở cả đêm', 'đóng cửa', 'miễn phí'] }),
    ] },
  w04d06: { heading: L('Coin culture: four weeks of savoir-vivre', 'Góc văn hóa: bốn tuần phép lịch sự'),
    blocks: [p('A small summary of French savoir-vivre (good manners): say « Bonjour » when you come in; choose tu or vous carefully; shake hands at work, « la bise » with friends; arrive a little late for dinner at someone’s home, but on time at work.', 'Tóm tắt nhỏ về phép lịch sự kiểu Pháp (savoir-vivre): chào « Bonjour » khi bước vào; chọn tu hay vous cẩn thận; bắt tay ở chỗ làm, « la bise » với bạn bè; đến muộn một chút khi ăn tối ở nhà người khác, nhưng đúng giờ ở chỗ làm.')],
    questions: x => [
      mcq(`${x}-cc-q1`, 'vocabulary', 'culture', L('Which is NOT French savoir-vivre?', 'Điều nào KHÔNG phải phép lịch sự kiểu Pháp?'), ['saying « Bonjour » in a shop', 'using tu with an older stranger', 'shaking hands at work'], 1, L('Older strangers: vous.', 'Người lạ lớn tuổi: vous.'), { optionsVi: ['chào « Bonjour » trong cửa hàng', 'xưng tu với người lạ lớn tuổi', 'bắt tay ở chỗ làm'] }),
    ] },
};
