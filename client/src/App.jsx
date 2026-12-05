import { MotionConfig, motion } from 'motion/react';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Link, Route, Routes, useLocation, useOutlet } from 'react-router';
import Backdrop from './components/Backdrop.jsx';
import { page } from './motion.js';
import { createMusicBox } from './musicbox.js';
import Admin from './pages/Admin.jsx';
import AdminLogin from './pages/AdminLogin.jsx';
import Home from './pages/Home.jsx';
import { IS_CHRISTMAS, loadSnowPref, saveSnowPref } from './season.js';
import { scrollToTop, useSmoothScroll } from './useSmoothScroll.js';

// Topi Santa mungil yang bertengger miring di kepala burung (musim natal).
function SantaHat() {
  return (
    <svg className="santa-hat" viewBox="0 0 24 20" aria-hidden="true">
      <path className="hat-body" d="M4 15 C6 8 10 3 16 3 C19 3 21 5 21 8 C19 6 17 6 16 8 C15 11 16 13 17 15 Z" />
      <rect className="hat-trim" x="2.5" y="13.5" width="16" height="4.5" rx="2.25" />
      <circle className="hat-trim" cx="21.2" cy="8.6" r="2.4" />
    </svg>
  );
}

function Layout() {
  useSmoothScroll();
  const { pathname } = useLocation();
  const outlet = useOutlet();

  // Halaman pertama tidak perlu fade (isinya sudah punya animasi sendiri).
  const mounted = useRef(false);
  const isFirstPage = !mounted.current;

  // Pindah halaman: lompat ke atas sebelum browser menggambar halaman baru.
  useLayoutEffect(() => {
    if (mounted.current) scrollToTop();
    mounted.current = true;
  }, [pathname]);

  const [snow, setSnow] = useState(loadSnowPref);
  const toggleSnow = () => {
    setSnow((on) => {
      saveSnowPref(!on);
      return !on;
    });
  };

  // Musik kotak musik: dibuat saat pertama diklik (browser hanya mengizinkan suara setelah klik).
  // Sengaja tidak diingat antar kunjungan: musik tidak boleh tiba-tiba berbunyi.
  const musicBox = useRef(null);
  const [music, setMusic] = useState(false);
  const toggleMusic = () => {
    if (music) {
      musicBox.current?.stop();
      setMusic(false);
      return;
    }
    musicBox.current ??= createMusicBox();
    if (!musicBox.current) return; // browser tanpa Web Audio
    musicBox.current.play();
    window.dispatchEvent(new Event('wfy:music-play'));
    setMusic(true);
  };

  useEffect(() => {
    const quiet = () => {
      musicBox.current?.stop();
      setMusic(false);
    };
    window.addEventListener('wfy:song-play', quiet);
    return () => {
      window.removeEventListener('wfy:song-play', quiet);
      musicBox.current?.destroy();
      musicBox.current = null;
    };
  }, []);

  return (
    <div className="shell">
      <Backdrop snow={snow} />
      <header className="topbar">
        <Link to="/" className="brand">
          <span className="brand-logo">
            <img src={IS_CHRISTMAS ? '/favicon-burung-natal.svg' : '/favicon-burung.svg'} alt="" width="28" height="28" />
            {IS_CHRISTMAS && <SantaHat />}
          </span>
          <span>
            whistle<em>for</em>yeyo
          </span>
        </Link>
        {IS_CHRISTMAS && (
          <div className="season-controls">
            <button
              type="button"
              className="snow-toggle"
              onClick={toggleMusic}
              aria-pressed={music}
              title={music ? 'Hentikan musik' : 'Putar Silent Night versi kotak musik'}
            >
              <span aria-hidden="true">♪</span>
              <span className="snow-toggle-text">{music ? 'Musik: nyala' : 'Musik: mati'}</span>
            </button>
            <button
              type="button"
              className="snow-toggle"
              onClick={toggleSnow}
              aria-pressed={snow}
              title={snow ? 'Hentikan salju' : 'Turunkan salju'}
            >
              <span aria-hidden="true">❄</span>
              <span className="snow-toggle-text">{snow ? 'Salju: nyala' : 'Salju: mati'}</span>
            </button>
          </div>
        )}
      </header>
      <main>
        {/* Halaman baru langsung tampil dan cukup memudar masuk. Tidak menunggu halaman lama
            keluar, dan tidak digeser: kartu ber-blur mahal digambar ulang kalau seluruh halaman bergerak. */}
        <motion.div key={pathname} variants={page} initial={isFirstPage ? false : 'initial'} animate="animate">
          {outlet}
        </motion.div>
      </main>
      <footer className="footer">
        <p>Dibuat dengan rasa penasaran. Semua bisikan bersifat anonim.</p>
      </footer>
    </div>
  );
}

function NotFound() {
  return (
    <section className="hero">
      <p className="eyebrow">404</p>
      <h1>Bisikan ini nyasar.</h1>
      <p className="lede">
        Halaman yang kamu cari tidak ada. <Link to="/">Kembali ke beranda</Link>.
      </p>
    </section>
  );
}

export default function App() {
  return (
    // reducedMotion="user": animasi gerak otomatis dimatikan kalau OS minta reduced motion.
    <MotionConfig reducedMotion="user">
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="admin" element={<Admin />} />
          <Route path="admin/login" element={<AdminLogin />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </MotionConfig>
  );
}
