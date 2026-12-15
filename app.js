const menuButton = document.querySelector('.menu-button');
const nav = document.querySelector('.main-nav');
const toast = document.querySelector('.toast');
let toastTimer;

menuButton.addEventListener('click', () => {
  const open = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!open));
  nav.classList.toggle('is-open', !open);
});
nav.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
  nav.classList.remove('is-open');
  menuButton.setAttribute('aria-expanded', 'false');
}));
document.querySelectorAll('[data-scroll]').forEach((button) => button.addEventListener('click', () => {
  document.querySelector(button.dataset.scroll)?.scrollIntoView({ behavior: 'smooth' });
}));
document.querySelectorAll('a[href="#demo"]').forEach((link) => link.addEventListener('click', () => {
  toast.textContent = 'Demo ko‘rinishi — hozircha konsepsiya. Sinov uchun avval markazlar bilan suhbat kerak.';
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 3200);
}));
