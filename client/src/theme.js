import { SEASON } from './season.js';

const KEY = 'wfy:theme';
const BAR_COLORS = {
  biasa: { light: '#f4f7fc', dark: '#0a0f1d' },
  natal: { light: '#fbf8f1', dark: '#08100d' },
};

const root = document.documentElement;

function stored() {
  try {
    return localStorage.getItem(KEY);
  } catch {
    return null;
  }
}

export function getTheme() {
  return root.dataset.theme === 'dark' ? 'dark' : 'light';
}

function apply(theme) {
  root.dataset.theme = theme;
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', BAR_COLORS[SEASON][theme]);
  window.dispatchEvent(new Event('wfy:theme'));
}

export function setTheme(theme) {
  try {
    localStorage.setItem(KEY, theme);
  } catch {
    // localStorage diblokir
  }
  apply(theme);
}

export function initTheme() {
  apply(getTheme());
  // Belum pernah memilih lewat tombol: tetap ikut OS kalau OS-nya berganti.
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
    if (!stored()) apply(e.matches ? 'dark' : 'light');
  });
}
