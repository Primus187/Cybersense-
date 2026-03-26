/* ============================================================
   CYBERSENSE — Main JS
   taste-skill: spring animations, scroll reveals, counter,
   intersection observer, nav scroll state
   ============================================================ */

'use strict';

// ── Nav scroll state ──────────────────────────────────────────
const nav = document.getElementById('nav');
const onScroll = () => {
  nav.classList.toggle('scrolled', window.scrollY > 40);
};
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// ── Mobile burger menu ────────────────────────────────────────
const burger = document.getElementById('navBurger');
const navLinks = document.getElementById('navLinks');

burger?.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  burger.setAttribute('aria-expanded', String(isOpen));
  const spans = burger.querySelectorAll('span');
  if (isOpen) {
    spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
    spans[1].style.transform = 'rotate(-45deg) translate(5px, -5px)';
  } else {
    spans[0].style.transform = '';
    spans[1].style.transform = '';
  }
});

// Close menu on link click
navLinks?.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => {
    navLinks.classList.remove('open');
    const spans = burger.querySelectorAll('span');
    spans[0].style.transform = '';
    spans[1].style.transform = '';
  });
});

// ── Reveal on scroll (Intersection Observer) ─────────────────
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const el = entry.target;
      const delay = parseInt(el.dataset.delay || '0', 10);
      setTimeout(() => el.classList.add('visible'), delay);
      revealObserver.unobserve(el);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

// ── Counter animation ─────────────────────────────────────────
function animateCounter(el) {
  const target = parseInt(el.dataset.count, 10);
  const duration = 1800;
  const start = performance.now();

  const step = (now) => {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);
    // Ease out cubic
    const eased = 1 - Math.pow(1 - progress, 3);
    const value = Math.round(eased * target);

    // Format with apostrophe as Swiss thousand separator
    el.textContent = value >= 1000
      ? value.toLocaleString('de-CH')
      : String(value);

    if (progress < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      animateCounter(entry.target);
      counterObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

document.querySelectorAll('[data-count]').forEach(el => counterObserver.observe(el));

// ── Contact form ──────────────────────────────────────────────
const form = document.getElementById('contactForm');

form?.addEventListener('submit', (e) => {
  e.preventDefault();

  const btn = form.querySelector('button[type="submit"]');
  btn.disabled = true;
  btn.querySelector('span').textContent = 'Wird gesendet…';

  // Simulate async submission (replace with real fetch to backend/CRM)
  setTimeout(() => {
    form.innerHTML = `
      <div class="form-success">
        <div class="check-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
            <polyline points="20 6 9 17 4 12"/>
          </svg>
        </div>
        <h3>Demo-Anfrage erhalten!</h3>
        <p>Wir melden uns innerhalb von 24 Stunden bei Ihnen. Bis bald.</p>
      </div>
    `;
  }, 1200);
});

// ── Smooth hover lift on feature cards ───────────────────────
// (handled via CSS :hover + will-change for performance)
document.querySelectorAll('.feature-card, .usecase-card').forEach(card => {
  card.style.willChange = 'transform';
});

// ── Tooltip for network nodes ─────────────────────────────────
document.querySelectorAll('.net-node[data-tooltip]').forEach(node => {
  const tip = document.createElement('div');
  tip.className = 'net-tooltip';
  tip.textContent = node.dataset.tooltip;
  Object.assign(tip.style, {
    position: 'absolute',
    background: 'rgba(9,9,11,0.9)',
    border: '1px solid #27272a',
    borderRadius: '4px',
    padding: '3px 8px',
    fontSize: '11px',
    color: '#a1a1aa',
    pointerEvents: 'none',
    opacity: '0',
    transition: 'opacity 0.2s',
    whiteSpace: 'nowrap',
    zIndex: '10',
    transform: 'translateX(-50%) translateY(-130%)',
    left: '50%',
    top: '0',
  });
  node.style.position = 'absolute';
  node.appendChild(tip);

  node.addEventListener('mouseenter', () => tip.style.opacity = '1');
  node.addEventListener('mouseleave', () => tip.style.opacity = '0');
});
