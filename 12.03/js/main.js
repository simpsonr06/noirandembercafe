(() => {
  const header = document.querySelector('[data-header]');
  const navToggle = document.querySelector('[data-nav-toggle]');
  const navMenu = document.querySelector('[data-nav-menu]');
  const yearEl = document.getElementById('year');

  const setScrolled = () => {
    if (!header) return;
    header.classList.toggle('is-scrolled', window.scrollY > 10);
  };

  const closeMenu = () => {
    if (!navMenu || !navToggle) return;
    navMenu.classList.remove('is-open');
    navToggle.setAttribute('aria-expanded', 'false');
  };

  const toggleMenu = () => {
    if (!navMenu || !navToggle) return;
    const next = !navMenu.classList.contains('is-open');
    navMenu.classList.toggle('is-open', next);
    navToggle.setAttribute('aria-expanded', String(next));
  };

  window.addEventListener('scroll', setScrolled, { passive: true });
  setScrolled();

  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  if (navToggle) navToggle.addEventListener('click', toggleMenu);

  // Close mobile menu when navigating
  if (navMenu) {
    navMenu.addEventListener('click', (e) => {
      const a = e.target.closest('a');
      if (!a) return;
      closeMenu();
    });
  }

  // Close on Escape / resize
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeMenu();
  });
  window.addEventListener('resize', () => {
    if (window.innerWidth > 880) closeMenu();
  });

  // Basic contact form UX (client-only)
  const form = document.querySelector('[data-contact-form]');
  if (form) {
    const errorEl = form.querySelector('[data-form-error]');
    const submitBtn = form.querySelector('button[type="submit"]');

    const showError = (msg) => {
      if (!errorEl) return;
      errorEl.textContent = msg;
      errorEl.classList.add('is-visible');
    };
    const clearError = () => {
      if (!errorEl) return;
      errorEl.textContent = '';
      errorEl.classList.remove('is-visible');
    };

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      clearError();

      const data = new FormData(form);
      const inquiryType = String(data.get('type') || '').trim();
      const date = String(data.get('date') || '').trim();
      const time = String(data.get('time') || '').trim();
      const party = String(data.get('party') || '').trim();
      const name = String(data.get('name') || '').trim();
      const email = String(data.get('email') || '').trim();
      const phone = String(data.get('phone') || '').trim();
      const message = String(data.get('message') || '').trim();

      const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
      if (name.length < 2) return showError('Please enter your name.');
      if (!emailOk) return showError('Please enter a valid email address.');
      if (phone && phone.replace(/[^\d]/g, '').length < 7) return showError('Please enter a valid phone number.');
      if (message.length < 10) return showError('Please write a short message (10+ characters).');

      if (inquiryType === 'reservation') {
        if (!date) return showError('Please choose a reservation date.');
        if (!time) return showError('Please choose a reservation time.');
        const partyNum = Number(party);
        if (!Number.isFinite(partyNum) || partyNum < 1) return showError('Please enter a party size (1+).');
      }

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'Sending...';
      }

      // Demo-only behavior: simulate success without a backend.
      window.setTimeout(() => {
        form.reset();
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = 'Send Message';
        }
        const toast = document.createElement('div');
        toast.setAttribute('role', 'status');
        toast.style.position = 'fixed';
        toast.style.left = '50%';
        toast.style.bottom = '22px';
        toast.style.transform = 'translateX(-50%)';
        toast.style.padding = '12px 14px';
        toast.style.borderRadius = '999px';
        toast.style.border = '1px solid rgba(255,255,255,.12)';
        toast.style.background = 'rgba(17,19,26,.92)';
        toast.style.color = 'rgba(244,246,251,.92)';
        toast.style.boxShadow = '0 18px 40px rgba(0,0,0,.45)';
        toast.textContent = 'Message sent! We’ll get back to you shortly.';
        document.body.appendChild(toast);
        window.setTimeout(() => toast.remove(), 3200);
      }, 850);
    });
  }

  // Scroll reveal (small polish, lightweight)
  const revealEls = document.querySelectorAll('.reveal');
  if (revealEls.length && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      },
      { root: null, rootMargin: '0px 0px -10% 0px', threshold: 0.12 }
    );
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }
})();
