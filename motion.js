const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
if (!reduceMotion.matches && 'IntersectionObserver' in window && 'animate' in Element.prototype) {
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      observer.unobserve(entry.target);
      if (reduceMotion.matches) continue;
      entry.target.animate(
        [{ opacity: 0.65, transform: 'translateY(14px)' }, { opacity: 1, transform: 'translateY(0)' }],
        { duration: 560, easing: 'cubic-bezier(.2,.75,.25,1)' }
      );
    }
  }, { threshold: 0.18 });

  for (const element of document.querySelectorAll('.discipline, .work, .about-inner, .studio-story, .home-section-head')) {
    observer.observe(element);
  }
}

const progress = document.querySelector('.scroll-progress');
const film = document.querySelector('.featured-film');
let frame = 0;
function updateProgress() {
  frame = 0;
  const distance = document.documentElement.scrollHeight - innerHeight;
  const amount = distance > 0 ? Math.min(1, Math.max(0, scrollY / distance)) : 0;
  progress.style.setProperty('--progress', amount);
}
function queueProgress() {
  if (!frame) frame = requestAnimationFrame(updateProgress);
}
addEventListener('scroll', queueProgress, { passive: true });
addEventListener('resize', queueProgress);
queueProgress();

const precisePointer = matchMedia('(hover: hover) and (pointer: fine)');
for (const panel of document.querySelectorAll('.discipline')) {
  panel.addEventListener('pointermove', event => {
    if (reduceMotion.matches || !precisePointer.matches) return;
    const bounds = panel.getBoundingClientRect();
    panel.style.setProperty('--light-x', (event.clientX - bounds.left) + 'px');
    panel.style.setProperty('--light-y', (event.clientY - bounds.top) + 'px');
  }, { passive: true });
}
const video = film.querySelector('video');
const playButton = film.querySelector('.film-play');
playButton.hidden = false;
playButton.addEventListener('click', async () => {
  try {
    await video.play();
    video.focus({ preventScroll: true });
  } catch {
    video.focus({ preventScroll: true });
  }
});
video.addEventListener('play', () => {
  film.classList.add('is-playing');
  playButton.hidden = true;
});
video.addEventListener('pause', () => film.classList.remove('is-playing'));

const studioMark = document.querySelector('.studio-mark-motion');
if (!reduceMotion.matches && 'IntersectionObserver' in window && studioMark) {
  const markObserver = new IntersectionObserver(entries => {
    if (!entries.some(entry => entry.isIntersecting)) return;
    markObserver.disconnect();
    if (!reduceMotion.matches && studioMark.paused && studioMark.currentTime === 0) {
      studioMark.muted = true;
      studioMark.play().catch(() => { /* Keep the static mark if autoplay is unavailable. */ });
    }
  }, { threshold: 0.55 });
  markObserver.observe(studioMark);
}
