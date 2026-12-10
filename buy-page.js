const summaryEl = document.querySelector('.summary');
const priceEl = document.querySelector('.price');
const addBtn = document.querySelector('.add-btn');
const imageEl = document.querySelector('.preview');   // może być null
const boxEl = document.getElementById('box');   
const boxListEl = document.querySelector('.box-list');   // może być null       // może być null

const baseText = summaryEl.textContent;
const baseImage = imageEl ? imageEl.getAttribute('src') : null;

// zwykłe grupy (box jest wykluczony, bo ma własną obsługę)
document.querySelectorAll('.group:not(#box)').forEach(group => {
  group.addEventListener('click', e => {
    const btn = e.target.closest('button');
    if (!btn) return;

    group.querySelectorAll('button').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    if (btn.dataset.num && typeof goToSlide === 'function') {
      goToSlide(parseInt(btn.dataset.num, 10) - 1);
    }

    updateSummary();
  });
});

// plus / minus w boxie
// plus / minus w boxie
if (boxEl) {
  boxEl.addEventListener('click', e => {
    const btn = e.target.closest('.plus, .minus');
    if (!btn || btn.disabled) return;

    const item = btn.closest('.box-item');
    const countEl = item.querySelector('.count');
    const count = parseInt(countEl.textContent, 10);
    const isPlus = btn.classList.contains('plus');
    countEl.textContent = isPlus ? count + 1 : count - 1;

    // NOWE: po kliknięciu plusa przejdź na slajd z data-num pozycji
    if (isPlus && item.dataset.num && typeof goToSlide === 'function') {
      goToSlide(parseInt(item.dataset.num, 10) - 1);
    }

    updateSummary();
  });
}

// limit z aktywnego przycisku z data-amount (0 = nie wybrano)
function getMax() {
  const withAmount = [...document.querySelectorAll('.group:not(#box) .active')]
    .filter(b => b.dataset.amount);
  return withAmount.length
    ? parseInt(withAmount[withAmount.length - 1].dataset.amount, 10)
    : 0;
}

function getBoxTotal() {
  if (!boxEl) return 0;
  return [...boxEl.querySelectorAll('.count')]
    .reduce((sum, c) => sum + parseInt(c.textContent, 10), 0);
}

function updateBox() {
  if (!boxEl) return;
  const max = getMax();

  // jeśli nowy rozmiar ma mniejszy limit niż aktualny wybór, wyzeruj
  if (getBoxTotal() > max) {
    boxEl.querySelectorAll('.count').forEach(c => c.textContent = '0');
  }

  const total = getBoxTotal();
  boxEl.querySelectorAll('.box-item').forEach(item => {
    const count = parseInt(item.querySelector('.count').textContent, 10);
    item.querySelector('.plus').disabled = max === 0 || total >= max;
    item.querySelector('.minus').disabled = max === 0 || count === 0;
  });

  const info = boxEl.querySelector('.box-info');
  if (info) info.textContent = max === 0 ? 'Choose a size first' : `${total}/${max}`;
}

function updateSummary() {
  updateBox();

  const active = [...document.querySelectorAll('.group:not(#box) .active')];

  // tekst: baza + opcje + pozycje z boxa
  const extras = active.map(b => b.dataset.value).filter(v => v);
  let text = [baseText, ...extras].join(' ');

  

  let boxPrice = 0;
  if (boxEl) {
    const items = [...boxEl.querySelectorAll('.box-item')]
      .map(item => ({
        name: item.dataset.value,
        count: parseInt(item.querySelector('.count').textContent, 10),
        price: parseFloat(item.dataset.price) || 0
      }))
      .filter(i => i.count > 0);

    boxPrice = items.reduce((sum, i) => sum + i.price * i.count, 0);

  // lista punktowana
  if (boxListEl) {
    boxListEl.innerHTML = '';
    items.forEach(i => {
      const li = document.createElement('li');
      li.textContent = `${i.count}x ${i.name}`;
      boxListEl.appendChild(li);
    });
  }
}
summaryEl.textContent = text;

  // cena
  const total = active.reduce((sum, b) => sum + (parseFloat(b.dataset.price) || 0), 0) + boxPrice;
  priceEl.textContent = '$' + total.toFixed(2);

  // obrazek (tylko jeśli strona ma .preview)
  if (imageEl) {
    const withImage = active.filter(b => b.dataset.image);
    imageEl.src = withImage.length
      ? withImage[withImage.length - 1].dataset.image
      : baseImage;
  }

  // przycisk: każda zwykła grupa wybrana + box wypełniony do limitu
  const allSelected = [...document.querySelectorAll('.group:not(#box)')]
    .every(g => g.querySelector('.active'));
  const boxFull = !boxEl || (getMax() > 0 && getBoxTotal() === getMax());
  addBtn.disabled = !(allSelected && boxFull);
}

addBtn.addEventListener('click', () => {
  alert('Added: ' + summaryEl.textContent + ' for ' + priceEl.textContent);
});

updateSummary();   // ustawia stan początkowy (zablokowane plusy)