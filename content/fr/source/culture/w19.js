// « Coin culture » for Week 19 (added after Week 52; owner-approved, TASKS.md). Additive. AI-authored; not reviewed by a qualified teacher.
const { L, mcq } = require('../_lib');
const p = (en, vi) => ({ t: 'p', text: L(en, vi) });

module.exports = {
  w19d01: { heading: L('Coin culture: the SNCF', 'Góc văn hóa: công ty đường sắt SNCF'),
    blocks: [p('The SNCF, the French national railway company, was created in 1938 by bringing together several railway companies. Its high-speed trains link Lyon and Paris in about two hours. Pour aller de Lyon à Paris, je prends le TGV.', 'SNCF, công ty đường sắt quốc gia Pháp, được thành lập năm 1938 bằng cách hợp nhất nhiều công ty đường sắt. Các chuyến tàu cao tốc của SNCF nối Lyon với Paris trong khoảng hai tiếng. Pour aller de Lyon à Paris, je prends le TGV. (Để đi từ Lyon đến Paris, tôi đi TGV.)')],
    questions: x => [
      mcq(`${x}-cc-q1`, 'vocabulary', 'culture', L('The SNCF was created in…', 'SNCF được thành lập năm…'), ['1938', '1981', '2002'], 0, L('1938; the first TGV line opened in 1981.', '1938; tuyến TGV đầu tiên mở năm 1981.')),
    ] },
  w19d02: { heading: L('Coin culture: Gare de Lyon is in Paris', 'Góc văn hóa: ga Lyon nằm ở Paris'),
    blocks: [p('Careful: « la gare de Lyon » is a station in Paris! Several big Paris stations are named after the direction of their trains: trains to Lyon and the south-east leave from the gare de Lyon, trains to the north from the gare du Nord, trains to the east from the gare de l’Est. In Lyon, the main station is Lyon Part-Dieu.', 'Cẩn thận: « la gare de Lyon » là một nhà ga ở Paris! Một số ga lớn ở Paris được đặt tên theo hướng đi của tàu: tàu đi Lyon và miền đông nam khởi hành từ ga Lyon, tàu đi miền bắc từ ga Bắc (gare du Nord), tàu đi miền đông từ ga Đông (gare de l’Est). Ở Lyon, ga chính là Lyon Part-Dieu.')],
    questions: x => [
      mcq(`${x}-cc-q1`, 'vocabulary', 'culture', L('« La gare de Lyon » is…', '« La gare de Lyon » là…'), ['a station in Paris', 'the main station in Lyon', 'an airport'], 0, L('In Paris; in Lyon, the main station is Part-Dieu.', 'Ở Paris; ở Lyon, ga chính là Part-Dieu.'), { optionsVi: ['một nhà ga ở Paris', 'nhà ga chính ở Lyon', 'một sân bay'] }),
    ] },
  w19d03: { heading: L('Coin culture: a métro without a driver', 'Góc văn hóa: tàu điện ngầm không người lái'),
    blocks: [p('Line 14 of the Paris métro, opened in 1998, was the first fully automatic line in Paris: there is no driver. From the front carriage you can look straight down the tunnel. Line 1 was later automated too.', 'Tuyến 14 của tàu điện ngầm Paris, mở năm 1998, là tuyến hoàn toàn tự động đầu tiên ở Paris: không có người lái. Từ toa đầu, bạn có thể nhìn thẳng vào đường hầm. Về sau, tuyến 1 cũng được tự động hóa.')],
    questions: x => [
      mcq(`${x}-cc-q1`, 'vocabulary', 'culture', L('What is special about line 14 of the Paris métro?', 'Tuyến 14 của tàu điện ngầm Paris có gì đặc biệt?'), ['it has no driver', 'it is free', 'it runs above the Seine'], 0, L('Fully automatic since 1998.', 'Hoàn toàn tự động từ năm 1998.'), { optionsVi: ['không có người lái', 'miễn phí', 'chạy phía trên sông Seine'] }),
    ] },
  w19d04: { heading: L('Coin culture: Montmartre', 'Góc văn hóa: đồi Montmartre'),
    blocks: [p('On the hill of Montmartre, in the north of Paris, the white basilica of the Sacré-Cœur was finished in 1914 and consecrated in 1919. Below it, the place du Tertre is full of painters, as in the days when Picasso and many artists lived in the neighbourhood.', 'Trên đồi Montmartre, ở phía bắc Paris, vương cung thánh đường Sacré-Cœur màu trắng được hoàn thành năm 1914 và thánh hiến năm 1919. Bên dưới, quảng trường Tertre đầy họa sĩ, như thời Picasso và nhiều nghệ sĩ sống ở khu phố này.')],
    questions: x => [
      mcq(`${x}-cc-q1`, 'vocabulary', 'culture', L('The white basilica on the hill of Montmartre is…', 'Vương cung thánh đường màu trắng trên đồi Montmartre là…'), ['the Sacré-Cœur', 'Notre-Dame', 'the Panthéon'], 0, L('Le Sacré-Cœur.', 'Sacré-Cœur.'), { optionsVi: ['Vương cung thánh đường Sacré-Cœur', 'Nhà thờ Đức Bà', 'Điện Panthéon'] }),
    ] },
  w19d05: { heading: L('Coin culture: a restaurant in a station', 'Góc văn hóa: nhà hàng trong nhà ga'),
    blocks: [p('In the gare de Lyon in Paris, the restaurant « Le Train Bleu », opened in 1901, is decorated with gold and paintings of the places the trains went to. Even if you miss your train, you can have a coffee in a Belle Époque setting!', 'Trong ga Lyon ở Paris, nhà hàng « Le Train Bleu », mở cửa năm 1901, được trang trí bằng vàng và những bức tranh vẽ các nơi mà đoàn tàu đi tới. Dù bạn có lỡ tàu, bạn vẫn có thể uống cà phê trong khung cảnh thời Belle Époque!')],
    questions: x => [
      mcq(`${x}-cc-q1`, 'vocabulary', 'culture', L('« Le Train Bleu » is…', '« Le Train Bleu » là…'), ['a restaurant in the gare de Lyon', 'a métro line', 'a TGV'], 0, L('Opened in 1901.', 'Mở năm 1901.'), { optionsVi: ['một nhà hàng trong ga Lyon', 'một tuyến tàu điện ngầm', 'một chuyến TGV'] }),
    ] },
  w19d06: { heading: L('Coin culture: a museum in a station', 'Góc văn hóa: bảo tàng trong nhà ga'),
    blocks: [p('The musée d’Orsay in Paris is a former railway station, built for the Exposition universelle of 1900. It became a museum in 1986 and is famous for its Impressionist paintings — Monet, Renoir, Degas — under the great station clock.', 'Bảo tàng Orsay ở Paris vốn là một nhà ga, được xây cho Hội chợ Thế giới năm 1900. Nó trở thành bảo tàng năm 1986 và nổi tiếng với tranh trường phái Ấn tượng — Monet, Renoir, Degas — dưới chiếc đồng hồ lớn của nhà ga.')],
    questions: x => [
      mcq(`${x}-cc-q1`, 'vocabulary', 'culture', L('Before it was a museum, the musée d’Orsay was…', 'Trước khi là bảo tàng, Orsay là…'), ['a railway station', 'a royal palace', 'a hospital'], 0, L('A station of 1900.', 'Một nhà ga năm 1900.'), { optionsVi: ['một nhà ga', 'một cung điện hoàng gia', 'một bệnh viện'] }),
    ] },
};
