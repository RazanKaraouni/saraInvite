history.scrollRestoration = 'manual';
scrollTo(0, 0);
document.body.classList.add('locked');

(function () {
  const { venue, address, googleMapsUrl } = invitationConfig.location;
  const el = id => document.getElementById(id);
  el('loc-venue').textContent = venue;
  el('loc-address').textContent = address;
  el('loc-address').hidden = !address.trim();
  if (/^https:\/\//.test(googleMapsUrl.trim())) {
    el('loc-link').href = googleMapsUrl.trim();
    el('loc-link').hidden = false;
  }
})();

function autoScroll() {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  let stopped = false, start = null;
  ['touchstart', 'wheel', 'mousedown', 'keydown'].forEach(type =>
    addEventListener(type, () => { stopped = true; }, { passive: true, once: true }));
  const glide = time => {
    if (stopped) return;
    if (start === null) start = time;
    const end = document.documentElement.scrollHeight - innerHeight;
    const top = Math.min(end, (time - start) * 0.14);
    scrollTo({ top, behavior: 'instant' });
    if (top < end) requestAnimationFrame(glide);
  };
  setTimeout(() => requestAnimationFrame(glide), 2500);
}

function revealText() {
  if (!('IntersectionObserver' in window)) return;
  const observer = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) { entry.target.classList.remove('waiting'); observer.unobserve(entry.target); }
  }));
  document.querySelectorAll('.page > *:not(.backdrop):not(.content), .content > *').forEach(item => {
    item.classList.add('waiting');
    observer.observe(item);
  });
}

function showInvitation() {
  const intro = document.querySelector('.screen');
  document.querySelector('.scroll').hidden = false;
  gsap.to(intro, { opacity: 0, duration: 0.35, onComplete: () => {
    intro.hidden = true;
    intro.classList.remove('d-flex');
    document.body.classList.remove('locked');
    autoScroll();
  } });
  setTimeout(revealText, 300);
}
