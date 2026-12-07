/** Registers the fixed Đoàn Thị Điểm math question topics. */
(function () {
  window.MATH_TOPICS = window.MATH_TOPICS || {};

  const DTD_TOPICS = {
    dtd_can_bang_tach_so: {
      name: "[Đoàn Thị Điểm] Cân bằng phép tính & Tách số",
      icon: "🏫",
      color: "#0f766e",
      school: "doanthidiem",
      badge: "Đoàn Thị Điểm",
      desc: "Cân bằng hai vế, tìm số còn thiếu, tách-gộp số và kiểm tra phép tính.",
      questions: [
        {
          q: "[Đoàn Thị Điểm - Tuần 12] Điền số thích hợp: 3 + ... = 2 + 3",
          a: ["1", "2", "3", "4"],
          ok: 1,
          ex: "Vế phải 2 + 3 = 5; vế trái 3 + 2 = 5. Số cần điền là 2."
        },
        {
          q: "[Đoàn Thị Điểm - Tuần 12] Điền số thích hợp: 9 - 2 = 7 + ...",
          a: ["0", "1", "2", "3"],
          ok: 0,
          ex: "9 - 2 = 7, mà 7 + 0 = 7 nên số cần điền là 0."
        },
        {
          q: "[Đoàn Thị Điểm - Tuần 12] Điền số thích hợp: ... + 6 = 5 + 4",
          a: ["2", "3", "4", "5"],
          ok: 1,
          ex: "5 + 4 = 9; 3 + 6 = 9 nên số cần điền là 3."
        },
        {
          q: "[Đoàn Thị Điểm - Tuần 12] Viết 1 phép tính trừ có kết quả bằng số bé nhất có 1 chữ số:",
          a: ["8 - 8 = 0", "9 - 1 = 8", "7 - 2 = 5", "6 - 5 = 2"],
          ok: 0,
          ex: "Số bé nhất có 1 chữ số là 0; phép trừ 8 - 8 = 0 có kết quả bằng 0."
        },
        {
          q: "[Đoàn Thị Điểm - Tuần 13] Điền dấu '+' hoặc '-' thích hợp: 3 [ ? ] 3 = 2 [ ? ] 4",
          a: ["+ và +", "- và +", "+ và -", "- và -"],
          ok: 0,
          ex: "3 + 3 = 6 và 2 + 4 = 6, cả hai đều điền dấu '+'."
        },
        {
          q: "[Đoàn Thị Điểm - Tuần 13] Cho □ = 1, ○ = 2, △ = 3, ☆ = 4. Tính: △ + ○ - ○ = ?",
          a: ["3", "5", "1", "6"],
          ok: 0,
          ex: "△ + ○ - ○ = 3 + 2 - 2 = 3."
        },
        {
          q: "[Đoàn Thị Điểm - Tuần 13] Cho □ = 1, ○ = 2, △ = 3, ☆ = 4. Tính: □ + △ + ☆ = ?",
          a: ["7", "8", "9", "6"],
          ok: 1,
          ex: "1 + 3 + 4 = 8."
        },
        {
          q: "[Đoàn Thị Điểm - Tuần 13] Đường đi của ong qua các ô có kết quả là số lớn nhất có 1 chữ số (số 9). Phép tính nào KHÔNG có kết quả bằng 9?",
          a: ["5 + 4", "0 + 9", "7 + 2", "7 - 2"],
          ok: 3,
          ex: "5+4=9, 0+9=9, 7+2=9; riêng 7 - 2 = 5 không bằng 9."
        },
        {
          q: "[Đoàn Thị Điểm - Tuần 18] Quan sát sơ đồ tách số (2 gồm 1 và 1; 4 gồm 2 và 2; 6 gồm 3 và 3). Số 10 tách thành hai ô nào?",
          a: ["4 và 6", "5 và 5", "3 và 7", "8 và 2"],
          ok: 1,
          ex: "Mỗi số chẵn được tách thành hai phần bằng nhau: 10 gồm 5 và 5."
        }
      ]
    },

    dtd_so_do_hinh_vitri: {
      name: "[Đoàn Thị Điểm] Sơ đồ nối, Vị trí & Cắt hình",
      icon: "📐",
      color: "#1d4ed8",
      school: "doanthidiem",
      badge: "Đoàn Thị Điểm",
      desc: "Tháp số, đường đi, quy luật hình, vị trí trong hàng và bài toán cắt hình.",
      questions: [
        {
          q: "[Đoàn Thị Điểm - Tuần 12] Trong các số 4; 6; 3; 5; 8, số nào thỏa mãn: 7 - 3 < [ ? ] < 4 + 5?",
          a: ["3", "4", "6", "9"],
          ok: 2,
          ex: "7 - 3 = 4 và 4 + 5 = 9. Trong các số đã cho, 6 nằm giữa 4 và 9 (4 < 6 < 9)."
        },
        {
          q: "[Đoàn Thị Điểm - Tuần 14] Tháp số: tầng đáy có 3, 0, 2, 1 (cộng hai số liền kề ra số phía trên). Số trên đỉnh tháp là:",
          a: ["8", "9", "10", "7"],
          ok: 2,
          ex: "Tầng 2: 3; 2; 3. Tầng 3: 5; 5. Đỉnh tháp: 5 + 5 = 10."
        },
        {
          q: "[Đoàn Thị Điểm - Trang 19] Đoàn tàu có các toa 1, 2, 3, 4, 5. Nhận định nào đúng?",
          a: [
            "Trước toa 2 là toa 3",
            "Sau toa 4 là toa 5",
            "Giữa toa 2 và toa 4 là toa 4",
            "Sau toa 3 là toa 2"
          ],
          ok: 1,
          ex: "Thứ tự các toa là 1, 2, 3, 4, 5 nên sau toa 4 là toa 5."
        },
        {
          q: "[Đoàn Thị Điểm - Trang 19] Xếp hàng từ trái sang phải: Việt, Hoa, Rô-bốt, Lan, Sơn. Rô-bốt đứng ở giữa hai bạn nào?",
          a: ["Việt và Hoa", "Hoa và Lan", "Lan và Sơn", "Việt và Sơn"],
          ok: 1,
          ex: "Bên trái Rô-bốt là Hoa, bên phải Rô-bốt là Lan."
        },
        {
          q: "[Đoàn Thị Điểm - Tuần 17] Từ trái sang phải có 5 ngôi nhà mang số 1, 3, 5, 7, 9. Ngôi nhà thứ tư mang số mấy?",
          a: ["1", "3", "7", "9"],
          ok: 2,
          ex: "Nhà 1: số 1; Nhà 2: số 3; Nhà 3: số 5; Nhà 4: số 7."
        },
        {
          q: "[Đoàn Thị Điểm - Tuần 18] Tấm bìa vuông 4x4 (16 ô vuông) cắt thành các miếng gồm 2 ô vuông ghép liền nhau. Cắt được nhiều nhất mấy miếng?",
          a: ["4 miếng", "6 miếng", "8 miếng", "16 miếng"],
          ok: 2,
          ex: "16 : 2 = 8 miếng bìa nhỏ."
        },
        {
          q: "[Đoàn Thị Điểm - Trang 16] Dãy hình lặp lại: Vuông, Tam giác, Tròn, Vuông, Tam giác, Tròn... Sau hình Tròn là hình gì?",
          a: ["Hình vuông", "Hình tam giác", "Hình tròn", "Hình chữ nhật"],
          ok: 0,
          ex: "Chu kỳ lặp là: Vuông → Tam giác → Tròn, nên tiếp theo là Hình vuông."
        }
      ]
    },

    dtd_day_so_so_sanh: {
      name: "[Đoàn Thị Điểm] Dãy số & So sánh",
      icon: "🔎",
      color: "#7c3aed",
      school: "doanthidiem",
      badge: "Đoàn Thị Điểm",
      desc: "Tìm số còn thiếu, nhận biết quy luật và so sánh hai số hoặc hai phép tính.",
      questions: [
        {
          q: "[Đoàn Thị Điểm] Điền số tiếp theo: 2; 4; 6; 8; ...",
          a: ["9", "10", "11", "12"],
          ok: 1,
          ex: "Mỗi số tăng thêm 2; sau 8 là 10."
        },
        {
          q: "[Đoàn Thị Điểm] Số còn thiếu trong dãy 1; 3; ...; 7; 9 là:",
          a: ["4", "5", "6", "8"],
          ok: 1,
          ex: "Dãy số lẻ tăng thêm 2: 1; 3; 5; 7; 9."
        },
        {
          q: "[Đoàn Thị Điểm] Điền dấu thích hợp: 6 + 2 ... 10 - 2",
          a: ["<", ">", "=", "+"],
          ok: 2,
          ex: "6 + 2 = 8 và 10 - 2 = 8 nên điền dấu =."
        },
        {
          q: "[Đoàn Thị Điểm] Sắp xếp các số 7; 2; 9; 4 theo thứ tự từ bé đến lớn:",
          a: ["2; 4; 7; 9", "9; 7; 4; 2", "2; 7; 4; 9", "4; 2; 7; 9"],
          ok: 0,
          ex: "Từ bé đến lớn: 2; 4; 7; 9."
        }
      ]
    },

    dtd_toan_loi_van: {
      name: "[Đoàn Thị Điểm] Toán có lời văn",
      icon: "📖",
      color: "#ea580c",
      school: "doanthidiem",
      badge: "Đoàn Thị Điểm",
      desc: "Đọc tình huống, chọn phép tính phù hợp và tìm đáp số trong phạm vi 20.",
      questions: [
        {
          q: "[Đoàn Thị Điểm] Bình có 8 viên bi, được cho thêm 5 viên. Bình có tất cả bao nhiêu viên bi?",
          a: ["12 viên", "13 viên", "14 viên", "3 viên"],
          ok: 1,
          ex: "Thêm vào thì dùng phép cộng: 8 + 5 = 13 viên bi."
        },
        {
          q: "[Đoàn Thị Điểm] Trên cành có 14 con chim, 6 con bay đi. Còn lại bao nhiêu con chim?",
          a: ["7 con", "8 con", "9 con", "20 con"],
          ok: 1,
          ex: "Bớt đi thì dùng phép trừ: 14 - 6 = 8 con chim."
        },
        {
          q: "[Đoàn Thị Điểm] Có 9 bông hoa đỏ và 7 bông hoa vàng. Có tất cả bao nhiêu bông hoa?",
          a: ["2 bông", "15 bông", "16 bông", "17 bông"],
          ok: 2,
          ex: "Gộp hai nhóm hoa: 9 + 7 = 16 bông."
        },
        {
          q: "[Đoàn Thị Điểm] Mai có 12 nhãn vở, Mai tặng bạn 4 chiếc. Mai còn lại bao nhiêu nhãn vở?",
          a: ["7 chiếc", "8 chiếc", "9 chiếc", "16 chiếc"],
          ok: 1,
          ex: "Tặng đi là bớt đi: 12 - 4 = 8 chiếc."
        }
      ]
    }
  };

  Object.assign(window.MATH_TOPICS, DTD_TOPICS);
})();