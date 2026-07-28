// --- scroll reveal for sections ---
const revealEls = document.querySelectorAll('.reveal');
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (prefersReducedMotion) {
  revealEls.forEach(el => el.classList.add('in'));
} else {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => entry.target.classList.add('in'), i * 60);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -60px 0px' });

  revealEls.forEach(el => observer.observe(el));
}

// --- staggered hero entrance, timed to start as the doors finish opening ---
window.addEventListener('DOMContentLoaded', () => {
  const delayBase = prefersReducedMotion ? 0 : 0.9; // doors animate .2s -> 1.3s, start text right after
  document.querySelectorAll('.hero-enter').forEach((el, i) => {
    el.style.animationDelay = (delayBase + i * 0.12) + 's';
    el.classList.add('play');
  });
});
