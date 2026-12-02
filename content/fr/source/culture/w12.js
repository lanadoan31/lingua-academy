// « Coin culture » for Week 12 (added after Week 52; owner-approved, TASKS.md). Additive. AI-authored; not reviewed by a qualified teacher.
const { L, mcq } = require('../_lib');
const p = (en, vi) => ({ t: 'p', text: L(en, vi) });

module.exports = {
  w12d01: { heading: L('Coin culture: the Louvre', 'Góc văn hóa: bảo tàng Louvre'),
    blocks: [p('The Louvre was a royal palace before it became a museum, opened to the public in 1793, during the Revolution. It is one of the most visited museums in the world. Its glass pyramid, by the architect I. M. Pei, was inaugurated in 1989.', 'Louvre từng là một cung điện hoàng gia trước khi trở thành bảo tàng, mở cửa cho công chúng năm 1793, thời Cách mạng. Đây là một trong những bảo tàng được tham quan nhiều nhất thế giới. Kim tự tháp kính của nó, do kiến trúc sư I. M. Pei thiết kế, được khánh thành năm 1989.')],
    questions: x => [
      mcq(`${x}-cc-q1`, 'vocabulary', 'culture', L('Before it was a museum, the Louvre was…', 'Trước khi là bảo tàng, Louvre là…'), ['a royal palace', 'a railway station', 'a school'], 0, L('A royal palace.', 'Một cung điện hoàng gia.'), { optionsVi: ['một cung điện hoàng gia', 'một nhà ga', 'một trường học'] }),
    ] },
  w12d02: { heading: L('Coin culture: the TGV', 'Góc văn hóa: tàu cao tốc TGV'),
    blocks: [p('The TGV (« train à grande vitesse », high-speed train) started service in 1981 between Paris and Lyon. Today it links many French cities at up to 320 km/h. In stations, listen for announcements such as « Le train à destination de Lyon partira voie 7 ».', 'TGV (« train à grande vitesse », tàu cao tốc) bắt đầu chạy năm 1981 giữa Paris và Lyon. Ngày nay nó nối nhiều thành phố Pháp với tốc độ lên đến 320 km/h. Ở nhà ga, hãy chú ý những thông báo như « Le train à destination de Lyon partira voie 7 » (tàu đi Lyon sẽ khởi hành ở đường ray số 7).')],
    questions: x => [
      mcq(`${x}-cc-q1`, 'vocabulary', 'culture', L('The first TGV line linked Paris and…', 'Tuyến TGV đầu tiên nối Paris với…'), ['Lyon', 'Marseille', 'Lille'], 0, L('Paris–Lyon, 1981.', 'Paris–Lyon, 1981.')),
    ] },
  w12d03: { heading: L('Coin culture: la carte Vitale', 'Góc văn hóa: thẻ bảo hiểm y tế « carte Vitale »'),
    blocks: [p('In France, the green « carte Vitale » proves that you are covered by public health insurance (« la Sécurité sociale »). You show it at the doctor’s and at the pharmacy, and part of the cost is reimbursed automatically.', 'Ở Pháp, « carte Vitale » màu xanh lá chứng minh bạn có bảo hiểm y tế công (« la Sécurité sociale »). Bạn xuất trình thẻ ở phòng khám và ở hiệu thuốc, và một phần chi phí được hoàn trả tự động.')],
    questions: x => [
      mcq(`${x}-cc-q1`, 'vocabulary', 'culture', L('You show « la carte Vitale »…', 'Bạn xuất trình « la carte Vitale »…'), ['at the doctor’s and the pharmacy', 'at the cinema', 'on the train'], 0, L('Health insurance card.', 'Thẻ bảo hiểm y tế.'), { optionsVi: ['ở phòng khám và hiệu thuốc', 'ở rạp chiếu phim', 'trên tàu'] }),
    ] },
  w12d04: { heading: L('Coin culture: a postcard from Nice', 'Góc văn hóa: bưu thiếp từ Nice'),
    blocks: [p('In Nice, on the Côte d’Azur, a long seafront walk runs along the Baie des Anges: « la promenade des Anglais », named after the English visitors who spent their winters there in the nineteenth century. In 2021, Nice was added to UNESCO’s World Heritage list as a winter resort town of the Riviera.', 'Ở Nice, trên bờ biển Côte d’Azur, một con đường dạo bộ dài chạy dọc vịnh Thiên Thần (Baie des Anges): « la promenade des Anglais », mang tên những du khách người Anh đến nghỉ đông ở đây vào thế kỷ XIX. Năm 2021, Nice được UNESCO ghi danh di sản thế giới với tư cách thành phố nghỉ dưỡng mùa đông của vùng Riviera.')],
    questions: x => [
      mcq(`${x}-cc-q1`, 'vocabulary', 'culture', L('« La promenade des Anglais » is named after…', '« La promenade des Anglais » được đặt theo tên…'), ['English winter visitors of the nineteenth century', 'an English king', 'an English football team'], 0, L('The English who wintered in Nice.', 'Những người Anh đến Nice nghỉ đông.'), { optionsVi: ['những du khách người Anh nghỉ đông thế kỷ XIX', 'một vị vua Anh', 'một đội bóng đá Anh'] }),
    ] },
  w12d05: { heading: L('Coin culture: public holidays', 'Góc văn hóa: các ngày nghỉ lễ'),
    blocks: [p('France has eleven public holidays (« jours fériés ») — thirteen in Alsace-Moselle — including 1 January, Easter Monday, 1 May, 8 May (end of the Second World War in Europe), 14 July, 15 August, 1 November, 11 November (Armistice of 1918) and 25 December. When a holiday falls on a Thursday, some people « font le pont » (« make the bridge ») and take Friday off too.', 'Nước Pháp có mười một ngày nghỉ lễ (« jours fériés ») — mười ba ngày ở Alsace-Moselle — trong đó có 1 tháng một, thứ Hai Phục sinh, 1 tháng năm, 8 tháng năm (kết thúc Thế chiến II ở châu Âu), 14 tháng bảy, 15 tháng tám, 1 tháng mười một, 11 tháng mười một (Đình chiến 1918) và 25 tháng mười hai. Khi ngày lễ rơi vào thứ Năm, một số người « font le pont » (« bắc cầu ») và nghỉ luôn thứ Sáu.')],
    questions: x => [
      mcq(`${x}-cc-q1`, 'vocabulary', 'culture', L('« Faire le pont » means…', '« Faire le pont » nghĩa là…'), ['to take an extra day off between a holiday and the weekend', 'to build a bridge', 'to cross a river'], 0, L('A long weekend.', 'Một kỳ nghỉ cuối tuần dài.'), { optionsVi: ['nghỉ thêm một ngày giữa ngày lễ và cuối tuần', 'xây một cây cầu', 'qua sông'] }),
      mcq(`${x}-cc-q2`, 'vocabulary', 'culture', L('11 November recalls…', 'Ngày 11 tháng mười một gợi nhớ…'), ['the Armistice of 1918', 'the storming of the Bastille', 'the first TGV'], 0, L('The end of the fighting of the First World War.', 'Kết thúc giao tranh của Thế chiến I.'), { optionsVi: ['cuộc Đình chiến năm 1918', 'cuộc tấn công ngục Bastille', 'chuyến TGV đầu tiên'] }),
    ] },
  w12d06: { heading: L('Coin culture: twelve weeks of France', 'Góc văn hóa: mười hai tuần về nước Pháp'),
    blocks: [p('After twelve weeks, you know some keys to France: la bise and the handshake, tu and vous, « Bonjour, madame », the 14th of July, the tricolour flag, the weekly market, the long Sunday lunch, and a dish for each region. In the next stages, you will discover French history, art and debates in French.', 'Sau mười hai tuần, bạn đã biết vài chìa khóa để hiểu nước Pháp: la bise và cái bắt tay, tu và vous, « Bonjour, madame », ngày 14 tháng bảy, lá cờ ba màu, phiên chợ hằng tuần, bữa trưa Chủ nhật kéo dài, và mỗi vùng một món ăn. Ở các giai đoạn tiếp theo, bạn sẽ khám phá lịch sử, nghệ thuật và những cuộc tranh luận của nước Pháp bằng tiếng Pháp.')],
    questions: x => [
      mcq(`${x}-cc-q1`, 'vocabulary', 'culture', L('Which is a regional dish of Alsace?', 'Món nào là đặc sản của vùng Alsace?'), ['la bouillabaisse', 'la choucroute', 'les crêpes'], 1, L('Week 8.', 'Tuần 8.')),
      mcq(`${x}-cc-q2`, 'vocabulary', 'culture', L('With an older stranger, you use…', 'Với một người lạ lớn tuổi, bạn dùng…'), ['tu', 'vous'], 1, L('Week 1.', 'Tuần 1.')),
    ] },
};
