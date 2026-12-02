// « Coin culture » for Week 2 (added after Week 52; owner-approved, TASKS.md). Additive. AI-authored; not reviewed by a qualified teacher.
const { L, mcq } = require('../_lib');
const p = (en, vi) => ({ t: 'p', text: L(en, vi) });

module.exports = {
  w02d01: { heading: L('Coin culture: 18, an important age', 'Góc văn hóa: 18, một độ tuổi quan trọng'),
    blocks: [p('In France, you become an adult (« majeur ») at 18: you can vote and sign a contract on your own. Birthdays are celebrated with « Joyeux anniversaire ! » — and often a cake with candles.', 'Ở Pháp, bạn trở thành người trưởng thành (« majeur ») ở tuổi 18: có thể tự mình đi bầu cử và ký hợp đồng. Sinh nhật được chúc bằng câu « Joyeux anniversaire ! » — và thường có bánh với nến.')],
    questions: x => [
      mcq(`${x}-cc-q1`, 'vocabulary', 'culture', L('At what age can you vote in France?', 'Ở Pháp, bao nhiêu tuổi thì được đi bầu cử?'), ['16', '18', '21'], 1, L('Majority: 18.', 'Tuổi trưởng thành: 18.')),
    ] },
  w02d02: { heading: L('Coin culture: French around the world', 'Góc văn hóa: tiếng Pháp khắp thế giới'),
    blocks: [p('French is spoken on five continents: in France, but also in Belgium, Switzerland, Quebec (Canada), many African countries such as Senegal and Côte d’Ivoire, and elsewhere. The countries and regions that share French form « la Francophonie ». Vietnam is a member of the Organisation internationale de la Francophonie.', 'Tiếng Pháp được nói ở năm châu lục: ở Pháp, nhưng cũng ở Bỉ, Thụy Sĩ, Québec (Canada), nhiều nước châu Phi như Sénégal và Bờ Biển Ngà, và nơi khác. Các nước và vùng dùng chung tiếng Pháp tạo thành « la Francophonie » (cộng đồng Pháp ngữ). Việt Nam là thành viên của Tổ chức Quốc tế Pháp ngữ.')],
    questions: x => [
      mcq(`${x}-cc-q1`, 'vocabulary', 'culture', L('In which Canadian province is French the only official language?', 'Tiếng Pháp là ngôn ngữ chính thức duy nhất ở tỉnh nào của Canada?'), ['Ontario', 'Québec', 'Alberta'], 1, L('Québec.', 'Québec.')),
      mcq(`${x}-cc-q2`, 'vocabulary', 'culture', L('« La Francophonie » is…', '« La Francophonie » là…'), ['the countries and regions that share French', 'a French radio station', 'a region of France'], 0, L('The French-speaking world.', 'Thế giới nói tiếng Pháp.'), { optionsVi: ['các nước và vùng dùng chung tiếng Pháp', 'một đài phát thanh Pháp', 'một vùng của nước Pháp'] }),
    ] },
  w02d03: { heading: L('Coin culture: the green cross', 'Góc văn hóa: chữ thập xanh'),
    blocks: [p('In French streets, a green cross, often lit up, shows « la pharmacie ». Pharmacists (« pharmaciens ») give advice on small health problems. At night and on Sundays, one pharmacy in the area stays open: « la pharmacie de garde ».', 'Trên đường phố Pháp, một chữ thập màu xanh lá, thường phát sáng, báo hiệu « la pharmacie » (hiệu thuốc). Dược sĩ (« pharmaciens ») tư vấn cho những vấn đề sức khỏe nhỏ. Ban đêm và Chủ nhật, có một hiệu thuốc trong khu vực vẫn mở cửa: « la pharmacie de garde » (hiệu thuốc trực).')],
    questions: x => [
      mcq(`${x}-cc-q1`, 'vocabulary', 'culture', L('A green cross in a French street shows…', 'Một chữ thập xanh trên đường phố Pháp báo hiệu…'), ['a church', 'a pharmacy', 'a hospital'], 1, L('La pharmacie.', 'Hiệu thuốc.'), { optionsVi: ['một nhà thờ', 'một hiệu thuốc', 'một bệnh viện'] }),
    ] },
  w02d04: { heading: L('Coin culture: phone numbers in pairs', 'Góc văn hóa: số điện thoại đọc theo cặp'),
    blocks: [p('French phone numbers have ten digits, said in pairs: 06 12 34 56 78 = « zéro six, douze, trente-quatre, cinquante-six, soixante-dix-huit ». Mobile numbers start with 06 or 07. For emergencies, dial 112 (Europe), 15 (medical help), 17 (police) or 18 (fire brigade).', 'Số điện thoại Pháp có mười chữ số, đọc theo từng cặp: 06 12 34 56 78 = « zéro six, douze, trente-quatre, cinquante-six, soixante-dix-huit ». Số di động bắt đầu bằng 06 hoặc 07. Khi khẩn cấp, gọi 112 (châu Âu), 15 (cấp cứu y tế), 17 (cảnh sát) hoặc 18 (cứu hỏa).')],
    questions: x => [
      mcq(`${x}-cc-q1`, 'vocabulary', 'culture', L('How do French people say « 34 » in a phone number?', 'Người Pháp đọc « 34 » trong số điện thoại thế nào?'), ['trois, quatre', 'trente-quatre', 'quatre-trois'], 1, L('Pairs: trente-quatre.', 'Theo cặp: trente-quatre.')),
      mcq(`${x}-cc-q2`, 'vocabulary', 'culture', L('The fire brigade in France: dial…', 'Cứu hỏa ở Pháp: gọi số…'), ['15', '17', '18'], 2, L('18 (or 112).', '18 (hoặc 112).')),
    ] },
  w02d05: { heading: L('Coin culture: « le quart d’heure de politesse »', 'Góc văn hóa: « mười lăm phút lịch sự »'),
    blocks: [p('Invited to dinner at someone’s home at 20 h? Arriving exactly on time, or early, can surprise your hosts. Many French people arrive about ten or fifteen minutes late: « le quart d’heure de politesse ». For a work meeting or a doctor’s appointment, however, be on time!', 'Được mời ăn tối ở nhà ai đó lúc 20 giờ? Đến đúng giờ, hay đến sớm, có thể làm chủ nhà ngạc nhiên. Nhiều người Pháp đến muộn khoảng mười đến mười lăm phút: « le quart d’heure de politesse » (mười lăm phút lịch sự). Tuy nhiên, với cuộc họp công việc hay hẹn bác sĩ, hãy đến đúng giờ!')],
    questions: x => [
      mcq(`${x}-cc-q1`, 'vocabulary', 'culture', L('« Le quart d’heure de politesse » applies to…', '« Le quart d’heure de politesse » áp dụng cho…'), ['a dinner at a friend’s home', 'a job interview', 'a train'], 0, L('Only for invitations at home.', 'Chỉ cho lời mời đến nhà.'), { optionsVi: ['bữa tối ở nhà bạn bè', 'buổi phỏng vấn xin việc', 'chuyến tàu'] }),
    ] },
  w02d06: { heading: L('Coin culture: the tricolour flag', 'Góc văn hóa: lá cờ ba màu'),
    blocks: [p('The French flag has three vertical bands: blue, white and red — « le drapeau tricolore ». It dates from the French Revolution. The national anthem is « La Marseillaise », written in 1792.', 'Quốc kỳ Pháp có ba sọc dọc: xanh dương, trắng và đỏ — « le drapeau tricolore » (lá cờ ba màu). Lá cờ có từ thời Cách mạng Pháp. Quốc ca là « La Marseillaise », được sáng tác năm 1792.')],
    questions: x => [
      mcq(`${x}-cc-q1`, 'vocabulary', 'culture', L('The colours of the French flag are…', 'Màu của quốc kỳ Pháp là…'), ['blue, white, red', 'green, white, red', 'red, yellow, blue'], 0, L('Bleu, blanc, rouge.', 'Xanh dương, trắng, đỏ.'), { optionsVi: ['xanh dương, trắng, đỏ', 'xanh lá, trắng, đỏ', 'đỏ, vàng, xanh dương'] }),
      mcq(`${x}-cc-q2`, 'vocabulary', 'culture', L('The French national anthem is called…', 'Quốc ca Pháp tên là…'), ['La Parisienne', 'La Marseillaise', 'La Lyonnaise'], 1, L('La Marseillaise (1792).', 'La Marseillaise (1792).')),
    ] },
};
