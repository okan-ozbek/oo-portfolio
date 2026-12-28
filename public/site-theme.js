(() => {
  const root = document.documentElement;
  const key = 'pixelware-theme';

  function applyTheme(theme) {
    const value = theme === 'light' ? 'light' : 'dark';
    if (root.dataset.theme === value) return;
    root.dataset.theme = value;
    document.dispatchEvent(new Event('site-theme-change'));
  }

  try {
    applyTheme(localStorage.getItem(key));
  } catch {
    applyTheme('dark');
  }

  document.addEventListener('click', event => {
    if (!(event.target instanceof Element) || !event.target.closest('[data-theme-toggle]')) return;
    const theme = root.dataset.theme === 'light' ? 'dark' : 'light';
    applyTheme(theme);
    try {
      localStorage.setItem(key, theme);
    } catch {
      /* The current page can still switch themes when storage is disabled. */
    }
  });

  window.addEventListener('storage', event => {
    if (event.key === key || event.key === null) applyTheme(event.newValue);
  });
})();
