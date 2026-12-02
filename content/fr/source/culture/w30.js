// « Coin culture » for Week 30 (added after Week 52; owner-approved, TASKS.md). Additive. AI-authored; not reviewed by a qualified teacher.
const { L, mcq } = require('../_lib');
const p = (en, vi) => ({ t: 'p', text: L(en, vi) });

module.exports = {
  w30d01: { heading: L('Coin culture: the Appeal of 18 June', 'Góc văn hóa: Lời kêu gọi ngày 18 tháng sáu'),
    blocks: [p('On 18 June 1940, after the French defeat, General de Gaulle spoke on BBC radio from London and called on the French to continue the fight. Few people heard it live, but the « Appel du 18 Juin » became the symbol of the Resistance. Il a dit que la flamme de la Résistance ne devait pas s’éteindre.', 'Ngày 18 tháng sáu năm 1940, sau thất bại của Pháp, tướng de Gaulle phát biểu trên đài BBC từ London và kêu gọi người Pháp tiếp tục chiến đấu. Ít người được nghe trực tiếp, nhưng « Appel du 18 Juin » (Lời kêu gọi ngày 18 tháng sáu) đã trở thành biểu tượng của cuộc Kháng chiến. Il a dit que la flamme de la Résistance ne devait pas s’éteindre. (Ông nói rằng ngọn lửa Kháng chiến không được phép tắt.)')],
    questions: x => [
      mcq(`${x}-cc-q1`, 'vocabulary', 'culture', L('On 18 June 1940, de Gaulle spoke…', 'Ngày 18 tháng sáu năm 1940, de Gaulle phát biểu…'), ['on BBC radio from London', 'on television in Paris', 'in Lyon'], 0, L('The Appel du 18 Juin.', 'Lời kêu gọi ngày 18 tháng sáu.'), { optionsVi: ['trên đài BBC từ London', 'trên truyền hình ở Paris', 'ở Lyon'] }),
    ] },
  w30d02: { heading: L('Coin culture: « Allô ? »', 'Góc văn hóa: « Allô ? »'),
    blocks: [p('In France, people answer the phone with « Allô ? » — normally only on the phone. At the office: « Société Durand, bonjour. » To take a message: « C’est de la part de qui ? » (Who is calling?) and « Je lui dirai que vous avez appelé. »', 'Ở Pháp, người ta trả lời điện thoại bằng « Allô ? » — thường chỉ dùng khi gọi điện. Ở văn phòng: « Société Durand, bonjour. » Để nhận lời nhắn: « C’est de la part de qui ? » (Ai đang gọi đấy ạ?) và « Je lui dirai que vous avez appelé. » (Tôi sẽ nói với anh/chị ấy là anh/chị đã gọi.)')],
    questions: x => [
      mcq(`${x}-cc-q1`, 'vocabulary', 'culture', L('« C’est de la part de qui ? » means…', '« C’est de la part de qui ? » nghĩa là…'), ['Who is calling?', 'Where are you?', 'What time is it?'], 0, L('To ask the caller’s name.', 'Để hỏi tên người gọi.'), { optionsVi: ['Ai đang gọi đấy?', 'Bạn đang ở đâu?', 'Mấy giờ rồi?'] }),
    ] },
  w30d03: { heading: L('Coin culture: a newspaper that bites', 'Góc văn hóa: tờ báo biết cắn'),
    blocks: [p('« Le Canard enchaîné », a satirical weekly founded in 1915, has no advertising and is famous for its investigations and its puns (« canard » is slang for a newspaper). « Le Monde », a daily evening paper, was founded in 1944. On dit que le Canard sait tout…', '« Le Canard enchaîné », tuần báo trào phúng thành lập năm 1915, không có quảng cáo và nổi tiếng với các cuộc điều tra cùng những câu chơi chữ (« canard » là tiếng lóng chỉ tờ báo). « Le Monde », nhật báo phát hành buổi chiều, ra đời năm 1944. On dit que le Canard sait tout… (Người ta nói tờ Canard biết hết mọi chuyện…)')],
    questions: x => [
      mcq(`${x}-cc-q1`, 'vocabulary', 'culture', L('« Le Canard enchaîné » is…', '« Le Canard enchaîné » là…'), ['a satirical weekly', 'a TV channel', 'a duck farm'], 0, L('Since 1915, no advertising.', 'Từ năm 1915, không quảng cáo.'), { optionsVi: ['một tuần báo trào phúng', 'một kênh truyền hình', 'một trại nuôi vịt'] }),
    ] },
  w30d04: { heading: L('Coin culture: one of the oldest news agencies', 'Góc văn hóa: một trong những hãng tin lâu đời nhất'),
    blocks: [p('In 1835, Charles-Louis Havas founded in Paris one of the first news agencies in the world. Its news branch became, in 1944, the Agence France-Presse (AFP), which still sends news to media all over the world. Ils nous ont demandé de vérifier nos sources — a good rule for journalists.', 'Năm 1835, Charles-Louis Havas lập ra ở Paris một trong những hãng tin đầu tiên trên thế giới. Năm 1944, bộ phận tin tức của hãng trở thành Agence France-Presse (AFP), vẫn đang cung cấp tin cho báo chí khắp thế giới. Ils nous ont demandé de vérifier nos sources (Họ yêu cầu chúng tôi kiểm tra nguồn tin) — một quy tắc tốt cho nhà báo.')],
    questions: x => [
      mcq(`${x}-cc-q1`, 'vocabulary', 'culture', L('The AFP grew out of an agency founded in 1835 by…', 'AFP phát triển từ một hãng tin do ai lập năm 1835?'), ['Charles-Louis Havas', 'Victor Hugo', 'Napoléon'], 0, L('Agence Havas → AFP (1944).', 'Hãng Havas → AFP (1944).')),
    ] },
  w30d05: { heading: L('Coin culture: messages by tower', 'Góc văn hóa: truyền tin qua tháp'),
    blocks: [p('In 1794, long before the telephone, France used the optical telegraph invented by Claude Chappe: towers with moving arms, placed on hills, sent coded messages from tower to tower. A message could cross France in a few hours. Le messager disait que la nouvelle était arrivée !', 'Năm 1794, rất lâu trước điện thoại, nước Pháp đã dùng máy điện báo quang học do Claude Chappe phát minh: những ngọn tháp có cánh tay chuyển động, đặt trên các ngọn đồi, gửi tin nhắn mã hóa từ tháp này sang tháp khác. Một bức tin có thể đi qua nước Pháp trong vài giờ. Le messager disait que la nouvelle était arrivée ! (Người đưa tin nói rằng tin đã đến!)')],
    questions: x => [
      mcq(`${x}-cc-q1`, 'vocabulary', 'culture', L('Claude Chappe’s telegraph sent messages using…', 'Máy điện báo của Claude Chappe gửi tin bằng…'), ['towers with moving arms', 'electric cables', 'pigeons'], 0, L('An optical telegraph, from 1794.', 'Điện báo quang học, từ năm 1794.'), { optionsVi: ['các ngọn tháp có cánh tay chuyển động', 'dây cáp điện', 'chim bồ câu'] }),
    ] },
  w30d06: { heading: L('Coin culture: the law on press freedom', 'Góc văn hóa: luật tự do báo chí'),
    blocks: [p('The law of 29 July 1881 on the freedom of the press is still one of the foundations of French public life. It begins: « L’imprimerie et la librairie sont libres. » It also protects people against defamation. Une loi qui a plus de cent quarante ans !', 'Đạo luật ngày 29 tháng bảy năm 1881 về tự do báo chí vẫn là một trong những nền tảng của đời sống công cộng ở Pháp. Nó bắt đầu bằng: « L’imprimerie et la librairie sont libres. » (Việc in ấn và xuất bản sách là tự do.) Nó cũng bảo vệ con người trước sự phỉ báng. Une loi qui a plus de cent quarante ans ! (Một đạo luật đã hơn một trăm bốn mươi năm tuổi!)')],
    questions: x => [
      mcq(`${x}-cc-q1`, 'vocabulary', 'culture', L('The French law on freedom of the press dates from…', 'Luật tự do báo chí của Pháp có từ năm…'), ['1789', '1881', '1968'], 1, L('29 July 1881.', '29 tháng bảy năm 1881.')),
    ] },
};
