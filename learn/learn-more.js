document.documentElement.classList.add('js');

// ---------- Kiedy co się pojawia ----------
// 0 = karta właśnie wypełniła ekran (sama biel), 1 = koniec karty.
// Większa liczba = trzeba zjechać niżej.
const CARD_STEPS = {
    'show-image': 0.1,
    'show-text': 0.3,
};

const FINAL_STEPS = {
    'show-image': 0.15,
    'show-title': 0.35,
    'show-price': 0.55,
    'show-button': 0.75,
};

// ---------- Ekran startowy: odejmij wysokość menu ----------
const hero = document.querySelector('.hero');

function updateHeroHeight() {
    hero.style.setProperty('--hero-offset', `${hero.offsetTop}px`);
}

// ---------- Karty i karta finałowa ----------
function updateSteps(section, steps) {
    const rect = section.getBoundingClientRect();
    const progress = -rect.top / (rect.height - window.innerHeight);

    for (const className in steps) {
        section.classList.toggle(className, progress > steps[className]);
    }
}

const cards = document.querySelectorAll('.card');
const finalCards = document.querySelectorAll('.final');

function updateOnScroll() {
    cards.forEach((card) => updateSteps(card, CARD_STEPS));
    finalCards.forEach((card) => updateSteps(card, FINAL_STEPS));
}

window.addEventListener('scroll', updateOnScroll, { passive: true });
window.addEventListener('resize', () => {
    updateHeroHeight();
    updateOnScroll();
});
window.addEventListener('load', updateHeroHeight);

updateHeroHeight();
updateOnScroll();