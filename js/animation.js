function startOpeningAnimation() {
  const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const tl = gsap.timeline({ delay: 0.15, onComplete: revealInvitation });
  if (calm) {
    return tl.to('.wax-seal, .replacement-flowers', { opacity: 0, duration: 0.3 });
  }
  tl.to('.wax-seal', { rotation: 360, duration: 0.55, ease: 'power1.inOut' })
    .to('.wax-seal', { xPercent: -45, yPercent: 38, rotation: 540, duration: 0.55, ease: 'power2.in' })
    .to('.wax-seal', { opacity: 0, duration: 0.2 }, '-=0.2')
    .to('.replacement-flowers', { xPercent: 36, yPercent: -30, rotation: 10, duration: 0.55, ease: 'power2.in' }, '-=0.4')
    .to('.replacement-flowers', { opacity: 0, duration: 0.2 }, '-=0.2');
  return tl;
}

function revealInvitation() {
  gsap.to('.invitation', { opacity: 1, duration: 0.4 });
  gsap.to('.envelope', { opacity: 0, duration: 0.2, delay: 0.4, onComplete: showInvitation });
}
