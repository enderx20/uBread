const CART_COOKIE = 'ubread_cart'
const CART_DAYS = 7;

const MAX_QUANTITY = 10;


const USE_COOKIES = location.protocol !== 'file:'

function readCard() {
    let text = null;

    if (USE_COOKIES) {
        const cookie = document.cookie
            .split('; ')
            .find((part) => part.startsWith(CART_COOKIE + '='))
       if (cookie) text = decodeURIComponent(cookie.slice(CART_COOKIE.length +1));
    }
    else {
        try { text = localStorage.getItem(CART_COOKIE);} catch (e) {}

    }

    try{
        const cart = JSON.parse(text);
        return Array.isArray(cart) ? cart : [];
    } catch (e) {
        return [];
    }
}

function saveCart(cart) {
    const text = JSON.stringify(cart);

    if (USE_COOKIES) {
        const maxAge = CART_DAYS * 24 * 60 * 60;
        document.cookie = `${CART_COOKIE}=${encodeURIComponent(text)}; max-age=${maxAge}; path=/; SameSite=Lax`;
        
    }
    else{
        try {localStorage.setItem(CART_COOKIE, text); } catch (e) {}

    }
}


function addToCart (product) {
    const cart = readCard();
    const existing = cart.find((item) => item.id == product.id);

    if (existing) {
        existing.quantity = Math.min(existing.quantity + 1, MAX_QUANTITY)

    } else {
        cart.push({ ...product, quantity: 1})
        
    }

    saveCart(cart)
}



const ADD_BUTTON = '.add-btn';

const PRODUCT_BOX = '.summary-div';
const PRODUCT_NAME = '.summary'
const PRODUCT_PRICE = ".price";
const PRODUCT_IMAGE = '.summary-image img';

function readPrice(text) {
    const number = parseFloat(text.replace(',', '.').replace(/[^0-9.]/g, ''))
    return isNaN(number) ? 0 : number;
}

document.querySelectorAll(ADD_BUTTON).forEach((button) => {
    const originalText = button.textContent;
    button.addEventListener('click', () => {
        const box = button.closest(PRODUCT_BOX);
        if(!box) return;

        const name = box.querySelector(PRODUCT_NAME).textContent.trim();
        const price = readPrice(box.querySelector(PRODUCT_PRICE).textContent)
        const image = box.querySelector(PRODUCT_IMAGE).src

        addToCart ({
            id: `${name}|${price}|${image}`,
            name,
            price,
            image,
        });

        button.textContent = "Added";
        setTimeout(() => {button.textContent = originalText;}, 1200)
    })
})