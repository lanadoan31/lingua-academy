// « Coin culture » for Week 34 (added after Week 52; owner-approved, TASKS.md). Additive. AI-authored; not reviewed by a qualified teacher.
const { L, mcq } = require('../_lib');
const p = (en, vi) => ({ t: 'p', text: L(en, vi) });

module.exports = {
  w34d01: { heading: L('Coin culture: three registers', 'Góc văn hóa: ba văn phong'),
    blocks: [p('French grammars often describe three registers: « soutenu » (formal: « Je l’ignore »), « courant » (standard: « Je ne sais pas ») and « familier » (informal: « Je sais pas »). The same idea can be dressed in three outfits — the art is choosing the right one for the situation.', 'Sách ngữ pháp tiếng Pháp thường mô tả ba văn phong: « soutenu » (trang trọng: « Je l’ignore »), « courant » (thông thường: « Je ne sais pas ») và « familier » (thân mật: « Je sais pas »). Cùng một ý có thể khoác ba bộ trang phục — nghệ thuật là chọn đúng bộ cho từng hoàn cảnh.')],
    questions: x => [
      mcq(`${x}-cc-q1`, 'vocabulary', 'culture', L('« Je sais pas » (without ne) is…', '« Je sais pas » (không có ne) thuộc văn phong…'), ['familier', 'soutenu', 'courant'], 0, L('Informal spoken French.', 'Tiếng Pháp nói thân mật.')),
    ] },
  w34d02: { heading: L('Coin culture: tu at work?', 'Góc văn hóa: xưng tu ở chỗ làm?'),
    blocks: [p('In many French companies, especially young ones, colleagues quickly say tu to each other, sometimes even to their boss. In administrations, banks and traditional firms, vous remains the rule. When in doubt, start with vous and wait for the other person to suggest tu.', 'Ở nhiều công ty Pháp, nhất là những công ty trẻ, đồng nghiệp nhanh chóng xưng tu với nhau, đôi khi cả với sếp. Ở cơ quan hành chính, ngân hàng và các công ty truyền thống, vous vẫn là quy tắc. Khi phân vân, hãy bắt đầu bằng vous và chờ người kia đề nghị xưng tu.')],
    questions: x => [
      mcq(`${x}-cc-q1`, 'vocabulary', 'culture', L('At work in France, when in doubt, you should…', 'Ở chỗ làm tại Pháp, khi phân vân, bạn nên…'), ['start with vous', 'always use tu', 'avoid speaking'], 0, L('Wait for the other person to suggest tu.', 'Chờ người kia đề nghị xưng tu.'), { optionsVi: ['bắt đầu bằng vous', 'luôn xưng tu', 'tránh nói chuyện'] }),
    ] },
  w34d03: { heading: L('Coin culture: a novel in letters', 'Góc văn hóa: tiểu thuyết bằng thư'),
    blocks: [p('« Les Liaisons dangereuses » (1782), by Choderlos de Laclos, is a novel made only of letters. Two aristocrats write to each other in an extremely elegant style… to plan cruel manipulations. The register of a letter can hide many things!', '« Les Liaisons dangereuses » (Những mối quan hệ nguy hiểm, 1782) của Choderlos de Laclos là một tiểu thuyết chỉ gồm những lá thư. Hai nhà quý tộc viết thư cho nhau với văn phong vô cùng thanh lịch… để lên kế hoạch cho những âm mưu thao túng tàn nhẫn. Văn phong của một lá thư có thể che giấu nhiều điều!')],
    questions: x => [
      mcq(`${x}-cc-q1`, 'vocabulary', 'culture', L('« Les Liaisons dangereuses » is a novel made of…', '« Les Liaisons dangereuses » là một tiểu thuyết gồm…'), ['letters', 'poems', 'songs'], 0, L('Laclos, 1782.', 'Laclos, 1782.'), { optionsVi: ['những lá thư', 'những bài thơ', 'những bài hát'] }),
    ] },
  w34d04: { heading: L('Coin culture: the first paid holidays', 'Góc văn hóa: kỳ nghỉ có lương đầu tiên'),
    blocks: [p('In 1936, the Front populaire government gave French workers two weeks of paid holidays for the first time. That summer, for some workers, it was the first time they saw the sea. Today employees have five weeks — and a formal email is the usual way to ask for « un congé ».', 'Năm 1936, chính phủ Mặt trận Bình dân (Front populaire) lần đầu tiên cho công nhân Pháp hai tuần nghỉ phép có lương. Mùa hè năm đó, có những người lao động lần đầu được thấy biển. Ngày nay người làm công có năm tuần — và một email trang trọng là cách thông thường để xin « un congé » (nghỉ phép).')],
    questions: x => [
      mcq(`${x}-cc-q1`, 'vocabulary', 'culture', L('The first paid holidays for French workers date from…', 'Kỳ nghỉ có lương đầu tiên của công nhân Pháp có từ năm…'), ['1936', '1789', '1968'], 0, L('The Front populaire, two weeks.', 'Mặt trận Bình dân, hai tuần.')),
    ] },
  w34d05: { heading: L('Coin culture: Bonjour, Salut, Coucou', 'Góc văn hóa: Bonjour, Salut, Coucou'),
    blocks: [p('Three hellos, three registers: « Bonjour » works everywhere; « Salut » is for friends and colleagues you say tu to; « Coucou » is affectionate, for family and close friends. In the evening, « Bonsoir » replaces « Bonjour ». And never just « Salut » to your bank adviser!', 'Ba lời chào, ba văn phong: « Bonjour » dùng được ở mọi nơi; « Salut » dành cho bạn bè và đồng nghiệp mà bạn xưng tu; « Coucou » thân thương, dành cho gia đình và bạn thân. Buổi tối, « Bonsoir » thay cho « Bonjour ». Và đừng bao giờ chỉ nói « Salut » với nhân viên tư vấn ngân hàng của bạn!')],
    questions: x => [
      mcq(`${x}-cc-q1`, 'vocabulary', 'culture', L('You greet your bank adviser. You say…', 'Bạn chào nhân viên tư vấn ngân hàng. Bạn nói…'), ['Coucou !', 'Salut !', 'Bonjour, madame.'], 2, L('Bonjour works everywhere.', 'Bonjour dùng được ở mọi nơi.')),
    ] },
  w34d06: { heading: L('Coin culture: thirty-four weeks of France', 'Góc văn hóa: ba mươi tư tuần về nước Pháp'),
    blocks: [p('From la bise to Camus, from the Eiffel Tower to the Encyclopédie: in thirty-four weeks you have met France through its manners, its food, its history and its words. From Week 35, the course puts French culture first — every week, in every session.', 'Từ la bise đến Camus, từ tháp Eiffel đến Bách khoa toàn thư: trong ba mươi tư tuần, bạn đã gặp nước Pháp qua phép lịch sự, ẩm thực, lịch sử và ngôn từ của nó. Từ tuần 35, khóa học đặt văn hóa Pháp lên hàng đầu — mỗi tuần, trong mỗi buổi học.')],
    questions: x => [
      mcq(`${x}-cc-q1`, 'vocabulary', 'culture', L('« Le verlan » is…', '« Le verlan » là…'), ['a slang that reverses syllables', 'a formal letter', 'a type of cheese'], 0, L('Week 33.', 'Tuần 33.'), { optionsVi: ['một kiểu tiếng lóng đảo âm tiết', 'một lá thư trang trọng', 'một loại phô mai'] }),
      mcq(`${x}-cc-q2`, 'vocabulary', 'culture', L('The first paid holidays in France date from…', 'Kỳ nghỉ có lương đầu tiên ở Pháp có từ năm…'), ['1905', '1936', '1998'], 1, L('Week 34, session 4.', 'Tuần 34, buổi 4.')),
    ] },
};
