// Shared touch navigation: a deliberate horizontal swipe moves to another image.
function installPhotoSwipe(dialog, previous, next) {
  let start = null;
  const photo = dialog.querySelector('img');
  photo.addEventListener('touchstart', e => {
    if (e.touches.length !== 1) { start = null; return; }
    start = { x: e.touches[0].clientX, y: e.touches[0].clientY };
  }, { passive: true });
  photo.addEventListener('touchcancel', () => { start = null; }, { passive: true });
  photo.addEventListener('touchend', e => {
    if (!start || e.changedTouches.length !== 1) { start = null; return; }
    const dx = e.changedTouches[0].clientX - start.x;
    const dy = e.changedTouches[0].clientY - start.y;
    start = null;
    if (Math.abs(dx) < 45 || Math.abs(dx) < Math.abs(dy) * 1.5) return;
    if (dx < 0) next(); else previous();
  }, { passive: true });
}
