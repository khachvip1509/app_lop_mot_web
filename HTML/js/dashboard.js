const labels = { math: 'Toán', vi: 'Tiếng Việt', en: 'Tiếng Anh', iq: 'IQ' };
const files = { math: 'math.html', vi: 'vietnamese.html', en: 'english.html', iq: 'iq.html' };

/**
 * Formats a duration in seconds as a localized minutes-and-seconds string.
 * @param {number} [s=0] Duration in seconds.
 * @returns {string} The formatted duration.
 */
function formatTime(s = 0) {
  const m = Math.floor(s / 60);
  const r = s % 60;
  return m ? `${m} phút ${r} giây` : `${r} giây`;
}

/**
 * Calculates attempt count, answer accuracy, and study time for one subject.
 * @param {Array<{subject: string, total: number, correct: number, duration: number}>} h Learning history.
 * @param {string} k Subject key.
 * @returns {{attempts: number, total: number, correct: number, rate: number, time: number}} Subject statistics.
 */
function subjectStats(h, k) {
  const a = h.filter(x => x.subject === k);
  const total = a.reduce((n, x) => n + x.total, 0);
  const correct = a.reduce((n, x) => n + x.correct, 0);
  return {
    attempts: a.length,
    total,
    correct,
    rate: total ? Math.round((correct / total) * 100) : 0,
    time: a.reduce((n, x) => n + x.duration, 0)
  };
}

/**
 * Escapes text for safe insertion into an HTML string.
 * @param {*} v Value to escape.
 * @returns {string} HTML-escaped text.
 */
function esc(v = '') {
  return String(v).replace(/[&<>"']/g, x => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  }[x]));
}

/**
 * Opens a modal containing the saved answers and explanations for an attempt.
 * @param {number|string} id Attempt identifier from the learning history.
 * @returns {void}
 */
function openAttemptDetails(id) {
  const d = learningData();
  const x = d.history.find(a => a.id === id);
  if (!x) return;
  const back = document.createElement('div');
  const modal = document.createElement('section');
  const qs = x.questions || [];
  back.className = 'modal-backdrop';
  modal.className = 'attempt-modal';
  modal.innerHTML = `<div class="attempt-modal-head"><div><small>${new Date(x.date).toLocaleString('vi-VN')}</small><h2>${labels[x.subject]} · ${esc(x.topic)}</h2><p>${x.correct}/${x.total} đúng · ${x.score}% · ${formatTime(x.duration)}</p></div><button class="modal-close">×</button></div><div>${
    qs.length
      ? qs.map((q, i) => `<details class="review-item ${q.correct ? 'review-ok' : 'review-bad'}"><summary><span>Câu ${i + 1}</span><b>${q.correct ? '✓ Đúng' : '✕ Sai'}</b><em>${esc(q.question)}</em></summary><p><strong>Bé trả lời:</strong> ${esc(q.chosen || 'Chưa trả lời')}</p><p><strong>Đáp án đúng:</strong> ${esc(q.correctAnswer)}</p><p class="review-explain">💡 ${esc(q.explanation)}</p></details>`).join('')
      : '<div class="legacy-attempt">Lần thi cũ chưa lưu chi tiết từng câu. Các lần thi từ V9 trở đi có đầy đủ.</div>'
  }</div><div class="attempt-modal-actions"><a class="btn" href="${files[x.subject]}">Ôn topic này</a><button class="btn yellow" id="closeAttempt">Đóng</button></div>`;
  document.body.append(back, modal);
  /**
   * Removes the attempt modal and its backdrop from the page.
   * @returns {void}
   */
  const close = () => {
    back.remove();
    modal.remove();
  };
  back.onclick = close;
  modal.querySelector('.modal-close').onclick = close;
  modal.querySelector('#closeAttempt').onclick = close;
}

/**
 * Renders the learner's level, achievements, overall progress, and subject stats.
 * @returns {void}
 */
function renderAchievements() {
  const el = document.querySelector('#achievementApp');
  if (!el) return;
  const d = learningData();
  const s = state();
  const xp = s.stars;
  const level = Math.floor(xp / 150) + 1;
  const pct = Math.min(100, Math.round(((xp - (level - 1) * 150) / 150) * 100));
  const h = d.history;
  const allQ = h.reduce((n, x) => n + x.total, 0);
  const allC = h.reduce((n, x) => n + x.correct, 0);
  const rate = allQ ? Math.round((allC / allQ) * 100) : 0;
  const time = h.reduce((n, x) => n + x.duration, 0);
  const best = h.length ? Math.max(...h.map(x => x.score)) : 0;
  const studiedSubjects = new Set(h.map(x => x.subject).filter(subject =>
    Object.prototype.hasOwnProperty.call(labels, subject)
  ));
  const journeySteps = [
    { icon: '📚', title: 'Bắt đầu ôn tập', description: 'Hoàn thành một bài ôn bất kỳ.', value: h.length ? 1 : 0, goal: 1 },
    { icon: '🧭', title: 'Khám phá đủ 4 môn', description: 'Thử sức Toán, Tiếng Việt, Tiếng Anh và IQ.', value: studiedSubjects.size, goal: 4 },
    { icon: '🚀', title: `Chạm Level ${level + 1}`, description: `Tích lũy ${level * 150} sao để lên cấp tiếp theo.`, value: xp % 150, goal: 150 }
  ];
  const nextJourneyStep = journeySteps.findIndex(step => step.value < step.goal);
  const rewards = [
    { icon: '📚', title: 'Bắt đầu hành trình', requirement: 'Hoàn thành bài ôn đầu tiên', unlocked: h.length > 0 },
    { icon: '🧭', title: 'Nhà khám phá', requirement: 'Học thử cả 4 môn', unlocked: studiedSubjects.size === 4 },
    { icon: '⭐', title: 'Chinh phục Level 2', requirement: 'Tích lũy 150 sao', unlocked: xp >= 150 },
    { icon: '🏅', title: 'Siêu sao học tập', requirement: 'Tích lũy 300 sao', unlocked: xp >= 300 }
  ];
  const unlockedRewards = rewards.filter(reward => reward.unlocked).length;

  el.innerHTML = `
    <div class="achievement-top">
      <article class="dash-card profile-card">
        <div class="profile-avatar-wrap">
          <div class="big-avatar">${d.profile.avatar ? `<img src="${d.profile.avatar}" alt="${esc(d.profile.name)}">` : '<span aria-hidden="true">👧</span>'}</div>
          <span class="profile-avatar-spark" aria-hidden="true">✦</span>
        </div>
        <div class="profile-info">
          <small class="profile-eyebrow">HỒ SƠ HỌC VIÊN</small>
          <h2>${esc(d.profile.name)}</h2>
          <div class="profile-meta">
            <span class="profile-class-chip">📚 Học sinh lớp 1</span>
            <span class="profile-level-chip">🏅 Level ${level}</span>
          </div>
        </div>
      </article>
      <article class="dash-card level-card">
        <div class="level-card-heading">
          <div>
            <small>TIẾN ĐỘ TÍCH LŨY</small>
            <h2>${xp}<span>⭐</span></h2>
          </div>
          <div class="level-emblem"><small>LEVEL</small><b>${level}</b></div>
        </div>
        <div class="level-progress" role="progressbar" aria-label="Tiến độ lên cấp" aria-valuenow="${xp % 150}" aria-valuemin="0" aria-valuemax="150"><i style="width:${pct}%"></i></div>
        <div class="level-card-footer"><span>${xp % 150}/150 sao</span><b>Còn ${150 - (xp % 150)} sao tới Level ${level + 1}</b></div>
      </article>
    </div>
    <div class="summary-grid"><article>⭐<b>${xp}</b><span>Tổng sao</span></article><article>📝<b>${h.length}</b><span>Lần ôn</span></article><article>✅<b>${allC}</b><span>Câu đúng</span></article><article>❌<b>${Object.values(d.wrong).flat().length}</b><span>Câu cần ôn</span></article></div>
    <div class="achievement-rich-grid"><article class="dash-card"><h2>📈 Tổng quan năng lực</h2><div class="achievement-metrics"><div><b>${rate}%</b><span>Độ chính xác</span></div><div><b>${best}%</b><span>Điểm cao nhất</span></div><div><b>${formatTime(time)}</b><span>Thời gian học</span></div><div><b>${allQ}</b><span>Câu đã làm</span></div></div></article><article class="dash-card"><h2>🎯 Cột mốc tiếp theo</h2><p>Còn <b>${150 - (xp % 150)} sao</b> để lên Level ${level + 1}.</p><div class="milestone-progress"><div class="level-progress" role="progressbar" aria-label="Tiến độ lên cấp" aria-valuenow="${xp % 150}" aria-valuemin="0" aria-valuemax="150"><i style="width:${pct}%"></i></div><small>${xp % 150}/150 sao</small></div><a class="btn achievement-link" href="#studyJournal">📔 Xem nhật ký học</a></article></div>
    <div class="achievement-journey-grid"><section class="dash-card"><div class="journey-heading"><div><small>LỘ TRÌNH CỦA BÉ</small><h2>🗺️ Từng bước chinh phục</h2></div><span class="journey-level">Level ${level}</span></div><ol class="journey-steps">${journeySteps.map((step, index) => {
    const value = Math.min(step.value, step.goal);
    const complete = value >= step.goal;
    const status = complete
      ? 'Hoàn thành'
      : index === nextJourneyStep
        ? 'Đang thực hiện'
        : value > 0
          ? 'Đã bắt đầu'
          : 'Sắp tới';
    const progress = Math.round((value / step.goal) * 100);
    return `<li class="journey-step ${complete ? 'is-complete' : index === nextJourneyStep ? 'is-active' : 'is-upcoming'}"><span class="journey-step-icon">${complete ? '✓' : step.icon}</span><div class="journey-step-content"><div class="journey-step-title"><h3>${step.title}</h3><span>${status}</span></div><p>${step.description}</p><div class="journey-step-progress"><div class="level-progress" role="progressbar" aria-label="${step.title}" aria-valuenow="${value}" aria-valuemin="0" aria-valuemax="${step.goal}"><i style="width:${progress}%"></i></div><small>${value}/${step.goal} ${index === 1 ? 'môn' : index === 2 ? 'sao' : 'bài'}</small></div></div></li>`;
  }).join('')}</ol></section><section class="dash-card"><div class="journey-heading"><div><small>PHẦN THƯỞNG</small><h2>🎁 Huy hiệu của bé</h2></div><span class="journey-level">${unlockedRewards}/${rewards.length}</span></div><p class="rewards-intro">Huy hiệu ảo sẽ tự mở khóa khi bé hoàn thành các cột mốc học tập.</p><div class="earned-rewards" role="list">${rewards.map(reward => `<article class="earned-reward ${reward.unlocked ? 'is-unlocked' : 'is-locked'}" role="listitem"><span aria-hidden="true">${reward.icon}</span><div><b>${reward.title}</b><small>${reward.unlocked ? 'Đã mở khóa' : reward.requirement}</small></div></article>`).join('')}</div></section></div><div class="dash-card"><h2>📚 Tiến độ theo môn</h2>${Object.keys(labels).map(k => {
    const x = subjectStats(h, k);
    return `<div class="subject-result"><div><b>${labels[k]}</b><span>${x.attempts} lần · ${x.correct}/${x.total} câu</span></div><div class="level-progress"><i style="width:${x.rate}%"></i></div><small>${x.rate}% chính xác</small></div>`;
  }).join('')}</div>`;
}

/**
 * Renders parent controls, learning summaries, recommendations, and attempt history.
 * @returns {void}
 */
function renderParent() {
  const el = document.querySelector('#parentApp');
  if (!el) return;
  const d = learningData();
  const h = d.history;
  const totalTime = h.reduce((n, x) => n + x.duration, 0);
  const totalQ = h.reduce((n, x) => n + x.total, 0);
  const correct = h.reduce((n, x) => n + x.correct, 0);
  const rate = totalQ ? Math.round((correct / totalQ) * 100) : 0;
  const weak = Object.keys(labels).map(k => [k, subjectStats(h, k)]).sort((a, b) => a[1].rate - b[1].rate)[0];

  el.innerHTML = `<div class="parent-admin dash-card"><div><small>TRUNG TÂM QUẢN LÝ</small><h2>⚙️ Cấu hình phụ huynh</h2><p>Thưởng sao, đặt lại sao và bảo vệ bằng mã PIN.</p></div><div class="admin-actions"><button id="rewardStars">⭐ Thưởng sao</button><button id="resetStars" class="danger">↺ Reset tổng sao</button><button id="changePin">🔐 Đổi PIN</button></div></div><div class="summary-grid"><article>📝<b>${h.length}</b><span>Lần ôn tập</span></article><article>⏱️<b>${formatTime(totalTime)}</b><span>Tổng thời gian</span></article><article>✅<b>${rate}%</b><span>Độ chính xác</span></article><article>❌<b>${Object.values(d.wrong).flat().length}</b><span>Câu đang sai</span></article></div><div class="parent-layout"><div class="dash-card"><h2>📈 Kết quả theo môn</h2>${Object.keys(labels).map(k => {
    const x = subjectStats(h, k);
    return `<div class="subject-result"><div><b>${labels[k]}</b><span>${x.attempts} lần · ${x.correct}/${x.total} câu · ${formatTime(x.time)}</span></div><div class="level-progress"><i style="width:${x.rate}%"></i></div><small>${x.rate}% chính xác</small></div>`;
  }).join('')}</div><div class="dash-card"><h2>💡 Gợi ý cho phụ huynh</h2><div class="recommendation">${h.length ? `Bé cần ưu tiên <b>${labels[weak[0]]}</b> (${weak[1].rate}% đúng).` : 'Chưa có lịch sử ôn tập.'}</div><h3>Câu sai cần ôn</h3>${Object.keys(labels).map(k => `<a class="wrong-link" href="wrong-review.html?subject=${k}">${labels[k]} <b>${(d.wrong[k] || []).length} câu →</b></a>`).join('')}</div></div><div class="dash-card"><div class="history-title"><h2>🕘 Lịch sử ôn tập</h2><a class="journal-link" href="achievements.html#studyJournal">Xem toàn bộ nhật ký →</a><button class="clear-history" id="clearHistory">Xóa lịch sử</button></div><div class="history-table"><div class="history-row history-head"><span>Thời gian</span><span>Môn / topic</span><span>Kết quả</span><span>Thời lượng</span><span>Thao tác</span></div>${
    h.slice(0, 10).map(x => `<div class="history-row"><span>${new Date(x.date).toLocaleString('vi-VN')}</span><span><b>${labels[x.subject]}</b><small>${esc(x.topic)}</small></span><span><b>${x.correct}/${x.total}</b> · ${x.score}%</span><span>${formatTime(x.duration)}</span><span class="history-actions"><button data-view="${x.id}">Xem bài</button><a href="${files[x.subject]}">Ôn topic</a></span></div>`).join('') || '<p>Chưa có dữ liệu.</p>'
  }</div></div>`;

  el.querySelectorAll('[data-view]').forEach(b => {
    b.onclick = () => openAttemptDetails(+b.dataset.view);
  });

  document.querySelector('#rewardStars').onclick = () => {
    const n = Number(prompt('Nhập số sao muốn thưởng (1–1000):', '50'));
    if (Number.isInteger(n) && n >= 1 && n <= 1000) {
      const st = state();
      st.stars += n;
      save(st);
      updateUI();
      alert(`Đã thưởng ${n} sao!`);
    }
  };

  document.querySelector('#resetStars').onclick = () => {
    if (confirm('Đặt tổng sao về 0? Lịch sử học vẫn được giữ lại.')) {
      const st = state();
      st.stars = 0;
      save(st);
      updateUI();
      alert('Đã reset tổng sao.');
    }
  };

  document.querySelector('#changePin').onclick = () => {
    const a = prompt('Nhập PIN mới (4–8 chữ số):');
    if (!/^\d{4,8}$/.test(a || '')) {
      alert('PIN phải gồm 4–8 chữ số.');
      return;
    }
    const b = prompt('Nhập lại PIN mới:');
    if (a !== b) {
      alert('PIN xác nhận không khớp.');
      return;
    }
    localStorage.setItem('hocvui_parent', JSON.stringify({ pin: a }));
    alert('Đã đổi PIN.');
  };

  document.querySelector('#clearHistory').onclick = () => {
    if (confirm('Xóa toàn bộ lịch sử?')) {
      const latest = learningData();
      latest.history = [];
      saveLearningData(latest);
      renderParent();
    }
  };
}

/**
 * Renders the wrong-answer review flow for the requested subject.
 * @returns {void}
 */
function renderWrong() {
  const el = document.querySelector('#wrongReviewApp');
  if (!el) return;
  const requestedSubject = new URLSearchParams(location.search).get('subject') || 'math';
  const normalizedSubject = requestedSubject === 'english' ? 'en' : requestedSubject;
  const subject = Object.prototype.hasOwnProperty.call(files, normalizedSubject) ? normalizedSubject : 'math';
  const d = learningData();
  const dataSubject = requestedSubject === 'english' && Array.isArray(d.wrong.english) ? 'english' : subject;
  const items = [...(d.wrong[dataSubject] || [])];
  let i = 0;
  let score = 0;

  if (!items.length) {
    el.innerHTML = `<div class="empty-state">🎉<h2>Không còn câu sai!</h2><a class="btn" href="${files[subject]}">Quay lại môn học</a></div>`;
    return;
  }

  /**
   * Renders the current review question, completion result, or unsupported-question fallback.
   * @returns {void}
   */
  function show() {
    if (i >= items.length) {
      el.innerHTML = `<div class="result-card"><span class="result-emoji">🏆</span><h2>Hoàn thành</h2><p>Sửa đúng ${score}/${items.length} câu.</p><button class="btn" onclick="location.reload()">Ôn phần còn lại</button></div>`;
      return;
    }
    const q = items[i];
    if (!Array.isArray(q.a) || !Number.isInteger(q.ok)) {
      el.innerHTML = `<div class="unsupported-review"><span>🧩</span><h2>${esc(q.q || 'Bài tương tác')}</h2><p>Đây là câu ${q.type === 'match' ? 'kéo nối' : q.type === 'order' ? 'sắp xếp' : q.type === 'dictation' ? 'nghe viết' : 'tương tác'}. Hãy ôn lại trong đúng topic để có đầy đủ giao diện.</p><a class="btn" href="${files[subject]}">Mở môn ${labels[subject]}</a><button class="btn yellow" id="skipWrong">Câu tiếp theo</button></div>`;
      document.querySelector('#skipWrong').onclick = () => {
        i++;
        show();
      };
      return;
    }

    el.innerHTML = `<div class="quiz-card"><div class="quiz-head"><span>${labels[subject]}</span><span>Câu ${i + 1}/${items.length}</span></div><h2>${esc(q.q)}</h2><div class="options">${q.a.map((a, j) => `<button class="option" data-i="${j}">${esc(a)}</button>`).join('')}</div><div class="quiz-feedback"></div><div class="explanation"></div></div>`;
    el.querySelectorAll('.option').forEach(b => {
      b.onclick = () => {
        const n = +b.dataset.i;
        const buttons = [...el.querySelectorAll('.option')];
        buttons.forEach(x => {
          x.disabled = true;
        });
        if (n === q.ok) {
          b.classList.add('correct');
          score++;
          const streak = markWrongReview(dataSubject, q.q, true);
          el.querySelector('.quiz-feedback').textContent = streak >= 2 ? '🎉 Đã nắm vững!' : '✅ Đúng! Cần đúng thêm 1 lần.';
          confetti();
        } else {
          b.classList.add('wrong');
          buttons[q.ok].classList.add('correct');
          markWrongReview(dataSubject, q.q, false);
          el.querySelector('.quiz-feedback').textContent = 'Mình xem lại nhé!';
        }
        el.querySelector('.explanation').textContent = '💡 ' + (q.ex || '');
        setTimeout(() => {
          i++;
          show();
        }, 1700);
      };
    });
  }

  show();
}

/**
 * Initializes every dashboard view present on the current page.
 * @returns {void}
 */
function initializeDashboard() {
  renderAchievements();
  renderParent();
  renderWrong();
}

document.addEventListener('DOMContentLoaded', initializeDashboard);
window.addEventListener('hocvui:profile-updated', renderAchievements);
