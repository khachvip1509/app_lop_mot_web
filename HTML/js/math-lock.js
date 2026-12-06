document.addEventListener('click', e => {
  if (!e.target.classList.contains('option') || !e.target.closest('#mathBankQuiz')) return;
  const optBox = e.target.closest('#bankOptions');
  if (!optBox) return;
  const buttons = [...optBox.querySelectorAll('.option')];
  setTimeout(() => {
    buttons.forEach(b => {
      b.disabled = true;
      b.classList.add('answer-locked');
      if (!b.classList.contains('correct') && !b.classList.contains('wrong')) {
        b.classList.add('answer-muted');
      }
    });
  }, 20);
}, true);