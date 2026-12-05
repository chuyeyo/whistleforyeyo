import { MotionConfig, motion } from 'motion/react';
import { useLayoutEffect, useRef } from 'react';
import { Link, Route, Routes, useLocation, useOutlet } from 'react-router';
import Backdrop from './components/Backdrop.jsx';
import { page } from './motion.js';
import Admin from './pages/Admin.jsx';
import AdminLogin from './pages/AdminLogin.jsx';
import Home from './pages/Home.jsx';
import { scrollToTop, useSmoothScroll } from './useSmoothScroll.js';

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

  return (
    <div className="shell">
      <Backdrop />
      <header className="topbar">
        <Link to="/" className="brand">
          <img src="/favicon-burung.svg" alt="" width="28" height="28" />
          <span>
            whistle<em>for</em>yeyo
          </span>
        </Link>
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
