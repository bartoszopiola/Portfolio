'use strict';

document.addEventListener('DOMContentLoaded', () => {
  initHamburger();
  initActiveSection();
  initRevealOnScroll();
  initBackToTop();
  initClock();
  initLangToggle();
});

function initHamburger() {
  const toggle   = document.querySelector('.nav-toggle');
  const navLinks = document.querySelector('.nav-links');

  if (!toggle || !navLinks) return;

  function closeMenu() {
    navLinks.classList.remove('active');
    toggle.setAttribute('aria-expanded', 'false');
  }

  toggle.addEventListener('click', (e) => {
    e.stopPropagation();
    const isOpen = navLinks.classList.toggle('active');
    toggle.setAttribute('aria-expanded', String(isOpen));
    toggle.setAttribute('aria-label', isOpen ? 'Zamknij menu' : 'Otwórz menu');
  });

  navLinks.addEventListener('click', (e) => {
    if (e.target.tagName === 'A') {
      closeMenu();
    }
  });

  document.addEventListener('click', (e) => {
    const clickedOutside =
      !navLinks.contains(e.target) && !toggle.contains(e.target);
    if (clickedOutside) {
      closeMenu();
    }
  });
}

function initActiveSection() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links a[href^="#"]');

  if (!sections.length || !navLinks.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;

      navLinks.forEach((link) => link.classList.remove('active-link'));

      const activeLink = document.querySelector(
        `.nav-links a[href="#${entry.target.id}"]`
      );
      if (activeLink) activeLink.classList.add('active-link');
    });
  }, {
    rootMargin: '-40% 0px -50% 0px',
    threshold: 0,
  });

  sections.forEach((section) => observer.observe(section));
}

function initRevealOnScroll() {
  const elements = document.querySelectorAll(
    'section.container, .project-card, .card'
  );

  if (!elements.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;

      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    });
  }, {
    threshold: 0.15,
  });

  elements.forEach((el) => {
    el.classList.add('reveal');
    observer.observe(el);
  });
}


function initBackToTop() {
  const btn = document.getElementById('back-to-top');

  if (!btn) return;
  let ticking = false;
  window.addEventListener('scroll', () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      btn.classList.toggle('visible', window.scrollY > 400);
      ticking = false;
    });
  }, { passive: true });
  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

function initLangToggle() {
  const btn = document.querySelector('.lang-toggle');
  if (!btn) return;

  let currentLang = 'pl';

  function applyLang(lang) {
    document.documentElement.lang = lang;
    btn.textContent = lang === 'pl' ? 'EN' : 'PL';
    document.querySelectorAll('[data-i18n-pl]').forEach((el) => {
      const text = el.getAttribute(`data-i18n-${lang}`);
      if (text !== null) el.textContent = text;
    });
  }

  btn.addEventListener('click', () => {
    currentLang = currentLang === 'pl' ? 'en' : 'pl';
    applyLang(currentLang);
  });
}

function initClock() {
  const footer = document.querySelector('footer');

  if (!footer) return;
  const clock = document.createElement('span');
  clock.id = 'footer-clock';
  footer.appendChild(document.createTextNode(' — '));
  footer.appendChild(clock);

  function updateClock() {
    const now = new Date();
    const h   = String(now.getHours()).padStart(2, '0');
    const m   = String(now.getMinutes()).padStart(2, '0');
    const s   = String(now.getSeconds()).padStart(2, '0');
    clock.textContent = `${h}:${m}:${s}`;
  }
  updateClock();
  setInterval(updateClock, 1000);
}