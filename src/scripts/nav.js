export function initNav() {
  const nav = document.getElementById("nav");
  if (!nav) return;

  addEventListener(
    "scroll",
    () => {
      nav.classList.toggle("nav--sticky", scrollY > 50);
    },
    { passive: true },
  );
}
