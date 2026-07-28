// --- hero cursor-glow reveal (eased trail, not instant snap) ---
const hero = document.getElementById('hero');
const heroColor = document.getElementById('heroColor');
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

let targetX = 50, targetY = 50;
let currentX = 50, currentY = 50;
let rafId = null;

function updateTarget(clientX, clientY) {
  const rect = hero.getBoundingClientRect();
  targetX = ((clientX - rect.left) / rect.width) * 100;
  targetY = ((clientY - rect.top) / rect.height) * 100;
  if (!rafId) rafId = requestAnimationFrame(tick);
}

function tick() {
  // ease toward target — gives the glow weight/inertia instead of snapping
  const ease = prefersReducedMotion ? 1 : 0.09;
  currentX += (targetX - currentX) * ease;
  currentY += (targetY - currentY) * ease;
  heroColor.style.setProperty('--mx', currentX + '%');
  heroColor.style.setProperty('--my', currentY + '%');

  if (Math.abs(targetX - currentX) > 0.05 || Math.abs(targetY - currentY) > 0.05) {
    rafId = requestAnimationFrame(tick);
  } else {
    rafId = null;
  }
}

hero.addEventListener('mousemove', (e) => updateTarget(e.clientX, e.clientY));
hero.addEventListener('mouseleave', () => updateTarget(
  hero.getBoundingClientRect().left + hero.offsetWidth / 2,
  hero.getBoundingClientRect().top + hero.offsetHeight / 2
));
hero.addEventListener('touchmove', (e) => {
  const t = e.touches[0];
  if (t) updateTarget(t.clientX, t.clientY);
}, { passive: true });

// --- scroll reveal for sections ---
const revealEls = document.querySelectorAll('.reveal');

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

// --- staggered entrance animation on load ---
window.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.hero-enter').forEach((el, i) => {
    el.style.animationDelay = (i * 0.12) + 's';
    el.classList.add('play');
  });
});
