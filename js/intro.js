Promise.all([...document.querySelectorAll('.envelope img')].map(img => img.decode()))
  .then(() => document.querySelector('.stage').classList.add('is-ready'))
  .catch(() => {});
