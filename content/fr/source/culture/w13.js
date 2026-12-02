// « Coin culture » for Week 13 (added after Week 52; owner-approved, TASKS.md). Additive. AI-authored; not reviewed by a qualified teacher.
const { L, mcq } = require('../_lib');
const p = (en, vi) => ({ t: 'p', text: L(en, vi) });

module.exports = {
  w13d01: { heading: L('Coin culture: Jules Verne', 'Góc văn hóa: Jules Verne'),
    blocks: [p('Jules Verne, born in Nantes in 1828, imagined journeys that readers still love: « Vingt mille lieues sous les mers » (Twenty Thousand Leagues Under the Seas) and « Le Tour du monde en quatre-vingts jours » (Around the World in Eighty Days), first published in 1872. Il a beaucoup voyagé… surtout dans sa tête !', 'Jules Verne, sinh năm 1828 ở Nantes, đã tưởng tượng ra những chuyến phiêu lưu mà độc giả vẫn yêu thích: « Vingt mille lieues sous les mers » (Hai vạn dặm dưới đáy biển) và « Le Tour du monde en quatre-vingts jours » (Vòng quanh thế giới trong tám mươi ngày), xuất bản lần đầu năm 1872. Il a beaucoup voyagé… surtout dans sa tête ! (Ông đã du hành rất nhiều… chủ yếu trong trí tưởng tượng!)')],
    questions: x => [
      mcq(`${x}-cc-q1`, 'vocabulary', 'culture', L('In Jules Verne’s novel, Phileas Fogg goes around the world in…', 'Trong tiểu thuyết của Jules Verne, Phileas Fogg đi vòng quanh thế giới trong…'), ['eighty days', 'eight days', 'eighty years'], 0, L('« quatre-vingts jours ».', '« quatre-vingts jours » (tám mươi ngày).'), { optionsVi: ['tám mươi ngày', 'tám ngày', 'tám mươi năm'] }),
    ] },
  w13d02: { heading: L('Coin culture: Édith Piaf', 'Góc văn hóa: Édith Piaf'),
    blocks: [p('Édith Piaf, « la Môme Piaf » (the little sparrow), is one of the great voices of French song. In the 1940s she wrote the words of « La Vie en rose » and sang it, and in 1960 she recorded « Non, je ne regrette rien ». Her songs are still heard all over the world.', 'Édith Piaf, « la Môme Piaf » (chú chim sẻ nhỏ), là một trong những giọng ca lớn của nhạc Pháp. Trong thập niên 1940, bà viết lời và hát « La Vie en rose », và năm 1960 bà thu âm « Non, je ne regrette rien ». Những bài hát của bà vẫn được nghe khắp thế giới.')],
    questions: x => [
      mcq(`${x}-cc-q1`, 'vocabulary', 'culture', L('Which song did Édith Piaf sing?', 'Édith Piaf đã hát bài nào?'), ['La Vie en rose', 'Imagine', 'Yesterday'], 0, L('La Vie en rose (1940s).', 'La Vie en rose (thập niên 1940).')),
    ] },
  w13d03: { heading: L('Coin culture: Le Petit Prince', 'Góc văn hóa: Hoàng tử bé'),
    blocks: [p('« Le Petit Prince » by Antoine de Saint-Exupéry, a pilot and writer, was published in 1943. It is one of the most translated books in the world. Its most famous line: « On ne voit bien qu’avec le cœur. L’essentiel est invisible pour les yeux. »', '« Le Petit Prince » (Hoàng tử bé) của Antoine de Saint-Exupéry, một phi công và nhà văn, được xuất bản năm 1943. Đây là một trong những cuốn sách được dịch nhiều nhất thế giới. Câu nổi tiếng nhất: « On ne voit bien qu’avec le cœur. L’essentiel est invisible pour les yeux. » (Người ta chỉ nhìn thấy rõ bằng trái tim. Điều cốt yếu thì mắt không thấy được.)')],
    questions: x => [
      mcq(`${x}-cc-q1`, 'vocabulary', 'culture', L('Antoine de Saint-Exupéry was a writer and…', 'Antoine de Saint-Exupéry là nhà văn và…'), ['a pilot', 'a chef', 'a king'], 0, L('A pilot.', 'Một phi công.'), { optionsVi: ['một phi công', 'một đầu bếp', 'một vị vua'] }),
    ] },
  w13d04: { heading: L('Coin culture: red and white marks', 'Góc văn hóa: vạch sơn đỏ trắng'),
    blocks: [p('On weekends many French people go hiking (« faire de la randonnée »). Long-distance footpaths, « les sentiers de grande randonnée » (GR), are marked with a white stripe above a red one, painted on trees and rocks. Le week-end dernier, j’ai fait une randonnée !', 'Cuối tuần, nhiều người Pháp đi bộ đường dài (« faire de la randonnée »). Những đường mòn đường dài, « les sentiers de grande randonnée » (GR), được đánh dấu bằng một vạch trắng phía trên một vạch đỏ, sơn trên cây và đá. Le week-end dernier, j’ai fait une randonnée ! (Cuối tuần trước, tôi đã đi bộ đường dài!)')],
    questions: x => [
      mcq(`${x}-cc-q1`, 'vocabulary', 'culture', L('A GR footpath is marked with…', 'Đường mòn GR được đánh dấu bằng…'), ['a white stripe above a red one', 'a yellow arrow', 'nothing'], 0, L('White over red.', 'Trắng trên đỏ.'), { optionsVi: ['một vạch trắng phía trên một vạch đỏ', 'một mũi tên vàng', 'không có gì'] }),
    ] },
  w13d05: { heading: L('Coin culture: a beach in Paris', 'Góc văn hóa: bãi biển giữa Paris'),
    blocks: [p('Since 2002, every summer, « Paris Plages » turns the banks of the Seine into a beach: sand, deckchairs, games and activities for people who stay in the city. Vous avez déjà vu Paris Plages ?', 'Từ năm 2002, mỗi mùa hè, « Paris Plages » biến bờ sông Seine thành bãi biển: cát, ghế xếp, trò chơi và hoạt động cho những người ở lại thành phố. Vous avez déjà vu Paris Plages ? (Bạn đã từng thấy Paris Plages chưa?)')],
    questions: x => [
      mcq(`${x}-cc-q1`, 'vocabulary', 'culture', L('« Paris Plages » takes place…', '« Paris Plages » diễn ra…'), ['in summer, on the banks of the Seine', 'in winter, in the mountains', 'at the seaside in Normandy'], 0, L('Every summer since 2002.', 'Mỗi mùa hè từ năm 2002.'), { optionsVi: ['vào mùa hè, bên bờ sông Seine', 'vào mùa đông, trên núi', 'ở bờ biển Normandie'] }),
    ] },
  w13d06: { heading: L('Coin culture: Astérix', 'Góc văn hóa: Astérix'),
    blocks: [p('Astérix the Gaul was created in 1959 by René Goscinny (story) and Albert Uderzo (drawings). In his small village, the Gauls resist the Romans thanks to a magic potion. The comic books, full of puns, have been translated into dozens of languages.', 'Astérix người xứ Gaule ra đời năm 1959, do René Goscinny (cốt truyện) và Albert Uderzo (hình vẽ) sáng tác. Trong ngôi làng nhỏ, người Gaule chống lại quân La Mã nhờ một thứ thuốc thần. Bộ truyện tranh đầy những câu chơi chữ đã được dịch ra hàng chục ngôn ngữ.')],
    questions: x => [
      mcq(`${x}-cc-q1`, 'vocabulary', 'culture', L('In Astérix, the Gauls resist the Romans thanks to…', 'Trong Astérix, người Gaule chống lại quân La Mã nhờ…'), ['a magic potion', 'a big army', 'a wall'], 0, L('La potion magique.', 'Thuốc thần.'), { optionsVi: ['một thứ thuốc thần', 'một đội quân lớn', 'một bức tường'] }),
    ] },
};
