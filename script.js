// Open project photographs in an accessible image viewer.
const viewer = document.querySelector('.lightbox');
if (viewer) {
  const picture = viewer.querySelector('img');
  const closeButton = viewer.querySelector('button');
  let previousFocus;
  function closeViewer() {
    viewer.hidden = true;
    picture.removeAttribute('src');
    document.body.style.overflow = '';
    previousFocus?.focus();
  }
  document.querySelectorAll('.zoom').forEach(link => {
    link.addEventListener('click', event => {
      event.preventDefault();
      previousFocus = link;
      picture.src = link.href;
      picture.alt = link.querySelector('img').alt;
      viewer.hidden = false;
      document.body.style.overflow = 'hidden';
      closeButton.focus();
    });
  });
  closeButton.addEventListener('click', closeViewer);
  viewer.addEventListener('click', event => { if (event.target === viewer) closeViewer(); });
  document.addEventListener('keydown', event => {
    if (!viewer.hidden && event.key === 'Escape') closeViewer();
    if (!viewer.hidden && event.key === 'Tab') {event.preventDefault(); closeButton.focus();}
  });
}
