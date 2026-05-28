/* ============================================================
   NORDFORM STUDIO — Main JavaScript
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {
  document.body.classList.add('loaded');
  setActiveNav();
  initNavScroll();
  initMobileMenu();
  initHeroSlideshow();
  initScrollAnimations();
  initCookieBanner();
  initPageTransitions();
  initContactForm();
  initStarRating();
  initReviewForm();
});

/* ——— Active Navigation ——— */
function setActiveNav() {
  const file = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-link, .nav-mobile-link').forEach(link => {
    const href = link.getAttribute('href');
    if (href === file || (file === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });
}

/* ——— Nav Scroll ——— */
function initNavScroll() {
  const nav = document.querySelector('.nav');
  if (!nav) return;
  const update = () => nav.classList.toggle('scrolled', window.scrollY > 50);
  window.addEventListener('scroll', update, { passive: true });
  update();
}

/* ——— Mobile Menu ——— */
function initMobileMenu() {
  const burger = document.querySelector('.nav-hamburger');
  const mobile = document.querySelector('.nav-mobile');
  if (!burger || !mobile) return;

  burger.addEventListener('click', () => {
    const isOpen = burger.classList.toggle('open');
    mobile.classList.toggle('open', isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  mobile.querySelectorAll('.nav-mobile-link').forEach(link => {
    link.addEventListener('click', () => {
      burger.classList.remove('open');
      mobile.classList.remove('open');
      document.body.style.overflow = '';
    });
  });

  // Close on ESC
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && mobile.classList.contains('open')) {
      burger.classList.remove('open');
      mobile.classList.remove('open');
      document.body.style.overflow = '';
    }
  });
}

/* ——— Hero Slideshow ——— */
function initHeroSlideshow() {
  const slides = document.querySelectorAll('.hero-slide');
  if (!slides.length) return;

  let current = 0;
  slides[current].classList.add('active');

  setInterval(() => {
    slides[current].classList.remove('active');
    current = (current + 1) % slides.length;
    slides[current].classList.add('active');
  }, 7500);
}

/* ——— Scroll Animations ——— */
function initScrollAnimations() {
  const els = document.querySelectorAll('.fade-up, .fade-in');
  if (!els.length) return;

  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('on');
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -36px 0px' });

  els.forEach(el => io.observe(el));
}

/* ——— Cookie Banner ——— */
function initCookieBanner() {
  const banner = document.querySelector('.cookie');
  if (!banner || localStorage.getItem('nf_cookie')) return;

  setTimeout(() => banner.classList.add('show'), 1400);

  document.querySelector('.cookie-ok')?.addEventListener('click', () => {
    localStorage.setItem('nf_cookie', '1');
    banner.classList.remove('show');
  });
  document.querySelector('.cookie-no')?.addEventListener('click', () => {
    localStorage.setItem('nf_cookie', '0');
    banner.classList.remove('show');
  });
}

/* ——— Page Transitions ——— */
function initPageTransitions() {
  document.querySelectorAll('a').forEach(link => {
    const href = link.getAttribute('href');
    if (!href) return;
    // Skip hash links (anchor scrolls), external, mailto, tel
    if (href.startsWith('#') || href.includes('#') ||
        href.startsWith('mailto:') || href.startsWith('tel:') ||
        href.startsWith('http') || link.target === '_blank') return;

    link.addEventListener('click', e => {
      e.preventDefault();
      document.body.classList.remove('loaded');
      setTimeout(() => { window.location.href = href; }, 360);
    });
  });
}

/* ——— Star Rating ——— */
function initStarRating() {
  const stars = document.querySelectorAll('.star-btn');
  if (!stars.length) return;

  let selected = 0;

  stars.forEach((star, i) => {
    star.addEventListener('mouseenter', () => {
      stars.forEach((s, j) => s.classList.toggle('lit', j <= i));
    });
    star.addEventListener('mouseleave', () => {
      stars.forEach((s, j) => s.classList.toggle('lit', j < selected));
    });
    star.addEventListener('click', () => {
      selected = i + 1;
      stars.forEach((s, j) => s.classList.toggle('lit', j < selected));
    });
  });
}

/* ——— Review Form ——— */
function initReviewForm() {
  const form = document.querySelector('.review-form-el');
  if (!form) return;

  form.addEventListener('submit', e => {
    e.preventDefault();

    const nameEl = form.querySelector('.review-name-input');
    const textEl = form.querySelector('.review-text-input');
    const stars  = form.querySelectorAll('.star-btn');
    const rating = [...stars].filter(s => s.classList.contains('lit')).length;

    if (!nameEl.value.trim() || !textEl.value.trim() || rating === 0) return;

    const card = document.createElement('div');
    card.className = 'review-card';
    card.style.cssText = 'opacity:0;transform:translateY(-20px);transition:opacity 0.45s ease,transform 0.45s ease';
    card.innerHTML = `
      <div class="review-stars">${'★'.repeat(rating)}${'☆'.repeat(5 - rating)}</div>
      <p class="review-text">"${textEl.value.trim()}"</p>
      <div>
        <p class="review-author-name">${nameEl.value.trim()}</p>
        <p class="review-author-type">Verifizierte Bewertung</p>
      </div>`;

    const container = document.getElementById('reviews-container');
    container.prepend(card);
    requestAnimationFrame(() => requestAnimationFrame(() => {
      card.style.opacity = '1';
      card.style.transform = 'translateY(0)';
    }));

    nameEl.value = '';
    textEl.value = '';
    stars.forEach(s => s.classList.remove('lit'));
  });
}

/* ——— Contact Form ——— */
function initContactForm() {
  const form = document.querySelector('.contact-form-el');
  if (!form) return;

  form.addEventListener('submit', e => {
    e.preventDefault();
    const btn = form.querySelector('.form-submit');
    btn.textContent = 'Wird gesendet…';
    btn.disabled = true;

    setTimeout(() => {
      form.style.transition = 'opacity 0.3s';
      form.style.opacity = '0';
      setTimeout(() => {
        form.style.display = 'none';
        const success = document.querySelector('.form-success');
        if (success) success.classList.add('show');
      }, 300);
    }, 900);
  });
}
