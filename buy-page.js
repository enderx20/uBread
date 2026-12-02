 const summaryEl = document.querySelector('.summary');
  const baseText = summaryEl.textContent;   // zapamiętany oryginał: "chleb"

  document.querySelectorAll('.group').forEach(group => {
    group.addEventListener('click', e => {
      const btn = e.target.closest('button');
      if (!btn) return;

      group.querySelectorAll('button').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      updateSummary();
    });
  });

  function updateSummary() {
    const extras = [...document.querySelectorAll('.group .active')]
      .map(b => b.dataset.value)
      .filter(v => v);

    // baza + dopisane opcje, np. "chleb średni krojony"
    summaryEl.textContent = [baseText, ...extras].join(' ');
  }