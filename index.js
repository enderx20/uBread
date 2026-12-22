document.documentElement.classList.add('js');


const HERO_STEPS = {
    'show-bread': 0.05,
    'show-name': 0.05,
    'show-hint': 0.25,
};

const CARD_STEPS = {
  'show-image': 0.1,
  'show-text': 0.3
};

const FINAL_STEPS = {
  'show-image': 0.15,
  'show-title': 0.35,
  'show-price': 0.55,
  'show-button': 0.75
}

function updateSteps(section,steps) {
  const rect = section.getBoundingClientRect();
  const progress = -rect.top / (rect.height - window.innerHeight);

  for (const className in steps) {
    section.classList.toggle(className, progress > steps[className]);
  }
}

const hero = document.querySelector('.scroll-container')
const cards = document.querySelectorAll('.card')
const finalCards = document.querySelectorAll('.final')

function updateOnScroll () {
  updateSteps(hero, HERO_STEPS);
  cards.forEach((card) => updateSteps(card, CARD_STEPS));
  finalCards.forEach((card) => updateSteps(card, FINAL_STEPS))
}

window.addEventListener('scroll', updateOnScroll, {passive: true});
window.addEventListener('resize', updateOnScroll);

updateOnScroll();