let currentIndex = 0;
const track = document.getElementById('gallery');
const slides = document.querySelectorAll('.slide');
const totalSlides = slides.length;

function changeSlide(direction) {
    currentIndex = (currentIndex + direction + totalSlides) % totalSlides;

    // Pobierz dokładną pozycję X docelowego slajdu względem początku taśmy
    const targetOffset = slides[currentIndex].offsetLeft;
    track.style.transform = `translateX(-${targetOffset}px)`;
}