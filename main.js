// BITZZ Media website: interactions
(() => {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Header: transparent over the Vermilion hero, Mist once scrolled
  const header = document.querySelector('.site-header');
  const hero = document.querySelector('.hero');
  const onScroll = () => header.classList.toggle('scrolled', window.scrollY > hero.offsetHeight - 90);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);

  // Mobile menu
  const toggle = document.querySelector('.menu-toggle');
  const links = document.getElementById('nav-links');
  const setMenu = (open) => {
    links.classList.toggle('open', open);
    header.classList.toggle('menu-open', open);
    document.body.classList.toggle('menu-locked', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  };
  toggle.addEventListener('click', () => setMenu(!links.classList.contains('open')));
  links.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape' || !links.classList.contains('open')) return;
    setMenu(false);
    toggle.focus();
  });

  // Active nav link
  const navAnchors = [...links.querySelectorAll('a[href^="#"]')];
  const sections = navAnchors.map(a => document.querySelector(a.getAttribute('href'))).filter(Boolean);
  const navObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      navAnchors.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + entry.target.id));
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  sections.forEach(s => navObserver.observe(s));

  // Reveal on scroll, with a small stagger inside each group
  const revealEls = document.querySelectorAll('.reveal');
  revealEls.forEach(el => {
    const siblings = [...el.parentElement.children].filter(c => c.classList.contains('reveal'));
    el.style.setProperty('--d', `${Math.min(siblings.indexOf(el), 6) * 70}ms`);
  });
  if (reduceMotion || !('IntersectionObserver' in window)) {
    revealEls.forEach(el => el.classList.add('is-visible'));
  } else {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) { entry.target.classList.add('is-visible'); io.unobserve(entry.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    revealEls.forEach(el => io.observe(el));
  }

  // Package buttons tick the matching service in the form
  document.querySelectorAll('[data-pkg]').forEach(btn => btn.addEventListener('click', () => {
    btn.dataset.pkg.split(',').forEach(id => {
      const box = document.querySelector(`#lead-form input[name="need"][value="${id}"]`);
      if (box) box.checked = true;
    });
  }));

  // Lead form: validate, then send the enquiry through WhatsApp
  const WHATSAPP_NUMBER = '917990378401';
  const form = document.getElementById('lead-form');
  const rules = {
    name: v => v.trim().length >= 2 || 'Please enter your name.',
    company: v => v.trim().length >= 2 || 'Please enter your business name.',
    // Indian mobile: optional +91 / 91 / 0, then 10 digits starting 6-9; spaces and dashes allowed
    phone: v => /^(\+?91|0)?[6-9]\d{9}$/.test(v.replace(/[\s-]/g, '')) || 'Please enter a 10-digit mobile number.',
    email: v => v.trim() === '' || /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) || 'Please check the email, like name@company.com.',
    business: v => v !== '' || 'Please choose what your business does.',
  };
  const validateField = (name) => {
    const input = form.elements[name];
    const result = rules[name](input.value);
    const ok = result === true;
    const err = document.getElementById(`${name}-error`);
    input.closest('.field').classList.toggle('invalid', !ok);
    input.setAttribute('aria-invalid', String(!ok));
    input.setAttribute('aria-describedby', `${name}-error`);
    err.textContent = ok ? '' : result;
    return ok;
  };
  Object.keys(rules).forEach(name => {
    const input = form.elements[name];
    input.addEventListener('blur', () => { if (input.value) validateField(name); });
    input.addEventListener('input', () => { if (input.closest('.field').classList.contains('invalid')) validateField(name); });
    input.addEventListener('change', () => { if (input.closest('.field').classList.contains('invalid')) validateField(name); });
  });
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const names = Object.keys(rules);
    const results = names.map(validateField);
    const firstBad = names[results.indexOf(false)];
    if (firstBad) { form.elements[firstBad].focus(); return; }

    // No backend: hand the enquiry to WhatsApp, pre-filled. Opened inside the
    // click so pop-up blockers allow it.
    const val = (n) => form.elements[n].value.trim();
    const needs = [...form.querySelectorAll('input[name="need"]:checked')]
      .map(box => box.parentElement.textContent.trim());
    const lines = [
      'Hi BITZZ Media, I would like a discovery call.',
      `Name: ${val('name')}`,
      `Business: ${val('company')}`,
      `Phone: ${val('phone')}`,
      val('email') && `Email: ${val('email')}`,
      `What we do: ${val('business')}`,
      needs.length && `Interested in: ${needs.join(', ')}`,
      val('message') && `Message: ${val('message')}`,
    ].filter(Boolean);
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`, '_blank', 'noopener');

    form.querySelector('button[type="submit"]').hidden = true;
    form.querySelector('.form-note').hidden = true;
    const ok = form.querySelector('.form-success');
    ok.hidden = false;
    ok.setAttribute('tabindex', '-1');
    ok.focus();
  });

  document.getElementById('year').textContent = new Date().getFullYear();
})();
