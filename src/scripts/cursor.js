export function initCursor() {
  const ring = document.getElementById("c-ring");
  const dot = document.getElementById("c-dot");
  if (!ring || !dot) return;

  let rx = 0,
    ry = 0,
    dx = 0,
    dy = 0;
  let mx = innerWidth / 2,
    my = innerHeight / 2;

  addEventListener("mousemove", (e) => {
    mx = e.clientX;
    my = e.clientY;
  });

  (function loop() {
    rx += (mx - rx) * 0.1;
    ry += (my - ry) * 0.1;
    dx += (mx - dx) * 0.25;
    dy += (my - dy) * 0.25;
    ring.style.cssText = `left:${rx}px;top:${ry}px`;
    dot.style.cssText = `left:${dx}px;top:${dy}px`;
    requestAnimationFrame(loop);
  })();

  document.querySelectorAll("a, button").forEach((el) => {
    el.addEventListener("mouseenter", () =>
      document.body.classList.add("cursor--hover"),
    );
    el.addEventListener("mouseleave", () =>
      document.body.classList.remove("cursor--hover"),
    );
  });

  document
    .querySelectorAll(
      ".work-card, .services__item, .process__step, .about__stat",
    )
    .forEach((el) => {
      el.addEventListener("mouseenter", () => {
        document.body.classList.remove("cursor--hover");
        document.body.classList.add("cursor--drag");
      });
      el.addEventListener("mouseleave", () =>
        document.body.classList.remove("cursor--drag"),
      );
    });

  document.addEventListener("mouseleave", () => {
    ring.style.opacity = "0";
    dot.style.opacity = "0";
  });
  document.addEventListener("mouseenter", () => {
    ring.style.opacity = "1";
    dot.style.opacity = "1";
  });
}
