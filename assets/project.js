const slider = document.querySelector(".slider");
const btnLeft = document.querySelector(".nav-btn.left");
const btnRight = document.querySelector(".nav-btn.right");

// Fungsi untuk menghitung lebar 1 slide + gap
function getSlideWidth() {
  const slide = document.querySelector(".slide");
  const style = window.getComputedStyle(slide);

  const slideWidth = slide.offsetWidth;
  const gap = parseInt(style.marginRight) || 32; // fallback gap 32px

  return slideWidth + gap;
}

// Klik tombol kanan
btnRight.addEventListener("click", () => {
  slider.scrollBy({
    left: getSlideWidth(),
    behavior: "smooth",
  });
});

// Klik tombol kiri
btnLeft.addEventListener("click", () => {
  slider.scrollBy({
    left: -getSlideWidth(),
    behavior: "smooth",
  });
});

// --------------------
// DRAG & SWIPE SUPPORT
// --------------------
let isDown = false;
let startX;
let scrollLeft;

slider.addEventListener("mousedown", (e) => {
  isDown = true;
  slider.classList.add("dragging");
  startX = e.pageX - slider.offsetLeft;
  scrollLeft = slider.scrollLeft;
});

slider.addEventListener("mouseleave", () => {
  isDown = false;
  slider.classList.remove("dragging");
});

slider.addEventListener("mouseup", () => {
  isDown = false;
  slider.classList.remove("dragging");
});

slider.addEventListener("mousemove", (e) => {
  if (!isDown) return;
  e.preventDefault();
  const x = e.pageX - slider.offsetLeft;
  const walk = (x - startX) * 2;
  slider.scrollLeft = scrollLeft - walk;
});

// TOUCH
slider.addEventListener("touchstart", (e) => {
  startX = e.touches[0].pageX - slider.offsetLeft;
  scrollLeft = slider.scrollLeft;
});

slider.addEventListener("touchmove", (e) => {
  const x = e.touches[0].pageX - slider.offsetLeft;
  const walk = (x - startX) * 2;
  slider.scrollLeft = scrollLeft - walk;
});
