document.addEventListener('DOMContentLoaded', () => {
  const topics = window.MATH_TOPICS || {};
  let selected = 'all';
  let session = [];
  let idx = 0;
  let score = 0;
  let answered = false;
  let startedAt = 0;
  let wrongItems = [];

  const grid = document.querySelector('#topicGrid');
  const allQuestions = () =>
    Object.values(topics).flatMap(t => (t.questions || []).map(q => ({ ...q, topic: t.name })));
  const total = allQuestions().length;

  const totalEl = document.querySelector('#questionTotal');
  const summaryEl = document.querySelector('#bankSummary');
  if (totalEl) totalEl.textContent = total;
  if (summaryEl) summaryEl.textContent = `${total} câu hỏi · ${Object.keys(topics).length} chủ đề · có lời giải ngắn`;

  if (grid) {
    grid.innerHTML =
      `<button class="topic-tile active" data-topic="all" style="--topic:#6c5ce7"><span>🌈</span><h3>Tổng hợp</h3><p>Trộn câu hỏi từ mọi chủ đề</p><b>${total} câu</b></button>` +
      Object.entries(topics)
        .map(
          ([k, t]) =>
            `<button class="topic-tile" data-topic="${k}" style="--topic:${t.color || '#6c5ce7'}"><span>${t.icon || '📘'}</span><h3>${t.name}</h3><p>${t.desc || ''}</p><b>${(t.questions || []).length} câu</b></button>`
        )
        .join('');

    grid.querySelectorAll('button').forEach(b => {
      b.onclick = () => {
        grid.querySelectorAll('button').forEach(x => x.classList.remove('active'));
        b.classList.add('active');
        selected = b.dataset.topic;
        const nameEl = document.querySelector('#selectedTopicName');
        if (nameEl) nameEl.textContent = selected === 'all' ? 'Ôn tập tổng hợp' : (topics[selected]?.name || selected);
        document.querySelector('#practice')?.scrollIntoView({ behavior: 'smooth' });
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

  function build() {
    let pool =
      selected === 'all'
        ? allQuestions()
        : (topics[selected]?.questions || []).map(q => ({ ...q, topic: topics[selected]?.name || selected }));

    if (document.querySelector('#shuffleQuestions')?.checked) shuffle(pool);
    const reqCount = +(document.querySelector('#questionCount')?.value || 10);
    const count = Math.min(Math.max(1, reqCount), pool.length);

    session = pool.slice(0, count).map(q => {
      const pairs = (q.a || []).map((text, i) => ({ text, correct: i === q.ok }));
      if (document.querySelector('#shuffleAnswers')?.checked) shuffle(pairs);
      return { ...q, pairs };
    });

    idx = 0;
    score = 0;
    wrongItems = [];
    startedAt = Date.now();
    if (!session.length) return;
    render();
  }

  function render() {
    answered = false;
    const q = session[idx];
    if (!q) return;
    const pct = ((idx + 1) / session.length) * 100;
    document.querySelector('#sessionTopic').textContent = q.topic;
    document.querySelector('#sessionCount').textContent = `Câu ${idx + 1}/${session.length}`;
    document.querySelector('#bankCount').textContent = `Câu ${idx + 1}/${session.length}`;
    document.querySelector('#sessionBar').style.setProperty('--p', pct + '%');
    document.querySelector('#sessionScore').textContent = score;
    document.querySelector('#bankQuestion').textContent = q.q;
    document.querySelector('#bankFeedback').textContent = '';
    document.querySelector('#bankExplanation').textContent = '';
    document.querySelector('#nextQuestion').hidden = true;

    const opts = document.querySelector('#bankOptions');
    opts.innerHTML = q.pairs.map((p, i) => `<button class="option" data-i="${i}">${p.text}</button>`).join('');
    opts.querySelectorAll('button').forEach(b => {
      b.onclick = () => answer(+b.dataset.i, b);
    });
  }

  function answer(i, b) {
    if (answered) return;
    answered = true;
    const q = session[idx];
    const picked = q.pairs[i];
    const correct = Boolean(picked && picked.correct);
    const buttons = [...document.querySelector('#bankOptions').children];

    if (correct) {
      b.classList.add('correct');
      score += 10;
      const s = state();
      s.stars += 10;
      s.scores.math = Math.min(100, (s.scores.math || 0) + 2);
      save(s);
      updateUI();
      confetti();
      document.querySelector('#bankFeedback').textContent = '🎉 Chính xác! +10 sao';
    } else {
      b.classList.add('wrong');
      const rightIdx = q.pairs.findIndex(x => x.correct);
      if (rightIdx >= 0 && buttons[rightIdx]) buttons[rightIdx].classList.add('correct');
      wrongItems.push({
        ...q,
        chosen: picked?.text || '',
        correctAnswer: q.pairs[rightIdx]?.text || '',
        explanation: q.ex || ''
      });
      document.querySelector('#bankFeedback').textContent = '🤔 Chưa đúng, mình xem lại nhé!';
    }

    if (document.querySelector('#showExplanation')?.checked) {
      document.querySelector('#bankExplanation').textContent = '💡 ' + (q.ex || '');
    }
    document.querySelector('#sessionScore').textContent = score;
    document.querySelector('#nextQuestion').hidden = false;
  }

  function finish() {
    document.querySelector('#mathBankQuiz').hidden = true;
    const r = document.querySelector('#resultCard');
    r.hidden = false;
    const pct = session.length ? Math.round((score / (session.length * 10)) * 100) : 0;
    const duration = Math.max(1, Math.round((Date.now() - startedAt) / 1000));
    const rightCount = Math.round(score / 10);

    if (typeof recordAttempt === 'function') {
      recordAttempt(
        'math',
        selected === 'all' ? 'Tổng hợp' : (topics[selected]?.name || selected),
        session.length,
        rightCount,
        duration,
        wrongItems,
        session.map(q => ({
          question: q.q,
          correct: !wrongItems.some(w => w.q === q.q),
          chosen: wrongItems.find(w => w.q === q.q)?.chosen || q.pairs.find(p => p.correct)?.text || '',
          correctAnswer: q.pairs.find(p => p.correct)?.text || '',
          explanation: q.ex || ''
        }))
      );
    }

    r.innerHTML = `<span class="result-emoji">${pct >= 80 ? '🏆' : pct >= 60 ? '🌟' : '💪'}</span><h2>Hoàn thành!</h2><p>Bé đúng <b>${rightCount}/${session.length}</b> câu và đạt <b>${pct}%</b>.</p><button class="btn" id="retry">Ôn lại chủ đề</button><button class="btn yellow" id="backTopics">Chọn chủ đề khác</button>`;
    r.querySelector('#retry').onclick = () => {
      r.hidden = true;
      document.querySelector('#mathBankQuiz').hidden = false;
      build();
    };
    r.querySelector('#backTopics').onclick = () => {
      document.querySelector('#mathQuizSection').hidden = true;
      document.querySelector('.topic-section')?.scrollIntoView({ behavior: 'smooth' });
    };
  }

  document.querySelector('#startPractice')?.addEventListener('click', () => {
    document.querySelector('#mathQuizSection').hidden = false;
    document.querySelector('#resultCard').hidden = true;
    document.querySelector('#mathBankQuiz').hidden = false;
    build();
    document.querySelector('#mathQuizSection')?.scrollIntoView({ behavior: 'smooth' });
  });

  document.querySelector('#nextQuestion')?.addEventListener('click', () => {
    if (idx < session.length - 1) {
      idx++;
      render();
    } else {
      finish();
    }
  });

  document.querySelector('#loadApi')?.addEventListener('click', async () => {
    const status = document.querySelector('#apiStatus');
    const btn = document.querySelector('#loadApi');
    btn.disabled = true;
    status.textContent = 'Đang kết nối MyMathKid...';
    try {
      const res = await fetch('https://www.mymathkid.com/api/v1/generate?op=addition&count=10&seed=' + Date.now(), {
        signal: AbortSignal.timeout(7000)
      });
      if (!res.ok) throw new Error('HTTP ' + res.status);
      const data = await res.json();
      status.textContent = '✅ API hoạt động. Đã nhận dữ liệu worksheet; ngân hàng nội bộ vẫn là nguồn chính để bảo đảm tiếng Việt và đúng lớp 1.';
      console.log('MyMathKid API response', data);
    } catch (e) {
      status.textContent = '⚠️ Không tải được API (CORS/mất mạng/rate limit). Website vẫn hoạt động đầy đủ bằng ngân hàng nội bộ.';
    } finally {
      btn.disabled = false;
    }
  });
});