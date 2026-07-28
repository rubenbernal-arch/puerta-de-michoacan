const hero = document.getElementById('hero');
const heroColor = document.getElementById('heroColor');
const dot = document.getElementById('cursorDot');

function setPos(x, y, rect) {
  const mx = ((x - rect.left) / rect.width) * 100;
  const my = ((y - rect.top) / rect.height) * 100;
  heroColor.style.setProperty('--mx', mx + '%');
  heroColor.style.setProperty('--my', my + '%');
}

hero.addEventListener('mousemove', (e) => {
  const rect = hero.getBoundingClientRect();
  setPos(e.clientX, e.clientY, rect);
  dot.style.left = e.clientX + 'px';
  dot.style.top = e.clientY + 'px';
});

hero.addEventListener('mouseleave', () => {
  heroColor.style.setProperty('--mx', '50%');
  heroColor.style.setProperty('--my', '50%');
});

// touch support: follow first finger
hero.addEventListener('touchmove', (e) => {
  const t = e.touches[0];
  if (!t) return;
  const rect = hero.getBoundingClientRect();
  setPos(t.clientX, t.clientY, rect);
}, { passive: true });
