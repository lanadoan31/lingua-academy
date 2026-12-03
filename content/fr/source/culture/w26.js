// « Coin culture » for Week 26 (added after Week 52; owner-approved, TASKS.md). Additive. AI-authored; not reviewed by a qualified teacher.
const { L, mcq } = require('../_lib');
const p = (en, vi) => ({ t: 'p', text: L(en, vi) });

module.exports = {
  w26d01: { heading: L('Coin culture: Victor Hugo in exile', 'Góc văn hóa: Victor Hugo lưu vong'),
    blocks: [p('Victor Hugo opposed Napoléon III’s seizure of power and lived in exile for almost twenty years, most of the time in Guernsey, a British island. In exile he completed « Les Misérables », begun years earlier in Paris and published in 1862. Quand il est revenu en France en 1870, il avait écrit plusieurs de ses plus grands livres.', 'Victor Hugo phản đối việc Napoléon III cướp chính quyền và sống lưu vong gần hai mươi năm, phần lớn thời gian ở Guernsey, một hòn đảo thuộc Anh. Trong thời gian lưu vong, ông hoàn thành « Les Misérables » (Những người khốn khổ), tác phẩm khởi viết nhiều năm trước ở Paris và xuất bản năm 1862. Quand il est revenu en France en 1870, il avait écrit plusieurs de ses plus grands livres. (Khi ông trở về Pháp năm 1870, ông đã viết xong nhiều cuốn trong số những cuốn sách vĩ đại nhất của mình.)')],
    questions: x => [
      mcq(`${x}-cc-q1`, 'vocabulary', 'culture', L('Where did Victor Hugo spend most of his exile?', 'Victor Hugo sống phần lớn thời gian lưu vong ở đâu?'), ['Guernsey', 'Corsica', 'Quebec'], 0, L('A British island in the Channel.', 'Một hòn đảo thuộc Anh ở eo biển Manche.'), { optionsVi: ['Guernsey', 'đảo Corse', 'Québec'] }),
    ] },
  w26d02: { heading: L('Coin culture: the lost property office', 'Góc văn hóa: phòng đồ thất lạc'),
    blocks: [p('Paris has had a lost property office (« le bureau des objets trouvés ») since 1804, run by the police. Every year, tens of thousands of wallets, phones, umbrellas — and stranger objects — are handed in there. Quand je suis arrivé au bureau, quelqu’un avait déjà apporté mon portefeuille !', 'Paris có phòng đồ thất lạc (« le bureau des objets trouvés ») từ năm 1804, do cảnh sát quản lý. Mỗi năm, hàng chục nghìn ví, điện thoại, ô — và cả những đồ vật kỳ lạ hơn — được nộp về đó. Quand je suis arrivé au bureau, quelqu’un avait déjà apporté mon portefeuille ! (Khi tôi đến văn phòng, đã có người mang ví của tôi đến rồi!)')],
    questions: x => [
      mcq(`${x}-cc-q1`, 'vocabulary', 'culture', L('« Le bureau des objets trouvés » is…', '« Le bureau des objets trouvés » là…'), ['the lost property office', 'a tourist office', 'a post office'], 0, L('In Paris since 1804.', 'Ở Paris từ năm 1804.'), { optionsVi: ['phòng đồ thất lạc', 'văn phòng du lịch', 'bưu điện'] }),
    ] },
  w26d03: { heading: L('Coin culture: Chopin in Paris', 'Góc văn hóa: Chopin ở Paris'),
    blocks: [p('The Polish composer Frédéric Chopin settled in Paris in 1831 and spent the rest of his life in France, where he gave lessons and played in elegant salons. He died in Paris in 1849 and is buried in the Père-Lachaise cemetery.', 'Nhà soạn nhạc người Ba Lan Frédéric Chopin định cư ở Paris năm 1831 và sống phần đời còn lại ở Pháp, nơi ông dạy học và chơi đàn trong những phòng khách sang trọng. Ông mất ở Paris năm 1849 và được an táng ở nghĩa trang Père-Lachaise.')],
    questions: x => [
      mcq(`${x}-cc-q1`, 'vocabulary', 'culture', L('Chopin is buried in Paris, in…', 'Chopin được an táng ở Paris, tại…'), ['the Père-Lachaise cemetery', 'the Panthéon', 'Notre-Dame'], 0, L('Père-Lachaise.', 'Père-Lachaise.'), { optionsVi: ['nghĩa trang Père-Lachaise', 'điện Panthéon', 'nhà thờ Đức Bà'] }),
    ] },
  w26d04: { heading: L('Coin culture: Candide', 'Góc văn hóa: Candide'),
    blocks: [p('In 1759, Voltaire published « Candide », a short philosophical tale: a naive young man travels the world and discovers that it is not « le meilleur des mondes possibles ». The famous last line: « Il faut cultiver notre jardin. » A whole story in a short book — an example for your 150 words!', 'Năm 1759, Voltaire xuất bản « Candide », một truyện triết lý ngắn: một chàng trai ngây thơ đi khắp thế giới và nhận ra rằng thế giới không phải là « le meilleur des mondes possibles » (thế giới tốt đẹp nhất có thể có). Câu kết nổi tiếng: « Il faut cultiver notre jardin. » (Phải vun trồng khu vườn của chúng ta.) Cả một câu chuyện trong một cuốn sách ngắn — tấm gương cho 150 từ của bạn!')],
    questions: x => [
      mcq(`${x}-cc-q1`, 'vocabulary', 'culture', L('« Candide » ends with the line…', '« Candide » kết thúc bằng câu…'), ['« Il faut cultiver notre jardin. »', '« Je pense, donc je suis. »', '« Il était une fois… »'], 0, L('Voltaire, 1759.', 'Voltaire, 1759.')),
    ] },
  w26d05: { heading: L('Coin culture: the Three Musketeers', 'Góc văn hóa: Ba chàng lính ngự lâm'),
    blocks: [p('In 1844, Alexandre Dumas published « Les Trois Mousquetaires »: young d’Artagnan arrives in Paris and becomes the friend of Athos, Porthos and Aramis. Their motto, « Tous pour un, un pour tous ! », is still used today (often turned round as « Un pour tous, tous pour un ! »). The novel first appeared in instalments in a newspaper.', 'Năm 1844, Alexandre Dumas xuất bản « Les Trois Mousquetaires » (Ba chàng lính ngự lâm): chàng trai trẻ d’Artagnan đến Paris và trở thành bạn của Athos, Porthos và Aramis. Khẩu hiệu của họ, « Tous pour un, un pour tous ! » (Mọi người vì một người, một người vì mọi người!), vẫn được dùng đến ngày nay (thường được nói đảo lại: « Un pour tous, tous pour un ! »). Tiểu thuyết ban đầu được đăng nhiều kỳ trên một tờ báo.')],
    questions: x => [
      mcq(`${x}-cc-q1`, 'vocabulary', 'culture', L('The motto of the Three Musketeers is…', 'Khẩu hiệu của Ba chàng lính ngự lâm là…'), ['« Tous pour un, un pour tous ! »', '« Liberté, Égalité, Fraternité »', '« Bon appétit ! »'], 0, L('Dumas, 1844.', 'Dumas, 1844.')),
    ] },
  w26d06: { heading: L('Coin culture: Maupassant’s twist', 'Góc văn hóa: cú lật của Maupassant'),
    blocks: [p('Guy de Maupassant wrote about three hundred short stories in the 1880s. In « La Parure » (The Necklace, 1884), a woman borrows a diamond necklace, loses it, and works for ten years to pay for a new one… before learning that the first one was fake. Elle avait perdu un collier qui ne valait presque rien !', 'Guy de Maupassant đã viết khoảng ba trăm truyện ngắn trong thập niên 1880. Trong « La Parure » (Chiếc vòng cổ, 1884), một người phụ nữ mượn một chiếc vòng kim cương, làm mất nó, và làm việc mười năm để trả tiền mua chiếc mới… trước khi biết rằng chiếc đầu tiên là đồ giả. Elle avait perdu un collier qui ne valait presque rien ! (Bà đã làm mất một chiếc vòng gần như chẳng đáng giá gì!)')],
    questions: x => [
      mcq(`${x}-cc-q1`, 'vocabulary', 'culture', L('In « La Parure », the borrowed necklace was…', 'Trong « La Parure », chiếc vòng cổ được mượn là…'), ['fake', 'stolen', 'made of gold'], 0, L('The twist at the end.', 'Cú lật ở cuối truyện.'), { optionsVi: ['đồ giả', 'đồ ăn trộm', 'làm bằng vàng'] }),
    ] },
};
