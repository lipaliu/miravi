(() => {
  const key = 'miraduo:v2:appearance';
  const canvasKeys = ['mira:theme', 'mira-canvas:workspace-theme', 'theme'];
  const system = matchMedia('(prefers-color-scheme: dark)');
  const aliases = { read: 'light', media: 'dark', bright: 'light' };

  // Default to system color scheme ("system"), 1-click toggle between Light ("浅色模式") and Dark ("深色模式").
  let preference = 'system';
  try {
    const saved = localStorage.getItem(key);
    if (saved) preference = saved;
  } catch {}

  function normalize(value) {
    const mapped = aliases[value] || value;
    return ['light', 'dark', 'system'].includes(mapped) ? mapped : 'system';
  }

  function resolvedMode(pref) {
    return pref === 'system' ? (system.matches ? 'dark' : 'light') : pref;
  }

  function syncToggleButtons(mode) {
    document.querySelectorAll('[data-miraduo-theme-toggle]').forEach((btn) => {
      const isDark = mode === 'dark';
      btn.setAttribute('aria-pressed', isDark ? 'true' : 'false');
      const label = btn.querySelector('[data-theme-label]');
      if (label) {
        label.textContent = isDark ? '浅色模式' : '深色模式';
      }
      btn.title = isDark ? '切换为浅色模式' : '切换为深色模式';
    });
  }

  function apply(value, persist = false) {
    preference = normalize(value);
    const canvasAppearance = aliases[document.documentElement.dataset.canvasAppearance]
      || document.documentElement.dataset.canvasAppearance;
    const active = canvasAppearance || resolvedMode(preference);
    document.documentElement.dataset.appearance = active;
    document.documentElement.classList.remove('light', 'dark');
    document.documentElement.classList.add(active);
    document.documentElement.style.colorScheme = active;
    const field = document.getElementById('miraduo-appearance');
    if (field) field.value = preference;
    syncToggleButtons(active);
    if (persist) {
      try {
        localStorage.setItem(key, preference);
        canvasKeys.forEach((k) => localStorage.setItem(k, preference));
      } catch {}
      if (window.cosFluidToast) {
        window.cosFluidToast(
          active === 'dark' ? '已切换至深色模式' : '已切换至浅色模式',
          active === 'dark' ? '深色模式' : '浅色模式'
        );
      }
    }
  }

  function bindToggleButton(btn) {
    if (btn.dataset.miraBound === '1') return;
    btn.dataset.miraBound = '1';
    btn.removeAttribute('onclick');
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopImmediatePropagation();
      const current = document.documentElement.dataset.appearance || 'light';
      apply(current === 'dark' ? 'light' : 'dark', true);
    }, true);
  }

  window.miraBindThemeButtons = function miraBindThemeButtons() {
    document.querySelectorAll('[data-miraduo-theme-toggle]').forEach(bindToggleButton);
    syncToggleButtons(document.documentElement.dataset.appearance || 'light');
  };

  function mountQuickThemeSwitch() {
    const existing = document.querySelectorAll('[data-miraduo-theme-toggle]');
    if (existing.length) {
      existing.forEach(bindToggleButton);
      syncToggleButtons(document.documentElement.dataset.appearance || 'light');
      return;
    }
    const host = document.querySelector('#workspace-sidebar .workspace-footer')
      || document.querySelector('.workspace-studio-header');
    if (!host) return;

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'cos-glass-pill';
    btn.setAttribute('data-miraduo-theme-toggle', '1');
    btn.innerHTML = '<span class="cos-theme-dot" aria-hidden="true"></span><span data-theme-label>深色模式</span>';
    bindToggleButton(btn);
    host.prepend(btn);
    syncToggleButtons(document.documentElement.dataset.appearance || 'light');
  }

  apply(preference, false);
  window.addEventListener('canvas-appearance-change', () => apply(preference, false));
  system.addEventListener('change', () => { if (preference === 'system') apply(preference, false); });
  window.addEventListener('storage', (event) => {
    if (event.key === key || event.key === null) apply(event.newValue || 'light', false);
  });

  document.addEventListener('DOMContentLoaded', () => {
    mountQuickThemeSwitch();
    const field = document.getElementById('miraduo-appearance');
    if (!field) return;
    field.value = preference;
    field.addEventListener('change', () => apply(field.value, true));
  });
})();
