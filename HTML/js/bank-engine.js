/** Expands the existing math bank into deterministic practice variants. */
(function () {
  /** Hashes a string into a stable unsigned 32-bit seed. */
  function hash(s) {
    let h = 2166136261;
    for (let i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }

  /** Creates a repeatable pseudo-random number generator from a seed. */
  function rng(seed) {
    return () => ((seed = Math.imul(seed, 1664525) + 1013904223 >>> 0) / 4294967296);
  }

  /** Returns a shuffled copy of an array using the supplied random source. */
  function shuffled(a, r) {
    a = [...a];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(r() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  /** Builds a fresh arithmetic variant while preserving a valid answer index. */
  function numericVariant(q, r, index) {
    const m = q.q && q.q.match(/^\s*(\d+)\s*([+\-])\s*(\d+)\s*=\s*\?/);
    if (!m) return null;
    const op = m[2];
    const limit = /100/.test(q.topic || '') ? 100 : /20/.test(q.topic || '') ? 20 : 10;
    let a, b, c;
    if (op === '+') {
      a = Math.floor(r() * (limit + 1));
      b = Math.floor(r() * (limit - a + 1));
      c = a + b;
    } else {
      a = Math.floor(r() * (limit + 1));
      b = Math.floor(r() * (a + 1));
      c = a - b;
    }
    const vals = new Set([c]);
    while (vals.size < 4) {
      const v = Math.max(0, Math.min(limit, c + Math.floor(r() * 9) - 4));
      vals.add(v);
    }
    const arr = shuffled([...vals], r).map(String);
    return {
      ...q,
      q: `${a} ${op} ${b} = ?`,
      a: arr,
      ok: arr.indexOf(String(c)),
      ex: `${a} ${op} ${b} = ${c}.`,
      variant: index
    };
  }

  /** Clones and varies a bank question deterministically for one variant index. */
  function variant(base, i, key) {
    const r = rng(hash(key + '|' + i));
    const q = JSON.parse(JSON.stringify(base));
    const n = numericVariant(q, r, i);
    if (n) return n;
    if (q.a && Number.isInteger(q.ok)) {
      const correct = q.a[q.ok];
      const arr = shuffled(q.a, r);
      q.a = arr;
      q.ok = arr.indexOf(correct);
    }
    if (q.type === 'match' && q.pairs) q.pairs = shuffled(q.pairs, r);
    if (q.type === 'order' && q.words) q.words = shuffled(q.words, r);
    q.variant = i;
    q.bankCode = `${key.toUpperCase()}-${String(i + 1).padStart(3, '0')}`;
    return q;
  }

  /** Replaces each topic's questions with the configured expanded variants. */
  function expand(bank) {
    Object.entries(bank || {}).forEach(([key, t]) => {
      if (!Array.isArray(t.questions) || !t.questions.length) return;
      const base = t.questions.map(x => ({ ...x, topic: t.name }));
      const list = [];
      for (let i = 0; i < 500; i++) {
        list.push(variant(base[i % base.length], i, key));
      }
      t.questions = list;
    });
  }

  expand(window.MATH_TOPICS);
  expand(window.SUBJECT_BANK);
})();

/** Generates additional subject questions and assigns varied practice formats. */
(function () {
  const TARGET_ADDED_PER_TOPIC = 1000;
  const VI_ADDED_PER_TOPIC = {
    gdpt_reading: 300,
    gdpt_tu_ngu: 180,
    gdpt_cau: 300
  };
  const IQ_ADDED_PER_TOPIC = {
    pattern: 40,
    odd: 20,
    classify: 20,
    space: 24,
    logic: 30,
    memory: 40,
    matching: 16,
    counting: 60,
    sequence: 24,
    analogy: 20,
    visual: 32,
    attention: 40,
    cause: 16,
    route: 12
  };

  /** Builds a stable signature used to identify duplicate generated questions. */
  function normKey(q) {
    return `${q.type || 'choice'}::${String(q.q || '').toLowerCase().replace(/\s+/g, ' ').trim()}::${String(q.answer ?? q.ok ?? (Array.isArray(q.a) ? q.a[q.ok] : '') ?? '').toLowerCase().trim()}`;
  }

  /** Assigns an alternate practice format to generated multiple-choice questions. */
  function varyGeneratedChoice(question, n, subject) {
    if (!Array.isArray(question.a) || !Number.isInteger(question.ok) || question.ok < 0 || question.ok >= question.a.length) return question;
    const mode = (n - 1) % 4;
    if (mode === 0) return question;

    const correctAnswer = String(question.a[question.ok]);
    if (mode === 1) {
      return {
        ...question,
        practiceFormat: {
          type: 'fill',
          q: `${subject === 'english' || subject === 'en' ? 'Write your answer' : 'Viết câu trả lời'}: ${question.q}`,
          answer: correctAnswer
        }
      };
    }

    const claimCorrect = mode === 2;
    const incorrectAnswer = question.a.find((answer, index) => index !== question.ok && String(answer) !== correctAnswer);
    const claimedAnswer = claimCorrect || incorrectAnswer === undefined ? correctAnswer : String(incorrectAnswer);
    const isEnglish = subject === 'english' || subject === 'en';
    return {
      ...question,
      practiceFormat: {
        type: 'truefalse',
        q: isEnglish
          ? `True or false? ${question.q} A student answers: "${claimedAnswer}"`
          : `Đúng hay Sai? ${question.q} Một bạn trả lời: “${claimedAnswer}”`,
        answer: claimCorrect || incorrectAnswer === undefined,
        ex: claimCorrect || incorrectAnswer === undefined
          ? question.ex
          : `${isEnglish ? 'Correct answer' : 'Đáp án đúng'}: “${correctAnswer}”. ${question.ex || ''}`
      }
    };
  }

  /** Builds shuffled answer choices and returns the correct answer's index. */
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

  /** Generates a grade-one math question for the requested topic and index. */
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

    if (topicKey === 'matching') {
      const base = ((n - 1) % 84) + 1;
      const group = Math.floor((n - 1) / 84);
      const offset = group + 1;
      const pairs = [
        [`${base} + ${offset}`, String(base + offset)],
        [`${base} + ${offset + 1}`, String(base + offset + 1)],
        [`${base + offset + 5} - 2`, String(base + offset + 3)],
        [`${base + offset + 6} - 2`, String(base + offset + 4)]
      ];
      return {
        type: 'match',
        q: `Nối phép tính với kết quả đúng (nhóm ${group + 1}): ${pairs.map(pair => pair[0]).join(', ')}`,
        pairs,
        ex: pairs.map(([expression, result]) => `${expression} = ${result}`).join('; ') + '.'
      };
    }

    // Word problems and other math topics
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

  /** Generates a grade-one Vietnamese question for the requested topic and index. */
  function genVietnameseQuestion(topicKey, n) {
    const letters = [
      { ch: 'a', word: 'áo' }, { ch: 'ă', word: 'ăn' }, { ch: 'â', word: 'ấm' },
      { ch: 'b', word: 'bé' }, { ch: 'c', word: 'cá' }, { ch: 'd', word: 'dê' },
      { ch: 'đ', word: 'đèn' }, { ch: 'e', word: 'em' }, { ch: 'ê', word: 'ếch' },
      { ch: 'h', word: 'hoa' }, { ch: 'm', word: 'mẹ' }, { ch: 'n', word: 'na' }
    ];
    const item = letters[n % letters.length];

    if (topicKey === 'dictation') {
      const timePhrases = [
        'Mỗi buổi sáng', 'Mỗi buổi chiều', 'Mỗi buổi tối', 'Sau giờ học', 'Vào ngày nghỉ',
        'Trước bữa cơm', 'Mỗi cuối tuần', 'Hôm nay', 'Mỗi ngày', 'Khi rảnh'
      ];
      const children = ['bé An', 'bạn Bình', 'bé Chi', 'bạn Dũng', 'bé Hà', 'bạn Lan', 'bé Nam', 'bạn Mai', 'bé Phúc', 'bạn Vy'];
      const activities = [
        'đọc sách', 'tưới cây', 'quét sân', 'xếp đồ chơi', 'giúp mẹ nhặt rau',
        'cho gà ăn', 'chăm sóc cây', 'viết bài', 'gấp quần áo', 'rửa tay sạch sẽ'
      ];
      const index = n - 1;
      const timePhrase = timePhrases[Math.floor(index / (children.length * activities.length)) % timePhrases.length];
      const child = children[Math.floor(index / activities.length) % children.length];
      const activity = activities[index % activities.length];
      const sentence = `${timePhrase}, ${child} ${activity}.`;
      return {
        type: 'dictation',
        q: 'Nghe câu và viết lại (5–15 chữ)',
        speak: sentence,
        answer: sentence,
        ex: `Câu đúng: ${sentence}`
      };
    }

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

    if (topicKey === 'gdpt_reading') {
      const names = ['Bé Lan', 'Bạn Nam', 'Bé Mai', 'Bạn Bình', 'Bé An', 'Bạn Chi'];
      const times = ['Buổi sáng', 'Sau giờ học', 'Chiều nay', 'Ngày nghỉ', 'Trước bữa cơm', 'Hôm nay'];
      const tasks = [
        { action: 'đọc sách', places: ['ở thư viện', 'trong lớp học', 'trên ghế đá'] },
        { action: 'tưới cây', places: ['trong vườn', 'ở sân trường', 'bên hiên nhà'] },
        { action: 'nhặt lá', places: ['trong sân trường', 'ở vườn nhà', 'trên lối đi'] },
        { action: 'xếp đồ chơi', places: ['trong phòng', 'ở góc học tập', 'trên kệ'] },
        { action: 'cho gà ăn', places: ['ở sân nhà', 'trong vườn', 'bên chuồng gà'] },
        { action: 'vẽ tranh', places: ['trong lớp học', 'ở nhà', 'bên cửa sổ'] },
        { action: 'quét sân', places: ['trước hiên nhà', 'ở sân trường', 'trong vườn'] },
        { action: 'gấp quần áo', places: ['trong phòng ngủ', 'ở nhà', 'bên chiếc tủ'] },
        { action: 'lau bàn', places: ['trong lớp học', 'ở phòng ăn', 'trong bếp'] },
        { action: 'cho cá ăn', places: ['bên bể cá', 'ở nhà', 'trong lớp học'] }
      ];
      const storyIndex = Math.floor((n - 1) / 3);
      const name = names[storyIndex % names.length];
      const task = tasks[Math.floor(storyIndex / names.length) % tasks.length];
      const place = task.places[Math.floor(storyIndex / (names.length * tasks.length)) % task.places.length];
      const time = times[Math.floor(storyIndex / 2) % times.length];
      const passage = `${time}, ${name} ${task.action} ${place}.`;
      const mode = (n - 1) % 3;
      const prompts = [
        { question: `Ai ${task.action} ${place}?`, answer: name, choices: names, explanation: `${name} ${task.action} ${place}.` },
        { question: `${name} đang làm gì?`, answer: task.action, choices: tasks.map(item => item.action), explanation: `${name} đang ${task.action}.` },
        { question: `${name} làm việc đó ở đâu?`, answer: place, choices: tasks.flatMap(item => item.places), explanation: `${name} ${task.action} ${place}.` }
      ];
      const prompt = prompts[mode];
      return {
        q: `[Đọc hiểu #${n}] Đọc: “${passage}” ${prompt.question}`,
        ...makeChoices(prompt.answer, prompt.choices),
        ex: prompt.explanation
      };
    }

    if (topicKey === 'gdpt_tu_ngu') {
      const groups = [
        { kind: 'người', words: ['mẹ', 'bố', 'em', 'cô giáo', 'bạn Lan', 'bác sĩ', 'chú công an', 'bà', 'ông', 'anh', 'chị', 'bạn Nam'] },
        { kind: 'con vật', words: ['mèo', 'chó', 'thỏ', 'gà', 'vịt', 'cá', 'chim', 'bò', 'trâu', 'ong', 'ếch', 'rùa'] },
        { kind: 'đồ vật', words: ['bút', 'sách', 'bàn', 'ghế', 'cặp', 'thước', 'nón', 'bát', 'đèn', 'áo', 'giày', 'quạt'] },
        { kind: 'hoạt động', words: ['đọc', 'viết', 'chạy', 'hát', 'vẽ', 'nhảy', 'bơi', 'đếm', 'cười', 'ngủ', 'quét', 'tưới'] },
        { kind: 'đặc điểm', words: ['ngoan', 'hiền', 'đẹp', 'nhỏ', 'to', 'xanh', 'đỏ', 'nhanh', 'chậm', 'sạch', 'thơm', 'cao'] }
      ];
      const allWords = groups.flatMap(group => group.words.map(word => ({ word, kind: group.kind })));
      const entryIndex = (n - 1) % allWords.length;
      const entry = allWords[entryIndex];
      const mode = Math.floor((n - 1) / allWords.length) % 3;
      const kindChoices = groups.map(group => group.kind);
      if (mode === 1) {
        const sameKindWords = groups.find(group => group.kind === entry.kind).words;
        const answer = sameKindWords[(sameKindWords.indexOf(entry.word) + 1) % sameKindWords.length];
        const distractors = allWords.filter(item => item.kind !== entry.kind).map(item => item.word);
        return {
          q: `[Từ ngữ #${n}] Chọn từ cùng nhóm với “${entry.word}”.`,
          ...makeChoices(answer, distractors),
          ex: `“${entry.word}” và “${answer}” đều là từ chỉ ${entry.kind}.`
        };
      }
      const context = entry.kind === 'hoạt động'
        ? `Bé đang ${entry.word}.`
        : entry.kind === 'đặc điểm'
          ? `Bạn nhỏ rất ${entry.word}.`
          : `Em nhìn thấy ${entry.word}.`;
      return {
        q: mode === 0
          ? `[Từ ngữ #${n}] Từ “${entry.word}” thuộc nhóm từ chỉ gì?`
          : `[Từ ngữ #${n}] Trong câu “${context}”, từ “${entry.word}” chỉ gì?`,
        ...makeChoices(entry.kind, kindChoices),
        ex: `“${entry.word}” là từ chỉ ${entry.kind}.`
      };
    }

    if (topicKey === 'gdpt_cau') {
      const names = ['Bé Lan', 'Bạn Nam', 'Mẹ', 'Bố', 'Cô giáo', 'Em', 'Bé Mai', 'Bạn Bình', 'Chị Hà', 'Anh An'];
      const actions = [
        'đọc sách', 'tưới cây', 'xếp đồ chơi', 'vẽ tranh', 'quét sân',
        'cho cá ăn', 'gấp quần áo', 'lau bàn', 'hát một bài', 'đi học'
      ];
      const sentenceIndex = Math.floor((n - 1) / 3);
      const name = names[sentenceIndex % names.length];
      const action = actions[Math.floor(sentenceIndex / names.length) % actions.length];
      const statement = `${name} ${action}.`;
      const mode = (n - 1) % 3;
      if (mode === 0) {
        return {
          q: `[Câu & dấu câu #${n}] Câu kể “${statement.slice(0, -1)}” kết thúc bằng dấu nào?`,
          ...makeChoices('.', ['?', '!', ',']),
          ex: 'Câu kể này kết thúc bằng dấu chấm.'
        };
      }
      if (mode === 1) {
        return {
          q: `[Câu & dấu câu #${n}] Dòng nào viết đúng đầu câu và dấu câu?`,
          ...makeChoices(statement, [`${name.toLowerCase()} ${action}.`, `${name} ${action}?`, `${action} ${name}.`]),
          ex: `Đầu câu viết hoa và câu kể kết thúc bằng dấu chấm: “${statement}”`
        };
      }
      const question = `${name} ${action} phải không?`;
      return {
        q: `[Câu & dấu câu #${n}] Chọn cách viết đúng cho câu hỏi.`,
        ...makeChoices(question, [`${name.toLowerCase()} ${action} phải không?`, `${name} ${action} phải không.`, `${name} ${action}.`]),
        ex: `Câu hỏi “${question}” kết thúc bằng dấu hỏi.`
      };
    }

    const ch = makeChoices(item.word, letters.map(x => x.word));
    return { q: `[Chủ đề ${topicKey} #${n}] Từ nào có âm đầu là "${item.ch}"?`, ...ch, ex: `"${item.word}" có âm đầu "${item.ch}".` };
  }

  /** Generates a grade-one English question for the requested topic and index. */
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

  /** Generates a grade-one IQ question for the requested topic and index. */
  function genIqQuestion(topicKey, n) {
    /** Creates a multiple-choice IQ question with generated distractors. */
    const choice = (q, answer, distractors, ex) => ({
      q,
      ...makeChoices(answer, distractors),
      ex
    });

    if (topicKey === 'pattern') {
      const mode = (n - 1) % 3;
      const index = Math.floor((n - 1) / 3);
      if (mode === 0) {
        const start = (index % 20) + 1;
        const step = (Math.floor(index / 20) % 3) + 1;
        const seq = [start, start + step, start + step * 2, start + step * 3];
        const answer = start + step * 4;
        return choice(
          `Số tiếp theo là số nào: ${seq.join(', ')}, ...`,
          String(answer),
          [String(answer + step), String(answer - step), String(answer + 1)],
          `Mỗi lần tăng ${step}; số tiếp theo là ${answer}.`
        );
      }
      if (mode === 1) {
        const start = 15 + (index % 6);
        const step = (Math.floor(index / 6) % 3) + 1;
        const seq = [start, start - step, start - step * 2, start - step * 3];
        const answer = start - step * 4;
        return choice(
          `Số còn thiếu tiếp theo là số nào: ${seq.join(', ')}, ...`,
          String(answer),
          [String(answer + step), String(answer - step), String(answer + 1)],
          `Mỗi lần giảm ${step}; số tiếp theo là ${answer}.`
        );
      }
      const symbols = ['🔴', '🔵', '🟡', '🟢', '⭐', '🌙'];
      const first = symbols[index % symbols.length];
      let second = symbols[(Math.floor(index / symbols.length) + 1) % symbols.length];
      if (first === second) second = symbols[(symbols.indexOf(second) + 1) % symbols.length];
      return choice(
        `Hình tiếp theo là hình nào: ${first} ${second} ${first} ${second} ...`,
        first,
        symbols.filter(x => x !== first),
        `Hai hình luân phiên nhau nên tiếp theo là ${first}.`
      );
    }

    if (topicKey === 'odd') {
      const groups = [
        { name: 'con vật', items: ['mèo', 'chó', 'thỏ', 'gà', 'cá', 'vịt'], odd: ['cái bàn', 'quả táo', 'bút chì'] },
        { name: 'trái cây', items: ['táo', 'cam', 'chuối', 'nho', 'lê', 'xoài'], odd: ['con mèo', 'cái ghế', 'quyển vở'] },
        { name: 'đồ dùng học tập', items: ['bút', 'vở', 'thước', 'tẩy', 'sách', 'bút màu'], odd: ['quả chuối', 'con cá', 'cái nồi'] },
        { name: 'phương tiện giao thông', items: ['xe đạp', 'xe buýt', 'tàu hỏa', 'ô tô', 'máy bay', 'thuyền'], odd: ['bông hoa', 'chiếc tất', 'quyển truyện'] }
      ];
      const groupIndex = (n - 1) % groups.length;
      const group = groups[groupIndex];
      const offset = Math.floor((n - 1) / groups.length);
      const common = Array.from({ length: 3 }, (_, i) => group.items[(offset + i * 2) % group.items.length]);
      const answer = group.odd[Math.floor(offset / group.items.length) % group.odd.length];
      return choice(
        `Trong nhóm ${common.join(', ')}, vật nào không cùng nhóm ${group.name}?`,
        answer,
        common,
        `${common.join(', ')} đều thuộc nhóm ${group.name}; ${answer} thì không.`
      );
    }

    if (topicKey === 'classify') {
      const groups = [
        { name: 'trái cây', items: ['táo', 'cam', 'chuối', 'nho', 'lê', 'xoài'] },
        { name: 'đồ dùng học tập', items: ['bút', 'vở', 'thước', 'tẩy', 'sách', 'bút màu'] },
        { name: 'con vật sống dưới nước', items: ['cá', 'tôm', 'cua', 'mực', 'ốc', 'cá heo'] },
        { name: 'đồ vật dùng trong nhà', items: ['bàn', 'ghế', 'giường', 'tủ', 'đèn', 'quạt'] }
      ];
      const index = (n - 1) % groups.length;
      const group = groups[index];
      const start = Math.floor((n - 1) / groups.length) % group.items.length;
      const correct = Array.from({ length: 3 }, (_, i) => group.items[(start + i) % group.items.length]).join(', ');
      const distractors = groups
        .filter((_, i) => i !== index)
        .map(other => Array.from({ length: 3 }, (_, i) => other.items[(start + i) % other.items.length]).join(', '));
      return choice(`Nhóm nào đều là ${group.name}?`, correct, distractors, `${correct} đều thuộc nhóm ${group.name}.`);
    }

    if (topicKey === 'space') {
      const items = ['🐱', '🚲', '🍎', '⚽', '🌼', '🐟', '📚', '🚗', '🧸', '🍌'];
      const index = n - 1;
      const first = items[index % items.length];
      let second = items[(Math.floor(index / items.length) + index * 3 + 1) % items.length];
      let third = items[(Math.floor(index / 3) + index * 7 + 2) % items.length];
      while (second === first) second = items[(items.indexOf(second) + 1) % items.length];
      while (third === first || third === second) third = items[(items.indexOf(third) + 1) % items.length];
      const layouts = [
        [first, second, third], [second, third, first], [third, first, second],
        [first, third, second], [third, second, first], [second, first, third]
      ];
      const row = layouts[Math.floor(index / items.length) % layouts.length];
      return choice(
        `Từ trái sang phải là ${row.join(' - ')}. Hình ở giữa là hình nào?`,
        row[1],
        [...row.filter(x => x !== row[1]), '⭐'],
        `${row[1]} nằm ở giữa hàng.`
      );
    }

    if (topicKey === 'logic') {
      const names = ['An', 'Bình', 'Chi', 'Dũng', 'Hà', 'Lan'];
      const index = n - 1;
      const first = names[index % names.length];
      let second = names[(Math.floor(index / names.length) + 1) % names.length];
      let third = names[(Math.floor(index / 3) + 2) % names.length];
      while (second === first) second = names[(names.indexOf(second) + 1) % names.length];
      while (third === first || third === second) third = names[(names.indexOf(third) + 1) % names.length];
      return choice(
        `${first} cao hơn ${second}. ${second} cao hơn ${third}. Ai thấp nhất?`,
        third,
        names.filter(name => name !== third).slice(0, 3),
        `${first} cao hơn ${second}, còn ${second} cao hơn ${third}; vậy ${third} thấp nhất.`
      );
    }

    if (topicKey === 'memory') {
      const icons = ['🍎', '🐟', '⭐', '🚗', '🌼', '⚽', '🐱', '🍌'];
      let value = n - 1;
      const sequence = Array.from({ length: 3 }, () => {
        const icon = icons[value % icons.length];
        value = Math.floor(value / icons.length);
        return icon;
      });
      const position = (n - 1) % sequence.length;
      const answer = sequence[position];
      return choice(
        `Ghi nhớ chuỗi ${sequence.join(' - ')}. Hình ở vị trí thứ ${position + 1} là gì?`,
        answer,
        icons.filter(x => x !== answer),
        `Ở vị trí thứ ${position + 1} là ${answer}.`
      );
    }

    if (topicKey === 'matching') {
      const themes = [
        { label: 'con vật với tiếng kêu', pairs: [['Mèo', 'Meo meo'], ['Chó', 'Gâu gâu'], ['Vịt', 'Cạp cạp'], ['Bò', 'Ụm bò'], ['Gà', 'Ò ó o']] },
        { label: 'đồ vật với công dụng', pairs: [['Bút', 'Viết'], ['Kéo', 'Cắt'], ['Thước', 'Đo'], ['Ô', 'Che mưa'], ['Lược', 'Chải tóc']] },
        { label: 'đồ vật với nơi thường thấy', pairs: [['Bát', 'Nhà bếp'], ['Bảng', 'Lớp học'], ['Gối', 'Phòng ngủ'], ['Xích đu', 'Sân chơi'], ['Cây', 'Vườn']] },
        { label: 'con vật với nơi sống', pairs: [['Cá', 'Ao'], ['Chim', 'Tổ'], ['Thỏ', 'Hang'], ['Ong', 'Tổ ong'], ['Gà', 'Chuồng']] }
      ];
      const theme = themes[(n - 1) % themes.length];
      const start = Math.floor((n - 1) / themes.length) % theme.pairs.length;
      const pairs = Array.from({ length: 4 }, (_, i) => theme.pairs[(start + i) % theme.pairs.length]);
      return {
        type: 'match',
        q: `Nối ${theme.label}: ${pairs.map(pair => pair[0]).join(', ')}`,
        pairs,
        ex: `Mỗi cặp có quan hệ ${theme.label}.`
      };
    }

    if (topicKey === 'counting') {
      const icons = ['🍎', '⭐', '🐟', '🌼', '🔵', '🐞', '🐱', '🚗'];
      const index = n - 1;
      const icon = icons[Math.floor(index / 10) % icons.length];
      const count = (index % 10) + 1;
      const answer = String(count);
      return choice(
        `Đếm số hình ${icon}: ${Array(count).fill(icon).join(' ')}`,
        answer,
        Array.from({ length: 12 }, (_, i) => String(i + 1)).filter(value => value !== answer),
        `Có ${count} hình ${icon}.`
      );
    }

    if (topicKey === 'sequence') {
      const sequences = [
        ['Thức dậy', 'Đánh răng', 'Ăn sáng', 'Đi học'],
        ['Hạt', 'Nảy mầm', 'Cây con', 'Cây lớn'],
        ['Trứng', 'Sâu bướm', 'Kén', 'Bướm'],
        ['Rửa tay', 'Ngồi vào bàn', 'Ăn cơm', 'Dọn bát'],
        ['Mặc quần áo', 'Mang giày', 'Đeo cặp', 'Đến trường'],
        ['Làm ướt tay', 'Xoa xà phòng', 'Rửa sạch', 'Lau khô']
      ];
      const permutations = [
        [0, 1, 2, 3], [2, 0, 3, 1], [1, 3, 0, 2], [3, 2, 1, 0]
      ];
      const index = n - 1;
      const sequence = sequences[index % sequences.length];
      const shuffled = permutations[Math.floor(index / sequences.length) % permutations.length].map(i => sequence[i]);
      return {
        type: 'order',
        q: `Sắp xếp theo đúng trình tự: ${shuffled.join(' · ')}`,
        words: sequence,
        answer: sequence.join(' '),
        ex: `Thứ tự đúng là: ${sequence.join(' → ')}.`
      };
    }

    if (topicKey === 'analogy') {
      const relations = [
        ['Mắt', 'nhìn', 'Tai', 'nghe', ['ngửi', 'nếm', 'cầm']],
        ['Bút', 'viết', 'Kéo', 'cắt', ['đo', 'đọc', 'uống']],
        ['Giày', 'chân', 'Mũ', 'đầu', ['tay', 'gối', 'vai']],
        ['Chim', 'bay', 'Cá', 'bơi', ['chạy', 'leo', 'nhảy']],
        ['Thước', 'đo', 'Đồng hồ', 'xem giờ', ['cắt', 'quét', 'nấu']],
        ['Bàn chải', 'đánh răng', 'Lược', 'chải tóc', ['viết', 'đo', 'xúc']],
        ['Ngày', 'mặt trời', 'Đêm', 'mặt trăng', ['cầu vồng', 'đèn đỏ', 'mây']],
        ['Bò', 'sữa', 'Gà', 'trứng', ['mật ong', 'len', 'lá']]
      ];
      const relation = relations[(n - 1) % relations.length];
      const variant = Math.floor((n - 1) / relations.length) % 3;
      const prompt = variant === 0
        ? `${relation[0]} đi với ${relation[1]} như ${relation[2]} đi với gì?`
        : variant === 1
          ? `${relation[0]} : ${relation[1]} giống như ${relation[2]} : ?`
          : `Mối liên hệ ${relation[0]} - ${relation[1]}; ${relation[2]} - ?`;
      return choice(prompt, relation[3], relation[4], `Mối liên hệ đúng là ${relation[2]} – ${relation[3]}.`);
    }

    if (topicKey === 'visual') {
      const symbols = ['●', '▲', '■', '◆', '★', '♥', '⬟', '✚'];
      const index = n - 1;
      const first = symbols[index % symbols.length];
      let second = symbols[(Math.floor(index / symbols.length) + 1) % symbols.length];
      if (first === second) second = symbols[(symbols.indexOf(second) + 1) % symbols.length];
      return choice(
        `Hình còn thiếu là gì: ${first} ${second} ${first} ${second} ...`,
        first,
        symbols.filter(x => x !== first),
        `Hai hình luân phiên nhau nên tiếp theo là ${first}.`
      );
    }

    if (topicKey === 'attention') {
      const symbols = ['🍎', '⭐', '🔵', '🐟'];
      let code = n - 1;
      const sequence = Array.from({ length: 4 }, () => {
        const icon = symbols[code % symbols.length];
        code = Math.floor(code / symbols.length);
        return icon;
      });
      const target = sequence.join(' ');
      const alternatives = sequence.map((_, i) => {
        const changed = [...sequence];
        changed[i] = symbols[(symbols.indexOf(changed[i]) + 1) % symbols.length];
        return changed.join(' ');
      });
      return choice(`Dãy nào giống hệt mẫu: ${target}?`, target, alternatives, `Dãy đúng có đủ và đúng thứ tự: ${target}.`);
    }

    if (topicKey === 'cause') {
      const facts = [
        ['Trời mưa thì sân thường ướt.', 'Trời mưa thì sân thường khô ráo.', 'Nước mưa làm sân ướt.'],
        ['Để đá ngoài nắng lâu thì đá có thể tan.', 'Để đá ngoài nắng lâu thì đá sẽ lạnh hơn.', 'Nhiệt làm đá tan thành nước.'],
        ['Cây lâu ngày không có nước có thể bị héo.', 'Cây lâu ngày không có nước vẫn luôn xanh tốt.', 'Cây cần nước để sống và phát triển.'],
        ['Bật đèn trong phòng tối làm phòng sáng hơn.', 'Bật đèn trong phòng tối làm phòng tối hơn.', 'Ánh sáng từ đèn giúp phòng sáng hơn.'],
        ['Để kem lạnh ở nơi nóng lâu thì kem sẽ tan.', 'Để kem lạnh ở nơi nóng lâu thì kem sẽ cứng hơn.', 'Kem sẽ mềm và tan chảy khi gặp nóng.'],
        ['Rửa tay bằng xà phòng giúp tay sạch hơn.', 'Rửa tay bằng xà phòng làm tay bẩn hơn.', 'Xà phòng và nước giúp rửa sạch bụi bẩn.'],
        ['Mặc áo ấm khi trời lạnh giúp cơ thể dễ chịu hơn.', 'Mặc áo ấm khi trời lạnh làm cơ thể lạnh hơn.', 'Áo ấm giúp giữ nhiệt cho cơ thể.'],
        ['Tưới cây vừa đủ giúp cây phát triển.', 'Tưới cây quá nhiều lần luôn làm cây khỏe hơn.', 'Cây cần lượng nước phù hợp; tưới quá nhiều cũng không tốt.']
      ];
      const fact = facts[(n - 1) % facts.length];
      const isTrue = Math.floor((n - 1) / facts.length) % 2 === 0;
      return {
        type: 'truefalse',
        q: `Nhận định: ${isTrue ? fact[0] : fact[1]} Đúng hay Sai?`,
        answer: isTrue,
        ex: fact[2]
      };
    }

    if (topicKey === 'route') {
      const directions = [
        { symbol: '↑', row: -1, column: 0 },
        { symbol: '→', row: 0, column: 1 },
        { symbol: '↓', row: 1, column: 0 },
        { symbol: '←', row: 0, column: -1 }
      ];
      const index = n - 1;
      const firstIndex = Math.floor(index / 3) % directions.length;
      const first = directions[firstIndex];
      const second = directions[(firstIndex + (index % 3) + 1) % directions.length];
      const row = 1 + first.row + second.row;
      const column = 1 + first.column + second.column;
      const labels = [['A', 'B', 'C'], ['D', 'E', 'F'], ['G', 'H', 'I']];
      const answer = labels[row][column];
      return choice(
        `Trên lưới A B C / D E F / G H I, bắt đầu ở E rồi đi ${first.symbol} ${second.symbol}. Đến ô nào?`,
        answer,
        labels.flat().filter(x => x !== answer),
        `Đi từ E theo hai mũi tên sẽ đến ô ${answer}.`
      );
    }

    return null;
  }

  /** Creates a multiple-choice question for the Đoàn Thị Điểm practice bank. */
  function dtdChoice(q, answer, distractors, ex) {
    return { q, ...makeChoices(String(answer), distractors.map(String)), ex };
  }

  /** Produces four nearby quantity choices, keeping values within the lesson range. */
  function dtdQuantityChoices(answer, unit) {
    const values = new Set([answer]);
    for (const offset of [-1, 1, -2, 2, -3, 3]) {
      const value = answer + offset;
      if (value >= 0 && value <= 20) values.add(value);
      if (values.size === 4) break;
    }
    return [...values].map(value => `${value} ${unit}`);
  }

  /** Generates a school-oriented Vietnamese question for a topic and index. */
  function genDoanThiDiemVietnameseQuestion(topicKey, n) {
    const prefix = '[Đoàn Thị Điểm - Luyện tập Tiếng Việt]';

    if (topicKey === 'dtd_viet_doc_hieu') {
      const names = ['Bé Lan', 'Bạn Nam', 'Bé Mai', 'Bạn Bình', 'Bé An', 'Bạn Chi', 'Em Hà', 'Minh'];
      const situations = [
        { clue: 'thấy đất trong chậu đã khô', action: 'lấy bình tưới cây', reason: 'đất khô nên cây cần nước', quality: 'biết chăm sóc cây' },
        { clue: 'thấy bạn làm rơi bút', action: 'nhặt bút đưa lại cho bạn', reason: 'bạn đang cần tìm chiếc bút', quality: 'biết quan tâm đến bạn' },
        { clue: 'nghe tiếng trống báo vào lớp', action: 'xếp sách rồi vào lớp', reason: 'đã đến giờ học', quality: 'đúng giờ và ngăn nắp' },
        { clue: 'thấy trời bắt đầu mưa', action: 'mặc áo mưa', reason: 'cần giữ cơ thể khô ráo', quality: 'biết tự bảo vệ mình' },
        { clue: 'thấy bạn quên mang thước', action: 'cho bạn mượn thước', reason: 'bạn cần thước để học', quality: 'sẵn lòng giúp đỡ' },
        { clue: 'thấy sân có nhiều lá rụng', action: 'cùng mẹ quét sân', reason: 'muốn giữ sân sạch sẽ', quality: 'chăm chỉ và biết giúp việc nhà' },
        { clue: 'thấy em nhỏ chưa cài được cúc áo', action: 'giúp em cài cúc áo', reason: 'em nhỏ đang cần giúp đỡ', quality: 'yêu thương em nhỏ' },
        { clue: 'thấy vòi nước chưa khóa', action: 'khóa vòi nước lại', reason: 'muốn tiết kiệm nước', quality: 'biết tiết kiệm nước' }
      ];
      const storyIndex = Math.floor((n - 1) / 3);
      const name = names[storyIndex % names.length];
      const situation = situations[Math.floor(storyIndex / names.length) % situations.length];
      const passage = `${name} ${situation.clue}. ${name} ${situation.action}.`;
      const mode = (n - 1) % 3;
      const prompts = [
        {
          question: `Vì sao ${name} ${situation.action}?`,
          answer: situation.reason,
          choices: situations.map(item => item.reason),
          explanation: `${name} ${situation.action} vì ${situation.reason}.`
        },
        {
          question: `${name} đã làm gì?`,
          answer: situation.action,
          choices: situations.map(item => item.action),
          explanation: `Trong đoạn, ${name} ${situation.action}.`
        },
        {
          question: `Việc làm của ${name} cho thấy điều gì?`,
          answer: situation.quality,
          choices: situations.map(item => item.quality),
          explanation: `Đó là việc làm thể hiện ${situation.quality}.`
        }
      ][mode];
      return {
        q: `${prefix} [Đọc hiểu #${n}] Đọc: “${passage}” ${prompts.question}`,
        ...makeChoices(prompts.answer, prompts.choices),
        ex: prompts.explanation
      };
    }

    if (topicKey === 'dtd_viet_tu_cau') {
      const people = ['Bé Lan', 'Bạn Nam', 'Mẹ', 'Bố', 'Cô giáo', 'Em', 'Bé Mai', 'Bạn Bình'];
      const activities = [
        { verb: 'đọc', objects: ['sách', 'truyện', 'bài thơ'] },
        { verb: 'tưới', objects: ['cây', 'hoa', 'luống rau'] },
        { verb: 'xếp', objects: ['đồ chơi', 'quần áo', 'sách vở'] },
        { verb: 'vẽ', objects: ['bức tranh', 'bông hoa', 'ngôi nhà'] },
        { verb: 'nhặt', objects: ['chiếc bút', 'lá rụng', 'vỏ bánh'] }
      ];
      const sentenceIndex = Math.floor((n - 1) / 3);
      const person = people[sentenceIndex % people.length];
      const activity = activities[Math.floor(sentenceIndex / people.length) % activities.length];
      const object = activity.objects[sentenceIndex % activity.objects.length];
      const sentence = `${person} ${activity.verb} ${object}.`;
      const mode = (n - 1) % 3;

      if (mode === 0) {
        return {
          q: `${prefix} [Câu #${n}] Dòng nào sắp xếp từ thành câu đúng?`,
          ...makeChoices(sentence, [
            `${activity.verb} ${person} ${object}.`,
            `${person} ${object} ${activity.verb}.`,
            `${person.toLowerCase()} ${activity.verb} ${object}?`
          ]),
          ex: `Câu đúng là “${sentence}”`
        };
      }
      if (mode === 1) {
        const distractors = activities.flatMap(item => item.objects).filter(value => value !== object);
        return {
          q: `${prefix} [Từ ngữ #${n}] Điền từ phù hợp: “${person} ${activity.verb} ...”`,
          ...makeChoices(object, distractors),
          ex: `Cụm từ đúng là “${activity.verb} ${object}”.`
        };
      }
      return {
        q: `${prefix} [Dấu câu #${n}] Câu nào viết đúng chính tả và dấu câu?`,
        ...makeChoices(sentence, [
          `${person.toLowerCase()} ${activity.verb} ${object}.`,
          `${person} ${activity.verb} ${object}?`,
          `${object} ${person} ${activity.verb}.`
        ]),
        ex: 'Đầu câu viết hoa, từ ngữ theo đúng trật tự và câu kể kết thúc bằng dấu chấm.'
      };
    }

    if (topicKey === 'dtd_viet_chinh_ta') {
      const entries = [
        ['kẹo', 'k'], ['kéo', 'k'], ['kính', 'k'], ['kim', 'k'],
        ['cá', 'c'], ['cam', 'c'], ['cò', 'c'], ['cua', 'c'],
        ['gà', 'g'], ['gỗ', 'g'], ['gạo', 'g'], ['gùi', 'g'],
        ['ghế', 'gh'], ['ghim', 'gh'], ['ghi', 'gh'], ['ghé', 'gh'],
        ['ngô', 'ng'], ['ngủ', 'ng'], ['ngà', 'ng'], ['ngọn', 'ng'],
        ['nghỉ', 'ngh'], ['nghe', 'ngh'], ['nghề', 'ngh'], ['nghé', 'ngh']
      ].map(([word, onset]) => {
        const rest = word.slice(onset.length);
        const wrongOnset = { k: 'c', c: 'k', g: 'gh', gh: 'g', ng: 'ngh', ngh: 'ng' }[onset];
        return { word, onset, rest, wrong: `${wrongOnset}${rest}` };
      });
      const entry = entries[(n - 1) % entries.length];
      const mode = Math.floor((n - 1) / entries.length) % 5;
      const variants = [
        `Chọn cách viết đúng: “${entry.word}” hay “${entry.wrong}”?`,
        'Từ nào được viết đúng chính tả?',
        `Điền âm đầu vào chỗ trống “__${entry.rest}”.`,
        `Chọn từ có âm đầu “${entry.onset}” và được viết đúng.`,
        `Từ “${entry.wrong}” cần sửa thành từ nào?`
      ];
      const correct = mode === 2 ? entry.onset : entry.word;
      const choices = mode === 0
        ? [entry.wrong]
        : mode === 2
          ? ['c', 'k', 'g', 'gh', 'ng', 'ngh']
          : mode === 3
            ? entries.filter(item => item.onset !== entry.onset).map(item => item.word)
            : mode === 4
              ? [entry.wrong, ...entries.filter(item => item.word !== entry.word).map(item => item.wrong)]
              : entries.filter(item => item.word !== entry.word).map(item => item.wrong);
      return {
        q: `${prefix} [Chính tả #${n}] ${variants[mode]}`,
        ...makeChoices(correct, choices.filter(value => value !== correct), mode === 0 ? 2 : 4),
        ex: `Từ đúng là “${entry.word}”, viết với âm đầu “${entry.onset}”.`
      };
    }

    return null;
  }

  /** Generates a Đoàn Thị Điểm practice question for the requested topic and index. */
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

  /** Expands topic banks with unique generated questions and builds mixed exams. */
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
      const targetAdded = key.indexOf('dtd_') === 0
        ? 120
        : subj === 'iq'
          ? (IQ_ADDED_PER_TOPIC[key] || 0)
          : subj === 'vi' || subj === 'vietnamese'
            ? (VI_ADDED_PER_TOPIC[key] || TARGET_ADDED_PER_TOPIC)
            : TARGET_ADDED_PER_TOPIC;
      let counter = 1;
      const maxAttempts = subj === 'iq' ? Math.max(targetAdded * 20, targetAdded + 100) : 25000;
      while (added < targetAdded && counter < maxAttempts) {
        let qObj = null;
        const questionNumber = counter;
        if (key.indexOf('dtd_') === 0) {
          qObj = subj === 'vi' || subj === 'vietnamese'
            ? genDoanThiDiemVietnameseQuestion(key, counter)
            : genDoanThiDiemQuestion(key, counter);
        } else if (subj === 'math') qObj = genMathQuestion(key, counter);
        else if (subj === 'vietnamese' || subj === 'vi') qObj = genVietnameseQuestion(key, counter);
        else if (subj === 'english' || subj === 'en') qObj = genEnglishQuestion(key, counter);
        else qObj = genIqQuestion(key, counter);

        counter++;
        if (!qObj) continue;
        qObj = varyGeneratedChoice(qObj, questionNumber, subj);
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