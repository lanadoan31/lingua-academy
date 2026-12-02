// « Coin culture » for Week 14 (added after Week 52; owner-approved, TASKS.md). Additive. AI-authored; not reviewed by a qualified teacher.
const { L, mcq } = require('../_lib');
const p = (en, vi) => ({ t: 'p', text: L(en, vi) });

module.exports = {
  w14d01: { heading: L('Coin culture: Napoléon, born in Corsica', 'Góc văn hóa: Napoléon, sinh ra ở Corse'),
    blocks: [p('Napoléon Bonaparte est né à Ajaccio, en Corse, en 1769. He became Emperor of the French in 1804. Many French institutions date from his time, such as the Civil Code (« le Code civil », 1804) and the lycées.', 'Napoléon Bonaparte est né à Ajaccio, en Corse, en 1769 (sinh năm 1769 ở Ajaccio, đảo Corse). Ông trở thành Hoàng đế của người Pháp năm 1804. Nhiều thể chế của Pháp có từ thời ông, như Bộ luật Dân sự (« le Code civil », 1804) và các trường trung học phổ thông (lycée).')],
    questions: x => [
      mcq(`${x}-cc-q1`, 'vocabulary', 'culture', L('Napoléon was born in…', 'Napoléon sinh ra ở…'), ['Paris', 'Ajaccio, in Corsica', 'Lyon'], 1, L('Il est né à Ajaccio.', 'Il est né à Ajaccio.'), { optionsVi: ['Paris', 'Ajaccio, đảo Corse', 'Lyon'] }),
    ] },
  w14d02: { heading: L('Coin culture: Joséphine Baker', 'Góc văn hóa: Joséphine Baker'),
    blocks: [p('Joséphine Baker was born in the United States and became a star of the Paris music hall in the 1920s. She became French, joined the Resistance during the Second World War and fought racism. In 2021 she entered the Panthéon (a symbolic tomb; she is buried in Monaco), one of very few women honoured there.', 'Joséphine Baker sinh ra ở Mỹ và trở thành ngôi sao của các nhà hát ca múa nhạc Paris trong thập niên 1920. Bà nhập quốc tịch Pháp, tham gia Kháng chiến trong Thế chiến II và đấu tranh chống phân biệt chủng tộc. Năm 2021, bà được đưa vào điện Panthéon (một ngôi mộ tượng trưng; bà được an táng ở Monaco), một trong số rất ít phụ nữ được vinh danh tại đó.')],
    questions: x => [
      mcq(`${x}-cc-q1`, 'vocabulary', 'culture', L('In 2021, Joséphine Baker entered…', 'Năm 2021, Joséphine Baker được đưa vào…'), ['the Panthéon', 'the Académie française', 'the Senate'], 0, L('Le Panthéon.', 'Điện Panthéon.'), { optionsVi: ['điện Panthéon', 'Viện Hàn lâm Pháp', 'Thượng viện'] }),
    ] },
  w14d03: { heading: L('Coin culture: born in Lyon', 'Góc văn hóa: sinh ra ở Lyon'),
    blocks: [p('Antoine de Saint-Exupéry, the author of « Le Petit Prince », est né à Lyon en 1900. Lyon’s airport is named after him: « Lyon-Saint-Exupéry ». On the place Bellecour, a statue on a tall column shows the writer with the Little Prince.', 'Antoine de Saint-Exupéry, tác giả « Le Petit Prince », est né à Lyon en 1900 (sinh năm 1900 ở Lyon). Sân bay của Lyon mang tên ông: « Lyon-Saint-Exupéry ». Trên quảng trường Bellecour, có một bức tượng trên cột cao khắc họa nhà văn cùng Hoàng tử bé.')],
    questions: x => [
      mcq(`${x}-cc-q1`, 'vocabulary', 'culture', L('Lyon’s airport is named after…', 'Sân bay Lyon mang tên…'), ['Saint-Exupéry', 'Napoléon', 'Jules Verne'], 0, L('Lyon-Saint-Exupéry.', 'Lyon-Saint-Exupéry.')),
    ] },
  w14d04: { heading: L('Coin culture: the castle on the river', 'Góc văn hóa: lâu đài trên sông'),
    blocks: [p('In the Loire Valley, the château de Chenonceau stretches across the river Cher on a series of arches. It is nicknamed « le château des Dames » because several women, such as Diane de Poitiers and Catherine de Médicis, shaped it in the sixteenth century.', 'Ở thung lũng sông Loire, lâu đài Chenonceau vươn qua sông Cher trên một dãy vòm. Nó có biệt danh « le château des Dames » (lâu đài của các quý bà) vì nhiều phụ nữ, như Diane de Poitiers và Catherine de Médicis, đã định hình nó vào thế kỷ XVI.')],
    questions: x => [
      mcq(`${x}-cc-q1`, 'vocabulary', 'culture', L('Chenonceau is nicknamed « le château des Dames » because…', 'Chenonceau có biệt danh « le château des Dames » vì…'), ['several women shaped it', 'only women can visit it', 'it belongs to a queen today'], 0, L('Diane de Poitiers, Catherine de Médicis…', 'Diane de Poitiers, Catherine de Médicis…'), { optionsVi: ['nhiều phụ nữ đã định hình nó', 'chỉ phụ nữ được tham quan', 'ngày nay nó thuộc về một nữ hoàng'] }),
    ] },
  w14d05: { heading: L('Coin culture: l’île de Beauté', 'Góc văn hóa: hòn đảo Sắc đẹp'),
    blocks: [p('Corsica, in the Mediterranean, is nicknamed « l’île de Beauté » (the Island of Beauty): mountains, beaches and the « maquis », a scented scrubland. A famous hiking trail, the GR 20, crosses the island. Cet été, nous sommes allés en Corse !', 'Đảo Corse, trên Địa Trung Hải, có biệt danh « l’île de Beauté » (hòn đảo Sắc đẹp): núi non, bãi biển và « maquis », vùng cây bụi toả hương. Một tuyến đi bộ nổi tiếng, GR 20, băng qua hòn đảo. Cet été, nous sommes allés en Corse ! (Hè này, chúng tôi đã đi Corse!)')],
    questions: x => [
      mcq(`${x}-cc-q1`, 'vocabulary', 'culture', L('« L’île de Beauté » is…', '« L’île de Beauté » là…'), ['Corsica', 'Brittany', 'Martinique'], 0, L('La Corse.', 'Đảo Corse.'), { optionsVi: ['đảo Corse', 'vùng Bretagne', 'đảo Martinique'] }),
    ] },
  w14d06: { heading: L('Coin culture: the Panthéon', 'Góc văn hóa: điện Panthéon'),
    blocks: [p('On the façade of the Panthéon in Paris you can read: « Aux grands hommes la patrie reconnaissante » (To its great men, the grateful nation). Voltaire, Victor Hugo, Marie Curie and Joséphine Baker are honoured there.', 'Trên mặt tiền điện Panthéon ở Paris có dòng chữ: « Aux grands hommes la patrie reconnaissante » (Tổ quốc biết ơn các vĩ nhân). Voltaire, Victor Hugo, Marie Curie và Joséphine Baker được vinh danh tại đây.')],
    questions: x => [
      mcq(`${x}-cc-q1`, 'vocabulary', 'culture', L('Which of these people is honoured in the Panthéon?', 'Ai trong số này được vinh danh ở điện Panthéon?'), ['Victor Hugo', 'Astérix', 'Louis XIV'], 0, L('Victor Hugo (1885).', 'Victor Hugo (1885).')),
    ] },
};
