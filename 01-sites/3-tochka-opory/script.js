const menuButton = document.querySelector('.menu-toggle');
const mobileMenu = document.querySelector('.mobile-nav');

function closeMenu() {
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.setAttribute('aria-label', 'Открыть меню');
  mobileMenu.hidden = true;
}

menuButton.addEventListener('click', () => {
  const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!isOpen));
  menuButton.setAttribute('aria-label', isOpen ? 'Открыть меню' : 'Закрыть меню');
  mobileMenu.hidden = isOpen;
});

mobileMenu.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
document.addEventListener('keydown', event => { if (event.key === 'Escape') closeMenu(); });
window.matchMedia('(min-width: 801px)').addEventListener('change', event => { if (event.matches) closeMenu(); });

document.querySelector('#current-year').textContent = '2026';

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (!reduceMotion && 'IntersectionObserver' in window) {
  const revealItems = document.querySelectorAll('.section-heading, .request-grid, .approach-copy, .process-heading, .steps, .contact-copy, .contact-panel');
  revealItems.forEach(item => item.setAttribute('data-reveal', ''));
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -24px 0px' });
  revealItems.forEach(item => observer.observe(item));
  requestAnimationFrame(() => document.documentElement.classList.add('reveal-ready'));
}

const contactForm = document.querySelector('#contact-form');
const formSuccess = document.querySelector('#form-success');
const formIntro = document.querySelector('#form-intro');

contactForm.addEventListener('submit', event => {
  event.preventDefault();
  if (!contactForm.reportValidity()) return;
  formIntro.hidden = true;
  contactForm.hidden = true;
  formSuccess.hidden = false;
  formSuccess.querySelector('h3').focus();
});

document.querySelector('#form-reset').addEventListener('click', () => {
  contactForm.reset();
  formSuccess.hidden = true;
  formIntro.hidden = false;
  contactForm.hidden = false;
  document.querySelector('#client-name').focus();
});
