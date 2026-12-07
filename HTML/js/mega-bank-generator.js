(function () {
  const TARGET_ADDED_PER_TOPIC = 1000;

  function normKey(q) {
    return `${q.type || 'choice'}::${String(q.q || '').toLowerCase().replace(/\s+/g, ' ').trim()}::${String(q.answer ?? q.ok ?? (Array.isArray(q.a) ? q.a[q.ok] : '') ?? '').toLowerCase().trim()}`;
  }

  function makeChoices(correctVal, poolVals, count = 4) {
    const cleanCorrect = String(correctVal);
    const set = new Set([cleanCorrect]);
    const candidates = (poolVals || []).map(String).filter(v => v !== cleanCorrect);
    for (let i = candidates.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [candidates[i], candidates[j]] = [candidates[j], candidates[i]];
    }
    for (const v of candidates) {
      if (set.size >= count) break;
      set.add(v);
    }
    let guard = 0;
    while (set.size < count && guard < 50) {
      guard++;
      const num = Number(cleanCorrect);
      if (!Number.isNaN(num)) {
        const alt = String(Math.max(0, num + (guard % 2 === 0 ? guard : -guard)));
        set.add(alt);
      } else {
        set.add(`Đáp án ${guard}`);
      }
    }
    const arr = [...set];
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return { a: arr, ok: arr.indexOf(cleanCorrect) };
  }

  function genMathQuestion(topicKey, n) {
    if (topicKey === 'counting') {
      if (n % 3 === 0) {
        const x = (n % 95) + 1;
        return { type: 'fill', q: `Điền số liền sau của ${x}:`, answer: String(x + 1), ex: `Số liền sau của ${x} là ${x + 1}.` };
      }
      if (n % 3 === 1) {
        const x = (n % 94) + 2;
        return { type: 'truefalse', q: `Nhận định: Số liền trước của ${x} là ${x - 1}. Đúng hay Sai?`, answer: true, ex: `Số đứng trước ${x} là ${x - 1}.` };
      }
      const x = (n % 90) + 1;
      const ans = String(x + 1);
      const ch = makeChoices(ans, [String(x), String(x + 2), String(x + 3), String(Math.max(0, x - 1))]);
      return { q: `Đếm tiếp từ ${x}, số tiếp theo là số nào?`, ...ch, ex: `Sau ${x} là ${ans}.` };
    }

    if (topicKey === 'compare') {
      const a = (n * 7) % 101;
      const b = (n * 13 + 11) % 101;
      const sym = a < b ? '<' : a > b ? '>' : '=';
      if (n % 2 === 0) {
        return { type: 'compare', q: `Chọn dấu thích hợp: ${a} ... ${b}`, answer: sym, ex: `${a} ${sym} ${b}.` };
      }
      const ch = makeChoices(sym, ['<', '>', '=']);
      return { q: `So sánh hai số: ${a} và ${b}`, ...ch, ex: `${a} ${sym} ${b}.` };
    }

    if (topicKey === 'add10') {
      const a = n % 11;
      const b = Math.floor(n / 11) % (11 - a);
      const sum = a + b;
      if (n % 3 === 0) {
        return { type: 'fill', q: `Điền kết quả: ${a} + ${b} = ?`, answer: String(sum), ex: `${a} + ${b} = ${sum}.` };
      }
      if (n % 3 === 1) {
        const shown = n % 2 === 0 ? sum : sum + 1;
        return { type: 'truefalse', q: `${a} + ${b} = ${shown}. Đúng hay Sai?`, answer: shown === sum, ex: `Phép tính đúng: ${a} + ${b} = ${sum}.` };
      }
      const ch = makeChoices(String(sum), [String(sum + 1), String(Math.max(0, sum - 1)), String(sum + 2)]);
      return { q: `Tính nhẩm: ${a} + ${b} = ?`, ...ch, ex: `${a} + ${b} = ${sum}.` };
    }

    if (topicKey === 'sub10') {
      const a = (n % 10) + 1;
      const b = n % (a + 1);
      const res = a - b;
      if (n % 3 === 0) {
        return { type: 'fill', q: `Điền kết quả: ${a} - ${b} = ?`, answer: String(res), ex: `${a} - ${b} = ${res}.` };
      }
      if (n % 3 === 1) {
        const shown = n % 2 === 0 ? res : res + 1;
        return { type: 'truefalse', q: `${a} - ${b} = ${shown}. Đúng hay Sai?`, answer: shown === res, ex: `Phép tính đúng: ${a} - ${b} = ${res}.` };
      }
      const ch = makeChoices(String(res), [String(res + 1), String(Math.max(0, res - 1)), String(res + 2)]);
      return { q: `Tính nhẩm: ${a} - ${b} = ?`, ...ch, ex: `${a} - ${b} = ${res}.` };
    }

    if (topicKey === 'within20') {
      const isAdd = n % 2 === 0;
      if (isAdd) {
        const a = (n % 15) + 1;
        const b = (n % (20 - a)) + 1;
        const sum = a + b;
        const ch = makeChoices(String(sum), [String(sum + 1), String(Math.max(1, sum - 1)), String(sum + 2)]);
        return { q: `Tính: ${a} + ${b} = ?`, ...ch, ex: `${a} + ${b} = ${sum}.` };
      }
      const a = (n % 15) + 5;
      const b = (n % a) + 1;
      const diff = a - b;
      return { type: 'fill', q: `Điền số còn thiếu: ${a} - ${b} = ?`, answer: String(diff), ex: `${a} - ${b} = ${diff}.` };
    }

    if (topicKey === 'within100') {
      const tens = ((n % 8) + 1) * 10;
      const ones = (n % 9) + 1;
      const num = tens + ones;
      if (n % 2 === 0) {
        const ch = makeChoices(`${tens / 10} chục ${ones} đơn vị`, [`${ones} chục ${tens / 10} đơn vị`, `${tens / 10} chục`, `${ones} chục`]);
        return { q: `Cấu tạo của số ${num} là?`, ...ch, ex: `${num} gồm ${tens / 10} chục và ${ones} đơn vị.` };
      }
      const add = (n % 8) + 1;
      return { type: 'fill', q: `Tính: ${num} - ${add} = ?`, answer: String(num - add), ex: `${num} - ${add} = ${num - add}.` };
    }

    if (topicKey === 'geometry') {
      const shapes = [
        { name: 'Hình vuông', sides: '4', item: 'Khung ảnh vuông' },
        { name: 'Hình tam giác', sides: '3', item: 'Cờ tam giác' },
        { name: 'Hình chữ nhật', sides: '4', item: 'Cánh cửa' },
        { name: 'Hình tròn', sides: '0', item: 'Đồng hồ tròn' }
      ];
      const s = shapes[n % shapes.length];
      if (n % 2 === 0) {
        const ch = makeChoices(s.sides, ['0', '2', '3', '4', '5']);
        return { q: `[Mẫu #${n}] ${s.name} có mấy cạnh?`, ...ch, ex: `${s.name} có ${s.sides} cạnh.` };
      }
      return { type: 'truefalse', q: `[Mẫu #${n}] Đồ vật "${s.item}" gợi liên tưởng tới ${s.name}. Đúng hay Sai?`, answer: true, ex: `${s.item} có dạng ${s.name}.` };
    }

    if (topicKey === 'measure') {
      const d1 = (n % 30) + 1;
      const d2 = (n % 20) + 1;
      if (n % 2 === 0) {
        const ch = makeChoices(`${d1 + d2} cm`, [`${d1 + d2 + 2} cm`, `${Math.abs(d1 - d2)} cm`, `${d1 + d2 + 1} cm`]);
        return { q: `[Mẫu #${n}] Đoạn thẳng dài ${d1} cm, thêm ${d2} cm. Tổng độ dài là?`, ...ch, ex: `${d1} + ${d2} = ${d1 + d2} cm.` };
      }
      const hour = (n % 12) + 1;
      return { type: 'fill', q: `[Mẫu #${n}] Kim phút chỉ 12, kim giờ chỉ ${hour}. Đồng hồ chỉ mấy giờ? (chỉ ghi số)`, answer: String(hour), ex: `Đồng hồ chỉ ${hour} giờ đúng.` };
    }

    // word & matching & các mục Toán khác
    const x = (n % 15) + 1;
    const y = (n % 10) + 1;
    if (n % 3 === 0) {
      return {
        type: 'match',
        q: `[Bộ đề #${n}] Nối phép tính với kết quả đúng`,
        pairs: [
          [`${x} + 1`, `${x + 1}`],
          [`${y} + 2`, `${y + 2}`],
          [`${x + 2} - 1`, `${x + 1}`],
          [`${y + 3} - 1`, `${y + 2}`]
        ],
        ex: 'Nối đúng từng phép tính với kết quả.'
      };
    }
    const ch = makeChoices(String(x + y), [String(x + y + 1), String(Math.max(1, x + y - 1)), String(x + y + 2)]);
    return { q: `[Bài toán #${n}] Lan có ${x} quyển vở, mua thêm ${y} quyển. Lan có tất cả?`, ...ch, ex: `${x} + ${y} = ${x + y} quyển vở.` };
  }

  function genVietnameseQuestion(topicKey, n) {
    const letters = [
      { ch: 'a', word: 'áo' }, { ch: 'ă', word: 'ăn' }, { ch: 'â', word: 'ấm' },
      { ch: 'b', word: 'bé' }, { ch: 'c', word: 'cá' }, { ch: 'd', word: 'dê' },
      { ch: 'đ', word: 'đèn' }, { ch: 'e', word: 'em' }, { ch: 'ê', word: 'ếch' },
      { ch: 'h', word: 'hoa' }, { ch: 'm', word: 'mẹ' }, { ch: 'n', word: 'na' }
    ];
    const item = letters[n % letters.length];

    if (topicKey === 'alphabet' || topicKey === 'spelling') {
      if (n % 3 === 0) {
        return { type: 'fill', q: `[Mẫu #${n}] Chữ cái đầu tiên của từ "${item.word}" là chữ gì?`, answer: item.ch, ex: `"${item.word}" bắt đầu bằng chữ "${item.ch}".` };
      }
      if (n % 3 === 1) {
        const wrongCh = letters[(n + 3) % letters.length].ch;
        return { type: 'truefalse', q: `[Mẫu #${n}] Từ "${item.word}" bắt đầu bằng chữ "${wrongCh}". Đúng hay Sai?`, answer: wrongCh === item.ch, ex: `"${item.word}" bắt đầu bằng "${item.ch}".` };
      }
      const ch = makeChoices(item.ch, letters.map(x => x.ch));
      return { q: `[Mẫu #${n}] Từ "${item.word}" bắt đầu bằng chữ cái nào?`, ...ch, ex: `"${item.word}" bắt đầu bằng "${item.ch}".` };
    }

    if (topicKey === 'sentenceOrder') {
      const sents = [
        ['Bé', 'đọc', 'sách', 'vui'],
        ['Mẹ', 'yêu', 'bé', 'nhiều'],
        [' Chim', 'non', 'hót', 'vang'].map(s => s.trim()),
        ['Bố', 'dắt', 'bé', 'đi', 'chơi']
      ];
      const words = sents[n % sents.length];
      return { type: 'order', q: `[Mẫu #${n}] Sắp xếp các từ thành câu đúng`, words, answer: words.join(' '), ex: `Câu đúng: ${words.join(' ')}.` };
    }

    if (topicKey === 'matching') {
      const pairsList = [
        [['con mèo', '🐱'], ['con chó', '🐶'], ['ngôi sao', '⭐'], ['bông hoa', '🌸']],
        [['mặt trời', '☀️'], ['quyển sách', '📘'], ['quả táo', '🍎'], ['cái bút', '✏️']]
      ];
      return { type: 'match', q: `[Mẫu #${n}] Nối từ với biểu tượng đúng`, pairs: pairsList[n % pairsList.length], ex: 'Nối các cặp từ và hình tương ứng.' };
    }

    const ch = makeChoices(item.word, letters.map(x => x.word));
    return { q: `[Chủ đề ${topicKey} #${n}] Từ nào có âm đầu là "${item.ch}"?`, ...ch, ex: `"${item.word}" có âm đầu "${item.ch}".` };
  }

  function genEnglishQuestion(topicKey, n) {
    const bankPairs = [
      { en: 'apple', vi: 'quả táo', emoji: '🍎' },
      { en: 'dog', vi: 'con chó', emoji: '🐶' },
      { en: 'cat', vi: 'con mèo', emoji: '🐱' },
      { en: 'blue', vi: 'màu xanh dương', emoji: '🔵' },
      { en: 'red', vi: 'màu đỏ', emoji: '🔴' },
      { en: 'book', vi: 'quyển sách', emoji: '📘' },
      { en: 'pencil', vi: 'bút chì', emoji: '✏️' },
      { en: 'mother', vi: 'mẹ', emoji: '👩' },
      { en: 'father', vi: 'bố', emoji: '👨' },
      { en: 'bird', vi: 'con chim', emoji: '🐦' }
    ];
    const p = bankPairs[n % bankPairs.length];

    if (topicKey === 'listening') {
      const ch = makeChoices(p.en, bankPairs.map(x => x.en));
      return { type: 'listen', q: `[Listen #${n}] Listen and choose the word`, speak: p.en, ...ch, ex: `The word is "${p.en}" (${p.vi}).` };
    }
    if (topicKey === 'wordScramble') {
      return {
        type: 'order',
        q: `[Scramble #${n}] Arrange the letters to spell "${p.vi}"`,
        words: p.en.split(''),
        answer: p.en,
        visual: p.emoji,
        visualLabel: p.vi,
        letterMode: true,
        ex: `"${p.en}" means ${p.vi}.`
      };
    }
    if (topicKey === 'matching') {
      const slice = bankPairs.slice(0, 4);
      return {
        type: 'match',
        q: `[Match #${n}] Match English words with Vietnamese meanings`,
        pairs: slice.map(x => [x.en, x.vi]),
        ex: 'Match each English word to its meaning.'
      };
    }
    if (topicKey === 'missingLetters' || topicKey === 'colorMissingLetters') {
      const missingChar = p.en[1];
      const masked = `${p.en[0]}_${p.en.slice(2)}`;
      return {
        type: 'fill',
        q: `[Fill #${n}] Missing letter in "${masked}" (${p.vi})?`,
        answer: missingChar,
        displayAnswer: p.en,
        visual: p.emoji,
        visualLabel: p.vi,
        ex: `${p.en} = ${p.vi}.`
      };
    }

    const ch = makeChoices(p.vi, bankPairs.map(x => x.vi));
    return { q: `[English #${n}] "${p.en}" means...`, ...ch, ex: `"${p.en}" means ${p.vi}.` };
  }

  function genIqQuestion(topicKey, n) {
    const start = (n % 20) + 1;
    const step = (n % 5) + 1;
    if (topicKey === 'pattern') {
      const seq = [start, start + step, start + step * 2, start + step * 3];
      const nextVal = start + step * 4;
      if (n % 2 === 0) {
        return { type: 'fill', q: `[Quy luật #${n}] Số tiếp theo của dãy: ${seq.join(', ')}, ...`, answer: String(nextVal), ex: `Mỗi số tăng thêm ${step}, số tiếp theo là ${nextVal}.` };
      }
      const ch = makeChoices(String(nextVal), [String(nextVal + step), String(nextVal - step), String(nextVal + 1)]);
      return { q: `[Quy luật #${n}] Tiếp theo dãy: ${seq.join(', ')}, ...`, ...ch, ex: `Mỗi bước tăng ${step}, đáp án là ${nextVal}.` };
    }
    if (topicKey === 'logic') {
      const x = (n % 8) + 2;
      return { type: 'truefalse', q: `[Logic #${n}] Có ${x} quả táo, bớt đi 1 quả thì còn ${x - 1} quả. Đúng hay Sai?`, answer: true, ex: `${x} - 1 = ${x - 1}.` };
    }
    if (topicKey === 'matching') {
      return {
        type: 'match',
        q: `[Logic nối #${n}] Nối cặp tương ứng`,
        pairs: [
          ['Mèo', 'Kêu meo meo'],
          ['Chó', 'Sủa gâu gâu'],
          ['Bút chì', 'Dùng để viết'],
          ['Thước kẻ', 'Dùng để đo']
        ],
        ex: 'Nối đúng đặc điểm hoặc công dụng.'
      };
    }
    const ch = makeChoices('Quả cam', ['Quả cam', 'Cái ghế', 'Quyển vở', 'Đôi dép']);
    return { q: `[IQ #${n}] Từ nào khác nhóm với "Cái bàn, Chiếc ghế, Tủ sách"?`, ...ch, ex: 'Quả cam là trái cây, khác nhóm đồ nội thất.' };
  }

  function dtdChoice(q, answer, distractors, ex) {
    return { q, ...makeChoices(String(answer), distractors.map(String)), ex };
  }

  function dtdQuantityChoices(answer, unit) {
    const values = new Set([answer]);
    for (const offset of [-1, 1, -2, 2, -3, 3]) {
      const value = answer + offset;
      if (value >= 0 && value <= 20) values.add(value);
      if (values.size === 4) break;
    }
    return [...values].map(value => `${value} ${unit}`);
  }

  function genDoanThiDiemQuestion(topicKey, n) {
    const prefix = '[Đoàn Thị Điểm - Luyện tập]';
    const mode = (n - 1) % 5;

    if (topicKey === 'dtd_can_bang_tach_so') {
      if (mode === 0) {
        const a = (n * 5) % 6 + 1;
        const b = (n * 7) % 6 + 1;
        const sum = a + b;
        const left = (n * 3) % (sum + 1);
        const answer = sum - left;
        return dtdChoice(
          `${prefix} Điền số còn thiếu: ${left} + ? = ${a} + ${b}`,
          answer,
          [answer + 1, Math.max(0, answer - 1), answer + 2],
          `${a} + ${b} = ${sum}; ${left} + ${answer} = ${sum}.`
        );
      }
      if (mode === 1) {
        const left = (n * 2) % 5;
        const missing = (n * 3) % 6;
        const right = left + missing;
        return dtdChoice(
          `${prefix} Tìm số thích hợp: ? + ${left} = ${right}`,
          missing,
          [missing + 1, Math.max(0, missing - 1), missing + 2],
          `${right} - ${left} = ${missing}, vậy số cần điền là ${missing}.`
        );
      }
      if (mode === 2) {
        const start = 5 + ((n * 3) % 6);
        const takeAway = (n * 5) % (start + 1);
        const result = start - takeAway;
        return dtdChoice(
          `${prefix} Điền số còn thiếu: ${start} - ? = ${result}`,
          takeAway,
          [takeAway + 1, Math.max(0, takeAway - 1), takeAway + 2],
          `${start} - ${takeAway} = ${result}.`
        );
      }
      if (mode === 3) {
        const a = (n * 2) % 5 + 1;
        const b = (n * 3) % 5 + 1;
        const sum = a + b;
        const firstPart = (n * 7) % (sum + 1);
        const answer = sum - firstPart;
        return dtdChoice(
          `${prefix} Cân bằng hai phép tính: ${a} + ${b} = ${firstPart} + ?`,
          answer,
          [answer + 1, Math.max(0, answer - 1), answer + 2],
          `${a} + ${b} = ${sum}; ${sum} - ${firstPart} = ${answer}.`
        );
      }
      const total = 6 + ((n * 3) % 5);
      const part = (n * 7) % (total - 1) + 1;
      const otherPart = total - part;
      const answer = `${part} và ${otherPart}`;
      const wrong = [`${part - 1} và ${otherPart + 1}`, `${part + 1} và ${otherPart - 1}`, `${total} và 0`];
      return dtdChoice(
        `${prefix} Tách ${total} thành hai phần. Chọn cách tách đúng:`,
        answer,
        wrong,
        `${part} + ${otherPart} = ${total}, nên có thể tách ${total} thành ${part} và ${otherPart}.`
      );
    }

    if (topicKey === 'dtd_day_so_so_sanh') {
      if (mode === 0 || mode === 1) {
        const step = (n % 3) + 1;
        const start = n % 7;
        const seq = mode === 0
          ? [start, start + step, start + step * 2, start + step * 3]
          : [start, start + step, '?', start + step * 3, start + step * 4];
        const answer = start + step * (mode === 0 ? 4 : 2);
        return dtdChoice(
          `${prefix} ${mode === 0 ? 'Điền số tiếp theo' : 'Tìm số còn thiếu'} trong dãy: ${seq.join('; ')}`,
          answer,
          [answer + 1, Math.max(0, answer - 1), answer + step],
          `Mỗi số tăng thêm ${step}; số cần điền là ${answer}.`
        );
      }
      if (mode === 2) {
        const a = (n * 3) % 10;
        const b = (n * 7 + 1) % 10;
        const c = (n * 5) % 10;
        const d = (n * 2 + 3) % 10;
        const left = a + b;
        const right = c + d;
        const answer = left < right ? '<' : left > right ? '>' : '=';
        return dtdChoice(
          `${prefix} Điền dấu thích hợp: ${a} + ${b} ... ${c} + ${d}`,
          answer,
          ['<', '>', '='],
          `${a} + ${b} = ${left} và ${c} + ${d} = ${right}; vì vậy điền dấu ${answer}.`
        );
      }
      if (mode === 3) {
        const start = n % 4;
        const step = (n % 2) + 1;
        const values = [start, start + step, start + step * 2, start + step * 3];
        const sorted = [...values].sort((a, b) => a - b);
        const answer = sorted.join('; ');
        const swapped = [...sorted];
        [swapped[0], swapped[1]] = [swapped[1], swapped[0]];
        const rotated = [...sorted.slice(1), sorted[0]];
        return dtdChoice(
          `${prefix} Sắp xếp từ bé đến lớn: ${values.join('; ')}`,
          answer,
          [sorted.reverse().join('; '), swapped.join('; '), rotated.join('; ')],
          `Thứ tự từ bé đến lớn là ${answer}.`
        );
      }
      const lower = (n % 5) + 2;
      const answer = lower + 1;
      return dtdChoice(
        `${prefix} Chọn số lớn hơn ${lower} nhưng bé hơn ${lower + 4}:`,
        answer,
        [lower - 1, lower, lower + 4],
        `${lower} < ${answer} < ${lower + 4}, nên ${answer} thỏa mãn.`
      );
    }

    if (topicKey === 'dtd_so_do_hinh_vitri') {
      const geometryMode = (n - 1) % 7;
      if (geometryMode === 0) {
        const names = ['An', 'Bình', 'Chi', 'Dũng', 'Hà', 'Lan'];
        const index = (n % 4) + 1;
        const answer = names[index + 1];
        return dtdChoice(
          `${prefix} Xếp hàng từ trái sang phải: ${names.join(', ')}. Bạn nào đứng ngay bên phải ${names[index]}?`,
          answer,
          names.filter((_, i) => i !== index + 1).slice(0, 3),
          `Bạn đứng ngay bên phải ${names[index]} là ${answer}.`
        );
      }
      if (geometryMode === 1) {
        const base = [(n * 2) % 4, (n * 3) % 4, (n * 5) % 4, (n * 7) % 4];
        const row2 = [base[0] + base[1], base[1] + base[2], base[2] + base[3]];
        const row3 = [row2[0] + row2[1], row2[1] + row2[2]];
        const answer = row3[0] + row3[1];
        return dtdChoice(
          `${prefix} Tháp số có hàng đáy ${base.join('; ')}. Mỗi ô phía trên bằng tổng hai ô ngay dưới. Số ở đỉnh là bao nhiêu?`,
          answer,
          [answer + 1, Math.max(0, answer - 1), answer + 2],
          `Các hàng tiếp theo là ${row2.join('; ')} rồi ${row3.join('; ')}; đỉnh tháp là ${answer}.`
        );
      }
      if (geometryMode === 2) {
        const shapes = ['hình tròn', 'hình vuông', 'hình tam giác'];
        const start = n % shapes.length;
        const sequence = Array.from({ length: 5 }, (_, i) => shapes[(start + i) % shapes.length]);
        const answer = shapes[(start + sequence.length) % shapes.length];
        return dtdChoice(
          `${prefix} Dãy hình lặp lại: ${sequence.join(', ')}, ... Hình tiếp theo là gì?`,
          answer,
          shapes.filter(shape => shape !== answer).concat('hình chữ nhật'),
          `Dãy lặp theo thứ tự hình tròn, hình vuông, hình tam giác; tiếp theo là ${answer}.`
        );
      }
      if (geometryMode === 3) {
        const house = (n % 4) + 2;
        const answer = house * 2 - 1;
        return dtdChoice(
          `${prefix} Các ngôi nhà được đánh số lẻ liên tiếp: 1; 3; 5; 7; ... Số nhà thứ ${house} là số nào?`,
          answer,
          [answer - 2, answer + 1, answer + 2],
          `Mỗi số nhà tăng thêm 2; số nhà thứ ${house} mang số ${answer}.`
        );
      }
      if (geometryMode === 4) {
        const rows = n % 2 === 0 ? 2 : 3;
        const columns = 4;
        const pieces = rows * columns / 2;
        return dtdChoice(
          `${prefix} Tấm bìa có ${rows} hàng, mỗi hàng 4 ô vuông. Cắt thành các miếng, mỗi miếng gồm 2 ô liền nhau. Cắt được bao nhiêu miếng?`,
          `${pieces} miếng`,
          [`${pieces - 1} miếng`, `${pieces + 1} miếng`, `${rows * columns} miếng`],
          `Có ${rows} × 4 = ${rows * columns} ô; chia thành miếng 2 ô được ${rows * columns} : 2 = ${pieces} miếng.`
        );
      }
      if (geometryMode === 5) {
        const shapes = [
          { name: 'hình tam giác', sides: 3 },
          { name: 'hình vuông', sides: 4 },
          { name: 'hình chữ nhật', sides: 4 }
        ];
        const shape = shapes[n % shapes.length];
        return dtdChoice(
          `${prefix} ${shape.name} có bao nhiêu cạnh?`,
          shape.sides,
          [shape.sides - 1, shape.sides + 1, shape.sides + 2],
          `${shape.name} có ${shape.sides} cạnh.`
        );
      }
      const start = (n % 8) + 2;
      const addFirst = (n * 2) % 5 + 1;
      const beforeSubtract = start + addFirst;
      const subtract = (n * 3) % (beforeSubtract + 1);
      const addLast = (n * 5) % 4 + 1;
      const answer = beforeSubtract - subtract + addLast;
      return dtdChoice(
        `${prefix} Bắt đầu ở ${start}, đi theo các bước +${addFirst}, -${subtract}, +${addLast}. Kết thúc ở số nào?`,
        answer,
        [answer + 1, Math.max(0, answer - 1), answer + 2],
        `${start} + ${addFirst} = ${beforeSubtract}; ${beforeSubtract} - ${subtract} = ${beforeSubtract - subtract}; cộng ${addLast} được ${answer}.`
      );
    }

    if (topicKey === 'dtd_toan_loi_van') {
      const objects = ['quả cam', 'quyển vở', 'bông hoa', 'viên bi'];
      const object = objects[n % objects.length];
      if (mode === 0) {
        const first = (n * 3) % 9 + 1;
        const second = (n * 5) % (20 - first) + 1;
        const answer = first + second;
        return dtdChoice(
          `${prefix} Bé có ${first} ${object}, được cho thêm ${second} ${object}. Bé có tất cả bao nhiêu ${object}?`,
          `${answer} ${object}`,
          dtdQuantityChoices(answer, object),
          `Được cho thêm nên ta cộng: ${first} + ${second} = ${answer} ${object}.`
        );
      }
      if (mode === 1) {
        const first = 8 + ((n * 3) % 13);
        const second = (n * 5) % first + 1;
        const answer = first - second;
        return dtdChoice(
          `${prefix} Có ${first} ${object}, đã dùng ${second} ${object}. Còn lại bao nhiêu ${object}?`,
          `${answer} ${object}`,
          dtdQuantityChoices(answer, object),
          `Đã dùng đi nên ta trừ: ${first} - ${second} = ${answer} ${object}.`
        );
      }
      if (mode === 2) {
        const first = (n * 2) % 8 + 1;
        const second = (n * 3) % 8 + 1;
        const total = first + second;
        return dtdChoice(
          `${prefix} Rổ thứ nhất có ${first} ${object}, rổ thứ hai có ${second} ${object}. Cả hai rổ có bao nhiêu ${object}?`,
          `${total} ${object}`,
          dtdQuantityChoices(total, object),
          `Gộp hai nhóm lại: ${first} + ${second} = ${total} ${object}.`
        );
      }
      const given = (n % 7) + 1;
      const remaining = (n * 3) % 8 + 1;
      const answer = given + remaining;
      return dtdChoice(
        `${prefix} Bé tặng bạn ${given} ${object}, sau đó còn ${remaining} ${object}. Lúc đầu bé có bao nhiêu ${object}?`,
        `${answer} ${object}`,
        dtdQuantityChoices(answer, object),
        `Lúc đầu có số đồ vật đã tặng cộng với số còn lại: ${given} + ${remaining} = ${answer} ${object}.`
      );
    }

    return null;
  }

  document.addEventListener('DOMContentLoaded', () => {
    const bank = window.SUBJECT_BANK;
    const subj = document.body.dataset.subject || 'vi';
    if (!bank || typeof bank !== 'object') return;

    const seen = new Set();
    Object.values(bank).forEach(t => {
      (t.questions || []).forEach(q => seen.add(normKey(q)));
    });

    Object.entries(bank).forEach(([key, topic]) => {
      if (!topic || !Array.isArray(topic.questions)) return;
      let added = 0;
      const targetAdded = key.indexOf('dtd_') === 0 ? 120 : TARGET_ADDED_PER_TOPIC;
      let counter = 1;
      while (added < targetAdded && counter < 25000) {
        let qObj = null;
        if (key.indexOf('dtd_') === 0) {
          qObj = genDoanThiDiemQuestion(key, counter);
        } else if (subj === 'math') qObj = genMathQuestion(key, counter);
        else if (subj === 'vietnamese' || subj === 'vi') qObj = genVietnameseQuestion(key, counter);
        else if (subj === 'english' || subj === 'en') qObj = genEnglishQuestion(key, counter);
        else qObj = genIqQuestion(key, counter);

        counter++;
        if (!qObj) continue;
        const k = normKey(qObj);
        if (!seen.has(k)) {
          seen.add(k);
          topic.questions.push(qObj);
          added++;
        }
      }
    });

    if (!bank.examMix) {
      const sampleFromTopics = Object.entries(bank)
        .filter(([k]) => k.indexOf('dtd_') !== 0)
        .flatMap(([, t]) => (t.questions || []).slice(0, 250));
      bank.examMix = {
        name: 'Đề kiểm tra tổng hợp',
        icon: '📝',
        desc: 'Đề thi trộn đa dạng dạng bài để bé làm quen kiểm tra.',
        questions: sampleFromTopics.slice(0, 1000)
      };
    }
  });
})();