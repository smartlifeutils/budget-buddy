// Silent gameplay loops: play only while they are on screen, and not at all for people who asked for less motion.
(() => {
  const loops = document.querySelectorAll('video[data-loop]');
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) { loops.forEach((v) => { v.controls = true; }); return; }
  if (!('IntersectionObserver' in window)) return;
  const seen = new IntersectionObserver((entries) => {
    for (const e of entries) { if (e.isIntersecting) e.target.play().catch(() => {}); else e.target.pause(); }
  }, { threshold: 0.25 });
  loops.forEach((v) => seen.observe(v));
})();
