// « Coin culture » for Week 31 (added after Week 52; owner-approved, TASKS.md). Additive. AI-authored; not reviewed by a qualified teacher.
const { L, mcq } = require('../_lib');
const p = (en, vi) => ({ t: 'p', text: L(en, vi) });

module.exports = {
  w31d01: { heading: L('Coin culture: the love locks', 'Góc văn hóa: những chiếc khóa tình yêu'),
    blocks: [p('For years, couples hung padlocks on the railings of the Pont des Arts in Paris and threw the key into the Seine. The locks became so heavy that part of the railing collapsed in 2014, and the city removed them in 2015. Il faut que l’amour soit léger… et les ponts aussi !', 'Trong nhiều năm, các cặp đôi treo ổ khóa lên lan can cầu Pont des Arts ở Paris và ném chìa khóa xuống sông Seine. Những ổ khóa nặng đến mức một phần lan can đã sập năm 2014, và thành phố đã gỡ bỏ chúng năm 2015. Il faut que l’amour soit léger… et les ponts aussi ! (Tình yêu phải nhẹ nhàng… và cả những cây cầu nữa!)')],
    questions: x => [
      mcq(`${x}-cc-q1`, 'vocabulary', 'culture', L('Why were the love locks removed from the Pont des Arts?', 'Vì sao những chiếc khóa tình yêu bị gỡ khỏi cầu Pont des Arts?'), ['they were too heavy for the bridge', 'they were stolen', 'the bridge was sold'], 0, L('Part of the railing collapsed in 2014.', 'Một phần lan can đã sập năm 2014.'), { optionsVi: ['chúng quá nặng đối với cây cầu', 'chúng bị đánh cắp', 'cây cầu bị bán'] }),
    ] },
  w31d02: { heading: L('Coin culture: « Ne me quitte pas »', 'Góc văn hóa: « Ne me quitte pas »'),
    blocks: [p('Jacques Brel, a Belgian singer who wrote in French, recorded « Ne me quitte pas » in 1959. In this famous love song, the singer begs: « Ne me quitte pas » (Don’t leave me). French-language song (« la chanson française ») includes artists from Belgium, Switzerland, Quebec and Africa.', 'Jacques Brel, ca sĩ người Bỉ sáng tác bằng tiếng Pháp, thu âm « Ne me quitte pas » năm 1959. Trong bản tình ca nổi tiếng này, người hát van nài: « Ne me quitte pas » (Đừng rời xa anh). Dòng nhạc tiếng Pháp (« la chanson française ») bao gồm các nghệ sĩ từ Bỉ, Thụy Sĩ, Québec và châu Phi.')],
    questions: x => [
      mcq(`${x}-cc-q1`, 'vocabulary', 'culture', L('Jacques Brel, who sang « Ne me quitte pas », was…', 'Jacques Brel, người hát « Ne me quitte pas », là…'), ['Belgian', 'Canadian', 'Swiss'], 0, L('A Belgian singer writing in French.', 'Một ca sĩ người Bỉ sáng tác bằng tiếng Pháp.'), { optionsVi: ['người Bỉ', 'người Canada', 'người Thụy Sĩ'] }),
    ] },
  w31d03: { heading: L('Coin culture: Cyrano de Bergerac', 'Góc văn hóa: Cyrano de Bergerac'),
    blocks: [p('In Edmond Rostand’s play « Cyrano de Bergerac » (1897), Cyrano, a brilliant poet with a very long nose, loves Roxane but is afraid that she will laugh at him. He writes love letters for another man… Je suis content qu’elle soit heureuse, mais j’ai peur qu’elle ne sache jamais la vérité.', 'Trong vở kịch « Cyrano de Bergerac » (1897) của Edmond Rostand, Cyrano, một nhà thơ tài hoa có chiếc mũi rất dài, yêu Roxane nhưng sợ nàng sẽ cười nhạo mình. Chàng viết thư tình hộ một người đàn ông khác… Je suis content qu’elle soit heureuse, mais j’ai peur qu’elle ne sache jamais la vérité. (Tôi vui vì nàng hạnh phúc, nhưng tôi sợ nàng sẽ không bao giờ biết sự thật.)')],
    questions: x => [
      mcq(`${x}-cc-q1`, 'vocabulary', 'culture', L('In Rostand’s play, Cyrano writes love letters…', 'Trong vở kịch của Rostand, Cyrano viết thư tình…'), ['for another man', 'to his mother', 'to the king'], 0, L('He hides his love behind another man.', 'Chàng giấu tình yêu sau một người đàn ông khác.'), { optionsVi: ['hộ một người đàn ông khác', 'cho mẹ mình', 'cho nhà vua'] }),
    ] },
  w31d04: { heading: L('Coin culture: married at the mairie', 'Góc văn hóa: kết hôn ở tòa thị chính'),
    blocks: [p('In France, only a civil marriage, celebrated by the mayor or a deputy mayor at the town hall, is legally valid, and it must take place before any religious ceremony. The mayor reads articles of the Civil Code to the couple. Je souhaite que vous soyez très heureux !', 'Ở Pháp, chỉ hôn lễ dân sự, do thị trưởng hoặc phó thị trưởng cử hành tại tòa thị chính, mới có giá trị pháp lý, và nó phải diễn ra trước mọi nghi lễ tôn giáo. Thị trưởng đọc các điều khoản của Bộ luật Dân sự cho đôi uyên ương. Je souhaite que vous soyez très heureux ! (Chúc hai bạn thật hạnh phúc!)')],
    questions: x => [
      mcq(`${x}-cc-q1`, 'vocabulary', 'culture', L('In France, the legally valid marriage takes place…', 'Ở Pháp, hôn lễ có giá trị pháp lý diễn ra…'), ['at the town hall, before any religious ceremony', 'only in a church', 'on the beach'], 0, L('Le mariage civil, à la mairie.', 'Hôn lễ dân sự, ở tòa thị chính.'), { optionsVi: ['ở tòa thị chính, trước mọi nghi lễ tôn giáo', 'chỉ trong nhà thờ', 'trên bãi biển'] }),
    ] },
  w31d05: { heading: L('Coin culture: les Restos du Cœur', 'Góc văn hóa: Nhà hàng của Trái tim'),
    blocks: [p('In 1985, the comedian Coluche founded « les Restos du Cœur » (the Restaurants of the Heart) to give free meals to people in need. Tens of thousands of volunteers still help every winter: « Coluche voulait que personne n’ait faim. »', 'Năm 1985, danh hài Coluche thành lập « les Restos du Cœur » (Nhà hàng của Trái tim) để phát bữa ăn miễn phí cho người khó khăn. Hàng chục nghìn tình nguyện viên vẫn giúp đỡ mỗi mùa đông: « Coluche voulait que personne n’ait faim. » (Coluche muốn không ai phải đói.)')],
    questions: x => [
      mcq(`${x}-cc-q1`, 'vocabulary', 'culture', L('Who founded « les Restos du Cœur »?', 'Ai thành lập « les Restos du Cœur »?'), ['the comedian Coluche', 'Napoléon', 'Édith Piaf'], 0, L('In 1985.', 'Năm 1985.'), { optionsVi: ['danh hài Coluche', 'Napoléon', 'Édith Piaf'] }),
    ] },
  w31d06: { heading: L('Coin culture: the fires of Saint-Jean', 'Góc văn hóa: lửa đêm Thánh Jean'),
    blocks: [p('Around 24 June, near the summer solstice, some towns and villages light big bonfires: « les feux de la Saint-Jean ». It is an old tradition, kept alive especially in rural areas, with dancing and music. Il faut qu’on y aille un jour !', 'Khoảng ngày 24 tháng sáu, gần ngày hạ chí, một số thị trấn và làng đốt những đống lửa lớn: « les feux de la Saint-Jean » (lửa đêm Thánh Jean). Đó là một truyền thống lâu đời, được giữ gìn nhất là ở vùng nông thôn, với nhảy múa và âm nhạc. Il faut qu’on y aille un jour ! (Một ngày nào đó chúng ta phải đến xem!)')],
    questions: x => [
      mcq(`${x}-cc-q1`, 'vocabulary', 'culture', L('« Les feux de la Saint-Jean » are lit around…', '« Les feux de la Saint-Jean » được đốt vào khoảng…'), ['24 June', '25 December', '1 January'], 0, L('Near the summer solstice.', 'Gần ngày hạ chí.'), { optionsVi: ['24 tháng sáu', '25 tháng mười hai', '1 tháng một'] }),
    ] },
};
