document.addEventListener('DOMContentLoaded', () => {
  let timer = null;
  let remaining = 0;
  const start = document.querySelector('#startPractice');
  const display = document.querySelector('#countdown');

  function tone(ok) {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      const c = new AudioCtx();
      const o = c.createOscillator();
      const g = c.createGain();
      o.connect(g);
      g.connect(c.destination);
      o.frequency.value = ok ? 700 : 190;
      g.gain.value = 0.1;
      o.start();
      g.gain.exponentialRampToValueAtTime(0.001, c.currentTime + 0.3);
      o.stop(c.currentTime + 0.31);
    } catch (e) {}
  }

  function update() {
    if (!display) return;
    display.textContent = remaining
      ? `⏱ ${String(Math.floor(remaining / 60)).padStart(2, '0')}:${String(remaining % 60).padStart(2, '0')}`
      : '⏱ Không giới hạn';
  }

  if (start) {
    start.addEventListener('click', () => {
      clearInterval(timer);
      const timeEl = document.querySelector('#timeLimit');
      remaining = timeEl ? +timeEl.value : 0;
      update();
      if (remaining > 0) {
        timer = setInterval(() => {
          remaining--;
          update();
          if (remaining <= 0) {
            clearInterval(timer);
            document.querySelector('#nextQuestion')?.click();
          }
        }, 1000);
      }
    }, true);
  }

  document.addEventListener('click', e => {
    if (e.target.classList.contains('option')) {
      setTimeout(() => tone(e.target.classList.contains('correct')), 30);
    }
  });
});