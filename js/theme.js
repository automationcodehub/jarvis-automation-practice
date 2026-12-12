(() => {
  const root = document.documentElement;
  const key = 'jarvis-lab-theme';
  const preference = matchMedia('(prefers-color-scheme: dark)');
  const valid = value => value === 'dark' || value === 'light';
  let selected = readPreference();
  let tooltip;

  function readPreference() {
    try {
      const value = localStorage.getItem(key);
      return valid(value) ? value : null;
    } catch {
      return null;
    }
  }

  function apply() {
    const theme = selected ?? (preference.matches ? 'dark' : 'light');
    root.dataset.theme = theme;
    if (tooltip) tooltip.textContent = theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode';
  }

  // This script runs before the stylesheet in every lab document.
  apply();
  preference.addEventListener('change', apply);
  window.addEventListener('storage', event => {
    if (event.storageArea !== window.localStorage || (event.key !== key && event.key !== null)) return;
    selected = readPreference();
    apply();
  });
  window.addEventListener('pageshow', event => {
    if (event.persisted) {
      selected = readPreference();
      apply();
    }
  });

  document.addEventListener('DOMContentLoaded', () => {
    const button = document.getElementById('theme-toggle');
    tooltip = document.getElementById('theme-tooltip');
    apply();

    if (button) {
      const control = button.parentElement;
      button.addEventListener('click', () => {
        selected = root.dataset.theme === 'dark' ? 'light' : 'dark';
        try {
          localStorage.setItem(key, selected);
        } catch {
          // The current document can still use the theme when storage is unavailable.
        }
        apply();
      });
      document.addEventListener('keydown', event => {
        if (event.key === 'Escape' && control.matches(':hover, :focus-within')) {
          control.dataset.tooltipDismissed = '';
        }
      });
      control.addEventListener('pointerleave', () => delete control.dataset.tooltipDismissed);
      button.addEventListener('blur', () => delete control.dataset.tooltipDismissed);
    }

    // Enable transitions after the initial theme has had a frame to paint.
    requestAnimationFrame(() => requestAnimationFrame(() => {
      root.dataset.themeReady = '';
    }));
  }, { once: true });
})();
