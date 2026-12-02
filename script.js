/* Pavithra P portfolio: interactions */
(function () {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  // Footer year
  $('#year').textContent = new Date().getFullYear();

  // Mobile menu toggle
  const menuBtn = $('#menuBtn'), links = $('#navLinks');
  function setMenu(open) {
    links.classList.toggle('open', open);
    menuBtn.setAttribute('aria-expanded', open);
    menuBtn.querySelector('i').className = open ? 'fa-solid fa-xmark' : 'fa-solid fa-bars';
  }
  menuBtn.addEventListener('click', () => setMenu(!links.classList.contains('open')));
  links.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });

  // Nav background + back-to-top button on scroll
  const nav = $('#nav'), topBtn = $('#top');
  function onScroll() {
    nav.classList.toggle('scrolled', window.scrollY > 20);
    topBtn.classList.toggle('show', window.scrollY > 600);
  }
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
  topBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  // Active nav link highlighting
  const navLinks = $$('.nav-links a');
  const spy = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (en.isIntersecting) navLinks.forEach(a =>
        a.classList.toggle('active', a.getAttribute('href') === '#' + en.target.id));
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  $$('main section[id]').forEach(s => spy.observe(s));

  // Scroll reveal
  const rev = new IntersectionObserver(entries => {
    entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add('visible'); rev.unobserve(en.target); } });
  }, { threshold: 0.12 });
  $$('.reveal').forEach(el => rev.observe(el));

  // Count-up for hero KPI numbers (final values always match the resume)
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    $$('[data-count]').forEach(el => {
      const end = parseFloat(el.dataset.count), dec = +(el.dataset.dec || 0);
      const t0 = performance.now(), dur = 1200;
      (function tick(t) {
        const p = Math.min((t - t0) / dur, 1);
        el.textContent = (end * (1 - Math.pow(1 - p, 3))).toFixed(dec);
        if (p < 1) requestAnimationFrame(tick);
      })(t0);
    });
  }

  // Contact form: validation, then open the email app (no backend needed)
  const form = $('#form'), status = $('#status');
  const EMAIL = 'pavithraperiyasamy004@gmail.com';
  const rules = {
    name: v => v.trim().length >= 2 || 'Enter your name.',
    email: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) || 'Enter a valid email address.',
    subject: v => v.trim().length >= 3 || 'Enter a subject.',
    message: v => v.trim().length >= 10 || 'Write at least 10 characters.'
  };
  function check(id) {
    const f = $('#' + id), r = rules[id](f.value);
    $('#e-' + id).textContent = r === true ? '' : r;
    f.classList.toggle('invalid', r !== true);
    f.setAttribute('aria-invalid', r !== true);
    return r === true;
  }
  Object.keys(rules).forEach(id => $('#' + id).addEventListener('blur', () => check(id)));
  form.addEventListener('submit', e => {
    e.preventDefault();
    const ok = Object.keys(rules).map(check).every(Boolean);
    if (!ok) { status.textContent = 'Fix the highlighted fields and try again.'; return; }
    const body = `${form.message.value}\n\nFrom: ${form.name.value} (${form.email.value})`;
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(form.subject.value)}&body=${encodeURIComponent(body)}`;
    status.textContent = 'Opening your email app. Send the message from there.';
    form.reset();
  });
})();
