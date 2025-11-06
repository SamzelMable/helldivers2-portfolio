/* ================================
   LOADER FADE-OUT
   ================================ */
window.addEventListener("load", () => {
  const loader = document.getElementById("loader");
  if (loader) {
    setTimeout(() => {
      loader.style.opacity = "0";
      loader.style.transition = "opacity 1s ease";
      setTimeout(() => loader.remove(), 1000);
    }, 1200);
  }
});

/* ================================
   SCROLL REVEAL WITH STAGGERED DELAY
   ================================ */
const elements = document.querySelectorAll(".panel, .card, .about, .community, .contact");
const appearOptions = { threshold: 0.2, rootMargin: "0px 0px -50px 0px" };

const appearOnScroll = new IntersectionObserver((entries, observer) => {
  entries.forEach((entry, index) => {
    if (!entry.isIntersecting) return;

    // Add appear class with staggered delay
    setTimeout(() => {
      entry.target.classList.add("appear");
    }, index * 150); // 150ms between each element

    observer.unobserve(entry.target);
  });
}, appearOptions);

elements.forEach((el, index) => appearOnScroll.observe(el));

/* ================================
   SLOW SMOOTH SCROLL FOR NAVBAR
   ================================ */
function smoothScroll(target, duration = 1500) {
  const start = window.pageYOffset;
  const end = target.getBoundingClientRect().top + start;
  const distance = end - start;
  let startTime = null;

  function animation(currentTime) {
    if (!startTime) startTime = currentTime;
    const timeElapsed = currentTime - startTime;
    const progress = Math.min(timeElapsed / duration, 1);
    const ease = progress < 0.5
      ? 2 * progress * progress
      : -1 + (4 - 2 * progress) * progress; // easeInOut
    window.scrollTo(0, start + distance * ease);
    if (timeElapsed < duration) requestAnimationFrame(animation);
  }

  requestAnimationFrame(animation);
}

document.querySelectorAll('header.navbar a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function(e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) smoothScroll(target, 1500); // 1.5s scroll
  });
});
