const subjectNames = { math: 'Toán', vi: 'Tiếng Việt', en: 'Tiếng Anh', iq: 'IQ' };
const subjectFiles = { math: 'math.html', vi: 'vietnamese.html', en: 'english.html', iq: 'iq.html' };

/** Formats seconds as minutes and seconds for the study journal. */
function fmt(s = 0) {
  const m = Math.floor(s / 60);
  const r = s % 60;
  return m ? `${m} phút ${r} giây` : `${r} giây`;
}

/** Escapes user-provided text before inserting it into HTML. */
function esc(v = '') {
  return String(v).replace(/[&<>"']/g, x => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  }[x]));
}

/** Initializes journal filters, summary, and attempt list. */
document.addEventListener('DOMContentLoaded', () => {
  const d = typeof learningData === 'function' ? learningData() : { history: [] };
  const history = Array.isArray(d.history) ? d.history : [];
  const subject = document.querySelector('#historySubject');
  const range = document.querySelector('#historyRange');
  const search = document.querySelector('#historySearch');
  const list = document.querySelector('#historyList');
  const summary = document.querySelector('#historySummary');

  if (!list || !summary) return;

  /** Filters history by selected subject, date range, and topic search. */
  function filtered() {
    const now = Date.now();
    const rangeVal = range ? range.value : 'all';
    const days = rangeVal === 'today' ? 1 : (+rangeVal || 0);
    const subjVal = subject ? subject.value : 'all';
    const q = search ? search.value.trim().toLowerCase() : '';

    return history.filter(x => {
      const matchSubj = subjVal === 'all' || x.subject === subjVal;
      const matchTime = !days || (now - new Date(x.date).getTime() <= days * 86400000);
      const matchText = !q || String(x.topic || '').toLowerCase().includes(q);
      return matchSubj && matchTime && matchText;
    });
  }

  /** Rebuilds the journal summary and visible attempt cards. */
  function render() {
    const a = filtered();
    const questions = a.reduce((n, x) => n + (x.total || 0), 0);
    const correct = a.reduce((n, x) => n + (x.correct || 0), 0);
    const time = a.reduce((n, x) => n + (x.duration || 0), 0);

    summary.innerHTML = `<div class="summary-grid journal-summary"><article>📝<b>${a.length}</b><span>Lần thi</span></article><article>❓<b>${questions}</b><span>Tổng câu</span></article><article>✅<b>${questions ? Math.round((correct / questions) * 100) : 0}%</b><span>Độ chính xác</span></article><article>⏱️<b>${fmt(time)}</b><span>Thời gian</span></article></div>`;

    list.innerHTML = a.length
      ? a.map(x => `<article class="attempt-card"><div class="attempt-score ${x.score >= 80 ? 'high' : x.score >= 60 ? 'medium' : 'low'}">${x.score}%</div><div class="attempt-main"><small>${new Date(x.date).toLocaleString('vi-VN')}</small><h3>${subjectNames[x.subject] || esc(x.subject)} · ${esc(x.topic)}</h3><p>${x.correct}/${x.total} câu đúng · ${fmt(x.duration)}</p></div><div class="attempt-actions"><button type="button" class="view-attempt" data-id="${x.id}">Xem bài đã thi</button><a href="${subjectFiles[x.subject] || 'math.html'}">Ôn topic này</a></div></article>`).join('')
      : '<div class="empty-state">📭<h2>Chưa có lần thi phù hợp</h2><p>Hoàn thành một bài ôn để nhật ký bắt đầu ghi dữ liệu.</p></div>';

    list.querySelectorAll('.view-attempt').forEach(b => {
      b.onclick = () => openAttempt(+b.dataset.id);
    });
  }

  /** Opens a modal with the saved answers and explanations for one attempt. */
  function openAttempt(id) {
    const x = history.find(a => a.id === id);
    if (!x) return;
    const back = document.createElement('div');
    const modal = document.createElement('section');
    back.className = 'modal-backdrop';
    modal.className = 'attempt-modal';
    const questions = Array.isArray(x.questions) ? x.questions : [];

    modal.innerHTML = `<div class="attempt-modal-head"><div><small>${new Date(x.date).toLocaleString('vi-VN')}</small><h2>${subjectNames[x.subject] || esc(x.subject)} · ${esc(x.topic)}</h2><p>${x.correct}/${x.total} đúng · ${x.score}% · ${fmt(x.duration)}</p></div><button type="button" class="modal-close">×</button></div><div class="attempt-question-list">${
      questions.length
        ? questions.map((q, i) => `<details class="review-item ${q.correct ? 'review-ok' : 'review-bad'}"><summary><span>Câu ${i + 1}</span><b>${q.correct ? '✓ Đúng' : '✕ Sai'}</b><em>${esc(q.question)}</em></summary><p><strong>Bé trả lời:</strong> ${esc(q.chosen || 'Chưa trả lời')}</p><p><strong>Đáp án đúng:</strong> ${esc(q.correctAnswer)}</p><p class="review-explain">💡 ${esc(q.explanation)}</p></details>`).join('')
        : '<div class="legacy-attempt">Phiên thi này được lưu từ phiên bản cũ nên chưa có chi tiết từng câu. Các lần thi mới sẽ có đầy đủ.</div>'
    }</div><div class="attempt-modal-actions"><a class="btn" href="${subjectFiles[x.subject] || 'math.html'}">🔁 Ôn lại môn này</a><button type="button" class="btn yellow" id="closeAttempt">Đóng</button></div>`;

    document.body.append(back, modal);
    /** Removes the attempt modal and its backdrop. */
    const close = () => {
      back.remove();
      modal.remove();
    };
    back.onclick = close;
    modal.querySelector('.modal-close').onclick = close;
    modal.querySelector('#closeAttempt').onclick = close;
  }

  if (subject) subject.onchange = render;
  if (range) range.onchange = render;
  if (search) search.oninput = render;
  render();
});