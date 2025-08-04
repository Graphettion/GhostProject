const slidesContainer = document.getElementById('carouselSlides');
const slides = document.querySelectorAll('.carousel-slide');
const dots = document.querySelectorAll('.dot');
const nextButtons = document.querySelectorAll('.next');
const prevButtons = document.querySelectorAll('.prev');

let currentIndex = 0;

function updateCarousel(index) {
  const slideWidth = slides[0].clientWidth;
  slidesContainer.style.transform = `translateX(-${index * slideWidth}px)`;

  dots.forEach((dot, i) => {
    dot.classList.toggle('active', i === index);
  });

  currentIndex = index;
}

// Attach event listeners
dots.forEach((dot, index) => {
  dot.addEventListener('click', () => updateCarousel(index));
});

nextButtons.forEach(button => {
  button.addEventListener('click', () => {
    const newIndex = (currentIndex + 1) % slides.length;
    updateCarousel(newIndex);
  });
});

prevButtons.forEach(button => {
  button.addEventListener('click', () => {
    const newIndex = (currentIndex - 1 + slides.length) % slides.length;
    updateCarousel(newIndex);
  });
});

// Handle resize to maintain correct transform
window.addEventListener('resize', () => updateCarousel(currentIndex));

// Initial setup
updateCarousel(currentIndex);