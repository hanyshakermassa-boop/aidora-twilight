import '../styles/theme.scss';

/* ─── Hero Slider ─────────────────────────────────── */
class AidoraSlider {
  constructor(el) {
    this.el = el;
    this.slides = el.querySelectorAll('.slide');
    this.dots = el.querySelectorAll('.slider-dots button');
    this.current = 0;
    this.interval = null;
    if (this.slides.length > 1) this.init();
  }

  init() {
    this.dots.forEach((dot, i) => {
      dot.addEventListener('click', () => this.goTo(i));
    });
    this.start();
    this.el.addEventListener('mouseenter', () => this.stop());
    this.el.addEventListener('mouseleave', () => this.start());
  }

  goTo(index) {
    this.slides[this.current].classList.remove('active');
    this.dots[this.current]?.classList.remove('active');
    this.current = (index + this.slides.length) % this.slides.length;
    this.slides[this.current].classList.add('active');
    this.dots[this.current]?.classList.add('active');
  }

  start() { this.interval = setInterval(() => this.goTo(this.current + 1), 5000); }
  stop() { clearInterval(this.interval); }
}

/* ─── Mobile Nav ──────────────────────────────────── */
function initMobileNav() {
  const btn = document.querySelector('.mobile-menu-btn');
  const nav = document.querySelector('.mobile-nav');
  const close = document.querySelector('.mobile-nav-close');
  if (!btn || !nav) return;

  btn.addEventListener('click', () => nav.classList.add('is-open'));
  close?.addEventListener('click', () => nav.classList.remove('is-open'));
  nav.addEventListener('click', (e) => {
    if (e.target === nav) nav.classList.remove('is-open');
  });
}

/* ─── Sticky Header ───────────────────────────────── */
function initStickyHeader() {
  const header = document.querySelector('.aidora-header');
  if (!header) return;

  let lastY = 0;
  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    header.classList.toggle('header-scrolled', y > 60);
    header.classList.toggle('header-hidden', y > lastY && y > 200);
    lastY = y;
  }, { passive: true });
}

/* ─── Product Tabs ────────────────────────────────── */
function initProductTabs() {
  const tabBtns = document.querySelectorAll('.tab-btn');
  const tabPanels = document.querySelectorAll('.tab-panel');
  if (!tabBtns.length) return;

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      tabBtns.forEach(b => b.classList.remove('active'));
      tabPanels.forEach(p => p.classList.add('hidden'));
      btn.classList.add('active');
      const target = document.getElementById(btn.dataset.tab);
      target?.classList.remove('hidden');
    });
  });
}

/* ─── WhatsApp CTA ────────────────────────────────── */
function buildWhatsAppURL(number, productName) {
  const text = productName
    ? `مرحباً، أريد الاستفسار عن: ${productName}`
    : 'مرحباً، أريد الاستفسار عن منتجاتكم';
  return `https://wa.me/${number}?text=${encodeURIComponent(text)}`;
}

function initWhatsAppBtns() {
  const waNumber = window.aidoraConfig?.whatsapp || '966500000000';
  document.querySelectorAll('[data-whatsapp]').forEach(btn => {
    const product = btn.dataset.product || '';
    btn.href = buildWhatsAppURL(waNumber, product);
    btn.target = '_blank';
    btn.rel = 'noopener noreferrer';
  });
}

/* ─── Wishlist toggle (visual) ────────────────────── */
function initWishlist() {
  document.querySelectorAll('.pc-wishlist').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      btn.classList.toggle('is-active');
      const icon = btn.querySelector('i');
      if (icon) {
        icon.className = btn.classList.contains('is-active')
          ? 'sicon-heart-filled'
          : 'sicon-heart';
      }
    });
  });
}

/* ─── Smooth anchor scroll ────────────────────────── */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });
}

/* ─── Init ────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  const sliderEl = document.querySelector('.hero-slider');
  if (sliderEl) new AidoraSlider(sliderEl);

  initMobileNav();
  initStickyHeader();
  initProductTabs();
  initWhatsAppBtns();
  initWishlist();
  initSmoothScroll();
});
