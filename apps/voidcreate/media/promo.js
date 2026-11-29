(() => {
  const header = document.getElementById('voidcreate-header');
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (!header || !('IntersectionObserver' in window)) return;

  let firstView = true;
  const observer = new IntersectionObserver(([entry]) => {
    if (entry.intersectionRatio < 0.25) {
      header.pause();
    } else if (firstView) {
      firstView = false;
      if (!motion.matches) header.play().catch(() => {});
    }
  }, { threshold: 0.25 });
  observer.observe(header);
  document.querySelector('.voidcreate-moonstone video')?.addEventListener('play', () => header.pause());
  motion.addEventListener('change', () => {
    if (motion.matches) header.pause();
  });
})();
