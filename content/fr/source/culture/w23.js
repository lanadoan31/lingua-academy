// « Coin culture » for Week 23 (added after Week 52; owner-approved, TASKS.md). Additive. AI-authored; not reviewed by a qualified teacher.
const { L, mcq } = require('../_lib');
const p = (en, vi) => ({ t: 'p', text: L(en, vi) });

module.exports = {
  w23d01: { heading: L('Coin culture: The Thinker', 'Góc văn hóa: Người suy tư'),
    blocks: [p('« Le Penseur » (The Thinker) is a sculpture by Auguste Rodin: a man who thinks, chin on his hand. You can see it in the garden of the musée Rodin in Paris. C’est la statue que tout le monde connaît — the statue that everybody knows.', '« Le Penseur » (Người suy tư) là tác phẩm điêu khắc của Auguste Rodin: một người đàn ông đang suy nghĩ, cằm tựa lên tay. Bạn có thể xem nó trong khu vườn của bảo tàng Rodin ở Paris. C’est la statue que tout le monde connaît — bức tượng mà ai cũng biết.')],
    questions: x => [
      mcq(`${x}-cc-q1`, 'vocabulary', 'culture', L('Who sculpted « Le Penseur »?', 'Ai đã tạc « Le Penseur »?'), ['Auguste Rodin', 'Claude Monet', 'Gustave Eiffel'], 0, L('Rodin.', 'Rodin.')),
    ] },
  w23d02: { heading: L('Coin culture: the language of Molière', 'Góc văn hóa: ngôn ngữ của Molière'),
    blocks: [p('French is often called « la langue de Molière », after the seventeenth-century playwright and actor whose comedies — « Le Malade imaginaire », « L’Avare » (The Miser) — are still performed today. Qui suis-je ? Un auteur qui écrivait des comédies et qui jouait sur scène.', 'Tiếng Pháp thường được gọi là « la langue de Molière » (ngôn ngữ của Molière), theo tên nhà soạn kịch kiêm diễn viên thế kỷ XVII, người có những vở hài kịch — « Le Malade imaginaire » (Bệnh tưởng), « L’Avare » (Lão hà tiện) — vẫn được diễn đến ngày nay. Qui suis-je ? Un auteur qui écrivait des comédies et qui jouait sur scène. (Tôi là ai? Một tác giả viết hài kịch và diễn trên sân khấu.)')],
    questions: x => [
      mcq(`${x}-cc-q1`, 'vocabulary', 'culture', L('« La langue de Molière » means…', '« La langue de Molière » nghĩa là…'), ['French', 'Latin', 'English'], 0, L('After the playwright Molière.', 'Theo tên nhà soạn kịch Molière.'), { optionsVi: ['tiếng Pháp', 'tiếng Latin', 'tiếng Anh'] }),
    ] },
  w23d03: { heading: L('Coin culture: the beaches where history changed', 'Góc văn hóa: những bãi biển nơi lịch sử đổi thay'),
    blocks: [p('On 6 June 1944, « le jour J » (D-Day), Allied troops landed on the beaches of Normandy, which opened the way to the liberation of France. Today, visitors come to the beaches, the museums and the cemeteries, the places where so many young soldiers fell.', 'Ngày 6 tháng sáu năm 1944, « le jour J » (Ngày D), quân Đồng minh đổ bộ lên các bãi biển Normandie, mở đường cho cuộc giải phóng nước Pháp. Ngày nay, du khách đến thăm các bãi biển, bảo tàng và nghĩa trang, những nơi mà biết bao người lính trẻ đã ngã xuống.')],
    questions: x => [
      mcq(`${x}-cc-q1`, 'vocabulary', 'culture', L('D-Day, the Normandy landings, was on…', 'Ngày D, cuộc đổ bộ Normandie, là ngày…'), ['6 June 1944', '14 July 1789', '11 November 1918'], 0, L('Le jour J.', 'Ngày D.'), { optionsVi: ['6 tháng sáu năm 1944', '14 tháng bảy năm 1789', '11 tháng mười một năm 1918'] }),
    ] },
  w23d04: { heading: L('Coin culture: Joan of Arc', 'Góc văn hóa: Jeanne d’Arc'),
    blocks: [p('Jeanne d’Arc, a young peasant girl from Lorraine, led French troops to free the city of Orléans from the English in 1429, during the Hundred Years’ War. She was captured, tried, and burned in Rouen in 1431. She was only about nineteen. Pourtant, elle est devenue un symbole de la France.', 'Jeanne d’Arc, một cô gái nông dân trẻ từ vùng Lorraine, đã dẫn quân Pháp giải phóng thành Orléans khỏi quân Anh năm 1429, trong Chiến tranh Trăm năm. Bà bị bắt, bị xét xử và bị thiêu sống ở Rouen năm 1431. Khi ấy bà chỉ khoảng mười chín tuổi. Pourtant, elle est devenue un symbole de la France. (Thế nhưng, bà đã trở thành biểu tượng của nước Pháp.)')],
    questions: x => [
      mcq(`${x}-cc-q1`, 'vocabulary', 'culture', L('In 1429, Joan of Arc freed the city of…', 'Năm 1429, Jeanne d’Arc giải phóng thành…'), ['Orléans', 'Lyon', 'Marseille'], 0, L('Orléans, during the Hundred Years’ War.', 'Orléans, trong Chiến tranh Trăm năm.')),
    ] },
  w23d05: { heading: L('Coin culture: Fourvière, the hill that prays', 'Góc văn hóa: Fourvière, ngọn đồi cầu nguyện'),
    blocks: [p('Above Lyon, the white basilica of Notre-Dame de Fourvière, built at the end of the nineteenth century, watches over the city. People of Lyon call Fourvière « la colline qui prie » (the hill that prays) and the Croix-Rousse « la colline qui travaille » (the hill that works), because of its silk weavers, the « canuts ».', 'Phía trên Lyon, vương cung thánh đường Notre-Dame de Fourvière màu trắng, xây vào cuối thế kỷ XIX, dõi nhìn thành phố. Người Lyon gọi Fourvière là « la colline qui prie » (ngọn đồi cầu nguyện) và Croix-Rousse là « la colline qui travaille » (ngọn đồi lao động), vì những thợ dệt lụa (« canuts ») từng làm việc ở đó.')],
    questions: x => [
      mcq(`${x}-cc-q1`, 'vocabulary', 'culture', L('In Lyon, « la colline qui travaille » is…', 'Ở Lyon, « la colline qui travaille » là…'), ['the Croix-Rousse', 'Fourvière', 'Montmartre'], 0, L('The hill of the silk weavers; Fourvière is « la colline qui prie ».', 'Ngọn đồi của thợ dệt lụa; Fourvière là « la colline qui prie ».'), { optionsVi: ['đồi Croix-Rousse', 'đồi Fourvière', 'đồi Montmartre'] }),
    ] },
  w23d06: { heading: L('Coin culture: the popes in Avignon', 'Góc văn hóa: các giáo hoàng ở Avignon'),
    blocks: [p('In the fourteenth century, the popes lived in Avignon, not in Rome, and built the enormous Palais des Papes, a Gothic palace that is now a UNESCO site. Nearby, the famous broken bridge of the song « Sur le pont d’Avignon » stops in the middle of the Rhône.', 'Vào thế kỷ XIV, các giáo hoàng sống ở Avignon, không phải ở Rome, và đã xây Cung điện Giáo hoàng đồ sộ, một cung điện Gothic nay là di sản UNESCO. Gần đó, cây cầu gãy nổi tiếng trong bài hát « Sur le pont d’Avignon » dừng lại giữa dòng sông Rhône.')],
    questions: x => [
      mcq(`${x}-cc-q1`, 'vocabulary', 'culture', L('In the fourteenth century, the popes lived in…', 'Vào thế kỷ XIV, các giáo hoàng sống ở…'), ['Avignon', 'Paris', 'Lyon'], 0, L('Le Palais des Papes.', 'Cung điện Giáo hoàng.')),
    ] },
};
