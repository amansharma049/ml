const sliderContainer = document.getElementById("slider-container");
const slides = document.querySelectorAll(".slide");
const prevArrow = document.getElementById("prev-arrow");
const nextArrow = document.getElementById("next-arrow");
const dotsContainer = document.querySelector(".dots-container");

const images = [
  "img/Carousel_1.jpg",
  "img/pmegp_banner_v2.jpg",
  "https://www.colorchalk.com/wp-content/uploads/2025/07/ganges.jpeg"
];

let currentSlide = 0;

// Function to wrap each letter of h2 in a span
function wrapLettersInSpans() {
  slides.forEach((slide) => {
    const h2 = slide.querySelector(".content-container h2");
    if (h2 && !h2.dataset.wrapped) {
      const text = h2.textContent;
      h2.innerHTML = "";
      text.split("").forEach((char, index) => {
        const span = document.createElement("span");
        span.textContent = char;
        span.style.transitionDelay = `${index * 0.05}s`;
        h2.appendChild(span);
      });
      h2.dataset.wrapped = "true";
    }
  });
}

function triggerH2Animation(slideElement) {
  const h2Spans = slideElement.querySelectorAll(".content-container h2 span");
  h2Spans.forEach((span) => {
    span.style.opacity = "1";
    span.style.transform = "translateY(0)";
  });
}

function updateSlider() {
  sliderContainer.style.backgroundImage = `url(${images[currentSlide]})`;

  slides.forEach((slide) => {
    slide.classList.remove("active");
    const h2Spans = slide.querySelectorAll(".content-container h2 span");
    h2Spans.forEach((span) => {
      span.style.opacity = "0";
      span.style.transform = "translateY(20px)";
      span.style.transitionDelay = "0s";
    });
  });
  document
    .querySelectorAll(".dot")
    .forEach((dot) => dot.classList.remove("active"));

  slides[currentSlide].classList.add("active");
  dotsContainer.children[currentSlide].classList.add("active");

  setTimeout(() => {
    triggerH2Animation(slides[currentSlide]);
  }, 100);
}

function nextSlide() {
  currentSlide = (currentSlide + 1) % slides.length;
  updateSlider();
}

function prevSlide() {
  currentSlide = (currentSlide - 1 + slides.length) % slides.length;
  updateSlider();
}

function createDots() {
  images.forEach((_, index) => {
    const dot = document.createElement("span");
    dot.classList.add("dot");
    dot.addEventListener("click", () => {
      currentSlide = index;
      updateSlider();
    });
    dotsContainer.appendChild(dot);
  });
}

if (prevArrow) {
  prevArrow.addEventListener("click", prevSlide);
}
if (nextArrow) {
  nextArrow.addEventListener("click", nextSlide);
}

createDots();
wrapLettersInSpans();
updateSlider();

let autoSlideInterval = setInterval(nextSlide, 5000);

sliderContainer.addEventListener("mouseenter", () => {
  clearInterval(autoSlideInterval);
});

sliderContainer.addEventListener("mouseleave", () => {
  autoSlideInterval = setInterval(nextSlide, 5000);
});
