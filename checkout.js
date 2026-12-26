// ===== CHECKOUT =====
// Wymaga: jsPDF (z cdnjs) i cart.js podłączonych wcześniej w checkout.html

const template = document.querySelector('#cart-item-template');
const list = document.querySelector('[data-cart="list"]');
const totalElements = document.querySelectorAll('[data-cart="total"]');
const countElements = document.querySelectorAll('[data-cart="count"]');
const emptyElements = document.querySelectorAll('[data-cart="empty"]');
const checkoutButton = document.querySelector('[data-cart="checkout"]');
const overlay = document.querySelector('.order-overlay');

function formatPrice(value) {
    return value.toFixed(2) + '$';
}

// ---------- Wyświetlanie koszyka ----------

function renderCart() {
    const cart = readCard();
    list.innerHTML = '';

    cart.forEach((item) => {
        const row = template.content.cloneNode(true);
        const field = (name) => row.querySelector(`[data-field="${name}"]`);

        if (field('image')) {
            field('image').src = item.image;
            field('image').alt = item.name;
        }

        if (field('name')) field('name').textContent = item.name;
        if (field('unit-price')) field('unit-price').textContent = formatPrice(item.price);
        if (field('price')) field('price').textContent = formatPrice(item.price * item.quantity);

        // Dropdown z liczbą 1–10
        const select = field('quantity');
        if (select) {
            for (let n = 1; n <= MAX_QUANTITY; n++) {
                select.add(new Option(n, n, false, n == item.quantity));
            }

            select.addEventListener('change', () => {
                changeQuantity(item.id, parseInt(select.value, 10));
            });
        }

        const remove = field('remove');
        if (remove) remove.addEventListener('click', () => removeItem(item.id));

        list.appendChild(row);
    });

    const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);

    totalElements.forEach((el) => { el.textContent = formatPrice(total); });
    countElements.forEach((el) => { el.textContent = count; });
    emptyElements.forEach((el) => { el.hidden = cart.length > 0; });

    updateCheckoutButton();
}

function changeQuantity(id, quantity) {
    const cart = readCard();
    const item = cart.find((i) => i.id == id);
    if (item) item.quantity = quantity;
    saveCart(cart);
    renderCart();
}

function removeItem(id) {
    saveCart(readCard().filter((i) => i.id !== id));
    renderCart();
}

// Przycisk Checkout nieaktywny, gdy koszyk jest pusty
function updateCheckoutButton() {
    if (checkoutButton) checkoutButton.disabled = readCard().length == 0;
}

// ---------- Paragon PDF ----------

function createRecipt(cart) {
    const { jsPDF } = window.jspdf; // małe litery: window.jspdf
    const doc = new jsPDF();
    const date = new Date();
    const orderNumber = 'UB-' + date.getTime().toString().slice(-8);
    let y = 20;

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(24);
    doc.text('uBread\u00AE', 20, y);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(11);
    y += 10;
    doc.text('Receipt', 20, y);
    doc.text(`Order: ${orderNumber}`, 190, y, { align: 'right' });
    y += 6;
    doc.text(`Date: ${date.toLocaleString('en-US')}`, 190, y, { align: 'right' });

    // Nagłówki tabeli
    y += 14;
    doc.setFont('helvetica', 'bold');
    doc.text('Product', 20, y);
    doc.text('Qty', 130, y, { align: 'right' });
    doc.text('Price', 160, y, { align: 'right' });
    doc.text('Total', 190, y, { align: 'right' });
    y += 3;
    doc.line(20, y, 190, y);
    doc.setFont('helvetica', 'normal');

    // Produkty
    cart.forEach((item) => {
        y += 8;
        if (y > 270) { doc.addPage(); y = 20; } // nowa strona przy długim zamówieniu

        const name = doc.splitTextToSize(item.name, 95); // długa nazwa łamie się
        doc.text(name, 20, y);
        doc.text(String(item.quantity), 130, y, { align: 'right' });
        doc.text(formatPrice(item.price), 160, y, { align: 'right' });
        doc.text(formatPrice(item.price * item.quantity), 190, y, { align: 'right' });
        y += (name.length - 1) * 5;
    });

    // Suma
    const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    y += 5;
    doc.line(20, y, 190, y);
    y += 10;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(14);
    doc.text(`Total: ${formatPrice(total)}`, 190, y, { align: 'right' });

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(10);
    doc.text('Thank you for your order!', 20, y + 20);

    doc.save('receipt.pdf');
}

// ---------- Kliknięcie Checkout ----------

const ORDER_TIME = 2000;    // jak długo widać "Placing your order..." (ms)
const REDIRECT_TIME = 1000; // przerwa na pobranie pliku przed przejściem na index.html (ms)

function showOrderError() {
    const text = overlay.querySelector('p');
    const spinner = overlay.querySelector('.order-spinner');

    text.textContent = 'Something went wrong. Please try again.';
    spinner.hidden = true;

    setTimeout(() => {
        overlay.hidden = true;
        spinner.hidden = false;
        text.textContent = 'Placing your order...';
        updateCheckoutButton();
    }, 2500);
}

if (checkoutButton) {
    checkoutButton.addEventListener('click', () => {
        const cart = readCard();
        if (cart.length == 0) return;

        overlay.hidden = false;
        checkoutButton.disabled = true;

        setTimeout(() => {
            try {
                createRecipt(cart);
            } catch (e) {
                console.error(e);
                showOrderError(); // koszyk zostaje nietknięty
                return;
            }

            saveCart([]);
            setTimeout(() => { window.location.href = 'index.html'; }, REDIRECT_TIME);
        }, ORDER_TIME);
    });
}

renderCart();