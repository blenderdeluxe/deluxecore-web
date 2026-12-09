// DeluxeCore — interacciones sin dependencias: menú móvil y lightbox de la galería.
(() => {
  // Menú móvil
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.getElementById('nav');
  if (toggle && nav) {
    const setOpen = (open) => {
      nav.classList.toggle('open', open);
      toggle.setAttribute('aria-expanded', String(open));
    };
    toggle.addEventListener('click', () => setOpen(!nav.classList.contains('open')));
    nav.addEventListener('click', (e) => { if (e.target.closest('a')) setOpen(false); });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && nav.classList.contains('open')) { setOpen(false); toggle.focus(); }
    });
    window.addEventListener('resize', () => { if (window.innerWidth > 720) setOpen(false); });
  }

  // Lightbox de la galería, accesible con teclado.
  const lb = document.getElementById('lightbox');
  if (!lb) return;
  const img = lb.querySelector('img');
  const btn = lb.querySelector('.lb-close');
  let lastFocus = null;

  const open = (href, alt) => {
    lastFocus = document.activeElement;
    img.src = href;
    img.alt = alt || '';
    lb.hidden = false;
    document.body.style.overflow = 'hidden';
    btn.focus();
  };
  const close = () => {
    lb.hidden = true;
    img.removeAttribute('src');
    document.body.style.overflow = '';
    if (lastFocus) lastFocus.focus();
  };

  document.querySelectorAll('[data-full]').forEach((a) => {
    a.addEventListener('click', (e) => {
      e.preventDefault();
      const pic = a.querySelector('img');
      open(a.getAttribute('href'), pic ? pic.getAttribute('alt') : '');
    });
  });
  btn.addEventListener('click', close);
  lb.addEventListener('click', (e) => { if (e.target === lb) close(); });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !lb.hidden) close();
  });
})();
