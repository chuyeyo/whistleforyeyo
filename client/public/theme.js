// Dijalankan sebelum CSS/React supaya halaman tidak sempat berkedip terang.
// File terpisah (bukan inline) karena CSP situs ini melarang skrip inline.
(function () {
  var stored = null;
  try {
    stored = localStorage.getItem('wfy:theme');
  } catch (e) {}
  var dark = stored ? stored === 'dark' : window.matchMedia('(prefers-color-scheme: dark)').matches;
  document.documentElement.dataset.theme = dark ? 'dark' : 'light';
})();
