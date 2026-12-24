const themeToggle = document.getElementById('themeToggle');
const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');

function setTheme(theme) {
  document.documentElement.dataset.theme = theme;

  themeToggle.textContent = theme === 'dark' ? '☾' : '☼';

  themeToggle.setAttribute(
    'aria-label',
    theme === 'dark'
      ? 'Switch to light theme'
      : 'Switch to dark theme'
  );
}

const savedTheme = localStorage.getItem('tian-theme') || 'light';

setTheme(savedTheme);

themeToggle.addEventListener('click', () => {
  const nextTheme =
    document.documentElement.dataset.theme === 'dark'
      ? 'light'
      : 'dark';

  setTheme(nextTheme);

  localStorage.setItem('tian-theme', nextTheme);
});

menuToggle.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');

  menuToggle.setAttribute('aria-expanded', String(isOpen));
});

nav.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');

    menuToggle.setAttribute('aria-expanded', 'false');
  });
});