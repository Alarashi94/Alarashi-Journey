// Applies the colour theme and keeps the browser/status-bar colour in step with it.
export const THEME_BG = { dark: '#17120F', light: '#FAF6EE' };
export function applyTheme(v) {
  const theme = v === 'light' ? 'light' : 'dark';
  document.documentElement.dataset.theme = theme;
  const m = document.querySelector('meta[name="theme-color"]');
  if (m) m.setAttribute('content', THEME_BG[theme]);
}
