const STUDY_VISIBILITY_STORAGE_KEY = 'hocvui_study_visibility';
const SUBJECT_PAGE_KEYS = {
  'math.html': 'math',
  'vietnamese.html': 'vi',
  'english.html': 'english',
  'iq.html': 'iq',
  'music.html': 'music'
};

/** Loads parent-configured subject and topic visibility, defaulting to visible. */
window.getStudyVisibility = () => {
  try {
    const saved = JSON.parse(localStorage.getItem(STUDY_VISIBILITY_STORAGE_KEY) || '{}');
    const hiddenTopics = {};
    if (saved.hiddenTopics && typeof saved.hiddenTopics === 'object' && !Array.isArray(saved.hiddenTopics)) {
      Object.entries(saved.hiddenTopics).forEach(([subject, topics]) => {
        if (Array.isArray(topics)) hiddenTopics[subject] = topics.filter(topic => typeof topic === 'string');
      });
    }
    return {
      hiddenSubjects: Array.isArray(saved.hiddenSubjects)
        ? saved.hiddenSubjects.filter(subject => typeof subject === 'string')
        : [],
      hiddenTopics
    };
  } catch (error) {
    console.error('Không thể đọc cài đặt hiển thị môn học:', error);
    return { hiddenSubjects: [], hiddenTopics: {} };
  }
};

/** Saves the parent-configured subject and topic visibility. */
window.saveStudyVisibility = visibility => {
  if (!visibility || !Array.isArray(visibility.hiddenSubjects) || !visibility.hiddenTopics) {
    throw new TypeError('Cài đặt hiển thị môn học không hợp lệ.');
  }
  const hiddenTopics = {};
  Object.entries(visibility.hiddenTopics).forEach(([subject, topics]) => {
    if (Array.isArray(topics)) hiddenTopics[subject] = [...new Set(topics.filter(topic => typeof topic === 'string'))];
  });
  localStorage.setItem(STUDY_VISIBILITY_STORAGE_KEY, JSON.stringify({
    hiddenSubjects: [...new Set(visibility.hiddenSubjects.filter(subject => typeof subject === 'string'))],
    hiddenTopics
  }));
};

/** Checks whether a subject should be visible to the learner. */
window.isStudySubjectVisible = subject =>
  !window.getStudyVisibility().hiddenSubjects.includes(subject);

/** Checks whether a topic should be visible to the learner. */
window.isStudyTopicVisible = (subject, topic) => {
  const visibility = window.getStudyVisibility();
  return !visibility.hiddenSubjects.includes(subject) &&
    !(visibility.hiddenTopics[subject] || []).includes(topic);
};

/** Loads saved learner state and fills in defaults for missing values. */
function state() {
  return Object.assign(
    { stars: 120, badges: 3, streak: 5, scores: { math: 65, vi: 45, en: 30, iq: 55 } },
    JSON.parse(localStorage.getItem('hocvui_state') || '{}')
  );
}

/** Persists the learner state object in local storage. */
function save(s) {
  localStorage.setItem('hocvui_state', JSON.stringify(s));
}

/** Updates visible star counters from the saved learner state. */
function updateUI() {
  const s = state();
  document.querySelectorAll('[data-stars]').forEach(x => {
    x.textContent = s.stars;
  });
}

/** Displays a short confetti animation after a successful activity. */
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

/** Initializes the responsive navigation menu and closes it after navigation. */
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

/** Hides subject links and daily items disabled by the parent. */
function applyStudyVisibility() {
  const visibility = window.getStudyVisibility();
  const isVisible = subject => !visibility.hiddenSubjects.includes(subject);
  document.querySelectorAll('a[href]').forEach(link => {
    const page = link.href.split(/[?#]/)[0].split('/').pop().toLowerCase();
    const subject = SUBJECT_PAGE_KEYS[page];
    if (subject) link.hidden = !isVisible(subject);
  });
  document.querySelectorAll('.daily-items [data-subject]').forEach(item => {
    item.hidden = !isVisible(item.dataset.subject);
  });

  const dailySection = document.querySelector('.home-daily');
  if (!dailySection) return;
  const visibleSubjects = Object.values(SUBJECT_PAGE_KEYS).filter(isVisible);
  if (!visibleSubjects.length) {
    dailySection.hidden = true;
    return;
  }

  const dailyLink = dailySection.querySelector('a[href]');
  const dailyPage = dailyLink?.href.split(/[?#]/)[0].split('/').pop().toLowerCase();
  if (dailyLink && !isVisible(SUBJECT_PAGE_KEYS[dailyPage])) {
    const replacement = Object.entries(SUBJECT_PAGE_KEYS).find(([, subject]) => isVisible(subject));
    if (replacement) dailyLink.href = `pages/${replacement[0]}`;
  }
}

document.addEventListener('DOMContentLoaded', applyStudyVisibility);
window.addEventListener('storage', event => {
  if (event.key === STUDY_VISIBILITY_STORAGE_KEY || event.key === null) applyStudyVisibility();
});

/** Reads learning history and fills in defaults for older saved records. */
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

/** Saves the complete learning history and profile data. */
window.saveLearningData = d => localStorage.setItem('hocvui_learning', JSON.stringify(d));

/** Records a completed attempt and adds newly missed questions to review lists. */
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

/** Updates a missed question's review streak and archives it when mastered. */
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

/** Displays the saved learner name and avatar in profile controls. */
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

/** Opens the profile editor and saves profile changes from the modal. */
function openProfile() {
  const d = learningData();
  const back = document.createElement('div');
  const box = document.createElement('div');
  back.className = 'modal-backdrop';
  back.setAttribute('aria-hidden', 'true');
  box.className = 'profile-modal';
  box.setAttribute('role', 'dialog');
  box.setAttribute('aria-modal', 'true');
  box.setAttribute('aria-labelledby', 'profileModalTitle');
  box.innerHTML = `
    <button class="modal-close" type="button" aria-label="Đóng hồ sơ">×</button>
    <div class="profile-modal-heading">
      <span class="profile-modal-icon" aria-hidden="true">👋</span>
      <div>
        <small>HỒ SƠ HỌC VIÊN</small>
        <h2 id="profileModalTitle">Hồ sơ của bé</h2>
        <p>Để bé có một hồ sơ thật dễ thương nhé!</p>
      </div>
    </div>
    <div class="profile-avatar-section">
      <div class="avatar-preview" aria-label="Ảnh đại diện xem trước"></div>
      <label class="profile-upload">
        <span class="profile-upload-icon" aria-hidden="true">📷</span>
        <span class="profile-upload-copy"><b>Chọn ảnh đại diện</b><small id="profileUploadStatus">PNG hoặc JPG · tối đa 1.5 MB</small></span>
        <input type="file" id="avatarFile" accept="image/*">
      </label>
    </div>
    <div class="profile-form-field">
      <label for="profileName">Tên hiển thị</label>
      <input id="profileName" type="text" maxlength="40" autocomplete="name" placeholder="Nhập tên của bé">
      <small>Tên này sẽ xuất hiện trên các trang học tập.</small>
    </div>
    <p class="profile-modal-note">🔒 Ảnh chỉ được lưu trên thiết bị của gia đình.</p>
    <div class="profile-modal-actions">
      <button class="profile-cancel" id="cancelProfile" type="button">Hủy</button>
      <button class="btn" id="saveProfile" type="button">💾 Lưu hồ sơ</button>
    </div>`;
  const nameInput = box.querySelector('#profileName');
  nameInput.value = d.profile.name;
  document.body.append(back, box);

  let avatar = d.profile.avatar;
  const preview = box.querySelector('.avatar-preview');
  const uploadStatus = box.querySelector('#profileUploadStatus');
  const renderAvatarPreview = source => {
    preview.replaceChildren();
    if (!source) {
      preview.textContent = '👧';
      return;
    }
    const image = document.createElement('img');
    image.src = source;
    image.alt = 'Ảnh đại diện của bé';
    preview.appendChild(image);
  };
  renderAvatarPreview(avatar);

  /** Removes the profile editor and its backdrop. */
  const close = () => {
    back.remove();
    box.remove();
  };

  back.onclick = event => {
    if (event.target === back) close();
  };
  box.querySelector('.modal-close').onclick = close;
  box.querySelector('#cancelProfile').onclick = close;

  box.querySelector('#avatarFile').onchange = e => {
    const input = e.target;
    const f = input.files[0];
    if (!f) return;
    if (!f.type.startsWith('image/')) {
      uploadStatus.textContent = 'Vui lòng chọn tệp hình ảnh.';
      input.value = '';
      return;
    }
    if (f.size > 1500000) {
      uploadStatus.textContent = 'Ảnh quá lớn. Hãy chọn ảnh dưới 1.5 MB.';
      input.value = '';
      return;
    }
    uploadStatus.textContent = 'Đang tải ảnh xem trước…';
    const r = new FileReader();
    r.onload = () => {
      if (typeof r.result !== 'string') {
        uploadStatus.textContent = 'Không đọc được ảnh. Hãy thử tệp khác.';
        return;
      }
      avatar = r.result;
      renderAvatarPreview(avatar);
      uploadStatus.textContent = f.name;
    };
    r.onerror = () => {
      uploadStatus.textContent = 'Không đọc được ảnh. Hãy thử tệp khác.';
    };
    r.readAsDataURL(f);
  };

  box.querySelector('#saveProfile').onclick = () => {
    const latest = learningData();
    latest.profile.name = nameInput.value.trim() || 'Bé An';
    latest.profile.avatar = avatar;
    saveLearningData(latest);
    close();
    initProfile();
    window.dispatchEvent(new Event('hocvui:profile-updated'));
  };

  nameInput.focus();
}

document.addEventListener('DOMContentLoaded', initProfile);
/** Refreshes profile details when another tab changes learning data. */
window.addEventListener('storage', e => {
  if (e.key === 'hocvui_learning' || e.key === null) initProfile();
});

/** Loads parent-configured entertainment availability and daily limits. */
window.getEntertainmentConfig = () =>
  Object.assign(
    { enabled: true, coloring: true, connect: true, dailyMinutes: 20 },
    JSON.parse(localStorage.getItem('hocvui_entertainment') || '{}')
  );
/** Persists parent-configured entertainment options. */
window.saveEntertainmentConfig = c => localStorage.setItem('hocvui_entertainment', JSON.stringify(c));

/** Returns today's entertainment usage, ignoring records from earlier dates. */
window.getEntertainmentUsage = () => {
  const key = new Date().toISOString().slice(0, 10);
  const raw = JSON.parse(localStorage.getItem('hocvui_ent_usage') || '{}');
  return { key, minutes: raw.key === key ? (raw.minutes || 0) : 0 };
};
/** Saves today's accumulated entertainment minutes. */
window.saveEntertainmentUsage = minutes =>
  localStorage.setItem('hocvui_ent_usage', JSON.stringify({ key: new Date().toISOString().slice(0, 10), minutes }));