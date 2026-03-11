const sliderContainer = document.querySelector(".slider-container");
const slides = document.querySelector(".slides");
const photos = Array.from(slides.children);
let currentIndex = 0;

// Устанавливаем начальное смещение
slides.style.transform = `translateX(${-currentIndex * 100}%)`;

function moveTo(index) {
    if (index >= photos.length) index = 0;
    if (index < 0) index = photos.length - 1;
    currentIndex = index;
    slides.style.transform = `translateX(${-currentIndex * 100}%)`;
}

// Обработка нажатия кнопок
sliderContainer.addEventListener("click", event => {
    if(event.target.classList.contains("prev")) {
        moveTo(currentIndex - 1);
    }
    else if(event.target.classList.contains("next")) {
        moveTo(currentIndex + 1);
    }
});