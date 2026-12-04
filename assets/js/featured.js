(() => {
  const featured = document.querySelector("[data-featured]");
  if (!featured) return;

  const slides = Array.from(featured.querySelectorAll(".featured-slide"));
  if (slides.length < 2) return;

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let current = 0;
  let hovering = false;

  featured.addEventListener("mouseenter", () => { hovering = true; });
  featured.addEventListener("mouseleave", () => { hovering = false; });

  window.setInterval(() => {
    if (reducedMotion.matches || hovering || featured.contains(document.activeElement) || document.hidden) return;

    slides[current].hidden = true;
    current = (current + 1) % slides.length;
    slides[current].hidden = false;
  }, 5000);
})();
