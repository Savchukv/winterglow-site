const KEY = 'wg-theme';
type Theme = 'light' | 'dark';

const root = document.documentElement;
const toggles = document.querySelectorAll<HTMLButtonElement>('[data-theme-toggle]');
const systemDark = matchMedia('(prefers-color-scheme: dark)');

function saved(): Theme | null {
  try {
    const value = localStorage.getItem(KEY);
    return value === 'light' || value === 'dark' ? value : null;
  } catch {
    return null;
  }
}

function apply(theme: Theme) {
  root.dataset.theme = theme;
  toggles.forEach((t) => t.setAttribute('aria-checked', String(theme === 'dark')));
}

apply((root.dataset.theme as Theme) ?? (systemDark.matches ? 'dark' : 'light'));

toggles.forEach((toggle) => {
  toggle.addEventListener('click', () => {
    const next: Theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    apply(next);
    try {
      localStorage.setItem(KEY, next);
    } catch {
      /* storage unavailable: the choice lasts for this page only */
    }
  });
});

systemDark.addEventListener('change', (e) => {
  if (!saved()) apply(e.matches ? 'dark' : 'light');
});

window.addEventListener('storage', (e) => {
  if (e.key === KEY && (e.newValue === 'light' || e.newValue === 'dark')) apply(e.newValue);
});
