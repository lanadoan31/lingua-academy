// « Coin culture » for Week 29 (added after Week 52; owner-approved, TASKS.md). Additive. AI-authored; not reviewed by a qualified teacher.
const { L, mcq } = require('../_lib');
const p = (en, vi) => ({ t: 'p', text: L(en, vi) });

module.exports = {
  w29d01: { heading: L('Coin culture: the wine appellations', 'Góc văn hóa: chứng nhận xuất xứ rượu vang'),
    blocks: [p('Since 1935, French wines can carry an « appellation d’origine contrôlée » (AOC): a label that guarantees where a wine comes from and how it is made. Bordeaux, Bourgogne, Champagne… Des appellations, la France en compte des centaines !', 'Từ năm 1935, rượu vang Pháp có thể mang chứng nhận « appellation d’origine contrôlée » (AOC): một nhãn bảo đảm rượu đến từ đâu và được làm thế nào. Bordeaux, Bourgogne, Champagne… Des appellations, la France en compte des centaines ! (Chứng nhận xuất xứ, nước Pháp có tới hàng trăm!)')],
    questions: x => [
      mcq(`${x}-cc-q1`, 'vocabulary', 'culture', L('An AOC guarantees…', 'Chứng nhận AOC bảo đảm…'), ['where a product comes from and how it is made', 'a low price', 'that a wine is old'], 0, L('Appellation d’origine contrôlée, since 1935 for wine.', 'Chứng nhận xuất xứ, từ năm 1935 với rượu vang.'), { optionsVi: ['sản phẩm đến từ đâu và được làm thế nào', 'giá rẻ', 'rượu đã lâu năm'] }),
    ] },
  w29d02: { heading: L('Coin culture: the Arc de Triomphe', 'Góc văn hóa: Khải Hoàn Môn'),
    blocks: [p('Napoléon ordered the Arc de Triomphe in 1806, at the top of the Champs-Élysées. Since 1921, the Unknown Soldier of the First World War has rested beneath it, and since 1923 a flame has been rekindled there every evening. On y va ? (Shall we go there?)', 'Napoléon ra lệnh xây Khải Hoàn Môn năm 1806, ở đầu đại lộ Champs-Élysées. Từ năm 1921, người Lính Vô danh của Thế chiến I an nghỉ dưới đó, và từ năm 1923 một ngọn lửa được thắp lại mỗi tối. On y va ? — Mình đi đến đó nhé?')],
    questions: x => [
      mcq(`${x}-cc-q1`, 'vocabulary', 'culture', L('Who rests beneath the Arc de Triomphe?', 'Ai an nghỉ dưới Khải Hoàn Môn?'), ['the Unknown Soldier of the First World War', 'Napoléon', 'Victor Hugo'], 0, L('Since 1921; Napoléon rests at the Invalides.', 'Từ năm 1921; Napoléon an nghỉ ở điện Invalides.'), { optionsVi: ['người Lính Vô danh của Thế chiến I', 'Napoléon', 'Victor Hugo'] }),
    ] },
  w29d03: { heading: L('Coin culture: Provence in July', 'Góc văn hóa: Provence tháng bảy'),
    blocks: [p('In Provence, the lavender fields bloom roughly from late June to July, especially on the plateau of Valensole. The cicadas sing, the markets sell soap and honey, and the light has attracted painters such as Cézanne and Van Gogh. La Provence ? J’y pense déjà !', 'Ở Provence, những cánh đồng oải hương nở hoa khoảng từ cuối tháng sáu đến tháng bảy, nhất là trên cao nguyên Valensole. Ve sầu kêu, chợ bán xà phòng và mật ong, và ánh sáng nơi đây đã thu hút những họa sĩ như Cézanne và Van Gogh. La Provence ? J’y pense déjà ! (Provence ư? Tôi đã nghĩ đến nó rồi!)')],
    questions: x => [
      mcq(`${x}-cc-q1`, 'vocabulary', 'culture', L('In Provence, the lavender blooms mainly in…', 'Ở Provence, hoa oải hương nở chủ yếu vào…'), ['January', 'late June and July', 'November'], 1, L('Especially on the plateau of Valensole.', 'Nhất là trên cao nguyên Valensole.'), { optionsVi: ['tháng một', 'cuối tháng sáu và tháng bảy', 'tháng mười một'] }),
    ] },
  w29d04: { heading: L('Coin culture: the Giant of Provence', 'Góc văn hóa: Gã khổng lồ xứ Provence'),
    blocks: [p('Mont Ventoux, nicknamed « le Géant de Provence », rises above the plains; its bare white summit looks snowy even in summer. Cyclists dream of it: it is one of the hardest climbs of the Tour de France. Pour y monter à vélo, il en faut, du courage !', 'Núi Ventoux, biệt danh « le Géant de Provence » (Gã khổng lồ xứ Provence), vươn cao trên những đồng bằng; đỉnh núi trơ trụi màu trắng trông như phủ tuyết ngay cả mùa hè. Các tay đua xe đạp mơ về nó: đây là một trong những con dốc khó nhất của Tour de France. Pour y monter à vélo, il en faut, du courage ! (Để đạp xe lên đó, cần lắm can đảm!)')],
    questions: x => [
      mcq(`${x}-cc-q1`, 'vocabulary', 'culture', L('Mont Ventoux is famous among…', 'Núi Ventoux nổi tiếng với…'), ['cyclists', 'sailors', 'skiers only'], 0, L('A hard climb of the Tour de France.', 'Một con dốc khó của Tour de France.'), { optionsVi: ['các tay đua xe đạp', 'thủy thủ', 'chỉ người trượt tuyết'] }),
    ] },
  w29d05: { heading: L('Coin culture: phrases that run France', 'Góc văn hóa: những câu nói vận hành nước Pháp'),
    blocks: [p('Some little phrases are everywhere in daily French: « Ça marche ! » (OK, done!), « Pas de souci » (no problem), « Bon courage ! » (good luck, hang in there), « Bonne continuation ! » (all the best for what comes next). A waiter who says « Ça marche ! » has taken your order.', 'Một số câu ngắn có mặt khắp nơi trong tiếng Pháp hằng ngày: « Ça marche ! » (Được rồi!), « Pas de souci » (không vấn đề gì), « Bon courage ! » (cố lên nhé), « Bonne continuation ! » (chúc mọi việc tiếp theo suôn sẻ). Một người phục vụ nói « Ça marche ! » nghĩa là đã nhận món bạn gọi.')],
    questions: x => [
      mcq(`${x}-cc-q1`, 'vocabulary', 'culture', L('A waiter says « Ça marche ! ». He means…', 'Người phục vụ nói « Ça marche ! ». Anh ấy muốn nói…'), ['OK, your order is taken', 'You must walk', 'The kitchen is closed'], 0, L('Ça marche = OK, done.', 'Ça marche = được rồi.'), { optionsVi: ['được rồi, đã nhận món', 'bạn phải đi bộ', 'bếp đã đóng cửa'] }),
    ] },
  w29d06: { heading: L('Coin culture: the wax museum', 'Góc văn hóa: bảo tàng tượng sáp'),
    blocks: [p('The musée Grévin, opened in Paris in 1882, shows wax figures of famous people — historical figures, artists and sports stars. Its first idea came from a journalist who wanted to show the faces of people in the news. Des célébrités ? On en voit des centaines !', 'Bảo tàng Grévin, mở cửa ở Paris năm 1882, trưng bày tượng sáp của người nổi tiếng — nhân vật lịch sử, nghệ sĩ và ngôi sao thể thao. Ý tưởng ban đầu đến từ một nhà báo muốn cho công chúng thấy gương mặt của những người xuất hiện trên báo. Des célébrités ? On en voit des centaines ! (Người nổi tiếng ư? Có thể thấy hàng trăm!)')],
    questions: x => [
      mcq(`${x}-cc-q1`, 'vocabulary', 'culture', L('The musée Grévin shows…', 'Bảo tàng Grévin trưng bày…'), ['wax figures of famous people', 'prehistoric paintings', 'trains'], 0, L('Since 1882.', 'Từ năm 1882.'), { optionsVi: ['tượng sáp người nổi tiếng', 'tranh tiền sử', 'tàu hỏa'] }),
    ] },
};
