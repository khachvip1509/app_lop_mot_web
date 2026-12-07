window.SUBJECT_BANK = {
  "pattern": {
    "name": "Quy luật",
    "icon": "🔁",
    "desc": "Dãy hình và dãy số đơn giản.",
    "questions": [
      { "q": "Tiếp theo: 🔴 🔵 🔴 🔵 ...", "a": ["🔴", "🔵", "▲", "●"], "ok": 0, "ex": "Dãy lặp theo mẫu." },
      { "q": "Tiếp theo: ▲ ● ▲ ● ...", "a": ["▲", "🔴", "🔵", "●"], "ok": 0, "ex": "Dãy lặp theo mẫu." },
      { "q": "Tiếp theo: 🍎 🍎 🍌 🍎 🍎 ...", "a": ["🍎", "🔴", "🔵", "▲"], "ok": 0, "ex": "Dãy lặp theo mẫu." },
      { "q": "Số tiếp theo: 1, 2, 3, 4, ...", "a": ["6", "7", "5", "4"], "ok": 2, "ex": "Mỗi lần thay đổi +1, nên số tiếp theo là 5." },
      { "q": "Số tiếp theo: 2, 4, 6, 8, ...", "a": ["10", "9", "12", "11"], "ok": 0, "ex": "Mỗi lần thay đổi +2, nên số tiếp theo là 10." },
      { "q": "Số tiếp theo: 5, 10, 15, 20, ...", "a": ["25", "27", "24", "26"], "ok": 0, "ex": "Mỗi lần thay đổi +5, nên số tiếp theo là 25." },
      { "q": "Số tiếp theo: 10, 20, 30, 40, ...", "a": ["51", "52", "49", "50"], "ok": 3, "ex": "Mỗi lần thay đổi +10, nên số tiếp theo là 50." },
      { "q": "Số tiếp theo: 3, 6, 9, 12, ...", "a": ["15", "16", "14", "17"], "ok": 0, "ex": "Mỗi lần thay đổi +3, nên số tiếp theo là 15." },
      { "q": "Số tiếp theo: 20, 18, 16, 14, ...", "a": ["11", "12", "13", "14"], "ok": 1, "ex": "Mỗi lần thay đổi -2, nên số tiếp theo là 12." },
      { "q": "Số tiếp theo: 10, 9, 8, 7, ...", "a": ["8", "6", "5", "7"], "ok": 1, "ex": "Mỗi lần thay đổi -1, nên số tiếp theo là 6." },
      { "q": "Số tiếp theo: 4, 6, 8, 10, ...", "a": ["14", "11", "12", "13"], "ok": 2, "ex": "Mỗi lần thay đổi +2, nên số tiếp theo là 12." }
    ]
  },
  "odd": {
    "name": "Tìm khác biệt",
    "icon": "🔍",
    "desc": "Quan sát và tìm phần tử khác nhóm.",
    "questions": [
      { "q": "Tìm hình khác biệt", "a": ["🐶", "🐶", "🐱", "🐶"], "ok": 2, "ex": "Mèo khác với ba chú chó." },
      { "q": "Tìm hình khác biệt", "a": ["🔺", "🔺", "🔵", "🔺"], "ok": 2, "ex": "Hình tròn khác tam giác." },
      { "q": "Tìm số khác nhóm", "a": ["2", "4", "7", "6"], "ok": 2, "ex": "7 là số lẻ." },
      { "q": "Tìm đồ vật khác nhóm", "a": ["🍎", "🍌", "🥕", "🍇"], "ok": 2, "ex": "Cà rốt là rau." },
      { "q": "Tìm từ khác nhóm", "a": ["mèo", "chó", "bút", "gà"], "ok": 2, "ex": "Bút không phải con vật." }
    ]
  },
  "classify": {
    "name": "Phân loại",
    "icon": "🧺",
    "desc": "Nhóm đồ vật theo đặc điểm chung.",
    "questions": [
      { "q": "Nhóm nào đều là trái cây?", "a": ["táo, cam, chuối", "cá, cam, mèo", "bút, vở, táo", "hoa, bàn, ghế"], "ok": 0, "ex": "Táo, cam, chuối là trái cây." },
      { "q": "Nhóm nào đều là hình có 4 cạnh?", "a": ["vuông, chữ nhật", "tròn, vuông", "tam giác, tròn", "tròn, chữ nhật"], "ok": 0, "ex": "Vuông và chữ nhật có 4 cạnh." },
      { "q": "Vật nào cùng nhóm với bút?", "a": ["vở", "mèo", "cá", "hoa"], "ok": 0, "ex": "Bút và vở là đồ dùng học tập." },
      { "q": "Con nào sống dưới nước?", "a": ["cá", "gà", "mèo", "chim"], "ok": 0, "ex": "Cá sống dưới nước." },
      { "q": "Vật nào dùng để ăn?", "a": ["thìa", "bút", "thước", "cặp"], "ok": 0, "ex": "Thìa dùng để ăn." }
    ]
  },
  "space": {
    "name": "Không gian",
    "icon": "🧭",
    "desc": "Trái, phải, trên, dưới và ở giữa.",
    "questions": [
      { "q": "Quả bóng ở dưới bàn. Bóng ở đâu?", "a": ["dưới bàn", "trên bàn", "bên trái", "bên phải"], "ok": 0, "ex": "Bóng ở dưới bàn." },
      { "q": "Mũi tên chỉ bên phải là?", "a": ["→", "↑", "↓", "←"], "ok": 0, "ex": "→ chỉ bên phải." },
      { "q": "Con chim ở trên cây. Cây ở đâu so với chim?", "a": ["phía dưới", "phía trên", "bên phải", "bên trái"], "ok": 0, "ex": "Cây ở phía dưới chim." },
      { "q": "Vật ở giữa A và C là? A - B - C", "a": ["B", "A", "C", "D"], "ok": 0, "ex": "B nằm giữa A và C." },
      { "q": "Mũi tên nào chỉ xuống?", "a": ["↓", "↑", "←", "→"], "ok": 0, "ex": "↓ chỉ xuống." }
    ]
  },
  "logic": {
    "name": "Suy luận logic",
    "icon": "💡",
    "desc": "Suy luận từ dữ kiện ngắn.",
    "questions": [
      { "q": "Lan cao hơn Mai. Ai thấp hơn?", "a": ["Mai", "Lan", "bằng nhau", "không biết"], "ok": 0, "ex": "Mai thấp hơn Lan." },
      { "q": "Có 3 hộp, lấy đi 1 hộp. Còn?", "a": ["2", "1", "3", "4"], "ok": 0, "ex": "3 bớt 1 còn 2." },
      { "q": "Mèo có 4 chân. Hai con mèo có?", "a": ["8", "4", "6", "10"], "ok": 0, "ex": "4 + 4 = 8." },
      { "q": "Hôm nay là thứ Hai. Ngày mai là?", "a": ["Thứ Ba", "Chủ nhật", "Thứ Tư", "Thứ Sáu"], "ok": 0, "ex": "Sau thứ Hai là thứ Ba." },
      { "q": "An đứng trước Bình. Ai đứng sau?", "a": ["Bình", "An", "cả hai", "không ai"], "ok": 0, "ex": "Bình đứng sau An." },
      { "q": "Một đôi tất có mấy chiếc?", "a": ["2", "1", "3", "4"], "ok": 0, "ex": "Một đôi có hai chiếc." }
    ]
  },
  "memory": {
    "name": "Ghi nhớ nhanh",
    "icon": "🧠",
    "desc": "Ghi nhớ chuỗi ngắn và trả lời.",
    "questions": [
      { "q": "Ghi nhớ: đỏ - xanh - vàng. Phần tử ở giữa?", "a": ["xanh", "đỏ", "vàng", "không có"], "ok": 0, "ex": "Phần tử ở giữa là xanh." },
      { "q": "Ghi nhớ: 3 - 7 - 5. Phần tử ở giữa?", "a": ["7", "3", "5", "không có"], "ok": 0, "ex": "Phần tử ở giữa là 7." },
      { "q": "Ghi nhớ: mèo - cá - chim. Phần tử ở giữa?", "a": ["cá", "mèo", "chim", "không có"], "ok": 0, "ex": "Phần tử ở giữa là cá." },
      { "q": "Ghi nhớ: A - B - C. Phần tử ở giữa?", "a": ["B", "A", "C", "không có"], "ok": 0, "ex": "Phần tử ở giữa là B." },
      { "q": "Ghi nhớ: 🍎 - 🍌 - 🍇. Phần tử ở giữa?", "a": ["🍌", "🍎", "🍇", "không có"], "ok": 0, "ex": "Phần tử ở giữa là 🍌." },
      { "q": "Ghi nhớ: 2 - 4 - 6. Phần tử ở giữa?", "a": ["4", "2", "6", "không có"], "ok": 0, "ex": "Phần tử ở giữa là 4." }
    ]
  },
  "matching": {
    "name": "Kéo nối logic",
    "icon": "🔗",
    "desc": "Nối các cặp có quan hệ logic.",
    "color": "#5f6de8",
    "questions": [
      { "type": "match", "q": "Nối con vật với nơi sống phù hợp", "pairs": [["Cá", "Dưới nước"], ["Chim", "Trên cây"], ["Gà", "Chuồng"], ["Ong", "Tổ ong"]], "ex": "Các con vật đã được nối với nơi sống phù hợp." },
      { "type": "match", "q": "Nối đồ vật với công dụng", "pairs": [["Bút", "Viết"], ["Kéo", "Cắt"], ["Thìa", "Xúc thức ăn"], ["Ô", "Che mưa"]], "ex": "Các đồ vật đã được nối với công dụng đúng." },
      { "type": "match", "q": "Nối số với số tiếp theo", "pairs": [["1", "2"], ["4", "5"], ["9", "10"], ["19", "20"]], "ex": "Mỗi số được nối với số liền sau." },
      { "type": "match", "q": "Nối vật với nhóm đúng", "pairs": [["Táo", "Trái cây"], ["Cà rốt", "Rau củ"], ["Mèo", "Con vật"], ["Bút chì", "Đồ dùng học tập"]], "ex": "Các vật đã được phân nhóm đúng." }
    ]
  },
  "counting": {
    "name": "Đếm và quan sát",
    "icon": "🔢",
    "desc": "Đếm hình, tìm số lượng và nhận ra nhóm có nhiều hoặc ít hơn.",
    "questions": [
      { "q": "Đếm số quả táo: 🍎 🍌 🍎 🍎", "a": ["2", "3", "4", "5"], "ok": 1, "ex": "Có 3 quả táo." },
      { "q": "Có bao nhiêu ngôi sao? ⭐ 🌙 ⭐ ⭐ 🌙", "a": ["2", "3", "4", "5"], "ok": 1, "ex": "Có 3 ngôi sao." },
      { "q": "Đếm số hình tròn: ● ▲ ● ■ ●", "a": ["2", "3", "4", "5"], "ok": 1, "ex": "Có 3 hình tròn." },
      { "q": "🐟 🐟 🐠 🐟 Có bao nhiêu con cá?", "a": ["2", "3", "4", "5"], "ok": 2, "ex": "Có 4 hình con cá: 🐟, 🐟, 🐠, 🐟." },
      { "q": "Nhóm nào có nhiều hình tròn hơn: ● ● hay ● ● ●?", "a": ["Nhóm thứ nhất", "Nhóm thứ hai", "Hai nhóm bằng nhau", "Không có hình tròn"], "ok": 1, "ex": "Nhóm thứ hai có 3 hình tròn, nhiều hơn 2 hình." },
      { "q": "Có mấy chiếc lá? 🍃 🍃 🍃 🍃 🍃", "a": ["3", "4", "5", "6"], "ok": 2, "ex": "Có 5 chiếc lá." },
      { "q": "🐞 🐞 🦋 🐞 Có bao nhiêu con bọ rùa?", "a": ["1", "2", "3", "4"], "ok": 2, "ex": "Có 3 con bọ rùa." },
      { "q": "Có 2 chiếc bút chì và 1 chiếc thước. Có tất cả mấy đồ vật?", "a": ["2", "3", "4", "1"], "ok": 1, "ex": "2 chiếc bút chì và 1 chiếc thước là 3 đồ vật." }
    ]
  },
  "sequence": {
    "name": "Trình tự sự việc",
    "icon": "🪜",
    "desc": "Sắp xếp hoạt động quen thuộc theo đúng thứ tự.",
    "questions": [
      { "type": "order", "q": "Sắp xếp việc buổi sáng theo thứ tự:", "words": ["Thức dậy", "Đánh răng", "Ăn sáng", "Đi học"], "answer": "Thức dậy Đánh răng Ăn sáng Đi học", "ex": "Bé thức dậy, đánh răng, ăn sáng rồi đi học." },
      { "type": "order", "q": "Sắp xếp các bước rửa tay:", "words": ["Làm ướt tay", "Xoa xà phòng", "Rửa sạch tay", "Lau khô tay"], "answer": "Làm ướt tay Xoa xà phòng Rửa sạch tay Lau khô tay", "ex": "Làm ướt tay, xoa xà phòng, rửa sạch rồi lau khô." },
      { "type": "order", "q": "Sắp xếp vòng đời đơn giản của cây:", "words": ["Hạt", "Nảy mầm", "Cây con", "Cây lớn"], "answer": "Hạt Nảy mầm Cây con Cây lớn", "ex": "Cây bắt đầu từ hạt, nảy mầm rồi lớn thành cây." },
      { "type": "order", "q": "Sắp xếp các bước chuẩn bị đi học:", "words": ["Mặc quần áo", "Mang giày", "Đeo cặp", "Đến trường"], "answer": "Mặc quần áo Mang giày Đeo cặp Đến trường", "ex": "Mặc quần áo, mang giày, đeo cặp rồi đến trường." },
      { "type": "order", "q": "Sắp xếp các giai đoạn của bướm:", "words": ["Trứng", "Sâu bướm", "Kén", "Bướm"], "answer": "Trứng Sâu bướm Kén Bướm", "ex": "Bướm phát triển từ trứng thành sâu, kén rồi thành bướm." },
      { "type": "order", "q": "Sắp xếp việc trước khi đi ngủ:", "words": ["Cất đồ chơi", "Đánh răng", "Mặc đồ ngủ", "Lên giường"], "answer": "Cất đồ chơi Đánh răng Mặc đồ ngủ Lên giường", "ex": "Cất đồ chơi, đánh răng, mặc đồ ngủ rồi lên giường." },
      { "type": "order", "q": "Sắp xếp cách trồng một hạt đậu:", "words": ["Cho đất vào chậu", "Đặt hạt vào đất", "Tưới nước", "Chờ hạt nảy mầm"], "answer": "Cho đất vào chậu Đặt hạt vào đất Tưới nước Chờ hạt nảy mầm", "ex": "Chuẩn bị đất, gieo hạt, tưới nước rồi chờ hạt nảy mầm." },
      { "type": "order", "q": "Sắp xếp các việc khi ăn cơm:", "words": ["Rửa tay", "Ngồi vào bàn", "Ăn cơm", "Dọn bát"], "answer": "Rửa tay Ngồi vào bàn Ăn cơm Dọn bát", "ex": "Rửa tay, ngồi vào bàn, ăn cơm rồi dọn bát." }
    ]
  },
  "analogy": {
    "name": "Liên hệ và tương ứng",
    "icon": "🧩",
    "desc": "Tìm mối liên hệ giữa con vật, đồ vật và công dụng.",
    "questions": [
      { "q": "Chim bay trên trời, cá bơi ở đâu?", "a": ["Dưới nước", "Trên cây", "Trong tủ", "Trên mái nhà"], "ok": 0, "ex": "Chim thường bay trên trời, cá sống và bơi dưới nước." },
      { "q": "Mắt dùng để nhìn, tai dùng để làm gì?", "a": ["Nghe", "Nếm", "Ngửi", "Cầm"], "ok": 0, "ex": "Tai giúp chúng ta nghe âm thanh." },
      { "q": "Giày được mang ở chân, mũ được đội ở đâu?", "a": ["Đầu", "Tay", "Vai", "Đầu gối"], "ok": 0, "ex": "Mũ được đội trên đầu." },
      { "q": "Bút dùng để viết, kéo dùng để làm gì?", "a": ["Cắt", "Uống", "Ngủ", "Đọc"], "ok": 0, "ex": "Kéo dùng để cắt." },
      { "q": "Ngày thường có mặt trời, ban đêm thường có gì trên trời?", "a": ["Mặt trăng", "Cầu vồng", "Đèn giao thông", "Cây xanh"], "ok": 0, "ex": "Ban đêm thường nhìn thấy mặt trăng và các ngôi sao." },
      { "q": "Con bò cho sữa, con gà thường đẻ gì?", "a": ["Trứng", "Lá", "Len", "Mật ong"], "ok": 0, "ex": "Gà mái đẻ trứng." },
      { "q": "Thước dùng để đo, đồng hồ dùng để xem gì?", "a": ["Giờ", "Màu sắc", "Mùi hương", "Độ dài"], "ok": 0, "ex": "Đồng hồ giúp xem giờ." },
      { "q": "Cá sống dưới nước, chim thường làm tổ ở đâu?", "a": ["Trên cây", "Dưới đất sâu", "Trong cốc", "Trong giày"], "ok": 0, "ex": "Nhiều loài chim làm tổ trên cây." }
    ]
  },
  "visual": {
    "name": "Hình ảnh và xoay hướng",
    "icon": "🔺",
    "desc": "Quan sát hình, tìm hình còn thiếu và nhận biết hướng xoay.",
    "questions": [
      { "q": "Mũi tên quay theo thứ tự: ↑ → ↓ ... Mũi tên tiếp theo là?", "a": ["←", "↑", "→", "↓"], "ok": 0, "ex": "Mũi tên quay lần lượt một phần tư vòng: lên, phải, xuống, trái." },
      { "q": "Hình nào còn thiếu: ▲ ■ ▲ ■ ...", "a": ["▲", "●", "■", "◆"], "ok": 0, "ex": "Dãy luân phiên tam giác, hình vuông; tiếp theo là tam giác." },
      { "q": "Một hình vuông có 4 góc. Nếu xoay hình vuông, hình đó vẫn là hình gì?", "a": ["Hình vuông", "Hình tròn", "Hình tam giác", "Hình chữ nhật dài"], "ok": 0, "ex": "Xoay hình vuông không làm thay đổi hình dạng của nó." },
      { "q": "Trong hình vuông 2 × 2, góc trên trái là 🔴, góc trên phải là 🔵. Hàng dưới lặp lại theo cột. Góc dưới trái là gì?", "a": ["🔴", "🔵", "🟡", "🟢"], "ok": 0, "ex": "Hàng dưới lặp theo cột nên góc dưới trái cũng là 🔴." },
      { "q": "Hai tam giác vuông cân giống nhau có thể ghép thành hình nào?", "a": ["Hình vuông", "Hình tròn", "Hình ngôi sao 5 cánh", "Hình oval"], "ok": 0, "ex": "Hai tam giác vuông cân giống nhau có thể ghép thành một hình vuông." },
      { "q": "Quan sát: ◀ ▶ ◀ ▶ ... Hình tiếp theo là?", "a": ["◀", "▶", "▲", "▼"], "ok": 0, "ex": "Hai hình luân phiên nhau; tiếp theo là ◀." },
      { "q": "Nếu lật gương hình mũi tên → theo chiều ngang, mũi tên sẽ chỉ về đâu?", "a": ["←", "→", "↑", "↓"], "ok": 0, "ex": "Lật gương theo chiều ngang làm mũi tên phải đổi thành mũi tên trái." },
      { "q": "Hình nào có thể lăn theo mọi hướng mà không bị vướng góc?", "a": ["Hình tròn", "Hình vuông", "Hình tam giác", "Hình chữ nhật"], "ok": 0, "ex": "Hình tròn không có góc nên có thể lăn dễ dàng." }
    ]
  },
  "attention": {
    "name": "Chú ý và tìm điểm khác",
    "icon": "👀",
    "desc": "Rèn khả năng quan sát kỹ chi tiết và ghi nhận điểm khác nhau.",
    "questions": [
      { "q": "Ký hiệu nào khác trong dãy: ★ ★ ☆ ★ ?", "a": ["Ký hiệu thứ ba", "Ký hiệu thứ nhất", "Ký hiệu thứ hai", "Ký hiệu thứ tư"], "ok": 0, "ex": "Ký hiệu thứ ba là ngôi sao rỗng, các hình còn lại là sao đặc." },
      { "q": "Dãy nào giống hệt mẫu: 🍎 ⭐ 🐟", "a": ["🍎 ⭐ 🐟", "🍎 🐟 ⭐", "⭐ 🍎 🐟", "🍎 ⭐ 🐱"], "ok": 0, "ex": "Chỉ dãy thứ nhất có đúng thứ tự và đúng hình như mẫu." },
      { "q": "Chữ nào xuất hiện hai lần: A B C A?", "a": ["A", "B", "C", "D"], "ok": 0, "ex": "Chữ A xuất hiện ở vị trí thứ nhất và thứ tư." },
      { "q": "Trong các số 2, 5, 2, 7, số nào lặp lại?", "a": ["2", "5", "7", "Không có số nào"], "ok": 0, "ex": "Số 2 xuất hiện hai lần." },
      { "q": "Tìm hình khác với ba hình còn lại: 🐶 🐶 🐱 🐶", "a": ["Hình thứ ba", "Hình thứ nhất", "Hình thứ hai", "Hình thứ tư"], "ok": 0, "ex": "Hình thứ ba là mèo, còn lại là chó." },
      { "q": "Từ nào có đủ các chữ cái trong mẫu 'BÚT'?", "a": ["BÚT", "BÚA", "BÚN", "BẠN"], "ok": 0, "ex": "Chỉ từ BÚT có đủ ba chữ cái B, Ú, T theo mẫu." },
      { "q": "Dãy số nào có số 8 ở vị trí thứ hai?", "a": ["3, 8, 1", "8, 3, 1", "3, 1, 8", "1, 3, 8"], "ok": 0, "ex": "Trong dãy thứ nhất, số 8 đứng ở vị trí thứ hai." },
      { "q": "Có bao nhiêu hình trái tim trong dãy: ♥ ★ ♥ ● ♥ ?", "a": ["2", "3", "4", "5"], "ok": 1, "ex": "Có 3 hình trái tim." }
    ]
  },
  "cause": {
    "name": "Nguyên nhân và kết quả",
    "icon": "🌦️",
    "desc": "Dự đoán kết quả từ những tình huống quen thuộc hằng ngày.",
    "questions": [
      { "type": "truefalse", "q": "Trời mưa, sân ngoài trời thường bị ướt. Đúng hay Sai?", "answer": true, "ex": "Nước mưa làm sân bị ướt." },
      { "type": "truefalse", "q": "Để viên đá ngoài nắng lâu, đá có thể tan thành nước. Đúng hay Sai?", "answer": true, "ex": "Nhiệt làm đá tan thành nước." },
      { "type": "truefalse", "q": "Cây không được tưới nước trong thời gian dài vẫn luôn xanh tốt. Đúng hay Sai?", "answer": false, "ex": "Cây cần nước để sống và phát triển." },
      { "type": "truefalse", "q": "Nếu bật đèn trong phòng tối, phòng sẽ sáng hơn. Đúng hay Sai?", "answer": true, "ex": "Ánh sáng từ đèn giúp phòng sáng hơn." },
      { "type": "truefalse", "q": "Nếu quên mang ô khi trời mưa, áo có thể bị ướt. Đúng hay Sai?", "answer": true, "ex": "Nước mưa có thể làm ướt áo." },
      { "type": "truefalse", "q": "Rửa tay bằng xà phòng giúp tay sạch hơn. Đúng hay Sai?", "answer": true, "ex": "Xà phòng và nước giúp rửa sạch bụi bẩn trên tay." },
      { "type": "truefalse", "q": "Để kem lạnh ngoài trời nóng lâu, kem sẽ cứng hơn. Đúng hay Sai?", "answer": false, "ex": "Kem sẽ mềm và tan chảy khi gặp nóng." },
      { "type": "truefalse", "q": "Khi trời lạnh, mặc áo ấm giúp cơ thể dễ chịu hơn. Đúng hay Sai?", "answer": true, "ex": "Áo ấm giúp giữ nhiệt cho cơ thể." }
    ]
  },
  "route": {
    "name": "Đường đi và định hướng",
    "icon": "🗺️",
    "desc": "Theo dấu mũi tên và tìm vị trí cuối cùng trên lưới.",
    "questions": [
      { "q": "Bắt đầu ở ô A. Đi → rồi ↓ trên lưới A B / C D. Đến ô nào?", "a": ["D", "B", "C", "A"], "ok": 0, "ex": "Từ A đi sang phải đến B, rồi đi xuống đến D." },
      { "q": "Bắt đầu ở ô A. Đi ↓ rồi → trên lưới A B / C D. Đến ô nào?", "a": ["D", "C", "B", "A"], "ok": 0, "ex": "Từ A đi xuống đến C, rồi sang phải đến D." },
      { "q": "Bé đứng ở giữa phòng, quay mặt về phía trước rồi quay sang trái. Bé nhìn về phía nào?", "a": ["Bên trái", "Bên phải", "Phía sau", "Phía trên"], "ok": 0, "ex": "Quay sang trái thì bé nhìn về bên trái." },
      { "q": "Mũi tên chỉ →. Nếu quay mũi tên một lần xuống dưới, mũi tên chỉ đâu?", "a": ["↓", "↑", "←", "→"], "ok": 0, "ex": "Quay từ phải xuống dưới thì mũi tên chỉ ↓." },
      { "q": "Trên lưới 3 × 3, An ở ô giữa. An đi lên một ô rồi sang phải một ô. An ở ô nào?", "a": ["Ô trên bên phải", "Ô trên bên trái", "Ô dưới bên phải", "Ô giữa"], "ok": 0, "ex": "Từ ô giữa đi lên, rồi sang phải đến ô trên bên phải." },
      { "q": "Bé đi 2 bước sang trái rồi 1 bước sang phải. Cuối cùng bé cách chỗ đầu mấy bước về bên nào?", "a": ["1 bước sang trái", "1 bước sang phải", "2 bước sang trái", "Đứng nguyên chỗ"], "ok": 0, "ex": "Đi trái 2 bước rồi phải 1 bước, còn cách chỗ đầu 1 bước bên trái." },
      { "q": "Trong hàng A - B - C - D, đi từ B sang phải 2 ô thì đến ô nào?", "a": ["D", "C", "A", "B"], "ok": 0, "ex": "Từ B sang C một ô, rồi đến D là hai ô." },
      { "q": "Mũi tên chỉ ↑. Quay mũi tên sang trái một lần thì chỉ đâu?", "a": ["←", "→", "↓", "↑"], "ok": 0, "ex": "Quay từ hướng lên sang trái thì mũi tên chỉ ←." }
    ]
  }
};