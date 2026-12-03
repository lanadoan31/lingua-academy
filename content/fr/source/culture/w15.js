// « Coin culture » for Week 15 (added after Week 52; owner-approved, TASKS.md). Additive. AI-authored; not reviewed by a qualified teacher.
const { L, mcq } = require('../_lib');
const p = (en, vi) => ({ t: 'p', text: L(en, vi) });

module.exports = {
  w15d01: { heading: L('Coin culture: school from age three', 'Góc văn hóa: đi học từ ba tuổi'),
    blocks: [p('In France, education is compulsory from age 3 (since 2019): children start at « l’école maternelle », then go to « l’école élémentaire » at 6, « le collège » at 11 and « le lycée » at 15. Quand j’étais petit, j’allais à la maternelle…', 'Ở Pháp, việc học là bắt buộc từ 3 tuổi (từ năm 2019): trẻ bắt đầu ở « l’école maternelle » (mẫu giáo), rồi lên « l’école élémentaire » (tiểu học) lúc 6 tuổi, « le collège » (trung học cơ sở) lúc 11 tuổi và « le lycée » (trung học phổ thông) lúc 15 tuổi. Quand j’étais petit, j’allais à la maternelle… (Hồi nhỏ, tôi đi mẫu giáo…)')],
    questions: x => [
      mcq(`${x}-cc-q1`, 'vocabulary', 'culture', L('In France, « le collège » is for pupils aged about…', 'Ở Pháp, « le collège » dành cho học sinh khoảng…'), ['3 to 6', '11 to 15', '18 to 22'], 1, L('Collège: lower secondary school, not a university.', 'Collège: trung học cơ sở, không phải đại học.'), { optionsVi: ['3 đến 6 tuổi', '11 đến 15 tuổi', '18 đến 22 tuổi'] }),
    ] },
  w15d02: { heading: L('Coin culture: Jules Ferry’s school', 'Góc văn hóa: trường học của Jules Ferry'),
    blocks: [p('In 1881–1882, laws named after the minister Jules Ferry made primary school free, compulsory and secular (« gratuite, obligatoire et laïque »). Many schools are named after him. Older French people remember ink, the blackboard and the « dictée ».', 'Năm 1881–1882, các đạo luật mang tên bộ trưởng Jules Ferry đã làm cho trường tiểu học trở nên miễn phí, bắt buộc và thế tục (« gratuite, obligatoire et laïque »). Nhiều trường học mang tên ông. Người Pháp lớn tuổi còn nhớ mực, bảng đen và bài « dictée » (chính tả).')],
    questions: x => [
      mcq(`${x}-cc-q1`, 'vocabulary', 'culture', L('Jules Ferry’s laws made primary school…', 'Các đạo luật Jules Ferry làm cho trường tiểu học…'), ['free, compulsory and secular', 'private and expensive', 'only for boys'], 0, L('Gratuite, obligatoire et laïque.', 'Miễn phí, bắt buộc và thế tục.'), { optionsVi: ['miễn phí, bắt buộc và thế tục', 'tư thục và đắt đỏ', 'chỉ dành cho con trai'] }),
    ] },
  w15d03: { heading: L('Coin culture: « les Trente Glorieuses »', 'Góc văn hóa: « Ba mươi năm vinh quang »'),
    blocks: [p('The thirty years after the Second World War, roughly 1945–1975, are called « les Trente Glorieuses » (the Glorious Thirty): France grew fast, families bought cars, fridges and televisions, and many people moved from the countryside to the cities. À cette époque, la vie changeait très vite.', 'Ba mươi năm sau Thế chiến II, khoảng 1945–1975, được gọi là « les Trente Glorieuses » (Ba mươi năm vinh quang): nước Pháp tăng trưởng nhanh, các gia đình mua xe hơi, tủ lạnh và tivi, và nhiều người rời nông thôn lên thành phố. À cette époque, la vie changeait très vite. (Thời đó, cuộc sống thay đổi rất nhanh.)')],
    questions: x => [
      mcq(`${x}-cc-q1`, 'vocabulary', 'culture', L('« Les Trente Glorieuses » were…', '« Les Trente Glorieuses » là…'), ['about thirty years of growth after 1945', 'thirty kings of France', 'a sports competition'], 0, L('Roughly 1945–1975.', 'Khoảng 1945–1975.'), { optionsVi: ['khoảng ba mươi năm tăng trưởng sau 1945', 'ba mươi vị vua của Pháp', 'một cuộc thi thể thao'] }),
    ] },
  w15d04: { heading: L('Coin culture: Le Petit Nicolas', 'Góc văn hóa: Nhóc Nicolas'),
    blocks: [p('« Le Petit Nicolas », created by René Goscinny (text) and Jean-Jacques Sempé (drawings) from 1959, tells the funny everyday life of a schoolboy and his friends in the imparfait and passé composé — a sentence in that style: « Quand on était à l’école, Alceste mangeait tout le temps. »', '« Le Petit Nicolas » (Nhóc Nicolas), do René Goscinny (lời) và Jean-Jacques Sempé (tranh) sáng tác từ năm 1959, kể cuộc sống hằng ngày vui nhộn của một cậu học sinh và bạn bè bằng thì imparfait và passé composé — một câu theo lối kể ấy: « Quand on était à l’école, Alceste mangeait tout le temps. » (Hồi ở trường, Alceste lúc nào cũng ăn.)')],
    questions: x => [
      mcq(`${x}-cc-q1`, 'vocabulary', 'culture', L('Le Petit Nicolas is…', 'Le Petit Nicolas là…'), ['a schoolboy in funny stories', 'a king', 'a cook'], 0, L('By Goscinny and Sempé.', 'Của Goscinny và Sempé.'), { optionsVi: ['một cậu học sinh trong những câu chuyện vui', 'một vị vua', 'một đầu bếp'] }),
    ] },
  w15d05: { heading: L('Coin culture: the Minitel', 'Góc văn hóa: Minitel'),
    blocks: [p('Before the Internet, millions of French homes had a Minitel, a small screen connected to the phone line, used from the 1980s to look up phone numbers, check train times or chat. The service closed on 30 June 2012. Avant, on utilisait le Minitel ; maintenant, on utilise Internet.', 'Trước Internet, hàng triệu gia đình Pháp có một chiếc Minitel, màn hình nhỏ nối với đường dây điện thoại, dùng từ thập niên 1980 để tra số điện thoại, xem giờ tàu hay trò chuyện. Dịch vụ ngừng hoạt động ngày 30 tháng sáu năm 2012. Avant, on utilisait le Minitel ; maintenant, on utilise Internet. (Trước đây người ta dùng Minitel; bây giờ người ta dùng Internet.)')],
    questions: x => [
      mcq(`${x}-cc-q1`, 'vocabulary', 'culture', L('The Minitel was…', 'Minitel là…'), ['a French screen service on the phone line, before the Internet', 'a small car', 'a metro line'], 0, L('Closed in 2012.', 'Ngừng năm 2012.'), { optionsVi: ['một dịch vụ màn hình qua đường điện thoại của Pháp, trước Internet', 'một chiếc xe nhỏ', 'một tuyến tàu điện ngầm'] }),
    ] },
  w15d06: { heading: L('Coin culture: la 2 CV', 'Góc văn hóa: xe 2 CV'),
    blocks: [p('The Citroën 2 CV, a small, simple and cheap car, was produced from 1948 to 1990. With its round shape and soft roof, it became a symbol of the post-war years. Mes grands-parents avaient une 2 CV !', 'Citroën 2 CV, chiếc xe hơi nhỏ, đơn giản và rẻ, được sản xuất từ năm 1948 đến năm 1990. Với dáng tròn và mui mềm, nó trở thành biểu tượng của những năm sau chiến tranh. Mes grands-parents avaient une 2 CV ! (Ông bà tôi từng có một chiếc 2 CV!)')],
    questions: x => [
      mcq(`${x}-cc-q1`, 'vocabulary', 'culture', L('The 2 CV is…', '2 CV là…'), ['a small car', 'a train', 'a cheese'], 0, L('Citroën, 1948–1990.', 'Citroën, 1948–1990.'), { optionsVi: ['một chiếc xe hơi nhỏ', 'một đoàn tàu', 'một loại phô mai'] }),
    ] },
};
