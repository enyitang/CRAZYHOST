
let currentSlide = 0;
const slides = document.querySelectorAll('.slide');
const totalSlides = slides.length;

function showSlide(index) {
  if(index >= totalSlides) currentSlide = 0;
  else if(index < 0) currentSlide = totalSlides - 1;
  else currentSlide = index;

  const slidesContainer = document.querySelector('.slides');
  slidesContainer.style.transform = `translateX(-${currentSlide * 100}%)`;
}

// Next / Prev buttons
document.querySelector('.next').addEventListener('click', () => showSlide(currentSlide + 1));
document.querySelector('.prev').addEventListener('click', () => showSlide(currentSlide - 1));

// Auto slide every 5 seconds
setInterval(() => showSlide(currentSlide + 1), 5000);

