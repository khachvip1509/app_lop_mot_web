function state() {
  return Object.assign(
    { stars: 120, badges: 3, streak: 5, scores: { math: 65, vi: 45, en: 30, iq: 55 } },
    JSON.parse(localStorage.getItem('hocvui_state') || '{}')
  );
}

function save(s) {
  localStorage.setItem('hocvui_state', JSON.stringify(s));
}

function updateUI() {
  const s = state();
  document.querySelectorAll('[data-stars]').forEach(x => {
    x.textContent = s.stars;
  });
}

function confetti() {
  for (let i = 0; i < 25; i++) {
    const c = document.createElement('i');
    c.className = 'confetti';
    c.style.setProperty('--c', ['#ff6ba6', '#ffc83d', '#32c786', '#43bdf0', '#6c5ce7'][i % 5]);
    c.style.setProperty('--x', (Math.random() * 400 - 200) + 'px');
    c.style.setProperty('--y', (Math.random() * -350 + 150) + 'px');
    document.body.appendChild(c);
    setTimeout(() => c.remove(), 1100);
  }
}

document.addEventListener('DOMContentLoaded', updateUI);

document.addEventListener('DOMContentLoaded', () => {
  const menu = document.querySelector('.menu');
  const links = document.querySelector('.links');
  if (!menu || !links) return;

  menu.setAttribute('aria-expanded', 'false');
  menu.addEventListener('click', () => {
    const expanded = links.classList.toggle('open');
    menu.setAttribute('aria-expanded', String(expanded));
  });
  links.addEventListener('click', event => {
    if (!event.target.closest('a')) return;
    links.classList.remove('open');
    menu.setAttribute('aria-expanded', 'false');
  });
});

window.learningData = () => {
  const d = JSON.parse(
    localStorage.getItem('hocvui_learning') ||
      '{"profile":{"name":"Bé An","avatar":""},"history":[],"wrong":{},"wrongArchive":{},"masteredWrong":{}}'
  );
  d.profile = Object.assign({ name: 'Bé An', avatar: '' }, d.profile);
  d.history = d.history || [];
  d.wrong = d.wrong || {};
  d.wrongArchive = d.wrongArchive || {};
  d.masteredWrong = d.masteredWrong || {};
  return d;
};

window.saveLearningData = d => localStorage.setItem('hocvui_learning', JSON.stringify(d));

window.recordAttempt = function (subject, topic, total, correct, duration, wrong = [], questions = []) {
  const d = learningData();
  d.wrongArchive = d.wrongArchive || {};
  d.masteredWrong = d.masteredWrong || {};
  d.history.unshift({
    id: Date.now(),
    date: new Date().toISOString(),
    subject,
    topic,
    total,
    correct,
    duration,
    score: total ? Math.round((correct / total) * 100) : 0,
    questions
  });
  d.history = d.history.slice(0, 100);
  d.wrong[subject] = d.wrong[subject] || [];
  d.wrongArchive[subject] = d.wrongArchive[subject] || [];
  (wrong || []).forEach(q => {
    const packed = { ...q, firstWrongAt: new Date().toISOString(), reviewCorrect: 0 };
    if (!d.wrong[subject].some(x => x.q === q.q)) d.wrong[subject].push(packed);
    if (!d.wrongArchive[subject].some(x => x.q === q.q)) d.wrongArchive[subject].push(packed);
  });
  saveLearningData(d);
};

window.markWrongReview = function (subject, q, isCorrect) {
  const d = learningData();
  d.wrongArchive = d.wrongArchive || {};
  d.masteredWrong = d.masteredWrong || {};
  d.wrong[subject] = d.wrong[subject] || [];
  d.masteredWrong[subject] = d.masteredWrong[subject] || [];
  const item = d.wrong[subject].find(x => x.q === q);
  if (!item) return 0;
  if (isCorrect) {
    item.reviewCorrect = (item.reviewCorrect || 0) + 1;
    item.lastReviewedAt = new Date().toISOString();
    if (item.reviewCorrect >= 2) {
      d.wrong[subject] = d.wrong[subject].filter(x => x.q !== q);
      d.masteredWrong[subject].push({ ...item, masteredAt: new Date().toISOString() });
    }
  } else {
    item.reviewCorrect = 0;
    item.lastReviewedAt = new Date().toISOString();
  }
  saveLearningData(d);
  return item.reviewCorrect || 0;
};

function initProfile() {
  const d = learningData();
  const s = state();
  document.querySelectorAll('.profile-pill').forEach(p => {
    p.innerHTML = `<span class="nav-avatar">${d.profile.avatar ? `<img src="${d.profile.avatar}" alt="">` : '👧'}</span><span class="nav-name"></span> · ⭐ <span data-stars>${s.stars}</span>`;
    p.querySelector('.nav-name').textContent = d.profile.name;
    p.style.cursor = 'pointer';
    p.onclick = openProfile;
  });
}

function openProfile() {
  const d = learningData();
  const back = document.createElement('div');
  const box = document.createElement('div');
  back.className = 'modal-backdrop';
  box.className = 'profile-modal';
  box.innerHTML = `<button class="modal-close">×</button><h2>👋 Hồ sơ của Bé</h2><div class="avatar-preview">${d.profile.avatar ? `<img src="${d.profile.avatar}" alt="">` : '👧'}</div><label>Tên hiển thị<input id="profileName"></label><label class="upload-label">📷 Chọn ảnh đại diện<input type="file" id="avatarFile" accept="image/*"></label><small>Ảnh được lưu trên thiết bị, không tải lên máy chủ.</small><button class="btn" id="saveProfile">Lưu hồ sơ</button>`;
  box.querySelector('#profileName').value = d.profile.name;
  document.body.append(back, box);

  const close = () => {
    back.remove();
    box.remove();
  };

  back.onclick = close;
  box.querySelector('.modal-close').onclick = close;

  let avatar = d.profile.avatar;
  box.querySelector('#avatarFile').onchange = e => {
    const f = e.target.files[0];
    if (!f) return;
    if (f.size > 1500000) {
      alert('Vui lòng chọn ảnh dưới 1.5 MB');
      return;
    }
    const r = new FileReader();
    r.onload = () => {
      avatar = r.result;
      box.querySelector('.avatar-preview').innerHTML = `<img src="${avatar}" alt="">`;
    };
    r.readAsDataURL(f);
  };

  box.querySelector('#saveProfile').onclick = () => {
    const latest = learningData();
    latest.profile.name = box.querySelector('#profileName').value.trim() || 'Bé An';
    latest.profile.avatar = avatar;
    saveLearningData(latest);
    close();
    initProfile();
  };
}

document.addEventListener('DOMContentLoaded', initProfile);
window.addEventListener('storage', e => {
  if (e.key === 'hocvui_learning' || e.key === null) initProfile();
});

window.getEntertainmentConfig = () =>
  Object.assign(
    { enabled: true, coloring: true, connect: true, dailyMinutes: 20 },
    JSON.parse(localStorage.getItem('hocvui_entertainment') || '{}')
  );
window.saveEntertainmentConfig = c => localStorage.setItem('hocvui_entertainment', JSON.stringify(c));
window.getEntertainmentUsage = () => {
  const key = new Date().toISOString().slice(0, 10);
  const raw = JSON.parse(localStorage.getItem('hocvui_ent_usage') || '{}');
  return { key, minutes: raw.key === key ? (raw.minutes || 0) : 0 };
};
window.saveEntertainmentUsage = minutes =>
  localStorage.setItem('hocvui_ent_usage', JSON.stringify({ key: new Date().toISOString().slice(0, 10), minutes }));