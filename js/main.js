(function loop(t) {
  Gov.tick(t);
  if (lenis) lenis.raf(t);
  updateP();
  typo();
  if (window.LiftReady) Cast.update(t);
  Rise.update();
  requestAnimationFrame(loop);
})(0);

