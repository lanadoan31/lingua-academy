// « Coin culture » for Week 18 (added after Week 52; owner-approved, TASKS.md). Additive. AI-authored; not reviewed by a qualified teacher.
const { L, mcq } = require('../_lib');
const p = (en, vi) => ({ t: 'p', text: L(en, vi) });

module.exports = {
  w18d01: { heading: L('Coin culture: the oldest city', 'Góc văn hóa: thành phố lâu đời nhất'),
    blocks: [p('Marseille is often called the oldest city in France: Greek sailors from Phocaea founded it around 600 BC under the name Massalia. Paris is bigger, but Marseille is older — Marseille est plus ancienne que Paris.', 'Marseille thường được gọi là thành phố lâu đời nhất nước Pháp: các thủy thủ Hy Lạp từ Phocée đã lập nên nó vào khoảng năm 600 trước Công nguyên với tên Massalia. Paris lớn hơn, nhưng Marseille lâu đời hơn — Marseille est plus ancienne que Paris.')],
    questions: x => [
      mcq(`${x}-cc-q1`, 'vocabulary', 'culture', L('Marseille was founded around 600 BC by…', 'Marseille được thành lập khoảng năm 600 trước Công nguyên bởi…'), ['Greek sailors', 'the Romans', 'the Vikings'], 0, L('Massalia, a Greek city.', 'Massalia, một thành phố Hy Lạp.'), { optionsVi: ['các thủy thủ Hy Lạp', 'người La Mã', 'người Viking'] }),
    ] },
  w18d02: { heading: L('Coin culture: the Braderie de Lille', 'Góc văn hóa: chợ phiên Braderie ở Lille'),
    blocks: [p('Every year on the first weekend of September, Lille, in the north, hosts « la Braderie », one of the biggest flea markets in Europe: kilometres of stands, and mussels with chips (« moules-frites ») to eat. Il y a plus de monde qu’au marché !', 'Mỗi năm vào cuối tuần đầu tiên của tháng chín, Lille, ở miền bắc, tổ chức « la Braderie », một trong những chợ đồ cũ lớn nhất châu Âu: hàng cây số quầy hàng, và món vẹm với khoai tây chiên (« moules-frites ») để ăn. Il y a plus de monde qu’au marché ! (Đông người hơn ở chợ!)')],
    questions: x => [
      mcq(`${x}-cc-q1`, 'vocabulary', 'culture', L('At the Braderie de Lille, people traditionally eat…', 'Ở chợ phiên Braderie Lille, người ta theo truyền thống ăn…'), ['mussels and chips', 'crêpes', 'sushi'], 0, L('Moules-frites.', 'Vẹm với khoai tây chiên.'), { optionsVi: ['vẹm và khoai tây chiên', 'bánh crêpe', 'sushi'] }),
    ] },
  w18d03: { heading: L('Coin culture: Lyon and Paris', 'Góc văn hóa: Lyon và Paris'),
    blocks: [p('Lyon is smaller than Paris, but its historic site — the Roman hill of Fourvière, the Renaissance old town and the slopes of the Croix-Rousse — has been on UNESCO’s World Heritage list since 1998. Lyon est moins grande que Paris, mais elle est aussi belle !', 'Lyon nhỏ hơn Paris, nhưng khu di tích lịch sử của nó — ngọn đồi La Mã Fourvière, khu phố cổ thời Phục hưng và các triền dốc Croix-Rousse — đã nằm trong danh sách di sản thế giới UNESCO từ năm 1998. Lyon est moins grande que Paris, mais elle est aussi belle ! (Lyon nhỏ hơn Paris, nhưng đẹp không kém!)')],
    questions: x => [
      mcq(`${x}-cc-q1`, 'vocabulary', 'culture', L('Lyon’s historic site has been on the UNESCO list since…', 'Khu di tích lịch sử của Lyon được UNESCO ghi danh từ năm…'), ['1998', '2010', '1789'], 0, L('1998.', '1998.')),
    ] },
  w18d04: { heading: L('Coin culture: the longest river', 'Góc văn hóa: con sông dài nhất'),
    blocks: [p('The Loire is the longest river in France: more than 1,000 km, from the Massif Central to the Atlantic. Along it, the Loire Valley and its châteaux are on UNESCO’s list. La Loire est le plus long fleuve de France.', 'Sông Loire là con sông dài nhất nước Pháp: hơn 1.000 km, từ vùng Massif Central đến Đại Tây Dương. Dọc sông, thung lũng Loire và các lâu đài của nó nằm trong danh sách UNESCO. La Loire est le plus long fleuve de France. (Loire là con sông dài nhất nước Pháp.)')],
    questions: x => [
      mcq(`${x}-cc-q1`, 'vocabulary', 'culture', L('The longest river in France is…', 'Con sông dài nhất nước Pháp là…'), ['the Seine', 'the Loire', 'the Rhône'], 1, L('La Loire, more than 1,000 km.', 'Sông Loire, hơn 1.000 km.'), { optionsVi: ['sông Seine', 'sông Loire', 'sông Rhône'] }),
    ] },
  w18d05: { heading: L('Coin culture: le Classique', 'Góc văn hóa: trận « Classique »'),
    blocks: [p('In French football, the match between Olympique de Marseille (OM) and Paris Saint-Germain (PSG) is called « le Classique ». Supporters debate passionately: « Marseille est meilleur ! » — « Non, Paris est le meilleur ! » It is a good example of a friendly — or less friendly — French debate.', 'Trong bóng đá Pháp, trận đấu giữa Olympique de Marseille (OM) và Paris Saint-Germain (PSG) được gọi là « le Classique ». Cổ động viên tranh luận say sưa: « Marseille est meilleur ! » — « Non, Paris est le meilleur ! » Đó là một ví dụ hay về cuộc tranh luận kiểu Pháp thân thiện — hoặc kém thân thiện hơn.')],
    questions: x => [
      mcq(`${x}-cc-q1`, 'vocabulary', 'culture', L('« Le Classique » is a football match between…', '« Le Classique » là trận bóng đá giữa…'), ['Marseille and Paris', 'Lyon and Lille', 'France and Brazil'], 0, L('OM – PSG.', 'OM – PSG.'), { optionsVi: ['Marseille và Paris', 'Lyon và Lille', 'Pháp và Brazil'] }),
    ] },
  w18d06: { heading: L('Coin culture: the highest dune in Europe', 'Góc văn hóa: đồi cát cao nhất châu Âu'),
    blocks: [p('Near Arcachon, on the Atlantic coast, « la dune du Pilat » is the highest sand dune in Europe: about 100 metres high. From the top, you see the ocean on one side and the pine forest on the other. C’est la plus haute dune d’Europe !', 'Gần Arcachon, trên bờ Đại Tây Dương, « la dune du Pilat » là đồi cát cao nhất châu Âu: cao khoảng 100 mét. Từ trên đỉnh, bạn thấy đại dương một bên và rừng thông bên kia. C’est la plus haute dune d’Europe ! (Đây là đồi cát cao nhất châu Âu!)')],
    questions: x => [
      mcq(`${x}-cc-q1`, 'vocabulary', 'culture', L('La dune du Pilat is…', 'Đồi cát Pilat là…'), ['the highest sand dune in Europe', 'a mountain in the Alps', 'a desert in Africa'], 0, L('About 100 m, near Arcachon.', 'Khoảng 100 m, gần Arcachon.'), { optionsVi: ['đồi cát cao nhất châu Âu', 'một ngọn núi trên dãy Alps', 'một sa mạc ở châu Phi'] }),
    ] },
};
