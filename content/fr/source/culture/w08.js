// « Coin culture » for Week 8 (added after Week 52; owner-approved, TASKS.md). Additive. AI-authored; not reviewed by a qualified teacher.
const { L, mcq } = require('../_lib');
const p = (en, vi) => ({ t: 'p', text: L(en, vi) });

module.exports = {
  w08d01: { heading: L('Coin culture: a meal on the UNESCO list', 'Góc văn hóa: một bữa ăn được UNESCO ghi danh'),
    blocks: [p('In 2010, UNESCO put « le repas gastronomique des Français » on its list of intangible cultural heritage: not one dish, but a way of sharing a festive meal — choosing good products, matching food and wine, setting a nice table and talking around it.', 'Năm 2010, UNESCO ghi danh « le repas gastronomique des Français » (bữa ăn ẩm thực của người Pháp) vào danh sách di sản văn hóa phi vật thể: không phải một món ăn, mà là cách cùng chia sẻ một bữa ăn trọng thể — chọn sản phẩm ngon, kết hợp món ăn với rượu vang, bày bàn đẹp và trò chuyện quanh bàn.')],
    questions: x => [
      mcq(`${x}-cc-q1`, 'vocabulary', 'culture', L('What did UNESCO list in 2010?', 'UNESCO đã ghi danh điều gì năm 2010?'), ['the baguette', 'the French gastronomic meal', 'the croissant'], 1, L('A way of sharing a meal. (The baguette followed in 2022.)', 'Một cách chia sẻ bữa ăn. (Bánh mì baguette được ghi danh sau đó, năm 2022.)'), { optionsVi: ['bánh mì baguette', 'bữa ăn ẩm thực của người Pháp', 'bánh sừng bò'] }),
    ] },
  w08d02: { heading: L('Coin culture: the weekly market', 'Góc văn hóa: phiên chợ hằng tuần'),
    blocks: [p('Almost every French town has an open-air market (« le marché ») once or several times a week, often in the morning. Farmers and traders sell fruit, vegetables, cheese and fish. People like « les produits de saison » (seasonal products): strawberries in spring, grapes in autumn.', 'Hầu như thị trấn nào ở Pháp cũng có chợ ngoài trời (« le marché ») một hoặc vài lần mỗi tuần, thường vào buổi sáng. Nông dân và tiểu thương bán trái cây, rau, phô mai và cá. Người ta ưa chuộng « les produits de saison » (sản phẩm theo mùa): dâu tây vào mùa xuân, nho vào mùa thu.')],
    questions: x => [
      mcq(`${x}-cc-q1`, 'vocabulary', 'culture', L('« Les produits de saison » are…', '« Les produits de saison » là…'), ['seasonal products', 'frozen products', 'imported products'], 0, L('Fruit and vegetables of the season.', 'Rau quả đúng mùa.'), { optionsVi: ['sản phẩm theo mùa', 'sản phẩm đông lạnh', 'sản phẩm nhập khẩu'] }),
    ] },
  w08d03: { heading: L('Coin culture: la Chandeleur', 'Góc văn hóa: lễ Chandeleur'),
    blocks: [p('On 2 February, « la Chandeleur », French people make crêpes. A tradition says that if you flip your crêpe holding a coin in the other hand, you will have money all year. Crêpes are also the speciality of Brittany (« la Bretagne »), with savoury buckwheat « galettes ».', 'Ngày 2 tháng hai, lễ « la Chandeleur », người Pháp làm bánh crêpe. Một tục lệ kể rằng nếu bạn lật bánh crêpe trong khi tay kia cầm một đồng xu, bạn sẽ có tiền suốt năm. Crêpe cũng là đặc sản của vùng Bretagne, với loại « galette » mặn làm từ bột kiều mạch.')],
    questions: x => [
      mcq(`${x}-cc-q1`, 'vocabulary', 'culture', L('At the Chandeleur, on 2 February, people make…', 'Vào lễ Chandeleur, ngày 2 tháng hai, người ta làm…'), ['crêpes', 'croissants', 'pizzas'], 0, L('Crêpes.', 'Bánh crêpe.')),
    ] },
  w08d04: { heading: L('Coin culture: l’apéritif', 'Góc văn hóa: tiệc khai vị « l’apéritif »'),
    blocks: [p('Before dinner, French people often share « l’apéritif » (or « l’apéro »): a drink with small snacks — olives, nuts, slices of sausage. « On prend l’apéro ? » is a friendly invitation. An « apéro dînatoire » is a long apéritif that replaces dinner.', 'Trước bữa tối, người Pháp thường cùng nhau dùng « l’apéritif » (hay « l’apéro »): một ly đồ uống với các món ăn vặt — ô liu, các loại hạt, vài lát xúc xích. « On prend l’apéro ? » là một lời mời thân mật. « Apéro dînatoire » là bữa apéro kéo dài thay cho bữa tối.')],
    questions: x => [
      mcq(`${x}-cc-q1`, 'vocabulary', 'culture', L('« L’apéro » takes place…', '« L’apéro » diễn ra…'), ['before dinner', 'after breakfast', 'at midnight only'], 0, L('A drink and snacks before the meal.', 'Đồ uống và đồ ăn vặt trước bữa ăn.'), { optionsVi: ['trước bữa tối', 'sau bữa sáng', 'chỉ lúc nửa đêm'] }),
    ] },
  w08d05: { heading: L('Coin culture: service included', 'Góc văn hóa: đã gồm phí phục vụ'),
    blocks: [p('In French restaurants, the service charge is included in the prices (« service compris »). Leaving a tip (« un pourboire ») is not obligatory: people leave a few coins if they were happy. To get the bill, say « L’addition, s’il vous plaît ». A carafe of tap water (« une carafe d’eau ») is free with a meal.', 'Ở nhà hàng Pháp, phí phục vụ đã được tính vào giá (« service compris »). Tiền boa (« un pourboire ») không bắt buộc: người ta để lại vài đồng xu nếu hài lòng. Để xin hóa đơn, hãy nói « L’addition, s’il vous plaît ». Một bình nước máy (« une carafe d’eau ») được miễn phí khi bạn dùng bữa.')],
    questions: x => [
      mcq(`${x}-cc-q1`, 'vocabulary', 'culture', L('In a French restaurant, a tip is…', 'Ở nhà hàng Pháp, tiền boa…'), ['obligatory: 20%', 'not obligatory: the service is included', 'forbidden'], 1, L('Service compris; a tip is a small extra.', 'Đã gồm phí phục vụ; tiền boa là chút thêm.'), { optionsVi: ['bắt buộc: 20 %', 'không bắt buộc: đã gồm phí phục vụ', 'bị cấm'] }),
      mcq(`${x}-cc-q2`, 'vocabulary', 'culture', L('« Une carafe d’eau » in a restaurant is…', '« Une carafe d’eau » ở nhà hàng thì…'), ['free', 'very expensive', 'only for children'], 0, L('Tap water is free.', 'Nước máy miễn phí.'), { optionsVi: ['miễn phí', 'rất đắt', 'chỉ dành cho trẻ em'] }),
    ] },
  w08d06: { heading: L('Coin culture: a dish for each region', 'Góc văn hóa: mỗi vùng một món'),
    blocks: [p('Each French region has its dishes: « la bouillabaisse » (fish soup) in Marseille, « la choucroute » (sauerkraut with meat) in Alsace, « les crêpes et les galettes » in Brittany, « la quiche lorraine » in Lorraine, « le cassoulet » (beans and meat) in the south-west.', 'Mỗi vùng của Pháp có món ăn riêng: « la bouillabaisse » (súp cá) ở Marseille, « la choucroute » (dưa cải muối với thịt) ở Alsace, « les crêpes et les galettes » ở Bretagne, « la quiche lorraine » ở Lorraine, « le cassoulet » (đậu hầm thịt) ở miền tây nam.')],
    questions: x => [
      mcq(`${x}-cc-q1`, 'vocabulary', 'culture', L('La bouillabaisse is a speciality of…', 'Bouillabaisse là đặc sản của…'), ['Strasbourg', 'Marseille', 'Lille'], 1, L('A fish soup from Marseille.', 'Món súp cá của Marseille.')),
      mcq(`${x}-cc-q2`, 'vocabulary', 'culture', L('La choucroute is a speciality of…', 'Choucroute là đặc sản của…'), ['Alsace', 'Brittany', 'Provence'], 0, L('Alsace.', 'Alsace.'), { optionsVi: ['Alsace', 'Bretagne', 'Provence'] }),
    ] },
};
