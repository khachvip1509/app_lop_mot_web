document.addEventListener('DOMContentLoaded', () => {
  let dots = [];
  let current = 0;
  const nav = document.querySelector('#questionNavigator');
  const start = document.querySelector('#startPractice');
  const next = document.querySelector('#nextQuestion');
  const count = document.querySelector('#questionCount');

  function build() {
    const n = Math.max(1, +(count?.value || 10));
    dots = Array(n).fill('unanswered');
    current = 0;
    draw();
  }

  function draw() {
    if (!nav) return;
    nav.innerHTML = dots
      .map((x, i) => `<button type="button" class="question-dot ${x} ${i === current ? 'current' : ''}" data-i="${i}">${i + 1}</button>`)
      .join('');
    nav.querySelectorAll('button').forEach(b => {
      b.onclick = () => {
        if (+b.dataset.i === current) return;
        alert('Phiên bản Toán hiện cho phép theo dõi trạng thái câu. Điều hướng tự do đầy đủ đã có ở Tiếng Việt, Tiếng Anh và IQ.');
      };
    });
  }

  start?.addEventListener('click', build, true);

  document.addEventListener('click', e => {
    if (e.target.classList.contains('option') && e.target.closest('#mathBankQuiz')) {
      setTimeout(() => {
        if (current < dots.length) {
          dots[current] = e.target.classList.contains('correct') ? 'answered-correct' : 'answered-wrong';
          draw();
        }
      }, 50);
    }
  });

  next?.addEventListener('click', () => {
    if (current < dots.length - 1) {
      current++;
      draw();
    }
  }, true);
});