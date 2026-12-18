const siteConfig = {
  practiceName: 'Ориентир',
};

document.querySelectorAll('[data-practice-name]').forEach((node) => {
  node.textContent = siteConfig.practiceName;
});
document.title = document.title.replaceAll('Ориентир', siteConfig.practiceName);
document.querySelectorAll('.brand[aria-label]').forEach((node) => {
  node.setAttribute('aria-label', `${siteConfig.practiceName} — главная`);
});

const menuButton = document.querySelector('[data-menu-button]');
const mainNav = document.querySelector('[data-nav]');
if (menuButton && mainNav) {
  menuButton.addEventListener('click', () => {
    const expanded = menuButton.getAttribute('aria-expanded') === 'true';
    menuButton.setAttribute('aria-expanded', String(!expanded));
    menuButton.setAttribute('aria-label', expanded ? 'Открыть меню' : 'Закрыть меню');
    mainNav.classList.toggle('is-open', !expanded);
    document.body.classList.toggle('menu-open', !expanded);
  });
  mainNav.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Открыть меню');
    mainNav.classList.remove('is-open');
    document.body.classList.remove('menu-open');
  }));
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      menuButton.setAttribute('aria-expanded', 'false');
      menuButton.setAttribute('aria-label', 'Открыть меню');
      mainNav.classList.remove('is-open');
      document.body.classList.remove('menu-open');
    }
  });
  window.addEventListener('resize', () => {
    if (window.innerWidth > 1100 && menuButton.getAttribute('aria-expanded') === 'true') {
      menuButton.setAttribute('aria-expanded', 'false');
      menuButton.setAttribute('aria-label', 'Открыть меню');
      mainNav.classList.remove('is-open');
      document.body.classList.remove('menu-open');
    }
  });
}

const inquiryForm = document.querySelector('[data-inquiry-form]');
if (inquiryForm) {
  inquiryForm.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!inquiryForm.reportValidity()) return;
    download(document.querySelector('#message').value)
  })
}
document.querySelectorAll('.article-toggle').forEach(b=>{let p=document.getElementById(b.getAttribute('aria-controls'));if(p){let a=document.createElement('a');a.textContent='В черновик обращения ↗';a.className='button';a.href='index.html?topic='+encodeURIComponent(b.closest('article')?.querySelector('.article-title,h2,h3')?.textContent||b.innerText)+'#contact-details';p.append(a)}})
if(inquiryForm){const topic=new URLSearchParams(location.search).get('topic');if(topic)document.querySelector('#message').value='Хочу обсудить вопрос «'+topic.slice(0,200)+'».'}
document.querySelectorAll('.article-toggle').forEach((toggle) => {
  const preview = document.getElementById(toggle.getAttribute('aria-controls'));
  if (!preview) return;
  toggle.addEventListener('click', () => {
    const opening = toggle.getAttribute('aria-expanded') !== 'true';
    toggle.setAttribute('aria-expanded', String(opening));
    preview.getAnimations().forEach((animation) => animation.cancel());
    if (opening) preview.hidden = false;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      preview.hidden = !opening;
      return;
    }
    const animation = preview.animate(
      opening
        ? [{ opacity: 0, transform: 'translateY(-8px)' }, { opacity: 1, transform: 'translateY(0)' }]
        : [{ opacity: 1, transform: 'translateY(0)' }, { opacity: 0, transform: 'translateY(-8px)' }],
      { duration: 280, easing: 'ease-out' },
    );
    if (!opening) animation.onfinish = () => { preview.hidden = true; };
  });
});

if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const revealTargets = document.querySelectorAll('main > .section, .service-row, .article-card, .step');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => entry.target.classList.toggle('is-visible', entry.isIntersecting));
  }, { threshold: 0.08 });
  revealTargets.forEach((target) => {
    target.classList.add('scroll-reveal');
    revealObserver.observe(target);
  });
}
