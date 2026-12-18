const header = document.querySelector('.site-header');
const navLinks = [...document.querySelectorAll('.site-nav a')];
const sections = navLinks.map((link) => document.querySelector(link.getAttribute('href')));

function updateNavigation() {
  header.classList.toggle('is-scrolled', window.scrollY > 24);
  const marker = header.offsetHeight + Math.min(window.innerHeight * 0.22, 160);
  let active = -1;
  sections.forEach((section, index) => {
    if (section.getBoundingClientRect().top <= marker) active = index;
  });
  navLinks.forEach((link, index) => {
    link.classList.toggle('is-active', index === active);
    if (index === active) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}
window.addEventListener('scroll', updateNavigation, { passive: true });
window.addEventListener('resize', updateNavigation);
updateNavigation();

const hero = document.querySelector('.hero-shell');
const magneticPhoto = hero.querySelector('.hero-image');
if (window.matchMedia('(hover: hover) and (pointer: fine)').matches &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  let frame = 0;
  hero.addEventListener('pointermove', (event) => {
    if (frame) cancelAnimationFrame(frame);
    frame = requestAnimationFrame(() => {
      const bounds = hero.getBoundingClientRect();
      const x = ((event.clientX - bounds.left) / bounds.width - 0.5) * 28;
      const y = ((event.clientY - bounds.top) / bounds.height - 0.5) * 22;
      magneticPhoto.style.setProperty('--magnet-x', x.toFixed(2) + 'px');
      magneticPhoto.style.setProperty('--magnet-y', y.toFixed(2) + 'px');
      frame = 0;
    });
  });
  hero.addEventListener('pointerleave', () => {
    if (frame) cancelAnimationFrame(frame);
    frame = 0;
    magneticPhoto.style.setProperty('--magnet-x', '0px');
    magneticPhoto.style.setProperty('--magnet-y', '0px');
  });
}

if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const items = document.querySelectorAll('.panel .section-header, .advantage-grid, .service-grid, .contact-copy, .form-panel');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => entry.target.classList.toggle('is-visible', entry.isIntersecting));
  }, { threshold: 0.08, rootMargin: '0px 0px -5% 0px' });
  items.forEach((item) => { item.classList.add('will-reveal'); observer.observe(item); });
  const process = document.querySelector('.process');
  process.classList.add('has-animation');
  const processObserver = new IntersectionObserver(([entry]) => {
    process.classList.toggle('is-playing', entry.isIntersecting);
  }, { threshold: 0.18 });
  processObserver.observe(process);
}

const form = document.querySelector('#brief-form');
const modal = document.querySelector('#request-modal');
const briefText = document.querySelector('#brief-text');
const sendButton = document.querySelector('#send-brief');
const closeButton = modal.querySelector('.modal-close');
const review = document.querySelector('#request-review');
const success = document.querySelector('#request-success');
const dialog = modal.querySelector('.request-dialog');
let previousFocus = null;

function closeModal() {
  modal.hidden = true;
  document.body.classList.remove('modal-open');
  review.hidden = false;
  success.hidden = true;
  dialog.setAttribute('aria-labelledby', 'request-title');
  dialog.setAttribute('aria-describedby', 'request-description');
  previousFocus?.focus();
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  if (!form.reportValidity()) return;
  const values = new FormData(form);

  const area = String(values.get('area')).trim();
  const repair = String(values.get('repair')).trim();
  const details = String(values.get('details')).trim();
  if (!area || !repair) return;
  const scope=document.querySelector('#scope')
  const rate=[12000,15000,7500,4200][form.elements.repair.selectedIndex-1]+[0,1500,5000][scope.selectedIndex]
  briefText.value=[scope.value,repair,area+' м² × '+rate+' ₽/м²', 'Итого '+Math.round(rate*area).toLocaleString('ru')+' ₽ без материалов',details].join('\n')
  previousFocus = document.activeElement;
  modal.hidden = false;
  document.body.classList.add('modal-open');
  closeButton.focus();
});

modal.querySelectorAll('[data-close-modal]').forEach((button) => button.addEventListener('click', closeModal));
document.addEventListener('keydown', (event) => {
  if (modal.hidden) return;
  if (event.key === 'Escape') closeModal();
  if (event.key === 'Tab') {
    const focusable = success.hidden ? [closeButton, briefText, sendButton] : [closeButton, success.querySelector('button')];
    const current = focusable.indexOf(document.activeElement);
    if (event.shiftKey && current === 0) { event.preventDefault(); focusable[focusable.length - 1].focus(); }
    if (!event.shiftKey && current === focusable.length - 1) { event.preventDefault(); closeButton.focus(); }
  }
});

sendButton.addEventListener('click', () => {
  if (!briefText.value.trim()) { briefText.focus(); return; }
  download(briefText.value)
  review.hidden = true;
  success.hidden = false;
  dialog.setAttribute('aria-labelledby', 'success-title');
  dialog.removeAttribute('aria-describedby');
  success.querySelector('button').focus();
});
