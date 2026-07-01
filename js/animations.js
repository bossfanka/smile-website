/* ============================================================
   SMILE — animations.js
   ============================================================ */

// ── Animated counters ────────────────────────────────────────
function animateCounter(el) {
  const target = parseFloat(el.dataset.target);
  const suffix = el.dataset.suffix || '';
  const prefix = el.dataset.prefix || '';
  const duration = 1800;
  const start = performance.now();

  function tick(now) {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);
    const ease = 1 - Math.pow(1 - progress, 3);
    const current = Math.round(target * ease);
    el.textContent = prefix + (target >= 1000 ? current.toLocaleString() : current) + suffix;
    if (progress < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      animateCounter(entry.target);
      counterObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

document.querySelectorAll('[data-counter]').forEach(el => {
  el.dataset.target = parseFloat(el.textContent.replace(/[^0-9.]/g, ''));
  el.dataset.suffix = el.textContent.replace(/[0-9.,]/g, '').trim();
  counterObserver.observe(el);
});

// ── Subtle parallax on hero visuals ──────────────────────────
const heroVisuals = document.querySelectorAll('.hero-visual');
if (heroVisuals.length && window.matchMedia('(min-width: 768px)').matches) {
  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    heroVisuals.forEach(v => {
      v.style.transform = `translateY(${y * 0.12}px)`;
    });
  }, { passive: true });
}

// ── Cursor glow (desktop only) ────────────────────────────────
if (window.matchMedia('(min-width: 1024px)').matches) {
  const glow = document.createElement('div');
  glow.style.cssText = `
    position:fixed;pointer-events:none;z-index:9998;
    width:300px;height:300px;border-radius:50%;
    background:radial-gradient(circle, rgba(201,168,76,.06) 0%, transparent 70%);
    transform:translate(-50%,-50%);
    transition:left .12s ease, top .12s ease;
    mix-blend-mode:screen;
  `;
  document.body.appendChild(glow);
  document.addEventListener('mousemove', e => {
    glow.style.left = e.clientX + 'px';
    glow.style.top = e.clientY + 'px';
  }, { passive: true });
}

// ── Page transition ───────────────────────────────────────────
document.querySelectorAll('a[href]').forEach(a => {
  const href = a.getAttribute('href');
  if (!href || href.startsWith('#') || href.startsWith('mailto') || href.startsWith('tel') || a.target === '_blank') return;
  a.addEventListener('click', function(e) {
    const pre = document.getElementById('preloader');
    if (!pre) return;
    e.preventDefault();
    const dest = href;
    pre.classList.remove('done');
    pre.style.opacity = '1';
    pre.style.visibility = 'visible';
    setTimeout(() => { window.location.href = dest; }, 400);
  });
});
