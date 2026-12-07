/** Adds parent controls for entertainment settings once the dashboard is rendered. */
document.addEventListener('DOMContentLoaded', () => {
  let tries = 0;
  const timer = setInterval(() => {
    tries++;
    const app = document.querySelector('#parentApp');
    if (!app || !app.children.length) {
      if (tries > 50) clearInterval(timer);
      return;
    }
    clearInterval(timer);

    const c = getEntertainmentConfig();
    const box = document.createElement('div');
    box.className = 'dash-card entertainment-config';
    box.innerHTML = `<h2>🎮 Quản lý Giải trí</h2><label><span>Cho phép Giải trí</span><input id="entEnabled" type="checkbox" ${c.enabled ? 'checked' : ''}></label><label><span>Tô màu</span><input id="entColor" type="checkbox" ${c.coloring ? 'checked' : ''}></label><label><span>Nối cặp thú</span><input id="entConnect" type="checkbox" ${c.connect ? 'checked' : ''}></label><label><span>Giới hạn/ngày</span><select id="entMinutes"><option value="10">10</option><option value="20">20</option><option value="30">30</option><option value="45">45</option><option value="60">60</option></select></label><button class="btn" id="saveEnt">Lưu</button><button class="btn yellow" id="resetEnt">Reset phút hôm nay</button>`;
    app.prepend(box);

    box.querySelector('#entMinutes').value = String(c.dailyMinutes);

    box.querySelector('#saveEnt').onclick = () => {
      saveEntertainmentConfig({
        enabled: box.querySelector('#entEnabled').checked,
        coloring: box.querySelector('#entColor').checked,
        connect: box.querySelector('#entConnect').checked,
        dailyMinutes: +box.querySelector('#entMinutes').value
      });
      alert('Đã lưu cấu hình.');
    };

    box.querySelector('#resetEnt').onclick = () => {
      localStorage.removeItem('hocvui_ent_usage');
      alert('Đã reset.');
    };
  }, 100);
});