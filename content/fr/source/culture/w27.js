// « Coin culture » for Week 27 (added after Week 52; owner-approved, TASKS.md). Additive. AI-authored; not reviewed by a qualified teacher.
const { L, mcq } = require('../_lib');
const p = (en, vi) => ({ t: 'p', text: L(en, vi) });

module.exports = {
  w27d01: { heading: L('Coin culture: the postman’s dream palace', 'Góc văn hóa: cung điện mơ ước của bác đưa thư'),
    blocks: [p('Ferdinand Cheval, a country postman in the Drôme, picked up stones on his rounds and built, alone, a fantastic palace in his garden at Hauterives: « le Palais idéal du facteur Cheval ». It took him thirty-three years (1879–1912). Et toi, tu pourrais construire un palais tout seul ?', 'Ferdinand Cheval, một bác đưa thư nông thôn ở vùng Drôme, nhặt đá trên những chuyến đưa thư và một mình xây một cung điện kỳ ảo trong vườn nhà ở Hauterives: « le Palais idéal du facteur Cheval » (Cung điện lý tưởng của bác đưa thư Cheval). Ông mất ba mươi ba năm (1879–1912). Et toi, tu pourrais construire un palais tout seul ? (Còn bạn, bạn có thể một mình xây một cung điện không?)')],
    questions: x => [
      mcq(`${x}-cc-q1`, 'vocabulary', 'culture', L('Ferdinand Cheval, who built the « Palais idéal », was…', 'Ferdinand Cheval, người xây « Palais idéal », là…'), ['a postman', 'a king', 'an architect'], 0, L('Thirty-three years of work, alone.', 'Ba mươi ba năm làm việc, một mình.'), { optionsVi: ['một người đưa thư', 'một vị vua', 'một kiến trúc sư'] }),
    ] },
  w27d02: { heading: L('Coin culture: the tunnel under the sea', 'Góc văn hóa: đường hầm dưới biển'),
    blocks: [p('For two centuries, people dreamed of a tunnel between France and England. It opened in 1994: the Channel Tunnel (« le tunnel sous la Manche ») runs about 50 km between the Pas-de-Calais and Kent, with more than 35 km under the sea. Today trains link Paris and London in about two and a half hours.', 'Suốt hai thế kỷ, người ta mơ về một đường hầm giữa Pháp và Anh. Nó khánh thành năm 1994: đường hầm eo biển Manche (« le tunnel sous la Manche ») dài khoảng 50 km giữa vùng Pas-de-Calais và hạt Kent, với hơn 35 km dưới biển. Ngày nay tàu nối Paris và London trong khoảng hai tiếng rưỡi.')],
    questions: x => [
      mcq(`${x}-cc-q1`, 'vocabulary', 'culture', L('The Channel Tunnel opened in…', 'Đường hầm eo biển Manche khánh thành năm…'), ['1994', '1900', '2010'], 0, L('1994.', '1994.')),
    ] },
  w27d03: { heading: L('Coin culture: Simone Veil', 'Góc văn hóa: Simone Veil'),
    blocks: [p('Simone Veil survived the Auschwitz camp as a teenager, became a magistrate and then a minister. In 1979 she became the first president of the newly elected European Parliament. In 2018 she entered the Panthéon. Many schools and streets now bear her name.', 'Simone Veil sống sót qua trại Auschwitz khi còn là thiếu nữ, trở thành thẩm phán rồi bộ trưởng. Năm 1979, bà trở thành chủ tịch đầu tiên của Nghị viện châu Âu được bầu trực tiếp. Năm 2018, bà được đưa vào điện Panthéon. Nhiều trường học và đường phố nay mang tên bà.')],
    questions: x => [
      mcq(`${x}-cc-q1`, 'vocabulary', 'culture', L('In 1979, Simone Veil became the first president of…', 'Năm 1979, Simone Veil trở thành chủ tịch đầu tiên của…'), ['the elected European Parliament', 'the French Republic', 'the Académie française'], 0, L('The Parliament was elected by direct vote for the first time that year.', 'Năm đó Nghị viện lần đầu được bầu trực tiếp.'), { optionsVi: ['Nghị viện châu Âu được bầu', 'nước Cộng hòa Pháp', 'Viện Hàn lâm Pháp'] }),
    ] },
  w27d04: { heading: L('Coin culture: the Légion d’honneur', 'Góc văn hóa: Bắc Đẩu Bội tinh'),
    blocks: [p('Napoléon Bonaparte created the Légion d’honneur in 1802 to reward merit, military or civilian. It is the highest French decoration; its red ribbon is worn on the jacket. Omar rêverait de la recevoir un jour…', 'Napoléon Bonaparte lập ra Bắc Đẩu Bội tinh (Légion d’honneur) năm 1802 để tưởng thưởng công trạng, quân sự hay dân sự. Đây là huân chương cao quý nhất của Pháp; dải ruy băng đỏ của nó được đeo trên áo vest. Omar rêverait de la recevoir un jour… (Omar hẳn mơ được nhận nó một ngày nào đó…)')],
    questions: x => [
      mcq(`${x}-cc-q1`, 'vocabulary', 'culture', L('Who created the Légion d’honneur?', 'Ai lập ra Bắc Đẩu Bội tinh?'), ['Napoléon Bonaparte', 'Louis XIV', 'Charles de Gaulle'], 0, L('In 1802.', 'Năm 1802.')),
    ] },
  w27d05: { heading: L('Coin culture: the Prix Goncourt', 'Góc văn hóa: giải Goncourt'),
    blocks: [p('The Prix Goncourt, France’s most famous literary prize, has been awarded since 1903 — since 1914 in a Paris restaurant, Drouant. The cheque is only 10 euros — but the prize often sells hundreds of thousands of books. Pourriez-vous me conseiller un Goncourt ?', 'Giải Goncourt, giải thưởng văn học nổi tiếng nhất nước Pháp, được trao từ năm 1903 — từ năm 1914 tại một nhà hàng ở Paris, Drouant. Tấm séc chỉ có 10 euro — nhưng giải thưởng thường giúp bán được hàng trăm nghìn cuốn sách. Pourriez-vous me conseiller un Goncourt ? (Anh/chị có thể giới thiệu cho tôi một cuốn đoạt giải Goncourt không?)')],
    questions: x => [
      mcq(`${x}-cc-q1`, 'vocabulary', 'culture', L('The Prix Goncourt is…', 'Giải Goncourt là…'), ['a literary prize', 'a cooking prize', 'a cycling race'], 0, L('Since 1903; a cheque of 10 euros.', 'Từ năm 1903; tấm séc 10 euro.'), { optionsVi: ['một giải thưởng văn học', 'một giải thưởng nấu ăn', 'một cuộc đua xe đạp'] }),
    ] },
  w27d06: { heading: L('Coin culture: lucky and unlucky', 'Góc văn hóa: may và xui'),
    blocks: [p('Some French superstitions: a four-leaf clover (« un trèfle à quatre feuilles ») brings luck; walking under a ladder or opening an umbrella indoors brings bad luck. Friday the 13th is seen as unlucky by some — and lucky by others, who play the lottery that day! Et toi, tu passerais sous une échelle ?', 'Một vài mê tín của người Pháp: cỏ bốn lá (« un trèfle à quatre feuilles ») mang lại may mắn; đi dưới thang hoặc mở ô trong nhà mang lại xui xẻo. Thứ Sáu ngày 13 bị một số người coi là xui — và được người khác coi là may, họ mua vé số vào hôm đó! Et toi, tu passerais sous une échelle ? (Còn bạn, bạn có dám đi dưới một cái thang không?)')],
    questions: x => [
      mcq(`${x}-cc-q1`, 'vocabulary', 'culture', L('According to a French superstition, what brings luck?', 'Theo một mê tín của người Pháp, điều gì mang lại may mắn?'), ['a four-leaf clover', 'walking under a ladder', 'opening an umbrella indoors'], 0, L('Un trèfle à quatre feuilles.', 'Cỏ bốn lá.'), { optionsVi: ['cỏ bốn lá', 'đi dưới thang', 'mở ô trong nhà'] }),
    ] },
};
