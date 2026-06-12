document.addEventListener("DOMContentLoaded", () => {
  const track = document.getElementById("testimonialTrack");
  const next = document.querySelector(".next-testimonial");
  const prev = document.querySelector(".prev-testimonial");

  if (!track) return;

  const slides = Array.from(track.children);
  let current = 0;
  let timer;

  const showSlide = (index) => {
    current = (index + slides.length) % slides.length;
    track.style.transform = `translateX(-${current * 100}%)`;
  };

  const startSlider = () => {
    timer = setInterval(() => showSlide(current + 1), 4500);
  };

  const resetSlider = () => {
    clearInterval(timer);
    startSlider();
  };

  next?.addEventListener("click", () => {
    showSlide(current + 1);
    resetSlider();
  });

  prev?.addEventListener("click", () => {
    showSlide(current - 1);
    resetSlider();
  });

  startSlider();
});
