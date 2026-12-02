// « Coin culture » for Week 16 (added after Week 52; owner-approved, TASKS.md). Additive. AI-authored; not reviewed by a qualified teacher.
const { L, mcq } = require('../_lib');
const p = (en, vi) => ({ t: 'p', text: L(en, vi) });

module.exports = {
  w16d01: { heading: L('Coin culture: La Fontaine’s fables', 'Góc văn hóa: truyện ngụ ngôn La Fontaine'),
    blocks: [p('Jean de La Fontaine published his « Fables » from 1668. Generations of French schoolchildren have learnt them by heart: in « Le Corbeau et le Renard », a fox flatters a crow to steal its cheese. Each fable ends with a lesson, « la morale »: « Tout flatteur vit aux dépens de celui qui l’écoute. »', 'Jean de La Fontaine xuất bản tập « Fables » (Truyện ngụ ngôn) từ năm 1668. Nhiều thế hệ học sinh Pháp đã học thuộc lòng những bài này: trong « Le Corbeau et le Renard » (Quạ và Cáo), một con cáo tâng bốc con quạ để cướp miếng phô mai. Mỗi bài ngụ ngôn kết thúc bằng một bài học, « la morale »: « Tout flatteur vit aux dépens de celui qui l’écoute. » (Kẻ nịnh hót sống nhờ người nghe nó.)')],
    questions: x => [
      mcq(`${x}-cc-q1`, 'vocabulary', 'culture', L('In « Le Corbeau et le Renard », the fox wants…', 'Trong « Le Corbeau et le Renard », con cáo muốn…'), ['the crow’s cheese', 'the crow’s nest', 'to sing'], 0, L('It flatters the crow to get the cheese.', 'Nó tâng bốc con quạ để lấy phô mai.'), { optionsVi: ['miếng phô mai của con quạ', 'cái tổ của con quạ', 'hát'] }),
    ] },
  w16d02: { heading: L('Coin culture: crêpes and cider', 'Góc văn hóa: bánh crêpe và rượu táo'),
    blocks: [p('In Brittany, people eat savoury buckwheat galettes and sweet crêpes in a « crêperie », often with « du cidre » (cider), served in a cup called « une bolée ». The classic galette is the « complète »: ham, cheese and egg.', 'Ở Bretagne, người ta ăn bánh galette mặn bằng bột kiều mạch và bánh crêpe ngọt trong « crêperie », thường uống kèm « du cidre » (rượu táo), rót trong một chiếc cốc gọi là « une bolée ». Galette kinh điển là « complète »: giăm bông, phô mai và trứng.')],
    questions: x => [
      mcq(`${x}-cc-q1`, 'vocabulary', 'culture', L('A « galette complète » contains…', 'Bánh « galette complète » có…'), ['ham, cheese and egg', 'chocolate and banana', 'fish and rice'], 0, L('Jambon, fromage, œuf.', 'Giăm bông, phô mai, trứng.'), { optionsVi: ['giăm bông, phô mai và trứng', 'sô-cô-la và chuối', 'cá và cơm'] }),
    ] },
  w16d03: { heading: L('Coin culture: Perrault’s tales', 'Góc văn hóa: truyện cổ tích của Perrault'),
    blocks: [p('In 1697, Charles Perrault published famous fairy tales: « Le Petit Chaperon rouge » (Little Red Riding Hood), « Cendrillon » (Cinderella), « La Belle au bois dormant » (Sleeping Beauty) and « Le Maître chat ou le Chat botté » (Puss in Boots), the clever cat who makes his poor master rich. Il était une fois… (Once upon a time…)', 'Năm 1697, Charles Perrault xuất bản những truyện cổ tích nổi tiếng: « Le Petit Chaperon rouge » (Cô bé quàng khăn đỏ), « Cendrillon » (Cô bé Lọ Lem), « La Belle au bois dormant » (Người đẹp ngủ trong rừng) và « Le Maître chat ou le Chat botté » (Mèo đi hia), chú mèo thông minh giúp người chủ nghèo trở nên giàu có. Il était une fois… (Ngày xửa ngày xưa…)')],
    questions: x => [
      mcq(`${x}-cc-q1`, 'vocabulary', 'culture', L('« Il était une fois… » means…', '« Il était une fois… » nghĩa là…'), ['Once upon a time…', 'The end.', 'Good night.'], 0, L('The first words of a fairy tale.', 'Câu mở đầu truyện cổ tích.'), { optionsVi: ['Ngày xửa ngày xưa…', 'Hết.', 'Chúc ngủ ngon.'] }),
    ] },
  w16d04: { heading: L('Coin culture: Blériot crosses the Channel', 'Góc văn hóa: Blériot bay qua eo biển Manche'),
    blocks: [p('On 25 July 1909, the French aviator Louis Blériot flew across the Channel (« la Manche ») from near Calais to Dover in his own plane, in about 37 minutes. It was the first crossing of the sea between France and England by aeroplane — an unforgettable day.', 'Ngày 25 tháng bảy năm 1909, phi công Pháp Louis Blériot bay qua eo biển Manche từ gần Calais đến Dover trên chiếc máy bay Blériot XI của chính hãng ông, trong khoảng 37 phút. Đó là lần đầu tiên vượt biển giữa Pháp và Anh bằng máy bay — một ngày không thể quên.')],
    questions: x => [
      mcq(`${x}-cc-q1`, 'vocabulary', 'culture', L('In 1909, Louis Blériot crossed the Channel…', 'Năm 1909, Louis Blériot vượt eo biển Manche…'), ['by boat', 'by plane', 'by swimming'], 1, L('The first crossing by aeroplane.', 'Lần vượt biển đầu tiên bằng máy bay.'), { optionsVi: ['bằng thuyền', 'bằng máy bay', 'bằng cách bơi'] }),
    ] },
  w16d05: { heading: L('Coin culture: le poisson d’avril', 'Góc văn hóa: cá tháng Tư'),
    blocks: [p('On 1 April, French children secretly stick a paper fish on people’s backs and shout « Poisson d’avril ! ». Newspapers and radio stations also publish joke stories that day. Tu sais quoi ? … Poisson d’avril !', 'Ngày 1 tháng tư, trẻ em Pháp lén dán một con cá giấy lên lưng người khác rồi hét lên « Poisson d’avril ! » (Cá tháng Tư!). Báo chí và đài phát thanh cũng đăng những tin đùa hôm đó. Tu sais quoi ? … Poisson d’avril ! (Biết gì không? … Cá tháng Tư đấy!)')],
    questions: x => [
      mcq(`${x}-cc-q1`, 'vocabulary', 'culture', L('On 1 April, French children stick on people’s backs…', 'Ngày 1 tháng tư, trẻ em Pháp dán lên lưng người khác…'), ['a paper fish', 'a flower', 'a stamp'], 0, L('« Poisson d’avril ! »', '« Poisson d’avril ! »'), { optionsVi: ['một con cá giấy', 'một bông hoa', 'một con tem'] }),
    ] },
  w16d06: { heading: L('Coin culture: four weeks of stories', 'Góc văn hóa: bốn tuần kể chuyện'),
    blocks: [p('These four weeks, French culture told stories too: Jules Verne’s journeys, Saint-Exupéry’s Little Prince, La Fontaine’s fables, Perrault’s fairy tales and Blériot’s flight. To tell a story in French, you need the imparfait (the setting) and the passé composé (the events) — like these authors.', 'Bốn tuần này, văn hóa Pháp cũng kể chuyện: những chuyến du hành của Jules Verne, Hoàng tử bé của Saint-Exupéry, truyện ngụ ngôn của La Fontaine, truyện cổ tích của Perrault và chuyến bay của Blériot. Để kể chuyện bằng tiếng Pháp, bạn cần thì imparfait (bối cảnh) và passé composé (sự việc) — như các tác giả này.')],
    questions: x => [
      mcq(`${x}-cc-q1`, 'vocabulary', 'culture', L('Who wrote « Le Petit Prince »?', 'Ai viết « Le Petit Prince »?'), ['Jules Verne', 'Antoine de Saint-Exupéry', 'Charles Perrault'], 1, L('Week 13.', 'Tuần 13.')),
    ] },
};
