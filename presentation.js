const slides = Array.from(document.querySelectorAll('.deck > .slide'));
let currentSlide = 0;

function showSlide(index) {
  if (slides.length === 0) return;

  currentSlide = Math.max(0, Math.min(index, slides.length - 1));
  slides.forEach((slide, position) => {
    slide.hidden = position !== currentSlide;
  });

  history.replaceState(null, '', `#slide-${currentSlide + 1}`);
}

function showSlideFromHash() {
  const match = location.hash.match(/^#slide-(\d+)$/);
  showSlide(match ? Number(match[1]) - 1 : 0);
}

document.addEventListener('keydown', (event) => {
  if (event.altKey || event.ctrlKey || event.metaKey) return;
  if (event.target.closest('a, button, input, textarea, select, [contenteditable]')) return;

  let nextSlide;
  switch (event.key) {
    case 'ArrowRight':
    case 'PageDown':
    case ' ':
      nextSlide = currentSlide + 1;
      break;
    case 'ArrowLeft':
    case 'PageUp':
      nextSlide = currentSlide - 1;
      break;
    case 'Home':
      nextSlide = 0;
      break;
    case 'End':
      nextSlide = slides.length - 1;
      break;
    default:
      return;
  }

  event.preventDefault();
  showSlide(nextSlide);
});

window.addEventListener('hashchange', showSlideFromHash);
showSlideFromHash();
