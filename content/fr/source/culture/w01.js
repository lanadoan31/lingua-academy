// « Coin culture » for Week 1 (added after Week 52; owner-approved, TASKS.md). Additive: appended to each day's consolidation activity by ../_culture.js. AI-authored; not reviewed by a qualified teacher.
const { L, mcq } = require('../_lib');
const p = (en, vi) => ({ t: 'p', text: L(en, vi) });

module.exports = {
  w01d01: { heading: L('Coin culture: la bise', 'Góc văn hóa: la bise'),
    blocks: [p('Between friends and family, French people often greet each other with « la bise »: light kisses on the cheeks. The number of kisses depends on the region — often two, sometimes one, three or four. At work and with people you do not know, a handshake (« une poignée de main ») is the usual greeting.', 'Giữa bạn bè và người thân, người Pháp thường chào nhau bằng « la bise »: những cái hôn nhẹ lên má. Số lần hôn tùy vùng — thường là hai, đôi khi một, ba hoặc bốn. Ở chỗ làm và với người lạ, cách chào thông thường là bắt tay (« une poignée de main »).')],
    questions: x => [
      mcq(`${x}-cc-q1`, 'vocabulary', 'culture', L('You meet a new colleague at work. The usual greeting is…', 'Bạn gặp một đồng nghiệp mới ở chỗ làm. Cách chào thông thường là…'), ['la bise', 'a handshake', 'a bow'], 1, L('Handshake at work; la bise between friends.', 'Bắt tay ở chỗ làm; la bise giữa bạn bè.'), { optionsVi: ['la bise', 'bắt tay', 'cúi chào'] }),
      mcq(`${x}-cc-q2`, 'vocabulary', 'culture', L('How many kisses in « la bise »?', '« La bise » hôn mấy lần?'), ['always two', 'it depends on the region', 'always four'], 1, L('Often two, but it varies from region to region.', 'Thường là hai, nhưng khác nhau tùy vùng.'), { optionsVi: ['luôn là hai', 'tùy theo vùng', 'luôn là bốn'] }),
    ] },
  w01d02: { heading: L('Coin culture: the guardians of the language', 'Góc văn hóa: những người gìn giữ ngôn ngữ'),
    blocks: [p('The Académie française was founded in 1635 by Cardinal Richelieu. Its forty members, nicknamed « les Immortels », work on a dictionary of the French language. Accents such as é, è, ê and the cedilla ç are part of the spelling: a missing accent can change the word (« ou » = or, « où » = where).', 'Viện Hàn lâm Pháp (Académie française) được Hồng y Richelieu thành lập năm 1635. Bốn mươi thành viên của viện, được gọi là « les Immortels » (những người bất tử), biên soạn một cuốn từ điển tiếng Pháp. Các dấu như é, è, ê và dấu móc ç là một phần của chính tả: thiếu dấu có thể làm đổi nghĩa từ (« ou » = hoặc, « où » = ở đâu).')],
    questions: x => [
      mcq(`${x}-cc-q1`, 'vocabulary', 'culture', L('The Académie française was founded in…', 'Viện Hàn lâm Pháp được thành lập năm…'), ['1635', '1789', '1900'], 0, L('By Cardinal Richelieu, in 1635.', 'Do Hồng y Richelieu, năm 1635.')),
      mcq(`${x}-cc-q2`, 'vocabulary', 'culture', L('« où » (with an accent) means…', '« où » (có dấu) nghĩa là…'), ['or', 'where', 'yes'], 1, L('ou = or; où = where.', 'ou = hoặc; où = ở đâu.'), { optionsVi: ['hoặc', 'ở đâu', 'vâng'] }),
    ] },
  w01d03: { heading: L('Coin culture: « Bonjour, madame ! »', 'Góc văn hóa: « Bonjour, madame ! »'),
    blocks: [p('In France, you say « Bonjour » when you enter a shop, a bakery or a doctor’s waiting room, and « Au revoir » when you leave. Adding « madame » or « monsieur » is even more polite. Asking a question without saying « bonjour » first can seem rude.', 'Ở Pháp, bạn nói « Bonjour » khi bước vào cửa hàng, tiệm bánh hay phòng chờ bác sĩ, và « Au revoir » khi ra về. Thêm « madame » hoặc « monsieur » thì càng lịch sự. Hỏi điều gì đó mà không chào « bonjour » trước có thể bị coi là bất lịch sự.')],
    questions: x => [
      mcq(`${x}-cc-q1`, 'vocabulary', 'culture', L('You enter a bakery. The first thing to say is…', 'Bạn bước vào tiệm bánh. Điều đầu tiên cần nói là…'), ['Une baguette !', 'Bonjour, madame.', 'Au revoir.'], 1, L('Greet first, then ask.', 'Chào trước, rồi mới hỏi.')),
    ] },
  w01d04: { heading: L('Coin culture: the motto of the Republic', 'Góc văn hóa: khẩu hiệu của nền Cộng hòa'),
    blocks: [p('« Liberté, Égalité, Fraternité » (liberty, equality, fraternity) is the motto of the French Republic. It comes from the time of the French Revolution and is written on town halls, schools and coins.', '« Liberté, Égalité, Fraternité » (tự do, bình đẳng, bác ái) là khẩu hiệu của nước Cộng hòa Pháp. Khẩu hiệu này có từ thời Cách mạng Pháp và được ghi trên tòa thị chính, trường học và đồng xu.')],
    questions: x => [
      mcq(`${x}-cc-q1`, 'vocabulary', 'culture', L('Complete the motto: « Liberté, Égalité, … »', 'Hoàn thành khẩu hiệu: « Liberté, Égalité, … »'), ['Fraternité', 'Société', 'Beauté'], 0, L('Liberté, Égalité, Fraternité.', 'Liberté, Égalité, Fraternité.')),
    ] },
  w01d05: { heading: L('Coin culture: tu or vous?', 'Góc văn hóa: tu hay vous?'),
    blocks: [p('Choosing tu or vous is part of French politeness. Use vous with strangers, older people, in shops and at work with people you don’t know well. Use tu with friends, family and children. When a French person says « On peut se tutoyer ? », they are offering to switch to tu.', 'Chọn tu hay vous là một phần của phép lịch sự Pháp. Dùng vous với người lạ, người lớn tuổi, ở cửa hàng và ở chỗ làm với người chưa thân. Dùng tu với bạn bè, gia đình và trẻ em. Khi một người Pháp nói « On peut se tutoyer ? », họ đang đề nghị chuyển sang xưng tu.')],
    questions: x => [
      mcq(`${x}-cc-q1`, 'vocabulary', 'culture', L('« On peut se tutoyer ? » means…', '« On peut se tutoyer ? » nghĩa là…'), ['Shall we use tu with each other?', 'Shall we go out?', 'Can you repeat?'], 0, L('se tutoyer = to say tu to each other.', 'se tutoyer = xưng tu với nhau.'), { optionsVi: ['Mình xưng tu với nhau nhé?', 'Mình đi chơi nhé?', 'Bạn nhắc lại được không?'] }),
      mcq(`${x}-cc-q2`, 'vocabulary', 'culture', L('You speak to an older stranger in the street. You use…', 'Bạn nói chuyện với một người lớn tuổi lạ trên phố. Bạn dùng…'), ['tu', 'vous'], 1, L('Strangers and older people: vous.', 'Người lạ và người lớn tuổi: vous.')),
    ] },
  w01d06: { heading: L('Coin culture: the Eiffel Tower', 'Góc văn hóa: tháp Eiffel'),
    blocks: [p('La tour Eiffel was built by Gustave Eiffel’s company for the Exposition universelle (World’s Fair) of 1889 in Paris. It was meant to be temporary, and many artists criticised it at first. Today it is the symbol of Paris.', 'Tháp Eiffel (la tour Eiffel) được công ty của Gustave Eiffel xây dựng cho Hội chợ Thế giới (Exposition universelle) năm 1889 ở Paris. Ban đầu tháp chỉ định tồn tại tạm thời, và nhiều nghệ sĩ từng chỉ trích nó. Ngày nay, tháp là biểu tượng của Paris.')],
    questions: x => [
      mcq(`${x}-cc-q1`, 'vocabulary', 'culture', L('The Eiffel Tower was built for the World’s Fair of…', 'Tháp Eiffel được xây cho Hội chợ Thế giới năm…'), ['1789', '1889', '1989'], 1, L('1889.', '1889.')),
    ] },
};
