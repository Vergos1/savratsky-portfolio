function initFallback() {
  document.getElementById("preloader")?.remove();
  const nav = document.getElementById("nav");
  if (nav) nav.style.opacity = "1";
  document.querySelectorAll("[data-up], [data-left]").forEach((el) => {
    el.style.opacity = "1";
    el.style.transform = "none";
  });
}

function initPreloader(gsap) {
  const preTi = document.getElementById("preTi");
  const preBar = document.getElementById("preBar");
  const preN = document.getElementById("preN");
  const pre = document.getElementById("preloader");

  gsap.fromTo(
    preTi,
    { y: "108%" },
    { y: "0%", duration: 0.95, ease: "power3.out", delay: 0.08 },
  );

  const counter = { v: 0 };
  gsap.to(counter, {
    v: 100,
    duration: 2,
    ease: "power2.inOut",
    onUpdate() {
      const n = Math.round(counter.v);
      preBar.style.transform = `translateX(${n - 100}%)`;
      preN.textContent = n;
    },
    onComplete() {
      gsap.to(pre, {
        clipPath: "inset(0 0 100% 0)",
        duration: 1.1,
        ease: "power3.inOut",
        delay: 0.2,
        onStart() {
          pre.style.clipPath = "inset(0% 0 0% 0)";
        },
        onComplete() {
          pre.style.display = "none";
        },
      });

      gsap.to("#nav", { opacity: 1, duration: 0.7, delay: 0.55 });
      gsap.to("#heroBg", { opacity: 1, duration: 1.2, delay: 0.5 });
      gsap.to("#heroCirc", { opacity: 1, duration: 1.4, delay: 0.7 });
      gsap.fromTo(
        "#heroTag",
        { opacity: 0, y: 14 },
        { opacity: 1, y: 0, duration: 0.7, delay: 0.75, ease: "power3.out" },
      );
      gsap.to(["#h1r1", "#h1r2", "#h1r3"], {
        y: "0%",
        duration: 1.25,
        ease: "power4.out",
        stagger: 0.14,
        delay: 0.88,
      });
      gsap.fromTo(
        "#heroFoot .hero__footer-cell",
        { opacity: 0, y: 18 },
        {
          opacity: 1,
          y: 0,
          duration: 0.75,
          stagger: 0.1,
          delay: 1.55,
          ease: "power3.out",
        },
      );
    },
  });
}

function initScrollReveals(gsap, ScrollTrigger) {
  document.querySelectorAll("[data-up]").forEach((el) => {
    gsap.to(el, {
      scrollTrigger: {
        trigger: el,
        start: "top 88%",
        toggleActions: "play none none none",
      },
      opacity: 1,
      y: 0,
      duration: 0.9,
      ease: "power3.out",
    });
  });

  document.querySelectorAll("[data-left]").forEach((el) => {
    gsap.to(el, {
      scrollTrigger: {
        trigger: el,
        start: "top 88%",
        toggleActions: "play none none none",
      },
      opacity: 1,
      x: 0,
      duration: 0.9,
      ease: "power3.out",
    });
  });

  gsap.fromTo(
    ".services__item",
    { opacity: 0, x: -22 },
    {
      scrollTrigger: { trigger: ".services__list", start: "top 84%" },
      opacity: 1,
      x: 0,
      duration: 0.65,
      stagger: 0.08,
      ease: "power3.out",
    },
  );
  gsap.fromTo(
    ".process__step",
    { opacity: 0, y: 28 },
    {
      scrollTrigger: { trigger: ".process__grid", start: "top 85%" },
      opacity: 1,
      y: 0,
      duration: 0.7,
      stagger: 0.1,
      ease: "power3.out",
    },
  );
  gsap.fromTo(
    ".about__stat",
    { opacity: 0, y: 18 },
    {
      scrollTrigger: { trigger: ".about__stats", start: "top 85%" },
      opacity: 1,
      y: 0,
      duration: 0.6,
      stagger: 0.08,
      ease: "power3.out",
    },
  );

  gsap.fromTo(
    ".about__rule-line",
    { scaleX: 0 },
    {
      scrollTrigger: { trigger: ".about__rule", start: "top 88%" },
      scaleX: 1,
      duration: 1.2,
      stagger: 0.15,
      ease: "power3.out",
      transformOrigin: "left",
    },
  );
}

function initParallax(gsap) {
  gsap.to("#heroBg", {
    yPercent: -12,
    ease: "none",
    scrollTrigger: {
      trigger: ".hero",
      start: "top top",
      end: "bottom top",
      scrub: 2,
    },
  });
  gsap.to("#heroCirc", {
    yPercent: 18,
    ease: "none",
    scrollTrigger: {
      trigger: ".hero",
      start: "top top",
      end: "bottom top",
      scrub: 1.5,
    },
  });
  gsap.to(".about__bg-letter", {
    yPercent: 12,
    ease: "none",
    scrollTrigger: {
      trigger: ".about",
      start: "top bottom",
      end: "bottom top",
      scrub: 2,
    },
  });
}

function initWorksScroll(gsap) {
  const track = document.getElementById("wTrack");
  const pin = document.getElementById("wPin");
  const sticky = document.getElementById("wSticky");
  const panels = [...document.querySelectorAll(".work-card")];
  if (!track || !panels.length) return;

  const totalDist = panels.length * innerWidth - innerWidth;
  track.style.width = panels.length * innerWidth + "px";

  gsap.to(track, {
    x: -totalDist,
    ease: "none",
    scrollTrigger: {
      trigger: pin,
      pin: sticky,
      start: "top top",
      end: `+=${totalDist}`,
      scrub: 1.1,
      invalidateOnRefresh: true,
      onUpdate(self) {
        const idx = Math.min(
          panels.length - 1,
          Math.floor(self.progress * panels.length),
        );
        panels.forEach((p, i) =>
          p.classList.toggle("work-card--visible", i === idx),
        );
      },
    },
  });
}

export function initAnimations() {
  const { gsap, ScrollTrigger } = globalThis;

  if (!gsap) {
    initFallback();
    return;
  }

  gsap.registerPlugin(ScrollTrigger);
  initPreloader(gsap);
  initScrollReveals(gsap, ScrollTrigger);
  initParallax(gsap);
  initWorksScroll(gsap);
}
