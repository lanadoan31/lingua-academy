// « Coin culture » for Week 11 (added after Week 52; owner-approved, TASKS.md). Additive. AI-authored; not reviewed by a qualified teacher.
const { L, mcq } = require('../_lib');
const p = (en, vi) => ({ t: 'p', text: L(en, vi) });

module.exports = {
  w11d01: { heading: L('Coin culture: « les grandes vacances »', 'Góc văn hóa: kỳ nghỉ hè dài « les grandes vacances »'),
    blocks: [p('In France, the summer school holidays (« les grandes vacances ») last about two months, in July and August. Many families leave at the same time, and the busiest days on the roads are announced in advance. In August, some small shops and restaurants close for « la fermeture annuelle ».', 'Ở Pháp, kỳ nghỉ hè của học sinh (« les grandes vacances ») kéo dài khoảng hai tháng, vào tháng bảy và tháng tám. Nhiều gia đình đi nghỉ cùng lúc, và những ngày đường sá đông nhất được báo trước. Vào tháng tám, một số cửa hàng nhỏ và nhà hàng đóng cửa vì « la fermeture annuelle » (nghỉ hằng năm).')],
    questions: x => [
      mcq(`${x}-cc-q1`, 'vocabulary', 'culture', L('« Les grandes vacances » are in…', '« Les grandes vacances » vào…'), ['July and August', 'December', 'April only'], 0, L('About two months in summer.', 'Khoảng hai tháng mùa hè.'), { optionsVi: ['tháng bảy và tháng tám', 'tháng mười hai', 'chỉ tháng tư'] }),
    ] },
  w11d02: { heading: L('Coin culture: one country, several climates', 'Góc văn hóa: một đất nước, nhiều khí hậu'),
    blocks: [p('France has several climates: mild and rainy in the west (Brittany), hot and dry summers by the Mediterranean (Provence), cold winters in the east and in the mountains. Mont Blanc, in the Alps, is the highest mountain in western Europe: more than 4,800 metres.', 'Nước Pháp có nhiều kiểu khí hậu: ôn hòa và nhiều mưa ở phía tây (Bretagne), mùa hè nóng và khô bên bờ Địa Trung Hải (Provence), mùa đông lạnh ở phía đông và vùng núi. Núi Mont Blanc, trên dãy Alps, là ngọn núi cao nhất Tây Âu: hơn 4.800 mét.')],
    questions: x => [
      mcq(`${x}-cc-q1`, 'vocabulary', 'culture', L('The highest mountain in western Europe is…', 'Ngọn núi cao nhất Tây Âu là…'), ['Mont Blanc', 'Mont Ventoux', 'Mont-Saint-Michel'], 0, L('Mont Blanc, in the Alps.', 'Mont Blanc, trên dãy Alps.')),
      mcq(`${x}-cc-q2`, 'vocabulary', 'culture', L('Where are summers hot and dry?', 'Ở đâu mùa hè nóng và khô?'), ['in Brittany', 'by the Mediterranean', 'in the Alps'], 1, L('Provence, the Mediterranean coast.', 'Provence, bờ biển Địa Trung Hải.'), { optionsVi: ['ở Bretagne', 'bên bờ Địa Trung Hải', 'trên dãy Alps'] }),
    ] },
  w11d03: { heading: L('Coin culture: little polite formulas', 'Góc văn hóa: những câu lịch sự nhỏ'),
    blocks: [p('Some short formulas are used every day: « Bon appétit ! » before eating, « Santé ! » when raising a glass, « À vos souhaits ! » when someone sneezes, « Bonne journée ! » when you leave a shop during the day and « Bonne soirée ! » in the evening.', 'Một số câu ngắn được dùng hằng ngày: « Bon appétit ! » trước khi ăn, « Santé ! » khi nâng ly, « À vos souhaits ! » khi ai đó hắt hơi, « Bonne journée ! » khi rời cửa hàng vào ban ngày và « Bonne soirée ! » vào buổi tối.')],
    questions: x => [
      mcq(`${x}-cc-q1`, 'vocabulary', 'culture', L('Someone sneezes. You say…', 'Ai đó hắt hơi. Bạn nói…'), ['Santé !', 'À vos souhaits !', 'Bon appétit !'], 1, L('À vos souhaits !', 'À vos souhaits !')),
    ] },
  w11d04: { heading: L('Coin culture: what to bring', 'Góc văn hóa: mang gì khi được mời'),
    blocks: [p('Invited to someone’s home? People usually bring flowers, a bottle of wine, chocolates or a dessert. Avoid chrysanthemums: in France they are the flowers of cemeteries, used for « la Toussaint » (1 November).', 'Được mời đến nhà ai đó? Người ta thường mang hoa, một chai rượu vang, sô-cô-la hoặc món tráng miệng. Tránh hoa cúc: ở Pháp, đó là hoa của nghĩa trang, dùng vào dịp « la Toussaint » (lễ Các Thánh, 1 tháng mười một).')],
    questions: x => [
      mcq(`${x}-cc-q1`, 'vocabulary', 'culture', L('Which flowers should you NOT bring to a dinner in France?', 'Bạn KHÔNG nên mang hoa nào đến bữa tối ở Pháp?'), ['roses', 'tulips', 'chrysanthemums'], 2, L('Chrysanthemums are for cemeteries.', 'Hoa cúc dành cho nghĩa trang.'), { optionsVi: ['hoa hồng', 'hoa tulip', 'hoa cúc'] }),
    ] },
  w11d05: { heading: L('Coin culture: meeting at the Luxembourg', 'Góc văn hóa: hẹn nhau ở vườn Luxembourg'),
    blocks: [p('In Paris, the Jardin du Luxembourg is a favourite place to meet, read or sit in its famous green metal chairs. The palace in the garden houses the French Senate. Children sail small wooden boats on its central pond.', 'Ở Paris, vườn Luxembourg là nơi được yêu thích để hẹn gặp, đọc sách hay ngồi trên những chiếc ghế sắt màu xanh nổi tiếng. Cung điện trong vườn là trụ sở Thượng viện Pháp. Trẻ em thả những chiếc thuyền gỗ nhỏ trên hồ nước ở giữa vườn.')],
    questions: x => [
      mcq(`${x}-cc-q1`, 'vocabulary', 'culture', L('The palace in the Jardin du Luxembourg houses…', 'Cung điện trong vườn Luxembourg là trụ sở của…'), ['the Senate', 'the President', 'a railway station'], 0, L('Le Sénat.', 'Thượng viện.'), { optionsVi: ['Thượng viện', 'Tổng thống', 'một nhà ga'] }),
    ] },
  w11d06: { heading: L('Coin culture: Christmas and the Epiphany', 'Góc văn hóa: Giáng sinh và lễ Hiển Linh'),
    blocks: [p('On 24 December, many French families share « le réveillon », a long festive dinner, and finish with « la bûche de Noël », a cake shaped like a log. In January, for the Epiphany, people share « la galette des rois »: whoever finds the small charm (« la fève ») inside becomes king or queen and wears a paper crown.', 'Ngày 24 tháng mười hai, nhiều gia đình Pháp cùng ăn « le réveillon », bữa tối lễ hội kéo dài, và kết thúc bằng « la bûche de Noël », chiếc bánh hình khúc gỗ. Vào tháng một, dịp lễ Hiển Linh, người ta cùng ăn « la galette des rois »: ai tìm được vật nhỏ (« la fève ») trong bánh sẽ thành vua hoặc hoàng hậu và đội vương miện giấy.')],
    questions: x => [
      mcq(`${x}-cc-q1`, 'vocabulary', 'culture', L('In « la galette des rois », the person who finds « la fève »…', 'Trong « la galette des rois », người tìm thấy « la fève »…'), ['pays for the cake', 'becomes king or queen', 'must sing'], 1, L('And wears a paper crown.', 'Và đội vương miện giấy.'), { optionsVi: ['trả tiền bánh', 'thành vua hoặc hoàng hậu', 'phải hát'] }),
    ] },
};
