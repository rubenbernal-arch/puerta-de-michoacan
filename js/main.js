// --- hero cursor-glow reveal ---
const hero = document.getElementById('hero');
const heroColor = document.getElementById('heroColor');

function setPos(x, y, rect) {
  const mx = ((x - rect.left) / rect.width) * 100;
  const my = ((y - rect.top) / rect.height) * 100;
  heroColor.style.setProperty('--mx', mx + '%');
  heroColor.style.setProperty('--my', my + '%');
}

hero.addEventListener('mousemove', (e) => {
  const rect = hero.getBoundingClientRect();
  setPos(e.clientX, e.clientY, rect);
});

hero.addEventListener('mouseleave', () => {
  heroColor.style.setProperty('--mx', '50%');
  heroColor.style.setProperty('--my', '50%');
});

hero.addEventListener('touchmove', (e) => {
  const t = e.touches[0];
  if (!t) return;
  const rect = hero.getBoundingClientRect();
  setPos(t.clientX, t.clientY, rect);
}, { passive: true });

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
