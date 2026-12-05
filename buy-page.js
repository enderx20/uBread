const summaryEl = document.querySelector('.summary');
const priceEl = document.querySelector('.price');
const addBtn = document.querySelector('.add-btn');
const imageEl = document.querySelector('.preview');

const baseText = summaryEl.textContent;         // "uSpread®"
const baseImage = imageEl.getAttribute('src');  // oryginalny obrazek

document.querySelectorAll('.group').forEach(group => {
  group.addEventListener('click', e => {
    const btn = e.target.closest('button');
    if (!btn) return;

    group.querySelectorAll('button').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    // przejście galerii na slajd o numerze z data-num (numeracja od 1)
    if (btn.dataset.num) goToSlide(parseInt(btn.dataset.num, 10) - 1);

    updateSummary();
  });
});

function updateSummary() {
  const active = [...document.querySelectorAll('.group .active')];

  const extras = active.map(b => b.dataset.value).filter(v => v);
  summaryEl.textContent = [baseText, ...extras].join(' ');

  const total = active.reduce((sum, b) => sum + (parseFloat(b.dataset.price) || 0), 0);
  priceEl.textContent = '$' + total.toFixed(2);

  const withImage = active.filter(b => b.dataset.image);
  imageEl.src = withImage.length
    ? withImage[withImage.length - 1].dataset.image
    : baseImage;

  const allSelected = [...document.querySelectorAll('.group')]
    .every(g => g.querySelector('.active'));
  addBtn.disabled = !allSelected;
}

addBtn.addEventListener('click', () => {
  alert('Added: ' + summaryEl.textContent + ' for ' + priceEl.textContent);
});