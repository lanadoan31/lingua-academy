// « Coin culture » for Week 6 (added after Week 52; owner-approved, TASKS.md). Additive. AI-authored; not reviewed by a qualified teacher.
const { L, mcq } = require('../_lib');
const p = (en, vi) => ({ t: 'p', text: L(en, vi) });

module.exports = {
  w06d01: { heading: L('Coin culture: gods in the calendar', 'Góc văn hóa: các vị thần trong lịch'),
    blocks: [p('Most French weekdays come from Latin names of the Moon and Roman gods: lundi (la Lune, the Moon), mardi (Mars), mercredi (Mercure), jeudi (Jupiter), vendredi (Vénus). Samedi and dimanche have other origins — dimanche means « the Lord’s day ».', 'Phần lớn tên các ngày trong tuần của tiếng Pháp bắt nguồn từ tên Latin của Mặt Trăng và các vị thần La Mã: lundi (la Lune, Mặt Trăng), mardi (thần Mars), mercredi (thần Mercure), jeudi (thần Jupiter), vendredi (thần Vénus). Samedi và dimanche có nguồn gốc khác — dimanche nghĩa là « ngày của Chúa ».')],
    questions: x => [
      mcq(`${x}-cc-q1`, 'vocabulary', 'culture', L('« lundi » comes from…', '« lundi » bắt nguồn từ…'), ['the Moon', 'the Sun', 'Mars'], 0, L('la Lune → lundi.', 'la Lune → lundi.'), { optionsVi: ['Mặt Trăng', 'Mặt Trời', 'thần Mars'] }),
    ] },
  w06d02: { heading: L('Coin culture: the 24-hour clock', 'Góc văn hóa: đồng hồ 24 giờ'),
    blocks: [p('Timetables, cinemas and shops in France use the 24-hour clock: a film at « 20 h 30 » starts at 8.30 p.m. In conversation, people also say « huit heures et demie du soir ». « Midi » is 12 h and « minuit » is 0 h.', 'Lịch tàu xe, rạp chiếu phim và cửa hàng ở Pháp dùng đồng hồ 24 giờ: một bộ phim lúc « 20 h 30 » bắt đầu lúc 8 giờ 30 tối. Khi nói chuyện, người ta cũng nói « huit heures et demie du soir ». « Midi » là 12 giờ trưa và « minuit » là 0 giờ.')],
    questions: x => [
      mcq(`${x}-cc-q1`, 'vocabulary', 'culture', L('A train leaves at « 19 h 15 ». That is…', 'Một chuyến tàu khởi hành lúc « 19 h 15 ». Tức là…'), ['7.15 in the morning', '7.15 in the evening', '9.15 in the evening'], 1, L('19 h = 7 p.m.', '19 giờ = 7 giờ tối.'), { optionsVi: ['7 giờ 15 sáng', '7 giờ 15 tối', '9 giờ 15 tối'] }),
    ] },
  w06d03: { heading: L('Coin culture: le 14 juillet', 'Góc văn hóa: ngày 14 tháng bảy'),
    blocks: [p('14 July is the French national holiday (« la fête nationale »). It recalls the storming of the Bastille prison in Paris on 14 July 1789, at the start of the French Revolution, and the Fête de la Fédération of 1790. There is a military parade on the Champs-Élysées and fireworks in towns all over France.', 'Ngày 14 tháng bảy là ngày quốc khánh Pháp (« la fête nationale »). Ngày này gợi nhớ cuộc tấn công nhà ngục Bastille ở Paris ngày 14 tháng bảy năm 1789, khởi đầu Cách mạng Pháp, và Lễ hội Liên bang (Fête de la Fédération) năm 1790. Có lễ diễu binh trên đại lộ Champs-Élysées và pháo hoa ở các thị trấn khắp nước Pháp.')],
    questions: x => [
      mcq(`${x}-cc-q1`, 'vocabulary', 'culture', L('The French national holiday is on…', 'Ngày quốc khánh Pháp là…'), ['1 May', '14 July', '25 December'], 1, L('Le 14 juillet.', 'Ngày 14 tháng bảy.'), { optionsVi: ['1 tháng năm', '14 tháng bảy', '25 tháng mười hai'] }),
      mcq(`${x}-cc-q2`, 'vocabulary', 'culture', L('On 14 July 1789, the people of Paris stormed…', 'Ngày 14 tháng bảy năm 1789, người dân Paris tấn công…'), ['the Bastille', 'the Eiffel Tower', 'the Louvre'], 0, L('The Bastille prison.', 'Nhà ngục Bastille.'), { optionsVi: ['nhà ngục Bastille', 'tháp Eiffel', 'bảo tàng Louvre'] }),
    ] },
  w06d04: { heading: L('Coin culture: French meal times', 'Góc văn hóa: giờ ăn của người Pháp'),
    blocks: [p('French meal times are quite regular: breakfast (« le petit-déjeuner ») is light, lunch (« le déjeuner ») is often between 12 h and 14 h, and dinner (« le dîner ») around 19 h 30–20 h 30. Many restaurants serve lunch only until about 14 h. Children often have a snack at about 16 h: « le goûter ».', 'Giờ ăn của người Pháp khá đều đặn: bữa sáng (« le petit-déjeuner ») nhẹ, bữa trưa (« le déjeuner ») thường từ 12 đến 14 giờ, và bữa tối (« le dîner ») khoảng 19 giờ 30–20 giờ 30. Nhiều nhà hàng chỉ phục vụ bữa trưa đến khoảng 14 giờ. Trẻ em thường ăn nhẹ lúc khoảng 16 giờ: « le goûter ».')],
    questions: x => [
      mcq(`${x}-cc-q1`, 'vocabulary', 'culture', L('« Le goûter » is…', '« Le goûter » là…'), ['an afternoon snack', 'a late dinner', 'a breakfast'], 0, L('Around 16 h, especially for children.', 'Khoảng 16 giờ, nhất là cho trẻ em.'), { optionsVi: ['bữa ăn nhẹ buổi chiều', 'bữa tối muộn', 'bữa sáng'] }),
    ] },
  w06d05: { heading: L('Coin culture: le 1er mai', 'Góc văn hóa: ngày 1 tháng năm'),
    blocks: [p('1 May is Labour Day (« la fête du Travail »), a public holiday. By tradition, people offer each other a sprig of lily of the valley (« un brin de muguet ») to bring good luck, and it can be sold in the street that day.', 'Ngày 1 tháng năm là ngày Quốc tế Lao động (« la fête du Travail »), một ngày nghỉ lễ. Theo truyền thống, người ta tặng nhau một nhành hoa linh lan (« un brin de muguet ») để mang lại may mắn, và hôm đó hoa được bán ngay trên phố.')],
    questions: x => [
      mcq(`${x}-cc-q1`, 'vocabulary', 'culture', L('On 1 May, French people offer each other…', 'Ngày 1 tháng năm, người Pháp tặng nhau…'), ['roses', 'lily of the valley', 'chocolate eggs'], 1, L('Le muguet, for good luck.', 'Hoa linh lan, để lấy may.'), { optionsVi: ['hoa hồng', 'hoa linh lan', 'trứng sô-cô-la'] }),
    ] },
  w06d06: { heading: L('Coin culture: la rentrée', 'Góc văn hóa: mùa tựu trường « la rentrée »'),
    blocks: [p('« La rentrée » is the return to school and work at the beginning of September, after the long summer holidays. It is a big moment of the year: new school things, new plans, new books in the shops (« la rentrée littéraire »).', '« La rentrée » là lúc trở lại trường học và công việc vào đầu tháng chín, sau kỳ nghỉ hè dài. Đó là thời điểm lớn trong năm: đồ dùng học tập mới, dự định mới, sách mới trong các hiệu sách (« la rentrée littéraire »).')],
    questions: x => [
      mcq(`${x}-cc-q1`, 'vocabulary', 'culture', L('« La rentrée » takes place in…', '« La rentrée » diễn ra vào…'), ['early September', 'late December', 'mid-April'], 0, L('After the summer holidays.', 'Sau kỳ nghỉ hè.'), { optionsVi: ['đầu tháng chín', 'cuối tháng mười hai', 'giữa tháng tư'] }),
    ] },
};
