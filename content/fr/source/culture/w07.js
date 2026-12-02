// « Coin culture » for Week 7 (added after Week 52; owner-approved, TASKS.md). Additive. AI-authored; not reviewed by a qualified teacher.
const { L, mcq } = require('../_lib');
const p = (en, vi) => ({ t: 'p', text: L(en, vi) });

module.exports = {
  w07d01: { heading: L('Coin culture: the right to strike', 'Góc văn hóa: quyền đình công'),
    blocks: [p('In France, the right to strike (« le droit de grève ») has constitutional value: it is written in the preamble of the 1946 Constitution, which today’s Constitution (1958) still refers to. Strikes in transport or schools are announced in advance, so people can organise themselves.', 'Ở Pháp, quyền đình công (« le droit de grève ») có giá trị hiến định: nó được ghi trong lời mở đầu của Hiến pháp năm 1946, văn bản mà Hiến pháp hiện hành (1958) vẫn dẫn chiếu. Các cuộc đình công trong giao thông hay trường học được báo trước, để mọi người có thể sắp xếp.')],
    questions: x => [
      mcq(`${x}-cc-q1`, 'vocabulary', 'culture', L('« une grève » is…', '« une grève » là…'), ['a strike', 'a holiday', 'a train'], 0, L('le droit de grève = the right to strike.', 'le droit de grève = quyền đình công.'), { optionsVi: ['một cuộc đình công', 'một ngày nghỉ', 'một chuyến tàu'] }),
    ] },
  w07d02: { heading: L('Coin culture: yellow letterboxes', 'Góc văn hóa: hộp thư màu vàng'),
    blocks: [p('La Poste, the French postal service, uses the colour yellow: its letterboxes in the street are yellow, and so are its vans. To send a letter in France, you buy a stamp (« un timbre ») at the post office or in a « bureau de tabac ».', 'La Poste, dịch vụ bưu chính Pháp, dùng màu vàng: những hộp thư ngoài phố có màu vàng, xe chở thư cũng vậy. Để gửi thư ở Pháp, bạn mua tem (« un timbre ») ở bưu điện hoặc ở « bureau de tabac » (quầy thuốc lá – báo chí).')],
    questions: x => [
      mcq(`${x}-cc-q1`, 'vocabulary', 'culture', L('In France, street letterboxes are…', 'Ở Pháp, hộp thư ngoài phố có màu…'), ['red', 'yellow', 'green'], 1, L('La Poste: yellow.', 'La Poste: màu vàng.'), { optionsVi: ['đỏ', 'vàng', 'xanh lá'] }),
    ] },
  w07d03: { heading: L('Coin culture: « le 20 heures »', 'Góc văn hóa: bản tin « 20 giờ »'),
    blocks: [p('For decades, many French families have watched the evening television news at 20 h, simply called « le 20 heures », on the main national channels. It is often the time of dinner — and of discussions about the news of the day.', 'Trong nhiều thập kỷ, nhiều gia đình Pháp xem bản tin truyền hình buổi tối lúc 20 giờ, gọi tắt là « le 20 heures », trên các kênh quốc gia chính. Đó thường là giờ ăn tối — và giờ bàn luận về tin tức trong ngày.')],
    questions: x => [
      mcq(`${x}-cc-q1`, 'vocabulary', 'culture', L('« Le 20 heures » is…', '« Le 20 heures » là…'), ['the evening TV news', 'a train', 'a restaurant'], 0, L('The 8 p.m. news.', 'Bản tin 8 giờ tối.'), { optionsVi: ['bản tin truyền hình buổi tối', 'một chuyến tàu', 'một nhà hàng'] }),
    ] },
  w07d04: { heading: L('Coin culture: polite e-mails', 'Góc văn hóa: thư điện tử lịch sự'),
    blocks: [p('A formal e-mail in French often starts with « Madame, Monsieur, » when you do not know the person, and ends with « Cordialement » (kind regards) or « Bien cordialement ». « Bisous » (kisses) is only for friends and family!', 'Một thư điện tử trang trọng bằng tiếng Pháp thường mở đầu bằng « Madame, Monsieur, » khi bạn không biết người nhận, và kết thúc bằng « Cordialement » (trân trọng) hoặc « Bien cordialement ». « Bisous » (hôn nhé) chỉ dành cho bạn bè và gia đình!')],
    questions: x => [
      mcq(`${x}-cc-q1`, 'vocabulary', 'culture', L('You write to a hotel you don’t know. You end with…', 'Bạn viết thư cho một khách sạn chưa quen. Bạn kết thư bằng…'), ['Bisous', 'Cordialement', 'Salut'], 1, L('Cordialement: neutral and polite.', 'Cordialement: trung tính và lịch sự.')),
    ] },
  w07d05: { heading: L('Coin culture: « Merci » can mean no', 'Góc văn hóa: « Merci » có thể là lời từ chối'),
    blocks: [p('At the table, if someone offers you more food and you answer only « Merci ! », it often means « No, thank you ». To accept, say « Oui, merci » or « Avec plaisir ». To refuse very politely: « Non merci, c’était délicieux. »', 'Trong bữa ăn, nếu ai đó mời bạn thêm thức ăn và bạn chỉ đáp « Merci ! », điều đó thường có nghĩa là « Không, cảm ơn ». Để nhận lời, hãy nói « Oui, merci » hoặc « Avec plaisir ». Để từ chối thật lịch sự: « Non merci, c’était délicieux. »')],
    questions: x => [
      mcq(`${x}-cc-q1`, 'vocabulary', 'culture', L('Your host offers more cake. You want some. You say…', 'Chủ nhà mời thêm bánh. Bạn muốn ăn. Bạn nói…'), ['Merci !', 'Oui, merci, avec plaisir !', 'Non merci.'], 1, L('« Merci ! » alone may sound like a refusal.', 'Chỉ nói « Merci ! » có thể nghe như từ chối.')),
    ] },
  w07d06: { heading: L('Coin culture: Versailles', 'Góc văn hóa: cung điện Versailles'),
    blocks: [p('King Louis XIV, « le Roi-Soleil » (the Sun King), turned a hunting lodge near Paris into the immense palace of Versailles and moved the court there in 1682. Its Hall of Mirrors (« la galerie des Glaces ») and its gardens designed by André Le Nôtre are world-famous.', 'Vua Louis XIV, « le Roi-Soleil » (Vua Mặt Trời), đã biến một nhà nghỉ săn bắn gần Paris thành cung điện Versailles đồ sộ và dời triều đình đến đó năm 1682. Phòng Gương (« la galerie des Glaces ») và các khu vườn do André Le Nôtre thiết kế nổi tiếng thế giới.')],
    questions: x => [
      mcq(`${x}-cc-q1`, 'vocabulary', 'culture', L('Which king was called « le Roi-Soleil »?', 'Vị vua nào được gọi là « le Roi-Soleil »?'), ['Louis XIV', 'Louis XVI', 'François Ier'], 0, L('Louis XIV, at Versailles.', 'Louis XIV, ở Versailles.')),
    ] },
};
