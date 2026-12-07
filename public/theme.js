(() => {
  const storageKey = 'akh-theme';
  const root = document.documentElement;
  let savedTheme;

  try {
    savedTheme = localStorage.getItem(storageKey);
  } catch {}

  root.dataset.theme = savedTheme === 'light' ? 'light' : 'dark';

  document.addEventListener('DOMContentLoaded', () => {
    const control = document.querySelector('.theme-control');
    if (!control) return;

    const buttons = [...control.querySelectorAll('[data-set-theme]')];
    const updateButtons = () => {
      for (const button of buttons) {
        button.setAttribute('aria-pressed', String(button.dataset.setTheme === root.dataset.theme));
      }
    };

    updateButtons();
    control.hidden = false;

    for (const button of buttons) {
      button.addEventListener('click', () => {
        const theme = button.dataset.setTheme;
        root.dataset.theme = theme;
        updateButtons();

        try {
          localStorage.setItem(storageKey, theme);
        } catch {}
      });
    }
  });
})();
