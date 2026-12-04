(() => {
  const content = document.querySelector(".post .post-content");
  const indicator = document.querySelector(".reading-progress");
  const fill = document.querySelector(".reading-progress-fill");
  if (!content || !indicator || !fill) return;

  let scheduled = false;

  function update() {
    const bounds = content.getBoundingClientRect();
    const viewport = window.innerHeight;
    const start = viewport * 0.25;
    const end = viewport * 0.75;
    const distance = Math.max(1, bounds.height - (end - start));
    const progress = Math.max(0, Math.min(1, (start - bounds.top) / distance));

    indicator.hidden = bounds.top >= viewport || bounds.bottom <= start;
    fill.style.transform = `scaleY(${progress})`;
    scheduled = false;
  }

  function scheduleUpdate() {
    if (!scheduled) {
      scheduled = true;
      window.requestAnimationFrame(update);
    }
  }

  window.addEventListener("scroll", scheduleUpdate, { passive: true });
  window.addEventListener("resize", scheduleUpdate);
  window.addEventListener("load", scheduleUpdate);
  scheduleUpdate();
})();
