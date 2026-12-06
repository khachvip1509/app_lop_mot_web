document.addEventListener('DOMContentLoaded', () => {
  const topics = window.SUBJECT_BANK || {};
  const subject = document.body.dataset.subject || 'vi';
  const topicColor = document.body.dataset.color || '#6c5ce7';

  let selected = 'all';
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

  const $ = s => document.querySelector(s);
  const grid = $('#topicGrid');
  const all = () =>
    Object.values(topics).flatMap(t => (t.questions || []).map(q => ({ ...q, topic: t.name })));
  const total = all().length;

  if ($('#questionTotal')) $('#questionTotal').textContent = total;
  if ($('#bankSummary')) {
    $('#bankSummary').textContent = `${total} câu hỏi · ${Object.keys(topics).length} chủ đề · có bài nghe, điền chữ và kéo thả`;
  }

  if (grid) {
    grid.innerHTML =
      `<button type="button" class="topic-tile active" data-topic="all" style="--topic:#6c5ce7"><span>🌈</span><h3>Tổng hợp</h3><p>Trộn câu hỏi từ mọi chủ đề</p><b>${total} câu</b></button>` +
      Object.entries(topics)
        .map(
          ([k, t]) =>
            `<button type="button" class="topic-tile" data-topic="${k}" style="--topic:${topicColor}"><span>${t.icon || '📘'}</span><h3>${t.name}</h3><p>${t.desc || ''}</p><b>${(t.questions || []).length} câu</b></button>`
        )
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

  function shuffle(a) {
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function normalize(s = '') {
    return String(s).toLowerCase().trim().replace(/[.,!?]/g, '').replace(/\s+/g, ' ');
  }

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

  function startTimer() {
    clearInterval(timer);
    remaining = +($('#timeLimit')?.value || 0);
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

  function updateTimer() {
    const e = $('#countdown');
    if (!e) return;
    e.textContent =
      remaining > 0
        ? `⏱ ${String(Math.floor(remaining / 60)).padStart(2, '0')}:${String(remaining % 60).padStart(2, '0')}`
        : '⏱ Không giới hạn';
    e.classList.toggle('timer-danger', remaining > 0 && remaining <= 60);
  }

  function build() {
    let pool =
      selected === 'all'
        ? all()
        : (topics[selected]?.questions || []).map(q => ({ ...q, topic: topics[selected]?.name || selected }));

    if ($('#shuffleQuestions')?.checked) shuffle(pool);
    const reqCount = +($('#questionCount')?.value || 10);
    const count = Math.min(Math.max(1, reqCount), pool.length);

    session = pool.slice(0, count).map(q => {
      if (q.a) {
        const pairs = q.a.map((text, i) => ({ text, correct: i === q.ok }));
        if ($('#shuffleAnswers')?.checked) shuffle(pairs);
        return { ...q, pairs };
      }
      return { ...q };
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

  function base(q) {
    answered = answers[idx] !== null;
    visited[idx] = true;
    renderNavigator();
    if ($('#sessionTopic')) $('#sessionTopic').textContent = q.topic || '';
    if ($('#sessionCount')) $('#sessionCount').textContent = `Câu ${idx + 1}/${session.length}`;
    if ($('#bankCount')) $('#bankCount').textContent = `Câu ${idx + 1}/${session.length}`;
    if ($('#sessionBar')) $('#sessionBar').style.setProperty('--p', ((idx + 1) / session.length) * 100 + '%');
    if ($('#sessionScore')) $('#sessionScore').textContent = score;
    if ($('#bankQuestion')) $('#bankQuestion').textContent = q.q || '';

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

  function remember(correct, value) {
    const q = session[idx];
    answers[idx] = {
      correct,
      value,
      question: q.q,
      chosen: q._chosen || '',
      correctDisplay: q._correctDisplay || (q.pairs?.find(x => x.correct)?.text || q.answer || '')
    };
    renderNavigator();
  }

  function restoreAnswer(q) {
    const a = answers[idx];
    if (!a) return;
    answered = true;
    document.querySelectorAll('#bankOptions button,#bankOptions input').forEach(x => {
      x.disabled = true;
    });
    if ($('#bankFeedback')) {
      $('#bankFeedback').textContent = a.correct ? '✅ Câu này đã trả lời đúng.' : '❌ Câu này đã trả lời sai.';
    }
    if ($('#nextQuestion')) $('#nextQuestion').hidden = false;
  }

  function render() {
    const q = session[idx];
    if (!q) return;
    base(q);
    const o = $('#bankOptions');
    if (!o) return;

    if (q.type === 'input' || q.type === 'dictation') {
      o.innerHTML = `${q.type === 'dictation' ? '<button type="button" class="audio-button" id="playAudio">🔊 Nghe câu</button>' : ''}<div class="input-answer"><input id="textAnswer" autocomplete="off" placeholder="${q.type === 'input' ? 'Điền chữ còn thiếu' : 'Gõ lại câu bé vừa nghe'}"><button type="button" class="btn" id="checkText">Kiểm tra</button></div>`;
      if (q.type === 'dictation') $('#playAudio').onclick = () => speak(q.speak, 'vi-VN');
      $('#checkText').onclick = () => judgeText(q);
      $('#textAnswer').onkeydown = e => {
        if (e.key === 'Enter') judgeText(q);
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
      o.innerHTML = `<p class="drag-help">Chọn một thẻ bên trái rồi chọn nghĩa/hình bên phải</p><div class="match-board"><div>${(q.pairs || [])
        .map((p, i) => `<button type="button" class="match-left" data-key="${i}">${p[0]}</button>`)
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

  function done(q, ok) {
    if (answered) return;
    answered = true;
    remember(ok, true);
    sound(ok);
    if (ok) {
      score += 10;
      const s = state();
      s.stars += 10;
      if (s.scores && subject in s.scores) s.scores[subject] = Math.min(100, s.scores[subject] + 2);
      save(s);
      updateUI();
      confetti();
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

  function judgeText(q) {
    if (answered) return;
    const input = $('#textAnswer');
    const raw = input ? input.value : '';
    const v = normalize(raw);
    const correct = normalize(q.answer);
    const ok = v === correct;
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

  function setupOrder(q) {
    let selectedWords = [];
    const pool = $('.word-pool');
    const zone = $('#sentenceZone');
    if (!pool || !zone) return;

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

  function setupMatch(q) {
    let left = null;
    const matches = {};
    let checked = false;
    const board = document.querySelector('.match-board');
    if (!board) return;

    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.classList.add('match-lines');
    board.appendChild(svg);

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
        const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        path.setAttribute('d', `M ${x1} ${y1} C ${mid} ${y1}, ${mid} ${y2}, ${x2} ${y2}`);
        path.setAttribute('class', `match-line ${checked ? (l === r ? 'result-correct' : 'result-wrong') : 'pending-line'}`);
        svg.appendChild(path);
      });
    }

    board.querySelectorAll('.match-left').forEach(b => {
      b.onclick = () => {
        if (checked) return;
        board.querySelectorAll('.match-left').forEach(x => x.classList.remove('picked'));
        b.classList.add('picked');
        left = b.dataset.key;
      };
    });

    board.querySelectorAll('.match-right').forEach(b => {
      b.onclick = () => {
        if (checked || left === null) return;
        Object.keys(matches).forEach(k => {
          if (matches[k] === b.dataset.key) delete matches[k];
        });
        matches[left] = b.dataset.key;
        board.querySelectorAll('.match-left,.match-right').forEach(x => x.classList.remove('paired'));
        Object.entries(matches).forEach(([l, r]) => {
          board.querySelector(`.match-left[data-key="${l}"]`)?.classList.add('paired');
          board.querySelector(`.match-right[data-key="${r}"]`)?.classList.add('paired');
        });
        left = null;
        draw();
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
      done(q, q.pairs.every((_, i) => matches[i] === String(i)));
    };
  }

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
      recordAttempt(
        subject,
        selected === 'all' ? 'Tổng hợp' : (topics[selected]?.name || selected),
        session.length,
        rightCount,
        duration,
        wrongItems,
        snapshots
      );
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

  $('#startPractice')?.addEventListener('click', () => {
    if ($('#quizSection')) $('#quizSection').hidden = false;
    if ($('#resultCard')) $('#resultCard').hidden = true;
    if ($('#subjectQuiz')) $('#subjectQuiz').hidden = false;
    build();
    $('#quizSection')?.scrollIntoView({ behavior: 'smooth' });
  });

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