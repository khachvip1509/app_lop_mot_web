/** Initializes topic selection, practice sessions, and quiz interactions. */
document.addEventListener('DOMContentLoaded', () => {
  const bank = window.SUBJECT_BANK || {};
  const subject = document.body.dataset.subject || 'vi';
  const topicColor = document.body.dataset.color || '#6c5ce7';
  const visibility = typeof window.getStudyVisibility === 'function'
    ? window.getStudyVisibility()
    : { hiddenSubjects: [], hiddenTopics: {} };

  /** Replaces a disabled subject page with an explanation and a safe way back. */
  function showUnavailableMessage(message) {
    const main = document.querySelector('main');
    if (!main) return;
    const section = document.createElement('section');
    section.className = 'section soft';
    const container = document.createElement('div');
    container.className = 'container';
    const heading = document.createElement('h2');
    heading.textContent = message;
    const link = document.createElement('a');
    link.className = 'btn';
    link.href = '../index.html';
    link.textContent = 'Quay về trang chủ';
    container.append(heading, link);
    section.appendChild(container);
    main.replaceChildren(section);
  }

  if (visibility.hiddenSubjects.includes(subject)) {
    showUnavailableMessage('Môn học này hiện đang được phụ huynh ẩn.');
    return;
  }

  const hiddenTopics = visibility.hiddenTopics[subject] || [];
  const topics = Object.fromEntries(
    Object.entries(bank).filter(([key]) => key !== 'examMix' && !hiddenTopics.includes(key))
  );
  const examMixVisible = !hiddenTopics.includes('examMix');
  if (!Object.keys(topics).length) {
    showUnavailableMessage('Hiện chưa có phần ôn tập nào được bật cho môn học này.');
    return;
  }

  const SEEN_KEY = `hocvui_seen_q_${subject}`;

  let selected = 'all';
  let examMode = false;
  let examSchoolMode = false;
  let session = [];
  let idx = 0;
  let score = 0;
  let answered = false;
  let startedAt = 0;
  let wrongItems = [];
  let timer = null;
  let remaining = 0;
  let answers = [];
  let visited = [];

  /** Selects the first document element matching a CSS selector. */
  const $ = s => document.querySelector(s);
  const grid = $('#topicGrid');

  /** Builds the comparison key used to identify duplicate questions. */
  function qSig(q) {
    const baseText = String(q.q || '').toLowerCase().replace(/\s+/g, ' ').trim();
    const ansText = String(q.answer ?? q.ok ?? (Array.isArray(q.a) ? q.a[q.ok] : '') ?? '').toLowerCase().trim();
    return `${q.type || 'choice'}::${baseText}::${ansText}`;
  }

  /** Loads question signatures already shown during this browser session. */
  function getSeenSet() {
    try {
      const raw = JSON.parse(sessionStorage.getItem(SEEN_KEY) || '[]');
      return new Set(Array.isArray(raw) ? raw : []);
    } catch (e) {
      return new Set();
    }
  }

  /** Persists the signatures of questions selected for the current practice. */
  function markSeen(items) {
    try {
      const set = getSeenSet();
      items.forEach(q => set.add(qSig(q)));
      const arr = [...set].slice(-4000);
      sessionStorage.setItem(SEEN_KEY, JSON.stringify(arr));
    } catch (e) {}
  }

  /** Removes duplicate questions while preserving their original order. */
  function dedupePool(list) {
    const map = new Map();
    list.forEach(item => {
      const key = qSig(item);
      if (!map.has(key)) map.set(key, item);
    });
    return [...map.values()];
  }

  /** Returns a deduplicated list containing questions from every topic. */
  const all = () => {
    const raw = Object.values(topics).flatMap(t =>
      (t.questions || []).map(q => ({ ...q, topic: t.name, school: t.school }))
    );
    return dedupePool(raw);
  };

  const total = all().length;
  if ($('#questionTotal')) $('#questionTotal').textContent = total.toLocaleString('vi-VN');
  const topicCount = Object.keys(topics).length;
  if ($('#topicTotal')) $('#topicTotal').textContent = topicCount;
  if ($('#bankSummary')) {
    $('#bankSummary').textContent = `${total.toLocaleString('vi-VN')} câu hỏi không trùng lặp · ${topicCount} chủ đề · đầy đủ dạng bài & đề kiểm tra`;
  }

  // Thêm nút Đề kiểm tra tổng hợp nếu chưa có trong khu vực cài đặt
  const settingsBox = $('.practice-settings');
  if (settingsBox && !$('#startExamBtn')) {
    const examBtn = document.createElement('button');
    examBtn.type = 'button';
    examBtn.id = 'startExamBtn';
    examBtn.className = 'btn yellow';
    examBtn.style.marginTop = '10px';
    examBtn.textContent = '📝 Thi đề kiểm tra tổng hợp';
    examBtn.hidden = !examMixVisible;
    const startBtn = $('#startPractice');
    if (startBtn) {
      startBtn.insertAdjacentElement('afterend', examBtn);
    } else {
      settingsBox.appendChild(examBtn);
    }
    examBtn.addEventListener('click', () => launchSession(true));
  }

  if (settingsBox && !$('#startDtdExamBtn')) {
    const examBtn = document.createElement('button');
    examBtn.type = 'button';
    examBtn.id = 'startDtdExamBtn';
    examBtn.className = 'btn yellow';
    examBtn.style.marginTop = '10px';
    examBtn.textContent = '🏫 Làm đề luyện Đoàn Thị Điểm';
    examBtn.hidden = !all().some(q => q.school === 'doanthidiem');
    const genericExamBtn = $('#startExamBtn');
    if (genericExamBtn) {
      genericExamBtn.insertAdjacentElement('afterend', examBtn);
    } else {
      settingsBox.appendChild(examBtn);
    }
    examBtn.addEventListener('click', () => launchSession(true, true));
  }

  if (grid) {
    grid.innerHTML =
      `<button type="button" class="topic-tile active" data-topic="all" style="--topic:#6c5ce7"><span>🌈</span><h3>Tổng hợp</h3><p>Trộn câu hỏi không trùng từ mọi chủ đề</p><b>${total.toLocaleString('vi-VN')} câu</b></button>` +
      Object.entries(topics)
        .map(([k, t]) => {
          const cnt = dedupePool(t.questions || []).length;
          return `<button type="button" class="topic-tile" data-topic="${k}" style="--topic:${topicColor}"><span>${t.icon || '📘'}</span><h3>${t.name}</h3><p>${t.desc || ''}</p><b>${cnt.toLocaleString('vi-VN')} câu</b></button>`;
        })
        .join('');

    grid.querySelectorAll('button').forEach(b => {
      b.onclick = () => {
        grid.querySelectorAll('button').forEach(x => x.classList.remove('active'));
        b.classList.add('active');
        selected = b.dataset.topic;
        if ($('#selectedTopicName')) {
          $('#selectedTopicName').textContent = selected === 'all' ? 'Ôn tập tổng hợp' : (topics[selected]?.name || selected);
        }
        $('#practice')?.scrollIntoView({ behavior: 'smooth' });
      };
    });
  }

  /** Randomly reorders an array in place and returns it. */
  function shuffle(a) {
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  /** Normalizes answer text for case- and punctuation-insensitive comparison. */
  function normalize(s = '') {
    return String(s)
      .toLowerCase()
      .trim()
      .replace(/[.,!?;:"]/g, '')
      .replace(/\s+/g, ' ');
  }

  /** Reads text aloud with the requested language and child-friendly pacing. */
  function speak(text, lang) {
    try {
      if (!('speechSynthesis' in window)) return;
      speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = lang;
      u.rate = 0.78;
      u.pitch = 1.05;
      speechSynthesis.speak(u);
    } catch (e) {}
  }

  /** Plays a short success or retry tone using the Web Audio API. */
  function sound(ok) {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      const c = new AudioCtx();
      const o = c.createOscillator();
      const g = c.createGain();
      o.connect(g);
      g.connect(c.destination);
      o.frequency.setValueAtTime(ok ? 660 : 180, c.currentTime);
      if (ok) o.frequency.exponentialRampToValueAtTime(990, c.currentTime + 0.18);
      g.gain.setValueAtTime(0.12, c.currentTime);
      g.gain.exponentialRampToValueAtTime(0.001, c.currentTime + 0.32);
      o.start();
      o.stop(c.currentTime + 0.33);
    } catch (e) {}
  }

  /** Starts or restarts the practice countdown and its expiration handler. */
  function startTimer() {
    clearInterval(timer);
    remaining = examMode ? 900 : +($('#timeLimit')?.value || 0);
    updateTimer();
    if (remaining > 0) {
      timer = setInterval(() => {
        remaining--;
        updateTimer();
        if (remaining <= 0) {
          clearInterval(timer);
          finish(true);
        }
      }, 1000);
    }
  }

  /** Updates the countdown display and its low-time warning style. */
  function updateTimer() {
    const e = $('#countdown');
    if (!e) return;
    e.textContent =
      remaining > 0
        ? `⏱ ${String(Math.floor(remaining / 60)).padStart(2, '0')}:${String(remaining % 60).padStart(2, '0')}`
        : '⏱ Không giới hạn';
    e.classList.toggle('timer-danger', remaining > 0 && remaining <= 60);
  }

  /** Selects unseen unique questions, resetting the seen set when necessary. */
  function pickNonDuplicatePool(rawPool, needed) {
    const uniquePool = dedupePool(rawPool);
    const seen = getSeenSet();
    let fresh = uniquePool.filter(q => !seen.has(qSig(q)));
    if (fresh.length < needed) {
      sessionStorage.removeItem(SEEN_KEY);
      fresh = [...uniquePool];
    }
    if ($('#shuffleQuestions')?.checked || examMode) shuffle(fresh);
    return fresh.slice(0, Math.min(needed, fresh.length));
  }

  /** Builds a practice session from the selected topic or exam bank. */
  function build() {
    const reqCount = examMode ? 20 : +($('#questionCount')?.value || 10);
    const rawPool = examMode
      ? examSchoolMode
        ? all().filter(q => q.school === 'doanthidiem')
        : all()
      : selected === 'all'
        ? all()
        : (topics[selected]?.questions || []).map(q => ({ ...q, topic: topics[selected]?.name || selected }));

    const chosenList = pickNonDuplicatePool(rawPool, Math.max(1, reqCount));
    markSeen(chosenList);

    session = chosenList.map(q => {
      const question = { ...q };
      if (question.practiceFormat) {
        Object.assign(question, question.practiceFormat);
        delete question.practiceFormat;
        delete question.a;
        delete question.ok;
      }
      if (question.type === 'truefalse') {
        const pairs = [
          { text: 'Đúng', correct: Boolean(question.answer) === true },
          { text: 'Sai', correct: Boolean(question.answer) === false }
        ];
        return { ...question, pairs };
      }
      if (question.type === 'compare') {
        const opts = ['<', '>', '='];
        const pairs = opts.map(sym => ({ text: sym, correct: sym === String(question.answer).trim() }));
        return { ...question, pairs };
      }
      if (Array.isArray(question.a)) {
        const pairs = question.a.map((text, i) => ({ text, correct: i === question.ok }));
        if ($('#shuffleAnswers')?.checked) shuffle(pairs);
        return { ...question, pairs };
      }
      return question;
    });

    idx = 0;
    score = 0;
    wrongItems = [];
    answers = Array(session.length).fill(null);
    visited = Array(session.length).fill(false);
    startedAt = Date.now();
    startTimer();
    if (session.length) render();
  }

  /** Renders shared question metadata and clears feedback from the previous item. */
  function base(q) {
    answered = answers[idx] !== null;
    visited[idx] = true;
    renderNavigator();
    const prefix = examSchoolMode ? '[Đề luyện] ' : examMode ? '[Đề kiểm tra] ' : '';
    if ($('#sessionTopic')) $('#sessionTopic').textContent = `${prefix}${q.topic || ''}`;
    if ($('#sessionCount')) $('#sessionCount').textContent = `Câu ${idx + 1}/${session.length}`;
    if ($('#bankCount')) $('#bankCount').textContent = `Câu ${idx + 1}/${session.length}`;
    if ($('#sessionBar')) $('#sessionBar').style.setProperty('--p', ((idx + 1) / session.length) * 100 + '%');
    if ($('#sessionScore')) $('#sessionScore').textContent = score;
    const questionHeading = $('#bankQuestion');
    if (questionHeading) {
      questionHeading.textContent = q.q || '';
      questionHeading.classList.toggle('long-prompt', (q.q || '').length > 58);
    }

    const oldVisual = document.querySelector('#questionVisual');
    if (oldVisual) oldVisual.remove();
    if (q.visual && $('#bankQuestion')) {
      const visual = document.createElement('div');
      visual.id = 'questionVisual';
      visual.className = 'question-visual';
      visual.innerHTML = `<span class="question-visual-emoji" aria-hidden="true">${q.visual}</span>${q.visualLabel ? '<small>Hình gợi ý</small>' : ''}`;
      $('#bankQuestion').before(visual);
    }

    if ($('#bankFeedback')) $('#bankFeedback').textContent = '';
    if ($('#bankExplanation')) $('#bankExplanation').textContent = '';
    if ($('#nextQuestion')) $('#nextQuestion').hidden = true;
    if ($('#bankOptions')) $('#bankOptions').innerHTML = '';
  }

  /** Renders question navigation and binds buttons for changing the active item. */
  function renderNavigator() {
    const nav = $('#questionNavigator');
    if (!nav) return;
    nav.innerHTML = session
      .map(
        (_, i) =>
          `<button type="button" class="question-dot ${i === idx ? 'current' : ''} ${
            answers[i]?.correct ? 'answered-correct' : answers[i] && !answers[i].correct ? 'answered-wrong' : visited[i] ? 'visited' : 'unanswered'
          }" data-index="${i}" title="Câu ${i + 1}">${i + 1}</button>`
      )
      .join('');
    nav.querySelectorAll('button').forEach(b => {
      b.onclick = () => {
        idx = +b.dataset.index;
        render();
      };
    });
  }

  /** Saves the selected answer and refreshes the question navigator. */
  function remember(correct, value) {
    const q = session[idx];
    const fallbackCorrect =
      q.type === 'truefalse'
        ? (q.answer ? 'Đúng' : 'Sai')
        : (q.pairs?.find(x => x.correct)?.text || q.answer || '');
    answers[idx] = {
      correct,
      value,
      question: q.q,
      chosen: q._chosen || '',
      correctDisplay: q._correctDisplay || fallbackCorrect
    };
    renderNavigator();
  }

  /** Restores the saved state of the active question after it is revisited. */
  function restoreAnswer(q) {
    const a = answers[idx];
    if (!a) return;
    answered = true;
    document.querySelectorAll('#bankOptions button,#bankOptions input,#bankOptions textarea').forEach(x => {
      x.disabled = true;
    });
    if ($('#bankFeedback')) {
      $('#bankFeedback').textContent = a.correct ? '✅ Câu này đã trả lời đúng.' : '❌ Câu này đã trả lời sai.';
    }
    if ($('#nextQuestion')) $('#nextQuestion').hidden = false;
  }

  /** Renders the active question using its matching interaction type. */
  function render() {
    const q = session[idx];
    if (!q) return;
    base(q);
    const o = $('#bankOptions');
    if (!o) return;

    if (q.type === 'input' || q.type === 'dictation' || q.type === 'fill') {
      const ph =
        q.type === 'dictation'
          ? 'Gõ lại câu bé vừa nghe'
          : q.type === 'fill'
            ? 'Nhập kết quả hoặc từ/số còn thiếu'
            : 'Điền chữ còn thiếu';
      const rows = q.type === 'dictation' ? 3 : 2;
      o.innerHTML = `${q.type === 'dictation' ? '<button type="button" class="audio-button" id="playAudio">🔊 Nghe câu</button>' : ''}<div class="input-answer"><textarea id="textAnswer" rows="${rows}" autocomplete="off" placeholder="${ph}" aria-label="Nhập câu trả lời"></textarea><button type="button" class="btn" id="checkText">Kiểm tra</button></div>`;
      if (q.type === 'dictation') $('#playAudio').onclick = () => speak(q.speak, 'vi-VN');
      $('#checkText').onclick = () => judgeText(q);
      $('#textAnswer').oninput = e => {
        const field = e.currentTarget;
        field.style.height = 'auto';
        field.style.height = `${Math.min(field.scrollHeight, 220)}px`;
        field.style.overflowY = field.scrollHeight > 220 ? 'auto' : 'hidden';
      };
      $('#textAnswer').onkeydown = e => {
        if (e.key === 'Enter' && !e.shiftKey) {
          e.preventDefault();
          judgeText(q);
        }
      };
      if (q.type === 'dictation') setTimeout(() => speak(q.speak, 'vi-VN'), 350);
    } else if (q.type === 'listen') {
      o.innerHTML = `<button type="button" class="audio-button" id="playAudio">🔊 Nghe từ</button><div class="choice-grid">${(q.pairs || [])
        .map((p, i) => `<button type="button" class="option" data-i="${i}">${p.text}</button>`)
        .join('')}</div>`;
      $('#playAudio').onclick = () => speak(q.speak, 'en-US');
      o.querySelectorAll('.option').forEach(b => {
        b.onclick = () => judgeChoice(q, +b.dataset.i, b);
      });
      setTimeout(() => speak(q.speak, 'en-US'), 350);
    } else if (q.type === 'order') {
      const words = [...(q.words || [])];
      shuffle(words);
      o.innerHTML = `<p class="drag-help">${q.letterMode ? 'Chạm hoặc kéo từng chữ theo đúng thứ tự' : 'Chạm hoặc kéo các từ vào ô bên dưới'}</p><div class="word-pool">${words
        .map(w => `<button type="button" draggable="true" class="word-chip" data-word="${w}">${w}</button>`)
        .join('')}</div><div class="drop-zone" id="sentenceZone">Thả từ vào đây</div><button type="button" class="btn" id="checkOrder">Kiểm tra</button>`;
      setupOrder(q);
    } else if (q.type === 'match') {
      o.innerHTML = `<p class="drag-help">Kéo thẻ bên trái sang đáp án bên phải, hoặc chọn lần lượt hai thẻ</p><div class="match-board"><div>${(q.pairs || [])
        .map((p, i) => `<button type="button" draggable="true" class="match-left" data-key="${i}">${p[0]}</button>`)
        .join('')}</div><div>${shuffle((q.pairs || []).map((p, i) => ({ v: p[1], key: i })))
        .map(x => `<button type="button" class="match-right" data-key="${x.key}">${x.v}</button>`)
        .join('')}</div></div><button type="button" class="btn" id="checkMatch">Kiểm tra</button>`;
      setupMatch(q);
    } else {
      o.innerHTML = (q.pairs || [])
        .map((p, i) => `<button type="button" class="option" data-i="${i}">${p.text}</button>`)
        .join('');
      o.querySelectorAll('button').forEach(b => {
        b.onclick = () => judgeChoice(q, +b.dataset.i, b);
      });
    }

    restoreAnswer(q);
  }

  /** Applies answer feedback, score updates, and wrong-answer tracking. */
  function done(q, ok) {
    if (answered) return;
    answered = true;
    remember(ok, true);
    sound(ok);
    if (ok) {
      score += 10;
      const s = typeof state === 'function' ? state() : null;
      if (s) {
        s.stars = (s.stars || 0) + 10;
        if (s.scores && subject in s.scores) s.scores[subject] = Math.min(100, s.scores[subject] + 2);
        if (typeof save === 'function') save(s);
      }
      if (typeof updateUI === 'function') updateUI();
      if (typeof confetti === 'function') confetti();
      if ($('#bankFeedback')) $('#bankFeedback').textContent = '🎉 Chính xác! +10 sao';
    } else {
      wrongItems.push(q);
      if ($('#bankFeedback')) $('#bankFeedback').textContent = '🤔 Chưa đúng, mình xem lại nhé!';
    }
    if ($('#showExplanation')?.checked && $('#bankExplanation')) {
      $('#bankExplanation').textContent = '💡 ' + (q.ex || '');
    }
    if ($('#sessionScore')) $('#sessionScore').textContent = score;
    if ($('#nextQuestion')) $('#nextQuestion').hidden = false;
  }

  /** Evaluates a selected choice and highlights the selected and correct options. */
  function judgeChoice(q, i, b) {
    if (answered) return;
    const picked = q.pairs?.[i];
    if (!picked) return;
    q._chosen = picked.text;
    q._correctDisplay = q.pairs.find(x => x.correct)?.text || '';
    const ok = Boolean(picked.correct);
    const bs = [...$('#bankOptions').querySelectorAll('.option')];
    bs.forEach(x => {
      x.disabled = true;
      x.classList.add('answer-locked');
      if (x !== b) x.classList.add('answer-muted');
    });
    b.classList.remove('answer-muted');
    b.classList.add(ok ? 'correct' : 'wrong');
    if (!ok) {
      const c = bs[q.pairs.findIndex(x => x.correct)];
      c?.classList.remove('answer-muted');
      c?.classList.add('correct');
    }
    done(q, ok);
  }

  /** Normalizes and checks typed answers, including dictation and fill-in questions. */
  function judgeText(q) {
    if (answered) return;
    const input = $('#textAnswer');
    const raw = input ? input.value : '';
    const v = normalize(raw);
    const correct = normalize(q.answer);
    const ok = Boolean(v) && v === correct;
    q._chosen = raw;
    q._correctDisplay = q.displayAnswer || q.speak || q.answer;
    if (input) {
      input.disabled = true;
      input.classList.add(ok ? 'input-correct' : 'input-wrong');
      if (!ok) {
        input.insertAdjacentHTML('afterend', `<small class="correct-text">Đáp án: ${q.displayAnswer || q.speak || q.answer}</small>`);
      }
    }
    done(q, ok);
  }

  /** Initializes the drag-and-drop or tap-to-order interaction for a question. */
  function setupOrder(q) {
    let selectedWords = [];
    const pool = $('.word-pool');
    const zone = $('#sentenceZone');
    if (!pool || !zone) return;

    /** Rebuilds the selected-word area and restores its removal handlers. */
    function redraw() {
      zone.innerHTML = selectedWords.length
        ? selectedWords.map((w, i) => `<button type="button" class="word-chip selected" data-i="${i}">${w}</button>`).join('')
        : 'Thả từ vào đây';
      zone.querySelectorAll('button').forEach(b => {
        b.onclick = () => {
          const w = selectedWords.splice(+b.dataset.i, 1)[0];
          const nb = document.createElement('button');
          nb.type = 'button';
          nb.className = 'word-chip';
          nb.draggable = true;
          nb.dataset.word = w;
          nb.textContent = w;
          pool.appendChild(nb);
          bind(nb);
          redraw();
        };
      });
    }

    /** Binds click and drag behavior to a word available for ordering. */
    function bind(b) {
      b.onclick = () => {
        selectedWords.push(b.dataset.word);
        b.remove();
        redraw();
      };
      b.ondragstart = e => e.dataTransfer.setData('text/plain', b.dataset.word);
    }

    pool.querySelectorAll('button').forEach(bind);
    zone.ondragover = e => e.preventDefault();
    zone.ondrop = e => {
      e.preventDefault();
      const w = e.dataTransfer.getData('text/plain');
      const b = [...pool.children].find(x => x.dataset.word === w);
      if (b) {
        selectedWords.push(w);
        b.remove();
        redraw();
      }
    };

    $('#checkOrder').onclick = () => {
      if (!selectedWords.length) {
        if ($('#bankFeedback')) $('#bankFeedback').textContent = '📝 Bé hãy chọn các chữ hoặc từ trước khi kiểm tra.';
        return;
      }
      q._chosen = q.letterMode ? selectedWords.join('') : selectedWords.join(' ');
      q._correctDisplay = q.answer;
      const chosen = q.letterMode ? q._chosen.toLowerCase().replace(/\s+/g, '') : normalize(q._chosen);
      const correct = q.letterMode ? String(q.answer).toLowerCase().replace(/\s+/g, '') : normalize(q.answer);
      document.querySelectorAll('.word-chip').forEach(x => {
        x.disabled = true;
      });
      done(q, chosen === correct);
    };
  }

  /** Initializes the drag-and-drop or tap-to-connect matching interaction. */
  function setupMatch(q) {
    let left = null;
    const matches = {};
    let checked = false;
    const board = document.querySelector('.match-board');
    if (!board) return;

    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.classList.add('match-lines');
    board.appendChild(svg);

    /** Redraws SVG connection lines for the current matching selections. */
    function draw() {
      svg.innerHTML = '';
      const br = board.getBoundingClientRect();
      Object.entries(matches).forEach(([l, r]) => {
        const le = board.querySelector(`.match-left[data-key="${l}"]`);
        const ri = board.querySelector(`.match-right[data-key="${r}"]`);
        if (!le || !ri) return;
        const a = le.getBoundingClientRect();
        const b = ri.getBoundingClientRect();
        const x1 = a.right - br.left;
        const y1 = a.top + a.height / 2 - br.top;
        const x2 = b.left - br.left;
        const y2 = b.top + b.height / 2 - br.top;
        const mid = (x1 + x2) / 2;
        const lineClass = checked
          ? (isMatchCorrect(l, r) ? 'result-correct' : 'result-wrong')
          : 'pending-line';
        const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        path.setAttribute('d', `M ${x1} ${y1} C ${mid} ${y1}, ${mid} ${y2}, ${x2} ${y2}`);
        path.setAttribute('class', `match-line ${lineClass}`);
        svg.appendChild(path);
      });
    }

    /** Compares a selected matching pair with the question's expected pair. */
    function isMatchCorrect(leftKey, rightKey) {
      const expected = q.pairs[Number(leftKey)]?.[1];
      const selected = q.pairs[Number(rightKey)]?.[1];
      if (typeof expected !== 'string' || typeof selected !== 'string') return false;
      return expected.trim().replace(/\s+/g, ' ') === selected.trim().replace(/\s+/g, ' ');
    }

    /** Adds or replaces a match and refreshes the board's connection lines. */
    function connect(leftKey, rightKey) {
      if (checked || leftKey === null || leftKey === '' || !q.pairs[Number(leftKey)] || !q.pairs[Number(rightKey)]) return;
      Object.keys(matches).forEach(key => {
        if (matches[key] === rightKey) delete matches[key];
      });
      matches[leftKey] = rightKey;
      board.querySelectorAll('.match-left,.match-right').forEach(button => button.classList.remove('paired'));
      board.querySelectorAll('.match-left').forEach(button => button.classList.remove('picked'));
      Object.entries(matches).forEach(([matchLeft, matchRight]) => {
        board.querySelector(`.match-left[data-key="${matchLeft}"]`)?.classList.add('paired');
        board.querySelector(`.match-right[data-key="${matchRight}"]`)?.classList.add('paired');
      });
      left = null;
      draw();
    }

    board.querySelectorAll('.match-left').forEach(b => {
      b.onclick = () => {
        if (checked) return;
        board.querySelectorAll('.match-left').forEach(x => x.classList.remove('picked'));
        b.classList.add('picked');
        left = b.dataset.key;
      };
      b.ondragstart = event => {
        if (checked) {
          event.preventDefault();
          return;
        }
        event.dataTransfer.setData('text/plain', b.dataset.key);
      };
    });

    board.querySelectorAll('.match-right').forEach(b => {
      b.ondragover = event => event.preventDefault();
      b.ondrop = event => {
        event.preventDefault();
        connect(event.dataTransfer.getData('text/plain'), b.dataset.key);
      };
      b.onclick = () => {
        if (checked || left === null) return;
        connect(left, b.dataset.key);
      };
    });

    window.addEventListener('resize', draw);

    $('#checkMatch').onclick = () => {
      if (checked) return;
      if (Object.keys(matches).length < q.pairs.length) {
        if ($('#bankFeedback')) $('#bankFeedback').textContent = '📝 Bé hãy nối đủ tất cả các cặp trước khi kiểm tra.';
        return;
      }
      checked = true;
      draw();
      board.querySelectorAll('.match-left,.match-right').forEach(x => {
        x.disabled = true;
      });
      q._chosen = Object.entries(matches)
        .map(([l, r]) => `${q.pairs[l][0]} → ${q.pairs[r][1]}`)
        .join('; ');
      q._correctDisplay = q.pairs.map(x => `${x[0]} → ${x[1]}`).join('; ');
      const allPairsCorrect = q.pairs.every((_, i) => isMatchCorrect(i, matches[i]));
      done(q, allPairsCorrect);
    };
  }

  /** Ends the active session and records its results, including timeouts. */
  function finish(timeout = false) {
    clearInterval(timer);
    if (!session.length) return;
    if ($('#subjectQuiz')) $('#subjectQuiz').hidden = true;
    const r = $('#resultCard');
    if (!r) return;
    r.hidden = false;

    const pct = Math.round((score / (session.length * 10)) * 100);
    const duration = Math.max(1, Math.round((Date.now() - startedAt) / 1000));
    const rightCount = Math.round(score / 10);

    const snapshots = session.map((q, i) => ({
      question: q.q,
      type: q.type || 'choice',
      chosen: answers[i]?.chosen || '',
      correctAnswer: answers[i]?.correctDisplay || (q.pairs?.find(x => x.correct)?.text || q.answer || q.ex || ''),
      correct: Boolean(answers[i]?.correct),
      explanation: q.ex || '',
      topic: q.topic || '',
      source: q
    }));

    if (typeof recordAttempt === 'function') {
      const topicLabel = examSchoolMode
        ? 'Đề luyện Đoàn Thị Điểm'
        : examMode
          ? 'Đề kiểm tra tổng hợp'
        : (selected === 'all' ? 'Tổng hợp' : (topics[selected]?.name || selected));
      recordAttempt(subject, topicLabel, session.length, rightCount, duration, wrongItems, snapshots);
    }

    r.innerHTML = `<span class="result-emoji">${timeout ? '⏰' : pct >= 80 ? '🏆' : pct >= 60 ? '🌟' : '💪'}</span><h2>${timeout ? 'Hết thời gian!' : 'Hoàn thành!'}</h2><p>Bé đúng <b>${rightCount}/${session.length}</b> câu, đạt <b>${pct}%</b> trong <b>${Math.floor(duration / 60)} phút ${duration % 60} giây</b>.</p><div class="attempt-review"><h3>Kiểm tra lại bài làm</h3>${session
      .map((q, i) => {
        const a = answers[i];
        return `<details class="review-item ${a?.correct ? 'review-ok' : 'review-bad'}"><summary><span>Câu ${i + 1}</span><b>${a?.correct ? '✓ Đúng' : '✕ Sai / Chưa làm'}</b><em>${q.q}</em></summary><p><strong>Bé trả lời:</strong> ${a?.chosen || 'Chưa trả lời'}</p><p><strong>Đáp án đúng:</strong> ${a?.correctDisplay || q.ex || ''}</p><p class="review-explain">💡 ${q.ex || ''}</p></details>`;
      })
      .join('')}</div><button type="button" class="btn" id="retry">Ôn lại</button><button type="button" class="btn yellow" id="topics">Chọn chủ đề khác</button>`;

    r.querySelector('#retry').onclick = () => {
      r.hidden = true;
      if ($('#subjectQuiz')) $('#subjectQuiz').hidden = false;
      build();
    };
    r.querySelector('#topics').onclick = () => {
      if ($('#quizSection')) $('#quizSection').hidden = true;
      $('.topic-section')?.scrollIntoView({ behavior: 'smooth' });
    };
  }

  /** Builds and starts a practice, mixed-exam, or school-specific exam session. */
  function launchSession(isExam = false, forDoanThiDiem = false) {
    examMode = isExam;
    examSchoolMode = forDoanThiDiem;
    if ($('#quizSection')) $('#quizSection').hidden = false;
    if ($('#resultCard')) $('#resultCard').hidden = true;
    if ($('#subjectQuiz')) $('#subjectQuiz').hidden = false;
    build();
    $('#quizSection')?.scrollIntoView({ behavior: 'smooth' });
  }

  $('#startPractice')?.addEventListener('click', () => launchSession(false));

  $('#nextQuestion')?.addEventListener('click', () => {
    if (idx < session.length - 1) {
      idx++;
      render();
    } else {
      const missing = answers.findIndex(x => x === null);
      if (missing >= 0) {
        idx = missing;
        render();
        if ($('#bankFeedback')) $('#bankFeedback').textContent = '📝 Bé còn câu chưa làm. Hãy hoàn thành câu này nhé!';
      } else {
        finish(false);
      }
    }
  });
});