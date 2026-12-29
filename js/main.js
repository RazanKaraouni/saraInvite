(function () {
  const stage = document.querySelector('.stage');
  const ready = img => new Promise((ok, fail) => {
    const check = () => img.naturalWidth ? ok() : fail(new Error(img.src));
    img.complete ? check() : (img.onload = check, img.onerror = fail);
  });
  const showFinalOnly = () => {
    document.querySelector('.scroll').hidden = false;
    document.querySelector('.screen').classList.remove('d-flex');
    document.querySelector('.screen').hidden = true;
    document.body.classList.remove('locked');
  };

  window.addEventListener('pageshow', e => { if (e.persisted) location.reload(); });

  Promise.all([...stage.querySelectorAll('img')].map(ready))
    .then(() => {
      if (!window.gsap) return showFinalOnly();
      stage.classList.add('is-ready');
      startOpeningAnimation();
    })
    .catch(showFinalOnly);
})();
