'use strict';

/* ═══════════════════════════════════════════════════════════
   SHORTLETS BY SHAR — main.js
   Cursor · Navbar · Mobile menu · Hero load · Parallax
   Marquee · Text reveal · Fade-ins · Scroll top · Form
   ═══════════════════════════════════════════════════════════ */

function lerp(a, b, t) { return a + (b - a) * t; }

// ══════════════════════════════════════════════════════
// 1. CUSTOM CURSOR
// ══════════════════════════════════════════════════════
(function initCursor() {
  const dot  = document.getElementById('cursorDot');
  const ring = document.getElementById('cursorRing');
  if (!dot || !ring) return;
  if (window.matchMedia('(hover: none), (pointer: coarse)').matches) return;

  let mouseX = 0, mouseY = 0, ringX = 0, ringY = 0;

  document.addEventListener('mousemove', e => {
    mouseX = e.clientX;
    mouseY = e.clientY;
  });

  (function animateCursor() {
    dot.style.left  = mouseX + 'px';
    dot.style.top   = mouseY + 'px';
    ringX = lerp(ringX, mouseX, 0.11);
    ringY = lerp(ringY, mouseY, 0.11);
    ring.style.left = ringX + 'px';
    ring.style.top  = ringY + 'px';
    requestAnimationFrame(animateCursor);
  })();

  const interactives = 'a, button, input, textarea, select, [role="button"]';

  document.addEventListener('mouseover', e => {
    if (e.target.closest(interactives)) {
      dot.classList.add('hovered');
      ring.classList.add('hovered');
    }
  });

  document.addEventListener('mouseout', e => {
    if (e.target.closest(interactives)) {
      dot.classList.remove('hovered');
      ring.classList.remove('hovered');
    }
  });
})();

// ══════════════════════════════════════════════════════
// 2. NAVBAR MORPH ON SCROLL
// ══════════════════════════════════════════════════════
(function initNavbar() {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;

  function update() {
    navbar.classList.toggle('scrolled', window.scrollY > 80);
  }

  window.addEventListener('scroll', update, { passive: true });
  update();
})();

// ══════════════════════════════════════════════════════
// 3. MOBILE MENU
// ══════════════════════════════════════════════════════
(function initMobileMenu() {
  const hamburger = document.getElementById('hamburger');
  const menu      = document.getElementById('mobileMenu');
  const closeBtn  = document.getElementById('mobileClose');
  if (!hamburger || !menu) return;

  function open() {
    menu.classList.add('open');
    menu.setAttribute('aria-hidden', 'false');
    hamburger.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  }

  function close() {
    menu.classList.remove('open');
    menu.setAttribute('aria-hidden', 'true');
    hamburger.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  hamburger.addEventListener('click', open);
  if (closeBtn) closeBtn.addEventListener('click', close);
  document.querySelectorAll('.mobile-link').forEach(l => l.addEventListener('click', close));
})();

// ══════════════════════════════════════════════════════
// 4. HERO STAGGER LOAD
// ══════════════════════════════════════════════════════
(function initHeroLoad() {
  const hero = document.getElementById('hero');
  if (!hero) return;
  requestAnimationFrame(() => requestAnimationFrame(() => hero.classList.add('loaded')));
})();

// ══════════════════════════════════════════════════════
// 5. PARALLAX
// ══════════════════════════════════════════════════════
(function initParallax() {
  if (window.matchMedia('(max-width: 767px)').matches) return;

  const heroPanels = document.querySelectorAll('.hero-panel img');
  const visionImg  = document.querySelector('.vision-image img');
  const wellnessBg = document.querySelector('.wellness-bg img');
  let ticking = false;

  function applyParallax() {
    const sy = window.scrollY;

    heroPanels.forEach(img => {
      img.style.transform = `translateY(${sy * 0.28}px)`;
    });

    if (visionImg) {
      const rect = visionImg.closest('.vision').getBoundingClientRect();
      visionImg.style.transform = `translateY(${-rect.top * 0.18}px)`;
    }

    if (wellnessBg) {
      const rect = wellnessBg.closest('.wellness').getBoundingClientRect();
      wellnessBg.style.transform = `translateY(${-rect.top * 0.14}px) scale(1.1)`;
    }

    ticking = false;
  }

  window.addEventListener('scroll', () => {
    if (!ticking) { requestAnimationFrame(applyParallax); ticking = true; }
  }, { passive: true });
})();

// ══════════════════════════════════════════════════════
// 6. TEXT REVEAL (headings split into reveal lines)
// ══════════════════════════════════════════════════════
(function initTextReveal() {
  const selectors = [
    '.vision-content h2',
    '.wellness-content h2',
    '.contact-content h2',
    '.properties-header h2'
  ];

  document.querySelectorAll(selectors.join(', ')).forEach(heading => {
    heading.innerHTML = heading.innerHTML
      .split(/<br\s*\/?>/i)
      .map(part => `<span class="reveal-line">${part}</span>`)
      .join('');
  });

  const obs = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.querySelectorAll('.reveal-line').forEach((line, i) => {
        setTimeout(() => line.classList.add('visible'), i * 130);
      });
      obs.unobserve(entry.target);
    });
  }, { threshold: 0.15 });

  document.querySelectorAll(selectors.join(', ')).forEach(el => obs.observe(el));
})();

// ══════════════════════════════════════════════════════
// 7. SECTION FADE-INS
// ══════════════════════════════════════════════════════
(function initFadeIn() {
  const obs = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const delay = parseInt(entry.target.dataset.delay || 0, 10);
      setTimeout(() => entry.target.classList.add('visible'), delay);
      obs.unobserve(entry.target);
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.feature-card').forEach(el => obs.observe(el));
  document.querySelectorAll('.property-card').forEach(el => obs.observe(el));

  const sideText = document.querySelector('.features-side-text');
  if (sideText) obs.observe(sideText);

  const quoteSection = document.querySelector('.quote-section');
  if (quoteSection) obs.observe(quoteSection);
})();

// ══════════════════════════════════════════════════════
// 8. SCROLL TO TOP
// ══════════════════════════════════════════════════════
(function initScrollTop() {
  const btn = document.getElementById('scrollTop');
  if (!btn) return;

  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 500);
  }, { passive: true });

  btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
})();

// ══════════════════════════════════════════════════════
// 9. CONTACT FORM FEEDBACK
// ══════════════════════════════════════════════════════
(function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  form.addEventListener('submit', e => {
    e.preventDefault();
    const btn = form.querySelector('.btn-submit');
    const original = btn.textContent;
    btn.textContent = 'Enquiry Sent ✓';
    btn.style.background    = 'rgba(200, 169, 106, 0.12)';
    btn.style.color         = '#C8A96A';
    btn.style.borderColor   = '#C8A96A';
    setTimeout(() => {
      btn.textContent      = original;
      btn.style.background  = '';
      btn.style.color       = '';
      btn.style.borderColor = '';
      form.reset();
    }, 3600);
  });
})();

// ══════════════════════════════════════════════════════
// 10. SMOOTH ANCHOR SCROLL
// ══════════════════════════════════════════════════════
(function initAnchorScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', e => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
})();

// ══════════════════════════════════════════════════════
// 11. HERO PANELS — gentle idle scale after load
// ══════════════════════════════════════════════════════
(function initHeroPanelIdle() {
  const panels = document.querySelectorAll('.hero-panel img');
  if (!panels.length) return;
  setTimeout(() => {
    panels.forEach(img => {
      img.style.transition = 'transform 9s ease';
      img.style.transform  = 'scale(1.04)';
    });
  }, 1400);
})();

