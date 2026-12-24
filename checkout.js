const template = document.querySelector('#card-item-template')
const list = document.querySelector('[data-cart="list"]')
const totalElements = document.querySelectorAll('[data-cart="total"]')
const countElements = document.querySelectorAll('[data-cart="count"]')
const emptyElements = document.querySelectorAll('[data-cart="empty"]')

function formatPrice(value) {
    return value.toFixed(2) + '$';
}

function renderCart() {
    const cart = readCard();
    list.innerHTML = ''

    cart.forEach((item) => {
        const row = template.content.cloneNode(true);
        const field = (name) => row.querySelector('[data-field="${name}"]')

        if (field('image')) {
            field('image').src = item.image;
            field('image').alt = item.name;
        }

        if (field('name')) field('name').textContent = item.name;
        if (field('unit-price')) field('unit-price').textContent = formatPrice(item.price)
        if (field('price')) field('price').textContent = formatPrice(item.price * item.quantity);
        
        
        const select = field('quantity');
        if (select) {
            for (let n = 1; n <= MAX_QUANTITY; n++) {
                select.add(new Option(n,n,false,n == item.quantity));
            }

            select.addEventListener('change', () => {
                changeQuantity(item.id, parseInt(select.value, 10))
            });
        }

        const remove = field('remove');
        if (remove) remove.addEventListener('click', () => removeItem(item.id));
        list.appendChild(row);
    });

    const total = cart.reduce((sum,item) => sum + item.price * item.quantity, 0)
    const count = cart.reduce((sum,item) => sum + item.quantity, 0);

    totalElements.forEach((el) => {el.textContent = formatPrice(total); });
    countElements.forEach((el) => {el.textContent = count;});
    emptyElements.forEach((el) => {el.hidden = cart.length > 0;})
}

function changeQuantity(id,quantity) {
    const cart = readCard();
    const item = cart.find((i) => i.id ==id);
    if (item) item.quantity = quantity;
    saveCart(cart);
    renderCart();
}

function removeItem(id) {
    saveCart(readCard().filter((i) => i.id !== id));
    renderCart();
}

renderCart();