// « Coin culture » for Week 3 (added after Week 52; owner-approved, TASKS.md). Additive. AI-authored; not reviewed by a qualified teacher.
const { L, mcq } = require('../_lib');
const p = (en, vi) => ({ t: 'p', text: L(en, vi) });

module.exports = {
  w03d01: { heading: L('Coin culture: Paris in twenty pieces', 'Góc văn hóa: Paris chia làm hai mươi'),
    blocks: [p('Paris is divided into twenty « arrondissements » (districts). They are numbered from the centre, turning in a spiral like a snail shell (« un escargot »): the 1st is around the Louvre, the 20th is in the east. Parisians often say « J’habite dans le 11e » (the eleventh).', 'Paris được chia thành hai mươi « arrondissements » (quận). Các quận được đánh số từ trung tâm, xoay theo hình xoắn ốc như vỏ ốc sên (« un escargot »): quận 1 ở quanh bảo tàng Louvre, quận 20 ở phía đông. Người Paris hay nói « J’habite dans le 11e » (tôi sống ở quận 11).')],
    questions: x => [
      mcq(`${x}-cc-q1`, 'vocabulary', 'culture', L('How many arrondissements does Paris have?', 'Paris có bao nhiêu quận (arrondissements)?'), ['12', '20', '30'], 1, L('Twenty, in a spiral.', 'Hai mươi, xếp hình xoắn ốc.')),
    ] },
  w03d02: { heading: L('Coin culture: « les Bleus »', 'Góc văn hóa: « les Bleus »'),
    blocks: [p('The French national football team is nicknamed « les Bleus » (the Blues), because of the colour of its shirts. It won the World Cup in 1998 and 2018. The women’s team is « les Bleues » — with an -e, because the players are women.', 'Đội tuyển bóng đá quốc gia Pháp có biệt danh là « les Bleus » (những người áo xanh), vì màu áo đấu. Đội đã vô địch World Cup năm 1998 và 2018. Đội tuyển nữ là « les Bleues » — có thêm -e, vì các cầu thủ là nữ.')],
    questions: x => [
      mcq(`${x}-cc-q1`, 'vocabulary', 'culture', L('Why does the women’s team write « les Bleues » with -es?', 'Vì sao đội tuyển nữ viết « les Bleues » có -es?'), ['feminine and plural', 'it is a mistake', 'it is English'], 0, L('Agreement: feminine (-e) and plural (-s).', 'Hợp giống số: giống cái (-e) và số nhiều (-s).'), { optionsVi: ['giống cái và số nhiều', 'đó là một lỗi', 'đó là tiếng Anh'] }),
      mcq(`${x}-cc-q2`, 'vocabulary', 'culture', L('France won the men’s football World Cup in 1998 and in…', 'Pháp vô địch World Cup bóng đá nam năm 1998 và năm…'), ['2006', '2018', '2022'], 1, L('1998 and 2018.', '1998 và 2018.')),
    ] },
  w03d03: { heading: L('Coin culture: a Haussmann building', 'Góc văn hóa: tòa nhà kiểu Haussmann'),
    blocks: [p('Many Paris buildings with cream-coloured stone and long balconies date from the great works of the Second Empire, led by Baron Haussmann in the 1850s and 1860s under Napoléon III. Wide avenues replaced many narrow medieval streets. A « haussmannien » flat often has high ceilings, mouldings and a parquet floor.', 'Nhiều tòa nhà ở Paris bằng đá màu kem và có ban công dài có từ những công trình lớn thời Đệ nhị Đế chế, do Nam tước Haussmann chỉ đạo trong thập niên 1850 và 1860 dưới thời Napoléon III. Những đại lộ rộng đã thay thế nhiều con phố hẹp thời Trung Cổ. Một căn hộ kiểu « haussmannien » thường có trần cao, phào chỉ và sàn gỗ.')],
    questions: x => [
      mcq(`${x}-cc-q1`, 'vocabulary', 'culture', L('Who led the great works that gave Paris its wide avenues in the 1850s–1860s?', 'Ai chỉ đạo những công trình lớn mang lại cho Paris các đại lộ rộng trong thập niên 1850–1860?'), ['Baron Haussmann', 'Gustave Eiffel', 'Louis XIV'], 0, L('Haussmann, under Napoléon III.', 'Haussmann, dưới thời Napoléon III.')),
    ] },
  w03d04: { heading: L('Coin culture: Marianne', 'Góc văn hóa: Marianne'),
    blocks: [p('Marianne, a woman wearing a red cap (« le bonnet phrygien »), is a symbol of the French Republic. You can see her face on stamps, on euro coins minted in France and as a bust in most town halls (« la mairie »).', 'Marianne, một người phụ nữ đội chiếc mũ đỏ (« le bonnet phrygien »), là biểu tượng của nước Cộng hòa Pháp. Bạn có thể thấy gương mặt bà trên tem thư, trên những đồng euro đúc ở Pháp và qua bức tượng bán thân ở hầu hết các tòa thị chính (« la mairie »).')],
    questions: x => [
      mcq(`${x}-cc-q1`, 'vocabulary', 'culture', L('Marianne is…', 'Marianne là…'), ['a queen of France', 'a symbol of the Republic', 'a famous singer'], 1, L('A symbol, not a real person.', 'Một biểu tượng, không phải người thật.'), { optionsVi: ['một nữ hoàng nước Pháp', 'một biểu tượng của nền Cộng hòa', 'một ca sĩ nổi tiếng'] }),
    ] },
  w03d05: { heading: L('Coin culture: the flea market of Saint-Ouen', 'Góc văn hóa: chợ đồ cũ Saint-Ouen'),
    blocks: [p('Just north of Paris, the « Puces de Saint-Ouen » is one of the largest antique and second-hand markets in the world, open at weekends. At a flea market (« les puces »), you can try to bargain: « Vous me faites un prix ? » (Can you give me a better price?). In ordinary shops, prices are fixed.', 'Ngay phía bắc Paris, « Puces de Saint-Ouen » là một trong những chợ đồ cổ và đồ cũ lớn nhất thế giới, mở cửa vào cuối tuần. Ở chợ đồ cũ (« les puces »), bạn có thể thử mặc cả: « Vous me faites un prix ? » (Anh/chị bớt cho tôi được không?). Ở các cửa hàng bình thường, giá cố định.')],
    questions: x => [
      mcq(`${x}-cc-q1`, 'vocabulary', 'culture', L('Where can you try to bargain in France?', 'Ở Pháp, bạn có thể thử mặc cả ở đâu?'), ['at a flea market', 'in a supermarket', 'at the pharmacy'], 0, L('Les puces: yes; ordinary shops: no.', 'Chợ đồ cũ: được; cửa hàng thường: không.'), { optionsVi: ['ở chợ đồ cũ', 'ở siêu thị', 'ở hiệu thuốc'] }),
    ] },
  w03d06: { heading: L('Coin culture: the vide-grenier', 'Góc văn hóa: chợ phiên đồ cũ « vide-grenier »'),
    blocks: [p('On spring and summer Sundays, many villages and neighbourhoods organise a « vide-grenier » (literally « empty the attic »): residents sell their old things on stands in the street. It is a friendly way to find cheap books, toys and furniture.', 'Vào các ngày Chủ nhật mùa xuân và mùa hè, nhiều làng và khu phố tổ chức « vide-grenier » (nghĩa đen là « dọn trống gác mái »): cư dân bày bán đồ cũ của mình trên các quầy ngoài phố. Đó là cách thân thiện để tìm sách, đồ chơi và đồ nội thất giá rẻ.')],
    questions: x => [
      mcq(`${x}-cc-q1`, 'vocabulary', 'culture', L('At a « vide-grenier », people…', 'Ở một « vide-grenier », mọi người…'), ['sell their old things in the street', 'clean the town hall', 'visit a museum'], 0, L('Literally: empty the attic.', 'Nghĩa đen: dọn trống gác mái.'), { optionsVi: ['bán đồ cũ của mình ngoài phố', 'dọn dẹp tòa thị chính', 'tham quan bảo tàng'] }),
    ] },
};
