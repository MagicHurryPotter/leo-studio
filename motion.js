const artwork = document.querySelector('.hero-art');
const stage = document.querySelector('.game-stage');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const precision = matchMedia('(hover: hover) and (pointer: fine)');

artwork.addEventListener('pointermove', (event) => {
  if (reduced.matches || !precision.matches) return;
  const rect = artwork.getBoundingClientRect();
  artwork.style.setProperty('--x', ((event.clientX - rect.left) / rect.width - 0.5) * 18 + 'px');
  artwork.style.setProperty('--y', ((event.clientY - rect.top) / rect.height - 0.5) * 18 + 'px');
});
artwork.addEventListener('pointerleave', () => {
  artwork.style.removeProperty('--x');
  artwork.style.removeProperty('--y');
});

let frame = 0;
function updateStage() {
  frame = 0;
  if (reduced.matches) {
    stage.style.removeProperty('--zoom');
    return;
  }
  const top = stage.getBoundingClientRect().top;
  const progress = Math.max(0, Math.min(1, (innerHeight - top) / (innerHeight * 0.72)));
  stage.style.setProperty('--zoom', (1.045 - 0.045 * progress).toFixed(4));
}
function queueStageUpdate() {
  if (!frame) frame = requestAnimationFrame(updateStage);
}
addEventListener('scroll', queueStageUpdate, { passive: true });
addEventListener('resize', queueStageUpdate);
reduced.addEventListener('change', queueStageUpdate);
queueStageUpdate();
