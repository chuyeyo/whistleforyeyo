// Tema musiman. Natal aktif otomatis 1 Desember – 6 Januari, lalu kembali ke tema biasa.
// Untuk mencoba di luar musim: tambahkan ?musim=natal (atau ?musim=biasa) di URL.

function inChristmasSeason(date) {
  const month = date.getMonth(); // 0 = Januari, 11 = Desember
  return month === 11 || (month === 0 && date.getDate() <= 6);
}

function detectSeason() {
  const forced = new URLSearchParams(window.location.search).get('musim');
  if (forced === 'natal' || forced === 'biasa') return forced;
  return inChristmasSeason(new Date()) ? 'natal' : 'biasa';
}

export const SEASON = detectSeason();
export const IS_CHRISTMAS = SEASON === 'natal';

// Salju bisa dimatikan pengunjung; pilihannya diingat di browser.
const SNOW_KEY = 'wfy:snow';

export function loadSnowPref() {
  try {
    return localStorage.getItem(SNOW_KEY) !== 'off';
  } catch {
    return true;
  }
}

export function saveSnowPref(on) {
  try {
    localStorage.setItem(SNOW_KEY, on ? 'on' : 'off');
  } catch {
    // Diblokir browser: pilihan hanya berlaku sampai halaman ditutup.
  }
}
