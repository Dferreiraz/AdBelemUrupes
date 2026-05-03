/* =========================================
   AD VILA URUPÊS — JAVASCRIPT
   ========================================= */

'use strict';

// ---- NAVIGATION ----
const pages = {
  home:     document.getElementById('page-home'),
  credo:    document.getElementById('page-credo'),
  pastor:   document.getElementById('page-pastor'),
  pastores: document.getElementById('page-pastores'),
  noticias: document.getElementById('page-noticias'),
  contato:  document.getElementById('page-contato'),
};

function showPage(id) {
  Object.values(pages).forEach(p => p && p.classList.remove('active'));
  document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));

  const target = pages[id];
  if (target) {
    target.classList.add('active');
    document.querySelectorAll(`.nav-link[data-page="${id}"]`).forEach(l => l.classList.add('active'));
    window.scrollTo({ top: 0, behavior: 'smooth' });
    closeMobileMenu();
    // trigger animations
    target.querySelectorAll('.animate-in').forEach((el, i) => {
      el.style.animationDelay = `${i * 0.08}s`;
    });
  }
  history.pushState({ page: id }, '', `#${id}`);
}

// Handle browser back/forward
window.addEventListener('popstate', (e) => {
  const id = (e.state && e.state.page) || 'home';
  showPage(id);
});

// ---- NAV CLICKS ----
document.querySelectorAll('[data-page]').forEach(el => {
  el.addEventListener('click', () => {
    const id = el.getAttribute('data-page');
    showPage(id);
  });
});

// ---- MOBILE MENU ----
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobile-menu');
const menuClose  = document.getElementById('menu-close');

function openMobileMenu() {
  mobileMenu.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeMobileMenu() {
  mobileMenu.classList.remove('open');
  document.body.style.overflow = '';
}

hamburger && hamburger.addEventListener('click', openMobileMenu);
menuClose  && menuClose.addEventListener('click',  closeMobileMenu);

// ---- FILTER TABS (Notícias) ----
document.querySelectorAll('.filter-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.filter-tab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
  });
});

// ---- CONTACT FORM ----
const contactForm = document.getElementById('contact-form');
if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = contactForm.querySelector('.form-submit');
    btn.textContent = 'Mensagem enviada! ✓';
    btn.style.background = '#2d6a4f';
    setTimeout(() => {
      btn.innerHTML = 'Enviar mensagem ➤';
      btn.style.background = '';
      contactForm.reset();
    }, 3000);
  });
}

// ---- NEWSLETTER ----
const newsletterForm = document.getElementById('newsletter-form');
if (newsletterForm) {
  newsletterForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = newsletterForm.querySelector('.newsletter-btn');
    const original = btn.textContent;
    btn.textContent = 'Inscrito! ✓';
    btn.style.background = '#2d6a4f';
    setTimeout(() => {
      btn.textContent = original;
      btn.style.background = '';
      newsletterForm.reset();
    }, 3000);
  });
}

// ---- INITIAL LOAD ----
(function init() {
  const hash = window.location.hash.replace('#', '') || 'home';
  const validPages = Object.keys(pages);
  const startPage = validPages.includes(hash) ? hash : 'home';
  showPage(startPage);
})();
