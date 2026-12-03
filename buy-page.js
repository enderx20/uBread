  const summaryEl = document.querySelector('.summary');
  const priceEl = document.querySelector('.price');
  const addBtn = document.querySelector('.add-btn');
  const baseText = summaryEl.textContent;   // "chleb"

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
    const active = [...document.querySelectorAll('.group .active')];

    const extras = active.map(b => b.dataset.value).filter(v => v);
    summaryEl.textContent = [baseText, ...extras].join(' ');

    const total = active.reduce((sum, b) => sum + (parseFloat(b.dataset.price) || 0), 0);
    priceEl.textContent = '$' + total.toFixed(2);

    // przycisk aktywny tylko, gdy KAŻDA grupa ma zaznaczoną opcję
    const allSelected = [...document.querySelectorAll('.group')]
      .every(g => g.querySelector('.active'));
    addBtn.disabled = !allSelected;
  }

  addBtn.addEventListener('click', () => {
    alert('Dodano: ' + summaryEl.textContent + ' za ' + priceEl.textContent);
  });