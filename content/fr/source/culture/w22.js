// « Coin culture » for Week 22 (added after Week 52; owner-approved, TASKS.md). Additive. AI-authored; not reviewed by a qualified teacher.
const { L, mcq } = require('../_lib');
const p = (en, vi) => ({ t: 'p', text: L(en, vi) });

module.exports = {
  w22d01: { heading: L('Coin culture: rockets from Guiana', 'Góc văn hóa: tên lửa từ Guyane'),
    blocks: [p('European Ariane rockets are launched from Kourou, in French Guiana, a French territory in South America near the equator — a good place to send satellites into space. Un jour, j’irai voir un lancement !', 'Tên lửa Ariane của châu Âu được phóng từ Kourou, ở Guyane thuộc Pháp, một vùng lãnh thổ của Pháp ở Nam Mỹ gần xích đạo — nơi thuận lợi để đưa vệ tinh vào không gian. Un jour, j’irai voir un lancement ! (Một ngày nào đó, tôi sẽ đi xem một lần phóng!)')],
    questions: x => [
      mcq(`${x}-cc-q1`, 'vocabulary', 'culture', L('Ariane rockets are launched from…', 'Tên lửa Ariane được phóng từ…'), ['Kourou, in French Guiana', 'Paris', 'Toulouse'], 0, L('Near the equator, in South America.', 'Gần xích đạo, ở Nam Mỹ.'), { optionsVi: ['Kourou, ở Guyane thuộc Pháp', 'Paris', 'Toulouse'] }),
    ] },
  w22d02: { heading: L('Coin culture: weather expressions', 'Góc văn hóa: thành ngữ về thời tiết'),
    blocks: [p('French has colourful weather expressions: « Il fait un temps de chien » (it’s a dog’s weather: terrible weather), « Il pleut des cordes » (it’s raining ropes: pouring), « Il fait un froid de canard » (a duck’s cold: freezing). Demain, il fera beau ? Espérons !', 'Tiếng Pháp có nhiều thành ngữ thời tiết sinh động: « Il fait un temps de chien » (thời tiết của chó: thời tiết rất tệ), « Il pleut des cordes » (mưa như dây thừng: mưa như trút), « Il fait un froid de canard » (lạnh của vịt: lạnh cóng). Demain, il fera beau ? Espérons ! (Ngày mai trời sẽ đẹp chứ? Hy vọng vậy!)')],
    questions: x => [
      mcq(`${x}-cc-q1`, 'vocabulary', 'culture', L('« Il pleut des cordes » means…', '« Il pleut des cordes » nghĩa là…'), ['it’s pouring with rain', 'it’s windy', 'it’s sunny'], 0, L('Literally: it’s raining ropes.', 'Nghĩa đen: mưa như dây thừng.'), { optionsVi: ['trời mưa như trút', 'trời có gió', 'trời nắng'] }),
    ] },
  w22d03: { heading: L('Coin culture: a French astronaut', 'Góc văn hóa: một phi hành gia người Pháp'),
    blocks: [p('Thomas Pesquet, a French astronaut of the European Space Agency, lived on the International Space Station in 2016–2017 and again in 2021, when he was its commander for a few weeks. His photos of France from space, at night, were shared all over the world.', 'Thomas Pesquet, phi hành gia người Pháp của Cơ quan Vũ trụ châu Âu, đã sống trên Trạm Vũ trụ Quốc tế năm 2016–2017 và lần nữa năm 2021, khi ông làm chỉ huy trạm trong vài tuần. Những bức ảnh nước Pháp về đêm do ông chụp từ không gian được chia sẻ khắp thế giới.')],
    questions: x => [
      mcq(`${x}-cc-q1`, 'vocabulary', 'culture', L('Thomas Pesquet is…', 'Thomas Pesquet là…'), ['a French astronaut', 'a footballer', 'a singer'], 0, L('On the ISS in 2016–2017 and 2021.', 'Trên ISS năm 2016–2017 và 2021.'), { optionsVi: ['một phi hành gia người Pháp', 'một cầu thủ bóng đá', 'một ca sĩ'] }),
    ] },
  w22d04: { heading: L('Coin culture: the Olympic Games', 'Góc văn hóa: Thế vận hội'),
    blocks: [p('A Frenchman, Pierre de Coubertin, revived the Olympic Games: the first modern Games took place in Athens in 1896. Paris hosted the Summer Games in 1900, 1924 and again in 2024, with competitions near the Eiffel Tower and in the Seine.', 'Một người Pháp, Pierre de Coubertin, đã khôi phục Thế vận hội: kỳ Thế vận hội hiện đại đầu tiên diễn ra ở Athens năm 1896. Paris đã đăng cai Thế vận hội Mùa hè năm 1900, 1924 và một lần nữa năm 2024, với các cuộc thi gần tháp Eiffel và trên sông Seine.')],
    questions: x => [
      mcq(`${x}-cc-q1`, 'vocabulary', 'culture', L('Who revived the modern Olympic Games?', 'Ai đã khôi phục Thế vận hội hiện đại?'), ['Pierre de Coubertin', 'Louis Pasteur', 'Gustave Eiffel'], 0, L('First modern Games: Athens, 1896.', 'Thế vận hội hiện đại đầu tiên: Athens, 1896.')),
      mcq(`${x}-cc-q2`, 'vocabulary', 'culture', L('Paris hosted the Summer Olympics in 1900, 1924 and…', 'Paris đăng cai Thế vận hội Mùa hè năm 1900, 1924 và…'), ['2012', '2024', '2032'], 1, L('2024.', '2024.')),
    ] },
  w22d05: { heading: L('Coin culture: the Festival d’Avignon', 'Góc văn hóa: Liên hoan Avignon'),
    blocks: [p('Founded by Jean Vilar in 1947, the Festival d’Avignon fills the town with theatre every July: official shows in the courtyard of the Palais des Papes, and more than a thousand other shows in the « off » festival. Cet été, j’irai au Festival d’Avignon !', 'Được Jean Vilar sáng lập năm 1947, Liên hoan Avignon phủ kín thành phố bằng sân khấu mỗi tháng bảy: những vở chính thức trong sân của Cung điện Giáo hoàng, và hơn một nghìn buổi diễn khác trong liên hoan « off ». Cet été, j’irai au Festival d’Avignon ! (Hè này, tôi sẽ đi Liên hoan Avignon!)')],
    questions: x => [
      mcq(`${x}-cc-q1`, 'vocabulary', 'culture', L('The Festival d’Avignon is a festival of…', 'Liên hoan Avignon là liên hoan…'), ['theatre', 'cinema only', 'football'], 0, L('Every July; founded in 1947.', 'Mỗi tháng bảy; thành lập năm 1947.'), { optionsVi: ['sân khấu', 'chỉ điện ảnh', 'bóng đá'] }),
    ] },
  w22d06: { heading: L('Coin culture: the Festival de Cannes', 'Góc văn hóa: Liên hoan phim Cannes'),
    blocks: [p('Every year, usually in May, the Festival de Cannes, on the Côte d’Azur, welcomes the world of cinema. Stars walk up the famous red-carpeted steps, and the best film receives « la Palme d’or » (the Golden Palm). Qui gagnera la Palme d’or cette année ?', 'Hằng năm, thường vào tháng năm, Liên hoan phim Cannes, trên bờ biển Côte d’Azur, đón chào giới điện ảnh thế giới. Các ngôi sao bước lên những bậc thang trải thảm đỏ nổi tiếng, và bộ phim hay nhất nhận « la Palme d’or » (Cành cọ vàng). Qui gagnera la Palme d’or cette année ? (Ai sẽ giành Cành cọ vàng năm nay?)')],
    questions: x => [
      mcq(`${x}-cc-q1`, 'vocabulary', 'culture', L('At Cannes, the best film receives…', 'Ở Cannes, bộ phim hay nhất nhận…'), ['la Palme d’or', 'le maillot jaune', 'la Légion d’honneur'], 0, L('The Golden Palm.', 'Cành cọ vàng.')),
    ] },
};
