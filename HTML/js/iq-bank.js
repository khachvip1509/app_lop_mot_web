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
  }
};