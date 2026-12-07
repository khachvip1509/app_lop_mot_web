const COLORING_TEMPLATES = {
  princess: {
    name: 'Công chúa hoa',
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

const COLORING_DECOR = {
  princess: '<g class="paint-decor"><path d="M288 180 Q300 192 312 180 M328 180 Q340 192 352 180 M307 211 Q320 220 333 211 M283 160 Q295 154 307 160 M333 160 Q345 154 357 160 M277 287 Q320 310 363 287 M194 280 Q206 263 220 279 M420 279 Q434 263 446 280" /><path d="M320 89 L320 102 M300 101 L340 101 M260 448 Q320 430 380 448" /><circle cx="320" cy="69" r="8" /><circle cx="110" cy="230" r="11" /><circle cx="530" cy="220" r="11" /></g>',
  nature: '<g class="paint-decor"><path d="M34 290 Q70 275 106 290 M260 298 Q320 280 380 301 M418 304 Q485 278 560 296 M282 331 Q348 348 337 386 M352 347 Q405 365 393 412 M107 414 L98 390 M126 410 L133 386 M174 408 L181 388 M540 419 L535 394 M558 416 L566 394 M390 174 Q402 160 414 174 Q426 160 438 174 M457 195 Q468 183 480 195" /><circle cx="520" cy="92" r="31" /></g>',
  underwater: '<g class="paint-decor"><circle cx="374" cy="205" r="8" /><circle class="fish-pupil" cx="377" cy="205" r="2" /><path d="M356 244 Q366 251 376 244 M274 195 Q290 185 306 195 M292 220 Q307 210 322 220 M315 194 Q331 184 347 194 M460 108 Q475 99 489 108 M505 172 Q516 165 525 172 M35 340 Q65 322 92 340 M180 355 Q210 337 240 355 M430 338 Q460 321 488 339" /><path d="M78 389 Q96 354 111 389 M124 390 Q135 348 154 390 M504 398 Q517 356 535 398 M538 399 Q550 354 570 399" /></g>',
  vehicle: '<g class="paint-decor"><path d="M130 282 L490 282 M258 175 L274 145 L311 145 M331 145 L370 147 L392 175 M100 390 L160 390 M245 390 L300 390 M390 390 L450 390 M178 320 A12 12 0 1 0 202 320 A12 12 0 1 0 178 320 M428 320 A12 12 0 1 0 452 320 A12 12 0 1 0 428 320 M555 210 Q565 190 575 210 M548 210 L582 210" /><circle cx="560" cy="150" r="34" /></g>',
  castle: '<g class="paint-decor"><path d="M105 225 L195 225 M105 340 L195 340 M445 225 L535 225 M445 340 L535 340 M230 190 L410 190 M230 250 L410 250 M230 360 L410 360 M148 260 L148 300 M493 260 L493 300 M320 300 L320 414 M290 352 Q320 326 350 352 M320 130 L320 176" /><circle cx="150" cy="277" r="6" /><circle cx="492" cy="277" r="6" /></g>',
  butterfly: '<g class="paint-decor"><path d="M304 151 Q285 110 262 108 Q279 116 279 133 M336 151 Q355 110 378 108 Q361 116 361 133 M319 155 L319 345 M232 178 Q255 192 270 218 M248 260 Q267 251 286 244 M408 178 Q385 192 370 218 M392 260 Q373 251 354 244 M66 385 Q95 356 124 385 M516 385 Q545 356 574 385 M93 423 L93 399 M545 423 L545 399" /><circle cx="262" cy="108" r="4" /><circle cx="378" cy="108" r="4" /></g>'
};

/** Renders an SVG coloring illustration and its numbered or completed view. */
function renderColoringArtwork(key, template, colored = false, numbered = false) {
  const regions = template.regions.map((region, index) => {
    const fill = colored ? region[2] : '#fff';
    return `<g class="paint-region" data-region="${region[0]}" data-region-number="${index + 1}" data-target="${region[2]}" style="--paint-fill:${fill}" aria-label="${index + 1}. ${region[1]}" role="${numbered ? 'button' : 'img'}" ${numbered ? 'tabindex="0"' : ''}>${region[3]}</g>`;
  }).join('');
  const decoration = COLORING_DECOR[key] || '';
  return `<svg class="color-picture ${colored ? 'color-preview-art' : 'detailed'}" viewBox="${template.viewBox}" aria-hidden="${numbered ? 'false' : 'true'}"><rect class="artwork-paper" x="6" y="6" width="628" height="468" rx="34"/>${regions}${decoration}</svg>`;
}

const MATCH_THEMES = {
  animals: { name: 'Động vật', icon: '🐶', items: ['🐶', '🐱', '🐰', '🦊', '🐼', '🐸', '🦁', '🐵', '🐯', '🐨', '🐧', '🦄'] },
  flowers: { name: 'Bông hoa', icon: '🌸', items: ['🌹', '🌻', '🌷', '🌼', '🌺', '🪷', '💐', '🌸', '🏵️', '💮', '🪻', '🌱'] },
  vehicles: { name: 'Xe cộ', icon: '🚗', items: ['🚗', '🚕', '🚙', '🚌', '🚓', '🚑', '🚒', '🚜', '🏎️', '🚲', '✈️', '🚀'] },
  fruits: { name: 'Trái cây', icon: '🍎', items: ['🍎', '🍌', '🍇', '🍓', '🍍', '🍊', '🍉', '🥝', '🍒', '🍐', '🥭', '🍑'] },
  letters: { name: 'Chữ cái', icon: '🔤', items: ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'K', 'M', 'N', 'P'] },
  numbers: { name: 'Số đếm', icon: '🔢', items: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'] }
};

/** Initializes entertainment access, time limits, and game selection. */
document.addEventListener('DOMContentLoaded', () => {
  const cfg = getEntertainmentConfig();
  const usage = getEntertainmentUsage();
  const gate = document.querySelector('#entGate');
  const games = document.querySelector('#entGames');
  const stage = document.querySelector('#gameStage');
  if (!gate || !games || !stage) return;

  /** Shows a child-friendly notice dialog and wires its dismissal controls. */
  function showChildNotice(icon, title, message) {
    document.querySelector('.child-notice-backdrop')?.remove();
    const wrap = document.createElement('div');
    wrap.className = 'modal-backdrop child-notice-backdrop';
    wrap.innerHTML = `<section class="child-notice-dialog" role="dialog" aria-modal="true" aria-labelledby="childNoticeTitle"><span aria-hidden="true">${icon}</span><h2 id="childNoticeTitle">${title}</h2><p>${message}</p><button class="btn" type="button">Con đã hiểu</button></section>`;
    document.body.appendChild(wrap);
    /** Removes the notice dialog and its backdrop. */
    const close = () => wrap.remove();
    wrap.querySelector('button').onclick = close;
    wrap.onclick = e => {
      if (e.target === wrap) close();
    };
  }

  /** Explains to the child that entertainment has been hidden by a parent. */
  function showEntertainmentHiddenNotice() {
    showChildNotice(
      '🔒',
      'Khu Giải trí đang tạm ẩn',
      'Phụ huynh đang đặt khu Giải trí ở chế độ không hiển thị. Bé hãy hỏi bố mẹ nếu muốn mở lại nhé.'
    );
  }

  /** Explains to the child that today's entertainment time has expired. */
  function showTimeLimitNotice(limit) {
    showChildNotice(
      '⏰',
      'Đã hết thời gian chơi hôm nay',
      `Bé đã sử dụng đủ ${limit} phút giải trí. Hãy nghỉ mắt, uống nước và quay lại vào ngày mai nhé!`
    );
  }

  /** Locks game launch controls after the daily play-time allowance is reached. */
  function lockGamesForTime(limit) {
    games.classList.add('games-locked');
    gate.innerHTML = `<div class="locked-game quota-message">⏰<h2>Hôm nay bé đã dùng hết ${limit} phút giải trí</h2><p>Bé hãy nghỉ mắt và quay lại vào ngày mai, hoặc nhờ phụ huynh điều chỉnh trong Góc phụ huynh nhé.</p></div>`;
    games.querySelectorAll('[data-open]').forEach(btn => {
      btn.onclick = e => {
        e.preventDefault();
        showTimeLimitNotice(limit);
      };
    });
  }

  if (!cfg.enabled) {
    gate.innerHTML = '<div class="locked-game locked-game-message">🔒<h2>Khu Giải trí đang tạm ẩn</h2><p>Phụ huynh đang đặt chế độ không hiển thị.</p><button class="btn" type="button">Xem thông báo</button></div>';
    gate.querySelector('button').onclick = showEntertainmentHiddenNotice;
    showEntertainmentHiddenNotice();
    return;
  }

  const timeExpired = usage.minutes >= cfg.dailyMinutes;
  if (timeExpired) {
    games.hidden = false;
    lockGamesForTime(cfg.dailyMinutes);
    showTimeLimitNotice(cfg.dailyMinutes);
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
      lockGamesForTime(cfg.dailyMinutes);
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

  /** Renders the coloring-game gallery and binds its selection controls. */
  function coloringLibrary() {
    if (!cfg.coloring) return showChildNotice('🎨', 'Trò tô màu đang tạm ẩn', 'Phụ huynh đang tạm ẩn trò tô màu. Bé hãy hỏi bố mẹ nếu muốn chơi nhé.');
    stage.innerHTML = `<div class="play-panel library-panel"><button class="close-game" type="button" aria-label="Đóng">×</button><span class="game-tag">🎨 Tô màu theo số</span><h2>Chọn một cuộc phiêu lưu</h2><p>Chọn màu có số, rồi tìm đúng vùng mang số ấy trong tranh.</p><div class="template-grid">${Object.entries(COLORING_TEMPLATES).map(([k, t]) => `<button type="button" data-template="${k}" class="coloring-template-card"><div class="coloring-card-art">${renderColoringArtwork(k, t, true)}</div><div><span>${t.icon}</span><b>${t.name}</b><small>${t.regions.length} vùng đánh số</small></div></button>`).join('')}</div></div>`;
    stage.querySelectorAll('[data-template]').forEach(b => {
      b.onclick = () => openColoring(b.dataset.template);
    });
    stage.querySelector('.close-game').onclick = () => {
      stage.innerHTML = '';
    };
  }

  /** Opens a coloring template and initializes its guided and free-paint tools. */
  function openColoring(key) {
    const t = COLORING_TEMPLATES[key];
    if (!t) return;
    const palette = t.regions.map((region, index) => ({
      color: region[2],
      number: index + 1,
      label: region[1]
    }));
    stage.innerHTML = `<div class="play-panel coloring-workspace"><button class="close-game" type="button" aria-label="Đóng">×</button><div class="workspace-head"><div><button class="back-library" type="button">← Chọn tranh khác</button><h2>${t.icon} ${t.name}</h2><p>Chọn số màu, sau đó chạm vào vùng tranh mang đúng số ấy.</p></div><div class="mode-switch" aria-label="Chế độ tô"><button type="button" class="active" data-mode="guided">Theo số</button><button type="button" data-mode="free">Tự do</button></div></div><div class="coloring-layout"><aside><h3>Bảng màu theo số</h3><div class="palette" aria-label="Chọn màu theo số">${palette.map(c => `<button type="button" style="--c:${c.color}" data-color="${c.color}" data-region-number="${c.number}" aria-label="Màu số ${c.number}: ${c.label}" title="${c.number}. ${c.label}"><span>${c.number}</span></button>`).join('')}</div><div class="free-color-control"><label for="freeColor">Màu tự chọn</label><input id="freeColor" type="color" value="${palette[0].color}"></div><h3>Các vùng trong tranh</h3><div class="color-legend">${t.regions.map((r, i) => `<div data-region-row="${r[0]}"><i style="--legend:${r[2]}">${i + 1}</i><span>${r[1]}</span><b>○</b></div>`).join('')}</div><div class="color-progress">Đã tô <b id="paintProgress">0/${t.regions.length}</b></div><button class="btn" type="button" id="resetColor">Làm lại tranh</button></aside><div class="canvas-wrap"><div class="reference-panel"><div class="reference-title"><span>✨ Tranh mẫu hoàn chỉnh</span><button type="button" id="toggleReference">Ẩn mẫu</button></div><div class="reference-art">${renderColoringArtwork(key, t, true)}</div></div><div class="paint-title">🎨 Tranh của bé · số trong vùng khớp với số trên bảng màu</div>${renderColoringArtwork(key, t, false, true)}<p id="paintMessage" role="status">Chọn màu số 1 để bắt đầu.</p></div></div></div>`;

    const svg = stage.querySelector('.color-picture.detailed');
    const regionGroups = [...svg.querySelectorAll('.paint-region')];
    const fractions = [0.5, 0.4, 0.6, 0.3, 0.7, 0.2, 0.8, 0.1, 0.9];
    const svgMatrix = svg.getScreenCTM();
    const svgPoint = svg.createSVGPoint();

    /** Tests whether a screen-space point lies inside one of an SVG region's shapes. */
    function containsPoint(group, point) {
      return [...group.querySelectorAll('path,rect,circle,ellipse')].some(shape => {
        const localPoint = point.matrixTransform(shape.getScreenCTM().inverse());
        return shape.isPointInFill(localPoint);
      });
    }

    regionGroups.forEach((group, index) => {
      const box = group.getBBox();
      let labelPoint = { x: box.x + box.width / 2, y: box.y + box.height / 2 };
      for (const y of fractions) {
        let found = false;
        for (const x of fractions) {
          svgPoint.x = box.x + box.width * x;
          svgPoint.y = box.y + box.height * y;
          const pointOnScreen = svgPoint.matrixTransform(svgMatrix);
          if (!containsPoint(group, pointOnScreen)) continue;
          const covered = regionGroups.slice(index + 1).some(later => containsPoint(later, pointOnScreen));
          if (!covered) {
            labelPoint = { x: svgPoint.x, y: svgPoint.y };
            found = true;
            break;
          }
        }
        if (found) break;
      }
      const label = document.createElementNS('http://www.w3.org/2000/svg', 'text');
      label.classList.add('paint-number');
      label.setAttribute('x', labelPoint.x);
      label.setAttribute('y', labelPoint.y);
      label.textContent = String(index + 1);
      group.append(label);
    });

    let color = palette[0].color;
    let selectedNumber = palette[0].number;
    let activeMode = 'guided';
    let rewardGiven = false;
    const done = new Set();
    const firstPaletteColor = stage.querySelector('[data-color]');
    firstPaletteColor.classList.add('selected');
    stage.querySelector('.paint-region[data-region-number="1"]').classList.add('expected-target');

    stage.querySelectorAll('[data-color]').forEach(x => {
      x.onclick = () => {
        color = x.dataset.color;
        selectedNumber = +x.dataset.regionNumber;
        stage.querySelectorAll('[data-color]').forEach(y => y.classList.toggle('selected', y === x));
        stage.querySelectorAll('.paint-region').forEach(y => y.classList.toggle('expected-target', y.dataset.regionNumber === String(selectedNumber)));
        stage.querySelector('#paintMessage').textContent = `Đang chọn màu số ${selectedNumber}: ${palette[selectedNumber - 1].label}.`;
      };
    });

    stage.querySelectorAll('[data-mode]').forEach(x => {
      x.onclick = () => {
        activeMode = x.dataset.mode;
        stage.querySelectorAll('[data-mode]').forEach(y => y.classList.toggle('active', y === x));
        stage.querySelector('#freeColor').disabled = activeMode !== 'free';
        stage.querySelector('#paintMessage').textContent = activeMode === 'guided' ? 'Chọn số màu rồi tìm đúng vùng cùng số.' : 'Chế độ tự do: chọn màu bất kỳ rồi chạm vào vùng tranh.';
      };
    });

    stage.querySelector('#toggleReference').onclick = () => {
      const art = stage.querySelector('.reference-art');
      art.hidden = !art.hidden;
      stage.querySelector('#toggleReference').textContent = art.hidden ? 'Hiện mẫu' : 'Ẩn mẫu';
    };

    stage.querySelector('#freeColor').disabled = true;
    stage.querySelector('#freeColor').oninput = event => {
      color = event.target.value;
      selectedNumber = null;
      stage.querySelectorAll('[data-color]').forEach(y => y.classList.remove('selected'));
      stage.querySelectorAll('.paint-region').forEach(y => y.classList.remove('expected-target'));
    };

    /** Applies the selected color to a region and updates progress and rewards. */
    function paintRegion(group) {
      if (activeMode === 'guided' && selectedNumber !== +group.dataset.regionNumber) {
        group.classList.add('paint-wrong');
        setTimeout(() => group.classList.remove('paint-wrong'), 350);
        const expected = +group.dataset.regionNumber;
        stage.querySelector('#paintMessage').textContent = `Vùng này là số ${expected}. Hãy chọn màu số ${expected} trên bảng.`;
        return;
      }
      group.querySelectorAll('path,rect,circle,ellipse').forEach(shape => {
        shape.style.fill = color;
      });
      done.add(group.dataset.region);
      const row = stage.querySelector(`[data-region-row="${group.dataset.region}"]`);
      if (row) {
        row.classList.add('done');
        row.querySelector('b').textContent = '✓';
      }
      stage.querySelector('#paintProgress').textContent = `${done.size}/${t.regions.length}`;
      stage.querySelector('#paintMessage').textContent = done.size === t.regions.length ? '🎉 Hoàn thành bức tranh!' : '✅ Đúng vùng rồi, tô đẹp lắm!';
      if (done.size === t.regions.length && !rewardGiven) {
        rewardGiven = true;
        const st = state();
        st.stars += 5;
        save(st);
        updateUI();
        confetti();
      }
    }

    stage.querySelectorAll('.paint-region').forEach(group => {
      group.onclick = () => paintRegion(group);
      group.onkeydown = event => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          paintRegion(group);
        }
      };
      group.onpointerenter = () => {
        const row = stage.querySelector(`[data-region-row="${group.dataset.region}"]`);
        if (row) row.classList.add('region-hover');
      };
      group.onpointerleave = () => {
        const row = stage.querySelector(`[data-region-row="${group.dataset.region}"]`);
        if (row) row.classList.remove('region-hover');
      };
    });

    stage.querySelector('#resetColor').onclick = () => {
      done.clear();
      rewardGiven = false;
      stage.querySelectorAll('.paint-region path,.paint-region rect,.paint-region circle,.paint-region ellipse').forEach(shape => {
        shape.style.fill = '';
      });
      stage.querySelectorAll('.color-legend>div').forEach(row => {
        row.classList.remove('done');
        row.querySelector('b').textContent = '○';
      });
      stage.querySelector('#paintProgress').textContent = `0/${t.regions.length}`;
      stage.querySelector('#paintMessage').textContent = 'Đã làm mới tranh. Hãy bắt đầu lại nhé!';
    };

    stage.querySelector('.back-library').onclick = coloringLibrary;
    stage.querySelector('.close-game').onclick = () => {
      stage.innerHTML = '';
    };
  }

  /** Renders the Pikachu matching-game gallery and difficulty selector. */
  function matchingLibrary() {
    if (!cfg.connect) return showChildNotice('🧩', 'Trò nối hình đang tạm ẩn', 'Phụ huynh đang tạm ẩn trò nối hình. Bé hãy hỏi bố mẹ nếu muốn chơi nhé.');
    stage.innerHTML = `<div class="play-panel library-panel"><button class="close-game" type="button" aria-label="Đóng">×</button><span class="game-tag">🧩 Luật Pikachu</span><h2>Chọn bộ hình để nối</h2><p>Nối hai hình giống nhau bằng tối đa 3 đoạn thẳng. Đường nối không được đi xuyên qua ô còn hình.</p><div class="match-controls"><label for="matchLevel">Độ khó<select id="matchLevel"><option value="4">Dễ · 4 cặp</option><option value="6" selected>Vừa · 6 cặp</option><option value="8">Khó · 8 cặp</option><option value="12">Siêu khó · 12 cặp</option></select></label></div><div class="template-grid match-themes">${Object.entries(MATCH_THEMES).map(([k, t]) => `<button type="button" data-theme="${k}"><span>${t.icon}</span><b>${t.name}</b><small>${t.items.length} hình</small></button>`).join('')}</div></div>`;
    stage.querySelectorAll('[data-theme]').forEach(b => {
      b.onclick = () => openMatching(b.dataset.theme, +stage.querySelector('#matchLevel').value);
    });
    stage.querySelector('.close-game').onclick = () => {
      stage.innerHTML = '';
    };
  }

  /** Creates a matching board and initializes the path-finding game state. */
  function openMatching(key, count) {
    const theme = MATCH_THEMES[key];
    if (!theme) return;
    const icons = [...theme.items].sort(() => Math.random() - 0.5).slice(0, count);
    const tiles = [...icons, ...icons].sort(() => Math.random() - 0.5);
    const columns = count === 12 ? 6 : 4;
    const rows = tiles.length / columns;
    const board = Array.from({ length: rows }, (_, row) =>
      tiles.slice(row * columns, (row + 1) * columns)
    );
    let first = null;
    let matched = 0;
    let moves = 0;
    let busy = false;
    const directions = [
      { row: -1, column: 0 },
      { row: 0, column: 1 },
      { row: 1, column: 0 },
      { row: 0, column: -1 }
    ];

    /** Finds a clear board path that uses no more than two turns. */
    function findPath(start, end) {
      const startRow = start.row + 1;
      const startColumn = start.column + 1;
      const endRow = end.row + 1;
      const endColumn = end.column + 1;
      const queue = [{ row: startRow, column: startColumn, direction: -1, turns: 0, path: [[startRow, startColumn]] }];
      const visited = new Set([`${startRow},${startColumn},-1,0`]);

      for (let cursor = 0; cursor < queue.length; cursor++) {
        const current = queue[cursor];
        if (current.row === endRow && current.column === endColumn) return current.path;
        directions.forEach((direction, directionIndex) => {
          const nextRow = current.row + direction.row;
          const nextColumn = current.column + direction.column;
          const turns = current.turns + (current.direction === -1 || current.direction === directionIndex ? 0 : 1);
          if (turns > 2 || nextRow < 0 || nextRow > rows + 1 || nextColumn < 0 || nextColumn > columns + 1) return;
          const inside = nextRow > 0 && nextRow <= rows && nextColumn > 0 && nextColumn <= columns;
          if (inside && (nextRow !== endRow || nextColumn !== endColumn) && board[nextRow - 1][nextColumn - 1] !== null) return;
          const stateKey = `${nextRow},${nextColumn},${directionIndex},${turns}`;
          if (visited.has(stateKey)) return;
          visited.add(stateKey);
          queue.push({
            row: nextRow,
            column: nextColumn,
            direction: directionIndex,
            turns,
            path: [...current.path, [nextRow, nextColumn]]
          });
        });
      }
      return null;
    }

    /** Checks whether any remaining identical tile pair can still be connected. */
    function hasAvailablePair() {
      const positionsByIcon = new Map();
      board.forEach((line, row) => line.forEach((icon, column) => {
        if (icon === null) return;
        if (!positionsByIcon.has(icon)) positionsByIcon.set(icon, []);
        positionsByIcon.get(icon).push({ row, column });
      }));
      return [...positionsByIcon.values()].some(positions => {
        for (let i = 0; i < positions.length; i++) {
          for (let j = i + 1; j < positions.length; j++) {
            if (findPath(positions[i], positions[j])) return true;
          }
        }
        return false;
      });
    }

    /** Reorders unmatched tiles until the board has a playable pair. */
    function shuffleRemaining() {
      const active = [];
      const values = [];
      board.forEach((line, row) => line.forEach((icon, column) => {
        if (icon !== null) {
          active.push({ row, column });
          values.push(icon);
        }
      }));
      for (let attempt = 0; attempt < 80; attempt++) {
        values.sort(() => Math.random() - 0.5);
        active.forEach((position, index) => {
          board[position.row][position.column] = values[index];
          const tile = stage.querySelector(`[data-row="${position.row}"][data-column="${position.column}"]`);
          tile.dataset.value = values[index];
          tile.querySelector('span').textContent = values[index];
        });
        if (hasAvailablePair()) break;
      }
      stage.querySelector('#matchStatus').textContent = '🔀 Đã xáo các ô còn lại để mở lối đi mới.';
    }

    stage.innerHTML = `<div class="play-panel pikachu-panel"><button class="close-game" type="button" aria-label="Đóng">×</button><button class="back-library" type="button">← Chọn bộ khác</button><div class="pikachu-heading"><span>${theme.icon}</span><div><h2>Nối hình ${theme.name}</h2><p>Nối giống nhau bằng tối đa <b>3 đoạn thẳng</b>; không đi xuyên qua ô có hình.</p></div></div><div class="game-stat pikachu-stats"><span>Đã nối <b id="pairCount">0/${icons.length}</b> cặp</span><span>Lượt <b id="moveCount">0</b></span><button type="button" class="pikachu-shuffle" id="shuffleMatch">🔀 Xáo bàn</button></div><div class="pikachu-board-wrap"><div class="tile-board pikachu-board" style="--board-columns:${columns}">${board.map((line, row) => line.map((icon, column) => `<button type="button" data-row="${row}" data-column="${column}" data-value="${icon}" aria-label="${theme.name}: ${icon}"><span>${icon}</span></button>`).join('')).join('')}</div><svg class="pikachu-path-overlay" aria-hidden="true"></svg></div><p id="matchStatus" class="pikachu-status" role="status">Chọn hai hình giống nhau có đường nối thông thoáng.</p></div>`;

    const boardElement = stage.querySelector('.pikachu-board');
    const pathOverlay = stage.querySelector('.pikachu-path-overlay');

    /** Draws the selected tile connection over the matching board. */
    function drawPath(path) {
      const overlayRect = pathOverlay.getBoundingClientRect();
      const boardRect = boardElement.getBoundingClientRect();
      const edge = 9;
      pathOverlay.setAttribute('viewBox', `0 0 ${overlayRect.width} ${overlayRect.height}`);
      const points = path.map(([paddedRow, paddedColumn]) => {
        const row = paddedRow - 1;
        const column = paddedColumn - 1;
        const cellRow = Math.max(0, Math.min(rows - 1, row));
        const cellColumn = Math.max(0, Math.min(columns - 1, column));
        let x;
        let y;
        if (column < 0) x = boardRect.left - edge;
        else if (column >= columns) x = boardRect.right + edge;
        else {
          const cell = boardElement.querySelector(`[data-row="${cellRow}"][data-column="${column}"]`);
          x = cell.getBoundingClientRect().left + cell.getBoundingClientRect().width / 2;
        }
        if (row < 0) y = boardRect.top - edge;
        else if (row >= rows) y = boardRect.bottom + edge;
        else {
          const cell = boardElement.querySelector(`[data-row="${row}"][data-column="${cellColumn}"]`);
          y = cell.getBoundingClientRect().top + cell.getBoundingClientRect().height / 2;
        }
        return `${(x - overlayRect.left).toFixed(1)},${(y - overlayRect.top).toFixed(1)}`;
      });
      pathOverlay.innerHTML = `<path class="pikachu-path" d="M ${points.join(' L ')}"/>`;
    }

    /** Clears the currently selected tile. */
    function clearSelection() {
      if (first) first.classList.remove('selected');
      first = null;
    }

    /** Counts straight segments in a path, including turns between directions. */
    function segmentCount(path) {
      let segments = 0;
      let previousDirection = '';
      path.slice(1).forEach((point, index) => {
        const previous = path[index];
        const direction = point[0] === previous[0] ? 'horizontal' : 'vertical';
        if (direction !== previousDirection) {
          segments++;
          previousDirection = direction;
        }
      });
      return segments;
    }

    /** Selects a tile and resolves a valid matching pair when possible. */
    function selectTile(tile) {
      if (busy || tile.disabled) return;
      if (!first) {
        first = tile;
        tile.classList.add('selected');
        stage.querySelector('#matchStatus').textContent = `Đã chọn ${tile.dataset.value}. Hãy chọn hình giống như vậy.`;
        return;
      }
      if (first === tile) {
        clearSelection();
        stage.querySelector('#matchStatus').textContent = 'Đã bỏ chọn. Chọn một hình để bắt đầu.';
        return;
      }

      moves++;
      stage.querySelector('#moveCount').textContent = moves;
      const firstTile = first;
      const start = { row: +firstTile.dataset.row, column: +firstTile.dataset.column };
      const end = { row: +tile.dataset.row, column: +tile.dataset.column };
      if (first.dataset.value !== tile.dataset.value) {
        clearSelection();
        stage.querySelector('#matchStatus').textContent = 'Hai hình chưa giống nhau. Hãy tìm một cặp khác.';
        return;
      }
      const path = findPath(start, end);
      if (!path) {
        clearSelection();
        stage.querySelector('#matchStatus').textContent = 'Đường nối bị ô khác chắn hoặc cần quá 3 đoạn thẳng.';
        return;
      }

      busy = true;
      tile.classList.add('selected');
      drawPath(path);
      stage.querySelector('#matchStatus').textContent = `✨ Nối được bằng ${segmentCount(path)} đoạn thẳng!`;
      setTimeout(() => {
        [firstTile, tile].forEach(matchedTile => {
          matchedTile.disabled = true;
          matchedTile.classList.remove('selected');
          matchedTile.classList.add('matched');
          board[+matchedTile.dataset.row][+matchedTile.dataset.column] = null;
        });
        matched++;
        stage.querySelector('#pairCount').textContent = `${matched}/${icons.length}`;
        pathOverlay.innerHTML = '';
        clearSelection();
        busy = false;
        if (matched === icons.length) {
          const st = state();
          st.stars += count >= 8 ? 15 : 5;
          save(st);
          updateUI();
          confetti();
          stage.querySelector('#matchStatus').textContent = '🎉 Tuyệt vời! Bé đã nối hết các cặp và nhận sao thưởng.';
          const boardWrap = stage.querySelector('.pikachu-board-wrap');
          boardWrap.innerHTML = '<div class="pikachu-victory"><span aria-hidden="true">🎉</span><strong>Hoàn thành xuất sắc!</strong><p>Bé đã nối hết các cặp và nhận sao thưởng.</p><button type="button" class="pikachu-replay">Chơi lại</button></div>';
          boardWrap.querySelector('.pikachu-replay').onclick = () => openMatching(key, count);
        } else if (!hasAvailablePair()) {
          shuffleRemaining();
        } else {
          stage.querySelector('#matchStatus').textContent = '✅ Nối thành công! Tìm cặp tiếp theo.';
        }
      }, 550);
      first = null;
    }

    stage.querySelectorAll('.pikachu-board button').forEach(tile => {
      tile.onclick = () => selectTile(tile);
    });
    stage.querySelector('#shuffleMatch').onclick = () => {
      if (busy) return;
      clearSelection();
      shuffleRemaining();
    };
    if (!hasAvailablePair()) shuffleRemaining();

    stage.querySelector('.back-library').onclick = matchingLibrary;
    stage.querySelector('.close-game').onclick = () => {
      stage.innerHTML = '';
    };
  }

  /** Runs the color-recognition quiz and updates feedback between questions. */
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

    /** Displays the current color question or the completed-quiz result. */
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