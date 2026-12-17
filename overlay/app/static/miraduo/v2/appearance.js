(() => {
  const key = 'miraduo:v2:appearance';
  const canvasKeys = ['mira:theme', 'mira-canvas:workspace-theme', 'theme'];
  const system = matchMedia('(prefers-color-scheme: dark)');
  const aliases = { read: 'light', media: 'dark', bright: 'light' };

  // Default to ColorOS 17 Luminous Amethyst Frost ("light"), 1-click switch to Night-Ink Smoked Glass ("dark").
  let preference = 'light';
  try {
    const saved = localStorage.getItem(key);
    if (saved) preference = saved;
  } catch {}

  function normalize(value) {
    const mapped = aliases[value] || value;
    return ['light', 'dark', 'system'].includes(mapped) ? mapped : 'light';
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
        label.textContent = isDark ? '凝光紫橙' : '夜墨紫橙';
      }
      btn.title = isDark
        ? '当前：夜墨紫×渐变橙毛玻璃 · 点击切回凝光浅紫橙毛玻璃'
        : '当前：凝光浅紫×渐变橙毛玻璃 · 点击切换夜墨紫橙毛玻璃';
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
          active === 'dark' ? '已切换至「夜墨紫 × 渐变橙 · 烟色凝光毛玻璃」' : '已切换至「凝光紫 × 渐变橙 · ColorOS 17 流体毛玻璃」',
          active === 'dark' ? 'NIGHT VIOLET × ORANGE' : 'FLUID VIOLET × ORANGE'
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
    btn.innerHTML = '<span class="cos-theme-dot" aria-hidden="true"></span><span data-theme-label>夜墨紫橙</span>';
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
