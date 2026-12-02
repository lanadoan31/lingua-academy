// « Coin culture » for Week 25 (added after Week 52; owner-approved, TASKS.md). Additive. AI-authored; not reviewed by a qualified teacher.
const { L, mcq } = require('../_lib');
const p = (en, vi) => ({ t: 'p', text: L(en, vi) });

module.exports = {
  w25d01: { heading: L('Coin culture: a quotation Voltaire never wrote', 'Góc văn hóa: câu nói Voltaire chưa từng viết'),
    blocks: [p('« Je ne suis pas d’accord avec ce que vous dites, mais je me battrai jusqu’à la mort pour que vous ayez le droit de le dire. » This famous sentence is often attributed to Voltaire, but it was written in English in 1906 by his biographer Evelyn Beatrice Hall (pen name S. G. Tallentyre) to sum up his ideas; the French version is a translation. À mon avis, il faut toujours vérifier une citation !', '« Je ne suis pas d’accord avec ce que vous dites, mais je me battrai jusqu’à la mort pour que vous ayez le droit de le dire. » (Tôi không đồng ý với điều anh nói, nhưng tôi sẽ đấu tranh đến chết để anh có quyền nói điều đó.) Câu nổi tiếng này thường được gán cho Voltaire, nhưng thật ra do người viết tiểu sử của ông, Evelyn Beatrice Hall (bút danh S. G. Tallentyre), viết bằng tiếng Anh năm 1906 để tóm tắt tư tưởng của ông; bản tiếng Pháp là bản dịch. À mon avis, il faut toujours vérifier une citation ! (Theo tôi, luôn phải kiểm tra một câu trích dẫn!)')],
    questions: x => [
      mcq(`${x}-cc-q1`, 'vocabulary', 'culture', L('Who actually wrote « Je ne suis pas d’accord avec ce que vous dites… »?', 'Ai thực sự đã viết « Je ne suis pas d’accord avec ce que vous dites… »?'), ['Voltaire', 'Evelyn Beatrice Hall', 'Victor Hugo'], 1, L('In 1906, to sum up Voltaire’s ideas.', 'Năm 1906, để tóm tắt tư tưởng của Voltaire.')),
    ] },
  w25d02: { heading: L('Coin culture: the big debate', 'Góc văn hóa: cuộc tranh luận lớn'),
    blocks: [p('Since 1974, before the second round of the presidential election, the two remaining candidates usually face each other in a long televised debate, « le débat de l’entre-deux-tours ». Millions of French people watch to see who agrees, who disagrees — and who wins.', 'Từ năm 1974, trước vòng hai của cuộc bầu cử tổng thống, hai ứng viên còn lại thường đối mặt trong một cuộc tranh luận dài trên truyền hình, « le débat de l’entre-deux-tours ». Hàng triệu người Pháp theo dõi để xem ai đồng ý, ai phản đối — và ai thắng.')],
    questions: x => [
      mcq(`${x}-cc-q1`, 'vocabulary', 'culture', L('« Le débat de l’entre-deux-tours » takes place…', '« Le débat de l’entre-deux-tours » diễn ra…'), ['between the two rounds of the presidential election', 'every Sunday', 'at school'], 0, L('Since 1974.', 'Từ năm 1974.'), { optionsVi: ['giữa hai vòng bầu cử tổng thống', 'mỗi Chủ nhật', 'ở trường học'] }),
    ] },
  w25d03: { heading: L('Coin culture: the Michelin stars', 'Góc văn hóa: những ngôi sao Michelin'),
    blocks: [p('The first Michelin guide appeared in 1900, offered free to motorists by a tyre company. The famous stars for restaurants came later: one star from 1926, then three levels in the early 1930s. Today three stars mean, in the guide’s words: « Une cuisine unique. Vaut le voyage ! »', 'Cuốn sách hướng dẫn Michelin đầu tiên ra đời năm 1900, được một hãng lốp xe tặng miễn phí cho người lái xe. Những ngôi sao nổi tiếng dành cho nhà hàng xuất hiện sau đó: một sao từ năm 1926, rồi ba cấp vào đầu thập niên 1930. Ngày nay, theo lời cuốn sách, ba sao nghĩa là: « Une cuisine unique. Vaut le voyage ! » (Một nền ẩm thực độc đáo. Đáng để thực hiện chuyến đi!)')],
    questions: x => [
      mcq(`${x}-cc-q1`, 'vocabulary', 'culture', L('The first Michelin guide was published by…', 'Cuốn sách hướng dẫn Michelin đầu tiên do ai xuất bản?'), ['a tyre company', 'a restaurant', 'the government'], 0, L('In 1900, for motorists.', 'Năm 1900, cho người lái xe.'), { optionsVi: ['một hãng lốp xe', 'một nhà hàng', 'chính phủ'] }),
    ] },
  w25d04: { heading: L('Coin culture: « Je pense, donc je suis »', 'Góc văn hóa: « Tôi tư duy, nên tôi tồn tại »'),
    blocks: [p('In 1637, the philosopher René Descartes wrote in his « Discours de la méthode »: « Je pense, donc je suis » (I think, therefore I am). The French often call a clear, logical way of reasoning « cartésien ». D’une part on doute, d’autre part on raisonne.', 'Năm 1637, triết gia René Descartes viết trong « Discours de la méthode » (Luận về phương pháp): « Je pense, donc je suis » (Tôi tư duy, nên tôi tồn tại). Người Pháp thường gọi lối suy luận rõ ràng, logic là « cartésien » (theo kiểu Descartes). D’une part on doute, d’autre part on raisonne. (Một mặt ta hoài nghi, mặt khác ta suy luận.)')],
    questions: x => [
      mcq(`${x}-cc-q1`, 'vocabulary', 'culture', L('Who wrote « Je pense, donc je suis »?', 'Ai đã viết « Je pense, donc je suis »?'), ['Descartes', 'Voltaire', 'Molière'], 0, L('Discours de la méthode, 1637.', 'Luận về phương pháp, 1637.')),
    ] },
  w25d05: { heading: L('Coin culture: philosophy at the bac', 'Góc văn hóa: môn triết trong kỳ thi tú tài'),
    blocks: [p('In France, students in the final year of the general and technological tracks study philosophy, and the written philosophy exam of the « bac » (the end-of-school exam) is a national event: subjects like « Discuter, est-ce renoncer à la violence ? » (2021) are discussed on the radio the same day. Learning to argue starts early!', 'Ở Pháp, học sinh năm cuối các ban phổ thông và công nghệ học môn triết, và bài thi viết môn triết của kỳ thi « bac » (tú tài) là một sự kiện quốc gia: những đề như « Discuter, est-ce renoncer à la violence ? » (Tranh luận có phải là từ bỏ bạo lực không?, năm 2021) được bàn luận trên radio ngay trong ngày. Học cách lập luận bắt đầu từ rất sớm!')],
    questions: x => [
      mcq(`${x}-cc-q1`, 'vocabulary', 'culture', L('In the final year of lycée (general and technological tracks), French students study…', 'Năm cuối lycée (ban phổ thông và công nghệ), học sinh Pháp học…'), ['philosophy', 'Latin only', 'no languages'], 0, L('With a written exam at the bac.', 'Có bài thi viết trong kỳ tú tài.'), { optionsVi: ['triết học', 'chỉ tiếng Latin', 'không học ngoại ngữ'] }),
    ] },
  w25d06: { heading: L('Coin culture: la laïcité', 'Góc văn hóa: nguyên tắc thế tục'),
    blocks: [p('A law of 1905 separated the Churches and the State in France: this is the basis of « la laïcité ». The State is neutral and guarantees the freedom to believe or not to believe. It is a frequent topic of debate — and a word worth knowing at B1.', 'Một đạo luật năm 1905 đã tách Giáo hội và Nhà nước ở Pháp: đó là nền tảng của « la laïcité » (nguyên tắc thế tục). Nhà nước giữ trung lập và bảo đảm quyền tự do tín ngưỡng hay không tín ngưỡng. Đây là chủ đề tranh luận thường xuyên — và là một từ đáng biết ở trình độ B1.')],
    questions: x => [
      mcq(`${x}-cc-q1`, 'vocabulary', 'culture', L('The law separating the Churches and the State in France dates from…', 'Đạo luật tách Giáo hội và Nhà nước ở Pháp có từ năm…'), ['1789', '1905', '1958'], 1, L('1905.', '1905.')),
    ] },
};
