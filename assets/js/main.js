// Lightbox de la galería: sin dependencias, accesible con teclado.
(() => {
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
