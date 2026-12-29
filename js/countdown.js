(function () {
  const target = new Date(invitationConfig.eventStart).getTime();
  const fields = document.querySelectorAll('.countdown b');
  function tick() {
    const now = Math.min(Date.now(), target);
    const left = Math.floor((target - now) / 1000);
    const values = [Math.floor(left / 86400), Math.floor(left / 3600) % 24, Math.floor(left / 60) % 60, left % 60];
    fields.forEach((field, i) => { field.textContent = String(values[i]).padStart(2, '0').replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d]); });
  }
  tick();
  setInterval(tick, 1000);
})();
