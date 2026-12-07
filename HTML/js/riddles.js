const questionCountPerTopic = 1000;
const questionsPerPage = 20;

const factBanks = {
  animals: {
    ask: 'Con vật nào đang được nhắc đến?',
    items: [
      { answer: 'Mèo', explanation: 'Mèo là thú nuôi quen thuộc, có ria mép và thường kêu meo meo.', clues: ['Thường kêu “meo meo”.', 'Hai bên mõm có những chiếc ria dài.', 'Móng vuốt giúp nó bám và leo trèo.', 'Nó thường rình bắt chuột.', 'Khi vui vẻ, nó có thể phát tiếng gừ gừ.'] },
      { answer: 'Chó', explanation: 'Chó thường sủa, có khứu giác rất nhạy và sống gần gũi với con người.', clues: ['Thường sủa “gâu gâu”.', 'Có chiếc mũi rất thính.', 'Hay vẫy đuôi khi mừng chủ.', 'Có thể giúp trông nhà.', 'Nhiều bạn nhỏ xem nó là người bạn trung thành.'] },
      { answer: 'Trâu', explanation: 'Trâu là vật nuôi quen thuộc ở đồng quê, thường có sừng và ăn cỏ.', clues: ['Thường được nuôi ở vùng nông thôn.', 'Có cặp sừng cong.', 'Thích đầm mình dưới bùn nước khi trời nóng.', 'Ăn cỏ và giúp kéo cày.', 'Hình ảnh của nó thường gắn với cánh đồng lúa.'] },
      { answer: 'Bò', explanation: 'Bò ăn cỏ, kêu ò ò và có thể cho sữa.', clues: ['Thường kêu “ò ò”.', 'Ăn cỏ và nhai lại thức ăn.', 'Một số giống được nuôi để lấy sữa.', 'Có bốn chân và thân hình to khỏe.', 'Thường được chăn trên đồng cỏ.'] },
      { answer: 'Ngựa', explanation: 'Ngựa có bờm, móng guốc và tiếng hí đặc trưng.', clues: ['Có bờm chạy dọc theo cổ.', 'Chân có móng guốc cứng.', 'Tiếng kêu của nó gọi là hí.', 'Có thể chạy nhanh trên đường dài.', 'Ngày xưa thường giúp người kéo xe hoặc cưỡi đi xa.'] },
      { answer: 'Lợn', explanation: 'Lợn có mõm, thường kêu ụt ịt và được nuôi ở trang trại.', clues: ['Có chiếc mõm tròn và rộng.', 'Thường kêu “ụt ịt”.', 'Được nuôi trong chuồng ở nhiều trang trại.', 'Thích dùng mõm để tìm thức ăn.', 'Con non của nó được gọi là lợn con.'] },
      { answer: 'Gà', explanation: 'Gà có lông vũ, mỏ và hai chân; gà mái thường đẻ trứng.', clues: ['Có mỏ và phủ lông vũ.', 'Dùng hai chân bới đất tìm thức ăn.', 'Gà mái thường đẻ trứng.', 'Gà trống có thể gáy vào buổi sáng.', 'Tiếng kêu quen thuộc là “cục tác”.'] },
      { answer: 'Vịt', explanation: 'Vịt có chân màng giúp bơi và thường kêu cạp cạp.', clues: ['Chân có màng giúp bơi.', 'Thường kêu “cạp cạp”.', 'Bộ lông giúp nước khó thấm vào da.', 'Có chiếc mỏ dẹt.', 'Thường kiếm ăn ở ao, hồ hoặc ruộng nước.'] },
      { answer: 'Thỏ', explanation: 'Thỏ có tai dài, chân sau khỏe và thường nhảy bằng những bước nhanh.', clues: ['Hai chiếc tai thường dài nổi bật.', 'Chân sau khỏe giúp nó nhảy xa.', 'Mũi nhỏ thường cử động liên tục.', 'Ăn cỏ và nhiều loại rau lá.', 'Bộ lông có thể trắng, nâu hoặc xám.'] },
      { answer: 'Voi', explanation: 'Voi là động vật có vú lớn, nổi bật với chiếc vòi dài.', clues: ['Có chiếc vòi dài và linh hoạt.', 'Đôi tai lớn giúp tỏa nhiệt.', 'Là một trong những động vật sống trên cạn to lớn nhất.', 'Dùng vòi để hút nước và đưa thức ăn lên miệng.', 'Có thể dùng ngà để tự vệ.'] },
      { answer: 'Hươu cao cổ', explanation: 'Hươu cao cổ nổi bật với chiếc cổ rất dài và các đốm trên thân.', clues: ['Có chiếc cổ dài nhất trong các loài thú sống trên cạn.', 'Trên thân có nhiều đốm đặc trưng.', 'Chiếc lưỡi dài giúp lấy lá trên cành.', 'Sống ở châu Phi.', 'Có thể ăn lá ở những cành cây cao.'] },
      { answer: 'Ngựa vằn', explanation: 'Ngựa vằn có bộ lông với những sọc đen trắng dễ nhận ra.', clues: ['Bộ lông có những sọc đen trắng.', 'Có họ hàng gần với ngựa.', 'Thường sống thành đàn ở đồng cỏ châu Phi.', 'Ăn cỏ là thức ăn chính.', 'Mỗi cá thể có hoa văn sọc riêng.'] },
      { answer: 'Sư tử', explanation: 'Sư tử là loài mèo lớn; con đực thường có bờm quanh đầu.', clues: ['Con đực thường có bờm quanh đầu.', 'Tiếng gầm vang xa trên đồng cỏ.', 'Là một loài mèo lớn.', 'Thường sống theo đàn.', 'Nhiều câu chuyện gọi nó là chúa tể sơn lâm.'] },
      { answer: 'Hổ', explanation: 'Hổ là loài mèo lớn có bộ lông sọc và thường sống đơn độc.', clues: ['Bộ lông có những vằn sọc nổi bật.', 'Là loài mèo lớn sống hoang dã.', 'Mỗi cá thể có vân sọc riêng.', 'Thường săn mồi một mình.', 'Có thể bơi khá giỏi.'] },
      { answer: 'Gấu trúc', explanation: 'Gấu trúc lớn có bộ lông đen trắng và thường ăn tre, trúc.', clues: ['Bộ lông có hai màu đen và trắng.', 'Thức ăn quen thuộc là tre, trúc.', 'Có thân hình tròn trịa và khuôn mặt dễ nhận ra.', 'Sống tự nhiên ở Trung Quốc.', 'Thuộc nhóm động vật có vú.'] },
      { answer: 'Kangaroo', explanation: 'Kangaroo là thú có túi ở Australia, di chuyển bằng những cú nhảy.', clues: ['Di chuyển bằng những bước nhảy dài.', 'Con mẹ có chiếc túi để nuôi con non.', 'Chân sau khỏe hơn chân trước.', 'Là loài thú có túi nổi tiếng ở Australia.', 'Đuôi dài giúp giữ thăng bằng khi nhảy.'] },
      { answer: 'Cá heo', explanation: 'Cá heo là động vật có vú sống dưới nước và phải ngoi lên thở.', clues: ['Sống dưới nước nhưng không phải cá.', 'Phải ngoi lên mặt nước để thở.', 'Dùng vây để bơi và đổi hướng.', 'Có thể phát ra âm thanh để giao tiếp.', 'Thường sống theo nhóm ở biển.'] },
      { answer: 'Cá voi', explanation: 'Cá voi là động vật có vú sống ở biển và thở không khí bằng phổi.', clues: ['Là động vật có vú sống ở biển.', 'Thở không khí bằng phổi.', 'Có thể phun hơi nước qua lỗ thở trên đầu.', 'Một số loài có kích thước rất lớn.', 'Nuôi con bằng sữa mẹ.'] },
      { answer: 'Cá mập', explanation: 'Cá mập sống dưới nước, thở bằng mang và có bộ xương bằng sụn.', clues: ['Sống ở biển và thở bằng mang.', 'Có nhiều hàng răng sắc ở một số loài.', 'Bộ xương chủ yếu bằng sụn.', 'Vây giúp giữ thăng bằng khi bơi.', 'Là một nhóm cá có nhiều loài khác nhau.'] },
      { answer: 'Bạch tuộc', explanation: 'Bạch tuộc là động vật thân mềm biển, có tám tua dài.', clues: ['Có tám tua dài quanh thân.', 'Sống dưới biển và thuộc nhóm thân mềm.', 'Có thể phun mực để lẩn trốn.', 'Các giác hút nằm dọc theo tua.', 'Có thể chui qua khe hẹp nhờ cơ thể mềm.'] }
    ]
  },
  folk: {
    ask: 'Đáp án của câu đố dân gian là gì?',
    items: [
      { answer: 'Cái lược', explanation: 'Lược có răng để chải tóc nhưng không dùng để ăn.', clues: ['Răng mọc thành hàng mà chẳng biết nhai.', 'Sáng nào cũng giúp mái tóc gọn gàng.', 'Có cán nhỏ, nhiều răng đều.', 'Nằm trên bàn, vuốt tóc thật nhanh.', 'Răng tuy nhiều nhưng chẳng cắn ai.'] },
      { answer: 'Đồng hồ', explanation: 'Đồng hồ có mặt và kim để báo giờ.', clues: ['Mặt tròn kim chạy, chân chẳng bước đi.', 'Sáng trưa tối đều nhắc giờ cho bạn.', 'Kim dài kim ngắn quay vòng vòng.', 'Tích tắc đều đặn, chẳng nói một lời.', 'Treo trên tường mà kể thời gian trôi.'] },
      { answer: 'Cái bóng', explanation: 'Bóng xuất hiện khi ánh sáng bị một vật cản lại.', clues: ['Đi theo chân bạn lúc trời có nắng.', 'Không có màu riêng, đổi hình theo người.', 'Tối trời không thấy, nắng lên lại theo.', 'Bạn giơ tay lên, người bạn này cũng giơ.', 'Chạy mãi không mệt mà chẳng bao giờ đi trước.'] },
      { answer: 'Tiếng vang', explanation: 'Tiếng vang là âm thanh phản xạ lại từ vách núi hoặc bề mặt xa.', clues: ['Bạn gọi một tiếng, lát sau nghe lại.', 'Không có miệng mà nhắc lời vừa nói.', 'Thường gặp khi gọi giữa núi rừng.', 'Âm thanh dội lại từ vách đá.', 'Bạn nói càng to, tiếng dội càng rõ.'] },
      { answer: 'Cây nến', explanation: 'Nến có bấc và tỏa sáng khi được thắp lên.', clues: ['Thân nhỏ có bấc, thắp lên tỏa sáng.', 'Càng cháy lâu, thân càng ngắn.', 'Mất điện có thể thắp để soi đường.', 'Ngọn lửa nhỏ nhảy trên đầu.', 'Sinh nhật thường có những chiếc được cắm trên bánh.'] },
      { answer: 'Cái trống', explanation: 'Trống phát ra tiếng vang khi được gõ vào mặt trống.', clues: ['Thân rỗng, mặt căng, gõ vào kêu vang.', 'Tùng tùng báo hiệu giờ ra chơi.', 'Có hai mặt để dùi gõ lên.', 'Rước hội thường nghe tiếng gọi bạn bè.', 'Mặt tròn rung lên mỗi khi có dùi chạm vào.'] },
      { answer: 'Cái chuông', explanation: 'Chuông phát tiếng ngân khi được rung hoặc gõ.', clues: ['Thân nhỏ rung lên, tiếng ngân vang xa.', 'Không có miệng mà gọi mọi người đến.', 'Treo trước cửa, khách đến thường rung.', 'Leng keng một tiếng báo giờ.', 'Bên trong có quả lắc chạm vào thành.'] },
      { answer: 'Cầu vồng', explanation: 'Cầu vồng thường xuất hiện khi ánh nắng chiếu qua những giọt nước trong không khí.', clues: ['Bảy sắc cong cong bắc giữa trời.', 'Mưa vừa tạnh, nắng lên có thể thấy.', 'Không có trụ mà như cây cầu rực rỡ.', 'Đỏ cam vàng lục xanh lam tím cùng khoe sắc.', 'Đứng xa nhìn thấy, đến gần chẳng chạm được.'] },
      { answer: 'Cái thang', explanation: 'Thang có các bậc để người leo lên cao.', clues: ['Nhiều bậc xếp đều, giúp người lên cao.', 'Chân đứng dưới đất, đầu tựa lên tường.', 'Không biết đi mà đưa người lên mái.', 'Muốn trèo cao, bạn bước từng bậc.', 'Có hai thanh dài nối bằng những bậc ngang.'] },
      { answer: 'Quyển sách', explanation: 'Sách có nhiều trang chữ hoặc hình để đọc và xem.', clues: ['Mở từng trang, bao điều hiện ra.', 'Có chữ có hình mà chẳng biết nói.', 'Gấp lại nằm yên, mở ra kể chuyện.', 'Nằm trong cặp bạn đến lớp mỗi ngày.', 'Lật trang này sang trang khác để tìm điều hay.'] },
      { answer: 'Cái quạt', explanation: 'Quạt tạo ra luồng gió để làm mát.', clues: ['Không phải gió mà làm gió bay.', 'Trời nóng quay đều, mát rượi căn phòng.', 'Có cánh quay tròn nhưng chẳng biết bay.', 'Bật công tắc lên, không khí chuyển động.', 'Đứng yên một chỗ mà đưa gió khắp nhà.'] },
      { answer: 'Cái kéo', explanation: 'Kéo có hai lưỡi giao nhau để cắt giấy hoặc vải.', clues: ['Hai lưỡi bắt chéo, cắt giấy rất tài.', 'Có hai vòng tròn để xỏ ngón tay.', 'Mở ra khép lại, đường giấy lìa đôi.', 'Không phải miệng mà cắn đứt sợi dây.', 'Nằm trong hộp học tập, giúp cắt hình.'] },
      { answer: 'Chiếc khăn', explanation: 'Khăn dùng để lau hoặc thấm nước.', clues: ['Mềm mềm thấm nước, lau khô bàn tay.', 'Gấp vuông bỏ túi, lúc cần mang ra.', 'Càng lau mặt bàn, thân mình càng ướt.', 'Có thể quàng cổ khi trời trở lạnh.', 'Mỗi lần giặt xong lại phơi cho khô.'] },
      { answer: 'Cái võng', explanation: 'Võng được mắc hai đầu để nằm nghỉ và đung đưa.', clues: ['Hai đầu mắc lại, nằm giữa đung đưa.', 'Không chân mà đỡ người nằm nghỉ.', 'Gió đưa nhè nhẹ, em ngủ thật ngon.', 'Thường được giăng giữa hai thân cây.', 'Căng một tấm vải, hai đầu buộc chắc.'] },
      { answer: 'Nón lá', explanation: 'Nón lá là vật đội đầu quen thuộc, thường được đan từ lá.', clues: ['Lá xếp thành vòng, đội lên che nắng.', 'Chóp nhọn trên đầu, vành rộng phía dưới.', 'Đi dưới mưa nắng, người quê hay đội.', 'Có quai buộc dưới cằm để khỏi bay.', 'Nhẹ nhàng theo bước áo dài Việt Nam.'] },
      { answer: 'Cây bút', explanation: 'Bút dùng để viết hoặc vẽ lên giấy.', clues: ['Thân nhỏ cầm tay, để lại nét trên trang.', 'Không có chân mà chạy khắp dòng kẻ.', 'Mực ở trong ruột, chữ hiện ra ngoài.', 'Nằm trong hộp bút cùng thước và tẩy.', 'Viết xong đậy nắp để ngòi khỏi khô.'] },
      { answer: 'Cái bàn', explanation: 'Bàn có mặt phẳng để đặt sách vở và đồ dùng.', clues: ['Bốn chân đứng vững, mặt phẳng phía trên.', 'Ngồi bên cạnh để học bài mỗi tối.', 'Không biết đi mà đỡ sách vở.', 'Có mặt mà chẳng có mắt mũi.', 'Đặt bát đũa lên, cả nhà cùng ăn.'] },
      { answer: 'Cái chổi', explanation: 'Chổi dùng để quét bụi và rác trên sàn.', clues: ['Nhiều cọng buộc chặt, quét sạch nền nhà.', 'Không có tay mà gom rác vào một chỗ.', 'Cán dài cầm nắm, đầu xòe ra quét.', 'Sáng sớm mẹ dùng làm sân sạch sẽ.', 'Quét qua quét lại, bụi bay đi mất.'] },
      { answer: 'Cái gương', explanation: 'Gương phản chiếu hình ảnh của người hoặc vật trước mặt.', clues: ['Mặt phẳng sáng bóng, soi ai cũng thấy.', 'Không biết vẽ mà hiện hình trước mặt.', 'Bạn cười một cái, người trong đó cũng cười.', 'Treo trên tường để chải tóc ngắm mình.', 'Đưa tay lên trước, hình trong đó làm theo.'] },
      { answer: 'Cây cầu', explanation: 'Cầu bắc qua sông, đường hoặc chỗ trũng để mọi người đi qua.', clues: ['Bắc qua dòng nước cho người đi lại.', 'Hai bờ xa cách, nhờ mình nối liền.', 'Không biết bơi mà vượt qua sông.', 'Xe cộ đi phía trên, nước chảy phía dưới.', 'Đứng nối đôi bờ, ngày đêm chẳng đi.'] }
    ]
  },
  nature: {
    ask: 'Sự vật hoặc hiện tượng thiên nhiên nào được nói đến?',
    items: [
      { answer: 'Mặt trời', explanation: 'Mặt trời là ngôi sao ở gần Trái Đất nhất và cung cấp ánh sáng, nhiệt.', clues: ['Mọc ở phía đông và khuất ở phía tây theo cách ta quan sát.', 'Tỏa ánh sáng và hơi ấm xuống Trái Đất.', 'Là ngôi sao ở gần hành tinh chúng ta nhất.', 'Ban ngày thường thấy sáng rực trên bầu trời.', 'Cây cối cần ánh sáng của nó để phát triển.'] },
      { answer: 'Mặt trăng', explanation: 'Mặt trăng phản chiếu ánh sáng mặt trời và quay quanh Trái Đất.', clues: ['Thường được nhìn thấy trên bầu trời đêm.', 'Ánh sáng ta thấy là ánh sáng mặt trời phản chiếu.', 'Có lúc tròn, có lúc khuyết theo tháng.', 'Là vệ tinh tự nhiên của Trái Đất.', 'Thủy triều ở đại dương chịu ảnh hưởng từ lực hút của nó.'] },
      { answer: 'Ngôi sao', explanation: 'Ngôi sao là thiên thể phát sáng; các ngôi sao ở rất xa nên trông nhỏ bé.', clues: ['Đêm quang có thể lấp lánh trên trời.', 'Tự phát ra ánh sáng và nhiệt.', 'Mặt trời cũng thuộc nhóm thiên thể này.', 'Ở rất xa nên nhìn từ mặt đất thường nhỏ như đốm sáng.', 'Nhiều ngôi sao tạo thành những hình người ta gọi là chòm sao.'] },
      { answer: 'Đám mây', explanation: 'Mây được tạo nên từ những giọt nước nhỏ hoặc tinh thể băng trong không khí.', clues: ['Trôi lững lờ trên cao.', 'Có thể trắng xốp hoặc xám đen.', 'Được tạo từ những giọt nước rất nhỏ hay tinh thể băng.', 'Mây dày và tối có thể báo hiệu trời sắp mưa.', 'Gió làm hình dáng của nó thay đổi.'] },
      { answer: 'Mưa', explanation: 'Mưa hình thành khi giọt nước trong mây đủ nặng và rơi xuống mặt đất.', clues: ['Từng giọt nước rơi từ mây xuống.', 'Có thể làm ướt mái nhà và con đường.', 'Cây cối được tưới mát sau những cơn dài.', 'Thường cần áo mưa hoặc chiếc ô khi đi ra ngoài.', 'Hình thành khi giọt nước trong mây rơi xuống đất.'] },
      { answer: 'Gió', explanation: 'Gió là không khí chuyển động.', clues: ['Không nhìn thấy nhưng cảm nhận được trên da.', 'Làm lá cây và cờ bay lay động.', 'Không khí chuyển động tạo nên nó.', 'Có thể đẩy thuyền buồm đi trên mặt nước.', 'Khi rất mạnh có thể làm cành cây gãy đổ.'] },
      { answer: 'Cầu vồng', explanation: 'Cầu vồng xuất hiện khi ánh sáng bị khúc xạ, phản xạ trong các giọt nước.', clues: ['Thường hiện ra khi có nắng sau cơn mưa.', 'Có nhiều dải màu cong trên bầu trời.', 'Ánh nắng gặp giọt nước tạo nên hiện tượng này.', 'Không thể chạm tay vào dù nhìn thấy rất rõ.', 'Bảy màu thường được nhắc đến khi tả nó.'] },
      { answer: 'Sấm', explanation: 'Sấm là âm thanh do không khí giãn nở nhanh khi có tia sét làm nóng.', clues: ['Là tiếng động lớn vang lên trong cơn dông.', 'Thường nghe sau khi thấy tia chớp.', 'Âm thanh dội lại giữa các đám mây.', 'Có thể làm cửa kính rung khi ở gần.', 'Không nhìn thấy được nhưng nghe rất rõ lúc trời giông.'] },
      { answer: 'Tia chớp', explanation: 'Tia chớp là ánh sáng lóe lên do sự phóng điện trong khí quyển.', clues: ['Lóe sáng rất nhanh trên bầu trời giông.', 'Thường xuất hiện trước tiếng sấm ta nghe.', 'Là hiện tượng phóng điện trong không khí.', 'Có thể sáng ngoằn ngoèo giữa các đám mây.', 'Cần ở nơi an toàn khi trời có hiện tượng này.'] },
      { answer: 'Sương', explanation: 'Sương gồm những giọt nước nhỏ ngưng tụ gần mặt đất hoặc trên bề mặt lạnh.', clues: ['Sớm mai có thể phủ mỏng trên ngọn cỏ.', 'Những giọt nước nhỏ đọng trên lá khi trời lạnh.', 'Thường tan dần khi nắng lên.', 'Có thể làm đường đi mờ hơn vào sáng sớm.', 'Hơi nước trong không khí ngưng tụ thành những hạt nhỏ.'] },
      { answer: 'Sương mù', explanation: 'Sương mù là lớp giọt nước nhỏ lơ lửng gần mặt đất làm giảm tầm nhìn.', clues: ['Buổi sớm có thể che mờ con đường.', 'Gồm vô số giọt nước li ti trong không khí.', 'Khi dày, người đi đường khó nhìn xa.', 'Thường tan khi trời ấm lên.', 'Là một đám mây nằm sát mặt đất.'] },
      { answer: 'Tuyết', explanation: 'Tuyết là những tinh thể băng rơi xuống khi nhiệt độ đủ thấp.', clues: ['Trắng xốp rơi xuống trong thời tiết rất lạnh.', 'Mỗi bông có cấu trúc tinh thể băng.', 'Có thể phủ kín mái nhà và mặt đất.', 'Tan thành nước khi nhiệt độ tăng.', 'Trẻ em ở xứ lạnh có thể nặn thành người tuyết.'] },
      { answer: 'Dòng sông', explanation: 'Sông là dòng nước tự nhiên chảy qua đất liền.', clues: ['Nước chảy theo lòng dài qua nhiều vùng.', 'Có thể đổ ra biển hoặc hồ lớn.', 'Hai bên thường có bờ.', 'Thuyền bè có thể đi trên những đoạn nước sâu.', 'Nước của nó góp phần tưới ruộng đồng.'] },
      { answer: 'Biển', explanation: 'Biển là vùng nước mặn rộng lớn, nối liền với đại dương.', clues: ['Nước mặn trải rộng đến tận chân trời.', 'Có sóng vỗ vào bờ cát.', 'Nhiều loài cá và sinh vật sống trong đó.', 'Thuyền buồm có thể đi trên mặt nước rộng.', 'Một số bãi có cát vàng và vỏ ốc.'] },
      { answer: 'Hồ', explanation: 'Hồ là vùng nước rộng được đất liền bao quanh.', clues: ['Mặt nước thường được đất liền bao quanh.', 'Có thể là hồ tự nhiên hoặc do con người tạo ra.', 'Cá có thể sống trong nước của nó.', 'Mặt nước phẳng lặng phản chiếu cảnh vật.', 'Nhỏ hơn biển và không có sóng lớn như ngoài khơi.'] },
      { answer: 'Thác nước', explanation: 'Thác nước hình thành khi dòng nước đổ từ nơi cao xuống thấp.', clues: ['Nước đổ từ vách cao xuống phía dưới.', 'Tiếng chảy thường vang vọng giữa núi rừng.', 'Dòng sông gặp đoạn dốc tạo nên nó.', 'Bọt trắng tung lên ở chân dòng đổ.', 'Người ta thường đến ngắm cảnh và nghe tiếng nước.'] },
      { answer: 'Ngọn núi', explanation: 'Núi là vùng đất nhô cao rõ rệt so với khu vực xung quanh.', clues: ['Đỉnh cao vươn lên khỏi vùng đất xung quanh.', 'Sườn dốc có thể phủ cây rừng.', 'Người leo núi đi từ chân lên đỉnh.', 'Có ngọn cao quanh năm phủ tuyết ở xứ lạnh.', 'Nhìn từ xa thường có dáng nhấp nhô.'] },
      { answer: 'Núi lửa', explanation: 'Núi lửa có thể phun dung nham, tro và khí từ bên trong Trái Đất.', clues: ['Khi hoạt động có thể phun dung nham nóng.', 'Tro bụi có thể bay lên từ miệng trên đỉnh.', 'Nằm ở những vùng có hoạt động địa chất.', 'Khi nguội, dung nham hóa thành đá.', 'Cần tránh xa khi có cảnh báo phun trào.'] },
      { answer: 'Cây xanh', explanation: 'Cây có rễ, thân và lá; nhiều loài quang hợp nhờ ánh sáng.', clues: ['Rễ thường bám trong đất để hút nước.', 'Thân nâng cành và lá lên cao.', 'Lá thường dùng ánh sáng để tạo thức ăn.', 'Có thể cho bóng mát trong ngày nắng.', 'Nhiều loài hút khí cacbonic và thải ra ôxy khi quang hợp.'] },
      { answer: 'Bông hoa', explanation: 'Hoa là bộ phận sinh sản của nhiều loài thực vật và thường có màu sắc, hương thơm.', clues: ['Có thể nở rực rỡ trên cành cây.', 'Nhiều loài tỏa hương thơm dễ chịu.', 'Ong bướm thường tìm đến để lấy mật.', 'Sau khi thụ phấn, một số loài tạo quả và hạt.', 'Cánh mỏng xếp quanh nhụy ở giữa.'] }
    ]
  },
  objects: {
    ask: 'Đồ vật nào đang được miêu tả?',
    items: [
      { answer: 'Quyển sách', explanation: 'Sách gồm nhiều trang giấy để đọc và học.', clues: ['Có nhiều trang giấy đóng thành quyển.', 'Mở ra để đọc chữ hoặc xem hình.', 'Học sinh thường mang theo khi đến lớp.', 'Có bìa ở ngoài và ruột ở bên trong.', 'Lật từng trang để tìm câu chuyện hoặc kiến thức.'] },
      { answer: 'Bút chì', explanation: 'Bút chì tạo nét viết bằng lõi graphite và có thể gọt khi cùn.', clues: ['Có lõi graphite tạo nét trên giấy.', 'Cùn đầu thì có thể gọt nhọn.', 'Viết sai thường xóa được bằng cục tẩy.', 'Thân thường làm bằng gỗ hoặc vật liệu tổng hợp.', 'Học sinh hay dùng để phác hình và viết nháp.'] },
      { answer: 'Thước kẻ', explanation: 'Thước kẻ giúp đo độ dài và vẽ đường thẳng.', clues: ['Có vạch chia để đo độ dài.', 'Đặt sát trang giấy để kẻ đường thẳng.', 'Thường dài 15 hoặc 20 xăng-ti-mét.', 'Có thể làm từ nhựa, gỗ hoặc kim loại.', 'Nằm trong hộp bút của nhiều bạn học sinh.'] },
      { answer: 'Cục tẩy', explanation: 'Tẩy dùng để xóa nét viết bằng bút chì.', clues: ['Chà nhẹ lên nét chì để làm nó mờ đi.', 'Thường nhỏ gọn và nằm trong hộp bút.', 'Sau nhiều lần dùng sẽ bé dần.', 'Có thể làm bằng cao su hoặc vật liệu mềm.', 'Giúp sửa lỗi khi viết bằng bút chì.'] },
      { answer: 'Ba lô', explanation: 'Ba lô có quai đeo vai để mang sách vở và đồ dùng.', clues: ['Có hai quai thường đeo trên vai.', 'Bên trong đựng sách vở hoặc quần áo.', 'Có thể đóng mở bằng khóa kéo.', 'Học sinh mang nó đến trường.', 'Đeo sau lưng giúp hai tay được rảnh.'] },
      { answer: 'Đồng hồ', explanation: 'Đồng hồ dùng để xem giờ; loại kim có mặt số và kim quay.', clues: ['Dùng để xem giờ trong ngày.', 'Loại kim thường có mặt số và kim dài, kim ngắn.', 'Có thể đeo trên cổ tay hoặc treo trên tường.', 'Một ngày có 24 giờ được nó chia thành các mốc.', 'Nhiều loại phát tiếng tích tắc.'] },
      { answer: 'Gương', explanation: 'Gương phản chiếu hình ảnh ở phía trước nó.', clues: ['Có bề mặt phản chiếu hình ảnh.', 'Đứng trước nó có thể nhìn thấy khuôn mặt mình.', 'Thường được treo trong phòng tắm hoặc phòng ngủ.', 'Cần lau sạch để nhìn rõ.', 'Đưa tay lên thì hình ảnh trong đó cũng có vẻ làm theo.'] },
      { answer: 'Cái lược', explanation: 'Lược có răng để chải và gỡ rối tóc.', clues: ['Có nhiều răng nhỏ xếp thành hàng.', 'Dùng để chải tóc cho gọn.', 'Có thể làm bằng nhựa, gỗ hoặc kim loại.', 'Răng của nó không dùng để ăn.', 'Thường được để cạnh gương.'] },
      { answer: 'Chiếc ô', explanation: 'Ô mở ra để che mưa hoặc nắng và có thể gấp lại.', clues: ['Mở rộng phía trên đầu để che mưa.', 'Có thể gấp gọn sau khi dùng.', 'Thường có cán để cầm tay.', 'Các nan giữ cho tấm vải xòe ra.', 'Ngày nắng cũng có thể dùng để che mát.'] },
      { answer: 'Cái cốc', explanation: 'Cốc dùng để đựng nước hoặc đồ uống.', clues: ['Có miệng rộng và thường có lòng rỗng.', 'Dùng để đựng nước uống.', 'Một số loại có quai cầm ở bên cạnh.', 'Có thể làm bằng thủy tinh, sứ hoặc nhựa.', 'Uống xong cần rửa sạch để dùng lần sau.'] },
      { answer: 'Cái chai', explanation: 'Chai là đồ đựng có thân và miệng hẹp, thường dùng chứa chất lỏng.', clues: ['Thường có thân và miệng hẹp.', 'Dùng để đựng nước hoặc chất lỏng.', 'Có thể đóng nắp để mang đi.', 'Làm bằng nhựa, thủy tinh hoặc kim loại.', 'Rót nghiêng thì nước chảy ra từ miệng.'] },
      { answer: 'Chìa khóa', explanation: 'Chìa khóa phù hợp với ổ khóa để mở hoặc khóa cửa.', clues: ['Có răng khía để khớp với ổ khóa.', 'Cho vào ổ rồi xoay để mở cửa.', 'Thường được xâu vào một vòng nhỏ.', 'Mất nó có thể khiến ta không vào nhà được.', 'Mỗi ổ khóa thường cần chìa phù hợp.'] },
      { answer: 'Ổ khóa', explanation: 'Ổ khóa giữ cửa hoặc vật dụng đóng kín; chìa khóa phù hợp giúp mở nó.', clues: ['Có thể gắn vào cửa hoặc chiếc hộp.', 'Chìa phù hợp giúp mở nó.', 'Dùng để giữ đồ vật được đóng kín.', 'Một số loại mở bằng mã số thay vì chìa.', 'Khi khóa lại, chốt sẽ giữ cửa không mở ra.'] },
      { answer: 'Cái kéo', explanation: 'Kéo có hai lưỡi sắc dùng để cắt.', clues: ['Hai lưỡi giao nhau khi mở và khép.', 'Có vòng để xỏ ngón tay cầm.', 'Dùng cắt giấy, vải hoặc sợi chỉ.', 'Không nên chạy khi đang cầm nó.', 'Cần cất gọn sau khi dùng.'] },
      { answer: 'Cây kim', explanation: 'Kim khâu có đầu nhọn và lỗ nhỏ để luồn chỉ.', clues: ['Thân nhỏ, đầu nhọn.', 'Có lỗ nhỏ để luồn sợi chỉ.', 'Dùng cùng chỉ để khâu vải.', 'Dễ bị thất lạc vì kích thước rất nhỏ.', 'Cần cất cẩn thận để tránh đâm vào tay.'] },
      { answer: 'Đôi giày', explanation: 'Giày được mang ở chân để bảo vệ bàn chân khi đi lại.', clues: ['Mang ở chân khi đi ra ngoài.', 'Có đế tiếp xúc với mặt đất.', 'Thường có dây buộc hoặc quai.', 'Giúp bảo vệ bàn chân khi đi bộ.', 'Thường có chiếc trái và chiếc phải thành một đôi.'] },
      { answer: 'Cái ghế', explanation: 'Ghế dùng để ngồi, thường có mặt ghế và chân đỡ.', clues: ['Có mặt để ngồi lên.', 'Thường có bốn chân để đứng vững.', 'Có thể đặt cạnh bàn học.', 'Một số loại có tựa lưng.', 'Kéo ra rồi đẩy vào dưới bàn được.'] },
      { answer: 'Cái bàn', explanation: 'Bàn có mặt phẳng để học, làm việc hoặc đặt đồ.', clues: ['Có mặt phẳng rộng để đặt đồ.', 'Thường có chân đỡ bên dưới.', 'Học sinh ngồi cạnh để làm bài.', 'Có thể làm bằng gỗ, nhựa hoặc kim loại.', 'Bữa cơm gia đình thường được bày trên nó.'] },
      { answer: 'Cây chổi', explanation: 'Chổi dùng để quét bụi và rác.', clues: ['Có cán để cầm và đầu chổi để quét.', 'Đưa qua đưa lại để gom bụi và rác.', 'Có loại làm từ rơm, cọ hoặc sợi nhựa.', 'Dùng xong thường dựng ở góc nhà.', 'Giúp sàn nhà sạch hơn.'] },
      { answer: 'Cái đèn', explanation: 'Đèn tạo ánh sáng để nhìn rõ khi trời tối.', clues: ['Bật lên để căn phòng sáng hơn.', 'Có thể dùng bóng điện hoặc nguồn sáng khác.', 'Thường đặt trên bàn hoặc treo trên trần.', 'Cần có năng lượng để phát sáng.', 'Buổi tối học bài thường cần đến nó.'] }
    ]
  }
};

const trickTemplates = [
  (n) => ({ question: `Trong giỏ có ${n + 2} quả táo. Em cầm lấy ${n} quả. Em đang cầm mấy quả?`, answer: `${n} quả`, explanation: `Em cầm đúng ${n} quả; số quả còn lại trong giỏ không làm thay đổi số quả trên tay.` }),
  (n) => ({ question: `Trong cuộc đua, em vượt người đang đứng thứ ${n}. Em đang đứng thứ mấy?`, answer: `Thứ ${n}`, explanation: `Khi vượt người ở vị trí ${n}, em chiếm chính vị trí của người đó.` }),
  (n) => ({ question: `Có ${n} đôi tất. Có tất cả bao nhiêu chiếc tất?`, answer: `${n * 2} chiếc`, explanation: `Mỗi đôi có hai chiếc, nên ${n} đôi có ${n} × 2 = ${n * 2} chiếc.` }),
  (n) => ({ question: `Một túi bông nặng ${n} kg, một túi gạo cũng nặng ${n} kg. Túi nào nặng hơn?`, answer: `Hai túi nặng bằng nhau`, explanation: `Cả hai túi đều có khối lượng ${n} kg.` }),
  (n) => ({ question: `Trên bánh có ${n + 1} cây nến. Em thổi tắt một cây. Còn lại bao nhiêu cây nến trên bánh?`, answer: `${n + 1} cây`, explanation: `Thổi tắt làm nến không cháy nữa nhưng không lấy cây nến nào khỏi bánh.` }),
  (n) => ({ question: `${n} máy làm được ${n} món đồ trong ${n} phút. Nếu có ${n * 2} máy cùng làm ${n * 2} món như vậy, cần bao lâu?`, answer: `${n} phút`, explanation: `Mỗi máy làm một món trong ${n} phút; tăng số máy và số món cùng tỷ lệ không làm đổi thời gian.` }),
  (n) => ({ question: `Một bộ lịch có ${n} tờ lịch tháng, mỗi tờ đều có ngày 28. Có bao nhiêu tờ có ngày 28?`, answer: `${n} tờ`, explanation: `Mỗi tờ lịch tháng đều có ngày 28, nên cả ${n} tờ đều được tính.` }),
  (n) => ({ question: `Có ${n} chị em gái và tất cả cùng có chung một người anh trai. Gia đình có bao nhiêu người con?`, answer: `${n + 1} người con`, explanation: `Các chị em cùng có một người anh trai, không phải mỗi người một anh trai riêng.` }),
  (n) => ({ question: `Một chiếc chuông điểm ${n} tiếng, khoảng cách giữa hai tiếng liên tiếp là một giây. Từ tiếng đầu đến tiếng cuối mất bao lâu?`, answer: `${Math.max(0, n - 1)} giây`, explanation: `Có ${n} tiếng nhưng chỉ có ${Math.max(0, n - 1)} khoảng nghỉ giữa chúng.` }),
  (n) => ({ question: `${n} người gặp nhau và mỗi cặp bắt tay đúng một lần. Có tất cả bao nhiêu cái bắt tay?`, answer: `${n * (n - 1) / 2} cái`, explanation: `Mỗi người có thể bắt tay với ${n - 1} người; chia đôi vì mỗi cái bắt tay được tính từ hai phía.` })
];

const easyLogicTemplates = [
  (n) => ({ question: `Dãy số ${n}, ${n + 1}, ${n + 2}, ... tiếp tục theo cùng quy luật. Số tiếp theo là gì?`, answer: `${n + 3}`, explanation: 'Mỗi lần cộng thêm 1.' }),
  (n) => ({ question: `Có ${n} quả bóng đỏ và ${n + 2} quả bóng xanh. Có tất cả bao nhiêu quả bóng?`, answer: `${2 * n + 2}`, explanation: `${n} + ${n + 2} = ${2 * n + 2}.` }),
  (n) => ({ question: `Trên bàn có ${n + 5} chiếc bánh, bé ăn ${n} chiếc. Còn lại mấy chiếc?`, answer: `5 chiếc`, explanation: `${n + 5} − ${n} = 5.` }),
  (n) => ({ question: `Có ${n} chiếc xe đạp. Mỗi xe có hai bánh. Có tất cả bao nhiêu bánh xe?`, answer: `${2 * n} bánh`, explanation: `${n} × 2 = ${2 * n} bánh.` }),
  (n) => ({ question: `Có ${n} đôi găng tay. Cần bao nhiêu chiếc găng tay để đủ các đôi?`, answer: `${2 * n} chiếc`, explanation: `Mỗi đôi gồm hai chiếc, nên ${n} đôi có ${2 * n} chiếc.` }),
  (n) => ({ question: `Dãy số bắt đầu từ ${2 * n} và mỗi lần tăng 2: ${2 * n}, ${2 * n + 2}, ${2 * n + 4}, ... Số tiếp theo là gì?`, answer: `${2 * n + 6}`, explanation: `Mỗi số tăng thêm 2.` }),
  (n) => ({ question: `Có ${n} chiếc xe ba bánh. Tổng cộng có bao nhiêu bánh xe?`, answer: `${3 * n} bánh`, explanation: `Mỗi xe có 3 bánh, nên ${n} xe có ${3 * n} bánh.` }),
  (n) => ({ question: `Mỗi bàn có ${n} học sinh. Có hai bàn như vậy. Có tất cả bao nhiêu học sinh?`, answer: `${2 * n} học sinh`, explanation: `${n} + ${n} = ${2 * n}.` }),
  (n) => ({ question: `Hôm nay là thứ Hai. Sau ${n} ngày nữa sẽ là thứ mấy?`, answer: ['Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy', 'Chủ nhật'][n % 7], explanation: `Đếm thêm ${n} ngày từ thứ Hai; các ngày trong tuần lặp lại sau mỗi 7 ngày.` }),
  (n) => ({ question: `Có ${n} hộp, mỗi hộp có 2 viên bi. Có tất cả bao nhiêu viên bi?`, answer: `${2 * n} viên bi`, explanation: `${n} × 2 = ${2 * n} viên bi.` })
];

const middleLogicTemplates = [
  (n) => ({ question: `Tính tổng của ba số nguyên liên tiếp: ${n}, ${n + 1} và ${n + 2}.`, answer: `${3 * n + 3}`, explanation: `${n} + ${n + 1} + ${n + 2} = ${3 * n + 3}.` }),
  (n) => ({ question: `Một hình vuông có cạnh dài ${n} cm. Chu vi bằng bao nhiêu?`, answer: `${4 * n} cm`, explanation: `Chu vi hình vuông bằng 4 × cạnh: 4 × ${n} = ${4 * n} cm.` }),
  (n) => ({ question: `Một hình chữ nhật dài ${n + 2} cm, rộng ${n} cm. Chu vi là bao nhiêu?`, answer: `${4 * n + 4} cm`, explanation: `Chu vi bằng 2 × (${n + 2} + ${n}) = ${4 * n + 4} cm.` }),
  (n) => ({ question: `Tìm số tiếp theo trong dãy ${n * n}, ${(n + 1) ** 2}, ${(n + 2) ** 2}, ...`, answer: `${(n + 3) ** 2}`, explanation: `Đây là các số chính phương liên tiếp; số tiếp theo là (${n + 3})².` }),
  (n) => ({ question: `Có ${n} túi, mỗi túi có ${n + 1} viên bi. Có tất cả bao nhiêu viên bi?`, answer: `${n * (n + 1)} viên`, explanation: `${n} × ${n + 1} = ${n * (n + 1)} viên.` }),
  (n) => ({ question: `Ba số chẵn liên tiếp có số ở giữa là ${2 * n}. Tổng của ba số đó bằng bao nhiêu?`, answer: `${6 * n}`, explanation: `Ba số là ${2 * n - 2}, ${2 * n}, ${2 * n + 2}; tổng bằng ${6 * n}.` }),
  (n) => ({ question: `Một hình vuông có cạnh ${n} cm. Diện tích hình vuông là bao nhiêu?`, answer: `${n * n} cm²`, explanation: `Diện tích bằng cạnh nhân cạnh: ${n} × ${n} = ${n * n} cm².` }),
  (n) => ({ question: `Một số được nhân với 3 rồi cộng thêm ${n}. Kết quả là ${4 * n}. Số ban đầu là bao nhiêu?`, answer: `${n}`, explanation: `3x + ${n} = ${4 * n}, nên 3x = ${3 * n} và x = ${n}.` }),
  (n) => ({ question: `Có ${n} hàng ghế, mỗi hàng có 5 chỗ. Có tất cả bao nhiêu chỗ ngồi?`, answer: `${5 * n} chỗ`, explanation: `${n} × 5 = ${5 * n} chỗ.` }),
  (n) => ({ question: `Tìm số tiếp theo: ${n}, ${n + 3}, ${n + 6}, ${n + 9}, ...`, answer: `${n + 12}`, explanation: `Mỗi lần cộng thêm 3.` })
];

const advancedLogicTemplates = [
  (n) => ({ question: `Giải phương trình 2x + ${n} = ${3 * n}. Giá trị của x là bao nhiêu?`, answer: `${n}`, explanation: `2x = ${2 * n}, do đó x = ${n}.` }),
  (n) => ({ question: `Một nhóm có ${n} người. Mỗi cặp bắt tay đúng một lần. Có bao nhiêu cái bắt tay?`, answer: `${n * (n - 1) / 2}`, explanation: `Số cặp là ${n} × (${n} − 1) ÷ 2 = ${n * (n - 1) / 2}.` }),
  (n) => ({ question: `Tìm số hạng tiếp theo của dãy ${n}, ${2 * n}, ${3 * n}, ${4 * n}, ...`, answer: `${5 * n}`, explanation: `Các số hạng là những bội liên tiếp của ${n}; số tiếp theo là 5 × ${n}.` }),
  (n) => ({ question: `Trung bình cộng của hai số ${n} và ${n + 4} là bao nhiêu?`, answer: `${n + 2}`, explanation: `(${n} + ${n + 4}) ÷ 2 = ${n + 2}.` }),
  (n) => ({ question: `Một hình chữ nhật có chiều dài ${n + 3} cm và chiều rộng ${n} cm. Diện tích bằng bao nhiêu?`, answer: `${n * (n + 3)} cm²`, explanation: `${n + 3} × ${n} = ${n * (n + 3)} cm².` }),
  (n) => ({ question: `Một dãy số bắt đầu từ ${n} và mỗi bước cộng thêm ${n}. Số hạng thứ năm là bao nhiêu?`, answer: `${5 * n}`, explanation: `Số hạng thứ năm là 5 × ${n} = ${5 * n}.` }),
  (n) => ({ question: `Nếu 4x − ${n} = ${3 * n}, thì x bằng bao nhiêu?`, answer: `${n}`, explanation: `4x = ${4 * n}, nên x = ${n}.` }),
  (n) => ({ question: `Có ${n + 1} viên bi đỏ và ${n + 1} viên bi xanh trong túi. Không nhìn vào túi, cần lấy ít nhất bao nhiêu viên để chắc chắn có hai viên cùng màu?`, answer: '3 viên', explanation: `Chỉ có hai màu và có đủ bi; lấy 3 viên thì chắc chắn có ít nhất hai viên cùng màu.` }),
  (n) => ({ question: `Một số chia cho ${n + 1} dư ${n}. Số nhỏ nhất lớn hơn ${n} thỏa mãn là số nào?`, answer: `${2 * n + 1}`, explanation: `${2 * n + 1} = (${n + 1}) + ${n}, nên chia cho ${n + 1} dư ${n}.` }),
  (n) => ({ question: `Tính tổng các số tự nhiên từ 1 đến ${n}.`, answer: `${n * (n + 1) / 2}`, explanation: `Dùng công thức n(n + 1) ÷ 2: ${n} × ${n + 1} ÷ 2 = ${n * (n + 1) / 2}.` })
];

const topics = [
  { id: 'animals', name: 'Con vật', icon: '🐾', description: 'Đoán con vật qua tiếng kêu, nơi sống và đặc điểm.' },
  { id: 'folk', name: 'Dân gian', icon: '🎋', description: 'Câu đố vần vui do Học Vui biên soạn theo lối dân gian.' },
  { id: 'nature', name: 'Thiên nhiên', icon: '🌦️', description: 'Khám phá bầu trời, thời tiết, cây cỏ và địa hình.' },
  { id: 'objects', name: 'Đồ vật', icon: '🧸', description: 'Những đồ dùng quen thuộc quanh nhà và trường học.' },
  { id: 'tricks', name: 'Mẹo vui', icon: '😄', description: 'Câu đố mẹo cần đọc kỹ trước khi trả lời.' },
  { id: 'logic', name: 'Logic', icon: '💡', description: 'Luyện quy luật, tính toán và suy luận theo từng lớp.' }
];

const gradeButtons = [...document.querySelectorAll('.riddle-level')];
const topicButtons = [...document.querySelectorAll('.riddle-topic')];
const gradeTitle = document.querySelector('#riddleGradeTitle');
const gradeDescription = document.querySelector('#riddleGradeDescription');
const riddleCount = document.querySelector('#riddleCount');
const riddleRange = document.querySelector('#riddleRange');
const riddleList = document.querySelector('#riddleList');
const riddlePage = document.querySelector('#riddlePage');
const previousButton = document.querySelector('#previousRiddles');
const nextButton = document.querySelector('#nextRiddles');
const searchInput = document.querySelector('#riddleSearch');

let currentGrade = 1;
let currentTopic = 'animals';
let currentPage = 0;
let currentQuestions = [];

/** Removes Vietnamese diacritics and normalizes text for search matching. */
function normalizeSearchText(text) {
  return text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').toLocaleLowerCase('vi-VN');
}

/** Returns the available question count for a topic. */
function getQuestionCount(topicId) {
  const topic = factBanks[topicId];
  return topic
    ? topic.items.reduce((count, item) => count + item.clues.length, 0)
    : questionCountPerTopic;
}

/** Creates grade-specific prompt builders for fact-based riddle clues. */
function getFactQuestionStyles(grade) {
  const promptsByGrade = [
    ['Em nhìn các dấu hiệu quen thuộc nhé:', 'Đố em gọi đúng tên:', 'Hãy đoán xem đó là gì:', 'Nghe và quan sát gợi ý:', 'Câu đố nhỏ dành cho em:'],
    ['Đọc hai dấu hiệu rồi thử đoán:', 'Em nhận ra sự vật nào:', 'Hãy tìm đáp án phù hợp:', 'Dựa vào gợi ý để gọi tên:', 'Thử sức với câu đố lớp 2:'],
    ['Hãy ghép các manh mối để đoán:', 'Em suy luận xem sự vật nào:', 'Từ những đặc điểm này, hãy tìm:', 'Câu đố quan sát lớp 3:', 'Đáp án nào khớp với mô tả:'],
    ['Phân loại sự vật theo các dấu hiệu:', 'Hãy xác định đối tượng được mô tả:', 'Kết hợp các dữ kiện để tìm:', 'Thử thách nhận biết lớp 4:', 'Mô tả này phù hợp với:'],
    ['Hãy phân tích các đặc điểm rồi đoán:', 'Đối chiếu những manh mối sau:', 'Từ dữ kiện, em xác định được:', 'Câu đố suy luận lớp 5:', 'Hãy tìm đối tượng có đủ dấu hiệu:'],
    ['Suy luận từ các đặc điểm để xác định:', 'Hãy nhận diện đối tượng qua dữ kiện:', 'Các dấu hiệu sau cùng chỉ đến:', 'Thử thách tổng hợp lớp 6:', 'Đối tượng nào giải thích được các gợi ý:'],
    ['Phân tích dữ kiện và nhận diện:', 'Hãy suy luận đối tượng được nhắc tới:', 'Các đặc điểm này mô tả:', 'Thử thách phân tích lớp 7:', 'Từ những dấu hiệu, hãy kết luận:'],
    ['Đối chiếu các dữ kiện để nhận diện:', 'Hãy lập luận xem đối tượng nào:', 'Mô tả sau dẫn đến kết luận nào:', 'Thử thách suy luận lớp 8:', 'Hãy xác định đáp án bằng cách phân tích:'],
    ['Phân tích và kết luận đối tượng:', 'Hãy chứng minh gợi ý phù hợp với:', 'Tổng hợp dữ kiện để nhận diện:', 'Thử thách suy luận lớp 9:', 'Kết luận nào hợp lý nhất từ mô tả:']
  ];
  return promptsByGrade[grade - 1].map(prompt => (clues, ask) => `${prompt} ${clues} ${ask}`);
}

/** Builds unique questions from the clue bank for a grade and topic. */
function generateFactQuestions(grade, topicId) {
  const topic = factBanks[topicId];
  const styles = getFactQuestionStyles(grade);
  const questions = [];
  const maxClues = Math.max(...topic.items.map(item => item.clues.length));

  for (let clueIndex = 0; clueIndex < maxClues; clueIndex++) {
    topic.items.forEach((item, itemIndex) => {
      if (!item.clues[clueIndex]) return;
      const style = styles[(clueIndex + itemIndex) % styles.length];
      questions.push({
        question: style(item.clues[clueIndex], topic.ask),
        answer: item.answer,
        explanation: item.explanation
      });
    });
  }

  return validateQuestionSet(questions, grade, topicId);
}

/** Expands parameterized riddle templates into a validated question set. */
function generateParameterizedQuestions(grade, generators, topicId, valueOffset = 0) {
  const questions = [];
  const gradePrompts = [
    'Câu đố khởi động lớp 1:', 'Thử thách nhanh lớp 2:', 'Câu hỏi suy luận lớp 3:',
    'Bài đố vận dụng lớp 4:', 'Thử thách tư duy lớp 5:', 'Câu đố tổng hợp lớp 6:',
    'Bài toán suy luận lớp 7:', 'Thử thách phân tích lớp 8:', 'Câu đố nâng cao lớp 9:'
  ];
  for (let value = 1; value <= 100; value++) {
    generators.forEach(generator => {
      const riddle = generator(value + valueOffset, grade);
      questions.push({
        question: `${gradePrompts[grade - 1]} ${riddle.question}`,
        answer: riddle.answer,
        explanation: riddle.explanation
      });
    });
  }
  return validateQuestionSet(questions, grade, topicId);
}

/** Ensures a generated question set has the expected count and no duplicates. */
function validateQuestionSet(questions, grade, topicId) {
  const expectedCount = getQuestionCount(topicId);
  const uniqueQuestions = new Set(questions.map(item => item.question));
  if (questions.length !== expectedCount || uniqueQuestions.size !== expectedCount) {
    throw new Error(`Ngân hàng ${topicId} lớp ${grade} không đủ ${expectedCount} câu hỏi riêng biệt.`);
  }
  return questions;
}

/** Selects the appropriate question generator for a grade and topic. */
function generateQuestions(grade, topicId) {
  if (factBanks[topicId]) return generateFactQuestions(grade, topicId);
  if (topicId === 'tricks') return generateParameterizedQuestions(grade, trickTemplates, topicId, grade - 1);
  if (topicId === 'logic') {
    const generators = grade <= 3 ? easyLogicTemplates : grade <= 6 ? middleLogicTemplates : advancedLogicTemplates;
    const valueOffsets = [0, 5, 10, 0, 10, 20, 0, 10, 20];
    return generateParameterizedQuestions(grade, generators, topicId, valueOffsets[grade - 1]);
  }
  throw new Error(`Không tìm thấy chủ đề câu đố: ${topicId}`);
}

/** Filters, paginates, and renders the current riddle questions. */
function renderQuestions() {
  const topic = topics.find(item => item.id === currentTopic);
  const questionCount = getQuestionCount(currentTopic);
  const questions = generateQuestions(currentGrade, currentTopic);
  const searchTerm = normalizeSearchText(searchInput.value.trim());
  currentQuestions = searchTerm
    ? questions.filter(item => normalizeSearchText(item.question).includes(searchTerm))
    : questions;
  const start = currentPage * questionsPerPage;
  const visibleQuestions = currentQuestions.slice(start, start + questionsPerPage);
  const end = start + visibleQuestions.length;
  const totalPages = Math.ceil(currentQuestions.length / questionsPerPage);

  gradeButtons.forEach(button => {
    const selected = Number(button.dataset.grade) === currentGrade;
    button.classList.toggle('active', selected);
    button.setAttribute('aria-pressed', String(selected));
  });
  topicButtons.forEach(button => {
    const selected = button.dataset.topic === currentTopic;
    button.classList.toggle('active', selected);
    button.setAttribute('aria-pressed', String(selected));
  });

  gradeTitle.textContent = `Câu đố lớp ${currentGrade} · ${topic.name}`;
  gradeDescription.textContent = `${topic.description} Có ${questionCount.toLocaleString('vi-VN')} câu riêng biệt trong chủ đề này.`;
  riddleCount.textContent = searchTerm
    ? `${currentQuestions.length.toLocaleString('vi-VN')} câu phù hợp`
    : `${questionCount.toLocaleString('vi-VN')} câu`;
  riddleRange.textContent = currentQuestions.length
    ? searchTerm
      ? `Tìm thấy ${currentQuestions.length.toLocaleString('vi-VN')} câu · Đang xem ${start + 1}–${end}`
      : `Đang xem câu ${start + 1}–${end} trong ${questionCount.toLocaleString('vi-VN')}`
    : 'Không tìm thấy câu hỏi phù hợp. Hãy thử từ khóa khác.';
  riddlePage.textContent = totalPages ? `Trang ${currentPage + 1}/${totalPages}` : 'Không có kết quả';
  previousButton.disabled = currentPage === 0 || totalPages === 0;
  nextButton.disabled = currentPage >= totalPages - 1;
  riddleList.replaceChildren();

  if (!visibleQuestions.length) {
    const emptyMessage = document.createElement('p');
    emptyMessage.className = 'riddle-empty';
    emptyMessage.textContent = 'Chưa có câu hỏi nào khớp với từ khóa này.';
    riddleList.append(emptyMessage);
    return;
  }

  visibleQuestions.forEach((item, index) => {
    const card = document.createElement('article');
    card.className = 'riddle-card';

    const title = document.createElement('h3');
    title.textContent = `${start + index + 1}. ${item.question}`;

    const toggle = document.createElement('button');
    const answerId = `riddle-answer-${start + index + 1}`;
    toggle.className = 'riddle-toggle';
    toggle.type = 'button';
    toggle.textContent = 'Xem đáp án';
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-controls', answerId);

    const answerText = document.createElement('p');
    answerText.className = 'riddle-answer';
    answerText.id = answerId;
    answerText.hidden = true;
    answerText.textContent = `Đáp án: ${item.answer}. ${item.explanation}`;

    toggle.addEventListener('click', () => {
      answerText.hidden = !answerText.hidden;
      toggle.textContent = answerText.hidden ? 'Xem đáp án' : 'Ẩn đáp án';
      toggle.setAttribute('aria-expanded', String(!answerText.hidden));
    });

    card.append(title, toggle, answerText);
    riddleList.append(card);
  });
}

document.querySelector('.riddle-levels').addEventListener('click', event => {
  const button = event.target.closest('.riddle-level');
  if (!button) return;
  currentGrade = Number(button.dataset.grade);
  currentPage = 0;
  renderQuestions();
});

document.querySelector('#riddleTopics').addEventListener('click', event => {
  const button = event.target.closest('.riddle-topic');
  if (!button) return;
  currentTopic = button.dataset.topic;
  currentPage = 0;
  renderQuestions();
});

previousButton.addEventListener('click', () => {
  if (currentPage === 0) return;
  currentPage--;
  renderQuestions();
});

nextButton.addEventListener('click', () => {
  const lastPage = Math.ceil(currentQuestions.length / questionsPerPage) - 1;
  if (currentPage >= lastPage) return;
  currentPage++;
  renderQuestions();
});

searchInput.addEventListener('input', () => {
  currentPage = 0;
  renderQuestions();
});

renderQuestions();
