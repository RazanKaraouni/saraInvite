(function () {
  const music = document.getElementById('music'), button = document.getElementById('music-toggle');
  const gestures = ['click', 'touchend', 'keydown'];
  let resume = false;
  music.volume = 0.6;

  const show = () => button.setAttribute('aria-pressed', String(!music.paused));
  music.addEventListener('play', show);
  music.addEventListener('pause', show);

  function stopWaiting() { gestures.forEach(g => removeEventListener(g, firstTouch, true)); }
  function play() { return music.play().then(stopWaiting).catch(() => {}); }
  function firstTouch(e) { if (e.target !== button) play(); }

  gestures.forEach(g => addEventListener(g, firstTouch, true));
  button.addEventListener('click', () => {
    stopWaiting();
    if (music.paused) play(); else music.pause();
  });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) { resume = !music.paused; music.pause(); }
    else if (resume) play();
  });
  play();
})();
