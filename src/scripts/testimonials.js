export function initTestimonials() {
  const items = [...document.querySelectorAll(".testimonials__item")];
  const dots = [...document.querySelectorAll(".testimonials__dot")];
  const prevBtn = document.getElementById("tPrev");
  const nextBtn = document.getElementById("tNext");
  if (!items.length) return;

  let current = 0;

  function goTo(n) {
    items[current].classList.remove("testimonials__item--active");
    dots[current].classList.remove("testimonials__dot--active");
    current = ((n % items.length) + items.length) % items.length;
    items[current].classList.add("testimonials__item--active");
    dots[current].classList.add("testimonials__dot--active");

    if (window.gsap) {
      gsap.fromTo(
        items[current],
        { opacity: 0, y: 14 },
        { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" },
      );
    }
  }

  prevBtn?.addEventListener("click", () => goTo(current - 1));
  nextBtn?.addEventListener("click", () => goTo(current + 1));
  dots.forEach((d, i) => d.addEventListener("click", () => goTo(i)));

  document.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") goTo(current - 1);
    if (e.key === "ArrowRight") goTo(current + 1);
  });

  let timer = setInterval(() => goTo(current + 1), 7000);
  const section = document.querySelector(".testimonials");
  section?.addEventListener("mouseenter", () => clearInterval(timer));
  section?.addEventListener("mouseleave", () => {
    timer = setInterval(() => goTo(current + 1), 7000);
  });
}
