const themeButton = document.querySelector('.theme-toggle');

function applyTheme(theme) {
  const isDark = theme === 'dark';
  document.documentElement.dataset.theme = theme;
  themeButton.setAttribute('aria-pressed', String(isDark));
  themeButton.setAttribute('aria-label', isDark ? 'Включить светлую тему' : 'Включить тёмную тему');
  document.querySelector('meta[name="theme-color"]').content = isDark ? '#15171c' : '#f6f7f9';
}

let initialTheme = 'light';
try {
  initialTheme = localStorage.getItem('andrewvsg-theme') === 'dark' ? 'dark' : 'light';
} catch {}
applyTheme(initialTheme);

themeButton.addEventListener('click', () => {
  const theme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  applyTheme(theme);
  try {
    localStorage.setItem('andrewvsg-theme', theme);
  } catch {}
});

document.getElementById('year').textContent = String(new Date().getFullYear());
