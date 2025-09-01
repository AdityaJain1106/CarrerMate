const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('active');
});


const steps = document.querySelectorAll(".step");
const hiwImage = document.getElementById("hiw-image");

const images = {
  1: "img/step1.png",
  2: "img/step2.png",
  3: "img/step3.png",
  4: "img/step4.png",
  5: "img/step5.png"
};


steps.forEach(step => {
  step.addEventListener("click", () => {
    // Remove active from all
    steps.forEach(s => s.classList.remove("active"));
    
    // Add active to clicked
    step.classList.add("active");

    // Update image
    const stepNum = step.dataset.step;
    hiwImage.src = images[stepNum];
  });
});




const wrapper = document.getElementById("testimonialWrapper");
const nextBtn = document.getElementById("nextBtn");
const prevBtn = document.getElementById("prevBtn");

let position = 0;
let cardCount = 6;
let autoSlide;

// Determine number of cards shown at once
function getVisibleCount() {
  if (window.innerWidth >= 900) return 3;
  if (window.innerWidth >= 600) return 2;
  return 1;
}

// Update slider position
function updateSlider() {
  const visible = getVisibleCount();
  const cardWidth = wrapper.querySelector(".testimonial-card").offsetWidth;
  const maxPosition = cardCount - visible;
  if (position > maxPosition) position = 0;
  if (position < 0) position = maxPosition;
  wrapper.style.transform = `translateX(-${position * cardWidth}px)`;
}

// Next/Prev click
nextBtn.addEventListener("click", () => {
  position++;
  updateSlider();
  resetAutoSlide();
});

prevBtn.addEventListener("click", () => {
  position--;
  updateSlider();
  resetAutoSlide();
});

// Auto slide every 4s
function startAutoSlide() {
  autoSlide = setInterval(() => {
    position++;
    updateSlider();
  }, 4000);
}

function resetAutoSlide() {
  clearInterval(autoSlide);
  startAutoSlide();
}

// On resize
window.addEventListener("resize", () => {
  updateSlider();
});

// Init
updateSlider();
startAutoSlide();
