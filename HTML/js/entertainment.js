const COLORING_TEMPLATES = {
  princess: {
    name: 'Công chúa hoa',
    reference: '../assets/coloring/princess-reference.png',
    icon: '👸',
    viewBox: '0 0 640 480',
    regions: [
      ['hair', 'Tóc', '#8b5a2b', '<path d="M228 105 Q320 20 412 105 L430 280 Q390 355 320 360 Q250 355 210 280 Z"/>'],
      ['face', 'Khuôn mặt', '#ffd5b5', '<ellipse cx="320" cy="170" rx="68" ry="78"/>'],
      ['crown', 'Vương miện', '#ffc83d', '<path d="M265 98 L280 45 L320 82 L360 45 L375 98 Z"/>'],
      ['dressTop', 'Thân váy', '#ff77aa', '<path d="M265 245 Q320 220 375 245 L392 330 L248 330 Z"/>'],
      ['dressLeft', 'Vạt váy trái', '#b88cff', '<path d="M248 330 L320 330 L295 448 L145 448 Q205 365 248 330 Z"/>'],
      ['dressRight', 'Vạt váy phải', '#8f79f4', '<path d="M320 330 L392 330 Q435 365 495 448 L345 448 Z"/>'],
      ['sleeveL', 'Tay áo trái', '#ffb3d1', '<path d="M265 248 Q225 242 195 280 L235 310 L270 290 Z"/>'],
      ['sleeveR', 'Tay áo phải', '#ffb3d1', '<path d="M375 248 Q415 242 445 280 L405 310 L370 290 Z"/>'],
      ['flower1', 'Hoa bên trái', '#ff6b6b', '<circle cx="110" cy="230" r="32"/>'],
      ['flower2', 'Hoa bên phải', '#ff9f43', '<circle cx="530" cy="220" r="32"/>'],
      ['leaf1', 'Lá trái', '#32c786', '<path d="M85 275 Q115 235 145 275 Q115 315 85 275 Z"/>'],
      ['leaf2', 'Lá phải', '#32c786', '<path d="M495 270 Q525 230 555 270 Q525 310 495 270 Z"/>']
    ]
  },
  nature: {
    name: 'Thiên nhiên xanh',
    reference: '../assets/coloring/nature-reference.png',
    icon: '🌳',
    viewBox: '0 0 640 480',
    regions: [
      ['sky', 'Bầu trời', '#76c9ff', '<rect x="15" y="15" width="610" height="450" rx="28"/>'],
      ['sun', 'Mặt trời', '#ffc83d', '<circle cx="520" cy="92" r="48"/>'],
      ['mountain1', 'Núi trái', '#9b8bea', '<path d="M25 300 L185 105 L350 300 Z"/>'],
      ['mountain2', 'Núi phải', '#8070dd', '<path d="M235 310 L430 115 L620 310 Z"/>'],
      ['grass', 'Đồng cỏ', '#7bdc8f', '<path d="M15 300 Q160 255 320 305 Q480 350 625 295 L625 465 L15 465 Z"/>'],
      ['river', 'Dòng sông', '#43bdf0', '<path d="M280 290 Q375 330 330 465 L500 465 Q475 350 365 290 Z"/>'],
      ['treeTrunk', 'Thân cây', '#9a6337', '<rect x="95" y="265" width="44" height="145" rx="12"/>'],
      ['treeTop', 'Tán cây', '#22a76f', '<circle cx="117" cy="230" r="82"/>'],
      ['cloud1', 'Mây trái', '#ffffff', '<path d="M95 105 Q110 60 150 88 Q180 45 212 90 Q250 85 255 120 L90 120 Z"/>'],
      ['cloud2', 'Mây phải', '#ffffff', '<path d="M350 78 Q370 38 408 70 Q440 38 470 78 Q510 72 520 110 L345 110 Z"/>'],
      ['flowerA', 'Hoa vàng', '#ffe84d', '<circle cx="188" cy="385" r="22"/>'],
      ['flowerB', 'Hoa hồng', '#ff77aa', '<circle cx="550" cy="390" r="22"/>']
    ]
  },
  underwater: {
    name: 'Đại dương',
    reference: '../assets/coloring/underwater-reference.png',
    icon: '🐠',
    viewBox: '0 0 640 480',
    regions: [
      ['water', 'Nước biển', '#8fe0ff', '<rect x="15" y="15" width="610" height="450" rx="28"/>'],
      ['sand', 'Cát', '#ffe3a3', '<path d="M15 365 Q165 325 320 370 Q480 405 625 355 L625 465 L15 465 Z"/>'],
      ['fishBody', 'Thân cá', '#ff9f43', '<ellipse cx="305" cy="220" rx="105" ry="70"/>'],
      ['fishTail', 'Đuôi cá', '#ff6b6b', '<path d="M205 220 L125 155 L135 285 Z"/>'],
      ['fishFin', 'Vây cá', '#ffc83d', '<path d="M295 225 Q350 205 370 255 Q320 278 295 225 Z"/>'],
      ['bubble1', 'Bong bóng 1', '#ffffff', '<circle cx="475" cy="115" r="25"/>'],
      ['bubble2', 'Bong bóng 2', '#ffffff', '<circle cx="520" cy="175" r="16"/>'],
      ['coral1', 'San hô đỏ', '#ff6b7b', '<path d="M90 390 Q70 330 105 318 Q112 350 125 365 Q130 300 160 310 Q150 350 150 390 Z"/>'],
      ['coral2', 'San hô tím', '#9b6cff', '<path d="M500 400 Q485 330 515 320 L530 365 Q535 310 565 318 L555 400 Z"/>'],
      ['shell', 'Vỏ sò', '#ffb3d1', '<path d="M360 395 Q405 330 450 395 Q405 430 360 395 Z"/>'],
      ['plant1', 'Rong biển', '#22a76f', '<path d="M210 420 Q175 360 215 315 Q240 365 225 420 Z"/>'],
      ['plant2', 'Rong biển sáng', '#52d890', '<path d="M285 430 Q250 360 285 325 Q315 380 300 430 Z"/>']
    ]
  },
  vehicle: {
    name: 'Xe khám phá',
    reference: '../assets/coloring/vehicle-reference.png',
    icon: '🚗',
    viewBox: '0 0 640 480',
    regions: [
      ['road', 'Con đường', '#617087', '<rect x="15" y="315" width="610" height="150" rx="18"/>'],
      ['sky', 'Bầu trời', '#a8e4ff', '<rect x="15" y="15" width="610" height="300" rx="24"/>'],
      ['carBody', 'Thân xe', '#ef5350', '<path d="M125 250 Q160 175 245 170 L390 170 Q455 185 500 255 L525 315 L95 315 Z"/>'],
      ['carTop', 'Mui xe', '#ff867c', '<path d="M220 180 Q255 120 320 120 Q390 122 430 180 Z"/>'],
      ['windowL', 'Cửa kính trái', '#d7f3ff', '<path d="M245 175 L275 132 L315 132 L315 175 Z"/>'],
      ['windowR', 'Cửa kính phải', '#b9e8ff', '<path d="M325 132 L375 137 L410 175 L325 175 Z"/>'],
      ['wheelL', 'Bánh trái', '#343b52', '<circle cx="190" cy="320" r="55"/>'],
      ['wheelR', 'Bánh phải', '#343b52', '<circle cx="440" cy="320" r="55"/>'],
      ['hubL', 'Mâm trái', '#cfd6e6', '<circle cx="190" cy="320" r="25"/>'],
      ['hubR', 'Mâm phải', '#cfd6e6', '<circle cx="440" cy="320" r="25"/>'],
      ['light', 'Đèn xe', '#ffe84d', '<rect x="475" y="260" width="45" height="30" rx="10"/>'],
      ['tree', 'Cây ven đường', '#32c786', '<circle cx="560" cy="150" r="60"/>']
    ]
  },
  castle: {
    name: 'Lâu đài cổ tích',
    reference: '../assets/coloring/castle-reference.png',
    icon: '🏰',
    viewBox: '0 0 640 480',
    regions: [
      ['sky', 'Bầu trời', '#a8dcff', '<rect x="15" y="15" width="610" height="450" rx="28"/>'],
      ['towerL', 'Tháp trái', '#ffd0df', '<rect x="90" y="180" width="120" height="235"/>'],
      ['towerR', 'Tháp phải', '#d6c6ff', '<rect x="430" y="180" width="120" height="235"/>'],
      ['center', 'Tháp giữa', '#ffe1b5', '<rect x="210" y="130" width="220" height="285"/>'],
      ['roofL', 'Mái trái', '#ff6b7b', '<path d="M70 180 L150 75 L230 180 Z"/>'],
      ['roofR', 'Mái phải', '#8f79f4', '<path d="M410 180 L490 75 L570 180 Z"/>'],
      ['roofC', 'Mái giữa', '#ffc83d', '<path d="M190 130 L320 40 L450 130 Z"/>'],
      ['door', 'Cửa chính', '#8b5a2b', '<path d="M275 415 L275 310 Q320 255 365 310 L365 415 Z"/>'],
      ['flag', 'Lá cờ', '#ff77aa', '<path d="M320 40 L320 5 L390 25 L320 55 Z"/>'],
      ['window1', 'Cửa sổ 1', '#43bdf0', '<rect x="125" y="240" width="45" height="75" rx="20"/>'],
      ['window2', 'Cửa sổ 2', '#43bdf0', '<rect x="470" y="240" width="45" height="75" rx="20"/>'],
      ['garden', 'Vườn hoa', '#65d58c', '<path d="M15 415 Q180 370 320 415 Q470 455 625 405 L625 465 L15 465 Z"/>']
    ]
  },
  butterfly: {
    name: 'Bướm và hoa',
    reference: '../assets/coloring/butterfly-reference.png',
    icon: '🦋',
    viewBox: '0 0 640 480',
    regions: [
      ['bg', 'Nền trời', '#e5f7ff', '<rect x="15" y="15" width="610" height="450" rx="28"/>'],
      ['wingLT', 'Cánh trái trên', '#ff77aa', '<ellipse cx="240" cy="190" rx="95" ry="75" transform="rotate(-25 240 190)"/>'],
      ['wingLB', 'Cánh trái dưới', '#ffc83d', '<ellipse cx="250" cy="300" rx="78" ry="60" transform="rotate(25 250 300)"/>'],
      ['wingRT', 'Cánh phải trên', '#8f79f4', '<ellipse cx="400" cy="190" rx="95" ry="75" transform="rotate(25 400 190)"/>'],
      ['wingRB', 'Cánh phải dưới', '#43bdf0', '<ellipse cx="390" cy="300" rx="78" ry="60" transform="rotate(-25 390 300)"/>'],
      ['body', 'Thân bướm', '#68472f', '<ellipse cx="320" cy="245" rx="28" ry="110"/>'],
      ['spot1', 'Đốm cánh 1', '#ffffff', '<circle cx="225" cy="180" r="28"/>'],
      ['spot2', 'Đốm cánh 2', '#ffffff', '<circle cx="415" cy="180" r="28"/>'],
      ['flower1', 'Hoa trái', '#ff6b6b', '<circle cx="95" cy="385" r="38"/>'],
      ['flower2', 'Hoa phải', '#ff9f43', '<circle cx="545" cy="385" r="38"/>'],
      ['leaf1', 'Lá trái', '#32c786', '<path d="M55 440 Q95 360 135 440 Z"/>'],
      ['leaf2', 'Lá phải', '#32c786', '<path d="M505 440 Q545 360 585 440 Z"/>']
    ]
  }
};

const MATCH_THEMES = {
  animals: { name: 'Động vật', icon: '🐶', items: ['🐶', '🐱', '🐰', '🦊', '🐼', '🐸', '🦁', '🐵', '🐯', '🐨', '🐧', '🦄'] },
  flowers: { name: 'Bông hoa', icon: '🌸', items: ['🌹', '🌻', '🌷', '🌼', '🌺', '🪷', '💐', '🌸', '🏵️', '💮', '🪻', '🌱'] },
  vehicles: { name: 'Xe cộ', icon: '🚗', items: ['🚗', '🚕', '🚙', '🚌', '🚓', '🚑', '🚒', '🚜', '🏎️', '🚲', '✈️', '🚀'] },
  fruits: { name: 'Trái cây', icon: '🍎', items: ['🍎', '🍌', '🍇', '🍓', '🍍', '🍊', '🍉', '🥝', '🍒', '🍐', '🥭', '🍑'] },
  letters: { name: 'Chữ cái', icon: '🔤', items: ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'K', 'M', 'N', 'P'] },
  numbers: { name: 'Số đếm', icon: '🔢', items: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'] }
};

document.addEventListener('DOMContentLoaded', () => {
  const cfg = getEntertainmentConfig();
  const usage = getEntertainmentUsage();
  const gate = document.querySelector('#entGate');
  const games = document.querySelector('#entGames');
  const stage = document.querySelector('#gameStage');
  if (!gate || !games || !stage) return;

  if (!cfg.enabled) {
    gate.innerHTML = '<div class="locked-game">🔒<h2>Khu giải trí đang khóa</h2><p>Nhờ phụ huynh mở trong Góc phụ huynh nhé.</p></div>';
    return;
  }

  const timeExpired = usage.minutes >= cfg.dailyMinutes;
  if (timeExpired) {
    gate.innerHTML = `<div class="locked-game quota-message">⏰<h2>Hôm nay bé đã dùng hết ${cfg.dailyMinutes} phút giải trí</h2><p>Bé hãy nghỉ mắt và quay lại vào ngày mai, hoặc nhờ phụ huynh điều chỉnh trong Góc phụ huynh nhé.</p></div>`;
    games.hidden = false;
    games.classList.add('games-locked');
    games.querySelectorAll('[data-open]').forEach(btn => {
      btn.onclick = e => {
        e.preventDefault();
        showTimeLimitNotice(cfg.dailyMinutes);
      };
    });
    return;
  }

  games.hidden = false;
  gate.innerHTML = `<div class="play-limit">⏱ Đã chơi <b>${usage.minutes}/${cfg.dailyMinutes} phút</b> hôm nay</div>`;

  const start = Date.now();
  const playTimer = setInterval(() => {
    const m = usage.minutes + Math.floor((Date.now() - start) / 60000);
    saveEntertainmentUsage(m);
    if (m >= cfg.dailyMinutes) {
      clearInterval(playTimer);
      stage.innerHTML = '';
      games.classList.add('games-locked');
      showTimeLimitNotice(cfg.dailyMinutes);
    }
  }, 30000);

  document.querySelectorAll('[data-open]').forEach(b => {
    b.onclick = () => {
      if (b.dataset.open === 'coloring') coloringLibrary();
      else if (b.dataset.open === 'connect') matchingLibrary();
      else colorQuiz();
    };
  });

  function showTimeLimitNotice(limit) {
    const old = document.querySelector('.time-limit-modal');
    if (old) old.remove();
    const wrap = document.createElement('div');
    wrap.className = 'time-limit-modal';
    wrap.innerHTML = `<div class="time-limit-dialog"><span>⏰</span><h2>Đã hết thời gian chơi hôm nay</h2><p>Bé đã sử dụng đủ <b>${limit} phút</b> giải trí. Bé hãy nghỉ mắt, uống nước, tiếp tục học hoặc quay lại vào ngày mai nhé!</p><button class="btn" type="button">Con đã hiểu</button></div>`;
    document.body.appendChild(wrap);
    wrap.querySelector('button').onclick = () => wrap.remove();
    wrap.onclick = e => {
      if (e.target === wrap) wrap.remove();
    };
  }

  function coloringLibrary() {
    if (!cfg.coloring) return alert('Phụ huynh đang khóa trò tô màu.');
    stage.innerHTML = `<div class="play-panel library-panel"><button class="close-game">×</button><h2>🎨 Chọn tranh tô màu</h2><p>Mỗi tranh có nhiều vùng và bảng màu gợi ý riêng.</p><div class="template-grid">${Object.entries(COLORING_TEMPLATES).map(([k, t]) => `<button data-template="${k}" class="coloring-template-card"><img src="${t.reference}" alt="Mẫu ${t.name}"><div><span>${t.icon}</span><b>${t.name}</b><small>${t.regions.length} vùng tô</small></div></button>`).join('')}</div></div>`;
    stage.querySelectorAll('[data-template]').forEach(b => {
      b.onclick = () => openColoring(b.dataset.template);
    });
    stage.querySelector('.close-game').onclick = () => {
      stage.innerHTML = '';
    };
  }

  function openColoring(key) {
    const t = COLORING_TEMPLATES[key];
    if (!t) return;
    const palette = [...new Set(t.regions.map(r => r[2])), '#ffffff', '#333333'];
    const mode = 'guided';
    stage.innerHTML = `<div class="play-panel coloring-workspace"><button class="close-game">×</button><div class="workspace-head"><div><button class="back-library">← Chọn tranh khác</button><h2>${t.icon} ${t.name}</h2><p>Chọn màu rồi chạm vào từng vùng. Chế độ gợi ý sẽ báo đúng/sai.</p></div><div class="mode-switch"><button class="active" data-mode="guided">Theo gợi ý</button><button data-mode="free">Tự do</button></div></div><div class="coloring-layout"><aside><h3>Bảng màu</h3><div class="palette">${palette.map(c => `<button style="--c:${c}" data-color="${c}" title="${c}"></button>`).join('')}</div><h3>Gợi ý vùng</h3><div class="color-legend">${t.regions.map((r, i) => `<div data-region-row="${r[0]}"><i style="--legend:${r[2]}"></i><span>${i + 1}. ${r[1]}</span><b>○</b></div>`).join('')}</div><div class="color-progress">Hoàn thành <b id="paintProgress">0/${t.regions.length}</b></div><button class="btn" id="resetColor">Tô lại</button></aside><div class="canvas-wrap"><div class="reference-panel"><div class="reference-title"><span>✨ Tranh mẫu tham khảo</span><button type="button" id="toggleReference">Ẩn mẫu</button></div><img id="referenceImage" src="${t.reference}" alt="Tranh mẫu ${t.name}"></div><div class="paint-title">🎨 Tranh để bé tô</div><svg class="color-picture detailed" viewBox="${t.viewBox}">${t.regions.map(r => `<g class="paint-region" data-region="${r[0]}" data-target="${r[2]}" aria-label="${r[1]}">${r[3]}</g>`).join('')}</svg><p id="paintMessage">Chọn một màu để bắt đầu.</p></div></div></div>`;

    let color = palette[0];
    let activeMode = mode;
    const done = new Set();

    stage.querySelectorAll('[data-color]').forEach(x => {
      x.onclick = () => {
        color = x.dataset.color;
        stage.querySelectorAll('[data-color]').forEach(y => y.classList.toggle('selected', y === x));
      };
    });

    stage.querySelectorAll('[data-mode]').forEach(x => {
      x.onclick = () => {
        activeMode = x.dataset.mode;
        stage.querySelectorAll('[data-mode]').forEach(y => y.classList.toggle('active', y === x));
        stage.querySelector('#paintMessage').textContent = activeMode === 'guided' ? 'Tô đúng theo bảng gợi ý nhé!' : 'Bé hãy sáng tạo theo ý thích!';
      };
    });

    stage.querySelector('#toggleReference').onclick = () => {
      const img = stage.querySelector('#referenceImage');
      const hidden = img.hidden;
      img.hidden = !hidden;
      stage.querySelector('#toggleReference').textContent = hidden ? 'Ẩn mẫu' : 'Hiện mẫu';
    };

    stage.querySelectorAll('.paint-region').forEach(g => {
      g.onclick = () => {
        const target = g.dataset.target;
        const ok = color.toLowerCase() === target.toLowerCase();
        if (activeMode === 'guided' && !ok) {
          g.classList.add('paint-wrong');
          setTimeout(() => g.classList.remove('paint-wrong'), 350);
          stage.querySelector('#paintMessage').textContent = '🤔 Màu này chưa đúng gợi ý, thử lại nhé!';
          return;
        }
        g.querySelectorAll('path,rect,circle,ellipse').forEach(x => {
          x.style.fill = color;
        });
        done.add(g.dataset.region);
        const row = stage.querySelector(`[data-region-row="${g.dataset.region}"]`);
        if (row) {
          row.classList.add('done');
          row.querySelector('b').textContent = '✓';
        }
        stage.querySelector('#paintProgress').textContent = `${done.size}/${t.regions.length}`;
        stage.querySelector('#paintMessage').textContent = done.size === t.regions.length ? '🎉 Hoàn thành bức tranh!' : '✅ Tô đẹp lắm!';
        if (done.size === t.regions.length) {
          const st = state();
          st.stars += 5;
          save(st);
          updateUI();
          confetti();
        }
      };
    });

    stage.querySelector('#resetColor').onclick = () => {
      done.clear();
      stage.querySelectorAll('.paint-region path,.paint-region rect,.paint-region circle,.paint-region ellipse').forEach(x => {
        x.style.fill = '#fff';
      });
      stage.querySelectorAll('.color-legend>div').forEach(x => {
        x.classList.remove('done');
        x.querySelector('b').textContent = '○';
      });
      stage.querySelector('#paintProgress').textContent = `0/${t.regions.length}`;
    };

    stage.querySelector('.back-library').onclick = coloringLibrary;
    stage.querySelector('.close-game').onclick = () => {
      stage.innerHTML = '';
    };
  }

  function matchingLibrary() {
    if (!cfg.connect) return alert('Phụ huynh đang khóa trò nối cặp.');
    stage.innerHTML = `<div class="play-panel library-panel"><button class="close-game">×</button><h2>🧩 Chọn bộ nối cặp</h2><div class="match-controls"><label>Độ khó<select id="matchLevel"><option value="4">Dễ · 4 cặp</option><option value="6" selected>Vừa · 6 cặp</option><option value="8">Khó · 8 cặp</option><option value="12">Siêu khó · 12 cặp</option></select></label></div><div class="template-grid match-themes">${Object.entries(MATCH_THEMES).map(([k, t]) => `<button data-theme="${k}"><span>${t.icon}</span><b>${t.name}</b><small>${t.items.length} mẫu</small></button>`).join('')}</div></div>`;
    stage.querySelectorAll('[data-theme]').forEach(b => {
      b.onclick = () => openMatching(b.dataset.theme, +stage.querySelector('#matchLevel').value);
    });
    stage.querySelector('.close-game').onclick = () => {
      stage.innerHTML = '';
    };
  }

  function openMatching(key, count) {
    const theme = MATCH_THEMES[key];
    if (!theme) return;
    const icons = [...theme.items].sort(() => Math.random() - 0.5).slice(0, count);
    const tiles = [...icons, ...icons].sort(() => Math.random() - 0.5);
    let first = null;
    let matched = 0;
    let moves = 0;

    stage.innerHTML = `<div class="play-panel"><button class="close-game">×</button><button class="back-library">← Chọn bộ khác</button><h2>${theme.icon} Nối cặp ${theme.name}</h2><div class="game-stat"><span>Cặp: <b id="pairCount">0/${icons.length}</b></span><span>Lượt: <b id="moveCount">0</b></span></div><div class="tile-board size-${count}">${tiles.map((x, i) => `<button data-i="${i}" data-v="${x}">${x}</button>`).join('')}</div><p id="matchStatus">Chọn hai hình giống nhau.</p></div>`;

    stage.querySelectorAll('.tile-board button').forEach(b => {
      b.onclick = () => {
        if (b.disabled) return;
        if (!first) {
          first = b;
          b.classList.add('selected');
          return;
        }
        if (first === b) return;
        moves++;
        stage.querySelector('#moveCount').textContent = moves;
        if (first.dataset.v === b.dataset.v) {
          first.disabled = b.disabled = true;
          first.classList.add('matched');
          b.classList.add('matched');
          matched++;
          stage.querySelector('#pairCount').textContent = `${matched}/${icons.length}`;
          stage.querySelector('#matchStatus').textContent = '✅ Đúng một cặp!';
          if (matched === icons.length) {
            const st = state();
            st.stars += count >= 8 ? 15 : 5;
            save(st);
            updateUI();
            confetti();
            stage.querySelector('#matchStatus').textContent = '🎉 Hoàn thành! Bé nhận sao thưởng.';
          }
        } else {
          const a = first;
          a.classList.add('wrong');
          b.classList.add('wrong');
          stage.querySelector('#matchStatus').textContent = 'Thử lại nhé!';
          setTimeout(() => {
            a.classList.remove('wrong', 'selected');
            b.classList.remove('wrong');
          }, 450);
        }
        first = null;
      };
    });

    stage.querySelector('.back-library').onclick = matchingLibrary;
    stage.querySelector('.close-game').onclick = () => {
      stage.innerHTML = '';
    };
  }

  function colorQuiz() {
    const colors = [
      ['red', '#ef4444'],
      ['blue', '#3b82f6'],
      ['green', '#22c55e'],
      ['yellow', '#eab308'],
      ['purple', '#8b5cf6'],
      ['orange', '#f97316']
    ];
    const rounds = [...colors].sort(() => Math.random() - 0.5);
    let i = 0;
    let score = 0;

    stage.innerHTML = `<div class="play-panel color-game"><button class="close-game">×</button><h2>🌈 Săn màu tiếng Anh</h2><p>Chọn ô màu đúng với từ bên dưới.</p><div id="colorWord" class="color-word"></div><div id="colorChoices" class="color-choices"></div><p id="colorScore">Điểm: 0/${rounds.length}</p></div>`;

    function show() {
      if (i >= rounds.length) {
        stage.querySelector('#colorWord').textContent = '🎉 Hoàn thành!';
        stage.querySelector('#colorChoices').innerHTML = '';
        return;
      }
      const [word, hex] = rounds[i];
      const opts = [...colors].sort(() => Math.random() - 0.5).slice(0, 4);
      if (!opts.some(x => x[0] === word)) opts[0] = [word, hex];
      stage.querySelector('#colorWord').textContent = word;
      stage.querySelector('#colorChoices').innerHTML = opts
        .sort(() => Math.random() - 0.5)
        .map(x => `<button style="--choice:${x[1]}" data-word="${x[0]}"></button>`)
        .join('');

      stage.querySelectorAll('#colorChoices button').forEach(b => {
        b.onclick = () => {
          if (b.dataset.word === word) {
            b.classList.add('right');
            score++;
          } else {
            b.classList.add('no');
          }
          setTimeout(() => {
            i++;
            stage.querySelector('#colorScore').textContent = `Điểm: ${score}/${rounds.length}`;
            show();
          }, 450);
        };
      });
    }

    show();
    stage.querySelector('.close-game').onclick = () => {
      stage.innerHTML = '';
    };
  }
});