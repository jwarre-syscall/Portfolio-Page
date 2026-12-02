const themeToggle = document.getElementById('themeToggle');
const themeKey = 'portfolio-aero-theme';

function applyTheme(dark) {
  document.documentElement.classList.toggle('theme-dark', dark);
  themeToggle.setAttribute('aria-pressed', String(dark));
  themeToggle.setAttribute('aria-label', dark ? 'Switch to light theme' : 'Switch to dark theme');
}

let dark = false;
try {
  dark = localStorage.getItem(themeKey) === 'dark';
} catch {
  // The toggle still works for this visit when storage is unavailable.
}
applyTheme(dark);

themeToggle.addEventListener('click', () => {
  dark = !dark;
  applyTheme(dark);
  try {
    localStorage.setItem(themeKey, dark ? 'dark' : 'light');
  } catch {
    // Storage may be unavailable in private or embedded contexts.
  }
});

document.getElementById('year').textContent = new Date().getFullYear();
