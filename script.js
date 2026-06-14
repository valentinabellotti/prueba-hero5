/* ═══════════════════════════════════════════
   APEX SIM-RACING ACADEMY
   main.js — Hamburger menu
════════════════════════════════════════════ */

(function () {
  'use strict';

  const btn = document.getElementById('hamburger-btn');
  const nav = document.getElementById('primary-nav');

  if (!btn || !nav) return;

  function openMenu() {
    nav.classList.add('is-open');
    btn.setAttribute('aria-expanded', 'true');
    btn.setAttribute('aria-label', 'Cerrar menú de navegación');
    document.body.style.overflow = 'hidden';
  }

  function closeMenu() {
    nav.classList.remove('is-open');
    btn.setAttribute('aria-expanded', 'false');
    btn.setAttribute('aria-label', 'Abrir menú de navegación');
    document.body.style.overflow = '';
  }

  function toggleMenu() {
    const isOpen = btn.getAttribute('aria-expanded') === 'true';
    isOpen ? closeMenu() : openMenu();
  }

  // Toggle on button click
  btn.addEventListener('click', toggleMenu);

  // Close when a nav link is clicked
  nav.querySelectorAll('.navbar__link').forEach(function (link) {
    link.addEventListener('click', closeMenu);
  });

  // Close on Escape key
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && btn.getAttribute('aria-expanded') === 'true') {
      closeMenu();
      btn.focus();
    }
  });

  // Close if window resized back to desktop
  window.addEventListener('resize', function () {
    if (window.innerWidth > 1024) {
      closeMenu();
    }
  });

})();