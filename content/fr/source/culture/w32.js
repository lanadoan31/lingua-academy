// « Coin culture » for Week 32 (added after Week 52; owner-approved, TASKS.md). Additive. AI-authored; not reviewed by a qualified teacher.
const { L, mcq } = require('../_lib');
const p = (en, vi) => ({ t: 'p', text: L(en, vi) });

module.exports = {
  w32d01: { heading: L('Coin culture: one of the first French newspapers', 'Góc văn hóa: một trong những tờ báo Pháp đầu tiên'),
    blocks: [p('In 1631, Théophraste Renaudot, a doctor, founded « La Gazette », one of the first newspapers in France, with the support of Cardinal Richelieu. A French literary prize created in 1926 by journalists, the « prix Renaudot », bears his name. Selon les historiens, c’est l’un des premiers hebdomadaires français.', 'Năm 1631, Théophraste Renaudot, một bác sĩ, thành lập « La Gazette », một trong những tờ báo đầu tiên của Pháp, với sự ủng hộ của Hồng y Richelieu. Một giải thưởng văn học Pháp do các nhà báo lập ra năm 1926, « prix Renaudot », mang tên ông. Selon les historiens, c’est l’un des premiers hebdomadaires français. (Theo các nhà sử học, đó là một trong những tuần báo đầu tiên của Pháp.)')],
    questions: x => [
      mcq(`${x}-cc-q1`, 'vocabulary', 'culture', L('« La Gazette » was founded in 1631 by…', '« La Gazette » được thành lập năm 1631 bởi…'), ['Théophraste Renaudot', 'Victor Hugo', 'Émile Zola'], 0, L('A doctor, supported by Richelieu.', 'Một bác sĩ, được Richelieu ủng hộ.')),
    ] },
  w32d02: { heading: L('Coin culture: « Ici Londres »', 'Góc văn hóa: « Đây là London »'),
    blocks: [p('During the Second World War, French people listened in secret to the BBC’s French programme, which began « Ici Londres ! Les Français parlent aux Français ». It broadcast strange « messages personnels » — « Les sanglots longs des violons… » — which were coded signals for the Resistance.', 'Trong Thế chiến II, người Pháp nghe lén chương trình tiếng Pháp của đài BBC, mở đầu bằng câu « Ici Londres ! Les Français parlent aux Français » (Đây là London! Người Pháp nói với người Pháp). Chương trình phát những « messages personnels » (lời nhắn cá nhân) kỳ lạ — « Les sanglots longs des violons… » — thật ra là tín hiệu mật cho quân Kháng chiến.')],
    questions: x => [
      mcq(`${x}-cc-q1`, 'vocabulary', 'culture', L('The BBC’s « messages personnels » were…', '« Messages personnels » của đài BBC là…'), ['coded signals for the Resistance', 'advertisements', 'weather forecasts'], 0, L('Secret signals.', 'Tín hiệu mật.'), { optionsVi: ['tín hiệu mật cho quân Kháng chiến', 'quảng cáo', 'dự báo thời tiết'] }),
    ] },
  w32d03: { heading: L('Coin culture: the Centre Pompidou', 'Góc văn hóa: Trung tâm Pompidou'),
    blocks: [p('The Centre Pompidou, opened in 1977 in the heart of Paris, surprised everyone: its pipes, escalators and coloured tubes are on the outside. It houses a large museum of modern art and a public library. It closed in 2025 for a major renovation and is due to reopen around 2030. Some called it a « refinery »; today it is one of the city’s symbols.', 'Trung tâm Pompidou, mở cửa năm 1977 giữa lòng Paris, đã làm mọi người ngạc nhiên: các đường ống, thang cuốn và những ống màu nằm ở bên ngoài. Nơi đây có một bảo tàng nghệ thuật hiện đại lớn và một thư viện công cộng. Nó đóng cửa từ năm 2025 để cải tạo lớn và dự kiến mở lại vào khoảng năm 2030. Có người gọi nó là « nhà máy lọc dầu »; ngày nay nó là một trong những biểu tượng của thành phố.')],
    questions: x => [
      mcq(`${x}-cc-q1`, 'vocabulary', 'culture', L('What is unusual about the Centre Pompidou?', 'Trung tâm Pompidou có gì khác thường?'), ['its pipes and escalators are on the outside', 'it is underground', 'it is made of gold'], 0, L('Opened in 1977.', 'Mở cửa năm 1977.'), { optionsVi: ['các đường ống và thang cuốn nằm bên ngoài', 'nó ở dưới lòng đất', 'nó làm bằng vàng'] }),
    ] },
  w32d04: { heading: L('Coin culture: Montaigne’s Essays', 'Góc văn hóa: Tiểu luận của Montaigne'),
    blocks: [p('In 1580, Michel de Montaigne published his « Essais », in which he observes himself and the world with curiosity and doubt. His motto was « Que sais-je ? » (What do I know?). He invented the « essay » as a genre — the art of thinking freely in writing.', 'Năm 1580, Michel de Montaigne xuất bản tập « Essais » (Tiểu luận), trong đó ông quan sát bản thân và thế giới với sự tò mò và hoài nghi. Châm ngôn của ông là « Que sais-je ? » (Tôi biết gì?). Ông đã tạo ra thể loại « tiểu luận » — nghệ thuật suy nghĩ tự do trên trang viết.')],
    questions: x => [
      mcq(`${x}-cc-q1`, 'vocabulary', 'culture', L('Montaigne’s motto was…', 'Châm ngôn của Montaigne là…'), ['« Que sais-je ? »', '« Je pense, donc je suis. »', '« Liberté, Égalité, Fraternité »'], 0, L('What do I know?', 'Tôi biết gì?')),
    ] },
  w32d05: { heading: L('Coin culture: the Morris columns', 'Góc văn hóa: cột quảng cáo Morris'),
    blocks: [p('In Paris streets, green cylindrical columns covered with posters for plays and films are called « colonnes Morris », after the printer Gabriel Morris, who obtained the right to put them up in 1868. They are a small piece of Parisian street culture — like a press review in posters.', 'Trên đường phố Paris, những chiếc cột hình trụ màu xanh lá dán đầy áp phích kịch và phim được gọi là « colonnes Morris », theo tên nhà in Gabriel Morris, người được cấp quyền dựng chúng năm 1868. Chúng là một mảnh nhỏ của văn hóa đường phố Paris — như một bản điểm báo bằng áp phích.')],
    questions: x => [
      mcq(`${x}-cc-q1`, 'vocabulary', 'culture', L('A « colonne Morris » is…', '« Colonne Morris » là…'), ['a street column for posters', 'a Roman column', 'a newspaper'], 0, L('Since 1868, in Paris.', 'Từ năm 1868, ở Paris.'), { optionsVi: ['một cột dán áp phích trên phố', 'một cột La Mã', 'một tờ báo'] }),
    ] },
  w32d06: { heading: L('Coin culture: Albert Camus', 'Góc văn hóa: Albert Camus'),
    blocks: [p('Albert Camus, born in Algeria in 1913, wrote « L’Étranger » (The Stranger, 1942) and « La Peste » (The Plague, 1947). In 1957 he received the Nobel Prize in Literature; he was one of the youngest writers ever to win it. Il a dit, dans son discours, que l’écrivain devait servir la vérité et la liberté.', 'Albert Camus, sinh năm 1913 ở Algérie, đã viết « L’Étranger » (Người xa lạ, 1942) và « La Peste » (Dịch hạch, 1947). Năm 1957, ông nhận giải Nobel Văn học; ông là một trong những nhà văn trẻ nhất từng đoạt giải. Il a dit, dans son discours, que l’écrivain devait servir la vérité et la liberté. (Trong bài diễn văn, ông nói rằng nhà văn phải phục vụ sự thật và tự do.)')],
    questions: x => [
      mcq(`${x}-cc-q1`, 'vocabulary', 'culture', L('Albert Camus received the Nobel Prize in Literature in…', 'Albert Camus nhận giải Nobel Văn học năm…'), ['1957', '1900', '2000'], 0, L('1957.', '1957.')),
    ] },
};
