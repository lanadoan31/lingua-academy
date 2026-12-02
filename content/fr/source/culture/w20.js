// « Coin culture » for Week 20 (added after Week 52; owner-approved, TASKS.md). Additive. AI-authored; not reviewed by a qualified teacher.
const { L, mcq } = require('../_lib');
const p = (en, vi) => ({ t: 'p', text: L(en, vi) });

module.exports = {
  w20d01: { heading: L('Coin culture: Louis Pasteur', 'Góc văn hóa: Louis Pasteur'),
    blocks: [p('The French scientist Louis Pasteur developed a vaccine against rabies, first used on a boy in 1885. He also gave his name to « la pasteurisation », heating liquids such as milk to kill germs. The Institut Pasteur, founded in 1887, has institutes around the world, including in Vietnam.', 'Nhà khoa học Pháp Louis Pasteur đã phát triển vắc-xin phòng bệnh dại, lần đầu dùng cho một cậu bé năm 1885. Tên ông cũng được đặt cho « la pasteurisation » (phương pháp thanh trùng), đun nóng các chất lỏng như sữa để diệt vi trùng. Viện Pasteur, thành lập năm 1887, có các viện trên khắp thế giới, kể cả ở Việt Nam.')],
    questions: x => [
      mcq(`${x}-cc-q1`, 'vocabulary', 'culture', L('In 1885, Louis Pasteur’s vaccine was first used against…', 'Năm 1885, vắc-xin của Louis Pasteur lần đầu được dùng để chống…'), ['rabies', 'flu', 'COVID'], 0, L('La rage (rabies).', 'Bệnh dại.'), { optionsVi: ['bệnh dại', 'cúm', 'COVID'] }),
    ] },
  w20d02: { heading: L('Coin culture: your « médecin traitant »', 'Góc văn hóa: bác sĩ gia đình « médecin traitant »'),
    blocks: [p('In France, each adult is asked to choose a « médecin traitant », a regular doctor (usually a GP). If you see a specialist without going through your médecin traitant first, you are usually reimbursed less by the Sécurité sociale.', 'Ở Pháp, mỗi người trưởng thành được yêu cầu chọn một « médecin traitant », bác sĩ thường xuyên (thường là bác sĩ đa khoa). Nếu bạn đi khám bác sĩ chuyên khoa mà không qua médecin traitant trước, bạn thường được Sécurité sociale hoàn trả ít hơn.')],
    questions: x => [
      mcq(`${x}-cc-q1`, 'vocabulary', 'culture', L('« Le médecin traitant » is…', '« Le médecin traitant » là…'), ['your regular doctor', 'a pharmacist', 'a hospital'], 0, L('Usually a GP you choose.', 'Thường là bác sĩ đa khoa do bạn chọn.'), { optionsVi: ['bác sĩ thường xuyên của bạn', 'một dược sĩ', 'một bệnh viện'] }),
    ] },
  w20d03: { heading: L('Coin culture: une tisane', 'Góc văn hóa: trà thảo mộc'),
    blocks: [p('When they have a cold, many French people drink « une tisane », an herbal tea — thyme, lime blossom (« le tilleul ») or verbena (« la verveine ») — sometimes with honey and lemon. In the evening, a tisane often replaces coffee.', 'Khi bị cảm, nhiều người Pháp uống « une tisane », trà thảo mộc — húng tây, hoa đoạn (« le tilleul ») hay cỏ roi ngựa (« la verveine ») — đôi khi với mật ong và chanh. Buổi tối, tisane thường thay cho cà phê.')],
    questions: x => [
      mcq(`${x}-cc-q1`, 'vocabulary', 'culture', L('« Une tisane » is…', '« Une tisane » là…'), ['an herbal tea', 'a strong coffee', 'a medicine you inject'], 0, L('Thyme, tilleul, verveine…', 'Húng tây, hoa đoạn, cỏ roi ngựa…'), { optionsVi: ['một loại trà thảo mộc', 'một ly cà phê đặc', 'một loại thuốc tiêm'] }),
    ] },
  w20d04: { heading: L('Coin culture: la Sécurité sociale', 'Góc văn hóa: hệ thống an sinh xã hội'),
    blocks: [p('« La Sécurité sociale », created in 1945 after the Second World War, covers health, retirement and family allowances. French people often call it « la Sécu ». It reimburses a large part of medical costs; a « mutuelle » (complementary insurance) can pay the rest.', '« La Sécurité sociale » (an sinh xã hội), được thành lập năm 1945 sau Thế chiến II, chi trả cho y tế, hưu trí và trợ cấp gia đình. Người Pháp thường gọi tắt là « la Sécu ». Nó hoàn trả phần lớn chi phí y tế; một « mutuelle » (bảo hiểm bổ sung) có thể chi trả phần còn lại.')],
    questions: x => [
      mcq(`${x}-cc-q1`, 'vocabulary', 'culture', L('« La Sécu » was created in…', '« La Sécu » được thành lập năm…'), ['1945', '1789', '2000'], 0, L('After the Second World War.', 'Sau Thế chiến II.')),
    ] },
  w20d05: { heading: L('Coin culture: mushrooms at the pharmacy', 'Góc văn hóa: mang nấm đến hiệu thuốc'),
    blocks: [p('In autumn, many French people pick wild mushrooms in the forest. By tradition, you can show your basket to a pharmacist, who may help you tell edible mushrooms from poisonous ones. Not every pharmacist does it today — when in doubt, don’t eat!', 'Vào mùa thu, nhiều người Pháp hái nấm dại trong rừng. Theo truyền thống, bạn có thể mang giỏ nấm cho dược sĩ xem, họ có thể giúp bạn phân biệt nấm ăn được và nấm độc. Ngày nay không phải dược sĩ nào cũng làm việc này — khi nghi ngờ, đừng ăn!')],
    questions: x => [
      mcq(`${x}-cc-q1`, 'vocabulary', 'culture', L('By tradition, who can help you check wild mushrooms in France?', 'Theo truyền thống, ai có thể giúp bạn kiểm tra nấm dại ở Pháp?'), ['a pharmacist', 'a baker', 'a police officer'], 0, L('Many pharmacists are trained for it — when in doubt, don’t eat.', 'Nhiều dược sĩ được đào tạo việc này — khi nghi ngờ, đừng ăn.'), { optionsVi: ['một dược sĩ', 'một thợ làm bánh', 'một cảnh sát'] }),
    ] },
  w20d06: { heading: L('Coin culture: four weeks of daily life', 'Góc văn hóa: bốn tuần đời sống hằng ngày'),
    blocks: [p('Daily life in France, in four weeks: tartines in a bowl, the change of time in spring and autumn, the Lyon–Paris TGV, the gare de Lyon in Paris, the médecin traitant, the carte Vitale and a tisane when you have a cold.', 'Đời sống hằng ngày ở Pháp, trong bốn tuần: bánh mì tartine với chiếc bát, đổi giờ mùa xuân và mùa thu, chuyến TGV Lyon–Paris, ga Lyon ở Paris, bác sĩ gia đình, thẻ Vitale và trà tisane khi bị cảm.')],
    questions: x => [
      mcq(`${x}-cc-q1`, 'vocabulary', 'culture', L('In Paris, trains to Lyon leave from…', 'Ở Paris, tàu đi Lyon khởi hành từ…'), ['the gare du Nord', 'the gare de Lyon', 'the gare de l’Est'], 1, L('Week 19.', 'Tuần 19.'), { optionsVi: ['ga du Nord', 'ga Lyon', 'ga de l’Est'] }),
    ] },
};
