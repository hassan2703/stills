// ── Footer year ──────────────────────────────────────────────────────────────
document.querySelectorAll('#year').forEach(el => (el.textContent = new Date().getFullYear()));

// ── Mobile nav ───────────────────────────────────────────────────────────────
const toggle = document.querySelector('.nav-toggle');
const nav    = document.querySelector('.site-nav');

if (toggle && nav) {
  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
  });
}

// ── Collapsible albums ───────────────────────────────────────────────────────
document.querySelectorAll('[data-album]').forEach(album => {
  const head = album.querySelector('.album-head');

  head.addEventListener('click', () => {
    const open = album.classList.toggle('open');
    head.setAttribute('aria-expanded', String(open));

    if (!open) {
      // Re-arm frames so they animate again on next open
      album.querySelectorAll('.frame').forEach(frame => {
        frame.classList.remove('in-view');
        frame.style.transitionDelay = '';
      });
    }
  });
});

// ── Lightbox ─────────────────────────────────────────────────────────────────
const lightbox = document.getElementById('lightbox');

if (lightbox) {
  const lbImg = lightbox.querySelector('img');
  const close = lightbox.querySelector('.lightbox-close');

  document.querySelectorAll('.album-grid .frame img').forEach(img => {
    img.addEventListener('click', () => {
      lbImg.src = img.src;
      lbImg.alt = img.alt;
      lightbox.setAttribute('aria-hidden', 'false');
    });
  });

  const hide = () => lightbox.setAttribute('aria-hidden', 'true');
  close.addEventListener('click', hide);
  lightbox.addEventListener('click', e => { if (e.target === lightbox) hide(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') hide(); });
}

// ── Fade-in-on-scroll ────────────────────────────────────────────────────────
const frames        = document.querySelectorAll('.frame');
const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (!('IntersectionObserver' in window) || prefersReduced) {
  frames.forEach(f => f.classList.add('in-view'));
} else {
  let revealQueue   = [];
  let flushScheduled = false;

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !entry.target.classList.contains('in-view')) {
        revealQueue.push(entry.target);

        if (!flushScheduled) {
          flushScheduled = true;
          requestAnimationFrame(() => {
            revealQueue.forEach((el, i) => {
              el.style.transitionDelay = `${(i % 6) * 80}ms`;
              el.classList.add('in-view');
            });
            revealQueue    = [];
            flushScheduled = false;
          });
        }
      } else if (!entry.isIntersecting && entry.target.classList.contains('in-view')) {
        entry.target.classList.remove('in-view');
        entry.target.style.transitionDelay = '';
      }
    });
  }, {
    threshold:  0.15,
    rootMargin: '0px 0px -10% 0px'
  });

  frames.forEach(frame => observer.observe(frame));
}

// ── Inquiry form ─────────────────────────────────────────────────────────────
// Uses mailto: to open the visitor's mail client pre-filled.
// To send silently without opening a mail app, replace the mailto block
// with a fetch() POST to a Formspree or similar endpoint.
const inqSend   = document.getElementById('inq-send');
const inqStatus = document.getElementById('inq-status');

if (inqSend) {
  inqSend.addEventListener('click', () => {
    const name    = document.getElementById('inq-name').value.trim();
    const email   = document.getElementById('inq-email').value.trim();
    const subject = document.getElementById('inq-subject').value.trim();
    const message = document.getElementById('inq-message').value.trim();

    // Validation
    if (!name || !email || !message) {
      inqStatus.textContent = 'Please fill in your name, email, and message.';
      inqStatus.className   = 'inquiry-status err';
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      inqStatus.textContent = 'Please enter a valid email address.';
      inqStatus.className   = 'inquiry-status err';
      return;
    }

    // Build & trigger mailto
    const to  = 'hassanayman98@hotmail.com';
    const sub = encodeURIComponent((subject || 'Stills — Inquiry') + ' · from ' + name);
    const bod = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
    window.location.href = `mailto:${to}?subject=${sub}&body=${bod}`;

    inqStatus.textContent = 'Your mail client should open now. If not, email hassanayman98@hotmail.com directly.';
    inqStatus.className   = 'inquiry-status ok';
    inqSend.disabled      = true;

    setTimeout(() => {
      inqSend.disabled      = false;
      inqStatus.textContent = '';
      inqStatus.className   = 'inquiry-status';
    }, 6000);
  });
}
