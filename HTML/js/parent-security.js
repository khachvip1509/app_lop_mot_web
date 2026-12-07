/** Sets up the parent PIN gate when the parent page is ready. */
document.addEventListener('DOMContentLoaded', () => {
  const gate = document.querySelector('#parentGate');
  const content = document.querySelector('#parentContent');
  if (!gate || !content) return;

  /** Unlocks the parent page after the configured PIN has been verified. */
  function unlock() {
    document.body.classList.remove('parent-locked');
    gate.remove();
    content.hidden = false;
  }

  content.hidden = true;
  gate.innerHTML = `<div class="gate-card"><span>🔐</span><h1>Góc phụ huynh</h1><p>Nhập mã PIN để xem báo cáo và quản lý dữ liệu học tập.</p><input id="parentPin" type="password" inputmode="numeric" maxlength="8" placeholder="Mã PIN"><button class="btn" id="unlockParent">Mở Góc phụ huynh</button><small>PIN mặc định lần đầu: <b>1234</b>. Hãy đổi PIN sau khi đăng nhập.</small><p class="gate-error" id="gateError"></p></div>`;

  const pinInput = gate.querySelector('#parentPin');
  const unlockBtn = gate.querySelector('#unlockParent');
  const errEl = gate.querySelector('#gateError');

  unlockBtn.onclick = () => {
    const cfg = JSON.parse(localStorage.getItem('hocvui_parent') || '{"pin":"1234"}');
    if (pinInput.value === cfg.pin) {
      unlock();
    } else {
      errEl.textContent = 'Mã PIN chưa đúng.';
    }
  };

  pinInput.onkeydown = e => {
    if (e.key === 'Enter') unlockBtn.click();
  };
});