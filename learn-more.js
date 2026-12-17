document.documentElement.classList.add('js');

// ---------- Ekran startowy: odejmij wysokość menu ----------
const hero = document.querySelector('.hero');

function updateHeroHeight() {
    hero.style.setProperty('--hero-offset', `${hero.offsetTop}px`);
}

// ---------- Karty: najpierw obrazek, po dalszym scrollowaniu tekst ----------
const cards = document.querySelectorAll('.card');

// Jak wysoko musi wjechać karta (1 = dół ekranu, 0 = góra ekranu)
const IMAGE_AT = 0.05;
const TEXT_AT = 0.002; // mniejsza liczba = trzeba zjechać niżej, żeby zobaczyć tekst

function updateCards() {
    cards.forEach((card) => {
        const position = card.getBoundingClientRect().top / window.innerHeight;
        if (position < IMAGE_AT) card.classList.add('show-image');
        if (position < TEXT_AT) card.classList.add('show-text');
    });
}

// ---------- Karta finałowa: obrazek -> cena -> przycisk ----------
const finalCard = document.querySelector('.final');

function updateFinalCard() {
    const rect = finalCard.getBoundingClientRect();
    // 0 = początek karty finałowej, 1 = jej koniec
    const progress = -rect.top / (rect.height - window.innerHeight);

    finalCard.classList.toggle('show-image', rect.top < window.innerHeight * 0.5);
    finalCard.classList.toggle('show-price', progress > 0.3);
    finalCard.classList.toggle('show-button', progress > 0.65);
}

function updateOnScroll() {
    updateCards();
    updateFinalCard();
}

window.addEventListener('scroll', updateOnScroll, { passive: true });
window.addEventListener('resize', () => {
    updateHeroHeight();
    updateOnScroll();
});
window.addEventListener('load', updateHeroHeight);

updateHeroHeight();
updateOnScroll();