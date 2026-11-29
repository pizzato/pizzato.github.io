(() => {
  const header = document.getElementById('voidcreate-header');
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (!header || !('IntersectionObserver' in window)) return;

  let firstView = true;
  const observer = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) {
      header.pause();
    } else if (firstView) {
      firstView = false;
      if (!motion.matches) header.play().catch(() => {});
    }
  }, { threshold: 0.25 });
  observer.observe(header);
  motion.addEventListener('change', () => {
    if (motion.matches) header.pause();
  });
})();
