// « Coin culture » for Week 17 (added after Week 52; owner-approved, TASKS.md). Additive. AI-authored; not reviewed by a qualified teacher.
const { L, mcq } = require('../_lib');
const p = (en, vi) => ({ t: 'p', text: L(en, vi) });

module.exports = {
  w17d01: { heading: L('Coin culture: breakfast in a bowl', 'Góc văn hóa: bữa sáng trong chiếc bát'),
    blocks: [p('A traditional French breakfast is sweet and light: « des tartines » (slices of bread with butter and jam) and sometimes croissants on Sunday. Many people drink their coffee or hot chocolate in « un bol » (a bowl) and dip their bread in it.', 'Bữa sáng truyền thống của người Pháp ngọt và nhẹ: « des tartines » (lát bánh mì phết bơ và mứt) và đôi khi bánh sừng bò vào Chủ nhật. Nhiều người uống cà phê hoặc sô-cô-la nóng trong « un bol » (một chiếc bát) và nhúng bánh mì vào đó.')],
    questions: x => [
      mcq(`${x}-cc-q1`, 'vocabulary', 'culture', L('« Une tartine » is…', '« Une tartine » là…'), ['a slice of bread with butter or jam', 'a small tart', 'a cup of tea'], 0, L('Bread, butter, jam.', 'Bánh mì, bơ, mứt.'), { optionsVi: ['một lát bánh mì phết bơ hoặc mứt', 'một chiếc bánh tart nhỏ', 'một tách trà'] }),
    ] },
  w17d02: { heading: L('Coin culture: changing the clocks', 'Góc văn hóa: đổi giờ'),
    blocks: [p('Twice a year, France changes the time: on the last Sunday of March, clocks go forward one hour (« l’heure d’été », summer time); on the last Sunday of October, they go back one hour (« l’heure d’hiver »). That Sunday in October, on se repose une heure de plus !', 'Mỗi năm hai lần, nước Pháp đổi giờ: Chủ nhật cuối cùng của tháng ba, đồng hồ được chỉnh nhanh lên một tiếng (« l’heure d’été », giờ mùa hè); Chủ nhật cuối cùng của tháng mười, đồng hồ được chỉnh lùi một tiếng (« l’heure d’hiver »). Chủ nhật tháng mười đó, on se repose une heure de plus ! (người ta được nghỉ thêm một tiếng!)')],
    questions: x => [
      mcq(`${x}-cc-q1`, 'vocabulary', 'culture', L('On the last Sunday of March, French clocks…', 'Chủ nhật cuối tháng ba, đồng hồ ở Pháp…'), ['go forward one hour', 'go back one hour', 'do not change'], 0, L('Summer time begins.', 'Bắt đầu giờ mùa hè.'), { optionsVi: ['chỉnh nhanh lên một tiếng', 'chỉnh lùi một tiếng', 'không thay đổi'] }),
    ] },
  w17d03: { heading: L('Coin culture: a night without sleep', 'Góc văn hóa: một đêm không ngủ'),
    blocks: [p('Since 2002, Paris has organised « Nuit Blanche » once a year: for one night (now in early June), museums, churches and streets host free contemporary art until morning. Ce soir-là, on ne se couche pas !', 'Từ năm 2002, mỗi năm một lần Paris tổ chức « Nuit Blanche » (Đêm trắng): trong một đêm (nay là đầu tháng sáu), bảo tàng, nhà thờ và đường phố trưng bày nghệ thuật đương đại miễn phí đến sáng. Ce soir-là, on ne se couche pas ! (Tối hôm đó, không ai đi ngủ!)')],
    questions: x => [
      mcq(`${x}-cc-q1`, 'vocabulary', 'culture', L('« Nuit Blanche » in Paris is…', '« Nuit Blanche » ở Paris là…'), ['a night of free contemporary art', 'a night when it snows', 'a party for children only'], 0, L('Once a year, since 2002.', 'Mỗi năm một lần, từ năm 2002.'), { optionsVi: ['một đêm nghệ thuật đương đại miễn phí', 'một đêm có tuyết rơi', 'một bữa tiệc chỉ dành cho trẻ em'] }),
    ] },
  w17d04: { heading: L('Coin culture: « faire la grasse matinée »', 'Góc văn hóa: « ngủ nướng »'),
    blocks: [p('On Sunday, many French people like to « faire la grasse matinée » — literally « make the fat morning »: to stay in bed late. Hier, je me suis levé tard : j’ai fait la grasse matinée !', 'Vào Chủ nhật, nhiều người Pháp thích « faire la grasse matinée » — nghĩa đen là « làm buổi sáng béo »: nằm trên giường đến muộn. Hier, je me suis levé tard : j’ai fait la grasse matinée ! (Hôm qua tôi dậy muộn: tôi đã ngủ nướng!)')],
    questions: x => [
      mcq(`${x}-cc-q1`, 'vocabulary', 'culture', L('« Faire la grasse matinée » means…', '« Faire la grasse matinée » nghĩa là…'), ['to stay in bed late', 'to eat a big breakfast', 'to get up early'], 0, L('To have a lie-in.', 'Ngủ nướng.'), { optionsVi: ['nằm trên giường đến muộn', 'ăn sáng thật nhiều', 'dậy sớm'] }),
    ] },
  w17d05: { heading: L('Coin culture: savon de Marseille', 'Góc văn hóa: xà phòng Marseille'),
    blocks: [p('« Le savon de Marseille » is a traditional soap made with vegetable oils, often olive oil, in big cubes stamped with the name of the soap-maker. French beauty often values simple, natural products: « la beauté à la française » is about looking natural.', '« Le savon de Marseille » (xà phòng Marseille) là loại xà phòng truyền thống làm từ dầu thực vật, thường là dầu ô liu, đóng thành những khối vuông lớn in tên nhà sản xuất. Cái đẹp kiểu Pháp thường đề cao sản phẩm đơn giản, tự nhiên: « la beauté à la française » là vẻ đẹp tự nhiên.')],
    questions: x => [
      mcq(`${x}-cc-q1`, 'vocabulary', 'culture', L('Savon de Marseille is traditionally made with…', 'Xà phòng Marseille theo truyền thống được làm từ…'), ['vegetable oils such as olive oil', 'milk', 'sugar'], 0, L('Often olive oil.', 'Thường là dầu ô liu.'), { optionsVi: ['dầu thực vật như dầu ô liu', 'sữa', 'đường'] }),
    ] },
  w17d06: { heading: L('Coin culture: spa towns', 'Góc văn hóa: thị trấn suối khoáng'),
    blocks: [p('France has many spa towns (« les villes thermales »), such as Vichy and Évian, known for their mineral water. For a « cure thermale », people stay about three weeks to take baths and treatments; doctors can prescribe it.', 'Nước Pháp có nhiều thị trấn suối khoáng (« les villes thermales »), như Vichy và Évian, nổi tiếng với nước khoáng. Với một đợt « cure thermale » (chữa bệnh bằng nước khoáng), người ta ở lại khoảng ba tuần để tắm và trị liệu; bác sĩ có thể kê đơn cho việc này.')],
    questions: x => [
      mcq(`${x}-cc-q1`, 'vocabulary', 'culture', L('Vichy and Évian are known for…', 'Vichy và Évian nổi tiếng nhờ…'), ['their mineral water', 'their mountains of cheese', 'their castles'], 0, L('Spa towns.', 'Thị trấn suối khoáng.'), { optionsVi: ['nước khoáng', 'núi phô mai', 'lâu đài'] }),
    ] },
};
