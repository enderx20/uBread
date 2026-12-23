let currentIndex = 0;
const track = document.getElementById('gallery');
const slides = document.querySelectorAll('.slide');
const totalSlides = slides.length;

// ustawia każdy slajd na dokładną szerokość okna i przesuwa taśmę
function layout() {
    const w = track.parentElement.clientWidth;   // szerokość .image-view

    track.style.gap = '0';
    slides.forEach(s => {
        s.style.flex = `0 0 ${w}px`;
        s.style.width = `${w}px`;
        s.style.maxWidth = 'none';
        s.style.margin = '0';
    });

    track.style.transform = `translateX(-${currentIndex * w}px)`;
}

function goToSlide(index) {
    if (index < 0 || index >= totalSlides) return;
    currentIndex = index;
    layout();
}

function changeSlide(direction) {
    goToSlide((currentIndex + direction + totalSlides) % totalSlides);
}

window.addEventListener('resize', layout);
window.addEventListener('load', layout);
layout();