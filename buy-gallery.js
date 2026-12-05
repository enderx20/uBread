let currentIndex = 0;
const track = document.getElementById('gallery');
const slides = document.querySelectorAll('.slide');
const totalSlides = slides.length;

// przejście na konkretny slajd (index od 0)
function goToSlide(index) {
    if (index < 0 || index >= totalSlides) return;   // ignoruje błędny numer
    currentIndex = index;

    const targetOffset = slides[currentIndex].offsetLeft;
    track.style.transform = `translateX(-${targetOffset}px)`;
}

// strzałki: poprzedni / następny
function changeSlide(direction) {
    goToSlide((currentIndex + direction + totalSlides) % totalSlides);
}