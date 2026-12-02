// « Coin culture » for Week 21 (added after Week 52; owner-approved, TASKS.md). Additive. AI-authored; not reviewed by a qualified teacher.
const { L, mcq } = require('../_lib');
const p = (en, vi) => ({ t: 'p', text: L(en, vi) });

module.exports = {
  w21d01: { heading: L('Coin culture: les dragées', 'Góc văn hóa: kẹo hạnh nhân « dragées »'),
    blocks: [p('At French baptisms and weddings, guests receive small bags of « dragées »: almonds covered in hard sugar, white, pink or blue. The town of Verdun, in Lorraine, has made them for centuries. On les offre aux invités — we offer them to the guests.', 'Ở lễ rửa tội và đám cưới của người Pháp, khách được tặng những túi nhỏ đựng « dragées »: hạt hạnh nhân bọc đường cứng, màu trắng, hồng hoặc xanh. Thị trấn Verdun, vùng Lorraine, đã làm loại kẹo này từ nhiều thế kỷ. On les offre aux invités — chúng tôi tặng chúng cho khách.')],
    questions: x => [
      mcq(`${x}-cc-q1`, 'vocabulary', 'culture', L('Dragées are offered at…', 'Kẹo dragées được tặng trong…'), ['baptisms and weddings', 'football matches', 'exams'], 0, L('Sugared almonds for guests.', 'Hạnh nhân bọc đường cho khách.'), { optionsVi: ['lễ rửa tội và đám cưới', 'trận bóng đá', 'kỳ thi'] }),
    ] },
  w21d02: { heading: L('Coin culture: la Fête des voisins', 'Góc văn hóa: Ngày hội hàng xóm'),
    blocks: [p('Created in Paris in 1999, « la Fête des voisins » (Neighbours’ Day) takes place once a year, at the end of spring: neighbours share a drink and food in the courtyard or the street. It is a good occasion to meet the people who live next door — and to surprise them!', 'Ra đời ở Paris năm 1999, « la Fête des voisins » (Ngày hội hàng xóm) diễn ra mỗi năm một lần, vào cuối mùa xuân: hàng xóm cùng ăn uống trong sân hoặc ngoài phố. Đó là dịp tốt để làm quen với người sống bên cạnh — và tạo bất ngờ cho họ!')],
    questions: x => [
      mcq(`${x}-cc-q1`, 'vocabulary', 'culture', L('« La Fête des voisins » is a day to…', '« La Fête des voisins » là ngày để…'), ['share a drink and food with your neighbours', 'move house', 'clean the street'], 0, L('Since 1999.', 'Từ năm 1999.'), { optionsVi: ['cùng ăn uống với hàng xóm', 'chuyển nhà', 'dọn dẹp đường phố'] }),
    ] },
  w21d03: { heading: L('Coin culture: grandparents', 'Góc văn hóa: ông bà'),
    blocks: [p('French children call their grandparents « papi » and « mamie » (or « pépé » and « mémé »). France also celebrates « la fête des Grands-Mères » on the first Sunday of March. Je lui téléphone le dimanche : I phone her on Sundays.', 'Trẻ em Pháp gọi ông bà là « papi » và « mamie » (hoặc « pépé » và « mémé »). Nước Pháp cũng có « la fête des Grands-Mères » (Ngày của Bà) vào Chủ nhật đầu tiên của tháng ba. Je lui téléphone le dimanche : tôi gọi điện cho bà vào Chủ nhật.')],
    questions: x => [
      mcq(`${x}-cc-q1`, 'vocabulary', 'culture', L('French children often call their grandmother…', 'Trẻ em Pháp thường gọi bà là…'), ['mamie', 'tata', 'marraine'], 0, L('papi, mamie.', 'papi, mamie.')),
    ] },
  w21d04: { heading: L('Coin culture: a little thank-you note', 'Góc văn hóa: lời cảm ơn nhỏ'),
    blocks: [p('After a dinner at someone’s home, good manners (« le savoir-vivre ») say you should thank your hosts the next day: a short message, a phone call or a card. « Merci encore pour cette délicieuse soirée ! » Je les ai remerciés : I thanked them.', 'Sau bữa tối ở nhà ai đó, phép lịch sự (« le savoir-vivre ») khuyên bạn cảm ơn chủ nhà vào hôm sau: một tin nhắn ngắn, một cuộc gọi hay một tấm thiệp. « Merci encore pour cette délicieuse soirée ! » (Cảm ơn lần nữa vì buổi tối tuyệt vời!) Je les ai remerciés : tôi đã cảm ơn họ.')],
    questions: x => [
      mcq(`${x}-cc-q1`, 'vocabulary', 'culture', L('After a dinner at someone’s home, it is polite to…', 'Sau bữa tối ở nhà ai đó, lịch sự là…'), ['thank them the next day', 'say nothing', 'send the bill'], 0, L('A short message is enough.', 'Một tin nhắn ngắn là đủ.'), { optionsVi: ['cảm ơn họ vào hôm sau', 'không nói gì', 'gửi hóa đơn'] }),
    ] },
  w21d05: { heading: L('Coin culture: « Santé ! » — look in the eyes', 'Góc văn hóa: « Santé ! » — nhìn vào mắt'),
    blocks: [p('When French people clink glasses (« trinquer »), they say « Santé ! » or « Tchin-tchin ! » and look each other in the eyes. A popular superstition says that if you don’t, you will have bad luck… In a big group, you don’t need to clink with everyone.', 'Khi người Pháp chạm ly (« trinquer »), họ nói « Santé ! » hoặc « Tchin-tchin ! » và nhìn vào mắt nhau. Một mê tín phổ biến cho rằng nếu không làm vậy, bạn sẽ gặp xui xẻo… Trong một nhóm đông, bạn không cần chạm ly với từng người.')],
    questions: x => [
      mcq(`${x}-cc-q1`, 'vocabulary', 'culture', L('When clinking glasses, French people say…', 'Khi chạm ly, người Pháp nói…'), ['Santé !', 'Bon voyage !', 'Au secours !'], 0, L('Santé ! or Tchin-tchin !', 'Santé ! hoặc Tchin-tchin !')),
    ] },
  w21d06: { heading: L('Coin culture: under the mistletoe', 'Góc văn hóa: dưới cành tầm gửi'),
    blocks: [p('On New Year’s Eve, « la Saint-Sylvestre » (31 December), many French people celebrate with friends. At midnight, they kiss and wish « Bonne année ! », sometimes under a branch of mistletoe (« le gui »), a tradition said to bring luck. People send good wishes (« les vœux ») all through January.', 'Đêm giao thừa, « la Saint-Sylvestre » (31 tháng mười hai), nhiều người Pháp ăn mừng cùng bạn bè. Lúc nửa đêm, họ hôn nhau và chúc « Bonne année ! » (Chúc mừng năm mới!), đôi khi dưới một cành tầm gửi (« le gui »), một tục lệ được cho là mang lại may mắn. Người ta gửi lời chúc (« les vœux ») suốt cả tháng một.')],
    questions: x => [
      mcq(`${x}-cc-q1`, 'vocabulary', 'culture', L('« La Saint-Sylvestre » is…', '« La Saint-Sylvestre » là…'), ['31 December, New Year’s Eve', '14 July', '1 May'], 0, L('At midnight: Bonne année !', 'Nửa đêm: Bonne année !'), { optionsVi: ['31 tháng mười hai, đêm giao thừa', '14 tháng bảy', '1 tháng năm'] }),
    ] },
};
