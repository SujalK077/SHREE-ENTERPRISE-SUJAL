/* =========================================
   SHREE ENTERPRISE — PREMIUM SOLAR WEBSITE
   script.js
   ========================================= */

'use strict';

/* ---- LOADER ---- */
window.addEventListener('load', () => {
  setTimeout(() => {
    document.getElementById('loader').classList.add('hide');
    document.body.style.overflow = 'auto';
    initHeroCounters();
  }, 2200);
});
document.body.style.overflow = 'hidden';

/* ---- AOS INIT ---- */
document.addEventListener('DOMContentLoaded', () => {
  AOS.init({
    duration: 800,
    easing: 'ease-out-cubic',
    once: true,
    offset: 60,
  });

  initNavbar();
  initHamburger();
  initTestimonialSlider();
  initCounters();
  initScrollTop();
  initContactForm();
  initGalleryLightbox();
  initParallax();
});

/* ---- NAVBAR ---- */
function initNavbar() {
  const navbar = document.getElementById('navbar');
  const links = document.querySelectorAll('.nav-links a');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 80) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });

  // Active link highlight on scroll
  const sections = document.querySelectorAll('section[id], footer');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        links.forEach(link => {
          link.classList.remove('active-link');
          if (link.getAttribute('href') === '#' + entry.target.id) {
            link.classList.add('active-link');
          }
        });
      }
    });
  }, { threshold: 0.3 });

  sections.forEach(s => observer.observe(s));
}

/* ---- HAMBURGER ---- */
function initHamburger() {
  const btn = document.getElementById('hamburger');
  const menu = document.getElementById('navLinks');

  btn.addEventListener('click', () => {
    btn.classList.toggle('active');
    menu.classList.toggle('open');
  });

  menu.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      btn.classList.remove('active');
      menu.classList.remove('open');
    });
  });
}

/* ---- HERO COUNTERS (run after loader) ---- */
function initHeroCounters() {
  document.querySelectorAll('.stat-num').forEach(el => {
    animateCounter(el, parseInt(el.getAttribute('data-count')), 1800);
  });
}

/* ---- GENERAL COUNTERS (scroll-triggered) ---- */
function initCounters() {
  const counters = document.querySelectorAll('.counter');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !entry.target.dataset.counted) {
        entry.target.dataset.counted = true;
        animateCounter(entry.target, parseInt(entry.target.getAttribute('data-count')), 2000);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(c => observer.observe(c));
}

function animateCounter(el, target, duration) {
  const start = performance.now();
  const startVal = 0;

  function update(now) {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3); // ease-out-cubic
    const current = Math.floor(startVal + (target - startVal) * eased);
    el.textContent = current.toLocaleString('en-IN');
    if (progress < 1) requestAnimationFrame(update);
    else el.textContent = target.toLocaleString('en-IN');
  }

  requestAnimationFrame(update);
}

/* ---- TESTIMONIAL SLIDER ---- */
function initTestimonialSlider() {
  const track = document.getElementById('testimonialTrack');
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');
  const dotsContainer = document.getElementById('sliderDots');

  if (!track) return;

  const cards = track.querySelectorAll('.tcard');
  const totalCards = cards.length;
  let cardsVisible = getCardsVisible();
  let current = 0;
  let autoSlide;

  function getCardsVisible() {
    if (window.innerWidth <= 768) return 1;
    if (window.innerWidth <= 1024) return 2;
    return 3;
  }

  function maxIndex() {
    return Math.max(0, totalCards - cardsVisible);
  }

  function updateCardWidth() {
    cardsVisible = getCardsVisible();
    const gap = 24;
    const totalGap = gap * (cardsVisible - 1);
    const cardWidth = (track.parentElement.offsetWidth - totalGap) / cardsVisible;

    cards.forEach(card => {
      card.style.flex = `0 0 ${cardWidth}px`;
    });

    goTo(Math.min(current, maxIndex()));
  }

  function goTo(index) {
    current = Math.max(0, Math.min(index, maxIndex()));
    const gap = 24;
    const cardWidth = cards[0].offsetWidth;
    track.style.transform = `translateX(-${current * (cardWidth + gap)}px)`;
    updateDots();
  }

  function buildDots() {
    dotsContainer.innerHTML = '';
    const totalDots = maxIndex() + 1;
    for (let i = 0; i < totalDots; i++) {
      const dot = document.createElement('div');
      dot.className = 'dot' + (i === 0 ? ' active' : '');
      dot.addEventListener('click', () => { goTo(i); resetAuto(); });
      dotsContainer.appendChild(dot);
    }
  }

  function updateDots() {
    const dots = dotsContainer.querySelectorAll('.dot');
    dots.forEach((d, i) => d.classList.toggle('active', i === current));
  }

  function resetAuto() {
    clearInterval(autoSlide);
    autoSlide = setInterval(() => {
      goTo(current >= maxIndex() ? 0 : current + 1);
    }, 5000);
  }

  prevBtn.addEventListener('click', () => { goTo(current - 1); resetAuto(); });
  nextBtn.addEventListener('click', () => { goTo(current + 1); resetAuto(); });

  // Touch/swipe support
  let touchStartX = 0;
  track.addEventListener('touchstart', e => { touchStartX = e.touches[0].clientX; }, { passive: true });
  track.addEventListener('touchend', e => {
    const diff = touchStartX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) {
      goTo(diff > 0 ? current + 1 : current - 1);
      resetAuto();
    }
  });

  window.addEventListener('resize', () => {
    updateCardWidth();
    buildDots();
  });

  updateCardWidth();
  buildDots();
  resetAuto();
}

/* ---- SCROLL TO TOP ---- */
function initScrollTop() {
  const btn = document.getElementById('scrollTop');
  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 400);
  });
  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* ---- CONTACT FORM ---- */
function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = form.querySelector('button[type="submit"]');
    const original = btn.innerHTML;

    btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
    btn.disabled = true;

    setTimeout(() => {
      btn.innerHTML = '<i class="fas fa-check"></i> Enquiry Sent! We\'ll call you soon.';
      btn.style.background = 'linear-gradient(135deg, #00c47d, #009960)';

      setTimeout(() => {
        btn.innerHTML = original;
        btn.disabled = false;
        btn.style.background = '';
        form.reset();
      }, 4000);
    }, 1500);
  });
}

/* ---- GALLERY LIGHTBOX (simple) ---- */
function initGalleryLightbox() {
  const items = document.querySelectorAll('.gallery-item');
  items.forEach(item => {
    item.addEventListener('click', () => {
      const img = item.querySelector('img');
      const label = item.querySelector('.gallery-overlay span');

      const overlay = document.createElement('div');
      overlay.style.cssText = `
        position:fixed;inset:0;background:rgba(0,0,0,0.92);z-index:9998;
        display:flex;align-items:center;justify-content:center;flex-direction:column;gap:1rem;
        cursor:pointer;padding:2rem;
      `;
      const imgEl = document.createElement('img');
      imgEl.src = img.src;
      imgEl.style.cssText = 'max-width:90vw;max-height:80vh;border-radius:12px;object-fit:contain;';

      const caption = document.createElement('p');
      caption.textContent = label ? label.textContent : '';
      caption.style.cssText = 'color:#fff;font-size:1rem;text-align:center;';

      const close = document.createElement('button');
      close.innerHTML = '<i class="fas fa-times"></i>';
      close.style.cssText = `
        position:absolute;top:1.5rem;right:1.5rem;background:rgba(0,196,125,0.15);
        border:1px solid rgba(0,196,125,0.3);color:#fff;width:44px;height:44px;
        border-radius:50%;cursor:pointer;font-size:1rem;display:flex;align-items:center;justify-content:center;
      `;

      overlay.appendChild(imgEl);
      overlay.appendChild(caption);
      overlay.appendChild(close);
      document.body.appendChild(overlay);

      const remove = () => overlay.remove();
      overlay.addEventListener('click', remove);
      close.addEventListener('click', remove);
    });
  });
}

/* ---- PARALLAX ---- */
function initParallax() {
  const hero = document.querySelector('.hero-video');
  if (!hero) return;

  window.addEventListener('scroll', () => {
    const scrolled = window.scrollY;
    if (scrolled < window.innerHeight) {
      hero.style.transform = `translateY(${scrolled * 0.3}px)`;
    }
  }, { passive: true });
}

/* ---- ACTIVE NAV LINK STYLE ---- */
const style = document.createElement('style');
style.textContent = `.nav-links a.active-link { color: var(--green) !important; }`;
document.head.appendChild(style);

/* ---- SMOOTH REVEAL FOR CARDS ON HOVER ---- */
document.querySelectorAll('.service-card, .why-card, .product-card').forEach(card => {
  card.addEventListener('mouseenter', function () {
    this.style.transition = 'all 0.3s cubic-bezier(0.25,0.8,0.25,1)';
  });
});

/* ---- TYPING EFFECT (optional, hero subtext) ---- */
const heroSub = document.querySelector('.hero-sub');
if (heroSub) {
  const originalText = heroSub.textContent;
  heroSub.style.opacity = '1';
}
