const DISPLAY_SETTINGS_SUBJECTS = [
  { key: 'math', name: 'Toán', icon: '🔢', sources: ['../js/math-bank.js', '../js/dtd-math-bank.js'], globalName: 'MATH_TOPICS' },
  { key: 'vi', name: 'Tiếng Việt', icon: '📖', sources: ['../js/vietnamese-bank.js'], globalName: 'SUBJECT_BANK' },
  { key: 'english', name: 'Tiếng Anh', icon: '🔤', sources: ['../js/english-bank.js'], globalName: 'SUBJECT_BANK' },
  { key: 'iq', name: 'IQ', icon: '🧠', sources: ['../js/iq-bank.js'], globalName: 'SUBJECT_BANK' }
];

/** Loads one bank script and reports resource errors to its caller. */
function loadDisplayBankScript(source) {
  return new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = source;
    script.onload = () => {
      script.remove();
      resolve();
    };
    script.onerror = () => {
      script.remove();
      reject(new Error(`Không thể tải dữ liệu: ${source}`));
    };
    document.body.appendChild(script);
  });
}

/** Loads one bank's topic metadata without coupling the parent page to bank internals. */
async function loadDisplayTopics(subject) {
  for (const source of subject.sources) {
    await loadDisplayBankScript(source);
  }

  const bank = window[subject.globalName];
  if (!bank || typeof bank !== 'object') {
    throw new Error(`Không tìm thấy ngân hàng câu hỏi môn ${subject.name}.`);
  }

  const topics = Object.entries(bank)
    .filter(([key, topic]) => key !== 'examMix' && topic && typeof topic === 'object')
    .map(([key, topic]) => ({ key, name: topic.name || key }));
  topics.push({ key: 'examMix', name: 'Đề kiểm tra tổng hợp' });
  delete window[subject.globalName];
  return { ...subject, topics };
}

/** Builds a subject card with independent visibility controls for its topics. */
function createVisibilitySubjectCard(subject, settings) {
  const card = document.createElement('section');
  card.className = 'visibility-subject';

  const header = document.createElement('div');
  header.className = 'visibility-subject-header';
  const title = document.createElement('h3');
  title.textContent = `${subject.icon} ${subject.name}`;
  const subjectLabel = document.createElement('label');
  subjectLabel.className = 'visibility-subject-toggle';
  const subjectInput = document.createElement('input');
  subjectInput.type = 'checkbox';
  subjectInput.checked = !settings.hiddenSubjects.includes(subject.key);
  subjectInput.dataset.subjectKey = subject.key;
  const subjectText = document.createElement('span');
  subjectText.textContent = 'Hiển thị môn';
  subjectLabel.append(subjectInput, subjectText);
  header.append(title, subjectLabel);

  const details = document.createElement('details');
  details.className = 'visibility-topic-details';
  const summary = document.createElement('summary');
  summary.textContent = `Chọn phần ôn tập (${subject.topics.length})`;
  const topicList = document.createElement('div');
  topicList.className = 'visibility-topic-list';

  subject.topics.forEach(topic => {
    const label = document.createElement('label');
    label.className = 'visibility-topic';
    const input = document.createElement('input');
    input.type = 'checkbox';
    input.checked = !(settings.hiddenTopics[subject.key] || []).includes(topic.key);
    input.dataset.subjectKey = subject.key;
    input.dataset.topicKey = topic.key;
    const name = document.createElement('span');
    name.textContent = topic.name;
    label.append(input, name);
    topicList.appendChild(label);
  });

  details.append(summary, topicList);
  card.append(header, details);
  return card;
}

/** Saves visible subjects and topics, requiring an available topic per enabled subject. */
function saveDisplaySettings(panel, subjects, status) {
  const hiddenSubjects = [];
  const hiddenTopics = {};

  for (const subject of subjects) {
    const subjectInput = panel.querySelector(`[data-subject-key="${subject.key}"]:not([data-topic-key])`);
    const topicInputs = [...panel.querySelectorAll(`[data-subject-key="${subject.key}"][data-topic-key]`)];
    const hiddenForSubject = topicInputs.filter(input => !input.checked).map(input => input.dataset.topicKey);
    const hasVisiblePracticeTopic = topicInputs.some(input => input.checked && input.dataset.topicKey !== 'examMix');

    if (!subjectInput.checked) hiddenSubjects.push(subject.key);
    else if (!hasVisiblePracticeTopic) {
      status.textContent = `Hãy bật ít nhất một phần ôn tập cho môn ${subject.name}, hoặc ẩn cả môn này.`;
      status.className = 'visibility-status visibility-error';
      return;
    }

    hiddenTopics[subject.key] = hiddenForSubject;
  }

  try {
    window.saveStudyVisibility({ hiddenSubjects, hiddenTopics });
    status.textContent = 'Đã lưu. Những trang học đang mở cần tải lại để áp dụng.';
    status.className = 'visibility-status visibility-saved';
  } catch (error) {
    console.error('Không thể lưu cài đặt hiển thị môn học:', error);
    status.textContent = 'Không thể lưu cài đặt. Vui lòng thử lại.';
    status.className = 'visibility-status visibility-error';
  }
}

/** Adds parent controls for showing or hiding subjects and their practice topics. */
document.addEventListener('DOMContentLoaded', async () => {
  const app = document.querySelector('#parentApp');
  if (!app) return;

  const panel = document.createElement('section');
  panel.className = 'dash-card visibility-settings';
  const title = document.createElement('h2');
  title.textContent = '📚 Quản lý môn học và phần ôn tập';
  const intro = document.createElement('p');
  intro.textContent = 'Chọn môn và chủ đề bé được thấy. Các thay đổi sẽ áp dụng khi tải lại trang học.';
  const subjectList = document.createElement('div');
  subjectList.className = 'visibility-subject-list';
  const actions = document.createElement('div');
  actions.className = 'visibility-actions';
  const saveButton = document.createElement('button');
  saveButton.type = 'button';
  saveButton.className = 'btn';
  saveButton.textContent = 'Lưu cài đặt';
  const resetButton = document.createElement('button');
  resetButton.type = 'button';
  resetButton.className = 'btn yellow';
  resetButton.textContent = 'Hiện tất cả';
  const status = document.createElement('p');
  status.className = 'visibility-status';
  status.setAttribute('role', 'status');
  actions.append(saveButton, resetButton);
  panel.append(title, intro, subjectList, actions, status);
  app.prepend(panel);

  let subjects;
  try {
    subjects = [];
    for (const subject of DISPLAY_SETTINGS_SUBJECTS) {
      subjects.push(await loadDisplayTopics(subject));
    }
  } catch (error) {
    console.error('Không thể khởi tạo cài đặt hiển thị môn học:', error);
    status.textContent = 'Không tải được danh sách môn học. Hãy tải lại trang để thử lại.';
    status.className = 'visibility-status visibility-error';
    return;
  }

  const settings = window.getStudyVisibility();
  subjects.forEach(subject => {
    subjectList.appendChild(createVisibilitySubjectCard(subject, settings));
  });

  saveButton.onclick = () => saveDisplaySettings(panel, subjects, status);
  resetButton.onclick = () => {
    panel.querySelectorAll('input[type="checkbox"]').forEach(input => {
      input.checked = true;
    });
    saveDisplaySettings(panel, subjects, status);
  };
});
