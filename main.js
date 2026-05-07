/* ═══════════════════════════════════════════
   EVIN — main.js
   Scroll reveal · Navbar burger · Video timer
   ═══════════════════════════════════════════ */

// ── SCROLL REVEAL ──────────────────────────
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        // stagger delay basado en posición
        const delay = (i % 3) * 80;
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, delay);
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12, rootMargin: '0px 0px -60px 0px' }
);

function initReveal() {
  document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));
}

// ── NAVBAR BURGER ──────────────────────────
function initBurger() {
  const burger = document.getElementById('burger');
  const menu   = document.getElementById('navMenu');
  if (!burger || !menu) return;
  burger.addEventListener('click', () => {
    burger.classList.toggle('is-active');
    menu.classList.toggle('is-active');
  });
  // cerrar al hacer clic en link
  menu.querySelectorAll('.nav-lnk').forEach(lnk => {
    lnk.addEventListener('click', () => {
      burger.classList.remove('is-active');
      menu.classList.remove('is-active');
    });
  });
}

// ── SMOOTH SCROLL PARA ANCHORS ─────────────
function initAnchors() {
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const id = a.getAttribute('href').slice(1);
      const target = document.getElementById(id);
      if (!target) return;
      e.preventDefault();
      const navH = document.querySelector('.blog-nav')?.offsetHeight || 64;
      const top = target.getBoundingClientRect().top + window.scrollY - navH - 12;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });
}

// ── VIDEO TIMER (para cuando actives el video) ──
let viTimer = null;
let viSeconds = 60;

function startVideoTimer() {
  const fill  = document.getElementById('vi-fill');
  const count = document.getElementById('vi-count');
  if (!fill || !count) return;

  viTimer = setInterval(() => {
    viSeconds--;
    const pct = ((60 - viSeconds) / 60) * 100;
    fill.style.width = pct + '%';
    count.textContent = viSeconds;

    if (viSeconds <= 0) {
      clearInterval(viTimer);
      skipVideo();
    }
  }, 1000);
}

function skipVideo() {
  clearInterval(viTimer);
  const vi = document.getElementById('vi');
  if (!vi) return;
  vi.style.animation = 'viOut .5s ease forwards';
  setTimeout(() => {
    vi.style.display = 'none';
    document.body.style.overflow = '';
  }, 500);
}

// hacer skipVideo global
window.skipVideo = skipVideo;

// ── PARALLAX SUAVE EN HERO ─────────────────
function initParallax() {
  const hero = document.querySelector('.hero-parallax-img');
  if (!hero) return;
  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    hero.style.transform = `translateY(${y * 0.3}px) scale(1.1)`;
  }, { passive: true });
}

// ── ACTIVE NAV LINK on scroll ─────────────
function initActiveNav() {
  const sections = document.querySelectorAll('section[id], div[id]');
  const links    = document.querySelectorAll('.nav-lnk');
  const navH     = 80;

  const obs = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          links.forEach(l => l.classList.remove('active-nav'));
          const active = document.querySelector(`.nav-lnk[href="#${entry.target.id}"]`);
          if (active) active.classList.add('active-nav');
        }
      });
    },
    { rootMargin: `-${navH}px 0px -60% 0px` }
  );

  sections.forEach(s => obs.observe(s));
}

// ── NOISE TEXTURE OVERLAY ─────────────────
function injectNoise() {
  const canvas = document.createElement('canvas');
  canvas.width = 200; canvas.height = 200;
  const ctx = canvas.getContext('2d');
  const data = ctx.createImageData(200, 200);
  for (let i = 0; i < data.data.length; i += 4) {
    const v = Math.random() * 255 | 0;
    data.data[i] = data.data[i+1] = data.data[i+2] = v;
    data.data[i+3] = 18;
  }
  ctx.putImageData(data, 0, 0);
  const url = canvas.toDataURL();
  const el = document.createElement('div');
  el.style.cssText = `
    position: fixed; inset: 0; z-index: 9998; pointer-events: none;
    background: url(${url}) repeat;
    opacity: .35;
    mix-blend-mode: overlay;
  `;
  document.body.appendChild(el);
}

// ── CSS INJECTION para viOut animation ────
const style = document.createElement('style');
style.textContent = `
  @keyframes viOut {
    to { opacity: 0; transform: scale(1.04); }
  }
  .active-nav { color: var(--orange) !important; }
  .acard { animation: none; }
`;
document.head.appendChild(style);

// ── INIT ──────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  initReveal();
  initBurger();
  initAnchors();
  initParallax();
  initActiveNav();
  injectNoise();

  // Si el video está activo, iniciar timer
  const vi = document.getElementById('vi');
  if (vi && vi.style.display !== 'none') {
    document.body.style.overflow = 'hidden';
    startVideoTimer();
  }
});
