let slideIndex = 0;
const slidesWrapper = document.querySelector(".slides-wrapper");
const slides = document.querySelectorAll(".mySlides");
const totalSlides = slides.length - 1;
const nextButton = document.querySelector(".next");
const prevButton = document.querySelector(".prev");

let isAnimating = false;

function showSlides() {
    slidesWrapper.style.transform =
        `translateX(-${slideIndex * 100}%)`;
}

function nextSlide() {
    if (isAnimating) return;
    isAnimating = true;
    slideIndex++;
    showSlides();
}

function previousSlide() {
    if (isAnimating) return;
    isAnimating = true;
    if (slideIndex === 0) {
        slideIndex = totalSlides;
        slidesWrapper.style.transition = "none";
        showSlides();

        slidesWrapper.offsetHeight;
        slideIndex = totalSlides - 1;
        slidesWrapper.style.transition =
            "transform 0.7s ease-in-out";
        showSlides();
    } else {
        slideIndex--;
        showSlides();
    }
}

nextButton.addEventListener("click", nextSlide);
prevButton.addEventListener("click", previousSlide);
slidesWrapper.addEventListener(
    "transitionend",
    function () {
        if (slideIndex === totalSlides) {
            slidesWrapper.style.transition = "none";
            slideIndex = 0;
            showSlides();
            slidesWrapper.offsetHeight;
            slidesWrapper.style.transition =
                "transform 0.7s ease-in-out";
        }
        isAnimating = false;
    }
);

let touchStartX = 0;
let touchEndX = 0;

const carousel = document.querySelector(".slideshow-container");
carousel.addEventListener("touchstart", function (e) {
    touchStartX = e.changedTouches[0].screenX;
}, { passive: true });

carousel.addEventListener("touchend", function (e) {
    touchEndX = e.changedTouches[0].screenX;
    const swipeDistance = touchStartX - touchEndX;
    if (Math.abs(swipeDistance) > 50) {
        if (swipeDistance > 0) {
            nextSlide();
        } else {
            previousSlide();
        }
    }
}, { passive: true });
showSlides();