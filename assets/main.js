// Shared site JS — nav toggle, lightbox, gallery filter
(function () {
  'use strict';

  // Mobile nav toggle
  const toggle = document.querySelector('.nav-toggle');
  const links = document.querySelector('.nav-links');
  if (toggle && links) {
    toggle.addEventListener('click', () => {
      const open = links.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
    });
    // Close on outside click
    document.addEventListener('click', (e) => {
      if (!links.contains(e.target) && !toggle.contains(e.target)) {
        links.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // Set active nav link based on pathname
  const path = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a[data-nav]').forEach((a) => {
    if (a.getAttribute('data-nav') === path || (path === '' && a.getAttribute('data-nav') === 'index.html')) {
      a.classList.add('active');
    }
  });

  // Gallery filter chips
  const chips = document.querySelectorAll('[data-filter-chip]');
  const tiles = document.querySelectorAll('[data-gallery-cat]');
  if (chips.length && tiles.length) {
    chips.forEach((chip) => {
      chip.addEventListener('click', () => {
        chips.forEach((c) => c.classList.remove('active'));
        chip.classList.add('active');
        const f = chip.dataset.filterChip;
        tiles.forEach((t) => {
          t.style.display = (f === 'all' || t.dataset.galleryCat === f) ? '' : 'none';
        });
      });
    });
  }

  // Lightbox for gallery
  const lb = document.getElementById('lightbox');
  if (lb) {
    const lbCaption = lb.querySelector('[data-lb-caption]');
    document.querySelectorAll('[data-lb-open]').forEach((tile) => {
      tile.addEventListener('click', () => {
        if (lbCaption) lbCaption.textContent = tile.dataset.lbOpen || '';
        lb.classList.add('open');
      });
    });
    lb.addEventListener('click', (e) => {
      if (e.target === lb || e.target.closest('[data-lb-close]')) lb.classList.remove('open');
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') lb.classList.remove('open');
    });
  }

  // Simple contact form stub
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const status = contactForm.querySelector('[data-status]');
      if (status) {
        status.textContent = "Thanks! We'll get back to you within a few days. ขอบคุณค่ะ!";
        status.style.color = 'var(--thai-red)';
      }
      contactForm.reset();
    });
  }
})();
