// « Coin culture » for Week 10 (added after Week 52; owner-approved, TASKS.md). Additive. AI-authored; not reviewed by a qualified teacher.
const { L, mcq } = require('../_lib');
const p = (en, vi) => ({ t: 'p', text: L(en, vi) });

module.exports = {
  w10d01: { heading: L('Coin culture: les soldes', 'Góc văn hóa: mùa giảm giá « les soldes »'),
    blocks: [p('In France, the big sales (« les soldes ») happen twice a year, in winter (January) and in summer (from late June), on dates fixed by the authorities. On the first day, some shoppers queue before the shops open.', 'Ở Pháp, mùa giảm giá lớn (« les soldes ») diễn ra hai lần mỗi năm, vào mùa đông (tháng một) và mùa hè (từ cuối tháng sáu), vào những ngày do nhà chức trách ấn định. Ngày đầu tiên, có người xếp hàng trước khi cửa hàng mở cửa.')],
    questions: x => [
      mcq(`${x}-cc-q1`, 'vocabulary', 'culture', L('How many times a year are the official « soldes »?', 'Mỗi năm có mấy mùa « soldes » chính thức?'), ['once', 'twice', 'every month'], 1, L('Winter and summer.', 'Mùa đông và mùa hè.'), { optionsVi: ['một lần', 'hai lần', 'mỗi tháng'] }),
    ] },
  w10d02: { heading: L('Coin culture: Klein blue', 'Góc văn hóa: màu xanh Klein'),
    blocks: [p('The French artist Yves Klein created a deep, intense blue and recorded his formula in 1960 with the French industrial property office: « International Klein Blue » (IKB). Many of his paintings are just one colour — this blue.', 'Họa sĩ Pháp Yves Klein đã tạo ra một màu xanh lam đậm và rực rỡ, và lưu hồ sơ công thức của mình năm 1960 tại cơ quan sở hữu công nghiệp Pháp: « International Klein Blue » (IKB). Nhiều bức tranh của ông chỉ có một màu — màu xanh này.')],
    questions: x => [
      mcq(`${x}-cc-q1`, 'vocabulary', 'culture', L('Yves Klein is famous for…', 'Yves Klein nổi tiếng với…'), ['a deep blue', 'a red car', 'a white dress'], 0, L('International Klein Blue.', 'Màu xanh Klein quốc tế.'), { optionsVi: ['một màu xanh lam đậm', 'một chiếc xe hơi đỏ', 'một chiếc váy trắng'] }),
    ] },
  w10d03: { heading: L('Coin culture: from francs to euros', 'Góc văn hóa: từ franc sang euro'),
    blocks: [p('Until the end of 2001, French people paid in francs. Euro coins and notes arrived on 1 January 2002. Each euro coin has a national side: French coins show Marianne, a tree or a sower (« la Semeuse »).', 'Đến cuối năm 2001, người Pháp vẫn trả tiền bằng đồng franc. Tiền xu và tiền giấy euro ra đời ngày 1 tháng một năm 2002. Mỗi đồng xu euro có một mặt quốc gia: đồng xu của Pháp in hình Marianne, một cái cây hoặc người gieo hạt (« la Semeuse »).')],
    questions: x => [
      mcq(`${x}-cc-q1`, 'vocabulary', 'culture', L('Before the euro, the French currency was…', 'Trước đồng euro, tiền tệ của Pháp là…'), ['the mark', 'the franc', 'the peseta'], 1, L('Le franc, until 2001.', 'Đồng franc, đến năm 2001.'), { optionsVi: ['đồng mark', 'đồng franc', 'đồng peseta'] }),
    ] },
  w10d04: { heading: L('Coin culture: le béret', 'Góc văn hóa: mũ nồi « le béret »'),
    blocks: [p('The beret (« le béret ») is a round, flat cap of wool felt. It comes from the south-west of France, around the Béarn and the Basque Country. In films it is part of the cliché of the French with a baguette — but today you mostly see it as a fashion accessory or on soldiers.', 'Mũ nồi (« le béret ») là chiếc mũ tròn, dẹt bằng nỉ len. Nó bắt nguồn từ miền tây nam nước Pháp, quanh vùng Béarn và xứ Basque. Trong phim ảnh, nó là một phần của hình ảnh khuôn sáo về người Pháp cầm bánh mì baguette — nhưng ngày nay bạn chủ yếu thấy nó như một phụ kiện thời trang hoặc trên đầu binh lính.')],
    questions: x => [
      mcq(`${x}-cc-q1`, 'vocabulary', 'culture', L('The beret comes from…', 'Mũ nồi bắt nguồn từ…'), ['the south-west of France', 'Paris', 'Alsace'], 0, L('Béarn and the Basque Country.', 'Vùng Béarn và xứ Basque.'), { optionsVi: ['miền tây nam nước Pháp', 'Paris', 'Alsace'] }),
    ] },
  w10d05: { heading: L('Coin culture: French sizes', 'Góc văn hóa: cỡ quần áo kiểu Pháp'),
    blocks: [p('Clothes sizes in France are not the same as in the UK or the US: a women’s 38 in France is roughly a UK 10 or a US 6, and shoe sizes are European (38, 42…). In a shop, ask « Vous avez la taille au-dessus ? » (a size up) or « la taille en dessous » (a size down).', 'Cỡ quần áo ở Pháp không giống ở Anh hay Mỹ: cỡ 38 của nữ ở Pháp tương đương khoảng cỡ 10 của Anh hoặc cỡ 6 của Mỹ, và cỡ giày là cỡ châu Âu (38, 42…). Trong cửa hàng, hãy hỏi « Vous avez la taille au-dessus ? » (cỡ lớn hơn) hoặc « la taille en dessous » (cỡ nhỏ hơn).')],
    questions: x => [
      mcq(`${x}-cc-q1`, 'vocabulary', 'culture', L('« La taille au-dessus » is…', '« La taille au-dessus » là…'), ['a bigger size', 'a smaller size', 'the same size'], 0, L('au-dessus = above.', 'au-dessus = ở trên.'), { optionsVi: ['cỡ lớn hơn', 'cỡ nhỏ hơn', 'cùng cỡ'] }),
    ] },
  w10d06: { heading: L('Coin culture: what « haute couture » means', 'Góc văn hóa: « haute couture » nghĩa là gì'),
    blocks: [p('« Haute couture » is not just « expensive fashion »: in France it is a protected name. Only fashion houses that meet strict rules — clothes made to measure, largely by hand, in Paris workshops — can use it. Other clothes, made in standard sizes, are « le prêt-à-porter » (ready-to-wear).', '« Haute couture » không chỉ là « thời trang đắt tiền »: ở Pháp, đó là một danh xưng được bảo hộ. Chỉ những nhà mốt đáp ứng các quy định nghiêm ngặt — quần áo may đo, phần lớn bằng tay, trong các xưởng ở Paris — mới được dùng nó. Quần áo khác, may theo cỡ chuẩn, là « le prêt-à-porter » (thời trang may sẵn).')],
    questions: x => [
      mcq(`${x}-cc-q1`, 'vocabulary', 'culture', L('Clothes made in standard sizes are called…', 'Quần áo may theo cỡ chuẩn được gọi là…'), ['haute couture', 'prêt-à-porter', 'sur mesure'], 1, L('Ready-to-wear.', 'Thời trang may sẵn.')),
    ] },
};
